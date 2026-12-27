"""whole frames with a ruler down the side, to choose a preview's crop: python3 whole.py out.jpg NAME:W:H:t,t,t[:link] ..."""
import sys,os; sys.path.insert(0,'/home/claude/work/house'); from tools import *
from PIL import ImageDraw
out=sys.argv[1]; rows=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio'])
    for a in sys.argv[2:]:
        n,w,h,ts,*l=a.split(':',4); w=int(w); h=int(h); g=b.new_page(viewport={'width':900,'height':900}); g.goto(B+f'/{n}/'); g.wait_for_timeout(600)
        if l: u=g.evaluate(f"()=>location.origin+'/{n}/you/#'+GIFT.write({l[0]})"); g.goto('about:blank'); g.goto(u); g.wait_for_timeout(1500)
        r=[]
        for t in ts.split(','):
            x=g.evaluate("""([a,w,h,t])=>{const c=document.createElement('canvas');c.width=w;c.height=h;window[a].draw(c.getContext('2d'),t,w,h);return c.toDataURL('image/jpeg',.9).split(',')[1]}""",[n.upper(),w,h,float(t)]); i=Image.open(io.BytesIO(base64.b64decode(x))).convert('RGB').resize((400,round(h*400/w)),Image.LANCZOS); d=ImageDraw.Draw(i)
            for y in range(0,h,100): d.line((0,y*400//w,(22 if y%500 else 44),y*400//w),fill='red',width=2); d.text((26,y*400//w-6),str(y),fill='red') if y%200==0 else None
            r.append(i)
        rows.append(r); g.close()
    b.close()
H=sum(max(i.height for i in r)+6 for r in rows); T=Image.new('RGB',(max(len(r) for r in rows)*406,H),'white'); y=0
for r in rows:
    for k,i in enumerate(r): T.paste(i,(k*406,y))
    y+=max(i.height for i in r)+6
T.save(out,quality=86); print(T.size)
