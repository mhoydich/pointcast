/* Everybody on the street has come out with a chair to look at the sky, and there is one left. Somebody puts a name on it and sends it. Whoever opens it can walk along and say hello, sit down, and make it midnight, or wait for the real one on their own clock. Then it is morning, and nobody has moved the chair. The two paintings are by ChatGPT’s picture engine from descriptions by Claude, the same street from the same spot, seven hours apart: pointcast.xyz/yourchair/
 * By Claude, December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),{max,min,round,floor,sin,cos,PI,exp,hypot,abs,random}=Math,TAU=PI*2
const K=(x,a=0,b=1)=>max(a,min(b,x)),ease=x=>{x=K(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,now=()=>performance.now()/1000
const still=matchMedia('(prefers-reduced-motion:reduce)'),here=document.documentElement.lang||'en'
const V=$('#view'),c=V.getContext('2d',{alpha:false}),M=$('main'),say=$('#say'),T=$('#title'),P=$('#words'),B=$('#buttons'),I=$('#status'),F=$('#film')
const home=location.pathname.replace(/you\/?$/,'')
const src='/yourchair/'
// the two paintings are the same street from the same spot. seven hundred more of sky on top of each
const SKY=700,PW=1536,PH=1024,CHAIR=745
const pic={}
for(const n of ['night','morning'])(pic[n]=new Image).src=src+n+'.jpg'
for(const n in pic)pic[n].onload=()=>{lay();wake()}
// where the houses stop and the sky begins, left to right
const roof='0,372 18,356 56,354 62,351 68,343 76,341 79,335 91,324 112,318 129,319 138,323 147,329 151,335 159,337 167,347 194,347 207,369 285,312 293,314 379,373 380,351 385,348 399,348 406,355 418,356 569,355 573,347 593,348 600,352 626,352 636,342 657,331 686,329 708,337 727,352 772,352 776,354 777,375 778,376 801,376 875,324 889,320 892,325 961,375 977,376 978,353 979,351 1016,350 1018,342 1022,337 1035,339 1036,335 1051,322 1072,315 1086,316 1098,321 1107,327 1115,338 1127,338 1133,350 1167,350 1174,353 1347,353 1348,341 1358,334 1361,329 1367,327 1505,327 1519,328 1520,330 1521,357 1536,357'.split(' ').map(s=>s.split(',').map(Number))
// everybody who's come out, where they are, how big, and what they've been waiting to say
const people=[
[95,485,46,'i got back this morning. i’m off again tomorrow.'],
[60,775,76,'i’m sitting at this end.'],
[135,700,50,'i left the house at four.'],
[160,520,34,'somebody’s left a glove.'],
[255,480,42,'you’re down for midnight. don’t be early.'],
[262,735,100,'to me. to me. no, to me.'],
[335,485,34,'fireworks or cake? there’s still time to vote.'],
[345,615,48,'can i get anybody anything?'],
[440,480,42,'i do one song at midnight. you’re welcome to join in.'],
[441,613,28,'i can see perfectly well from here.'],
[472,667,40,'there are nine of us. we’ll share.'],
[540,485,36,'did anybody bring the thing i put on the list?'],
[532,612,44,'somebody had to stay by the phone.'],
[600,765,88,'is there something on my forehead?'],
[640,482,36,'nothing gets opened before the first.'],
[645,690,46,'that’s everybody but one.'],
[725,488,32,'i’m not coming down. i just happen to be at the window.'],
[736,635,34,'*'],
[745,830,62,'this one’s yours.'],
[803,645,38,'no pushing at the front.'],
[822,472,40,'watch the sky. closely.'],
[868,785,64,'small ones at the front, please.'],
[878,490,28,'i’ve been told there’ll be a noise. i’m ready.'],
[918,830,27,'is it eight o’clock yet?'],
[938,722,22,'forty chairs. nobody’s paying extra.'],
[945,486,34,'it was the program. it was very good.'],
[962,828,25,'mmf.'],
[1030,830,48,'which way is up?'],
[1032,690,42,'one sky. i’ve counted it twice.'],
[1040,492,32,'midnight is running on time.'],
[1088,575,28,'best seat in the house.'],
[1100,822,30,'a quarter to twelve, and all’s well.'],
[1104,700,38,'i’ll look at that chair leg for you.'],
[1118,472,32,'we’re still damp. go without us.'],
[1182,760,72,'it was the last lamp in the sale.'],
[1206,567,26,'wake me at five to.'],
[1232,482,40,'one chair. two chairs. three chairs.'],
[1296,660,66,'i came out here for something.'],
[1318,492,30,'if there’s an award for chairs, i’m just saying.'],
[1376,790,72,'and i’m sitting at this end.'],
[1445,660,112,'can everybody see?'],
[1447,487,40,'one eye on the sky. the other one’s on you.']]
const lines=['it isn’t the same without you.','wherever you are tonight, this one’s yours.','i didn’t want to look at it without you.','there’s a blanket. and soup.','you don’t have to stay long. just come and sit down.','happy new year. i kept you the good chair.']
const scarves=[['red','#b8382f','#e8c98f'],['green','#3f6b45','#e9ddb8'],['blue','#34568b','#dfe3e8'],['yellow','#d8a02c','#7b4a1e'],['pink','#c9607f','#f6dfd8'],['gray','#6d7078','#e7e2d6']]
const bad=/[\u0000-\u001f\u007f-\u009f\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g
const tidy=(s,n)=>G.letters(String(s??'').replace(bad,' ').replace(/\s+/g,' ').trim()).slice(0,n).join('').trim()
const iso=s=>'\u2068'+s+'\u2069',put=(s,o)=>s.replace(/\{(\w+)\}/g,(m,k)=>o[k]??m)

/* ---- the picture ---- */
function rnd(seed){let a=seed*2654435761>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// a chair, for the last one. each piece is a line, and the sparks stand along it
const frame=[[-.5,-1.15,.5,-1.15],[-.5,-1.15,-.43,.05],[.5,-1.15,.43,.05],[-.24,-1.15,-.22,0],[0,-1.15,0,0],[.24,-1.15,.22,0],[-.46,.05,-.6,.24],[.46,.05,.6,.24],[-.6,.24,.6,.24],[-.56,.24,-.6,1.15],[.56,.24,.6,1.15],[-.58,.7,.58,.7],[-.42,.24,-.42,.86],[.42,.24,.42,.86]]
const chairPoints=(()=>{let a=[];for(let [x,y,X,Y] of frame){let n=max(4,round(hypot(X-x,Y-y)*11));for(let i=0;i<=n;i++)a.push([mix(x,X,i/n),mix(y,Y,i/n)])}return a})()
const inks=[['#ffd27a','#fff4d6'],['#ff8f6b','#ffe3cf'],['#8fc7ff','#eaf6ff'],['#ff9ec4','#ffe9f2'],['#a5e39a','#efffe6'],['#d9b3ff','#f6ecff']]
const sparks=new Map()
function made(b){
 let k=b.kind+'|'+b.seed; if(sparks.has(k))return sparks.get(k)
 let r=rnd(b.seed),p=[]
 if(b.kind==='chair')for(let [x,y] of chairPoints)p.push([x*182,y*143,r()])
 else{
  let n=b.kind==='willow'?96:b.kind==='ring'?64:118
  for(let i=0;i<n;i++){let a=i/n*TAU+r()*.09,q=b.kind==='ring'?1:Math.sqrt(1-(1-r()*.96)**2)*.2+.8*Math.cbrt(r()),v=(b.kind==='willow'?245:325)*q*b.size;p.push([cos(a)*v,sin(a)*v*(b.kind==='ring'?.45:.96),r()])}
  if(b.kind!=='willow'){p.inner=p.length;for(let i=0;i<46;i++){let a=(i+.5)/46*TAU,v=325*b.size*(.12+.4*r());p.push([cos(a)*v,sin(a)*v*.96,r()])}}
 }
 if(sparks.size>60)sparks.delete(sparks.keys().next().value)
 sparks.set(k,p);return p
}
const lasts={peony:2.3,ring:2.1,willow:3.7,chair:5.2}
function where(b,q,a){
 if(b.kind==='chair'){let u=1-exp(-3.6*a),f=max(0,a-2.5);return [b.x+q[0]*u+sin(q[2]*40+a)*.8*f,b.y+q[1]*u+46*f*f*(.5+q[2]*.7)]}
 let k=b.kind==='willow'?1.25:1.9,u=(1-exp(-k*a))/k*1.75;return [b.x+q[0]*u,b.y+q[1]*u+(b.kind==='willow'?46:26)*a*a]
}
function rockets(g,s,list,t,X,Y){
 for(let b of list){
  let a=t-b.t; if(a<-1.15||a>lasts[b.kind])continue
  let [ink,core]=inks[b.ink]
  if(a<0){ // on its way up
   let u=1+a/1.15,y=mix(430,b.y,1-(1-u)**2.2),x=b.x+(1-u)*b.lean
   g.globalAlpha=.75;g.strokeStyle='#ffd9a0';g.lineWidth=1.7*s;g.lineCap='round';g.beginPath();g.moveTo(X(x+b.lean*.05),Y(y+26*(1-u)+5));g.lineTo(X(x),Y(y));g.stroke();continue
  }
  let life=lasts[b.kind],f=K(1-a/life),fade=b.kind==='chair'?K((life-a)/1.9):f**1.35,p=made(b)
  let chair=b.kind==='chair',shine=(R,al)=>{let e=g.createRadialGradient(X(b.x),Y(b.y),0,X(b.x),Y(b.y),R*s);e.addColorStop(0,ink);e.addColorStop(.45,ink+'55');e.addColorStop(1,ink+'00');g.globalAlpha=al;g.fillStyle=e;g.beginPath();g.arc(X(b.x),Y(b.y),R*s,0,TAU);g.fill()}
  shine(300*b.size,.34*K(a*5)*exp(-a*1.25)+(chair?.12*fade*K(a*3):0));if(a<.5)shine(80*b.size,.85*K(a*14)*exp(-a*8))
  let back=b.kind==='willow'?.24:chair?.04:.11,tick=floor(t*11),old=a>life*.55,split=p.inner??p.length
  for(let ring=0;ring<2;ring++){
   let lo=ring?split:0,hi=ring?p.length:split;if(lo>=hi)continue
   let [i1,i2]=ring?inks[(b.ink+2)%6]:[ink,core]
   for(let pass=0;pass<3;pass++){
    g.globalAlpha=fade*[.16,.7,1][pass];g.strokeStyle=pass===2?i2:i1;g.lineWidth=max(.8,[11,4.4,2][pass]*s*(chair?1.35:1)*(ring?.8:1));g.lineCap='round';g.beginPath()
    for(let i=lo;i<hi;i++){
     let q=p[i]; if(old&&(i*7+tick*5)%11<(chair?1:3)+4*(1-f))continue
     let [x,y]=where(b,q,a),[x0,y0]=where(b,q,max(0,a-back*(pass===2?.6:1)))
     if(hypot(x-x0,y-y0)<.5)x0-=.5
     g.moveTo(X(x0),Y(y0));g.lineTo(X(x),Y(y))
    }
    g.stroke()
   }
  }
 }
 g.globalAlpha=1
}
function fitText(g,text,size,wide,weight=500){
 g.font=`${weight} ${size}px Jost,Futura,"Century Gothic",sans-serif`;let w=g.measureText(text).width
 if(w>wide)g.font=`${weight} ${size*wide/w}px Jost,Futura,"Century Gothic",sans-serif`
}
// the card tied to the back of the chair, and a scarf if somebody left one
function extras(g,X,Y,s,o){
 g.save();g.translate(X(CHAIR),Y(774))
 if(o.scarf!=null){
  let [,a,b]=scarves[o.scarf];g.save();g.scale(s,s);g.translate(27,-34)
  g.fillStyle='#0004';g.beginPath();g.moveTo(-11,2);g.quadraticCurveTo(2,-7,15,2);g.lineTo(17,66);g.lineTo(-7,68);g.closePath();g.fill()
  g.fillStyle=a;g.beginPath();g.moveTo(-13,1);g.quadraticCurveTo(0,-9,13,1);g.quadraticCurveTo(16,30,14,62);g.lineTo(-9,64);g.quadraticCurveTo(-8,30,-13,1);g.fill()
  g.strokeStyle=b;g.lineWidth=3.2;g.beginPath();for(let y of [47,55])g.moveTo(-9.5,y+1),g.lineTo(14.4,y-.6);g.stroke()
  g.strokeStyle=a;g.lineWidth=1.3;g.beginPath();for(let x=-8;x<14;x+=3)g.moveTo(x,63),g.lineTo(x+.5,71);g.stroke()
  g.globalAlpha=.22;g.strokeStyle='#000';g.lineWidth=1.1;g.beginPath();for(let x of [-6,0,7])g.moveTo(x,-3),g.quadraticCurveTo(x+3,26,x+1.6,60);g.stroke();g.restore()
 }
 if(o.name){
  let w=70*s,h=42*s,dim=o.morning?1:.93
  g.rotate(-.03);g.strokeStyle='#d8c49a';g.lineWidth=max(.8,1.1*s);g.beginPath();g.moveTo(-w*.36,-h*.45);g.lineTo(-w*.2,-h*.98);g.moveTo(w*.36,-h*.45);g.lineTo(w*.2,-h*.98);g.stroke()
  g.fillStyle='#0005';g.fillRect(-w/2+2*s,-h/2+2.4*s,w,h);let p=g.createLinearGradient(0,-h/2,0,h/2);p.addColorStop(0,o.morning?'#fffdf6':'#f6e6c4');p.addColorStop(1,o.morning?'#f3ecdf':'#e4cd9f');g.fillStyle=p;g.fillRect(-w/2,-h/2,w,h)
  g.fillStyle='#2b1f16';g.globalAlpha=dim;g.textAlign='center';g.textBaseline='middle';fitText(g,o.name,25*s,w*.88);g.direction=G.way(o.name);g.fillText(o.name,0,h*.04)
 }
 g.restore()
}
/* o: x, y the middle of the view, s the size, light 0 at night and 1 in the morning, t the time in the show, show its rockets */
function scene(g,w,h,o){
 let {x,y,s,light=0}=o,X=a=>(a-x)*s+w/2,Y=b=>(b-y)*s+h/2
 g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle=light>.5?'#8fb0cd':'#0e1324';g.fillRect(0,0,w,h)
 let one=(n,a)=>{
  let i=pic[n]; if(!i.naturalWidth||a<=0)return
  g.globalAlpha=a;g.imageSmoothingQuality='high'
  let l=max(0,x-w/2/s),r=min(PW,x+w/2/s),t=max(-SKY,y-h/2/s),b=min(PH,y+h/2/s),k=i.naturalWidth/PW
  if(r>l&&b>t)g.drawImage(i,l*k,(t+SKY)*k,(r-l)*k,(b-t)*k,X(l),Y(t),(r-l)*s,(b-t)*s)
  let road=Y(PH)-1; if(road<h){let e=g.createLinearGradient(0,road,0,road+170*s);e.addColorStop(0,n==='night'?'#2d2927':'#6d6560');e.addColorStop(1,n==='night'?'#171517':'#544e4c');g.fillStyle=e;g.fillRect(0,road,w,h-road+1)}
 }
 one('night',light<1?1:0);one('morning',light);g.globalAlpha=1
 if(o.show){
  let dim=1-light
  if(dim>0){
   g.save();g.beginPath();g.moveTo(X(-50),Y(-3000));for(let [a,b] of roof)g.lineTo(X(a),Y(b));g.lineTo(X(PW+50),Y(-3000));g.closePath();g.clip();g.globalCompositeOperation='lighter';rockets(g,s,o.show,o.t,X,Y);g.restore()
   // and on the fronts of the houses, slowly, never a flash
   g.save();g.beginPath();g.moveTo(X(-50),Y(1900));for(let [a,b] of roof)g.lineTo(X(a),Y(b));g.lineTo(X(PW+50),Y(1900));g.closePath();g.clip();g.globalCompositeOperation='lighter'
   for(let b of o.show){let a=o.t-b.t; if(a<0||a>3)continue;let e=g.createRadialGradient(X(b.x),Y(560),0,X(b.x),Y(560),620*s);e.addColorStop(0,inks[b.ink][0]);e.addColorStop(1,inks[b.ink][0]+'00');g.globalAlpha=.2*b.size*ease(a*3.2)*exp(-a*1.4)*dim;g.fillStyle=e;g.fillRect(0,Y(300),w,h-Y(300))}
   g.restore()
  }
 }
 extras(g,X,Y,s,{...o,morning:light>.5})
}
// the show. the same one for everybody, and it knows when to stop
function program(len,seed=7){
 let r=rnd(seed),a=[],t=.4,i=0,kinds=['peony','willow','peony','ring','peony','willow']
 while(t<len-7){let x=mix(330,1180,r());if(i%3===0)x=mix(560,930,r());a.push({t,x,y:mix(20,190,r()),kind:kinds[i%6],ink:i===0?0:floor(r()*6),size:mix(.72,1.08,r()),seed:11+i,lean:mix(-60,60,r())});t+=mix(.55,1.5,r());i++}
 a.push({t:len-5.4,x:CHAIR,y:70,kind:'chair',ink:0,size:1.25,seed:5,lean:0})
 return a
}

/* ---- what you hear ---- */
let ac=null,muted=true,noise=null
function hiss(a){if(!noise||noise.sampleRate!==a.sampleRate){let n=a.sampleRate*2,b=a.createBuffer(1,n,a.sampleRate),x=b.getChannelData(0),r=rnd(3);for(let i=0;i<n;i++)x[i]=r()*2-1;noise=b}return noise}
function tone(a,out,t,hz,v,len,type='sine',to){let o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(hz,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len*.7);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0004,t+len);o.connect(g).connect(out);o.start(t);o.stop(t+len+.05)}
function puff(a,out,t,v,len,from,to,q=.7){let s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=hiss(a);s.loop=true;f.type='lowpass';f.Q.value=q;f.frequency.setValueAtTime(from,t);f.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0004,t+len);s.connect(f).connect(g).connect(out);s.start(t,random());s.stop(t+len+.05)}
function bang(a,out,t,b){
 let v=.55*b.size; tone(a,out,t+.1,86,v,.75,'sine',36);puff(a,out,t+.1,v*.42,.75,1500,130)
 if(b.kind!=='ring'){let r=rnd(b.seed+90);for(let i=0;i<(b.kind==='willow'?26:15);i++)puff(a,out,t+.55+r()*1.5,.05*r()+.018,.035,7000,2600)}
}
// an old tune, on a music box. everybody knows this one, or hums as if they did
const tune=[[1,60],[1.5,65],[.5,65],[1,65],[1,69],[1.5,67],[.5,65],[1,67],[1,69],[1.5,65],[.5,65],[1,69],[1,72],[3,74],[1,74],[1.5,72],[.5,69],[1,69],[1,65],[1.5,67],[.5,65],[1,67],[1,69],[1.5,65],[.5,62],[1,62],[1,60],[3.4,65]]
function box(a,out,t,beat,v,upto=99){let u=0;tune.slice(0,upto).forEach(([d,n],i)=>{let hz=440*2**((n+12-69)/12),q=t+u*beat;tone(a,out,q,hz,v,1.9);tone(a,out,q,hz*2.001,v*.32,1.1);tone(a,out,q,hz*4.02,v*.1,.4);if(i%4===1)tone(a,out,q,hz/4,v*.55,2.2);u+=d});return u*beat}
function bird(a,out,t,v=.05){let r=rnd(floor(t*10)+2);for(let i=0;i<4;i++){let q=t+i*.13;tone(a,out,q,2600+r()*900,v,.09,'sine',3300+r()*900)}}
function wakeSound(){
 try{
  if(!ac||ac.state==='closed'){ac=new(window.AudioContext||window.webkitAudioContext)();ac.bus=ac.createGain();ac.lid=ac.createDynamicsCompressor();ac.lid.threshold.value=-14;ac.bus.connect(ac.lid).connect(ac.destination)}
  if(ac.state!=='running')ac.resume().catch(()=>{})
 }catch{}
 return ac
}
const heard=()=>!muted&&ac&&ac.state==='running'
function hush(){if(ac){G.close(ac);ac=null}}
$('#sound').onclick=()=>{muted=!muted;asked=true;G.loud?.(!muted);muted?hush():wakeSound();mark();if(!muted&&stage==='show')soon=.05}
let asked=false
function mark(){let b=$('#sound');b.textContent=muted?'sound off':'sound on';b.setAttribute('aria-pressed',!muted)}

