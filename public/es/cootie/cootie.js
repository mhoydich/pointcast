/* The folded kind from school. Pick a color, pick a number, pick another, and lift the flap. Which numbers are showing depends on how often it opened, the way it does in your hands: pointcast.xyz/cootie/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,C=$('canvas'),D=$('dialog'),Y=$('#say'),A=$('#again'),M=$('#make'),F=$('#film'),I=$('#status'),B=$('#link'),W=$('select'),pan=$('span'),{min,max,sin,cos,PI,abs}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)')
const split=s=>s.split('|'),sets=[
"le ganarás una discusión a un ganso.|una rana se aprenderá tu nombre.|tu panqueque tendrá forma de país.|el perro te elegirá para su equipo.|encontrarás un palo buenísimo.|tu galleta cabrá justo en tu taza.|tu sombra será más alta que una jirafa.|un caracol ganará la carrera que organices.",
"nos perderemos en el pasillo correcto.|te tocan las papas crujientes. ya revisé.|alguien nuevo se reirá de nuestro chiste viejo.|nos vestiremos igual sin querer.|oirás mi risa antes de verme.|te guardaré el lugar junto al enchufe.|perderemos el autobús por una buena razón.|encontrarás tu suéter en mi casa.",
"pensaré en ti en el pasillo de los cereales.|compartiremos una galleta muy mal partida.|en la próxima canción saldrá tu nombre.|estiraremos la mano a la vez por la misma pluma.|te tocará la mejor mitad de mi naranja.|me sorprenderás guardándote un lugar.|daremos un rodeo para ir a la esquina.|se me olvidará mi gran frase de entrada.",
"una vaca te mirará directo a los ojos.|te rebasará un sofá.|el próximo túnel tendrá un eco precioso.|un pueblo se llamará como un sándwich.|una nube te seguirá durante tres salidas.|verás a un perro manejando un camión.|un puente tocará música con tus llantas.|a tu ventana le toca el atardecer.",
"la junta terminará en nueve minutos.|volverá la pluma buena.|alguien le pondrá grapas a la grapadora.|te sacarán de una cadena eterna de correos.|la impresora te hará caso.|tu idea sobrevivirá a las diapositivas.|habrá pastel en una sala muy seria.|en la próxima llamada saldrá un gato.",
"para marzo ya escribirás bien el año.|alguien con telescopio se mudará a tu calle.|verás nieve en el asiento de una bici.|alguien de pocos años te enseñará una palabra.|una taza nueva será la favorita.|saldrás en la primera foto del año.|encontrarás confeti en junio.|inventarás una fiesta que se hará tradición.",
"me sentaré contigo en el escalón.|la tetera hará clic justo cuando te sientes.|conmigo puedes quedarte en silencio.|me acordaré de eso que me contaste.|un rayo de sol irá a dar justo en tus rodillas.|hay una silla junto a la mía para ti.|el miércoles seguiré aquí.|puedes contarme lo mismo dos veces.",
"ponle un nombre muy oficial a un árbol.|dibuja una medalla y entrégasela a alguien.|dale las gracias a quien te enseñó una palabra.|déjale una buena reseña a la luna.|deja que alguien más pulse el botón del elevador.|mándale a un amigo una foto de una nube bonita.|dile a un perro qué admiras de él.|deja un pequeño «gracias» en el bolsillo de un abrigo."
].map(split),colors=split('rojo|azul|verde|dorado'),icons=split('sol|gato|corazón|luna|barco|estrella'),sample=[sets[0],colors,[0,1,2,3]],groups=[[8,3,7,4],[1,2,6,5]]
let data=sample,mask=0
const tile=document.createElement('canvas')
tile.width=tile.height=128
let g=tile.getContext('2d'),r=13
for(let i=0;i<8200;i++){
g.fillStyle=i%2?'#7f45350d':'#fffbea10'
g.fillRect((r=r*16807%2147483647)%128,(r=r*16807%2147483647)%128,1.4,.9)
}
const hatch=tile.cloneNode()
hatch.width=hatch.height=160
g=hatch.getContext('2d')
for(let j=-24;j<30;j++){
g.strokeStyle=j%3?'#fff6cc54':'#67253c1a';g.lineWidth=1+sin(j*15)
g.beginPath();g.moveTo(0,j*6);g.lineTo(160,150+j*6+sin(j)*5);g.stroke()
}
function art(c,w,h,fold=1,a=0,chosen=-1,u=0,letter='',film=false){
let [fort,words,marks]=data,z=min(w,h)/370,pen='#203765',iv='#fffae7'
const save=(x=0,y=0,t=0)=>{c.save();c.translate(x,y);c.rotate(t)},pop=()=>c.restore(),
grad=(x,y,...l)=>{let b=c.createLinearGradient(0,0,x,y);l.forEach((f,i)=>b.addColorStop(i/(l.length-1),f));return b},
face=(f,...v)=>{
c.beginPath()
for(let i=0;i<v.length;i+=2)c.lineTo(v[i],v[i+1])
c.closePath();c.fillStyle=f;c.fill();c.shadowColor='transparent'
c.lineWidth=.85;c.strokeStyle='#69442e55';c.stroke()
},
txt=(s,x,y,n,m=150)=>{
c.font='italic '+n+'px "Bradley Hand","Segoe Print",cursive'
c.direction=G.way(s);c.fillStyle=pen;c.fillText(s,x,y,m)
},
line=(s,b=2)=>{c.strokeStyle=pen;c.lineWidth=b;c.stroke(new Path2D('M'+s))}
c.clearRect(0,0,w,h)
if(film){c.fillStyle=grad(w,h,'#486667','#162835');c.fillRect(0,0,w,h)}
save(w/2,h/2);c.scale(z,z);c.lineJoin=c.lineCap='round';c.textAlign='center'
let t=abs(a),f=E(fold*5-4)
c.rotate(-.09+.09*u+.045*a)
c.shadowColor='#110e20a8';c.shadowBlur=9*z;c.shadowOffsetY=13*z
let X=147-59*max(0,-a),H=138-53*max(0,a),l=108+29*t
if(f){
save();c.globalAlpha=f;c.scale(.68+.32*f,.68+.32*f)
face('#715346',-X,-H,0,-l,X,-H,l,0,X,H,0,l,-X,H,-l,0);pop()
}
c.shadowColor='transparent'
if(f<1){
save(0,0,f*.78)
face(iv,0,-144,144,0,0,144,-144,0)
for(let i=0;i<4;i++){
let p=cos(PI*E(fold*5-i))
face(grad(144,144,'#c3ac99',iv),0,144,144,0,72+72*p,72+72*p)
c.rotate(PI/2)
}
pop()
if(!f)return finish()
c.globalAlpha=f;c.scale(.68+.32*f,.68+.32*f)
}
let side=+(a>0)
for(let i=0;i<4;i++){
let x=i%2?1:-1,y=i<2?-1:1,n=groups[side][i]
save();c.scale(x,y)
let p=4+116*max(0,a),q=4+116*max(0,-a)
face(grad(37,41,'#3e2930','#896f5e','#c7b090'),0,0,l,0,X,H,0,l)
face(grad(X,H,'#88756d',iv,'#dcc3a3'),p,q,l,0,X,H)
face(grad(0,H,iv,'#c5ab96',iv),p,q,X,H,0,l)
save()
c.translate((X+p)/2,(H+q)/2)
c.scale(.91,.91);c.translate(-(X+p)/2,-(H+q)/2)
let color=['#f07765','#77b9e8','#8cc696','#ffca58'][i]
face(grad(X,H,iv,color,color,iv),p,q,l,0,X,H,0,l)
c.fillStyle=c.createPattern(hatch,'repeat');c.fill()
face(x*y>0?'#64364440':'#fffce44d',p,q,X,H,l,0)
pop()
if(t<.8){
save((X+p)/2,(H+q)/2)
c.scale(x*(1-t),y*(1-t));c.rotate(.11*x*y)
save(0,-13)
let k=marks[i]
line(['-13 0a13 13 0 1 0 26 0a13 13 0 1 0 -26 0M-6 -2v1M5 -2v1M-4 4q4 5 8 0','-17 2L-16 -16 -7 -8Q0 -11 7 -8L16 -16 17 3Q3 26 -17 2M-6 0v2M7 0v2M-2 5h4M-12 5l-10 3M11 5l10 3','0 16C-37 -6 -10 -23 0 -7C9 -28 39 -7 0 16','5 -17A17 17 0 1 0 16 9Q-7 12 5 -17M13 -9v9M9 -5h8','-20 6h40l-8 9h-24ZM0 2v-22L15 2ZM-4 2h-12l12 -15Z','0 -19L5 -5 20 -6 8 4 12 17 0 9 -13 18 -9 4 -21 -6 -6 -5Z'][k])
if(!k)for(let j=0;j<10;j++){c.rotate(.628);line('0 17v5')}
pop()
txt(words[i],0,29,22,91)
pop()
}
if(t){
let m=side?p:l,h=side?l:q
face(grad(m,h,'#c9baa8',iv,'#d8c0ab'),0,0,m,0,0,h)
{
let v=i==chosen?E(u*2):0
if(v){
save(m/3,h/3);c.scale(x*.18,y*.18)
txt(fort[n-1],0,0,50,214);pop()
}
face(grad(m,h,iv,'#f7edd6','#a99288'),m*v,h*v,m,0,0,h)
if(v<.48){
save(m*.32,h*.32)
c.scale(x*t,y*t*(1-2*v))
txt(''+n,0,15,45)
line('-13 20q16 -4 28 -1',1)
if(!film&&mask>>n&1)line('16 -16l6 6 10 -17',3)
pop()
}
}
}
pop()
}
if(letter){
c.rotate(.09-.045*a);c.fillStyle=iv;c.font='400 28px Jost,Futura,system-ui';c.fillText(letter,0,-171)
}
if(u>.28){
let v=E((u-.28)/.72),k=groups[side][chosen]
save((chosen%2?1:-1)*49*(1-v),(chosen<2?-1:1)*49*(1-v),.048)
let lift=1+(v-1)**2*(2.2*v-1)
c.scale(lift,lift)
c.shadowColor='#35152e88'
face(grad(95,94,iv,'#f4dfbb'),-150,-88,149,-88,150,88,-148,88)
c.shadowColor='transparent'
txt(''+k,0,-57,19)
let rows=G.fold(fort[k-1],17,4)
rows.forEach((s,i)=>txt(s,0,11+(i-(rows.length-1)/2)*26,rows.length==4?21:25,263))
line('-41 69q37 -4 81 0',1)
for(let h of [-1,1]){
save(119*h,-60,.2*h);line('0 -10Q1 0 8 0Q0 1 0 10Q-1 0 -8 0Q0 -1 0 -10',1.3);pop()
}
pop()
}
finish()
function finish(){pop()
c.save();c.globalCompositeOperation='source-atop';c.fillStyle=c.createPattern(tile,'repeat');c.fillRect(0,0,w,h);c.restore()}
}
const faces=[],fields=[],drawings=[],names=[],voices=window.speechSynthesis
const read=$('#read')
read.onclick=()=>G.bigger(Y.textContent)
voices?.getVoices()
let stage,side,index,mode,start,seq,raf,last,made,busy,ac,muted,file,rec
function rustle(r,len=.48,events=[0]){
let b=new AudioBuffer({sampleRate:r,length:r*len,numberOfChannels:1}),d=b.getChannelData(0),s=7
for(let [j,p] of events.entries()){
let l=0
for(let i=0;i<r*.38;i++){
let t=i/r,n=(s=s*16807%2147483647)/1073741824-1
l+=.3*(n-l)
d[i+Math.round(p*r)]+=.3*(l+.35*n)*sin(t*8)**2*(.6+.35*sin(t*72))+.5*(l+.4*sin(t*(1340+j*85)))*Math.exp(-93*abs(t-.23))
}
}
return b
}
function hush(){G.close(ac);ac=null;voices?.cancel()}
function click(s){
if(muted)return
try{
ac??=new AudioContext();ac.resume().catch(()=>{})
ac.onstatechange=()=>{if(ac?.state=='interrupted')hush()}
let b=ac.createBufferSource();b.buffer=rustle(24000);b.connect(ac.destination);b.start()
if(s&&voices){
let v=voices.getVoices().find(x=>x.localService&&x.lang.startsWith('en'))
if(v){
let m=new SpeechSynthesisUtterance(s);m.voice=v;m.rate=1.1;m.volume=.6
voices.cancel();voices.speak(m)
}
}
}catch{}
}
$('#mute').onclick=e=>{
muted=!muted;e.target.textContent=muted?'sonido':'silenciar';G.loud(!muted)
if(muted)hush();else click()
}
function swing(a,t){
let i=Math.floor(t),f=E((t-i)/.8)
return !a&&!i?f:(a||-1)*(i%2?-1:1)*cos(f*PI)
}
const spell=s=>G.letters(s).filter(x=>x.trim()),sign=()=>stage?side?1:-1:0
function paint(){
cancelAnimationFrame(raf)
if(busy||document.hidden||D.open)return
let t=now()-start,a=sign(),u=+(stage==3),fold=1
if(mode){
let count=mode==1,n=count?seq.length:mode==2?1:5
let v=t/(count?.67:mode==2?.93:.36),i=Math.floor(v)
if(i>=n){
if(count){side=(side+n)%2;stage++}
else if(mode==2){
stage=3;mask|=1<<groups[side][index]
if(!made)try{history.replaceState({ticks:mask,key:location.hash},'')}catch{}
}else stage=0
mode=0;return show()
}
if(calm.matches&&i==last&&C.width){raf=requestAnimationFrame(paint);return}
if(i!=last){
last=i
if(count)Y.textContent=seq[i]
click(count?seq[i]:'')
}
if(!calm.matches){
if(count)a=swing(a,v)
else if(mode==2)u=E(v)
else fold=v/5
}
raf=requestAnimationFrame(paint)
}
art(C.getContext('2d'),C.width,C.height,fold,a,index,u)
}
function size(){
if(busy||D.open)return
let w=Math.round(C.clientWidth*min(2,devicePixelRatio))
if(C.width!=w||C.height!=w){C.width=C.height=w;if(mode&&calm.matches)art(C.getContext('2d'),w,w,1,sign())}
paint()
}
function show(){
let lift=stage==3
read.hidden=!lift;Y.classList.toggle('done',lift)
Y.textContent=lift?data[0][groups[side][index]-1]:[data[1].some((x,i)=>x!=colors[i])?'elige una palabra':'elige un color','elige un número','un último número'][stage]
faces.forEach((b,i)=>{
b.hidden=lift;b.removeAttribute('aria-disabled')
let n=groups[side][i]
b.setAttribute('aria-label',stage?n+(mask>>n&1?', abierto':''):data[1][i]+', '+icons[data[2][i]])
let d=stage?11:21
b.style.left=50+(i%2?d:-d)+'%'
b.style.top=50+(i<2?-d:d)+'%'
b.style.width=b.style.height=stage?'22%':'41%'
})
A.hidden=!lift;M.disabled=false
M.textContent=made?'editar':location.hash||lift?'responde con otro':'haz uno'
pan.hidden=!made
size()
if(lift)read.focus({preventScroll:true})
}
function run(k){
mode=k;last=-1;start=now();M.disabled=true
pan.hidden=read.hidden=A.hidden=true;Y.className=''
if(k!=1)Y.textContent=k==2?'levantando la solapa':'doblando el papel'
faces.forEach(b=>{b.setAttribute('aria-disabled','true');if(k==3)b.hidden=true})
if(calm.matches&&k!=1){click();start-=2}
paint()
}
let route=[],picks=[]
function choose(i){
if(mode||busy||stage==3||D.open)return
index=i
if(!stage)picks=[]
picks[stage]=i
if(stage==2){route=picks;if(made)fresh()}
seq=stage?Array.from({length:groups[side][i]},(_,j)=>String(j+1)):spell(data[1][i])
run(stage==2?2:1)
}
function reset(){stage=mode=side=0;index=-1;show()}
A.onclick=()=>{reset();faces[0].focus({preventScroll:true})}
for(let i=0;i<4;i++){
let b=document.createElement('button')
b.onclick=()=>choose(i)
$('#toy').append(b);faces.push(b)
}
window.onkeydown=e=>{
if(mode||G.reading()||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return
let i=stage?groups[side].indexOf(+e.key):+e.key-1
if(faces[i])choose(i)
}
const add=(tag,p,name)=>{
let b=document.createElement(tag);p.append(b);b.setAttribute('aria-label',name);return b
}
split("para peques|tu mejor amiga o amigo|alguien que te gusta|viaje largo en auto|en el trabajo|año nuevo|un momento difícil|retos para hacer el bien").forEach(x=>W.add(new Option(x)))
let [inside,outside]=document.querySelectorAll('section')
function field(p,name,n){
let a=add(n==48?'textarea':'input',p,name)
a.dir='auto';a.autocomplete='off'
a.oninput=e=>{
a.setCustomValidity('')
if(!e.isComposing){
let s=G.letters(a.value).slice(0,n).join('')
if(s!=a.value)a.value=s
}
}
return a
}
for(let i=0;i<8;i++){
inside.append(String(i+1))
let b=field(inside,'predicción '+(i+1),48)
b.required=true;fields.push(b)
if(i<4){
let x=field(outside,colors[i],10),s=add('select',outside,colors[i]+' · dibujo')
icons.forEach(v=>s.add(new Option(v)))
x.placeholder=colors[i];s.selectedIndex=i
names.push(x);drawings.push(s)
}
}
let preset,drafts=[],restore
W.onchange=()=>{
if(preset!=null)drafts[preset]=fields.map(b=>b.value)
preset=W.selectedIndex
fields.forEach((b,i)=>{b.value=(drafts[preset]||sets[preset])[i];b.setCustomValidity('')})
}
W.onchange()
G.fit(D)
M.onclick=()=>{
hush()
let a=[...fields,...names,...drawings,W],old=a.map(x=>x.value),saved=drafts.slice()
restore=()=>{
drafts=saved
a.forEach((x,i)=>{x.value=old[i];x.setCustomValidity('')})
preset=W.selectedIndex
}
D.showModal();D.scrollTop=0
}
D.oncancel=()=>restore()
$('#back').onclick=()=>{restore();D.close()}
D.onclose=size
function fresh(){
file=null;F.textContent='en video';I.textContent='';B.hidden=true
}
const url=()=>location.origin+'/es/cootie/you/#'+G.write(data)
$('form').onsubmit=e=>{
e.preventDefault()
for(let a of [...fields,...names]){
let s=a.value.trim()
if(!s&&a.required||s.length>512||G.letters(s).length>(a.required?48:10)){
a.setCustomValidity(s?'un poco más corto':'primero unas palabras');return a.reportValidity()
}
}
let old=data
data=[fields.map(x=>x.value.trim().replace(/\s+/g,' ')),names.map((x,i)=>x.value.trim()||colors[i]),drawings.map(x=>x.selectedIndex)]
if(G.write(data).length>4096){
data=old;let a=fields[0];a.setCustomValidity('un poco más corto para que quepa en el enlace');a.reportValidity();a.setCustomValidity('');return
}
route=[];D.close();fresh();made=true;mask=0;stage=side=0;run(3)
}
$('#send').onclick=()=>G.send(url(),{info:I,box:B})
function load(){
if(busy)return
hush();D.close();made=false;route=[];fresh();data=sample
mask=history.state?.key==location.hash?history.state.ticks|0:0
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read()
if(!Array.isArray(a)||a.length!=3||a.some((l,i)=>!Array.isArray(l)||l.length!=(i?4:8)||l.some(s=>i==2?!Number.isInteger(s)||!icons[s]:typeof s!='string'||s.length>512||!s.trim()||G.letters(s).length>(i?10:48))))throw 0
data=a
}catch{I.textContent="falta parte del enlace. igual hay regalo."}
reset()
}
window.onhashchange=load
new ResizeObserver(size).observe(C)
G.nap(()=>{cancelAnimationFrame(raf);hush()},gap=>{start+=gap;size()})
load()
document.fonts.load('400 17px Jost').then(size,size)
function take(){
let l=spell(data[1][route[0]||0]),s=l.length%2?1:-1
return [l,s,groups[+(s>0)][route[1]??1]]
}
const reel=window.COOTIE={seconds:12,draw(c,t,w,h){
let [l,s,n]=take(),a=0,b=''
if(t>=3){
let v=(t-3)*l.length/3
a=v<l.length?swing(0,v):s;b=l[Math.floor(v)]||''
}
if(t>=6.6){
let v=(t-6.6)*n/1.6
a=v<n?swing(s,v):n%2?-s:s;b=v<n?String(1+Math.floor(v)):''
}
art(c,w,h,K(t/2),a,route[2]||0,E(t-8.7),b,true)
},sound(r){
let [word,,n]=take(),l=word.length
return rustle(r,12,[0,.4,.8,1.2,1.6,...Array.from({length:l},(_,i)=>3+i*3/l),...Array.from({length:n},(_,i)=>6.6+i*1.6/n),8.7])
}}
const opts={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opts,sound:true})).ok)rec=m}).catch(()=>{})
F.onclick=async()=>{
if(file){
try{if(navigator.canShare?.({files:[file]}))return await navigator.share({files:[file]})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!rec){I.textContent='aquí todavía no hay video. el enlace funciona.';return}
let hash=location.hash
busy=M.disabled=A.disabled=F.disabled=true;F.textContent='0%';I.textContent=''
try{
let m=await rec.film({...opts,seconds:12,sound:reel.sound(48000),draw:(c,t)=>reel.draw(c,t,1080,1350),onProgress:p=>F.textContent=Math.round(p*100)+'%'})
file=new File([m.blob],'cootie.mp4',{type:'video/mp4'});F.textContent='enviar el video'
}catch{fresh();I.textContent='prueba con el enlace.'}
finally{busy=M.disabled=A.disabled=F.disabled=false;if(hash!=location.hash)load();else size()}
}
})()
