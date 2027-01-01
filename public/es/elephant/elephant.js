/* For the friend who asked to be reminded. Up to three things, one red knot in a piece of string for each, and an elephant who carries them over and holds them out. Untie one when it’s done. It says once that she won’t ring and that anything that really matters, medicine first, needs a real alarm. It never calls anybody forgetful, or old. What’s to be remembered is in the link, and which knots are undone stays on that phone: pointcast.xyz/elephant/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),set=(s,x)=>$(s).textContent=x,
 C=$('#street'),M=$('#maker'),D=$('#picture'),H=$('#hold'),F=$('#film'),S=$('#sound'),
 info=$('#status'),link=$('#link'),foot=$('footer'),keep=$('#keeps'),warning=$('#caution'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),es=/^es\b/i.test(document.documentElement.lang),
 {PI,cos,sin,abs,min,max,floor,round}=Math,tau=2*PI,now=()=>performance.now()/1000,
 K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),iso=s=>'\u2068'+s+'\u2069'
const copy=`
pointcast|pointcast
a note.|una nota.
from the elephant|de la elefanta
a picture of the whole note. it won’t update.|la imagen incluye toda la nota. no se actualizará.
sound off|sin audio
sound on|sonido
retry sound|reintentar
write one|escribir
edit mine|editar
an elephant with red string around her trunk|una elefanta con un hilo rojo en la trompa
see her walk|verla venir
skip the walk|saltar
hold, then release to untie|mantén y suelta para desatar
untie in one tap|toca y desata
for later|para luego
tie it again|volver a atar
undo|deshacer
share the note and knots|compartir nota y nudos
write a reminder|hacer una nota
copy link|copiar
lock screen|pantalla de bloqueo
for the door|en la puerta
in large letters|en letra grande
this note won’t ring. set an alarm for anything you can’t miss.|esta nota no va a sonar. pon una alarma para lo que no se te pueda pasar.
go back|volver
one to three things · 40 letters each|de una a tres cosas · 40 letras por cosa
by when · optional · 40 letters|para cuándo · opcional · 40 letras
try it|probar
for myself|para mí
save this link to find her again.|guarda este enlace para volver a verla.
send it|enviar
as a video|en video
save picture|guardar
print it|imprimir
thing {n}|cosa {n}
the cake|el pastel
before eight|antes de las ocho
the first thing goes here.|aquí va la primera cosa.
up to 40 letters, please.|hasta 40 letras, por favor.
a little shorter for the link, please.|un poco más corto para que quepa en el enlace.
this link is incomplete. the note couldn’t be read.|el enlace está incompleto. no se pudo leer la nota.
she brought {thing}.|te trajo {thing}.
she’s on her way with {thing}.|ya viene con {thing}.
she’s waiting with you.|se queda contigo.
the string’s in your pocket.|ya tienes el hilo en el bolsillo.
untied|sin nudo
still tied|con nudo
one knot left.|queda un nudo.
{n} knots left.|quedan {n} nudos.
hold, then release to untie · {n}|mantén y suelta para desatar · {n}
the knot is for {thing}.|este nudo es para {thing}.
hold a little longer, or use the one-tap button.|mantén el dedo un poco más o usa el botón de un toque.
your note is right here.|aquí está tu nota.
i’ll keep this end of the string.|yo sujeto esta punta del hilo.
i’m here. we can sit a minute.|aquí estoy. nos podemos sentar un ratito.
a note back.|una respuesta.
an earlier note. here’s the latest one i saw.|llegó una nota anterior. esta es la última que vi.
this browser can’t keep the knots. keep this tab open or save the updated link.|este navegador no guarda los nudos. deja abierta la pestaña o guarda el enlace actualizado.
anyone with the link can read the note.|quien tenga el enlace puede leer la nota.
hold the picture to save it. check the clock and buttons in the preview. anyone can see this note.|mantén pulsada la imagen para guardarla. revisa el reloj y los botones en la vista previa. cualquiera podrá leer la nota.
one sheet. you can also press and hold the picture.|una hoja. también puedes mantener pulsada la imagen.
i couldn’t make the picture here. try the link.|aquí no pude hacer la imagen. prueba con el enlace.
silent video|video sin sonido
cancel · {n}%|parar · {n}%
tap to record|grabar
send or save|compartir
no video this time. try the link.|esta vez no salió el video. prueba con el enlace.
close|listo
the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
use copy or press and hold|toca copiar o mantén el dedo encima
show the link|ver enlace
copy the link|copiar enlace
link copied |enlace copiado 
elephant.mp4|elephant.mp4
elephant.png|elephant.png
a note|una nota
for you.|para ti.
sound in the video|sonido en el video
an elephant with a flower behind one ear|una elefanta con una flor detrás de la oreja
a parcel|un paquete
keys|llaves
a passport|un pasaporte
a cake|un pastel
an umbrella|un paraguas
a charger|un cargador
tickets|boletos
the bins|la basura
a lunchbox|una lonchera
a library book|un libro de la biblioteca
glasses|lentes
swimming things|cosas para nadar
the good dish|la fuente buena
flowers|flores
a birthday card|una tarjeta de cumpleaños
a dog leash|una correa
a blue folder|una carpeta azul
a phone|un teléfono
a wallet|una cartera
a water bottle|una botella de agua
the milk|la leche
bread|pan
a coat|un abrigo
a scarf|una bufanda
a hat|un sombrero
a shopping bag|una bolsa
a present|un regalo
a laptop|una computadora
headphones|audífonos
a backpack|una mochila
a toothbrush|un cepillo de dientes
a camera|una cámara
a teddy bear|un osito
i remember a tuesday when every sheet on the line was blue.|recuerdo un martes en que todas las sábanas del tendedero eran azules.
i remember the rain. it started at one end of the street.|me acuerdo de la lluvia. empezó en una punta de la calle.
i remember what the man on the ferry said. “my hat’s gone on ahead.”|recuerdo lo que dijo el señor del ferry. «mi sombrero se me adelantó».
i remember a peach so good we ate it over the sink.|recuerdo un durazno tan rico que nos lo comimos sobre el fregadero.
i remember the little square of sun the cat moved into.|recuerdo el cuadrito de sol al que se mudó el gato.
i remember the sound of my mother peeling an orange.|recuerdo el sonido de mi mamá al pelar una naranja.
i remember the sea before i knew what it was called.|recuerdo el mar desde antes de saber cómo se llamaba.
i remember a train stopping to let a goose make up its mind.|recuerdo un tren que paró para que un ganso se decidiera.
i remember the sound of a key in a door that isn’t there anymore.|recuerdo el sonido de una llave en una puerta que ya no está.
i remember the last light to go out in the hotel. it was the kitchen.|recuerdo la última luz que se apagó en el hotel. era la de la cocina.
i remember the first time i heard my feet on a wooden bridge.|recuerdo la primera vez que oí mis pasos en un puente de madera.
i remember the lady at the bakery humming both parts.|recuerdo a la señora de la panadería tarareando las dos voces.
i remember a snowman with warm bread for a nose.|recuerdo un muñeco de nieve con un pan tibio por nariz.
i remember how far a red balloon went before it was a dot.|recuerdo lo lejos que llegó un globo rojo antes de ser un puntito.
i remember the waiter who brought a saucer of water for a bee.|recuerdo al mesero que le trajo un platito de agua a una abeja.
i remember a piano going up the stairs. one note at a time.|recuerdo un piano que subía la escalera. nota por nota.
i remember a shop that sold nothing but buttons. it had a very big door.|recuerdo una tienda que solo vendía botones. tenía una puerta enorme.
i remember the dent in the grass where we’d been sitting.|recuerdo la huella que dejamos en el pasto al sentarnos.
i remember a little dog carrying a very long stick. sideways, through the gate.|recuerdo un perrito con un palo larguísimo. pasó de lado por la reja.
i remember when the clock stopped. the birds carried on.|recuerdo cuando se paró el reloj. los pájaros siguieron cantando.
i remember the warm side of a brick wall in november.|recuerdo el lado tibio de un muro de ladrillo en noviembre.
i remember my first pocket. i kept a stone in it.|recuerdo mi primer bolsillo. guardaba una piedra.
i remember the moon in a bucket. even the handle was bright.|recuerdo la luna en una cubeta. hasta el asa brillaba.
i remember the day the cherries came. the bus driver had two behind one ear.|recuerdo el día que llegaron las cerezas. el chofer llevaba dos detrás de la oreja.
i remember who taught me this knot. she had to show me twice.|recuerdo quién me enseñó este nudo. me lo tuvo que enseñar dos veces.
`
const rows=copy.trimStart().split('\n').filter(Boolean).map(x=>x.split('|')),dict=new Map(rows),
 L=(s,v={})=>(es&&dict.get(s)||s).replace(/\{(\w+)\}/g,(_,k)=>v[k]),
 names=rows.slice(-58,-25).map(x=>x[+es]),memories=rows.slice(-25).map(x=>x[+es])
// Specific phrases first. The original spelling always stays on the note.
const matches=[
 [14,/birthday cards?|greeting cards?|tarjetas? (de |del |para )?(cumpleanos|cumple|felicitacion)|felicitacion/],
 [15,/dog'?s? (lead|leash)|leash|dog lead|correas?|trailla/],
 [11,/swim(ming)? (kit|gear|suits?|things|trunks|costumes?)|swimsuits?|trunks|goggles|bathing suits?|trajes? de bano|natacion|alberca|piscina|banador(es)?|malla|cosas para nadar/],
 [30,/tooth ?brush(es)?|cepillos? (dental(es)?|de dientes)/],
 [9,/library books?|libros?|biblioteca/],
 [21,/bread|baguettes?|pan|bolillos?/],[2,/passports?|pasaportes?/],
 [4,/umbrellas?|paraguas|sombrillas?/],[5,/chargers?|charging (cable|cord)|cargador(es)?|cable de carga/],
 [6,/tickets?|tiquets?|boletas?|tiquetes?|boarding pass(es)?|boletos?|entradas?|billetes?|pasajes?|pases? de (abordar|embarque)/],
 [9,/books?/],
 [7,/bins?|garbage|trash|recycling|rubbish|basura|reciclaje|contenedor(es)?/],
 [8,/lunch( ?box(es)?)?|loncheras?|tuper(es)?|tupper|vianda|fiambreras?|almuerzo/],
 [10,/glasses|sunglasses|specs|gafas|anteojos|lentes/],
 [12,/dishes|dish|platters?|casserole|plates?|fuentes?|refractarios?|platos?|bandejas?|moldes?/],
 [13,/flowers?|bouquets?|roses|tulips?|flor(es)?|ramos?|rosas|tulipanes/],
 [16,/folders?|binders?|carpetas?|archivador(es)?/],
 [19,/water bottles?|bottles? of water|water|botellas?( de agua)?|agua|termos?/],
 [20,/milk|leche/],[22,/coats?|jackets?|abrigos?|chamarras?|chaquetas?|camperas?/],
 [23,/scar(f|ves)|bufandas?/],[24,/hats?|caps?|beanie|gorros?|gorras?|sombreros?/],
 [25,/(shopping |grocery |reusable )?bags?|bolsas?/],[26,/presents?|gifts?|regalos?|obsequios?/],
 [27,/laptops?|computers?|portatil(es)?|computadoras?|ordenador(es)?|compu/],
 [28,/headphones|earbuds|earphones|audifonos|auriculares|cascos/],
 [29,/backpacks?|rucksacks?|schoolbags?|mochilas?/],[31,/cameras?|camaras?/],
 [32,/teddy( bear)?|peluches?|ositos?/],[18,/wallets?|purse|carteras?|billeteras?|monederos?/],
 [1,/keys?|keyring|llaves?|llaveros?/],[3,/cakes?|pastel(es)?|tortas?|tartas?|bizcochos?|ponque/],
 [17,/phones?|cellphones?|mobiles?|call|ring|telefonos?|celular(es)?|movil(es)?|llam(a|ar|ale|arle)|marca(le|r)?/]
].map(([k,re])=>[k,new RegExp('(?:^|[^\\p{L}\\p{N}])(?:'+re.source+')(?![\\p{L}\\p{N}])','u')])
function kind(s){
 let x=s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/’/g,"'").replace(/-/g,' ')
 return matches.find(([,re])=>re.test(x))?.[0]||0
}
const clean=s=>s.normalize().trim().replace(/\s+/gu,' '),
 good=s=>typeof s==='string'&&s.length<=1024&&s===clean(s)&&G.letters(s).length<=40&&
 /[^\p{M}\p{C}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&
 !/[\x00-\x1f\x7f-\x9f\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ud800-\udfff]/u.test(s),
 int=(x,n)=>Number.isInteger(x)&&x>=0&&x<=n,
 uid=()=>Array.from(crypto.getRandomValues(new Uint32Array(2)),x=>x.toString(16).padStart(8,'0')).join(''),
 make=(terms,when,m=floor(25*Math.random()))=>[uid(),terms,when,m,0,'0'.repeat(terms.length),0],
 sample=make([L('the cake')],L('before eight'),2),
 url=v=>location.origin+'/es/elephant/you/#'+G.write(v)
function valid(v){
 if(!Array.isArray(v)||v.length!==7)return false
 let [id,items,when,m,type,state,rev]=v
 return typeof id==='string'&&/^[\da-f]{16}$/.test(id)&&Array.isArray(items)&&items.length>0&&items.length<=3&&
 items.every(good)&&(when===''||good(when))&&int(m,24)&&int(type,3)&&typeof state==='string'&&
 state.length===items.length&&/^[012]+$/.test(state)&&int(rev,999999999)&&
 (rev>0?type!==0:(type===0||type===3)&&/^0+$/.test(state))&&G.write([...v.slice(0,6),999999999]).length<=4096
}
let note,mode,selected=0,state,rev,away=false,job,raf,t=14,stamp,untying,grip,file,plan,muted=true,ac,here
const active=()=>note[1][selected],left=()=>[...state].filter(x=>x!=='1').length,
 status=x=>L(x==='1'?'untied':x==='2'?'for later':'still tied'),
 summary=()=>[note[2],...note[1].map((s,i)=>iso(s)+' · '+status(state[i]))].filter(Boolean).join('\n')


let c
const ink='#202b44',night='#153849',violet='#646595',blue='#9399ca',lilac='#b9b9e3',pink='#f19991',
 gold='#ffbb42',sun='#ffe38e',cream='#fff4d3',white='#fffdf1',jam='#a42339',red='#eb3b36',
 teal='#14746e',leaf='#56ae84',brown='#854537',black='#141d32'
function at(x=0,y=0,z=1,a=0,h=z){c.save();c.translate(x,y);c.rotate(a);c.scale(z,h)}
function pop(){c.restore()}
function shape(f,s,w=0){
 let q=new Path2D('M'+s)
 if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(q)}else{c.fillStyle=f;c.fill(q)}
}
function line(f,x,y,X,Y,w=2){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function box(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(!r){c.fillRect(x,y,w,h);return}
 r=min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y)
 for(let a of [[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y],[x,y,x+w,y]])c.arcTo(...a,r)
 c.fill()
}
function o(f,x,y,w,h=w,a=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,a,0,tau);c.fill()}
function grad(y,b,...colors){
 let g=c.createLinearGradient(0,y,0,b)
 colors.forEach((f,i)=>g.addColorStop(i/(colors.length-1),f));return g
}
function font(n,serif=false){c.font=serif?'italic '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif'}
function text(s,x,y,n,w,f=ink,serif=false){
 font(n,serif);c.textAlign='center';c.textBaseline='middle';c.direction=G.way(s);c.fillStyle=f;c.fillText(s,x,y,w)
}
function block(s,x,y,w,h,n,rows=3,f=ink){
 let best=0,lines
 font(48)
 for(let i=1;i<=rows;i++){
  let a=i===1?[s]:G.fold(s,Math.ceil(G.letters(s).length/i),i)
  let z=min(n,h/(a.length*1.24),...a.map(r=>48*w/max(1,c.measureText(r).width)))
  if(z>best){best=z;lines=a}
 }
 lines.forEach((r,i)=>text(r,x,y+(i-(lines.length-1)/2)*best*1.24,best,w,f))
}
function flower(x,y,z,f=white){
 at(x,y,z)
 for(let j=0;j<6;j++){c.rotate(PI/3);o(f,0,-7,4,6)}
 o(brown,0,0,5);o(gold,0,-1,4);pop()
}
function string(x,y,z,a=0,u=1){
 at(x,y,z,a)
 for(let j of [-1,1]){
  at(0,0,j,0,1)
  for(let [f,w] of [[jam,5],[red,3.3]]){
   shape(f,'0 0Q9 5 10 '+(11+u*6)+'T'+(20+16*(1-u))+' '+(20*u+8),w)
   if(u>.01){at(0,0,u);shape(f,'0 0C36 5 30 -28 16 -20Q7 -16 0 0',w);pop()}
  }
  if(u>.7)shape('#ff9a68','9 -11Q16 -23 22 -17',1.5)
  pop()
 }
 o(jam,0,1,6);o(red,0,0,5);o('#ff9974',-1,-2,2);pop()
}
function heart(x,y,z){
 at(x,y,z);shape(red,'0 11Q-19 -1 -11 -9Q-6 -15 0 -8Q8 -16 13 -7Q17 0 0 11');pop()
}
// Each keepsake sits on the same little shelf, the tip of her trunk.
function thing(k,s){
 function handle(y){shape(ink,'-17 '+y+'q0 -32 34 0',6)}
 function card(f,x=-34,y=-33,w=68,h=66){
  box(ink,x-2,y-2,w+4,h+4,7);box(f,x,y,w,h,5)
 }
 function ring(x,y,r,f=gold){
  o(ink,x,y,r+2);o(f,x,y,r);o(ink,x,y,r*.48);o(cream,x,y,r*.35)
 }
 function marks(x,y){for(let i=0;i<3;i++)box('#fff4da99',x,y+6*i,20-i*4,2)}
 function tie(){box(red,-4,-29,8,65);box(red,-35,-4,70,8);string(0,-22,.78)}
 switch(k){
 case 0:
  card('#d28a46',-39,-28,78,60);box('#efb971',-39,-28,76,50,5)
  box(brown,-23,-28,3,60);box(brown,-39,-13,78,3);string(-22,-14,.6,.14)
  at(4,5,1,-.09);box('#b97d42',-31,-14,65,36,2);box(white,-32,-16,65,36,2)
  block(s,0,2,60,32,11,4);pop();break
 case 1:
  for(let j of [-1,1]){
   at(0,-19,1,j*.44)
   box(ink,-7,9,14,47,3);box(gold,-5,9,10,45,2)
   for(let i of [35,46])box(gold,1,i,13,7)
   ring(0,0,16,j===1?gold:lilac);pop()
  }
  ring(0,-30,9,red);break
 case 2:
  card('#153c63',-28,-38,56,74);box('#487793',-24,-36,2,68)
  o(gold,1,-1,16);o(night,1,-1,14);o(gold,1,-1,8,15);o(night,1,-1,6,14)
  for(let j of [-7,1,8])line(gold,-12,j,14,j,1.8)
  box(gold,-14,-28,30,4);box(gold,-8,22,18,3);break
 case 3:
  o(ink,0,31,44,8);o('#7acec9',0,29,43,7);box(brown,-35,-11,70,40,5)
  box('#eaa353',-33,0,66,22);box(cream,-33,8,66,6)
  o(white,0,-11,36,11)
  for(let i=-3;i<=3;i++)o(white,i*10,-8+3*cos(i),6,9-i%2*3)
  for(let i of [-22,-10,14,25])o(pink,i,-11,3,1.5,i)
  for(let i of [-16,1,17]){
   shape(teal,i+' -21q-1 -13 9 -16',2.7)
   o(jam,i,-20,8,8);o(red,i,-22,7,7);o(white,i-2,-24,2)
  }
  break
 case 4:
  shape(ink,'0 -39V23q0 21 15 10q4 -4 3 -8',5)
  shape(jam,'-43 2Q-41 -33 0 -35Q41 -33 43 2Q28 -6 15 3Q0 -5 -15 3Q-27 -6 -43 2')
  shape(red,'-43 0Q-37 -35 0 -34Q-24 -26 -25 -2Z')
  shape(gold,'-18 1Q-16 -27 0 -34Q16 -27 18 1Q0 -5 -18 1');o(gold,0,-36,3);break
 case 5:
  shape(night,'-15 10C-48 50 40 44 30 -8Q28 -20 22 -21',7)
  shape(cream,'-15 10C-48 50 40 44 30 -8Q28 -20 22 -21',4)
  at(-12,-5,1,.3);for(let i of [-8,8])box(ink,i-2,-33,5,14,2)
  card(white,-19,-21,38,36);shape(gold,'3 -17L-9 -2H0L-5 10L10 -6H1Z');pop()
  box(ink,14,-36,12,21,3);box(cream,16,-38,8,9);break
 case 6:
  for(let j of [-1,1]){
   at(0,j*9,1,.33*j);card(j===1?gold:pink,-36,-18,72,36)
   for(let i=-15;i<=15;i+=7)line(ink,15,i,15,i+3)
   for(let i=0;i<4;i++)box(ink,21+i*3,-9,i%2+1,18)
   heart(-10,0,.85);pop()
  }break
 case 7:
  for(let i of [-1,1]){
   at(i*18,i*4,.86)
   o(ink,12,32,7);o(ink,-11,32,7)
   card(i===1?teal:violet,-18,-24,36,55);box(ink,-23,-31,46,9,3);box(leaf,-22,-33,44,6,2)
   box(ink,-9,-40,18,8,3);box(cream,-10,-10,20,15,2);pop()
  }break
 case 8:
  handle(-16);card(red,-36,-21,72,52);box(gold,-36,-19,72,13,4);box(cream,-6,-12,12,14,2);heart(0,15,.71);break
 case 9:
  card(brown,-27,-35,54,69);box(white,-23,-29,50,64,3);box(teal,-27,-36,51,65,4)
  box(leaf,-21,-36,3,64);flower(4,-8,1);marks(-5,10);shape(red,'6 30h10v13l-5 -4 -5 4Z');break
 case 10:case 11:
  if(k===11){card(teal,-29,-36,56,69);for(let j=0;j<4;j++)box(sun,-28,j*15-30,54,6)}
  shape(ink,'-39 0Q-36 -34 -14 -22M39 0Q36 -34 14 -22M-6 -1Q0 -9 6 -1',4)
  for(let j of [-1,1]){
   o(k===11?red:ink,j*21,4,20,k===11?14:18)
   o('#b6eaec',j*21,4,16,k===11?10:14)
   line(white,j*21-6,8,j*21+2,-3,4)
  }break
 case 12:
  o(ink,0,3,43,31);o(white,0,2,41,29);o('#3676a1',0,2,37,25);o(cream,0,2,28,18)
  for(let j=0;j<16;j++)o(white,33*cos(tau*j/16),2+21*sin(tau*j/16),2)
  flower(0,2,1.2,blue);break
 case 13:
  for(let i of [-2,-1,0,1,2]){
   line(teal,0,36,i*14,-24+10*abs(i),4)
   o(leaf,i*11,1,9,16,i);flower(i*14,-29+9*abs(i),1.11,[white,pink,sun,red,white][i+2])
  }
  shape('#edab62','-30 -4L9 38L30 -4L0 9Z');string(0,17,.65);break
 case 14:
  at(0,0,1,-.18);card(white,-30,-35,60,70)
  for(let i of [-14,0,14]){line(ink,i,-2,0,18,1);o(i?red:gold,i,-8-abs(i?0:10),10,13)}
  string(0,18,.46);pop();break
 case 15:
  shape(ink,'-14 -8C-72 -52 -9 -50 -31 -9S42 47 33 -29',7)
  shape(red,'-14 -8C-72 -52 -9 -50 -31 -9S42 47 33 -29',4)
  ring(32,-30,8)
  for(let j=0;j<2;j++)o(j?ink:jam,0,-8,28-j*10,16-j*10)
  box(red,-31,-9,64,11,4);ring(3,6,10);o(gold,3,23,12);heart(3,23,.56);break
 case 16:
  box(ink,-37,-30,39,22,4);card('#3672c0',-36,-23,72,53)
  box(white,-31,-18,62,31,2);box('#58ade5',-37,-11,74,42,5);box(cream,-30,-5,23,8);break
 case 17:case 27:
  card(ink,k===17?-21:-34,-35,k===17?42:68,k===17?72:58)
  box('#5ebbc3',k===17?-17:-29,-30,k===17?34:58,k===17?55:48,4)
  heart(0,-6,1)
  if(k===17)o(white,0,31,3);else box(violet,-41,24,82,8,4)
  break
 case 18:
  card(brown,-34,-21,68,49);box(gold,-25,-29,44,11,2);box(jam,-33,-16,67,44,5)
  box(brown,7,-7,31,23,3);o(sun,22,5,5);break
 case 19:case 20:
  box(ink,-10,-39,20,17,4);box(red,-10,-38,20,8,3)
  card(k===19?'#63cbdb':white,-18,-26,36,62);box(blue,-17,-4,34,24)
  flower(0,7,.8);line(white,-11,-21,-11,-11,3);break
 case 21:
  at(0,0,1,-.73);o(brown,0,0,20,48);o(gold,-2,-2,18,45)
  for(let i of [-25,-9,8,24])o(cream,-4,i,12,4,.42);pop();break
 case 22:
  shape(teal,'-12 -32L-29 -25L-43 9L-29 16L-21 0L-26 35H26L21 0L29 16L43 9L29 -25L12 -32Z')
  shape(sun,'-13 -34L-19 -21L-4 -8L0 -29L5 -8L19 -21L12 -34Z')
  for(let y of [-3,11,25])o(gold,0,y,3);break
 case 23:
  for(let j of [-1,1]){
   at(12*j,4,1,j<0?.33:-.4);box(red,-12,-36,24,67,3)
   for(let y=-30;y<=30;y+=14)box(sun,-12,y,24,5)
   for(let x=-10;x<=10;x+=5)line(jam,x,32,x,39,3);pop()
  }break
 case 24:
  o(brown,0,16,43,15);o(gold,0,12,43,15);box(gold,-27,-26,54,43,17);box(red,-28,-1,56,13,4);flower(19,1,.88);break
 case 25:case 26:
  if(k===25)handle(-19)
  card(k===25?sun:teal,-34,-28,68,63)
  if(k===25)flower(0,5,1.55,white);else tie()
  break
 case 28:
  shape(ink,'-32 11Q-37 -35 0 -35T32 11',9)
  for(let j of [-1,1]){box(ink,j*28-10,-5,20,36,8);box(gold,j*34-6,-4,12,31,6)}break
 case 29:
  handle(-21);card(red,-29,-26,58,61);box(jam,-25,1,50,31,8);box(gold,-22,6,44,5);o(cream,0,-13,8);break
 case 30:
  at(0,0,1,.55);box(teal,-6,-41,12,84,6);box(white,-5,-37,25,25,3)
  for(let i=-35;i<-13;i+=6)line('#6bbccc',7,i,19,i);pop();break
 case 31:
  box(ink,-19,-31,34,18,4);card(ink,-38,-22,76,51);box(blue,-37,-15,74,10)
  ring(0,3,19,cream);o(night,0,3,13);o(white,5,-3,4);o(gold,26,-11,4);break
 case 32:
  for(let j of [-1,1]){
   o(brown,j*21,-23,12);o(brown,j*21,14,10,16,j*.5);o('#d68845',j*15,30,12)
  }
  o('#d68845',0,15,18,21);o('#d68845',0,-13,25,22);o(cream,0,-6,12,9)
  for(let j of [-1,1])o(ink,j*11,-15,3)
  o(ink,0,-9,4);break
 }
}

// The little street at the end of the afternoon.
function pot(x,y,z){
 at(x,y,z)
 for(let j=-3;j<=3;j++){
  let h=-30-abs(25*cos(j*5))
  line(night,0,-7,9*j,h,2);o(j%2?teal:leaf,7*j,h+9,8,19,j*.39)
  if(j%2)flower(9*j,h,.73,j===-1?white:sun)
 }
 shape('#ad4234','-23 -25H23L17 0H-17Z');box('#f77447',-26,-26,52,9,2)
 line(gold,-18,-14,-14,-2,3);pop()
}
function street(t){
 box(grad(0,240,'#fbd69c','#ffe8b7','#ffbb7c'),0,0,400,320)
 // Plaster, brickwork, a fanlight and a brass letter slot.
 for(let j=0;j<8;j++)box('#d07b5b4d',0,22+j*28,400,1)
 for(let j=0;j<75;j++)box('#ac48321f',j*179%421,j*28%224+5,26,3)
 box('#d26d49',0,198,400,40);box('#934440',0,224,400,14)
 box('#b7513b',13,15,153,221,75);box('#fff0c0',17,19,145,215,74)
 box('#fff0c0',17,92,145,144)
 box(night,26,28,127,207,62);box(night,26,89,127,147)
 o(leaf,89,87,56);o(teal,89,87,51)
 for(let j=1;j<=5;j++)line(gold,89,88,89+cos(j*PI/6)*53,88-sin(j*PI/6)*53,3)
 o(gold,89,88,14);box(night,26,85,127,148)
 box(grad(96,221,'#5c2934','#241e32'),30,92,117,131)
 let gap=E((t-1.85)/.65)-E((t-4.2)/1.55)
 at(30,90,1-.89*gap,0,1)
 box(teal,0,0,119,137)
 for(let u of [9,63])for(let y of [7,82]){
  box(night,u,y,47,48,2);box('#419184',u+3,y+3,43,44);box('#1f6e68',u+6,y+7,36,40)
 }
 box(ink,36,59,46,12);box(gold,37,59,44,10);box(brown,42,63,34,3)
 o(brown,103,66,8);o(gold,103,64,7);o(white,101,61,2.5);pop()
 box('#964a43',14,226,152,14);box('#fff1c8',12,226,156,6)
 for(let x of [212,335]){
  box('#f9f0c9',x-6,36,102,128,3);box(night,x,43,90,115)
  box(grad(50,147,'#33506a','#70aba0'),x+4,49,82,102)
  shape('#fff5d929',x+' 106l58 -58h20l-72 80Z')
  box(cream,x+42,43,6,110);box(cream,x,91,90,5)
  box(brown,x-10,159,110,12);box(cream,x-11,155,112,8)
  pot(x+34,156,.62)
 }
 for(let i=0;i<10;i++){
  let x=186+i*24,f=i%2?cream:'#dc5245'
  box(f,x,0,24,41);o(f,x+12,40,12,11);box('#9a2d2a21',x,29,24,11)
 }
 box(grad(238,320,'#f9c28a','#fce6b5'),0,238,400,83)
 for(let y of [252,278,313]){
  line('#b8665469',0,y,400,y,1.4)
  for(let i=-2;i<=2;i++)line('#cc876a8a',190+i*109+y%39,y,186+i*122+y%39,y+32)
 }
 for(let j=0;j<33;j++)o('#b053392b',j*83%400,240+j*17%80,2.6,1.2)
 pot(8,254,.82);pot(384,251,.9)
 for(let j of [0,1,2,3]){
  let x=j*132-15
  o('#9d4d4130',x,310,13,3);o(j%2?red:gold,x,307,9,4,-.38);line(brown,x-9,311,x+4,305,1)
 }
}
function ear(j,w){
 at(j*54,-8,j,.08*j+w*j,1)
 let d='-27 -34C5 -80 62 -70 76 -38C93 -2 76 47 42 65C21 78 -11 51 -20 21Z'
 shape(ink,d,5);shape(grad(-67,64,lilac,blue,violet),d)
 shape('#c46e89','-9 -29C31 -68 73 -44 67 -10C64 39 35 65 14 43Z')
 shape('#faad9c','3 -25C41 -60 66 -25 65 -6Q62 16 41 36Q21 48 8 23Z')
 shape('#ffcfad','22 -31Q42 -42 55 -23',4)
 shape('#cd7184','11 8Q33 -13 46 3Q33 3 23 20Z')
 shape('#eee1ef','15 -54Q39 -63 58 -45',3)
 pop()
}
function eye(j,look,blink){
 at(j*33+6,0,1,j*.1)
 shape('#574356','-12 -16q9 -8 19 -5',3)
 o('#f48f8a',j*8,21,14,8)
 for(let i of [-1,1])o(cream,j*10+4*i,19,1.4)
 if(blink)shape(ink,'-11 5q10 10 22 -1',3)
 else{
  o(ink,0,2,11.4,14);o(white,0,3,10,12)
  o(black,4*(1-look)-j*look,4-look*2,7.6,10)
  o(white,2-j*look,-1,3);o(white,4,8,1.3)
  shape(ink,(j*9)+' -5l'+(j*4)+' -5',2)
 }
 pop()
}
function leg(x,y,u,far){
 at(x,y-abs(u)*3,1,-u*.2)
 let f=far?'#65668e':blue
 box(ink,-23,-26,46,74,16);box(f,-21,-24,42,69,14)
 box(f,-21,21,42,17)
 for(let j=-1;j<2;j++)o(far?'#d3aed1':cream,5+11*j,40,5,4.8)
 shape(violet,'-16 13q6 4 12 1M-16 18q5 3 10 1',1.6);pop()
}
function trunk(z,show,breath,knots,loose,tying,item,scale){
 let X=124+30*show,Y=91-31*show+breath
 let d='6 24C4 69 13 99 51 103C99 108 '+(X-36)+' '+(Y-13)+' '+X+' '+Y
 for(let [f,w] of [[ink,36],[violet,32],[blue,28]])shape(f,d,w)
 o(blue,6,22,17,21)
 shape('#c2c5ed','-3 33Q-3 73 17 82',3)
 for(let j=0;j<3;j++)shape(violet,(-3+j*1.6)+' '+(38+j*9)+'q10 4 21 -2',1.9)
 o(ink,X,Y,15,18,-.42);o(lilac,X,Y-1,13,16,-.42);o(violet,X+4,Y+4,5,7,-.38)
 let pins=[[10,64,-.27],[38,100,-1.18],[78,99-10*show,1.14]]
 for(let j=0;j<knots.length;j++){
  if(knots[j]==='1'&&loose?.i!==j)continue
  let [x,y,a]=pins[j],u=loose?.i===j?loose.u:0,grow=E(tying*knots.length-j)
  if(!grow||u>=1)continue
  at(x,y,E(grow*4),a)
  if(grow<1){
   let l=1-grow
   for(let j of [-1,1]){
    at(0,0,j,0,1)
    let tail='-15 -3Q-12 '+(32*l)+' 5 0T'+(18+74*l)+' '+(15*l*sin(grow*9))
    shape(jam,tail,5);shape(red,tail,3);pop()
   }
  }
  if(u<.63){
   for(let dy of [-4,2])shape(jam,'-17 '+dy+'q16 9 34 0',5)
   shape(red,'-17 -4q15 7 34 0',3)
  }
  pop()
  at(x+E(u)*(-117-x),y+(90-y)*E(u)-44*sin(PI*u),1-u*.38,.15+u*4)
  string(0,0,.62*E(3*grow),0,E(2*grow-.77)*(1-E(u*1.8)));pop()
 }
 if(item&&scale>0){
  at(X-4,Y-16,scale,-.08*(1-show))
  c.translate(0,-34);thing(kind(item),item);pop()
 }
}
function ellie(x,y,z,t,steps,look,show,item,knots,loose=null,tying=1,scale=1){
 let stride=steps*PI,u=sin(stride),bounce=abs(u)*5,flap=.07*u+.04*sin(t*2),shy=E((t-12.6)/.44)-E((t-13.35)/.66)
 o('#6e343645',x-9*z,y+123*z,z*99,z*13)
 at(x,y-bounce*z,z)
 shape(ink,'-71 39Q-119 47 -106 92',4);o(violet,-105,93,5,10,-.14)
 for(let j of [-1,1])leg(-38+j*34,71+j*u*12,-u*j,true)
 o(ink,-19,48,78,68);o(violet,-19,47,75,65)
 for(let j of [-1,1])leg(-15+j*50,77-j*u*11,u*j,false)
 // Mustard neckerchief.
 shape(brown,'-79 40L0 64L-27 106L-44 79L-73 90Z')
 shape(gold,'-78 38L0 63L-27 102L-44 75L-70 87Z')
 for(let i=0;i<5;i++)o(white,-59+i*9,66+i%2*12,2.6)
 at(0,3*shy,1,.04*u-.055*look+.13*shy)
 for(let j of [-1,1])ear(j,flap)
 o(ink,0,-2,77,75);o(grad(-73,65,lilac,blue,'#8389bb'),0,-3,75,73)
 o(blue,0,23,64,41)
 shape('#d7d2ea','-56 -41Q-37 -67 -12 -67',4)
 shape(violet,'-20 -46Q-3 -51 14 -47M-14 -39Q-1 -43 11 -40',1.6)
 for(let j of [-1,1])eye(j,look,shy>.55||t>7.34&&t<7.53||t>4.2&&t<4.35)
 shape(ink,'-32 32Q-18 48 -4 39',3);shape(ink,'-35 35l6 -7',2)
 o(teal,-60,-65,9,21,-.5);o(leaf,-80,-57,8,17,-1.18);flower(-64,-53,1.36)
 trunk(z,show,2*sin(t*2),knots,loose,tying,item,scale)
 pop();pop()
}
function paint(ctx,w,h,fn){
 c=ctx
 let W=c.canvas.width,H=c.canvas.height,z=min(W/w,H/h)
 at();c.lineJoin=c.lineCap='round';box(night,0,0,W,H)
 at((W-w*z)/2,(H-h*z)/2,z);c.beginPath();c.rect(0,0,w,h);c.clip()
 fn();pop();pop()
}
function scene(time,item,knots,loose=null,scale=1){
 let arrive=E((time-2)/5),show=E((time-9.6)/1.15),look=E((time-6.72)/.5)
 street(time)
 let x=88+78*arrive,y=177-18*arrive,z=.405+.575*arrive
 if(time<2){
  x=155;y=158;z=1
 }else if(time<2.45){
  let m=E((time-2)/.45);x-=48*(1-m);z*=m
 }
 ellie(x,y,z,time,arrive*8,look,show,item,knots,loose,E(time/1.78),scale)
}
const seconds=15
function poster(){
 box(grad(0,315,'#ffdfa2','#ffc16d'),0,0,600,315)
 for(let j=0;j<32;j++)o('#fff5d351',j*157%600,37*j%315,2+j%4)
 box('#f69c60',0,276,600,39)
 pot(582,294,.88)
 ellie(144,152,.99,14,0,1,1,L('the cake'),'0')
 text(L('a note'),442,108,78,236,ink,true)
 text(L('for you.'),467,197,76,220,jam,true)
 shape(red,'355 246Q439 228 487 242T559 236',4);string(507,238,.78,.16)
}
function film(ctx,time,v){
 let n=v[1].length,span=seconds/n,age=time,i=min(n-1,floor(age/span)),fade=1
 if(n>1&&age>0)fade=min(i===0?1:E((age-i*span)/.22),i===n-1?1:E(((i+1)*span-age)/.22))
 let s=v[1][i]
 paint(ctx,400,500,()=>{
  at(0,35);c.beginPath();c.rect(0,0,400,320);c.clip()
  scene(time,s,'0'.repeat(n),null,fade)
  if(time>1.77&&time<2.38){c.globalAlpha=1-E(abs(time-2)/.23);box(night,0,0,400,320)}
  pop()
  box(cream,0,355,400,145);box(red,0,355,400,4)
  text(L('a note.'),200,18,22,350,cream,true)
  block(s,200,v[2]?409:428,365,v[2]?89:118,33,3)
  if(v[2])block(v[2],200,475,356,41,19,2,jam)
 })
}

// Leave the top quarter and lower fifth of the wallpaper quiet.
function stationery(v,door){
 let pic=el('canvas'),w=door?500:430,h=door?680:932,z=door?4:3
 pic.width=w*z;pic.height=h*z
 paint(pic.getContext('2d'),w,h,()=>{
  let n=v[1].length,m=w/2,knots='0'.repeat(n)
  if(door){
   box('#fff',0,0,w,h)
   text(L('a note.'),m,46,63,452,ink,true)
   ellie(229,160,.83,14,0,1,1,v[1][0],knots)
   for(let j of [-1,1]){
    line(red,m+j*218,276,m+j*22,276,3)
    flower(m+j*218,276,1,sun)
   }
   heart(m,275,.98)
  }else{
   box(grad(0,500,night,'#266577','#ffce90'),0,0,w,h)
   for(let j=0;j<49;j++)o('#fff8d744',j*131%430,13+j*j%343,j%3+1)
   o('#ffe7ad70',218,414,181)
   box(grad(437,932,'#f49f72',jam,night),0,437,w,495)
   pot(11,459,.91);pot(416,454,.8)
   ellie(195,371,.62,14,0,1,1,v[1][0],knots)
   box('#53222c55',20,462,396,226,23)
   box(cream,17,456,396,226,23)
   heart(m,455,.94)
   for(let j of [-1,1]){line(red,m+23*j,458,m+170*j,458,3);flower(m+166*j,458,.78)}
   for(let j=0;j<36;j++)o('#ffbb9b22',j*127%430,785+j*53%150,2+j%4)
  }
  let top=door?308:469,bot=door?666:674,due=door?78:52
  if(v[2]){
   line(jam,m-56,bot-due,m+56,bot-due,2)
   block(v[2],m,bot-due/2+2,w-72,due-8,door?44:31,2,jam)
   bot-=due
  }
  let step=(bot-top)/n
  v[1].forEach((s,i)=>{
   let y=top+i*step
   if(i)line('#c9997a',m-84,y,m+84,y,1.2)
   block(s,m,y+step/2,w-(door?32:58),step-6,min(door?78:56,step*.8),n===3?2:3)
  })
 })
 return pic
}
let imageURL,imageJob=0
const view=$('#view'),sheet=$('#sheet')
function release(){
 imageJob++
 if(imageURL)URL.revokeObjectURL(imageURL)
 imageURL=null;view.removeAttribute('src');sheet.removeAttribute('src')
 $('#save').onclick=null
}
function picture(door){
 let v=M.open?draft():note
 if(!v||job||D.open)return
 pause();release()
 let ticket=imageJob
 set('#pictureTitle',L(door?'for the door':'lock screen'))
 set('#hint',L('a picture of the whole note. it won’t update.')+' '+L(door?'one sheet. you can also press and hold the picture.':'hold the picture to save it. check the clock and buttons in the preview. anyone can see this note.'))
 $('#print').hidden=!door;$('#save').disabled=$('#print').disabled=true
 view.width=door?500:430;view.height=door?680:932
 view.alt=[...v[1],v[2]].filter(Boolean).join('\n')
 D.showModal();D.scrollTop=0
 function fail(){if(imageJob===ticket)set('#hint',L('i couldn’t make the picture here. try the link.'))}
 document.fonts.ready.then(()=>{
  if(imageJob!==ticket||!D.open)return
  let pic=stationery(v,door)
  pic.toBlob(blob=>{
   pic.width=pic.height=1
   if(imageJob!==ticket||!D.open)return
   if(!blob)return fail()
   let f=new File([blob],'elephant.png',{type:'image/png'})
   view.src=imageURL=URL.createObjectURL(f)
   if(door)sheet.src=imageURL
   $('#save').onclick=()=>share(f)
   $('#save').disabled=$('#print').disabled=false
  })
 }).catch(fail)
}
$('#lock').onclick=()=>picture(false)
$('#door').onclick=()=>picture(true)
$('#print').onclick=async()=>{
 try{await sheet.decode()}catch{}
 if(D.open&&sheet.hasAttribute('src'))window.print()
}
addEventListener('beforeprint',()=>{
 if(sheet.hasAttribute('src')||job||(!M.open&&$('#bad').textContent))return
 let v=M.open?draft():note
 if(v)sheet.src=stationery(v,true).toDataURL()
})
addEventListener('afterprint',()=>{if(!D.open||$('#print').hidden)sheet.removeAttribute('src')})
D.onclose=()=>{if(!D.open){release();sync();resume()}}

// The page waits. Only the ribbon in the picture has a clock.
let walk=$('#walk'),local=true,cache=new Map(),draftNote
function clear(){
 file=plan=null;F.textContent=L('as a video')
 info.replaceChildren();link.hidden=true;link.value=''
}
function send(v){G.send(url(v),{info,box:link})}
function icon(parent){
 let a=el('canvas');a.width=a.height=160;a.className='icon'
 a.setAttribute('aria-hidden','true');parent.append(a);return a
}
function sketch(pic,s){
 c=pic.getContext('2d');c.clearRect(0,0,160,160)
 if(!s)return
 at(80,80,1.53);c.lineJoin=c.lineCap='round';thing(kind(s),s);pop()
}
function pocket(u){
 at(49,254+78*(1-E(u*4)))
 if(u>.65){shape(jam,'-11 3C-28 -23 -12 -26 -4 -15S4 -1 13 -7T24 -12',5);shape(red,'-11 3C-28 -23 -12 -26 -4 -15S4 -1 13 -7T24 -12',3)}
 shape(ink,'-35 0H35V40L0 57L-35 40Z')
 shape(teal,'-32 3H32V38L0 53L-32 38Z')
 c.setLineDash([4,4]);shape(cream,'-27 9V34L0 47L27 34V9',1.6);c.setLineDash([])
 line(gold,-30,6,30,6,3);pop()
}
function draw(){
 if(away||job||!note)return
 paint(C.getContext('2d'),400,320,()=>{
  scene(t,active(),state,untying)
  if(untying)pocket(untying.u)
  else if(state[selected]==='1'&&t>=14)pocket(1)
 })
}
function description(){
 set('#walk',L(t<14?'skip the walk':'see her walk'));walk.hidden=calm.matches
 let item=names[kind(active())]
 C.setAttribute('aria-label',L(left()?'an elephant with red string around her trunk':'an elephant with a flower behind one ear')+'. '+L(t<14?'she’s on her way with {thing}.':'she brought {thing}.',{thing:item})+' '+iso(active()))
}
function run(){
 cancelAnimationFrame(raf)
 if(away||job||G.reading())return
 let n=now(),dt=min(.1,n-stamp);stamp=n
 if(calm.matches){t=14;untying=null}
 if(t<14){
  t=min(14,t+dt)
  if(t===14)description()
 }
 if(untying){
  untying.u+=dt/1.04
  if(untying.u>=1)untying=null
 }
 draw()
 if(t<14||untying)raf=requestAnimationFrame(run)
}
function pause(){cancelAnimationFrame(raf);cancelHold();stop()}
function resume(){stamp=now();run()}
function settle(){pause();t=14;untying=null;description();draw()}
walk.onclick=()=>{
 if(t<14)return settle()
 pause();untying=null;t=2.22;description();ring(t);resume()
}
calm.onchange=settle
// Only a random note ID, revision and knot positions go into local storage.
// Replies are snapshots. Reading one never undoes a knot on the original.
const saved=()=>mode==='take'||mode==='reply'||mode==='self',
 key=()=>'elephant.'+mode+'.'+note[0]
function recall(){
 if(!saved())return false
 let k=key(),old=cache.get(k)
 try{
  let x=JSON.parse(localStorage.getItem(k))
  if(Array.isArray(x)&&x.length===2&&int(x[0],999999999)&&typeof x[1]==='string'&&
   /^[012]+$/.test(x[1])&&x[1].length===state.length&&(!old||old[0]<x[0]))old=x
 }catch{local=false}
 if(!old||old[0]<=rev)return false
 ;[rev,state]=old;cache.set(k,old);return true
}
function remember(){
 if(!saved()||!rev)return
 let p=[rev,state];cache.set(key(),p)
 try{localStorage.setItem(key(),JSON.stringify(p))}catch{local=false}
 if(!local&&(mode==='take'||mode==='self')){
  try{
   history.replaceState(history.state,'',url([...note.slice(0,4),mode==='self'?3:2,state,rev]))
   here=location.href
  }catch{}
 }
}
function sync(){
 if(away||G.reading()||job||!recall())return
 settle();clear();show(L('an earlier note. here’s the latest one i saw.'))
}
addEventListener('storage',e=>{if(note&&e.key===key())sync()})
function show(msg=''){
 let reply=mode==='reply',demo=mode==='demo',trial=mode==='try',done=state[selected]==='1'
 set('h1',L(reply?'a note back.':'a note.'))
 set('#make',L(trial?'edit mine':'write one'))
 set('#when',note[2]);set('#memory',L('from the elephant')+'\n'+(es?'«':'“')+memories[note[3]]+(es?'»':'”'))
 let list=$('#things')
 for(let [i,s] of note[1].entries()){
  let b=list.children[i]
  if(!b){
   b=el('button');b.type='button';icon(b)
   let a=el('span');a.dir='auto';a.textContent=s
   b.append(a,el('small'));list.append(b)
   b.onclick=()=>{selected=i;settle();show()}
  }
  sketch(b.firstChild,s)
  b.lastChild.textContent=(state.length>1?(i+1)+' · ':'')+status(state[i])
  b.setAttribute('aria-pressed',String(i===selected))
 }
 set('#hold',state.length>1?L('hold, then release to untie · {n}',{n:selected+1}):L('hold, then release to untie'))
 $('#actions').hidden=reply
 H.hidden=$('#single').parentNode.hidden=done;$('#undo').hidden=!done&&state[selected]!=='2'
 $('#forgot').hidden=state[selected]==='2'
 set('#undo',L(done?'tie it again':'undo'))
 $('#return').hidden=mode!=='take'||!rev
 $('#start').hidden=!demo&&!trial
 set('#start',L(trial?'edit mine':'write a reminder'))
 keep.hidden=demo
 set('#which',L('the knot is for {thing}.',{thing:iso(active())}))
 let fallback=!local&&(mode==='take'||mode==='self')
 set('#local',fallback?L('this browser can’t keep the knots. keep this tab open or save the updated link.'):'')
 if(fallback){
  link.value=url(rev?[...note.slice(0,4),mode==='self'?3:2,state,rev]:note)
  link.hidden=false
 }
 let line=state[selected]==='2'?L('your note is right here.'):
  done?L('the string’s in your pocket.'):L(demo?'i’ll keep this end of the string.':'she’s waiting with you.')
 $('#which').classList.toggle('sr',reply||state.length===1)
 let count=!reply&&state[selected]!=='2'&&left()&&state.length>1?L(left()===1?'one knot left.':'{n} knots left.',{n:left()}):''
 set('#say',[msg||(reply?'':line),count].filter(Boolean).join(' '))
 description();draw()
}
function mark(x){
 if(away||job||G.reading()||mode==='reply')return
 let i=selected
 if(recall()){clear();settle();show(L('an earlier note. here’s the latest one i saw.'));return}
 if(state[i]===x)return
 settle();clear()
 state=state.slice(0,i)+x+state.slice(i+1);rev=min(rev+1,999999999);remember()
 if(x==='1'){
  if(!calm.matches)untying={i,u:0}
  ring()
 }
 show(x==='0'?L('i’ll keep this end of the string.'):x==='2'&&note[3]%2?L('i’m here. we can sit a minute.'):'')
 resume()
 let focus=x==='1'?$('#things').children[i]:H
 focus.focus({preventScroll:true});focus.scrollIntoView({block:'nearest'})
}
$('#single').onclick=()=>mark('1')
$('#forgot').onclick=()=>mark('2')
$('#undo').onclick=()=>mark('0')
$('#return').onclick=()=>{
 if(recall()){clear();show(L('an earlier note. here’s the latest one i saw.'));return}
 clear();send([...note.slice(0,4),1,state,rev])
}
$('#large').onclick=()=>{
 pause();G.bigger(summary())
 $('#bigger').setAttribute('aria-label',L('in large letters'));set('#bigger button',L('close'))
 $('#bigger').onclose=()=>{sync();resume()}
}
// Releasing outside the button always cancels, even after a long hold.
function cancelHold(){
 if(!grip)return
 cancelAnimationFrame(grip.frame);grip=null;H.style.removeProperty('--progress')
}
function inside(e){
 let r=H.getBoundingClientRect()
 return e.clientX>=r.left&&e.clientX<r.right&&e.clientY>=r.top&&e.clientY<r.bottom
}
// A touch click can land on the newly revealed undo button.
let swallowUntil=0
document.addEventListener('pointerdown',()=>{swallowUntil=0},true)
document.addEventListener('click',e=>{
 if(e.detail&&now()<swallowUntil){e.preventDefault();e.stopImmediatePropagation();swallowUntil=0}
},true)
H.onpointerdown=e=>{
 if(grip||!e.isPrimary||e.button||away||job)return
 settle();grip={id:e.pointerId,start:now()}
 try{H.setPointerCapture(e.pointerId)}catch{cancelHold();return}
 function progress(){
  if(!grip)return
  let u=K((now()-grip.start)/.65)
  H.style.setProperty('--progress',(calm.matches?floor(u):u)*100+'%')
  if(u<1)grip.frame=requestAnimationFrame(progress)
 }
 progress()
}
H.onpointermove=e=>{if(e.pointerId===grip?.id&&!inside(e))cancelHold()}
H.onpointerup=e=>{
 if(grip?.id!==e.pointerId)return
 let ok=now()-grip.start>=.65
 cancelHold()
 if(!inside(e))return
 if(ok){swallowUntil=now()+.6;mark('1')}
 else set('#say',L('hold a little longer, or use the one-tap button.'))
}
H.onpointercancel=H.onlostpointercapture=H.onpointerleave=e=>{if(e.pointerId===grip?.id)cancelHold()}
H.oncontextmenu=e=>e.preventDefault()
H.onclick=e=>{if(!e.detail||!window.PointerEvent)mark('1')}
addEventListener('blur',cancelHold)
function openNote(v,m){
 pause();clear();release()
 note=v;mode=m;state=v[5];rev=v[6];local=true
 $('main').classList.toggle('broken',!!$('#bad').textContent)
 let newer=recall();remember()
 selected=max(0,[...state].findIndex(x=>x!=='1'))
 t=calm.matches||rev||m==='demo'?14:2.22;untying=null
 $('#things').replaceChildren()
 show(newer&&mode==='reply'?L('an earlier note. here’s the latest one i saw.'):'')
 resume()
}
function load(){
 here=location.href;job?.abort()
 for(let d of document.querySelectorAll('dialog[open]'))d.close()
 set('#bad','')
 let v
 if(location.hash||/\/you\/?$/.test(location.pathname))try{
  let a=G.read()
  if(!valid(a))throw 0
  v=a
 }catch{set('#bad',L('this link is incomplete. the note couldn’t be read.'))}
 openNote(v||sample,!v?'demo':v[4]===1?'reply':v[4]===3?'self':'take')
}
function navigate(){if(here!==location.href)load()}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
const fields=[1,2,3].map(n=>{
 let l=el('label'),x=el('input');x.dir='auto';x.autocomplete='off';x.enterKeyHint='next'
 l.append(L('thing {n}',{n}),x);let pic=icon(l)
 x.oninput=()=>sketch(pic,x.value.length<1025?G.letters(clean(x.value)).slice(0,40).join(''):'')
 $('#fields').append(l);return x
})
fields.push($('#due'))
fields.forEach((x,i)=>x.onkeydown=e=>{
 if(e.key==='Enter'&&!e.isComposing){e.preventDefault();(fields[i+1]||$('#try')).focus()}
})
function resetError(){
 set('#error','')
 for(let x of fields){x.removeAttribute('aria-invalid');x.removeAttribute('aria-describedby')}
}
function draft(){
 resetError()
 let a=[]
 for(let x of fields){
  let s=clean(x.value)
  if(s&&!good(s)||!s&&x===fields[0]){
   x.setAttribute('aria-invalid','true');x.setAttribute('aria-describedby','error')
   set('#error',L(s?'up to 40 letters, please.':'the first thing goes here.'))
   x.closest('label').after($('#error'));x.focus();return
  }
  a.push(s)
 }
 let due=a.pop(),items=a.filter(Boolean)
 if(!draftNote||draftNote[2]!==due||JSON.stringify(draftNote[1])!==JSON.stringify(items))draftNote=make(items,due)
 if(valid(draftNote))return draftNote
 info.textContent=L('a little shorter for the link, please.')
}
M.oninput=e=>{clear();if(e.target===$('#music'))return;resetError();draftNote=null;sheet.removeAttribute('src')}
function edit(){
 if(job||G.reading())return
 if(mode!=='try')draftNote=null
 pause();clear();resetError();keep.hidden=false
 $('#saveHere').append(foot,keep);$('#due').closest('label').before(warning)
 M.showModal();M.scrollTop=0
}
$('#start').onclick=$('#make').onclick=edit
for(let d of [M,D]){
 G.fit(d)
 if(window.ResizeObserver)new ResizeObserver(()=>{if(d.open)d.dispatchEvent(new Event('focusin'))}).observe(d)
 d.querySelector('.back').onclick=()=>{job?.abort();d.close()}
}
M.oncancel=()=>job?.abort()
M.onclose=()=>{
 if(M.open)return
 $('#large').before(foot,keep);$('#things').before(warning);keep.hidden=mode==='demo'
 clear();sync();resume()
}
$('#self').onclick=()=>{
 let d=draft();if(!d)return
 let v=[...d];v[4]=3
 M.close()
 try{history.pushState(null,'',url(v))}catch{location.href=url(v);return}
 load();window.scrollTo(0,0)
 if(local)set('#local',L('save this link to find her again.'))
 $('h1').focus({preventScroll:true})
}
$('#try').onclick=()=>{
 let v=draft();if(!v)return
 M.close();set('#bad','');openNote(v,'try');window.scrollTo(0,0)
 $('h1').focus({preventScroll:true})
}
$('#send').onclick=()=>{clear();let v=draft();if(v)send(v)}

// Felt soles, cotton sliding through a loop, and a very small brass section.
function track(short=false){
 let rate=48000,b=ac?ac.createBuffer(1,rate*(short?1:seconds),rate):
  new AudioBuffer({numberOfChannels:1,length:rate*seconds,sampleRate:rate})
 let x=b.getChannelData(0),seed=17,low=0
 function put(at,len,f){
  for(let i=0,j=round(at*rate);i<len*rate;i++){
   let t=i/rate,u=t/len,n=(seed=seed*16807%2147483647)/1073741824-1
   low+=.31*(n-low)
   x[i+j]+=min(1,120*t,14*(1-u))*f(t,u,n)
  }
 }
 function rustle(t){
  put(t,.32,(s,u,n)=>.055*sin(PI*u)**2*((n-low)*(.6+.35*sin(u*93))+.8*sin(s*(2360+900*u))))
 }
 if(short){rustle(0);put(.15,.7,t=>.09*sin(t*330*tau)*Math.exp(-6*t));return b}
 for(let i of [.1,.59,1.18,1.53,9.87])rustle(i)
 for(let i=1;i<=8;i++){
  let lo=0,hi=1
  for(let j=0;j<14;j++){let m=(lo+hi)/2;if(E(m)<i/8)lo=m;else hi=m}
  put(2+5*hi,.46,(s,u)=>Math.exp(-11*s)*(.22*sin(tau*(114-58*u)*s)+.1*sin(949*s)+.12*low))
 }
 put(12.48,.49,(s,u)=>{
  let a=tau*s*(338+107*u-87*u*u)+.22*sin(41*s)
  return .094*sin(PI*u)**1.4*(sin(a)+.6*sin(2*a)+.38*sin(3*a)+.26*sin(4*a)+.15*sin(5*a)+.23*low)
 })
 return b
}
function stop(){G.close(ac);ac=null;G.loud(false)}
function sound(retry=false){
 S.setAttribute('aria-pressed',String(!muted))
 S.textContent=L(retry?'retry sound':muted?'sound off':'sound on')
}
function ring(offset){
 if(muted||away||job)return
 stop()
 let ctx
 function fail(){if(ac===ctx){stop();muted=true;sound(true)}}
 try{
  G.loud(true);ctx=ac=new (window.AudioContext||window.webkitAudioContext)()
  let src=ctx.createBufferSource()
  ctx.resume().catch(fail)
  src.buffer=track(offset==null);src.connect(ctx.destination);src.start(0,offset||0)
  src.onended=()=>{if(ac===ctx)stop()}
  setTimeout(()=>{if(ctx.state!=='running')fail()},850)
 }catch{stop();muted=true;sound(true)}
}
S.onclick=()=>{muted=!muted;stop();sound();ring(t<14?t:undefined)}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 let a=el('a');a.href=URL.createObjectURL(f);a.download=f.name
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(file)return share(file)
 let v=draft();if(!v)return
 let ready=plan
 clear();pause()
 let token=job=new AbortController(),signal=token.signal,opt={width:864,height:1080,fps:30,bitrate:4400000}
 let buttons=Array.from(M.querySelectorAll('button:not(.back):not(#film),input')).filter(x=>!x.disabled)
 let progress=x=>{if(!signal.aborted)set('#film',L('cancel · {n}%',{n:round(x*100)}))}
 buttons.forEach(x=>x.disabled=true);progress(0)
 try{
  if(!ready){
   let movie=await import('/weightless/movie.js'),audio=null
   if(signal.aborted)return
   try{if($('#music').checked)audio=louder(track(),2)}catch{}
   let test=await movie.canFilm({...opt,sound:audio||false})
   if(!test.ok&&audio){audio=null;test=await movie.canFilm({...opt,sound:false})}
   if(!test.ok)throw 0
   await document.fonts.ready
   if(signal.aborted)return
   ready={movie,audio}
   if(test.how!=='fast'){plan=ready;return}
  }
  let out=await ready.movie.film({...opt,seconds,signal,sound:ready.audio,onProgress:progress,draw:(g,t)=>film(g,t,v)})
  if(!signal.aborted){
   file=new File([out.blob],'elephant.mp4',{type:'video/mp4'})
   if(!ready.audio)info.textContent=L('silent video')
  }
 }catch{if(!signal.aborted)info.textContent=L('no video this time. try the link.')}
 finally{
  buttons.forEach(x=>x.disabled=false);job=null
  F.textContent=L(file?'send or save':plan?'tap to record':'as a video')
  resume()
 }
}
if(es){
 function translate(e){
  for(let t of e.childNodes)if(t.nodeType===3&&dict.has(t.data))t.data=L(t.data)
 }
 document.querySelectorAll('button,a,label,p,small,h1,h2').forEach(translate)
 for(let e of document.querySelectorAll('[aria-label]'))e.setAttribute('aria-label',L(e.getAttribute('aria-label')))
 new MutationObserver(()=>{
  translate(info);info.querySelectorAll('button').forEach(translate)
  if(!link.hidden)link.setAttribute('aria-label',L('the link. use copy, or press and hold'))
 }).observe(info,{childList:true,subtree:true})
}
G.nap(()=>{
 away=true
 if(ac&&!muted){muted=true;sound(true)}
 pause();job?.abort()
},()=>{away=false;navigate();sync();resume()})
load()
Promise.all([400,500,600].map(n=>document.fonts?.load(n+' 24px Jost'))).then(()=>{
 draw()
 for(let b of $('#things').children)sketch(b.firstChild,b.children[1].textContent)
 for(let x of fields.slice(0,3))x.oninput()
},draw)
const louder=(b,k)=>{if(!b)return b;for(let c=0;c<b.numberOfChannels;c++){let x=b.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=Math.max(-.95,Math.min(.95,x[i]*k))}return b}
window.ELEPHANT={seconds,draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)paint(ctx,600,315,poster)
 else film(ctx,max(0,min(t,seconds)),sample)
}}
})()
