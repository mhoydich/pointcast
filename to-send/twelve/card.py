import sys,os; sys.path.insert(0,'/home/claude/work/house'); from tools import *
pick=float(sys.argv[1]) if len(sys.argv)>1 else None
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); g=b.new_page(viewport={'width':900,'height':900}); g.goto(B+'/twelve/'); g.wait_for_timeout(900); ims=[]
    for q in ([pick] if pick else [.5,2.5,4.5,5.5,6.5,10.5]):
        r=g.evaluate("""q=>{const c=document.createElement('canvas');c.width=2400;c.height=2464;TWELVE.draw(c.getContext('2d'),(q+.12)*1.34,2400,2464);const o=document.createElement('canvas');o.width=1200;o.height=630;const x=o.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,620,2400,1260,0,0,1200,630);return o.toDataURL('image/png').split(',')[1]}""",q)
        ims.append(Image.open(io.BytesIO(base64.b64decode(r))).convert('RGB'))
    b.close()
if pick:
    P='/home/claude/pointcast/public/'; ims[0].save(P+'twelve/card.jpg',quality=88,optimize=True,progressive=True); ims[0].resize((800,420),Image.LANCZOS).save(P+'hi/twelve.jpg',quality=80,optimize=True,progressive=True); print(os.path.getsize(P+'twelve/card.jpg'),os.path.getsize(P+'hi/twelve.jpg'))
else:
    T=Image.new('RGB',(1212,3*318),'white')
    for k,i in enumerate(ims): T.paste(i.resize((600,315),Image.LANCZOS),((k%2)*606,(k//2)*318))
    T.save('/home/claude/work/twelve/cards.jpg',quality=88)
