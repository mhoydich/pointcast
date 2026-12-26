# 6. Write (evening)

**The one thing:** write a name with your finger in a tray of ash. It becomes a line of incense. Light it, and it burns along your own handwriting, at the pace you wrote it.

**The place.** A dark room at night. A low square tray of black lacquer, its edges worn through to red, nearly full of pale wood ash that has been pressed flat and combed in fine parallel lines. One small lamp out of the picture, low and to the left, warm. Beyond the tray, darkness, for the smoke to rise into.

**Camera.** Kneeling at the tray, looking down about 58 degrees, close. Tall: the tray is as wide as the screen allows and sits from about 38% to 80% of the height; above it is black air for smoke; below it the lacquer edge and dark floor for the words. Wide: the tray is right of centre, turned a few degrees, big; the left is darkness for the words and for smoke drifting across.

**Ash.** Soft, matte, very fine, faintly warm grey. A height field: comb lines 3 mm apart and shallow, tiny crumbs, and the raking lamp making all of it legible. A finger leaves a groove with a soft raised lip and a slight sheen where it is pressed; the fingertip's pressure follows speed (slow is deeper and wider). As the finger moves on, incense powder lies in the groove behind it as if poured from a small spoon: a fine olive-brown ridge (#6b5a35 to #8a7446), slightly granular, with a few stray grains beside it. Several strokes are fine; dots are fine. If they write outside the tray nothing happens there.

**Fire.** Record every point with its time. The first point of the first stroke is where to light it. When burning, the ember travels the recorded path in order. **Its speed is their speed**, slowed down: map writing time to burning time by one constant so the whole thing takes 24 times as long as it took to write, but never under 70 s or over 240 s in all; smooth the speed a little so it never stops dead. Between strokes the ember lets go one small spark that crosses in a low arc (0.8 s) and lights the next.
- The ember is small: 4 mm, orange-white at the leading edge, deep red behind, breathing slightly with the air, throwing a little warm light on the ash and into the smoke, inverse square, nothing more. Behind it the line is a fragile rope of pale ash, whiter than the bed, with a charred edge each side, and after a few seconds a thin crack or two.
- Ahead of the ember the powder darkens for a millimetre.

**Smoke, the hard part and the reason people will stay.** Real incense smoke leaves the ember as one or two clean, laminar threads, ribbon-thin, almost straight up for the height of a hand; then it wavers; then it folds and curls into slow turning sheets and disappears. That sequence has to be there. A good way: a dense chain of tracer points released from the ember (a few hundred, two or three interleaved filaments), carried by an upward flow that slows with height plus a divergence-free wavering flow whose strength grows with height and age, drawn as soft continuous ribbons whose opacity is thickness divided by stretch, brightest where a sheet is edge-on. Light it from the lamp side with strong forward scatter, and from below by the ember for the first centimetres. Pale blue-grey in thin places, warm white where the lamp catches it. It rises up the screen, a little toward us, and leans with the slow air of the room. It leaves faint shadow on the ash. When the ember moves, the base moves and the thread follows with a lag.
- A finger or mouse moving through the smoke pushes it, gently, and it heals. It can't hurt the line.
- Never puffs, never sprites you can see, never fog filling the room.

**What happens.**
- Start: `S.words.start`, empty tray. Even now something is alive: the lamp's flame moves very slightly, so the comb shadows breathe by a hair.
- Writing: `say('')`. 2.5 s after the last stroke ends (and if at least 1.2 s or a few centimetres were written): `lines.light`, and the first point shows a small dark pressed spot with a little extra powder, plainly the place to touch, with a very slow warm pulse. Writing more is still allowed until it is lit.
- Touch within 34 px of the start (or press `hand`): a match-soft catch, half a second, S.buzz(10), the ember is alive. `lines.burning` for 6 s, then silence until it's over. `S.awake(true)`.
- When the last grain goes: the ember dims over 4 s, the last thread of smoke lets go of the tray and rises away on its own over 8 s. Silence. Then `lines.end(seconds)` with the real burning time. 6 s later `S.done()`. (The frame's Again button says "Smooth the ash".)
- again(): a flat feather of shadow passes over the tray once, 2.6 s, and behind it the ash is pressed and combed again.
- Keys: `hand` alone when the tray is empty writes one slow line across for them, a single long stroke with three loops; arrows move a finger that is down after the first arrow press, `hand` lifts it; then `hand` lights it.

**Never** try to read the name, store it, or put it in the title, the address or an attribute.

**Colour.** Room #0d0a09, lacquer #14100f with worn red #7c2a1c at the edges, ash #b9b1a5 in light and #5d5751 in shade, lamp #ffb877, ember #ff7a2a. Words `S.ink('#efe1d1', '11,9,8')`.

**Sound.** Room 3.4 s, dark .7. Finger in ash: a very soft dry brush, noise low-passed around 900 Hz, following speed. Lighting: a small struck bowl, F#3 185 Hz with slow beating, long. While it burns: near silence. A tiny irregular tick now and then, like the finest crackle, very quiet, never regular, and one low held tone (F#2, 92.5 Hz, almost felt) that fades in over 10 s and carries a second tone a fifth above it that comes and goes with the curve of the line: louder where the writing turns. At the end the tone stops first, then the smoke, then the bowl once more, softer.

**Mind:** the first stroke is the moment of truth. It must feel like a finger in ash, immediately, at 60 frames a second. Then the smoke. If the smoke looks like a video game, it has failed; look at it in your head as a black-and-white photograph of a single thread.
