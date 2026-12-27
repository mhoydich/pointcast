/* For the first of every month. An old bit of luck, mostly in America and Britain: before you say anything else, you say rabbit rabbit. Somebody sends two rabbits on a back step, and what the other person gets depends on their own clock. On the first they tap one, and then the other, and both words get said. Before it the rabbits are asleep, and a file made on the phone puts the first of every month in a calendar. After it, last thing at night, there is a second way of doing it, backwards. Every month has its own morning, its own prop and its own small good thing. The names, the line and the minute somebody said it are in the link and nowhere else, and nothing bad ever happens to anybody who forgot: pointcast.xyz/rabbit/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('#desk'),F=$('#film'),
A=$('#actions'),I=$('#status'),B=$('#link'),L=$('#letter'),S=$('#sound'),Y=$('#say'),
paws=[$('#left'),$('#right')],fields=[...D.querySelectorAll('input,textarea')],
calm=matchMedia('(prefers-reduced-motion: reduce)'),{PI,sin,cos,floor,min,max,abs}=Math,
E=x=>(x=min(1,max(0,x)),x*x*(3-2*x)),now=()=>performance.now()/1000,
lang=document.documentElement.lang||'en-US',es=/^es/i.test(lang),
months=['1 de enero','1 de febrero','1 de marzo','1 de abril','1 de mayo','1 de junio','1 de julio','1 de agosto','1 de septiembre','1 de octubre','1 de noviembre','1 de diciembre'],
lines=[
['un solo gorrito para los dos.','con la escoba te abrieron un caminito entre el confeti.'],
['un sobre. dos narices.','carta para ti. los dos firmaron con la misma pata.'],
['que no se te vuelen las orejas.','el viento hizo girar el molinito para ti.'],
['una taza en el escalón.','cayó una gota. salió un arcoíris entero.'],
['una maceta con tierra de la buena.','mira lo que había. un trébol de cuatro hojas.'],
['una fresa. con escolta.','otra. asunto resuelto.'],
['una orquesta diminuta.','una campana. los dos quieren dirigir.'],
['un barco de papel.','cruzó el platito de punta a punta.'],
['un lápiz recién afilado.','una estrellita para ti. a lápiz. de las que no se borran.'],
['una llave. ni idea de qué abre.','ah. la luna.'],
['un carrete de hilo dorado.','un lazo. lo deshicieron dos veces para que quedara parejo.'],
['quedó una luz encendida.','ya se encendió toda la calle.']
],
word='rabbit',reverse='tibbar',title='rabbit rabbit',
fill=(s,o)=>s.replace(/\{(\w+)\}/g,(_,k)=>o[k]),
month=d=>d.getFullYear()*12+d.getMonth(),
target=d=>month(d)+(d.getDate()!==1),
first=m=>months[m%12],
lucky=m=>fill('buena suerte hasta el {date}.',{date:first(m+1)}),
stamp=d=>[floor(+d/60000),d.getTimezoneOffset()],
local=p=>new Date((p[0]-p[1])*60000),
iso=d=>d.toISOString().replace(/[-:]/g,'').slice(0,15),
pad=n=>String(n).padStart(2,'0'),isolate=s=>'\u2068'+s+'\u2069',
validText=(s,n)=>typeof s==='string'&&s.length<=800&&s===s.trim()&&
 (!s||/[^\s\p{Cf}\p{M}]/u.test(s))&&
 !/[\p{Cc}\u2028-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s)&&G.letters(s).length<=n,
validStamp=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isInteger)&&p[0]>=0&&p[0]<4223371680&&abs(p[1])<=840

function valid(v){
 if(!Array.isArray(v)||v.length!==6)return false
 let [a,b,s,m,p,q]=v
 if(!validText(a,14)||!validText(b,14)||!validText(s,60)||!validStamp(p))return false
 if(q!==null&&!validStamp(q)&&!(Array.isArray(q)&&q.length===2&&validStamp(q[0])&&(q[1]===null||validStamp(q[1]))))return false
 let d=local(p),j=d.getUTCFullYear()*12+d.getUTCMonth()
 return (m===j||m===j+1)&&G.write(v).length<=4096
}
function clock(p){
 let s=new Intl.DateTimeFormat(lang,{hour:'numeric',minute:'2-digit',timeZone:'UTC'}).format(local(p)).toLowerCase()
 if(new Date(p[0]*60000).getTimezoneOffset()===p[1])return s
 let z=abs(p[1])
 return s+' UTC'+(p[1]>0?'−':'+')+pad(floor(z/60))+':'+pad(z%60)
}
function address(v){
 return [v[0]&&fill('para {name}',{name:isolate(v[0])}),v[2],v[1]&&fill('de {name}',{name:isolate(v[1])})].filter(Boolean)
}

const cream='#fff7dc',ink='#24304a',pink='#db6653',gold='#ffcb5e',leaf='#3a8671',
sky=/*as is*/['566495 ffb598','8870a4 ffc7ba','417eaa ffd397','669cb0 ffeab1','65a7ae ffd39b','298ba0 ffcb92','4279ac ffbf83','745d99 f7a680','786d97 f9d471','685e90 ef9171','536488 f5bb81','465182 f0a79c']/*to here*/
let c
function at(x=0,y=0,r=0,z=1){c.save();c.translate(x,y);c.rotate(r);c.scale(z,z)}
function pop(){c.restore()}
function b(f,x,y,w,h){c.fillStyle=f;c.fillRect(x,y,w,h)}
function o(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,7);c.fill()}
function p(f,d,w){
 let a=new Path2D('M'+d)
 if(w){c.lineWidth=w;c.strokeStyle=f;c.stroke(a)}else{c.fillStyle=f;c.fill(a)}
}
function g(y,h,...a){
 let v=c.createLinearGradient(0,y,0,h)
 a.forEach((f,j)=>v.addColorStop(j/(a.length-1),f));return v
}
function glow(x,y,r){
 let a=c.createRadialGradient(x,y,0,x,y,r)
 a.addColorStop(0,'#ffe499bc');a.addColorStop(1,'#ffdb6900');o(a,x,y,r)
}
function txt(s,x,y,n,w,f=ink,serif=false){
 c.font=serif?'italic bold '+n+'px Georgia,serif':'500 '+n+'px Jost,system-ui,sans-serif'
 c.direction=G.way(s);c.textAlign='center';c.fillStyle=f;c.fillText(s,x,y,w)
}
function star(x,y,r){
 at(x,y,0,r);p(cream,'0 -1Q0 0 .8 0Q0 0 0 1Q0 0 -.8 0Q0 0 0 -1');pop()
}

