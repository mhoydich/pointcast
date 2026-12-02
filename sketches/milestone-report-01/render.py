"""Render the Office Noun review cut with python render.py story.json output/."""
import functools
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
from score import make_score

WIDTH, HEIGHT, FPS = 720, 900, 24
PAPER, INK, SIGNAL = "#f4ead8", "#17212b", "#e34e35"
LEFT, RIGHT = 44, 676
FONT_DIR = Path(os.environ.get("REPORT_FONT_DIR", "/usr/share/fonts/opentype/urw-base35"))
FONT_FILES = {
    "regular": "NimbusSans-Regular.otf", "bold": "NimbusSans-Bold.otf",
    "narrow": "NimbusSansNarrow-Bold.otf", "mono": "NimbusMonoPS-Bold.otf",
}
ACTIONS = ("name", "hello", "drum")


@functools.lru_cache(maxsize=128)
def font(size, role):
    return ImageFont.truetype(str(FONT_DIR / FONT_FILES[role]), size)


def label(draw, position, text, size=22, fill=INK, role="mono", max_width=None):
    while max_width and size > 14 and draw.textlength(text, font=font(size, role)) > max_width:
        size -= 1
    draw.text(position, text, fill=fill, font=font(size, role), anchor="lt")


def lines(draw, position, text_lines, size, leading, fill=INK, role="bold", width=632):
    x, y = position
    for index, text in enumerate(text_lines):
        label(draw, (x, y + index * leading), text, size, fill, role, width)


def steps(draw, x, baseline, unit, seconds):
    for column, height in enumerate((3, 2, 1)):
        grown = min(1, max(0, (seconds - column * 0.11) * 3.25))
        if grown:
            left = x + column * unit
            top = baseline - height * unit * grown
            draw.rectangle((left, top, left + unit - 1, baseline), fill=SIGNAL)


def headline(draw, card):
    lines(draw, (LEFT, 106), card["headline"], 73, 76)
    label(draw, (LEFT, 48), card["eyebrow"])


def draw_cover(draw, card, seconds):
    headline(draw, card)
    draw.rectangle((LEFT, 312, RIGHT, 651), fill=INK)
    label(draw, (65, 347), "01", 363, PAPER, "narrow", 342)
    steps(draw, 418, 595, 63, seconds)
    lines(draw, (LEFT, 691), card["body"], 38, 45, INK, "regular")


