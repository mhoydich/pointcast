/* A jar of marbles, one for every day since something: since they met, since they came home, without a cigarette, with the dog. A scoop pours them, a few of the days are gold and have a line, and tomorrow there is one more. Past 6,500 days a marble is a week, and it says so on the label: pointcast.xyz/jar/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,C=$('canvas'),D=$('dialog'),A=$('#go'),B=$('#now'),Y=$('#say'),U=$('#dates'),P=$('select'),S=$('section'),W=$('textarea'),[N,H]=D.querySelectorAll('input'),I=$('#status'),R=$('#film'),box=$('#link'),calm=matchMedia('(prefers-reduced-motion:reduce)'),
{min,max,sin,cos,PI,abs,sqrt,floor,ceil,exp}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
labels=['desde que nos conocimos','contigo','en esta casa','sin fumar','de ser tu hermana','en el mismo equipo','desde que llegaste a casa','con el perro'],
colors=['157979','2772bc','a33b65','bc6622','577937','6f4c9a','edb126','dc4236'],
iso=n=>new Date(n*864e5).toISOString().slice(0,10),
date=n=>new Date(n*864e5).toLocaleDateString('es-MX',{timeZone:'UTC',month:'short',day:'numeric',year:'numeric'})
function today(){
let d=new Date
return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5
}
function day(s){
let n=Date.parse(s)/864e5
if(!Number.isInteger(n)||iso(n)!=s)throw 'elige un día en el calendario.'
if(n>today()+2)throw "ese día todavía no llega. prueba con hoy o un día anterior."
return n
}
function check(a){
let ok=(s,n)=>typeof s=='string'&&G.letters(s).length<=n
if(!Array.isArray(a)||a.length!=5)throw 0
let [s,l,j,m,d]=a
if(!ok(s,10)||!ok(l,24)||!l.trim()||!ok(m,100)||!Number.isInteger(j)||j<0||j>5||!Array.isArray(d)||d.length>5)throw 'una etiqueta de hasta 24 letras y una última línea de hasta 100.'
let x=day(s)
for(let p of d){
if(!Array.isArray(p)||p.length!=2||!ok(p[0],10)||!ok(p[1],60)||!p[1].trim())throw 'dedícale a cada día especial una línea de hasta 60 letras.'
if(day(p[0])<x)throw 'esa canica es de antes del primer día.'
}
if(new Set(d.map(p=>p[0])).size<d.length)throw 'una canica por fecha, por favor.'
d.sort((a,b)=>day(a[0])-day(b[0]))
return a
}
function tile(w,h){
let a=document.createElement('canvas');a.width=w;a.height=h;return a.getContext('2d')
}
function dot(c,f,x,y,r,h=r,a=0){
c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,a,0,7);c.fill()
}
function grad(g,...a){
a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g
}
let glass=colors.map(s=>{
let c=tile(100,100),f='#'+s
dot(c,grad(c.createRadialGradient(36,29,2,50,50,49),'#fffac9',f,'#182135',f,'#120f25'),50,50,49)
dot(c,'#fff7ac88',62,74,27,11,-.55)
dot(c,f+'cc',48,48,39,14,-.61)
dot(c,'#ffffee',29,21,13,6,-.66)
dot(c,'white',51,12,3)
dot(c,'#ffdf8a',75,71,6,4,-.7)
return c.canvas
})
function jar([s,l,j,m,d]){
let n=today()-day(s),unit=n>55000?84:n>6500?7:1,
single=min(n,d.filter(p=>day(p[0])!=today()).length+1),weeks=floor((n-single)/unit),count=n-weeks*(unit-1),
cols=max(7,ceil(sqrt(count*.95))),r=109/cols,
pile=tile(780,780),a=[],stars=[],num=n.toLocaleString('es-MX'),title=(n==1?'día ':'días ')+l,
key=unit==1?'una canica al día':weeks+(unit==7?' semanas':' × 84 días')+' + '+(count-weeks)+(count-weeks==1?' día suelto':' días sueltos')
pile.scale(3,3);pile.translate(-70,-178)
for(let i=0;i<count+cols*3;i++){
let y=floor(i/cols),x=i%cols,u=200+(x-(cols-1)/2)*r*1.93+r*(.4*(y%2-.5)+.16*sin(i*357))
a.push({x:u,y:417-r-y*r*1.69+.18*r*cos(i*86),r:r*(1.06+.08*cos(i*17)),j})
}
let rank=b=>415-b.y+abs(b.x-200)*.17+r*sin(b.x*8)
a.sort((a,b)=>rank(a)-rank(b));a.length=count
if(count)a.push(...a.splice(a.indexOf(a.reduce((u,b)=>u.y<b.y?u:b)),1))
a.forEach((b,i)=>b.t=!i?1.1:i==count-1?7.6:1.46+5.32*(i/max(1,count-2))**.84)
for(let [ds,q] of d.slice().reverse()){
let h=day(ds),k=h==today()?count-1:floor((count-1)*(h-day(s))/max(1,n)),b
for(let i=0;i<count;i++){
let z=a[(k+(k>count/2?-i:i)+count)%count]
if(!z.q){
b??=z
if(stars.every(o=>Math.hypot(o.x-z.x,o.y-z.y)>37)){b=z;break}
}
}
if(!b)b={x:300,y:193,t:7.6}
Object.assign(b,{q,ds,x:max(102,min(298,b.x)),r:max(10,r*1.22),j:7})
stars.unshift(b)
}
if(unit>1){
let l=count-weeks
for(let p of a)if(p.q)l--
for(let i=count-1;l>0;i--)if(!a[i].q){a[i].j=6;l--}
}
return {n,a,stars,num,title,key,m,pile,j,i:0}
}
function scene(c,t,w,h,v,tilt=0,star=null,u=0,live=false){
if(v.n==1&&t>1.3)t+=6.5
let {a,num,title,key,pile,stars,m,j}=v,z=min(w/400,h/(live?680:570)),X=w/2/z,Y=h/2/z,
sun=E((t-7.9)/1.9),milk='#fff6d0',ink='#432938',f='#'+colors[j],n=a.length
c.save();c.translate(w/2,h/2);c.scale(z,z);c.translate(-200,-262)
function b(f,...x){c.fillStyle=f;c.fillRect(...x)}
function o(...x){dot(c,...x)}
function g(y,h,...x){return grad(c.createLinearGradient(0,y,0,h),...x)}
function path(f,s,k){
let p=new Path2D('M'+s)
if(k){c.strokeStyle=f;c.lineWidth=k;c.stroke(p)}
else{c.fillStyle=f;c.fill(p)}
}
function txt(s,y,k,w=340,f=ink){
c.textAlign='center';c.direction=G.way(s);c.font=k+'px Georgia,serif';c.fillStyle=f;c.fillText(s,200,y,w)
}
function glow(x,y,r,f){
o(grad(c.createRadialGradient(x,y,0,x,y,r),f,f.slice(0,7)+'00'),x,y,r)
}
let x=200-X,y=262-Y
b(g(y,440,'#36434e','#e29a70','#96534a'),x,y,2*X,2*Y)
b(g(y,430,'#486f88','#ffcd83','#ffe8ab'),x,y,X-72,434-y)
for(let i=1;i<13;i++)o('#ffeaab55',47+52*cos(i*14),184+59*sin(i),49+i,3)
o(milk,51,202,39)
glow(51,202,133,'#fffaadbd')
for(let i=0;i<30;i++)o('#42594c40',22+80*sin(i),380+58*cos(i*7),22,41,i)
b('#512e34',88,y,15,439-y)
b('#e28953',83,y,5,439-y)
b('#49323a',x,267,X-102,13)
path('#ffd59277','119 102L940 530H426L119 317')
path('#582e3544','119 245L650 499H590L119 276')
b(g(417,262+Y,'#f3be78','#874331','#392434'),x,417,2*X,Y-155)
for(let i=0;i<90;i++)b('#481c2921',x+2*X*(i*37%89)/89,420+i*1.5,70+40*sin(i),.8)
o('#592b3977',282,432,208,15,.044)
glow(321,379,137,'#ffb33266')
if(sun){
c.save();c.globalCompositeOperation='screen'
for(let i=1;i<78;i++){
let x=327+57*sin(i*39),y=329+75*sin(i*11)+23*cos(i)
c.globalAlpha=sun*(.5+.34*sin(i))
o(i%3?f:'#ffe697',x,y,4+i%14,1+i%5,.42+.4*cos(i))
}
c.globalAlpha=sun*.68;glow(332,364,140,'#ffbf57')
pop()
}
function pop(){c.restore()}
let shape='118 131V174Q118 183 97 193Q76 203 76 228V398Q76 431 110 432H290Q324 431 324 398V228Q324 203 303 193Q282 183 282 174V131Z'
path('#fefbc526',shape)
path('#323843aa',shape,7);path('#fff9cebb',shape,3)
o('#453036aa',200,412,117,15)
o('#ffefa0',200,416,110,8)
function ball(c,b,x=b.x,y=b.y,r=b.r){
c.drawImage(glass[b.j],x-r,y-r,r*2,r*2)
}
let stop=0
while(stop<n&&a[stop].t+.18<=t)stop++
if(stop<v.i){pile.clearRect(70,178,260,260);v.i=0}
while(v.i<stop){
let p=a[v.i++]
ball(pile,p)
dot(pile,'#fffdbb'+['00','11','26','48'][v.i*37%7%4],p.x,p.y,p.r*.84)
}
c.drawImage(pile.canvas,70,178,260,260)
for(let i=stop;i<n&&a[i].t<t+.64;i++){
let p=a[i],d=t-p.t,k=K(1+d/.64)
if(n>3600&&i%2&&!p.q&&i<n-1&&d<-.09)continue
ball(c,p,195+(p.x-195)*E((k-.42)/.58)+(11*sin(i*42)+36*k*sin(i*953))*(1-k),62+(p.y-62)*k*k-(d>0?10*sin(PI*d/.18):0))
}
c.save();path('#ffffff01',shape);c.clip(new Path2D('M'+shape))
b(grad(c.createLinearGradient(76,0,324,0),'#24313977','#fffac845','#ffe99000','#fef2c300','#24393455','#ffffcf88'),74,124,260,310)
if(sun){
c.globalCompositeOperation='screen';c.globalAlpha=.62*sun
glow(122,272,144,'#ffb43c')
glow(257,381,119,f)
for(let i=0;i<58;i++)o('#fffac9aa',200+108*sin(i*67),322+91*cos(i*58),.5+i%3)
}
pop()
path('#fffce0aa','95 220Q88 234 89 252V371M90 386Q90 413 113 419',6)
path('#fffcd0ba','307 212Q314 224 314 249V336M304 398Q304 421 257 423',2)
for(let i of [128,136,145]){
o('#57303788',200,i,91,9);o('#fff9c1',200,i-2,91,8);o('#654138',200,i-3,85,6)
}
if(n&&t<8){
c.save()
c.globalAlpha=1-E((t-7)/.55)
c.translate(196,60);c.rotate(-.18-.71*max(tilt,E(t/.68)))
path('#7a3e27','0 0H103V-15H234V-4H117Q100 38 12 24Z')
path('#e8a15e','0 0H101Q93 24 11 18ZM106 -13H225V-8H106')
for(let i=0;i<min(18,n-stop,ceil(18*K(1.04-t/7)));i++)ball(c,a[n-i-1],10+i%6*14,5-floor(i/6)*12,8)
pop()
}
path('#78402b','118 155Q190 163 282 154M118 158Q196 166 282 157',3)
c.save();c.translate(200,172);c.rotate(-.035);c.translate(-200,-172)
b('#58312155',90,152,226,52);b('#ffedc3',87,148,226,51)
o('#966037',98,163,4)
path('#6d3b25','99 163Q93 135 128 150',2)
txt(title,172,'italic 21',195)
txt(key,190,13,210)
pop()
if(sun){
for(let [i,p] of stars.entries()){
c.globalAlpha=E(sun*2-i*.22)
if(!a.includes(p))path('#78402b','283 156Q305 164 300 193',2)
ball(c,p)
c.save();c.translate(p.x+4,p.y-5);c.rotate(.36)
glow(0,0,17,'#ffdf66cf')
path(milk,'0 -10L2 -2L8 0L2 1L0 10L-1 1L-8 0L-1 -2')
pop()
}
c.globalAlpha=sun
glow(194,47,139,'#fff1aeff')
txt(num,96,75,317)
v.low=194;c.shadowColor='#391028';c.shadowBlur=5*z
for(let s of G.fold(m,34)){
txt(s,466,'italic 19',364,milk)
v.low+=20;c.translate(0,20)
}
}
c.restore()
if(star){
c.save();c.translate(w/2,h/2);c.scale(z,z)
let x=(star.x-200)*(1-u),y=(star.y-262)*(1-u)-47*sin(u*PI)
c.translate(x,y);c.rotate(5*u);ball(c,star,0,0,star.r+56*u)
c.restore()
}
}
let v,clip,bank,ac,movie,busy,file,frame,start,drag,tilt=0,state=0,star,when,stamp
function sound(rate,d=clip||v){
let b=new AudioBuffer({sampleRate:rate,length:rate*12,numberOfChannels:2}),s=71
function rnd(){return (s=s*16807%2147483647)/2147483647}
let last=-1
for(let [i,p] of d.a.entries()){
if(p.t-last<(rate==16000 ? .13 : .025)&&i<d.a.length-1)continue
last=p.t+.047*rnd()-.019
let f=(1920-1190*i/d.a.length)*(.59+.84*rnd()),a=i==0||i==d.a.length-1?.19:.049+.11*rnd()**2,gap=.028+.052*rnd()
for(let j=0;j<2;j++){
let x=b.getChannelData(j)
for(let k=0;k<rate*.23;k++){
let t=k/rate,u=2*PI*t*f,h=t-gap
x[k+Math.round(p.t*rate)]+=1.21*a*(.79+(p.x/400-.5)*(j?1:-1))*K(t*1300)*(exp(-130*t)*(sin(u)+.67*sin(u*2.38)+2*(rnd()-.5))+.33*exp(-32*t)*sin(11731*t)+.6*exp(-37*t)*sin((3670-1950*i/d.a.length)*t)+(h>0?.63*exp(-180*h)*(sin(h*17760)+sin(h*8300)+rnd()-.5):0))
}
}
}
return b
}
window.JAR={seconds:12,draw:(c,t,w,h)=>scene(c,t,w,h,clip||v),sound}
function hush(){G.close(ac);ac=null}
function warm(){
if(!bank)bank=sound(16000,v)
}
function paint(){
cancelAnimationFrame(frame)
if(document.hidden||busy||G.reading())return
let t=state==0?0:state==2?12:now()-start
let u=star?calm.matches?1:E((now()-when)/.58):0
scene(C.getContext('2d'),t,C.width,C.height,v,tilt,star,u,true)
if(star&&u==1){
G.bigger(date(day(star.ds))+'\n'+star.q);star=null;return
}
if(state==1&&t>=(v.n==1?3.5:10)){
state=2
hush()
let s=v.num+' '+v.title+'. '+v.key+'. '+v.m
Y.className='done';Y.textContent=s;C.setAttribute('aria-label',s)
U.replaceChildren()
for(let p of v.stars){
let b=document.createElement('button')
b.textContent=date(day(p.ds));b.setAttribute('aria-label','abre la canica del '+b.textContent)
b.onclick=()=>choose(p);U.append(b)
}
A.hidden=false;A.textContent='leer'
}
if(state==1||star)frame=requestAnimationFrame(paint)
}
function fitFoot(){
let f=$('footer'),h=C.clientHeight,z=min(C.clientWidth/400,h/680)
C.style.marginTop=max(0,$('header').offsetTop+$('header').offsetHeight-h/2+z*237)+'px'
f.style.marginTop=-min(f.offsetHeight,h/2-z*(state==2?v.low:176))+'px'
C.style.touchAction=state==2||C.offsetTop>0?'pan-y':'none'
}
let ro=new ResizeObserver(fitFoot)
ro.observe($('footer'));ro.observe($('header'))
function size(){
fitFoot()
let d=min(devicePixelRatio,2,1500/max(innerWidth,innerHeight))
C.width=C.clientWidth*d;C.height=C.clientHeight*d;paint()
}
function pour(skip=false){
if(state)return
refresh()
drag=null;state=1;A.hidden=B.hidden=true
let o=calm.matches||!v.n?12:skip?6.93:0
if(!calm.matches&&v.n)try{
ac=new AudioContext();ac.resume().catch(()=>{})
ac.onstatechange=()=>{if(ac?.state=='interrupted')hush()}
warm()
let s=ac.createBufferSource()
s.buffer=bank;s.connect(ac.destination);s.start(0,o)
}catch{}
start=now()-o;paint()
}
function choose(p){
star=p;when=now();paint()
}
A.onclick=()=>state==2?G.bigger(Y.textContent):pour()
B.onclick=()=>pour(true)
C.onpointerdown=e=>{
if(!e.isPrimary||e.button||drag||state==1)return
C.setPointerCapture(e.pointerId);drag=e
}
C.onpointermove=e=>{
if(e.pointerId==drag?.pointerId&&!state&&!calm.matches){
tilt=K((drag.clientX-e.clientX+drag.clientY-e.clientY)/120);paint()
}
}
C.onpointerup=e=>{
if(e.pointerId!=drag?.pointerId)return
drag=null
if(state==2){
let r=C.getBoundingClientRect(),z=min(r.width/400,r.height/680),x=(e.clientX-r.left-r.width/2)/z+200,y=(e.clientY-r.top-r.height/2)/z+262,
dist=p=>Math.hypot(x-p.x,y-p.y),p=v.stars.slice().sort((a,b)=>dist(a)-dist(b))[0]
if(p&&dist(p)<max(28,22/z))return choose(p)
}
A.click()
}
C.onpointercancel=C.onlostpointercapture=e=>{if(e.pointerId==drag?.pointerId){drag=null;tilt=0;paint()}}
C.onclick=e=>{if(!e.detail)A.click()}
C.onkeydown=e=>{if(['Enter',' ','ArrowDown'].includes(e.key)){e.preventDefault();if(!e.repeat)A.click()}}
let a
try{a=check(G.read())}catch{
if(location.hash||location.pathname.includes('/you/'))Y.textContent="falta parte del enlace. igual hay regalo."
let d=today()
a=[iso(d-4212),labels[0],0,'me acuerdo del primero.',[[iso(d-3199),'el día que llovió dentro de la tienda de campaña.'],[iso(d-1432),'primer departamento. sin refri.'],[iso(d),'hoy.']]]
}
function refresh(){
if(stamp==today())return
if(stamp!=null)Y.textContent=''
tilt=0;stamp=today();v=jar([iso(min(stamp,day(a[0]))),...a.slice(1,4),a[4].filter(p=>day(p[0])<=stamp)]);bank=star=null;state=0;hush()
U.replaceChildren()
A.hidden=false;A.textContent=v.n?'echa los días':'abre el frasco'
B.hidden=v.n<2
C.setAttribute('aria-label',v.title+'. '+A.textContent)
setTimeout(warm,80);paint()
}
let pick=0
H.value=labels[0]
for(let s of ['laguna','azul','rosa','miel','hoja','violeta'])P.add(new Option(s))
function fresh(){
file=null;I.textContent='';box.hidden=true;R.textContent='en video'
$('#add').hidden=S.children.length>=5
}
D.oninput=fresh
$('#pick').onclick=()=>{H.value=labels[++pick%8];fresh()}
$('#add').onclick=()=>{
let e=document.createElement('div')
e.innerHTML='<input type="date" aria-label="día especial"><input dir="auto" placeholder="ese día · 60 letras" aria-label="ese día"><button aria-label="quitar día">×</button>'
S.append(e);fresh()
e.lastChild.onclick=()=>{e.remove();fresh()}
e.firstChild.focus()
}
G.fit(D)
let elapsed
$('#make').onclick=()=>{
elapsed=now()-start
ac?.suspend().catch(()=>{});drag=star=null;tilt=0
N.max=iso(today());D.showModal()
}
$('#back').onclick=()=>D.close()
D.oncancel=e=>{if(busy)e.preventDefault()}
document.addEventListener('close',e=>{
if(e.target==D&&state==1){start=now()-elapsed;ac?.resume().catch(()=>{})}
paint()
},true)
function draft(){
try{
let d=check([N.value,H.value.trim(),P.selectedIndex,W.value.trim(),Array.from(S.children,e=>[e.firstChild.value,e.children[1].value.trim()]).filter(([s,m])=>s||m)])
if([d[0],...d[4].map(p=>p[0])].some(s=>day(s)>today()))throw "ese día todavía no llega. prueba con hoy o un día anterior."
if((location.origin+'/es/jar/you/#'+G.write(d)).length>=1100)throw 'un poco más corto para que quepa en el enlace, por favor.'
return d
}catch(e){I.textContent=e||'revisa las fechas';I.scrollIntoView({block:'nearest'})}
}
$('#send').onclick=()=>{
let d=draft()
if(d)G.send(location.origin+'/es/jar/you/#'+G.write(d),{info:I,box})
}
const opt={width:1080,height:1350,fps:30,bitrate:4e6}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opt,sound:true})).ok?m.film:false).catch(()=>movie=false)
let filmed
R.onclick=async()=>{
if(file&&filmed!=today())fresh()
filmed=today()
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),30000);return
}
let d=draft()
if(!d)return
if(!movie)return I.textContent=movie===false?'prueba con el enlace':'espera un momento y prueba otra vez'
clip=jar(d);fresh();busy=D.inert=true;R.textContent='0%'
try{
let r=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>JAR.draw(c,t,1080,1350),onProgress:p=>R.textContent=Math.round(100*p)+'%'})
file=new File([r.blob],'days.mp4',{type:'video/mp4'});R.textContent='enviar o guardar'
}catch{fresh();I.textContent='prueba con el enlace'}
finally{clip.pile.canvas.width=0;clip=null;busy=D.inert=false}
}
G.nap(()=>{drag=null;cancelAnimationFrame(frame);hush()},g=>{start+=g;when+=g;refresh();size()})
window.onresize=size;window.onhashchange=()=>location.reload()
refresh();size()
function midnight(){
let d=new Date
setTimeout(()=>{refresh();midnight()},d.setHours(24,0,0,50)-Date.now())
}
midnight()
document.fonts.load('400 18px Jost').then(paint,paint)
})()
