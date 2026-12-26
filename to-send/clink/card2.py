import base64,io,urllib.parse,json
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); g=b.new_page(viewport={'width':1200,'height':630}); ims=[]
    for mine,theirs in [(0,3),(4,1),(2,3)]:
        g.goto('http://127.0.0.1:8799/clink/you/#'+urllib.parse.quote(json.dumps(['to us.','',mine]))); g.reload(); g.wait_for_timeout(400); g.locator('#mine').select_option(index=theirs); g.wait_for_timeout(150)
        for t in (2.89,2.97,3.05):
            r=g.evaluate("""t=>{ const c=document.createElement('canvas'), W=1200,H=1300; c.width=W; c.height=H; CLINK.draw(c.getContext('2d'),t,W,H); const o=document.createElement('canvas'); o.width=1200; o.height=630; o.getContext('2d').drawImage(c,0,-205); return o.toDataURL('image/png').split(',')[1]; }""",t); ims.append(Image.open(io.BytesIO(base64.b64decode(r))).convert('RGB'))
    S=Image.new('RGB',(1800,945)); [S.paste(i.resize((600,315),Image.LANCZOS),((k%3)*600,(k//3)*315)) for k,i in enumerate(ims)]; S.save('cards.jpg',quality=88); [i.save(f'card{k}.png') for k,i in enumerate(ims)]; b.close()
