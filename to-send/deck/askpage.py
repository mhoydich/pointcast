import io,sys
from playwright.sync_api import sync_playwright
from PIL import Image
import look
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'
with sync_playwright() as p:
    b=look.browser(p,eng); er=[]; ims=[]
    for w,h,q in ((390,844,'?for=sam&from=alex'),(320,568,'?from=alex'),(1280,860,'?from=alex')):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=w<500); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)[:200])); g.goto('http://127.0.0.1:8799/icebreakers/'+q); g.wait_for_timeout(700)
        snap=lambda:ims.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB')); snap(); print(w,'wide',g.evaluate('document.documentElement.scrollWidth'),'|',g.evaluate("[document.getElementById('text').href,document.getElementById('post').href,document.querySelector('#big .when').textContent].join(' | ')"))
        if w!=320:
            for i in range(2): g.locator('#next').click(); g.wait_for_timeout(700)
            snap(); print('  then',g.evaluate("[document.getElementById('watch').getAttribute('href'),document.querySelector('#big .when').textContent].join(' | ')"))
        if w==390:
            g.locator('ul a[data-id=mugs]').scroll_into_view_if_needed(); g.wait_for_timeout(300); snap(); g.locator('ul a[data-id=mugs]').click(); g.wait_for_timeout(1300); snap(); print('  tapped mugs:',g.evaluate("document.querySelector('#big .when').textContent"),g.evaluate('scrollY'))
        c.close()
    print('errors',er[:4]); b.close()
S=Image.new('RGB',(1800,1240),'#444'); x=0
for i,(k) in zip(ims[:5],(.62,.62,.62,.62,.62)): j=i.resize((int(i.width*k),int(i.height*k)),Image.LANCZOS); S.paste(j,(x,0)); x+=j.width+8
x=0
for i in ims[5:]: j=i.resize((int(i.width*.62),int(i.height*.62)),Image.LANCZOS); S.paste(j,(x,545)); x+=j.width+8
S.crop((0,0,1610,1085)).save('askpage.jpg',quality=86)
