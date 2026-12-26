import base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); g=b.new_page(viewport={'width':1200,'height':630}); g.goto('http://127.0.0.1:8799/sparkler/'); g.locator('#type').click(); g.locator('#word').fill('hello'); g.locator('form .gold').click(); g.wait_for_timeout(200)
    r=g.evaluate("""()=>{ const c=document.createElement('canvas'); c.width=1200; c.height=630; const x=c.getContext('2d'), E=SPARKLER.seconds-3, out=[]; for(const f of [.72,.9,.96]){ SPARKLER.draw(x,E*f,1200,630); out.push(c.toDataURL('image/jpeg',.93).split(',')[1]); } return [E,out]; }"""); print(r[0]); ims=[Image.open(io.BytesIO(base64.b64decode(o))).convert('RGB') for o in r[1]]
    S=Image.new('RGB',(1200,1890)); [S.paste(i,(0,k*630)) for k,i in enumerate(ims)]; S.resize((800,1260)).save('cards.jpg',quality=88); [i.save(f'card{k}.jpg',quality=86,optimize=True) for k,i in enumerate(ims)]; b.close()