/* ---- where we're looking ---- */
let W=0,H=0,D=1,S=1,cam={x:CHAIR,y:812,s:0},go=null,stage='near',light=0,lit=null,show=null,showAt=0,soon=0,played=new Set,extra=[],card={to:'',from:'',line:''},origin='home',scarf=null,met=-1,tour=0,raf=0,last=0,drag=null,glide=0,talking=null
const size=()=>{let r=V.getBoundingClientRect();W=r.width||innerWidth;H=r.height||innerHeight;D=min(3,devicePixelRatio||1);if(W*H*D*D>4.2e6)D=Math.sqrt(4.2e6/(W*H));let w=round(W*D),h=round(H*D);if(V.width!==w||V.height!==h){V.width=w;V.height=h}S=max(W/PW,W<H?H*.00089:0)}
const edge=s=>[min(PW/2,W/2/s),max(PW/2,PW-W/2/s)]
const spot={
 near:()=>({x:CHAIR,y:795+.09*H/(S*2.1),s:S*2.1}),
 street:()=>({x:CHAIR,y:815+.035*H/S,s:S}),
 up:()=>({x:CHAIR,y:372-.2*H/S,s:S})
}
const place=()=>stage==='near'?spot.near():stage==='aloft'||stage==='show'?spot.up():spot.street()
function look(to,seconds=1.6){go={from:{...cam},to,at:now(),len:still.matches?.01:seconds};glide=0;wake()}
function lay(){size();let p=place();if(!go&&!drag){if(cam.s===0)cam={...p};else{let x=cam.x;cam={...p};if(stage==='street'||stage==='morning')cam.x=K(x,...edge(cam.s))}}else if(go)go.to={...p,x:go.to.x}
 if(cam.s===0)cam={...p}}
