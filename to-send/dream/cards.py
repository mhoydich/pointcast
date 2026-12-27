"""the dream's link pictures, wide ones, put together from the same paintings. python3 dream/cards.py"""
import sys,base64; sys.path.insert(0,'/home/claude/work/house'); from tools import *
from PIL import Image
A='/home/claude/work/dream/art/'
url=lambda f,q=94:(lambda b:'data:image/jpeg;base64,'+base64.b64encode(b).decode())(open(f,'rb').read())
Image.open(A+'greenhouse.png').convert('RGB').save('/tmp/gh.jpg',quality=95); Image.open(A+'dawn.png').convert('RGB').save('/tmp/dw.jpg',quality=95)
js="""async([gh,words,kind])=>{
 const D=window.dream,W=1200,H=630,im=await new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=gh;});await Promise.all(['wheel','heron'].map(D.fetchArt));
 const C=document.createElement('canvas');C.width=W;C.height=H;const c=C.getContext('2d');c.imageSmoothingQuality='high';
 // the room, with more of the sea in it than a phone has
 const up=334;c.drawImage(im,0,-up,1200,1500);
 const put=(img,sx,sy,sw,sh,h,mid,feet)=>{const k=h/sh,w=sw*k,o={...D.dress(img,sx,sy,sw,sh,w,h,2),x:mid-w/2,y:feet-h,w,h,f:feet,n:0};
  c.save();c.translate(o.x,o.f-4);c.transform(1,0,-.62,-.2,0,0);c.globalAlpha=.3;c.drawImage(o.s,-8,-o.h,o.w+16,o.h);c.restore();
  const z=o.w/o.s.width;c.save();c.globalAlpha=.8;c.drawImage(o.u,o.x-4*z,o.f-o.h*(1-o.from)-z*.4,o.u.width*z,o.u.height*z);c.restore();c.drawImage(o.c,o.x,o.y);};
 const v=D.them[2];put(D.art.heron,0,v[4]-v[1],v[0],v[1],428,kind=='door'?905:1000,586);
 const y=D.you[0];put(D.art.wheel,0,0,y[0],y[1],470,kind=='door'?520:716,604);
 const g0=c.createLinearGradient(0,0,900,520);g0.addColorStop(0,'rgba(255,216,150,.14)');g0.addColorStop(1,'rgba(255,216,150,0)');c.fillStyle=g0;c.fillRect(0,0,W,H);
 // the mist, and what a hand's wiped away
 const M=document.createElement('canvas');M.width=W;M.height=H;const m=M.getContext('2d');m.fillStyle='#fff';m.fillRect(0,0,W,H);m.globalCompositeOperation='destination-out';m.lineCap=m.lineJoin='round';
 const P=kind=='door'?[[250,150],[700,96],[1010,120],[360,250],[1040,262],[300,372],[1080,392],[330,500],[1010,520]]:[[640,132],[1090,92],[598,236],[1138,214],[570,350],[1140,336],[588,462],[1120,452],[640,548],[1060,540]];
 for(const [b,w,a] of [[26,150,1],[9,122,1]]){m.filter='blur('+b+'px)';m.globalAlpha=a;m.lineWidth=w;m.beginPath();P.forEach(([x,y],i)=>i?m.lineTo(x,y):m.moveTo(x,y));m.stroke();}
 if(kind!='door'){const L=D.script(words),k=1.44,ox=-12,oy=-52;
  c.save();c.lineCap=c.lineJoin='round';c.strokeStyle='rgba(20,38,48,.5)';c.lineWidth=17;c.filter='blur(2px)';for(const s of L){c.beginPath();s.forEach(([x,y],i)=>i?c.lineTo(ox+x*k,oy+y*k):c.moveTo(ox+x*k,oy+y*k));if(s.length<2)c.lineTo(ox+s[0][0]*k+.2,oy+s[0][1]*k);c.stroke();}c.restore();
  for(const [b,w,a] of [[3,18,.45],[1,12.5,1]]){m.filter='blur('+b+'px)';m.globalAlpha=a;m.lineWidth=w;for(const s of L){m.beginPath();s.forEach(([x,y],i)=>i?m.lineTo(ox+x*k,oy+y*k):m.moveTo(ox+x*k,oy+y*k));if(s.length<2)m.lineTo(ox+s[0][0]*k+.2,oy+s[0][1]*k);m.stroke();}}
  for(const [X,Y,f] of D.running(L)){m.filter='blur(.6px)';m.lineWidth=4.6;m.beginPath();m.moveTo(ox+X*k,oy+Y*k);let q=0;for(;q<f*1.15;q+=8)m.lineTo(ox+X*k+2*Math.sin(q*.07),oy+Y*k+q);m.stroke();m.beginPath();m.ellipse(ox+X*k+2*Math.sin(q*.07),oy+Y*k+q,5,7,0,0,7);m.fill();}}
 m.filter='none';m.globalAlpha=1;
 const F=document.createElement('canvas');F.width=W;F.height=H;const f=F.getContext('2d'),t=document.createElement('canvas');t.width=38;t.height=20;t.getContext('2d').drawImage(C,0,0,38,20);f.imageSmoothingQuality='high';f.filter='blur(18px)';f.drawImage(t,-30,-30,W+60,H+60);f.filter='none';f.drawImage(D.veil,0,60,400,210,0,0,W,H);
 f.globalCompositeOperation='destination-in';f.drawImage(M,0,0);
 c.save();c.globalAlpha=.16;c.filter='brightness(0) blur(5px)';c.drawImage(F,3,5);c.restore();c.drawImage(F,0,0);
 return C.toDataURL('image/png');}"""
with sync_playwright() as p:
    k=Kit(p,'chrome'); g=k.new('/dream/',wait=1500)
    for kind,out in (('front','card-front'),('door','door')):
        r=g.evaluate(js,[url('/tmp/gh.jpg'),'you were/in my dream.',kind]); open(f'/home/claude/work/dream/{out}.png','wb').write(base64.b64decode(r.split(',')[1]))
    print(k.er); k.b.close()
i=Image.open(A+'dawn.png').convert('RGB'); w,h=i.size; hh=round(w*630/1200); i.crop((0,58,w,58+hh)).resize((1200,630),Image.LANCZOS).save('/home/claude/work/dream/card-plain.png')
S=Image.new('RGB',(1210,1270),'white'); S.paste(Image.open('/home/claude/work/dream/card-front.png').convert('RGB'),(0,0)); S.paste(Image.open('/home/claude/work/dream/door.png').convert('RGB').resize((600,315)),(0,640)); S.paste(Image.open('/home/claude/work/dream/card-plain.png').resize((600,315)),(610,640)); S.save('/tmp/dreamcards.jpg',quality=90)
