import base64,io,sys
from playwright.sync_api import sync_playwright
from PIL import Image
U=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8799/coupon-raw/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); er=[]; c=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)[:300])); g.goto(U); g.wait_for_timeout(900); S=[]
    shot=lambda:S.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'))
    shot(); r=g.locator('#hit').bounding_box(); x,y=r['x']+r['width']*.8,r['y']+r['height']*.15; g.mouse.move(x,y); g.mouse.down()
    for i in range(9): g.mouse.move(x-i*3,y+i*7); g.wait_for_timeout(30)
    g.wait_for_timeout(100); shot()
    for i in range(9,24): g.mouse.move(x-i*3,y+i*7); g.wait_for_timeout(25)
    g.mouse.up(); g.wait_for_timeout(700); shot(); print([x.inner_text() for x in g.locator('#actions button').all()])
    g.locator('#make').click(); g.wait_for_timeout(300); shot()
    r=g.evaluate("""()=>{ const c=document.createElement('canvas'); c.width=1080; c.height=1350; const x=c.getContext('2d'), o=[]; for(const t of [.5,2,2.7,5]){ COUPON.draw(x,t,1080,1350); o.push(c.toDataURL('image/jpeg',.92).split(',')[1]); } return o; }"""); print(er)
    V=[Image.open(io.BytesIO(base64.b64decode(o))).convert('RGB') for o in r]; T=Image.new('RGB',(4*540,675)); [T.paste(i.resize((540,675),Image.LANCZOS),(k*540,0)) for k,i in enumerate(V)]; T.save('film.jpg',quality=88); V[3].save('whole.png')
    T=Image.new('RGB',(len(S)*395,844),'white'); [T.paste(i.resize((390,844),Image.LANCZOS),(k*395,0)) for k,i in enumerate(S)]; T.save('page.jpg',quality=88); b.close()
