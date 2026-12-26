/* An annual performance review, by the cat. Job title: staff. Marks out of five paws for breakfast, doors, and the availability of lap, with remarks. The cat’s sitting on it, so whoever gets it has to stroke the cat with a thumb to read a corner at a time, until it signs with one paw and walks off across the rest. They can sign it or appeal, and an appeal has already been denied. The dog’s review is five out of five for everything and says only “you came BACK”. It prints on one sheet. It’s all in the link and nowhere else: pointcast.xyz/appraisal/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),S=$('section'),N=$('nav'),Y=$('#say'),I=$('#info'),B=$('#film'),
{sin,cos,min,max,PI,exp,round}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
list=s=>s.split('|'),
jobs=list('desayuno, puntualidad|abrir puertas|cerrar puertas|volver a abrir puertas|disponibilidad de regazo|precalentar la silla|agua, solo de la llave|ropa todavía caliente|avisar antes de estornudar|ceder el borde de la cama|mover el rayo de sol|dejar la tapa sin poner|derecho a revisar bolsas|no moverse de noche|guardia en la ventana|peticiones de algo de comer|reponer cortinas|interrumpir reuniones|rapidez ante las polillas|usar las dos manos|acceso al teclado|conservar las cajas|verificar si es atún|pájaros a la carta|pasar lista por la noche|respeto por el hilo|inclinación de la cobija|la aspiradora, mañana|saber cuándo parar|segundo desayuno'),
rubric=list('asistencia|logros|el año que viene|en general'),dogs=list('la puerta|la segunda llave|los pasos|el saludo|estar aquí'),
sample=['sam','fig','tres inviernos','#cf733d',1,2,jobs.slice(0,5).map((s,i)=>[s,[2,5,1,4,3][i]]),['te fuiste. a trabajar. en pleno día laboral.','la caja.','otra caja.','cumple algunas expectativas.'],''],
ok=(s,n)=>typeof s=='string'&&s.trim()&&G.letters(s).length<=n,
num=(i,n)=>Number.isInteger(i)&&i>=0&&i<n,
check=a=>Array.isArray(a)&&a.length==9&&a.slice(0,3).every(s=>ok(s,18))&&/^#[\da-f]{6}$/i.test(a[3])&&num(a[4],3)&&num(a[5],4)&&Array.isArray(a[6])&&Array.isArray(a[7])&&(!a[6].length&&!a[7].length||a[6].length==5&&a[6].every(r=>Array.isArray(r)&&r.length==2&&ok(r[0],28)&&num(r[1],6)&&r[1])&&a[7].length==4&&a[7].every(s=>ok(s,48)))&&(a[8]===''||typeof a[8]=='string'&&/^[✓!]/.test(a[8])&&ok(a[8].slice(1),a[8][0]=='✓'?18:80)),
rows=a=>a[6].length?a[6]:dogs.map(s=>[s,5]),
ink='#242334',red='#b3352d',milk='#fff6dc'
let data=sample,bad='',clip,file,movie,busy,c
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read()
if(!check(a)||location.hash.length>1001)throw 0
data=a
}catch{bad="falta parte del enlace. igual hay regalo."}
const at=(x,y,r=0,z=1)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(z,z)},pop=()=>c.restore(),
b=(f,x,y,w,h,r=0)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()},
o=(f,x,y,w,h=w,r=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,7);c.fill()},
p=(f,s,n)=>{let q=new Path2D('M'+s)
if(n){c.lineWidth=n;c.strokeStyle=f;c.stroke(q)}else{c.fillStyle=f;c.fill(q)}},
txt=(s,x,y,n,w,f=ink)=>{c.font='bold '+n+'px Georgia,serif';c.direction=G.way(s);c.textAlign='center';c.fillStyle=f;c.fillText(s,x,y,w)}
function paw(x,y,z=1,f=red){
at(x,y,-.24,z)
o(f,0,3,6,4);o(f,0,1,4)
for(let i of [-6,-2,2,6])o(f,i,i*i/10-6,1.8,2.8,i*.07)
pop()
}
function form(a,t,d){
let [n,m,s,,,,,r,h]=a
b(milk,30,28,300,397,3)
if(d){
p('#427075','330 28V74L319 66L320 58L307 56L305 45L288 44L275 28')
for(let i=0;i<12;i++)o('#a26c3115',292+14*sin(i),62+21*cos(i),16)
}
txt('evaluación anual de desempeño',180,65,16,274)
b(ink,42,73,276,2)
txt('nombre · '+n,111,92,14,136)
txt('puesto · personal',250,92,14,128)
txt('antigüedad · '+s,111,112,13,136)
txt('evalúa · '+m,250,112,13,128)
rows(a).forEach(([s,k],i)=>{
let y=121+i*26
b(ink,42,y,276,1);txt(s,119,y+18,14,146)
for(let j=0;j<5;j++){
let x=210+j*24
b(ink,x-10,y+3,20,20);b(milk,x-9,y+4,18,18)
if(j<k)paw(x,y+14,.91)
}
})
b(ink,42,251,276,1)
if(d)txt('¡volviste!',180,304,31,257,red)
else r.forEach((s,i)=>{
let y=270+24*i
txt(rubric[i],84,y,12,78)
txt(s,220,y,14,190,red)
b('#66503766',42,y+5,276,1)
})
txt(m,101,386,18,80);b(ink,48,397,119,1)
if(d||t>=7)paw(148,377,1.86)
for(let j=0;j<4;j++)if(!h&&t>=9.33+.22*j&&!d)paw(205+j*34,378+13*sin(j*4),1.25,'#ab282e79')
if(h){
b(milk,42,352,276,70)
let yes=h[0]=='✓'
G.fold(h.slice(1),28,3).forEach((s,j)=>txt(s,135,371+18*j,13,182))
txt(m,273,365,12,68);paw(229,363,1.1);paw(288,411,1,'#b3352d99');at(273,388,-.16);c.strokeStyle=red;c.lineWidth=2;c.strokeRect(-43,-15,86,30)
txt(yes?'leído':'denegada',0,6,18,78,red);pop()
}
}
function draw(ctx,t,w,h,a=clip||data,print=false){
c=ctx
if(arguments.length==4&&a[6].length)t=min(12,t*1.25)
let [n,m,s,f,k,e,r]=a,d=!r.length,A=(x,l=1)=>E((t-x)/l),
u=A(.15),v=A(1.44),q=A(2.86),up=A(4.35,1.28),walk=A(9.04,2.53),step=walk*PI*8,
x=181-58*u+68*v+36*q-108*up+88*A(6.98,.75)+337*walk,
y=239+81*u-147*v+116*q-54*up+6*sin(step)+11*sin(PI*(u+v+q+up)),
push=A(7.72,1.15),fall=A(8.69,.41)
at(w/2,h/2,0,min(w/360,h/450));c.translate(-180,-225);c.lineJoin=c.lineCap='round'
if(!print){
b('#865132',-500,-500,1360,1450)
for(let i=0;i<690;i++)b(i%3?'#3b172434':'#ffc77c35',sin(i*17)*276+77,i*73%451,53+i%180,1)
}
at(180,print?225:d?172:225,-.025,print?1:d?.76:1);c.translate(-180,-225)
b('#28172966',22,24,325,421,16);b('#24444b',17,15,325,422,15)
b('#427075',20,15,319,415,15)
form(a,t,d)
b(ink,116,19,128,26,6);b('#cab291',118,17,124,23,5);b(milk,121,20,118,3)
o('#9c8968',180,18,17);o(ink,180,14,7)
pop()
if(print)return pop()
if(!d){
at(-70*A(8.4,.8),0);b(ink,1,348,66,56,6);b('#982435',6,354,56,44,7);pop()
at(314+68*push,263+251*fall,.024+.18*push+fall)
b(ink,-6,-62,12,128,5);b('#ffb942',-5,-51,10,110,3)
b(milk,-4,-48,2,92);p(ink,'-5 55L0 72L5 55');b(red,-3,-54,6,28);pop()
}
if(t>=11.65&&!d)return pop()
let dark='#29193377',cream='#ffedcb',bob=sin(t*5),sway=sin(t*2),
reach=A(5.38,.7)-A(6.18,.82),press=A(6.18,.82)-A(7.21,.65),hand=A(7.05,.64)-A(8.79,.47),
stride=A(8.95,.63),turn=A(9.16,.48)-A(9.77,.52)
if(d){
turn=stride=up=hand=0
for(let j of [-1,1])o('#324765',180+j*111,446,106,99)
x=180+8*sin(t*4);y=(a[8]?476:465)-9*sin(t*3)+28*A(.62,.94)
}
at(x,y,0,d?1.23:1)
o('#1a102557',0,103,127,35)
if(!d){
let l=-115-58*stride
for(let [s,w] of [[f,29],[dark,12]])p(s,'-34 50Q'+l+' 145 '+l+' '+(-26*stride+24*sway)+'t'+(-32+21*sway)+' -48',w)
}
at(0,0,-.21*stride)
o(f,0,12,90+26*stride,111-35*stride)
if(k==1)for(let j of [-1,1])for(let i=0;i<3;i++){at(j*78,9+i*16,.12*j);c.scale(j,1);p(dark,'-22 0L9 -6L8 7');pop()}
o(dark,0,69,89,55)
o(f,0,19,86,95)
o(cream,6,5,49,84)
pop()
for(let j of [-1,1]){
o(f,j*71-14*stride,66,42,54,j*.57)
o(dark,j*62,101,35,21)
o(f,j*60-47*stride+24*stride*sin(step+j),103-14*stride*cos(step+j),33,18)
}
for(let j of [-1,1]){
let h=j<0?reach:hand,X=j*30+59*stride+25*sin(step+j)*stride+(j<0?-59*h+59*press:56*h+68*push*h),Y=106-22*stride*sin(step+j)+(j<0?33*h+33*press-38*sin(PI*press):-74*h)
for(let [s,w] of [[dark,43],[f,38]])p(s,j*38+' 4Q'+(X+j*8)+' 46 '+X+' '+Y,w)
let thud=j<0&&!d?exp(-((t-7)**2)*450):0
o(cream,X,Y+4*thud,26+6*thud,20-5*thud)
if(j<0&&t>6)o(red,X-11,Y+14,9,4)
for(let i of [-6,6])b(dark,X+i,Y+8,2,10)
}
let pet=sin(PI*K((t-[0,1.35,2.75,4.15][+(t>=1.35)+(t>=2.75)+(t>=4.15)])/1.3))**2,face=d?0:e
at(75*stride-73*turn+6*sway,-74-19*up+37*stride+8*pet+5*hand,.075*sway+.2*turn-.14*pet+.22*hand,d?1.12:1)
o(dark,0,20,85,63)
for(let j of [-1,1]){
at(j*54,-30,j*(.12+.07*bob));c.scale(j,1)
if(d){o(f,19,26,27,67,-.22);o(dark,23,29,23,63,-.22)}
else{
p(f,'-48 -5Q28 -99 29 -74L26 39')
p('#ea9075','-22 -11L21 -60L18 6')
}
pop()
}
o(f,0,0,88,69)
if(k==1)for(let i of [-1,0,1]){at(i*20,-62,i*.32);p(dark,'-7 0L0 36L7 0');pop()}
if(k==2)o(cream,-52,-17,31,40,-.37)
at(turn*-21+stride*9-hand*5,1)
for(let j of [-1,1]){
let x=j*34
if(d){
let joy=A(.23,.52)-A(1.53,.46)+A(6,1.4)-A(8,.6)
o(ink,x,-7,13,17-16*joy);o('white',x-4,-12,5*(1-joy))
}else{
o('#ffe594',x,0,19,17);o(ink,x-6*turn,-1,7,17)
let a=min(18,-9+face*5+22*pet**4)
b(f,x-20,-18,40,18+a)
p(ink,(x-19)+' '+a+'l38 '+(-j*face*2),4)
for(let i of [-1,0,1])p(ink,j*46+' 24l'+47*j+' '+(i*10),1.5)
}
}
if(d)o('#fa817c',0,53,13,13+4*bob)
for(let j of [-1,1])o(cream,j*15,27,22,16)
p(ink,'-21 34Q-6 37 0 27Q5 37 21 34',3)
o(ink,0,18,d?21:11,d?14:7);o('#fff9',-4,15,4,2)
pop();pop();pop()
if(!d&&ctx.canvas!=C&&t<1.5){
let a=A(.09,.4)-A(.94,.54)
at(x+250-240*a,y-178+90*A(.4,.75),-.36)
for(let [s,w] of [['#28172955',33],['#d98559',29]])p(s,'0 0H91L220 81',w)
b('#ffddb4',-9,-10,22,15,7)
p('#d98559','109 0L295 79V169L103 56')
b('#d98559',58,-13,88,88,28)
for(let i of [17,40,63])b('#c47450',36,i-9,58,21,10)
pop()
}
pop()
}
function sound(rate,a=clip||data){
let b=new AudioBuffer({length:12*rate,sampleRate:rate,numberOfChannels:1}),x=b.getChannelData(0),s=127,v=0,h=0,d=!a[6].length,speed=d||arguments.length>1?1:1.25
for(let i=0;i<x.length;i++){
let t=i/rate*speed,n=(s=s*16807%2147483647)/1073741824-1
v+=.25*(n-v)
h+=(157+9*sin(t*4.6))/rate
let u=t%1.4,p=t-9.13
x[i]=K(12-t)*K(t*6)*(d?(.17*v+.03*sin(810*t))*K(sin(t*4))**3:
K(5-t)*K(6*u)*K((1.4-u)*4)*(.13*sin(5*h+2*sin(h))+.08*sin(7*h)+.25*v*K(sin(h))**3)+
.32*v*K(3*(t-7.56))*K(3*(8.92-t))+
(p>0?.39*exp(-19*p)*(sin(2480*p)+v):0))
}
for(let t of d?[.2,.45,.6]:[1.1,2.33,3.73,6,7,9.26,9.62,9.98])for(let i=0;i<rate*.3;i++){
let u=i/rate
x[round(t*rate/speed)+i]+=.33*exp(-24*u)*(sin(713*u)+.54*sin(i*i))
}
return b
}
window.APPRAISAL={seconds:12,draw,sound}
const dog=!data[6].length,reply=data[8].replace(/^!/,''),times=dog?[0,2.3]:[0,1.35,2.75,4.15,12],
add=(tag,p,s='')=>{let b=document.createElement(tag);b.textContent=s;p.append(b);return b},
button=(s,f)=>add('button',N,s).onclick=f,
line=([s,k])=>s+' · '+k+'/5',
review=[data[0]+' · personal · '+data[2],'evaluación de '+data[1],...rows(data).map(line),...dog?['¡volviste!']:data[7].map((s,i)=>rubric[i]+' · '+s),reply+(data[8][0]=='!'?' · denegada':'')].join('\n'),
read=()=>G.bigger(review)
let i=reply?times.length-1:0,t=times[i],raf,start,ac,src,tape,hand
function menu(){
N.replaceChildren()
let done=i==times.length-1
Y.textContent=bad||(reply&&done?(data[8][0]=='✓'?reply:reply+' · denegada'):dog?'¡volviste!':done?data[7][3]:['acaricia a '+data[1],line(data[6][0]),'asistencia · '+data[7][0],'uno más.'][i])
bad=''
if(!done)button(dog?'rasca una oreja':'acariciar',go)
if(done&&!reply){
button('firmar',()=>edit(1))
if(!dog)button('apelar',()=>edit(2))
}
button('leer',read)
if(done)button('otra vez',()=>{i=t=0;menu();paint()})
}
function paint(){
cancelAnimationFrame(raf)
if(document.hidden||D.open||G.reading())return
if(start!=null){
t=calm.matches?times[i]:min(times[i],now()-start)
if(t==times[i]){start=null;menu()}
}
draw(C.getContext('2d'),t,900,1125,data)
if(start!=null)raf=requestAnimationFrame(paint)
}
function go(){
if(start!=null||i>=times.length-1)return
i++;N.replaceChildren()
if(!dog&&i==4)button('ver todo',()=>{src?.stop();start=now()-12;paint()})
try{
ac??=new AudioContext();ac.resume().catch(()=>{})
tape??=sound(22050,data)
src?.stop();src=ac.createBufferSource();src.buffer=tape;src.connect(ac.destination)
if(calm.matches)src.start(0,dog?.2:i==4?7:[0,1.1,2.33,3.73][i],.28)
else src.start(0,t,times[i]-t)
}catch{}
start=now()-t;paint()
}
C.onpointerdown=e=>{
if(!e.isPrimary||e.button||start!=null)return
C.setPointerCapture(e.pointerId);hand=e
}
C.onpointermove=e=>{
if(hand?.pointerId==e.pointerId&&Math.hypot(e.clientX-hand.clientX,e.clientY-hand.clientY)>21){
hand=null;go()
}
}
C.onpointerup=e=>{
if(e.pointerId!=hand?.pointerId)return
hand=null;i==times.length-1?read():go()
}
C.onpointercancel=C.onlostpointercapture=e=>{if(e.pointerId==hand?.pointerId)hand=null}
function paper(a){
let q=document.createElement('canvas')
q.width=1440;q.height=1800
draw(q.getContext('2d'),12,1440,1800,a,true)
$('article').replaceChildren(q)
}
window.onbeforeprint=()=>paper(D.open?draft()||data:data)
$('#print').onclick=()=>{paper(data);window.print()}
function field(p,s,v){
let l=add('label',p,s),b=add('input',l)
b.value=v;b.dir='auto';return b
}
function select(p,s,a,i=0){
let b=add('select',p)
b.setAttribute('aria-label',s);a.forEach(x=>b.add(new Option(x)));b.selectedIndex=i
return b
}
let maker=add('fieldset',S),pet=select(maker,'quién evalúa',['el gato','el perro']),
who=field(maker,'a quién evalúa · 18','sam'),name=field(maker,'quién evalúa · 18','fig'),service=field(maker,'antigüedad · 18','tres inviernos'),
color=field(maker,'abrigo',sample[3]),pat=select(maker,'pelaje',['de un solo color','rayas','mancha'],1),cat=add('fieldset',maker),
face=select(cat,'expresión',['decepción','la misma decepción','decepción considerable','decepción total'],2),
grades=sample[6].map(([s,k],i)=>{
let p=add('div',cat),b=select(p,'elige una frase',['elige una frase…',...jobs]),x=add('input',p),y=select(p,'patas para la línea '+(i+1),[1,2,3,4,5].map(n=>n+' 🐾'),k-1)
x.value=s;x.placeholder='tarea · 28';x.dir='auto';x.setAttribute('aria-label','línea '+(i+1)+' · 28')
b.onchange=()=>{if(b.selectedIndex)x.value=b.value;b.selectedIndex=0;fresh()}
return ()=>[x.value.trim(),y.selectedIndex+1]
}),
notes=rubric.map((s,i)=>field(cat,s+' · 48',sample[7][i])),answer=add('div',S),sign=field(answer,'firma · 18',data[0]),appeal=field(answer,'apelación · 80','quisiera impugnar el punto tres'),mode
color.type='color'
pet.onchange=()=>{cat.hidden=!!pet.selectedIndex}
function fresh(){
S.querySelectorAll('canvas').forEach(q=>q.remove());file=null;B.textContent='en video';I.textContent='';$('dialog input[readonly]').hidden=true
}
function edit(k){
mode=k;fresh();hand=null
if(start!=null){src?.stop();start=now()-times[i];paint()}
maker.hidden=!!k;answer.hidden=!k;sign.parentNode.hidden=k!=1;appeal.parentNode.hidden=k!=2
D.showModal();D.scrollTop=0
}
G.fit(D)
D.oninput=fresh
$('#make').onclick=()=>edit(0)
$('#back').onclick=()=>D.close()
D.oncancel=e=>{if(busy)e.preventDefault()}
document.addEventListener('close',paint,true)
function draft(){
let d=pet.selectedIndex,a=mode?data.slice():[who.value.trim(),name.value.trim(),service.value.trim(),color.value,pat.selectedIndex,face.selectedIndex,d?[]:grades.map(f=>f()),d?[]:notes.map(x=>x.value.trim()),'']
if(mode){
let s=(mode==1?sign:appeal).value.trim()
if(!ok(s,mode==1?18:80))return void(I.textContent='revisa tu respuesta y su extensión')
a[8]=(mode==1?'✓':'!')+s
}
if(check(a))return a
I.textContent='llena todas las líneas · 18 letras para cada nombre y la antigüedad, 28 por tarea y 48 por comentario'
}
$('#send').onclick=()=>{
let a=draft()
if(!a)return
let s=G.write(a)
if(s.length>1000||!mode&&s.length>880)return I.textContent='un poco más corto para que quepa en el enlace, por favor'
G.send(location.origin+'/es/appraisal/you/#'+s,{info:I,box:$('dialog input[readonly]')})
}
let preview=add('button',S,'ver formulario')
preview.onclick=()=>{
let a=draft()
if(!a)return
S.querySelectorAll('canvas').forEach(q=>q.remove());paper(a);S.prepend($('article canvas'))
if(!mode){let q=document.createElement('canvas');q.width=720;q.height=900;draw(q.getContext('2d'),0,720,900,a);S.prepend(q)}
D.scrollTop=0
}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opt,sound:true})).ok&&m.film).catch(()=>{})
B.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!movie)return I.textContent='prueba con el enlace'
clip=draft()
if(!clip)return
busy=D.inert=true
try{
let r=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>B.textContent=round(100*p)+'%'})
file=new File([r.blob],'appraisal.mp4',{type:'video/mp4'})
B.textContent='enviar o guardar'
}catch{B.textContent='reintentar'}
finally{busy=D.inert=false;clip=null}
}
G.nap(()=>{hand=null;G.close(ac);ac=src=null;cancelAnimationFrame(raf)},g=>{if(start!=null)start+=g;paint()})
window.onhashchange=()=>location.reload()
menu();paint()
})()
