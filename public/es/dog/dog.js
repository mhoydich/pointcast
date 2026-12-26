/* A message on an old answering machine from somebody’s dog, or cat, parrot, hamster or goldfish. It’s barked, about a bark for every syllable, and the words come up underneath. Every sound is made on the phone, and only a voice the phone already has says who called: pointcast.xyz/dog/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),H=$('small'),P=$('#play'),M=$('#make'),F=$('#film'),U=$('#mute'),info=$('#status'),box=$('#link'),[A,B]=D.querySelectorAll('select'),[S,E,N]=D.querySelectorAll('input'),L=$('textarea'),{sin,cos,exp,min,max,round,PI}=Math,K=x=>max(0,min(1,x)),calm=matchMedia('(prefers-reduced-motion:reduce)'),now=()=>performance.now()/1000
function fill(e,s){s.split('|').forEach(x=>e.add(new Option(x)))}
fill(A,'perro grande|perro pequeño|gato|loro|hámster|pez dorado')
fill(B,'caramelo|crema|carbón|canela|musgo|azul')
let ideas=`hola. soy yo. estoy en la ventana. tengo noticias de la ardilla.
no digo que ya no esté el sándwich. digo que sé dónde estaba.
¿el queso es para alguien?
otra vez alguien puso una puerta entre tú y yo.
volvió el otro perro de la puerta del horno.
estaba durmiendo. luego abriste una bolsa.
te oigo deletrear p-a-s-e-o.
dejaste por ahí tu suéter negro, el bonito. le puse un poco de blanco.
me he portado muy bien desde el incidente.
ya está caliente tu lado de la cama.
solo para confirmar. ¿sí vamos a cenar?
me llegó tu mensaje. estaba en un árbol.
ya vi cómo llueve. no, gracias.
¿me dejaste todo el sofá a propósito?
llegó la caja. te puedes quedar con lo de adentro.
le dije hola al teléfono y me dijo hola.
corrí toda la noche. el paisaje no cambió.
aquí adentro hay un castillo. ¿sabías?
te fuiste once minutos. los conté dos veces.
vuelve a casa cuando puedas. yo te voy a oír antes que nadie.`.split('\n')
let data=[0,0,1,0,'biscuit',ideas[0]],lost="falta parte del enlace. igual hay regalo.",broken=false
const letters=G.letters,cut=(s,n)=>letters(s).slice(0,n).join('')
if(location.hash||location.pathname.includes('/you/'))try{
let v=G.read()
if(!Array.isArray(v)||v.length!=6||v.some((x,i)=>i<4?!Number.isInteger(x)||x<0||x>(i<2?5:1):typeof x!='string'||!x.trim()))throw 0
data=[...v.slice(0,4),cut(v[4],16),cut(v[5],140)]
}catch{broken=true}
function score(a,film=false){
let [j,,,,name,msg]=a,t=0,events=[],rows=[''],seed=19
for(let v of msg)seed=(seed*31+v.codePointAt(0))%2147483647
function add(d,k,q=''){
events.push({t,d,k,q,r:(seed=seed*16807%2147483647)/2147483647,lines:rows.slice(-3)})
t+=d
}
for(let word of msg.trim().replace(/\s+([?!؟！.,،。…])/gu,'$1').replace(/([,؟?!،。…]|\.{1,3})(?=\p{L})/gu,'$1 ').split(/\s+/)){
let b=letters(word)
while(b.length){
let s=b.splice(0,19).join(''),l=rows.at(-1)
if(letters(l+s).length>=20)rows.push(s)
else rows[rows.length-1]+=(l?' ':'')+s
let z=s.normalize('NFD').replace(/\p{M}/gu,'').replace(/e\b/i,''),n=z.match(/[aeiouyаеиоуыэюя]+|[\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}]/giu)?.length||1
let q=/[?؟!！]/.test(s)?/[!！]/.test(s)?'!':'?':''
if(/[\p{L}\p{N}\p{S}]/u.test(s))for(let i=1;i<=n;i++)add(i==n?.34:.23,j,i==n?q:'')
if(/\.\.\.|…/.test(s))add(.85,6)
else if(/[,،;:]$/.test(s))add(.3,7)
else if(/[.。?؟!！]$/.test(s))t+=.25
}
}
if(!events.length)add(.4,j)
let start=film?1.93:0,m=film?min(1.48,8.55/t):min(1,42/t)
for(let e of events){e.t=start+e.t*m;e.d*=m}
return {a,events,end:film?10.9:start+t*m+.3,film}
}
function audio(o,rate){
let {events,end,film}=o,b=new AudioBuffer({sampleRate:rate,length:round(rate*(film?12:end+.66)),numberOfChannels:2}),l=b.getChannelData(0),r=b.getChannelData(1),seed=53
for(let {t,d,k,q,r:v} of [...events,{t:end,d:.25,k:8,r:.5},...(film?[{t:.55,d:.12,k:9,r:.5}]:[])]){
let phase=0,lo=0,x=0,y=0,h=0,g=0
let F=[590,910,730,1780,2500,1200,970,1000,0,0][k],z=2*PI/rate,R=exp(-640/rate),a=2*R*cos(z*F),c=2*R*cos(z*F*2.16)
for(let i=0;i<d*rate;i++){
let j=round(t*rate)+i,s=i/rate,u=s/d,n=(seed=seed*16807%2147483647)/1073741824-1
lo+=.24*(n-lo)
let f=[142,319,404,826,1610,540,493,0,910,190][k]*(.84+.3*v)*(q=='?'?1+.81*u*u:1)
if(k<2)f*=.74+.61*exp(-55*(u-.18)**2)+.27*(1-u)+.08*sin(77*s)+.15*lo
if(k==2)f*=.84+.42*sin(4*u)+.036*sin(58*s)
if(k==3)f*=1+.29*sin(8*u)+.11*sin(148*s)
if(k==4)f*=1+.36*sin(12*u)
if(k==5)f*=.63+u*1.3
if(k==6)f*=1+.12*sin(4*u)+.045*sin(34*s)
phase+=z*f
let p=phase,w=sin(p),v1=w+.58*sin(2*p)+.37*sin(3*p)
if(k<4){
let drive=Math.tanh(4*(w+.4*sin(2*p)))+.23*lo
if(k<2){
a=2*R*cos(z*F*(1.34-.68*u))
drive+=.4*sin(p/2)+lo*(.5+1.2*exp(-55*s))
}
let m=x;x=a*x-R*R*y+drive;y=m
m=h;h=c*h-R*R*g+drive;g=m
v1=.23*v1+.036*(x-y)+.031*(h-g)
}
let out=
k==0?Math.tanh(2.8*v1+.34*sin(p/2)+lo*.5)*exp(-(q=='?'?1.4:2.6)*u):
k==1?Math.tanh(2*v1+.31*lo)*exp(-3*u):
k==2?v1*.65*(.4+.6*sin(PI*u))+.04*lo:
k==3?sin(p+2*sin(2.33*p))*.28+.2*lo+.22*v1:
k==4?.3*w*max(0,sin(9*u))+.34*(lo+sin(p/4))*exp(-55*(s%.064)):
k==5?.65*w*exp(-10*(u%.42)):
k==6?.21*w*(1-u):
k==7?.25*lo:
k==8?.38*w:
(.78*n+.65*w)*exp(-38*s)
let val=out*(q=='!'?.84:.57)*K(i/(rate*.006))*K((1-u)*6)
l[j]+=val;r[j]+=.93*val
}
}
for(let i=0;i<l.length;i++){
l[i]+=.14*(r[i-round(.039*rate)]||0)
r[i]+=.13*(l[i-round(.057*rate)]||0)
}
return b
}
let c,I='#271e2a',W='#ffebbf',Y='#eeab56',R='#c44833',Z='#493039'
function b(x,y,w,h,f,r=0){c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function d(x,y,w,f,h=w){c.beginPath();c.fillStyle=f;c.ellipse(x,y,w,h,0,0,7);c.fill()}
function p(s,f){c.fillStyle=f;c.fill(new Path2D('M'+s))}
function grad(y,h,...a){
let g=c.createLinearGradient(0,y,0,y+h)
a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v))
return g
}
function text(s,x,y,n,f=W,w=340){
c.font='500 '+n+'px Jost,system-ui';c.fillStyle=f;c.direction=G.way(s);c.textAlign='center';c.fillText(s,x,y,w)
}
function pet([j,k,spots,up,name],u){
let f=['#d58a45','#f4dba5','#635965','#b14331','#54936e','#5189aa'][k],a=j==3,g=j==5,h=j==4,s=j==1
b(-89,-87,188,204,'#1b182682',6)
for(let [x,v] of [[0,Z],[4,Y],[7,'#7b392a'],[12,'#e59a4e'],[16,I],[19,a||g?'#488697':'#357269']])b(-92+x,-93+x,184-2*x,202-2*x,v,5)
c.save();c.clip()
d(-26,-16,73,'#ffcb7350')
for(let i=0;i<33;i++)d(i*39%141-70,i*i%152-70,1+i%2,'#fff6')
if(h){
for(let r of [66,59]){d(0,13,r,Y);d(0,13,r-4,'#446a68')}
for(let i=0;i<20;i++)d(62*cos(i*PI/10+u),13+62*sin(i*PI/10+u),2,Z)
}
c.translate(0,1-4*u);c.rotate(.035*u)
if(s)c.scale(.89,.89)
if(!g){
d(1,78,h?34:47,f,62)
d(3,86,26,W,47)
if(j<3){b(-38,40,76,14,R,7);d(0,55,9,Y);d(0,54,3,Z)}
}
for(let m of [-1,1]){
c.save();c.scale(m,1);c.translate(32,-20);c.rotate(.44*u+(up?-.12:j>1?.32:0))
if(h){d(6,-16,18,f);d(6,-16,11,'#ec9780')}
else if(g)p('7 25Q46 -26 40 13L43 56Q30 48 7 35',R)
else if(a)p('-35 -4q-6 -63 29 -46l-10 40',Y)
else if(up||j==2){
p('-28 1Q-6 -48 16 -52Q27 -15 17 19',f)
p('-10 -6L12 -40Q18 -19 11 6','#944c48')
}else{
p('-17 -9Q8 -40 23 -6Q53 63 16 61Q-5 59 -17 -9',Z)
p('5 -10Q22 1 24 37Q15 18 5 -10','#804734')
}
c.restore()
}
d(0,0,g?54:48,f,g?40:s?41:48)
c.save();c.clip()
for(let i=0;i<114;i++)b(i*37%103-51,i*i*13%99-49,2,3,i%2?'#fff2':'#3a19251c')
c.restore()
if(spots){d(-22,-12,23,Z,27);d(27,-24,10,Z)}
if(a){d(-18,-8,20,W);d(18,-8,20,W)}
for(let m of [-1,1]){
let x=m*(g?32:21)
d(x,-5,s||g?12:9,W,11);d(x+2,-4,j==2?3:7,I,9);d(x,-8,2.6,'white')
if(!g&&!a)b(x-5,-23-3*u,11,3,W,2)
}
d(0,25,10,I,3+13*u)
if(u>.2)d(0,27+6*u,7,'#ff9084',6*u)
if(a)p('-19 14Q0 -14 19 14L0 27',Y)
else if(g){
for(let j=0;j<3;j++)d(5+j*8,18-j*18-u*14,3+j,'#fff9')
}else{
for(let m of [-1,1]){
d(m*12,16,14,W,11)
for(let i=0;i<5;i++)d(m*(10+i*2),14+i%2*5,1,Z)
if(h||j==2)for(let y of [13,18])b(m*38-16,y,32,1,I)
}
d(0,10,j==2||h?6:12,I,8);d(-3,7,3,'#fffa',1.5)
}
c.restore()
b(-58,83,116,22,Y,3);text(name,0,99,15,I,107)
}
function room(a,t,u,on,light){
b(-900,-900,1800,1900,grad(0,340,'#353049','#805353',I))
for(let x=-700;x<1000;x+=19)b(x,-400,4,633,'#ffb9510c')
b(-900,210,1800,14,'#302333')
b(-900,221,1800,400,grad(221,221,'#c87641','#65353a','#211828'))
for(let i=0;i<62;i++)b(-500,227+i*i*.042,1500,1,'#ffac7222')
let l=c.createRadialGradient(7,115,2,7,115,231)
l.addColorStop(0,'#ffb43dba');l.addColorStop(1,'#ff942700')
b(-250,-140,510,510,l)
d(15,236,44,Z,10);d(13,232,36,Y,7);b(8,99,10,134,Y)
d(13,194,18,'#a84630',32)
p('-25 45H47L82 136H-65',grad(44,95,'#e49341','#ffdd80'))
d(9,136,73,W,8)
for(let i=-4;i<=4;i++)p((10+i*9)+' 46l'+(i*7)+' 89h4','#a346292f')
for(let i=-3;i<=3;i++){
c.save();c.translate(332,206);c.rotate(i*.39)
d(0,-54,14,i%2?'#294348':'#456650',54);b(0,-99,1,105,'#ffd56a55');c.restore()
}
p('300 190h66l-9 54h-48',R);b(296,189,72,11,'#ed8551')
c.save();c.translate(180,104);pet(a,u);c.restore()
d(185,373,161,'#180e20aa',27)
for(let i=0;i<13;i++){d(6+sin(i*.3)*17,251+i*8,12,I,7);d(8+sin(i*.3)*17,249+i*8,8,'#715354',3)}
b(25,249,310,138,I,23)
b(25,240,310,139,grad(240,140,'#edcf99','#886455'),21)
b(26,228,308,138,grad(228,139,'#fff5d4','#d5b894'),20)
b(34,237,292,120,'#b69371',15)
b(35,239,290,116,'#e6cda6',14)
for(let i=0;i<11;i++){
b(48,252+8*i,86,5,W,3);b(48,251+8*i,86,4,Z,2)
}
b(148,250,165,48,I,8)
b(155,256,94,36,'#624236',5)
for(let x of [177,226]){
d(x,274,17,I);d(x,274,10,W);d(x,274,7,Z)
for(let j=0;j<3;j++){
let q=j*2.094+(on?t*4:0)
d(x+5*cos(q),274+5*sin(q),2,W)
}
}
p('195 256h28l-29 36h-28','#fff2')
c.shadowColor='#ff3217';c.shadowBlur=light?13:0
d(265,275,5,light?'#ff4933':'#763636')
p('280 267l9 -8h5v30h-5v-23l-6 5',light||on?'#ff5438':'#693735');c.shadowBlur=0
for(let i=0;i<3;i++){
b(149+34*i,310,30,33,'#88614d',6);b(149+34*i,308,30,30,W,5)
if(i==1)b(194,319,8,8,Z)
else p((i?228:168)+' 318v10l'+(i?9:-9)+' -5',Z)
}
b(253,310,59,34,'#582635',8)
b(253,on?313:305,59,31,R,8)
p('277 '+(on?319:311)+'v18l15 -9',W)
}
function scene(ctx,t,w,h,o){
let {a,events,end,film}=o,still=!film&&calm.matches,playing=t>=(film?.55:-1)&&t<=end+.28,ev
for(let e of events)if(t>=e.t)ev=e
let u=ev?K((t-ev.t)/ev.d):1,m=still||u==1?0:sin(PI*u)**.7,z=min(w/360,h/492)
c=ctx;c.save();c.translate(w/2-180*z,h/2-246*z);c.scale(z,z)
room(a,still?0:max(t,0),m,playing,playing||t<end&&(still||round((film?t:now())*2)%2==0))
let lines=ev?ev.lines:playing?['tienes un mensaje nuevo.','de: '+a[4]]:['ponlo cerca de un perro.']
lines.forEach((s,i)=>text(s,180,448+(i-(lines.length-1)/2)*25,21))
c.restore()
}
let film=score(data,true),o=score(data),ac,src,job,run=false,preview=false,muted=false,t=-2,start,timer,id=0,busy,file,movie
window.DOG={seconds:12,draw:(c,t,w,h)=>scene(c,t,w,h,film),sound:r=>audio(film,r)}
function draw(){
clearTimeout(timer)
if(busy||G.reading()||document.hidden)return
if(run&&start!=null){
t=ac?.state=='running'&&src?ac.currentTime-src.at:now()-start
if(t>o.end+.55)return stop(true)
}
scene(C.getContext('2d'),t,C.width,C.height,o)
if(run||t==-2&&!calm.matches)timer=setTimeout(draw,run?calm.matches?90:33:500)
}
function size(){
if(D.open||busy)return
let z=min(2,devicePixelRatio,1680/max(innerWidth,innerHeight))
C.width=C.clientWidth*z;C.height=C.clientHeight*z;draw()
}
function hush(){
id++
if(job){job.onend=job.onerror=null;speechSynthesis.cancel();job=null}
G.close(ac);ac=src=null
}
function stop(end=false){
run=false;hush();t=end?o.end+1:-2
P.textContent=end?'otra vez':'empezar'
M.textContent=preview?'editar':end?'responder':'dejar uno'
H.textContent=end?'de '+o.a[4]:broken&&!preview?lost:'toca la luz roja'
draw()
}
function play(){
if(run)return stop()
let mine=++id
run=true;t=-1;start=null;P.textContent='parar';H.textContent='de '+o.a[4];draw()
let buf
if(!muted)try{
ac=new AudioContext();ac.resume().catch(()=>{})
let button=ac.createBufferSource()
button.buffer=audio({events:[{t:0,d:.09,k:9,r:.5}],end:.14},24000)
button.connect(ac.destination);button.start(0,0,.11)
ac.onstatechange=()=>{if(ac?.state=='interrupted')stop()}
let track=o
buf=track.buf
if(!buf)setTimeout(()=>{
if(mine==id&&start==null)try{buf=track.buf??=audio(track,24000)}catch{}
},40)
}catch{}
let until
function go(){
if(mine!=id||start!=null)return
if(ac&&!muted){
try{buf=o.buf??=audio(o,24000)}catch{}
until??=now()+.65
if(ac.state!='running'){
if(now()<until)return setTimeout(go,40)
hush();buf=null
}
}
start=now()
if(buf){
src=ac.createBufferSource();src.buffer=buf;src.connect(ac.destination);src.at=ac.currentTime;src.start()
}
draw()
}
if(ac&&!muted)try{
let s=speechSynthesis,v=s.getVoices().find(v=>v.localService&&v.lang.startsWith('es'))
if(v){
job=new SpeechSynthesisUtterance('tienes un mensaje nuevo. de: '+o.a[4])
job.voice=v;job.onend=job.onerror=go
s.speak(job)
setTimeout(()=>{if(id==mine&&start==null){s.cancel();go()}},5800)
return
}
}catch{}
setTimeout(go,1500)
}
P.onclick=C.onclick=play
U.onclick=()=>{
muted=!muted;G.loud(!muted);U.textContent=muted?'sin sonido':'con sonido'
if(run&&start!=null){
let u=max(0,t)
hush()
start=now()-u
if(!muted)try{
let a=ac=new AudioContext()
a.onstatechange=()=>{if(ac==a&&a.state=='interrupted')stop()}
a.resume().then(()=>{
if(ac!=a||!run||a.state!='running')return
let buf=o.buf??=audio(o,24000),v=now()-start
if(v>=o.end+.28)return
src=a.createBufferSource();src.buffer=buf
src.connect(a.destination);src.at=a.currentTime-v;src.start(0,v)
}).catch(()=>{})
}catch{}
}else if(run&&muted){hush();start=now();draw()}
}
$('#read').onclick=()=>{
if(run)stop()
G.bigger(o.a[4]+' — '+o.a[5]);$('#bigger').onclose=size
}
M.onclick=()=>{stop();D.showModal()}
G.fit(D)
D.onclose=size
$('#back').onclick=()=>{preview=false;film=score(data,true);o=score(data);D.close();stop()}
function fresh(){
info.textContent='';file=null;box.hidden=true;F.textContent='en video'
}
const roomLeft=()=>$('#room').textContent=letters(N.value).length+'/16 · '+letters(L.value).length+'/140'
D.addEventListener('input',roomLeft)
D.oninput=fresh
function pair(e,n){
e.oninput=e.oncompositionend=v=>{if(!v.isComposing){e.value=cut(e.value,n);fresh();roomLeft()}}
}
pair(N,16);pair(L,140)
let i=0
N.value='biscuit';L.value=ideas[0];S.checked=true;roomLeft()
$('#idea').onclick=()=>{L.value=ideas[++i%20];fresh();roomLeft()}
function draft(){
let a=[A.selectedIndex,B.selectedIndex,+S.checked,+E.checked,cut(N.value.trim(),16),cut(L.value.trim(),140)]
if(!a[4]||!a[5]){info.textContent=a[4]?'dejar un mensaje':'¿quién llama?';return}
return a
}
$('#try').onclick=()=>{
let a=draft()
if(!a)return
preview=true;film=score(a,true);o=score(a);D.close();play()
}
$('#send').onclick=()=>{
let a=draft()
if(!a)return
if(JSON.stringify(a).length>900)return info.textContent='un poco más corto, por favor'
let url=location.origin+'/es/dog/you/#'+G.write(a)
if(url.length>=1200)return info.textContent='un poco más corto, por favor'
G.send(url,{info,box})
}
const opt={width:1080,height:1350,fps:30,sound:true}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm(opt)).ok)movie=m.film}).catch(()=>{})
D.oncancel=e=>{e.preventDefault();if(!busy)$('#back').click()}
F.onclick=async()=>{
if(file){
let v={files:[file]}
try{if(navigator.canShare?.(v))return await navigator.share(v)}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
let a=draft()
if(!a)return
if(!movie)return info.textContent='prueba con el enlace'
busy=D.inert=true;film=score(a,true);F.textContent='0%'
try{
let r=await movie({...opt,seconds:12,sound:DOG.sound(48000),draw:(c,t)=>DOG.draw(c,t,1080,1350),onProgress:p=>F.textContent=round(p*100)+'%'})
file=new File([r.blob],'dog.mp4',{type:'video/mp4'})
F.textContent='enviar o guardar'
}catch{F.textContent='reintentar'}
finally{busy=D.inert=false;film=score(o.a,true)}
}
G.nap(()=>{if(run)stop();clearTimeout(timer)},size)
window.onresize=size;window.onhashchange=()=>location.reload()
try{window.speechSynthesis?.getVoices()}catch{}
setTimeout(()=>{if(!busy&&!document.hidden&&!muted)try{o.buf??=audio(o,24000)}catch{}},150)
size();stop()
document.fonts.load('500 21px Jost').then(draw,draw)
})()