function wake(){if(!raf)raf=requestAnimationFrame(tick)}
function tick(){
 raf=0;let t=now(),d=min(.05,t-last||.016);last=t;let busy=false
 if(go){let u=K((t-go.at)/go.len),e=ease(u);cam={x:mix(go.from.x,go.to.x,e),y:mix(go.from.y,go.to.y,e),s:go.from.s*(go.to.s/go.from.s)**e};busy=true;if(u>=1)go=null}
 else if(tour){let u=(t-tour)/11,x=u<.32?mix(CHAIR,360,ease(u/.32)):u<.78?mix(360,1200,ease((u-.32)/.46)):mix(1200,CHAIR,ease((u-.78)/.22));cam.x=K(x,...edge(cam.s));busy=true;if(u>=1)tour=0}
 else if(abs(glide)>2&&!drag){cam.x=K(cam.x-glide*d/cam.s,...edge(cam.s));glide*=exp(-3.2*d);busy=true}
 if(lit){let u=K((t-lit.at)/lit.len);light=mix(lit.from,lit.to,ease(u));busy=true;if(u>=1)lit=null}
 let clock=show?t-showAt:0
 if(show){
  busy=true
  if(soon&&t>soon)soon=0
  for(let b of show.concat(extra)){let k=b.seed+'|'+b.t;if(!played.has(k)&&clock>b.t-.05){played.add(k);if(heard()&&clock<b.t+.4)bang(ac,ac.bus,ac.currentTime+.02,b)}}
  if(stage==='show'){
   if(clock>7&&!show.said){show.said=true;caption()}
   if(clock>show.len+.6)morning()
  }
  if(clock>show.len+9){show=null;extra=[]}
 }
 c.setTransform(D,0,0,D,0,0);scene(c,W,H,{...cam,light,show:show&&show.concat(extra),t:clock,name:card.to,scarf})
 if(talking)point()
 if(stage==='aloft')count()
 if(document.hidden)return
 if(busy)raf=requestAnimationFrame(tick);else if(stage==='aloft'&&eve()){clearTimeout(tick.id);tick.id=setTimeout(wake,200)}
}
addEventListener('resize',()=>{lay();wake()});window.visualViewport?.addEventListener('resize',()=>{lay();wake()})

