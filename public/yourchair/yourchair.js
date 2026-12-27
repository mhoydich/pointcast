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
for(const n in pic)pic[n].onload=()=>wake()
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
[645,690,46,'i’ve counted the sofa twice.'],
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
const lines=['i saved you the one with the view.','wherever you are tonight, this one’s yours.','i saw the sky and thought of you.','there’s a blanket. and soup.','we can just sit. we don’t have to talk.','happy new year. i kept you the good chair.']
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
function rockets(g,s,list,t,X,Y,opacity){
 for(let b of list){
  let a=t-b.t; if(a<-1.15||a>lasts[b.kind])continue
  let [ink,core]=inks[b.ink]
  if(a<0){ // on its way up
   let u=1+a/1.15,y=mix(430,b.y,1-(1-u)**2.2),x=b.x+(1-u)*b.lean
   g.globalAlpha=.22*opacity*ease((1-u)*4);g.strokeStyle='#ffd9a0';g.lineWidth=1.7*s;g.lineCap='round';g.beginPath();g.moveTo(X(x+b.lean*.05),Y(y+26*(1-u)+5));g.lineTo(X(x),Y(y));g.stroke();continue
  }
  let life=lasts[b.kind],f=K(1-a/life),fade=b.kind==='chair'?K((life-a)/1.9):f**1.35,p=made(b)
  let chair=b.kind==='chair',shine=(R,al)=>{let e=g.createRadialGradient(X(b.x),Y(b.y),0,X(b.x),Y(b.y),R*s);e.addColorStop(0,ink);e.addColorStop(.45,ink+'55');e.addColorStop(1,ink+'00');g.globalAlpha=al*opacity;g.fillStyle=e;g.beginPath();g.arc(X(b.x),Y(b.y),R*s,0,TAU);g.fill()}
  shine(300*b.size,ease(a/.28)*(.34*exp(-a*1.25)+(chair?.12*fade:0)))
  fade*=ease(a/(chair?.74:.26))
  let split=p.inner??p.length
  for(let ring=0;ring<2;ring++){
   let lo=ring?split:0,hi=ring?p.length:split;if(lo>=hi)continue
   let [i1,i2]=ring?inks[(b.ink+2)%6]:[ink,core]
   for(let slice=0;slice<(chair?1:4);slice++){
    let bloom=chair?1:ease((a-slice*(b.kind==='willow'?.29:.105))/.3)
    if(!bloom)break
    for(let pass=0;pass<3;pass++){
    g.globalAlpha=bloom*fade*opacity*(chair?[.16,.7,1]:[.05,.3,.7])[pass];g.strokeStyle=pass===2?i2:i1;g.lineWidth=max(.65,(chair?[15,6,3]:[7,2.25,1.15])[pass]*s*(ring?.8:1));g.lineCap='round';g.beginPath()
    for(let i=lo;i<hi;i++){
     let q=p[i]
     if(chair){
      let x=X(b.x+q[0]),y=Y(b.y+q[1])
      g.moveTo(x,y);g.lineTo(x+.5*s,y)
      continue
     }
     // Extend a fixed arc. Each spark leaves its light on the same path.
     let willow=b.kind==='willow'
     let start=(ring?.05:.17)+q[2]*.31,end=willow?1.04:.87
     let bend=willow?230:42
     let x=t=>X(b.x+q[0]*t),y=t=>Y(b.y+q[1]*t+bend*t*t)
     let stop=mix(start,end,(slice+1)/4),from=mix(start,end,slice/4)
     g.moveTo(x(from),y(from))
     g.quadraticCurveTo(x((from+stop)/2),Y(b.y+q[1]*(from+stop)/2+bend*from*stop),x(stop),y(stop))
    }
     g.stroke()
    }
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
 g.save();g.translate(X(CHAIR),Y(768))
 if(o.scarf!=null){
  let [,a,b]=scarves[o.scarf];g.save();g.scale(s,s);g.translate(27,-28)
  g.fillStyle='#0004';g.beginPath();g.moveTo(-11,2);g.quadraticCurveTo(2,-7,15,2);g.lineTo(17,66);g.lineTo(-7,68);g.closePath();g.fill()
  g.fillStyle=a;g.beginPath();g.moveTo(-13,1);g.quadraticCurveTo(0,-9,13,1);g.quadraticCurveTo(16,30,14,62);g.lineTo(-9,64);g.quadraticCurveTo(-8,30,-13,1);g.fill()
  g.strokeStyle=b;g.lineWidth=3.2;g.beginPath();for(let y of [47,55])g.moveTo(-9.5,y+1),g.lineTo(14.4,y-.6);g.stroke()
  g.strokeStyle=a;g.lineWidth=1.3;g.beginPath();for(let x=-8;x<14;x+=3)g.moveTo(x,63),g.lineTo(x+.5,71);g.stroke()
  g.globalAlpha=.22;g.strokeStyle='#000';g.lineWidth=1.1;g.beginPath();for(let x of [-6,0,7])g.moveTo(x,-3),g.quadraticCurveTo(x+3,26,x+1.6,60);g.stroke();g.restore()
 }
 g.restore();if(!o.name)return
 for(let [cy,al,am] of [[768,1-o.light,0],[850,o.light,1]]){
  if(al<=0)continue
  let w=70*s,h=42*s;g.save();g.globalAlpha=al;g.translate(X(CHAIR),Y(cy))
  g.rotate(am?.02:-.03);g.strokeStyle=am?'#a08c66':'#d8c49a';g.lineWidth=max(.8,1.1*s);g.beginPath();g.moveTo(-w*.36,-h*.45);g.lineTo(-w*.2,-h*(am?.62:.98));g.moveTo(w*.36,-h*.45);g.lineTo(w*.2,-h*(am?.62:.98));g.stroke()
  g.fillStyle='#0005';g.fillRect(-w/2+2*s,-h/2+2.4*s,w,h);let p=g.createLinearGradient(0,-h/2,0,h/2);p.addColorStop(0,am?'#f3ece8':'#f6e6c4');p.addColorStop(1,am?'#ddd3d2':'#e4cd9f');g.fillStyle=p;g.fillRect(-w/2,-h/2,w,h)
  g.fillStyle='#2b1f16';g.textAlign='center';g.textBaseline='middle';fitText(g,o.name,25*s,w*.88);g.direction=G.way(o.name);g.fillText(o.name,0,h*.04);g.restore()
 }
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
  let road=Y(PH)-1; if(road<h){let e=g.createLinearGradient(0,road,0,road+170*s);e.addColorStop(0,n==='night'?'#2f2b2a':'#383642');e.addColorStop(1,n==='night'?'#171517':'#24232c');g.fillStyle=e;g.fillRect(0,road,w,h-road+1)}
 }
 one('night',light<1||!pic.morning.naturalWidth?1:0);one('morning',light);g.globalAlpha=1
 if(o.show){
  let dim=1-light
  if(dim>0){
   g.save();g.beginPath();g.moveTo(X(-50),Y(-3000));for(let [a,b] of roof)g.lineTo(X(a),Y(b));g.lineTo(X(PW+50),Y(-3000));g.closePath();g.clip();g.globalCompositeOperation='lighter';rockets(g,s,o.show,o.t,X,Y,dim);g.restore()
   // and on the fronts of the houses, slowly, never a flash
   g.save();g.beginPath();g.moveTo(X(-50),Y(1900));for(let [a,b] of roof)g.lineTo(X(a),Y(b));g.lineTo(X(PW+50),Y(1900));g.closePath();g.clip();g.globalCompositeOperation='lighter'
   for(let b of o.show){let a=o.t-b.t; if(a<0||a>3)continue;let e=g.createRadialGradient(X(b.x),Y(560),0,X(b.x),Y(560),620*s);e.addColorStop(0,inks[b.ink][0]);e.addColorStop(1,inks[b.ink][0]+'00');g.globalAlpha=.2*b.size*ease(a*3.2)*exp(-a*1.4)*dim;g.fillStyle=e;g.fillRect(0,Y(300),w,h-Y(300))}
   g.restore()
  }
 }
 extras(g,X,Y,s,{...o,light})
}
// the show. the same one for everybody, and it knows when to stop
function program(len,seed=7){
 let r=rnd(seed),a=[],span=K(W/2/S*.78,150,430),t=.4,i=0,kinds=['peony','willow','peony','ring','peony','willow']
 while(t<len-7){let x=CHAIR+mix(-span,span,r())*(i%3?1:.5);a.push({t,x,y:mix(20,190,r()),kind:kinds[i%6],ink:i===0?0:floor(r()*6),size:mix(.72,1.08,r()),seed:11+i,lean:mix(-60,60,r())});t+=mix(.6,1.5,r());i++}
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
function box(a,out,t,beat,v,upto=99){let u=0;tune.slice(0,upto).forEach(([d,n],i)=>{let hz=440*2**((n+12-69)/12),q=t+u*beat;if(q<a.currentTime){u+=d;return}tone(a,out,q,hz,v,1.9);tone(a,out,q,hz*2.001,v*.32,1.1);tone(a,out,q,hz*4.02,v*.1,.4);if(i%4===1)tone(a,out,q,hz/4,v*.55,2.2);u+=d});return u*beat}
function bird(a,out,t,v=.05){let r=rnd(floor(t*10)+2);for(let i=0;i<4;i++){let q=t+i*.13;tone(a,out,q,2600+r()*900,v,.09,'sine',3300+r()*900)}}
let retry=false
function clearScore(){
 if(!heard())return
 ac.bus.disconnect();ac.bus=ac.createGain();ac.bus.connect(ac.lid);ac.score=null
}
function music(){
 if(!heard()||stage!=='show'||!show||still.matches||ac.score===show)return
 ac.score=show
 box(ac,ac.bus,ac.currentTime+4-(now()-showAt),.86,.085)
}
function wakeSound(){
 if(muted||asleep||document.hidden)return
 if(heard())return ac
 hush()
 let a
 function fail(){
  if(ac!==a&&ac)return
  hush();retry=true;mark()
 }
 try{
  G.loud(true)
  a=ac=new(window.AudioContext||window.webkitAudioContext)()
  a.bus=a.createGain();a.lid=a.createDynamicsCompressor();a.lid.threshold.value=-14
  a.bus.connect(a.lid).connect(a.destination)
  function check(){
   if(ac!==a)return
   if(a.state==='running'){retry=false;mark();music()}
   else if(a.state==='interrupted'||a.state==='closed')fail()
  }
  a.onstatechange=()=>{
   if(a===ac&&a.state==='suspended'){fail();return}
   check()
  }
  a.resume().then(check,()=>{if(ac===a)fail()})
  check()
  setTimeout(()=>{if(ac===a&&a.state!=='running')fail()},850)
 }catch{fail()}
 return ac
}
function heard(){return !muted&&ac&&ac.state==='running'}
function hush(){let a=ac;ac=null;G.close(a);G.loud(false)}
$('#sound').onclick=()=>{
 if(heard()){muted=true;retry=false;hush()}
 else{muted=false;retry=false;wakeSound()}
 mark()
}
function mark(){let b=$('#sound');b.textContent=retry?'retry sound':muted?'sound off':'sound on';b.setAttribute('aria-pressed',!!heard())}

/* ---- where we're looking ---- */
let W=0,H=0,D=1,S=1,cam={x:CHAIR,y:812,s:0},go=null,stage='near',light=0,lit=null,show=null,showAt=0,soon=0,played=new Set,extra=[],card={to:'',from:'',line:''},origin='home',scarf=null,met=-1,tour=0,raf=0,last=0,drag=null,glide=0,talking=null
const size=()=>{let r=V.getBoundingClientRect();W=r.width||innerWidth;H=r.height||innerHeight;D=min(3,devicePixelRatio||1);if(W*H*D*D>4.2e6)D=Math.sqrt(4.2e6/(W*H));let w=round(W*D),h=round(H*D);if(V.width!==w||V.height!==h){V.width=w;V.height=h}S=max(W/PW,min(H*.00089,max(1,room()-$('header').offsetHeight)/495))}
const edge=s=>[min(PW/2,W/2/s),max(PW/2,PW-W/2/s)]
// the curb goes just above the words, however many there are; when we look up, the roofs do. on its side the phone has the words beside the picture
const side=()=>W<document.documentElement.clientWidth-2
const room=()=>side()?H:.6*H
const clear=()=>side()?H-12:H-M.offsetHeight+6
const at=(z,row,y)=>({x:K(CHAIR,...edge(z)),y:row-(y-H/2)/z,s:z})
const spot={
 near:()=>at(S*(W>H?1.9:2.1),905,min((side()?.94:.68)*H,clear())),
 street:()=>at(S,905,min((side()?.84:.55)*H,clear())),
 up:()=>at(S,372,min((side()?.8:.72)*H,clear()-26))
}
const place=()=>stage==='near'?spot.near():stage==='aloft'||stage==='show'?spot.up():spot.street()
function look(to,seconds=1.6){
 glide=0
 if(still.matches){cam={...to};go=null}
 else go={from:{...cam},to,at:now(),len:seconds}
 wake()
}
still.onchange=()=>{
 clearTimeout(walk);tour=glide=0
 if(go){cam=go.to;go=null}
 if(lit){light=lit.to;lit=null}
 if(stage==='show'){
  if(still.matches)clearScore()
  if(!still.matches)showAt=now()-show.len+3.6
  show.said=true;caption()
 }else{show=null;extra=[]}
 wake()
}
function lay(){
 size()
 let p=place()
 if(go){go.to={...p,x:K(go.to.x,...edge(p.s))};return}
 if(cam.s&&(stage==='street'||stage==='morning'))p.x=K(cam.x,...edge(p.s))
 cam=p
}
function wake(){if(!raf)raf=requestAnimationFrame(tick)}
function tick(){
 raf=0;let t=now(),d=min(.05,t-last||.016);last=t;let busy=false
 if(go){let u=K((t-go.at)/go.len),e=ease(u);cam={x:mix(go.from.x,go.to.x,e),y:mix(go.from.y,go.to.y,e),s:go.from.s*(go.to.s/go.from.s)**e};busy=true;if(u>=1)go=null}
 else if(tour){let u=(t-tour)/11,x=u<.32?mix(CHAIR,360,ease(u/.32)):u<.78?mix(360,1200,ease((u-.32)/.46)):mix(1200,CHAIR,ease((u-.78)/.22));cam.x=K(x,...edge(cam.s));busy=true;if(u>=1)tour=0}
 else if(abs(glide)>2&&!drag){cam.x=K(cam.x-glide*d/cam.s,...edge(cam.s));glide*=exp(-3.2*d);busy=true}
 if(lit){let u=K((t-lit.at)/lit.len);light=mix(lit.from,lit.to,ease(u));busy=true;if(u>=1){lit=null;if(stage==='morning'){show=null;extra=[]}}}
 let clock=show?t-showAt:0
 if(show&&stage==='show'&&still.matches)clock=show.len-3.6
 else if(show){
  busy=true
  if(soon&&t>soon)soon=0
  for(let b of show.concat(extra)){let k=b.seed+'|'+b.t;if(!played.has(k)&&clock>b.t-.05){played.add(k);if(heard()&&clock<b.t+.4)bang(ac,ac.bus,ac.currentTime+.02,b)}}
  if(stage==='show'){
   if(clock>7&&!show.said){show.said=true;caption()}
   if(clock>=show.len-9.4&&!show.finale){show.finale=true;$('#tip').textContent=''}
   if(clock>=show.len-4.6&&!show.chair){
    show.chair=true
    $('#tip').textContent=here.startsWith('es')?'el último fuego artificial dibuja una silla.':'the last firework is a chair.'
   }
   if(clock>show.len+.6)morning()
  }
  if(clock>show.len+9){show=null;extra=[]}
 }
 c.setTransform(D,0,0,D,0,0);scene(c,W,H,{...cam,light,show:show&&show.concat(extra),t:clock,name:card.to,scarf})
 if(talking)point()
 if(stage==='show'&&show&&(still.matches||show.chair)&&!show.read){
  show.read=true;$('#news').textContent=T.textContent+' '+$('#tip').textContent
 }
 if(busy&&!document.hidden&&!asleep)wake()
}
function resize(){drag=null;glide=0;lay();wake()}
addEventListener('resize',resize);window.visualViewport?.addEventListener('resize',resize)

/* ---- saying hello to the neighbors ---- */
const morningPeople=[
[105,822,58,'happy new year. i’m just off.'],
[400,752,135,'shh.'],
[748,806,58,'same spot. same view.'],
[817,470,46,'somebody’s put the kettle on.'],
[965,850,34,'it was a very good party.'],
[1110,800,76,'they’re sitting together now.'],
[1212,745,46,'nobody’s taken the lamp in. it can stay on.'],
[1440,715,105,'zzz.']]
const also={
 0:[[122,471,25]],1:[[49,711,34],[70,817,56]],2:[[169,682,23]],3:[[177,521,20]],
 4:[[253,455,32]],5:[[271,654,49],[244,803,62],[367,731,69],[465,757,60]],
 7:[[332,609,27],[369,614,17]],8:[[444,456,31]],10:[[429,665,16],[493,665,17]],
 12:[[519,650,26]],13:[[571,703,47],[620,818,50],[523,796,35]],14:[[645,448,21]],
 15:[[638,643,29]],16:[[726,470,25]],17:[[741,625,21]],18:[[745,755,42],[745,885,24]],
 20:[[813,446,22]],21:[[885,740,30],[836,801,27]],22:[[896,473,17]],
 27:[[1003,828,24],[1055,824,25]],28:[[1033,661,25]],30:[[1084,575,22]],
 32:[[1096,688,20]],33:[[1107,456,20],[1133,464,17]],34:[[1178,673,36],[1206,711,29],[1166,811,37]],
 35:[[1208,577,21]],37:[[1290,606,55],[1300,722,40]],39:[[1352,736,36],[1363,819,53]],
 40:[[1399,568,41],[1439,628,39],[1470,748,61]],41:[[1434,475,28]]
}
function crowd(){return stage==='morning'?morningPeople:people}
function point(){
 let [x,y,r]=talking.p,a=(x-cam.x)*cam.s+W/2,b=(y-r-cam.y)*cam.s+H/2,w=say.offsetWidth,h=say.offsetHeight,l=K(a-w/2,8,max(8,W-w-8)),t=max(54,b-h-12)
 if(say.scrollHeight>h&&!say.classList.contains('overflow')){say.classList.add('overflow');return point()}
 say.style.transform='translate('+round(l)+'px,'+round(min(t,max(4,H-h-8)))+'px)'
}
const names=["the tortoise", "the goose on the left", "the snail", "the magpie", "the stork", "the bear", "the badger", "the pelican", "the swan", "the spider", "the nine ants", "the raccoon", "the plant", "the walrus", "the crane", "the otter", "the cat", "the parrot", "your chair", "the guinea pig", "the magician", "the hen", "the dog", "the dormouse", "the hedgehog", "the goat", "the hamster", "the moles", "the toad", "the newt", "the moth", "the mouse", "the grasshopper", "the socks", "the heron", "the bat", "the sheep", "the elephant", "the gold pigeon", "the goose on the right", "the giraffe", "the chameleon"]
function greeting(p){
 let s=p[3]
 if(s==='*'){let n=iso(card.to||'you');s=`${n}. ${n}. ${n}.`}
 let i=people.indexOf(p)
 if(i<0)return s
 return names[i]+' · '+s
}
function directory(){
 clearTimeout(walk);tour=glide=0;quietSay()
 G.bigger(people.map(greeting).join('\n\n'))
}
function talk(p){
 clearTimeout(talk.id);talking={p}
 let s=greeting(p)
 say.textContent=s;say.className='on';point();wake()
 if(heard())tone(ac,ac.bus,ac.currentTime+.01,330+((p[0]*7)%240),.05,.16,'triangle')
 talk.id=setTimeout(()=>{say.className='';talking=null},1800+s.length*52)
}
const quietSay=()=>{clearTimeout(talk.id);say.className='';talking=null}
function hello(){
 let a=crowd();met=(met+1)%a.length;let p=a[met];tour=0
 look({x:K(p[0],...edge(S)),y:spot.street().y,s:S},.9);talk(p)
}
V.addEventListener('pointerdown',e=>{
 if(e.button>0||drag)return
 clearTimeout(walk);tour=0;glide=0;drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx:cam.x,moved:false,lx:e.clientX,lt:now(),v:0};try{V.setPointerCapture(e.pointerId)}catch{}
})
V.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return
 let d=e.clientX-drag.x;if(!drag.moved&&hypot(d,e.clientY-drag.y)<9)return
 drag.moved=true
 if(stage==='street'||stage==='morning'){go=null;cam=spot.street();cam.x=K(drag.cx-d/S,...edge(S));let t=now();if(t>drag.lt)drag.v=mix(drag.v,(e.clientX-drag.lx)/(t-drag.lt),.5);drag.lx=e.clientX;drag.lt=t;wake()}
})
const drop=e=>{
 if(!drag||e.pointerId!==drag.id)return
 let d=drag;drag=null
 if(e.type!=='pointerup')return
 wakeIfAsked()
 if(d.moved){if(now()-d.lt<.09&&!still.matches)glide=K(d.v,-1600,1600);wake();return}
 let r=V.getBoundingClientRect(),x=(e.clientX-r.left-W/2)/cam.s+cam.x,y=(e.clientY-r.top-H/2)/cam.s+cam.y
 tapped(x,y)
}
V.addEventListener('lostpointercapture',drop)
addEventListener('pointerup',drop);addEventListener('pointercancel',drop)
function tapped(x,y){
 if(stage==='show'){more(x,y);return}
 if(stage==='aloft'){if(y<330)more(x,y);return}
 if(stage==='near'){if(origin!=='made')step2();return}
 let best=null,d=Infinity
 for(let [i,p] of crowd().entries()){
  const targets=crowd()===people?[p,...(also[i]||[])]:[p]
  for(let [a,b,r] of targets){
   let distance=hypot(x-a,y-b)
   if(distance>max(1.16*r,16/cam.s))continue
   let q=distance/Math.sqrt(r)
   if(q<d){d=q;best=p}
  }
 }
 if(best)talk(best);else quietSay()
}
// one of your own, wherever you put a finger
function more(x,y){
 if(still.matches)return
 if(!show){show=[];show.len=0;showAt=now();played.clear()}
 let t=now()-showAt+.02,k=['peony','ring','willow'][extra.length%3]
 if(stage==='show'&&t>=show.len-9.4)return
 if(show.concat(extra).some(b=>abs(b.t-t)<.6)){
  let next=show.find(b=>!b.aimed&&b.kind!=='chair'&&b.t>=t+1.15&&b.t<t+2.7)
  if(next){next.aimed=true;next.x=K(x,60,1476);next.y=min(y,290)}
  return
 }
 if(stage==='aloft')show.len=max(show.len,t+lasts[k])
 extra=extra.filter(b=>t-b.t<=lasts[b.kind])
 extra.push({t,x:K(x,60,1476),y:min(y,290),kind:k,ink:floor(random()*6),size:mix(.6,.95,random()),seed:200+floor(random()*9e5),lean:0});wake()
}
V.addEventListener('keydown',e=>{
 let k=e.key
 if((k==='ArrowLeft'||k==='ArrowRight')&&(stage==='street'||stage==='morning')){e.preventDefault();clearTimeout(walk);tour=0;look({x:K(cam.x+(k==='ArrowLeft'?-190:190),...edge(S)),y:spot.street().y,s:S},.35)}
 else if(k==='Enter'||k===' '){e.preventDefault();wakeIfAsked();if(stage==='street'||stage==='morning')hello();else tapped(CHAIR+(random()-.5)*700,mix(20,230,random()))}
})

