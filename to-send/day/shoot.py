import json,sys,asyncio
from playwright.sync_api import sync_playwright
WALL={"ok":True,"messages":[]}
posts=[]
def route(r):
    q=r.request
    if q.method=='POST': posts.append(json.loads(q.post_data)); return r.fulfill(status=200,headers={'Access-Control-Allow-Origin':'*'},content_type='application/json',body='{"ok":true}')
    return r.fulfill(status=200,headers={'Access-Control-Allow-Origin':'*'},content_type='application/json',body=json.dumps(WALL))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for name,w,h,touch in [('phone',390,760,True),('desk',1440,900,False)]:
        c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2 if touch else 1,has_touch=touch,is_mobile=touch)
        c.add_init_script("window.__n=[41748,1];const g=crypto.getRandomValues.bind(crypto);crypto.getRandomValues=(a)=>{if(a instanceof Uint32Array&&a.length===1&&window.__n.length){a[0]=window.__n.shift()-1;return a}return g(a)}")
        c.route('https://pointcast.xyz/**',route)
        pg=c.new_page(); errs=[]; pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None); pg.on('pageerror',lambda e: errs.append('PAGE '+str(e)))
        pg.goto('http://127.0.0.1:8790/day/'); pg.wait_for_timeout(700); pg.screenshot(path=f'{name}-1.png')
        pg.click('#pull'); pg.wait_for_timeout(620); pg.screenshot(path=f'{name}-2.png'); pg.wait_for_timeout(1150); pg.screenshot(path=f'{name}-3.png')
        pg.wait_for_timeout(1900); pg.screenshot(path=f'{name}-4.png'); print(name,'url',pg.url, '| said:',pg.inner_text('#said'),'| sr:',pg.inner_text('#sr'))
        pg.click('#lever',position={'x':20,'y':30}); pg.wait_for_timeout(4200); pg.screenshot(path=f'{name}-5.png'); print(name,'said:',pg.inner_text('#said'))
        print(name,'overflow',pg.evaluate('document.documentElement.scrollWidth-innerWidth'),'errors',errs)
        c.close()
    b.close()
