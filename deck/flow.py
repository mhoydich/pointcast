import sys,io,json
from playwright.sync_api import sync_playwright
from PIL import Image
import look
eng=sys.argv[1]
with sync_playwright() as p:
    b=look.browser(p,eng); kw=dict(p.devices['iPhone 15']) if eng=='safari' else dict(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,device_scale_factor=2); kw.pop('default_browser_type',None)
    c=b.new_context(**kw); g=c.new_page(); er=[]; out=[]; g.on('pageerror',lambda e:er.append(str(e)[:300])); g.on('console',lambda m:er.append('console '+m.text[:200]) if m.type=='error' else None); g.on('request',lambda r: out.append(r.url[:90]) if '127.0.0.1' not in r.url and not r.url.startswith(('data:','blob:')) else None)
    body=look.hook(); g.route('**/weightless/film.js*',lambda r:r.fulfill(body=body,content_type='text/javascript'))
    say=lambda k:g.evaluate(k); shot=lambda n:Image.open(io.BytesIO(g.screenshot())).convert('RGB').save(f'flow-{eng}-{n}.png')
    g.goto('http://127.0.0.1:8799/cards/'); g.wait_for_timeout(700); assert say("document.getElementById('bar').hidden")
    g.locator('fieldset label',has_text='for a brother').tap(); g.wait_for_timeout(300); print('count',say("document.getElementById('count').textContent")); g.locator('#send').tap(); g.wait_for_timeout(500); print('no name:',say("document.getElementById('count').textContent"),'| focus',say("document.activeElement.id"))
    g.locator('#name').fill('Sam'); g.locator('#from').fill('alex'); g.wait_for_timeout(200); print('count',say("document.getElementById('count').textContent"),'|',say("document.getElementById('look').getAttribute('href')"))
    g.locator('a[data-id=cat]').tap(); g.locator('a[data-id=parking]').tap(); g.wait_for_timeout(300); print('changed',say("document.getElementById('count').textContent"),'|',say("document.getElementById('look').getAttribute('href')"),'| checked',say("document.querySelectorAll('input[name=set]:checked').length")); shot('rack')
    g.locator('a[data-id=cat]').tap(); g.locator('a[data-id=parking]').tap(); g.wait_for_timeout(200); print('back',say("document.querySelector('input[name=set]:checked')?.value"))
    g.locator('#look').tap(); g.wait_for_timeout(1200); print('box at',g.url,say("document.querySelectorAll('.card').length")); shot('box')
    card=g.locator('a[data-id=slice]'); card.scroll_into_view_if_needed(); g.wait_for_timeout(200); card.tap(); g.wait_for_timeout(330); shot('swing'); g.wait_for_timeout(1600); print('film at',g.url)
    shot('open'); g.locator('#play').tap(); g.wait_for_timeout(900); A=say("({z:__f.ACTS.at(-1).to,C:__f.CARD,s:__f.audio.ctx&&__f.audio.ctx.state,t:__f.t()})"); print('playing',A); look.jump(g,A['z']-.5); g.wait_for_timeout(2500); shot('song'); look.jump(g,A['C']+.2); g.wait_for_timeout(1500); print('mode',say("document.body.dataset.mode"),say("document.getElementById('said-it').textContent"),'|',say("document.getElementById('another').textContent")); shot('end')
    g.locator('#another').tap(); g.wait_for_timeout(1500); print('back at',g.url); g.locator('a[data-id=slice]').scroll_into_view_if_needed(); g.wait_for_timeout(400); shot('visited')
    print('errors',er[:6],'other sites',out[:4]); b.close()
