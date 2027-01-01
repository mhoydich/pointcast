/* A small dark town for somebody who can’t sleep. The windows that are lit belong to whoever is up at that hour, the baker, the nurse, the bus driver, the fox, and one more has a heart and a cord. Pull it and there’s a line from the person who sent it. They can put their own window in and send the town on, eight at the most. The people in the other windows are made up, nobody is watching the page, and the numbers to call stay on the screen for a night that’s too much. The lines are in the link and nowhere else: pointcast.xyz/awake/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,C=$('canvas'),A=$('aside'),D=$('section'),M=$('#make'),F=$('#film'),Y=$('#say'),U=$('#audio'),V=$('nav'),info=$('#info'),[N,H,box]=D.querySelectorAll('input'),W=$('textarea'),L=G.letters,
{sin,cos,min,max,exp}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
calm=matchMedia('(prefers-reduced-motion:reduce)'),
cast=`26|32|quien hace el pan|los tres primeros panes. el más pequeño es para el autobús.
22|25|la conductora del autobús|se detiene hasta en las paradas vacías.
23|28|quien está de guardia en enfermería|un yogur entero. de pie. con cucharita.
25|28|el del taller|era un acordeón de lo más silencioso.
20|28|el zorro|también vive aquí.
19|30|quien cuida el faro|otra vez se ilumina la pared de la cocina.
24|29|el bebé|misma silla. misma canción. pide que le canten la misma canción.
29|32|quien vende fruta|una caja de naranjas. una naranja a la fuga.
20|26|la voz de la radio|esa iba para la conductora del autobús.
28|32|quien vende flores|los tulipanes ya tomaron agua.
19|25|quien atiende la recepción de noche|en el cuarto seis piden otra almohada.
21|25|quien estudia las estrellas|saturno. y una polilla muy, muy cerca.
29|32|quien cocina en el ferry|huevos para toda la tripulación. dos personas.
19|24|quien proyecta la película|último rollo. tres personas y un abrigo.`.split('\n').map(x=>x.split('|')),
ink='#101327',iv='#fff1c6',red='#c34339',gold='#ffb643',green='#216268',
spots=Array.from('03334111433022144001231034201231004213320221'.match(/../g),([x,y])=>[38+x*71,[174,117,187,123,165][x]+60*y])
let group=[],bad='',c,clip,file,movie,busy,sel=-1,h,fake,raf,begin,lit=new Set,click,ac,timer,loop,rope=0
function valid(a){
return Array.isArray(a)&&a.length&&a.length<=8&&a.every(r=>Array.isArray(r)&&r.length==3&&[0,1].includes(r[2])&&[0,1].every(i=>typeof r[i]=='string'&&r[i].trim()&&L(r[i]).length<=(i?100:16)))&&G.write(a).length<=600
}
if(location.hash||location.pathname.includes('/you'))try{
group=G.read()
if(location.hash.length>601||!valid(group))throw 0
}catch{group=[];bad="falta parte del enlace. igual hay regalo."}
const town=group.length?group:[['jo (ejemplo)',"aquí hay una luz para ti. quédate todo el tiempo que quieras.",0]]
function b(f,...p){c.fillStyle=f;c.fillRect(...p)}
function o(f,x,y,r,v=r,a=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,v,a,0,7);c.fill()}
function p(f,s,w){
let q=new Path2D('M'+s)
if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(q)}else{c.fillStyle=f;c.fill(q)}
}
function txt(s,x,y,n,w=304,f=iv){
c.direction=G.way(s);c.fillStyle=f;c.textAlign='center';c.font='bold '+n+'px Georgia,serif';c.fillText(s,x,y,w)
}
function wrap(s,y,n,w,m,f){
let r=G.fold(s,m)
r.forEach((s,i)=>txt(s,0,y+(i-(r.length-1)/2)*(n+3),n,w,f))
}
function glow(x,y,r){
let g=c.createRadialGradient(x,y,0,x,y,r)
g.addColorStop(0,'#ffb23f99');g.addColorStop(1,'#ff802000');b(g,x-r,y-r,2*r,2*r)
}
function room(i,t){
b(['#f39b51','#d56d46','#ffbd6b'][i%3],-120,-90,240,180)
for(let x=-112;x<120;x+=16)b('#94403522',x,-90,4,180)
b('#fff0a4',-104,-75,82,99)
b(red,-66,-75,4,99);b(red,-104,-30,82,4)
b(ink,70,-90,2,33);o(iv,71,-48,9)
p(green,'42 -49L57 -67H84L101 -49')
glow(71,-44,70)
let f=['#c76c43','#843f35','#ed9862'][i%3],u=sin(t*3)*3
if(i==4){
b(green,-120,31,240,62)
o(red,3,36,74,37);o(iv,76,50,35,17,-.4)
p(red,'-71 -52L-32 -31L3 -56L-5 12L-35 39L-64 14')
p(iv,'-66 0L-34 24L-3 0L-35 43')
o(ink,-35,34,8)
for(let x of [-49,-20])o(ink,x,-5,4,6)
return
}
if([1,2,6,8].includes(i)){o(ink,-69,-38,19);b(ink,-69,-23,44,90)}
o(ink,-40,-29,36,38)
o(f,-26,-21,30,33);o(f,4,-15,7);o(f,-55,-20,9)
o(ink,-10,-23,3,t%4<.16?.7:4);o(ink,-36,-48,35,16,-.2)
p(ink,'-14 -8q5 4 11 0',1.6)
if(i==3||i==10){o(ink,-6,-10,13,4);o(iv,-10,-22,8);o(ink,-9,-21,3)}
if(i==6)for(let j=0;j<6;j++)o(ink,-65+j*10,-51,13)
if(i==5)o(ink,-21,2,21,14)
if(i==1||i==5){b(ink,-71,-61,78,16);b(ink,-42,-49,62,6);o(gold,-20,-54,5)}
if(!i)for(let x of [-59,-35,-11])o(iv,x,-60,18)
let coat=[iv,ink,green,red][i%4]
o(coat,-37,71,58,68)
b(gold,-41,13,6,62)
p(coat,'-72 32L-39 53L10 31',24)
o(f,10,31,13)
if(!i)for(let j=1;j<23;j++)o(iv,j%2?10+10*sin(j*31):-65+20*sin(j),j%2?31+10*cos(j*9):41+10*cos(j*4),1.6)
b('#693539',-120,67,240,24)
if(!i)for(let x of [-60,0,60]){
o('#a74521',x,54,x==60?25:33,20)
for(let j=-16;j<=16;j+=16)o(iv,x+j,48,3,10,.46)
}
if(i==1){o(ink,50,45,46);o(gold,50,45,37);p(ink,'13 36L50 50L87 36M50 50V90',8);o(f,16,22,10)}
if(i==2){p(iv,'0 16H44L38 58H8');o(red,22,36,10);p(ink,'22 23L36 '+(-7+u),3);o(ink,37,-9+u,4,7)}
if(i==3){
b(ink,-43,4,126,62);b(iv,-39,8,22,53)
for(let y=9;y<60;y+=8)b(ink,-40,y,14,4)
for(let x=-7;x<82;x+=9)b(red,x,8,5,55)
p(ink,'70 15L82 -16',4);o(red,84,-20,6,14,.34)
}
if(i==5){o(gold,48,36,33);o(iv,48,36,24);b(ink,13,61,71,6);p('#fff9','48 36L120 '+u+'V60')}
if(i==6){o(iv,8,34+u,64,27,-.28);o(f,45,22+u,23);for(let j=0;j<5;j++)o(gold,12*j-39,46+u-j*3,3);b(ink,42,20+u,8,2);o(red,48,31+u,5)}
if(i==7||i==9){
for(let j=0;j<10;j++){
let x=j*37%87,y=14+18*sin(j*7)
if(i==9){p(green,x+' '+y+'L43 63',3);p(red,x+' '+y+'m-12 0v-18l12 9 12 -9v18')}
o(i==7?'#ff7200':red,x,y,12)
}
for(let y=32;y<67;y+=18)b('#773d2c',-9,y,116,15)
if(i==7)o('#ff7200',-86+8*sin(t),62,12)
}
if(i==8){b(ink,32,9,5,61);o(ink,34,2,19,26);for(let y=-9;y<16;y+=7)b(iv,20,y,28,2);o(ink,-56,-15,16);o(red,-56,-15,9)}
if(i==10){b(ink,9,59,64,8);o(gold,41,52,27,20);b(ink,12,53,57,6);o(ink,41,30,6)}
if(i==11){p(ink,'20 74L55 -40L91 73M-3 -23L91 -53',6);p(green,'30 -33L99 -55',24);for(let j of [-1,1])o(iv,109,-42+j*5,4,8,j*.68)}
if(i==12){o(ink,21,55,70,21);for(let x of [-9,53]){o(iv,x,51,32,16);o(gold,x,51,13,10)}}
if(i==13){
b(ink,8,6,87,62)
for(let x of [27,78]){o(ink,x,-9,25);for(let j=0;j<6;j++)o(gold,x+15*sin(t+j*1.05),15*cos(t+j*1.05)-9,5)}
}
}
const up=(i,h)=>cast[i][0]<=h&&h<cast[i][1]
function scene(ctx,t,w,H,a,h,j,z,on,video){
c=ctx;c.save();c.translate(w/2,H/2);let k=min(w/360,H/450)
c.scale(k,k)
let [X,Y]=spots[j]||[180,225],s=1+5.7*z,d=E((h-28)/3)*E((44-h)/2)
c.translate((180-X)*6.7*z,(225-Y)*6.7*z-16*z);c.scale(s,s);c.translate(-180,-225)
function sky(l,r){
let g=c.createLinearGradient(0,0,0,178)
g.addColorStop(0,l);g.addColorStop(1,r);b(g,-100,-100,560,670)
}
sky('#060d25','#574868')
for(let i=0;i<96;i++)o(iv,182+177*sin(i*8),i*47%136,.3+i%4*.18)
o(iv,203,57,16);o('#131834',197,51,15)
c.globalAlpha=d;sky('#525f9d','#ffc379');c.globalAlpha=1
for(let i=0;i<60;i++){
let y=113+24*sin(i*27)
b('#1e2644',i*7,y,15,154)
b('#ffa965',i*7+1,y+7,2,2)
}
p('#11192e','0 112Q98 175 224 116T360 75V386H0')
for(let x=38,i=0;i<5;i++,x+=71){
let y=[174,117,187,123,165][i]-30,f=['#30324a','#22293e','#35283b'][i%3]
b(ink,x+12,y-29,10,33)
if(i==2)p(ink,'187 145V75M170 80H204M173 86H201',2)
if(i==3&&up(5,h))p('#ffda7f22','250 123L-30 51V118')
p(ink,(x-39)+' '+y+'l36 -25 42 25')
b(f,x-35,y,70,395-y)
b('#060e2466',x+18,y,17,395-y)
for(let l=y;l<389;l+=6)b('#090d2938',x-35,l,70,1)
b('#818196',x-36,y,72,2)
}
c.globalAlpha=.17*d;b('#f89a76',0,0,360,390);c.globalAlpha=1
p(ink,'0 49Q143 128 360 20M0 44Q162 104 360 20',1)
b('#080e20',0,391,360,70);b('#57516b',0,390,360,2)
for(let i=0;i<220;i++)b('#9c9bc735',i*59%373-21,394+i*i*17%57,9+i%19,.9)
spots.forEach(([x,y],i)=>{
let r=a[i-14],q=i==j,zap=r?video&&i==13+a.length?K(on):q?K(on):r[2]||!video&&lit.has(i):i<14&&(up(i,h)||q)
b(ink,x-24,y-20,48,41)
b('#6c6373',x-26,y+20,52,2)
if(zap){
glow(x,y,69)
for(let l=0;l<42;l++)b('#ffbb6444',x+15*sin(l*34+y)-9,394+l*23%58,4+l%17,1.6)
}
if(!q&&z>.75)return
c.save();c.translate(x,y);c.scale(.18,.18)
c.beginPath();c.rect(-120,-90,240,180);c.clip()
if(!r&&zap)room(i,t)
else{
b('#10182e',-120,-90,240,180)
p('#29314b','-120 -90H31L-120 88')
if(r){
if(zap){c.globalAlpha=+zap;b('#ffe1a1',-120,-90,240,180);c.globalAlpha=1}
if(zap&&q&&z>.45){
c.globalAlpha=E((zap-.52)*2.1)
txt('♥',0,-65,19,44,red)
wrap(r[1],11,L(r[1]).length<47?21:16,218,19,ink)
}
else{
txt('♥',-9,26,92,100,zap?red:gold)
if(!zap){let y=23+28*sin(3.14*K(q?-on:0));b(iv,78,-90,3,y+90);o(gold,80,y,9)}
}
}
}
if(!r){c.globalAlpha=q?1-E(z*3):1;b(ink,-5,-90,10,180);b(ink,-120,-30,240,10)}
c.restore()
})
if(!z){
for(let x=-15;x<360;x+=75)b('#dac1a249',x,427,39,2)
p(ink,'0 451Q49 433 189 445T370 435V462H0')
}
c.restore()
}
function draw(c,t,w,h){
let a=clip||town,i=t<8?min(2,max(0,Math.floor((t-1)/2.3))):3,
u=i==3?t-8:t-1-i*2.3,j=[0,3,6,13+a.length][i],z=E(u*2.6)*E(((i==3?4.6:2.25)-u)*2.6)
scene(c,t,w,h,a,27+3.4*E((t-11.9)/2),j,z,t<9.45?-K((t-9)*2.23):E((t-9.45)*4),true)
c.save();c.translate(w/2,h/2);c.scale(w/360,h/450)
if(z>.75){
c.globalAlpha=4*z-3;b('#0c1126ee',-180,110,360,115)
txt(i==3?a.at(-1)[0]:cast[j][2],0,139,22,300,gold)
if(i<3)wrap(cast[j][3],180,17,330,32,iv)
}
c.restore()
}
function sound(rate,live=false,bird=true,first=true){
let a=new AudioBuffer({sampleRate:rate,length:14*rate,numberOfChannels:1}),x=a.getChannelData(0),s=9,l=0
for(let i=0;i<x.length;i++){
let t=i/rate,u=t-1.7,r=t-12.6
l+=.07*((s=s*16807%2147483647)/1073741824-1-l)
x[i]=K(t*3)*K(14-t)*(.012*sin(628*t)+.014*sin(1258*t)+sin(.2244*t)**4*(.025*sin(1570*t+3*sin(t))+.018*sin(1870*t)+l*(.1+.08*sin(19*t)))+
(!live||first&&up(0,h)?u>0&&u<1?.034*(sin(814*u)+l)*exp(-19*u)+.032*sin(2880*u+216*u*u)*exp(-7*u):0:0)+
(!live||bird&&h>=29&&h<31?r>0&&r<.6?.039*sin(12300*r+350*sin(9*r))*sin(10.47*r)**2:0:0))
}
return a
}
window.AWAKE={seconds:14,sound,draw}
function quiet(){
clearTimeout(loop);G.close(ac);ac=null;U.textContent='sin sonido'
}
U.onclick=()=>{
if(ac)return quiet()
try{
ac=new AudioContext();ac.resume()
let bird=true,first=true
function play(){
let a=ac.createBufferSource()
a.buffer=sound(24000,true,bird,first);first=false;if(h>=29&&h<31)bird=false
a.connect(ac.destination);a.start()
loop=setTimeout(play,15000)
}
play()
U.textContent='con sonido'
}catch{quiet()}
}
function paint(){
clearTimeout(timer);cancelAnimationFrame(raf)
if(document.hidden||busy||!D.hidden)return
let t=now(),u=calm.matches?2:t-begin,v=calm.matches?2:t-click,r=town[sel-14]
scene(C.getContext('2d'),t,1080,1350,town,h,sel,sel<0?0:E(u*1.6),click?v<.22?-rope-(1-rope)*v/.22:E((v-.22)*1.5):-rope||r?.[2]||+lit.has(sel))
if(u<.66||v<.92)raf=requestAnimationFrame(paint)
else if(sel>=0&&sel<14&&!calm.matches)timer=setTimeout(paint,108)
}
function btn(s,f,i){
let e=document.createElement('button')
e.onclick=f
if(i==null){A.append(e);e.textContent=s}
else{
V.append(e);e.setAttribute('aria-label',s)
let [x,y]=spots[i];e.style.left=x/3.6+'%';e.style.top=y/4.5+'%'
}
return e
}
function open(i=-1){
sel=i;rope=click=0;begin=now();C.onclick=C.onpointerdown=C.onpointerup=null;C.style.touchAction=''
D.hidden=true;M.hidden=false;ui()
}
function time(){
let d=new Date(Date.now()-(fake||0))
h=d.getHours()+d.getMinutes()/60
if(h<19)h+=24
return d
}
function ui(){
$('#clock')?.remove();A.replaceChildren();V.replaceChildren()
let r=town[sel-14],s=town.at(-1)[0],d=time()
if(sel<0){
Y.before(Object.assign(document.createElement('time'),{id:'clock'}))
$('#clock').textContent=d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})
Y.textContent=bad||(fake?'de visita · ':'')+(h>=32?'aquí ya es de día':up(0,h)?"sigues en vela. quien hace el pan también.":'toca una luz')
cast.forEach(([,,n],i)=>{if(up(i,h))btn(n,()=>open(i),i)})
town.forEach(([n],i)=>btn(n,()=>open(i+14),i+14))
btn(s+' · su ventana',()=>open(13+town.length))
if(h>=32||fake)btn(fake?'mi hora':'ir a las 3 a. m.',()=>{
if(fake)fake=0
else fake=Date.now()-d.setHours(3,10,0,0)
bad='';ui()
})
}else{
let dark=r&&!r[2]&&!lit.has(sel)
Y.textContent=r?r[0]+(dark?'':' · '+r[1]):cast[sel].slice(2).join(' · ')
if(dark){
let pull=()=>{
if(click)return
click=now();paint()
setTimeout(()=>{if(town[sel-14]==r&&click&&D.hidden){lit.add(sel);ui()}},calm.matches?0:900)
}
btn('tira del cordón',pull)
C.style.touchAction='none'
C.onpointerdown=e=>{
if(!e.isPrimary||e.button||click)return
C.setPointerCapture(e.pointerId)
C.onpointermove=m=>{
if(m.pointerId==e.pointerId&&!calm.matches){rope=.5*K((m.clientY-e.clientY)/50);paint()}
}
C.onpointerup=()=>{C.onpointermove=null;pull()}
C.onpointercancel=()=>{C.onpointermove=null;rope=0;paint()}
}
}
btn('pueblo',()=>open())
if(!dark){C.onpointerup=C.onpointerdown=null;C.style.touchAction='';C.onclick=()=>open()}
}
paint()
}
setInterval(()=>{
if(!D.hidden||document.hidden)return
let old=h,d=time()
if(sel<0&&$('#clock'))$('#clock').textContent=d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})
if(sel<0&&Math.floor(h)!=Math.floor(old)){
let i=document.activeElement
ui()
if(!i.isConnected)[...document.querySelectorAll('nav button,aside button')].find(b=>b.ariaLabel==i.ariaLabel&&b.textContent==i.textContent)?.focus({preventScroll:true})
}
},30000)
let add
function fresh(){
file=null;box.hidden=true;info.textContent='';F.textContent='en video'
}
D.oninput=fresh
function edit(m){
if(add!==m)H.checked=m
$('#clock')?.remove();add=m;fresh();quiet();A.replaceChildren();M.hidden=C.parentNode.hidden=true;D.hidden=false
Y.textContent=m?'este enlace comparte todas las ventanas, incluidos los mensajes anteriores. para compartir solo la tuya, empieza otro pueblo.':'una ventana para ti'
btn('volver',()=>{C.parentNode.hidden=false;open(sel)})
if(m)btn('empezar otro pueblo',()=>edit(false))
N.focus()
}
let more=group.length>0&&group.length<8
if(more)M.textContent='añadir el mío'
M.onclick=()=>edit(more)
function draft(){
let a=[...add?group:[],[N.value.trim(),W.value.trim().replace(/\s+/g,' '),+H.checked]]
if(valid(a))return a
info.textContent=!N.value.trim()||L(N.value.trim()).length>16?'un nombre de hasta 16 letras':!W.value.trim()||L(W.value.trim()).length>100?'una línea de hasta 100 letras':add?'el pueblo está lleno. acorta tu mensaje o empieza otro pueblo.':'un poco más corto para que quepa en el enlace'
}
$('#send').onclick=()=>{
let a=draft()
if(a)G.send(location.origin+'/es/awake/you/#'+G.write(a),{info,box})
}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
F.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!movie)return info.textContent='prueba con el enlace'
clip=draft()
if(!clip)return
busy=D.inert=A.inert=true
try{
let r=await movie({...opt,seconds:14,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=Math.round(p*100)+'%'})
file=new File([r.blob],'awake.mp4',{type:'video/mp4'});F.textContent='enviar o guardar'
}catch{F.textContent='reintentar'}
finally{busy=D.inert=A.inert=false;clip=null}
}
G.nap(()=>{cancelAnimationFrame(raf);clearTimeout(timer);quiet()},()=>{if(D.hidden)ui()})
$('header').after($('footer'))
window.onhashchange=()=>location.reload()
open()
})()
