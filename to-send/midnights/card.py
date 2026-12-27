import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
P='/home/claude/pointcast/public/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); g=b.new_page(viewport={'width':390,'height':844}); g.goto(B+'/midnights/'); g.wait_for_timeout(2500)
    F="""async([n,s,W,H,y])=>{const i=new Image();i.src='/midnights/'+n+'.jpg';await i.decode();const c=document.createElement('canvas');c.width=W;c.height=W*1.25;const d=c.getContext('2d');d.imageSmoothingQuality='high';d.drawImage(i,0,0,c.width,c.height);MIDNIGHTS.draw(d,10.3,c.width,c.height,n,s);const o=document.createElement('canvas');o.width=W;o.height=H;o.getContext('2d').drawImage(c,0,-y);return o.toDataURL('image/png').split(',')[1]}"""
    big=Image.new('RGB',(1200,630),'#0b1220')
    for k,(n,who) in enumerate(((2,'mom'),(3,'sam'),(4,'jo'))): i=Image.open(io.BytesIO(base64.b64decode(g.evaluate(F,[n,who,1008,1260,0])))).convert('RGB').resize((504,630),Image.LANCZOS); x=[54,54,40][k]; big.paste(i.crop((x,0,x+396,630)),(k*402,0))
    sq=Image.open(io.BytesIO(base64.b64decode(g.evaluate(F,[2,'jo',840,840,90])))).convert('RGB'); b.close()
for q in (88,84,80,76,72,68):
    big.save(P+'midnights/card.jpg',quality=q,optimize=True,progressive=True)
    if os.path.getsize(P+'midnights/card.jpg')<185000: break
for q in (82,76,70,64,58): 
    big.resize((800,420),Image.LANCZOS).save(P+'hi/midnights.jpg',quality=q,optimize=True,progressive=True)
    if os.path.getsize(P+'hi/midnights.jpg')<82000: break
sq.save('/home/claude/work/newdoor/sq/midnights.png'); print(os.path.getsize(P+'midnights/card.jpg'),os.path.getsize(P+'hi/midnights.jpg'))
T=Image.new('RGB',(1200+640,630),'white'); T.paste(big,(0,0)); T.paste(sq.resize((630,630)),(1210,0)); T.save('/tmp/midcard.jpg',quality=88)
