import io
from playwright.sync_api import sync_playwright
from PIL import Image
import look
B='http://127.0.0.1:8799'; er=[]
with sync_playwright() as p:
    b=look.browser(p); c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)[:200])); g.goto(B+'/clips/'); g.wait_for_timeout(1500); im=[]
    def snap(): im.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'))
    snap(); print('tall',g.evaluate('document.documentElement.scrollHeight'),'sideways',g.evaluate('document.documentElement.scrollWidth>innerWidth'),'tiles',g.evaluate("document.querySelectorAll('.reel li').length"))
    g.tap('.jump a[href="#k-holidays"]'); g.wait_for_timeout(1600); snap(); g.evaluate('scrollTo(0,0)'); g.wait_for_timeout(900)
    for w in ['dent','mom','tacos','xmas','happy b','zzz']:
        g.tap('#q'); g.fill('#q',''); g.keyboard.type(w,delay=30); g.wait_for_timeout(500); print(w,'|',g.evaluate("document.getElementById('told').textContent"),'|',g.evaluate("[...document.querySelectorAll('.reel li:not([hidden]) .clip')].map(a=>a.getAttribute('aria-label').slice(6)).slice(0,6)")); 
        if w in ('mom','zzz'): snap()
    g.fill('#q',''); g.keyboard.type(' '); g.wait_for_timeout(300); print('cleared:',g.evaluate("[document.getElementById('told').textContent,document.querySelectorAll('.reel li:not([hidden])').length]"))
    w=b.new_context(viewport={'width':1280,'height':860}).new_page(); w.goto(B+'/clips/'); w.wait_for_timeout(1500); wide=Image.open(io.BytesIO(w.screenshot())).convert('RGB'); one=c.new_page(); one.goto(B+'/clips/beach-today'); one.wait_for_timeout(1200); im.append(Image.open(io.BytesIO(one.screenshot())).convert('RGB')); b.close()
print('errors',er[:3]); S=Image.new('RGB',(len(im)*300+900,650),'#222')
for i,x in enumerate(im): S.paste(x.resize((295,638),Image.LANCZOS),(i*300,0))
S.paste(wide.resize((895,601),Image.LANCZOS),(len(im)*300,0)); S.save('clipsnew.jpg',quality=88)
