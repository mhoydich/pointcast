/* A wave from the platform. Whoever gets it has the window seat, and whoever sent it is outside on the platform waving. The train starts, they walk along with it, then they run, and they go on for much longer than anybody should: past the bench, past the clock, off the end, over a fence, on somebody’s bicycle, through a line of washing, holding up signs the whole way. A thumb across the glass waves back, and the more they wave the longer the other one keeps up. The names and the signs are in the link and nowhere else: pointcast.xyz/platform/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,L=G.letters,C=$('canvas'),D=$('dialog'),F=$('#film'),A=$('#go'),B=$('#reply'),R=$('#read'),Y=$('#say'),I=$('footer'),box=$('#link'),M=$('#make'),[,U,V,H,J,W,Z]=$('form').elements,
{sin,cos,PI,min,max,abs,exp,round}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
ink='#192339',iv='#fff1c9',red='#da4132',gold='#ffbc37',skin='#ec9358',coats=[red,'#086a68','#4357b3','#e58c15','#99385d']
let data=['sam','jo',0,0,'DEJASTE\nTU CARGADOR\nY A ALGUNAS\nPERSONAS','me gustaba ver tus zapatos junto a la puerta.',0],a,clip,bad='',c
function valid(v){
return Array.isArray(v)&&v.length==7&&[0,1,4,5].every((i,j)=>typeof v[i]=='string'&&(j>1||v[i].trim())&&L(v[i]).length<=[16,16,60,80][j])&&[2,3,6].every((i,j)=>Number.isInteger(v[i])&&v[i]>=0&&v[i]<[5,3,2][j])&&G.write(v).length<=600
}
if(location.hash||location.pathname.includes('/you'))try{
if(location.hash.length>601)throw 0
let v=G.read()
if(!valid(v))throw 0
data=v
}catch{bad="falta parte del enlace. igual hay regalo."}
function wrap(s,n){
return s.split('\n').flatMap(r=>G.fold(r,n))
}
function b(f,x,y,w,h,r=0){
c.fillStyle=f
if(!r)return c.fillRect(x,y,w,h)
c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
}
function o(f,x,y,r,h=r,u=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,u,0,7);c.fill()}
function p(f,s,w){
let a=new Path2D('M'+s)
if(w){c.lineWidth=w;c.strokeStyle=f;c.stroke(a)}
else{c.fillStyle=f;c.fill(a)}
}
function line(f,w,...a){c.beginPath();while(a.length)c.lineTo(a.shift(),a.shift());c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function at(x,y,r=0,z=1){c.save();c.translate(x,y);c.rotate(r);c.scale(z,z)}
let end=()=>c.restore()
function txt(s,y,n,w,f=ink){
c.fillStyle=f;c.direction=G.way(s);c.font='bold '+n+'px Jost,system-ui';c.textAlign='center';c.fillText(s,0,y,w)
}
function g(...a){
let q=c.createLinearGradient(0,0,0,310)
a.forEach((x,i)=>q.addColorStop(i/(a.length-1),x));return q
}
function palm(x,y,r,z,f='#295b69'){
at(x,y,r,z)
b(skin,-25,-41,50,60,19)
for(let i=0;i<4;i++)line(skin,11,i*12-18,-25,i*16-24,-65-12*sin(i))
line(skin,14,-18,-4,-41,-33)
b(f,-25,8,50,z<1?60:139,8);b(iv,-25,13,50,5)
end()
}
function bike(x,y,t){
at(x,y)
for(let j of [-38,38]){
at(j,-25,t*10)
for(let i=0;i<10;i++){c.rotate(.628);b(iv,0,0,1,24)}
c.beginPath();c.arc(0,0,24,0,7);c.strokeStyle=ink;c.lineWidth=4;c.stroke()
end()
}
line('#167785',5,-38,-25,-14,-52,27,-52,0,-25,-38,-25,-14,-52,-19,-65)
line(ink,6,-28,-64,-11,-64)
line(ink,4,38,-25,24,-73,35,-78)
end()
}
function draw(ctx,t,w,h,v=clip||data,e=0,live=false,time=t){
let [from,to,k,j,s,l,back]=v,f=coats[k],u=t-e,m=max(0,t-1.3),d=back?0:m<3?50*m*m:300*m-450,
r=sin(t*5),a=E((u-10.98)/1.15),x=180+10*r*E(m)-390*E((u-12.28)/.83),y=320+16*E(u-6)-101*a,
z=1-.77*a,ride=u>=8.15&&u<11,run=E((u-1.6)/2.7),q=m*5+max(0,m-2)*4,
leg=sin(q)*min(1,m),jump=max(0,1-((u-6.8)/.54)**2),
phase=E((t-4)/6),lean=ride?.13:run*.18
c=ctx;if(!c.roundRect)c.roundRect=c.rect;at(w/2,h/2,0,min(w/360,h/450));c.translate(-180,-225);c.lineCap=c.lineJoin='round'
b(ink,-500,-500,1400,1400);b(g('#ed865a','#ffc877','#fff0a7'),0,0,360,450)
c.globalAlpha=1-phase;b(g('#71a5ac','#ffecaa','#ffbe51'),0,0,360,340);c.globalAlpha=1
o(iv,296-d*.014,119+phase*35,36)
for(let i=0;i<63;i++)o('#fff4c969',(i*71-d*.019+540)%500-70,45+i*41%114,i%55+14,2+i%4)
for(let i=0;i<4;i++){
let m=d*[.025,.074,.17,.43][i]
for(let j=-1;j<7;j++){
let n=j+Math.floor(m/85)
o(['#ad7970','#926375','#506865','#c99147'][i],85*j-m%85,286+i*27+24*sin(n*17),152,113)
}
}
for(let i=0;i<46;i++){
let x=i*57-d*.28
if(x< -50||x>410)continue
b(ink,x,224,4,35);o(i%2?'#304553':'#45594a',x,222,10,19+i%31)
if(i%4==2){b(iv,x,223,32,26);p(red,x-4+' 224l20 -17 21 17');b(ink,x+18,230,6,14)}
}
for(let i=0;i<24;i++)b(i%3?'#ffa951':'#77463a',(i*71-d*.88+5200)%520-130,309+i*3,110,2)
if(back){
p(ink,'-160 450L298 226L310 450')
for(let i=1;i<15;i++){
let y=i*i*1.3
line('#75504a',y/30,298-y*2,226+y,299,226+y)
}
p(iv,'-81 450L298 226L-67 450M187 450L298 226L200 450')
p('#a96141','298 226L286 450H360V226')
p(gold,'298 226L320 450H360V226')
for(let i of [1,2,4,8]){
let x=298+i*6
b(ink,x,226-i*17,i,40*i);o(iv,x,226-i*17,2*i)
}
let z=1/(1+.05*m*m)
at(298-146*z,226+134*z,0,z)
p(ink,'93 -250L146 -134L91 -15')
for(let x of [-79,79])b(ink,x-21,-31,42,32,9)
b(ink,-125,-252,249,245,34);b('#187078',-119,-242,232,202,30)
b(iv,-119,-89,232,21)
b(ink,-76,-218,152,118,18)
b('#375276',-68,-211,136,103,13)
c.save();c.clip();palm(8,-129,.49*sin(t*7),.87,red);end()
for(let i of [-94,94]){o(red,i,-48,12);o(iv,i,-48,6)}
txt(to,-20,19,145,iv);end()
}else{
let edge=1150-d
if(edge>0){
b('#d99755',0,257,edge,108);for(let i=0;i<15;i++)line('#b37744',2,90*i-d,257,90*i-d-44,358);b(iv,0,339,edge,8)
for(let i=0;i<7;i++){
let x=44+163*i-d
b('#3e4347',x,0,10,260);p(ink,x-53+' 55l58 57 53 -57',6)
o(iv,x+73,64,21,6)
}
b(ink,0,0,edge,56);b(gold,0,51,edge,6)
at(343-d,276)
for(let x of [-59,50])b(ink,x,-46,7,63)
for(let y=-45;y<=0;y+=14)b('#923f29',-70,y,140,11)
end()
at(572-d,155)
b(ink,-4,-102,8,78);o(ink,0,0,36);o(iv,0,0,31)
for(let i=0;i<12;i++){c.rotate(PI/6);b(ink,-1,24,2,5)}
line(ink,3,-14,-5,0,0,7,-24);end()
at(834-d,267)
line(ink,12,-9,-31,-12,12);line(ink,12,9,-31,12,12)
b('#287274',-23,-93,46,68,15);o(skin,0,-105,18);o(ink,3,-116,18,9)
o(ink,-9,-106,2);line(ink,13,14,-78,4,-59,-23,-88)
p(gold,'-40 -88l26 -8 6 18h-30');b('#467137',-41,-86,32,3);end()
}
if(a){
at(0,336-101*a)
p('#446251','-10 39Q180 -38 370 39V222H-10')
for(let i=0;i<37;i++)b('#f6c557',i*16-d*.09%150,51+i*i%100,i%7+1,3)
end()
}
if(u<8.15)bike(1785-d,336,0)
if(ride)bike(x+16,y,t)
else if(u>=11)bike(x+16-(u-11)*330,336,t)
o('#38192b55',x-20*z,y+3,55*z,6*z)
at(x,y-66*jump-13*max(0,1-((u-8.15)/.28)**2),0,z)
let hip=ride?-69:-58-7*abs(leg)
for(let i of [-1,1]){
let X=ride?12+i*14*sin(t*10):i*(18*(1-E(m))+leg*(24+25*run)),Y=ride?-25+14*i*cos(t*10):-6-22*run*max(0,i*cos(q))-18*jump
line(ink,15,i*7,hip,X*.57+6+16*run,(hip+Y)*.5-7*run,X,Y)
b(iv,X-8,Y-7,27,12,5);b(red,X-7,Y+1,24,3)
}
at(0,hip,lean)
p(f,'-28 4L-22 -52Q0 -69 21 -48L27 4Q0 13 -28 4')
for(let i=-12;i>=-42;i-=13)o(gold,9,i,2)
p(ink,'-18 -53Q-42 -50 -79 '+(-54+11*r*run)+'l-9 12Q-40 -39 -18 -40')
if(u>9.9){
at(-16,-50,.12*r)
p(iv,'0 0L-51 -9L-87 8L-79 19L-65 14L-63 36L-23 31L-30 6L0 9')
b(red,-61,22,35,4);end()
}
o(ink,-4,-75,27,26);o(skin,5,-73,22,24);o(skin,-15,-72,6)
o(ink,-1,-92,24,10,-.27)
for(let i of [2,18])o(ink,i,-76,2.4,3)
o('#d46b49',-3,-67,6,3);p(ink,'7 -65q6 5 10 -1',2)
let h=max(0,u-5)
if(h<1.3){
at(-h*218,-95-42*sin(3*h),-6*h)
if(!j){o(gold,0,-5,26,15);b(gold,-29,-9,58,12,5);o(iv,0,-23,9)}
if(j==1){o(ink,0,-5,25,12);b(red,-23,-5,68,8,4)}
if(j==2){b('#a04a28',-23,-24,46,27,7);o('#722d25',0,0,41,6)}
end()
}
line(f,17,16,-40,52,-58)
at(52,-58,.18+.55*sin(t*(a?11:8)))
b(f,-8,-33,16,36,6);palm(0,-34,0,.36,f);end()
line(f,17,-18,-37,-42,-20);o(skin,-44,-24,10)
end();end()
at(1380-d,335)
for(let i=-1;i<2;i++)b('#743d2e',i*46,-43,9,48)
for(let y of [-37,-16])b('#ffe5a9',-54,y,114,9)
end()
at(2310-d,205)
line(ink,2,-179,-22,0,2,166,-24)
for(let i=-3;i<4;i++){
if(!i&&u>9.9)continue
at(i*48,-6*abs(i),.13*r,.76)
p([red,gold,'#26616f',iv][(i+3)%4],'-20 0h40l16 15 -9 12 -8 -7v44h-38V20l-8 7 -9 -12')
end()
}
end()
let signs=wrap(s,15)
if(signs.length>6)signs=wrap(s.replace(/\s+/g,' '),18)
let clock=live?time-min(bonus,max(0,time-10.58)):time
if(signs.length&&clock>=1&&clock<10.9){
let n=(clock-1)*signs.length/9.9
let h=81-25*jump
line('#5c3827',6,x-44+5*run,y+hip-24-66*jump-13*max(0,1-((u-8.15)/.28)**2),x-41,h)
at(x,h,.025*r)
b('#59313888',-134,-29,274,66,5);b(iv,-138,-33,276,66,5)
b('#e1bb7a',-128,24,256,2)
txt(signs[min(n|0,signs.length-1)],12,37,258)
end()
}
for(let i=0;i<20;i++){
let x=(i*73-d*1.7+11800)%611
if(d>1140)o(i%2?'#637144':'#d88937',x,371,42,13+i%5*3)
}
p('#fff9ba16','40 0H126L-12 323V178M147 0H168L28 358H7')
c.strokeStyle=ink;c.lineWidth=60;c.beginPath();c.roundRect(-26,-26,412,425,63);c.stroke()
for(let [n,f] of [[0,'#162839'],[6,'#b67e53'],[10,'#ffe5a5'],[14,ink]]){
c.beginPath();c.roundRect(n,n,360-2*n,373-2*n,38-n)
c.strokeStyle=f;c.lineWidth=n?5:10;c.stroke()
}
b('#183243',0,370,360,80)
p('#b7603a','0 386H344L376 450H0')
b('#ec9957',0,388,347,5)
at(108,414,-.1)
b(iv,-83,-18,166,38);b(red,-77,-13,4,28)
for(let i=-16;i<19;i+=6)b(ink,58,i,1,3)
for(let i=0;i<5;i++)b(red,63+3*i,-10,1,22)
txt(to,6,19,111);end()
at(270,408)
o(ink,0,1,41,8);o(iv,27,-16,15,13);o(ink,27,-16,10,8)
b(iv,-26,-41,52,42,8);b('#28858c',-26,-27,52,9)
o(iv,0,-39,26,8);o('#723833',0,-38,22,5)
end()
if(live&&time-last<2){
let a=E(2-time+last),b=E((time-up)*6)*E((1.46-time+last)*2)
c.globalAlpha=a
for(let i=0;i<20;i++)o('#fff9ef0d',hx,269,35+i*2,22+i*3)
if(!calm.matches)for(let i=-1;i<=1;i++)p('#ffffff40',hx-35+' '+(267+10*i)+'q37 -22 67 -4',5)
if(calm.matches)b=1
palm(hx,362+210*(1-b),tilt,1.38)
c.globalAlpha=1
}
if(u>12.74){
let rows=wrap(l,21)
at(180,180,-.022)
c.globalAlpha=E((u-12.74)*4)
b(iv,-155,-50-13*rows.length,310,99+26*rows.length,6)
rows.forEach((s,i)=>txt(s,26*i-13*rows.length,23,287))
txt('— '+from,26+13*rows.length,20,242,red)
end()
}
}
end()
}
function sound(rate,n=15,v=clip||data){
let b=new AudioBuffer({sampleRate:rate,length:rate*n,numberOfChannels:1}),x=b.getChannelData(0),s=31,z=0
for(let i=0;i<x.length;i++){
let t=i/rate,u=max(0,t-1.3),r=(s=s*16807%2147483647)/1073741824-1
z+=.14*(r-z)
let h=(u<3?.5*u*u:3*u-4.5)%1,p=t*2569-8*sin(8*t),a=t-.36
x[i]=(.13*(sin(p)+.47*sin(1.5*p)+.29*sin(2*p)+z)*E(7*a)*E(1.18-a)+K(u)*(.15*z+.035*sin(t*262)+(.48*z+.21*sin(118*h))*(exp(-28*h)+.7*exp(-33*abs(h-.27))))+(v[6]?0:.34*(r+sin(747*t))*exp(-9*((5*u+4*max(0,u-2))%PI))*K(u)*K(8.15-t)))*E(n-t)
}
return b
}
window.PLATFORM=window.WAVE={seconds:15,draw,sound}
let gain,up,start,ac,raf,t,e,last,hx,tilt,hand,active,bonus,movie,file
function paint(){
let u=t-e,h=t
if(calm.matches){
h=a[6]?(u<4?0:6):u<1?0:u>=13?15:u>=11?12.35:u>=10?10.35:u>=8?8.55:u>=6?6.8:u>=4?4.7:u>=3?3.7:1.5
}
draw(C.getContext('2d'),h,1080,1350,a,calm.matches?0:e,true,t)
}
function fresh(){
I.textContent='';box.hidden=true;file=null;F.textContent='en video'
}
function stop(){
cancelAnimationFrame(raf);G.close(ac);ac=gain=null;active=false;hand=null
}
function reset(v=data){
stop();a=v;A.disabled=false;M.textContent=v==data?'haz uno':'editar';t=e=bonus=0;last=-9;B.hidden=true;R.hidden=!(a[4]||a[5]);fresh()
A.textContent=a[6]?'ver':'junto a la ventana'
Y.textContent=a==data&&bad||(a[6]?a[1]+' te devolvió el saludo':a[0]+' · soy quien va corriendo.')
paint()
}
function tick(){
t=now()-start
if(t>=10.58)e=min(bonus,t-10.58)
let finish=a[6]?6:15
if(t-e>11.9)A.disabled=true
if(gain&&t-e>finish-1)gain.gain.value=K(finish-t+e)
paint()
if(t-e<finish){if(!G.reading())raf=requestAnimationFrame(tick)}
else{
stop();A.textContent='otra vez';A.disabled=false
B.hidden=!!a[6]||a!=data
R.hidden=!(a[4]||a[5]);Y.textContent=a[6]?a[1]+' te devolvió el saludo':a[5]||a[0]
}
}
function run(){
reset(a)
active=true
A.disabled=!!a[6];A.textContent=a[6]?'…':'saluda'
Y.textContent=a[6]?'una mano en la última ventana':'saluda por la ventana'
try{
ac=new AudioContext();ac.resume().catch(()=>{})
let s=ac.createBufferSource()
s.buffer=sound(12000,a[6]?15:24,a)
gain=ac.createGain();s.connect(gain);gain.connect(ac.destination);s.start()
}catch{}
start=now();tick()
}
function wave(x,d){
if(a[6]||t-e>11.9)return
if(t-last>1.45)up=t
last=t;hx=min(300,max(60,x));tilt=max(-.54,min(.54,d/28))
if(t-e<=10.59)bonus=min(9,bonus+abs(d)/210)
}
R.onclick=()=>{
if(active){cancelAnimationFrame(raf);ac?.suspend().catch(()=>{})}
G.bigger([a[4],a[5],a[0]].join('\n'))
$('#bigger').addEventListener('close',()=>{
if(active){start=now()-t;ac?.resume().catch(()=>{});tick()}
},{once:true})
}
A.onclick=()=>active?wave(hx==125?240:125,hx==125?106:-106):run()
C.onpointerdown=h=>{
if(!h.isPrimary||h.button||hand)return
let on=active
if(!on){if(t)return;run()}
C.setPointerCapture(h.pointerId);hand=h;if(on)C.onpointermove(h)
}
C.onpointermove=h=>{
if(hand?.pointerId!=h.pointerId||h.clientX==hand.clientX&&t<.1)return
let r=C.getBoundingClientRect()
wave((h.clientX-r.left)*360/r.width,(h.clientX-hand.clientX)*360/r.width);hand=h
}
C.onlostpointercapture=C.onpointercancel=C.onpointerup=h=>{if(hand?.pointerId==h.pointerId)hand=null}
function send(a){G.send(location.origin+'/es/platform/you/#'+G.write(a),{info:I,box})}
B.onclick=()=>send([a[0],a[1],a[2],a[3],'','',1])
for(let [b,s] of [[H,'rojo|verde azulado|azul|mostaza|ciruela'],[J,'gorro con pompón|gorra|sombrero de fieltro']])s.split('|').forEach(x=>b.add(new Option(x)))
U.value=data[1-data[6]];V.value=data[data[6]]
if(!location.hash){W.value=data[4];Z.value=data[5]}
G.fit(D)
M.onclick=()=>{if(active)reset();D.append(I,box);D.showModal();D.scrollTop=0;D.oninput()}
D.onclose=()=>document.body.append(I,box)
$('#back').onclick=()=>D.close()
D.oninput=()=>{
fresh()
let c=$('dialog canvas').getContext('2d')
c.save();c.translate(-72,-142);draw(c,0,414,518,['','',H.selectedIndex,J.selectedIndex,'','',0]);c.restore()
}
function draft(){
let a=[U.value.trim(),V.value.trim(),H.selectedIndex,J.selectedIndex,W.value.trim(),Z.value.trim(),0]
let signs=a[4].split('\n').map(x=>x.trim()).filter(Boolean)
if(signs.length>6||signs.some(x=>L(x).length>15)){
I.textContent='hasta 6 carteles · 15 letras cada uno';W.focus();I.scrollIntoView({block:'nearest'});return
}
if(valid(a))return a
I.textContent='dos nombres de hasta 16 letras cada uno · carteles 60 · última línea 80 · ¿un poco menos?';I.scrollIntoView({block:'nearest'})
}
$('form').onsubmit=h=>{h.preventDefault();let v=draft();if(v)send(v)}
$('#try').onclick=()=>{let v=draft();if(v){D.close();a=v;run()}}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
D.oncancel=h=>{if(clip)h.preventDefault()}
F.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(h){if(h.name=='AbortError')return}
let b=document.createElement('a')
b.href=URL.createObjectURL(file);b.download=file.name;b.click();setTimeout(()=>URL.revokeObjectURL(b.href),30000);return
}
if(!movie)return I.textContent='prueba con el enlace'
clip=draft()
if(!clip)return
D.inert=true
try{
let r=await movie({...opt,seconds:15,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=round(100*p)+'%'})
file=new File([r.blob],'wave.mp4',{type:'video/mp4'});F.textContent='enviar o guardar'
}catch{I.textContent='prueba con el enlace';F.textContent='reintentar'}
finally{D.inert=false;clip=null}
}
G.nap(()=>{hand=null;cancelAnimationFrame(raf);ac?.suspend().catch(()=>{})},g=>{if(active){start+=g;ac?.resume().catch(()=>{});tick()}})
window.onhashchange=()=>location.reload()
reset()
})()
