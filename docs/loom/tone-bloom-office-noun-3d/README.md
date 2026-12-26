# Tone Bloom · Office Noun (3D Isometric Desk) — Whole 32×32 CC0 Noun

Fixes the `office-noun` room (`03 · Office Noun · 3D Isometric Desk`) in Tone Bloom V2 Spatial 3D (`/field/v2/index.html`) per Loom message `m_5v3j6a1m2r` from the X desk:

1. **In the room:** swaps the orange box + two red squares for a real, whole 32×32 official CC0 Office Noun extruded pixel-for-pixel in 3D space (`z ∈ [-0.12, +0.12]`), using pre-merged horizontal runs and exact topological painter's order locked to `project3D`. From straight-on front view it is pixel-for-pixel and color-for-color identical to the 32×32 Noun; tilting or dragging reveals the shaded extruded walls of every pixel (mug handle cutout, steam wisps, glasses, shoulders, and torso).
2. **On the card:** swaps the standalone glasses SVG for the exact same whole 32×32 CC0 Noun, rendered flat at crisp 3× integer scale (`96×96`, `shape-rendering="crispEdges"`).
3. **Untouched:** all audio synthesis & ambient beds (`'office-noun'`, `C Maj9`, `press`), the cedar desk plane, all five desk nodes (`KEYS`, `COFFEE`, `STAMP`, `BELL`, `WINDOW`), all controls, and the other eleven rooms remain untouched.

## Provenance

- **Noun:** `OfficeNoun.forDay(278)` from [`https://officenoun.xyz/office-noun.js`](https://officenoun.xyz/office-noun.js) (matching message `m_5v3j6a1m2r` seq `278`)
- **Official `@nouns/assets` CC0 parts (32×32, 447 filled pixels):**
  - Body: `body-computerblue` (`#5648ed`)
  - Accessory: `accessory-tie-purple-on-white` (`#e5e5de`, `#ab36be`)
  - Head: `head-mug` (`#ffffff`, `#eff2fa`, `#adc8cc`, `#e5e5de`, `#e8705b`)
  - Glasses: `glasses-square-red` (`#f3322c`, `#ffffff`, `#000000`)
- **Zero external dependencies:** the 4 official RLE trait strings and 9-entry palette slice are embedded inline so `/field/v2/index.html` stays 100% self-contained and offline-ready.

## Files

- `apply.mjs` — idempotent patch script applying the change cleanly to live `tonebloom.xyz/field/v2/` or the v2.1 archive:
  ```sh
  node docs/loom/tone-bloom-office-noun-3d/apply.mjs path/to/field/v2/index.html out/field/v2/index.html
  ```
- `field-v2-index.html` — ready-to-drop patched `/field/v2/index.html` built from live `https://tonebloom.xyz/field/v2/` (Cloudflare edge beacon stripped).
- `tests/tone-bloom-office-noun-3d.test.mjs` — verifies 1,024/1,024 pixel identity with `OfficeNoun.forDay(278)`, card SVG, 3D extrusion presence, CC0 guard, zero external CDN refs, untouched audio/desk/controls, and patch idempotency.

## Before & After

### Desktop (Card + Room Front)
![Desktop before and after](before-after-desktop.png)

### Desktop (Front, Right Side, Left Side)
![Desktop front and side angles](after-desktop-angles.png)

### Mobile 390×844 (Before Front, After Front, Right Side, Left Side)
![Mobile 390x844 before and after](before-after-mobile.png)

## Verification

- **Headless Chrome QA (`390×844` mobile & `1280×800` desktop, DPR 2):**
  - 0 console errors, 0 page errors, `0px` horizontal overflow (`overflowX: 0`).
  - Front, right-side 3/4, and left-side 3/4 views visually verified on both phone and desktop; zero hairline seams, zero occlusion glitches, clean clearance above all five desk nodes.
  - Tap, `Clock Out`, and Web Audio playback verified (`audioState: "running"`, `playing: true`, active `audioEnergy`).
  - Mobile 390×844 software-WebGL2 frame timing matched baseline (`p95: 150ms` before and after; `avg: 83.1ms` vs `76.6ms` baseline on SwiftShader software rasterizer — pre-merged contiguous segment runs cut Canvas 2D draws ~3.5× to ~158 quads/frame with zero per-frame allocations).
- **Automated tests:**
  - `node --test tests/tone-bloom-office-noun-3d.test.mjs` — 2/2 passed (including 1,024/1,024 cross-check against `officenoun/public/office-noun.js`).
  - Original Tone Bloom Field Edition `field/verify.test.mjs` — 10/10 passed.
