import io
from playwright.sync_api import sync_playwright
from PIL import Image
import look
im=[]
with sync_playwright() as p:
    b=look.browser(p)
    for path,add in [('/pass/','alex'),('/pass/alex','sam'),('/pass/alex/sam/juniper','kit'),('/pass/alex/sam/juniper/mom_%26_dad/jo/bartholomew/taylor','robin')]:
        e=[]; g=look.open_film(b,path,(390,760),1,e); f='#first' if path=='/pass/' else '#mine'
        if f=='#mine': g.click('#play'); g.wait_for_timeout(300); look.jump(g,g.evaluate("__f.CARD")-.2); g.wait_for_timeout(1800)
        g.click(f); g.set_viewport_size({'width':390,'height':430}); g.wait_for_timeout(500); g.keyboard.type(add,delay=60); g.wait_for_timeout(900); im.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'))
        print(path[:26],g.evaluate("""(f)=>{const r=s=>{const q=document.querySelector(s).getBoundingClientRect();return [q.top|0,q.bottom|0]};return {H:innerHeight,field:r(f),go:r(f==='#first'?'#make button':'#on'),value:document.querySelector(f).value,focus:document.activeElement.id}}""",f),e[:2])
    b.close()
S=Image.new('RGB',(sum(i.width+6 for i in im),430),'#222'); x=0
for i in im: S.paste(i,(x,0)); x+=i.width+6
S.save('keyb.jpg',quality=88); print(S.size)