function garden(m,t,night,a){
 let [u,v]=sky[m].split(' '),sun=181+26*sin(m*3)
 b(night?g(0,286,'#151e43','#514b81','#bd7892'):g(0,235,'#'+u,'#'+v,'#ffe497'),0,0,400,400)
 for(let i=0;i<42;i++)star(i*137%400,7+i*67%154,i%7?.9:3)
 glow(sun,139,97);o(cream,sun,139,34)
 if(night)o('#494579',sun+13,129,32)
 for(let j=0;j<8;j++)o('#fff4d637',(j*127+t*(m===2?14:2))%490-45,76+j*16,40,2)
 p(night?'#443c66':'#957287','0 175Q53 114 150 190Q301 102 400 157V300H0Z')
 p(night?'#303254':'#575478','0 166Q93 189 234 203Q330 132 400 180V300H0Z')
 for(let j=0;j<16;j++){
  at(j*27,187+sin(j*3)*18)
  b(ink,0,0,27,85);p(ink,'-2 0L13 -17L29 0Z');b(ink,3,-14,4,17)
  for(let x of [5,16]){
   let on=m===11?a>j/18:(j+x)%3
   b(on?gold:'#565781',x,4,6,9)
   if(on&&m===11)glow(x,9,15)
  }
  pop()
 }
 b('#24475a',0,258,400,110)
 for(let j=0;j<110;j++){
  let x=j*37%410,y=236+sin(j*12)*21+35*sin(x*.008)
  o(j%2?'#204654':'#305863',x,y,24,38)
  o(['#396d68','#66917a','#467e78'][j%3],x,y-22,8,23,sin(j+t*.5))
  o(j%2?gold:cream,x+6,y-33,2)
 }
 for(let j of [0,1]){
  at(j?400:0,0);if(j)c.scale(-1,1)
  b('#302c48',0,0,18,360);b('#bd7354',17,0,4,336)
  p('#203d47','5 255Q18 101 75 56',5)
  for(let i=0;i<18;i++){
   let x=20+i*i*.17,y=191-i*8
   o(i%2?'#29565a':'#3c7264',x,y,9,21,i%2?1.3:-.4)
   if(i%3===0)o('#ef9264',x+4,y,5)
  }
  pop()
 }
 b(g(321,400,'#da9566','#895045'),0,321,400,79)
 b('#ffda8d',0,321,400,4)
 for(let i=0;i<60;i++)b('#612b403d',i*93%400,330+i*17%70,9+i%37,1)
 for(let i=0;i<6;i++)p('#733843',i*80+' 321l'+(i-2)*13+' 79',2)
 if(m===2)for(let i=0;i<8;i++)o(gold,(i*71+110*t)%440-20,118+i*16,8,3,t*4+i)
 if([4,5,6,7].includes(m)&&!night){
  at(213+38*cos(t*1.7),172+10*sin(t*3))
  o(ink,0,0,6,4);b(gold,-2,-4,4,8);o(cream,0,-5,5,3,sin(t*25));pop()
 }
}

