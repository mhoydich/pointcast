"""a strip of one present every quarter second, upright: python3 film/fine.py name from to [step]"""
import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
sys.path.insert(0,'/home/claude/work/film'); from cuts import CUTS
D={n:(A,v) for n,A,v,_ in CUTS}; jobs=[a.split(':') for a in sys.argv[1:]]; rows=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio'])
    for j in jobs:
        n,f,t=j[0],float(j[1]),float(j[2]); A,v=D[n]; g=b.new_page(viewport={'width':500,'height':800}); g.goto(B+f'/{n}/'); g.wait_for_timeout(600)
        if n=='sparkler': g.locator('#type').click(); g.locator('#word').fill('2027'); g.locator('form .gold').click(); g.wait_for_timeout(600); print('sparkler seconds',g.evaluate('SPARKLER.seconds'))
        if v: l=g.evaluate(f"()=>location.origin+'/{n}/you/#'+GIFT.write({v})"); g.goto('about:blank'); g.goto(l); g.wait_for_timeout(1300)
        r=[]
        for k in range(12):
            q=f+(t-f)*k/11; x=g.evaluate("""([a,t])=>{const c=document.createElement('canvas');c.width=540;c.height=960;window[a].draw(c.getContext('2d'),t,540,960);return c.toDataURL('image/jpeg',.9).split(',')[1]}""",[A,q]); r.append((q,Image.open(io.BytesIO(base64.b64decode(x))).convert('RGB').resize((150,267),Image.LANCZOS)))
        rows.append((n,r)); print(n,' '.join(f'{q:.2f}' for q,_ in r)); g.close()
    b.close()
T=Image.new('RGB',(12*153,len(rows)*270),'white')
for y,(n,r) in enumerate(rows):
    for x,(q,i) in enumerate(r): T.paste(i,(x*153,y*270))
T.save('/tmp/fine.jpg',quality=86)
