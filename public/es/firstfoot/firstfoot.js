/* The first foot. In Scotland and the north of England the first person over the doorstep in the new year sets the luck for the whole house, and they never come empty handed. Somebody who lives too far away to knock picks who’s on the step and packs a bag with four things, each with a line on what it’s for. Whoever gets it hears three knocks, pulls the door open, and one foot comes over the sill. They can send a door back, with a cup on the table. The words are in the link and nowhere else: pointcast.xyz/firstfoot/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),F=$('form'),[,N,T,V]=F.elements,A=$('#go'),Y=$('#say'),R=$('#read'),I=$('form div'),B=$('#film'),calm=matchMedia('(prefers-reduced-motion:reduce)'),
{sin,cos,min,max,PI,exp}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
split=s=>s.split('|'),
who=split('una persona alta con un buen abrigo|una garza con bufanda|alguien con una linterna casi de su tamaño|un perro que trae carbón'),
things=split('carbón|pan|sal|una moneda|jugo de manzana|una llave extra|un libro|un limón|una vela|una semilla|otro regalo'),
lines=split('para que la calefacción se porte bien|para ti, la punta más gruesa, aún caliente|para las papas fritas del camino a casa|para que suenen tus bolsillos|para brindar por este techo|tú sabes por qué|para el tren de vuelta|para el último rayito de sol|para un baño largo|a ver qué sale|'),
ok=(s,l=18)=>typeof s=='string'&&s.trim()&&s.length<400&&G.letters(s).length<=l,
url=a=>location.origin+'/es/firstfoot/you/#'+G.write(a),
item=([i,s,n])=>(n||things[i])+' · '+s,
knocks=[2,2.45,3]
let v=['jo','sam',1,[0,1,3,5].map(i=>[i,lines[i],'']),0],bad='',clip,movie,file,busy
function check(a){
let [n,t,j,l,r]=a
return Array.isArray(a)&&a.length==5&&ok(n)&&ok(t)&&Number.isInteger(j)&&who[j]&&[0,1].includes(r)&&Array.isArray(l)&&l.length==4&&l.every(b=>Array.isArray(b)&&b.length==3&&Number.isInteger(b[0])&&things[b[0]]&&ok(b[1],48)&&(b[0]==10?ok(b[2]):b[2]===''))&&new Set(l.map(b=>b[0])).size==4&&G.write(a).length<=1000
}
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read()
if(!check(a)||location.hash.length>1001)throw 0
v=a
}catch{bad="falta parte del enlace. igual hay regalo."}
function caption([n,t,j,l,r],u){
if(u<=4)return u<2?r?'de vuelta en casa':t+', hay alguien en la puerta':knocks.filter(k=>k<=u).map(()=>'toc.').join(' ')
if(u<5)return '…'
if(r)return 'pasa, '+n+'. ya puse el agua a calentar. — '+t
return u<7.6?'es '+n+'. '+who[j]+'.':u>=13.6?'para '+t+', de '+n:item(l[(u-7.6)/1.5|0])
}
function draw(c,t,w,h,a=clip||v,cap=caption(a,t)){
let [n,to,j,l,r]=a,O=E((t-4)/1.5),door=O*(r?1:1-E(t-8.6)),f=E((t-5.5)/1.65),sit=E((t-7.2)/1.4),warm=E((t-6.6)/1.6),hot=E(t-8.1-max(0,l.findIndex(q=>!q[0]))*1.5),
d='#201933',p='#ffefc7',g='#ffbb56',red='#bd3831',blue='#22616a',
at=(x,y,u=0,z=1)=>{c.save();c.translate(x,y);c.rotate(u);c.scale(z,z)},end=()=>c.restore(),
b=(s,...a)=>{c.fillStyle=s;c.beginPath();c.roundRect(...a);c.fill()},
o=(s,x,y,u,v=u)=>{c.beginPath();c.ellipse(x,y,u,v,0,0,7);c.fillStyle=s;c.fill()},
m=(s,x,u)=>{let q=new Path2D('M'+x);if(u){c.lineWidth=u;c.strokeStyle=s;c.stroke(q)}else{c.fillStyle=s;c.fill(q)}},
light=(x,y,z,s)=>{let a=c.createRadialGradient(x,y,0,x,y,z);a.addColorStop(0,s);a.addColorStop(1,s.slice(0,7)+'00');o(a,x,y,z)},
txt=(s,x,y,z,w=320)=>{c.font='bold '+z+'px Georgia,serif';c.direction=G.way(s);c.textAlign='center';c.fillStyle=p;c.fillText(s,x,y,w)}
at(w/2,h/2,0,min(w/360,h/450));c.translate(-180,-225);c.lineCap=c.lineJoin='round'
b(r?'#383253':'#26505b',-500,-500,1400,1400)
for(let i=0;i<14;i++)for(let k=0;k<16;k++){
let x=i*27+k%2*13,y=k*19
if(r)b('#978bb833',x,y,25,17,2)
else{b('#15334355',x,y,2,19);o('#a7ba944d',x+1,y,4,2)}
}
b(r?'#abc5df':'#743d3e',0,284,360,180)
for(let i=-6;i<=6;i++)m('#351c393b','180 190l'+i*74+' 290',3)
if(!r){
b(d,0,197,360,92);b('#a25c44',0,196,360,6)
for(let x of [12,57]){
at(x,59+x*.8,x==12?-.05:.08)
b(d,-4,-3,46,56);b('#cf8646',0,0,38,48);b(p,4,4,30,40);b(blue,7,7,24,34);o(g,17,19,7);m(d,'7 41V31L16 22L21 29L31 17V41');end()
}
b(d,254,57,106,13)
for(let x of [271,304,337]){
m(g,x+' 63v21q11 10 11 -6',4);o(p,x,63,4)
}
b('#6a3336',2,215,89,103);b('#ae6444',0,206,98,13,3)
b(d,10,231,72,82,[30,30,2,2])
for(let i=0;i<9;i++)o('#573135',14+i*8,299-i%3*4,8,6)
if(hot){
light(45,283,123*hot,'#ff7325d9')
for(let i=0;i<11;i++){
at(44+23*sin(7*i),301,.24*sin(t*8+i),hot)
c.scale(.65,1+.35*sin(9*t+i))
m(i<6?'#ff5b21':g,'0 1Q-29 -10 5 -55Q1 -33 12 -23Q22 -2 0 1');end()
}
}
for(let x=15;x<85;x+=13)b(d,x,291,4,24)
b(d,9,295,76,5)
b('#85304a',246,200,105,137,32);b('#b94342',253,207,91,98,26)
for(let i=0;i<12;i++)o('#822b3f',270+i%3*28,226+(i/3|0)*19,3)
b(red,247,290,105,37,16)
for(let x of [239,327])b('#cf5643',x,268,31,60,13)
m(d,'317 205V126',6);o(g,317,161,9)
m('#e99449','277 150L296 97H337L357 150Z')
o(p,317,150,40,5)
for(let x=-3;x<=3;x++)m('#8e52385e',317+x*6+' 98l'+x*5+' 48',2)
if(warm)light(317,150,154*warm,'#ffde78bc')
}
b(d,94,17,162,292,[81,81,2,2])
b('#ce8052',100,23,150,280,[75,75,0,0])
at(0,0)
b(r?'#db8846':'#223467',106,29,138,271,[69,69,0,0]);c.clip()
if(!r){
o(p,191,60,13);o('#223467',186,56,12)
for(let x=93;x<250;x+=48){
let y=175+21*sin(x)
b('#151e43',x,y,47,257-y);m('#90bce1',x+' '+y+'l23 -24l23 24',7)
for(let i=0;i<6;i++)if((i+x)%3)o(g,x+11+i%3*12,y+16+(i%2)*23,3,6)
}
b('#adcbe8',91,257,180,50)
}else{
light(164,131,188,'#ffe795ff')
b(red,120,190,62,82,18);b(d,108,242,144,14)
o('#cb7035',203,236,30,5);b(blue,187,207,34,34,6)
m(p,'190 239h28l3 -30h-34ZM216 215q21 -5 1 16',5)
at(201,200,.12*sin(3*t));m(p,'0 0q-8 -9 0 -20t0 -23',2);end()
}
function snow(){
for(let i=0;i<126;i++)o('#eefbffca',(i*59+19*t)%360,(i*79+t*(25+i%5*10))%380,1+i%3*.54)
}
if(!r)snow()
for(let i=0;i<180;i++){
let x=i*51%139-69,y=98-(69-22*(i%17)/17)*cos(x/52)
m('#cde9ff69',175+x+' '+y+'l-3 -6m3 4l2 -6',1)
}
for(let i=-2;i<=2;i++)m(d,'175 99l'+102*sin(.57*i)+' '+(-102*cos(.57*i)),4)
end()
b(d,99,95,151,7);b(p,102,299,146,5)
if(!r){
m('#9c3641','105 307H230L250 378H73Z')
for(let y of [315,319,364,369])b(g,y<330?105:86,y,y<330?121:155,2)
}
if(!r){
at(0,0)
if(!f){c.beginPath();c.rect(106,101,138,198);c.clip()}
let X=177+115*sit,Y=284+25*f+20*sit-15*sin(PI*sit)
o('#28153166',X,Y,50,9)
at(X,Y,0,(1+.13*f-.28*sit)*(j==2?.74:1))
for(let i of [1,-1]){
let q=i>0?f:0,y=24*q*(1-sit)-30*sin(PI*q)-36*sit,x=i*(13+7*q)-sit*16
m(j==1?g:d,i*13+' -66l'+(-sit*17)+' 23L'+x+' '+y,j==1?5:15)
at(x,y,-.28*sin(PI*q)+.19*sit,1+q*.36)
if(j==1)m(g,'0 0l15 6M0 0L-9 10M0 0V12',4)
else{b(d,-10,-12,26,18,7);b(g,-10,2,26,3)}
end()
}
if(j==1){
m(p,'5 -81Q-22 -102 6 -128T-9 -158',17)
o(p,-9,-154,23,14);m(g,'-28 -155L-67 -149L-26 -144')
m(d,'-20 -164Q4 -171 31 -146L0 -159')
o(d,-16,-156,3)
o('#cadae5',0,-78,31,42)
m('#65809e','-3 -99Q39 -134 37 -38Q4 -44 -3 -99')
m(red,'-13 -115L15 -108L26 -74',13)
}else{
if(j==3){
o('#cc743f',0,-52,36,38)
m('#cc743f','29 -47q28 -9 21 -32',10)
}else{
m(j?blue:'#803246','-29 -105Q0 -130 29 -105L41 -40Q0 -32 -41 -40Z')
for(let y=60;y<105;y+=15)o(g,1,-y,3)
for(let i of [-1,1]){
at(i*26,-98,-.29*i)
b(j?blue:'#70243e',-10,0,21,53,9);o(d,0,52,9);end()
}
m(g,'-32 -110L0 -95L32 -110',9)
if(j){
m('#ffe38e66','39 -88L123 -154L123 -21Z')
b(d,18,-95,35,24,5);o(p,48,-83,8,18);light(53,-82,64,'#fff788dd')
}
}
at(0,j==3?-91:-134,.11*sin(PI*f)-.09*sit)
o('#492133',0,-8,29)
o(j==3?'#ec9856':'#ce8055',0,0,26)
for(let i of [-1,1]){
o(d,i*10,0,2.6,4)
if(j==3)o('#75383a',i*26,2,9,25)
else o('#492133',i*12,-21,16,9)
}
if(j==3){o(p,0,15,15,11);o(d,0,9,7,5);if(!sit)o(d,0,26,13,10);else o(red,0,23,5,7)}
else m(d,'-6 11q6 5 12 0',2)
end()
}
end()
}
if(!r)end()
if(t<=4&&!r){
b(g,106,297,138,3)
for(let i of [-1,1])b(d,161+i*24,297,28,3+6*E((t-(i<0?3.46:3.72))*13))
}
at(r?244:106,101)
if(r)c.scale(-1,1)
c.transform(1-.91*door,-door*.19,0,1+.26*door,0,0)
for(let k of knocks)if(t>k&&t<k+.3)c.translate(3*sin(50*t)*(1-(t-k)/.3),0)
b('#123443',-2,0,142,198)
b(blue,3,3,132,190)
for(let x of [12,74])for(let y of [12,115]){
b('#62938c',x,y,52,72,2);b('#133949',x,y,51,69);b(blue,x+5,y+6,42,62)
}
o(d,120,99,11);o(g,120,96,9);o(p,117,92,3)
for(let y of [19,162])b(g,-2,y,6,20,2)
b(g,19,83,87,30,4);b(d,21,85,83,26,3)
at(62,103)
if(r)c.scale(-1,1)
txt(r?n:to,0,0,16,77);end()
end()
for(let k of knocks){
let u=(t-k)*3
if(u>0&&u<1){
c.globalAlpha=1-u
for(let i of [-1,1])for(let h of [-1,0,1]){
at(175+i*(63+25*u),192+h*21,h*i*.55)
b(g,0,0,17*i,4);end()
}
c.globalAlpha=1
}
}
if(r)snow()
else{
if(door)for(let i=0;i<64;i++)o('#ffffffaa',111+i*37%121+32*sin(t+i),246+(i*29+80*t)%130,1.8*door)
b('#57253a',201,359,170,52,6);b('#d4874f',196,351,179,14,6)
if(door>.95||f){
let z=E((t-7)/.65)
at(151+8*z,261+82*z)
m(d,'-20 0Q0 -73 20 0',5)
b('#c47631',-31,-24,62,42,8)
o(d,0,-20,31,2+10*z);b(g,-31,-11,62,5)
end()
}
b('rgba(16,22,65,'+(.38-.32*warm)+')',0,0,360,450)
if(door)light(182,209,135*door,'#ffc15e40')
if(f){
light(199,333,73*f+490*warm,'#ffad4655')
for(let i=0;i<54;i++){
let a=warm*(180+i%8*32)
o(g,199+a*sin(i*7),333-a*cos(i*7),2.6*f**4*(1-warm))
}
}
l.forEach(([i],h)=>{
let u=E((t-7.6-1.5*h)*1.35)
if(!u)return
at(159+(!i?-115:i==3?-59:56+38*h)*u,323+(!i?-31:i==3?36:16)*u-116*sin(u*PI),.4*sin(6*u),min(1,u*6))
light(0,0,30,'#ffcc7666')
if(!i){o(d,0,0,12,9);m('#797491','-10 0l6 -7 8 1 -6 3')}
else if(i==1){o('#e7812f',0,0,19,12);m(p,'-10 1l4 -9M0 1l4 -9M10 1l3 -7',3)}
else if(i==3){o(g,0,0,11);o(p,0,0,7,8);if(u>.94){o(p,7,-8,2,7);o(p,7,-8,7,2)}}
else if(i==5){o(g,-9,-5,8);o(d,-9,-5,4);m(g,'-4 0L11 12L16 7M6 8L11 3',4)}
else if(i==7){o('#ffeb63',0,0,16,10);o(blue,10,-9,7,3)}
else if(i==9){b(red,-11,1,22,12,3);m(blue,'0 2V-12',3);o('#73be68',-5,-10,7,4);o('#93d76a',6,-15,7,4)}
else if(i==6){b(blue,-16,-1,32,14);b(p,-11,2,27,7);b(red,5,3,5,12)}
else if(i==10){b(red,-14,-11,28,24);b(g,-3,-12,6,25);m(g,'0 -10q-20 -16 -12 -3h24q8 -13 -12 3',3)}
else{
b(p,-8,-9,16,21,3)
if(i==8)o(g,0,-15,3,7)
else if(i==4){b(g,-6,-6,12,16);b(blue,-4,-17,8,10)}
else b(d,-8,-13,16,6,3)
}
end()
})
}
for(let i=0;i<720;i++)b(i%2?'#ffe19611':'#13083113',i*139%359,i*i*71%389,1+i%4,1)
b('#161429ed',0,388,360,62)
let q=G.fold(cap,36,2)
q.forEach((s,i)=>txt(s,180,q[1]?414+23*i:426,18))
end()
}
function sound(rate){
let b=new AudioBuffer({sampleRate:rate,length:14*rate,numberOfChannels:1}),x=b.getChannelData(0),s=72
function put(start,d,fn){
let y=0
for(let i=0;i<rate*d;i++){
let t=i/rate
y+=.38*((s=s*16807%2147483647)/1073741824-1-y)
x[i+Math.round(start*rate)]+=fn(t,y)*K((d-t)*17)
}
}
;[7,4,4,0,2,0,2,4,0,-3,-3,-5,0].forEach((n,i)=>{
for(let j of [0,1])put(i*.265+j*.07,i==12?.73:.41,t=>{
let u=t*815*2**((n+j*12.09)/12)+.51*sin(29*t+i)
return .045*(sin(u)+.37*sin(2*u)+.17*sin(3*u))*K(t*10)*K((i==12?.73:.41-t)*4)
})
})
;[...knocks,3.46,3.72,6.98].forEach((k,i)=>put(k,.44,(t,y)=>(y*.61+.34*sin(t*(i<3?761:361))+.19*sin(1291*t))*exp(-17*t)*K(t*650)))
put(4,4,(t,y)=>(.22*y+.05*sin(790*t+13*sin(9*t))*exp(-t))*K(t*3)*exp(-.75*t))
put(8.5,5.5,(t,y)=>.09*y*sin(13*t+sin(t*29))**16)
for(let i=0;i<4;i++)put(8.3+i*1.5,.4,(t,y)=>(.22*y+.07*sin((1140+i*520)*t))*exp(-14*t))
return b
}
window.FIRSTFOOT={seconds:14,draw,sound}
let ac,src,t=0,last,raf,hand,stage=0
function play(){
try{
ac??=new AudioContext()
ac.resume()
src?.stop()
src=ac.createBufferSource()
src.buffer=sound(24000)
src.connect(ac.destination)
if(stage==3&&v[4]){src.start(0,t,7.5-t);return}
if(stage==3)src.playbackRate.setValueAtTime(.46,ac.currentTime+7.5-t)
src.start(ac.currentTime,t,stage==1?4:14-t)
}catch{}
}
function paint(){
cancelAnimationFrame(raf)
if(document.hidden||D.open||G.reading())return
let u=now(),d=u-last
last=u
if(stage==1&&(t=min(4,t+d))==4){
stage=2;A.disabled=false;A.textContent='tira para abrir'
}
if(stage==3&&v[4]&&t+d>=7.5)t=14
if(stage==3&&t>=7.5&&A.disabled){A.textContent='saltar al final';A.disabled=false}
if(stage==3&&(t=min(14,t+d*(t>7.5?.46:1)))==14){
stage=4;A.disabled=false;R.hidden=false;A.textContent=v[4]?'otra vez':'responde «pasa»'
}
let q=calm.matches?t<=4?0:t<5.6?5.5:t<7.6?7.15:t<13.6?8.5+1.5*((t-7.6)/1.5|0):14:t
let s=caption(v,t)
draw(C.getContext('2d'),q,900,1125,v,s)
if(Y.textContent!=s)Y.textContent=s
if(stage==1||stage==3)raf=requestAnimationFrame(paint)
}
function send(a,info,box){G.send(url(a),{info,box})}
A.onclick=()=>{
if(stage==3){src?.stop();t=14;paint();return}
if(stage==4&&!v[4])return send([...v.slice(0,4),1],$('#out'),$('[readonly]'))
if(stage==4){t=stage=0;R.hidden=true}
$('#out').textContent='';stage=stage==2?3:1;last=now()
A.disabled=true;A.textContent=stage==1?'escuchando…':'abriendo…'
play();paint()
}
C.onpointerdown=e=>{
if(!e.isPrimary||e.button||stage!=0&&stage!=2)return
C.setPointerCapture(e.pointerId);hand=e
}
C.onpointermove=e=>{
if(hand?.pointerId!=e.pointerId||stage!=2||calm.matches)return
t=4+1.5*K(Math.hypot(e.clientX-hand.clientX,e.clientY-hand.clientY)*2/C.clientWidth)
paint()
}
C.onpointerup=e=>{if(hand?.pointerId==e.pointerId){hand=null;A.click()}}
C.onpointercancel=C.onlostpointercapture=e=>{if(hand?.pointerId==e.pointerId){hand=null;if(stage==2){t=4;paint()}}}
R.onclick=()=>G.bigger(v[4]?caption(v,14):[v[0],who[v[2]],...v[3].map(item),caption(v,14)].join('\n\n'))
G.nap(()=>{hand=null;cancelAnimationFrame(raf);ac?.suspend()},()=>{last=now();if(!D.open)ac?.resume();paint()})
$('#out').textContent=bad
C.setAttribute('aria-label',v[4]?'la puerta desde fuera. hay una taza esperando.':'una puerta con escarcha en el vidrio de arriba.')
paint()
function options(a,l){for(let s of l)a.add(new Option(s))}
options(V,who)
let rows=[0,1,3,5].map((i,j)=>{
let a=document.createElement('div')
a.innerHTML='<select aria-label="regalo '+(j+1)+'"></select><input dir="auto" placeholder="tu propio regalo"><input required="" dir="auto" placeholder="para qué es">'
$('section').append(a)
let [s,n,w]=a.children
options(s,things)
s.selectedIndex=i
let stock=''
s.onchange=()=>{
n.required=s.selectedIndex==10;n.hidden=!n.required
let next=lines[s.selectedIndex]
if(!w.value.trim()||w.value==stock)w.value=next
w.setAttribute('aria-label','regalo '+(j+1)+', '+s.value+', para qué es')
stock=next;fresh()
}
s.onchange()
return [s,n,w]
})
for(let a of F.querySelectorAll('[placeholder]:not([aria-label])'))a.setAttribute('aria-label',a.placeholder)
function fresh(){
file=null;I.textContent='';B.textContent='en video';$('form [readonly]').hidden=true
}
G.fit(D)
F.oninput=fresh
$('#make').onclick=()=>{
ac?.suspend();D.showModal();D.scrollTop=0
}
$('#back').onclick=()=>D.close()
D.oncancel=e=>{if(busy)e.preventDefault()}
document.addEventListener('close',()=>{last=now();ac?.resume();paint()},true)
function draft(){
if(!F.reportValidity())return
let l=rows.map(([s,n,w])=>[s.selectedIndex,w.value.trim(),n.hidden?'':n.value.trim()]),a=[N.value.trim(),T.value.trim(),V.selectedIndex,l,0]
if(check(a)&&G.write([...a.slice(0,4),1]).length<=1000)return a
I.textContent=new Set(l.map(q=>q[0])).size<4?'elige cuatro cosas distintas':!ok(a[0])||!ok(a[1])?'dos nombres de hasta 18 letras':l.some(([i,s,n])=>!ok(s,48)||i==10&&!ok(n))?'regalos de hasta 18 letras, líneas de hasta 48':'un poco más corto para que quepa en el enlace, por favor.'
}
F.onsubmit=e=>{
e.preventDefault()
let a=draft()
if(a)send(a,I,$('form [readonly]'))
}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
B.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),30000);return
}
if(!movie)return I.textContent='prueba con el enlace.'
clip=draft()
if(!clip)return
busy=F.inert=true
try{
let r=await movie({...opt,seconds:14,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>B.textContent=Math.round(p*100)+'%'})
file=new File([r.blob],'firstfoot.mp4',{type:'video/mp4'})
B.textContent='enviar el video'
}catch{B.textContent='reintentar'}
finally{busy=F.inert=false;clip=null}
}
window.onhashchange=()=>location.reload()
})()
