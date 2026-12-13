"""Render the Nouns Money "Painted Notes" edition (posters 49-56).

Original posters inspired by the 1960s color work of Wells Rich Greene.
Each poster draws one full CC0 Noun from the official image data.
Usage: python3 -I render.py <repo> <outdir>
"""
import json, math, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

REPO = Path(sys.argv[1])
OUT = Path(sys.argv[2])
FONTS = Path(__file__).parent / 'fonts'
S = 2  # supersample
W, H = 1080, 1350
DATA = json.loads((REPO / 'public/images/nouns-money/source-100/sources/official-image-data.json').read_text())

INK = (27, 24, 22)
PAPER = (247, 240, 225)
C = {
    'pink': (232, 58, 120), 'orange': (242, 106, 33), 'yellow': (247, 196, 30),
    'teal': (16, 160, 160), 'blue': (36, 66, 168), 'lime': (140, 190, 60),
    'purple': (108, 62, 160), 'red': (214, 40, 40), 'cream': PAPER, 'sky': (110, 190, 230),
}
BAND = ['pink', 'orange', 'yellow', 'lime', 'teal', 'blue', 'purple']


def font(name, size, wght=None):
    f = ImageFont.truetype(str(FONTS / name) if not name.startswith('/') else name, size * S)
    if wght is not None:
        try:
            f.set_variation_by_axes([wght])
        except Exception:
            pass
    return f

INTER = '/usr/share/fonts/opentype/inter/'


def find_inter(style):
    import subprocess
    out = subprocess.run(['fc-match', '-f', '%{file}', f'Inter Display:style={style}'], capture_output=True, text=True).stdout
    return out


def part(kind, name):
    for p in DATA['images'][kind]:
        if p['filename'] == name:
            return p
    raise SystemExit('missing ' + name)


def noun_pixels(traits):
    """32x32 grid of RGB or None, drawn like nouns-sdk svg-builder."""
    grid = [[None] * 32 for _ in range(32)]
    pal = DATA['palette']
    for kind, name in zip(['bodies', 'accessories', 'heads', 'glasses'], traits):
        d = part(kind, name)['data'][2:]
        top, right, bottom, left = (int(d[i:i + 2], 16) for i in (2, 4, 6, 8))
        rects = [(int(d[i:i + 2], 16), int(d[i + 2:i + 4], 16)) for i in range(10, len(d), 4)]
        x, y = left, top
        for length, ci in rects:
            while length > 0:
                n = min(length, right - x)
                if ci != 0:
                    rgb = tuple(int(pal[ci][j:j + 2], 16) for j in (0, 2, 4))
                    for xx in range(x, x + n):
                        grid[y][xx] = rgb
                x += n
                if x == right:
                    x, y = left, y + 1
                length -= n
    return grid


def draw_noun(img, grid, x0, y0, px, bg=None):
    d = ImageDraw.Draw(img)
    if bg:
        d.rectangle([x0, y0, x0 + 32 * px - 1, y0 + 32 * px - 1], fill=bg)
    for y in range(32):
        for x in range(32):
            if grid[y][x]:
                d.rectangle([x0 + x * px, y0 + y * px, x0 + (x + 1) * px - 1, y0 + (y + 1) * px - 1], fill=grid[y][x])


# ------------------------------------------------------------------ patterns
def pat_stripes(d, box, cols):
    x0, y0, x1, y1 = box
    n = len(cols)
    w = (x1 - x0) / n
    for i, c in enumerate(cols):
        d.rectangle([x0 + i * w, y0, x0 + (i + 1) * w, y1], fill=C[c])


def pat_sunburst(d, box, cols, cx=None, cy=None, rays=28):
    x0, y0, x1, y1 = box
    cx = (x0 + x1) / 2 if cx is None else cx
    cy = y1 if cy is None else cy
    R = 3000 * S
    d.rectangle(box, fill=C[cols[0]])
    for i in range(rays):
        if i % 2:
            continue
        a0 = math.pi * 2 * i / rays
        a1 = math.pi * 2 * (i + 1) / rays
        d.polygon([(cx, cy), (cx + R * math.cos(a0), cy + R * math.sin(a0)), (cx + R * math.cos(a1), cy + R * math.sin(a1))], fill=C[cols[1]])


def pat_rings(d, box, cols, cx=None, cy=None, step=70):
    x0, y0, x1, y1 = box
    cx = (x0 + x1) / 2 if cx is None else cx
    cy = (y0 + y1) / 2 if cy is None else cy
    r = 1400 * S
    i = 0
    while r > 0:
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=C[cols[i % len(cols)]])
        r -= step * S
        i += 1


def pat_checker(d, box, cols, size=120):
    x0, y0, x1, y1 = box
    s = size * S
    d.rectangle(box, fill=C[cols[0]])
    for j in range(int((y1 - y0) / s) + 2):
        for i in range(int((x1 - x0) / s) + 2):
            if (i + j) % 2:
                cx, cy = x0 + i * s, y0 + j * s
                d.polygon([(cx, cy - s / 2), (cx + s / 2, cy), (cx, cy + s / 2), (cx - s / 2, cy)], fill=C[cols[1]])


def pat_dots(d, box, cols, step=96, r=26):
    x0, y0, x1, y1 = box
    d.rectangle(box, fill=C[cols[0]])
    st, rr = step * S, r * S
    j = 0
    y = y0 + st / 2
    while y < y1 + st:
        x = x0 + (st / 2 if j % 2 else 0)
        k = 0
        while x < x1 + st:
            c = C[cols[1 + (k + j) % (len(cols) - 1)]]
            d.ellipse([x - rr, y - rr, x + rr, y + rr], fill=c)
            x += st
            k += 1
        y += st * 0.87
        j += 1


