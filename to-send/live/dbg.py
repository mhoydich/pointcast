import time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']); c=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2); pg=c.new_page()
    pg.on('pageerror',lambda e:print('PAGEERROR',str(e)[:600],(e.stack or '')[:500])); pg.on('console',lambda q:print('CONSOLE',q.type,q.text[:300]))
    pg.goto('file:///home/claude/work/live/test-make.html'); time.sleep(2); print(pg.evaluate("[document.body.dataset.mode, getComputedStyle(document.querySelector('.make')).visibility, typeof window.__film, document.title]")); b.close()
