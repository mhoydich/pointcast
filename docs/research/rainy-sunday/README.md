# Rainy Sunday — implementation and verification

Edition 1.0.0 · 2026-12-01 · PointCast / Tone Bloom

Rainy Sunday is an additive exhibition at `/sunday/`. Four original browser-native instruments are playable: Window Music (tap bells), The Rain Seam (sweep string plucks), The Warm Cup (hold-to-grow harmony), and The Sunday Clock (a hand-conducted circular score). The existing Tone Bloom rooms, their navigation, and the Living Internet work from merged PR #1999 are untouched.

## Scope and honesty

- Four playable instrument prototypes, each with exactly three authored inks and one primary gesture.
- The original 40-concept Rainy Sunday catalog: four playable, 36 concepts.
- Ten collections with four detailed studies each, including the four Rainy flagships: 36 additional specified studies and ten original three-color directional plates.
- 76 distinct ideas toward the 400-instrument ambition; 324 positions remain unspecified. The expansion studies are not advertised as built or tested instruments.
- OpenAI authoring and review only. No model, account, microphone, recording or paid-inference request is made by a visit or performance. No authoring credit balance or API expenditure is asserted.

## What a visitor can do

Tap Enable sound once on touch devices, then play the picture. Mouse and keyboard activation also work. Native note buttons, previous/next thread or marker controls, and a warmth toggle provide alternatives to dragging and sustained pressure. Escape, Stop and Mute are available. Reduced motion removes decorative movement.

Every instrument has a versioned JSON definition, an original written score, deterministic score download and local replay. The score contains authored events, not captured user performance. Playback works without further requests after loading. Optional offline installation caches the exhibition only, with an explicit cache-completeness acknowledgment before the UI claims it is saved.

Audio is limited to twelve actual sources, including scheduled sources, with master gain 0.20 and individual voice gain at most 0.075. Normal cup release is 1.5 seconds. Cancellation, hidden-page events, window blur, mute and Stop cancel pending starts and fade active sources in 40ms. Holds have an audio-clock deadline of 30 seconds plus release.

## Integration boundary

All new UI, audio, artwork, offline files and machine discovery live under `public/sunday/`, with `/sunday.json` as a catalog alias. Source content is under `src/data/rainy-sunday/`. `scripts/build-rainy-sunday.mjs` reproducibly generates eight semantic HTML pages, definitions, scores, catalog, sitemap and a content-derived service-worker revision.

The only existing source-file edits are:

1. A seven-line addition in `functions/_middleware.ts` using a new boundary helper. Sunday GET/HEAD requests bypass PointCast's account-session bridge, transforms and visit writes. Exact namespace and neighbor-route regressions exercise the actual bundled middleware with service bindings that throw on access.
2. Ten lines of static discovery entries in `src/pages/sitemap-discovery.xml.ts`.

One existing noticeboard test harness also retains the new pure routing import (and the existing standalone-room import) when stripping service imports. Every previous assertion is preserved; all eight noticeboard routing tests pass.

Existing active Tone Bloom PRs #1990, #1991 and #1992 concern separate Field Edition or sketch paths. PR #1999 was already merged. The other local Ordinary Magic sprint is on `tonebloom.xyz/studies/ordinary-magic/`. This branch changes none of those paths.

## Verified evidence

- **61 focused Node tests passed, no skips:** mapping, deterministic serialization, source/gain limits, delayed resume cancellation, initial touch activation, keyboard/pointer lifecycle, cache failure and eviction, schema parity, local link graph, all 15 SVG XML documents, exact three-ink artwork, JSON/catalog counts, generator reproducibility, actual middleware and neighboring Signal Atlas routes, plus the production SEO normalizer on all eight pages.
- **81 real Chromium checks passed:** eight routes at 320, 390, 768 and 1440px; native mouse/touch/keyboard and simple controls; silent initial load and silent Enable sound; audible synthesis; release/cancellation/mute/Stop/Escape; score takeover; reduced motion; named accessibility-tree controls and 44px targets; all eight routes reload offline with playable sound.
- Browser request observation: **340 requests, all same-origin GET; no uncaught browser errors**. Offline cache held 40 assets.
- **Seven real OfflineAudioContext checks passed:** four distinct nonzero, bounded synth outputs; held-cup release silence; cancelled-future-note silence; 100-note burst capped at 12 sources. Burst peak was about 0.158, below digital clipping.
- Trigger scheduling medians in one local Chromium run: Window 1.2ms, Seam 0.4ms, Cup 0.1ms, Clock 0.6ms. These are CPU scheduling measurements, not acoustic latency or cross-device guarantees.
- Independent creative assessment of all 40 developed studies and ten directional plates is in `creative-review.md`, including close variants, explicit implementation gates and ten prioritized next prototypes. This is editorial review, not listener validation.
- Independent OpenAI code review is in `docs/reviews/2026-12-01-rainy-sunday-independent-review.md`. The report separates review ownership from the routing code/tests authored by that reviewer.

A subsequent Linux CI run exposed last-bit trigonometric differences in generated clock geometry. Coordinates are now quantized to 0.001 SVG units, with a regression that perturbs native sine/cosine results. All 61 focused tests passed after the fix; the social poster was rendered and XML-checked again. The original 81-check browser and seven-check audio receipts retain their original revision: engine, protocol and runtime bytes did not change in this follow-up. A further local browser run passed 71 checks but could not install its offline cache while the Mac ran out of disk space. GitHub now runs the complete browser driver without rewriting the committed poster, and retains its evidence as an artifact. The final PR checks are the release gate.

The JSON receipts in this folder contain the actual measurements and caveats. Screenshots show the reviewed UI. Initial checks caught and fixed a delayed-score takeover race, millisecond/second display mismatch, a back/forward lifecycle gap, invalid standalone SVG attributes, and first-touch browser audio activation.

## Reproduce

```sh
node scripts/build-rainy-sunday.mjs
node --test tests/sunday-*.test.mjs tests/signal-atlas-routing.test.mjs
node tests/sunday-browser.mjs --browser=/path/to/chromium --proof=/tmp/sunday-proof
```

The browser driver uses CDP and Node built-ins, with no autoplay bypass or browser automation dependency. `SUNDAY_CHROMIUM` and `CHROME_BIN` are also supported. It creates and removes its own browser profile and local HTTP server. It does not connect to any user browser profile. Use `--render-only` to render just the social poster. The browser run writes the PNG; regenerate afterward if its bytes change.

The PR workflow runs 69 focused and existing routing checks, verifies deterministic generated files, exercises the real browser including offline installation, then runs the full PointCast `build:bare` on GitHub and checks the copied exhibition. The local run used installed dependencies read-only because disk space was constrained; no dependency changes or package installs are part of the release.

## Remaining release gates

The local browser tests are Chromium emulations. No physical iPhone/Android, VoiceOver/screen-reader session, calibrated loudness measurement, acoustic latency measurement or human preference trial is claimed. Headless Chromium did not naturally hide its background tab, so the visibility-specific browser check used an explicitly recorded synthetic visibility event; actual runtime handlers and audio release were still exercised.

Production publication requires Mike's merge approval and the PointCast operations gates. A PR or merged commit is not a live URL. After approval, merge through the repository process, watch the deployment workflow, then check the public pages, JSON, offline installation and original Tone Bloom routes. Use `scripts/deploy.sh --fallback` only if the documented fallback is necessary; never deploy Pages manually from this checkout.
