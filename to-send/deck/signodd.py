import io
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
import look
im=[]; er=[]; T='alex/sam/jo/mom_%26_dad/robin/taylor/bartholomew/kit/max/lee/ada/noor'
Q=[('/sign/mom_%26_dad/alex/sam/jo?say=anniversary',(390,844)),('/sign/juniper/'+T+'?say=night',(390,844)),('/sign/juniper/'+T+'?say=newyear&sealed=1',(390,844)),('/sign/'+'w'*24+'/alex?say=retirement',(390,844)),('/sign/%E5%84%AA%E5%AD%90/%E3%82%B1%E3%83%B3/sam?say=congrats',(390,844)),('/sign/juniper/alex/sam?say=baby',(390,844)),('/sign/juniper/'+T+'?say=graduation',(1280,800)),('/sign/juniper/'+T+'?say=miss',(844,390)),('/pass/alex/sam/jo/kit/robin/taylor/max/ada',(390,844)),('/pass/alex/sam/jo',(390,844))]
with sync_playwright() as p:
    b=look.browser(p)
    for path,size in Q:
        g=look.open_film(b,path,size,1,er); g.click('#play'); g.wait_for_timeout(300); C=g.evaluate('__f.CARD'); last=g.evaluate('__f.ACTS.at(-1)'); look.jump(g,C-.2); g.wait_for_timeout(3000); im.append((path[1:44]+f' {C:.0f}s',Image.open(io.BytesIO(g.screenshot())).convert('RGB'))); g.context.close()
    b.close()
print('errors',er[:4]); H=640; T=[(n,x.resize((int(x.width*H/x.height) if x.width<x.height else int(x.width*.62),H if x.width<x.height else int(x.height*.62)),Image.LANCZOS)) for n,x in im]; rows=[[]]; w=0
for t in T:
    if w+t[1].width+5>1900: rows.append([]); w=0
    rows[-1].append(t); w+=t[1].width+5
S=Image.new('RGB',(1900,len(rows)*(H+17)),'#222'); d=ImageDraw.Draw(S)
for j,r in enumerate(rows):
    x=0
    for n,i in r: S.paste(i,(x,j*(H+17)+15)); d.text((x+2,j*(H+17)+2),n,fill='#fff'); x+=i.width+5
S.save('signodd.jpg',quality=86)
