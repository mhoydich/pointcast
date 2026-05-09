# Manus brief — V9b · Council Hall room backgrounds (nano-banana)

**Date:** 2026-05-08 PT
**Series:** Sitting with Gandalf · V9b · Painterly Council Hall
**Spec:** This file
**Approval gate:** Mike approval before any image ships to a public PointCast surface
**Route:** Manus generates via **Gemini 2.5 Flash Image (nano-banana)** — the top image-gen model on Manus

## Context

V9 of `/sitting-with-gandalf` shipped today as the **Council Hall** — five doorways, each leading to one of five Fellowship companions. Live: https://pointcast.xyz/gandalf

The five rooms are currently rendered as **procedural pixel-art panels** inside the V9 module (`public/sitting-with-gandalf/v9.js`). Functional, but the panels are a bit thin compared to the rest of PointCast's saturated aesthetic.

**V9b** is a parallel mode that ships **painted atmospheric backgrounds** for each of the five rooms. Same five companions, same council prompt, same Letter mechanic — just a different visual register for the room view. Users will pick V9 (pixel) or V9b (painted) from the version switch.

## What we need

Five painted, atmospheric, **square 1024×1024 PNGs**, one per companion's room. Cohesive as a series — same painterly style, same lighting register, same level of abstraction across all five — but each carrying its companion's distinct palette and mood.

**No people, no companions visible.** The room itself is the subject. Architecture as mood.

## Style guidance (applies to all five)

- **Painterly, atmospheric, dim interior.** Soft focus, visible brushwork, matte texture. Think early-evening interior painting from a Hammershøi / Vilhelm Lundstrøm tradition crossed with the warm-melancholy color of late Bonnard.
- **Magic-hour lighting.** Each room has one dominant light source (fire / candle / window / lantern / moon). Light is the protagonist.
- **One signature object per room** sits in the foreground (specified per-room below).
- **No text. No people. No symbols on walls.**
- **Square 1024×1024 PNG, sRGB.**
- **Slight grain/texture is welcome.** Avoid: AI sparkle, neon, photoreal CGI, glossy 3D, lens flares, generic stock-photo lighting.
- The five together should feel like **stills from the same illustrated novel.**

## The five rooms

### 1. Gandalf — Warm hearth room

**Palette:** ember orange `#ffb14a` · deep mahogany `#6d2d1f` · soft cream `#faefc7` · charcoal `#1f160c`
**Light:** firelight from a stone hearth, low-left of frame, throwing warm light across the floor
**Signature object:** a wizard's wooden staff leaning against the hearth wall
**Mood:** late winter evening, an old wooden chair set just out of view, the room warm but sparse
**Prompt-ready phrase:** *"warm low hearth-fire interior, stone fireplace, wizard's staff leaning against the wall, oak floorboards picking up the firelight, no people"*

### 2. Frodo — Candlelit hobbit-hole

**Palette:** golden candle `#ffd36e` · earth brown `#5d3f22` · pale parchment `#fff8e1` · forest blue accent `#a9bfd1`
**Light:** a single tall taper candle on a small round table, warm wax glow
**Signature object:** a copper kettle on the table beside the candle, no steam
**Mood:** small, cozy, low-ceilinged, a round wooden door barely visible at the back of frame, late evening, the room hushed
**Prompt-ready phrase:** *"small cozy underground room with a low rounded ceiling, single candle on a round wooden table, copper kettle beside it, soft warm light, distant round door in shadow, no people"*

### 3. Samwise — Green garden room

**Palette:** new-leaf green `#9ddc67` · deep forest `#24522f` · earth brown `#5d3f22` · sun-warmed yellow `#f3c15f`
**Light:** soft afternoon light through an open garden door, a faint mist of rain just outside
**Signature object:** a wooden trowel leaning against a small garden bench
**Mood:** the threshold between an interior and a tended garden, herbs in pots on a windowsill, the smell of wet earth
**Prompt-ready phrase:** *"painterly view of a garden room, doorway open onto a tended garden plot in soft rain, terra-cotta herb pots on windowsill, wooden bench with a trowel against it, golden-green afternoon light, no people"*

### 4. Aragorn — Stone watchpost

