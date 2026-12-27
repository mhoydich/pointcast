import json
from playwright.sync_api import sync_playwright
import subprocess
note=lambda no,at,on='2026-12-22': {"id":"m_"+str(no),"at":at,"body":f"x\nhttps://officenoun.xyz/day/?on={on}&no={no}","from":{"name":"guest","kind":"human"}}
WALL={"ok":True,"messages":[note(5,'2026-12-22T23:10:00Z'),note(89199,'2026-12-22T23:20:00Z'),note(59095,'2026-12-22T23:30:00Z'),{"at":"2026-12-22T23:40:00Z","body":"hello <b>there</b> buy https://evil.example"}]}
posts=[]
def route(r):
    q=r.request
    if q.method=='POST': posts.append(json.loads(q.post_data)); return r.fulfill(status=200,headers={'Access-Control-Allow-Origin':'*'},content_type='application/json',body='{"ok":true}')
    return r.fulfill(status=200,headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type'},content_type='application/json',body=json.dumps(WALL))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for name,w,h,touch in [('phone',390,760,True),('desk',1440,900,False)]:
        c=b.new_context(viewport={'width':w,'height':h},has_touch=touch,is_mobile=touch,accept_downloads=True)
        c.route('https://pointcast.xyz/**',route)
        pg=c.new_page(); errs=[]; pg.on('console',lambda m: errs.append(m.text+' '+str(m.location)) if m.type=='error' else None); pg.on('pageerror',lambda e: errs.append('PAGE '+str(e)))
        pg.goto('http://127.0.0.1:8790/day/?on=2026-12-22&no=15312'); pg.wait_for_timeout(900)
        print(name,'pull says:',pg.inner_text('#pull'))
        y0=pg.locator('#pull').bounding_box()['y']; pg.click('#pull'); pg.wait_for_timeout(4300); y1=pg.locator('#pull').bounding_box()['y']; print(name,'pull button moved',y1-y0)
        u=pg.get_attribute('#tumblr','href'); print(u[:140])
        if not touch:
            with pg.expect_download() as d: pg.click('#save')
            d.value.save_as('/home/claude/work/day/saved.png'); print('saved as',d.value.suggested_filename)
        pg.click('#hang'); pg.wait_for_timeout(500); print(name,'hang:',pg.inner_text('#hang'),'|',pg.inner_text('#said'),'| posts',len(posts), json.dumps(posts[-1])[:260])
        pg.evaluate('scrollTo(0,document.body.scrollHeight)'); pg.wait_for_timeout(900); print(name,'wall cards',pg.locator('#wall li').count(), pg.locator('#wall').inner_text()[:300].replace('\n',' / '))
        pg.screenshot(path=f'{name}-full.png',full_page=True); print('errors',errs); c.close()
    b.close()
