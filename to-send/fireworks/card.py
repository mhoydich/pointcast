import base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); g=b.new_page(viewport={'width':1200,'height':630}); g.goto('http://127.0.0.1:8799/fireworks/'); g.wait_for_timeout(700)
    r=g.evaluate("""()=>{ const c=document.createElement('canvas'); c.width=1200; c.height=630; const x=c.getContext('2d'), o=[];
      const S=[[{x:33,y:19,p:4,t:.3},{x:64,y:23,p:5,t:0},{x:113,y:20,p:6,t:0}],[{x:35,y:21,p:5,t:.25},{x:66,y:24,p:6,t:0},{x:112,y:23,p:5,t:.1}]];
      for(const s of S){ shells=s.map(a=>({...a})).sort((a,b)=>a.t-b.t); build(); show=shells; for(const t of [1.4,1.5,1.62]){ FIREWORKS.draw(x,t,1200,630); o.push(c.toDataURL('image/png').split(',')[1]); } } return o; }""")
    V=[Image.open(io.BytesIO(base64.b64decode(o))).convert('RGB') for o in r]; T=Image.new('RGB',(1800,945)); [T.paste(i.resize((600,315),Image.LANCZOS),((k%3)*600,(k//3)*315)) for k,i in enumerate(V)]; T.save('cards.jpg',quality=88); [i.save(f'card{k}.png') for k,i in enumerate(V)]; b.close()
