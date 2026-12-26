# A card as a video file (pointcast.xyz/clips/)

Same needs as `../deck`. The page plays on a clock turned by hand, a thirtieth of a second at a time, so nothing is dropped and it comes out the same every time.

1. `python3 clip.py look birthday 0 4 9 12 -1` draws a few moments to look at. A minus counts back from the end. A longer card uses one of its rooms: `ROOM` says which.
2. `python3 clip.py make birthday thanks` makes the picture, 1080 by 1350 (about two minutes each).
3. `python3 sound.py birthday thanks` plays the same score into a buffer with the page's own instruments, evens it out at -14.5 LUFS, and joins the two without touching the picture.
4. `python3 sheet.py birthday thanks` lays out four stills of each.
5. Put the card on a shelf in `functions/_lib/for-film/clip-files.mjs` on main, then `python3 web.py` makes the 2 MB copies the site hands out, a still for each, and writes their exact sizes into that file.

Added later on Dec 25:

- An id can have a name on it: `birthday.mom` is "happy birthday, mom", and it sings mom.
- `python3 batch.py` works through `queue.txt` (or the file in `QUEUE`), picture and then sound. Run it twice at once: each card is claimed by whoever gets there first (`claims/`), and finished ones are skipped. About 75 seconds a card with two of them on two cores.
- Film from a copy that doesn't change under you. `FROZEN` is a folder with that copy's `film.js` and `_lib`, and `PORT` is where its own local server is.
- `web.py` makes the copies for the site (new ones are about 1.6 MB; they look the same as the 2 MB ones) and writes their sizes into `clip-files.mjs`. `../deck/fakeclips.py` lets you see the page before every video is ready.
