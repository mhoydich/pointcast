"""python3 pick.py NAME t0 t1 step: many moments of a page's picture on one sheet, to choose the one for the link"""
import sys; sys.path.insert(0,'/home/claude/work/house'); import re; from playwright.sync_api import sync_playwright; from PIL import Image,ImageDraw
import io,base64
n,a,b,s=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),float(sys.argv[4]); src=open('/home/claude/work/house/cards4.py',encoding='utf-8').read(); G,_,W,H,Y=re.search(r"'"+n+r"':\('(\w+)',(None|'[^']*'),(\d+),(\d+),(\d+)",src).groups(); W,H,Y=int(W),int(H),int(Y)
with sync_playwright() as p:
    br=p.chromium.launch(); g=br.new_page(viewport={'width':390,'height':844}); g.goto(f'http://127.0.0.1:8799/{n}/'); g.wait_for_timeout(900); out=[]; t=a
    while t<=b+1e-9:
        d=g.evaluate("([G,W,H,Y,t])=>{const c=document.createElement('canvas');c.width=W;c.height=H;window[G].draw(c.getContext('2d'),t);const o=document.createElement('canvas');o.width=480;o.height=252;o.getContext('2d').drawImage(c,0,Y,W,630,0,0,480,252);return o.toDataURL('image/jpeg',.85)}",[G,W,H,Y,t]); im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB'); ImageDraw.Draw(im).text((6,4),f'{t:.2f}',fill='white'); out.append(im); t+=s
    br.close()
c=4; S=Image.new('RGB',(c*484,-(-len(out)//c)*256),'white')
for i,im in enumerate(out): S.paste(im,(i%c*484,i//c*256))
S.save('/home/claude/work/house/pick.jpg',quality=85); print(len(out),S.size)
