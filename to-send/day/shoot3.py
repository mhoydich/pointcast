import json
from playwright.sync_api import sync_playwright
def ok(r):
    q=r.request
    if q.method=='POST': return r.fulfill(status=429,headers={'Access-Control-Allow-Origin':'*'},content_type='application/json',body='{"ok":false,"error":"rate_limited"}')
    return r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    c=b.new_context(viewport={'width':1280,'height':800}); c.route('https://pointcast.xyz/**',ok); pg=c.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
    pg.goto('http://127.0.0.1:8790/day/'); pg.wait_for_timeout(1900)
    n0=pg.inner_text('#no'); bx=pg.locator('#lever').bounding_box(); x=bx['x']+35; y=bx['y']+bx['height']*.13
    pg.mouse.move(x,y); pg.mouse.down(); pg.mouse.move(x,y+60,steps=4); pg.mouse.up(); pg.wait_for_timeout(900); print('small drag pulls?',pg.inner_text('#no')!=n0)
    pg.mouse.move(x,y); pg.mouse.down(); pg.mouse.move(x,y+220,steps=8); pg.screenshot(path='lever.png'); pg.mouse.up(); pg.wait_for_timeout(250); print('spinning after full drag',pg.evaluate("document.getElementById('sheet').classList.contains('spinning')")); pg.wait_for_timeout(3600); print('now',pg.inner_text('#no'),pg.url[-22:])
    pg.focus('#lever'); pg.keyboard.press('Enter'); pg.wait_for_timeout(4200); print('keyboard',pg.inner_text('#no'))
    pg.keyboard.press('Tab'); print('tab goes to',pg.evaluate('document.activeElement.id'))
    pg.click('#hang'); pg.wait_for_timeout(400); print('busy wall:',pg.inner_text('#said'),'|',pg.inner_text('#hang'))
    pg.click('#sound'); print('sound',pg.inner_text('#sound'),pg.get_attribute('#sound','aria-pressed')); pg.click('#pull'); pg.wait_for_timeout(4200)
    pg.evaluate('scrollTo(0,document.body.scrollHeight)'); pg.wait_for_timeout(700); print('wall says:',pg.inner_text('#wallsay'),'cards',pg.locator('#wall li').count()); print('errors',errs); c.close()
    c=b.new_context(viewport={'width':390,'height':760},reduced_motion='reduce'); c.route('https://pointcast.xyz/**',ok); pg=c.new_page(); pg.goto('http://127.0.0.1:8790/day/?on=2026-12-22&no=abc'); pg.wait_for_timeout(500); a=pg.inner_text('#no'); pg.click('#pull'); pg.wait_for_timeout(80); print('calm: instant',a,'->',pg.inner_text('#no'),'| gif held still',pg.get_attribute('#gif','src')[:18],pg.is_visible('#playgif')); c.close()
    for day in ('2026-12-23','2026-12-26','2027-01-01'):
        c=b.new_context(viewport={'width':360,'height':700},device_scale_factor=2,is_mobile=True,has_touch=True); c.route('https://pointcast.xyz/**',ok); pg=c.new_page(); pg.goto(f'http://127.0.0.1:8790/day/?on={day}&no=59095'); pg.wait_for_timeout(700); pg.screenshot(path=f'd-{day}.png'); print(day,'overflow',pg.evaluate('document.documentElement.scrollWidth-innerWidth'),'band fits',pg.evaluate("(()=>{const s=document.querySelector('.band .tile span').getBoundingClientRect(),b=document.querySelector('.band').getBoundingClientRect();return [Math.round(s.height),Math.round(b.height)]})()")); c.close()
    c=b.new_context(viewport={'width':1440,'height':900}); c.route('https://pointcast.xyz/**',ok); pg=c.new_page(); pg.goto('http://127.0.0.1:8790/day/?on=2026-12-22&no=41748'); pg.wait_for_timeout(800); pg.locator('.win').screenshot(path='win.png'); c.close(); b.close()
