/* A squeeze of the hand, in the rhythm somebody pressed it. They put a finger where the finger was, and feel it come back. The prints are drawn and no fingerprint is ever read: pointcast.xyz/squeeze/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,C=$('canvas'),D=$('dialog'),H=$('#hint'),M=$('#sound'),A=$('#again'),P=$('#play'),N=$('#next'),B=$('#note'),F=$('#film'),info=$('#status'),box=$('#link')
const [S,W,Y]=$('form').elements,{min,max,sin,cos,exp,PI}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now(),calm=matchMedia('(prefers-reduced-motion:reduce)')
const prints=new Map
function print(seed,pink){
if(prints.has(seed))return prints.get(seed)(pink)
if(prints.size==2)prints.clear()
let key=seed
let c=document.createElement('canvas'),w=c.width=400,h=c.height=512,g=c.getContext('2d'),a=g.createImageData(w,h)
let r=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
let kind=seed%3,u=r()*30-15,v=r()*32-19,b=r()-.5,j=r()*6,f=1.5+r()*.21
let knots=Array.from({length:8},()=>[r()*135-68,r()*184-92,r()<.5?1:-1])
for(let i=0;i<w*h;i++){
let x=i%w*.5-100,y=(i/w|0)*.5-128
let l=sin(x*.08+y*.06+j),m=cos(y*.123-x*.031-j),n=r()
let X=x+1.8*l+1.3*m+.32*sin(x*.42+y*.2)+.36*n-u
let Z=y+3*sin(.059*x+j)+.46*cos(y*.32+x*.23)+.4*r()-v
let d=kind==2?-Z+26*cos(X*.031)+.28*X*b:
Math.sqrt((X-b*Z)**2+(kind?min(Z,0):Z*.83)**2)-.13*Z
let phase=d*f
for(let k of knots)phase+=k[2]*Math.atan2(y-k[1],x-k[0])
let edge=K((1-(x/80)**2-((y+6)/110)**2+.043*l+.049*m+.29*(n-.5))*2.1)
let slip=K((x+y*.28-10)/44),q=K(.85+.45*m*l+.4*cos(x*.18-y*.22))
let dark=sin(phase)+.2*sin(phase*2)+.54*(n-.5)
let p=edge*K(.68+l*.22-m*.16+.52*(r()-.5))*(.045+K(.43+dark*1.65)*(.5+.57*r()))
let k=i*4
a.data[k]=255;a.data[k+1]=pink?134:192;a.data[k+2]=pink?127:117
a.data[k+3]=255*p*(.27+.73*q)*(1-.5*slip)
}
let tint=p=>{
for(let i=1;i<a.data.length;i+=4){
a.data[i]=p?134:192;a.data[i+1]=p?127:117
}
g.putImageData(a,0,0)
g.globalCompositeOperation='lighter'
g.globalAlpha=.063;g.drawImage(c,3,1)
g.globalAlpha=.09;g.drawImage(c,6,2)
return c
}
prints.set(key,tint)
return tint(pink)
}
let one,two
const mist=document.createElement('canvas')
mist.width=mist.height=440
let g=mist.getContext('2d'),dust=g.createImageData(440,440),r=3
for(let i=0;i<440*440;i++){
let x=i%440-220,y=(i/440|0)-220,q=(r=r*16807%2147483647)/2147483647
let a=E(1.9-(x*x+y*y*.82)/19500+.14*sin(x*.05+y*.016)+.09*cos(y*.09))
dust.data.set([255,195,154,a*(q>.995?87:34*q*q)],4*i)
}
g.putImageData(dust,0,0)
function scene(c,w,h,heat,pulse,both,film){
let side=!film&&C.clientWidth<innerWidth*.8,s=min(w/365,h/(film?555:side?353:580))
c.save()
c.fillStyle='#100d10';c.fillRect(0,0,w,h)
c.translate(w/2,h*(side?.52:film?.42:.425));c.scale(s,s)
c.globalCompositeOperation='lighter'
function fog(x,y,r,col,p){
let g=c.createRadialGradient(x,y,0,x,y,r)
g.addColorStop(0,col);g.addColorStop(.44,col+'65');g.addColorStop(1,col+'00')
c.globalAlpha=K(p);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
c.globalAlpha=.18+.72*heat;c.drawImage(mist,-187,-187,374,374)
fog(0,4,side?170:328,'#a53918',.24+.19*heat)
fog(0,0,162+37*pulse,'#cf5422',.14+.24*heat+.38*pulse)
fog(4,11,95+44*pulse,'#ffb866',.12*heat+.28*pulse)
function ink(img,x,y,a,p){
c.save();c.translate(x,y);c.rotate(a)
c.globalAlpha=p;c.drawImage(img,-100,-128,200,256)
c.restore()
}
ink(one,-9,-3,-.24,(!film&&!receive&&!first?.32:.69)+.15*heat+.13*pulse-.25*both)
let drift=film||!calm.matches?1-both:0
if(both)ink(two,26+19*drift,12+8*drift,.28+.13*drift,both*(.59+.17*pulse))
c.restore()
}
let seed,taps,receive,shown,done,first,id,point,run,raf,until,after,level=0,ac,node,busy,file,movie,hum,loop,prev,contact,cooling=0
const sample=[0,270,540,820,1190,2560],pattern=()=>taps.length?taps:sample
function swell(t,a){
let v=0
for(let i=0;i<a.length;i+=2){
let u=t-a[i],d=(a[i+1]??12000)-a[i]
if(u>=0)v=max(v,E(u/110)*(.69+.31*exp(-u/370))*exp(-max(0,u-max(d,115))/275))
}
return v
}
function beat(r,ms,a){
let b=new AudioBuffer({length:Math.ceil(r*ms/1000),sampleRate:r,numberOfChannels:1}),x=b.getChannelData(0)
for(let j=0;j<a.length;j+=2){
let d=(a[j+1]-a[j])/1000,o=Math.round(a[j]*r/1000)
for(let i=0;i<(d+.42)*r&&o+i<x.length;i++){
let t=i/r,p=2*PI*(82*t-.38*exp(-25*t)+.024*sin(t*6))
let h=exp(-8*t)+.54*exp(-80*(t-.21)**2)+.14
x[o+i]=.7*Math.tanh(x[o+i]/.7+.62*(sin(p)+.55*sin(2*p+.2)+.36*sin(3*p)+.2*sin(5*p))*h*E(t/.043)*E((max(d,.13)+.4-t)/.4)*E((x.length-o-i)/(.08*r)))
}
}
return b
}
function quiet(){
if(node&&ac){
let [n,g]=node,t=ac.currentTime
g.gain.setTargetAtTime(0,t,.05);n.stop(t+.3)
}
node=null
}
function track(){
return loop??=beat(24000,taps.at(-1)+1400,taps.map(t=>t+240))
}
function voice(){
quiet()
if(!ac)return
ac.resume().catch(()=>{})
let n=ac.createBufferSource(),g=ac.createGain()
n.buffer=run?track():hum;n.loop=!!run
n.connect(g);g.connect(ac.destination);node=[n,g]
n.start(0,run?(now()-run)/1000%loop.duration:0)
}
function hush(){
node=null;G.close(ac);ac=null;G.loud(false);M.textContent='sin sonido'
}
M.onclick=()=>{
if(ac)return hush()
try{
G.loud(true);ac=new AudioContext()
ac.onstatechange=()=>{if(ac?.state=='interrupted')hush()}
let a=ac;a.resume().catch(()=>{if(a===ac)hush()})
if(receive)track()
hum??=beat(24000,12500,[0,12000])
M.textContent='con sonido'
if(run||id!=null&&taps.length%2)voice()
}catch{hush()}
}
function buzz(n=14){try{if(n||run)navigator.vibrate?.(n)}catch{}}
const count=()=>Math.ceil(taps.length/2)
function ui(){
A.hidden=P.hidden=receive||!taps.length
N.hidden=receive?!shown:!taps.length
A.disabled=P.disabled=N.disabled=id!=null
N.textContent=receive?'devolver el apretón':'terminar'
P.textContent=run?'parar':'empezar'
B.hidden=!receive||!shown||!B.textContent
let hint=receive?run?'':shown?B.textContent?'':'te toca.':'pon el dedo aquí.\ntoca una vez o mantén pulsado para repetir.':!first?'aprieta, suelta, repite.\no desliza el dedo hacia afuera y vuelve.':
run?'en marcha':count()+(count()==1?' apretón':' apretones')+(done?'':' · '+Math.ceil(max(0,12000-now()+first)/1000)+'s más')
if(H.textContent!==hint)H.textContent=hint
C.setAttribute('aria-label',receive?'mantén pulsado o usa la barra espaciadora para sentirlo. toca para sentirlo una sola vez.':done?'reproducir tus apretones':'mantén pulsado o usa la barra espaciadora para cada apretón. doce en doce segundos.')
}
function stop(){
level=run?swell((now()-run)%(taps.at(-1)+1400)-240,taps):swell(now()-first,taps)
if(run){
after=now();cooling=E((after-run)/350)
if(!done)first+=after-run
if(receive){
if(!shown)contact=run
shown=true
}
}
buzz(0);id=run=null;quiet();ui();draw()
}
function finish(){
if(taps.length%2){taps.push(12000);after=now();cooling=1}
done=true;stop()
}
function draw(){
cancelAnimationFrame(raf)
if(busy||document.hidden||D.open)return
let t=now(),age=t-first,gap=t-after,heat=0,pulse=0,both=shown?E((t-contact)/820):0
if(run!=null){
let span=taps.at(-1)+1400,u=t-run
if(id==null&&u>=span)return stop()
let z=u%span-240
for(let i=0;i<taps.length;i+=2)if(z>=taps[i]&&(prev<taps[i]||prev>z)&&z-taps[i]<100)buzz()
prev=z;heat=max(cooling*exp(-gap/1450),E(u/350));if(receive)both=max(both,E(u/820));pulse=swell(z,taps)
}else{
if(first&&!done){
if(age>=12000)return finish()
if(until!==Math.floor(age/1000)){until=Math.floor(age/1000);ui()}
}
let down=taps.length%2
heat=max(down?E(age/350):0,cooling*exp(-gap/1450))
pulse=max(!receive?swell(age,taps):0,level*exp(-gap/450))
}
scene(C.getContext('2d'),C.width,C.height,heat,pulse*(calm.matches?.55:1),both,false)
if(run!=null||first&&!done||gap<7200)raf=requestAnimationFrame(draw)
}
function size(){
if(busy||D.open)return
let d=min(devicePixelRatio,2,1800/max(innerWidth,innerHeight))
C.width=C.clientWidth*d;C.height=C.clientHeight*d;draw()
}
function listen(){
if(receive)done=true
run=now();prev=-500;voice();ui();draw()
}
function change(down,t=now()){
loop=null
first??=t
let u=max(taps.at(-1)||0,Math.round(t-first))
if(u>=12000)return finish()
if(down){
taps.push(u);voice();buzz()
}else{
taps.push(max(taps.at(-1)+1,u));quiet()
after=t;cooling=E(u/350);level=swell(u,taps)
if(taps.length===24)return finish()
}
ui();draw()
}
function hold(i,x,y){
if(id!=null||busy||G.reading())return
if(run!=null){stop();if(receive||done)return}
point=[x,y];id=i
if(receive||done)listen()
else change(true)
}
function lift(tap=false){
if(id==null)return
id=null
if(run!=null){if(!tap||now()-run>=taps.at(-1)+1400)stop();else ui()}
else if(taps.length%2)change(false)
else ui()
}
C.onpointerdown=e=>{
if(!e.isPrimary||e.button)return
e.preventDefault();C.focus({preventScroll:true});C.setPointerCapture(e.pointerId);hold(e.pointerId,e.clientX,e.clientY)
}
C.onpointermove=e=>{
if(e.pointerId!==id||run!=null)return
let a=e.getCoalescedEvents?.()||[]
for(let p of [...a,e]){
if(id!==e.pointerId)break
let d=Math.hypot(p.clientX-point[0],p.clientY-point[1])
if(taps.length%2?d>30:d<14)change(d<14,now()-min(250,max(0,e.timeStamp-p.timeStamp)))
}
}
C.onpointerup=C.onlostpointercapture=C.onpointercancel=e=>{if(id===e.pointerId)lift(e.type=='pointerup')}
C.oncontextmenu=e=>e.preventDefault()
window.onkeydown=e=>{
if(e.code!='Space'&&!(e.key=='Enter'&&e.target===C)||![C,document.body].includes(e.target))return
e.preventDefault()
if(!e.repeat)hold(e.code)
}
window.onkeyup=e=>{if(e.code===id)lift(true)}
C.onclick=e=>{
if(e.detail||id!=null)return
if(run!=null)return stop()
if(receive||done)return listen()
hold('tap');setTimeout(()=>{if(id=='tap')lift()},350)
}
P.onclick=()=>run!=null?stop():listen()
B.onclick=()=>G.bigger(B.textContent)
for(let s of "sin palabras|a pesar de la diferencia de horario.|extraño nuestros martes.|aquí estaré cuando salgas.|ya se fueron todos a casa y yo sigo aquí.|primera noche bajo tu nuevo techo.|porque sí. porque eres tú.|ojalá estuviéramos en la misma cocina.|te guardé tu lugar.|sé qué día es hoy.|para la sala de espera.|no tienes que contestar.|uno para el tren de vuelta.|qué gusto oír tu voz.|extraño no hacer nada contigo.|desde mi lado del sofá.".split('|'))S.add(new Option(s))
S.add(new Option('mis propias palabras'))
let draft=''
S.onchange=()=>{W.value=S.selectedIndex==16?draft:S.selectedIndex?S.value:'';fresh();if(S.selectedIndex==16)W.focus()}
function fresh(){
file=null;F.textContent='en video';info.textContent='';box.hidden=true
}
function cut(a){
return G.letters(a.value.slice(0,600)).slice(0,a===Y?24:60).join('')
}
$('form').oninput=e=>{
let a=e.target
if(a===W)S.selectedIndex=W.value?16:0
fresh()
if(a!==S&&!e.isComposing&&cut(a)!==a.value){
a.value=cut(a);info.textContent=a===Y?'máximo 24 letras.':'máximo 60 letras.'
}
if(a===W)draft=W.value
}
const words=()=>[cut(W).trim().replace(/\s+/g,' '),cut(Y).trim()]
$('form').onsubmit=e=>{
e.preventDefault()
let s=G.write([seed,taps,...words()])
if(s.length>4096){info.textContent='un poco más corto, por favor';return}
G.send(location.origin+'/es/squeeze/you/#'+s,{info,box})
}
G.fit(D)
$('#back').onclick=()=>D.close()
D.oncancel=e=>{if(busy)e.preventDefault()}
D.onclose=size
N.onclick=()=>{
if(receive)return init(null,seed^17437)
finish();D.showModal();S.focus()
}
A.onclick=()=>init(null,seed)
function init(a,n){
window.scrollTo(0,0)
quiet();buzz(0);fresh();D.close()
if(n!==seed||receive){
draft=''
$('form').reset();W.value=Y.value=''
one=print(n);two=print(n^17437,true)
}
seed=n;receive=!!a;taps=a?a[1]:[]
if(a){W.value=a[2];Y.value=a[3]}
B.textContent=words().filter(Boolean).join('\n')
loop=null;cooling=0
id=first=run=until=null;after=-1e5;level=0;shown=done=false
ui();size()
}
function load(){
if(busy)return
let a
if(location.hash||location.pathname.includes('/you')){
try{
a=G.read()
let [n,b,w,y]=a
if(!Array.isArray(a)||a.length!=4||!Number.isInteger(n)||n<0||n>2147483647||
!Array.isArray(b)||b.length<2||b.length>24||b.length%2||b[0]!==0||
b.some((t,i)=>!Number.isInteger(t)||t>12000||i&&t<b[i-1]+i%2)||
[w,y].some((x,i)=>typeof x!='string'||x.length>600||G.letters(x).length>(i?24:60)))throw 0
}catch{
init([6789,sample,'',''],6789)
H.textContent="falta parte del enlace. igual hay regalo.\npon el dedo aquí."
return
}
}
init(a,a?a[0]:Math.floor(Math.random()*2**31))
}
function score(){
let a=pattern().slice()
if(a.length%2)a.push(12000)
let end=a.at(-1),lead=min(1300,(12000-end)/2),b=a.map(x=>x+lead)
return end<=4400?b.concat(a.map(x=>x+6600)):b
}
const gift=window.SQUEEZE={
seconds:12,
sound:r=>beat(r,12000,score()),
draw(c,t,w,h){
let a=score(),u=t*1000,p=swell(u,a),arrive=E((t-(pattern().at(-1)>4400?1:5.15))/1.2)
scene(c,w,h,E(t)*E((12-t)/2)*(.42+.58*arrive),p,arrive,true)
c.save();c.translate(w/2,h*.78)
let z=min(w/360,h/490)
c.scale(z,z);c.textAlign='center';c.fillStyle='#ffe8d4';c.globalAlpha=E((t-5.6)/1.8)
c.font='400 17px Jost,Futura,system-ui'
let [s,n]=words(),lines=[],l=''
for(let x of s.split(/(\s+)/).flatMap(v=>c.measureText(v).width>289?G.letters(v):v)){
if(l&&c.measureText(l+x).width>300){lines.push(l);l=''}
l+=x
}
if(l)lines.push(l)
if(n)lines.push(n)
lines.forEach((v,i)=>{c.direction=G.way(v);c.fillText(v.trim(),0,(i-(lines.length-1)/2)*22,308)})
c.restore()
}
}
const opts={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opts,sound:true})).ok?m:false).catch(()=>movie=false)
F.onclick=async()=>{
if(file){
try{if(navigator.canShare?.({files:[file]}))return await navigator.share({files:[file]})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.download=file.name;a.href=URL.createObjectURL(file);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!movie){info.textContent=movie===false?'aquí no hay video. el enlace funciona.':'espera un momento y prueba otra vez';return}
let hash=location.hash
fresh();busy=$('form').inert=true;F.textContent='0%'
try{
let r=await movie.film({...opts,seconds:12,sound:gift.sound(48000),draw:(c,t)=>gift.draw(c,t,1080,1350),onProgress:p=>F.textContent=Math.round(100*p)+'%'})
file=new File([r.blob],'squeeze.mp4',{type:'video/mp4'});F.textContent='enviar el video'
}catch{fresh();info.textContent='prueba con el enlace.'}
finally{$('form').inert=busy=false;if(hash!=location.hash)load()}
}
window.onblur=()=>{if(id!=null)lift()}
G.nap(()=>{lift();if(run!=null)stop();hush();cancelAnimationFrame(raf)},gap=>{if(first&&!done)first+=gap*1000;size()})
window.onhashchange=load
window.onresize=size
load()
document.fonts.load('400 17px Jost').then(size,size)
})()
