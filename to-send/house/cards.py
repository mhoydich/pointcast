import sys,os; sys.path.insert(0,'/home/claude/work/house'); from tools import *
"""python3 cards.py scratch|coupon [t]  -> choices, or the chosen one saved"""
name=sys.argv[1]; pick=float(sys.argv[2]) if len(sys.argv)>2 else None
how={'scratch':('SCRATCH',1200,1060,215,[2.0,2.5,2.9,3.3]),'coupon':('COUPON',1200,630,0,[1.6,1.95,2.3,3.6])}[name]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); ims=[]
    for t in ([pick] if pick else how[4]):
        g=b.new_page(viewport={'width':900,'height':900}); g.goto(f'{B}/{name}/'); g.wait_for_timeout(900)
        r=g.evaluate("""([a,w,h,y,t])=>{const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const d=c.getContext('2d');window[a].draw(d,0,w*2,h*2);window[a].draw(d,t,w*2,h*2);const o=document.createElement('canvas');o.width=1200;o.height=630;const x=o.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,y*2,2400,1260,0,0,1200,630);return o.toDataURL('image/png').split(',')[1]}""",[how[0],how[1],how[2],how[3],t])
        ims.append(Image.open(io.BytesIO(base64.b64decode(r))).convert('RGB')); g.close()
    b.close()
P='/home/claude/pointcast/public/'
if pick:
    for q in (88,82,76,70):
        ims[0].save(P+f'{name}/card.jpg',quality=q,optimize=True,progressive=True)
        if os.path.getsize(P+f'{name}/card.jpg')<185000: break
    for q in (80,74,68,60):
        ims[0].resize((800,420),Image.LANCZOS).save(P+f'hi/{name}.jpg',quality=q,optimize=True,progressive=True)
        if os.path.getsize(P+f'hi/{name}.jpg')<82000: break
    print(name,os.path.getsize(P+f'{name}/card.jpg'),os.path.getsize(P+f'hi/{name}.jpg'))
else:
    T=Image.new('RGB',(1212,2*318),'white')
    for k,i in enumerate(ims): T.paste(i.resize((600,315),Image.LANCZOS),((k%2)*606,(k//2)*318))
    T.save(f'/home/claude/work/{name}/cards.jpg',quality=88)
