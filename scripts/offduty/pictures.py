"""The pictures on the links to pointcast.xyz/offduty/: each is the painting itself, from the height paintings.mjs gives, 1200 by 630. python3 scripts/offduty/pictures.py"""
import json, os, subprocess
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = json.loads(subprocess.run(['node', '--input-type=module', '-e', f"import {{PAINTINGS}} from '{R}/scripts/offduty/paintings.mjs';process.stdout.write(JSON.stringify(PAINTINGS.map(p=>[p.id,p.crop])))"], capture_output=True, text=True, check=True).stdout)
def keep(im, path, most):
    for q in (86, 82, 78, 74, 70, 66, 60):
        im.save(path, quality=q, optimize=True, progressive=True)
        if os.path.getsize(path) < most: return os.path.getsize(path) // 1000
for name, top in P:
    im = Image.open(f'{R}/public/offduty/pic/{name}.jpg').convert('RGB'); w = im.width; h = round(w * 630 / 1200)
    c = im.crop((0, top, w, top + h)).resize((1200, 630), Image.LANCZOS); print(name, keep(c, f'{R}/public/offduty/{name}/card.jpg', 185000), end=' ')
    if name == 'everybody': keep(c, f'{R}/public/offduty/card.jpg', 185000); keep(c.resize((800, 420), Image.LANCZOS), f'{R}/public/hi/pic/offduty.jpg', 82000)
print()
