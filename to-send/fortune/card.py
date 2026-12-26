import base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); g=b.new_page(viewport={'width':1200,'height':630}); g.goto('http://127.0.0.1:8799/fortune/'); g.wait_for_timeout(600)
    r=g.evaluate("""()=>{ const c=document.createElement('canvas'); c.width=1200; c.height=630; const x=c.getContext('2d'), out=[]; for(const t of [.4,3.4]){ FORTUNE.draw(x,t,1200,630); out.push(c.toDataURL('image/png').split(',')[1]); } return out; }"""); ims=[Image.open(io.BytesIO(base64.b64decode(o))).convert('RGB') for o in r]
    S=Image.new('RGB',(1200,1260)); [S.paste(i,(0,k*630)) for k,i in enumerate(ims)]; S.resize((700,735)).save('cards.jpg',quality=88); ims[0].save('/home/claude/pointcast/public/fortune/card.jpg',quality=86,optimize=True); b.close()
