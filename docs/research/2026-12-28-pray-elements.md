# Pray and the elements

December 28, 2026. Research behind [Float](https://pointcast.xyz/pray/float/) (`public/pray/float/`), and what's left over for the next room.

Could all four elements take part in a single gesture? Fire turns sand to glass, a breath gives it shape, and water makes the air inside visible. We surveyed the rooms already in PointCast, compared [five ideas](pray-next-rooms/README.md), and built the one that lets you feel that last step.

## What Pray had

71 rooms on December 28, most of them plain static folders under `public/pray/`. The strongest are the [Seven Shrines](https://pointcast.xyz/pray/seven/) and [108 bells](https://pointcast.xyz/pray/108/). They have three things in common, and Float was held to the same three:

- You do one thing.
- One true thing is underneath it, and you can check it.
- It ends, and says what happened without telling you well done.

### Elemental things already in town

| Where | What you do | What it leaves out |
|---|---|---|
| [/elemental-shrine](https://pointcast.xyz/elemental-shrine) | Tap light, stone, fire and water | They're labels. Nothing behaves like the thing it's named for |
| [/fire](https://pointcast.xyz/fire) | Read a course page that ends on the four elements | No picture, nothing to touch |
| [/beach-commons](https://pointcast.xyz/beach-commons) v4 and v5 | Read plans for outdoor pieces | Plans |
| [/small-shrines](https://pointcast.xyz/small-shrines) | Pick a picture, stay a minute | The pictures don't move |
| [/baby-bonfire](https://pointcast.xyz/baby-bonfire/) | Sort 35 rituals by element | Product sketches |
| Pacific Prayers (seven rooms under /pray/) | Touch a painted sea, fire or sky | Painted backdrops with effects |
| [Tone Bloom, Weather Stores](https://tonebloom.xyz/bloom/weather-stores) | Drag across five sound presets | A slideshow |

All of them set the elements side by side. In none does one turn into the next. None that you can touch is built on something you could check. Fire is the most crowded subject on the site.

## Float

Sand, fire, breath, night, sea. You melt a pound of sand, breathe out into it once, and it cools overnight on a beach. In the morning the tide lifts it. You push it under, and your breath is the silver thing you can see. It won't stay down.

It was one of five ideas. Two judges, both Claude, who hadn't seen each other's notes scored them, and this one came first and second. The one we'd already built came fourth, so it's held back. The [next rooms note](pray-next-rooms/README.md) says why.

### What's true in it

The room borrows its shape from fishing floats. The [Coastal Interpretive Center](https://www.interpretivecenter.org/news/glass-floats-cic-exhibit) traces commercial use in Norway to the 1840s. In Otaru, [Kitaichi Glass](https://kitaichiglass.co.jp/wp-content/uploads/2025/01/c77e57166c0dba56a7dd4fe9df30d2e4.pdf#page=1) dates production for fishing to 1910. The calculations below describe the model.

| In the room | What's true | Where it's from |
|---|---|---|
| A pound of glass sinks, and a bit over a cup of air floats it | Glass is 2.5 times as heavy as water. It takes 261 milliliters of air, 1.1 US cups, about half an ordinary breath | [National Glass Association](https://www.glass.org/sites/default/files/2023-07/FM05-12_2023_Physical_Mechanical_Properties_Typical_Soda_Lime_Float_Glass.pdf), [OpenStax on breathing](https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing) |
| "That was sand" | Ordinary glass is 69 to 74% silica. Sand alone needs about 1,700 C, so soda and lime go in | The silica is from the National Glass Association sheet above, the rest from [Corning](https://www.corning.com/worldwide/en/innovation/materials-science/glass/how-glass-made.html) |
| "That's one breath, shut in" | For a 1.8 L hollow sealed at atmospheric pressure, air at 500 to 900 °C would occupy about 0.45 to 0.68 L at 20 °C and the same pressure. This ideal-gas estimate describes the amount of air. The sealed hollow stays the same size as its pressure falls. | [A patent for fishing floats, filed in 1943](https://patents.google.com/patent/US2433399A/en), says they hold a partial vacuum |
| "Give it the night" | The last maker in Japan allows a day, in an oven. On cold sand it'd probably crack, and the About panel says so | [Asahara Glass](https://asaharaglass.com/glass-blowing-experience/), in Japanese |
| The lump, and how it rolls underneath | It's where the blowing hole was closed. In Otaru it's called the belly button | [Asahara Glass](https://asaharaglass.com/glassukidama/), in Japanese |
| It stops glowing while it's still hot | Things start to glow at 525 C, and John Draper measured that in 1847 | [Draper, *Scientific Memoirs*](https://archive.org/download/scientificmemoir00drapuoft/scientificmemoir00drapuoft_djvu.txt) |
| "There's your breath" | Past 48.6 degrees light can't get out of water into air, so all of it bounces off and the air looks like a mirror | [Tyndall's silver tube](https://www.gutenberg.org/cache/epub/14000/pg14000-images.html#Page_18), 1872 |
| "It won't stay down" | *On Floating Bodies*, book I, proposition 6. Archimedes died in 212 BC | [Heath's translation](https://faculty.etsu.edu/gardnerr/3040/Notes-Eves6/Archimedes-Work2.pdf) |
| The note drops as the ball grows | True of a bottle. A real ball on a real pipe would be too low to hear, so nothing on the page claims it | Our sums |

What it bends: the night takes 20 seconds, the tide comes up in ten, your eyes get used to the dark in two, and the first sun walks down the ball instead of lighting it all at once. "We hurried the rest" covers those.

What it doesn't say, because nobody knows or it isn't so: how many floats are still out there (nobody has counted), that they're a Japanese invention (Norway was first, in the 1840s), or anything about what the sea gives back or takes.

Close neighbors: Duchamp's *50 cc of Paris Air* (1919), Manzoni's *Artist's Breath* (1960), and several artists since who have kept a breath in blown glass. On the web there's [Longbreath](https://contra.com/p/OX3EklUg-longbreath-blow-a-glass-vase-in-the-browser) by Saurov Farrukh (December 23, 2026), where you blow a glass vase with a button or your own breath, let it cool and copy a link to it. [Air on Air](https://xlab-utokyo.github.io/air/en/) by Yasuaki Kakehi, Daisuke Akatsuka, Juri Fujii, Yoshimori Yoshikawa and Joung Min Han (University of Tokyo, 2020) sent your breath over the internet to blow bubbles somewhere else. We found nothing that starts with sand, or that floats.

### How the ball moves

The picture is drawn, but the ball obeys the sums in `scene.js`:

- A pound of glass is 181 milliliters. To float in sea water it has to push aside 442, so it needs 261 milliliters of air. `need` is that number.
- Each second of pressing adds 300 milliliters to the modeled hollow. This is a design choice. The browser measures time and never samples breathing. The room rounds the final duration to tenths and uses the same 1.2 to 8 second range for the ball and its gift link.
- Under water it's pushed up by the water it moves aside, held back by drag, and carries half that water along with it.
- A finger is a spring that can push and can't pull.

| Modeled duration | Diameter | Fraction of diameter below water | Net upward force when submerged | Median jump in 90 simulated pushes |
|---|---|---|---|---|
| 1.2 seconds | 10.1 cm | 73% | 0.2 lb | 1.5 cm |
| 3 seconds | 12.7 cm | 44% | 1.4 lb | 3.2 cm |
| 6 seconds | 15.6 cm | 31% | 3.5 lb | 4.1 cm |
| 8 seconds | 17.0 cm | 26% | 4.8 lb | 4.5 cm |

At 1.2 seconds the center sits 2.3 cm below the surface, while the top stays 2.8 cm above it at rest. To check whether the float has come back up, compare its top with the moving waterline.

### Tend the fire

There are two ways in. A tap on the sand starts the original minute. Hold it down to linger, then lift. [Tend the fire](https://pointcast.xyz/pray/float/#fire) starts with the fire alight and waits indefinitely. A tap leans the flame toward your hand. Drag it high and the fire stretches, the embers lift and the sound opens up. Choose **Make glass** when you're ready. On the picture, use the arrows to shape the fire and Space or Enter to continue.

A stroke can leave an amber thread in the glass. That's the invented part. How far you reached left, right and up, and how much you swept back and forth, set the bends in the thread. It winds around the hot gather, cools with the glass and turns with it. Once the glass has cooled, slide sideways or use the left and right arrows. Hold still or push down to submerge it. After it bobs up, tap the water beside it to rock it.

### Care

- It's for any belief or none. Nothing in it belongs to one tradition, and the About panel doesn't borrow any.
- Nobody has to be able to hold a button. Let go too soon twice and it breathes out by itself. Then it doesn't say the breath was yours, and the link leaves the length out. Pushing works the same way.
- The lines that say what it means stay up long enough to read, however quick your hand is. While About covers the glass, the story waits.
- It says it can't hear you. It never asks for the microphone.
- With reduced motion, the fire responds without flickering or throwing sparks, the glass stops when you let go of a turn, and a fade takes the place of the wheeling stars and the rising tide.
- The part of a gift link after `#breath=` holds the press length (unless assisted), the glass number and the date. Glass with a thread adds `-f` and four hexadecimal digits, one for each shape control. The room keeps no list of your movements. Old gifts still open on clear glass. The fragment stays in the browser when it requests the page.

## How it's built

- It stands in the Seven Shrines' frame (`seven/seven.js`, `seven/seven.css`). No libraries.
- `sky.js` is the sky and its light. `world.js` is the sand and the water. `glass.js` is the ball and everything seen through it. `fire.js` is anything hot. `splash.js` is thrown water and drops on the lens. `picture.js` puts them together with one exposure.
- `scene.js` is what happens and how the ball moves, `sound.js` is what you hear, `words.js` is everything it says.
- `index.html` is written from `words.js`. After changing a word, run `node scripts/pray-float-page.mjs`.
- `node scripts/pray-seven-rehearse.mjs ../float 90` plays it through with a pretend screen. Add `--calm` for reduced motion.
- `?still` on the address stops the clock. Then `seven.step(seconds, fps)` moves it, and `seven.scene.pose({...})` goes to any moment.
- `?plain` shows what somebody without WebGL gets.

## Adding a room to Pray

Nine places, one line each unless it says otherwise:

1. `public/pray/index.html`: a section, linked once, and the count at the bottom of the page.
2. `public/pray/door.css`: that section's colors.
3. `public/pray/rooms/index.html`: a line in the list, and the count twice.
4. `functions/_middleware.ts`: the `paperRooms` list. Also `tests/pray-middleware.test.mjs`.
5. `src/pages/sitemap-discovery.xml.ts`.
6. `public/llms.txt`.
7. `tests/pray-site.test.mjs`: its own weight line. Any new folder over about 4 KB fails without one.
8. `src/content/blocks/`: a block, which puts it on the homepage's wire. `src/data/this-week.json` is the strip above it.
9. `src/pages/index.astro`: the room count, twice.

No workflow runs the prayer tests, so run them by hand.

## Still free

Ideas the research turned up that nobody has used. The sources were read once and should be opened again before anything is built on them.

- **Cover the embers.** People in Scotland and Ireland covered the fire at night so it lived until morning, and said a prayer over it. Carmichael, *Carmina Gadelica* I (1900), nos. 84 to 87.
- **Look at your hands by the light.** At the end of the Sabbath people look at their palms and nails by the flame. Shulchan Arukh, Orach Chayim 298. A phone really can light a hand.
- **Print on water.** Some Tibetans press a mold onto a river, over and over, and leave nothing. Berounsky and Sklenka, 2005.
- **Hold water up with one palm.** Empedocles, fragment 100. Air holds it there until you let go.
- **Count from a flash to its thunder.** There's no storm anywhere in Pray.
- **Shelter a flame.** People here light them, blow on them, pass them on and let them go. Nobody protects one.
- **Ice.** No prayer room has any.

Dates that would suit an element: December 31 (Japan's great purification, a breath on paper and into the river) and January 6 (the Orthodox blessing of the waters, which names all four).
