import io,sys
from playwright.sync_api import sync_playwright
from PIL import Image
import look
B='https://pointcast.xyz'; im=[]
with sync_playwright() as p:
    for eng in ('safari','chrome'):
        er=[]; hosts=set(); b=look.browser(p,eng); c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)[:200])); g.on('request',lambda r:hosts.add(r.url.split('/')[2]) if r.url.startswith('http') else None)
        g.goto(B+'/clips/'); g.wait_for_timeout(2500); n=g.evaluate("document.querySelectorAll('.reel li:not([hidden])').length"); g.tap('#q'); g.keyboard.type('dentist',delay=40); g.wait_for_timeout(500); t=g.evaluate("document.getElementById('told').textContent"); g.locator('.reel li:not([hidden]) .clip').first.tap(); g.wait_for_timeout(5000); v=g.evaluate("(()=>{const v=document.querySelector('.clip video'); return v?[+v.currentTime.toFixed(1),v.paused,v.readyState,v.videoWidth]:null})()"); im.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB')); print(eng,n,'shown |',t,'| video',v,'| errors',er[:3],hosts)
        g.goto(B+'/icebreakers/'); g.wait_for_timeout(2000); im.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB')); print('  today:',g.evaluate("[document.getElementById('today').textContent,document.querySelector('#big .when').textContent]"),er[:2]); b.close()
S=Image.new('RGB',(len(im)*330,712),'#222')
for i,x in enumerate(im): S.paste(x.resize((325,703),Image.LANCZOS),(i*330,0))
S.save('liveclips.jpg',quality=88)