/* ---- one thing after another ---- */
const button=(s,does,gold)=>{let b=el('button');b.type='button';b.textContent=s;b.onclick=does;if(gold)b.className='gold';return b}
function words(title,p='',tip='',...b){
 $('#news').textContent=B.contains(document.activeElement)?'':[title,p].filter(Boolean).join(' ')
 let move=B.contains(document.activeElement)
 T.textContent=title;P.textContent=p;$('#tip').textContent=tip;B.replaceChildren(...b);B.hidden=!b.length;$('#post').hidden=true;M.className='';M.scrollTop=0
 if(move)T.focus({preventScroll:true})
}
const from=()=>card.from?'— '+iso(card.from):''
const wakeIfAsked=()=>{if(!muted&&!heard())wakeSound()}
document.addEventListener('click',e=>{
 if(e.target!==$('#sound')&&e.isTrusted)wakeIfAsked()
},true)
const act=f=>()=>{wakeIfAsked();f()}
function step1(){
 stage='near';light=0;lit=null;show=null;extra=[];tour=0;quietSay()
 if(origin==='home')words('we saved you a chair','everybody’s coming out to look at the sky. there’s one chair left, and it’s facing you.','',button('come and see',act(step2),true),button('save one for somebody',openMaker))
 else words(put('this one’s yours, {name}.',{name:iso(card.to||'you')}),card.from?put('{name} saved it for you.',{name:iso(card.from)}):'somebody saved it for you.','',button('come and see',act(step2),true))
 size();cam={...spot.near()};wake()
}
// a slow walk along the pavement and back, unless somebody's already taken over
const stroll=(where,after)=>{clearTimeout(walk);if(!still.matches)walk=setTimeout(()=>{if(stage===where&&!still.matches&&!drag&&met<0&&!go&&!talking&&!G.reading()&&!document.hidden){tour=now();wake()}},after)}
function step2(){
 stage='street';met=-1;clearTimeout(walk)
 let b=[button('sit down',act(step3),true),button('next neighbor',act(hello)),button('who’s here?',directory)]
 if(origin==='home')b.push(button('save one for somebody',openMaker))
 words(card.line||'the bear and the walrus are still deciding which end goes first.',from(),'tap anybody. they’ve been out here for a while.',...b);look(spot.street(),1.9);stroll('street',2100)
}
const next=()=>{let d=new Date;return new Date(d.getFullYear()+1,0,1)}
const eve=()=>{let d=new Date;return d.getMonth()===11&&d.getDate()===31&&d.getHours()>=17}
const newyear=()=>{let d=new Date;return d.getMonth()===0&&d.getDate()===1&&d.getHours()>=5||d.getMonth()===0&&d.getDate()===2&&d.getHours()<5}
let counted=''
function count(){
 if(!eve()){return}
 let left=(next()-Date.now())/1000,n=left>90?ceilMinutes(left):left>60?'a minute and a bit.':String(Math.ceil(left))
 if(left<=0)return
 let key=n+'|'+floor(Date.now()/60000)
 if(key!==counted){counted=key;T.textContent=left<=60?n:put('it’s {time} where you are.',{time:new Intl.DateTimeFormat(here,{hour:'numeric',minute:'2-digit'}).format(new Date)});P.textContent=left<=60?'':n;if(left<=10&&heard())tone(ac,ac.bus,ac.currentTime+.01,880,.12,.12,'triangle')}
}
const ceilMinutes=s=>{let m=round(s/60);return m>=120?put('about {n} hours to go. we’ll wait with you.',{n:round(m/60)}):put('{n} minutes to go. we’ll wait with you.',{n:m})}
function step3(){
 if(stage==='morning'){clearScore();if(eve()){due=next();queueMicrotask(midnight)}}
 stage='aloft';light=0;lit=show=null;extra=[];tour=0;quietSay();counted=''
 words(eve()?'…':'comfortable?',eve()?'':'it’s midnight whenever you say it is.',muted?'there’s music, if you turn the sound on.':'',button('make it midnight',act(step4),true),button('look at the street',act(step2)));look(spot.up(),2.6)
 if(heard())puff(ac,ac.bus,ac.currentTime+.05,.06,.3,900,240)
}
function step4(){
 if(stage==='show')return
 due=null;clearTimeout(midnight.id);clearTimeout(walk)
 stage='show';tour=glide=0;drag=go=null;quietSay();look(spot.up(),1.4)
 let len=30;show=program(len,origin==='home'?7:1+(G.letters(card.to).length*37+(card.to.codePointAt(0)||0))%997);show.len=len;showAt=now();extra=[];played.clear();light=0;lit=null
 M.className='quiet';T.textContent='happy new year.';P.textContent='';$('#tip').textContent='';B.replaceChildren();V.focus({preventScroll:true})
 if(still.matches){show.said=true;caption()}
 else if(heard())music()
 wake()
}
function caption(){
 let d=new Date,near=d.getMonth()===11&&d.getDate()>25||d.getMonth()===0&&d.getDate()<8,n=card.to&&origin!=='home'?iso(card.to):''
 words(near?n?put('happy new year, {name}.',{name:n}):'happy new year.':n?put('there you are, {name}.',{name:n}):'there you are.','',still.matches||show.finale?'the last firework is a chair.':'tap the sky for more of them.',button('and in the morning?',act(morning)))
}
function morning(){
 if(stage==='morning')return
 stage='morning';met=-1;quietSay();clearScore()
 if(show&&!still.matches){let c=now()-showAt,said=x=>x.filter(b=>b.t<=c);show=said(show);show.len=1e9;show.said=true;extra=said(extra)}else{show=null;extra=[]} // what's up there fades with the dark, and nothing new goes up
 if(still.matches){light=1;lit=null}
 else lit={from:light,to:1,at:now(),len:7}
 if(heard()){for(let i=0;i<4;i++)bird(ac,ac.bus,ac.currentTime+4+i*1.7)}
 dawn();look(spot.street(),still.matches?.01:6)
}
function dawn(){
 stroll('morning',lit?8200:2600)
 let n=origin!=='home'&&card.to?put('good morning, {name}.',{name:iso(card.to)}):'good morning.',b=[]
 if(origin==='sent')b.push(button('leave a scarf',openCoat))
 b.push(button('save one for somebody',openMaker,origin==='home'),button('again',act(()=>{light=0;step3()})))
 words(n,card.line?card.line+(card.from?' '+from():''):'nobody’s moved your chair.',card.line?'nobody’s moved your chair.':'',...b)
}

