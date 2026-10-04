# Neighborhood Signals — source and rights receipt

Local-only edition: `el-segundo-2026-10-04`. Source base `7672247a95aea169caf92b95b557ffcc3a85280a`. No publication or schedule.

Primary reads on October 4, 2026 via web tool:

- City of El Segundo Council archive: https://elsegundo.granicus.com/ViewPublisher.php?view_id=10. Read succeeded. Upcoming regular meeting October 6, 5:55 PM; September 15 archive entry duration 02h 55m. Metadata establishes a schedule/archive listing only. No agenda, minutes, outcomes, video, or exhibits imported. Times are shown as listed; Pacific conversion is an explicit editorial local-time assumption. Unknown publication dates stay null. The source ledger hashes our minimal factual receipt, not the publisher's full HTML.
- City homepage and City Clerk reads returned HTTP 403. Candidate news-index paths were unreadable through the web tool, with no canonical news-index path established. The explorer links the known official homepage instead of guessing a valid news path. News access remains failure/unknown. No inference that there are no notices, openings, or disruptions. Link only, rights unresolved.
- NWS API documentation: https://www.weather.gov/documentation/services-web-api. Read succeeded. API data is described as open data free for any purpose, cache-aware, with reasonable rate limits; grid/station discovery through points. The page has a March 24 Known Issues date but no verified whole-page publication date, so `publishedAt=null`. No api.weather.gov request was attempted. The earlier cancelled native curl route was neither retried nor substituted. Runtime current weather/alert retrieval remains unverified and disabled. NWS Los Angeles official source is a manual link.

Inherited authorized source snapshots at the exact base:

- `src/data/ues-coffee-atlas.json`: 11 approximate public-address place records, official merchant observations October 3. Reuse minimal place/name/address/distance facts and original links; no menus, price quotes, catalog imagery, checkout, or claim of operating status. No syndication license verified. Merchant facts are dated listings, not opening announcements, current stock, physical accessibility, licenses or inspections.
- `src/data/weather-atlas.json`: October LAX 1991–2020 normals, 74.4°F normal high, 59.8°F normal low, 0.49 in normal monthly rain. Snapshot observed October 2. Preserve historical meaning and the atlas's older civic-center/haversine provenance separately from the Coffee Atlas's City Hall/WGS84 method. Numeric NOAA facts attributed; no NOAA logo or third-party media.

The static circle and glyphs are original inline SVG/CSS by Codex, diagrammatic orientation only, with equivalent text cards. No user location, tracking, external load fetch, server note endpoint, wallet, scheduler, posting, account, or provider call. Shortlist and notes remain in memory, with explicit downloaded JSON export and reset; no localStorage. Expiry produces unconfirmed/stale display, never all-clear. Changes to pinned editorial cards require review.

Independent review corrections applied:

- Category, radius and search now hide the matching orientation list entries and SVG pins together with signal cards, so no orientation link targets a filtered hidden article.
- Source records carry `sourceStatusAsOf=observedAt` and immutable snapshot semantics. Current means current at observation; viewing/export time must evaluate `expiresAt`. JSON source ledger explicitly carries the consumer rule.
- Private exports allowlist only selected signal IDs, bound notes to 1,500 characters and include all referenced source receipts, rights, attribution and dates; export-time freshness is calculated without changing observations.

Scoped verification: `node --test tests/neighborhood-signals.test.mjs` passes 8/8 cases covering exact-window deduplication, civic/event expiry, failed/missing weather, 11 inherited place records and unknowns, inclusive radius plus Pacific conversion, bounded complete private exports, source contract, and no-network/no-storage semantic controls. Astro compiler transform of the page returns no diagnostics. Final real-browser checks and focused build are coordinated by the root task.