// One upright ear pair and one that never quite agrees.
function bun(j,t,sleep,back,up,a,rise=1){
 let light=j?'#f8be77':'#fff6dc',shade=j?'#9e5441':'#998386',mid=j?'#cf7946':'#d7c2b2',
 fur=(y,h)=>g(y,h,light,mid,shade),breathe=sin(t*2+j)*1.5
 at(j?289:111,338,0,j?.94:1)
 if(j)c.scale(-1,1)
 o('#41253877',-5,4,81,13)
 o(fur(-136,10),-9,-56,58,69,-.15)
 o(fur(-88,3),-42,-34,35,37,-.3)
 for(let x of [-42,27]){
  o(shade,x,2,25,9);o(fur(-13,10),x,-2,24,10)
  for(let q of [-4,4])p(shade,(x+q)+' 5q2 -4 0 -6',1)
 }
 if(!back)o(g(-94,5,light,cream,mid),8,-49+breathe,35,48,-.09)
 at(0,-136+breathe+(sleep?29:0),sleep?.22:j?-.125+.03*sin(t*2):.03)
 for(let z of [-1,1]){
  let fold=1-E((rise-(z===1?.45:0))/.55)
  at(z*23,-27,z*(.19+fold*.95+(sleep?.8:j&&z<0?1.8:0)+.035*sin(t*3+z)+a*.08),.97)
  p(fur(-119,10),'-10 6C-23 -38 -34 -99 -6 -119C17 -132 30 -70 12 1Z')
  if(!back){
   p(g(-108,-12,'#ffb495','#cc7168','#edb48a'),'-6 -4Q-27 -103 -4 -108Q18 -102 6 -7Z')
   p('#fff2d9af','-11 -31Q-24 -108 -3 -114',2)
   for(let i=0;i<8;i++)p(light,(-10+i*2)+' -9l-2 -'+(5+i%4*3),1)
  }
  pop()
 }
 o(fur(-60,47),0,-3,55,54)
 o(fur(-27,48),0,14,62,36)
 for(let n=0;n<54;n++){
  let x=n*53%95-47,y=n*23%48-36+x*x*.009
  p(n%2?'#82463928':'#fff4d259',x+' '+y+'l'+x*.06+' 6',1.3)
 }
 if(!back){
  for(let z of [-1,1]){
   at(z*31,-5)
   let shut=sleep||j&&!up&&a===0||cos(t*1.55+j*2)<-.986
   o('#78393329',0,0,14,11)
   if(shut)p('#442936','-10 0Q0 8 10 0',3)
   else{
    o('#4c2c32',0,0,9,11);o('#191725',1,-1,7,9)
    o(cream,3,-5,3);o('#ffce90',-3,4,1.35)
   }
   p(shade,'-9 -16q7 -5 15 -2',1.4)
   pop()
   o(cream,z*11,24,21,15,z*.16)
   for(let k=0;k<4;k++){
    o('#9b6d5f',z*(19+k%2*5),18+k*3,1)
    p('#fffbe1cc',z*21+' '+(21+k*2)+'q'+z*32+' '+(k*4-13)+' '+z*56+' '+(k*9-18),1)
   }
  }
  p('#744146','0 20v7m-9 2q5 4 9 -2q4 6 9 2',1.6)
  at(0,16+sin(t*10)*.7)
  p('#9b4d49','-8 -2Q0 -7 8 -2L0 5Z');o('#ffb69c',0,-2,5,2);pop()
 }
 pop()
 if(back){
  o(fur(-39,4),-15,-19,26,23);o(cream,-16,-24,22,17)
 }else{
  o(fur(-72,0),-20,-31,12,31,-.12)
  let high=sleep?0:1-up*.85
  at(34,-35-high*25,.35+high*.15)
  o(shade,0,3,16,32);o(fur(-31,30),0,0,15,31)
  if(high>.2){
   for(let i of [-5,4])p(shade,i+' -27q-1 4 1 9',1.3)
  }
  pop()
 }
 if(!j&&a&&!back){
  at(32,-28,0,a)
  p(ink,'-38 1L22 -10L47 28L-19 40Z')
  p(cream,'-38 -3L22 -13L47 24L-19 36Z')
  for(let i=0;i<3;i++)p('#987764','-21 '+(6+8*i)+'l37 -6',1)
  let x=-16+30*E(a)
  p(ink,'-16 13h'+(x+16),1.8)
  p(gold,x+' 13l18 -38',5);o(light,x+8,0,10,16,.45)
  pop()
 }
 pop()
}

