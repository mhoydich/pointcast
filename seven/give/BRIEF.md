# 7. Give (night)

**The one thing:** pick some real stars for somebody, join them up, name it, and send it. When they open it, it tells them where to look.

**The place.** The whole night sky, as it really is, now, from roughly where the person is. You are on a low terrace of flat stone, far from any town. In front of you a long shallow pool, one hand deep, perfectly still, holds the brighter stars. Beyond it a line of low dark hills. The sky is most of the picture.

**Data and maths are ready; use them, don't rewrite them.** `./stars.js`: COUNT, ra, dec, mag, bv, NAMES (5,044 stars, brightest first; a star's number is its index). `./sky.js`: `place()`, `turn(ms, lon)`, `altaz(ra, dec, lat, lst)`, `sun(ms)`, `moon(ms)`, `when(stars, here)`, `tell(when)`, `spot`, `wind`, `pack(stars, name)`, `unpack(hash)`, `tidy`, `LIMIT`. Angles in radians; azimuth 0 is north and grows toward east. Compute star directions on the CPU once and turn them on the graphics card with one rotation.

**Camera.** Standing, eye 1.6 m. Stereographic or gentle rectilinear projection, vertical field about 62 degrees tall / 50 wide, looking up so the horizon sits about 16% from the bottom in tall and 20% in wide. Dragging turns you around and tilts you (never below the terrace, up to straight overhead), with a little inertia. Begin facing wherever the brightest group of stars is well up (in late December evenings from Los Angeles that is east to south-east: Orion).

**Stars, done like an astronomer who paints.** Position exact. Brightness true: flux is 10^(-.4 mag), so Sirius is hundreds of times a faint one; draw them as small gaussian cores whose size barely changes and whose energy does, plus for the brightest thirty a soft, very faint halo from the eye. Colour from bv, restrained but real: Betelgeuse is warm, Rigel is blue-white. Twinkle only low down (below 25 degrees), quick and slight. Below magnitude 6 add a quiet unresolved dust so the dark isn't empty. The Milky Way in its true place (galactic plane, brighter toward Sagittarius, with the dark rift), subtle, structured, blue-grey, never purple. Air: a faint green-grey glow toward the horizon and extinction near it. The moon, if it's up, where it really is, with its true phase, small (it is half a degree) and lighting the terrace a little. Even in the daytime we show the stars, because they are there.
- Water: mirror of the sky with real Fresnel, only the brighter stars visible in it, tiny vertical trembles. When somebody picks a star low in the picture, its reflection answers.
- Terrace: starlit limestone, barely there, a few joints and a low wall end for scale. No buildings, no shrine gates, no lanterns.

**Picking.** A tap (under 10 px of travel, under 400 ms) takes the best star within 30 px, favouring bright ones. It answers at once: the star swells a little and settles, rings its note, S.buzz(8), and a thread of light goes from the last one to it over 0.5 s, thin (1.2 px), slightly uneven like silk, dimmer in the middle. Tapping the last star again takes it back. Tapping an earlier star joins back to it (that's how you close a shape), so the list can hold repeats but not the same star twice in a row. Up to LIMIT.

**What happens.**
- Start: `S.words.start`. After the first star, silence. After the third: `lines.more` for 5 s and S.acts([{label: S.words.done}, {label: S.words.undo}]).
- Done: the view turns gently to hold the figure in the middle, other stars dim by a third. `lines.name`, and S.acts with a text field node (an `<input type="text" maxlength="40" autocomplete="off">` with S.words.placeholder and an aria-label) and a button S.words.name. Enter works too. The name may be empty.
- Named: the figure is drawn once more from the first star to the last, each star sounding in turn, as a small tune at a walking pace. `lines.made(name)`, then 5 s later `tell(when(stars, here))`. S.acts: S.words.send, S.words.where, then the frame's done buttons (S.done([...])). Send: `S.send({title: name || 'Some stars for you', text: '', url: location.origin + location.pathname + pack(stars, name)})`; if it resolves 'copied', say `S.words.copied` for 4 s. Never put the name anywhere else.
- `S.words.where`: ask navigator.geolocation once, use it for the maths, keep nothing; if refused, carry on without a word.
- **Opened from a link** (`unpack(location.hash)`): the sky is there, `lines.received`. If it's `{bad:true}`: `lines.bad` and carry on as a normal visit. Otherwise, after 3 s, if the figure isn't up now, **the sky turns**: time runs forward to the moment `when()` gives, faster and then slower, about 7 s, stars rising out of the hills along their true paths, until it stands clear; the view turns to it. Then the threads draw themselves star by star, with their notes. `lines.called(name)` if there is a name, then `tell(...)`. Then S.done([{label: S.words.mine, run: startFresh}]). Sound may not be allowed until they touch; the picture mustn't wait for it, and a touch at any time brings the notes in from there.
- For never / low / season results: show the figure anyway in a sky turned to where it would be seen best (let the horizon and hills go transparent if it is under them).
- again(): clears the figure and the address's hash (history.replaceState), back to start.
- Keys: arrows move a small ring of attention from star to star (nearest bright one in that direction), `hand` picks it. S.track('stars', picked.join('.')).
- Listen for `hashchange`.

**Colour.** Zenith #05070f, lower sky #0c1420 to #17222b with the faint green-grey air near the hills, hills #03040a, threads #f4e7c8 at 70%, words `S.ink('#e9edf6', '4,6,11')`.

**Sound.** Room: 5 s, dark .35, level .6. The night: almost nothing, very soft air and, far apart, one low cricket. Each star's note: a small glassy strike (modes 1, 2.76, 5.4 with long decays) whose pitch comes from its colour and height (blue and high up: higher), quantized to D lydian over two octaves (D4 to D6), louder for brighter stars, panned where it is. The thread adds a barely audible bowed tone sliding from one note to the next. The replay is the tune they made without knowing it.

**Mind:** it must feel like standing outside. If it looks like a planetarium app, a screensaver or a chart, it has failed: no grid, no labels, no constellation lines but theirs.
