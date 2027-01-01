/* The text everybody sends at the end of an evening, for anybody who’s driving back tonight, taking the last train, or eighteen and fine, honestly. Whoever gets it sees a small house with one lamp on and a cat, an old dog or a goldfish who has decided to wait up, and one very big button: i’m home. It goes back in the same chat as a link, and whoever’s waiting gets the end of the evening: headlights cross the ceiling, the cat stretches all the way to its toes, the lamp goes out, the kettle clicks off, one light upstairs, and that’s everybody in. In between there’s still in traffic, stopped for fries and one more hour, and the cat puts a plate aside. By the phone’s own clock it’s asleep sitting up at two in the morning and would deny it. No map, no alarm, no asking where anybody is, and nobody’s watching: nothing happens unless somebody taps and sends. The names and the note are in the link and nowhere else: pointcast.xyz/textme/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('#maker'),A=$('#actions'),
F=$('#film'),M=$('#make'),I=$('#status'),B=$('#link'),sound=$('#audio'),
calm=matchMedia('(prefers-reduced-motion: reduce)'),now=()=>performance.now()/1000,
{PI,sin,cos,abs,min,max,floor,round}=Math,T=2*PI,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),
ink='#251f35',cream='#fff0cc',gold='#ffbf55',oak='#763938',teal='#216267',
updates=['sigo en el tráfico','paré a comer papas fritas','como una hora más','ya llegué'],
sample=[Date.now(),'jo','sam','aquí se quedó tu bufanda.',0,0],iso=s=>'\u2068'+s+'\u2069',
say=(s,n)=>s.replace(/\{(?:name|reply)\}/,()=>iso(n)),url=a=>location.origin+'/es/textme/you/#'+G.write(a)
let c
function at(x=0,y=0,r=0,s=1,h=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,h)}
function end(){c.restore()}
function fill(f){c.fillStyle=f;c.fill()}
function p(f,d,w){
 let a=new Path2D('M'+d)
 if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(a)}else{c.fillStyle=f;c.fill(a)}
}
function b(f,x,y,w,h,r=0){
 c.beginPath()
 if(r&&c.roundRect)c.roundRect(x,y,w,h,r)
 else c.rect(x,y,w,h)
 fill(f)
}
function o(f,x,y,w,h=w,r=0){c.beginPath();c.ellipse(x,y,w,h,r,0,T);fill(f)}
function grad(y,z,...a){
 let g=c.createLinearGradient(0,y,0,z)
 a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g
}
function glow(x,y,r,f){
 let g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');o(g,x,y,r)
}
function fade(v){at();c.globalAlpha*=K(v)}
function label(s,y,n){
 c.font='500 '+n+'px Jost,system-ui,sans-serif';c.direction=G.way(s)
 c.textAlign='center';c.fillStyle=cream;c.fillText(s,200,y,366)
}
function house(day,up){
 b(grad(0,300,'#10182f','#2e4273','#a78691'),0,0,400,500)
 if(day)b(grad(0,290,'#77aacb','#ffdfb0'),0,0,400,435)
 else{
  for(let i=1;i<52;i++)o('#ffe5bfaa',i*113%400,i*53%163,i%4?.65:1.4)
  glow(65,59,45,'#ffe59e40');o(cream,65,59,16);o('#1b2746',71,54,15)
 }
 for(let j of [0,1]){
  at(j*400,0,0,j?-1:1,1)
  for(let i=0;i<4;i++){
   let y=110+44*sin(i*11+j)
   p('#152643','0 346L'+(8+i*10)+' '+y+'L60 330')
  }
  end()
 }
 b('#402f47',275,53,38,87);b('#914948',275,55,26,75)
 for(let i=0;i<4;i++)b('#4e3045',275,62+12*i,38,2)
 b(ink,269,46,50,12,2);b('#a7796a',269,46,50,4)
 b(grad(144,436,'#243048','#285365','#1d3446'),29,145,342,292)
 for(let i=0;i<21;i++){
  b('#12213777',29,150+14*i,342,3);b('#79919855',29,153+14*i,342,1)
 }
 p(ink,'4 162L200 17L396 162L386 173H14Z')
 at();c.clip(new Path2D('M4 157L200 12L396 157Z'))
 b(grad(10,160,'#557597','#293456','#19253f'),0,0,400,160)
 for(let j=0;j<11;j++)for(let i=-1;i<16;i++){
  let x=i*27+j%2*13,y=10+j*14
  p('#0f1a345e',x+' '+y+'q13 9 27 0v-8',2)
  p('#96aac52b',x+' '+(y+2)+'q13 9 27 0',1)
 }
 end()
 p('#7894aa','7 156L200 13L393 156',4)
 b('#65748c',8,154,384,5,2);b('#0c182f',12,159,376,9)
 p('#15243a','132 148V87L200 32L268 87V148Z')
 p('#406173','138 148V89L200 41L262 89V148Z')
 for(let y=94;y<148;y+=11)b('#13264077',138,y,124,2)
 p(ink,'122 99L200 33L278 99',10);p('#8296a8','122 94L200 28L278 94',3)
 b('#17253b',163,66,74,82,30);b('#162239',163,105,74,43)
 b('#b77c5f',168,71,64,72,26);b('#b77c5f',168,106,64,37)
 b('#253450',172,75,56,64,24);b('#253450',172,103,56,36)
 fade(up);glow(200,111,100,'#ff9e45aa')
 b(grad(75,130,'#ff9946','#fff1ad'),172,75,56,64,24);b('#ffefac',172,103,56,36);end()
 b(ink,198,74,4,67);b(ink,170,105,60,4);b('#ab7157',157,141,86,6,2)
}
function lamp(t){
 o(oak,107,351,24,6);o(gold,107,348,19,3)
 b(ink,104,263,6,85);b('#efa04a',105,263,2,79)
 o('#9c4b39',107,322,10,16);o(gold,105,315,6,5)
 p(oak,'132 267v42',1.4);o(gold,132,310,3)
 o(gold,107,226,5)
 p('#8c4333','80 229H134L151 284H63Z')
 p(grad(227,283,'#ffad40','#fff7aa'),'82 229H132L149 282H65Z')
 for(let i=-3;i<=3;i++)p('#ce6c343c',(107+i*7)+' 231L'+(107+i*11)+' 280',3)
 o('#fff8c1',107,282,42,6);b(cream,82,229,50,2)
 glow(107,279,88,'#fff08d99')
 for(let i=0;i<2;i++)p('#fff4c577',(111+i*7)+' 356q'+(8*sin(t*2+i))+' -8 0 -16t2 -13',2)
 o(oak,91,365,11);o('#ec9656',91,365,7)
 b('#ae3b32',95,352,32,27,7);o(cream,111,353,16,4);o('#693635',111,354,13,2.7)
 p(cream,'111 373Q99 364 106 362Q109 361 111 365Q116 358 118 365Q119 368 111 373')
}
function kettle(t,f){
 b(oak,262,302,93,9,3)
 p(ink,'286 284Q288 245 314 269L317 289',5)
 p(teal,'290 287L270 273H264L286 299H318Q320 271 297 277Z')
 b('#388083',285,280,34,19,6);b(cream,287,285,3,11,2)
 b(ink,289,276,24,5,3);o(ink,301,273,4)
 o(f>=5.65?ink:'#ff5421',305,294,2)
 if(f<5.65)p('#fff6cf88','267 269q'+(sin(3*t)*9)+' -9 0 -17t-2 -16',2)
}
function face(dog,shut,prick,look){
 let fur=dog?'#b56940':'#ed8031',stripe=dog?'#703836':'#b74720'
 for(let j of [-1,1]){
  at(j*23,-16,j*(.28-.34*prick),j,1)
  if(dog)o('#62353a',11,15,13,29,-.14)
  else{
   p(ink,'-22 -1L7 -30Q13 -35 13 -24L14 15Z')
   p(fur,'-21 0L8 -28Q11 -31 11 -23L13 14Z')
   p('#a44037','-7 -8L7 -21L9 4Z')
  }
  end()
 }
 o(ink,0,1,37,30);o(fur,0,0,35.5,29)
 if(!dog)for(let j of [-1,0,1])p(stripe,(j*12-4)+' -27q4 25 8 0')
 else{o(stripe,-17,-2,14,19);o(cream,0,-10,6,16)}
 at(look*6,0)
 for(let j of [-1,1]){
  at(j*15,0,0,j,1)
  if(!dog)for(let y of [-7,1])p(stripe,'19 '+y+'l-11 4 10 1')
  if(shut)p(ink,'-6 0Q0 6 6 -1',2.8)
  else{
   o('#ffdf86',0,0,7,8);o(ink,j*look*2,-prick,5.6,7)
   o('#fff9cf',j*(look*2-2),-3-prick,2)
  }
  if(dog)o('#ebc699',0,-12,6,2,-.16)
  else o('#cc472e',1,9,6,2)
  o(dog?'#f2dabb':cream,-7,14,dog?15:12,dog?13:10)
  if(!dog)for(let y of [-1,1])p('#fff5d8','2 '+(13+y*3)+'l22 '+(y*4),1.2)
  end()
 }
 o(ink,0,10,dog?8:4,dog?6:3)
 o('#f6b7a0',-1,9,2,1)
 p(ink,'0 12v4q-4 5 -8 1M0 16q4 5 8 1',1.6)
 end()
}
function pet(a,t,f,late,bed){
 let dog=a[4]==1,fish=a[4]==2,s=E((f-2.15)/1.45),down=E((f-4.1)/1.65),
 perk=E((f-1)/.55),look=perk-2*E((f-3.45)/.6),nod=!perk&&(late||dog||t%5>4.79),
 fur=dog?'#a35534':'#ea782b',wake=f<0?0:perk
 if(bed&&!fish){
  at(205,349,-.1);b('#71334a',-66,-39,132,66,24)
  b('#d96150',-65,-44,130,67,22)
  for(let j=-2;j<=2;j++)o('#ffe2a2',j*23,-29,3)
  end()
 }
 if(fish){
  o('#254353',202,371,53,8)
  o('#a6f6ff99',202,328,60,49)
  o('#2d9da9cb',202,335,57,40)
  o('#80dee0',202,301,44,6)
  for(let i=0;i<17;i++)o(i%2?gold:oak,163+i*5,368-abs(i-8)*1.4,6,4)
  for(let i=0;i<3;i++)o(cream,236+sin(t*2+i)*5,354-(t*12+i*16)%48,2)
  at(201+14*sin(t*.9)+15*sin(T*s),329+4*sin(2*t)-13*sin(PI*s)+23*down,.14*sin(t*2),1-.3*down)
  p('#dc5522','-12 0Q-44 -34 -33 1Q-43 28 -12 0')
  o('#ffc347',-4,-11,9,9);o('#fc7319',0,0,23,16);o('#ffbd4e',1,6,17,9)
  o(cream,11,-4,7);o(ink,13,-4,4);o(cream,14,-5,1.4);o('#be4024',22,3,2)
  end()
  for(let i=-1;i<=1;i++)o('#165961',174+9*i,349,5,18,i*.49)
  p('#fff5dfbb','153 317q-5 18 4 26M244 312q8 8 6 13',4)
  o(cream,202,285,38,6);o('#88563b',202,285,33,3)
  return
 }
 at(201+22*s-34*down,333+106*down-8*sin(PI*down))
 at(28,14,-.2-s*.57+.08*sin(t*2),1,1+.94*s)
 p(ink,'0 0Q55 23 38 -30',17);p(fur,'0 0Q55 23 38 -30',14)
 p(cream,'40 -21L38 -30',14);end()
 o(ink,1,2,45+8*s,44);o(fur,1,2,43+8*s,42)
 o('#ffe2ad',-6,10,28,31)
 for(let j of [-1,1]){
  let x=j*18-70*s
  p(ink,(j*17-11*s)+' 5L'+x+' 37',19)
  p(fur,(j*17-11*s)+' 5L'+x+' 37',16)
 }
 at(-46*s+look*6,-39+38*s+((late||dog)&&!wake?15:0)+1.3*sin(t*2)-7*perk,.06*sin(t)+(nod?.16:0)-.15*s)
 face(dog,nod||s>.5&&down<.1,perk,look);end()
 end()
 let high=(a[5]==3?21*E(t/1.9):0)+(late?7:0)
 at(200,350+25*s-high*(1-s))
 p('#123e55','-53 -6Q0 12 52 -6L65 61H-70Z')
 p('#258487','-53 -10Q0 8 52 -10L65 58H-70Z')
 for(let j=-4;j<=4;j++)p('#ffdd903e',(j*13)+' 4l-4 43',4)
 p('#8ed2b6','-53 -8Q0 10 52 -8',7)
 for(let j=-3;j<=3;j++)p('#ffd27a',(16*j)+' 15l2 4 4 2 -4 1 -2 5 -1 -5 -5 -1 5 -2Z')
 end()
 if(down<.7)for(let j of [-1,1]){
  at(201+18*j-48*s,371+60*down)
  o(ink,0,1,13,7);o(cream,0,0,12,7)
  for(let x of [-4,3])lToe(x)
  end()
 }
 function lToe(x){p('#cc885b',x+' 3v3',1)}
}
function book(a,t){
 at(a[5]==2?275:291,370,0,.85)
 if(a[5]==2){
  o(cream,0,0,59,10);o(oak,0,-2,51,6)
  for(let i=-4;i<=4;i++)b(gold,i*6,-16-i%3*2,7,14,2)
  at(0,-90*(1-E(t/2)))
  o(ink,0,-33,6);p(ink,'-47 -3C-44 -46 43 -46 47 -3Z')
  p('#86aca5','-45 -4C-40 -44 39 -44 45 -4Z');b(cream,-47,-6,94,5,2)
  p(cream,'-29 -13q2 -7 11 -11',3);end()
 }else{
  p('#6a2c31','-43 -14L0 -6L45 -16V4L0 10L-43 5Z')
  for(let j of [-1,1]){
   at(0,0,0,j,1);p(cream,'0 -9Q19 -22 42 -17V0Q18 -4 0 6Z')
   for(let i=0;i<3;i++)p('#a87e59','6 '+(-7+i*4)+'q11 -5 28 -4',1)
   end()
  }
  if(a[5]==1&&t<2){
   let u=PI*E(t/2)
   p('#ffedbb','0 4l'+(41*cos(u))+' '+(-5-34*sin(u))+'v-13L0 -9Z')
  }
  p('#a63530','12 -5v21l3 -3 3 2v-21Z')
 }
 end()
}
function room(a,t,f,light,day,late,bed){
 b(ink,37,170,326,222,6);b('#9e5f49',42,175,316,211)
 at();b(grad(181,383,'#ffcf79','#ce6943','#723443'),49,182,302,199);c.clip()
 for(let i=0;i<132;i++){
  let x=i%15*22+51,y=floor(i/15)*23+185
  o('#8f403344',x,y,2,4,.6);o('#ffefac40',x+5,y,2,4,-.6)
 }
 p('#ffc465','40 182H360L323 208H76Z')
 o('#ffeb93',123,191,103,15);o('#fff9bf',120,191,68,9)
 p('#ffea9d66','79 228L66 198H180L134 228')
 glow(110,231,130,'#ffdd6599')
 b(oak,213,219,45,42,2);b(cream,217,223,37,34);b('#528292',220,226,31,27)
 o(gold,240,234,5);p(teal,'220 253V244L230 235L251 253Z')
 b('#884734',50,347,300,45);b('#b66738',50,346,300,4)
 kettle(t,f);lamp(t)
 pet(a,t,f,late,bed);book(a,t)
 for(let j of [-1,1]){
  at(200,180,0,j,1)
  p('#832e3a','152 0H62Q78 60 128 119L99 211H153Z')
  for(let i=0;i<4;i++)p(i%2?'#ba4844':'#e96b45',(68+i*20)+' 0Q'+(89+i*15)+' 56 132 119L'+(104+i*12)+' 208',10)
  p('#ffb671','62 0Q78 60 128 119L99 211',3)
  p(gold,'123 119L152 124',6);p(gold,'124 119l-5 21',2);o(gold,119,142,4,6)
  end()
 }
 fade(1-light);b(day?'#70648155':'#101d39ed',48,180,307,205);end()
 if(f>=0&&f<2.7){
  let u=E((f-.24)/2.4)
  fade(.8*sin(u*PI));at(-145+u*661,188,-.04)
  o('#fffbd5',0,0,126,11);p('#fffbd575','-104 0L-24 0L194 215H167Z');end();end()
 }
 p('#f3f7ff15','60 178H129L51 308V198ZM145 178H159L50 359V336Z')
 for(let i=0;i<50;i++){
  let x=53+i*73%293,y=182+(i*23+t*(i%4?2:43))%210
  o('#fffade66',x,y,1,1.8);o('#ffffff55',x,y-4,.55,5)
 }
 end()
 b('#18253c',46,179,308,5);b('#4f3440',46,194,308,6)
 for(let x of [83,156,229,302])b('#4f3440',x,180,5,16)
 b(ink,28,379,344,19,4);b('#a86953',27,379,346,9,2)
 b(light>.5?gold:'#678193',27,379,346,3)
}
function street(t,light,day){
 b(grad(416,500,day?'#506c80':'#203351','#10182f'),0,419,400,81)
 b('#14243a',0,415,400,8)
 for(let i=0;i<90;i++){
  let x=i*137%380,y=424+i*17%67
  fade((491-y)/74)
  b(i%3?'#9bc8f630':'#badfff44',x+3*sin(t+i),y,6+i%29,1)
  if(i%2){fade(light);b(i%3?'#ffb4549c':'#ffc97755',90+x*.54+6*sin(t+i),y,6+i%38,2);end()}
  end()
 }
 for(let i=0;i<7;i++){
  let u=(i*.37+t*.81)%1
  fade(.44*(1-u));o('#b3dcff',35+i*51,433+i*13%36,15*u,3*u)
  o('#273853',35+i*51,433+i*13%36,13*u,2*u);end()
 }
 for(let j of [0,1]){
  at(400*j,420,0,j?-1:1,1)
  for(let i=0;i<14;i++){
   let x=i*31%86,y=-116+.94*x+23*sin(7*i)
   p('#102139',x+' '+y+'L13 8',4)
   o(['#13263b','#1b4252','#295364'][i%3],x,y,12,26,.7+sin(i))
   if(i%3==0)o('#c67552',x,y-9,3)
  }
  o('#101c34',23,-2,92,15);end()
 }
 for(let i=0;i<109;i++){
  let y=(i*127+t*(175+13*(i%9)))%540-30
  if(y<25||y>446)continue
  let x=i*113%421-y*.07
  p('#c4e1ff33',x+' '+y+'l-1 10',.85)
 }
}
function timeOf(a){
 let d=new Date(),start=new Date(a[0]),h=d.getHours()
 start.setHours(start.getHours()<6?6:30,0,0,0)
 return [d>=start,h>=2&&h<6,d-a[0]>=3600000]
}
function draw(ctx,a,t,film=false){
 let f=a[5]==4?t:-1,[day,late,bed]=film?[false,false,false]:timeOf(a)
 if(f>=0)day=false
 let light=1-E((f-5.98)/.55),up=E((f-6.74)/.5)*(1-E((f-9.08)/.82))
 c=ctx;at(0,0,0,c.canvas.width/400);c.lineCap=c.lineJoin='round'
 house(day,up);room(a,t,f,light,day,late,bed);street(t,light,day)
 if(film){
  b('#10182ff0',0,420,400,80)
  let first=a[1]?say('{name} te dejó una luz encendida.',a[1]):'te dejé una luz encendida.'
  label(t<5.9?first:say('buenas noches, {name}.',a[2]),444,20)
  let rows=G.fold(t<5.9?a[3]||'el libro sigue en la primera página.':'avísame cuando llegues.',31,2)
  rows.forEach((s,i)=>label(s,476+18*i-9*(rows.length-1),17))
 }
 end()
}
function score(home,hz=48000){
 let a=new AudioBuffer({sampleRate:hz,length:hz*10,numberOfChannels:1}),x=a.getChannelData(0),low=0
 for(let i=0;i<x.length;i++){
  let t=i/hz,n=Math.random()-.5
  low+=.045*(n-low)
  let rain=.004*n+low*(.14+(home?.54*sin(PI*K((t-.3)/2.4))**2:0))
  x[i]=rain*(home?E(t*4)*(1-E((t-7)/2.6)):E(min(t,10-t)*20))
 }
 function note(start,f,len,v,bend=0){
  for(let j=0;j<hz*len;j++){
   let t=j/hz,u=t/len
   x[round(start*hz)+j]+=v*E(t*100)*(1-u)**2*sin(T*f*t*(1+u*bend))
  }
 }
 if(home){
  note(4.9,139,.19,.069,-.1);note(5.04,114,.23,.08,-.1)
  for(let t of [5.65,6.21,9.13]){note(t,820,.05,.018);note(t+.015,386,.085,.036)}
  for(let f of [196,294,392])note(7.38,f,2.4,.014)
 }
 return a
}
let a=sample,backup,mode='sample',t=0,prev=0,frame,timer,away=false,job,movie,file,ac,on=false
const ending=()=>a[5]==4,live=()=>!away&&!D.open&&!job&&(!ending()||t<10)
function quiet(){G.close(ac);ac=null;G.loud(false)}
function icon(){
 sound.setAttribute('aria-pressed',String(on))
 $('#waves').setAttribute('d',on?'M16 9Q19 12 16 15M19 6Q25 12 19 18':'M16 9L22 15M22 9L16 15')
}
function listen(){
 if(!on||!live())return
 quiet();let ctx
 function failed(){
  if(!on||ac!==ctx)return
  quiet();on=false;icon();$('#earNote').textContent='aún no se oye. toca el altavoz para volver a intentarlo.'
 }
 try{
  G.loud(true)
  ctx=ac=new (window.AudioContext||window.webkitAudioContext)()
  let s=ctx.createBufferSource()
  ctx.resume().catch(failed)
  s.buffer=score(ending());s.loop=!ending();s.connect(ctx.destination);s.start(0,ending()?t:0)
  setTimeout(()=>{if(ctx.state!='running')failed()},900)
  let ran=ctx.state=='running'
  ctx.onstatechange=()=>{
   if(ctx.state=='running')ran=true
   else if(ran&&!document.hidden)failed()
  }
 }catch{ctx=ac;failed()}
}
sound.onclick=()=>{
 $('#earNote').textContent=''
 on=!on;icon()
 if(on&&ending()&&t>=10)return replay()
 if(on)listen();else quiet()
}
function replay(){
 return enter(a,mode)
}
function words(){
 let [,who,name,note,k,r]=a,[day,late,bed]=timeOf(a)
 let title=who?say('{name} te dejó una luz encendida.',who):say('{name}, te dejé una luz encendida.',name)
 let detail=note,hint='',desc=['un gato con una manta, una taza y un libro abierto.','un perro viejito duerme junto a la ventana.','un pececito dorado mira la calle.'][k]
 if(mode=='sample'){
  title='avísame cuando llegues.'
  detail='una luz encendida. un gato que te espera.'
 }else if(r==4){
  title=say(mode=='reply'?'{name} ya llegó a casa.':'vista previa · {name} ya llegó a casa.',name)
  detail=''
  hint=t>=10||calm.matches?'buenas noches.':''
  desc=[
   'la luz de unos faros recorre el techo. el gato se estira y baja de la ventana.',
   'el perro se despierta, se estira y se baja.',
   'el pececito da una vuelta en la pecera.'
  ][k]+' la tetera hace clic y se apaga. se apaga la lámpara. una luz arriba y luego, todo a oscuras.'
 }else{
  if(day){
   title='luz de la mañana en la ventana.'
   desc='luz de la mañana. '+desc
  }else if(late&&!k){
   desc='el gato duerme sentado.'
  }
  if(bed&&k!=2)desc+=' ya sacaron el cojín bueno.'
  if(r){
   title=say(['','{name} escribió «sigo en el tráfico».','{name} escribió «paré a comer papas fritas».','{name} escribió «como una hora más».'][r],name)
   detail=['','queda libro para rato.','un plato calentito, por si acaso.',k==2?'pues otra vuelta.':'aquí debajo cabe alguien más.'][r]
   if(r==2)desc=['un gato junto a la ventana.','un perro viejito junto a la ventana.','un pececito dorado junto a la ventana.'][k]
   desc+=' '+['','se pasa una página.','tapan un plato de papas fritas.',k==2?'sube una burbuja.':'la manta sube un poquito.'][r]
  }else if(mode=='sent'){
   title=say('una luz para {name}.',name)
   detail='su respuesta llegará al chat. ábrela ahí.'
  }
  if(mode=='try')hint='solo es una prueba. no se envía nada.'
 }
 let set=(x,s)=>{if(x.textContent!==s)x.textContent=s}
 set($('h1'),title);set($('#note'),detail);set($('#hint'),hint)
 C.setAttribute('aria-label',desc)
 sound.setAttribute('aria-label',ending()&&t>=10?'repetir con sonido':'sonido')
}
function paint(){draw(C.getContext('2d'),a,calm.matches?ending()?10:3:t)}
function stop(){cancelAnimationFrame(frame);clearTimeout(timer);quiet()}
function tick(){
 if(!live())return
 let n=now()
 if(n-prev>=.033){
  t+=ac?n-prev:min(.15,n-prev);prev=n
  if(ending()&&t>=10){
   t=10;stop();on=false;icon();words()
   if(mode=='reply')btn('otra vez',replay,'otra vez')
  }
  if(!calm.matches)paint()
 }
 if(live()&&(!calm.matches||ending()))frame=requestAnimationFrame(tick)
}
function minute(){
 if(!live()||ending())return
 timer=setTimeout(wake,60000-Date.now()%60000+50)
}
function fitButton(){
 let m=$('main'),x=$('#arrive')
 m.classList.remove('tight','short')
 if(!x)return
 let low=()=>x.getBoundingClientRect().bottom+scrollY>innerHeight-12
 if(low())m.classList.add('tight')
 if(low())m.classList.add('short')
}
addEventListener('resize',fitButton)
function wake(){
 cancelAnimationFrame(frame);clearTimeout(timer)
 if(away||job||D.open)return
 if(calm.matches&&ending()&&!on)t=10
 words();fitButton();paint();minute()
 prev=now();tick()
}
function clear(){
 backup?.remove();backup=null
 I.textContent='';B.hidden=true;B.value='';B.setAttribute('aria-label','copiar enlace')
}
function btn(s,fn,cls=''){
 let x=document.createElement('button');x.type='button';x.className=cls
 x.textContent=s;x.onclick=fn;A.append(x);return x
}
function enter(value,state){
 stop();clear();a=value;mode=state;t=0
 $('main').classList.toggle('home',ending())
 if(ending())$('main').prepend($('#words'))
 else $('section').insertBefore($('#words'),$('#road'))
 $('#earNote').textContent=''
 A.replaceChildren()
 M.hidden=mode=='sample';M.textContent=mode=='try'?'editar':'haz uno'
 $('#road').hidden=mode!='travel'&&!(mode=='try'&&!a[5])
 if(mode=='sample'){
  btn('haz uno',make,'dorado')
  btn('ver el final',()=>enter([...sample.slice(0,5),4],'demo'))
 }else if(mode=='demo')btn('volver',()=>enter(sample,'sample'))
 else if(mode=='travel'||mode=='try'&&!a[5]){
  btn(updates[3],()=>reply(4),'dorado').id='arrive'
  if(mode=='travel'){
   let help=document.createElement('p')
   help.id='how';help.setAttribute('role','status')
   help.textContent=navigator.share?'toca y elige el mismo chat.':'toca para copiar. luego pega el mensaje en el mismo chat.'
   A.append(help);$('#arrive').setAttribute('aria-describedby','road how')
  }
  let options=document.createElement('details'),more=document.createElement('summary'),row=document.createElement('div')
  more.textContent='avisar cómo voy'
  row.className='options';options.append(more,row);A.append(options)
  for(let j=1;j<=3;j++)row.append(btn(updates[j-1],()=>reply(j),'update'))
  options.ontoggle=()=>{if(options.open)options.scrollIntoView({block:'nearest'})}
 }else if(mode=='try')btn('volver',()=>enter([...a.slice(0,5),0],'try'))
 else if(mode=='sent')btn('compartir enlace',()=>post(a))
 wake();listen()
}
function post(x){
 clear();G.send(url(x),{info:I,box:B})
}
async function reply(r){
 let next=[a[0],'',a[2],'',a[4],r]
 if(mode=='try')return enter([...a.slice(0,5),r],'try')
 clear()
 let text=updates[r-1],link=url(next),message=text+' '+link
 let help=$('#how'),options=A.querySelector('details')
 options.open=false
 let copy=btn(say('copiar «{reply}»',text),copyIt)
 help.after(copy)
 help.textContent='elige el mismo chat.'
 let current=()=>copy.isConnected&&copy===backup
 backup=copy
 async function copyIt(){
  if(!current())return
  try{
   await navigator.clipboard.writeText(message)
   if(current()){
    help.textContent=say('copiaste «{reply}». pégalo en el mismo chat.',text)
    copy.hidden=true;B.hidden=true
   }
  }catch{
   if(!current())return
   help.textContent='mantén presionado para copiar y pega en el mismo chat.'
   B.value=message;B.hidden=false;B.setAttribute('aria-label','respuesta y enlace')
   B.focus();B.select();B.setSelectionRange(0,message.length)
   B.scrollIntoView({block:'nearest'})
  }
 }
 if(!navigator.share)return copyIt()
 try{
  await navigator.share({text,url:link})
  if(current())help.textContent='si ya está en el chat, no hace falta nada más.'
 }catch{
  if(current())help.textContent='copia y pega en el chat.'
 }
}
function check(x){
 if(!Array.isArray(x)||x.length!=6||!Number.isSafeInteger(x[0])||x[0]<1||x[0]>Date.now()+86400000||
 ![0,1,2].includes(x[4])||![0,1,2,3,4].includes(x[5]))throw 0
 for(let i=1;i<=3;i++){
  let s=x[i],n=i==3?60:14
  if(s===''&&i!=2)continue
  if(typeof s!='string'||s.length>1024||s!==s.trim()||!/[^\p{C}\p{Z}\p{M}]/u.test(s)||
   /[\x00-\x1f\x7f\u2028\u2029\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s)||G.letters(s).length>n)throw i
 }
 if(G.write(x).length>4000)throw 0
 return x
}
function load(){
 $('#bad').textContent=''
 if(location.hash||location.pathname.includes('/you'))try{
  let x=check(G.read())
  return enter(x,x[5]?'reply':'travel')
 }catch{$('#bad').textContent="falta parte del enlace. aquí tienes un ejemplo."}
 enter(sample,'sample')
}
let sent,leave
const fields=[$('#wait'),$('#away'),$('#line')],foot=$('footer')
function draft(){
 if(!$('form').reportValidity())return
 let x=[Date.now(),...fields.map(v=>v.value.trim()),[...D.querySelectorAll('input[type=radio]')].findIndex(v=>v.checked),0]
 try{return check(x)}catch(i){
  I.textContent=i==3?'una línea de hasta 60 letras, por favor.':i?'un nombre de hasta 14 letras, por favor.':'un poco más corto para que quepa en el enlace.'
  if(i){
   let field=fields[i-1]
   if(i!=2)$('form details').open=true
   field.setCustomValidity(I.textContent)
   field.focus();field.reportValidity()
   field.setCustomValidity('')
  }
 }
}
function fresh(){clear();file=null;F.textContent='en video'}
function make(){
 stop();on=false;icon();fresh();sent=leave=null
 D.append(foot);D.showModal();D.scrollTop=0
}
M.onclick=make
G.fit(D)
$('form details').addEventListener('toggle',()=>{
 if(D.open){
  let v=window.visualViewport
  if(v&&v.scale<=1.05)D.style.setProperty('--vt',v.offsetTop+max(12,(v.height-D.offsetHeight)/2)+'px')
 }
})
$('#back').onclick=()=>D.close()
D.onclose=()=>{
 job?.abort();document.body.append(foot);fresh()
 if(leave||sent){
  $('#bad').textContent=''
  enter(leave||sent,leave?'try':'sent')
  $('#words').focus({preventScroll:true})
 }else wake()
}
$('#preview').onclick=()=>{leave=draft();if(leave)D.close()}
$('form').oninput=()=>{sent=null;fresh()}
$('form').onsubmit=e=>{
 e.preventDefault();if(job)return
 let x=draft()
 if(!x)return
 sent=sent&&sent.slice(1).every((v,i)=>v===x[i+1])?sent:x
 document.activeElement?.blur()
 post(sent)
}
import('/weightless/movie.js').then(m=>movie=m,()=>movie=false)
F.onclick=async()=>{
 if(job)return
 if(file){
  let files=[file]
  try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
  catch(e){if(e.name=='AbortError')return}
  let b=document.createElement('a')
  b.href=URL.createObjectURL(file);b.download=file.name;b.click()
  setTimeout(()=>URL.revokeObjectURL(b.href),60000)
  I.textContent='si no se guardó el video, abre el enlace en tu navegador.'
  return
 }
 let x=draft();if(!x)return
 if(!movie)return I.textContent=movie===false?'aquí no se puede hacer el video. prueba con el enlace.':'espera un momento y vuelve a intentarlo.'
 x[5]=4;fresh()
 let work=job=new AbortController(),size={width:800,height:1000,fps:30}
 let controls=D.querySelectorAll('input,button:not(#back)')
 controls.forEach(v=>v.disabled=true);F.textContent='0%'
 try{
  let sound=score(true)
  if(!(await movie.canFilm({...size,sound})).ok||work.signal.aborted)throw 0
  let result=await movie.film({...size,sound,seconds:10,signal:work.signal,
   draw:(ctx,t)=>draw(ctx,x,t,true),onProgress:p=>{if(!work.signal.aborted)F.textContent=round(100*p)+'%'}})
  if(work.signal.aborted)throw 0
  file=new File([result.blob],'home.mp4',{type:'video/mp4'})
  F.textContent='enviar o guardar'
 }catch{
  F.textContent='en video'
  if(!work.signal.aborted)I.textContent='esta vez no salió el video. prueba con el enlace.'
 }finally{
  job=null;controls.forEach(v=>v.disabled=false)
  if(D.open)F.focus();else wake()
 }
}
window.TEXTME={seconds:10,sound:()=>score(true),draw:(ctx,t)=>{
 if(ctx.canvas.width<=ctx.canvas.height)return draw(ctx,[...sample.slice(0,5),4],t,true)
 // the picture on the link: the window, close up
 at.call?.();c=ctx;at(0,0,0,c.canvas.width/400);at(0,-168,0,1);c.lineCap=c.lineJoin='round';house(false,0);room(sample,t,-1,1,false,false,false);street(t,1,false);end();end()
}}
G.nap(()=>{away=true;stop();on=false;icon()},()=>{away=false;wake()})
if(calm.addEventListener)calm.addEventListener('change',wake)
else calm.addListener?.(wake)
addEventListener('hashchange',()=>location.reload())
document.fonts?.load('500 20px Jost').then(wake,()=>{})
load()
})()