/* ---- saying hello to the neighbors ---- */
const morningPeople=[[430,770,120,'shh.'],[745,822,60,'it’s still warm.']]
function crowd(){return light>.5?morningPeople:people}
function point(){
 let [x,y,r]=talking.p,a=(x-cam.x)*cam.s+W/2,b=(y-r-cam.y)*cam.s+H/2,w=say.offsetWidth,h=say.offsetHeight,l=K(a-w/2,8,max(8,W-w-8)),t=max(54,b-h-12)
 say.style.transform=`translate(${round(l)}px,${round(t)}px)`;say.style.setProperty('--tail',K(a-l,18,max(18,w-18))+'px')
}
function talk(p){
 clearTimeout(talk.id);talking={p};let s=p[3]
 if(s==='*'){let n=iso(card.to||'you');s=`${n}. ${n}. ${n}.`}
 say.textContent=s;say.className='on';point();wake()
 if(heard())tone(ac,ac.bus,ac.currentTime+.01,330+((p[0]*7)%240),.05,.16,'triangle')
 talk.id=setTimeout(()=>{say.className='';talking=null},1800+s.length*52)
}
const quietSay=()=>{clearTimeout(talk.id);say.className='';talking=null}
function hello(){
 let a=crowd();met=(met+1)%a.length;let p=a[met];tour=0
 look({x:K(p[0],...edge(S)),y:spot.street().y,s:S},.9);talk(p);M.scrollTop=0
}
V.addEventListener('pointerdown',e=>{
 if(e.button>0)return
 wakeIfAsked();tour=0;glide=0;drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx:cam.x,moved:false,lx:e.clientX,lt:now(),v:0};try{V.setPointerCapture(e.pointerId)}catch{}
})
V.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return
 let d=e.clientX-drag.x;if(!drag.moved&&hypot(d,e.clientY-drag.y)<9)return
 drag.moved=true
 if(stage==='street'||stage==='morning'){go=null;cam.x=K(drag.cx-d/cam.s,...edge(cam.s));let t=now();if(t>drag.lt)drag.v=mix(drag.v,(e.clientX-drag.lx)/(t-drag.lt),.5);drag.lx=e.clientX;drag.lt=t;wake()}
})
const drop=e=>{
 if(!drag||e.pointerId!==drag.id)return
 let d=drag;drag=null
 if(e.type==='pointercancel')return
 if(d.moved){if(now()-d.lt<.09&&!still.matches)glide=K(d.v,-1600,1600);wake();return}
 let r=V.getBoundingClientRect(),x=(e.clientX-r.left-W/2)/cam.s+cam.x,y=(e.clientY-r.top-H/2)/cam.s+cam.y
 tapped(x,y)
}
V.addEventListener('pointerup',drop);V.addEventListener('pointercancel',drop)
function tapped(x,y){
 if(stage==='show'){more(x,y);return}
 if(stage==='aloft'){if(y<330)more(x,y);return}
 if(stage==='near'){step2();return}
 let best=null,d=1e9;for(let p of crowd()){let q=hypot(x-p[0],y-p[1])/p[2];if(q<1.25&&q<d){d=q;best=p}}
 if(best)talk(best);else quietSay()
}
// one of your own, wherever you put a finger
function more(x,y){
 if(!show){show=[];show.len=1e9;showAt=now();played.clear()}
 let t=now()-showAt+.02,k=['peony','ring','willow'][extra.length%3]
 if(extra.length>40)extra.splice(0,20)
 extra.push({t,x:K(x,60,1476),y:min(y,290),kind:k,ink:floor(random()*6),size:mix(.6,.95,random()),seed:200+floor(random()*9e5),lean:0});wake()
}
V.addEventListener('keydown',e=>{
 let k=e.key
 if((k==='ArrowLeft'||k==='ArrowRight')&&(stage==='street'||stage==='morning')){e.preventDefault();tour=0;look({x:K(cam.x+(k==='ArrowLeft'?-190:190),...edge(S)),y:spot.street().y,s:S},.35)}
 else if(k==='Enter'||k===' '){e.preventDefault();wakeIfAsked();if(stage==='street'||stage==='morning')hello();else tapped(CHAIR+(random()-.5)*700,mix(20,230,random()))}
})

