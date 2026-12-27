"""frames of the films, to choose a picture from. python3 house/frames3.py OUT NAME:t,t,t ..."""
import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); ims=[]
    for a in sys.argv[2:]:
        n,ts=a.split(':'); g=b.new_page(viewport={'width':900,'height':900}); g.goto(B+f'/{n}/'); g.wait_for_timeout(1500)
        for t in ts.split(','):
            r=g.evaluate("([a,t])=>{const c=document.createElement('canvas');c.width=1080;c.height=1350;const d=c.getContext('2d');window[a].draw(d,t,1080,1350);return c.toDataURL('image/jpeg',.9).split(',')[1]}",[n.upper(),float(t)]); ims.append(Image.open(io.BytesIO(base64.b64decode(r))).convert('RGB').resize((432,540),Image.LANCZOS))
        g.close()
    b.close(); k=len(sys.argv)>2 and max(len(a.split(':')[1].split(',')) for a in sys.argv[2:]); T=Image.new('RGB',(k*436,(len(ims)+k-1)//k*544),'white')
    for i,m in enumerate(ims): T.paste(m,((i%k)*436,(i//k)*544))
    T.save(sys.argv[1],quality=88)
