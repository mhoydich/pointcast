"""the live pages, with real taps, in Chrome and WebKit"""
import os,sys,io,json,time
from playwright.sync_api import sync_playwright
eng=sys.argv[1]; B='https://pointcast.xyz'; px=os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
with sync_playwright() as p:
    kw=dict(proxy={'server':px}) if px else {}
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio'],**kw) if eng=='chrome' else p.webkit.launch(**kw)
    c=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True); er=[]
    if eng=='chrome': c.grant_permissions(['clipboard-read','clipboard-write'],origin=B)
    c.add_init_script("navigator.clipboard&&(navigator.clipboard.writeText=t=>{window.__copied=t;return Promise.resolve()})")
    def new(u):
        g=c.new_page(); g.on('pageerror',lambda e:er.append(u[-40:]+' '+str(e)[:200])); g.on('requestfailed',lambda r:'pointcast.xyz' in r.url and er.append('failed '+r.url[-60:]+' '+str(r.failure)[:60])); g.goto(u,timeout=40000); g.wait_for_timeout(900); return g
    g=new(B+'/hi/'); print('hi',g.locator('main a img').count(),'pictures, missing',g.evaluate("()=>[...document.images].filter(i=>i.loading!='lazy'&&!i.naturalWidth).length"),g.locator('h2').all_inner_texts()); hrefs=g.evaluate("()=>[...document.querySelectorAll('main li a')].map(a=>a.getAttribute('href'))"); g.close()
    g=new(B+'/fireworks/')
    for fx,fy in ((.5,.3),(.2,.25),(.8,.22)): g.touchscreen.tap(390*fx,844*fy); g.wait_for_timeout(350)
    print('fireworks',g.locator('#count').inner_text()); g.locator('#send').tap(); g.locator('#who').fill('juniper'); g.locator('#line').fill('hello you'); g.locator('#share').tap(); g.wait_for_timeout(500); l=g.evaluate('window.__copied'); print('  ',g.locator('#note').inner_text(),len(l or '')); g.close()
    h=new(l); print('   there:',h.locator('#title').inner_text()); h.touchscreen.tap(195,560); h.wait_for_timeout(1200); print('  ',h.evaluate('state')); h.close()
    for name,cap in (('sparkler','#startHere'),('fortune','#startHere'),('clink','#startHere')):
        g=new(f'{B}/{name}/'); up=g.evaluate("()=>!document.getElementById('startHere').hidden"); g.locator('#startHere').tap(); g.wait_for_timeout(900); print(name,'gate',up,'->',g.evaluate("()=>document.getElementById('startHere').hidden"),g.locator('#startHere span').inner_text() if not g.evaluate("()=>document.getElementById('startHere').hidden") else ''); g.close()
    g=new(B+'/newyear/'); print('newyear',g.locator('h1').first.inner_text(),'|',g.evaluate("()=>document.body.innerText.length")); g.close()
    print('errors',er); b.close()
