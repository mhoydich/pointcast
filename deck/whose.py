import io
from playwright.sync_api import sync_playwright
from PIL import Image
import look
B='http://127.0.0.1:8799'; er=[]
with sync_playwright() as p:
    b=look.browser(p); c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)[:200])); g.goto(B+'/clips/'); g.wait_for_timeout(1500); im=[]
    def snap(): im.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'))
    shown=lambda:g.evaluate("[...document.querySelectorAll('.reel li:not([hidden])')].map(l=>l.querySelector('.clip').getAttribute('aria-label').slice(6))")
    snap(); s=shown(); print(len(s),s[:7]); g.tap('.whose button[data-name=grandpa]'); g.wait_for_timeout(300); s=shown(); print(len(s),s[:7]); g.evaluate("document.getElementById('k-name').scrollIntoView()"); g.wait_for_timeout(900); snap()
    for w in ['mom','happy birthday d','everyone','bro']: g.fill('#q',w); g.wait_for_timeout(200); s=shown(); print(w,'|',g.evaluate("document.getElementById('told').textContent"),s[:8])
    g.fill('#q',''); g.wait_for_timeout(200); print('cleared',len(shown())); r=g.request
    for u in ('/clips/happy-birthday-mom','/og/clips/happy-birthday-mom.png'): x=c.request.get(B+u); print(u,x.status,x.headers.get('content-type'))
    open('named.png','wb').write(c.request.get(B+'/og/clips/get-well-soon-grandma.png').body()); one=c.new_page(); one.goto(B+'/clips/happy-birthday-mom'); one.wait_for_timeout(900); im.append(Image.open(io.BytesIO(one.screenshot())).convert('RGB')); w=b.new_context(viewport={'width':1280,'height':860}).new_page(); w.goto(B+'/clips/'); w.wait_for_timeout(1500); wide=Image.open(io.BytesIO(w.screenshot())).convert('RGB'); b.close()
print('errors',er[:3]); S=Image.new('RGB',(len(im)*330+1050,712),'#222')
for i,x in enumerate(im): S.paste(x.resize((325,703),Image.LANCZOS),(i*330,0))
S.paste(wide.resize((640,430),Image.LANCZOS),(len(im)*330,0)); S.paste(Image.open('named.png').convert('RGB').resize((500,262),Image.LANCZOS),(len(im)*330,440)); S.save('whose.jpg',quality=88)
