/* For an argument a family or an office can have without anybody getting hurt. Eight things go in, potatoes to begin with, and one comes out, seven taps later. Everybody in the chat does their own before they see anybody else’s, signs it, and sends the link back. Links that cross are put together, up to twelve of them. Then the page says who agreed with whom, and which match split the table. A badger in a sash presides. He never says that a winner is good, only that it won, and he keeps it to himself when only one person voted for something. The answers are in the link and on that phone and nowhere else: pointcast.xyz/bracket/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 C=$('#hall'),D=$('#maker'),F=$('#film'),M=$('#make'),I=$('#status'),B=$('#link'),
 P=$('#picks'),U=$('#undo'),N=$('#name'),calm=matchMedia('(prefers-reduced-motion: reduce)'),
 es=/^es\b/i.test(document.documentElement.lang),{sin,cos,PI,min,max,floor,round,abs}=Math,
 T=2*PI,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000
const words=`
pointcast|pointcast
the bracket|el torneo
sound on|con sonido
sound off|sin sonido
retry sound|probar sonido
new bracket|otro torneo
pick a topic|elige tema
your name · 14 letters|tu nombre · 14 letras
seal my picks|firmar
compare here|comparar
you|tú
one signature|una firma
anyone with the link can see your name and picks after playing.|quien tenga el enlace podrá ver tu nombre y tus elecciones después de jugar.
this browser already signed. compare here without changing that ballot.|ya hay una firma en este navegador. puedes comparar sin cambiar esa respuesta.
undo pick|deshacer
send it|enviar
as a video|en video
copy link|copiar enlace
full bracket|ver torneo
combine links|unir enlaces
paste a reply link here|pega aquí un enlace de respuesta
combine replies|unir respuestas
go back|volver
write your own eight|crea tus 8 opciones
what’s it about? · 28 letters|¿de qué se trata? · 28 letras
eight choices · 24 letters each|ocho opciones · 24 letras cada una
make the draw|armar parejas
choice {n}|opción {n}
use up to {n} letters here.|escribe aquí hasta {n} letras.
those two need different names.|esas dos opciones necesitan nombres distintos.
a little shorter for the link, please.|un poco más corto para que quepa en el enlace, por favor.
part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
the commissioner was at the very first one. it was about cheese. the gavel is for outdoor use only.|el tejón presidió el primer torneo. fue de quesos. solo le dejan usar el mazo al aire libre.
a badger in a sash presides over a little stage. eight places on the board and a silver cup.|un tejón con banda preside la ceremonia. en el escenario, un tablero con ocho lugares y una copa de plata.
quarterfinal {n} of 4|cuartos de final · {n} de 4
semifinal {n} of 2|semifinal · {n} de 2
the final|la final
{a} or {b}?|¿{a} o {b}?
through to the next round · {a}.|a la siguiente ronda · {a}.
the winner · {a}.|la copa es para {a}.
{a}, by a whisker.|{a}, por un pelo.
{a}, by a crust.|{a}, por una miga.
{a}, by a nose.|{a}, por una nariz.
{a}, by a thread.|{a}, por un hilo.
{a}, by half a cushion.|{a}, por medio cojín.
{a} has the last word.|{a} tuvo la última palabra.
{a}, by a second.|{a}, por un segundo.
{a}, by a note.|{a}, por una nota.
{a}, by a forkful.|{a}, por un bocado.
{a}, by a pinch of salt.|{a}, por una pizca de sal.
eight choices. seven taps. pick one.|ocho opciones. siete toques. elige una.
seven picks. sign yours before you see theirs.|elige siete veces. firma para ver las demás respuestas.
your pick · {a}|tu elección · {a}
still to play|por decidir
your champion|tu elección final
the cup goes to {a}.|la copa es para {a}.
a drum roll. the cup goes to {a}.|redoble de tambores. la copa es para {a}.
you can change your mind until you sign.|puedes cambiar de idea hasta que firmes.
twelve people have signed. play along and compare. your picks stay here.|ya hay doce firmas. puedes jugar y comparar. tus elecciones se quedan aquí.
your picks are sealed. send the link to the chat.|ya firmaste. manda el enlace al chat.
open each reply here. send the combined link back to the chat.|abre aquí cada respuesta. devuelve al chat el enlace con todas.
this browser can’t remember replies. paste each one below before you leave.|este navegador no guarda las respuestas. pega cada una abajo antes de salir.
another reply came in. the link has changed.|llegó otra respuesta. el enlace cambió.
more than twelve signed. only twelve fit in this link. keep both links.|hay más de doce firmas. solo caben doce en el enlace. conserva ambos enlaces.
your comparison is local. your picks aren’t in the link.|puedes comparar aquí. tus elecciones no van en el enlace.
that’s a different bracket.|ese enlace es de otro torneo.
try the whole reply link.|prueba con el enlace completo de respuesta.
already here.|ya estaba en la lista.
combined. send the new link.|ya se unieron. manda el nuevo enlace.
just you so far. the commissioner has no vote.|por ahora solo tú. el tejón no tiene voto.
just the two of you. a full house, says the commissioner.|son dos. el tejón anuncia un lleno total.
{n} signatures|{n} firmas
the chat’s cup|la copa del chat
a tie. that’s why the cup has two handles.|empate. para eso tiene dos asas la copa.
a tie. we’ll need more handles.|empate. van a hacer falta más asas.
all {n} ballots picked the same champion.|las {n} respuestas coinciden en la final.
who picked what|quién eligió qué
you · {name}|tú · {name}
compare two brackets|compara respuestas
first name to compare|primer nombre
second name to compare|segundo nombre
you and {b} agree on {n} of seven.|tú y {b} coinciden en {n} de 7.
{a} and {b} agree on {n} of seven.|{a} y {b} coinciden en {n} de 7.
first difference · {a}.|primera diferencia · {a}.
i checked twice.|lo revisé dos veces.
same pick|coinciden
different picks|no coinciden
every pick in the chat|todas las elecciones
one vote|un voto
{n} votes|{n} votos
what’s yours?|¿cuál eliges?
fries or mashed?|¿papas fritas o puré?
one moment, then try again.|espera un momento y vuelve a intentarlo.
cancel · {n}%|parar · {n}%
send or save|enviar o guardar
this video has no sound.|este video no tiene sonido.
no video here. the link still works.|no salió el video. el enlace sí funciona.
the link. use copy, or press and hold|el enlace. usa la opción de copiar o mantén el dedo sobre el enlace
use copy or press and hold|usa la opción de copiar o mantén el dedo sobre el enlace
show the link|ver el enlace
copy the link|copiar enlace
link copied |enlace copiado 
`
const book=`
the best potato|la mejor papa
fries|papas fritas
mashed|puré
roast potatoes|papas doradas al horno
hash browns|tortitas de papa
a baked potato|una papa al horno
potato salad|ensalada de papa
potato chips|papas de bolsa
potato wedges|papas en gajos
breakfast|el desayuno
toast|pan tostado
pancakes|panqueques
eggs|huevos
waffles|waffles
oatmeal|avena
a croissant|un cruasán
cereal|cereal
last night’s pizza|pizza de anoche
what goes on toast|qué le pones al pan tostado
butter|mantequilla
jam|mermelada
eggs on toast|huevo
avocado|aguacate
melted cheese|queso fundido
honey|miel
tomato|tomate
nothing|nada
the best seat in the house|el mejor lugar de la casa
the window seat|junto a la ventana
the big armchair|el sillón grande
the kitchen chair|la silla de la cocina
the rocking chair|la mecedora
the end of the couch|la esquina del sofá
the swivel chair|la silla giratoria
the hammock|la hamaca
the folding chair|la silla plegable
goodbyes on the phone|cómo terminar una llamada
bye bye bye bye|chao chao chao chao
you hang up|cuelga tú
well, then|bueno, pues
one last thing|una última cosa
love you|te quiero
i’ll let you go|ya te dejo
say hi to everyone|saludos por allá
the silent hang-up|colgar sin más
small joys|pequeñas alegrías
a pillow’s cool side|lado frío de la almohada
parking right outside|estacionar en la puerta
a green light|el semáforo en verde
a canceled meeting|se canceló la reunión
a warm towel|una toalla caliente
clean sheets|sábanas limpias
an extra fry|una papa frita de más
first sip of coffee|el primer sorbo de café
the best smell|el mejor olor
bread in the oven|pan en el horno
rain on dry ground|tierra mojada
coffee|café
fresh-cut grass|pasto recién cortado
an old book|un libro viejo
orange peel|cáscara de naranja
clean laundry|ropa limpia
a pencil just sharpened|lápiz con punta nueva
the best sound|el mejor sonido
rain on the roof|lluvia en el techo
a page turning|pasar la página
a cat purring|ronroneo
a cork popping|el pop del corcho
waves|olas
a train in the distance|un tren a lo lejos
a crackling fire|el fuego en la chimenea
keys in the door|llaves en la puerta
better when we were nine|mejor a los nueve años
a cardboard box|una caja de cartón
the swings|los columpios
a snow day|un día de nieve
a flashlight|una linterna
a puddle|un charco
bunk beds|las literas
a blanket fort|un fuerte de mantas
a new pack of crayons|una caja de crayones
the best pasta shape|la mejor forma de pasta
spaghetti|espaguetis
penne|plumas
ravioli|ravioles
bow ties|moñitos
shells|conchitas
spirals|espirales
lasagna|lasaña
macaroni|coditos
`
const dict=new Map((words+book).split('\n').filter(Boolean).map(x=>x.split('|')))
function tr(s,args={}){
 let pattern=(es&&dict.get(s))||s
 if(es&&args.b){
  let start=args.b.replace(/^[^\p{L}\p{N}]+/u,'')
  if(/^(?:h?[oó]|8|11\b)/i.test(start))pattern=pattern.replace(' o {b}',' u {b}')
  if(/^h?[ií](?![aeou])/i.test(start))pattern=pattern.replace(' y {b}',' e {b}')
 }
 return pattern.replace(/\{(\w+)\}/g,(_,k)=>args[k])
}
const
 sets=book.trim().split('\n').map(s=>s.split('|')[+es]),
 themes=Array.from({length:10},(_,i)=>sets.slice(9*i,9*i+9)),
 iso=s=>'\u2068'+s+'\u2069',clean=s=>s.trim().replace(/\s+/gu,' '),
 good=(s,n)=>typeof s==='string'&&s.length<=512&&s===clean(s)&&G.letters(s).length<=n&&
 /[^\p{C}\p{M}\p{Z}]/u.test(s)&&!/[\x00-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s),
 int=(x,n)=>Number.isSafeInteger(x)&&x>=0&&x<=n,
 random=()=>{let a=crypto.getRandomValues(new Uint32Array(2));return a[0]*65536+(a[1]&65535)},
 unique=a=>new Set(a.map(x=>x.normalize().toLowerCase())).size===a.length
function valid(v){
 if(!Array.isArray(v)||v.length!==4||!int(v[0],2**48-1)||!int(v[3],1))return false
 let [,k,list]=v
 return (int(k,9)||Array.isArray(k)&&k.length===9&&k.every((x,i)=>good(x,i?24:28))&&unique(k.slice(1)))&&
 G.write([v[0],k,[],0]).length<=1640&&Array.isArray(list)&&list.length<=12&&
 list.every(r=>Array.isArray(r)&&r.length===4&&int(r[0],2**48-1)&&int(r[1],65535)&&good(r[2],14)&&int(r[3],127)&&G.write(r).length<=190)&&
 new Set(list.map(r=>r[0])).size===list.length&&G.write(v).length<=4096
}
// Factorial draw. Slots 8 to 14 hold the actual advancing entries.
function drawOrder(id){
 let n=id%40320,p=[0,1,2,3,4,5,6,7],out=[]
 for(let m=8;m;m--){out.push(p.splice(n%m,1)[0]);n=floor(n/m)}
 return out
}
function tree(order,bits,n=7){
 let a=order.slice()
 for(let i=0;i<n;i++)a.push(a[2*i+((bits>>i)&1)])
 return a
}
function setup(v){
 let k=v[1],custom=Array.isArray(k),[title,...names]=custom?k:themes[k]
 return {title,names,order:drawOrder(v[0]),kind:custom?-1:k}
}
function join(a,b){
 let m=new Map
 for(let r of [...a[2],...b[2]]){
  let old=m.get(r[0])
  if(!old||old[1]<r[1]||old[1]===r[1]&&JSON.stringify(r)>JSON.stringify(old))m.set(r[0],r)
 }
 return [a[0],a[1],[...m.values()].sort((x,y)=>x[0]-y[0]).slice(0,12),+(a[3]||b[3]||m.size>12)]
}

let c
const ink='#202735',cream='#fff1c9',milk='#fffbe3',navy='#22424a',red='#c4412b',wine='#80272d',
 gold='#f4a634',sun='#ffdb68',leaf='#5f914f',teal='#409b94',blue='#6497bd',brown='#80402a',
 rust='#ae5730',tan='#de9250',pink='#f4a28c',slate='#526277'
function at(x=0,y=0,z=1,r=0,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function pop(){c.restore()}
function b(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(r&&c.roundRect){c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 else c.fillRect(x,y,w,h)
}
function o(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,T);c.fill()}
function p(f,d,w){
 let path=new Path2D('M'+d)
 if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(path)}
 else{c.fillStyle=f;c.fill(path)}
}
function line(f,x,y,u,v,w){p(f,x+' '+y+'L'+u+' '+v,w)}
function grad(x,y,u,v,...colors){
 let g=c.createLinearGradient(x,y,u,v)
 colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g
}
function txt(s,x,y,size,f,w,bold=500){
 c.font=bold+' '+size+'px Jost,system-ui,sans-serif';c.fillStyle=f
 c.textAlign='center';c.direction=G.way(s);c.fillText(s,x,y,w)
}
function lettering(s,w,h,size,f=ink){
 let rows=G.fold(s,Math.max(6,floor(w/(size*.64))),3)
 size=min(size,h/rows.length/1.27)
 rows.forEach((r,i)=>txt(r,0,(i-(rows.length-1)/2)*size*1.24+size*.32,size,f,w,600))
}
function star(x,y,s,f=gold){
 at(x,y,s);p(f,'0 -10L3 -3L10 -3L5 2L6 9L0 5L-6 9L-5 2L-10 -3L-3 -3Z');pop()
}
function dots(f,x,y,n,w=47,h=26){
 for(let j=0;j<n;j++)o(f,x+sin(43*j)*w/2,y+cos(17*j)*h/2,j%3?1.3:2.2)
}
function plate(){
 o('#273646',0,23,50,13);o(blue,0,20,50,13);o(milk,0,17,49,12);o('#e7c8a1',0,16,41,9)
}
function bowl(f=teal){
 p(ink,'-45 0H45Q37 39 0 38Q-37 39 -45 0')
 p(f,'-43 0H43Q32 35 0 35Q-32 35 -43 0')
 o(cream,0,0,45,11);o(tan,0,-1,39,8);p(milk,'-33 7q5 12 14 15',3)
}
function egg(x,y,z=1){
 at(x,y,z);p(milk,'-32 -3Q-20 -26 6 -18Q44 -23 34 7Q22 23 -11 19Q-46 20 -32 -3')
 o(gold,3,-3,15,14);o(sun,-1,-7,10,8);o(milk,-6,-10,4,2,-.45);pop()
}
function toast(){
 b(brown,-34,-16,68,54,9);o(brown,0,-19,42,22)
 b(tan,-32,-16,64,50,7);o(tan,0,-20,39,18)
 b('#f8c67b',-27,-18,54,46,5);o('#f8c67b',0,-18,33,15)
 dots('#ae6322aa',0,0,21,50,44)
}
function cupOf(f){
 o(brown,28,1,20,18);o(cream,28,0,17,15);o(rust,30,0,10)
 b(f,-35,-22,65,57,19);o(milk,-2,-19,33,9);o('#623328',-2,-19,29,6)
 p(cream,'-15 -31Q-25 -41 -15 -50M6 -31Q-3 -39 7 -49',3)
}
function loaf(){o(brown,0,6,48,31);o(tan,0,2,47,30);o('#ffc674',0,-7,39,18)
 for(let i=-20;i<=20;i+=20)o(rust,i,-12,5,13,.6)}
function snack(k,j){
 if(k===0){
  if(!j){
   for(let i=0;i<9;i++){
    at((i-4)*7,-5,1,(i-4)*.067)
    b('#d7801c',-6,-39+i*7%13,13,54,2);b(sun,-5,-40+i*7%13,9,50,2);pop()
   }
   p(wine,'-39 -10Q0 4 39 -10L30 41H-30Z');p(red,'-37 -10Q0 7 37 -10L26 37H-29Z')
   p(gold,'-32 -1Q0 10 30 -1',3);star(0,21,1.05,cream)
  }else if(j===1||j===5){
   bowl(j===1?red:teal)
   for(let i=0;i<13;i++){
    let x=sin(i*13)*29,y=-4-i%4*6
    if(j===1)o(i%3?cream:'#ffdc8a',x,y,14,11)
    else{at(x,y,1,i);b(i%2?cream:sun,-10,-9,21,17,4);pop()}
   }
   if(j===1){p('#e7b868','-23 -8q32 9 49 -7',3);b(gold,-12,-38,24,12,2);b(sun,-12,-39,24,7,2)}
   else dots(leaf,0,-13,19,59,34)
  }else{
   plate()
   if(j===2)for(let i=0;i<5;i++){
    at(sin(i*5)*29,i%2?-15:3,1,i*.9)
    b(brown,-16,-14,33,32,9);b(tan,-16,-16,30,27,8);b(sun,-14,-14,22,14,6);dots(rust,0,0,6,18,19);pop()
   }
   if(j===3)for(let i of [-1,1]){
    at(i*17,-6,1,i*.45);b(rust,-21,-31,44,60,16);b(gold,-20,-32,40,56,14)
    for(let a=0;a<20;a++)line(a%2?sun:tan,-10+9*(a%3),-25+a*2,-4+8*(a%3),-20+a*2,3)
    pop()
   }
   if(j===4){o(brown,0,-4,46,29);o(tan,0,-7,44,26);p(cream,'-38 -10L-5 -30L36 -9L8 7Z');o(milk,0,-21,20,10);dots(leaf,0,-17,16)}
   if(j===6)for(let i=0;i<11;i++){
    at(29*sin(i*4),7-i%4*9,1,i*7);o('#d6892a',0,1,18,13);o(sun,0,-2,17,12);p(gold,'-12 0Q0 11 12 0',2);pop()
   }
   if(j===7)for(let i=-2;i<=2;i++){
    at(i*12,11,1,i*.42);p(rust,'-12 3Q-18 -25 0 -49L14 3Z');p(gold,'-7 3L0 -49Q14 -24 10 0Z');p(sun,'-4 -2L0 -40',3);pop()
   }
  }
 }else if(k===1){
  if(!j)toast()
  if([1,2,3,5].includes(j))plate()
  if(j===1){
   for(let i=0;i<4;i++){o(rust,0,12-i*10,40,13);o('#edb668',0,7-i*10,40,12)}
   o('#ba6228',0,-22,25,8);b(brown,14,-21,9,27,5);b(sun,-10,-34,22,12,3)
  }
  if(j===2){egg(-10,-9);egg(15,5,.84)}
  if(j===3){at(0,-6,1,.22);b(rust,-33,-33,66,66,6);b(gold,-33,-35,66,64,6)
   for(let i=0;i<25;i++)b('#bc6c24',-29+i%5*12,-31+floor(i/5)*12,9,9,2);pop()}
  if(j===4||j===6){
   p(slate,'17 -6L38 -44',6);bowl(j===4?blue:red)
   o(cream,0,-5,39,11)
   if(j===4){dots(tan,0,-6,28,62,15);for(let i=-2;i<=2;i++)o(navy,i*9,-12+sin(i)*3,5)}
   else for(let i=0;i<17;i++){let x=32*sin(i*7),y=10*cos(i*5)-8;o([gold,red,leaf][i%3],x,y,6);o(cream,x,y,3)}
  }
  if(j===5)for(let i=-4;i<=4;i++){
   at(i*10,-14+i*i*1.7,1,.18*i);o(rust,0,2,12,23-abs(i)*3);o(tan,0,-2,11,21-abs(i)*3);o(sun,-4,-5,3,12-abs(i));pop()
  }
  if(j===7){p(brown,'-44 -29H44L2 43Z');p(sun,'-40 -29H41L2 38Z');p(tan,'-41 -30Q0 -42 41 -30',13)
   for(let i of [-1,1])o(red,i*17,-17,9);o(red,3,9,9)}
 }else{
  toast()
  if(j===0){o(sun,0,-1,23,19);b(gold,-13,-13,27,23,2);b(cream,-13,-15,25,19,2)}
  if(j===1){b('#ae2441',-26,-24,53,51,13);p(pink,'-18 -14Q10 -26 19 -9M-14 -5L-4 -7',3);dots('#571932',0,0,11)}
  if(j===2)egg(0,-4,.9)
  if(j===3)for(let i=-2;i<=2;i++){at(i*10,-4,1,.37);o('#39673c',0,0,9,24);o('#bdd869',-3,0,8,22);pop()}
  if(j===4){b(gold,-29,-24,57,47,4);b(sun,-28,-25,56,41,4);for(let i=0;i<5;i++)o(tan,19*sin(i*4),12*cos(i),4);b(sun,14,8,11,28,6)}
  if(j===5){p('#be5c16','-23 -15Q17 -28 20 -17T-13 -3T13 7L-12 18',8);p(sun,'-21 -16Q15 -28 17 -18',2)}
  if(j===6)for(let i of [-1,1]){
   at(i*9,i*10);o(wine,0,0,19);o(red,0,0,17);for(let z=0;z<8;z++)o(pink,10*cos(z*.79),10*sin(z*.79),2,4,z*.79);pop()
  }
 }
}
function seat(j){
 let f=[teal,red,tan,brown,blue,slate,teal,leaf][j]
 if(j===6){
  p(brown,'-51 -36V35M51 -36V35',6)
  p(f,'-51 -29Q0 40 51 -29Q10 80 -51 -29')
  for(let i=0;i<4;i++)p(i%2?gold:cream,'-42 -17Q0 '+(51+i*6)+' 42 -17',3)
  return
 }
 if(!j){b(brown,-36,-46,72,64,3);b(blue,-31,-41,62,58);p(cream,'0 -42V8M-31 -19H31',4);o(sun,17,-29,8)}
 if(j===3)p(tan,'-48 31Q0 47 46 31',6)
 if(j===5){p(ink,'0 4V31M-30 35L0 27L31 35',6);for(let i of [-1,1])o(ink,i*29,36,5)}
 else if(j===7)p(tan,'-30 35L28 2M30 35L-28 2',6)
 else for(let i of [-1,1])line(brown,i*24,8,i*27,35,7)
 if(j===2||j===3){
  for(let i=-2;i<=2;i++)line(f,i*13,-38,i*13,0,5)
  b(f,-32,-41,64,12,4)
 }else if(j){b(ink,-31,-37,62,50,13);b(f,-29,-39,58,47,11);b('#fff8dc47',-24,-34,48,5,3)}
 let w=j===4?49:36
 b(ink,-w,-1,w*2,22,6);b(f,-w,-4,w*2,19,6);b('#fff5b55c',-w+4,0,w*2-8,4,2)
 if(j===1||j===4||j===5)for(let i of [-1,1])b(f,i*w-8,-18,16,34,8)
 if(!j||j===4){at(-14,-13,1,.22);b(sun,-15,-13,30,26,5);star(0,0,.8,red);pop()}
}
function phone(j){
 let f=[teal,red,leaf,gold,pink,blue,tan,slate][j]
 b(ink,-37,-5,74,39,9);b(f,-36,-10,72,39,9);o(cream,0,9,17);o(ink,0,9,7)
 for(let i=0;i<9;i++)o(brown,12*cos(i*.7),9+12*sin(i*.7),2)
 at(j===1?11:0,j===7?2:-11,1,[-.25,.75,.15,-.42,.25,-.7,.5,0][j])
 p(ink,'-34 0C-34 -26 34 -26 34 0',14);p(f,'-34 -3C-34 -28 34 -28 34 -3',11)
 for(let i of [-1,1])b(ink,i*33-12,-9,24,14,6)
 pop()
 if(j===4)p(red,'0 -27C-33 -47 -4 -60 0 -45C7 -61 34 -46 0 -27')
 else if(j!==7)for(let i=0;i<[4,1,2,3,0,2,3][j];i++)o(milk,-19+i*12,-45+sin(i)*3,4)
 else p(ink,'-25 -36H27',4)
}
function sheets(f=milk){
 b(tan,-44,14,88,23,4);b(cream,-42,-21,84,48,8)
 for(let i of [-1,1])b(milk,i*20-18,-29,36,22,7)
 b(f,-42,-3,84,28,4);p(blue,'-40 3H40',3)
}
function joy(j){
 if(!j){at(0,0,1,-.18);p('#a6c2c9','-45 -29Q0 -21 45 -29L40 8L46 28Q0 23 -44 30L-40 -3Z')
  b(milk,-40,-27,80,48,13);p('#aacedd','-25 -18H26M-24 15H31',2);pop()}
 if(j===1){b(milk,-28,-44,56,64,7);b(blue,-25,-41,50,58,5);p(milk,'-9 6V-31H4C22 -31 22 -9 4 -9H-7',7);b(slate,-4,20,8,21)}
 if(j===2){b(ink,-20,-42,40,80,10);for(let i=0;i<3;i++)o(['#8d4239','#9d7937','#8cd862'][i],0,i*25-26,10);o('#bcff7f',-3,21,5)}
 if(j===3){b(cream,-36,-32,72,67,6);b(red,-36,-34,72,17,4);p(slate,'-19 -41V-27M19 -41V-27',5);p(red,'-18 -9L18 25M18 -9L-18 25',7)}
 if(j===4){for(let i=0;i<3;i++){b([red,sun,teal][i],-38,i*16-19,76,17,8);b(milk,-27,i*16-15,53,2)}
  p(cream,'-19 -25q-9 -8 0 -18M0 -25q-9 -8 0 -18M19 -25q-9 -8 0 -18',3)}
 if(j===5)sheets(blue)
 if(j===6){at(0,0,1,.26);b(tan,-12,-45,24,83,4);b(sun,-12,-45,18,80,4);dots(gold,-2,3,8,15,60);pop();star(22,-27,1)}
 if(j===7)cupOf(red)
}
function pages(){
 for(let i of [-1,1]){
  at(0,0,i,0,1)
  p(rust,'0 -23L41 -33V28L0 38Z')
  p(cream,'0 -24Q10 -38 38 -37V23Q12 16 0 31Z')
  for(let k=0;k<4;k++)line(tan,6,-17+8*k,32,-25+8*k,2)
  pop()
 }
}
function laundry(){p(cream,'-44 -11L-33 -30L-12 -39H12L33 -30L44 -11L27 1L22 -8V36H-22V-8L-27 1Z');p(teal,'-13 -36Q0 -15 13 -36',6)}
function pencil(j){
 at(0,0,1,.5);b(j,-10,-26,20,64,2);b('#fffdbe70',-7,-24,6,60)
 p(tan,'-10 -26L0 -48L10 -26Z');p(ink,'-4 -40L0 -48L4 -40Z');b(slate,-10,23,20,8);pop()
}
function weather(rain){
 for(let i=-2;i<=2;i++)o(milk,i*13,-22+abs(i)*4,15)
 for(let i=-2;i<=2;i++)if(rain)line(blue,i*14,4,i*14-5,i%2?23:16,4);else star(i*14,i%2?19:8,.75,milk)
}
function smell(j){
 if(!j)loaf()
 if(j===1){b(brown,-41,23,82,11,3);weather(true)}
 if(j===2)cupOf(teal)
 if(j===3){for(let i=0;i<18;i++){at(-36+i*4,32,.65+.27*sin(i*7),sin(i*12)*.4);p(i%3?'#547f38':'#a6c54c','-6 0Q-5 -35 7 -81L4 0Z');pop()}}
 if(j===4)pages()
 if(j===5){o('#e36c22',-7,-4,34);o(gold,-9,-10,31);o(leaf,1,-37,20,7,.4);p('#ffbc4b','-39 -5Q30 34 41 0T8 -4Q-4 12 41 29',7)}
 if(j===6)laundry()
 if(j===7)pencil(gold)
}
function noises(j){
 if(!j){at(0,-10);weather(true);pop();p(red,'-44 31L0 12L44 31',9)}
 if(j===1){pages();p(milk,'0 31L0 -24L15 -47L18 2Z')}
 if(j===2){p(tan,'-33 4L-36 -36L-8 -21H9L35 -36L32 6Z');o(tan,0,4,34,28);o(cream,0,12,17,10);o(ink,0,7,5,3)
  for(let i of [-1,1]){at(0,0,i,0,1);p(ink,'8 -3q6 6 12 -1M18 10l25 -7M19 14l24 4',2);pop()}}
 if(j===3){at(-8,-10,1,-.3);b(brown,-16,-28,32,44,5);b(tan,-16,-30,32,41,4);dots(rust,0,-9,19,27,30);pop()
  p(leaf,'-19 36L-11 16H11L19 36Z');b(gold,-14,13,28,7);star(22,-22,1,sun)}
 if(j===4){p(teal,'-49 22Q-27 16 -17 -13Q7 -53 42 -13Q16 -16 18 5Q22 26 50 25Q17 42 -49 22');p(milk,'-25 2Q3 -53 36 -18Q11 -30 6 -3',6)}
 if(j===5){b(ink,-38,-20,50,43,5);b(red,4,-36,33,58);b(gold,10,-30,19,20);b(ink,-30,-32,14,18);b(red,-34,-35,22,6);o(milk,-36,-44,12,6)
  for(let i of [-25,0,25]){o(ink,i,23,13);o(tan,i,23,8)}}
 if(j===6){p(brown,'-29 34L33 21M29 34L-33 21',11);p(red,'-1 25Q-42 20 -13 -25L-7 -5L8 -46Q52 10 0 25');p(sun,'0 26Q-16 18 5 -14Q27 19 0 26')}
 if(j===7)for(let i of [-1,1]){at(0,-19,1,i*.45);o(gold,0,0,19);o(brown,0,0,10);b(gold,-5,16,10,44);b(sun,0,39,14,7);b(sun,0,53,17,7);pop()}
}
function nine(j){
 if(!j){b(tan,-34,-10,68,48);b(brown,-34,-19,68,12);p('#f7b75b','-34 -19l-16 -12h30l20 12h34l16 -12H21L0 -19Z');b(cream,-5,-9,10,24)}
 if(j===1){p(red,'-43 38L-31 -38H31L43 38',6);p(cream,'-20 -34V17M20 -34V17',3);b(tan,-26,14,52,10,3)}
 if(j===2){weather(false);o(milk,0,32,46,8)}
 if(j===3){at(0,0,1,.65);b(red,-14,-21,28,64,7);b(ink,-22,-39,44,25,5);o(sun,0,-36,22,7);b(gold,-5,-8,10,14,4);pop()}
 if(j===4){o(blue,1,23,46,13);o(milk,-20,24,15,2);p(gold,'-17 -35H11V-1Q41 -3 37 21H-17Z');b(ink,-19,16,58,5);b(red,-19,-34,33,7)}
 if(j===5){for(let i of [-1,1])b(brown,i*40-3,-40,6,83)
  for(let i of [-17,20]){b(red,-40,i,80,14);b(cream,-39,i-10,77,10,3)}
  p(tan,'12 -32V42M33 -32V42M13 5H33M13 28H33',4)}
 if(j===6){p(red,'-52 32L-7 -38L52 32Z');p(ink,'-30 33L-7 -32L14 33Z');p(sun,'-6 -37L30 28M12 -24L42 28',6);o(cream,-10,24,15,6)}
 if(j===7){for(let i=0;i<5;i++){at(-25+i*13,4,.63);pencil([red,gold,teal,blue,pink][i]);pop()}b(gold,-39,-1,78,38,4);star(0,17,1.4,red)}
}
function pasta(j){
 if(!j){plate();for(let i=0;i<11;i++){at(0,-i*2,1,.17*sin(i));p(i%2?gold:sun,'-33 10C-58 -15 52 -12 37 3S-25 15 -17 0',4);pop()}o(red,0,-21,20,9);o(leaf,5,-30,10,4,-.4)}
 if(j===1)for(let i of [-1,1]){at(i*16,0,1,.38);p(gold,'-13 -27L14 -43V22L-13 38Z');o(rust,0,-34,15,5,-.52);p(sun,'-6 -21V30M4 -26V23',3);pop()}
 if(j===2){at(0,0,1,.2);b(gold,-34,-34,68,68,4);for(let i=-3;i<=3;i++)for(let s of [-32,32]){o(gold,i*10,s,6);o(gold,s,i*10,6)}
  b(sun,-25,-25,50,50,14);o(cream,-5,-14,14,5,-.2);pop()}
 if(j===3)for(let i of [-1,1]){at(0,0,i,0,1);p(sun,'-4 -8L38 -30L45 -20L40 -10L46 0L40 10L45 20L38 30L-4 8Z');p(tan,'0 1L34 -8L10 2L34 12Z');pop()}
 if(j===4){o(gold,0,0,39,33);for(let i=-3;i<=3;i++)line(sun,0,25,i*9,-27+i*i*2,4);o(tan,0,16,32,15);o(rust,0,18,26,10)}
 if(j===5)for(let i=0;i<5;i++){o(tan,0,i*14-28,27,9,-.47);o(sun,0,i*14-31,27,8,-.47)}
 if(j===6){plate();for(let i=0;i<5;i++){b(red,-35,11-i*10,70,9);b(sun,-37,5-i*10,74,7,2)}dots(leaf,0,-30,16)}
 if(j===7){p(tan,'-34 20C-34 -31 33 -39 34 17',28);p(sun,'-34 20C-34 -31 33 -39 34 17',23);for(let i of [-1,1])o(rust,i*34,19,12,6)}
}
function object(k,j){
 if(k<3)snack(k,j)
 else [seat,phone,joy,smell,noises,nine,pasta][k-3](j)
}

const grain=el('canvas')
grain.width=grain.height=170
let gc=grain.getContext('2d'),pix=gc.createImageData(170,170)
for(let i=0,j=61;i<pix.data.length;i+=4){
 j=Math.imul(j,1664525)+1013904223>>>0
 pix.data.fill(j&1024?0:255,i,i+3);pix.data[i+3]=j>>>27
}
gc.putImageData(pix,0,0)
function paper(w,h){
 at(0,0,.5);b(c.createPattern(grain,'repeat'),0,0,2*w,2*h);pop()
}
function badger(t,proud){
 // The sash passes over the handle. The gavel stays put.
 o('#311c2199',0,7,66,10)
 for(let i of [-1,1])o(ink,24*i,-4,24,12,i*.17)
 p(ink,'-53 0Q-67 -101 0 -114Q65 -101 53 0Z')
 p(slate,'-48 -8L-41 -78L-7 -15Z');p('#34465d','46 -8L39 -81L2 -12Z')
 p(cream,'-29 -84L0 -31L24 -83Z')
 p(red,'-16 -64L0 -57L20 -65L18 -47L0 -55L-17 -46Z')
 for(let j of [0,1,2])o(gold,0,-37+j*12,3)
 p(brown,'-22 -10L-73 -80',9)
 at(-70,-77,1,-.62);b(brown,-23,-13,46,26,4);b(tan,-22,-10,44,5,2);for(let x of [-19,14])b(gold,x,-14,6,28,2);pop()
 p(gold,'-39 -95L52 -22L43 -2L-55 -74Z')
 p(red,'-42 -93L51 -18L45 -6L-51 -78Z')
 for(let i=0;i<4;i++)star(-20+i*16,-68+i*13,.41,cream)
 for(let i of [-1,1]){
  at(i*49,-51,1,i*.33)
  o(ink,0,0,16,29);o(slate,0,17,16,13)
  for(let j of [-1,0,1])o(cream,j*7,23,2.1,4)
  pop()
 }
 at(0,-113-3*proud,1,.045*sin(t*4))
 for(let i of [-1,1]){o(ink,i*41,-30,18,18);o(cream,i*41,-30,12);o(slate,i*41,-30,9)}
 o(ink,0,0,59,49);o(cream,0,-2,55,47)
 for(let i of [-1,1]){
  at(0,0,i,0,1)
  p(ink,'13 -42Q59 -27 57 -6Q54 13 14 30L8 19Q42 -1 13 -42')
  o(milk,27,0,7,9);o(ink,26,2,4.4,6);o(milk,25,0,1.3)
  p(tan,'10 0a17 17 0 1 0 34 0a17 17 0 1 0 -34 0M44 0L54 -6',2.5)
  p(ink,'14 -13L33 -19',4)
  o(pink,42,17,7,4)
  pop()
 }
 p(tan,'-10 0Q0 -6 10 0',2)
 o(milk,0,23,21,20);o(ink,0,19,14,10);o(slate,-4,15,6,2)
 p(ink,'0 27V31M-6 34Q0 31 7 34',1.8)
 pop()
}
function trophy(){
 let g=grad(-40,0,40,0,'#52657b','#f5ffff','#9cb7bd','#fcffec','#475467')
 o('#39192a66',1,1,46,6)
 for(let i of [-1,1]){at(0,0,i,0,1)
  p(ink,'29 -99Q75 -111 57 -76Q49 -60 22 -57',11)
  p('#d1e4de','29 -99Q75 -111 57 -76Q49 -60 22 -57',6);pop()}
 b(ink,-30,-21,60,21,4);b(gold,-23,-17,46,12,2);star(0,-11,.55,brown)
 p(g,'-9 -56Q-2 -26 -23 -22H23Q2 -26 9 -56Z')
 p(ink,'-43 -109H43Q40 -48 0 -44Q-40 -48 -43 -109Z')
 p(g,'-40 -106H40Q35 -47 0 -47Q-35 -47 -40 -106Z')
 b(milk,-44,-111,88,8,4);b('#aec0c2',-40,-105,80,4);star(0,-80,1.58,'#677e88');star(0,-82,1.48,milk)
}
function bunting(w){
 for(let j=0;j<2;j++){
  at(j*w/2,-6,w/480)
  p(ink,'-8 3Q120 53 248 3',3)
  for(let i=0;i<9;i++){
   let x=12+i*27
   at(x,6+.38*x*(1-x/240),1,.37-.082*i)
   p([red,cream,teal,gold][(i+2*j)%4],'-12 0H12L1 23Z');pop()
  }
  pop()
 }
}
function room(){
 b(grad(0,0,0,380,'#58222c','#be7144','#f2ae51'),0,0,480,416)
 for(let i=0;i<14;i++)b('#52243155',i*38,0,4,300)
 for(let i of [0,1]){
  at(i*480,0,i?-1:1,0,1)
  p('#fff7af44','34 7L39 324H328L85 0Z')
  p(wine,'0 0H75Q59 103 22 195L45 322H0Z')
  for(let j=0;j<3;j++)p(j===1?'#5b202d':'#d84f32',(14+j*22)+' 0Q34 85 '+(4+j*10)+' 182L'+(6+j*16)+' 315',10)
  p(sun,'0 189Q17 188 32 178',8);pop()
 }
 b(grad(0,302,0,391,'#9d4528','#f5b853','#ae5534'),0,304,480,105)
 for(let i=-8;i<=8;i++)line('#682c2866',240+i*43,305,240+i*68,380,2)
 b(ink,0,372,480,46);b(gold,0,372,480,5)
 for(let i=0;i<13;i++){o(rust,i*40,383,7);o(sun,i*40,383,4)}
 for(let i=0;i<7;i++){
  at(i*80,411,1,sin(i*11)*.06)
  p(ink,'-33 21V-15H33V21',7);b('#502832',-34,-17,68,23,6);b('#895044',-31,-17,62,5,2)
  o(tan,-26,-9,2);o(tan,26,-9,2);pop()
 }
}
function board(scene,grid){
 b('#411c24aa',26,32,438,170,7);b(brown,20,23,440,173,5);b(tan,23,26,434,163,4)
 b('#133036',28,31,424,154);b('#214a45',32,34,416,147)
 let points=Array.from({length:8},(_,i)=>[65+50*i,71])
 for(let i=0;i<7;i++){
  let [x,y]=points[2*i],X=points[2*i+1][0],mid=(x+X)/2,yy=y+(i<4?39:32)
  points.push([mid,yy])
  for(let j of [0,1]){
   let q=j?X:x,win=grid[8+i]!=null&&grid[2*i+j]===grid[8+i]
   p(win?sun:'#96b1a2',q+' '+y+'V'+(yy-10)+'H'+mid+'V'+yy,win?4:1.8)
  }
 }
 points.forEach(([x,y],i)=>{
  let id=grid[i],active=floor(i/2)===grid.length-8
  if(id==null){o('#19332f',x,y,5);o('#a9c8ac',x,y,2);return}
  o(active?gold:'#183331',x,y,i<8?22:16)
  o(i<8?cream:sun,x,y,i<8?18:13)
  if(scene.kind<0)txt(String(scene.order.indexOf(id)+1),x,y+7,21,ink,25,700)
  else{at(x,y,i<8?.345:.262);object(scene.kind,id);pop()}
 })
}
function contestant(scene,id,x,y,z,step){
 at(x,y,z)
 o('#50212766',0,52,50,7)
 for(let i of [-1,1]){
  at(i*17,30,1,i*step*.53)
  b(ink,-3,0,7,20);o(ink,i*4,18,11,6);pop()
 }
 at(0,-abs(step)*5,1,step*.09)
 if(scene.kind<0){
  b(brown,-65,-44,130,90,4);b(cream,-66,-48,132,89,4)
  b('#f2c27c',-15,-53,30,11);txt(String(scene.order.indexOf(id)+1),0,-28,14,wine,29,700)
  at(0,6);lettering(scene.names[id],122,65,22);pop()
 }else{
  object(scene.kind,id)
  if(scene.kind!==7||id!==2){
   let y=scene.kind===0&&id===0?10:scene.kind===3?-11:scene.kind===4?9:4
   for(let i of [-1,1]){
    o(cream,8*i,y,4.4,6);o(ink,8*i,y+1,3,4.3);o(milk,8*i-1,y-1,1)
   }
  }
 }
 pop();pop()
}
function sceneFrame(scene,grid,t,choice=-1){
 let n=grid.length-8,enter=E(t/.39)
 room();board(scene,grid);bunting(480)
 if(n===7){
  at(100,340,.83,t<.6?.1*sin(t*18):0);badger(t,1);pop()
  let z=E(t/.5)
  at(369,350,.85+.19*z,-.1*(1-z));trophy();pop()
  contestant(scene,grid[14],232,281-14*sin(PI*z),scene.kind<0?1.21:1.52,0)
  for(let j=0;j<8;j++)star(240+105*cos(j*PI/4),264+73*sin(j*PI/4),.67+.4*z,j%2?milk:sun)
 }else{
  at(240,343,.91);badger(t,0);pop()
  at(243,363,.45);trophy();pop()
  for(let j of [0,1]){
   let id=grid[n*2+j],lift=choice===j?E((t-.38)/.25):0
   at();if(choice!==-1&&choice!==j)c.globalAlpha*=1-.55*E((t-.38)/.28)
   contestant(scene,id,(j?382:98)+(1-enter)*(j?153:-153),292-lift*20,scene.kind<0?1.25:1.42,sin(6*PI*enter)*(1-enter))
   if(lift)star(j?382:98,199,1.3*lift);pop()
  }
 }
}
function paint(g,fn){
 c=g;c.save();c.lineCap=c.lineJoin='round'
 fn();pop()
}
function poster(){
 b(grad(0,0,0,420,'#1b393b','#316354','#16383a'),0,0,800,420)
 for(let j of [0,1]){
  at(800*j,0,j?-1:1,0,1)
  p(wine,'0 0H151Q138 132 46 254L81 420H0Z')
  p(red,'16 0Q60 139 22 236M104 0Q93 159 27 239L63 410',19)
  p(gold,'0 252L55 225',12);pop()
 }
 bunting(800)
 b('#753525',0,349,800,71);b('#e49c52',0,348,800,37)
 at(400,359,1.27);badger(.21,1);pop()
 at(400,388,.64);trophy();pop()
 let s=setup([0,0])
 contestant(s,0,175,269,1.88,.38);contestant(s,1,625,269,1.88,-.34)
 txt(tr('fries or mashed?'),400,132,65,cream,649,700)
 for(let x of [107,700])star(x,180,1.6)
 paper(800,420)
}
function frameOn(g,fn,w=480,h=416){
 paint(g,()=>{
  let W=g.canvas.width,H=g.canvas.height,z=min(W/w,H/h)
  b('#173b38',0,0,W,H);at((W-w*z)/2,(H-h*z)/2,z)
  c.beginPath();c.rect(0,0,w,h);c.clip();fn();pop()
 })
}

// Seven decisions. Until the signature the other papers are face down.
let localOnly=false,blocked=0,requested=false
let current,value,scene,bits,n,grid,mine,away=false,remember=true,job,file,raf,started,
 ac,muted=false,voice,backing
const set=(s,v)=>$(s).textContent=v,
 add=(parent,tag,text='')=>{let d=el(tag);d.textContent=text;parent.append(d);return d},
 kindMatch=v=>valid(v)&&v[0]===value[0]&&JSON.stringify(v[1])===JSON.stringify(value[1]),
 store=()=>'bracket.'+value[0],
 full=()=>value[2].length===12,
 url=()=>location.origin+'/es/bracket/you/#'+G.write(value),
 label=i=>i<4?tr('cuartos de final · {n} de 4',{n:i+1}):i<6?tr('semifinal · {n} de 2',{n:i-3}):tr('the final'),
 nameOf=i=>scene.names[i],
 logLabel=i=>scene.kind<0?(scene.order.indexOf(i)+1)+' · '+iso(nameOf(i)):nameOf(i)
const temporary=new Map()
function get(key){
 if(temporary.has(key))return temporary.get(key)
 try{return JSON.parse(localStorage.getItem(key))}catch{remember=false}
}
function save(key,v){
 try{localStorage.setItem(key,JSON.stringify(v));temporary.delete(key)}
 catch{remember=false;temporary.set(key,v)}
}
function draft(){
 if(mine)return
 try{history.replaceState({draft:[value,n,bits],at:location.href},'')}catch{}
}
function collect(restore=false){
 let old=get(store()),own=get(store()+'.me')
 if(kindMatch(old))value=join(value,old)
 let signed=kindMatch(own)&&own[2].length===1
 if(restore&&signed)mine=own[2][0]
 if(!mine)localOnly=full()||!!signed
 if(mine){
  let row=value[2].find(r=>r[0]===mine[0])
  if(row&&!localOnly){
   let personal=[value[0],value[1],[mine],0]
   value=join(value,personal);mine=value[2].find(r=>r[0]===mine[0])
   if(JSON.stringify(mine)!==JSON.stringify(own?.[2]?.[0]))save(store()+'.me',[value[0],value[1],[mine],0])
  }
  bits=mine[3];n=7
  let next=url()
  if(location.href!==next||history.state?.draft)try{
   history.replaceState(localOnly?{local:[value[0],bits]}:null,'',next)
   current=location.href
  }catch{}
 }
 if(value[2].length&&JSON.stringify(old)!==JSON.stringify(value))save(store(),value)
}
function notice(){
 let a=[]
 if(!remember&&mine)a.push(tr('this browser can’t remember replies. paste each one below before you leave.'))
 if(value[3])a.push(tr('more than twelve signed. only twelve fit in this link. keep both links.'))
 if(mine&&!value[2].includes(mine))a.push(tr('your comparison is local. your picks aren’t in the link.'))
 else if(!mine&&localOnly)a.push(tr(full()?'twelve people have signed. play along and compare. your picks stay here.':'this browser already signed. compare here without changing that ballot.'))
 set('#notice',a.join('\n'))
}
function sync(){
 if(away||job||D.open)return
 let old=JSON.stringify(value),was=mine,local=localOnly
 collect()
 if(JSON.stringify(was)!==JSON.stringify(mine)||old!==JSON.stringify(value)||local!==localOnly){
  if(mine){clear();update();set('#notice',[$('#notice').textContent,tr('another reply came in. the link has changed.')].filter(Boolean).join('\n'))}
  else{draft();update()}
 }
}
function drawStage(t=1){
 if(away||job)return
 frameOn(C.getContext('2d'),()=>{sceneFrame(scene,grid,t);paper(480,416)})
}
function walk(){
 let t=calm.matches?1:now()-started
 drawStage(t)
 if(!away&&!job&&t<.64)raf=requestAnimationFrame(walk)
}
function ledger(){
 let d=$('#games');d.replaceChildren()
 for(let i=0;i<7;i++){
  let m=add(d,'div');m.className='match'
  add(m,'small',label(i))
  for(let j of [0,1]){
   let id=grid[2*i+j]
   add(m,'bdi',id==null?tr('still to play'):logLabel(id))
  }
  if(i<n)add(m,'strong',tr('tu elección · {a}',{a:iso(nameOf(grid[i+8]))}))
 }
}
const verdicts=['{a}, por una pizca de sal.','{a}, por un pelo.','{a}, por una miga.','{a}, por medio cojín.',
 '{a} tuvo la última palabra.','{a}, por un segundo.','{a}, por una nariz.','{a}, por una nota.','{a}, por un hilo.','{a}, por un bocado.']
function verdict(){
 let id=grid[7+n]
 if(!n)return ''
 if(n===7&&scene.kind>=0)return tr('redoble. la copa es para {a}.',{a:iso(nameOf(id))})
 let text=scene.kind<0?(n===7?'la copa es para {a}.':'a la siguiente ronda · {a}.'):
 scene.kind===1&&id===0?'{a}, por una miga.':n===3?verdicts[scene.kind]:'a la siguiente ronda · {a}.'
 return tr(text,{a:iso(nameOf(id))})
}
function update(animate=false){
 grid=tree(scene.order,bits,n)
 let done=n===7,champ=done&&iso(nameOf(grid[14]))
 set('h1',scene.title)
 C.classList.toggle('live',!done)
 C.setAttribute('aria-label',tr('a badger in a sash presides over a little stage. eight places on the board and a silver cup.'))
 $('#post').hidden=$('#chat').hidden=!mine
 $('#play').hidden=!!mine;P.hidden=done;$('#sign').hidden=!done;U.hidden=!n
 N.parentElement.hidden=N.disabled=localOnly
 set('#seal',tr(localOnly?'compare here':'seal my picks'))
 set('#round',done?tr('your champion'):label(n))
 let call=verdict()
 if(!done){
  let [a,b]=grid.slice(n*2,n*2+2).map(nameOf)
  set('#left',a);set('#right',b)
  call+=(n?' ':'')+tr('¿{a} o {b}?',{a:iso(a),b:iso(b)})
 }
 set('#say',call)
 set('#hint',done?
  localOnly?tr('your comparison is local. your picks aren’t in the link.'):
  tr('you can change your mind until you sign.')+' '+tr('anyone with the link can see your name and picks after playing.'):
  tr(n?'seven picks. sign yours before you see theirs.':'eight choices. seven taps. pick one.'))
 ledger();notice()
 if(mine){
  prepareMovie()
  set('#result',tr('la copa es para {a}.',{a:champ}))
  set('#prompt',!value[3]&&value[2].includes(mine)?tr(value[2].length===1?'your picks are sealed. send the link to the chat.':'open each reply here. send the combined link back to the chat.'):'')
  compare()
 }
 cancelAnimationFrame(raf)
 if(animate){started=now();walk()}else drawStage()
}
function pick(side){
 if(n>=7||mine||D.open||away||job||now()<blocked)return
 blocked=now()+.26
 bits|=side<<n;n++;draft()
 play(n-1);update(true)
 if(n===7){$('#round').tabIndex=-1;$('#round').focus({preventScroll:true});$('#sign').scrollIntoView({block:'nearest'})}
}
$('#left').onclick=()=>pick(0)
$('#right').onclick=()=>pick(1)
P.addEventListener('keydown',e=>{if(e.repeat&&e.key==='Enter')e.preventDefault()})
let touch
function sideAt(e){
 let r=C.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
 return x>=0&&x<=1&&y>.49&&y<.91&&abs(x-.5)>.13?+(x>.5):-1
}
C.onpointerdown=e=>{
 touch=e.isPrimary&&!e.button&&now()>=blocked&&{id:e.pointerId,n,side:sideAt(e)}
}
C.onpointermove=e=>{
 if(touch?.id===e.pointerId&&sideAt(e)!==touch.side)touch=null
}
C.onpointercancel=C.onpointerleave=()=>{if(!touch?.up)touch=null}
C.onpointerup=e=>{
 if(touch?.id===e.pointerId)touch.up=sideAt(e)===touch.side
}
C.onclick=e=>{
 let side=sideAt(e),p=touch;touch=null
 if(side>=0&&(!window.PointerEvent||p?.up&&p.n===n&&p.side===side))pick(side)
}
U.onclick=()=>{
 if(!n||mine)return
 n--;bits&=(1<<n)-1;blocked=0;draft();stop();set('#bad','');update()
 $('#left').focus({preventScroll:true});P.scrollIntoView({block:'nearest'})
}
function clear(){
 I.replaceChildren();B.hidden=true;B.value='';file=null;F.textContent=tr('as a video')
}
$('#sign').onsubmit=e=>{
 e.preventDefault()
 if(n!==7||mine)return
 let previous=localOnly
 collect()
 if(previous!==localOnly){update();return}
 let s=localOnly?tr('you'):clean(N.value)
 function wrong(message){
  set('#bad',message);N.setCustomValidity(message);N.focus();N.reportValidity();N.setCustomValidity('')
 }
 if(!good(s,14))return wrong(tr('escribe aquí hasta {n} letras.',{n:14}))
 let id
 do{id=random()}while(value[2].some(r=>r[0]===id))
 let own=[value[0],value[1],[[id,1,s,bits]],0]
 if(!valid(own))return wrong(tr('a little shorter for the link, please.'))
 mine=own[2][0]
 if(!localOnly){value=join(value,own);save(store()+'.me',own)}
 collect()
 set('#bad','');clear();update();$('#result').focus()
}
$('#send').onclick=()=>{sync();G.send(url(),{info:I,box:B})}
$('#merge').onsubmit=e=>{
 e.preventDefault();if(job)return
 let before=location.href,v
 try{
  let u=new URL($('#reply').value.trim())
  if(u.origin!==location.origin||!/^\/bracket\/you\/?$/.test(u.pathname)||!u.hash)throw 0
  try{history.replaceState(history.state,'',u.hash);v=G.read()}
  finally{history.replaceState(history.state,'',before)}
  if(!valid(v))throw 0
 }catch{set('#merged',tr('try the whole reply link.'));return}
 if(!kindMatch(v)){set('#merged',tr('that’s a different bracket.'));return}
 let old=JSON.stringify(value)
 value=join(value,v);collect();clear();update();$('#reply').value=''
 set('#merged',tr(value[3]?'more than twelve signed. only twelve fit in this link. keep both links.':old===JSON.stringify(value)?'already here.':'combined. send the new link.'))
}
addEventListener('storage',e=>{if(e.key===store()||e.key===store()+'.me')sync()})

// Agreement means the same finalist advanced, even when the opponents differed.
function compare(){
 let d=$('#group'),list=value[2],count=list.length
 let prior=[...d.querySelectorAll('select')],focus=prior.indexOf(document.activeElement)
 let open=d.querySelector('details')?.open
 d.replaceChildren()
 if(count===1&&list.includes(mine)){add(d,'p',tr('just you so far. the commissioner has no vote.'));return}
 let all=list.includes(mine)?list:[...list,mine],me=all.indexOf(mine),
 names=all.map((r,i)=>{
  let same=all.filter(s=>s[2].normalize().toLowerCase()===r[2].normalize().toLowerCase())
  return iso(r[2])+(same.length>1?' · '+(same.indexOf(r)+1):'')
 }),trees=all.map(r=>tree(scene.order,r[3]).slice(8)),votes=scene.names.map(()=>0)
 for(let i=0;i<count;i++)votes[trees[i][6]]++
 let most=max(...votes),winners=scene.order.filter(i=>votes[i]===most)
 add(d,'p',count===1?tr('one signature'):count===2&&list.includes(mine)?tr('just the two of you. a full house, says the commissioner.'):tr('{n} firmas',{n:count}))
 add(d,'h2',tr('the chat’s cup'))
 for(let i of winners)add(d,'h3',iso(nameOf(i))+' · '+tr(most===1?'one vote':'{n} votos',{n:most}))
 if(winners.length>1)add(d,'p',tr(winners.length===2?'a tie. that’s why the cup has two handles.':'a tie. we’ll need more handles.'))
 if(count>1&&most===count)add(d,'p',tr('all {n} ballots picked the same champion.',{n:count}))
 add(d,'h3',tr('who picked what'))
 let table=add(d,'div');table.className='duo'
 let tag=i=>i!==me?names[i]:localOnly?tr('you'):tr('tú · {name}',{name:names[i]})
 list.forEach((r,i)=>{add(table,'bdi',tag(i));add(table,'bdi',nameOf(trees[i][6]))})
 let gallery=add(d,'details');gallery.open=!!open
 add(gallery,'summary',tr('every pick in the chat'))
 for(let j=0;j<7;j++){
  let group=add(gallery,'div');group.className='match'
  add(group,'small',label(j))
  for(let id of scene.order){
   let who=[]
   list.forEach((_,i)=>{if(trees[i][j]===id)who.push(tag(i))})
   if(who.length){add(group,'strong',iso(nameOf(id)));add(group,'bdi',who.join(' · '))}
  }
 }
 add(d,'h3',tr('compare two brackets'))
 let pair=add(d,'div');pair.className='duo selectors'
 let selects=['first name to compare','second name to compare'].map((s,k)=>{
  let sel=add(pair,'select');sel.setAttribute('aria-label',tr(s))
  names.forEach((_,i)=>sel.add(new Option(tag(i),all[i][0])))
  let chosen=all.findIndex(r=>String(r[0])===prior[k]?.value)
  sel.selectedIndex=chosen<0?(k?(me===0?1:0):me):chosen
  sel.onchange=()=>show(k);return sel
 })
 let summary=add(d,'p');summary.setAttribute('role','status')
 let rows=add(d,'div');rows.className='duo'
 function show(k){
  if(selects[0].value===selects[1].value)selects[1-k].selectedIndex=selects[k].selectedIndex===0?1:0
  let [x,y]=selects.map(s=>s.selectedIndex),a=trees[x],b=trees[y],agreed=0,split
  rows.replaceChildren()
  add(rows,'strong',tag(x));add(rows,'strong',tag(y))
  for(let i=0;i<7;i++){
   let same=a[i]===b[i]
   if(same)agreed++
   else if(split==null)split=i
   add(rows,'small',label(i)+' · '+tr(same?'same pick':'different picks'))
   for(let g of [a,b]){
    let cell=add(rows,'bdi',nameOf(g[i]))
    if(same)cell.className='same'
    let owner=el('span');owner.className='sr'
    owner.textContent=tag(g===a?x:y)+' · ';cell.prepend(owner)
   }
  }
  let s=[x,y].includes(me)?tr('tú y {b} coinciden en {n} de 7.',{b:names[x===me?y:x],n:agreed}):
   tr('{a} y {b} coinciden en {n} de 7.',{a:names[x],b:names[y],n:agreed})
  if(agreed===7)s+=' '+tr('i checked twice.')
  else s+=' '+tr('first difference · {a}.',{a:label(split)})
  summary.textContent=s
 }
 show(0);selects[focus]?.focus({preventScroll:true})
}

function reset(v,broken=false,resume=null){
 job?.abort();hush()
 if(D.open)D.close()
 current=location.href;value=join(v,v);scene=setup(v);mine=null;bits=n=0;remember=!temporary.has(store())
 $('#board').open=$('#mix').open=false;N.value=$('#reply').value=''
 $('#group').replaceChildren();set('#merged','');set('#result','');set('#prompt','')
 set('#bad',broken?tr("part of this link is missing. here's one anyway."):'')
 localOnly=false;blocked=0;touch=null
 let local=history.state?.local
 if(!broken&&v[2].length&&local?.[0]===v[0]&&int(local[1],127)){
  localOnly=true;mine=[random(),1,tr('you'),local[1]]
 }
 collect(!resume&&!mine)
 if(resume){n=resume[1];bits=resume[2]}
 if(!broken)draft()
 clear();update(true)
}
function load(){
 let v,broken=false,r=history.state?.draft
 if(r&&history.state.at===location.href&&valid(r[0])&&int(r[1],7)&&int(r[2],(1<<r[1])-1))
  return reset(r[0],false,r)
 if(location.hash||location.pathname.includes('/you'))try{
  v=G.read();if(!valid(v))throw 0
 }catch{v=null;broken=true}
 reset(v||[floor(random()/40320)*40320,0,[],0],broken)
}
function start(k){
 let v=[random(),k,[],0]
 if(!valid(v)){
  $('#draw').before($('#error'));set('#error',tr('a little shorter for the link, please.'))
  $('#error').scrollIntoView({block:'nearest'});return
 }
 try{history.pushState(null,'','/bracket/#'+G.write(v))}catch{}
 reset(v);window.scrollTo(0,0);$('h1').focus({preventScroll:true})
}
if(es){
 for(let e of document.querySelectorAll('button,summary,span,#length'))e.textContent=tr(e.textContent)
 B.setAttribute('aria-label',tr('copy link'))
 new MutationObserver(()=>{
  for(let e of [I,...I.querySelectorAll('button')])for(let t of e.childNodes)
   if(t.nodeType===3&&dict.has(t.data))t.data=tr(t.data)
  if(!B.hidden)B.setAttribute('aria-label',tr('the link. use copy, or press and hold'))
 }).observe(I,{childList:true,subtree:true})
}
set('#history',tr('the commissioner was at the very first one. it was about cheese. the gavel is for outdoor use only.'))
const icons=themes.map(([title],k)=>{
 let item=add($('#sets'),'button'),pic=add(item,'canvas')
 pic.width=204;pic.height=172;pic.setAttribute('aria-hidden','true')
 item.append(title);item.onclick=()=>start(k)
 return pic
})
function miniatures(){
 icons.forEach((m,i)=>paint(m.getContext('2d'),()=>{at(102,86,1.8);object(i,0);pop()}))
}
const fields=[$('#topic')]
for(let i=1;i<=8;i++){
 let a=add($('#fields'),'label',String(i)),x=add(a,'input')
 x.dir='auto';x.autocomplete='off';x.setAttribute('aria-label',tr('opción {n}',{n:i}));fields.push(x)
}
function editor(on){
 $('#sets').hidden=on;$('#custom').hidden=!on;$('#history').hidden=on
 set('#own',tr(on?'pick a topic':'write your own eight'))
 set('#heading',tr(on?'write your own eight':'pick a topic'))
 set('#error','');D.scrollTop=0
}
$('#own').onclick=()=>{editor($('#custom').hidden);if(!$('#custom').hidden)fields[0].focus()}
$('#close').onclick=()=>D.close()
M.onclick=$('#start').onclick=()=>{
 if(job)return
 editor(false);D.showModal();D.scrollTop=0
}
G.fit(D);D.onclose=sync
$('#custom').oninput=()=>set('#error','')
$('#custom').onsubmit=e=>{
 e.preventDefault()
 let v=fields.map(x=>clean(x.value))
 for(let i=0;i<9;i++){
  let n=i?24:28
  if(!good(v[i],n)||!unique(v.slice(1,i+1))){
   let s=!good(v[i],n)?tr('escribe aquí hasta {n} letras.',{n}):tr('those two need different names.')
   let x=fields[i],error=$('#error')
   x.parentElement.before(error);error.textContent=s;x.focus()
   error.scrollIntoView({block:'nearest'});return
  }
 }
 start(v)
}
function navigate(){if(location.href!==current)load()}
addEventListener('popstate',navigate)
addEventListener('hashchange',navigate)
calm.addEventListener?.('change',()=>{cancelAnimationFrame(raf);drawStage()})

// A stamp for each decision and a snare played very seriously indeed.
const beat=1.18,hit=i=>i*beat+.43
function score(){
 if(backing)return backing
 let rate=48000,a=new AudioBuffer({sampleRate:rate,numberOfChannels:1,length:12*rate}),x=a.getChannelData(0)
 function note(t,len,hz,g,noise=0){
  for(let j=0;j<len*rate;j++){
   let s=j/rate,r=T*hz*s
   x[round(t*rate)+j]+=g*min(1,s*700)*(1-s/len)**3*(sin(r)+.32*sin(2.01*r)+noise*(Math.random()*2-1))
  }
 }
 for(let i=0;i<7;i++){
  note(hit(i),.15,164,.13,.65);note(hit(i)+.042,.33,[392,440,494,523,587,659,784][i],.074)
 }
 for(let j=0;j<23;j++)note(hit(6)+.03+j*.044,.12,163+j%2*26,.012+j*.0016,1.8)
 ;[523,659,784,1046].forEach((hz,i)=>note(hit(6)+1.06+i*.096,.84,hz,.086))
 return backing=a
}
function stop(){if(voice){try{voice.stop()}catch{}voice=null}}
function hush(){stop();G.close(ac);ac=null;G.loud(false)}
function failed(){hush();muted=true;G.loud(false);set('#sound',tr('retry sound'));$('#sound').setAttribute('aria-pressed','false')}
function play(i){
 if(muted||away)return
 try{
  stop()
  if(!ac||['interrupted','closed'].includes(ac.state)){
   hush();if(requested)G.loud(true)
   ac=new (window.AudioContext||window.webkitAudioContext)()
  }
  let a=ac,s=voice=a.createBufferSource()
  let fail=()=>{if(ac===a&&voice===s)failed()}
  a.resume().catch(fail)
  s.buffer=score();s.connect(a.destination);s.start(0,hit(i),i===6?2.3:.4)
  setTimeout(()=>{if(a.state!=='running')fail()},900)
 }catch{failed()}
}
$('#sound').onclick=()=>{
 muted=!muted;requested=!muted
 set('#sound',tr(muted?'sound off':'sound on'));$('#sound').setAttribute('aria-pressed',String(!muted))
 if(muted)hush();else play(max(0,n-1))
}
G.nap(()=>{away=true;touch=null;job?.abort();cancelAnimationFrame(raf);hush()},()=>{away=false;navigate();sync();drawStage()})

function filmFrame(g,t,s){
 frameOn(g,()=>{
  let span=7*beat/4,i=min(4,floor(max(0,t)/span)),u=t-span*i
  b('#fff1cf',0,0,480,600)
  at(240,42);lettering(s.title,448,72,32,ink);pop()
  at(0,84);c.beginPath();c.rect(0,0,480,416);c.clip()
  if(i<4)sceneFrame(s,s.order.concat(Array(i).fill(null)),u)
  else{
   room();board(s,s.order.concat(Array(7).fill(null)));bunting(480)
   at(180,355,.96);badger(u,1);pop()
   at(325,351,.93+.24*E(u/.5));trophy();pop()
  }
  pop()
  if(i<4){
   txt(label(i),240,529,22,wine,430,600)
   for(let j of [0,1]){
    at(122+j*236,568);lettering(s.names[s.order[2*i+j]],222,54,24);pop()
   }
  }else txt(tr('what’s yours?'),240,565,41,wine,435,700)
  paper(480,600)
 },480,600)
}
let movie,probing=false,withAudio=false
const codec={width:864,height:1080,fps:30,bitrate:4500000}
function prepareMovie(){
 if(probing)return
 probing=true
 import('/weightless/movie.js').then(async m=>{
  withAudio=(await m.canFilm({...codec,sound:{sampleRate:48000,numberOfChannels:1}})).ok
  movie=withAudio||(await m.canFilm({...codec,sound:false})).ok?m:false
 }).catch(()=>{movie=false})
}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 let a=el('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
F.onclick=async()=>{
 if(job){job.abort();return}
 if(!mine)return
 if(file)return share(file)
 if(movie===undefined){I.textContent=tr('one moment, then try again.');return}
 let s=scene,token=job=new AbortController(),controls=[M,$('#combine'),$('#send')]
 let onProgress=p=>{if(!token.signal.aborted)F.textContent=tr('parar · {n}%',{n:round(p*100)})}
 cancelAnimationFrame(raf);hush();clear();controls.forEach(e=>e.disabled=true);onProgress(0)
 try{
  if(!movie)throw 0
  if(!withAudio)I.textContent=tr('this video has no sound.')
  let out=await movie.film({...codec,sound:withAudio?score():null,seconds:12,signal:token.signal,onProgress,draw:(g,t)=>filmFrame(g,t,s)})
  if(!token.signal.aborted)file=new File([out.blob],'bracket.mp4',{type:'video/mp4'})
 }catch{
  if(!token.signal.aborted)I.textContent=tr('no video here. the link still works.')
 }finally{
  controls.forEach(e=>e.disabled=false);job=null;F.textContent=tr(file?'send or save':'as a video')
  sync();drawStage()
 }
}
miniatures();load()
Promise.all([500,600,700].map(w=>document.fonts?.load(w+' 24px Jost'))).then(()=>{miniatures();drawStage()},()=>{})
window.BRACKET={seconds:12,draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)frameOn(ctx,poster,800,420)
 else filmFrame(ctx,t,scene)
}}
})()
