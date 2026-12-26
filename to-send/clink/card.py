import base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
import urllib.parse,json
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); g=b.new_page(viewport={'width':1200,'height':630}); ims=[]
    for toast,mine,theirs in [('to the good scissors.',0,3),('to the person who brought the good scissors.',0,3),('to the small round table where we all fit.',4,1)]:
        g.goto('http://127.0.0.1:8799/clink/you/#'+urllib.parse.quote(json.dumps([toast,'',mine]))); g.reload(); g.wait_for_timeout(500); g.locator('#mine').select_option(index=theirs); g.wait_for_timeout(200)
        for t in (2.93,3.02,5):
            r=g.evaluate("""t=>{ const c=document.createElement('canvas'); c.width=1200; c.height=630; CLINK.draw(c.getContext('2d'),t,1200,630); return c.toDataURL('image/jpeg',.93).split(',')[1]; }""",t); ims.append(Image.open(io.BytesIO(base64.b64decode(r))).convert('RGB'))
    S=Image.new('RGB',(1800,945)); [S.paste(i.resize((600,315),Image.LANCZOS),((k%3)*600,(k//3)*315)) for k,i in enumerate(ims)]; S.save('cards.jpg',quality=88); [i.save(f'card{k}.png') for k,i in enumerate(ims)]; b.close()
