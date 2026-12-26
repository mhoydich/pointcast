import io,sys,time
from playwright.sync_api import sync_playwright
from PIL import Image
eng,start,card=sys.argv[1:4]
import look
with sync_playwright() as p:
    b=look.browser(p,eng); kw=dict(p.devices['iPhone 15']) if eng=='safari' else dict(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,device_scale_factor=2); kw.pop('default_browser_type',None)
    c=b.new_context(**kw); g=c.new_page(); er=[]; out=set(); g.on('pageerror',lambda e:er.append(str(e)[:200])); g.on('crash',lambda *_:er.append('CRASH')); g.on('console',lambda m:er.append(m.text[:160]) if m.type=='error' else None); g.on('request',lambda r: out.add(r.url.split('/')[2]) if r.url.startswith('http') else None); shots=[]
    snap=lambda:shots.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((390,int(390*g.viewport_size['height']/g.viewport_size['width'])),Image.LANCZOS))
    g.goto('https://pointcast.xyz'+start); g.wait_for_timeout(2500); snap()
    if card!='-': g.locator(f'a[data-id={card}]').tap(); g.wait_for_timeout(3000)
    snap(); g.locator('#play').tap(); t=time.time()
    for s in (9,24,38,52,75):
        while time.time()-t<s and g.evaluate("document.body.dataset.mode")!='after': g.wait_for_timeout(400)
        snap()
        if g.evaluate("document.body.dataset.mode")=='after': break
    g.wait_for_timeout(1500); snap(); print(eng,g.url,round(time.time()-t),'s',g.evaluate("document.getElementById('said-it').textContent"),'|',g.evaluate("document.getElementById('tune').textContent"),'errors',er[:4],'hosts',out)
    if card!='-': g.locator('#another').tap(); g.wait_for_timeout(1800); print('back at',g.url)
    b.close()
H=max(i.height for i in shots); S=Image.new('RGB',(len(shots)*395,H),'#222'); [S.paste(i,(k*395,0)) for k,i in enumerate(shots)]; S=S.resize((S.width*2//3,S.height*2//3),Image.LANCZOS); S.save(f'live-{eng}.jpg',quality=85); print(S.size)
