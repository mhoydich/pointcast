import io,sys
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
import look
EIGHT='/pass/alex/sam/juniper/mom_%26_dad/jo/bartholomew/taylor/robin'; THREE='/pass/alex/sam/juniper'; im=[]; er=[]
with sync_playwright() as p:
    b=look.browser(p)
    for path,size in [(EIGHT,(390,844)),(EIGHT,(320,568)),(THREE,(320,568)),(EIGHT,(1280,800)),(THREE,(1280,800)),(EIGHT,(844,390)),(THREE,(844,390))]:
        e=[]; g=look.open_film(b,path,size,1,e); n=path.count('/')-1; shot=lambda t:im.append((f'{n} at {size[0]}x{size[1]} {t}',Image.open(io.BytesIO(g.screenshot())).convert('RGB')))
        g.wait_for_timeout(700); shot('open'); g.click('#play'); g.wait_for_timeout(400); A=g.evaluate("()=>({a:__f.ACTS.map(a=>[a.id,a.from,a.to]),C:__f.CARD})"); k=len(A['a'])-1
        look.jump(g,A['a'][1][1]+.1); g.wait_for_timeout(2300); shot('second'); look.jump(g,A['C']-.2); g.wait_for_timeout(2200); shot('after')
        if n<8: g.fill('#mine','kit'); g.wait_for_timeout(900); shot('you')
        print(path[:20],size,g.evaluate("""()=>{const r=i=>{const e=document.getElementById(i);if(!e||e.hidden)return null;const q=e.getBoundingClientRect();return [q.top|0,q.bottom|0,q.left|0,q.right|0]};return {H:innerHeight,W:innerWidth,sw:document.documentElement.scrollWidth,sh:document.documentElement.scrollHeight,mine:r('mine'),on:r('on'),again:r('again'),sent:r('sent'),t:document.getElementById('sent').textContent,b:document.getElementById('on').textContent}}""")); er+=[(path,x) for x in e[:3]]; g.context.close()
    b.close()
print('errors',er); T=[]; H=300
for n,x in im: r=H/x.height; T.append((n,x.resize((int(x.width*r),H),Image.LANCZOS)))
rows=[[]]; w=0
for t in T:
    if w+t[1].width+6>1900: rows.append([]); w=0
    rows[-1].append(t); w+=t[1].width+6
S=Image.new('RGB',(1900,len(rows)*(H+17)),'#222'); d=ImageDraw.Draw(S)
for j,r in enumerate(rows):
    x=0
    for n,i in r: S.paste(i,(x,j*(H+17)+15)); d.text((x+2,j*(H+17)+2),n[:max(8,i.width//6)],fill='#fff'); x+=i.width+6
S.save('passsizes.jpg',quality=88); print(S.size)
