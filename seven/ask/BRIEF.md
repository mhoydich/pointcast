# 5. Ask (dusk)

**The one thing:** think of a question, hold a stone, let it go, and listen to how long it takes.

**The place.** An old round well, 1.24 m across, dry-stone lined, in the open. You are leaning over it at dusk and looking straight down. The rim is worn smooth by ropes and hands. Below it the courses of stone go round and round into the dark, moss and small ferns in the first metre or two, wet black stone further on. At the bottom, far away, a small disc of evening sky is lying on the water.

**Camera.** Straight down the axis, eye 0.55 m above the rim, so the rim fills the edges of the picture and the shaft falls away inside it. In tall screens the rim's circle is wider than the screen, and the centre of the well sits about 44% from the top so the words have the lower left over dark stone. Wide: centre at 62% across, with a crescent of the rim and paving at the left, dim. A finger, a mouse or the phone's tilt (only where no permission is asked) leans your head by up to 5 cm, damped and slow: the parallax down a real shaft is the whole effect, so get the perspective exactly right. S.calm: no leaning.

**The depth is real.** Water depth h between 18 and 72 m, different every time ("it's deeper some days"): the level drifts to its new place slowly while they think of the next question. The disc of water is therefore small, from about 60 down to 16 px across on a phone, and must be drawn beautifully at that size: it is the eye of the picture. The stone falls with real gravity and a little drag. Time to the splash is about sqrt(2h/9.81); the sound comes h/343 s later, so **you see it a moment before you hear it.** The number shown is the time from letting go to *hearing* it.

**Light.** One light: the disc of dusk sky above you, soft, coming down past your shoulders. A point on the wall at depth z sees less and less of it, falling roughly as (R/z)^2, so the first metres are clear, by 6 m it is nearly gone, and after that only wet edges catch anything. That falloff is the drama; compute it properly (the solid angle of the opening, times the cosine) and let exposure sit so the dark is dark but never flat. Then the water at the bottom mirrors the sky, brighter than everything near it.
- Sky: starts in rose-grey and violet, with a last band of light to one side; each question moves dusk on. By the second, the first star is lying in the water; by the fourth it is night in there, with seven or eight.

**Stone.** Thirty or so courses you can really see, each of uneven blocks, 12 to 22 cm high, wedge joints, small packing stones, no mortar, some blocks proud of others by a few centimetres (parallax and occlusion matter here). Ring geometry, not a texture on a cylinder, at least for the top 5 m. Iron stain, lime streaks where water runs, liverwort. Three or four small ferns, still, with real shadows. The rim: big curved stones, hollowed, satin where hands have been.

**The stone in the hand.** A dark river pebble, 4.5 cm, egg-shaped, a pale vein round it, resting on the rim at the lower right, near enough to touch. Press it (or anywhere): it comes up and out over the middle, large, close to us, a little out of focus at the edges, held by nothing, and it hangs from the finger with weight.

**What happens.**
- Start: `S.words.start`.
- Pressed: `say('')`, the pebble moves out over the shaft in about 0.9 s. 2 s later `lines.holding`, 5 s. If they are still holding at 9 s, `lines.ready`. S.awake(true).
- Released before it is over the middle: it goes back to the rim. Otherwise it falls. `say('')`, and silence from us. It shrinks away truthfully, turning slowly, gets darker with the light, and is gone from sight long before the end. In about one drop in three it touches the wall once on the way: a small knock, at the right time, from the right depth, and a crumb of grit follows.
- The waiting is the piece. Nothing on the screen moves but the light and the water's faint tremble.
- Splash: the disc breaks, a tiny white crown, then rings, and the sky in it is thrown about and slowly comes back together over 9 s. Then the sound arrives.
- 1.2 s after the sound: `lines.count(seconds)` with one decimal. 5 s later `lines.after`. 6 s later the next of `lines.ends`. 4 s later S.done(). The Again button says "Ask it again": there is another pebble on the rim (a different one each time), the water is at a new depth, and it is a little later in the evening.
- Keys: `hand` held and let go does it all.

**Colour.** Rim #6f6a63 with the sky on it, near wall #4b4a47 to #23262a, moss #3f4a2c, depth to #07080b, water disc from #d9b7b4 / #8d86b8 at first dusk to #26315e at night. Words `S.ink('#e6e6ee', '10,11,14')`.

**Sound.** The shaft is a pipe and a very long echo: room 6.5 s, dark .82, pre .045, level about .9, plus two or three distinct slap echoes whose spacing is 2h/343. Before anything: the well breathes, very low, two broad resonances around 41 and 68 Hz, and a drop falls somewhere far down every 8 to 14 s, a tiny pitched *plink* with all that echo behind it. Letting go: only the skin leaving the stone. Falling: nothing, or a thread of air for the first half second. The splash: a deep *tonk* (a cavity closing, 90 to 140 Hz, falling slightly) under a bright short scatter, then the echo, which is most of it, blooming over 5 or 6 s and carrying a faint chord made of the shaft's own resonances. After it, the drops come a little oftener and, for the next 15 s, their pitches happen to make a slow phrase of five notes in A minor pentatonic, different every time. It is not an answer. It just sounds like it might be thinking.

**Mind:** vertigo, gently. If it looks like a tunnel, a target or a pipe in a game, it has failed. If you feel the pull to lean back, it works.