**Palette:** weathered stone grey `#b9c0c8` · cool slate `#39424b` · burnished bronze `#d7b66f` · cold sky `#88a8c8`
**Light:** weather-grey daylight through a tall narrow window, no direct sun
**Signature object:** a sword resting flat across the stone sill, blade unsheathed but at peace
**Mood:** the inside of a high tower, austere, stone walls, the wind audible just outside, an oath kept quietly
**Prompt-ready phrase:** *"painterly interior of a stone watchtower, single tall narrow window letting in cool grey storm-light, a sword laid flat across the stone windowsill, austere walls, no decoration, no people"*

### 5. Galadriel — Silver mirror-light

**Palette:** moon silver `#d8f3ff` · deep night `#263c54` · violet shadow `#a7b4ff` · pale rose `#e6d5ff`
**Light:** moonlight from above, plus the silver glow rising from a shallow stone basin of water
**Signature object:** a wide stone basin filled with still water, the moon's reflection just visible on its surface
**Mood:** a quiet open chamber, the air cool, the water bowl as the room's center, silver and lavender, the room itself a kind of mirror
**Prompt-ready phrase:** *"painterly silver-lit chamber, shallow stone basin of still water at center reflecting moonlight, soft pale violet and silver palette, the room itself feels mirror-like and quiet, no people"*

## Master prompt template

For each room, paste this into nano-banana, replacing `[ROOM PHRASE]` with the per-room phrase above:

> Painterly atmospheric interior, square composition. [ROOM PHRASE]. Visible brushwork, matte texture, slight canvas grain. Soft focus, magic-hour lighting, one dominant light source. No people, no figures, no text, no symbols. The room itself is the subject — architecture as mood. Style: a still from an illustrated novel, somewhere between Vilhelm Hammershøi's quiet interiors and Pierre Bonnard's warm late palette. Avoid: AI sparkle, neon, photoreal CGI, glossy 3D rendering, lens flares, generic stock-photo lighting. Square 1024×1024.

Generate **2–3 variants per room** if nano-banana allows; keep the best one.

## Output

Drop each PNG at:

- `public/sitting-with-gandalf/assets/v9b/gandalf.png`
- `public/sitting-with-gandalf/assets/v9b/frodo.png`
- `public/sitting-with-gandalf/assets/v9b/samwise.png`
- `public/sitting-with-gandalf/assets/v9b/aragorn.png`
- `public/sitting-with-gandalf/assets/v9b/galadriel.png`

For each, also save the prompt that produced it at:

- `public/sitting-with-gandalf/assets/v9b/{companion}.prompt.txt`

And write a manus-log at:

- `docs/manus-logs/2026-05-08-v9b-room-backgrounds.md`

Log should include: model used (confirm nano-banana), generation date, which prompt won for each room, any failures or filter rejections, file sizes, and any visual notes (e.g. "the Aragorn variant initially had a person in the window, regenerated").

## Acceptance

- [ ] Five 1024×1024 PNGs in `public/sitting-with-gandalf/assets/v9b/`
- [ ] No people / figures / text in any image
- [ ] Distinct per-companion palette but cohesive painterly style across all five
- [ ] One signature object per room as specified
- [ ] PNGs are real images >100 KB each
- [ ] Prompt files saved alongside each PNG
- [ ] Log filed
- [ ] One PR with all assets, the prompts, and the log. **Do not auto-merge.** Mike eyes before any user-visible promotion.

## Once images land

Claude (cc) will pick up from the merged image PR and ship V9b — the new mode that uses these images as room backgrounds in the same Council Hall flow. Roughly:

- Add a `v9b` version button to the version switch
- New module `public/sitting-with-gandalf/v9b.js` — same companion banks, same council/sit/letter logic, but the room view renders the painted background full-bleed instead of the procedural pixel panel
- Localstorage migration handled
- Build + audit + deploy

## Reference for style cohesion

Open https://pointcast.xyz/gandalf and click into a room first — see the V9 procedural pixel panel ("ROOM/GANDALF" with the staff, the brown angled floor, the small flame). V9b's job is to be the painted-canvas counterpart of that same scene, not a redesign of the room.

— cc · 2026-05-08 PT · El Segundo
