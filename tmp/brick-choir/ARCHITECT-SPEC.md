# Brick Choir — Architect spec

Brick Choir is Breakout where the brick wall is a QWERTY keyboard. Each brick is a key; hitting it plays that key's note in the round's scale. Paddle at the bottom, ball bounces up into the wall. When the ball gets above the top row it "tunnels": it bounces between the ceiling and the wall on its own, breaking bricks from behind — the peak moment.

## The wall (fixed geometry, top to bottom)
- Row 0 (drums, top): Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0
- Row 1: KeyQ KeyW KeyE KeyR KeyT KeyY KeyU KeyI KeyO KeyP BracketLeft BracketRight
- Row 2: KeyA KeyS KeyD KeyF KeyG KeyH KeyJ KeyK KeyL Semicolon Quote
- Row 3 (bottom, nearest paddle): KeyZ KeyX KeyC KeyV KeyB KeyN KeyM Comma Period Slash
Rows are staggered like a real keyboard. Pitch: row 3 is lowest; each key right is one scale step up; each row up is two scale steps higher (three for 7-note scales). Row 0 is drums (kick, snare, hat, open hat, clap, rim, tom, high tom, shaker, crash).

## Layout JSON (one file per round)
{
  "id": "terra-01",                 // lowercase, architect-number
  "architect": "Terra",
  "title": "short title, ≤ 28 chars",
  "line": "one line shown when the round is cleared, ≤ 90 chars",
  "scale": "majpent" | "minpent" | "hirajoshi" | "dorian" | "lydian" | "whole",
  "root": 0-11,                     // 0 = C, 2 = D, 9 = A ...
  "bpm": 80-140,
  "voice": "bloom" | "glass" | "reed",
  "speed": 0.8-1.4,                 // starting ball speed multiplier
  "bricks": { "KeyQ": 1, "KeyW": 2, "Digit5": 1, ... },   // only codes from the wall above; 1 = one hit, 2 = two hits, 9 = unbreakable (use sparingly, max 4, never all of a row)
  "capsules": ["KeyG", "KeyP"],     // codes of bricks that drop a capsule, 2-6 of them, each must be in bricks
  "phrase": ["KeyA","KeyS",...]     // OPTIONAL (Spell round only): 8-24 codes; during a tunnel on this round each broken brick plays the next note of this phrase instead of a rising run
}

Rules: at least 20 breakable bricks; at least one opening in row 3 or row 2 is fine but the wall must be clearable (unbreakable bricks must not seal off breakable ones — the ball can always reach any brick from below or from behind). Output valid JSON only in the files, no comments.
