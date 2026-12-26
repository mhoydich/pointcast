import io,json
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
import look
IDS='tacos swim saturday pickleball cafe dinner walk movie couch ride board minutes'.split(); im=[]; er=[]
J="""()=>{const r=e=>e&&!e.hidden&&e.getClientRects().length?e.getBoundingClientRect():null, a=[...document.querySelectorAll('#answers *')].map(e=>r(e)).filter(Boolean), t=r(document.getElementById('tune')), last=[...document.querySelectorAll('.after button')].map(e=>r(e)).filter(Boolean).at(-1); return {rows:new Set(a.map(q=>Math.round(q.top))).size, right:Math.max(0,...a.map(q=>q.right))|0, left:Math.min(320,...a.map(q=>q.left))|0, buttons:last.bottom|0, tune:t&&t.bottom|0, H:innerHeight, W:innerWidth}}"""
with sync_playwright() as p:
    b=look.browser(p)
    for size in [(320,568)]:
        for id in (IDS+['how','toolong','cake','cake&a=pie','tacos&a=rain','job']):
            g=look.open_film(b,f'/for/bartholomew?say={id}&from=taylor',size,1,er); g.click('#play'); g.wait_for_timeout(250); look.jump(g,g.evaluate('__f.CARD')-.1); g.wait_for_timeout(1300); m=g.evaluate(J); print(size[0],id,m['rows'],'rows',m['left'],'to',m['right'],'buttons end',m['buttons'],'words end',m['tune'],'of',m['H'],'' if m['buttons']<=m['H'] else 'OFF THE SCREEN')
            if id in ('pickleball','couch','how','cake','cake&a=pie','tacos&a=rain','job'): im.append((f'{id} {size[0]}',Image.open(io.BytesIO(g.screenshot())).convert('RGB')))
            g.context.close()
    b.close()
print('errors',er[:3]); H=600; T=[(n,x.resize((int(x.width*H/x.height),H),Image.LANCZOS)) for n,x in im]; S=Image.new('RGB',(sum(x.width+5 for _,x in T),H+15),'#222'); d=ImageDraw.Draw(S); X=0
for n,x in T: S.paste(x,(X,15)); d.text((X+2,2),n,fill='#fff'); X+=x.width+5
S.save('asksizes2.jpg',quality=86); print(S.size)
