import sys,time,json,io
from playwright.sync_api import sync_playwright
from PIL import Image
T=[float(x) for x in sys.argv[1:]]; A=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A); g=b.new_page(viewport={'width':540,'height':960},device_scale_factor=2); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:300])); g.goto('file:///home/claude/work/short/short.html'); time.sleep(1); g.evaluate('L=>__short.begin(L)',json.load(open('levels.json'))); ims=[]; n=0; t0=time.time()
    for t in T:
        k=round(t*30)
        g.evaluate('([a,b])=>{for(let n=a;n<=b;n++)__short.step(n)}',[n,k]); n=k+1; s=time.time(); ims.append(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=90))).convert('RGB'))
    print('steps',n,round(time.time()-t0,1),'s, one picture',round(time.time()-s,2),'s',er[:3]); b.close()
tw=236; th=420; c=7; r=(len(ims)+c-1)//c; o=Image.new('RGB',(c*(tw+6),r*(th+6)),'#000'); [o.paste(i.resize((tw,th),Image.LANCZOS),((k%c)*(tw+6),(k//c)*(th+6))) for k,i in enumerate(ims)]; o.save('sheet.png'); print(o.size)