def pat_arcs(d, box, cols, step=60):
    x0, y0, x1, y1 = box
    d.rectangle(box, fill=C[cols[0]])
    cx, cy = (x0 + x1) / 2, y1
    r = 900 * S
    i = 1
    while r > 120 * S:
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=C[cols[i % len(cols)] if i % len(cols) else cols[1]])
        r -= step * S
        i += 1


def pat_waves(d, box, cols, amp=34, period=240, band=88):
    x0, y0, x1, y1 = box
    d.rectangle(box, fill=C[cols[0]])
    y = y0 - band * S
    i = 0
    while y < y1 + band * S:
        pts = []
        for xx in range(int(x0), int(x1) + 8 * S, 8 * S):
            pts.append((xx, y + amp * S * math.sin((xx - x0) / (period * S) * 2 * math.pi)))
        bot = [(px, py + band * S / 2) for px, py in reversed(pts)]
        d.polygon(pts + bot, fill=C[cols[1 + i % (len(cols) - 1)]])
        y += band * S
        i += 1


def pat_split(d, box, cols):
    x0, y0, x1, y1 = box
    d.rectangle(box, fill=C[cols[0]])
    d.polygon([(x0, y1), (x1, y0 + (y1 - y0) * 0.25), (x1, y1)], fill=C[cols[1]])
    d.polygon([(x0, y0 + (y1 - y0) * 0.62), (x1, y1 - (y1 - y0) * 0.02), (x0, y1)], fill=C[cols[2]])


PATTERNS = dict(stripes=pat_stripes, sunburst=pat_sunburst, rings=pat_rings, checker=pat_checker,
                dots=pat_dots, arcs=pat_arcs, waves=pat_waves, split=pat_split)


# ------------------------------------------------------------------ text
def wrap(d, text, f, width):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=f) <= width:
            cur = t
        else:
            lines.append(cur)
            cur = w
    lines.append(cur)
    return lines


def render(p):
    img = Image.new('RGB', (W * S, H * S), PAPER)
    d = ImageDraw.Draw(img)
    m = 60 * S
    panel = (m, m, W * S - m, 760 * S)
    # hero panel
    hero = Image.new('RGB', (panel[2] - panel[0], panel[3] - panel[1]), PAPER)
    hd = ImageDraw.Draw(hero)
    hb = (0, 0, hero.width, hero.height)
    PATTERNS[p['pattern']](hd, hb, p['colors'], **p.get('pattern_args', {}))
    # medallion behind the Noun
    grid = noun_pixels(p['traits'])
    px = 19 * S
    nw = 32 * px
    nx = (hero.width - nw) // 2
    ny = hero.height - nw + 2 * px  # the Noun stands on the bottom edge
    cx, cy, r = hero.width / 2, ny + 15.5 * px, 300 * S
    hd.ellipse([cx - r - 14 * S, cy - r - 14 * S, cx + r + 14 * S, cy + r + 14 * S], fill=PAPER)
    hd.ellipse([cx - r, cy - r, cx + r, cy + r], fill=C[p['disc']])
    draw_noun(hero, grid, nx, ny, px)
    img.paste(hero, panel[:2])
    # painted band
    by = 760 * S + 14 * S
    bw = (W * S - 2 * m) / len(BAND)
    for i, c in enumerate(BAND):
        d.rectangle([m + i * bw, by, m + (i + 1) * bw, by + 12 * S], fill=C[c])
    # headline
    size = 100
    while True:
        hf = font('AbrilFatface-Regular.ttf', size)
        if d.textlength(p['title'], font=hf) <= W * S - 2 * m or size < 60:
            break
        size -= 2
    tw = d.textlength(p['title'], font=hf)
    d.text(((W * S - tw) / 2, 812 * S), p['title'], font=hf, fill=INK)
    # copy, two columns
    cf = font('LibreCaslonText[wght].ttf', 29, 400)
    colw = 452 * S
    for i, para in enumerate(p['copy']):
        x = m + i * (colw + 56 * S)
        y = 955 * S
        for line in wrap(d, para, cf, colw):
            d.text((x, y), line, font=cf, fill=INK)
            y += 39 * S
    # footer, same parts as the other editions
    wm = font(INTER + 'InterDisplay-Bold.otf', 46)
    d.text((m + 4 * S, 1186 * S), 'Nouns Money', font=wm, fill=INK)
    it = font('LibreCaslonText-Italic[wght].ttf', 28, 400)
    d.text((m + 6 * S, 1248 * S), 'A different kind of rich.', font=it, fill=INK)
    cfb = font(INTER + 'Inter-Bold.otf', 25)
    cfr = font(INTER + 'Inter-Regular.otf', 21)
    rx = 862 * S
    d.text((rx - d.textlength(p['collection'], font=cfb), 1212 * S), p['collection'], font=cfb, fill=INK)
    note = 'Art note, no cash value, CC0.'
    d.text((rx - d.textlength(note, font=cfr), 1254 * S), note, font=cfr, fill=INK)
    tile = 128 * S
    bg = '#' + p['background'].lstrip('#')
    bgrgb = tuple(int(bg[i:i + 2], 16) for i in (1, 3, 5))
    draw_noun(img, grid, 887 * S, 1172 * S, tile // 32, bg=bgrgb)
    return img.resize((W, H), Image.LANCZOS)


if __name__ == '__main__':
    specs = json.loads((Path(__file__).parent / 'painted-notes.json').read_text())
    OUT.mkdir(parents=True, exist_ok=True)
    only = sys.argv[3:] or None
    for p in specs:
        if only and p['id'] not in only:
            continue
        render(p).save(OUT / (p['id'] + '.png'), optimize=True)
        print('wrote', p['id'])
