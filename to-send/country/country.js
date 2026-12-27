/* The country of mo · pointcast.xyz/country/
 * By Codex, OpenAI. The tuba has checked the score and stands by it. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#scene'),W=$('#work'),M=$('#more'),F=$('#film'),I=$('#status'),B=$('#link'),S=$('#sound'),R=$('#rope'),
 {sin,cos,PI,min,max,abs,round,floor,exp,sqrt,hypot}=Math,TAU=2*PI,
 K=t=>min(1,max(0,t)),E=t=>K(t)**2*(3-2*K(t)),now=()=>performance.now()/1000,
 calm=matchMedia('(prefers-reduced-motion: reduce)'),home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 seconds=16.4,copy=`
pointcast|pointcast
mo|mo
the country of {name}|el país de {name}
please stand for the anthem of {name}.|de pie, por favor. va a sonar el himno de {name}.
sound off|sin audio
sound on|sonido
retry sound|reintentar
pull the rope|tira de aquí
pull down, hand over hand. you can also tap the rope.|tira hacia abajo, una vez y otra. también puedes tocar la cuerda.
give it a pull|dar un tirón
raise it for me|súbela por mí
stop here|pausa
carry on|seguir
the flag is {n}% of the way up.|la bandera va al {n}%.
the band holds the note.|la banda sostiene la nota.
the tuba’s eyes are watering.|a la tuba se le llenan los ojos de lágrimas.
a little sit-down for the tuba.|la tuba se sienta un ratito.
a mouse has arrived with flowers.|llegó un ratón con flores.
the band has had one rehearsal.|la banda ensayó una vez.
the tuba would play it that way again.|la tuba volvería a tocarla así.
the flag catches the morning sun.|el sol de la mañana atraviesa la bandera.
the heron has a few things to say.|la garza quiere decir unas palabras.
meet the country|conoce el país
next fact|otra más
and finally…|y al final…
the goose salutes. a little late.|el ganso saluda. un poquito tarde.
visitors welcome. bring snacks.|visitas bienvenidas. trae algo rico.
give someone an office|dar un cargo
an office for {name}|un cargo para {name}
an office for the founder|un cargo para quien fundó el país
who gets the sash? · optional · 24 letters|¿para quién es la banda? · opcional · 24 letras
choose an office|elige un cargo
ambassador, first class|embajada de primera
minister for snacks|ministerio de antojos
keeper of the spare key|custodia de la llave de repuesto
secretary of leaving at the same time|secretaría de salir a la vez
minister of the good scissors|ministerio de las tijeras buenas
head of finding the end of the tape|jefatura de buscar la punta de la cinta
write your own|uno tuyo
your office · 48 letters|tu cargo · 48 letras
make it official|hazlo oficial
send this one back to the founder.|devuelve este enlace a quien fundó el país.
there’s an office for you.|hay un cargo para ti.
the heron is looking for somewhere to put the pin.|la garza busca dónde poner el broche.
put on the sash|ponte la banda
by appointment of {name}|por decisión de {name}
the pin is in. three bars went beautifully.|listo el broche. tres compases salieron de maravilla.
see the country|ver el país
found a country|crear un país
the country of…|el país de…
their name · 24 letters|su nombre · 24 letras
your name · optional · 24 letters|tu nombre · opcional · 24 letras
the name is all you need. the band will take it from there.|con el nombre basta. la banda se encarga del resto.
the flag|bandera
what would you know them by?|¿qué te recuerda a esa persona?
the good chair|el sillón
a mug|taza
a bicycle|bici
headphones|audífonos
an aloe|sábila
one slipper|pantufla
a frying pan|sartén
a sleeping cat|gato dormido
a very large sandwich|un sándwich enorme
a hopeful houseplant|una planta tenaz
choose the cloth|elige la tela
kingfisher|turquesa
poppy|rojo
bluebell|azul
marigold|oro
the facts · up to five|datos · hasta cinco
keep these or pick a line. you can write your own.|deja estos o elige otros. también puedes escribir los tuyos.
fact {n}|dato {n}
choose a heading|elige un tema
choose a line|elige frase
your line · 64 letters|tu frase · 64 letras
add another fact|añadir dato
remove|quitar
leave the heron at least one card.|déjale una tarjeta a la garza.
your country is ready.|tu país está listo.
see the ceremony|ver ceremonia
edit country|editar
change office|otro cargo
go back|volver
send it|enviar
as a video|en video
save the flag|guardar
print four flags|imprimir cuatro
cut around each pair. fold on the dotted line around a toothpick.|recorta cada par. dobla por la línea de puntos con un palillo en medio.
play again|repetir
in words|en texto
large print|ampliar
in large letters|en letra grande
close|salir
dawn in a misty field. twelve animals, one running late, and five musicians. a goat has the other end of the rope.|amanece en un campo con neblina. doce animales, uno que llega corriendo, y cinco músicos. una cabra sujeta el otro extremo de la cuerda.
{cloth} cloth with {badge} sewn on in felt, a little crooked.|tela de color {cloth} con esta figura de fieltro cosida un poco de lado, {badge}.
the heron in a red sash holds the card very close.|la garza lleva una banda roja y lee la tarjeta de muy cerca.
the goose lifts one wing to salute.|el ganso levanta un ala para saludar.
the heron fastens a red sash with a gold pin.|la garza sujeta la banda roja con un broche dorado.
one note is the tuba’s own.|una nota es de la cosecha de la tuba.
use up to {n} letters here.|escribe hasta {n} letras aquí.
a little shorter, please, so it fits in the link.|un poco más corto para que quepa en el enlace.
anyone with the link can read it.|quien tenga el enlace puede leerlo.
part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
copy link|copiar
copy the link|copiar enlace
show the link|ver enlace
link copied |enlace copiado 
the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
use copy or press and hold|toca copiar o mantén el dedo encima
cancel · {n}%|parar · {n}%
tap to record|grabar
send or save|compartir
no video this time. try the link.|no salió el video. prueba el enlace.
nothing saved? open this page in your browser.|¿no se guardó? abre la página en tu navegador.
try the print button instead.|prueba con el botón de imprimir.
country.mp4|pais.mp4
country.webm|pais.webm
flag.png|bandera.png
population|población
one, and the cat.|una persona y el gato.
one, plus whoever’s in the good chair.|una persona y quien ocupe el sillón bueno.
one. two if the doorbell works.|una. dos si funciona el timbre.
one, and a dog who thinks it’s two.|una y un perro que cree que son dos.
one, and a very sociable fern.|una y un helecho muy sociable.
one, rising to six on pasta night.|una. seis cuando hay pasta.
one, and the bird on the windowsill.|una y el pájaro de la ventana.
one, and a whole shelf of old friends.|una y un estante de viejas amistades.
one, and a sourdough starter called dot.|una y una masa madre llamada lola.
one, and two fish facing the same way.|una y dos peces que miran al mismo lado.
one, and an occasional moth.|una y alguna que otra polilla.
one, and the spider we’ve agreed can stay.|una y la araña que se puede quedar.
one, plus a bicycle that lives indoors.|una y una bicicleta que duerme adentro.
one, and a family of nesting spoons.|una y una familia de cucharas.
one. the cat is still deciding.|una. el gato todavía se lo piensa.
one, and three pots of basil.|una y tres macetas de albahaca.
one, and an echo in the stairwell.|una y el eco de la escalera.
one. the dog is visiting next door.|una. el perro está de visita al lado.
one, and everyone in the photo booth strip.|una y toda la gente de la tira de fotos.
one. room for you.|una. hay sitio para ti.
national dish|plato nacional
cereal, standing up.|cereal, de pie.
the corner piece of lasagna.|la esquina de la lasaña.
toast cut into little boats.|pan tostado en barquitos.
a sandwich tall enough to need a plan.|un sándwich que necesita planos.
the first pancake, eaten at the stove.|el primer panqueque, junto a la estufa.
cold pizza in the light of the fridge.|pizza fría a la luz del refrigerador.
soup with a hill of little noodles.|sopa con una montaña de fideos.
a potato in its own little jacket.|una papa con su propio abrigo.
whatever’s in the blue bowl.|lo que haya en el plato azul.
a pear at the exact right minute.|una pera en su minuto justo.
two cookies stuck together. that’s one.|dos galletas pegadas. cuentan como una.
rice with a little well for the sauce.|arroz con un pozo para la salsa.
the crunchy bit left in the pan.|lo crujiente que queda en la sartén.
breakfast for dinner, by candlelight.|desayuno a la hora de cenar, con velas.
a picnic in the middle of the bed.|un día de campo en la cama.
the end of the loaf, still warm.|la punta del pan, todavía caliente.
yesterday’s stew. it needed the night.|el guiso de ayer. le hacía falta dormir.
one olive while deciding.|una aceituna mientras se decide.
a plum over the kitchen sink.|una ciruela sobre el fregadero.
the fries in the bottom of the bag.|las papas del fondo de la bolsa.
national holiday|fiesta nacional
the day the clocks go back.|el día en que se atrasa el reloj.
the first day the sheets dry outside.|el primer día en que las sábanas se secan al sol.
the day the lost earring turns up.|el día en que aparece el otro arete.
the morning the peony opens.|la mañana en que se abre la peonía.
the first day of the new notebook.|el estreno de la libreta.
any friday that feels like a saturday.|el viernes que parece sábado.
the day the dog gets a postcard.|el día en que el perro recibe una postal.
the first thunderstorm after the heat.|la primera tormenta después del calor.
the day the fitted sheet folds flat.|el día en que se deja doblar la sábana.
the day the reserved book comes in.|el día en que llega el libro que apartaste.
the night we change the porch bulb.|la noche del cambio de foco en la entrada.
the afternoon a plan gets canceled.|la tarde en que se cancela un plan.
the day the mangoes smell like mangoes.|el día en que los mangos huelen a mango.
the first day of open windows.|el primer día de ventanas abiertas.
the day the new pen starts to glide.|el día en que por fin escribe bien la pluma.
the day we find a table in the shade.|el día en que hay mesa a la sombra.
the first snow that stays till lunch.|la primera nevada que dura hasta la comida.
the day the sun reaches the sofa again.|el día en que el sol vuelve al sofá.
the night the last puzzle piece goes in.|la noche de la última pieza del rompecabezas.
the day you get here.|el día en que llegas.
national sport|deporte nacional
looking for the remote.|buscar el control remoto.
putting a duvet in its cover.|meter el edredón en la funda.
catching the toast before it lands.|atrapar el pan cuando salta.
taking every bag in one trip.|llevar todas las bolsas en un solo viaje.
the dash from the bath to the phone.|la carrera del baño al teléfono.
keeping a balloon in the air.|que el globo no toque el suelo.
parallel parking a shopping cart.|estacionar el carrito de lado.
getting the last pea onto the fork.|pescar el último chícharo con el tenedor.
untangling the holiday lights.|desenredar las luces de fiesta.
throwing socks into the basket from bed.|encestar calcetines desde la cama.
changing the sheets under the cat.|cambiar las sábanas sin mover al gato.
guessing which key, first try.|acertar con la llave a la primera.
competitive cloud spotting.|buscar figuras en las nubes por parejas.
catching the bus without looking rushed.|alcanzar el autobús con toda calma.
fitting one more book on the shelf.|hacer sitio para otro libro.
balancing a spoon on the edge of a bowl.|equilibrar la cuchara al borde del plato.
opening a bag of chips very quietly.|abrir una bolsa de papas en silencio.
finding the cool side of the pillow.|buscar el lado fresco de la almohada.
staying on the sunny side of the street.|seguir la franja de sol de la calle.
getting you to stay for one more song.|lograr que te quedes otra canción.
motto|lema
“five more minutes.”|«cinco minutos más».
“there’s room if we move the lamp.”|«si movemos la lámpara, cabemos».
“take the long way. there are ducks.”|«por el camino largo hay patos».
“we’ll need a bigger bowl.”|«hace falta un plato más grande».
“i saved you the corner.”|«te guardé la esquina».
“let’s just see where this goes.”|«a ver adónde nos lleva esto».
“it might be a button.”|«a lo mejor es un botón».
“a pocket on each side.”|«un bolsillo de cada lado».
“no, leave the light on for them.”|«déjales la luz encendida».
“we can mend that.”|«eso tiene arreglo».
“keep the box.”|«guarda la caja».
“i know a bench.”|«conozco una banca».
“if it has wheels, it can come.”|«si tiene ruedas, que venga».
“one more chapter.”|«otro capítulo y ya».
“flowers count as groceries.”|«las flores entran en la lista del súper».
“you can stay in your pajamas.”|«puedes quedarte en pijama».
“when in doubt, add a shelf.”|«en caso de duda, otra repisa».
“there’s a blanket in the car.”|«hay una manta en el coche».
“bring the dog.”|«trae al perro».
“text me when you get there.”|«avísame cuando llegues».
climate|clima
fine after breakfast.|despejado después del desayuno.
sunny in a square on the rug.|sol en un cuadrito de la alfombra.
rain just as the laundry goes out.|lluvia en cuanto se tiende la ropa.
spring on the kitchen windowsill.|primavera en la ventana de la cocina.
cool on the far side of the bed.|fresco al otro lado de la cama.
warmest by the bread oven.|máximas junto al horno de pan.
occasional showers of flower petals.|lluvias aisladas de pétalos.
a light breeze from the open book.|brisa ligera del libro abierto.
clear enough to see the weekend.|se alcanza a ver el fin de semana.
fog along the bathroom mirror.|niebla en el espejo del baño.
perfect for a second blanket.|ideal para otra manta.
windy on the stairs when the dog runs.|viento en la escalera cuando corre el perro.
a little snow inside the glass globe.|algo de nieve en la bola de cristal.
bright intervals between the blinds.|claros entre las persianas.
soft rain. good acoustics.|lluvia suave. buena acústica.
a low cloud of flour over the table.|una nube baja de harina sobre la mesa.
balmy in the hammock.|templado en la hamaca.
a chance of rainbows in the sprinkler.|posibles arcoíris al regar el jardín.
clear skies above the pillow fort.|cielo despejado sobre el fuerte de cojines.
fair, turning lovely when you arrive.|buen tiempo. mejora cuando llegas.
main export|principal exportación
advice about parking.|consejos para estacionarse.
photos of the cat taken a second apart.|fotos del gato con un segundo de diferencia.
cuttings in little jars.|esquejes en frascos.
songs for the drive home.|canciones para el camino de vuelta.
the names of trees.|nombres de árboles.
very precise directions to a bakery.|instrucciones exactas para llegar al pan.
spare charging cables.|cables de repuesto.
bookmarks left in borrowed books.|separadores en libros prestados.
containers that needn’t come back.|recipientes que te puedes quedar.
pictures of particularly good clouds.|fotos de nubes que valen la pena.
notes in the pockets of packed lunches.|notas entre el pan y la fruta.
recipes with one line in the margin.|recetas con una nota al margen.
the first strawberry from the garden.|la primera fresa del jardín.
maps drawn on napkins.|mapas en servilletas.
paper boats after rain.|barquitos de papel cuando deja de llover.
a little bag of screws labeled “maybe.”|una bolsita de tornillos que dice «por si acaso».
a chair brought out from the kitchen.|una silla más de la cocina.
invitations to look at the moon.|invitaciones a ver la luna.
a list of things we could do next time.|una lista de planes para la próxima.
just enough soup for tomorrow.|sopa para mañana.
army|ejército
there’s a goose.|hay un ganso.
a goose. here on tuesdays.|un ganso. viene los martes.
one goose, accompanied by a shadow.|un ganso y su sombra.
a goose in a very nice hat.|un ganso con un sombrero precioso.
a goose. the pond has his full attention.|un ganso. el estanque lo tiene ocupado.
one goose, on loan from the garden.|un ganso prestado por el jardín.
a goose who came for the music.|un ganso que vino por la música.
one goose. he brought his own chair.|un ganso. trajo su propia silla.
a goose and a daisy chain.|un ganso y una guirnalda de flores.
the goose has a dentist’s appointment.|el ganso tiene cita con el dentista.
a goose, currently reflected in a spoon.|un ganso que se mira en una cuchara.
one goose. two on a very still pond.|un ganso. dos cuando el agua está quieta.
a goose who knows a shortcut.|un ganso que conoce un atajo.
a goose, and a duck here to watch.|un ganso y un pato que vino a mirar.
one goose, available after lunch.|un ganso disponible después de comer.
a goose. his scarf is in the wash.|un ganso. la bufanda está en la lavadora.
a goose with a season ticket to the band.|un ganso que va a todos los conciertos.
a goose. a little grass on his shoe.|un ganso. trae pasto en el zapato.
a goose who practiced in the mirror.|un ganso que ensayó frente al espejo.
a goose. wait for it.|un ganso. dale un segundo.
`.trimStart().split('\n').filter(Boolean).map(s=>s.split('|'))
let lang=home
const dict=new Map(copy),tr=(l,k,args={})=>(l?dict.get(k):k).replace(/\{(\w+)\}/g,(_,s)=>args[s]),
 L=(k,a)=>tr(lang,k,a),iso=s=>'\u2068'+s+'\u2069',
 group=(k,n)=>{let j=copy.findIndex(v=>v[0]===k);return copy.slice(j,j+n).map(v=>v[0])},
 badges=group('the good chair',10),cloths=group('kingfisher',4),offices=group('ambassador, first class',6),
 facts=Array.from({length:8},(_,i)=>group('population',168).slice(21*i,21*i+21)),
 defaults=()=>[0,1,3,4,7].map(i=>[i,0]),
 sample=[1,home,'mo',7,0,defaults(),'',null],
 title=z=>tr(z[1],'the country of {name}',{name:iso(z[2])}),
 fact=(z,i)=>{let [k,v]=z[5][i];return [tr(z[1],facts[k][0]),typeof v==='number'?tr(z[1],facts[k][v+1]):v]},
 jobName=z=>typeof z[7]==='number'?tr(z[1],offices[z[7]]):z[7],
 link=z=>location.origin+'/country/you/#'+G.write(z),
 trim=s=>s.normalize('NFC').replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff]/gu,'').trim().replace(/\s+/gu,' '),
 good=(s,n)=>typeof s==='string'&&s.length<=512&&trim(s)===s&&G.letters(s).length<=n&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&!/[\p{Cc}\ud800-\udfff]/u.test(s),
 int=(i,n)=>Number.isInteger(i)&&i>=0&&i<n
function check(z){
 if(!Array.isArray(z)||z.length!==8||z[0]!==1||!int(z[1],2)||!good(z[2],24)||!int(z[3],10)||!int(z[4],4))throw 0
 let a=z[5]
 if(!Array.isArray(a)||!a.length||a.length>5||!a.every(q=>Array.isArray(q)&&q.length===2&&int(q[0],8)&&(int(q[1],20)||good(q[1],64)))||new Set(a.map(q=>q[0])).size!==a.length)throw 0
 if(z[6]!==''&&!good(z[6],24)||z[7]!==null&&!int(z[7],offices.length)&&!good(z[7],48)||link(z).length>3490)throw 0
 return z
}
const ink='#30241b',gold='#ffd782',paper='#fff3ce',sea='#184940',palette=['#107674','#bf4230','#354c91','#eba92d']
let c
function canvas(w,h=w){let b=el('canvas');b.width=w;b.height=h;return b}
function use(g,fn){
 let old=c;c=g;c.save();c.lineJoin=c.lineCap='round'
 try{fn()}finally{c.restore();c=old}
}
function at(x=0,y=0,z=1,a=0,h=z){c.save();c.translate(x,y);c.rotate(a);c.scale(z,h)}
function pop(){c.restore()}
function rect(f,x,y,w,h){c.fillStyle=f;c.fillRect(x,y,w,h)}
function o(f,x,y,w,h=w,a=0){c.beginPath();c.ellipse(x,y,w,h,a,0,TAU);c.fillStyle=f;c.fill()}
function path(d){return new Path2D('M'+d)}
function line(f,d,n=2){
 c.lineWidth=n;c.strokeStyle=f;c.stroke(typeof d==='string'?path(d):d)
}
function grad(x,y,u,v,...f){let g=c.createLinearGradient(x,y,u,v);f.forEach((s,i)=>g.addColorStop(i/(f.length-1),s));return g}
function glow(x,y,r,f){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');o(g,x,y,r)}
function text(s,x,y,n,w,f=ink,serif=false,dir=G.way(s)){
 c.font=serif?'italic bold '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif'
 c.textAlign='center';c.textBaseline='middle';c.fillStyle=f;c.direction=dir;c.fillText(s,x,y,w)
}
function wrap(s,x,y,n,w,h,f=ink){
 let a=G.fold(s,max(6,floor(w*1.7/n)),4),z=min(n,h/(a.length*1.18))
 a.forEach((q,i)=>text(q,x,y+z*1.13*(i-(a.length-1)/2),z,w,f,true,G.way(s)))
}
function frame(ctx,w,h,fn){
 use(ctx,()=>{
  let W=c.canvas.width,H=c.canvas.height,z=min(W/w,H/h)
  rect(sea,0,0,W,H);at((W-w*z)/2,(H-h*z)/2,z);c.beginPath();c.rect(0,0,w,h);c.clip();fn();pop()
 })
}
function random(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
// The needle runs round each piece separately, before the next layer goes on.
const swatches=new Map()
function flag(j,col){
 let key=j*4+col
 if(swatches.has(key))return swatches.get(key)
 let b=canvas(1350,900)
 use(b.getContext('2d'),()=>{
  at(0,0,1.5)
  let ivory='#fff2c5',dark='#193836',red='#c64028',orange='#f39240',teal='#197769',y='#ffc646',blue='#346789',brown='#813d23',green='#99bc50'
  let base=palette[col]
  rect(base,0,0,900,600)
  rect('#f2db9d',0,0,23,600);rect('#260b0621',20,0,8,600)
  function sew(p,thread=ivory,w=3){
   at(1,2);c.setLineDash([6,6]);line('#30190da6',p,w+1);pop()
   c.setLineDash([6,6]);line(thread,p,w);c.setLineDash([])
  }
  sew('33 10H890V590H33Z',ivory,2)
  line('#ffffff35','41 20H880V580H41Z',2)
  function piece(f,d,thread=ivory){
   let p=typeof d==='string'?path(d):d
   at();c.fillStyle=f;c.shadowColor='#240f09a8';c.shadowBlur=8;c.shadowOffsetY=7;c.shadowOffsetX=-3;c.fill(p);pop()
   line('#44201555',p,2);sew(p,thread,3.3)
  }
  function patch(f,x,y,w,h=w,a=0,t){
   let p=new Path2D();p.ellipse(x,y,w,h,a,0,TAU);piece(f,p,t)
  }
  function cord(f,d,w){
   line('#29120963',d,w+6);line(f,d,w);sew(d,ivory,2)
  }
  at(463,305,1,-.058)
  if(j===0){
   for(let i of [-1,1])cord(brown,i*146+' 129l'+i*9+' 71',28)
   piece('#742633','-170 104L-163 -106Q-170 -192 -82 -190L79 -190Q167 -196 162 -104L172 123Z')
   piece('#d75433','-137 -93Q-137 -161 -75 -160H77Q140 -166 135 -92L130 35H-129Z')
   for(let x of [-61,59])o(y,x,-83,9)
   piece('#e68f43','-143 40Q-158 -7 0 -8Q172 -7 142 46V102H-145Z')
   piece(red,'-191 114L-210 -1C-225 -72 -93 -80 -109 4L-117 73H119L108 3C105 -73 218 -66 214 -2L186 130Q167 167 -156 152Z')
  }else if(j===1){
   cord(orange,'102 -82C300 -133 275 100 102 98',45)
   piece(ivory,'-184 -128L-161 112Q-160 183 -50 184Q105 191 120 111L143 -129Z',orange)
   patch(brown,-20,-122,161,34);patch(blue,-21,43,61,62)
   for(let x of [-74,4])line(ivory,x+' -176q-38 -26 0 -60',11)
  }else if(j===2){
   for(let x of [-147,147]){
    patch(dark,x,65,110)
    patch(ivory,x,65,87,87,0,orange)
    for(let i=0;i<8;i++)line('#ba9470',x+' 65l'+87*cos(i*PI/4)+' '+87*sin(i*PI/4),2)
   }
   cord(red,'-147 65L-83 -67H94L-12 65H-147M-9 65L-98 -130M147 65L78 -139L121 -159',19)
   cord(brown,'-148 -133H-65',23);cord(dark,'78 -139l49 -16 15 20',17)
   patch(y,-11,65,24)
  }else if(j===3){
   cord(ivory,'-172 24C-207 -273 202 -255 176 26',43)
   for(let i of [-1,1]){
    at(0,0,i,0,1)
    patch(dark,163,82,75,95,-.21)
    patch(orange,192,76,42,76,-.25)
    pop()
   }
   cord(ivory,'-164 164Q-106 229 0 171T110 182',9)
  }else if(j===4||j===9){
   for(let i of [-3,3,-2,2,-1,1,0]){
    let x=i*62,h=-209+abs(i)*49
    if(j===4)piece([green,teal,dark,'#558f4d'][abs(i)],'-3 70Q'+(x-66)+' '+h+' '+x+' '+h+'Q'+x+' -41 45 62Z')
    else{
     cord(dark,'0 62Q'+x*.16+' '+h+' '+x+' '+h,9)
     patch(i%2?green:teal,x,h+25,44,73,i*.57)
    }
   }
   piece('#b75529','-134 51H130L100 202H-104Z')
   piece('#ea8d4c','-150 27H147L140 83H-140Z')
   line(ivory,'-100 119l26 36 24 -35 25 35 25 -34 24 35 25 -34 25 34 25 -34',7)
  }else if(j===5){
   at(0,0,1,.81)
   piece(ivory,'-92 139L-101 -108Q-92 -220 2 -220Q127 -219 99 -50L84 148Q81 220 0 224Q-87 219 -92 139Z',brown)
   patch('#e69968',0,89,80,114)
   piece(red,'-109 1C-141 -302 159 -282 110 2Q8 -54 -109 1')
   cord(ivory,'-109 -1Q0 -38 111 0',28);patch(y,0,-122,32);pop()
  }else if(j===6){
   cord(brown,'82 -36L240 -164',43);patch(dark,-53,20,178,169)
   patch('#4d6970',-53,20,144,138)
   piece(ivory,'-161 37Q-203 -22 -144 -53C-64 -139 -62 -48 -1 -62C105 -79 80 80 11 94Q-133 163 -161 37Z')
   patch(y,-52,22,59)
  }else if(j===7){
   patch('#e5923e',55,0,168,142,.3)
   for(let x of [-10,50,110])line('#a54d23',x+' '+(-122+abs(x)*.17)+'l-12 51',17)
   piece(orange,'-193 25L-208 -95L-132 -55Q-89 -62 -60 -47L-4 -79L-9 55Q-7 134 -119 125Q-211 123 -193 25Z')
   piece(ivory,'-202 63Q-146 63 -112 26Q-87 65 -12 57Q-15 132 -99 132Q-183 135 -202 63Z')
   for(let x of [-166,-85])line(dark,x+' 16q17 22 38 0',7)
   o(brown,-113,52,12,8)
   line(dark,'-113 59q0 20 -20 11M-113 59q0 20 18 11',4)
   piece('#dd7330','217 -2Q260 186 23 169L-69 161C-143 150 -116 84 -40 102Q131 139 151 20Q174 -41 217 -2Z')
   for(let x of [-5,40,85])line(brown,x+' '+(119-(x+5)*.08)+'l-3 32',13)
  }else{
   for(let i=0;i<3;i++){
    at(0,122-121*i)
    piece('#df8036','-184 -28Q-238 -66 -186 -80Q0 -151 183 -82Q250 -57 189 -25V38Q10 69 -192 35Z')
    if(i<2){
     piece(green,'-185 -62Q-267 10 -180 -2L-135 -20Q-75 22 -23 -9Q26 20 78 -15Q254 12 199 -54Z')
     piece('#f9ce59','-217 -78H219L114 -5L3 -40L-98 -9Z')
     cord(red,'-171 -84H171',18)
    }else for(let k=-3;k<=3;k++)o(ivory,k*42,-66+k*k*3,8,4,k)
    pop()
   }
  }
  pop();pop()
  let im=c.getImageData(0,0,b.width,b.height),d=im.data,r=random(143)
  for(let k=0;k<d.length;k+=4){
   let x=k/4%b.width,y=floor(k/4/b.width),weave=(x%4<2?6:-5)+(y%4<2?6:-6)
   let f=(r()-.5)*31+weave+((x+y)%3-1)*3
   for(let i=0;i<3;i++)d[k+i]+=f
  }
  c.putImageData(im,0,0)
 })
 if(swatches.size>=4){
  let first=swatches.keys().next().value
  swatches.get(first).width=0;swatches.delete(first)
 }
 swatches.set(key,b);return b
}

// A chain of short strips. The hoist stays fixed. Each successive strip hangs on the
// last, losing projected width as it turns away. The gust reaches the fly last.
function cloth(z,x,y,w,t,breeze,pull){
 let b=flag(z[3],z[4]),a=0,h=0,step=1/180,cols=[]
 for(let j=0;j<=180;j++){
  let s=j*step,wind=E(breeze*1.49-s*.49),phase=s*11-t*2.38
  let fold=sin(phase+.34*sin(phase*1.8))*.52+.23*cos(phase*1.89+2)
  let wrinkle=sin(s*35-1.3*t+2*sin(phase*.7)),still=1-wind
  let theta=wind*fold+still*(1.26*sin(s*32+.21*t))
  let tilt=still*(1.09+.14*cos(28*s+t))+wind*(.07+.24*sin(phase)+.20*cos(s*5.2-t*1.6)-.11*s)
  let width=cos(theta)*cos(tilt),rise=sin(tilt)*(.39+.61*wind)
  let y1=h+sin(s*13-2*t)*s*wind*.023-pull*s*.033
  let v=2/3*(1-still*.38*s+.024*wind*sin(phase*1.24)*s)
  let f=sin(theta)*.38+sin(phase*.86)*.045+wrinkle*.036-.14*still
  cols.push([a,y1,v,f])
  a+=step*width;h+=step*rise
 }
 at(x,y,w/900)
 for(let j=0;j<180;j++){
  let [u,v,d,f]=cols[j],[next,q]=cols[j+1],sw=(next-u)*900,dy=(q-v)*900
  at(900*u,900*v)
  c.transform(sw/5,dy/5,0,d*1.5,0,0)
  let over=min(3,1.25/sw*5)
  c.drawImage(b,j*7.5,0,7.5,900,0,0,5+over,600)
  pop()
 }
 let shade=grad(0,0,max(a*900,1),0,'#0000','#0000')
 for(let [u,,,f] of cols)shade.addColorStop(K(u/a),f<0?'rgba(24,10,19,'+min(.58,-f)+')':'rgba(255,212,109,'+f*.86+')')
 c.beginPath()
 for(let [u,v] of cols)c.lineTo(u*900,v*900)
 for(let j=180;j>=0;j--){let [u,v,d]=cols[j];c.lineTo(u*900,(v+d)*900)}
 c.closePath();c.clip()
 rect(shade,0,-150,940,1100)
 rect(grad(0,0,90,0,'#3916096a','#3b160900'),0,-90,100,1000)
 if(breeze>.05){
  c.globalCompositeOperation='screen';c.globalAlpha=.68*breeze
  glow(640,658,515,'#ffc053e0');glow(607,588,187,'#ffdb8580')
 }
 pop()
}
const art=[],fonts=Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).catch(()=>{})
// The field and the two sheets of poses: the band, and the crowd.
const ready=Promise.all([fonts,...paintings().map((s,i)=>new Promise(resolve=>{
 let a=new Image()
 a.onload=()=>{
  art[i]=a
  resolve()
 }
 a.onerror=resolve;a.src=s
}))])
function field(t,w=800,h=1000,fog=1){
 if(art[0])c.drawImage(art[0],0,0,w,h)
 else rect(grad(0,0,0,h,'#46809d','#ffd791','#7d8440'),0,0,w,h)
 for(let j=0;j<6;j++){
  at((j*179+40*sin(t*.24+j))*w/800,h*(.66+j%3*.043),1,0,.15)
  c.globalAlpha=.32*fog;glow(0,0,438,'#fffde8ed');pop()
 }
}
const bounds=[[0,340],[0,340],[0,340],[0,340],[345,338],[343,337],[343,337],[343,337],[685,339],[685,339],[685,339],[795,170],
 [0,333],[0,333],[0,333],[0,333],[336,340],[336,340],[336,340],[336,340],[679,345],[679,345],[679,345],[681,343]]
function animal(n,x,y,h,a=0,mirror=false,flush=0,pinned=false){
 let img=art[n<12?1:2];if(!img)return
 let [top,ht]=bounds[n],scale=h/ht
 at(x,y,mirror?-scale:scale,a,scale)
 if(pinned){
  c.beginPath();c.rect(-192,-ht,384,ht)
  c.rect(-143,46-ht,49,58);c.clip('evenodd')
 }
 c.drawImage(img,n%4*384,top,384,ht,-192,-ht,384,ht)
 if(flush>0&&n<5){
  let [cx,cy]=[[29,73],[20,82],[-5,69],[-15,90],[-16,77]][n]
  at(cx,cy-ht);c.globalAlpha=flush;glow(0,0,55,'#ef301ab8')
  if(!n){
   let d=E((flush-.33)*1.6)
   o('#afdbdd',7,-29+20*d,5*d,9*d);o('#ffffffdc',6,-31+20*d,2*d)
  }
  pop()
 }
 pop()
}
function shade(x,y,h){
 at(x,y,1,-.54)
 let w=h*.16
 o('#1429194f',-h*.51,0,h*.68,w*.52)
 o('#14291931',-h*.39,0,h*.59,w*.85)
 pop();o('#39251750',x,y-2,h*.31,h*.042)
}
function pole(t,h,tug,open,z,wide=false){
 rect(grad(113,0,133,0,'#362b21','#8b633e','#f7cc80','#85572b'),113,65,20,808)
 for(let y of [89,99,838,850])rect(gold,110,y,26,5)
 o(ink,123,52,20);o('#b07728',124,51,18);o('#f5c052',129,48,13);o('#ffefa8',133,43,7)
 let x=70+5*tug,y=408-310*h
 line('#523519',x+' 797V105Q'+x+' 59 123 70Q149 70 148 97V835',8)
 line('#ffe49b',x+' 797V105Q'+x+' 59 123 70Q149 70 148 97V835',4)
 for(let i=-1;i<12;i++){
  let v=142+i*57+(h*910)%57
  if(v<120||v>770)continue
  line('#834121',(x-4)+' '+v+'l8 6m-8 0l8 6',5)
 }
 if(h<1){
  let y=454+22*sin(t*2)
  for(let j of [-1,1])line('#fff9d6',(x+23*j)+' '+y+'l'+(-23*j)+' 24',8)
 }
 for(let u of [y+11,y+374])line('#b5863c','125 '+u+'h43',11)
 if(!wide)cloth(z,148,y,573,t,open,tug)
}
function ceremony(z,t,{h=0,tug=0,open=0,strain=0,sit=false,salute=0,band=0,still=false}={}){
 field(t,800,1000,1-.8*open)
 shade(124,865,340)
 pole(t,h,tug,open,z)
 let run=still?1:E(t/2.45)
 let crowd=[
  [20,260,816,208],[21,725,809,236],[8,377,796,140],[9,452,795,108],[10,547,815,113],[22,620,811,145],
  [23,194,823,117],[5,317,877,237],[12+min(3,floor(salute*3.99)),419,896,147],
  [7,113,935-12*tug,202,-.045*tug,true],
  [run===1?17:11,922-run*459,967-abs(sin(15*t))*(run===1?0:15),run===1?91:55,run===1?0:.08*sin(15*t)]
 ]
 for(let [i,x,y,sz] of [[0,607,913,228],[1,731,923,209],[2,256,950,148],[3,355,963,113],[4,534,968,112]]){
  crowd.push([!i&&sit?16:i,x,y,sit&&!i?sz*.81:sz,band*.032*sin(i+t*8),false,strain])
 }
 crowd.sort((a,b)=>a[2]-b[2])
 for(let [,x,y,sz] of crowd)shade(x,y,sz)
 for(let obj of crowd)animal(...obj)
 if(h<1){
  line('#674320','70 802Q82 873 175 823L149 804',6)
  line('#f4db93','70 801Q82 872 175 822L149 803',3)
 }
}
function placard(x,y,w,h){
 rect('#38261945',x+6,y+8,w,h);rect(grad(x,y,x+w,y+h,'#fff9df','#ffedbb'),x,y,w,h)
 line('#a97639',(x+10)+' '+(y+10)+'h'+(w-20)+'v'+(h-20)+'h-'+(w-20)+'Z',2)
}
function reading(z,t,i,salute=0,live=false){
 field(t)
 if(live){at(16,0,.84);pole(t,1,0,1,z);pop()}
 let end=i>=z[5].length
 shade(205,959,488);shade(583,948,308)
 animal(5,203,952,493,.06+.044*sin(4*t),true)
 animal(12+min(3,floor(salute*3.99)),578,942,311)
 if(live)return
 placard(40,56,720,339)
 if(end)wrap(tr(z[1],'visitors welcome. bring snacks.'),400,221,68,615,248)
 else{
  let [key,s]=fact(z,i)
  text(key,400,133,40,606,sea)
  wrap(s,400,255,59,633,177)
 }
}
function appointment(z,t,u){
 field(t)
 let slide=E(u*2),pin=E((u-.695)/.082)
 at(-240+slide*397,607,1,-.48)
 rect(grad(0,0,212,0,'#7b2022','#f56439','#be281d','#982223'),0,-660,212,1300)
 for(let i of [11,195])rect(gold,i,-660,5,1300)
 pop()
 let reach=E((u-.41)/.29)*(1-E((u-.77)/.23))
 animal(18,620-48*reach,970,550,-.255*reach+.065*sin(u*PI*6)*(1-reach),false,0,u>.731)
 if(pin>0){
  at(269,594,pin)
  o('#652816',0,5,71);o('#e5a140',0,0,70);o('#ffe589',0,0,62);o(sea,0,0,54)
  c.beginPath();c.arc(0,0,49,0,TAU);c.clip();c.drawImage(flag(z[3],z[4]),-123,-82,246,164);pop()
 }
 placard(42,45,716,307)
 text(tr(z[1],'by appointment of {name}',{name:z[2]}),400,110,34,624,sea)
 wrap(jobName(z),400,205,54,620,118)
 if(z[6])text(z[6],400,294,37,610,sea)
}
function poster(ctx,z){
 frame(ctx,1200,630,()=>{
  field(.3,1200,630,.24)
  at(430,-11,.66);pole(.35,1,0,1,z,true);pop()
  cloth(z,526,53,526,.35,1,0)
  let a=[[20,92,593,222],[23,224,592,124],[5,351,595,252],[12,460,592,151],[7,571,607,170],[10,711,606,113],[0,860,609,228],[1,1007,610,232],[21,1132,588,246]]
  for(let [k,x,y,h] of a){shade(x,y,h);animal(k,x,y,h,0,x<490)}
  text(tr(z[1],'the country of {name}',{name:'mo'}),238,186,65,424,ink,true)
 })
}

// Sixteen steps. The goat takes a rest at the sixth knot.
const beat=.426, cue=i=>.34+i*beat+(i>5?1.82:0),top=cue(16),bar=.334
function film(ctx,t,z){
 if(ctx.canvas.width>ctx.canvas.height)return poster(ctx,z)
 frame(ctx,800,1000,()=>{
  if(z[7]!==null){
   if(t<6.4)return appointment(z,t,K((t-.35)/(16*bar)))
   if(t>=13.5)return appointment(z,t,1)
   if(t>=10.2)return reading(z,t,z[5].length,E((t-11.6)/1.1))
   t=top+(t-6.4)*.432
  }
  if(t>=14.9)return reading(z,t,z[5].length,E((t-15.37)/.71))
  if(t>=10.68)return reading(z,t,t<12.77||z[5].length===1?0:1)
  let h=0,tug=0
  for(let j=0;j<16;j++){
   let u=K((t-cue(j))/.32)
   h+=E(u)/16;tug+=sin(PI*u)
  }
  let hold=t-cue(5),strain=E((hold-.54)/1.42)*(1-E((t-cue(6))/.3))
  ceremony(z,t,{h,tug,strain,open:E((t-top+.29)/1.08),band:1-strain,sit:hold>1.77&&t<cue(6)})
  if(t<2.58||t>=top-.08){
   let y=t<2.58?143:555
   at(400,y)
   let w=min(740,346+G.letters(z[2]).length*23)
   placard(-w/2,-48,w,96)
   text(title(z),0,2,47,w-36,ink,true);pop()
  }
 })
}
// The bass takes the root until the third bar. The horn answers the cornet in the same chord.
function tune(name){
 let seed=2166136261
 for(let ch of name.toLowerCase().normalize())seed=Math.imul(seed^ch.codePointAt(0),16777619)
 let r=random(seed),root=60+floor(r()*6),chords=[[0,4,7],[5,9,12],[7,11,14],[9,12,16]]
 let sequence=[0,0,0,2,3,3,1,2,1,1,0,0,1,2,2,0]
 return sequence.map((j,i)=>{
  let ch=chords[j],k=i===15?2:i===14?1:floor(r()*3)
  let a=ch[k],b=ch[(k+2)%3],bass=ch[0]-24+(i===10?1:0)
  return [root+a,root+b-(b>=a?12:0)-12,root+bass]
 })
}
const rate=48000,partials=[[1,.69,.55,.29,.22,.15,.088,.05],[1,.75,.32,.17,.083],[1,.81,.56,.44,.23,.14,.09]]
function buffer(n,ctx){
 return ctx?ctx.createBuffer(1,n,rate):new AudioBuffer({numberOfChannels:1,length:n,sampleRate:rate})
}
// Loop an integral number of cycles so a breath can last as long as the thumb needs.
function chord(notes,i,ctx){
 let out=buffer(rate,ctx),a=out.getChannelData(0)
 for(let v=0;v<3;v++){
  let f=440*2**((notes[v]-69)/12),size=round(rate*round(f*.5)/f),w=TAU*round(f*.5)/size
  let wave=new Float32Array(size)
  for(let h=0;h<size;h++){
   let p=w*h
   for(let j=0;j<partials[v].length;j++)wave[h]+=partials[v][j]*sin((j+1)*p+.22*j)
  }
  for(let k=0;k<rate;k++){
   let t=k/rate,d=t-.012*v
   if(d<=0)continue
   let pos=k+(1-E(t/.2))*5*sin(t*31)+2.4*sin(t*TAU*5)
   let j=floor(pos)%size
   a[k]+=(wave[j]+(pos%1)*(wave[(j+1)%size]-wave[j]))*
    [.114,.082,.126][v]*E(d/.052)*(.78+.22*exp(-6*d)+.031*sin(4*t*TAU+v))
  }
 }
 // Crossfade the loop boundary for the entire section.
 for(let j=0;j<3600;j++){
  let k=rate-3600+j
  a[k]+=(a[rate/2-3600+j]-a[k])*E(j/3600)
 }
 return out
}
function percussion(i,ctx){
 let b=buffer(rate*.82,ctx),a=b.getChannelData(0),rng=random(i+71),h=0
 for(let k=0;k<a.length;k++){
  let t=k/rate,p=t*TAU,n=rng()*2-1
  h+=.4*(n-h)
  let drum=exp(-14*t)*(.21*sin(p*(103+49*exp(-47*t)))+.1*sin(186*p)+.14*(n-h)*exp(-9*t))
  let ring=.035*exp(-4.6*t)*(sin(1822*p)+.72*sin(2671*p)+.47*sin(4187*p))
  a[k]=E(t/.003)*(drum*(i%4===0?1:i%2?.23:.63)+(i%4===3||i===0?ring:0))
 }
 return b
}
function score(z,ctx){
 let out=buffer(round(seconds*rate),ctx),a=out.getChannelData(0),music=tune(z[2]),office=z[7]!==null
 function add(t,b,d,loop){
  let v=b.getChannelData(0),s=round(t*rate)
  for(let k=0;k<d*rate&&s+k<a.length;k++){
   let j=loop&&k>=rate?rate/2+k%(rate/2):k
   a[s+k]+=v[j]*E((d-k/rate)/(loop?.117:.035))
  }
 }
 for(let i=0;i<16;i++){
  let t=office?.31+bar*i:cue(i),d=i===15?1.31:office?bar+.063:cue(i+1)-t+.064
  add(t,chord(music[i],i,ctx),d,true);add(t,percussion(i,ctx),.82)
 }
 // A breath of wind through the cloth and a turn of the heron's card.
 let rng=random(22),air=0,soft=0,salute=office?12.54:15.94,turns=office?[.43,13.46]:[10.62,12.71,14.85]
 for(let i=0;i<a.length;i++){
  let t=i/rate,r=rng()*2-1
  air+=.036*(r-air);soft+=.36*(r-soft)
  let breeze=.022+.055*exp(-((t-(office?6.7:9.33))**2)*3)+.007*cos(t*4)
  a[i]+=air*breeze*E(t*3)*E((seconds-t)*3)
  for(let turn of turns){
   let d=t-turn
   if(d>0&&d<.34)a[i]+=.045*(soft-air)*sin(PI*d/.34)**2*(.77+.23*cos(d*64))
  }
  let u=t-salute
  if(u>0)a[i]+=.056*E(u*420)*exp(-u*7)*(sin(TAU*1822*u)+.58*sin(TAU*2671*u))*E((seconds-t)*29)
  a[i]=.86*Math.tanh(1.12*(a[i]+(i>=3888?.14*a[i-3888]:0)))
 }
 return out
}
let sound=false,retry=false,ac,voices,utterance,alarm,played=-1,notes
function soundLabel(){
 S.textContent=L(retry?'retry sound':sound?'sound on':'sound off')
 S.setAttribute('aria-pressed',String(sound))
}
function quietVoice(){
 if(utterance)try{speechSynthesis.cancel()}catch{}
 utterance=null
}
function readCard(s){
 quietVoice()
 if(!sound||!window.speechSynthesis)return
 try{
  let v=speechSynthesis.getVoices().find(q=>q.localService&&q.lang.toLowerCase().startsWith(lang?'es':'en'))
  if(!v)return
  let u=utterance=new SpeechSynthesisUtterance(s)
  u.voice=v;u.lang=v.lang;u.rate=.87;u.pitch=.89
  speechSynthesis.speak(u)
 }catch{}
}
function hush(){
 clearTimeout(alarm);quietVoice();G.close(ac);ac=null;voices=null;played=-1;G.loud(false)
}
function failSound(){hush();retry=true;sound=false;soundLabel()}
function listen(){
 if(!sound||away||job)return
 try{
  if(ac?.state==='running')return
  hush();G.loud(true)
  let q=ac=new(window.AudioContext||window.webkitAudioContext)(),start=q.currentTime,ran=false
  let fail=()=>{if(ac===q)failSound()}
  q.onstatechange=()=>{
   if(q.state==='running')ran=true
   else if(ran||q.state==='interrupted'||q.state==='closed')fail()
  }
  q.resume().catch(fail)
  alarm=setTimeout(()=>{if(ac===q&&(q.state!=='running'||q.currentTime<=start))fail()},1000)
  let src=q.createBufferSource();src.buffer=percussion(3,q);src.connect(q.destination);src.start()
 }catch{failSound()}
}
function release(duration=.09){
 if(!voices)return
 let [src,g]=voices,t=ac.currentTime
 g.gain.setTargetAtTime(0,t,duration/4);src.stop(t+duration);voices=null
}
function note(i,final=false){
 if(!ac||!sound||i<0||i===played)return
 try{
  let a=ac,src=a.createBufferSource(),g=a.createGain(),tap=a.createBufferSource()
  src.buffer=chord(notes[i],i,a);src.loop=true;src.loopStart=.5;src.loopEnd=1
  tap.buffer=percussion(i,a);tap.connect(a.destination)
  release();played=i
  src.connect(g);g.connect(a.destination);g.gain.value=.82
  src.start();tap.start();voices=[src,g]
  if(final){
   g.gain.setTargetAtTime(0,a.currentTime+.68,.167)
   src.stop(a.currentTime+1.45);voices=null
  }
 }catch{failSound()}
}

let z=sample,demo=true,owner=false,mode='',here,away=false,job,file,picture,prepared,raf,
 height=0,hold=0,playing=false,age=0,clock=0,finish=-1,drag=null,moved=false,card=0,
 selection,position=0,playedTo=-1
const set=(s,t)=>$(s).textContent=t,notice=k=>set('#live',k?L(k):''),
 desc=()=>descFor(z),
 dawn=()=>L('dawn in a misty field. twelve animals, one running late, and five musicians. a goat has the other end of the rope.'),
 alt=s=>C.setAttribute('aria-label',s),error=$('#error'),press=(b,y)=>b.setAttribute('aria-pressed',String(y))
function put(p,t,s='',cls=''){
 let b=el(t);if(cls)b.className=cls
 b.textContent=s;p.append(b);return b
}
function para(s,cls='',p=W){let a=put(p,'p',s,cls);a.dir='auto';return a}
function row(p=W){return put(p,'div','','row')}
function button(p,k,fn,cls='',id=''){
 let b=put(p,'button',L(k),cls);if(id)b.id=id
 b.type='button';b.onclick=e=>{if(!away&&!job&&b.isConnected)fn(b,e)}
 return b
}
function extra(k,f,id){return button(row(M),k,f,'plain',id)}
function clearError(){
 for(let b of W.querySelectorAll('[aria-invalid]')){b.removeAttribute('aria-invalid');b.removeAttribute('aria-describedby')}
 error.textContent=''
}
function resetShare(){
 I.replaceChildren();B.hidden=true;B.value='';B.setAttribute('aria-label',L('copy link'));notice('')
}
function page(m,s){
 stopFinger();cancelAnimationFrame(raf);playing=false;quietVoice()
 mode=m;age=0;clock=now();hold=0;finish=-1;playedTo=-1
 R.hidden=true;S.hidden=!['pull','up','read','end','sash','pin','pinned'].includes(m)
 if(S.hidden)hush()
 soundLabel()
 $('#stage').className=m;$('#out').hidden=true
 $('#out').before(error);clearError();resetShare();W.replaceChildren();M.replaceChildren()
 file=prepared=picture=moviePlan=null
 $('#sheet').replaceChildren();$('#sheet').hidden=true
 let h=$('h1');h.textContent=s;h.dir='auto'
 let flat=m==='make'||m==='ready'||m==='give'
 if(flat!==(C.width>C.height)){C.width=flat?1080:1040;C.height=flat?720:1300}
}
function show(focus=true){
 redraw()
 if(focus){
  $('h1').focus({preventScroll:true});scrollTo(0,0)
  if($('h1').getBoundingClientRect().bottom>innerHeight-45)$('h1').scrollIntoView({block:'start'})
 }
}
function large(s){
 G.bigger(s);$('#bigger').setAttribute('aria-label',L('in large letters'));set('#bigger button',L('close'))
}
function describe(s){
 let d=put(M,'details')
 put(d,'summary',L('in words'));para(s,'small',d)
 button(d,'large print',()=>large(s))
}
function scrollField(b){
 requestAnimationFrame(()=>{
  if(!b?.isConnected||!b.matches('input,textarea,select')||b!==document.activeElement)return
  let v=window.visualViewport
  if(!v||v.scale>1.1)return
  let a=b.getBoundingClientRect(),bottom=b.hasAttribute('aria-invalid')?error.getBoundingClientRect().bottom:a.bottom
  scrollBy(0,min(a.top-v.offsetTop-9,max(0,bottom-v.offsetTop-v.height+10)))
 })
}
window.visualViewport?.addEventListener('resize',()=>scrollField(document.activeElement))
function err(k,b,args){
 clearError();if(b){
  b.closest('details')?.setAttribute('open','')
  b.closest('label').after(error)
  b.setAttribute('aria-invalid','true');b.setAttribute('aria-describedby','error')
 }
 error.textContent=L(k,args);b?.focus();error.scrollIntoView({block:'nearest'});scrollField(b)
}
function input(p,k,value='',id='',type='input'){
 let b=put(put(p,'label',L(k)),type)
 if(id)b.id=id
 if(type!=='select'){b.dir='auto';b.value=value;b.autocomplete='off'}
 b.addEventListener('input',clearError);return b
}
function options(p,k,list,v,id){
 let b=input(p,k,'',id,'select')
 list.forEach((key,i)=>put(b,'option',L(key)).value=i)
 b.value=v;return b
}
function read(b,n,optional=false){
 let s=trim(b.value)
 if((!s&&optional)||good(s,n))return s
 err('use up to {n} letters here.',b,{n});return null
}
function maker(src){
 set('#bad','')
 let old=z,wasDemo=demo,wasOwner=owner
 let a=src?JSON.parse(JSON.stringify(src)):[1,lang,'',7,0,defaults(),'',null]
 page('make',L('the country of…'));selection=a
 let name=input(W,'their name · 24 letters',a[2],'name')
 para(L('the name is all you need. the band will take it from there.'),'small')
 let flags=put(W,'details');put(flags,'summary',L('the flag'))
 let tiles=put(flags,'fieldset');put(tiles,'legend',L('what would you know them by?'))
 let box=put(tiles,'div','','tiles'),cloth=put(flags,'fieldset')
 put(cloth,'legend',L('choose the cloth'))
 let colors=row(cloth),icons=[],swatches=[],drawId=0
 function mark(){
  icons.forEach((b,i)=>press(b,i===a[3]));swatches.forEach((b,i)=>press(b,i===a[4]))
  alt(descFor(a));redraw()
 }
 function mini(){
  let n=0,ticket=++drawId
  function paintOne(){
   if(!flags.isConnected||!flags.open||ticket!==drawId||n===10)return
   let ic=icons[n].firstChild
   ic.getContext('2d').drawImage(flag(n,a[4]),0,0,ic.width,ic.height);n++
   requestAnimationFrame(paintOne)
  }
  paintOne()
 }
 badges.forEach((k,i)=>{
  let b=button(box,k,()=>{a[3]=i;mark()})
  let v=canvas(210,140);v.setAttribute('aria-hidden','true');b.prepend(v);icons.push(b)
 })
 cloths.forEach((k,i)=>{
  let b=button(colors,k,()=>{a[4]=i;mark();mini()})
  let dot=el('span');dot.className='swatch';dot.style.background=palette[i];b.prepend(dot);swatches.push(b)
 })
 flags.ontoggle=()=>{if(flags.open)mini()}
 mark()
 let records=put(W,'details');records.id='facts'
 put(records,'summary',L('the facts · up to five'))
 para(L('keep these or pick a line. you can write your own.'),'small',records)
 let list=put(records,'div'),rows=a[5],fields=[]
 let add=button(records,'add another fact',()=>{
  rows.push([facts.findIndex((_,k)=>rows.every(q=>q[0]!==k)),0])
  render(rows.length-1)
 },'','add')
 function render(focus=-1){
  clearError();records.after(error);list.replaceChildren();fields=[]
  add.hidden=rows.length===5
  rows.forEach((q,i)=>{
   let p=put(list,'fieldset','','fact')
   put(p,'legend',L('fact {n}',{n:i+1}))
   let head=options(p,'choose a heading',facts.map(r=>r[0]),q[0])
   for(let o of head.options)o.disabled=rows.some(r=>r!==q&&r[0]===+o.value)
   let choices=options(p,'choose a line',[...facts[q[0]].slice(1),'write your own'],typeof q[1]==='string'?20:q[1])
   let custom=input(p,'your line · 64 letters',typeof q[1]==='string'?q[1]:'','','textarea')
   fields.push(custom)
   let text=para('','small',p)
   function chosen(){
    custom.parentNode.hidden=+choices.value!==20
    q[1]=custom.parentNode.hidden?+choices.value:custom.value
    text.textContent=custom.parentNode.hidden?L(facts[q[0]][q[1]+1]):''
    text.hidden=false
    requestAnimationFrame(()=>{
     if(!choices.isConnected)return
     let g=canvas(1).getContext('2d'),style=getComputedStyle(choices)
     g.font=style.fontWeight+' '+style.fontSize+' '+style.fontFamily
     text.hidden=choices.clientWidth>50+g.measureText(text.textContent).width
    })
   }
   chosen();custom.oninput=chosen
   head.onchange=()=>{q[0]=+head.value;q[1]=0;render(i)}
   choices.onchange=()=>{chosen();if(!custom.parentNode.hidden)custom.focus()}
   let del=button(p,'remove',()=>{
    rows.splice(i,1);render(min(i,rows.length-1))
   },'plain')
   if(rows.length===1){del.hidden=true;para(L('leave the heron at least one card.'),'small',p)}
   if(i===focus)head.focus()
  })
 }
 render()
 let founder=input(W,'your name · optional · 24 letters',a[6],'founder')
 para(L('anyone with the link can read it.'),'small')
 button(row(),'found a country',()=>{
  let s=read(name,24);if(!s)return
  let pairs=[]
  for(let [k,j] of rows){
   let v=typeof j==='string'?read(fields[pairs.length],64):j
   if(v===null)return
   pairs.push([k,v])
  }
  let f=read(founder,24,true);if(f===null)return
  let data=[1,lang,s,a[3],a[4],pairs,f,null]
  try{check(data)}catch{return err('a little shorter, please, so it fits in the link.')}
  z=data;owner=true;demo=false;made()
 },'go','create')
 extra('go back',()=>{
  z=old;demo=wasDemo;owner=wasOwner
  if(src)made();else if(z[7]!==null)sash();else begin()
 })
 show()
}
function descFor(a){
 return L('{cloth} cloth with {badge} sewn on in felt, a little crooked.',{cloth:L(cloths[a[4]]),badge:L(badges[a[3]])})
}
function sendPanel(){
 $('#out').hidden=false
 set('#send',L('send it'));F.textContent=L('as a video')
}
$('#send').onclick=()=>{
 if(away||job||demo)return
 resetShare()
 try{G.send(link(check(z)),{info:I,box:B})}catch{notice('a little shorter, please, so it fits in the link.')}
}
function made(){
 let office=z[7]!==null
 page('ready',title(z));alt(desc());sendPanel()
 para(L(office?'send this one back to the founder.':'your country is ready.'),'tag')
 if(office){
  para(jobName(z),'reading')
  if(z[6])para(z[6])
 }
 let r=row(M)
 button(r,'see the ceremony',()=>office?sash():begin(),'','preview')
 button(r,office?'change office':'edit country',()=>office?give():maker(z),'','edit')
 souvenirs()
 if(!office){
  let d=put(M,'details');put(d,'summary',L('the facts · up to five'))
  z[5].forEach((_,i)=>{let [k,s]=fact(z,i);para(k,'tag',d);para(s,'',d)})
 }
 show()
}
function give(){
 let back=z[7]!==null
 page('give',L(z[6]?'an office for {name}':'an office for the founder',{name:iso(z[6])}))
 alt(desc())
 let f=input(W,'who gets the sash? · optional · 24 letters',z[6],'recipient')
 let sel=options(W,'choose an office',[...offices,'write your own'],typeof z[7]==='string'?6:z[7]??1,'office')
 let jobTitle=input(W,'your office · 48 letters',typeof z[7]==='string'?z[7]:'','custom')
 sel.onchange=()=>{
  jobTitle.parentNode.hidden=+sel.value!==6
  set('#role',jobTitle.parentNode.hidden?L(offices[+sel.value]):'')
 }
 para('','reading').id='role';sel.onchange()
 button(row(),'make it official',()=>{
  let name=read(f,24,true);if(name===null)return
  let title=jobTitle.parentNode.hidden?+sel.value:read(jobTitle,48)
  if(title===null)return
  let data=[...z.slice(0,6),name,title]
  try{check(data)}catch{return err('a little shorter, please, so it fits in the link.')}
  z=data;demo=false;owner=true;made()
 },'go','official')
 extra('go back',()=>back?made():finishFacts())
 show()
}
function souvenirs(){
 let r=row(M),copy=z,png=button(r,'save the flag',()=>{
  if(picture)return save(picture)
  let b=flag(copy[3],copy[4])
  try{
   b.toBlob(blob=>{
    if(!png.isConnected||z!==copy)return
    if(!blob)return notice('try the print button instead.')
    picture=new File([blob],L('flag.png'),{type:'image/png'})
    png.textContent=L('send or save')
    try{if(navigator.canShare?.({files:[picture]}))return}catch{}
    save(picture)
   },'image/png')
  }catch{notice('try the print button instead.')}
 },'','save')
 button(r,'print four flags',()=>{sheet();try{window.print()}catch{notice('nothing saved? open this page in your browser.')}},'','print')
 para(L('cut around each pair. fold on the dotted line around a toothpick.'),'small',M)
}
function sheet(){
 let p=$('#sheet');p.replaceChildren()
 let art=flag(z[3],z[4])
 for(let j=0;j<4;j++){
  let r=put(p,'div')
  for(let side of [-1,1]){
   let b=canvas(675,450);r.append(b)
   use(b.getContext('2d'),()=>{if(side<0)at(675,0,-1,0,1);c.drawImage(art,0,0,675,450);if(side<0)pop()})
  }
 }
 p.hidden=false
}
addEventListener('beforeprint',()=>{if(!$('#sheet').childElementCount)sheet()})
addEventListener('afterprint',()=>{$('#sheet').replaceChildren();$('#sheet').hidden=true})

function more(){
 if(owner)extra('go back',made,'back')
 else extra('found a country',()=>maker(),'make')
}
function begin(focus=true){
 page('pull',L('please stand for the anthem of {name}.',{name:iso(z[2])}))
 height=0;position=0;moved=false;notes=tune(z[2]);played=-1;release()
 R.hidden=false;R.setAttribute('aria-label',L('pull the rope'));alt(dawn())
 para(L('pull down, hand over hand. you can also tap the rope.'),'small').id='help'
 let r=row()
 button(r,'give it a pull',tap,'go','pull')
 button(r,'raise it for me',toggle,'','auto')
 more();describe([dawn(),L('the band has had one rehearsal.'),L('one note is the tuba’s own.')].join('\n\n'))
 show(focus);animate()
}
function toggle(){
 if(height>=1)return
 listen();stopFinger()
 playing=!playing;clock=now()
 set('#auto',L(playing?'stop here':'carry on'))
 if(playing&&height===0)advance(.003)
 animate()
}
function stopFinger(){
 let d=drag;drag=null
 if(d&&R.hasPointerCapture?.(d.id))R.releasePointerCapture(d.id)
}
function stopAuto(){
 playing=false;if($('#auto'))set('#auto',L('carry on'))
}
function tap(){
 if(mode!=='pull'||height>=1||away||job)return
 listen();if(playing)stopAuto();advance(.0625);animate()
}
R.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||drag||away||height>=1)return
 if(playing)stopAuto()
 moved=false
 drag={id:e.pointerId,y:e.clientY,start:e.clientY,scale:C.getBoundingClientRect().height*1.2}
 try{R.setPointerCapture(e.pointerId)}catch{}
}
R.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return
 if(!moved&&abs(e.clientY-drag.start)<5)return
 moved=true;let d=e.clientY-drag.y;drag.y=e.clientY
 if(d>0){advance(d/drag.scale);animate()}
}
R.onpointercancel=R.onlostpointercapture=R.onpointerup=e=>{
 if(drag?.id===e.pointerId){drag=null;animate()}
}
R.onclick=e=>{if(!moved||!e.detail)tap();moved=false}
R.onkeydown=e=>{
 if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();tap()}
}
function advance(by){
 if(height>=1)return
 let old=height;height=K(height+by);hold=0;playedTo=-1
 let i=min(15,max(0,Math.ceil(height*16)-1))
 if(i!==Math.ceil(old*16)-1||height===1){
  note(i,height===1)
  if(height===1&&voices)release(1.3)
  set('#live',L('the flag is {n}% of the way up.',{n:min(height===1?100:99,round(height*100))}))
 }
 if(height===1){
  finish=age;stopFinger();playing=false
  if(calm.matches)raised()
 }
}
function raised(){
 let t=age,focus=R===document.activeElement||W.contains(document.activeElement)
 page('up',title(z));age=t
 alt(L('the flag catches the morning sun.')+' '+desc())
 para(L('the heron has a few things to say.'))
 button(row(),'meet the country',()=>readFact(0),'go','meet')
 notice('the flag catches the morning sun.')
 describe([desc(),L('a mouse has arrived with flowers.'),L('the tuba would play it that way again.')].join('\n\n'))
 more();show(focus);animate()
}
function readFact(i){
 card=i
 let [k,s]=fact(z,i)
 page('read',k)
 alt(L('the heron in a red sash holds the card very close.'))
 para(s,'reading')
 button(row(),i+1===z[5].length?'and finally…':'next fact',()=>i+1===z[5].length?finishFacts():readFact(i+1),'go','next')
 extra('large print',()=>large(k+'\n\n'+s))
 show();readCard(k+'. '+s)
}
function finishFacts(){
 page('end',title(z))
 alt(L('the heron in a red sash holds the card very close.'))
 para(L('visitors welcome. bring snacks.'),'reading')
 if(!demo)button(row(),'give someone an office',give,'go','give')
 else button(row(),'found a country',()=>maker(),'go','make')
 let all=z[5].map((_,i)=>fact(z,i).join('\n')).join('\n\n')
 describe([desc(),all,L('visitors welcome. bring snacks.'),L('the goose lifts one wing to salute.')].join('\n\n'))
 souvenirs()
 extra('play again',()=>begin(),'again')
 if(!demo)more()
 show();readCard(L('visitors welcome. bring snacks.'));animate()
}
function sash(focus=true){
 notes=tune(z[2]);page('sash',z[6]?L('an office for {name}',{name:iso(z[6])}):L('there’s an office for you.'))
 alt(L('the heron is looking for somewhere to put the pin.'))
 para(title(z),'tag');para(jobName(z),'reading')
 button(row(),'put on the sash',()=>{
  listen();mode='pin';clock=now();age=0;played=-1;position=0
  W.querySelector('.row').remove()
  notice('the heron is looking for somewhere to put the pin.')
  $('h1').focus({preventScroll:true});animate()
 },'go','pin')
 if(owner)more()
 show(focus)
}
function pinned(){
 page('pinned',jobName(z));alt(L('the heron fastens a red sash with a gold pin.'))
 para(L('by appointment of {name}',{name:iso(z[2])}),'tag')
 if(z[6])para(z[6],'reading')
 notice('the pin is in. three bars went beautifully.')
 button(row(),'see the country',()=>{
  z=[...z.slice(0,7),null];owner=false;begin()
 },'go','see')
 extra('play again',()=>sash(),'again')
 more();show()
}
function redraw(){
 if(away||job||!mode)return
 let g=C.getContext('2d'),still=calm.matches,t=still?0:age
 if(mode==='make'||mode==='ready'||mode==='give'){
  let a=mode==='make'?selection:z
  if(a)g.drawImage(flag(a[3],a[4]),0,0,C.width,C.height)
  return
 }
 frame(g,800,1000,()=>{
  if(mode==='read'||mode==='end')return reading(z,t,mode==='read'?card:z[5].length,mode==='end'?(still?1:E((age-.74)/.7)):0,true)
  if(['pin','pinned','sash'].includes(mode)){
   let u=mode==='sash'?0:mode==='pinned'?1:K(age/(16*bar))
   return appointment(z,t,still?+(u>=.8):u)
  }
  if(mode==='pull'){
   let k=height*16,f=k-floor(k),h=still?height:(floor(k)+E(f)*.75+.25*f)/16
   let open=finish<0?0:E((age-finish)/1.08)
   ceremony(z,t,{h,open,still,tug:still?0:sin(f*PI)*exp(-hold*6),strain:height&&height<1?E((hold-.56)/1.52):0,
    sit:height>0&&height<1&&hold>3.25&&!drag,band:height&&hold<.45&&!still?1:0})
  }else ceremony(z,t,{h:1,open:1,still:true})
 })
}
function animate(){
 cancelAnimationFrame(raf)
 if(away||job)return
 let time=now(),d=min(.12,time-clock);age+=d;clock=time
 let run=false
 if(mode==='pull'){
  if(playing){
   advance(d/(16*beat))
   if(mode!=='pull')return
  }else if(height&&height<1){
   let old=hold;hold+=d
   if(old<.63&&hold>=.63)notice('the band holds the note.')
   if(old<1.94&&hold>=1.94)notice('the tuba’s eyes are watering.')
   if(!drag&&hold>=3.25&&playedTo!==16){notice('a little sit-down for the tuba.');playedTo=16}
   
  }
  if(finish>=0&&age>=finish+1.1)return raised()
  run=playing||finish>=0||height&&hold<3.4||!calm.matches&&age<3.1
 }else if(mode==='up')run=!calm.matches&&age<15
 else if(mode==='end'){
  run=!calm.matches&&age<1.57
  if(!run){notice('the goose salutes. a little late.');alt(L('the goose lifts one wing to salute.'))}
 }else if(mode==='pin'){
  if(age>=16*bar+.32)return pinned()
  position=min(15,floor(age/bar));note(position,position===15);run=true
 }
 redraw()
 if(run)raf=requestAnimationFrame(animate)
}
S.onclick=()=>{
 if(away||job)return
 sound=!sound;retry=false;soundLabel()
 if(!sound)return hush()
 listen()
 if(mode==='pull'&&height&&height<1)note(min(15,max(0,Math.ceil(height*16)-1)))
 if(mode==='read')readCard(fact(z,card).join('. '))
 if(mode==='end')readCard(L('visitors welcome. bring snacks.'))
}
const spec={width:864,height:1080,fps:30,bitrate:4300000}
async function save(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(file!==f&&picture!==f||away)return
 let a=put(document.body,'a')
 a.download=f.name;a.href=URL.createObjectURL(f);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 notice('nothing saved? open this page in your browser.')
}
// An audio WebM is preferable to losing the tuba on a phone without an AAC encoder.
const webType='video/webm;codecs=vp8,opus'
function webMovie(r,audio,signal,progress){

 return new Promise((resolve,reject)=>{
  let ctx,stream,rec,frame,deadline,parts=[],done=false,complete=false
  function end(ok){
   if(done)return
   done=true;clearTimeout(deadline);cancelAnimationFrame(frame)
   try{if(rec&&rec.state!=='inactive')rec.stop()}catch{}
   stream?.getTracks().forEach(t=>t.stop());G.close(ctx)
   if(ok&&parts.length)resolve(new Blob(parts,{type:'video/webm'}))
   else reject()
  }
  let fail=()=>end(false)
  signal.addEventListener('abort',fail,{once:true})
  try{
   ctx=new(window.AudioContext||window.webkitAudioContext)({sampleRate:48000})
   let started=ctx.resume(),dst=ctx.createMediaStreamDestination(),src=ctx.createBufferSource()
   src.buffer=audio;src.connect(dst)
   let cv=canvas(spec.width,spec.height),g=cv.getContext('2d')
   film(g,0,r);stream=cv.captureStream(spec.fps);stream.addTrack(dst.stream.getAudioTracks()[0])
   rec=new MediaRecorder(stream,{mimeType:webType,videoBitsPerSecond:spec.bitrate})
   rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data)}
   rec.onstop=()=>end(complete);rec.onerror=fail
   deadline=setTimeout(fail,(seconds+6)*1000)
   started.then(()=>{
    if(done)return
    rec.start()
    let zero=ctx.currentTime+.04,last=-1
    src.start(zero)
    function step(){
     if(done)return
     if(ctx.state!=='running')return fail()
     try{
      let t=max(0,ctx.currentTime-zero),n=floor(t*spec.fps)
      if(n!==last){last=n;film(g,min(t,seconds),r);progress(K(t/seconds))}
      if(t>=seconds){complete=true;rec.stop()}
      else frame=requestAnimationFrame(step)
     }catch{fail()}
    }
    step()
   }).catch(fail)
  }catch{fail()}
 })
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
 let canvas=el('canvas'),frames=[],err,video,audio,head,first
 canvas.width=v.width;canvas.height=v.height
 let g=canvas.getContext('2d',{alpha:false})
 function check(){if(err||signal.aborted)throw 0}
 function encoder(C,config,i){
  let q=new C({error:e=>err=e,output:(chunk,m)=>{
   if(i===2){first??=chunk.timestamp;head??=m.decoderConfig?.description}
   let t=round((chunk.timestamp-(i===2?first:0))/1000)
   if(t>=seconds*1000)return
   let data=new Uint8Array(chunk.byteLength);chunk.copyTo(data)
   frames.push([t,tag(0xa3,bytes(128+i,t>>8,t,chunk.type==='key'?128:0),data)])
  }})
  q.configure(config);return q
 }
 try{
  check()
  audio=encoder(AudioEncoder,a,2);video=encoder(VideoEncoder,v,1)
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
   check();film(g,i/30,x)
   let frame=new VideoFrame(canvas,{timestamp:round(i*1e6/30)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(seconds*30))
  }
  await video.flush();check()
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
  for(let q of [audio,video])if(q&&q.state!=='closed')q.close()
  canvas.width=canvas.height=0
 }
}
let moviePlan
function planFor(r){
 if(moviePlan?.room===r)return moviePlan.ready
 let readyPlan=(async()=>{
  let lib=await import('/weightless/movie.js').catch(()=>null)
  await ready
  let sound=score(r),test={}
  if(lib)try{test=await lib.canFilm({...spec,sound})}catch{}
  let web=!test.ok,fixed=web&&!!(window.VideoEncoder&&window.AudioEncoder&&window.AudioData&&window.VideoFrame)
  if(web&&!fixed&&!(window.MediaRecorder?.isTypeSupported?.(webType)&&C.captureStream))throw 0
  return {lib,sound,web,fixed,fast:test.how==='fast'||fixed}
 })()
 moviePlan={room:r,ready:readyPlan}
 return readyPlan
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(mode!=='ready'||away||demo)return
 if(file)return save(file)
 let plan=prepared,r=z
 resetShare();hush()
 let token=job=new AbortController(),signal=token.signal
 let buttons=[...document.querySelectorAll('button:enabled')].filter(b=>b!==F)
 buttons.forEach(b=>b.disabled=true)
 function progress(f){if(!signal.aborted)F.textContent=L('cancel · {n}%',{n:round(K(f)*100)})}
 function end(){
  if(token!==job)return
  job=null
  buttons.forEach(b=>b.disabled=false)
  F.textContent=L(file?'send or save':prepared?'tap to record':'as a video')
  redraw()
 }
 signal.addEventListener('abort',end,{once:true});progress(0)
 try{
  if(!plan){
   plan=await planFor(r)
   if(signal.aborted)return
   if(!plan.fast){prepared=plan;return}
  }
  let draw=(ctx,t)=>film(ctx,t,r)
  let blob
  if(plan.fixed){
   try{blob=await fixedWebm(r,plan.sound,signal,progress)}
   catch{
    if(signal.aborted)return
    if(!window.MediaRecorder?.isTypeSupported?.(webType)||!C.captureStream)throw 0
    prepared={...plan,fixed:false,fast:false};return
   }
  }else blob=plan.web?await webMovie(r,plan.sound,signal,progress):
   (await plan.lib.film({...spec,draw,sound:plan.sound,seconds,signal,onProgress:progress})).blob
  if(!blob?.size)throw 0
  if(!signal.aborted)file=new File([blob],L(plan.web?'country.webm':'country.mp4'),{type:blob.type})
 }catch{if(!signal.aborted){moviePlan=prepared=null;notice('no video this time. try the link.')}}
 finally{end()}
}

new MutationObserver(()=>{
 if(!lang)return
 for(let node of [I,...I.querySelectorAll('button')])for(let t of node.childNodes)
  if(t.nodeType===3&&dict.has(t.data)&&L(t.data)!==t.data)t.data=L(t.data)
 if(!B.hidden)B.setAttribute('aria-label',L('the link. use copy, or press and hold'))
}).observe(I,{childList:true,subtree:true})
function load(){
 here=location.href;job?.abort();hush();sound=retry=owner=false
 if($('#bigger')?.open)$('#bigger').close()
 z=sample;lang=home;demo=true;set('#bad','')
 if(location.hash||/\/you(?:\/index\.html|\/)?$/.test(location.pathname)){
  try{z=check(G.read());lang=z[1];demo=false}
  catch{set('#bad',L("part of this link is missing. here's one anyway."))}
 }
 document.documentElement.lang=lang?'es':'en'
 if(z[7]===null)begin(false);else sash(false)
}
function navigate(){if(here!==location.href)load()}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
G.nap(()=>{
 away=true;stopFinger();cancelAnimationFrame(raf);job?.abort();hush()
 if(playing)stopAuto()
 if(sound){sound=false;retry=true;soundLabel()}
},()=>{
 away=false;navigate();clock=now();animate()
})
calm.onchange=()=>{clock=now();animate()}

function paintings(){return ['field','band','crowd'].map(s=>'/country/'+s+'.webp')}

load()
ready.then(redraw)
window.COUNTRY={seconds,ready,draw:(ctx,t)=>film(ctx,Number.isFinite(t)?min(seconds,max(0,t)):0,sample)}
})()