/* ---- one thing after another ---- */
const button=(s,does,gold)=>{let b=el('button');b.type='button';b.textContent=s;b.onclick=does;if(gold)b.className='gold';return b}
function words(title,p='',tip='',...b){
 T.textContent=title;P.textContent=p;$('#tip').textContent=tip;B.replaceChildren(...b);B.hidden=!b.length;$('#post').hidden=true;M.className='';M.scrollTop=0
}
const from=()=>card.from?'— '+iso(card.from):''
const wakeIfAsked=()=>{if(!asked){asked=true;muted=false;mark()}if(!muted)wakeSound()}
const act=f=>()=>{wakeIfAsked();f()}
function step1(){
 stage='near';light=0;lit=null;show=null;extra=[];tour=0;quietSay();lay();cam={...spot.near()}
 if(origin==='home')words('we saved you a chair','everybody’s coming out to look at the sky. there’s one chair left, and it’s facing you.','',button('come and see',act(step2),true),button('save one for somebody',openMaker))
 else words(put('this one’s yours, {name}.',{name:iso(card.to||'you')}),card.from?put('{name} saved it for you.',{name:iso(card.from)}):'somebody saved it for you.','',button('come and see',act(step2),true))
 wake()
}
function step2(){
 stage='street';met=-1;look(spot.street(),1.9);if(!still.matches)setTimeout(()=>{if(stage==='street'&&!drag&&met<0&&!go)tour=now(),wake()},2100)
 let b=[button('sit down',act(step3),true),button('say hello to everybody',act(hello))]
 if(origin==='home')b.push(button('save one for somebody',openMaker))
 words(card.line||'everybody’s here but you.',from(),'tap anybody. they’ve been out here for a while.',...b)
}
const next=()=>{let d=new Date;return new Date(d.getFullYear()+1,0,1)}
const eve=()=>{let d=new Date;return d.getMonth()===11&&d.getDate()===31&&d.getHours()>=17}
const newyear=()=>{let d=new Date;return d.getMonth()===0&&d.getDate()===1&&d.getHours()>=5||d.getMonth()===0&&d.getDate()===2&&d.getHours()<5}
let counted=''
function count(){
 if(!eve()){return}
 let left=(next()-Date.now())/1000,n=left>90?ceilMinutes(left):left>60?'a minute and a bit.':left>1?String(Math.ceil(left)):''
 if(left<=0)return
 if(n!==counted){counted=n;T.textContent=left<=60?n:put('it’s {time} where you are.',{time:new Intl.DateTimeFormat(here,{hour:'numeric',minute:'2-digit'}).format(new Date)});P.textContent=left<=60?'':n;if(left<=10&&heard())tone(ac,ac.bus,ac.currentTime+.01,880,.12,.12,'triangle')}
}
const ceilMinutes=s=>{let m=round(s/60);return m>=120?put('about {n} hours to go. we’ll wait with you.',{n:round(m/60)}):put('{n} minutes to go. we’ll wait with you.',{n:m})}
function step3(){
 stage='aloft';tour=0;quietSay();look(spot.up(),still.matches?.01:2.6);counted=''
 words(eve()?'…':'comfortable?',eve()?'':'it’s midnight whenever you say it is.','',button('make it midnight',act(step4),true),button('look at the street',act(step2)))
 if(heard())puff(ac,ac.bus,ac.currentTime+.05,.06,.3,900,240)
}
function step4(){
 stage='show';tour=0;quietSay();if(hypot(cam.y-spot.up().y,0)>4)look(spot.up(),1.4)
 let len=30;show=program(len,origin==='home'?7:1+(G.letters(card.to).length*37+(card.to.codePointAt(0)||0))%997);show.len=len;showAt=now();extra=[];played.clear();light=0;lit=null
 M.className='quiet';T.textContent='happy new year.';P.textContent='';$('#tip').textContent='';B.replaceChildren();V.focus({preventScroll:true})
 if(heard())box(ac,ac.bus,ac.currentTime+4,.86,.085)
 wake()
}
function caption(){
 let d=new Date,near=d.getMonth()===11&&d.getDate()>25||d.getMonth()===0&&d.getDate()<8,n=card.to&&origin!=='home'?iso(card.to):''
 words(near?n?put('happy new year, {name}.',{name:n}):'happy new year.':n?put('there you are, {name}.',{name:n}):'there you are.','','tap the sky for more of them.',button('and in the morning?',act(morning)))
}
function morning(){
 if(stage==='morning')return
 stage='morning';met=-1;quietSay();lit={from:light,to:1,at:now(),len:still.matches?1:7};look(spot.street(),still.matches?.01:6)
 if(heard()){for(let i=0;i<4;i++)bird(ac,ac.bus,ac.currentTime+4+i*1.7)}
 dawn()
}
function dawn(){
 let n=origin!=='home'&&card.to?put('good morning, {name}.',{name:iso(card.to)}):'good morning.',b=[]
 if(origin==='sent')b.push(button(card.from?put('tell {name} you came',{name:iso(card.from)}):'tell them you came',openCoat,true))
 b.push(button('save one for somebody',openMaker,origin==='home'),button('again',act(()=>{light=0;step3()})))
 words(n,card.line?card.line+(card.from?' '+from():''):'nobody’s moved your chair.',card.line?'nobody’s moved your chair.':'',...b)
}

