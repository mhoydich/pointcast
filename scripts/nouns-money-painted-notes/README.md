# Nouns Money · Painted Notes (posters 49–56)

Original posters inspired by the bold color and wit of Wells Rich Greene’s 1960s advertising. Not affiliated with that agency or its clients.

Each poster is drawn in code: flat color patterns, one full CC0 Noun rendered from
`public/images/nouns-money/source-100/sources/official-image-data.json`, and the same footer as the other editions.

Rebuild (Python 3 with Pillow):

```
mkdir -p fonts   # AbrilFatface-Regular.ttf, LibreCaslonText[wght].ttf, LibreCaslonText-Italic[wght].ttf from Google Fonts (OFL)
python3 -I render.py <repo root> <out dir> [ids…]
```

The published PNGs, `painted-notes.json` manifest and `painted-notes-receipt.json` (Notary block 19226) are the record. A rebuild with other font builds can differ by a few bytes.
