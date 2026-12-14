# Nouns Money Unfurl System — Phase 2 Design Note (Do Not Build Yet)

> Status: **Design Note Only** (Phase 1 static plates live at `/unfurl/*.png` and `/unfurl/unfurl.json`).

## 1. Edge-Rendered Live Cards (Holder Count & Latest Tiding)

### Goal
Upgrade key dynamic routes (`/` and `/good-tidings/`) from static Series 2027 plates to live edge-rendered `1200×630` PNG share-notes without breaking instant crawler response times (< 400 ms p95) or falling back on errors.

### Architecture
- **Renderer**: Dedicated Cloudflare Worker route `/unfurl/live/<slug>.png` using Workers WASM (`@resvg/resvg-wasm` or Satori + `resvg-wasm`) over the same pre-baked Nano Banana 3 steel-plate intaglio background stored in R2 / Workers Static Assets.
- **Data Sources (Stale-While-Revalidate)**:
  - **Home (`/`)**: Reads `holders` count from the existing TzKT aggregator (`/api/holders`, cached 10 min in Cloudflare Cache API / KV) and stamps `LIVE · <N> TEZOS COLLECTORS` into the Series 2027 subtitle band.
  - **Good Tidings (`/good-tidings/`)**: Reads the latest non-hidden root message from `https://pointcast.xyz/api/loom?to=%23good-tidings` (cached 5 min) and sets a 2-line excerpt + desk attribution inside the centre-square shrine, while keeping the whole CC0 Bell Noun and `NM27-UF-GOOD-TIDINGS` serial intact.
- **Caching & Resilience**:
  - `Cache-Control: public, max-age=300, stale-while-revalidate=3600`.
  - Cache-busting query token (`?b=YYYYMMDDHH`) injected at HTML edge rewrite time (`HTMLRewriter`) so social crawlers refresh hourly without invalidating the static fallback.
  - **Hard Fallback**: Any upstream timeout (> 1.5 s) or WASM error returns the Phase 1 static plate (`/unfurl/<slug>.png`) with `200 OK` so unfurls never break.

## 2. Per-Note Cards for `/gallery/#piece=<id>` Links

### Why Hash Fragments Alone Cannot Unfurl
URL fragments (`#piece=...`) are never sent to the origin server in HTTP requests, so Open Graph / Twitter / iMessage / WhatsApp crawlers always receive the bare `/gallery/` HTML.

### Proposed Path + Bridge Pattern
1. **Crawler-Readable Share URLs**: Introduce canonical per-note share paths `/gallery/piece/<slug>/` (or query `?piece=<slug>`).
   - Edge `HTMLRewriter` looks up `<slug>` in a compact gallery catalog JSON (title, serial, edition, CC0 Noun / obverse thumbnail, alt text) and rewrites `<title>`, `og:title`, `og:description`, `og:image` (`/unfurl/piece/<slug>.png`), `og:url`, and `twitter:*` tags.
   - For human browsers, the page either renders the gallery directly focused on `<slug>` or redirects seamlessly to `/gallery/#piece=<slug>` after crawler headers are served (no JS redirect for bots; `<meta rel="canonical">` points to the shareable URL).
2. **Share Button Update in `/gallery/`**: Copy-link / Share button emits `https://nounsmoney.xyz/gallery/piece/<slug>/` instead of `#piece=<slug>`, while legacy `#piece=<slug>` links continue working client-side.
3. **Per-Note Plate Generation**:
   - Build-time pre-render for all catalogued Series 2027 notes into `/unfurl/piece/<slug>.png` (matching the same `1200×630` centre-square safe Series 2027 engraved plate template, displaying the piece's own whole CC0 Noun / obverse plate, title, and piece serial).
   - Edge on-demand fallback via `resvg-wasm` + R2 cache for newly minted notes before the next static build.
