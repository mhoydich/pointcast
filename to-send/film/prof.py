import time,json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':1280,'height':720},device_scale_factor=1.5); pg.goto('file:///home/claude/work/film/page.html'); time.sleep(.6); pg.evaluate('L=>window.__film.begin(L)',json.load(open('levels.json')))
    pg.evaluate('()=>{for(let n=0;n<700;n++)window.__film.step(n,false)}'); t=time.time(); 
    for n in range(700,724): d=pg.evaluate('n=>window.__film.step(n,true)',n)
    print('per frame',round((time.time()-t)/24,3),'s; jpeg KB',len(d)*3//4//1024); b.close()
