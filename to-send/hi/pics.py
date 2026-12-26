import base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
D='/home/claude/work/hi/'; O='/home/claude/pointcast/public/hi/'; P='/home/claude/pointcast/public/'
import os; os.makedirs(O,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio','--allow-file-access-from-files']); g=b.new_page(viewport={'width':1200,'height':630}); g.goto('file://'+D+'tiles.html'); g.wait_for_timeout(600); g.screenshot(path=D+'names.png')
    g.goto('http://127.0.0.1:8799/sparkler/'); g.locator('#type').click(); g.locator('#word').fill('hi'); g.locator('form .gold').click(); g.wait_for_timeout(300)
    r=g.evaluate("""()=>{ const c=document.createElement('canvas'); c.width=1920; c.height=1008; const x=c.getContext('2d'), E=SPARKLER.seconds-3; SPARKLER.draw(x,E*1.02,1920,1008); const o=document.createElement('canvas'); o.width=1200; o.height=630; o.getContext('2d').drawImage(c,-376,-190); return o.toDataURL('image/png').split(',')[1]; }""")
    hi=Image.open(io.BytesIO(base64.b64decode(r))).convert('RGB'); hi.save(D+'card.png'); b.close()
def save(i,f,w=None,q=84):
    if w: i=i.resize((w,round(i.height*w/i.width)),Image.LANCZOS)
    i.save(O+f,quality=q,optimize=True,progressive=True); print(f,i.size,os.path.getsize(O+f))
save(hi,'card.jpg',q=88)
for f,src in {'clink':P+'clink/card.jpg','sparkler':P+'sparkler/card.jpg','midnight':D+'newyear.jpg','names':D+'names.png','film':D+'for.png','cards':D+'cards.png','sign':D+'sign.png','pass':D+'pass.png','fortune':P+'fortune/card.jpg','ask':D+'ice.png','videos':D+'clips.jpg'}.items(): save(Image.open(src).convert('RGB'),f+'.jpg',800,80)
