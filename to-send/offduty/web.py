"""web.py: the second room's paintings, for the page: pic/NAME.jpg and a smaller NAME-s.jpg"""
import os
from PIL import Image
P='/home/claude/pointcast/public/offduty/pic/'
def keep(im,path,most):
    for q in (92,90,88,86,84,82,80,78,75,72,68,64,60):
        im.save(path,quality=q,optimize=True,progressive=True,subsampling=0 if q>85 else 2)
        if os.path.getsize(path)<most: return q,os.path.getsize(path)//1000
for n in 'pelican spider hamster plant ants otter moles parrot guineapig newt dormouse socks bat sheep pigeon ferry'.split():
    im=Image.open(n+'.png').convert('RGB'); w=960 if n=='ferry' else 640
    print(n,im.size,keep(im,P+n+'.jpg',440000),keep(im.resize((w,round(im.height*w/im.width)),Image.LANCZOS),P+n+'-s.jpg',155000 if n=='ferry' else 120000))
