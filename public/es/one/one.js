/* A tear-off calendar with one reason a day to text somebody: ask for your book back, renew it. Send a gardener one wildflower. Each page opens one of the things here to send. They can miss as many as they like. Which page they’re on stays on that phone, and the reminder is a small calendar file, made on the phone, that goes in their own calendar: pointcast.xyz/one/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),C=$('canvas'),A=$('#go'),B=$('#tear'),F=$('#film'),I=$('#info'),L=$('#link'),D=$('dialog'),H=$('select'),G=GIFT,
{sin,cos,min,max,floor,abs,PI}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
ms=864e5,date=n=>new Date(n*ms),iso=n=>date(n).toISOString().slice(0,10),
today=()=>{let d=new Date;return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/ms},
lines=`fireworks ilumina el cielo para quien llegó a la meta.
midnights ¿qué nombre se merece tantas luces?
smallparty invita a alguien a casa. el gato puede ser el dj.
newyear ¿quién llega al año nuevo antes que tú?
twelve deja que suene el año que compartieron.
everybody un sobre para cada quien en el chat del grupo.
clink brinda por quien te dijo que lo intentaras otra vez.
sparkler escribe ese apodo que ya solo usas tú.
squeeze manda un apretón a alguien que está esperando.
porchlight deja una luz encendida para quien vuelva a casa más tarde.
notyet escribe hoy para el día después del gran día.
sleeps ¿quién más cuenta las noches que faltan?
flowers corta flores para quien conoce hasta la maleza.
bottle manda un saludo sin prisa a quien siempre corre.
noodles escribe «buena suerte» en la sopa.
knit dale las gracias a quien te enseñó a manejar.
clover ¿a quién le vendría bien un poco más de suerte?
drawers regálale a alguien siete pequeñas sorpresas.
itemized haz una lista de esos detalles que tuvo contigo.
overdue averigua quién tiene tu fuente para el horno.
candles regálale a alguien un ensayo de cumpleaños.
ovation aplaude a quien arregló la impresora.
sign reúne las firmas del grupo de siempre para alguien.
greetings manda noticias desde el lado bueno del sofá.
scratch esconde un cumplido para quien nunca presume.
arrivals anuncia una visita. aunque sea un pato.
pack rinde homenaje a quien se estaciona de maravilla en paralelo.
coupon regálale un día sin organizar nada a quien siempre lo organiza todo.
invite invita a alguien a comer pan tostado.
snowglobe guarda en una bola de nieve un lugar que comparten.
folded dibuja la mitad de un animal bastante improbable.
snap ¿todavía se parecen después de tanto tiempo?
cootie hazle a alguien una predicción disparatada.
icebreakers hazle una pregunta breve a quien habla poco.
plane mándale una nota a quien compartía tu pupitre.
fortune predice grandes cosas para quien apenas empieza.
pact hagan un pacto para acabar el rompecabezas. hasta el cielo.
puppets cuéntale cómo se conocieron.
wordsearch esconde una nota para quien adora los crucigramas.
maze que encuentre su nombre por el camino largo.
jigsaw dale una buena pista a quien todo lo adivina.
hunt esconde un tesoro para un día de lluvia.
rps resuelve la gran disputa por el asiento de la ventana.
napkin dibuja cómo llegar a tu banca favorita.
dog que el perro explique lo del correo.
dial dedícale una canción a quien maneja.
for dale el primer lugar en los créditos a quien vive por el cine.
clips/for que por una vez salga en la foto quien las toma.
pass empieza una canción con alguien que siempre tararea.
tape intercambia ocho segundos de música con alguien.
goodmorning dale los buenos días a quien se levanta primero.
goodnight deja una luz para quien lee hasta tarde.
story mete a alguien que ya creció en un cuento para dormir.
recipe pide la receta que reconoces por el olor.
cards escríbele por separado a alguien del chat del grupo.
clips acompaña a alguien hasta que hierva el agua.
painted pinta un «gracias» para tu profe.
fridge deja una nota para quien se roba la leche.
windows pregúntale a alguien qué ve por la ventana.
lunchbox ponle suerte al almuerzo del primer día.
extra publica una pequeña victoria de alguien que quieres.
weatherman manda un poco de sol para mañana.
jar ¿cuánto llevan viviendo en el mismo barrio?
straws ¿a quién le toca ponerle nombre a la lista de canciones?
truths intenta engañar a alguien que estuvo ahí.
slip dale permiso a alguien para irse temprano de la fiesta.
glass guarda unas palabras de ánimo para un lunes.
handshake inventa una forma secreta de saludar.
howareyou vuelve a preguntar. la respuesta puede ser un lío.
jam arma una banda. sáltate el ensayo.
windows enséñale a alguien la luz de las cinco.
overdue pide que te devuelvan el libro. renueva el préstamo.
flowers mándale una flor silvestre a quien cuida un jardín.
goodnight pon a dormir a la ciudad para quien se desvela.
pact queden en llamarse los martes.
tape toca la parte que siempre cantan mal a dúo.
ovation llena el teatro para un primer intento.
invite hazle un lugar en la mesa a quien acaba de llegar.
fridge anuncia que hay pay. aclara de qué.
jar ¿recuerdas la primera vez que se perdieron?
icebreakers pregúntale a alguien qué nombre le pondría a un barco.
fortune predice una victoria contra un ganso.
dog deja que el perro proponga salir a pasear.
coupon ofrece leer las instrucciones.
plane haz un avión de papel con un chiste que solo ustedes entienden.
recipe comparte la receta de ese plato que siempre vuelve vacío.
smallparty arma una fiesta para una sola persona.
lunchbox empaca un poco de suerte para el día del examen.
scratch esconde el plan del fin de semana bajo una capa plateada.
extra informa que alguien vio el calcetín perdido.
dial pon una canción para un viaje de noche en autobús.
sign reúne los agradecimientos para quien organizó todo.
pack deja constancia de la mejor temporada del gato.
slip dale permiso de parar a quien quiere que todo salga perfecto.
howareyou pregúntale cómo está a quien siempre pregunta por todos.
jigsaw regálale una tarde de lluvia a quien adora los rompecabezas.
napkin dibújale a alguien cómo llegar a los tacos buenos.
goodmorning dale los buenos días bien tarde a quien madruga.
itemized dale las gracias a quien hizo fila contigo.
clover manda suerte a quien lo intenta otra vez.
puppets recrea una conversación muy seria con una paloma.
drawers llena de sorpresas una semana en un lugar nuevo.
greetings manda noticias al otro lado de la mesa.
candles deséale a alguien un feliz medio cumpleaños.
knit dale las gracias a quien regó el helecho.
bottle manda una pregunta al otro lado del mar.
cootie predice el futuro de una planta de interior.
snap compara respuestas con alguien de tu antigua clase.
glass guarda un chiste para el próximo tren que se retrase.
cards ¿cuál de sus frases se te quedó?
porchlight deja una luz encendida para alguien que está lejos.
arrivals anuncia tu llegada. por fin.
maze pon a prueba a quien se sabe todos los atajos.
sleeps cuenten las noches que faltan para darse un gusto.
weatherman pronostica aplausos para un debut.
squeeze manda un apretón a otro huso horario.
folded dibuja un monstruo con alguien que siempre tiene los pies en la tierra.
notyet guarda un saludo para su primer día allá.
handshake funda un club para dos. ni una persona más.
jam dale una banda a quien toca la batería en la cocina.
sparkler escríbele a quien también se desvela.
clink brinda por quien guarda la copia de la llave.`.split('\n'),extra=Object.fromEntries(`1224 porchlight deja una luz encendida para quien sigue en camino.
1225 smallparty mándale un poco de compañía a quien se queda en casa.
1226 slip dale permiso a alguien para hacer muy poco.
1231 twelve elijan un momento de este año que quieran guardar.
101 newyear manda el año nuevo cuando den las doce allá.
102 pact haz un plan muy pequeño con alguien que quieres.
214 flowers mándale flores a alguien porque sí.
5 cards si hoy se hace difícil, con un hola bajito basta.
6 squeeze si hoy es complicado, basta con un apretón.
1031 puppets cuenta una historia de fantasmas con un fantasma muy educado.
11 knit da las gracias por un detalle que todavía recuerdas.
621 windows el día más largo del año en el hemisferio norte. enséñense cómo se ve la luz.
1221 goodnight el día más corto del año en el hemisferio norte. manda una luz.
229 bottle manda un saludo desde el día que nos regalaron.`.split('\n').map(x=>[x.split(' ')[0],x.slice(x.indexOf(' ')+1)]))
function page(n){
let d=date(n),m=d.getUTCMonth()+1,j=d.getUTCDate(),w=d.getUTCDay(),k=m*100+j,
s=extra[!w&&(m==5&&j>7&&j<15||m==6&&j>14&&j<22)||m==11&&w==4&&j>21&&j<29?m:k]||lines[(n*37%122+122)%122],
i=s.indexOf(' '),fmt=o=>d.toLocaleDateString('es-MX',{timeZone:'UTC',[o]:'long'})
return [s.slice(0,i),s.slice(i+1),m,j,fmt('weekday'),fmt('month')+' '+d.getUTCFullYear()]
}
let cache=new Map
function sheet(n){
if(cache.has(n))return cache.get(n)
let [,line,m,j,w,month]=page(n),a=document.createElement('canvas'),c=a.getContext('2d')
a.width=900;a.height=756;c.scale(3,3)
function text(s,y,z,f='#233439'){
c.fillStyle=f;c.textAlign='center';c.font=z+'px Georgia,serif';c.fillText(s,150,y,270)
}
c.fillStyle='#fff4d7';c.fillRect(0,0,300,252)
for(let i=0;i<30;i++)c.clearRect(3+i*10,0,5,2)
text(month.toUpperCase(),25,'bold 15')
text(j+'',113,'bold 100','#bc382d')
text(w,142,'italic 25')
c.fillStyle='#cb956a';c.fillRect(31,157,238,1)
let q=[''];c.font='19px Georgia,serif'
for(let x of line.split(' ')){
if(c.measureText(q.at(-1)+x).width>263)q.push('')
q[q.length-1]+=x+' '
}
q.forEach((s,i)=>text(s.trim(),209+(i-(q.length-1)/2)*22,19))
if(cache.size>6)cache.clear()
cache.set(n,a);return a
}
function scene(c,W,H,n,next,p=0,side=1){
let z=min(W/360,H/450),m=date(p>.57?next:n).getUTCMonth()+1,ink='#173747',red='#bf4231',sun='#ffc85b',iv='#fff5d8',
b=(f,...v)=>{c.fillStyle=f;c.fillRect(...v)},
o=(f,x,y,r,h=r,d=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,d,0,7);c.fill()},
l=(f,d)=>{c.fillStyle=f;c.fill(new Path2D('M'+d))}
c.save();b('#193c3c',0,0,W,H)
c.translate(W/2,H/2);c.scale(z,z);c.translate(-180,-225)
for(let i=0;i<360;i+=18)b('#fff3c909',i,0,6,450)
b('#11262788',35,31,310,406);b('#ab7446',23,16,314,410);b('#e6b96c',25,16,310,396)
c.save();c.beginPath();c.rect(30,21,300,155);c.clip()
let g=c.createLinearGradient(0,22,0,149)
g.addColorStop(0,'#'+'467094 182450 248fb2 526488 6eaf99 ed7642 318da9 65428e c04b33 522753 525570 112648'.split(' ')[m-1])
g.addColorStop(1,m==1||m==4?iv:'#ffcb79')
b(g,30,20,300,160)
o(m%2?sun:iv,90+m*61%180,76,24)
for(let i=0;i<13;i++)o('#ffeec644',i*87%300+24,48+i*19%66,37,2)
for(let i=0;i<7;i++)o(i%2?'#365874':'#674762',i*60,155,83,30+19*sin(i*m))
b(m==1?iv:m==5?'#486d51':ink,30,139,300,40)
if(m==1){
o(iv,174,143,38);o(iv,174,91,24);b(ink,143,68,62,5);b(ink,155,44,38,25)
o(ink,164,88,3);o(ink,181,88,3);l(red,'172 94L210 100H172');b(red,148,109,53,9)
}
if(m==12)for(let x of [51,112,226,277]){
let y=118+9*cos(x)
b(red,x,y,46,42);b(ink,x+33,y-19,6,20)
for(let i=0;i<23;i++)b(iv,x-5+i,y-i,56-2*i,2)
for(let i=0;i<3;i++)b(sun,x+6+i*13,y+7,7,12)
}
if(m==2||m==12)for(let i=0;i<80;i++)o(iv,30+299*abs(sin(i)),32+i*47%132,1+i%2)
if(m==2)for(let x=31;x<340;x+=21)for(let i=0;i<51;i++)b(ink,x-i/3,78+25*sin(x)+i,1+i*.66,27)
if(m==3)l(red,'90 166Q210 115 210 81L172 67L217 36L252 69L211 83Q211 121 90 169')
if(m==4){
for(let i=0;i<80;i++)o('#fff8',22+i*79%318,32+i*21%128,.8,6,.23)
b(ink,173,83,4,76);l(red,'101 106Q172 -8 248 106Q210 88 175 106Q143 90 101 106')
}
if(m==5)for(let i=1;i<39;i++){
let x=33+i*91%296,y=159-43*abs(sin(i))
b('#94ac6b',x,y,2,55)
for(let j=0;j<5;j++)o(i%3?iv:red,x+6*sin(j*1.257),y+6*cos(j*1.257),4)
o(sun,x,y,4)
}
if(m==6){
l(iv,'113 131L180 48V131ZM187 124V66L235 124Z')
l(red,'101 135H253L231 152H124Z')
for(let i=0;i<27;i++)b('#ffdd9988',54+i*73%230,149+i*5%19,35,1)
}
if(m==7){
l(iv,'197 155L210 72H242L255 155Z')
b(red,205,91,43,17);b(ink,207,53,38,23);b(sun,213,56,26,16)
l(red,'200 54L226 35L252 54Z')
}
if(m==8){
b(ink,136,93,2,43);b(ink,154,93,2,43);b('#a35b32',134,128,24,16)
for(let i=4;i;i--)o(i%2?red:sun,146,77,11*i,43)
}
if(m==9){
b('#6b3734',172,78,16,93)
for(let i=1;i<37;i++)o('#315849',180+82*sin(i),82+27*cos(6*i),24)
for(let i=1;i<40;i++)o(red,180+86*sin(i*9),81+36*cos(i*5),6)
}
if(m==10)for(let x of [98,250,177]){
b(ink,x,73,7,38)
for(let i=-2;i<=2;i++)o(i%2?'#ea642d':'#f98c2d',x+i*13,128,26,31+10*cos(i))
}
if(m==11){
for(let i=1;i<8;i++)o('#fff8',251-i*23,83-i*6,9+i*2)
b(ink,246,74,17,65);b(red,37,101,252,43)
for(let i=0;i<9;i++){b(sun,44+i*27,107,18,19);o(ink,51+i*27,144,10)}
}
for(let i=0;i<1600;i++)b(i%2?'#fff3':'#24032421',30+i*37%299,21+149*abs(sin(23*i)),2,1)
c.restore()
o(ink,180,30,9);o('#ad8e70',180,27,7);o(iv,178,24,3)
for(let i=0;i<13;i++)b(i%2?'#b28867':'#ecd09b',30,410+i,300,1)
c.translate(30,160)
if(!p)c.drawImage(sheet(n),0,0,300,252)
else{
c.drawImage(sheet(next),0,0,300,252)
let a=sheet(n),f=K((p-.57)/.43)
c.translate(150+side*42*f,410*f*f)
c.rotate(side*.41*sin(f*5))
c.translate(-150,0)
for(let i=0;i<300;i+=2){
let x=side>0?i:298-i,u=max(0,floor(p*55)/30-x/300),y=75*u*u+13*f*sin(i/53+f*12)
b('#44242442',i,y+7,2.1,248)
c.drawImage(a,i*3,0,8.4,756,i,y,2.8,252-37*u)
b('rgba(95,42,18,'+(.19*sin(u*6)**2)+')',i,y,2.1,252-37*u)
}
}
c.restore()
}
let day=today(),n=day,key='one',sent=location.hash||location.pathname.includes('/you'),bad='',hint,hand,anim,p=0,side=1,ac,last=-5,speed=1,film,movie,file,queue,tape
if(sent)try{
let s=G.read(),k=Date.parse(s)/ms
if(typeof s!='string'||iso(k)!=s||!Number.isInteger(k))throw 0
n=k
}catch{n--;bad="falta parte del enlace. igual hay regalo."}
else try{
let k=+localStorage[key]
if(Number.isInteger(k)&&k<day&&k>0)n=k+1
else{n=day-1;hint=true}
}catch{}
function draw(c,t,w,h){
let d=F.disabled?film:n,i=min(3,floor(t/2.3))
scene(c,w,h,d-3+i,d-2+i,i==3?0:K((t-i*2.3-.55)/1.65),i==1?-1:1)
}
function sound(r,single=false){
let b=new AudioBuffer({length:r*(single?1.65:12),sampleRate:r,numberOfChannels:1}),a=b.getChannelData(0),s=17,v=0
for(let i=0;i<1.65*r;i++){
let t=i/r,x=(s=s*16807%2147483647)/1073741824-1
v+=.19*(x-v)
for(let j=0;j<(single?1:3);j++)a[i+(single?0:Math.round((.55+j*2.3)*r))]=((x-v)*.18*Math.exp(-6*(t/.03%1))*K((.92-t)*30)+.23*v*sin(t*5)**2)*min(1,t*200,(1.65-t)*12)
}
return b
}
window.ONE={seconds:12,draw,sound}
function paint(){scene(C.getContext('2d'),1080,1350,n,sent?day:n+1,p,side)}
function ui(){
let [path,line,,j,w,m]=page(n)
A.href=AT(path);A.textContent='abrir '+(({'squeeze':'un apretón','porchlight':'la luz de la entrada','notyet':'una carta','sleeps':'la cadena de papel','bottle':'la botella','noodles':'la sopa','knit':'el tejido','clover':'el trébol','drawers':'siete cajones','itemized':'un recibo','overdue':'el carnet de biblioteca','candles':'el pastel','ovation':'el teatro','sign':'una tarjeta para firmar','greetings':'una postal','scratch':'un raspadito','arrivals':'el tablero de la estación','pack':'un sobre de tarjetas','coupon':'los cupones','invite':'una invitación','snowglobe':'la bola de nieve','folded':'el dibujo doblado','cootie':'un adivinador de papel','icebreakers':'pastel o pay','plane':'un avión de papel','fortune':'una galleta','pact':'un pacto','puppets':'los títeres','wordsearch':'una sopa de letras','maze':'un laberinto','jigsaw':'un rompecabezas','hunt':'una búsqueda del tesoro','rps':'piedra, papel o tijera','napkin':'un mapa en una servilleta','dog':'el mensaje del perro','dial':'la radio','for':'una película','clips/for':'un corto','pass':'la canción','tape':'una cinta','goodmorning':'buenos días','goodnight':'buenas noches','story':'un cuento para dormir','recipe':'una receta en una tarjeta','cards':'las tarjetas','clips':'los videos','painted':'una pintura','fridge':'el refri','windows':'tu ventana','lunchbox':'la lonchera','extra':'la portada','weatherman':'el pronóstico','jar':'el frasco','straws':'los palitos','truths':'el detector de mentiras','slip':'un permiso','glass':'la cajita roja','handshake':'el saludo secreto','howareyou':'¿cómo estás?','jam':'la banda','smallparty':'una fiesta pequeña','newyear':'medianoche allá','twelve':'el año en doce','everybody':'tu lista','clink':'un brindis','sparkler':'una bengala','midnights':'un nombre a medianoche'})[path]||path)
B.hidden=sent?n==day:n>=day
B.textContent=sent?'volver a hoy':'arrancar'
$('#jump').hidden=!!sent||n>=day-1
$('#send').textContent='enviar esta hoja'
I.textContent='';L.hidden=true
if(!F.disabled)F.textContent=file&&film==n?'enviar el video':'en video'
$('#say').textContent=bad||(hint&&n<day?'anda, tira hacia abajo.':sent?"vi esto y pensé en ti.":'puedes saltarte todos los días que quieras.')
C.setAttribute('aria-label',w+' '+j+' '+m+'. '+line)
paint()
}
function play(x,length=2,rate=1){
try{
ac??=new AudioContext();ac.resume().catch(()=>{})
let s=ac.createBufferSource()
s.buffer=tape??=sound(24000,true);s.playbackRate.value=rate
s.connect(ac.destination);s.start(0,x,length)
}catch{}
}
function tear(){
if(B.hidden)return
if(anim){queue=true;return}
let t=now(),start=p
speed=t-last<2.4?min(3,speed+.6):1;last=t
play(p*1.65,2,speed);anim=true
function frame(){
p=calm.matches?1:start+(now()-t)*speed/1.65
if(p<1){paint();requestAnimationFrame(frame);return}
p=0;anim=false
if(sent){sent=false;bad='';n=day}
else{n++;if(!location.hash&&!location.pathname.includes('/you'))try{localStorage[key]=n-1}catch{}}
ui()
if(queue){queue=false;tear()}
}
frame()
}
B.onclick=tear
$('#jump').onclick=()=>{
if(anim||hand)return
n=day
try{localStorage[key]=day-1}catch{}
ui()
}
C.onpointerdown=e=>{
if(e.button||!e.isPrimary)return
if(anim)return
C.setPointerCapture(e.pointerId);hand=e
side=e.clientX<C.getBoundingClientRect().left+C.clientWidth/2?1:-1
}
C.onpointermove=e=>{
if(e.pointerId!=hand?.pointerId||B.hidden||calm.matches)return
let q=.54*K((e.clientY-hand.clientY-9)/145)
if(floor(q*55)>floor(p*55))play(.03,.027)
p=q;paint()
}
C.onpointerup=e=>{
if(e.pointerId!=hand?.pointerId)return
let y=e.clientY-hand.clientY
hand=null
if(!B.hidden&&y>35)return tear()
p=0;paint()
if(abs(y)<10)read()
}
function read(){G.bigger(C.getAttribute('aria-label'))}
C.onclick=e=>{if(!e.detail)read()}
C.onkeydown=e=>{
if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)read()}
}
C.onpointercancel=C.onlostpointercapture=e=>{if(hand?.pointerId==e.pointerId){hand=null;p=0;paint()}}
function check(){
let d=today()
if(d!=day&&!anim){day=d;I.textContent='';L.hidden=true;if(!F.disabled)F.textContent='en video';ui()}
}
setInterval(check,15000)
G.nap(()=>{G.close(ac);ac=null;hand=null;if(!anim)p=0},()=>{check();paint()})
onhashchange=()=>location.reload()
ui()
let home=location.origin+'/es/one/'
$('#send').onclick=()=>G.send(home+'you/#'+G.write(iso(n)),{info:I,box:L})
for(let i=0;i<12;i++)H.add(new Option((i||12)+' a. m.',i))
H.value=8
$('#rem').onclick=()=>D.showModal()
$('#back').onclick=()=>D.close()
function save(b,n){
let a=document.createElement('a')
a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
$('#save').onclick=()=>{
let d=new Date,h=+H.value,t=d.toISOString().replace(/[-:]|\.\d+/g,'')
let s=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//pointcast//one//EN','BEGIN:VEVENT','UID:'+t+'@pointcast.xyz','DTSTAMP:'+t.slice(0,15)+'Z','DTSTART:'+iso(today()+(d.getHours()>=h)).replaceAll('-','')+'T'+('0'+h).slice(-2)+'0000','RRULE:FREQ=DAILY','TRANSP:TRANSPARENT','SUMMARY:una excusa al día','URL:'+home,'DESCRIPTION:'+home,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:una excusa al día','TRIGGER:PT0S','END:VALARM','END:VEVENT','END:VCALENDAR','']
save(new Blob([s.join('\r\n')],{type:'text/calendar'}),'one.ics');D.close()
I.textContent='abre one.ics y agrégalo a tu calendario para recibir un recordatorio diario.'
}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opt,sound:true})).ok&&m.film).catch(()=>{})
F.onclick=async()=>{
if(file&&film==n){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
return save(file,file.name)
}
if(!movie)return I.textContent='prueba con el enlace'
film=n;file=null;F.disabled=true
try{
let m=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=Math.round(p*100)+'%'})
file=new File([m.blob],'one.mp4',{type:'video/mp4'});F.textContent=film==n?'enviar el video':'en video'
}catch{F.textContent='reintentar'}
F.disabled=false
}
})()
