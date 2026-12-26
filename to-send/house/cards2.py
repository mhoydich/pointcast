import sys,os; sys.path.insert(0,'/home/claude/work/house'); from tools import *
"""the wide pictures for folded, snap and knit. python3 cards2.py [name t]"""
J={'folded':('FOLDED','/folded/',1200,1170,42,[9.9,6.9]),
 'snap':('SNAP',None,1200,740,55,[1.0]),
 'knit':('KNIT','/knit/',1200,1090,120,[4.2,5.6,8.5])}
only=sys.argv[1] if len(sys.argv)>1 else None; pick=float(sys.argv[2]) if len(sys.argv)>2 else None; ims=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio'])
    for n,(a,u,w,h,y,ts) in J.items():
        if only and n!=only: continue
        g=b.new_page(viewport={'width':900,'height':900})
        if u is None:
            g.goto(B+'/snap/'); g.wait_for_timeout(500); l=g.evaluate("()=>location.origin+'/snap/you/#'+GIFT.write([[0,1,2,3,4,7],0b000000,'sam',0b010010,'jo'])"); g.goto('about:blank'); g.goto(l)
        else: g.goto(B+u)
        g.wait_for_timeout(1300)
        for t in ([pick] if pick else ts):
            r=g.evaluate("""([a,w,h,y,t])=>{const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const d=c.getContext('2d');window[a].draw(d,t,w*2,h*2,...(a=='SNAP'?[0]:[]));const o=document.createElement('canvas');o.width=1200;o.height=630;const x=o.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,y*2,2400,1260,0,0,1200,630);return o.toDataURL('image/png').split(',')[1]}""",[a,w,h,y,t]); ims.append((n,Image.open(io.BytesIO(base64.b64decode(r))).convert('RGB')))
        g.close()
    b.close()
P='/home/claude/pointcast/public/'
if pick:
    n,i=ims[0]
    for q in (88,82,76,70,64):
        i.save(P+f'{n}/card.jpg',quality=q,optimize=True,progressive=True)
        if os.path.getsize(P+f'{n}/card.jpg')<185000: break
    for q in (80,74,68,60,52):
        i.resize((800,420),Image.LANCZOS).save(P+f'hi/{n}.jpg',quality=q,optimize=True,progressive=True)
        if os.path.getsize(P+f'hi/{n}.jpg')<82000: break
    print(n,os.path.getsize(P+f'{n}/card.jpg'),os.path.getsize(P+f'hi/{n}.jpg'))
else:
    T=Image.new('RGB',(3*486,3*258),'white')
    for k,(n,i) in enumerate(ims): T.paste(i.resize((480,252),Image.LANCZOS),((k%3)*486,(k//3)*258))
    T.save('/home/claude/work/house/cards2.jpg',quality=88); print([n for n,_ in ims])
