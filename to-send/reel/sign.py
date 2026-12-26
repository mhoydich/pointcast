import io,base64
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page(viewport={'width':540,'height':675},device_scale_factor=2); g.goto('http://127.0.0.1:8799/for/juniper?say=birthday&reel')
    print(g.evaluate("""async()=>{ const o=await REEL.open('pointcast.xyz/cards'); window.o=o; const c=document.createElement('canvas'); c.width=1080; c.height=1350; window.cx=c.getContext('2d',{alpha:false}); window.cc=c; for(let i=0;i<o.total;i++) o.take(cx,1080,1350); const w=document.querySelector('.where'), cs=getComputedStyle(w); return [o.total,o.seconds,w.className,cs.opacity,cs.color,cs.zIndex,document.body.dataset.sky,document.body.dataset.mode,getComputedStyle(document.documentElement).getPropertyValue('--ink')]; }"""))
    a=Image.open(io.BytesIO(base64.b64decode(g.evaluate("()=>cc.toDataURL('image/jpeg',.93).split(',')[1]")))); s=Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=93)))
    S=Image.new('RGB',(1080,820)); S.paste(a.crop((0,950,1080,1350)),(0,0)); S.paste(s.crop((0,950,1080,1350)),(0,410)); S.save('sign.jpg'); b.close()
