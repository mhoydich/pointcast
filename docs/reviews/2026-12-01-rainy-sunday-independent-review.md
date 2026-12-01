# Rainy Sunday — implementation review

Date: 2026-12-01. Reviewer: a separate OpenAI Codex agent in the build session.

**Result: no blocking finding in the reviewed implementation.** This is a code and focused-test review, not production deployment approval or a human usability study.

## Scope examined

- `public/sunday/engine.mjs`, `protocol.mjs`, and `runtime.mjs`: synthesis, score validation, polyphony, scheduling, pointer/keyboard equivalents, cancellation, mute, delayed audio permission and browser lifecycle.
- `scripts/build-rainy-sunday.mjs`, `sunday-art.mjs`, generated pages/art, definitions, schemas, catalogs, scores and service worker: escaping, authored palettes, deterministic output, local dependency closure and truthful completion status.
- The exact additions to `functions/_middleware.ts`, `src/lib/rainy-sunday-boundary.mjs` and `src/pages/sitemap-discovery.xml.ts`: isolated route behavior and crawler discovery.

The reviewer authored the small route helper and several regression tests. The main author must review those additions; the rest of the implementation was examined separately from its author.

## Verified evidence

The final focused run passed **51 tests**, with no failures or skips: 15 audio/mapping, 11 content/build, 11 offline/cache/UI, 10 runtime/lifecycle, 3 score-schema and 1 production SEO-normalization test. The SEO test exercised all eight generated pages through PointCast's actual normalizer using a small temporary fixture, then removed it.

An additional review probe confirmed that separate Rain Seam pointer-move callbacks schedule notes at 0, 45 and 90 milliseconds, and that cancellation resets this spacing. Earlier route tests passed four checks covering exact namespace boundaries, redirects and real middleware pass-through without account or visit hooks.

The reviewed engine counts scheduled sources in its twelve-voice ceiling, bounds gains, and gives sustained cup voices an audio-clock deadline. Cancellation invalidates delayed starts; normal hold release and emergency release are distinct. The replay scheduler uses a short lookahead. Native button controls provide alternatives to dragging and sustained pressure.

Generated artifacts distinguish **four playable instruments**, the **40-entry Rainy Sunday catalog**, and **40 developed studies across ten collections**. The union contains **76 distinct ideas**, with 400 clearly described as the future target. Only playable entries link to instrument pages.

The service worker handles only allowlisted same-origin GETs inside `/sunday/`, preserves unrelated caches, and reports offline readiness only after verifying the asset set. The source contains no playback inference, recording, account or analytics request. Global hosting logs are acknowledged separately.

## Limits and release gates

This reviewer did not conduct a physical iPhone/Android test, Safari/WebKit run, screen-reader session or human listening study. Browser and actual audio-render evidence are maintained separately by the main build and audio agents. A full production Astro build and deployment were not run by this reviewer. Repository review/merge authorization and deployment verification still apply; this report does not establish a live URL.

## Supplemental review — 2026-12-01 touch activation

The main author's actual-browser testing found that an initial sustained touch could leave the audio context suspended until touch release. The revised pages expose a native **Enable sound** button above the artwork. Before successful activation, a touch on the picture gives an instruction and creates no audio context. Activation itself is silent; subsequent touch gestures use the enabled engine. Mouse and keyboard equivalents can still initiate audio directly.

The reviewer examined the new activation gate, the cancellation token around its asynchronous resume, and the interruption watcher's new `engine.armed` condition. **All 13 runtime regressions passed**, including three new checks covering first-touch gating and subsequent gestures for all four instruments, a pending initial activation lasting beyond the interruption interval, and cancellation followed by a successful retry. Existing delayed-resume pointer tests explicitly use mouse input so the new touch gate cannot make those tests pass without exercising their original race conditions.

No new blocking finding was identified in this patch. These regressions use the real runtime listeners with controlled audio permission and timers; they supplement, and do not replace, the main author's browser evidence. No physical-device validation is claimed.

## Supplemental review — 2026-12-01 build determinism and route-test imports

The reviewer independently examined the focused diffs in `scripts/sunday-art.mjs`, `tests/sunday-content.test.mjs` and `tests/agent-notice-routes.test.mjs` in the candidate worktree. **No blocking finding.**

All generated sine/cosine coordinates in the cup and clock art are now rounded to three decimal places before serialization. This removes insignificant native-math differences from the authored SVG bytes without changing the instrument's audio or gesture mappings. The new regression perturbs sine and cosine results in both directions by `Number.EPSILON`, compares all four paintings, and restores the original functions in `finally`. This is a bounded numerical stability check, not proof across every possible JavaScript implementation. The existing clean-generator comparison also verifies the generated pages, scores and cache revision remain byte-identical on rerun.

The noticeboard test harness now preserves and resolves the real pure Rainy Sunday and standalone-room boundary imports alongside the existing Atlas boundary. This fixes missing identifiers introduced by stripping those imports; it does not replace the route decision with a permissive mock or alter production middleware. The retained helper modules are side-effect-free path classifiers. Existing anonymous-read, write-denial, canonical-host, quiet-route and neighboring-route assertions remain intact.

The independent rerun passed **12 content/build tests and 8 noticeboard-route tests**, with no failures or skips. These 20 checks verify the two focused fixes; they do not stand in for the separate full repository build or release checks.
