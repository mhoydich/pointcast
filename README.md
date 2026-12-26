# weightless

A 1:55 Tone Bloom film, made with Antigravity on Dec 24, 2026.

The picture is docs/loom/tone-bloom-office-noun-3d/field-v2-index.html from PR 2387, stepped frame by frame in Chrome. The sound is Tone Bloom's own engine, rendered offline from the score in film.js.

To rebuild: copy that page to src.html, unpack @fontsource/jost into jost/, then run build.py, sound.py, master.py, levels.py (on the mastered sound) and render.py START END out.mp4.

# what does your name sound like?

A 33 second vertical short about pointcast.xyz/for, made on Dec 25, 2026. It's in short/.

It films the live page's own film.js, a copy of which is in short/live/, with the clock stepped one frame at a time. Olivia, Noah, Mateo, then mom and dad.

To rebuild: point the paths at the top of build.py and in render.py at your copy, then run sound.py, build.py, and render.py START END out.mp4. levels.json is how loud the finished sound is in each frame, which is what makes the picture move with it.

`deck/` has the tools for the cards, the questions and pass it on, and `clips/` makes a card into a video file.
