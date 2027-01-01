/* A snowman by text message, and it’s melting. Somebody rolls it with a thumb, puts a note inside before the head goes on, and dresses it. From the minute it’s sent it has three days. They can let it go in its own time, melt it now with a warm thumb and read the note, or put it in the freezer next to the peas and keep it, and never find out what it said. Which one they chose stays on their phone. The scarf goes back and forth all winter. The note is in the link, so somebody who took the link apart could read it early: pointcast.xyz/snowman/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),C=$('canvas'),N=$('nav'),S=$('#say'),I=$('#info'),L=$('#link'),G=GIFT,
{sin,cos,max,min,round,PI,exp}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
calm=matchMedia('(prefers-reduced-motion:reduce)'),names='el palo izquierdo|el palo derecho|una tapa de botella|la otra tapa|una olla|la nariz|una bufanda'.split('|')
let c,r,R=()=>(r=r*16807%2147483647)/2147483647,
ice='#f1f6ff',dark='#22233c',sun='#ffcb86',
box=(f,...a)=>{c.fillStyle=f;c.fillRect(...a)},
dot=(f,x,y,w,h=w,z=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,z,0,7);c.fill()},
path=(f,s,n)=>{
let p=new Path2D('M'+s)
if(n){c.strokeStyle=f;c.lineWidth=n;c.stroke(p)}
else{c.fillStyle=f;c.fill(p)}
},
at=(x,y,q=0)=>{c.save();c.translate(x,y);c.rotate(q)},pop=()=>c.restore(),
grad=(g,...a)=>{a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g},
sky=(x,y,...a)=>grad(c.createLinearGradient(0,x,0,y),...a),
cache=new Map
function tile(key,w,h,fn){
if(cache.has(key))return cache.get(key)
let a=document.createElement('canvas'),old=c
a.width=w*3;a.height=h*3;c=a.getContext('2d');c.scale(3,3);r=139
fn();c=old;cache.set(key,a);return a
}
function field(morning){
box(sky(0,222,...(morning?['#517cb2','#a1cbe1','#ffdfb2','#fff3ce']:['#343762','#917398','#ff9979','#ffe59e'])),0,0,360,450)
for(let i=0;i<88;i++)dot('#fff9',360*R(),94*R(),R()**3)
for(let i=0;i<26;i++)dot('#ffd89e42',360*R(),111+R()*90,R()*104,2*R())
dot(grad(c.createRadialGradient(morning?247:65,160,9,morning?247:65,160,85),'#ffefa4','#ffc45800'),morning?247:65,160,85)
dot('#fffad9',morning?247:65,160,14)
for(let j=0;j<3;j++){
let f=['#aa7482','#6d5579','#36395b'][j]
for(let x=0;x<360;x++){
let y=201+j*20+17*sin(x*.017+j*4)
box(f,x,y,2,88)
if(R()<.23)dot(f,x,y,3,31*R())
}
}
at(302,219)
box(dark,-28,-23,56,31);box(dark,9,-42,7,27)
path('#c6bdda','-37 -20L-11 -43H19L35 -20')
path(dark,'-32 -21L-11 -40L10 -21')
for(let x of [-20,-10,13])box(morning?'#6c6982':sun,x,-15,6,10)
for(let i=1;i<30;i++)dot('#ffdaae32',13+i*1.3,-43-i*1.6,i*.4,3)
pop()
box(sky(235,450,'#ffe4ce','#b1bcdf','#6078ad'),0,241,360,210)
for(let i=0;i<4;i++)dot(sky(210+i*37,300+i*37,i?'#d9e1f6':'#ffecd9','#819aca'),i%2?360:0,350+i*37,423,137,-.14+i*.08)
for(let [x,y,h] of [[39,249,105],[329,254,164],[10,264,222],[353,288,240]]){
at(x,y);c.scale(h/180,h/180)
box(dark,-2,-166,5,166)
for(let i=1;i<17;i++){
let y=i*9-184
for(let k=0;k<5;k++){
let x=(R()-.5)*6*i
dot(dark,x*.6,y,6+abs(x)*.6,6,x*.014)
dot('#98a4c8',x*.6,y-5,5+abs(x)*.5,3,x*.014)
}
}
pop()
}
for(let i=0;i<4900;i++)box(i%3?'#fff9de55':'#24375c34',R()*360,240+R()*210,R()*4,.7)
}
const abs=Math.abs,point=(s,i)=>[parseInt(s[2*i],36)*10+5,parseInt(s[2*i+1],36)*6+236]
function ball(s){
return tile(s,160,160,()=>{
c.translate(80,80)
c.beginPath()
for(let i=0;i<72;i++){
let u=i*PI/36,l=66+R()*3+6*sin(parseInt(s[i/3|0],36)*11)
c.lineTo(l*cos(u),l*sin(u))
}
c.clip()
box(grad(c.createRadialGradient(-42,-48,1,-28,-36,123),'#fff6db','#f5f6ff','#c3d5ee','#7793c3','#485a88','#b0c5e7'),-80,-80,160,160)
for(let i=0;i<2900;i++){
let x=R()*160-80,y=R()*160-80
dot(i%3?'#fffdea42':'#46569328',x,y,R()**4*1.5+.24)
}
})
}
let sample=[0,['1m3k6j9kbndqftivmvntrqum','xgyhyjxmvprqoqktgvcw8w5v','9i9fbdedhfjhjliggefbecdb'],[3,-3,2,-2,-5,0,4],0,'#c72f3e',1,"guardé tus huellas hasta la reja."],
d=sample,make=!location.hash&&!location.pathname.includes('/you'),bad='',key,frozen,age=0,hand,file,movie,busy,ac,raf,
step=0,roll='',pin=0,hold,day=864e5
function scene(ctx,t,w,h,live=false){
let [,balls,angles,nose,color]=live||d[2].length==7?d:sample,
g=live?min(3,step+(roll.length/24)):min(3,max(.002,t/1.36)),
ageing=live?age:3*E((t-6)/4.55),
a=E(ageing-1),b=E((ageing-1.34)*1.36),m=E((ageing-2.54)*2.18),f=E((ageing-1.65)*1.38),
cold=live&&frozen!=null&&frozen<3,
x=180+22*a-18*b,y=142+197*b+24*m
c=ctx;at(0,0);c.scale(w/360,h/450)
c.drawImage(tile('field',360,450,field),0,0,360,450)
if(cold){
box(sky(0,450,'#21365d','#b1dcf1','#5387ae'),0,0,360,450)
box(ice,0,363,360,25)
box('#669abe',19,9,322,7)
at(19,263,-.1)
box('#195e52',0,0,88,103)
for(let i=0;i<48;i++)dot(i%3?'#92c94f':'#99dd83',7+i*59%74,9+i*47%88,6)
box(ice,0,35,88,31)
c.fillStyle=dark;c.font='bold 22px Georgia';c.fillText('chícharos',14,59);pop()
box('#def8ff',72,17,216,5)
for(let i=0;i<116;i++)dot('#d9f3ff55',i%2?i%13:360-i%15,43*i%450,2+i%7)
}else{
box('rgba(23,31,77,'+a*.49+')',0,0,360,450)
if(m){c.globalAlpha=m;c.drawImage(tile('dawn',360,450,()=>field(true)),0,0,360,450)}
r=9
c.globalAlpha=(1-a)*(live?make?step<3?.84:.36:.15:1-.86*E(t-4))
for(let i=0;i<g;i++){
let s=balls[i]||roll
for(let j=0;j<min(12,(g-i)*12,s.length/2);j++){
let [x,y]=point(s,j),[l,h]=point(s,max(j-1,0))
for(let k=0;k<15;k++){
let u=l+(x-l)*k/15,v=h+(y-h)*k/15
dot('#697595',u,v,7+j,3+j*.5)
dot('#828259',u,v+2,4+j,2+j*.4)
let e=u+R()*10-5
path('#594c32',e+' '+v+'l'+(6*R()-3)+' -4',1)
box('#fff4d6',u+R()*24-12,v+5+j*.5,4,2)
}
}
}
c.globalAlpha=1
}
if(g>=.98)dot('#27366355',207,378,124-68*m,17)
if(b){
at(180,371);c.scale(b,b)
for(let i=0;i<13;i++)dot(sky(-32,28,'#444873','#f28e79','#ffeabe','#778cc3'),85*sin(i*4.9),9*cos(i*9),63,24)
for(let i=0;i<23;i++)dot('#fff7',93*sin(i),i*7%52-26,13,1)
dot('#fffad2',72,12,11,6);pop()
}
if(m&&d[6]){
at(161,399,-.19)
c.globalAlpha=m
c.translate(0,15*(1-m))
if(m>.3){
box('#63415966',-32,-14,72,35);box('#fff3ce',-36,-18,72,35)
path('#cba377','-36 -17L0 6L36 -17',1)
dot('#c83833',0,3,5);pop()
}else{
box('#fff3cc',-33,-8,66,10);path('#c1a880','-33 -8L6 1L33 -8',1);pop()}
}
function thing(i,X,Y,z,fn){
let v=live?+(i<angles.length):E((t-4.1-i*.19)*3)
if(!v)return
at(X,Y-(1-v)*49,z+(angles[i]||0)*.049);c.scale(v,v);fn();pop()
}
for(let i=0;i<2;i++){
let k=i?1:-1
thing(i,180+k*(36+30*f),222+123*b+29*f,k*(-.46+(i?1.05:.23)*a+.06*f),()=>{
c.scale(k,1);path('#543433','-18 1L33 -5L72 1M37 -4L54 -22',5);path('#c78354','0 -2L33 -7',2)
})
}
for(let i=0;i<g&&m<1;i++){
let s=balls[i]||roll,v=K(g-i),j=live?s.length/2-1:11*v,k0=j|0,
p=point(s,k0).map((x,i)=>x+(point(s,min(11,k0+1))[i]-x)*(j-k0)),
l=live?+(v==1):E((v-.72)*3.6),k=[1,.81,.65][i]*(.23+.77*v)*(1-m)*(1-i*b*.27),
Y=[318+34*b,222+124*b,y][i],
X=[180,180+12*a,x][i]
if(live&&v<1)s=s.padEnd(24,'8')
if(v<1)dot('#37476c55',p[0],p[1],45*k,10*k)
at(X*l+p[0]*(1-l),Y*l+(p[1]-55*k)*(1-l),v<1&&!calm.matches||v<1&&!live?v*6.28:0)
c.scale(k,k*(1-.57*b))
c.drawImage(ball(s),-80,-80,160,160)
if(live&&v<1)cache.delete(s)
if(b)dot('rgba(87,92,105,'+.32*b+')',0,0,65)
if(i<2&&g>=i+2)dot('#37487a45',4,-51,31,9)
pop()
}
if(live&&make&&step<3&&!roll&&(step!=2||sealed)){
let x=step==1?302:59
dot('#4d578477',x+7,342,24,5)
c.drawImage(ball(sample[1][step]),x-20,306,40,40)
}
if(g>=2&&g<(live?3:2.9)&&d[6]&&(!live||sealed)){
at(181,172,-.14)
box('#fae5b6',-24,-16,48,20)
path('#c08b61','-24 -15L0 0L24 -15',1);pop()
}
if(g==3&&f<1){
at(x,y);c.globalAlpha=1-f
for(let i=-2;i<=2;i++)dot(dark,i*6,24-i*i,2)
dot('#ee89845c',24,10,8,5);dot('#ee89845c',-24,10,8,5)
let p=t%4/4
for(let i=0;i<9;i++){
c.globalAlpha=.17*(1-f)*sin(p*PI)
dot(ice,11+p*(34+i*5),25-p*(29+i*4+14*sin(i)),2+11*p)
}
pop()
}
for(let i=2;i<4;i++)thing(i,x+(i==2?-14:14)*(1+3*f),y-6+f*(i==2?-5:16)+(angles[i]||0)*.71*(1-f),0,()=>{
if(!cold&&t%5>4.81&&f<.1)c.scale(1,.34)
dot(dark,0,0,7);dot('#415071',-1,-2,5);dot(ice,-3,-3,1.8)
})
thing(4,x+15*f,y-36+22*b+11*m,.06+a*.26,()=>{
box(dark,-94,-13,66,8)
dot(dark,-93,-9,5)
dot('#c89e89',0,-40,38,4)
box(sky(-41,3,'#405477','#202034','#663741'),-38,-40,76,41)
box('#f6b484',-33,-38,4,33);box('#fff6',-25,-38,1,30);box('#aab9cc',-42,-3,84,5)
})
thing(5,x-3-62*f,y+8+3*f,.1+a*.3,()=>{
path('#87392a','0 -7L'+(nose==2?-24:-41)+' 1V7L0 9')
path(['#fa732b','#ffdd91','#b4733b'][nose],'0 -8L'+(nose==2?-25:-43)+' 0V5L0 6')
dot('#ffffff55',0,-1,4,7)
})
thing(6,x+43*f,y+38-41*f,.08-.22*a,()=>{
at(21,3,-.24-1.04*f)
box(color,-10,0,21,67)
for(let i=0;i<6;i++)box(color,i*4-10,66,2,9)
for(let i of [46,52])box('#fff4',-10,i,21,3)
pop()
for(let [j,h] of [[color,19],['#220d2840',5],['#fff4',2]])path(j,'-36 -4Q-5 10 39 -6',h)
})
if(live&&hold!=null){
let x=hand?.x??181,y=hand?.y??240
dot(grad(c.createRadialGradient(x,y,12,x,y,89),'#ffbf6f99','#ffbf6f00'),x,y,89)
c.strokeStyle=ice;c.lineWidth=3;c.beginPath()
c.arc(x,y,49,-PI/2,PI*(K((now()-hold)/4)*2-.5));c.stroke()
}
pop()
}
function sound(rate,one=false){
let b=new AudioBuffer({length:rate*(one?.22:12),sampleRate:rate,numberOfChannels:1}),x=b.getChannelData(0),v=0
r=82
for(let i=0;i<x.length;i++){
let t=i/rate,u=t%1.36,z=R()-.5
v+=.27*(z-v)
if(t<4.08||one)x[i]=(.57*v+.24*z)*(.24+.76*sin(31*u+4*sin(u*11))**8)*sin(PI*(t%.22)/.22)**2
else if(t<5.44)x[i]=(.16*v+.05*sin(5310*t))*exp(-37*((t-4.08)%.19))
else x[i]=(.08*v+.06*sin(t*3811+18*sin(9*t))*exp(-22*(t%.73)))*E(t-8)*K(12-t)
}
return b
}
window.SNOWMAN={seconds:12,draw:scene,sound}
function crunch(){
try{
ac??=new AudioContext()
ac.resume().catch(()=>{})
let s=ac.createBufferSource()
s.buffer=sound(22050,true);s.connect(ac.destination);s.start()
}catch{}
}
function valid(s){return typeof s=='string'&&s.length<640&&G.letters(s).length<=100}
function load(){
try{
let a=G.read(),[t,q,p,n,f,w,l]=a
if(!Array.isArray(a)||a.length!=7||location.hash.length>900||!Number.isSafeInteger(t)||t<1||!Array.isArray(q)||q.length!=3||q.some(x=>typeof x!='string'||!/^[a-z0-9]{24}$/.test(x))||!Array.isArray(p)||p.length!=7||p.some(x=>!Number.isInteger(x)||abs(x)>9)||![0,1,2].includes(n)||typeof f!='string'||!/^#[a-f0-9]{6}$/i.test(f)||!Number.isSafeInteger(w)||w<1||!valid(l))throw 0
d=a
}catch{
bad="falta parte del enlace. igual hay regalo."
d[0]=Date.now()
}
step=3;key='snowman.'+d[0]+'.'+d[1][0]
restore()
}
function restore(){
try{
let v=localStorage.getItem(key)
if(v!=null&&+v>=0&&+v<=3)frozen=+v
}catch{}
}
function keep(a){
restore()
if(frozen!=null)return
try{localStorage.setItem(key,a)}
catch{if(a<3)return I.textContent="aquí no se puede mantener congelado."}
frozen=a
}
function build(){
S.style.font='';make=true;bad='';hold=hand=frozen=null
d=[0,[],[],0,d[4],d[0]?min(999999,d[5]+1):1,'']
step=age=0;ui();paint()
}
function button(s,f){
let b=document.createElement('button')
b.textContent=s;b.onclick=f;N.append(b);return b
}
let sealed=false,F
function ui(){
N.replaceChildren();fresh()
let [,,,n,color,w,msg]=d
$('small').textContent='bufanda · '+w+(w==1?' invierno':' inviernos')
C.setAttribute('aria-label',make?step<3?'haciendo rodar una bola de nieve':'muñeco de nieve con una olla de sombrero':age==3?'una bufanda en el agua':frozen!=null?'junto a los chícharos':'un muñeco de nieve al caer la tarde')
if(!make){
if(age==3){
S.style.font='italic 21px Georgia';S.dir='auto'
S.textContent=msg||'una bufanda para la próxima.'
button('haz uno con esta bufanda',build)
if(msg)button('letra grande',()=>G.bigger(msg))
}else if(frozen!=null)S.textContent='junto a los chícharos. tal como lo dejaste.'
else{
S.textContent=(bad?bad+'\n':'')+(msg?'un muñeco de nieve o una carta.':'un muñeco de nieve por tres días.')+'\nmantén pulsado para derretirlo, congélalo o déjalo así.'
button('congelar',()=>{
if(hold==null&&confirm('¿lo guardamos aquí junto a los chícharos?'+(msg?' en este teléfono la carta se queda dentro para siempre.':''))){
keep(min(3,max(0,(Date.now()-d[0])/day)));if(frozen!=null){ui();paint()}
}
})
button('derretir ya',()=>{if(hold==null&&confirm(msg?'¿dejar que se derrita y leer la carta?':'¿dejar que se derrita?')){hold=now();paint()}})
}
return
}
if(step>=2&&!sealed){
S.textContent=step==2?'antes de ponerle la cabeza…':'un último vistazo…'
let a=document.createElement('textarea')
a.placeholder='una nota dentro · opcional · 100 letras';a.setAttribute('aria-label',a.placeholder);a.dir='auto';a.value=msg;N.append(a)
button('guardarla',()=>{
let s=a.value.trim()
if(!valid(s)||G.write([Date.now(),sample[1],Array(7).fill(-9),0,d[4],d[5],s]).length>=900)return I.textContent='un poco más corto, por favor.'
d[6]=s;sealed=true;ui();paint()
})
}else if(step<3){
S.textContent='empuja la bola de nieve para hacer '+['la base','middle','cabeza'][step]+'.'
button('hazla por mí',()=>{
if(hand)return
if(calm.matches)return stack(roll+sample[1][step].slice(roll.length))
hand={};let i=step
N.inert=true
function next(){
if(step!=i)return
if(roll.length==22){N.inert=false;return stack(roll+sample[1][i].slice(-2))}
roll+=sample[1][i].slice(roll.length,roll.length+2)
crunch();paint();setTimeout(next,73)
}
next()
})
if(step==2)button('editar nota',()=>{hand=null;roll='';sealed=false;ui();paint()})
}else{
S.textContent=d[2].length==7?'arrastra cualquier parte para que quede torcida.':'ponle '+names[d[2].length]+'. toca o arrastra.'
let a=document.createElement('select')
a.setAttribute('aria-label','nariz')
for(let x of ['zanahoria','chirivía','corcho'])a.add(new Option(x))
a.selectedIndex=n;a.onchange=()=>{d[3]=a.selectedIndex;fresh();paint()};N.append(a)
if(w==1){
let b=document.createElement('input')
b.type='color';b.value=color;b.setAttribute('aria-label','bufanda')
b.oninput=()=>{d[4]=b.value;fresh();paint()};N.append(b)
}
if(d[2].length<7)button('vestirlo',()=>{while(d[2].length<7)d[2].push(0);ui();paint()})
else{
button('enviar',()=>{
let s=G.write([Date.now(),...d.slice(1)])
if(s.length>=900)return I.textContent='un poco más corto, por favor.'
G.send(location.origin+'/es/snowman/you/#'+s,{info:I,box:L})
})
F=button('en video',film)
button('editar nota',()=>{sealed=false;ui();$('textarea').focus()})
}
}
}
function fresh(){
file=null;I.textContent='';L.hidden=true
if(F)F.textContent='en video'
}
function stack(s){
crunch();hand=null;d[1].push(s);roll='';step++;ui();paint()
}
function paint(){
clearTimeout(raf)
if(document.hidden||busy)return
let t=now()
if(!make){
let elapsed=min(3*day,max(0,Date.now()-d[0])),a=age,b=frozen??elapsed/day
age=b
if(hold!=null&&frozen==null){
let k=K((t-hold)/4)
if(k==1)age=3
else if(!calm.matches)age=b+(3-b)*k
}
if(age>=3&&a<3){keep(3);age=frozen;hold=hand=null;ui()}
if(frozen==null){
let left=3*day-elapsed,h=Math.ceil(left/36e5),s=(left<36e5?'menos de una hora':h==1?'1 hora':h+' horas')+' para que se derrita · '+d[5]+(d[5]==1?' invierno':' inviernos')
if($('small').textContent!=s)$('small').textContent=s
}
}
scene(C.getContext('2d'),calm.matches?1:t,900,1125,true)
if(hold!=null||!make&&age<3&&frozen==null||make&&step==3&&!calm.matches)raf=setTimeout(paint,hold!=null?32:calm.matches?1000:85)
}
function pointAt(e){
let a=C.getBoundingClientRect()
return [(e.clientX-a.left)*360/a.width,(e.clientY-a.top)*450/a.height]
}
C.onpointerdown=e=>{
C.onclick=!make&&age==3&&d[6]?()=>G.bigger(d[6]):null
if(busy||N.inert||hand||e.button||!e.isPrimary||frozen!=null||hold!=null||make&&step>=2&&!sealed)return
let [x,y]=pointAt(e)
if(!make&&(abs(x-180)>103||y<60||y>403))return
C.setPointerCapture(e.pointerId)
hand={id:e.pointerId,x,y,first:true}
if(!make){hold=now();return paint()}
if(step==3){
pin=d[2].length
if(pin==7)pin=y>180&&y<260&&x>165&&x<255?6:y<110?4: abs(x-180)>61?+(x>180):y<145?x<180?2:3:y<161?5:y<200?6:+(x>180)
}
C.onpointermove(e)
}
C.onpointermove=e=>{
if(!make&&hand?.id==e.pointerId){
let [x,y]=pointAt(e)
if(Math.hypot(x-hand.x,y-hand.y)>55){hand=hold=null;paint()}
return
}
if(busy||!make||hand?.id!=e.pointerId)return
let [x,y]=pointAt(e)
if(step<3){
if(!hand.first&&Math.hypot(x-hand.x,y-hand.y)<18)return
hand.first=false
hand.x=x;hand.y=y
roll+=round(K(x/360)*35).toString(36)+round(K((y-236)/210)*35).toString(36)
if(roll.length==24)return stack(roll)
crunch()
}else{
d[2][pin]=round(18*K(.5+(pin<2?(y-196)*(pin?1:-1):pin<4?(y-136)*2:x-180)/180)-9)
fresh()
}
paint()
}
C.onpointerup=C.onlostpointercapture=C.onpointercancel=e=>{
if(hand?.id!=e.pointerId)return
if(e.type=='pointerup'&&hold!=null&&now()-hold>=4)return paint()
hand=hold=null
if(make&&step==3)ui()
paint()
}
const opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opt,sound:true})).ok&&m.film).catch(()=>{})
async function film(){
if(hand)return
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!movie)return I.textContent='prueba con el enlace.'
busy=N.inert=true
try{
let r=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>scene(c,t,1080,1350),onProgress:p=>F.textContent=round(100*p)+'%'})
file=new File([r.blob],'snowman.mp4',{type:'video/mp4'});F.textContent='enviar o guardar'
}catch{F.textContent='reintentar'}
finally{busy=N.inert=false;paint()}
}
function resume(){
if(!make){restore();if(frozen!=null)hand=hold=null;ui()}
else if(step==3&&!busy&&d[2].length==7&&!F)ui()
paint()
}
G.nap(()=>{hand=hold=null;clearTimeout(raf);G.close(ac);ac=null},resume)
window.onblur=()=>{if(hold!=null){hand=hold=null;paint()}}
window.onstorage=resume;window.onhashchange=()=>location.reload()
if(make)build()
else{load();resume()}
})()
