import time,io
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.webkit.launch(); g=b.new_context(**p.devices['iPhone 15']).new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:200])); g.on('crash',lambda *_:er.append('CRASH')); ims=[]
    g.goto('file:///home/claude/work/live/test-make.html'); time.sleep(1); g.tap('#who'); g.keyboard.type('grandma and grandpa',delay=60); g.check('input[value=thanks]'); time.sleep(1.6); ims.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB')); g.tap('text=watch it'); t0=time.time()
    for t in (9.5,17,24,31,40,51,58):
        while time.time()-t0<t: time.sleep(.05)
        ims.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'))
    print('safari engine | mode',g.get_attribute('body','data-mode'),'| lit',g.evaluate("document.querySelectorAll('.spell:last-child .on:not(.quiet)').length"),'| errors',er); b.close()
tw=250; th=round(ims[0].height*tw/ims[0].width); s=Image.new('RGB',(8*(tw+6),th)); [s.paste(x.resize((tw,th),Image.LANCZOS),(i*(tw+6),0)) for i,x in enumerate(ims)]; s.save('safari2.png'); print(s.size)
