// Territory check for /book — "is this contractor's service area already taken?"
//
// JT's promise to clients: one contractor per area, and at most TWO contractors per
// state. A ZIP is TAKEN when either
//   (a) it falls inside a client's territory (lists in service-areas-data.js), or
//   (b) its state already holds STATE_CAP territories — then the whole state is closed.
// Anywhere else is available, e.g. south Georgia (Valdosta, Albany, Savannah) is open
// while Georgia has one client (Metro Atlanta).
//
// ADDING A CLIENT: add an entry to TERRITORIES. For a territory that is a county set or
// a radius, extend lib/service-areas-gen.mjs and regenerate service-areas-data.js
// (Census sources are named in that file). For a quick hand-edit, list ZIPs in `extra`.
// Taken-ness is decided ONLY here, on the server.

import { TAKEN_ZIPS, PREFIX_STATE, KNOWN_ZIPS } from './service-areas-data.js';

export const STATE_CAP = 2;

export const TERRITORIES = [
  { id: 'atl', state: 'GA', name: 'Metro Atlanta, GA', client: 'Max Concrete', extra: [] },
  { id: 'sut', state: 'UT', name: 'Southern Utah (Cedar City, St. George, Parowan, Beaver, New Harmony, Paragonah)', client: 'Montara Forge', extra: [] },
];

const zipToTerritory = new Map();
for (const t of TERRITORIES) {
  for (const z of [...(TAKEN_ZIPS[t.id] || []), ...t.extra]) zipToTerritory.set(z, t);
}

let knownSet = null;
function isKnownZip(zip) {
  if (!knownSet) {
    knownSet = new Set();
    for (let i = 0; i < KNOWN_ZIPS.length; i += 5) knownSet.add(KNOWN_ZIPS.slice(i, i + 5));
  }
  return knownSet.has(zip);
}

export function normalizeZip(input) {
  const m = String(input ?? '').trim().match(/^(\d{5})(?:-?\d{4})?$/);
  return m ? m[1] : null;
}

/**
 * @returns {{ valid:false } |
 *           { valid:true, zip, state, taken:false } |
 *           { valid:true, zip, state, taken:true, reason:'territory'|'state_cap', territory? }}
 */
export function checkServiceArea(input) {
  const zip = normalizeZip(input);
  if (!zip || !isKnownZip(zip)) return { valid: false };
  const state = PREFIX_STATE[zip.slice(0, 3)] || null;

  const t = zipToTerritory.get(zip);
  if (t) return { valid: true, zip, state, taken: true, reason: 'territory', territory: t.id };

  const inState = state ? TERRITORIES.filter((x) => x.state === state).length : 0;
  if (inState >= STATE_CAP) return { valid: true, zip, state, taken: true, reason: 'state_cap' };

  return { valid: true, zip, state, taken: false };
}
