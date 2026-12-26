import sys,math,time,io
from playwright.sync_api import sync_playwright
from PIL import Image
eng=sys.argv[1]; W,H=390,844; U='http://127.0.0.1:8799/sparkler/'
def heart(n=70): # a heart, then a little tail
    return [(195+118*(16*math.sin(a)**3)/17, 330-118*(13*math.cos(a)-5*math.cos(2*a)-2*math.cos(3*a)-math.cos(4*a))/17) for a in [math.pi*2*i/n for i in range(n+1)]]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']) if eng=='chrome' else p.webkit.launch()
    c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=2,is_mobile=True,has_touch=True); 
    if eng=='chrome': c.grant_permissions(['clipboard-read','clipboard-write'],origin='http://127.0.0.1:8799')
    g=c.new_page(); er=[]; hosts=set(); g.on('pageerror',lambda e:er.append(str(e)[:300])); g.on('request',lambda r:hosts.add(r.url.split('/')[2]) if r.url.startswith('http') else None)
    g.goto(U); g.wait_for_timeout(500); S=[]; shot=lambda:S.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((292,633),Image.LANCZOS)); shot()
    pts=heart(); print('page scroll',g.evaluate('()=>[document.documentElement.scrollWidth,document.documentElement.scrollHeight,innerWidth,innerHeight]'))
    if eng=='chrome':
        cdp=c.new_cdp_session(g); T=lambda t,x=None,y=None:cdp.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[] if x is None else [{'x':x,'y':y}]}); T('touchStart',*pts[0])
        for i,q in enumerate(pts[1:]): T('touchMove',*q); g.wait_for_timeout(22 if 20<i<45 else 38); (shot() if i==38 else None)
        T('touchEnd')
    else:
        g.mouse.move(*pts[0]); g.mouse.down()
        for i,q in enumerate(pts[1:]): g.mouse.move(*q); g.wait_for_timeout(30); (shot() if i==38 else None)
        g.mouse.up()
    g.wait_for_timeout(250); shot(); g.wait_for_timeout(2200); shot()
    vis=lambda:g.evaluate("()=>[...document.querySelectorAll('button,input')].filter(e=>e.offsetParent!==null&&!e.disabled).map(e=>(e.textContent.trim()||e.getAttribute('aria-label'))+' '+Math.round(e.getBoundingClientRect().height))"); print('buttons',vis())
    g.locator('#send').tap(); g.wait_for_timeout(400); print('note:',g.locator('#note').inner_text()); link=g.evaluate("()=>navigator.clipboard.readText().catch(()=>document.querySelector('#copy').value)") if eng=='chrome' else (g.locator('#copy').input_value() if g.locator('#copy').is_visible() else ''); print('link',len(link),link[:80])
    if link:
        h=c.new_page(); h.on('pageerror',lambda e:er.append('there: '+str(e)[:300])); h.goto(link); h.wait_for_timeout(500); g2=g; g=h; shot(); print('there',vis()); h.locator('#prompt').tap(); h.wait_for_timeout(1500); shot(); h.wait_for_timeout(4200); shot(); print('after',vis()); g=g2
    g.goto(U); g.wait_for_timeout(300); g.locator('#type').tap(); g.locator('#word').fill('we made it'); g.wait_for_timeout(200); shot(); g.locator('form .gold').tap(); g.wait_for_timeout(2600); shot(); g.wait_for_timeout(7000); shot(); print('typed',vis(),g.evaluate('()=>SPARKLER.seconds'))
    print('errors',er,'hosts',hosts); n=len(S); im=Image.new('RGB',(n*298,633),'white'); [im.paste(s,(i*298,0)) for i,s in enumerate(S)]; im.save(f'try-{eng}.jpg',quality=90); b.close()
