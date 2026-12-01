# CLAUDE.md — Sybago Website

Persistent context for the Sybago site (sybago.ai). Read this before changing any page.

---

## BUSINESS MODEL (current)

Sybago is a **done-for-you customer acquisition system** for service businesses.

Core promise: **"We turn ad spend into booked jobs."**

Sybago is a **full-system provider, not an ads freelancer.** That complete-system framing is
the entire competitive advantage — lead with it on every page. Most competitors run ads and
hand over a lead list; Sybago runs the whole path from ad click to job on the calendar.

The four deliverables, and the only four:

1. **Meta (Facebook/Instagram) ads management** — creative, copy, campaigns, ongoing optimization.
2. **Conversion funnel / landing page** — built for the ad traffic, or optimization of the
   client's existing site so it converts paid traffic.
3. **Speed-to-lead on booking** — the instant a lead books, an automated SMS fires so they
   never go cold.
4. **Lead & job tracking** — via the client's own GHL (GoHighLevel) sub-account.

Client covers ad spend directly to Meta from an ad account **in their own name**. Sybago never
touches or marks up ad spend. Never state dollar figures for ad budgets on the site.

---

## EXPLICITLY RETIRED — do not reintroduce

The old **$297/mo flat-price "lead-follow-up foundation"** offer is dead, along with its
five-feature stack:

- ❌ Missed-call text-back
- ❌ Review automation
- ❌ Dead-lead / database reactivation
- ❌ "One inbox" five-feature framing
- ❌ The "five things that just work / boring on purpose" narrative
- ❌ The 30-day money-back guarantee (replaced by no-contracts / month-to-month / you-own-it
  risk reversal — a refund promise is a bad fit when the client is also spending on ads)

**Speed-to-lead on booking is the ONLY automation currently sold.**

Leftover media assets `media/feature-02-missed-call.mp4`, `feature-03-reviews.mp4`, and
`feature-04-dead-leads.mp4` are from the retired offer and must not be referenced. Only
`feature-01-website-sms.mp4` (speed-to-lead) and `feature-05-dashboard.mp4` (tracking) are in use.

---

## PRICING

**Never display pricing anywhere on the site.** No numbers, no ranges, no "starting at."
All pricing is handled on the call. Every page drives to the **Book A Call** CTA.

---

## BRAND & VOICE

- Same brand throughout: Sybago, same logo, same domain. This was a repositioning, not a rebrand.
- Voice: **blunt, anti-agency, confident, lightly funny, zero corporate fluff.** Short sentences.
  Speak the owner's language, not marketing language.
- Energy: momentum — "we get you customers / we fill the calendar." Not the old model's
  "boring foundation that just runs."
- **Solo founder framing is a real differentiator — keep it prominent.** JT Fasulo, mechanical
  engineer turned founder, one guy who actually answers his phone. No account managers.
- Founder photo: `media/jt.jpg`.

---

## PAGE ARCHITECTURE

**Main site — broad.** Speaks to service businesses generally, never niche-locked, so the door
stays open to any trade.

| Path | File | Notes |
|---|---|---|
| `/` | `index.html` | Full new-model homepage: hero → problem → 4-stage system → deliverables → 2 video features → trades → process → why → testimonial → results placeholder → FAQ → CTA → booking |
| `/about` | `about.html` | JT's story, why the whole system, risk reversal, values |
| `/contact-us` | `contact-us.html` | Form + SMS consent. Different (older, simpler) style block than the rest — leave its design alone |
| `/leave-a-review` | `leave-a-review.html` | **Do not modify** |
| `/privacy-policy` | `privacy-policy.html` | Carries the social-publishing disclosure — read the section below before editing |
| `/terms` | `terms.html` | Carries the social-publishing disclosure — read the section below before editing |
| `/bookinglink` | `bookinglink.html` | Bare booking link JT sends directly: one line of copy + the GHL calendar (iframe id `_bookinglink`), nothing else. The page never scrolls: the iframe fills the rest of the viewport and scrolls inside itself, so `form_embed.js` is deliberately NOT loaded (it auto-grows the iframe). GA only, `noindex` |
| `/dashboard` | `dashboard.html` | **Internal ads dashboard.** Password-gated, `noindex`. Deliberately breaks several site conventions — see below. Also hosts the Social post tab |

**FAQ lives inside `index.html` at `#faq`.** There is no separate FAQ page.

**`/pricing` was deleted.** `vercel.json` 308-redirects `/pricing`, `/pricing.html`,
`/services`, `/services.html` → `/`. Never link to it again.

### Ad landing pages — niche-specific, cold traffic

| Path | File |
|---|---|
| `/lp/junk-removal` (alias `/junk-removal`) | `lp/junk-removal.html` |
| `/lp/concrete` (alias `/concrete`) | `lp/concrete.html` |

These are targets for **Sybago's own Meta ads** when prospecting for clients. Rules:

- **One per niche**, self-contained, cloneable. `lp/junk-removal.html` is the reference
  template and carries full clone instructions in an HTML comment at the top of the file.
- Cold-traffic structure: hook → pain → mechanism → deliverables → risk reversal → founder →
  proof → FAQ → book. **Do not add site navigation** — no links out except legal in the footer.
  One message, one CTA.
- `noindex, follow` on purpose — paid pages shouldn't compete with the main site in search.
- Same brand and design system as the main site; only the copy changes per niche.
- To clone: copy the file to `lp/<niche>.html`, swap copy, update the booking iframe `id`
  suffix and every `data-utm` value.

### `/pnr` — P&R General Contractors (client landing page, Houston concrete)

**A client page, not a Sybago page.** Ricardo Cazares, P&R General Contractor LLC. Meta ad
traffic. It is a static port of the Montara Forge landing page (`montara-forge/`, Next.js):
same sections in the same order, same 4–5 step form (no size question), same thank-you logic, restyled to
Ricardo's own site (white, Inter, `#1D4ED8`).

- **Fully isolated.** No Sybago nav, footer, chat widget, GA tag or styles, and no links back.
  Everything lives in `pnr/` (`index.html`, `privacy.html`, `terms.html`, `images/`) and
  `api/submit-pnr-inquiry.js`. Do not apply site-wide changes here.
- `noindex` so it never outranks pnrgeneralcontractors.com.
- **Form → `api/submit-pnr-inquiry.js` → `PNR_GHL_WEBHOOK_URL`** (flat JSON). With the
  webhook unset or failing, the route still answers 200 with `captured:false` and logs the
  full lead (recover it from `vercel logs`); the page then shows a "didn't go through" screen
  with a Try Again button back to the contact step, instead of promising a callback.
- **Meta Pixel `966499526044246` is hardcoded in `pnr/index.html`** (the init in the script,
  plus the `<noscript>` img right after `<body>`). PageView on load, Lead on form completion.
- **Microsoft Clarity project `z4ib8grsuo` is hardcoded at the end of `<head>` in `pnr/index.html`**
  (no build step, so no env var). `/pnr` only, not privacy/terms. Montara has its own project.
- **No phone number or email anywhere on the page**, by request: the form is the only way in.
  Do not add tap-to-call buttons back. (The privacy/terms pages still list them as legal contact.)
- Option VALUES in `pnr/index.html` must match `LABELS` in the route; the consent text is
  duplicated in both (`CONSENT_HTML` / `CONSENT_TEXT`).
- **No Meet the Owner section, and no mention of Ricardo by name.** He won't supply a photo,
  so the section was cut. Years in business and crew size live in the hero trust list, the
  trust strip and the footer badges. Do not add an owner section back.

### `/book` — qualification form → calendar (`book.html`, `api/book-lead.js`)

Meta-ads landing page for residential concrete contractors. A deliberately different shape from
the `lp/` pages: **the form is the page.** Headline, one line, then question 1 above the fold at
375px. Logo-only header, no CTA in the nav, legal links only, `noindex, follow`.

- 4 single-select questions (tap auto-advances after 170ms) + a contact step (first/last name,
  **service-area ZIP**, mobile). The timeline question was removed 2026-11-30. Structure copied
  from the Montara Forge form: "Step X of Y" + segmented bar, 260ms slide, focus to the question.
- **`ROUTING` and `CALENDAR_EMBED_URL` at the top of the page script are the only knobs.**
  Qualification is decided there, not on the server.
- The browser POSTs to `api/book-lead.js`, which validates, drops spam (honeypot
  `company_website` + `form_ms` under 4s → fake 200), and forwards **every** lead to
  `GHL_WEBHOOK_URL`. The URL never reaches the browser.
- **Contact fields are read from the DOM at submit** (`syncContactFromFields()`). iOS Safari
  AutoFill fills them without firing `input`, so state kept only by the input listeners stayed
  empty, validation failed on fields that looked filled, and the calendar never appeared on
  mobile. Do not go back to trusting listener state alone.
- **The calendar only renders after the server confirms the webhook landed.** On failure the
  page shows a retry message and keeps the answers.
- Answer text is sent verbatim to GHL. `ANSWERS` in `api/book-lead.js` must match `QUESTIONS`
  in `book.html` exactly — en dashes included.
- **Meta Pixel `967404465867527` is installed on `/book` only** (no other page has it). PageView
  on load; `Lead` fired explicitly for QUALIFIED submissions only. **Automatic events are off**
  (`fbq('set','autoConfig',false,…)` before init): left on, Meta sends every answer tap with its
  text as SubscribedButtonClick and can infer leads from the form submit, which would count
  disqualified submissions in the signal the ads optimise on.
- **`Schedule` comes from `/booked` (`booked.html`)**, the GHL calendar's after-booking redirect.
  Inside the `/book` calendar iframe it posts `{type:'sybago:booked'}` to the parent (same-origin
  only) and loads no tracking; `/book` fires Schedule once (`scheduled` guard). Opened top-level it
  fires Schedule itself. The calendar is shared with the homepage and `lp/` pages, so their
  bookings land on `/booked` too: in-iframe they are confirmed but not tracked (no listener there).
  The domain-verification meta tag Meta re-checks lives in `index.html` — keep it.
- **The booking signal is the GHL widget's own `['msgsndr-booking-complete', {…}]` postMessage**
  (origin `*.leadconnectorhq.com` / `*.msgsndr.com`), sent after every booking before any
  confirmation setting runs. **The calendar is set to show a thank-you message, not redirect**,
  so `/booked` never loads from it and the `sybago:booked` path was never firing — verified
  2026-10-17 from the widget source. If GHL is ever set to redirect, it navigates `window.top`
  (not the iframe), so `/booked` loads top-level; `/book` sets `syb_schedule_fired` in
  sessionStorage so `/booked` skips a second Schedule.
