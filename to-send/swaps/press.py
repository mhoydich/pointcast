"""the engravings, cleaned, a little more ink, small enough for a phone. python3 press.py"""
from PIL import Image
import os
S='/home/claude/work/stamps/'; O='/home/claude/work/swaps/s/'; tot=0
lut=[max(0,min(255,round(255*(max(0,min(1,(v-8)/238))**1.32)))) for v in range(256)]
for f in sorted(os.listdir(S)):
    if not f.endswith('.png'): continue
    n={'rabbit':'magician'}.get(f[:-4],f[:-4]); im=Image.open(S+f).convert('L').resize((600,600),Image.LANCZOS).point(lut); im.save(O+n+'.webp','WEBP',quality=56,method=6); tot+=os.path.getsize(O+n+'.webp')
print(len(os.listdir(O)),tot)
