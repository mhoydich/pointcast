/* You’re on my side. The back seat of an old car, one summer, and a seam down the middle. An elbow goes over it. Sixty miles later it’s dark, one of them has fallen asleep on the other one’s shoulder, and nobody moves. Belts on, nobody told on, no favorites, and it never says who they are to each other. The six lines from the front seat were read out by Kokoro, an open voice, before the page was made; nothing anybody writes is sent to a voice: pointcast.xyz/backseat/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#ride'),W=$('#work'),M=$('#more'),I=$('#status'),B=$('#link'),F=$('#film'),S=$('#sound'),
 home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),seconds=18,
 {sin,cos,PI,min,max,round,floor,abs,pow,exp}=Math,T=2*PI,K=t=>max(0,min(1,t)),E=t=>K(t)**2*(3-2*K(t)),
 step=(a,b,t)=>E((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u,wrap=(a,b)=>(a%b+b)%b,
 now=()=>performance.now()/1000,iso=s=>'\u2068'+s+'\u2069'
let lang=home
const table=`
home pointcast|pointcast
title you're on my side.|estás en mi lado.
last you're on my side.|estás de mi lado.
off sound off|sin audio
on sound on|sonido
retry retry sound|reintentar
pause pause|pausa
resume keep going|seguir
again play again|repetir
broken part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
me me|yo
them next to me|a mi lado
a0 fox|zorro
a1 duck|pato
a2 rabbit|conejo
a3 bear|oso
a4 raccoon|mapache
a5 cat|gato
a6 lamb|cordero
a7 otter|nutria
m0 an elbow|un codo
m1 one toe|un dedo del pie
m2 i’m not touching you|ni te estoy tocando
m3 a crayon|un crayón
m4 a cold drink|un refresco frío
m5 half a cracker|media galleta
m6 the good comic|el cómic bueno
m7 the window, for a bit|la ventana, un ratito
m8 the end of a shoelace|la punta del cordón
m9 the shadow of a hand|la sombra de una mano
m10 a paper airplane|un avión de papel
m11 one earphone|un audífono
m12 the map, upside down|el mapa al revés
m13 a dandelion|un diente de león
m14 the elbow goes back|el codo de vuelta
d0 an elbow makes it just over the seam.|un codo apenas cruza la costura.
d1 one toe in a striped sock comes over the line.|un dedo con calcetín de rayas cruza la línea.
d2 a finger stops just short of a cheek. “i’m not touching you.”|un dedo se queda a nada de una mejilla. «ni te estoy tocando».
d3 a red crayon rolls over the seam, point first.|un crayón rojo cruza la costura rodando, con la punta por delante.
d4 the cold side of a cup just brushes the next arm.|un vaso frío apenas roza el brazo de al lado.
d5 half a cracker comes across. a crumb stays on the line.|pasa media galleta. una miguita se queda en la raya.
d6 the good comic opens in the middle, where both can see.|el cómic bueno se abre en medio, a la vista de los dos.
d7 a little of the open window comes over in a ribbon of wind.|un hilito de aire de la ventana llega al otro lado.
d8 the end of a shoelace swings over like a little pendulum.|la punta del cordón de un zapato cruza la raya y se balancea como un péndulo.
d9 two long shadow ears creep across the seat.|dos orejas de sombra se asoman del otro lado.
d10 a paper airplane glides across and lands on the seat.|un avión de papel cruza la línea y aterriza en el asiento.
d11 one earphone comes over. the wire hangs in a loop.|pasa un audífono. el cable queda colgando en forma de u.
d12 a folded map opens upside down.|se despliega un mapa al revés.
d13 a white seed lets go of the dandelion and sails across.|una semillita de diente de león vuela al otro lado.
d14 one finger eases the elbow back across the seam.|un dedo devuelve el codo al otro lado de la raya, despacito.
v0 look, a horse.|mira, un caballo.
v1 we're closer than when you last asked.|falta menos que la última vez que preguntaste.
v2 who's got the crackers?|¿quién trae las galletas?
v3 don't make me turn this car around.|a ver si voy a tener que dar la vuelta.
v4 was that the lake?|¿eso era el lago?
v5 there goes the last of the sun.|ya se nos fue el sol.
front from the front, “{line}”|desde adelante, «{line}»
road mile {n}|milla {n}
which across the line|sobre la raya
prev previous thing|anterior
next next thing|siguiente
caption a line of your own · optional · 40 letters|algo tuyo · opcional · 40 letras
kind how about a different line for the ride?|¿probamos otra frase para el viaje?
long up to 40 letters for the back seat.|hasta 40 letras para el asiento de atrás.
full a little shorter for the link, please.|un poquito más corto para el enlace.
privacy anyone with the link can read this line. earlier lines stay behind.|quien tenga el enlace puede leer esta frase. las anteriores se quedan aquí.
send send it|enviar
film as a video|en video
save send or save|compartir
tap tap to record|grabar
cancelFilm cancel · {n}%|parar · {n}%
fail no video this time. try the link.|no salió el video. prueba con el enlace.
loading the film is getting ready. tap again in a moment.|se está preparando el video. toca otra vez en un momento.
nothing nothing saved? open this page in your browser.|¿no se guardó? abre esta página en tu navegador.
mp4 backseat.mp4|asiento.mp4
webm backseat.webm|asiento.webm
show show the link|ver enlace
copyIt copy the link|copiar enlace
instruction use copy or press and hold|toca copiar o mantén presionado
copied link copied |enlace copiado 
copy copy link|copiar
manual the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
reply my turn|me toca
push push the elbow back|devolver el codo
touch one finger on the elbow will do it.|basta con tocar el codo con un dedo.
your your turn · {animal}|tu turno · {animal}
back back a turn|volver
dark let it get dark|que anochezca
cover pull up the sweater|subir el suéter
leave leave it be|dejarlo así
travel ride it again|otra vuelta
new another ride|otro viaje
againNight send this ending|enviar final
empty just crumbs in the bag.|quedan migas en la bolsa.
endNote it’ll get dark after this turn.|después de este turno anochece.
story the ride in words|el viaje en texto
big in large letters|en letra grande
close close|salir
view two passengers in the back of an old car, belts on. left, {a}. right, {b}. a seam between them. two heads in front, one pair of eyes in the mirror.|dos pasajeros atrás, con el cinturón puesto. a la izquierda, {a}. a la derecha, {b}. una costura en medio. dos cabezas adelante y dos ojos en el espejo.
outside wheat, a gas station, a lake. a giant potato on a pedestal.|trigo, una gasolinera, un lago. una papa gigante en un pedestal.
act {animal}, on the {side}. {what}|{animal}, a la {side}. {what}
seat {animal}, on the {side}|{animal}, a la {side}
left left|izquierda
right right|derecha
evening headlights on. the radio is barely there.|se encienden los faros. apenas se oye la radio.
doze {animal}. eyes closing. the head dips. up a little. then across the seam, onto the other shoulder.|{animal}. se le cierran los ojos. la cabeza baja. sube un poquito. cruza la costura y se apoya en el otro hombro.
still {animal}. one look down. then straight ahead.|{animal}. una mirada hacia abajo. otra al frente.
sixty sixty miles without moving.|sesenta millas sin moverse.
wool a sweater comes up to the sleeper’s chin.|un suéter llega hasta la barbilla.
porch the car slows. a light on a porch.|el auto va más despacio. hay luz en un porche.
stillAlt a fox and a duck stare straight ahead. one elbow is just over the seam in the back seat.|un zorro y un pato miran al frente. un codo apenas cruza la costura del asiento.
watch see the last miles|ver el final
porchStep on to the porch|hasta el porche
more next moment|siguiente
change change my turn|editar
`.slice(1,-1).split('\n').map(row=>{let i=row.indexOf(' ');return [row.slice(0,i),row.slice(i+1).split('|')]}),
 dict=new Map(table),tr=(l,k,v={})=>dict.get(k)[l].replace(/\{(\w+)\}/g,(_,p)=>v[p]),L=(k,v)=>tr(lang,k,v)
// Version, language, left, right, turn, gesture, caption, halves used, night, sweater.
const sample=[1,home,0,1,1,0,'',0,0,0],actor=x=>(x[4]-1)%2,
 voice=x=>[0,1,2,3,4,1,0,5][x[4]-1],out=x=>x[7]===3||x[4]>=6,
 clean=s=>s.normalize().trim().replace(/\s+/gu,' '),
 integer=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b,
 good=s=>typeof s==='string'&&s.length<=2048&&s===clean(s)&&G.letters(s).length<=40&&
 (!s||/[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s))&&
 !/[\p{Cc}\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff\ud800-\udfff]/u.test(s)
// Keep direct threats and name-calling off the seat in either language.
function harsh(s){
 let a=s.normalize('NFKD').toLowerCase().replace(/[\p{M}\p{Cf}’']/gu,'').replace(/[^\p{L}]+/gu,' ').trim()
 let insult=/(?:^| )(?:you(?:re| are)?|eres|sos|hey|oye|callate|shut up) (?:(?:such|really|so|a|an|un|una|muy|tan|que|little) )*(?:idiot|loser|moron|stupid|dummy|jerk|dumb|brat|idiota|imbecil|tont[oa]|estupid[oa]|mens[oa]|bob[oa]|inutil)\b/
 if(insult.test(a)||/^(?:idiot|loser|moron|stupid|dummy|jerk|brat|idiota|imbecil|tont[oa]|estupid[oa]|mens[oa]|bob[oa]|inutil)(?: you| tu)?$/.test(a))return true
 if(/\b(?:shut up|callate|you(?:re| are) in trouble|(?:im telling|ill tell|i will tell|gonna tell|im gonna tell|i told) on you|estas en (?:problemas|lios)|te (?:voy a )?(?:acusar|delatar|acuso|delato)|voy a (?:acusarte|delatarte))\b/.test(a))return true
 if(/\b(?:ill|i will|im going to|gonna|i|im|i am) (?:hit|punch|hurt|kick|kill|slap|smack|hitting|punching|kicking|slapping) you\b/.test(a))return true
 if(/\b(?:te (?:pego|golpeo|mato|pateo|doy (?:un golpe|una patada))|te voy a (?:golpear|matar|patear|dar (?:un golpe|una patada))|voy a (?:golpearte|matarte|patearte|darte (?:un golpe|una patada)))\b/.test(a))return true
 return /\b(?:te voy a pegar|voy a pegarte)\b(?! (?:un |una |el |la )?(?:pegatina|calcomania|estampa|etiqueta|sticker)\b)/.test(a)
}
function valid(x){
 if(!Array.isArray(x)||x.length!==10)return false
 let [v,l,a,b,n,k,s,r,d,h]=x
 return v===1&&integer(l,0,1)&&integer(a,0,7)&&integer(b,0,7)&&integer(n,1,8)&&integer(k,0,14)&&good(s)&&!harsh(s)&&
  integer(r,+(k===5),min(3,n-(k!==5)-(k===14)))&&!(k===5&&n>6)&&integer(d,+(n===8),1)&&integer(h,0,d)&&G.write(x).length<=4000
}
const ink='#302331',deep='#161d32',clay='#b7432b',red='#ee5735',honey='#ffbd4f',cream='#fff0bb',milk='#fff7da',
 pine='#175050',mint='#71c4aa',sea='#318982',plum='#703346',brown='#703b2c'
let g
function canvas(w,h,fn){let a=el('canvas');a.width=w;a.height=h;use(a.getContext('2d'),fn);return a}
function use(c,fn){let save=g;g=c;g.save();g.lineCap=g.lineJoin='round';try{fn()}finally{g.restore();g=save}}
function at(x=0,y=0,z=1,r=0,h=z){g.save();g.translate(x,y);g.rotate(r);g.scale(z,h)}
function up(){g.restore()}
function paint(f,b,n=3){if(f){g.fillStyle=f;g.fill()}if(b){g.lineWidth=n;g.strokeStyle=b;g.stroke()}}
function R(f,x,y,w,h,r=0,b,n){
 g.beginPath()
 if(r&&g.roundRect)g.roundRect(x,y,w,h,r)
 else g.rect(x,y,w,h)
 paint(f,b,n)
}
function O(f,x,y,w,h=w,r=0,b,n){g.beginPath();g.ellipse(x,y,w,h,r,0,T);paint(f,b,n)}
const paths=new Map()
function path(d){
 if(paths.has(d))return paths.get(d)
 let a=new Path2D('M'+d);if(paths.size<420)paths.set(d,a)
 return a
}
function P(f,d,b,n=3){
 let a=path(d);if(f){g.fillStyle=f;g.fill(a)}if(b){g.lineWidth=n;g.strokeStyle=b;g.stroke(a)}
}
const line=(c,d,n)=>P(null,d,c,n)
function stroke(c,n,...p){
 g.beginPath();g.moveTo(p[0],p[1])
 if(p.length===6)g.quadraticCurveTo(...p.slice(2))
 else if(p.length===8)g.bezierCurveTo(...p.slice(2))
 else g.lineTo(p[2],p[3])
 paint(null,c,n)
}
function grad(x,y,u,v,...a){let q=g.createLinearGradient(x,y,u,v);a.forEach((f,i)=>q.addColorStop(i/(a.length-1),f));return q}
function glow(x,y,r,f){let q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,f);q.addColorStop(1,f.slice(0,7)+'00');O(q,x,y,r)}
function gleam(x,y,z,f=milk){at(x,y,z);P(f,'0 -1Q.11 -.11 .8 0Q.11 .11 0 1Q-.11 .11 -.8 0Q-.11 -.11 0 -1');up()}
function text(s,x,y,n,w,f=ink,serif=false,dir=G.way(s)){
 g.fillStyle=f;g.font=serif?'italic bold '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif'
 g.direction=dir;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y,w)
}
function rows(s,x,y,n,w,f,count=2,serif=false){
 let a=G.fold(s,floor(1.74*w/n),count)
 a.forEach((v,i)=>text(v,x,y+(i-(a.length-1)/2)*n*1.17,n,w,f,serif,G.way(s)))
}
function rand(k){return ()=>((k=Math.imul(1664525,k)+1013904223>>>0)/4294967296)}
const grain=canvas(264,264,()=>{
 let d=g.createImageData(264,264),r=rand(49)
 for(let i=0;i<d.data.length;i+=4){d.data.fill(r()>.5?254:8,i,i+3);d.data[i+3]=r()*32}
 g.putImageData(d,0,0)
})
function tooth(w,h){at(0,0,.81);R(g.createPattern(grain,'repeat'),0,0,w*1.25,h*1.25);up()}
function tint(a,b,u){
 let q=j=>round(mix(parseInt(a.slice(j,j+2),16),parseInt(b.slice(j,j+2),16),u))
 return 'rgb('+[q(1),q(3),q(5)]+')'
}
function color(a,b,c,t){return t<.5?tint(a,b,t*2):tint(b,c,t*2-1)}
function cloud(x,y,z,f){
 at(x,y,z)
 P(f,'-138 3Q-111 -10 -85 -7Q-72 -31 -46 -25C-28 -71 20 -52 27 -28Q70 -41 79 -13Q127 -11 148 1L62 4Z')
 line(f,'-51 10L104 9M-102 10H-74',3);up()
}
function landmark(id,x,y,z){
 at(x,y,z)
 O('#41283a48',0,0,119,12)
 if(id===0){
  // Somebody even built it a plinth.
  P('#aa4e31','-65 -4L-55 -41H56L71 -4Z',brown,3)
  R(honey,-72,-46,144,10,2,brown);R(cream,-33,-30,66,17,2)
  for(let i=-1;i<=1;i++)gleam(i*18,-22,7,clay)
  at(0,-106,1,-.25)
  P(grad(-67,-65,0,62,'#ffe38a','#de8736','#9e4526'),'-113 4C-116 -50 -60 -59 -22 -54S90 -85 111 -24S83 54 42 53S-104 83 -113 4Z',brown,5)
  line('#ffe88e','-97 -11Q-82 -47 -39 -41M32 -46L52 -50',7)
  for(let j=0;j<13;j++){let x=83*sin(7*j),y=36*cos(j*4);O('#9e5029',x,y,4+j%5,4,.42);O('#ffda70',x,y+4,4,2)}
  up()
 }else if(id===1){
  R(milk,-104,-86,204,83,0,brown)
  R(sea,-89,-70,166,39);R(red,-129,-102,254,21,3,brown)
  R(cream,-127,-96,251,4)
  for(let i of [-1,1]){
   at(i*85,0);R(red,-14,-68,28,70,8,brown);R(cream,-10,-59,20,24,2)
   line(brown,'14 -55Q34 -42 20 -13L13 -17',4);up()
  }
  line(brown,'-154 0V-132',8);O(red,-154,-139,28,28,0,cream,5);gleam(-154,-139,18)
 }else if(id===2){
  R('#d19565',-113,-132,226,132,0,ink,4)
  for(let j=0;j<10;j++)R('#84505a',-113,-j*13,226,2)
  P(ink,'-139 -126L-14 -212L137 -127Z');R(ink,25,-191,18,56)
  R('#533549',-36,-99,72,99);R(honey,-20,-87,41,39)
  for(let j of [-1,1]){R('#ffe197',j*82-19,-102,38,53);R(ink,j*82-2,-103,4,56)}
  P('#392639','-130 -126H112L151 -99H-148Z')
  for(let i of [-1,1])R('#523647',i*119-5,-102,10,102)
  R(cream,46,-91,14,23,4);glow(53,-80,115,'#ffb941df');glow(53,-80,32,'#fff19ae3')
 }else{
  // A grazing horse, with its nose below the top of the fence.
  P(brown,'-65 -71Q-53 -96 5 -79L26 -91L48 -69L77 -32L70 -22L45 -40L21 -60L10 -41L10 0H3L-3 -43H-41L-58 0H-66L-58 -52Q-68 -57 -65 -71')
  line(brown,'-58 -80Q-87 -82 -93 -30M47 -68L52 -79M-41 -55L-35 -2M14 -61L26 -3',6)
 }
 up()
}
function landscape(t,light,homeward,land){
 let col=(a,b,c)=>color(a,b,c,light)
 R(grad(0,50,0,389,col('#46aebc','#6264a5','#071632'),col('#ffecad','#ff9970','#384871'),col('#ffcc68','#ffcc73','#df7973')),0,0,1000,552)
 at();g.globalAlpha=K((light-.6)*3)
 for(let j=0;j<47;j++)O(cream,j*167%990,69+(j*j*23)%248,j%3*.54+.6)
 up()
 let sunY=184+light*223
 glow(183,sunY,206,'#ffdf7db0');O('#fff4bd',183,sunY,51)
 for(let j=0;j<6;j++){
  let x=wrap(j*357-11*t,1510)-245
  cloud(x,152+j%3*57,.72+j%2*.68,col('#fff4c9','#ffbe7e','#3c4663'))
 }
 at(0,-61)
 for(let j=0;j<2;j++){
  at(-wrap(t*(14+12*j),760),295+j*32)
  for(let k=0;k<3;k++){
   P(j?col('#458982','#914e56','#151f3b'):col('#74aca1','#95678b','#29365c'),'0 6Q124 -55 246 -12T444 -17Q529 -67 651 -13L760 6V125H0Z')
   g.translate(760,0)
  }
  up()
 }
 R(grad(0,330,0,520,col('#ffc550','#ef8155','#202849'),col('#b37327','#ad4341','#0e152d')),0,330,1000,207)
 let lake=wrap(1230-100*t,2700)-600
 if(lake<1510&&lake>-500){
  at(lake,335);P(col('#53b9bc','#ed907d','#435488'),'-520 3Q-201 -13 482 4L533 37L-480 35Z')
  for(let j=0;j<24;j++)R('#ffecb57a',j*117%900-441,5+j*19%31,42,2)
  up()
 }
 for(let i=0;i<17;i++){
  let x=wrap(i*143-78*t,1430)-210,y=332+10*cos(i*7)
  at(x,y,.44+.27*sin(i*6.71))
  R(ink,-4,-68,8,72)
  O(col('#497355','#713d4c','#0e1b35'),0,-72,28,61)
  O(col('#879449','#b65841','#142341'),-10,-73,16,47)
  up()
 }
 let x=land.x
 if(x>-260&&x<1260){
  at();g.globalAlpha=1-.76*light
  landmark(land.id,x,363,land.id===3?.85:.91);up()
 }
 if(homeward>0)landmark(2,1230-643*homeward,390,.83)
 for(let j=0;j<38;j++){
  let x=wrap(j*117-277*t,1160)-130
  R('#ffe7a03d',x,376+j*17%76,42+j,2+j%3)
 }
 // The nearest ears of wheat run faster than the fence posts.
 if(light<.79)for(let j=0;j<29;j++){
  let x=wrap(j*101-492*t,1130)-65
  if(abs(x-495)<126)continue
  at(x,414+12*sin(j*6),.62+.36*sin(51*j),.21)
  g.globalAlpha=1-step(.3,.79,light)
  line('#b37038','0 0V-63',3)
  for(let k=0;k<5;k++)O(k%2?honey:cream,k%2?4:-4,-41-6*k,3,10,k%2?.46:-.46)
  up()
 }
 let road=col('#a1785e','#835460','#1d253b')
 P(road,'467 337H525L740 517H227Z')
 for(let j=0;j<4;j++){
  let u=1-wrap(j*.25+t*.7,1)
  R(cream,494-u*3,337+u*u*136,2+6*u,1+17*u)
 }
 for(let side of [-1,1]){
  at(500,365,side,0,1)
  for(let j=0;j<10;j++){
   let x=wrap(137*j-t*114,561)+57,y=(x-57)*.25
   at(x,y,.35+x/570)
   R(col('#765734','#844635','#101d35'),-6,-37,12,55);R('#ffd68099',-5,-36,4,40)
   up()
  }
  line('#4c302882','57 -9L520 71M60 -5L501 101',2)
  up()
 }
 if(light>.61){
  let x=524+10*sin(t*.6)
  for(let d of [-1,1]){glow(x+d*20,361,40,'#fff0ad8c');O(milk,x+d*20,361,6,4)}
 }
 let pole=wrap(540*t+180,2650)-225
 up()
 if(pole<1180){at(pole,425,.89,.05);g.globalAlpha=1-step(0,.65,homeward);R('#4b3437',-10,-475,20,476);R('#987352',-8,-469,3,465);R(ink,-84,-312,168,12)
 for(let i of [-1,1])R(ink,i*63-6,-329,12,26,4);up()}
}
function cabin(){
 R(grad(0,0,0,850,ink,plum,brown),0,0,1000,900)
 P(grad(0,0,0,92,'#4a2931','#754332','#c87641'),'-5 0H1005V109Q460 37 -5 114Z')
 for(let j=0;j<4;j++)line('#ebac693b','0 '+(15+j*15)+'q480 -72 1000 -3',2)
 P(ink,'-5 122Q500 21 1005 122V550H-5Z')
 for(let s of [-1,1]){
  at(500,0,s,0,1)
  P(grad(320,0,465,0,'#652f32','#cd7647','#e69a57','#643237'),'296 71Q389 63 423 103L515 387V499H381L352 238Z',ink,9)
  line('#ffdb82','321 85L402 467',7)
  P('#663738','380 77L427 86L510 313V365Z')
  R(brown,386,402,155,142,18,ink,6);R('#e99457',391,408,145,16,7)
  R('#bcd5b8',417,384,14,28,6,ink,4);R('#ebd9a9',411,378,26,11,5,ink,4)
  up()
 }
 P('#9c5638','0 379Q515 360 1000 381V518H0Z',ink,7)
 line('#ef9c55','24 390Q452 366 990 392',9)
 for(let j=0;j<22;j++)R('#461d26',j*36+103,398,26,8,4)
 // Rolled piping, fitted panels and the double row of stitching.
 P(grad(0,389,0,816,'#81b7a0','#337872','#204953','#163343'),'0 442Q24 394 117 391Q505 370 907 392Q975 394 1000 448V835H0Z',ink,8)
 line('#fac882','8 440Q24 400 117 397Q505 376 907 398Q975 400 995 446',5)
 for(let j=0;j<14;j++){
  let x=24+68*j
  R(grad(x,0,x+66,0,'#1223378c','#78bbb333','#306d6e44','#10203265'),x,449,66,330,23)
  R('#ace3c637',x+4,464,3,301,1)
 }
 R(grad(0,739,0,888,'#102739','#407b74','#60a091','#134048'),0,743,1000,182)
 line('#abd5ac','0 785Q495 756 1000 785',4)
 line('#122737','500 390V746L495 758L500 918',12)
 line('#94c4a8','491 396V738M492 775V900',3)
 g.setLineDash([7,7]);line('#fee2a5','479 403V738M521 403V738M479 781V900M521 781V900',2.4);g.setLineDash([])
}
let room
function interior(){
 if(!room)room=canvas(1200,1080,()=>{
  g.scale(1.2,1.2);cabin()
  g.globalCompositeOperation='destination-out'
  P('black','144 358L202 124Q206 101 246 97Q497 64 755 97Q790 101 798 124L853 358Q500 340 144 358Z')
  P('black','0 139L69 109L125 369L0 389ZM1000 139L931 109L875 369L1000 389Z')
 })
 g.drawImage(room,0,0,1000,900)
}
function mirror(t,look){
 at(500,88,1,-.016)
 R(ink,-16,-122,32,121,9);R('#96674a',-10,-86,7,82)
 R('#180f1c70',-161,-41,326,107,32)
 R(ink,-166,-53,332,108,33,'#c68252',5)
 R(grad(0,-50,0,44,'#452839','#be6743','#ffc47f'),-152,-41,304,83,25,'#87aba0',4)
 at();g.clip()
 for(let i of [-1,1]){
  let x=i*52
  O('#643139',x,1,41,28)
  O('#f5cf94',x,6,36,22)
  let a=13*look+5*sin(t*.37)
  O(ink,x+a,5+7*abs(look),12,16);O(milk,x+5+a,1+7*abs(look),3)
  at(x,-23,1,.11*i);line(ink,'-37 4Q4 -9 35 1',10);up()
 }
 P('#fff9dc46','-162 46L-88 -52H-47L-127 47ZM76 55L144 -48H158L101 55Z')
 up();up()
}
// Sunlit coat, half tone, shade, shirt, stripe.
const coats=[
 ['#ffc061','#e56b27','#903622','#0d706d','#94d3ab'],
 ['#fff5b1','#ffdc6c','#cd7334','#dd412b','#ffd267'],
 ['#fff0d8','#dfb6a6','#a95f56','#415985','#ffdc78'],
 ['#dfa86a','#a75631','#613031','#ce4429','#ffe594'],
 ['#bbc4bc','#748891','#384253','#f69a36','#843837'],
 ['#ffc679','#e68445','#a14231','#43588a','#b9ddd4'],
 ['#fff7da','#ffdfaa','#c18053','#368768','#ffe6a8'],
 ['#ecc091','#bb7551','#773c33','#c94239','#ffbd5a']
]
function ear(i,s,r){
 let [a,b,c]=coats[i]
 at(s*86,-76,s,r*s,1)
 if(i===2){
  P(grad(0,-136,0,28,a,b),' -39 23C-48 -34 -33 -152 8 -150C67 -142 31 -43 34 21Z',ink,5)
  O('#de8274',1,-66,21,66,.12);line('#ffb192','-10 -76Q-3 -133 8 -118',7)
 }else if(i===0||i===5){
  P(i===0?ink:b,'-65 -8Q-20 -69 39 -94Q56 -26 41 51Z',ink,5)
  P(i===0?b:a,'-64 -3L17 -68L42 -9L40 47Z')
  P(i===0?brown:'#cc5e4f','-25 -16L27 -62L33 12Z')
  P(cream,'-21 -13L9 -28L6 -18L23 -19L10 2Z')
 }else if(i===6){
  P('#ce8266','-12 0Q24 -23 89 16Q73 84 -12 24Z',ink,5)
  P('#83414a','9 17Q40 9 71 21Q42 45 9 17')
 }else if(i!==1){
  if(i===7)g.translate(16,26)
  O(c,0,0,52,52,0,ink,6);O(i===4?cream:b,-2,-2,46,45);O(i===4?ink:'#77393b',1,1,31,32)
  line('#f6a873','1 -22Q24 -16 23 4',5)
 }
 up()
}
const heads=new Map()
function coat(i){
 if(!heads.has(i))heads.set(i,canvas(534,634,()=>{
  g.translate(267,385);g.scale(1.46,1.46)
  let [a,b,c]=coats[i],f=grad(-107,-108,86,113,a,b,b,c)
  let round='-135 5C-135 -87 -66 -126 4 -123Q126 -125 134 -12C162 66 91 119 1 119C-88 120 -149 78 -135 5Z'
  let d=i===0||i===4?'-127 0C-119 -92 -66 -123 4 -127Q110 -128 127 -2L151 14L140 24L158 35Q130 87 69 98Q0 144 -68 98Q-128 85 -158 35L-137 26L-151 16Z':round
  P(f,d,ink,5)
  at();g.clip(path(d))
  O('#ffd78928',-57,-74,153,129)
  let random=rand(32+i)
  for(let j=0;j<230;j++){
   let x=random()*263-132,y=random()*226-118
   stroke(j%3?'#fff2b138':'#56263c25',1+random()*2,x,y,x+x*.06,y+3+random()*6)
  }
  if(i===0||i===4){
   P(grad(0,-36,0,105,milk,'#ffd69c','#f2a870'),'-166 -21Q-104 24 -74 11Q-19 -11 0 34Q34 -9 94 16L149 -10L171 63L-1 160L-164 67Z')
   P('#ffebba','-22 44L-4 -54L8 -34L25 47Z')
  }
  if(i===4){
   for(let s of [-1,1]){
    at(0,0,s,0,1)
    P(ink,'10 8Q45 -49 101 -29L154 2L139 53Q71 83 10 8')
    line(milk,'24 -24Q59 -57 99 -39',13);up()
   }
  }
  if(i===5){
   for(let j of [-1,0,1]){at(39*j,-124,1,.17*j);P(c,'-16 -3Q-7 84 14 0Z');up()}
   for(let j of [-1,1]){at(0,0,j,0,1);P(c,'144 -9L87 8L151 17ZM143 24L99 35L135 50Z');up()}
   P('#ffe8c1','-75 125Q-57 13 0 23T70 126Z')
  }
  if(i===6)O('#cd835d',0,18,107,106)
  line('#fff2ad8a','-127 -9Q-123 -102 -15 -115',8)
  up()
  if(i===6){
   for(let k=0;k<9;k++){
    let u=PI*(1+k/8)
    O(k<5?a:b,106*cos(u),-5+105*sin(u),38,36,0,'#d798656b',2)
   }
   for(let k=0;k<5;k++){O(milk,(k-2)*36,-73,29,23);at((k-2)*36,-72);line('#d99162','-8 0q12 -10 15 1',3);up()}
  }else{
   P(b,'-34 -111Q-22 -126 -40 -138Q-6 -144 2 -126Q8 -141 32 -140L19 -110',ink,4)
   P(b,'-38 -109Q0 -133 29 -111L2 -90Z')
   line(a,'-24 -132L-9 -120M5 -118L18 -132',5)
  }
  for(let s of [-1,1]){
   at(0,0,s,0,1)
   if(i!==4)O(i===3?'#eb7757a8':'#ee826299',84,33,23,11,-.12)
   for(let k=0;k<3;k++)O(i===4?cream:c,75+k*9,33+k%2*5,2)
   if(i===5||i===7||i===2)line(ink,'89 33l63 -9M90 40l65 8M86 49l56 17',2.8)
   up()
  }
  if(i===1){
   P(clay,'-62 33Q0 18 61 32Q31 75 -23 64Q-51 55 -62 33',ink,4)
   P(grad(0,12,0,51,honey,'#ff802e'),'-67 36Q-62 25 -36 21Q0 -4 35 22Q68 24 69 36Q7 53 -67 36Z',ink,4)
   line('#ffdb65','-36 27Q-20 14 3 16',5)
   for(let j of [-15,15])O(brown,j,23,4,2)
  }else{
   let size=i===7?1.16:i===3?1.14:.94
   at(0,38,size)
   for(let j of [-1,1])O(i===4?milk:'#ffdfae',j*21,12,32,25)
   line(ink,'-17 21Q-10 26 0 17Q10 26 17 21M0 1V17',3.4)
   if(i===2)R(milk,-7,22,14,12,3,ink,2)
   at(0,-6,i===2||i===5?.68:1)
   P(i===2||i===5?'#a24846':ink,'-24 -4Q-22 -17 0 -16Q37 -16 20 3Q0 30 -24 -4')
   O('#fca98f',-9,-9,8,3,-.21);up();up()
  }
 }))
 g.drawImage(heads.get(i),-267/1.46,-385/1.46,534/1.46,634/1.46)
}
function face(i,x,y,r,shut,dx,dy,time,swivel){
 at(x,y,1,r)
 for(let s of [-1,1])ear(i,s,(i===2?.17:.05)+swivel*(s>0?.34:-.28)+.03*sin(time*3+s))
 coat(i)
 for(let s of [-1,1]){
  at(s*(i===1?52:55),i===6?10:-1)
  let scale=1-shut
  if(scale>.11){
   at(0,0,1,0,scale)
   O(milk,0,0,22,28,0,ink,3.6)
   O(ink,dx,dy+1,14,21);O('#86523b',dx,dy+5,10,13)
   O('#1e1d2b',dx,dy,10,15);O(milk,dx-5,dy-9,5);O(cream,dx+5,dy+1,2)
   up()
  }
  if(shut>.42)line(i===4?cream:ink,'-21 -4Q0 14 21 -4',7)
  at(0,-39-abs(dx)*.48,.96,s*.18+shut*s*.16)
  if(i!==6)line(i===4?milk:ink,'-13 0Q-2 -5 13 -1',4.7)
  up();up()
 }
 up()
}
function paw(i,x,y,z,r=0,finger=false){
 at(x,y,z,r)
 let [a,b,c]=coats[i]
 if(finger){
  P(grad(0,-26,0,22,a,b),'-18 -10Q-8 -24 11 -22H67Q83 -10 67 -4L23 -2Q42 23 8 26H-7Q-29 18 -18 -10Z',ink,4)
  line(c,'17 4l12 1M16 13l9 3',3)
 }else{
  O(b,0,0,31,25,-.2,ink,4)
  line(c,'6 -19Q12 -10 10 -3M17 -16L21 -7',3)
  line(a,'-18 -11L-4 -17',4)
 }
 up()
}
function body(i,side,lean,lift){
 let [a,b,c,shirt,stripe]=coats[i]
 at(side?686:314,0,side?-1:1,0,1)
 O('#0e122567',0,765,185,43)
 for(let s of [-1,1]){
  at(s*63,741,1,s*.13)
  R('#344766',-56,-70,113,139,44,ink,5)
  line('#f1b774','-45 -26Q-51 8 -32 34',3)
  if(lift&&s===1){up();continue}
  O('#24364c',0,63,49,31,0,ink,5)
  R(stripe,-41,34,84,37,12,ink,4)
  R(milk,-41,45,83,6)
  up()
 }
 at(0,722,1,.29*lean)
 P(grad(-120,-220,76,10,shirt,shirt,ink),'-120 -5Q-120 -168 -68 -202L58 -202Q151 -188 136 -107L104 -99L123 3Q-11 36 -120 -5Z',ink,6)
 at();g.clip(path('-120 -5Q-120 -168 -68 -202L58 -202Q151 -188 136 -107L104 -99L123 3Q-11 36 -120 -5Z'))
 for(let j=0;j<4;j++)line(stripe,'-129 '+(-164+41*j)+'q144 32 276 0',11)
 up()
 O(b,0,-181,68,52,0,ink,5);line(stripe,'-71 -186Q-10 -109 68 -181',13)
 up()
 // The lap and diagonal portions meet at a fixed buckle even as the body settles.
 at(0,0,1,0,1)
 let pathX=-103+59*lean
 stroke(ink,47,-208,453,pathX,638,111,729)
 stroke('#374753',37,-208,453,pathX,638,111,729)
 stroke('#86918c',3,-219,462,pathX,650,105,741)
 up()
 line(ink,'-128 697Q21 754 130 722',39)
 line('#3d504f','-128 697Q21 754 130 722',28)
 at(112,726,1,.18);R('#cbbaa0',-27,-22,54,44,6,ink,5);R(red,-17,-14,36,17,4,ink,2);up()
 stroke(ink,64,-104,594,-159,673,-90,692);stroke(b,54,-104,594,-159,673,-90,692)
 stroke(ink,65,-77+39*lean,577,-104,600)
 stroke(shirt,57,-77+39*lean,577,-104,600)
 paw(i,-82,691,1,.18)
 up()
}
function arm(i,x,y,a,b,c,d){
 let [light,fur,,shirt,stripe]=coats[i]
 stroke(ink,57,x,y,a,b,c,d);stroke(fur,48,x,y,a,b,c,d)
 stroke(light,6,x,y-15,a,b-15,c,d-15)
 let tx=mix(x,a,.54),ty=mix(y,b,.54)
 stroke(ink,66,x,y,tx,ty);stroke(shirt,57,x,y,tx,ty)
 at(tx,ty,1,Math.atan2(b-y,a-x));line(stripe,'-5 -26V26',9);up()
}
function elbow(i,u){
 let x=441+68*u,y=645-17*u
 stroke(ink,63,412,590,x,y);stroke(coats[i][1],54,412,590,x,y)
 stroke(ink,58,x,y,405,687);stroke(coats[i][1],49,x,y,405,687)
 stroke(coats[i][0],6,415,575,x+7,y-28)
 stroke(ink,73,406,580,mix(x,406,.54),mix(y,580,.54))
 stroke(coats[i][3],64,406,580,mix(x,406,.54),mix(y,580,.54))
 paw(i,404,685,1,-.18)
}
function normal(i){arm(i,413,586,461,645,395,702);paw(i,395,702,1,-.24)}
function object(k,u,t,i){
 let arc=sin(u*PI),x=392+135*u,y=696-58*u-49*arc
 if(k===0){elbow(i,u);return}
 if(k===1||k===3||k===9||k===10)normal(i)
 if(k===1){
  at(376,789,1,.05+1.21*u)
  R('#455579',-44,-131,87,151,34,ink,6)
  at(0,-126,1,.45*arc+.14*sin(9*t)*u)
  R(milk,-34,-60,76,86,27,ink,5)
  for(let j=0;j<3;j++)R(j===1?sea:red,-33,-25+j*12,74,8)
  O(red,4,-53,33,19,0,ink,4);up();up();return
 }
 if(k===2){
  x=396+55*u;y=679-224*u
  arm(i,419,593,x-42,678,x,y);paw(i,x,y,.82,-.15,true);return
 }
 if(k===3){
  at(395+151*u,780-11*arc,1,.04+u*1.2)
  P(red,'-53 -14H40L67 0L40 14H-53Z',ink,4)
  R('#ff9570',-40,-13,67,26,2)
  for(let q of [-35,21])R(clay,q,-13,6,26)
  O(clay,-5,6*sin(9*u),13,6);line(cream,'-24 -10H14',2);up();return
 }
 if(k===9){
  at(426+116*u,660-54*arc,.73,-.25+.46*u)
  g.globalAlpha=.58
  P(deep,'-43 75Q-53 31 -26 14Q-80 -96 -56 -95Q-45 -102 -6 -11Q13 -116 31 -91L18 -7Q80 -38 66 -6L27 25L4 81Z')
  up();return
 }
 if(k===10){
  at(349+270*u,653+86*u-106*arc,1,-.3+.61*u)
  P(milk,'-87 -29L100 0L-33 33L-26 7L-64 6Z',ink,4)
  P('#8abbbe','-26 7L100 0L-33 33L-3 13Z',ink,3)
  line(red,'-71 -21L24 -5',4);up();return
 }
 if(k===4){x+=24*u;y-=18*u}
 if(k===7){x-=17*u;y-=76*u}
 arm(i,407,590,458,684,x-19,y+19)
 at(x,y,1,-.24*arc)
 if(k===4){
  P(grad(-44,0,42,0,cream,'#57c6c6',sea),'-47 -73H46L37 59H-35Z',ink,5)
  line(milk,'-15 -66L-22 -116H-51',11)
  R(cream,-53,-83,106,17,6,ink,4)
  R(red,-42,-33,83,44);gleam(3,-11,19)
  for(let j=0;j<5;j++)O('#b7fcff',25+9*cos(j*2),j*17-54+u*7,3,6)
 }else if(k===5){
  P('#f8b752','-22 17L-26 -49L-14 -43L-4 -51L7 -45L22 -51L36 -46V16Z',brown,4)
  line(cream,'-19 -32V7H25',4)
  for(let a=0;a<3;a++)for(let b=0;b<2;b++)O('#ae6029',a*17-11,b*18-28,3)
 }else if(k===6||k===12){
  let w=E(u*1.34),map=k===12
  at(-35*u,9,.8+.2*u,.1-.18*u)
  for(let s of [-1,1]){
   at(0,0,s<0?-1:.08+.92*w,-s*.05,1)
   P(milk,'0 -118L117 -131V23L0 36Z',ink,4)
   if(map){
    P('#8dad69','4 -115L110 -125L94 -91L53 -71L31 -23L6 -45Z')
    line(sea,'110 -94Q63 -35 82 -11L99 15',9);line(red,'7 -20L59 -68L105 -49',5)
    P(honey,'40 -17H63L51 16Z',ink,3)
   }else{
    R(s<0?red:pine,6,-111,104,86,0,ink,3)
    P(honey,'10 -66L42 -74L25 -107L61 -85L91 -104L82 -74L106 -54L72 -51L66 -28L44 -47L14 -39Z')
    O(milk,55,-71,23,17,0,ink);O(ink,61,-71,6)
    for(let j of [0,1])R(j?sea:clay,8+j*53,-16,45,33,1,ink)
   }
   up()
  }
  up()
 }else if(k===7){
  for(let j=0;j<3;j++){
   let q=sin(6*t+j)*16
   stroke('#fffad2d9',7-j,-62,-43+j*11,32,q-96,133,q+28,203*u,-24+j*12)
   let a=wrap(t*1.28+j*.28,1)
   if(a<u){at(20+a*153,-34+q+j*8,.8+a,t*3);gleam(0,0,7);up()}
  }
 }else if(k===8){
  let h=113*sin(t*4)*(.42+.58*arc)
  stroke(ink,10,0,0,0,51,h,100);stroke(cream,6,0,0,0,51,h,100)
  at(h,100,1,-h/108);R(red,-5,-4,10,26,3,ink,2);up()
 }else if(k===11){
  stroke(ink,10,-117,34,-82,180,55,144,13,-23)
  stroke(cream,6,-117,34,-82,180,55,144,13,-23)
  R(milk,6,-52,14,56,6,ink,3);O(milk,11,-48,22,17,.28,ink,4);O(ink,21,-50,8,11)
 }else if(k===13){
  line('#578b3f','0 18Q-4 -70 20 -93',7)
  for(let j=0;j<29;j++){
   let a=j*T/29
   stroke(cream,2,20,-93,20+32*sin(a),-93+32*cos(a))
   O(milk,20+32*sin(a),-93+32*cos(a),6,5)
  }
  O(honey,20,-93,9)
  let drift=E((u-.42)*1.8)
  at(43+70*drift,-121-drift*52-13*sin(5*drift),1,drift)
  line(cream,'0 0V23M-10 -6L0 1L10 -6M0 0V-9',3);up()
 }
 up();paw(i,x-17,y+22,.87,-.24)
 if(k===5&&u>.6){O(honey,500,777,6,4);O(cream,508,781,2)}
}

function wool(w,side){
 if(w<=0)return
 at(side?1000:0,1034-375*w,side?-1:1,0,1)
 let d='161 -31Q321 -54 491 -12L562 -5L585 237H133Z'
 P(grad(0,-42,0,238,'#dd673d','#a73339','#551d39'),d,ink,6)
 g.clip(path(d))
 for(let j=0;j<25;j++)line('#ffb26a38',(145+j*19)+' -30q-33 85 -4 258',7)
 for(let y of [57,156]){
  at(110,y);line('#f6bc67','0 0Q195 -21 489 19',22)
  for(let j=0;j<21;j++){at(j*25,15*(j/20)**2);P(plum,'-8 0L0 -10L8 0L0 10Z');up()}
  up()
 }
 line(plum,'140 -26Q380 -46 581 8',26);line('#e27a50','140 -29Q380 -49 581 5',15);up()
}
function riders(x,v){
 let {t,u,k,side,lean,sleep,glance,upLook,blanket,still}=v
 let i=x[2+side],j=x[3-side]
 for(let a of [0,1])body(x[2+a],a,a===side?lean:0,a===side&&k===1&&u>0)
 at(side?1000:0,0,side?-1:1,0,1)
 if(k===14){
  let push=step(.33,1,u)
  at(1000,0,-1,0,1);elbow(j,1-push);up()
  let h=400+60*step(0,.33,u)+68*push,y=640+17*push
  arm(i,404,581,401,664,h-60,y);paw(i,h-60,y,.8,-.04,true)
 }else{
  at(1000,0,-1,0,1);normal(j);up()
  if(!u)normal(i)
 }
 up()
 let bounce=still?0:1.65*sin(t*4.4)+.7*sin(t*8)
 for(let a of [side,1-side]){
  let active=a===side,dir=a?-1:1,l=active?lean:0,h=x[2+a]
  let blink=still?0:1-step(0,.107,abs(wrap(t+1.57*a,5.4)-3.86))
  let px=(a?686:314)+dir*(active?162*l:-22*lean),py=436+bounce+(active?101*l:-9*lean)
  let check=active?0:step(.22,.74,u)*(1-sleep)
  face(h,px,py,dir*(.66*l+(active?-.034:.04)*check),
   max(blink,active?sleep:0),dir*(active?1.1*u:glance*7+check*4),active?2*sleep:glance*6-upLook*7+check*2,still?0:t,(active?l:.4*check))
 }
 if(k!==14&&u>0){
  at(side?1000:0,0,side?-1:1,0,1)
  object(k,u,t,i)
  up()
 }
 wool(blanket,side)
}
function foreground(){
 for(let s of [-1,1]){
  at(500,0,s,0,1)
  P(grad(348,0,542,0,'#b5643b','#61303a','#231c30'),'305 930Q299 831 366 794L428 767L493 793L523 936Z',ink,7)
  line('#efaa595c','312 911Q320 821 399 796',8)
  if(s===1){
   P(ink,'514 309Q392 324 399 471Q372 474 382 548L397 561Q379 734 514 796Z')
   for(let j=0;j<8;j++)O(j%2?'#372133':'#402432',455+29*cos(j*1.3),392+46*j,63,73)
   line('#b25a36','414 395Q415 361 451 357M394 489L393 519M396 635Q388 664 419 702',6)
  }else{
   P('#4e282b','509 323Q374 345 398 541Q359 547 386 610Q400 630 415 618L438 751L518 779Z',ink,8)
   P('#261d2c','524 301Q370 330 382 458L363 491L387 483L374 535L430 518L448 597L442 635L515 700Z')
   line('#ffb34e99','389 426Q391 367 456 329M381 558Q374 587 397 606',7)
  }
  P('#22313c','253 930Q264 850 319 842L536 802V932Z',ink,7)
  line('#e07f496e','266 901Q277 857 320 857L532 818',6)
  up()
 }
}
function lightPass(v){
 let {t,light,homeward}=v,day=1-step(.44,.93,light)
 if(day>0){
  at();g.globalAlpha=day
  g.globalCompositeOperation='screen'
  P(grad(100,337,810,672,'#ffde784b','#ffbc4e2d','#ffbe4e02'),'-12 145L1011 539V749L-12 424Z')
  glow(56,291,370,'#ffaf455c')
  for(let n=0;n<46;n++){
   let x=n*73%821+6*sin(t+n),y=243+x*.34+wrap(n*41+5*t,154)
   O('#ffec9ba1',x,y,.8+1.4*sin(n*21)**2)
  }
  up()
  at();g.globalAlpha=day*.48
  let x=wrap(t*1370+1706,6500)-500
  if(x<1380){
   at(x,0,1,.21);R(grad(-109,0,109,0,'#251c4000','#24233ba1','#251c4000'),-109,-400,218,1500);up()
  }
  up()
 }
 if(light>0){
  at();g.globalAlpha=light
  R(grad(0,10,0,880,'#58246124','#bd483a4b','#ec59151a'),0,0,1000,900);up()
  let night=step(.43,.96,light)
  at();g.globalAlpha=.74*night;g.globalCompositeOperation='multiply'
  R(grad(20,0,0,900,'#142652','#476095','#192b63'),0,0,1000,900)
  up()
  at();g.globalAlpha=night;g.globalCompositeOperation='screen'
  R(grad(0,0,0,900,'#05133254','#17215024','#fe772119'),0,0,1000,900)
  glow(500,676,382,'#ff943426')
  let q=wrap(t*.212,1)
  g.globalAlpha*=(1-homeward)*.56
  glow(mix(-318,1510,q),95,439,'#ffeabc7f')
  glow(mix(-430,1400,q),103,353,'#ffd69055')
  up()
  if(homeward){
   let x=1230-643*homeward+53*.83,y=390-61-80*.83
   at();g.globalAlpha=step(.72,.97,homeward)
   glow(x,y,116,'#ffac4385');glow(x,y,34,'#ffcf60dd')
   R('#fff1b4',x-5,y-9,10,18,3);up()
  }
 }
}
function frame(ctx,w,h,draw){
 use(ctx,()=>{
  let a=ctx.canvas.width,b=ctx.canvas.height,z=min(a/w,b/h)
  g.setTransform(1,0,0,1,0,0);R(deep,0,0,a,b)
  at((a-z*w)/2,(b-z*h)/2,z);R(deep,0,0,w,h);g.clip()
  draw();tooth(w,h);up()
 })
}
function bag(n){
 at(421,882,.88,.09)
 P('#8f4830','-60 -26L-42 -46H39L58 -23L30 35H-41Z',ink,4)
 for(let k=0;k<n;k++){
  at(k*27-29,-27,1,(k-1)*.23)
  R(honey,-21,-36,44,53,7,brown,4)
  for(let j=0;j<6;j++)O(brown,j%2*16-8,-26+floor(j/2)*12,2.6)
  up()
 }
 P('#e89a51','-59 -29L-47 -18L-33 -26L-13 -17L14 -23L27 -17L59 -29L47 43H-47Z',brown,4)
 line(cream,'-49 -5H49M-48 3H47',4)
 if(!n)for(let j=0;j<7;j++)O(honey,60+15*j,-22+14*sin(4*j),2+j%4)
 up()
}
function scene(x,v){
 at();R(deep,0,0,1000,900);g.clip()
 landscape(v.t,v.light,v.homeward,v.land)
 interior();riders(x,v);bag(max(0,min(3-x[7],6-x[4])));foreground()
 mirror(v.t,(v.side?1:-1)*v.look)
 lightPass(v);up()
}
function view(x,time,elapsed,film=false){
 let [,l,a,b,n,k]=x,side=actor(x),d=x[8]
 let sunset=film?step(6.45,10.28,time):d?step(5.4,10.8,time):0
 let light=mix((n-1)*.074,1,sunset)
 let night=d||film,rest=night?(film?(time-8.08)/3.79:(time-8.12)/7.9):-1
 let lean=.29*step(0,.32,rest)-.093*step(.32,.42,rest)+.803*step(.416,1,rest)
 let sleep=step(-.08,.1,rest)*.78-step(.25,.34,rest)*.38+.6*step(.34,.56,rest)
 let glance=step(.95,1.11,rest)-step(1.21,1.33,rest)
 let upLook=step(1.28,1.39,rest)-step(1.52,1.68,rest)
 let end=night?step(film?14.85:27,film?16.35:31.9,time):0
 let stop=film?14.85:27,slow=night?max(0,time-stop):0,road=elapsed-slow+1.55*(1-exp(-slow/1.55))
 let u=step(.48,4.12,time)
 if(k===14)u=step(.97,3.74,time)
 if(night){
  if(k===14&&time>=6.9){k=0;u=0}
  else if(k!==14)u*=1-step(5.69,7.39,time)
 }
 let t=film?road:road+(n-1)*8
 let pos=wrap(road+.06,24),id=[3,0,1,2][(floor(pos/6)+n-1)%4]
 let horse=voice(x)===0
 let land=film?{id:horse?3:0,x:1420-(horse?406:196)*time}:{id:horse&&road<5?3:id,x:1490-352*(pos%6)}
 if(!film&&d&&time>10)land.x=-500
 if(!film&&id===2)land.x=-500
 return {t,light,land,side,k,u,lean,sleep,glance,upLook,still:rest>=.95,homeward:end,blanket:x[9]?step(film?14.48:21.5,film?15.48:23.22,time):0,
 look:film?step(1,2,time)-step(3.1,3.9,time):step(1.9,3,time)-step(4,5,time)}
}
function poster(l){
 at(0,-68,1.2)
 let v=view(sample,4.15,4.15);v.u=.76;v.land.x=-500;v.t=1.2;v.look=0
 g.translate(0,-125);scene(sample,v);up()
}
function movie(ctx,t,x){
 let l=x[1],wide=ctx.canvas.width>ctx.canvas.height
 if(wide)return frame(ctx,1200,630,()=>{
  poster(l)
  R(grad(0,0,0,161,'#10182bea','#182739bf','#18273900'),0,0,1200,161)
  text(tr(l,'title'),600,59,96,1100,cream,true)
 })
 frame(ctx,1000,1250,()=>{
  let v=view(x,t,t,true)
  R(grad(0,0,0,1250,tint('#774031','#17182c',v.light),tint('#184947','#10172d',v.light)),0,0,1000,1250)
  at(0,128);scene(x,v);up()
  text(t<8?tr(l,'title'):'',500,63,67,925,cream,true)
  if(t>=1.13&&t<5.65)rows(tr(l,'front',{line:tr(l,'v'+voice(x))}),500,1089,43,922,milk)
  if(t>=3.96&&t<7.78)rows(x[6]||tr(l,'m'+x[5]),500,1189,45,914,cream)
  if(t>16.65){at();g.globalAlpha=step(16.65,17.18,t);text(tr(l,'last'),500,1133,89,929,cream,true);up()}
 })
}
// Six fixed lines per language, synthesized offline with Kokoro-82M.
// No caption or link goes to a speech service. The road and radio are made here.
const voices=[
 [
  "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"
 ],
 [
  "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"
 ]
]
const rate=48000,decoded=new Map()
function speaking(x){
 let l=x[1],j=voice(x),key=l*6+j
 if(!decoded.has(key)){
  let read=new Promise((resolve,reject)=>{
   let a=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,rate)
   let bytes=Uint8Array.from(atob(voices[l][j]),v=>v.charCodeAt(0))
   a.decodeAudioData(bytes.buffer,resolve,reject)?.then(resolve,reject)
  })
  let timer,limit=new Promise(resolve=>{timer=setTimeout(()=>resolve(null),2500)})
  decoded.set(key,Promise.race([read,limit]).catch(()=>null).then(b=>{
   clearTimeout(timer)
   if(!b?.length){decoded.delete(key);return null}
   return b
  }))
 }
 return decoded.get(key)
}
function buffer(n){return new AudioBuffer({length:round(rate*n),numberOfChannels:1,sampleRate:rate})}
function roadAudio(n,film,night){
 let b=buffer(n),a=b.getChannelData(0),random=rand(412),wheel=0,slow=0,air=0,hiss=0,phase=0
 for(let i=0;i<a.length;i++){
  let t=i/rate,z=random()*2-1
  let dusk=film?step(6.6,10,t):night?step(6,12,t):.05
  let stop=film?step(14.85,seconds,t):night?step(27,32,t):0
  wheel+=.13*(z-wheel);slow+=.022*(wheel-slow)
  air+=.042*(random()*2-1-air);hiss+=.35*(z-hiss)
  let pass=sin(t*2.1)+.4*sin(3.19*t)
  phase+=T*(71+1.4*pass-31*stop)/rate
  a[i]=(.17*wheel+.37*slow+(.13+.04*pass)*air+.014*sin(phase)+.006*sin(phase*2.02)+
   (.019+.013*dusk)*(hiss-wheel)*(.7+.27*sin(5*t)))*(1-.84*stop)*min(1,i/500,(a.length-i)/2900)
 }
 function put(t,d,fn){
  for(let j=round(t*rate),k=0;k<d*rate&&j+k<a.length;k++)a[j+k]+=fn(k/rate,k/(d*rate)) * min(1,k/45,(d*rate-k)/182)
 }
 for(let j=0;j<6;j++){
  let f=j%2?715:1042
  put((night||film?n-3.18:1.1)+.425*j,.086,(s,u)=>.134*exp(-10*u)*(sin(T*f*s)+.44*sin(1390*s)+random()-.5))
 }
 // A few bars through a small dashboard speaker, lost again between stations.
 for(let [j,h] of [[0,330],[.86,392],[1.32,494],[2.3,440],[2.91,330],[4.32,294],[5.44,247],[6.1,330]]){
  for(let m=0;m<(night&&!film?3:1);m++){
   put((film?7.16:night?9:2)+j+m*7.01,1.25,(s,u)=>{
    let phase=T*s*h+.07*sin(30*s)
    return ((film||night) ? .034 : .015)*exp(-4*u)*min(1,s*25)*(sin(phase)+.34*sin(phase*2)+.27*sin(phase*.5))
   })
  }
 }
 return b
}
async function score(x){
 let speech=await speaking(x),b=roadAudio(seconds,true,true)
 if(!speech)return b
 let a=b.getChannelData(0),v=speech.getChannelData(0)
 for(let i=0,j=round(1.13*rate);i<v.length&&i+j<a.length;i++){
  a[i+j]=.59*a[i+j]+.79*v[i]+(i>1760?.049*v[i-1760]:0)
 }
 return b
}
let ac,on=false,retry=false,bed,nightBed
function soundLabel(){
 S.textContent=L(retry?'retry':on?'on':'off')
 S.setAttribute('aria-pressed',String(on))
}
function hush(){let a=ac;ac=null;G.close(a);G.loud(false)}
function listen(fresh=false){
 hush()
 if(!on||away||job||paused||mode==='done')return
 let a,started=false,begin=clock,ending=mode==='dark',x=turn
 function fail(){
  if(a&&a!==ac)return
  hush();on=false;retry=true;soundLabel()
 }
 try{
  G.loud(true);a=ac=new(window.AudioContext||window.webkitAudioContext)()
  function state(){
   if(a!==ac)return
   if(a.state==='running'){started=true;retry=false;soundLabel()}
   else if(started||a.state==='closed'||a.state==='interrupted')fail()
  }
  a.onstatechange=state
  let ping=a.createBufferSource()
  ping.buffer=a.createBuffer(1,1,a.sampleRate);ping.connect(a.destination);ping.start()
  a.resume().then(state,fail)
  let r=a.createBufferSource()
  r.buffer=ending?(nightBed??=roadAudio(33,false,true)):(bed??=roadAudio(12,false,false))
  r.loop=!ending
  r.connect(a.destination)
  last=now()
  r.start(0,ending?min(32,begin):begin%12)
  let start=a.currentTime,full=fresh||calm.matches
  if((!ending||begin<7)&&(full||begin<7))speaking(x).then(b=>{
   if(!b||a!==ac||ending&&clock>=7)return
   let cue=start+(full?max(0,2.75-begin):2.75-begin)
   let when=max(a.currentTime+.01,cue),offset=full?0:when-cue
   if(offset>=b.duration)return
   let v=a.createBufferSource(),vol=a.createGain()
   v.buffer=b;vol.gain.value=.77;v.connect(vol);vol.connect(a.destination)
   v.start(when,offset)
  }).catch(()=>{})
  let t=a.currentTime
  state();setTimeout(()=>{if(a===ac&&(!started||a.currentTime<=t))fail()},1450)
 }catch{fail()}
}
S.onclick=()=>{
 if(away||job)return
 on=!on;retry=false
 if(on)listen(true);else hush()
 soundLabel()
}
const add=(p,tag,s='',id='')=>{let e=el(tag);e.textContent=s;if(id)e.id=id;p.append(e);return e},
 set=(s,t)=>$(s).textContent=t,show=(s,v=true)=>$(s).hidden=!v,
 row=p=>{let e=add(p,'div');e.className='row';return e},
 hint=(p,k)=>{let e=add(p,'p',L(k));e.className='hint';return e},
 button=(p,k,fn,style='',id=k)=>{
  let b=add(p,'button',L(k),id)
  b.type='button';b.className=style;b.onclick=()=>{if(!job&&!away)fn()};return b
 }
let turn,source,mode,here,clock=0,road=0,last=0,raf=0,paused=false,away=false,drag,phase=-1,
 job,file,prepared,coverTime=-1,decided=false,watching=false,dialogPause=false
const pair=()=>L('view',{a:L('a'+turn[2]),b:L('a'+turn[3])}),
 detail=()=>L('act',{side:L(actor(turn)?'right':'left'),animal:L('a'+turn[actor(turn)+2]),what:L('d'+turn[5])}),
 spoken=()=>L('front',{line:L('v'+voice(turn))}),
 passenger=side=>{
  let animal=L('a'+turn[2+side])
  return turn[2]===turn[3]?L('seat',{animal,side:L(side?'right':'left')}):animal
 },
 napLine=()=>L('doze',{animal:passenger(actor(turn))}),
 steady=()=>L('still',{animal:passenger(1-actor(turn))}),
 settled=()=>[napLine(),steady(),turn[9]?L('wool'):'',L('sixty')].filter(Boolean).join(' ')
function clearShare(){
 I.replaceChildren();B.hidden=true;B.value='';B.setAttribute('aria-label',L('copy'))
}
function changed(){
 file=prepared=null;clearShare();F.textContent=L('film')
 if(!$('#line'))set('#error','')
}
function title(k){
 set('h1',L(k));document.title=L(k)
}
function focusTop(){
 $('h1').focus({preventScroll:true});scrollTo(0,0)
}
function paintLabels(){
 document.documentElement.lang=lang?'es':'en'
 title('title');soundLabel();set('#home',L('home'));set('#again',L('again'))
 set('#pause',L(paused?'resume':'pause'));set('#send',L('send'))
}
function select(p,key,id,choices,value,fn){
 let wrap=add(p,'label',L(key)),e=add(wrap,'select','',id)
 for(let [k,n] of choices)e.add(new Option(L(k),String(n)))
 e.value=value;e.onchange=()=>fn(+e.value)
 return e
}
function ok(report=true){
 let s=$('#line')
 function problem(k){
  set('#error',L(k))
  if(s){
   s.setAttribute('aria-invalid','true')
   if(report)s.focus()
  }
  return false
 }
 if(s){
  if(s.value.length>2048)return problem('long')
  let text=clean(s.value)
  if(!good(text))return problem('long')
  if(harsh(text))return problem('kind')
  if(turn[6]!==text){changed();turn[6]=text}
 }
 if(!valid(turn))return problem('full')
 s?.removeAttribute('aria-invalid');set('#error','')
 return true
}
function send(){
 if(away||job||!ok())return
 clearShare()
 G.send(location.origin+'/es/backseat/you/#'+G.write(turn),{info:I,box:B})
}
$('#send').onclick=send
function begin(m,x){
 stop();hush();mode=m;turn=x.slice();lang=x[1];coverTime=-1;decided=!!x[9];phase=-1
 $('#more').before($('#error'))
 W.replaceChildren();M.replaceChildren();$('#speech').replaceChildren()
 document.body.classList.remove('blue','arrived');C.classList.remove('push')
 show('#tools',m==='make');show('#sound');show('#pause',!calm.matches);show('#again')
 changed();paintLabels();set('#bad','')
}
function maker(x,focus=true){
 begin('make',x)
 let start=x[4]===1,side=actor(x)
 if(start){
  let p=row(W);p.className='pair'
  for(let j=0;j<2;j++)select(p,j?'them':'me',j?'other':'me',Array.from({length:8},(_,a)=>['a'+a,a]),x[j+2],q=>{
   turn[j+2]=q;changed();replay()
  })
 }else add(W,'strong',L('your',{animal:L('a'+x[2+side])}))
 let choices=Array.from({length:14},(_,a)=>['m'+a,a])
 if(!start&&out(source))choices.splice(5,1)
 if(!start&&source[5]===0)choices.unshift(['m14',14])
 let p=row(W);p.className='choice'
 function cycle(d){
  menu.selectedIndex=wrap(menu.selectedIndex+d,choices.length);menu.onchange()
 }
 function arrow(k,n){
  let e=button(p,k,()=>cycle(n))
  e.setAttribute('aria-label',L(k));e.textContent=n<0?'‹':'›'
 }
 arrow('prev',-1)
 let menu=select(p,'which','gesture',choices,turn[5],v=>{
  turn[5]=v;turn[7]=(source?.[7]||0)+(v===5?1:0)
  changed();replay()
 })
 arrow('next',1)
 let line=add(add(W,'label',L('caption')),'input','','line')
 line.value=turn[6];line.dir='auto';line.autocomplete='off'
 let alert=$('#error')
 line.closest('label').after(alert)
 line.setAttribute('aria-describedby','error privacy')
 line.oninput=e=>{
  changed()
  if(!e.isComposing)ok(false)
 }
 line.oncompositionend=()=>line.oninput({})
 line.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();line.blur()}}
 hint(M,'privacy').id='privacy'
 if(x[4]===8)hint(M,'endNote')
 let r=row(M)
 if(!start)button(r,'back',()=>receive(source),'plain')
 button(r,x[4]===8?'watch':'dark',()=>{if(ok())night(turn,true)},'plain')
 button(r,'story',transcript,'plain')
 replay()
 if(focus)focusTop()
}
function reply(k=1){
 let a=turn.slice()
 a[4]++;a[5]=k;a[6]='';a[8]=+(a[4]===8);a[9]=0
 maker(a)
}
function receive(x,focus=true){
 source=x.slice()
 if(x[8]){night(x,false,focus);return}
 begin('got',x)
 let r=row(W)
 button(r,'reply',()=>reply(),'main')
 if(x[5]===0){
  button(r,'push',()=>reply(14));hint(W,'touch');C.classList.add('push')
 }
 if(out(x))hint(W,'empty')
 let q=row(M);button(q,'dark',()=>night(turn,false),'plain');button(q,'story',transcript,'plain')
 replay()
 if(focus)focusTop()
}
function night(x,own,focus=true){
 let a=x.slice();a[8]=1
 let from=mode==='got'||mode==='make'?min(5.4,clock):0
 paused=false;watching=own;begin('dark',a)
 button(row(M),'story',transcript,'plain')
 replay(from)
 if(focus)focusTop()
}
function endControls(){
 W.replaceChildren()
 if(phase===5&&!decided){
  let r=row(W)
  button(r,'cover',()=>decide(true),'plain')
  if(!calm.matches)button(r,'leave',()=>decide(false),'plain')
 }
 if(calm.matches&&phase<8){
  button(row(W),phase===5||phase===6?'porchStep':'more',()=>{
   let next=[7.2,10.65,11.48,16.05,17.25,19.5,21.5,31.9,32].find(t=>t>clock)
   clock=road=next
   tick(true)
   if(mode==='dark'){
    $('#step')?.focus({preventScroll:true})
    $('#step')?.scrollIntoView({block:'nearest'})
   }else focusTop()
  },'main','step')
 }
}
function decide(yes){
 turn[9]=+yes;decided=true;coverTime=yes?clock:-1;changed();endControls();draw()
 if(yes){
  set('#live',L('wool'))
  C.setAttribute('aria-label',pair()+' '+settled())
 }
 if(calm.matches)$('#step')?.focus({preventScroll:true})
}
function finish(){
 mode='done';stop();hush();clock=32;road=32
 document.body.classList.add('arrived')
 title('last');show('#pause',false);show('#again',false);show('#sound',false);show('#tools')
 set('#send',L('againNight'))
 W.replaceChildren();M.replaceChildren()
 let r=row(M)
 button(r,'travel',()=>night(turn,watching),'plain')
 if(watching)button(r,'change',()=>{let a=turn.slice();a[9]=0;a[8]=+(a[4]===8);maker(a)},'plain')
 button(r,'new',fresh,'plain')
 button(r,'story',transcript,'plain')
 if(turn[6])hint(M,'privacy')
 C.setAttribute('aria-label',[pair(),settled(),L('porch')].join(' '))
 set('#live',L('last'))
}
function describe(s){
 set('#live',s)
 C.setAttribute('aria-label',pair()+' '+s)
}
function transcript(){
 if(mode==='make'&&!ok())return
 let first=!$('#bigger')
 let a=[L('title'),pair(),L('outside'),detail(),turn[6]?iso(turn[6]):'',spoken()]
 if(mode==='done'||mode==='dark'){
  if(phase>=2)a.push(L('evening'))
  if(phase>=3)a.push(napLine())
  if(phase>=4)a.push(steady())
  if(phase>=5)a.push(turn[9]?L('wool'):'',L('sixty'))
  if(phase>=7)a.push(L('porch'))
  if(mode==='done')a.push(L('last'))
 }
 dialogPause=!paused
 if(dialogPause)pause(true)
 G.bigger(a.filter(Boolean).join('\n\n'))
 let d=$('#bigger')
 if(first)G.fit(d)
 d.setAttribute('aria-label',L('big'));set('#bigger button',L('close'))
 d.onclose=()=>{if(dialogPause)pause(false);dialogPause=false}
 let words=d.querySelector('p');words.focus({preventScroll:true});words.scrollTop=d.scrollTop=0
}
function captions(){
 let p=$('#speech')
 if(phase!==1)p.replaceChildren()
 else p.querySelector('.from')?.remove()
 p.classList.toggle('long',spoken().length>39)
 if(phase<=1){
  if(mode!=='make'&&turn[6]&&!$('#captionText')){
   let b=button(p,'big',transcript,'plain','captionText')
   b.textContent=turn[6];b.dir='auto'
  }
  if(phase===1)add(p,'p',spoken()).className='from'
 }
}
function cue(){
 let n=mode==='dark'?[2.75,7,10,16.05,21.5,27,30.5,32].filter(t=>clock>=t).length:+(clock>=2.75)
 if(n===phase)return
 phase=n
 if(n<=2)captions()
 if(n===8)return finish()
 if(n<2){
  let caption=mode!=='make'&&turn[6]?iso(turn[6]):''
  C.setAttribute('aria-label',[pair(),detail(),caption,n?spoken():''].filter(Boolean).join(' '))
  set('#live',[!n||calm.matches?detail():'',!n||calm.matches?caption:'',n?spoken():''].filter(Boolean).join(' '))
 }else{
  document.body.classList.add('blue')
  if(n===2)describe(L('evening'))
  if(n===3)describe(napLine())
  if(n===4){
   set('#live',steady())
   C.setAttribute('aria-label',[pair(),napLine(),steady()].join(' '))
  }
  if(n===5||n===6){
   if(n===5)set('#live',[turn[9]?L('wool'):'',L('sixty')].filter(Boolean).join(' '))
   C.setAttribute('aria-label',pair()+' '+settled())
  }
  if(n===7){
   set('#live',L('porch'))
   C.setAttribute('aria-label',[pair(),settled(),L('porch')].join(' '))
  }
 }
 if(mode==='dark')endControls()
}
function draw(){
 if(job||away||!turn)return
 let x=turn
 if(mode==='make'&&turn[8]){x=turn.slice();x[8]=0}
 let v=view(x,clock,road)
 if(drag)v.u=drag.u
 if(coverTime>=0)v.blanket=mode==='done'||calm.matches?1:step(coverTime,coverTime+1.72,clock)
 let miles=(x[4]-1)*50+round(50*step(0,4.1,clock))+x[8]*round(60*step(21.5,29.5,clock))
 let s=L('road',{n:String(miles).padStart(3,'0')})
 if($('#miles').textContent!==s)set('#miles',s)
 frame(C.getContext('2d'),1000,900,()=>scene(x,v))
}
function release(){
 let d=drag;drag=null
 if(d)try{C.releasePointerCapture(d.id)}catch{}
}
function stop(){cancelAnimationFrame(raf);raf=0;release()}
function tick(force=false){
 cancelAnimationFrame(raf);raf=0
 if(away||job||!turn)return
 let t=now()
 if(!force&&!paused&&!calm.matches){
  let gap=min(.25,t-last)
  if(gap<1/28){raf=requestAnimationFrame(()=>tick());return}
  clock+=gap;road+=gap
 }
 last=t;if(mode!=="done")cue();draw()
 if(mode!=='done'&&!paused&&!calm.matches&&!drag)raf=requestAnimationFrame(()=>tick())
}
function refresh(){if(!away&&!job)tick(true)}
function replay(from=0){
 stop();phase=-1;clock=calm.matches?max(4.2,from):from;road=clock
 if(mode==='dark'){
  document.body.classList.remove('blue','arrived')
  W.replaceChildren();coverTime=-1;decided=!!turn[9]
 }
 if(paused)clock=max(4.2,clock)
 tick(true);listen()
}
function pause(v){
 paused=v;set('#pause',L(v?'resume':'pause'))
 if(v){stop();hush();draw()}
 else{refresh();listen()}
}
$('#pause').onclick=()=>pause(!paused)
$('#again').onclick=()=>{paused=false;set('#pause',L('pause'));replay()}
function preference(){
 if(mode==='done')return
 show('#pause',!calm.matches)
 stop();hush();phase=-1
 if(calm.matches&&clock<4.2)road=clock=4.2
 refresh()
 if(!calm.matches&&!paused)listen()
}
if(calm.addEventListener)calm.addEventListener('change',preference)
else calm.addListener?.(preference)
// Only a thumb on this elbow can start the return trip. A vertical scroll cannot.
C.onpointerdown=e=>{
 if(!e.isPrimary){cancelPush();return}
 if(mode!=='got'||turn[5]!==0||job||away||e.button||drag)return
 let r=C.getBoundingClientRect(),x=(e.clientX-r.left)*1000/r.width,y=(e.clientY-r.top)*900/r.height
 let sign=actor(turn)?-1:1,u=step(.48,4.12,clock)
 if(!u||abs(x-500-sign*(68*u-59))>84||abs(y-633)>89)return
 try{C.setPointerCapture(e.pointerId)}catch{return}
 stop();hush();drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:u,u,sign,scale:1000/r.width,far:0}
}
function outside(e){
 let r=C.getBoundingClientRect()
 return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom
}
function cancelPush(){if(drag){release();refresh();listen()}}
C.onpointermove=e=>{
 if(e.pointerId!==drag?.id)return
 let d=drag,dx=(d.x-e.clientX)*d.sign,dy=e.clientY-d.y
 d.far=max(d.far,abs(dx),abs(dy))
 if(outside(e)||abs(dy)>max(10,abs(dx)))return cancelPush()
 if(!calm.matches){d.u=K(d.start-dx*d.scale/100);draw()}
}
C.addEventListener('touchmove',e=>{
 if(!drag||!e.cancelable||e.touches.length!==1)return
 let t=e.touches[0],dx=abs(t.clientX-drag.x)
 if(dx>8&&dx>abs(t.clientY-drag.y))e.preventDefault()
},{passive:false})
C.onpointercancel=C.onlostpointercapture=e=>{if(drag?.id===e.pointerId)cancelPush()}
C.onpointerup=e=>{
 if(e.pointerId!==drag?.id)return
 let d=drag,dx=(d.x-e.clientX)*d.sign,dy=abs(e.clientY-d.y)
 if(outside(e))return cancelPush()
 if(max(d.far,abs(dx),dy)<9||dx>=10&&dy<dx){release();reply(14)}
 else cancelPush()
}
addEventListener('resize',cancelPush)
window.visualViewport?.addEventListener('resize',()=>requestAnimationFrame(()=>{
 let input=$('#line'),v=window.visualViewport
 if(!input||input!==document.activeElement||v.scale>1.05)return
 let r=input.getBoundingClientRect()
 if(r.top<v.offsetTop+8||r.bottom>v.offsetTop+v.height-8)input.scrollIntoView({block:'center'})
}))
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
 let canvas=el('canvas'),frames=[],err,video,audio,head,first,count=0
 canvas.width=v.width;canvas.height=v.height
 let g=canvas.getContext('2d',{alpha:false})
 function check(){if(err||signal.aborted)throw 0}
 function encoder(C,config,i){
  let q=new C({error:e=>err=e,output:(chunk,m)=>{
   if(i===2){first??=chunk.timestamp;head??=m?.decoderConfig?.description}
   else count++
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
   check();movie(g,i/30,x)
   let frame=new VideoFrame(canvas,{timestamp:round(i*1e6/30),duration:round((i+1)*1e6/30)-round(i*1e6/30)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(seconds*30))
  }
  await video.flush();check();if(count!==seconds*30||first===undefined)throw 0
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
setTimeout(()=>{if(plan===undefined)plan=null},5500)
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
   if(ok&&chunks.length)resolve(new Blob(chunks,{type:(chunks[0].type||r.mimeType||mime).split(';')[0]}));else reject()
  }
  try{
   stream.addTrack(bus.stream.getAudioTracks()[0])
   signal.addEventListener('abort',cancel,{once:true})
   if(signal.aborted)return cancel()
   r=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:spec.bitrate})
   r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   r.onerror=cancel;r.onstop=()=>finish(full);r.start()
   let zero=a.currentTime+.08,lastFrame=-1
   s.start(zero)
   function frame(){
    if(done)return
    try{
     if(a.state!=='running')return cancel()
     let t=max(0,a.currentTime-zero)
     if(t>=seconds){full=true;r.stop();return}
     let index=floor(t*spec.fps)
    if(index!==lastFrame){lastFrame=index;movie(g,t,x);progress(t/seconds)}
    id=requestAnimationFrame(frame)
    }catch{cancel()}
   }
   frame()
  }catch{cancel()}
 })
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||!['make','done'].includes(mode)||!ok())return
 if(file)return share(file)
 let ready=prepared,x=turn.slice()
 if(plan===undefined){I.textContent=L('loading');return}
 clearShare()
 let token=job=new AbortController(),signal=token.signal,rec,timeout,
  controls=[...document.querySelectorAll('input,button,textarea,select')].filter(b=>b!==F&&!b.disabled)
 function done(){
  if(job!==token)return
  clearTimeout(timeout);G.close(rec);job=null;controls.forEach(b=>b.disabled=false)
  F.textContent=L(file?'save':prepared?'tap':'film');refresh();if(on&&!away)listen()
 }
 signal.addEventListener('abort',done,{once:true})
 let previous=-1
 function progress(p){
  if(signal.aborted||p===previous)return
  previous=p
  clearTimeout(timeout)
  timeout=setTimeout(()=>{if(token===job){token.abort();I.textContent=L('fail')}},45000)
  F.textContent=L('cancelFilm',{n:round(K(p)*100)})
 }
 controls.forEach(b=>b.disabled=true);progress(0);stop();hush()
 try{
  let mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4'].find(s=>window.MediaRecorder?.isTypeSupported?.(s))
  let sound=ready?.sound,blob
  if(ready?.live){
   rec=new(window.AudioContext||window.webkitAudioContext)()
   await rec.resume()
   if(signal.aborted)return
  }
  if(!sound){
   ;[sound]=await Promise.all([score(x),fonts])
   if(signal.aborted)return
   if(plan&&plan.how!=='fast'){prepared={x,sound};return}
  }

  prepared=null
  if(signal.aborted)return
  if(ready?.live)blob=await live(x,rec,sound,mime,signal,progress)
  else if(plan)try{
   blob=(await plan.lib.film({...spec,seconds,sound,signal,onProgress:progress,draw:(g,t)=>movie(g,t,x)})).blob
  }catch{if(signal.aborted)return}
  if(!blob?.size&&window.VideoEncoder&&window.AudioEncoder)try{
   blob=await fixedWebm(x,sound,signal,progress)
  }catch{if(signal.aborted)return}
  if(!blob?.size&&!ready?.live&&mime&&C.captureStream){prepared={x,sound,live:true};return}
  if(!blob?.size)throw 0
  if(!signal.aborted)file=new File([blob],L(blob.type.startsWith('video/webm')?'webm':'mp4'),{type:blob.type})
 }catch{if(!signal.aborted)set('#status',L('fail'))}
 finally{done()}
}
const messages=new Map(['show','copyIt','instruction','copied'].map(k=>dict.get(k)))
new MutationObserver(()=>{
 if(!lang)return
 for(let e of [I,...I.querySelectorAll('button')])for(let node of e.childNodes)
  if(node.nodeType===3&&messages.has(node.data))node.data=messages.get(node.data)
 if(!B.hidden)B.setAttribute('aria-label',L('manual'))
}).observe(I,{subtree:true,childList:true})
function fresh(){
 try{history.pushState(null,'',lang?'/es/backseat/':'/backseat/')}catch{}
 here=location.href;source=null
 let x=sample.slice();x[1]=lang;maker(x)
}
function load(){
 here=location.href;job?.abort();dialogPause=false;$('#bigger[open]')?.close()
 source=null;paused=false
 if(here.includes('#')||/\/you(?:\/index\.html|\/)?$/.test(location.pathname)){
  let x
  try{x=G.read();if(!valid(x))throw 0}
  catch{receive(sample,false);set('#bad',L('broken'));return}
  receive(x,false)
 }else{
  let x=sample.slice()
  if(location.pathname.startsWith('/es/'))x[1]=1
  maker(x,false)
 }
}
function navigate(){if(location.href!==here)load()}
addEventListener('popstate',navigate);addEventListener('hashchange',navigate)
G.nap(()=>{
 away=true;stop();hush();job?.abort()
},()=>{
 away=false;navigate();refresh()
 if(on&&!paused&&!ac)listen()
})
load()
fonts.then(refresh)
window.BACKSEAT={seconds,draw:(ctx,t)=>movie(ctx,K((+t||0)/seconds)*seconds,sample)}
})() 
