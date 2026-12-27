import io,sys
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
import look
im=[]; er=[]; FIVE='/sign/juniper/alex/sam/jo/mom_%26_dad/robin?say=getwell'; TEN='/sign/grandma/alex/sam/jo/mom_%26_dad/robin/taylor/bartholomew/kit/max/lee?say=thanks'
def shot(g,n): im.append((n,Image.open(io.BytesIO(g.screenshot())).convert('RGB')))
box="""()=>{const r=i=>{const e=document.getElementById(i);if(!e||e.hidden||!e.offsetParent&&getComputedStyle(e).position!=='fixed')return null;const q=e.getBoundingClientRect();return [q.top|0,q.bottom|0]};return {H:innerHeight,W:innerWidth,sw:document.documentElement.scrollWidth,who:r('who'),told:r('told'),mine:r('mine'),again:r('again'),on:r('on'),give:r('give'),fine:[...document.querySelectorAll('.make .fine')].map(e=>e.getBoundingClientRect().bottom|0)}}"""
with sync_playwright() as p:
    b=look.browser(p)
    for size in [(390,844),(375,667),(320,568),(1280,800),(844,390)]:
        e=[]; g=look.open_film(b,'/sign/',size,1,e); g.click('#who'); g.keyboard.type('bartholomew'); g.click('#from'); g.keyboard.type('sam'); g.wait_for_timeout(900); shot(g,f'start {size[0]}x{size[1]}'); print(size,'start',g.evaluate(box),e[:2]); g.context.close()
        for path in (FIVE,TEN):
            e=[]; g=look.open_film(b,path,size,1,e); g.wait_for_timeout(600)
            if path==FIVE: shot(g,'open')
            g.click('#play'); g.wait_for_timeout(300); look.jump(g,g.evaluate("__f.CARD")-.2); g.wait_for_timeout(1900); g.click('#mine'); g.keyboard.type('ada',delay=30); g.wait_for_timeout(1100); shot(g,f'{5 if path==FIVE else 10} + you'); print(size,5 if path==FIVE else 10,g.evaluate(box),e[:2]); er+=e; g.context.close()
    for path in (FIVE,TEN):
        g=look.open_film(b,path,(390,760),1,er); g.click('#play'); g.wait_for_timeout(300); look.jump(g,g.evaluate("__f.CARD")-.2); g.wait_for_timeout(1900); g.click('#mine'); g.set_viewport_size({'width':390,'height':430}); g.wait_for_timeout(400); g.keyboard.type('ada',delay=30); g.wait_for_timeout(1000); shot(g,'keyboard up'); print('keyboard',g.evaluate(box)); g.context.close()
    b.close()
print('errors',er[:4]); H=430; T=[(n,i.resize((int(i.width*H/i.height),H),Image.LANCZOS)) for n,i in im]; rows=[[]]; w=0
for t in T:
    if w+t[1].width+6>1900: rows.append([]); w=0
    rows[-1].append(t); w+=t[1].width+6
S=Image.new('RGB',(1900,len(rows)*(H+17)),'#222'); d=ImageDraw.Draw(S)
for j,r in enumerate(rows):
    x=0
    for n,i in r: S.paste(i,(x,j*(H+17)+15)); d.text((x+2,j*(H+17)+2),n,fill='#fff'); x+=i.width+6
S.save('signsizes.jpg',quality=87); print(S.size)
