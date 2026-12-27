/* A small courtroom for a cat. Or a dog, a sock, a croissant, or Monday. A basset hound is the judge and hasn’t woken up yet, a pigeon’s for the defense, a woodpecker takes it all down, and the group chat’s the jury, with a stamp each. Only animals and things are ever on trial, never a person. No police, no prison, no fines: the worst it can be is the bath. Appeals go to the cat. The case is in the link and the votes come back the same way: pointcast.xyz/accused/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#scene'),W=$('#work'),F=$('#film'),S=$('#sound'),A=$('#after'),
 {PI,min,max,cos,sin,round,abs,floor,exp}=Math,TAU=PI*2,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),
 es=/^es\b/i.test(document.documentElement.lang),calm=matchMedia('(prefers-reduced-motion: reduce)'),
 now=()=>performance.now()/1000,iso=s=>'\u2068'+s+'\u2069',
 copy=`
pointcast|pointcast
sound off|sin audio
sound on|sonido
retry sound|reintentar
a new case|otro caso
the court will hear the cat.|que pase el gato.
a small courtroom|una pequeña sala
as a video|en video
copy link|copiar
a cat|un gato
a dog|un perro
a rabbit|un conejo
a parrot|un loro
a hamster|un hámster
a goat|una cabra
a printer|una impresora
a plant|una planta
the fitted sheet|la sábana elástica
the other sock|el otro calcetín
monday|el lunes
the court will hear monday.|que pase el lunes.
the cat|el gato
the dog|el perro
the rabbit|el conejo
the parrot|el loro
the hamster|el hámster
the goat|la cabra
the printer|la impresora
the plant|la planta
monday morning|el lunes por la mañana
on the good chair|en el sillón bueno
by the gate|junto a la reja
in the kitchen|en la cocina
upstairs|en el piso de arriba
by the window|junto a la ventana
in the hall|en el pasillo
on the third floor|en el tercer piso
in the corner|en la esquina
in the wash|en la ropa limpia
the monday that came twice|el lunes que vino dos veces
the monday after vacation|el lunes después de vacaciones
half a croissant|medio cruasán
a chewed corner|punta mordida
a glass on the very edge|un vaso al borde
a paw print in butter|huella en mantequilla
the inside of a cushion|el relleno de un cojín
a very quiet noise|un ruidito
it was like that.|ya estaba así.
i was asleep at the time, and also hungry.|a esa hora dormía. y tenía hambre.
define ‘croissant.’|¿qué se entiende por “cruasán”?
i’d do it again.|lo volvería a hacer.
guilty|culpable
guilty but look at that face|culpable, pero mira esa cara
not guilty|inocente
the croissant started it|empezó el cruasán
first choice of the good chair.|elegir antes que nadie dónde sentarse en el sillón bueno.
to be told about it in a silly voice.|oírlo todo con voz de caricatura.
one (1) croissant, drawn to scale.|un (1) cruasán dibujado a escala.
to remain exactly where the light is best.|quedarse justo donde da mejor la luz.
to be admired from both sides.|recibir elogios de cada lado.
biscuit|galleta
ate half a croissant on tuesday. maintained eye contact.|se comió medio cruasán el martes. sin dejar de mirarme.
the half i got|la mitad que me tocó
left the gate open.|dejó la reja abierta.
ate half a croissant.|se comió medio cruasán.
took the warm spot.|se quedó con el lugar calentito.
rang the bell to go out. stayed in.|tocó el timbre para salir. se quedó dentro.
sat on the instructions.|se sentó en las instrucciones.
rearranged the cushion.|cambió de lugar el relleno del cojín.
put a glass right on the edge.|dejó un vaso justo al borde.
asked for breakfast twice.|pidió el desayuno dos veces.
woke up the entire kitchen.|despertó a toda la cocina.
printed one black page for the third floor.|imprimió una hoja negra para el tercer piso.
asked for paper. had paper.|pidió papel. tenía papel.
kept the last page.|se quedó con la última hoja.
took the whole windowsill.|ocupó toda la ventana.
grew into the next room.|creció hasta el cuarto de al lado.
refused to fold.|se negó a doblarse.
hid the other sock.|escondió el otro calcetín.
went into the wash as a pair. came out alone.|entraron dos a la lavadora. salió uno.
arrived before the alarm.|llegó antes de que sonara la alarma.
used up the whole weekend.|se acabó todo el fin de semana.
made a very quiet noise.|hizo un ruidito.
did it again on tuesday.|el martes lo volvió a hacer.
there are two witnesses. both are pigeons.|hay dos testigos. son dos palomas.
the crumbs are in alphabetical order.|las migas están en orden alfabético.
it was four past two.|eran las dos y cuatro en punto.
the gate was open on both sides.|la reja estaba abierta por los dos lados.
the second time was slower.|la segunda vez fue más despacio.
at the exact spot|en el lugar exacto
found upside down|al revés
actual size|tamaño real
still warm|todavía caliente
as drawn from memory|de memoria
i refer you to the cushion.|me remito al cojín.
i was here when i got here.|cuando llegué, ya estaba aquí.
please turn the evidence over.|pido que le den la vuelta a la prueba.
the pigeon just nodded.|la paloma acaba de asentir.
i have a question for the sock.|tengo una duda para el calcetín.
i counted the crumbs twice.|conté las migas dos veces.
i’d like to see the other half.|quisiera ver la otra mitad.
i was asleep.|yo dormía.
for the record, i’m a dog. it won’t affect me.|que conste que soy perro. no influirá en nada.
exhibit {n}|prueba {n}
objection. that’s a leading pigeon.|¡objeción! la paloma le está soplando la respuesta.
the woodpecker reads back the statement.|la secretaria del juzgado lee la declaración.
i was listening. which case is this?|sí estaba escuchando. ¿qué caso es este?
over to the jury.|le toca al jurado.
jury duty|jurado
the judge|el juez
the charge|la acusación
the trolley|las pruebas
the defense|la defensa
the statement|la declaración
the court|la sala
the court will hear the dog.|que pase el perro.
the court will hear the rabbit.|que pase el conejo.
the court will hear the parrot.|que pase el loro.
the court will hear the hamster.|que pase el hámster.
the court will hear the goat.|que pase la cabra.
the court will hear the printer.|que pase la impresora.
the court will hear the plant.|que pase la planta.
the court will hear the fitted sheet.|que pase la sábana.
the court will hear the other sock.|que pase el otro calcetín.
a very old basset in glasses, a ferret in a vest, a woodpecker at the keys and two puzzled pigeons.|un basset muy viejo con lentes, un hurón con chaleco y dos palomas desconcertadas. la secretaria es un pájaro carpintero. está frente a la máquina de escribir.
the cat is still washing the same leg.|el gato sigue lavándose la misma pata.
the judge has gone to sleep.|el juez se quedó dormido.
a pigeon brings in a velvet cushion.|una paloma trae un cojín de terciopelo.
the ferret objects. the judge opens one eye.|el hurón objeta. el juez abre un ojo.
she types with her beak.|teclea con el pico.
a very long yawn.|un bostezo larguísimo.
the stamp comes down.|cae el sello.
the cat takes the bench.|el gato ocupa el lugar del juez.
part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
we can leave this one here.|podemos dejarlo aquí.
a portrait, if you’d like|un retrato, si quieres
let’s leave this one here. this court is just for little things.|este caso lo dejamos aquí. esta sala es solo para cosas pequeñas.
animals, things and monday.|animales, cosas y el lunes.
hear the case|ver el caso
bring a case|abrir caso
who’s coming in?|¿quién pasa?
on the record as|en el acta figura como
one more detail|un detalle más
leave it out|sin añadir nada
the evidence trolley|el carrito de pruebas
up to three. tap again to put one back.|hasta tres. toca otra vez para devolver una.
three cushions. both pigeons are busy.|tres cojines. las dos palomas están ocupadas.
read it back|leer el acta
choose the sentence|elige la sentencia
only if the jury finds them guilty.|solo si el jurado dice que hay culpa.
put it on the record|dejar constancia
choose an animal or a thing.|elige un animal o una cosa.
use up to {n} letters here.|escribe hasta {n} letras aquí.
a little shorter for the link, please.|un poco más corto para que quepa en el enlace.
anyone with the link can read the case. a stamp carries its vote and signature too.|quien tenga el enlace puede leer el caso. cada sello lleva el voto y la firma.
the file is ready.|expediente listo.
that’s a copy of the result. voting is still open at your desk.|ese enlace trae un resultado. en tu mesa sigue abierta la votación.
this copy leaves out a stamp you have. your saved stamps are unchanged.|en esta copia falta un voto que tienes. tus votos siguen guardados.
this copy was removed in another tab.|se borró esta copia en otra pestaña.
jury desk|tu mesa
edit case|editar
an edit starts a separate case.|si haces cambios, se abre otro caso.
this link can close voting on a copy. keep it to yourself. save a fresh one after adding votes.|este enlace permite cerrar la votación en una copia. guárdalo solo para ti. guarda uno nuevo al sumar votos.
my desk link|mi enlace
copy this private link for yourself.|guarda este enlace solo para ti.
play again|repetir
read the record|leer el acta
skip to vote|ir al voto
pause|pausa
resume|seguir
the record|el acta
large print|ampliar
close|listo
cast a vote|votar
your stamp|tu sello
sign with one name · 16 letters|firma con un nombre · 16 letras
tap once to vote. anyone with the link can read your signature, vote and note.|toca un sello para votar. quien tenga el enlace puede leer tu firma, tu voto y tu nota.
one short name or initials will do.|basta un nombre corto o tus iniciales.
signed by {name}|firma de {name}
the jury is full.|el jurado está completo.
{n} of 12 stamps|{n} de 12 sellos
the tally opens when you vote or voting closes.|verás el recuento al votar o cuando se cierre la votación.
stamped here. send the link back so your vote can be counted.|ya pusiste el sello. devuelve el enlace para que cuente tu voto.
send my stamp|enviar voto
votes so far|votos
final count|recuento final
nothing to send in the example.|es un ejemplo. no se envía nada.
a tie. the judge has counted twice.|empate. el juez ya contó dos veces.
bring votes together|juntar votos
paste one or more stamped links|pega uno o varios enlaces con votos
add the votes|sumar votos
those stamps are already here.|esos votos ya están aquí.
new stamps · {n}|votos nuevos · {n}
that belongs to a different case.|es de otro caso.
that link doesn’t contain a vote.|ese enlace no trae votos.
more than twelve. none of these links were added.|son más de doce. no se agregó ningún enlace.
another stamp arrived.|llegó otro sello.
another stamp arrived. check the count before closing.|llegó otro sello. revisa el total antes de cerrar.
keep this tab open. this browser can’t remember the stamps.|deja abierta esta pestaña. el navegador no puede guardar los votos.
close voting|cerrar la votación
read the verdict|leer el veredicto
keep voting open|seguir votando
the verdict|el veredicto
“which case? ah. yes. i was just coming to that.”|«¿qué caso? ah, sí. justo iba a decirlo».
the sentence|la sentencia
by order of the small court|por orden de esta sala
print for the fridge|imprimir el acta
send the verdict|enviar veredicto
appeal|apelar
the appeal|la apelación
“i have examined both sides of the paper. i shall sit on this one.”|«ya revisé ambos lados del papel. me voy a sentar en este».
the sentence stands. the cat sits.|la sentencia sigue en pie. el gato se sienta.
the vote stands. the cat sits.|la decisión sigue en pie. el gato se sienta.
the court’s decision|decisión de la sala
no sentence. the judge has put the kettle on.|sin sentencia. el juez puso agua para el té.
the court will now apologize in writing.|la sala pedirá disculpas por escrito.
the court will hear the other half on tuesday.|que pase la otra mitad el martes.
the court will hear the other pigeon on tuesday.|que pase la otra paloma el martes.
the pigeon started it|empezó la paloma
guilty by a minute|culpable por un minuto
the original verdict|el veredicto original
share the appeal|enviar apelación
signed with one paw|con la huella de una pata
the court’s gold seal and a paw print|sello dorado de la sala y huella de una pata
in large letters|en letra grande
cancel · {n}%|parar · {n}%
send or save|compartir
tap to record|grabar
nothing saved? open this page in your browser.|¿no se guardó? abre esta página en tu navegador.
no video this time. try the link.|esta vez no salió el video. prueba con el enlace.
the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo sobre el enlace
use copy or press and hold|toca copiar o mantén el dedo sobre el enlace
show the link|ver enlace
copy the link|copiar enlace
link copied |enlace copiado 
accused.mp4|el-caso.mp4
accused.webm|el-caso.webm
 · | · 
“{words}”|«{words}»
guilty but look at the workmanship|culpable, pero qué acabados
a different verdict arrived. your copy is unchanged.|llegó otro veredicto. tu copia sigue igual.
this vote arrived after the verdict.|este voto llegó después del veredicto.
the court keeps this case and its stamps in this browser.|esta sala guarda el caso y los votos en este navegador.
forget this case here|borrar de aquí
the links in the chat will still work.|los enlaces del chat seguirán funcionando.
remove this copy|borrar copia
this browser couldn’t remove the saved copy. try again here.|el navegador no pudo borrar la copia guardada. vuelve a intentarlo aquí.
this tab has let go of the case. browser storage is unavailable.|se cerró el caso en esta pestaña. no se puede acceder a los datos del navegador.
go back|volver
choose a stamp|elige un sello
the cat hears the appeal.|que pase el gato. hay una apelación.
send one link to the chat|enviar un enlace al grupo
send the same link to everyone. open the stamps they send back here, or paste them below.|manda el mismo enlace a todo el grupo. abre aquí los votos que vuelvan o pégalos abajo.
is every stamp here? this closes your copy. the chat link will still open, but late stamps won’t count here.|¿ya están todos los votos? se cerrará esta copia. el enlace del grupo seguirá funcionando, pero aquí ya no contarán los votos que lleguen después.
only the one in the picture goes on trial. never a person.|solo se juzga lo que sale en el dibujo. a las personas no.
name · optional · 16 letters|nombre · opcional · 16 letras
what happened? · optional · 60 letters|¿qué pasó? · opcional · 60 letras
label · {item} · optional · 24 letters|etiqueta · {item} · opcional · 24 letras
the defense says · optional · 60 letters|dice la defensa · opcional · 60 letras
a note from the jury · optional · 32 letters|nota del jurado · opcional · 32 letras
ideas for the charge|ideas para el caso
ideas for the defense|ideas para la defensa
ideas for the label|ideas de etiquetas
ideas for the note|ideas para la nota
{name}, {kind}.|{name}, {kind}.
{name}, {kind} · {where}.|{name}, {kind} · {where}.
a fitted sheet|una sábana elástica
the clerk turns the page over. still blank.|la secretaria le da la vuelta a la hoja. también está en blanco.
the defense has nothing to add.|la defensa no tiene nada que añadir.
two versions of one stamp. check the links.|hay dos versiones del mismo voto. revisa los enlaces.
the pigeon has seen that signature before. it’s counting stamps.|a la paloma le suena esa firma. sigue contando sellos.
the video has sound, even if the room is quiet.|el video lleva sonido aunque la sala esté en silencio.
the court needs a little less ink for the link. nothing was added.|falta espacio en el enlace. no se agregó nada.
`.trimStart().split('\n').filter(Boolean).map(s=>s.split('|')),dict=new Map(copy),
 L=(s,args={})=>(es&&dict.get(s)||s).replace(/\{(\w+)\}/g,(_,k)=>args[k]),
 list=(s,n)=>{let i=copy.findIndex(r=>r[0]===s);return copy.slice(i,i+n).map(r=>r[+es])},
 kinds=list('a cat',10).concat(L('monday')),exhibits=list('half a croissant',6),pleas=list('it was like that.',4),
 stampNames=list('guilty',4),sentences=list('first choice of the good chair.',5),
 sample=[3,'000000000000',0,L('biscuit'),L('ate half a croissant on tuesday. maintained eye contact.'),[[0,L('the half i got')]],pleas[2],0,0,0]

// On this bench all distances are in points, and all the furniture is walnut.
let c
const ink='#2c1920',mah='#562524',nut='#934628',copper='#bf6837',sun='#ffbc4a',light='#ffe5a0',
 ivory='#fff5d6',red='#ba3024',wine='#741c24',green='#154c49',jade='#27847a',coat='#253041',peach='#ff9a77'
function at(x=0,y=0,z=1,a=0,h=z){c.save();c.translate(x,y);c.rotate(a);c.scale(z,h)}
function pop(){c.restore()}
function rect(f,x,y,w,h,r=0,l,n=2){
 c.beginPath()
 if(r){
  r=min(r,w/2,h/2);c.moveTo(x+r,y)
  for(let q of [[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y],[x,y,x+w,y]])c.arcTo(...q,r)
  c.closePath()
 }else c.rect(x,y,w,h)
 if(f){c.fillStyle=f;c.fill()}
 if(l){c.strokeStyle=l;c.lineWidth=n;c.stroke()}
}
function o(f,x,y,w,h=w,a=0,l,n=2){
 c.beginPath();c.ellipse(x,y,w,h,a,0,TAU);c.fillStyle=f;c.fill()
 if(l){c.strokeStyle=l;c.lineWidth=n;c.stroke()}
}
function path(f,s,l,n=2){
 let p=new Path2D('M'+s)
 if(f){c.fillStyle=f;c.fill(p)}
 if(l){c.strokeStyle=l;c.lineWidth=n;c.stroke(p)}
}
function line(f,s,n=2){path(null,s,f,n)}
function grad(x,y,u,v,...stops){
 let g=c.createLinearGradient(x,y,u,v)
 stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g
}
function text(s,x,y,size,w,f=ivory,serif=false){
 c.font=serif?'italic bold '+size+'px Georgia,serif':'600 '+size+'px Jost,system-ui,sans-serif'
 c.fillStyle=f;c.textAlign='center';c.textBaseline='middle';c.direction=G.way(s);c.fillText(s,x,y,w)
}
function lines(s,x,y,w,size,h,limit,f=ink,serif=false){
 let a=G.fold(s,max(6,floor(w*1.7/size)),limit),n=min(size,h/(a.length*1.22))
 a.forEach((r,i)=>text(r,x,y+(i-(a.length-1)/2)*n*1.22,n,w,f,serif))
}
let grain
function paint(ctx,w,h,fn){
 c=ctx;let W=c.canvas.width,H=c.canvas.height,z=min(W/w,H/h)
 at();c.lineJoin=c.lineCap='round';rect(ink,0,0,W,H)
 at((W-z*w)/2,(H-z*h)/2,z);rect(ivory,0,0,w,h);c.clip()
 fn()
 if(!grain){
  grain=el('canvas');grain.width=grain.height=192
  let g=grain.getContext('2d'),b=g.createImageData(192,192),r=134
  for(let i=0;i<b.data.length;i+=4){
   r=Math.imul(r,1664525)+1013904223>>>0
   b.data.fill(r&128?255:5,i,i+3);b.data[i+3]=(r>>>24)%26
  }
  g.putImageData(b,0,0)
 }
 at(0,0,.51);rect(c.createPattern(grain,'repeat'),0,0,w*2,h*2);pop();pop();pop()
}
function star(x,y,z,f=light){at(x,y,z);path(f,'0 -1Q0 0 .8 0Q0 0 0 1Q0 0 -.8 0Q0 0 0 -1');pop()}
function shine(x,y,r){
 let a=c.createRadialGradient(x,y,0,x,y,r)
 a.addColorStop(0,'#fff9ae98');a.addColorStop(1,'#ffcc6f00');o(a,x,y,r)
}
function pawPrint(x,y,z,f){
 at(x,y,z)
 path(f,'-12 3Q0 -14 12 3Q25 21 0 16Q-24 21 -12 3')
 for(let i of [-1,1]){o(f,i*16,-5,4.4,6.6,i*.5);o(f,i*6,-13,4.8,7,i*.21)}
 pop()
}
function panel(x,y,w,h){
 rect(mah,x,y,w,h,4,ink,3)
 rect(grad(x,0,x+w,0,copper,nut,'#793221',nut,'#ba592f'),x+3,y+3,w-6,h-6,3)
 rect(mah,x+11,y+12,w-22,h-24,6,'#e08645',1.5)
 rect(grad(x,y,x+w,y+h,'#642623','#a54c2b','#7b3123'),x+16,y+17,w-32,h-34,3,ink,1)
 for(let i=0;i<7;i++)rect('#f7965333',x+19+(i*31)%(w-38),y+23+i%3*7,1.2,h-55)
}
function rail(x,y,w){
 rect(ink,x-2,y+3,w+4,23,5);rect(nut,x,y,w,21,5,ink,2.5)
 rect('#e4904a',x,y+1,w,5,2);rect(mah,x+1,y+10,w-2,5);rect('#ffc77c',x+4,y+6,w-8,1.5)
}
function scales(x,y,z){
 at(x,y,z)
 line(light,'0 -28V19M-31 -13Q-25 -22 0 -17Q24 -22 31 -13M-11 21H11',3.6)
 for(let i of [-1,1]){
  at(i*27,-15);line(light,'-12 18L0 0L12 18',1.5);path(sun,'-15 17H15Q0 39 -15 17Z');pop()
 }
 o(sun,0,-27,4);pop()
}
function walls(){
 rect('#472021',0,0,600,456)
 for(let i=0;i<8;i++)panel(i*75,-10,75,377)
 rect('#481c20',139,-33,322,290,94,ink,5)
 rect('#c98143',150,-26,300,264,83)
 rect(grad(0,0,0,213,'#092e36','#16665c','#072d33'),157,-20,286,256,80,ink,3)
 for(let x=188;x<430;x+=28)for(let y=22;y<183;y+=30){
  star(x,y,3,'#fdde8b44')
 }
 o(mah,300,47,40,40,0,ink,3);o(grad(275,9,325,86,light,sun,copper),300,47,37)
 o(green,300,47,31,31,0,ink);scales(300,47,.74)
 for(let j of [-1,1]){
  at(300,0,j,0,1)
  rect(grad(130,0,173,0,mah,'#d7783e','#f7ab62',nut,mah),130,0,44,256,0,ink,3)
  for(let i=0;i<5;i++)line('#52201688',138+i*7+' 26v183',2)
  for(let y of [10,200]){rail(122,y,60);rect(sun,126,y+2,51,3)}
  at(232,91)
  rect(mah,-15,6,30,66,13,ink);line(sun,'0 31V53',5)
  o(sun,0,57,7);shine(0,-3,72);o(light,0,-5,23,28,0,ink,2)
  o('#fffee1',-5,-11,16,17);rect(copper,-13,17,26,9,3,ink);rect(sun,-12,17,24,3);pop()
  pop()
 }
 path('#ffe49e16','39 0H103L307 318H161Z')
}
function bow(x,y,z){
 at(x,y,z)
 for(let j of [-1,1]){
  at(0,0,j,0,1);path(red,'0 -3Q15 -19 24 -12L22 14Q10 14 0 3Z',ink,2.5)
  line(peach,'6 -3L17 -9',2);pop()
 }
 rect('#d94e38',-5,-7,10,15,3,ink);pop()
}
function eye(x,y,r,dx=0,dy=0){
 o(ivory,x,y,r,r*1.12,0,ink,1.8)
 o(ink,x+dx*r,y+dy*r,r*.56,r*.77);o('white',x+dx*r-1,y+dy*r-3,r*.18)
}
function judge(x,y,z,wake,yawn,t){
 at(x,y,z)
 let d=1-wake
 o(ink,0,74,107,62);o(coat,0,76,102,59)
 for(let j of [-1,1]){
  at(0,0,j,0,1)
  path('#101d30','0 39L65 39L80 75L49 68L51 87L6 111Z',ink,3)
  path(ivory,'0 45L34 49L22 98L4 92Z',ink,2.5);line('#b99467','14 63L10 87',2)
  pop()
 }
 at(0,d*(7+2*sin(t*2))-23*yawn,1,-.09*d+.055*yawn)
 for(let j of [-1,1]){
  at(0,0,j,0,1)
  let s='41 -35Q95 -56 95 7C93 53 128 82 87 90Q53 96 50 39Z'
  path(grad(72,-41,103,89,'#ae582d','#79301f','#411d21'),s,ink,4)
  line('#cb7946','69 -26Q85 -13 81 27Q81 66 95 71',3)
  line(mah,'85 81Q68 66 70 42',3);pop()
 }
 path('#c5773e','-65 20C-89 -73 0 -71 22 -57Q76 -52 68 19Q65 69 0 66Q-60 72 -65 20Z',ink,4)
 path('#ffde9e','-17 -51Q-6 -40 -10 -11L-23 14L-43 43H49L19 9Q5 -31 18 -52Q2 -61 -17 -51')
 line('#834227','-33 -40Q-7 -49 29 -39M-28 -32Q-4 -40 24 -32',2)
 for(let j of [-1,1]){
  at(0,0,j,0,1)
  o('#7a3423',37,-1,24,26,.21)
  o('#ad5429',37,7,21,18)
  if(wake>(j===1?.68:.24)){
   eye(35,2,13,-.21,.25);path('#c98048','18 3Q25 -26 52 -6L48 4Q31 0 18 3')
   line(ink,'21 3Q32 0 49 4',2.6)
  }else line(ink,'21 2Q33 14 49 4',4)
  path('#f3d194','17 -15Q26 -35 52 -23Q61 -17 49 -17Q34 -22 19 -9Z',ink,2)
  line(mah,'24 15Q39 23 52 12',2);pop()
 }
 o('#eca867',0,49+14*yawn,33,20+10*yawn,0,ink,3)
 o(ink,0,46+15*yawn,23,4+26*yawn)
 if(yawn>.08)o('#ec786b',0,48+31*yawn,16,2+7*yawn)
 for(let j of [-1,1]){
  at(0,0,j,0,1)
  path(grad(0,4,0,64,ivory,'#ffdfa4','#ebb374'),'0 17C60 -9 73 56 39 62Q8 62 0 36',ink,3)
  line('#aa6041','44 25Q60 37 46 52',2)
  for(let i=0;i<3;i++)o(nut,19+i*8,31+6*(i%2),1.8)
  pop()
 }
 path(ink,'-27 16Q-22 3 0 7Q33 3 25 21Q22 31 0 36Q-28 32 -27 16')
 o('#826061',-6,13,12,3.6,-.13);o('#fff6df',-13,12,4,1.6)
 for(let j of [-1,1]){
  at(0,0,j,0,1)
  line(ink,'50 10L70 -1',4)
  o('#b3ffff18',33,15,20,16,.19,ink,3.5);o('#fff1ab1a',33,15,18,14,.19,sun,1.7)
  line(ivory,'41 8l3 5',2);pop()
 }
 line(ink,'-13 13Q0 6 13 13',3)
 for(let j=-2;j<=2;j++)line('#ffdbac',j*7+' -55l'+(j*4-4)+' -8',3)
 pop();pop()
}
function pigeon(x,y,z,j,t,bob,carry){
 at(x,y,z*j,0,z)
 for(let i of [-1,1]){
  at(i*10,-13+max(0,bob*i)*9)
  line(ink,'0 -13V12L10 15M0 12L-6 15',6);line('#f17e42','0 -13V12L10 15M0 12L-6 15',3.6);pop()
 }
 at(0,-abs(bob)*4)
 path('#586384','-8 -38L-57 -20L-52 -9L-5 -13Z',ink,3)
 o('#aebfd3',0,-41,37,32,-.42,ink,3)
 o('#d9e2db',13,-35,21,20)
 path('#235668','-15 -53Q1 -67 -4 -85L31 -83L34 -46Q14 -26 -15 -53',ink,2)
 path('#419891','-6 -64Q11 -44 32 -60L31 -52Q16 -38 -6 -64')
 line('#c697d3','1 -66Q15 -52 30 -65',4)
 at(12+sin(t*4)*2,-86+3*bob,1,j*.16+.09*sin(3*t))
 o('#607999',0,0,24,23,0,ink,3)
 path('#f5a845','19 -8L44 3L19 5Z',ink,2);line(mah,'20 0L37 2',1.5)
 o('#fff0aa',6,-3,12,13,0,ink);o(ink,7+j*3,-5,4);o('white',9,-7,1.6)
 line(ink,'-6 -17l12 -4',2.2);pop()
 at(-9,-50,1,carry?1.65:-.1)
 path('#7184a3','4 -2Q-6 -21 -26 -4L-41 21Q13 28 4 -2Z',ink,2.6)
 line(coat,'-23 -5L-12 20M-31 5L-26 18',5);pop()
 pop();pop()
}
function clerk(x,y,z,k){
 at(x,y,z)
 path(coat,'-35 33Q-49 -35 8 -46Q38 -25 34 42Z',ink,3)
 path(ivory,'-16 -25Q7 -19 10 -43Q28 -23 32 36L7 34Z')
 bow(1,-14,.57)
 at(-17,-47,1,-.38+1.04*k)
 path('#202335','-24 6Q-58 -58 -4 -73Q31 -77 36 -38Q32 -13 1 -3Z',ink,3)
 path('#e54025','-31 -37L-50 -56L-38 -55L-54 -78Q5 -104 26 -64Q-13 -75 -31 -37Z',ink,3)
 path(ivory,'-23 -36Q5 -64 22 -51Q47 -25 -7 -15Z')
 path(sun,'22 -30L87 8L24 -8Z',ink,3);line(nut,'26 -19L80 5')
 eye(16,-44,11,.32,.2);line(ink,'5 -53l-6 -6M12 -57l-1 -6',2);pop()
 at(22,8)
 rect(ink,-49,-26,105,21,6);rect(jade,-44,-22,93,12,3)
 rect(ivory,-42,-48-k*2,41,29,1,ink)
 for(let i=0;i<4;i++)line(nut,'-37 '+(-43+i*6)+'h'+(i===3?17:30),1.5)
 path(green,'-39 -13H45L56 24H-52Z',ink,3)
 for(let i=0;i<8;i++)for(let j=0;j<2;j++)o(ivory,-36+i*10+j*5,0+j*10,4,3,0,ink,1.5)
 rect(coat,-21,14,48,7,3,ink);pop();pop()
}
function ferret(x,y,z,q){
 at(x,y,z)
 path('#ac653e','-27 72Q-14 -64 38 -48L49 65Z',ink,3)
 path('#e8b879','-22 78Q-12 -12 19 -24L12 74Z')
 path(green,'-33 78L-16 -4L2 29L27 -30L52 -1L61 78Z',ink,3)
 path(jade,'5 29L23 -25L38 -29L32 -10L43 -8L12 37Z',ink)
 for(let i=0;i<3;i++)o(sun,2,38+13*i,3)
 bow(-6,1,.66)
 at(2,-52,1,.12*q-.05)
 for(let i of [-26,31]){o('#753221',i,-27,15,14,0,ink,3);o(peach,i,-27,8)}
 path('#ae6134','-66 14Q-35 0 -27 -24Q4 -51 36 -20Q57 22 8 38Q-38 40 -66 14',ink,3)
 path('#ffdf9d','-62 15Q-37 12 -8 -24Q-3 -9 19 -14Q43 -18 40 0Q39 32 5 36Q-27 40 -62 15')
 path(mah,'-41 6Q-34 -21 -14 -13Q-1 -3 7 -11Q39 -25 31 4Q14 23 -3 7L-23 15Z')
 for(let X of [-22,11]){eye(X,-3,9,-.35,-.09);line(ink,(X-10)+' -16l15 '+(X<0?3:-7),3)}
 o(ink,-59,13,11,8,-.26);o(ivory,-61,10,3,1.8)
 if(q>.2)o(ink,-22,25,10,4+6*q,-.2);else line(ink,'-33 23q10 6 19 -2',2.4)
 pop()
 at(33,17,1,.34-q*.69)
 line(ink,'0 0Q8 28 30 13L42 -21',21);line('#a96539','0 0Q8 28 30 13L42 -21',15)
 o(mah,42,-24,11,14,0,ink);line(ink,'39 -29l-3 -14',7);pop()
 pop()
}
function cat(t){
 let wash=.5+.5*sin(t*5.7)
 line(ink,'35 50Q99 67 92 7C82 -48 132 -22 111 -4',23)
 line('#ec812c','35 50Q99 67 92 7C82 -48 132 -22 111 -4',17)
 line(mah,'87 33l11 5M87 20l10 2M89 3l8 -1',4)
 line(ivory,'112 -14q5 6 -1 10',14)
 o('#df7026',4,14,59,62,-.46,ink,3.7)
 o(ivory,-7,25,37,44,-.26)
 o('#ec842b',39,36,30,31,0,ink,3)
 line(mah,'49 14l-7 10M61 26l-11 6',5)
 for(let x of [-29,21]){
  o(ivory,x,65,20,11,0,ink,2.8)
  line(nut,(x-10)+' 66v7m7 -7v7',1.5)
 }
 at(-11,-41+wash*6,1,-.085-.12*wash)
 path('#f0993c','-57 -5L-59 -61L-22 -40Q0 -48 22 -41L56 -62L58 -9C82 46 -58 63 -62 10Z',ink,3.7)
 path('#f0806f','-52 -20L-52 -48L-30 -34ZM29 -34L50 -50L51 -21Z')
 path('#b94c23','-20 -40L-10 -26L-9 -43L0 -18L9 -43L12 -28L21 -40Q6 -47 -20 -40M-60 -6L-37 1L-61 4M57 -9L39 -3L59 -1')
 path(ivory,'-59 10Q-33 21 -5 2Q19 17 58 8Q55 40 -4 42Q-45 42 -59 10')
 for(let i of [-1,1]){
  at(0,0,i,0,1)
  line(ink,'12 0Q23 12 36 -2',3.8);line(mah,'19 -12l11 -2',2.7)
  line(ink,'31 16l44 -5M30 21l43 7M27 26l36 15',1.6);pop()
 }
 path('#cf534b','-10 12Q0 9 8 12Q0 24 -10 12Z',ink,2.3)
 o('#e36a62',-13,26+5*wash,7,7+9*wash,.25,ink,1.7)
 line(ink,'-1 16Q-3 26 -17 21M-1 16Q1 26 13 21',2.2)
 pop()
 at(-17,42,1,.12*wash)
 path('#f69e3d','-9 21Q-44 18 -38 -33L-8 -34Q-11 -7 8 -3',ink,3)
 o(ivory,-25,-31,19,16,-.25,ink,2.7);line(nut,'-34 -42l3 7m5 -10l1 8',1.5);pop()
}
function animal(k,t){
 if(!k)return cat(t)
 let fur=['','#af6531','#f5d7bb','#29806c','#d58139','#f2deab'][k]
 if(k===3){
  path('#276893','20 1L89 74L15 61Z',ink,3)
  o('#3c9b61',7,6,50,60,-.42,ink,4)
  o('#227487',32,21,28,49,-.61,ink,3)
  line(light,'23 -9q3 30 32 43M18 1q4 22 21 33',3)
  for(let x of [-21,17])line(ink,x+' 57q-7 3 -8 12m8 -12l5 11',7)
  at(-12,-45,1,.08*sin(t*3))
  o('#75b952',0,0,51,47,0,ink,3)
  path('#ffe39e','-47 12Q-23 -46 29 -11L11 31Q-29 32 -47 12')
  path(sun,'-26 1Q-83 -10 -62 54Q-56 24 -25 27Z',ink,3)
  eye(-9,-8,15,-.23,.1);o(peach,14,11,10,5)
  path(red,'-23 -43Q-17 -65 20 -63L7 -53L37 -56L11 -38Z',ink,2);pop();return
 }
 let h=k===4?.81:1
 at(0,69-69*h,h)
 o(fur,0,15,55,57,0,ink,3);o(ivory,0,20,35,45)
 for(let i of [-1,1])o(ivory,i*31,60,25,13,0,ink,3)
 at(0,-35,1,.055*sin(t*2))
 if(k===5){
  for(let i of [-1,1]){at(0,0,i,0,1);path('#bf905c','15 -37Q8 -89 59 -93Q30 -70 38 -37Z',ink,3);pop()}
  path(ivory,'-20 28L-9 87L0 76L14 90L18 21Z',ink,3)
 }
 for(let i of [-1,1]){
  at(0,0,i,0,1)
  if(k===2){o(fur,27,-64,18,46,.23,ink,3);o(peach,27,-67,9,34,.23)}
  if(k===4){o(fur,50,-35,25,25,0,ink,3);o(peach,49,-35,14)}
  if(k===5)o(fur,55,-20,32,12,.15,ink,3)
  if(k===1)o(mah,51,0,21,44,-.18,ink,3)
  pop()
 }
 o(fur,0,1,k===4?76:51,52,0,ink,3)
 if(k===1)o(mah,24,-3,22,31,-.17)
 if(k===4)for(let x of [-46,46])o('#ffe0aa',x,24,35,28)
 for(let i of [-1,1]){
  if(k===5){o(sun,i*24,0,12,10,0,ink);o(ink,i*24,0,10,3)}
  else eye(i*24,-4,10,-.22,-.06)
  o(ivory,i*12,24,19,14)
  line(ink,i*17+' 25l'+(40*i)+' -3m'+(-40*i)+' 9l'+(38*i)+' 3',1.5)
 }
 if(k===1)o('#ef7875',0,42,10,11+4*sin(t*4),0,ink)
 o(k===2||k===4?peach:ink,0,14,k===1?17:10,k===1?11:6,0,ink)
 line(ink,'0 20V28Q-6 34 -14 29M0 28Q6 34 14 29',2.5);pop();pop()
}
function thing(k,t){
 if(k===10){
  at(0,-4,1,-.07)
  for(let y of [8,4,0])rect(y?light:ivory,-72,-63+y,144,125,7,ink,3)
  rect(red,-72,-63,144,33,6,ink,3)
  for(let x of [-43,43])rect(sun,x-6,-77,12,29,6,ink,3)
  text(L('monday').toUpperCase(),0,-2,29,129,wine)
  for(let j=0;j<7;j++)rect(j?copper:green,-59+j*17,24,13,14,2)
  pop();return
 }
 if(k===6){
  rect(coat,-64,-45,128,88,6,ink,4)
  rect(ivory,-50,-86,100,76,2,ink,3)
  for(let i=0;i<4;i++)line(nut,'-40 '+(-74+i*8)+'h'+(i===3?31:74),2)
  rect('#99b3b1',-86,-22,172,87,13,ink,4);rect('#e8e6d4',-85,-25,170,35,9,ink,3)
  rect(ink,-59,19,118,33,5);o(red,66,-7,6,6,0,ink)
  path(ivory,'-46 31H46L71 71H-32Z',ink,2);path(ink,'-29 36H37L53 66H-16Z')
 }else if(k===7){
  for(let i=-3;i<=3;i++){
   at(0,14,i%2?.76:1,i*.38+.04*sin(t*2))
   line(green,'0 0V-76',4);o(i%2?'#4c925a':jade,0,-72,18,37,0,ink,2.6)
   line(light,'0 -46V-98',1.5);pop()
  }
  path('#cd5630','-48 -2H48L34 68H-33Z',ink,4);rect(copper,-56,-9,112,23,4,ink,3)
  line(sun,'-39 28H39M-36 38H36',3)
 }else if(k===8){
  path('#91bac9','-96 48L-77 -21L-38 -43L-36 -66Q33 -98 64 -25L82 -4L70 16L98 61Q-38 89 -96 48Z',ink,4)
  path(ivory,'-99 44L-59 -9L-66 -33L-29 -60L12 -48L29 -66L59 -31L35 3L88 44L38 66L-10 47L-26 58L-59 53Z',ink,3)
  line('#4991a1','-60 -4L-23 18L-37 46L-12 24L36 44M-24 -49L26 -18L14 -7L43 -13M-71 38l35 12',5)
 }else{
  at(4,-7,1,.23+.05*sin(t*3))
  path('#b33736','-25 -79H38L42 37Q50 77 1 77H-58Q-91 73 -78 44L-25 25Z',ink,4)
  rect(ivory,-31,-82,73,27,5,ink,3);line(sun,'-21 -30H37M-19 -13H37',9)
  path(ivory,'1 77Q-4 34 43 32Q52 72 1 77M-56 36Q-35 45 -48 77Q-109 74 -77 43Z',ink,3);pop()
 }
}
function accused(k,t){
 if(k<6)animal(k,t);else thing(k,t)
}
function exhibit(i){
 if(i===0){
  at(0,6,1,-.08)
  path('#ce6928','-87 12Q-72 -51 17 -48L46 -13L31 18L2 18L-20 8L-45 17L-73 41Q-91 47 -87 12Z',ink,4)
  for(let [x,y,a,w] of [[-63,7,-.6,15],[-44,-9,-.5,18],[-18,-17,-.24,22],[11,-18,.1,23]]){
   at(x,y,1,a);o('#f19229',0,0,w,w*1.58,0,mah,2.5)
   path('#ffce5b',-w*.78+' 4q-4 -25 '+w+' -34q-12 12 0 22Z');pop()
  }
  o('#ffda80',33,-13,19,34,.04,mah,3);line('#c86b30','40 -33Q13 -10 38 6Q48 -25 30 -15',3)
  for(let j=0;j<6;j++)o(j%2?copper:sun,44+j*7,15+j*19%24,4,3,j,mah,1)
  pop()
 }else if(i===1){
  path('#de9e50','-72 -44H39L31 -28L56 -21L45 -2L64 9L54 43H-72Z',ink,4)
  line(nut,'-72 -44L-6 7L34 -28M-71 41L-25 -9M-42 9l35 29',2.5);o(red,0,8,11,11,0,ink)
 }else if(i===2){
  rect(nut,-84,24,106,23,3,ink,4)
  at(24,24,1,.08)
  path('#aae4e8','-33 -74H33L24 0H-24Z',ink,3);path(jade,'-23 -9L-28 -48L28 -51L21 -8Z')
  line('white','-21 -64L-16 -21',5);pop()
 }else if(i===3){
  rect('#efa121',-76,-27,152,75,6,ink,4);rect('#ffde65',-77,-50,154,75,8,ink,3)
  pawPrint(0,-11,1.84,'#ce752c')
 }else if(i===4){
  for(let j=0;j<11;j++)o(ivory,sin(j*9)*52,cos(j*12)*21,24,19,j,ink)
  for(let j=-1;j<=1;j++){at(j*42,-14,1,j*.68);o(light,0,-17,11,31,0,nut);line(nut,'0 -41V24');pop()}
 }else{
  for(let j of [-1,1]){at(0,0,j,0,1);line(green,'22 -12q10 12 0 24M37 -23q21 23 0 46M57 -34q27 34 0 68',5);pop()}
  o(red,0,0,7,7,0,ink)
 }
}
function cushion(x,y,z,k,r=0){
 at(x,y,z,r)
 path(wine,'-107 -4Q-87 -14 -109 -29Q-20 -44 102 -25L92 -9L110 14Q0 35 -109 18Z',ink,4)
 o('#c32241',0,-8,101,23)
 line(sun,'-106 -6Q-13 21 105 -3',3)
 for(let i of [-1,1]){
  at(i*103,-5,1,.1*i)
  line(sun,'0 0V26',3);path(sun,'-11 39L0 16L11 39Z',mah,2);o(light,0,15,5);pop()
 }
 at(0,-42,.92);exhibit(k);pop();pop()
}
function stamp(s,x,y,z,ang=-.13){
 at(x,y,z,ang)
 rect('#fff0cb',-154,-42,308,84,9,wine,5)
 rect(null,-146,-34,292,68,5,red,2)
 for(let j of [-1,1])star(128*j,0,11,red)
 text(s.toLocaleUpperCase(es?'es':'en'),0,2,39,231,wine)
 pop()
}
function room(k,t=0,{walk=1,wake=0,yawn=0,keys=0,object=0,display=0,item=0,appeal=false,seal='',drop=0}={}){
 walls()
 if(appeal){at(304,148,.88);cat(t);pop()}
 else judge(300,111,.92,wake,yawn,t)
 panel(0,199,600,146)
 for(let x of [171,299,427])panel(x-60,190,120,130)
 rail(-4,189,608)
 for(let j of [0,1]){
  at(5+j*432,0);panel(0,258,157,98);rail(-6,248,167);pop()
 }
 clerk(76,217,.86,keys)
 ferret(498,201,.92,object)
 for(let x of [-5,429])rail(x,247,176)
 rect(mah,0,333,600,123);rect('#cc7842',0,334,600,11)
 rect(grad(0,345,0,429,'#803834','#cc6150','#7c232c'),0,345,600,110)
 for(let i=0;i<11;i++)line('#ffcf812d',(i*58)+' 347l'+(i-5)*18+' 97',2)
 at(-574*(1-walk),0)
 for(let i of [-1,0,1])o('#3814218c',295+i*166,408,74,10)
 pigeon(121-display*32,405,1.06,1,t,sin(t*22)*(1-walk),false)
 at(294-display*56,337-5*abs(sin(t*17))*(1-walk),k===2?.9:.97);accused(k,t);pop()
 pigeon(476+display*52,404,1.07,-1,t,cos(t*22)*(1-walk),display>.2)
 if(display>0)cushion(720-295*display,366-12*display,.88,item,.14*(1-display))
 pop()
 rail(-6,416,612)
 rect('#632524',0,436,600,22)
 for(let x=0;x<600;x+=53){rect('#ab4b26',x+3,439,46,22,3);o(sun,x+26,446,2.5)}
 if(seal&&drop>0)stamp(seal,300,384-425*(1-drop),1.12+.3*(1-drop))
}
function poster(){
 rect(green,0,0,800,420)
 at(-6,-43,1.36);walls();pop()
 judge(213,142,1.64,.04,.08,0)
 rail(-6,283,812)
 rect(mah,0,305,800,114)
 panel(-9,303,820,136)
 at(582,235,1.6);cat(.24);pop()
 pigeon(383,348,1.39,-1,.2,0,true)
 cushion(318,301,.90,0,-.085)
 stamp(L('i was asleep.'),214,357,1.18,-.042)
 star(56,65,12);star(430,68,8)
}
const seconds=20
function script(v){
 let a=[[0,L('for the record, i’m a dog. it won’t affect me.')],[1,who(v)+'\n'+iso(what(v))]]
 v[5].forEach(([i,s],j)=>{
  let label=s
  a.push([2,L('prueba {n}',{n:j+1})+' · '+exhibits[i]+(label?'\n'+iso(label):''),i])
 })
 a.push([3,L('objection. that’s a leading pigeon.')],[4,L('the woodpecker reads back the statement.')+'\n'+quote(claim(v))],[5,L('i was listening. which case is this?')],[6,L('over to the jury.')])
 return a
}
function times(v,film){
 let a=script(v),count=v[5].length
 let spans=film?[2.2,3.4,...Array(count).fill(5/count),1.9,3.5,2.4,1.6]:[2.6,3.6,...Array(count).fill(2.65),2.4,4,2.8,1.35]
 if(!count&&film){spans[1]+=2;spans[3]+=2;spans[4]++}
 let n=0
 for(let q of a){q[3]=n;q[4]=spans.shift();n+=q[4]}
 return a
}
function tableau(v,t,a,still=false){
 let q=a.filter(r=>r[3]<=t).pop()||a[0],i=q[0],u=still?.56:K((t-q[3])/q[4])
 let scene={walk:i===0?E(u*1.48):1,wake:i===0?1-E(u*2):i<3?0:i===3?E((u-.24)*3):1,
 display:i===2?E(u*5)*E((1-u)*5):0,item:q[2],object:i===3?E(u*5)*E((1-u)*5):0,
 yawn:i===5?sin(PI*u)**1.4:0,keys:i===4||i===1?(.5-.5*cos(t*TAU*6))**2:0,
 seal:i===6?L('jury duty'):'' ,drop:still?1:E(u*5)}
 room(v[2],still?.2:t,scene)
 return q
}
function film(ctx,t,v){
 if(ctx.canvas.width>ctx.canvas.height)return paint(ctx,800,420,poster)
 paint(ctx,600,750,()=>{
  rect(green,0,0,600,750)
  at(0,92);rect(nut,0,0,600,456);c.clip()
  let q=tableau(v,max(0,min(t,seconds)),times(v,true));pop()
  for(let y of [85,550,735])rect(sun,10,y,580,3)
  text(who(v),300,45,54,538,light,true)
  rect('#fff0ce',12,560,576,167,7)
  rect(null,19,568,562,151,5,copper,2)
  let h=q[0],s=h===1?what(v):h===4?quote(claim(v)):q[1]
  let by=[L('the judge'),L('the charge'),L('the trolley'),L('the defense'),L('the statement'),L('the judge'),L('the court')][h]
  text(by,300,592,24,502,wine,true)
  lines(s,300,659,523,33,103,3)
 })
}

// File, stamps, kind. 0 circulates, 1 is the finding, 2 the appeal, 3 a private desk.
// Each little file travels whole. There is no inbox on a server.
const localPath=s=>(/^\/es\//.test(location.pathname)?'/es/':'/')+s,
 route=location.origin+'/es/accused/you/#',str=JSON.stringify,clean=s=>s.normalize('NFC').trim().replace(/\s+/gu,' '),
 id=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),x=>x.toString(16).padStart(2,'0')).join(''),
 number=(n,m)=>Number.isInteger(n)&&n>=0&&n<=m,
 tag=s=>typeof s==='string'&&/^[a-f0-9]{12}$/.test(s),
 good=(s,n)=>typeof s==='string'&&s.length<=1024&&s===clean(s)&&G.letters(s).length<=n&&
 /[^\p{M}\p{C}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&
 !/[\p{Cc}\u061c\u200e\u200f\u2028-\u202e\u2066-\u206f\ud800-\udfff\ufeff]/u.test(s),
 fits=x=>G.write(x).length<=4020,
 nouns=list('the cat',8).concat(kinds.slice(8,10),L('monday')),
 locations=list('on the good chair',9),
 charges=list('left the gate open.',20),
 details=['',...list('did it again on tuesday.',6)],
 tags=['',L('the half i got'),...list('at the exact spot',5)],
 statements=pleas.concat(list('i refer you to the cushion.',3)),
 notes=['',...list('the pigeon just nodded.',4)]
function parts(k){
 let base=nouns[k]
 if(k===10)return [base,L('monday morning'),...list('the monday that came twice',2)]
 let where=k<6?[0,1,2,3,4]:k===6?[6,5,7]:k===7?[4,2,7]:[8,5,3]
 return [base,...where.map(i=>base+' · '+locations[i])]
}
function incidents(k){
 return (k<6?[0,1,2,3,4,5,6,7,8]:[[9,10,11],[12,13,6],[14,15],[16,15],[17,18]][k-6]).concat(19)
}
// The name travels with the picture, including in the record and the film.
function who(v){
 let k=v[2],n=v[3],part=parts(k)[v[8]]
 if(!n)return part
 let kind=k===8?L('a fitted sheet'):kinds[k]
 if(!v[8]||k===10)return L('{name}, {kind}.',{name:iso(n),kind:k===10?part:kind})
 return L('{name}, {kind} · {where}.',{name:iso(n),kind,where:part.split(' · ')[1]})
}
const what=v=>[v[4],details[v[9]]].filter(Boolean).join(' ')||L('the clerk turns the page over. still blank.'),
 claim=v=>v[6]||L('the defense has nothing to add.'),
 optional=(s,n)=>s===''||good(s,n)
function shape(v){
 if(!Array.isArray(v)||v.length!==10)return false
 let [version,ref,k,n,d,a,s,term,role,detail]=v
 return version===3&&tag(ref)&&number(k,10)&&optional(n,16)&&optional(d,60)&&optional(s,60)&&
  number(term,4)&&number(role,parts(k).length-1)&&number(detail,details.length-1)&&
  Array.isArray(a)&&a.length<=3&&a.every(q=>Array.isArray(q)&&q.length===2&&number(q[0],5)&&optional(q[1],24))&&
  new Set(a.map(q=>q[0])).size===a.length
}
function stampOK(a){
 return Array.isArray(a)&&a.length===4&&tag(a[0])&&number(a[1],3)&&good(a[2],16)&&optional(a[3],32)
}
function valid(x){
 if(!Array.isArray(x)||x.length!==3||!shape(x[0])||!number(x[2],3)||!Array.isArray(x[1]))return false
 let [,a,kind]=x
 return a.length<=12&&(![1,2].includes(kind)||a.length>0)&&a.every(stampOK)&&
  new Set(a.map(q=>q[0])).size===a.length&&fits(x)
}
// Only the accounts of what happened, never a name or signature.
function issue([v,a]){
 let lines=[v[4],v[6],...v[5].map(q=>q[1]),...a.map(q=>q[3])].map(s=>
  s.normalize('NFD').toLowerCase().replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim())
 if(lines.some(s=>/\b(died|is dead|passed away|was killed|rainbow bridge|in memory of|put to sleep|murio|fallecio|esta muert[oa]|en memoria de|se nos fue)\b/.test(s)))return 'rise'
 // A missing pastry and a gate left open by accident are still small matters.
 lines=lines.map(s=>s.replace(/\b(by accident|por accidente|(?:stolen|stole|theft of) (?:the |a |my )?(?:croissant|toast|sandwich|cookie|cake)|(?:robo|robaron|robo de) (?:el |un |una |mi |la )?(?:cruasan|cuernito|galleta|pastel|pan)|(?:cruasan|cuernito|galleta|pastel|pan) robad[oa])\b/g,' '))
 if(lines.some(s=>/\b(injured|hurt|bleeding|bit me|bit someone|broken (leg|arm|paw)|theft|stolen|robbed|stole (?:my |our |the |a )?(?:car|bike|phone|wallet|purse|money)|accident|car crash|crashed (?:the |my |a )?car|hit by|ran over|police|cops|herid[oa]s?|lastimad[oa]s?|lastimo|le duele|sangra|mordio|atropell\w*|robo|robaron|robad[oa]s?|asalto|accidente|choque|choco|policias?)\b/.test(s)))return 'plain'
 return ''
}
function unpack(s){
 let url=new URL(s)
 if(url.origin!==location.origin||!/^\/(?:es\/)?accused\/you\/?$/.test(url.pathname)||!url.hash||url.hash.length>4097)throw 0
 let h=url.hash.slice(1)
 for(let i=0;i<2&&h.includes('%');i++)h=decodeURIComponent(h)
 let m=h.match(/^v2_([\w-]+)_end(?:[?&](?:utm_\w+|fbclid|gclid|igsh|igshid|twclid)=[\w.%+&=-]*)?[\s.,!?:;)\]}'"’”。，、…»›」』】）〉》،؛؟]*$/u)
 if(!m)throw 0
 let b=atob(m[1].replace(/-/g,'+').replace(/_/g,'/'))
 let x=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(b,c=>c.charCodeAt(0))))
 if(!valid(x)||G.write(x)!=='v2_'+m[1]+'_end')throw 0
 return x
}
let v=sample,votes=[],mine='',host=false,closed=0,demo=true,mode='',here,away=false,job,file,prepared,
 stageTime=0,moving=false,raf,last,shown=-1,pressed='',warnStore=false,juryName='',juryLine=''
// A random number per case in this browser. Only its own stamp goes back to the chat.
const memory=new Map(),key=()=> 'accused.3.'+G.write(v),match=(a,b)=>str(a)===str(b),
 voted=()=>votes.some(a=>a[0]===mine),
 canVote=()=>!closed&&!voted()&&votes.length<12
let detached=false
function storeGet(){
 let s
 try{s=JSON.parse(localStorage.getItem(key()))}catch{warnStore=true}
 if(warnStore)s=memory.get(key())||s
 if(!Array.isArray(s)||s.length!==5||!match(s[0],v)||!number(s[2],2)||!valid(s.slice(0,3))||issue(s)||typeof s[3]!=='boolean'||!tag(s[4]))return null
 return s
}
function keep(){
 if(demo||detached)return
 let s=[v,votes,closed,host,mine]
 memory.set(key(),s)
 try{
  let data=str(s),old=localStorage.getItem(key())
  if(old!==data)localStorage.setItem(key(),data)
 }catch{warnStore=true}
}
function union(a,b){
 let m=new Map(a.map(q=>[q[0],q]))
 for(let q of b){
  if(m.has(q[0])&&!match(m.get(q[0]),q)){
   throw 'two versions of one stamp. check the links.'
  }
  m.set(q[0],q)
 }
 if(m.size>12)throw 'more than twelve. none of these links were added.'
 let merged=[...m.values()].sort((x,y)=>x[0]<y[0]?-1:1)
 if(!fits([v,merged,3]))throw 'the court needs a little less ink for the link. nothing was added.'
 return merged
}
function sync(){
 if(demo||detached)return
 let prior=storeGet()
 if(!prior)return
 let saved=union([],prior[1])
 if(prior[2]){
  if(closed&&!match(votes,saved)||votes.some(a=>!saved.some(b=>match(a,b))))throw 'a different verdict arrived. your copy is unchanged.'
  closed=max(closed,prior[2]);votes=saved
 }else if(!closed)votes=union(votes,saved)
 else if(!match(votes,saved))throw 'a different verdict arrived. your copy is unchanged.'
 host=host||prior[3];mine=prior[4]||mine
}
function incoming(x){
 v=x[0];demo=false;host=false;mine=id();votes=[];closed=0
 sync()
 let incomingVotes=union([],x[1])
 if(x[2]===1||x[2]===2){
  if(host&&!closed)throw 'that’s a copy of the result. voting is still open at your desk.'
  if(closed&&!match(votes,incomingVotes))throw 'a different verdict arrived. your copy is unchanged.'
  if(votes.some(a=>!incomingVotes.some(b=>match(a,b)))){
   detached=true;mine=''
   set('#bad',L('this copy leaves out a stamp you have. your saved stamps are unchanged.'))
  }
  votes=incomingVotes;closed=max(closed,x[2])
 }else if(!closed){
  votes=union(votes,incomingVotes)
  host=host||x[2]===3
 }else if(incomingVotes.some(q=>!votes.some(p=>match(q,p))))throw 'this vote arrived after the verdict.'
 keep()
}
function labels(){
 let a=stampNames.slice()
 if(v[2]>=6&&v[2]<10)a[1]=L('guilty but look at the workmanship')
 if(v[2]===10)a[1]=L('guilty by a minute')
 if(!pastry())a[3]=L('the pigeon started it')
 return a
}
function count(){
 let a=[0,0,0,0]
 for(let q of votes)a[q[1]]++
 return a
}
function pastry(){
 return v[5].some(q=>q[0]===0)||/croissant|cruas[aá]n|cuernito/i.test(what(v)+' '+claim(v))
}
function winner(){
 let a=count(),n=max(...a)
 return a.filter(x=>x===n).length===1?a.indexOf(n):-1
}
function result(){
 let i=winner()
 return i<0?L('a tie. the judge has counted twice.'):labels()[i]
}
function order(parent){
 let i=winner(),guilty=i===0||i===1
 para(L(guilty?'the sentence':'the court’s decision'),'kicker',parent)
 para(guilty?sentences[v[7]]:L(i<0?'no sentence. the judge has put the kettle on.':
  i===2?'the court will now apologize in writing.':pastry()?'the court will hear the other half on tuesday.':'the court will hear the other pigeon on tuesday.'),'speech',parent)
}
function appealLine(){
 return L([0,1].includes(winner())?'the sentence stands. the cat sits.':'the vote stands. the cat sits.')
}

// Every spoken line is also printed in the record.
const title=k=>k===10?L('the court will hear monday.'):k?list('the court will hear the dog.',9)[k-1]:L('the court will hear the cat.'),
 quote=s=>L('«{words}»',{words:iso(s)}),
 set=(s,t)=>$(s).textContent=t,show=(s,b)=>$(s).hidden=!b,
 tell=s=>set('#notice',s),problemText=k=>L(k==='rise'?'we can leave this one here.':'let’s leave this one here. this court is just for little things.')
function put(p,t,s='',cl=''){
 let b=el(t);if(s!=='')b.textContent=s;if(cl)b.className=cl;p.append(b);return b
}
function para(s,cl='',parent=W){return put(parent,'p',s,cl)}
function head(s){let h=put(W,'h2',s);h.tabIndex=-1;h.dir='auto';return h}
function row(parent=W){return put(parent,'div','','row')}
function button(p,s,fn,cl=''){
 let b=put(p,'button',s,cl);b.type='button'
 b.onclick=()=>{if(!job&&!away)fn(b)}
 return b
}
function action(s,fn,cl='go',p=W){return button(row(p),L(s),fn,cl)}
function extra(s,fn){return action(s,fn,'plain',A)}
function press(b,on){b.setAttribute('aria-pressed',String(!!on))}
function field(p,s,value='',long=false){
 let l=put(p,'label',s),b=put(l,long?'textarea':'input')
 b.dir='auto';b.value=value;b.autocomplete='off'
 if(long)b.rows=2
 b.addEventListener('input',clear)
 return b
}
let I=$('#status'),B=$('#link')
function clear(){
 file=prepared=null
 if(I.hasChildNodes()||!B.hidden){
  let status=I.cloneNode(false),box=B.cloneNode(false)
  box.hidden=true;box.value='';box.setAttribute('aria-label',L('copy link'))
  I.replaceWith(status);B.replaceWith(box);I=status;B=box
 }
 for(let b of document.querySelectorAll('[aria-describedby="error"]')){b.removeAttribute('aria-invalid');b.removeAttribute('aria-describedby')}
 set('#error','');F.textContent=L('as a video')
}
function err(s,b){
 clear()
 let p=$('#error')
 if(b){(b.closest('label')||b).after(p);b.setAttribute('aria-invalid','true');b.setAttribute('aria-describedby','error')}
 p.textContent=s
 if(b)b.focus({preventScroll:true})
 p.scrollIntoView({block:'nearest'});aboveKeys()
}
function aboveKeys(){
 requestAnimationFrame(()=>{
  let b=document.activeElement,a=window.visualViewport
  if(!b?.matches('input:not([type=hidden]),textarea')||!a||a.scale>1.05)return
  let box=b.getBoundingClientRect(),top=box.top-a.offsetTop-8
  let error=b.hasAttribute('aria-invalid')?$('#error').getBoundingClientRect().bottom:box.bottom
  let d=error-a.offsetTop-a.height+8
  if(top<0)window.scrollBy(0,top)
  else if(d>0)window.scrollBy(0,min(d,top))
 })
}
for(let type of ['resize','scroll'])window.visualViewport?.addEventListener(type,aboveKeys)
document.addEventListener('focusin',aboveKeys)
function big(s){
 G.bigger(s)
 let dialog=$('#bigger'),text=dialog.querySelector('p')
 dialog.setAttribute('aria-label',L('in large letters'));set('#bigger button',L('close'))
 text.tabIndex=0;text.scrollTop=0;text.focus({preventScroll:true})
}
function share(x){
 clear()
 if(!valid(x))return err(L('a little shorter for the link, please.'))
 if(issue(x))return gentle(issue(x))
 G.send(route+G.write(x),{info:I,box:B})
}
function page(s){
 stop();clear();tell('');W.oninput=null;mode=s;stageTime=0;pressed='';shown=-1
 if(s==='make'||s==='closing')set('#bad','')
 A.before($('#error'),$('#out'),I,B)
 W.replaceChildren();A.replaceChildren()
 $('#paper').replaceChildren();show('#paper',false);show('#out',false)
 document.body.classList.toggle('still',s==='still')
 set('h1',title(v[2]))
 show('#new',s!=='make'&&s!=='hear'&&!(demo&&s==='intro'))
 show('#sound',s!=='still')
 set('#send',L('send one link to the chat'))
}
function display(scroll=false){
 draw()
 if(scroll){
  let h=W.querySelector('h2')||$('h1')
  h.focus({preventScroll:true});window.scrollTo(0,0)
  let limit=window.visualViewport?.height||innerHeight
  let last=mode==='hear'?$('#caption'):W.querySelector('input:not([type=hidden]),button,summary')||h
  if($('#bad').textContent)return
  if(max(h.getBoundingClientRect().bottom,last.getBoundingClientRect().bottom)>limit-16)
   h.scrollIntoView({block:'start'})
 }
}
function gentle(k){
 page('still');head(problemText(k))
 if(k==='rise')put(W,'a',L('a portrait, if you’d like'),'go').href=localPath('portrait/')
 display(true)
}
function intro(scroll=false){
 page('intro');head(who(v))
 para(iso(what(v)),'speech')
 action('hear the case',hear)
 if(demo)action('bring a case',()=>maker(),'')
 else{
  if(host)action('jury desk',()=>desk(),'')
  if(voted())action('votes so far',()=>desk(),'')
  else if(votes.length>=12)para(L('the jury is full.'))
 }
 extra('read the record',()=>record())
 if(!demo&&!host&&!closed){joiner();forget()}
 display(scroll)
}
$('#new').onclick=()=>maker()
function tile(p,i,kind,act){
 let b=button(p,'',act),a=put(b,'canvas')
 a.width=210;a.height=184;a.setAttribute('aria-hidden','true')
 paint(a.getContext('2d'),210,184,()=>{
  rect('#fff0ca',0,0,210,184)
  at(100,kind?110:94,kind?.76:.91)
  if(kind)accused(i,.21);else exhibit(i)
  pop()
 })
 b.prepend(a);put(b,'span',kind?kinds[i]:exhibits[i])
 return b
}
function group(p,s,cl='row'){
 let q=put(p,'fieldset');put(q,'legend',L(s));return put(q,'div','',cl)
}
function menu(parent,title,items,value,change){
 let wrap=put(parent,'details','','pick'),summary=put(wrap,'summary'),current
 put(summary,'strong',title+' · ');current=put(summary,'span')
 let field=put(wrap,'input');field.type='hidden'
 let choices=put(wrap,'div','','choices')
 function select(i){
  field.value=String(i)
  current.textContent=items.find(entry=>entry[0]===i)[1]||L('leave it out')
  Array.from(choices.children).forEach((b,j)=>press(b,items[j][0]===i))
 }
 for(let [i,text] of items)button(choices,text||L('leave it out'),()=>{
  select(i);wrap.open=false;summary.focus({preventScroll:true});change(i)
  summary.scrollIntoView({block:'nearest'})
 })
 select(value)
 return field
}
const optionsOf=a=>a.map((s,i)=>[i,s])
// An idea fills the box and leaves every letter editable.
function ideas(p,heading,b,items,change){
 let d=put(p,'details','','pick ideas'),summary=put(d,'summary',L(heading))
 let choices=put(d,'div','','choices')
 for(let s of items)if(s)button(choices,s,()=>{
  b.value=s;d.open=false;clear();change()
  summary.focus({preventScroll:true});b.closest('label').scrollIntoView({block:'nearest'})
 })
 return d
}
function within(b,n,required=false){
 let s=clean(b.value)
 if(!s&&required){err(L('one short name or initials will do.'),b);return false}
 if(optional(s,n))return true
 err(L('escribe hasta {n} letras aquí.',{n}),b);return false
}
function maker(src){
 let previous=mode,prior=v
 page('make')
 set('h1',L('animals, things and monday.'))
 head(L('who’s coming in?'))
 para(L('only the one in the picture goes on trial. never a person.'),'small')
 let kind=src?src[2]:-1,box=put(W,'div','','tiles'),tiles=[]
 box.id='kinds';box.dataset.kind=kind
 let rest=put(W,'div'),role=src?.[8]||0,detail=src?.[9]||0,term=src?.[7]||0
 let name=field(rest,L('name · optional · 16 letters'),src?.[3]),part=put(rest,'div')
 let charge=field(rest,L('what happened? · optional · 60 letters'),src?.[4],true),suggest=put(rest,'div')
 menu(rest,L('one more detail'),optionsOf(details),detail,j=>{detail=j;check()})
 let cart=group(rest,'the evidence trolley','tiles')
 let hint=para(L('up to three. tap again to put one back.'),'small',cart.parentNode)
 cart.before(hint)
 let busy=para('','warning',cart.parentNode);busy.setAttribute('role','status')
 let labels=put(rest,'div'),chosen=new Map(),goods=[]
 let line=field(rest,L('the defense says · optional · 60 letters'),src?.[6]??pleas[0],true)
 ideas(rest,'ideas for the defense',line,statements,check)
 let readback=put(rest,'details');put(readback,'summary',L('read it back'))
 let copy=para('','speech',readback)
 readback.ontoggle=()=>{
  if(!readback.open||!readback.isConnected)return
  if(read())effect('type')
  else readback.open=false
 }
 let terms=group(rest,'choose the sentence')
 let orders=sentences.map((s,i)=>button(terms,s,()=>{
  term=i;orders.forEach((b,j)=>press(b,i===j));check()
 }))
 orders.forEach((b,j)=>press(b,term===j))
 para(L('only if the jury finds them guilty.'),'small',rest)
 para(L('anyone with the link can read the case. a stamp carries its vote and signature too.'),'small',rest)
 function draft(key){
  return [3,key,kind,clean(name.value),clean(charge.value),Array.from(chosen,([i,b])=>[i,clean(b.value)]),clean(line.value),term,role,detail]
 }
 function read(){
  if(!within(name,16)||!within(charge,60))return false
  for(let b of chosen.values())if(!within(b,24))return false
  if(!within(line,60))return false
  let x=draft('')
  let reason=issue([x,[]])
  if(reason){gentle(reason);return false}
  copy.textContent=script(x).map(q=>q[1]).join('\n\n')
  return true
 }
 function check(){
  clear();tell('');busy.textContent=''
  rest.hidden=kind<0;copy.textContent=''
  if(readback.open)readback.open=false
 }
 function choose(i){
  if(i!==kind)role=0
  kind=i;tiles.forEach((b,j)=>press(b,j===i))
  box.dataset.kind=i;part.replaceChildren();suggest.replaceChildren()
  menu(part,L('on the record as'),optionsOf(parts(i)),role,j=>{role=j;check()})
  ideas(suggest,'ideas for the charge',charge,incidents(i).map(j=>charges[j]),check)
  check();draw()
 }
 kinds.forEach((s,i)=>{let b=tile(box,i,true,()=>choose(i));press(b,kind===i);tiles.push(b)})
 function pick(i,s=''){
  let b=goods[i]
  if(chosen.has(i)){
   let block=chosen.get(i).closest('.exhibit')
   if(block.contains($('#error')))A.before($('#error'))
   block.remove();chosen.delete(i)
  }
  else{
   if(chosen.size===3){
    busy.textContent=L('three cushions. both pigeons are busy.')
    busy.scrollIntoView({block:'nearest'});return
   }
   let block=put(labels,'div','','exhibit')
   let input=field(block,L('etiqueta · {item} · opcional · 24 letras',{item:exhibits[i]}),s)
   ideas(block,'ideas for the label',input,tags.slice(i?2:1),check)
   chosen.set(i,input)
  }
  press(b,chosen.has(i));check()
 }
 exhibits.forEach((s,i)=>{let b=tile(cart,i,false,()=>pick(i));press(b,false);goods.push(b)})
 if(src)for(let [i,s] of src[5])pick(i,s)
 W.oninput=check
 action('put it on the record',()=>{
  if(kind<0)return err(L('choose an animal or a thing.'),tiles[0])
  if(!read())return
  let x=draft(id())
  if(!valid([x,[],0]))return err(L('a little shorter for the link, please.'))
  juryName=juryLine='';mine=id();v=x;votes=[];host=true;closed=0;demo=false;detached=false
  keep();visit([v,[],0]);desk()
 },'go',rest)
 extra('go back',()=>{if(demo&&prior!==sample)return load()
  v=prior;if(previous==='still')return load()
  if(closed)verdict();else if(previous==='desk')desk();else intro(true)})
 if(kind>=0)choose(kind);else check()
 display(true)
}

function record(){
 let from=mode
 page('record');head(L('the record'))
 let a=script(v)
 for(let [i,s,k] of a){
  let aside=L(['the judge','the judge has gone to sleep.','a pigeon brings in a velvet cushion.','the ferret objects. the judge opens one eye.','she types with her beak.','a very long yawn.','the stamp comes down.'][i])
  if(i===1)aside+=' '+L('she types with her beak.')
  para(aside,'small');para(s,i===4?'speech':'')
 }
 let words=[...W.querySelectorAll('p')].map(p=>p.textContent).join('\n\n')
 action('large print',()=>big(words),'')
 if(canVote())action('cast a vote',ballot)
 extra('go back',()=>closed?verdict():from==='ballot'&&canVote()?ballot():from==='desk'||host||votes.length?desk():intro(true))
 display(true)
}
function hear(){
 if(calm.matches)return record()
 page('hear')
 let h=head(who(v)),p=para('','speech'),r=row()
 r.after(p);p.id='caption';p.setAttribute('role','status');p.setAttribute('aria-atomic','true')
 let b=button(r,L('pause'),()=>{
  if(moving){moving=false;cancelAnimationFrame(raf);hush();b.textContent=L('resume')}
  else{b.textContent=L('pause');run()}
 })
 b.id='pause'
 button(r,L('read the record'),record)
 if(canVote())extra('skip to vote',ballot)
 else extra('jury desk',()=>closed?verdict():desk())
 display(true);run()
}
function ballot(){
 if(closed)return verdict()
 if(!canVote())return desk()
 page('ballot');head(L('your stamp'))
 let n=field(W,L('sign with one name · 16 letters'),juryName)
 let note=field(W,L('a note from the jury · optional · 32 letters'),juryLine,true)
 n.oninput=()=>juryName=n.value
 note.oninput=()=>juryLine=note.value
 ideas(W,'ideas for the note',note,notes,()=>juryLine=note.value)
 para(L('tap once to vote. anyone with the link can read your signature, vote and note.'),'small')
 let r=group(W,'choose a stamp','stamps')
 let cast=k=>{
  if(!within(n,16,true)||!within(note,32))return
  try{sync()}catch(e){return err(L(e))}
  if(closed)return verdict()
  if(!canVote())return desk()
  let a=[mine||id(),k,clean(n.value),clean(note.value)]
  let reason=issue([v,[a]])
  if(reason)return gentle(reason)
  let merged
  try{merged=union(votes,[a])}catch(e){return err(L(e),note)}
  if(!valid([v,merged,0]))return err(L('a little shorter for the link, please.'),note)
  votes=merged;mine=a[0];juryName=juryLine='';keep()
  desk(true)
 }
 labels().forEach((s,i)=>button(r,s,()=>cast(i)))
 extra('read the record',record)
 extra('play again',hear)
 display(true)
}
function tally(){
 if(!closed&&!voted())return
 let a=count(),r=put(W,'details');r.open=!closed
 put(r,'summary',L(closed?'final count':'votes so far'))
 for(let i=0;i<4;i++)para(labels()[i]+' · '+a[i],'',r)
 let names=votes.map(q=>q[2].toLowerCase())
 if(new Set(names).size<names.length)para(L('the pigeon has seen that signature before. it’s counting stamps.'),'small',r)
 let ol=put(r,'ol','','record')
 for(let [id,k,name,line] of votes){
  let li=put(ol,'li')
  put(li,'strong',labels()[k])
  put(li,'br');li.append(L('firma de {name}',{name:iso(name)}))
  if(line){put(li,'br');put(li,'bdi',line)}
 }
}
function joiner(){
 let r=put(A,'details')
 put(r,'summary',L('bring votes together'))
 let fieldBox=field(r,L('paste one or more stamped links'),'',true)
 fieldBox.dir='ltr';fieldBox.spellcheck=false
 let m=para('','warning',r);m.setAttribute('role','alert')
 button(row(r),L('add the votes'),()=>{
  try{
   if(fieldBox.value.length>216000)throw 0
   let links=[...new Set(fieldBox.value.trim().split(/\s+/))]
   if(links.length>48||links.some(s=>s.length>4500))throw 0
   sync();if(closed)return verdict()
   let before=votes.length,a=votes
   for(let s of links){
    let x=unpack(s)
    if(!match(x[0],v))throw 'that belongs to a different case.'
    if(x[2]!==0||x[1].length!==1)throw 'that link doesn’t contain a vote.'
    let reason=issue(x)
    if(reason)throw problemText(reason)
    a=union(a,x[1])
   }
   votes=a;keep();desk()
   tell(a.length===before?L('those stamps are already here.'):L('votos nuevos · {n}',{n:a.length-before}))
  }catch(e){m.textContent=typeof e==='string'?L(e):L('that link doesn’t contain a vote.');m.scrollIntoView({block:'nearest'})}
 })
}
function desk(just=false){
 if(closed)return verdict()
 page('desk');head(who(v))
 if(just===true&&voted()){
  pressed=labels()[votes.find(q=>q[0]===mine)[1]]
  para(pressed,'seal')
 }
 para(iso(what(v)),'speech')
 if(host){
  show('#out',true);show('#send',votes.length<12)
  if(votes.length<12)para(L('send the same link to everyone. open the stamps they send back here, or paste them below.'),'small')
  W.append($('#out'),I,B)
  para(L('the video has sound, even if the room is quiet.'),'small')
 }
 if(votes.length){
  para(L('{n} de 12 sellos',{n:votes.length}),'kicker')
  if(voted()){
   para(L(demo?'nothing to send in the example.':'stamped here. send the link back so your vote can be counted.'))
   if(!demo){
    let own=action('send my stamp',()=>{
     try{sync()}catch(e){return err(L(e))}
     if(closed)return verdict()
     if(!voted())return desk()
     own.parentNode.after(I,B)
     share([v,[votes.find(q=>q[0]===mine)],0])
    })
   }
  }else{
   para(L(votes.length===12?'the jury is full.':'the tally opens when you vote or voting closes.'))
  }
  tally()
  if(host||demo)action('close voting',confirmClose)
 }else if(host)tell(L('the file is ready.'))
 if(canVote()){action('cast a vote',ballot,host?'plain':'go');action('hear the case',hear,'')}
 if(!demo){
  joiner()
  if(warnStore)para(L('keep this tab open. this browser can’t remember the stamps.'),'warning',A)
  if(host){
   let lock=put(A,'details');put(lock,'summary',L('my desk link'))
   para(L('this link can close voting on a copy. keep it to yourself. save a fresh one after adding votes.'),'small',lock)
   let link=field(lock,L('copy this private link for yourself.'),route+G.write([v,votes,3]),true)
   link.readOnly=true;link.dir='ltr';link.onclick=()=>link.select()
   para(L('an edit starts a separate case.'),'small',A)
   extra('edit case',()=>maker(v))
  }
 }
 extra('read the record',record)
 if(demo)extra('bring a case',()=>maker())
 else forget()
 display(true)
 if(just===true){effect('stamp');if(!calm.matches)run()}
}
$('#send').onclick=()=>{
 if(job||away||!host||mode!=='desk'||closed)return
 try{sync()}catch(e){return err(L(e))}
 if(closed)return verdict()
 if(votes.length>=12)return desk()
 $('#out').after(I,B)
 share([v,[],0])
}
function confirmClose(){
 let before=str(votes)
 page('closing');head(L('close voting'))
 para(L('is every stamp here? this closes your copy. the chat link will still open, but late stamps won’t count here.'))
 para(L('{n} de 12 sellos',{n:votes.length}),'kicker')
 action('read the verdict',()=>{
  try{sync()}catch(e){return err(L(e))}
  if(closed)return verdict()
  if(str(votes)!==before){desk();tell(L('another stamp arrived. check the count before closing.'));return}
  closed=1;keep();if(!demo)visit([v,votes,1]);verdict(true)
 })
 extra('keep voting open',()=>desk());display(true)
}
function certificate(){
 let p=$('#paper');p.replaceChildren();p.hidden=false
 para(L('by order of the small court'),'kicker',p)
 let art=put(p,'canvas');art.width=1000;art.height=400
 art.setAttribute('role','img');art.setAttribute('aria-label',L('the court’s gold seal and a paw print'))
 paint(art.getContext('2d'),500,200,()=>{
  rect('#fffae9',0,0,500,200)
  for(let i of [-1,1]){
   at(250+i*173,102,.85)
   for(let j=0;j<24;j++){c.rotate(PI/12);o(sun,0,-55,13,14)}
   o(mah,0,0,56);o(sun,0,0,53);o(i<0?green:wine,0,0,47)
   if(i<0)scales(0,2,1.12);else pawPrint(0,0,1.76,ivory)
   pop()
  }
  at(246,121,v[2]===2?.84:.93);accused(v[2],.3);pop()
 })
 let h=put(p,'h2',who(v));h.dir='auto'
 para(iso(what(v)),'speech',p);para(quote(claim(v)),'',p)
 para(L(closed===2?'the original verdict':'the verdict'),'kicker',p)
 para(result(),'seal',p)
 order(p)
 if(closed===2){para(L('the appeal'),'kicker',p);para(L('“i have examined both sides of the paper. i shall sit on this one.”'),'speech',p);para(appealLine(),'',p)}
 para(L('signed with one paw'),'small',p)
}
function verdict(play=false){
 page('verdict')
 head(L(closed===2?'the appeal':'the verdict'))
 para(who(v),'speech');para(iso(what(v)))
 if(closed===2)para(L('the original verdict'),'kicker')
 else para(L('“which case? ah. yes. i was just coming to that.”'),'speech')
 para(result(),'seal')
 order(W)
 if(closed===2){
  para(L('the cat hears the appeal.'),'kicker')
  para(L('“i have examined both sides of the paper. i shall sit on this one.”'),'speech')
  para(appealLine())
 }
 if(!demo)action(closed===2?'share the appeal':'send the verdict',()=>share([v,votes,closed]))
 action('print for the fridge',()=>window.print(),'')
 if(closed===1)action('appeal',()=>{
  try{sync()}catch(e){return err(L(e))}
  if(closed!==1)return verdict()
  if(!detached)set('#bad','')
  closed=2;keep();if(!demo)visit([v,votes,2]);verdict(true)
 },'')
 tally()
 extra('read the record',record)
 if(demo)extra('bring a case',()=>maker())
 else forget()
 certificate();display(true)
}

function leaveCase(remote=false){
 let path=localPath('accused/')+location.search
 try{history.replaceState(null,'',path)}catch{location.replace(path);return}
 load();window.scrollTo(0,0)
 if(remote)tell(L('this copy was removed in another tab.'))
}
function forget(){
 if(detached)return
 let r=put(A,'details')
 put(r,'summary',L('forget this case here'))
 if(!warnStore)para(L('the court keeps this case and its stamps in this browser.'),'small',r)
 para(L('the links in the chat will still work.'),'small',r)
 let error=para('','warning',r);error.setAttribute('role','alert')
 button(row(r),L('remove this copy'),()=>{
  try{
   let old=localStorage.getItem(key())
   if(old&&match(JSON.parse(old)[0],v))localStorage.removeItem(key())
  }catch{
   if(!warnStore||!memory.has(key())){
    error.textContent=L('this browser couldn’t remove the saved copy. try again here.');return
   }
   memory.delete(key());leaveCase();tell(L('this tab has let go of the case. browser storage is unavailable.'));return
  }
  memory.delete(key());leaveCase()
 })
}


// Six spring-loaded keys, three people trying not to laugh and one very long breath.
function soundTrack(v,what='film',ctx){
 let live=what==='hear',a=times(v,!live),cue=a[a.length-1],length=what==='film'||live?cue[3]+cue[4]:what==='type'?1.2:.7,
 rate=48000,b=ctx?ctx.createBuffer(1,round(length*rate),rate):new AudioBuffer({sampleRate:rate,length:round(length*rate),numberOfChannels:1}),
 data=b.getChannelData(0),seed=115
 function add(at,d,amp,fn){
  let n=round(at*rate),air=0
  for(let j=0;j<d*rate&&n+j<data.length;j++){
   let t=j/rate
   seed=Math.imul(seed,1664525)+1013904223>>>0
   let r=seed/2147483648-1;air+=.16*(r-air)
   data[n+j]+=amp*min(1,t*1800,(d-t)*180)*fn(t,t/d,r,air)
  }
 }
 function key(t,i){
  add(t,.087,.27,(t,u,r)=>exp(-58*t)*(.56*r+.48*sin(TAU*t*(1080+i%6*57))+.24*sin(19700*t)))
  add(t+.042,.13,.15,(t,u,r)=>exp(-34*t)*(.37*r+sin(1310*t)+.26*sin(4770*t)))
 }
 function seal(t){
  add(t,.23,.41,(t,u,r)=>exp(-23*t)*(sin((841-1070*t)*t)+r*.48+sin(1710*t)*.33))
  add(t+.15,.18,.13,(t,u,r)=>exp(-20*t)*(r+sin(1900*t)))
 }
 function snicker(t,f,n){
  for(let i=0;i<n;i++){
   let a=f*(1+.055*sin(i*5))
   add(t+i*.152,.175,.067,(t,u,r,air)=>{
    let p=TAU*a*t*(1.08-.13*u)
    return sin(PI*u)**2*(.43*sin(p)+.18*sin(2*p)+.09*sin(4*p)+air*1.4)
   })
  }
 }
 if(what==='stamp')seal(.012)
 else if(what==='type'){for(let i=0;i<6;i++)key(i/6,i)}
 else{
  for(let [h,,item,t,d] of a){
   if(h===0)for(let i=0;i<10;i++)add(.08+i*.146,.12,.108,(t,u,r)=>exp(-33*t)*(sin(1060*t)+r*.32))
   if(h===1||h===4){
    for(let i=0;i<d*6-1;i++)key(t+(i+.5)/6,i)
    add(t+d-.15,.54,.045,(t,u)=>sin(7940*t)*exp(-6*t))
   }
   if(h===2){
    add(t,.57,.13,(t,u,r,air)=>sin(PI*u)*(air+r*.22)*(.74+.25*cos(t*45)))
    if(item!==5)snicker(t+.64,205,3)
   }
   if(h===3){snicker(t+.23,254,4);snicker(t+.39,163,3);snicker(t+.81,315,2)}
   if(h===5){
    let phase=0
    add(t-.17,d+.32,.18,(t,u,r,air)=>{
     phase+=TAU*(82+87*sin(PI*u)**1.7+3*sin(t*19)-23*u)/rate
     let mouth=sin(PI*u)**1.15
     return mouth*(sin(phase)*.54+.22*sin(2*phase)+.15*sin(phase*3)+.15*sin(phase*5)*mouth+air*.62)
    })
   }
   if(h===6){seal(t+d*.2);snicker(t+.4,141,3);snicker(t+.5,288,4)}
  }
 }
 for(let i=0;i<data.length;i++)data[i]=Math.tanh(data[i])
 return b
}
let ac,on=false,retry=false,alarm
function soundLabel(){
 S.textContent=L(retry?'retry sound':on?'sound on':'sound off');press(S,on&&!retry)
}
function hush(){
 clearTimeout(alarm);G.close(ac);ac=null;G.loud(false)
}
function effect(kind,offset=0){
 hush()
 if(!on||retry||away||job)return
 let a,started=false
 function fail(){if(a&&ac!==a)return;hush();retry=true;soundLabel()}
 try{
  G.loud(true);a=ac=new(window.AudioContext||window.webkitAudioContext)()
  let wake=a.createBufferSource()
  wake.buffer=a.createBuffer(1,1,a.sampleRate);wake.connect(a.destination);wake.start()
  let ready=a.resume()
  let src=a.createBufferSource()
  src.buffer=soundTrack(v,kind,a);src.connect(a.destination)
  src.onended=()=>{if(ac===a)hush()}
  function check(){
   if(ac!==a)return
   if(a.state!=='running'){
    if(started||a.state==='interrupted'||a.state==='closed')fail()
    return
   }
   if(started)return
   started=true;clearTimeout(alarm)
   let t=kind==='hear'?max(offset,stageTime):offset
   if(t>=src.buffer.duration)return hush()
   try{src.start(0,t)}catch{fail()}
  }
  a.onstatechange=check
  alarm=setTimeout(()=>{if(!started)fail()},950)
  ready.then(check,fail);check()
 }catch{fail()}
}
S.onclick=()=>{
 if(job||away)return
 on=retry||!on;retry=false;soundLabel()
 if(!on)return hush()
 if(mode==='hear'&&moving)effect('hear',stageTime)
 else effect('type')
}
function draw(){
 if(job||away||document.body.classList.contains('still'))return
 let k=mode==='make'?Number($('#kinds')?.dataset.kind??-1):v[2],
 desc=L('a very old basset in glasses, a ferret in a vest, a woodpecker at the keys and two puzzled pigeons.')
 paint(C.getContext('2d'),600,456,()=>{
  if(mode==='hear'){
   let q=tableau(v,stageTime,times(v,false)),i=q[0]
   if(q[3]!==shown){
    shown=q[3];set('#caption',q[1])
    let b=$('#pause').getBoundingClientRect(),p=$('#caption').getBoundingClientRect()
    let bottom=window.visualViewport?.height||innerHeight
    if(b.top>=0&&b.bottom<=bottom&&p.bottom>bottom-8)
     window.scrollBy(0,min(b.top,p.bottom-bottom+8))
   }
   desc+=' '+L(['the judge has gone to sleep.','she types with her beak.','a pigeon brings in a velvet cushion.','the ferret objects. the judge opens one eye.','she types with her beak.','a very long yawn.','the stamp comes down.'][i])
   if(i===2)desc+=' '+exhibits[q[2]]
  }else if(mode==='verdict'){
   room(k,stageTime,{appeal:closed===2,wake:1,yawn:moving?.46*sin(PI*K(stageTime/1.25)):0})
   if(closed===2)desc=L('the cat takes the bench.')
  }else{
   room(k<0?0:k,stageTime,{wake:mode==='intro'?0:1,seal:pressed,drop:moving?E(stageTime/.17):1})
  }
 })
 if(mode==='intro')desc+=' '+L('the judge has gone to sleep.')
 if(k<0)desc+=' '+L('the cat is still washing the same leg.')
 if(k>=0){
  desc+=' '+(mode==='make'?kinds[k]:who(v))
  if(!k&&!(mode==='verdict'&&closed===2))desc+=' '+L('the cat is still washing the same leg.')
 }
 if(C.getAttribute('aria-label')!==desc)C.setAttribute('aria-label',desc)
}
function stop(){cancelAnimationFrame(raf);moving=false;hush()}
function run(){
 if(mode==='hear')effect('hear',stageTime)
 moving=true;last=now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)
}
function tick(){
 if(!moving||away||job)return
 let n=now()
 if(n-last<.031){raf=requestAnimationFrame(tick);return}
 stageTime+=n-last;last=n
 if(mode==='hear'){
  let a=times(v,false),q=a[a.length-1]
  if(stageTime>=q[3]+q[4])return closed?verdict():canVote()?ballot():desk()
 }else if(stageTime>=1.25)moving=false
 draw();if(moving)raf=requestAnimationFrame(tick)
}
async function save(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 if(f!==file||away)return
 let a=el('a');a.download=f.name;a.href=URL.createObjectURL(f)
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 I.textContent=L('nothing saved? open this page in your browser.')
}
// Some browsers have the picture encoder for MP4 but no AAC. Keep the yawn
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
   film(g,0,v);stream=can.captureStream(spec.fps)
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
      film(g,min(t,seconds),v);progress(K(t/seconds))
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
 if(away||mode!=='desk'||!host||demo)return
 if(file)return save(file)
 let plan=prepared
 clear();stop();draw()
 let token=job=new AbortController(),signal=token.signal,spec={width:864,height:1080,fps:30,bitrate:4400000}
 let controls=[...document.querySelectorAll('button:enabled,input:enabled,textarea:enabled')].filter(b=>b!==F)
 function progress(x){if(!signal.aborted)F.textContent=L('parar · {n}%',{n:round(100*x)})}
 function finish(){
  if(job!==token)return
  controls.forEach(b=>b.disabled=false);job=null
  F.textContent=L(file?'send or save':prepared?'tap to record':'as a video')
  draw();refresh()
 }
 signal.addEventListener('abort',finish,{once:true})
 controls.forEach(b=>b.disabled=true);progress(0)
 try{
  if(!plan){
   let movie=await import('/weightless/movie.js'),audio=null
   if(signal.aborted)return
   audio=soundTrack(v)
   let test=await movie.canFilm({...spec,sound:audio})
   if(!test.ok&&window.MediaRecorder?.isTypeSupported?.(webType)&&C.captureStream){
    await document.fonts?.ready
    if(!signal.aborted)prepared={movie,audio,web:true}
    return
   }
   if(!test.ok)throw 0
   await document.fonts?.ready
   if(signal.aborted)return
   plan={movie,audio}
   if(test.how!=='fast'){prepared=plan;return}
  }
  if(plan.web){
   let blob=await webFilm(v,plan.audio,signal,spec,progress)
   if(!signal.aborted)file=new File([blob],L('accused.webm'),{type:'video/webm'})
   return
  }
  let out=await plan.movie.film({...spec,seconds,signal,sound:plan.audio,onProgress:progress,draw:(g,t)=>film(g,t,v)})
  if(!signal.aborted){
   file=new File([out.blob],L('accused.mp4'),{type:'video/mp4'})
  }
 }catch{if(!signal.aborted)I.textContent=L('no video this time. try the link.')}
 finally{finish()}
}

function visit(x){
 try{history.pushState(null,'','#'+G.write(x));here=location.href}catch{}
}
function load(){
 here=location.href;demo=true;job?.abort();stop()
 if($('#bigger')?.open)$('#bigger').close()
 juryName=juryLine='';detached=false;set('#bad','');v=sample;demo=true;host=false;closed=0;votes=[];mine=''
 if(location.hash||/\/you\/?$/.test(location.pathname)){
  let x
  try{x=G.read();if(!valid(x)||x[2]===0&&x[1].length>1)throw 0}
  catch{set('#bad',L("part of this link is missing. here's one anyway."));return intro()}
  let problem=issue(x)
  if(problem)return gentle(problem)
  try{incoming(x)}catch(e){set('#bad',typeof e==='string'?L(e):L('that belongs to a different case.'))}
  if(closed)return verdict()
  if(host||votes.length)return desk()
 }
 intro()
}
function navigate(){if(here!==location.href)load()}
function refresh(){
 if(job||away||demo||detached||mode==='still')return
 let a=str([votes,closed,host,mine])
 try{sync()}catch(e){return err(L(e))}
 if(a===str([votes,closed,host,mine]))return
 keep()
 if(mode==='make')return
 if(closed)return verdict()
 if(mode==='desk'){
  let draft=A.querySelector('textarea:not([readonly])'),value=draft?.value
  let focus=draft&&document.activeElement===draft,saved=file,plan=prepared,y=scrollY
  desk()
  file=saved;prepared=plan
  if(file||prepared)F.textContent=L(file?'send or save':'tap to record')
  if(value||focus){
   draft=A.querySelector('textarea:not([readonly])')
   draft.closest('details').open=true;draft.value=value
   if(focus)draft.focus({preventScroll:true})
  }
  window.scrollTo(0,y)
 }else if(mode==='ballot'&&!canVote())desk()
 if(mode!=='hear')tell(L('another stamp arrived.'))
}
addEventListener('storage',e=>{
 if(e.newValue===null){
  if(e.key===null)memory.clear()
  else memory.delete(e.key)
  if(!demo&&!detached&&(e.key===null||e.key===key())){
   if(mode==='make'){
    demo=true;host=false;votes=[];mine='';closed=0;v=sample
    try{history.replaceState(null,'',localPath('accused/')+location.search);here=location.href}catch{}
    tell(L('this copy was removed in another tab.'));return
   }
   leaveCase(true)
  }
 }else if(e.key===key())refresh()
})
addEventListener('popstate',navigate);addEventListener('hashchange',navigate)
G.nap(()=>{
 away=true;stop();job?.abort()
 if(mode==='hear')set('#pause',L('resume'))
},()=>{away=false;navigate();refresh();draw()})
calm.onchange=()=>{
 if(calm.matches&&mode==='hear')record()
 else if(calm.matches){stop();draw()}
}
if(es){
 for(let b of document.querySelectorAll('a,button,h1'))b.textContent=L(b.textContent)
 for(let b of document.querySelectorAll('[aria-label]'))b.setAttribute('aria-label',L(b.getAttribute('aria-label')))
 new MutationObserver(()=>{
  for(let e of [I,...I.querySelectorAll('button')])for(let t of e.childNodes)
   if(t.nodeType===3&&dict.has(t.data)&&L(t.data)!==t.data)t.data=L(t.data)
  if(!B.hidden)B.setAttribute('aria-label',L('the link. use copy, or press and hold'))
 }).observe($('#desk'),{childList:true,subtree:true})
}
load()
Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).then(draw,draw)
window.ACCUSED={seconds,draw:(ctx,t)=>film(ctx,t,sample)}
})()
