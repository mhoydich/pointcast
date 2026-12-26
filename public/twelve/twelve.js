/* Twelve small things from a year on the paper strip of a music box, to send somebody: pointcast.xyz/twelve/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),stage=$('#stage'),screenBox=$('canvas'),play=$('#play'),make=$('#make'),main=$('main'),menu=$('dialog'),out=$('#status'),copy=$('#link'),reel=$('#film'),
months='january february march april may june july august september october november december'.split(' '),
{PI,sin,cos,min,max,abs,round,exp,floor}=Math,tau=2*PI,
arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)),
limit=(x,n=12)=>min(n,max(0,x)),
hash=s=>[...s].reduce((n,c)=>(n*31+c.codePointAt(0))>>>0,7),
ink='#263349',red='#da5737',gold='#f4c67f',cream='#fff8e8',
art=PICTURES,
guess=s=>{
 let i=/\bice cream/i.test(s)?38:art.findIndex(a=>a[1].test(s))
 return i<0?[59,31,42,9,40,57][hash(s)%6]:i
}
function picture(c,i,x,y,w){
 c.save();c.translate(x-w/2,y-w/2);c.scale(w/24,w/24)
 c.fillStyle=red;c.strokeStyle=ink;c.lineWidth=1.43;c.lineJoin=c.lineCap='round'
 c.fill(art[i][2]);c.stroke(art[i][3]);c.restore()
}
let date=new Date,year=date.getFullYear()-!date.getMonth(),
sample=['the new dog','one cold each','the laundry flood','the first tulip','dad on a bike','back to the lake','a tent for two','one good tomato','new school shoes','the broken cup','pizza for breakfast','snow at last'],
blank=()=>({year,name:'',last:'',words:months.map(()=>''),ids:months.map(()=>-1)}),
example={year,name:'the parkers',last:'same lake next summer?',words:sample,ids:sample.map(guess)},
draft=blank(),book,own=false,received=!!location.hash
try{let d=JSON.parse(localStorage.twelve);if(d?.words?.length==12&&d.ids?.length==12)draft=d}catch{}
function icon(b,i){return b.ids[i]<0?guess(b.words[i]):b.ids[i]}
function link(b){
 let data=[b.year+String.fromCharCode(...months.map((_,i)=>65+icon(b,i)))+b.name,...b.words,b.last].map(x=>x.replace(/[\x00-\x02]/g,' ')).join('\x01')
 let letters=[...data].map(c=>c.codePointAt(0)),abc=[...new Set(letters)].sort((x,y)=>x-y)
 let bits='',prev=0
 function put(n,w){bits+=n.toString(2).padStart(w,'0')}
 put(min(511,abc.length),9);if(abc.length>=511)put(abc.length,15)
 put(min(511,letters.length),9);if(letters.length>=511)put(letters.length,15)
 for(let x of abc){
  let d=x-prev
  while(d>7){put(8+d%8,4);d>>=3}
  put(d,4);prev=x+1
 }
 for(let x of letters)put(abc.indexOf(x),Math.ceil(Math.log2(abc.length)))
 return bits.match(/.{1,6}/g).map(x=>alphabet[parseInt(x.padEnd(6,'0'),2)]).join('')+'Z'
}
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
function read(s){
 if(s.length<6||s.length>4000)return example
 let bits=[...s].map(x=>alphabet.indexOf(x).toString(2).padStart(6,'0')).join(''),i=0,abc=[],x=0,data=''
 function get(w){
  i+=w
  return i<=bits.length?parseInt(bits.slice(i-w,i),2):NaN
 }
 let count=get(9)
 if(count==511)count=get(15)
 let len=get(9)
 if(len==511)len=get(15)
 if(count<2)return example
 while(abc.length<count){
  let d=0,j=0
  do{
   d=get(4);x+=(d%8)*8**j++
   if(!(x<=1114111)||j>7)return example
  }while(d>7)
  abc.push(String.fromCodePoint(x++))
 }
 for(let a=0;a<len;a++){
  let c=abc[get(Math.ceil(Math.log2(count)))]
  if(!c)break
  data+=c
 }
 let [head,...rest]=data.split('\x01'),cut=(a='',n=28)=>GIFT.letters(a).slice(0,n).join('')
 if(!/^\d{4}[A-|]{12}/.test(head))return example
 return {year:+head.slice(0,4),ids:months.map((_,i)=>head.charCodeAt(i+4)-65),name:cut(head.slice(16)),words:months.map((_,i)=>cut(rest[i])),last:cut(rest[12],40)}
}
let score,bank={},ac,master
function compose(){
 score=[]
 book.words.forEach((s,i)=>{
  let n=hash(s),a=n%4
  for(let j=0;j<4;j++){
   let p=i?i+(j-1.5)/4:.025+j*.12
   if(s.trim()&&(j!=2||n%2))score.push([p,a+[0,2,4,1][j]+(n>>>(j*4+3))%2])
   score.push([p,9])
  }
 })
 score.push([11.74,3],[11.89,0],[11.89,5])
}
let ready=false
function tones(r,j){
 let a=bank[r]??=[]
 return arr(10,k=>{
  if(a[k]||j!=null&&k!=j)return a[k]
  let tick=k==9,b=a[k]=new AudioBuffer({length:floor((tick?.055:1.9)*r),sampleRate:r,numberOfChannels:1}),d=b.getChannelData(0),
  f=tau*440*2**(([0,3,5,7,10,12,15,17,19,24][k]-5)/12)
  for(let i=0;i<d.length;i++){
   let t=i/r,x=f*t
   d[i]=min(1,(d.length-1-i)/(.018*r))*min(1,t/(tick?.001:.004))*(tick?
   .047*exp(-120*t)*(sin(x)+sin(1.47*x)):
   .29*exp(-3.65*t)*(sin(x)+.24*sin(1.003*x)+.28*exp(-6*t)*sin(2.01*x)+.16*exp(-17*t)*sin(4.13*x)+.09*exp(-48*t)*sin(6.8*x)))
  }
  return b
 })
}
function wake(){
 if(!ac){
  ac=new AudioContext
  master=ac.createDynamicsCompressor()
  master.threshold.value=-9;master.ratio.value=16;master.knee.value=3;master.attack.value=.002
  master.connect(ac.destination)
 }
 ac.onstatechange=()=>ac.state=='running'?queue():stop()
 ac.resume().catch(()=>{})
}
let voices=new Set,busy=false,file,away=false
function stop(){
 for(let v of voices)v.stop()
 voices.clear();flashes.clear();hand=null;then=vel=0
 cancelAnimationFrame(frame);frame=0
 if(!away&&/interrupted|suspended/.test(ac?.state))ac.resume().catch(()=>{})
}
function ring(n,delay){
 if(!ready||away||ac?.state!='running')return
 let b=ac.createBufferSource(),pan=ac.createStereoPanner()
 pan.pan.value=(n-4)*.09;b.buffer=bank[44100][n]
 voices.add(b);b.onended=()=>voices.delete(b)
 b.connect(pan).connect(master);b.start(ac.currentTime+delay)
}
const seconds=19.5,start=-.12,pace=1.34
function sound(rate=44100){
 let b=new AudioBuffer({numberOfChannels:2,length:round(rate*seconds),sampleRate:rate})
 for(let ch of [0,1]){
  let d=b.getChannelData(ch)
  for(let [p,n] of score){
   let a=tones(rate)[n].getChannelData(0),i=round((p-start)*pace*rate),g=cos((1+(ch?-1:1)*(n-4)*.09)*PI/4)
   for(let v of a)d[i++]+=v*g
  }
 }
 return b
}
const W=304,T=-150,B=92,C=144,brass=['#865027','#ffdb86','#b97939','#69371e','#ffcf76'],steel=['#32313b','#faf3d8','#aca598','#514742']
let video,live
function layout(w,h,v){
 let flat=!v&&h<=510,
 s=min(w/366,h/(flat?555:704),v?10:1.35)
 return {s,flat,cy:h/2+(flat?-4:-3)*s}
}
function build(w,h,s,flat,cy){
 let c,L=w/s,H=h/s,A=L/2+1,D=min(274,L*.44),seed=23,
 rand=()=>((seed=seed*16807%2147483647)/2147483647)
 function layer(x,y,u,v,fn){
  let a=document.createElement('canvas')
  a.width=Math.ceil(u*s);a.height=Math.ceil(v*s);c=a.getContext('2d')
  c.scale(s,s);c.translate(-x,-y)
  fn()
  return (ctx,X=0,Y=0)=>ctx.drawImage(a,x+X,y+Y,a.width/s,a.height/s)
 }
 function grad(x,y,u,v,...cols){
  let g=c.createLinearGradient(x,y,u,v)
  cols.forEach((a,i)=>g.addColorStop(i/(cols.length-1),a))
  return g
 }
 function rect(x,y,u,v,f,r=0){
  c.fillStyle=f
  if(!r)c.fillRect(x,y,u,v)
  else{c.beginPath();c.roundRect(x,y,u,v,r);c.fill()}
 }
 function dot(x,y,r,f){
  c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,tau);c.fill()
 }
 function wheel(x,y,r,a=brass){dot(x,y,r,grad(x-r,y-r,x+r,y+r,...a))}
 function star(x,y,r,f){
  c.fillStyle=f;c.beginPath()
  for(let j=0;j<8;j++){
   let t=j*PI/4,d=j%2?r*.25:r
   c.lineTo(x+d*cos(t),y+d*sin(t))
  }
  c.fill()
 }
 function text(a,x,y,z,f,m=L-20,space=0){
  c.fillStyle=f;c.font='300 '+z+'px Jost,Futura,"Century Gothic","URW Gothic","Open Sans",sans-serif'
  c.letterSpacing=space+'px';c.textAlign='center';c.textBaseline='middle'
  c.direction=GIFT.way(a)
  c.fillText(a,x,y,m)
 }
 function shadow(b=0,y=0){
  c.shadowColor='#100811ad';c.shadowBlur=b*s;c.shadowOffsetY=y*s
 }
 let top=book.name?book.name+', '+book.year:''+book.year
 let base=layer(-L/2,-cy/s,L,H,()=>{
  rect(-L/2,-H,L,H*2,grad(0,-H/2,0,H/2,'#141b2c','#2a2036'))
  let glow=c.createRadialGradient(-54,-110,0,0,-35,540)
  glow.addColorStop(0,'#ffac565e');glow.addColorStop(1,'#ae543000')
  rect(-L/2,-H,L,H*2,glow)
  for(let i=0;i<640;i++){
   let y=(rand()-.5)*H,x=(rand()-.65)*L
   c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+110,y+5*sin(y*.18),x+250,y-7,x+500,y)
   c.strokeStyle=i%2?'#f2b06506':'#13060c19';c.lineWidth=rand()*1.6;c.stroke()
  }
  for(let i=0;i<L*H/4500;i++)dot((rand()-.5)*L,(rand()-.5)*H,rand()*1.1,'#ffd89842')
  if(!flat){
   for(let d of [-1,1]){
    star(75*d,-323,3,gold);star(60*d,-323,1.5,gold)
    rect(17*d,-323,32*d,.8,grad(17*d,0,49*d,0,gold,'#f3cd7d00'))
   }
   star(0,-323,11,gold)
   text('the year in twelve',0,-273,36,cream,min(460,L-32),.5)
   text(top,0,-226,19,gold,min(470,L-38),1.2)
  }
  shadow(25,20)
  rect(-D,-181,D*2,386,'#32191a',27);shadow()
  rect(-D,-184,D*2,384,grad(0,-184,0,200,'#e0a05b','#79452f','#a7613b','#5f3425','#351b19'),27)
  rect(3-D,-181,D*2-6,375,grad(-D,0,D,0,'#613121','#ad6033','#914023','#b96c3a','#5c2a1e'),24)
  c.save()
  c.clip()
  for(let i=0;i<1800;i++){
   let x=(rand()-.65)*D*2,y=rand()*385-184,k=rand()*260
   c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+k*.46,y+sin(y*.16)*6,x+k*.62,y-5*rand(),x+k,y)
   c.strokeStyle=i%3?'#40111124':'#ffbe6029';c.lineWidth=rand()**3*2+.28;c.stroke()
  }
  c.restore()
  for(let t of [10,13]){
   c.beginPath();c.roundRect(t-D,t-184,2*(D-t),381-2*t,19)
   c.lineWidth=t==10?1.4:.6;c.strokeStyle='#fbc378aa';c.stroke()
  }
  for(let d of [-1,1]){
   for(let y of [-162,171]){
    let x=d*(D-23)
    dot(x,y,7,'#411e17');wheel(x,y,5.7)
    c.save();c.translate(x,y);c.rotate(d*.57);rect(-4,-1,8,2,'#653e23',1);c.restore()
   }
   let x=d*(D-61)
   star(x,C,10,gold)
   for(let j of [-1,1]){
    star(x+j*14,C,3.5,gold)
    rect(x+j*22,C,j*min(19,max(0,(D-190)*.55)),1,'#ffcc79a1')
   }
  }
  shadow(8,4)
  rect(-D-5,T-3,2*D+10,B-T+8,'#2a1716',5)
  shadow()
  dot(0,C,43,'#411e17');wheel(0,C,41);dot(0,C,38,'#46211b')
  wheel(0,C,35,['#342129','#ab6633','#673720'])
  for(let i=0;i<48;i++){
   let a=i*tau/48
   dot(30*cos(a),C+30*sin(a),i%4?.65:1.7,gold)
  }
 })
 let tiles={}
 function tile(i){
  return tiles[i]??=layer(-152,T,W,B-T,()=>{
   seed=450+i
   rect(-152,T,W,B-T,grad(0,T,0,B,'#eed7aa','#fff5d8','#fff6df','#ffeec8','#f0d59f'))
   for(let j=0;j<5600;j++)rect(rand()*W-152,T+rand()*(B-T),rand()*1.6,.75,rand()<.5?'#9a61331c':'#fffce875')
   for(let j=-139;j<84;j+=8)rect(-152,j,1,4,'#b99866')
   function hole(x,y,r){
    dot(x,y+1,r+.7,'#fff7df');dot(x,y-.7,r+.6,'#ae8653')
    c.globalCompositeOperation='destination-out';dot(x,y,r,'black');c.globalCompositeOperation='source-over'
   }
   for(let j=-142.5;j<152;j+=19)for(let y of [-141,83])hole(j,y,2.7)
   for(let j=0;j<9;j++)rect(-152,35+j*5,W,.65,'#be905c4d')
   for(let [p,n] of score)if(n<9&&round(p)==i)hole((p-i)*W,75-5*n,4.2)
   if(i==-1){
    rect(48,-37,64,2,red)
    for(let d of [-1,1]){
     c.save();c.translate(48,-36);c.rotate(d*.6);rect(0,-1,18,2,red);c.restore()
    }
   }else if(i>=0&&i<13){
    let a=book.words[i]
    text(months[i]||'next year',0,-116,16,'#a4472c',128,2.3)
    for(let d of [-1,1]){
     star(74*d,-117,4,red);rect(83*d,-117.5,38*d,.8,'#c58557')
    }
    if(i==12){
     c.strokeStyle='#b9905d';c.setLineDash([4,5]);c.strokeRect(-48,-87,96,96)
    }else if(a.trim()){
     let chars=GIFT.letters(a)
     if(chars.length>19){
      let n=round(chars.length/2)
      for(let j=1;j<5;j++)if(chars[n-j]==' '||chars[n+j]==' '){n+=chars[n-j]==' '?-j:j;break}
      picture(c,icon(book,i),0,-66,68)
      text(chars.slice(0,n).join('').trim(),0,-9,20,ink,275)
      text(chars.slice(n).join('').trim(),0,14,20,ink,275)
     }else{
      picture(c,icon(book,i),0,-60,83)
      text(a,0,5,24,ink,275)
     }
    }else star(0,-45,5,'#b38c64')
   }
  })
 }
 let shade=layer(-A,T-1,A*2,B-T+11,()=>{
  for(let d of [-1,1]){
   rect(0,T,A*d,B-T,grad(0,0,min(A,720)*d,0,'#ffdc7308','#8b502106','#4c222448','#171524c4'))
   let x=(D-8)*d
   rect(x-26*d,T,52*d,B-T,grad(x-26*d,0,x+26*d,0,'#32161900','#ffe8a82b','#210e1952','#32161900'))
  }
  rect(-A,T,2*A,1,'#fffff678');rect(-A,B-2,2*A,2,'#ad713e')
  for(let i=0;i<9;i++){
   let y=73.1-i*5,l=16+i*1.8
   rect(-l,y,l,4.6,'#371e1e')
   rect(-l,y,l,3.8,grad(0,y,0,y+4,...steel))
  }
  rect(-37,30,9,50,grad(-37,0,-28,0,...brass),2)
  for(let y of [35,75])dot(-33,y,1.7,'#512b18')
  for(let d of [-1,1]){
   let y=d>0?96:-154
   c.beginPath();c.moveTo(-10,y);c.lineTo(10,y);c.lineTo(0,y-13*d)
   c.fillStyle=grad(-10,y,10,y,...brass);c.fill()
  }
 })
 let arm=layer(-29,-34,129,72,()=>{
  shadow(5,5)
  rect(-9,-9,78,18,'#663318',9);shadow()
  rect(-9,-9,78,15,grad(0,-10,0,6,...brass),9)
  rect(16,-3,32,3,'#9b562a',1)
  wheel(0,0,19);dot(0,0,14,'#5a351f');wheel(0,0,12)
  rect(-6,-1,12,2,'#5e391f',1)
  dot(62,1,20,'#40201a');wheel(62,0,19)
  let g=c.createRadialGradient(57,-6,1,62,0,17)
  g.addColorStop(0,'#f7b567');g.addColorStop(.28,'#bb4e26');g.addColorStop(.85,'#642219');g.addColorStop(1,'#40161a')
  dot(62,0,16,g)
 })
 let legend=layer(-L/2,-266,L,72,()=>text(top,0,-229,26,cream))
 let ending=layer(-L/2,flat?-266:206,L,72,()=>text(book.last,0,flat?-229:235,25,cream,min(560,L-32)))
 return (ctx,p,end,flash)=>{
  ctx.save();ctx.translate(w/2,cy);ctx.scale(s,s)
  base(ctx)
  let j=floor(p+.5),r=Math.ceil(A/W)+1
  for(let i=j-r;i<=j+r;i++){
   let x=(i-p)*W
   if(abs(x)<A+152)tile(max(-2,min(13,i)))(ctx,x)
  }
  shade(ctx)
  for(let [q,n] of score){
   if(n==9)continue
   let k=flash?flash.get(q):1-(p-q)*10
   if(k>0&&k<=1){
    c=ctx;c.globalAlpha=limit(k,1)
    c.shadowColor='#ff9914';c.shadowBlur=13*s
    dot(0,75-5*n,4.8,'#ffda64');star(0,75-5*n,11,'#fffbe3')
    c.globalAlpha=1;shadow()
   }
  }
  if(end&&book.last)ending(ctx);else if(flat)legend(ctx)
  ctx.translate(0,C);ctx.rotate(p*tau-.34);arm(ctx)
  ctx.restore()
 }
}
window.TWELVE={seconds,sound,draw(ctx,t,w,h){
 let {s,flat,cy}=layout(w,h,true)
 if(!video||video.w!=w||video.h!=h)video={w,h,paint:build(w,h,s,flat,cy)}
 let p=min(12,start+max(t,0)/pace)
 video.paint(ctx,p,p==12)
}}
let pos=0,s,cy,flat,hand,active=false,paused=true,vel=0,then=0,next=0,frame,flashes=new Map,
reduce=matchMedia('(prefers-reduced-motion: reduce)'),foot=$('footer'),shown
function paint(){
 let ended=pos==12
 let p=reduce.matches?round(pos):pos,c=screenBox.getContext('2d')
 if(!shown||p!=paint.p||paint.end!=ended||paint.lit||flashes.size){
  c.save()
  if(shown&&paint.end==ended){
   let d=min(devicePixelRatio,2),u=s*d
   c.beginPath()
   if(p==paint.p)c.rect(screenBox.width/2-48*u,cy*d-10*u,96*u,130*u)
   else c.rect(0,cy*d-154*u,screenBox.width,388*u)
   c.clip()
  }
  live(c,p,ended,flashes);c.restore()
  paint.p=p;paint.end=ended;paint.lit=flashes.size
 }
 let run=!paused&&!ended
 let label=ended?'again':run?'pause':active?'play':!ac?'tap to begin':'pull the strip or turn the crank'
 if(shown==label)return
 if(received)reel.hidden=!ended
 shown=play.textContent=label
 play.classList.toggle('on',run)
 make.textContent=own?'edit yours':'make yours'
 foot.style.top=min(stage.clientHeight-(flat?44:88),cy+s*(flat?199:ended&&book.last?250:227))+'px'
}
function size(){
 if(stage.hidden||busy)return
 shown=null
 let w=stage.clientWidth,h=stage.clientHeight,d=min(devicePixelRatio,2)
 ;({s,cy,flat}=layout(w,h))
 screenBox.width=round(w*d);screenBox.height=round(h*d)
 screenBox.style.width=w+'px';screenBox.style.height=h+'px'
 live=build(screenBox.width,screenBox.height,s*d,flat,cy*d)
 paint()
}
window.onresize=size
function load(b){
 book=b;video=null;compose();pos=vel=next=0;active=false;paused=true;hand=null;flashes.clear()
 main.hidden=true;stage.hidden=false
 $('aside').replaceChildren(...[book.name+' '+book.year,...months.map((a,i)=>a+', '+book.words[i]),book.last].map(a=>{
  let p=document.createElement('p');p.textContent=a;return p
 }))
 size()
}
function move(x){
 let p=limit(x),rev=p<pos,delay=0
 for(let [q,n] of rev?[...score].reverse():score){
  if(rev?q>=p&&q<pos:q<=p&&q>pos){
   ring(n,delay)
   if(n!=9){flashes.set(q,1);delay+=.018}
  }
 }
 pos=p
}
function queue(){
 if(!frame)frame=requestAnimationFrame(step)
}
function step(now){
 frame=0
 if(stage.hidden||busy||away||!hand&&!paused&&(!ready||ac?.state!='running'))return
 if(!then)then=now
 let before=round(pos),lit=flashes.size,dt=limit((now-then)/1000,.05);then=now
 for(let [q,k] of flashes)if(k<dt*6)flashes.delete(q);else flashes.set(q,k-dt*6)
 if(!hand&&!paused&&pos<12){
  if(abs(vel)>.025){move(pos+vel*dt);vel*=exp(-6*dt)}
  else if(now>=next&&pos<12)move(pos+dt*.52)
 }
 if(!reduce.matches||hand||paused||before!=round(pos)||lit||flashes.size||pos==12)paint()
 if(flashes.size||!hand&&!paused&&pos<12){
  if(!flashes.size&&abs(vel)<=.025&&now<next)setTimeout(queue,next-now)
  else queue()
 }
}
function toggle(){
 wake()
 if(pos==12){pos=0;paused=true}
 vel=next=0;paused=!paused;active=true;paint();queue()
}
play.onclick=toggle
screenBox.onclick=e=>{if(!ac||!e.detail)toggle()}
screenBox.onkeydown=e=>{
 let k=e.key
 if([' ','Enter','ArrowLeft','ArrowRight','Home','End'].includes(k)){
  e.preventDefault()
  if(k==' '||k=='Enter')return toggle()
  wake();active=true;paused=true;vel=0
  if(k=='Home'||k=='End')pos=k=='Home'?0:12
  else move(pos+(k=='ArrowLeft'?-1:1)*(reduce.matches?1:.25))
  queue()
 }
}
function point(e){
 let r=screenBox.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/s,y=(e.clientY-r.top-cy)/s-C
 return {x,y,a:Math.atan2(y,x)}
}
screenBox.onpointerdown=e=>{
 if(hand||e.button||!e.isPrimary||!ac)return
 let {x,y,a}=point(e)
 screenBox.setPointerCapture(e.pointerId)
 hand={x,y,a,id:e.pointerId,t:e.timeStamp,crank:Math.hypot(x,y)<88&&(y>-53||Math.hypot(x-62*cos(pos*tau-.34),y-62*sin(pos*tau-.34))<26),moved:false,notes:[]}
 vel=0
}
screenBox.onpointermove=e=>{
 if(hand?.id!=e.pointerId)return
 let q=e.getCoalescedEvents?.()
 for(let p of q?.length?q:[e])track(p)
}
function track(e){
 let b=hand,{x,y,a}=point(e),delta=a-b.a
 if(b.crank&&(Math.hypot(x,y)<20||b.a!=null&&abs(Math.atan2(sin(delta),cos(delta)))>1.6)){b.a=null;vel=0;b.moved=true;return}
 if(b.a==null){Object.assign(b,{x,y,a,t:e.timeStamp});return}
 if(!b.moved&&Math.hypot(x-b.x,y-b.y)<4)return
 let diff=b.crank?Math.atan2(sin(delta),cos(delta))/tau:(b.x-x)/W
 vel=.55*vel+.45*max(-5,min(5,1000*diff/max(8,e.timeStamp-b.t)))
 Object.assign(b,{x,y,a,moved:true,t:e.timeStamp})
 move(pos+diff);queue()
}
screenBox.onpointerup=e=>{
 if(hand?.id!=e.pointerId)return
 let b=hand;hand=null
 if(!b.moved){
  let t=pos==12?book.last:book.words[round(pos)]
  if(t&&abs(b.x)<140&&abs(b.y+C-(pos==12?235:5))<24){
   paused=true;paint();return GIFT.bigger(t)
  }
  return toggle()
 }
 wake()
 if(reduce.matches||e.timeStamp-b.t>80)vel=0
 next=performance.now()+1900;active=true;paused=false;paint();queue()
}
screenBox.onlostpointercapture=screenBox.onpointercancel=e=>{if(hand?.id!=e.pointerId)return;hand=null;vel=0;queue()}
function save(){
 fresh();copy.hidden=true;out.textContent=''
 try{localStorage.twelve=JSON.stringify(draft)}catch{out.textContent='not saved'}
}
function thumb(b,i){
 let a=b.firstChild||b.appendChild(document.createElement('canvas'))
 a.width=a.height=88;a.style.width=a.style.height='44px'
 let c=a.getContext('2d')
 if(i>=0)picture(c,i,44,44,68)
 else{c.fillStyle=ink;c.fillRect(32,43,24,3);c.fillRect(43,32,3,24)}
 b.setAttribute('aria-label',i<0?'choose a picture':art[i][0])
}
menu.setAttribute('aria-label','choose a picture')
let chosen
$('#close').onclick=()=>menu.close()
art.forEach((a,i)=>{
 let b=document.createElement('button')
 thumb(b,i);menu.append(b)
 b.onclick=()=>{draft.ids[chosen]=i;update(chosen);menu.close();save()}
})
function update(i){
 let b=$('#b'+i)
 thumb(b,draft.ids[i]<0&&!draft.words[i]?-1:icon(draft,i))
 b.setAttribute('aria-label',months[i]+', '+b.getAttribute('aria-label'))
}
months.forEach((m,i)=>{
 let row=document.createElement('section')
 row.innerHTML='<button id=b'+i+'></button><label for=i'+i+'>'+m+'</label><input dir=auto id=i'+i+'>'
 row.lastChild.placeholder=sample[i]
 $('#rows').append(row)
 row.firstChild.onclick=()=>{chosen=i;menu.showModal()}
 update(i)
})
let inputs=[...main.querySelectorAll('input:not(#link)')]
GIFT.fit(menu)
function fit(){
 let v=window.visualViewport,a=document.activeElement
 if(!v||!inputs.includes(a))return
 main.style.paddingBottom=innerHeight-v.height+44+'px'
 let r=a.getBoundingClientRect(),y=max(v.offsetTop,$('nav').getBoundingClientRect().bottom)
 if(r.top<y||r.bottom>v.offsetTop+v.height)scrollBy(0,r.top-y-6)
}
main.addEventListener('focusin',()=>requestAnimationFrame(fit))
for(let e of ['resize','scroll'])window.visualViewport?.addEventListener(e,fit)
inputs.forEach((a,i)=>{
 let object=i==0||i==13?draft:draft.words,key=object==draft?a.id:i-1
 a.value=object[key]
 a.enterKeyHint=i==13?'done':'next'
 a.oncompositionend=()=>a.oninput()
 a.oninput=e=>{
  if(e?.isComposing){object[key]=GIFT.letters(a.value).slice(0,i==13?40:28).join("");save();return}
  if(GIFT.letters(a.value).length>(i==13?40:28))a.value=GIFT.letters(a.value).slice(0,i==13?40:28).join('')
  object[key]=a.value
  if(object!=draft){
   if(!a.value)draft.ids[key]=-1
   update(key)
  }
  save()
 }
 a.onkeydown=e=>{
  if(e.key=='Enter'&&!e.isComposing){
   e.preventDefault()
   if(i==13)a.blur()
   else inputs[i+1].focus()
  }
 }
})
make.onclick=()=>{
 stop();fresh();$('#send').before(reel);reel.hidden=false
 paused=true;stage.hidden=true;main.hidden=false
 draft.year=year;out.textContent=year;inputs[0].focus();scrollTo(0,0)
}
$('#preview').onclick=()=>{
 own=true;received=false;load(structuredClone(draft));screenBox.focus();toggle()
}
$('#send').onclick=()=>{
 let p=GIFT.seal(link(draft))
 if(p.length>4000)return out.textContent='shorten the year a little'
 GIFT.send(location.origin+'/twelve/you/#'+p,{info:out,box:copy})
}
let film,opt={width:1080,height:1350,fps:30,bitrate:4e6}
import('/weightless/movie.js').then(async m=>{
 film=(await m.canFilm({...opt,sound:true})).ok?m.film:null
}).catch(()=>film=null)
function fresh(){file=null;reel.textContent='as a video'}
reel.onclick=async()=>{
 if(file){
  let data={files:[file]}
  if(navigator.canShare?.(data))return navigator.share(data).catch(()=>{})
  let a=document.createElement('a')
  a.href=URL.createObjectURL(file);a.download=file.name;a.click()
  return setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 }
 if(!film||!bank[48000]?.[9])return reel.textContent=film===null?'no video here':'try again'
 stop();busy=stage.inert=main.inert=true
 let old=book
 try{
  if(!main.hidden)book=structuredClone(draft)
  compose();video=null
  let m=await film({...opt,seconds,sound:sound(48000),draw:(c,t)=>window.TWELVE.draw(c,t,1080,1350),onProgress:p=>reel.textContent=round(p*100)+'%'})
  file=new File([m.blob],'twelve.mp4',{type:'video/mp4'})
  reel.textContent='send or save'
 }catch{reel.textContent='try again'}
 finally{
  book=old;compose();video=null
  busy=stage.inert=main.inert=false;size()
 }
}
GIFT.nap(()=>{away=true;stop()},g=>{
 away=false;next+=g*1000;ac?.resume().catch(()=>{});queue()
})
let b=example
if(received||location.pathname.includes('/you/'))try{
 let p=GIFT.payload(4000),v=read(p)
 if(v===example||v.year<1000||/[\u0000-\u001f\ud800-\udfff]/u.test([v.name,...v.words,v.last].join(''))||link(v)!=p)throw 0
 b=v;foot.append(reel)
}catch{
 received=false
 b={...example,name:"part of this link is missing. here's one anyway."}
}
load(b)
window.onhashchange=()=>location.reload()
document.fonts.load('300 22px Jost').then(()=>{if(!busy){video=null;size()}})
function warm(i){
 tones(i<10?44100:48000,i%10)
 if(i==9){ready=true;queue()}
 if(i<19)window.requestIdleCallback?window.requestIdleCallback(()=>warm(i+1),{timeout:70}):setTimeout(()=>warm(i+1),8)
}
setTimeout(()=>warm(0),0)
})()
