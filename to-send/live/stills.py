import time,os
from playwright.sync_api import sync_playwright
from PIL import Image
D='/home/claude/pointcast/public/weightless/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for say in ('night','christmas','birthday','thanks','thinking'):
        g=b.new_context(viewport={'width':1200,'height':630}).new_page(); g.goto('file:///home/claude/work/live/test.html'); g.add_style_tag(content='main,#mute{display:none!important}'); g.evaluate("s=>{__film.set({name:'a & b',say:s});__film.posePair([[-9,.125,.5,470,.3,.06,-.03,.217],[99,.125,.5,470,.3,.06,-.03,.217]])}",say); time.sleep(3.2); g.screenshot(path='s.png'); Image.open('s.png').convert('RGB').save(D+f'card-{say}.jpg',quality=82,optimize=True,subsampling=0); print(say,os.path.getsize(D+f'card-{say}.jpg')); g.close()
    b.close()
