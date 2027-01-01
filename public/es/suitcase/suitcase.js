/* An empty suitcase, pulled once around the block just after midnight, the way people do it in Colombia, Mexico, Venezuela and Peru when they’d like the new year to have a journey in it. Whoever gets it takes the handle, goes round four corners past other people doing the same, and back at the door the latches open on a ticket: a place, and something on the back in the words of whoever sent it. It isn’t a real ticket. It’s a real wish: pointcast.xyz/suitcase/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('#night'),ctx=C.getContext('2d'),
 D=$('dialog'),form=$('form'),bar=$('nav'),say=$('#say'),make=$('#make'),volume=$('#sound'),
 info=$('#status'),box=$('#link'),footer=$('footer'),film=$('#film'),calm=matchMedia('(prefers-reduced-motion: reduce)'),
 {sin,cos,PI,exp,abs,min,max,round,floor,hypot}=Math,tau=2*PI,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),
 now=()=>performance.now()/1000,seed=s=>()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296),
 types=['la de las calcomanías','la de las orejas','el estuche de violonchelo','la de la rueda que se traba','la lonchera','el baúl'],
 lines=[
 'ven a verme este año.',
 'la almohada buena es para ti.',
 'quiero que me cuentes esa historia frente a frente.',
 'te espero afuera. busca el sombrero ridículo.',
 'el perro todavía se asoma a tu cuarto.',
 'esta vez, que nos toque un domingo entero.',
 'te guardé el lado del sofá donde da el sol.',
 'trae ese juego en el que nunca gano.',
 'extraño comprar pan para dos.',
 'ven. nos dedicamos a no hacer nada de nada.',
 'cuando dobles la esquina, pongo el café.',
 'este año, un abrazo sin pantalla de por medio.'],
 replies=['me apunto','¿cuándo?','tú primero'],
 sample=[0,'el lago',lines[0],'jo','sam',0],
 fields=[$('#place'),$('#line'),$('#to'),$('#from')],limits=[28,60,20,20],
 cream='#fff0cc',gold='#ffc356',night='#101e39',ink='#11182b',red='#e84934',teal='#45b9ae',rust='#91342e',
 end=3200,corner=i=>400+i*800,streets=['calle del mar','av. de las palmas','calle del tranvía','calle de la nieve'],
 signs=['el mar','una palmera','un tranvía','nieve'],
 voices=['nos turnamos.','salí temprano.','buenas noches.']
function check(v){
 if(!Array.isArray(v)||v.length!==6||![0,5].every(i=>Number.isInteger(v[i])&&v[i]>=0&&v[i]<(i?4:6)))return
 for(let [i,n] of limits.entries()){
  let s=v[i+1]
  if(typeof s!=='string'||s.length>310||s!==s.trim()||i<2&&!s||/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s)||G.letters(s).length>n)return
 }
 if(G.write(v).length<=420)return v.slice()
}
let data=sample,broken='',v,chosen=0
if(location.hash||location.pathname.includes('/you'))try{
 data=check(G.read())
 if(!data)throw 0
}catch{data=sample;broken="falta parte del enlace. igual hay regalo."}

let c
function push(x=0,y=0,a=0,s=1,h=s){c.save();c.translate(x,y);if(a)c.rotate(a);c.scale(s,h)}
function pop(){c.restore()}
function grad(y,h,...a){
 let g=c.createLinearGradient(0,y,0,h)
 a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g
}
function boxy(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(!r||!c.roundRect)return c.fillRect(x,y,w,h)
 c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
}
function dot(f,x,y,w,h=w,a=0){
 c.beginPath();c.ellipse(x,y,w,h,a,0,tau);c.fillStyle=f;c.fill()
}
function glow(x,y,r,f='#ffab3977'){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');dot(g,x,y,r)
}
function path(f,s,w){
 let p=new Path2D('M'+s)
 if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(p)}
 else{c.fillStyle=f;c.fill(p)}
}
function line(f,w,...a){
 c.strokeStyle=f;c.lineWidth=w;c.beginPath()
 for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
 c.stroke()
}
function text(s,x,y,n,f=cream,width=385,weight=500,serif=false){
 c.font=weight+' '+n+'px '+(serif?'Georgia,serif':'Jost,system-ui,sans-serif')
 c.fillStyle=f;c.textAlign='center';c.direction=G.way(s);c.fillText(s,x,y,width)
}
const tiles=new Map()
function tile(key,w,h,draw,q=2){
 if(!tiles.has(key)){
  let old=c,a=document.createElement('canvas');a.width=w*q;a.height=h*q
  c=a.getContext('2d');c.scale(q,q);c.lineJoin=c.lineCap='round';draw();tiles.set(key,a);c=old
 }
 return tiles.get(key)
}
function grain(){
 let r=seed(72),a=c.createImageData(800,1000)
 for(let i=0;i<a.data.length;i+=4){
  let v=r()>.48?255:0
  a.data[i]=a.data[i+1]=a.data[i+2]=v;a.data[i+3]=r()*23
 }
 c.putImageData(a,0,0)
}
function sky(){
 let r=seed(673)
 boxy(grad(0,284,'#071835','#183b70','#43698a','#ffb674'),0,0,800,300)
 for(let j=0;j<140;j++)dot(j%4?'#e1ecf5aa':cream,r()*800,r()*166,.3+r()*.85)
 for(let j=0;j<2;j++)for(let x=0;x<800;x+=3){
  let y=181+j*27-12*sin(x*PI/80-j)-16*sin(x*PI/200+j)
  boxy(j?'#28436a':'#365a7a',x,y,4,125)
  if(r()<.4)boxy(gold,x,y+4+r()*24,2,1.4)
 }
 for(let x=0;x<800;){
  let w=14+r()*30,y=192+r()*38
  boxy('#172e54',x,y,w,106);boxy('#182949',x-1,y,w+2,3)
  boxy('#182949',x+3,y-7,4,9)
  for(let i=x+5;i<x+w-4;i+=8)for(let h=y+7;h<262;h+=12)if(r()>.45)boxy(r()>.4?gold:'#e58443',i,h,3,5)
  x+=w
 }
}
function burst(x,y,t,s){
 let r=seed(11),p=(t%4)/4
 if(p>.8)return
 push(x,y,0,s);c.globalAlpha=1-E((p-.14)/.65)
 for(let i=0;i<33;i++){
  let u=i*2.4,d=(31+r()*30)*(1-exp(-6*p))
  for(let j=0;j<5;j++){
   let l=d-j*(1+r())
   dot(j?'#ffb94799':cream,cos(u)*l,sin(u)*l+43*p*p,.45+r()*.7)
  }
 }
 pop()
}
function vista(j,t){
 let r=seed(22),f='#10294a'
 if(j===0){
  boxy(grad(196,291,'#ffbe76','#38899d','#14355a'),0,196,400,95)
  for(let i=0;i<170;i++)boxy(i%3?'#abedeb66':'#ffdf98',r()*400,r()*79+197,r()*22,1.3)
  path(cream,'206 166L206 209H173Z');path(gold,'209 184V209H225Z');path(ink,'168 212h65l-12 7h-46Z')
 }else if(j===1){
  path(f,'246 272Q250 171 218 136Q262 155 264 272Z')
  for(let i=0;i<9;i++){push(221,138,i*.56-2.65);path(f,'0 0Q42 -49 87 17Q68 1 51 0L44 -6L45 1L20 -2Z');pop()}
  dot('#ffb85b',169,179,22)
 }else if(j===2){
  push(199+sin(t)*16,226)
  line(ink,2,-18,-31,0,-57,21,-31);boxy(ink,-61,-36,122,72,9)
  boxy(red,-59,-30,118,59,7);boxy(gold,-59,6,118,4)
  for(let i=-51;i<50;i+=22)boxy(cream,i,-24,17,23,3)
  dot(cream,45,18,5);glow(45,18,17);pop()
  line(ink,2,0,145,200,169,400,121)
 }else{
  path('#c5e2e8','0 249Q181 197 400 236V288H0')
  for(let x=72;x<360;x+=37){
   push(x,242,0,.5+r())
   for(let i=0;i<3;i++){push(0,-i*18);path(f,'-22 0L0 -39L22 0Z');path(cream,'-19 -7L0 -39L13 -16L2 -21Z');pop()}
   pop()
  }
  for(let i=0;i<110;i++)dot(cream,r()*400,(r()*280+t*24)%280,r()*2)
 }
}
function lamp(x,y){
 glow(x,y,54);glow(x,y,24)
 line(ink,4,x,y-21,x,y+17)
 boxy('#633833',x-10,y-13,20,27,4);boxy('#ffdb74',x-8,y-12,16,23,3)
 boxy('#fff4ac',x-6,y-10,9,18,2);boxy(ink,x-12,y-16,24,5,2)
}
function plant(x,y,s){
 push(x,y,0,s)
 for(let i=-3;i<=3;i++){
  push(0,0,i*.4);dot(i%2?'#116467':'#207978',0,-17,5,19);line('#63ac7b',1,0,-23,0,0);pop()
 }
 path('#b44b32','-13 0H13L10 19H-9Z');boxy('#f18c48',-16,-3,32,6,1);pop()
}
function windowpane(x,y,w,h,lit){
 push(x,y)
 boxy('#0d1933',-4,-4,w+8,h+10,2)
 boxy(lit?grad(0,h,'#ffb04b','#ffec95','#e98035'):'#294666',0,0,w,h)
 if(lit){
  path('#cc552c99','0 0Q5 14 15 24L0 34Z');dot('#a83d28',w*.77,h*.86,5,9)
  glow(w/2,h/2,w*1.4,'#ffb84d44')
 }
 line('#4a2934',3,w/2,0,w/2,h);line('#482634',3,0,h*.42,w,h*.42)
 boxy('#15213a',-8,h,w+16,6);boxy('#8f6e64',-8,h,w+16,1.7);pop()
}
function house(i){
 let home=i===0,r=seed(i+6),f=['#984039','#294e68','#226469','#883c44','#415a85'][i]
 // continuous curb is at y=292. the stepped roofs lean away from the road.
 path('#0e203f','24 69L0 108V292H35')
 boxy(grad(33,294,f,'#1a2341',f),24,40,214,251)
 boxy('#0d1934',27,260,213,34)
 boxy(f,36,2,53,43);boxy('#11213d',31,0,65,8)
 boxy('#0a1833',13,33,235,12)
 for(let x=13;x<247;x+=10)dot(x%3?'#73323b':'#aa4640',x,34,6,4)
 for(let x of [51,119,187])windowpane(x,61,33,56,home||r()<.7)
 boxy('#101931',15,127,232,9)
 for(let x=21;x<247;x+=8)line(ink,2.8,x,99,x,127)
 line(ink,4,16,98,247,98);line('#be7e59',1,16,96,245,96)
 plant(51,111,.76);plant(86,117,.5)
 for(let i=0;i<11;i++)dot(i%3?'#fd7155':gold,32+r()*56,84+r()*16,3)
 windowpane(50,172,47,57,true)
 plant(66,268,1.4)
 if(i===1){
  line(ink,2,87,216,104,193)
  boxy('#922933',56,209,39,21,3);boxy('#e25536',57,210,37,18,2)
  dot(ink,67,219,7);dot(gold,87,222,3);line(cream,2,78,215,90,215)
 }
 if(home){
  glow(159,231,129,'#ffb33899')
  path('#401f31','104 275V202A51 51 0 0 1 206 202V275Z')
  path(grad(160,274,'#ffad35','#fff4a2','#ff973d'),'112 275V202A43 43 0 0 1 198 202V275Z')
  for(let i=-2;i<=2;i++)line('#532637',3,155,202,155+42*sin(i*.62),202-42*cos(i*.62))
  boxy('#542337',110,199,90,5)
  path('#1d5262','112 203L154 211V265L112 275Z')
  path('#0f354c','118 210L148 215V238H118ZM118 244H148V260L118 267Z')
  dot(gold,146,242,3)
  lamp(219,196);plant(215,273,.9)
  for(let i=0;i<3;i++){
   boxy('#473040',97-i*7,274+i*8,113+i*14,9)
   boxy(i?'#d98648':'#ffbf5e',97-i*7,274+i*8,113+i*14,4)
  }
 }else{
  windowpane(134,170,62,78,r()>.2);plant(201,268,1.2);lamp(115,190)
 }
 for(let i=0;i<420;i++)boxy('#ffcb9419',27+r()*202,45+r()*218,r()*6,r()*3)
}
function road(){
 let r=seed(589)
 boxy(grad(0,315,'#253957','#1c3356','#102443','#08162f'),0,0,800,315)
 for(let i=0;i<24;i++){
  let y=0.49*i*i+4*i,h=i+4,w=800/round(800/(h*2.25))
  for(let j=0;j<800/w;j++){
   let x=j*w+(i%2?w*.5:0),f=['#47648a','#344972','#687ba1','#315679'][floor(r()*4)]
   for(let a of [x,x-800])if(a+w>=0){
    c.globalAlpha=(.5+r()*.4)*K(1-y/270)
    boxy(f,a,y,w-1,h-1,2+i*.2)
    boxy('#0d244773',a+1,y+1,w-2,h-2,2)
    if(r()<.5)boxy('#cee1ee73',a+3,y+1,r()*w*.7,1.2)
   }
  }
 }
 c.globalAlpha=1
 for(let x of [81,143,261,341,378,441,505,632,690,760]){
  let h=x==81?225:60+r()*116
  for(let i=0;i<130;i++){
   let u=r(),y=u*h
   c.globalAlpha=(1-u)*(.14+r()*.82)
   boxy(i%3?'#f8a54d':'#ffe396',x+(r()-.5)*(19+u*65),y,r()*23+2,.7+r()*2.7,1)
  }
 }
 c.globalAlpha=1
 // two stretches of smooth paving, with a narrow projecting curb
 for(let x of [197,544]){
  for(let j=0;j<3;j++)for(let i=0;i<6;i++){
   let a=x+j*48,y=i*42
   boxy(grad(0,233,'#485f81','#263f61','#102241'),a,y,47,41,2)
   boxy('#abcee74a',a+2,y,42,1)
  }
 }
 for(let x of [260,607]){
  for(let i=0;i<106;i++){
   let y=r()*110
   boxy(i%5?'#85c4e335':'#ffd27b80',x+sin(y/21)*33+r()*47,58+y,r()*25,1.4)
  }
 }
 for(let i=0;i<280;i++){
  push(4+r()*790,15+r()*240,r()*PI)
  boxy([gold,red,teal,'#ffe3b1'][i%4],-2,-1,r()*6,1+r()*2);pop()
 }
}
function street(d,t){
 let offset=d%800,block=round((d-400)/800),near=d-corner(block),bend=exp(-((near/144)**2))
 let slope=-.14+.26*bend
 boxy('#243f5b',0,255,400,90)
 c.drawImage(tile('cielo',800,300,sky,1.5),-d*.12,0,800,300)
 glow(245,70,58,'#ffe6b134');dot(cream,245,70,19);dot('#1d3d6c',252,63,18)
 burst(174,82,t+.47,.96);burst(352,55,t+2,.69)
 if(bend>.08){
  push(-near*.3,0);c.globalAlpha=E((bend-.08)*1.9);vista(block,t);pop()
 }
 push(0,24-180*slope)
 c.transform(1,slope,0,1,0,0)
 for(let i=-1;i<=1;i++){
  let x=i*800-offset,id=(floor(d/800)+i+8)%4
  if(x<400&&x+800>=0)c.drawImage(tile('road',800,315,road),x,266,800.3,315)
  for(let a of [x+164,x+490])if(a<400&&a>-253){
   push(a,0)
   path('#101f39','0 293V54L49 145V248Z')
   for(let i=0;i<4;i++)line('#d79054',4,12+i*9,136+i*8,12+i*9,168+i*6)
   path('#14284a','0 300L47 247H101L87 255Z')
   for(let j=0;j<7;j++)line('#958b81',1,42-j*6,249+j*6,93-j*7,249+j*6)
   pop()
  }
  for(let [u,j] of [[x-75,id],[x+251,4-id]])if(u<400&&u+250>=0){
   c.drawImage(tile('h'+j,250,300,()=>house(j)),u,0,250,300)
  }
  if(x+455<400&&x+575>0){
   push(x+507,166)
   line(ink,6,0,-30,0,130);line('#77634a',1.4,-2,-30,-2,130)
   lamp(0,-40)
   boxy(cream,-57,-3,114,29,5);boxy('#154655',-55,-1,110,25,4)
   text(streets[id],0,17,15,cream,102)
   pop()
  }
 }
 pop()
 // the overhead cables and shaded bulbs
 for(let n=-1;n<3;n++){
  let x=400*n-(d*.68)%400
  if(x>400||x<-400)continue
  push(x,-9)
  path('#09132b','0 0Q190 129 400 0',2)
  for(let i=0;i<15;i++){
   let a=(i+.5)/15,y=a*(1-a)*258
   push(a*380+20*a*a,y,(.5-a)*1.05)
   line(ink,3,0,0,0,7);glow(0,11,19,'#ffac3eaa')
   dot(i%4?cream:'#ff855c',0,10,3.3,4.9);pop()
  }
  pop()
 }
}
function confetti(t,d){
 let r=seed(332)
 for(let i=0;i<76;i++){
  let a=i*1.7+t*2.4
  push((r()*460+4600-d*(.4+r())+sin(a)*8)%460-30,(r()*490+t*(12+r()*20))%490,a*.4)
  boxy([cream,red,gold,teal][i%4],-1,-1,2+sin(a),4+r()*3);pop()
 }
}
// Luggage is drawn up from its axle. The hand stays on the same grip as it tips.
const colors=['#e99837','#ef8464','#6b433d','#4a9baf','#589e89','#895337']
function luggage(k,x,y,angle=0,s=1,wobble=0){
 let f=colors[k],brass='#f9bf62',brown='#602f28',h=[58,55,88,71,42,61][k],w=[40,31,22,32,33,47][k]
 push(x,y,angle,s)
 for(let i of [-1,1]){
  push(i*(w-9),-3,k===3&&i===1?wobble:0)
  dot(ink,0,0,6,7);dot('#9a8f79',-1,1,3);pop()
  line('#877572',4,i*12,-h,i*12,-84);line('#ffe3ae',1,i*12-1,-h,i*12-1,-84)
 }
 boxy(ink,-18,-88,36,9,4);line('#d7a870',2,-14,-87,14,-87)
 if(k===2){
  let shape='-5 -98Q-11 -98 -10 -83L-12 -62Q-27 -57 -18 -39Q-15 -33 -24 -22Q-35 2 0 0Q35 2 24 -22Q15 -33 18 -39Q27 -57 12 -62L10 -89Q9 -100 -5 -98Z'
  path(ink,shape,6);path(f,shape);path(brass,shape,1.5)
  path('#f39658','-4 -83L-6 -58Q-19 -53 -11 -44M-15 -23Q-26 -9 -12 -6',3)
  dot('#c84c2e',5,-17,9);text('♪',5,-13,12)
 }else{
  if(k===1)for(let i of [-1,1]){
   dot(ink,i*22,-58,9,17,i*.26);dot(f,i*22,-58,7,15,i*.26);dot('#ffbb94',i*22,-58,3,10,i*.26)
  }
  let r=k===1?19:8
  boxy(ink,-w-3,-h-4,w*2+7,h+5,r+1)
  boxy(grad(-h,0,f,[rust,'#d7433a',f,'#16496a','#22666a','#492338'][k]),-w,-h-1,w*2,h-1,r)
  boxy('#ffffff1c',-w+3,-h+1,w*2-13,h-6,r)
  line('#fff2aa99',2,6-w,3-h,w-10,3-h)
  if(k===1){
   dot(cream,0,-21,20,13)
   for(let i of [-1,1])dot(ink,i*13,-32,3)
   dot(brown,0,-23,5,3);path(brown,'-6 -19Q-2 -15 0 -20Q2 -15 6 -19',1.4)
  }
  if(k===3)for(let i=-2;i<=2;i++){
   boxy('#0c3e58aa',i*10-3,-h+10,6,h-21,3);boxy('#87d4cf',i*10-3,-h+11,2,h-25,1)
  }
  if(k===4){boxy('#f55639',-w,-h,w*2,13,5);boxy(cream,-6,-h+9,12,9,2);dot('#ffbd55',7,-14,6);dot('#ffbd55',-7,-14,6)}
  if(k===5||k===0){
   for(let i of [-1,1]){
    let a=i*(w-4)
    boxy(brown,a-6,-h-1,12,11,3);boxy(brown,a-6,-14,12,11,3)
    dot(brass,a,-h+4,1.6);dot(brass,a,-9,1.6)
    boxy(brown,i*(w-17)-4,-h-2,8,h,1)
    boxy(brass,i*(w-17)-5,-h+9,10,8,2);boxy(brown,i*(w-17)-3,-h+11,6,4)
   }
   if(k===0){
    push(-9,-35,-.21);boxy(cream,-14,-10,28,20,1)
    boxy('#358b93',-12,-8,24,16);dot(gold,5,-3,4);path(cream,'-12 8L-4 -4L3 5L6 1L12 8Z');pop()
    dot(cream,14,-21,11);dot(red,14,-21,9)
    path(cream,'14 -28L16 -23L21 -23L17 -19L18 -14L14 -17L9 -14L10 -19L7 -23L12 -23Z')
    push(-22,-16,.17);boxy(cream,-10,-4,20,8);line(teal,3,-8,0,8,0);pop()
   }else{
    line(ink,3,-w,-h+15,w,-h+15);boxy(brass,-8,-h+11,16,15,1);dot(brown,0,-h+18,2)
   }
  }
 }
 pop()
}
const skin='#db824e'
function walker(x,y,d,t,s,lag,k,speed){
 let p=d/17,step=sin(p),bounce=abs(step)*4,rough=surface(d),bad=k===3?sin(d/5)*speed:0,
 rattle=rough*speed*(sin(d*.36)*1.4+.7*cos(d*.71)),tilt=.19+lag*.007+bad*.047+rattle*.011
 push(x,y,0,s)
 dot('#051429aa',-10,2,62,9)
 let bx=-80-lag+bad*6,by=22+rattle+bad*3
 dot('#071228aa',bx,24,51,8)
 for(let i of [1,-1]){
  let u=10*i+step*18*i,h=-max(0,i*cos(p))*13*K(abs(speed)*2)-i*3
  line(ink,18,7*i,-45,u,h-7);line(i===1?'#90acb5':'#e3d6ac',14,7*i,-45,u,h-7)
  for(let j of [-4,2])line('#2f6273',2.4,7*i+j,-45,u+j,h-7)
  push(u,h,-max(0,i*cos(p))*.41*K(speed*2))
  boxy(ink,-9,-8,28,12,6);boxy('#feaa37',-8,-10,25,9,5);dot('#ffce62',11,-7,7,5);pop()
 }
 push(0,-bounce,0)
 let hand=30-step*9
 line('#9c2530',17,13,-83,hand,-57);dot(skin,hand,-52,7)
 path('#801c2c','-18 -92Q5 -104 19 -89L33 -37Q17 -28 -35 -35Z',4)
 path(grad(-95,-32,'#ff6936','#ee4229','#b82b2e'),'-18 -92Q5 -104 19 -89L33 -37Q17 -28 -35 -35Z')
 path('#ff7440','14 -87Q29 -64 29 -40L20 -39Z')
 path('#811e2d','-28 -42Q-2 -38 26 -43',1.5)
 line('#b82b2e',1.5,2,-82,-2,-45)
 push(1,-109,sin(p)*.031)
 dot('#351f31',-2,0,29,27);dot(skin,11,0,20,21);dot('#ffae69',30,4,5,4)
 dot('#311d2c',23,0,2);dot('#ce5134',18,7,5,3)
 for(let i=0;i<6;i++)dot('#321f30',-21+i*6,7+sin(i*.8)*6,10)
 dot('#ffae69',8,5,6,7)
 push(-2,-13,.12)
 dot('#ffb932',2,-10,29,24)
 for(let i=-2;i<3;i++)line('#dc7221',1.6,i*7,-28,i*11,-9)
 dot(cream,-8,-34,11);dot('#ffd475',-11,-31,8)
 boxy('#a23729',-33,-10,68,16,7);boxy('#ffcd4b',-33,-12,68,14,6)
 line('#ff7731',3,-30,-5,31,-5);pop();pop()
 push(-21,-86,-.2+sin(t*3)*.11)
 path('#208791','0 0Q-9 29 -42 25L-38 12Q-17 16 -10 0Z');line(cream,3,-34,13,-34,24);pop()
 path('#11485b','-24 -95Q-13 -70 21 -88L19 -82Q-3 -62 -24 -84Z')
 line('#21868a',13,-21,-91,7,-87,21,-92);line('#6ad0b0',2,-24,-95,5,-91,22,-95)
 pop()
 luggage(k,bx,by,tilt,1,bad*.6)
 let hx=bx+84*sin(tilt),hy=by-84*cos(tilt),ey=-61-bounce
 line('#992534',21,-13,-80-bounce,-31,ey,hx+8,hy)
 line('#ed482a',17,-14,-82-bounce,-32,ey-3,hx+9,hy-2)
 line('#ff783e',3,-18,-87-bounce,-35,ey-9,hx+9,hy-8)
 dot('#ffba74',hx,hy,8,7);line('#d77342',1,hx-1,hy,hx,hy+5);pop()
 return [x+hx*s,y+hy*s]
}
function neighbors(j,x,y,d,t){
 let wave=sin(t*6)*.25,head=E(1-abs(d-2310)/66)*7
 push(x,y)
 dot('#07162a98',0,0,87,8)
 function neighbor(x,coat,h,up){
  push(x,0,0,h)
  for(let i of [-1,1]){
   let a=i*(11+sin(t*5)*4)
   line('#182335',9,i*6,-34,a,-4);boxy('#ffb851',a-6,-6,13,6,2)
  }
  path(coat,'-14 -59Q1 -68 14 -59L21 -23Q0 -17 -22 -24Z')
  if(up){
   push(-10,-54,wave);line(coat,10,0,0,-15,7,-21,-14);dot(skin,-21,-18,5);pop()
  }
  push(0,j===2?head:0)
  dot('#432236',0,-76,16);dot(skin,-4,-72,14)
  dot(ink,-10,-73,1.5);path(ink,'-12 -67Q-9 -64 -6 -67',1)
  boxy(ink,-23,-86,43,6,3);boxy(ink,-13,-98,27,16,5)
  boxy('#f9b644',-13,-90,27,4)
  line(cream,6,-13,-59,9,-58);pop();pop()
 }
 if(j===0){
  neighbor(-46,teal,1,true);neighbor(46,'#b83850',1.1,false)
  for(let i of [-1,1]){
   line('#f5b962',3,i*8,-25,i*8,-44,i*26,-44)
   line(i===1?'#b83850':teal,10,i*37,-54,i*26,-44);dot(skin,i*24,-43,5)
  }
  boxy('#5f2e30',-22,-31,44,30,5);boxy('#d47b38',-20,-29,40,25,5)
  for(let i of [-1,1])boxy(gold,12*i-2,-31,5,28)
 }else if(j===1){
  luggage(5,38,-3,-.31,.46)
  for(let i of [-1,1])dot('#87ad58',-21+i*17,-6,6,8)
  line('#be8640',2,0,-20,25,-40)
  dot('#86b75b',-48,-23,12);dot(ink,-53,-25,2)
  dot('#376248',-17,-21,28,20)
  for(let i=0;i<5;i++)dot('#83a74a',-35+i*9,-23-abs(sin(i*.8))*8,5,7)
  line('#ffcb65',5,-43,-13,8,-13)
 }else{
  neighbor(57,'#637998',1.18,false)
  line('#637998',12,48,-62,27,-51);dot(skin,24,-50,6)
  for(let i of [-61,10])dot(ink,i,-5,6)
  boxy('#c78549',-81,-14,117,7,2);boxy(ink,-74,-94,99,81,3)
  boxy('#562e30',-69,-89,89,42,3);boxy('#3e242c',-67,-43,85,27)
  line(gold,1,-65,-86,16,-86,16,-52,-65,-52,-65,-86)
  boxy(cream,-78,-55,99,11)
  for(let i=0;i<19;i++){let a=-76+i*5;boxy(ink,a,-55,.8,11);if(![2,6].includes(i%7))boxy(ink,a,-55,3,6)}
  dot(gold,-25,-65,5,2);line(gold,5,-34,-17,-18,-17)
 }
 pop()
}
function surface(d){
 let x=(d+156)%800
 return (x>197&&x<341||x>544&&x<688) ? .1 : 1
}
function walk(k,d,t,lag,speed,cue,lead=0,postcard=false){
 street(d,t)
 let bend=exp(-((((d%800)-400)/150)**2))
 let x=240+18*bend+lead,y=388-13*bend
 for(let j=0;j<3;j++){
  let delta=(postcard?corner(j):720+j*795)-d,u=107+delta*.95
  if(u<-100||u>500)continue
  neighbors(j,u,339-.09*(u-100),d,t)
  if(abs(delta)<146){
   let X=max(64,min(336,u)),Y=j===1?252:postcard?112:178
   boxy(cream,X-59,Y,118,32,16)
   line(cream,6,X,Y+30,X-5,Y+36)
   text(voices[j],X,Y+21,16,ink,107)
  }
 }
 let [hx,hy]=walker(x,y,d,t,1-.09*bend,lag,k,speed)
 confetti(t,d)
 if(cue){
  push(hx,hy)
  c.strokeStyle=cream;c.lineWidth=2.2;c.beginPath();c.arc(0,0,17+sin(t*3),0,tau);c.stroke()
  pop()
 }
 boxy(grad(422,500,'#07172e00','#07172eec'),0,422,400,78)
 text('12:01 a. m.',54,474,17)
 line('#bec5bf66',2,122,469,366,469)
 let u=122+244*d/end
 line(gold,2,122,469,u,469)
 for(let i=0;i<4;i++){push(122+244*corner(i)/end,469,PI/4);boxy(cream,-4,-4,8,8);boxy(d>=corner(i)?gold:night,-3,-3,6,6);pop()}
 dot(gold,u,469,5)
 path(cream,'359 468l7 -6 7 6M361 467v8h10v-8',1.8)
}
function paint(g,w,h,draw){
 c=g;push(0,0,0,w/400,h/500);c.lineCap=c.lineJoin='round'
 draw()
 c.drawImage(tile('paper',800,1000,grain,1),0,0,400,500);pop()
}
// The ticket and its reverse are also the two halves of the saved print.
const trip='algún día de este año',seat='asiento · a mi lado',here='aquí',you='tú',me='yo'
function ticket(a,y,back,angle=0,flip=1){
 let [,to,line1,guest,sender,answer]=a,blue='#153458',g='#a3372a'
 push(200,y,angle,1,flip)
 boxy('#050f24aa',-166,-93,336,201,10)
 boxy(grad(-100,100,'#fff3cb','#ffdda0'),-168,-100,336,200,9)
 for(let i=-155;i<=155;i+=12){
  let stripe=(i+155)%24?blue:g
  boxy(stripe,i,-96,7,3)
  boxy(stripe,i,93,7,3)
 }
 for(let j of [-1,1]){
  dot(night,j*168,38,8)
  dot(g,j*141,-68,3.4)
 }
 c.setLineDash([3,4]);line('#a46143',1,-159,38,159,38);c.setLineDash([])
 if(!back){
  text(here,0,-69,18,g,202)
  path(g,'0 -63V-51M-5 -56L0 -51L5 -56',1.5)
  let rows=G.fold(to,17,2)
  rows.forEach((s,i)=>text(s,0,rows.length===1?4:-20+i*28,rows.length===1?38:26,blue,305,600,true))
  text(trip,0,29,15,g,267)
  text(guest||(answer?me:you),-79,61,18,blue,137)
  text('&',0,61,16,g)
  text(sender||(answer?you:me),79,61,18,blue,137)
  text(seat,0,83,16,g,286)
 }else{
  text(answer?guest||me:sender||me,0,-62,19,g,236)
  let rows=G.fold(answer?replies[answer-1]:line1,21,3)
  rows.forEach((s,i)=>text(s,0,-5+(i-(rows.length-1)/2)*26,rows.length===1?29:23,blue,306,500,true))
  text(answer?sender||you:guest||you,0,72,20,g,261)
  for(let i of [-1,1])text('✦',138*i,73,21,g)
 }
 pop()
}
function doorstep(){
 let r=seed(17)
 boxy(grad(0,500,'#13394a','#15465a','#102442'),0,0,400,500)
 for(let j of [-1,1]){
  push(200,0,0,j,1)
  boxy('#0c2339',16,-20,146,202,8)
  boxy('#24516a',24,-20,134,194,8)
  boxy('#0f273d',185,0,8,222)
  boxy('#152944',-1,193,202,7)
  pop()
 }
 boxy(grad(211,500,'#ffcc70','#8a4934','#532c33','#172138'),0,211,400,289)
 for(let x=-250;x<640;x+=55)line('#633737',3,200+(x-200)*.45,212,x,500)
 boxy(grad(0,207,'#ff9c2000','#ff9c2025','#febf42aa'),0,0,400,214)
 boxy('#ffefa3',0,206,400,6)
 boxy('#482835',0,451,400,49);boxy('#b07046',0,452,400,5)
 for(let i=0;i<160;i++)boxy('#ffce8426',r()*400,218+r()*226,2+r()*45,2)
 for(let i=0;i<32;i++){
  push(r()*400,220+r()*275,PI*r())
  boxy([gold,teal,red,cream][i%4],-2,-4,5,10);pop()
 }
 boxy('#07163277',0,0,400,500)
 glow(59,205,98);glow(358,205,89)
}
function reveal(a,t,tear,turn,live){
 let zoom=E(t*2),lid=E((t-.84)*2.2),up=E((t-1.1)*1.25),f=colors[a[0]]
 if(zoom<1){
  push(154,402,0,1+zoom);c.translate(-154,-402)
  walk(a[0],end,1,0,0,false);pop()
 }
 if(zoom){
  push();c.globalAlpha=zoom
  c.drawImage(tile('step',400,500,doorstep),0,0,400,500);pop()
 }
 if(!zoom)return
 push(162+38*zoom,404-27*zoom,.16*(1-zoom),.26+.74*zoom)
 c.globalAlpha=zoom
 dot('#070e2099',0,48,194,27)
 boxy(ink,-55,27,110,41,14);boxy('#925134',-45,33,90,23,9)
 boxy(ink,-158,-109,316,158,22);boxy(f,-154,-106,308,148,19)
 boxy('#4b2930',-147,-100,294,125,16)
 boxy('#281f30',-139,-93,278,112,14)
 for(let i=-2;i<=2;i++)line('#714139',4,63*i,-60,57*i,15)
 push(0,-100,0,1,cos(lid*2.8))
 if(lid<.56){
  let k=a[0],s=[3,2.1,1.64,2.55,3.2,3][k]
  boxy(f,-154,-5,308,141,14)
  push();c.beginPath();c.rect(-155,-8,310,150);c.clip()
  luggage(k,0,143,0,s,.2);pop()
 }else{
  boxy(f,-153,0,306,133,14);boxy('#623637',-144,9,288,116,9)
  for(let i=-2;i<=2;i++)line('#995449',3,i*60-18,11,i*60+18,122)
 }
 pop()
 for(let i of [-1,1]){
  let shift=E((t-(i===-1?.53:.78))*13)
  boxy(ink,i*102-15,15,30,26,4);boxy(gold,i*102-12,17,24,21,3)
  boxy('#7c412d',i*102-8,21,16,12,2);boxy(cream,i*102-9,12+shift*20,18,10,3)
 }
 pop()
 if(!up)return
 let y=241-62*tear+(1-up)*225
 glow(200,326,167,'#ffab4955')
 push()
 c.beginPath();c.rect(0,0,400,377);c.clip()
 if(tear<1&&up>.82){
  boxy('#f9c887',33,339+tear*34,334,52,2)
  for(let i=37;i<365;i+=8)dot('#754032',i,343+tear*34,1.7)
 }
 if(tear>0&&tear<1)for(let i=0;i<42;i++){
  let u=K(tear*2-i/42)
  dot(cream,367-8*i+sin(i)*13*u,341-34*sin(u*PI)+u*45,1.8,3,i)
 }
 let flip=cos(PI*turn)
 ticket(a,y,flip<0,-.034+.055*tear+.08*sin(tear*PI),max(.012,abs(flip)))
 pop()
 if(!live&&turn===1){
  text(a[1],200,343,24,cream,328,600)
  text($('#wish').textContent,200,484,14,cream,350,400)
 }
}
function photo(g,a){
 paint(g,1080,1350,()=>{
  boxy(grad(0,500,'#203e60','#081830'),0,0,400,500)
  confetti(3,0);ticket(a,135,false,-.035);ticket(a,359,true,.037)
  text($('#wish').textContent,200,487,14,cream,354,400)
 })
}
// The short film cuts from the second turn to the piano, then back to the step.
function route(t){
 return t<5.25?1570*K((t-.75)/4.5):t<7.35?2310+(t-6)*142:end
}
function clipFrame(g,t,w,h,a){
 paint(g,w,h,()=>{
  if(t<7.35){
   let d=route(t),pace=K((t-.7)*4)
   walk(a[0],d,t,16*pace,pace,t<.7)
  }else reveal(a,t-7.35,E((t-10.1)*2.6),E((t-10.58)*2.26),false)
 })
}
// The two wheels share the distance counter, not a running timer.
function sounds(rate){
 const r=seed(156),noise=()=>r()*2-1
 function buf(seconds,fn){
  let b=new AudioBuffer({sampleRate:rate,numberOfChannels:1,length:round(seconds*rate)})
  if(fn){let x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=fn(i/rate,i)}
  return b
 }
 function add(dest,b,t,gain=1){
  let d=dest.getChannelData(0),s=b.getChannelData(0),start=round(t*rate)
  for(let i=0;i<s.length&&i+start<d.length;i++)d[start+i]+=gain*s[i]
 }
 let low=0,slow=0
 const roll=buf(1,t=>{
  low+=.24*(noise()-low);slow+=.045*(low-slow)
  return (.125*(low-slow)+.13*slow)*min(1,t*200,(1-t)*200)
 }),stone=buf(.07,t=>.12*exp(-63*t)*(sin(tau*t*(196-930*t))+.45*noise())+.05*exp(-170*abs(t-.025))*sin(t*1897)),
 squeak=buf(.16,t=>.062*sin(tau*t*(1080+58*sin(25*t)))*sin(t*PI/.16)**3),
 latch=buf(.19,t=>(.17*noise()+.14*sin(4250*t))*(exp(-156*t)+.7*exp(-198*abs(t-.041)))+.066*sin(t*12700)*exp(-21*t)),
 rip=buf(.39,t=>.17*noise()*(.6+.4*sin(110*t+t*t*290))*sin(t*PI/.39)),
 boom=buf(2,t=>{
  slow+=.015*(noise()-slow)
  return (.48*slow+.027*sin(t*(335-24*t))+.07*noise()*(sin(43*t)>.84?1:.09))*exp(-2.6*t)*K(33*t)
 }),radio=buf(6.4)
 // Three bars through the open window.
 for(let j=0;j<3;j++){
  for(let b of (j===1?[1,2]:[0,1.5,3]))add(radio,buf(.1,t=>.08*exp(-47*t)*(sin(14230*t)+.4*sin(21110*t))),j*2+b*.5)
  for(let [i,n] of [[0,-12],[1.5,0],[2,4],[3.5,7],[5,4],[6,2]]){
   let f=220*2**((n+[0,5,0][j])/12)
   add(radio,buf(.57,t=>.08*K(t*80)*exp(-7*t)*(sin(tau*f*t)+.31*sin(tau*f*2*t))),j*2+i*.25)
  }
 }
 return {buf,add,roll,stone,squeak,latch,rip,boom,radio}
}
const limit=x=>.38*Math.tanh(x/.38)
function track(rate,k){
 let s=sounds(rate),out=s.buf(13),x=out.getChannelData(0),r=s.roll.getChannelData(0),q=0
 s.add(out,s.boom,.06);s.add(out,s.boom,5.2);s.add(out,s.radio,.79)
 for(let i=0;i<rate*7.35;i++){
  let t=i/rate,d=route(t),m=surface(d),speed=t<5.25?349:142
  if(!d)continue
  q+=speed/214
  x[i]+=r[floor(q)%rate]*(.23+.7*m)
  if(floor(d/18)!==floor(route(t-1/rate)/18)){
   s.add(out,s.stone,t,m*.8)
   if(k===3&&floor(d/18)%6===0)s.add(out,s.squeak,t)
  }
 }
 for(let t of [7.88,8.13])s.add(out,s.latch,t)
 s.add(out,s.rip,10.1)
 for(let i=0;i<x.length;i++)x[i]=limit(x[i])
 return out
}
let ac,mix,sfx,wheel,hum,muted=false,radio=false,stoneAt=0,fireAt=0
function play(b,amp=1,loop=false,when=0){
 if(!ac||!b||muted)return
 let a=ac.createBufferSource(),g=ac.createGain()
 a.buffer=b;a.loop=loop;g.gain.value=amp;a.connect(g);g.connect(mix);a.start(when)
 return [a,g.gain]
}
function listen(){
 if(muted||document.hidden)return
 try{
  if(ac?.state==='closed')quiet()
  if(!ac){
   ac=new (window.AudioContext||window.webkitAudioContext)()
   mix=ac.createWaveShaper()
   mix.curve=Float32Array.from({length:2049},(_,i)=>limit(i/1024-1));mix.connect(ac.destination)
   sfx=sounds(ac.sampleRate)
   ;[wheel,hum]=play(sfx.roll,0,true)
   fireAt=clock+4;if(stage==='walk')play(sfx.boom)
  }
  if(ac.state!=='running'){
  let pending=ac
  ac.resume().catch(()=>{})
  setTimeout(()=>{
   if(ac!==pending||ac.state==='running')return
   soundFailed()
  },900)
 }
 }catch{soundFailed()}
}
const retrySound='todavía no suena. toca la bocina para intentarlo otra vez.'
function soundFailed(){
 quiet();muted=true;G.loud(false)
 volume.dataset.on='false';volume.setAttribute('aria-label','con sonido')
 if(!info.textContent)info.textContent=retrySound
 if(stage==='walk')update()
}
function quiet(){G.close(ac);ac=hum=wheel=null;stoneAt=0}
function rolling(old,d,speed){
 if(ac?.state!=='running')return
 let t=ac.currentTime,m=surface(d)
 hum.setTargetAtTime(K(speed)*(.25+.7*m),t,.027)
 wheel.playbackRate.setTargetAtTime(.48+speed*.68,t,.03)
 if(clock>fireAt){fireAt=clock+6;play(sfx.boom)}
 if(!radio&&d>=325){radio=true;play(sfx.radio)}
 let count=floor(d/18),last=floor(old/18),n=min(abs(count-last),6)
 for(let i=0;i<n;i++){
  let at=max(t,min(t+.064,stoneAt))
  stoneAt=at+.009
  play(sfx.stone,m*(.33+.56*K(speed)),false,at)
  if(v[0]===3&&(last+(i+1)*Math.sign(count-last))%6===0)play(sfx.squeak,.85,false,at)
 }
}
const touch=matchMedia('(any-pointer:coarse)')
let d,lead=0,clock=0,raf,last=now(),lag,velocity,pace,old,hand,key=0,auto=false,stage,age,tear,turn,front,still,stamp,
    sleeping=false,busy=false,preview=false,file,photoFile,attempt=0
function button(s,fn){
 let b=document.createElement('button');b.textContent=s;b.type='button';b.onclick=fn;bar.append(b)
}
function fresh(){
 file=null;film.textContent='en video';info.textContent='';box.hidden=true;box.value=''
}
function send(a){G.send(location.origin+'/es/suitcase/you/#'+G.write(a),{info,box})}
function details(){
 return [here,v[1],trip,v[3]||(v[5]?me:you),v[4]||(v[5]?you:me),seat]
}
function ticketWords(full=true){
 let [start,place,when,guest,sender,where]=details()
 let rows=[start,place,when,where,'para ⁨'+guest+'\u2069','de ⁨'+sender+'\u2069']
 if(full)rows.push(v[2])
 if(full&&v[5])rows.push('respuesta de ⁨'+guest+'\u2069',replies[v[5]-1])
 return rows
}
function words(){G.bigger(ticketWords().join('\n'))}
function message(a,b=''){
 say.textContent=a
 if(b){let s=document.createElement('small');s.dir='auto';s.textContent=b;say.append(s)}
}
function update(){
 let i=round((d-400)/800)
 let marker=abs(d-corner(i))<125?i:-1
 let j=[720,1515,2310].findIndex(x=>abs(d-x)<140)
 let needTap=touch.matches&&!muted&&ac?.state!=='running'&&!d
 let state=[stage,auto,marker,j,still,d===0,front,needTap].join()
 if(state===stamp)return
 stamp=state
 C.setAttribute('aria-label',types[v[0]])
 if(stage==='walk'){
  let prompt=still?'cuatro esquinas, un deseo':d?'tira hacia adelante o hacia atrás':needTap?'toca el asa y tira hacia la derecha':'tira del asa hacia la derecha'
  let hint='una vuelta a la manzana para un año de viajes.'
  if(marker>=0){
   prompt=streets[marker]
   hint=signs[marker]+' · '+(marker+1)+' / 4'
   if(still&&marker<3)hint+=' · '+voices[marker]
  }
  if(j>=0){prompt=voices[j];hint=['dos asas, una maleta','una tortuga con maleta','un piano con ruedas'][j]}
  message(auto&&marker<0&&j<0?'un minuto después de medianoche':prompt,!d&&broken&&!preview?broken:hint)
  C.setAttribute('aria-label',types[v[0]]+'. '+(still?'toca o usa las flechas del teclado.':'arrastra o usa las flechas del teclado.'))
 }else if(stage==='open')message('otra vez en la puerta.')
 else if(stage==='paper'){
  message(v[1],still?'toca el boleto.':'tira del boleto hacia arriba.')
  C.setAttribute('aria-label',ticketWords(false).join('. '))
 }
 else if(stage==='tear')message('había algo al reverso.')
 else{
  message(front?v[1]:v[5]?replies[v[5]-1]:v[2],front?trip:v[5]?v[3]:v[4])
  C.setAttribute('aria-label',ticketWords().join('. '))
 }
}
function ui(){
 let focus=bar.contains(document.activeElement)?document.activeElement:null
 bar.replaceChildren();stamp='';update()
 C.classList.toggle('finished',stage==='done')
 $('#wish').hidden=!['paper','done'].includes(stage)
 if(stage==='walk'){
  if(still&&!auto)button(d===2800?'a casa':'próxima esquina',()=>step(1))
  button(auto?'parar':'camina por mí',()=>{
   listen();auto=!auto;hand=null;key=0
   if(still&&auto){age=d?round((d-400)/800)*3.75:0;restart()}
   ui()
  })
 }else if(stage==='paper'){
  button('desprender',detach)
  button('leer',()=>G.bigger(ticketWords(false).join('\n')))
 }
 else if(stage==='done'){
  if(!v[5]&&!preview)button('responder',answer)
  button('dale la vuelta',flip)
  button('guardar imagen',savePhoto)
  button('leer',words)
  button('otra vez',()=>{reset(v,preview,true);C.scrollIntoView({block:'nearest'})})
 }
 if(focus){
  let same=Array.from(bar.children).find(b=>b.textContent===focus.textContent)
  ;(same||bar.firstElementChild||C).focus({preventScroll:true})
 }
}
function answer(){
 let focus=bar.contains(document.activeElement)
 bar.replaceChildren();message('responder')
 replies.forEach((s,i)=>button(s,()=>send([...v.slice(0,5),i+1])))
 button('volver',()=>{fresh();ui()})
 if(focus)bar.firstElementChild.focus()
}
function reset(a,trial=false,replay=false){
 quiet();v=a;preview=trial;radio=auto=false;hand=null;key=0;stoneAt=0
 d=old=lead=lag=velocity=pace=turn=tear=age=0;still=calm.matches
 make.textContent=trial?'editar':'haz una';photoFile=null;attempt++;fresh()
 stage=v[5]&&!replay?'done':'walk';front=false
 if(stage==='done'){turn=tear=1;age=3}
 ui();restart()
}
function arrive(){
 stage='open';age=0;hand=null;auto=false;key=0
 if(hum)hum.setTargetAtTime(0,ac.currentTime,.02)
 if(still){
  if(ac){play(sfx.latch);play(sfx.latch,1,false,ac.currentTime+.25)}
  age=2;stage='paper'
 }
 ui()
}
function step(dir){
 listen()
 auto=false
 let n=d?round((d-400)/800)+1:0
 d=old=n+dir<=0?0:min(end,corner(n+dir-1))
 if(d===end)arrive()
 else{if(d&&ac)play(sfx.stone);ui()}
 restart()
}
function detach(){
 if(stage!=='paper')return
 listen();if(ac)play(sfx.rip)
 stage=still?'done':'tear';age=still?3:2+tear/2.65;hand=null
 if(still)tear=turn=1
 ui();restart()
}
function flip(){
 if(stage!=='done')return
 front=!front;turn=+!front;ui();restart()
}
function draw(){
 paint(ctx,C.width,C.height,()=>{
  if(stage==='walk')walk(v[0],d,still?1:clock,lag,pace,!d&&!auto&&!still,lead,still&&d>0)
  else reveal(v,age,tear,turn,true)
 })
}
function tick(){
 cancelAnimationFrame(raf)
 if(sleeping||busy||G.reading())return
 let time=now(),dt=max(0,time-last);last=time;clock+=dt
 if(stage==='walk'){
  if(still){
   if(auto){
    age+=dt
    let u=min(end,corner(floor(age/3.75)))
    d=old=u
   }
  }else{
   if(auto)d=min(end,d+dt*end/15)
   if(key)d=min(end,max(0,d+key*min(dt,.06)*290))
   let diff=d-old,h=min(.06,dt),target=max(-21,min(26,diff/max(.004,dt)*.068))
   // The camera lets the hand lead the walk a little, then follows it home.
   let pull=hand?57*Math.tanh((d-hand.d)/210):0
   lead+=(pull-lead)*(1-exp(-h*(hand?32:9)))
   // A short damped spring. Only the luggage can coast past its resting point.
   for(let i=0;i<5;i++){
    velocity+=((target-lag)*212-22*velocity)*h/5
    lag+=velocity*h/5
   }
   pace+=(min(1.55,abs(diff)/max(.005,dt)/210)-pace)*(1-exp(-22*h))
   rolling(old,d,pace);old=d
  }
  if(d>=end)arrive()
  else update()
 }else if(stage==='open'){
  age+=dt
  for(let s of [.53,.78])if(ac&&age>=s&&age-dt<s)play(sfx.latch)
  if(age>=2){stage='paper';ui()}
 }else if(stage==='tear'){
  age+=dt;tear=K((age-2)*2.65);turn=E((age-2.44)*2.25)
  if(turn>=1){stage='done';ui()}
 }
 draw()
 if(stage==='walk'&&(!still||auto)||stage==='open'||stage==='tear')raf=requestAnimationFrame(tick)
}
function restart(){last=now();tick()}
function drop(){
 hand=null;key=0
 if(stage==='paper'&&tear){tear=0;draw()}
}
function interrupt(){
 drop();cancelAnimationFrame(raf);quiet()
 if(auto){auto=false;ui()}
}
C.onpointerdown=e=>{
 if(!e.isPrimary||e.button||hand||stage==='open'||stage==='tear')return
 if(auto){auto=false;ui()}
 if(stage!=='done'&&(e.pointerType!=='touch'||ac))listen()
 C.setPointerCapture?.(e.pointerId)
 hand={d,id:e.pointerId,x:e.clientX,y:e.clientY,left:e.clientX,start:e.clientY,w:400/C.getBoundingClientRect().width}
}
C.onpointermove=e=>{
 if(hand?.id!==e.pointerId)return
 if(hypot(e.clientX-hand.left,e.clientY-hand.start)>=12)hand.moved=true
 if(still)return
 if(stage==='walk'){
  let x=e.clientX-hand.x,y=hand.y-e.clientY
  d=max(0,min(end,d+(x*2.35+y*1.6)*hand.w))
 }
 if(stage==='paper'){tear=K((hand.start-e.clientY)*hand.w/105)*.9;draw()}
 hand.x=e.clientX;hand.y=e.clientY
}
C.onpointerup=e=>{
 if(hand?.id!==e.pointerId)return
 let dx=e.clientX-hand.left,up=hand.start-e.clientY,tap=!hand.moved&&hypot(dx,up)<12
 C.onpointermove(e);hand=null
 if(stage==='walk'){listen();if(still&&tap)step(1)}
 else if(stage==='paper'){
  if(tap||up>=12&&up>abs(dx))detach()
  else drop()
 }else if(tap)flip()
}
C.onclick=()=>{
 if(stage==='walk'){
  listen()
  if(!d&&ac)play(sfx.stone)
 }
}
C.onlostpointercapture=C.onpointercancel=e=>{
 if(hand?.id===e.pointerId)drop()
}
function direction(k){return ['ArrowRight','ArrowUp'].includes(k)?1:['ArrowLeft','ArrowDown'].includes(k)?-1:0}
addEventListener('keydown',e=>{
 if(G.reading()||e.target!==C||e.metaKey||e.altKey||e.ctrlKey)return
 let dir=direction(e.key)
 if(stage==='walk'&&dir){
  e.preventDefault()
  if(e.repeat)return
  if(still)return step(dir)
  listen();if(auto){auto=false;ui()}
  key=dir;d=max(0,min(end,d+dir*16))
 }else if(!e.repeat&&(dir||e.target===C&&['Enter',' '].includes(e.key))){
  e.preventDefault()
  if(stage==='paper')detach()
  else if(stage==='done')flip()
  else if(stage==='walk')bar.lastChild.click()
 }
})
addEventListener('keyup',e=>{if(direction(e.key)===key)key=0})
addEventListener('blur',drop)
volume.onclick=()=>{
 muted=!muted;volume.setAttribute('data-on',String(!muted));volume.setAttribute('aria-label',muted?'con sonido':'sin sonido')
 G.loud(!muted)
 if(muted)quiet()
 else{if(info.textContent===retrySound)info.textContent='';listen()}
}
calm.onchange=()=>{
 still=calm.matches
 drop()
 if(still){
  auto=false;lead=lag=pace=velocity=0
  if(hum)hum.setTargetAtTime(0,ac.currentTime,.02)
  if(stage==='walk')d=old=d<400?0:corner(floor((d-400)/800))
  if(stage==='open'){age=2;stage='paper'}
  if(stage==='tear'){age=3;turn=tear=1;stage='done'}
 }
 ui();restart()
}
C.addEventListener('touchend',()=>{
 if(!G.reading()&&stage!=='done'&&ac?.state!=='running')listen()
},{passive:true})
G.nap(()=>{sleeping=true;interrupt()},()=>{sleeping=false;restart()})
window.onhashchange=()=>location.reload()
// A draft belongs to the maker, even when the walk underneath is somebody else's.
let lineIndex=0
function choose(i){
 chosen=i
 Array.from($('#cases').children).forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))
 $('#kind').textContent=types[i];fresh()
}
types.forEach((s,i)=>{
 let b=document.createElement('button'),p=document.createElement('canvas')
 b.type='button';b.setAttribute('aria-label',s);b.onclick=()=>choose(i)
 b.append(p);$('#cases').append(b);p.width=216;p.height=150
 c=p.getContext('2d');c.lineCap=c.lineJoin='round'
 luggage(i,100,131,.13,1.18)
})
function draft(){
 let input=fields.map(e=>e.value.trim()),a=check([chosen,...input,0])
 if(a)return a
 let j=input.findIndex((s,i)=>i<2&&!s||G.letters(s).length>limits[i])
 info.textContent=j<0?'un poco más corto para que quepa en el enlace, por favor.':!input[j]?['¿a dónde?','una frase para el reverso, por favor.'][j]:'hasta '+limits[j]+' letras'
 if(j<0){info.scrollIntoView({block:'nearest'});return}
 let field=fields[j]
 field.setCustomValidity(info.textContent)
 field.focus()
 field.reportValidity()
 field.setCustomValidity('')
}
$('#line').value=lines[0]
G.fit(D)
make.onclick=()=>{
 interrupt();fresh();D.append(footer);D.showModal();D.scrollTop=0
}
D.onclose=()=>{document.body.append(footer);fresh();restart()}
D.oncancel=e=>{if(busy)e.preventDefault()}
$('#dismiss').onclick=()=>D.close()
$('#borrow').onclick=()=>{$('#line').value=lines[++lineIndex%lines.length];fresh()}
$('#try').onclick=()=>{
 let a=draft();if(a){D.close();reset(a,true);listen()}
}
form.oninput=fresh
form.onsubmit=e=>{e.preventDefault();if(!busy){let a=draft();if(a)send(a)}}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files}))return await navigator.share({files})}
 catch(e){if(e.name==='AbortError')return}
 let a=document.createElement('a')
 a.href=URL.createObjectURL(f);a.download=f.name;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function savePhoto(){
 if(photoFile)return share(photoFile)
 let id=++attempt,b=this,p=document.createElement('canvas');p.width=1080;p.height=1350
 photo(p.getContext('2d'),v)
 b.disabled=true
 p.toBlob(blob=>{
  if(id!==attempt)return
  b.disabled=false
  if(!blob){info.textContent='reintentar';return}
  photoFile=new File([blob],'suitcase.png',{type:'image/png'})
  try{if(navigator.canShare?.({files:[photoFile]})){b.textContent='enviar o guardar';return}}catch{}
  share(photoFile)
 })
}
const size={width:1080,height:1350,fps:30}
let recorder
film.disabled=true
import('/weightless/movie.js').then(async m=>{
 if((await m.canFilm({...size,bitrate:5000000,sound:{sampleRate:48000,numberOfChannels:1}})).ok)recorder=m
}).catch(()=>{}).finally(()=>{film.disabled=false})
window.SUITCASE={seconds:13,draw:(g,t,w,h)=>clipFrame(g,t,w,h,v),sound:rate=>track(rate,v[0])}
film.onclick=async()=>{
 if(file)return share(file)
 if(busy)return
 let a=draft();if(!a)return
 busy=D.inert=true;film.textContent='0%';info.textContent='';box.hidden=true
 try{
  if(!recorder)throw 0
  let r=await recorder.film({...size,seconds:13,bitrate:5000000,sound:track(48000,a[0]),
   draw:(g,t)=>clipFrame(g,t,1080,1350,a),onProgress:p=>film.textContent=round(p*100)+'%'})
  file=new File([r.blob],'suitcase.mp4',{type:'video/mp4'});film.textContent='enviar el video'
 }catch{info.textContent='esta vez no hay video. prueba con el enlace.';film.textContent='en video'}
 finally{busy=D.inert=false}
}
choose(0);reset(data)
document.fonts?.load('500 20px Jost').then(()=>{if(!busy)draw()},()=>{})
})()