function prop(m,t,a){
 at(200,353)
 o('#49243361',0,0,38,6)
 if(!m){
  p('#a93742','-21 -1L-5 -55L16 -1Z')
  for(let i=0;i<6;i++)o(gold,-6+i%2*8,-11-i*6,2.6)
  o(cream,-5,-55,6)
  at(19+18*a,1,.37+sin(t*7)*a*.37)
  p('#683840','0 -15V-67',5);p(gold,'-5 -24H5L15 0H-15Z')
  b(pink,-7,-21,14,5);pop()
  for(let j=0;j<24;j++)b(j%2?cream:gold,22+18*a+j*17%29,3+j*13%20-17*a*sin(j),4,3)
 }else if(m===1){
  b(cream,-30,-36,60,36);p('#bc7962','-30 -36L0 -12L30 -36',2)
  for(let j of [-1,1]){
   o(pink,j*6,-23-39*a,6)
   for(let k of [-1,0,1])o(pink,j*6+k*4,-31-39*a,1.8)
  }
 }else if(m===2){
  b(cream,-2,-62,4,64);at(0,-51,a*6+t*.14)
  for(let j of [pink,cream,'#56b1ac',gold]){c.rotate(PI/2);p(j,'0 0L-22 -26L8 -20Z')}
  o(ink,0,0,4);pop()
 }else if(m===3){
  p(cream,'15 -22Q46 -27 20 -6',5);p('#658392','-23 -30H23L17 0H-17Z')
  b(cream,-25,-32,50,5)
  if(a&&a<1)o(cream,0,-64+31*a,3,6)
  if(a)for(let j=0;j<4;j++){
   c.beginPath();c.arc(0,-35,29-j*5,PI,PI*(1+a))
   c.strokeStyle=[pink,gold,leaf,cream][j];c.lineWidth=5;c.stroke()
  }
 }else if(m===4){
  b('#a24832',-18,-24,36,24);b('#f28a4e',-23,-30,46,8)
  at(0,-30,0,a);b(leaf,-2,-29,4,31);c.translate(0,-32)
  for(let i=0;i<4;i++){
   c.rotate(PI/2);o('#245942',0,-10,10,13);o('#92b44e',3,-13,6,9)
  }
  pop()
 }else if(m===5){
  for(let j of [0,1]){
   at(j?17:-12,-17,.3,j?a:1)
   o('#cb3440',0,0,14,17)
   for(let i=0;i<7;i++)o(gold,i*7%17-8,i*11%20-8,1,2)
   p(leaf,'-17 -18L0 -13L15 -20L7 -7L0 -14L-7 -6Z');pop()
  }
 }else if(m===6){
  at(0,-36,a*sin(t*13)*.6)
  o(ink,0,24,6);o(gold,0,-6,6)
  p(gold,'-21 23Q-14 18 -14 6A14 14 0 0 1 14 6Q15 17 21 23Z')
  if(a)for(let j of [-1,1])star(j*33,6,7*a)
  pop()
 }else if(m===7){
  o(cream,0,-5,46,9);o('#7ec3bb',0,-7,40,6)
  at(-19+38*a,-9);p(cream,'-23 -13H22L12 0H-11Z');p(pink,'-13 -14L4 -35V-14Z');pop()
 }else if(m===8){
  b(cream,-24,-38,48,38);b('#a43c36',-24,-39,48,7)
  b(gold,17,-52,6,45)
  if(a){glow(0,-17,22);star(0,-17,12*a)}
 }else if(m===9){
  p(gold,'-16 -10h39v-9m-8 9v-7',6);o(gold,-19,-10,11);o(ink,-19,-10,6)
  if(a){glow(0,-54,34);o(cream,0,-54,18*a);o('#71516b',7,-57,15*a)}
 }else if(m===10){
  b('#813b36',-16,-39,32,39)
  for(let i=0;i<8;i++)b(gold,-12,-34+4*i,24,3)
  if(a)p(gold,'0 -22C64 -68 53 3 0 -22C-56 -59 -52 4 0 -22L-18 4M0 -22L23 5',3*a)
 }else{
  b(ink,-18,-43,36,43);b(gold,-14,-38,28,33)
  p(ink,'-23 -40L0 -61L23 -40Z');glow(0,-23,40);o(cream,0,-20,6,14)
 }
 if(a)for(let j=0;j<6;j++)star(47*cos(j*5),-46+27*sin(j*5)-18*a,a*(4+2*sin(t*4+j)))
 pop()
}

