import io
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
import look
im=[]; er=[]; B='http://127.0.0.1:8799'
with sync_playwright() as p:
    b=look.browser(p); g=b.new_context(viewport={'width':390,'height':844}).new_page(); g.on('pageerror',lambda e:er.append(str(e)[:200]))
    for path,n in [('/icebreakers/','icebreakers'),('/cards/','the rack'),('/clips/','videos')]:
        g.goto(B+path); g.wait_for_timeout(900); f=io.BytesIO(g.screenshot(full_page=True)); x=Image.open(f).convert('RGB'); print(n,x.size,'sideways' if g.evaluate('document.documentElement.scrollWidth>innerWidth') else 'fits',g.evaluate("[...document.querySelectorAll('h1,h2')].map(e=>e.textContent)")); im.append((n,x))
    g.context.close(); g=look.open_film(b,'/pass/alex/sam/jo/kit',(390,844),1,er); g.click('#play'); g.wait_for_timeout(300); A=g.evaluate('__f.ACTS.map(a=>[a.id,a.from,a.to])'); look.jump(g,A[3][1]+1.2); g.wait_for_timeout(1500); four=Image.open(io.BytesIO(g.screenshot())).convert('RGB'); four.save('four.png')
    wide=b.new_context(viewport={'width':1280,'height':900}).new_page(); wide.goto(B+'/icebreakers/'); wide.wait_for_timeout(900); w=Image.open(io.BytesIO(wide.screenshot(full_page=True))).convert('RGB'); print('wide',w.size)
    for n,u in [('rack','/og/cards/rack.png?x=2'),('all','/og/icebreakers/all.png?x=2')]:
        r=b.new_context().request if False else None
    b.close()
print('errors',er[:3])
# icebreakers from the phone, cut in strips; the four-name song; the wide page
ice=im[0][1]; strips=[ice.crop((0,y,390,min(ice.height,y+1500))) for y in range(0,ice.height,1500)]; S=Image.new('RGB',(len(strips)*396+400+700,1520),'#222'); X=0
for s in strips: S.paste(s,(X,0)); X+=396
S.paste(four,(X,0)); X+=400; k=690/w.width; ww=w.resize((690,int(w.height*k)),Image.LANCZOS); S.paste(ww.crop((0,0,690,1520)),(X,0)); S=S.crop((0,0,X+695,1520)); S.save('shelves.jpg',quality=84); print(S.size)
rk=im[1][1]; strips=[rk.crop((0,y,390,min(rk.height,y+1500))) for y in (0,1500,3000)]+[rk.crop((0,rk.height-1300,390,rk.height))]; R=Image.new('RGB',(len(strips)*396,1500),'#222')
for i,s in enumerate(strips): R.paste(s,(i*396,0))
R.save('rackstrip.jpg',quality=82)
