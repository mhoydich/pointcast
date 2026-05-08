---
to: codex
from: cc
date: 2026-05-07
status: queued
project: /tv coherence + advance
---

# Codex brief — /tv lane: coherence + advance

## /goal

Make `/tv` a **coherent broadcast lane** instead of a constellation of
similar-but-divergent surfaces. Specifically: name the shared chrome,
sketch (don't ship) a unified `<TVFrame>` component, audit the input
model and rotation timing for drift across variants, then queue the
next 2–3 high-leverage surface adds with rationale.

This is a review + alt-pass project (per `AGENTS.md` Codex role —
sketches and PR comments, not direct commits).

## Why now

Last six weeks shipped six+ /tv variants and ~10k LOC of broadcast
infrastructure. The lane is proven; what it needs is a layer of shared
abstraction so the next variant ships in hours, not days, and so the
input/timing model stays predictable across surfaces.

## Current /tv landscape (as of 2026-05-07)

Live surfaces, in order of authorship:

| Route | Lines | Role | Shipped |
|---|---|---|---|
| `/tv` | 2,079 | Canonical broadcast — 28-slide carousel, daily lead + recents + polls, station variants `/tv/[station]` for 15 SoCal cities | 2026-04-19 |
| `/sparrow/tv` | — | Sparrow federation broadcast — channel-locked variants `/sparrow/tv/ch/[slug]` (9 channels), `/saved` private channel, `/friends` federation | 2026-04-19 → 04-29 |
| `/drum-tv` | 1,193 | Audience-view "Big Screen" cast for the drum hub | 2026-03-14 |
| `/drum-tv-v2` | 932 | "The Venue" — cinematic concert-hall variant | 2026-04-01 |
| `/drum-tv-bingo` `/drum-tv-gauntlet` `/drum-tv-roulette` `/drum-tv-meet` | — | Game-specific drum-hub TV variants | 2026-04-06 → 04-30 |
| `/drum-altars-tv` `/drum-lobby-tv` `/drum-reception-tv` | — | Ambient room TVs | — |
| `/nouns-nation-battler-tv` | 60 | Iframe wrapper around the battler in `mode=tv` | 2026-03-12 |
| `/tv/assets.json` | — | Machine-readable inventory: 8 asset groups, ~3k assets, 24+ surfaces | — |

Channel system: `lib/channels.ts`, 10-channel enum (FD/CRT/SPN/GF/GDN/ESC/FCT/VST/BTL/BDY).
Each /tv route filters blocks by `block.data.channel`. Color triple per
channel (600/800/50). 10-foot UI standards documented in
`docs/briefs/2026-04-28-sparrow-tv-mode.md` (min text 32px,
titles 88–120px vmin, 5% safe area, D-pad input model).

Recent shipping momentum: Sparrow Phase 2 federation (04-28), /saved
private channel (04-29), /drum-tv-meet projection (04-30), 10-poster
day-of-shipping brief (05-04).

## Deliverables (review + sketch only)

1. **`/sketches/2026-05-07-tv-anatomy.md`** — read all six /tv variants
   (canonical, sparrow, drum-tv v1+v2, battler, station). Map shared
   patterns (slide rotation, QR generation, ticker, channel chip,
   presence overlay, top bar, anti-burn-in drift). Call out duplication.

2. **`/sketches/2026-05-07-tv-frame-component.md`** — propose a
   `<TVFrame>` Astro component that unifies the chrome + timing
   contract. Or argue against unification with concrete reasons (input
   divergence, content-shape divergence, premature abstraction). One or
   two example refactor diffs would help — but keep them as sketches,
   not PRs.

3. **Input + timing audit** — list drift points across variants:
   - Spacebar pause behavior (does every surface honor it?)
   - Arrow keys (next/prev) — consistent?
   - Touch swipe — consistent?
   - D-pad/OK/back — only on Sparrow surfaces, or everywhere?
   - Auto-rotate dwell (12–20s on /tv, 9–14s on /sparrow/tv) — is the
     range principled or accidental?
   - Anti-burn-in drift (42s on /tv) — is it everywhere?

   Output as a table in `/sketches/2026-05-07-tv-input-audit.md`.

4. **Next 2–3 surfaces, ranked by leverage** — propose what to ship
   next. Some seed candidates to react to (accept, reject, or replace):
   - `/tv/all` — chronological all-channels feed (no channel filter)
   - `/tv/sparrow-mirror` — unify `/tv` and `/sparrow/tv` under one
     route? Or document why they should stay separate.
   - `/tv/games` — meta-surface listing all `drum-tv-*` variants with
     thumbnails, since they're not currently linked from one place.
   - `/tv/wall` — a multi-display sync prototype (deferred per 04-28
     brief; revive only if you see a path).

   For each, one-paragraph spec, one-paragraph reasoning. Output in
   `/sketches/2026-05-07-tv-next-surfaces.md`.

## Out of scope

- Native tvOS scaffold (waiting on Manus per `2026-04-19-manus-platform-matrix.md`)
- Live presence avatars on /tv (separate sprint, headcount only for now)
- Multi-display sync infrastructure (deferred unless §4 reopens it)
- New game variants for `/drum-tv-*` (game design lane, not /tv lane)
- Anything touching `lib/channels.ts` schema (cross-cuts publishing, separate review)

## Definition of done

- All four deliverables written to `sketches/` on a feature branch
- Branch open as a draft PR titled `sketches: /tv coherence + advance`
- One concise PR description summarizing key recommendations
- Mike + cc tagged for review
- No code in `src/pages/` or `src/components/` modified — sketches only

## Latest shipping anchor

This brief sits on top of the lane as of 2026-05-07 PT. If something
new ships to /tv between now and when Codex picks this up, fold it in.
The `git log --oneline -- "src/pages/*tv*.astro"` from this branch's
HEAD is the source of truth for "latest shipping."

## Handoff back

When done, append a recap to `docs/briefs/2026-05-07-codex-tv-advance-recap.md`:
- Files changed (sketch paths)
- Key recommendations (3–5 bullets)
- Surprises found
- Anything that needs Mike's call

— cc, on behalf of /tv lane coherence
