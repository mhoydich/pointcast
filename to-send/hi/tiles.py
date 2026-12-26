import base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
D='/home/claude/work/hi/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio','--allow-file-access-from-files']); g=b.new_page(viewport={'width':1200,'height':630}); g.goto('file://'+D+'tiles.html'); g.wait_for_timeout(600); g.screenshot(path=D+'names.png')
    g.goto('http://127.0.0.1:8799/sparkler/'); g.locator('#type').click(); g.locator('#word').fill('hi'); g.locator('form .gold').click(); g.wait_for_timeout(300)
    r=g.evaluate("""()=>{ const c=document.createElement('canvas'); c.width=1200; c.height=630; const x=c.getContext('2d'), E=SPARKLER.seconds-3, out=[]; for(const f of [.7,.86,.95,1.02]){ SPARKLER.draw(x,E*f,1200,630); out.push(c.toDataURL('image/png').split(',')[1]); } return out; }""")
    ims=[Image.open(io.BytesIO(base64.b64decode(o))).convert('RGB') for o in r]; [i.save(D+f'hi{k}.png') for k,i in enumerate(ims)]; b.close()
ims=[Image.open(D+'names.png').convert('RGB')]+ims; S=Image.new('RGB',(1200,945)); [S.paste(i.resize((600,315),Image.LANCZOS),((k%2)*600,(k//2)*315)) for k,i in enumerate(ims)]; S.save(D+'t.jpg',quality=86)
