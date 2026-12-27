/* For the two words everybody sends from the bed. Pick where you really are, out of a dozen stops between under the covers and the front door, and the link shows whoever’s waiting the same words with the sports desk on top: a walrus and a newt, live from the hedge with binoculars, calling the first foot, the shower, the hunt for the phone that’s in your hand. As the evening goes on the same link can be moved along, up to twelve stops, and the waiting person can answer in one tap. It never asks where the phone is and never could say; the stops are the ones the sender picked. The one for the car sends nobody anything to do until it’s parked. The stops and the times are in the link and nowhere else: pointcast.xyz/onmyway/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),P=$('#stop'),W=$('#words'),U=$('#own'),A=$('#actions'),I=$('#status'),B=$('#link'),Y=$('#box'),H=$('#hint'),D=$('details'),K=$('#coats'),
calm=matchMedia('(prefers-reduced-motion: reduce)'),{PI,sin,cos,min,max,floor}=Math,
cl=x=>max(0,min(1,x)),E=x=>cl(x)**2*(3-2*cl(x)),now=()=>performance.now()/1000,
stops=['en la cama','en la ducha','frente al armario','frente al refrigerador','un zapato','el otro zapato','volví por el teléfono','viendo si cerré bien','eligiendo la música','ya salí','en el autobús','calle abajo','ya encendí el auto. guardo el teléfono.','estoy afuera'],
texts=['ya voy','ya salgo','guárdame un lugar','ya casi llego','ahí voy','otra frase'],
colors=['#e84136','#1d75c9','#ffb521','#1a9078','#a549ae'],
names=['rojo','azul','dorado','verde','morado'],
answers=['sin prisa.','ya empezamos con el pan.','trae hielo.','hay sitio junto a la ventana.','yo igual. sigo en toalla.'],
calls=[
['asoma un pie.','lo anoto a lápiz.','treinta años en esta cabina y todavía aguanto la respiración.','el otro pie se lo está pensando.'],
['¿eso que se ve en la ducha es el abrigo?','confirmado. es el abrigo.','ya no se oyen las tuberías.','no. cambio de tono.'],
['ah, esa pausa entre una prenda y otra.','volvemos a la primera.','me acuerdo de este abrigo.','tú narraste su debut.'],
['lleno total esta noche.','hasta en la puerta hay asientos.','y se enciende la luz.','me encanta este estadio.'],
['y ahí está el calcetín.','uno.','escucha al público.','eres tú, dando golpecitos con el lápiz.'],
['ahí está. el par.','qué momento para el izquierdo.','lo logró.','¿lo subrayo?'],
['vuelve por el teléfono.','nos acaba de escribir.','un breve reencuentro.','les doy un momento.'],
['un tironcito a la puerta.','impecable la defensa de la puerta.','una última mirada atrás.','«última» va a lápiz.'],
['una mano en la radio.','es mi primera transmisión musical.','qué buena canción.','pasamos a la siguiente.'],
['primer paso en la calle.','te pusiste de pie.','una salida impecable.','le puse una estrellita.'],
['y ahí viene el autobús.','con todas las luces para la ocasión.','qué buen sitio junto a la ventana.','nos veo en el reflejo.'],
['cómo me gusta esta parte de la calle.','dices eso en cada esquina.','qué manera de tomar la curva.','y a pie.'],
[],
['ahí, detrás del vidrio.','¿anoto la hora?','esa silueta me suena.','ya tengo listo el timbre.']
],
reads=['ya me cae bien.','guárdanos la punta del pan.','nos escriben del congelador.','un sitio con vista.','pasamos en vivo a la otra casa.'],
ink='#101931',deep='#0a1326',milk='#fff1cf',gold='#ffca6b',teal='#88dbce',peach='#ffa875'
let c
function at(x=0,y=0,s=1,r=0){c.save();c.translate(x,y);c.scale(s,s);c.rotate(r)}
function pop(){c.restore()}
function box(f,x,y,w,h,r=0){
 c.fillStyle=f;c.beginPath()
 if(r&&c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h)
 c.fill()
}
function dot(f,x,y,w,h=w,r=0){
 c.beginPath();c.ellipse(x,y,w,h,r,0,7);c.fillStyle=f;c.fill()
}
function path(f,d,w){
 let p=new Path2D('M'+d)
 if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(p)}else{c.fillStyle=f;c.fill(p)}
}
function grad(y,h,...a){
 let g=c.createLinearGradient(0,y,0,h)
 a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g
}
function glow(x,y,r,f='#ffd46b'){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f+'99');g.addColorStop(1,f+'00');dot(g,x,y,r)
}
function txt(s,x,y,n,w,f=ink,it=false){
 c.font=it?'italic bold '+n+'px Georgia,serif':'500 '+n+'px Jost,system-ui,sans-serif'
 c.direction=G.way(s);c.textAlign='center';c.fillStyle=f;c.fillText(s,x,y,w)
}
function bubble(s,x,y,w,n){
 let rows=G.fold(s,16,2),h=n*rows.length+22
 at(x,y);box('#ffebba',-w/2,-h/2,w,h,21)
 path('#ffebba',(w/2-28)+' '+(h/2-6)+'l30 14 -9 -25')
 rows.forEach((l,i)=>txt(l,0,(i-(rows.length-1)/2+.32)*n,n,w-25,ink,true));pop()
}

// The far end of the street. Coordinates are also the thumb targets.
const spots=[[126,99],[200,115],[300,115],[300,188],[194,188],[194,188],[100,188],[231,239],[90,258],[204,247],[312,253],[240,265]]
function person(x,y,k,t,i){
 at(x,y+sin(t*3),1,i===0?-1.43:0)
 let f=colors[k]
 for(let j of [-1,1]){
  box(ink,j*6-3,-13,6,13,2)
  box(i===4&&j===1?milk:deep,j*6-4,-4,12,6,3)
 }
 path(ink,'-16 -8L-10 -36Q0 -43 10 -36L16 -8Z',4)
 path(f,'-16 -8L-10 -36Q0 -43 10 -36L16 -8Z')
 path('#fff6be99','-11 -12L-7 -29',2)
 for(let j=0;j<3;j++)dot(milk,4,-25+j*6,1.5)
 dot(ink,0,-44,14,14);dot('#e99760',3,-42,11,10);dot('#ffc58a',13,-41,3)
 dot(ink,8,-44,1.8);path(ink,'-12 -44Q-3 -45 1 -52L13 -48Q6 -62 -6 -55Z')
 path(gold,'-10 -33Q-1 -29 10 -34M-7 -31l-13 9',5)
 at(9,-28,1,i===6||i===7||i===3?-1.2:0)
 box(ink,-3,-3,9,19,4);box(f,-2,-3,7,18,3);dot('#ffc58a',2,15,4)
 if(i===6){box(ink,-3,13,10,14,2);box(teal,-1,15,6,8)}
 if(i===3)path(milk,'22 -43v8m-4 -4h8',1.6)
 pop();pop()
}
function street(i,k,t){
 box(grad(0,285,'#253065','#995282','#f98a69','#ffc479'),0,0,400,300)
 for(let j=0;j<48;j++)dot(milk,j*79%400,j*29%105,.55+j%3*.3)
 glow(86,51,48);dot(milk,86,51,14);dot('#86507b',91,46,13)
 for(let j=0;j<16;j++){
  let x=j*28,y=87+j*37%68
  box('#36365a',x,y,29,140)
  for(let m=0;m<7;m++)box(m%3?gold:'#655277',x+5+m%2*11,y+12*m,6,7)
 }
 box('#354160',0,211,400,100)
 path('#74617a','150 211H250L373 300H12Z')
 for(let j=0;j<56;j++)box('#ffd38155',j*193%400,220+j*13%79,4+j%17,1.3)
 for(let x of [33,367]){
  box(deep,x-3,113,6,125);glow(x,118,48);dot(gold,x,118,10,15);dot(milk,x,118,6,12)
  box(ink,x-12,103,24,6);box(ink,x-11,131,22,4)
 }
 box('#6e3649',276,20,22,48);box(ink,273,17,28,7)
 path('#452539','34 66L113 21H287L366 66Z')
 for(let a=0;a<5;a++)for(let j=0;j<11+a*2;j++)box(j%2?'#b54a48':'#ce604a',114-15*a+j*15,24+8*a,16,10,4)
 path(ink,'139 65L200 7L261 65Z');path('#e58c55','150 65L200 17L250 65Z')
 dot(ink,200,44,17);dot(milk,200,44,13);path(ink,'193 42L200 44V34',2)
 box('#53283c',46,63,308,151);box('#ffb263',42,61,316,5)
 for(let j=0;j<6;j++){
  at(52+j%3*100,69+floor(j/3)*72)
  let w=['#ee9977','#70bbb9','#db9b57','#efbb62','#d68360','#69a696'][j]
  box(grad(0,68,w,'#ffda87'),0,0,96,67)
  for(let l=0;l<10;l++)box('#ffefae47',l*10,0,2,63)
  box('#863f39',0,61,96,6);box('#ffdc93',0,61,96,2)
  box(ink,47,0,2,11);glow(48,14,34);dot(milk,48,14,8,5);path('#9d383c','37 14L43 7H53L59 14Z')
  if(!j){
   box('#813536',5,26,6,36,3);box(milk,9,37,33,19,8)
   box('#276688',18,39,72,19,6)
   for(let x=30;x<90;x+=13)box(teal,x,40,4,16)
  }else if(j===1){
   path(ink,'10 59V14Q10 4 24 11',3);dot(ink,25,13,9,4)
   for(let x=16;x<42;x+=6)box('#edffff',x,19+((x+t*22)%11),1.5,14)
   box(milk,5,45,85,15,7)
  }else if(j===2){
   box('#803934',7,6,31,55,2);box('#59253a',10,9,25,47)
   for(let x=15;x<35;x+=7)box([teal,gold,milk][x%3],x,17,6,30,2)
   box('#a34836',65,5,25,55);dot(gold,70,34,2)
  }else if(j===3){
   box('#984326',5,32,48,30);box(milk,2,30,53,4)
   box(ink,9,25,19,5,2);box('#a63b2e',69,40,19,20)
   for(let a=-1;a<=1;a++)dot('#24654e',78+a*7,30,5,14,a*.55)
  }else if(j===4){
   box('#993c34',27,6,42,56);box('#673141',31,10,34,52)
   box(gold,36,15,24,17);dot(milk,58,41,3);dot('#cf523c',48,63,28,3)
   if(i!==5)box(ink,73,53,17,7,3)
  }else{
   box('#276170',60,4,32,57,4);box(milk,62,6,27,53,3)
   for(let a=0;a<3;a++){box('#50847c',63,21+a*14,25,2);box(a===1?gold:'#cb4035',69+a*4,11+a*14,9,10,2)}
  }
  pop()
 }
 let [x,y]=spots[i]
 if(i!==8&&i!==10){
  if(i===7)path(gold,'193 201v14m12 -14v14',2)
  glow(x,y-20,42)
  at(x,i<7?y+13:y)
  if(i===7)c.scale(-1,1)
  person(0,0,k,t,i);pop()
  if(!i){
   box('#276688',108,101,34,24,6)
   for(let x of [111,124,137])box(teal,x,102,4,22)
   box(milk,106,100,6,25,3)
  }
  if(i===1)for(let j=0;j<9;j++)dot('#fffbeaac',175+j*7,114+sin(j+t)*4,8)
 }
 for(let j=0;j<2;j++){
  at(j?316:88,258)
  dot(deep,0,3,67,7)
  for(let x of [-38,38]){dot(deep,x,0,11);dot('#849096',x,0,5)}
  if(j){
   box('#c4533c',-57,-61,114,59,9);box(gold,-56,-54,112,40,4)
   for(let a=-45;a<50;a+=27)box('#413859',a,-49,23,29,3)
  }else{
   path('#238885','-60 -5V-23L-36 -28L-22 -48H21L42 -27L61 -21V-5Z')
   box('#273453',-22,-43,50,19,5);box(teal,-5,-43,3,19)
  }
  if(i===(j?10:8)){
   at();c.beginPath();c.rect(-23,j?-49:-43,50,j?29:24);c.clip()
   at(0,j?-7:-4,.72);person(0,0,k,t,i);pop();pop()
   if(!j)path(milk,'30 -46v-14l10 -3v11m-10 6a4 3 0 1 1 -1 -3m11 -3a4 3 0 1 1 -1 -3',2)
  }
  box(j?gold:teal,-54,-17,107,4);dot(milk,53,-15,5);glow(55,-15,21)
  pop()
 }
}
function glass(i,k,t){
 at();box(deep,0,0,400,400)
 c.beginPath()
 for(let x of [145,255]){c.moveTo(x+145,150);c.arc(x,150,145,0,PI*2)}
 c.clip();street(i,k,t)
 for(let y of [55,247])for(let j=-4;j<=4;j++)box('#fff7cc8a',200+8*j,y,1,j?3:7)
 pop()
}

// A very senior walrus and a very new newt.
function booth(t,h=0,wide=false){
 let off=E(h*2),shake=E(h*2-1),lift=shake*4*sin(14*h)
 if(!wide)box(ink,0,355,400,45)
 for(let j of [0,1]){
  at(j?295:111,j?336:312,j?.8:1)
  let f=j?'#ed7545':'#8a5247',s=j?peach:'#c48661',blue=j?'#964338':'#237576'
  dot(blue,0,58,66,49);path(milk,'-24 24L0 66L26 23Z')
  path('#be3e3f','-17 37L17 52V37L-17 52Z')
  at(0,sin(t*2+j)*1.2,1,(j?1:-1)*(.045+shake*.14))
  if(j){dot(f,0,1,58,37);dot(peach,0,10,51,24)}
  else{dot(f,0,0,54,50);dot(s,0,-3,50,48)}
  for(let a of [-1,1]){
   let x=a*20
   dot(f,x,-15,19,20);dot(milk,x,-16,15,17)
   if(cos(t*3+j)>.98)path(ink,(x-9)+' -14h18',3)
   else{dot(ink,x+(j?-1:1)*(3+4*shake),-19+9*shake,6,8);dot('white',x+3,-22+8*shake,2)}
   path(ink,(x-10)+' -35q10 -8 20 -2',3)
   if(j){
    dot('#ac4938',a*33,6,4);dot('#ac4938',a*40,0,2)
    path(ink,'-16 11Q0 20 16 10',2)
   }else{
    path(milk,(a*25-6)+' 12q0 30 5 38q9 -10 8 -38Z')
    dot('#ffc789',a*15,8,24,16,a*.24)
    for(let m=0;m<4;m++)path('#7b4139',a*14+' 5l'+a*(19+m*3)+' '+(m*5-9),1.2)
   }
  }
  if(!j)dot('#422336',0,-3,13,8)
  pop()
  at(0,-off*88,1-.64*off,off*(j?.62:-.62))
  c.globalAlpha=1-off
  path(deep,'-53 -1C-55 -79 55 -79 53 -1',10);path('#8291a1','-53 -4C-55 -78 55 -78 53 -4',3)
  for(let x of [-54,54]){box(deep,x-10,-19,21,38,10);box(blue,x-7,-14,14,26,7)}
  path(ink,'54 0Q57 41 27 34',3);dot(ink,26,34,8,5);pop()
  if(j){
   at(30,36,1,.15);box('#603240',-25,-11,52,45,3);box(milk,-23,-13,48,44,3)
   for(let x=-18;x<23;x+=8)box(ink,x,-16,3,8)
   for(let i=0;i<4;i++)box('#ae705d',-17,i*7,27+i%2*9,2)
   path(gold,'18 22L40 -15',6);dot(f,39,12,11);pop()
  }
  pop()
 }
 box('#873f35',-20,376,wide?680:440,wide?60:24);box('#d77a47',-20,375,wide?680:440,5)
 for(let j of [-1,1]){
  let x=j<0?163:253,y=364,dx=(j<0?38:49)*shake
  path(j<0?'#237576':'#964338',x+' '+y+'l'+(-j*dx)+' '+(-21*shake+lift),19)
  dot(j<0?'#c48661':peach,x-j*dx,y-21*shake+lift,13,10,-j*.5)
 }
 if(wide)return
 box(deep,162,378,76,20,5)
 dot(h?'#779188':'#fb5842',176,388,4);txt(h?'✓':'al aire',210,393,14,45,milk)
}

function glove(t){
 let p=E((t-.12)/.94),l=E((t-1.06)/.58)
 box(grad(0,400,'#26284b','#ff986b',ink),0,0,400,400)
 for(let i=0;i<19;i++)glow(i*27,70+23*sin(i),29)
 path('#294059','0 96Q180 73 400 99V400H0Z')
 path('#172537','0 301H400M0 110H400',4)
 box('#111d32',38,129,324,140,23)
 box('#40546a',58,139,284,6)
 at(202,83+p*118,1-p*.39,-.16-p*1.32)
 box('#102235',-38,-70,76,140,11);box('#63c4b6',-33,-64,66,128,9)
 box(milk,-26,-46,50,25,8);box(ink,-18,-36,30,3);box(ink,-18,-30,21,3);dot(ink,0,56,4);pop()
 at(200,264);c.scale(1,1-2*l);box('#465b6e',-163,0,326,139,14)
 box('#223549',-46,90,92,24,8);box('#95a4ad',-40,93,80,5);pop()
}
function door(k,t,h){
 box('#934444',0,0,400,400)
 for(let x=0;x<400;x+=29)box('#783343',x,0,3,400)
 box('#401e32',63,-1,274,311);box('#236267',72,0,256,305)
 box('#112a3d',97,14,206,209,64);box(grad(22,210,'#53648d','#ffbd7f'),104,22,192,192,58)
 at();c.clip();at(200,306,4.6);person(0,0,k,t,9);pop();pop()
 box('#91bac897',104,22,192,192,58)
 box('#153d49',100,158,200,8);box('#153d49',196,18,8,200)
 dot(ink,281,240,17);dot(gold,284,238,13)
 box(ink,344,88,44,66,9);if(h)glow(366,118,69)
 dot(gold,366,118,17);dot(milk,366,118,11)
 if(h)for(let a of [-1,1])path(milk,'359 '+(118+a*26)+'l-7 '+a*9+'m20 '+(-a*9)+'l7 '+a*9,2)
}
function art(i,k,t,h){
 if(i===12)glove(t)
 else{if(i===13)door(k,t,h);else glass(i,k,t);booth(t,h)}
}
function begin(g,s){
 c=g;at(0,0,s);c.lineCap=c.lineJoin='round'
}

// The public drawing has its own coat, message and timetable.
const seconds=12
function frame(g,t,k=0,s=texts[0],start=null){
 let w=g.canvas.width,h=g.canvas.height
 if(w>h){
  begin(g,w/600);box(deep,0,0,600,h*600/w)
  at(192,4,1.02);glass(0,0,1);pop()
  at(-12,-67,.95);booth(1,0,true);pop()
  bubble(texts[0],132,76,238,39)
 }else{
  let z=min(w/400,h/500)
  begin(g,z);box(ink,0,0,w/z,h/z);c.translate((w/z-400)/2,(h/z-500)/2)
  if(start!==null){
   at(0,68);c.beginPath();c.rect(0,0,400,400);c.clip()
   art(start,k,t+1,0);pop()
   bubble(s,200,34,343,21)
   let j=t<3?-1:t<7?0:1
   txt(j<0?stops[start]:calls[start][j],200,490,19,374,j<0?milk:j?peach:teal)
   pop();return
  }
  let i=t<1.9?0:t<3.2?1:t<5.5?4:t<8?9:t<9.95?12:13
  at(0,68);c.beginPath();c.rect(0,0,400,400);c.clip()
  art(i,k,t<8?t+1:t-8,E((t-10.25)/1.35));pop()
  bubble(t<1.9?texts[0]:t<8?s:stops[i],200,34,343,t<1.9?40:21)
  if(i===4)txt(calls[4][+(t>4.5)],200,491,22,374,t>4.5?peach:teal)
  else if(t>=5.5&&t<8)txt(stops[i],200,491,19,374,milk)
 }
 pop()
}

// A stop is a place and a minute on the sender’s clock, even across midnight.
const int=(x,n)=>Number.isInteger(x)&&x>=0&&x<n,
line=s=>typeof s==='string'&&s.length<=800&&s.trim()===s&&/[^\s\p{Cf}\p{M}]/u.test(s)&&
 !/[\p{Cc}\u2028-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s)&&G.letters(s).length<=24
function valid(v){
 if(!Array.isArray(v)||v.length!==4)return false
 let [k,m,a,r]=v
 return int(k,5)&&(int(m,5)||line(m))&&Array.isArray(a)&&a.length>0&&a.length<=12&&
 a.every((p,j)=>Array.isArray(p)&&(p.length===2||p.length===3&&int(p[2],2932897))&&int(p[0],14)&&int(p[1],1440)&&
 (p[0]!==13||j===a.length-1)&&(p[0]!==12||j===a.length-1||a[j+1]?.[0]===13))&&
 (r===-1||int(r,5)&&a[a.length-1][0]<12)
}
function stopNow(){
 let d=new Date
 return [i,d.getHours()*60+d.getMinutes(),Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000]
}
const fmt=new Intl.DateTimeFormat(document.documentElement.lang||'en-US',{hour:'numeric',minute:'2-digit',timeZone:'UTC'}),
said=m=>typeof m==='string'?m:texts[m],url=v=>location.origin+'/es/onmyway/you/#'+G.write(v)
let k,m,trip,reply,i,mode,lines,alt,rang,t,last,raf,away=false,job,file,ac,reading=false
let voiceTimer,voiceRun=0
function hush(){
 voiceRun++;clearTimeout(voiceTimer)
 if(reading)speechSynthesis.cancel()
 reading=false;G.close(ac);ac=null;G.loud(false)
}
try{speechSynthesis.getVoices()}catch{}
function read(){
 hush();$('#bad').textContent=''
 let run=voiceRun
 function fail(){
  if(run!==voiceRun)return
  hush();$('#bad').textContent='aún no hay voz. vuelve a tocar «oír».'
 }
 try{
  let lang=(document.documentElement.lang||'en-US').toLowerCase()
  let voices=speechSynthesis.getVoices().filter(v=>v.localService&&v.lang.toLowerCase().split(/[-_]/)[0]===lang.split('-')[0])
  voices.sort((a,b)=>Number(b.lang.toLowerCase()===lang)-Number(a.lang.toLowerCase()===lang))
  if(!voices.length)return fail()
  reading=true
  lines.forEach((s,j)=>{
   let u=new SpeechSynthesisUtterance(s)
   u.voice=voices[j]||voices[0];u.lang=u.voice.lang
   u.onstart=()=>{if(run===voiceRun)clearTimeout(voiceTimer)}
   u.onerror=fail
   if(j===lines.length-1)u.onend=()=>{if(run===voiceRun){clearTimeout(voiceTimer);reading=false}}
   u.rate=j?.97:.85;u.volume=.48;u.pitch=j?1.24:.82
   speechSynthesis.speak(u)
  })
  voiceTimer=setTimeout(fail,3000)
 }catch{fail()}
}
function sound(rate,length,events){
 let a=new AudioBuffer({sampleRate:rate,length:rate*length,numberOfChannels:1}),x=a.getChannelData(0)
 for(let [start,f] of events)for(let j=0,n=floor(start*rate);j<rate*1.2&&n+j<x.length;j++){
  let t=j/rate,p=2*PI*t*f
  x[n+j]+=.12*cl(t*60)*Math.exp(-t*(f<200?23:4))*(sin(p)+.26*sin(2.01*p))
 }
 return a
}
function ring(){
 hush();$('#bad').textContent='';rang=true;lines=['ya llegó.','eso sí, anótalo.'];showLines()
 try{
  ac=new (window.AudioContext||window.webkitAudioContext)()
  let a=ac,b=a.createBufferSource()
  function failed(){
   if(ac===a){hush();$('#bad').textContent='no sonó el timbre. vuelve a tocarlo.'}
  }
  G.loud(true);a.resume().catch(failed);b.buffer=sound(24000,2,[[0,784],[.38,622]])
  b.connect(a.destination);b.start();b.onended=()=>{if(ac===a)hush()}
  setTimeout(()=>{if(a.state!=='running')failed()},1100)
  setTimeout(()=>{if(ac===a)hush()},3500)
 }catch{hush();$('#bad').textContent='no sonó el timbre. vuelve a tocarlo.'}
 play()
}
function paint(){
 if(away||job)return
 begin(C.getContext('2d'),C.width/400)
 art(i,k,i===12&&['edit','park'].includes(mode)?0:calm.matches?2:t,rang?calm.matches?1:E(t/1.4):0)
 pop()
}
function tick(){
 cancelAnimationFrame(raf)
 if(away||job)return
 let cur=now();t+=min(.1,cur-last);last=cur;paint()
 if(!calm.matches&&t<(i===12||rang?1.8:5))raf=requestAnimationFrame(tick)
}
function play(){last=now();t=0;tick()}
function button(s,f,go=false){
 let b=document.createElement('button');b.type='button';b.textContent=s;b.onclick=f
 if(go)b.className='go'
 A.append(b);return b
}
function clear(){I.replaceChildren();B.hidden=true;B.value=''}
function showLines(){
 Y.lastElementChild.replaceChildren()
 lines.forEach((s,j)=>{
  let b=document.createElement('span')
  b.textContent=j?'tritón · ':'morsa · '
  Y.children[j].replaceChildren(b,s)
 })
}
function report(){
 $('ol').replaceChildren()
 let day=new Intl.DateTimeFormat(document.documentElement.lang||'en-US',{month:'short',day:'numeric',timeZone:'UTC'})
 for(let [p,n,d] of trip){
  let li=document.createElement('li'),time=document.createElement('time')
  time.textContent=(d==null?'':day.format(d*86400000)+' · ')+fmt.format(n*60000)
  li.append(time,' '+stops[p]);$('ol').append(li)
 }
 $('summary').textContent='el recorrido · hora de quien envía'
}
function remember(v){
 try{history.replaceState({sent:G.write(v)},'',url(v))}catch{}
}
function send(v){G.send(url(v),{info:I,box:B})}
function post(){
 let msg=i>=12?0:W.selectedIndex===5?U.value.trim():W.selectedIndex
 if(typeof msg==='string'&&!line(msg)){I.textContent='escribe algo de hasta 24 letras.';U.focus();return}
 let v=[k,msg,[...trip.slice(-11),stopNow()],-1]
 if(!valid(v))return
 remember(v);open(v,i===12?'park':'sent');send(v)
}
let previous,prior
function edit(p){
 previous=[k,m,trip,reply];prior=mode
 i=p;P.selectedIndex=i
 W.selectedIndex=typeof m==='string'?5:m;U.value=typeof m==='string'?m:''
 mode='edit';drawPage()
 if(trip.length)P.focus()
}
function choose(){
 clear();file=null;hush()
 i=P.selectedIndex;C.style.cursor=i<12?'pointer':'default'
 U.hidden=W.selectedIndex!==5||i>=12
 W.parentNode.hidden=K.hidden=i>=12
 H.textContent=i===12?'envíalo con el auto estacionado. luego guarda el teléfono.':i===13?'':U.hidden?'toca un cuarto o elige una parada.':'tu frase · 24 letras'
 if(trip.length===12)H.append(' ','el enlace solo lleva las últimas 12 paradas.')
 for(let [j,b] of Array.from(K.children).entries())b.setAttribute('aria-pressed',String(j===k))
 let msg=U.hidden?W.selectedIndex:G.letters(U.value.slice(0,800).trim()).slice(0,24).join('')
 $('h1').textContent=i>=12?stops[i]:said(msg)||texts[5]
 $('#place').textContent=''
 Y.hidden=true;A.replaceChildren()
 button(i===12?'enviar antes de manejar':'enviar',post,true)
 if(i<12)button('en video',movie)
 if(trip.length)button('volver',()=>open(previous,prior))
 C.setAttribute('aria-label',i===12?'la guantera abierta.':i===13?'un abrigo detrás del vidrio.':'un abrigo al anochecer. '+stops[i])
 if(i===12){t=0;cancelAnimationFrame(raf);paint()}else play()
}
function open(v,state){
 ;[k,m,trip,reply]=v;i=trip[trip.length-1][0]
 if(trip[trip.length-1].length===2){
  if(m===2)m='cinco minutos'
  if(m===4)m='dos segundos'
 }
 mode=state;drawPage()
 $('h1').focus({preventScroll:true});scrollTo(0,0)
}
function drawPage(){
 hush();clear();if(trip.length)$('#bad').textContent='';rang=false;file=null
 let locked=i===12&&mode!=='edit',editMode=mode==='edit',last=i===13
 $('#fresh').hidden=!trip.length
 $('header').hidden=locked;$('#privacy').hidden=locked
 $('#editor').hidden=!editMode
 C.style.cursor=editMode&&i<12||last&&!editMode?'pointer':'default'
 D.hidden=!trip.length||locked;D.open=false;report()
 A.replaceChildren()
 if(editMode)return choose()
 $('h1').textContent=reply>=0?answers[reply]:i>=12?stops[i]:said(m)
 $('#place').textContent=reply>=0?'en respuesta a «{text}»'.replace('{text}',()=>'\u2068'+said(m)+'\u2069'):i>=12?'':stops[i]
 Y.hidden=locked
 C.setAttribute('aria-label',mode==='park'?'la guantera abierta.':locked?'el teléfono entra en la guantera. se cierra la tapa.':last?'una silueta tras el vidrio. al sonar el timbre, la morsa y el tritón se quitan los audífonos.':'una morsa y un tritón siguen con binoculares a quien lleva el abrigo.')
 if(locked){
  if(mode==='park'){
   $('#place').textContent='termina de enviarlo antes de salir.'
   button('guardar el teléfono',()=>open([k,m,trip,reply],'quiet'),true)
  }else if(mode==='quiet'){
   $('#place').textContent='cuando estaciones afuera, abre de nuevo tu enlace o recarga esta página.'
  }else{
   $('#place').textContent='silencio en la cabina.'
   button('lo envié yo · ya estacioné afuera',postOutside)
  }
 }else{
  let visits=trip.filter(p=>p[0]===i).length
  alt=(visits-1)%2
  function talk(){
   lines=reply<0?calls[i].slice(2*alt,2*alt+2):[reads[reply]]
   if(reply<0&&i===4&&visits===3&&!alt)lines=['tercera visita a la entrada.','voy a necesitar otra página.']
   showLines()
  }
  talk()
  if(last)button('tocar timbre',ring,true)
  else if(mode==='sent'||reply>=0&&mode!=='answered')button('ya me moví',()=>edit(i),true)
  else if(reply<0)button('responder',()=>{
   A.replaceChildren()
   answers.forEach((s,j)=>button(s,()=>{
    let v=[k,m,trip,j];open(v,'answered');send(v)
   }))
   button('volver',()=>{drawPage();A.firstElementChild.focus()})
   A.firstElementChild.focus()
  },true)
  if(!last&&reply<0&&mode!=='sent')button('lo envié yo · actualizar',()=>edit(i))
  if(mode==='sent'||mode==='answered')button('reenviar',()=>send([k,m,trip,reply]))
  if(!last&&reply<0)button('más',()=>{hush();alt=1-alt;talk()})
  button('oír',read)
 }
 play()
}
function postOutside(){
 if(i!==12||!['sent','received'].includes(mode))return
 i=13;post()
}
texts.forEach(s=>W.add(new Option(s)))
stops.forEach((s,j)=>P.add(new Option(j===12?'auto encendido':s)))
colors.forEach((f,j)=>{
 let b=document.createElement('button')
 b.setAttribute('aria-label',names[j]);b.style.setProperty('--coat',f)
 b.onclick=()=>{k=j;choose()};K.append(b)
})
P.onchange=choose
W.onchange=()=>{choose();if(!U.hidden)U.focus()}
U.oninput=()=>{
 choose()
 requestAnimationFrame(()=>{
  if(document.activeElement===U)U.scrollIntoView({block:'nearest'})
 })
}
let press
C.onpointerdown=e=>{press=e.isPrimary?[e.clientX,e.clientY]:null}
C.onpointermove=e=>{
 if(press&&e.buttons&&Math.hypot(e.clientX-press[0],e.clientY-press[1])>14)press=null
}
C.onpointercancel=()=>{press=null}
C.onclick=e=>{
 if(e.detail&&window.PointerEvent&&(!press||Math.hypot(e.clientX-press[0],e.clientY-press[1])>14))return
 if(job)return
 if(mode!=='edit'){if(i===13)ring();return}
 if(i>=12||P.disabled)return
 let r=C.getBoundingClientRect(),x=400*(e.clientX-r.left)/r.width,y=400*(e.clientY-r.top)/r.height
 if(y<66||y>265||x<28||x>374)return
 if(y<210&&(x<50||x>350)&&!(x>=259&&y>=197))return
 let n
 if(x>=259&&y>=197)n=10
 else if(y<210)n=[[0,1,2],[6,i===4?5:4,3]][+(y>=140)][x<150?0:x<250?1:2]
 else if(x<150)n=8
 else if(x<217)n=9
 else if(x<259&&y<245)n=7
 else n=11
 P.selectedIndex=n;choose()
}
function load(){
 job?.abort();$('#bad').textContent=''
 if(location.hash||/\/you\/?$/.test(location.pathname))try{
  let v=G.read()
  if(!valid(v))throw 0
  return open(v,history.state?.sent===G.write(v)?'sent':'received')
 }catch{$('#bad').textContent="falta parte del enlace. aquí tienes un ejemplo."}
 trip=[];k=m=0;reply=-1;edit(0)
}
$('#fresh').onclick=()=>{
 try{history.pushState(null,'','/onmyway/')}catch{location.assign('/onmyway/');return}
 load();P.focus()
}

// The film is made on this phone. The second tap still belongs to the share sheet.
async function movie(){
 if(job)return job.abort()
 if(file){
  let files=[file]
  try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
  let a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
  I.textContent='¿no se descargó? abre la página en tu navegador e inténtalo de nuevo.'
  return
 }
 let s=U.hidden?texts[W.selectedIndex]:U.value.trim()
 if(!line(s)){I.textContent='escribe algo de hasta 24 letras.';U.focus();return}
 let work=job=new AbortController(),v=[k,s,i],size={width:864,height:1080,fps:30},b=this
 clear();hush();b.textContent='parar · 0%'
 let controls=Array.from(document.querySelectorAll('button,input,select')).filter(x=>x!==b&&!x.disabled)
 controls.forEach(x=>x.disabled=true)
 try{
  let M=await import('/weightless/movie.js'),audio=null
  try{audio=sound(48000,seconds,[[.3,550],[.52,733],[3,170],[7,145]])}catch{}
  if(!(await M.canFilm({...size,sound:audio})).ok)audio=null
  if(!audio&&!(await M.canFilm({...size,sound:false})).ok)throw 0
  await document.fonts?.ready
  if(work.signal.aborted)return
  let out=await M.film({...size,seconds,bitrate:4500000,sound:audio,signal:work.signal,
   draw:(g,t)=>frame(g,t,...v),onProgress:p=>b.textContent='parar · '+Math.round(p*100)+'%'})
  if(!work.signal.aborted){
   file=new File([out.blob],'on-my-way.mp4',{type:'video/mp4'})
   if(!audio)I.textContent='video sin sonido'
  }
 }catch{if(!work.signal.aborted)I.textContent='esta vez no salió el video. prueba con el enlace.'}
 finally{
  job=null;controls.forEach(x=>x.disabled=false)
  b.textContent=file?'enviar o guardar':'en video';paint()
 }
}
G.nap(()=>{away=true;job?.abort();cancelAnimationFrame(raf);hush()},()=>{away=false;last=now();tick()})
calm.onchange=()=>{last=now();tick()}
addEventListener('popstate',load)
load()
document.fonts?.load('500 20px Jost').then(paint,paint)
window.ONMYWAY={seconds,draw:(ctx,t)=>frame(ctx,t)}
})()
