import io
from playwright.sync_api import sync_playwright
from PIL import Image
import look
im=[]; E8='/pass/alex/sam/juniper/mom_%26_dad/jo/bartholomew/taylor/robin'
with sync_playwright() as p:
    b=look.browser(p)
    for path,size in [(E8,(390,844)),(E8,(320,568)),(E8,(1280,800)),(E8,(844,390)),('/pass/',(390,844))]:
        e=[]; g=look.open_film(b,path,size,1,e)
        if path=='/pass/': g.type('#first','alex'); g.click('#make button[type=submit]'); g.wait_for_timeout(900)
        else: g.click('#play'); g.wait_for_timeout(400)
        look.jump(g,g.evaluate("__f.CARD")-.2); g.wait_for_timeout(2300); im.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'))
        print(size,g.evaluate("(()=>{const a=document.getElementById('anew'),r=a.getBoundingClientRect();return {again:document.getElementById('again').textContent,anew:a.hidden?null:[r.top|0,r.bottom|0],H:innerHeight,sent:document.getElementById('sent').textContent}})()"),e[:2])
        if path==E8 and size[0]==390: g.click('#anew'); g.wait_for_timeout(900); print('  start another ->',g.url)
    b.close()
H=560; T=[i.resize((int(i.width*H/i.height),H),Image.LANCZOS) for i in im]; S=Image.new('RGB',(sum(i.width+6 for i in T),H),'#222'); x=0
for i in T: S.paste(i,(x,0)); x+=i.width+6
S=S.resize((min(2000,S.width),int(H*min(2000,S.width)/S.width)),Image.LANCZOS); S.save('passend.jpg',quality=88); print(S.size)
