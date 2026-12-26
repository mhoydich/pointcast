/* A permission slip from a school that takes it easy: to leave the party early, to not answer that email until monday, to say no and not explain. They unfold it, sign it with a finger, and a rubber stamp comes down. The signature is a few dozen points in the link and nowhere else, and it goes back on the part that tears off. It prints on one sheet: pointcast.xyz/slip/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),C=$('canvas'),G=GIFT,D=$('dialog'),F=$('form'),[N,P,W,R,H]=F.elements,A=$('#go'),B=$('#flip'),Y=$('#say'),V=$('#film'),I=$('form div'),L=$('form input[readonly]'),info=$('#status'),link=$('#link'),calm=matchMedia('(prefers-reduced-motion:reduce)'),
{sin,cos,PI,round,min,max,abs,hypot,exp}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
list=s=>s.split('|'),lines=list("para irse temprano de la fiesta.|para no contestar ese correo hasta el lunes.|para cenar cereal.|para decir que no sin dar explicaciones.|para hacerlo mal una temporada.|para llorar en el auto.|para hacer la mitad.|para quedarse con la silla buena.|para salir con el mismo suéter en todas las fotos.|para que cuente el segundo intento.|para comprar el pastel y servirlo en un plato de casa.|para dejar las sábanas limpias en la canasta."),
why=list("una semana bien larga|porque sí|por orden médica (lo mío no es la medicina)|lo pediste con demasiada educación"),
abc='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',
url=a=>location.origin+'/es/slip/you/#'+G.write(a)
for(let [b,l] of [[P,lines],[R,why]])for(let s of l)b.add(new Option(s))
for(let b of [N,W,H]){b.dir='auto';b.setAttribute('aria-label',b.placeholder)}
P.onchange=()=>{W.value=lines[P.selectedIndex];fresh()}
W.value=lines[0]
function valid(a){
return Array.isArray(a)&&a.length==5&&[0,1,3].every(i=>typeof a[i]=='string'&&a[i].trim()&&G.letters(a[i]).length<=(i==1?60:24))&&Number.isInteger(a[2])&&why[a[2]]&&typeof a[4]=='string'&&/^(?:[\w-][A-Za-f][\w-]){0,48}$/.test(a[4])&&url(a[4]?a:[...a.slice(0,4),"a".repeat(144)]).length<1200
}
let a=['jo',lines[0],0,'sam',''],bad=''
if(location.hash||location.pathname.includes('/you/'))try{
let v=G.read()
if(!valid(v))throw 0
a=v
}catch{bad="falta parte del enlace. igual hay regalo."}
function hash(n){
let i=3
for(let x of n.normalize().toLowerCase())i=(31*i+x.codePointAt(0))%99991
return i
}
const school=n=>list('escuela de tomarse las cosas con calma|escuela de la calle sofá|academia del pequeño bostezo|escuela del camino largo a casa|escuela de la calle almohada|escuela del «así está bien»')[hash(n)%6]
function rules(n){
let h=hash(n)
return [h&1?'este permiso no caduca.':'también vale los fines de semana.',h&2?'no se puede revocar.':'no hace falta comprobar nada.',h&4?'se recomienda prestarlo entre amigos.':'una copia arrugada vale igual.']
}
function words([n,w,r,h]){
return [school(n),'permiso',n+' tiene permiso '+w,'motivo · '+why[r],'firma de '+h,"firma de quien lo recibe"]
}
let seed=7,rand=()=>(seed=seed*16807%2147483647)/2147483647
function tile(w,h){
let b=document.createElement('canvas');b.width=w*3;b.height=h*3
let c=b.getContext('2d');c.scale(3,3);return c
}
let wood=tile(400,500),paper=tile(332,450),c=wood,purple='#583477',blue='#263787',red='#b32c33'
function box(f,...p){c.fillStyle=f;c.fillRect(...p)}
function at(x,y,r=0){c.save();c.translate(x,y);c.rotate(r)}
function pop(){c.restore()}
function path(s,f=purple,w=1){
let p=new Path2D('M'+s)
if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(p)}
else{c.fillStyle=f;c.fill(p)}
}
function shade(h,...l){
let g=c.createLinearGradient(0,0,0,h)
l.forEach((x,i)=>g.addColorStop(i/(l.length-1),x));return g
}
function ring(x,y,r,f,w){
c.beginPath();c.arc(x,y,r,0,7);c.lineWidth=w;c.strokeStyle=f;c.stroke()
}
box(shade(500,'#bc7749','#8c4834','#633035'),0,0,400,500)
for(let i=0;i<2200;i++)box(i%2?'#ffce7a1a':'#30162b22',rand()*480-80,rand()*500,rand()*110,rand()*1.6)
for(let i=85;i<500;i+=131){box('#36132699',0,i,400,3);box('#ffbc6955',0,i+3,400,1)}
c=paper
box(shade(450,'#fff4ce','#f4ddba','#e6cea8','#fff1d3','#f2dab2'),0,0,332,450)
for(let i=0;i<49;i++){
at(rand()*332,rand()*450,rand()*6)
path('0 0L89 4L41 13',i%2?'#fffcee32':'#7a46310b',0);pop()
}
for(let i=0;i<19000;i++)box(i%2?'#fff9':'#6c322d1a',rand()*332,rand()*450,rand()*2,.6)
for(let i=0;i<17;i++)ring(301+rand()*5,52+rand()*4,64+rand()*4,'#9441230d',1+rand()*3)
for(let i=0;i<64;i++)box('#80361237',232+99*rand(),123*rand(),2,2)
box('#8e58333a',0,223,332,3);box('#fffbd6c4',0,226,332,2)
function text(s,x,y,k,w=300,f=purple,font='Georgia,serif'){
c.textAlign='center';c.direction=G.way(s);c.font=k+'px '+font;c.fillStyle=f;c.fillText(s,x,y,w)
}
function dots(y,x=20,w=292){for(let i=x;i<x+w;i+=4)box(purple,i,y,2,1)}
let v=a,ink='',inv
function sign(n){
let s='',h=hash(n)
for(let i=0;i<48;i++){
let t=i/39,u=t*PI*(9+h%5)+.24*(h%9),r=i<10?11:4+2*sin(17*t),y=16+r*cos(u)-3*sin(8*t)
s+=abc[round(i<40?10+39*t+r*.57*sin(u)-.28*(y-16):[51,45,25,9,5,14,37,62][i-40])]+abc[round(i<40?y:24+4*sin(i*.73))]+abc[7+round(4*sin(u))]
}
return s
}
function scene(ctx,w,h,f,s,t,r,back=false,live=false){
c=ctx
let [n,m,j,g]=v,q=t>=0?sin(t*63)*exp(-11*t):0,z=min(w/400,h/500),l=K(f-1)
at(w/2,h/2+z*9*q);c.scale(z,z);c.translate(-200,-250)
c.drawImage(wood.canvas,0,0,400,500)
for(let i of [0,1]){
at(14+i*356+(i?13:-12)*E(t*1.7),i?316:192,i?-1.38:1.76)
let x=E(2*t)
box('#24162a66',-83,0,214,14)
box(i?'#176675':'#d68413',-83,-6,204,13)
box(i?'#54a7a2':'#ffda53',-83,-5+6*x,204,5)
box('#d86d68',-99,-6,17,13);box('#b0a094',-88,-6,15,13)
path('121 -6L143 0L121 7','#f8cb92',0);path('136 -2L143 0L136 3','#24152b',0)
pop()
}
at(34,25+108*(1-l),-.032+.01*l)
function sheet(y,h,b=y){
c.shadowColor='#28112299';c.shadowBlur=11*z;c.shadowOffsetY=7*z
c.drawImage(paper.canvas,0,b*3,996,h*3,0,y,332,h)
c.shadowColor='transparent'
}
if(back){
sheet(0,450)
text('la letra pequeña',166,78,'italic 27')
rules(n).forEach((x,i)=>text(x,166,139+94*i,18))
}else{
sheet(0,225)
path('16 14H316M16 18H316M16 79H316')
text(school(n),166,39,'bold 17')
text('permiso',166,70,'bold 32')
text('se concede a',166,99,'italic 16')
text(n,166,129,'italic bold 28',280,blue)
dots(134)
text('permiso',166,153,'italic 16')
let b=G.fold(m,30,2)
for(let y of [180,207]){
text(b.shift()||'',166,y,'italic 22',292,blue)
dots(y+4)
}
at(0,225)
let d=-cos(f*PI/2)
c.transform(1,.017*sin(f*PI/2),.09*sin(f*PI/2),max(.006,abs(d)),0,0)
if(f<=1){
c.translate(0,-225);sheet(0,225)
path('18 15H314V209H18Z')
path('22 19H310V205H22Z',purple,.5)
text('P A R A',166,79,'bold 15')
text(n,166,128,'italic bold 41',260,blue);dots(137,45,243)
c.setLineDash([3,4]);path('30 175Q121 213 179 169C213 146 225 199 192 185Q169 173 253 165');c.setLineDash([])
path('244 154L289 143L258 179L255 163Z M255 163L289 143L261 166L258 179')
box('#613532'+(f>.4?'44':'09'),0,0,332,225)
}else{
c.translate(0,-225)
sheet(225,132)
why.forEach((x,i)=>{
let y=249+i*19
at(30,y-12)
path('0 0H12V12H0Z')
if(i==j)path('-3 4L4 11Q14 -2 20 -5',blue,3)
pop();c.textAlign='left';c.font='16px Georgia,serif';c.fillStyle=purple;c.fillText(x,55,y,264)
})
text('firma de',57,337,'italic 15')
text(g,155,336,'italic 21',124,blue);dots(341,94,122)
dots(355,0,332)
at(-r*4,r*13+18*sin(PI*r),.027*r-.055*sin(PI*r))
at(0,0);c.beginPath();c.moveTo(0,450)
for(let i=0;i<=332;i+=4)c.lineTo(i,357+r*(1+sin(i*21))*1.4)
c.lineTo(332,450);c.clip()
sheet(357,93);pop()
for(let x=0;x<332;x+=8)box('#8d513d',x,357,3,1+3*r)
dots(422,19,186)
text("firma de quien lo recibe",112,441,'italic 14',190)
if(live)inv=c.getTransform().inverse()
c.lineCap='round'
for(let i=0;i<s.length;i+=3){
let x=21+abc.indexOf(s[i])*2.9,y=366+abc.indexOf(s[i+1])*1.65,u=abc.indexOf(s[i+2])
if(u>=32&&(i+3==s.length||abc.indexOf(s[i+5])>=32))ring(x,y,1,blue,2)
if(i&&u<32){
let last=i+3==s.length||abc.indexOf(s[i+5])>=32
c.strokeStyle=t<-.38?'#101341':blue;c.lineWidth=.6+u*.23+K(-t)*.7
c.beginPath();c.moveTo(M,J);c.quadraticCurveTo(X,Z,M=last?x:(X+x)/2,J=last?y:(Z+y)/2);c.stroke()
}
var X=x,Z=y,M,J
if(!i||u>=32){M=x;J=y}
}
if(t>-.34){
let b=E(1+t/.34),k=1+2*(1-b)+.08*q
at(267,402-86*(1-b),-.27)
c.globalAlpha=b;c.scale(.89*k,.89*k)
for(let r of [47,42,30])ring(0,0,r,red,r==47?4:1)
box('#f7e7c7',-48,-12,96,25)
for(let y of [-13,13])box(red,-48,y,96,2)
text('APROBADO',0,7,'bold 21',96,red)
for(let i of [-1,1])text('★',0,5+21*i,14,20,red)
for(let i=0;i<465;i++)box('#ffeac58c',46*sin(i*17),44*cos(i*41),2,1)
pop()
}
pop()
}
pop()
}
pop();pop()
}
let returned=!!a[4],step=returned?3:0,f=step?2:0,r=0,t=step?2:-5,back=false,hand,dry,anim,frame,ac,movie,file,busy
ink=a[4]
function sound(rate=24000,live=false){
let b=new AudioBuffer({sampleRate:rate,length:12*rate}),x=b.getChannelData(0),p=0
seed=79
for(let i=0;i<x.length;i++){
let t=i/rate,h=t-8.6,g=rand()-.5
p+=.28*(g-p)
let d=min(abs(t-1.27),abs(t-2.78))
x[i]=p*.62*exp(-10*d)+(g-p)*.09*sin(22*t)**2*E((t-5)*8)*E((7.5-t)*8)
if(live&&t>10.2&&t<10.72)x[i]+=(g-p)*.31*sin((t-10.2)*6)**2*abs(sin(92*t))
if(h>=0)x[i]+=(.33*sin(690*h)+.16*sin(1387*h)+.7*p)*exp(-19*h)+.35*p*exp(-4*h)*sin(44*h)**8
}
return b
}
let tape
setTimeout(()=>tape??=sound(24000,true),30)
function play(o,d){
try{
ac??=new AudioContext()
ac.onstatechange=()=>{if(ac?.state=='interrupted')hush()}
ac.resume().catch(()=>{})
if(!d)return
let s=ac.createBufferSource()
s.buffer=tape??=sound(24000,true);s.connect(ac.destination);s.start(0,o,d)
}catch{}
}
function hush(){G.close(ac);ac=null}
function label(){
let w=words(a)
$('#read').hidden=returned&&!back
A.hidden=!!dry&&step==2
A.textContent=back?'frente':step<2?'desdoblar':step==2?'firma por mí':returned?'leer':step==3?'arrancar':'devolver'
B.hidden=step<2||back;B.textContent='letra pequeña'
$('#undo').hidden=returned||back||!ink||step==4
C.setAttribute('aria-label',back?rules(a[0]).join(' '):!step?'para '+a[0]+'. desdoblar':step==1?w.slice(0,3).join('. ')+' — desdoblar':w.join('. ')+(step>2?'. aprobado':'. firma abajo'))
Y.textContent=bad||(back?'':step==2?'firma sobre los puntos':step==3?'aprobado':step==4?'tu firma va con el permiso':'')
}
function paint(){
cancelAnimationFrame(frame)
if(document.hidden||G.reading()||busy)return
let n=now(),still=calm.matches
if(anim){
let [o,x,y]=anim,k=still?1:E((n-o)/.58)
f=x+(min(step,2)-x)*k;r=y+(+(step==4)-y)*k
if(k==1)anim=null
}
if(dry){
t=n-dry
if(t>=0&&step==2){
step=3;play(8.6,1.2);label()
}
if(t>=1||still&&t>=0){dry=0;t=2}
}
scene(C.getContext('2d'),C.width,C.height,f,ink,still&&t<0?-5:t,r,back,true)
if(anim||dry)frame=requestAnimationFrame(paint)
}
function finish(){
play();dry=now()+(ink===sign(a[0])?1.14:2.14);label();paint()
}
function read(){
G.bigger([...words(a),step>2?'APROBADO':'',...rules(a[0])].join('\n'))
}
function act(){
if(hand||anim||dry&&step==2)return
bad=''
if(back)return B.click()
if(step<2||step==3&&!returned){
play(step==3?10.2:step?2.5:1,.55)
anim=[now(),f,r];step++
if(step<=2)$('#spoken').textContent=(step==1?words(a).slice(0,3):words(a).slice(3,5)).join('. ')
label();paint()
}else if(step==2){
ink=sign(a[0]);finish()
}else if(returned)read()
else G.send(url([...a.slice(0,4),ink]),{info,box:link})
}
A.onclick=act
B.onclick=()=>{if(!hand&&!anim&&(!dry||step==3)){back=!back;label();paint()}}
$('#read').onclick=read
$('#undo').onclick=()=>{
if(hand||anim)return
step=2;t=-5;dry=0;ink='';label();paint()
}
function point(e){
let b=C.getBoundingClientRect()
return inv.transformPoint({x:(e.clientX-b.left)*C.width/b.width,y:(e.clientY-b.top)*C.height/b.height})
}
function put(e){
if(ink.length>=1800)return
let a=hand,{x,y}=point(e),i=round(63*K((x-21)/183)),j=round(31*K((y-366)/51))
if(a.p){
let d=hypot((i-a.i)*3,j-a.j)
if(!d)return
a.w=round(3+10/(1+d/max(1,e.timeStamp-a.p)*3))
}
ink+=abc[i]+abc[j]+abc[a.p?a.w:32]
a.i=i;a.j=j;a.p=e.timeStamp||1
}
C.onpointerdown=e=>{
if(hand||anim||e.button||!e.isPrimary||dry&&t>=-.34)return
C.setPointerCapture(e.pointerId)
hand={id:e.pointerId,x:e.clientX,y:e.clientY}
if(step==2&&!back){
let p=point(e)
if(p.y<343||p.x>236){hand=null;return}
hand.pen=true;hand.before=ink;dry=0;t=-5;put(e)
}
}
C.onpointermove=e=>{
if(e.pointerId!=hand?.id)return
if(hand.pen){
for(let u of e.getCoalescedEvents?.()||[])put(u)
put(e)
}else if(!calm.matches){
let d=K((abs(e.clientY-hand.y)+abs(e.clientX-hand.x))/110)
if(step<2)f=step+d
if(step==3&&!returned&&!back)r=d
}
paint()
}
C.onpointercancel=C.onlostpointercapture=C.onpointerup=e=>{
if(e.pointerId!=hand?.id)return
let ok=e.type=='pointerup',p=hand.pen
if(p&&!ok){ink=hand.before;hand=null;label();paint();return}
if(p)put(e)
hand=null
if(p){
while(ink.length>144){
let k=0,m=1e6
for(let i=3;i<ink.length-3;i+=3){
let v=j=>abc.indexOf(ink[i+j]),d=j=>abs(v(j-3)+v(j+3)-2*v(j)),w=d(0)*3+d(1)+(v(2)>=32||v(5)>=32?500:0)
if(w<m){m=w;k=i}
}
ink=ink.slice(0,k)+ink.slice(k+3)
}
if(ink.length<6||!ok)$('#undo').click()
else finish()
}else if(ok)press()
else{f=min(2,step);r=+(step==4);paint()}
}
const press=()=>step==4&&!back?read():act()
C.onclick=e=>{if(!e.detail)press()}
C.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)press()}}
$('#print').onclick=()=>window.print()
$('#copy').onclick=()=>{if(draft())window.print()}
onbeforeprint=()=>{
let old=v
if(D.open)v=draft()||a
scene(C.getContext('2d'),1080,1350,2,D.open?'':ink,!D.open&&step>=3?2:-5,0)
v=old
}
onafterprint=paint
$('#make').onclick=()=>{if(hand)return;hush();D.showModal();N.focus()}
$('#close').onclick=()=>D.close()
document.addEventListener('close',paint,true)
D.oncancel=e=>{if(busy)e.preventDefault()}
G.fit(D)
function fresh(){
file=null;V.textContent='en video';I.textContent='';L.hidden=true
}
for(let b of [N,H]){b.placeholder+=' · 24 letras';b.setAttribute('aria-label',b.placeholder)}
F.oninput=fresh
function draft(){
if(!F.reportValidity())return
let a=[N.value.trim(),W.value.trim().replace(/\s+/g,' '),R.selectedIndex,H.value.trim(),'']
if(valid(a))return a
I.textContent='24 letras por nombre y 60 para el permiso. prueba con un poco menos.'
}
F.onsubmit=e=>{
e.preventDefault()
let a=draft()
if(a)G.send(url(a),{info:I,box:L})
}
window.SLIP={seconds:12,sound,draw(c,t,w,h){
let s=v[4]||sign(v[0])
scene(c,w,h,E((t-1)*1.6)+E((t-2.5)*1.6),s.slice(0,3*round(s.length/3*E((t-5)/2.5))),t-8.6,0)
}}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
V.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let b=document.createElement('a')
b.href=URL.createObjectURL(file);b.download=file.name;b.click()
setTimeout(()=>URL.revokeObjectURL(b.href),30000);return
}
let d=draft()
if(!d)return
if(!movie)return I.textContent='prueba con el enlace'
fresh();busy=F.inert=true;v=d;V.textContent='0%'
try{
let x=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>SLIP.draw(c,t,1080,1350),onProgress:p=>V.textContent=round(p*100)+'%'})
file=new File([x.blob],'slip.mp4',{type:'video/mp4'});V.textContent='enviar el video'
}catch{fresh();I.textContent='el enlace sigue funcionando'}
finally{busy=F.inert=false;v=a}
}
G.nap(()=>{hush();cancelAnimationFrame(frame);if(hand){if(hand.pen)ink='';hand=null;f=min(step,2);r=+(step==4);label()}},g=>{
if(anim)anim[0]+=g
if(dry)dry+=g
paint()
})
onhashchange=()=>location.reload()
label();paint()
document.fonts.load('400 18px Jost').then(paint,paint)
})()
