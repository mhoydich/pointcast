/* A treasure hunt for a house on a rainy day. Three to eight clues, a secret word on a paper slip at each place, and a map that draws itself as the words are found. It prints the slips to cut out, and how far each child is stays on their own phone: pointcast.xyz/hunt/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,L=G.letters,C=$('canvas'),D=$('dialog'),F=$('form'),A=F.elements[0],Y=$('main p'),I=$('#status'),B=$('#link'),S=$('section'),Z=$('textarea'),R=$('#film'),
{sin,cos,min,max,PI}=Math,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
split=s=>s.split('|'),calm=matchMedia('(prefers-reduced-motion:reduce)'),
sets=[
"mira debajo de la cobija de tu cama.|zapato/sol/busca un zapato. ¿hay un pie adentro? prueba con el otro.|almohada/gato/¿dónde duerme tu mejilla?|libro/abeja/¿adónde van los cuentos cuando los cierras?|sofá/zorro/¿dónde nos sentamos para darnos un abrazo?",
"mira debajo de tu almohada. cuidado con los sueños.|sofá/luna/mis cojines coleccionan lo que pierden tus bolsillos.|zapato/río/tengo lengua. solo salgo con mi gemelo.|toalla/perla/cuanto mejor hago mi trabajo, más me mojo.|libro/ballena/un mundo entero sostenido por un lomo.|bolsillo del abrigo/concha/un cuarto para una mano, con abrigo incluido.|silla/isla/cuatro patas y un respaldo. acércame a la mesa.",
"debajo de la cobija de tu cama. comparte el botín.|libro/galeón/tengo hojas y no me crece nada. prueba con la última.|zapato/brújula/mi suela y yo vamos a todas partes. busca en el izquierdo.|silla/pelícano/un lugar en la mesa. mira donde irían tus rodillas.|almohada/laguna/cada noche me cae una cabeza encima. por ahora, ni una queja.|bolsillo del abrigo/delfín/el abrigo tiene un departamento para guantes perdidos.|sofá/capitán/me trago monedas y organizo noches de cine. levanta un cojín.|toalla/ancla/me quedo colgada esperando a que alguien salga del baño.|calcetín/sirena/un saco de dormir para cinco. el más grande entra primero."
]
let v,n,key,tries,hints,t,raf,file,movie,busy,draft
function fill(){
let [a,...b]=split(sets[$('select').selectedIndex])
Z.value=a;S.replaceChildren()
b.forEach(s=>row(...s.split('/')))
}
function row(place='',word='',clue=''){
let b=document.createElement('fieldset')
S.append(b)
b.innerHTML='<legend>pista '+S.children.length+'</legend>'
for(let [p,x] of [['pista · 80',clue],['palabra secreta',word],['esconder en',place]]){
let a=document.createElement(p[1]=='i'?'textarea':'input')
a.placeholder=p;a.setAttribute('aria-label',p);a.dir='auto';a.value=x
if(a.tagName=='INPUT'){
let l=document.createElement('label')
l.textContent=p;l.append(a);b.append(l)
}else b.append(a)
}
more.disabled=S.children.length==8;less.disabled=S.children.length==3
}
const clean=s=>s.normalize('NFD').toLowerCase().replace(/[\p{M}\s]/gu,''),
ok=(s,l)=>typeof s=='string'&&s.trim()&&L(s).length<=l,
valid=a=>Array.isArray(a)&&a.length>=4&&a.length<=9&&ok(a[0],60)&&a.slice(1).every(r=>Array.isArray(r)&&r.length==2&&ok(r[0],80)&&ok(r[1],16)&&clean(r[1]))
function closeEnough(a,b){
if(a==b)return true
let x=L(a),y=L(b)
if(y.length<6||Math.abs(x.length-y.length)>1)return false
let i=0
while(x[i]==y[i])i++
if(x.length==y.length&&x[i]==y[i+1]&&x[i+1]==y[i]&&x.slice(i+2).join('')==y.slice(i+2).join(''))return true
return x.slice(i+ +(x.length>=y.length)).join('')==y.slice(i+ +(y.length>=x.length)).join('')
}
const url=a=>location.origin+'/es/hunt/you/#'+G.write(a)
function get(printing=false){
let a=[Z.value.trim()],q=$('aside')
q.textContent='recorta los papelitos. los escondites te los guardas para ti.'
for(let b of S.children){
let [c,w,h]=Array.from(b.querySelectorAll('textarea,input'),x=>x.value.trim())
if(!ok(c,80)||!ok(w,16)||!clean(w))return fail('revisa la pista '+a.length+'. hasta 80 letras y una palabra secreta de 1 a 16.')
let d=document.createElement('div')
d.innerHTML='<b></b><i></i>'
d.firstChild.textContent=a.length+' · '+w
d.lastChild.textContent=h
q.append(d)
if(printing&&!ok(h,38))return fail('busca para el papelito '+a.length+' un escondite. hasta 38 letras.')
a.push([c,w])
}
q.append('esconde también el tesoro. '+a[0])
if(!valid(a))return fail('deja un tesoro. hasta 60 letras.')
if(a.join().length>2500||url(a).length>=2500)return fail('un poco más corto para que quepa en el enlace, por favor.')
return a
}
function fail(s){
I.textContent=s
let i=s.match(/(?:pista|papelito) (\d+)/)
if(i){
let b=S.children[i[1]-1]
b.scrollIntoView({block:'center'})
b.firstChild.textContent=s
b.oninput=()=>b.firstChild.textContent='pista '+i[1]
}
}
function fresh(){B.hidden=true;file=null;fail('');R.textContent='en video'}
D.oninput=fresh
$('select').onchange=fill
more.onclick=()=>{row();fresh();S.lastChild.querySelector('textarea').focus()}
less.onclick=()=>{S.lastChild.remove();more.disabled=false;less.disabled=S.children.length==3;fresh()}
make.onclick=()=>{window.speechSynthesis?.cancel();D.showModal();D.scrollTop=0}
leave.onclick=()=>D.close()
G.fit(D)
paper.onclick=()=>{if(get(true))window.print()}
send.onclick=()=>{let a=get();if(a)G.send(url(a),{info:I,box:B})}
function load(){
let a
if(location.hash||location.pathname.includes('/you'))try{
a=G.read()
if(!valid(a)||url(a).length>=2500)throw 0
make.hidden=true
}catch{bad.textContent="falta parte del enlace. igual hay regalo.";a=get()}
v=a||get();n=0
let r=9
for(let x of G.write(v))r=Math.imul(r,31)+x.charCodeAt()
key='hunt.'+r
try{
let i=+localStorage.getItem(key)
if(Number.isInteger(i)&&i>0&&i<v.length)n=i
}catch{}
paint()
}
function show(){
tries=hints=0;bird.hidden=true;Y.textContent='';A.value=''
let done=n==v.length-1
if(done)make.hidden=false
F.hidden=done
$('small').textContent=done?'tesoro':'pista '+(n+1)+' de '+(v.length-1)
$('h1').textContent=done?v[0]:v[n+1][0]
hear.hidden=!window.speechSynthesis||!window.SpeechSynthesisUtterance
start.hidden=!done
if(done){
$('main').append(start)
start.textContent='volver a jugar'
if(!calm.matches)$('h1').animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],550)
}
if(!done){
A.placeholder='palabra del papelito '+(n+1)
A.setAttribute('aria-label',A.placeholder)
if(!location.hash&&!location.pathname.includes('/you'))Y.textContent='prueba · el papelito dice '+v[n+1][1]
}
}
hear.onclick=()=>{
speechSynthesis.cancel()
let u=new SpeechSynthesisUtterance($('h1').textContent)
u.rate=.85
u.onerror=e=>{if(e.error=='voice-unavailable')hear.hidden=true}
speechSynthesis.speak(u)
}
bird.onclick=()=>{
let a=L(v[n+1][1].replace(/\s/g,''))
Y.textContent='el loro dice “'+a.slice(0,++hints).join('')+'”'
bird.hidden=hints>=a.length
}
function save(){try{localStorage.setItem(key,n)}catch{bad.textContent='deja esta pestaña abierta. este navegador no puede guardar dónde te quedaste.'}}
document.fonts.load('400 17px Jost').then(paint,paint)
C.onclick=()=>{if(!opened&&!t)start.click()}
start.onclick=()=>{
if(opened){
window.speechSynthesis?.cancel();n=0;save();hear.hidden=true
$('h1').textContent=$('small').textContent=''
}
opened=false;play(1);start.hidden=true;t=now();paint()
}
F.onsubmit=e=>{
e.preventDefault()
if(t||F.hidden||!clean(A.value))return
let s=A.value.trim(),w=clean(v[n+1][1])
if(!closeEnough(clean(s),w)&&!closeEnough(clean(s.replace(/^([1-8])\s*·\s*/,(_,i)=>+i==n+1?'':_)),w)){
Y.textContent=++tries<2?'prueba otra vez con esa palabra.':'vuelve a mirar el papelito '+(n+1)+'.'
bird.hidden=tries<2;if(!bird.hidden)hints=0;A.select();if(tries>=2){A.blur();bird.scrollIntoView({block:'nearest'})}return
}
A.blur();n++;save();play(n+1)
F.hidden=bird.hidden=hear.hidden=true
window.speechSynthesis?.cancel();Y.textContent='¡lo encontraste!'
t=now();paint()
}
let tile=C.cloneNode(),c=tile.getContext('2d'),ink='#47302a',red='#b93425',sea='#34767b',paperColor='#ffebbb',gold='#e4a344',cream='#fff7da'
function at(x,y,r=0,s=1){c.save();c.translate(x,y);c.rotate(r);c.scale(s,s)}
function pop(){c.restore()}
function box(f,...a){c.fillStyle=f;c.fillRect(...a)}
function dot(f,x,y,w,h=w){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()}
function path(f,s,w=1,l=ink){
let p=new Path2D('M'+s)
if(f){c.fillStyle=f;c.fill(p)}
if(w){c.lineWidth=w;c.strokeStyle=l;c.stroke(p)}
}
function text(s,y,n,f=ink){
c.fillStyle=f;c.textAlign='center';c.font='italic bold '+n+'px Georgia,serif';c.fillText(s,0,y)
}
function parrot(){
path(sea,'-6 3L-22 55L-7 44L5 5')
path(red,'-15 21Q-16 -3 -11 -17C-7 -39 26 -27 15 -8Q20 32 -15 21')
dot(cream,8,-14,9)
dot(ink,10,-15,2.6)
path(gold,'15 -20Q30 -17 23 -5L14 -11ZM-2 -5Q-24 -11 -25 26Q3 17 -2 -5')
path(sea,'-19 2L-31 32Q-12 22 -9 5Z')
path(null,'-11 3l-10 16M-8 6l-10 15M-27 28l10 -18M11 -4q1 10 -5 14M-14 36l-6 14',.7)
dot(cream,10,-16,.8)
path(null,'-5 21v6M6 21v6M-19 26H22',2)
}
c.scale(3,3);c.lineJoin=c.lineCap='round'
box('#edcd91',0,0,360,320)
box('#88bcb1',8,8,344,304)
for(let i=0;i<430;i++){
at(16+i*157%327,13+i*31%296)
path(null,'-5 1Q-2 2 0 -1Q2 2 5 1',.7,i%2?'#27525866':'#fffacb99');pop()
}
let shore='40 204Q65 185 52 158T91 60L113 63Q125 43 160 62Q177 36 236 51L303 63Q327 77 306 106Q347 133 310 162Q335 188 287 211L262 245Q255 281 209 278L171 261Q81 298 58 250Q14 251 40 204Z'
for(let [w,l] of [[12,sea],[9,cream],[4,gold],[1.4,ink]])path('#e8c881',shore,w,l)
path(paperColor,'62 205Q86 183 75 142T126 80Q216 44 286 90L299 162Q231 271 166 244T62 205',0)
for(let i=0;i<42;i++){
let x=85+185*Math.abs(sin(i*18)),y=69+i*43%171
at(x,y,0,.4+i%4*.11)
path('#65926a','0 9V3H-6L0 -10L6 3H0',.8);pop()
}
at(131,113)
path('#b86b44','-44 0L-11 -54L2 -28L19 -46L48 0Z')
path('#937359','-43 0L-11 -54L-6 -3M4 -30L20 -46L15 -2')
path(cream,'-26 -30L-11 -54L1 -30L-9 -36L-12 -29L-16 -36Z')
for(let i=0;i<6;i++){
box(ink,-7+4*i,-4*i,38-3*i,5);box('#ffc06a',-6+4*i,-4*i,36-3*i,2)
}
for(let i=0;i<7;i++)path(null,(-39+i*4)+' -4l'+(i*3)+' -'+(i*6),.8)
c.translate(19,0);text('el piso de arriba',16,11);pop()
at(260,139,.08)
path(cream,'-32 -8Q-31 23 0 20T33 -8ZM-27 24L-19 14M25 24L19 14',2)
dot(ink,0,-8,38,8);dot(sea,0,-9,36,6)
path(null,'-23 -10V-27Q-20 -34 -14 -26',3)
path(red,'-7 -9L14 -9L7 -3H-3ZM2 -10V-32L-10 -12Z')
path(cream,'4 -13V-28L14 -13Z')
text('bahía de la tina',37,11);pop()
at(125,211)
path(sea,'44 -5Q59 -3 52 -24Q68 -23 65 -11Q78 -19 85 -8Q66 17 41 11')
path('#306072','-52 1C-48 -49 22 -38 53 -2C48 36 -35 46 -52 1Z',2)
path(cream,'-48 6Q0 38 45 6Q3 53 -48 6Z')
for(let x of [-19,5]){
box(ink,x,-38,25,23);box('#c96742',x+1,-37,23,21);dot(gold,x+12,-26,2)
}
for(let x of [-21,32])dot(red,x,-17,7)
dot(cream,-38,-5,5);dot(ink,-39,-5,3)
path(null,'-48 2q9 6 18 1M-29 -32q-5 -25 -20 -15M-29 -32q2 -27 12 -20',2)
text('el gran sofá',48,12);pop()
at(36,45,.22,.76);parrot();pop()
at(306,259,.14)
dot(ink,0,0,32);dot(paperColor,0,0,30)
for(let i=0;i<8;i++){
path(i%2?ink:red,'0 -28L5 0L0 3L-5 0Z')
path(cream,'0 -28V0H5Z')
c.rotate(PI/4)
}
text('N',-35,13);pop()
at(180,28)
path(gold,'-89 -10H89V13H-89Z')
text('las islas de casa',7,20);pop()
for(let x of [5,9]){
c.strokeStyle=ink;c.strokeRect(x,x,360-2*x,320-2*x)
}
for(let i=0;i<17500;i++)box(i%2?'#7e360f19':'#fff9d926',i*83%360,160+160*sin(i*19),2,1)
for(let i of [90,180,270]){
box('#6734151f',i-4,0,5,320);box('#fff8cb77',i+1,0,2,320)
}
box('#64301822',0,158,360,3)
const stops=[[21,279],[62,167],[77,86],[142,151],[207,82],[296,78],[312,198],[227,255],[207,163]],
icons=split('0 -8L2 -2H8L3 2L5 8L0 4L-6 8L-4 2L-8 -2H-2Z|-8 3L-2 -7L7 3ZM-5 2V7H5V2|-7 -6H7V5H-7ZM0 -6V6|-8 7L0 -8L8 7ZM0 -8V7|-7 6Q1 -13 8 6ZM0 7V-4|-7 0Q0 -8 7 0Q0 8 -7 0M0 0h1|-7 7L0 -6L7 7M0 -5V-9H6L0 -6')
function scene(ctx,w,h,f,p,n,film){
c=ctx;c.save()
if(film)box('#123c41',0,0,w,h)
else c.clearRect(0,0,w,h)
c.lineJoin=c.lineCap='round'
at(w/2,h/2,0,min(w/360,h/(film?450:320)))
if(film){
let y=175
for(let s of G.fold((draft||v)[1][0],30)){
c.direction=G.way(s);c.font='italic 15px Georgia';c.textAlign='center';c.fillStyle=cream;c.fillText(s,0,y,340);y+=16
}
}
c.translate(-180+90*(1-f),-160)
c.drawImage(tile,0,0,540,960,0,0,180,320)
let a=cos(f*PI)
at(180,0);c.scale(-a,1)
if(a>0){
box('#eec685',0,0,180,320)
at(90,0);c.scale(-1,1)
box(ink,-82,8,164,304);box(paperColor,-80,10,160,300)
for(let j of [-1,1]){
at(0,0);c.scale(j,1)
for(let y of [22,297]){
dot(red,68,y,4);dot(gold,68,y,2)
path(null,'57 '+y+'h-50',1,red)
}
pop()
}
text('un día de lluvia',53,17)
text('mapa del tesoro',79,24,red)
dot(ink,0,168,67);dot('#7cbbb1',0,168,64)
for(let i=0;i<42;i++){
at(0,168,i*.15);box('#ffe7a5',0,56,1,8);pop()
}
at(0,147,.12,1.9);parrot();pop()
for(let i=0;i<2700;i++)box('#753e1620',89*sin(i*141),i*73%319,2,.8)
box('#7a3b1c16',-90,154,180,5);box('#fff6',-90,159,180,1)
text('no mojar.',280,16);pop()
}else c.drawImage(tile,540,0,540,960,0,0,180,320)
box('rgba(64,18,0,'+.38*sin(f*PI)+')',0,0,180,320)
pop()
for(let i=0;i<p;i++){
let [x,y]=stops[i],[u,v]=stops[i+1],q=K(p-i)
let len=Math.hypot(u-x,v-y)
for(let j=0;j<q;j+=10/len){
let r=x+(u-x)*j+8*sin(2*PI*j),s=y+(v-y)*j+9*sin(PI*j)
if((1-j)*len>12||q<.8)if(j*len>14||!i){dot(cream,r,s,3.6);dot(red,r,s,2.2)}
}
at(u,v,.2*sin(i),E((q-.73)*4)*(1+.18*sin(PI*K((q-.73)/.27))))
if(i==n-1){
for(let [w,l] of [[10,cream],[6,red]])path(null,'-14 -15L13 16M-16 12L16 -12',w,l)
}else{
dot(red,0,0,14);dot(cream,0,0,12);path(null,icons[i],2,red)
}
pop()
}
pop();pop()
}
let opened=false,ac
function paint(){
cancelAnimationFrame(raf)
if(document.hidden||busy)return
let x=t&&!calm.matches?K(now()-t):1
scene(C.getContext('2d'),1080,960,opened?1:t?E(x):0,opened?n-1+x:0,v.length-1)
if(t){
if(x<1)raf=requestAnimationFrame(paint)
else{t=0;opened=true;show();paint()}
}
}
function sound(rate,which=0){
let b=new AudioBuffer({sampleRate:rate,length:rate*(which?1:12)}),x=b.getChannelData(0),r=5
for(let j=which?which-1:0;j<(which||(draft||v).length);j++){
let start=which?0:j?2+j*8/((draft||v).length-1)-.2:0
for(let i=0;i<rate*.8;i++){
let t=i/rate,u=t*6.28*(360+j*52),l=(r=r*16807%2147483647)/1e9-1
x[i+Math.round(start*rate)]=j?.14*(sin(u)+.4*sin(u*2))*Math.exp(-7*t)*K(t*80)+l*.24*Math.exp(-56*t):l*.09*sin(t*4)**2*cos(t*27)
}
}
for(let i=0;i<x.length;i++)x[i]=Math.tanh(x[i]*2.2)
return b
}
const sounds=Array.from({length:9},(_,i)=>sound(24000,i+1))
function play(i){
try{
ac??=new AudioContext()
ac.resume().catch(()=>{})
ac.onstatechange=()=>{if(ac?.state=='interrupted'){G.close(ac);ac=null}}
let b=ac.createBufferSource()
b.buffer=sounds[i-1];b.connect(ac.destination);b.start(ac.currentTime+(i>1&&!calm.matches?.8:0))
}catch{}
}
window.HUNT={seconds:12,sound,draw(c,t,w,h){
let n=(draft||v).length-1
scene(c,w,h,E(t/1.6),K((t-2)/8)*n,n,true)
}}
G.nap(()=>{cancelAnimationFrame(raf);G.close(ac);ac=null},gap=>{if(t)t+=gap;paint()})
onhashchange=()=>location.reload()
fill();load()
let opts={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opts,sound:true})).ok)movie=m}).catch(()=>{})
D.oncancel=e=>{if(busy)e.preventDefault()}
R.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!movie)return fail('prueba con el enlace.')
draft=get()
if(!draft)return
busy=D.inert=true;fail('');B.hidden=true;R.textContent='0%'
try{
let r=await movie.film({...opts,seconds:12,sound:sound(48000),draw:(c,t)=>HUNT.draw(c,t,1080,1350),onProgress:p=>R.textContent=Math.round(p*100)+'%'})
file=new File([r.blob],'hunt.mp4',{type:'video/mp4'});R.textContent='enviar el video'
}catch{fresh();fail('el enlace sigue funcionando.')}
finally{draft=null;busy=D.inert=false;paint()}
}
})()