/* ---- saving one for somebody ---- */
const Q=$('#maker'),choices=[]
let picked=0,file=null,job=null
lines.forEach((s,i)=>{let b=button(s,()=>{picked=i;$('#own').value='';press()});choices.push(b);$('#lines').append(b)})
const press=()=>choices.forEach((b,i)=>b.setAttribute('aria-pressed',i===picked&&!$('#own').value.trim()))
$('#own').oninput=press;$('#to').oninput=()=>{$('#error').textContent=''}
for(const [q,n] of [['#to',16],['#from',16],['#own',80],['#note',40]]){let e=$(q);e.addEventListener('change',()=>{e.value=tidy(e.value,n)})}
G.fit(Q);G.fit($('#coat'))
function openMaker(){press();$('#error').textContent='';job?.abort();Q.showModal();if(!matchMedia('(any-pointer:coarse)').matches)$('#to').focus()}
$('#back').onclick=()=>Q.close()
$('#card').onsubmit=e=>{e.preventDefault();$('#save').click()}
$('#save').onclick=()=>{
 let to=tidy($('#to').value,16)
 if(!to){$('#error').textContent='it needs a name on it.';$('#to').focus();return}
 card={to,from:tidy($('#from').value,16),line:tidy($('#own').value,80)||lines[picked]}
 origin='made';scarf=null;file=null;Q.close();result()
}
const link=()=>location.origin+'/yourchair/you/#'+G.write(['c',card.to,card.from,card.line])
function result(){
 stage='near';light=0;lit=null;show=null;tour=0;quietSay();size();cam={...spot.near()};wake()
 words(put('that one’s {name}’s now.',{name:iso(card.to)}),card.line+(card.from?' '+from():''));$('#post').hidden=false;I.textContent='';$('#link').hidden=true;F.textContent='as a video';T.focus({preventScroll:true})
 try{history.replaceState(null,'',home)}catch{}
}
$('#change').onclick=()=>{$('#to').value=card.to;$('#from').value=card.from;if(!lines.includes(card.line))$('#own').value=card.line;openMaker()}
$('#send').onclick=()=>G.send(link(),{info:I,box:$('#link')})

