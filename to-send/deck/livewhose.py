import io
from playwright.sync_api import sync_playwright
from PIL import Image
import look
B='https://pointcast.xyz'; im=[]
with sync_playwright() as p:
    for eng in ('safari','chrome'):
        er=[]; hosts=set(); b=look.browser(p,eng); c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)[:200])); g.on('request',lambda r:hosts.add(r.url.split('/')[2]) if r.url.startswith('http') else None)
        g.goto(B+'/clips/'); g.wait_for_timeout(2500); g.tap('.whose button[data-name=everybody]'); g.wait_for_timeout(400); a=g.locator('.reel li:not([hidden]) .clip').first; a.scroll_into_view_if_needed(); a.tap(); g.wait_for_timeout(16500); v=g.evaluate("(()=>{const v=document.querySelector('.clip video'); return v?[+v.currentTime.toFixed(1),+v.duration.toFixed(1),v.paused]:null})()"); im.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB')); print(eng,'everybody:',v,er[:3],hosts)
        g.fill('#q',''); g.tap('#q'); g.keyboard.type('grandma',delay=40); g.wait_for_timeout(600); print('  grandma:',g.evaluate("document.getElementById('told').textContent")); im.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB')); g.goto(B+'/icebreakers/tacos'); g.wait_for_timeout(800); print('  tacos plays in a message:',g.evaluate("document.querySelector('meta[property=\"og:video\"]')?.content")); b.close()
S=Image.new('RGB',(len(im)*330,712),'#222')
for i,x in enumerate(im): S.paste(x.resize((325,703),Image.LANCZOS),(i*330,0))
S.save('livewhose.jpg',quality=88)
