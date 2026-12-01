// node test/book-lead.test.mjs — no credentials, no network (fetch is stubbed).
// Holds the /book territory rule: a ZIP inside a client's area (or a full state)
// is answered "taken" and is NEVER forwarded to GHL; anywhere else goes through.
import assert from 'node:assert';
import { checkServiceArea, TERRITORIES, STATE_CAP } from '../lib/service-areas.js';

let passed = 0;
async function test(name, fn) {
  try { await fn(); passed++; console.log('  ok  ', name); }
  catch (e) { console.error('  FAIL', name, '\n', e); process.exitCode = 1; }
}

// ---------- the checker
const taken = (z) => checkServiceArea(z).taken;

await test('Metro Atlanta ZIPs are taken (incl. PO boxes and suburbs)', () => {
  for (const z of ['30303', '30301', '30024', '30097', '30060', '30044', '30253', '30269', '30114', '30188', '30263', '30655'])
    assert.equal(taken(z), true, z);
});
await test('far-away Georgia is open (south GA, Macon, Savannah, Augusta, Athens, Columbus)', () => {
  for (const z of ['31601', '31701', '31201', '31401', '30909', '30601', '31901', '31794', '31520', '30161'])
    assert.equal(taken(z), false, z);
});
await test('Southern Utah towns are taken', () => {
  for (const z of ['84720', '84721', '84770', '84790', '84761', '84713', '84757', '84760', '84780', '84737', '84751'])
    assert.equal(taken(z), true, z);
});
await test('the rest of Utah is open', () => {
  for (const z of ['84101', '84604', '84321', '84401', '84532', '84741'])
    assert.equal(taken(z), false, z);
});
await test('states with no client are open', () => {
  for (const z of ['33101', '75201', '85001', '90210', '10001']) assert.equal(taken(z), false, z);
});
await test('ZIP+4 is accepted, junk is invalid', () => {
  assert.equal(checkServiceArea('30303-1234').taken, true);
  for (const z of ['', '123', 'abcde', '00000', '99999', '3030']) assert.equal(checkServiceArea(z).valid, false, z);
});
await test('two territories in a state close the whole state', () => {
  TERRITORIES.push({ id: 'tmp', state: 'GA', name: 'test', client: 'test', extra: [] });
  try {
    assert.equal(STATE_CAP, 2);
    assert.deepEqual([checkServiceArea('31601').taken, checkServiceArea('31601').reason], [true, 'state_cap']);
    assert.equal(taken('84101'), false, 'Utah unaffected');
  } finally { TERRITORIES.pop(); }
  assert.equal(taken('31601'), false);
});

// ---------- the route
process.env.GHL_WEBHOOK_URL = 'https://example.invalid/hook';
const { default: handler } = await import('../api/book-lead.js');
let posted = [];
globalThis.fetch = async (url, init) => { posted.push(JSON.parse(init.body)); return new Response('{}', { status: 200 }); };
const quiet = { log: console.log, warn: console.warn };
console.log = console.warn = () => {};

function call(over) {
  const body = {
    first_name: 'Test', last_name: 'Person', phone: '(404) 555-0123', service_zip: '31601',
    work_type: 'Mostly residential (driveways, patios, walkways)', monthly_revenue: '$20k–$50k',
    capacity: '1–3', lead_source: 'Nothing consistent', sms_consent: true, consent_text: 'x',
    qualified: true, disqualify_reasons: [], form_ms: 9000, ...over,
  };
  return new Promise((resolve) => {
    const res = { headers: {}, setHeader() {}, status(c) { this.code = c; return this; }, json(o) { resolve({ code: this.code, body: o }); } };
    handler({ method: 'POST', body }, res);
  });
}

await test('open ZIP: forwarded with service_zip, no timeline', async () => {
  posted = [];
  const r = await call({});
  assert.deepEqual(r, { code: 200, body: { ok: true } });
  assert.equal(posted.length, 1);
  assert.equal(posted[0].service_zip, '31601');
  assert.equal(posted[0].service_state, 'GA');
  assert.equal('timeline' in posted[0], false);
});
await test('taken ZIP: answered "taken" and NOT forwarded to GHL', async () => {
  posted = [];
  for (const z of ['30303', '84720']) {
    const r = await call({ service_zip: z });
    assert.deepEqual(r, { code: 200, body: { ok: true, area: 'taken' } }, z);
  }
  assert.equal(posted.length, 0);
});
await test('taken ZIP on a disqualified lead is still not forwarded', async () => {
  posted = [];
  await call({ service_zip: '30097', qualified: false, disqualify_reasons: ['capacity: x'] });
  assert.equal(posted.length, 0);
});
await test('invalid ZIP is a 400 and not forwarded', async () => {
  posted = [];
  const r = await call({ service_zip: '12' });
  assert.equal(r.code, 400);
  assert.match(r.body.error, /ZIP/);
  assert.equal(posted.length, 0);
});
await test('a submitted timeline answer is ignored, not required', async () => {
  posted = [];
  const r = await call({ timeline: 'Just looking into options' });
  assert.equal(r.code, 200);
  assert.equal('timeline' in posted[0], false);
});

Object.assign(console, quiet);
console.log(`\n${passed} passed${process.exitCode ? ', some FAILED' : ''}`);
