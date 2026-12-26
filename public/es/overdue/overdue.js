/* A notice from a very small lending library about a casserole dish, a ladder or a phone call. The days late are counted on the day it is opened. They stamp it renewed, on its way or lost, and it goes back. It is a joke between friends: no money, no real library, nothing anybody has to do: pointcast.xyz/overdue/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),A=$('article'),D=$('dialog'),F=$('#film'),I=$('#status'),B=$('#link'),N=$('nav'),O=$('#go'),S=$('#say'),M=$('section'),R=$('#reply'),
{min,max,round,sin,PI}=Math,L=G.letters,cl=x=>min(1,max(0,x)),e=x=>cl(x)**2*(3-2*cl(x)),calm=matchMedia('(prefers-reduced-motion:reduce)'),
titles=['préstamo renovado','en camino','extraviado','sin multa','qué gracia','plazo vencido'],
ideas=[
"una (1) fuente azul para el horno|una cena. miércoles o jueves.|todavía tenemos la tapa.",
"la escalera corta|un lugar junto a la ventana|las cortinas llevan a medio colgar desde mayo.",
"una llamada|la versión larga|puedes empezar por lo de tu tía.",
"una visita|quédate a desayunar|la toalla buena está sin hacer nada.",
"tu turno de elegir película|elige también qué picar|ya vimos los primeros diez minutos de todo.",
"el final de esa historia|todos los nombres|nos dejaste en la zona de recogida de equipaje.",
"un suéter de rayas|una foto en su hábitat natural|siempre te quiso más a ti.",
"el tazón verde para batir|lo que salga de ahí|el batidor ha preguntado por él.",
"un paseo de domingo|una milla sin ninguna prisa|el perro presentó la solicitud en persona.",
"mi único paraguas|la mitad del lado seco|yo me acuerdo del tiempo que hacía. ¿y tú?",
"la silla del pasillo|siéntate un minuto|ahora tenemos el pasillo muy despejado.",
"una opinión sincera|dímelo con unas papas fritas de por medio|sobre el fleco. ya sabes.",
"el libro del tren|deja tu boleto adentro|yo usaba una rebanada de queso.",
"una copia de la llave|pasa sin tocar|el timbre sigue despertando al bebé.",
"la receta de la tarta|una clase a tu lado|eso de «un puñado» no sé cuánto es.",
"un baile|la canción entera|ya hay sitio para bailar en la cocina.",
"el nombre de esa canción|tararéala otra vez|hacía da da y luego venía lo bueno.",
"un calcetín negro|una coartada que haga juego|tu secadora fue la última en verlo.",
"las tijeras grandes|ayuda para envolver algo de forma rara|es una pantalla de lámpara.",
"nuestra mesa de siempre para dos|lo de siempre|ya pregunté. todavía hacen esas papas."
].map(s=>s.split('|')),
iso=n=>new Date(n*864e5).toISOString().slice(0,10),day=s=>Date.parse(s)/864e5,
now=()=>performance.now()/1000,localDay=()=>{let d=new Date;return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5},
date=n=>new Date(n*864e5).toLocaleDateString('es-MX',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}),
limit=[30,20,10,40,28,80],sample=[ideas[0][0],'sam','2024-10-03',ideas[0][1],"la cocina de jo",ideas[0][2]]
function ok(s,n){return typeof s=='string'&&L(s).length<=n&&!/[\x00-\x1f\p{Sc}]/u.test(s)}
function check(v){
if(!Array.isArray(v)||v.length<6||!limit.every((n,i)=>ok(v[i],n)&&(v[i].trim()||i==2||i==5)))throw 0
let s=v[2]
if(s&&(!/^\d{4}-\d\d-\d\d$/.test(s)||iso(day(s))!=s||day(s)>today+2))throw 0
v.slice(6).forEach((a,j)=>{
if(!Array.isArray(a)||a.length!=5||!a.slice(0,4).every(Number.isInteger))throw 0
let [i,x,y,n,m]=a
if(!(j%2?[3,4]:[0,1,2]).includes(i)||x<100||x>300||y<52||y>444||n<0||n>today+2||!ok(m,60))throw 0
})
return v
}
function desc([i,x,y,n,m]){
return date(n)+' · '+titles[i]+(i?'':' hasta '+date(n+14))+'\n'+m
}
function age(a){return a[2]?max(0,today-day(a[2])):-1}
function late(n){return n<0?'años de retraso':n==1?'1 día de retraso':n+' días de retraso'}
function marks(a){
let n=age(a)
if(!n)return [date(day(a[2])).toUpperCase()]
return n<0?['HACE SIGLOS','SIN DEVOLVER','HOY']:[...new Set([today-n,today-round(n/2),today])].map(i=>date(i).toUpperCase())
}
let today=localDay(),card,clip,pick=-1,pos,placed
function draw(c,t,w,h,a=clip||card,live=false){
let [item,who,start,fine,lib,note,...log]=a,z=min(w/400,h/500),u=e((t-.3)/2),
red='#a32d22',ink='#243548',paper='#fff1cc',n=age(a),last=log.at(-1)||[5,200,424],old=log.slice(0,-1)
c.save()
c.fillStyle='#563023';c.fillRect(0,0,w,h)
c.translate(w/2,h/2);c.scale(z,z);c.translate(-200,-250)
function box(f,x,y,w,h,r=0){
c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill()
}
function shade(s){
c.shadowBlur=s*z;c.shadowOffsetY=s*z*.5;c.shadowColor='#18091199'
}
function text(s,y,b,x=200,f=ink,w=306,font='monospace'){
c.direction=G.way(s);c.font=b+'px '+font;c.textAlign='center';c.fillStyle=f;c.fillText(s,x,y,w)
}
function lines(s,y,b,f,w){
for(let q of G.fold(s,w,Math.ceil(L(s).length/w))){
text(q,y,b,200,f)
y+=b+3
}
}
function stamp([i,x,y],r=1,opacity=1){
c.save();c.translate(x,y);c.rotate((sin(x+y+i*7)>.1?1:-1)*(.08+.08*Math.abs(sin(y))))
c.scale(r,r)
let g=c.createLinearGradient(-75,0,75,0),f=[ink,'#176458',red,'#176458',ink,red][i]
g.addColorStop(0,f+'77');g.addColorStop(.44,f);g.addColorStop(1,f+'dc')
c.globalAlpha=opacity;c.strokeStyle=g;c.lineWidth=3
c.beginPath();c.roundRect(-71,-19,142,38,4);c.stroke()
text(titles[i].toUpperCase(),8,'bold 23',0,g,131,'Georgia')
for(let j=1;j<280;j++)box('#fff3d272',sin(j*27)*70,sin(j*9.2)*19,1+j%3,.9)
c.restore()
}
for(let i=0;i<650;i++)box('#19041628',sin(i*31)*300+150,i*67.3%500,100,.9)
shade(9);box('#19342f',10,8,380,481,12);shade(0)
box('#325b50',11,7,376,476,11)
for(let i=0;i<2;i++){
c.strokeStyle='#dcaf65';c.strokeRect(21+i*4,17+i*4,356-i*8,456-i*8)
}
text('M E S A   D E   P R É S T A M O S',81,'bold 15',200,'#eace8a',280,'Georgia')
c.save()
c.beginPath();c.rect(0,0,400,475);c.clip()
c.translate(0,(1-u)*110)
shade(12);box(paper,31,22,338,452,5);shade(0)
for(let i=0;i<1300;i++)box('#85471822',34+i*37.28%332,27+(sin(i*73)+1)*1e5%443,1.7,.65)
for(let y=151;y<457;y+=23)box('#356aa54d',32,y,336,1)
box('#a7413259',47,23,1,450)
if(log.length)stamp([5,200,424],.9,.16)
for(let v of old)stamp(v,.84,.19)
let b=e((t-7.42)*4)
if(b)stamp(last,1+.6*(1-b),b*(log.length?.68:.93))
text(lib,57,'bold 23',200,ink,300,'Georgia')
box(red,48,69,306,2);box(red,48,74,306,1)
text('según nuestros registros',94,14)
text(item.toUpperCase(),121,'bold 21')
text('en préstamo a '+who+(start?' el '+date(day(start)):''),143,15)
box('#b54d41',197,151,1,91)
text(n<0?'años':String(round(n*e((t-2)/4))),204,'bold 43',122,red,130,'Georgia')
text(n==1?'día de retraso':n<0?'de retraso':'días de retraso',230,18,122)
marks(a).forEach((s,i)=>{
let k=e((t-2.5-i*1.25)*6)
if(k){
c.save();c.translate(277,171+i*26);c.rotate([.017,-.05,.08][i])
c.globalAlpha=k*(1-.17*i)
text(s,0,'bold '+(16+8*(1-k)),0,red,143);c.restore()
}
})
text('M U L T A   H A S T A   H O Y',266,14)
lines(fine,293,20,ink,24)
lines(note,338,14,red,36)
if(log.length&&t>7.7){
text(desc(last).split('\n')[0],412,13)
lines(last[4],432,14,ink,32)
}
if(t>6.88&&t<8.32){
let d=1-e((t-6.88)/.73)+e((t-7.7)/.62)
c.save();c.translate(last[1],last[2]-d*590);c.rotate(-.1)
shade(7+15*d);box('#371e24',-78,-18,156,38,4);shade(0)
box('#b56c36',-78,-31,156,42,6)
box('#efbb79',-78,-23,156,27,2)
text(titles[last[0]].toUpperCase(),-3,'bold 18',0,ink,144,'Georgia')
box('#602c1e',-19,-86,38,55,9)
box('#9a5129',-32,-109,64,54,27)
box('#f4ad62',-19,-102,24,9,6)
c.restore()
}
if(live&&pick>=0)stamp([pick,...pos],1,.52)
c.restore()
if(u<1){
c.save();c.translate(0,u*302)
shade(12);box('#b8834e',25,235,350,242,8);shade(0)
box('#e5b976',25,235,350,229,8)
for(let x=33;x<370;x+=8)box('#fce0a0',x,246,5,2)
box(paper,89,283,222,112,4)
text('E N   P R É S T A M O',328,'bold 21',200,red)
text('favor de devolver',357,16)
text('cuando vengas',378,16)
c.restore()
}
c.restore()
}
function sound(rate=24000,a=clip||card){
let b=new AudioBuffer({sampleRate:rate,length:12*rate,numberOfChannels:2}),s=12
for(let j of [0,1]){
let x=b.getChannelData(j),v=0
for(let t of [.3,...marks(a).map((_,i)=>2.58+1.25*i),7.61]){
for(let i=0;i<rate*(t<1?2:.42);i++){
let u=i/rate,r=(s=s*16807%2147483647)/1073741824-1
v+=.32*(r-v)
x[round(t*rate)+i]=t<1?(r-v)*.1*sin(PI*u/2)**2*(1+.38*sin(45*u)):
(t>7?.47:.28)*Math.exp(-23*u)*(v+sin((t>7?752:1230)*u)+.3*sin(2570*u))+.18*r*Math.exp(-53*Math.abs(u-.064))
}
}
}
return b
}
window.OVERDUE={seconds:12,draw,sound}
let ac,src,t=0,base,frame,busy,hand
try{card=check(G.read())}catch{
card=sample
if(location.hash||location.pathname.includes('/you/'))$('#bad').textContent="falta parte del enlace. igual hay regalo."
}
let tape=sound()
function hush(){src?.stop();src=null}
function play(hit=false){
hush()
try{
ac??=new AudioContext()
ac.onstatechange=()=>{if(ac?.state!='running')hush()}
ac.resume().catch(()=>{})
src=ac.createBufferSource();src.buffer=tape;src.playbackRate.value=hit?1:2;src.connect(ac.destination);src.start(0,hit?7.6:t)
}catch{}
}
function transcript(){
let [item,who,s,f,l,m,...log]=card
A.hidden=t<12
A.replaceChildren()
if(placed)log.push(placed)
let box=document.createElement('div');A.append(box)
for(let x of [l,item+' · '+who,s?'desde el '+date(day(s)):'desde hace años',late(age(card)),...marks(card),'multa hasta hoy · '+f,m]){
if(!x)continue
let p=document.createElement('p');p.dir='auto';p.textContent=x;box.append(p)
}
for(let v of log){let p=document.createElement('p');p.textContent=desc(v);A.append(p)}
A.classList.toggle('history',!!log.length&&t>=12)
}
let paused=false
function pause(){
if(t&&t<12){paused=true;O.textContent='seguir'}
}
function paint(){
cancelAnimationFrame(frame)
if(document.hidden||D.open||busy)return
if(paused)return
if(t&&t<12){
t=min(12,max(.001,(now()-base)*2))
if(t==12)menu()
}
draw(C.getContext('2d'),t,960,1200,placed?[...card,placed]:card,true)
if(t&&t<12)frame=requestAnimationFrame(paint)
}
function menu(){
transcript()
N.replaceChildren()
for(let i of (card.length%2?[3,4]:[0,1,2])){
let b=document.createElement('button')
b.textContent=titles[i]
b.setAttribute('aria-pressed',i==pick)
b.onclick=()=>{
pick=pick==i?-1:i;pos=[200,370];menu();paint()
if(pick>=0)C.focus()
}
N.append(b)
}
N.hidden=false;O.hidden=pick<0
S.textContent=pick<0?'elige un sello':'toca la ficha donde quieras ponerlo'
C.setAttribute('aria-label',pick<0?'leer la tarjeta':titles[pick]+'. usa las flechas para moverlo y enter para sellar')
C.style.touchAction=pick<0?'pan-y':'none'
O.textContent='sellar aquí'
if(pick<0)C.focus({preventScroll:true})
}
function open(skip=false){
if(!t&&!skip){play(calm.matches);base=now();t=.001}
paused=false
if(skip)hush()
if(skip||calm.matches)t=12
O.textContent='saltar'
paint()
if(t==12)menu()
}
function read(){
if(t<12)open(true)
transcript()
let b=document.createElement('button')
b.textContent='volver a la ficha'
b.onclick=()=>{A.classList.remove('big');b.remove();C.focus();C.scrollIntoView({block:'center'})}
A.append(b);A.classList.add('big');A.focus();A.scrollIntoView()
}
$('#read').onclick=read
function act(){
if(paused){
paused=false;base=now()-t/2;O.textContent='saltar';play();paint();return
}
if(t<12)return open(!!t)
if(placed)return edit(true)
if(pick<0)return read()
play(true)
placed=[pick,...pos,today,'']
pick=-1;hand=null
N.hidden=true;C.style.touchAction='pan-y'
O.textContent='añadir una línea y enviar';S.textContent=''
C.setAttribute('aria-label',titles[placed[0]]+'. añadir una línea y enviar')
$('#undo').hidden=false
transcript();paint();O.focus({preventScroll:true})
}
O.onclick=act
let touched
C.onclick=e=>{if(!e.detail||pick<0&&touched===placed)act()}
C.onkeydown=e=>{
if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)act();return}
if(pick<0)return
if(e.key=='Escape'){pick=-1;menu();paint();return}
let i=['ArrowLeft','ArrowUp','ArrowRight','ArrowDown'].indexOf(e.key)
if(i<0)return
e.preventDefault();pos[i%2]+=i<2?-9:9;aim(...pos)
}
function aim(x,y){
pos=[round(max(100,min(300,x))),round(max(52,min(444,y)))];paint()
}
C.onpointerdown=e=>{
if(e.isPrimary)touched=placed
if(pick<0||hand!=null||!e.isPrimary||e.button)return
C.setPointerCapture(hand=e.pointerId);C.onpointermove(e)
}
C.onpointermove=e=>{
if(hand!=e.pointerId)return
let r=C.getBoundingClientRect()
aim(400*(e.clientX-r.left)/r.width,500*(e.clientY-r.top)/r.height)
}
C.onpointerup=e=>{if(hand==e.pointerId){C.onpointermove(e);act()}}
C.onpointercancel=C.onlostpointercapture=e=>{if(hand==e.pointerId)hand=null}
let movie,file,answer
const Y=$('select'),fields=[]
function field(p,name,n,type='text'){
let l=document.createElement('label'),a=document.createElement('input')
l.textContent=name+(n?' · '+n:'')
a.type=type;a.dir='auto'
a.oninput=e=>{
if(n&&!e.isComposing&&L(a.value).length>n)a.value=L(a.value).slice(0,n).join('')
}
l.append(a);p.append(l);return a
}
for(let [i,s] of ['qué','quién lo tiene','desde cuándo','multa hasta hoy','biblioteca','nota de la biblioteca'].entries()){
fields.push(field(M,s,i==2?0:limit[i],i==2?'date':'text'))
if(i==2)answer=field(M,'hace años · sin fecha exacta',0,'checkbox')
}
let since=fields[2]
since.max=iso(today)
answer.onchange=()=>since.disabled=answer.checked
for(let a of ideas)Y.add(new Option(a[0]))
sample.forEach((s,i)=>fields[i].value=s)
Y.onchange=()=>{[fields[0].value,fields[3].value,fields[5].value]=ideas[Y.selectedIndex]}
function fresh(){
file=null;I.textContent='';B.hidden=true;F.textContent='en video'
}
D.oninput=fresh
function edit(reply){
pause();hush();hand=null;fresh()
D.setAttribute('aria-label',reply?'responder a la biblioteca':'mesa de préstamos')
M.hidden=reply;R.hidden=!reply
if(reply){
let i=placed[0]
R.replaceChildren()
R.append(titles[i]+(i?'':' hasta '+date(placed[3]+14)))
let a=field(R,['dos semanas más porque','cuándo','qué pasó','un poco de clemencia','una cosa más'][i],60)
a.value=placed[4]
a.addEventListener('input',()=>placed[4]=a.value.trim())
}
D.showModal();D.scrollTop=0
if(reply)R.querySelector('input').focus()
}
$('#undo').onclick=function(){
placed=null;this.hidden=true;menu();paint()
}
$('#make').onclick=()=>edit(false)
G.fit(D)
$('#back').onclick=()=>D.close()
D.onclose=()=>{
transcript()
if(t&&t<12)base=now()-t/2
paint()
}
D.oncancel=e=>{if(busy)e.preventDefault()}
function draft(){
let a=fields.map(b=>b.value.trim())
if(M.hidden){
placed[4]=R.querySelector('input').value.trim()
a=[...card,placed]
}else if(answer.checked)a[2]=''
else if(!a[2]||a[2]>iso(today)){
I.textContent='elige hoy o un día anterior, o marca «hace años»';return
}
try{return check(a)}catch{I.textContent='revisa los espacios en blanco y el largo de cada texto. sin símbolos de moneda.'}
}
$('#send').onclick=()=>{
let a=draft()
if(!a)return
let url=location.origin+'/es/overdue/you/#'+G.write(a)
if(url.length>=1800)return I.textContent='ya se llenó la ficha. prueba con menos palabras o envía el video.'
G.send(url,{info:I,box:B})
}
const opt={width:1080,height:1350,fps:30,bitrate:4e6}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opt,sound:true})).ok?m.film:false).catch(()=>movie=false)
F.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!movie)return I.textContent=movie===false?'prueba con el enlace':'espera un momento y prueba otra vez'
clip=draft()
if(!clip)return
busy=D.inert=true;F.textContent='0%'
try{
let r=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=round(100*p)+'%'})
file=new File([r.blob],'overdue.mp4',{type:'video/mp4'});F.textContent='enviar o guardar'
}catch{fresh();I.textContent='prueba con el enlace'}
finally{busy=D.inert=false;clip=null;roll()}
}
G.nap(()=>{pause();hand=null;cancelAnimationFrame(frame);G.close(ac);ac=src=null},gap=>{base+=gap;roll();paint()})
function roll(){
clearTimeout(roll.timer)
if(document.hidden)return
roll.timer=setTimeout(roll,60000-Date.now()%60000)
let n=localDay()
if(busy||n==today)return
let count=marks(card).length
today=n;since.max=iso(n)
if(marks(card).length!=count)tape=sound(24000,card)
let back=A.querySelector('button')
transcript()
if(back)A.append(back)
paint()
}
roll()
window.onhashchange=()=>location.reload()
transcript();paint()
document.fonts.load('400 17px Jost').then(paint,paint)
})()