- **Revenue does not disqualify**: `REVENUE_FLOOR` is `'Under $20k'` (JT's call). The answer is
  still sent to GHL for context before the call.
- **After a confirmed booking (never after the form submit) the page redirects to `/confirmed`**
  (`confirmed.html`), the pre-call VSL page whose job is show rate. `/book` redirects 700ms
  after firing Schedule (the delay lets the hits leave) and stashes the first name in
  sessionStorage (`syb_booked_first`) for the headline. `/booked` opened top-level also
  `location.replace`s to `/confirmed` after firing Schedule. `/confirmed` loads **no pixel**
  (Schedule is already counted) — GA only, with `vsl_autoplay` / `vsl_unmute` / `vsl_progress`.
  It tries autoplay with sound, falls back to muted + a "tap to turn on sound" overlay that
  restarts from 0. Video: `media/booked-vsl.mp4` (1080p H.264, faststart) +
  `media/booked-vsl-poster.jpg` — swap by replacing the files, keep the names. This is a
  deliberate exception to "no multi-page redirect", asked for by JT.
- **Pre-sell lines above the form** (2026-10-22): an offer row ("You only pay us when a homeowner
  books an estimate (ad spend goes straight to Meta) · No long-term contract · One contractor per
  area") and a founder strip (`media/jt.jpg`, 44px), placed between the subheadline and the
  form card. The "22 homeowner leads…" proof line was removed 2026-11-30 at JT's request.
  The contact step has a static `.qf-next` line, first person: "Next, you'll pick a time for a
  15-minute call with me. I'll text you from 855-819-5171 to confirm." The William Woolley website-build testimonial now sits below the FAQ as a plain
  quote, honesty note kept.
- **Territory check — "is this service area already taken?"** (2026-11-30). JT's promise:
  one contractor per area, **max two per state**. `api/book-lead.js` runs
  `checkServiceArea(service_zip)` (`lib/service-areas.js`) after validation and BEFORE the
  webhook. Taken → `200 {ok:true, area:'taken'}`, **nothing sent to GHL** (no contact, no
  workflow, no texts), and the page shows "Your area is already taken…" with no Lead pixel
  (GA `book_area_taken` only). Open → forwarded with `service_zip` + `service_state`, and the
  calendar screen leads with a green "Your service area is available!" pill.
  - A ZIP is taken if it's inside a client territory, or its state already has `STATE_CAP` (2)
    territories. Today: **Metro Atlanta** (Max Concrete — the 29-county Atlanta MSA) and
    **Southern Utah** (Montara Forge — ZIPs within 20 mi of Cedar City, St. George, Parowan,
    Beaver, New Harmony, Paragonah, plus Montara's own service ZIP list). Rest of GA/UT is open.
  - The ZIP lists in `lib/service-areas-data.js` are GENERATED from Census data by
    `lib/service-areas-gen.mjs` (sources in its header). Add a client in `TERRITORIES`; for a
    one-off ZIP use that territory's `extra`. `node test/book-lead.test.mjs` holds the rule,
    including "a taken ZIP is never forwarded".
  - Unknown/non-existent ZIPs are a 400 ("valid 5-digit ZIP").
  - GHL: the webhook now carries `service_zip` / `service_state` and no longer `timeline`; map
    the new keys in the workflow's Create/Update Contact step to store them.
- Calendar prefill (`first_name`, `last_name`, `phone` query params) is unverified — GHL does
  not document calendar-widget URL params.

---

## PROOF

Currently **one testimonial and no ad-campaign case study.** Lead on (1) founder credibility,
(2) the strength of the system/mechanism, (3) risk reversal.

The one real testimonial is from a **wholesale client** and was a **website build + inbound
interest** result. **Never frame it as an ad-campaign result.** Both pages that use it carry an
explicit honesty note saying so. Keep that note if the quote moves.

Every page has a **commented-out, drop-in-ready results/case-study section** near the bottom
(`.results-head` / `.results-grid` / `.result-card` / `.result-metric` styles already exist).
When real campaign numbers exist, uncomment and fill in — no redesign needed. Only real,
verifiable numbers go there.

---

## TECH CONVENTIONS

**Stack:** Plain static HTML. No framework, no build step, no `package.json`, no bundler.
Deployed on **Vercel** (`.vercel/project.json`).

**Routing:** `vercel.json` sets `cleanUrls: true` and `trailingSlash: false`, so `about.html`
serves at `/about` and `lp/junk-removal.html` at `/lp/junk-removal`. Redirects live in the same file.

**Styling:** Each page carries its **own complete `<style>` block in `<head>`.** There is no
shared stylesheet — this is intentional for a site this size. Design tokens are duplicated as
CSS custom properties on `:root` in every page:

```
--bg #ffffff   --bg-2 #f4f5f7   --bg-3 #eaecef
--t1 #0f1419   --t2/--t3/--t4 (rgba text tints)   --line
--teal #2F6779   --teal-b #3a7d93   --teal-d #244e5b
--warn #e8b04a   --good #4dbf7a
--ff 'Inter' (Google Fonts)   --eo cubic-bezier(.16,1,.3,1)
```

Class naming is flat and semantic (`.nav`, `.section`, `.eyebrow`, `.btn-primary`, `.why-card`,
`.pipe-card`, `.book-frame`). Breakpoints: 980 / 880 / 720 / 600 / 520 / 380px. Every stylesheet
ends with a `prefers-reduced-motion` block.

**Repeated components** are copy-pasted per page, not imported: fixed `.nav`, `.btn-primary` /
`.btn-secondary` with inline arrow SVG, `.close-cta` band, `.book-section`, four-column `.footer`.
When changing one, **change it on every page** — nothing is shared.

**Booking CTA + GHL widget (the critical pattern):**

- Every CTA is `<a href="#book" class="js-cta" data-utm="...">`.
- They anchor-scroll to `<section class="book-section" id="book">`, which holds the GHL iframe:
  `https://api.leadconnectorhq.com/widget/booking/FsCLXfMJ7yiiM7zMb2nP`
- The iframe `id` is `FsCLXfMJ7yiiM7zMb2nP_<page>` — suffix must be unique per page so bookings
  can be attributed.
- `https://api.leadconnectorhq.com/js/form_embed.js` loads before the page script.
- A small inline script reads `data-utm` and fires a GA4 `cta_click` event.
- **One conversion point per page.** No popups, no multi-page redirect, no second calendar.

**Analytics:** GA4 `G-0JK4JY6SRH`, inline gtag snippet at the top of `<head>` on every page.

**Chat widget:** `/assets/chat-widget.css` + `/assets/chat-widget.js` load at the bottom of the
main-site pages. **Deliberately omitted from ad landing pages** to keep them single-action.

**Serverless functions:** `api/contact.js`, `api/lead.js`, `api/review.js`,
`api/dashboard-login.js`, `api/meta-insights.js` (the last two are the internal dashboard —
see its section below), plus the dashboard's finance, social and `growth*` endpoints, each
documented in its own section.

**Known placeholders in the footers** (main site): `tel:[PHONE]` and `href="#"` social links —
still unfilled, marked with HTML comments.

---

## INTERNAL ADS DASHBOARD (/dashboard)

Private page showing live Meta ad performance for the Peps by Dave Skool sign-up
campaigns. Not linked from anywhere on the site.

**Files**

| File | Role |
|---|---|
| `dashboard.html` | The page. Login view + dashboard view in one document. |
| `api/dashboard-login.js` | Password -> signed httpOnly session cookie carrying a role. |
| `api/meta-insights.js` | Calls the Meta Insights API. The ONLY place the token is read. |
| `lib/auth.js` | HMAC cookie sign/verify. Node builtins only. |
| `test/dashboard.test.mjs` | `node test/dashboard.test.mjs` — no deps, no credentials, stubs Meta. |

**Two dashboards, two tiers of access**

| Password | Role in cookie | Sees |
|---|---|---|
| `DASHBOARD_PASSWORD` | `dave` | Dave's account only. No tab bar. |
| `DASHBOARD_MASTER_PASSWORD` | `master` | All three, via a tablist at the top of the page. |

**Third view, `jt` — "JT's Ads"** (added 2026-10-19): the **Fasulo Studio Ads** account
(`act_1562895425039342`, env `META_ADS_ACCOUNT_ID_JT`), Sybago's own concrete-contractor campaigns
that drive `/book`. Master-only. Same business portfolio as Montara Forge, so it reads with
`META_ADS_TOKEN_SYBAGO` unless `META_ADS_TOKEN_JT` is set. Conversion family `lead`, pixel event
`Lead` (Sybago Ads Pixel `967404465867527`, the `/book` pixel — Lead fires for qualified
submissions only). No `KPI_TARGETS` entry yet, so its tiles are unscored, and its
`lib/analysis-prompts.js` profile is `provisional` — no owner-set cost-per-lead target exists.
Note: Montara Forge's account is `act_4518527871759174`, named "LCP Ads" in Meta.

- The browser sends a **view name** (`dave` / `sybago`), never an account id. The
  name-to-account map and the `masterOnly` flag live in the `VIEWS` registry in
  `api/meta-insights.js`. Accepting an account id from the query string would let the
  narrow session read any account the token can see — do not add one.
- The role is inside the **signed** cookie payload, so editing it client-side breaks the
  signature rather than granting access. `requireSession()` returns the session (or null),
  not a boolean, so authorisation is decided in one place.
- The tab bar is a convenience, not the control. It is hidden for a narrow session, and the
  server still returns 403 `forbidden_view` if that session asks for the agency view anyway.
- A missing `META_ADS_ACCOUNT_ID_SYBAGO` is a 500 naming the variable — never a silent
  fallback to Dave's account.
- Both passwords are compared before either result is used, and a deployment that sets them
  to the same string does **not** promote the standard password to master.

**Meta tokens — one or two**

**In this deployment the two dashboards read two UNRELATED Meta businesses.** Dave's ads run
in a business partner's Meta entity; Montara Forge runs under Fasulo Studio. There is no shared
business, so asset assignment cannot bridge them and `META_ADS_TOKEN_SYBAGO` is genuinely
required — it is not an optional convenience here.

A Meta token is scoped to a **user**, not to an ad account. One token reads every ad
account that user holds a role on, so two dashboards on two different ad accounts still
normally need only `META_ADS_TOKEN`. A second token is required only when the accounts
sit under Business Managers with no user in common.

Each view therefore names its token with a fallback (`tokenEnv` in the `VIEWS` registry):

| View | Token used |
|---|---|
| `dave` | `META_ADS_TOKEN_DAVE` if set, else `META_ADS_TOKEN` |
| `sybago` | `META_ADS_TOKEN_SYBAGO` if set, else `META_ADS_TOKEN` |

- `buildUrl()` takes the token as an argument. Do not make it read the environment
  again — which account is queried and which credential is used must be decided together.
- `scrubSecrets()` iterates `allTokens()`. **If you add another token variable, add it to
  a view's `tokenEnv`**, or it becomes the one credential the safety net does not catch.
- Responses carry `tokenSource` — the variable NAME only, never any part of the value.
- Every Meta error message names the variables for the view that failed, via the `env` option
  threaded through `fetchWithBackoff`. Do not hardcode `META_ADS_TOKEN` in an error string:
  telling someone to regenerate it when the agency token expired points them at a different
  company's credential.
- `?debug=accounts` (master only) asks for each view's ad account using the token that view
  would actually use, and returns a plain-language summary. Use it before concluding a second
  token is needed. It must probe the account DIRECTLY — an earlier version asked
  `/me/adaccounts` and called anything missing unreachable, which is wrong for a System User
  token: a System User is assigned assets rather than owning them, so that list comes back
  empty and every account looks broken, including ones actively serving data.

**The role is fixed at sign-in.** It is baked into the signed cookie, which lasts 12 hours.
Setting `DASHBOARD_MASTER_PASSWORD` does not upgrade a session that is already open —
sign out and sign back in with the master password, or the tab bar stays hidden.

**Theming**

- Every colour that differs between the two views is a token on `:root`, overridden wholesale
  in `:root[data-view="dave"]`. Sybago = the site palette, unchanged. Dave = gold on
  near-black with warm white (`#F6F2E8`) text — pure white glares on that ground.
- The accent is stored as an RGB triplet (`--accent-rgb`) so tints are
  `rgba(var(--accent-rgb), a)` and a palette swap is one line. Do not reintroduce
  pre-mixed `rgba(47,103,121,…)`.
- Inverting only the text tokens is not enough: `--surface-solid`, `--thead-bg`,
  `--nav-bg`, `--seg-track`, `--on-accent` and the `--lift-*` shadows all have to be
  restated, or the glass edges and sticky table head stay white.
- `--on-accent` exists because text on the gold accent must be dark; warm white on gold
  fails contrast.
- **Chart colours cannot be CSS custom properties** — Chart.js paints to a canvas, where
  `var()` does not resolve. They live in the `PALETTES` object in the page script. Black
  and gold offers little hue for six series, so separation there is luminance plus dash
  pattern, which is what has to carry it regardless.
- The login screen always forces the Sybago palette, so signing out of Dave's view does not
  leave a black sign-in page.

**Security contract — do not weaken these**

- `META_ADS_TOKEN` is read only inside `api/meta-insights.js` and never appears in a
  response body, header or error message. `scrubSecrets()` is a backstop on the two
  outbound message paths; keep it if you add more.
- Every request to `api/meta-insights.js` must pass `requireSession`. An unauthenticated
  request must be rejected BEFORE any call to Meta.
- Responses are `private, no-store`. This data is behind a login and must never enter
  Vercel's shared edge cache.
- The tests exist to hold this boundary. Run them after touching auth or the endpoint.

**Deliberate deviations from the site conventions**

- **No GA4 gtag snippet.** Every other page has one; an internal authenticated tool
  should not send page views into the marketing property.
- **No site nav links or footer.** Single-purpose internal page, same reasoning as the
  ad landing pages.
- **Chart.js loaded from cdnjs.** The first third-party JS library on the site. There is
  no bundler here, so a CDN build is the only practical option; Recharts and friends
  need React.
- **Uses `--warn-text` / `--good-text`.** The brand `--warn #e8b04a` and `--good #4dbf7a`
  sit at roughly 2:1 on white, which is fine for a chart fill but fails WCAG for text.
  The darker variants are used wherever the colour carries words. Keep both.
- **Adds `lib/` and `test/`.** New directories for this project.

**Accessibility is a requirement here, not decoration.** Every chart has a real `<table>`
alternative carrying the same numbers, series are distinguished by dash pattern and point
shape as well as colour, the status line is an `aria-live` region, and sortable headers are
`<button>`s inside `<th>` with `aria-sort`. Do not replace a table alternative with a
caption, and do not remove focus outlines.

**The "Over time" panel**

- X is always the globally selected date range and is not configurable — that was the
  explicit request. The range is the spine: Meta only returns rows for days that had
  delivery, so the response is mapped onto every date in the window rather than the
  axis being built from the response.
- A missing value is zero for a counter and a gap for a rate (`RATE_METRICS`). Meta omits
  an action type entirely from a day that scored none of it, so registrations must read 0,
  while CPC on a day with no clicks is undefined, not free.
- Y is a list of up to six metrics. Each gets its OWN scale, because spend in dollars and
  impressions in tens of thousands cannot share an axis without one becoming a flat line.
  Only the first two scales are drawn as labelled axes; past that the readout and the table
  carry the figures. If you make them share an axis you will get a chart that looks fine
  and says nothing.
- Each series chip draws that series' exact `stroke-dasharray`, so the chips ARE the
  legend. There is deliberately no separate legend strip.

**The campaign picker is filtered per view.** `CAMPAIGN_ALLOW` in `dashboard.html`
lists which campaigns a view offers; Dave shows only `Dave - Campaign 2 -
Testing` and `Dave Campaign Winner`. The account also carries ClientCaptur,
two Hispanic campaigns, two older Dave campaigns and some 2026 leftovers, and a
dropdown listing all of them buries the two being worked on.

- **Matched loosely**, the same words-in-order rule the defaults use, so
  renaming 'Campaign 2' to 'Campaign 2 - Testing' does not empty the
  dropdown. A view with no entry shows everything.
- **An allow-list matching NOTHING falls back to the full list.** An empty
  picker looks like a broken dashboard and hides the data someone came for;
  showing too much is merely untidy.
- **'All campaigns' means all LISTED campaigns.** It sends the allowed ids
  rather than no filter. Hiding campaigns from the picker while the headline
  totals silently still counted them would be worse than not hiding them.
- **A selected campaign that stops being offered is cleared**, along with its
  ad sets and ads. Otherwise the picker reads 'All campaigns' while the
  figures stay filtered to something invisible.

`campaignIds` on `api/meta-insights.js` carries the list, mirroring `adsetIds`.
The single-value `campaignId` is still accepted for bookmarked links, and
`scope.campaignId` stays null when several are in scope — it names THE
campaign, and with two there is no such thing.

**Where each account lands.** `VIEW_DEFAULTS` in `dashboard.html` names the campaign and ad
set each view opens on, and the global range defaults to **Lifetime**. It is the only default
that is never empty: Today is blank until the day's delivery starts, and a blank dashboard on
open reads as broken rather than as early.

- Defaults are written as **names, not ids**, and matched loosely: case and punctuation are
  ignored, but the words must appear IN ORDER. That is what picks "Dave - Ad Set 1 (Paid)"
  over "Dave - Ad Set 2 (Paid)" and "Dave - Ad Set 1 (Organic)". A set-based match would let
  the "1" in "Campaign 1" satisfy the "1" in "Ad Set 1" and quietly select the wrong one.
- A default that matches nothing falls back to **All campaigns**. Renaming a campaign in Ads
  Manager costs a default, not a working dashboard.
- They are applied **once per account**, on the first campaign load, guarded by `pristine`.
  A deliberate "All campaigns" must survive a tab switch, so the default is never re-applied
  over a real choice.

**Reach comes from its own request and is NEVER summed.** It counts PEOPLE, so adding up a
month of daily reach counts somebody reached on Monday again on Tuesday, and the total climbs
past impressions — arithmetically impossible, and entirely plausible-looking on a tile. Summing
the per-entity breakdown double-counts the same way, across ad sets instead of across days. Only
Meta can deduplicate, and only for the window it is asked about, so there is a fourth request:
same filters, same period, no `time_increment`, no level breakdown. That absence IS the
mechanism. Frequency is then impressions over reach, recomputed from the two figures on the tile
so it agrees with them. No row back means no delivery, which is a real zero rather than a fault.

**The impressions tile carries reach**: "Impressions / Reach", "41,200 / 30,100". The two are
the same delivery seen from either side, and the ratio between them is the frequency — read
from separate tiles that is a division someone has to do for themselves. Its `<dd>` takes
`.is-pair`, which shrinks the type: the KPI row is a fixed 5-wide grid and a tile that
outgrows its column drags the whole row out of alignment.

**The KPI row is ten raised cards.** Solid surface, solid border, an inset top highlight and a
shadow that deepens on hover with a 3px lift. An earlier version tied them into one dashed
lattice with a blueprint pattern behind each cell; that read as a table ruled onto the page, and
a figure someone checks every morning should sit on top of it. The layout inside each card is
unchanged: icon alone on its line, a deliberate gap, then label, then figure — the gap is what
stops a dense grid of numbers reading as a spreadsheet.

- **The inset highlight is load-bearing**, not decoration. `inset 0 1px 0 var(--hairline-2)` is
  what makes a flat rectangle read as a raised surface; a light top edge is how any real object
  catches a light. Without it the shadow alone reads as a drop shadow on a sticker.
- **One accent per card**, at the top edge, where it cannot compete with the figure. The icon
  takes the accent colour too now that nothing sits behind it.
- **The entrance animation runs once per row**, guarded by `data-entered`. Replaying it on
  every three-minute refresh would draw the eye to a change that did not happen.

**KPI tiles are a fixed 5x2 grid.** `KPI_KEYS` has exactly ten entries and the order is the
layout. Do not append a metric conditionally (ROAS used to be) — an eleventh tile leaves the
second row ragged. Extra metrics belong in the chart pickers and the table.

**Freshness**

- The page auto-refreshes every 3 minutes, timed from when data last arrived, skipped while
  the tab is hidden, and caught up on `visibilitychange`. The "Live" pill pauses it.
- `refreshAll()` MUST clear the client-side response cache first. That cache has no
  expiry and exists only to stop the three panels re-requesting the same range within one
  render pass; without the clear, auto-refresh re-serves the session's first response forever.
- `use_unified_attribution_setting=true` is sent on both data requests. Without it the
  API answers on a legacy default window instead of the ad set's configured setting, and
  returns fewer conversions than the same range in Ads Manager.
- `?debug=actions` (session-gated) returns every action type Meta returned with its
  totals, tallied per source. Use it before theorising about a missing conversion.
  Verified 2026-09-06: every registration alias — `complete_registration`,
  `omni_complete_registration`, `offsite_conversion.fb_pixel_complete_registration` —
  agreed at the same figure, so an apparent shortfall against Skool's own member count is
  attribution, not extraction. Do not "fix" it by widening `REGISTRATION_TYPES`: those
  aliases are the same conversions counted again, and summing them double-counts.

**The headline totals come from Meta's AGGREGATE row, not from summing the daily
series.** One request asks for the whole window at account level with no
`time_increment`, and `totals` is built from it; `summed` (the daily reduce) is
only the fallback for a window Meta returns no aggregate row for. `totalsSource`
in the response says which answered.

- **This is a freshness fix, and it is why the tiles used to lag.**
  `time_increment=1` is materialised separately inside Meta from the aggregate,
  and the current day's row lands later and keeps settling longer. Summing it
  meant spend, CPM and impressions trailed what Ads Manager already showed.
- **It is also the only correct source for reach.** Reach counts PEOPLE, so a
  sum across days counts the same person twice and the total climbs past
  impressions. The absence of `time_increment` is the entire mechanism —
  `isAggregate()` in the tests identifies the request that way, deliberately not
  by which fields are named.
- **Do not "simplify" this back into one request.** The daily series is still
  needed, for the trend charts. The two answer different questions.

**Rolling date windows are resolved by META, never computed here.**
`iso()` used `toISOString().slice(0, 10)`, which is UTC. After 20:00 Eastern that
already reports tomorrow, so on the evening of the 11th the dashboard read
"Showing 2026-09-06 to 2026-09-12" — a day that had not happened — and every
preset window shifted forward by one, dropping a real day of delivery off the
start and adding an empty one to the end.

- `iso()` and `isoDaysAgo()` now read the LOCAL calendar date. A range label
  showing tomorrow is broken however the arithmetic downstream works out.
- 7d / 14d / 30d / 90d go to Meta as `last_7d` … `last_90d`, resolved in the AD
  ACCOUNT's timezone — the one Ads Manager reports in — exactly as `today` and
  `maximum` already were. **The browser's clock is not the authority on which
  day an ad account is having.**
- Only the fixed `ROLLING_PRESETS` set is honoured, so a query string cannot
  inject an arbitrary preset; an unknown one falls back to explicit dates.
- `resolved` reads the real window back off the returned rows for these too, so
  the label states what Meta used rather than what was asked for.

**`lifetime` is the anchor a narrow figure gets read against.** One unfiltered
`date_preset=maximum` row, fetched whenever the request is narrower than that
and skipped when it would be the identical call twice.

- Three separate times a CORRECT number read as a broken dashboard, because
  nothing beside it said what the unfiltered figure was. Verified to the cent
  against Meta each time; the arithmetic was never the problem.
- `#scope-line` states range, scope and anchor in one sentence above the tiles,
  and carries the accent only when something is actually filtered away —
  colouring it always would make the warning mean nothing.

**`MANUAL_CONVERSIONS` adds conversions Meta cannot attribute — and says so
every time.** Montara Forge carries 3 entries dated 2026-09-11. **To change the
number, edit `count` in that registry. That is the whole knob.**

The ad is also a real Facebook page post — `effective_object_story_id` confirms
it, and it has been shared twice and saved twice. A click from an organic view
of that post is not an ad click: Meta does not attribute it and it never appears
in `landing_page_view` either. On 2026-09-11 the ad delivered 4 landing page
views while GoHighLevel took 3 submissions, which is not a conversion rate.

Four rules this feature lives by, because a dashboard that inflates its own
conversion count without disclosing it is worse than one that reads low:

- **Entries are DATED and counted only when the range covers them.** A bare
  "+3 always" would show three leads on a day none happened — open Today and
  read three leads against zero spend.
- **Nothing is added while filtered to an ad set or an ad.** An unattributed
  lead belongs to no ad set; that is what unattributed means. Assigning one to
  a specific ad would invent a conversion for that ad. `withheldReason` says
  why, so the page states it rather than quietly showing a smaller number.
- **`costPerRegistration` is derived AFTER the adjustment**, and the matching
  `daily` row gets its share, so the tile, the cost-per figure and the chart
  cannot disagree.
- **`manualConversions` is in every response and `#scope-line` prints it**,
  styled with the accent so it cannot be skimmed past. Never silent.

**The configured 3 is the owner's instruction, not a measured gap.** At account
level Meta attributes 3 and GoHighLevel holds 5, so the observed gap is 2; the 3
was the gap against a view filtered to one ad set showing 2. Reconcile against
GoHighLevel before trusting the total. Once montaraforge.com's `src-` tags have
a week of data (see `lib/attribution.ts` there), that reconciliation becomes a
Smart List filter rather than an argument.

**A SCOPED FIGURE MUST NEVER READ AS A TOTAL. This cost days.**

Montara Forge showed 2 leads while Events Manager showed 5. Resolved 2026-09-11
by querying the account directly — act_4518527871759174, pixel
1455782335534012, 2026-08-23 to 2026-09-11. FOUR causes stacked, and the
largest was a default the dashboard set for itself:

| Figure | Value | Why it differs from the one above |
|---|---|---|
| Lead events at the pixel | 5 | everything the pixel received |
| Attributed by Meta to an ad | 4 | 1 fired with no attributable click |
| Counted by the lead family | 3 | Sep 9 came back ONLY as `offsite_conversion.fb_pixel_custom` |
| **Shown on the page** | **2** | scoped to one ad set of three |

Leads per ad set, all in the one campaign:

    Montara Forge Ad Set 1 .............. 0
    CONTACT - Montara Forge Ad Set 1 .... 1
    LEAD - Montara Forge Ad Set 1 ....... 2   <- what the page opened on

- **`VIEW_DEFAULTS.sybago` named 'Lead Montara Forge Ad Set 1'** and
  `findByName` normalises punctuation, so it resolved exactly onto
  "LEAD - Montara Forge Ad Set 1". The number was never wrong for what it
  measured. It measured a third of the campaign while reading like a total.
  That default is gone; a lead account opens on everything that produced a lead.
- **Dave keeps its ad-set default** — that one was asked for deliberately. What
  makes it safe is `#scope-line`, which states any active filter directly above
  the KPI tiles. The ad-set picker showed the scope all along; a tile reading
  "Leads 2" is what gets believed.
- **Before theorising about a conversion gap, query the account.** The
  attribution story was true and accounted for ONE of the five. Three quarters
  of the gap was scope and event bucketing, and no amount of reasoning about
  attribution windows would have found either.

**`otherConversions` carries what the account's family does not.** Meta filed
Montara Forge's Sep 9 submission under `offsite_conversion.fb_pixel_custom`
with no `lead` on that day at all, so the lead count could not see it.
`OTHER_CONVERSION_TYPES` names those events and reports them with their counts.

- **Never add them to `registrations`.** A custom conversion can be a rule built
  ON the same event, so summing would count one submission twice — the same
  mistake as merging the registration and lead families, which turned 17 into 33.
- They are reported as `[{actionType, count}]`, not as one number, because the
  page has to be able to say WHICH other event Meta recorded.
- They count as ATTRIBUTED in the pixel note's arithmetic. Calling them
  unattributed overstates the gap and blames tracking for something Meta did
  record.

**`pixelTotal` is Events Manager, which is a DIFFERENT dataset from Insights.**
`{ads-pixel-id}/stats?aggregation=event` returns hourly buckets that must be
summed; `VIEWS[view].pixelEvent` names the event ('CompleteRegistration' for
Dave, 'Lead' for Montara Forge — the Events Manager name, NOT the Insights
action type), and the pixel id is discovered from `/adspixels` unless
`META_PIXEL_ID*` is set.

- **It is deliberately not merged into `registrations`.** Insights reports only
  what Meta could attribute to an ad; the pixel reports everything it received.
  Montara Forge's five against two is that gap. One blended figure would answer
  neither question.
- **Meta documents the row type as `list<AdsPixelStats>` with no field names.**
  The parser accepts `value|event|name|key` and `count|value_count|total` and
  returns `total: null` with a reason rather than guessing. `?debug=pixel`
  returns the raw payload — tighten the parser against that, never against a
  hunch.
- A pixel failure is caught and reported as `total: null`. It must never take
  the dashboard down: this is context beside the headline figure.

**What the conversion is CALLED is per view too.** `CONVERSION_WORDS` in
`dashboard.html` gives Dave 'Purchases' and Montara Forge 'Leads', and
`applyConversionLabels()` rewrites `METRICS.registrations` and
`METRICS.costPerRegistration` in place at the top of `applyView()`. Everything
downstream — KPI tiles, both charts, the table, the geo panel, the 3D axis
pickers — reads METRICS, so that one call is what makes them all agree.

- **One shared word would be wrong for one account whichever word was chosen.**
  Dave sells access to a community, so a sign-up is a purchase; Montara Forge
  collects requests for an estimate, which are leads and are not sales.
- **The collapsed explainer above the charts is rewritten too**, via
  `#conv-note-sum` / `#conv-note-body`. It otherwise talks about leads on a
  page counting purchases.
- **The literals in the METRICS table are only a fallback** ('Conversions'),
  used if a view has no entry. Editing them does not change what either
  dashboard shows.
- **The KEYS still do not move.** `registrations` and `costPerRegistration` are
  the =META() namespace the finance sheet reads; renaming them is a migration.

**The conversion metric is called Leads, and the event it counts is a property of the
ACCOUNT.** `VIEWS[view].conversion` names the family: `registration` for Dave, whose Skool
sign-up fires CompleteRegistration, and `lead` for Montara Forge, whose form fires Lead.
`REGISTRATION_TYPES` and `LEAD_TYPES` stay separate lists and are never merged.

- **Adding the lead aliases is what fixed Montara Forge reporting zero.** It was producing
  leads the whole time; the extractor only knew registration names.
- **DO NOT merge the two lists.** The first attempt did, and Dave's total went from 17 to 33.
  His account really does carry both — 17 `complete_registration` from Skool AND 16 `lead`
  left over from unrelated older lawyer campaigns. Extraction is per row and first-match, so
  the Skool rows resolved to registrations, the old rows resolved to leads, and the totals
  summed them into a single number that is two different conversions added together. That is
  precisely the "mixture of two different metrics" failure this file already warned about,
  reintroduced by trying to be accommodating. Naming the family per view is the fix.
- **The family is never selectable from the query string.** A caller that could pick it could
  relabel one account's conversions as another's. Tested.
- **The alias double-counting trap still applies within a family.** Montara Forge returns
  `lead`, `offsite_conversion.fb_pixel_lead`, `onsite_web_lead` and
  `offsite_lead_add_20_s_calls` all reading the SAME figure; summing them reports 8 from 2,
  and it looks entirely reasonable on the tile. First-match, never sum.
- **Order is the contract.** Pixel-specific names first, because they are the events an
  advertiser deliberately configured; the generic rollups are the fallback.
- **The KEYS are still `registrations` and `costPerRegistration`.** Only the labels changed.
  Those keys are in the flat `=META("…")` namespace the finance spreadsheet reads, where a
  rename turns a saved cell into `#NAME?` with nothing on screen to explain it. Renaming
  them is a migration, not an edit.

**KPI targets — researched per account, September 2026**

Live in `KPI_TARGETS` in `dashboard.html`. The two accounts run in different markets
under different rules, so a shared target would be wrong for both.

| Metric | Peps by Dave | Montara Forge |
|---|---|---|
| CTR | 3.00% | 1.80% |
| CPC | $0.50 | $1.80 |
| CPM | $40.00 | $18.00 |
| Cost / registration | $25.00 | $40.00 |
| Cost / LP view | $1.00 | $1.20 |

*Peps by Dave* — **set for a SALES campaign optimising on CompleteRegistration**, not the broad
traffic campaign these started as. Conversion optimisation changes everything: Meta stops buying
the cheapest reachable impression and starts buying people it thinks will register, so CPM rises
steeply and a high CPM is the price of intent rather than waste. The sales campaign runs near $43
CPM and produces every registration the account gets; the broad campaign sits at $9 CPM and
produces none. An earlier $2.00 CPM target, set against broad delivery, flagged a working
conversion campaign as failing. **Cost per registration is now the metric that matters; CPM is
context for it, not a goal.**

e-learning is the strongest vertical on Meta (2.74% CTR, $26.80 median CPA,
the only category whose CPM fell year over year). **But peptides sit in Meta's Health and
Wellness Special Ad Category**, which removes interest, behaviour and sub-15-mile geo
targeting. That forced-broad audience is why the account runs a ~$1.22 CPM against roughly
$12 for unrestricted e-learning, and why CTR sits near 0.7% rather than 2.7% — cheap
unfiltered reach that converts at a lower rate. Targets are set against what broad reach can
realistically do. **Do not "fix" the CTR target upward to the e-learning benchmark** without
first checking whether the account has left the Special Ad Category.

*Montara Forge* — home improvement CTR ~2.0%, construction CPM ~$20.55, home improvement CPC
~$2.45, concrete leads $30–60 with construction averaging $45. Utah CPCs run about 28% under
the US average, so click and impression targets are discounted and the lead target sits near
the low end of the concrete range.

**Direction matters.** `KPI_DIRECTION` marks each metric up or down. A cost metric is scored
inverted — being UNDER a CPC target is the win — so a cheap click is never reported as a
failure. Adding a metric without adding its direction leaves it unscored, which is the safe
default.

**Only rate and cost metrics are scored.** Spend, impressions, reach, clicks and conversion
counts scale with budget and date range, so no fixed target applies and they stay uncoloured.
The legend says so explicitly rather than leaving it to be inferred.

**Time granularity — hourly is the floor**

Meta's Insights API has no sub-hourly reporting. `time_increment` accepts 1–90 (days),
`monthly` or `all_days` — nothing below a day. Sub-daily exists only as the
`hourly_stats_aggregated_by_advertiser_time_zone` **breakdown**, which is what a single-day
range uses. There is no minute-level ad reporting to build on; do not go looking for one.

- Hourly is a breakdown, not a finer increment. `time_increment=1` over one day returns one
  row, not twenty-four, and the two cannot be combined.
- Today stops the axis at the hour in progress; a past day gets all 24. Truncating a completed
  day at the current clock hour hides almost all of it.
- The Today button sends `preset=today` so **Meta** resolves the day in the ad account's
  timezone. Computing it from the browser asks for the wrong day whenever the two differ, and
  returns an empty set that reads as a fault. Ads Manager reports on the same timezone, so the
  two agree by construction.
- Meta lags real time by up to about an hour, so an empty Today shortly after midnight is
  normal, not a bug.

**Lifetime is Meta's `date_preset=maximum`, not a start date we invent.** Guessing a start
means guessing wrong in one of two ways: too early and every chart carries months of empty
leading axis, too late and the account's first weeks silently vanish. Meta resolves it against
what the account actually has, capped at 37 months.

- The response therefore reports **`range` as what Meta resolved**, `requestedRange` as what
  was asked for, and `rangePreset` naming which preset was in play. For a preset the client
  builds its x-axis from `range`, not from its own arithmetic — otherwise the axis and the data
  sitting on it disagree.
- A lifetime range that comes back three days wide means the account is three days old. That is
  an answer, not a failure.
- `days` on a range is a NUMBER for the day presets and the STRING `'max'` for lifetime.
  `Number('max')` is `NaN`, which `|| 30` would silently turn into a 30-day window — so every
  path that reads it checks for `'max'` first.

**A missing timestamp prints nothing, not "Invalid Date".** An unparseable `fetchedAt` rendered
as "Invalid Date" reads as a fault in the data rather than in the clock.

**Known upstream caveats surfaced in the UI**

- Meta conversion values under-report for some date ranges and attribution keeps filling
  in for days. The results panel carries a standing note saying so.
- `action_attribution_windows` is deliberately NOT sent. The 7-day and 28-day view-through
  windows were removed from the API in January 2026; omitting the parameter uses the
  account default. If explicit windows are ever needed, use click-based windows plus
  `1d_view` only.
- If no pixel is reporting, the endpoint says so and labels the figures as a click proxy
  rather than silently showing clicks where sign-ups are implied.

---

## AI ANALYSIS PANELS (/dashboard → Performance)

Two panels between the KPI tiles and the charts. One diagnoses the current
snapshot, the other reads how the curves are moving. They are a **synthesis
layer** and are styled to say so — flat surface, coloured spine, no tile lift.

| File | Role |
|---|---|
| `lib/analysis-prompts.js` | **Every word the model is told.** Business context, diagnostic framework, output contract. |
| `api/ads-analysis.js` | Transport only: session gate, sanitising, the Anthropic call, the cache. |
| `test/analysis.test.mjs` | `node test/analysis.test.mjs` — no creds, no network. |

**To tune an analysis, edit `lib/analysis-prompts.js` and nothing else.** The
split exists so that changing what the model says never means reading transport
code, and so the prompts are reviewable as prose rather than as string
concatenation buried in a handler.

**GET reads, POST generates. This is the cost control.** A page load calls GET,
which returns whatever is cached and never contacts Anthropic. The client POSTs
only when GET comes back null — nobody has ever run that panel for that account
— or when the reader presses refresh. Verified in the tests: a cached load makes
**zero** model calls.

- **Each panel refreshes independently.** Two buttons, two cache entries. A
  trend reading that is still good should not be thrown away to re-run the KPI one.
- **A failed regeneration never replaces the analysis on screen.** The error is
  appended underneath with a Try again button, and the timestamp keeps pointing
  at the last SUCCESSFUL generation. Losing a good reading because the retry
  failed is the worst outcome available here.
- **An empty range is answered without paying for it.** No impressions means no
  diagnosis to make; the panel says what to widen instead.

**The cache is per VIEW and panel, not per person.** Both roles that can see an
account see identical numbers, so a per-user cache would buy the same answer
twice. It is encrypted at rest through `lib/secure-store` for the same reason
the finance ledger is — a Vercel Blob store is public.

**Model: Sonnet** (`ANTHROPIC_MODEL`, defaulting to `claude-sonnet-5`). The
framework needs real reasoning across a dozen interacting numbers, which Haiku
flattens; Opus costs several times more for a judgement Sonnet already makes.

**Two accounts, two sets of economics, and one of them is PROVISIONAL.**
`ACCOUNTS` in the prompts file carries both.

- **Dave's figures are the owner's, verbatim** — $9/month, $18 breakeven, $15
  baseline CPA, $40–50 kill threshold, ~$50/day budget.
- **Montara Forge's are researched benchmarks, not agreed numbers**, so it is
  flagged `provisional: true` and the panel prints a line saying so. A lead is
  also not a sale, so that prompt is explicitly told **not to assert
  profitability** — close rate and job value are not in this data.

**The model answers through a FORCED TOOL CALL, not prose.** `report_analysis`,
whose `input_schema` is the contract; the reply arrives as `input` on a
`tool_use` block with nothing to parse.

- **This replaced a bare-JSON-in-the-reply approach that failed outright.** Both
  panels returned "no JSON object in the response": asking for an object in
  prose competes with every reason a model might put something before it — a
  preamble, a code fence, a thinking block carrying no `.text`, an empty content
  array, a reply truncated before the first brace — and every one of those
  arrived as the same unparseable answer. A tool call has no envelope to get
  wrong.
- **The prompt and the mechanism must agree.** `OUTPUT_CONTRACT` describes the
  tool, not a JSON object. A system prompt still asking for JSON would be an
  instruction the model is structurally prevented from following.
- **A prose reply is still recovered** by `parseAnalysis`, and only `type:
  "text"` blocks are read — the old code took `.text` off every block, so a
  thinking block contributed an empty string and broke it silently.
- **An unusable reply names `stop_reason` and the block types it saw.** The old
  message was one sentence for five different causes and diagnosed none of them.

- Markdown would have to be parsed back into the callout and paragraph shapes,
  which is guesswork. A fixed shape also kills the chat register outright —
  there is nowhere for "Sure! Let me analyse…" to go.
- `verdict` drives the spine colour and `flag.level` the callout, so both are
  **checked against a fixed set**; an invented value falls back rather than
  reaching the CSS and styling nothing.
- Callout colours are `--kpi-good` / `--kpi-warn` / `--kpi-bad`, which exist per
  palette. **Never hardcode a hex here** — a red picked for the light view is
  unreadable on Dave's near-black one. Each level also states its own word
  ("Action needed", "Watch", "Opportunity") so colour is never the only carrier.
- `finding` keeps `\n\n`; the panel splits on it to render separate paragraphs.
  The control-character sanitiser deliberately excludes `\u000a` for that field
  and includes it for single-line ones. Tested.

**Campaign and ad names are untrusted.** They are free text typed by whoever
built the campaign and they go into a prompt, so the system prompt tells the
model to treat them as labels and to report anything that reads like an
instruction. Control characters are stripped server-side before they get there.

**The per-ad rows exist for the kill-threshold check.** An account total can
never reveal one ad burning $52 inside a healthy average, which is step 2 of the
framework. Capped at 25 rows.

---

## SOCIAL POSTING (/dashboard → Peps by Dave → Social post)

Upload a finished video, generate a caption per platform, post to all four at once.
Instagram, Facebook, YouTube Shorts, TikTok. **X is out of scope by decision** — posting
video there needs a paid API tier. Do not add it back without that being agreed.

| File | Role |
|---|---|
| `lib/social/platforms.js` | Registry: limits, hashtag ranges, required env vars, constraints. |
| `lib/social/adapters.js` | One publish function per platform. |
| `api/social-upload.js` | Issues the Blob client token. Web-standard handler, not (req,res). |
| `api/social-captions.js` | Anthropic call. The ONLY place ANTHROPIC_API_KEY is read. |
| `api/social-publish.js` | GET = status, POST = publish. |
| `test/social.test.mjs` | `node test/social.test.mjs` — no creds, no network. |

**This is why package.json now exists.** The static site still has no build step. The
dependency is `@vercel/blob`, needed because a finished video is far past the 4.5 MB
serverless request body limit, so the browser uploads straight to Blob. `"type": "module"`
is load-bearing: without it every existing ESM function silently becomes CommonJS.

**The browser half has no bundler.** `@vercel/blob/client` is imported from a pinned
esm.sh URL, lazily, the first time an upload starts. Keep the version pinned.

**Rules that are load-bearing, not preferences**

- Captions are written per platform, never one caption reshaped. That is the feature.
- Limits are re-checked server-side AND in the UI. The model is not trusted to have
  counted, and the count must include hashtags — they come out of the same budget on all
  four, so counting the caption alone reads as passing until the platform rejects it.
- Publishing is concurrent and independent. A video already live on Facebook cannot be
  un-posted because TikTok refused it, so **partial success is a real outcome** and each
  platform reports its own result. Never collapse that into one status line.
- An unconfigured platform fails the whole request BEFORE anything posts. Not starting is
  far easier to recover from than half-posting.
- `videoUrl` is restricted to our own Blob host. Accepting an arbitrary URL would turn
  the endpoint into a way to make the server fetch anything.

**Credentials — posting is a SEPARATE Meta app from ads**

App Review is per app and per permission, so an app awaiting review for
`pages_manage_posts` cannot disturb the ads dashboard, and a revoked posting token does
not take insights down. The env vars are deliberately independent of the ads ones.

| Platform | Variables |
|---|---|
| Instagram | `IG_USER_ID`, `IG_ACCESS_TOKEN` |
| Facebook | `FB_PAGE_ID`, `FB_PAGE_ACCESS_TOKEN` |
| YouTube | `YOUTUBE_CLIENT_ID`, `YOUTUBE_CLIENT_SECRET`, `YOUTUBE_REDIRECT_URI` |
| TikTok | `TIKTOK_CLIENT_KEY`, `TIKTOK_CLIENT_SECRET`, `TIKTOK_REDIRECT_URI` |
| Captions | `ANTHROPIC_API_KEY` |

Use `?debug=meta-assets` on `api/meta-insights` (master only) to discover Page and
Instagram ids and check which scopes a token actually holds.

**Known platform gates — surfaced in the UI, not worked around**

- **TikTok** restricts an unaudited app to **SELF_ONLY** posts — visible to the account holder
  and nobody else. Not drafts: they publish, they are just invisible. `publishTikTok` therefore
  calls `creator_info/query` FIRST and posts at the most public level in the
  `privacy_level_options` TikTok actually returns. **Never hardcode a privacy level** — an
  earlier version sent `PUBLIC_TO_EVERYONE` unconditionally, so the very first post any new
  integration made was rejected. Querying creator info is also a TikTok UX requirement, and it
  is where `comment_disabled` / `duet_disabled` / `stitch_disabled` come from; those are the
  creator's own settings and sending `false` over them is refused.
  The success message leads with the visibility, because "posted" for a video only the owner can
  see is the half-truth that costs weeks of waiting for engagement.
  PULL_FROM_URL also needs the hosting domain verified — a Blob URL is refused until
  `blob.vercel-storage.com` is verified or the file is served from a verified domain.
  TikTok access tokens expire every **24 hours**, so a failure here is usually staleness rather
  than a wrong value, and the error says so.

  **TikTok is connected by OAuth, not by a pasted token.** A 24-hour token cannot live in an
  environment variable — it would need replacing before most days were out — so
  `api/tiktok-auth.js` runs the Login Kit round trip and `lib/social/tiktok-auth.js` stores the
  pair encrypted, refreshing the access token in place. Refresh tokens last a year.

  - **Two credential sets, either sufficient.** `envAlt` on the registry entry is what says so:
    the app keys, or a `TIKTOK_ACCESS_TOKEN` pasted in whole. Requiring both would mean the
    OAuth path could never report itself configured; requiring only the token would mean the
    app keys never did.
  - **Configured is not connected**, and the pill says so. `needsAuth` marks a platform whose
    credentials being present proves nothing about an account being attached; the panel upgrades
    the pill to Connected only once `creator_info` answers. A pill reading Connected up until
    the first post fails is the failure mode this exists to prevent.
  - **The Connect button is a link, not a fetch.** OAuth is a full-page journey to TikTok and
    back; there is nothing for an XHR to do with a 302 to another origin.
  - **`/api/tiktok-auth` is session-gated and always was.** Pasting it into a fresh tab returns
    `unauthenticated` — correct behaviour, and the reason the flow has to start from a button
    inside the signed-in page.
  - **The redirect URI is pinned** by `TIKTOK_REDIRECT_URI`. It is otherwise derived from
    `x-forwarded-host`, so reaching the dashboard on a `*.vercel.app` host would send TikTok a
    redirect_uri that does not match the registered one, and the flow dies on a bare
    `invalid_request`. TikTok compares it byte for byte, twice — once for the code, once for
    the exchange — which is also why one endpoint serves both legs.
  - **The success leg redirects to `/dashboard?tiktok=connected`**, and the page opens
    that tab and strips the marker. The failure legs stay on their own page: a message that
    vanishes into a redirect is a message nobody reads.

  **The panel asks nothing — deliberately, and against TikTok's UX guidelines.** It was an
  audience selector, three interaction toggles and a commercial-disclosure block. It is now two
  lines of text: who is being posted to and at what visibility, then the required declaration.
  Only the caption box remains as an input. **This was an explicit product decision, taken
  knowing the cost** — TikTok's Content Sharing guidelines require the creator to pick the
  audience with no default, and a reviewer who sees no picker may reject the submission. If the
  app is rejected on UX grounds, this is the first thing to restore; the removed markup is one
  commit back.

  What did NOT change, and must not:

  - **The privacy level is still `mostPublicLevel(j.privacyOptions)`, never a hardcoded
    string.** "Locked to Everyone" is not implementable today: an unaudited app is offered only
    `SELF_ONLY`, so sending `PUBLIC_TO_EVERYONE` fails `validateTikTokOptions` and nothing
    posts. Reading TikTok's own list means the panel says SELF_ONLY now and resolves to Everyone
    by itself the day the audit lands — with no edit, and no window where it silently posts
    somewhere unintended.
  - **The interaction toggles track the account** (`allowComment = !j.commentDisabled`), rather
    than asserting `true`. A creator who has switched comments off in TikTok cannot have them
    switched back on from here; sending `true` over their own setting is refused by the API.
  - **The server-side check is untouched.** `validateTikTokOptions` still demands a privacy
    level that is actually in the allowed list. The client settling the value instead of asking
    for it does not make the backstop redundant — it is the only thing standing between a bad
    resolve and a rejected post.
  - **The visibility is stated in the panel**, leading the line, because "posted" for a video
    only the account holder can see is the half-truth that costs weeks of waiting on engagement
    that cannot arrive.
- **YouTube** forces uploads to private until the API project passes its audit, and an upload
  costs 1600 of the default 10,000 daily quota units, so about six uploads a day.

  **A video uploaded by an unaudited project is locked private PERMANENTLY.** Not until the
  audit — for good. There is no appeal, and YouTube Studio cannot change it; the only fix is
  re-uploading by hand. This is strictly worse than the TikTok gate, where the post survives and
  visibility lifts on approval. **Do not push real content through this pipeline before the
  audit passes** — every video spent that way is spent for nothing.

  The **YouTube Data API compliance audit is a THIRD approval**, distinct from both Google
  verifications and very easy to conflate with them:

  | Approval | What it lifts |
  |---|---|
  | OAuth branding verification | App name and logo on the consent screen. Cosmetic. Triggered by uploading a logo — remove the logo and the requirement disappears. |
  | OAuth sensitive-scope verification | The "Google hasn't verified this app" interstitial. |
  | **YouTube Data API audit** | **The permanent private lock. This is the one that matters.** |

  **YouTube is connected by OAuth too**, through `api/youtube-auth.js` and
  `lib/social/youtube-auth.js`, in the same shape as TikTok: app keys in the environment, the
  refresh token obtained by the round trip and stored encrypted, a **Connect YouTube** button in
  the Social post tab. `envAlt` keeps a hand-pasted `YOUTUBE_REFRESH_TOKEN` working.

  It exists for a different reason than TikTok's, and the difference matters:

  - **Google's refresh tokens do not expire on a clock — unless the OAuth app was in "Testing"
    when the token was minted, in which case they die after 7 DAYS.** The failure arrives as
    `invalid_grant`, whose raw description is "Bad Request", which sends people to check their
    client secret. `tokenRequest()` rewrites that one error to name the actual cause. Publishing
    status lives at **Google Auth Platform → Audience**, not under APIs & Services any more.
  - **`access_type=offline` AND `prompt=consent` are both required, and both fail silently.**
    Without the first, Google returns no refresh token at all. Without the second, it omits one
    on every authorisation after the first — so reconnecting to fix a problem stores a document
    with nothing to renew from, and the integration works for exactly one hour. Tested.
  - **A refresh response carries no `refresh_token`.** `shape()` takes the previous document
    so the existing one is carried forward; overwriting it with a null would break the *next*
    refresh rather than this one, which is the hardest kind of bug to trace back.
  - **An exchange that yields no refresh token is refused, never stored.** A document with an
    access token and no refresh token looks connected and works until the hour is up.
  - **Only `youtube.upload` is requested.** It is a SENSITIVE scope; the broader `youtube` and
    `youtube.force-ssl` are RESTRICTED and would pull in a security assessment for access this
    app never uses.
  - **The redirect URI is pinned** by `YOUTUBE_REDIRECT_URI` for the same reason TikTok's is,
    and must be registered on an OAuth client of type **Web application** — a Desktop client has
    no redirect-URI field at all, which is what produces "Access blocked: this app's request is
    invalid". That error reads like a verification wall and is not one.
- **Instagram** caps publishing at 25 per account per rolling day.
- **YouTube is the only platform we PUSH bytes to.** The other three fetch the URL
  themselves, which costs one small call regardless of file size. The YouTube adapter
  streams blob → function → Google without buffering, but a large file can still exceed
  the function time limit. That is the known weak point.

---

## FINANCES (/dashboard → Peps by Dave → Finances)

Cash flow for Dave's business: what is coming in against what is going out, this month.
Sits behind the same sub-tabs as Social post, so it is **Dave's view only** and hidden
entirely on Montara Forge.

| File | Role |
|---|---|
| `api/finance.js` | Reads Meta, projects the month, syncs and reads the sheet. |
| `lib/finance/config.js` | Fallback figures, the include filter, month/day arithmetic. |
| `lib/finance/sheets.js` | Google Sheets: JWT auth, read, write, first-run setup. |
| `test/finance.test.mjs` | `node test/finance.test.mjs` — no creds, no network. |

**Two kinds of figure, kept visibly apart.** Every row carries a `live` or `entered` tag.
That is not decoration — a stale number nobody can tell is stale is worse than a blank. Do
not remove the tags or merge the two kinds into one undifferentiated table.

### Ad spend = already spent + still to come

The month's cost has two halves and the page shows both, because the decision usually turns
on which half is moving:

- **Already spent** — real spend, per ad set, `date_preset=this_month`, so Meta resolves the
  month in the ad account's timezone exactly as Ads Manager does.
- **Still to come** — the daily budgets currently set, times the whole days left in the month.
  This is what makes a new ad set appear in the forecast the moment it is created, before it
  has delivered anything, and what makes editing a budget in Ads Manager move this page.

Today is deliberately excluded from "days left": month-to-date already covers the part of
today that has happened. The rest of today is a small, known understatement.

The day is read in the **ad account's timezone** (`todayIn()`), never the server's. Off by one
for most of every day is bad enough; on the 1st or the 31st it is the whole figure.

Things that are easy to get wrong here, all covered by tests:

- **Meta returns budgets in MINOR UNITS.** A `daily_budget` of `1000` is ten dollars. Reading
  it as whole currency overstates the costs a hundredfold and the page still looks entirely
  normal. `minorToMajor()` is the only place that conversion happens.
- **Campaign budget optimisation vs ad set budgets.** A CBO campaign holds the budget and its
  ad sets hold none, but Meta returns both objects. Summing both levels doubles the total, so
  a campaign with a budget short-circuits its ad sets and its ad sets' spend rolls up to it.
- **A lifetime budget is a total, not a monthly rate.** Listed and warned about, never
  projected across the days left.
- **Only ACTIVE entities project forward.** An active ad set under a paused campaign spends
  nothing. But **spend already incurred by a paused line still counts** — the money is gone
  whether or not it is configured to spend more.
- **Margin on zero revenue is `null`, not zero.** The UI renders it as an em dash.

### Recurring costs, cadence and who paid

`RECURRING_COSTS` holds the fixed monthly outgoings. Three today: Higgsfield
($99/mo), the Skool subscription ($99/mo, paid by Mouayed) and the domain
($24/yr, paid by JT). Monthly recurring is therefore **$200, not $222**.

**`cadence` is load-bearing now and was not before.** It sat on the cost shape
with nothing reading it, so every amount went straight into a monthly total. A
$24/yr domain entered that way adds $24 to ONE month rather than $2 — a figure
wrong by $22 that looks completely ordinary on the page. `monthlyAmount()` does
the conversion, and `normaliseCost()` is what the endpoint and the sheet seeder
both call.

- **The config states the REAL BILLED AMOUNT**, not a pre-divided one: `24` with
  `cadence: 'annual'`, never `2` with a comment explaining it. A figure someone
  can check against an invoice is worth more than one already in the right units.
- **`billedAmount` survives normalisation** and the detail line says
  "$24 billed annual", because $2 shown against a $24 receipt reads as a bug in
  the page rather than as a monthly share.
- **An unrecognised cadence falls back to monthly rather than being dropped.**
  Showing a cost in the wrong period is recoverable; silently omitting it from a
  cash flow is not.

**`paidBy` renders as a tag in the Detail column.** These costs come out of
different pockets, and a shared cash-flow page that cannot say whose money it
was is missing the one fact the page gets settled from. Omit it for anything the
business pays itself.

### The include filter

`AD_SPEND_INCLUDE` names which campaigns and ad sets count. Set it in the environment (one
pattern per line, or semicolon separated) or leave it unset to use the list in
`lib/finance/config.js`; an explicitly empty value means count everything.

Matching is loose on case and punctuation but the words must appear **IN ORDER**. That
ordering is what keeps `Dave Campaign 1 Ad Set 1` from also matching `… Ad Set - Paid` — a
set-based match would let the `1` from "Campaign 1" stand in for the missing one.

Two failure modes are handled rather than left to surprise someone:

- A filter that **matches nothing** is treated as a typo. Every line is shown and the warning
  lists the names Meta actually returned, so the fix is obvious. Obeying it would look
  identical to an account with no spend.
- An **excluded line that is still spending** is named in a warning with its figures. Silently
  dropping it would make this page disagree with the bill.

### The spreadsheet

The revenue and expense panel is a spreadsheet built here, not an embed. It is the
default view; a connected Google Sheet overrides it, and the computed table is the floor
if the ledger cannot load at all.

| File | Role |
|---|---|
| `assets/spreadsheet.js` | The engine: tokenizer, parser, evaluator, model, formats. |
| `api/finance-ledger.js` | GET/PUT the document, plus the seeded starting sheet. |
| `lib/finance/store.js` | Encrypted persistence in Vercel Blob. |
| `lib/blob-token.js` | Finding the Blob read-write token. Shared with the uploader. |
| `test/spreadsheet.test.mjs` | The engine. `node test/spreadsheet.test.mjs` |
| `test/ledger.test.mjs` | The endpoint and storage. `node test/ledger.test.mjs` |

**Scope is a ledger, not Excel.** Formulas, ranges, ~30 functions, number formats, undo,
copy/paste, insert/delete with reference rewriting, CSV export. **No** charts, pivot tables,
conditional formatting, real-time collaboration, revision history, data validation or merged
cells. Everyone knows what a spreadsheet does, so every gap is felt — adding features here
rather than admitting the gap is how a small honest tool becomes a large dishonest one.

**`assets/spreadsheet.js` is a classic script, not a module**, because this site has no
bundler. It is written so `test/spreadsheet.test.mjs` can EVALUATE the same file the browser
loads — there is one copy of the engine and the tests run the bytes that ship. Do not convert
it to ESM without changing how the test loads it.

**Computed values are never stored.** Only what someone typed is persisted, and every value on
screen is recalculated on load. There is no cache to invalidate, so a figure cannot be older
than the Meta data behind it — which is the same principle as the rest of this page.

**Recalculation is the whole sheet, every time.** At this size that is well under a
millisecond and it makes staleness structurally impossible. Cycles return `#CYCLE!` via a
visiting set rather than hanging. Do not add dependency-graph invalidation for speed here;
the correctness is worth more than the microseconds.

**Live figures are a function, not a paste.** `=META("adSpend.monthToDate")` reads the flat
namespace `metaNamespace()` in `api/finance.js` builds on every load. That namespace is a
public contract: **add keys freely, rename them never** — a rename silently turns somebody's
cell into `#NAME?`. The toolbar dropdown is generated from the real keys, so the figures are
discoverable without documenting them somewhere that can drift.

Things that are easy to get wrong, all covered by tests:

- **A range is not two independent references.** Deleting a line inside `=SUM(A1:D1)` must
  shrink it to `=SUM(A1:C1)`. Endpoint-by-endpoint rewriting turns that into `#REF!` whenever
  either end happens to be the deleted line. `deleteAxis()` moves the start when it is PAST the
  deleted line and the end when it is past OR ON it; that asymmetry is what shrinks rather than
  slides. Only a range whose every line is gone becomes `#REF!`.
- **Moving cells without rewriting formulas** leaves `=SUM(A1:A3)` pointing at the wrong rows.
  It still produces a number, just the wrong one, which is the worst kind of wrong.
- **`"$1,200.00"` pasted from a statement must become the NUMBER 1200**, formatted as currency.
  Stored as text it drops silently out of every SUM beneath it.
- **`&` binds looser than `+`.** `="Total: "&2+3` is `Total: 5`. Get the precedence table wrong
  and the error is invisible until someone reads a label.
- **A formula copied down moves its relative references and not its anchored ones.** That
  distinction is the only reason `$` exists.

**Closing an editor is a paint, not an edit.** `commitCell()` does nothing when the text is
unchanged; `endEdit()` used to skip its repaint on that path, which left the `<input>` sitting
in the cell — showing the formula instead of its value, with an outline that read as a selection
nothing could clear, one per cell ever opened that way. **Never make the repaint conditional on
the edit having happened.**

**A line selection is just a range.** Clicking a row or column header selects from one end to
the other, so colour, format, delete and copy all work on a whole line with no special case
anywhere. Headers light up only when their entire line is covered.

**Resize grips are absolutely positioned over the headers**, not children of them: a sticky
`<th>` clips its overflow, so a handle inside one is only half grabbable at the boundary that
matters. They are re-laid out on render, on scroll and on window resize, all from live
geometry. A drag writes the size live but records **one** undo entry, at the end — otherwise a
single drag buries the previous edit under sixty identical snapshots.

**Row heights and column widths are keyed by POSITION** — a row index, a column letter — so
every structural edit has to move them (`shiftSizes`). An edit that leaves them alone silently
reassigns every size below the change to the wrong line: not a crash, just a layout that stops
being the one that was laid out.

**Background tints are NAMES, not colours.** This page has a light palette and a near-black
one; a colour picked against either is often unreadable on the other. A name (`amber`,
`green`, `red`, `blue`, `purple`, `grey`) resolves to a translucent tint in the stylesheet,
so it reads on both grounds, cannot carry markup, and is trivial to validate server-side. Cell
borders (`thin`/`medium`/`thick`) use `outline` rather than `border` so a weight change never
moves anything and they compose with the selection's inset shadow. **`Sheet.TINTS` and
`Sheet.BORDERS` must match the classes in the stylesheet** — a name with no class is a silent
no-op that looks exactly like the click not registering.

**Every toolbar style is a toggle**, and the decision is made across the WHOLE selection
(`uniformStyle`), never per cell. Deciding per cell turns one click on a mixed selection into
a checkerboard — half the cells switching on while the other half switch off. So: if every
selected cell already has that fill, border or format, the click removes it; otherwise the
click applies it to all of them.

- The explicit **No fill** / **No border** controls at the end of each group always clear,
  whatever the current state. That is what makes them useful on a mixed selection, where no
  swatch is lit and there is nothing to "click again".
- `paintToolbarState()` lights the swatch, border and format that the selection actually has,
  and lights nothing when the selection is mixed. Without it a toggle is a guess — nothing on
  screen would say which colour is already on, so nobody would think to click it twice. It
  runs from `paintSelection()` rather than `syncFormulaBar()`, because Ctrl+A and Escape
  repaint the selection without going through the formula bar.

**`saveLedgerNow()` names every field it sends.** `version` and `updatedAt` are the server's
to set, so the payload is built explicitly rather than sending the document whole. Anything
that becomes part of the sheet must be added there too — omitting `rowHeights` once already
cost a round of resizing that silently did not save.

**A selection that has lost focus dims rather than disappearing.** It is still where you left
it, and it is visibly no longer taking your keystrokes.

**Storage is encrypted.** A Vercel Blob store is PUBLIC — every object is served at a URL with
no authentication in front of it — and this document is a business's revenue and costs. So
`lib/finance/store.js` encrypts with AES-256-GCM before writing and decrypts after reading. The
key is derived with HKDF from `DASHBOARD_SESSION_SECRET`, under a distinct salt so it can never
coincide with the cookie signing key. **Do not store this document in plaintext**, and do not
"simplify" the encryption away because Blob URLs look unguessable.

**Concurrent saves are refused, not merged.** A PUT carries `baseVersion`; a mismatch is a 409
that hands back the version that won. Last-write-wins would be fine for one person and silently
destructive for two, and the destroyed work is unrecoverable.

**A document from a browser is untrusted.** `sanitise()` checks every cell key against a
reference pattern, allows only known formats, and caps formula length, text length, cell count,
row and column counts and column widths. Unbounded input is how an internal tool becomes a way
to fill someone else's storage bill.

**`lib/finance/store.js` exposes `useBlobClient()`.** An ES module namespace is frozen, so a
test cannot swap `@vercel/blob`'s exports the way it can swap `globalThis.fetch`. The seam
exists so the half that can lose someone's work is testable. Nothing in production calls it.

**The grid states its own alignment and select width.** This page's base styles are written for
the metrics tables: `th, td { text-align:right }` and `select { width:100% }`. Both are right
there and wrong in a grid, so `.ss-cell` sets `text-align:left` and `.ss-bar select` sets
`width:auto`. Removing either re-breaks it.

### The Google Sheet

An ALTERNATIVE to the built-in grid above, used when it is configured: a real Google
spreadsheet, embedded and editable in place. Setting three environment variables is an explicit
choice to use it, so it wins when present. Two tabs, and the split is the whole contract:

- **`Entered`** — yours. Columns: Type (`Revenue`/`Expense`), Line, Monthly, Note. Created and
  seeded once, then never written to again. Rows are classified by the Type column rather than
  by position, so reordering rows cannot move a figure to the other side of the ledger.
- **`Live`** — the dashboard's. Cleared and rewritten on every sync; anything typed there is
  lost. Carries the spend figures and the per-line breakdown.

Setup is three environment variables: `FINANCE_SHEET_ID`, `GOOGLE_SHEETS_CLIENT_EMAIL`,
`GOOGLE_SHEETS_PRIVATE_KEY` (a service account with Editor access to the sheet). Both tabs are
created on first sync, so a blank spreadsheet is enough to start.

- **No SDK.** Minting the JWT is one `crypto.sign` call and the REST API is three endpoints —
  a smaller surface than a dependency to pin and audit. The access token is cached in module
  scope, keyed by the account email so a rotation cannot serve the old one.
- **A PEM pasted into a dashboard env var arrives with escaped newlines**, sometimes wrapped in
  quotes. `sheetsConfig()` handles both; without that, setup fails with an opaque OpenSSL
  decoder error that points nowhere.
- **GET reads, POST syncs.** Opening the page never writes to the sheet as a side effect of
  being looked at; pressing Refresh does what it says.
- **`src` is set once.** Reassigning it on every refresh would reload the iframe and discard
  whatever cell was being typed into.
- **The table is the fallback, not dead code.** If the sheet is unconfigured or unreachable the
  panel reverts to it and says which. A finance page showing nothing because a third party is
  down is worse than one showing the figures it already has, clearly labelled.

**Skool has no public API** — no REST, no webhooks, no analytics export. Stripe is the only
programmatic surface, via Skool's payment flow. Until that is wired, MRR is typed into the
sheet. Do not go looking for a Skool API; there isn't one.

**`buildRichTable()` exists because these rows carry markup** — source tags and signed,
coloured figures — which `buildTable()`'s `textContent` cannot express. Its cell strings are
built in the page, never from user input.

**The sticky time selector is pane-aware.** `#controls` lives inside the Performance pane, so
on any other pane its rect is all zeros, which reads as "scrolled past" and floats a date
picker over a page it does not drive. `evaluate()` therefore tests
`social.pane === 'performance'` first, and `showPane()` re-runs it — no scroll event fires on
a tab click.

---

## GROWTH INTELLIGENCE (/dashboard → Peps by Dave → Growth Intelligence)

Member analytics for the Skool community, lined up against the daily Meta ad history. A
fourth sub-tab on Dave's view, with its own twelve-section sidebar. `node test/growth.test.mjs`.

| File | Role |
|---|---|
| `assets/growth/engine.js` | **Every calculation.** Pure ES module: parsing, identity, replay, all metrics. No DOM, no network. |
| `assets/growth/ui.js` | Shell, shared widgets, the analytics pages. Loaded lazily by `openGrowth()`. |
| `assets/growth/ui-admin.js` | Pages that change data (reconciliation, member record, settings) and the AI/report page. |
| `assets/growth/demo.js` | Demonstration data, generated as CSV and pasted text and run through the real parsers. |
| `assets/growth/growth.css` | Component styles. **Colours are NOT here** — see Theming below. |
| `api/growth.js` | The member database: GET, POST an import, PUT settings/corrections. |
| `api/growth-meta.js` | Stored ad history: GET reads, POST syncs, `?cron=1` is the daily job. |
| `api/growth-ai.js` | The AI analyst. Transport only. |
| `api/growth-report.js` | Weekly report by email, and its Monday cron. |
| `lib/growth/store.js` | Encrypted Blob paths. |
| `lib/growth/meta-sync.js` | The read-only Meta sync. |
| `lib/growth/analyst-prompt.js` | Every word the analyst is told. |

**The spec asked for Next.js, Supabase and OpenAI. It was built on this site's own stack
instead, deliberately**: static HTML + Vercel functions + encrypted Blob + the Anthropic key
already here. The request was "a tab on the dashboard", and a second framework, database and
login beside the first would have been three more things to keep in sync for no gain at this
size. Chart.js stands in for Recharts for the reason already given above (no React).

### The model is a replay, not a table

**The database is an ordered list of imports plus a list of manual corrections. Member
history is rebuilt from them on every render by `buildState()`.** Nothing derived is stored.

- **A new CSV cannot overwrite history** — it is one more entry in the list.
- **Reversing an import is exact**: flag it in the index, replay without it. Restoring is the
  same flag cleared. The import blob is never deleted.
- **Changing a setting recalculates everything**, because nothing was baked in at import time.
- Imports replay in order of `observedAt` — the moment the export DESCRIBES, which the admin
  sets at upload (it defaults to the file's modified time). Uploading an old export late slots
  it into the past where it belongs.

**Do not add a "current status" column anywhere, and do not cache a computed figure.** The
first time one is stale against the imports, the page is wrong with nothing to show for it.
The whole replay over ~750 members and nine imports runs in ~150 ms.

### Three precisions, never blurred

Every event carries `precision`:

| | Meaning | Example |
|---|---|---|
| `exact` | a date something actually stated | CSV join date; "Trial canceled Oct 1, 2026" |
| `estimated` | derived from a rule | trial end = start + trial length; first payment placed on the trial end |
| `window` | only bounded by two observations | went missing between the Sep 25 and Oct 7 exports |

For a `window` event, `day` is the day it was **observed** and `window` holds the bounds.
**Nothing invents a date inside a window.** `dailySeries()` returns a parallel `soft` count
per metric per day, and the timeline draws those days with hollow points.

### What the dashboard must never conclude

These are the rules the tests exist to hold. Each was a tempting shortcut.

- **Missing from an export is not a cancellation.** It is `missing_unverified`, labelled
  "Missing From Latest Export — Status Unverified", counted nowhere as churn, and excluded
  from verified MRR (shown separately as MRR at risk).
- **A trial ending is not a payment.** Outcome is `converted` only on evidence: recorded LTV
  above zero, a pasted "paid" status, or a payment recorded by hand. Otherwise it is
  `unresolved`, and it is in NEITHER half of the conversion rate.
- **Conversion rate = verified converted ÷ trials with a KNOWN outcome**, always shown with
  coverage and with the floor and ceiling if every unresolved trial went one way.
- **A shared name is not a shared account.** Matching is profile id → username → email, all
  trusted; a name alone matches automatically only when exactly one member has it, nothing
  contradicts it AND the join date agrees. Anything else is "uncertain" and Confirm-and-save
  is disabled until an administrator decides. The decision is stored ON the import.
- **No member is attributed to an ad.** `adEntities().community` is whole-community activity
  on the days an entity delivered, with `concurrentAds` beside it. Every spend-based ratio is
  labelled *blended*. `member.attribution` exists (settable by an `override` manual record)
  so real attribution can be added later with no rebuild; until a member has one,
  `profitability().attributed` is false and nothing says CAC or ROAS without "blended".
- **Revenue on a day does not belong to that day's ads.** `periodSummary()` returns
  `activity` (what happened in the window) and `cohort` (what became of the people who
  JOINED in it, however much later). Advertising is judged on `cohort`. With a 7-day trial,
  a week's own joiners cannot pay inside that week.
- **Recorded LTV is not MRR**, and a forecast is not money collected — every forecast panel
  wears `.gi-forecast-flag`.

### The free trial began 2026-09-27

**Members on a paid plan who joined before `settings.trialAppliesFrom` never had a trial.
They paid to join.** They are paying members and appear in no trial count, no conversion
rate and no trial forecast. The default is `2026-09-27`, the first full day the offer existed.

- **An empty `trialAppliesFrom` means the DEFAULT, never "there was always a trial".**
  `withDefaults()` enforces it. The first version read null as "always", so every pre-trial
  paying member was counted as a trial that converted — inflating trials started, the
  conversion rate's sample and the forecast, and dating their first payment a week late.
- **Two series, never one:** `conversions` is trial → paid; `directPaid` is "new paying,
  no trial" (`paidWithoutTrial()`). `newPaying` is their sum. A non-trial member's first
  payment is placed on their JOIN day, not join + 7.
- **CAC divides by `newPaying`, cost per trial by `trials`.** Dividing CAC by trial
  conversions alone prices every pre-trial cohort at infinity. A cohort with no trials has
  no cost per trial and no conversion rate (`null`, rendered as a dash) rather than zero.
- **A pasted trial status still makes someone a trial member whatever their join date** —
  explicit evidence from Skool outranks the date rule.
- The demo sets its own `trialAppliesFrom` to the first day of its simulated history, so it
  still has trials to show.

### Canceling is not churned

Two different states, two separate uploads on Data Reconciliation, and they are never added
together:

| | Means | Event | Counts as |
|---|---|---|---|
| **Canceling** | asked to cancel, STILL in the community | `cancel_scheduled` | a member, and paying, until they leave |
| **Churned** | has actually left | `churned` | gone; closes the paying interval |

- **Which list it was pasted into decides the status**, not the wording. Skool uses "canceled"
  for both, so inside the canceling and churned uploads `parsePaste()` takes the list's word
  for it (`defaultStatus`). The one exception is wording explicitly about a TRIAL, which is
  kept in either list. A bare "canceled" with no list context now reads as `canceling` — it
  used to read as `churned`, which is how people still in the community got counted as gone.
- **`cancel_scheduled` does not close a paying interval.** A canceling member stays in gross
  MRR and in "paying" counts (`d.isPaying` — use that, not `status === 'paying'`, anywhere
  that asks "is this person paying"). Their MRR is reported beside the total as
  `mrr.canceling`, "scheduled to end".
- **Only the churned list (or a churn recorded by hand) turns canceling into churned.**
  Passing the access-end date does not, and neither does vanishing from an export: those
  raise `cancel_overdue` and `missing_after_cancel` and ask for the churned list. If the
  churned row has no date and a known access-end date has passed, that date is used
  (`estimated`) rather than the paste day.
- **A payment that can only have happened after the request clears it** — they changed
  their mind.
- **"Churn" means a PAYING member leaving.** Someone who never paid and is in the canceling
  list canceled their trial; in the churned list, they are a trial that did not convert.
  Either way they are a trial cancellation, `d.churns` is empty for them, and they are in
  neither paid churn nor churned MRR.
- Series: `cancelRequests` (still members) and `churn` (left) are separate lines.

### Money

**Skool reports a running lifetime total per member, not a ledger.** So the TOTAL is verified
and the DATES are modelled: `derive()` places payments on the billing anchor (first payment,
then monthly or yearly) until the recorded LTV is used up, marks them `estimated`, and they
always sum to the LTV exactly (tested across the whole demo). Payments recorded by hand are
exact and come off the top.

- LTV the price and dates cannot explain → `ltv_ahead` flag, not silent absorption.
- A payment that should have shown in LTV and did not → `payment_overdue`. The member stays
  "paying" until verified otherwise; the flag is the prompt to check.
- Annual plans: one twelfth toward MRR, the whole charge toward cash, on the day it landed.
- Fees are settings (`netOf()`). The 2.9% + $0.30 default is Skool Pro; Hobby is 10%.

### Sparse exports flatter the conversion rate

**Someone who joins and leaves between two exports is in neither.** With a 7-day trial that is
most of the people who did not convert. `dataQuality()` raises `export_gap` whenever two
exports are further apart than the trial. The demo data was first built with exports 35–40
days apart and reported a 62% conversion rate against a simulated 46% — the engine was right
about what it could see. **Export at least weekly**, and paste the ended-trial and churned
lists, or the rate reads high.

### Storage — NOTHING IS EVER OVERWRITTEN

Three kinds of object under `growth/`, all through `lib/secure-store` (namespace
`peps-growth-intelligence` — do not change it; it is the key):

- `growth/db/v<version>-<time>-<rand>.enc` — settings, import index, manual records, audit
  trail. **One new object per save.** The current one is the highest version in a LISTING.
- `growth/imports/<id>.enc` — one per import: normalised rows **and the original text as
  submitted**. Written once and never edited; deleted only by the explicit Remove action.
- `growth/meta/<time>-<rand>.enc` — the daily per-ad history, a new object per sync.

**This replaced a fixed path, and the fixed path lost people's uploads.** The index used to
live at `growth/db.enc` and was overwritten on every save. Vercel Blob serves objects through
a CDN that keeps an overwritten object's OLD bytes for up to a minute, whatever
`cacheControlMaxAge` asks for. So a save that followed another inside that minute read the
previous index, added its import to THAT, and wrote it back — dropping the import saved a
moment before. Uploads "worked", the import history showed fewer imports than had been made,
and it changed again on refresh as the cache caught up.

- **A URL that has never existed cannot be served stale.** `saveDb()` writes a new name;
  `loadDb()` asks the Blob API (not the CDN) to list `growth/db/` and reads the top one.
  `secure.writeNew / listBlobs / readUrl` are the write-once helpers. **Do not "simplify" this
  back to `saveJson()` on one path** — that is the bug. `lib/finance/store.js` still uses a
  fixed path and has the same latent problem; it survives because one person saves it rarely.
- **The test stub models the CDN**: an overwritten path keeps serving its first bytes, and
  the suite asserts no `growth/` path is ever written twice. A fix that only happened to work
  against an idealised store would not have been a fix.
- **A second writer at the same version always backs out** (409), never wins on a tie-break:
  the first has already listed, seen nobody, and reported success.
- `growth/db.enc` and `growth/meta.enc` are still READ, once, as a starting point when no
  versioned object exists. They are never written again.
- The last 12 index versions and 3 Meta versions are kept; older ones are pruned.

**Lost uploads are recovered.** The import object is written before the index names it, so
the old bug left uploads stored and invisible. On every load `recoverOrphans()` lists
`growth/imports/`, and anything the index does not name, that nobody removed, and that is
older than 90 seconds (younger may be a save still in flight) is put back with a
`recovered` stamp and an audit entry. **Removed ids are remembered in `db.removed`** so a
deliberate removal can never be "recovered" back.

**"Saved" means read back.** After writing, the POST loads the index and the import out of
storage again and only answers 200 — with a `receipt` — if the index names the import and
every row is there. Otherwise it answers 502 `not_confirmed` and says it is NOT saved. The
page then makes a second, separate GET, the way a refresh would, and shows the receipt only
if the import is in that list too.

- **Imports are separate objects because a request body is capped at 4.5 MB.**
- **A PUT cannot add or remove imports and cannot rewrite the audit trail** — it may flip
  `reverted` and append audit entries, and it carries `removed` through untouched.
- **Two ways to take an import out.** *Reverse* flags it: out of every figure, kept on file,
  restorable. *Remove* is `DELETE ?import=<id>`: one import, gone for good, audited.
- The original text is only served with `?raw=1`; nothing but an audit reads it.

### One upload per list

Data Reconciliation has four slots — `E.SLOTS`: the Skool CSV, active trials, canceling
members, churned members — and **each holds one upload at a time**. `slotOf(import)` says
which. A full slot shows "Uploaded", the file, its row count and dates, and a Remove button;
its uploader is not rendered. The server enforces it too (409 `slot_occupied`).

- **This is the owner's explicit rule, and it has a cost worth knowing**: with one CSV at a
  time there is no second snapshot to compare against, so "missing from export", returns
  between exports, price changes and LTV deltas — everything the replay learns by diffing two
  CSVs — only appears if an older import is still in the list. Departures now come from the
  canceling and churned lists. The engine still supports multiple snapshots; the slot rule is
  one check in the POST and one in the page. If history across exports is wanted back, relax
  it for the `csv` slot there and nowhere else.
- Imports from the older combined "ended trials and churned" box have context `unknown`,
  occupy no slot, and show only in Import history.
- A slot can hold more than one upload from before the rule (or after a recovery); it lists
  them all and stays closed until every one is removed.

### The Meta sync

- **Read-only by construction.** Every request is a GET. The only credential is the same
  `ads_read` token the Performance tab uses, reached through helpers now EXPORTED from
  `api/meta-insights.js` — so there is still one place that reads a Meta token, one backoff
  policy and one definition of a registration. Do not re-implement any of them in `lib/growth`.
- Level `ad`, `time_increment=1`. First sync is `date_preset=maximum`; after that each sync
  re-reads the last **35 days** and REPLACES that window, because Meta keeps revising recent
  days. A full re-sync replaces what Meta still reports and **keeps anything older** — Meta
  caps history at 37 months, and aged-out days are exactly what this store is for.
- **"When an ad ran" is its delivery days**, grouped into runs by `adRuns()`; a gap is a
  pause. Explicit pause/resume times come from `/activities` when that edge answers, and a
  failure there is a logged note, never a failed sync.
- Rows are stored positionally (`[day, adId, spend, impressions, reach, clicks, linkClicks,
  lpv, conv]`) because there are a great many of them; `indexMeta()` is the only reader.
- Ad spend is in the **ad account's** timezone; membership days are in the **business**
  timezone from Settings. When they differ the page says so (`tz_mismatch`).

### Scheduled jobs

`vercel.json` declares two crons: the daily sync (`/api/growth-meta?cron=1`) and the Monday
report (`/api/growth-report?cron=1`). **Both require `CRON_SECRET`**, which Vercel sends as a
bearer token. Without the variable there is no way to tell Vercel's scheduler from anyone
else, so the cron path refuses — it does not fall back to being open.

### The AI analyst

- **It is handed one thing: `buildDigest(ctx)`**, built in the browser from the data on
  screen. The model can only see figures the engine computed, already labelled estimated /
  blended / unresolved. The digest carries **no member names or emails** (tested).
- Forced tool call (`answer_question`), same reasoning as the analysis panels. `basis[].kind`
  is checked against a fixed set — verified / estimate / forecast / correlation / missing.
- **To change what it says, edit `lib/growth/analyst-prompt.js` and nothing else.**
- `insights()` in the engine is the rule-based layer: no model, always available, each line
  labelled with its kind. Any insight naming an ad must say it is not attribution (tested).
- Uses Anthropic, not OpenAI, because the key and the calling pattern were already here.

### The Report tab

A written report for any time frame the reader picks: ad performance set against sign-ups,
cancellations requested and churn, whether that was profitable and by how much, and what to
change. Sidebar section 11. `report: true` on `api/growth-ai.js`.

- **The model writes the prose; the engine supplies every number.** It is given
  `buildReportDigest(ctx, from, to)` and nothing else. The "figures" table inside the report
  is rendered by the PAGE from `E.overview()`, captured at the moment of generation, so the
  table and the narrative describe the same data and the model never fills in a table cell.
- **It shares the analyst's hard rules verbatim.** `reportSystem()` takes everything in
  `ANALYST_SYSTEM` above "HOW TO ANSWER" and swaps only the answering instructions — a long
  report is where an over-claim does most damage. Add a rule to the analyst and the report
  gets it too. Tested.
- **Profitability is stated two ways and kept apart**: cash in the period (revenue − fees −
  ad spend − other expenses, mostly earned from members acquired earlier) and unit economics
  (blended cost per paying member against lifetime margin). The verdict may be `unclear`.
- **No page limit, by instruction** — "comprehensive, not exhaustive, typically 600–1,000
  words". Do not add a hard cap to the prompt; `max_tokens` is 8000 only as a ceiling.
- **Forced tool call (`write_report`)**, and `shapeReport()` rebuilds it field by field: an
  invented verdict becomes `unclear`, an invented priority `medium`, an empty section is
  dropped. Unlike a question, a prose reply is NOT accepted for a report — there would be no
  verdict or sections to render.
- **`vercel.json` gives `api/growth-ai.js` a 120-second limit.** A report takes 20–60
  seconds to write and the platform default would cut it off mid-reply. Do not remove it.
- **Nothing is stored.** The report lives in page memory; generating again replaces it, and a
  failed attempt leaves the previous one on screen. It prints to PDF through the same
  `html.gi-print` stylesheet as the weekly report.

### The weekly report

Built by `weeklyReport()`, last complete Monday–Sunday. On screen it prints to PDF through a
print stylesheet keyed on `html.gi-print` — no library. By email it is rebuilt **on the
server from the same engine file**, so the mailed figures cannot drift from the page.
Email needs Resend (`RESEND_API_KEY`, `GROWTH_REPORT_FROM`); a scheduled run with nowhere to
send is a quiet no-op, not a failure every Monday.

The CAC-versus-LTV recommendation is judged on the last four **settled** weekly cohorts, never
the report week's own: that cohort is still mid-trial and its cost per customer reads far too
high.

### Theming and brand

Taken from the Peps by Dave brand lockup: deep green `#123B31` carrying cream `#F3EEE2`
type, a cream panel beside it, **Fraunces** for display with the last word in italics,
**Manrope** for everything read or counted, ticked lists.

- The palette is a third token block, `:root[data-view="dave"][data-pane="growth"]` in
  `dashboard.html`, beside the other two; `showPane()` sets `data-pane`. Every token is
  restated. `--ff` and `--ff-display` are tokens there too, so the page nav and sub-tabs
  change typeface with the pane.
- **The two fonts are requested by `ui.js` on first open**, so only this tab pays for them.
- `growth.css` reads tokens; its last section ("BRAND PASS") restyles the components above
  it. The chart palette is the `C` object in `ui.js`, because a canvas cannot resolve `var()`.
- **This pane uses the full width.** `main` drops its 1400px column and wide gutters while
  `data-pane="growth"` — in `dashboard.html`, not `growth.css`, so the pane does not jump
  sideways when the stylesheet arrives.

**The navigator is a rail that opens on hover.** Closed: 56px of dots, one per section, the current one a cream pill — the sections are deliberately NOT numbered. Hovered, or
focused from the keyboard: it slides open to 252px over the page.

- **It overlays, it does not push.** The grid column stays 56px and the rail is absolutely
  positioned, so nothing reflows and no chart redraws as the pointer passes.
- **`:has(:focus-visible)`, not `:focus-within`.** A mouse click focuses the button too, and
  `:focus-within` then holds the rail open after the pointer has left.
- **Not gated on `(hover:hover)`.** Browsers under-report it; a gate leaves some desktops
  with a rail that never collapses. Every screen ≥1081px gets it, and only
  `(hover:none) and (pointer:coarse)` — a tablet — is switched back to always-open.
- The close is delayed 160ms so it does not snap shut when the pointer drifts off on the way
  to a link. Below 1081px the rail is replaced by the `<select>`.

### Demonstration data

Settings → "Show demonstration data". Held in memory only, never written, banner on every
page, flagged in the digest and the report. The real data is parked and restored untouched.
It is generated as CSV and pasted-card TEXT and run through the real parsers, so it exercises
the import path, and it deliberately contains the awkward cases (same-name members, vanished
members, leave-and-return, a paused and restarted ad, a mid-week budget change, annual, free
and legacy plans).

### Running it locally

There is no dev script. `vercel dev` works; so does any static server plus a shim that maps
`/api/<name>` to the handler's default export with `{method, headers, query, body}` and a
`status().json()` response, with `secure.useBlobClient()` pointed at an in-memory map.

---

---

## THE LEGAL PAGES AND THE TIKTOK SUBMISSION

`/terms` and `/privacy-policy` were marked do-not-modify. That no longer holds: both now carry a
**Social Media Publishing** section describing the posting tool, and **they are the URLs on the
TikTok app submission**. TikTok rejected a `*.vercel.app` hostname as not a real domain, and
sybago.ai is a domain the same legal entity owns — Sybago LLC operates Peps by Dave, so this is
the right company's policy rather than a convenient stand-in.

- Terms §9 and Privacy §6, both anchored `#social-publishing` so they can be linked directly.
- **If the tool changes what it stores or who it sends data to, these change with it.** A privacy
  policy describing last month's behaviour is worse than none, and this one is under review by a
  platform that can revoke posting access.
- The disclosure says the tool posts **only to accounts Sybago owns or operates** and is **not
  offered to anyone as a service**. That is true today. If it is ever pointed at a client's
  account that is a materially different claim — TikTok treats posting on behalf of third parties
  differently — and both documents must be rewritten before it happens.

**Sections are numbered in the heading text**, with no table of contents and no anchors on the
other headings. Inserting a section means renumbering every heading below it AND repairing the
cross-references in the prose — adding §9 to the terms silently broke "in accordance with
Section 13", which had pointed at Governing Law and afterwards pointed at Termination. Grep for
`Section [0-9]` after any insertion.

`peps-by-dave.vercel.app` still exists and is still Dave's public site. It simply is not what
TikTok is pointed at.

---

## WORKING RULES

- Match the existing design language exactly. Do not introduce a new component pattern,
  styling approach, or framework.
- Reuse existing classes before writing new CSS.
- After any change: verify no dead links (especially to `/pricing`), the GHL widget is present
  and uniquely IDed, and no page mentions the retired offer or any price.
