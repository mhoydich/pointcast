/* For the week everybody owes a thank-you. The present writes home to whoever gave it: a sweater, a book, a candle, a pair of socks who share one pen. Twelve kinds of present, and for a gift that wasn’t quite right there is an answer that only says thank you. Every line can be changed. Whoever gets the postcard turns it over, and has a little room to write back; their answer carries none of the first card’s private words. The names and the lines are in the link and nowhere else: pointcast.xyz/thankyou/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),F=$('#film'),
 I=$('#status'),B=$('#link'),A=$('#giver'),N=$('#from'),S=$('#gift'),L=$('#detail'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),{PI,sin,cos,min,max,round}=Math,
 E=x=>(x=min(1,max(0,x)),x*x*(3-2*x)),iso=s=>'\u2068'+s+'\u2069',
 fill=(s,v)=>s.replace(/\{(\w+)\}/g,(_,k)=>iso(v[k])),
 gifts=['un suéter','calcetines','un libro','una taza','una planta','una vela','un juego','algo para la cocina','algo para ponerme','un juguete','un cuadro','otro regalo'],
 states=['ya lo estrené','en un lugar de honor','para un día especial','siempre a mi lado','todo el mundo pide turno','solo dar las gracias'],
 voices=[
 ['te mando un abrazo con las dos mangas.','un abrazo del cuello para abajo.','firmaría, pero se me atraviesan las mangas.'],
 ['izquierdo: yo tengo la pluma.','derecho: escribirte fue idea mía.','izquierdo: dos pies. una pluma.'],
 ['nuevo capítulo. me gusta aquí.','te guardé un lugar en el margen.','seré breve. y eso que me sobran páginas.'],
 ['un saludo desde el asa.','mi asa es medio corazón.','ojalá cupiera un abrazo por el asa.'],
 ['te saludo con todas mis hojas.','yo firmo en verde.','te iba a mandar una hoja. ya le tomé cariño.'],
 ['para cumpleaños, ya me sé la canción.','siempre quise sellar una carta.','el puntito de la i es de cera.'],
 ['te toca. sugiero un abrazo.','nueva regla. te toca un abrazo.','me toca escribir.'],
 ['una cucharada colmada de noticias.','te mando una cocina llena de cariño.','un abrazo. sin medir.'],
 ['un abrazo para ponerse.','firmé en la costura.','cariño para llevar puesto.'],
 ['si dibujara un abrazo, me saldría una papa.','estoy ensayando mi mejor saludo.','te mando un ratito de juego.'],
 ['me encantaría enseñarte la vista.','de este lado también sonrío.','te escribo desde el otro lado del marco.'],
 ['guardé un pedacito de listón.','me gustó ser un secreto.','sé muy bien qué soy. un regalo.']
],
news=['ya me estrenaron.','tengo un lugar de honor.','me guardan para un día especial.','no me separo de {from}.','todo el mundo pide turno.'],
pair=['ya nos estrenaron.','tenemos un lugar de honor.','nos guardan para un día especial.','no nos separamos de {from}.','todo el mundo pide turno.'],
close=['qué gusto que me elegiste.','aquí ya me siento en casa.','sabías justo adónde mandarme.'],
both=['qué gusto que nos elegiste.','aquí ya nos sentimos en casa.','sabías justo adónde mandarnos.'],
dear=['hola, suéter:','hola, calcetines:','hola, libro:','hola, taza:','hola, planta:','hola, vela:','hola, juego:','hola, ayudante de cocina:','hola, prenda:','hola, juguete:','hola, cuadro:','hola, tú:'],
replies=['voy a guardar esta postal.','quédate con la pluma.','sonreí al ver mi nombre.','sabía que se iban a llevar bien.','dale un abrazo de mi parte.'],
duet=['esta va en el refri.','ya sé quién escribió qué.','dos calcetines y una carta. qué suerte.','sabía que se iban a llevar bien.','denle un abrazo cada uno.'],
sample=['abuela','jo',1,0,'me los puse para ir al dentista.',0,-1],
seconds=22
function letter([to,from,k,h,n,j,r,edits=[]]){
 if(r>=0)return [dear[k],r===5?n:(k===1?duet:replies)[r],'con cariño,',to]
 let a=voices[k][j]
 let b=h===5?'yo escogí la estampilla.':fill((k===1?pair:news)[h],{from})
 let d=(k===1?both:close)[h===5?0:j]
 if(k===1){b=(j===1?'izquierdo: ':'derecho: ')+b;d=(j===1?'derecho: ':'izquierdo: ')+d}
 let lines=[fill('hola, {to}:',{to}),a,b,d,n?'gracias.':fill('gracias. {from}.',{from})]
 lines=lines.map((s,i)=>edits[i]??s)
 if(n)lines.splice(4,0,iso(from)+':',n)
 return lines
}
const good=(s,n)=>typeof s==='string'&&s.length<=800&&s===s.trim()&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}]/u.test(s)&&
 !/[\p{Cc}\u2028-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s)&&G.letters(s).length<=n,
 int=(x,m)=>Number.isInteger(x)&&x>=0&&x<=m
function check(x){
 if(!Array.isArray(x)||![7,8].includes(x.length)||
 !good(x[0],14)||!int(x[2],11)||!int(x[3],5)||!int(x[5],2)||
 !(x[6]===-1||int(x[6],5))||
 !(good(x[1],14)||x[6]>=0&&x[1]==='')||
 !(x[4]===''||good(x[4],60))||
 (x[6]===5&&!x[4])||
 (x.length===8&&(x[6]!==-1||!Array.isArray(x[7])||x[7].length!==5||
 !x[7].every((s,i)=>s===null||good(s,i===0||i===4?24:60))))||
 G.write(x).length>4000)throw 0
 return x
}
let v,mode,back,away=false,job,file,ac,muted=false,flip
const used=new Map()
function remember(){
 let key='thankyou.'+v[2]+'.'+v[3]
 used.set(key,v[5])
 try{localStorage.setItem(key,v[5])}catch{}
}
function variant(k,h){
 if(!$('#lines').hidden)return v[5]
 let key='thankyou.'+k+'.'+h,last=used.get(key)
 try{last??=localStorage.getItem(key)}catch{}
 return last==null||!int(+last,2)?Math.floor(Math.random()*3):(+last+1)%3
}
// The post office. A card is 440 by 352.
let c
const ink='#242d40',red='#c34538',jam='#8e3031',blue='#27546b',sea='#217673',mint='#82cabb',gold='#ffbe51',paper='#fff1cf',wood='#884139'
function at(x=0,y=0,r=0,z=1,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function pop(){c.restore()}
function box(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(!r||!c.roundRect)return c.fillRect(x,y,w,h)
 c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
}
function o(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,7);c.fill()}
function p(f,s,w=0){
 let a=new Path2D('M'+s)
 if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(a)}else{c.fillStyle=f;c.fill(a)}
}
function grad(y,b,...a){
 let g=c.createLinearGradient(0,y,0,b);a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g
}
function text(s,x,y,n,w,f=ink,serif=false){
 c.font=serif?'italic bold '+n+'px Georgia,serif':'500 '+n+'px Jost,system-ui,sans-serif'
 c.direction=G.way(s);c.fillStyle=f;c.textAlign='center';c.fillText(s,x,y,w)
}
function heart(x,y,z,f=red){at(x,y,0,z);p(f,'0 9Q-17 -3 -8 -8Q-3 -11 0 -5Q5 -12 10 -7Q16 -2 0 9');pop()}
function stamp(x,y,z=1){
 at(x,y,.09,z);box('#77362b55',-23,-27,50,60)
 box(paper,-24,-29,48,58)
 for(let i of [-1,1]){
  for(let a=-20;a<=20;a+=8)o(paper,a,i*29,3)
  for(let a=-24;a<=24;a+=8)o(paper,i*24,a,3)
 }
 box(jam,-20,-25,40,50);box(red,-18,-23,36,46)
 for(let j=0;j<16;j++)o(gold,15*cos(j*PI/8),19*sin(j*PI/8),1)
 heart(0,0,1,paper);pop()
}
function border(){
 for(let i=0;i<4;i++){
  at(i===1||i===2?440:0,i>1?352:0,i*PI/2)
  for(let j=4;j<(i%2?345:433);j+=22){
   at(j,3);p(j%44===4?red:sea,'0 0h13l-4 6H-4Z');pop()
  }
  pop()
 }
}
function windowSeat(){
 box(grad(-90,216,'#316885','#8ccfca','#ffe1a2','#f19a68'),-80,-115,600,420)
 for(let i of [60,286]){
  o('#fffadb88',i,54,48,5);o('#fffadb88',i+21,47,22,7)
 }
 for(let r of [51,38,26])o(r===26?'#fff4b5':'#ffefaf40',111,78,r)
 for(let j=0;j<3;j++)p(ink,(186+17*j)+' '+(55+7*sin(j*4))+'q5 -3 9 3q4 -7 10 -6',1.8)
 p('#527e87','-80 142Q22 65 151 130T520 88V252H-80')
 for(let j=-2;j<13;j++){
  let x=j*42,y=137+21*sin(j*8)
  box([blue,wood,sea,'#cf6b49'][j+2&3],x,y,41,110)
  box(ink,x+27,y-18,6,18)
  p(ink,x+' '+y+'l20 -16 23 16Z')
  for(let i=0;i<12;i++)box(i%4?gold:ink,x+6+i%3*11,y+5+16*Math.floor(i/3),5,9)
 }
 p('#ffffde2e','58 -100L233 -100L53 232H-80Z')
 for(let x of [26,148,355,402]){box(ink,x,-100,13,344);box('#f4b673',x,-100,3,335)}
 box(ink,-80,212,600,32);box('#ffa963',-80,214,600,7)
 for(let i of [0,1]){
  at(440*i,0,0,i?-1:1,1);p(jam,'-90 -110H91Q78 98 24 153L64 251H-90Z')
  p(red,'36 -90Q53 66 15 150L39 235',19);p(gold,'-4 162L29 148',9);pop()
 }
}
function desk(y){
 box(grad(y,y+100,'#f7b46b','#c76b43','#8e4133'),-90,y,630,320)
 for(let i=0;i<68;i++)box(i%2?'#ffebad52':'#6d272a44',i*137%470-30,y+i*17%121,8+i%44,1.3)
}
function face(x,y,z=1,tongue=0,blink=false){
 at(x,y,0,z)
 for(let i of [-1,1]){
  o('#fa8670',i*23,6,6,3)
  o(ink,i*14,-3,4.5,blink?1:7)
  if(!blink)o('white',i*14-1,-6,1.6)
  p(ink,i*14-4+' -15q4 -3 8 -1',1.8)
 }
 p(ink,'-5 5q5 5 10 0',2.2)
 if(tongue)o('#f66e76',0,7+8*tongue,6,11*tongue)
 pop()
}
function pot(x,y,z){
 at(x,y,0,z)
 for(let j=-2;j<=2;j++){
  at(0,-10,.56*j,1-.1*Math.abs(j))
  p(j%2?'#247060':'#75a746','0 0Q-42 -37 0 -76Q39 -44 0 0')
  p('#c1db78','0 0V-60M0 -26L10 -42M0 -38L-10 -50',2);pop()
 }
 p(red,'-40 0H40L31 54H-31Z');box(gold,-44,-6,88,14,4);pop()
}
function gift(k,tongue=0,blink=false){
 if(k===1){
  for(let j of [-1,1]){
   at(j*37,-4,.08*j,1)
   p(j<0?red:sea,'-31 -62H31V24Q31 68 -7 68H-42C-76 68 -71 26 -36 23L-31 22Z')
   p(gold,'-48 26Q-28 42 -36 68Q-65 69 -65 48Q-65 34 -48 26M31 23Q4 28 16 61Q32 53 31 23')
   box(paper,-34,-68,68,20,5)
   for(let i=-28;i<32;i+=7)box('#d69e72',i,-65,2,14)
   for(let y of [-43,16])box(paper,-31,y,62,5)
   for(let a of [-22,0,22])heart(a,-32,.38,gold)
   face(0,-4,.88,j<0?tongue:0,blink);pop()
  }
  return
 }
 if(k===0){
  p(jam,'-26 -61L-70 -43L-110 36L-74 53L-52 10V69H52V10L74 53L110 36L70 -43L26 -61Z')
  box(red,-49,-55,98,120,14);o(gold,0,-55,28,12);o(jam,0,-60,23,10)
  for(let j of [-1,1]){
   at(0,0,0,j,1);p(paper,'56 -36L92 33',3);p(gold,'74 38L100 26',11);pop()
  }
  for(let x=-39;x<44;x+=16)for(let y of [-33,24,38])p(paper,x+' '+y+'l6 6 6 -6',3)
  box(jam,-52,51,104,13)
 }else if(k===2){
  box(jam,-57,-69,114,140,5);box(paper,-52,-66,106,131,5)
  box(sea,-59,-72,110,132,5);box(blue,-50,-72,7,132)
  p(gold,'-38 -63H43V51H-38Z',2);heart(2,-39,1,gold)
  p(red,'7 44V84L18 74L29 84V44Z')
 }else if(k===3){
  o(wood,52,4,39,43);o(gold,52,2,37,41);o(wood,52,2,25,27)
  box(gold,-57,-50,114,114,30);o(paper,0,-44,57,17);o('#b85c39',0,-44,49,12)
  box(red,-57,26,114,8);heart(0,46,.74)
 }else if(k===4)pot(0,6,1.27)
 else if(k===5){
  box(ink,-2,-74,4,22);box('#ffdf83',-42,-55,84,116,9)
  o(paper,0,-54,42,9);o('#e49044',0,-55,14,4)
  for(let i=0;i<5;i++)heart(-32+i*16,38,.54,red)
  o(sea,0,63,65,9)
 }else if(k===6){
  box(jam,-72,-48,144,111,6);box(sea,-75,-58,148,105,6)
  for(let i=0;i<8;i++)for(let j of [-1,1])o(i%2?gold:paper,-61+i*17,j*36-5,5)
  for(let j of [-1,1]){at(j*51,0,.2*j);box(paper,-13,-13,26,26,4);for(let i=-1;i<=1;i++)o(red,i*7,i*7,3);pop()}
 }else if(k===7){
  box(wood,-12,-6,24,88,10);o(wood,0,-17,46,55);o('#eb9b50',0,-19,44,53);o('#ffc776',0,-17,36,42)
  heart(0,62,.6,gold)
 }else if(k===8){
  for(let i=0;i<11;i++)box(red,5+i*6,45,3,25)
  box(jam,0,8,67,52,4)
  for(let y of [-59,-26,8]){box(y===-26?sea:red,-67,y,134,39,16);box(gold,-52,y+5,5,28);box(gold,45,y+5,5,28)}
 }else if(k===9){
  for(let i of [-1,1]){o(wood,i*43,-47,23);o(tan,i*43,-47,15);o(tan,i*47,48,21,24)}
  o(wood,0,38,42,35);o(tan,0,-14,55,53);o(paper,0,7,15,13);heart(0,48,.9)
 }else if(k===10){
  box(wood,-84,-66,168,134);box(gold,-80,-62,160,124);box(paper,-72,-54,144,108);box(mint,-63,-45,126,90)
  o(gold,36,-24,13);p(sea,'-63 21L-39 4L3 33L46 6L63 16V45H-63Z')
 }else{
  for(let i=0;i<12;i++){at(0,0,i*PI/6);o(i%2?red:mint,0,-58,13,21);o(gold,0,-73,6);pop()}
  o(jam,0,0,56);o(gold,0,-3,52);p(jam,'-15 -56L-27 -83L-7 -72L0 -93L11 -70L31 -81L18 -56Z')
  for(let i=-1;i<=1;i++)heart(i*18,22,.54)
 }
 face(0,k===4?30:k===7?-16:k===8?-5:0,k===5?1:1.17,tongue,blink)
}
const tan='#db8a48'
function front(d){
 let k=d[2]
 box(paper,0,0,440,352);at();c.beginPath();c.rect(14,14,412,324);c.clip()
 windowSeat();desk(222)
 if(k===1){
  box(wood,54,174,332,170,16)
  for(let j=0;j<11;j++){
   let x=61+j*29;box('#efbe88',x,167,26,173,12);box(paper,x+3,171,12,168,6)
  }
  box(gold,31,205,25,15,5);box(ink,30,188,11,20,4)
 }else{
  o('#5426345c',221,279,139,16)
  if(k===2){
   box(wood,63,107,9,163);o(jam,68,261,37,8)
   o('#ffe49788',68,140,57);p(gold,'19 142L42 72H91L118 142Z');box(red,19,137,99,7)
  }else pot(70,222,.76)
  if(k===4)pot(362,201,1.12)
  else{
   for(let i=0;i<3;i++){
    box([blue,jam,sea][i],329-i*4,246-i*18,96,17,4);box(paper,337-i*4,249-i*18,88,11)
   }
  }
 }
 at(220,k===1?187:184,-.04,k===1?1.49:1.29);gift(k);pop()
 at(220,309,-.024);box('#561d2444',-168,-16,340,40);box(paper,-170,-20,340,40)
 text(d[6]>=0?dear[k]:fill('para {to}',{to:d[0]}),0,7,24,311,jam,true);pop()
 stamp(378,62,1.12);pop();border()
}
// A nib, lifted between letters. The two socks have different ink.
const nib='7 2Q1 -1 1 5T7 5M7 1V8|1 -4V8M1 4Q7 -3 7 4T1 7|7 2Q1 -1 1 5Q1 10 7 7|7 -4V8M7 2Q1 -1 1 5T7 5|1 5Q9 4 6 2Q2 -1 1 5Q1 10 7 7|3 9V0Q3 -5 7 -3M0 2H6|7 2Q1 -1 1 5T7 5M7 1V9Q7 15 1 12|1 -4V8M1 4Q7 -3 7 5V8|2 1V8M2 -3v.4|3 1V10Q3 14 -1 12M3 -3v.4|1 -4V8M7 1L1 5L7 8|2 -4V7L3 8|1 1V8M1 4Q4 -2 5 4V8M5 4Q9 -2 9 4V8|1 1V8M1 4Q7 -3 7 5V8|4 1C0 0 -1 9 4 8C9 8 8 0 4 1|1 1V13M1 3Q7 -2 7 4T1 7|7 1V13M7 2Q1 -1 1 5T7 5|1 1V8M1 4Q4 0 7 1|7 2Q3 0 2 2T5 5Q10 8 1 8|3 -2V6Q3 9 6 7M0 1H6|1 1V5Q1 11 7 6M7 1V8|1 1L4 8L7 1|0 1L2 8L5 3L7 8L10 1|1 1L7 8M7 1L1 8|1 1L4 8M7 1L3 11L0 13|1 1H7L1 8H7|2 7v.5|2 7l-1 3|2 2v.5M2 7v.5|2 2v.5M2 7l-1 3|3 -4L2 -1'.split('|').map(s=>new Path2D('M'+s))
function pen(s,x,y,w,k,f){
 let a=Array.from(s.normalize('NFD')),z=[1.98,1.7,1.79,1.94,1.8,2.1,1.9,1.86,1.91,1.9,1.83,1.95][k]
 a=a.filter(l=>l!=='\u2068'&&l!=='\u2069')
 if(a.some(l=>!/[a-z .,;:’\u0301\u0303]/.test(l)))return text(s,x+w/2,y,21,w,f,true)
 const step=l=>/[ilj.,;:’ ]/.test(l)?5:/[mw]/.test(l)?12:/\p{M}/u.test(l)?0:9.4
 at(x,y,-.009,min(z,w/a.reduce((n,l)=>n+step(l),0)),z)
 c.transform(1,0,-.06-k%4*.065,1,0,-8);c.strokeStyle=f;c.lineWidth=1.12+k%3*.13
 a.forEach((l,i)=>{
  at(0,sin(i*13+k)*.39,.049*sin(i*4+k))
  if(l==='\u0301')p(f,'-6 -1l3 -3',1.2)
  else if(l==='\u0303')p(f,'-8 -2q1 -2 3 -1t3 -1',1.2)
  else if(l!==' ')c.stroke(nib['abcdefghijklmnopqrstuvwxyz.,:;’'.indexOf(l)])
  pop();c.translate(step(l),0)
 })
 pop()
}
function reverse(d){
 let a=letter(d),k=d[2],reply=d[6]>=0
 box(grad(0,352,'#fff7df','#ffebca'),0,0,440,352);border()
 stamp(385,54)
 for(let j=0;j<3;j++)p('#70422e99','278 '+(41+j*8)+'q19 -9 38 0t38 0t38 0',1.6)
 text(a[0],148,61,25,244,jam,true)
 let rows=[]
 a.slice(1,-1).forEach((s,i)=>{
  let hand=!reply&&i<3
  let lines=s.includes(iso(d[1]))?[s]:G.fold(s,hand?34:26,hand?2:3)
  for(let l of lines)rows.push([l,hand,i])
 })
 let step=min(41,194/rows.length)
 rows.forEach(([s,hand,i],j)=>{
  let y=190+(j-(rows.length-1)/2)*step+5
  box('#62878b45',29,y+6,382,1)
  if(hand){
   at(0,y,0,1,min(1,(step-2)/36))
   pen(s,34,0,369,k,k===4?'#195f43':k===1&&(i+d[5])%2?jam:blue)
   pop()
  }else text(s,220,y,min(20,step*.79),374,ink)
 })
 text(a[a.length-1],229,316,24,330,jam,true);heart(42,309,.81)
}
function draw(g,w,h,fn){
 c=g;let W=g.canvas.width,H=g.canvas.height,z=min(W/w,H/h)
 at();c.lineJoin=c.lineCap='round';box(ink,0,0,W,H);at((W-w*z)/2,(H-h*z)/2,0,z)
 fn();pop();pop()
}
function poster(){
 at(222,239,-.09);box(wood,-190,-100,381,226);box(paper,-194,-106,388,226)
 stamp(139,-60,1.1)
 text('hola, abuela:',-9,22,69,350,jam,true);heart(0,76,2);pop()
 at(584,214,.06,1.94);gift(1);pop()
}
function film(g,t,d){
 if(g.canvas.width>g.canvas.height)return draw(g,800,420,()=>{
  at(0,-34,0,1.82);windowSeat();desk(222);pop()
  poster()
 })
 draw(g,440,550,()=>{
  if(t>=7.5){
   box('#154444',0,0,440,550);at(0,99+(1-E((t-7.5)/.55))*480);reverse(d);pop();return
  }
  at(0,103);windowSeat();desk(219)
  if(t<5.55){
   let k=d[2],pause=E((t-1.4)/.3)-E((t-2.25)/.35),lick=E((t-3.8)/.4)-E((t-4.45)/.34)
   let x=220+12*pause,y=142-7*pause,arm=[60,85,62,62,54,46,80,40,72,56,91,65][k]
   at(x,y,-.13*pause+.04*sin(t*8),1.3)
   gift(k,lick,Math.abs(t-2.3)<.085);pop()
   at(220,315,-.04)
   box(wood,-136,-57,280,127);box(paper,-140,-62,280,126)
   for(let i=0;i<3;i++){
    let n=round(39*E((t-[0,.76,2.55][i])/.62))
    for(let j=0;j<n;j++)o(k===1&&(i+d[5])%2?jam:blue,-109+j*4,-28+i*29+sin(j*8)*3,3,1.4,-.52)
   }
   pop()
   if(t<3.8){
    let i=t<.76?0:t<2.55?1:2,u=E((t-[0,.76,2.55][i])/.62)
    let move=E((t-.62)/.14)+E((t-2.19)/.36),lift=E((t-3.3)/.5)
    let X=111+156*(u+i-move)+222*lift,Y=291+move*29+sin(u*85)*3-6*u-78*pause
    let angle=-.25+.79*pause+.86*lift
    let right=k===1&&(i+d[5])%2
   if(lift<.9)p(ink,(right?x+arm:x-arm)+' '+(y+40)+(right?'Q388 235 ':'Q52 235 ')+(X+47*sin(angle))+' '+(Y-47*cos(angle)),5)
    at(X,Y,angle);box(blue,-7,-139,14,121,4);box(gold,-7,-124,14,7)
    p(ink,'-7 -18H7L0 0Z');o(paper,0,-47,12);pop()
   }
   let u=E((t-3.2)/.95),r=E((t-4.43)/.76),X=k===1?172:220,Y=k===4?231:k===7?174:k===1?189:k===8?188:195
   let sx=394+(X-394)*u+(323-X)*r,sy=292+(Y-292)*u+(282-Y)*r
   if(t>3.2&&t<5.25){
    p(ink,(x+arm)+' '+(y+40)+'Q384 194 '+(sx+20)+' '+sy,5)
    o(paper,sx+26,sy,11)
   }
   stamp(sx,sy,.69+.27*lick)
  }else{
   box(red,36,85,368,400,57);box(jam,23,139,394,30,11);box(gold,66,201,308,62,20);box(ink,77,212,286,40,10)
   heart(220,335,4,paper)
   at();c.beginPath();c.rect(0,-122,440,365);c.clip()
   at(220,13+339*E((t-5.55)/1.7),.09*(1-E(t-6)))
   box(paper,-119,-65,238,130);stamp(81,-29,.79);heart(-48,0,2);pop();pop()
  }
  pop()
 })
}
const views=['un suéter con una hilera de puntadas','dos calcetines en un radiador con vista a los tejados','un libro con un separador rojo junto a una lámpara','una taza dorada con un corazón','una planta entre otras dos','una vela en un platito','un juego con dos dados en la caja','una cuchara de madera junto a la ventana','una bufanda de rayas sobre la mesa','un oso con un corazón en la panza','un paisaje enmarcado','algo con doce pétalos y una corona']
function paint(){
 if(away||job)return
 draw(C.getContext('2d'),440,352,()=>back?reverse(v):front(v))
}
function show(){
 let reply=v[6]>=0,s=letter(v).join('\n')
 $('h1').textContent=reply?'una carta de vuelta':'el regalo te da las gracias'
 $('#sample').hidden=mode!=='sample'
 $('#editor').hidden=mode!=='own'
 $('#again').hidden=!!v[7]
 $('#reply').hidden=mode!=='sent'||!back||reply
 if(!$('#reply').hidden)[...$('#options').children].forEach((b,i)=>b.textContent=(v[2]===1?duet:replies)[i])
 $('#read').hidden=!back
 $('#turn').textContent=back?'ver el dibujo':'dale la vuelta'
 $('#caption').textContent=(mode==='sample'?'ejemplo · ':'')+
 (reply?fill('respuesta de {to}',{to:v[0]}):fill('para {to} · de {from}',{to:v[0],from:v[1]}))
 $('#spoken').textContent=back?s:views[v[2]]+'. '+(reply?dear[v[2]]:'')
 paint()
}
function clear(){
 file=null;I.replaceChildren();B.hidden=true;B.value='';F.textContent='en video'
}
function focusCard(){
 $('h1').focus({preventScroll:true});window.scrollTo(0,0)
}
function load(){
 job?.abort();flip?.cancel();hush();D.close();$('#bigger[open]')?.close()
 answer.value='';clear();v=sample;mode='sample';$('#bad').textContent=''
 if(location.hash||/\/you\/?$/.test(location.pathname))try{
  v=check(G.read());mode='sent'
 }catch{$('#bad').textContent="falta parte del enlace. aquí tienes un ejemplo."}
 back=v[6]>=0;show()
}
function send(x){
 G.send(location.origin+'/es/thankyou/you/#'+G.write(x),{info:I,box:B})
}
$('#send').onclick=()=>send(v)
replies.forEach((s,i)=>{
 let b=document.createElement('button')
 b.textContent=s;b.onclick=()=>send([v[0],'',v[2],0,'',0,i])
 $('#options').append(b)
})
const answer=$('#answer')
answer.oninput=clear
$('#respond').onclick=()=>{
 let s=answer.value.trim().replace(/\s+/gu,' ')
 if(!good(s,60)){I.textContent='use 1 to 60 letters.';answer.focus();return}
 let x=[v[0],'',v[2],0,s,0,5]
 try{check(x)}catch{I.textContent='un poco más corto para que quepa en el enlace, por favor.';answer.focus();return}
 send(x)
}
$('#read').onclick=()=>G.bigger(letter(v).join('\n'))
C.onclick=$('#turn').onclick=()=>{
 if(job)return
 back=!back;show();rustle();flip?.cancel()
 if(!calm.matches)flip=C.animate?.([{transform:'scaleX(.08)'},{transform:'scaleX(1)'}],{duration:240,easing:'ease-out'})
}
calm.onchange=()=>flip?.cancel()
S.add(new Option('elige el regalo','',true,true))
S.options[0].disabled=true
gifts.forEach((s,i)=>S.add(new Option(s,i)))
states.forEach((s,i)=>{
 let l=document.createElement('label'),a=document.createElement('input')
 a.type='radio';a.name='how';a.value=i;l.append(a,s);$('fieldset').append(l)
})
const fields=['saludo','primera línea','segunda línea','tercera línea','firma'].map((label,i)=>{
 let l=document.createElement('label'),e=document.createElement('textarea')
 e.dir='auto';e.rows=2
 l.append(label,i===0||i===4?' · 24 letras':' · 60 letras',e)
 $('#lines').append(l);return e
})
function refresh(reset=false){
 if($('#lines').hidden)return
 let k=+S.value,h=+$('form').elements.how.value
 let lines=letter([A.value.trim(),N.value.trim(),k,h,L.value.trim(),variant(k,h),-1])
 fields.forEach((e,i)=>{
  let s=lines[i===4?lines.length-1:i].replace(/[\u2068\u2069]/gu,'')
  if(reset)e.value=v[7]?.[i]??s
  else if(e.value===e.dataset.auto)e.value=s
  e.dataset.auto=s;e.placeholder=s
 })
}
function resetError(){
 let b=D.querySelector('[aria-invalid]')
 if(b){b.removeAttribute('aria-invalid');b.removeAttribute('aria-describedby')}
 $('#error').textContent=''
}
$('form').oninput=e=>{resetError();if(!fields.includes(e.target))refresh()}
function choice(){
 let s=S.options[S.selectedIndex]?.text||''
 let g=C.getContext('2d'),style=getComputedStyle(S)
 g.save();g.font=style.fontSize+' '+style.fontFamily
 $('#choice').textContent=g.measureText(s).width>S.clientWidth-42?s:''
 g.restore()
}
S.onchange=choice
if(window.ResizeObserver)new ResizeObserver(choice).observe(S)
G.fit(D)
function maker(edit){
 if(job)return
 resetError();$('form').reset();$('#lines').hidden=!edit
 if(edit){
  A.value=v[0];N.value=v[1];S.value=String(v[2]);$('form').elements.how.value=String(v[3]);L.value=v[4]
  refresh(true)
 }
 D.showModal();choice();D.scrollTop=0;A.focus()
}
$('#make').onclick=$('#try').onclick=()=>maker(false)
$('#edit').onclick=()=>maker(true)
$('#cancelMaker').onclick=()=>D.close()
$('form').onsubmit=e=>{
 e.preventDefault();resetError()
 function err(b,s){
  let p=$('#error'),group=b.closest('fieldset')||b.closest('label')
  group.before(p);p.textContent=s
  b.setAttribute('aria-invalid','true')
  b.setAttribute('aria-describedby','error')
  b.focus();b.scrollIntoView({block:'center'})
 }
 let a=A.value.trim(),n=N.value.trim(),k=+S.value,h=$('form').elements.how.value,
 l=L.value.trim().replace(/\s+/gu,' ')
 if(!good(a,14))return err(A,'¿quién te lo dio? usa de 1 a 14 letras.')
 if(!good(n,14))return err(N,'tu nombre debe tener de 1 a 14 letras.')
 if(!S.value)return err(S,'elige el regalo')
 if(h==='')return err($('input[type="radio"]'),'elige cómo le va.')
 if(l&&!good(l,60))return err(L,'hasta 60 letras o déjalo en blanco.')
 let x=[a,n,k,+h,l,variant(k,+h),-1]
 if(!$('#lines').hidden){
  refresh()
  let edits=fields.map(e=>e.value.trim().replace(/\s+/gu,' ')||null)
  for(let i=0;i<5;i++){
   if(edits[i]===fields[i].dataset.auto)edits[i]=null
   let limit=i===0||i===4?24:60
   if(edits[i]&&!good(edits[i],limit))return err(fields[i],limit===24?'hasta 24 letras o déjalo en blanco.':'hasta 60 letras o déjalo en blanco.')
  }
  if(edits.some(Boolean))x.push(edits)
 }
 try{check(x)}catch{
  let longest=[A,N,L,...($('#lines').hidden?[]:fields)].sort((a,b)=>b.value.length-a.value.length)[0]
  return err(longest,'un poco más corto para que quepa en el enlace, por favor.')
 }
 v=x;mode='own';back=true;remember();D.close();clear();$('#bad').textContent='';show();focusCard();rustle()
}
$('#again').onclick=()=>{
 v[5]=(v[5]+1)%3;back=true;remember();clear();show();rustle()
}
function sound(rate,length,times){
 let b=new AudioBuffer({sampleRate:rate,numberOfChannels:1,length:round(rate*length)}),a=b.getChannelData(0)
 for(let [t,f] of times)for(let j=0;j<rate*.26;j++){
  let u=j/rate
  a[round(t*rate)+j]+=.46*min(1,u*100)*Math.exp(-u*(f?18:13))*(f?sin(2*PI*f*u):Math.random()-.5)
 }
 return b
}
let requested=false
function hush(){G.close(ac);ac=null;G.loud(false)}
function rustle(explicit=false){
 if(away||muted||job)return
 hush()
 function fail(){hush();muted=true;$('#sound').textContent='reintentar';$('#sound').setAttribute('aria-pressed','false')}
 try{
  if(explicit)requested=true
  if(requested)G.loud(true)
  let a=ac=new (window.AudioContext||window.webkitAudioContext)(),s=a.createBufferSource()
  a.resume().catch(()=>{if(ac===a)fail()})
  s.buffer=sound(a.sampleRate,.5,[[0,0],[.093,0],[.16,540]]);s.connect(a.destination);s.start()
  setTimeout(()=>{if(ac===a){if(a.state==='running')hush();else fail()}},950)
 }catch{fail()}
}
$('#sound').onclick=()=>{
 muted=!muted;$('#sound').textContent=muted?'silencio':'sonido'
 $('#sound').setAttribute('aria-pressed',String(!muted))
 if(file){file=null;F.textContent='en video';I.textContent=''}
 if(muted){requested=false;hush()}else rustle(true)
}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 let a=document.createElement('a');a.download=f.name;a.href=URL.createObjectURL(f)
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 I.textContent='¿no se guardó? abre esta página en tu navegador.'
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(mode!=='own')return
 if(file)return share(file)
 clear();hush();flip?.cancel()
 let d=v.slice(),token=job=new AbortController(),signal=token.signal
 let buttons=[...document.querySelectorAll('button')].filter(b=>b!==F)
 buttons.forEach(b=>b.disabled=true)
 let onProgress=x=>{if(!signal.aborted)F.textContent='parar · '+round(x*100)+'%'}
 onProgress(0)
 try{
  let m=await import('/weightless/movie.js'),spec={width:864,height:1080,fps:30},audio=null
  if(!muted)try{
   let b=sound(48000,seconds,[[0,0],[.19,0],[.41,0],[.76,0],[.95,0],[1.16,0],[2.55,0],[2.78,0],[2.99,0],[4.1,640],[5.17,220],[6.6,0],[7.1,175],[7.6,523],[7.78,659],[8,784]])
   if((await m.canFilm({...spec,sound:b})).ok)audio=b
  }catch{}
  if(!audio&&!(await m.canFilm({...spec,sound:false})).ok)throw 0
  await document.fonts?.ready
  if(signal.aborted)return
  const record=()=>m.film({...spec,seconds,signal,sound:audio,bitrate:4200000,onProgress,draw:(g,t)=>film(g,t,d)})
  let out
  try{out=await record()}catch(e){
   if(signal.aborted||!audio)throw e
   audio=null
   if(!(await m.canFilm({...spec,sound:false})).ok||signal.aborted)throw e
   onProgress(0);out=await record()
  }
  if(!signal.aborted){
   file=new File([out.blob],'thank-you.mp4',{type:'video/mp4'})
   if(!audio)I.textContent='video sin sonido'
  }
 }catch{if(!signal.aborted)I.textContent='esta vez no salió el video. prueba con el enlace.'}
 finally{
  buttons.forEach(b=>b.disabled=false);job=null
  F.textContent=file?'envía/guarda':'en video';paint()
 }
}
let here=location.href
function navigate(){if(here!==location.href){here=location.href;load();focusCard()}}
G.nap(()=>{away=true;hush();flip?.cancel();job?.abort()},()=>{away=false;navigate();paint()})
addEventListener('hashchange',navigate)
addEventListener('popstate',navigate)
load()
document.fonts?.load('500 22px Jost').then(paint,paint)
window.THANKYOU={seconds,draw:(ctx,t)=>film(ctx,t,sample)}
})()
