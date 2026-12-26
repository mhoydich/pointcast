# tools/letterbox

Renders **THE LETTERBOX** (`public/hi/letterbox.mp4` and `public/hi/letterbox.jpg`) directly from whatever square cards are present in `public/hi/s/*.jpg`.

## Re-render in one command

From the repository root (requires Python 3.10+, `numpy`, `pillow`, `scipy`, and `ffmpeg`):

```bash
python3 tools/letterbox/render.py
```

## How cards are discovered

- Scans `public/hi/s/*.jpg` dynamically (no hardcoded count or card list).
- Orders cards by their appearance in `public/hi/index.html`, then appends any new `.jpg` files present in `public/hi/s/`.
- Excludes `card.jpg`, `cards.jpg`, and `clips.jpg`.
- Automatically scales the acceleration curve so every card is seen on screen and the pile climbs all the way to the brass letterbox before the final handwritten `"hi."` envelope squeezes through.

## Output specs

- `public/hi/letterbox.mp4`: `1080 × 1920`, `30 fps`, `30.00 s` (`900` frames), H.264 High `yuv420p` BT.709 limited range + AAC `192 kbps` 48 kHz stereo, `< 24 MB`, `-20.0 LUFS`, True Peak `< -1.5 dBTP`, seamless loop.
- `public/hi/letterbox.jpg`: `1080 × 1920` hero still with the pile at its highest and the `"hi."` envelope face up in front.
