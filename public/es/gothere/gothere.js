/* The day you got here. A little book for somebody new, made by everybody who was there or wished they were: one line each, by link, and at the end it’s eight pages from one sheet, with one cut and no staples. A stork in half-glasses binds it. It never asks about weight, or the hour, or the hospital, or a boy or a girl, or how it went, it doesn’t suppose who’s in the family, and there’s a quiet way out for today. The lines travel in the links and nowhere else: pointcast.xyz/gothere/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#scene'),W=$('#work'),D=$('#more'),B=$('#link'),I=$('#status'),S=$('#sound'),F=$('#film'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 {min,max,cos,sin,PI,abs,round,floor,exp}=Math,TAU=PI*2,K=t=>min(1,max(0,t)),E=t=>K(t)**2*(3-2*K(t)),
 now=()=>performance.now()/1000,seconds=16
const motifs="toast sky pin speech phone music dog shoe loaf knot window kite moon eye pot drop cup bird bus key tree fruit clock note lamp bowl radio rain book flower button star envelope bell chair pan leaf bag pencil thread".split(" "),words=`
title the day you got here.|el día que llegaste.
home pointcast|pointcast
off sound off|sin audio
on sound on|sonido
retry retry sound|reintentar
hero a stork in half-glasses sets a line of type. a thimble on one feather, a bone folder in the other wing.|una cigüeña con lentes de media luna arma una línea de texto. lleva un dedal en una pluma y una plegadera en la otra ala.
intro one line from each of us. one sheet of paper. a little book to read together.|una línea de cada quien. una hoja de papel. un librito para leer tú y yo.
start start a book|crear libro
sample read a little one|ver un ejemplo
shelf books on this device|mis libros
maker who’s the book for?|¿para quién es?
name first name or nickname · 14 letters|nombre o apodo · 14 letras
privacy no last names or addresses, please. anyone with a link can read what’s in it.|sin apellidos ni direcciones. cualquiera con el enlace puede leer lo que lleva.
date a day to put on the cover|una fecha para la portada
go make the cover|hacer portada
badName give me a name in 1 to 14 letters.|escribe un nombre de 1 a 14 letras.
badDay choose a real day, today or earlier.|elige una fecha válida hasta hoy.
back go back|volver
close close|listo
new another book|otro libro
for for {name}|para {name}
dateLine {name} · {date}|{name} · {date}
invite invite someone|invitar
inviteNote this link shows the name and date. send it to someone you’d like a line from, even if they were far away. ask them to send their link back to you.|este enlace muestra el nombre y la fecha. mándaselo a quien quieras invitar, aunque estuviera lejos. pídele que te mande el enlace con su respuesta.
different another hand of three|otro trío
deal the common link draws three at random. for different trios, send a separate hand to each person. after thirteen hands, some questions come round again.|el enlace común reparte tres al azar. para dar tríos distintos, manda uno a cada persona. después de trece tríos se repiten algunas preguntas.
common one link for everybody|enlace común
mine add my line|mi línea
join put links together|unir enlaces
collect in this tab, paste each reply link in turn. you can add a book link too. each line goes in once. sixteen fit.|pega aquí los enlaces de respuesta, uno por uno. también puedes añadir el de otro ejemplar del libro. cada línea cuenta una vez. caben dieciséis.
paste paste a reply or book link|pega un enlace de respuesta o de libro
add add to the book|añadir
added the new lines are in.|ya están en el libro.
same that’s already in the book.|ya está en el libro.
wrong this belongs to a different book.|es de otro libro.
invalid paste the whole reply or book link.|pega el enlace completo de la respuesta o del libro.
full that would make more than sixteen. the book is unchanged.|pasarían de dieciséis. el libro sigue igual.
keep save here with future replies|guardar aquí con respuestas
combineSaved combine with saved copy|unir con la copia local
count {n} of 16 lines|{n} de 16 líneas
kept saved in this browser. lines you add here will be saved too. keep a link to the book as a backup.|guardado en este navegador. también se guardarán las líneas que añadas aquí. guarda el enlace del libro por si acaso.
startTemp to collect replies, save the cover here or keep this tab open and paste each link under “put links together.”|guarda la portada aquí o deja abierta esta pestaña y pega cada respuesta en «unir enlaces».
temp this copy is only in this tab. before reloading or leaving, use “send it” and keep every part.|esta copia solo está en esta pestaña. antes de recargar o salir, toca «enviar» y guarda todas las partes.
blocked this browser couldn’t save the book. leave this tab open and paste replies here. keep a copy of every link.|este navegador no pudo guardar el libro. deja abierta esta pestaña y pega aquí las respuestas. guarda cada enlace.
empty no books saved here yet.|aún no hay libros guardados aquí.
forget forget this copy|borrar copia
sure remove this book from this browser? links already sent will still open.|¿borrar el libro de este navegador? los enlaces enviados seguirán funcionando.
desk the binder’s table|mesa de trabajo
open open the book|leer libro
choose pick one for {name}.|elige una para {name}.
prompt “a yellow sock” is a whole answer. you can pick something for later, too.|«un calcetín amarillo» ya es una respuesta. también puedes elegir algo para después.
skip not today|hoy no
noShelf this browser can’t show saved books right now.|este navegador no puede mostrar los libros guardados ahora.
more three different questions|otras tres
answer your line · 90 letters|tu línea · 90 letras
sign how you’d like to sign · 16 letters|tu firma · 16 letras
signNote a first name or nickname is enough. anyone with your reply link or the book can read your line and signature.|basta tu nombre o apodo. quien tenga el enlace de tu respuesta o el libro podrá leer tu línea y tu firma.
badLine write a line in 1 to 90 letters.|escribe de 1 a 90 letras.
short that line takes more space than the link has. try a little less.|no cabe en el enlace. prueba con algo más corto.
badSign sign in 1 to 16 letters.|firma con 1 a 16 letras.
set preview my line|ver mi línea
edit edit line|editar
return send this line back to whoever asked. they’ll put the book together. anyone with this link can read your line.|devuelve tu línea a quien te invitó. ahí se arma el libro. cualquiera con este enlace puede leer tu línea.
sendBack send it back|devolver
reply a line for {name}.|una línea para {name}.
found there’s a copy of this book here. add this line to it?|aquí hay una copia del libro. ¿añades esta línea?
notFound if your book is open elsewhere, paste this link there under “put links together.” or start here and paste the other replies.|si tienes el libro abierto en otra parte, pega este enlace allí, en «unir enlaces». también puedes empezar aquí y pegar las demás respuestas.
use start with this line|empezar aquí
bind watch the sheet fold|ver los dobleces
motion one sheet becomes a book in six steps.|en seis pasos la hoja se vuelve libro.
next next page|siguiente
prev previous page|anterior
page page {n} of 8|página {n} de 8
last this one’s yours.|esta es tuya.
blank an empty page. at the very bottom, in tiny letters,|una página en blanco. al pie, con letra muy pequeña,
candle a single candle on the cover.|una vela en la portada.
cover the bookbinder with a little book under his wing.|la cigüeña con un librito bajo el ala.
silent a little space in the book.|un espacio en el libro.
large in large letters|letra grande
read read aloud|escuchar
stopRead stop reading|parar
service we only use voices installed on this device.|solo usamos voces instaladas en este dispositivo.
noVoice no local voice available. try “in large letters.”|no hay una voz disponible aquí. prueba «letra grande».
paper print one sheet|imprimir
printFailed open the book in your browser to print it.|abre el libro en tu navegador para imprimirlo.
fold how to fold it|cómo doblar
foldTip print one side, landscape, on Letter or A4. use actual size, with headers and footers off. only the dotted line gets cut.|imprime por un lado en horizontal, en carta o A4. usa tamaño real, sin encabezado ni pie de página. corta solo por los puntos.
f1 put the printed side up, with the cover at bottom right. fold the top half behind the bottom half. crease and open.|pon la hoja con lo impreso hacia arriba y la portada abajo a la derecha. dobla la mitad de arriba hacia atrás. marca el doblez y abre.
f2 fold the left half behind the right. crease and open.|dobla la mitad izquierda por detrás de la derecha. marca y abre.
f3 fold each short edge back to the middle crease. press and open. count eight panels.|dobla hacia atrás los lados cortos hasta el doblez del centro. marca y abre. cuenta ocho rectángulos.
f4 fold the left half behind the right. keep it folded. from the folded edge, cut both layers along the dots. stop at the first crease. open the sheet.|dobla la mitad izquierda por detrás de la derecha. sin abrir la hoja, desde el borde doblado, corta las dos capas por los puntos hasta el primer doblez. abre la hoja.
f5 fold the top half behind the bottom. stand the strip up, fold on top, cover on your right. push the ends together. the slit opens into a diamond, then a cross.|dobla la mitad de arriba hacia atrás. pon la tira de pie, con el doblez arriba y la portada a tu derecha. junta los extremos. el corte forma un rombo y luego una cruz.
f6 hold the cover still. fold pages 3 and 4 behind it, then 5 and 6, then 7 and 8. press the spine. open the cover. pages 2 and 3 face each other.|sujeta la portada. dobla detrás la hoja del 3 y el 4, luego la del 5 y el 6 y al final la del 7 y el 8. aplana el lomo. al abrir, el 2 y el 3 quedan frente a frente.
send send it|enviar
film as a video|en video
info anyone with the link can read the whole book. the video shows the cover and up to three lines, starting with the first.|con el enlace se puede leer todo el libro. el video muestra la portada y hasta tres líneas, desde la primera.
parts this book needs more than one link. send all the parts. open the first and add the others under “put links together.”|se necesita más de un enlace. envía todas las partes. abre la primera y añade las demás en «unir enlaces».
part send part {n} of {m}|enviar {n} de {m}
stop cancel · {n}%|parar · {n}%
tap tap to record|grabar
save send or save|compartir
fail no video this time. try the book link.|no salió el video. prueba el enlace.
nothing nothing saved? open this page in your browser.|¿no se guardó? abre la página en tu navegador.
loading one moment, then try again.|un momento. vuelve a intentar.
mp4 the-day-you-got-here.mp4|el-dia-que-llegaste.mp4
webm the-day-you-got-here.webm|el-dia-que-llegaste.webm
broken part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
box copy link|copiar
manual the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
instruction use copy or press and hold|toca copiar o mantén el dedo encima
show show the link|ver enlace
copyIt copy the link|copiar enlace
copied link copied |enlace copiado 
sName Sol|Sol
s0 the moon was still up. so was the baker.|azul de madrugada. la luna seguía en su puesto. el panadero también.
s1 grandpa Lou|abuelo Luis
s2 one red one, one blue one. i didn’t notice till lunch.|uno rojo y otro azul. me di cuenta a la hora de comer.
s3 Jo|Jo
s4 i’ll teach you to whistle through a blade of grass.|te voy a enseñar a hacer silbar una hoja de pasto.
s5 Mina|Mina
s6 two pieces of toast. i buttered the same one twice.|dos rebanadas de pan. le puse mantequilla dos veces a la misma.
s7 Ren|Ren
s8 he sat on my coat so i’d have to stay.|se sentó en mi abrigo para que me quedara.
s9 Titi|Titi
s10 the two of us, a spool of red thread and a kite.|una cometa. yo sostengo el hilo y tú me dices cuándo soltarlo.
s11 Paz|Paz
q0 What did you have for breakfast that day?|¿Qué desayunaste ese día?
q1 What was the sky doing?|¿Qué hacía el cielo?
q2 Where were you when you heard?|¿Dónde estabas cuando te enteraste?
q3 What did you say out loud?|¿Qué te salió decir en voz alta?
q4 Who did you tell first?|¿A quién se lo contaste primero?
q5 What tune got stuck in your head?|¿Qué canción traías pegada ese día?
q6 What did the dog do?|¿Qué hizo el perro con tanto movimiento?
q7 What shoes were you wearing?|¿Qué zapatos llevabas puestos?
q8 What did a loaf of bread cost?|¿Cuánto costaba un kilo de tortillas?
q9 What did you worry about that turned out not to matter?|¿Qué te preocupaba y al final ni hizo falta?
q10 What could you see from your window?|¿Qué se veía del otro lado de tu ventana?
q11 What’s a little trick you could teach me?|¿Qué truco de los tuyos podrías enseñarme?
q12 What do you do when you can’t sleep?|¿Qué haces cuando se te va el sueño?
q13 What would you like to show me first?|¿Qué te gustaría enseñarme primero?
q14 What did you wrap up to keep it warm?|¿Qué llevaste en una toalla para que no se enfriara?
q15 What made your eyes water, if anything?|¿Quién lloró primero y ahora dice que no?
q16 What went cold while you were busy?|¿A quién se le enfrió el café?
q17 What could you hear outside?|¿Qué se oía en la calle a esa hora?
q18 How did you get where you were going?|¿Cómo llegaste a donde ibas?
q19 What was in your pocket?|¿Qué traías suelto en el bolsillo?
q20 What was growing near your door?|¿Qué planta estaba estrenando hoja?
q21 What fruit was in season?|¿Qué fruta se vendía en la esquina?
q22 Which part of the day seemed to last forever?|¿En qué momento miraste más el reloj?
q23 What did you leave half done?|¿Qué dejaste a medias?
q24 Who was still up when you went to bed?|¿En qué ventana seguía prendida la luz?
q25 What was for dinner?|¿Qué se sirvió en la mesa esa noche?
q26 What was playing on the radio?|¿Qué alcanzaste a oír en el radio?
q27 Did you need a coat that day?|¿Hizo falta llevar abrigo o paraguas?
q28 What story would you like to read to me?|¿Qué cuento te gustaría leerme?
q29 What did the air smell like?|¿A qué olía la cocina?
q30 What color was your shirt?|¿De qué color era la ropa que te pusiste?
q31 What small thing do you remember especially well?|¿Qué detalle se te quedó grabado?
q32 What message do you still have from that day?|¿Qué decía ese mensaje que guardaste?
q33 What was the loudest thing you heard?|¿Qué ruido se metió por la ventana?
q34 Where did you sit down for a minute?|¿En qué silla descansaste un ratito?
q35 What would you like us to cook together?|¿Qué te gustaría cocinar conmigo?
q36 What was blowing about in the wind?|¿Qué se llevó el aire ese día?
q37 What did you remember to bring at the last minute?|¿Qué metiste en la bolsa justo antes de salir?
q38 Where did you first write my name?|¿Dónde escribiste mi nombre por primera vez?
q39 What would you like us to make together?|¿Qué te gustaría que hiciéramos tú y yo con las manos?
q40 What would you name a dog with one white sock?|¿Qué nombre le pondrías a un perro con un solo calcetín blanco?
q41 What would you tie a red ribbon around?|¿A qué le pondrías un moño rojo?
q42 What smells good when you lift the lid?|¿Qué huele rico en cuanto destapas la olla?
q43 What’s the best thing to do with a puddle?|¿Qué se puede hacer con un buen charco?
q44 What do you like to do before the rest of the house wakes up?|¿Qué te gusta hacer cuando la casa aún duerme?
q45 What song could you hum for me?|¿Qué canción me podrías tararear?
q46 What would you tuck inside this book for me?|¿Qué me dejarías entre las páginas de este libro?
q47 What would you pack for a picnic for two?|¿Qué llevarías a un día de campo para dos?
q48 What shape was your favorite bread?|¿Qué forma tenía tu pan favorito?
q49 What’s one sound you remember from that day?|¿Qué sonido recuerdas de ese día?
`
const REPLY=17,BOOK=18,dict=new Map(words.slice(1,-1).split('\n').map(s=>{let k=s.indexOf(' ');return [s.slice(0,k),s.slice(k+1).split('|')]})),
 tr=(l,k,v={})=>dict.get(k)[l].replace(/\{(\w+)\}/g,(_,s)=>v[s]),L=(k,v)=>tr(lang,k,v),
 iso=s=>'\u2068'+s+'\u2069',clean=s=>s.normalize().replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff]/gu,'').trim().replace(/\s+/gu,' '),
 int=(n,m)=>Number.isInteger(n)&&n>=0&&n<m,
 word=(s,n)=>typeof s==='string'&&s.length<=n*12&&s===clean(s)&&G.letters(s).length<=n&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&!/[\p{Cc}\ud800-\udfff]/u.test(s),
 today=()=>{let d=new Date();return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)},
 day=s=>typeof s==='string'&&/^[1-9]\d{3}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s,
 date=x=>new Date(x[4]).toLocaleDateString(x[1]?'es-MX':'en-US',{timeZone:'UTC',month:'long',day:'numeric',year:'numeric'}),
 candle=x=>x[4]<today()&&x[4].slice(4)===today().slice(4),
 rng=n=>crypto.getRandomValues(new Uint32Array(1))[0]%n,
 uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(10)),i=>i.toString(16).padStart(2,'0')).join(''),
 same=(x,y)=>x.slice(0,5).every((s,i)=>s===y[i]),
 copy=(x,kind=BOOK,rows=x[6])=>[...x.slice(0,5),kind,rows],
 fits=x=>G.write(x).length<=4096
// 0 draws a fresh hand. 1–16 are fixed trios from the same deck.
const renew=new Map([6,9,14,15,22,26,32,37,8,33].map((q,i)=>[q,40+i]))
motifs.push('dog','knot','pot','drop','clock','radio','envelope','bag','loaf','bell')
const later=new Set([11,12,13,28,35,39,40,41,42,43,44,45,46,47])
function valid(x){
 if(!Array.isArray(x)||x.length!==7)return false
 let [v,l,id,n,d,k,a]=x
 return v===1&&int(l,2)&&typeof id==='string'&&/^[a-f0-9]{20}$/.test(id)&&word(n,14)&&day(d)&&int(k,19)&&
 Array.isArray(a)&&a.length<=16&&(k===BOOK||a.length===+(k===REPLY))&&
 a.every(t=>Array.isArray(t)&&t.length===3&&int(t[0],motifs.length)&&word(t[1],16)&&word(t[2],90)&&fits(copy(x,REPLY,[t])))&&
 new Set(a.map(t=>JSON.stringify(t))).size===a.length
}
function packets(x){
 let parts=[],group=[]
 for(let r of x[6]){
  if(!fits(copy(x,BOOK,[...group,r]))){parts.push(copy(x,BOOK,group));group=[]}
  group.push(r)
 }
 return parts.concat([copy(x,BOOK,group)])
}
function deck(x){
 let a=Array.from({length:40},(_,i)=>i),v=parseInt(x[2].slice(0,8),16)
 for(let i=39;i;i--){
  v=(Math.imul(v,1664525)+1013904223)>>>0
  let j=floor((i+1)*v/4294967296);[a[i],a[j]]=[a[j],a[i]]
 }
 return a.map(i=>renew.get(i)??i)
}
function trio(x,n){
 let all=deck(x),future=all.filter(i=>later.has(i)),past=all.filter(i=>!later.has(i))
 let d=[]
 for(let j=0;j<13;j++)d.push(past[2*j],past[2*j+1],future[j])
 d.push(future[13],past[0],past[2],past[4],past[6],future[4],past[10],past[12],future[7])
 return d.slice(n*3-3,n*3)
}
const demo=[1,home,'00000000000000000000',tr(home,'sName'),'2026-05-14',BOOK,[1,7,11,0,6,39].map((q,i)=>[q,tr(home,'s'+(2*i+1)),tr(home,'s'+2*i)])]
let lang=home,book=demo,mode='',away=false,job=null,prepared=null,file=null,here,turn=0,scene=null,shown=1,paused=false
let c
const ink='#21383d',navy='#16434a',pine='#16706b',sage='#8ca779',sea='#63a69c',paper='#fff6dd',milk='#fffdf3',red='#b53721',rust='#cd4e2c',yolk='#ffbd49',gold='#d38c36',rose='#f39169',wood='#ac4d2b'
function use(ctx,fn){let was=c;c=ctx;c.save();c.lineJoin=c.lineCap='round';try{fn()}finally{c.restore();c=was}}
function make(w,h,fn){let a=el('canvas');a.width=w;a.height=h;use(a.getContext('2d'),fn);return a}
function at(x=0,y=0,z=1,r=0,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function pop(){c.restore()}
function paint(f,s,n=2,p){
 if(f){c.fillStyle=f;p?c.fill(p):c.fill()}
 if(s){c.strokeStyle=s;c.lineWidth=n;p?c.stroke(p):c.stroke()}
}
function o(f,x,y,w,h=w,r=0,s,n){c.beginPath();c.ellipse(x,y,w,h,r,0,TAU);paint(f,s,n)}
function p(f,d,s,n){paint(f,s,n,new Path2D('M'+d))}
function line(f,d,n=2){p(null,d,f,n)}
function box(f,x,y,w,h,r=0,s,n){
 c.beginPath()
 if(!r)c.rect(x,y,w,h)
 else{
  r=min(w/2,h/2,r);c.moveTo(x+r,y)
  for(let a of [[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y],[x,y,x+w,y]])c.arcTo(...a,r)
  c.closePath()
 }
 paint(f,s,n)
}
function grad(x,y,u,v,...a){let g=c.createLinearGradient(x,y,u,v);a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g}
function star(x,y,r,f=yolk){at(x,y,r);p(f,'0 -1Q.12 -.1 .8 0Q.12 .12 0 1Q-.12 .12 -.8 0Q-.12 -.1 0 -1');pop()}
function font(n,style=0){c.font=style===1?'italic '+n+'px Georgia,serif':style===2?n+'px Georgia,serif':'500 '+n+'px Jost,system-ui,sans-serif'}
function text(s,x,y,n,w,f=ink,style=0,d=G.way(s)){
 font(n,style);c.textAlign='center';c.direction=d;c.textBaseline='middle';c.fillStyle=f;c.fillText(s,x,y,w)
}
const grit=make(164,164,()=>{
 let d=c.createImageData(164,164),s=817
 for(let i=0;i<d.data.length;i+=4){
  s=Math.imul(s,1664525)+1013904223>>>0
  d.data.fill(s%17>8?255:0,i,i+3);d.data[i+3]=s%31
 }
 c.putImageData(d,0,0)
})
function grain(w,h){at(0,0,.64);box(c.createPattern(grit,'repeat'),0,0,w/.64,h/.64);pop()}

function sprig(x,y,z=1,a=0,col=pine){
 at(x,y,z,a)
 line(col,'0 0Q-12 -31 3 -74',2)
 for(let i=0;i<6;i++){
  let r=i%2?-1:1
  o(col,r*7-3,-15-i*10,5,13,.82*r)
 }
 o(rust,2,-78,5);o(yolk,-8,-75,3);pop()
}
function spool(x,y,z,a=0){
 at(x,y,z,a);box(ink,-23,-46,46,46,5)
 for(let i=0;i<11;i++)box(i%3?rust:rose,-21,-44+4*i,43,3,1)
 for(let i of [-49,-3])box(gold,-26,i,52,8,3,ink,2)
 o(yolk,0,-49,25,4);o(ink,0,-49,7,2);pop()
}
function littleBook(x,y,z,a=0,col=navy){
 at(x,y,z,a)
 box(col,-62,-83,124,166,5,ink,3)
 box(paper,-56,-77,118,159,4,ink,2)
 for(let j=0;j<3;j++)line('#b88a56','-53 '+(75+j*2)+'h108',1)
 box(col,-62,-86,121,159,5,ink,3);box(null,-45,-76,95,139,2,yolk,1.8)
 line(yolk,'-51 -83v151',2)
 for(let j of [-1,1]){
  at(2,1,j,0,1);sprig(10,40,.63,.54,sage);pop()
 }
 star(2,-17,24,yolk);star(-17,-38,6,paper);star(21,-44,5,paper)
 line(yolk,'-15 47h34',2);pop()
}
function thimble(x,y,z,a){
 at(x,y,z,a);p(grad(-12,0,13,0,gold,'#ffe496','#c9812c'),'-15 0L-11 -24Q0 -32 11 -24L15 0Z',ink,2)
 for(let j=0;j<4;j++)for(let k=-1;k<=1;k++)o('#95542a',k*6+(j%2)*2-1,-21+j*5,1.2)
 box(yolk,-17,-4,34,6,2,ink,2);pop()
}
// The free ends of the feathers follow the folder. The nib rests on the type.
function stork(x,y,z,t=1,work=0,bookish=false){
 at(x,y,z)
 let nod=work*(.5+.5*sin(t*4)),a=work*sin(t*5)
 p('#f5e0bd','-58 -26Q-29 -95 -59 -150C-127 -292 62 -302 33 -190Q8 -131 29 -91L66 -7Z',ink,3)
 p(milk,'-38 -48Q-7 -98 -46 -162C-96 -251 39 -254 29 -193Q1 -125 32 -90L57 -5Z')
 p(grad(-80,-103,63,-33,sea,pine,navy),'-122 18Q-135 -108 -45 -120L1 -93L33 -112Q91 -109 97 21Z',ink,3)
 for(let j=-4;j<=4;j++)line('#c6d5a247',j*13+' -68l-9 92',3)
 p(paper,'-56 -115Q-41 -121 -33 -135L4 -109L28 -128L44 -109L23 -67L4 -92L-14 -69Z',ink,2.4)
 for(let j of [-1,1]){at(4,-97,j,0,1);p(rust,'0 -4L25 -17Q34 -20 30 1Q30 20 23 15L0 5Z',ink,2.4);line(red,'5 0l16 -4',3);pop()}
 o(rose,4,-97,8,9,0,ink,2)
 for(let j=0;j<3;j++)o(yolk,5,-68+j*23,4,4,0,ink,1.7)
 // Head, feather tufts, the two lenses and their chain.
 at(-12,-202+5*nod,1,.09+.115*nod)
 p(grad(0,-77,0,61,milk,'#fff5db','#e5c498'),'-63 15Q-92 -29 -57 -66L-84 -69Q-58 -87 -30 -78Q-45 -95 -59 -97Q-18 -106 4 -82Q64 -82 79 -16L44 31Q11 43 -3 65L-32 39Z',ink,3.2)
 p(milk,'-60 -18Q-40 -75 9 -71Q61 -62 62 -17Q-8 5 -34 42Z')
 line('#d1a379','-66 -59l19 -3M-47 -74l11 3M-49 12l10 10',2)
 o('#ed966b',-16,0,18,9,.1)
 line(ink,'7 -43q9 -9 18 -6M48 -47q8 -7 15 -2',3)
 for(let i of [20,57]){
  if(t%4.41<.13)line(ink,(i-6)+' -24q6 7 12 0',3)
  else{o(ink,i+3,-24,5.6,8);o('white',i+5,-27,1.8)}
 }
 p('#b43522','39 2L82 -14L190 78Q114 44 39 2Z',ink,3)
 p(grad(47,-4,155,55,'#ffac46',rust),'37 0L77 -15Q138 20 190 78Z',ink,2.2)
 line('#ffd678','75 -8l34 21',3);o(red,74,0,6,2,.3)
 line(ink,'-62 -15L-7 -7M36 -6Q41 -11 46 -7',4)
 line(gold,'-62 -15L-7 -7M36 -6Q41 -11 46 -7',2)
 for(let i of [15,65]){
  at(i,-7,1,.05)
  p('#7bbab352','-21 0H21C20 32 -18 32 -21 0Z',ink,4)
  line(yolk,'-21 0H21C20 32 -18 32 -21 0Z',1.8)
  line('white','-13 6q1 5 5 8',2.3);pop()
 }
 line(gold,'-59 -13Q-73 31 -28 37Q-11 39 -6 -5',1.6)
 for(let j=0;j<9;j++)o(gold,-60+j*6,8+26*sin(j*.36),2.1)
 pop()
 if(bookish)littleBook(50,-18,.82,.13)
 at(-83,-67,1,-.13*a)
 p('#203345','-26 -24Q-76 -7 -54 73Q-43 96 -11 95Q76 88 75 64Q76 55 60 56Q77 45 72 39Q69 33 48 33Q59 14 38 15L2 22Z',ink,3)
 p('#416477','-34 -21Q-3 -20 17 13Q-19 12 -43 45Q-55 7 -34 -21')
 line('#789899','-37 61Q-20 78 59 56M-38 44Q-17 58 47 34',2)

 pop()
 at(67,-65,1,.13*a)
 p('#263747','0 -20Q48 -18 62 65Q48 94 1 91Q-44 80 -29 70Q-49 57 -25 50Q-39 30 -5 33Q-19 21 0 -20',ink,3)
 p('#456d76','0 -20Q33 -22 46 29Q31 12 3 20L-3 3Z')
 line('#88a79b','-24 51Q19 62 33 44M-25 70Q5 81 39 64',2)

 pop();pop()
}
function bench(t=1,work=0){
 let arch='18 574V233A222 222 0 0 1 462 233V574Z'
 at();p(grad(0,50,0,534,'#133848','#256666','#174244'),arch);c.clip(new Path2D('M'+arch))
 for(let i=0;i<18;i++)box('#c4dbb313',12+29*i,0,3,492)
 for(let i=0;i<53;i++)star(20+i*73%442,16+i*i*13%418,2+i%5,'#ffe095')
 // The window at first light.
 at(333,217)
 box(ink,-92,-92,193,241,80,ink,8)
 box(grad(0,-81,0,122,'#a8d0b7','#ffe6a8','#f5935e'),-88,-88,183,235,78,gold,5)
 o('#fff3bc',30,-14,34)
 for(let k=0;k<2;k++){
  let h=13+35*k
  p(k?'#4c9285':'#83b498','-87 '+(h+48)+'q53 -71 110 -23l71 -28V142H-87Z')
 }
 for(let j=0;j<5;j++){let x=-83+j*37,h=92+14*cos(j*5);box('#297078',x,h,27,52);p(navy,x+' '+h+'l14 -23 14 23');box(yolk,x+10,h+7,7,10)}
 line(ink,'0 -86V149M-87 -2H92',6);pop()
 for(let k=0;k<2;k++){
  for(let j=0;j<6;j++){
   let x=24+j*20,y=304+k*91,h=47+19*cos(j*6.9+k)
   at(x,y,1,j===4?.2:0);box([red,gold,sea,'#416174',wood,navy][j],-10,-h,20,h,2,ink,2)
   for(let dy of [7,14,h-8])box(yolk,-6,-h+dy,12,2)
   pop()
  }
  box(ink,6,302+k*91,141,15);box(wood,6,302+k*91,141,5)
 }
 at(124,53);line(ink,'0 -56V46',7);box(gold,-13,38,26,27,4,ink,2)
 o('#ffe6a8',0,89,20);p(rust,'-55 86Q-27 46 0 50Q26 46 55 86Z',ink,3);o(yolk,0,87,56,7,0,ink,3)
 p('#ffe78e20','-45 94L-159 430H224L44 94Z');pop()
 stork(203,430,1,t,work)
 box(grad(0,419,0,580,'#d07a44','#90412d'),0,422,480,172,0,ink,4)
 for(let i=0;i<50;i++)box('#73322a55',i*127%479,431+i*17%136,15+i,1.5)
 at(222,490,1,-.07)
 for(let i=2;i>=0;i--)box(i?'#e5b982':paper,-113+i*5,-51-i*5,230,96,2,ink,2)
 for(let j=0;j<5;j++)for(let i=0;i<7;i++)if(j!==4||i<2+floor(work*4*K(t/2)))box(navy,-93+i*27,-29+j*12,21+4*sin(i*j+1),3)
 star(80,23,14,rust);pop()
 at(196+12*work*sin(5*t),432+6*work*sin(10*t),.92,0);p('#233845','-131 -14Q-102 13 -42 -9Q-15 -16 -17 4Q-12 18 -60 20L-85 14Z',ink,2)
 thimble(-27,6,.9,1.32);pop()
 at(286,433+work*4*cos(5*t),1,.09*sin(4*t)*work);p('#ffeaca','-54 13Q-25 -3 64 -28L72 -17L-46 23Z',ink,2.5)
 o('#325263',8,-6,24,10,-.2,ink,2);pop()
 for(let j=0;j<3;j++){at(420,500-j*27,1,.025*sin(j));box([pine,rust,navy][j],-60,-21,139,26,4,ink,3);box(paper,-33,-16,110,16);star(-47,-8,7);pop()}
 sprig(410,391,1.14,-.4,sage);sprig(422,402,1.33,.09,sea)
 box(gold,388,387,55,54,10,ink,3);box(rose,385,383,61,14,3,ink,3)
 spool(63,501,1.16,.06);line('#ffb771','44 492Q93 532 51 544T155 543Q192 531 268 560',3)
 grain(480,600);pop()
 p(null,arch,ink,4);line('#d6a953','26 565V233A214 214 0 0 1 454 233V565Z',2)
}

// A printer’s ornament for every question. All of them fit a 100 by 90 em box.
function mark(k,x,y,z){
 at(x,y,z,-.055)
 const egg=(f,x,y,w,h=w,r=0)=>o(f,x,y,w,h,r,ink,3),b=(f,x,y,w,h,r=4)=>box(f,x,y,w,h,r,ink,3),
 path=(f,d)=>p(f,d,ink,3),l=d=>line(ink,d,3)
 switch(k){
 case 'toast':path(gold,'-29 34V-8C-60 -49 58 -50 29 -8V34Z');box(paper,-21,-18,42,44,10);b(yolk,-13,-9,25,16);break
 case 'sky':case 'rain':
  if(k==='sky'){for(let i=0;i<8;i++){at(13,-15,1,i*PI/4);line(gold,'0 -28v6',3);pop()}egg(yolk,13,-15,17)}
  else for(let i=-2;i<=2;i++)line(pine,i*13+' 21l-5 11',4)
  path('#c4e1d7','-31 15Q-53 1 -30 -9Q-15 -43 8 -13Q29 -22 31 -5Q55 3 30 15Z');break
 case 'pin':path(rust,'0 38C-96 -55 96 -55 0 38Z');egg(paper,0,-9,12);break
 case 'speech':path('#aad5bd','-34 -26H36V16H6L-18 33L-12 16H-34Z');for(let i of [-1,0,1])o(ink,i*17,-4,4);break
 case 'phone':b(pine,-21,-36,42,72,8);b(paper,-17,-28,34,48);star(0,-4,14,rust);o(yolk,0,28,3);break
 case 'music':l('-18 18V-23L24 -32V7');line(ink,'-16 -16L22 -25',5);egg(rust,-27,18,12,9,-.38);egg(rust,15,10,12,9,-.38);break
 case 'dog':egg('#edba74',0,1,29,30);for(let j of [-1,1]){egg(wood,28*j,-9,12,24,-j*.43);o(ink,j*11,-5,3,5)}egg(milk,0,15,17,11);o(ink,0,8,8,6);break
 case 'shoe':path(rust,'-38 20V-26L-13 -24Q-6 -4 19 -3Q41 -3 41 20Z');b(paper,-41,15,84,11);l('-14 -10l10 -7M-4 -3l9 -8M6 2l9 -7');break
 case 'loaf':path('#dd9144','-42 12Q-42 -23 2 -23Q38 -23 42 12Q27 30 -40 21Z');egg('#ffe2a0',22,2,19,21);line(paper,'-21 -14l-5 14M-7 -18l-5 15M6 -18l-4 13',4);break
 case 'knot':line(rust,'-44 23C-22 5 38 -36 20 -14C-27 42 -34 -60 -7 -22C14 6 -37 22 -13 8Q5 -7 43 23',5);break
 case 'window':b(wood,-32,-35,64,70);b('#c5e6d9',-26,-29,52,59);o(yolk,13,-14,9);l('0 -30V30M-28 0H28');b(gold,-38,30,76,7);break
 case 'kite':path(yolk,'-21 -3L9 -39L36 -7L4 21Z');path(rust,'-21 -3L9 -39L4 21Z');l('-20 -3L36 -7M4 21Q-16 43 -36 21');break
 case 'moon':path(yolk,'9 -34C-45 -36 -39 42 18 26Q-15 13 9 -34Z');star(23,-12,14,rust);break
 case 'eye':path(milk,'-41 0Q0 -43 41 0Q0 43 -41 0Z');egg(sea,0,0,17);o(ink,0,0,9);o(milk,4,-4,3);break
 case 'pot':case 'pan':b(ink,-44,-4,88,9);b(k==='pot'?rust:sea,-32,-12,64,38,10);b(gold,-35,-17,70,8);egg(ink,0,-22,10,5);if(k==='pan')l('24 -9l16 -24');break
 case 'drop':path(sea,'0 -36C-8 -19 -47 24 0 33C45 28 14 -14 0 -36Z');line(paper,'-13 6q-3 9 6 14',4);break
 case 'cup':egg(yolk,26,4,15,14);egg(paper,28,4,7);path(pine,'-32 -9H23Q25 30 -5 30Q-33 30 -32 -9Z');l('-10 -17q-7 -6 0 -17M3 -17q-5 -9 1 -15');break
 case 'bird':path(rust,'-39 14L-18 5C-4 0 -6 -31 18 -21Q38 -10 20 16Q-5 34 -39 14Z');path(yolk,'26 -13l16 5 -14 5Z');o(ink,15,-11,3);egg(paper,-4,7,15,7,-.3);break
 case 'bus':b(yolk,-40,-21,80,40,7);for(let i=-1;i<=1;i++)b(paper,22*i-9,-14,18,17);for(let i of [-23,23])egg(ink,i,21,8);break
 case 'key':b(yolk,-12,-4,51,9);l('22 4v13M34 3v10');egg(yolk,-20,0,17);egg(paper,-20,0,7);break
 case 'tree':b(gold,-4,-3,8,41);egg(sage,0,-10,30,26);l('0 30V-22M0 7l12 -13M0 -4l-9 -8');break
 case 'fruit':egg(rust,0,6,27);egg(sage,12,-23,14,7,-.42);l('1 -16l-8 -19');break
 case 'clock':egg(gold,0,0,34);egg(paper,0,0,28);l('0 -21V0L15 8');break
 case 'note':b(paper,-29,-32,58,68);b(rust,-15,-37,30,13);l('-17 -10H16M-17 1H17M-17 13H3');break
 case 'lamp':b(gold,-4,-10,8,38);b(pine,-21,24,42,8);path(yolk,'-33 3L-19 -31H20L34 3Z');break
 case 'bowl':path(sea,'-40 -7H40Q35 32 0 32Q-35 32 -40 -7Z');l('11 -6l23 -27');egg(rust,35,-27,7,10,.6);break
 case 'radio':l('-20 -17l42 -18');b(rust,-37,-17,74,45);b(paper,-27,-9,54,13);egg(yolk,19,16,6);l('-24 12H3M-24 20H3');break
 case 'book':littleBook(0,1,.44,.07);break
 case 'flower':sprig(1,41,.79);for(let i=0;i<6;i++){at(1,-19,1,i*PI/3);o(rust,0,-12,8,11);pop()}egg(yolk,0,-19,9);break
 case 'button':egg(rust,0,0,31);egg(rose,0,0,24);for(let i of [-1,1])for(let j of [-1,1])o(ink,i*8,j*8,4);break
 case 'star':star(0,1,39,gold);star(28,-24,10,rust);star(-26,21,7,pine);break
 case 'envelope':b(paper,-39,-22,78,47);l('-36 -19L0 6L36 -19');egg(rust,0,5,8);break
 case 'bell':egg(rust,0,22,9);egg(ink,0,-29,7);path(yolk,'-31 21C-12 9 -32 -25 0 -26C30 -25 14 8 31 21Z');break
 case 'chair':b(wood,-25,-34,50,26);l('-23 -10V37M23 -10V37');b(gold,-31,5,62,11);break
 case 'leaf':path(sage,'-28 27Q-40 -25 31 -31Q34 36 -28 27Z');l('-35 36L16 -17M-13 15V-7M2 0h17');break
 case 'bag':egg(gold,0,-16,18,20);b(pine,-32,-13,64,46);b(paper,-14,0,28,18);break
 case 'pencil':at(0,0,1,.73);b(yolk,-8,-33,16,55);path(paper,'-8 22L0 38L8 22Z');b(rose,-8,-39,16,12);pop();break
 case 'thread':spool(0,28,1);break
 }
 pop()
}

// Work in upright page units. The outside 100 units are about a centimeter.
function groups(x){
 let n=x[6].length,i=0
 return Array.from({length:6},(_,j)=>{
  let m=floor(n/6)+(j<n%6?1:0)
  i+=m;return x[6].slice(i-m,i)
 })
}
const ornaments=[0,39,28,11,19,12]
function fitText(s,x,y,w,h,n,style=2,f=ink){
 let a=[],dir=G.way(s)
 function wrap(){
  font(n,style);let result=[],line=''
  for(let word of s.split(' ')){
   let test=line?line+' '+word:word
   if(c.measureText(test).width>w){
    if(line)result.push(line)
    line=''
    for(let ch of G.letters(word)){
     if(line&&c.measureText(line+ch).width>w){result.push(line);line=''}
     line+=ch
    }
   }else line=test
  }
  if(line)result.push(line)
  return result
 }
 c.direction=dir;n=floor(n)
 let low=min(n,20);for(;n>=low;n--){
  a=wrap()
  if(a.length*n*1.22<=h)break
 }
 if(n<low){a=G.fold(s,Math.floor(w/13),max(1,floor(h/24)));n=min(low,h/(1.22*a.length))}
 a.forEach((v,i)=>text(v,x,y+(i-(a.length-1)/2)*n*1.22,n,w,f,style,dir))
}
function entry(l,r,x,y,w,h){
 let [q,n,s]=r,small=h<370,z=small?.82:h<500?1:1.27
 at(x,y)
 mark(motifs[q],50*z,51*z,.87*z)
 fitText(tr(l,'q'+q),w/2+53*z,51*z,w-115*z,98*z,31*z,0,red)
 let top=103*z,bottom=h-50*z
 fitText(s,w/2,(top+bottom)/2,w,bottom-top,44*z,2,ink)
 text(n,w/2,h-21*z,33*z,w,pine,1);pop()
}
function flame(){
 at(360,452);box(rust,-11,-37,22,59,4,ink,2)
 for(let j=0;j<3;j++)line(paper,'-10 '+(j*16-21)+'l20 -10',4)
 line(ink,'0 -37v-13',3)
 p(yolk,'0 -46Q-28 -60 4 -94Q0 -73 11 -65Q18 -51 0 -46Z',red,2);pop()
}
function leaf(x,i,print=false,anniversary=false){
 let l=x[1]
 box(print?'white':paper,0,0,720,1080)
 if(i===8){text(tr(l,'last'),360,963,25,503,ink,1);return}
 if(i===1){
  let a=tr(l,'title').split(' '),s=a.splice(0,l?3:2).join(' ')
  box(null,104,108,512,855,74,navy,4)
  box(null,115,119,490,833,67,gold,2)
  for(let j of [-1,1]){at(360,0,j,0,1);sprig(174,269,.92,-.58);sprig(198,858,.86,.12);pop()}
  star(360,178,28,rust)
  text(s,360,269,65,397,navy,2);text(a.join(' '),360,345,75,430,navy,1)
  if(anniversary)flame();else {line(gold,'272 427H448',2);star(360,427,16,gold)}
  at(360,722,.86);stork(-25,0,1,1,0,true);pop()
  fitText(x[3],360,812,332,119,68,1,red);text(date(x),360,908,33,430,ink)
 }else{
  let a=groups(x)[i-2],n=a.length
  if(n){
   let h=n===1?524:n===2?371:257,gap=n===3?20:44,y=(1024-(n*h+(n-1)*gap))/2
   for(let j=0;j<n;j++){
    if(j){line(gold,'244 '+(y-gap/2)+'h232',1.7);star(360,y-gap/2,9,gold)}
    entry(l,a[j],101,y,518,h);y+=h+gap
   }
  }else{
   mark(motifs[ornaments[i-2]],360,510,2.55)
   for(let j of [-1,1])star(360+j*152,519+j*110,17,gold)
  }
  text(String(i),360,955,29,100,pine,1)
 }
 if(!print)grain(720,1080)
}
function sheet(x){
 let out=$('#sheet');out.replaceChildren()
 for(let [i,n] of order.entries()){
  let a=make(810,1215,()=>{
   c.scale(1.125,1.125)
   if(i<4){c.translate(720,1080);c.rotate(PI)}
   leaf(x,n,true,candle(x))
  })
  a.style.left=(i%4*25)+'%';a.style.top=(i<4?0:50)+'%'
  out.append(a)
 }
 document.body.classList.add('printing')
}
function unprint(){
 document.body.classList.remove('printing')
 for(let a of $('#sheet').children)a.width=1
 $('#sheet').replaceChildren()
}
addEventListener('afterprint',unprint)
function preparePrint(){
 if(!job&&!away&&(mode==='reader'||mode==='desk'&&book[6].length)&&!$('#sheet').childElementCount){
  stopVoice();hush();sheet(book)
 }
}
addEventListener('beforeprint',preparePrint)
function printNow(){
 if(job||away||$('#sheet').childElementCount)return
 try{preparePrint();window.print()}catch{unprint();error('printFailed')}
}
function pageWords(x,i){
 let l=x[1],t=k=>tr(l,k)
 if(i===1)return [t('title'),x[3],date(x),t('cover'),candle(x)?t('candle'):''].filter(Boolean).join('\n')
 if(i===8)return t('blank')+' '+t('last')
 let a=groups(x)[i-2]
 return a.length?a.map(([q,n,s])=>[t('q'+q),s,n].join('\n')).join('\n\n'):t('silent')
}
function frame(g,fn){
 use(g,()=>{
  let w=c.canvas.width,h=c.canvas.height,z=min(w/480,h/600)
  c.clearRect(0,0,w,h)
  at((w-z*480)/2,(h-z*600)/2,z);fn();pop()
 })
}
function showLeaf(x,i){
 frame(C.getContext('2d'),()=>{
  box('#38201723',52,19,386,578,8)
  box(gold,48,13,384,576,5,ink,1.6)
  at(48,10,384/720);leaf(x,i,false,candle(x));pop()
 })
 C.setAttribute('aria-label',pageWords(x,i))
}
function poster(g,l){
 use(g,()=>{
  let w=g.canvas.width,h=g.canvas.height,z=max(w/800,h/420)
  box(navy,0,0,w,h)
  at((w-800*z)/2,(h-420*z)/2,z)
  for(let j=0;j<42;j++)star(j*123%800,12+j*j*17%404,3+j%6)
  stork(180,402,1.24,1,0,true)
  at(578,216,1,-.064)
  box(ink,-168,-152,358,333,9);box(gold,-177,-161,358,333,9);box(paper,-182,-168,357,330,8)
  box(null,-169,-154,332,301,4,red,2)
  let a=tr(l,'title').split(' '),s=a.splice(0,l?3:2).join(' ')
  star(0,-101,21,rust);text(s,0,-41,61,294,ink,2);text(a.join(' '),0,27,70,285,navy,1)
  for(let j of [-1,1]){at(0,0,j,0,1);sprig(15,110,1,1.26);pop()}
  pop();grain(800,420);pop()
 })
}

// The sheet starts four panels wide. One panel is 100 by 150 here.
// Each panel is an affine projection of its printed face.
const order=[5,4,3,2,6,7,8,1],foldTime=8.1
let proof
function thumbs(x){
 if(proof?.x!==x){
  let leaves=order.map(n=>make(200,300,()=>{c.scale(200/720,200/720);leaf(x,n)}))
  proof={x,leaves}
 }
 return proof.leaves
}
function paperModel(t,x){
 let a=x?thumbs(x):null
 const ease=(b,d)=>E((t-b)/d),crease=(b,d)=>PI*sin(PI*ease(b,d))
 let horizontal=crease(.05,1.14)+ease(4.45,.87)*PI
 let vertical=crease(1.24,1.07)+PI*(ease(3.33,.27)-ease(4.12,.32)),ends=crease(2.35,.95)
 let stand=ease(5.32,.49),push=ease(5.81,.84),wrap=ease(6.72,1.18),r=PI/2*push,d=cos(r),h=sin(r)
 let shapes=[]
 let project=([x,y,z])=>[x+z*.24*stand,y*(1-.20*stand)+z*(.59*stand-.20*(1-stand))]
 function face(index,pt,turned,shade=0){
  let v=pt.map(project),[a,b,m]=v
  let dx=b[0]-a[0],dy=b[1]-a[1],kx=m[0]-a[0],ky=m[1]-a[1]
  if(abs(dx*ky-dy*kx)<.001)return
  shapes.push({index,z:pt.reduce((v,p)=>v+p[2],0)+shade,m:[dx,dy,kx,ky,a[0],a[1]],turned:turned??(dx*ky-dy*kx<0)})
 }
 if(t<6.7){
  for(let j=0;j<2;j++)for(let i=0;i<4;i++){
   function point(col,row){
    let u=col-2,v=(row-1)*1.5,z=0
    if(stand>0){
     u=[-1-d,-d,0,d,1+d][col];v=abs(v)
     z=col===2?(j?h:-h):0
    }else{
     if(v<0){z=v*sin(horizontal);v*=cos(horizontal)}
     if(u<0){z+=u*sin(vertical);u*=cos(vertical)}
     if(col===0||col===4){z-=sin(ends);u=Math.sign(u)*(1+cos(ends))}
    }
    return [u,v,z]
   }
   let pt=[point(i,j),point(i+1,j),point(i,j+1)]
   face(j*4+i,pt,undefined,stand>0?(j?.001:0):(i<2&&vertical>1.55||j===0&&horizontal>1.55||ends>1.55&&(i===0||i===3)?-.001:0))
  }
 }else{
  // The four leaves of the cross, in binding order. The two inner pairs
  // meet at the edges of the cut. Keep the cover uppermost.
  for(let i=3;i>=0;i--){
   let b=-PI*i*.5*(1-wrap),u=cos(b),z=sin(b),odd=u+.24*z>=0
   let n=2*i+(odd?1:2)
   let pt=odd?[[0,0,0],[u,0,z],[0,1.5,0]]:[[u,0,z],[0,0,0],[u,1.5,z]]
   face(order.indexOf(n),pt,false,-.002*i)
  }
 }
 let s=1+.32*push+.55*wrap
 at(-50*wrap*s,-60*stand*s,100*s)
 for(let {index,m,turned} of shapes.sort((a,b)=>a.z-b.z)){
  c.save();c.transform(...m)
  let upside=t<6.7&&index<4
  if(upside){c.translate(1,1);c.rotate(PI)}
  box(turned?'#e7cf9e':paper,0,0,1,1)
  if(!turned){
   if(a)c.drawImage(a[index],0,0,1,1)
   else{
    at(0,0,.01,0,1/150)
    text(String(order[index]),50,70,48,70,index===7?rust:pine,2);pop()
   }
  }
  box(null,0,0,1,1,0,'#80593e',.009)
  c.restore()
 }
 if(t<5.25){
  let p=t<1.2?0:t<2.35?1:t<3.33?2:t<4.44?3:4
  if(p===0||p===4)line(rust,'-2 0H2',.023)
  if(p===1)line(rust,'0 -1.5V1.5',.023)
  if(p===2)line(rust,'-1 -1.5V1.5M1 -1.5V1.5',.023)
  if(p===3){
   let dx=ease(3.65,.42)
   line(ink,'0 0H'+dx,.039)
   c.setLineDash([.035,.05]);line(red,dx+' 0H1',.027);c.setLineDash([])
   at(dx,0,.009)
   for(let j of [-1,1]){
    at(0,0,1,j*(.22+.11*sin(t*42)))
    o(null,-32,0,10,9,0,rust,4);line(ink,'-21 0H19',3);pop()
   }
   o(gold,0,0,4);pop()
  }
 }
 pop()
}
function directionPicture(g,j){
 use(g,()=>{
  at(240,175)
  paperModel([.05,1.24,2.35,3.87,6.23,7.94][j],null)
  if(j<3||j===4){
   function arrow(x,y,a){
    at(x,y,1,a);line(red,'-34 0h64M10 -14L30 0L10 14',5);pop()
   }
   if(!j)arrow(0,-67,PI/2)
   if(j===1)arrow(-48,0,0)
   if(j===2||j===4){let d=j===4?203:160;arrow(-d,0,0);arrow(d,0,PI)}
  }
  pop()
 })
}
function guide(){
 if($('#fold'))return $('#fold h2').focus()
 let area=add(D,'section','','fold'),h=add(area,'h2',L('fold'));h.tabIndex=-1
 add(area,'p',L('foldTip'))
 let ol=add(area,'ol');ol.className='guide'
 for(let j=0;j<6;j++){
  let li=add(ol,'li'),a=add(li,'canvas');a.width=480;a.height=350;a.setAttribute('aria-hidden','true')
  directionPicture(a.getContext('2d'),j)
  add(li,'b',String(j+1));li.append(L('f'+(j+1)))
 }
 btn(area,'paper',printNow,'printBelow','gold')
 h.focus()
}
function bindFrame(t,x){
 box(grad(0,0,0,600,navy,'#24665e'),0,0,480,600)
 for(let i=0;i<47;i++)star(i*127%478,11+i*i*7%582,2+i%5,'#f1d68aab')
 at(240,270);o('#0b263448',0,129,180,41)
 paperModel(t,x);pop()
 if(t<5.48){
  at(315+46*sin(t*2),500+12*cos(t*6),1,-.25)
  p('#ffe5b1','-88 0Q-76 -16 72 -14Q98 0 72 13Q-76 17 -88 0Z',ink,3);line(gold,'-60 0h127',2)
  thimble(42,14,1.55,-.44);pop()
  spool(85,529,1.28,-.1);line(rose,'68 516Q99 560 160 536T236 539',3)
 }
 grain(480,600)
}
function filmLeaf(x,i){
 if(i===-1)return leaf(x,1)
 if(i>=x[6].length)return leaf(x,8)
 box(paper,0,0,720,1080)
 star(360,125,21,gold);entry(x[1],x[6][i],69,215,582,624)
 for(let j of [-1,1]){at(360,939,j,0,1);sprig(6,0,1.1,1.28);pop()}
}
let filmCache
function movie(g,t,x){
 frame(g,()=>{
  if(t<1.63){box(paper,0,0,480,600);bench(t,1);return}
  if(t<8.1){bindFrame((t-1.63)*8.1/6.47,x);return}
  box(navy,0,0,480,600)
  let n=max(1,min(3,x[6].length)),span=(seconds-8.1)/n,i=min(n-1,floor((t-8.1)/span))
  if(filmCache?.x!==x)filmCache={x,pages:new Map()}
  function page(j){
   if(!filmCache.pages.has(j))filmCache.pages.set(j,make(720,1080,()=>filmLeaf(x,j)))
   return filmCache.pages.get(j)
  }
  let progress=i===0?E((t-8.1)/.51):E((t-8.1-i*span)/.53)
  let z=.51
  at(240,300,z)
  box(ink,-368,-540,754,1102,6)
  c.drawImage(page(i),-360,-540)
  if(progress<1){
   let w=720*(1-progress)
   box(grad(-360+w,0,-220+w,0,'#462d2360','#462d2300'),-360+w,-540,min(135,720-w),1080)
   c.drawImage(page(i-1),-360,-540,w,1080)
   let edge=min(80,w)*sin(PI*progress)
   if(edge>0)box(grad(-360+w-edge,0,-360+w,0,'#fff4d300','#c79d62aa'),-360+w-edge,-540,edge,1080)
  }
  pop();grain(480,600)
 })
}

// The paper is filtered air. The folder draws out one lower, grainier note.
function score(x,ctx){
 let rate=48000,N=rate*seconds,b=ctx?ctx.createBuffer(1,N,rate):new AudioBuffer({numberOfChannels:1,length:N,sampleRate:rate}),a=b.getChannelData(0),k=34
 function put(t,d,fn){
  let start=round(t*rate),end=min(N-start,round(d*rate))
  for(let j=0;j<end;j++){
   k=Math.imul(1664525,k)+1013904223>>>0
   a[start+j]+=fn(j/rate,j/end,k/2147483648-1)*min(1,j/80,(end-j)/500)
  }
 }
 let room=0
 put(0,seconds,(t,u,v)=>{room+=.019*(v-room);return .039*room*sin(PI*u)})
 function paperSound(t,d,v,press=false){
  let lo=0,hi=0,last=0
  put(t,d,(s,u,r)=>{
   lo+=.115*(r-lo);hi+=.68*(r-hi)
   let rub=press?.54*lo+.24*(hi-lo):hi-lo-.41*last;last=hi
   return v*rub*sin(PI*u)**1.35*(.67+.21*sin(s*90)+.12*sin(s*233))
  })
 }
 for(let t of [.2,.48,.72,1.16,1.32,4.63,4.76,4.87,7.9]){
  put(t,.14,(s,u,v)=>.125*exp(-8*u)*(sin(2114*s)+.52*sin(4531*s)+.58*v))
 }
 for(let t of [1.71,2.64,3.51,4.28,5.05,5.8,6.35,7.1]){
  paperSound(t,.43,.19);paperSound(t+.26,.34,.23,true)
 }
 let n=max(1,min(3,x[6].length))
 for(let i=0;i<n;i++)paperSound(8.1+i*(seconds-8.1)/n,.51,.16)
 for(let [time,midi] of [[.04,74],[.74,81],[1.47,78],[2.86,76],[3.55,73],[5.02,69],[5.74,74],[6.46,78],[7.85,83],[8.53,81],[9.94,76],[10.65,78],[12.02,73],[12.76,69],[13.5,76],[14.16,74]]){
  let f=TAU*440*2**((midi-69)/12)
  put(time,1.83,(s,u,v)=>.065*(1-u)**2*min(1,s*290)*(sin(f*s)*exp(-1.72*s)+.35*sin(2.013*f*s)*exp(-4*s)+.22*sin(4.12*f*s)*exp(-11*s)+.13*v*exp(-94*s)))
 }
 for(let j=0;j<N;j++)a[j]=Math.tanh(a[j]*1.75)*.95                    // loud enough for a phone
 return b
}
let ac,muted=true,retry=false,effects
function soundLabel(){S.textContent=L(retry?'retry':muted?'off':'on');S.setAttribute('aria-pressed',String(!muted))}
function hush(){G.close(ac);ac=null;G.loud(false)}
function listen(pos=0,d=.63){
 if(muted||away||job)return
 hush()
 let q
 function fail(){if(ac!==q)return;hush();retry=muted=true;soundLabel()}
 try{
  G.loud(true);q=ac=new(window.AudioContext||window.webkitAudioContext)()
  let s=q.createBufferSource()
  let started=q.state==='running'
  q.onstatechange=()=>{
   if(q.state==='running')started=true
   else if(started||q.state!=='suspended')fail()
  }
  q.resume().catch(fail)
  if(mode==='binding')s.playbackRate.value=6.47/foldTime
  let turns=max(1,min(3,book[6].length))
  if(effects?.turns!==turns)effects={turns,buffer:score(book,q)}
  s.buffer=effects.buffer;s.connect(q.destination);s.onended=()=>{if(q===ac)hush()};s.start(0,pos,d)
  setTimeout(()=>{if(ac===q&&(q.state!=='running'||!q.currentTime))fail()},980)
 }catch{q=ac;fail()}
}
S.onclick=()=>{
 if(job||away)return
 muted=!muted;retry=false;soundLabel()
 if(muted)hush()
 else if(mode==='binding')listen(1.63+age*6.47/foldTime,max(.15,6.47-age*6.47/foldTime))
 else listen()
}

const add=(p,t,s='',id='')=>{let b=el(t);b.textContent=s;if(id)b.id=id;p.append(b);return b},
 row=p=>{let b=add(p,'div');b.className='row';return b},
 hint=(p,s)=>{let b=add(p,'p',s);b.className='small';return b},
 set=(s,t)=>$(s).textContent=t,
 origin=location.origin+'/es/gothere/you/#',prefix='gothere.1.',
 about=x=>tr(x[1],'dateLine',{name:iso(x[3]),date:date(x)}),
 validCopy=x=>valid(x)&&x[5]===BOOK,
 alt=s=>C.setAttribute('aria-label',s)
function action(p,s,f,id='',style=''){
 let b=add(p,'button',s,id);b.type='button';b.className=style
 b.onclick=()=>{if(!job&&!away&&b.isConnected)f(b)}
 return b
}
function btn(p,k,f,id=k,style=''){return action(p,L(k),f,id,style)}
function field(p,k,n,v='',type='text'){
 let lab=add(p,'label',L(k)),b=add(lab,type==='area'?'textarea':'input','',k)
 if(type!=='area')b.type=type
 b.value=v;b.autocomplete='off';b.dir='auto'
 b.oninput=()=>{
  if(b.hasAttribute('aria-invalid')){
   b.removeAttribute('aria-invalid');b.removeAttribute('aria-describedby');set('#error','')
  }
  clearShare()
 }
 return b
}
function error(k,b){
 for(let field of W.querySelectorAll('[aria-describedby="error"]')){
  field.removeAttribute('aria-describedby');field.removeAttribute('aria-invalid')
 }
 let out=$('#error');out.textContent=L(k)
 if(b){b.setAttribute('aria-invalid','true');b.setAttribute('aria-describedby','error');b.closest('label').after(out);b.focus()}
 out.scrollIntoView({block:'nearest'})
}
function clearShare(){I.replaceChildren();B.hidden=true;B.value='';B.setAttribute('aria-label',L('box'))}
function send(z){
 clearShare()
 if(!valid(z)||!fits(z))return error('invalid')
 G.send(origin+G.write(z),{info:I,box:B})
}
function page(m,h,shape='compact'){
 ++turn;stopVoice();hush();cancelAnimationFrame(raf)
 $('#skip')?.remove()
 mode=m;file=prepared=proof=filmCache=null;scene=null;finger=null
 $('#send').onclick=null
 if($('#giftWords'))set('#giftWords','')
 $('h1').hidden=m==='rest'
 W.replaceChildren();D.replaceChildren();clearShare();unprint()
 document.documentElement.lang=lang?'es':'en';document.title=L('title')
 $('#tools').hidden=true;$('#spread').className=shape
 C.setAttribute('aria-hidden',String(m==='answer'||m==='reader'))
 S.hidden=m==='rest';soundLabel()
 set('h1',h);set('#bad','');set('#voice','')
 let err=add(W,'p','','error');err.setAttribute('role','alert')
 $('h1').focus({preventScroll:true});scrollTo(0,0)
 if(shape!=='flat'){scene=()=>{frame(C.getContext('2d'),()=>bench());alt(L('hero'))};refresh()}
}
function refresh(){if(!away&&!job)scene?.()}
function homePage(){
 working=null;tracking=false;lang=home;book=demo;page('home',L('title'),'front')
 add(W,'p',L('intro'))
 btn(row(W),'start',maker,'start','gold')
 let r=row(W)
 btn(r,'sample',()=>read(1,homePage),'sample','plain');btn(r,'shelf',shelf,'shelf','plain')
}
function maker(){
 page('maker',L('maker'))
 let form=add(W,'form'),n=field(form,'name',14)
 n.autocapitalize='words';hint(form,L('privacy'))
 let d=field(form,'date',0,today(),'date');d.max=today();d.min='1000-01-01'
 let r=row(form)
 btn(r,'back',homePage,'back','plain')
 let b=add(r,'button',L('go'),'go');b.className='gold';b.type='submit'
 form.onsubmit=e=>{
  e.preventDefault()
  if(!word(clean(n.value),14))return error('badName',n)
  if(!day(d.value)||d.value>today())return error('badDay',d)
  book=[1,lang,uid(),clean(n.value),d.value,BOOK,[]];desk()
 }
}
let working,tracking=false
function saved(x){
 try{
  let a=JSON.parse(localStorage.getItem(prefix+x[2]))
  if(validCopy(a)&&same(a,x))return a
 }catch{}
}
function union(x,y){
 if(!same(x,y))return 'wrong'
 let a=new Map([...x[6],...y[6]].map(t=>[JSON.stringify(t),t]))
 return a.size>16?'full':copy(x,BOOK,[...a.values()])
}
function keep(x){
 try{
  localStorage.setItem(prefix+x[2],JSON.stringify(x))
  return true
 }catch{return false}
}
function merge(y,save=false){
 let id=turn
 function commit(){
  if(turn!==id)return
  let old=saved(book)
  let x=old?union(old,book):book
  if(typeof x!=='string')x=union(x,y)
  if(typeof x==='string')return error(x)
  let msg=x[6].length===book[6].length?'same':'added'
  book=x
  if(old||save)msg=(sameRows(old,x)||keep(x))?(save?'kept':msg):'blocked'
  desk(msg)
 }
 if(!navigator.locks?.request)return commit()
 return navigator.locks.request(prefix+book[2],commit).catch(()=>{
  if(turn===id)error('blocked')
 })
}
function sameRows(a,b){
 return !!a&&Array.isArray(b)&&same(a,b)&&JSON.stringify(a[6])===JSON.stringify(b[6])
}
function reconcile(){
 if(away||job||mode!=='desk'||!tracking)return
 let x=saved(book)
 if(!x){tracking=false;desk();return}
 if(sameRows(x,book))return
 let joined=union(x,book)
 if(typeof joined==='string')return error(joined)
 if(!sameRows(x,joined))return merge(book)
 book=x;desk('added')
}
addEventListener('storage',e=>{
 if(e.key===null||e.key===prefix+book[2])reconcile()
})
function shelf(){
 let back=mode==='desk'?()=>desk():homePage
 page('shelf',L('shelf'))
 let a=[]
 try{
  for(let i=0;i<localStorage.length;i++){
   let k=localStorage.key(i)
   if(!k?.startsWith(prefix))continue
   try{let x=JSON.parse(localStorage.getItem(k));if(validCopy(x)&&prefix+x[2]===k)a.push(x)}catch{}
  }
 }catch{error('noShelf');btn(row(W),'back',back);return}
 if(!a.length)hint(W,L('empty'))
 for(let x of a){
  action(row(W),about(x),()=>{lang=x[1];book=x;desk()})
 }
 btn(row(W),'back',back)
}
function desk(msg=''){
 let stored=saved(book)
 if(tracking&&working===book&&stored&&sameRows(stored,union(stored,book)))book=stored
 let x=working=book,used=x[6].length
 tracking=sameRows(stored,x)
 page('desk',L('for',{name:iso(x[3])}),'entry')
 hint(W,L('count',{n:used}))
 scene=()=>showLeaf(x,1);refresh()
 add(W,'p',date(x))
 if(msg){let b=add(W,'p',L(msg));b.setAttribute('role','status');set('#voice',L(msg))}
 let r=row(W)
 if(used)btn(r,'open',()=>read(1,desk),'open','gold')
 if(used<16){
  btn(r,'invite',()=>invite(0),'invite',used?'':'gold')
  btn(r,'mine',()=>questions(x,true),'mine','plain')
 }
 let q=row(W)
 btn(q,'join',combine)
 if(used)btn(q,'bind',binding)
 if(used){
  $('#tools').hidden=false
  let parts=packets(x),sendBook=$('#send')
  sendBook.textContent=L('send');F.textContent=L('film')
  sendBook.onclick=()=>{
   if(job||away||mode!=='desk')return
   if(parts.length===1)return send(x)
   if($('#parts'))return $('#parts').scrollIntoView({block:'nearest'})
   let area=add(W,'div','','parts')
   hint(area,L('parts'))
   parts.forEach((a,i)=>action(row(area),L('part',{n:i+1,m:parts.length}),()=>send(a)))
   area.scrollIntoView({block:'start'})
  }
  hint(D,L('info'))
  let b=row(D);btn(b,'paper',printNow,'paper','gold');btn(b,'fold',guide,'how')
 }else hint(W,L('collect'))
 if(msg!=='blocked'&&msg!=='kept')hint(D,L(tracking?'kept':used?'temp':'startTemp'))
 let r2=row(D)
 if(!tracking)btn(r2,stored?'combineSaved':'keep',()=>merge(x,true),'keep')
 if(stored)btn(r2,'forget',()=>{
  if(!confirm(L('sure')))return
  let id=turn
  function remove(){
   if(id!==turn)return
   try{localStorage.removeItem(prefix+x[2]);tracking=false;desk()}catch{error('blocked')}
  }
  if(navigator.locks?.request)navigator.locks.request(prefix+x[2],remove).catch(()=>{if(id===turn)error('blocked')})
  else remove()
 },'forget','plain')
 btn(r2,'shelf',shelf,'shelf','plain');btn(r2,'new',homePage,'new','plain')
}
function invite(hand){
 let x=copy(book,hand,[])
 page('invite',L('invite'))
 add(W,'p',about(x));hint(W,L('inviteNote'))
 if(hand)for(let j of trio(x,hand))add(W,'p',L('q'+j))
 btn(row(W),'send',()=>send(x),'sendInvite','gold')
 let b=row(W)
 if(hand<16)btn(b,'different',()=>invite(hand+1),'different','plain')
 if(hand)btn(b,'common',()=>invite(0),'common','plain')
 hint(W,L('deal'));btn(row(W),'back',()=>desk())
}
function combine(){
 page('merge',L('join'))
 add(W,'p',about(book));hint(W,L('collect'))
 let b=field(W,'paste',0,'','url');b.dir='ltr';b.autocapitalize='off'
 let r=row(W);btn(r,'add',()=>{
  let x,old=location.href
  try{
   let u=new URL(b.value.trim())
   if(u.origin!==location.origin||!/^\/(?:es\/)?gothere\/you\/?$/.test(u.pathname)||!u.hash||u.hash.length>4097)throw 0
   try{history.replaceState(history.state,'',u.hash);x=G.read()}finally{history.replaceState(history.state,'',old)}
   if(!valid(x)||x[5]<REPLY)throw 0
  }catch{return error('invalid',b)}
  merge(x)
 },'add','gold')
 btn(r,'back',()=>desk())
}
function leave(){
 if($('#bigger')?.open)$('#bigger').close()
 page('rest','','flat')
 book=demo;working=null
 C.width=C.width;C.removeAttribute('aria-label');tracking=false
 try{history.replaceState(null,'',home?'/es/gothere/':'/gothere/');here=location.href}catch{}
 $('#home').focus({preventScroll:true})
}
function drawThree(x,avoid=[]){
 let pool=deck(x).filter(i=>!avoid.includes(i))
 function take(test){
  let a=pool.filter(test),fresh=a.filter(i=>!x[6].some(t=>(renew.get(t[0])??t[0])===i))
  if(fresh.length)a=fresh
  let j=a[rng(a.length)]
  pool.splice(pool.indexOf(j),1)
  return j
 }
 return [take(i=>!later.has(i)),take(()=>true),take(i=>later.has(i))]
}
function questions(x,mine=false,hand=null,entry={}){
 let a=hand||(x[5]>0&&x[5]<=16?trio(x,x[5]):drawThree(x))
 page('ask',L('choose',{name:iso(x[3])}))
 add(W,'p',date(x));hint(W,L('prompt'))
 if(mine)btn(row(W),'back',()=>desk(),'back','plain')
 else btn($('header'),'skip',leave,'skip','plain')
 let panel=add(W,'div','','questions')
 for(let j of a){
  let b=action(panel,'',()=>answer(x,mine,a,j,entry),'q'+j)
  let icon=make(126,108,()=>mark(motifs[j],63,54,1.18))
  icon.setAttribute('aria-hidden','true');b.append(icon);add(b,'span',L('q'+j))
 }
 btn(row(W),'more',()=>{
  questions(x,mine,drawThree(x,a),entry)
 },'moreQ','plain')
}
function answer(x,mine,hand,j,data){
 page('answer',L('q'+j))
 scene=()=>{frame(C.getContext('2d'),()=>{mark(motifs[j],240,305,4);star(56,117,24);star(399,456,18,rust)});alt(L('q'+j))};refresh()
 let form=add(W,'form'),a=field(form,'answer',90,data[j]||'','area'),n=field(form,'sign',16,data.sign||'')
 hint(form,L('signNote'))
 let r=row(form),b=add(r,'button',L('set'),'set');b.className='gold';b.type='submit'
 let hold=()=>{data[j]=a.value;data.sign=n.value}
 btn(r,'back',()=>{hold();questions(x,mine,hand,data)},'back','plain')
 if(!mine)btn($('header'),'skip',leave,'skip','plain')
 form.onsubmit=e=>{
  e.preventDefault();hold()
  let t=clean(a.value),s=clean(n.value)
  if(!word(t,90))return error('badLine',a)
  if(!word(s,16))return error('badSign',n)
  let y=copy(x,REPLY,[[j,s,t]])
  if(!valid(y))return error('short',a)
  let edit=()=>answer(x,mine,hand,j,data)
  compose(y,mine,edit)
 }
}
function quote(p,[q,n,s]){
 let b=add(p,'blockquote')
 hint(b,L('q'+q));add(b,'p',s).dir='auto';add(b,'cite',n).dir='auto'
}
function compose(y,mine,edit){
 page('proof',L('reply',{name:iso(y[3])}))
 quote(W,y[6][0])
 if(!mine)hint(W,L('return'))
 let r=row(W)
 btn(r,mine?'add':'sendBack',()=>mine?merge(y):send(y),'return','gold')
 btn(r,'edit',edit,'edit','plain')
 if(!mine)btn($('header'),'skip',leave,'skip','plain')
 typeset(y)
}
function received(x){
 let old=working&&same(working,x)?working:saved(x)
 book=old||copy(x,BOOK,[])
 page('reply',L('reply',{name:iso(x[3])}))
 add(W,'p',date(x));quote(W,x[6][0]);hint(W,L(old?'found':'notFound'))
 btn(row(W),old?'add':'use',()=>merge(x),'add','gold');btn($('header'),'skip',leave,'skip','plain')
 typeset(x)
}
window.visualViewport?.addEventListener('resize',()=>{
 let b=document.activeElement
 if(b?.matches('input,textarea'))requestAnimationFrame(()=>{
  if(b!==document.activeElement)return
  let v=visualViewport,r=b.getBoundingClientRect()
  if(v.scale>1.05)return
  if(r.height>=v.height-20&&r.top<v.offsetTop+v.height&&r.bottom>v.offsetTop)return
  if(r.top<v.offsetTop+10||r.bottom>v.offsetTop+v.height-10)b.scrollIntoView({block:'center'})
 })
})

let age=0,base=0,raf,readerBack,utter,voiceId=0,timer,playing=false
function startClock(){
 base=now()-age
 function loop(){
  cancelAnimationFrame(raf)
  if(away||job)return
  age=now()-base
  refresh()
  if(mode==='binding'){
   let done=age>=foldTime
   if(calm.matches){read(1,book===demo?homePage:desk);guide();return}
   if(done)return read(1,book===demo?homePage:desk)
   let k=1+[1.24,2.35,3.33,4.44,6.72].filter(n=>age>=n).length
   if($('#caption').textContent!==L('f'+k))set('#caption',L('f'+k))
  }else if(age>=1.68||calm.matches)return
  raf=requestAnimationFrame(loop)
 }
 loop()
}
function typeset(y){
 age=0
 let r=y[6][0]
 alt(L('hero'))
 scene=()=>frame(C.getContext('2d'),()=>{
  let t=calm.matches?1.7:min(1.7,age)
  bench(.3+t,+(t<1.68))
  at(242,490,1,-.07)
  box(paper,-118,-45,225,94)
  mark(motifs[r[0]],-87,-3,.51)
  let a=G.letters(r[2]),txt=a.slice(0,Math.ceil(a.length*E(t/1.38))).join('')
  if(txt)fitText(txt,21,-10,160,54,12,2)
  if(t>1.37)text(r[1],45,30,14,114,red,1)
  pop()
 })
 listen(0,1.48);startClock()
}
function binding(){
 if(calm.matches){guide();return}
 page('binding',L('motion'),'binding');age=0
 proof=null;thumbs(book)
 add(W,'p',L('f1'),'caption')
 btn(row(W),'fold',()=>{read(1,book===demo?homePage:desk);guide()},'directions')
 btn(row(W),'open',()=>read(1,book===demo?homePage:desk),'open','gold')
 alt(L('motion'));scene=()=>frame(C.getContext('2d'),()=>bindFrame(min(foldTime,age),book))
 listen(1.63,6.47);startClock()
}
function read(n,back){
 page('reader',L('title'),'reader');shown=n;readerBack=back
 let r=add(W,'div','','pages')
 btn(r,'prev',()=>move(-1),'prev')
 add(r,'span','','number')
 btn(r,'next',()=>move(1),'next','gold')
 let bar=row(W)
 btn(bar,'large',()=>{
  stopVoice();G.bigger(pageWords(book,shown))
  $('#bigger').setAttribute('aria-label',L('large'));set('#bigger button',L('close'))
 },'large','plain')
 btn(bar,'read',()=>playing?stopVoice():speak(),'read')
 try{window.speechSynthesis?.getVoices()}catch{}
 hint(W,L('service'));let status=add(W,'p','','heard');status.setAttribute('role','status')
 let b=row(W)
 if(book===demo||back===desk)btn(b,'back',()=>back(),'back','plain')
 if(book===demo){btn(b,'start',maker);btn(b,'paper',printNow);btn(b,'fold',guide,'how');btn(b,'bind',binding)}
 else{
  btn(b,'paper',printNow);btn(b,'fold',guide,'how')
  if(back!==desk)btn(b,'desk',()=>desk(),'toDesk','plain')
  btn($('header'),'skip',leave,'skip','plain')
 }
 let tx=add(D,'div','','reading');tx.setAttribute('role','region')
 scene=()=>showLeaf(book,shown);display()
}
function display(){
 set('#number',L('page',{n:shown}))
 $('#prev').disabled=shown===1;$('#next').disabled=shown===8
 let w=$('#reading');w.replaceChildren()
 w.setAttribute('aria-label',L('page',{n:shown}))
 let entries=shown>1&&shown<8?groups(book)[shown-2]:null
 if(entries?.length){for(let t of entries)quote(w,t)}
 else{let b=add(w,'p',pageWords(book,shown));b.dir='auto';b.className='sr'}
 refresh()
}
function move(step){
 if(mode!=='reader'||away||shown+step<1||shown+step>8)return
 stopVoice();set('#heard','');shown+=step;display()
 set('#voice',L('page',{n:shown})+'. '+pageWords(book,shown).split('\n').map(iso).join('\n'))
 if(document.activeElement===document.body||document.activeElement?.disabled)$(shown===8?'#prev':'#next').focus({preventScroll:true})
 listen(8.1,.54)
}
let finger
C.onpointerdown=e=>{
 if(mode!=='reader'||!e.isPrimary)return
 finger=[e.pointerId,e.clientX,e.clientY,turn]
 try{C.setPointerCapture(e.pointerId)}catch{}
}
function cancelFinger(e){if(finger?.[0]===e.pointerId)finger=null}
C.onlostpointercapture=cancelFinger
addEventListener('pointercancel',cancelFinger)
addEventListener('resize',()=>{finger=null})
addEventListener('blur',()=>{finger=null})
function liftFinger(e){
 if(!finger||finger[0]!==e.pointerId||finger[3]!==turn)return
 let dx=e.clientX-finger[1],dy=e.clientY-finger[2];finger=null
 if(!G.reading()&&abs(dx)>40&&abs(dx)>1.35*abs(dy))move(dx<0?1:-1)
}
addEventListener('pointerup',liftFinger)
addEventListener('keydown',e=>{
 if(mode==='reader'&&!G.reading()&&!e.altKey&&!e.metaKey&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}
})
function stopVoice(){
 voiceId++;clearTimeout(timer)
 if(playing)try{speechSynthesis.cancel()}catch{}
 playing=false;utter=null
 if($('#read'))set('#read',L('read'))
}
function speak(){
 stopVoice();hush();playing=true
 let id=voiceId
 set('#heard','');set('#read',L('stopRead'))
 function fail(){if(id===voiceId){stopVoice();set('#heard',L('noVoice'))}}
 function next(){
  if(id!==voiceId||away)return
  try{
   let locale=lang?'es-MX':'en-US',code=locale.slice(0,2)
   let voices=speechSynthesis.getVoices().filter(v=>v.localService===true&&v.lang.toLowerCase().split(/[-_]/)[0]===code)
   let voice=voices.find(v=>v.lang===locale)||voices[0]
   if(!voice)return fail()
   let u=utter=new SpeechSynthesisUtterance(pageWords(book,shown))
   u.voice=voice;u.lang=voice.lang;u.rate=.94
   let current=()=>id===voiceId&&u===utter
   timer=setTimeout(fail,5500)
   u.onstart=()=>{if(current()){clearTimeout(timer);timer=setTimeout(fail,85000)}}
   u.onerror=()=>{if(current())fail()}
   u.onend=()=>{
    if(!current())return
    clearTimeout(timer)
    if(shown===8)return stopVoice()
    shown++;display();next()
   }
   speechSynthesis.speak(u)
  }catch{fail()}
 }
 next()
}
async function fixedWebm(x,sound,signal,progress){
 let bytes=(...a)=>Uint8Array.of(...a),str=s=>new TextEncoder().encode(s)
 function uint(n,w=1){
  while(n>=256**w)w++
  return Uint8Array.from({length:w},(_,i)=>Math.floor(n/256**(w-i-1))%256)
 }
 function tag(n,...data){
  let b=new Blob(data.map(q=>typeof q==='number'?uint(q):typeof q==='string'?str(q):q))
  return new Blob([uint(n),uint(b.size+0x10000000,4),b])
 }
 function real(n){let v=new DataView(new ArrayBuffer(8));v.setFloat64(0,n);return v.buffer}
 let v={codec:'vp8',width:864,height:1080,framerate:30,bitrate:4200000},
 a={codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:96000}
 if(!(await VideoEncoder.isConfigSupported(v)).supported||!(await AudioEncoder.isConfigSupported(a)).supported)throw 0
 let canvas=el('canvas'),frames=[],err,video,audio,head,first,pictures=0
 canvas.width=v.width;canvas.height=v.height
 let g=canvas.getContext('2d',{alpha:false})
 function check(){if(err||signal.aborted)throw 0}
 function encoder(C,config,i){
  let q=new C({error:e=>err=e,output:(chunk,m)=>{
   if(i===2){first??=chunk.timestamp;head??=m?.decoderConfig?.description}
   let t=round((chunk.timestamp-(i===2?first:0))/1000)
   if(t>=seconds*1000)return
   if(i===1)pictures++
   let data=new Uint8Array(chunk.byteLength);chunk.copyTo(data)
   frames.push([t,tag(0xa3,bytes(128+i,t>>8,t,chunk.type==='key'?128:0),data)])
  }})
  q.configure(config);return q
 }
 try{
  check()
  audio=encoder(AudioEncoder,a,2);video=encoder(VideoEncoder,v,1)
  signal.addEventListener('abort',closeEncoders,{once:true})
  let pcm=sound.getChannelData(0)
  for(let j=0;j<pcm.length;j+=960){
   let q=new AudioData({timestamp:round(j*1e6/48000),format:'f32',numberOfFrames:960,numberOfChannels:1,sampleRate:48000,data:pcm.subarray(j,j+960)})
   try{audio.encode(q)}finally{q.close()}
  }
  await audio.flush();check()
  for(let i=0;i<seconds*30;i++){
   let limit=now()+6
   while(video.encodeQueueSize>5){check();if(now()>limit)throw 0;await new Promise(r=>setTimeout(r,8))}
   if(i%5===0)await new Promise(r=>setTimeout(r,0))
   check();movie(g,i/30,x)
   let frame=new VideoFrame(canvas,{timestamp:round(i*1e6/30)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(seconds*30))
  }
  await video.flush();check()
  if(pictures!==seconds*30||first===undefined)throw 0
  let ebml=tag(0x1a45dfa3,tag(0x4286,1),tag(0x42f7,1),tag(0x42f2,4),tag(0x42f3,8),tag(0x4282,'webm'),tag(0x4287,4),tag(0x4285,2))
  let info=tag(0x1549a966,tag(0x2ad7b1,1000000),tag(0x4489,real(seconds*1000)),tag(0x4d80,'pointcast'),tag(0x5741,'pointcast'))
  let picture=tag(0xae,tag(0xd7,1),tag(0x73c5,1),tag(0x83,1),tag(0x86,'V_VP8'),tag(0x23e383,33333333),tag(0xe0,tag(0xb0,v.width),tag(0xba,v.height)))
  head??=bytes(...str('OpusHead'),1,1,56,1,128,187,0,0,0,0,0)
  let view=ArrayBuffer.isView(head)?new DataView(head.buffer,head.byteOffset,head.byteLength):new DataView(head)
 let delay=round(view.getUint16(10,true)*1e9/48000)
  let track=tag(0xae,tag(0xd7,2),tag(0x73c5,2),tag(0x83,2),tag(0x86,'A_OPUS'),tag(0x63a2,head),tag(0x56aa,delay),tag(0x56bb,80000000),tag(0xe1,tag(0xb5,real(48000)),tag(0x9f,1)))
  let cluster=tag(0x1f43b675,tag(0xe7,0),...frames.sort((p,q)=>p[0]-q[0]).map(p=>p[1]))
  progress(1)
  return new Blob([ebml,tag(0x18538067,info,tag(0x1654ae6b,picture,track),cluster)],{type:'video/webm'})
 }finally{
  signal.removeEventListener('abort',closeEncoders);closeEncoders()
  canvas.width=canvas.height=0
 }
 function closeEncoders(){
  for(let q of [audio,video])if(q&&q.state!=='closed')q.close()
 }
}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(file!==f)return
 let b=el('a');b.href=URL.createObjectURL(f);b.download=f.name
 document.body.append(b);b.click();b.remove()
 setTimeout(()=>URL.revokeObjectURL(b.href),60000)
 I.textContent=L('nothing')
}
const fonts=Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).catch(()=>{}),
 spec={width:864,height:1080,fps:30,bitrate:4200000}
let plan
setTimeout(()=>{if(plan===undefined)plan=null},5000)
import('/weightless/movie.js').then(async lib=>{
 let result=await lib.canFilm({...spec,sound:{sampleRate:48000,numberOfChannels:1}})
 plan=result.ok?{lib,how:result.how}:null
}).catch(()=>{plan=null})
// A recorder with its own audio clock for browsers without an AAC encoder.
function live(x,a,b,mime,signal,progress){
 return new Promise((resolve,reject)=>{
  let v=el('canvas');v.width=spec.width;v.height=spec.height
  let g=v.getContext('2d',{alpha:false}),bus=a.createMediaStreamDestination(),s=a.createBufferSource()
  s.buffer=b;s.connect(bus);movie(g,0,x)
  let stream=v.captureStream(30),r,done=false,full=false,id,chunks=[]
  let timer=setTimeout(cancel,(seconds+8)*1000)
  function cancel(){finish(false)}
  function finish(ok){
   if(done)return
   done=true;clearTimeout(timer);cancelAnimationFrame(id);signal.removeEventListener('abort',cancel)
   try{if(r&&r.state!=='inactive')r.stop()}catch{}
   stream.getTracks().forEach(q=>q.stop());v.width=v.height=1
   if(ok&&chunks.length)resolve(new Blob(chunks,{type:mime.split(';')[0]}));else reject()
  }
  try{
   stream.addTrack(bus.stream.getAudioTracks()[0])
   signal.addEventListener('abort',cancel,{once:true})
   if(signal.aborted)return cancel()
   r=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:spec.bitrate})
   r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   r.onerror=cancel;r.onstop=()=>finish(full);r.start()
   let zero=a.currentTime+.08
   s.start(zero)
   function frame(){
    if(done)return
    try{
     if(a.state!=='running')return cancel()
     let t=max(0,a.currentTime-zero)
     if(t>=seconds){full=true;r.stop();return}
     movie(g,t,x);progress(t/seconds);id=requestAnimationFrame(frame)
    }catch{cancel()}
   }
   frame()
  }catch{cancel()}
 })
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||mode!=='desk')return
 if(file)return share(file)
 let ready=prepared,x=ready?.x||copy(book,BOOK,book[6].slice(0,3));if(!valid(x))return
 if(plan===undefined){I.textContent=L('loading');return}
 let token=job=new AbortController(),signal=token.signal,rec,
  controls=[...document.querySelectorAll('input,button,textarea,select')].filter(b=>b!==F&&!b.disabled)
 function done(){
  if(job!==token)return
  G.close(rec);job=null;controls.forEach(b=>b.disabled=false)
  F.textContent=L(file?'save':prepared?'tap':'film');reconcile();refresh()
 }
 signal.addEventListener('abort',done,{once:true})
 let progress=p=>{if(!signal.aborted)F.textContent=L('stop',{n:Math.round(K(p)*100)})}
 controls.forEach(b=>b.disabled=true);progress(0);clearShare();hush()
 try{
  let mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4'].find(s=>window.MediaRecorder?.isTypeSupported?.(s))
  if(mime)try{
   rec=new(window.AudioContext||window.webkitAudioContext)();rec.resume().catch(()=>{})
  }catch{}
  let sound=ready?.sound,blob
  if(!sound){
   ;[sound]=await Promise.all([score(x),Promise.race([fonts,new Promise(r=>setTimeout(r,2200))])])
   if(signal.aborted)return
   if(plan&&plan.how!=='fast'){prepared={x,sound};return}
  }

  prepared=null
  if(signal.aborted)return
  if(plan)try{
   blob=(await plan.lib.film({...spec,seconds,sound,signal,onProgress:progress,draw:(g,t)=>movie(g,t,x)})).blob
  }catch{if(signal.aborted)return}
  if(!blob&&window.VideoEncoder&&window.AudioEncoder)try{
   blob=await fixedWebm(x,sound,signal,progress)
  }catch{if(signal.aborted)return}
  if(!blob&&rec?.state==='running'&&mime)blob=await live(x,rec,sound,mime,signal,progress)
  if(!blob?.size)throw 0
  if(!signal.aborted)file=new File([blob],L(blob.type.startsWith('video/webm')?'webm':'mp4'),{type:blob.type})
 }catch{if(!signal.aborted)set('#status',L('fail'))}
 finally{done()}
}
const messages=new Map(['show','copyIt','instruction','copied'].map(k=>dict.get(k)))
new MutationObserver(()=>{
 if(!lang)return
 for(let e of [I,...I.querySelectorAll('button')])for(let n of e.childNodes)
  if(n.nodeType===3&&messages.has(n.data))n.data=messages.get(n.data)
 if(!B.hidden)B.setAttribute('aria-label',L('manual'))
}).observe(I,{childList:true,subtree:true})
function load(){
 here=location.href;job?.abort();muted=true;retry=false
 if($('#bigger')?.open)$('#bigger').close()
 if(!location.hash&&!/\/you(?:\/index\.html|\/)?$/.test(location.pathname))return homePage()
 let x
 try{x=G.read();if(!valid(x))throw 0}
 catch{lang=home;book=demo;read(1,homePage);set('#bad',L('broken'));return}
 lang=x[1];book=x
 if(x[5]<REPLY)questions(x)
 else if(x[5]===REPLY)received(x)
 else if(x[6].length)read(1,homePage)
 else desk()
}
function navigate(){if(location.href!==here)load()}
addEventListener('popstate',navigate);addEventListener('hashchange',navigate)
G.nap(()=>{
 away=true;finger=null;cancelAnimationFrame(raf)
 if(ac&&!muted){muted=retry=true;soundLabel()}
 hush();stopVoice();job?.abort()
},()=>{
 away=false;navigate();reconcile()
 if(mode==='binding'||mode==='proof'||mode==='reply')startClock()
 else refresh()
})
calm.onchange=()=>{
 if(mode==='binding'&&calm.matches){read(1,book===demo?homePage:desk);guide()}
 else refresh()
}
load();fonts.then(refresh)
window.GOTHERE={seconds,get ready(){return fonts},draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)poster(ctx,home)
 else movie(ctx,Number.isFinite(t)?min(seconds,max(t,0)):0,demo)
}}
})()
