/* For the friend who finally rang the dentist. A hen who taught second grade for thirty years has a roll of gold stars and a red pen. Pick what it’s for, peel one, press it down with a thumb. Every star somebody gets lands on one chart on their phone, which only ever grows: no empty squares, no weeks, no streaks. It’s never about food, weight or looks, and a small one is the same size as a big one. The stars are in the links and on that phone and nowhere else: pointcast.xyz/goldstar/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 C=$('#desk'),D=$('#maker'),I=$('#status'),B=$('#link'),F=$('#film'),Q=$('#why'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),
 {min,max,PI,sin,cos,abs,floor,round}=Math,T=PI*2,
 K=t=>max(0,min(1,t)),E=t=>(t=K(t),t*t*(3-2*t)),now=()=>performance.now()/1000,
 set=(s,t)=>$(s).textContent=t,show=(s,on)=>$(s).hidden=!on,
 fmt=(s,v)=>s.replace(/\{(\w+)\}/g,(_,k)=>v[k]),iso=s=>'\u2068'+s+'\u2069',
 reasons=[
 'por llamar al dentista.','por contestar el correo.','por irte a dormir.','por levantarte de la cama.',
 'por salir de casa.','por decir «no, gracias».','por pedir ayuda.','por sacar la basura bajo la lluvia.',
 'por no mandarlo.','por mandarlo.','por llegar al final del martes.','por pedir la cita.',
 'por ir a la cita.','por dar el primer paso.','por volver a empezar.','por saber cuándo parar por hoy.',
 'por devolver el libro a la biblioteca.','por hacer esa llamada.','por dejar un mensaje.',
 'por guardar la ropa.','por decir la verdad.','por tomarte un descanso.','por aceptar ayuda.',
 'por estar ahí.','por volver a casa.','por decir lo que hacía falta.','por darle tiempo.','por intentarlo.'
 ],
 notes=[
 'qué gusto que estés aquí.',
 'le dio la luz a esta estrella y pensé en ti.',
 'te guardé la que más brilla.',
 'estoy de tu lado.',
 'te puse una estrella para que puedas volver a esta página.',
 'esto también me importa.',
 'te escribí con mi pluma favorita.',
 'me alegra que esta página esté en tu cuaderno.',
 'se me quedó un poquito de oro en el pico.',
 'la rayita de abajo es un abrazo que te mando.',
 'me gustaría que guardaras esta página.',
 'volví hasta la sala de maestros por la pluma buena.'
 ],
 sample=['0000000000000000','jo','sam',0,0,1],
 clean=s=>s.trim().replace(/\s+/gu,' '),
 good=(s,n)=>typeof s==='string'&&s.length<=384&&s===clean(s)&&G.letters(s).length<=n&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&!/[\x00-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s),
 index=(i,a)=>Number.isInteger(i)&&i>=0&&i<a.length,
 why=v=>typeof v[3]==='string'?v[3]:reasons[v[3]],
 credit=v=>v[2]?fmt('de {name}',{name:iso(v[2])}):fmt('de {name} para {name}',{name:iso(v[1])}),
 plain=v=>[fmt('para {name}',{name:iso(v[1])}),iso(why(v)),notes[v[4]],credit(v)].join('\n'),
 route=location.origin+'/es/goldstar/you/#'
function valid(v){
 if(!Array.isArray(v)||v.length!==6)return false
 let [id,to,from,r,n,b]=v
 return typeof id==='string'&&/^[a-f0-9]{16}$/.test(id)&&id!==sample[0]&&good(to,18)&&
 (from===''||good(from,18))&&(index(r,reasons)||good(r,40))&&index(n,notes)&&(b===0||b===1)&&G.write(['s',v]).length<=3900
}
function parse(x){
 if(!Array.isArray(x)||x.length!==2)throw 0
 if(x[0]==='s'&&valid(x[1]))return x
 let a=x[1]
 if(x[0]==='c'&&Array.isArray(a)&&a.length&&a.length<=100&&a.every(valid)&&new Set(a.map(v=>v[0])).size===a.length)return x
 throw 0
}
let previous=-1
function issue(to,from,r){
 try{previous=Number(sessionStorage.getItem('star.note')??previous)}catch{}
 let a=crypto.getRandomValues(new Uint32Array(3)),i=a[2]%notes.length
 if(i===previous)i=(i+1)%notes.length
 previous=i;try{sessionStorage.setItem('star.note',String(i))}catch{}
 return [Array.from(a.slice(0,2),x=>x.toString(16).padStart(8,'0')).join(''),to,from,r,i,1]
}
// One record per star. Opening a chart never imports it.
const prefix='star.1.',memory=new Map()
let durable=true,stamp=0
const temporary=new Set()
function shelf(){
 try{
  for(let k of memory.keys())if(!temporary.has(k)&&localStorage.getItem(k)===null)memory.delete(k)
  for(let i=0;i<localStorage.length;i++){
   let k=localStorage.key(i)
   if(!k?.startsWith(prefix)||memory.has(k))continue
   try{
    let raw=localStorage.getItem(k)
    if(!raw||raw.length>4096)continue
    let [t,v]=JSON.parse(raw)
    if(Number.isSafeInteger(t)&&t>0&&valid(v)&&prefix+v[0]===k)memory.set(k,[t,v])
   }catch{}
  }
 }catch{durable=false}
 let a=[...memory.values()].sort((a,b)=>a[0]-b[0]||a[1][0].localeCompare(b[1][0]))
 stamp=max(stamp,a[a.length-1]?.[0]||0)
 return a.map(x=>x[1])
}
function keep(v){
 let a=shelf(),k=prefix+v[0]
 if(!memory.has(k)){
  let record=[stamp=max(Date.now(),stamp+1),v]
  memory.set(k,record);a.push(v)
  try{localStorage.setItem(k,JSON.stringify(record))}catch{temporary.add(k);durable=false}
 }
 return a
}
function pieces(a){
 let out=[],batch=[]
 for(let v of a){
  if(batch.length&&G.write(['c',[...batch,v]]).length>3900){out.push(batch);batch=[]}
  batch.push(v)
 }
 if(batch.length)out.push(batch)
 return out
}

let c
const ink='#233834',pine='#164944',sea='#34877b',red='#aa2924',tomato='#de4930',
 gold='#ed9b29',sun='#ffda73',cream='#fff2cf',milk='#fffae7',wood='#854833',wine='#702b2b'
function at(x=0,y=0,r=0,z=1,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function pop(){c.restore()}
function rect(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(r&&c.roundRect){c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 else c.fillRect(x,y,w,h)
}
function dot(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,T);c.fill()}
function p(f,d,w=0){
 let a=new Path2D('M'+d)
 if(w){c.lineWidth=w;c.strokeStyle=f;c.stroke(a)}else{c.fillStyle=f;c.fill(a)}
}
function clip(x,y,w,h){c.beginPath();c.rect(x,y,w,h);c.clip()}
function grad(x,y,u,v,...fs){
 let g=c.createLinearGradient(x,y,u,v)
 fs.forEach((f,i)=>g.addColorStop(i/(fs.length-1),f));return g
}
function text(s,x,y,n,w,f=ink,serif=false){
 c.direction=G.way(s);c.fillStyle=f;c.textAlign='center';c.textBaseline='middle'
 c.font=serif?'italic '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif'
 if(s)c.fillText(s,x,y,w)
}
function block(s,x,y,n,w,count,f,serif=false,cols=22){
 let rows=G.fold(s,cols,count)
 rows.forEach((r,i)=>text(r,x,y+(i-(rows.length-1)/2)*n*1.18,n,w,f,serif))
}
const grain=el('canvas')
grain.width=grain.height=176
{
 let g=grain.getContext('2d'),a=g.createImageData(176,176),s=423
 for(let i=0;i<a.data.length;i+=4){
  s=Math.imul(s,1664525)+1013904223>>>0
  a.data.fill(s&256?255:0,i,i+3);a.data[i+3]=s>>>27
 }
 g.putImageData(a,0,0)
}
function paint(g,w,h,draw){
 c=g
 let W=g.canvas.width,H=g.canvas.height,z=min(W/w,H/h)
 at();c.lineCap=c.lineJoin='round';rect(pine,0,0,W,H)
 at((W-w*z)/2,(H-h*z)/2,0,z);clip(0,0,w,h);draw()
 at(0,0,0,.6);rect(c.createPattern(grain,'repeat'),0,0,w*2,h*2);pop()
 pop();pop()
}
// The foil is creased from the center to each of the ten corners.
const tips=Array.from({length:10},(_,i)=>{
 let a=i*PI/5,r=i%2?46:100
 return [sin(a)*r,-cos(a)*r]
}),die=new Path2D('M'+tips.join('L')+'Z')
function fillStar(f){c.fillStyle=f;c.fill(die)}
function shine(x,y,r){
 at(x,y,0,r);p('#fffde9','0 -1Q.08 -.08 .86 0Q.08 .08 0 1Q-.08 .08 -.86 0Q-.08 -.08 0 -1');pop()
}
function star(x,y,r,light=0,bubble=0,turn=-.09){
 at(x,y,turn,r/100)
 at(0,4);fillStar('#5f331481');pop()
 c.lineWidth=5;c.strokeStyle='#a66413';c.stroke(die)
 let u=light*68
 fillStar(grad(-103+u,-60,112+u,39,'#ad5804','#ffae0b','#ffed76','#fffcc7','#f6b10b','#d57807','#ffdf46','#fff8a6','#cb7508'))
 at();c.clip(die)
 for(let i=0;i<10;i++){
  let a=tips[i],b=tips[(i+1)%10]
  let h=sin(3.6*i+light*3.5)
  c.globalAlpha=.14+abs(h)*.28
  p(h>0?'#fffdd8':'#ad4700','0 0L'+a+'L'+b+'Z')
 }
 c.globalAlpha=1
 for(let i=-100;i<100;i+=2)rect(i%4?'#fffcd61a':'#94480912',-100,i,200,.85)
 at(u,0,.38);rect(grad(-21,0,21,0,'#fffccc00','#fffee1b0','#fffccc00'),-21,-150,42,300);pop()
 pop();c.lineWidth=1.8;c.strokeStyle='#fff9ae';c.stroke(die)
 if(bubble>0){
  at(17,7,-.55,bubble)
  dot('#b9651680',0,2,15,10)
  dot(grad(-9,-8,8,7,'#fffcac','#ffe156','#dc8304'),0,0,15,10)
  p('#fffcca','-11 -3Q-8 -8 2 -7',2.5);pop()
 }
 shine(-26+9*light,-30,7+3*light);shine(36,39,4-2*light)
 pop()
}
function pen(x,y,r,z=1){
 at(x,y,r,z)
 p(ink,'0 0L-6 -20H6Z');p('#f9c172','0 -4L-7 -26H7Z')
 rect(wine,-7,-140,14,118,5);rect(tomato,-6,-137,10,113,4);rect('#ff9374',-4,-128,2,98)
 rect(gold,-7,-97,14,4);rect(sun,-8,-134,16,4);p(sun,'6 -129Q12 -128 10 -109',2.5)
 pop()
}
function board(){
 rect(grad(0,0,0,265,'#133f3f','#2f6557','#397b64'),0,0,480,384)
 for(let j=0;j<14;j++)rect('#f1f9ce0b',j*37,0,2,253)
 rect('#103335',0,191,480,23);rect('#bc7747',0,194,480,7)
 rect(cream,31,185,38,6,2);rect('#ef996d',75,185,22,6,2)
 rect(wood,345,0,135,209);rect('#e9b576',352,0,128,202)
 rect(grad(0,0,0,200,'#5caec2','#b2ded5','#f8ebae'),360,0,120,195)
 dot('#fff0a1',441,35,22)
 for(let i=0;i<7;i++)dot('#ffffe0ab',374+i*18,66+sin(i)*7,23,6)
 p('#785844','450 196Q463 119 410 93M455 144L480 102',8)
 for(let i=0;i<16;i++)dot(['#517f4b','#86a84f','#bbc35c'][i%3],421+54*cos(i*4),128+31*sin(i*11),22,26)
 rect('#ffe2a0',411,0,8,197);rect('#ffe2a0',358,87,130,7)
 rect(wood,338,195,142,15);rect('#e9aa62',339,195,141,6)
 p('#faffdb75','58 34L63 50L81 49L67 59L73 76L58 66L44 76L49 59L35 49L53 49Z',2.6)
 p('#ffdc87ad','96 70q27 -36 41 -6q9 22 -13 18q-19 -7 13 -28l22 -14',2.3)
 p('#f9eed9aa','25 134q35 -30 69 -5t56 -14',2)
 for(let i=0;i<8;i++)dot('#fff9cba3',30+17*i,105+16*sin(i*3.1),1.7)
}
function table(y=228){
 rect(grad(0,y,0,384,'#995335','#d59153','#eaba72'),0,y,480,384-y)
 for(let i=0;i<80;i++)rect(i%2?'#743b2933':'#ffe7ac50',i*223%518-30,y+4+i*83%(384-y),10+i*33%82,1.1)
 for(let j=0;j<3;j++)rect('#713e3055',0,y+41+64*j,480,2)
}
function hen(t,away=false,writing=true){
 // The spectacles stay on, even when she looks out of the window.
 at(220,229,0,1.08)
 p(wine,'-53 -18Q-118 0 -122 -66Q-98 -63 -89 -50Q-112 -88 -93 -89Q-59 -78 -56 -44')
 p('#dda24b','-56 -16Q-114 -2 -118 -60Q-97 -54 -81 -40Q-106 -80 -91 -85Q-62 -68 -56 -32')
 dot(wine,0,-31,88,71);dot(cream,0,-32,84,68)
 p('#943c32','-82 -57Q-111 -3 -66 20L77 20Q105 -37 73 -61L5 -19Z')
 p('#be4935','-79 -51Q-90 -23 -74 13H76Q97 -25 71 -55L6 -15Z')
 p('#ff9d66','-49 -38L5 5L53 -32',5);dot(sun,5,-2,4)
 at(4,-102,away?.05:-.065+.025*sin(t*3),away?.96:1,1)
 for(let j of [-1,0,1]){
  dot(wine,j*21,-56+(j===0?-10:1),17,26,j*.38)
  dot(tomato,j*21,-57+(j===0?-10:1),14,23,j*.38)
  dot('#ff8260',j*21-4,-69+(j===0?-10:1),4,6)
 }
 dot('#723a28',0,2,71,65)
 dot(grad(-61,-40,40,76,'#fffde5','#fff2ca','#f4ce8b'),0,1,68,63)
 p(cream,'-59 18L-78 42L-59 39L-68 54L-38 43Q4 95 58 44L74 47L66 23Z')
 if(away){
  dot(gold,64,0,19,9);dot(ink,48,-15,5,7);dot(milk,49,-17,1.7)
  dot('#ac3431',59,14,7,13);dot('#f5ae70',34,7,13,7)
  p(ink,'8 -5L42 -10',3);dot(ink,54,-7,14,18);dot(cream,54,-7,11,15);dot(ink,59,-12,4,6)
  for(let x of [-40,-20,0])p('#d7a564',x+' 9q6 14 13 0',2.5)
 }else{
  dot(red,2,28,10,17,.17);dot(tomato,-2,26,7,13,.28)
  for(let i of [-1,1]){
   dot('#efaa76',i*46,17,12,6,-i*.1)
   let x=i*28
   p(wood,(x-8)+' -27q6 -6 16 -2',3)
   dot(ink,x,-9,6.5,9);dot('white',x-1,-12,2)
   dot(ink,x,1,23,18);dot('#fffae8',x,1,20,15)
   dot('#fff2ce',x,0,19,14);dot(ink,x, -5,6,7);dot(milk,x-1,-8,2)
   p('#fff', (x-15)+' 0q1 -7 8 -9',2.2)
   p(ink,(i*51)+' 0l'+(i*14)+' -5',3)
  }
  p(ink,'-6 -1Q0 -6 6 -1',3)
  p('#a35226','-16 10Q0 -5 16 10L1 24Z')
  p('#ffbd37','-15 9Q-2 -4 15 9Q1 16 -15 9')
  p('#f48f21','-11 13Q1 17 12 12L1 21Z')
 }
 pop()
 if(!away&&writing)pen(77,9,.46,.95)
 for(let i of [-1,1]){
  at(75*i,-12,i*.09,i,1)
  dot('#854333',0,0,27,18,-.23);dot('#ffde9e',0,-2,25,16,-.23)
  for(let j=0;j<3;j++)dot(cream,-16+j*11,2-j*2,9,13,-.48)
  pop()
 }
 pop()
}
function bell(x,y,z=1,angle=0){
 at(x,y,angle,z);dot('#5e2e2170',0,1,29,6);dot(wood,0,-5,27,6)
 rect(ink,-4,-65,8,36,4);dot(wood,0,-61,8,9)
 p(grad(-25,0,24,0,'#a35517','#ffc04b','#fff39c','#df8713','#87421e'),'-29 -8Q-17 -13 -16 -28Q-14 -41 0 -41Q14 -41 16 -28Q17 -12 29 -8Z')
 dot(gold,0,-8,29,4);dot(wood,0,-7,24,2.3);dot('#ffce60',0,-6,5);pop()
}
function roll(x,y,z=1,peel=0,light=0){
 at(x,y,0,z)
 dot('#56271666',-129,38,102,25)
 rect('#7d443666',-112,-38,382,110,4)
 rect(grad(0,-44,0,64,'#c59c61','#f9e9bb','#fff4cf'),-117,-44,388,109,4)
 for(let x of [39,155])for(let i=-38;i<65;i+=9)rect('#aa784486',x,i,1.6,4)
 star(211,10,44,.5,0,.12)
 at(-115,0)
 p(grad(0,-73,0,64,'#fff4c9','#ebc383','#c48648','#914923'),'-35 -73H74C127 -73 127 65 74 65H-35Z')
 p('#fff2c276','-26 -67H76Q107 -64 109 -24',4)
 dot('#9f5833',-35,-4,49,70);dot('#ffefc4',-36,-5,47,68)
 for(let i=0;i<10;i++)dot(i%2?'#e7bd7e':'#ffedc0',-36,-5,44-i*2.6,65-i*3.7)
 dot('#7e4627',-36,-5,19,30);dot('#be844d',-31,-5,13,25)
 at(53,-8,0,.98,.95);star(0,0,44,-.42,0,.19);pop()
 pop()

 let r=47
 at(96,10,-.09)
 at(0,0,0,r/100);fillStar('#dbbe8199');pop()
 if(peel<1){
  let f=-r+2*r*peel
  at();clip(-r,f,2*r,r-f);star(0,0,r,light,0,0);pop()
  if(peel>0){
   at(0,f+2,0,1,-.68);clip(-r,-2*r,2*r,2*r)
   at(0,-f,0,r/100)
   fillStar(grad(0,f*100/r,0,-107,'#bd8935','#ffeba8','#fef9d8','#d7ac58'))
   pop();pop()
  }
 }
 pop();pop()
}
function room(t,self=false){
 board();hen(t,self);table();bell(435,277,.9)
 roll(186,304,.97,0,.2)
}
function boardTop(){
 table(0)
 for(let j=0;j<3;j++){
  at(55+j*13,138-j*12,-.28+j*.05)
  rect('#66342844',-33,-100,130,169,4)
  rect([pine,'#a83f27','#eab84d'][j],-36,-105,130,167,4)
  rect('#fff1b343',-29,-105,2,167);pop()
 }
 bell(403,112,1.17)
}
function peelFrame(t,progress,lift,alone=false){
 if(alone){
  at(0,0,0,1,.63);board();pop()
  at(135,-8,0,.6);hen(1,true);pop();table(129)
 }else boardTop()
 let rise=E((progress-.72)/.28)
 roll(131,202,1.18,min(1,progress/.95),sin(t*3))
 pen(110,365,1.39,1.2)
 if(rise>0){
  dot('#71402544',244,219,63*rise,15*rise)
  at(244,260-56*rise-53*lift,0,1,.13+.87*rise)
  star(0,0,55+27*lift,-.85+lift*1.2,0,-.09+.2*lift);pop()
 }
}
function cover(v){
 rect(grad(0,0,405,364,'#24685b','#174f49','#123c3e'),0,0,480,384)
 rect('#0c3536',0,0,33,384);rect('#37806b',27,0,2,384)
 for(let j=0;j<25;j++)rect('#ddc487',13,j*16,1.3,8)
 for(let i=0;i<56;i++){
  let x=52+i%8*58,y=24+floor(i/8)*60
  at(x,y,0,.052);fillStar('#92c8a435');pop()
 }
 at(251,178,-.035)
 rect('#142d2b88',-156,-69,320,151,5);rect(cream,-160,-75,320,150,4)
 rect(red,-150,-65,300,130,2);rect(cream,-148,-63,296,126,2)
 text('cuaderno',0,-35,21,245,red,true)
 text(v[1],0,10,39,265);rect('#698ea3',-132,36,264,1.6)
 pop()
 pen(298,345,1.08,1.27)
}
function page(){
 rect('#faf2d8',0,0,480,384)
 for(let i=0;i<14;i++)rect('#91b8c38c',0,19+i*28,480,1.1)
 rect('#d5524f96',42,0,1.3,384);rect('#d5524f66',46,0,1,384)
 rect(grad(0,0,32,0,'#92734888','#e6cf9600'),0,0,35,384)
 for(let i=0;i<3;i++)dot('#845d36',17,61+129*i,5)
}
function written(v,light,bubble,progress=1,scale=1){
 page()
 text(v[1],260,39,28,370)
 block(why(v),255,100,25,370,3,ink,false,21)
 if(scale>0)star(130,232,81*scale,light,bubble)
 let rows=G.fold(notes[v[4]],18,5),h=26
 at(330,230,-.048)
 let nib
 for(let [i,s] of rows.entries()){
  let u=K(progress*(rows.length+.55)-i),y=h*(i-(rows.length-1)/2)
  c.font='italic 22px Georgia,serif'
  let w=min(234,c.measureText(s).width+9)
  at();clip(-w/2,y-15,w*u,30);text(s,0,y,22,225,red,true);pop()
  if(u>0&&u<1)nib=[w*(u-.5),y+7+2*sin(77*u)]
 }
 let u=K((progress*(rows.length+.55)-rows.length)/.55),y=rows.length*13+9
 if(u>0){
  at();clip(-61,y-6,u*122,14);p(red,'-60 '+y+'q56 -5 119 2',2.3);pop()
  nib=[-61+122*u,y+2]
 }
 pop()
 text(credit(v),256,345,20,377,pine)
 if(nib&&progress<1)pen(330+nib[0]+.048*nib[1],230+nib[1]-.048*nib[0],.55,1.08)
}
function opening(v,u){
 written(v,.8-u,v[5])
 let edge=480*(1-u),w=100*sin(PI*u)
 at();clip(0,0,edge,384);cover(v);pop()
 if(w>0){
  rect(grad(edge,0,edge+w,0,'#9e774855','#82562b00'),edge,0,w,384)
  rect(grad(edge-w,0,edge,0,'#b18c56','#fff6d8','#e0cba1'),edge-w,0,w,384)
  for(let i=0;i<14;i++)rect('#698f9d55',edge-w,19+i*28,w,1)
 }
}
function thumb(x,y,r,z){
 at(x,y,r,z)
 p('#80403044','-30 500L-29 13Q-26 -37 4 -33Q41 -33 42 12L51 132Q161 220 175 340L179 510Z')
 p('#a8583b','-35 500L-34 7Q-35 -41 0 -41Q34 -41 34 3L42 134Q148 203 169 344L172 510Z')
 p(grad(-31,39,65,28,'#c8754c','#e99c64','#ffbc82','#cb764e'),'-33 500L-31 6Q-32 -38 0 -38Q31 -38 31 3L40 136Q146 204 166 344L169 510Z')
 p('#b36a48','39 136Q42 169 66 197',2)
 rect('#b96d50',-22,-24,44,46,17);rect('#f3ae8a',-21,-25,42,45,16)
 p('#ffe1b7','-16 -12Q-12 -29 14 -17',3)
 p('#b36a48','-16 50Q4 54 22 48M-12 56Q6 58 17 54',2);pop()
}
function chartArt(n,t){
 board();hen(1);table()
 if(n>=9){
  at(300,306)
  p('#b76539','-10 8Q12 -5 35 4Q51 0 53 -34Q72 -49 79 -35L83 6Q96 14 110 15Q37 25 -23 15Z')
  for(let x of [58,75]){p(wood,x+' -33l5 -22',3);dot(ink,x+5,-55,5);dot(milk,x+6,-56,1.6)}
  dot(wood,18,-12,34);dot('#e8a044',18,-13,30);p('#a45531','19 -14q7 -13 14 2q2 20 -20 15q-20 -8 -10 -26q15 -23 36 -3',4)
  let u=leafGiven?E(t):0
  at(30*(1-u),-22*(1-u))
  p(pine,'81 -25q10 -35 35 -29q-7 32 -35 29')
  p('#a8c64e','81 -25l21 -17',2);pop();pop()
 }else if(n>=6)bell(373,333,1.42,-.21+.46*sin(6*PI*t)*(1-t))
 else if(n>=3){
  at(255,325,-.3);rect('#48221544',-110,-6,223,21,6);rect(gold,-106,-12,218,19,4);rect(sun,-106,-9,202,6);rect(red,93,-12,21,19,3)
  p(cream,'-106 -12L-140 -3L-106 7');p(ink,'-126 -7L-140 -3L-126 1');pop()
 }
 roll(75,296,.59)
}
function poster(){
 at(0,0,0,732/480,1);board();pop()
 at(235,0,0,1.23);hen(.1,false,false);pop()
 at(0,0,0,732/480,1);table(282);pop()
 at(206,191,-.06)
 rect('#522b2280',-154,-149,320,313,8);rect(cream,-160,-155,320,312,6)
 for(let y=-138;y<152;y+=27)rect('#93bcb788',-160,y,320,1)
 rect('#d2534a91',-136,-155,1.5,312)
 star(0,-39,98,.2,1)
 text('una estrella de oro',1,86,57,271,red,true)
 p(red,'-96 127Q-8 116 105 126',3)
 pop()
 pen(423,337,1.22,1.46)
}
const seconds=13
function movie(g,t,v){
 if(g.canvas.width>g.canvas.height)return paint(g,732,384,poster)
 paint(g,480,600,()=>{
  table(0);rect('#be7445',0,384,480,216)
  if(t<4.1){
   let u=E((t-1)/1.85),lift=E((t-2.85)/.8)
   at(0,95);peelFrame(t,u,lift);pop()
   thumb(253+36*sin(PI*u),668-385*E(t/1.14)+103*u-121*lift,-.28,.94)
  }else{
   at(0,97)
   let press=E((t-4.1)/1.28),down=E((t-4.75)/.58),smooth=v[5]?0:E((t-6.23)/.71)
   written(v,.78*sin(t*2),down*(1-smooth),E((t-7.2)/3.35),0)
   star(245-115*press,151+81*press,82-4*sin(PI*press),.84*sin(t*1.8),down*(1-smooth),.19-.28*press)
   let lift=E((t-5.32)/.55)-(v[5]?0:E((t-5.95)/.32))+E((t-6.92)/.6)
   pop()
   if(t<7.55)thumb(253-115*press+64*smooth+72*lift,265+81*press+376*lift,-.25,.97)
  }
  if(t<4.1)text(v[1],240,50,32,423,cream,true)
  else{
   text('una estrella de oro',240,50,36,423,cream,true)
   if(t>7.5)shine(240,537,13*E((t-7.5)/.6))
  }
 })
}

// Dry paper, tack lifting a little at a time, one brass bell.
function audio(rate,len,events,ctx){
 let buf=ctx?ctx.createBuffer(1,Math.ceil(len*rate),rate):new AudioBuffer({sampleRate:rate,length:Math.ceil(len*rate),numberOfChannels:1})
 let y=buf.getChannelData(0),seed=37,noise=()=>((seed=seed*16807%2147483647)/1073741824-1)
 for(let [start,d,k] of events){
  let lo=0,hi=0
  for(let j=0,i=round(start*rate);j<d*rate&&i+j<y.length;j++){
   let t=j/rate,u=t/d,a=noise(),f=T*t
   lo+=(a-lo)*.08;hi+=(a-hi)*.51
   let env=sin(PI*u)**.6
   y[i+j]+=k===3?.18*min(1,t*520)*Math.exp(-t*3.8)*(sin(1182*f)+.46*sin(1791*f)+.19*sin(3154*f)):
    k===2?.26*min(1,t*180)*Math.exp(-t*18)*(sin(f*(142-85*t))+lo):
    k===1?env*(.22*lo+.082*hi)*(.4+.6*sin(4*f)**2):
    k===4?env*(hi-lo)*.072*(.5+.5*sin(5*f)**2):
    env*(hi-lo)*(.03+.16*max(0,sin((22+8*u)*f)+.2*noise())**4)
  }
 }
 return buf
}
const louder=(b,k)=>{if(!b)return b;for(let c=0;c<b.numberOfChannels;c++){let x=b.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=Math.max(-.95,Math.min(.95,x[i]*k))}return b}
function track(v){
 let events=[[.2,.67,1],[1,1.93,0],[3.18,.65,1],[4.07,.67,1],[5.19,.38,2],[10.67,1.95,3]]
 if(!v[5])events.push([6.18,.76,4])
 for(let i=0;i<9;i++)events.push([7.28+i*.35,.27,4])
 return audio(48000,seconds,events)
}
let ac,muted=false,away=false,job,file,here,mode='welcome',v=sample,self=false,origin='sample',
 chart=null,returnTo=null,drag=null,anim=null,raf=0,light=0,peel=0,smooth=0,waiting=false
let requestedSound=false
function hush(){G.close(ac);ac=null;G.loud(false)}
function failSound(){
 hush();muted=true;set('#sound','reintentar');$('#sound').setAttribute('aria-pressed','false')
}
function play(k,d=.55,delay=0){
 if(muted||away||job)return
 try{
  if(ac?.state==='interrupted'){G.close(ac);ac=null}
  if(!ac||ac.state==='closed'){
   if(requestedSound)G.loud(true)
   ac=new(window.AudioContext||window.webkitAudioContext)()
  }
  let a=ac,s=a.createBufferSource()
  a.resume().catch(()=>{if(a===ac)failSound()})
  s.buffer=audio(a.sampleRate,d,[[0,d,k]],a);s.connect(a.destination);s.start(a.currentTime+delay)
  setTimeout(()=>{if(ac===a&&a.state!=='running')failSound()},900)
 }catch{failSound()}
}
$('#sound').onclick=()=>{
 muted=!muted;requestedSound=!muted
 if(file){file=null;F.textContent='en video';I.replaceChildren()}
 if(muted)hush();else{play(1);if(muted)return}
 $('#sound').setAttribute('aria-pressed',String(!muted));set('#sound',muted?'sin audio':'sonido')
}
function release(){
 let d=drag;drag=null
 if(d)try{if(C.hasPointerCapture(d.id))C.releasePointerCapture(d.id)}catch{}
}
function stop(){
 cancelAnimationFrame(raf);raf=0;anim=null;release()
}
function paintNow(){
 if(away||job)return
 let t=anim?K((now()-anim.start)/anim.len):1
 paint(C.getContext('2d'),480,384,()=>{
  if(mode==='welcome')room(1,D.open&&self)
  else if(mode==='chart')chartArt(chart.length,t)
  else if(mode==='cover')cover(v)
  else if(mode==='turn')opening(v,E(t))
  else if(mode==='peel')peelFrame(1,peel,0,origin==='self')
  else if(mode==='lift')peelFrame(t,peel+(1-peel)*E(2*t),E(2*t-1),origin==='self')
  else if(mode==='press'){
   let u=E(t)
   written(v,light,0,0,0)
   star(244-114*u,151+81*u,83-2*u,1-u,E((t-.75)*4),.11-.2*u)
  }else if(mode==='ink')written(v,light,1,E(t))
  else written(v,light,v[5]*(1-smooth))
 })
}
function tick(){
 if(!anim||away||job)return
 if(calm.matches||now()-anim.start>=anim.len){
  let done=anim.done;anim=null;raf=0;done();return
 }
 paintNow();raf=requestAnimationFrame(tick)
}
function run(len,done){
 anim={start:now(),len,done};tick()
}
function clear(){
 I.replaceChildren();B.hidden=true;B.value='';file=null;F.textContent='en video'
}
function top(){
 $('h1').focus({preventScroll:true});window.scrollTo(0,0)
}
function update(k,title){
 stop();mode=k;clear();set('h1',title)
 if(k==='result')$('h1').setAttribute('aria-describedby',$('#words').id)
 else $('h1').removeAttribute('aria-describedby')
 set('#saved','');set('#cue','');set('#bad','')
 for(let id of 'welcome result chart next edit back again'.split(' '))show('#'+id,k===id)
 show('#stars',!['peel','lift','press','ink','turn'].includes(k)&&k!=='chart'&&origin!=='entry')
 C.classList.toggle('active',['cover','peel','lift','result'].includes(k))
 C.classList.toggle('peeling',k==='peel')
}
function label(s){C.setAttribute('aria-label',s)}
function next(s,fn){
 set('#next',s);show('#next',true);$('#next').onclick=fn
}
function home(){
 chart=returnTo=null;origin='sample';self=false;v=sample
 update('welcome','una estrella de oro')
 label('una gallina con lentes cuida un rollo de estrellas de oro y una pluma roja.')
 paintNow();top()
}
function saved(){
 set('#saved',durable?'ya está en tu álbum en este navegador.':'este navegador solo guarda las estrellas mientras esté abierta esta pestaña. guarda un enlace a tu álbum.')
}
function openBook(){
 if(mode!=='cover')return
 play(1,.73);play(3,1.7,calm.matches?0:.69)
 update('turn','una estrella de oro');run(.8,finish)
}
function receive(row,where){
 v=row;origin=where;light=smooth=0
 update('cover','una estrella de oro')
 if(where==='sent'&&shelf().some(item=>item[0]===row[0])){origin='kept';saved()}
 if(where==='sample')set('#saved','es un ejemplo. no se guarda en tu álbum.')
 label(fmt('un cuaderno con el nombre de {name} en la portada.',{name:iso(row[1])}))
 next('abrirlo',openBook)
 show('#back',where==='sample')
 paintNow();top()
}
function finish(){
 update('result','una estrella de oro')
 let made=origin==='made',privateStar=origin==='self'
 label(v[5]?'una estrella de oro con una burbujita junto a una nota en tinta roja.':'una estrella de oro junto a una nota en tinta roja.')
 set('#words',plain(v));$('#words').className='sr'
 show('#post',made);show('#smooth',(made||privateStar)&&v[5]);show('#keep',privateStar||origin==='sent')
 show('#edit',made||privateStar);show('#back',origin==='sample'||origin==='entry')
 show('#again',!privateStar&&origin!=='entry')
 if((made||privateStar)&&v[5])set('#cue','pasa el dedo por la burbuja o déjala así.')
 else set('#cue','pasa el dedo por la estrella.')
 if(origin==='kept')saved()
 if(origin==='sample')set('#saved','es un ejemplo. no se guarda en tu álbum.')
 paintNow();top()
}
function flatten(){
 if(!v[5]||!['made','self'].includes(origin)||job)return
 v=v.slice();v[5]=0;smooth=0;play(4,.42);finish()
}
$('#smooth').onclick=flatten
let manualUntil=0
$('#light').onclick=()=>{manualUntil=now()+3;light=light>=.65?-1:min(1,light+.65);paintNow()}
$('#large').onclick=()=>{
 G.bigger(plain(v))
 $('#bigger').setAttribute('aria-label','en letra grande')
 set('#bigger button','salir')
}
$('#keep').onclick=()=>{
 keep(v);origin='kept';play(3,1.7);finish()
}
if(/^es\b/i.test(document.documentElement.lang)){
 new MutationObserver(()=>{
  for(let e of [I,...I.querySelectorAll('button')])for(let t of e.childNodes){
   if(t.nodeType!==3)continue
   let s=t.data.replace(/^show the link$/,'ver enlace').replace(/^copy the link$/,'copiar enlace')
    .replace(/^link copied $/,'enlace copiado ').replace(/^use copy or press and hold$/,'toca «copiar» o mantén presionado el enlace')
   if(s!==t.data)t.data=s
  }
  if(!B.hidden)B.setAttribute('aria-label','el enlace. toca «copiar» o mantén presionado el enlace')
 }).observe(I,{childList:true,subtree:true})
}
$('#send').onclick=()=>{if(origin==='made'&&!job)G.send(route+G.write(['s',v]),{info:I,box:B})}
$('#try').onclick=()=>receive(sample,'sample')
function lift(){
 if(anim||mode!=='peel')return
 release();play(0,.69);mode='lift';show('#next',false)
 run(.81,()=>{
  peel=1;set('#cue','ahí, en la hoja.')
  label('una punta de la estrella se curva al despegarse del papel.')
  next('pegarla',press);paintNow()
  if(!D.open&&[document.body,$('h1'),$('#next')].includes(document.activeElement))$('#next').focus()
 })
}
function press(){
 if(anim||mode!=='lift')return
 play(2,.4);play(4,.95,calm.matches?0:.55)
 if(origin==='made')play(3,1.65,calm.matches?.12:1.7)
 update('press','una estrella de oro')
 run(.55,()=>{mode='ink';run(1.14,finish)})
}
function prepare(){
 light=peel=smooth=0
 update('peel','una estrella de oro')
 label(origin==='self'?'la gallina mira por la ventana. el rollo es tuyo.':'un rollo de estrellas de oro. empieza por la punta de arriba.')
 set('#cue','tira de una punta hacia abajo con el pulgar o toca el botón.')
 next('despegarla',lift);show('#edit',true)
 paintNow();top()
}
Q.add(new Option('elige el motivo',''))
Q.add(new Option('en mis palabras','own'))
reasons.forEach((s,i)=>Q.add(new Option(s,i)))
function select(){
 set('#choice',Q.options[Q.selectedIndex].text)
 show('#own',Q.value==='own')
}
Q.onchange=()=>{select();if(Q.value==='own')$('#reason').focus()}
select()
function make(alone,edit=false){
 if(job)return
 self=alone
 D.querySelector('form').reset();Q.selectedIndex=0
 if(edit){
  $('#to').value=v[1];$('#from').value=v[2]
  let own=typeof v[3]==='string'
  Q.value=own?'own':String(v[3])
  if(own)$('#reason').value=v[3]
 }
 select();show('#by',!alone);show('#secret',alone)
 set('#title',alone?'una estrella para mí':'una estrella para alguien')
 set('#who',alone?'tu nombre · 18 letras':'su nombre · 18 letras')
 set('#error','')
 D.showModal();D.scrollTop=0
 if(alone)paint(C.getContext('2d'),480,384,()=>room(1,true))
}
$('#give').onclick=$('#again').onclick=()=>make(false)
$('#self').onclick=()=>make(true)
$('#edit').onclick=()=>make(origin==='self',true)
$('#cancel').onclick=()=>D.close()
function clearError(){
 let field=D.querySelector('[aria-invalid]')
 if(field){field.removeAttribute('aria-invalid');field.removeAttribute('aria-describedby')}
 set('#error','')
}
D.oninput=clearError
G.fit(D);D.onclose=()=>{clearError();paintNow()}
D.querySelector('form').onsubmit=e=>{
 e.preventDefault()
 let a=clean($('#to').value),b=self?'':clean($('#from').value),r=Q.value==='own'?clean($('#reason').value):Number(Q.value)
 function error(id,s){
  let field=$(id),msg=$('#error')
  field.closest('label').after(msg);msg.textContent=s
  field.setAttribute('aria-invalid','true');field.setAttribute('aria-describedby','error')
  field.focus()
  requestAnimationFrame(()=>{if(D.open)field.scrollIntoView({block:'center'})})
 }
 if(!good(a,18))return error('#to','escribe un nombre de hasta 18 letras.')
 if(!self&&!good(b,18))return error('#from','escribe un nombre de hasta 18 letras.')
 if(!Q.value)return error('#why','elige un motivo o escribe el tuyo.')
 if(typeof r==='string'&&!good(r,40))return error('#reason','escribe una línea de hasta 40 letras.')
 let row=issue(a,b,r)
 if(!valid(row))return error('#to','un poco más corto para que quepa en el enlace, por favor.')
 v=row;origin=self?'self':'made';returnTo=null;chart=null
 D.close();prepare()
}

function point(e){
 let r=C.getBoundingClientRect()
 return [(e.clientX-r.left)*480/r.width,(e.clientY-r.top)*384/r.height]
}
C.onpointerdown=e=>{
 if(away||job||drag||anim||e.button!==0||!['peel','result'].includes(mode))return
 let [x,y]=point(e)
 if(!e.isPrimary||mode==='peel'&&Math.hypot(x-244,y-214)>86)return
 try{C.setPointerCapture(e.pointerId)}catch{return}
 drag={id:e.pointerId,x,y,last:x,rub:0}
}
C.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 let [x,y]=point(e)
 if(mode==='peel')peel=.94*K((y-drag.y)/115)
 else{
  manualUntil=now()+3;light=2*K((x-30)/235)-1
  if(v[5]&&['made','self'].includes(origin)&&Math.hypot(x-144,y-235)<48){
   if(Math.hypot(drag.last-144,drag.y-235)<48)drag.rub+=Math.hypot(x-drag.last,y-drag.y)
   smooth=K(drag.rub/52)
  }
  drag.y=y
 }
 drag.last=x;paintNow()
}
C.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return
 let [x,y]=point(e),dx=x-drag.x,dy=y-drag.y
 release()
 if(x<0||x>480||y<0||y>384||mode==='peel'&&dy<28&&Math.hypot(dx,dy)>14){
  peel=smooth=0;paintNow();return
 }
 if(mode==='peel'){waiting=true;setTimeout(()=>waiting=false,280);lift()}
 else if(smooth>=.98)flatten()
 else{smooth=0;paintNow()}
}
C.onpointercancel=C.onlostpointercapture=e=>{
 if(drag?.id!==e.pointerId)return
 release();peel=smooth=0;paintNow()
}
C.onclick=()=>{
 if(!anim&&!job){
  if(mode==='cover')openBook()
  else if(mode==='lift'&&!waiting)press()
 }
}
// Some browsers expose a request method even when access is already granted.
async function daylight(){
 if(!window.DeviceOrientationEvent)return
 if(DeviceOrientationEvent.requestPermission||window.DeviceMotionEvent?.requestPermission){
  try{
   for(let name of ['accelerometer','gyroscope']){
    if((await navigator.permissions.query({name})).state!=='granted')return
   }
  }catch{return}
 }
 addEventListener('deviceorientation',e=>{
  if(away||job||drag||anim||mode!=='result'||calm.matches||G.reading()||!Number.isFinite(e.gamma))return
  let a=(screen.orientation?.angle??window.orientation??0)*PI/180
  let value=2*K(.5+(e.gamma*cos(a)+(e.beta||0)*sin(a))/60)-1
  if(now()<manualUntil||abs(value-light)<.02)return
  light=value
  if(!raf)raf=requestAnimationFrame(()=>{raf=0;paintNow()})
 },{passive:true})
}

daylight()
function perk(n){
 return n>=9?'te toca darle su hoja al caracol de la clase. se tarda toda la mañana.':
 n>=6?'puedes tocar la campana. una sola vez, dice el reglamento.':
 n>=3?'hoy te toca el lápiz bueno.':''
}
let leafGiven=false
$('#leaf').onclick=()=>{
 if(anim)return
 leafGiven=true;$('#leaf').disabled=true
 set('#treat','te escribió una nota de agradecimiento. ya viene en camino.')
 label('el caracol de la clase ya tiene su hoja.')
 play(1,.38);run(1.2,paintNow)
}
$('#ring').onclick=()=>{
 if(anim)return
 play(3,1.8);run(.78,paintNow)
 $('#ring').disabled=true
 set('#treat','una vez. justo así.')
}
function chartPage(a,kind){
 chart=a;origin=kind
 update('chart',kind==='local'?'mi álbum':'un álbum de estrellas')
 show('#back',true);show('#share',kind==='local'&&a.length)
 show('#privacy',kind==='local'&&a.length)
 leafGiven=false;show('#leaf',a.length>=9);$('#leaf').disabled=false
 show('#ring',a.length>=6&&a.length<9);$('#ring').disabled=false
 $('#parts').replaceChildren()
 set('#treat',a.length?perk(a.length):'toca «guardarla» para poner una estrella aquí.')
 label(a.length>=9?'la gallina trae una hoja para el caracol de la clase.':a.length>=6?'la gallina pone la campana en el escritorio.':a.length>=3?'la gallina saca el lápiz bueno.':'la gallina ya tiene otro rollo listo.')
 let list=$('#list');list.replaceChildren()
 let icons=new Map()
 a.forEach((row,i)=>{
  let li=el('li'),b=el('button'),pic=el('img'),details=el('span'),line=el('bdi'),small=el('small')
  let key=i%8+8*row[5]
  if(!icons.has(key)){
   let icon=el('canvas');icon.width=icon.height=150
   c=icon.getContext('2d');c.lineJoin='round';star(75,79,69,.85*sin(i*3.72),row[5],.18*sin(4*i))
   icons.set(key,icon.toDataURL())
  }
  pic.alt='';pic.src=icons.get(key)
  line.textContent=why(row);small.textContent=row[2]?fmt('para {name}',{name:iso(row[1])})+' · '+credit(row):credit(row)
  details.append(line,small);b.append(pic,details);li.append(b);list.append(li)
  b.onclick=()=>{
   returnTo.entry=i;returnTo.chartY=scrollY;v=row;origin='entry';smooth=light=0;finish()
  }
 })
 if(kind==='local'&&!durable)saved()
 paintNow();top()
}
$('#stars').onclick=()=>{
 if(job)return
 if(origin==='entry'||mode==='chart')return
 returnTo={mode,v,origin,light,y:scrollY}
 chartPage(shelf(),'local')
}
$('#share').onclick=()=>{
 let batches=pieces(chart),target=$('#parts')
 target.replaceChildren();clear()
 function send(i){
  for(let [j,b] of [...target.children].entries())b.setAttribute('aria-pressed',String(i===j))
  G.send(route+G.write(['c',batches[i]]),{info:I,box:B})
 }
 if(batches.length===1){send(0);return}
 set('#saved','tu álbum necesita varios enlaces. manda las partes en orden.')
 batches.forEach((_,i)=>{
  let b=el('button');b.textContent=fmt('enviar {i} de {n}',{i:i+1,n:batches.length})
  b.onclick=()=>send(i);target.append(b)
 })
 target.scrollIntoView({block:'nearest'})
}
$('#back').onclick=()=>{
 let a=returnTo
 if(origin==='entry'){
  let local=a.origin!=='shared'
  chartPage(local?shelf():chart,local?'local':'shared')
  $('#list').children[a.entry]?.querySelector('button').focus({preventScroll:true})
  window.scrollTo(0,a.chartY);return
 }
 if(mode!=='chart'||!a||a.origin==='shared'){home();return}
 v=a.v;origin=a.origin;light=a.light;chart=returnTo=null
 if(a.mode==='cover')receive(v,origin)
 else if(a.mode==='result')finish()
 else home()
 window.scrollTo(0,a.y)
}
function sync(){
 if(mode!=='chart'||origin!=='local'||away)return
 let a=shelf()
 if(a.length!==chart.length||a.some((row,i)=>row!==chart[i])){
  let y=scrollY;chartPage(a,'local');window.scrollTo(0,y)
 }
}
addEventListener('storage',e=>{if(e.key===null||e.key.startsWith(prefix))sync()})
async function shareFile(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 let link=el('a');link.href=URL.createObjectURL(f);link.download=f.name
 document.body.append(link);link.click();link.remove()
 setTimeout(()=>URL.revokeObjectURL(link.href),60000)
 I.textContent='¿no se guardó? abre esta página en tu navegador.'
}
const support=import('/weightless/movie.js').catch(()=>null)
function liveFilm(given,audio,q,ac,signal,progress){
 return new Promise((resolve,reject)=>{
  let canvas=el('canvas'),g=canvas.getContext('2d',{alpha:false})
  canvas.width=640;canvas.height=800
  let mimeType=['video/webm;codecs=vp8,opus','video/mp4'].find(s=>MediaRecorder.isTypeSupported(s))
  if(!mimeType||ac.state!=='running'||signal.aborted)throw 0
  let bus=ac.createMediaStreamDestination(),s=ac.createBufferSource(),pieces=[]
  s.buffer=audio;s.connect(bus)
  movie(g,0,given)
  let stream=canvas.captureStream(24)
  stream.addTrack(bus.stream.getAudioTracks()[0])
  let r,id,done=false,complete=false
  function finish(ok){
   if(done)return
   done=true;cancelAnimationFrame(id)
   try{if(r&&r.state!=="inactive")r.stop()}catch{}
   stream.getTracks().forEach(t=>t.stop())
   if(ok&&pieces.length)resolve(new Blob(pieces,{type:mimeType.split(';')[0]}))
   else reject(0)
  }
  try{
   r=new MediaRecorder(stream,{mimeType,videoBitsPerSecond:4000000})
   signal.addEventListener('abort',()=>finish(false),{once:true})
   r.ondataavailable=e=>{if(e.data.size)pieces.push(e.data)}
   r.onerror=()=>finish(false);r.onstop=()=>finish(complete)
   let start=ac.currentTime+.05,until=now()+q.seconds*1.6+2
   function frame(){
    if(done)return
    let t=max(0,ac.currentTime-start)
    if(t>=q.seconds){complete=true;r.stop();return}
    if(now()>until||ac.state!=='running')return finish(false)
    try{movie(g,t,given);progress(t/q.seconds);id=requestAnimationFrame(frame)}
    catch{finish(false)}
   }
   r.start();s.start(start);frame()
  }catch{finish(false)}
 })
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(origin!=='made'||mode!=='result'||away)return
 if(file)return shareFile(file)
 clear();hush()
 let row=v.slice(),token=job=new AbortController(),signal=token.signal,rec
 let controls=[...document.querySelectorAll('button')].filter(b=>b!==F&&!b.disabled)
 controls.forEach(b=>b.disabled=true)
 let onProgress=x=>{if(!signal.aborted)F.textContent=fmt('parar · {n}%',{n:round(K(x)*100)})}
 function restore(){
  if(job!==token)return
  job=null;controls.forEach(b=>b.disabled=false)
  F.textContent=file?'enviar o guardar':'en video';paintNow()
 }
 signal.addEventListener('abort',restore,{once:true})
 onProgress(0)
 try{
  if(!muted)try{
   rec=new(window.AudioContext||window.webkitAudioContext)()
   rec.resume().catch(()=>{});signal.addEventListener('abort',()=>G.close(rec),{once:true})
  }catch{}
  let m=await support,sound=null,blob,can=false,spec={width:864,height:1080,fps:30,bitrate:4200000}
  if(!muted)try{sound=louder(track(row),1.8);can=m&&(await m.canFilm({...spec,sound})).ok}catch{}
  await document.fonts?.ready
  if(signal.aborted)return
  if(!can&&sound&&rec&&window.MediaRecorder){
   try{blob=await liveFilm(row,sound,{seconds},rec,signal,onProgress)}catch{}
  }
  if(signal.aborted)return
  if(!blob){
   if(!can){
    if(!m||!(await m.canFilm({...spec,sound:false})).ok)throw 0
    sound=null
   }
   if(signal.aborted)return
   let out=await m.film({...spec,seconds,signal,sound,onProgress,draw:(g,t)=>movie(g,t,row)})
   blob=out.blob
  }
  if(!signal.aborted){
   file=new File([blob],blob.type.startsWith('video/webm')?'gold-star.webm':'gold-star.mp4',{type:blob.type})
   if(!sound)I.textContent='video sin sonido'
  }
 }catch{if(!signal.aborted)I.textContent='esta vez no salió el video. prueba con el enlace.'}
 finally{G.close(rec);restore()}
}
function load(){
 job?.abort();hush();here=location.href
 if(D.open)D.close()
 $('#bigger[open]')?.close();returnTo=chart=null
 if(location.hash||/\/you\/?$/.test(location.pathname)){
  let x
  try{x=parse(G.read())}
  catch{home();set('#bad','no se pudo abrir el enlace. pide que te lo vuelvan a mandar completo.');return}
  if(x[0]==='s')receive(x[1],'sent')
  else{ returnTo={origin:'shared'};chartPage(x[1],'shared') }
 }else home()
}
function navigate(){if(here!==location.href)load()}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
G.nap(()=>{
 away=true;cancelAnimationFrame(raf);raf=0;job?.abort();hush()
 if(drag){release();peel=smooth=0}
},gap=>{
 away=false
 if(anim)anim.start+=gap
 navigate();sync();cancelAnimationFrame(raf);raf=0
 if(anim)tick();else paintNow()
})
calm.onchange=()=>{cancelAnimationFrame(raf);raf=0;if(anim)tick();else paintNow()}
load()
Promise.all([400,600,700].map(w=>document.fonts?.load(w+' 24px Jost'))).then(paintNow,paintNow)
window.GOLDSTAR={seconds,draw:(ctx,t)=>movie(ctx,t,sample)}
})()
