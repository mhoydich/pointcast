import json,base64,time,io
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':1280,'height':720},device_scale_factor=1.5); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:200])); pg.goto('file:///home/claude/work/film/page.html'); time.sleep(.6); pg.evaluate('()=>Promise.all(["300","400","500"].map(w=>document.fonts.load(w+" 20px Jost")))'); pg.evaluate('L=>window.__film.begin(L)',json.load(open('levels.json')))
    pg.evaluate('()=>{for(let n=0;n<505;n++)window.__film.step(n,false)}'); pg.evaluate('()=>{window.__thumb={pose:[470,560,800,.34,.06,-.045],text:"weightless",x:868,y:620,size:226}}'); im=Image.open(io.BytesIO(base64.b64decode(pg.evaluate('window.__film.step(505,true)')[23:]))).convert('RGB'); im.resize((1280,720),Image.LANCZOS).save('thumb.jpg',quality=92); print(er); b.close()
