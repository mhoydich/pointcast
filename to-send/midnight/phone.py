from playwright.sync_api import sync_playwright
import io
from PIL import Image
with sync_playwright() as p:
    d=p.devices['iPhone 15']; b=p.webkit.launch(); er=[]
    c=b.new_context(**d,timezone_id='America/Los_Angeles'); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)[:300])); g.goto('http://127.0.0.1:8799/newyear/'); g.wait_for_timeout(700)
    # a keyboard takes the bottom of the screen
    g.locator('#who').tap(); g.locator('#who').fill('mom'); g.locator('#where').tap(); g.evaluate("()=>{ const v=visualViewport; Object.defineProperty(v,'height',{get:()=>innerHeight-336,configurable:true}); }"); g.keyboard.type('new'); g.wait_for_timeout(200)
    print('typing new ->',g.locator('#options div').all_inner_texts()); print(g.evaluate("()=>{ const o=document.querySelector('#options').getBoundingClientRect(); return {top:Math.round(o.top),bottom:Math.round(o.bottom),keyboardAt:innerHeight-336} }")); a=Image.open(io.BytesIO(g.screenshot())).convert('RGB')
    g.locator('#options div').first.tap(); g.wait_for_timeout(200); print(g.locator('#sentence').inner_text()); g.locator('#add').tap(); g.wait_for_timeout(200)
    with g.expect_response('**/api/midnight-ics*') as r: g.locator('#remind').tap()
    print('remind',r.value.status,r.value.headers.get('content-type'),r.value.url.split('8799')[1]); print('errors',er); a.resize((393,int(393*a.height/a.width))).save('kb.jpg'); b.close()
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); c=b.new_context(viewport={'width':390,'height':844},timezone_id='America/Los_Angeles'); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)[:300])); g.goto('http://127.0.0.1:8799/newyear/?now=2026-12-31T20:59:50-08:00'); g.wait_for_timeout(400); g.locator('#who').fill('sam'); g.locator('#where').fill('nyc'); g.wait_for_timeout(100); g.locator('#options div').first.click(); g.locator('#add').click(); g.wait_for_timeout(300); print(g.locator('#sentence').inner_text(),'| lit',g.locator('.row.lit').count())
    cdp=c.new_cdp_session(g); cdp.send('Emulation.setTimezoneOverride',{'timezoneId':'America/New_York'}); g.evaluate("()=>dispatchEvent(new Event('focus'))"); g.wait_for_timeout(300); print('landed in new york:',g.locator('#sentence').inner_text(),[t.replace('\n',' ') for t in g.locator('.row').all_inner_texts()],er); b.close()
