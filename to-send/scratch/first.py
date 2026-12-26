import base64,io,sys
from playwright.sync_api import sync_playwright
from PIL import Image
D='/home/claude/work/'
def sheet(ims,f,h=640,cols=None):
    ims=[i.resize((round(i.width*h/i.height),h),Image.LANCZOS) for i in ims]; W=sum(i.width for i in ims)+8*(len(ims)-1)
    s=Image.new('RGB',(W,h),'#000'); x=0
    for i in ims: s.paste(i,(x,0)); x+=i.width+8
    s.save(f,quality=84); print(f,s.size)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio'])
    for name in ['scratch','twelve']:
        errs=[]; g=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True); g.on('pageerror',lambda e:errs.append(str(e)[:160]))
        g.goto(f'http://127.0.0.1:8799/{name}-raw/'); g.wait_for_timeout(900); shots=[]
        snap=lambda: shots.append(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=88))).convert('RGB'))
        snap()
        if name=='scratch':
            g.locator('#action').click(); g.wait_for_timeout(1100); g.locator('#action').click(); g.wait_for_timeout(1300); snap(); g.wait_for_timeout(4200); snap()
            g.locator('#make').click(); g.wait_for_timeout(600); snap()
        else:
            g.locator('#play').click(); g.wait_for_timeout(5200); snap(); g.locator('#play').click(); g.locator('#make').click(); g.wait_for_timeout(500); snap()
        sheet(shots,D+f'{name}/first.jpg')
        api={'scratch':'SCRATCH','twelve':'TWELVE'}[name]; fr=[]
        for t in ([0.3,2.2,4.3,5.6,8.5] if name=='scratch' else [0.5,4,9,14,19.2]):
            r=g.evaluate("""([a,t])=>{const c=document.createElement('canvas');c.width=1080;c.height=1350;window[a].draw(c.getContext('2d'),t,1080,1350);return c.toDataURL('image/jpeg',.9).split(',')[1]}""",[api,t])
            fr.append(Image.open(io.BytesIO(base64.b64decode(r))).convert('RGB'))
        sheet(fr,D+f'{name}/film.jpg',500)
        print(name,errs); g.close()
    b.close()