/* ---- saving one for somebody ---- */
const Q=$('#maker'),choices=[]
let picked=0,file=null,job=null
lines.forEach((s,i)=>{let b=button(s,()=>{picked=i;$('#own').value='';press()});choices.push(b);$('#lines').append(b)})
const press=()=>choices.forEach((b,i)=>b.setAttribute('aria-pressed',i===picked&&!$('#own').value.trim()))
$('#own').oninput=press;$('#to').oninput=()=>{$('#error').textContent=''}
function fits(s,n){
 return !s||G.letters(s).length<=n&&/[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}]/u.test(s)&&!/[\ud800-\udfff]/u.test(s)
}
function compact(s){return s.replace(bad,' ').replace(/\s+/gu,' ').trim()}
function checked(fields,x,info){
 for(let [q,n] of fields){
  let e=$(q)
  if(!fits(compact(e.value),n)){
   info.textContent=here.startsWith('es')?'escribe hasta '+n+' caracteres visibles.':'use up to '+n+' visible characters.'
   e.focus();return false
  }
 }
 if(G.write(x).length>4096){
  info.textContent=here.startsWith('es')?'un poco más corto para que quepa en el enlace.':'a little shorter for the link, please.'
  return false
 }
 return true
}
G.fit(Q);G.fit($('#coat'))
function openMaker(){press();$('#error').textContent='';job?.abort();Q.showModal();if(!matchMedia('(any-pointer:coarse)').matches)$('#to').focus()}
$('#back').onclick=()=>Q.close()
$('#card').onsubmit=e=>{
 e.preventDefault()
 let to=tidy($('#to').value,16)
 if(!to){$('#error').textContent='it needs a name on it.';$('#to').focus();return}
 let fromName=compact($('#from').value),message=compact($('#own').value)||lines[picked]
 if(!checked([['#to',16],['#from',16],['#own',80]],['c',to,fromName,message],$('#error')))return
 card={to,from:fromName,line:message}
 origin='made';scarf=null;file=null;Q.close();result()
}
const link=()=>location.origin+'/yourchair/you/#'+G.write(['c',card.to,card.from,card.line])
function result(){
 go=drag=null;glide=0;clearTimeout(walk);$('#bad').textContent=''
 stage='near';light=0;lit=null;show=null;tour=0;quietSay();
 words(put('that one’s {name}’s now.',{name:iso(card.to)}),card.line+(card.from?' '+from():''));$('#post').hidden=false;I.textContent='';$('#link').hidden=true;F.textContent='as a video';size();cam={...spot.near()};wake();T.focus({preventScroll:true})
 try{history.replaceState(null,'',home);address=location.href}catch{}
}
$('#change').onclick=()=>{$('#to').value=card.to;$('#from').value=card.from;if(!lines.includes(card.line))$('#own').value=card.line;openMaker()}
$('#send').onclick=()=>G.send(link(),{info:I,box:$('#link')})

