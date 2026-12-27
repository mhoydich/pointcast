"""the two link pictures, out of the page's own drawing: before the sun, and with it"""
import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
with sync_playwright() as p:
    k=Kit(p,'chrome',390,844,1); g=k.new('/firstlight/',wait=900); g.evaluate("()=>{const c=document.createElement('canvas');c.width=1800;c.height=2250;window.__c=c}")
    for n,t,y in (('card-plain',1.7,70),('card-front',6.55,40)):
        g.evaluate(f"()=>{{const x=__c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,1800,2250);FIRSTLIGHT.draw(x,{t},1800,2250)}}")
        i=Image.open(io.BytesIO(base64.b64decode(g.evaluate("()=>__c.toDataURL('image/png')").split(',')[1]))).convert('RGB'); i.crop((0,y,1800,y+945)).resize((1200,630),Image.LANCZOS).save(f'/home/claude/work/firstlight/{n}.png')
    print(k.er); k.b.close()
