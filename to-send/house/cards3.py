import sys,os; sys.path.insert(0,'/home/claude/work/house'); from tools import *
"""the wide pictures for notyet, soup and clover. python3 cards3.py            -> a sheet to look at
   python3 cards3.py save NAME t [hi]   -> writes card.jpg (and the picture for /hi/); with hi, only the picture for /hi/"""
J={'notyet':('NOTYET',"/notyet/you/#'+GIFT.write(['','x','','2000-01-01T00:00',0,0])",1200,760,65,[2.45,2.9,3.3]),
 'noodles':('SOUP',"/noodles/you/#'+GIFT.write(['get well soon','',0])",1200,760,65,[.05,1.2,6.4]),
 'clover':('CLOVER',"/clover/'",1200,1170,75,[5.9,6.5,6.78])}
a=sys.argv[1:]; only=a[1] if a[:1]==['save'] else None; pick=float(a[2]) if only else None; ims=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio'])
    for n,(A,u,w,h,y,ts) in J.items():
        if only and n!=only: continue
        g=b.new_page(viewport={'width':900,'height':900}); g.goto(B+f'/{n}/'); g.wait_for_timeout(500); l=g.evaluate(f"()=>location.origin+'{u}"); g.goto('about:blank'); g.goto(l); g.wait_for_timeout(1500)
        for t in ([pick] if pick is not None else ts):
            r=g.evaluate("""([a,w,h,y,t])=>{const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const d=c.getContext('2d');window[a].draw(d,t,w*2,h*2);const o=document.createElement('canvas');o.width=1200;o.height=630;const x=o.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,y*2,2400,1260,0,0,1200,630);return o.toDataURL('image/png').split(',')[1]}""",[A,w,h,y,t]); ims.append((n,Image.open(io.BytesIO(base64.b64decode(r))).convert('RGB')))
        g.close()
    b.close()
P='/home/claude/pointcast/public/'
if only:
    n,i=ims[0]
    if 'hi' not in a:
        for q in (88,82,76,70,64,58):
            i.save(P+f'{n}/card.jpg',quality=q,optimize=True,progressive=True)
            if os.path.getsize(P+f'{n}/card.jpg')<185000: break
    for q in (80,74,68,60,52,46):
        i.resize((800,420),Image.LANCZOS).save(P+f'hi/{n}.jpg',quality=q,optimize=True,progressive=True)
        if os.path.getsize(P+f'hi/{n}.jpg')<82000: break
    print(n,os.path.getsize(P+f'{n}/card.jpg'),os.path.getsize(P+f'hi/{n}.jpg'))
else:
    T=Image.new('RGB',(3*606,3*321),'white')
    for k,(n,i) in enumerate(ims): T.paste(i.resize((600,315),Image.LANCZOS),((k%3)*606,(k//3)*321))
    T.save('/home/claude/work/house/cards3.jpg',quality=88); print([n for n,_ in ims])
