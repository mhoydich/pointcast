"""python3 permission/card.py [save] : the picture under the link, out of the page's own poster"""
import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
import base64
P='/home/claude/pointcast/public/'
with sync_playwright() as p:
    k=Kit(p,'chrome',390,844); a=k.new('/permission/',wait=1500)
    r=a.evaluate("""async()=>{await PERMISSION.ready;await document.fonts.load('600 40px Jost');const c=document.createElement('canvas');c.width=2400;c.height=1260;PERMISSION.draw(c.getContext('2d'),0);const d=document.createElement('canvas');d.width=1200;d.height=630;const q=d.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(c,0,0,1200,630);return d.toDataURL('image/png')}""")
    im=Image.open(io.BytesIO(base64.b64decode(r.split(',')[1]))).convert('RGB'); im.save('/tmp/pc.jpg',quality=90)
    if len(sys.argv)>1: im.save(P+'permission/card.jpg',quality=88,optimize=True,progressive=True); im.resize((800,420),Image.LANCZOS).save(P+'hi/permission.jpg',quality=86,optimize=True,progressive=True)
    print(k.er); k.b.close()
