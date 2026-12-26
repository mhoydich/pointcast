/* Bingo for a room full of people: new year’s eve, a family lunch, a wedding, a long car ride, a work party, the airport, moving house, the first day back. One link for everybody. Each of them types a name and gets a card of their own, and marks a square when it really happens: somebody counts up, the oven clock wins. Eight lists to start from, or write your own. The card and the name stay on that phone, so a winner shows the picture: pointcast.xyz/bingo/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,C=$('canvas'),D=$('dialog'),P=$('select'),F=$('#film'),A=$('#win'),M=$('#more'),Y=$('#say'),N=$('form'),H=$('footer'),U=$('section'),I=$('dialog div'),B=$('#link'),W=$('textarea'),L=G.letters,
{sin,cos,min,max,exp,floor,PI}=Math,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
sets=`fin de año|tres relojes oficiales|perro con corbatín|el dip tiene su propia cuchara|las doce sin sonido|cohete de prueba a las ocho|guirnalda en la lámpara|¿es en vivo?|papas en el tazón bueno|el gato se va a las diez|alguien cuenta de uno a diez|festejan antes en la casa de al lado|un tenedor en el dip|visita dormida en el sofá|el diez dura un minuto|todos se equivocan en la misma estrofa|¿cohete o bote de basura?|foto de grupo del techo|gana el reloj del horno|confeti del año pasado|alguien graba la tele|perro con el gorro del año pasado|nos vemos el año que viene|videollamada de puro cielo|una corneta a todo volumen
comida familiar|silla del piso de arriba|dos tipos de chícharos|el plato da toda la vuelta a la mesa|perro bajo la mejor silla|¿quién hizo esto?|le corrigen la historia a alguien|una lata de botones|guardan el papel aluminio|los platos chicos|foto de un cobertizo|demasiados tenedores|un tenedor dirige la orquesta|salsa en una taza|suena el timbre a la hora del postre|el gato toma asiento|la mesa se alarga|revelan el ingrediente secreto|tu lugar de siempre|una tapa misteriosa|se escapa un chícharo|el clima en tres ciudades|despedida en el pasillo|más té después del adiós|saludo a través del vidrio
boda|flores en un auto|primer plano del anillo|alguien afina un chelo|paraguas a juego|zapatos de gala diminutos|alguien desenvuelve un dulce sin hacer ruido|saludo con sombrero|la puerta delata a quien llegó tarde|un sí a todo pulmón|confeti en una bolsa|¿adónde miramos?|el viento se lleva un programa|festeja la mesa seis|una cuchara contra una copa|discurso en el celular|prohíben contar una historia|pastel de varios pisos|una personita baila sola|una chaqueta guarda el lugar|el dj también canta|la conga pierde la cola|abanico de servilleta|taxi para las flores|«otra canción» dos veces
viaje largo en auto|cable equivocado|¡primera vaca!|ruido de bolsa|eco en el túnel|¿todavía estamos aquí?|el mapa da vueltas|desfile de tractores|baja la ventana y la vuelve a subir|se va la señal justo en el coro|nos rebasa un perro|uva perdida|¿kilómetros o minutos?|otra vez la misma camioneta roja|saludo desde un puente|una nube con forma de pan tostado|desvío para ver el paisaje|¿quién vio el mar primero?|plátano en el tablero|una oveja en un techo|se nos acaba de pasar la salida|silencio general|esta parte ya nos la sabemos|baja la música para ver mejor|aplausos de la grava
fiesta del trabajo|gafete al revés|los vasos de cartón buenos|aparece un cuarto tranquilo|música elegida por comité|se suma la impresora|¿quién reservó esto?|una planta con gafete|fila de pays pequeños|alguien trae un juego de preguntas|el proyector dice que no|nombre de equipo demasiado largo|foto junto al elevador|apuntes en servilletas|discurso por encima de la música|hummus con etiqueta|vetan una canción|una planta gana un premio|ballet de sillas de oficina|alguien le pone letrero al pastel|un agradecimiento muy formal|desaparecen todas las plumas|confusión de abrigos|pastel para mañana|todo el elevador canta
aeropuerto|una bolsa con bandeja propia|la pantalla dice que esperes|un calcetín sin pareja|carrera en el pasillo móvil|alguien corre con botas|maleta diminuta con ruedas|una fila para hacer fila|otra última llamada|por la ventana solo se ve el ala|saludo a quien pilota el avión|un enchufe y seis celulares|una almohada de gira|otra vez el pasaporte|la puerta cambia de lado|se levanta el grupo cinco|una maleta con moño|café sobre una maleta|picnic en la puerta nueve|un cono naranja solitario|se acaba la alfombra|bañan al avión|debate sobre el número de asiento|última llamada para lee|alguien aplaude
mudanza|primero la tetera|caja que dice «cosas»|el camión da reversa dos veces|aparece la llave vieja|se atora la llave nueva|sobra un tornillo|un zapato sostiene la puerta|¿y de lado cabe?|la planta viaja adelante|aparece la cinta perdida|caja de cajas|pizza en el piso|¿quién empacó las tazas?|un dibujo viejo diminuto|lámpara sin pantalla|interruptor misterioso|un cuarto cambia de nombre|el sofá se toma un descanso|una silla hace de mesa|saludan desde la casa de al lado|la caja de libros pesa demasiado|la caja que dice «ligera» miente|primer clavo|eco en el cuarto de antes
primer día de vuelta|se me olvidó la clave|el reloj sigue mal|una taza nueva|sobrevive el chiste de siempre|dos holas a la vez|el lugar de siempre|la pluma necesita entrar en calor|a una planta le fue muy bien|olor a pintura nueva|una puerta muy lenta|¿dónde iba esto?|alguien dice «el año pasado»|el lápiz dice «hotel»|almuerzo a las once|un atajo nuevo|¿quién movió el reloj?|nota vieja en la bolsa|un nombre dos veces|las galletas buenas|una hoja impecable|¿apenas es martes?|lluvia a la hora de salir|una cara conocida al volante del bus|el mismo charco de siempre`.split("\n").map(s=>s.split("|"))
let v=[1,'lo logramos',sets[0].slice(1)],bad='',who='',d,marks,award,photo,file,movie,clip,ac,frame,start=0,last=-1,prize=false
const unique=l=>new Set(l.map(s=>s.trim().normalize().toLowerCase().replace(/\s+/g,' '))).size==l.length
function valid(a){
let ok=s=>typeof s=='string'&&s.trim()&&L(s).length<=42
return Array.isArray(a)&&a.length==3&&Number.isInteger(a[0])&&ok(a[1])&&Array.isArray(a[2])&&a[2].length>=16&&a[2].length<=24&&a[2].every(ok)&&unique(a[2])&&G.write(a).length<2400
}
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read()
if(!valid(a)||location.hash.length>2400)throw 0
v=a
}catch{bad="falta parte del enlace. igual hay regalo."}
let key='bingo.'+G.write(v)
function deal(a,n){
let l=a[2].slice(),h=7
for(let s of G.write(a)+n)h=(h*131+s.codePointAt(0))%4294967291
let r=Array.from({length:15},()=>{
h=(h*48271+1)%4294967291
return l.splice(h%l.length,1)[0]
})
r.splice(5,0,a[1]);return r
}
let lines='0123 4567 89ab cdef 048c 159d 26ae 37bf 05af 369c'.split(' ').map(s=>[...s].map(x=>parseInt(x,16))),
win=m=>lines.find(l=>l.every(i=>m[i]))
function draw(c,t,w,h,live=false){
let [a,n]=live?[d,who]:clip||[deal(v,'junto al dip'),'junto al dip'],m=live?marks:a.map((_,i)=>i==5||i<4&&t>=1.5+2*i?i+1:0),
line=win(m),full=m.every(Boolean),u=live?t:t-7.5,l=live?prize:u>=0,g=l?E(u*2):0,
ink='#143c44',red='#b33130',iv='#ffedc2',gold='#ffc454',z=min(w/360,h/450),
b=(f,...p)=>{c.fillStyle=f;c.fillRect(...p)},
o=(f,x,y,r,h=r,j=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,j,0,7);c.fill()},
at=(x,y,r=0)=>{c.save();c.translate(x,y);c.rotate(r)},pop=()=>c.restore(),
txt=(s,x,y,k,w,f=ink)=>{c.direction=G.way(s);c.textAlign='center';c.fillStyle=f;c.font='700 '+k+'px Jost,system-ui';c.fillText(s,x,y,w)},
grad=(x,y,...f)=>{let q=c.createLinearGradient(0,0,x,y);f.forEach((v,i)=>q.addColorStop(i/(f.length-1),v));return q}
at(w/2,h/2);c.scale(z,z);c.translate(-180,-225)
b(grad(0,102,l?'#803644':'#19363b',l?'#ef9853':'#548077','#2a2526'),-400,-400,1200,1300)
for(let x=0;x<360;x+=12)b('#31162122',x,0,3,100)
if(l){
at(180,89,1.5)
for(let i=0;i<24;i++){
c.rotate(.14);b('#ffcc6226',0,0,11,230)
}
pop()
for(let i=0;i<64;i++){
at((i*133+8*sin(i+u*4))%360,(i*57+u*35)%98,i+u)
b([red,iv,gold][i%3],-2,-3,4,6);pop()
}
}
for(let i=0;i<25;i++){
let x=i*15,y=6+10*sin(i*.39)**2
o(ink,x,y-4,3)
if(g){c.globalAlpha=g;for(let j=1;j<6;j++)o('#ffd76b30',x,y,5*j);c.globalAlpha=1}
o(l?iv:'#ad9970',x,y,3,4)
}
for(let i=0;i<4;i++){
at(30+i*2,75-i*6,-.09)
for(let j of [-17,17])b(ink,j,0,3,33)
b(ink,-20,-26,4,30);b('#943430',-22,-27,33,17);b('#da7550',-22,-27,33,2);b(ink,-22,0,46,6);b('#df8150',-22,0,46,2);pop()
}
b(ink,293,77,65,5)
for(let i of [299,348])b(ink,i,81,4,23)
at(324,53-(full?g*(11+4*sin(u*6)):0))
if(full)for(let j of [-1,1])for(let i=0;i<5;i++)o(iv,j*(23-i*2),i*5-10,13,4,j*(.45*sin(u*14)-.3))
b(grad(-17,0,'#867763',iv,'#718582'),-16,-20,32,37)
b('#fff9',6,-19,3,34);b(ink,-18,-22,36,4);o(ink,0,-24,4)
b(ink,-12,17,24,7);b(ink,-22,5,11,4);b(ink,-23,2,4,12)
if(full)for(let j of [-1,1])o(ink,j*6,-5,2,3)
pop()
let title=l?full?'CARTÓN LLENO':'¡BINGO!':'BINGO'
if(l)for(let x=-2;x<4;x++)txt(title,180+x,58+sin(x*4)*2,46,218,ink)
txt(title,182,60,46,218,red);txt(title,180,58,46,218,l?iv:'#ffdfa6')
b(ink,57,64,236,23)
let j=min(3,floor(t/2)),call=!live&&!l
txt(call?a[j]:n||'ejemplo · pon tu nombre abajo',175,81,16,223,iv)
if(l){
at(33,47,-.22)
for(let x of [-12,1])b(red,x,5,11,34)
for(let i=0;i<16;i++)o(red,18*sin(i*.393),18*cos(i*.393),6)
o(gold,0,0,19);o(ink,0,0,16);txt('★',0,8,24,28,gold);pop()
}
b('#4d211b',5,94,352,356);b(iv,3,91,354,357)
for(let i=0;i<1100;i++)b('#74371014',6+i*139%347,92+i*i*17%352,1+i%3,1)
for(let i=0;i<=4;i++){
b(red,11+84*i,100,2,330);b(red,11,100+82*i,338,2)
b(ink,13+84*i,100,1,330);b(ink,11,102+82*i,338,1)
}
a.forEach((s,i)=>{
at(54+i%4*84,142+(i>>2)*82)
if(i==5){b('#ffd67f',-40,-39,81,79);txt('★ LIBRE ★',0,-26,10,74)}
if(m[i]){
let r=m[i]*45,k=live?i==last?t:1:t-1.5-2*i
if(i==5)k=1
at(5*sin(r),5*cos(r))
let y=.76+.24*E(k*5)
c.scale(y,y)
o('#d423355a',0,0,38,37);o('#c4122625',1,1,35,34)
for(let j=0;j<70;j++){
let a=j*2.4,x=sin(a),y=cos(a),d=35+3*sin(r+j*8)
o('#c3152821',x*d,y*d,3,4);o('#b815273a',x*(d+6),y*(d+5),1)
o('#ffefc45c',x*32*sin(r*j),y*34*sin(r*j),1.3)
}
pop()
}
if(l&&(full||line.includes(i))){
c.strokeStyle=red;c.lineWidth=3;c.strokeRect(-38,-37,77,74)
}
let q=L(s),rows=[]
c.font='700 14px Jost,system-ui'
while(q.length){
let j=min(q.length,15)
while(j>1&&c.measureText(q.slice(0,j).join('')).width>75)j--
let k=q.lastIndexOf(' ',j)
rows.push(q.splice(0,j==q.length?j:k>0?k+1:j).join('').trim())
}
let f=min(14,(i==5?57:72)/rows.length-1)
rows.forEach((r,j)=>txt(r,0,(i==5?6:0)+.35*f+(j-(rows.length-1)/2)*(f+1),f,76))
pop()
})
txt(l?(full?'★ LLENO ★  ':'★ LÍNEA ★  ')+(live?award[1]:'cuatro en línea'):full?'la tetera alzó el vuelo':'✦   A P I L A R   S I L L A S   A L   T E R M I N A R   ✦',180,443,11,317,red)
if(!live&&t<8){
let k=t%2,y=E((k-.8)*1.5)*E((2-k)*3)
at(54+84*j,142-275*(1-y),.32)
o('#56233199',0,0,26,10);b(red,-21,-26,42,26);b(ink,-26,-125,52,104);b(red,-23,-120,46,86);b('#fff6',-19,-118,6,92);txt('★',0,-57,30,40,iv);pop()
}
pop()
}
function sound(rate,hit){
let b=new AudioBuffer({length:rate*(hit?2:12),sampleRate:rate,numberOfChannels:1}),x=b.getChannelData(0),r=1
function add(o,n,f){
for(let i=0;i<n*rate;i++){
let t=i/rate
x[Math.round(o*rate)+i]+=f(t,(r=r*16807%2147483647)/1073741824-1)*K(t*900)*K((n-t)*30)
}
}
for(let j=0;j<(hit?1:4);j++){
let q=hit?0:1.5+2*j
if(!hit)add(q-1.4,.6,t=>.19*sin((1800+j*350)*t)*exp(-6*t))
add(q,.24,(t,r)=>.52*sin(t*450+9*(1-exp(-85*t)))*exp(-22*t)+.26*r*exp(-37*t)+.1*sin(1411*t)*exp(-43*Math.abs(.064-t)))
}
if(hit!=1)[0,4,7,12,16,19,24].slice(0,hit==3?7:4).forEach((k,i)=>add((hit?0:7.5)+.11+i*.107,1,t=>.17*sin(t*1960*2**(k/12))*exp(-5*t)))
return b
}
window.BINGO={seconds:12,draw,sound}
function paint(){
cancelAnimationFrame(frame)
let t=matchMedia('(prefers-reduced-motion: reduce)').matches?5:now()-start
draw(C.getContext('2d'),t,C.width,C.height,true)
if(t<(prize?3:.26))frame=requestAnimationFrame(paint)
}
function save(){
try{localStorage[key]=who;localStorage[key+'.'+who]=JSON.stringify([marks,award,prize])}catch{Y.textContent+=' · solo en esta pestaña'}
}
function show(){
for(let [i,b] of [...U.children].entries())b.setAttribute('aria-pressed',!!marks[i])
M.hidden=!prize||marks.every(Boolean)
A.hidden=!award
Y.textContent=bad||(prize?(M.hidden?'¡cartón lleno! a la tetera le salieron alas.':'¡bingo!')+' ¿en el mismo minuto? victoria compartida.':who?award?marks.filter(x=>!x).length+' para llenar el cartón · toca otra vez para deshacer':'cuatro en fila, columna o diagonal · toca otra vez para deshacer':'mismo nombre, mismo cartón · si alguien se llama igual que tú, añade una inicial')
A.disabled=!photo
if(award&&photo?.award!=award){
A.disabled=true
let a=document.createElement('canvas'),p=marks,l=prize,f=award
a.width=1080;a.height=1350;marks=f[0];prize=true
draw(a.getContext('2d'),3,1080,1350,true)
marks=p;prize=l
a.toBlob(b=>{if(b&&award==f){photo=new File([b],'bingo.png',{type:b.type});photo.award=f;A.disabled=false}})
}
paint()
}
function dab(i){
if(!who||i==5)return
bad='';last=i;start=now()
marks[i]=marks[i]?0:1+floor(Math.random()*999)
let full=marks.every(Boolean),hit=1
prize=false
if(!win(marks))award=null
else if(award&&!marks[i]&&award[0][i]){
let old=award[0].slice()
old[i]=0
award=win(old)?[old,award[1]]:null
}
if(win(marks)&&(!award||full)){
award=[marks.slice(),new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})];prize=true;hit=full?3:2
}
try{
ac??=new AudioContext()
ac.resume().catch(()=>{})
let s=ac.createBufferSource()
s.buffer=sound(24000,hit);s.connect(ac.destination);s.start()
}catch{}
show();save()
}
let big=document.createElement('button')
big.textContent='letra grande'
big.onclick=()=>{big.textContent=U.classList.toggle('list')?'tarjeta':'letra grande';U.firstChild.focus()}
U.parentElement.before(big)
function play(n){
big.hidden=!n
who=n;d=deal(v,n||'junto al dip')
H.hidden=U.hidden=!n;N.hidden=!!n
marks=d.map((_,i)=>+(i==5));award=null;prize=false
if(n)try{
let r=JSON.parse(localStorage[key+'.'+n])
if(Array.isArray(r?.[0])&&r[0].length==16&&r[0][5]&&(!r[1]||r[1][0]?.length==16))[marks,award,prize]=r
}catch{}
U.replaceChildren()
d.forEach((s,i)=>{
let b=document.createElement('button')
b.setAttribute('aria-label','fila '+(1+(i>>2))+', columna '+(1+i%4)+', '+(i==5?'libre, ':'')+s)
if(i==5)b.setAttribute('aria-disabled','true')
b.textContent=(i==5?'libre · ':'')+s
b.onclick=()=>dab(i);U.append(b)
})
start=-5;show()
if(n)save()
}
function join(n){
n=n.trim().normalize()
if(!n||L(n).length>20)return Y.textContent='tu nombre · hasta 20 letras'
bad='';play(n);U.firstChild.focus({preventScroll:true})
}
N.onsubmit=e=>{e.preventDefault();join(N.elements[0].value)}
for(let s of ['dj','junto al dip','acompañante','quien habla poco','papá','el gato']){
let b=document.createElement('button');b.type='button';b.textContent=s;b.onclick=()=>join(s);$('form div').append(b)
}
$('#name').onclick=()=>{try{localStorage.removeItem(key)}catch{}
N.reset();play('');N.elements[0].focus()}
M.onclick=()=>{prize=false;show();save()}
A.onclick=()=>photo?share(photo):show()
let opt={width:1080,height:1350,fps:30},id=location.hash&&!bad?v[0]:Date.now()
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
async function share(f){
let files=[f]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(f);a.download=f.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
G.fit(D)
$('#make').onclick=()=>D.showModal()
$('#back').onclick=()=>D.close()
P.add(new Option('esta partida'))
sets.forEach(([s])=>P.add(new Option(s)))
let X=$('dialog input')
X.value=v[1];W.value=v[2].join('\n')
D.oninput=()=>{id=Date.now();file=null;I.textContent='';B.hidden=true;F.textContent='en video'}
P.onchange=()=>{W.value=(P.selectedIndex?sets[P.selectedIndex-1].slice(1):v[2]).join('\n');D.oninput()}
function draft(){
let a=[id,X.value.trim(),W.value.split('\n').map(s=>s.trim()).filter(Boolean)]
if(valid(a))return a
let k=[a[1],...a[2]].findIndex(s=>L(s).length>42)
I.textContent=k>=0?(k?'línea '+k:'casilla libre')+' · máximo 42 letras':a[2].length<16||a[2].length>24?'de 16 a 24 líneas, por favor':!unique(a[2])?'hay una línea repetida':!a[1]?'escribe algo en la casilla libre':'un poco más corto para que quepa en el enlace'
}
$('#join').onclick=()=>{let a=draft();if(a){D.close();location.href='/bingo/you/#'+G.write(a)}}
$('#send').onclick=()=>{
let a=draft()
if(a)G.send(location.origin+'/es/bingo/you/#'+G.write(a),{info:I,box:B})
}
D.oncancel=e=>{if(clip)e.preventDefault()}
F.onclick=async()=>{
if(file)return share(file)
let a=draft()
if(!a)return
if(!movie)return I.textContent='prueba con el enlace'
D.inert=true;clip=[deal(a,who||'junto al dip'),who||'junto al dip']
try{
let r=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=Math.round(p*100)+'%'})
file=new File([r.blob],'bingo.mp4',{type:'video/mp4'});F.textContent='enviar el video'
}catch{F.textContent='reintentar'}
finally{clip=null;D.inert=false}
}
try{who=localStorage[key]||''}catch{}
play(who)
document.fonts.load('700 16px Jost').then(()=>{photo=null;show()},paint)
G.nap(()=>{G.close(ac);ac=null;cancelAnimationFrame(frame)},paint)
window.onhashchange=()=>location.reload()
})()
