/* An old cinema sign kept by nine ants, who put up what day it is by the reader’s own clock. It is meant to be sent every week. On Friday the F goes up last; in Spanish they work the other end of the word. Somebody can add a line for the bottom of the sign, and whoever has another day off can move the celebration, though never the day. There are enough small incidents for a year of Fridays. The names and the line are in the link and nowhere else: pointcast.xyz/friday/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),K=$('#keys'),M=$('#maker'),
T=$('#to'),F=$('#from'),L=$('#line'),P=$('#day'),B=$('#bit'),R=$('#read'),U=$('#make'),
A=$('#send'),V=$('#film'),I=$('#status'),X=$('#link'),H=$('#how'),Y=$('#time'),
calm=matchMedia('(prefers-reduced-motion: reduce)'),{min,max,cos,sin,PI,floor}=Math,
ease=x=>(x=max(0,min(1,x)),x*x*(3-2*x)),now=()=>performance.now()/1000,
days=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'],
names=days.map(s=>s.toUpperCase()),es=names[5][0]==='V',star=names[5][0],
fill=(s,v)=>s.replace(/\{(\w+)\}/g,(_,k)=>v[k]),iso=s=>'\u2068'+s+'\u2069',
serial=d=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000,
week=n=>floor((n+3)/7),cycle=(n,f)=>(n+12-f)%7,
stories=[
["hay una nota atrás. «cinco minutos más».", "una migaja en la ventana. alguien la guardó para después.", "se soltó una esquina de la sábana. ya quedó.", "la D respira despacito.", "sacuden con una pluma. la D estornudó.", "la siesta ya mide dos escaleras."],
["la L quedó de cabeza. ya le colgaron un abrigo.", "hay un sándwich detrás de la U. en nueve pedacitos.", "la N no se mueve. ya le dijeron por favor.", "una hormiga nueva preguntó dónde guardan el resto de la semana.", "le sacaron brillo a la S. curva por curva.", "la L está derecha. la calle está un poco de lado."],
["la T al revés les sirve de perchero.", "comen bajo la T. hay sombra para nueve.", "se trabó la R. a ver si la soltamos entre todos. rrrrr.", "se detuvieron a ver pasar una migaja que iba sola.", "en la M recién pulida se ven ocho sonrisas.", "están midiendo el espacio. cabe justo una hormiga."],
["para darle la vuelta a la M hicieron falta nueve hormigas y una prima.", "hoy comen diez. se quedó la prima.", "se enganchó la R en la C. la prima sabe un truco.", "pararon para contarse. diez. muy bien.", "la prima trajo otro trapo para sacar brillo.", "midieron la palabra dos veces. sí, es así de larga."],
["la J está al revés. nadie está mirando la J.", "abrieron las galletas de mañana. solo para olerlas.", "la U no se quiere ir. quiere ver lo de mañana.", "la hormiga nueva preguntó qué viene después del jueves. se hizo un silencio.", "se levantó una punta del trapo. la V ya sirve de espejo.", "ya midieron el hueco de mañana. cabe justo."],
["firmaron por detrás. las nueve.", "una migaja para cada hormiga. y una entera para ti.", "un tironcito. otro. ya. ¿oíste el clic?", "aquí siempre dejan un ratito de silencio.", "desde el lunes sacándole brillo. se ve la luna.", "nueve pares de ojos. una última mirada. sí."],
["detrás de la S hay una almohadita.", "desayuno en la D. en voz baja, por favor.", "se enganchó la manta en una esquina. ya está.", "un ronquidito. ocho hormigas se hacen las que no oyeron.", "un rayo de luz en la D. alguien cerró las cortinas.", "están midiendo la D para otra almohada."]
],
custom=['todas firmaron por detrás a lápiz.','una migaja para el camino.','un empujoncito más. ya entró.','hasta la escalera aguantó la respiración.','le sacaron brillo para ti.','justo a la medida de tu viernes.']

function config(d,f,line='',to='',from=''){
 let k=d.getDay(),n=serial(d),r=cycle(k,f),big=r===5,off=r===0||r===6
 let top=big?(f===5?"ES":"TU VIERNES"):r===4?'YA HUELE A VIERNES':off?"ES":"APENAS ES"
 return {k,n,r,big,off,top,f,line,to,from,word:names[k],extra:k===3}
}
function tiles(m){
 let s=m.word,fix=es?(m.k>=1&&m.k<=5?2:0):3,n=s.length-fix
 let edge=fix?370-49*fix:370,w=min(63,(edge-30)/n)
 let bed=s.includes('D')?'D':s.match(/[OAR]/)?.[0]||'S'
 return Array.from(s,(ch,i)=>i<n?{ch,x:edge+(i-n+.5)*w,w,fixed:es&&m.off&&ch===bed}:
  {ch,x:edge+49*(i-n+.5),w:49,fixed:true})
}
function showLine(m){
 return [m.to&&fill('para {name}',{name:iso(m.to)}),m.from&&fill('de {name}',{name:iso(m.from)})].filter(Boolean).join(' · ')
}
function read(m){
 return [m.top+(m.r===4||m.big&&m.f!==5?' · ':' ')+m.word,m.line&&iso(m.line),showLine(m),m.off?'la escalera plegada. una hormiga duerme dentro de una letra.':
 m.extra?'nueve hormigas y una prima en la marquesina de un cine.':'nueve hormigas en la marquesina de un cine.',B.textContent].filter(Boolean).join('\n')
}

// A brass frame with three glass rails.
const ink='#231e2b',black='#21192a',cream='#fff1c5',red='#ae2631',gold='#ffc15b',blue='#19617a'
let c
function at(x=0,y=0,r=0,z=1){c.save();c.translate(x,y);c.rotate(r);c.scale(z,z)}
function pop(){c.restore()}
function box(f,x,y,w,h,r=0){
 c.beginPath();c.fillStyle=f
 if(r&&c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h)
 c.fill()
}
function o(f,x,y,w,h=w,r=0){c.beginPath();c.fillStyle=f;c.ellipse(x,y,w,h,r,0,7);c.fill()}
function path(f,s,w){
 let a=new Path2D('M'+s)
 if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(a)}else{c.fillStyle=f;c.fill(a)}
}
function grad(y,b,...a){
 let g=c.createLinearGradient(0,y,0,b)
 a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g
}
function glow(x,y,r){
 let g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,'#ffda69ad');g.addColorStop(1,'#ff961b00');o(g,x,y,r)
}
function type(s,x,y,n,w,f=ink){
 c.font='700 '+n+'px Jost,system-ui,sans-serif';c.direction=G.way(s)
 c.textAlign='center';c.textBaseline='middle';c.fillStyle=f;c.fillText(s,x,y,w)
}
function shine(x,y,z=1){
 at(x,y,0,z);path('#fffce1','0 -13Q1 -1 10 0Q1 1 0 13Q-1 1 -10 0Q-1 -1 0 -13');pop()
}
function ant(x,y,t,side=1,z=1,hat=0,sleep=false,up=false){
 at(x,y,sleep?-.33:0,z);c.scale(side,1)
 let a=sin(t*9+x)*2
 for(let j of [-1,1]){
  at(0,0,0,1);c.scale(j,1)
  path(black,'0 0L7 4L'+(9+j*a)+' 11h3M1 0L3 6L2 12h3',1.8)
  path(black,up?'0 -1L11 -8L12 -21':'0 -1L9 -2L12 1',1.8)
  o(hat?gold:cream,12,up?-21:1,2.3)
  pop()
 }
 o(black,-8,0,7,5,-.3);o('#985053',-10,-2,3,1,-.3)
 o(hat===1?red:blue,0,0,5,6)
 at(3,-10+sin(t*3)*.6)
 path(black,'-2 -4Q-5 -15 -11 -13M1 -5Q5 -15 9 -13',1.5)
 for(let j of [-1,1])o(black,j*10,-13,2)
 o(ink,0,0,9,8)
 for(let j of [-1,1]){
  o(cream,j*3.6,-1,3.3,4.2)
  if(sleep)path(ink,(j*3.6-2)+' -1q2 2 4 0',1.4)
  else o(ink,j*3.6+1,-1,1.7,2.5)
 }
 path(cream,'-1 4q2 1 4 -1',1)
 if(hat){o(hat===1?red:gold,0,-8,7,4);box(hat===1?'#e95c36':gold,-7,-9,18,3,1)}
 pop();pop()
}
function ladder(x,y,fold){
 at(x,y,fold?0:.19)
 for(let j of [-1,1]){
  at(0,-107,j*(fold?.02:.17))
  box('#512e36',-4,0,8,111,3);box('#f5a348',-3,1,5,108,2)
  if(fold)box('#885148',-2,1,2,108)
  pop()
 }
 for(let j=1;j<8;j++){
  let w=fold?5:j*2.35
  box('#b86439',-w,-107+13*j,2*w,4)
  box(gold,-w,-107+13*j,2*w,1.5)
 }
 o(ink,0,-107,5);o(gold,0,-107,3);pop()
}
function street(t,off){
 box(grad(-30,245,'#0e2342','#245771','#df8060'),0,-40,400,540)
 for(let j=0;j<57;j++)o(cream,j*197%400,j*31%120-30,j%3?.65:1.3)
 o(cream,327,24,14);o('#173652',333,19,13)
 for(let j=0;j<14;j++){
  let x=j*31,y=42+j*17%37
  box('#1b304b',x,y,33,100)
  for(let i=0;i<4;i++)box((i+j)%3?'#344359':gold,x+5+i*6,y+6,3,10)
 }
 box('#753339',0,260,400,172)
 for(let j=0;j<12;j++)for(let i=0;i<13;i++)box('#9d4b4077',i*34-17*(j%2),270+j*13,32,11)
 for(let x of [22,264]){
  box('#552337',x,310,114,99);box('#d99453',x+5,313,104,96)
  for(let j=0;j<2;j++){
   let u=x+9+j*50
   box('#14293c',u,312,46,95)
   box(grad(321,378,'#feaa61','#6e3642'),u+5,320,36,49)
   path('#ffdf8744',(u+5)+' 320h27l-27 42')
   box(gold,u+(j?5:38),364,3,14)
  }
 }
 box(ink,145,315,110,95);box('#bc663f',152,325,96,84)
 box(grad(327,380,'#54203b','#e98949'),157,327,86,51)
 for(let i of [161,235])box(gold,i,328,4,51)
 o(ink,200,377,11);box('#fbc458',147,377,106,5)
 for(let j=0;j<10;j++)box('#763333',156+9*j,383,3,25)
 box('#423245',0,408,400,65);box('#96604e',0,409,400,4)
 for(let i=0;i<60;i++)box('#e8995740',i*71%400,415+i*83%54,4+i%22,1)
 // Stepped crown.
 for(let i=0;i<4;i++){
  let h=57-i*11,x=66+29*i
  box(ink,x,h,400-2*x,50,6);box(red,x+4,h+4,392-2*x,48,5)
  box(gold,x+6,h+6,388-2*x,3)
 }
 o(ink,200,47,34);o('#d64b37',200,47,31);o('#6e2639',200,47,26)
 path(gold,'200 22L206 39L224 40L210 51L215 69L200 58L185 69L190 51L176 40L194 39Z')
 if(!off)glow(200,48,34)
}
function border(lit){
 box('#39192d',1,78,398,244,18)
 box('#e98745',3,77,394,239,16)
 box('#931e30',6,80,388,233,14)
 box('#561d30',20,96,360,201,6)
 box('#eaa254',22,98,356,197,5)
 box(grad(100,293,...(lit?['#f8d28a','#fffbd6','#ffe6aa']:['#9facb8','#dadbce','#a3b0b7'])),26,102,348,188,3)
 for(let y of [152,230]){
  box('#ad7849',26,y,348,3);box('#fffcdb',26,y+3,348,2)
 }
 for(let i=0;i<64;i++){
  let j=i%32,x=j<20?19+j*19:386,y=j<20?89:99+(j-20)*17.5
  if(i>31){x=400-x;y=392-y}
  o('#5e2630',x,y,6)
  if(i<lit){glow(x,y,13);o('#ffcd4a',x,y,5);o('#fff9c9',x,y,3.6)}
  else o('#b17757',x,y,4)
 }
}

// The spare-letter drawer.
function scraps(line,y){
 if(!line){
  for(let j of [-1,0,1]){at(200+j*27,y,PI/4);box(red,-4,-4,8,8);pop()}
  return
 }
 let a=G.letters(line),w=min(30,326/a.length)
 if(!/^[\p{Script=Latin}\d\p{P}\p{Zs}]+$/u.test(line))return type(line,200,y,34,325)
 a.forEach((v,i)=>{
  if(v===' ')return
  let ch=v.toUpperCase(),alt={W:'M',M:'W',A:'∀',T:'⊥',U:'∩',H:'H'}[ch]
  at(200+(i-(a.length-1)/2)*w,y+sin(i*3)*1.7,.045*cos(i*5))
  box('#79522a2e',-w*.46,-18,w*.94,38)
  box(alt?'#f8cf83':'#fff4cd',-w*.49,-19,w*.94,37)
  if(alt){
   if(ch!=='H')c.rotate(PI)
   type(alt,0,0,30,w*.9,red)
  }else type(ch,0,0,30,w*.9)
  pop()
 })
}

function tile(q,goldLetter=false){
 if(es){c.translate(0,6);c.scale(1,.86)}
 type(q.ch,0,1,76,q.w*.93,goldLetter?red:ink)
 if(goldLetter)shine(-q.w*.25,-17,.65)
}
function sleepIn(m,a,t){
 let d=a.find(q=>q.fixed&&/[DOAR]/.test(q.ch))||a[a.length-1]
 ant(d.x,199,t,1,.58,0,true)
}
function work(m,t,tileset,tap,age,hands){
 let {off,extra,big}=m
 let active=age>=0&&age<2.4,u=active?ease(age/.54)-ease((age-1.65)/.7):0
 let {i,b}=tap,q=tileset[i],j=active?b:-1
 let clock=j===3?0:t
 if(!off&&!big){
  at(344,74,.15)
  box(ink,-20,-27,39,36,4);type(star,1,-9,32,30,gold)
  path('#186376','-23 -25L24 -8L18 11H-22Z')
  path('#7cbca9','-22 -21L18 -5',3);pop()
 }
 ladder(68,409,off)
 let positions=[[44,65],[112,65],[275,65],[106,397],[139,396],[274,397],[314,399],[365,397]]
 positions.forEach(([x,y],j)=>{
  if(j>=8-max(0,hands-(off?0:1)))return
  let s=j<3?.84:1.04
  ant(x+(off?0:sin(clock*2+j)*4),y,clock,j%2?-1:1,s,j===0?1:j===5?2:0,false,j===1&&active)
 })
 if(extra)ant(213,365,clock,-1,.87,1)
 if(off)sleepIn(m,tileset,clock)
 else if(!hands)ant(77,345,t,1,.95,2,false,true)
 if(!active)return
 let pinned=q.fixed
 let hand=q.x,y=195+(pinned?0:56*u)
 if(j===1){
  at(hand,y-4,0,u)
  path('#975031','-15 5L-4 -10L16 5V11H-15Z')
  path('#ffdc8a','-15 3L-4 -12L16 3Z')
  box('#438348',-15,4,31,3);box('#fff1be',-15,7,31,3);pop()
 }
 if(pinned||j===4){
  shine(hand-13+25*ease(age/2),y-13,1.4*u)
  if(off)path('#d89137',(hand+4)+' '+(y+18)+'q25 3 17 -20',2)
 }
 if(j===5){
  at(hand,y+16,0,u)
  box(gold,-25,-4,50,8)
  for(let i=-23;i<24;i+=4)box(ink,i,-4,1,i%3?4:7)
  pop()
 }
 if(j===3&&u>.2)type('…',200,353,30,60,cream)
 if(j===0&&u>.5){
  at(hand,y,0,u)
  if(off){box(cream,-14,-9,28,18,6);path('#cb9579','-11 -5h22v10h-22Z',1)}
  else if(big)for(let l=0;l<9;l++)path(gold,(-12+l%3*9)+' '+(-9+floor(l/3)*8)+'l2 2 3 -4',1.5)
  pop()
 }
 let r=ease(age/.45)-ease((age-1.8)/.55)
 let x0=off?365:77,y0=off?397:345
 ant(x0+(hand-x0)*r,y0+(y+48-y0)*r,clock,1,.94,2,false,true)
}
function board(m,t=0,action=null,film=false){
 let {k,off,big,f}=m,arr=tiles(m),a=action||{i:0,b:0},age=action?t:99
 let lit=film?min(64,floor(max(0,t-.4)*34)):64
 if(off)lit=film?min(lit,max(0,floor((8-t)*80))):0
 street(t,!lit);border(lit)
 if(!film||t>=2.35){
  type(m.top,200,128,36,259,red)
  for(let x of [50,350]){at(x,127,PI/4);box(red,-5,-5,10,10);pop()}
 }
 if(!film||t>8.25)scraps(m.line,262)
 let last=big&&f===5,order=arr.filter(q=>!q.fixed),hands=age>=0&&age<2.4?1:0
 if(last)order.push(order.shift())
 let u=ease(age/.54)-ease((age-1.65)/.7)
 function carry(q,h,polish){
  if(h<=0)return
  let x=80+(q.x-80)*h,y=194+172*(1-h)
  ant(x,y+49,t,1,.94,2,false,true);hands++
  at(x,y,-.21*(1-h));box(cream,-q.w*.49,-33,q.w*.98,66,3);tile(q,polish);pop()
 }
 if(film&&t<2.3&&(!es||k>=2&&k<=5)){
  let old=tiles({...m,off:false,word:names[(k+6)%7]})
  old.filter(q=>!q.fixed).forEach((q,i)=>carry(q,1-ease((t-.17*i)/1.3),false))
 }
 arr.forEach((q,i)=>{
  let x=q.x,y=194,r=0,shineF=last&&i===0
  if(film&&!q.fixed&&!(off&&es&&q.ch==='D')){
   let j=order.indexOf(q),start=shineF?7.22:4.55+j*.34
   let h=ease((t-start)/.85)
   if(h<1)return carry(q,h,shineF)
  }else if(i===a.i&&!q.fixed&&!(off&&es&&q.ch==='D')&&age<2.4){
   y+=56*u
   if(a.b===2)x+=sin(age*29)*4*u
   r=(a.b===0?PI:.16)*u
  }
  at(x,y,r)
  if(!q.fixed&&y>194)box(cream,-q.w*.49,-33,q.w*.98,66,3)
  tile(q,shineF)
  pop()
 })
 if(big&&f!==5&&(!film||t>=7.22)){
  at(49,128,0,film?ease((t-7.22)/.6):1)
  o(red,0,0,19);type(star,0,0,30,27,cream);shine(8,-10,.52);pop()
 }
 work(m,t,arr,a,age,hands)
 if(film){
  if(t<2.35)box('rgba(6,12,26,'+(.9*(1-ease(t/2.35)))+')',0,-30,400,500)
  if(t>8.35&&showLine(m)){
   box(ink,0,414,400,45);type(showLine(m),200,435,21,368,cream)
  }
 }
}
function begin(g,z){
 c=g;at(0,0,0,z);c.lineJoin=c.lineCap='round'
}
const seconds=12
function movieFrame(g,t,m){
 let w=g.canvas.width,h=g.canvas.height
 if(w>h){
  begin(g,w/400);c.translate(0,-85)
  let friday=config(new Date(2027,0,1),5)
  board(friday,0)
  ant(70,260,0,1,1.35,1,false,true)
  ant(316,257,0,-1,1.15,2)
 }else{
  let z=min(w/400,h/500)
  begin(g,z);box('#101d32',0,0,w/z,h/z)
  c.translate((w/z-400)/2,(h/z-440)/2)
  board(m||config(new Date(),5),t,null,true)
 }
 pop()
}

// Sixteen little switches, the letter slots and the Friday chord.
function score(seconds,events){
 let rate=48000,b=new AudioBuffer({sampleRate:rate,length:rate*seconds,numberOfChannels:1}),v=b.getChannelData(0)
 for(let [time,hz] of events)for(let i=0;i<rate*.36;i++){
  let t=i/rate,u=t*hz*2*PI
  v[floor(time*rate)+i]+=min(1,t*700)*.38*(sin(u)+.28*sin(u*2.04))*Math.exp(-t*(hz<400?41:10))
 }
 return b
}
function music(m){
 let a=Array.from({length:16},(_,i)=>[.4+i*.118,180+8*i])
 a.push([2.35,420])
 tiles(m).filter(x=>!x.fixed).forEach((q,i,l)=>a.push([m.big&&m.f===5&&i===l.length-1?8.07:5.4+i*.34,270+i*21]))
 if(m.big)a.push([8.1,660],[8.31,990],[8.53,1320])
 return score(seconds,a)
}

let data,model,friday=5,job,file,key,muted=false,ac,away=false,raf,t=0,last,action,seen={},received
const store='cinema.friday',fields=[T,F,L],valid=(s,n)=>typeof s==='string'&&s.length<=600&&s.trim()===s&&G.letters(s).length<=n&&
 (!s||/[^\s\p{Cf}]/u.test(s))&&!/[\x00-\x1f\x7f\u2028-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s)
try{
 let s=localStorage.getItem(store)
 if(/^[0-6]$/.test(s))friday=+s
}catch{}
days.forEach(s=>P.add(new Option(s)))
P.selectedIndex=friday
function stop(){G.close(ac);ac=null}
function ding(hz){
 if(muted||away||job)return
 try{
  if(!ac||['closed','interrupted'].includes(ac.state)){
   stop();ac=new (window.AudioContext||window.webkitAudioContext)()
  }
  let ctx=ac,b=ctx.createBufferSource()
  ctx.resume().catch(()=>{if(ac===ctx)silence(true,true)})
  b.buffer=score(.55,[[0,276],[.09,hz]])
  b.connect(ctx.destination);b.start()
  setTimeout(()=>{if(ac===ctx&&ctx.state!=='running')silence(true,true)},850)
 }catch{silence(true,true)}
}
function silence(v,retry=false){
 muted=v;stop();G.loud(!v)
 if(file)clear()
 $('#sound').textContent=retry?'reintentar':v?'silencio':'sonido'
 $('#sound').setAttribute('aria-pressed',!v)
 if(!v)ding(620)
}
$('#sound').onclick=()=>silence(!muted)
function paint(){
 if(away||job||!model)return
 begin(C.getContext('2d'),C.width/400)
 board(model,calm.matches?0:max(0,t),calm.matches||t<0?null:action)
 pop()
}
function frame(){
 cancelAnimationFrame(raf)
 if(away||job)return
 let z=now();t+=min(.1,z-last);last=z
 if(t>=2.4||calm.matches)action=null
 paint()
 if(action&&!calm.matches)raf=requestAnimationFrame(frame)
}
function wake(){last=now();frame()}

// A second programme for Fridays, and something for the particular letter you helped.
const encore=[
 'pusieron tus iniciales en una migaja.',
 'la última entrada fue para la polilla. vino por las luces.',
 'una alfombra roja. antes era el listón de una caja de chocolates.',
 'se hizo un silencio en la calle. hasta las palomitas dejaron de saltar.',
 'la luna pidió un poquito menos de brillo.',
 'nueve entradas. una butaca. sobra sitio.'
]
const helpers=[
 'dejaste tus huellas en la {letter}. se las van a quedar.',
 'una mesa para nueve, detrás de la {letter}.',
 'una motita en la {letter}. ah. nos saludó.',
 'la {letter} aguanta la respiración.',
 'le sacaron brillo a la {letter}. ahora hay dieciocho hormigas.',
 'la {letter} está derecha. que alguien revise la escalera.'
]
function record(i){
 let {k,n,off,big,f}=model,arr=tiles(model),id=store+'.'+k,w=week(n)
 let prev=seen[id]
 try{prev=localStorage.getItem(id)||prev}catch{}
 let [old,num]=String(prev).split(',').map(Number)
 let count=big?12:6
 let slot=old===w&&Number.isInteger(num)&&num>=0?(num+1)%count:(w+k*3)%count
 if(slot===num)slot=(slot+1)%count
 seen[id]=w+','+slot
 try{localStorage.setItem(id,seen[id])}catch{}
 let b=slot%6
 let list=big?(slot>=6?encore:f===5?stories[5]:custom):
  off?(k===0||k===6?stories[k]:[stories[0][0],stories[0][1],stories[6][2],stories[6][3],stories[0][2],stories[0][5]]):
  f!==5&&[0,4,5,6].includes(k)?helpers:stories[k]
 let target=(es?['DOODDO','LUNLSL','TTRMMM','MMRMIM','JJUJEE','VVIVVV','SDASDD']:
  ['SUUDDD','MONMOM','TTSTUT','WESWNE','TTSHTT','FRIFFF','SDASDD'])[k][b]
 if(i==null)i=max(0,arr.findIndex(q=>q.ch===target))
 else if(arr[i].ch!==target||arr[i].fixed)list=helpers
 B.textContent=fill(list[b],{letter:arr[i].ch})
 action={i,b}
 C.setAttribute('aria-label',read(model))
}
function help(i){
 if(job||refresh())return
 record(i)
 t=0;ding(model.big?880:448+i*29);wake()
}
function countdown(){
 if(Y.hidden)return
 let d=new Date(),j=(friday-d.getDay()+7)%7
 if(!j){Y.textContent='ya llegó. puedes guardar el cronómetro.';return}
 let goal=new Date(d.getFullYear(),d.getMonth(),d.getDate()+j)
 let minutes=Math.ceil((goal-d)/60000),h=floor(minutes/60),m=minutes%60
 let units=minutes===1?'{h} h {m} min · una subida por la escalera.':'{h} h {m} min · {n} subidas por la escalera.'
 Y.textContent=fill(units,{h,m,n:minutes})+'\n'+'un minuto por subida. con la media vuelta de arriba y todo.'
}
H.onclick=()=>{
 Y.hidden=!Y.hidden;H.setAttribute('aria-expanded',!Y.hidden);countdown()
}
function clear(){
 file=null;key='';V.textContent='en video'
 I.replaceChildren();X.hidden=true;X.value=''
}
function input(required=false){
 let a=fields.map(el=>el.value.trim()),p=$('#problem')
 p.textContent=''
 for(let j=0;j<3;j++)if(!valid(a[j],j===2?24:14)){
  p.textContent=j===2?'hasta 24 letras en el letrero.':'hasta 14 letras por nombre.'
  if(required)fields[j].focus()
  return
 }
 return [...a,serial(new Date())]
}
function setup(){
 let d=new Date(),[to,from,line,sent]=data
 if(!M.hidden)[to,from,line]=input()||['','','']
 let changed=!model||model.n!==serial(d)||model.f!==friday
 model=config(d,friday,line,to,from)
 let {k,n}=model
 let early=received&&M.hidden&&model.big&&k===5&&sent===n-1
 $('#route').textContent=[showLine(model),early?'salió el jueves. la V seguía en su sobre.':''].filter(Boolean).join('\n')
 K.replaceChildren()
 tiles(model).forEach(({ch,x,w,fixed},i)=>{
  let b=document.createElement('button')
  b.style.left=(x-w/2)/4+'%';b.style.width=w/4+'%'
  let label=fill(fixed?'pulir la {letter}':'ayudar con la {letter}',{letter:ch})
  b.setAttribute('aria-label',label+' · '+(i+1)+'/'+model.word.length)
  b.onclick=()=>help(i);K.append(b)
 })
 if(changed)record()
 else C.setAttribute('aria-label',read(model))
 t=-.85
 if(!changed||!M.hidden||model.line)action=null
 if($('#bigger[open]'))G.bigger(read(model))
 countdown();clear();wake()
}
function refresh(){
 if(away||!model)return
 if(model.n!==serial(new Date())){
  job?.abort();setup();return true
 }
 countdown()
}
P.onchange=()=>{
 friday=P.selectedIndex
 try{localStorage.setItem(store,friday);$('#memory').textContent='se guardó en este teléfono.'}
 catch{$('#memory').textContent='solo por esta vez.'}
 setup()
}
R.onclick=()=>{
 refresh();G.bigger(read(model))
 if(es){
  $('#bigger').setAttribute('aria-label','en letra grande')
  $('#bigger button').textContent='salir'
 }
}
U.onclick=()=>{
 if(job)return
 M.hidden=!M.hidden
 U.textContent=!M.hidden?'volver':received?'responder':'pon una frase'
 U.setAttribute('aria-expanded',!M.hidden)
 setup()
 if(!M.hidden)L.focus()
}
for(let el of fields)el.oninput=()=>{
 clear()
 let [to,from,line]=input()||['','','']
 Object.assign(model,{to,from,line})
 $('#route').textContent=showLine(model)
 C.setAttribute('aria-label',read(model));paint()
}
A.onclick=()=>{
 let v=input(true)
 if(!v)return
 let s=G.write(v)
 if(s.length>4096){I.textContent='un poco más corto para que quepa en el enlace, por favor.';return}
 G.send(location.origin+'/es/friday/you/#'+s,{info:I,box:X})
}
function load(){
 job?.abort();stop();$('#bigger[open]')?.close()
 received=false;data=['','','',serial(new Date())];$('#bad').textContent=''
 if(location.hash||/\/you\/?$/.test(location.pathname))try{
  let a=G.read()
  if(!Array.isArray(a)||a.length!==4||!valid(a[0],14)||!valid(a[1],14)||!valid(a[2],24)||
   !Number.isInteger(a[3])||a[3]<0||a[3]>2932896)throw 0
  data=a;received=true
 }catch{$('#bad').textContent="falta parte del enlace. aquí tienes otro cine."}
 M.hidden=Y.hidden=true;H.setAttribute('aria-expanded','false');U.setAttribute('aria-expanded','false')
 U.textContent=received?'responder':'pon una frase'
 T.value=data[1];F.value=data[0];L.value=''
 setup()
}

// The film is made on this phone.
const opt={width:864,height:1080,fps:30,bitrate:4200000}
let movie,withSound
async function prepare(){
 try{
  let api=await import('/weightless/movie.js')
  withSound=(await api.canFilm({...opt,sound:{sampleRate:48000,numberOfChannels:1}})).ok
  let silent=(await api.canFilm({...opt,sound:false})).ok
  await document.fonts?.ready
  movie=withSound||silent?api:false
 }catch{movie=false}
}
prepare()
V.onclick=async()=>{
 if(job)return job.abort()
 refresh()
 let v=input(true)
 if(!v)return
 let id=JSON.stringify([v,friday,muted])
 if(file&&key===id){
  let files=[file]
  try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
  let a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
 }
 if(movie===undefined){I.textContent='espera un momento y vuelve a intentarlo.';return}
 let work=job=new AbortController(),m=config(new Date(),friday,v[2],v[0],v[1])
 let controls=[...fields,P,U,A,$('#sound'),...K.children]
 controls.forEach(e=>e.disabled=true)
 stop();clear();V.textContent='parar · 0%'
 try{
  if(!movie)throw 0
  let sound=null
  try{if(!muted&&withSound)sound=music(m)}catch{}
  let out=await movie.film({...opt,seconds,sound,signal:work.signal,bitrate:4200000,
   draw:(g,t)=>movieFrame(g,t,m),onProgress:x=>V.textContent='parar · '+Math.round(100*x)+'%'})
  if(!work.signal.aborted){
   file=new File([out.blob],'friday.mp4',{type:'video/mp4'});key=id
   if(!sound)I.textContent='video sin sonido'
  }
 }catch{if(!work.signal.aborted)I.textContent='esta vez no salió el video. prueba con el enlace.'}
 finally{
  job=null;controls.forEach(e=>e.disabled=false)
  V.textContent=file?'envía/guarda':'en video';refresh();wake()
 }
}
let timer
function sync(){
 clearTimeout(timer)
 if(away)return
 refresh()
 timer=setTimeout(sync,60005-Date.now()%60000)
}
G.nap(()=>{away=true;clearTimeout(timer);stop();cancelAnimationFrame(raf);job?.abort()},()=>{
 away=false;sync();wake()
})
calm.onchange=wake
addEventListener('focus',sync)
addEventListener('hashchange',load)
load();sync()
document.fonts?.load('700 70px Jost').then(paint,paint)
window.FRIDAY={seconds,draw:(ctx,t)=>movieFrame(ctx,t)}
})()
