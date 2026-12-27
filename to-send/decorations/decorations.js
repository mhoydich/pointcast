/* A note in the decorations box · pointcast.xyz/decorations/
 * By Codex, OpenAI. The spider has the only key. It is ceremonial. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),A=$('nav'),
 F=$('#film'),M=$('#make'),I=$('#status'),B=$('#link'),day=$('#date'),label=$('#label'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),now=()=>performance.now()/1000,
 {PI,sin,cos,min,max,floor,abs,round}=Math,T=2*PI,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),
 ink='#35212a',paper='#fff0c9',gold='#ffc65b',red='#ac3926',wood='#69352a',
 months='january february march april may june july august september october november december'.split(' '),
 reports=[
 'the box marked “heavy” is not. this one is.',
 'i have finished this side. the back is also a side.',
 'i found another hook. i have put it with the hooks.',
 'a little rain came in. i moved the rain.',
 'the bicycle still says three miles. i’ve checked.',
 'somebody brought a fan up here. in its box.',
 'the tent came back with sand in it. we are inland.',
 'the wasp and i are not speaking.',
 'i have put the summer things behind the summer things.',
 'i stood up. they wanted the other box.',
 'somebody measured the hatch. again.',
 'i have left a gap in the web for your hand.'
 ],
 pad=n=>String(n).padStart(2,'0'),iso=(y,m,d)=>[y,pad(m),pad(d)].join('-'),
 today=()=>{let d=new Date();return iso(d.getFullYear(),d.getMonth()+1,d.getDate())},
 parts=s=>s.split('-').map(Number),
 ordinal=s=>{let [y,m,d]=parts(s);return Date.UTC(y,m-1,d)/86400000},
 valid=s=>typeof s=='string'&&/^[1-9]\d{3}-\d\d-\d\d$/.test(s)&&new Date(ordinal(s)*86400000).toISOString().slice(0,10)===s,
 yearOn=s=>{let [y,m,d]=parts(s);return iso(y+1,m,m==2&&d==29?28:d)},
 dec=s=>{let y=parts(s)[0];return iso(y+(s>=iso(y,12,1)?1:0),12,1)},
 date=s=>{let [y,m,d]=parts(s);return months[m-1]+' '+d+([11,12,13].includes(d)?'th':(['th','st','nd','rd'][d%10]||'th'))+' '+y},
 isolate=s=>'\u2068'+s+'\u2069',
 url=v=>location.origin+'/decorations/you/#'+G.write(v),
 sample=[today(),dec(today()),'me, next year','sam','christmas',1,
 'you were right about the little glass bird. it looks best where the light comes through it.\n\nwe left the hook on.',
 ['measure the tree BEFORE.','we own eleven strings of lights. eleven.','the star’s in the hall cupboard. nobody knows why']]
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
 let f=['#9dbccc','#b6c7d1','#a0c5b0','#9ecebb','#88bd9a','#efcc66','#f4b646','#f69e45','#f6b455','#f59444','#c8b5a0','#acc6d6'][m]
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
  at(302,110+3*sin(4*t));o('#ffe2aa',-5,-8,9,4,.6);o(gold,0,0,12,6)
  for(let i=-6;i<=6;i+=6)b(ink,i,-5,3,10)
  o(ink,11,-1,5);o(paper,14,-2,1);end()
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
 txt(v[5]?'fragile':'not fragile',0,6,18,110,'#872819',600)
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
  txt('see you in '+months[parts(v[1])[1]-1]+'.',200,394,27,372,paper);end()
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
  for(let i=0;i<3;i++)hit(5.15+i*1.12,[783,587,659][i],.08,.83)
  noise(8.42,.7,0,.21)
 }
 return b
}
let ac,muted=false,asked=false
function hush(){G.close(ac);ac=null;G.loud(false)}
function speaker(s){
 $('#sound').textContent=s|| (muted?'sound off':'sound on')
 $('#sound').setAttribute('aria-pressed',String(!muted))
}
function listen(){
 if(muted||away||ac?.state==='running')return
 let ctx
 function fail(){
  if(ac!==ctx)return
  hush();muted=true;speaker('retry sound')
 }
 try{
  if(ac?.state==='interrupted'||ac?.state==='closed')hush()
  if(asked)G.loud(true)
  ctx=ac=ac||new (window.AudioContext||window.webkitAudioContext)()
  let z=ctx.createBufferSource();z.buffer=ctx.createBuffer(1,1,ctx.sampleRate);z.connect(ctx.destination);z.start()
  ctx.resume().catch(fail)
  setTimeout(()=>{if(ctx.state!=='running')fail()},850)
 }catch{ctx=ac;fail()}
}
function play(kind,len,rate=1){
 if(muted||!ac||away)return
 try{
  let z=ac.createBufferSource();z.buffer=score(kind,len);z.playbackRate.value=rate
  z.connect(ac.destination);z.start();z.onended=()=>z.disconnect()
 }catch{}
}
$('#sound').onclick=()=>{
 muted=!muted;asked=!muted;speaker()
 if(muted)hush();else{listen();play('in',2)}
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
 auto=true;finger=null;wake()
}
function match(){
 if(!job&&state==='saved'&&today()>=v[1]&&!A.children.length)button('open the box',()=>stage('open'))
 if(state==='ready'&&today()<v[1])return stage('wait')
 if(state==='wait'&&today()>=v[1])return stage('ready')
 else if(state==='wait')text(reports[parts(today())[1]-1]+'\n'+packed()+'\nopens '+date(v[1])+'.')
}
function packed(){return 'packed by '+isolate(v[3])+', '+date(v[0])+'.'}
function showNote(){
 let article=$('article'),list=$('fieldset'),key='decorations.',bits=0,h=5381
 for(let ch of G.write(v))h=Math.imul(h,33)^ch.charCodeAt(0)
 key+=h>>>0
 try{bits=Number(localStorage.getItem(key))||0}catch{}
 $('article h2').textContent=v[2];$('#letter').textContent=v[6];$('#signed').textContent=packed()
 list.querySelectorAll('label').forEach(e=>e.remove());list.hidden=!v[7].length
 v[7].forEach((s,i)=>{
  let l=document.createElement('label'),x=document.createElement('input'),n=document.createElement('bdi')
  x.type='checkbox';x.checked=!!(bits&1<<i);n.textContent=s
  x.onchange=()=>{
   bits=x.checked?bits|1<<i:bits&~(1<<i)
   try{localStorage.setItem(key,bits)}catch{}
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
 M.textContent=s==='tape'?'edit':'pack a box'
 $('#sound').hidden=s==='note'||s==='saved'
 let title='',desc='',hint=''
 if(s==='seal'||s==='saved')try{history.replaceState({packed:true},'','/decorations/#'+G.write(v))}catch{}
 if(s==='cover'){
  title='a note in the decorations box'
  hint='write it now. find it when the box comes down.'
  desc='a glass bird, a star and a red bauble in tissue paper. a spider keeps watch.'
  button('pack a box',make,true);button('open a sample',()=>stage('open'))
 }else if(s==='in'){
  desc=title='the note goes in.'
  play('in',2)
 }else if(s==='tape'){
  title='pull the tape across'
  desc='a roll of tape on the left edge of the box. drag it to the right or use the button.'
  button('tape it shut',finishTape,true)
 }else if(s==='seal'){
  desc=title='up the ladder.'
  play('seal',4.6)
 }else if(s==='saved'){
  hush();title='opens '+date(v[1])
  desc='the box is on the shelf. the bulb is off.'
 }else if(s==='wait'){
  title='for '+isolate(v[2])
  desc='a spider on a sealed box between a tent and an exercise bike.'
  button('put it in your calendar',calendar,true)
 }else if(s==='ready'){
  title='for '+isolate(v[2]);hint=packed()
  desc='the box is ready to come down.'
  button('open the box',()=>stage('open'),true)
 }else if(s==='open'){
  title='the box comes down.'
  desc='the tape peels off. tissue paper opens around a glass bird, a bauble marked '+v[0].slice(0,4)+' and a star. there’s a note underneath.'
  listen();play('open',10)
 }else if(s==='note'){hush();showNote()}
 if(s==='in'||s==='open'||s==='seal')button('skip',()=>{hush();stage(s==='open'?'note':s==='seal'?'saved':'tape')})
 $('h1').textContent=title;text(hint);C.setAttribute('aria-label',desc)
 match()
 if(s!=='note'&&s!=='cover'&&s!=='wait')$('#words').focus({preventScroll:true})
 window.scrollTo(0,0);wake()
}
function point(e){
 let r=C.getBoundingClientRect()
 return [(400*(e.clientX-r.left)/r.width-53)/294,450*(e.clientY-r.top)/r.height]
}
let rip=0
C.onpointerdown=e=>{
 if(state!=='tape'||auto||!e.isPrimary||e.button)return
 let [x,y]=point(e)
 if(abs(x-q)>.22||y<62||y>216)return
 finger=e.pointerId;C.setPointerCapture?.(finger);listen()
}
function pull(e){
 if(finger!==e.pointerId||state!=='tape')return
 let x=point(e)[0],n=now(),d=x-q
 if(d<=0)return
 q=K(x)
 if(n-rip>.06){play('rip',.095,min(1.55,.73+d*4));rip=n}
 paint()
 if(q>=.99)stage('seal')
}
C.onpointermove=pull
C.onpointerup=e=>{pull(e);if(e.pointerId===finger)finger=null}
C.onpointercancel=C.onlostpointercapture=e=>{if(e.pointerId===finger)finger=null}
function load(){
 job?.abort();hush();file=null;F.textContent='as a video'
 if(D.open)D.close()
 $('#bad').textContent='';v=sample
 if(location.hash||location.pathname.includes('/you'))try{
  v=check(G.read())
  return stage(history.state?.packed&&!location.pathname.includes('/you')?'saved':today()>=v[1]?'ready':'wait')
 }catch{$('#bad').textContent="part of this link is missing. here's one anyway."}
 stage('cover')
}
function add(){
 let x=document.createElement('input'),n=document.querySelectorAll('#list input').length+1
 x.dir='auto';x.setAttribute('aria-label','don’t forget · '+n)
 if(n===1)x.placeholder='measure the tree BEFORE.'
 $('#list').append(x);$('#add').hidden=n===5
 return x
}
add()
$('#add').onclick=()=>add().focus()
label.onchange=()=>$('#custom').parentElement.hidden=label.selectedIndex!==5
function bounds(){
 let d=today();day.min=d;day.max=yearOn(d)
 if(!day.value||day.value<d)day.value=dec(d)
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
  if(!good(s,n))throw 'please fill this in · up to '+n+' letters'
  return s
 }
 let d=today(),a
 try{
  let to=get($('#to'),24),by=get($('#by'),24),note=get($('#note'),200)
  let lines=[...document.querySelectorAll('#list input')].filter(x=>x.value.trim()).map(x=>get(x,48))
  let mark=label.selectedIndex===5?get($('#custom'),18):label.value
  focus=day
  if(!valid(day.value)||day.value<d||day.value>yearOn(d))throw 'choose a day within the next year.'
  a=check([d,day.value,to,by,mark,+$('#fragile').checked,note,lines])
 }catch(err){
  $('#error').textContent=err||'a little shorter for the link, please.'
  if(err){focus.before($('#error'));focus.focus()}
  else $('form .gold').before($('#error'))
  return
 }
 v=a;file=null;F.textContent='as a video';$('#bad').textContent=''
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
 'SUMMARY:open the decorations box','URL:'+link,'DESCRIPTION:'+link,
 'BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:PT0S','DESCRIPTION:open the decorations box',
 'END:VALARM','END:VEVENT','END:VCALENDAR','']
 let text=event.map(s=>s.match(/.{1,74}/g)?.join('\r\n ')||'').join('\r\n')
 download(new File([text],'decorations.ics',{type:'text/calendar;charset=utf-8'}))
 I.textContent='open decorations.ics and save the event. if it won’t open here, paste this link into your calendar.'
 let copy=document.createElement('button')
 copy.type='button';copy.textContent='show the link'
 copy.onclick=()=>{B.value=link;B.hidden=false;B.focus();B.select();B.setSelectionRange(0,link.length)}
 I.append(copy)
}
$('#calendar').onclick=calendar
$('#send').onclick=()=>{clear();G.send(url(v),{info:I,box:B})}
import('/weightless/movie.js').then(m=>movie=m,()=>movie=false)
F.onclick=async()=>{
 if(job)return job.abort()
 if(file){
  let files=[file]
  try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
  catch(e){if(e.name==='AbortError')return}
  download(file);return
 }
 if(movie===undefined){I.textContent='one second, then try again.';return}
 clear();cancelAnimationFrame(raf)
 let a=v,work=job=new AbortController(),signal=work.signal
 M.disabled=true;A.hidden=true;F.textContent='cancel · 0%'
 try{
  let spec={width:800,height:900,fps:30,sound:score('film',12)}
  if(!movie||!(await movie.canFilm(spec)).ok||signal.aborted)throw 0
  let r=await movie.film({...spec,seconds:12,bitrate:4000000,signal,
   onProgress:p=>{if(!signal.aborted)F.textContent='cancel · '+round(p*100)+'%'},
   draw:(g,u)=>u<2.5?draw(g,a,'in',u,0,true):u<4.8?draw(g,a,'tape',u,(u-2.5)/2.3,true):draw(g,a,'seal',u-4.8,1,true)})
  if(!signal.aborted)file=new File([r.blob],'decorations.mp4',{type:'video/mp4'})
 }catch{if(!signal.aborted)I.textContent='no video this time. the link still works.'}
 finally{
  A.hidden=false;M.disabled=false;job=null;match();F.textContent=file?'send or save':'as a video'
  wake()
 }
}
G.nap(()=>{away=true;finger=null;cancelAnimationFrame(raf);hush()},
 ()=>{away=false;match();wake()})
calm.onchange=()=>{
 if(calm.matches&&auto)stage('saved')
 else if(calm.matches&&['in','seal','open'].includes(state))stage(state)
 else wake()
}
let seen=today()
setInterval(()=>{
 if(!away&&!D.open&&today()!==seen){seen=today();match();paint()}
},1000)
addEventListener('hashchange',load)
load()
document.fonts?.load('500 20px Jost').then(paint,()=>{})
})()