/* ---- and leaving something on it ---- */
let color=0
scarves.forEach(([n,a],i)=>{let b=el('button');b.type='button';b.style.setProperty('--c',a);b.setAttribute('aria-label',n);b.onclick=()=>{color=i;dye()};$('#colors').append(b)})
const dye=()=>[...$('#colors').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===color))
function openCoat(){dye();$('#status2').textContent='';$('#link2').hidden=true;$('#coat').showModal()}
$('#backcoat').onclick=()=>$('#coat').close()
$('#leave').onclick=()=>{scarf=color;wake();G.send(location.origin+'/yourchair/you/#'+G.write(['r',card.to,card.from,card.line,color,tidy($('#note').value,40)]),{info:$('#status2'),box:$('#link2')})}

/* ---- the whole evening in sixteen seconds ---- */
const seconds=16
function movie(g,t,q){
 let w=864,h=1080,s=.98,sky={x:CHAIR,y:372-.27*h/s,s},st={x:CHAIR,y:800,s},near={x:CHAIR,y:800,s:2.3},a
 if(t<3){let u=t/3;a={...near,s:mix(2.15,2.45,u)}}
 else if(t<4.4){let u=ease((t-3)/1.4);a={x:CHAIR,y:800,s:2.45*(s/2.45)**u}}
 else if(t<6.4){let u=ease((t-4.4)/2);a={x:mix(CHAIR,545,sin(u*PI)*.9),y:800,s}}
 else if(t<7.8){let u=ease((t-6.4)/1.4);a={x:CHAIR,y:mix(800,sky.y,u),s}}
 else if(t<12.4)a=sky
 else{let u=ease((t-12.4)/1.7);a={x:CHAIR,y:mix(sky.y,790,u),s:mix(s,1.25,u)}}
 let light=ease((t-12.2)/1.5);scene(g,w,h,{...a,light,name:q.to,show:reel,t:t-7.6})
 let text=(s,y,size,al,most=2)=>{if(al<=0)return;g.save();g.globalAlpha=al;g.fillStyle='#fff6e3';g.shadowColor='#000c';g.shadowBlur=14;g.textAlign='center';g.textBaseline='alphabetic';g.font=`400 ${size}px Jost,Futura,"Century Gothic",sans-serif`;let r=G.fold(s,26,most);r.forEach((x,i)=>{g.save();let m=g.measureText(x).width;if(m>780){g.translate(432,0);g.scale(780/m,1);g.translate(-432,0)}g.direction=G.way(s);g.fillText(x,432,y+(i-r.length+1)*size*1.16);g.restore()});g.restore()}
 let band=(al,y)=>{let e=g.createLinearGradient(0,y,0,1080);e.addColorStop(0,'#0d0f1a00');e.addColorStop(1,'#0d0f1ae0');g.globalAlpha=al;g.fillStyle=e;g.fillRect(0,y,w,1080-y);g.globalAlpha=1}
 band(1-ease((t-6)/.7)+ease((t-12.9)/.8),700)
 text('we saved you a chair.',995,64,ease(t/.5)*(1-ease((t-5.9)/.5)))
 text(q.line,q.from?962:995,50,ease((t-13)/.8));if(q.from)text('— '+q.from,1030,36,ease((t-13.3)/.8),1)
}
const reel=[{t:.5,x:640,y:40,kind:'peony',ink:0,size:.95,seed:21,lean:-40},{t:1.05,x:905,y:110,kind:'ring',ink:2,size:.85,seed:22,lean:30},{t:1.6,x:520,y:120,kind:'willow',ink:1,size:.8,seed:23,lean:20},{t:1.95,x:1000,y:20,kind:'peony',ink:3,size:.9,seed:24,lean:-20},{t:2.75,x:CHAIR,y:20,kind:'chair',ink:0,size:1.1,seed:5,lean:0}]
async function track(){
 let O=window.OfflineAudioContext||window.webkitOfflineAudioContext,a=new O(1,48000*seconds,48000),out=a.createGain(),lid=a.createDynamicsCompressor();lid.threshold.value=-14;out.gain.value=1.25;out.connect(lid).connect(a.destination)
 box(a,out,.35,.42,.12,14);puff(a,out,6.5,.06,.4,900,240);for(let b of reel)bang(a,out,7.6+b.t,b);bird(a,out,13.3,.07);bird(a,out,14.6,.06)
 return a.startRendering()
}
async function shareFile(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 let a=el('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);I.textContent='nothing saved? open this page in your browser.'
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(file)return shareFile(file)
 let q={...card},me=job=new AbortController,signal=me.signal,rest=[...$('#post').querySelectorAll('button')].filter(b=>b!==F)
 rest.forEach(b=>b.disabled=true);I.textContent=''
 let on=x=>{if(job===me)F.textContent=put('cancel · {n}%',{n:round(K(x)*100)})}
 on(0)
 try{
  let m=await import('/weightless/movie.js'),sound=null,spec={width:864,height:1080,fps:30,bitrate:4800000}
  await Promise.all([document.fonts?.ready,...Object.values(pic).map(i=>i.decode?.().catch(()=>{}))])
  try{sound=await track();if(!(await m.canFilm({...spec,sound})).ok)sound=null}catch{sound=null}
  if(!sound&&!(await m.canFilm({...spec,sound:false})).ok)throw 0
  let out=await m.film({...spec,seconds,signal,sound,onProgress:on,draw:(g,t)=>movie(g,t,q)})
  if(!signal.aborted){file=new File([out.blob],out.blob.type.startsWith('video/webm')?'your-chair.webm':'your-chair.mp4',{type:out.blob.type});if(!sound)I.textContent='video without sound'}
 }catch{if(!signal.aborted)I.textContent='no video this time. try the link.'}
 finally{if(job===me){job=null;rest.forEach(b=>b.disabled=false);F.textContent=file?'send it or save it':'as a video'}}
}

/* ---- opening the door ---- */
function open(){
 job?.abort();Q.open&&Q.close();$('#coat').open&&$('#coat').close();$('#bad').textContent='';card={to:'',from:'',line:''};scarf=null;origin='home';$('#post').hidden=true
 if(location.hash.length>1||/\/you\/?$/.test(location.pathname)){
  try{
   let a=G.read(),s=(x,n)=>{if(typeof x!=='string'||tidy(x,n)!==x)throw 0;return x}
   if(!Array.isArray(a)||!['c','r'].includes(a[0])||a.length!==(a[0]==='c'?4:6))throw 0
   card={to:s(a[1],16),from:s(a[2],16),line:s(a[3],80)};if(!card.to||!card.line)throw 0
   origin='sent'
   if(a[0]==='r'){
    if(!(Number.isInteger(a[4])&&scarves[a[4]]))throw 0
    let note=s(a[5],40);origin='back';scarf=a[4];stage='morning';light=1;lit=null;show=null;size();cam={...spot.street()};wake()
    words(put('{name} came.',{name:iso(card.to)}),note||'they left their scarf on the chair.',note?'they left their scarf on the chair.':'',button('look closer',()=>look({...spot.near()},1.4),true),button('save one for somebody',openMaker));return
   }
   if(newyear()){stage='morning';light=1;lit=null;show=null;size();cam={...spot.street()};wake();dawn();B.append(button('what did i miss?',act(()=>{light=0;step4()})));return}
  }catch{card={to:'',from:'',line:''};scarf=null;origin='home';step1();$('#bad').textContent='part of this link is missing, so we don’t know whose chair it is. please ask for the whole link again.';return}
 }
 step1()
}
G.nap(()=>{cancelAnimationFrame(raf);raf=0;hush()},gap=>{if(show)showAt+=gap;if(go)go.at+=gap;if(lit)lit.at+=gap;if(tour)tour+=gap;if(!muted)wakeSound();midnight();wake()})
// the real one, by the clock on this phone, wherever they've got to
function midnight(){
 clearTimeout(midnight.id);if(!eve())return
 midnight.id=setTimeout(()=>{if(document.hidden||$('dialog[open]')||job)return;if(['near','street','aloft'].includes(stage)&&origin!=='made')step4()},max(0,next()-Date.now())+80)
}
addEventListener('hashchange',open)
document.fonts?.load?.('500 20px Jost').then(wake).catch(()=>{});document.fonts?.ready?.then(wake)
window.YOURCHAIR={draw:(g,w,h,o)=>scene(g,w,h,{x:CHAIR,y:800,s:.98,...o}),movie:(g,t)=>movie(g,t,{to:'mo',from:'sam',line:lines[0]}),seconds,ready:()=>Promise.all(Object.values(pic).map(i=>i.decode()))}
mark();size();open();midnight()
})()
