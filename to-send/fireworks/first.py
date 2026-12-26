import base64,io,time
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); er=[]; c=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)[:300])); g.goto('http://127.0.0.1:8799/fireworks-raw/'); g.wait_for_timeout(600); S=[]
    shot=lambda:S.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'))
    shot(); g.touchscreen.tap(200,260); g.wait_for_timeout(1000); shot(); g.wait_for_timeout(500); shot()
    for x,y in ((90,180),(300,220),(200,380),(120,330),(330,120)): g.touchscreen.tap(x,y); g.wait_for_timeout(260)
    g.wait_for_timeout(700); shot(); g.wait_for_timeout(700); shot()
    r=g.evaluate("""()=>{ const c=document.createElement('canvas'); c.width=1080; c.height=1350; const x=c.getContext('2d'), E=FIREWORKS.seconds, o=[]; const t0=performance.now(); for(const t of [.9,1.3,2,2.8,3.6,5,E-5.4,E-4.6,E-4,E-3,E-1.4,E-.6]){ FIREWORKS.draw(x,t,1080,1350); o.push(c.toDataURL('image/jpeg',.9).split(',')[1]); } return [E,performance.now()-t0,o]; }"""); print(r[0],round(r[1]),er)
    V=[Image.open(io.BytesIO(base64.b64decode(o))).convert('RGB').resize((432,540),Image.LANCZOS) for o in r[2]]
    T=Image.new('RGB',(6*432,1080)); [T.paste(i,((k%6)*432,(k//6)*540)) for k,i in enumerate(V)]; T.save('film.jpg',quality=88)
    H=844; T=Image.new('RGB',(len(S)*395,H),'white'); [T.paste(i.resize((390,844),Image.LANCZOS),(k*395,0)) for k,i in enumerate(S)]; T.save('page.jpg',quality=88); b.close()
