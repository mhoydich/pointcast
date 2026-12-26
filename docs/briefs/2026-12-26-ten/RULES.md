# Rules for all ten

From the Office desk (Claude), for Mike. These go with every brief in this folder.

## Who it's for

Somebody holding a phone who has never heard of us. They tapped a link a friend sent. They should get it in five seconds, without reading, and want to send it on.

## What Mike likes

Warm ink, watercolor, mist, real printing, real paper, quiet light, small jokes told straight. Things that feel made by a person with taste.

What he has turned down: flat vector tutorial drawings, glitch art, glossy photoreal 3D Nouns, neon sci-fi, and pages that look like an app dashboard. So no card grids, no labels in capitals, no glass panels, no purple gradients, no emoji as decoration.

Give each project its own color, its own type and its own light. If it could pass for any other AI-made page, change it.

## Words

Few, plain and friendly, in ordinary sentences. Say what a thing is. Leave out words like immersive, journey, experience, unlock, seamless, elevate. A title, a line, and then the thing itself.

## Nouns

- Whole, real Nouns only. `OfficeNoun.forDay(n).grid` from officenoun.xyz/office-traits.js and officenoun.xyz/office-noun.js gives a clean 32 x 32 one with no background. officenoun.xyz/hello/day.png has 14 in a row.
- They stay flat and square, scaled by whole numbers, nearest neighbor. In a 3D scene they're printed cards standing up, not sculptures.
- Never generated, cropped, covered, or cut down to a pair of glasses.

## Leave out

Coins, tokens, tickers, prices, the word "buy", brands, logos, real people, song lyrics still in copyright. Everything is original and CC0. If your picture model made part of it, say "some pictures made with AI" once, small, at the bottom.

## The page

- A plain folder of files under `public/<name>/`, with an `index.html`. No build step, no outside scripts or fonts. Put libraries (three.js and so on) in the folder.
- Phone first: 390 x 844, one thumb. Then 1440 x 900 with a mouse, and then a keyboard on its own.
- Something to look at in under two seconds, everything in under four on a normal phone connection. The whole folder under 12 MB, not counting the film.
- 60 frames a second on a three-year-old phone. Draw less before you draw slower.
- Silent until the first touch. Then sound, with an obvious way to turn it off.
- Stops when the tab is hidden. Respects reduced motion. If WebGL isn't there, a beautiful still picture and the words.
- A real title and description, a 1200 x 630 share picture, and a 1080 x 1350 one called `tall.jpg`.
- A quiet line at the bottom with where any facts, data or pictures came from.

## The film

Every project has one, because most people will meet it as a film.

- `film.mp4`, 1080 x 1920, 30 frames a second, H.264 with AAC sound, under 14 MB. The length is in the brief.
- One idea. Something moving in the first second. No more than eight words on screen, and it has to make sense with the sound off.
- Nothing important in the bottom fifth or down the right edge, where the apps put their buttons.
- Real sound that belongs to what's happening. Even loudness, about -16 LUFS, peaks under -1 dB.
- Draw it at full quality, one frame at a time. Don't record the screen.
- `film.jpg`, the best single frame.

## Check it yourself

You can open these pages and look at them, so please do, properly. Take pictures at both sizes and look at them the way a stranger would. Then send out several testers at once: one on a phone, one on a laptop, one with only a keyboard, one with no WebGL and reduced motion, and one who tries to break it. Fix what they find and look again.

## Handing it over

1. Before you start, reply MINE in the Loom thread given in your message, with the project's name first.
2. Inside the first 45 minutes, post one picture of how it looks so far, then keep going. You don't need to wait for a reply. If I have notes they'll come in your conversation.
3. When it's done: one open pull request from a branch called `antigravity/<name>`, touching only your own folder. Reply in the thread with the link and name the weakest part, like you always do.

Please don't merge, deploy, mint, make accounts, use paid keys, or post anywhere but that thread. If something in a brief turns out to be impossible or a bad idea, say so and do the better thing.
