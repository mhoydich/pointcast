import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
import base64
P='/home/claude/pointcast/public/'
with sync_playwright() as p:
    k=Kit(p,'chrome',390,844); a=k.new('/bigday/',wait=1500)
    r=a.evaluate("""async()=>{await BIGDAY.ready();await document.fonts.load('600 40px Jost');const out=[];
     const mk=(o,after)=>{const c=document.createElement('canvas');c.width=2400;c.height=1260;const g=c.getContext('2d');BIGDAY.draw(g,2400,1260,o);after?.(g);const d=document.createElement('canvas');d.width=1200;d.height=630;const q=d.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(c,0,0,1200,630);out.push(d.toDataURL('image/png'))};
     mk({x:561,y:627,s:2400/1100,words:'the whole street’s up',party:3.1});
     mk({x:561,y:1100,s:2400/900,up:Array(12).fill(0),mouse:0,sheet:0,flask:0,party:0},g=>{let e=g.createLinearGradient(1180,0,1700,0);e.addColorStop(0,'#17141f00');e.addColorStop(1,'#17141fd9');g.fillStyle=e;g.fillRect(1180,0,1220,1260);g.fillStyle='#fff3e0';g.font='500 176px Jost';g.textAlign='center';g.fillText('it’s',1960,580);g.fillText('the day.',1960,770)});
     return out}""")
    for i,x in enumerate(r):
        im=Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))).convert('RGB'); im.save('/tmp/bc%d.jpg'%i,quality=90)
        if len(sys.argv)>1: im.save(P+'bigday/'+('card.jpg','early.jpg')[i],quality=88,optimize=True,progressive=True)
        if len(sys.argv)>1 and i==0: im.resize((800,420),Image.LANCZOS).save(P+'hi/bigday.jpg',quality=86,optimize=True,progressive=True)
    a,b=[Image.open('/tmp/bc%d.jpg'%i) for i in (0,1)]; T=Image.new('RGB',(1200,1270)); T.paste(a,(0,0)); T.paste(b,(0,640)); T.save('/tmp/bc.jpg',quality=88); print(k.er); k.b.close()
