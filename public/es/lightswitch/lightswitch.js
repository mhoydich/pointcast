/* A surprise party, by text. People in the chat hide one at a time in a dark living room, each with something to shout, and then somebody sends the other link, which only says that it’s very dark in here and asks where the switch is. The address, the title and the picture give nothing away, and neither should whoever reads this. Click, and they all come up from behind the sofa in paper hats, except the dormouse, who has to be woken. For somebody who doesn’t like surprises the lamp comes up slowly and they whisper it. The paintings are by ChatGPT’s picture engine from descriptions by Claude. The names and what they shout travel in the link and nowhere else: pointcast.xyz/lightswitch/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
// Measurements in the paintings, from top left. Each guest has file stem, description,
// standing feet x/y, square size, tucked feet x/y, peep x/y, foreground order (1 = in front).
// The little vector drawings below this table are only substitutes for missing pictures.
const P={
 root:'/lightswitch/',dark:'dark.jpg',lit:'lit.jpg',front:'front.webp',folder:'g/',ext:'.webp',
 w:1122,h:1402,tile:384,feet:352,
 brightness:1.26, // 1 = original dark.jpg. Affects the poster and the cutout as well.
 switch:[1028,734,48,78],banner:[161,105,950,209,10], // left, top, right, bottom, center sag
 poster:[1200,630,1064,359,1.56,308,316,536],movie:[864,1080,30,15],
 card:[561,1312,940,162],tag:[198,56],shine:185,tagStep:46,
 guests:[
 ['bear','behind the sofa',478,905,470,466,985,486,690,0],
 ['heron','behind the curtain',120,1030,335,40,1040,87,739,1],
 ['otters','under the table',216,1122,292,216,1150,213,1063,1],
 ['hare','inside the clock',262,966,330,225,900,236,618,1],
 ['moose','in the wardrobe',890,958,470,905,930,850,470,1],
 ['hedgehog','under the rug',527,1196,262,550,1300,550,1194,1],
 ['goat','behind the plant',618,506,262,612,660,640,505,0],
 ['cat','on the bookcase',400,353,182,404,448,403,325,0],
 ['dog','behind the door',1000,1172,262,1172,1180,1078,1064,1],
 ['owl','under the lampshade',742,990,290,749,990,750,605,1],
 ['dormouse','in the log basket',921,986,320,925,1052,918,918,1],
 ['pig','in the hall with the cake',728,1268,330,1300,1230,1102,1062,1]
 ],
 // Name centers in the same order. The last tag travels in from the hall with the pig.
 tags:[[478,762],[112,886],[214,1146],[262,950],[884,800],[527,1216],[618,420],[400,376],[1000,1196],[742,1010],[921,1068],[728,1292]],
 order:[1,3,2,4,8,9,10,5,6,7,0,11],
 tail:[380,350,82],ears:[748,554,54],toes:[92,988,62],rug:[555,1221,143],
 fall:[418,923],sleep:10,cat:7,owl:9,moose:4,pig:11,dog:8,heron:1,hare:3,
 match:[1084,1094],hall:[1018,819],whisper:[561,1300,960,115],nap:[923,917],more:[30,603,1062,743],
 curtain:[88,110,1040],sofa:[315,721,368,219],clock:[178,537,94,375],
 basket:[862,985,123,92,935],shelf:[299,352,220,505],desk:[144,924,141,186],
 wardrobe:[859,379,88,536],plant:[527,360,181,237],floor:1020,shade:[693,553,110,90,960],
 door:[1068,0,54,1402],hearth:[925,815,143,375],carpet:[326,821,1099,195,943,1343],
 street:[105,930,640,1040],window:[-38,136,184,854]
}
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#room'),W=$('#work'),M=$('#more'),F=$('#film'),S=$('#sound'),light=$('#switch'),wake=$('#wake'),
 {sin,cos,PI,max,min,abs,round,floor,exp}=Math,T=2*PI,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),
 es=/^es\b/i.test(document.documentElement.lang),calm=matchMedia('(prefers-reduced-motion: reduce)'),
 time=()=>performance.now()/1000,iso=s=>'\u2068'+s+'\u2069',
 strings=`pointcast|pointcast
z|z
 · | · 
it’s very dark in here.|está muy oscuro.
where’s the switch?|¿dónde se prende la luz?
streetlight through the curtains. a floorboard creaks. somebody’s breathing. there’s a little switch by the door.|entra luz de la calle entre las cortinas. cruje el piso. se oye respirar a alguien. junto a la puerta hay un interruptor.
turn on the light|prender la luz
sound off|sin audio
sound on|sonido
retry sound|reintentar
a little closer. by the door.|un poco más cerca. junto a la puerta.
a tail. it was here a second ago.|una cola. hace un segundo estaba aquí.
lampshades don’t usually have ears.|las lámparas no suelen tener orejas.
two feet. just the two.|dos patas. nada más.
the rug is breathing.|la alfombra respira.
now?|¿ya?
who’s got the cake?|¿quién trae el pastel?
i thought you had the cake.|creí que lo traías tú.
shh. get down.|shhh. agáchate.
not yet!|¡todavía no!
SURPRISE!|¡SORPRESA!
surprise.|sorpresa.
shh, moose. very quietly.|shhh, alce. bajito.
click. the room fills with warm light. up they come in paper hats. down comes the banner.|clic. la sala se llena de luz cálida. saltan con sus gorritos de papel. cae la pancarta.
the lamp glows a little more. everyone has a paper hat. a banner unfolds.|la lámpara se enciende poco a poco. hay gorritos de papel. se abre una pancarta.
the cat slips off the bookcase. the sofa breaks the fall.|el gato se resbala del librero y cae en el sofá.
the dormouse is still asleep in the log basket.|el lirón sigue dormido en la cesta de leña.
wake the dormouse|despierta, lirón
wake up, dormouse|despierta, lirón
just the dormouse now.|ahora sí, el lirón.
in comes the pig with the cake. three candles, all lit.|entra el cerdito con el pastel. tres velas, las tres encendidas.
the room goes quiet. tap a hat or choose a name.|se hace silencio. toca un gorrito o elige un nombre.
all at once|a la vez
one at a time|uno por uno
next voice|otra voz
hear it again|otra vez
in large letters|en letra grande
all the words|todo el texto
close|listo
paper hats and a banner that says “{banner}”.|gorritos de papel y una pancarta que dice «{banner}».
{who} · {where}|{who} · {where}
behind the sofa|detrás del sofá
behind the curtain|tras la cortina
under the table|bajo la mesa
inside the clock|dentro del reloj
in the wardrobe|en el armario
under the rug|bajo la alfombra
behind the plant|tras la planta
on the bookcase|sobre el librero
behind the door|tras la puerta
under the lampshade|bajo la pantalla
in the log basket|en la cesta de leña
in the hall with the cake|en el pasillo con el pastel
a bear. most of one.|un oso. casi todo.
a heron. the feet are out.|una garza. se le ven las patas.
two otters. neither can stop laughing.|dos nutrias. a las dos les da la risa.
a hare. tick. tock. tick. tick. sorry.|una liebre. tic. tac. tic. tic. perdón.
a moose. the doors close up to the antlers.|un alce. las puertas cierran hasta los cuernos.
a hedgehog. a small hill.|un erizo. una montañita.
a goat. there used to be more plant.|una cabra. antes había más planta.
a cat. quite a long way up.|un gato. queda muy lejos el piso.
a dog. the door opens inwards.|un perro. la puerta abre hacia dentro.
an owl. a lamp with ears.|un búho. una lámpara con orejas.
a dormouse. fast asleep.|un lirón. duerme a pierna suelta.
a pig. three candles lit. “now?”|un cerdito. tres velas encendidas. «¿ya?»
start one|empezar
a room for someone|una sala para alguien
who’s coming in? · 12 letters|¿quién va a entrar? · 12 letras
what’s on the banner? · 24 letters|¿qué dice la pancarta? · 24 letras
do they like surprises?|¿le gustan las sorpresas?
does {name} like surprises?|¿a {name} le gustan las sorpresas?
yes, all at once|sí, de golpe
not really|mejor no
we’ll turn up the lamp slowly and say it very, very quietly.|subimos la luz despacito y lo decimos muy, muy bajito.
paper hats. one big chorus.|gorritos de papel. todo el mundo a coro.
pick a hiding place|busca un escondite
go back|volver
this one’s for the ones hiding. don’t send it to {name}.|este enlace es para esconderse. no se lo mandes a {name}.
find a place|escóndete
choose a place|elige un sitio
your name · 12 letters|tu nombre · 12 letras
what will you shout? · 48 letters|¿qué vas a gritar? · 48 letras
what will you whisper? · 48 letters|¿qué vas a susurrar? · 48 letras
anyone with a link can read the names and words. keep it between friends.|quien tenga un enlace puede leer los nombres y mensajes. que quede entre ustedes.
i’m in|aquí
budge up.|hazme sitio.
we’re all tucked in.|ya no cabe nadie más.
for the ones hiding|para esconderse
pass it on|pásalo
pass the newest link to the next person. it has everybody here in it.|pasa el enlace más reciente a la siguiente persona. ya incluye a quienes están aquí.
two links crossed?|¿se cruzaron dos enlaces?
open both hiding links in this browser together, or paste the other one here.|abre aquí los dos enlaces para esconderse a la vez o pega el otro abajo.
other hiding link|el otro enlace
join the links|juntar enlaces
together now. pass on this link.|ya estamos. pasa este enlace.
everyone on that link is here.|ya están aquí.
that’s a different room. nothing changed.|es otra sala. todo sigue igual.
that’s the link for the door. use the one for hiding.|ese es el de la puerta. usa el de esconderse.
two versions of one message. nothing changed.|hay dos versiones de un mensaje. todo sigue igual.
there’s room for twelve. neither link has changed.|solo caben doce. los dos enlaces siguen igual.
a little shorter for the link, please.|un poco más corto para que quepa en el enlace.
first, a name. up to 12 letters.|primero, un nombre de hasta 12 letras.
a few words. up to {n} letters.|unas palabras. hasta {n} letras.
choose how the light comes on.|elige cómo se prende la luz.
ready for {name}?|¿para {name}?
for {name} only|solo para {name}
this opens at the door. the video gives it away. save it for afterwards.|este enlace abre la puerta. el video revela la sorpresa. déjalo para después.
someone else slipped in. check the room again.|entró alguien más. vuelve a mirar la sala.
send it|enviar
as a video|en video
cancel · {n}%|parar · {n}%
record now|grabar
send or save|compartir
no video this time. try the link.|no salió el video. prueba con el enlace.
nothing saved? open this page in your browser.|¿no se guardó? abre la página en tu navegador.
lightswitch.mp4|luz.mp4
lightswitch.webm|luz.webm
part of this link is missing. here’s one anyway.|falta parte del enlace. aquí tienes un ejemplo.
copy link|copiar
the link. use copy, or press and hold|el enlace. toca copiar o mantén pulsado
use copy or press and hold|toca copiar o mantén pulsado
show the link|ver el enlace
copy the link|copiar enlace
link copied |enlace copiado 
mo|mo
for you, mo|para ti, mo
jo|jo
i saved you the corner piece!|¡te guardé la esquina del pastel!
kit|kit
you made it!|¡llegaste!
bea|bea
i counted the curtains!|¡conté las cortinas!
sol|sol
all this is for you!|¡todo esto es para ti!
lou|lu
i was awake the whole time!|¡no me dormí ni un segundo!
pip|pep
that board creaks.|esa tabla cruje.
{name}, you’re in. pass this new link back to the chat.|{name}, ya estás aquí. pasa este nuevo enlace al chat.
this link carries the names above. older links won’t update. take turns adding your names.|este enlace lleva los nombres de arriba. los anteriores no se actualizan. agreguen sus nombres por turnos.
two people joined at once?|¿entraron a la vez?
each link has just one new name. leave one open. copy the other hiding link from the chat and paste it here. check both names, then pass on the new link.|cada enlace tiene un solo nombre nuevo. deja uno abierto. copia del chat el otro enlace para esconderse y pégalo aquí. revisa los dos nombres y pasa el nuevo enlace.
copy the whole hiding link from the chat. nothing changed.|copia del chat el enlace completo para esconderse. todo sigue igual.
send this link back to whoever started the room.|devuelve este enlace a quien preparó la sala.
check the names again. if you already sent the door link, send this one instead.|revisa los nombres. si ya mandaste el enlace de la puerta, manda este en su lugar.
use “send it” below. the address bar still gives it away.|usa «enviar» aquí abajo. la barra de direcciones aún revela la sorpresa.
no matching voice on this device. the words are here.|no hay voz disponible para este mensaje. aquí puedes leerlo.
over here!|¡por aquí!`.split('\n').map(s=>s.split('|')),dict=new Map(strings),
 L=(s,v={})=>(es&&dict.get(s)||s).replace(/\{(\w+)\}/g,(_,k)=>v[k]),
 animals=strings.slice(strings.findIndex(a=>a[0]==='a bear. most of one.'),strings.findIndex(a=>a[0]==='start one')).map(a=>a[+es]),
 where=i=>L(P.guests[i][1]),intro=L("it’s very dark in here.")+'\n'+L("where’s the switch?"),
 example=['000000000000',L('mo'),L('for you, mo'),0,[
  ['jo',0,'i saved you the corner piece!'],['kit',7,'you made it!'],['bea',1,'i counted the curtains!'],
  ['sol',4,'all this is for you!'],['pip',2,'over here!'],['lou',10,'i was awake the whole time!']
 ].map(([n,k,s],i)=>[String(i+1).padStart(12,'0'),k,L(n),L(s)])]

// Coordinates inside a substitute are local to that illustration.
let c
const ink='#251b30',cream='#fff0c8',yellow='#ffca63',coral='#e35443',teal='#237778',berry='#872e47',wood='#854438'
function canvas(w=P.w,h=P.h){let a=el('canvas');a.width=w;a.height=h;return a}
function at(x=0,y=0,z=1,r=0,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function pop(){c.restore()}
function fill(f,s,n=4){if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=n;c.stroke()}}
function box(f,x,y,w,h,r=0,s,n){
 c.beginPath()
 if(r&&c.roundRect)c.roundRect(x,y,w,h,min(r,w/2,h/2))
 else c.rect(x,y,w,h)
 fill(f,s,n)
}
function o(f,x,y,w,h=w,r=0,s,n){c.beginPath();c.ellipse(x,y,w,h,r,0,T);fill(f,s,n)}
function path(f,d,s,n=4){
 let p=new Path2D('M'+d)
 if(f){c.fillStyle=f;c.fill(p)}
 if(s){c.lineWidth=n;c.strokeStyle=s;c.stroke(p)}
}
function line(f,d,n){path(null,d,f,n)}
function gradient(y,h,...colors){
 let g=c.createLinearGradient(0,y,0,y+h)
 colors.forEach((f,i)=>g.addColorStop(i/(colors.length-1),f));return g
}
function glow(x,y,r,f){
 let g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');o(g,x,y,r)
}
function text(s,x,y,n,w,f=cream,serif=false){
 c.font=serif?'italic bold '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif'
 c.direction=G.way(s);c.textAlign='center';c.textBaseline='middle';c.fillStyle=f;c.fillText(s,x,y,w)
}
function star(x,y,r,f=cream){at(x,y,r);path(f,'0 -1Q.1 -.1 .82 0Q.1 .09 0 1Q-.09 .1 -.82 0Q-.1 -.1 0 -1');pop()}
function build(fn,w,h){
 let old=c,a=canvas(w,h);c=a.getContext('2d');c.lineJoin=c.lineCap='round';fn();c=old;return a
}
function furniture(lit,front){
 let {w:W,h:H,clock:[cx,cy,cw,ch],shelf:[sx,sy,sw,sh],wardrobe:[vx,vy,vw,vh]}=P
 if(!front){
  box(gradient(0,P.floor,'#923946','#e6904b','#b34f3a'),0,0,W,H)
  for(let i=0;i<W;i+=47){
   box('#ffda8228',i,0,19,P.floor)
   for(let j=30;j<P.floor;j+=76)star(i+10,j,9,'#fff2cd40')
  }
  box(gradient(P.floor,H-P.floor,'#924332','#e7974c'),0,P.floor,W,H-P.floor)
  for(let i=-10;i<=10;i++)line('#53263269','561 480L'+(561+i*230)+' 1405',4)
  for(let i of [1068,1130,1249,1370])box('#61354177',0,i,W,4)
  box('#613133',0,P.floor-32,W,44);box('#f6b663',0,P.floor-30,W,7)
  let [l,r,y,L,R,Y]=P.carpet
  at((l+r+L+R)/4,(y+Y)/2)
  o('#8b3043',0,0,(R-L)/2,(Y-y)/2,0,ink,6)
  for(let i of [12,34,41])o(null,0,0,(R-L)/2-i,(Y-y)/2-i*.65,0,i===34?teal:yellow,i===34?19:5)
  for(let j=0;j<28;j++)star(341*cos(j*T/28),107*sin(j*T/28),12)
  pop()
  let [x,b,w,h]=P.window
  at(x,b);box(gradient(0,h,'#12224a','#6b85b5','#fca760'),0,0,w,h,16,ink,8)
  o(cream,112,168,37);o('#304670',125,159,33);glow(112,168,108,'#e2f9ff60')
  for(let i=0;i<30;i++)star(20+i*57%144,54+i*83%554,3+i%5)
  for(let i=0;i<3;i++){
   at(i*59,h-208-i*53%74)
   path('#172a47','0 274V26L29 0L59 26V274')
   for(let j=0;j<6;j++)box(j%3?yellow:teal,11+j%2*22,52+floor(j/2)*38,13,24)
   pop()
  }
  for(let i=1;i<4;i++)box(wood,0,i*h/4,w,12)
  box(wood,0,h,w+13,13);pop()
  at(sx,sy)
  box('#542239',0,0,sw,sh,9,ink,6)
  for(let j=0;j<4;j++){
   for(let i=0;i<7;i++){
    at(17+i*30,111+j*120,1,i%3===0?.08:0)
    let h=75+(i*13+j*5)%33
    box([teal,berry,wood,'#c17438'][(i+j)%4],-12,-h,26,h,4,ink)
    box(yellow,-10,-h+13,22,7);pop()
   }
   box(wood,0,111+j*120,sw,12,3,ink)
  }
  box('#d58a50',-9,0,sw+18,18,5,ink);pop()
  at(cx+cw/2,cy-68)
  box(wood,-55,-72,110,ch+145,18,ink,6)
  o('#f6c879',0,0,74,74,0,ink,9);o(cream,0,0,62,62,0,wood,5)
  for(let j=0;j<12;j++)o(ink,51*sin(j*T/12),51*cos(j*T/12),4)
  line(ink,'-34 -21L0 0L24 -38',8);o(ink,0,0,7);pop()
  box('#693341',vx-69,vy-9,vw+84,vh+22,16,ink,8)
  box(ink,vx-29,vy,vw+23,vh,6);box(wood,vx-84,vy-20,vw+116,26,5,ink)
  let [hx,hy,hw,hh]=P.hearth
  box(wood,hx,hy,hw,hh,9,ink,8);box(ink,hx+14,hy+46,hw-28,hh-66,45)
  box('#da8c55',hx-13,hy,hw+26,22,4,ink)
  box('#4c2533',...P.door);box('#ffbf62',P.door[0],0,8,H)
  if(lit){
   for(let j=0;j<13;j++){
    at(20+j*92,-9,1,sin(j*7)*.31)
    line(j%2?teal:yellow,'0 0q-37 45 0 80t0 64t0 53t0 44',10);pop()
   }
   for(let j=0;j<68;j++){
    at(10+j*149%1100,23+j*j*37%838,1,j*17);box([teal,yellow,cream,coral][j%4],-5,-12,10,23,4);pop()
   }
  }
  return
 }
 let [edge,top,end]=P.curtain
 at(0,top,edge/88,0,(end-top)/930)
 path(berry,'-20 0H88Q106 248 53 526L97 930H-20Z',ink,7)
 line('#de6051','38 0Q73 251 23 524L45 930',11);line(yellow,'-3 534L61 527',18);pop()
 box('#aa5540',vx,vy,vw,vh,9,ink,6)
 box(null,vx+9,vy+17,vw-18,vh-34,8,yellow,4);o(yellow,vx+24,vy+vh*.5,9)
 box(wood,cx,cy,cw,ch,10,ink,7)
 box('#402539',cx+9,cy+17,cw-18,ch-47,30,'#dd8640',5)
 line(yellow,'225 573V836',5);o(yellow,225,835,24)
 let [x,y,w,h,b]=P.shade
 at(x+w/2,y);line(wood,'0 0V'+(b-y),13);o(wood,0,b-y,55,14,0,ink)
 at(0,0,w/110,0,h/90)
 path(gradient(0,90,'#f36832','#ffa845','#ffdb79'),'-38 0H38L55 84H-55Z',ink,6)
 o('#ffecab',0,84,55,9,0,wood);pop();pop()
 ;[x,y,w,h]=P.plant
 at(x+w/2,y+h,w/181,0,h/237)
 for(let i=-3;i<=3;i++){
  at(0,0,1,i*.176);line('#255048','0 0V-157',7)
  o(i%2?'#448460':'#206363',0,-129,25,101,0,ink,4);line('#acd371','0 -57V-182',4);pop()
 }
 path(coral,'-64 0H64L42 91H-42Z',ink,7);box('#ef9458',-79,-14,158,28,8,ink)
 box(wood,-94,91,188,15,5,ink);pop()
 ;[x,y,w,h]=P.sofa
 at(x,y,w/404,0,h/233)
 box('#12565d',0,0,404,233,52,ink,10)
 for(let i=0;i<2;i++){
  box('#318981',24+182*i,12,176,133,34,'#64b291',6)
  o('#105661',109+i*185,79,10);box('#479d8a',21+i*184,137,180,58,22,ink)
 }
 for(let i of [-20,350])box('#267776',i,83,78,145,33,ink,8)
 pop()
 ;[x,y,w,h]=P.desk
 at(x,y,w/141,0,h/186)
 path('#c34340','0 8H141L162 176Q132 194 97 174Q60 190 27 176Q-7 190 -17 171Z',ink,6)
 line('#ffa967','15 24L7 143M44 29L41 146M78 28L80 143M118 28L134 145',6)
 o('#f7c078',70,9,76,16,0,ink,6);pop()
 ;[x,y,w,h,b]=P.basket
 at(x,y,w/123,0,h/92)
 line(wood,'7 0Q57 '+(2*(b-y))+' 119 0',12)
 path(wood,'0 0H123L110 92H13Z',ink,7)
 for(let j=0;j<4;j++)box('#df9858',j*3,4+21*j,123-j*6,9,6,ink,3)
 pop()
}
function darken(){
 box('#061328d9',0,0,P.w,P.h)
 let [x,y,u,v]=P.street
 glow(x,y,366,'#7caff545')
 path('#91cafa36',x+' '+y+'L'+u+' '+v+'L1110 1340L621 1385Z')
 glow(103,329,94,'#d4e5ff77')
}

function creature(i){
 let f=['#b36439','#c8e1dd','#b66c43','#c99f89','#8c533b','#94482d','#ffe5aa','#f38832','#b86e41','#af6d46','#ca8f65','#ff9f8e'][i]
 function hat(x,y,a){
  at(x,y,1,a)
  path(i%2?teal:coral,'-48 0L0 -88L48 0Z',ink,6)
  line(cream,'-32 -21L25 -39M-15 -54L10 -61',9);o(yellow,0,-89,13,13,0,ink);pop()
 }
 function face(x,y,z,r){
  at(x,y,z,r)
  let pig=i===11
  if(i===5)for(let j=0;j<17;j++){
   at(0,0,1,j*T/17);path(f,'-30 -91L0 -147L30 -88Z',ink);pop()
  }
  for(let d of [-1,1]){
   at(0,0,d,0,1)
   if(i===4){
    line(ink,'58 -44Q156 -70 156 -151M108 -65L96 -122M137 -89L132 -147',23)
    line('#ecad61','58 -44Q156 -70 156 -151M108 -65L96 -122M137 -89L132 -147',14)
   }
   if(i===6)path('#ddb265','35 -71Q45 -147 96 -146Q71 -120 78 -62Z',ink,6)
   if([7,9,11].includes(i))path(f,'31 -66L103 -115L94 -4Z',ink,7)
   else if(i===3){o(f,63,-101,28,84,.28,ink,7);o('#f69989',64,-106,14,62,.28)}
   else if(i===8)o('#71332f',102,11,37,98,-.17,ink,6)
   else if([4,6].includes(i))o(f,103,-34,54,26,-.49,ink,6)
   else if(i!==1&&i!==5){o(f,79,-62,43,43,0,ink,6);o('#f4987b',79,-62,26)}
   pop()
  }
  o(i===5?'#eaae76':f,0,0,107,93,0,ink,7)
  if(i===7)for(let j=-1;j<=1;j++)path('#ba452e',j*28+' -84l10 33 12 -33')
  if(i===8)o('#703434',46,-7,43,49)
  if(i===6)path(cream,'-40 64L-18 108L0 95L11 117L39 64Z',ink)
  for(let d of [-1,1]){
   let x=d*44
   if(i===9)o(cream,x,-6,48,52,0,ink)
   if(i===P.sleep)line(ink,(x-17)+' -5q15 18 34 -2',8)
   else if(i===2)line(ink,(x-12)+' 0q10 -20 25 -2',9)
   else{o(cream,x,-7,i===9?31:21,i===9?35:27);o(ink,x-2,-4,i===9?24:14,i===9?27:19);o('#ffffff',x-7,-13,6)}
   o('#f17d6a',d*72,25,17,9)
   if([2,7,10].includes(i))line(ink,d*48+' 37l'+d*72+' -18m0 29l'+(-72*d)+' -3',4)
  }
  if(i===1)path(yellow,'-22 11L177 34L-22 44Z',ink,6)
  else if(i===9)path(yellow,'-19 22L0 53L19 22Z',ink)
  else if(pig){
   o('#ff826e',0,34,52,37,0,ink,6)
   for(let j of [-18,18])o(berry,j,34,8,13)
  }else{
   o(i===4?'#d68f61':cream,0,42,i===4?77:56,i===4?49:41)
   o(ink,0,51,i===2?24:15,i===2?22:14)
   o('#f28479',0,59,10,6)
   o(ink,0,20,20,13);o('#eee1d5',-5,17,5,3)
  }
  if(i===1)line('#294452','-22 -78Q-83 -116 -138 -81',12)
  if(i===3)hat(1,-82,.05)
  else hat(-9,-79,-.22)
  pop()
 }
 at(192,352)
 for(let d of [-1,1]){
  line(ink,d*32+' -6v-80',11);o(i===1?yellow:f,45*d,-11,32,14,0,ink,6)
  if(i!==1){
   at(0,0,d,0,1);line(ink,'35 -78Q120 -67 133 -138',43);line(f,'35 -78Q120 -67 133 -138',31);pop()
  }
 }
 o(f,0,-79,i===1?58:86,i===1?59:77,0,ink,7)
 o(cream,0,-58,51,45)
 if(i===2){face(-76,-151,.69,-.21);face(76,-138,.69,.24)}
 else face(i===1?-35:0,i===1?-178:i===3?-155:-165,i===3?.93:1,i%2?.05:-.05)
 if(i===P.pig)cake(0,0,215,0)
 if(i===6) {o(teal,47,-86,19,47,.91,ink,4);line(ink,'15 -106L80 -61',4)}
 pop()
}
const art={},flat={},stand=[],inked=[],shadows=[],ready=[],assetRoot=P.root
let paintPending=false,frozen=false,incoming={}
function request(key,file,w,h){
 let im=new Image()
 ready.push(new Promise(done=>{
  im.onload=()=>{
   if(im.naturalWidth===w&&im.naturalHeight===h){
    incoming[key]=im;paintPending=true
    if(!frozen&&!job&&!playing)redraw()
   }
   done()
  }
  im.onerror=()=>done()
  im.src=assetRoot+file
 }))
}
function prepare(){
 if(flat.dark&&(!paintPending||playing))return
 Object.assign(art,incoming);incoming={}
 paintPending=false
 for(let i=0;i<P.guests.length;i++){
  if(!stand[i])stand[i]=build(()=>creature(i),384,384)
  let image=art[i]||stand[i]
  if(inked[i]!==image){
   inked[i]=image
   shadows[i]=build(()=>{
    c.drawImage(image,0,0,P.tile,P.tile)
    c.globalCompositeOperation='source-in'
    box('#03060d',0,0,P.tile,P.tile)
    c.globalCompositeOperation='destination-in'
    o('#03060d',P.tile*.5,P.tile*.69,P.tile*.55,P.tile*.42)
   },P.tile,P.tile)
  }
 }
 let mask=art.front||build(()=>furniture(true,true))
 flat.lit=art.lit||build(()=>furniture(true,false))
 // A single lift before masking keeps the cut edges invisible, including in the still.
 let night=art.dark||build(()=>{furniture(false,false);furniture(false,true);darken()})
 flat.dark=build(()=>{
  c.drawImage(night,0,0)
  let lift=max(0,min(2,P.brightness))
  if(lift>1){c.globalCompositeOperation='screen';c.globalAlpha=lift-1;c.drawImage(night,0,0)}
  else if(lift<1){c.globalAlpha=1-lift;box('#000',0,0,P.w,P.h)}
 })
 function masked(bg,cut){
  return build(()=>{
   c.drawImage(cut,0,0)
   c.globalCompositeOperation='source-in';c.drawImage(bg,0,0)
  })
 }
 let fallback=art.front?null:mask
 if(art.front&&(!art.dark||!art.lit))fallback=build(()=>furniture(true,true))
 flat.front=art.lit?(art.front||masked(flat.lit,mask)):fallback
 flat.cut=masked(flat.dark,art.dark?mask:fallback)
}
function animal(i,x,y,w,r=0,src=inked[i]){
 at(x,y,w/P.tile,r)
 c.drawImage(src,-P.tile/2,-P.feet,P.tile,P.tile)
 pop()
}
function cake(x,y,w,t){
 at(x,y,w/320)
 o('#39183163',0,13,165,27);o(teal,0,0,157,24,0,ink,6)
 box(berry,-121,-94,242,97,22,ink,7);box('#ffc36d',-120,-55,240,18)
 box(cream,-125,-119,250,52,25,ink,6)
 for(let j=-4;j<=4;j++){
  o(cream,j*26,-79,17,17+j%2*9);o(coral,j*25,-113,10)
 }
 for(let i of [-1,0,1]){
  at(i*70,0)
  box('#3c8990',-10,-174,20,60,4,ink)
  for(let j=0;j<3;j++)line(cream,'-9 '+(-129-j*16)+'l18 -9',5)
  glow(0,-196,94,'#ffba4dcc')
  o(yellow,0,-199,12,23,.12*sin(t*5));o('#fffcdc',0,-194,6,12);pop()
 }
 pop()
}
function grouped(r){return P.guests.map((_,i)=>r[4].filter(a=>a[1]===i))}
function plate(on){
 let [x,y,w,h]=P.switch
 if(on?art.lit:art.dark){
  if(!on){glow(x,y,w*1.45,'#ffe3a245');o(yellow,x,y-h*.13,3)}
  return
 }
 at(x,y,w/60,0,h/98)
 box('#07112688',-30,-45,69,101,10)
 box(on?cream:'#8491a0',-30,-49,60,98,10,ink,4)
 for(let i of [-38,38])o(ink,0,i,2.7)
 box('#162035',-16,-27,32,54,6)
 box(on?'#fff0d4':'#bec8c1',-12,on?-24:-13,24,39,5)
 if(!on){glow(0,-16,35,'#ffe08a9c');o(yellow,0,-16,4)}
 pop()
}
function doorway(point){
 c.drawImage(flat.dark,0,0)
 if(point)glow(...point,P.shine,'#ffe5a02b')
 plate(false)
}
function hiding(r,t,point){
 c.drawImage(flat.dark,0,0)
 let groups=grouped(r)
 for(let [i,[,,x,y,w,hx,hy]] of P.guests.entries()){
  at()
  let b=sin(1.7*t+i*2),n=groups[i].length>1?2:1
  c.globalAlpha=groups[i].length?.56:.28
  for(let j=0;j<n;j++)animal(i,hx+(j-(n-1)/2)*w*.38,hy+4*b,n===1?w:w*.75,0,shadows[i])
  pop()
 }
 c.drawImage(flat.cut,0,0)
 let [x,y,w]=P.tail
 at(x,y,w/106,.03*sin(t*1.2))
 line('#151c30','0 -16Q-85 -28 -56 45Q-42 92 -107 75',19)
 line('#4c5468','-98 78l-11 -3',13);pop()
 ;[x,y,w]=P.ears;at(x,y,w/82)
 for(let i of [-1,1]){at(0,0,i,0,1);path('#131929','48 13L85 -24L80 16Z');pop()}
 pop()
 ;[x,y,w]=P.toes;at(x,y,w/94)
 for(let i of [-23,23])line('#a67958',i+' 0v30l19 10m-19 -10l-8 10',7)
 pop()
 ;[x,y,w]=P.rug
 if(art.dark){
  let b=w*.4+4*sin(t*1.73)
  at();c.beginPath();c.ellipse(x,y,w,b,0,0,T);c.clip();c.drawImage(flat.dark,x-w/1.22,y-b/1.5,2*w/1.22,2*b/1.5,x-w,y-b*1.12,2*w,2*b)
  let q=c.createRadialGradient(x-w*.22,y-b*.55,0,x,y,w)
  q.addColorStop(0,'#8fb4ff30');q.addColorStop(.5,'#8fb4ff0a');q.addColorStop(1,'#00000090');box(q,x-w,y-b,2*w,2*b);pop()
 }else o('#302439',x,y,w,w*.47+3*sin(t*1.73))
 if(point){
  at();c.beginPath();c.arc(...point,P.shine,0,T);c.clip()
  let a=c.createRadialGradient(...point,0,...point,P.shine)
  a.addColorStop(0,'#ffe5a02b');a.addColorStop(1,'#ffe5a000')
  box(a,0,0,P.w,P.h);pop()
 }
 P.guests.forEach(([,,,,,,,x,y],i)=>{
  if(i===P.sleep||(!groups[i].length&&i!==P.owl&&i!==P.cat))return
  let d=point?Math.hypot(x-point[0],y-point[1]):Infinity
  if(d<115||((t+i*1.6)%7)<.17)return
  at(x,y);c.globalAlpha=i===P.owl||i===P.cat?.68:.42
  for(let a of [-15,15]){o('#ffedae',a,0,8,10);o(ink,a+(point?3:0),2,4,6)}
  pop()
 })
 plate(false)
}

function label(s,x,y,w,h,bright=false){
 at(x,y)
 box(bright?yellow:'#24130de6',-w/2,-h/2,w,h,h*.5,bright?null:'#ffe2ad66',2)
 text(s,0,0,h*.67,w-18,bright?ink:cream);pop()
}
function guestPos(i,t){
 let [,,x,y,w]=P.guests[i]
 if(i===P.cat){
  let a=E((t-1.15)/.8),b=E((t-2.7)/.95),d=a-b
  x+=(P.fall[0]-x)*d;y+=(P.fall[1]-y)*d-abs(sin(d*PI))*66
  return [x,y,w,-.69*d,d]
 }
 return [x,y,w,0,0]
}
// Shape the entire line before bending it, so joined writing stays joined.
let clothText,cloth
function banner(s,rise){
 let [left,top,right,bottom,sag]=P.banner,w=right-left,h=bottom-top
 at((left+right)/2,(top+bottom)/2-(art.lit?0:bottom+28)*(1-rise))
 if(!art.lit){
  for(let d of [-1,1]){at(0,0,d,0,1);path(berry,'340 -32L519 -63L483 20L527 99L341 70Z',ink,5);pop()}
  box(cream,-w/2-9,-h/2-8,w+18,h+16,12,ink,6);box(null,-w/2,-h/2,w,h,7,coral,4)
 }
 if(clothText!==s){
  clothText=s
  let strip=build(()=>text(s,w/2,h/2,(h-abs(sag))*.78,w*.97,berry,true),w,h)
  cloth=build(()=>{
   for(let i=0;i<w;i++){
    let dy=round(sag*(1-(2*i/w-1)**2))
    c.drawImage(strip,i,0,1,h,i,abs(sag)+dy,1,h)
   }
  },w,h+2*abs(sag))
 }
 at(0,0,1,0,rise);c.drawImage(cloth,-w/2,-h/2-abs(sag)-sag/2);pop();pop()
}
function clockDoor(open){
 if(art.lit)return c.drawImage(flat.front,0,0)
 let [x,y,w,h]=P.clock
 // Uncover only the clock, leaving every other bit of the foreground in place.
 at();c.beginPath();c.rect(0,0,P.w,P.h);c.rect(x,y,w,h);c.clip('evenodd')
 c.drawImage(flat.front,0,0);pop()
 at(x,y);c.transform(cos(open*2.45),.22*sin(open*2.45),0,1,0,0)
 c.drawImage(flat.front,x,y,w,h,0,0,w,h);pop()
}
function litRoom(r,t,late,still,focus){
 let quiet=r[3],rise=still?1:E(t/(quiet?2.8:.69)),bag=grouped(r),labels=[]
 c.drawImage(flat.lit,0,0)
 banner(r[2],rise)
 let [cx,cy,cw,ch]=P.clock
 if(!art.lit){at(cx,cy);box('#312235',0,0,cw,ch,8,wood,6)
 box(yellow,cw*.5,0,5,ch*.8);o(yellow,cw*.5,ch*.8,cw*.26);pop()}
 function popUp(i,pass){
  let [x,y,w,ang,fall]=guestPos(i,quiet||still?9:t)
  let [,,,,,hx,hy,,,front]=P.guests[i],sleeping=i===P.sleep&&late<0
  if(!!(front||fall)!==pass)return
  let b=rise,[tx,ty]=P.tags[i],g=bag[i]
  if(i===P.sleep){
   if(sleeping){
    animal(i,hx,hy,w*.91)
    for(let j=0;j<2;j++){
     let u=(still?.2:t*.35+j*.5)%1
     text(L('z'),hx+32+47*u,hy-w*.72-85*u,40+22*u,64,cream,true)
    }
    return
   }
   b=still?1:E(late/(quiet?1.1:.48))
  }
  if(i===P.pig){
   if(late<2.1){
    if(rise>.69&&g.length)g.slice(0,3).forEach((q,j)=>labels.push([q,P.hall[0],P.hall[1]+j*P.tagStep,g.length]))
    return
   }
   b=still?1:E((late-2.1)/(quiet?2:1.25))
   tx=P.hall[0]+(tx-P.hall[0])*b;ty=P.hall[1]+(ty-P.hall[1])*b
  }
  x=hx+(x-hx)*b;y=hy+(y-hy)*b
  if(i===P.heron)ang=.26*b
  if(i===P.hare)ang=.19*b
  if(!quiet&&!still){
   if(i===P.dog){x+=sin(PI*b)*37;ang=.34*sin(PI*b)}
   else if(i===P.pig)y-=sin(PI*b*4)*6
   else if(i!==P.cat&&i!==P.heron)y-=sin(PI*b)*min(w*.26,66)
   if(i===P.moose)ang+=.18*sin(PI*b)
  }
  if(quiet&&i===P.moose&&!still)ang+=.11*sin(E((t-2.1)/1.2)*T)
  let n=i===P.pig?1:max(1,min(3,g.length)),width=n===1?w:w*(n===2?.75:.56)
  let visible=g.slice(0,3),current=g.find(q=>q[0]===focus)
  if(current&&!visible.includes(current))visible[2]=current
  for(let j=0;j<n;j++){
   let X=x+(j-(n-1)/2)*width*.68
   if(focus&&current&&(i===P.pig||visible[j]===current))glow(X,y-width*.5,191,'#fff9baec')
   at();c.globalAlpha=i===P.sleep||i===P.pig?1:.12+.88*b
   if(i===P.heron){
    if(!art.lit){c.beginPath();c.rect(P.curtain[0]-17,0,P.w,P.h);c.clip()}
   }
   animal(i,X,y,width,ang+(j-(n-1)/2)*.12)
   pop()
  }
  if((b>.69||i===P.pig)&&!fall&&g.length){
   visible.forEach((q,j)=>labels.push([q,tx,ty+j*P.tagStep,g.length]))
  }
 }
 for(let i=0;i<bag.length;i++)popUp(i,false)
 clockDoor(rise)
 for(let i of P.order){
  popUp(i,true)
  if(i===1&&art.lit)c.drawImage(flat.front,0,40,124,1010,0,40,124,1010)
  if(i===3&&art.lit){let [x,y,w,h]=P.desk;c.drawImage(flat.front,x-40,y-4,w+80,h+8,x-40,y-4,w+80,h+8)}
 }
 let [x,y,bw,bh,top]=P.basket,h=y+bh-top
 c.drawImage(flat.front,x,top,bw,h,x,top,bw,h)
 plate(true)
 if(!quiet&&!still&&t<3.25){
  let u=t/3.25
  at();c.globalAlpha=1-E((u-.69)/.31)
  for(let j=0;j<55;j++){
   at((j*79+22)%P.w+55*sin(t+j*11),-j*87%400+u*1660,1,j+5*t)
   box([teal,cream,yellow,coral][j%4],-7,-14,14,30,3);pop()
  }
  pop()
 }

 for(let [[id,,name],x,y,n] of labels)label(name,x,y,P.tag[0],n>1?49:P.tag[1],focus===id)
}
let blend
function scene(r,t=-1,late=-1,still=false,point=null,focus=''){
 let a=t<0?0:E((t-.12)/(r[3]?3.35:.84))
 if(a<1)doorway(point)
 if(!a)return
 if(a===1)return litRoom(r,t,late,still,focus)
 if(!blend)blend=canvas()
 let save=c;c=blend.getContext('2d');c.lineJoin=c.lineCap='round'
 litRoom(r,t,late,still,focus);c=save
 at();c.globalAlpha=a;c.drawImage(blend,0,0);pop()
}
function card(s,sub=''){
 let [x,y,w,h]=P.card
 at(x,y);box('#1c0f0aeb',-w/2,-h/2,w,h,40,'#ffe2ad55',3)
 if(sub){
  text(sub,0,-54,38,w-70,yellow)
  let rows=G.fold(s,28,2)
  rows.forEach((q,i)=>text(q,0,22+(i-(rows.length-1)/2)*48,rows.length>1?44:54,w-70,cream,true))
 }else text(s,0,0,82,w-68,yellow,true)
 pop()
}
function paint(ctx,w,h,fn){
 c=ctx;let a=ctx.canvas,z=min(a.width/w,a.height/h)
 at();c.lineJoin=c.lineCap='round';box('#0a1324',0,0,a.width,a.height)
 at((a.width-z*w)/2,(a.height-z*h)/2,z)
 box(ink,0,0,w,h);c.clip();fn();pop();pop()
}
function picture(){
 let [w,h,x,y,z,tx,ty,tw]=P.poster,[sx,sy]=P.switch
 at(x-z*sx,y-z*sy,z);doorway();pop()
 let a=c.createLinearGradient(0,0,w*.67,0)
 a.addColorStop(0,'#081126');a.addColorStop(.52,'#081126f8');a.addColorStop(1,'#08112600')
 box(a,0,0,w,h)
 glow(x,y,P.shine,'#ffdb8639');star(x+65,y-79,16)
 let title=L("where’s the switch?").split(' '),i=es?3:2
 text(title.slice(0,i).join(' '),tx,ty-64,113,tw,cream,true)
 text(title.slice(i).join(' '),tx,ty+61,132,tw,yellow,true)
}
function film(ctx,t,r){
 if(!frozen)prepare()
 if(ctx.canvas.width>ctx.canvas.height)return paint(ctx,P.poster[0],P.poster[1],picture)
 paint(ctx,P.w,P.h,()=>{
  let q=r[3],s=t-2.6,d=t-10,late=r[4].filter(a=>a[1]===P.sleep),early=r[4].filter(a=>a[1]!==P.sleep)
  scene(r,s,d,false,s<0?[P.switch[0]-P.w*.4*(1-E(t/2.5)),P.switch[1]+P.h*.24*(1-E(t/2.5))]:null)
  if(s<0){
   let [x,y,w,h]=P.whisper
   label(t<1.3?L("it’s very dark in here."):L("where’s the switch?"),x,y,w,h)
  }else if(s<(q?2.55:.74))return
  else if(s<(q?3.7:2))card(q?L('surprise.'):L('SURPRISE!'))
  else if(d<0){
   if(q&&s<4.7)card(L('shh, moose. very quietly.'))
   else if(early.length){
    let start=q?4.7:2,u=K((s-start)/(7.4-start)),a=early[min(early.length-1,floor(early.length*u))]
    card(a[3],a[2])
   }
  }else if(d<2.35){
   if(late.length){let a=late[min(late.length-1,floor(d*late.length/2.35))];card(a[3],a[2])}
   else card(q?L('surprise.'):L('SURPRISE!'),animals[P.sleep])
  }else if(r[4].some(a=>grouped(r)[a[1]].length>3)){
   let rows=r[4]
   at();box('#16192de8',...P.more,45)
   rows.forEach((a,i)=>text(a[2],P.w*(.27+i%2*.46),P.h*.49+floor(i/2)*117,65,P.w*.41,cream))
   pop()
  }
 })
}

// Air through a small room, a sprung switch, a descending reed, and a chorus of vowels.
// No recordings. The late voice has the whole room to itself.
function score(r,part,ctx){
 const rate=48000,quiet=!!r[3],duration=({air:7,shh:1.35,late:2.45,up:4.3,film:P.movie[3],hello:.8})[part]
 let n=round(rate*duration),b=ctx?ctx.createBuffer(1,n,rate):new AudioBuffer({length:n,numberOfChannels:1,sampleRate:rate})
 let a=b.getChannelData(0),seed=317
 function add(at,d,vol,fn){
  let first=round(at*rate),end=min(n,first+round(d*rate)),l=0
  for(let i=first;i<end;i++){
   let t=(i-first)/rate,u=t/d
   seed=(Math.imul(seed,1664525)+1013904223)>>>0
   let z=seed/2147483648-1;l+=.115*(z-l)
   a[i]+=vol*min(1,t*200,(d-t)*70)*fn(t,u,z,l)
  }
 }
 function voice(x,d,f,v,soft){
  let p=0
  add(x,d,v,(t,u,z,l)=>{
   let A=E((u-.13)*6),B=E((u-.57)*5)
   p+=T*f/rate*(.86+.28*sin(PI*u)+.07*sin(t*31)+.14*B)
   let vowel=(sin(p)+.55*sin(p*2)+.48*sin(p*3)+.28*sin(p*4)+.2*sin(p*6))*.44
   return sin(PI*u)*(.5+.5*abs(sin(u*6.3)))*((soft?.84:.23)*(z-l)*(1-A+B*.24)+A*(soft?l*1.9+vowel*.25:vowel+l*.26))
  })
 }
 function air(){
  add(0,duration,.047,(t,u,z,l)=>l*(.4+.6*sin(t*2)**2))
  add(.86,.8,.054,(t,u,z,l)=>sin(PI*u)**2*(sin(t*(850+t*212))+.56*sin(t*2023)+l))
 }
 function up(x){
  for(let i=0;i<2;i++)add(x+i*.065,.107,.13,(t,u,z,l)=>exp(-42*t)*(z*.43+sin(2540*t)+.33*sin(t*6040)))
  for(let i=0;i<12;i++)voice(x+(quiet?1.55:.48)+(i*53%119)/500,1.13+.06*(i%5),143+(i*47)%179,quiet?.038:.106,quiet)
  if(!quiet){
   let p=0
   add(x+1.43,1.32,.098,(t,u)=>{
    p+=T/rate*(570-367*E(u)+13*sin(t*35))
    return sin(PI*u)**.8*(sin(p)+.49*sin(2*p)+.2*sin(4*p))
   })
  }else voice(x+2.65,1,189,.095,true)
 }
 if(part==='air'||part==='film')air()
 if(part==='up'||part==='film')up(part==='up'?0:2.6)
 if(part==='late'||part==='film')voice((part==='late'?0:10)+.24,1.5,278,quiet?.118:.36,quiet)
 if(part==='shh')for(let i=0;i<12;i++)voice(i*.017,.84,134+i*15,.04,true)
 if(part==='hello')voice(0,.71,228,quiet?.1:.19,quiet)
 for(let i=n-1;i>=0;i--){
  let e=a[i]+.159*(a[i-1633]||0)+.081*(a[i-3527]||0)
  a[i]=.78*Math.tanh(e)
 }
 return b
}
let ac,src,timer,aside,sound=false,retry=false,speaking=false,voiceToken=0
function soundLabel(){
 S.textContent=L(retry?'retry sound':sound?'sound on':'sound off')
 S.setAttribute('aria-pressed',String(sound&&!retry))
 if($('#again'))show('#again',sound&&!retry)
}
function stopVoice(){
 voiceToken++
 if(speaking)try{speechSynthesis.cancel()}catch{}
 speaking=false
}
function hush(){
 stopVoice();clearTimeout(timer);clearTimeout(aside)
 if(src)try{src.stop()}catch{}
 src=null;G.close(ac);ac=null;G.loud(false)
}
function play(part,offset=0){
 hush()
 if(!sound||away||job)return
 let a,start=time(),active=false
 function fail(){
  if(ac!==a&&a)return
  hush();retry=true;sound=false;soundLabel()
 }
 try{
  G.loud(true);a=ac=new(window.AudioContext||window.webkitAudioContext)()
  let tap=a.createBufferSource()
  tap.buffer=a.createBuffer(1,1,a.sampleRate);tap.connect(a.destination);tap.start()
  let up=a.resume(),s=src=a.createBufferSource()
  s.buffer=score(room,part,a);s.loop=part==='air';s.connect(a.destination)
  start=time()
  function check(){
   if(a!==ac)return
   if(a.state!=='running'){
    if(active||a.state==='interrupted'||a.state==='closed')fail()
    return
   }
   if(active)return
   active=true;clearTimeout(timer)
   let clock=a.currentTime
   timer=setTimeout(()=>{if(a===ac&&a.currentTime<=clock)fail()},900)
   let t=offset+time()-start
   if(!s.loop&&t>=s.buffer.duration)return hush()
   s.onended=()=>{if(a===ac&&!speaking)hush()}
   try{s.start(0,t%s.buffer.duration)}catch{fail()}
  }
  a.onstatechange=check
  timer=setTimeout(()=>{if(!active)fail()},1100)
  up.then(check,fail);check()
 }catch{fail()}
}
// Only use a voice that the device reports as local. Everything spoken is also on screen.
function speak(s,soft=false){
 if(!sound||away||job)return
 stopVoice()
 try{
  let lang=/\p{Script=Arabic}/u.test(s)?'ar':/\p{Script=Hangul}/u.test(s)?'ko':es?'es':'en'
  let voices=speechSynthesis.getVoices().filter(v=>v.localService&&v.lang.toLowerCase().split('-')[0]===lang)
  let v=voices.find(v=>v.lang.toLowerCase()===(es?'es-mx':'en-us'))||voices[0]
  if(!v)return false
  let u=new SpeechSynthesisUtterance(s),key=voiceToken
  u.voice=v;u.lang=v.lang;u.volume=soft?.28:.73;u.rate=soft?.89:1
  let began=false
  u.onstart=()=>{began=true}
  u.onend=()=>{if(voiceToken===key)speaking=false}
  u.onerror=()=>{
   if(voiceToken!==key)return
   stopVoice()
   if(mode==='read')tell(L('no matching voice on this device. the words are here.'))
  }
  speaking=true;speechSynthesis.speak(u)
  setTimeout(()=>{if(!began&&speaking&&voiceToken===key)u.onerror()},2400)
  return true
 }catch{speaking=false;return false}
}
S.onclick=()=>{
 if(away||job)return
 sound=!sound;retry=false;soundLabel()
 if(!sound)return hush()
 if(mode==='dark')return play('air')
 if(mode==='hide'){
  play('air')
  let first=L('who’s got the cake?'),next=L('i thought you had the cake.')
  tell(first);speak(first,true)
  aside=setTimeout(()=>{
   if(!away&&sound&&['dark','hide'].includes(mode)){
    tell(next);speak(next,true);whisperIndex=2
   }
  },2250)
 }
 else if(mode==='up'||mode==='late')play(mode,elapsed())
 else if(mode==='read'&&selected)readOne(selected)
 else play('hello')
}

// A room is [random key, name, banner, quiet, people]. A person is [random key, place, name, words].
// The envelope is [version, 0 at the door or 1 for hiding, room]. Neither URL contains a list of absences.
const clean=s=>s.normalize('NFC').trim().replace(/\s+/gu,' '),
 id=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),x=>x.toString(16).padStart(2,'0')).join(''),
 key=s=>typeof s==='string'&&/^[0-9a-f]{12}$/.test(s),
 valid=(s,n)=>typeof s==='string'&&s.length<=512&&s===clean(s)&&G.letters(s).length<=n&&
 /[^\p{M}\p{C}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&
 !/[\p{Cc}\u061c\u200e\u200f\u2028-\u202e\u2066-\u206f\ud800-\udfff\ufeff]/u.test(s),
 packet=(r,h)=>[1,h,r],fits=r=>G.write(packet(r,1)).length<=4032,
 route=location.origin+'/es/lightswitch/you/#',
 link=(r,h)=>route+G.write(packet(r,h)),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
function check(x){
 if(!Array.isArray(x)||x.length!==3||x[0]!==1||![0,1].includes(x[1]))throw 0
 let r=x[2]
 if(!Array.isArray(r)||r.length!==5||!key(r[0])||!valid(r[1],12)||!valid(r[2],24)||![0,1].includes(r[3]))throw 0
 let a=r[4]
 if(!Array.isArray(a)||!a.length||a.length>12||!a.every(p=>Array.isArray(p)&&p.length===4&&key(p[0])&&
 Number.isInteger(p[1])&&P.guests[p[1]]&&valid(p[2],12)&&valid(p[3],48)))throw 0
 if(new Set(a.map(p=>p[0])).size!==a.length||!fits(r))throw 0
 return x
}
function pasted(s){
 if(s.length>4600)throw 0
 let u=new URL(s.trim())
 if(u.origin!==location.origin||!/^\/(?:es\/)?lightswitch\/you\/?$/.test(u.pathname)||u.hash.length>4097)throw 0
 let h=u.hash.slice(1)
 for(let i=0;i<2&&h.includes('%');i++)h=decodeURIComponent(h)
 let m=h.match(/^v2_([\w-]+)_end(?:[?&](?:utm_\w+|fbclid|gclid|igsh|igshid|twclid)=[\w.%+&=-]*)?[\s.,!?:;)\]}'"’”。，、…»›」』】）〉》،؛؟]*$/u)
 if(!m)throw 0
 let b=atob(m[1].replace(/-/g,'+').replace(/_/g,'/'))
 let x=check(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(b,c=>c.charCodeAt(0)))))
 if(G.write(x)!=='v2_'+m[1]+'_end')throw 0
 return x
}
function together(r,x){
 if(!x[1])throw 'that’s the link for the door. use the one for hiding.'
 let s=x[2]
 if(!same(r.slice(0,4),s.slice(0,4)))throw 'that’s a different room. nothing changed.'
 let a=new Map(r[4].map(p=>[p[0],p]))
 for(let p of s[4]){
  if(a.has(p[0])&&!same(a.get(p[0]),p))throw 'two versions of one message. nothing changed.'
  a.set(p[0],p)
 }
 if(a.size>12)throw 'there’s room for twelve. neither link has changed.'
 if(a.size===r[4].length)return r
 let people=[...a.values()].sort(([u],[v])=>u<v?-1:u>v?1:0)
 let out=[...r.slice(0,4),people]
 if(!fits(out))throw 'a little shorter for the link, please.'
 return out
}
let room=example,mode='',sample=true,away=false,job=null,file=null,prepared=null,here,channel,
 playing=false,raf,offset=0,base=0,focusPoint=null,selected='',cue=-1,delay=0,pointer=null,
 whisperIndex=0,privateLink=false,tipTimer
const elapsed=()=>offset+(playing?time()-base:0),
 set=(s,t)=>$(s).textContent=t,show=(s,b)=>$(s).hidden=!b,
 tell=s=>set('#line',s),broken=()=>L("part of this link is missing. here’s one anyway."),
 title=(s,t='')=>{set('h1',s);set('#words',t)},
 named=s=>L(s,{name:iso(room[1])})
let info=$('#status'),boxLink=$('#link')
function resetShare(){
 file=prepared=null
 let a=info.cloneNode(false),b=boxLink.cloneNode(false)
 b.value='';b.hidden=true;b.setAttribute('aria-label',L('copy link'))
 info.replaceWith(a);boxLink.replaceWith(b);info=a;boxLink=b
 if(es)new MutationObserver(()=>{
  if(info!==a)return
  for(let e of [a,...a.querySelectorAll('button')])for(let t of e.childNodes)
   if(t.nodeType===3&&dict.has(t.data)&&L(t.data)!==t.data)t.data=L(t.data)
  if(!b.hidden)b.setAttribute('aria-label',L('the link. use copy, or press and hold'))
 }).observe(a,{childList:true,subtree:true})
 set('#progress','');F.textContent=L('as a video')
}
function joinNow(x){
 let next
 try{next=together(room,check(x))}
 catch(e){tell(typeof e==='string'?L(e):broken());return false}
 if(next===room)return false
 room=next
 if(mode==='final'){
  job?.abort();finalPage()
  tell(L('check the names again. if you already sent the door link, send this one instead.'))
  return true
 }
 else if(mode==='hide'){
  let draft=$('#work details[open] textarea'),editing=document.activeElement===draft
  hidePage(false);tell(L('together now. pass on this link.'))
  if(draft){
   let field=$('#work details textarea')
   field.closest('details').open=true;field.value=draft.value
   if(editing)field.focus({preventScroll:true})
  }
 }
 else if(mode==='pick'){tell(L('someone else slipped in. check the room again.'));updatePlaces()}
 remember()
 return true
}
function broadcast(){
 try{channel?.postMessage(packet(room,1))}catch{}
}
function remember(push=false){
 if(sample||!room[4].length)return
 let hash='#'+G.write(packet(room,1))
 try{
  if(location.hash!==hash)history[push?'pushState':'replaceState'](null,'',link(room,1))
  here=location.href
 }catch{}
}
function connect(){
 channel?.close()
 if(sample||!privateLink)return
 try{
  let ch=channel=new BroadcastChannel('lightswitch.'+room[0])
  ch.onmessage=e=>{
   if(channel!==ch||!privateLink)return
   if(e.data===null){broadcast();return}
   if(joinNow(e.data))broadcast()
  }
  ch.postMessage(null);broadcast()
 }catch{}
}

function put(p,k,s='',cl=''){
 let e=el(k);if(s)e.textContent=s;if(cl)e.className=cl;p.append(e);return e
}
function para(p,s,cl='hint'){return put(p,'p',s,cl)}
function btn(p,s,fn,cl=''){
 let b=put(p,'button',s,cl);b.type='button'
 b.onclick=()=>{if(!job&&!away)fn(b)}
 return b
}
function action(p,s,fn,cl='gold'){return btn(put(p,'div','','row'),L(s),fn,cl)}
function field(p,s,multi=false){
 let l=put(p,'label',L(s)),b=put(l,multi?'textarea':'input')
 b.autocomplete='off';b.dir='auto'
 if(multi)b.rows=2
 let msg=para(p,'','error');msg.id='e'+p.querySelectorAll('.error').length
 msg.setAttribute('role','alert')
 b.oninput=()=>{b.removeAttribute('aria-invalid');b.removeAttribute('aria-describedby');msg.textContent=''}
 b.warn=s=>{
  msg.textContent=s;b.setAttribute('aria-invalid','true');b.setAttribute('aria-describedby',msg.id)
  b.focus();aboveKeyboard()
 }
 return b
}
function value(b,n){
 let s=clean(b.value)
 if(valid(s,n))return s
 b.warn(n===12?L('first, a name. up to 12 letters.'):L('unas palabras. hasta {n} letras.',{n}))
}
function aboveKeyboard(){
 requestAnimationFrame(()=>{
  let v=window.visualViewport,e=document.activeElement
  if(!v||v.scale>1.05||!e?.matches('textarea,input'))return
  let r=e.getBoundingClientRect(),msg=e.getAttribute('aria-describedby'),top=r.top-v.offsetTop-8
  let bottom=(msg?document.getElementById(msg).getBoundingClientRect().bottom:r.bottom)-v.offsetTop-v.height+8
  if(top<0||bottom>0)window.scrollBy(0,top<0?top:min(top,bottom))
 })
}
document.addEventListener('focusin',aboveKeyboard)
window.visualViewport?.addEventListener('resize',aboveKeyboard)
function bigger(s){
 G.bigger(s);$('#bigger').setAttribute('aria-label',L('in large letters'));set('#bigger button',L('close'))
 let t=$('#bigger p');t.scrollTop=0;t.tabIndex=0;t.focus({preventScroll:true})
}
let breathTimer
function breathe(){
 clearTimeout(breathTimer)
 if(!calm.matches&&!job&&!away&&mode==='hide'){
  breathTimer=setTimeout(()=>{redraw();breathe()},185)
 }
}
function stop(){
 clearTimeout(breathTimer)
 playing=false;cancelAnimationFrame(raf);clearTimeout(tipTimer);fingerOff();hush()
}
function page(next,scroll=true){
 stop();moviePlan=null;updatePlaces=()=>{};delay=0;mode=next;document.body.dataset.page=next
 offset=cue=0;selected='';tell('');title('');resetShare()
 let form=['make','pick'].includes(next)
 $('main').className=form?'form':''
 show('#wall',!form);show('#sound',!form&&next!=='final');show('#out',false)
 show('#switch',next==='dark'||next==='hide');show('#wake',next==='sleep')
 $('#spots').replaceChildren();W.replaceChildren();M.replaceChildren()
 if(scroll){
  window.scrollTo(0,0)
  queueMicrotask(()=>{if(mode===next)$('h1').focus({preventScroll:true})})
 }
}
function make(d={}){
 page('make');set('#bad','');title(L('a room for someone'))
 let to=field(W,'who’s coming in? · 12 letters'),banner=field(W,'what’s on the banner? · 24 letters')
 to.value=d.to||'';banner.value=d.banner||''
 let q=put(W,'fieldset'),who=put(q,'legend'),row=put(q,'div','','row'),choice=d.quiet,
 error=para(q,'','error'),hint=para(q,'')
 error.setAttribute('role','alert')
 function ask(){
  let n=clean(to.value)
  who.textContent=valid(n,12)?L('¿a {name} le gustan las sorpresas?',{name:iso(n)}):L('do they like surprises?')
 }
 to.addEventListener('input',ask);ask()
 let options=['yes, all at once','not really'].map((s,i)=>btn(row,L(s),()=>{choice=i;mark()}))
 function mark(){
  options.forEach((b,i)=>b.setAttribute('aria-pressed',String(choice===i)))
  hint.textContent=choice==null?'':L(choice?'we’ll turn up the lamp slowly and say it very, very quietly.':'paper hats. one big chorus.')
  error.textContent=''
 }
 mark()
 action(W,'pick a hiding place',()=>{
  let n=value(to,12);if(!n)return
  let b=value(banner,24);if(!b)return
  if(choice==null){error.textContent=L('choose how the light comes on.');options[0].focus();return}
  room=[id(),n,b,choice,[]];pick({to:n,banner:b,quiet:choice})
 })
 action(M,'go back',load,'plain')
}
function thumb(p,i){
 let a=put(p,'canvas');a.width=a.height=184;a.setAttribute('aria-hidden','true');a.dataset.i=i
 drawThumb(a,i)
}
function drawThumb(a,i){
 let old=c;c=a.getContext('2d');c.clearRect(0,0,a.width,a.height);c.lineJoin=c.lineCap='round';at(0,0,a.width/P.tile);animal(i,P.tile/2,P.feet,P.tile);pop();c=old
}
let updatePlaces=()=>{}
function pick(first){
 page('pick')
 title(first?L('pick a hiding place'):named("este enlace es para esconderse. no se lo mandes a {name}."),L('shh. get down.'))
 let grid=put(W,'div','','grid'),place=-1
 let buttons=P.guests.map((g,i)=>{
  let b=btn(grid,'',()=>{
   place=i;updatePlaces()
   current.tabIndex=-1;current.focus({preventScroll:true})
   fields.scrollIntoView({block:'start'})
  })
  thumb(b,i);put(b,'span',where(i));put(b,'small',animals[i]);put(b,'bdi')
  return b
 })
 let fields=put(W,'div'),current=put(fields,'h2'),n=field(fields,'your name · 12 letters'),
 s=field(fields,room[3]?'what will you whisper? · 48 letters':'what will you shout? · 48 letters',true)
 para(fields,L('anyone with a link can read the names and words. keep it between friends.'))
 let msg=para(fields,'','error');msg.setAttribute('role','alert')
 action(fields,'i’m in',()=>{
  if(place<0)return
  let a=value(n,12);if(!a)return
  let b=value(s,48);if(!b)return
  let r=[...room.slice(0,4),[[id(),place,a,b]]]
  try{room=together(room,packet(r,1))}
  catch(e){msg.textContent=L(e);msg.scrollIntoView({block:'nearest'});return}
  privateLink=true;sample=false;remember(!!first);connect();hidePage()
  tell(L('{name}, ya estás aquí. pasa este nuevo enlace al chat.',{name:iso(a)}))
 })
 updatePlaces=()=>{
  let bag=grouped(room)
  buttons.forEach((b,i)=>{
   b.setAttribute('aria-pressed',String(place===i))
   b.querySelector('bdi').textContent=bag[i].map(p=>iso(p[2])).join(' · ')
  })
  fields.hidden=place<0
  if(place>=0)current.textContent=where(place)+(bag[place].length?' '+L('budge up.'):'')
  if(room[4].length===12)msg.textContent=L('we’re all tucked in.')
 }
 updatePlaces();action(M,'go back',()=>first?make(first):hidePage(),'plain')
}
function pass(h){
 show('#out',true);show('#film',!h)
 set('#send',L(h?'pass it on':'send it'))
 $('#send').onclick=()=>{
  if(away||job||sample||!privateLink||mode!==(h?'hide':'final'))return
  let plan=prepared,video=file
  resetShare()
  prepared=plan;file=video
  if(file)F.textContent=L('send or save')
  G.send(link(room,h),{info,box:boxLink})
 }
}
function hidePage(scroll=true){
 page('hide',scroll)
 title(named("este enlace es para esconderse. no se lo mandes a {name}."),L('shh. get down.'))
 C.setAttribute('aria-label',L('streetlight through the curtains. a floorboard creaks. somebody’s breathing. there’s a little switch by the door.'))
 let bag=grouped(room)
 for(let [i,a] of bag.entries())if(a.length){
  let p=para(W,'','');put(p,'bdi',a.map(q=>iso(q[2])).join(' · '))
  p.append(' · '+where(i)+(a.length>1?' '+L('budge up.'):''))
 }
 if(room[4].length<12){
  para(W,L('this link carries the names above. older links won’t update. take turns adding your names.'))
  action(W,'find a place',()=>pick())
 }else para(W,L('send this link back to whoever started the room.'))
 let m=put(W,'details');put(m,'summary',L('two people joined at once?'))
 para(m,L('each link has just one new name. leave one open. copy the other hiding link from the chat and paste it here. check both names, then pass on the new link.'))
 pass(1)
 let b=field(m,'other hiding link',true);b.dir='ltr';b.spellcheck=false
 action(m,'join the links',()=>{
  try{
   let x=pasted(b.value)
   if(together(room,x)===room){
    b.value='';m.open=false;tell(L('everyone on that link is here.'))
    m.querySelector('summary').focus();return
   }
   m.open=false;joinNow(x);broadcast();window.scrollTo(0,0)
  }catch(e){b.warn(typeof e==='string'?L(e):L('copy the whole hiding link from the chat. nothing changed.'))}
 },'')
 btn(put(M,'div','','row'),named('¿para {name}?'),finalPage)
 redraw();breathe()
}
function finalPage(){
 // A phone’s own Share button copies the address bar. Put the door there too.
 let pushed=false
 try{
  history[mode==='final'?'replaceState':'pushState'](null,'',link(room,0))
  here=location.href;pushed=true
 }catch{}
 page('final');title(named('solo para {name}'),L('this opens at the door. the video gives it away. save it for afterwards.'))
 if(!pushed)para(W,L('use “send it” below. the address bar still gives it away.'))
 para(W,iso(room[2]),'')
 for(let [,,n,s] of room[4]){let p=para(W,'','');put(p,'bdi',n);p.append(' · '+iso(s))}
 pass(0);action(M,'go back',()=>{if(pushed)history.back();else hidePage()},'plain')
 redraw()
 let r=room
 planFor(r).then(plan=>{if(mode==='final'&&r===room&&!job&&!file)prepared=plan}).catch(()=>{})
}
function position(b,x,y){b.style.left=x/P.w*100+'%';b.style.top=y/P.h*100+'%'}
position(light,...P.switch);position(wake,...P.nap)
light.setAttribute('aria-label',L('turn on the light'));wake.setAttribute('aria-label',L('wake the dormouse'))
function dark(scroll){
 page('dark',scroll);title(intro)
 C.setAttribute('aria-label',L('streetlight through the curtains. a floorboard creaks. somebody’s breathing. there’s a little switch by the door.'))
 if(sample)action(W,'start one',()=>make(),'')
 whisperIndex=0;redraw();breathe()
}
let feeling=false
function fingerOff(){
 feeling=false
 if(pointer!=null)try{C.releasePointerCapture(pointer)}catch{}
 pointer=null;focusPoint=null
}
function locate(e){
 let b=C.getBoundingClientRect()
 return [(e.clientX-b.left)*P.w/b.width,(e.clientY-b.top)*P.h/b.height]
}
function atDoor(e){
 let r=light.getBoundingClientRect()
 return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom
}
function feel(e){
 focusPoint=locate(e)
 if(!playing&&!feeling){
  feeling=true
  cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{raf=0;feeling=false;redraw()})
 }
}
C.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||!['dark','hide'].includes(mode)||pointer!=null||away||job)return
 try{C.setPointerCapture(e.pointerId)}catch{}
 pointer=e.pointerId;feel(e)
}
C.onpointermove=e=>{
 if(!['dark','hide'].includes(mode)||away||job)return
 if(pointer===e.pointerId||e.pointerType==='mouse'&&pointer==null)feel(e)
}
C.onpointerleave=e=>{if(pointer==null&&focusPoint){fingerOff();redraw()}}
C.onpointercancel=C.onlostpointercapture=e=>{if(e.pointerId===pointer){fingerOff();redraw()}}
addEventListener('blur',()=>{if(pointer!=null||focusPoint){fingerOff();redraw()}})
addEventListener('pointercancel',C.onpointercancel)
addEventListener('pointerup',releaseRoom)
function releaseRoom(e){
 if(pointer!==e.pointerId)return
 let pt=locate(e),[x,y]=pt
 fingerOff();cancelAnimationFrame(raf);raf=0;redraw()
 if(x<0||x>P.w||y<0||y>P.h)return
 if(atDoor(e))return light.click()
 let hit=[P.ears,P.tail,P.toes,P.rug,P.match].findIndex(([a,b])=>Math.hypot(x-a,y-b)<119)
 if(mode==='dark'){
  tell(L(whisperIndex++?'a little closer. by the door.':'that board creaks.'))
  return
 }
 let s=L(hit<0?['who’s got the cake?','i thought you had the cake.','now?','a little closer. by the door.'][whisperIndex++%4]:
  ['lampshades don’t usually have ears.','a tail. it was here a second ago.','two feet. just the two.','the rug is breathing.','now?'][hit])
 clearTimeout(aside);tell(s);if(!speak(s,true)&&sound&&!src)play('air')
}
function shout(){return L(room[3]?'surprise.':'SURPRISE!')}
function wordsOf(a){return a.map(q=>iso(q[2])+' · '+iso(q[3])).join('\n')}
const awake=()=>room[4].filter(a=>a[1]!==P.sleep),sleepers=()=>room[4].filter(a=>a[1]===P.sleep)
function litTitle(s){title(iso(room[2]),s);C.setAttribute('aria-label',namedArt())}
function namedArt(){return L('gorritos de papel y una pancarta que dice «{banner}».',{banner:iso(room[2])})}
function chorus(){return wordsOf(awake())}
light.onclick=()=>{
 if(job||away)return
 if(mode==='hide'){
  if(delay)return
  delay=1;tell(L('not yet!'));play('shh');speak(L('not yet!'),true);redraw()
  tipTimer=setTimeout(()=>{delay=0;if(mode==='hide'){tell('');redraw()}},1500);return
 }
 if(mode!=='dark')return
 page('up',false);title(intro)
 play('up')
 run()
}
function sleepPage(){
 let first=chorus()
 page('sleep',false);litTitle(shout())
 C.setAttribute('aria-label',L(room[3]?'the lamp glows a little more. everyone has a paper hat. a banner unfolds.':'click. the room fills with warm light. up they come in paper hats. down comes the banner.')+' '+namedArt())
 tell(L('the dormouse is still asleep in the log basket.'))
 action(W,'wake up, dormouse',wakeUp)
 if(first)para(W,first,'')
 if(room[3])para(W,L('shh, moose. very quietly.'))
 else if(!calm.matches)para(W,L('the cat slips off the bookcase. the sofa breaks the fall.'))
 redraw();wake.focus({preventScroll:true})
}
function wakeUp(){
 if(mode!=='sleep'||away)return
 page('late');litTitle(L('just the dormouse now.'))
 let s=sleepers()
 if(calm.matches){readPage();play('late');return}
 tell(s.length?wordsOf(s):shout());play('late')
 run()
}
wake.onclick=wakeUp
function readOne(id){
 let p=room[4].find(a=>a[0]===id)
 if(!p)return
 selected=id
 let d=$('#said');d.replaceChildren()
 put(d,'bdi',p[2]);put(d,'span',p[3]).dir='auto'
 for(let e of document.querySelectorAll('[data-guest]'))e.setAttribute('aria-pressed',String(e.dataset.guest===id))
 if(sound){
  hush()
  tell(speak(p[3],!!room[3])?'':L('no matching voice on this device. the words are here.'))
 }
 redraw()
 if(d.getBoundingClientRect().bottom>innerHeight||d.getBoundingClientRect().top<0){
  d.scrollIntoView({block:'nearest'})
 }
}
function readPage(){
 page('read');litTitle(L('in comes the pig with the cake. three candles, all lit.'))
 tell(L('the room goes quiet. tap a hat or choose a name.'))
 let ordered=awake().concat(sleepers())
 let d=put(W,'div');d.id='said';d.setAttribute('role','status');d.setAttribute('aria-atomic','true')
 d.textContent=L('just the dormouse now.')+'\n'+(wordsOf(sleepers())||shout())
 let tools=put(W,'div','','row')
 btn(tools,L('next voice'),()=>readOne(ordered[(ordered.findIndex(a=>a[0]===selected)+1)%ordered.length][0]))
 let repeat=btn(tools,L('hear it again'),()=>{
  if(selected)return readOne(selected)
  if(!speak(sleepers().map(a=>a[3]).join('. ')||shout(),!!room[3]))tell(L('no matching voice on this device. the words are here.'))
 })
 repeat.id='again';repeat.hidden=!sound
 let list=put(W,'div','','names')
 for(let [id,i,n] of ordered){
  let b=btn(list,'',()=>readOne(id));b.dataset.guest=id;thumb(b,i)
  let span=put(b,'span');put(span,'bdi',n);span.append(where(i))
 }
 for(let [i,bag] of grouped(room).entries())if(bag.length){
  let b=btn($('#spots'),'',()=>readOne(bag[(bag.findIndex(a=>a[0]===selected)+1)%bag.length][0]))
  let [,,x,y,w]=P.guests[i];position(b,x,y-w*.48)
  b.setAttribute('aria-label',L('{who} · {where}',{who:bag.map(p=>iso(p[2])).join(' · '),where:where(i)}))
 }
 action(W,'all the words',()=>bigger([
  iso(room[2]),...ordered.map(a=>wordsOf([a])+' · '+where(a[1])),
  intro,L('streetlight through the curtains. a floorboard creaks. somebody’s breathing. there’s a little switch by the door.'),
  L(room[3]?'the lamp glows a little more. everyone has a paper hat. a banner unfolds.':'click. the room fills with warm light. up they come in paper hats. down comes the banner.'),
  shout(),
  L(room[3]?'shh, moose. very quietly.':'the cat slips off the bookcase. the sofa breaks the fall.'),
  L('the dormouse is still asleep in the log basket.'),L('just the dormouse now.'),
  L('in comes the pig with the cake. three candles, all lit.')
 ].join('\n\n')),'')
 action(M,'start one',()=>make(),'plain')
 redraw()
}

function redraw(){
 if(job||away)return
 if(!frozen&&(!flat.dark||paintPending)){
  prepare()
  for(let a of W.querySelectorAll('canvas[data-i]'))drawThumb(a,Number(a.dataset.i))
 }
 if($('#wall').hidden)return
 let t=elapsed(),q=room[3],up=mode==='up',late=mode==='late'
 paint(C.getContext('2d'),P.w,P.h,()=>{
  if(up||late||mode==='sleep'||mode==='read'){
   let s=late?t:mode==='read'?6:-1
   scene(room,up?t:8,s,calm.matches||!playing&&mode==='read',null,selected)
   if(up&&t>=(q?2.55:.74)&&!$('#line').textContent){
    C.setAttribute('aria-label',namedArt())
    tell(shout()+'\n'+iso(room[2]))
   }
   if(late&&t<2){
    let g=sleepers(),a=g[floor(t*.5*g.length)]
    if(a)card(a[3],a[2]);else card(shout())
   }
   if(mode==='read'&&selected){
    let p=room[4].find(a=>a[0]===selected)
    if(p)card(p[3],p[2])
   }
  }else{
   if(mode==='hide')hiding(room,calm.matches?1:time()%280,focusPoint)
   else doorway(focusPoint)
   if(mode==='hide'&&delay){
    plate(true)
    for(let [x,y] of P.tags)label(L('not yet!'),x,y-48,P.tag[0],65)
   }
  }
 })
}
function tick(){
 if(!playing||away||job)return
 let t=elapsed()
 if(mode==='up'&&t>=(room[3]?5.8:4.4))return sleepPage()
 if(mode==='late'&&t>=(room[3]?4.4:3.7))return readPage()
 let n=floor(t*25)
 if(n!==cue){cue=n;redraw()}
 raf=requestAnimationFrame(tick)
}
function run(){playing=true;base=time();cue=-1;tick()}
function followMotion(){
 breathe()
 redraw()
}
calm.onchange=followMotion
const spec={width:P.movie[0],height:P.movie[1],fps:P.movie[2],bitrate:4100000},seconds=P.movie[3],
 fonts=Promise.all([400,500,600].map(n=>document.fonts?.load(n+' 24px Jost'))).catch(()=>{})
async function save(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(file!==f||away)return
 let a=put(document.body,'a')
 a.download=f.name;a.href=URL.createObjectURL(f);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 set('#progress',L('nothing saved? open this page in your browser.'))
}
// An audio WebM is preferable to losing the late shout on a phone without an AAC encoder.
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
let moviePlan
function planFor(r){
 if(moviePlan?.room===r)return moviePlan.ready
 let readyPlan=(async()=>{
  let lib=await import('/weightless/movie.js')
  await Promise.all([fonts,Promise.race([Promise.all(ready),new Promise(done=>setTimeout(done,1800))])])
  let sound=score(r,'film'),test=await lib.canFilm({...spec,sound}),web=!test.ok
  if(web&&!(window.MediaRecorder?.isTypeSupported?.(webType)&&C.captureStream))throw 0
  return {lib,sound,web,fast:test.how==='fast'}
 })()
 moviePlan={room:r,ready:readyPlan}
 return readyPlan
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(mode!=='final'||away||sample||!privateLink)return
 if(file)return save(file)
 let plan=prepared,r=room
 resetShare();hush()
 let token=job=new AbortController(),signal=token.signal
 let buttons=[...document.querySelectorAll('button:enabled')].filter(b=>b!==F)
 buttons.forEach(b=>b.disabled=true)
 function progress(f){if(!signal.aborted)F.textContent=L('parar · {n}%',{n:round(K(f)*100)})}
 function end(){
  if(token!==job)return
  job=null;frozen=false
  buttons.forEach(b=>b.disabled=false)
  F.textContent=L(file?'send or save':prepared?'record now':'as a video')
  redraw()
 }
 signal.addEventListener('abort',end,{once:true});progress(0)
 try{
  if(!plan){
   plan=await planFor(r)
   if(signal.aborted)return
   if(!plan.fast){prepared=plan;return}
  }
  prepare();frozen=true
  let draw=(ctx,t)=>film(ctx,t,r)
  let blob=plan.web?await webMovie(r,plan.sound,signal,progress):
   (await plan.lib.film({...spec,draw,sound:plan.sound,seconds,signal,onProgress:progress})).blob
  if(!signal.aborted)file=new File([blob],L(plan.web?'lightswitch.webm':'lightswitch.mp4'),{type:blob.type})
 }catch{if(!signal.aborted)set('#progress',L('no video this time. try the link.'))}
 finally{end()}
}
function load(){
 let old=privateLink?room:null
 channel?.close();channel=null
 here=location.href;job?.abort();stop();sound=retry=false;soundLabel()
 if($('#bigger')?.open)$('#bigger').close()
 privateLink=false;sample=true;room=example;set('#bad','')
 document.title=L("where’s the switch?")
 if(location.hash||/\/you\/?$/.test(location.pathname)){
  let x
  try{x=check(G.read())}
  catch{set('#bad',broken());return dark(true)}
  sample=false;privateLink=x[1]===1;room=x[2]
  if(privateLink){
   let message=''
   if(old&&old[0]===room[0]){
    try{
     let r=together(room,packet(old,1))
     if(r!==room){room=r;remember();message=L('together now. pass on this link.')}
    }catch(e){message=L(e)}
   }
   hidePage();tell(message);connect();return
  }
 }
 dark(true)
}
function navigate(){if(location.href!==here)load()}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
G.nap(()=>{
 away=true
 if(playing)offset=elapsed()
 stop();job?.abort();if(delay)tell('');delay=0
 if(sound){sound=false;retry=false;soundLabel()}
},()=>{
 away=false;navigate()
 if(mode==='up'||mode==='late')run()
 else redraw()
 if(privateLink)connect()
 breathe()
})
C.width=P.w;C.height=P.h
for(let k of ['dark','lit','front'])request(k,P[k],P.w,P.h)
P.guests.forEach(([name],i)=>request(i,P.folder+name+P.ext,P.tile,P.tile))
load()
fonts.then(()=>{clothText=null;redraw()})
window.LIGHTSWITCH={seconds,draw:(ctx,t)=>film(ctx,min(seconds,max(0,Number(t)||0)),example)}
})()
