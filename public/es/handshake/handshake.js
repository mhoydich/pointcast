/* A secret handshake made up by two people who are not in the same room: high slap, fist bump, elbow, pinky hook, spin. One taps three moves in time. The other holds out a hand, learns them on the beat, adds one and sends it back, up to twelve. If somebody misses they were just fixing their hair. It works in person. The names, the hands and the moves are in the link and nowhere else: pointcast.xyz/handshake/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),A=$('nav'),Y=$('#say'),P=$('section'),N=$('input'),S=$('select'),B=$('#link'),I=$('#status'),calm=matchMedia('(prefers-reduced-motion:reduce)'),
{sin,cos,min,max,abs,PI,round}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
moves='choca arriba|choca abajo|dorso con dorso|puño con puño|chasquea|mueve los dedos|codo con codo|engancha el meñique|gira|explosión'.split('|'),
skins='ffdbb6 f6b382 d98952 b5633b 884128 593026 27a477 e28b43 ed5540'.split(' '),
ink='#221c39',cream='#fff5d9',sun='#ffca56',red='#ed493a',blue='#315bbc'
let c
function at(x=0,y=0,r=0,z=1){c.save();c.translate(x,y);c.rotate(r);c.scale(z,z)}
function pop(){c.restore()}
function fill(f,w=0){
if(w){c.strokeStyle=ink;c.lineWidth=w;c.stroke()}
c.fillStyle=f;c.fill()
}
function b(f,x,y,w,h,r=0,s=0){c.beginPath();c.roundRect(x,y,w,h,r);fill(f,s)}
function d(f,x,y,r,s=0){b(f,x-r,y-r,2*r,2*r,r,s)}
function line(f,w,...p){
c.beginPath();c.strokeStyle=f;c.lineWidth=w
for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
c.stroke()
}
function text(s,y,n,w=370,f=ink){
c.direction=G.way(s);c.font='900 '+n+'px Jost,system-ui';c.textAlign='center';c.fillStyle=f;c.fillText(s,0,y,w)
}
function arm(k,j,m,a,u,miss,look){
let f='#'+skins[k],paw=k==7,mitt=k==8,glove=k==6,shirt=j?blue:red,
high=m==0,low=m==1,back=m==2,snap=m==4,wave=m==5,el=m==6,hook=m==7,spin=m==8,boom=m==9,wait=m<0,
open=high||low||back||wave||spin||wait?1:boom?E(u*5):0,
r=wait?-.17:high?-1.34:low?1.34:back?-.72:snap?-.76:wave?-.38:spin?(E(u+.5)-.5)*6.28:-.09,
x=[44,44,89,66,102,117,103,94,102,66][m]||111,
y=high?13:low?-12:back?32:hook?(j?25:-25):0
x+=boom?55*open:0
if(spin){y+=48*sin(u*6.28);x+=37*abs(sin(u*6.28))}
if(miss){x=-26+24*sin(u*12);y=j?56:-53;r=j?.15:.03}
let w=wait&&!miss?0:1-a
x+=w*(134-x);y+=w*(18-y)
if(!spin)r*=.2+.8*a
if(el){x=22+107*w;y=31}
at(-x,y)
if(el){
at()
line(ink,60,-430,90,0,0,-74,-67)
line(shirt,52,-430,90,0,0,-74,-67)
d(ink,0,0,29);d(j?red:cream,0,0,25)
line(ink,3,-10,-6,9,5)
pop();c.translate(-74,-67);r=-2.47
}else{
at(0,0,(high?-.43:low?.42:-.13)*a)
b(shirt,-620,-35,595,70,23,8)
for(let i=-315;i<-60;i+=28){
if(j)b(cream,i,-35,8,70)
else{d('#ffc874',i,0,4);d('#ffc874',i+14,-20,4);d('#ffc874',i+14,20,4)}
}
b(f,-61,-21,82,42,12,7)
b(cream,-84,-40,32,80,9,7)
line(ink,2,-74,-39,-74,39)
if(!j){
b(ink,-42,-24,16,48,4)
d(sun,-34,0,19,6);d(cream,-34,0,14)
line(ink,3,-34,-10,-34,0,-26,4)
}
pop()
}
c.rotate(r+(look?-.24*look:0))
if(low||back||hook&&j)c.scale(1,-1)
if(wait)c.scale(1,.67)
if(high||low)c.scale(1,.77)
let hand=()=>b(f,-13,-27,68,56,20)
b(f,-13,-27,68,56,20,8)
if(mitt&&!hook){
b(f,9,-34,open?96:61,68,31,7)
for(let i=25;i<(open?86:51);i+=14)line('#a92337',3,i,-22,i+13,20)
}else for(let i=3;i>=0;i--){
let pink=hook&&i==3,pinch=snap&&i==0,click=snap&&i==1&&u<0,
o=pinch||click||pink?1:open,
len=paw?(o?35:24):o?[53,61,55,44][i]:22
at(39+(i==1?4:0),i*15-22,(i-1.5)*o*(wave||boom?.31:.11)+(wave?.28*sin(14*u+i*1.6):pink?-.12:pinch?-.05:click?-.18:0))
if(pink){
line(ink,21,0,0,47,0,60,9,60,23,51,26)
line(f,14,0,0,47,0,60,9,60,23,51,26)
}else{
b(f,-8,-8,len+8,16,8,5)
if(paw)d(ink,len-9,0,5)
else if(o&&!glove){
if(back)b('#ffe1c5aa',len-15,-5,12,10,5)
line('#5a263974',1.6,15,-4,16,3)
if(i==2&&j){b('#fff1ae',21,-8,18,16,2);b('#dc8b58',26,-5,8,10,2)}
}else if(glove)line(cream,2,len-8,-4,len-8,4)
}
pop()
}
if(!mitt||hook)hand()
if(paw){d(ink,19,0,15);d(ink,27,8,10);d(ink,27,-8,10)}
else{
if(glove||mitt)for(let i=-16;i<20;i+=10)line(cream,2,6,i,14,i+4,21,i)
else if(open&&!back)line('#67283888',2,25,-16,18,0,22,15)
let x=snap?78:open?50:49,y=snap?-21-19*E(u*6):open?-47:5
line(ink,26,9,-13,26,-28,x,y)
line(f,19,9,-13,26,-28,x,y)
if(!glove&&!mitt)d('#fff1ca70',x-2,y,6)
}
if(look)for(let y of [-10,10]){
d(cream,26,y,8,3);d(ink,26+4*look,y,4)
}
pop()
}
function pair(v,m,u,miss=false,look=0,last=false,still=false,solo=false){
if(still)u=m==9?.2:0
let a=E((.47-abs(u))/.44)
if(m<0)a=1
if(last&&u>=0)a=1
if(solo&&!still)c.translate((solo==1?-1:1)*222*(1-E(u)),0)
if(miss){
a=E((u+.28)*4)*(1-E((u-.14)*3))
m=-1
at(74,109-139*a)
d('#bf6037',0,20,38,5)
for(let i=-3;i<=3;i++)d(ink,i*12+5*a,-8+i*i*1.7+4*sin(10*u+i),15)
for(let j of [-12,12])d(ink,j,19,3)
pop()
}
for(let j of [0,1]){
if(solo&&j!=solo-1)continue
at();if(j)c.scale(-1,1)
arm(v[j]?.[1]??(j?3:1),j,m,a,u,miss,look);pop()
}
if(m==8)for(let j of [-1,1]){
at(0,0,j<0?PI:0)
c.strokeStyle=ink;c.lineWidth=5;c.beginPath();c.arc(0,0,67,-2.22,-.78);c.stroke()
line(ink,5,32,-44,49,-47,46,-64)
pop()
}
if(m>=0&&!look&&u>=0&&(last||u<.31)){
let n=last?24:8
for(let i=0;i<n;i++){
at(0,m==0?-42:m==1?40:0,i*2*PI/n+.18)
let y=(last?70:48)+i%3*7+min(u,.36)*43
line([cream,ink,red,blue][i%4],last?6:4,0,y,0,y+(last?24:11))
pop()
}
}
}
function tune(rate,events,len=.72){
let a=new AudioBuffer({sampleRate:rate,length:round(rate*len),numberOfChannels:1}),v=a.getChannelData(0)
for(let [at,m,last] of events){
let l=0,s=77
for(let i=0;i<rate*.68;i++){
let t=i/rate,n=(s=s*16807%2147483647)/1073741824-1,h=Math.exp(-12*t),p=sin(560*t-6*h)
l+=.34*(n-l)
let x=m<3?(l+.36*n+.4*sin((1600-m*470)*t))*Math.exp((13*m-51)*t):
m==3?.7*p*h:m==4?(n+sin(t*3450))*.7*Math.exp(-120*t):
m==5?.34*sin(2000*t+22*sin(t*66))*h**.4:
m==6?(l+sin(t*370))*.56*h*h:
m==7?.5*sin(t*3020+4*sin(t*124))*h:
m==8?l*.8*sin(11*t)*h**.5:
.46*l*sin(8*t)*h**.36
v[round(at*rate)+i]+=(x+(last?.31*(sin(1660*t)+sin(2490*t))*h**.5:0))*.61*K(i*500/rate)*K((.68-t)*10)
}
}
return a
}
let ac,raf,D,who,mode=0,idx,beat,hit,misses,pace,start,prev,last=-1,ready,busy,file,movie,broken='',retry,free
const count=()=>D[3].length/2,move=i=>+D[3][2*i],delay=i=>parseInt(D[3][2*i+1],36)/20,
date=()=>new Date(D[2]*864e5).toLocaleDateString('es-MX',{month:'long',day:'numeric',timeZone:'UTC'}).toLowerCase(),
both=()=>D[0][0]+(D[1]?' y '+D[1][0]:''),
title=()=>'el saludo de '+both()+'. '+count()+' movimientos. desde el '+date()+'.',
link=()=>location.origin+'/es/handshake/you/#'+G.write(D)
function sound(m,last=false){
try{
ac??=new AudioContext()
ac.resume().catch(()=>{})
let b=ac.createBufferSource()
b.buffer=tune(24000,[[0,m,last]])
b.connect(ac.destination);b.start()
}catch{}
}
function times(){
let q=[0]
for(let i=1;i<count();i++)q.push(q.at(-1)+delay(i))
return q
}
function film(){
let q=times(),n=q.at(-1)||1
return [1,2].flatMap(k=>q.map((x,i)=>[(k==1?1.9:8.25)+4.65*x/n/k,move(i),k==2&&i==count()-1]))
}
function frame(g,w,h,m,u,s,i=-1,last=false,miss=false,look=0,solo=0,still=false,video=false){
c=g;c.save();c.lineJoin=c.lineCap='round'
let z=min(w/400,h/(video?500:350))
c.translate(w/2,h/2);c.scale(z,z)
b(sun,-2000,-2000,4000,4000)
let n=count()
at(0,8,0,last&&!still?1+.13*sin(PI*K(u*4)):1)
pair(D,m,u,miss,look,last,still,solo)
pop()
if(last)for(let j=0;j<39;j++){
let r=still?.4:1-(1-K(u))**2
at(sin(17*j)*(125+55*sin(j+r)),(j*73+310*r)%320-160,5*r+j)
b([cream,red,blue,ink][j%4],-3,-6,6,12,1);pop()
}
if(last)b(sun,-103,-166,206,45,15)
text(s,-133,31)
let playing=!video&&mode==2
if(playing&&i+1<n){
at(147,125,0,.23)
d(cream,0,0,173,12);c.clip();pair(D,move(i+1),.12)
text('siguiente',121,57)
pop()
}
if(playing&&!free&&!still){
at(0,13)
line(ink,4,-76,105,76,105)
d(cream,0,105,12,4)
d(red,76*K(-u*1.9),105,8,3);pop()
}
if(i>=0)for(let j=0;j<n;j++){
let x=(j-(n-1)/2)*(playing?17:23)-(playing?25:0)
d(j<i?ink:j==i?red:cream,x,144,j==i?8:5,2)
}
if(video){
text(both(),213,21)
text('SALUDO SECRETO',-202,16)
}
pop()
}
function segment(q,t){
let j=0
while(j<q.length-1&&t>=(q[j][0]+q[j+1][0])/2)j++
let [at,m,l]=q[j],u=t-at
return [m,l&&u>0?min(u,1):u/min(.93,(u<0?at-(q[j-1]?.[0]??-1):(q[j+1]?.[0]??20)-at)),l&&u>=0?'¡TARÁN!':moves[m],j%count(),l&&u>=0]
}
function sample(fn){
let d=D
if(!count())D=[['',1],['',4],0,'0g1g3g']
try{return fn()}finally{D=d}
}
window.HANDSHAKE={seconds:12,sound:r=>sample(()=>tune(r,[[.64,3],...film()],12)),draw:(g,t,w,h)=>sample(()=>{
let a=t<1.15?[3,t-.64,'¿vamos?']:t>7.1&&t<7.9?[3,0,'...',-1,false,false,sin((t-7.1)*3.9)]:segment(film(),t)
let [m,u,s,i,l,f,k]=a
frame(g,w,h,m,u,s,i,l,f,k,0,false,true)
})}
function paint(...args){
let [m,u,s,i,l,f,k,o]=args
frame(C.getContext('2d'),960,840,m,u,s,i,l,f,k,o,calm.matches)
}
function btn(s,f,cls=''){
let a=document.createElement('button')
a.textContent=s;a.className=cls;a.onclick=f;A.append(a);return a
}
function page(n,s){
mode=n;A.replaceChildren();Y.textContent=s;I.textContent='';B.hidden=true
P.hidden=n!=0||!!D[who]
cancelAnimationFrame(raf)
}
function play(untimed=false){
if(!D[who]){
let s=N.value.trim()
if(!s||G.letters(s).length>18)return I.textContent='tu nombre · hasta 18 letras'
D[who]=[s,S.selectedIndex]
if(G.write(s).length>139||link().length>=400-2*(24-D[3].length)){
D[who]=null
return I.textContent='un nombre más corto para que quepa en el enlace, por favor'
}
}
try{ac??=new AudioContext();ac.resume().catch(()=>{})
ac.onstatechange=()=>{if(ac?.state=='interrupted'){G.close(ac);ac=null}}
}catch{}
if(!count())return pad()
idx=misses=0;pace=1
free=untimed===true||calm.matches
step()
}
function home(){
who=count()%2
let s=broken||(count()?D[1]?title()+' te toca, '+D[who][0]+'.':D[0][0]+' tiene un saludo para ti.':'elige una mano')
page(0,s)
N.value=''
S.selectedIndex=who?3:1
free=false
let born=now()
function pose(){
let a=D[who],u=2*(now()-born),solo=count()&&!a&&!ready?2-who:0
D[who]||=['',S.selectedIndex]
paint(-1,u,count()?'te toca':'saludo secreto',-1,false,false,0,solo)
D[who]=a
if(solo&&u<1&&!calm.matches)raf=requestAnimationFrame(pose)
}
ready=false
N.oninput=S.onchange=()=>{ready=true;pose()}
pose()
btn(count()?'prueba':'inventa tres',play)
if(count()&&!calm.matches)btn('a tu ritmo',()=>play(true))
}
function pad(){
page(1,count()?'añade un movimiento':'marca tres movimientos al compás')
prev=0
paint(-1,0,'te toca')
moves.forEach((s,i)=>btn(s,()=>{
let t=now(),n=count(),d=prev?max(.55,min(1.55,t-prev)):n?delay(n-1):.8
prev=t;D[3]+=i+round(d*20).toString(36)
sound(i)
cancelAnimationFrame(raf)
function show(){
let u=now()-t
paint(i,min(u,.19),s,n)
if(u<.19&&!calm.matches)raf=requestAnimationFrame(show)
}
if(count()>=3)share()
else Y.textContent=count()+' de 3 · '+s
show()
},'mover'))
A.firstChild.focus({preventScroll:true})
}
function step(){
page(2,'')
let a=btn('',tap)
a.id='hit'
a.focus({preventScroll:true})
hit=false;beat=now()+1.1*pace;start=0
tick()
}
function tap(){
if(mode!=2||hit)return
let t=now()
if(!free&&(beat-t>.37*pace||t-beat>.3*pace))return
if(free)beat=t
hit=true
tick()
}
C.onclick=tap
function tick(){
cancelAnimationFrame(raf)
if(document.hidden)return
let t=now(),i=idx,m=move(i),u=(t-beat)/pace,s=moves[m],a=A.firstChild
if(mode==3){
let v=t-start
if(v>=1.05)return step()
paint(m,(v-.35)*.8,'fue a propósito',i,false,true)
}else if(mode==4){
let v=t-start
if(v<1)paint(3,0,'...',-1,false,false,calm.matches?1:sin(PI*v))
else{
let q=times().map((x,j)=>[1.3+x/2,move(j),j==count()-1])
while(last+1<q.length&&v>=q[last+1][0]){
let [,m,l]=q[++last];sound(m,l)
}
paint(...segment(q,v))
if(v>q.at(-1)[0]+1.1){
page(5,title())
btn(count()<12?'añadir uno':'guardar',count()<12?pad:share)
btn('otra vez',()=>play(free));card();return
}
}
}else{
if(!hit&&!free&&u>.3){
if(++misses==2)pace=1.55
if(misses>=3)free=true
page(3,free?'sin prisa. toca cuando quieras.':misses==2?'un poco más despacio.':'me estaba peinando.')
start=t;return tick()
}
let cue=(i+1)+' de '+count()+' · '+s
if(Y.textContent!=cue)Y.textContent=cue
let label=free?s+' · toca cuando quieras':hit?'¡eso!':u>=-.37?'¡toca!':'toca al compás'
if(a.textContent!=label)a.textContent=label
if(!start&&hit&&u>=0){sound(m);start=t}
paint(m,hit?min(u,(t-start)/pace):free?-.38:min(-.09,u),s,i)
if(hit&&start&&t-start>=.13&&u>=min(.32,i+1<count()?delay(i+1)*.42:.32)){
if(++idx==count()){
page(4,'ahora a la vez, al doble de velocidad');start=t;last=-1;return tick()
}
if(!free)beat+=delay(idx)*pace
hit=false;start=0;return tick()
}
if(free&&!hit)return
}
raf=requestAnimationFrame(tick)
}
async function keep(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function card(){
let a=btn('carné de baile',()=>{})
a.setAttribute('aria-label','carné de baile · '+times().map((_,i)=>moves[move(i)]).join(', '))
let n=count(),w=max(600,n*165),p=document.createElement('canvas')
p.width=2*w;p.height=780
c=p.getContext('2d');c.scale(2,2);c.translate(w/2,0)
c.lineCap=c.lineJoin='round'
b(sun,-w/2,0,w,390);text(both(),55,35,w-30)
for(let i=0;i<n;i++){
let m=move(i)
at((i-(n-1)/2)*w/n,177)
b(cream,-79,-83,158,166,22)
c.clip();c.scale(.4,.4);pair(D,m,m==9?.21:0)
pop()
at((i-(n-1)/2)*w/n,0);text(i+1+' · '+moves[m],287,18,150);pop()
}
text('funciona en persona.   ·   desde el '+date(),355,23,w-30)
a.disabled=true
p.toBlob(b=>{if(!b)a.textContent='carné no disponible';else{a.disabled=false;a.onclick=()=>keep(new File([b],'handshake.png',{type:b.type}))}})
}
function share(){
page(6,title())
file=null
btn('enviar',()=>{
if(link().length>=400)return I.textContent='nombres más cortos, por favor'
G.send(link(),{info:I,box:B})
})
btn('reproducir',()=>{
let q=times().map((x,i)=>[.5+x,move(i),i==count()-1]),t=now(),j=0
page(7,title())
function stop(){
document.removeEventListener('visibilitychange',stop)
if(mode==7)share()
}
document.addEventListener('visibilitychange',stop)
btn('volver',stop)
function run(){
let u=now()-t
while(j<q.length&&u>=q[j][0]){
let [,m,l]=q[j++];sound(m,l)
}
paint(...segment(q,u))
if(u>q.at(-1)[0]+1)return stop()
raf=requestAnimationFrame(run)
}
run()
})
btn('en video',video)
card()
if(retry!==D[3])btn('rehacer',()=>{D[3]=retry;pad()})
}
const opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m}).catch(()=>{})
async function video(){
if(file)return keep(file)
if(!movie)return I.textContent='prueba con el enlace'
busy=A.inert=$('#new').disabled=true
let v=window.HANDSHAKE
this.textContent='0%'
try{
let r=await movie.film({...opt,seconds:12,sound:v.sound(48000),draw:(c,t)=>v.draw(c,t,1080,1350),onProgress:p=>this.textContent=round(p*100)+'%'})
file=new File([r.blob],'handshake.mp4',{type:'video/mp4'})
this.textContent='enviar o guardar'
}catch{this.textContent='reintentar'}
finally{busy=A.inert=$('#new').disabled=false}
}
window.onkeydown=e=>{
if(e.target==N&&e.key=='Enter'&&!e.isComposing){e.preventDefault();A.firstChild.click();return}
if(busy||P.contains(e.target)||e.altKey||e.metaKey||e.ctrlKey)return
if(mode==2&&e.target!=$('#new')&&e.target!=$('#home')&&[' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)tap()}
let j=['ArrowLeft','ArrowUp','ArrowRight','ArrowDown'].indexOf(e.key)
if(j>=0&&A.children.length){
e.preventDefault()
let a=[...A.children]
a[(max(0,a.indexOf(document.activeElement))+(j<2?-1:1)+a.length)%a.length].focus()
}
}
function load(blank){
let d=new Date()
D=[null,null,Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5,'']
broken=''
if(!blank&&(location.hash||location.pathname.includes('/you/')))try{
let a=G.read(),[x,y,t,s]=a,ok=p=>Array.isArray(p)&&p.length==2&&typeof p[0]=='string'&&p[0].trim()&&G.letters(p[0]).length<=18&&Number.isInteger(p[1])&&skins[p[1]]
if(!Array.isArray(a)||a.length!=4||location.href.length>=400||!ok(x)||!(s.length==6?y===null:ok(y))||!Number.isInteger(t)||abs(t)>1e6||typeof s!='string'||!/^(\d[b-v]){3,12}$/.test(s))throw 0
D=a
}catch{
broken="falta parte del enlace. igual hay regalo."
D[0]=['sam',2];D[3]='0g1g3g'
}
retry=D[3];home()
}
'claro|durazno|dorado|cobre|castaño|café oscuro|guante de lana|pata|manopla de horno'.split('|').forEach(s=>S.add(new Option(s)))
$('#new').onclick=()=>load(true)
onhashchange=()=>location.reload()
G.nap(()=>{cancelAnimationFrame(raf);G.close(ac);ac=null},g=>{
beat+=g;if(start)start+=g;if(prev)prev+=g
if(mode>=2&&mode<=4)tick()
})
load()
})()
