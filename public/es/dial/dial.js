/* An old radio on a windowsill at night. Somewhere between the weather for snails and the ham raffle there is a song for one person, and what somebody wanted to say. They turn the dial until they find it: pointcast.xyz/dial/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),T=$('#tune'),O=$('#on'),B=$('#band'),Y=$('select'),I=$('#status'),L=$('#link'),P=$('#play'),F=$('#film'),S=$('#say'),
{min,max,round,sin,cos,abs,atan2,tanh,exp,PI}=Math,tau=2*PI,
K=(x,n=1)=>max(0,min(n,x)),ease=x=>K(x)**2*(3-2*K(x)),calm=matchMedia('(prefers-reduced-motion:reduce)'),
freq=x=>((880+x)/10).toFixed(1),
lines=`tú te sabes las notas altas.
para el camino a casa después del turno de noche.
dice que siente lo de las cortinas.
todavía no nos acostamos, por si quieres llamar.
para ustedes dos, en la camioneta azul.
sí me dieron el trabajo. aquí lo oíste primero.
súbele hasta que se oiga en la casa de al lado.
dice tu papá que revises el aceite.
llegamos al mar.
para quien dejó encendida la luz de la entrada.
esta la bailábamos en la cocina.
el perro todavía espera tu autobús.
es aquella por la que perdimos el tren.
tu hermana quiere que le devuelvas su disco.
para dar la vuelta al lago por el camino largo.
dice que sí, que sí se acuerda.
para quienes van contando los kilómetros.
estoy afuera. sin prisa.
para quien está de guardia esta noche en enfermería, en el cuarto piso.
mañana a la misma hora, si me estás escuchando.`.split('\n'),
names=['baile lento','club de surf','canción de cuna','banda de metales','último tren','tango para dos','campanillas','de madrugada'],
shows=['el tiempo para caracoles|todo mojado hasta el mediodía.|ideal para salir.','la hora del tango|una vuelta más.|cuidado con las sillas.','la rifa del jamón|ganó el 41.|trae una bolsa.','flintwick 3 · loam 2|baja de la novena.|dos patos en el campo.','solo el mar|marea alta a las cuatro.','el concurso sin prisa|la respuesta de la semana pasada|era una pera.'],
cut=(s,n)=>GIFT.letters(s).slice(0,n).join('')
let data=['juniper','sam',lines[0],0,1017],broken=''
if(location.hash||location.pathname.includes('/you/'))try{
let a=GIFT.read()
if(!Array.isArray(a)||a.length!=5||a.some((v,i)=>i<3?typeof v!='string':!Number.isInteger(v)||v<(i==3?0:880)||v>(i==3?7:1080)))throw 0
data=a.map((v,i)=>i<3?cut(v,i==2?60:20):v)
}catch{broken="falta parte del enlace. igual hay regalo."}
let draft=data,goal=data[4]-880,dir=goal>=100?-1:1,
x=goal+dir*100,aim=x,time=0,found=false,hand,scale,cy,busy,file
function route(t){
let g=draft[4]-880,d=g>=100?-1:1,u=max(0,t-.2)/1.54,i=min(3,u|0),
a=[100,86+d,57+d,28+d,0]
return g+d*(a[i]+(a[i+1]-a[i])*ease((u-i)*2))
}
function mix(x,g){
let d=[],m=0
for(let i=0;i<7;i++){
let a=abs(x-(g+i*29)%201)
d.push(a)
if(a<d[m])m=i
}
let v=K(d[m]/14)
return {m,d:d[m],v,gains:[...d.map(a=>K(1-a/24)**1.63),.035+v,.038*sin(v*PI)],pitch:160+v*1510}
}
const R=16000,cache=[],songs=[
[.36,'4.79.7c..9742.0.'],
[.16,'00797740a9974207'],
[.45,'c.7.9.4.5.4.2.0.'],
[.21,'047c7-7795420-47'],
[.18,'0279027a579a9752'],
[.29,'3-727.87a-87532b'],
[.24,'c974e974c9757420'],
[.33,'7.a9.54-2.45.20-'],
[.31,'074-c975'],[.28,'7-78c.738.87532b'],[.2,'047-047-579-777-'],[.19,'44-747c-'],[.5,'--------'],[.63,'0-7-2---']]
function wave(j){
if(cache[j])return cache[j]
let [b,s]=songs[j]||[.25,'----------------'],n=round(b*s.length*R),
a=cache[j]=new AudioBuffer({sampleRate:R,length:n,numberOfChannels:1}),y=a.getChannelData(0),
seed=134+j,l=0,r=0
for(let i=0;i<n;i++){
let u=i/n,t=i/R,h=(seed=seed*16807%2147483647)/1073741824-1
l+=.24*(h-l);r+=.037*(l-r)
if(j==14)y[i]=(.44*(l-r)+.078*h)*(.72+.24*sin(26*t)+.22*cos(17*t))+.022*sin(tau*60*t)+(h>.997?.25:0)
if(j==12)y[i]=(l-r)*(.58+.34*sin(tau*u)+.18*sin(3*tau*u))
}
function hit(k,m,d,g,f){
let w=tau*261.626*2**(m/12)
for(let i=0;i<d*R;i++){
let x=i/R,z=x/d,p=x*w+.046*sin(32*x),v
if(f==0||f==2||f==6||f==8||f==13)v=sin(p)+.3*sin(2.007*p)+.22*sin(4.02*p)*exp(-11*x)
else if(f==3||f==11)v=tanh(1.8*sin(p)+.51*sin(2*p))+.26*sin(3*p)+.18*sin(4*p)+.11*sin(5*p)
else v=sin(p+(.48+.51*(f==1))*sin(2*p)*exp(-5*x))+.25*sin(2*p)
y[(round(k*b*R)+i)%n]+=g*K(x*(f==0||f==7?17:240))*K((1-z)*7)*exp(-(f==6?4:f==1?3:1.35)*z)*v
}
}
if(j!=12&&j!=14)for(let k=0;k<s.length;k++){
let m=parseInt(s[k],16)
if(m>=0)hit(k,m+(j==6||j==8?12:0),b*(s[k+1]=='.'?2:1),.29,j)
if(j==1&&m>=0)hit(k+1.5,m,b,.075,1)
if((j==0||j==7)&&k%4==1)hit(k,[0,0,0,-1][k>>2],b*2,.085,0)
if(k%4==0)hit(k,(j==5||j==9?[-12,-17,-16,-17]:[-12,-15,-19,-17])[k/4],b*2.8,.172,4)
if(k%4==2&&j!=2&&j!=13)hit(k,-5,b*.72,.114,1)
}
if(j>=12)for(let i=0;i<120;i++){y[i]*=i/120;y[n-i-1]*=i/120}
return a
}
const ids=a=>[a[3],8,9,10,11,12,13,14]
let ac,nodes=[],mute=true
function hush(){
GIFT.close(ac);ac=null;nodes=[];GIFT.loud(false)
}
let prev
function gain(){
if(!ac||D.open||!nodes.length||x==prev)return
prev=x
let a=mix(x,goal)
nodes.forEach(([g,s],i)=>{
g.gain.setTargetAtTime(a.gains[i],ac.currentTime,.035)
if(i==8)s.frequency.setTargetAtTime(a.pitch,ac.currentTime,.024)
})
}
function listen(pre=false){
try{
if(!ac){
prev=-1;ac=new AudioContext()
ac.onstatechange=()=>{if(ac?.state=='interrupted')off()}
nodes=(pre?[draft[3]]:[...ids(data),-1]).map(i=>{
let g=ac.createGain(),s=i<0?ac.createOscillator():ac.createBufferSource()
if(i>=0){s.buffer=wave(i);s.loop=true}
g.gain.value=pre?1:0;s.connect(g);g.connect(ac.destination);s.start()
return [g,s]
})
gain()
}
let a=ac
a.resume().catch(()=>{if(a===ac)off()})
setTimeout(()=>{if(a===ac&&a.state!='running')off()},900)
}catch{off()}
}
function sound(rate){
let b=new AudioBuffer({length:12*rate,sampleRate:rate,numberOfChannels:2}),l=b.getChannelData(0),r=b.getChannelData(1),s=ids(draft).map(i=>wave(i).getChannelData(0)),a,p=0
for(let i=0;i<l.length;i++){
let t=i/rate
if(i%32==0)a=mix(route(t),draft[4]-880)
p+=tau*a.pitch/rate
let v=sin(p)*a.gains[8]
let z=t*R,h=z%1
s.forEach((y,j)=>{
let k=(z|0)%y.length
v+=(y[k]*(1-h)+y[(k+1)%y.length]*h)*a.gains[j]
})
l[i]=v*min(1,t*40,(12-t)*3)
r[i]=.88*l[i]+.12*(l[i-round(rate*.008)]||0)
}
return b
}
let at=-5,station,c,room=document.createElement('canvas'),gold='#ffdf96',ink='#251927'
function box(f,x,y,w,h,r=0){
c.fillStyle=f
if(!r)return c.fillRect(x,y,w,h)
c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
}
function dot(f,x,y,r,h=r){
c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,0,0,tau);c.fill()
}
function grad(y,h,...a){
let g=c.createLinearGradient(0,y,0,y+h)
a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f))
return g
}
function words(s,x,y,n,f=gold,w=294){
c.font='400 '+n+'px Jost,sans-serif';c.fillStyle=f
c.direction=GIFT.way(s);c.textAlign='center';c.textBaseline='middle'
c.fillText(s,x,y,w)
}
function build(){
room.width=1600;room.height=1400
c=room.getContext('2d');c.setTransform(4/3,0,0,4/3,800,700)
box(grad(-460,500,'#10172c','#314575','#dd8880'),-600,-525,1200,850)
let seed=7,r=()=>(seed=seed*16807%2147483647)/2147483647
for(let i=0;i<270;i++)dot('#fff7d9a8',1200*r()-600,-510+r()*400,r()*1.45)
dot('#ffebbf',96,-251,28);dot('#263960',85,-259,26)
for(let x=-600;x<600;x+=42){
let y=-82-r()*143
box('#1b2743',x,y,42,450)
for(let j=0;j<24;j++)box(r()<.27?'#ffc57a':'#293556',x+4+j%3*13,y+9+16*(j/3|0),7,10)
}
for(let x of [-356,-150,173,360])box('#161c34',x,-525,18,700)
box(grad(98,137,'#ae6241','#553043','#15152b'),-600,98,1200,430)
dot('#120e20b0',0,164,238,28)
for(let x of [-154,115])box(ink,x,144,40,26,6)
box('#461f23',-186,-154,372,317,25)
box(grad(-163,319,'#ffbd76','#92472d','#6d322a','#b15d34','#703232'),-186,-163,372,318,25)
for(let i=0;i<700;i++)box('#50232227',r()*242-166,r()*306-157,10+r()*75,.7)
box('#391f27',-174,-150,348,292,19)
box(grad(-147,287,'#629995','#2a5759','#17383f'),-171,-147,342,286,17)
box('#c28451',-163,-140,326,175,11)
box(ink,-161,-138,322,171,10)
box('#ca945e',-156,45,201,83,12)
box('#31202a',-154,47,197,79,10)
for(let x=-148;x<40;x+=5)for(let y=52;y<124;y+=5)dot('#ab754c',x,y,1.65)
box(ink,-125,66,140,40,8)
}
build()
function draw(ctx,t,w,h,v){
let live=v!=null,a=live?data:draft,g=a[4]-880,u=live?v:route(t),m=mix(u,g),
hot=K(1-abs(g-u)/18),ok=live?found:t>=5.59,
s=min(w/400,h/(live?510:530))
c=ctx;c.save();c.setTransform(s,0,0,s,w/2,h*.49)
if(live){scale=s;cy=h*.49}
box('#14162c',-3000,-3000,6000,6000)
c.drawImage(room,-600,-525,1200,1050)
box(grad(-134,55,'#985633','#ffe8aa','#b57446'),-156,-134,312,55,6)
box('rgba(255,134,27,'+hot*.65+')',-156,-134,312,55,6)
box('#fff4',-151,-131,302,2)
for(let i=0;i<=100;i++){
let X=i*2.9-145
box(ink,X,-98,1,i%5?6:13)
if(i%10==0)words(''+(88+i/5),X,-115,12,ink)
}
let needle=1.45*u-145+(live&&calm.matches?0:sin(t*55)*hot*min(2,abs(u-g)))
box('#73182b',needle-1.5,-134,3,56)
c.shadowColor='#ff5524';c.shadowBlur=hot*13*s
dot('#ff4623',needle,-87,4)
c.shadowBlur=0
if(live&&!ok&&t>40){
c.shadowColor='#ffe45a';c.shadowBlur=15
dot('#fff496',1.45*g-145,-84,calm.matches?5:4+2*sin(9*t))
c.shadowBlur=0
}
box(grad(-76,102,'#201824','#352124','#1c1721'),-156,-76,312,103,6)
box('#ffecd00c',-153,-74,306,42,6)
let l=[]
if(ok){
l=[a[0]?'y esta va para '+a[0]:'y esta va para ti']
l.push(...GIFT.fold(a[2],27,3))
if(a[1])l.push('de '+a[1])
}else if(m.d<11&&m.m)l=shows[m.m-1].split('|')
else l=[hot>.38?'✦':'·   ·   ·']
let id=ok?7:m.d<11?m.m:0
if(live&&station!=id){station=id;at=t}
let f=live?calm.matches?1:K((t-at)/(ok?.68:.23)):ok?K((t-5.59)/.68):1
c.save();c.beginPath();c.rect(-153,-75,306*f,100);c.clip()
c.shadowColor='#ffac46';c.shadowBlur=3*s
l.forEach((z,i)=>words(z,0,-25+(i-(l.length-1)/2)*19,ok?17:18))
c.restore()
words(freq(u)+' FM',-55,86,23,gold,126)
c.translate(105,87)
dot('#122231',1,6,50)
dot(grad(-49,98,'#ffdf94','#885237'),0,0,49)
c.rotate(u*.19)
for(let i=0;i<48;i++){c.rotate(tau/48);box(ink,0,39,1,8)}
dot('#fbe6ba',0,0,40)
dot('#b98259',0,0,33);dot(grad(-31,62,'#fff2ca','#dbb07a'),0,0,31)
box('#953828',-2,-39,4,27,2)
c.restore()
}
window.DIAL={seconds:12,draw,sound}
let letter='',free=true,near=-9,raf,last=performance.now(),idle=0,spoken='',first=true
function paint(){
if(busy||D.open||document.hidden)return
draw(C.getContext('2d'),time,C.width,C.height,x)
let m=mix(x,goal),z=found?[data[0],data[2],data[1]&&'de '+data[1]].filter(Boolean).join('\n'):(m.d<11&&m.m?shows[m.m-1].replaceAll('|',' '):'entre estaciones')+(time>=40?' prueba en '+freq(goal):'')
if(T.value!=round(aim))T.value=round(aim)
let label=freq(x)+' FM. '+z
if(T.ariaValueText!=label)T.ariaValueText=label
if(found){call.hidden=false;letter=z}
if(z!=spoken){spoken=z;S.textContent=found?'tu estación':broken||'desliza la aguja o gira la perilla';$('#read').hidden=!letter}
gain()
}
function tick(){
cancelAnimationFrame(raf)
if(busy||D.open||document.hidden)return
let now=performance.now(),dt=min(.1,(now-last)/1000),old=x
last=now
if(!started)return
time+=dt
if(!hand&&time-idle>.22&&(free&&abs(aim-goal)<7||time>12&&time-near<.48&&abs(aim-goal)<13))aim=goal
x+=(aim-x)*(calm.matches?1:1-exp(-dt*11))
if(abs(x-aim)<.045)x=aim
let hit=x==goal&&!hand&&time-idle>.22
if(x!=old||hit!=found||time>=40&&!found&&time-dt<40||!calm.matches&&(time-at<.8||(time>=40&&!found||x!=goal&&abs(x-goal)<18)&&(time*18|0)!=((time-dt)*18|0))){
if(hit)free=false
found=hit;paint()
}
raf=requestAnimationFrame(tick)
}
function size(){
if(busy||D.open)return
let d=min(2,devicePixelRatio,Math.sqrt(27e5/innerWidth/innerHeight))
C.width=C.clientWidth*d;C.height=C.clientHeight*d;paint()
}
function off(){
hush();P.textContent='escuchar'
if(!mute){O.textContent='encender';first=mute=true}
}
let started=false
function begin(){if(!started){started=true;last=performance.now();tick()}}
function wake(){
begin()
if(first){first=mute=false;O.textContent='sin sonido'}
if(!mute)listen()
}
O.onclick=()=>{
first=false;mute=!mute;GIFT.loud(!mute)
O.textContent=mute?'con sonido':'sin sonido'
if(mute)hush();else wake()
}
function tune(n){
begin()
if(abs(n-goal)>=7)free=true
if(hand&&free&&(n-goal)*(aim-goal)<=0)near=time
if(!hand)near=-9
aim=K(n,200);idle=time
if(broken)broken=S.textContent=''
}
function pos(e){
let r=C.getBoundingClientRect(),s=C.width/r.width/scale
return [(e.clientX-r.left-r.width/2)*s,(e.clientY-r.top)*s-cy/scale]
}
C.onpointerdown=e=>{
if(hand||e.button||!e.isPrimary)return
let [u,v]=pos(e)
if(found&&v>=-77&&v<30)return
let knob=Math.hypot(u-105,v-87)<73
if(!knob&&(v< -178||v>20))return
C.setPointerCapture(e.pointerId)
hand={id:e.pointerId,knob,r:atan2(v-87,u-105)}
if(!knob)tune(100+u/1.45)
}
function move(e){
if(hand?.id!=e.pointerId)return
let [u,v]=pos(e)
if(!hand.knob)return tune(100+u/1.45)
let r=atan2(v-87,u-105),d=r-hand.r
hand.r=r
if(Math.hypot(u-105,v-87)>14)tune(aim+atan2(sin(d),cos(d))/.19)
}
C.onpointermove=e=>{for(let u of e.getCoalescedEvents?.()||[])move(u);move(e)}
C.onpointerup=C.onlostpointercapture=C.onpointercancel=e=>{
if(e.pointerId!=hand?.id)return
if(e.type=='pointerup'){move(e);wake()}
hand=null
}
C.onclick=e=>{
if(hand||busy||e.isPrimary===false&&e.pointerId>0)return
let y=pos(e)[1]
if(found&&y>=-77&&y<30)GIFT.bigger(spoken)
else wake()
}
$('#read').onclick=()=>GIFT.bigger(letter)
T.oninput=()=>{tune(+T.value);wake()}
window.onkeydown=e=>{
if(GIFT.reading()||hand||busy)return
let i=['ArrowLeft','ArrowDown','ArrowUp','ArrowRight'].indexOf(e.key)
if(i<0)return
e.preventDefault();wake();tune(round(aim)+(i<2?-1:1)*(e.shiftKey?1:5))
}
const fields=[...D.querySelectorAll('input,textarea')],call=$('#call')
let reply=!!location.hash&&!broken
call.hidden=reply
names.forEach(n=>Y.add(new Option(n)))
function sync(e){
let a=fields.slice(0,3).map((el,i)=>{
let s=cut(el.value,i==2?60:20)
if(!e?.isComposing&&el.value!=s)el.value=s
return s.trim()
})
draft=[...a,Y.selectedIndex,+B.value]
B.ariaValueText=$('output').textContent=freq(B.value-880)
file=null;F.textContent='en video';L.hidden=true;I.textContent=''
}
let line=0
call.onclick=()=>{
if(busy)return
hand=null;off()
if(!D.dataset.used){
fields[0].value=reply?data[1]:''
fields[1].value=reply?data[0]:''
fields[2].value=lines[0];Y.selectedIndex=data[3];B.value=data[4]
D.dataset.used=1
}
sync();D.showModal()
}
D.oninput=sync
$('#idea').onclick=()=>{fields[2].value=lines[++line%20];sync()}
P.onclick=()=>{
if(ac){hush();P.textContent='escuchar'}
else{P.textContent='parar';GIFT.loud(true);listen(true)}
}
Y.onchange=()=>{sync();if(ac){hush();P.click()}}
GIFT.fit(D)
$('#close').onclick=()=>D.close()
D.oncancel=e=>{if(busy)e.preventDefault()}
D.onclose=()=>{
draft=data;hush();P.textContent='escuchar';size();tick()
}
$('#send').onclick=()=>{
if(!draft[2])return fields[2].focus()
let s=GIFT.write(draft)
if(s.length>4096)return I.textContent='prueba con una línea más corta'
GIFT.send(location.origin+'/es/dial/you/#'+s,{info:I,box:L})
}
let film
const opt={width:1080,height:1350,fps:30,bitrate:4e6}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)film=m.film}).catch(()=>{})
F.onclick=async()=>{
if(file){
if(navigator.canShare?.({files:[file]})){
try{return await navigator.share({files:[file]})}catch(e){if(e.name=='AbortError')return}
}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!draft[2])return fields[2].focus()
if(!film)return I.textContent='prueba con el enlace'
busy=D.inert=true;hush();P.textContent='escuchar';F.textContent='0%'
try{
let r=await film({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=round(p*100)+'%'})
file=new File([r.blob],'dial.mp4',{type:'video/mp4'})
F.textContent='enviar o guardar'
}catch{F.textContent='reintentar'}
finally{busy=D.inert=false}
}
GIFT.nap(()=>{cancelAnimationFrame(raf);hand=null;off()},()=>{last=performance.now();size();tick()})
window.onresize=size;window.onhashchange=()=>location.reload()
size();tick()
document.fonts.load('400 18px Jost').then(paint)
for(let i=0;i<15;i++)setTimeout(()=>wave(i),60*i)
})()
