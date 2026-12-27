/* Two sofas in two towns and one film. A firefly with a flashlight shows them to their seats, works out what time it is on both sofas, and counts them in: three, two, one, play. She’s shown people to their seats for years and never seen the end, because she has to stand by the door. It plays nothing, links to nothing and names no service. Nobody’s told they’re late. The tickets are in the link; this phone remembers your own seat: pointcast.xyz/pressplay/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 C=$('#aisle'),I=$('#status'),B=$('#link'),F=$('#film'),box=$('#box'),
 es=/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),
 {PI,sin,cos,abs,min,max,round,floor,ceil,exp}=Math,tau=PI*2,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),
 set=(q,s)=>{if($(q).textContent!==s)$(q).textContent=s},show=(q,on)=>$(q).hidden=!on,iso=s=>'\u2068'+s+'\u2069',
 copy=`
pointcast|pointcast
sound off|sin audio
sound on|sonido
retry sound|reintentar
new tickets|más boletos
three, two, one, play.|tres, dos, uno, play.
a firefly shows you to two red seats|una luciérnaga te guía hasta dos butacas rojas
two sofas. one start.|dos sofás. al mismo tiempo.
make tickets|crear boletos
try the countdown|ensayar
she’s shown people to their seats for years. she’s never seen the end. she has to stand by the door.|lleva años guiando a la gente a su butaca. nunca ha visto un final. le toca quedarse en la puerta.
what’s on?|¿qué hay hoy?
title · 24 letters|título · 24 letras
a movie|cine
an album|disco
a loaf of bread|pan al horno
a run|trote
sitting quietly|en silencio
something else|otra cosa
names on the seats · 14 letters each|nombres en las butacas · 14 letras cada uno
your seat|tu butaca
seat {n}|butaca {n}
add a seat|añadir
one less|quitar
length in minutes · optional|minutos de duración · opcional
leave it blank and bring the lights up yourself.|si lo dejas en blanco, tú decides cuándo se encienden las luces.
go back|volver
take my seat|a mi butaca
when?|¿cuándo?
in a minute|en 1 min
in five minutes|en 5 min
in half an hour|en 30 min
pick a time|otra hora
date and time|fecha y hora
phone time|hora local
UTC|UTC
that time is missing on this clock. choose another.|esa hora no existe en este reloj. elige otra.
this hour happens twice. which one?|esta hora se repite. ¿cuál prefieres?
choose a time on this clock.|elige una hora en este reloj.
that moment has passed. choose a new one.|esa hora ya pasó. elige otra.
a title, up to 24 letters.|un título de hasta 24 letras.
a name, up to 14 letters.|un nombre de hasta 14 letras.
use 1 to 1440 whole minutes or leave it blank.|escribe de 1 a 1440 minutos enteros o déjalo en blanco.
a shorter name or note will fit in the link.|prueba con un nombre o una nota más corta para que quepa en el enlace.
send ticket|enviar
rehearsal video|video de ensayo
rehearsal|ensayo
copy link|copiar
she counts you in. you press play. no player or movie links here.|ella da la señal. tú le das play. aquí no hay reproductor ni enlaces a la película.
changes travel by link. send each new ticket to everyone. open it on the same phone in the same browser.|cada cambio llega por enlace. manda el nuevo boleto al grupo. ábrelo en el mismo teléfono y navegador.
anyone with the link can read the ticket and its notes. this browser saves them with your seat.|quien tenga el enlace puede leer el boleto y las notas. este navegador los guarda junto con tu butaca.
keep this tab open. this browser can’t remember your ticket.|deja abierta esta pestaña. este navegador no puede guardar tu boleto.
these notes won’t all fit. keep both links.|no caben todas las notas. guarda los dos enlaces.
part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
The Long Way Home|El camino largo a casa
Jo|Jo
Nell|Nell
three, two, one…|tres, dos, uno…
PLAY|PLAY
hands on the button|el dedo en el botón
together.|al mismo tiempo.
a rehearsal · {title}|ensayo · {title}
try again|otra vez
until we start|para empezar
your seat · {name}|tu butaca · {name}
{time} here|{time} aquí
again at {time}|seguimos · {time}
agree on the same first frame. pause there. press play when she signals.|elijan la misma imagen para empezar. pon pausa ahí. cuando ella dé la señal, dale play.
pause at the start of the first track. press play when she signals.|pon pausa al inicio de la primera canción. cuando ella dé la señal, dale play.
loaves in at the word PLAY.|cuando diga PLAY, al horno.
find a starting line each. she’ll give the signal.|cada quien elige su salida. ella da la señal.
get comfortable. the quiet begins at PLAY.|busca una postura cómoda. el silencio empieza al ver PLAY.
get ready. she’ll give the signal.|prepárate. ella da la señal.
time together|tiempo en compañía
elapsed time|tiempo transcurrido
elapsed time · no end time set|tiempo transcurrido · sin hora de fin
joining in? match this time on your player.|¿te sumas? busca este punto en tu reproductor.
if you’ve finished, bring up the lights.|si ya terminaste, enciende las luces.
end of rehearsal.|fin del ensayo.
the usher’s light, red seats for {names}, {one} and {two}.|la luz de la acomodadora, butacas rojas para {names}, {one} y {two}.
on the armrest|apoyabrazos
the popcorn|palomitas
a blanket|una manta
the dog|perrito
an entire lasagna|una lasaña entera
pick two. the dog will make room.|elige dos. el perro se hace a un lado.
put them there|colocar
choose my seat|mi butaca
which seat is yours?|¿cuál es tu butaca?
just pick your name. nobody’s checking tickets.|elige tu nombre. aquí nadie revisa los boletos.
check our clocks|ver los relojes
wrong local time? check your phone’s time zone. the two lines above are the same moment.|¿la hora local no cuadra? revisa la zona horaria del teléfono. las dos líneas de arriba son el mismo instante.
one person reads the UTC time aloud. everyone else adjusts here to match. ahead? subtract seconds. this only changes the count on this phone.|una persona lee en voz alta la hora UTC. las demás ajustan la cuenta aquí. si tu reloj va adelantado, resta segundos. solo cambia la cuenta en este teléfono.
this ticket · {n} s|ajuste · {n} s
back 1s|−1 s
ahead 1s|+1 s
reset|cero
hold on|pausa
pause at {t}.|pausa en {t}.
pause your player at {t}.|en tu reproductor, pon pausa en {t}.
only this ticket has stopped. go back to keep the old time.|solo se detuvo este boleto. si vuelves atrás, sigue la cuenta anterior.
wait for the signal.|espera la señal.
the kettle|la tetera
the door|la puerta
i need to say something about that hat|un momento. ¿viste ese sombrero?
it’s buffering|está cargando
the cat’s on the button|el gato pisó el botón
just a minute|un momentito
when do we start again?|¿cuándo seguimos?
send the link to everyone. if two pauses cross, open both in the same browser. the later call wins. a tie gets the longer break.|manda el enlace al grupo. si se cruzan dos pausas, abre los dos enlaces en el mismo navegador. cuenta la que se pidió después. si empatan, se toma la más larga.
send the new start|enviar nueva hora
go to {t} and pause there.|ve a {t} y pon pausa.
two pauses crossed. agreed restart · {t} at {time}|se cruzaron dos pausas. reinicio · {t} · {time}
bring up the lights|encender las luces
bring up the lights?|¿encendemos las luces?
this only ends it here. the other sofa can keep going.|solo termina aquí. en el otro sofá pueden seguir.
the lights are up.|se encendieron las luces.
a day and {t}|un día y {t}
{n} days and {t}|{n} días y {t}
a note is waiting for the end.|hay una nota para cuando termine.
write a few words|dejar una nota
read the notes|leer notas
back to the clock|volver al reloj
send this ticket|enviar boleto
what did you think?|¿qué te pareció?
on trust. send yours before you read theirs. anyone with the link can read the words.|confiamos en ti. manda tu nota antes de leer las demás. quien tenga el enlace puede leerlas.
your note · 40 letters|tu nota · 40 letras
change seat|cambiar
send my note|enviar nota
a note, up to 40 letters.|una nota de hasta 40 letras.
i sent mine|ya la mandé
what we thought|qué nos pareció
open each new note when it arrives.|abre el enlace de cada nota que te llegue.
send my note again|reenviar mi nota
tell her the ending|contarle el final
how did it end?|¿cómo terminó?
just for her. stays here.|solo para ella. se queda aquí.
the ending · 120 letters|el final · 120 letras
tell the usher|contárselo
an ending, up to 120 letters.|un final de hasta 120 letras.
she sits down.|se sienta.
“oh.”|«ah».
she lets the door swing shut. “thank you for staying.”|deja que la puerta se cierre sola. «gracias por quedarte».
tell her again|otra vez
time to start. try the video again after PLAY.|ya empieza. vuelve a intentar el video después de PLAY.
one moment, then try again.|espera un momento y vuelve a intentarlo.
send or save|envía/guarda
cancel · {n}%|parar · {n}%
silent video|video sin sonido
pressplay.mp4|play.mp4
pressplay.webm|play.webm
sound in WebM · silent MP4 if off|WebM con audio · sin marcar, MP4 sin audio
no video this time. try the link.|esta vez no salió el video. prueba con el enlace.
nothing saved? open this page in your browser.|¿no se guardó? abre esta página en tu navegador.
the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
use copy or press and hold|toca copiar o mantén el dedo encima
show the link|ver enlace
copy the link|copiar enlace
link copied |enlace copiado 
 `.split('\n').filter(s=>s.includes('|')).map(s=>s.split('|')),dict=new Map(copy),
 L=(s,v={})=>(es&&dict.get(s)||s).replace(/\{(\w+)\}/g,(_,k)=>v[k]),
 list=(s,n)=>copy.slice(copy.findIndex(x=>x[0]===s)).slice(0,n).map(r=>r[+es]),
 kinds=list('a movie',6),snacks=list('the popcorn',4),reasons=list('the kettle',6),
 sample=[1,'0000000000000000',L('The Long Way Home'),0,[L('Jo'),L('Nell')],0,0,null,[0,0,2,3],[null,null],0]
// The upholstery is worn in the middle. The brass gets polished every Thursday.
let c
const cream='#fff3cc',gold='#ffc05a',teal='#237783',ink='#160d21',ruby='#ba2940',dark='#2a1224'
function at(x=0,y=0,z=1,r=0,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function pop(){c.restore()}
function fill(f,b,n=2){
 if(f){c.fillStyle=f;c.fill()}
 if(b){c.lineWidth=n;c.strokeStyle=b;c.stroke()}
}
function R(f,x,y,w,h,r=0,b,n){
 c.beginPath()
 if(r&&c.roundRect)c.roundRect(x,y,w,h,r)
 else c.rect(x,y,w,h)
 fill(f,b,n)
}
function O(f,x,y,w,h=w,r=0,b,n){c.beginPath();c.ellipse(x,y,w,h,r,0,tau);fill(f,b,n)}
function P(f,d,b,n=2){
 let a=new Path2D('M'+d)
 if(f){c.fillStyle=f;c.fill(a)}
 if(b){c.lineWidth=n;c.strokeStyle=b;c.stroke(a)}
}
const line=(b,d,n)=>P(null,d,b,n)
function stops(g,a){a.forEach((x,i)=>g.addColorStop(i/(a.length-1),x));return g}
function grad(x,y,a,b,...f){return stops(c.createLinearGradient(x,y,a,b),f)}
function halo(x,y,r,f){
 let g=c.createRadialGradient(x,y,0,x,y,r)
 stops(g,[f,f.slice(0,7)+'00']);O(g,x,y,r)
}
function brass(y,h){return grad(0,y,0,y+h,'#ffdf7c','#a14e25','#ed9638','#fff6b9','#b05c24')}
function txt(s,x,y,n,w,f=cream,serif=false){
 c.font=serif?'italic bold '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif'
 c.direction=G.way(s);c.fillStyle=f;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y,w)
}
function twinkle(x,y,r,f=cream){
 at(x,y,r/10);P(f,'0 -13Q1 -1 9 0Q1 1 0 13Q-1 1 -9 0Q-1 -1 0 -13Z');pop()
}
function bulb(x,y,z=1){
 halo(x,y,14*z,'#ffa62a99');O('#fc9a2e',x,y,4.6*z);O('#fff7b7',x,y,3.4*z)
}
const grain=el('canvas')
{
 grain.width=grain.height=144
 let g=grain.getContext('2d'),a=g.createImageData(144,144),s=772
 for(let i=0;i<a.data.length;i+=4){
  s=(Math.imul(1664525,s)+1013904223)>>>0
  a.data.fill(s%2?255:0,i,i+3);a.data[i+3]=s>>>28
 }
 g.putImageData(a,0,0)
}
function draw(g,w,h,scene){
 c=g;let W=g.canvas.width,H=g.canvas.height,z=min(W/w,H/h)
 at();c.lineCap=c.lineJoin='round';R('#120917',0,0,W,H)
 at((W-w*z)/2,(H-h*z)/2,z)
 R('#170c20',0,0,w,h);c.clip()
 scene()
 at(0,0,.61);R(c.createPattern(grain,'repeat'),0,0,w*2,h*2);pop()
 pop();pop()
}
function theater(){
 R(grad(0,0,0,550,'#200e24','#43203b','#1f1930','#190b1c'),0,0,600,550)
 for(let j=0;j<24;j++){
  at(300,202,1,j*tau/24)
  P('#eb826c12','0 0L-18 -430H17Z');pop()
 }
 for(let k of [-1,1]){
  at(300,0,k,0,1)
  P(grad(112,0,302,0,'#341025','#8c2137','#421029'),'92 -12Q213 63 238 122Q274 213 190 316H325V-12Z',ink,5)
  for(let i=0;i<6;i++){
   line(i%2?'#540f26':'#a32b3b',(106+i*41)+' -8Q'+(329+i*6)+' 113 '+(211+i*27)+' 307',22)
  }
  for(let j=0;j<2;j++)line(j?'#f59b43':'#491525','91 '+(-9+j*5)+'Q248 143 304 116',j?3:10)
  P('#6d2533','0 0H318V28Q153 5 0 26Z')
  line('#bb7036','0 26Q153 5 318 28',4)
  for(let i=0;i<6;i++)bulb(125+32*i,16,.81)
  at(264,130);halo(0,6,99,'#ff913670')
  for(let j=-2;j<=2;j++){
   let h=43-abs(j)*9;R('#692a21',j*10-5,-h,10,h+22,4)
   R(grad(0,-h,0,18,cream,gold,'#b93f26'),j*10-3,2-h,6,h+10,3)
  }
  P(brass(9,36),'-28 11H28L0 46Z');O(gold,0,44,4);pop()
  pop()
 }
 for(let j=0;j<4;j++){
  let z=38+j*15
  for(let i=-1;i<ceil(600/z)+2;i++){
   let x=i*z+(j%2)*z*.5,y=182+j*39-((x-300)/65)**2
   R(j%2?'#4b1429':'#5b152b',x-z/2,y,z*.98,z*1.13,z*.29,'#220d23',4)
   line('#ad3743',x-z*.35+' '+(y+7)+'q'+z*.31+' -9 '+z*.65+' 0',2)
  }
 }
 R(grad(0,148,0,365,'#19092300','#160e21e6'),0,144,600,250)
 for(let i=0;i<44;i++)O('#ffe5a955',11+i*139%577,32+i*47%233,i%4*.42+.45)
}
function sign(s,x,y,z=1){
 at(x,y,z)
 let d='-186 -39H-153L-138 -54H138L153 -39H186V39H153L138 54H-138L-153 39H-186Z'
 P('#2e1623',d,13);P('#69232a',d,gold,3.2)
 R(grad(0,-34,0,34,'#ffe1a3','#fff5cb','#ffc37c'),-172,-33,344,66,6,'#421420',4)
 for(let i=-6;i<=6;i++){bulb(i*21,-44,.81);bulb(i*21,44,.81)}
 for(let k of [-1,1]){twinkle(k*160,-43,6);twinkle(k*160,43,6)}
 let lines=G.fold(s,14,2)
 if(lines.length===1&&G.letters(s).length>11&&!s.includes(' ')&&/[^\u0000-\u024f]/u.test(s)){
  let a=G.letters(s),m=ceil(a.length/2)
  if(!/\p{Script=Arabic}/u.test(s))lines=[a.slice(0,m).join(''),a.slice(m).join('')]
 }
 lines.forEach((l,i)=>txt(l,0,(i-(lines.length-1)/2)*28,lines.length>1?26:37,317,dark))
 pop()
}
function chair(x,y,z,r,name,selected){
 at(x,y,z,r)
 O('#0d0718a0',0,112,121,28)
 for(let k of [-1,1])R('#110f20',k*72-9,72,19,62,6,'#563146',4)
 let d='-94 64L-100 -87Q-104 -155 -44 -160Q0 -165 44 -160Q103 -154 100 -87L94 64Z'
 P('#210f21',d,16);P(grad(-92,-128,84,50,'#ff6854','#c52338','#82122f','#4c1028'),d,'#ee7251',3)
 let back='-80 43L-87 -81Q-87 -139 -43 -143Q1 -149 43 -143Q88 -138 86 -81L82 43Z'
 P(grad(0,-148,0,34,'#ec4446','#b51c35','#8c132d','#5c1128'),back,'#77112a',4)
 for(let i=-2;i<3;i++){
  let x=i*30
  line('#49112871',x+' -76l'+(-i*3)+' 110',3)
  line('#ff756343',x+3+' -73l'+(-i*3)+' 107',2)
  O('#640d25',x,-31+abs(i)*3,4,6);O('#e74643',x,-28+abs(i)*3,2.5)
 }
 let cushion='-77 7Q0 -9 77 7Q102 36 96 83Q75 109 -75 102Q-103 93 -95 49Z'
 P(grad(0,0,0,104,'#850f2a','#dc283a','#fa5746','#9c132b','#510d23'),cushion,ink,5)
 line('#f87a4c','-92 66Q0 79 93 66',3)
 line('#67182a','-90 70Q1 83 92 70',3)
 for(let i of [-1,1]){
  at(i*99,-9)
  R('#28142a',-17,-29,34,126,15,'#190e20',5)
  R(grad(-12,0,16,0,'#cf703c','#7d2a25','#4a1a23'),-17,-34,34,99,14,ink,4)
  R(brass(53,19),-17,53,34,19,7,ink,3);O(cream,0,61,3);pop()
 }
 if(name){
  if(selected)halo(0,-99,119,'#ffce4e6b')
  R(ink,-81,-121,162,52,12)
  R(selected?'#fff1b4':'#ffd38a',-78,-119,156,46,10,'#a85a27',2)
  R(null,-73,-114,146,36,6,'#bc7038',1)
  txt(name,0,-96,27,136,dark)
  if(selected)twinkle(0,-134,7)
 }
 pop()
}
function item(i,x,y,z,r=0){
 at(x,y,z,r);O('#190d1e77',0,37,52,10)
 if(i===0){
  let d='-40 -26H40L30 40Q0 50 -30 40Z'
  P(cream,d,ink,4)
  for(let j=-2;j<=2;j++)P('#db3b34',(j*16-5)+' -25h10l'+(-3*j-1)+' 67h-8Z')
  for(let j=0;j<22;j++){
   let x=j*31%71-35,y=-22-j*63%29-14*cos(x/21)
   O('#ffdb65',x,y,9,8,.2,'#ca7827',1.5);O(cream,x-1,y-3,7,6)
  }
  R('#f24a3d',-43,-25,86,10,4,ink,2);O('#f6bf47',0,11,19,18,0,ink,2);twinkle(0,11,12,ink)
 }else if(i===1){
  R('#216574',-51,-34,97,70,14,ink,4)
  R('#398e93',-47,-31,92,55,10)
  for(let j=0;j<6;j++){
   R('#ffebba',-39+15*j,-31,3,56);line('#ffb762',(-38+j*15)+' 30l-3 16',4)
  }
  for(let j=-1;j<2;j++)R('#ffe8ad99',-47,j*16-6,92,5)
  R('#b74d35',-10,-35,21,74,4);P(gold,'-3 0Q-46 -34 -25 1L-4 5Q28 18 22 -9Q20 -21 -3 0');O(cream,-2,3,6)
 }else if(i===2){
  O('#a45032',0,17,34,28,0,ink,4)
  R('#c23436',-29,6,58,15,6);O(gold,0,19,7)
  for(let k of [-1,1]){
   O('#f7ad61',22*k,35,15,10,0,ink,3)
   O('#81402e',35*k,-10,18,34,-k*.36,ink,3)
  }
  O('#f7ad61',0,-13,33,32,0,ink,3)
  P(cream,'-8 -43L-4 -20L-12 -4H15L3 -21L9 -43')
  for(let k of [-1,1]){O(ink,14*k,-17,5,7);O(cream,14*k-1,-19,2);O(cream,7*k,0,10,9)}
  O(ink,0,-6,8,6);O('#f9656d',2,10,5,8);line(ink,'-9 5q10 6 18 0',2)
 }else{
  P('#b9e1df','-70 -4L-56 34Q-48 43 51 39L70 -4Z',ink,4)
  P('#48889b','-58 8L58 7L49 32L-48 34Z')
  for(let j=0;j<3;j++){
   R(j===2?'#f59c29':'#b94020',-58,7-j*14,116,16,6,'#6b2224',2)
   line('#ffcd63','-54 '+(10-j*14)+'q8 6 17 0t17 0t17 0t17 0t17 0t20 0',5)
  }
  O('#ffda5b',0,-24,57,13,0,'#a93f24',3)
  for(let j=0;j<19;j++)O(j%4?'#e87823':'#fff3a6',j*43%98-47,-30+j*31%14,6,3,.2)
  for(let k of [-1,1]){
   O('#61a039',9*k,-32,13,6,-k*.48)
   line('#ace0da',k*58+' 5h'+k*15+'v9h'+(-k*15),6)
   line('#fff4ccaf',k*31+' -43q-11 -9 0 -20t0 -17',3)
  }
 }
 pop()
}
// Those cuffs have seen the first ten minutes of everything.
function usher(x,y,z,t,fingers=-1,door=false){
 at(x,y,z,.06*sin(t*2))
 let a='#1c1528',mint='#87d9bb',shell='#2e8790'
 halo(42,39,144,'#ffb32468')
 for(let k of [1,-1]){
  at(k*26,7,1,k*(.68+.12*sin(21*t)))
  O('#a7eff3ac',k*12,-35,19,44,k*.2,'#fcefb8',2)
  line('#dbffef','0 0q'+k*21+' -37 '+k*18+' -70',1.5);pop()
 }
 for(let k of [-1,1]){
  line(a,k*10+' 44q'+k*8+' 27 '+k*15+' 26',7)
  O(a,25*k,72,12,7,-k*.3);O('#eac98e',28*k,69,5,1.7)
 }
 O('#c07123',34,32,32,29,.5,a,4);halo(46,43,80,'#ffdd4cd9')
 O(grad(33,25,58,61,'#fda125','#fff58a','#fffdf1'),46,43,24,23,.6,'#ffcf54',2)
 halo(49,45,43,'#fff69e99');twinkle(57,50,8)
 P(grad(-25,0,26,18,'#144257',teal,'#183549'),'-22 -8Q-45 34 -25 50Q0 59 27 43Q28 9 15 -11Z',a,4)
 line(gold,'-29 38Q-3 51 25 34',4)
 for(let j=0;j<3;j++)O(gold,0,15+j*10,3)
 line(a,'18 6Q57 12 29 32',13);line(mint,'18 5Q53 9 31 30',8)
 O(cream,25,31,10,9,0,a,3)
 for(let i=0;i<3;i++)line('#ad734e',(19+i*4)+' 31l2 5',1)
 for(let i of [-1,1]){
  line(a,i*12+' -59q'+i*10+' -49 '+i*34+' -43',4)
  halo(i*47,-102,17,'#ffda4cbb');O(gold,i*47,-102,6);O(cream,i*47-1,-104,3)
 }
 O(grad(-48,-67,40,0,'#5ac4ba','#163f56','#242039'),-3,-33,50,42,0,a,4)
 P(grad(0,-65,0,11,'#fff1af','#ffce72','#ed873f'),'-46 -27Q-49 -63 -10 -48Q22 -72 35 -36Q42 -5 -5 1Q-40 4 -46 -27Z',a,2)
 for(let k of [-1,1]){
  let u=k*19-7
  if(t%4.9>4.72)line(a,(u-8)+' -28q8 -5 16 0',4)
  else{
   O(a,u,-29,6.9,10.7,-.06);O('white',u-2,-33,2.9)
   line(a,(u+4*k)+' -33l'+k*6+' -4',2)
  }
  O('#f57f53',k*28-5,-16,9,4.6)
 }
 line('#7d331e',door?'-15 -14Q-7 -5 4 -16':'-14 -14Q-7 -6 1 -15',3)
 at(-6,-67,1,-.11)
 P('#ae243c','-33 0L-31 -22Q0 -34 33 -22L35 3Z',a,4)
 O('#ef4e4b',1,-23,32,8,0,gold,2)
 R('#702338',-35,-10,71,13,3,gold,2)
 O(a,-6,4,40,7);twinkle(0,-9,8,gold);pop()
 P(ruby,'-4 7Q-31 -7 -20 16L-5 10Q19 20 11 0Z',a,2);O(gold,-4,8,4)
 let active=fingers>=0,hy=active?-44:23+sin(t*3)*5,hx=active?-85:-59
 let arm='-22 11Q-54 45 '+hx+' '+hy
 line(a,arm,14);line(mint,arm,8)
 at(hx,hy,active?1.27:.9,active?-.12:-1.22)
 R(cream,-10,-5,21,13,4,a,2)
 O(cream,0,-16,16,15,0,a,2.8)
 for(let j=0;j<3;j++){
  let v=8-j*9,end=j<fingers?[-47,-51,-45][j]:-25
  line(a,v+' -21L'+v*1.6+' '+end,11);line(cream,v+' -20L'+v*1.6+' '+end,6.5)
 }
 line(a,'13 -14L1 -20',11);line(cream,'13 -14L1 -20',6.8)
 if(fingers===1)twinkle(15,-62,8)
 pop();pop()
}
function aisle(u,t){
 R(grad(0,0,0,550,'#0c0818','#241125','#181227'),0,0,600,550)
 at(300,80+u*46,1+u*.4)
 P('#53172b','-21 0H21L194 500H-194Z')
 for(let j of [-1,1]){
  line('#b4632a',j*22+' 0L'+j*196+' 500',3)
  for(let i=0;i<9;i++){
   let q=(i+1+(u*3%1))/10,y=q*q*470
   bulb(j*(23+y*.34),y,q)
   for(let k=0;k<3;k++){
    let x=j*(27+y*.36+(k+.5)*q*148)
    R(grad(0,y-112*q,0,y,'#8a2136','#240d1c'),x-72*q,y-112*q,144*q,125*q,34*q,ink,4*q)
    line('#aa4330',x-52*q+' '+(y-96*q)+'q'+52*q+' '+(-15*q)+' '+104*q+' 0',2*q)
   }
  }
 }
 pop()
 R(grad(0,0,0,550,'#090719eb','#11081954'),0,0,600,550)
 for(let j=1;j<14;j++){
  let v=max(0,u-j*.018)
  O('#ffcc62a0',300+82*v*sin(v*6.6)+125*v*v,86+v*260+13*sin(t*4-j*.38),2.5-j*.15)
 }
 let x=300+82*u*sin(6.6*u)+125*u*u,y=86+260*u+13*sin(4*t)
 halo(x,y,83+44*u,'#ffbf4b8f');usher(x,y,.093+.96*u,t)
 R('#0b0616'+Math.round(255*(1-E(u*6))).toString(16).padStart(2,'0'),0,0,600,550)
}
function house(p,t,walk,dim,beat,end,seat,still=false){
 let pair=p[8].slice(2),names=p[4],count=names.length,turn=seat<0?0:seat
 if(walk<1)aisle(walk,t)
 if(walk<.71)return
 at();c.globalAlpha=E((walk-.71)/.29)
 let bob=still?0:sin(t*2)*5
 at(300,295,.89+E((walk-.71)/.29)*.11);c.translate(-300,-295)
 theater()
 if(seat!==-2)sign(p[2],300,85)
 if(count<=2){
  for(let i of [-1,1])chair(300+224*i,365,.99,.04*i,'',false)
  R('#15091aca',0,211,600,339)
 }
 let front=count===2?[0,1]:[turn,(turn+1)%count],rest=names.map((_,i)=>i).filter(i=>!front.includes(i))
 rest.forEach((j,i)=>chair(300+(i-(rest.length-1)/2)*132,283,.605,0,names[j],false))
 let y=403+(rest.length?21:0),z=rest.length?.85:1
 for(let k=0;k<2;k++)chair(300+(k?112:-112)*z,y,z,k?.038:-.038,names[front[k]],seat===front[k])
 at(300,y+21,z)
 R('#230e1c',-17,-25,34,136,7,ink,4)
 R(brass(-5,12),-14,-5,28,12,4)
 R('#532035',-80,-10,160,47,18,ink,4)
 R(grad(0,-17,0,25,'#ac6343','#4e202b'),-81,-17,162,43,15,'#df9049',3)
 pair.forEach((k,i)=>item(k,pair.length===1?28:i?44:-44,i?-26:-22,pair.length===1?1.12:k===3?.74:.80,i?.12:-.12))
 pop()
 R(grad(0,480,0,550,'#11081800','#100916d9'),0,472,600,78)
 R('rgba(8,5,25,'+(.67*dim)+')',0,0,600,550)
 if(beat>=0){
  let play=beat===0
  halo(210,282,261,'#19091de0')
  txt(play?L('PLAY'):String(beat),180,281,play?129:276,300,cream)
  if(play)for(let j of [-1,1])for(let i=-3;i<=3;i++)twinkle(172+i*44,276+j*(115+12*cos(i)),i?6:12,gold)
 }
 let active=beat>=0
 if(seat===-2){}
 else if(end)usher(462,284+bob,1.38,t,-1,true)
 else usher(active?491:rest.length?502:483,active?321+bob:rest.length?127+bob:187+bob,active?1.40:rest.length?.9:1.11,t,beat)
 pop();pop()
}
function poster(){
 R(grad(0,0,0,630,'#361228','#1a1022'),0,0,1200,630)
 at(517,0,1.148);house({...sample,4:['',''],8:[0,0,3]},0,1,.06,-1,false,-2,true);pop()
 R(grad(0,0,626,0,'#200f22','#44142a','#200f22','#200f2200'),0,0,630,630)
 for(let k of [-1,1]){
  at(270,315,k,0,1)
  for(let j=0;j<3;j++)line('#d2944f',(241-j*10)+' -304V-243L'+(213-10*j)+' -218H-1',2)
  for(let i=0;i<9;i++)bulb(13+i*23,-232,1.2)
  pop()
 }
 R(grad(0,363,0,591,'#271325','#1e0e23'),14,373,506,233,23)
 txt(L('three, two, one…'),241,221,72,397,cream,true)
 txt(L('PLAY'),244,348,179,386,gold)
 for(let i=0;i<15;i++)bulb(66+i*28,459,1.2)
 usher(639,363,1.79,1,3)
}
const seconds=14
function movie(g,t,p){
 if(g.canvas.width>g.canvas.height)return draw(g,1200,630,poster)
 draw(g,600,750,()=>{
  R(grad(0,0,0,750,'#0c0918','#4e1426','#0c0918'),0,0,600,750)
  at(0,86);R(ink,0,0,600,550);c.clip()
  let b=t<9?-1:t>=12?0:12-floor(t)
  house(p,t,K(t/4.7),E((t-6.2)/3),b,false,-1)
  pop()
  if(t>4.1){
   c.globalAlpha=E((t-4.1)/.6)
   for(let j of [73,650])for(let i=0;i<18;i++)bulb(20+33*i,j,.7)
   txt(t<9?L('hands on the button'):L('together.'),300,696,34,550,cream)
   txt(L('rehearsal'),300,36,34,550,gold,true)
  }
 })
}
// A fold in cellophane, the seat hinge, then the two parts of the projector catch.
function score(seq,len,ctx){
 const rate=48000,count=round(rate*len)
 let b=ctx?ctx.createBuffer(1,count,rate):new AudioBuffer({length:count,sampleRate:rate,numberOfChannels:1})
 let a=b.getChannelData(0),s=131
 function voice(t,d,fn){
  let low=0
  for(let i=0,j=round(rate*t);i<rate*d&&j+i<count;i++){
   let v=i/rate,h=v/d
   s=Math.imul(1664525,s)+1013904223>>>0
   let noise=s/2147483648-1
   low+=.23*(noise-low)
   a[j+i]+=min(1,v*1600,(1-h)*44)*fn(v,h,noise,low)
  }
 }
 for(let [t,k] of seq){
  if(k===0){
   let phase=0
   voice(t,1.06,(v,h,n,l)=>{
    phase+=tau*(167+82*sin(h*3.7)+8*sin(44*v)+1.7*n)/rate
    return .081*sin(PI*h)**2*(sin(phase)+.33*sin(2*phase)+.86*l)*(.7+.3*sin(89*v))
   })
   voice(t+.79,.36,(v,h,n,l)=>.16*exp(-14*v)*(sin(v*391)+1.5*l))
  }else if(k===1){
   for(let i=0;i<92;i++){
    let j=i/92
    voice(t+2.3*j+.044*sin(134*j),.023+.018*cos(i),(v,h,n,l)=>.053*exp(-9*h)*(n-l)*(.65+.35*cos(i*8)))
   }
  }else if(k===2){
   voice(t,.16,(v,h,n,l)=>.176*exp(-24*v)*(sin(2*PI*781*v)+.21*sin(2*PI*1552*v)+l))
  }else{
   for(let j of [0,.047,.089])voice(t+j,.24,(v,h,n,l)=>.29*exp(-44*v)*(l+sin((j?1500:3120)*v)+.18*n))
   voice(t+.014,.81,(v,h,n,l)=>.087*exp(-4.9*v)*(sin(tau*523*v)+sin(tau*784*v)+sin(tau*1046*v)))
  }
 }
 return b
}
const music=()=>score([[4.4,0],[5.55,1],[9,2],[10,2],[11,2],[12,3]],seconds)
let ac,watch,schedule,scheduledAt
function sound(){
 set('#sound',L(retry?'retry sound':muted?'sound off':'sound on'))
 $('#sound').setAttribute('aria-pressed',String(!muted&&!retry))
}
function unschedule(){
 if(schedule)try{schedule.stop()}catch{}
 schedule=null
}
function hush(){
 clearTimeout(watch);unschedule();G.close(ac);ac=null;G.loud(false)
}
function fail(a){
 if(a&&ac!==a)return
 hush();muted=true;retry=true;sound()
}
function arm(){
 if(!ac||ac.state!=='running'||filmJob||mode==='home'||mode==='make'||paused||ended)return
 let t=startOf(p)-now(),at=ac.currentTime+t/1000
 if(schedule&&abs(scheduledAt-at)>.15)unschedule()
 if(schedule||t>10500||t<0)return
 try{
  let source=ac.createBufferSource()
  source.buffer=score([[0,2],[1,2],[2,2],[3,3]],4,ac);source.connect(ac.destination)
  let zero=at-3
  source.start(max(zero,ac.currentTime),max(0,ac.currentTime-zero))
  scheduledAt=at;schedule=source
 }catch{fail(ac)}
}
function listen(){
 if(muted||away||filmJob)return
 if(ac&&ac.state==='running'){arm();return}
 hush()
 let a
 try{
  G.loud(true);a=ac=new(window.AudioContext||window.webkitAudioContext)()
  let running=false,mark=a.currentTime
  a.onstatechange=()=>{
   if(a!==ac)return
   if(a.state==='running'){running=true;arm()}
   else if(running||a.state==='interrupted'||a.state==='closed')fail(a)
  }
  let s=a.createBufferSource()
  let counting=(real()||mode==='demo')&&abs(startOf(p)-now())<=10500
  s.buffer=counting?a.createBuffer(1,1,a.sampleRate):score([[0,2]],.2,a)
  s.connect(a.destination);s.start()
  a.resume().then(()=>{if(ac===a){running=a.state==='running';arm()}},()=>fail(a))
  watch=setTimeout(()=>{if(a===ac&&(a.state!=='running'||a.currentTime<=mark))fail(a)},900)
 }catch{fail(a)}
}
$('#sound').onclick=()=>{
 if(filmJob)return
 muted=!muted;retry=false;sound()
 if(muted)hush();else listen()
}
function interrupt(){
 if(ac&&!muted){retry=true;muted=true;sound()}
 hush()
}
// A ticket carries one absolute start and, after a pause, a fresh start at a whole-second position.
// [version, show, title, kind, seats, start ms, duration seconds, pause, armrest, reviews, sending seat]
const clean=s=>s.normalize().trim().replace(/\s+/gu,' '),
 int=(x,n)=>Number.isSafeInteger(x)&&x>=0&&x<=n,
 word=(s,n)=>typeof s==='string'&&s.length<=1024&&s===clean(s)&&G.letters(s).length<=n&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&
 !/[\p{Cc}\u061c\u200e\u200f\u2028-\u202e\u2066-\u206f\ud800-\udfff\ufeff]/u.test(s),
 fits=p=>G.write(p).length<=4020,
 route=location.origin+'/es/pressplay/you/#',pad=n=>String(n).padStart(2,'0'),
 seed=()=>crypto.getRandomValues(new Uint32Array(1))[0],
 hex=()=>seed().toString(16).padStart(8,'0'),
 stamp=x=>int(x,4133980799999)&&x>=946684800000,
 tuple=(x,n)=>Array.isArray(x)&&x.length===n,
 change=x=>stamp(x[0])&&int(x[1],4294967295)
function valid(p){
 if(!tuple(p,11))return false
 let [v,id,title,k,a,start,len,h,r,notes,who]=p
 if(v!==1||typeof id!=='string'||!/^[a-f0-9]{16}$/.test(id)||!word(title,24)||!int(k,5)||
 !Array.isArray(a)||a.length<2||a.length>6||!a.every(x=>word(x,14))||!int(who,a.length-1)||
 !stamp(start)||!int(len,86400)||!tuple(notes,a.length)||!notes.every(x=>x===null||word(x,40)))return false
 if(h!==null&&!(tuple(h,5)&&change(h)&&int(h[2],floor((h[0]-start)/1000))&&(!len||h[2]<len)&&stamp(h[3])&&h[3]>h[0]&&int(h[4],5)))return false
 return tuple(r,4)&&(change(r)||r[0]===0&&r[1]===0)&&int(r[2],3)&&int(r[3],3)&&r[2]!==r[3]&&fits(p)
}
const key=p=>'pressplay.1.'+p[1],
 newer=(a,b)=>{
  if(!a||!b)return !!a
  if(a[0]!==b[0])return a[0]>b[0]
  if(a.length===5&&b.length===5&&a[3]!==b[3])return a[3]>b[3]
  return a[1]!==b[1]?a[1]>b[1]:JSON.stringify(a)>JSON.stringify(b)
 },
 same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),
 sameShow=(a,b)=>same(a.slice(0,7),b.slice(0,7)),
 startOf=p=>p[7]?.[3]??p[5],atSecond=p=>p[7]?.[2]||0
function timer(seconds){
 let n=max(0,floor(seconds)),h=floor(n/3600)
 return (h?h+':'+pad(floor(n/60)%60):floor(n/60))+':'+pad(n%60)
}
function instant(t,utc=false){
 let d=new Date(t),opt={weekday:'short',month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit',second:'2-digit'}
 if(utc)opt.timeZone='UTC'
 let n=utc?0:-d.getTimezoneOffset()
 return d.toLocaleString(es?'es-MX':'en-US',opt)+' UTC'+(n?(n<0?'−':'+')+pad(floor(abs(n)/60))+':'+pad(abs(n)%60):'')
}
function localInput(ms){
 let d=new Date(ms)
 return [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')+'T'+pad(d.getHours())+':'+pad(d.getMinutes())
}
// Round-trip the fields. A missing spring hour has no solution, a repeated fall hour can have two.
function times(raw,utc){
 if(!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(raw))return []
 let t=Date.parse(raw+'Z')
 if(!stamp(t)||new Date(t).toISOString().slice(0,16)!==raw)return []
 if(utc)return [t]
 let offsets=new Set()
 for(let i=-36;i<=36;i+=3)offsets.add(new Date(t+i*3600000).getTimezoneOffset())
 return [...offsets].map(x=>t+x*60000).filter(x=>stamp(x)&&localInput(x)===raw).sort((a,b)=>a-b)
}
let p=sample,mode='home',seat=0,offset=0,signed=false,ended=false,paused=null,away=false,
 arrival=0,lights=0,here,filmJob,file,editMode,muted=true,retry=false,conflict='',stored=true,
 previous='',lastFrame='',slow=0,wake,raf,which='',didPlay=false
const now=()=>Date.now()+offset*1000,real=()=>mode==='live',
 ending=()=>!!(p[6]&&now()>=startOf(p)+(p[6]-atSecond(p))*1000),
 phase=()=>{
  let ms=(paused?.[0]??now())-startOf(p),rest=ceil(-ms/1000),pos=atSecond(p)+max(0,floor(ms/1000))
  let end=ended||!paused&&(mode==='demo'?ms>=1400:!!p[6]&&pos>=p[6])
  let beat=end||paused||ms< -3000||ms>=1400||ms>=0&&!didPlay?-1:max(0,rest)
  return {ms,rest,pos:p[6]?min(p[6],pos):pos,end,beat}
 }
const visits=new Map()
function restore(a){
 let k=key(a),local=visits.get(k)
 if(local&&!sameShow(a,local[0]))local=null
 try{
  let s=localStorage.getItem(k)
  if(!s||s.length>9000)return local
  let r=JSON.parse(s)
  if(tuple(r,5)&&valid(r[0])&&sameShow(a,r[0])&&(int(r[1],a[4].length-1)||r[1]===-1&&a[4].length>2)&&typeof r[2]==='number'&&
    int(r[2]+10,20)&&typeof r[3]==='boolean'&&typeof r[4]==='boolean'){
   if(!local)return r
   let merged=join(local[0],r)
   return [merged,local[1],local[2],local[3]&&!!merged[9][local[1]],local[4]&&same(local[0][7],merged[7])]
  }
 }catch{stored=false}
 return local
}
function save(){
 if(!real())return
 let k=key(p),v=[p,seat,offset,signed,ended]
 visits.delete(k);visits.set(k,v)
 if(visits.size>12)visits.delete(visits.keys().next().value)
 try{localStorage.setItem(k,JSON.stringify(v))}catch{stored=false}
 if(!stored)set('#saved',L('keep this tab open. this browser can’t remember your ticket.'))
}
function join(a,r){
 // Union inscriptions from separate links. A different pause never puts an earlier one back.
 let other=r[0],winner=newer(other[7],a[7])?other:a
 let h=a[7],k=other[7]
 if(h&&k&&!same(h,k)){
  conflict=h[0]<k[3]&&k[0]<h[3]?decision(winner[7]):''
 }
 let out=a.slice()
 out[7]=winner[7]
 if(newer(other[8],a[8]))out[8]=other[8]
 out[9]=a[9].map((s,i)=>i===r[1]&&r[3]?other[9][i]||s:s||other[9][i])
 if(!fits(out)){
  out[9]=a[9].slice()
  if(!fits(out))out[9]=other[9].slice()
  if(!fits(out))out[9]=out[9].map(()=>null)
  set('#saved',L('these notes won’t all fit. keep both links.'))
 }
 return out
}
function install(a){
 let old=restore(a)
 if(old){
  p=join(a,old);seat=old[1];offset=old[2];signed=old[3]&&!!p[9][seat];ended=old[4]&&same(old[0][7],p[7])
 }else{p=a;seat=p[4].length>2?-1:1-p[10]}
 if(same(a,p))save();else remember()
}
function remember(){
 save()
 if(real())try{history.replaceState(null,'',route+G.write(p));here=location.href}catch{}
}
function clear(){
 I.replaceChildren();B.hidden=true;B.value=''
}
function discard(){
 clear();file=null;set('#film',L('rehearsal video'))
}
function send(v){
 if(!valid(v))return warn('a shorter name or note will fit in the link.')
 G.send(route+G.write(v),{info:I,box:B})
}
function runningCue(){
 if(p[3]>1)return L('time together')
 return L(p[6]?'elapsed time':'elapsed time · no end time set')
}
function button(parent,text,fn,cls=''){
 let e=el('button');e.type='button';e.textContent=text;e.className=cls
 e.onclick=()=>{if(!away&&!filmJob)fn(e)}
 parent.append(e);return e
}
function para(parent,s,cls=''){
 let a=el('p');a.textContent=s;a.className=cls;parent.append(a);return a
}
function input(parent,text,kind='text'){
 let a=el('label'),b=el('input')
 a.textContent=text;b.autocomplete='off';b.type=kind
 if(kind==='text')b.dir='auto'
 a.append(b);parent.append(a);return b
}
function group(parent,items,index,fn){
 let row=el('div');row.className='row';parent.append(row)
 function mark(){Array.from(row.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))}
 items.forEach((s,i)=>button(row,s,()=>{index=i;mark();fn(i)}))
 mark();return row
}
function resetError(){
 $('#maker>.row:last-child').before($('#error'))
 $('#buttons').before($('#problem'))
 set('#error','');set('#problem','')
 document.querySelectorAll('[aria-invalid]').forEach(a=>{a.removeAttribute('aria-invalid');a.removeAttribute('aria-describedby')})
}
function warn(text,field){
 let err=box.open?$('#problem'):mode==='make'?$('#error'):I
 err.textContent=L(text)
 if(field){
  field.setAttribute('aria-invalid','true');field.setAttribute('aria-describedby',err.id)
  let anchor=field.closest('#names')||field.closest('label')
  anchor.after(err);field.focus()
 }else err.scrollIntoView({block:'nearest'})
}
function topPage(e=$('h1')){
 e.focus({preventScroll:true});window.scrollTo(0,0)
}
function timePicker(parent,resume=false){
 let f=el('fieldset'),l=el('legend')
 l.textContent=L(resume?'when do we start again?':'when?')
 f.append(l);parent.replaceChildren(f)
 let minWait=resume?60000:300000,kind=0,utc=false,chosen=0
 group(f,resume?list('in a minute',2).concat(L('pick a time')):list('in five minutes',3),0,i=>{
  kind=i;custom.hidden=i!==2;resetError();refresh()
 })
 let custom=el('div');custom.hidden=true;f.append(custom)
 let field=input(custom,L('date and time'),'datetime-local')
 field.value=localInput(ceil((now()+1800000)/60000)*60000)
 group(custom,[L('phone time'),'UTC'],0,i=>{utc=!!i;resetError();refresh()})
 let check=el('div');custom.append(check)
 function refresh(){
  check.replaceChildren();chosen=0
  if(kind!==2)return
  let a=times(field.value,utc)
  if(!a.length)return para(check,L('that time is missing on this clock. choose another.'))
  if(a.length===1){chosen=a[0];para(check,instant(chosen))}
  else{
   para(check,L('this hour happens twice. which one?'))
   group(check,a.map(t=>instant(t)),-1,i=>{chosen=a[i];resetError()})
  }
 }
 field.oninput=refresh
 return ()=>{
  let t=kind===2?chosen:floor((now()+(kind?(resume?300000:1800000):minWait))/1000)*1000
  if(kind===2){
   let options=times(field.value,utc)
   if(!options.includes(t)){
    refresh()
    if(options.length>1){
     let first=check.querySelector('button')
     first.focus();first.scrollIntoView({block:'nearest'})
    }else warn(options.length?'choose a time on this clock.':'that time is missing on this clock. choose another.',field)
    return
   }
  }
  if(t<=max(now(),resume?paused[0]:0)){
   warn('that moment has passed. choose a new one.',kind===2?field:undefined);return
  }
  return t
 }
}
let kind,when,before
function addName(s=''){
 let names=$('#names'),i=names.children.length
 if(i>=6)return
 let b=input(names,i?L('butaca {n}',{n:i+1}):L('your seat'))
 b.value=s
 show('#remove',i>=2);show('#add',i<5)
 return b
}
function make(){
 before=mode;mode='make';discard();unschedule()
 screen();resetError();$('#names').replaceChildren();$('#kinds').replaceChildren()
 kind=0;group($('#kinds'),kinds,0,i=>{kind=i})
 addName();addName()
 $('#title').value=$('#length').value=''
 when=timePicker($('#when'));topPage($('#bill'))
}
$('#add').onclick=()=>addName()?.focus()
$('#remove').onclick=()=>{
 let n=$('#names')
 if(n.children.length>2)n.lastElementChild.remove()
 show('#remove',n.children.length>2);show('#add',true);resetError()
}
$('#make').onclick=$('#new').onclick=make
$('#cancel').onclick=()=>{mode=before;screen();topPage()}
$('#maker').oninput=resetError
$('#maker').onsubmit=e=>{
 e.preventDefault();resetError()
 let title=clean($('#title').value),names=[],len=$('#length').value.trim()
 if(!word(title,24))return warn('a title, up to 24 letters.',$('#title'))
 for(let a of $('#names').querySelectorAll('input')){
  let s=clean(a.value)
  if(!word(s,14))return warn('a name, up to 14 letters.',a)
  names.push(s)
 }
 let t=when();if(!t)return
 if(len&&(!/^\d{1,4}$/.test(len)||!int(+len,1440)||!+len))return warn('use 1 to 1440 whole minutes or leave it blank.',$('#length'))
 let a=[1,hex()+hex(),title,kind,names,t,+len*60,null,[0,0,0,3],names.map(()=>null),0]
 if(!valid(a))return warn('a shorter name or note will fit in the link.')
 try{history.pushState(null,'',route+G.write(a));here=location.href}catch{}
 let correction=offset
 reset();mode='live';p=a;seat=0;offset=correction;save();arrive()
}
function screen(){
 let making=mode==='make',home=mode==='home'
 $('main').classList.toggle('writing',making)
 show('#sample',home);show('#maker',making);show('#live',!making&&!home)
 show('#manual',home||making||p[3]<2)
 show('#foot',making||real());show('#new',!home&&!making)
 set('h1',L('three, two, one, play.'))
 show('#signal',false);previous=lastFrame='';refresh()
}
function arrive(){
 didPlay=false;arrival=performance.now();lights=0;screen();topPage()
}
$('#try').onclick=()=>{
 reset();p=sample.slice();p[5]=now()+16000;mode='demo';arrive()
}
function controls(state){
 let tools=$('#tools'),other=$('#utilities'),extra=$('#extra'),demo=!real()
 for(let e of [tools,other,extra])e.replaceChildren()
 show('#out',!demo&&state!=='end')
 let add=(e,s,fn,cls)=>button(e,L(s),fn,cls)
 if(demo){
  add(tools,'make tickets',make,'main');add(tools,'try again',$('#try').onclick)
  return
 }
 if(state==='end'){
  add(tools,signed?'read the notes':'write a few words',review,'main')
  if(p[3]===0)add(tools,'tell her the ending',tell)
  if(!ending())add(extra,'back to the clock',()=>{ended=false;save();refresh()})
  add(other,'send this ticket',()=>send([...p.slice(0,10),sender()]))
 }else{
  if(state==='going'){
   add(tools,'hold on',hold,'main');add(tools,'bring up the lights',finish)
  }
  add(extra,'on the armrest',armrest)
 }
 add(seat<0?tools:p[4].length>2?extra:other,'choose my seat',seats,seat<0?'main':'')
 add(other,'check our clocks',clocks)
}
function until(n){
 let days=floor(n/86400)
 return days?L(days===1?'un día y {t}':'{n} días y {t}',{n:days,t:timer(n%86400)}):timer(n)
}
const guide=[
 'agree on the same first frame. pause there. press play when she signals.',
 'pause at the start of the first track. press play when she signals.',
 'loaves in at the word PLAY.',
 'find a starting line each. she’ll give the signal.',
 'get comfortable. the quiet begins at PLAY.',
 'get ready. she’ll give the signal.'
]
function refresh(){
 if(away||mode==='make')return
 if(mode==='home'){
  if(C.getAttribute('aria-label')!==homeLabel)C.setAttribute('aria-label',homeLabel)
  paint();return
 }
 let frame=phase(),{ms,rest,pos,end,beat}=frame,state=end?'end':ms>=0?'going':'waiting'
 if(ms<0&&!paused&&!end)didPlay=true
 if(filmJob&&(end||ms>=-12000&&ms<1600)){filmJob.abort();set('#status',L('time to start. try the video again after PLAY.'))}
 if(state!==previous){
  previous=state;controls(state)
  if(end){lights=performance.now();unschedule()}
  else lights=0
 }
 let s=real()?p[2]:L('ensayo · {title}',{title:p[2]})
 set('#ticket',s)
 let t=startOf(p)
 if(end||ms>=0)set('#local','')
 else if(!slow||slow!==floor(now()/1000)||!$('#local').textContent){
  slow=floor(now()/1000);set('#local',L(p[7]?'seguimos · {time}':'{time} aquí',{time:instant(t)}))
 }
 let hint=conflict
 if(real())hint+=(hint?'\n':'')+(seat<0?L('which seat is yours?'):L('tu butaca · {name}',{name:seatName(seat)}))
 if(!end&&p[9].some((n,i)=>n&&i!==seat))hint+=(hint?'\n':'')+L('a note is waiting for the end.')
 set('#choice',hint)
 let waiting=!end&&ms<0,media=p[3]<2
 set('#resume',waiting&&p[7]?reasons[p[7][4]]+'\n'+L(media?'ve a {t} y pon pausa.':'wait for the signal.',{t:timer(atSecond(p))}):'')
 let cue=end?L(real()?'the lights are up.':'end of rehearsal.'):
  beat===0?L('PLAY'):beat>0?String(beat):
  !waiting?runningCue():rest<=10?L('hands on the button'):L('until we start')
 set('#time',end?'':waiting?until(rest):timer(pos))
 set('#cue',cue)
 set('#guide',waiting&&!p[7]?L(guide[p[3]]):
  !end&&!waiting&&media&&beat<0?L(p[6]?'joining in? match this time on your player.':'if you’ve finished, bring up the lights.'):'' )
 let label=L('la luz de la acomodadora, butacas rojas para {names}, {one} y {two}.',
 {names:p[4].map(iso).join(', '),one:snacks[p[8][2]],two:snacks[p[8][3]]})
 if(C.getAttribute('aria-label')!==label)C.setAttribute('aria-label',label)
 let signal=$('#signal'),near=!paused&&!end&&ms>=-10000&&(ms<0||beat===0)
 if(near&&!box.open){
  let r=C.getBoundingClientRect(),v=window.visualViewport,top=v?.offsetTop||0
  near=r.top+r.height*.25<top||r.top+r.height*.75>top+(v?.height||innerHeight)
 }
 if(near){
  if(box.open&&signal.parentNode!==box)box.prepend(signal)
  if(!box.open&&signal.parentNode!==document.body)document.body.append(signal)
  signal.setAttribute('aria-hidden',String(!box.open))
  signal.setAttribute('role','status')
  signal.classList.toggle('beat',beat>=0)
  set('#signal',cue)
 }
 if(signal.hidden===near)signal.hidden=!near
 let inBox=box.open&&['clocks','seats','arm'].includes(which)&&!paused
 set('#since',inBox&&ms>=0&&beat<0&&!end?timer(pos):'')
 set('#inside',inBox&&(end||ms>=0&&beat<0)?cue:'')
 if(!paused)arm()
 paint(frame)
}
function paint(f=phase()){
 if(away||filmJob||mode==='make')return
 let t=performance.now(),home=mode==='home',still=calm.matches
 let walk=home||still||f.end||f.ms>=-10500?1:K((t-arrival)/3250)
 let up=lights&&!still?E((t-lights)/2900):1
 let dim=home?0:f.end?.45-.32*up:E((f.ms+60000)/60000)*(.85-.67*E((f.ms-1400)/1000))
 if(still)dim=home?0:f.end?.14:f.beat>=0?.81:.12
 let beat=home||paused?-1:f.beat,tag=[mode,walk,round(dim*160),beat,f.end,seat,...p[8],home?'':p[1]].join('/')
 if(tag===lastFrame&&walk===1&&(still||t-lastDraw<100||!home&&!f.end&&f.ms>2500||f.end&&up===1))return
 lastFrame=tag;lastDraw=t
 draw(C.getContext('2d'),600,550,()=>house(p,still?1:(t-arrival)/1000,walk,dim,beat,!home&&f.end,home?-1:seat,still))
}
let lastDraw=0
const panel=$('#panel'),buttons=$('#buttons'),then=$('#then')
G.fit(box)
if(window.ResizeObserver)new ResizeObserver(()=>{
 if(box.open)box.dispatchEvent(new Event('focusin'))
}).observe(box)
function putBack(){
 $('#out').after($('#dispatch'));clear()
}
function close(){
 if(box.open)box.close()
 let held=!!paused
 which='';paused=null;putBack()
 if(held)checkLocal()
 refresh()
}
box.onclose=()=>{if(!box.open&&which)close()}
$('#back').onclick=close
function open(kind,title){
 which=kind;resetError();clear()
 buttons.before($('#problem'));panel.replaceChildren();buttons.replaceChildren();then.replaceChildren()
 set('#heading',L(title));$('#handoff').append($('#dispatch'))
 if(!box.open)box.showModal()
 box.scrollTop=0
}
function action(s,fn){return button(buttons,L(s),fn,'main')}
function seatName(i){return (i+1)+' · '+iso(p[4][i])}
function seats(after){
 open('seats','which seat is yours?')
 para(panel,L('just pick your name. nobody’s checking tickets.'))
 group(panel,p[4].map((_,i)=>seatName(i)),seat,i=>{
  if(seat!==i){
   signed=false;seat=i;discard();save();previous=''
  }
  if(typeof after==='function'){readPanel();after()}
  else close()
 })
}
function clocks(){
 open('clocks','check our clocks')
 let target=startOf(p)
 para(panel,instant(target)+'\n'+instant(target,true))
 para(panel,L('wrong local time? check your phone’s time zone. the two lines above are the same moment.'))
 para(panel,L('one person reads the UTC time aloud. everyone else adjusts here to match. ahead? subtract seconds. this only changes the count on this phone.'))
 let a=para(panel,'');a.id='check'
 let b=para(panel,'');b.id='shift';b.setAttribute('role','status')
 function setClock(k){
  offset=max(-10,min(10,k));unschedule();save();slow=0;readClock();refresh()
 }
 for(let i of [-1,0,1])button(buttons,L(i<0?'back 1s':i?'ahead 1s':'reset'),()=>setClock(i?offset+i:0))
 readClock()
}
function readClock(){
 if(which!=='clocks')return
 set('#check',new Date(now()).toISOString().slice(11,19)+' UTC')
 set('#shift',L('ajuste · {n} s',{n:(offset>0?'+':'')+offset}))
}
function armrest(){
 open('arm','on the armrest')
 para(panel,L('pick two. the dog will make room.'))
 let a=p[8].slice(2)
 let row=el('div');row.className='row';panel.append(row)
 snacks.forEach((s,i)=>button(row,s,()=>{
  if(a.includes(i))a=a.filter(j=>j!==i)
  else a=a.slice(-1).concat(i)
  mark()
 }))
 function mark(){
  Array.from(row.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(a.includes(i))))
  go.disabled=a.length!==2
 }
 let go=action('put them there',()=>{
  let next=p.slice()
  next[8]=[max(now(),p[8][0]+1),seed(),...a]
  if(!valid(next))return warn('a shorter name or note will fit in the link.')
  p=next;p[10]=sender();discard();remember();close();send(p)
 })
 mark()
}
function decision(h){
 return L('se cruzaron dos pausas. reinicio · {t} · {time}',{t:timer(h[2]),time:instant(h[3])})
}
function hold(){
 let f=phase()
 if(f.ms<0||f.end)return
 paused=[startOf(p)+f.ms,seed(),f.pos]
 unschedule();open('hold','hold on')
 para(panel,L(p[3]<2?'en tu reproductor, pon pausa en {t}.':'pausa en {t}.',{t:timer(f.pos)}))
 para(panel,L('only this ticket has stopped. go back to keep the old time.'))
 let reason=5
 group(panel,reasons,reason,i=>{reason=i})
 let picker=el('div');panel.append(picker)
 let getTime=timePicker(picker,true)
 para(panel,L('send the link to everyone. if two pauses cross, open both in the same browser. the later call wins. a tie gets the longer break.'))
 action('send the new start',()=>{
  resetError()
  let when=getTime();if(!when)return
  let r=restore(p),next=p.slice()
  next[7]=paused.concat(when,reason);next[10]=sender()
  if(!valid(next))return warn('a shorter name or note will fit in the link.')
  conflict=''
  if(r)next=join(next,r)
  p=next;discard();remember();previous='';slow=0;close();topPage();send(p)
 })
}
function finish(){
 open('finish','bring up the lights?')
 para(panel,L('this only ends it here. the other sofa can keep going.'))
 action('bring up the lights',()=>{
  ended=true;discard();save();close();topPage()
 })
}
function readPanel(){
 box.scrollTop=0
 $('#heading').tabIndex=-1
 $('#heading').focus({preventScroll:true})
}
function notes(){
 panel.replaceChildren();buttons.replaceChildren();then.replaceChildren()
 set('#heading',L('what we thought'));readPanel()
 p[9].forEach((s,i)=>{if(s)para(panel,seatName(i)+'\n'+iso(s),'review')})
 if(p[9].includes(null))para(panel,L('open each new note when it arrives.'))
 action('send my note again',()=>send([...p.slice(0,10),seat]))
}
function review(){
 if(seat<0)return seats(review)
 open('review','what did you think?')
 if(signed){notes();return}
 para(panel,L('on trust. send yours before you read theirs. anyone with the link can read the words.'))
 let field=input(panel,L('your note · 40 letters'))
 para(panel,seatName(seat))
 button(panel,L('change seat'),()=>{
  let draft=field.value
  seats(()=>{review();let a=panel.querySelector('input');if(a){a.value=draft;a.focus()}})
 })
 let proposed
 let a=action('send my note',()=>{
  resetError()
  let text=clean(field.value)
  if(!word(text,40))return warn('a note, up to 40 letters.',field)
  let v=p.slice();v[9]=p[9].slice();v[9][seat]=text;v[10]=seat
  if(!valid(v))return warn('a shorter name or note will fit in the link.',field)
  proposed=v
  then.replaceChildren()
  button(then,L('i sent mine'),()=>{
   let next=p.slice()
   next[9]=p[9].slice();next[9][seat]=proposed[9][seat];next[10]=seat
   if(!valid(next))return warn('these notes won’t all fit. keep both links.')
   p=next;signed=true;remember();clear();previous='';refresh();notes()
  },'main')
  send(v)
 })
 field.oninput=()=>{resetError();clear();then.replaceChildren()}
 enter(field,a)
}
function enter(field,b){
 field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();b.click()}}
}
function tell(){
 open('tell','how did it end?')
 para(panel,L('just for her. stays here.'))
 let field=input(panel,L('the ending · 120 letters'))
 let a=action('tell the usher',()=>{
  let s=clean(field.value)
  if(!word(s,120))return warn('an ending, up to 120 letters.',field)
  resetError();panel.replaceChildren();buttons.replaceChildren()
  set('#heading',L('she sits down.'));readPanel()
  para(panel,s,'review')
  para(panel,L('“oh.”'))
  para(panel,L('she lets the door swing shut. “thank you for staying.”'))
  action('tell her again',tell)
 })
 field.oninput=resetError;enter(field,a)
}
function sender(){return seat<0?p[10]:seat}
$('#send').onclick=()=>{if(real()&&!filmJob)send([...p.slice(0,10),sender()])}
// A short, single-cluster WebM for browsers that offer Opus but cannot write AAC.
async function fixed(p,sound,signal,progress){
 const clock=()=>performance.now()/1000,bytes=(...a)=>Uint8Array.of(...a),str=s=>new TextEncoder().encode(s)
 function uint(n,w=1){
  while(n>=256**w)w++
  return Uint8Array.from({length:w},(_,i)=>floor(n/256**(w-i-1))%256)
 }
 function tag(id,...args){
  let b=new Blob(args.map(q=>typeof q==='number'?uint(q):typeof q==='string'?str(q):q))
  return new Blob([uint(id),uint(b.size+0x10000000,4),b])
 }
 function real(n){let v=new DataView(new ArrayBuffer(8));v.setFloat64(0,n);return v.buffer}
 let v={codec:'vp8',width:864,height:1080,framerate:30,bitrate:4200000},
 a={codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:96000}
 if(!(await VideoEncoder.isConfigSupported(v)).supported||!(await AudioEncoder.isConfigSupported(a)).supported)throw 0
 let sheet=el('canvas');sheet.width=v.width;sheet.height=v.height
 let g=sheet.getContext('2d',{alpha:false}),frames=[],err,video,audio,head,first,count=0
 function check(){if(err||signal.aborted)throw 0}
 function encoder(Type,config,i){
  let q=new Type({error:e=>err=e,output:(chunk,m)=>{
   if(i===2){first??=chunk.timestamp;head??=m?.decoderConfig?.description}
   else count++
   let t=round((chunk.timestamp-(i===2?first:0))/1000)
   if(t>=seconds*1000)return
   let data=new Uint8Array(chunk.byteLength);chunk.copyTo(data)
   frames.push([t,tag(0xa3,bytes(128+i,t>>8,t,chunk.type==='key'?128:0),data)])
  }})
  q.configure(config);return q
 }
 function close(){for(let q of [audio,video])if(q&&q.state!=='closed')q.close()}
 try{
  check()
  audio=encoder(AudioEncoder,a,2);video=encoder(VideoEncoder,v,1)
  signal.addEventListener('abort',close,{once:true})
  let pcm=sound.getChannelData(0)
  for(let j=0;j<pcm.length;j+=960){
   let q=new AudioData({timestamp:round(j*1e6/48000),format:'f32',numberOfFrames:960,numberOfChannels:1,sampleRate:48000,data:pcm.subarray(j,j+960)})
   try{audio.encode(q)}finally{q.close()}
  }
  await audio.flush();check()
  for(let i=0;i<seconds*30;i++){
   let limit=clock()+6
   while(video.encodeQueueSize>5){check();if(clock()>limit)throw 0;await new Promise(r=>setTimeout(r,8))}
   if(i%4===0)await new Promise(r=>setTimeout(r,0))
   check();movie(g,i/30,p)
   let frame=new VideoFrame(sheet,{timestamp:round(i*1e6/30),duration:round((i+1)*1e6/30)-round(i*1e6/30)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(seconds*30))
  }
  await video.flush();check()
  if(count!==seconds*30||first===undefined)throw 0
  let ebml=tag(0x1a45dfa3,tag(0x4286,1),tag(0x42f7,1),tag(0x42f2,4),tag(0x42f3,8),tag(0x4282,'webm'),tag(0x4287,4),tag(0x4285,2))
  let info=tag(0x1549a966,tag(0x2ad7b1,1000000),tag(0x4489,real(seconds*1000)),tag(0x4d80,'pointcast'),tag(0x5741,'pointcast'))
  let picture=tag(0xae,tag(0xd7,1),tag(0x73c5,1),tag(0x83,1),tag(0x86,'V_VP8'),tag(0x23e383,33333333),tag(0xe0,tag(0xb0,v.width),tag(0xba,v.height)))
  head??=bytes(...str('OpusHead'),1,1,56,1,128,187,0,0,0,0,0)
  let delay=round(new DataView(head).getUint16(10,true)*1e9/48000)
  let track=tag(0xae,tag(0xd7,2),tag(0x73c5,2),tag(0x83,2),tag(0x86,'A_OPUS'),tag(0x63a2,head),tag(0x56aa,delay),tag(0x56bb,80000000),tag(0xe1,tag(0xb5,real(48000)),tag(0x9f,1)))
  let cluster=tag(0x1f43b675,tag(0xe7,0),...frames.sort((p,q)=>p[0]-q[0]).map(p=>p[1]))
  progress(1)
  return new Blob([ebml,tag(0x18538067,info,tag(0x1654ae6b,picture,track),cluster)],{type:'video/webm'})
 }finally{signal.removeEventListener('abort',close);close();sheet.width=sheet.height=1}
}
const fonts=Promise.all([400,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).catch(()=>{}),
 spec={width:864,height:1080,fps:30,bitrate:4100000}
let encoder,typeReady=false
fonts.then(()=>{typeReady=true;lastFrame='';refresh()})
import('/weightless/movie.js').then(async lib=>{
 async function can(sound){try{return (await lib.canFilm({...spec,sound})).ok}catch{return false}}
 let sound=await can({sampleRate:48000,numberOfChannels:1}),silent=await can(false)
 encoder={lib,sound,silent}
 show('#format',!sound&&silent&&!!window.AudioEncoder&&!!window.VideoEncoder)
}).catch(()=>{encoder={sound:false,silent:false}})
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 if(file!==f)return
 let a=el('a');a.href=URL.createObjectURL(f);a.download=f.name
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 set('#status',L('nothing saved? open this page in your browser.'))
}
$('#webm').onchange=discard
F.onclick=async()=>{
 if(filmJob)return filmJob.abort()
 if(away||!real()||!valid(p))return
 if(file)return share(file)
 if(encoder===undefined||!typeReady){set('#status',L('one moment, then try again.'));return}
 if(phase().ms>=-12000&&phase().ms<1600){set('#status',L('time to start. try the video again after PLAY.'));return}
 clear()
 let v=p,controller=filmJob=new AbortController(),signal=controller.signal
 let controls=[...document.querySelectorAll('input,button')].filter(b=>!b.disabled&&b!==F)
 function finishFilm(){
  if(filmJob!==controller)return
  filmJob=null;controls.forEach(b=>b.disabled=false);set('#film',L(file?'send or save':'rehearsal video'));lastFrame='';refresh()
 }
 signal.addEventListener('abort',finishFilm,{once:true})
 function onProgress(x){if(!signal.aborted)set('#film',L('parar · {n}%',{n:round(100*K(x))}))}
 controls.forEach(b=>b.disabled=true);onProgress(0)
 try{
  if(!encoder)throw 0
  let sound=null
  if(encoder.sound)try{sound=music()}catch{}
  if(!sound&&window.VideoEncoder&&window.AudioEncoder&&($('#webm').checked||!encoder.silent)){
   try{
    let blob=await fixed(v,music(),signal,onProgress)
    if(!signal.aborted)file=new File([blob],L('pressplay.webm'),{type:'video/webm'})
    return
   }catch{if(signal.aborted)return}
  }
  if(!sound&&!encoder.silent)throw 0
  let out=await encoder.lib.film({...spec,seconds,sound,signal,onProgress,draw:(g,t)=>movie(g,t,v)})
  if(signal.aborted)return
  file=new File([out.blob],L('pressplay.mp4'),{type:'video/mp4'})
  if(!sound)set('#status',L('silent video'))
 }catch{if(!signal.aborted)set('#status',L('no video this time. try the link.'))}
 finally{finishFilm();checkLocal()}
}
function reset(){
 filmJob?.abort();unschedule()
 if(box.open)box.close()
 which='';paused=null;putBack();discard()
 p=sample;mode='home';seat=offset=0;ended=signed=false
 conflict='';stored=true;slow=0
 set('#bad','');set('#saved','')
}
function load(){
 here=location.href;reset()
 if(location.hash||/\/you\/?$/.test(location.pathname)){
  try{
   let a=G.read()
   if(!valid(a))throw 0
   mode='live';install(a);arrive();return
  }catch{reset();set('#bad',L("part of this link is missing. here's one anyway."))}
 }
 screen()
}
function navigate(){if(here!==location.href)load()}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
function checkLocal(){
 if(!real()||away||filmJob||paused)return
 let r=restore(p)
 if(!r)return
 let old=p
 p=join(p,r)
 if(!same(old,p)){
  discard();previous='';slow=0
  signed=signed&&!!p[9][seat]
  if(!same(old[7],p[7])){
   unschedule();ended=false
   if(['finish','clocks'].includes(which))close()
  }
  remember()
  if(which==='review'&&signed)notes()
 }
 refresh()
}
addEventListener('storage',e=>{
 if(away||!real()||e.key!==key(p))return
 if(filmJob&&newer(restore(p)?.[0][7],p[7]))filmJob.abort()
 checkLocal()
})
let nextPaint=0,timerId
function tick(){
 if(away)return
 let t=performance.now(),fast=!calm.matches&&(t-arrival<3500||lights&&t-lights<3000)
 let gap=(real()||mode==='demo')&&!paused&&!ended?startOf(p)-now():Infinity
 if(t>=nextPaint||gap<3200&&gap> -1500){
  nextPaint=t+(fast?30:real()||mode==='demo'?45:100)
  readClock();refresh()
 }
 let idle=real()&&!fast&&(previous==='end'||phase().ms>2700)&&which!=='clocks'
 if(idle||mode==='make')timerId=setTimeout(tick,idle?min(250,1005-(phase().ms%1000)):180)
 else raf=requestAnimationFrame(tick)
}
G.nap(()=>{
 away=true;didPlay=false;interrupt();filmJob?.abort();clearTimeout(timerId);cancelAnimationFrame(raf)
},()=>{
 away=false;slow=0;nextPaint=0;lastFrame='';navigate();checkLocal();refresh()
 clearTimeout(timerId);cancelAnimationFrame(raf);tick()
})
calm.onchange=()=>{lastFrame='';refresh()}
const homeLabel=L('a firefly shows you to two red seats')
if(es){
 if(!/^es\b/i.test(document.documentElement.lang))document.documentElement.lang='es'
 $('#home').setAttribute('href','/es/hi/')
 for(let e of document.querySelectorAll('a,button,h1,h2,p,label,legend')){
  for(let t of e.childNodes)if(t.nodeType===3&&dict.has(t.data))t.data=L(t.data)
 }
 B.setAttribute('aria-label',L('copy link'))
 new MutationObserver(()=>{
  for(let e of [I,...I.querySelectorAll('button')])for(let t of e.childNodes)
   if(t.nodeType===3&&dict.has(t.data)&&t.data!==L(t.data))t.data=L(t.data)
  if(!B.hidden)B.setAttribute('aria-label',L('the link. use copy, or press and hold'))
 }).observe(I,{childList:true,subtree:true})
}
load();tick()
window.PRESSPLAY={seconds,draw:(ctx,t)=>movie(ctx,max(0,min(t,seconds)),sample)}
})()
