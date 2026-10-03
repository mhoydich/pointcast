# Local review evidence

The atlas passed 29 scoped browser checks; the YMCA companion delta passed 21, with zero remaining failures. These reports prove the portable UI fixture, not the full-site build. Source/visual review, scoped Astro/esbuild parsing, draft sitemap guards and actual Astro HTTP 200 evidence are described in the handoff log.

- Atlas: `report.md`, `report.json`, nineteen PNG crops, `keyboard-delta.json`.
- Companion: `ymca/report.md`, `ymca/report.json`, twenty PNG crops.
- Actual local Astro responses: `astro-render-proof.json` and saved response headers.
- Original-art validation: `ymca-art-validation.json` and asset credits in source JSON.
- Bare build: `build-interrupted.log`, exit 143; no full-build success is claimed.

Serve the preserved fixture from the worktree:

```sh
python3 -m http.server 4342 --directory evidence/public-spaces/portable-preview
```

Open `/public-spaces/` or `/public-spaces/ymca/`. The Vite-only development scripts are removed; original source CSS/data/art and the authored atlas module are retained. The companion contains no executable script.

Copied QA scripts retain their tested temporary Playwright import and output paths. Reproducing them requires that package path or adjusting the import to an installed Playwright package, plus Google Chrome at its normal Mac application path. Earlier native-popup setup evidence is retained separately; final keyboard typeahead/focus passes. Other PointCast routes and a production build are outside this fixture.

Saved response headers are normalized to LF for repository text formatting. SVG cleanup changes whitespace only; canonical XML content is unchanged.
