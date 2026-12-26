/* Two curtains, and behind them a street in the morning with a few words written on the glass. A drawn note travels as its points, never as a picture: pointcast.xyz/goodmorning/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),el=$('canvas'),D=$('dialog'),tip=$('p'),reply=$('#reply'),film=$('#film'),ear=$('#ear'),info=$('#status'),box=$('#link'),
{min,max,sin,cos,PI,abs,round,exp}=Math,T=PI*2,
K=x=>min(1,max(x,0)),E=x=>K(x)**2*(3-2*K(x)),
now=()=>performance.now()/1e3,
lines=`buenos días, jo
hoy es el día
ya puse el café
no te levantes, es domingo
te guardé la esquina del pan tostado
tu taza es la que está caliente
el perro quiere hablar contigo
te quedan otros cinco minutos
la tetera se te adelantó
lluvia. de la buena.
buenos días desde la otra almohada
ojalá esta fuera tu cocina
el crucigrama nos necesita a ti y a mí
tu lado de la cama sigue caliente
hice para dos
te manda saludos el pájaro ruidoso
nos vemos abajo en diez
buenos días desde ayer
ojalá te toque ventana en el tren
queda un poco más de mermelada`.split('\n')
let M=lines[0],N='jo',A=[35,24,0],W=0,P='',c,bg,seed,
R=()=> (seed=seed*16807%2147483647)/2147483647,
date=new Date,hour=date.getHours(),season=Math.floor((date.getMonth()+1)%12/3),
ink='#312d3d',cream='#fff1c8'
function rect(f,...a){c.fillStyle=f;c.fillRect(...a)}
function oval(f,x,y,r,h=r,a=0){
c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,a,0,T);c.fill()
}
function path(f,p,l){
let a=new Path2D('M'+p)
if(l){c.lineWidth=l;c.strokeStyle=f;c.stroke(a)}
else{c.fillStyle=f;c.fill(a)}
}
function grad(x,y,w,h,...a){
let g=c.createLinearGradient(x,y,w,h)
a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v))
return g
}
function room(){
bg??=document.createElement('canvas');bg.width=2400;bg.height=1280
c=bg.getContext('2d');c.setTransform(2,0,0,2,800,0)
seed=57
for(let a of N)seed=(seed*31+a.codePointAt(0))%2147483647||1
rect(grad(0,0,0,535,'#263948','#925855'),-400,0,1200,640)
for(let i=-400;i<800;i+=16)rect('#fc996810',i,0,7,510)
rect(cream,32,78,336,332)
c.save();c.beginPath();c.rect(42,88,316,312);c.clip()
let dusk=hour<6||hour>=19
rect(grad(0,88,0,365,dusk?['#475779','#75648a','#826087','#4a5382'][season]:W?'#90b4c3':'#68bae0',dusk?'#f6ac98':hour<10?'#ffddb1':'#ffefc8','#ed9466'),42,88,316,312)
let sun=R()
if(!W){
let x=100+190*sun,y=dusk?210:130+abs(hour-12)*10
for(let r=66;r>12;r-=6)oval('#fffcda25',x,y,r)
oval(cream,x,y,17)
}
for(let i=0;i<2;i++)for(let x=15;x<360;){
let w=40+R()*50,y=295+45*i-R()*65
rect(i?['#b65f48','#84546a','#c6855f'][~~(R()*3)]:'#998794',x,y,w,190)
rect('#564453',x+8,y-22,7,26)
path(W==3?'white':'#524657',x-3+' '+y+'l'+w/2+' -30 '+w/2+' 30z')
for(let j=9;j<w-8;j+=17)for(let k=y+9;k<400;k+=24){
rect(R()<.33?cream:ink,x+j,k,9,14)
rect('#ffdfbd',x+j-1,k+14,11,2)
}
x+=w+2
}
path('#493640','308 420Q302 320 326 237M310 349Q299 304 247 272M312 312L359 250',6)
for(let i=0;i<18;i++){
let x=248+i*6
path('#5b4140','309 333Q'+x+' 289 '+x+' '+(245+19*sin(i*4)),1)
}
for(let i=0;i<270;i++){
let x=304+R()*115-58,y=251+R()*81
oval([W==3?'white':'#997264','#6d9868','#377566','#c96435'][season],x,y,season?5+R()*13:1)
}
rect(W==1?'#fffbebaf':'#fff4da54',42,88,316,312)
for(let i=0;i<2400;i++)oval('#ffffef55',42+316*R(),88+312*R(),R()**6*2)
c.restore()
rect('#814437',20,403,360,14)
rect(cream,18,398,364,8)
A.forEach((a,i)=>{
if(a<0)return
c.save();c.translate(116+84*i,396)
oval('#56314566',7,2,30,4)
if(a==35){
oval('#bf4b35',18,-18,13);oval('#fad397',18,-18,8)
path(grad(-20,0,18,0,'#973542','#ff8b54','#d44b34'),'-20 -32H20L15 0H-15Z')
oval(cream,0,-32,20,5);oval('#693f31',0,-31,17,3)
}else if(a==24){
for(let j of [0,-12]){
rect(j?ink:'#629387',-27,j-10,54,12);rect(cream,-20,j-8,46,7)
}
}else if(!a){
oval('#9c5631',0,-2,29,17);oval('#ffd097',0,-7,21,17)
oval(ink,0,-18,13,9);oval(cream,-4,-21,4,2)
for(let i of [-1,1]){
oval(ink,i*6,-15,3,2)
oval('#cd874d',i*26,1,7,6)
}
}else{
c.translate(-20,-40);c.scale(1.7,1.7)
let [,,a1,a2]=PICTURES[a]
c.lineJoin='round';c.strokeStyle='#713c32';c.lineWidth=3;c.stroke(a2)
c.fillStyle=cream;c.fill(a2);c.fillStyle='#ec7546';c.fill(a1);c.lineWidth=1;c.stroke(a2)
}
c.restore()
})
rect('#a46149',-400,500,1200,140)
for(let i=-400;i<800;i+=70)path('#683f3c',i+' 500l'+(i-200)/2+' 140',2)
let quilt=new Path2D('M-400 465Q-20 422 185 537Q262 572 350 640H-400Z')
c.save();c.clip(quilt)
rect('#ecae80',-400,420,800,220)
for(let i=-390;i<230;i+=21)path('#ad5d55',i+' 434q80 42 122 236',8)
c.restore()
oval('#55334066',30,506,112,36,.16)
path(grad(0,438,0,535,cream,'#d99b77'),'-70 427Q64 406 143 505L102 534Q13 483 -70 508Q-98 465 -70 427Z')
path('#fff9ce','-60 501Q26 480 101 526L136 504',2)
for(let i=0;i<6e4;i++)rect('#fff3d716',R()*1200-400,R()*640,1,1)
}

function cloth(p,v){
let n=8,L=207-149*p,w=L/n
for(let i=0;i<n;i++){
let k=i/n,x=k*L-10,b=x+k*v*.56+9*sin(i*2)+k*8,h=454+8*sin(2*i)-abs(v)*.3,m=x+k*v+6*sin(i)
oval('#d09654',x+w/2,68,6,12);oval(ink,x+w/2,68,4,9)
let shape=new Path2D('M'+x+' 75h'+(w+4)+'Q'+(m+w+2)+' 290 '+(b+w+7)+' '+h+'q-10 10 '+(-w-18)+' -1Z')
c.save();c.clip(shape)
rect(grad(x,78,b+w+7,78-(b-x)*w/360,'#1a3044','#366365','#51837d','#315567','#132338'),x-80,74,180,410)
rect(grad(0,75,0,460,'#061838aa','#ffc27625','#10203d66'),x-80,74,180,410)
for(let j=0;j<11;j++){
let y=104+31*j+8*(i%2),a=x+w*.5+(b-x)*j/11
oval('#ffdda938',a,y,2,5,.65);oval('#ffdda938',a-4,y+2,1.5,4,-.7)
}
for(let a of [9,15])path('#ffc57999',b-12+' '+(h-a)+'q21 8 '+(w+20)+' 0',1.6)
if(i==7)path('#ffe499',(x+w+3)+' 75Q'+(m+w+1)+' 290 '+(b+w+6)+' '+h,4)
c.restore()
}
}
let sx,sy,pen=false
function draw(ctx,t,w,h,l,r,v=0,u=0,still=0){
let live=l!=null
if(!live){
l=E((t-.55)/3);r=E((t-1.2)/2.8)
v=24*sin(7*t)*l*(1-l);u=-v;still=t-4
}
let a=min(w/390,h/525),b=h/640,f=(l+r)/2
c=ctx;c.save();c.setTransform(a,0,0,b,w/2-200*a,0)
if(live){sx=a;sy=b}
c.lineCap='round'
rect(ink,-5000,0,1e4,640)
c.drawImage(bg,-400,0,1200,640)
c.save();c.beginPath();c.rect(42,88,316,311);c.clip()
if(W>1)for(let i=0;i<(W==4?37:100);i++){
let x=42+(i*137.23+(W==4?83:18)*t)%316,y=88+(i*i*5.37+(W==2?290:32)*t)%264
if(W==2)path('#f9ffffaa',x+' '+y+'l-3 18',1)
else oval(W==3?'white':'#be682f',x+9*sin(t+i),y,2,W==3?2:6,t+i)
}
if(still>1&&f>.8&&(!live||!pen)){
let k=live&&calm.matches?0:1-E((still-1)/1.2)
c.save();c.translate(245-210*k,377-165*k);c.scale(.78,1);c.rotate(.12*sin(min(t,10)*4))
path(ink,'-3 8v14M4 8v14',2)
oval(ink,0,0,21,14,-.15);oval('#e78b53',6,3,13,10)
oval(ink,12,-10,10);oval(cream,15,-13,2)
path('#e6a04d','21 -12l11 4h-12')
oval('#505160',-11,0,23,7,.4+k*sin(26*t))
c.restore()
}
rect('#fffbde44',52,90,7,300)
c.restore()
rect('rgba(10,15,43,'+(.77-.63*f)+')',-400,0,1200,640)
if(f){
c.save()
c.globalAlpha=f*(W?.16:.36)
path('#ffdd87',(200-155*l)+' 403H'+(200+155*r)+'L'+(550+140*r)+' 640H'+(505-240*l)+'Z')
path('#fff3ae',(200-155*l)+' 498l-128 142h244l-56 -142Z')
c.restore()
}
rect('#a4794c',-10,60,420,6);rect(cream,0,60,400,1)
cloth(l,v);c.save();c.translate(400,0);c.scale(-1,1);cloth(r,u);c.restore()
if(f<.12){
c.globalAlpha=1-f/.12
rect(grad(0,445,0,481,'#ffc77900','#ffd89755','#ffdb8800'),40,445,320,36)
c.globalAlpha=1
}
if(f>.55){
c.globalAlpha=E((f-.55)/.42)
c.beginPath();c.rect(205-155*l,94,155*(l+r)-10,269);c.clip()
c.translate(70,129)
if(live&&pen)rect('#fff9df72',0,0,260,146)
c.fillStyle=c.strokeStyle='#254351';c.lineWidth=5;c.lineJoin='round'
c.shadowColor='white';c.shadowOffsetY=2
if(P){
c.beginPath()
for(let i=0;i<P.length;i+=2){
let x=P.charCodeAt(i),y=P.charCodeAt(i+1)
if(x==255)continue
if(P.charCodeAt(i-2)==255)c.moveTo(x-.1,y)
c.lineTo(x,y)
}
c.stroke()
}else if(!pen){
c.translate(130,71);c.scale(1,min(1,min(w/390,h/525)/b));c.rotate(-.055)
c.textAlign='center';c.textBaseline='middle';c.direction=GIFT.way(M)
c.font='500 30px Jost,"Bradley Hand",sans-serif'
let s=GIFT.fold(M,17)
s.forEach((l,i)=>{
c.save();c.translate(0,(i-(s.length-1)/2)*32)
c.transform(1,0,-.09,1,0,0)
c.fillText(l,0,0,241);c.restore()
})
for(let i of [-72,41,76]){
let y=K(still/6)*(46+i/5)
path('#ecfff984',i+' 6v'+y,2)
oval('#39546166',i,6+y,1.6,4)
}
}
}
c.restore()
}

function sound(rate=44100){
let b=new AudioBuffer({sampleRate:rate,length:11*rate,numberOfChannels:2}),s=5,n=0,l=b.getChannelData(0),r=b.getChannelData(1)
for(let i=0;i<b.length;i++){
let t=i/rate,x=t-.6,k=x%.26,y=t-5.8,j=y%.26
n+=.07*((s=s*16807%2147483647)/1073741824-1-n)
let rings=x>0&&x<3.38?K(k*200)*exp(-32*k)*.098*(sin(k*10840)+.68*sin(k*14900)):0,
song=y>0&&y<.78?.055*sin(PI*j/.26)*sin(12000*j+32*sin(28*j)+y*400):0,
v=n*(.09+.33*K(x*3)*K(4-t)+.07*sin(t*2))+.009*sin(489*t+15*sin(t))
let a=2*K(t*4)*K(11-t)
l[i]=(v+rings+song*.58)*a;r[i]=(v+rings*.75+song)*a
}
return b
}
window.GOODMORNING={seconds:11,draw,sound}
let ac,B,mute=false,src=[],last=-1
setTimeout(()=>B=sound(24000),40)
function hush(){
for(let s of src)s.stop()
src=[];ear.textContent='con sonido'
}
function hear(len=10){
if(mute||!B||!window.AudioContext)return
if(!ac){
ac=new AudioContext()
ac.onstatechange=()=>{if(ac.state!='running')hush()}
}
ac.resume().catch(()=>{})
let s=ac.createBufferSource();src.push(s);s.buffer=B
let g=ac.createGain(),a=ac.currentTime,f=g.gain
s.connect(g);g.connect(ac.destination)
f.setValueAtTime(0,a);f.linearRampToValueAtTime(1,a+.005)
f.setValueAtTime(1,a+len-.05);f.linearRampToValueAtTime(0,a+len)
s.onended=()=>{
src=src.filter(v=>v!=s)
if(!src.length)ear.textContent='con sonido'
}
s.start(0,.6,len);ear.textContent='en silencio'
}
ear.onclick=()=>{
mute=ear.textContent=='en silencio';GIFT.loud(!mute)
if(mute){hush();ear.textContent='con sonido'}else hear()
}
const calm=matchMedia('(prefers-reduced-motion:reduce)'),make=$('#make'),
L=[0,0],V=[0,0],H=[],target=[0,0]
let t=0,then=now(),idle=0,raf,busy,d,stroke,file
function paint(){
if(!busy)draw(el.getContext('2d'),calm.matches?0:t,el.width,el.height,...L,...V,idle)
}
function size(){
if(busy)return
let y=max(0,...[ear,$('#home')].map(b=>b.getBoundingClientRect().bottom))
let gap=max(0,(y-innerHeight*.18)/.82)
el.style.top=gap+'px';el.style.height='calc(100% - '+gap+'px)'
$('footer').style.maxHeight=(innerHeight-gap)*.49+'px'
d=min(devicePixelRatio,2)
el.width=el.clientWidth*d;el.height=el.clientHeight*d;paint()
}
function tick(){
cancelAnimationFrame(raf)
if(busy||document.hidden||D.open||pen)return
let dt=min(.1,now()-then),moving=false
if(dt>.03){
then=now();t+=dt
for(let i of [0,1]){
let q=target[i]-L[i]
L[i]+=q*(H[i]||calm.matches?1:1-exp(-dt*7))
V[i]=calm.matches?0:V[i]*.74-q*12
if(abs(q)+abs(V[i])>.01)moving=true
else{L[i]=target[i];V[i]=0}
}
if(!H.some(Boolean)&&L[0]+L[1]>1.98)idle+=dt
if(idle&&reply.hidden){
reply.hidden=false;tip.textContent=P?'una nota en el vidrio':M;tip.className='read'
el.setAttribute('aria-label','lee la nota del vidrio')
}
paint()
}
if(moving||target.every(Boolean)&&!H.some(Boolean)&&(idle<2.3||!calm.matches&&(idle<6||W>1))||dt<=.03)raf=requestAnimationFrame(tick)
}
function open(){
if(idle&&!P)return GIFT.bigger(M)
target.fill(1);hush();hear();tick()
}
el.onpointerdown=e=>{
if(e.button||busy)return
let i=+(e.clientX>innerWidth/2)
if(pen){
if(stroke==null){
if(abs(e.clientX*d-el.width/2)>130*sx||abs((e.clientY-el.getBoundingClientRect().top)*d/sy-202)>73||P.length>=1318)return
stroke=e.pointerId;P+='ÿÿ';add(e);paint()}
}else{
if(H[i])return
H[i]={id:e.pointerId,x:e.clientX,p:L[i]}
}
el.setPointerCapture(e.pointerId)
}
function add(e){
let x=round((e.clientX*d-el.width/2)/sx+130),y=round((e.clientY-el.getBoundingClientRect().top)*d/sy-129)
x=min(254,max(0,x));y=min(146,max(0,y))
let n=P.length
if(n>=1320){tip.textContent='vidrio lleno. termina o borra.';return}
if(P.charCodeAt(n-2)==255||abs(P.charCodeAt(n-2)-x)+abs(P.charCodeAt(n-1)-y)>2)P+=String.fromCharCode(min(254,max(0,x)),min(146,max(0,y)))
}
el.onpointermove=e=>{
if(pen){
if(stroke==e.pointerId){
for(let p of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e])add(p)
paint()
}
return
}
let i=H.findIndex(h=>h?.id==e.pointerId)
if(i<0)return
let a=H[i],q=(e.clientX-a.x)*d/sx/154*(i?1:-1)
if(abs(e.clientX-a.x)<6&&!a.drag)return
a.drag=true;idle=0
target[i]=K(a.p+q)
if(ac?.state=='running'&&t-last>.2){hear(.25);last=t}
tick()
}
el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{
if(stroke==e.pointerId){
if(e.type=='pointerup'){add(e);paint()}
stroke=null;return
}
let i=H.findIndex(h=>h?.id==e.pointerId)
if(i<0)return
let a=H[i];H[i]=null
if(e.type=='pointerup'){
if(a.p==1&&!a.drag&&abs(e.clientX-a.x)<6&&!P&&!H.some(Boolean))return GIFT.bigger(M)
target[i]=a.p==1&&target[i]<.8?0:1
if(!H[1-i]){
target[1-i]=target[i]
if(!target[i]){el.setAttribute('aria-label','abre las cortinas');reply.hidden=true;tip.className='';tip.textContent='abre las cortinas'}
hush();hear(target[i]?10:.55)
}
}else target[i]=round(a.p)
tick()
}
el.onclick=e=>{if(!e.detail&&!pen)open()}
el.onkeydown=e=>{if(!e.repeat&&!pen&&[' ','Enter','ArrowRight'].includes(e.key)){e.preventDefault();open()}}

const [note,name]=$('form').querySelectorAll('input'),sky=$('select'),pins=[]
function options(s,a){a.forEach(x=>s.add(new Option(x)))}
options(sky,['sol','niebla','lluvia','nieve','viento'])
for(let i=0;i<3;i++){
let s=document.createElement('select')
s.setAttribute('aria-label','repisa '+(i+1))
options(s,['nada',...PICTURES.map((a,i)=>i==35?'taza':a[0])])
$('form div').append(s);pins.push(s)
}
const cut=(s,n)=>GIFT.letters(s).slice(0,n).join('')
let i=0
function fresh(){
file=null;film.textContent='en video';info.textContent='';box.hidden=true
}
function sync(e){
if(e?.isComposing)return
fresh()
M=note.value=cut(note.value,40);N=name.value=cut(name.value,20)
W=sky.selectedIndex;A=pins.map(s=>s.selectedIndex-1)
if(e?.target!=note)dirty=true
}
let dirty=false
function ready(){
let d=new Date,h=d.getHours(),s=Math.floor((d.getMonth()+1)%12/3)
if(!dirty&&h==hour&&s==season)return false
hour=h;season=s;room();dirty=false
return true
}
note.oninput=e=>{P='';sync(e)}
name.oninput=sky.onchange=sync
pins.forEach(s=>s.onchange=sync)
$('#next').onclick=()=>{note.value=lines[++i%20];note.oninput()}
GIFT.fit(D)
function edit(){
pen=false;hush();H.length=0;target.fill(1);L.fill(1);V.fill(0)
note.placeholder=P?'deja tu dibujo o escribe aquí':'en el vidrio'
note.value=M;name.value=N;sky.selectedIndex=W
pins.forEach((s,i)=>s.selectedIndex=A[i]+1)
reply.textContent='contestar';make.textContent='envía una mañana'
tip.className='read';tip.textContent=M
paint();D.showModal()
}
make.onclick=edit
$('#close').onclick=()=>{if(!busy)D.close()}
D.oncancel=e=>{if(busy)e.preventDefault()}
D.onclose=()=>{ready();paint();if(!pen)tip.textContent=M;tick()}
reply.onclick=()=>pen?$('#pen').click():edit()
$('#pen').onclick=()=>{
let keep=!pen&&P
if(!pen){D.close();pen=true;hush();H.length=0;L.fill(1);reply.hidden=false;reply.textContent='borrar';make.textContent='listo';tip.className='';tip.textContent='escribe en el vidrio'}
if(!keep)P=M=''
stroke=null;fresh();paint()
}
for(let b of D.querySelectorAll('button'))b.type='button'
$('form').onsubmit=e=>e.preventDefault()
function empty(){
if(!P&&!M.trim())return info.textContent='primero una línea o un dibujo'
}
$('#send').onclick=()=>{
if(empty())return
let s=GIFT.write([M,N,W,A,btoa(P)])
if(s.length>=4096){info.textContent='un poco más corto, por favor';return}
GIFT.send(location.origin+'/es/goodmorning/you/#'+s,{info,box})
}
const opt={width:1080,height:1350,fps:30}
let rec
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)rec=m.film}).catch(()=>{})
film.onclick=async()=>{
if(empty()||busy)return
if(file){
let a=document.createElement('a'),data={files:[file]}
if(navigator.canShare?.(data))return navigator.share(data).catch(()=>{})
a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
return
}
if(!rec)return info.textContent='no hay video. prueba con el enlace.'
ready();busy=D.inert=true;film.textContent='0%'
try{
let r=await rec({...opt,seconds:11,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>film.textContent=round(100*p)+'%'})
file=new File([r.blob],'morning.mp4',{type:'video/mp4'})
film.textContent='enviar o guardar'
}catch{film.textContent='reintentar'}
finally{busy=D.inert=false;size()}
}
tip.textContent='abre las cortinas'
if(location.hash||location.pathname.includes('/you/'))try{
let v=GIFT.read()
if(!Array.isArray(v)||v.length!=5)throw 0
let [m,n,w,a,p]=v,q=atob(p)
if(typeof m!='string'||typeof n!='string'||!Number.isInteger(w)||w<0||w>4||!Array.isArray(a)||a.length!=3||a.some(i=>!Number.isInteger(i)||i< -1||i>=PICTURES.length)||typeof p!='string'||q.length>1320||q.length%2)throw 0
if(!q&&!m.trim()||q&&m||q&&(!q.startsWith('ÿÿ')||!/^(?:ÿÿ(?:[\x00-þ][\x00-\x92])+)+$/.test(q)))throw 0
M=cut(m,40);N=cut(n,20);A=a;W=w;P=q
}catch{tip.textContent="falta parte del enlace. igual hay regalo."}
window.onhashchange=()=>location.reload()
let bounds=new ResizeObserver(size)
bounds.observe(ear);bounds.observe($('#home'))
window.onresize=size
GIFT.nap(()=>{cancelAnimationFrame(raf);H.length=0;stroke=null;hush();target.fill(round((L[0]+L[1])/2))},()=>{then=now();if(!busy&&!D.open)ready();size();tick()})
function daylight(){
if(!document.hidden&&!busy&&!D.open&&ready())paint()
setTimeout(daylight,60000-Date.now()%60000)
}
daylight()
document.fonts.load('500 31px Jost').then(paint)
room();size()
})()