def draw_count(draw, card, seconds):
    show_merges = card["kind"] == "count"
    label(draw, (LEFT, 48), card["eyebrow"], fill=PAPER)
    label(draw, (LEFT - 4, 118), card["numeral"], 197, PAPER, "bold", 259)
    lines(draw, (309, 144), card["headline"], 58, 64, PAPER, "bold", 361)
    draw.rectangle((LEFT, 316, RIGHT, 318), fill=PAPER)
    for index in range(19):
        if not show_merges and seconds < 0.028 * index:
            continue
        x = LEFT + (index % 5) * 128
        y = 354 + (index // 5) * 67
        filled = not show_merges or (index < 8 and seconds > 0.07 * index)
        outline = SIGNAL if show_merges and filled else PAPER
        fill = outline if filled else INK
        draw.rectangle((x, y, x + 113, y + 52), fill=fill, outline=outline, width=3)
    lines(draw, (LEFT, 684), card["body"], 37, 48, PAPER, "regular")


def icon(draw, action, x, y, scale):
    stroke = max(2, round(4 * scale))

    def points(vertices):
        return [(round(x + dx * scale), round(y + dy * scale)) for dx, dy in vertices]

    def line(vertices):
        draw.line(points(vertices), fill=SIGNAL, width=stroke, joint="curve")

    if action == "name":
        draw.rectangle(points([(0, 11), (52, 44)]), outline=SIGNAL, width=stroke)
        line([(7, 23), (18, 23)])
        line([(7, 31), (39, 31)])
    elif action == "hello":
        line([(2, 7), (50, 7), (50, 37), (27, 37), (15, 49), (15, 37), (2, 37), (2, 7)])
        line([(10, 19), (41, 19)])
        line([(10, 26), (31, 26)])
    elif action == "drum":
        draw.ellipse(points([(2, 14), (49, 29)]), outline=SIGNAL, width=stroke)
        line([(2, 21), (2, 41), (14, 46), (36, 46), (49, 41), (49, 21)])
        line([(8, 30), (15, 40), (23, 31), (31, 40), (39, 30)])
        line([(31, 7), (48, 0)])


def draw_guide(draw, card, seconds):
    headline(draw, card)
    draw.rectangle((LEFT, 349, RIGHT, 738), fill=INK)
    draw.rounded_rectangle((251, 376, 469, 707), radius=20, outline=PAPER, width=5)
    draw.rectangle((331, 390, 389, 394), fill=PAPER)
    for index, action in enumerate(ACTIONS):
        if seconds < index * 0.17:
            continue
        y = 424 + index * 76
        icon(draw, action, 275, y, 0.7)
        draw.rectangle((332, y + 18, 430, y + 22), fill=PAPER)
        draw.rectangle((332, y + 32, 401, y + 35), fill=PAPER)
    draw.rectangle((327, 679, 393, 683), fill=PAPER)


def draw_actions(draw, card, seconds):
    label(draw, (LEFT, 48), card["eyebrow"])
    for index, (action, text) in enumerate(zip(ACTIONS, card["headline"])):
        y = 140 + index * 213
        draw.rectangle((LEFT, y, RIGHT, y + 3), fill=INK)
        icon(draw, action, LEFT + 2, y + 58, 1.36)
        progress = min(1, max(0, seconds - index * 0.12) * 3)
        offset = round((1 - progress) * 14)
        label(draw, (148 + offset, y + 63), text, 65, INK, "bold", 510)


def draw_end(draw, card, seconds):
    label(draw, (LEFT, 48), card["eyebrow"], fill=PAPER)
    steps(draw, LEFT, 249, 43, seconds)
    lines(draw, (LEFT, 310), card["headline"], 87, 93, PAPER)
    draw.rectangle((LEFT, 662, RIGHT, 757), fill=PAPER)
    label(draw, (64, 690), card["body"][0], 42, INK, "mono", 594)


PAINTERS = {"cover": draw_cover, "opened": draw_count, "count": draw_count,
            "guide": draw_guide, "actions": draw_actions, "end": draw_end}


def draw_frame(card, seconds):
    kind = card["kind"]
    background = INK if kind in ("count", "opened", "end") else PAPER
    image = Image.new("RGB", (WIDTH, HEIGHT), background)
    draw = ImageDraw.Draw(image)
    PAINTERS[kind](draw, card, seconds)
    if card.get("footer"):
        ink = PAPER if background == INK else INK
        draw.rectangle((LEFT, 808, RIGHT, 810), fill=ink)
        label(draw, (LEFT, 829), card["footer"], 27, ink, "mono", 632)
    return image


def timestamp(seconds):
    total_seconds, milliseconds = divmod(round(seconds * 1000), 1000)
    minutes, seconds = divmod(total_seconds, 60)
    hours, minutes = divmod(minutes, 60)
    return f"{hours:02d}:{minutes:02d}:{seconds:02d}.{milliseconds:03d}"


def render(story, target):
    target.mkdir(parents=True, exist_ok=True)
    starts = []
    elapsed = 0
    web_cues = ["WEBVTT", ""]
    embedded_cues = ["WEBVTT", ""]
    for card in story["cards"]:
        starts.append(elapsed)
        end = elapsed + card["seconds"]
        timing = f"{timestamp(elapsed)} --> {timestamp(end)}"
        settings = card.get("captionPosition", "")
        web_cues.extend([f"{timing} {settings}".rstrip(), card["caption"], ""])
        plain_caption = " ".join(card["caption"].splitlines())
        embedded_cues.extend([timing, plain_caption, ""])
        elapsed = end
    captions = target / "milestone-01.vtt"
    captions.write_text("\n".join(web_cues).rstrip() + "\n", encoding="utf-8")

    with tempfile.TemporaryDirectory() as temp_dir:
        # MP4 timed text uses plain cues. Browser WebVTT above keeps the phone layout.
        embedded_captions = Path(temp_dir) / "plain.vtt"
        embedded_captions.write_text("\n".join(embedded_cues).rstrip() + "\n", encoding="utf-8")
        sound = Path(temp_dir) / "score.wav"
        make_score(sound, starts, elapsed)
        command = [
            "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
            "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{WIDTH}x{HEIGHT}",
            "-r", str(FPS), "-i", "-", "-i", str(sound), "-i", str(embedded_captions),
            "-map", "0:v", "-map", "1:a", "-map", "2:s",
            "-c:v", "libx264", "-threads", "3", "-preset", "fast", "-crf", "18", "-pix_fmt", "yuv420p",
            "-c:a", "aac", "-b:a", "96k", "-c:s", "mov_text",
            "-metadata:s:s:0", "language=eng", "-disposition:s:0", "0",
            "-metadata", "title=Office Noun — Milestone Report 01", "-movflags", "+faststart",
            str(target / "milestone-01.mp4"),
        ]
        with subprocess.Popen(command, stdin=subprocess.PIPE) as encoder:
            for index, card in enumerate(story["cards"]):
                held_frame = draw_frame(card, 1.5)
                held_frame.save(target / f"frame-{index + 1:02}.png")
                held_pixels = held_frame.tobytes()
                for frame in range(round(FPS * card["seconds"])):
                    seconds = frame / FPS
                    if seconds < 0.78:
                        encoder.stdin.write(draw_frame(card, seconds).tobytes())
                    else:
                        encoder.stdin.write(held_pixels)
            encoder.stdin.close()
            if encoder.wait():
                raise RuntimeError("Video encoding failed")


if __name__ == "__main__":
    spec = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("story.json")
    output = Path(sys.argv[2]) if len(sys.argv) > 2 else Path("output")
    render(json.loads(spec.read_text(encoding="utf-8")), output)
