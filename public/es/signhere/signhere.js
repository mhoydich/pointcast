/* Sign my cast. A flamingo has broken a leg, the one she was standing on, and she’s in the good armchair in the biggest plaster cast anybody has seen. It goes round the group chat and everybody signs: draw with a finger, type a line, press on a stamp, while the cast turns. Two people can sign at the same moment and the copies go back together. Later there’s a stork with a very small saw, and the cast goes up on the shelf. For something much worse than a leg there’s a plain white pillowcase and a pen, with no flamingo and no jokes. It never asks how it happened or how long it will take, and never says who hasn’t signed: pointcast.xyz/signhere/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#stage'),W=$('#work'),I=$('#status'),B=$('#link'),F=$('#film'),S=$('#sound'),
 home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),seconds=16,
 {sin,cos,PI,min,max,round,floor,abs,pow,exp}=Math,T=2*PI,K=t=>max(0,min(1,t)),E=t=>K(t)**2*(3-2*K(t)),
 step=(a,b,t)=>E((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u,wrap=(a,b)=>(a%b+b)%b,
 now=()=>performance.now()/1000,iso=s=>'\u2068'+s+'\u2069'
let lang=home
const table=`
home pointcast|pointcast
title sign my cast.|firma mi yeso.
pillow a pillowcase for you.|una funda de almohada para ti.
for for {name}|para {name}
standing she's standing on it.|ya se apoya en esa pata.
brave it was the one i was standing on.|justo la pata en la que me apoyaba.
start start a cast|empezar
gentle it's not a leg.|no es la pierna.
key she’s asked for the big chair. and the little spoon.|pidió el sillón grande. y la cucharita.
name who’s it for? · name or nickname, up to 14 letters|¿para quién es? · nombre o apodo, hasta 14 letras
story one line if you like · 40 letters|una frase si quieres · 40 letras
ladder the ladder won.|ganó la escalera.
cat it was the cat’s fault.|fue cosa del gato.
bounce we don’t talk about the trampoline.|del trampolín no se habla.
plain a white pillowcase and a pen. pass it around.|una funda de almohada blanca y una pluma. pásala de mano en mano.
make start passing it around|empezar
back go back|volver
sign leave a signature|firmar
more start another|otra
undo undo stroke|deshacer
clear clear drawing|borrar
type type a line|escribir
ink draw here|dibujar
stamp stamp|sello
mark markers|plumones
c0 midnight blue|azul noche
c1 raspberry|frambuesa
c2 bottle green|verde pino
c3 violet|morado
c4 tangerine|mandarina
c5 nearly dry|casi seco
graphite soft gray|gris suave
kind0 a drawing|un dibujo
kind1 a written line|una frase
kind2 paw print|huella
kind3 potato print|papa
kind4 coffee ring|café
patch a spot for you|tu espacio
spot another spot|otro lugar
point draw here with a finger. twelve strokes fit.|dibuja aquí con el dedo. caben doce trazos.
interrupted your line stopped there. keep it or undo the last stroke.|el trazo se interrumpió. puedes dejarlo así o deshacerlo.
edge the line stops at the edge. lift your finger to start another.|el trazo llega hasta el borde. levanta el dedo para empezar otro.
finger try again with one fingertip.|prueba otra vez con la punta de un dedo.
simplified a few bends were simplified to fit the link. check the drawing above before signing.|se simplificaron algunas curvas para que cupieran en el enlace. revisa el dibujo antes de firmar.
limit that’s twelve strokes. undo one to make room.|ya son doce trazos. borra uno para hacer espacio.
typed your line · 24 letters|tu frase · 24 letras
from your name · 12 letters|tu nombre · 12 letras
press pick a stamp to press it down.|toca un sello para estamparlo.
commit put it on|firmar
myInk this is the ink that will travel.|así quedará tu firma.
yours signed by {name}|firma de {name}
mine your marker on a blank patch|tu tinta en un espacio en blanco
empty you’ve got the whole thing to yourself.|tienes todo el espacio para ti.
join join two copies|unir copias
how if two links crossed, open one and paste the other here.|si se cruzaron dos enlaces, abre uno y pega aquí el otro.
paste the other link|el otro enlace
merge put them together|juntar
joined both copies are together. send this link around.|ya están juntas. comparte este enlace.
moved some signatures shared a spot. i made room for each one. they’re all here.|varias firmas ocuparon el mismo lugar. les hice espacio. están todas.
same these signatures are all here.|ya están todas esas firmas.
other that link is for a different gift.|ese enlace es de otro regalo.
conflict one signature has two different versions. keep both links.|hay dos versiones de una firma. guarda ambos enlaces.
overflow more than sixteen signatures. keep both links. neither has changed.|hay más de dieciséis firmas. guarda ambos enlaces. los dos siguen intactos.
bad paste the whole link from the chat.|pega el enlace completo del chat.
privacy only the link keeps this. anyone with it can read everything.|solo se guarda en el enlace. quien lo tenga puede leer todo.
pass send the new link to the chat after you sign.|al firmar, manda el nuevo enlace al chat.
space tap an empty spot to sign there.|toca un espacio libre para firmar ahí.
turn drag up or down to turn it. tap a signature to see it big.|desliza hacia arriba o abajo para girar. toca una firma para verla en grande.
tapName tap a signature to see it big.|toca una firma para verla en grande.
rotate turn it|girar
browse choose a signature|elige una firma
list read each one|ver firmas
watch watch it fill up|ver cómo se llena
pause pause|pausa
resume keep going|seguir
close close|cerrar
prev previous|anterior
next next one|siguiente
take take it off?|¿lo quitamos?
later for later|más tarde
offTip the stork’s here. one little tap, then the cast goes on the shelf.|llegó la cigüeña. un golpecito y el yeso va a la repisa.
doOff lift it off|quitar
shelf on the shelf, by the good lamp.|en la repisa, junto a la lámpara bonita.
potato the potato signed too. in its best handwriting.|también firmó la papa. con su mejor letra.
signed your ink is on. send the new link around.|ya firmaste. pasa el nuevo enlace.
unsafe if you’re not safe, here’s a place to start.|si corres peligro, aquí puedes empezar.
needName a name up to 14 letters, please.|un nombre de hasta 14 letras, por favor.
needStory up to 40 letters for this line.|hasta 40 letras para esta frase.
needFrom a name up to 12 letters, please.|un nombre de hasta 12 letras, por favor.
needType write up to 24 letters.|escribe hasta 24 letras.
needInk leave a mark or pick a stamp.|dibuja algo o elige un sello.
bytes this fits the letter limit, but some characters take more room in the link. shorten this field a little.|cabe por el número de letras, pero algunos caracteres ocupan más espacio en el enlace. acorta un poco este texto.
broken i can’t read this link. try copying the whole message if it’s just the link, or ask for a fresh copy.|no puedo leer este enlace. si el mensaje solo trae el enlace, cópialo entero. también puedes pedir otra copia.
whole paste the full link|pega el enlace completo
recover open it|abrir
neutral a place for your name.|un lugar para tu nombre.
address the address bar didn’t change. use “send it” for the new link.|la dirección no cambió. usa «enviar» para compartir el enlace nuevo.
room a pink flamingo in an armchair by the window, one eyebrow raised, her cast on three cushions.|un flamenco rosa en un sillón junto a la ventana, con una ceja levantada y el yeso sobre tres cojines.
fabric a plain white pillowcase spread out for signatures.|una funda blanca extendida para las firmas.
tapSaw a stork taps the plaster. the halves open like an egg. a slim pink leg unfolds.|una cigüeña toca el yeso. se abre como un cascarón y se estira una pata delgada y rosa.
kept the flamingo stands on both legs. the signed cast rests on the shelf beside a lamp.|el flamenco se sostiene en las dos patas. el yeso con las firmas está en la repisa junto a la lámpara.
who0 Lu|Lu
who1 Ari|Ari
who2 Sam|Sam
who3 Pip|Pip
star Kit|Kit
who5 Teo|Teo
who6 Val|Val
who7 Jo|Jo
who8 Ana|Ana
who9 Ali|Ali
who10 Noa|Noa
who11 Flo|Flo
who12 Eli|Eli
who13 Sol|Sol
who14 Max|Max
who15 Oli|Oli
hi hello!|¡hola!
xo xx|besos
send send it|enviar
film as a video|en video
save send or save|compartir
tap tap to record|grabar
cancelFilm cancel · {n}%|parar · {n}%
fail no video this time. try the link.|no salió el video. prueba con el enlace.
loading the film is getting ready. tap again in a moment.|se está preparando el video. toca otra vez en un momento.
nothing nothing saved? open this page in your browser.|¿no se guardó? abre la página en tu navegador.
mp4 signatures.mp4|firmas.mp4
webm signatures.webm|firmas.webm
show show the link|ver enlace
copyIt copy the link|copiar enlace
instruction use copy or press and hold|toca copiar o mantén presionado
copied link copied |enlace copiado 
copy copy link|copiar
manual the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
on sound on|sonido
off sound off|sin audio
retry retry sound|reintentar
`.slice(1,-1).split('\n').map(row=>{let i=row.indexOf(' ');return [row.slice(0,i),row.slice(i+1).split('|')]}),
 dict=new Map(table),tr=(l,k,v={})=>dict.get(k)[l].replace(/\{(\w+)\}/g,(_,p)=>v[p]),L=(k,v)=>tr(lang,k,v)
const clean=s=>s.normalize().trim().replace(/\s+/gu,' '),
 integer=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b,
 good=(s,n=40)=>typeof s==='string'&&s.length<=2048&&s===clean(s)&&G.letters(s).length<=n&&
 (!s||/[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s))&&
 !/[\p{Cc}\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff\ud800-\udfff]/u.test(s)
// One envelope. At most 231 header bytes and 16 records of at most 120 each.
// Even after the two alphabets (binary and GIFT) the fragment fits in 3840.
const utf=s=>new TextEncoder().encode(s),size=s=>utf(s).length,
 pack=a=>btoa(String.fromCharCode(...a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),
 unpack=s=>Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),
 random=n=>Array.from(crypto.getRandomValues(new Uint8Array(n))),
 check=v=>{if(!v)throw Error('invalid')},
 equal=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i])
function wire(lines){
 let out=[]
 for(let {pen,pts} of lines){
  out.push(121+pen)
  let a,b
  for(let [x,y] of pts){
   let i=x-a+5,j=y-b+5
   if(i>=0&&i<=10&&j>=0&&j<=10)out.push(11*i+j)
   else out.push(128+x,y)
   a=x;b=y
  }
 }
 return out
}
function unwire(d){
 let out=[],pts,x,y
 for(let i=0;i<d.length;i++){
  let v=d[i]
  if(v>=121&&v<127){
   check(d[i+1]>=128&&out.length<12)
   pts=[];out.push({pen:v-121,pts});continue
  }
  check(pts&&v!==127)
  if(v>127){x=v-128;y=d[++i]}
  else{x+=floor(v/11)-5;y+=v%11-5}
  check(x>=0&&x<128&&y>=0&&y<128)
  pts.push([x,y])
 }
 check(out.length&&equal(d,wire(out)))
 return out
}
// Keep every stroke, dot, start and finish. Add the most revealing bends first.
function fitInk(lines,budget){
 if(wire(lines).length<=budget)return lines
 let a=[],choices=[]
 function gap(i,s,e){
  let v=lines[i].pts,[x,y]=v[s],[u,w]=v[e],dx=u-x,dy=w-y,best=-1,k
  for(let j=s+1;j<e;j++){
   let h=v[j][0]-x,r=v[j][1]-y,t=K((dx*h+dy*r)/(dx*dx+dy*dy||1))
   let d=(h-dx*t)**2+(r-dy*t)**2
   if(d>best){k=j;best=d}
  }
  if(k)choices.push({i,s,e,k,best})
 }
 lines.forEach(({pen,pts},i)=>{
  let n=pts.length-1
  a.push({pen,pts:n?[pts[0],pts[n]]:[pts[0]]});gap(i,0,n)
 })
 while(choices.length){
  choices.sort((u,v)=>u.best-v.best)
  let {i,s,e,k}=choices.pop(),b=a[i].pts,c=lines[i].pts,j=b.indexOf(c[s])+1
  b.splice(j,0,c[k])
  if(wire(a).length>budget)b.splice(j,1)
  else{gap(i,s,k);gap(i,k,e)}
 }
 return a
}
const order=(a,b)=>a.time-b.time||(a.id<b.id?-1:a.id>b.id?1:0)
function record(e){
 let a=utf(e.name),d=e.kind===0?wire(e.lines):e.kind===1?utf(e.text):[]
 let t=Array.from({length:6},(_,i)=>floor(e.time/256**(5-i))%256)
 return [...t,...unpack(e.id),e.slot*8+e.kind,e.color*32+a.length-1,d.length,...a,...d]
}
function encode(x){
 let a=utf(x.name),b=utf(x.story)
 let v=[1,x.l+2*x.quiet+4*x.off,...unpack(x.id),a.length,...a,b.length,...b,x.marks.length]
 for(let e of x.marks)v.push(...record(e))
 return pack([...v,251])
}
function decode(s){
 check(typeof s==='string'&&/^[\w-]{22,2868}$/.test(s))
 let d=unpack(s),i=0
 const take=n=>{check(integer(n,0,160)&&i+n<=d.length);return d.slice(i,i+=n)},
 byte=()=>take(1)[0],str=(n,m,l,blank=false)=>{
  check(n<=m&&(n||blank))
  let v=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(new Uint8Array(take(n)))
  check(good(v,l));return v
 }
 check(byte()===1)
 let f=byte(),l=f&1,quiet=!!(f&2),off=!!(f&4)
 check(f<8&&!(quiet&&off))
 let id=pack(take(9)),name=str(byte(),56,14),story=str(byte(),160,40,true)
 let n=byte(),marks=[],ids=new Set()
 check(n<=16)
 for(let j=0;j<n;j++){
  let time=take(6).reduce((a,b)=>256*a+b,0),id=pack(take(6)),k=byte(),slot=k>>3,kind=k%8,
   c=byte(),color=c>>5,m=c%32+1,h=byte()
  check(!ids.has(id)&&slot<16&&kind<=4&&color<6&&m+h<=105&&time<2**48-16+j)
  ids.add(id)
  let e={id,time,slot,kind,color,name:str(m,32,12)}
  if(kind===0)e.lines=unwire(take(h))
  else if(kind===1)e.text=str(h,96,24)
  else check(!h)
  if(j)check(order(marks[j-1],e)<0)
  marks.push(e)
 }
 let x={id,l,quiet,off,name,story,marks}
 check(byte()===251&&d.length===i&&encode(x)===s)
 return x
}
function sealed(x){
 let s=encode(x);decode(s)
 let hash=G.seal(s);check(hash.length<=2875);return hash
}
const url=x=>(x.l?location.origin+'/es/signhere/you/#':location.origin+'/es/signhere/you/#')+sealed(x)
function unpackLink(hash){
 check(hash.length<=4097&&hash.startsWith('#'))
 let s=hash.slice(1)
 for(let i=0;i<2&&s.includes('%');i++)s=decodeURIComponent(s)
 let m=s.match(/^v2_([\w-]+)_end(?:[?&](?:utm_\w+|fbclid|gclid|igsh|igshid|twclid)=[\w.%+&=-]*)?[\s.,!?:;)\]}'"’”。，、…»›」』】）〉》،؛؟]*$/u)
 check(m)
 if(m[1][0]==='A')return decode(m[1])
 let legacy=JSON.parse(String.fromCharCode(...unpack(m[1])))
 check(G.write(legacy)===G.seal(m[1]))
 return decode(legacy)
}
function readOther(s){
 let value=s.trim()
 check(value.length<=4800)
 let u=new URL(value.replace(/\s+/gu,''))
 check(u.origin===location.origin&&/^\/(?:es\/)?signhere\/you(?:\/index\.html|\/)?$/.test(u.pathname))
 return unpackLink(u.hash)
}
function union(x,y){
 if(['id','name','story','l','quiet'].some(k=>x[k]!==y[k]))throw 'other'
 let m=new Map()
 for(let e of [...x.marks,...y.marks]){
  if(m.has(e.id)&&!equal(record(e),record(m.get(e.id))))throw 'conflict'
  m.set(e.id,e)
 }
 if(m.size>16)throw 'overflow'
 let z={...x,off:x.off||y.off,marks:[...m.values()].sort(order)}
 sealed(z);return z
}
// A slot is a preference, never an identity. Resolve collisions after the union.
function place(marks){
 let used=new Set()
 let assigned=marks.map(({slot})=>{
  if(used.has(slot))return null
  used.add(slot);return slot
 })
 return marks.map((e,i)=>{
  if(assigned[i]!==null)return assigned[i]
  let s=e.slot
  for(let d of [1,3,2,4,5,7,6,12,13,15,14,8,9,11,10]){
   let k=(((s+(d&12))%16)&12)|((s+d)%4)
   if(!used.has(k)){used.add(k);return k}
  }
 })
}
function fresh(x){
 return {time:max(Date.now(),(x.marks[x.marks.length-1]?.time||0)+1),id:pack(random(6))}
}
const ink='#302331',deep='#161d32',clay='#b7432b',red='#ee5735',honey='#ffbd4f',cream='#fff0bb',milk='#fff7da',
 pine='#175050',mint='#71c4aa',sea='#318982',plum='#703346',brown='#703b2c'
let g
function canvas(w,h,fn){let a=el('canvas');a.width=w;a.height=h;use(a.getContext('2d'),fn);return a}
function use(c,fn){let save=g;g=c;g.save();g.lineCap=g.lineJoin='round';try{fn()}finally{g.restore();g=save}}
function at(x=0,y=0,z=1,r=0,h=z){g.save();g.translate(x,y);g.rotate(r);g.scale(z,h)}
function up(){g.restore()}
function paint(f,b,n=3){if(f){g.fillStyle=f;g.fill()}if(b){g.lineWidth=n;g.strokeStyle=b;g.stroke()}}
function R(f,x,y,w,h,r=0,b,n){
 g.beginPath()
 if(r&&g.roundRect)g.roundRect(x,y,w,h,r)
 else g.rect(x,y,w,h)
 paint(f,b,n)
}
function O(f,x,y,w,h=w,r=0,b,n){g.beginPath();g.ellipse(x,y,w,h,r,0,T);paint(f,b,n)}
const paths=new Map()
function path(d){
 if(paths.has(d))return paths.get(d)
 let a=new Path2D('M'+d);if(paths.size<420)paths.set(d,a)
 return a
}
function P(f,d,b,n=3){
 let a=path(d);if(f){g.fillStyle=f;g.fill(a)}if(b){g.lineWidth=n;g.strokeStyle=b;g.stroke(a)}
}
const line=(c,d,n)=>P(null,d,c,n)
function stroke(c,n,...p){
 g.beginPath();g.moveTo(p[0],p[1])
 if(p.length===6)g.quadraticCurveTo(...p.slice(2))
 else if(p.length===8)g.bezierCurveTo(...p.slice(2))
 else g.lineTo(p[2],p[3])
 paint(null,c,n)
}
function grad(x,y,u,v,...a){let q=g.createLinearGradient(x,y,u,v);a.forEach((f,i)=>q.addColorStop(i/(a.length-1),f));return q}
function glow(x,y,r,f){let q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,f);q.addColorStop(1,f.slice(0,7)+'00');O(q,x,y,r)}
function gleam(x,y,z,f=milk){at(x,y,z);P(f,'0 -1Q.11 -.11 .8 0Q.11 .11 0 1Q-.11 .11 -.8 0Q-.11 -.11 0 -1');up()}
function text(s,x,y,n,w,f=ink,serif=false,dir=G.way(s)){
 g.fillStyle=f;g.font=serif?'italic bold '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif'
 g.direction=dir;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y,w)
}
function rows(s,x,y,n,w,f,count=2,serif=false){
 let a=G.fold(s,floor(1.74*w/n),count)
 a.forEach((v,i)=>text(v,x,y+(i-(a.length-1)/2)*n*1.17,n,w,f,serif,G.way(s)))
}
function rand(k){return ()=>((k=Math.imul(1664525,k)+1013904223>>>0)/4294967296)}
const files=['room','flamingo','chair','cushions','stork','shelf'],images=[]
const bounded=p=>Promise.race([p,new Promise(resolve=>setTimeout(resolve,4000))])
const ready=bounded(Promise.all(files.map((s,i)=>new Promise(resolve=>{
 let a=images[i]=new Image()
 a.onload=()=>{resolve(true);if(!job&&!away&&!current.quiet)refresh()}
 a.onerror=()=>resolve(false);a.src='/signhere/'+s+'.webp'
}))))
const art=x=>x.quiet?Promise.resolve():ready
function picture(j,...args){
 let a=images[j]
 if(a.naturalWidth&&a.complete&&(!job?.pictures||job.pictures[j])){
  try{g.drawImage(a,...args);return}catch{}
 }
 let [x,y,w,h]=args
 at(x,y,w/1000,0,h/840)
 if(j===0||j===5){
  R(grad(0,0,0,840,'#f9d596','#e6aa68'),0,0,1000,840)
  for(let i=0;i<1000;i+=48)R('#fffad132',i,0,11,840)
  R('#ac6544',0,724,1000,116)
  if(!j){
   R(milk,574,40,351,370,20,brown,6)
   R('#87cfd4',590,56,319,338,9)
   O(cream,837,132,49)
   R(milk,737,48,19,350);R(milk,581,214,334,16)
   R(brown,557,401,384,19,6)
  }else{
   R(brown,291,430,656,33,8);R('#f6ab59',291,430,656,9,4)
   for(let k of [354,864])P(brown,k+' 458h48l-48 76Z')
   O(pine,848,418,57,12);R(pine,842,232,12,186)
   glow(848,239,145,'#fffac8c9')
   P(cream,'787 106H908L941 262H753Z',brown,5)
   O(honey,848,261,93,10,0,brown,4)
  }
 }else if(j===2){
  R(pine,84,29,792,711,173,ink,10)
  R(sea,120,56,725,561,146)
  for(let i of [279,505,731])O(pine,i,240,17,14)
  R(pine,36,541,905,260,85,ink,10)
  for(let i of [45,759])R('#247976',i,433,195,283,84,ink,9)
 }else if(j===3){
  for(let i=0;i<3;i++){
   at(177+316*i,518-35*i,1,.05-i*.07)
   R([honey,mint,cream][i],-175,-233,351,469,100,brown,10)
   R(null,-156,-207,312,416,90,milk,7);up()
  }
 }else if(j===4){
  P(milk,'617 591Q803 420 951 711L831 808H551Z',ink,11)
  P(ink,'802 648L950 711L862 782Z')
  line(milk,'719 681Q521 431 642 236',112)
  O(milk,645,201,150,122,0,ink,10)
  P('#f08b34','541 212L107 465L579 293Z',ink,9)
  O(ink,584,182,18);O(milk,578,176,6)
  O(milk,611,548,77,48,-.26,ink,9)
 }else if(j===1){
  O('#ef5769',472,638,320,177)
  O('#ff8690',392,644,208,108,-.23)
  line('#ff8996','482 592C180 359 713 373 536 195',110)
  O('#ff7e89',562,165,146,121)
  P(ink,'671 156Q896 191 790 322L713 250Z')
  O(milk,620,157,41,36);O(ink,635,164,18)
  line(plum,'557 84Q609 46 664 85',13)
 }
 up()
}
function shadow(s=1){
 g.shadowColor=s?'#50213659':'transparent';g.shadowBlur=13*s;g.shadowOffsetY=12*s;g.shadowOffsetX=-5*s
}
function clip(x,y,w,h){g.beginPath();g.rect(x,y,w,h);g.clip()}
function frame(ctx,w,h,fn){
 use(ctx,()=>{
  let a=ctx.canvas.width,b=ctx.canvas.height,z=min(a/w,b/h)
  g.setTransform(1,0,0,1,0,0);R('#134846',0,0,a,b)
  at((a-w*z)/2,(b-h*z)/2,z);clip(0,0,w,h);fn();up()
 })
}
// The same flecks go round with the ink. A biased weave and overlapping wraps.
const textures=[]
function plaster(fabric){
 let k=+fabric
 if(textures[k])return textures[k]
 textures[k]=canvas(512,512,()=>{
  let a=g.createImageData(512,512),r=rand(27)
  for(let y=0;y<512;y++)for(let x=0;x<512;x++){
   let i=(x+512*y)*4,u=(x+floor(y/8))%7,v=(y+floor(x/8))%7
   let n=2*sin(x*.11+y*.09)+3*cos(x*.031-y*.062)+29*(r()-.5)
   n+=u===0?-19:u===1?9:v===0?-11:v===1?6:0
   if(r()<.043)n-=35*r()
   a.data[i]=243+n;a.data[i+1]=241+n;a.data[i+2]=232+n+6*sin(x*.037+y*.02);a.data[i+3]=255
  }
  g.putImageData(a,0,0)
  if(fabric)return
  for(let i=-1;i<4;i++){
   at(i*256,-10,1,.245)
   R(grad(-13,0,27,0,'#b5ab9d00','#79635930','#ffffff70','#fffefe00'),-15,0,45,600)
   for(let j=0;j<10;j++)stroke(j%2?'#90766121':'#ffffffb0',1,r()*7,0,r()*6,580)
   up()
  }
 })
 return textures[k]
}
const colors=['#17357c','#c41e4b','#00654b','#993fa4','#dc5a07','#303442']
function stamp(kind,c){
 if(kind===2){
  P(c,'-80 31Q-43 -43 -3 -39Q34 -40 75 28C110 96 44 94 17 84Q-7 78 -36 89C-104 107 -103 61 -80 31Z')
  for(let j of [-3,-1,1,3])O(c,j*34,-102+j*j*6,25,37,.14*j)
 }else if(kind===3){
  P(c,'-121 14Q-105 -74 -41 -101Q31 -127 90 -76Q134 -26 108 49Q84 115 -19 109Q-138 81 -121 14Z')
  g.save();g.globalCompositeOperation='destination-out'
  for(let x of [-34,33])O(ink,x,-24,10,17)
  line(ink,'-41 29Q9 68 57 19',10)
  for(let j=0;j<8;j++){let a=T*j/8;O(ink,99*cos(a),89*sin(a),7,4,a)}
  g.restore()
 }else{
  let r=rand(91)
  for(let j=0;j<46;j++){
   g.beginPath();g.arc(0,0,103+r()*15,j*.19,j*.19+r()*2.6)
   g.save();g.globalAlpha*=.27;paint(null,c,2+r()*4);g.restore()
  }
  O(c,107,24,10,22,.6);O(c,73,107,9);O(c,113,123,4)
 }
}
function trace(pts,n,c,wet){
 let x=i=>24+312*pts[i][0]/127,y=i=>20+251*pts[i][1]/127
 let last=n-1
 function path(){
  g.beginPath();g.moveTo(x(0),y(0))
  for(let j=1;j<last;j++)g.quadraticCurveTo(x(j),y(j),(x(j)+x(j+1))/2,(y(j)+y(j+1))/2)
  g.lineTo(x(last),y(last))
 }
 at();path()
 g.globalAlpha*=.18;paint(null,c,20);up()
 path();if(c===colors[5]){at();g.setLineDash([5,1,9,2]);g.globalAlpha=.61;paint(null,c,10);up();paint(null,c,2)}else paint(null,c,12)
 for(let i of [0,last]){
  O(c,x(i),y(i),7.3,7.9,.4)
  at();g.globalAlpha*=.16;O(c,x(i),y(i),10.4);up()
 }
 if(wet>0){at(0,-2);g.globalAlpha*=.52*wet;path();paint(null,'#fff8cb',2.8);up()}
}
function scratch(c,s,x,y,n,w){
 at(x,y,1,-.048)
 g.font='italic 600 '+n+'px Jost,system-ui,sans-serif'
 g.textAlign='center';g.textBaseline='middle';g.direction=G.way(s)
 g.strokeStyle=c;g.lineWidth=1.4;g.strokeText(s,0,0,w)
 g.fillStyle=c;g.fillText(s,0,0,w);up()
}
function signTile(e,progress=1,wet=0){
 let a=canvas(360,360,()=>{
  const c=colors[e.color],u=K(progress*1.45)
  if(e.kind===0){
   let left=Math.ceil(e.lines.reduce((n,b)=>n+b.pts.length,0)*u)
   for(let b of e.lines){
    let n=min(left,b.pts.length)
    if(n<=0)break
    trace(b.pts,n,colors[b.pen],wet);left-=n
   }
  }else if(e.kind===1){
   at();clip(G.way(e.text)==='rtl'?360*(1-u):0,0,360*u,290)
   let lines=G.fold(e.text,9,3)
   lines.forEach((s,j)=>scratch(c,s,180,142+75*(j-(lines.length-1)/2),min(95,190/lines.length),320))
   up()
  }else if(u>0){
   at(178,147,.9+.16*(1-u),-.17);g.globalAlpha*=u;stamp(e.kind,c);up()
  }
  if(progress>.65){
   let w=360*step(.65,1,progress)
   at();clip(G.way(e.name)==='rtl'?360-w:0,278,w,82)
   scratch(c,e.name,180,316,59,304);up()
  }
  let r=rand(981)
  g.globalCompositeOperation='destination-out'
  for(let i=0;i<1750;i++)R('#00000053',r()*360,r()*360,r()*3,1.4)
  if(e.color===5&&e.kind!==0){
   for(let i=0;i<510;i++)stroke('#0000008a',1.7,-4,r()*370,363,r()*370)
  }
 })
 return a
}
let tiles=new WeakMap()
function tile(e){
 if(!tiles.has(e))tiles.set(e,signTile(e))
 return tiles.get(e)
}
function paper(x,y,w,h,fabric=false){
 R('#fff9ed',x,y,w,h)
 at();g.globalAlpha=fabric?.33:.84
 R(g.createPattern(plaster(fabric),'repeat'),x,y,w,h);up()
}
function outline(x,y,w,h){
 at();g.setLineDash([9,12]);R(null,x,y,w,h,22,'#73573999',2.6);up()
}
let cache
function surface(x,n,part,target=-1){
 if(!cache||cache.x!==x||cache.target!==target){
  cache={x,target,n:-1,part:-1,sheet:cache?.sheet||canvas(1440,1440,()=>{}),slots:place(x.marks)}
 }
 let a=cache
 if(a.n===n&&part===a.part)return a.sheet
 use(a.sheet.getContext('2d'),()=>{
  function cell(k,e,f){
   at(360*(k%4),floor(k/4)*360)
   clip(0,0,360,360)
   at(-360*(k%4),-floor(k/4)*360);paper(0,0,1440,1440,x.quiet);up()
   if(e&&f>0){
    g.globalCompositeOperation='multiply';g.globalAlpha=.95
    let c=f>=1?tile(e):signTile(e,f,1)
    g.drawImage(c,0,0)
    if(f<1)c.width=1
   }else if(k===target)outline(15,15,330,330)
   up()
  }
  if(a.n!==n){
   for(let j=0;j<16;j++){let i=a.slots.indexOf(j);cell(j,i>=0&&i<n?x.marks[i]:null,1)}
  }
  if(n<x.marks.length)cell(a.slots[n],x.marks[n],part)
 })
 a.n=n;a.part=part
 return a.sheet
}
function toes(x,y,tw){
 at(x,y,1,tw)
 for(let i=-1;i<=1;i++){
  at(0,0,1,i*.43)
  P('#ff847d','-23 -22H58Q97 -21 94 -6Q92 15 59 15H-23',plum,4)
  stroke('#ffbb96',4,21,-12,63,-13);up()
 }
 up()
}
// Project an unrolled square onto a flared plaster tube in narrow longitudinal strips.
function shell(x,tex,yaw,tw=0){
 if(x.quiet){
  at(0,-425);shadow()
  R(milk,-58,-5,830,788,142,'#dbd6ce',7);shadow(0)
  R(null,-27,18,765,741,122,'#a9adab',2)
  if(tex)g.drawImage(tex,23,33,666,700)
  for(let j of [-1,1]){
   at(357,390,j,0,1)
   P('#96857127','317 -346Q384 -238 357 -14L335 -118L346 116Q292 33 317 -346')
   line('#ece2d4','348 -24L348 275',4);up()
  }
  up();return
 }
 let W=710,a=132,b=171
 at();shadow()
 O('#e4d5c8',0,0,45,a)
 P('#dfd6cb','0 -132L710 -171V171L0 132Z')
 O('#dad1ca',W,0,58,b);shadow(0)
 O('#fff9ef',W+4,0,58,b-3,0,'#d6c7ad',3)
 at();O(null,W+6,0,55,b-5);g.clip()
 paper(W-52,-b,115,2*b)
 R(grad(W-20,-b,W+14,b,'#fffee785','#faf7f520','#78565e68'),W-54,-b,115,2*b)
 for(let j=-6;j<=6;j++)stroke('#c4b29c5e',3,W-53,j*26+19,W+46,j*26-8)
 up()
 O('#8a6559',W+23,0,34,75,0,milk,8)
 O('#532d3b',W+26,0,30,71)
 if(tw!==null){
  at(W+21,0,1,tw)
  O('#f97374',9,4,24,46,0,plum,3)
  toes(24,2,.06)
  O('#ff847d',21,0,17,17)
  up()
 }
 for(let i=0;i<96;i++){
  let angle=(i/96-.5)*PI,next=angle+PI/96
  let u=sin(angle),v=sin(next),y=wrap(180+360*yaw+angle*720/PI,1440)
  let shift=cos(angle)*-44
  at(shift,u*a)
  g.transform(1,u*(b-a)/W,0,1,0,0)
  if(tex){
   let h=(v-u)*a
   // Follow the slope at the near lip, extending the slice past the next edge.
   g.drawImage(tex,0,y,1440,min(7.5,1440-y),0,0,W,h*1.31+1)
  }else R(milk,0,0,W,(v-u)*b+1)
  up()
 }
 let sh=grad(0,-162,0,169,'#876c6466','#fffbe446','#fffff912','#87a6bf12','#44344b94')
 P(sh,'0 -132L710 -171C651 -98 651 98 710 171L0 132C-60 77 -60 -77 0 -132')
 for(let u of [0,1]){
  at(u*710,0,1,0,u?1:.77)
  line('#fffeef','0 -168C-57 -85 -57 85 0 168',5)
  line('#6e534662','-8 -166C-66 -71 -66 74 -8 166',3);up()
 }
 up()
}
function demo(l){
 let x={quiet:false,off:false,l,name:tr(l,'star'),story:'',marks:[]}
 let flower=Array.from({length:39},(_,i)=>{
  let a=T*i/38,r=38+18*sin(5*a)
  return [round(61+r*cos(a)),round(61+r*sin(a))]
 })
 let things=[
  [[[17,17],[20,60],[61,72],[85,61],[103,11],[111,95],[80,114],[31,111],[16,97],[17,17]],[[42,76]],[[87,78]],[[53,90],[64,102],[74,91]]],
  2,1,[[[63,117],[6,54],[9,18],[31,11],[54,25],[62,52],[78,13],[112,7],[118,31],[114,65],[63,117]]],
  3,[flower,[[52,60],[64,53],[73,61],[61,73],[52,60]]],4,1,
  4,1,2,3,1,3,2,4]
 let names=Array.from({length:16},(_,j)=>tr(l,j===4?'star':'who'+j))
 for(let j of [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]){
  let v=things[j],kind=Array.isArray(v)?0:v,color=[0,2,3,1,4,1,0,2][j%8]
  x.marks.push({name:names[j],slot:j,color,kind,lines:kind?[]:v.map(pts=>({pen:color,pts})),text:tr(l,j===2?'hi':'xo')})
 }
 return x
}
const example=demo(home)
function saw(t){
 let w=step(0,.95,t)*(1-step(2,2.9,t))
 at(1010-w*388,53,.88,.03)
 shadow();picture(4,0,0,400,520);shadow(0)
 at(222,333,1,.14+.055*sin(t*21)-.34*step(1.19,1.49,t)+.35*step(1.55,1.93,t))
 R('#745044',-41,-18,74,39,9,ink,4)
 P('#76ada5','-29 -6L-161 4L-159 24L-30 20Z',ink,3)
 stroke(milk,4,-149,15,-62,9);up();up()
}
function leg(x,y,a,len){
 at(x,y,1,a)
 for(let [c,n] of [[plum,27],['#f67580',20],['#ffaf93',6]])stroke(c,n,0,0,len,0)
 O('#fa867e',len*.63,0,16,17,0,plum,3)
 up()
}
function roomScene(x,yaw,t,off=-1,tw=0){
 let open=step(1.51,3.42,off)
 picture(0,0,0,1000,840)
 at();shadow();picture(2,-10,2,550,690)
 picture(1,42,24+2*sin(t*2),469,517)
 picture(3,74,548,874,292);up()
 if(off>=0)saw(off)
 at(146,575,1,-.058)
 if(open)leg(61,-135,2.05,132)
 leg(0,-15,.024,753)
 if(open){toes(765,2,.16*sin(open*11))}
 if(!open)shell(x,cache.sheet,yaw,tw)
 else for(let i of [-1,1]){
  at(0,i*79*open,1,i*open*.46)
  clip(-99,i<0?-222:0,945,222)
  shell({...x,off:true},cache.sheet,yaw,null)
  up()
 }
 up()
}
function shelfScene(x,yaw,t){
 picture(5,0,0,1000,840)
 at(337,342,.515);shell({...x,off:true},cache.sheet,yaw,null);up()
 for(let i of [-1,1]){
  let a=PI/2-i*.112
  leg(243+i*23,452,a,307)
  toes(243+i*57,755,i>0?.05:PI-.05)
 }
 at();shadow();picture(1,9,38+sin(t*2)*2,430,474);up()
}
function scene(x,{t=0,n=x.marks.length,part=0,yaw=.5,off=-1,spot=-1,tw=0}={}){
 surface(x,n,part,spot)
 if(x.quiet){
  R(grad(0,0,1000,840,'#9ec7c0','#336e6c'),0,0,1000,840)
  at(145,455);shell(x,cache.sheet,0);up()
 }else if(off>=4.25)shelfScene(x,yaw,t)
 else{
  roomScene(x,yaw,t,off,tw)
  if(off>3.5){
   at();g.globalAlpha=step(3.5,4.25,off);shelfScene(x,yaw,t);up()
  }
 }
}
function poster(){
 let x=example
 surface(x,16,0)
 at(0,-36,1.2)
 picture(0,0,0,1000,840);picture(2,8,-55,670,780)
 picture(1,62,23,514,567)
 picture(3,70,409,890,325);up()
 at(135,459,1.135,-.038);shell(x,cache.sheet,.42);up()
 at(932,136,.96,-.064)
 R('#783a2d4d',-249,-112,490,254,15)
 R(milk,-250,-121,490,246,12,brown,5);R(null,-237,-108,464,219,7,'#df7656',3)
 let title=tr(home,'title'),cut=title.lastIndexOf(' '),a=title.slice(0,cut),b=title.slice(cut+1)
 text(a,-6,-46,95,412,pine,true);text(b,-8,46,108,412,'#ae3551',true)
 up()
}
function reel(x,t,film=false){
 let count=x.marks.length,d=film?(x.off?7.55:12.5):max(2.1,count*1.55),s=film?1.25:.62
 let u=K((t-s)/d),v=count*u
 let n=floor(v),part=v-n,slots=place(x.marks),row=j=>floor((slots[max(0,j)]||0)/4)
 let a=row(n-1),b=n<count?row(n):a
 let yaw=a+(wrap(b-a+2,4)-2)*step(0,.31,part)
 if(!n)yaw=b
 let turn=x.quiet?.85:film?3.14:7.5
 yaw+=4*E((t-d-s)/turn)
 if(film&&x.off&&count&&t>=11.95)yaw+=wrap(floor(slots[0]/4)-a+2.28,4)*step(11.95,14,t)-2*step(11.95,14,t)
 let off=film&&x.off?(t-11.65)*1.66:-1
 let tw=n<count&&slots[n]%4===3?.16*sin(PI*part*4)*sin(PI*part):0
 return {n,part,yaw,t,tw,off,end:s+d+turn,active:t<s?-1:n<count?n:-1}
}
function movie(ctx,t,x){
 if(ctx.canvas.width>ctx.canvas.height)return frame(ctx,1200,630,()=>{
  R(grad(0,0,1200,630,pine,'#29766f'),0,0,1200,630)
  at(599,318,1,-.035);shadow()
  R(milk,-547,-252,1094,504,54);shadow(0)
  R(null,-525,-232,1050,464,40,'#a4bbb2',3)
  for(let [i,left,top,r] of [[3,-502,-123,-.15],[5,268,-123,.16]]){
   at(left,top,.65,r);clip(0,0,360,278);g.drawImage(tile(example.marks[i]),0,0);up()
  }
  rows(tr(home,'neutral'),0,-4,91,552,pine,2,true)
  up()
 })
 frame(ctx,1000,1250,()=>{
  let v=reel(x,t,true),l=x.l
  R(grad(0,0,0,1250,pine,'#287e75','#143848'),0,0,1000,1250)
  let done=v.off>=4.05
  text(tr(l,done?'standing':x.quiet?'pillow':'title'),500,95,91,909,milk,true)
  at(0,193);clip(0,0,1000,840);scene(x,v);up()
  let e=x.marks[v.active],lead=tr(l,'for',{name:iso(x.name)})
  if(e){
   text(e.name,500,1100,69,881,cream,true)
   if(e.kind===1)text(e.text,500,1183,55,890,milk)
  }else{
   text(lead,500,1105,75,882,cream,true)
   if(x.story&&(!x.off||t<11.76))text(x.story,500,1186,51,901,milk)
  }
 })
}
// A spring clock, a spoon against china and the drag of felt on chalk.
function audioBuffer(x,kind){
 let rate=48000,d=kind==='movie'?seconds:kind==='tick'?8:kind==='saw'?4.35:.46
 let a=new AudioBuffer({sampleRate:rate,length:round(rate*d),numberOfChannels:1}),data=a.getChannelData(0),rand1=rand(317)
 if(x.quiet)return a
 function sound(t,len,f,end,v,hiss=0,sweep=0){
  let p=0,y=0
  for(let i=0,j=round(t*rate);i<len*rate&&i+j<data.length;i++){
   let u=i/(len*rate)
   y+=.58*(rand1()*2-1-y)
   p+=T/rate*(mix(f,end,u)+sweep*sin(u*17.2))
   data[j+i]+=v*min(1,i/66)*(1-u)**1.68*(sin(p)+.3*sin(2.014*p)+y*hiss)
  }
 }
 function rub(t,len){
  for(let i=0;i<len;i+=.114){
   let hz=617+rand1()*400
   sound(t+i,.17,hz,hz*(1.14+rand1()*.27),.067+rand1()*.037,1.27,68)
   sound(t+i,.13,147,71,.03,3)
  }
 }
 function spoon(t){
  for(let i of [0,.19]){
   sound(t+i,.5,1442,1443,.108)
   sound(t+i,.25,2422,2423,.056,.21)
   sound(t+i,.115,563,324,.084,1.2)
  }
 }
 function tap(t){
  for(let j=0;j<5;j++)sound(t+.11*j,.11,253,174,.045,4.1)
  sound(t+.68,.25,354,108,.28,1.6)
  sound(t+.71,.27,732,558,.074,.8)
  sound(t+.95,.24,165,117,.082,2)
 }
 if(kind==='movie'||kind==='tick'){
  for(let j=0;j<d;j++){sound(j+.08,.09,j%2?792:673,417,.048,1.4);sound(j+.11,.05,262,170,.032,1)}
  spoon(kind==='movie'?10:3.25)
 }
 if(kind==='movie'){
  let n=x.marks.length
  for(let i=0;i<n;i++){
   let time=1.25+(x.off?7.55:12.5)*i/n
   if(x.marks[i].kind<2)rub(time,min(.84,3.3/n))
   else sound(time,.17,213,74,.18,1.6)
  }
  if(x.off){tap(11.85);spoon(14.74)}
 }else if(kind==='saw')tap(.97)
 else if(kind==='pen')rub(0,.21)
 else if(kind==='stamp')sound(0,.17,213,74,.18,1.6)
 for(let i=data.length-1;i>=0;i--){
  if(i>=1920)data[i]+=.17*data[i-1920]
  data[i]=Math.tanh(data[i]*1.7)*min(1,(data.length-i)/960)
 }
 return a
}
const score=x=>audioBuffer(x,'movie')
let on=false,retry=false,ac,sounded=-1
function hush(){G.close(ac);ac=null;G.loud(false)}
function soundLabel(){
 S.textContent=L(retry?'retry':on?'on':'off')
 S.setAttribute('aria-pressed',String(on))
}
function noise(k,loop=false){
 if(!ac||!on||away||job)return
 if(k==='pen'&&now()-sounded<.15)return
 if(k==='pen')sounded=now()
 try{
  let q=ac.createBufferSource()
  q.buffer=audioBuffer(current,k);q.loop=loop;q.connect(ac.destination);q.start()
 }catch{on=false;retry=true;hush();soundLabel()}
}
function listen(){
 if(!on||job||away)return
 hush()
 let a,ran=false
 function fail(){if(a===ac||!ac&&!a){retry=true;on=false;hush();soundLabel()}}
 try{
  G.loud(true);a=ac=new(window.AudioContext||window.webkitAudioContext)()
  function state(){
   if(ac!==a)return
   if(a.state==='running'){ran=true;retry=false;soundLabel()}
   else if(ran||a.state==='interrupted'||a.state==='closed')fail()
  }
  a.onstatechange=state;a.resume().then(state,fail)
  noise('tick',true);state()
  let start=a.currentTime
  setTimeout(()=>{if(a===ac&&(!ran||a.currentTime<=start))fail()},1500)
 }catch{fail()}
}
S.onclick=()=>{
 if(job||away)return
 on=!on;retry=false
 if(on)listen();else hush()
 soundLabel()
}
const M=$('#extra'),caption=$('#caption'),dialog=$('#reading'),
 add=(p,tag,s='',id='')=>{let e=el(tag);if(id)e.id=id;e.textContent=s;p.append(e);return e},
 set=(s,t)=>$(s).textContent=t,show=(s,v=true)=>$(s).hidden=!v,
 group=(p,id='')=>{let e=add(p,'div','',id);e.className='row';return e},
 hint=(p,k)=>{let e=add(p,'p',L(k));e.className='fine';return e},
 btn=(p,k,fn,style='',id=k)=>{
  let b=add(p,'button',L(k),id);b.type='button';b.className=style
  b.onclick=()=>{if(!job&&!away&&!drag)fn(b)}
  return b
 },
 cleanInput=e=>clean(e.value.slice(0,2049)),
 field=(p,k,id)=>{
  let e=add(add(p,'label',L(k)),'input','',id)
  e.dir='auto';e.autocomplete='off';e.setAttribute('aria-describedby','error')
  e.oninput=()=>set('#error','');return e
 },
 submit=(p,k,id)=>{let b=add(p,'button',L(k),id);b.type='submit';b.className='gold';return b}
let current=example,mode='',away=false,job,file,prepared,here,raf=0,last=0,clock=0,
 yaw=.5,drag,draft,showing=-1,playing=false,focusIndex=-1,lastPlayed=-1,wet=0,twitch=0,opening=false
let composingField
W.addEventListener('compositionstart',e=>composingField=e.target)
W.addEventListener('compositionend',()=>composingField=null)
W.addEventListener('focusout',e=>{if(e.target===composingField)composingField=null})
W.addEventListener('submit',e=>{
 if(away||job||composingField&&e.target.contains(composingField)){
  e.preventDefault();e.stopImmediatePropagation()
 }
},true)
function err(k,e){
 set('#error',L(k));e?.focus({preventScroll:true})
 requestAnimationFrame(()=>$('#error').scrollIntoView({block:'nearest'}))
}
function clearShare(){I.replaceChildren();B.hidden=true;B.value='';B.setAttribute('aria-label',L('copy'))}
function stop(){cancelAnimationFrame(raf);raf=0}
let disclosed
function base(m,x,title,focus=true){
 if(x.quiet){on=retry=false;hush()}
 S.hidden=!!x.quiet
 $('#home').href=x.l?'/es/hi/':'/hi/'
 stop();clearShare();file=prepared=null
 if(dialog.open)dialog.close()
 set('#by','');set('#what','');$('#large').removeAttribute('aria-label');$('#large').width=720
 current=x;mode=m;lang=x.l;drag=null;draft=null;showing=-1;playing=opening=false
 wet=twitch=clock=0;focusIndex=lastPlayed=-1
 document.body.className=m+(x.quiet?' quiet':'')
 document.documentElement.lang=lang?'es':'en';document.title=L(x.quiet?'pillow':x.off?'standing':'title')
 W.replaceChildren();M.replaceChildren();caption.replaceChildren()
 set('#bad','');set('#error','');set('h1',title);show('#tools',false)
 C.setAttribute('aria-label',L(m==='edit'?'mine':x.quiet?'fabric':x.off?'kept':'room'))
 soundLabel()
 if(focus){$('h1').focus({preventScroll:true});scrollTo(0,0)}
}
function danger(...list){
 return list.some(value=>{
  let s=value.toLowerCase().normalize('NFKD').replace(/[\p{M}\p{Cf}]/gu,'').replace(/[’']/gu,'').replace(/[^a-z🆘]+/gu,' ').trim()
  if(/🆘|^(?:please )?(?:help me|i need help|ayuda|ayudame|necesito ayuda|socorro)(?: please| por favor)?$/.test(s))return true
  if(/\b(?:not safe|unsafe|in (?:immediate )?danger|(?:dont|do not|doesnt|cant) feel safe|(?:scared|afraid) to go home|cant go home|(?:hurting|hitting|threatening|abusing|hits|hurts) me|(?:hurt|kill|harm) myself|want to die|dont want to live|suicid\w*|self harm)\b/.test(s))return true
  return /\b(?:no (?:estoy|me siento|estamos|nos sentimos) (?:a salvo|segur[oa]s?)|en peligro|corro peligro|(?:me|nos) (?:estan? )?(?:pega(?:n|ndo)?|golpea(?:n|ndo)?|amenaza(?:n|ndo)?|hace[n]? dano|haciendo dano|lastima(?:n|ndo)?)|tengo miedo|quiero (?:morir(?:me)?|matarme|hacerme dano)|no quiero vivir|no puedo volver a casa)\b/.test(s)
 })
}
function help(focus=true){
 if(on){on=false;hush();soundLabel()}
 let p=$('#error'),a=p.querySelector('a')
 if(!a){
  p.replaceChildren()
  a=add(p,'a',L('unsafe'),'help');a.href='/awake/'
 }
 if(focus)a.focus()
}
function monitor(e){
 function examine(){
  if(!e.isConnected||e.parentNode.hidden)return
  if(danger(cleanInput(e)))help(false)
 }
 e.addEventListener('input',q=>{if(!q.isComposing)examine()})
 e.addEventListener('compositionend',examine)
}
function note(p,s){if(s)add(add(p,'p'),'bdi',s)}
function front(focus=true){
 editingCopy=false
 if(location.hash||/\/you\b/.test(location.pathname))try{
  history[focus?'pushState':'replaceState'](null,'',lang?'/es/signhere/':'/signhere/');here=location.href
 }catch{}
 base('home',lang===home?example:demo(lang),L('title'),focus);yaw=.42
 add(W,'p',L('brave'),'tag')
 let a=group(W)
 btn(a,'start',()=>make(false),'gold');btn(a,'gentle',()=>make(true))
 hint(W,'key');refresh()
}
function make(quiet,previous){
 let x={l:lang,quiet,name:'',story:'',off:false,marks:[],id:pack(random(9))}
 base('make',x,L(quiet?'pillow':'title'))
 if(quiet)hint(W,'plain')
 let f=add(W,'form'),name=field(f,'name','name'),story
 monitor(name)
 story=field(f,'story','story');monitor(story)
 if(!quiet){
  let a=group(f,'ideas')
  for(let k of ['ladder','cat','bounce'])btn(a,k,()=>{story.value=L(k);set('#error','')},'plain')
 }
 let r=group(f);btn(r,'back',()=>previous?book(previous):front(),'plain');submit(r,'make','make')
 hint(M,'privacy');disclosed=x.id
 f.onsubmit=e=>{
  e.preventDefault()
  let n=cleanInput(name),s=story?cleanInput(story):''
  if(danger(n,s))return help()
  if(!good(n,14)||!n||name.value.length>2048)return err('needName',name)
  if(!good(s)||story?.value.length>2048)return err('needStory',story)
  if(size(n)>56||size(s)>160)return err('bytes',size(n)>56?name:story)
  editingCopy=false;saveBook({...x,name:n,story:s})
 }
 refresh()
}
let editingCopy=false
function saveBook(x,msg='',row){
 let u=url(x)
 try{
  if(u!==location.href){
   history[editingCopy?'replaceState':'pushState'](null,'',u)
   editingCopy=true
  }
 }catch{}
 here=location.href
 book(x,msg,false,row)
 if(here!==u)set('#bad',L('address'))
}
function firstOpen(x){
 let used=place(x.marks)
 return [0,1,4,5,2,3,6,7,8,9,12,13,10,11,14,15].find(i=>!used.includes(i))
}
function book(x,msg='',auto=false,row){
 lang=x.l;base('book',x,x.off?L('standing'):L('for',{name:iso(x.name)}))
 yaw=row??(x.marks.length?floor(place(x.marks).pop()/4):0)
 let n=x.marks.length,a=group(W,'playControls')
 if(!x.off&&n<16)btn(a,'sign',()=>editor(firstOpen(x)),'gold')
 if(n){
  btn(a,calm.matches?'list':'watch',()=>{if(calm.matches)readOne(0);else if(showing<0)watch();else pausePlay()},'','watch')
  if(!x.quiet)btn(a,'rotate',()=>{freeze();yaw=round(yaw)+1;refresh()},'plain')
  let d=add(W,'details','','names');add(d,'summary',L('browse'))
  let links=group(d)
  x.marks.forEach((e,i)=>{
   let b=btn(links,'list',()=>readOne(i),'','name'+i)
   let twins=x.marks.filter(v=>v.name===e.name)
   b.textContent=twins.length===1?e.name:iso(e.name)+' · '+(twins.indexOf(e)+1)+' · '+iso(label(e))
   b.dir='auto'
  })
  hint(W,x.quiet?'tapName':'turn')
 }
 if(!x.off&&n<16)hint(W,'space')
 if(auto&&new Set(x.marks.map(e=>e.slot)).size<n)hint(W,'moved')
 if(msg){
  let status=hint(W,msg)
  if(msg==='moved')status.textContent=L('moved')+' '+L('joined')
  status.setAttribute('role','status')
 }else if(!x.off&&n<16)hint(W,'pass')
 show('#tools');set('#privacy','');set('#send',L('send'));set('#film',L('film'))
 if(disclosed!==x.id){
  let privacy=hint(W,'privacy');privacy.classList.add('disclosure');W.prepend(privacy);disclosed=x.id
 }
 let bar=group(M)
 btn(bar,'join',()=>combine(x),'plain')
 if(!x.quiet&&!x.off&&n){
  let d=add(M,'details','','later');add(d,'summary',L('later'))
  btn(d,'take',()=>takeOff(x))
 }
 btn(bar,'more',()=>x.quiet?make(true,x):front(),'plain')
 resting()
 if(auto&&n&&!calm.matches&&!x.off)watch()
 else refresh()
}
function resting(){
 caption.replaceChildren()
 if(current.off){note(caption,L('for',{name:current.name}));hint(caption,'shelf');note(caption,current.story)}
 else if(current.story)note(caption,current.story)
 else if(!current.marks.length&&!current.quiet)hint(caption,'empty')
}
function watch(){
 clock=0;playing=true;showing=0;lastPlayed=-1;focusIndex=-1
 set('#watch',L('pause'));refresh()
}
function pausePlay(){
 playing=!playing;set('#watch',L(playing?'pause':'resume'));refresh()
}
function freeze(){
 if(showing<0)return
 showing=-1;playing=false;focusIndex=-1;resting()
 set('#watch',L('watch'));refresh()
}
const byline=e=>L('yours',{name:iso(e.name)}),label=e=>e.kind===1?e.text:L('kind'+e.kind)
function updateCaption(i){
 if(focusIndex===i)return
 focusIndex=i;caption.replaceChildren()
 if(i<0)return resting()
 let e=current.marks[i]
 btn(caption,'list',()=>readOne(i),'plain','readingNow').textContent=byline(e)
 note(caption,label(e))
}
let readingIndex=-1,readerReturn
function readOne(i){
 if(job||away||mode!=='book'||!current.marks[i])return
 if(playing)pausePlay()
 if(!dialog.open)readerReturn=document.activeElement
 let e=current.marks[i];readingIndex=i
 if(showing<0)yaw=floor(place(current.marks)[i]/4)
 set('#by',byline(e));set('#what',e.kind===3&&!current.quiet?L('potato'):label(e))
 let a=$('#large');a.setAttribute('aria-label',label(e))
 frame(a.getContext('2d'),360,360,()=>{
  paper(0,0,360,360,current.quiet);g.globalCompositeOperation='multiply';g.drawImage(tile(e),0,0)
 })
 for(let k of ['prev','next','close'])set('#'+k,L(k))
 $('#prev').disabled=!i;$('#next').disabled=i===current.marks.length-1
 if(!dialog.open)dialog.showModal()
 $('#by').focus({preventScroll:true});dialog.scrollTop=0;refresh()
}
G.fit(dialog)
if(window.ResizeObserver)new ResizeObserver(()=>{
 if(dialog.open)dialog.dispatchEvent(new Event('focusin'))
}).observe(dialog)
dialog.onclose=()=>{
 if(mode!=='book'||dialog.open)return
 let target=readerReturn?.isConnected&&readerReturn!==document.body?readerReturn:$('#watch')
 target?.focus({preventScroll:true})
}
$('#prev').onclick=()=>readOne(readingIndex-1)
$('#next').onclick=()=>readOne(readingIndex+1)
$('#close').onclick=()=>dialog.close()
function combine(x){
 base('joining',x,L('join'));hint(W,'how')
 let f=add(W,'form'),input=field(f,'paste','paste')
 input.type='url';input.dir='ltr';input.autocapitalize='off';input.spellcheck=false
 f.noValidate=true
 let r=group(f)
 btn(r,'back',()=>book(x),'plain');submit(r,'merge','merge')
 f.onsubmit=e=>{
  e.preventDefault()
  try{
   let y=readOther(input.value),z=union(x,y)
   let slots=place(z.marks),positions=new Map(z.marks.map((e,i)=>[e.id,slots[i]]))
   let moved=[x,y].some(v=>place(v.marks).some((k,i)=>positions.get(v.marks[i].id)!==k))
   saveBook(z,encode(x)===encode(z)?'same':moved?'moved':'joined')
  }catch(e){err(['other','conflict','overflow'].includes(e)?e:'bad',input)}
 }
 refresh()
}
function takeOff(x){
 base('off',x,L('take'));hint(W,'offTip')
 let r=group(W)
 btn(r,'back',()=>book(x),'plain')
 btn(r,'doOff',()=>{
  if(calm.matches)return saveBook({...x,off:true})
  opening=true;clock=0;W.replaceChildren();C.setAttribute('aria-label',L('tapSaw'));hint(caption,'tapSaw')
  noise('saw');refresh()
 },'gold')
 refresh()
}
$('#send').onclick=()=>{
 if(job||away||mode!=='book')return
 clearShare();G.send(url(current),{info:I,box:B})
}
const messages=new Map(['show','copyIt','instruction','copied'].map(k=>dict.get(k)))
new MutationObserver(()=>{
 if(!lang)return
 for(let e of [I,...I.querySelectorAll('button')])for(let node of e.childNodes)
  if(node.nodeType===3&&messages.has(node.data))node.data=messages.get(node.data)
 if(!B.hidden)B.setAttribute('aria-label',L('manual'))
}).observe(I,{subtree:true,childList:true})
function editor(slot){
 let x=current
 base('edit',x,L('patch'))
 let d=draft={slot,color:0,lines:[],kind:0,text:'',name:''}
 let palette=group(W,'swatches');palette.setAttribute('role','group');palette.setAttribute('aria-label',L('mark'))
 const penKey=i=>x.quiet&&i===5?'graphite':'c'+i
 for(let i=0;i<6;i++){
  let b=btn(palette,penKey(i),()=>{d.color=i;change()},'','pen'+i)
  b.textContent='';add(b,'i');b.style.setProperty('--pen',colors[i])
  b.setAttribute('aria-label',L(penKey(i)));b.title=L(penKey(i))
 }
 add(W,'p','','color').className='fine'
 let r=group(W,'brush')
 for(let [j,k] of ['ink','type',x.quiet?'kind2':'stamp'].entries())btn(r,k,()=>{
  d.kind=j===2?d.stamp??2:j
  change();if(j===1)$('#text').focus()
 },'pick',j===2?'stamp':k)
 hint(W,'point').id='point'
 let u=group(W,'corrections')
 btn(u,'undo',()=>{d.lines.pop();change()},'plain')
 btn(u,'clear',()=>{d.lines=[];change()},'plain')
 let stamps=group(W,'stamps')
 for(let i=2;!x.quiet&&i<5;i++)btn(stamps,'kind'+i,()=>{
  d.stamp=d.kind=i;wet=1;noise('stamp');if(!x.quiet&&d.slot%4===3&&!calm.matches)twitch=1;change()
 },'pick')
 let f=add(W,'form'),text=field(f,'typed','text'),name=field(f,'from','from')
 for(let e of [text,name]){
  e.addEventListener('input',ev=>{if(!ev.isComposing)update()})
  e.oncompositionend=update;monitor(e)
 }
 function update(){
  d.name=cleanInput(name);d.text=cleanInput(text)
  if(d.kind===1){noise('pen');if(!x.quiet&&d.slot%4===3&&!calm.matches)twitch=1}
  refresh()
 }
 let a=group(f)
 let mini=add(a,'canvas','','map');mini.width=490;mini.height=190;mini.setAttribute('aria-hidden','true')
 let other=btn(a,'spot',()=>{
  let s=d.slot,used=place(x.marks)
  do{s=(s+1)%16}while(used.includes(s))
  d.slot=s;refresh()
 },'plain')
 other.hidden=x.marks.length===15
 let actions=group(f)
 btn(actions,'back',()=>book(x,'',false,floor(d.slot/4)),'plain')
 submit(actions,'commit','commit')
 hint(M,'myInk')
 let detail=add(f,'p','','finePrint');detail.className='fine'
 detail.setAttribute('role','status');f.insertBefore(detail,actions)
 function change(){
  set('#error','');set('#color',L(penKey(d.color)))
  for(let [j,g] of [[d.color,palette],[min(d.kind,2),r],[d.kind-2,stamps]])
   Array.from(g.children).forEach((e,i)=>e.setAttribute('aria-pressed',String(i===j)))
  show('#stamps',!x.quiet&&d.kind>=2);show('#point',!d.kind);show('#corrections',!d.kind)
  text.parentNode.hidden=d.kind!==1
  $('#clear').disabled=$('#undo').disabled=!d.lines.length
  document.body.classList.toggle('draw',!d.kind)
  refresh()
 }
 d.change=change
 f.onsubmit=e=>{
  e.preventDefault();if(job||away||drag||d!==draft)return
  update()
  if(danger(d.name,d.kind===1?d.text:''))return help()
  if(!d.kind&&!d.lines.length)return err('needInk')
  if(d.kind===1&&(!good(d.text,24)||!d.text||text.value.length>2048))return err('needType',text)
  if(!good(d.name,12)||!d.name||name.value.length>2048)return err('needFrom',name)
  if(size(d.name)>32)return err('bytes',name)
  if(d.kind===1&&size(d.text)>min(96,105-size(d.name)))return err('bytes',text)
  let mark={...previewMark(),...fresh(x)}
  if(!mark.kind)mark.lines=mark.lines.map(({pen,pts})=>({pen,pts}))
  let next={...x,marks:[...x.marks,mark]}
  saveBook(decode(encode(next)),'signed',floor(d.slot/4))
 }
 change()
}
function previewMark(){
 let {slot,color,lines,name,text,kind}=draft
 if(!good(name,12)||size(name)>32)name=''
 if(!good(text,24))text=''
 return {slot,color,kind,name,text,lines:fitInk(lines,105-size(name))}
}
function zoom(){
 let d=draft,e=previewMark(),pic=signTile(e,1,wet)
 let changed=!d.kind&&(e.lines!==d.lines||d.lines.some(b=>b.thinned))
 let msg=changed?L('simplified'):''
 if($('#finePrint').textContent!==msg)set('#finePrint',msg)
 let alt=d.kind===1?e.text||L('kind1'):d.kind||e.lines.length?label(e):L('mine')
 if(C.getAttribute('aria-label')!==alt)C.setAttribute('aria-label',alt)
 frame(C.getContext('2d'),1000,840,()=>{
  paper(0,0,1000,840,current.quiet)
  let z=calm.matches?0:sin(twitch*T)*twitch*8
  at(0,z)
  if(!current.quiet){
   R(grad(0,0,0,840,'#9f826a59','#fff6d844','#ffffff33','#9699ae29','#60465b63'),0,-10,1000,860)
   if(d.slot%4===3){
    O('#896762',1037,422,114,403,0,milk,19)
    toes(965,410,twitch*.3)
   }
  }
  if(!e.kind)outline(135,49,730,583)
  at();g.globalCompositeOperation='multiply'
  for(let j=0;j<72;j++){
   let y=round(zoomY(j*5)*1.2)/1.2,h=round(zoomY((j+1)*5)*1.2)/1.2-y
   g.drawImage(pic,0,j*5,360,5,100,y,800,h)
  }
  up()
  stroke('#4739544f',3,174,665,833,665)
  up()
 })
 let a=$('#map')
 frame(a.getContext('2d'),490,190,()=>{
  R('#fff6df',0,0,490,190)
  let c=surface(current,current.marks.length,0,d.slot)
  if(current.quiet){at(162,18,.115);g.drawImage(c,0,0);up()}
  else{at(40,96,.49);shell(current,c,floor(d.slot/4),calm.matches?0:.2*twitch);up()}
  let left=current.quiet?162+41.4*(d.slot%4):21+87*(d.slot%4)
  let y=current.quiet?18+41.4*floor(d.slot/4):44
  let w=current.quiet?41:84
  R(null,left,y,w,current.quiet?41:105,9,colors[d.color],5)
  g.globalCompositeOperation='multiply';g.drawImage(pic,left,y,w,current.quiet?41:105)
 })
 pic.width=1
}
const zoomY=y=>current.quiet?20+y*800/360:420+400*sin((y/180-1)*PI/4)/sin(PI/4)
function local(e){
 let r=C.getBoundingClientRect()
 return [(e.clientX-r.left)*1000/r.width,(e.clientY-r.top)*840/r.height]
}
function dot(e,start=false){
 let [x,y]=local(e)
 let a=((x-100)*.45-24)/312
 let v=current.quiet?(y-20)*360/800:180+720/PI*Math.asin(max(-1,min(1,(y-420)*sin(PI/4)/400)))
 let b=(v-20)/251
 if(drag.outside)return true
 if(a<-.04||a>1.04||b<-.04||b>1.04){
  if(start)return false
  drag.outside=true;set('#error',L('edge'))
 }
 a=round(127*K(a));b=round(127*K(b))
 let pts=drag.line.pts
 if(pts.length&&equal(pts[pts.length-1],[a,b]))return true
 if(pts.length>=660){
  drag.line.thinned=true
  drag.line.pts=pts=pts.filter((_,i)=>!(i%2))
 }
 pts.push([a,b]);wet=1
 if(!current.quiet&&draft.slot%4===3&&a>76&&!calm.matches&&!twitch)twitch=1
 noise('pen');return true
}
function hit(x,y){
 if(current.quiet){
  let col=floor((x-168)/166.5),r=floor((y-63)/175)
  return col<0||col>3||r<0||r>3?-1:4*r+col
 }
 let u=current.off?(x-337)/.515:x-146,v=current.off?(y-342)/.515:y-575+.058*u
 let h=v/(132+39*u/710)
 if(abs(h)>1.04)return -1
 let theta=Math.asin(K((h+1)/2)*2-1),col=floor((u+44*cos(theta))/177.5)
 return col<0||col>3?-1:wrap(round(yaw+theta*2/PI),4)*4+col
}
const broad=e=>e.pointerType==='touch'&&min(e.width,e.height)>52
function endContact(){
 let d=drag;drag=null
 if(d)try{C.releasePointerCapture(d.id)}catch{}
 return d
}
function interrupt(){
 let d=endContact()
 if(d?.line&&draft){wet=twitch=0;set('#error',L('interrupted'))}
 if(d&&!away)refresh()
}
C.onpointerdown=e=>{
 if(job||away||drag||!e.isPrimary||e.button||!(mode==='book'||mode==='edit'&&!draft.kind))return
 if(broad(e))return set('#error',L('finger'))
 if(draft&&draft.lines.length>=12)return err('limit')
 try{C.setPointerCapture(e.pointerId)}catch{return set('#error',L('finger'))}
 if(mode==='book'&&playing)pausePlay()
 drag={id:e.pointerId,start:local(e),yaw,moved:false}
 if(draft){
  set('#error','')
  drag.line={pen:draft.color,pts:[]}
  if(!dot(e,true)){endContact();return}
  draft.lines.push(drag.line);draft.change()
 }
}
C.onpointermove=e=>{
 if(e.pointerId!==drag?.id)return
 if(broad(e))return interrupt()
 if(draft){
  for(let sample of e.getCoalescedEvents?.()||[])dot(sample)
  dot(e);if(!raf)raf=requestAnimationFrame(refresh);return
 }
 let [x,y]=local(e),dx=x-drag.start[0],dy=y-drag.start[1]
 if(!drag.moved){
  if(Math.hypot(dx,dy)*C.clientWidth/1000<8)return
  drag.moved=true;freeze()
 }
 if(!current.quiet)yaw=drag.yaw-dy/228
 if(!raf)raf=requestAnimationFrame(refresh)
}
function release(e){
 if(e.pointerId!==drag?.id)return
 if(e.type!=='pointerup'||broad(e))return interrupt()
 if(draft)dot(e)
 let d=endContact()
 if(!draft&&!d.moved){
  let k=hit(...d.start),j=place(current.marks).indexOf(k)
  if(j>=0)return readOne(j)
  if(k>=0&&!current.off)return editor(k)
 }
 refresh()
}
C.onpointerup=C.onpointercancel=C.onlostpointercapture=release
addEventListener('blur',interrupt)
addEventListener('orientationchange',interrupt)
function refresh(){tick(true)}
function tick(force=false){
 stop();if(away||job)return
 let t=now(),dt=force?0:min(.25,t-last)
 last=t
 let animate=false,x=current
 if(mode==='edit'){
  wet=calm.matches?0:max(0,wet-dt*1.4);twitch=calm.matches?0:max(0,twitch-dt*1.85)
  zoom();animate=wet>0||twitch>0
 }else if(mode!=='help'){
  let v={yaw,off:x.off?5:-1}
  if(playing||opening)clock+=dt
  if(opening){
   if(clock>4.31)return saveBook({...x,off:true},'',yaw)
   v.off=clock;animate=true
  }else if(showing>=0){
   v=reel(x,clock);yaw=v.yaw
   if(x.off)v.off=5
   updateCaption(v.active)
   if(v.active!==lastPlayed&&v.active>=0){
    noise(x.marks[v.active].kind<2?'pen':'stamp')
    lastPlayed=v.active
   }
   if(clock>=v.end){showing=-1;playing=false;resting();set('#watch',L('watch'))}
   animate=playing
  }
  if(calm.matches){v.tw=0;v.t=0}
  frame(C.getContext('2d'),1000,840,()=>scene(x,v))
 }
 if(animate)raf=requestAnimationFrame(()=>tick())
}
async function fixedWebm(x,sound,signal,progress){
 let bytes=(...a)=>Uint8Array.of(...a),str=s=>new TextEncoder().encode(s)
 function uint(n,w=1){
  while(n>=256**w)w++
  return Uint8Array.from({length:w},(_,i)=>Math.floor(n/256**(w-i-1))%256)
 }
 function tag(n,...data){
  let b=new Blob(data.map(q=>typeof q==='number'?uint(q):typeof q==='string'?str(q):q))
  return new Blob([uint(n),uint(b.size+0x10000000,4),b])
 }
 function real(n){let v=new DataView(new ArrayBuffer(8));v.setFloat64(0,n);return v.buffer}
 let v={codec:'vp8',width:864,height:1080,framerate:30,bitrate:4200000},
 a={codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:96000}
 if(!(await VideoEncoder.isConfigSupported(v)).supported||!(await AudioEncoder.isConfigSupported(a)).supported)throw 0
 let canvas=el('canvas'),frames=[],err,video,audio,head,first,count=0
 canvas.width=v.width;canvas.height=v.height
 let g=canvas.getContext('2d',{alpha:false})
 function check(){if(err||signal.aborted)throw 0}
 function encoder(C,config,i){
  let q=new C({error:e=>err=e,output:(chunk,m)=>{
   if(i===2){first??=chunk.timestamp;head??=m?.decoderConfig?.description}
   else count++
   let t=round((chunk.timestamp-(i===2?first:0))/1000)
   if(t>=seconds*1000)return
   let data=new Uint8Array(chunk.byteLength);chunk.copyTo(data)
   frames.push([t,tag(0xa3,bytes(128+i,t>>8,t,chunk.type==='key'?128:0),data)])
  }})
  q.configure(config);return q
 }
 try{
  check()
  audio=encoder(AudioEncoder,a,2);video=encoder(VideoEncoder,v,1)
  let pcm=sound.getChannelData(0)
  for(let j=0;j<pcm.length;j+=960){
   let q=new AudioData({timestamp:round(j*1e6/48000),format:'f32',numberOfFrames:960,numberOfChannels:1,sampleRate:48000,data:pcm.subarray(j,j+960)})
   try{audio.encode(q)}finally{q.close()}
  }
  await audio.flush();check()
  for(let i=0;i<seconds*30;i++){
   let limit=now()+6
   while(video.encodeQueueSize>5){check();if(now()>limit)throw 0;await new Promise(r=>setTimeout(r,8))}
   if(i%5===0)await new Promise(r=>setTimeout(r,0))
   check();movie(g,i/30,x)
   let frame=new VideoFrame(canvas,{timestamp:round(i*1e6/30),duration:round((i+1)*1e6/30)-round(i*1e6/30)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(seconds*30))
  }
  await video.flush();check();if(count!==seconds*30||first===undefined)throw 0
  let ebml=tag(0x1a45dfa3,tag(0x4286,1),tag(0x42f7,1),tag(0x42f2,4),tag(0x42f3,8),tag(0x4282,'webm'),tag(0x4287,4),tag(0x4285,2))
  let info=tag(0x1549a966,tag(0x2ad7b1,1000000),tag(0x4489,real(seconds*1000)),tag(0x4d80,'pointcast'),tag(0x5741,'pointcast'))
  let picture=tag(0xae,tag(0xd7,1),tag(0x73c5,1),tag(0x83,1),tag(0x86,'V_VP8'),tag(0x23e383,33333333),tag(0xe0,tag(0xb0,v.width),tag(0xba,v.height)))
  head??=bytes(...str('OpusHead'),1,1,56,1,128,187,0,0,0,0,0)
  let view=ArrayBuffer.isView(head)?new DataView(head.buffer,head.byteOffset,head.byteLength):new DataView(head)
 let delay=round(view.getUint16(10,true)*1e9/48000)
  let track=tag(0xae,tag(0xd7,2),tag(0x73c5,2),tag(0x83,2),tag(0x86,'A_OPUS'),tag(0x63a2,head),tag(0x56aa,delay),tag(0x56bb,80000000),tag(0xe1,tag(0xb5,real(48000)),tag(0x9f,1)))
  let cluster=tag(0x1f43b675,tag(0xe7,0),...frames.sort((p,q)=>p[0]-q[0]).map(p=>p[1]))
  progress(1)
  return new Blob([ebml,tag(0x18538067,info,tag(0x1654ae6b,picture,track),cluster)],{type:'video/webm'})
 }finally{
  for(let q of [audio,video])if(q&&q.state!=='closed')q.close()
  canvas.width=canvas.height=0
 }
}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(file!==f)return
 let b=el('a');b.href=URL.createObjectURL(f);b.download=f.name
 document.body.append(b);b.click();b.remove()
 setTimeout(()=>URL.revokeObjectURL(b.href),60000)
 I.textContent=L('nothing')
}
const fonts=Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).catch(()=>{}),
 spec={width:864,height:1080,fps:30,bitrate:4200000}
let plan
setTimeout(()=>{if(plan===undefined)plan=null},5500)
import('/weightless/movie.js').then(async lib=>{
 let result=await lib.canFilm({...spec,sound:{sampleRate:48000,numberOfChannels:1}})
 plan=result.ok?{lib,how:result.how}:null
}).catch(()=>{plan=null})
// A recorder with its own audio clock for browsers without an AAC encoder.
function live(x,a,b,mime,signal,progress){
 return new Promise((resolve,reject)=>{
  let v=el('canvas');v.width=spec.width;v.height=spec.height
  let g=v.getContext('2d',{alpha:false}),bus=a.createMediaStreamDestination(),s=a.createBufferSource()
  s.buffer=b;s.connect(bus);movie(g,0,x)
  let stream=v.captureStream(30),r,done=false,full=false,id,chunks=[]
  let timer=setTimeout(cancel,(seconds+8)*1000)
  function cancel(){finish(false)}
  function finish(ok){
   if(done)return
   done=true;clearTimeout(timer);cancelAnimationFrame(id);signal.removeEventListener('abort',cancel)
   try{if(r&&r.state!=='inactive')r.stop()}catch{}
   stream.getTracks().forEach(q=>q.stop());v.width=v.height=1
   if(ok&&chunks.length)resolve(new Blob(chunks,{type:(chunks[0].type||r.mimeType||mime).split(';')[0]}));else reject()
  }
  try{
   stream.addTrack(bus.stream.getAudioTracks()[0])
   signal.addEventListener('abort',cancel,{once:true})
   if(signal.aborted)return cancel()
   r=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:spec.bitrate})
   r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   r.onerror=cancel;r.onstop=()=>finish(full);r.start()
   let zero=a.currentTime+.08
   s.start(zero)
   function frame(){
    if(done)return
    try{
     if(a.state!=='running')return cancel()
     let t=max(0,a.currentTime-zero)
     if(t>=seconds){full=true;r.stop();return}
     movie(g,t,x);progress(t/seconds);id=requestAnimationFrame(frame)
    }catch{cancel()}
   }
   frame()
  }catch{cancel()}
 })
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||mode!=='book')return
 if(file)return share(file)
 let ready=prepared,x=current
 if(plan===undefined){I.textContent=L('loading');return}
 clearShare()
 let token=job=new AbortController(),signal=token.signal,rec,timeout,
  controls=[...document.querySelectorAll('input,button,textarea,select')].filter(b=>b!==F&&!b.disabled)
 function done(){
  if(job!==token)return
  clearTimeout(timeout);G.close(rec);job=null;controls.forEach(b=>b.disabled=false)
  F.textContent=L(file?'save':prepared?'tap':'film');refresh();if(on&&!away)listen()
 }
 signal.addEventListener('abort',done,{once:true})
 let previous=-1
 function progress(p){
  if(signal.aborted||p===previous)return
  previous=p
  clearTimeout(timeout)
  timeout=setTimeout(()=>{if(token===job){token.abort();I.textContent=L('fail')}},45000)
  F.textContent=L('cancelFilm',{n:round(K(p)*100)})
 }
 controls.forEach(b=>b.disabled=true);progress(0);stop();hush()
 try{
  let mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4'].find(s=>window.MediaRecorder?.isTypeSupported?.(s))
  if(mime)try{
   rec=new(window.AudioContext||window.webkitAudioContext)();token.waking=rec.resume().catch(()=>{})
  }catch{}
  let sound=ready?.sound,blob
  if(!sound){
   ;[sound]=await Promise.all([score(x),bounded(fonts),art(x)])
   if(signal.aborted)return
   if(plan&&plan.how!=='fast'){prepared={x,sound};return}
  }

  prepared=null
  if(signal.aborted)return
  token.pictures=images.map(a=>!!a.naturalWidth&&a.complete)
  if(plan)try{
   blob=(await plan.lib.film({...spec,seconds,sound,signal,onProgress:progress,draw:(g,t)=>movie(g,t,x)})).blob
  }catch{if(signal.aborted)return}
  if(!blob?.size&&window.VideoEncoder&&window.AudioEncoder)try{
   blob=await fixedWebm(x,sound,signal,progress)
  }catch{if(signal.aborted)return}
  if(!blob?.size&&rec&&mime){
   if(rec.state!=='running')await bounded(token.waking)
   if(signal.aborted)return
   if(rec.state==='running')blob=await live(x,rec,sound,mime,signal,progress)
  }
  if(!blob?.size)throw 0
  if(!signal.aborted)file=new File([blob],L(blob.type.startsWith('video/webm')?'webm':'mp4'),{type:blob.type})
 }catch{if(!signal.aborted)set('#status',L('fail'))}
 finally{done()}
}
function load(){
 here=location.href;editingCopy=false;job?.abort();lang=location.pathname.startsWith('/es/')?1:home
 if(location.hash||/\/you(?:\/index\.html|\/)?$/.test(location.pathname)){
  let x
  try{x=unpackLink(location.hash)}catch{
   base('help',{quiet:true,l:lang},L('neutral'),false)
   document.title=L('neutral')
   C.getContext('2d').clearRect(0,0,C.width,C.height)
   let p=add(W,'p',L('broken'));p.tabIndex=-1;p.focus()
   let f=add(W,'form'),a=field(f,'whole','whole')
   a.dir='ltr';a.autocapitalize='off';a.spellcheck=false
   submit(f,'recover','recover')
   f.onsubmit=e=>{
    e.preventDefault()
    let recovered
    try{recovered=readOther(a.value)}catch{return err('bad',a)}
    saveBook(recovered)
   }
   return
  }
  book(x,'',true)
 }else front(false)
}
function navigate(){if(location.href!==here)load()}
addEventListener('popstate',navigate);addEventListener('hashchange',navigate)
G.nap(()=>{
 away=true;stop();hush();job?.abort();interrupt()
},()=>{
 away=false;navigate();refresh()
 if(on&&!ac){on=false;retry=true;soundLabel()}
 if(dialog.open)dialog.dispatchEvent(new Event('focusin'))
})
function changeMotion(){
 if(calm.matches&&opening)return saveBook({...current,off:true})
 if(calm.matches&&showing>=0)freeze()
 if($('#watch'))set('#watch',L(calm.matches?'list':'watch'))
 refresh()
}
if(calm.addEventListener)calm.addEventListener('change',changeMotion)
else calm.addListener?.(changeMotion)
load()
fonts.then(()=>{tiles=new WeakMap();cache=null;refresh()})
window.SIGNHERE={seconds:16,ready:Promise.all([ready,bounded(fonts)]),draw:(ctx,t)=>movie(ctx,K((+t||0)/seconds)*seconds,example)}
})()
