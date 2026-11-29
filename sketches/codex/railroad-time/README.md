# Railroad Time — PointCast UI alternative

Working title: **The line that made time**.

This is a self-contained, local-first interaction sketch for a future PointCast
`/railroads/` area. It lives under `sketches/codex/` because the canonical checkout is
busy and PointCast's `AGENTS.md` assigns Codex UI alternatives to `sketches/` rather
than direct production commits.

## Try it

Serve this folder over localhost (speech recognition generally needs a secure context;
`localhost` qualifies in supported browsers):

```sh
python3 -m http.server 4178 --directory /Users/michaelhoydich/pointcast/sketches/codex/railroad-time
```

Then open <http://127.0.0.1:4178/> in Chrome. Tap **Tap to speak**, ask one question,
and allow microphone access. Typing and station buttons are complete fallbacks.

Useful prompts:

- Where did the public railway begin?
- Who built the transcontinental railroad?
- Why do we have time zones?
- When did trains become truly fast?

## What is implemented

- Four generated, project-local historical plates, with visible interpretation labels.
- Browser `SpeechRecognition` / `webkitSpeechRecognition` after an explicit click.
- An editable transcript and typed fallback.
- Deterministic routing into curated, sourced history; the visual, story, station, and
  route map evolve together.
- Browser `SpeechSynthesis` only after **Hear the answer**.
- Voice cleanup on stop, page hide, and navigation.
- Reduced-motion behavior, keyboard operation, live status, and responsive layouts.
- A static machine-readable companion at `railroads.json`.

No account, wallet, API key, external write, paid call, or production change is involved.
The only stored state is the set of stations visited during the current browser session.
The browser's own speech service may process microphone audio; that is disclosed in the UI.

## Relationship to Shwa

The interaction borrows Shwa's proven dock pattern: explicit tap-to-speak, transcript
before action, spoken playback, and voice teardown when the experience is left. The
full `/shwa/` room already supports WebRTC conversation, evolving canvas cards, research,
and generated-image backdrops. On September 21, 2026, its preserved live voice trial
reported `available:false` / `reason:"expired"`, so this sketch intentionally stays useful
without renewing or bypassing that boundary.

The production version should add a validated server-side `railroads` experience preset
to the existing Shwa worker, keep these four deterministic scenes as the no-call baseline,
and place open-ended AI/image actions behind an explicit spoken request or **Make this
scene** click. Historical dates and source receipts should remain curated, not generated.

## Suggested production shape

```text
src/pages/railroads/index.astro
src/pages/railroads.json.ts
src/lib/railroad-history.ts
public/images/railroads/*.webp
tests/railroad-history.test.mjs
```

Use `BlockLayout` with `immersive={true}`, keep a restrained local PointCast mast, and do
not add another permanent global-nav item. The current `/areas` route describes 25-mile
El Segundo participation programs, so this should be a standalone editorial room.

## Image provenance

The four plates were generated with Codex's built-in image-generation tool, then converted
from the selected PNGs to project-local WebP deliverables at quality 84. Exact
generation prompts are in `image-prompts.md`. Originals remain under Codex's generated-image
store; this folder contains the project-ready derivatives.
