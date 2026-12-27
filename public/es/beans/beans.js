/* The jar on the counter at a school fair, for a chat. Somebody sets out a jar of jelly beans, buttons, acorns or very small socks; everybody turns it, leans in, shakes it once, which helps nobody, and writes a number on a folded slip. Nobody sees another number until theirs is in. The toad who filled it counted twice, got two answers, and wrote the second one on the bottom, and it’s the count of what is really drawn. When the lid comes off the slips open from the furthest away to the nearest. If the group’s average beats everybody, the prize goes to nobody. The slips are in the link and nowhere else: pointcast.xyz/beans/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 add=(p,t,s='')=>{let e=el(t);e.textContent=s;p.append(e);return e},
 set=(s,t)=>$(s).textContent=t,hide=(s,v)=>$(s).hidden=!!v,press=(b,t)=>b.setAttribute('aria-pressed',String(t)),
 fill=(s,a)=>s.replace(/\{(\w+)\}/g,(_,k)=>a[k]),iso=s=>'\u2068'+s+'\u2069',
 C=$('#glass'),D=$('#maker'),Q=$('#confirm'),F=$('#film'),I=$('#status'),B=$('#link'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),locale='en-US',
 {sin,cos,PI,abs,round,min,max,floor,ceil,sqrt,exp}=Math,T=2*PI,
 clip=(t,a=0,b=1)=>min(b,max(a,t)),E=x=>clip(x)**2*(3-2*clip(x)),now=()=>performance.now()/1000,
 json=JSON.stringify,clean=s=>s.trim().replace(/\s+/gu,' '),val=s=>clean($(s).value),
 items=['gomitas','botones','canicas','conchitas','clips','calcetinitos','bellotas'],
 jars=['el del mostrador','el alto','el ancho'],
 forms=[[102,214],[87,246],[119,180]],
 questions=['¿cuántas gomitas?','¿cuántos botones?','¿cuántas canicas?','¿cuántas conchitas?','¿cuántos clips?','¿cuántos calcetines?','¿cuántas bellotas?'],
 colors=['#da3925','#ea8021','#ffe068','#4eba99','#69a537','#86365e','#f49ba2','#4189af','#efefc6'],
 ink='#222c35',wine='#852f27',red='#ca432c',green='#166359',cream='#fff4ce',gold='#ffbf48',brass='#b26929',
 int=(x,a,b)=>Number.isSafeInteger(x)&&x>=a&&x<=b,cap=2**48-1,
 random=()=>{let a=crypto.getRandomValues(new Uint32Array(2));return a[0]*65536+(a[1]&65535)},
 word=(s,n)=>typeof s==='string'&&s.length<=320&&s===clean(s)&&G.letters(s).length<=n&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}]/u.test(s)&&!/[\p{Cc}\u061c\u200e\u200f\u2028-\u202e\u2066-\u206f\ud800-\udfff\ufeff]/u.test(s),
 optional=(s,n)=>s===''||word(s,n),fits=x=>G.write(x).length<=4096,
 date=t=>new Date(t).toLocaleString(locale,{dateStyle:'medium',timeStyle:'short'}),
 number=n=>n.toLocaleString(locale,{maximumFractionDigits:3}),
 sample=()=>[417320165,0,0,'','el frasco',0,[[15,'sol',410],[19,'lee',635],[24,'bea',335]],0]
const portable=x=>x[6].length<=30&&fits(x)
function valid(v,local=false){
 if(!Array.isArray(v)||v.length!==8)return false
 let [id,k,j,s,p,d,a,r]=v
 return int(id,1,cap)&&int(k,0,6)&&int(j,0,2)&&optional(s,24)&&optional(p,40)&&
 (d===0||int(d,1577836800000,4102444800000))&&int(r,0,1)&&Array.isArray(a)&&a.length<=(local?60:30)&&
 a.every(g=>Array.isArray(g)&&g.length===3&&int(g[0],1,cap)&&word(g[1],12)&&int(g[2],0,1000000))&&
 new Set(a.map(g=>g[0])).size===a.length&&(local||fits(v))
}
function match(x,y){return valid(y,true)&&json(x.slice(0,6))===json(y.slice(0,6))}
function join(x,y){
 let m=new Map()
 for(let p of [...x[6],...y[6]]){
  let old=m.get(p[0])
  if(old&&json(old)!==json(p))return null
  m.set(p[0],p)
 }
 let u=[...x.slice(0,6),[...m.values()].sort((a,b)=>a[0]-b[0]),max(x[7],y[7])]
 return valid(u,true)?u:null
}
function rng(seed){
 let s=(seed^Math.imul(floor(seed/4294967296),2654435761))>>>0
 return ()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s/4294967296}
}
// On each cylindrical shelf, drop circles onto their supports. Distance wraps at the seam.
// Coordinates and support heights are integers. Each center is counted once.
function settle(v){
 let rand=rng(v[0]),n=200+floor(rand()*701),[w,h]=forms[v[2]],R=round(100*Math.cbrt(n*w/(3.6*h)))
 let bands=[],sum=0,left=n,total=0
 for(let r=R-48;r>0;r-=96){
  let width=max(100,round(T*r))
  bands.push({width,r,points:[]});sum+=width
 }
 for(let b of bands){
  let {width,points}=b,count=round(left*width/sum),top=0
  left-=count;sum-=width
  for(let j=0;j<count;j++){
   let x,y=Infinity,r=45+floor(rand()*6)
   for(let i=0;i<10;i++){
    let a=floor(rand()*width),height=r
    for(let u=points.length-1;u>=0;u--){
     let p=points[u],dx=abs(p.x-a)
     dx=min(dx,width-dx)
     let d=(r+p.r)**2-dx*dx
     if(d>0)height=max(height,p.y+ceil(sqrt(d)))
     if(height>=y)break
    }
    if(height<y){x=a;y=height}
   }
   points.push({x,y,r,angle:T*rand(),color:floor(rand()*colors.length),side:rand()})
   top=max(top,y+r)
  }
  b.height=top;total+=points.length
 }
 let outer=bands[0],across=round(outer.width/(PI*96)),up=round(outer.height/95)
 return {bands,total,w,h,across,up,R,kind:v[1],jar:v[2],label:v[3]}
}
let c
function at(x=0,y=0,a=0,z=1,h=z){c.save();c.translate(x,y);c.rotate(a);c.scale(z,h)}
function pop(){c.restore()}
function rect(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(r&&c.roundRect){c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}else c.fillRect(x,y,w,h)
}
function o(f,x,y,w,h=w,a=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,a,0,T);c.fill()}
function p(f,d,n=0){
 let q=new Path2D('M'+d)
 if(n){c.strokeStyle=f;c.lineWidth=n;c.stroke(q)}else{c.fillStyle=f;c.fill(q)}
}
function grad(x,y,u,v,...a){
 let g=c.createLinearGradient(x,y,u,v);a.forEach((s,i)=>g.addColorStop(i/(a.length-1),s));return g
}
function tint(x,y,r,...a){
 let g=c.createRadialGradient(x,y,0,x,y,r);a.forEach((s,i)=>g.addColorStop(i/(a.length-1),s));return g
}
function start(g,w,h){
 c=g;let z=min(g.canvas.width/w,g.canvas.height/h)
 at();c.lineCap=c.lineJoin='round';rect('#174b45',0,0,g.canvas.width,g.canvas.height)
 at((g.canvas.width-w*z)/2,(g.canvas.height-h*z)/2,0,z)
}
function end(){pop();pop()}
function text(s,x,y,n,w,f=ink,bold=600,serif=false){
 c.direction=G.way(s);c.font=(serif?'italic '+bold+' '+n+'px Georgia,serif':bold+' '+n+'px Jost,system-ui,sans-serif')
 c.textAlign='center';c.textBaseline='middle';c.fillStyle=f;c.fillText(s,x,y,w)
}
function lines(s,x,y,n,w,f=ink,lim=2){
 let a=G.fold(s,floor(w/n*1.7),lim)
 a.forEach((t,i)=>text(t,x,y+(i-(a.length-1)/2)*n*1.15,n,w,f))
}
function piece(k,i){
 let f=colors[i],shade='#45172788',hi='#ffffffbe'
 at(0,0,0,.05)
 if(k===0){
  let d='-20 -1C-21 -14 -6 -19 1 -14Q9 -10 15 -10C26 -7 21 13 6 14C-8 18 -19 13 -20 -1'
  p('#531d2a',d,2.3);p(f,d);p('#46103146','-18 4Q1 17 19 0C18 18 -11 20 -18 4')
  p(hi,'-14 -5Q-10 -11 -4 -10',3.8);o(hi,1,-8,1.7)
 }else if(k===1){
  o(ink,0,1,19);o(f,0,-1,18);o(shade,0,-1,14);o(f,0,0,12)
  p(hi,'-15 -4Q-13 -14 -4 -16',2.5)
  for(let a of [-4,4])for(let b of [-4,4]){o(hi,a,b+1,2.6);o('#3f2629',a,b,2.6)}
 }else if(k===2){
  o('#221933',0,0,20)
  o(tint(-7,-7,26,cream,f,'#1b3345'),0,0,19)
  p('#fff3bca6','-12 13Q7 7 12 -13Q21 9 -12 13');p(f,'-14 9Q0 -14 14 -12Q1 -7 -14 9')
  o('white',-8,-9,4);o(hi,-1,-13,1.6)
 }else if(k===3){
  o('#91451b',0,1,21,17);o('#ffc857',0,-1,20,16)
  for(let j=-3;j<=3;j++)p('#ffed98',j*5+' -7q'+(-j*1.8)+' -14 '+(-j*2)+' -7',2.1)
  o('#b46121',0,4,16,7);o('#7c381b',0,6,12,4);p(cream,'-16 5Q-7 19 16 6',2.7)
 }else if(k===4){
  let d='4 -7V9A5 5 0 0 1 -6 9V-11A8 8 0 0 1 10 -11V9A11 11 0 0 1 -12 9V-8'
  p(ink,d,6);p(i%2?f:'#bfdde2',d,3.9);p(hi,'-6 4V-10M10 -9V3',1.6)
 }else if(k===5){
  let d='-2 -18H15V7Q15 17 5 17H-13C-23 16 -22 2 -12 2H-2Z'
  p(ink,d,2.5);p(f,d);rect(cream,-4,-20,21,7,2);rect(cream,-2,-9,17,3)
  p(cream,'-13 2Q-7 8 -13 17Q-26 10 -13 2');p(cream,'6 16Q5 8 15 7Q15 16 6 16')
 }else{
  p('#562716','-15 -7H15Q15 14 0 21Q-16 13 -15 -7')
  p(grad(-15,0,16,0,'#ad4821','#fcb444','#91421d'),'-14 -6H14Q14 13 0 19Q-14 12 -14 -6')
  p(cream,'-8 1l3 8',2.3);p('#4a2a15','1 -12l4 -9',5)
  o('#4e301e',0,-8,19,9);o('#94602c',0,-10,17,6)
  for(let j=-2;j<=2;j++)p('#da9450',j*6+' -10l2 2 2 -2',1.5)
 }
 pop()
}
// A padded seam on each strip lets a piece straddle the join without a second position.
function pile(v){
 let a=settle(v),save=c
 for(let b of a.bands){
  let scale=2.5*a.w/a.R,w=round(scale*b.width),h=round(a.h*2.5),pad=ceil(scale*80)
  let m=b.canvas=el('canvas');m.width=w+2*pad;m.height=h
  c=m.getContext('2d');c.lineJoin=c.lineCap='round'
  for(let q of b.points){
   let x=q.x*w/b.width,y=h-q.y*h/b.height
   for(let k of [-w,0,w]){
    if(x+k< -2*pad||x+k>w+2*pad)continue
    at(pad+x+k,y,q.angle,(q.r+5)*w/b.width,(q.r+5)*h/b.height)
    at(0,0,0,1,a.kind===2?1:.82+q.side*.23)
    piece(a.kind,q.color);pop();pop()
   }
  }
  b.pad=pad;b.span=w
 }
 c=save
 return a
}
function roll(a,turn,lit,jolt){
 let {bands,w,h,R}=a
 rect(lit?'#ffdf91':'#613c37',-w,0,2*w,h)
 for(let j=bands.length-1;j>=0;j--){
  let b=bands[j],m=b.canvas,r=w*(b.r+46)/R,u=((turn%1)+1)%1
  c.globalAlpha=1
  for(let side of [-1,1]){
   at(0,0,0,side,1)
   for(let k=-8;k<8;k++){
    let s=(u+k/32+(side<0?.5:0)+1)%1*b.span,src=b.span/32
    let x=sin(k*PI/16)*r,len=sin((k+1)*PI/16)*r-x
    let draw=(s,v,x,d)=>c.drawImage(m,b.pad+s,0,v,m.height,x,jolt*(j%2?-2:2),d+.32,h)
    if(s+src>b.span){
     let f=(b.span-s)/src;draw(s,b.span-s,x,len*f);draw(0,max(.001,src*(1-f)),x+len*f,len*(1-f))
    }else draw(s,src,x,len)
   }
   pop()
   if(side<0)rect(lit?'#fff4ba2b':'#1b122c45',-r,0,2*r,h)
  }
 }
}
function lid(w,j){
 let f=[red,green,'#835431'][j]
 o('#45212799',0,8,w+1,11)
 rect('#542824',-w,-11,2*w,21,6);rect(f,-w+2,-12,2*w-4,20,5)
 for(let x=-w+6;x<w-2;x+=6)rect('#401d2c55',x,-7,2,14)
 o(f,0,5,w-2,9);o('#ffffff22',0,2,w-2,8)
 o('#4f2423',0,-11,w,10);o(gold,0,-12,w-2,9);o(f,0,-13,w-5,7)
 p('#fff0bfaa',(-w+12)+' -14q'+w*.36+' -7 '+w+' -3',1.8)
 if(j===1){o(ink,0,-17,14,5);o(brass,0,-22,11,10);o(gold,-2,-24,8,7);o(cream,-4,-27,3)}
 if(j===2)for(let i of [-1,1])rect('#ffce72',i*(w-10)-4,-10,8,25,3)
}
function jar(a,turn=0,lit=false,top=0,tip=0,reveal=false,jolt=0,empty=false){
 let {w,h,jar:j}=a,n=w*[.77,.63,.88][j],d=-h*.5
 at(0,d)
 at(0,0,0,1,1-.94*tip);c.translate(0,-h/2)
 let shape=new Path2D('M'+(-w-4)+' 5Q'+(-w-4)+' -13 '+(-n+3)+' -21V-31H'+(n-3)+'V-21Q'+(w+4)+' -13 '+(w+4)+' 5V'+(h-8)+'Q'+(w+4)+' '+(h+14)+' '+(w-13)+' '+(h+14)+'H'+(-w+13)+'Q'+(-w-4)+' '+(h+14)+' '+(-w-4)+' '+(h-8)+'Z')
 c.fillStyle=grad(-w,0,w,0,'#376463','#b8ded3','#f7e4b5','#78b6af','#385059');c.fill(shape)
 c.strokeStyle='#152f37';c.lineWidth=3;c.stroke(shape)
 if(!empty&&tip<1){
  at();c.beginPath();c.roundRect?c.roundRect(-w,0,2*w,h+4,11):c.rect(-w,0,2*w,h);c.clip()
  roll(a,turn,lit,jolt);pop()
 }
 o('#42707565',0,h+4,w-3,8)
 rect(grad(-w,0,w,0,'#1239367a','#f1ffff26','#ffffff00','#ffffff00','#04333976'),-w,0,2*w,h,11)
 p('#ffffffa0',(-w+9)+' 25v'+(h*.55),5)
 p('#fff9d794',(-w+9)+' 10q0 -11 '+(w-n+14)+' -17',5)
 rect('#ffffeb70',w-15,34,7,h*.47,4);rect('#ffffff80',w-15,20,7,8,3)
 o('#21443c',0,-24,n,8);o('#89c8af',0,-26,n,7);o('#234447',0,-26,n-7,5)
 if(top<1){at(0,-29-55*top,-.2*top);c.globalAlpha=1-top;lid(n,j);pop()}
 if(a.label&&!tip&&cos(turn*T)>.02){
  let angle=-turn*T
  at();c.beginPath();c.rect(-w,0,2*w,h);c.clip()
  at(w*sin(angle),h-21,-.04,cos(angle),1)
  rect('#49253099',-w*.72+2,-12,1.44*w,33,4);rect(cream,-w*.72,-14,w*1.44,33,4)
  text(a.label,0,3,19,w*1.36,wine);pop();pop()
 }
 pop()
 if(tip>0){
  at(0,(1-tip)*h*.5,0,1,.08+.92*tip)
  o('#133d40',0,0,w+5);o('#aad1bd',0,0,w);o('#456f68',0,0,w-6);o('#c3e4ce',0,0,w-11)
  o('#f9e3b1',0,0,w-16);o('#f1c273',0,0,w-21);o('#ffeeca',0,0,w-23)
  if(reveal)text(number(a.total),0,1,74,w*1.47,wine,700,true)
  pop()
 }
 pop()
}
function eye(brow,t){
 o('#24382e',0,1,26,28);o('#83ac50',0,-1,24,26);o('#d0d36f',0,-6,21,19)
 o(ink,0,0,19,18);o('#ffd270',0,-1,17,16);o('#c57630',0,1,16,11)
 o('#151c24',-3-2*sin(t),-1,12,8);o('#fffbe1',-7,-5,4.1);o(cream,3,1,1.5)
 p('#547433','-20 -8Q0 -22 20 -8',5)
 at(0,-24-brow*7,-brow*.22);p('#26332b','-13 1Q-3 -5 12 0',4);pop()
}
function toad(t,glasses=0,brow=0,lean=0){
 at(350,239,-lean*.13)
 // A shop coat with a pencil behind the lapel.
 p(ink,'-83 54Q-79 -26 -31 -42H36Q85 -35 94 56Z')
 p('#e4ba77','-80 49Q-74 -26 -32 -39H36Q81 -28 91 53Z')
 p(green,'-36 -26L26 -25L12 54H-21Z')
 p(cream,'-30 -32L-65 1L-48 5L-52 17L-20 49Z')
 p('#f9dfab','28 -32L61 -5L50 1L56 12L18 49Z')
 for(let i of [18,34,50])o(gold,-4,i,3)
 rect(wine,49,8,6,23);rect('#f4dbac',40,22,33,21,3);rect('#795534',40,24,32,2)
 at(-5,-18)
 for(let j of [-1,1]){at(0,0,0,j,1);p(wine,'0 8L27 -6L25 20Z');p(red,'2 7L25 -4L22 13Z');pop()}
 o(wine,0,9,8);o(red,-2,6,6);pop()
 at(-5-lean*11,-70+lean*10,-.04+lean*.16)
 o('#243427',0,0,80,55);o(grad(0,-52,0,57,'#658e42','#94b84e','#476333'),0,-2,77,54)
 o('#cade74',0,10,70,40);o('#f8d989',0,20,61,30)
 for(let i of [-1,1]){
  o('#bd7546',i*57,2,13,8)
  for(let j=0;j<4;j++)o('#556f39',i*(54+9*sin(j*2)),-18+6*j,j%2?2.3:3.5)
  o('#30462d',i*9,-3,3,4,i*.3)
  at(38*i,-39);eye(i===-1?brow:0,t);pop()
 }
 p('#382c26','-57 13Q-8 21 54 11',3)
 p('#fff0a9','-31 24Q-5 29 27 22',3)
 if(glasses>0){
  at(0,45-82*glasses,.19*(1-glasses));c.globalAlpha=glasses
  for(let j of [-1,1]){
   o(ink,37*j,1,33);o('#da9636',37*j,0,31);o('#35473a',37*j,0,28)
   at(37*j,0);eye(0,t);o('#9ed3cf30',0,1,27);p('#ffffffad','-22 -7Q-19 -18 -9 -21',3);pop()
  }
  p(brass,'-7 0Q0 -7 7 0',5);p(gold,'-7 -1Q0 -8 7 -1',2);pop()
 }
 pop();pop()
}
function hand(x,y,r){
 at(x,y,r);o(ink,0,0,27,12);o('#79993a',0,-3,26,11)
 for(let j=-1;j<=1;j++){o('#375030',j*14,3,8,10);o('#b0c753',j*14,1,7,9);o('#e8e483',j*14-2,-2,2.6)}
 pop()
}
function store(){
 rect(grad(0,0,0,300,'#122f34','#236259','#133a3f'),0,0,460,368)
 for(let i=0;i<12;i++)rect('#092d3455',i*42,20,4,268)
 for(let i=0;i<6;i++){
  let x=32+76*i
  rect('#ffd98630',x-25,57,50,71,8);rect('#10353b',x-21,49,42,9,3)
  rect('#d6814642',x-22,81-i%3*9,44,45,5);rect('#ebdea35e',x-20,91,40,22,2)
 }
 rect('#542e2b',0,125,460,15);rect('#b87449',0,125,460,5)
 rect('#102d3270',0,140,460,18)
 for(let j=0;j<12;j++){
  let x=j*40-10,f=j%2?'#bf4434':'#ffe1a3'
  rect('#301c2977',x,0,40,31);o('#301c2977',x+20,31,20,14)
  rect(f,x,0,40,25);o(f,x+20,24,20,14);rect('#401e2a1a',x,0,40,10)
 }
}
function counter(t,a,turn=0,light=false,tip=0,top=0,specs=0,read=false,brow=0,jolt=0){
 store()
 if(light)rect(tint(139,178,216,'#fffce6','#ffe596e3','#ffac2900'),0,0,394,300)
 toad(t,specs,brow,tip)
 rect(grad(0,276,0,368,'#ffc072','#c5774b','#a05038'),0,277,460,100)
 for(let j=0;j<70;j++)rect('#65182533',j*29%460,281+j*19%71,17+j%45,1.6)
 rect('#63352b',0,353,460,15);rect('#e5a15b',0,355,460,3)
 o('#47242d77',139,333,a.w+14,16)
 at(139+jolt*5,318-light*13-tip*11,.046*jolt)
 jar(a,turn,light,top,tip,read,jolt);pop()
 at(343,315,.08)
 rect('#783b2b',-61,-20,126,44,3);rect('#f7c57a',-64,-24,127,43,4)
 rect(cream,-62,-24,123,37);p('#b2674366','-55 -12H53M-55 -4H53M-55 4H53',1.4)
 at(26,12,-.47);rect(wine,-43,-5,89,11,2);rect('#fba526',-43,-6,78,8);rect(cream,32,-6,7,9)
 p('#ffe3b3','-43 -6L-57 -1L-43 4Z');p(ink,'-52 -3L-58 -1L-52 1Z');pop();pop()
 hand(295-32*tip,281-67*tip,-.1);hand(419,280,.12)
}
// The order of the slips in a link has nothing to do with their guesses.
let v,a,mine,host,demo,broken,full,blocked=false,here,away=false,job,file,photo,
 turn=0,z=1,pan=0,lit=false,shaken=false,view=0,raf,sceneAt,lastFrame,shown,report,
 muted=true,ac,move=0,drag=0,thing=0,shape=0,resumeCount
const base=location.pathname.startsWith('/es/')?'/es/beans/':'/beans/'
const memory=new Map(),key=()=>'beans.'+v[0],ticket=()=>v[6].find(r=>r[0]===mine),
 dup=()=>new Set(v[6].map(r=>r[2])).size<v[6].length,
 label=x=>x[3]?iso(x[3])+' · '+items[x[1]]:items[x[1]],
 prize=x=>x[4]?iso(x[4]):'el frasco',
 desc=()=>[label(v),jars[v[2]],fill('es redondo y está lleno hasta donde se angosta. a ojo, caben {w} en línea recta por el centro, {f} siguiendo la curva del frente y {h} de abajo arriba.',{w:round(2*a.R/96),f:round(a.bands[0].width/192),h:a.up}),'fui contando de uno en uno. alguien me preguntó la hora. me apoyé en la tapa.'].join('\n'),
 slipCount=()=>v[6].length===1?'un papelito doblado':fill('{n} papelitos doblados',{n:v[6].length})
function get(k){
 if(memory.has(k))return memory.get(k)
 try{return JSON.parse(localStorage.getItem(k))}catch{blocked=true;return null}
}
function put(k,x){
 try{localStorage.setItem(k,json(x));memory.delete(k)}
 catch{blocked=true;memory.set(k,x)}
}
function keep(){
 if(demo)return
 if(full)return
 if(json(get(key()))!==json(v))put(key(),v)
 if(!portable(v))return
 let h='#'+G.write(v)
 if(location.hash!==h)try{history.replaceState(history.state,'',h);here=location.href}catch{}
}
function collect(){
 if(demo)return
 let old=get(key())
 host=get(key()+'.host')===json(v.slice(0,6));mine=get(key()+'.me')
 full=false
 if(match(v,old)){
  let u=join(v,old)
  if(!u)full=true
  else v=u
 }
 if(v[5]&&Date.now()>=v[5])v[7]=1
 keep()
}
function warn(){
 let s=[]
 if(broken)s.push("falta parte del enlace. aquí tienes un ejemplo.")
 if(full)s.push('no pude juntar estos papelitos. guarda los dos enlaces. faltan votos por contar.')
 if(blocked&&!demo)s.push('este navegador no guarda los papelitos. deja abierta esta pestaña y pega las respuestas abajo.')
 set('#bad',s.join('\n'))
}
function focus(s){$(s).focus({preventScroll:true});$(s).scrollIntoView({block:'nearest'})}
function clear(){
 I.replaceChildren();B.hidden=true;B.value='';file=null;F.textContent='en video'
 if(photo){URL.revokeObjectURL(photo);photo=null}
 hide('#photo',true);set('#merged','');set('#error','')
}
function reset(x,practice=false,bad=false){
 job?.abort();stop()
 for(let d of document.querySelectorAll('dialog[open]'))d.close()
 here=location.href;v=join(x,x);demo=practice;host=demo;mine=null;broken=bad;full=false
 view=0;turn=pan=0;z=1;lit=false;shaken=false
 $('#mix').open=false;$('#url').value='';$('#guess').reset()
 collect();shaken=!demo&&get(key()+'.shake')===true
 if(a?.id===v[0]&&a.kind===v[1]&&a.jar===v[2])a.label=v[3]
 else{
  if(a)for(let b of a.bands)b.canvas.width=b.canvas.height=1
  a=pile(v);a.id=v[0]
 }
 clear();render()
}
function load(){
 if(location.hash||/\/you\/?$/.test(location.pathname)){
  try{let x=G.read();if(valid(x))return reset(x)}catch{}
  return reset(sample(),true,true)
 }
 reset(sample(),true)
}
function sync(){
 if(demo||job||away||D.open||Q.open||G.reading())return
 if(!shaken&&get(key()+'.shake')===true){shaken=true;tools()}
 let old=json([v,mine,host,full]);collect()
 if(json([v,mine,host,full])!==old){
  stop();view=0;clear();render()
  if(!full&&portable(v)&&!v[7])set('#notice','cambió el contenido de la caja. manda el enlace más reciente.')
 }
}
function tools(){
 press($('#zoom'),z>1);press($('#light'),lit)
 hide('#inspect',z===1);$('#shake').disabled=shaken||!!job
}
function render(){
 let done=!!v[7],signed=!!ticket(),see=signed||done,playing=view===1
 set('h1',questions[v[1]]);set('#caption',v[3]||view?label(v):'gira con un dedo. amplía con dos.');C.setAttribute('aria-label','un sapo con bata está junto al frasco.'+' '+desc())
 set('#prize',fill('quien más se acerque se lleva {prize}.',{prize:prize(v)}))
 set('#deadline',!done&&v[5]?fill('se abre el {time} · tu hora',{time:date(v[5])}):'')
 hide('#sample',!demo||signed||done)
 hide('#guess',signed||done||full||v[6].length>=30||!portable(v))
 hide('#finish',!host||done||full);hide('#open',full||!done||view!==0)
 hide('#tools',view!==0);hide('#skip',!playing);hide('#result',view!==2)
 hide('#again',playing)
 hide('#share',demo||playing||full||!portable(v)&&view!==2)
 hide('#send',full||!portable(v));hide('#film',view!==2);hide('#picture',playing)
 hide('#mix',demo||playing);hide('#new',playing)
 $('#voice').setAttribute('aria-live',playing?'off':'polite')
 C.style.touchAction=view?'auto':'none'
 set('#voice',done?'anoté la segunda cuenta en la base.':'conté dos veces. me salieron dos números. vale el de abajo.')
 let s=''
 if(see&&!view){
  s=slipCount()
  if(signed&&!done&&!full)s+='\n'+v[6].map(g=>iso(g[1])+(g[0]===mine?' ('+number(g[2])+')':'')).join(' · ')
  if(dup())s+='\n'+'dos papelitos con el mismo número. levanto una ceja. valen los dos.'
 }
 set('#sealed',s)
 set('#notice',demo||full?'':!portable(v)?'aquí cuentan todos los papelitos. no caben en un solo enlace. deja abierta esta pestaña.':done?'manda al chat el enlace del frasco abierto.':
  v[6].length===30&&!signed?'ya hay 30 papelitos. pide el enlace del frasco abierto.':
  signed?'tu papelito ya está en la caja. manda este enlace al chat.':
  host?'manda el frasco al chat. tú también puedes jugar.':'')
 if(view!==2){$('#slips').replaceChildren();set('#mean','');set('#winner','');set('#answer','')}
 tools();warn();paint()
}
function error(s,msg,x){
 set(s,msg)
 if(!x)return $(s).scrollIntoView({block:'nearest'})
 x.setCustomValidity(msg)
 x.focus();x.reportValidity()
 x.setCustomValidity('')
}
for(let d of [D,Q]){
 G.fit(d);d.querySelector('.back').onclick=()=>d.close()
 d.onclose=sync
}
function choose(p,names){
 names.forEach((s,i)=>{
  let b=add($(p),'button'),m=add(b,'canvas');m.width=166;m.height=128;m.setAttribute('aria-hidden','true')
  b.type='button';b.append(s)
  b.onclick=()=>{if(p==='#things')thing=i;else shape=i;mark()}
 })
}
function mark(){
 for(let [s,i] of [['#things',thing],['#jars',shape]])Array.from($(s).children).forEach((b,k)=>press(b,i===k))
}
function minis(){
 let save=c
 for(let [i,m] of [...document.querySelectorAll('#things canvas')].entries()){
  c=m.getContext('2d');c.clearRect(0,0,166,128)
  at(83,64,.3,51);piece(i,[0,3,7,1,0,5,1][i]);pop()
 }
 for(let [i,m] of [...document.querySelectorAll('#jars canvas')].entries()){
  c=m.getContext('2d');c.clearRect(0,0,166,128)
  let [w,h]=forms[i];at(83,118,0,.37);jar({w,h,jar:i},0,false,0,0,false,0,true);pop()
 }
 c=save
}
$('#new').onclick=()=>{
 if(job)return
 thing=shape=0;$('#make').reset();mark();set('#oops','');D.showModal();D.scrollTop=0
}
$('#make').onsubmit=e=>{
 e.preventDefault()
 let s=val('#label'),p=val('#gift'),d=val('#day'),t=d?+new Date(d+'T00:00'):0
 if(!optional(s,24))return error('#oops','hasta 24 letras en la etiqueta.',$('#label'))
 if(!optional(p,40))return error('#oops','hasta 40 letras para el premio.',$('#gift'))
 if(!$('#day').validity.valid||d&&!int(t,Date.now()+1,4102444800000))return error('#oops','elige una fecha futura o deja el campo en blanco.',$('#day'))
 let x=[random()||1,thing,shape,s,p,t,[],0]
 if(!valid(x))return error('#oops','un poco más corto para que quepa en el enlace, por favor.')
 if(location.hash)try{history.pushState(null,'',base)}catch{}
 put('beans.'+x[0]+'.host',json(x.slice(0,6)))
 reset(x);focus('h1');window.scrollTo(0,0)
}
$('#guess').onsubmit=e=>{
 e.preventDefault();sync()
 if(job||v[7]||full||ticket()||v[6].length>=30||!portable(v))return
 let n=val('#name'),s=val('#number').replace(/[٠-٩۰-۹０-９]/g,c=>String(c.charCodeAt(0)%16))
 if(/^\d{1,3}([,٬ .])\d{3}(?:\1\d{3})?$/.test(s))s=s.replace(/[,٬ .]/g,'')
 if(!word(n,12))return error('#error','tu nombre, hasta 12 letras.',$('#name'))
 if(!/^[0-9]{1,7}$/.test(s)||+s>1000000)return error('#error','un número entero del 0 al 1,000,000.',$('#number'))
 let id
 do{id=random()||1}while(v[6].some(r=>r[0]===id))
 let x=join(v,[...v.slice(0,6),[[id,n,+s]],0])
 if(!x||!portable(x))return error('#error','no cabe en el enlace. prueba con un nombre más corto.',$('#name'))
 mine=id;v=x
 if(!demo)put(key()+'.me',mine)
 $('#guess').reset();keep();clear();render();focus('#sealed');noise(0)
 if(!calm.matches)$('#sealed').animate?.([{opacity:.35,transform:'perspective(280px) rotateX(-70deg)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'})
}
$('#send').onclick=()=>{
 sync()
 if(!demo&&!job&&!full&&portable(v))G.send(location.origin+'/es/beans/you/#'+G.write(v),{info:I,box:B})
}
$('#merge').onsubmit=e=>{
 e.preventDefault();if(job||demo||view===1)return
 sync()
 let before=location.href,x
 try{
  let u=new URL(val('#url'))
  if(u.origin!==location.origin||!/^\/(?:es\/)?beans(?:\/you)?\/?$/.test(u.pathname)||!u.hash||u.hash.length>4097)throw 0
  try{history.replaceState(history.state,'',u.hash);x=G.read()}finally{history.replaceState(history.state,'',before)}
  if(!valid(x))throw 0
 }catch{return set('#merged','pega el enlace completo.')}
 if(!match(v,x))return set('#merged','ese enlace es de otro frasco.')
 let u=join(v,x)
 if(!u)return set('#merged','no pude juntar estos papelitos. guarda los dos enlaces. faltan votos por contar.')
 if(json(u)===json(v))return set('#merged','ya está en la caja.')
 v=u;collect();stop();clear();view=0;$('#url').value='';render()
 set('#merged',full?$('#bad').textContent:portable(v)?'ya están juntos. manda el nuevo enlace.':$('#notice').textContent)
}
$('#large').onclick=()=>G.bigger(desc())
$('#finish').onclick=()=>{
 sync();if(!host||job||v[7]||full)return
 set('#check',[slipCount(),...v[6].map(g=>iso(g[1]))].join('\n'));Q.showModal()
}
$('#yes').onclick=()=>{
 let old=json(v);Q.close();sync()
 if(old!==json(v))return set('#notice','cambió el contenido de la caja. revisa primero los papelitos.')
 if(!host||job||v[7]||full)return
 v[7]=1;keep();clear();reveal()
}
// One ledger for the page and the film. Compare the sum before rounding the average.
function score(x,n){
 let rows=x[6].slice().sort((a,b)=>abs(b[2]-n)-abs(a[2]-n)||a[0]-b[0]),
 count=rows.length,sum=rows.reduce((s,p)=>s+p[2],0),avg=count?sum/count:0,
 best=count?abs(rows[count-1][2]-n):0,group=count>0&&abs(sum-count*n)<count*best,
 winners=rows.filter(p=>abs(p[2]-n)===best),names=winners.map(p=>iso(p[1])).join(' · '),
 mean=count?fill('el promedio · {n}',{n:number(avg)}):'',
 verdict=!count?'ni un papelito. me quedo con el lápiz.':group?'ganó el promedio. nadie se lleva el premio. todo en orden.':
 fill(winners.length>1?'empate. {names} comparten {prize}.':'{names} se lleva {prize}.',{names,prize:prize(x)})
 return {rows,best,group,winners,mean,verdict}
}
function aside(g,n,i){
 let d=g-n
 let a=!d?['exacto. ya miré debajo del frasco.','ese fue mi segundo resultado.']:
 abs(d)===1?['por uno. hasta sé cuál.','por uno. se me escondió al fondo.']:
 abs(d)<=5?['la diferencia la cuento con los dedos de un pie.','me volví a poner los lentes.']:
 g<10?['hasta me aprendería sus nombres.','me alcanzan las sillas para todos.']:
 g===1000000?['un millón. voy a avisar en casa que llego tarde.','un millón. empiezo después de comer.']:
 g>=10000?['voy a necesitar otro lápiz.','voy a necesitar el frasco grande. y una escalera.']:
 g>2*n?['a lo mejor tengo que quitar los estantes.','los reflejos también quieren entrar en la cuenta.']:
 g<n*.5?['allá atrás hay toda una junta.','los de atrás me mandaron un recado.']:
 d< -50?['al fondo se juntó un montón.','los de la última fila se subieron a las sillas.']:
 d>50?['me gusta cómo aprovechas el espacio.','tal vez si apretamos un poco más.']:
 d<0?['en la última fila se pusieron de puntitas.','hay otra filita ahí abajo.']:
 ['casi. ya puedes ponerle la tapa.','voy a poner unos platos de más.']
 return a[i%a.length]
}
function slip(p,r,animate){
 let d=add($('#slips'),'div')
 d.className='slip'+(!r.group&&r.winners.includes(p)?' lit':'')+(animate?' arrive':'')
 add(d,'b',iso(p[1])+' · '+number(p[2]));add(d,'small',aside(p[2],a.total,r.rows.indexOf(p)))
}
function receipt(p,r,k=1){
 at(340,313,-.06,1,max(.02,k))
 rect('#47271f82',-87,-41,182,88,5);rect(!r.group&&r.winners.includes(p)?'#ffde85':cream,-91,-45,182,88,4)
 rect('#c49365',-88,-5,176,1)
 text(p[1],0,-24,26,164);text(number(p[2]),0,19,33,160,wine);pop()
}
function action(t){
 return [E((t-1.55)/1.15),E((t-.38)/1.13),E((t-2.95)/.82),t>=5.3]
}
function paint(){
 if(job||away||!a)return
 start(C.getContext('2d'),460,368)
 if(!view){
  if(z>1){
   let f=E((z-1)/.8)
   c.translate(139+91*f,178+6*f);c.scale(z,z);c.translate(-139,-178-pan)
  }
  counter(0,a,turn,lit,0,0,0,0,!!(ticket()&&dup()),move)
 }else{
  let t=view===2?20:sceneAt
  counter(min(t,5.3),a,turn,false,...action(t),dup())
  if(shown>0&&(view===1||!report.group&&report.winners.length===1))receipt(report.rows[shown-1],report,E((t-lastFrame)/.22))
 }
 end()
}
function finish(){
 cancelAnimationFrame(raf)
 view=2;shown=report.rows.length;lastFrame=0;render()
 set('#answer',fill('la segunda cuenta · {n}',{n:number(a.total)}))
 C.setAttribute('aria-label',$('#answer').textContent)
 $('#slips').replaceChildren();for(let p of report.rows)slip(p,report,false)
 set('#mean',report.mean);set('#winner',report.verdict)
 set('#voice',report.group?'esta noche voy a dormir de maravilla.':'eso dice aquí, en la base.')
 focus('#answer')
}
function reveal(){
 if(job||full||!v[7])return
 stop();view=1;sceneAt=shown=lastFrame=0;report=score(v,a.total)
 render();if(calm.matches)return finish()
 focus('h1');noise(1)
 let last=now(),next=6.45,read=false,painted=-1
 function tick(){
  if(away||job||view!==1)return
  let t=now();sceneAt+=min(.15,t-last);last=t
  if(!read&&sceneAt>=5.3){
   read=true;hide('#result',false);set('#answer',fill('la segunda cuenta · {n}',{n:number(a.total)}))
   set('#voice',$('#answer').textContent)
  }
  if(sceneAt>=next){
   if(shown===report.rows.length)return finish()
   let row=report.rows[shown++];lastFrame=sceneAt
   slip(row,report,true);next+=.23+1.37*(shown/report.rows.length)**3
   set('#voice',iso(row[1])+' · '+number(row[2])+' · '+aside(row[2],a.total,shown-1))
  }
  if(sceneAt-painted>=1/30&&(painted<5.3||painted<lastFrame+.22)){
   paint();painted=sceneAt
  }
  raf=requestAnimationFrame(tick)
 }
 resumeCount=()=>{last=now();tick()}
 tick()
}
$('#open').onclick=$('#again').onclick=()=>{sync();reveal()}
$('#skip').onclick=()=>{if(view===1)finish()}
// Pointer capture keeps the same grip off the glass. The controls work without dragging.
const fingers=new Map()
function grip(){
 let [u,v]=[...fingers.values()]
 if(!u)return null
 return {x:v?(v.x+u.x)/2:u.x,y:v?(v.y+u.y)/2:u.y,d:v?max(2,Math.hypot(u.x-v.x,u.y-v.y)):0}
}
function zoom(q){
 z=clip(q,1,3);pan=clip(pan,-175*(1-1/z),175*(1-1/z))
}
function redraw(){
 if(drag)return
 drag=requestAnimationFrame(()=>{drag=0;tools();paint()})
}
C.onpointerdown=e=>{
 if(view||job||fingers.size>=2)return
 try{C.setPointerCapture(e.pointerId)}catch{}
 fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})
}
C.onpointermove=e=>{
 if(!fingers.has(e.pointerId))return
 let p=grip(),w=C.clientWidth
 fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})
 let q=grip()
 turn-=(q.x-p.x)*460/w/(T*a.w*z);pan-=(q.y-p.y)*460/w/z
 zoom(q.d?z*q.d/p.d:z);redraw()
}
C.onlostpointercapture=C.onpointercancel=C.onpointerup=e=>fingers.delete(e.pointerId)
$('#left').onclick=()=>{turn+=1/12;paint()}
$('#right').onclick=()=>{turn-=1/12;paint()}
$('#up').onclick=()=>{pan-=65;zoom(z);paint()}
$('#down').onclick=()=>{pan+=65;zoom(z);paint()}
$('#zoom').onclick=()=>{zoom(z>1?1:2.1);tools();paint()}
$('#light').onclick=()=>{lit=!lit;tools();paint()}
$('#shake').onclick=()=>{
 if(!demo&&get(key()+'.shake')===true){shaken=true;tools();return}
 if(shaken||view||job)return
 shaken=true;if(!demo)put(key()+'.shake',true)
 tools();set('#voice','ya se acomodaron. seguimos sin saber nada.')
 noise(2)
 if(calm.matches)return
 let start=now()
 function tick(){
  let t=clip(now()-start)
  move=sin(36*t)*(1-t)**2;paint()
  if(t<1)raf=requestAnimationFrame(tick)
 }
 tick()
}
function hush(){G.close(ac);ac=null;G.loud(false)}
function stop(){
 fingers.clear();cancelAnimationFrame(drag);drag=move=0
 cancelAnimationFrame(raf);hush()
}
function noise(k){
 if(muted||away||job)return
 hush()
 function failed(){
  hush();muted=true
  press($('#sound'),false);set('#sound','reintentar')
 }
 try{
  G.loud(true)
  let a=ac=new (window.AudioContext||window.webkitAudioContext)()
  let fail=()=>{if(ac===a)failed()}
  a.resume().catch(fail)
  let s=a.createBufferSource(),r=a.sampleRate,b=a.createBuffer(1,r,r),x=b.getChannelData(0)
  for(let j=0;j<(k===2?19:2);j++)for(let i=0;i<.13*r;i++){
   let t=i/r
   x[i+floor((k===2?.029:.119)*j*r)]+=.065*min(1,t*900)*exp(-41*t)*(sin(T*t*(k===1?213+j*119:790+j*137))+(k===1?.2:1)*(Math.random()*2-1))
  }
  s.buffer=b;s.connect(a.destination);s.start()
  setTimeout(()=>{if(a.state!=='running'||!a.currentTime)fail()},650);setTimeout(()=>{if(ac===a)hush()},1300)
 }catch{failed()}
}
$('#sound').onclick=()=>{muted=!muted;press($('#sound'),!muted);set('#sound',muted?'silencio':'sonido');if(muted)hush();else noise(0)}
// Portrait film and the shop window. The public hook has its own jar.
const seconds=15
function lengthOf(r){
 return max(seconds,9.55+.8*r.rows.length+(r.group?3:1.2*r.winners.length+1))
}
let model
function poster(g,m){
 start(g,800,420)
 at(0,-38,0,1.29)
 store();rect(tint(140,178,207,'#fffce6','#ffe596e3','#ffac2900'),0,0,328,310)
 rect(grad(0,280,0,368,'#ffce87','#ab5434'),0,280,320,88)
 o('#70302888',153,333,124,15)
 at(153,315);jar(m,.16,true);pop();pop()
 rect(grad(0,0,0,420,'#12483e','#102e34'),395,0,405,420)
 rect('#eab565',409,13,377,394,7);rect('#173f3c',412,16,371,388,6)
 text('¿cuántas',596,78,69,324,cream,700,true)
 text('gomitas?',596,152,87,316,gold,700,true)
 at();c.beginPath();c.rect(416,175,360,215);c.clip();at(230,101,0,1.055);toad(0,0,1);pop();pop()
 rect('#b16236',412,385,371,19,4);hand(542,389,-.1);hand(655,388,.12)
 end()
}
function filmFrame(g,t,x,m,r){
 start(g,460,575)
 rect('#143e3a',0,0,460,575)
 at(0,62);counter(min(t,10),m,E(t/4)*.68,true,...action(t-3.25),t>8.55&&r.group);pop()
 text(questions[x[1]],230,31,38,420,cream,700,true)
 let u=t-9.55,n=r.rows.length,show=u>=0&&n
 if(show){
  let first=r.group?n:n-r.winners.length,lead=.8*first
  if(u<lead){
   let i=min(first-1,floor(u/.8))
   at(0,58);receipt(r.rows[i],r,E((u-.8*i)/.16));pop()
   text(fill('la segunda cuenta · {n}',{n:number(m.total)}),230,507,33,414,gold)
  }else if(r.group){
   text(r.mean,230,481,30,414,cream)
   text('nadie se lleva el premio.',230,529,25,416,gold)
  }else{
   let span=(lengthOf(r)-9.55-lead)/r.winners.length
   let i=min(r.winners.length-1,floor((u-lead)/span))
   at(0,58);receipt(r.winners[i],r,E((u-lead-i*span)/.16));pop()
   lines(r.winners.length>1?'empate.':fill('quien más se acerque se lleva {prize}.',{prize:prize(x)}),230,501,27,414,cream,3)
  }
 }else if(t>=8.55)text(fill('la segunda cuenta · {n}',{n:number(m.total)}),230,507,33,414,gold)
 else if(t<3.5)lines(label(x),230,504,29,418,cream,3)
 else lines('anoté la segunda cuenta en la base.',230,500,29,420,cream)
 end()
}
async function save(f,alt=''){
 let files=[f],old=v
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(old[0]!==v[0])return
 let u=URL.createObjectURL(f),b=el('a')
 b.download=f.name;b.href=u;document.body.append(b);b.click();b.remove()
 if(alt){
  if(photo)URL.revokeObjectURL(photo)
  let img=$('#photo');img.alt=alt;img.src=photo=u;img.hidden=false
  I.textContent='también puedes mantener presionada la imagen.';img.scrollIntoView({block:'nearest'})
 }else{setTimeout(()=>URL.revokeObjectURL(u),60000);I.textContent='¿no se guardó? abre esta página en tu navegador.'}
}
$('#picture').onclick=async()=>{
 if(job||view===1)return
 let x=v,m=a,spin=turn,b=el('canvas');b.width=1380;b.height=1575
 try{
  await document.fonts?.ready
  if(m!==a||!match(x,v))return
  start(b.getContext('2d'),460,525)
  at(0,87);counter(0,m,spin,true);pop()
  text(questions[x[1]],230,43,43,412,cream,700,true)
  text(label(x),230,488,26,417,cream);end()
  let blob=await new Promise(resolve=>b.toBlob(resolve))
  b.width=b.height=1
  if(m!==a||!match(x,v))return
  if(!blob)throw 0
  let f=new File([blob],'beans.png',{type:'image/png'}),alt=questions[x[1]]+' '+desc()
  if(photo)URL.revokeObjectURL(photo)
  let img=$('#photo')
  img.alt=alt;img.src=photo=URL.createObjectURL(f);img.hidden=false
  I.textContent='también puedes mantener presionada la imagen.'
  if(navigator.canShare?.({files:[f]})){
   let share=add(I,'button','enviar o guardar')
   share.type='button';share.onclick=()=>save(f,alt)
   share.focus({preventScroll:true});share.scrollIntoView({block:'nearest'})
  }else if(matchMedia('(pointer:coarse)').matches)img.scrollIntoView({block:'nearest'})
  else await save(f,alt)
 }catch{I.textContent='no se pudo guardar la imagen. prueba con el enlace.'}
}
const movie=import('/weightless/movie.js').catch(()=>null)
F.onclick=async()=>{
 if(job)return job.abort()
 sync();if(view!==2||away||demo)return
 if(file)return save(file)
 stop();paint();clear()
 let x=v,m=a,r=report,work=job=new AbortController(),signal=work.signal,
 controls=[...document.querySelectorAll('button')].filter(b=>b!==F&&!b.disabled)
 controls.forEach(b=>b.disabled=true)
 let progress=n=>{if(!signal.aborted)F.textContent=fill('parar · {n}%',{n:round(n*100)})}
 progress(0)
 try{
  let lib=await movie,spec={width:864,height:1080,fps:30,sound:null}
  if(!lib)throw 0
  try{let s=tune();if((await lib.canFilm({...spec,sound:s})).ok)spec.sound=s}catch{}
  if(!spec.sound&&!(await lib.canFilm(spec)).ok)throw 0
  await document.fonts?.ready
  if(signal.aborted)return
  let out=await lib.film({...spec,signal,seconds:lengthOf(r),bitrate:4400000,onProgress:progress,draw:(g,t)=>filmFrame(g,t,x,m,r)})
  if(!signal.aborted)file=new File([out.blob],'beans.mp4',{type:'video/mp4'})
 }catch{if(!signal.aborted)I.textContent='esta vez no salió el video. prueba con el enlace.'}
 finally{
  controls.forEach(b=>b.disabled=false);job=null;tools();F.textContent=file?'enviar o guardar':'en video'
  sync();paint()
 }
}
function tune(){ // the shop: a wooden tune, the lid, what's inside settling, two clicks for the glasses, a bell for the number, and paper
 let r=48000,n=ceil(r*(seconds+2)),C=window.OfflineAudioContext||window.webkitOfflineAudioContext,b=new C(1,n,r).createBuffer(1,n,r),x=b.getChannelData(0),z=9
 let hiss=()=>{z=z*16807%2147483647;return z/1073741823.5-1}
 let note=(t,hz,v,len)=>{let k=floor(t*r),m=min(n-k,floor(len*r*6));for(let i=0;i<m;i++){let u=i/r;x[k+i]+=v*min(1,u*600)*exp(-u/len)*(sin(T*hz*u)+.28*sin(T*hz*3.93*u)*exp(-u/len*2))}}
 let rub=(t,v,len,dark)=>{let k=floor(t*r),l=0;for(let i=0;i<len*r;i++){l+=(hiss()-l)*dark;x[k+i]+=v*l*sin(PI*i/(len*r))}}
 ;[392,494,587,494,659,587,494,392].forEach((hz,i)=>note(.25+i*.36,hz,.13,.19));note(3.3,150,.34,.05);rub(3.28,.4,.09,.5)
 for(let i=0;i<26;i++)note(3.55+.034*i+.012*hiss(),900+700*abs(hiss()),.05*(1-i/30),.014)
 note(6.1,1900,.07,.012);note(6.28,1500,.07,.012);[294,294,294].forEach((hz,i)=>note(7.2+i*.4,hz,.07,.1));note(8.6,1568,.17,.7);note(8.6,784,.12,.5);rub(9.55,.3,.42,.35)
 ;[392,494,587,784,587,784,988].forEach((hz,i)=>note(10.05+i*.24,hz,.14,.24));note(12.4,392,.14,.5);note(12.4,587,.1,.5);note(13.4,784,.09,.6);return b
}
function navigate(){if(location.href!==here)load()}
G.nap(()=>{away=true;stop();job?.abort()},()=>{away=false;navigate();sync();if(view===1)resumeCount();else paint()})
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
addEventListener('storage',sync);setInterval(sync,5000)
calm.onchange=()=>{stop();if(view===1)finish();else paint()}
choose('#things',items);choose('#jars',jars);minis();load()
document.fonts?.load('600 24px Jost').then(()=>{minis();paint()},()=>paint())
window.BEANS={seconds,draw:(ctx,t)=>{
 let x=sample();model??=pile(x)
 if(ctx.canvas.width>ctx.canvas.height)poster(ctx,model)
 else filmFrame(ctx,t,x,model,score(x,model.total))
}}
})()
