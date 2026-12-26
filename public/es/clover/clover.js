/* A field of clover with one four-leafed one, hidden by hand by whoever sent it: pointcast.xyz/clover/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),el=$('canvas'),dlg=$('dialog'),note=$('textarea'),name=$('#name'),hint=$('#hint'),nav=$('nav'),make=$('#make'),keep=$('#keep'),trail=$('#trail'),ear=$('#ear'),send=$('#send'),film=$('#film'),info=$('#status'),box=$('#link'),
{PI,sin,cos,min,max,exp,hypot,round,floor,abs,sqrt}=Math,T=2*PI,
cl=(x,h=1)=>max(0,min(h,x)),ease=x=>cl(x)**2*(3-2*cl(x)),
now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
cut=(s,n)=>GIFT.letters(s.trim().replace(/\s+/g,' ')).slice(0,n).join(''),
lines=`suerte el lunes, jo. tú puedes.
que la primera pregunta sea la que repasaste en el autobús.
suerte hoy. ojalá te pregunten por eso que hiciste.
primer día. que alguien amable te diga dónde están las cucharas.
que el primer pase llegue justo a donde querías.
para esa conversación difícil. puedes llevar tus apuntes.
buen vuelo. que se quede libre el asiento de en medio.
que el espacio para estacionarte en paralelo sea descomunal.
suerte en el escenario. si alguien aplaude antes de tiempo, soy yo.
que por una vez sea el tren el que te espere a ti.
para la reunión de mañana. tu idea me gustó desde la primera vez que me la contaste.
que el proyector funcione a la primera.
suerte con la mudanza. la tetera llévala en el coche.
ojalá las llaves nuevas giren sin esfuerzo.
para tu primer turno. que la gente de siempre te diga su nombre dos veces.
que no llueva hasta que pongas la última estaca de la tienda.
suerte en la audición. hazlo como en la cocina.
para la carrera. te espero justo después del tramo ruidoso.
que te vuelvan las palabras en cuanto le des la vuelta a la hoja.
suerte mañana. llámame después, salga como salga.`.split('\n')
let id=150,msg=lines[0],by='',seed=51,R=()=>(seed=seed*16807%2147483647)/2147483647
function tile(n){
let o=document.createElement('canvas');o.width=o.height=n;return o.getContext('2d')
}
function dot(c,x,y,r,f){
c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,T);c.fill()
}
function stem(c){c.strokeStyle='#759743';c.lineWidth=3
c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-24,40,-9,78);c.stroke()}
let petals=[]
function plant(k){
let c=tile(k==48?800:160),s=c.canvas.width/160
c.scale(s,s);c.translate(80,79)
let four=k==48,N=four?4:3
stem(c)
for(let j=0;j<N;j++){
let b=c
if(four){
c=tile(340);petals.push(c.canvas);c.translate(170,330);c.scale(5,5)
}
c.save();c.rotate(four?0:j*T/N+R()*.26)
c.scale(four?.91:k%11==0?.47:.78+.29*R(),four?1:.79+.25*R())
let h=four?104:79+R()*55,l=four?43:23+R()*26,
g=c.createLinearGradient(-28,-20,28,-40)
for(let [p,d] of [[0,8],[.45,1],[.51,-11],[1,4]])g.addColorStop(p,'hsl('+h+',48%,'+(l+d)+'%)')
let leaf=new Path2D('M0 0C-13 -4 -39 -36 -26 -51Q-15 -65 0 -55Q17 -65 27 -50C39 -34 12 -5 0 0')
c.strokeStyle='#e0fb8a77';c.lineWidth=1.6;c.stroke(leaf);c.fillStyle=g;c.fill(leaf);c.clip(leaf)
c.strokeStyle='#e6ffb35c';c.lineWidth=8
c.stroke(new Path2D('M-31 -22Q-12 -28 0 -38Q13 -28 32 -22'))
for(let i=0;i<9;i++){
c.strokeStyle='#e2ffaf2d';c.lineWidth=1;c.beginPath()
c.moveTo(-32,-i*6-18);c.lineTo(0,-i*6);c.lineTo(32,-i*6-18);c.stroke()
}
for(let i=0;i<180;i++){
c.fillStyle=i%2?'#19350621':'#ffffaa32'
c.fillRect(R()*60-30,-R()*62,1,2)
}
if(!four&&R()<.13){
c.globalCompositeOperation='destination-out'
dot(c,28,-44,7,'black');dot(c,30,-35,5,'black')
}
if(R()<.12){
dot(c,-9,-35,6,'#042e2766');dot(c,-10,-37,5,'#caffe988');dot(c,-12,-39,2,'white')
}
c.restore()
if(four){
b.save();b.rotate(j*T/4+.64);b.drawImage(c.canvas,-34,-66,68,68);b.restore();c=b
}
}
if(four)return c.canvas
let b=tile(160)
b.shadowColor='#001808ca';b.shadowBlur=12;b.shadowOffsetY=7
b.drawImage(c.canvas,0,0)
return b.canvas
}
const plants=Array.from({length:49},(_,i)=>plant(i)),bed=tile(900)
bed.fillStyle='#103e27';bed.fillRect(0,0,900,900)
for(let i=0;i<640;i++){
let x=R()*900,y=R()*900,d=50+R()*95
bed.drawImage(plants[i%48],x-d/2,y-d/2,d,d)
}
bed.fillStyle='#052b20a8';bed.fillRect(0,0,900,900)
const field=Array.from({length:672},(_,i)=>({x:i%24+(R()-.5)*.62,y:floor(i/24)+(R()-.5)*.62,r:1.06+R()*.84,a:R()*T,k:floor(R()*48),f:R()<.027}))

let x=12,y=14,d,u,t=0,age=-1,mode=0,hand,raf,then=now(),last=0,busy,file,keys=false,X=3,Y=3
const seconds=10
function words(c,w,h,paper,live){
let wide=w>h,z=min(w/365,h/400,(h*.43-(live?64*d:0))/(wide?104:151)),j=0,
rows=m=>{let b=GIFT.letters(msg),o=[]
while(b.length){let n=min(m,b.length);if(n<b.length){let i=n;while(i>0&&b[i]!=' ')i--;if(i)n=i+1;else o.cut=true}o.push(b.splice(0,n).join('').trim())}
return o},k=wide?40:25,a=rows(k)
while(--k>9){let b=rows(k);if(b.length>a.length||b.cut&&!a.cut)break;a=b} // even lines, so no word is left on its own
c.textAlign='center';c.textBaseline='middle';c.fillStyle=paper?'#21442b':'#fffce3'
c.direction=GIFT.way(msg);c.font='400 '+22*z+'px Jost,sans-serif'
for(let s of a)c.fillText(s,w/2,h*.565+j++*25*z,w*.91)
c.font='500 '+16*z+'px Jost,sans-serif';c.direction=GIFT.way(by)
c.fillText(by,w/2,h*.585+j*25*z,w*.8)
}
function scene(c,time,w,h,live){
let g=field[id],r=min(w/8,h/8,sqrt(w*h/175)),z=live?age:time-5.8,F=ease(z/1.4),
p=ease(time/5.7),a=live?x:12+(g.x-12)*p+3*sin(T*p),b=live?y:14+(g.y-14)*p-3*sin(PI*p),
U=q=>w/2+(q.x-a)*r,V=q=>h/2+(q.y-b)*r,
dx=g.x-a,dy=g.y-b,ang=Math.atan2(dy,dx),wind=live&&calm.matches?0:time
c.save()
for(let i=floor((a-w/r/2)/8);i<=(a+w/r/2)/8;i++)for(let j=floor((b-h/r/2)/8);j<=(b+h/r/2)/8;j++){
c.drawImage(bed.canvas,round(w/2+(i*8-a)*r),round(h/2+(j*8-b)*r),8*r+1,8*r+1)
}
function one(q,lucky){
let m=U(q),n=V(q),s=q.r*r
if(live)q.cx=Infinity
if(!lucky&&(m< -s||n< -s||m>w+s||n>h+s))return
let v=sin(q.x*.7+q.y*.4-2*wind)+.45*sin(q.y*4+3*wind),B=live?cl(1-(t-q.at)/.8)||0:0,
A=q.a+v*.085+B*(q.push||0)+(live&&q.no?sin((t-q.no)*32)*cl(1-(t-q.no)*2)*.4:0)
let f=live&&time>60&&wind&&mode==0?.19*(1+sin(wind*3-q.x*cos(ang)-q.y*sin(ang))):0
m+=r*(.06*v+f*cos(ang)+B*(q.push||0));n+=r*f*sin(ang)
if(live){q.cx=m;q.cy=n}
if(lucky){
m+=(w/2-m)*F;n+=(h*.335-n)*F
s=1.72*r*(1-F)+min(w*.68,h*.41)*(F+.14*sin(F*PI))
A=(Math.atan2(sin(q.a),cos(q.a))+A-q.a)*(1-F)-.24*F
}else n+=F*s*.14
c.save();c.translate(m,n);c.scale(1,(.88+.045*v)*(lucky?1+F*.13:1-F*.22));c.rotate(A)
if(lucky&&live&&mode==2)dot(c,0,0,s*.53,'#fff99599')
if(lucky&&F>0&&F<1){
c.scale(s/160,s/160)
stem(c)
c.rotate(.64)
for(let b of petals){
let l=34-9*sin(T*F)
c.drawImage(b,-l,-66,l*2,68);c.rotate(PI/2)
}
}else c.drawImage(plants[lucky?48:q.k],-s/2,-s/2,s,s)
if(lucky&&F){
let k=sin(PI*F)
c.fillStyle='#fffde8';c.beginPath()
for(let j=0;j<8;j++){
let a=j*PI/4,r=160*k*(j%2?.012:.087)
c.lineTo(36+r*cos(a),r*sin(a)-9) // on the drop of dew
}
c.fill()
}
if(q.f&&!lucky){
for(let k=30;k>=0;k--){
let l=.036*s*sqrt(k)
dot(c,cos(k*2.4)*l,sin(k*2.4)*l,s*.053,k>20?'#b3a881':k%3?'#fffde1':'#ecdac9')
}
}
c.restore()
}
field.forEach((q,i)=>{if(i!=id||live&&mode==1)one(q,false)})
let gold=c.createRadialGradient(w*.26,h*.22,0,w*.45,h*.4,max(w,h)*.72)
gold.addColorStop(0,'#ffed793d');gold.addColorStop(.54,'#17402b08');gold.addColorStop(1,'#021f24bb')
c.fillStyle=gold;c.fillRect(0,0,w,h)
c.fillStyle='rgba(2,28,19,'+.82*F+')';c.fillRect(0,0,w,h)
if(F){
let sun=c.createRadialGradient(w/2,h*.33,0,w/2,h*.33,min(w,h)*.52)
sun.addColorStop(0,'rgba(255,241,125,'+.65*F+')');sun.addColorStop(1,'#ffc00000')
c.fillStyle=sun;c.fillRect(0,0,w,h)
}
if(!live||mode!=1)one(g,true)
if(live&&mode==0&&time>22){
let k=wind?ease((time-22)/9):1
c.save()
c.translate(cl(U(g)+r+sin(time*2)*r*(1-k)-w*(1-k),w-32*d)+14*d,cl(V(g)-r*.65+h*.4*(1-k)-60*d,h-160*d)+60*d)
c.scale(d,d);c.rotate(ang+1.57)
dot(c,0,-6,6,'#20191d');dot(c,0,1,9,'#300f13');dot(c,0,0,8,'#ff4926')
for(let i of [-4,4])for(let j of [-3,3])dot(c,i,j,1.8,'#231524')
c.fillStyle='#521812';c.fillRect(-.6,-8,1.2,16);c.restore()
}
if(z>1){
c.globalAlpha=ease(z-1);c.translate(0,(1-c.globalAlpha)*r)
words(c,w,h,false,live)
}
c.restore()
}
function draw(c,t,w,h){scene(c,t,w,h,false)}

function sound(rate=44100,end=5.8){
let b=new AudioBuffer({sampleRate:rate,length:rate*10,numberOfChannels:2}),l=b.getChannelData(0),r=b.getChannelData(1),s=19,v=0,h=0
for(let i=0;i<l.length;i++){
let t=i/rate,q=t-end,f=t%5-1,j=abs(t-3.8)
v+=.09*((s=s*16807%2147483647)/1073741824-1-v)
h+=T*(158+13*sin(t*4)+6*sin(t*44))/rate
let bee=.019*exp(-j*j)*(sin(h)+.47*sin(2*h)+.24*sin(4*h)),
bird=f>0&&f<.7?.045*sin(PI*f/.7)*sin(T*(1670*f+120*f*f+13*sin(22*f))):0,
g=cl(-q*3)*cl(t*2)*cl((10-t)*2),
bell=q<0?0:.16*cl(q*160)*exp(-2.1*q)*(sin(5530*q)+.5*sin(8295*q)+.2*sin(13950*q))
l[i]=1.8*(bell+g*(v*(.23+.08*sin(3*t))+bird+bee))
r[i]=1.8*(bell+g*(v*(.2+.1*sin(t))+bird*.6+bee*1.4))
}
return b
}
window.CLOVER={seconds,draw,sound}
let ac,src,quiet=false,grass,chime
setTimeout(()=>{grass=sound(24000,12);chime=sound(24000)},30)
function hush(){src?.stop();src=null;ear.textContent='con sonido'}
function listen(){
if(quiet||!grass||document.hidden||dlg.open||busy)return
if(!window.AudioContext)return
if(!ac){
ac=new AudioContext()
ac.onstatechange=()=>{if(ac.state!='running')hush()}
}
ac.resume().catch(()=>{})
if(src)return
let win=mode==3
src=ac.createBufferSource();src.buffer=win?chime:grass;src.loop=!win
src.onended=e=>{if(src==e.target)hush()}
src.connect(ac.destination);src.start(0,win?5.8:0);ear.textContent='en silencio'
}
ear.onclick=()=>{
quiet=!!src;GIFT.loud(!quiet)
if(quiet)hush();else listen()
}
let W,H,press=0,timer
function bounds(){
let a=min(10,max(0,W/u/2-1.8)),b=min(12,max(0,H/u/2-3))
x=a+cl(x-a,23-2*a);y=b+cl(y-b,27-2*b)
}
function resize(){
if(busy)return
d=min(2,devicePixelRatio);W=el.width=round(el.clientWidth*d);H=el.height=round(el.clientHeight*d)
u=min(W/8,H/8,sqrt(W*H/175));bounds();paint()
}
function paint(){if(!busy)scene(el.getContext('2d'),t,W,H,true)}
function step(){
cancelAnimationFrame(raf);clearTimeout(timer)
if(busy||dlg.open||document.hidden)return
let h=now()-then
if(h>.032){
then=now();t+=min(.5,h)
let g=field[id]
if(mode==3){
age=calm.matches?3:age+min(.06,h)
if(age>2&&keep.hidden){
keep.hidden=false;make.hidden=false;hint.textContent=msg+' '+by
}
}
if(!calm.matches&&mode==0&&!keys&&!hand&&t>28&&t-last>3){
let s=calm.matches?1:1-exp(-h*.46)
x+=(g.x-x)*s;y+=(g.y-y)*s;bounds()
}
paint()
}
if(age<2.1){
if(calm.matches)timer=t<22||mode==3?setTimeout(step,400):0
else raf=requestAnimationFrame(step)
}
}
function state(m,s){
mode=m;hint.className=m==3?"done":"";hint.textContent=s;keys=false;nav.hidden=true
send.hidden=film.hidden=m!=2
trail.hidden=m>1;make.hidden=m==3;keep.hidden=true
keep.textContent='guardar'
el.setAttribute('aria-label',m==3?'leer en letra grande':(m?'escóndelo':'encuentra el trébol de cuatro hojas')+'. arrastra o usa las flechas y enter')
make.textContent=m==1||m==2?'editar':'enviar suerte'
trail.textContent=m?'usa las flechas':'¿más cerca?'
box.hidden=true;info.textContent='';film.textContent='en video';file=null
paint();step()
}
function tap(i){
if(mode==3)return
last=t
if(mode){
id=i
state(2,'ya está. toca otro lugar para moverlo.')
}else if(i==id){
age=0;hush();state(3,'');listen()
}else{
field[i].no=t
hint.textContent=['tres. arrastra para buscar.','otra vez tres.','un tres muy convincente.'][press++%3]
}
}
function point(e){
let r=el.getBoundingClientRect()
return [x+((e.clientX-r.left)*d-W/2)/u,y+((e.clientY-r.top)*d-H/2)/u]
}
el.onclick=e=>{if(mode==3&&age<2)return;if(!e.detail)mode==3?GIFT.bigger(msg+' '+by):walk(5)}
el.onpointerdown=e=>{
if(!e.isPrimary||e.button||hand||busy)return
el.setPointerCapture(e.pointerId)
hand={i:e.pointerId,x:e.clientX,y:e.clientY,a:x,b:y}
}
el.onpointermove=e=>{
if(hand?.i!=e.pointerId||mode==3)return
let dx=hand.x-e.clientX,dy=hand.y-e.clientY
if(hypot(dx,dy)>6)hand.drag=true
if(!hand.drag)return
if(keys){keys=false;nav.hidden=true;trail.textContent=mode?'usa las flechas':'¿más cerca?'}
x=hand.a+dx*d/u;y=hand.b+dy*d/u;bounds();last=t
for(let p of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){
let [a,b]=point(p)
for(let q of field){
let k=hypot(a-q.x,b-q.y)
if(!calm.matches&&k<1.5){q.at=t;q.push=(q.x<a?-1:1)*(.8-k/2)}
}
}
}
el.addEventListener('pointermove',()=>{if(hand?.drag&&calm.matches)paint()})
el.onpointercancel=el.onlostpointercapture=e=>{if(hand?.i==e.pointerId)hand=null}
el.onpointerup=e=>{
if(hand?.i!=e.pointerId)return
let h=hand;hand=null
if(mode==3)return age>=2&&GIFT.bigger(msg+'\n'+by)
if(h.drag||hypot(h.x-e.clientX,h.y-e.clientY)>7)return listen()
let [a,b]=point(e),D=q=>hypot(e.clientX*d-q.cx,e.clientY*d-q.cy)/u
let i=field.reduce((j,q,k)=>D(q)<D(field[j])?k:j,0)
if(!mode&&D(field[id])<.76)return tap(id)
listen();if(D(field[i])<1)tap(i)
}
function walk(i){
if(mode==3||busy)return
listen()
if(!keys){X=cl(floor(x/4),5);Y=cl(floor(y/4),6)}
let gap=()=>abs(X-floor(id%24/4))+abs(Y-floor(id/96)),before=gap()
keys=true;nav.hidden=false;trail.textContent='cerrar'
X=cl(X+[-1,0,0,1,0,0][i],5);Y=cl(Y+[0,-1,1,0,0,0][i],6)
x=X*4+1.5;y=Y*4+1.5;bounds()
if(i==4&&mode)return tap((4*Y+2)*24+4*X+2)
if(i==4&&!gap())return tap(id)
hint.textContent=(mode?'¿aquí?':!gap()?'ya casi. elige uno.':gap()<before?'más cerca':gap()>before?'más lejos':'prueba por otro lado')+' · '+(X+1)+', '+(Y+1)
paint()
}
trail.onclick=()=>{if(keys)state(mode,mode?'toca para esconderlo':'arrastra para buscar');else walk(5)}
;[...nav.children].forEach((e,i)=>e.onclick=()=>walk(i))
el.onkeydown=e=>{
if(mode==3&&age>=2&&e.key=='Enter')return GIFT.bigger(msg+' '+by)
let i=['ArrowLeft','ArrowUp','ArrowDown','ArrowRight','Enter'].indexOf(e.key)
if(i>=0){e.preventDefault();walk(i)}
}

GIFT.fit(dlg)
let line=0
note.value=lines[0]
for(let a of [note,name])a.oninput=e=>{
if(!e.isComposing)a.value=GIFT.letters(a.value).slice(0,a==name?24:80).join('')
}
$('#next').onclick=()=>note.value=lines[++line%20]
$('#back').onclick=()=>dlg.close()
make.onclick=()=>{hush();dlg.showModal();note.focus()}
dlg.onclose=()=>{then=now();step()}
$('form').onsubmit=e=>{
e.preventDefault()
if(!note.value.trim())return note.focus()
msg=note.value=cut(note.value,80);by=name.value=cut(name.value,24)
age=-1;dlg.close();state(1,'toca donde quieras esconderlo')
}
send.onclick=()=>{
let s=GIFT.write([id,msg,by])
if(s.length>4096)return info.textContent='prueba con un deseo más corto'
GIFT.send(location.origin+'/es/clover/you/#'+s,{info,box})
}
function save(f){
let data={files:[f]}
if(navigator.canShare?.(data))return navigator.share(data).catch(()=>{})
let a=document.createElement('a');a.download=f.name;a.href=URL.createObjectURL(f);a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
keep.onclick=()=>{
if(file)return save(file)
keep.disabled=true;keep.textContent='prensando…'
let c=tile(1080);c.canvas.height=1350
c.fillStyle='#faf0d6';c.fillRect(0,0,1080,1350)
for(let i=0;i<60000;i++){
c.fillStyle=i%2?'#c49e6720':'#fffdf440'
c.fillRect(R()*1080,R()*1350,4,2)
}
c.strokeStyle='#a88448';c.lineWidth=2
c.strokeRect(45,45,990,1260);c.strokeRect(52,52,976,1246)
c.save();c.translate(540,387);c.rotate(-.24)
c.shadowBlur=12;c.shadowColor='#39260950';c.shadowOffsetY=8
c.drawImage(plants[48],-346,-346,692,692)
c.restore();c.fillStyle='#e1c78e9c';c.fillRect(438,634,181,50)
words(c,1080,1350,true)
let label=msg
c.canvas.toBlob(b=>{
c.canvas.width=0;keep.disabled=false
if(!b)keep.textContent='reintentar'
if(mode==3&&label==msg&&b){
file=new File([b],'clover.png',{type:'image/png'})
if(navigator.canShare?.({files:[file]}))keep.textContent='guardar imagen'
else{save(file);keep.textContent='volver a guardar'}
}
})
}
const opt={width:1080,height:1350,fps:30,bitrate:4e6}
let record
import('/weightless/movie.js').then(async m=>{record=(await m.canFilm({...opt,sound:true})).ok?m.film:null}).catch(()=>record=null)
film.onclick=async()=>{
if(file)return save(file)
if(!record)return info.textContent=record===null?'aquí no hay video. el enlace sigue funcionando.':'un segundo y prueba otra vez'
hand=null;busy=document.body.inert=true;hush();film.textContent='0%'
try{
let r=await record({...opt,seconds,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>film.textContent=round(p*100)+'%'})
file=new File([r.blob],'clover.mp4',{type:'video/mp4'});film.textContent='enviar o guardar'
}catch{film.textContent='reintentar'}
finally{busy=document.body.inert=false;resize();step()}
}
let intro='arrastra para buscar cuatro hojas'
if(location.hash||location.pathname.includes('/you/'))try{
let v=GIFT.read()
if(!Array.isArray(v)||v.length!=3||!Number.isInteger(v[0])||!field[v[0]]||typeof v[1]!='string'||!v[1].trim()||typeof v[2]!='string')throw 0
id=v[0];msg=cut(v[1],80);by=cut(v[2],24)
}catch{intro="falta parte del enlace. igual hay regalo."}
GIFT.nap(()=>{hand=null;hush();GIFT.close(ac);ac=null;cancelAnimationFrame(raf);clearTimeout(timer)},()=>{then=now();resize();step()})
window.onresize=resize
window.onhashchange=()=>location.reload()
document.fonts.load('400 22px Jost').then(paint)
resize();state(0,intro)
})()
