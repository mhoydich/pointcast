import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
P='/home/claude/pointcast/public/'; T=[float(x) for x in sys.argv[1:]] or [10.4]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); g=b.new_page(viewport={'width':900,'height':900}); g.goto(B+'/truths/'); g.wait_for_timeout(700); g.locator('nav button').first.click(); g.wait_for_timeout(17600); g.locator('nav div button').nth(5).click(); g.wait_for_timeout(300); O=[]
    for t in T:
        r=g.evaluate("""([w,h,y,t])=>{const c=document.createElement('canvas');c.width=w*2;c.height=h*2;TRUTHS.draw(c.getContext('2d'),t,w*2,h*2);const o=document.createElement('canvas');o.width=1200;o.height=630;const x=o.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,y*2,2400,1260,0,0,1200,630);return o.toDataURL('image/png').split(',')[1]}""",[1200,1130,18,t]); O.append(Image.open(io.BytesIO(base64.b64decode(r))).convert('RGB'))
    b.close()
if len(O)>1:
    S=Image.new('RGB',(606*len(O),315)); [S.paste(i.resize((600,315)),(k*606,0)) for k,i in enumerate(O)]; S.save('/tmp/truthscard.jpg',quality=88)
else:
    for q in (88,82,76,70,64):
        O[0].save(P+'truths/card.jpg',quality=q,optimize=True,progressive=True)
        if os.path.getsize(P+'truths/card.jpg')<185000: break
    for q in (80,74,68,60,52,46):
        O[0].resize((800,420),Image.LANCZOS).save(P+'hi/truths.jpg',quality=q,optimize=True,progressive=True)
        if os.path.getsize(P+'hi/truths.jpg')<82000: break
    print(os.path.getsize(P+'truths/card.jpg'),os.path.getsize(P+'hi/truths.jpg'))
