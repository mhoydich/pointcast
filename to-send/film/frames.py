import sys,io,json,base64,time
from playwright.sync_api import sync_playwright
from PIL import Image
T=[float(v) for v in sys.argv[2].split(',')]; L=json.load(open('levels.json'))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':1280,'height':720},device_scale_factor=1.5); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:300])); pg.goto('file:///home/claude/work/film/page.html'); time.sleep(.6); pg.evaluate('document.fonts.load("300 20px Jost").then(()=>document.fonts.load("400 20px Jost")).then(()=>document.fonts.load("500 20px Jost"))')
    pg.evaluate('L=>window.__film.begin(L)',L); want={round(t*30) for t in T}; ims=[]; t0=time.time(); dr=0
    pg.evaluate('()=>{window.__run=(a,b)=>{for(let n=a;n<b;n++)window.__film.step(n,false)}}'); last=0
    for n in sorted(want):
        pg.evaluate('([a,b])=>window.__run(a,b)',[last,n]); q=time.time(); d=pg.evaluate('n=>window.__film.step(n,true)',n); dr+=time.time()-q; last=n+1; im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB'); im.save(f'{sys.argv[1]}-{n/30:06.2f}.jpg',quality=93); ims.append(im)
    print('per drawn frame',round(dr/len(ims),3),'s; errors',er[:3]); b.close()
c=4; r=(len(ims)+c-1)//c; sh=Image.new('RGB',(c*480+(c-1)*6,r*270+(r-1)*6),'#000')
for i,im in enumerate(ims): sh.paste(im.resize((480,270),Image.LANCZOS),((i%c)*486,(i//c)*276))
sh.save(sys.argv[1]+'.png'); print(sh.size)
