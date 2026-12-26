/* An alarm clock that gives up: for the first Monday back, a new job, an exam, a very early flight. A small wind-up clock rings at five to seven, somebody puts a thumb on it, and every five minutes it’s back with less conviction and another idea: it rings politely, it clears its throat, it tries a tune on its bells, it brings coffee. Each time it says a line from whoever sent it. The last time it doesn’t ring. It takes its bells off, climbs onto the blanket and goes to sleep, so somebody has to get up. It isn’t a real alarm and it says so: pointcast.xyz/snooze/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),go=$('#go'),M=$('#make'),D=$('#maker'),A=$('#answers'),
 F=$('#film'),info=$('#status'),box=$('#link'),foot=$('footer'),sound=$('#sound'),calm=matchMedia('(prefers-reduced-motion: reduce)'),
 {PI,sin,cos,min,max,abs,floor,round,exp}=Math,T=2*PI,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
 reasons=['primer día de vuelta','un trabajo nuevo','la escuela','un examen','un vuelo de madrugada','porque sí'],
 lines=["los tuyos, digo.","ejem. el que sea.","eso fue un petirrojo.","solo una tacita.","¿esa almohada está ocupada?",
 "ya has pasado lunes peores.","hay sopa en el congelador.","ponte los calcetines buenos.","te llamo a la hora de comer.","un beso bien mojado del perro.",
 "te guardé la punta del pan.","ojalá pudiera ir contigo a pie.","llévate mi paraguas.","luego me cuentas cada detallito.",
 "también te quiero por las mañanas.","hay una nota en tu bolsillo.","también me levanté. mira la luna."],
 replies=["ya me levanté.","cinco minutos más","el despertador sigue en mi cama"],
 acts=['dos campanillas y dos pies que no paran.','un timbrecito muy educado.','se aclara la garganta.','se equivoca en la tercera nota.','trajo café.','un bostezo a la mitad.'],
 spare=['','solo un timbrecito.','ejem.','en el ensayo sonaba mejor.','¿café?','solo estoy descansando la vista.'],
 sample=['jo','sam',415,0,...lines.slice(0,5),'a alguien le toca levantarse.',0],
 integer=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b,
 good=(s,n)=>typeof s==='string'&&s.length<=1024&&s===s.trim()&&!/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s)&&G.letters(s).length<=n
function check(a){
 if(Array.isArray(a)&&a.length===11&&integer(a[2],300,720)&&a[2]%5===0&&integer(a[3],0,5)&&integer(a[10],0,3)
 &&a[9]&&[0,1,4,5,6,7,8,9].every(i=>good(a[i],i<2?16:i===9?48:36))&&G.write(a).length<=4000)return a.slice()
}
let v=sample,broken=false
if(location.hash||location.pathname.includes('/you'))try{
 v=check(G.read());if(!v)throw 0
}catch{v=sample;broken=true;$('#bad').textContent="falta parte del enlace. igual hay regalo."}
const stamp=n=>(floor(n/60)%12||12)+':'+String(n%60).padStart(2,'0')+(n<720?' a. m.':' p. m.'),
 isolate=s=>'\u2068'+s+'\u2069',
 line=(a,i)=>i?a[3+i]||spare[i]:a[0]?'buenos días, {name}.'.replace('{name}',()=>isolate(a[0])):'buenos días.',
 last=a=>replies[a[10]-1]||a[9],from=a=>a[1]?'de {name}'.replace('{name}',()=>isolate(a[1])):'',
 ink='#292039',cream='#fff0ca',gold='#ffc361',red='#d74839'
let c
function at(x=0,y=0,r=0,s=1,h=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,h)}
function back(){c.restore()}
function fill(f,w){if(w){c.lineWidth=w;c.strokeStyle=f;c.stroke()}else{c.fillStyle=f;c.fill()}}
function p(f,d,w){c.beginPath();let a=new Path2D('M'+d);if(w){c.lineWidth=w;c.strokeStyle=f;c.stroke(a)}else{c.fillStyle=f;c.fill(a)}}
function b(f,x,y,w,h,r=0){c.beginPath();if(r&&c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);fill(f)}
function o(f,x,y,w,h=w,r=0){c.beginPath();c.ellipse(x,y,w,h,r,0,T);fill(f)}
function grad(y,z,...fs){let g=c.createLinearGradient(0,y,0,z);fs.forEach((f,i)=>g.addColorStop(i/(fs.length-1),f));return g}
function glow(x,y,r,f){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');o(g,x,y,r)}
function text(s,x,y,n,f,w){
 c.direction=G.way(s);c.font='500 '+n+'px Jost,system-ui,sans-serif';c.textAlign='center';c.fillStyle=f;c.fillText(s,x,y,w)
}
const grain=document.createElement('canvas')
grain.width=grain.height=180
let gc=grain.getContext('2d'),pixels=gc.createImageData(180,180)
for(let i=0;i<pixels.data.length;i+=4){
 pixels.data.fill(Math.random()<.5?0:255,i,i+3);pixels.data[i+3]=Math.random()*24
}
gc.putImageData(pixels,0,0)
function chair(k){
 at(342,241,-.05)
 for(let x of [-41,35])b('#573445',x,-84,10,150,5)
 for(let x of [-21,-4,13])b('#7a4941',x,-63,8,100,3)
 b('#9b5d44',-44,-78,91,18,5);b('#e89b5e',-39,-77,81,3)
 b('#a85b40',-48,28,97,15,5)
 if(k===0){
  p('#4eded0','-36 -81L-28 -19L0 -74',5);c.translate(-26,-2);c.rotate(-.2)
  b(cream,-16,-19,31,39,4);b(red,-16,-19,31,9);o('#527b94',0,0,6);b(ink,-9,10,18,2)
 }else if(k===1){
  p('#84accc','-44 -64L-21 -80H20L46 -60L35 -32L28 -36V23H-29V-36L-37 -30Z')
  p(cream,'-22 -80L-6 -86H9L22 -80L12 -62L0 -75L-12 -62Z')
  p('#be4545','0 -75L7 -66L4 -61L9 -27L0 -18L-8 -27L-3 -61L-8 -66Z')
 }else if(k===2){
  o(ink,1,-34,14,16);b('#d76043',-33,-41,68,72,21);b('#983848',-23,-6,47,32,9);b(gold,-20,-3,41,3);o(gold,1,-23,7)
 }else if(k===3){
  b('#27625e',-38,-18,75,46,3);for(let j=0;j<4;j++)b(cream,-34,1+j*6,70,4)
  p(gold,'16 -3L37 -51M23 0L45 -42',5)
 }else if(k===4){
  c.translate(2,-9);c.rotate(.22);b(cream,-27,-42,54,80,3);b('#5399ae',-27,-42,54,14)
  p(ink,'0 -22L3 -11L17 -4V0L3 -4L2 8L7 12H-7L-2 8L-3 -4L-17 0V-4L-3 -11Z')
  for(let i=0;i<14;i++)b(ink,-20+i*3,21,i%3?1:2,10)
 }
 back()
}
function room(k,d){
 b(grad(0,300,'#26365b','#536987','#152a47'),0,0,400,500)
 for(let y=0;y<266;y+=30)for(let x=232+y%60/2;x<410;x+=30)o('#ffe6c428',x,y,1.7,3)
 b('#182942',-5,-10,225,239)
 b(grad(0,198,'#203465','#5478a8','#ffbea0'),0,0,208,214)
 for(let i=1;i<34;i++)o(cream,i*83%207,i*73%138,i%5?.7:1.4)
 at();c.globalAlpha=1-K(2*d);o(cream,71,57,15);o('#354f81',77,51,15);back()
 at();c.globalAlpha=d;b(grad(0,188,'#83cfe0','#ffedbb','#ffac70'),0,0,208,214);back()
 glow(109,172-d*122,76,'#ffcd7999')
 if(d>.2){at();c.globalAlpha=K((d-.2)*2);o('#fff6ce',109,172-d*122,24);back()}
 for(let i=0;i<6;i++){
  let x=i*40-10,y=131+sin(9*i)*20
  b('#35476a',x,y,41,93);b('#293858',x+6,y-12,7,13);b('#232e50',x,y,42,4)
  for(let j=0;j<4;j++)b('#203652',x+8+j%2*15,y+12+floor(j/2)*24,9,15)
 }
 glow(57,161,25,'#ffbd66aa');b(gold,53,154,9,14);b('#ffe8ae',54,155,3,13)
 b('#152644',17,0,8,216);b('#ffda9877',25,0,2,217)
 b('#1b3150',0,94,199,6);b('#365370',0,212,212,15);b('#ffc980',0,212,210,3)
 for(let i=0;i<5;i++){
  at(183+i*14,0)
  p(i%2?'#245267':'#163950','-17 0H14Q6 90 25 145L32 254H-9Q-13 205 1 145Q-22 40 -17 0')
  p('#72a29966','-16 0Q-15 74 5 152L-5 254',2);back()
 }
 p('#d59956','182 146Q222 159 256 146',6)
 b('#172844',285,27,82,101,3);b('#bd7950',281,22,82,101,2);b(cream,285,26,74,93);b('#69899d',292,33,60,79)
 o('#ffad75',330,59,13);p('#244966','292 76L313 56L352 96V112H292Z');p('#277273','292 103L352 75V112H292Z')
 chair(k)
 at();c.globalAlpha=.32*(1-d);b('#061839',0,0,400,285);back()
 at();c.globalAlpha=d*.42;p('#ffdc89','0 142L350 295H86L0 240Z');b('#ffa46144',0,0,400,300);back()
 b('#182943',0,291,400,210)
 b(grad(345,424,'#954931','#482439'),0,342,389,93,12)
 b('#59323c',9,371,352,60,6);b('#99543d',13,375,344,57,5);o(ink,181,394,14,8);o(gold,181,391,9,6)
 p(grad(273,372,'#9d5140','#e59554','#ffbb70'),'0 273H347L387 347Q396 363 370 363H0Z')
 for(let i=0;i<35;i++)b('#6a343a35',i*73%294,277+i*47%79,8+i*17%80,1.2)
 b('#ffdc8a',0,358,380,3);glow(30,294,159,'#ffb85966')
}
function glass(x,t){
 at(x,332)
 o('#48284377',3,2,32,7);p('#abdef173','-25 -73H25L20 0Q0 10 -20 0Z')
 p('#73bec9aa','-23 -44H23L18 -4Q0 4 -18 -4Z')
 o('#c1edf6',0,-44,22,5,t)
 p('#deeff8','-25 -73L-20 0Q0 10 20 0L25 -73',2)
 o('#dff8ff',0,-73,26,6);o('#587287',0,-73,23,4)
 p('#fffbedcc','-18 -62L-16 -33M-15 -26L-14 -15M19 -63L17 -49',3)
 o('#f6f2d8',0,-4,18,2);back()
}
function bells(t){
 p(ink,'-52 9L-39 -19Q0 -62 39 -19L52 9',6)
 p(gold,'-52 9L-39 -19Q0 -62 39 -19L52 9',3)
 at(0,9,t);b(ink,-2,-35,4,36);b('#ffb74a',-10,-38,20,11,5);back()
 for(let j of [-1,1]){
  at(j*56,-8,j*.59)
  b(ink,-3,-30,6,46);o(gold,0,-27,6)
  p(ink,'-32 2C-32 -34 32 -34 32 2Z')
  p(grad(-22,2,'#fff4ac','#ffb432','#c06122'),'-30 1C-28 -31 28 -31 30 1Z')
  p('#fff2be','-21 -7Q-17 -16 -6 -17',3)
  b(ink,-36,0,72,9,5);b(gold,-35,-1,70,6,3);b(cream,-31,0,43,2)
  back()
 }
}
function coffee(t){
 at(0,55)
 for(let j of [-1,0,1]){
  at(j*32,-29,.12*sin(t*4+j))
  p('#fff6dc99','0 0C23 -18 -16 -22 2 -44',4);back()
 }
 o(ink,92,2,34,31);o('#ed9958',92,2,30,27);o('#7f3c31',92,2,19,17)
 p(ink,'-99 -30H99Q93 75 0 75Q-95 75 -99 -30')
 p(grad(-30,69,'#fff6d3','#ffdda3','#e68943'),'-96 -30H96Q90 71 0 71Q-90 71 -96 -30')
 o(cream,0,-30,99,15);o('#642e27',0,-29,92,11);o('#a25231',0,-27,78,8)
 p(red,'0 37C-59 6 -12 -11 0 8C14 -11 58 6 0 37')
 for(let j of [-1,1]){
  at(0,0,0,j,1);p(ink,'97 -25Q111 7 74 17',8);o('#ffae48',72,15,14,11);o(gold,66,9,9,6);back()
 }
 back()
}
function clock(n,i,t,r,still,off,look,sleep,arms,stride){
 let yawn=i===5&&!off?E((t-.42)*2)*(1-E((t-1.5)*2)):0
 for(let j of [-1,1]){
  at(j*42,58+stride*j,-j*.36)
  b(ink,-7,0,14,30);b(gold,-4,1,8,24);b(ink,-14,22,28,10,5);b('#db8732',-11,23,22,5,3);back()
 }
 if(!off){at(0,-69);bells(still?0:r*.67*sin(48*t));back()}
 o(ink,0,3,79);o(grad(-78,79,'#ffad62','#fd5138','#9f2330'),0,0,77)
 p('#ffcf8c','-67 -30Q-49 -71 -9 -73',3)
 o('#902536',0,0,68);o(gold,0,-1,66);o(ink,0,-1,63);o(grad(-60,60,'#ffd688','#fff5d4','#ffe9b8'),0,-1,60)
 for(let j=0;j<60;j++){at(0,-1,j*T/60);b(j%5?'#b48866':ink,-.9,-58,1.8,j%5?2:5);back()}
 for(let j=0;j<12;j++)text(String(j||12),46*sin(j*PI/6),3-46*cos(j*PI/6),12,ink,17)
 for(let a of [720,60]){
  at(0,0,n*T/a);b(a===60?'#ae4638':ink,-2,-(a===60?36:26),4,a===60?41:31,2);back()
 }
 o(ink,0,0,5);o(gold,0,0,2)
 for(let j of [-1,1]){
  at(j*24,-6)
  o('#f29868aa',j*5,15,8,4)
  if(sleep||yawn>.5||!still&&t%3.1>2.97)p(ink,'-7 1Q0 8 7 1',3)
  else{
   o('#ffedc6',0,0,8,11);o(ink,look*3,abs(look)*4,5.7,8-i*.46);o('#ffffff',look*3-1,abs(look)*4-3,1.8)
   at(0,-14+i*.6,j*(i*.09-.22));p(ink,'-6 0Q0 -3 6 0',2.5);back()
  }
  back()
 }
 if(sleep)o(ink,0,17,3,4)
 else if(yawn||i===2||i===3)o(ink,0,17,4+4*yawn,4+10*yawn+r*2)
 else p(ink,i<2?'-9 14Q0 25 9 14':'-6 17Q0 20 6 16',2.7)
 for(let j of [-1,1]){
  at(0,0,0,j,1)
  let x=86+8*sin(arms*PI)-14*arms,y=39-150*arms
  if(arms<0&&j===-1){p(ink,'72 12Q103 22 37 79',7);back();continue}
  p(ink,'72 12Q103 22 '+x+' '+y,7);o(ink,x,y,10);o(gold,x,y-1,8);back()
 }
}
function quilt(lift){
 at(0,-lift*12)
 p(grad(359,511,'#45979e','#215376','#142e54'),'0 361Q84 414 153 391T296 398Q344 411 400 358V550H0Z')
 p('#5ab6aa','0 361Q84 414 153 391T296 398Q344 411 400 358',8)
 c.setLineDash([5,5]);p('#fff0b7','0 374Q84 427 153 404T296 411Q344 424 400 371',1.8);c.setLineDash([])
 for(let i=0;i<10;i++){
  at(i*46,443+18*sin(i*2),.55)
  p('#eabb73','0 -8L2 -2L7 0L2 2L0 8L-2 2L-7 0L-2 -2Z')
  b('#aed6c245',-24,-14,1,98);b('#aed6c245',-20,-14,2,98);back()
 }
 p('#0d305266','0 379Q52 407 123 405Q43 424 0 465Z');back()
}
function rowsFor(s,width,limit){
 if(/\s/u.test(s))return G.fold(s,width,limit)
 let units=G.letters(s),n=max(1,Math.ceil(units.length/width))
 let row=Math.ceil(units.length/min(limit,n)),rows=[]
 for(let j=0;j<units.length;j+=row)rows.push(units.slice(j,j+row).join(''))
 return rows
}
function note(a,f){
 at(125,161+25*(1-f),-.08,.94+.06*f);c.globalAlpha=f
 b('#42224277',-93,-76,196,173,3);b(grad(-82,86,'#fff4c8','#ffdf91'),-98,-82,196,171,2)
 b('#ffc361cb',-32,-93,64,24)
 for(let j=0;j<6;j++)b('#d091553a',-91,-45+j*23,182,1)
 text(a[0],0,-45,16,'#954032',172)
 let rows=rowsFor(last(a),12,4)
 rows.forEach((s,j)=>text(s,0,10+22*(j-(rows.length-1)/2),20,ink,173))
 text(a[1],0,71,16,'#954032',171);back()
}
// t starts again at each ring. the last four seconds belong to the bed.
function draw(g,a,i,t,snoozing=false,film=false,caption=''){
 c=g;at(0,0,0,g.canvas.width/400);c.lineCap=c.lineJoin='round'
 let still=calm.matches&&!film,finish=i===6,ring=i>=0&&!finish&&!snoozing
 let ease=(start,len)=>still?+(t>=start):E((t-start)/len)
 let r=ring?K(t*4)*(1-E((t-1.45)/.7))*[1,.47,.42,.66,.18,.42][i]:0
 if(i===5)r*=1-E((t-.33)*3)
 let hop=still?0:r*abs(sin(t*(i===2?15:10))),lean=still?ring?.072:0:r*.097*sin(t*25)
 let lift=finish?ease(.75,.55):0,put=finish?ease(1.32,.74):0,climb=finish?ease(2.14,.97):0
 let turn=finish?ease(2.85,1.12):0,tuck=finish?ease(3.22,.72):0,sleep=finish&&t>3.43
 let step=max(i,0)+(snoozing?ease(0,.58):0)
 let d=K(step/6),n=a[2]+5*step
 room(a[3],d)
 let walk=i<0?0:finish?6:i+(still?1:E(snoozing?held/1.2+t/.58:t/1.2))
 glass(79-9*walk,still?0:r*.14*sin(22*t))
 at();c.globalAlpha=1-climb;o('#5a212a70',208,339,93-hop*22,12-hop*4);back()
 if(finish){
  for(let side of [-1,1]){
   let f=side<0?put:climb
   at(200+side*96,337+165*(1-f),side*.07)
   b('#39263f66',-96,-66,192,154,35)
   b(grad(-76,64,'#ffefcd','#f2c099'),-94,-73,188,147,31)
   p('#cf8969','-84 -46Q-83 -63 -63 -63H63Q84 -63 84 -42V43',2)
   p('#fffae0','-82 -50Q-79 -61 -59 -60H61',3)
   o('#9e4b4944',0,5,75,30);back()
  }
 }
 let x=208+84*climb,y=247-24*hop-(i===4?31:0)+86*climb-63*sin(climb*PI)
 let breath=sleep&&!still?.013*sin(t*3):0
 at(x,y,lean+.12*sin(put*PI)+.68*turn,1-.12*climb+breath)
 let look=finish?t<.43?0:t<2.05?-1:1:ring&&i===3&&(still||t>.63)?-1:0
 let feet=still?0:ring&&i===0?12*r*sin(t*19):sin(climb*PI*5)*10
 clock(n,max(i,0),t,r,still,finish,look,sleep,lift*(1-put)-tuck*.18,feet)
 if(i===4)coffee(still?0:t)
 if(r&&!still)for(let j of [-1,1]){
  at(0,0,0,j,1);c.globalAlpha=r
  p(cream,'88 -76l16 -7M89 -62l19 2M88 -49l12 7',3);back()
 }
 back()
 if(finish){
  at(208-104*put,178-48*lift+218*put,-.09*put,1-.17*put)
  bells(0);back()
 }
 quilt(tuck)
 if(tuck){
  at(221,405-21*tuck,-.26)
  p('#318c91','-35 5Q-3 -32 35 11L8 48Z')
  p('#ffe6ad','-34 6Q-3 -30 35 12',2)
  o(ink,0,-13,11,9);o(gold,0,-14,9,7);back()
 }
 if(finish&&t>3.48)note(a,ease(3.48,.52))
 if(film&&!finish){
  b('#10213ef2',0,397,400,103)
  text([i?stamp(n):line(a,0),from(a)].filter(Boolean).join(' · '),200,420,15,gold,360)
  let rows=rowsFor(caption,18,2)
  rows.forEach((s,j)=>text(s,200,462+(j-(rows.length-1)/2)*24,22,cream,366))
 }
 at(0,0,0,.55);b(c.createPattern(grain,'repeat'),0,0,730,911);back();back()
}
// The same strikes in the room and in the film. Even the hammer fades in.
const cuts=[0,1.45,2.85,4.25,5.8,7.2],parts=[0,1,2,3,4,5]
function score(part=-1,hz=48000){
 let movie=part<0,b=new AudioBuffer({sampleRate:hz,numberOfChannels:1,length:hz*(movie?14:3)}),x=b.getChannelData(0)
 function note(at,len,f,g,vocal=0){
  let phase=0,noise=0
  for(let j=round(at*hz),m=0;m<len*hz&&j<x.length;m++,j++){
   let t=m/hz,u=t/len
   noise=.85*noise+.15*(Math.random()*2-1)
   phase+=T*f/hz*(vocal===2?1+.55*sin(u*PI*1.4):vocal?1+.09*sin(51*t):1)
   let z=vocal?sin(PI*u)**2*(sin(phase)+.44*sin(2*phase)+.24*sin(3*phase)+noise)
   :K(t/.014)*(1-u)**2*(sin(phase)+.42*sin(phase*1.008)+.33*sin(2.73*phase)*exp(-8*t)+.14*sin(4.16*phase)*exp(-19*t)+noise*exp(-60*t))
   x[j]+=g*z
  }
 }
 function ring(i,start){
  let hit=(t,f,g=.06)=>note(start+t,.63,f,g)
  if(!i)for(let j=0;j<11;j++)hit(j*.094,j%2?829:659,.043)
  if(i===1){hit(.14,659);hit(.49,829,.046)}
  if(i===2){note(start+.12,.25,182,.067,1);note(start+.44,.34,222,.075,1)}
  if(i===3)[659,829,619,829,659].forEach((f,j)=>hit(.08+.29*j,f))
  if(i===4){hit(.19,497,.042);hit(.52,747,.028)}
  if(i===5){hit(.08,659);hit(.19,829,.034);note(start+.32,1.5,187,.085,2)}
 }
 if(movie)parts.forEach((i,j)=>ring(i,cuts[j]))
 else ring(part,0)
 for(let j=0;j<x.length;j++)x[j]=.45*Math.tanh(x[j]/.16)*E(j/hz/(movie||part===0 ? .56 : .08)) // loud enough for a phone speaker
 return b
}
function filmFrame(g,t,a){
 if(t>=9)return draw(g,a,6,min(4.25,(t-9)*1.55),false,true)
 let j=5
 while(j&&t<cuts[j])j--
 draw(g,a,j,t-cuts[j],false,true,j?line(a,j):'los dos pies en el suelo.')
}
window.SNOOZE={seconds:14,draw:(g,t)=>filmFrame(g,t,v),sound:rate=>score(-1,rate)}
let held=0,paused=false,ac,voice,muted=false,trial=false,i=-1,t=0,rest=false,sleeping=false,busy=false,raf=0,prev=0
function hush(){
 if(!voice)return
 let [s,g]=voice;voice=null
 g.gain.setTargetAtTime(0,ac.currentTime,.008);s.stop(ac.currentTime+.04)
}
function mute(m){
 muted=m;sound.setAttribute('aria-pressed',String(m));G.loud(!m)
 $('#waves').setAttribute('d',m?'M16 9L22 15M22 9L16 15':'M16 9Q19 12 16 15M19 6Q25 12 19 18')
 if(m)hush()
}
const linkWarning=$('#bad').textContent
function listen(){
 if(!ac||ac.state==='closed')ac=new (window.AudioContext||window.webkitAudioContext)()
 ac.resume().catch(()=>{})
 return ac
}
function ring(){
 hush()
 if(muted||i<0||i>=6||rest||document.hidden)return
 function failed(){
  mute(true);G.close(ac);ac=null
  $('#bad').textContent=[broken&&linkWarning,'todavía no se oye. toca la bocina para probar otra vez.'].filter(Boolean).join(' ')
 }
 try{
  let a=listen(),s=a.createBufferSource(),g=a.createGain()
  s.buffer=score(i,24000);s.connect(g);g.connect(a.destination);s.start()
  voice=[s,g];s.onended=()=>{if(voice?.[0]===s)voice=null;s.disconnect();g.disconnect()}
  setTimeout(()=>{if(ac===a&&voice?.[0]===s&&!muted&&a.state!=='running')failed()},900)
 }catch{failed()}
}
sound.onclick=()=>{
 mute(!muted)
 if(!muted){
  $('#bad').textContent=broken?linkWarning:''
  if(rest||paused||i<0||i===6){try{listen()}catch{}}
  else ring()
 }
}
const done=()=>i===6&&t>=4.1
function ui(){
 let end=done(),ready=i<0,action=ready?'dale cuerda':end?'otra vez':'cinco minutos más'
 go.setAttribute('aria-disabled',String(!paused&&(rest||i===6&&!end)))
 go.textContent=paused?'seguir':i===6&&!end?'arropándose…':action
 go.hidden=!!v[10]
 $('#when').textContent=[stamp(v[2]+5*max(0,i)),from(v)].filter(Boolean).join(' · ')
 $('#say').textContent=ready?line(v,0):end?last(v):i===6?'shhh…':rest?'cinco minutos más.':i===0?'los dos pies en el suelo.':line(v,i)
 $('#reply').hidden=!end||trial||!!v[10]
 M.textContent=trial?'editar':'haz uno'
 let scene=ready?'un despertador rojo pequeño en la mesita de noche.':end?'el despertador ya se durmió. las campanillas están en tu almohada.':i===6?'se quita las campanillas y se mete en la cama.':rest?'silencio.':acts[i]
 C.setAttribute('aria-label',scene)
 if(!rest&&!paused&&!ready){
  let words=[$('#when').textContent,scene,$('#say').textContent].join(' ')
  if($('#spoken').textContent!==words)$('#spoken').textContent=words
 }
}
function drawPage(){draw(C.getContext('2d'),v,i,t,rest)}
function frame(){
 cancelAnimationFrame(raf)
 if(sleeping||busy||G.reading()||paused)return
 let n=now(),delta=min(.1,n-prev);prev=n
 let end=done()
 let quiet=calm.matches
 t+=delta
 if(rest&&(quiet||t>=.62)){
  i++;rest=false;t=0;ui();ring()
 }
 if(quiet)t=i===6?4.3:i===5?1:.5
 if(!end&&done())ui()
 drawPage()
 if(!quiet&&(rest||i===6&&t<4.3||i>=0&&i<6&&t<2.45))raf=requestAnimationFrame(frame)
}
function wake(){prev=now();frame()}
function reset(a,preview=false){
 hush();paused=false;finger=null;v=a;trial=preview;rest=false
 i=a[10]?6:-1;t=a[10]?5:0
 ui();wake()
}
function press(){
 if(sleeping||G.reading()||busy||v[10])return
 if(paused){paused=false;if(rest){rest=false;i++}t=0;ui();ring();wake();return}
 if(rest)return
 if(done())reset(v,trial)
 if(i<0){i=0;t=0;ui();ring();wake()}
 else if(i<6){
  hush();held=t;t=0
  if(i<5&&!muted&&ac?.state!=='running')try{listen()}catch{}
  if(i===5||calm.matches){i++;if(i===6&&calm.matches)t=4.3;ui();ring()}
  else{rest=true;ui()}
  wake()
 }
}
go.onclick=press
// Silence on contact, even if the thumb then slips off the case.
let finger=null
C.onpointerdown=e=>{
 if(!e.isPrimary||e.button)return
 finger=null
 if(i<0||i===6||rest||paused)return
 let a=C.getBoundingClientRect()
 if(abs((e.clientX-a.left)/a.width-.52)>.31||(e.clientY-a.top)/a.height<.15||(e.clientY-a.top)/a.height>.74)return
 finger=e.pointerId
 hush()
 try{C.setPointerCapture(finger)}catch{finger=null}
}
C.onpointerup=e=>{
 if(e.pointerId!==finger)return
 press()
}
C.onpointercancel=e=>{if(e.pointerId===finger)finger=null}
C.onclick=e=>{
 if(finger!==null&&e.detail){finger=null;return}
 if(done())$('#words').click();else press()
}
addEventListener('keydown',e=>{
 if(e.target===document.body&&!G.reading()&&[' ','Enter'].includes(e.key)){
  e.preventDefault();if(!e.repeat)press()
 }
})
$('#words').onclick=()=>{
 hush();cancelAnimationFrame(raf)
 let a=[$('#when').textContent,$('#say').textContent]
 if(done()){
  a=[v[0],from(v)]
  if(!v[10])a.push('los dos pies en el suelo.',...[1,2,3,4,5].map(j=>line(v,j)))
  a.push(last(v))
 }
 G.bigger(a.filter(Boolean).join('\n\n'))
 $('#bigger').onclose=wake
}
G.nap(()=>{
 sleeping=true;paused=i>=0&&i<6;finger=null;cancelAnimationFrame(raf);hush();G.close(ac);ac=null
},()=>{sleeping=false;ui();wake()})
window.onhashchange=()=>location.reload()
calm.addEventListener?.('change',wake)
document.fonts?.load('500 20px Jost').then(wake,()=>{})
// The maker keeps its own morning, even underneath somebody else's.
let fields=[$('#to'),$('#from')],next=5,file,movie,job
for(let n=300;n<=720;n+=5)$('#time').add(new Option(stamp(n),n))
$('#time').value=415
reasons.forEach(s=>$('#why').add(new Option(s)))
for(let j=0;j<5;j++){
 let row=document.createElement('div'),a=document.createElement('input'),b=document.createElement('button')
 row.className='row';a.dir='auto';a.value=lines[j]
 a.setAttribute('aria-label','frase '+(j+1))
 b.textContent='↻';b.setAttribute('aria-label','dame una idea para la línea '+(j+1))
 b.onclick=()=>{
  do{a.value=lines[next++%lines.length]}while(fields.some(x=>x!==a&&x.value===a.value))
  fresh()
 }
 row.append(a,b);$('#lines').append(row);fields.push(a)
}
fields.push($('#last'));$('#last').value=sample[9]
function fresh(){info.textContent='';box.hidden=true;box.value='';file=null;F.textContent='en video'}
D.oninput=fresh
D.onchange=e=>{if(e.target.tagName==='SELECT')fresh()}
function draft(){
 let a=fields.map(x=>x.value.trim())
 for(let j=0;j<a.length;j++){
  let n=j<2?16:j===7?48:36
  if(!good(a[j],n)||j===7&&!a[j]){
   let x=fields[j];info.textContent=a[j]?'revisa esta frase · hasta '+n+' letras':'primero unas palabras'
   x.setCustomValidity(info.textContent);x.focus();x.reportValidity();x.setCustomValidity('');return
  }
 }
 a.splice(2,0,+$('#time').value,$('#why').selectedIndex);a.push(0)
 return a
}
function open(d){hush();cancelAnimationFrame(raf);fresh();d.append(foot);d.showModal();d.scrollTop=0}
for(let d of [D,A]){
 G.fit(d)
 d.onclose=()=>{if(d===D)job?.abort();document.body.append(foot);fresh();wake()}
}
M.onclick=()=>open(D)
$('#close').onclick=()=>D.close()
$('#try').onclick=()=>{
 let a=draft();if(!a)return
 D.close();broken=false;$('#bad').textContent='';reset(a,true);press();go.focus()
}
function send(a){
 if(!check(a)){info.textContent='un poco más corto para que quepa en el enlace, por favor.';return}
 G.send(location.origin+'/es/snooze/you/#'+G.write(a),{info,box})
}
$('#send').onclick=()=>{let a=draft();if(a)send(a)}
$('#reply').onclick=()=>open(A)
$('#back').onclick=()=>A.close()
replies.forEach((s,j)=>{
 let b=document.createElement('button');b.textContent=s
 b.onclick=()=>send([v[1],v[0],v[2],v[3],'','','','','',s,j+1])
 A.append(b)
})
const size={width:1080,height:1350,fps:30,bitrate:5e6}
import('/weightless/movie.js').then(async m=>{
 movie=(await m.canFilm({...size,sound:true})).ok?m:false
}).catch(()=>{movie=false})
F.onclick=async()=>{
 if(busy)return
 if(file){
  let files=[file]
  try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
  catch(e){if(e.name==='AbortError')return}
  let a=document.createElement('a')
  a.href=URL.createObjectURL(file);a.download=file.name;a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  info.textContent='si no empezó la descarga, prueba con otro navegador.';return
 }
 let a=draft();if(!a)return
 if(!movie)return info.textContent=movie===false?'aquí no hay video. prueba con el enlace.':'un segundo y prueba otra vez'
 fresh();busy=true;F.textContent='0%';job=new AbortController()
 let buttons=D.querySelectorAll('input,select,button:not(#close)')
 buttons.forEach(x=>x.disabled=true)
 try{
  let out=await movie.film({...size,seconds:14,sound:score(),signal:job.signal,
   draw:(g,t)=>filmFrame(g,t,a),onProgress:p=>F.textContent=round(p*100)+'%'})
  if(job.signal.aborted||!D.open)return
  file=new File([out.blob],'five-more-minutes.mp4',{type:'video/mp4'});F.textContent='enviar el video'
 }catch{
  F.textContent='en video'
  if(!job.signal.aborted)info.textContent='esta vez no salió el video. vuelve a intentarlo o envía el enlace.'
 }finally{
  job=null;busy=false;buttons.forEach(x=>x.disabled=false)
  if(D.open)F.focus();else wake()
 }
}
reset(v)
})()
