# 1. Wait (dawn)

**The one thing:** put the phone down and do nothing, and the sun comes in. Touch anything and the light stops, and goes back a little.

**The place.** You sit on the ground at the back of a stone passage older than writing. Rough upright slabs lean in on both sides, flat lintel slabs cross overhead, the floor is packed earth with a few flat stones. About 14 metres away the doorway is blocked by one big stone, and above it is a narrow horizontal slot. That slot is the only opening. In front of you, close, is a shallow stone basin set in the floor, worn smooth inside. Not a picture of Newgrange: your own passage, plainer. No spirals, no carvings of anything; the only marks are the pecking of the tools and a few straight scratches that raking light finds late.

**Camera.** Eye 1.0 m up, looking down the passage, horizon a little above the middle. Tall: the passage is a tall narrow throat, slot about 60% of the way up the screen (from the bottom), basin low and centred slightly right so the words have the lower left. Wide: pull back so the chamber opens left and right, with the near slabs as dark masses framing the throat; slot a little right of centre.

**The light, and this is the whole piece.** One sun, half a degree wide, coming through one slot (about 1.1 m wide, 0.22 m tall). For any point in the passage you can work out exactly how much of the sun it sees through that rectangle, so do that: an analytic visibility with a penumbra that widens with distance from the slot (about 9 mm per metre each side). Use the same function for the stones, the floor, the air and every speck of dust. It is cheap and it is true.
- The sun starts just below the horizon. Before it arrives the slot is a thin strip of cold blue-grey sky, and the only light is that strip: a little on the lintel edges, a sheen on the floor, almost nothing on us. Let exposure open slowly over the first 8 seconds, the way eyes do, until the stones are only just there.
- As it rises, a blade of light lands on the floor near the door, deep rose, then orange, then warm gold, and slides toward us as the sun climbs, over the floor's bumps, up the edges of the flat stones. It lights the dust in the air between slot and floor: a thin sheet, seen slightly from below. Volume at half or quarter size, about 20 steps, dithered, upsampled along edges.
- Bounce matters more than the beam. The lit patch is itself a lamp: approximate it as one or two moving area lights that warm the nearest slabs, then the lintels, then the back chamber, falling off properly.
- Near the end the blade reaches the basin, fills it, and light comes up off it into the whole chamber: every tool mark on the slabs shows. That is the arrival. Hold it.

**Stone.** Greywacke: blue-grey to brown, split faces, quartz veins, lichen only near the door, damp darkening low down. Build it from a handful of large displaced blocks (real geometry or a tight analytic layout), with two scales of normal detail baked to a texture. Edges chipped. Avoid anything that looks like bricks, tiles or a corridor in a game.

**Dust.** A few hundred motes, visible only where the visibility function says sun. They drift in slow air, about 1 cm a second, and settle. When somebody disturbs the room, a soft swirl spreads through them from that side and takes 6 seconds to calm.

**What happens.** Progress p runs 0 to 1 over 120 s of stillness (or 17 minutes if they choose it).
- Start: `S.words.start` (or `startMouse` if the pointer is a mouse) is on the screen. The room is dark and already beautiful: the blue slot, the faint sheen. On the first press: sound wakes, `S.awake(true)`, and offer two small choices with S.acts: `S.words.short` and `S.words.long`. If they choose nothing, 5 s later it's the short one. Clear the choices when it begins.
- 5 s in: `lines.settle`. At 12 s, silence (`say('')`).
- p about .16: the sun reaches the slot. The strip turns, the first gold lands on the floor. `lines.first`, for 7 s.
- p about .55: `lines.middle`, for 6 s. Otherwise nothing at all. Don't fill it.
- Any press, key, wheel or a mouse that moves more than 12 px: the light holds, slides back by about 6 seconds' worth over 3 s, the dust swirls, and one of `lines.moved` (in order) shows for 4 s. After 2 s of stillness it goes on. Repeated touches never send it back more than 20 s in all. Never scold.
- Phones that report motion without asking (`devicemotion`, where `DeviceMotionEvent.requestPermission` doesn't exist): being picked up counts as moving; a phone lying still counts as still. Where permission is needed, offer `S.words.feel` as a third choice beside the two and ask only if it is pressed.
- p = 1: arrival. Hold 10 s in silence. `lines.end`. 5 s later `lines.after` (or `afterLong`). 5 s later `S.done()`. After that the light withdraws down the passage very slowly, over 90 s, whether or not they stay.
- Keys: any key counts as moving, except the ones used to choose.

**Colour.** Night stone #15130f to #2a2622, slot before sunrise #44566a, first light #c4564a, then #f08a3c, then #ffd9a0 where it is strongest. Words: `S.ink('#f1e2cb', '9,8,7')`.

**Sound.** Deep inside stone: a bed of very low air (noise under 90 Hz, barely there). Room: 2.8 s, dark .75. As the light lengthens a chord grows, one partial at a time, each fading in over 8 s, sines with slow beating pairs, like a bowl being rubbed very far away: D2 73.4, A2 110, D3 146.8, F#3 185, A3 220, E4 329.6, all quiet, the top ones quietest. When somebody moves, the upper ones fade and come back. At the arrival it is full and warm and just holds. Just after first light, once, one small bird outside, far off, muffled by the stone and the distance: two or three short falling chirps. If you can't make that convincing, leave it out.

**Mind:** if the first frame is so dark that people think it is broken, it has failed. If the beam looks like a spotlight or a laser, it has failed. It should look like photographs of the real thing: soft-edged, orange, dusty, slightly too good to be true.
