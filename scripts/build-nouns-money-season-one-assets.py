#!/usr/bin/env python3
"""Nouns Money Season One — note art for the /n/<serial> pages.

Reads the Nordic-series PNGs straight out of the four published zips in
public/downloads/ and writes, per serial (000001..000100):

  public/nouns-money/season-one/notes/<serial>.png    1200x600, 64-colour
  public/nouns-money/season-one/notes/<serial>.webp   600x300 thumb

and src/data/nouns-money-season-one.json with each note's serial, Noun id
and ink colour (sampled from the title lettering, so the page matches the
paper note it lives behind).

Run with `python3 -I scripts/build-nouns-money-season-one-assets.py` from
the repo root. Idempotent; needs Pillow.
"""
import io
import json
import re
import sys
import zipfile
from collections import Counter
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
ZIPS = sorted((ROOT / 'public' / 'downloads').glob('nouns-money-2027-png-*.zip'))
OUT = ROOT / 'public' / 'nouns-money' / 'season-one' / 'notes'
DATA = ROOT / 'src' / 'data' / 'nouns-money-season-one.json'
NAME = re.compile(r'Nouns-Money-2027-Noun-(\d{3})-NM27-(\d{6})\.png$')
PAPER = (241, 240, 229)


def ink_of(img):
    region = img.crop((80, 80, 800, 200))
    counts = Counter(region.getdata())
    for colour, _ in counts.most_common(6):
        if sum(abs(a - b) for a, b in zip(colour, PAPER)) > 120:
            return '#%02x%02x%02x' % colour
    return '#3d3a5c'


def main():
    if len(ZIPS) != 4:
        sys.exit(f'expected 4 png zips, found {len(ZIPS)}')
    OUT.mkdir(parents=True, exist_ok=True)
    notes = []
    for zpath in ZIPS:
        with zipfile.ZipFile(zpath) as z:
            for name in z.namelist():
                m = NAME.search(name)
                if not m:
                    continue
                noun_id, serial = int(m.group(1)), m.group(2)
                img = Image.open(io.BytesIO(z.read(name))).convert('RGB')
                img.resize((1200, 600), Image.LANCZOS).quantize(64).save(OUT / f'{serial}.png', optimize=True)
                img.resize((600, 300), Image.LANCZOS).save(OUT / f'{serial}.webp', quality=78)
                notes.append({'serial': serial, 'code': f'NM27-{serial}', 'nounId': noun_id, 'ink': ink_of(img)})
    notes.sort(key=lambda n: n['serial'])
    if len(notes) != 100:
        sys.exit(f'expected 100 notes, found {len(notes)}')
    DATA.write_text(json.dumps({
        'season': 'one',
        'paper': '#f1f0e5',
        'source': 'public/downloads/nouns-money-2027-png-*.zip (Nordic series, CC0 Nouns art)',
        'notes': notes,
    }, indent=2) + '\n')
    print(f'wrote {len(notes)} notes to {OUT.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
