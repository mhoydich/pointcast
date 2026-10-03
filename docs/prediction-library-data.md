# Prediction learning library · private v2 contract

This private prototype adds `/ues/prediction-markets/library` and three static downloads without changing the published course, shared UES shelf, app dashboard, Business Feels source owner, Hoydich registry or existing MCP. It prepares an extensible library foundation; it does not claim unlimited requests, storage, observations or coverage. No provider, venue, social corpus, account, key, wallet or order operation is connected.

## Current data boundary

`src/lib/prediction-library.mjs` consumes only the canonical **no-network** `getSnapshot()` from `src/lib/business-feels.mjs`. It never calls `refreshSignals()` or the runtime `/api/business-feels` endpoint. The projection selects five government-produced series: Fed target upper bound, Treasury 2-year/10-year par yields, CPI year-over-year growth and unemployment. Native source IDs, source-health records, observation/reference/release/retrieval/success dates, provenance hashes and owner disclosures remain intact. These are reference economic observations, not sentiment, forecast probabilities or venue prices. No duplicate cache, poller or source registry is introduced.

Canonical input must have the supported snapshot version/mode, valid verification/generation dates, evidence files, all five selected records, all three source-health records, and a nonempty array of nonblank disclosure strings. Malformed evidence fails closed with no numeric fallback. A retained failure preserves values and dates while marking evidence stale. Partial missing coverage stays explicitly null/unavailable and makes aggregate context stale. Complete absence of usable observations produces the unavailable branch. Missing/suppressed periods are never treated as zero.

The BLS API retrieval disclaimer is appended downstream and shown with the actual canonical BLS fetched time. The prototype does not change the BLS owner's manual retrieval policy or make a globally coordinated quota claim. ECB and Bank of England numbers are excluded from this five-series projection. Dataset-specific conditions remain separate from code licensing.

`src/data/prediction-library-tracker.json` contains ten independently written dated factual/methodology records, nine use-permission records and one original synthetic fixture. Official sources support specific institutional/product/posture claims; they do not establish personal or California eligibility. Published court opinions leave later stay, mandate and remand developments unresolved. Full current Polymarket US Terms rendering, project production/data/AI permissions and numeric BTOS delivery remain explicit gaps. Kalshi descriptions/metadata and quote data are both excluded; public APIs and demo endpoints do not grant project use rights. US/global Polymarket and product-specific Jupiter restrictions are kept distinct.

Census BTOS is a methodology-linked candidate for source-backed survey expectations. No numeric observation is imported. Registering any future numeric adapter belongs with the Business Feels source owner after its delivery/schema/rights review. Sentiment sampling and coding, forecast assumptions and market prices require distinct meanings; the prototype demonstrates that separation with invented numbers.

## Snapshot and API

The authored envelope is `pointcast.prediction-library/v0.1` with `releaseState: private-prototype`, `networkEnabled: false` and `codeLicense: pending-owner-approval`. Its source catalog reuses published study references and canonical source aliases rather than inventing venue records. Dates and bounded references are validated by the dependency-free `packages/prediction-data-core` package.

| Proposed static GET | Contents |
| --- | --- |
| `/ues/prediction-markets/library.json` | Dated rule/rights evidence, credited canonical subset, source references, original synthetic fixture and six conditional 2027 scenarios. |
| `/ues/prediction-markets/library.schema.json` | JSON Schema 2020-12. Runtime validation adds calendars, generation clocks, derived ages/statuses, fixed ID/category mappings, aliases and headline/history coherence. |
| `/ues/prediction-markets/library/openapi.json` | OpenAPI 3.1 proposal exposing only the snapshot GET. No credentials, refresh, upstream URL controls or writes. |

These Astro routes are prerendered. Query strings, headers and cookies cannot select an upstream source or refresh evidence. Serving the file later does not update its `generatedAt` or source dates. Endpoint response objects declare JSON/schema content types and `nosniff`; the snapshot declares revalidation. A future host may apply its own static-file headers, so final deployment must verify them. No API authentication or dedicated MCP tool is registered. Existing broad MCP behavior is not inherited.

A serialized snapshot is validated as of its saved generation. Revalidation later rejects future evidence but does not silently change saved status labels. UI rule badges additionally evaluate age once in the browser and preserve an outstanding failure as stale. Context labels explicitly refer to snapshot generation; the page never polls or refreshes a provider. Consumers must use the preserved dates to assess age.

## Paper arithmetic and practical limits

Every sentiment count, price, forecast, quantity, fee, slippage, void probability and refund in the paper section is synthetic. Real economic observations are not passed into those tools. The resolution lab's YES range is conditional on non-void resolution; a separate toy void probability pays the selected per-unit dollar refund. Costs remain paid across all branches. It assumes the entire entered quantity at entered cost and does not use the separate 60-unit illustrative depth. No queue, fills, market impact, outage, funding, liquidation or settlement-dispute engine is implied. The published course retains those broader mechanics and stress lessons.

The independent 60% forecast assumption, 60% descriptive positive-label share, +40 sentiment balance and $0.54 midpoint are different quantities even when two happen to share a number. The binary Brier tool reports mean squared error over at most 100 fictional pairs/4,000 characters; a small score does not establish calibration, profits or future skill. Negative branches and costs remain visible. No trade, sizing, execution or return recommendation is produced.

Native controls have labels and announced outputs; filters/buttons start disabled so no-JavaScript readers retain sources, defaults and the full record set. The CSS provides visible focus, wrapping, single-column mobile layouts and reduced-motion scroll behavior. The isolated layout opts out of global session/chrome features. Native browser keyboard/mobile/geometry verification and the full current-main build are separate release checks, not established by a DOM harness or the four-route layout-shim fixture.

## Licensing and owner release

The package remains `private: true`, `UNLICENSED` while the owner chooses an explicit standard license. Proposed release choice: MIT for only the original five package files (`package.json`, `README.md`, `schema.json`, `src/index.mjs`, `test/core.test.mjs`) plus a newly added package-local LICENSE. This proposal grants nothing until approved/applied. It does not relicense PointCast as a whole, government datasets, venue content, external references, source snapshots or images. Publication metadata and schema must accurately describe the eventual approved license/release; private-state invariants cannot simply be relabeled without review.

The parent owns public push/PR, licensing approval, Business Feels/dashboard/UES owner coordination and the serialized current-main publication lane. This private work performs no full all-routes build, deployment or shared-registry promotion. Real-feed modes need separately approved use records, validated delivery, finite resource policies, rights-safe fixtures, and a new reviewed schema/version rather than removing the synthetic-only gates from v0.1.
