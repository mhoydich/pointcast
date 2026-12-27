"""each present drawn upright, at a few moments, to choose the two seconds of it that go in the film"""
import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
sys.path.insert(0,'/home/claude/work/film'); from cuts import CUTS
only=sys.argv[1:]; ims=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio'])
    for n,A,v,ts in CUTS:
        if only and n not in only: continue
        g=b.new_page(viewport={'width':500,'height':800}); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:200])); g.goto(B+f'/{n}/'); g.wait_for_timeout(600)
        if v: l=g.evaluate(f"()=>location.origin+'/{n}/you/#'+GIFT.write({v})"); g.goto('about:blank'); g.goto(l); g.wait_for_timeout(1300)
        print(n,g.evaluate(f"()=>window.{A}.seconds"),er)
        for t in ts:
            r=g.evaluate("""([a,t])=>{const c=document.createElement('canvas');c.width=1080;c.height=1920;const d=c.getContext('2d');window[a].draw(d,t,1080,1920);const o=document.createElement('canvas');o.width=270;o.height=480;const x=o.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,0,270,480);return o.toDataURL('image/png').split(',')[1]}""",[A,t]); ims.append(Image.open(io.BytesIO(base64.b64decode(r))).convert('RGB'))
        g.close()
    b.close()
K=len(CUTS[0][3]); R=2; per=K*R; T=Image.new('RGB',(per*276,math.ceil(len(ims)/per)*486),'white')
for k,i in enumerate(ims): T.paste(i,((k%per)*276,(k//per)*486))
T.save('/home/claude/work/film/look.jpg',quality=84); print(T.size)
