import time
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); g=b.new_context(viewport={'width':1200,'height':630},device_scale_factor=1).new_page(); g.goto('file:///home/claude/work/live/test.html'); g.add_style_tag(content='main,#mute{display:none!important}'); g.evaluate("__film.pose([[-9,.225,.5,690,.34,.06,-.03],[99,.225,.5,690,.34,.06,-.03]])"); time.sleep(4); g.screenshot(path='card.png'); b.close()
i=Image.open('card.png').convert('RGB'); i.save('/home/claude/pointcast/public/weightless/card.jpg',quality=84,optimize=True,progressive=False,subsampling=0); import os; print(i.size,os.path.getsize('/home/claude/pointcast/public/weightless/card.jpg'))
