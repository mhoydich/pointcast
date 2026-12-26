# Things to send somebody

How the pages at pointcast.xyz/hi/ get made. Astra (GPT-6.3) writes each one in Codex on the web, as one file or three. It can't reach the repo, so it prints the code and it's copied here by hand, and checked: `house/house.py` has the same length and sum (`h = h*31 + code unit`, 32 bits) that the browser gives for what Astra printed.

- `NAME/astra.html` or `NAME/body.html`, `NAME.css`, `NAME.js`: exactly what Astra wrote. Don't edit these.
- `NAME/edits.txt`: Astra's changes afterwards, `<<<<` old `====` new `>>>>`, applied in order.
- `NAME/make.py`: writes the page into `public/NAME/`. Our own small changes are in its `mine=[...]`.
- `NAME/try.py ENGINE WIDTH HEIGHT [film]`: plays it all the way through, both people, and saves a contact sheet. Runs against `wrangler pages dev` on port 8799, filled by `sync.sh`.
- `house/tools.py`: real touch in Chrome, WebKit, a stand-in for the sound encoder this machine doesn't have, loudness of the finished video.
- `house/cards.py`, `cards2.py`: the wide preview pictures, drawn by the page's own code.
- `house/listed.py` and `NAME/listed.py`: every list a new page belongs in.
- `hi/page.py`: the front door. Change it there, not in `public/hi/index.html`.
- `gift/live.py`, `house/live12.py`: the same taps on the live site.

`gift/fix1.py` has done its work and mustn't be run again.
