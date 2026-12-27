"""before (live) above, after (test site) below: python3 hard/look.py OUT W H page..."""
import sys; sys.path.insert(0,'/home/claude/work/house'); import tools; from tools import *
out,w,h=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); N=sys.argv[4:]; rows=[]
MAKE={'midnights':None,'clink':'#send, #open, footer button','sparkler':None,'firstfoot':'#make','calendar':'#make','porchlight':'#make','bingo':'#make','notyet':'#make','candles':'#make','fireworks':None,'newyear':None,'goodmorning':'#make','goodnight':'#make','fridge':'#make','jar':'#make','everybody':None,'squeeze':'#make','platform':'#make','stars':'#make'}
with sync_playwright() as p:
    for base in ('https://pointcast.xyz','http://127.0.0.1:8799'):
        tools.B=base; tools.PX={'proxy':{'server':os.environ.get('HTTPS_PROXY') or os.environ['https_proxy']}} if base.startswith('https') else {}
        k=Kit(p,'chrome',w,h,1)
        for n in N:
            g=k.new(f'/{n}/',wait=2200); k.shot(g); m=MAKE.get(n)
            if m:
                try: g.locator(m).first.tap(timeout=2500); g.wait_for_timeout(700)
                except Exception as e: print(n,'no maker',str(e)[:60])
                k.shot(g)
            g.close()
        rows.append(k.S); print(base,len(k.S),k.er[:3]); k.b.close()
H=560 if h>w else 300; W=round(w*H/h); n=max(len(r) for r in rows); T=Image.new('RGB',((W+6)*n,(H+6)*2),'white')
for j,r in enumerate(rows):
    for i,im in enumerate(r): T.paste(im.resize((W,H),Image.LANCZOS),(i*(W+6),j*(H+6)))
T.save(out,quality=86); print(out,T.size)