function scene(m,t,mode,bits,a,rise=1){
 let sleep=mode==='early',back=mode==='late'
 garden(m,t,sleep||back,a)
 for(let j of [0,1]){
  bun(j,t,sleep,back,!!(bits>>j&1),a,rise)
  if(!sleep&&!back&&[0,1,11].includes(m)){
   at(114+j*175,221)
   c.globalAlpha=.22*(1-cos(3*t))
   o(cream,16+sin(t*3)*5,5,20,7,-.18)
   pop()
  }
 }
 prop(m,t,a)
 if(sleep||back){
  b('#351e4060',0,0,400,400)
  for(let j of [-1,1]){
   at(j===1?400:0,0);c.scale(-j,1)
   p('#703d54','0 0H54Q60 123 17 216L40 332H0Z')
   p('#c67463','22 0Q38 127 9 210L22 328',4);b(gold,0,210,23,8);pop()
  }
  b('#693e47',0,370,400,30);b('#ffbb86',0,370,400,6)
 }
 for(let j of [0,1])if(bits>>j&1){
  let x=103+j*193
  o('#23314ded',x,43,72,25)
  txt(back?reverse:word,x,52,31,128,cream,true)
 }
}
function begin(g,z){c=g;at(0,0,0,z);c.lineJoin=c.lineCap='round'}

// A film for the approaching first. A separate composition for the link.
const seconds=12
function frame(g,t,v){
 let w=g.canvas.width,h=g.canvas.height
 if(w>h){
  begin(g,w/600)
  b('#20354a',0,0,600,h*600/w)
  at(243,-4,0,.9);garden(0,1,false,0)
  bun(0,1,false,false,false,0);bun(1,1,false,false,false,0);prop(0,1,0);pop()
  b('#20354a',0,0,251,315)
  for(let j of [0,1])txt(word,125,139+65*j,68,210,cream,true)
  for(let j of [0,1])star(125,63+193*j,11)
 }else{
  let z=min(w/400,h/500),m=v[3]%12
  begin(g,z);b(ink,0,0,w/z,h/z);c.translate((w/z-400)/2,(h/z-500)/2)
  scene(m,t,'first',t<2.6?0:t<4.3?1:3,E((t-5)/1.3),E(t/2.2))
  b(ink,0,400,400,100)
  let a=t<2.6?[lines[m][0]]:t<5?[v[0]?address(v)[0]:title]:t<7?[lines[m][1]]:[lucky(m)]
  if(t>=7){
   if(v[2])a.push(...G.fold(v[2],32,2))
   if(v[1])a.push(fill('de {name}',{name:isolate(v[1])}))
  }else if(!(t>=2.6&&t<5&&v[0]))a=G.fold(a[0],31,2)
  a.forEach((s,j)=>txt(s,200,457+(j-(a.length-1)/2)*22,j?17:22,375,j?cream:gold,!j))
 }
 pop()
}

