import time,io
from playwright.sync_api import sync_playwright
from PIL import Image
B='http://127.0.0.1:8799'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); c=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True); g=c.new_page(); er=[]; bad=[]; g.on('pageerror',lambda e:er.append(str(e)[:200])); g.on('request',lambda r:not r.url.startswith((B,'data:','blob:')) and bad.append(r.url[:90])); g.add_init_script("window.__shared=[];navigator.share=async d=>{window.__shared.push(d)}")
    ims=[]; snap=lambda:ims.append(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=88))).convert('RGB'))
    g.goto(B+'/for/'); time.sleep(1); snap(); g.tap('#who'); g.keyboard.type('Mom',delay=60); time.sleep(1); one=g.evaluate("noun2.hidden"); g.keyboard.type(' & Dad',delay=60); time.sleep(1.8); print('friend hidden with one name:',one,'| shown with two:',not g.evaluate("noun2.hidden"),'| box size',g.evaluate("getComputedStyle(who).fontSize")); snap()
    g.check('input[value=birthday]'); time.sleep(.6); snap(); g.check('input[value=christmas]'); g.fill('#from','alex'); g.tap('#send'); time.sleep(.3); print('link:',g.evaluate('__shared[0].url'))
    g.fill('#who','grandma and grandpa'); time.sleep(.5); print('long pair box size',g.evaluate("getComputedStyle(who).fontSize"),'fits:',g.evaluate("who.scrollWidth<=who.clientWidth+1")); snap(); g.fill('#who','jo'); time.sleep(1.6); print('back to one, friend gone:',g.evaluate("noun2.hidden")); snap()
    g.goto(B+'/for/mom_%26_dad?say=christmas&from=alex'); time.sleep(1.2); snap(); g.tap('#play'); time.sleep(20); g.touchscreen.tap(200,420); time.sleep(.2); snap(); time.sleep(36); snap(); print('end:',g.inner_text('.after .small'),g.inner_text('.after .from'),'| said:',g.text_content('#said-it')); g.tap('#another'); time.sleep(1.6); print('make one:',g.url,'| friend gone:',g.evaluate("noun2.hidden")); print('errors',er,'| other sites',bad[:3]); b.close()
tw=230; th=round(ims[0].height*tw/ims[0].width); s=Image.new('RGB',(len(ims)*(tw+6),th)); [s.paste(x.resize((tw,th),Image.LANCZOS),(i*(tw+6),0)) for i,x in enumerate(ims)]; s.save('duetjourney.png'); print(s.size)