/* ---- and leaving something on it ---- */
let color=0
scarves.forEach(([n,a],i)=>{let b=el('button');b.type='button';b.style.setProperty('--c',a);b.setAttribute('aria-label',n);b.onclick=()=>{color=i;dye()};$('#colors').append(b)})
function clearReply(){$('#status2').replaceChildren();$('#link2').hidden=true;$('#link2').value=''}
$('#note').oninput=clearReply
function dye(){clearReply();[...$('#colors').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===color))}
function openCoat(){dye();$('#status2').textContent='';$('#link2').hidden=true;$('#coat').showModal()}
$('#backcoat').onclick=()=>$('#coat').close()
$('#leave').onclick=()=>{
 let reply=['r',card.to,card.from,card.line,color,compact($('#note').value)]
 if(!checked([['#note',40]],reply,$('#status2')))return
 scarf=color;wake();G.send(location.origin+'/yourchair/you/#'+G.write(reply),{info:$('#status2'),box:$('#link2')})
}

/* ---- the whole evening in sixteen seconds ---- */
const seconds=16
function movie(g,t,q){
 let w=864,h=1080,s=.98,sky={x:CHAIR,y:372-.27*h/s,s},st={x:CHAIR,y:800,s},near={x:CHAIR,y:800,s:2.3},a
 if(t<3){let u=t/3;a={...near,s:mix(2.15,2.45,u)}}
 else if(t<4.4){let u=ease((t-3)/1.4);a={x:CHAIR,y:800,s:2.45*(s/2.45)**u}}
 else if(t<6.4){let u=ease((t-4.4)/2);a={x:mix(CHAIR,545,sin(u*PI)*.9),y:800,s}}
 else if(t<7.8){let u=ease((t-6.4)/1.4);a={x:CHAIR,y:mix(800,sky.y,u),s}}
 else if(t<12.4)a=sky
 else{let u=ease((t-12.4)/1.7),v=ease((t-13.9)/3);a={x:CHAIR,y:mix(sky.y,772,u)+26*v,s:mix(s,1.06,u)*(1+.34*v)}}
 let light=ease((t-12.2)/1.5);scene(g,w,h,{...a,light,name:q.to,show:reel,t:t-7.6})
 let text=(s,y,size,al,most=2)=>{if(al<=0)return;g.save();g.globalAlpha=al;g.fillStyle='#fff6e3';g.shadowColor='#000c';g.shadowBlur=14;g.textAlign='center';g.textBaseline='alphabetic';g.font=`400 ${size}px Jost,Futura,"Century Gothic",sans-serif`;let r=G.fold(s,26,most);r.forEach((x,i)=>{g.save();let m=g.measureText(x).width;if(m>780){g.translate(432,0);g.scale(780/m,1);g.translate(-432,0)}g.direction=G.way(s);g.fillText(x,432,y+(i-r.length+1)*size*1.16);g.restore()});g.restore()}
 let band=(al,y)=>{let e=g.createLinearGradient(0,y,0,1080);e.addColorStop(0,'#0d0f1a00');e.addColorStop(1,'#0d0f1ae0');g.globalAlpha=al;g.fillStyle=e;g.fillRect(0,y,w,1080-y);g.globalAlpha=1}
 band(1-ease((t-6)/.7)+ease((t-12.9)/.8),700)
 text('we saved you a chair.',995,64,ease(t/.5)*(1-ease((t-5.9)/.5)))
 text(q.line,q.from?962:995,50,ease((t-13.8)/.7));if(q.from)text('— '+q.from,1030,36,ease((t-14.1)/.7),1)
}
const reel=[{t:.28,x:640,y:40,kind:'peony',ink:0,size:.95,seed:21,lean:-40},{t:.89,x:905,y:110,kind:'ring',ink:2,size:.85,seed:22,lean:30},{t:1.50,x:520,y:120,kind:'willow',ink:1,size:.8,seed:23,lean:20},{t:2.11,x:1000,y:20,kind:'peony',ink:3,size:.9,seed:24,lean:-20},{t:2.75,x:CHAIR,y:20,kind:'chair',ink:0,size:1.1,seed:5,lean:0}]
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
let address,walk
function open(){
 address=location.href;clearTimeout(walk);clearTimeout(midnight.id);$('#bigger[open]')?.close()
 due=next();queueMicrotask(midnight)
 go=drag=null;tour=glide=0;quietSay();hush();file=null
 $('#note').value='';$('#card').reset();color=picked=0
 $('#status2').replaceChildren();$('#link2').value='';$('#link2').hidden=true
 job?.abort();Q.open&&Q.close();$('#coat').open&&$('#coat').close();$('#bad').textContent='';card={to:'',from:'',line:''};scarf=null;origin='home';$('#post').hidden=true
 if(location.hash.length>1||/\/you\/?$/.test(location.pathname)){
  try{
   let a=G.read(),s=(x,n)=>{if(typeof x!=='string'||tidy(x,n)!==x||!fits(x,n))throw 0;return x}
   if(!Array.isArray(a)||!['c','r'].includes(a[0])||a.length!==(a[0]==='c'?4:6))throw 0
   card={to:s(a[1],16),from:s(a[2],16),line:s(a[3],80)};if(!card.to||!card.line)throw 0
   origin='sent'
   if(a[0]==='r'){
    if(!(Number.isInteger(a[4])&&scarves[a[4]]))throw 0
    let note=s(a[5],40);origin='returned';scarf=a[4];stage='morning';light=1;lit=null;show=null
    words(put('a scarf from {name}.',{name:iso(card.to)}),note||'on the back of the chair.','',button('look closer',()=>look({...spot.near()},1.4),true),button('save one for somebody',openMaker));size();cam={...spot.street()};wake();return
   }
   if(newyear()){stage='morning';light=1;lit=null;show=null;dawn();B.append(button('see the fireworks',act(()=>{light=0;step4()})));size();cam={...spot.street()};wake();return}
  }catch{card={to:'',from:'',line:''};scarf=null;origin='home';step1();$('#bad').textContent='part of this link is missing, so we don’t know whose chair it is. please ask for the whole link again.';return}
 }
 step1()
}
let asleep=false,due=null
function midnight(){
 clearTimeout(midnight.id)
 if(asleep||document.hidden||!due)return
 let d=new Date
 if(d.getMonth()===11&&d.getDate()===31)due=new Date(d.getFullYear()+1,0,1)
 let left=due-d
 if(left<=0){
  if(G.reading()||job){midnight.id=setTimeout(midnight,500);return}
  due=null
  if(!['near','street','aloft'].includes(stage)||origin==='made')return
  if(d.getMonth()!==0||d.getDate()!==1||d.getHours()>=5){
   if(origin==='sent'&&newyear())open()
   else if(newyear())morning()
   return
  }
  step4()
  return
 }
 if(stage==='aloft'){
  if(eve())count()
  else if(counted){counted='';step3()}
 }
 midnight.id=setTimeout(midnight,min(left,left<120000?200:left<86400000?1000:30000))
}
for(let dialog of [Q,$('#coat')])dialog.addEventListener('close',midnight)
G.nap(()=>{
 asleep=true;clearTimeout(midnight.id);clearTimeout(walk)
 cancelAnimationFrame(raf);raf=0;drag=null;glide=0;hush()
},gap=>{
 asleep=false
 if(show)showAt+=gap
 if(go)go.at+=gap
 if(lit)lit.at+=gap
 if(tour)tour+=gap
 if(address!==location.href)open()
 midnight();wake()
})
function navigate(){if(address!==location.href)open()}
addEventListener('hashchange',navigate)
addEventListener('popstate',navigate)
document.fonts?.load?.('500 20px Jost').then(wake).catch(()=>{});document.fonts?.ready?.then(wake)
window.YOURCHAIR={draw:(g,w,h,o)=>scene(g,w,h,{x:CHAIR,y:800,s:.98,...o}),movie:(g,t)=>movie(g,t,{to:'mo',from:'sam',line:lines[0]}),seconds,ready:()=>Promise.all(Object.values(pic).map(i=>i.decode()))}
addEventListener('pageshow',wakeIfAsked)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wakeIfAsked()})
mark();size();open();midnight()
})()