let data,mode,m,bits,said,late=false,away=false,job,file,muted=false,anim,last,t,done,day,
foot=$('footer'),ac
let voiceRun=0,explicit=false
const quietNote=()=>$('#audioNote').textContent='¿no se oye? apaga el sonido y vuelve a encenderlo.'
function stop(){
 voiceRun++
 try{window.speechSynthesis?.cancel()}catch{}
 G.close(ac);ac=null;G.loud(false)
 $('#audioNote').textContent=''
}
function score(rate,n,events){
 let a=new AudioBuffer({sampleRate:rate,numberOfChannels:1,length:rate*n}),x=a.getChannelData(0)
 for(let [when,f] of events)for(let j=0,k=floor(when*rate);j<rate&&j+k<x.length;j++){
  let t=j/rate,y=2*PI*f*t
  x[j+k]+=.09*min(1,t*90)*Math.exp(-6*t)*(sin(y)+.27*sin(2.01*y))
 }
 return a
}
function speak(replay=false){
 if(muted||away)return
 let run=voiceRun,spoken=false
 if(explicit)G.loud(true)
 function failed(){if(run===voiceRun&&!muted&&!away)quietNote()}
 try{
  let s=mode==='late'?reverse:word
  let u=new SpeechSynthesisUtterance(replay&&bits===3?s+' '+s:s)
  u.lang='en-US';u.volume=.62;u.rate=.83;u.pitch=bits===3?1.17:.94
  u.onstart=u.onend=()=>{spoken=true}
  u.onerror=failed
  speechSynthesis.speak(u)
  setTimeout(()=>{if(!spoken)failed()},2600)
 }catch{failed()}
 if(bits!==3)return
 try{
  if(ac&&['closed','interrupted'].includes(ac.state)){G.close(ac);ac=null}
  ac??=new (window.AudioContext||window.webkitAudioContext)()
  let ctx=ac,a=ctx.createBufferSource()
  ctx.resume().catch(()=>{if(ac===ctx)failed()})
  a.buffer=score(24000,2,[[.59,660],[.77,880],[.96,990]])
  a.connect(ctx.destination);a.start()
  setTimeout(()=>{if(ac===ctx&&ctx.state!=='running')failed()},1000)
 }catch{failed()}
}
S.onclick=()=>{
 muted=!muted;explicit=!muted
 if(muted)stop();else{G.loud(true);if(bits)speak(true)}
 S.textContent=muted?'sin sonido':'con sonido'
 S.setAttribute('aria-pressed',!muted)
}
function paint(){
 if(job||away)return
 begin(C.getContext('2d'),C.width/400)
 scene(m,calm.matches?1.2:t,mode,bits,bits===3?calm.matches?1:E((t-done)/.84):0)
 pop()
}
function tick(){
 cancelAnimationFrame(anim)
 if(job||away||D.open||G.reading())return
 let n=now();t+=min(.1,n-last);last=n;paint()
 if(!calm.matches&&t<done+4.7)anim=requestAnimationFrame(tick)
}
function wake(){last=now();tick()}
function clear(){I.replaceChildren();B.hidden=true;B.value=''}
function button(s,f,go=false){
 let b=document.createElement('button');b.textContent=s;b.onclick=f
 if(go)b.className='go'
 A.append(b)
}
function share(v){
 if(!valid(v)){I.textContent='un poco más corto para que quepa en el enlace.';return}
 G.send(location.origin+'/es/rabbit/you/#'+G.write(v),{info:I,box:B})
}
function pair(v){
 let q=v[5]
 return validStamp(q)?v[4]:q?.[0]
}
function race(){
 let own=p=>fill('lo dijiste · {time}',{time:clock(p)})
 if(!data)return said?own(said):''
 let [,name,,,p,q]=data,other=pair(data)
 let date=new Intl.DateTimeFormat(lang,{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'})
 let same=r=>r&&local(r).getUTCDate()===1&&local(r).getUTCFullYear()*12+local(r).getUTCMonth()===month(new Date)
 let s=date.format(local(p)).toLowerCase()+' · '+fill(name?'{name} lo mandó · {time}':'se envió · {time}',{name:isolate(name),time:clock(p)})
 let mine=said||(!validStamp(q)&&same(q?.[1])?q[1]:null)
 if(same(other))s+='\n'+fill(name?'{name} lo dijo · {time}':'segunda patita · {time}',{name:isolate(name),time:clock(other)})
 if(mine){
  s+='\n'+own(mine)
  if(same(mine)&&same(other))s+='\n'+(mine[0]===other[0]?'el mismo minuto. dos marcas iguales en la libreta.':mine[0]<other[0]?'te anotaron primero en la libreta.':name?fill('primera entrada · {name}',{name:isolate(name)}):'el otro conejo llegó antes.')
 }
 return s
}
function render(){
 let d=new Date,n=d.getDate(),early=mode==='early',back=mode==='late',won=bits===3
 let a=lines[m],s=back?reverse:word
 $('h1').removeAttribute('lang')
 document.body.classList.toggle('night',early||back)
 L.hidden=!data||!address(data).length
 L.textContent=data?address(data).join('\n'):''
 C.setAttribute('aria-label',early?'dos conejos duermen junto a la ventana.':back?'dos conejos de espaldas miran por la ventana.':'dos conejos en el escalón, cada uno con una pata en alto. a uno todavía se le cierran los ojos.')
 paws.forEach((b,j)=>{b.hidden=early;b.disabled=!!(bits>>j&1)})
 if(won)C.setAttribute('aria-label',back?'dos colitas y dos palabras al revés.':'los dos conejos bajaron las patitas.')
 A.replaceChildren()
 $('#times').textContent=race()
 if(early){
  let due=data&&data[3]>month(d)?data[3]:month(d)+1
  let sleeps=(Date.UTC(floor(due/12),due%12,1)-Date.UTC(d.getFullYear(),d.getMonth(),n))/86400000
  let num=es?n:n+([11,12,13].includes(n)?'th':['th','st','nd','rd'][n%10]||'th')
  $('h1').textContent=fill('hoy es día {day}.',{day:num})
  Y.textContent=fill(sleeps===1?'falta una noche para el {date}.':'faltan {n} noches para el {date}.',{n:sleeps,date:first(m)})+'\n'+'hoy se durmieron temprano.'
  button('avisarme cada mes',calendar,true)
  if(!data||data[3]<=month(d))button('para antes de dormir',()=>{late=true;reset()})
 }else{
  $('h1').textContent=won?lucky(m):bits?s:back?'antes de dormir.':'shhh. todavía no digas nada.'
  if(bits&&!won)$('h1').lang='en'
  Y.textContent=won?a[1]:bits?'ahora el otro.':back?'dilo al revés. toca los dos conejos.':a[0]+'\n'+'toca un conejo y luego el otro.'
  if(won){
   let words=document.createElement('span')
   words.className='sr';words.lang='en';words.textContent=s+' '+s+'. '
   $('h1').prepend(words)
  }
  if(won){
   if(data)button('responder',()=>{
    if(checkDay())return
    let d=new Date
    share([data[1],data[0],'',month(d),stamp(d),[said,pair(data)??null]])
   },true)
   else button('dar suerte',make,true)
   button('otra vez',reset)
  }
  button('avisarme cada mes',calendar)
  if(back)button('próximo mes',()=>{late=false;reset()})
 }
 wake()
}
paws.forEach((b,j)=>b.onclick=()=>{
 if(checkDay()||mode==='early'||bits>>j&1)return
 bits|=1<<j;done=t
 if(bits===3)said=stamp(new Date)
 speak();render()
 if(bits!==3)paws[1-j].focus({preventScroll:true})
 else A.querySelector('button')?.focus({preventScroll:true})
})
L.onclick=()=>G.bigger(address(data).join('\n\n'))
document.addEventListener('close',e=>{if(e.target.id==='bigger')wake()},true)
function reset(){
 let d=new Date
 day=d.toDateString()
 let future=data&&data[3]>month(d)
 mode=future?'early':d.getDate()===1?'first':late?'late':'early'
 m=(mode==='early'?future?data[3]:month(d)+1:month(d))%12
 bits=t=done=0;said=null
 if(!D.open)clear()
 stop();render()
}
function load(){
 if(D.open)D.close()
 job?.abort();data=null;$('#bad').textContent=''
 if(location.hash||/\/you\/?$/.test(location.pathname))try{
  let v=G.read();if(!valid(v))throw 0
  data=v
 }catch{$('#bad').textContent="falta parte del enlace. aquí van dos conejos."}
 late=!!data&&data[3]<=month(new Date)
 reset()
}
function checkDay(){
 let d=new Date
 if(d.toDateString()===day)return false
 late=!!data&&data[3]<=month(d)
 reset()
 if(D.open){
  if(draftMonth===target(d))return false
  job?.abort();change()
 }
 return true
}
setInterval(()=>{if(!away)checkDay()},1000)

function save(file){
 let a=document.createElement('a')
 a.href=URL.createObjectURL(file);a.download=file.name
 document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}

// A floating 07:00 follows the calendar owner's local clock.
function calendar(){
 let d=new Date,j=target(d)+(d.getDate()===1&&d.getHours()>=7)
 let dt=floor(j/12)+pad(j%12+1)+'01T070000'
 let ics=/*as is*/['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//pointcast.xyz//Rabbit//EN',
 'BEGIN:VEVENT','UID:rabbit-first@pointcast.xyz','DTSTAMP:'+iso(d)+'Z','DTSTART:'+dt,
 'DURATION:PT5M','RRULE:FREQ=MONTHLY;BYMONTHDAY=1',/*to here*/'SUMMARY:'+title,
 'URL:'+location.origin+'/es/rabbit/','DESCRIPTION:'+location.origin+'/es/rabbit/',
 'BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:PT0S',
 'DESCRIPTION:'+title,'END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n')
 clear()
 let file=new File([ics],'rabbit.ics',{type:'text/calendar;charset=utf-8'})
 I.textContent='abre rabbit.ics para agregar el aviso. si no se abre, crea un aviso para el primero de cada mes a las 7 de la mañana.'
 let files=[file]
 try{
  if(navigator.canShare?.({files})){
   let b=document.createElement('button')
   b.textContent='download rabbit.ics';b.onclick=()=>save(file)
   I.append(' ',b)
   navigator.share({files}).catch(e=>{if(e.name!=='AbortError'&&b.isConnected)save(file)})
   return
  }
 }catch{}
 save(file)
}

let draftMonth
function change(){
 file=null;F.textContent='en video';clear()
 draftMonth=target(new Date)
 $('#when').textContent=fill('para el {date}.',{date:first(draftMonth)})
}
function make(){
 stop();cancelAnimationFrame(anim);D.append(foot);change();D.showModal();D.scrollTop=0
}
G.fit(D)
$('#make').onclick=make
$('#back').onclick=()=>D.close()
D.oninput=change
D.onclose=()=>{job?.abort();if(D.open)return;$('#times').after(foot);clear();wake()}
function draft(){
 let v=[]
 for(let [j,x] of fields.entries()){
  let s=x.value.trim().replace(/\s+/gu,' '),n=j===2?60:14
  if(!validText(s,n)){I.textContent=fill('hasta {n} letras, por favor.',{n});x.focus();return}
  v.push(s)
 }
 let d=new Date
 return [...v,target(d),stamp(d),said&&mode==='first'&&day===d.toDateString()?[said,null]:null]
}
$('#send').onclick=()=>{if(checkDay())return;let v=draft();if(v)share(v)}

F.onclick=async()=>{
 if(checkDay())return
 if(job)return job.abort()
 if(file){
  let files=[file]
  try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
  save(file);I.textContent='¿no se descargó? abre esta página en tu navegador e inténtalo de nuevo.';return
 }
 let v=draft();if(!v)return
 let w=job=new AbortController(),size={width:864,height:1080,fps:30}
 clear();$('fieldset').disabled=true;F.textContent='parar · 0%'
 try{
  let M=await import('/weightless/movie.js'),music=null
  try{music=score(48000,seconds,[[.4,392],[1.4,440],[2.6,523],[2.78,392],[4.3,659],[4.48,523],[5.3,784],[5.54,990],[6,1175]])}catch{}
  if(!(await M.canFilm({...size,sound:music})).ok)music=null
  if(!music&&!(await M.canFilm({...size,sound:false})).ok)throw 0
  await document.fonts?.ready
  if(w.signal.aborted)throw 0
  let out=await M.film({...size,seconds,sound:music,signal:w.signal,bitrate:4500000,
   draw:(g,t)=>frame(g,t,v),onProgress:x=>F.textContent='parar · '+Math.round(x*100)+'%'})
  if(!w.signal.aborted&&!checkDay()){
   file=new File([out.blob],'rabbit.mp4',{type:'video/mp4'})
   if(!music)I.textContent='video sin sonido'
  }
 }catch{if(!w.signal.aborted)I.textContent='esta vez no salió el video. prueba con el enlace.'}
 finally{job=null;$('fieldset').disabled=false;F.textContent=file?'enviar o guardar':'en video';wake()}
}
G.nap(()=>{away=true;stop();job?.abort();cancelAnimationFrame(anim)},()=>{away=false;checkDay();wake()})
calm.onchange=wake
addEventListener('hashchange',load)
load()
document.fonts?.load('500 20px Jost').then(paint,paint)
window.RABBIT={seconds,draw:(ctx,t)=>frame(ctx,t,['','','',target(new Date)])}
})()
