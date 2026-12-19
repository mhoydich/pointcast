"""Build an edition folder from rendered art: thumbs, manifest.json, social.jpg (X still) and social.gif (moving link preview).
Usage: python3 scripts/friday-posters/make-edition.py <edition.json> <renderDir>
Writes public/chain/posters/<id>/{art,thumb}/, manifest.json, social.jpg, social.gif."""
import json, hashlib, os, sys, math, shutil
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
ed = json.load(open(sys.argv[1])); src = sys.argv[2]
E = os.path.join(ROOT, 'public/chain/posters', ed['id']) + '/'
os.makedirs(E + 'art', exist_ok=True); os.makedirs(E + 'thumb', exist_ok=True)
def ttf(name):
    out = f'/tmp/{name}.ttf'
    if not os.path.exists(out):
        f = TTFont(os.path.join(HERE, 'fonts', name + '.woff2')); f.flavor = None; f.save(out)
    return out
items = []
for p in ed['posters']:
    shutil.copyfile(f"{src}/art/{p['id']}.png", E + f"art/{p['id']}.png")
    b = open(E + f"art/{p['id']}.png", 'rb').read()
    Image.open(E + f"art/{p['id']}.png").convert('RGB').resize((576, 720), Image.LANCZOS).save(E + f"thumb/{p['id']}.webp", quality=82)
    it = dict(id=p['id'], title=p['title'], collection=ed['title'], series=ed['title'], collectionStatus='concept', path=f"art/{p['id']}.png",
              bytes=len(b), sha256=hashlib.sha256(b).hexdigest(), width=1080, height=1350, mediaType='image/png', traits=p['traits'],
              background='#d5d7e1', alt=p['alt'], copy=[x.replace('<br>', ' ') for x in [p.get('sub'), p.get('body')] if x], style=p['style'])
    for k in ('crew', 'qr'):
        if p.get(k): it['crew' if k == 'crew' else 'link'] = p[k]
    items.append(it)
m = {"schema": "pointcast.art-collection/v1", "title": f"Nouns Money — {ed['title']}", "url": f"https://pointcast.xyz/chain/posters/?edition={ed['id']}",
     "license": "CC0-1.0", "notice": "Art note, no cash value, CC0. Words are original. Every poster shows a whole CC0 Noun; no print is copied and no religious imagery is used.",
     "description": f"{ed['title']} ({ed['prefix']}01–{ed['prefix']}08), {ed['short']}. Published {ed['date']} as a Friday edition. Each poster lists its Noun's traits; Froggos and public-domain characters are credited per poster.",
     "source": "https://github.com/nounsDAO/nouns-monorepo/blob/ea52c35ddaffec148d05e4688f5ea6e9e76fee2f/packages/nouns-assets/src/image-data.json", "items": items}
open(E + 'manifest.json', 'w').write(json.dumps(m, indent=2, ensure_ascii=False) + '\n')
P = [Image.open(E + f"art/{p['id']}.png").convert('RGB') for p in ed['posters']]
# X still: four posters in a row
s = Image.new('RGB', (1200, 630), '#161310'); d = ImageDraw.Draw(s)
for i, k in enumerate([0, 1, 2, 3]): s.paste(P[k].resize((276, 345), Image.LANCZOS), (24 + i * 294, 172))
d.text((24, 40), f"{ed['title'].upper()} · EIGHT FREE CC0 POSTERS", font=ImageFont.truetype(ttf('jost-latin-700-normal'), 30), fill='#f1ead8')
d.text((24, 96), f"pointcast.xyz/chain/posters", font=ImageFont.truetype(ttf('jost-latin-500-normal'), 24), fill='#e9b75a')
s.save(E + 'social.jpg', quality=86)
# Moving link preview: posters slide past (Slack, Discord, iMessage, Shortwave animate it; X shows social.jpg)
W, H = 800, 420; base = Image.new('RGB', (W, H), '#161310'); d = ImageDraw.Draw(base)
y = 70
for t in ed['title'].split(' ', 1) if len(ed['title']) > 11 else [ed['title']]:
    d.text((34, y), t, font=ImageFont.truetype(ttf('permanent-marker-latin-400-normal'), 46), fill='#f1ead8'); y += 56
for l in ['Eight free posters', 'with whole CC0 Nouns.', 'New every Friday.']:
    d.text((36, y + 14), l, font=ImageFont.truetype(ttf('jost-latin-500-normal'), 19), fill='#e9b75a'); y += 28
d.text((36, H - 46), 'pointcast.xyz/chain/posters', font=ImageFont.truetype(ttf('jost-latin-500-normal'), 16), fill='#f1ead8')
small = [x.resize((272, 340), Image.LANCZOS) for x in P]; out = []; durs = []
for k in range(8):
    a, b = small[k], small[(k + 1) % 8]
    for st in range(6):
        t = (1 - math.cos(math.pi * st / 6)) / 2; stage = Image.new('RGB', (W - 330, H), '#161310')
        stage.paste(a, (int(90 - t * 360), 40)); stage.paste(b, (int(450 - t * 360), 40)); f = base.copy(); f.paste(stage, (330, 0)); out.append(f); durs.append(60)
    f = base.copy(); stage = Image.new('RGB', (W - 330, H), '#161310'); stage.paste(b, (90, 40)); f.paste(stage, (330, 0)); out.append(f); durs.append(1100)
strip = Image.new('RGB', (W, H * 6))
for k, f in enumerate(out[6::7][:6]): strip.paste(f, (0, k * H))
pal = strip.quantize(colors=160, method=Image.MEDIANCUT)
q = [f.quantize(palette=pal, dither=Image.Dither.NONE) for f in out]
q[0].save(E + 'social.gif', save_all=True, append_images=q[1:], duration=durs, loop=0, optimize=True)
print('edition', E, len(items), 'posters; social.gif', os.path.getsize(E + 'social.gif') // 1024, 'KB')
