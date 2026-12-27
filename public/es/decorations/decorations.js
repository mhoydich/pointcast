/* For the day the tree comes down. You write a note to whoever takes the decorations out next time, usually yourself, with up to five things not to forget, and it goes in under the tissue paper. A thumb pulls the tape across, the box goes up the ladder, the bulb goes off. Until the day it opens, the link shows the attic: the box on its shelf and a spider keeping watch, with a different report every month and a web that gets one ring wider every week. A calendar file made on the phone brings the link back when it’s time. On the day, the tape comes off and there are a glass bird, a star, a bauble with the year on it, and the note. The names and the note are in the link and nowhere else. The ticks stay on the phone that made them: pointcast.xyz/decorations/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),A=$('nav'),
 F=$('#film'),M=$('#make'),I=$('#status'),B=$('#link'),day=$('#date'),label=$('#label'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),now=()=>performance.now()/1000,
 {PI,sin,cos,min,max,floor,abs,round}=Math,T=2*PI,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),
 ink='#35212a',paper='#fff0c9',gold='#ffc65b',red='#ac3926',wood='#69352a',
 months='enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' '),
 reports=[
 'la caja que dice «pesada» no pesa. esta sí.',
 'terminé este lado. resulta que atrás también hay un lado.',
 'encontré otro gancho. lo puse con los ganchos.',
 'entró un poco de lluvia. reubiqué la lluvia.',
 'la bicicleta sigue marcando tres millas. lo comprobé.',
 'subieron un ventilador. en su caja.',
 'hay arena en la tienda de campaña. recuento parcial.',
 'la polilla y yo no nos hablamos.',
 'i have put the spare bulbs behind the spare bulbs.',
 'me levanté. con las ocho patas. venían por la otra caja.',
 'midieron la trampilla. otra vez.',
 'te dejé un hueco en la telaraña para la mano.'
 ],
 pad=n=>String(n).padStart(2,'0'),iso=(y,m,d)=>[y,pad(m),pad(d)].join('-'),
 today=()=>{let d=new Date();return iso(d.getFullYear(),d.getMonth()+1,d.getDate())},
 parts=s=>s.split('-').map(Number),
 ordinal=s=>{let [y,m,d]=parts(s);return Date.UTC(y,m-1,d)/86400000},
 valid=s=>typeof s=='string'&&/^[1-9]\d{3}-\d\d-\d\d$/.test(s)&&new Date(ordinal(s)*86400000).toISOString().slice(0,10)===s,
 yearOn=s=>{let [y,m,d]=parts(s);return iso(y+1,m,m==2&&d==29?28:d)},
 dec=s=>{let y=parts(s)[0];return iso(y+(s>=iso(y,12,1)?1:0),12,1)},
 date=s=>{let [y,m,d]=parts(s);return d+' de '+months[m-1]+' de '+y},
 isolate=s=>'\u2068'+s+'\u2069',
 url=v=>location.origin+'/es/decorations/you/#'+G.write(v),
 sample=[today(),dec(today()),'mi yo de la próxima vez','sam','navidad',1,
 'tenías razón con lo del pajarito de cristal. se ve más bonito a contraluz.\n\nle dejamos el ganchito puesto.',
 ['mide el árbol ANTES.','tenemos once tiras de luces. once.','la estrella está en el armario del pasillo. nadie sabe por qué']]
function good(s,n){
 return typeof s==='string'&&s.length<=2048&&s===s.trim()&&/[^\p{C}\p{Z}\p{M}]/u.test(s)&&
 !/[\x00-\x09\x0b-\x1f\x7f\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s)&&
 (n===200||!s.includes('\n'))&&G.letters(s).length<=n
}
function check(v){
 if(!Array.isArray(v)||v.length!==8||!valid(v[0])||!valid(v[1])||v[1]<v[0]||v[1]>yearOn(v[0])||
 !good(v[2],24)||!good(v[3],24)||!good(v[4],18)||![0,1].includes(v[5])||!good(v[6],200)||
 !Array.isArray(v[7])||v[7].length>5||!v[7].every(s=>good(s,48))||G.write(v).length>4000)throw 0
 return v
}
let c
function at(x=0,y=0,s=1,r=0,h=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,h)}
function end(){c.restore()}
function fade(v){at();c.globalAlpha*=K(v)}
function b(f,x,y,w,h){c.fillStyle=f;c.fillRect(x,y,w,h)}
function o(f,x,y,w,h=w,r=0){c.beginPath();c.ellipse(x,y,w,h,r,0,T);c.fillStyle=f;c.fill()}
function p(f,d,w){
 let q=new Path2D('M'+d)
 if(w){c.lineWidth=w;c.strokeStyle=f;c.stroke(q)}else{c.fillStyle=f;c.fill(q)}
}
function grad(y,z,...fs){
 let g=c.createLinearGradient(0,y,0,z)
 fs.forEach((f,i)=>g.addColorStop(i/(fs.length-1),f));return g
}
function glow(x,y,r,f){
 let g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');o(g,x,y,r)
}
function txt(s,x,y,n,w,f=ink,bold=500){
 c.direction=G.way(s);c.textAlign='center';c.font=bold+' '+n+'px Jost,system-ui,sans-serif'
 c.fillStyle=f;c.fillText(s,x,y,w)
}
const grain=document.createElement('canvas')
grain.width=grain.height=192
let gc=grain.getContext('2d'),pix=gc.createImageData(192,192),seed=132
for(let i=0;i<pix.data.length;i+=4){
 seed=Math.imul(seed,1664525)+1013904223>>>0
 pix.data.fill(seed%2?255:0,i,i+3);pix.data[i+3]=seed>>>27
}
gc.putImageData(pix,0,0)
function attic(m,t,light){
 b(grad(0,670,'#241c2b','#824832','#382536','#a25632'),0,0,400,720)
 for(let i=0;i<13;i++){
  b('#220e2088',i*34,0,3,710)
  for(let j=0;j<6;j++)b('#fdbe7440',i*34+5+j*5,(j*67+i*89)%520,1,42+i*6)
 }
 p('#351f28','-15 156L203 -26L430 148',32)
 p('#a26339','-15 169L203 -13L430 161',5)
 for(let j of [0,1]){
  at(400*j,0,j?-1:1,0,1)
  p('#231d2c','0 0H154L0 115Z');p('#643725','0 121L172 -11',7);end()
 }
 let f=['#edb681','#a6c7d4','#c8b5bb','#a0c5b0','#f2bc70','#b9c2d4'][m%6]
 at(240,86)
 o(ink,1,3,56);o('#b76b37',0,0,52);o('#472838',0,0,48)
 o(grad(-45,35,f,'#fff1b1'),0,0,44);c.clip()
 o(paper,21*sin(m*.8),-15,13)
 p('#743838','-49 33L-20 15L3 31L52 10V50H-50Z')
 for(let j of [-1,1])p('#395258',j*34+' 0l-14 28h7l-11 15h32l-10 -15h7Z')
 p(wood,'0 -50V49M-50 0H50',5);p('#d07b3a','3 -50V49M-50 3H50',1.6);end()
 glow(241,85,91,'#ffdc7655')
 at(240,85,1,.5+.47*sin((m+2)*PI/6))
 p('#ffde7f39','-37 1H40L118 337H-118Z')
 p('#fff5c42e','-36 3H-17L-48 318H-99Z')
 for(let i=1;i<56;i++)o('#fff3bbad',sin(63*i)*(18+i)+4*sin(t+i),8+i*5+6*cos(i+t*.6),i%3?.78:1.6)
 end()
 // The tent, the stationary bicycle and the other box.
 p('#143d3e','-8 302L43 144L97 302Z')
 p('#537d57','-7 302L43 144L61 302Z')
 p('#89a66a','4 302L43 144L18 302Z')
 p('#e1b367','36 139L96 303M48 138L-4 304',3)
 p('#274537','19 294L40 204L51 294Z')
 b('#305050',4,273,84,32);b('#b99450',17,273,7,32);b('#b99450',51,273,7,32)
 o(ink,356,262,43);o('#557278',356,262,38);o(ink,356,262,33)
 for(let i=0;i<8;i++){at(356,262,1,i*PI/4);b('#976c51',0,0,32,2);end()}
 p('#de6535','293 302L357 262L382 157L363 151M357 262L313 183',8)
 p(ink,'385 163L388 134L365 129M296 182H327M367 284L377 305H395',9)
 o(gold,356,262,9);p(paper,'357 262l16 -17h12',3)
 b(wood,0,304,400,46);b('#b86b39',0,305,400,13);b('#ffb35c',0,304,400,3)
 b('#251929',0,331,400,16)
 b('#874029',310,355,98,111);b('#c46b31',304,350,109,22)
 p(ink,'338 390Q356 375 372 390Q391 413 355 429Q321 420 338 390')
 p('#df843e','341 400l6 -6 4 8ZM358 401l6 -9 4 8ZM340 408q15 10 29 -1q-11 22 -29 1')
 for(let i=0;i<9;i++){
  let x=104-i*4
  b('#371d25',x,363+43*i,400-2*x,14)
  b('#ad6031',x,360+43*i,400-2*x,10);b('#ffbd70',x,360+43*i,400-2*x,3)
 }
 for(let j of [0,1]){
  at(j*400,0,j?-1:1,0,1)
  p('#512628','112 341L72 711',24);p('#c67941','108 341L68 711',13)
  p('#ffbf69','102 341L62 711',3);end()
 }
 p(ink,'350 0V75M321 13V128',2);o(gold,321,129,4)
 o('#816761',350,93,14,19)
 fade(1-light);glow(350,93,87,'#ffa638b8');o('#fff8bf',350,93,14,19);end()
 b(ink,340,65,20,18);b('#b58a61',340,76,20,3)
}
function watch(m,weeks,t,cover){
 at(74,73)
 function pt(j,r){
  let u=j*PI/6+.16
  return r*cos(u)+' '+r*sin(u)
 }
 for(let j=0;j<12;j++)p('#fff1cd8c','0 0L'+pt(j,99),.8)
 for(let i=1;i<=weeks;i++){
  let r=5+1.45*i,d=pt(0,r)
  for(let j=0;j<12;j++)d+='Q'+pt(j+.5,r*.88)+' '+pt(j+1,r)
  p('#ffe8b294',d,.56)
 }
 end()
 let x=(cover?80:128)+sin(t)*2,y=cover?85:m===9?106:123
 p(paper,'74 73L'+x+' '+y,1)
 at(x,y,1.05,.04*sin(t))
 for(let j of [-1,1]){
  at(0,0,j,0,1)
  for(let i=0;i<4;i++)p('#211823','5 '+(i*5-7)+'L'+(18+i*2)+' '+(i*7-18)+'l6 '+(i*4-4),2.5)
  end()
 }
 o('#201a2a',0,-6,15,17);o('#343042',0,5,15,13)
 for(let j of [-1,1]){
  o('#ce9550',j*6,4,6);o(paper,j*6,4,4.8);o(ink,j*6+1,4,2.5,3.6)
  p(ink,j*3+' -2l'+j*8+' -3',2)
 }
 p('#f1a95e','-3 13H3',1.3);end()
 if(m===7){
  at(321,115,1,.24)
  for(let j of [-1,1]){
   o('#dbc099',j*6,2,5,10,-j*.55);o(wood,j*8,5,1.7)
   p(ink,'0 -5l'+j*5+' -6',1)
  }
  o(ink,0,0,2,7);end()
 }
}
function ornament(i,year){
 p('#93492c','0 -29q-10 -19 1 -18q10 3 0 17',2)
 if(i===0){
  p('#116062','-11 6L-63 -18L-52 -2L-65 4L-14 23Q22 42 35 0L29 -21Q0 -25 -11 6')
  o('#157d7c',1,10,32,20,-.23);o('#30b3a4',19,-8,18,20)
  p('#ffca4b','34 -12l18 5 -18 5')
  o(ink,25,-12,4);o(paper,26,-13,1.6)
  p('#b82924','13 7Q4 28 -40 4Q-10 -12 13 7')
  p(gold,'-31 6Q-10 16 5 8M-24 2Q-10 9 3 5',1.6)
  p('#ecffda','8 -16q5 -8 12 -6M5 25l9 -4',3)
 }else if(i===1){
  b('#88582a',-8,-33,16,9);b(gold,-6,-33,6,8)
  o('#862330',0,1,32);o('#d03931',-2,-3,29);o('#ff6d41',-6,-11,20,12)
  o(paper,-13,-16,8,3,-.5)
  p(gold,'-28 16Q0 28 28 16M-31 -8Q0 -2 31 -8',2)
  txt(year,0,12,17,49,paper,600)
 }else{
  p('#ae5822','0 -34L10 -11L37 -9L16 8L23 34L0 19L-23 34L-16 8L-37 -9L-10 -11Z')
  p(gold,'0 -34L10 -11L37 -9L0 0L23 34L0 19L-23 34L0 0L-37 -9L-10 -11Z')
  p(paper,'0 -34V0L-10 -11ZM0 0L37 -9L16 8Z')
 }
}
function tape(q,fold,peel,t){
 let x=-112+224*q
 if(q>0){
  at();c.beginPath();c.rect(-113,-179,x+113,37);c.clip()
  p('#d99b43','-119 -172H119V-146H-119Z')
  b('#ffd47bb5',-114,-171,229,22);b('#fce7a3',-114,-171,229,3)
  for(let i=0;i<12;i++)p('#fff0b47a',(i*20-110)+' -169l6 18',3)
  end()
 }
 if(peel){
  at(x,-159);p('#ffdf8f','0 11Q24 -13 -5 -43L-21 -39Q7 -9 0 -11Z');end()
 }else if(fold<1){
  at(x,-160,1,0,1-.97*fold)
  p('#ffe49f','-2 10L10 -45L30 -43L0 -10Z')
  at(15,-42,1,q*17+t*.03)
  o(wood,0,3,28);o(gold,0,0,28);o('#ffeba2',0,0,24)
  o('#b55d2d',0,0,17);o(ink,0,-2,13)
  p(paper,'-21 -11Q-14 -23 1 -23',3)
  b(red,19,-3,9,5);end();end()
 }
 if(fold>0){
  at(113,-159,fold)
  p('#ad682a','-20 -7L0 -10L4 15L-20 18Z')
  p('#fff0ae','-20 -11L0 -10Q13 -6 5 9L-18 11Z')
  p('#d29b4b','-18 10L-17 -9',2);end()
 }
}
function carton(v,t,open,unpack,insert,q,fold,peel){
 o('#24132399',1,-1,147,13)
 p('#6f3724','-120 -134L-99 -185H99L120 -134Z')
 if(open>0){
  at(0,-185,1,0,open)
  p('#df9754','-99 0L-117 -41H117L99 0Z');b('#f4be7a',-117,-41,234,3);end()
  for(let j of [-1,1]){
   at(100*j,-185,j*open,0,1)
   p('#b7713a','0 0L39 -10L68 34L20 51Z')
   p('#f8c16b','39 -10L68 34',2);end()
  }
  fade(open)
  at(0,-135,1,0,open)
  p('#e9c493','-114 4L-127 -52L-88 -47L-49 -70L22 -44L76 -59L120 -33L102 6Z')
  for(let i=0;i<8;i++)b('#81675366',-104,-39+i*4,31,2)
  let y=String(parts(v[0])[0])
  for(let i of [2,1,0]){
   let u=E(unpack-i*1.12)
   if(u>=1)continue
   fade(1-E((u-.66)*3))
   at([-58,24,75][i]+13*sin(PI*u),[-45,-47,-39][i]-92*u,[.9,1,.72][i]+u*.33,(i-1)*.14+sin(PI*u)*.23)
   ornament(i,y);end();end()
  }
  let tissue=1-E(unpack+.8)
  at(0,0,1,0,.24+.76*tissue)
  p('#fff7dcdf','-117 1L-124 -77L-73 -108L-27 -79L25 -96L80 -75L108 -95L119 -1Z')
  p('#d6b58d','-124 -77L-67 -30L-73 -108L-24 -79L-54 -11L-5 -48L47 0H-117Z')
  p('#fff4d6','-118 4L-91 -54L-34 -25L19 -51L74 -23L127 -56L108 5Z');end()
  if(insert>=0){
   c.beginPath();c.rect(-160,-280,320,280);c.clip()
   at(-8,-75+insert*155,1,-.14+insert*.18)
   b('#fffbde',-66,-51,132,102)
   for(let j=0;j<6;j++)b('#93a293',-55,-16+j*10,110,.8)
   txt(v[2],0,-23,16,111);p(red,'-28 4q16 -9 29 0t27 -1M-35 13q27 -5 62 0',1.5)
   end()
  }
  end();end()
 }
 if(open<1){
  fade(1-open)
  p('#eeb269','-120 -134L-99 -185H99L120 -134Z')
  p('#91552e','-112 -159H112',2)
  p('#ffe5a2','-112 -157H112',1.5)
  p('#b97a45','-97 -183L-70 -159L-117 -136M98 -184L67 -159L119 -135',1)
  tape(q,fold,peel,t);end()
 }
 b(grad(-134,0,'#e29b53','#d48b49','#af633c'),-120,-134,240,134)
 b('#ffd185',-120,-134,240,4);b('#7f4429',-120,-6,240,5)
 for(let i=0;i<23;i++)b('#86402030',-116+i*10,-124+(i*37%91),.8,18)
 p('#8a492c','-115 -124V-9L-102 -21M114 -125V-8M-119 -78l8 -9',1.5)
 p('#f9ba72','-112 -122V-22M111 -117V-37',1)
 at(-3,-87,1,-.045)
 c.transform(1,0,-.12,1,0,0)
 txt(v[4],0,9,32,202,ink,700)
 p('#4b2931','-90 17Q-11 14 82 19',2.6);end()
 at(-35,-36,1,.045)
 b('#f6ce8b',-65,-14,130,29)
 txt(v[5]?'frágil':'no es frágil',0,6,18,110,'#872819',600)
 if(!v[5])p(red,'-44 8l32 -1M-47 11l38 -1',1.8)
 end()
 for(let j of [59,84]){at(j,-43);p('#60332c','-8 4L0 -8L9 4H3V20H-3V4Z');end()}
 b('#60332c',49,-21,45,3)
}
function draw(ctx,v,s,t,q=0,film=false){
 let packing=s==='seal',opening=s==='open',idle=s==='wait'||s==='cover'||s==='ready'
 let u=packing?E((t-.55)/3):opening?1-E(t/2.2):idle||s==='saved'?1:0
 let light=packing?E((t-3.95)/.3):s==='saved'?1:0
 let open=s==='cover'?1:s==='in'?1-E((t-1.45)/.62):opening?E((t-3.65)/.67):0
 let f=s==='in'?E((t-.66)/.88):opening&&t>8.25?1-E((t-8.25)/1.32):-1
 let m=parts(film?v[0]:today())[1]-1
 c=ctx;at(0,0,c.canvas.width/400);c.lineJoin=c.lineCap='round'
 at(0,-255*(1-u));attic(m,t,light);end()
 let wob=sin(PI*u)
 at(200+5*wob*sin(t*9),358-54*u+wob*6*sin(t*13),1.31-.31*u,.056*wob*sin(t*9))
 carton(v,t,open,s==='cover'?0:t-5,f,opening?1-E((t-2.42)/1.2):packing||idle||s==='saved'?1:q,
  packing?E(t/.43):opening?1-E((t-2.2)/.3):idle||s==='saved'?1:0,opening&&t>2.28&&t<3.65)
 end()
 if(s==='wait'||s==='cover')watch(m,s==='cover'?10:max(0,floor((ordinal(today())-ordinal(v[0]))/7)),t,s==='cover')
 fade(light);b('#140f28bf',0,0,400,450);glow(240,86,94,'#a3d4ff6b');end()
 at(0,0,.5);b(c.createPattern(grain,'repeat'),0,0,800,900);end()
 if(film&&t>4.35&&packing){
  fade(E((t-4.35)/.6))
  txt('nos vemos en '+months[parts(v[1])[1]-1]+'.',200,394,27,372,paper);end()
 }
 end()
}

// The adhesive sticks and lets go hundreds of times a second.
function score(kind,len){
 let hz=48000,b=new AudioBuffer({sampleRate:hz,length:round(len*hz),numberOfChannels:1}),x=b.getChannelData(0)
 function noise(start,d,f,g){
  let phase=0,low=0
  for(let i=0;i<d*hz;i++){
   let t=i/hz,u=t/d,h=Math.random()-.5
   low+=.32*(h-low)
   phase+=T*f/hz*(1+.13*sin(t*58)+.06*sin(123*t)+.15*h)
   x[round(start*hz)+i]+=g*min(1,t*160,(d-t)*36)*(f?
    (.5*sin(phase)+.23*sin(2.09*phase)+h-low)*(.35+.65*abs(sin(113*t+sin(t*79)))):low)
  }
 }
 function hit(start,f,g,d=.22){
  for(let j=0;j<d*hz;j++){
   let t=j/hz
   x[round(hz*start)+j]+=g*sin(T*f*t)*K(t*320)*(1-t/d)**3
  }
 }
 function seal(s){
  noise(s,.18,0,.6);hit(s+.2,161,.19)
  for(let j=0;j<6;j++)hit(s+.69+j*.46,98+11*(j%3),.1)
  hit(s+4,780,.11,.09);hit(s+4.04,311,.1,.11)
 }
 if(kind==='film'||kind==='in'){noise(.63,.92,0,.32);hit(1.75,96,.16)}
 if(kind==='film'){noise(2.5,2.3,815,.18);seal(4.8)}
 if(kind==='rip')noise(0,len,840,.2)
 if(kind==='seal')seal(0)
 if(kind==='open'){
  for(let i=0;i<5;i++)hit(.07+.42*i,114-i*5,.09)
  noise(2.42,1.2,639,.17);noise(3.87,1.35,0,.45)
  for(let i=0;i<3;i++)noise(5.15+i*1.12,.56,0,.13)
  noise(8.42,.7,0,.21)
 }
 return b
}
let ac,muted=false,asked=false
function hush(){G.close(ac);ac=null;G.loud(false)}
function speaker(s){
 $('#sound').textContent=s|| (muted?'silencio':'sonido')
 $('#sound').setAttribute('aria-pressed',String(!muted))
}
function listen(){
 if(muted||away||ac?.state==='running')return
 let ctx
 function fail(){
  if(ac!==ctx)return
  hush();muted=true;speaker('probar sonido')
 }
 try{
  if(ac?.state==='interrupted'||ac?.state==='closed')hush()
  if(asked)G.loud(true)
  ctx=ac=ac||new (window.AudioContext||window.webkitAudioContext)()
  let z=ctx.createBufferSource();z.buffer=ctx.createBuffer(1,1,ctx.sampleRate);z.connect(ctx.destination);z.start()
  ctx.onstatechange=()=>{if(ctx.state==='interrupted'||ctx.state==='closed')fail()}
  ctx.resume().catch(fail)
  setTimeout(()=>{if(ctx.state!=='running')fail()},850)
 }catch{ctx=ac;fail()}
}
function play(kind,len,rate=1,offset=0){
 if(muted||!ac||away||offset>=len)return
 try{
  let z=ac.createBufferSource();z.buffer=score(kind,len);z.playbackRate.value=rate
  z.connect(ac.destination);z.start(0,offset);z.onended=()=>z.disconnect()
 }catch{hush();muted=true;speaker('probar sonido')}
}
$('#sound').onclick=()=>{
 muted=!muted;asked=!muted;speaker()
 if(muted)return hush()
 listen()
 if(state==='open')play('open',10,1,t)
 else if(state==='seal')play('seal',4.6,1,t)
 else if(state==='in')play('in',2,1,t)
 else if(auto)play('rip',max(.08,1.8*(1-q)))
 else play('rip',.11)
}
let v=sample,state,t,prev,raf,away=false,q=0,finger=null,auto=false,job,file,movie
function paint(){
 if(state!=='note'&&!job&&!away)draw(C.getContext('2d'),v,state,calm.matches?0:t,q)
}
function frame(){
 if(away||D.open||job||state==='note')return
 let n=now(),dt=n-prev
 if(dt>=.033){
  prev=n;t+=min(.12,dt)
  if(state==='in'&&t>=2.12)return stage('tape')
  if(state==='tape'&&auto){
   q=K(q+dt/1.8)
   if(q>=1)return stage('seal')
  }
  if(state==='seal'&&t>=4.65)return stage('saved')
  if(state==='open'&&t>=9.78)return stage('note')
  paint()
 }
 if(!calm.matches&&(['in','seal','open'].includes(state)||auto||t<5&&['cover','wait'].includes(state)))raf=requestAnimationFrame(frame)
}
function wake(){cancelAnimationFrame(raf);prev=now();paint();frame()}
function text(s){$('#say').textContent=s}
function button(s,fn,primary=false){
 let x=document.createElement('button')
 x.type='button';x.textContent=s;x.onclick=fn
 if(primary)x.className='gold'
 A.append(x);return x
}
function finishTape(){
 if(auto)return
 if(calm.matches)return stage('saved')
 listen();play('rip',max(.08,1.8*(1-q)))
 auto=true;finger=null;M.hidden=true
 A.replaceChildren();text('cerrando la caja con cinta.');wake()
}
const kept=$('#kept')
function offer(){
 if(state==='saved'&&F.hidden)kept.hidden=false
}
kept.onclick=()=>{
 kept.hidden=$('#self').hidden=true
 F.hidden=M.hidden=false
 clear();match()
 try{history.replaceState({packed:true,kept:true},'')}catch{}
 $('#send').focus()
}
function openDue(){if(today()>=v[1])stage('open');else match()}
function match(){
 if(state==='saved'&&!job){
  if(today()<v[1])A.replaceChildren()
  else if(!F.hidden&&!A.children.length)button('abre la caja',openDue,true)
 }
 if(state==='ready'&&today()<v[1])return stage('wait')
 if(state==='wait'&&today()>=v[1])return stage('ready')
 else if(state==='wait'){
  let d=today(),m=parts(d)[1]-1,weeks=max(0,floor((ordinal(d)-ordinal(v[0]))/7))
  let last=new Date((ordinal(v[1])-1)*86400000).toISOString().slice(0,7)===d.slice(0,7)
  let line=last&&v[0].slice(0,7)!==d.slice(0,7)?reports[11]:m===11?'hice la primera guardia. y la segunda.':reports[m]
  text(line+'\n'+packed()+'\nse abre el '+date(v[1])+'.')
  C.setAttribute('aria-label',isolate(v[4])+'. una araña cuida la caja. '+(weeks?'anillos en la telaraña · '+weeks:'los primeros hilos de una telaraña.'))
 }
}
function packed(){return 'la preparó '+isolate(v[3])+', '+date(v[0])+'.'}
function showNote(){
 let article=$('article'),list=$('fieldset'),key='decorations.',bits=0,h=5381
 for(let ch of G.write(v))h=Math.imul(h,33)^ch.charCodeAt(0)
 key+=h>>>0
 let status=$('#ticks'),local=true
 status.textContent='las marcas solo se guardan en este navegador de este teléfono.'
 function read(){
  if(local)try{bits=Number(localStorage.getItem(key))||0}catch{temporary()}
 }
 function temporary(){local=false;status.textContent='las marcas duran solo mientras esta página siga abierta.'}
 read()
 $('article h2').textContent=v[2];$('#letter').textContent=v[6];$('#signed').textContent=packed()
 list.querySelectorAll('label').forEach(e=>e.remove());list.hidden=!v[7].length
 v[7].forEach((s,i)=>{
  let l=document.createElement('label'),x=document.createElement('input'),n=document.createElement('bdi')
  x.type='checkbox';x.checked=!!(bits&1<<i);n.textContent=s
  x.onchange=()=>{
   read()
   bits=x.checked?bits|1<<i:bits&~(1<<i)
   if(local)try{localStorage.setItem(key,bits)}catch{temporary()}
   list.querySelectorAll('input').forEach((box,j)=>box.checked=!!(bits&1<<j))
  }
  l.append(x,n);list.append(l)
 })
 article.focus({preventScroll:true})
}
function clear(){I.replaceChildren();B.hidden=true;B.value=''}
function stage(s){
 cancelAnimationFrame(raf);finger=null;auto=false
 if(calm.matches)s=({in:'tape',seal:'saved',open:'note'})[s]||s
 state=s;t=q=0;A.replaceChildren();clear()
 $('article').hidden=s!=='note';$('main').hidden=s==='note'
 $('#keep').hidden=s!=='saved';document.body.classList.toggle('saved',s==='saved')
 C.classList.toggle('pull',s==='tape')
 M.hidden=['cover','in','open','seal'].includes(s)
 M.textContent=s==='tape'?'editar':'prepara tu caja'
 $(s==='note'?'article':'header').append(M)
 $('#sound').hidden=s==='note'||s==='saved'
 let title='',desc='',hint=''
 kept.hidden=true
 if(s==='seal'||s==='saved'){
  let hash='#'+G.write(v),same=location.hash===hash&&location.pathname==='/decorations/'
  let saved=same&&history.state?.kept===true
  if(s==='saved')M.hidden=F.hidden=!saved
  $('#self').hidden=saved
  try{
   let how=location.hash&&!same?'pushState':'replaceState'
   history[how]({packed:true,kept:saved},'','/decorations/'+hash)
   current=location.href
  }catch{}
 }
 if(s==='cover'){
  title='una nota en la caja de los adornos'
  hint='escríbela hoy. la encontrarás cuando bajes la caja.'
  desc='un pájaro de cristal, una estrella y una esfera roja entre papel de seda. una araña hace guardia.'
  button('prepara tu caja',make,true);button('ver un ejemplo',()=>stage('open'))
 }else if(s==='in'){
  desc=title='la nota va dentro.'
  play('in',2)
 }else if(s==='tape'){
  title='pasa la cinta de lado a lado'
  desc='un rollo de cinta en el borde izquierdo de la caja. arrástralo hacia la derecha o usa el botón.'
  button('cerrar con cinta',finishTape,true)
 }else if(s==='seal'){
  desc=title='escalera arriba.'
  play('seal',4.6)
 }else if(s==='saved'){
  hush();title='se abre el '+date(v[1])
  desc='la caja está en el estante. la luz está apagada.'
 }else if(s==='wait'){
  title='para '+isolate(v[2])
  desc='una araña sobre una caja cerrada con cinta, entre una tienda de campaña y una bicicleta estática.'
  button('anotar en el calendario',calendar,true)
 }else if(s==='ready'){
  title='para '+isolate(v[2]);hint=packed()
  desc='ya se puede bajar la caja.'
  button('abre la caja',openDue,true)
 }else if(s==='open'){
  title='ya baja la caja.'
  desc='se despega la cinta. se abre el papel de seda y aparecen un pájaro de cristal, una esfera con el año '+v[0].slice(0,4)+' y una estrella. debajo hay una nota.'
  listen();play('open',10)
 }else if(s==='note'){hush();showNote()}
 if(s==='in'||s==='open'||s==='seal')button('saltar',()=>{hush();stage(s==='open'?'note':s==='seal'?'saved':'tape')})
 $('h1').textContent=title;text(hint);C.setAttribute('aria-label',desc)
 match()
 if(s!=='note'&&s!=='cover'&&s!=='wait')$('#words').focus({preventScroll:true})
 window.scrollTo(0,0);wake()
}
C.onpointerdown=e=>{
 if(state!=='tape'||auto||finger||!e.isPrimary||e.button)return
 let r=C.getBoundingClientRect(),k=r.width/400
 let x=e.clientX-r.left,y=e.clientY-r.top,edge=(53+294*q)*k
 if(min(Math.hypot(x-edge-20*k,y-93*k),Math.hypot(x-edge,y-149*k))>max(25,42*k))return
 finger={id:e.pointerId,x:e.clientX,y:e.clientY,start:q,span:294*k,right:r.left+347*k,last:now(),at:q}
 try{C.setPointerCapture(e.pointerId)}catch{}
 listen()
}
function pull(e){
 let f=finger
 if(!f||f.id!==e.pointerId||state!=='tape')return
 let dx=e.clientX-f.x
 if(q===f.start){
  if(abs(e.clientY-f.y)>max(10,abs(dx))){finger=null;return}
  if(dx<5)return
 }
 let next=K(f.start+dx/f.span)
 if(next<=q)return
 q=next
 let n=now(),dt=n-f.last
 let done=q>=.99||q>=.8&&e.clientX>=f.right
 if(dt>.065||done){
  play('rip',.095,min(1.55,.73+.42*(q-f.at)/max(.016,dt)))
  f.last=n;f.at=q
 }
 if(done)stage('seal')
 else paint()
}
function lift(e){if(finger?.id===e.pointerId)finger=null}
addEventListener('pointermove',pull)
addEventListener('pointerup',e=>{pull(e);lift(e)})
addEventListener('pointercancel',lift)
C.onlostpointercapture=lift
C.oncontextmenu=e=>{if(state==='tape')e.preventDefault()}
addEventListener('blur',()=>{finger=null})
function load(){
 job?.abort();hush();file=null;F.textContent='en video'
 if(D.open)D.close()
 $('#bad').textContent='';v=sample
 if(location.hash||location.pathname.includes('/you'))try{
  v=check(G.read())
  return stage(history.state?.packed&&!location.pathname.includes('/you')?'saved':today()>=v[1]?'ready':'wait')
 }catch{$('#bad').textContent="falta parte del enlace. aquí tienes una lista de muestra."}
 stage('cover')
}
function add(){
 let x=document.createElement('input'),n=document.querySelectorAll('#list input').length+1
 x.dir='auto';x.setAttribute('aria-label','no olvides · '+n)
 if(n===1)x.placeholder='mide el árbol ANTES.'
 $('#list').append(x);$('#add').hidden=n===5
 return x
}
add()
$('#add').onclick=()=>add().focus()
let picked=false
day.oninput=()=>{picked=true}
label.onchange=()=>{
 $('#custom').parentElement.hidden=label.selectedIndex!==5
 bounds()
}
function bounds(){
 let d=today(),y=parts(d)[0]
 day.min=d;day.max=yearOn(d)
 if(!picked){
  if(d>=iso(y,10,31))y++
  day.value=label.selectedIndex===4?iso(y,10,31):dec(d)
 }
}
function make(){
 cancelAnimationFrame(raf);hush();bounds()
 $('#error').textContent='';D.showModal();D.scrollTop=0
}
M.onclick=make;G.fit(D)
$('#back').onclick=()=>D.close()
D.onclose=()=>{match();wake()}
D.oninput=()=>$('#error').textContent=''
$('form').onsubmit=e=>{
 e.preventDefault()
 let focus
 function get(x,n){
  focus=x;let s=x.value.trim()
  if(!good(s,n))throw 'escribe aquí · hasta '+n+' letras'
  return s
 }
 let d=today(),a
 try{
  let to=get($('#to'),24),by=get($('#by'),24),note=get($('#note'),200)
  let lines=[...document.querySelectorAll('#list input')].filter(x=>x.value.trim()).map(x=>get(x,48))
  let mark=label.selectedIndex===5?get($('#custom'),18):label.value
  focus=day
  if(!valid(day.value)||day.value<d||day.value>yearOn(d))throw 'elige una fecha de aquí a un año.'
  a=check([d,day.value,to,by,mark,+$('#fragile').checked,note,lines])
 }catch(err){
  $('#error').textContent=err||'un poco más corto para que quepa en el enlace, por favor.'
  if(err){focus.before($('#error'));focus.focus()}
  else $('form .gold').before($('#error'))
  return
 }
 v=a;file=null;F.textContent='en video';$('#bad').textContent=''
 listen();D.close();stage('in')
}

// A floating nine in the morning. Even the longest line is ASCII here.
function download(f){
 let a=document.createElement('a')
 a.href=URL.createObjectURL(f);a.download=f.name
 document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function calendar(){
 clear()
 let when=v[1].replace(/-/g,''),link=url(v),uid=7
 for(let x of link)uid=Math.imul(uid,31)+x.charCodeAt(0)|0
 let event=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//pointcast.xyz//Decorations//EN',
 'BEGIN:VEVENT','UID:box-'+when+'-'+(uid>>>0)+'@pointcast.xyz',
 'DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z',
 'DTSTART:'+when+'T090000','DTEND:'+when+'T091500','TRANSP:TRANSPARENT',
 'SUMMARY:abre la caja · '+v[4].replace(/[\\;,]/g,'\\$&'),'URL:'+link,'DESCRIPTION:'+link,
 'BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:PT0S','DESCRIPTION:abrir la caja de los adornos',
 'END:VALARM','END:VEVENT','END:VCALENDAR','']
 let enc=new TextEncoder()
 let text=event.map(s=>{
  let line='',n=0
  for(let ch of s){
   let size=enc.encode(ch).length
   if(n+size>75){line+='\r\n ';n=1}
   line+=ch;n+=size
  }
  return line
 }).join('\r\n')
 offer()
 let help=document.createElement('p'),copy=document.createElement('button')
 let fallback='crea un recordatorio para el '+date(v[1])+' y pega el enlace en las notas.'
 B.value=link;B.hidden=false
 B.onclick=()=>{B.select();B.setSelectionRange(0,link.length)}
 copy.type='button';copy.textContent='copiar enlace'
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(link);copy.textContent='enlace copiado'}
  catch{B.focus();B.click();copy.textContent='mantén presionado el enlace'}
 }
 help.textContent='abre decorations.ics y guarda el evento. si no se abre, '+fallback
 I.append(help,copy);I.scrollIntoView({block:'nearest'})
 try{download(new File([text],'decorations.ics',{type:'text/calendar;charset=utf-8'}))}
 catch{help.textContent=fallback}
}
$('#calendar').onclick=calendar
$('#send').onclick=()=>{clear();offer();G.send(url(v),{info:I,box:B})}
import('/weightless/movie.js').then(m=>movie=m,()=>movie=false)
F.onclick=async()=>{
 if(job)return job.abort()
 if(file){
  let files=[file]
  try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
  catch(e){if(e.name==='AbortError')return}
  download(file);return
 }
 if(movie===undefined){I.textContent='espera un momento y vuelve a intentarlo.';return}
 clear();cancelAnimationFrame(raf)
 let a=v,work=job=new AbortController(),signal=work.signal
 M.disabled=true;A.hidden=true;F.textContent='parar · 0%'
 try{
  let spec={width:800,height:900,fps:30,sound:score('film',12)}
  if(!movie||!(await movie.canFilm(spec)).ok||signal.aborted)throw 0
  let r=await movie.film({...spec,seconds:12,bitrate:4000000,signal,
   onProgress:p=>{if(!signal.aborted)F.textContent='parar · '+round(p*100)+'%'},
   draw:(g,u)=>u<2.5?draw(g,a,'in',u,0,true):u<4.8?draw(g,a,'tape',u,(u-2.5)/2.3,true):draw(g,a,'seal',u-4.8,1,true)})
  if(!signal.aborted)file=new File([r.blob],'decorations.mp4',{type:'video/mp4'})
 }catch{if(!signal.aborted)I.textContent='esta vez no salió el video. el enlace sí funciona.'}
 finally{
  A.hidden=false;M.disabled=false;job=null;match();F.textContent=file?'enviar o guardar':'en video'
  wake()
 }
}
G.nap(()=>{
 away=true;finger=null;cancelAnimationFrame(raf);job?.abort()
 if(!muted&&(auto||['in','seal','open'].includes(state))){muted=true;speaker('probar sonido')}
 hush()
},()=>{away=false;match();wake()})
calm.onchange=()=>{
 if(calm.matches&&auto)stage('saved')
 else if(calm.matches&&['in','seal','open'].includes(state))stage(state)
 else wake()
}
let seen=today()
setInterval(()=>{
 if(!away&&!D.open&&today()!==seen){seen=today();match();paint()}
},1000)
let current=location.href
function revisit(){
 if(current===location.href)return
 current=location.href;load()
}
window.DECORATIONS={seconds:12,draw:(ctx,t)=>{
 let a=['2026-12-27','2027-12-01','mi yo de la próxima vez','sam','navidad',1,'','']
 if(ctx.canvas.width<=ctx.canvas.height)return t<2.5?draw(ctx,a,'in',t,0,true):t<4.8?draw(ctx,a,'tape',t,(t-2.5)/2.3,true):draw(ctx,a,'seal',t-4.8,1,true)
 // the picture on the link: the three of them coming up out of the tissue, and the spider on the corner of the box
 c=ctx;at(0,0,c.canvas.width/400);c.lineJoin=c.lineCap='round'
 at(-20,-6,1.1);attic(11,1,0);end()
 at(-3,52);watch(11,13,0,true);end()
 at(214,284,1.12);carton(a,1,1,.4,-1,1,1,false);end()
 at(-3,52);c.beginPath();c.ellipse(80,85,30,26,0,0,T);c.clip();watch(11,0,0,true);end()
 at(0,0,.5);b(c.createPattern(grain,'repeat'),0,0,800,420);end();end()
}}
addEventListener('popstate',revisit)
addEventListener('hashchange',revisit)
load()
for(let w of [500,600,700])document.fonts?.load(w+' 20px Jost').then(paint,()=>{})
})()
