/* One link for the whole chat when somebody is moving. A bear, a walrus and a sofa called Gladys. Everybody picks something they could do, and coming by another day is one of them. Replies that crossed become one list on the phone of whoever is moving, which prints for the door, and everybody gets a paper key. It never asks for an address, a door code or a phone number, and never says who hasn’t answered. The names are in the links and on that phone and nowhere else: pointcast.xyz/helpmemove/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),set=(s,t)=>$(s).textContent=t,
 C=$('#scene'),W=$('#work'),A=$('#after'),D=$('#panel'),inside=$('#inside'),F=$('#film'),
 I=$('#status'),B=$('#link'),S=$('#music'),H=$('#send'),T=$('h1'),P=$('#paper'),
 es=/^es\b/i.test(document.documentElement.lang),calm=matchMedia('(prefers-reduced-motion: reduce)'),
 {PI,sin,cos,exp,min,max,floor,round,ceil,abs}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),
 now=()=>performance.now()/1000,iso=s=>'\u2068'+s+'\u2069',str=JSON.stringify
const copy=`
gladys, the sofa|gladys, el sofá
the box marked “misc.”|la caja de «varios»
the other box marked “misc.”|la otra caja de «varios»
the plant|la planta
the mirror|el espejo
the bed|la cama
the books|libros
the kettle|la tetera
the lamp|lámpara
the dresser|la cómoda
the refrigerator|el refrigerador
the good chair|la silla buena
the records|los discos
the table|la mesa
the television|el televisor
the bicycle|la bici
the suitcase|la maleta
the rolled rug|la alfombra
the dishes|la vajilla
the washing machine|la lavadora
the guitar|guitarra
the picture|el cuadro
the pillows|almohadas
the box of tools|las herramientas
one end each.|uno por lado.
the label is accurate.|la etiqueta dice la verdad.
also accurate.|esta tampoco miente.
on somebody’s lap.|en el regazo.
wrapped in a blanket.|con una manta.
and all its screws.|y sus tornillos.
several small boxes.|en cajitas.
first in, first out.|entra primero. sale primero.
leave it on a minute.|un minuto más de luz.
check the top drawer.|revisa el cajón.
the magnets go separately.|los imanes van aparte.
save it for later.|que quede a mano.
upright, please.|de pie.
mind the corners.|¡las esquinas!
the remote is in “misc.”|el control en «varios».
it can walk.|va a pie.
wheels of its own.|trae ruedas.
roll it up.|enróllala.
one more layer of paper.|otra capa de papel.
one last sock inside.|queda un calcetín.
in its case.|en su funda.
face inward.|la imagen hacia dentro.
two to a bag.|dos en una.
for the bed, eventually.|para la cama, algún día.
i’ve got a truck.|tengo camioneta.
i’ll bring coffee.|llevo café.
i’ll watch the kids.|cuido a los peques.
i can lift one thing, once.|cargo una cosa, una vez.
i can do the light stuff.|yo llevo lo ligero.
i’ll put the kettle on.|yo preparo el té.
i’ll pack the boxes.|yo empaco las cosas.
i’ll make the pizza run.|yo voy por la pizza.
i’ll mind the dog.|cuido al perro.
i’ll come by another day.|paso otro día.
pizza|pizza
a cold beer|una cerveza
my eternal gratitude, and also pizza|mi gratitud eterna y también pizza
pointcast|pointcast
hear the band|oír la banda
stop sound|silencio
retry sound|reintentar
new move|otra mudanza
a bear and a walrus with a small truck and a very large sofa|un oso y una morsa con un camión pequeño y un sofá enorme
can you help me move?|¿me ayudas a mudarme?
send it|enviar
as a video|en video
copy link|copiar
close|listo
saturday at ten|el sábado a las diez
the third floor|el tercer piso
the one with the garden|la casa con jardín
twenty-two years together. still no agreement on which way to turn a sofa.|llevan veintidós años juntos y aún no se ponen de acuerdo para girar un sofá.
a favor between friends. this isn’t a moving company.|un favor entre amigos. no somos una empresa de mudanzas.
send the address separately, only to people you know. anyone with a link can read it.|manda la dirección por separado y solo a gente que conozcas. cualquiera con el enlace puede leerlo.
no addresses, door codes or phone numbers here. anyone with the link can read it.|aquí no pongas direcciones, códigos de entrada ni teléfonos. cualquiera con el enlace puede leerlo.
i can’t this time.|esta vez no puedo.
thank you. the bear cut you a key from the last box.|gracias. el oso te hizo una llave con la última caja.
open the list in the browser where you made it. paste replies there.|abre la lista en el navegador donde la hiciste. pega ahí las respuestas.
a newer reply is already here.|ya hay una respuesta más reciente.
check who sent this and which reply they meant to keep.|confirma quién respondió y cuál es su respuesta final.
the bear packed the tape. he needs it to close the box.|el oso guardó la cinta. la necesita para cerrar la caja.
check first · {item}|por confirmar · {item}
you can help without lifting. this list shows what was covered when the link was sent.|puedes ayudar sin cargar nada. la lista muestra lo que ya estaba cubierto al enviar el enlace.
reply privately to the person moving. anyone with the link can read it.|responde en privado a quien se muda. cualquiera con el enlace puede leer tu respuesta.
choose how to help or say you can’t. either is fine.|elige cómo ayudar o di que no puedes. las dos opciones están bien.
part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
misc.|varios
help me move?|¿me ayudas?
to me!|¡a mí!
gladys · needs two|gladys · entre dos
twenty-two years. still at the same corner.|veintidós años. siguen en la misma esquina.
afterward|al final
leave out private details. a rough description is enough.|omite los datos privados. basta con una idea general.
please write 1 to {n} letters here.|escribe de 1 a {n} letras aquí.
in large letters|en letra grande
too much for one link. try shorter words.|no cabe en el enlace. acorta un poco el texto.
plan my move|mi mudanza
try saturday’s move|ensaya conmigo
my last list|última lista
open a reply|pegar respuesta
when · 30 letters|cuándo · 30 letras
roughly from · 24|de dónde · 24
roughly to · 24|a dónde · 24
what’s in it for everyone? · 40|¿qué habrá al final? · 40
what’s coming?|¿qué nos llevamos?
tap to pack. tap again to leave it.|toca para añadir. toca otra vez para quitar.
the rest of the house|el resto de la casa
needs two|entre dos
up to four of my own · 28 letters each|hasta cuatro más · 28 letras cada uno
item {n}|objeto {n}
on the list · {n}|en la lista · {n}
give this one a different label.|dale otro nombre.
choose something to carry.|elige algo para llevar.
the link takes replies. the video is for the chat.|para responder, el enlace. para el chat, el video.
gladys is the sofa. she travels with a cushion.|gladys es el sofá. viaja con cojín.
a practice run. nothing gets sent.|es un ensayo. no se envía nada.
your name · 18 letters|tu nombre · 18 letras
i’ll take…|yo llevo…
choose one or more. you can help without carrying anything.|elige lo que quieras. también puedes ayudar sin cargar nada.
covered|listo
me|yo
one more|falta 1
i can also…|también puedo…
of course. we’ll save you a chair.|claro. te guardamos una silla.
your offer · {n}|tu ayuda · {n}
choose an offer or the chair. both are welcome.|elige cómo ayudar o la opción de la silla. las dos están bien.
see my reply|ver mi parte
send reply|responder
send your link back to the person moving. anyone with it can read your name and offer.|devuélvele el enlace a quien se muda. quien lo tenga podrá ver tu nombre y lo que ofreces.
the list changed. check this reply again.|cambió la lista. revisa la respuesta otra vez.
on the list · {name}|en la lista · {name}
we’ll save a chair for {name}.|le guardamos una silla a {name}.
paste a reply link|pega el enlace de respuesta
read reply|leer
paste the whole reply link here.|pega aquí el enlace de respuesta completo.
this reply belongs to another move.|esta respuesta es de otra mudanza.
moving day|día de mudanza
still on the sidewalk|queda en la acera
the moving list|la lista de la mudanza
this list stays in this browser. open each reply here and add it.|la lista se queda en este navegador. abre aquí cada respuesta y añádela.
this browser can’t save the list. keep this tab open and paste replies here.|este navegador no puede guardar la lista. deja abierta esta pestaña y pega aquí las respuestas.
already on the list.|ya está en la lista.
same name. already here · {offer}|mismo nombre. ya figura · {offer}
combine offers|unir ofertas
replace that reply|cambiar respuesta
different person|otra persona
add an initial · 18 letters|añade una inicial · 18 letras
add reply|añadir
choose a different name.|elige otro nombre.
back to list|ver lista
everything fits. eventually.|todo cabe. con paciencia.
names on the tags|las etiquetas
offers crossed. check together who’ll take it.|se cruzaron las ofertas. acuerden quién se lo lleva.
by person|por persona
remove reply|quitar
remove from this list|quitar de la lista
print for the door|imprimir lista
send the updated invitation. it shows what’s covered, without names.|envía la invitación actualizada. se ve qué está cubierto, sin nombres.
afterward · send keys|después · dar llaves
anyone with a link can read it.|cualquiera con el enlace puede leerlo.
who came?|¿quién vino?
tap to change the list. the group link carries just these names.|toca para ajustar la lista. el enlace del grupo solo lleva estos nombres.
another name · 18 letters|otro nombre · 18 letras
keys · {n}|llaves · {n}
add name|añadir
send a few keys at a time.|manda las llaves en grupos más pequeños.
send the keys|dar llaves
a key for you|una llave para ti
tap your name.|toca tu nombre.
a paper key on a string · {name}|una llave de papel en un cordel · {name}
a paper key on a string|una llave de papel en un cordel
just this key|solo esta
the walrus takes off his hat.|la morsa se quita el sombrero.
the bear tries the door twice. it shuts.|el oso empuja la puerta dos veces. se cierra.
the little truck pulls up. the bear and the walrus get out.|llega el camioncito. bajan el oso y la morsa.
nothing saved? open this page in your browser.|¿no se guardó? abre esta página en tu navegador.
cancel · {n}%|parar · {n}%
send or save|compartir
tap to record|grabar
silent video|video sin sonido
no video this time. try the link.|esta vez no salió el video. prueba con el enlace.
the moving list changed in another tab.|la lista cambió en otra pestaña.
leave this page and start a new move?|¿sales de aquí para empezar otra mudanza?
start over|empezar
the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
use copy or press and hold|toca copiar o mantén el dedo encima
show the link|ver enlace
copy the link|copiar enlace
link copied |enlace copiado 
gladys.mp4|gladys.mp4
other ways to help|otras tareas
go to reply|ir al envío
22|22
→|→
·|·
gladys.webm|gladys.webm
needs one|una persona
a brass key on a string|una llave de latón en un cordel
up it goes. the tag says {name}.|ya está en el camión. la etiqueta dice {name}.
+|+
✓|✓
with {name}|con {name}
`
const pairs=copy.split('\n').filter(Boolean).map(s=>s.split('|')),dict=new Map(pairs)
function L(s,a={}){return (es&&dict.get(s)||s).replace(/\{(\w+)\}/g,(_,k)=>a[k])}
function series(first,n){let i=pairs.findIndex(s=>s[0]===first);return pairs.slice(i,i+n).map(s=>s[+es])}
const things=series('gladys, the sofa',24),notes=series('one end each.',24),
 jobs=series('i’ve got a truck.',10),presets=series('pizza',3),sizes=[30,24,24,40],
 clean=s=>s.normalize().trim().replace(/\s+/gu,' '),
 int=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b,
 uid=()=>Array.from(crypto.getRandomValues(new Uint32Array(3)),n=>n.toString(16).padStart(8,'0')).join(''),
 unique=a=>new Set(a).size===a.length,seq=n=>Array.from({length:n},(_,i)=>i)
const example=[1,'000000000000000000000000',[L('saturday at ten'),L('the third floor'),L('the one with the garden'),presets[2]],[0,1,2,3,9,8,6,7]]
const need=i=>Array.isArray(i)?i[1]:[0,5,9,10,13,19].includes(i)?2:1,
 title=i=>Array.isArray(i)?i[0]:things[i],keyName=s=>s.normalize().toLowerCase(),
 artId=(m,j)=>Array.isArray(m[3][j])?24+j:m[3][j],
 root=es?'/es':'',
 url=v=>location.origin+'/es/helpmemove/you/#'+G.write(v),
 fits=v=>url(v).length<=4096
// A reminder comes first. Also catch obvious private details in any field.
function privateText(s,place=false){
 let x=s.normalize('NFKD').toLowerCase().replace(/[\p{M}\p{Cf}]/gu,'')
 if(place&&/(?:^|\s)(?:\p{Nd}{2,}\s+\p{L}{2,}|\p{Nd}{3,}(?:\s|$)|#\s*\p{Nd})/u.test(x))return true
 if(/\b(?:code|door|puerta|depto|apto|apt|suite|unit|flat|dpto)\b[\s.:#-]*\p{Nd}|\bc\/\s*.{0,35}\p{Nd}|^\p{Nd}{4,}$/u.test(x))return true
 x=x.replace(/\b(?:20\d\d[-/]\d{1,2}[-/]\d{1,2}|\d{1,2}[-/]\d{1,2}[-/]20\d\d)\b/g,' ')
 return /(?:\p{Nd}[\s.()+\-–/]*){7}|(?:door\s*code|gate\s*code|codigo|clave|pin|portero|interfon|acceso)\D{0,10}\d|(?:^|\s)#\s*\d{2,}|\b\d{1,6}[a-z]?\s+.{0,34}\b(?:st|street|ave|avenue|road|rd|lane|ln|blvd|dr|drive|way|ct|court|pl|place|calle)\b|\b(?:calle|carrera|avenida|av|paseo|camino|carretera|cra|c\/)\b.{0,35}\d|\b(?:maps\.app|maps\.google|https?:\/\/)/u.test(x)
}
function good(s,n){
 return typeof s==='string'&&s.length<=1024&&s===clean(s)&&
 !/[\p{Cc}\u061c\u200e\u200f\u2028-\u202e\u2066-\u206f\ud800-\udfff\ufeff]/u.test(s)&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&G.letters(s).length<=n&&!privateText(s)
}
function baseOK(m){
 if(!Array.isArray(m)||m.length!==4||m[0]!==1||typeof m[1]!=='string'||!/^[0-9a-f]{24}$/.test(m[1]))return false
 let [,,d,l]=m
 if(!Array.isArray(d)||d.length!==4||!d.every((s,i)=>good(s,sizes[i])&&!privateText(s,i===1||i===2))||!Array.isArray(l)||!int(l.length,1,28))return false
 let own=l.filter(Array.isArray)
 return own.length<=4&&l.every(i=>int(i,0,23)||Array.isArray(i)&&i.length===2&&good(i[0],28)&&int(i[1],1,2))&&
 unique(l.map(i=>Array.isArray(i)?keyName(i[0]):i))&&G.write(m).length<=3200
}
function valid(v){
 if(!Array.isArray(v)||v[0]!==1)return false
 let [,type,m,name,p,j]=v
 if(type==='k')return v.length===3&&Array.isArray(m)&&int(m.length,1,150)&&m.every(s=>good(s,18))&&unique(m.map(keyName))&&fits(v)
 if(!baseOK(m))return false
 let list=m[3],indexes=(a,n)=>Array.isArray(a)&&a.length<=n&&a.every(i=>int(i,0,n-1))&&unique(a)
 if(type==='d')return v.length===3
 if(type==='i')return v.length===4&&Array.isArray(name)&&name.length===list.length&&name.every((n,i)=>int(n,0,need(list[i])))
 return type==='r'&&(v.length===6||v.length===7&&ticket(v[6]))&&good(name,18)&&indexes(p,list.length)&&indexes(j,jobs.length)&&fits(v)
}
function ticket(t){
 return Array.isArray(t)&&t.length===2&&typeof t[0]==='string'&&/^[a-f0-9]{24}$/.test(t[0])&&int(t[1],1,1e12)
}
let mode,m,here,model,away=false,job,file,prepared,movieDraft,ac,music=false,last,raf,clock=0,
 members=[],draft=null,sample=false,local=true,seen='',waiting=null
const memory=new Map()
const story='twenty-two years together. still no agreement on which way to turn a sofa.',
 fiction='a favor between friends. this isn’t a moving company.',
 privacy='no addresses, door codes or phone numbers here. anyone with the link can read it.',
 regret='i can’t this time.',
 welcome='thank you. the bear cut you a key from the last box.',
 broken="part of this link is missing. here's one anyway."


// A little street built to the scale of a very optimistic truck.
let c,grain
const ink='#202a38',pine='#09484a',sea='#008980',mint='#68d3ba',red='#dd3928',wine='#8a2530',
 gold='#ffb832',sun='#ffe389',milk='#fff4cf',white='#fffef2',wood='#b05a32',oak='#e69242',plum='#643139',blue='#285e93',sky='#83d5de'
function at(x=0,y=0,z=1,r=0,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function pop(){c.restore()}
function rect(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(!r){c.fillRect(x,y,w,h);return}
 c.beginPath()
 if(c.roundRect)c.roundRect(x,y,w,h,r)
 else{
  r=min(r,w/2,h/2);c.moveTo(x+r,y)
  for(let p of [[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y],[x,y,x+w,y]])c.arcTo(...p,r)
 }
 c.fill()
}
function block(f,x,y,w,h,r=4,l=3){rect(ink,x-l,y-l,w+2*l,h+2*l,r+l);rect(f,x,y,w,h,r)}
function oval(f,x,y,w,h=w,r=0){c.beginPath();c.ellipse(x,y,w,h,r,0,2*PI);c.fillStyle=f;c.fill()}
function path(f,s,w=0){
 let p=new Path2D('M'+s)
 if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(p)}
 else{c.fillStyle=f;c.fill(p)}
}
function rim(f,s,w=3){path(ink,s,2*w);path(f,s)}
function line(f,x,y,u,v,w=2){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function grad(y,b,...colors){
 let g=c.createLinearGradient(0,y,0,b)
 colors.forEach((f,i)=>g.addColorStop(i/(colors.length-1),f));return g
}
function text(s,x,y,n,w,f=ink,serif=false){
 c.font=serif?'bold italic '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif'
 c.fillStyle=f;c.textAlign='center';c.textBaseline='middle';c.direction=G.way(s)
 c.fillText(s,x,y,w)
}
function lines(s,x,y,w,h,n,f=ink,serif=false){
 let best=0,a=[s]
 for(let i=1;i<=3;i++){
  let b=G.fold(s,ceil(G.letters(s).length/i),i)
  c.font=serif?'bold italic 40px Georgia,serif':'600 40px Jost,system-ui,sans-serif'
  let z=min(n,h/(1.22*b.length),...b.map(r=>40*w/max(1,c.measureText(r).width)))
  if(z>best){best=z;a=b}
 }
 a.forEach((r,i)=>text(r,x,y+(i-(a.length-1)/2)*best*1.19,best,w,f,serif))
}
function paper(w,h){
 if(!grain){
  grain=el('canvas');grain.width=grain.height=240
  let g=grain.getContext('2d'),v=g.createImageData(240,240),n=878
  for(let i=0;i<v.data.length;i+=4){
   n=(Math.imul(n,1664525)+1013904223)>>>0
   v.data[i]=v.data[i+1]=v.data[i+2]=n&128?255:35;v.data[i+3]=(n>>>26)*.55
  }
  g.putImageData(v,0,0)
 }
 at(0,0,.52);c.fillStyle=c.createPattern(grain,'repeat');c.fillRect(0,0,w/.52,h/.52);pop()
}
function paint(ctx,w,h,fn){
 c=ctx
 let W=c.canvas.width,H=c.canvas.height,k=min(W/w,H/h)
 at();c.setTransform(1,0,0,1,0,0);rect(pine,0,0,W,H);c.lineCap=c.lineJoin='round'
 at((W-w*k)/2,(H-h*k)/2,k)
 c.beginPath();c.rect(0,0,w,h);c.clip();fn();paper(w,h);pop();pop()
}
function heart(x,y,z=1,f=red){at(x,y,z);path(f,'0 12C-35 -9 -8 -20 0 -6C8 -20 35 -9 0 12');pop()}
function flower(x,y,z=1,f=milk){
 at(x,y,z)
 for(let j=0;j<6;j++){c.rotate(PI/3);oval(f,0,-6,3,5)}
 oval(gold,0,0,4);pop()
}
function string(d){
 path(plum,d,6);path(sun,d,3)
}
function knot(x,y,z=1){
 at(x,y,z)
 string('0 0C-55 -45 -51 12 0 0C42 -40 56 13 0 0M-1 0Q-7 14 -19 18M1 0Q6 10 19 13')
 oval(gold,0,0,5);pop()
}
// Gladys has brass feet and a very firm opinion about corners.
function sofa(x,y,z,r=0,turn=0){
 at(x,y,z,r)
 let w=115-66*turn
 for(let i of [-1,1]){
  block(wood,i*(w-7)-6,-21,12,20,2,2);rect(gold,i*(w-7)-6,-9,12,7,2)
 }
 block(wine,-w,-100,w*2,83,31,4)
 rect('#ff7f4c',-w+3,-98,w*2-6,42,28)
 rect(red,-w+6,-91,w*2-12,60,24)
 for(let i=-1;i<=1;i++){
  let a=i*w*.54
  path(wine,a+' -83l10 12 -10 12 -10 -12Z')
  oval(gold,a,-71,4);oval(sun,a-1,-73,1.7)
 }
 block(wine,-w-5,-40,w*2+10,24,7,2)
 rect(gold,-w,-22,2*w,4)
 for(let i of [-1,1]){
  block('#ee543c',i<0?-w:1,-52,w-1,24,9,2)
  rect('#ff9668',i<0?-w+3:5,-50,w-8,6,3)
  let a=i*w
  block(wine,a-17,-64,34,46,14,3)
  oval(ink,a,-62,22);oval('#ff6845',a,-62,19);oval(red,a,-61,13)
  flower(a,-62,.84)
 }
 at(-w*.55,-66,.83,-.19)
 block(sea,-24,-23,48,46,8);flower(0,0,1.27);pop()
 if(turn>.2){
  at(w-16,-40,1,0,1)
  rect(wine,-34*turn,-23,42*turn,44,10);line(gold,-28*turn,13,0,13,2);pop()
 }
 pop()
}
function lamp(x,y,z=1,lit=false){
 at(x,y,z)
 if(lit){
  let g=c.createRadialGradient(0,-75,2,0,-75,116)
  g.addColorStop(0,'#fffed4');g.addColorStop(.32,'#ffda6899');g.addColorStop(1,'#ffb32000');oval(g,0,-75,116)
 }
 block(gold,-4,-89,8,83);oval(ink,0,-5,29,8);oval(gold,0,-7,26,5)
 oval(ink,0,-27,10);oval(oak,0,-27,7)
 line(plum,23,-76,23,-34,2);oval(red,23,-34,4)
 rim(lit?'#fffa92':gold,'-25 -111H25L43 -58H-43Z')
 path(lit?'#fffcd3':'#ffe783','-16 -109H-1L-5 -60H-29Z')
 for(let i=-2;i<=2;i++)line(lit?'#ffce43':oak,i*11,-107,i*18,-60)
 rect(red,-42,-64,84,5)
 if(lit){
  oval(white,0,-56,12,9)
  for(let i=-2;i<=2;i++){at(0,-84,1,i*.64);line(sun,0,-56,0,-77,5);pop()}
 }
 pop()
}
function drawers(){
 for(let i of [-41,41])block(wood,i-5,-22,10,22)
 block(wood,-53,-85,106,70)
 for(let j=0;j<3;j++){
  let y=-80+21*j
  rect(oak,-48,y,96,18,2);rect('#ffbf66',-47,y,93,3)
  for(let i of [-26,26]){oval(plum,i,y+10,4);oval(gold,i,y+8,3)}
 }
 block(oak,-59,-91,118,10)
}
function plant(){
 for(let i=-3;i<=3;i++){
  at(0,-24,1,i*.34)
  let y=-46-13*cos(i*7)
  line(pine,0,0,0,y,4);oval(i%2?sea:'#56903a',0,y,12,27,.28);line('#c8d861',0,y+10,4,y-15);pop()
 }
 rim(red,'-29 -44H29L21 -2H-21Z');block('#ff8c55',-33,-46,66,12);heart(0,-19,.64,milk)
}
function box(label,f=oak){
 block(f,-49,-80,98,78)
 rect('#ffd47c',-48,-79,96,8);rect('#ffd47c',-8,-78,16,36)
 at(0,-34,1,-.06);rect(milk,-36,-17,72,34,2)
 text(label,0,1,22,66,plum);pop()
}
// Same objects on the sidewalk, in the picker and inside the truck.
function item(i,x,y,z=1,r=0){
 at(x,y,z,r)
 switch(i){
 case 0:sofa(0,0,.46);break
 case 1:case 2:box(L('misc.'),i===1?oak:wood);break
 case 3:plant();break
 case 4:
  oval(ink,0,-54,39,56);oval(gold,0,-54,35,52);oval(pine,0,-54,29,46);oval(sky,0,-54,26,43)
  path(white,'-18 -42L12 -78M-7 -33L18 -64',5);break
 case 5:
  block(wood,-55,-82,14,82);block(wood,41,-57,14,57)
  block(milk,-40,-55,80,36,9);block(blue,-8,-53,49,34)
  rect(sky,5,-52,8,32);block(oak,-55,-26,110,12);break
 case 6:
  for(let j=0;j<5;j++){
   let x=-41+8*sin(j*10),y=-19*j-19
   block([red,sea,blue,red,gold][j],x,y,82,18,4,2)
   rect(milk,x+7,y+3,75,12,2);rect(oak,x+7,y+10,73,2)
  }break
 case 7:
  path(ink,'-26 -45C-42 -115 42 -115 26 -45',10)
  rim(red,'-30 -9Q-46 -18 -35 -44L-58 -63L-49 -68L-29 -54Q41 -76 37 -12Q33 0 -29 -3Z')
  oval(plum,0,-60,22,6);oval(gold,0,-69,6);flower(0,-31,1.23);break
 case 8:lamp(0,0);break
 case 9:drawers();break
 case 10:
  block(mint,-42,-111,84,108,11);rect(pine,-42,-72,84,5)
  block(milk,-33,-59,7,27,3,2);heart(17,-87,.82);break
 case 11:
  for(let h of [-36,36])block(wood,h-5,h<0?-105:-50,10,h<0?105:50)
  block(gold,-47,-105,19,62);block(gold,-48,-53,94,17);break
 case 12:
  oval(ink,0,-53,55);oval(milk,0,-53,51);oval(red,0,-53,38);oval(ink,0,-53,34)
  for(let j=0;j<6;j++){oval(blue,0,-53,6+j*4,6+j*4);oval(ink,0,-53,4+j*4,4+j*4)}
  oval(gold,0,-53,11);break
 case 13:
  for(let x of [-39,39])block(wood,x-6,-69,12,69)
  block(oak,-60,-81,120,18);break
 case 14:
  block(ink,-54,-90,108,77,10);rect(sky,-45,-82,91,58,6)
  path(milk,'-35 -33L-6 -71M-22 -32L9 -71',6);block(ink,-22,-10,44,8);break
 case 15:
  for(let i of [-1,1]){oval(ink,i*37,-27,27);oval(milk,i*37,-27,21)}
  path(red,'-37 -27L-14 -62L0 -27H-37M0 -27L24 -60H-14M37 -27L19 -77H28',6);line(ink,-27,-68,-8,-68,7);break
 case 16:
  path(ink,'-20 -62V-84H20V-62',9);block(red,-51,-65,102,64,10)
  for(let x of [-28,28])rect(gold,x,-65,10,64);heart(0,-33,.86,milk);break
 case 17:
  block(blue,-53,-53,106,51,25);oval(ink,-26,-28,26);oval(rose,-26,-28,22)
  path(milk,'-26 -28c8 -10 13 14 -4 12s-21 -29 2 -30',4);break
 case 18:
  for(let i=0;i<4;i++){oval(ink,0,-11-13*i,50,11);oval(milk,0,-14-13*i,47,8)}
  oval(sky,0,-55,37,5);break
 case 19:
  block(milk,-46,-107,92,104);oval(ink,0,-45,36);oval(sky,0,-45,28);oval(blue,0,-45,21);oval(red,-29,-90,8);break
 case 20:
  at(-20,-47,1,.4);block(wood,-5,-63,10,79);oval(ink,0,16,29);oval(oak,0,16,26);oval(oak,0,-12,21);oval(plum,0,0,10);line(milk,-3,-58,-3,27);pop();break
 case 21:
  block(wood,-55,-91,110,87);block(sky,-45,-81,90,66);oval(sun,22,-61,13)
  path(pine,'-41 -19L-9 -67L14 -33L25 -50L42 -19Z');break
 case 22:
  for(let j=0;j<2;j++){at(0,-18-j*40,1,j?.12:-.13);block(j?milk:mint,-51,-20,102,40,16);pop()}break
 case 23:
  block(blue,-46,-71,92,68,8);path(ink,'-43 -57L-55 -88M43 -57L56 -88',6)
  block(gold,-23,-84,46,12);block(milk,-23,-59,46,45);heart(0,-36,.9);break
 default:box('+',sea)
 }
 pop()
}

const rose='#ff9e7b',fur='#b15a32',gray='#53758a'
function cap(w,x,y,r){
 at(x,y,1,r)
 let f=w?red:gold
 oval(ink,0,-15,43,19);oval(f,0,-17,40,15)
 path(w?rose:sun,'-33 -19Q-19 -31 -4 -28Q-22 -23 -22 -16Z')
 block(w?wine:wood,-35,-11,72,12,5,2)
 oval(ink,4,-33,8,5);oval(f,4,-35,6,4)
 oval(ink,29,-1,29,6,.05);oval(f,29,-3,26,4,.05)
 block(milk,-14,-23,28,19,6,2);heart(0,-14,.54);pop()
}
function eye(x,y,t){
 if(t%4.2>4.05){path(ink,(x-6)+' '+y+'q6 -6 12 0',4);return}
 oval(ink,x,y,7.4,10.3);oval(white,x+2,y-4,2.6)
}
// Heights are measured from the soles. A carrying paw can follow either end of Gladys.
function mover(w,x,y,z,dir,t,stride=0,hat=0,reach=null,lean=0){
 at(x,y,z*dir,0,z)
 oval('#602f344c',1,1,w?73:62,10)
 for(let j of [-1,1]){
  let u=j*23+stride*18*j,v=-10-abs(stride)*max(0,j*stride)*11
  block(ink,u-14,-36,28,28)
  oval(ink,u+3,v,w?27:22,11);oval(w?gray:fur,u+3,v-3,w?22:18,7)
  for(let k=0;k<3;k++)line(w?sky:oak,u+4+k*4,v-4,u+7+k*4,v,1.7)
 }
 at(0,-3*abs(stride),1,lean)
 let f=w?gray:fur
 oval(ink,0,-66,w?69:57,65);oval(f,0,-67,w?65:53,60)
 if(w){
  oval(milk,0,-68,63,53)
  at();c.beginPath();c.ellipse(0,-68,63,53,0,0,PI*2);c.clip()
  for(let j=0;j<5;j++)path(sea,'-70 '+(-42-j*16)+'q72 21 140 0',8)
  pop()
  rim(blue,'-60 -41Q-4 -24 59 -41L51 -22Q-10 -1 -51 -21Z')
 }else{
  path(milk,'-45 -92L44 -95L45 -45H-45Z')
  rim(blue,'-46 -80L-40 -105H-29L-23 -77H27L32 -106H43L47 -69Q60 -13 0 -15Q-53 -15 -46 -80Z',2.7)
  for(let i of [-31,32]){oval(ink,i,-71,7);oval(gold,i,-72,5)}
  path(sky,'-14 -57H21V-39L4 -32L-14 -39Z',2.5)
  heart(4,-46,.55,gold)
 }
 rim(red,'-47 -114Q0 -84 48 -114L27 -85L-4 -80L-39 -91Z')
 rim(red,'-33 -92Q-26 -75 -48 -64L-50 -83L-68 -81L-46 -99Z',2)
 at(2,-137,1,.03*sin(t*3)-.4*lean)
 if(!w)for(let j of [-1,1]){
  oval(ink,j*43,-30,23);oval(fur,j*43,-30,19);oval(plum,j*43,-30,12)
 }
 oval(ink,0,0,w?69:61,54);oval(f,0,-1,w?65:57,50)
 oval(w?'#7299a6':'#d67b41',3,-9,w?58:52,38)
 for(let j of [-1,1]){
  let u=7+j*24
  oval(rose,6+j*42,12,11,6)
  path(ink,(u-9)+' '+(-22+j*3)+'q9 -7 18 0',4.4)
  eye(u,-7,t+.71*w)
 }
 if(w){
  for(let j of [-1,1]){
   at(11+j*24,19,1,-j*.08)
   rim(white,'-10 0H9Q13 31 2 54Q-10 43 -10 0Z')
   path('#ffdd93','-7 10H-2L2 48Q-8 37 -7 10');pop()
  }
  for(let j of [-1,1]){
   at(9,15,j,0,1)
   rim('#ffcf79','-4 0Q7 -16 31 -6Q46 -2 55 25Q39 19 32 24Q12 30 -4 9Z')
   for(let k=0;k<4;k++)path(wood,(7+k*7)+' 2q7 5 9 13',2)
   pop()
  }
 }else{
  oval(ink,9,18,35,24);oval('#ffcd86',9,17,32,22)
  path(plum,'10 9V20Q4 29 -6 21M10 20Q19 29 25 19',3)
  for(let j of [-1,1])for(let i=0;i<3;i++)oval(wood,10+j*(19+i*4),11+5*(i%2),1.6)
 }
 oval(ink,10,6,w?16:15,10);oval('#6e5050',6,2,6,2.6)
 for(let j of [-1,1])if(w)for(let i=0;i<3;i++)line(milk,9+30*j,11+5*i,8+66*j,9+i*10,1.9)
 cap(w,-4-43*hat,-39-54*hat,-.11-hat*.52)
 pop()
 for(let j of [-1,1]){
  let u=j*50-j*stride*14,v=-51
  if(j===-1&&hat){u-=21*hat;v-=158*hat}
  if(j===1&&reach){u=reach[0];v=reach[1]}
  let s=j*43+' -81Q'+j*70+' '+min(-43,v+23)+' '+u+' '+v
  path(ink,s,31);path(f,s,24)
  oval(ink,u,v,17,w?22:17,.2);oval(f,u,v,14,w?19:14,.2)
  for(let i=-1;i<=1;i++)line(w?sky:oak,u+4*i,v-1,u+4*i+1,v+5,2)
 }
 pop();pop()
}
function wheel(x,r){
 at(x,-30,1,r)
 oval(ink,0,0,33);oval('#435065',0,0,26);oval(milk,0,0,21);oval(red,0,0,16)
 for(let j=0;j<6;j++){c.rotate(PI/3);oval(ink,0,11,2.1)}
 oval(gold,0,0,6);pop()
}
function truck(x,y,z,t,shut=0,cargo=[],ride=false){
 at(x,y,z)
 oval('#602b364f',0,-3,182,15)
 let bounce=ride?sin(17*t)*1.7:0
 at(0,bounce)
 block(pine,-165,-56,330,27,6)
 rim(sea,'31 -154H110Q123 -154 132 -134L150 -87Q179 -80 178 -45V-34H31Z',4)
 block(mint,43,-158,81,9,4,3)
 rim(sky,'59 -139H111Q118 -139 121 -127L135 -91H59Z',2.5)
 path(milk,'72 -136H85L67 -95H61ZM91 -136H98L80 -95H73Z')
 if(ride){
  oval(fur,99,-110,19,18);oval(ink,111,-107,3);oval(gold,99,-126,22,6)
  oval(gray,76,-106,14,15);oval(ink,83,-106,2.5);oval(red,75,-119,15,5)
  line(ink,80,-90,124,-90,5)
 }
 rect(mint,44,-83,122,8,4);rect(milk,58,-72,15,5,2)
 block(gold,162,-73,14,21,4,2);block(milk,156,-43,30,11)
 for(let j=0;j<3;j++)line(pine,135,-66+j*6,153,-66+j*6,3)
 block(wood,-169,-182,216,137,6,4)
 block(gold,-169,-185,216,11,3);block(gold,-170,-58,220,13,3)
 rect(plum,-161,-173,200,113)
 for(let i=0;i<8;i++)rect('#4f2531',-160+i*25,-171,3,112)
 at();c.beginPath();c.rect(-160,-171,198,113);c.clip()
 let cols=cargo.length>18?7:cargo.length>9?5:3,rows=ceil(cargo.length/cols)
 cargo.forEach((i,j)=>item(i,-160+198/cols*(j%cols+.5),-59-floor(j/cols)*109/rows,min(1.42/cols,.94/rows)))
 if(shut){
  let b=-173+115*shut
  rect(sea,-162,-175,202,b+175)
  for(let i=b-10;i>-175;i-=16)line(pine,-162,i,39,i,2)
  rect(mint,-161,b-10,201,8)
  at(-61,b-56);oval(milk,0,0,64,39);oval(red,0,0,59,34)
  text('22',0,0,47,100,milk,true);pop()
 }
 pop()
 for(let j of [-157,34]){
  rect(oak,j-6,-173,12,114)
  for(let k=0;k<4;k++)oval(sun,j,-163+31*k,3)
 }
 block(red,-172,-43,16,11);block(ink,-179,-31,26,8)
 at(-55,-188)
 block(red,-81,-28,140,25,12);oval(ink,-76,-16,14);oval(rose,-76,-16,11)
 path(wine,'-76 -15c-4 -8 11 -4 5 3q-7 7 -12 -3',3)
 block(oak,-32,-61,58,30,4);rect(sun,-10,-61,11,30)
 string('-64 2L-20 -65H13L48 2M-46 2L-8 -65M1 -65L25 2')
 knot(-5,-63,.65);pop()
 pop()
 for(let i of [-114,105]){
  path(ink,(i-37)+' -38a38 38 0 0 1 74 0',12)
  path(red,(i-37)+' -38a38 38 0 0 1 74 0',7)
  wheel(i,ride?11*t:0)
 }
 pop()
}
function street(){
 rect(grad(0,260,'#60cce0','#f4e9ac'),0,0,640,400)
 oval(sun,537,67,56);oval('#fff4a4',537,67,47)
 for(let j=0;j<5;j++){
  let x=277+j*83,y=140+24*sin(7*j)
  rect([rose,'#f5c775',milk,'#7bbfb2',oak][j],x,y,84,140)
  path(wine,x+' '+y+'l42 -36 42 36')
  for(let i=0;i<3;i++)rect(blue,x+12+i*24,y+19,12,26)
 }
 for(let j of [352,593]){
  oval(white,j,51,52,6);oval(white,j+15,45,22,10);oval(white,j-8,41,13,12)
 }
 path(ink,'203 -6Q443 102 672 -5',3)
 for(let j=0;j<6;j++){
  at(320+27*j,32+10*sin(j*.54),1,.22-.08*j)
  path([red,milk,sea,gold][j%4],'-10 -3H10L0 19Z');pop()
 }
 rect('#f39566',0,-10,282,281)
 for(let j=0;j<75;j++)rect(j%2?'#dd7149':'#ffb880',j*37%271-9,j*73%260,18,5,2)
 rect(wood,0,220,282,50);rect('#ffd17a',0,211,282,11)
 rect(milk,69,29,170,226);rect(pine,80,45,148,210)
 rect('#203848',89,61,130,194)
 rect(tealWall,100,69,119,186)
 for(let x of [110,164]){rect(pine,x,127,44,100,3);rect(sea,x+4,132,37,90)}
 rect(milk,110,78,99,37,18);rect(blue,116,83,87,27,12)
 for(let x of [-1,0,1])line(milk,159,111,159+x*34,81,4)
 oval(gold,117,163,7)
 rect(wood,54,19,197,15);rect(milk,52,15,201,12)
 for(let j=0;j<9;j++){
  let x=62+j*21,f=j%2?milk:red
  rect(f,x,26,21,26);oval(f,x+10.5,51,10.5,10)
 }
 rect(milk,-9,37,57,96);rect(blue,-10,44,50,82)
 rect(milk,10,38,6,90);rect(milk,0,78,48,6);rect(wood,-6,128,66,12)
 for(let j=0;j<13;j++)flower(j*17%47,114-j*9%29,.62,j%3?gold:red)
 rect('#ffdaa1',0,256,640,144)
 for(let j=0;j<3;j++){
  let y=256+j*54
  line('#d59365',0,y,640,y)
  for(let i=-1;i<6;i++)line('#d59365',i*134+j%2*65,y,i*134+j%2*65-39,y+54)
 }
 rect('#99543e',0,382,640,18);rect('#fff0bd',0,381,640,5)
 for(let i=0;i<83;i++)rect('#9c382335',i*113%643,265+i*31%112,3+i%6,1.7)
 for(let j=0;j<2;j++){rect(wood,66-10*j,246+j*11,180+20*j,16);rect(milk,66-10*j,246+j*11,180+20*j,6)}
}
const tealWall='#117772'

function tag(s,x,y,z=1,r=0){
 at(x,y,z,r)
 rim(milk,'-88 0L-64 -24H91V24H-64Z',2)
 oval(wood,-65,0,7);oval(gold,-65,0,4)
 text(s,13,0,24,140);pop()
}
function key(s,t){
 rect(grad(0,400,pine,sea),0,0,640,400)
 for(let i=0;i<49;i++){
  let x=i*83%640,y=i*71%398
  if(abs(x-330)>226||y<48)flower(x,y,.42+i%4*.16,i%2?mint:sun)
 }
 at(320,-18,1,.21*sin(4*t)*exp(-t*.8))
 string('0 1L-8 93Q8 111 10 91L0 1')
 at(0,124,1,.37)
 oval(plum,0,0,46);oval(gold,0,-2,42);oval(sun,0,-4,35);oval(wood,0,0,29);oval(pine,0,0,25)
 block(gold,-11,36,22,151,9);rect(sun,-7,41,6,138,3)
 rect(wood,5,136,46,13);rect(gold,7,133,42,12);rect(gold,8,158,43,16)
 rect(gold,36,145,14,20);rect(sun,10,160,34,4)
 for(let y of [59,68,112])block(oak,-17,y,34,6,2,1)
 pop()
 string('26 141Q103 150 33 219')
 tag(s,133,236,1.54,.16)
 if(!s)heart(153,238,1.15)
 knot(32,142,.87)
 heart(0,355,1.45,milk);pop()
}
function pair(x,y,z,t,tilt=0,turn=0,walk=0){
 at(x,y,z)
 let w=162-67*turn,b=4*abs(walk),h=-27-b
 mover(0,-w,0,.79,1,t,walk,0,[70,(h-51-110*tilt)/.79],.06)
 mover(1,w,0,.79,-1,t,-walk,0,[70,(h-51+110*tilt)/.79],.06)
 sofa(0,h,1,tilt,turn)
 for(let i of [-1,1]){
  let u=i*(w-49),v=h-40+110*i*tilt
  oval(ink,u,v,15,12);oval(i<0?fur:gray,u,v,12,10)
  for(let j of [-1,0,1])line(i<0?oak:sky,u+4*j,v-5,u+4*j,v,1.5)
 }
 pop()
}
function bubble(s,x,y,side){
 at(x,y)
 rim(white,'-17 9L'+(side*28)+' 57L18 23')
 block(white,-91,-33,182,66,31);text(s,0,-2,36,163,wine,true);pop()
}
function poster(ctx){
 paint(ctx,640,336,()=>{
  street();truck(538,255,.68,0,1)
  at(300,64,1,-.04)
  string('-131 -33L-76 -88M126 -34L69 -83')
  block(red,-201,-46,402,92,14,5);rect(sun,-192,-38,384,76,10);rect(red,-188,-34,376,68,8)
  text(L('help me move?'),0,-3,55,357,milk,true);pop()
  pair(318,309,1.22,1,.11,.05)
 })
}
function shutter(t){
 return K(.77*E(t/.42)-.39*E((t-.42)/.23)+.62*E((t-.8)/.34))
}
function lastDoor(t,cargo){
 let a=shutter(t)
 truck(401,309,1.15,t,a,cargo)
 mover(1,91,327,1.03,1,t)
 mover(0,237,346,1.03,1,t,0,0,[74,-196+116*a],.06)
 if(t>1.1&&t<1.5)for(let i=-1;i<=1;i++)line(milk,352,220+18*i,397,221+35*i,6)
}
const seconds=16
function reel(ctx,t,v){
 let [when,from,to,food]=v[2]
 paint(ctx,640,800,()=>{
  rect(pine,0,0,640,800)
  for(let i=0;i<26;i++){
   rect(sea,i*28,0,12,145);rect(sea,i*28,554,12,246)
  }
  rect(ink,0,0,640,135);rect(gold,0,129,640,7)
  text(L('can you help me move?'),320,67,52,596,milk,true)
  at(0,136);c.beginPath();c.rect(0,0,640,400);c.clip()
  street()
  let r=E((t-.6)/2.8),a=E((t-3.48)/2),b=E((t-7.65)/1.52)
  if(t<9.95){
   if(t>.6)truck(-185+635*r,289,.94,t,1,[],t<3.38)
   if(t>=3.43){
    rect(ink,89,64,130,182)
    at();c.beginPath();c.rect(78,0,590,400);c.clip()
    let walk=t<5.5||t>7.8?sin(t*14):0
    let theta=.12*sin(PI*a)+.14*E((t-5.55)/.35)-.29*E((t-6.52)/.39)+.15*b
    pair(-44+360*a+254*E((t-8.52)/1.67),347,1.04,t,theta,.98*sin(PI*b),walk)
    pop()
    if(t>=5.45&&t<6.48)bubble(L('to me!'),149,87,-1)
    if(t>=6.48&&t<7.65)bubble(L('to me!'),468,87,1)
   }
  }else if(t<12.82)lastDoor(t-10.37,v[3].map((_,i)=>artId(v,i)).filter(i=>i!==8))
  else{
   let x=E((t-12.82)/1.67)
   // Nobody notices the lamp until the truck drives away.
   if(t>14)rect('rgba(15,31,62,'+(.68*E((t-14)/.54))+')',0,0,640,400)
   oval('#66213056',279,283,66,10)
   lamp(279,284,1.48,t>=14.59)
   if(x<1)truck(401+485*x,309,1.15,t,1,[],true)
  }
  pop()
  rect(gold,0,536,640,7);block(milk,22,564,596,210,17)
  if(t<5||t>=12.82){
   lines(when,320,620,544,81,43,wine)
   lines(from,172,714,252,92,34)
   text('→',320,714,31,36)
   lines(to,468,714,252,92,34)
  }else if(t<9.95){
   text(L('gladys · needs two'),320,625,40,536,wine,true)
   lines(L('twenty-two years. still at the same corner.'),320,709,531,87,33)
  }else{
   text(L('afterward'),320,611,34,526,wine,true)
   lines(food,320,694,528,118,42)
  }
 })
}
function stillLife(t){
 street()
 truck(488,264,.78,t,1)
 item(9,395,345,.91);item(8,395,262,.8)
 plantAt(577,356,.9)
 pair(178,314,.79,t,-.075)
 item(1,481,370,.75,-.05);item(2,543,370,.56,.08)
 item(6,69,374,.55);item(7,152,377,.66)
}
function plantAt(x,y,z){at(x,y,z);plant();pop()}
function streetMove(t,m){
 street()
 if(m.act==='close'){lastDoor(t,m.all);return}
 let enter=m.act==='arrive',a=enter?E(t/2.9):1,b=enter?E((t-2.8)/1.28):1
 let f=m.act==='load'?E(t/.86):1,fly=m.fly
 let cargo=m.loaded.filter(i=>i!==fly||f===1)
 truck(-165+654*a,259,.8,t,m.full&&f===1?1:0,cargo,enter&&b<.15)
 if(b>0){
  let r=sin(t*15)*sin(PI*b)
  mover(0,563-486*b,251+32*b,.54+.34*b,1,t,r)
  mover(1,575-315*b,255+26*b,.58+.34*b,-1,t,-r,m.act==='hat'?E(t/.55):0)
 }
 if(!m.full||f<1){
  let stacked=m.all.includes(9)&&m.all.includes(8)&&!cargo.includes(9)
  let order=stacked?m.all.filter(i=>i!==8):m.all
  let n=order.length,cols=n<9?n:ceil(n/2),dx=614/max(1,cols),z=min(n>8?.42:.86,dx/119)
  for(let i of m.all){
   let j=order.indexOf(stacked&&i===8?9:i)
   if(cargo.includes(i))continue
   let u=13+dx*(j%cols+.5),v=377-(n>8&&j<cols?56:0)
   if(stacked&&i===8)v-=91*z
   let k=i===fly?f:0
   item(i,u+(439-u)*k,v+(191-v)*k-113*sin(PI*k),z*(1-.52*k),sin(k*PI*5)*.24)
  }
 }
 if(m.name)tag(m.name,458,88-23*sin(f*PI),1.12,-.08)
}


function add(p,t,s='',cl=''){
 let a=el(t);a.textContent=s;a.className=cl;p.append(a);return a
}
const div=(p,cl='')=>add(p,'div','',cl),row=p=>div(p,'row'),small=(p,s)=>add(p,'p',s,'small'),
 note=s=>set('#notice',s),show=(s,b)=>$(s).hidden=!b
function btn(p,s,fn,cl=''){
 let a=add(p,'button',s,cl);a.type='button';a.onclick=fn;return a
}
function field(p,label,id,s='',area=false){
 let e=add(add(p,'label',label),area?'textarea':'input')
 e.id=id;e.autocomplete='off';e.dir=area?'ltr':'auto';e.value=s
 if(area)e.rows=4
 return e
}
function alertAt(e,s){
 let msg=D.open?$('#oops'):$('#error')
 ;(e.closest('label')||e).after(msg);msg.textContent=s
 e.setAttribute('aria-invalid','true');e.setAttribute('aria-describedby',msg.id)
 e.focus();e.scrollIntoView({block:'center'})
 e.addEventListener('input',()=>{e.removeAttribute('aria-invalid');e.removeAttribute('aria-describedby');msg.textContent=''},{once:true})
 return null
}
function check(e,n){
 let s=clean(e.value)
 let personal=privateText(s,e.id==='from'||e.id==='to')
 if(personal||!good(s,n))return alertAt(e,L(personal?'leave out private details. a rough description is enough.':'escribe de 1 a {n} letras aquí.',{n}))
 return s
}
function panel(title,build){
 inside.replaceChildren();set('#title',title)
 let issue=add(inside,'p');issue.id='oops';issue.setAttribute('role','alert')
 build();D.style.removeProperty('--vh');D.style.removeProperty('--vt')
 D.showModal();D.scrollTop=0
}
G.fit(D);$('#close').onclick=()=>D.close()
if(window.ResizeObserver)new ResizeObserver(()=>{
 if(D.open)D.dispatchEvent(new Event('focusin'))
}).observe(D)
function big(s){
 G.bigger(s);$('#bigger').setAttribute('aria-label',L('in large letters'));set('#bigger button',L('close'))
}
function clear(){
 I.replaceChildren();B.value='';B.hidden=true;set('#error','')
 for(let b of W.querySelectorAll('[aria-describedby="error"]')){
  b.removeAttribute('aria-invalid');b.removeAttribute('aria-describedby')
 }
 file=prepared=movieDraft=null;F.textContent=L('as a video')
}
function screen(page,title,caption='',top=true){
 if(D.open)D.close()
 clear();note('');W.after($('#notice'),$('#error'))
 for(let p of [W,A,$('#details'),P])p.replaceChildren()
 mode=page;H.disabled=false;T.textContent=title;set('#caption',caption);set('#privacy','')
 show('#new',page!=='home');show('#actions',false);show('#film',false)
 H.textContent=L('send it');H.onclick=null
 if(top){window.scrollTo(0,0);T.focus({preventScroll:true})}
}
function send(v){
 if(!valid(v))return note(L('too much for one link. try shorter words.'))
 G.send(url(v),{info:I,box:B})
}
function shareRow(fn,caption,video=false){
 show('#actions',true);show('#film',video);H.textContent=caption
 H.onclick=()=>{clear();fn()}
}
function details(){
 let [when,from,to,food]=m[2],p=div($('#details'),'card')
 add(p,'strong',iso(when))
 add(p,'p',iso(from)+' → '+iso(to))
 add(p,'p',L('afterward')+' · '+iso(food))
 btn(p,L('in large letters'),()=>big([L('can you help me move?'),when,iso(from)+' → '+iso(to),food].join('\n\n')),'plain')
}
function pressed(e,b){e.setAttribute('aria-pressed',String(b))}
function thumb(p,i,name,sub,fn){
 let b=btn(p,'',fn),a=add(b,'canvas')
 a.width=246;a.height=186;a.setAttribute('aria-hidden','true')
 let old=c;c=a.getContext('2d');c.lineCap=c.lineJoin='round'
 at(123,177,1.5);item(i,0,0);pop();c=old
 add(b,'span',name).dir='auto';if(sub)add(b,'small',sub)
 return b
}
function home(top=true){
 sample=false;m=example
 screen('home',L('can you help me move?'),L(story),top)
 btn(W,L('plan my move'),()=>maker(),'go')
 btn(W,L('try saturday’s move'),()=>guest(example,example[3].map(()=>0),true),'sun')
 let last=stored('move.last')
 if(baseOK(last))btn(W,L('my last list'),()=>visit([1,'d',last]),'plain')
 small(W,L(fiction))
 btn(A,L('open a reply'),()=>paste(false),'plain')
 animate({act:'home'})
}
function maker(){
 sample=false
 screen('make',L('can you help me move?'),L(story))
 set('#privacy',L(fiction))
 small(W,L(privacy))
 let when=field(W,L('when · 30 letters'),'when'),places=div(W,'pair places'),
 from=field(places,L('roughly from · 24'),'from'),to=field(places,L('roughly to · 24'),'to'),
 food=field(W,L('what’s in it for everyone? · 40'),'food')
 ;[when,from,to,food].forEach((e,i)=>{e.placeholder=example[2][i];e.oninput=clear})
 let offers=row(W)
 for(let s of presets)btn(offers,s,()=>{food.value=s;clear()},'plain')
 add(W,'h2',L('what’s coming?'))
 small(W,L('tap to pack. tap again to leave it.'))
 let picked=new Set(),basket=div(W,'grid'),more=add(W,'details')
 add(more,'summary',L('the rest of the house'))
 let rest=div(more,'grid')
 things.forEach((s,i)=>{
  let b=thumb(i<8?basket:rest,i,s,notes[i],()=>{
   picked.has(i)?picked.delete(i):picked.add(i)
   pressed(b,picked.has(i));clear();preview()
  })
  if(need(i)===2)add(b,'small',L('needs two'),'mark')
  pressed(b,false)
 })
 let own=add(W,'details')
 add(own,'summary',L('up to four of my own · 28 letters each'))
 let extra=seq(4).map(i=>{
  let r=div(own,'pair'),e=field(r,L('objeto {n}',{n:i+1}),'own'+i)
  let b=btn(r,L('needs two'),()=>{pressed(b,!isTwo(b));clear()})
  pressed(b,false);e.oninput=()=>{clear();preview()}
  return [e,b]
 })
 function isTwo(b){return b.getAttribute('aria-pressed')==='true'}
 function preview(){
  let a=[...picked]
  extra.forEach(([e],i)=>{if(clean(e.value))a.push(24+i)})
  note(L('en la lista · {n}',{n:a.length}))
  animate({act:'pack',all:a,loaded:[]})
 }
 function build(){
  let data=[]
  for(let [i,e] of [when,from,to,food].entries()){
   let s=check(e,sizes[i]);if(!s)return
   data.push(s)
  }
  let a=[...picked]
  for(let [e,b] of extra)if(clean(e.value)){
   own.open=true
   let s=check(e,28);if(!s)return
   if(a.some(x=>keyName(title(x))===keyName(s)))return alertAt(e,L('give this one a different label.'))
   a.push([s,isTwo(b)?2:1])
  }
  if(!a.length)return alertAt(basket.firstChild,L('choose something to carry.'))
  let v=[1,uid(),data,a]
  if(!baseOK(v))return alertAt(food,L('too much for one link. try shorter words.'))
  return v
 }
 draft=build
 shareRow(()=>{
  let v=build();if(!v)return
  store('move.home.'+v[1],v);store('move.last',v)
  visit([1,'d',v]);send(invitation())
 },L('send it'),true)
 small(A,L('the link takes replies. the video is for the chat.'))
 animate({act:'home'})
}
function guest(base,filled,demo=false){
 m=base;sample=demo
 screen('guest',L('can you help me move?'),L('gladys is the sofa. she travels with a cushion.'))
 details()
 if(demo){add(W,'p',L('a practice run. nothing gets sent.'),'mark');btn(W,L('plan my move'),maker,'plain')}
 let name=field(W,L('your name · 18 letters'),'name')
 let loads=new Set(),help=new Set(),no=false,list=m[3],all=list.map((_,i)=>artId(m,i))
 let mini=div(W,'mini'),copy=add(mini,'canvas')
 copy.id='view';copy.width=640;copy.height=400;copy.setAttribute('aria-hidden','true')
 let links=div(mini)
 function go(e){e.focus({preventScroll:true});e.scrollIntoView({block:'center'})}
 btn(links,L('other ways to help'),()=>go(roles[0]),'plain')
 btn(links,L(demo?'see my reply':'send reply'),()=>H.click(),'plain')
 add(W,'h2',L('i’ll take…'))
 small(W,L('you can help without lifting. this list shows what was covered when the link was sent.'))
 let shelf=div(W,'grid'),tags=[]
 let buttons=list.map((i,j)=>{
  let b=thumb(shelf,all[j],title(i),Array.isArray(i)?'':notes[i],()=>{
   no=false
   let on=!loads.has(j);if(on)loads.add(j);else loads.delete(j)
   update(on?j:-1)
   if(on){
    ping()
    if(!calm.matches)b.firstChild.animate?.([{transform:'rotate(-9deg)'},{transform:'rotate(8deg)'},{transform:'none'}],360)
   }
  })
  tags.push(add(b,'small','','slot'));return b
 })
 add(W,'h2',L('i can also…'))
 let options=div(W,'grid roles')
 let roles=jobs.map((s,j)=>btn(options,s,()=>{
  no=false;help.has(j)?help.delete(j):help.add(j);update()
 }))
 let decline=btn(W,L(regret),()=>{
  no=!no;if(no){loads.clear();help.clear()}
  update();if(no)animate({act:'hat',all,loaded:filled.flatMap((n,i)=>n===need(list[i])?[all[i]]:[])})
 },'wide')
 mini.before(decline)
 function update(j=-1,start=false){
  clear();pressed(decline,no)
  roles.forEach((b,i)=>pressed(b,help.has(i)))
  let person=clean(name.value),validName=good(person,18),loaded=[]
  buttons.forEach((b,i)=>{
   let on=loads.has(i),n=need(list[i])-filled[i]
   pressed(b,on);b.disabled=!n
   let tag=tags[i]
   tag.className=on?'slot tag':'slot'
   tag.textContent=!n?L('covered'):on?(validName?iso(person):L('me'))+(n===2?' · '+L('one more'):''):n===2?L('needs two'):need(list[i])===2?L('one more'):''
   if(!n||on&&n===1)loaded.push(all[i])
  })
  note(no?L('of course. we’ll save you a chair.'):loads.size||help.size?L('tu ayuda · {n}',{n:loads.size+help.size}):'')
  let lift=j>=0&&loaded.includes(all[j])
  animate({act:start?'arrive':lift?'load':'pack',all,loaded,fly:lift?all[j]:undefined,name:lift&&validName?person:''})
 }
 name.oninput=e=>{if(!e.isComposing)update()};name.oncompositionend=()=>update()
 shareRow(()=>{
  let s=check(name,18);if(!s)return
  if(!no&&!loads.size&&!help.size)return alertAt(decline,L('choose how to help or say you can’t. either is fine.'))
  let v=[1,'r',m,s,combine([],loads),combine([],help)]
  if(!demo){
   let k='move.reply.'+m[1]+'.'+keyName(s),t=stored(k)
   let next=ticket(t)&&t[1]<1e12?[t[0],t[1]+1]:[uid(),1]
   v.push(next)
   if(valid(v))store(k,next)
  }
  if(!valid(v))return alertAt(name,L('too much for one link. try shorter words.'))
  if(demo){members=[];board(v);return}
  send(v)
 },demo?L('see my reply'):L('send reply'))
 if(!demo){
  let tip=small(W,L('reply privately to the person moving. anyone with the link can read it.'))
  name.closest('label').before(tip)
 }
 set('#privacy',L(fiction))
 update(-1,true)
}

// One record per move and name. Opening two replies in separate tabs cannot
// overwrite two different people. Never write an offer until it is accepted.
function stored(k){
 try{
  if(!memory.has(k))return JSON.parse(localStorage.getItem(k))
 }catch{local=false}
 return memory.get(k)
}
function store(k,v){
 try{localStorage.setItem(k,str(v));memory.delete(k)}
 catch{local=false;memory.set(k,v)}
}
function group(){return 'move.1.'+m[1]+'.'}
function readList(){
 if(sample)return members
 let a=[],prefix=group(),keys=new Set(memory.keys())
 try{for(let k of Object.keys(localStorage))if(k.startsWith(prefix))keys.add(k)}catch{local=false}
 for(let k of keys){
  if(!k.startsWith(prefix))continue
  let v=stored(k)
  if(valid(v)&&v[1]==='r'&&str(v[2])===str(m)&&k===prefix+keyName(v[3]))a.push(v)
 }
 return a.sort((a,b)=>a[3].localeCompare(b[3]))
}
const coming=v=>v[4].length+v[5].length>0,
 onDay=v=>v[4].length>0||v[5].some(j=>j!==9),
 summary=v=>coming(v)?[...v[4].map(i=>title(m[3][i])),...v[5].map(j=>jobs[j])].map(iso).join(' · '):L(regret),
 holders=i=>members.filter(v=>v[4].includes(i)).map(v=>v[3]),
 counts=()=>m[3].map((x,i)=>min(need(x),holders(i).length)),
 invitation=()=>[1,'i',m,counts()],
 same=(a,b)=>keyName(a[3])===keyName(b[3]),
 combine=(a,b)=>[...new Set([...a,...b])].sort((x,y)=>x-y)
function save(v,replace=false){
 let nowList=readList(),old=nowList.find(p=>same(p,v)),prior=members.find(p=>same(p,v))
 if(str(prior)!==str(old)){board(v);note(L('the list changed. check this reply again.'));return}
 if(old&&!replace&&coming(old)&&coming(v))v=[1,'r',m,old[3],combine(old[4],v[4]),combine(old[5],v[5]),...v.slice(6)]
 if(!valid(v))return note(L('too much for one link. try shorter words.'))
 if(sample)members=[...members.filter(p=>!same(p,v)),v]
 else{
  store(group()+keyName(v[3]),v)
  try{history.replaceState(null,'',deskURL(m));here=location.href}catch{}
 }
 board(null,v)
 note(L(coming(v)?'en la lista · {name}':'le guardamos una silla a {name}.',{name:iso(v[3])}))
}
function deskURL(base){return location.origin+'/es/helpmemove/#'+G.write([1,'d',base])}
function paste(specific){
 panel(L('open a reply'),()=>{
  let input=field(inside,L('paste a reply link'),'paste','',true)
  btn(inside,L('read reply'),()=>{
   let v
   try{
    let s=input.value.trim()
    if(s.length>4600)throw 0
    let u=new URL(s)
    if(u.origin!==location.origin||!/^\/(?:es\/)?helpmemove\/you\/?$/.test(u.pathname)||!u.hash||u.hash.length>4097)throw 0
    let prior=location.href,state=history.state
    try{
     history.replaceState(state,'',location.pathname+location.search+u.hash)
     if(location.hash!==u.hash)throw 0
     v=G.read()
    }finally{history.replaceState(state,'',prior)}
    if(!valid(v)||v[1]!=='r')throw 0
   }catch{return alertAt(input,L('paste the whole reply link here.'))}
   if(specific&&str(m)!==str(v[2]))return alertAt(input,L('this reply belongs to another move.'))
   D.close();visit(v)
  },'go')
 })
}
function remaining(){
 return m[3].flatMap((item,i)=>{
  let left=need(item)-holders(i).length
  return left>0?[iso(title(item))+' · '+L(left===2?'needs two':need(item)===2?'one more':'needs one')]:[]
 })
}
function door(p){
 let stamp=add(p,'canvas')
 stamp.width=920;stamp.height=466;stamp.setAttribute('aria-hidden','true')
 let old=c;c=stamp.getContext('2d');c.lineCap=c.lineJoin='round'
 pair(460,422,2,1,.08)
 c=old
 add(p,'h1',L('moving day'))
 let [when,from,to,food]=m[2]
 add(p,'p',[iso(when),iso(from)+' → '+iso(to),L('afterward')+' · '+iso(food)].join('\n'))
 let crew=div(p,'crew')
 for(let v of members.filter(onDay)){
  let e=div(crew,'entry');add(e,'strong',iso(v[3]))
  for(let i of v[4]){
   let item=m[3][i],names=holders(i),line=iso(title(item))
   if(need(item)===2&&names.length===2){
    line+=' · '+L('con {name}',{name:iso(names.find(n=>n!==v[3]))})
   }else if(names.length<need(item))line+=' · '+L('one more')
   if(names.length<need(item))add(e,'div',line)
   else if(names.length>need(item))add(e,'div',L('por confirmar · {item}',{item:line})+' · '+names.map(iso).join(' · '))
   else add(e,'p',line)
  }
  for(let j of v[5])if(j!==9)add(e,'p',jobs[j])
 }
 let left=remaining()
 if(left.length){add(p,'h2',L('still on the sidewalk'));add(p,'p',left.join('\n'))}
}
function animateBoard(saved=false,hat=false){
 let all=m[3].map((_,i)=>artId(m,i)),filled=counts(),loaded=all.filter((_,j)=>filled[j]===need(m[3][j]))
 let full=loaded.length===all.length
 let j=saved&&saved[4].find(i=>loaded.includes(all[i]))
 let action=hat?'hat':full?'close':Number.isInteger(j)?'load':'pack'
 animate({act:action,all,loaded,full,fly:action==='load'?all[j]:undefined,name:action==='load'?saved[3]:''},!saved&&!hat)
 if(saved&&full&&!hat)ping()
}
function board(pending=null,saved=false,top=true){
 members=readList();seen=str(members);waiting=pending
 screen('desk',L('the moving list'),L('the bear packed the tape. he needs it to close the box.'),top)
 details()
 if(sample){small(W,L('a practice run. nothing gets sent.'));btn(W,L('plan my move'),maker,'plain')}
 else{
  if([...memory.keys()].some(k=>k.startsWith(group())||k==='move.home.'+m[1]||k==='move.last'))local=false
  small(W,L(local?'this list stays in this browser. open each reply here and add it.':'this browser can’t save the list. keep this tab open and paste replies here.'))
 }
 if(pending){
  let v=pending,p=div(W,'card'),t=v[6]
  let match=t&&members.find(a=>a[6]?.[0]===t[0])
  let old=match||members.find(a=>same(a,v))
  if(match){v=v.slice();v[3]=match[3]}
  add(p,'strong',iso(v[3]));add(p,'p',summary(v))
  let included=match&&t[1]===match[6][1]&&coming(old)===coming(v)&&
   [4,5].every(k=>v[k].every(i=>old[k].includes(i)))
  if(match&&t[1]<match[6][1])small(p,L('a newer reply is already here.'))
  else if(str(old)===str(v)||included)small(p,L('already on the list.'))
  else{
   if(old){
    small(p,L('mismo nombre. ya figura · {offer}',{offer:summary(old)}))
    if(!match||match[6][1]===t[1])small(p,L('check who sent this and which reply they meant to keep.'))
    btn(p,L('replace that reply'),()=>save(v,true))
    if(coming(v)&&coming(old))btn(p,L('combine offers'),()=>save(v))
   }else btn(p,L('add reply'),()=>save(v),'go')
  }
  if(old&&!match){
    btn(p,L('different person'),()=>panel(L('different person'),()=>{
     let e=field(inside,L('add an initial · 18 letters'),'rename',v[3])
     btn(inside,L('add reply'),()=>{
      let name=check(e,18);if(!name)return
      D.close()
      let renamed=[...pending];renamed[3]=name
      if(members.some(a=>same(a,renamed)))return board(renamed)
      save(renamed)
     },'go')
    }),'plain')
  }
  btn(p,L('back to list'),()=>sample?board():visit([1,'d',m],true),'plain')
  door(P);return animateBoard(false,!coming(pending))
 }
 if(!sample)btn(W,L('open a reply'),()=>paste(true),'sun')
 let left=remaining()
 let crossed=m[3].some((x,i)=>holders(i).length>need(x))
 if(crossed)add(W,'h2',L('offers crossed. check together who’ll take it.'))
 if(left.length||!crossed)add(W,'h2',L(left.length?'still on the sidewalk':'everything fits. eventually.'))
 if(left.length)add(W,'p',left.join('\n'))
 if(members.some(v=>v[4].length)){
  let d=add(W,'details');d.open=crossed;add(d,'summary',L('names on the tags'))
  for(let [i,item] of m[3].entries()){
   let names=holders(i)
   if(!names.length)continue
   let e=div(d,'entry')
   add(e,'strong',iso(title(item)))
   add(e,'p',names.map(iso).join(' · '))
   if(names.length>need(item))small(e,L('offers crossed. check together who’ll take it.'))
  }
 }
 if(members.length){
  add(W,'h2',L('by person'))
  for(let v of members){
   let e=div(W,'entry')
   add(e,'strong',iso(v[3]),'name');add(e,'p',summary(v))
   btn(e,L('remove reply'),()=>panel(iso(v[3]),()=>{
    add(inside,'p',summary(v))
    btn(inside,L('remove from this list'),()=>{
     if(sample)members=members.filter(p=>p!==v)
     else{
      let key=group()+keyName(v[3])
      if(str(stored(key))!==str(v)){D.close();board();return}
      store(key,null)
     }
     D.close();board()
    },'go')
   }),'plain').setAttribute('aria-label',L('remove reply')+' · '+iso(v[3]))
  }
 }
 door(P)
 let ops=row(W)
 btn(ops,L('print for the door'),()=>window.print())
 btn(ops,L('in large letters'),()=>big([...P.querySelectorAll('h1,h2,p,strong,.entry>div')].map(e=>e.textContent).join('\n')),'plain')
 if(!sample){
  shareRow(()=>{members=readList();send(invitation())},L('send it'),true)
  small(A,L('send the updated invitation. it shows what’s covered, without names.'))
  btn(A,L('afterward · send keys'),thank,'sun wide')
  small(A,L('anyone with a link can read it.'))
 }
 animateBoard(saved,!!pending&&!coming(pending))
}
function thank(){
 members=readList()
 let names=members.filter(onDay).map(v=>v[3]),chosen=new Set(names)
 screen('thanks',L('who came?'),L(welcome))
 small(W,L('tap to change the list. the group link carries just these names.'))
 let grid=div(W,'grid roles'),entry=field(W,L('another name · 18 letters'),'also')
 function paintNames(){
  clear();grid.replaceChildren()
  names.forEach(name=>{
   let cell=div(grid)
   let b=btn(cell,name,()=>{
    chosen.has(name)?chosen.delete(name):chosen.add(name)
    pressed(b,chosen.has(name));clear();update()
   })
   b.dir='auto';pressed(b,chosen.has(name))
   let single=btn(cell,L('just this key'),()=>{
    clear();send([1,'k',[name]])
   },'plain')
   single.setAttribute('aria-label',L('just this key')+' · '+iso(name))
  })
  update()
 }
 function update(){
  note(L('llaves · {n}',{n:chosen.size}))
  animate({act:'key',name:[...chosen][0]||''})
  H.disabled=!chosen.size&&!clean(entry.value)
 }
 function include(){
  let s=check(entry,18);if(!s)return false
  let match=names.find(n=>keyName(n)===keyName(s))
  if(!match)names.push(s)
  chosen.add(match||s);entry.value='';paintNames();return true
 }
 btn(W,L('add name'),include,'plain')
 entry.oninput=()=>{clear();update()}
 shareRow(()=>{
  if(clean(entry.value)&&!include())return
  let v=[1,'k',[...chosen]]
  if(!valid(v))return note(L('send a few keys at a time.'))
  send(v)
 },L('send the keys'))
 btn(A,L('back to list'),()=>{H.disabled=false;board()},'plain')
 paintNames()
}
function keys(names){
 screen('key',L('a key for you'),L(welcome))
 let tag=add(W,'strong','','name')
 let grid=div(W,'grid roles')
 if(names.length>1)small($('#details'),L('tap your name.'))
 function select(i){
  tag.textContent=iso(names[i])
  ;[...grid.children].forEach((b,j)=>pressed(b,i===j))
  animate({act:'key',name:names[i]})
 }
 if(names.length>1)names.forEach((s,i)=>{btn(grid,s,()=>{select(i);ping();C.scrollIntoView({block:'nearest'})}).dir='auto'})
 if(names.length===1)select(0)
 else animate({act:'key',name:''})
 btn(W,L('in large letters'),()=>big(tag.textContent+'\n'+L(welcome)),'plain')
}


// The tuba counts two. The bassoon counts three and occasionally comes in early.
function band(ctx,short=false){
 let rate=48000,n=rate*(short?.52:seconds)
 let b=ctx?ctx.createBuffer(1,n,rate):new AudioBuffer({length:n,numberOfChannels:1,sampleRate:rate}),a=b.getChannelData(0)
 let seed=22
 function noise(){seed=(1664525*seed+1013904223)>>>0;return seed/2147483648-1}
 function note(t,len,p,reed=false,bend=0,level=1){
  let f=440*2**((p-69)/12),phase=0,air=0
  for(let i=0,j=round(t*rate);i<len*rate&&i+j<n;i++){
   let x=i/rate,u=x/len
   air+=.16*(noise()-air)
   phase+=2*PI*f/rate*(1-.06*exp(-x*48)+bend*u*u+.004*sin(32*x))
   let e=K(x/(reed?.022:.047))*K((len-x)/.068)*(1-.25*u)
   let y=sin(phase)+.58*sin(phase*2+.12)+.26*sin(phase*3)+.13*sin(phase*4)
   if(reed)y=.66*sin(phase)+.39*sin(2*phase)+.58*sin(3*phase)+.31*sin(5*phase)+.13*sin(7*phase)
   a[j+i]+=level*e*((reed?.107:.146)*y+.029*air)
  }
 }
 function bump(t,amp,f){
  for(let i=0,j=round(t*rate);i<rate*.38&&i+j<n;i++){
   let x=i/rate
   a[j+i]+=amp*min(1,x*420)*exp(-19*x)*(sin(2*PI*f*x*(1-.55*x))+.57*noise())
  }
 }
 if(short){note(0,.25,45);note(.17,.3,59,true,.065)}
 else{
  for(let [i,p] of [36,43,36,43,38,43,36,35,36,43].entries())note(.17+i*.49,.36,p,false,-.07)
  for(let [i,p] of [60,62,63,67,66,65,62,58,60,55,59,60].entries())note(.68+i*.337,.24,p,true,i===4?-.12:.02)
  bump(3.39,.28,83)
  note(5.4,.25,41);note(5.69,.64,45,false,.135)
  note(6.43,.23,62,true);note(6.72,.76,58,true,-.16)
  for(let i=0;i<5;i++){note(7.95+i*.33,.27,36+i,false,-.06);note(7.97+i*.31,.25,63-i,true,.025)}
  note(9.6,.36,40,false,-.16);bump(10.82,.46,102)
  note(10.85,.32,68,true,.21);note(11.18,.32,33,false,.06)
  bump(11.52,.64,72);bump(11.62,.18,181)
  note(11.94,.55,36);note(11.97,.5,60,true)
  for(let j=0;j<4;j++)note(12.82+j*.31,.23,43-j,false,0,1-j*.18)
  bump(14.59,.15,392);note(14.61,1.17,72,true,0,.63);note(15.03,.72,48,false,0,.65)
 }
 for(let i=0;i<n;i++)a[i]=Math.tanh(a[i])
 return b
}
function hush(retry=false){
 G.close(ac);ac=null;G.loud(false);music=false;pressed(S,false)
 S.textContent=L(retry?'retry sound':'hear the band')
}
function ping(short=true){
 if(!music||job||away)return
 let ctx=ac,fail=()=>{if(ac===ctx)hush(true)}
 try{
  if(!ctx){G.loud(true);ctx=ac=new(window.AudioContext||window.webkitAudioContext)()}
  let start=ctx.currentTime
  let running=ctx.state==='running'
  ctx.onstatechange=()=>{
   if(ctx.state==='running')running=true
   else if(running||ctx.state==='interrupted'||ctx.state==='closed')fail()
  }
  ctx.resume().catch(fail)
  let s=ctx.createBufferSource();s.buffer=band(ctx,short);s.connect(ctx.destination);s.start()
  setTimeout(()=>{if(ctx.state!=='running'||ctx.currentTime<=start)fail()},1000)
 }catch{fail()}
}
S.onclick=()=>{
 if(music){hush();return}
 music=true;pressed(S,true);S.textContent=L('stop sound');ping(false)
}
function draw(){
 if(away||job||!model)return
 paint(C.getContext('2d'),640,400,()=>{
  let t=calm.matches||model.finished?5:clock
  if(model.act==='key')key(model.name,calm.matches?0:t)
  else if(model.act==='home')stillLife(t)
  else streetMove(t,model)
 })
 let mini=$('#view')
 if(mini&&mini.offsetWidth)mini.getContext('2d').drawImage(C,0,0,640,400)
}
function tick(){
 if(away||job||!model)return
 let t=now(),dt=t-last
 if(dt>=.033){last=t;clock+=min(.14,dt);draw()}
 if(!calm.matches&&!model.finished&&clock<({arrive:4.25,hat:.65,close:1.8,load:.92,key:4}[model.act]||0))raf=requestAnimationFrame(tick)
}
function wake(){
 cancelAnimationFrame(raf);last=now();draw()
 if(!away&&!job)raf=requestAnimationFrame(tick)
}
function animate(obj,finished=false){
 model=obj;clock=0;model.finished=finished
 let label=obj.act==='home'?'a bear and a walrus with a small truck and a very large sofa':
  obj.act==='key'?(obj.name?'una llave de papel en un cordel · {name}':'a paper key on a string'):obj.act==='hat'?'the walrus takes off his hat.':
  obj.act==='load'&&obj.name?'ya está en el camión. la etiqueta dice {name}.':
  obj.full?'the bear tries the door twice. it shuts.':'the little truck pulls up. the bear and the walrus get out.'
 C.setAttribute('aria-label',L(label,{name:iso(obj.name||'')}))
 wake()
}
addEventListener('resize',draw)
calm.onchange=()=>{
 if(calm.matches)for(let a of W.getAnimations?.({subtree:true})||[])a.cancel()
 if(model)model.finished=true
 wake()
}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 let a=el('a');a.download=f.name;a.href=URL.createObjectURL(f)
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 I.textContent=L('nothing saved? open this page in your browser.')
}
// Some browsers have the picture encoder for MP4 but no AAC. Keep the duet
// in WebM if possible. Start the audio clock on the recording tap.
const webType='video/webm;codecs=vp8,opus'
function webFilm(v,sound,signal,spec,progress){
 return new Promise((resolve,reject)=>{
  let ctx,stream,rec,frame,timer,parts=[],done=false,complete=false
  function stop(ok){
   if(done)return
   done=true;clearTimeout(timer);cancelAnimationFrame(frame)
   try{if(rec&&rec.state!=='inactive')rec.stop()}catch{}
   stream?.getTracks().forEach(t=>t.stop());G.close(ctx)
   if(ok&&parts.length)resolve(new Blob(parts,{type:'video/webm'}))
   else reject()
  }
  let fail=()=>stop(false)
  signal.addEventListener('abort',fail,{once:true})
  try{
   ctx=new (window.AudioContext||window.webkitAudioContext)()
   let audio=ctx.createMediaStreamDestination(),source=ctx.createBufferSource()
   source.buffer=sound;source.connect(audio)
   let can=el('canvas');can.width=spec.width;can.height=spec.height
   let g=can.getContext('2d')
   reel(g,0,v);stream=can.captureStream(spec.fps)
   stream.addTrack(audio.stream.getAudioTracks()[0])
   rec=new MediaRecorder(stream,{mimeType:webType,videoBitsPerSecond:spec.bitrate})
   rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data)}
   rec.onstop=()=>stop(complete);rec.onerror=fail
   timer=setTimeout(fail,(seconds+5)*1000)
   ctx.resume().then(()=>{
    if(done)return
    rec.start()
    let zero=ctx.currentTime+.05
    source.start(zero)
    function step(){
     if(done)return
     if(ctx.state!=='running')return fail()
     try{
      let t=max(0,ctx.currentTime-zero)
      reel(g,min(t,seconds),v);progress(K(t/seconds))
      if(t>=seconds){complete=true;rec.stop()}
      else frame=requestAnimationFrame(step)
     }catch{fail()}
    }
    step()
   }).catch(fail)
  }catch{fail()}
 })
}

F.onclick=async()=>{
 if(job)return job.abort()
 if(away||!['make','desk'].includes(mode))return
 let v=mode==='make'?draft():m
 if(!v)return
 if(file&&movieDraft===str(v.slice(2)))return share(file)
 let plan=prepared
 clear();hush();cancelAnimationFrame(raf)
 let token=job=new AbortController(),signal=token.signal,spec={width:864,height:1080,fps:30,bitrate:4400000}
 let controls=[...document.querySelectorAll('button:enabled,input:enabled,textarea:enabled')].filter(b=>b!==F)
 function progress(x){if(!signal.aborted)F.textContent=L('parar · {n}%',{n:round(100*x)})}
 function finish(){
  if(job!==token)return
  controls.forEach(b=>b.disabled=false);job=null
  F.textContent=L(file?'send or save':prepared?'tap to record':'as a video')
  wake();sync()
 }
 signal.addEventListener('abort',finish,{once:true})
 controls.forEach(b=>b.disabled=true);progress(0)
 try{
  if(!plan){
   let movie=await import('/weightless/movie.js'),audio=null
   if(signal.aborted)return
   try{audio=band()}catch{}
   let test=await movie.canFilm({...spec,sound:audio||false})
   if(!test.ok&&audio&&window.MediaRecorder?.isTypeSupported?.(webType)&&C.captureStream){
    await document.fonts?.ready
    if(!signal.aborted)prepared={movie,audio,web:true}
    return
   }
   if(!test.ok&&audio){audio=null;test=await movie.canFilm({...spec,sound:false})}
   if(!test.ok)throw 0
   await document.fonts?.ready
   if(signal.aborted)return
   plan={movie,audio}
   if(test.how!=='fast'){prepared=plan;return}
  }
  if(plan.web){
   try{
    let blob=await webFilm(v,plan.audio,signal,spec,progress)
    if(!signal.aborted){
     file=new File([blob],'gladys.webm',{type:'video/webm'});movieDraft=str(v.slice(2))
    }
    return
   }catch{if(signal.aborted)return}
   if(!(await plan.movie.canFilm({...spec,sound:false})).ok)throw 0
   if(signal.aborted)return
   plan.audio=null
  }
  let out=await plan.movie.film({...spec,seconds,signal,sound:plan.audio,onProgress:progress,draw:(g,t)=>reel(g,t,v)})
  if(!signal.aborted){
   file=new File([out.blob],'gladys.mp4',{type:'video/mp4'});movieDraft=str(v.slice(2))
   if(!plan.audio)I.textContent=L('silent video')
  }
 }catch{if(!signal.aborted)I.textContent=L('no video this time. try the link.')}
 finally{finish()}
}
function visit(v,replace=false){
 let dest=v[1]==='d'?deskURL(v[2]):url(v)
 try{history[replace?'replaceState':'pushState'](null,'',dest)}catch{location.href=dest;return}
 load()
}
function load(first=false){
 job?.abort();hush();here=location.href;sample=false;local=true;members=[];waiting=null
 document.querySelectorAll('dialog[open]').forEach(d=>d.close())
 set('#bad','')
 let v=null
 if(location.hash||/\/you\/?$/.test(location.pathname)){
  try{v=G.read();if(!valid(v))throw 0}
  catch{v=null;set('#bad',L(broken))}
 }
 if(!v&&$('#bad').textContent)guest(example,example[3].map(()=>0),true)
 else if(!v)home(!first)
 else if(v[1]==='k')keys(v[2])
 else if(v[1]==='i')guest(v[2],v[3])
 else{
  m=v[2]
  if(str(stored('move.home.'+m[1]))!==str(m)&&str(stored('move.last'))!==str(m)&&!readList().length){
   screen('away',L('the moving list'))
   details()
   if(v[1]==='r'){
    add(W,'p',iso(v[3])+' · '+summary(v),'card')
    shareRow(()=>send(v),L('send reply'))
   }
   small(W,L('open the list in the browser where you made it. paste replies there.'))
   animate({act:'home'})
   return
  }
  board(v[1]==='r'?v:null)
 }
}
function navigate(){if(here!==location.href)load()}
function sync(){
 if(mode!=='desk'||sample||job||away||G.reading())return
 if(str(readList())===seen)return
 board(waiting,false,false)
 note(L('the moving list changed in another tab.'))
}
D.onclose=sync
document.addEventListener('close',e=>{if(e.target.id==='bigger')sync()},true)
addEventListener('beforeprint',()=>{
 if(mode==='desk'){
  let prior=members
  members=readList();P.replaceChildren();door(P);members=prior
 }
})
addEventListener('storage',sync);addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
$('#new').onclick=()=>{
 if(mode==='make'||mode==='guest'&&!sample){
  panel(L('new move'),()=>{
   small(inside,L('leave this page and start a new move?'))
   btn(inside,L('start over'),reset,'go')
  })
 }else reset()
}
function reset(){
 let path=root+'/helpmemove/'
 try{history.pushState(null,'',path)}catch{location.href=path;return}
 here=location.href;hush();set('#bad','');maker()
}
if(es){
 function translate(e){
  for(let t of e.childNodes)if(t.nodeType===3&&dict.has(t.data)&&t.data!==dict.get(t.data))t.data=L(t.data)
 }
 document.querySelectorAll('a,button,h1').forEach(translate)
 document.querySelectorAll('[aria-label]').forEach(e=>e.setAttribute('aria-label',L(e.getAttribute('aria-label'))))
 new MutationObserver(()=>{
  translate(I);I.querySelectorAll('button').forEach(translate)
  if(!B.hidden)B.setAttribute('aria-label',L('the link. use copy, or press and hold'))
 }).observe(I,{subtree:true,childList:true})
}
G.nap(()=>{away=true;cancelAnimationFrame(raf);hush();job?.abort()},()=>{away=false;navigate();sync();wake()})
load(true)
Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).then(wake,wake)
window.HELPMEMOVE={seconds,draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)poster(ctx)
 else reel(ctx,max(0,min(seconds,Number.isFinite(t)?t:0)),example)
}}
})()
