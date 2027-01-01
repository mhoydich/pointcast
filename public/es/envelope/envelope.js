/* A red envelope for the lunar new year, brought by a sheep and a goat who each insist the other goes first. Somebody picks one of six envelopes, a wish, a greeting in one of eleven ways and one small true thing; whoever gets it takes it with both hands, which on a phone is both thumbs, or one at a time, or one tap. There is never any money in it, the greetings say whose words they are, and the guides that nobody here could check are left out. What is written is in the link and nowhere else: pointcast.xyz/envelope/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 C=$('canvas'),D=$('#desk'),F=$('#film'),S=$('#sound'),P=$('#greeting'),W=$('#wish'),
 info=$('#status'),box=$('#link'),foot=$('footer'),pads=[$('#left'),$('#right')],
 es=/^es\b/i.test(document.documentElement.lang),calm=matchMedia('(prefers-reduced-motion: reduce)'),
 {PI,sin,cos,min,max,floor}=Math,now=()=>performance.now()/1000,
 E=x=>(x=max(0,min(1,x)),x*x*(3-2*x)),iso=s=>'\u2068'+s+'\u2069'
const copy=`
take it in one tap|con un toque
tap both circles, together or one at a time.|toca los dos círculos, juntos o uno por uno.
the sheep and the goat arrive february 6, 2027. they’re still ironing the scarves.|la oveja y la cabra llegan el 6 de febrero de 2027. siguen planchando las bufandas.
day {n} of their visit. more tea?|día {n} de la visita. ¿más té?
they’ve gone home. the door’s still open.|ya se fueron a casa. la puerta sigue abierta.
“the goat bowed first,” says the sheep. “by a whisker.”|«se inclinó primero la cabra», dice la oveja. «por un pelito».
pinyin · the marks show the tones.|pinyin · las marcas indican los tonos.
jyutping · the numbers mark tones. don’t read them aloud.|jyutping · los números indican los tonos. no se leen en voz alta.
in one breath, bok sounds like bong before mani. seollal is february 7 in 2027.|al decirlo de corrido, bok suena como bong antes de mani. en 2027, seollal es el 7 de febrero.
Hà Nội · chúc and mới rise. mừng falls low. năm stays level.|Hanói · el tono sube en chúc y mới, baja en mừng y se mantiene en năm.
tap to record|grabar
back to the envelope|volver al sobre
pointcast|pointcast
sound on|sonido
sound off|sin audio
retry sound|reintentar
write a wish|escribe aquí
edit wish|editar
a red envelope|un sobre rojo
take it with both hands|recíbelo con las dos manos
left hand|izquierda
right hand|derecha
in large letters|en letra grande
send back|responde
thank you with both hands|gracias con las dos manos
one for you too|otro para ti
eat something|come algo
copy link|copiar
why two scarves?|¿dos bufandas?
羊 can mean sheep or goat in Chinese. “after you,” said the sheep. “after you,” said the goat. they’re sharing the year.|en chino, 羊 puede ser oveja o cabra. «tú primero», dijo la oveja. «tú primero», dijo la cabra. este año lo comparten.
the red paper, the bows and the tea are our story. families celebrate in different ways, and the dates can differ too.|el papel rojo, las reverencias y el té son parte de este cuento. cada familia celebra a su manera y las fechas también pueden variar.
go back|volver
for|para
from|de
both optional · 14 letters each|ambos opcionales · 14 letras cada uno
greeting|saludo
our red envelope can carry any of these greetings. traditions and dates vary.|en este sobre rojo cabe cualquiera de estos saludos. las tradiciones y las fechas varían.
wish|deseo
your wish · 60 letters|tu deseo · 60 letras
one small true thing · optional · 60 letters|un detalle de verdad · opcional · 60 letras
which envelope?|¿qué sobre?
try it|probar
send it|enviar
as a video|en video
your own words|tus palabras
if you leave this blank, the sheep and the goat will tell you who bowed first.|si lo dejas en blanco, la oveja y la cabra te dirán quién hizo la primera reverencia.
a gate|portón
two mandarins|mandarinas
a plum branch|ciruelo
a paper cut|recorte
a lit window|ventana
a long table|mesa larga
a seat on the train home.|un asiento en el tren de regreso a casa.
health in your knees.|salud para tus rodillas.
a door that sticks a little less.|una puerta que se atore un poquito menos.
mandarins with the leaves on.|mandarinas con todo y hojas.
the sunny side of the bus in winter.|el lado del autobús donde da el sol en invierno.
one more chair than you need.|una silla más de las que te hacen falta.
a good long stretch after a good long sleep.|desperezarte a gusto después de dormir a gusto.
a button just like the one you lost.|un botón igualito al que perdiste.
clean sheets on the day you get back.|sábanas limpias el día que regreses.
a neighbor who knows how to fix it.|alguien en tu calle que sepa arreglarlo.
a song you know all the words to.|una canción que te sepas de principio a fin.
a kettle that waits till you sit down.|una tetera que espere a que te sientes.
green lights all the way to the station.|semáforos en verde hasta la estación.
a pencil that remembers where you put it.|un lápiz que se acuerde de dónde lo dejaste.
a whole afternoon with no shoes on.|toda una tarde sin zapatos.
a second blossom on the windowsill.|otra flor en la ventana.
a pocket big enough for both hands.|un bolsillo donde te quepan las dos manos.
the first bite while it’s still hot.|el primer bocado todavía caliente.
a laugh that makes you put your cup down.|una risa que te haga soltar la taza.
somebody to meet you at the station.|que te esperen en la estación.
your favorite pen, full of ink.|tu pluma favorita, llena de tinta.
time to finish the last chapter.|tiempo para terminar el último capítulo.
a place at the table within reach of the bread.|un lugar en la mesa cerquita del pan.
a little less pain going down the stairs.|un poquito menos de dolor al bajar las escaleras.
your name said right on the first try.|que digan bien tu nombre a la primera.
an egg with two yolks.|un huevo con dos yemas.
enough rain for what you planted.|lluvia suficiente para lo que sembraste.
the long way home, in good company.|volver por el camino largo, en buena compañía.
a morning when you wake up before the alarm.|una mañana en que despiertes antes de la alarma.
a year of hearing “i’m here” at the door.|un año de oír «ya llegué» en la puerta.
English|inglés
Spanish|español
Mandarin · simplified|mandarín · simplificado
Mandarin · traditional|mandarín · tradicional
Cantonese · traditional|cantonés · tradicional
Korean · Seollal|coreano · Seollal
Vietnamese · Tết|vietnamita · Tết
Tibetan · Losar|tibetano · Losar
Mongolian · Tsagaan Sar|mongol · Tsagaan Sar
happy lunar new year|feliz año nuevo lunar
happy new year|feliz año nuevo
wishing you prosperity|te deseo prosperidad
many blessings in the new year|muchas bendiciones en el año nuevo
best wishes for the new year|mis mejores deseos para el año nuevo
have a wonderful Tsagaan Sar|que pases un hermoso Tsagaan Sar
say it back|para devolver el saludo
for {name}|para {name}
from {name}|de {name}
the goat bowed first. only just.|la cabra hizo la reverencia primero. por un pelito.
lunar new year · february 6, 2027. they’re still ironing the scarves.|año nuevo lunar · 6 de febrero de 2027. siguen planchando las bufandas.
lunar new year · day {n} of our fifteen days.|año nuevo lunar · día {n} de nuestros quince días.
our fifteen days are over. the door’s still open.|ya pasaron nuestros quince días. la puerta sigue abierta.
two thumbs together, or tap each hand.|pon los dos pulgares a la vez o toca una mano y luego la otra.
now the other hand.|ahora la otra mano.
“after you.” “after you.”|«tú primero». «tú primero».
let’s put it away until they’ve gone.|vamos a guardarlo hasta que se vayan.
slip it into the sleeve|guardar en la funda
they’ve gone to see about the tea.|ya se fueron a preparar el té.
open the envelope|abrir el sobre
the flap lifts.|se levanta la solapa.
two hands offer a red envelope. a sheep and a goat wear red scarves.|dos manos ofrecen un sobre rojo. una oveja y una cabra llevan bufandas rojas.
the goat bows, then the sheep.|la cabra hace una reverencia y luego la oveja.
the envelope is tucked into a green sleeve.|el sobre está en una funda verde.
two hands hold out a thank-you note.|dos manos ofrecen una nota de agradecimiento.
two mandarins, one for each hand.|dos mandarinas, una para cada mano.
thank you|gracias
i took it with both hands.|lo recibí con las dos manos.
i saved you the one with the leaf.|te guardé la que tiene hoja.
part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
up to 14 letters per name.|hasta 14 letras por nombre.
write a wish, up to 60 letters.|escribe un deseo de hasta 60 letras.
up to 60 letters for the little detail.|hasta 60 letras para el detalle.
a little shorter for the link, please.|un poco más corto para que quepa en el enlace.
cancel · {n}%|parar · {n}%
silent video|video sin sonido
no video this time. try the link.|esta vez no salió el video. prueba con el enlace.
send or save|envía/guarda
close|listo
the link. use copy, or press and hold|el enlace. toca «copiar» o mantén el dedo sobre el enlace
use copy or press and hold|toca «copiar» o mantén el dedo sobre el enlace
show the link|ver enlace
copy the link|copiar enlace
link copied |enlace copiado 
`
const rows=copy.trimStart().split('\n').filter(Boolean).map(x=>x.split('|')),dict=new Map(rows),
 L=(s,v={})=>(es&&dict.get(s)||s).replace(/\{(\w+)\}/g,(_,k)=>v[k]),
 list=(s,n)=>rows.slice(rows.findIndex(r=>r[0]===s)).slice(0,n).map(r=>r[+es]),
 covers=list('a gate',6),wishes=list('a seat on the train home.',30),
 set=(s,v)=>$(s).textContent=v
// The greeting stays in the language the sender chose.
const greetings=[
 ['en','English','happy lunar new year','','happy lunar new year'],
 ['zh-Hans','Mandarin · simplified','新年快乐','xīnnián kuàilè','happy new year'],
 ['zh-Hant','Mandarin · traditional','新年快樂','xīnnián kuàilè','happy new year'],
 ['zh-Hans','Mandarin · simplified','恭喜发财','gōngxǐ fācái','wishing you prosperity'],
 ['zh-Hant','Mandarin · traditional','恭喜發財','gōngxǐ fācái','wishing you prosperity'],
 ['yue-Hant','Cantonese · traditional','恭喜發財','gung1 hei2 faat3 coi4','wishing you prosperity'],
 ['ko','Korean · Seollal','새해 복 많이 받으세요','saehae bok mani badeuseyo','many blessings in the new year'],
 ['vi','Vietnamese · Tết','Chúc mừng năm mới','','happy new year'],
 ['bo','Tibetan · Losar','ལོ་གསར་བཀྲ་ཤིས་བདེ་ལེགས།','','best wishes for the new year'],
 ['mn-Cyrl','Mongolian · Tsagaan Sar','Сар шинэдээ сайхан шинэлээрэй!','','have a wonderful Tsagaan Sar'],
 ['es','Spanish','feliz año nuevo lunar','','happy lunar new year'],
 ['yue-Hant','Cantonese · traditional','新年快樂','san1 nin4 faai3 lok6','happy new year']
]
function guide(node,i){
 let [lang,name,text,sound,meaning]=greetings[i]
 let hint=i>=1&&i<=4?'pinyin · the marks show the tones.':
  lang==='yue-Hant'?'jyutping · the numbers mark tones. don’t read them aloud.':
  i===6?'in one breath, bok sounds like bong before mani. seollal is february 7 in 2027.':
  i===7?'Hà Nội · chúc and mới rise. mừng falls low. năm stays level.':''
 node.replaceChildren()
 for(let [tag,s] of [['small',L(name)],['strong',text],['p',sound],['small',L(hint)],['small',L(meaning)]]){
  if(!s||tag==='small'&&s===text)continue
  let e=el(tag);e.textContent=s
  if(tag==='strong')e.lang=lang
  if(tag==='p')e.lang=i===6?'ko-Latn':lang==='yue-Hant'?'yue-Latn':'zh-Latn-pinyin'
  node.append(e)
 }
}
const sample=['','',es?10:0,1,wishes[0],'',0],
 clean=s=>s.normalize('NFC').trim().replace(/\s+/gu,' '),
 good=(s,n)=>typeof s==='string'&&s.length<=1024&&s.normalize('NFC')===clean(s)&&G.letters(s.normalize('NFC')).length<=n&&
 (!s||/[^\p{M}\p{C}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s))&&!/[\x00-\x1f\x7f-\x9f\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ud800-\udfff]/u.test(s),
 int=(x,n)=>Number.isInteger(x)&&x>=0&&x<n
function valid(a){
 if(!Array.isArray(a)||a.length!==7)return false
 let [to,from,i,k,w,d,r]=a
 return good(to,14)&&good(from,14)&&int(i,greetings.length)&&int(k,6)&&good(w,60)&&good(d,60)&&
 int(r,3)&&(r?(!w&&!d):!!w)&&G.write(a).length<=4096
}
function names(a){
 return [a[0]&&L('for {name}',{name:iso(a[0])}),a[1]&&L('from {name}',{name:iso(a[1])})].filter(Boolean)
}
const detail=a=>a[5]||L('“the goat bowed first,” says the sheep. “by a whisker.”')
let c
const dark='#301b2d',night='#0c2833',gold='#ffc25e',silk='#ffe6a1',ivory='#fff3d1',
 red='#c52427',wine='#77152a',jade='#247068',rust='#ab4131'
function at(x=0,y=0,z=1,r=0,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function pop(){c.restore()}
function b(f,x,y,w,h){c.fillStyle=f;c.fillRect(x,y,w,h)}
function o(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,7);c.fill()}
function p(f,d,w){
 let path=new Path2D('M'+d)
 if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(path)}else{c.fillStyle=f;c.fill(path)}
}
function stops(g,a){a.forEach((f,j)=>g.addColorStop(j/(a.length-1),f));return g}
function g(y,h,...a){return stops(c.createLinearGradient(0,y,0,h),a)}
function glow(x,y,r){o(stops(c.createRadialGradient(x,y,0,x,y,r),['#ffad4680','#ffa23000']),x,y,r)}
function txt(s,x,y,n,w,f=dark,serif=false){
 c.font=serif?'italic '+n+'px Georgia,serif':'500 '+n+'px Jost,system-ui,sans-serif'
 c.direction=G.way(s);c.textAlign='center';c.textBaseline='middle';c.fillStyle=f;c.fillText(s,x,y,w)
}
function lines(s,y,w,h,n){
 let a=G.fold(s,17,4),z=min(n,h/(a.length*1.28))
 a.forEach((l,i)=>txt(l,200,y+(i-(a.length-1)/2)*z*1.28,z,w,dark,n>21))
}
function star(x,y,s){
 at(x,y,s);p(silk,'0 -1Q.12 -.1 .8 0Q.1 .1 0 1Q-.1 .1 -.8 0Q-.1 -.1 0 -1');pop()
}
function blossom(x,y,z=1){
 at(x,y,z,x)
 for(let i=0;i<5;i++){c.rotate(PI*.4);o(i%2?ivory:silk,0,-7,5,7);o('#f89a5b',0,-5,1.3)}
 o(red,0,0,2.7);pop()
}
function plum(){
 p(wine,'-74 78L-52 29L-49 -9L-10 -26L28 -67M-52 26L-8 13L29 -18L65 -12M-15 -24L-32 -63',6)
 p(gold,'-77 78L-55 29L-52 -9L-12 -26L26 -67M-54 26L-10 13L27 -18L63 -12M-17 -24L-34 -63',2)
 for(let [x,y,s] of [[25,-66,.74],[-3,-37,1.2],[-34,-60,.6],[-48,-8,.8],[11,-3,.9],[52,-13,1],[32,-24,.55],[-29,19,1.3]])blossom(x,y,s)
}
function fruit(x,y,r,leaf=true){
 at(x,y,1,r)
 o(wine,2,4,34,32);o(g(-29,32,'#fff08e','#ffb532','#f0661f'),0,0,34,32)
 for(let j=0;j<33;j++)o('#9f34165e',26*sin(j*5)*cos(j),25*sin(j),.94)
 p(ivory,'-27 -9Q-24 -19 -15 -21',2)
 p(dark,'-1 -25L4 -38',3)
 if(leaf){
  p(jade,'3 -32Q17 -65 49 -44Q34 -21 3 -32')
  p(silk,'5 -33L38 -43',1.5)
 }
 pop()
}
function art(k){
 if(k===0){
  b(wine,-50,-47,100,106);b(gold,-44,-45,88,103);b(red,-36,-35,72,94)
  p(silk,'0 -35V58M-57 59H57M-68 67H68',3)
  for(let x of [-10,10]){o(wine,x,5,6);o(gold,x,3,4)}
  p(gold,'-71 -67Q-47 -54 -27 -73H27Q47 -54 71 -67L57 -44H-57Z')
  p(ivory,'-71 -67Q-47 -54 -27 -73H27Q47 -54 71 -67',3)
 }else if(k===1){fruit(-27,-10,-.53);fruit(25,25,.25)}
 else if(k===2)plum()
 else if(k===3){
  p(gold,'-52 48L-43 8L-68 -12L-48 -7Q-22 -29 7 -12L16 -40L3 -57L25 -54Q43 -79 61 -48L44 -51L63 -18L45 -8L35 -15L26 22L43 51H25L9 25L-19 26L-34 50Z')
  p(red,'26 -38C-22 -100 -25 -25 7 -38Q18 -48 4 -52',5)
  o(wine,42,-35,3);blossom(-12,6,.9);p(wine,'-12 -3V19M-24 6H0',2)
 }else if(k===4){
  b(wine,-52,-65,104,126);b(gold,-47,-59,94,113);b(night,-43,-55,86,105)
  b(g(0,51,gold,ivory),-40,-1,80,48);glow(18,13,49)
  p(rust,'0 -53V52M-45 -2H45M-61 59H61',6);star(22,-28,10)
  at(-12,39,.5);plum();pop()
 }else{
  at(0,0,1,-.34);b(wine,-24,-69,53,145);b(gold,-25,-72,50,142)
  for(let j=-2;j<=2;j++){
   for(let a of [-1,1]){o(wine,34*a,j*28,7,10);o(ivory,15*a,j*28,7);o(rust,15*a,j*28,4)}
   o(jade,0,j*27,5,9);o(silk,0,j*27,3,6)
  }
  pop()
 }
}
function packet(k){
 b('#410d20a6',-78,-100,164,212);b(wine,-80,-105,160,210)
 b(g(-105,105,'#ff5131','#d52122','#ae1426'),-80,-105,160,207)
 p(silk,'-74 -99H74V96H-74Z',1.4);p(gold,'-69 -94H69V91H-69Z',.7)
 for(let d of [-1,1])for(let e of [-1,1]){
  at(68*d,90*e,d,0,e);p(gold,'0 -29V-8H-18V-16H-9V0H-30',2);pop()
 }
 for(let i=0;i<83;i++)o('#ffdf9266',i*31%130-65,i*59%174-87,.62)
 art(k);star(-44,53,6);star(50,-56,5)
}
// A little wool, a little chin. The goat goes first.
function keeper(j,x,y,z,q){
 at(x,y+q*21,j?-z:z,j?-.055:.055,z)
 let fur=j?'#e9a660':ivory,skin=j?'#fff1c4':'#603538',nose=j?'#ea9a68':'#c37866'
 o(j?'#ba7249':'#ffe7bc',0,102,62,74)
 for(let i of [-1,1]){
  at(i*32,89,.93,i*.12+q*.22)
  b(wine,-16,-32,32,100)
  for(let k=0;k<8;k++)b(k===6?gold:red,-16,-27+k*12,32,7)
  for(let k=-12;k<=12;k+=6)b(red,k,68,3,12)
  pop()
 }
 for(let k=0;k<3;k++){
  o(wine,0,53+k*9,65,20,-.1+k*.085)
  o(k===2?'#be1429':'#e53629',0,49+k*9,65,20,-.1+k*.085)
 }
 for(let i=-50;i<=50;i+=10)p(gold,i+' 69l3 4 3 -4',1.6)
 at(0,14*q,1,.18*q,1-.1*q)
 for(let i of [-1,1]){
  at(0,0,i,0,1)
  if(j){
   p('#965243','16 -26Q21 -74 53 -82Q41 -53 39 -23Z')
   p(gold,'20 -35Q25 -70 53 -82Q39 -66 35 -32Z')
   p(rust,'28 -57l11 4M25 -48l12 4M34 -65l9 4',2)
  }
  p(fur,'29 -16Q56 -40 79 -20Q72 8 34 5Z')
  p(nose,'42 -8Q60 -25 71 -20Q64 -5 42 -8')
  pop()
 }
 if(!j)for(let i=0;i<16;i++)o(i>8?ivory:'#f5d7a9',44*cos(i*PI/8),45*sin(i*PI/8),17+3*sin(i*4))
 if(j)p(ivory,'-14 33L-5 68L0 61L6 74L18 36Z')
 o(fur,0,-4,49,52);o(skin,2,7,40,43)
 if(j){
  for(let i of [-1,1])o(fur,i*26,-11,20,29,i*.31)
  p(ivory,'-14 -38Q-24 -49 -6 -61L-5 -54L9 -64L17 -42Z')
 }else{
  for(let i=-2;i<=2;i++)o(ivory,i*15,-31-i*i*-2,14,16)
  p('#e8bf93','-25 -35q13 12 17 -2M5 -43q9 14 18 2',2)
 }
 for(let i of [-1,1]){
  at(22*i,4+q*10)
  o(j?'#ef9971':'#b55c59',i*6,14,9,5)
  if(q>.25)p(dark,'-7 0Q0 7 7 0',3)
  else{o(dark,2,0,6,8);o('white',4,-3,2.3)}
  p(j?rust:'#f4c18e','-6 -14q6 -5 12 -1',2);pop()
 }
 at(3,25+q*6);o(j?'#ffe1ab':'#e6ad85',0,0,22,15)
 p(dark,'-8 -5Q0 -9 8 -5Q6 2 0 3Q-5 1 -8 -5')
 p(dark,'0 2V5M-7 6Q-4 10 0 5Q5 10 9 5',1.7);pop()
 pop();pop()
}
function sky(){
 b(g(0,440,'#091f2c','#21616a','#ffbb6d','#762338'),0,-60,400,580)
 for(let i=1;i<62;i++)star(i*137%400,(i*i*61+17*i)%212,i%8?1.2:4.5)
 glow(200,85,106)
 for(let i=0;i<14;i++){
  at(i*32,174+sin(i*7)*19)
  b('#163541',0,0,34,115);p(night,'-6 0L13 -18L38 0Z')
  for(let j=0;j<4;j++)b((j+i)%3?gold:jade,4+j%2*13,7+floor(j/2)*20,7,12)
  pop()
 }
 b(g(258,440,'#903336','#391c31'),0,258,400,230)
 for(let j=0;j<120;j++)b('#ffac5830',j*101%400,260+j*19%180,17+j%51,1.5)
}
function hand(d,x,y){
 at(x,y,d,0,1)
 p('#ad5b49','-57 24Q-60 1 -14 -19L34 -55Q47 -60 48 -45L65 -56Q83 -60 75 -39L81 -42Q98 -42 89 -25Q104 -21 92 -5L56 32Q34 51 -13 61Z')
 p(g(-41,52,'#ffd89d','#f1a26e','#cd6751'),'-59 17Q-53 -5 -15 -22L33 -57Q48 -63 47 -45L65 -59Q82 -62 75 -41L82 -45Q97 -45 88 -28Q104 -24 90 -9L54 26Q27 48 -14 56Z')
 p('#b85643','48 -45L17 -19M75 -41L39 -12M88 -28L51 2',2.1)
 p('#bd5e40','-43 19Q-13 6 9 15Q46 11 47 -23Q39 -39 8 -28L-31 -20Z')
 p(g(-52,21,'#ffe0a6','#ed9462'),'-54 10Q-47 -19 -14 -28L19 -52Q40 -62 45 -44Q49 -30 18 -10L8 12L-39 32Z')
 o('#ffe1bd',31,-40,11,7,-.69)
 p(night,'-110 51L-55 3Q-12 11 -3 60L-74 117Z')
 p(jade,'-110 41L-70 8Q-26 19 -17 69L-78 119Z')
 p(gold,'-58 7Q-23 16 -8 60M-69 14Q-35 24 -19 68',3)
 pop()
}
function tray(){
 o('#26142799',200,354,179,39)
 o('#4a1723',200,326,184,45);o(gold,200,320,184,44)
 o(wine,200,317,184,43);o('#331525',200,315,172,36)
}
function scene(a,t,movie=false){
 let [, ,i,k,w,,r]=a,arrive=E(t/1.75),away=E((t-4.3)/1.3),u=E((t-6.62)/.65),
 lift=E((t-7.27)/1.34),turn=E((t-6.1)/.52),slide=E((t-4.27)/1.43)
 sky()
 for(let j of [0,1]){
  let q=t-2.02-(j?0:.37)
  keeper(j,(j?300:100)+(j?1:-1)*205*away,108+60*(1-arrive),1,E(q/.58)-E((q-.74)/.73))
 }
 at(200,230*(1-arrive),.74+.26*arrive);c.translate(-200,0)
 at(0,230*slide);tray();pop()
 let y=228+33*slide+440*lift,z=1.04*(1-.17*slide),width=z*max(.01,Math.abs(cos(PI*turn)))
 at(200,y,width,0,z)
 if(r){
  b(ivory,-87,-62,174,125)
  if(r===2){fruit(-32,-3,-.2,false);fruit(32,7,.1)}
  else{blossom(0,-33);txt(L('thank you'),0,9,35,150,wine,true)}
 }else if(turn<.5)packet(k)
 else{
  b(wine,-80,-105,160,207)
  if(u>.5)p('#ff6443','-80 -105L0 '+(-105-(u*2-1)*86)+'L80 -105Z')
 }
 pop()
 if(turn>=.5){
  at(200,y,width,0,z)
  b(ivory,-74,-92-lift*122,148,182);p(red,'-80 -103L0 -19L80 -103V102H-80Z')
  p(gold,'-80 -103L0 -19L80 -103',2)
  if(u<.5)p('#e94128','-80 -105L0 '+(-105+100*(1-2*u))+'L80 -105Z')
  pop()
 }
 if(slide){
  at(200,494-slide*230+lift*440)
  p(night,'-102 -23H-54Q0 26 54 -23H102V105H-102Z')
  p(jade,'-97 -17H-59Q0 36 59 -17H97V99H-97Z')
  p(gold,'-92 -12H-61Q0 42 61 -12H92V94H-92Z',2)
  blossom(0,52,1.4);pop()
 }
 for(let d of [-1,1])hand(d,200-d*(119+182*slide),331+76*slide)
 pop()
 if(movie&&t<1.65){at();c.globalAlpha=1-E(t/1.65);b('#08141e',0,-60,400,570);pop()}
 if(lift&&(movie||t<8.7)){
  at(200,220+(1-lift)*35-60*sin(PI*lift),.43+.57*lift);c.translate(-200,-220)
  b('#43152877',28,37,358,391);b(g(22,410,'#fff9d9','#ffe5af'),21,24,358,392)
  p(rust,'30 33H370V407H30Z',1.5);blossom(200,54,.98)
  let [lang,name,s,sound,meaning]=greetings[i]
  txt(L(name),200,80,16,308,wine)
  c.save()
  if('lang' in c)c.lang=lang
  if(lang==='mn-Cyrl'){
   let cut=s.lastIndexOf(' ')
   txt(s.slice(0,cut),200,101,20,310,wine)
   txt(s.slice(cut+1),200,124,20,310,wine)
  }else txt(s,200,112,27,310,wine)
  c.restore()
  let help=sound||(L(meaning)===s?'':L(meaning))
  if(help)txt(help,200,146,17,310,wine)
  p('#c98852','98 163H302',1.5)
  lines(w,231,307,113,36);lines(detail(a),330,300,69,19)
  txt(names(a).join(' · '),200,384,18,305,wine);pop()
 }
}
function poster(){
 b(g(0,315,night,'#286068'),0,0,600,315)
 for(let j=0;j<50;j++)star(j*173%600,j*71%315,1+j%5)
 keeper(0,122,135,1.36,0);keeper(1,478,135,1.36,0)
 at(300,131,1.11,-.08);packet(1);pop()
 for(let d of [-1,1])hand(d,300-d*145,262)
 b(wine,0,242,600,73);b(gold,0,243,600,3)
 txt(L('a red envelope'),300,280,55,470,ivory,true)
 for(let x of [50,550])blossom(x,278,1.35)
}
function frame(ctx,a,t,movie=false){
 c=ctx;let {width:w,height:h}=ctx.canvas,wide=w>h,
 x=wide?600:400,y=wide?315:movie?500:440,z=min(w/x,h/y)
 at();b(night,0,0,w,h);c.lineCap=c.lineJoin='round'
 c.translate((w-x*z)/2,(h-(wide?315:440)*z)/2);c.scale(z,z)
 if(wide)poster();else scene(a,t,movie)
 pop()
}

const seconds=15,events=[[.65,392],[1.23,494],[2.15,587],[2.52,659],[4.7,370],[6.48,494],[7.4,587],[7.7,740],[8,880]]
const louder=(b,k)=>{for(let c=0;c<b.numberOfChannels;c++){let x=b.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=Math.max(-.95,Math.min(.95,x[i]*k))}return b}
let ac,muted=false,asked=false,sleep=false,job,file,raf,last,t,end,state,a,trial,mask,k=1
function score(rate,n,notes){
 let b=ac?ac.createBuffer(1,rate*n,rate):new AudioBuffer({sampleRate:rate,length:rate*n,numberOfChannels:1})
 let v=b.getChannelData(0)
 for(let [start,hz] of notes)for(let i=0,j=floor(rate*start);i<rate*1.4&&i+j<v.length;i++){
  let u=i/rate,x=PI*2*u*hz
  v[i+j]+=.115*min(1,u*85)*Math.exp(-4*u)*(sin(x)+.24*sin(2.01*x)+.08*sin(3*x))
 }
 return b
}
function stop(){G.close(ac);ac=null;G.loud(false)}
function sound(retry=false){
 S.textContent=L(retry?'retry sound':muted?'sound off':'sound on')
 S.setAttribute('aria-pressed',String(!retry&&!muted))
}
function play(...notes){
 if(muted||sleep||job)return
 let ctx
 function fail(){if(ac===ctx){stop();sound(true)}}
 try{
  if(!ac||ac.state==='closed'||ac.state==='interrupted'){stop();if(asked)G.loud(true);ac=new (window.AudioContext||window.webkitAudioContext)()}
  ctx=ac
  let b=ctx.createBufferSource()
  ctx.resume().then(()=>{if(ac===ctx&&ctx.state==='running')sound()},fail)
  b.buffer=score(24000,3,notes);b.connect(ctx.destination);b.start()
  setTimeout(()=>{if(ac===ctx&&ctx.state!=='running')fail()},900)
 }catch{stop();sound(true)}
}
S.onclick=()=>{
 muted=S.getAttribute('aria-pressed')==='true';asked=!muted;stop();sound()
 if(!muted)play([0,587])
}
function clear(){
 ready=null;info.replaceChildren();box.hidden=true;box.value='';file=null
 F.textContent=L('as a video');set('#error','')
 let bad=D.querySelector('[aria-invalid]')
 if(bad){bad.removeAttribute('aria-invalid');bad.removeAttribute('aria-describedby')}
}
function send(v){G.send(location.origin+'/es/envelope/you/#'+G.write(v),{info,box})}
function date(){
 let d=new Date,n=(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2027,1,6))/86400000
 let s=L(n<0?'the sheep and the goat arrive february 6, 2027. they’re still ironing the scarves.':n<15?'day {n} of their visit. more tea?':'they’ve gone home. the door’s still open.',{n:n+1})
 if($('#season').textContent!==s)set('#season',s)
}
function draw(){if(!job&&!sleep)frame(C.getContext('2d'),a,calm.matches&&state==='hold'?2.88:t)}
function run(){
 cancelAnimationFrame(raf)
 if(sleep||job||D.open)return
 let n=now()
 t=calm.matches?end:min(end,t+min(.08,n-last));last=n;draw()
 if(t<end)raf=requestAnimationFrame(run)
 else if(state==='bow')page('hold',true)
 else if(state==='put')page('tea',true)
 else if(state==='lift')page('read',true)
}
function wake(){last=now();run()}
function page(s,focus=false){
 state=s
 let nav=$('#next'),open=s==='read',r=a[6],msg='',alt=''
 nav.replaceChildren();$('#hands').hidden=s!=='take'||!!r;$('#opened').hidden=!open
 $('#stage').classList.toggle('open',open)
 C.setAttribute('aria-hidden',String(open))
 $('#letter').hidden=!open
 $('#reply').hidden=$('#opened>p').hidden=trial
 set('#make',L(trial?'edit wish':'write a wish'));set('#names',names(a).join(' · '))
 set('h1',L(r===1?'thank you':r===2?'eat something':'a red envelope'))
 function button(label,action){
  let b=el('button');b.className='go';b.textContent=L(label);b.onclick=action;nav.append(b)
 }
 if(r){
  msg=L(r===1?'i took it with both hands.':'i saved you the one with the leaf.')
  alt=L(r===1?'two hands hold out a thank-you note.':'two mandarins, one for each hand.')
 }else if(s==='take'){
  msg=L('tap both circles, together or one at a time.')
  button('take it in one tap',()=>take(2))
  alt=L('two hands offer a red envelope. a sheep and a goat wear red scarves.')+' '+covers[a[3]]
 }else if(s==='bow'||s==='hold'){
  alt=L('the goat bows, then the sheep.')
  msg=L(s==='bow'?'“after you.” “after you.”':'let’s put it away until they’ve gone.')
  if(s==='hold')button('slip it into the sleeve',()=>go('put',6.1,[0,370]))
 }else if(s==='put'||s==='tea'){
  alt=L('the envelope is tucked into a green sleeve.')
  msg=s==='tea'?L('they’ve gone to see about the tea.'):alt
  if(s==='tea')button('open the envelope',()=>go('lift',8.7,[0,494],[1.3,587],[1.6,740],[1.9,880]))
 }else if(open){
  guide($('#guide'),a[2])
  set('#words',a[4]);set('#detail',detail(a))
  if(trial){
   button('send it',()=>{clear();send(a)})
   button('edit wish',()=>edit())
   button('back to the envelope',()=>{
    load(true)
    let target=a[6]?$('h1'):pads[0]
    target.focus()
   })
  }
 }else alt=msg=L('the flap lifts.')
 C.setAttribute('aria-label',alt);set('#say',msg)
 if(focus){
  let b=open?$('#letter'):nav.firstChild||$('h1')
  b.focus({preventScroll:true})
  b.scrollIntoView({block:open?'start':'nearest'})
 }
}
function go(s,until,...notes){
 play(...(calm.matches?notes.slice(-1).map(([,hz])=>[0,hz]):notes))
 end=until;page(s);wake()
}
function take(j){
 if(sleep||job||D.open||a[6]||state!=='take'||mask&(1<<j))return
 mask|=j===2?3:1<<j
 pads.forEach((b,i)=>b.setAttribute('aria-pressed',String(!!(mask&(1<<i)))))
 if(mask===3)go('bow',4.15,[0,587],[.37,659])
 else{play([0,440]);set('#say',L('now the other hand.'))}
}
const held=new Map()
pads.forEach((b,j)=>{
 b.onpointerdown=e=>{
  if(e.button!==0||sleep||job||D.open||state!=='take')return
  held.set(e.pointerId,j)
  try{b.setPointerCapture(e.pointerId)}catch{}
 }
 b.onpointerup=e=>{
  if(held.get(e.pointerId)!==j)return
  held.delete(e.pointerId)
  if(document.elementFromPoint(e.clientX,e.clientY)===b)take(j)
 }
 b.onlostpointercapture=b.onpointercancel=e=>held.delete(e.pointerId)
 b.onclick=e=>{
  if(!e.detail||!window.PointerEvent)take(j)
  if(ac?.state==='suspended')ac.resume().catch(()=>{})
 }
})
function reset(v,preview=false){
 a=v;trial=preview;held.clear();mask=0;t=end=1.98
 for(let b of pads)b.setAttribute('aria-pressed','false')
 clear();stop();date();page('take');wake()
}
$('#large').onclick=()=>{
 let parts=[...$('#guide').children,$('#words'),$('#detail'),$('#names')].filter(e=>e.textContent)
 G.bigger(parts.map(e=>e.textContent).join('\n\n'))
 let text=$('#giftWords')
 text.replaceChildren()
 for(let e of parts){
  let line=el('span')
  if(e.lang)line.lang=e.lang
  line.dir=e.dir||'ltr';line.textContent=e.textContent
  if(text.childNodes.length)text.append('\n\n')
  text.append(line)
 }
 text.scrollTop=0;text.focus({preventScroll:true})
 $('#bigger').setAttribute('aria-label',L('in large letters'));set('#bigger button',L('close'))
}
function reply(r){clear();send([a[1],a[0],a[2],a[3],'','',r])}
$('#thanks').onclick=()=>reply(1)
$('#eat').onclick=()=>reply(2)
$('#too').onclick=()=>edit(true)
let current
function load(keepDraft=false){
 current=location.href;job?.abort();document.querySelectorAll('dialog[open]').forEach(e=>e.close())
 if(!keepDraft){
  for(let x of D.querySelectorAll('input,textarea'))x.value=''
  P.selectedIndex=sample[2];W.selectedIndex=0;k=1
 }
 set('#bad','');let v=sample
 if(location.hash||/\/you\/?$/.test(location.pathname))try{
  let u=G.read();if(!valid(u))throw 0
  u=u.map(x=>typeof x==='string'?clean(x):x)
  v=u
 }catch{set('#bad',L("part of this link is missing. here's one anyway."))}
 reset(v)
}
if(es){
 for(let b of document.querySelectorAll('a,button,summary,details p,#opened>p,h2,legend,small,label'))
  for(let x of b.childNodes)if(x.nodeType===3)x.data=L(x.data)
 for(let b of document.querySelectorAll('[aria-label]'))b.setAttribute('aria-label',L(b.getAttribute('aria-label')))
 new MutationObserver(()=>{
  for(let e of [info,...info.querySelectorAll('button')])for(let x of e.childNodes)
   if(x.nodeType===3&&dict.has(x.data))x.data=L(x.data)
  if(!box.hidden)box.setAttribute('aria-label',L('the link. use copy, or press and hold'))
 }).observe(info,{subtree:true,childList:true})
}
set('#instead',L('if you leave this blank, the sheep and the goat will tell you who bowed first.'))
greetings.forEach(([,name,s])=>P.add(new Option(L(name)+' · '+s)))
for(let s of [...wishes,L('your own words')])W.add(new Option(s))
covers.forEach((s,i)=>{
 let b=el('button'),pic=el('canvas')
 pic.width=160;pic.height=210;pic.setAttribute('aria-hidden','true')
 c=pic.getContext('2d');at(80,105);packet(i);pop()
 b.append(pic,s);b.onclick=()=>{k=i;update()};$('#covers').append(b)
})
function update(){
 clear();guide($('#example'),P.selectedIndex)
 $('#custom').hidden=W.selectedIndex!==wishes.length
 set('#chosen',wishes[W.selectedIndex]||'')
 Array.from($('#covers').children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===k)))
}
G.fit(D)
function edit(reverse=false){
 if(job||D.open)return
 if(reverse){
  $('#to').value=a[1];$('#from').value=a[0];P.selectedIndex=a[2]
  W.selectedIndex=18;$('#own').value=$('#truth').value='';k=(a[3]+1)%6
 }
 held.clear();stop();cancelAnimationFrame(raf);update();D.append(foot)
 D.style.removeProperty('--vh');D.style.removeProperty('--vt')
 D.showModal();D.scrollTop=0
}
$('#make').onclick=()=>edit()
D.oninput=clear;P.onchange=update
W.onchange=()=>{update();if(!$('#custom').hidden)$('#own').focus()}
$('#back').onclick=()=>{job?.abort();D.close()}
D.oncancel=()=>job?.abort()
D.onclose=()=>{
 if(D.open)return
 $('#season').before(foot);clear();wake()
}
function draft(){
 clear();let v=[]
 for(let id of ['to','from','own','truth']){
  let x=$('#'+id),name=v.length<2,s=id==='own'&&$('#custom').hidden?wishes[W.selectedIndex]:clean(x.value)
  if(!good(s,name?14:60)||(!s&&id==='own')){
   set('#error',L(name?'up to 14 letters per name.':id==='own'?'write a wish, up to 60 letters.':'up to 60 letters for the little detail.'))
   x.setAttribute('aria-invalid','true');x.setAttribute('aria-describedby','error');
   (name?$('.pair'):x.closest('label')).after($('#error'));x.focus();x.scrollIntoView({block:'center'});return
  }
  v.push(s)
 }
 v.splice(2,0,P.selectedIndex,k);v.push(0)
 if(valid(v))return v
 info.textContent=L('a little shorter for the link, please.')
}
$('#try').onclick=()=>{
 let v=draft();if(!v)return
 D.close();set('#bad','');reset(v,true);window.scrollTo(0,0)
 pads[0].focus()
}
$('#send').onclick=()=>{let v=draft();if(v)send(v)}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 let b=el('a');b.href=URL.createObjectURL(f);b.download=f.name;document.body.append(b)
 b.click();b.remove();setTimeout(()=>URL.revokeObjectURL(b.href),60000)
}
let ready
F.onclick=async()=>{
 if(job)return job.abort()
 if(file)return share(file)
 let prepared=ready
 let v=draft();if(!v)return
 clear();stop();cancelAnimationFrame(raf)
 let w=job=new AbortController(),opt={width:864,height:1080,fps:30}
 let controls=Array.from(D.querySelectorAll('button:not(#back):not(#film),input,select,textarea')).filter(e=>!e.disabled)
 let onProgress=x=>{if(!w.signal.aborted)F.textContent=L('cancel · {n}%',{n:Math.round(x*100)})}
 controls.forEach(e=>e.disabled=true);onProgress(0)
 try{
  let plan=prepared
  if(!plan||plan.muted!==muted){
   let movie=await import('/weightless/movie.js'),audio=null
   if(w.signal.aborted)return
   try{if(!muted)audio=louder(score(48000,seconds,events),1.9)}catch{}
   let mode=await movie.canFilm({...opt,sound:audio||false})
   if(!mode.ok&&audio){
    audio=null
    mode=await movie.canFilm({...opt,sound:false})
   }
   if(!mode.ok)throw 0
   await document.fonts?.ready
   if(w.signal.aborted)return
   plan={movie,audio,muted}
   if(mode.how!=='fast'){ready=plan;return}
  }
  let {movie,audio}=plan
  let out=await movie.film({...opt,seconds,sound:audio,signal:w.signal,onProgress,bitrate:4400000,
   draw:(ctx,t)=>frame(ctx,v,t,true)})
  if(!w.signal.aborted){
   file=new File([out.blob],'envelope.mp4',{type:'video/mp4'})
   if(!audio)info.textContent=L('silent video')
  }
 }catch{if(!w.signal.aborted)info.textContent=L('no video this time. try the link.')}
 finally{
  job=null;controls.forEach(e=>e.disabled=false)
  F.textContent=L(file?'send or save':ready?'tap to record':'as a video');wake()
 }
}
G.nap(()=>{sleep=true;held.clear();stop();job?.abort();cancelAnimationFrame(raf)},()=>{sleep=false;navigate();date();wake()})
calm.onchange=wake
function navigate(){if(current!==location.href)load()}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
setInterval(()=>{if(!sleep)date()},1000)
load()
Promise.all([400,500,600].map(n=>document.fonts?.load(n+' 24px Jost'))).then(draw,draw)
window.ENVELOPE={seconds,draw:(ctx,t)=>frame(ctx,sample,max(0,min(t,seconds)),true)}
})()
