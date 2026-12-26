/* A fridge door with letter magnets. The message climbs up from a heap and clicks into place, with a 3 for an E when the set runs out, and whoever gets it answers with the letters that are there. The door goes back and forth in the link. Every paper on it is a drawing and nothing on it is a real brand: pointcast.xyz/fridge/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,L=G.letters,C=$('canvas'),D=$('dialog'),F=$('form'),Y=$('#say'),A=$('#go'),M=$('select'),W=$('textarea'),I=$('#info'),B=$('#link'),V=$('#film'),O=$('#open'),[one,two,note]=F.querySelectorAll('input'),[pick,inside]=F.querySelectorAll('select'),
{min,max,sin,cos,round,abs,exp,PI,hypot}=Math,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
colors=['#e53931','#00995f','#1678d9','#ffb600','#9342b6','#ff7117'],ink='#23354a',iv='#fff3d4',red=colors[0],
abc='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',url=a=>location.origin+'/es/fridge/you/#'+G.write(a)
function fill(b,s){for(let x of s.split('|'))b.add(new Option(x));return b}
fill(pick,"vuelvo a las seis. come algo.|tú puedes|qué orgullo me das|quién se acabó la leche|feliz año nuevo|te extraño. compra huevos también.|tus calcetines son novios|me gusta vivir contigo")
fill(inside,"pastel|una aceituna|muñeco de nieve|regalo|fideos|solo la luz")
let pins=[0,1,2].map(i=>{
let b=fill(document.createElement('select'),'nada|lista|gato|cohete|casa|boleto|fotos|menú|postal')
b.setAttribute('aria-label','papel '+(i+1));$('#things').append(b);return b
})
let v,a,sel=-1,t=0,raf,start,hand,mode,file,busy,movie,ac,mute,hum,old,motion,swing,words
function pack(){
return a.map(({x,y,r})=>{
let n=round(x)*32768+round(y)*64+round(31+30*r)
return [18,12,6,0].map(i=>abc[n>>i&63]).join('')
}).join('')
}
function arrange(s){
let pool=a.slice(),need=[],rows=[[]],rtl=G.way(s)=='rtl'
for(let w of s.split(' ')){
let l=rows.at(-1),q=L(w)
if(l.length&&l.length+q.length>=11)rows.push(l=[])
if(l.length)l.push(null)
for(let x of q){
if(l.length==11)rows.push(l=[])
let b=pool.find(b=>b.l==x)
if(!b)need.push(x)
else{pool.splice(pool.indexOf(b),1);l.push(b)}
}
}
if(need.length)return 'faltan '+need.join(' ')
pool.forEach(b=>b.y=0)
let h=min(38,224/rows.length)
rows.forEach((l,j)=>l.forEach((b,i)=>{
if(b){b.x=162+(rtl?-1:1)*(i-(l.length-1)/2)*26+2*sin(b.i)
b.y=133+(j-(rows.length-1)/2)*h+3*cos(b.i*4)
b.r=sin(b.i*37+1)*.14}
}))
}
function load(d){
v=d;words=d[6]?'':d[0]
let count={}
a=L(v[0].replaceAll(' ','')+'ETAOINRSUL').map((l,i)=>{
let j=count[l]=(count[l]||0)+1
return {l,i,x:0,y:0,r:0,alt:j>1&&'EWSI'.includes(l)}
})
if(!v[6])arrange(v[0])
else a.forEach((b,i)=>{
let n=0
for(let x of v[6].slice(i*4,i*4+4))n=n*64+abc.indexOf(x)
b.x=n>>15;b.y=n>>6&511;b.r=((n&63)-31)/30
if(b.y&&(b.x<16||b.x>308||b.y<16||b.y>384))throw 0
})
}
function order(){
let q=a.filter(b=>b.y).sort((x,y)=>x.y-y.y),r=[],s=[]
while(q.length){
let y=q[0].y,l=q.splice(0,q.filter(b=>b.y<y+14).length).sort((x,y)=>x.x-y.x)
if(G.way(v[0])=='rtl')l.reverse()
r.push(...l)
s.push(l.map((b,i)=>(i&&abs(l[i-1].x-b.x)>39?' ':'')+b.l).join(''))
}
return [r,s.join(' ')]
}
const hit=(i,n)=>1.3+min(.23,5.3/max(1,n-1))*i
function draw(c,t,w,h,live=false){
let [,papers,k,n,l,m]=v,z=min(w/360,h/450),door=E(t-8.5),
box=(f,x,y,w,h,r=0)=>{
c.fillStyle=f
if(!r||!c.roundRect)return c.fillRect(x,y,w,h)
c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
},
dot=(f,x,y,r,b=r)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,b,0,0,7);c.fill()},
path=(f,s,d=0)=>{let p=new Path2D('M'+s);if(d){c.strokeStyle=f;c.lineWidth=d;c.stroke(p)}else{c.fillStyle=f;c.fill(p)}},
at=(x,y,r=0)=>{c.save();c.translate(x,y);c.rotate(r)},pop=()=>c.restore(),
text=(s,x,y,b=13,w=75,f=ink)=>{c.direction=G.way(s);c.fillStyle=f;c.font='bold '+b+'px Jost,system-ui';c.fillText(s,x,y,w)},
grad=(x,w,...q)=>{let g=c.createLinearGradient(x,0,x+w,0);q.forEach((f,i)=>g.addColorStop(i/(q.length-1),f));return g},
pin=(x,y,f)=>{dot('#34132066',x+1,y+2,8);dot(f,x,y,8);dot('#fff9',x-2,y-3,3,2)}
at(w/2-180*z,h/2-225*z);c.scale(z,z);c.textAlign='center';c.lineCap=c.lineJoin='round'
box('#24393a',-500,-500,1400,1500)
box('#121f26',3,3,354,444,25)
if(door){
box(grad(10,340,'#7e9996',iv,'#ffe8a0','#a4aaa1'),11,12,338,424,22)
box('#fffce4',109,29,142,17,8)
for(let y of [133,284,383]){
path('#abc8bd','18 '+y+'l29 -15h266l29 15')
box(iv,18,y,324,6);box('#749d99',18,y+6,324,2)
}
at(180,273)
if(k!=5)dot('#31213944',3,0,82,10)
if(!k){
box('#ad4930',-68,-43,136,43);dot('#c86648',0,0,68,18)
for(let y of [-8,-22,-42])dot(iv,0,y,69,19)
path('#7d3f2b','0 -42L56 -30V13L0 0Z')
path('#b57243','0 -42V0L-9 19V-23Z')
path('#d5dbb6','0 -42L56 -30L-9 -23Z')
dot(red,-33,-52,8)
}
if(k==1){
box('#76aaa6aa',-38,-99,76,101,17);box(ink,-35,-104,70,15,5)
dot('#688720',1,-17,19,15);dot(red,10,-18,6)
box('#fff9',-30,-79,5,61)
}
if(k==2){
for(let i=0;i<3;i++)dot('white',0,-32-48*i,42-i*8)
for(let x of [-9,9])dot(ink,x,-135,3)
path('#fe691c','0 -129L32 -124L0 -121')
box(red,-28,-109,56,10,4)
}
if(k==3){
box(red,-58,-94,116,94);box('#ff7153',-63,-98,126,22)
box(iv,-8,-98,16,98)
for(let x of [-24,24])dot(iv,x,-107,24,12)
}
if(k==4){
path('#d68144','-54 0L-74 -64H74L54 0Z')
for(let i=-60;i<56;i+=10)path('#ffce71',i+' -54q21 -21 14 0t13 0',4)
box('#a22c2b',-80,-78,160,18,6);text(n,0,-65,14,148,iv)
}else if(n){box(iv,-90,24,180,40);text(n,0,49,17,166)}
pop()
box('rgba(18,26,28,'+.85*(1-door)+')',10,11,340,428,22)
}
if(door==1)return pop()
at(0,0);c.transform(1-door,door*.17,0,1,0,0)
box('#465854',5,5,350,440,26)
box(grad(9,340,'#62837c','#c7e7cf','#e4efd3','#c3dfcb','#71998e'),10,8,340,432,24)
box('#ffffef88',29,12,294,4,2)
dot('#fff8',72,47,23,8);dot('#95b2a7',72,45,23,8)
for(let y of [128,296])box(ink,314,y,28,20,7)
box(grad(318,22,ink,'#fffeeb','#718893','#ffdfac',ink),318,117,22,211,10)
for(let i=0;i<4;i++)box(iv,322+i%2*7,165+(i>>1)*25,5,23)
box('#61352e',320,224,17,33);dot('#354532',329,219,7)
papers.forEach((p,i)=>{
if(!p)return
at(62+i*99,321,.13*sin(6+i*4))
box('#2432394d',-40,-49,87,110)
box(p==5?'#ffa865':iv,-43,-53,86,110)
if(p==1){
for(let j=-19;j<53;j+=19)box('#6fabb9',-40,j,80,.7)
text('COMPRAR',0,-23);text(l,0,-3);text(m,0,16)
}
if(p==2){
path(red,'-31 -23L-9 -8L10 -10L30 -25L27 14Q2 48 -28 16Z',3)
for(let x of [-12,12])dot(ink,x,1,4,7)
path(ink,'-4 9L0 14L6 8M-8 12L-37 6M8 14L38 12',2)
}
if(p==3){
path(red,'-20 16L6 -32L21 18Z',4);dot('#259',5,0,6)
path('#ff8c24','-9 20L-6 42L3 29L11 43L12 21',4)
}
if(p==4){
path('#168252','-27 30V-6H22V33ZM-8 29V11H5V30',4)
path(red,'-33 -6L3 -27L31 -4',5);dot('#fcac00',29,-29,9)
}
if(p==5){text('PASE INDIVIDUAL',0,-13);text('★',0,20,34);text('007231',0,42)}
if(p==6)for(let j=0;j<2;j++){
let y=-14+j*45
box(ink,-37,y-22,74,42)
for(let x of [-16,16]){
dot(x<0?'#faad73':'#ba7150',x,y,15,18)
for(let d of [-6,6])dot(ink,x+d,y-4,2,j?1:4)
dot(ink,x,y+6,j?7:4,4);if(j)dot(red,x,y+10,4,6)
}
}
if(p==7){text('FIDEOS',0,-16,15,80,red);dot(red,0,9,24,11);text('ABIERTO HASTA TARDE',0,39)}
if(p==8){box('#68b8ce',-39,-42,78,68);dot('#ffd157',15,-18,14);box('#207796',-39,3,78,23);path(iv,'-24 12L-4 -16V12');text('¡hola!',0,45)}
pin(0,-47,colors[(p+i)%6]);pop()
})
let [r]=order(),q=a.filter(b=>!b.y)
box('#496666',18,392,324,39,8)
function magnet(b,x,y,d){
let {l,i,alt}=b,f=colors[(i*5+round(2*sin(i)))%6]
at(x,y,d)
if(live&&sel==i)box('#fff9',-14,-16,28,32,5)
if(/^[A-Z0-9]$/.test(l)){
if(alt){
if(l=='E'){c.scale(-1,1);l='3'}
if(l=='S')l='5'
if(l=='W'){c.rotate(PI);l='M'}
if(l=='I'){l='L';dot(f,-2,-13,3);c.scale(.58,.78)}
}
c.font='1000 29px system-ui';c.lineWidth=1.6
for(let j=4;j>=0;j--){
c.fillStyle=c.strokeStyle=j==4?'#18262377':j==3?ink:j==2?f:j?'#fff7':f
c.strokeText(l,0,8+j,21);c.fillText(l,0,8+j,21)
}
}else{
box('#1235',-11,-12,25,30);box(iv,-12,-14,24,29);text(l,0,10,18,23)
c.scale(.49,.49);pin(0,-25,f)
}
pop()
}
if(t>=hit(r.length-1,r.length)+.3)q.slice(0,10).forEach((b,i)=>magnet(b,39+i*31,410,.07*sin(i)))
r.forEach((b,i)=>{
let j=b.i,p=E((t-hit(i,r.length)+.77)/.77),u=1-p,x=b.x,y=b.y
if(live&&motion&&old[j].y){
let f=E((now()-motion)*2.4)
x+=(old[j].x-x)*(1-f);y+=(old[j].y-y)*(1-f)
}
magnet(b,x*p+(175+126*sin(j*39))*u+25*sin(j+1)*sin(p*PI),y*p+(402+17*cos(j*51))*u,b.r*p+sin(j*7)*u*2+(calm.matches&&live?0:.12*sin(39*max(0,t-hit(i,r.length)))*exp(-12*max(0,t-hit(i,r.length)))))
})
pop();pop()
}
function click(d,p,R,j){
for(let i=0;i<R*.13;i++){
let x=i/R
d[p+i]+=.19*(sin((4600+j%8*171)*x)*exp(-86*x)+sin(1481*x)*exp(-47*x)+sin(i*131*i)*exp(-290*x))
}
}
function sound(R){
let b=new AudioBuffer({sampleRate:R,length:R*12,numberOfChannels:1}),d=b.getChannelData(0)
order()[0].forEach((x,i,r)=>click(d,round(R*hit(i,r.length)),R,i))
click(d,round(R*8.5),R,2)
for(let i=0;i<d.length;i++){
let x=i/R
d[i]+=.025*sin(351*x+41*max(0,x-8.5))*K(x*4)*K(12-x)
}
return b
}
window.FRIDGE={seconds:12,draw,sound}
function hush(){G.close(ac);ac=hum=null}
function play(all=false){
if(mute||document.hidden)return
try{
if(!ac){
ac=new AudioContext()
hum=ac.createOscillator()
let g=ac.createGain()
g.gain.value=.026;hum.frequency.value=56;hum.connect(g);g.connect(ac.destination);hum.start()
}
ac.resume().catch(()=>{})
hum.frequency.setTargetAtTime(t>8?64:56,ac.currentTime,.12)
let R=24000,b=ac.createBufferSource()
b.buffer=new AudioBuffer({length:all?R*8:3200,sampleRate:R,numberOfChannels:1})
let d=b.buffer.getChannelData(0)
if(all&&!calm.matches)order()[0].forEach((x,i,r)=>click(d,round(R*hit(i,r.length)),R,i))
else click(d,0,R,sel+1)
b.connect(ac.destination);b.start()
}catch{}
}
$('#mute').onclick=e=>{
mute=!mute;e.target.textContent=mute?'sonido':'silenciar';G.loud(!mute)
if(mute)hush();else play()
}
function ui(){
let open=t>8
O.textContent=open?'cerrar':'abrir'
A.hidden=t>=8;A.disabled=!!start;$('#tools').hidden=t<8
for(let b of [M,$('#put'),$('#help')])b.disabled=open
M.replaceChildren(...a.map(b=>new Option(b.l+(b.y?'':' · cajón'))))
M.selectedIndex=sel;if(sel<0)M.add(new Option('mover','',false,true))
let s=open?inside.options[v[2]].text+' '+v[3]:[words||order()[1],...v[1].filter(Boolean).map(i=>pins[0].options[i].text+(i==1?' '+v[4]+' '+v[5]:''))].join('. ').replace(/([.!?])\. /g,'$1 ')
C.setAttribute('aria-label',t?s:'despierta los imanes')
let left=a.filter(b=>!b.y).length
Y.textContent=t>=8?s+(!open&&left>10?' · '+left+' en el cajón. elige en «mover».':''):''
}
function paint(){
cancelAnimationFrame(raf)
if(busy||document.hidden)return
if(start){
t=calm.matches?8:min(8,now()-start)
if(t>=hit(order()[0].length-1,order()[0].length)+.55){t=8;start=0;ui()}
}
if(motion&&now()-motion>.44)motion=0
let u=swing&&!calm.matches?K((now()-swing)*1.5):1
if(u==1)swing=0
draw(C.getContext('2d'),swing?t==8?9.5-u:8.5+u:t,C.width,C.height,true)
if(start||motion||swing)raf=requestAnimationFrame(paint)
}
function size(){
C.width=C.clientWidth*2;C.height=C.clientHeight*2;paint()
}
A.onclick=()=>{
if(t||start)return
play(true);A.disabled=true;start=now();paint()
}
O.onclick=()=>{hand=null;swing=now();t=t>8?8:10;play();ui();paint()}
function move(b,x,y){
b.x=min(308,max(16,x));b.y=min(384,max(16,y))
}
function push(x,y){
words=''
let b=a[sel]
b.r=(b.r*.7+.01*(x-b.x))*.9
b.r=K(b.r+.5)-.5
move(b,x,y)
for(let q of a)if(q!=b&&q.y){
let i=q.x-x,j=q.y-y,d=hypot(i,j)
if(d<24)move(q,x+24*(d?i/d:1),y+24*j/(d||1))
}
paint()
}
function point(e){
let r=C.getBoundingClientRect(),s=min(r.width/360,r.height/450)
return [(e.clientX-r.left-r.width/2)/s+180,(e.clientY-r.top-r.height/2)/s+225]
}
C.onpointerdown=e=>{
if(t!=8||swing||!e.isPrimary||e.button)return
let [x,y]=point(e),b=y>390?a.filter(b=>!b.y).slice(0,10)[round((x-39)/31)]:a.filter(b=>b.y&&hypot(x-b.x,y-b.y)<max(21,22/min(C.clientWidth/360,C.clientHeight/450))).sort((b,c)=>hypot(x-b.x,y-b.y)-hypot(x-c.x,y-c.y))[0]
if(!b)return
C.setPointerCapture(e.pointerId);sel=b.i;hand=e.pointerId;paint()
}
C.onpointermove=e=>{
if(hand!=e.pointerId)return
let [x,y]=point(e),b=a[sel]
if(y<390)push(x,y-(e.pointerType=='touch'?34:0))
}
C.onpointerup=C.onlostpointercapture=e=>{
if(hand!=e.pointerId)return
hand=null
if(point(e)[1]>392&&e.type=='pointerup'&&a[sel].y){words='';a[sel].y=0}
play();ui();paint()
}
C.onclick=e=>{
if(!t)A.click()
else if(t>=8&&!swing){
let [x,y]=point(e)
if(t>8||!e.detail||x>318&&x<354&&y>105&&y<342)O.click()
}
}
M.onchange=()=>{
if(M.selectedIndex>=a.length)return
sel=M.selectedIndex
if(!a[sel].y)push(155,245)
C.focus();ui();paint()
}
$('#put').onclick=()=>{if(sel>=0){words='';a[sel].y=0;sel=-1;ui();paint();play()}}
C.onkeydown=e=>{
if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)C.click()}
let j=['ArrowLeft','ArrowUp','ArrowRight','ArrowDown'].indexOf(e.key)
if(t!=8||j<0)return
e.preventDefault()
if(sel<0)sel=0
let b=a[sel]
push((b.y?b.x:155)+[-6,0,6,0][j],(b.y||245)+[0,-6,0,6][j]);ui()
}
const cut=s=>s.trim().normalize().replace(/\s+/g,' ').replace(/[a-z]/g,x=>x.toUpperCase())
function valid(d){
let [s,p,k,n,l,m,r]=d
return Array.isArray(d)&&d.length==7&&typeof s=='string'&&s&&s==cut(s)&&L(s).length<=60&&Array.isArray(p)&&p.length==3&&p.every(i=>Number.isInteger(i)&&i>=0&&i<9)&&Number.isInteger(k)&&k>=0&&k<6&&[n,l,m].every(x=>typeof x=='string'&&L(x).length<=24)&&typeof r=='string'&&(!r||r.length==4*(L(s.replaceAll(' ','')).length+10)&&/^[\w-]+$/.test(r))&&url(d).length+(r?0:Math.ceil(16*(L(s.replaceAll(' ','')).length+10)/3)+1)<1200
}
function fresh(){I.textContent='';B.hidden=true;file=null;V.textContent='en video'}
F.oninput=fresh
pick.onchange=()=>{W.value=pick.value;fresh()}
pick.onchange()
let saved=W.value
function edit(i){
D.setAttribute('aria-label',['haz uno','escribe con estos imanes','devolver la puerta'][i])
hush();hand=null;mode=i;fresh()
for(let b of F.querySelectorAll('section'))b.hidden=!!i
W.hidden=i==2;W.value=i?'':saved
$('#send').hidden=V.hidden=i==1
$('#look').hidden=i==2;$('#look').textContent=i?'escribir':'ver'
D.showModal()
}
$('#make').onclick=()=>edit(0)
$('#help').onclick=()=>edit(1)
$('#reply').onclick=()=>{
let s=order()[1]
if(!s)return Y.textContent='primero pon unas letras'
edit(2);I.textContent=s
}
G.fit(D)
$('#close').onclick=()=>D.close()
D.onclose=()=>{if(!mode)saved=W.value}
D.oncancel=e=>{if(busy)e.preventDefault()}
function draft(){
let d=mode?[...v.slice(0,6),pack()]:[cut(W.value),pins.map(b=>b.selectedIndex),inside.selectedIndex,note.value,one.value,two.value,'']
if(!mode&&(d[4].trim()||d[5].trim())&&!d[1].includes(1)){
let j=d[1].indexOf(0)
if(j<0)return void(I.textContent='elige una lista para las compras')
d[1][j]=1
}
if(d.join('').length<1200&&valid(d))return d
I.textContent='de 1 a 60 letras, 24 por nota. ¿un poco menos?'
}
$('#look').onclick=()=>{
if(mode){
let s=cut(W.value)
if(!s||L(s).length>60)return I.textContent='de 1 a 60 letras'
old=a.map(b=>b.y?{...b}:{x:170,y:410})
let e=arrange(s)
if(e)return I.textContent=e
words=s;motion=calm.matches?0:now();sel=-1;D.close();play()
}else{
let d=draft()
if(!d)return
D.close();load(d);sel=-1;t=0;start=motion=swing=0;A.disabled=false;A.click()
}
ui();paint()
}
F.onsubmit=e=>{
e.preventDefault()
if(mode==1)return $('#look').click()
let d=draft()
if(d)G.send(url(d),{info:I,box:B})
}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m}).catch(()=>{})
V.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let b=document.createElement('a')
b.href=URL.createObjectURL(file);b.download=file.name;b.click()
setTimeout(()=>URL.revokeObjectURL(b.href),60000);return
}
let d=draft()
if(!d)return
if(!movie)return I.textContent='prueba con el enlace.'
let was=[a,v,words]
busy=F.inert=true;fresh()
try{
load(d)
let r=await movie.film({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>V.textContent=round(p*100)+'%'})
file=new File([r.blob],'fridge.mp4',{type:'video/mp4'});V.textContent='enviar el video'
}catch{fresh();I.textContent='prueba con el enlace.'}
finally{[a,v,words]=was;busy=F.inert=false;paint()}
}
load(['VUELVO A LAS SEIS. COME ALGO.',[1,2,6],0,'el pedazo grande es para ti','leche','un limón',''])
if(location.hash||location.pathname.includes('/you'))try{
let d=G.read()
if(!valid(d))throw 0
let was=[a,v,words]
try{load(d)}catch{[a,v,words]=was;throw 0}
}catch{Y.textContent="falta parte del enlace. igual hay regalo."}
G.nap(()=>{hand=null;cancelAnimationFrame(raf);hush()},g=>{if(start)start+=g;size()})
new ResizeObserver(size).observe(C);onresize=size;onhashchange=()=>location.reload()
size()
})()
