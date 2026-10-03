# UES weather-sharing study

Local preparation dated 2026-10-03. Proposed route: `/ues/weather-sharing/`;
source/machine edition: `/ues/weather-sharing.json`.

The study teaches how community weather observations can carry provenance,
units, timing, quality flags, exposure and redistribution permission. It links
to the existing historical Weather Atlas without changing its source evidence,
shared homepages, class catalogs or hubs.

All illustrated network stations, values and timestamps are fictional.
The network has no operating devices, accounts, credentials, integrations,
location submission or public posting. The browser-local practice notebook
normalizes temperature, numeric rain accumulation and wind speed to SI, retains
entered units/timestamp offsets, and labels every entry practice/unreviewed.
Rain duration remains visible and exported. Trace and missing are explained
as distinct concepts and are not coerced into zero in the numeric form.

Notebook records are capped at 20, sanitized on restore and export, and stored
under `pointcast.ues.weather-sharing.v1`. Denied browser storage uses tab memory.
Downloads require an explicit click; clear removes the local key if permitted.
The form is disabled before its JavaScript submit handler is installed. Notes
are rendered with textContent; CSV defends against spreadsheet formulas.

Sources: 29 primary NOAA/NWS, WMO and official network/provider documentation
entries, checked 2026-10-03. The JSON ledger ties evidence/network cards to
sources. The study preserves source-date and policy ambiguity, notably the
CoCoRaHS CC BY 3.0 policy-body / CC BY 4.0 footer discrepancy. It distinguishes
reporting cadence from delivery latency and official forecasts/alerts from
observations, normals and unreviewed reports. No live product was tested.

The future-pilot section is explicitly a proposal, including a five-site sparse
group suppression threshold, consent, retention and review responsibilities.
Coarse area labels do not guarantee anonymity. Original vector art is offered
under CC0-1.0; provenance is in the route-owned image directory.

Validation command: `node --test tests/ues-weather-sharing.test.mjs tests/weather-atlas.test.mjs`.
Initial scoped result: 16 passed, 0 failed. No all-routes production build,
remote push, PR, merge or deployment was performed: the parent holds those
steps behind the shared publishing lane. A full build remains required when
that lane is granted. Local preview uses Astro dev on 127.0.0.1:4352.

Independent static review and corrected route tests passed (12/12). The exact
Astro page plus generated TypeScript/esbuild compilation passes. A source-link
separator parser ambiguity was repaired after the first route preview attempt.
Rendered desktop/mobile QA remains pending: two bounded attempts encountered
Vite fetchModule transport timeouts (60s) in the shared FooterBar layout import
while host load averaged above580. The preview was paused on the parent
publisher request; only own verified Astro PID4614 and own temporary headless
Chrome profile were stopped. No other process was touched. Resume the preview
and run task-18/weather-sharing-browser-qa.mjs after production proof/host load
clears. The script requires its isolated Chrome9438 profile; it tests actual
keyboard controls, JSON/CSV downloads, no-JS submission prevention, persistence,
clear and denied-storage behavior. No browser QA success is claimed yet.
