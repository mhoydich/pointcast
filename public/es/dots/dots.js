/* A very slow garden. Dots and boxes, with hedges: one side each time somebody’s got a minute, back and forth in a chat for as long as it takes, and whoever closes a bed plants it. It never says who’s ahead or whose turn it’s been since Tuesday, and at the end nobody’s won anything, there’s a garden: pointcast.xyz/dots/
 * By Astra (GPT-6.3), December 27, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#plot'),W=$('#work'),M=$('#extras'),I=$('#status'),B=$('#link'),F=$('#film'),S=$('#sound'),
 home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),seconds=16,
 {min,max,round,floor,sin,cos,abs,PI,sqrt}=Math,T=PI*2,K=t=>max(0,min(1,t)),E=t=>K(t)**2*(3-2*K(t)),
 step=(a,b,v)=>E((v-a)/(b-a)),now=()=>performance.now()/1000,iso=s=>'\u2068'+s+'\u2069'
let lang=home
const table=`
home pointcast|pointcast
sol Sol|Sol
kit Kit|Kit
amp &|&
title a very slow garden.|un jardín sin prisa.
intro a game for two. a hedge at a time, whenever you like.|un juego para dos. un seto hoy, otro cuando quieras.
start start a garden|a sembrar
tour watch it grow|verlo crecer
stop stop here|parar
rules how to play|cómo jugar
rule1 join neighbors across or down. send the new link, pass the phone or play both sides.|une dos puntos vecinos en horizontal o en vertical. manda el nuevo enlace, pasa el teléfono o juega por los dos.
rule2 close a bed and your seeds come up. plant one more hedge, even if two beds close at once.|si cierras un cuadro, brota lo que sembraste. pon un seto más, aunque cierres dos cuadros a la vez.
rule3 when the gate opens, you can print the garden.|cuando se abra la reja, puedes imprimir el jardín.
privacy anyone with the link can read the names and labels and play either side.|quien tenga el enlace puede leer los nombres y las etiquetas y jugar por cualquiera de los dos.
choose what will you grow?|¿qué vas a sembrar?
name your name or nickname · up to 14 letters|nombre o apodo · hasta 14 letras
seed pick a seed|elige una semilla
p0 poppies|amapolas
p1 beans|frijoles
p2 sunflowers|girasoles
p3 roses|rosas
p4 chiles|chiles
p5 marigolds|cempasúchil
p6 prickly pear|nopal
p7 aloe|sábila
p8 lavender|lavanda
join meet the dots|al jardín
change change seeds|cambiar
first plant a hedge|pon un seto
again another hedge|otro seto
here {name} · {plant}|{name} · {plant}
newbed something just came up. plant another hedge.|ya asomó un brote. pon otro seto.
double both beds at once. another hedge!|¡dos de golpe! va otro seto.
touch tap a gap or drag from a dot. tap another gap to change it.|toca un espacio o arrastra desde un punto. para cambiar, toca otro espacio.
byname choose a hedge by name|elegir por nombre
rowName starting row|fila de inicio
rowAt row {n}|fila {n}
clearPick clear choice|quitar
chooseLine choose a gap|elige un espacio
edges side by side|en horizontal
upright one above the other|en vertical
path {a} to {b}|de {a} a {b}
preview here · {edge}|aquí · {edge}
closes this will close a bed.|aquí brotará algo.
twice this will close both beds.|aquí se cierran los dos.
plant plant it|plantar
label a label if you like · up to 40 letters|una etiqueta si quieres · hasta 40 letras
undo take it back|deshacer
next keep playing here|seguir aquí
other the garden so far.|así va el jardín.
sent send this link with the new hedge, or keep playing here.|manda este enlace con el nuevo seto o sigue aquí.
wait send this link to someone who’d like a little dirt under their nails.|pásale el enlace a alguien con ganas de meter las manos en la tierra.
more a new garden|otro jardín
back go back|volver
look look around|un paseo
planted hedges in place|setos plantados
notes plant labels|etiquetas
empty blank paper, blue squares and six rows of ink dots.|papel cuadriculado en azul y seis filas de puntos a tinta.
scene hedges on squared paper. choose by name or look around below.|setos en papel cuadriculado. abajo puedes elegir por nombre o dar una vuelta.
evening evening in the garden. the gate is open for {a} and {b}.|cae la tarde. la reja está abierta para {a} y {b}.
sample a bee above poppies and sunflowers. half the garden is still squared paper.|una abeja entre amapolas y girasoles. medio jardín sigue siendo de papel.
pair {a} and {b}|{a} y {b}
gate the gate is open.|ya se abrió la reja.
share print the garden|imprimir
bed just below and right of {at} · {plant}|abajo y a la derecha de {at} · {plant}
leaf0 a poppy has unfolded its paper skirt.|una amapola estrena falda de papel.
leaf1 the beans have found the top of the cane. now what?|los frijoles ya llegaron a la punta de la vara. ¿y ahora?
leaf2 a sunflower full of little suns.|un girasol lleno de solecitos.
leaf3 a rose with another rose tucked inside.|una rosa con otra rosa escondida dentro.
leaf4 one chile is still deciding whether to turn red.|un chile todavía no sabe si ponerse rojo.
leaf5 marigolds. the smell stays on your hands.|cempasúchil. se te queda el olor en las manos.
leaf6 a prickly pear with a view over the rooftops.|un nopal con vista a las azoteas.
leaf7 the aloe keeps a little rain in each leaf.|la sábila guarda un poco de lluvia en cada hoja.
leaf8 lavender against a white wall. even the shade smells good.|lavanda junto a la pared blanca. hasta la sombra huele bien.
age0 a new shoot|un brote
age1 unfurling|se abren las hojas
age2 all grown|ya creció
bee a bee has found the neighbors.|una abeja va de visita.
bench a bench in the shade.|una banca a la sombra.
wash somebody’s put the wash out.|ya tendieron la ropa.
scare the scarecrow has a soft spot for birds.|al espantapájaros le encantan los pájaros.
frog a frog. nobody planted a frog.|una rana. ¿quién sembró una rana?
seen {where} · {what}|{where} · {what}
signed {name} · {edge}|{name} · {edge}
saved open a saved garden|abrir un jardín
savedLink paste the garden link|pega el enlace del jardín
open open it|abrir
sentCopy shared links keep their hedges.|los enlaces que ya mandaste conservan sus setos.
branch try another way|otro camino
find compare two links|ver dos enlaces
paste the other garden link|el otro enlace
compare compare|comparar
view show this link|ver enlace
fuller another link continues from here.|hay otro enlace que sigue desde aquí.
same the same garden, down to the last leaf.|es el mismo jardín, hoja por hoja.
equal the garden took a different path here. keep both links.|aquí el jardín tomó otro rumbo. guarda los dos enlaces.
switch open this path|ver este camino
earlier an earlier copy of this path.|una copia anterior de este camino.
otherNote different labels on {edge}|etiquetas distintas en {edge}
pathName path {letter}|camino {letter}
otherSeed different planting · {seed}|otra siembra · {seed}
forkAt here, {a}. there, {b}.|aquí, {a}. allá, {b}.
different these are separate gardens. each has its own link.|son jardines distintos. cada uno tiene su enlace.
broken part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un jardín de muestra.
bad paste the whole garden link.|pega el enlace completo.
long a chat may cut this link short. send the text file. on the first page, choose “open a saved garden”.|el chat podría cortar el enlace. manda el archivo de texto. para abrirlo, elige «abrir un jardín» en la primera página.
saveLink save link as text|guardar enlace
shareLink send text file|enviar archivo
readFile open a garden file|abrir archivo
notSaved the address didn’t change. keep a copy of this link.|la dirección no cambió. guarda una copia del enlace.
file garden.txt|jardin.txt
badName a name of up to 14 letters, please.|un nombre de hasta 14 letras, por favor.
badLabel up to 40 letters on a label, please.|hasta 40 letras por etiqueta, por favor.
short that takes too much room in the link. try a shorter line.|no cabe en el enlace. prueba con algo más corto.
need pick a space between two dots first.|elige primero dónde irá el seto.
help if you’re not safe, help is here.|si corres peligro, aquí hay ayuda.
large in large letters|en letra grande
close close|salir
on sound on|sonido
off sound off|sin audio
retry retry sound|reintentar
spanish español|español
english English|English
send send it|enviar
film as a video|en video
save send or save|compartir
tap tap to record|grabar
cancel cancel · {n}%|parar · {n}%
fail no video this time. try the link.|no salió el video. prueba con el enlace.
loading the film is getting ready. tap again in a moment.|se prepara el video. toca otra vez en un momento.
nothing nothing saved? open this page in your browser.|¿no se guardó? abre esta página en tu navegador.
mp4 garden.mp4|jardin.mp4
webm garden.webm|jardin.webm
show show the link|ver enlace
copyIt copy the link|copiar enlace
instruction use copy or press and hold|toca copiar o mantén presionado
copied link copied |enlace copiado 
copy copy link|copiar
manual the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
`.slice(1,-1).split('\n').map(r=>{let i=r.indexOf(' ');return [r.slice(0,i),r.slice(i+1).split('|')]}),
 dict=new Map(table),tr=(l,k,v={})=>dict.get(k)[l].replace(/\{(\w+)\}/g,(_,p)=>v[p]),L=(k,v)=>tr(lang,k,v)

const clean=s=>s.normalize().trim().replace(/\s+/gu,' '),
 bytes=s=>new TextEncoder().encode(s),
 good=(s,n)=>typeof s==='string'&&s.length<=1536&&s===clean(s)&&G.letters(s).length<=n&&
 (!s||/[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s))&&
 !/[\p{Cc}\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff\ud800-\udfff]/u.test(s),
 valid=(s,n)=>good(s,n)&&bytes(s).length<=1536,
 check=v=>{if(!v)throw Error('garden')},
 rand=k=>()=>((k=Math.imul(1664525,k)+1013904223>>>0)/4294967296)
function unsafe(s){
 let a=s.toLowerCase().normalize('NFKD').replace(/[\p{M}\p{Cf}'’]/gu,'').replace(/[^a-z]+/g,' ')
 return /\b(?:unsafe|not safe|danger|(?:do not|dont) feel safe|(?:cant|cannot|can not) (?:do this any ?more|take (?:it|this) any ?more|keep doing this|go home|go on|stay safe)|(?:im|i am) (?:afraid|scared)|(?:afraid|scared) (?:of (?:him|her|them)|to go home)|help me(?! (?:choose|pick|plant|water|grow)\b)|need help|hurting me|hits? me|beat(?:s|ing)? me|wont let me leave|threaten\w* me|kill me|suicid\w*|hurt myself|kill myself|self harm|want to die|wanna die|(?:do not|dont) want to (?:be here|live|wake up|exist)|wish i (?:were|was) dead|end my life|better off without me|im being abused|nobody would (?:even )?notice|no (?:estoy|me siento) (?:a salvo|segur[oa](?! (?:de|si|que)\b))|no puedo (?:con esto|hacer esto mas)|estoy en peligro|corro peligro|me (?:pega\w*|pego|golpe\w*|amenaza\w*|hace dano|lastima\w*|volvio a pegar)|no me deja salir|tengo miedo|ayudame|socorro|no puedo (?:volver|mas|seguir)|no quiero (?:vivir|estar aqui|seguir)|(?:quiero )?(?:morirme|matarme|hacerme dano)|quiero morir|nadie (?:lo )?notaria|nadie se daria cuenta|me maltrata|no estoy bien|me estan (?:pegando|golpeando)|no aguanto mas|prefiero morir|quitarme la vida)\b/.test(a)||/🆘|لست بأمان|في خطر|위험해|죽고 싶/u.test(s)
}
// Horizontals in reading order, then verticals. Only the record of planting travels.
const seq=n=>Array.from({length:n},(_,i)=>i),all=seq(60),sides=seq(25).map(i=>{
 let j=30+i+floor(i/5)
 return [i,i+5,j,j+1]
}),adj=all.map(e=>seq(25).filter(i=>sides[i].includes(e))),
 ends=e=>e<30?[e%5,floor(e/5),1,0]:[(e-30)%6,floor((e-30)/6),0,1],
 dot=(x,y)=>'ABCDEF'[x]+(y+1),
 coord=i=>dot(i%5,floor(i/5))
function edge(e){
 let [x,y,u,v]=ends(e)
 return L('path',{a:dot(x,y),b:dot(x+u,y+v)})
}
function replay(x,n=x.m.length){
 let used=Array(60).fill(-1),beds=Array(25).fill(null),play=0,turns=[],start=0
 for(let i=0;i<n;i++){
  let [e,s]=x.m[i]
  check(used[e]===-1)
  used[e]=i
  let closed=adj[e].filter(k=>sides[k].every(j=>used[j]>=0))
  for(let k of closed)beds[k]={p:play,born:i+1}
  turns.push({e,s,p:play,closed,start})
  if(!closed.length){play=1-play;start=i+1}
 }
 return {used,beds,play,turns,n}
}
function closure(r,e){return adj[e].filter(k=>sides[k].every(j=>j===e||r.used[j]>=0)).length}
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',
 pack=a=>{
  let s=''
  for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.slice(i,i+8192))
  return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')
 },
 sealGarden=a=>{
  let data=bytes(JSON.stringify(a))
  return data.length<24000?G.write(a):G.seal(pack(data))
 },
 unpack=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),
 fresh=()=>pack(crypto.getRandomValues(new Uint8Array(9))),
 textOf=b=>new TextDecoder('utf-8',{fatal:true}).decode(b)
// Literal runs of up to 128 bytes, or a bounded backward copy. No dictionary outside the link.
function zip(a){
 let out=[],l=[],seen=new Map()
 function flush(){if(l.length){out.push(l.length-1,...l);l=[]}}
 for(let i=0;i<a.length;){
  let key=a[i]*65536+a[i+1]*256+a[i+2],j=seen.get(key),n=0
  seen.set(key,i)
  if(j!==undefined)while(n<131&&i+n<a.length&&a[j+n]===a[i+n])n++
  if(n>=4){flush();out.push(128+n-4,(i-j)>>8,(i-j)&255);i+=n}
  else{l.push(a[i++]);if(l.length===128)flush()}
 }
 flush();return out.length>39000?'':pack(out)
}
function unzip(s){
 check(typeof s==='string'&&/^[\w-]{1,52000}$/.test(s))
 let a=unpack(s),b=[]
 check(pack(a)===s)
 for(let i=0;i<a.length;){
  let k=a[i++]
  if(k<128){check(i+k<a.length);for(let j=0;j<=k;j++)b.push(a[i++])}
  else{
   let d=a[i++]*256+a[i++];check(d>0&&d<=b.length)
   for(let j=0;j<k-124;j++)b.push(b[b.length-d])
  }
  check(b.length<=66000)
 }
 return JSON.parse(textOf(Uint8Array.from(b)))
}
function wire(x){
 let a=[1,x.l,x.id,x.p,x.m.map(([e])=>alphabet[e]).join(''),...x.m.map(m=>m[1])]
 while(a[a.length-1]==='')a.pop()
 let normal=sealGarden(a)
 if(normal.length<360||normal.length>86600)return normal
 let z=zip(bytes(JSON.stringify(a)))
 if(!z)return normal
 let small=sealGarden([2,z])
 return small.length<normal.length?small:normal
}
function decode(a){
 check(Array.isArray(a))
 if(a[0]===2){check(a.length===2);a=unzip(a[1])}
 check(Array.isArray(a)&&a.length>=5&&a.length<=65)
 let [v,l,id,p,path,...labels]=a
 check(v===1&&(l===0||l===1)&&typeof id==='string'&&/^[\w-]{12}$/.test(id))
 check(typeof path==='string'&&path.length>=1&&path.length<=60&&labels.length<=path.length)
 check(Array.isArray(p)&&p.length===(path.length===1?1:2))
 for(let pair of p)check(Array.isArray(pair)&&pair.length===2&&pair[0]&&valid(pair[0],14)&&Number.isInteger(pair[1])&&pair[1]>=0&&pair[1]<9)
 check(labels.every(s=>valid(s,40)))
 let m=Array.from(path,(c,i)=>[alphabet.indexOf(c),labels[i]||''])
 let x={id,l,p,m}
 replay(x)
 return x
}
// GIFT.read handles ordinary links. Its 4096-character ceiling is smaller than
// some complete multilingual gardens. Apply the same seal and byte checks there.
function openHash(raw){
 check(raw.length<=136000)
 let s=raw
 for(let i=0;i<2&&s.includes('%');i++)s=decodeURIComponent(s)
 s=s.replace(/[\s.,!?:;)\]}'"’”。，、…»›」』】）〉》،؛؟]+$/u,'')
 s=s.replace(/_end[?&](?:utm_\w+|fbclid|gclid|igsh|igshid|twclid)=[\w.%+&=-]*$/,'_end')
 check(/^v2_[\w-]+_end$/.test(s))
 let a=JSON.parse(textOf(unpack(s.slice(3,-4))))
 check(sealGarden(a)===s)
 return decode(a)
}
function read(){
 if(location.hash.length<=4097)return decode(G.read())
 return openHash(location.hash.slice(1))
}
const route=()=>location.origin+'/es/dots/you/#',url=x=>route()+wire(x)
function pasted(s){
 check(s.length<=137000)
 let u=new URL(s.trim())
 check(u.origin===location.origin&&/^\/(?:es\/)?dots\/you(?:\/index\.html|\/)?$/.test(u.pathname))
 return openHash(u.hash.slice(1))
}
function example(l,n){
 let path=demoPath.map((e,i)=>[e,''])
 return {id:'demogarden00',p:[['Sol',2],['Kit',0]],m:path.slice(0,n),l}
}

const demoPath=[59,12,28,44,21,11,0,49,5,22,37,50,20,25,55,26,45,54,10,6,57,17,32,23,27,16,36,38,15,1,51,43,31,42,24,56,30,18,2,48,52,7,47,9,35,13,46,53,29,41,58,4,8,40,19,34,14,33,39,3]
function visitors(x,b){
 let found=[],bees=[],fixtures=new Map()
 function place(k,i,offsets,dx,dy){
  if(!offsets.every(d=>b[i+d]))return
  let born=max(b[i].born,...offsets.map(d=>b[i+d].born))
  if(!fixtures.has(k)||fixtures.get(k).born>born)fixtures.set(k,{k,i,dx,dy,born})
 }
 function add(k,i,dx=0,dy=0){found.push({k,i,dx,dy})}
 for(let i=0;i<25;i++){
  if(!b[i])continue
  let a=i%5,h=a<4&&b[i+1]
  if(h||b[i+5])bees.push({k:'bee',i,dx:h?80:0,dy:h?0:72})
  if(a<4)place('bench',i,[1,5,6],80,72)
  if(a<2)place('wash',i,[1,2,3],240,-45)
  if(i<10)place('wash',i,[5,10,15],-45,216)
  if(i===12&&[-1,1,5,-5].every(d=>b[i+d]))add('scare',i)
 }
 found.push(...fixtures.values())
 if(b[16])add('frog',16,-41,32)
 for(let q of bees){
  let point=o=>[160*(o.i%5)+o.dx,144*floor(o.i/5)+o.dy]
  let [x,y]=point(q)
  if(found.filter(o=>o.k==='bee').length<5&&found.every(o=>{
   let [a,b]=point(o);return (x-a)**2+(y-b)**2>(o.k==='bee'?195:57)**2
  }))found.push(q)
 }
 if(bees.length&&!found.some(o=>o.k==='bee'))found.push(bees[0])
 return found
}
// The same cut paper, ink and brush strokes serve the phone, print and film.
const pine='#113f32',ink='#163d59',dark='#193525',cream='#fff4cf',gold='#ffbb32',clay='#a14325',snow='#fffce5'
let g
function use(c,fn){
 let before=g;g=c;g.save()
 try{g.lineCap=g.lineJoin='round';fn()}finally{g.restore();g=before}
}
function canvas(w,h,fn){
 let a=el('canvas');a.width=w;a.height=h;use(a.getContext('2d'),fn);return a
}
function frame(c,w,h,fn){
 use(c,()=>{
  let a=c.canvas.width,b=c.canvas.height,z=min(a/w,b/h)
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,a,b)
  g.translate((a-w*z)/2,(b-h*z)/2);g.scale(z,z);fn()
 })
}
function at(x=0,y=0,z=1,r=0,h=z){g.save();g.translate(x,y);g.rotate(r);g.scale(z,h)}
function up(){g.restore()}
function brush(c,b,w){
 if(c){g.fillStyle=c;g.fill()}
 if(b){g.strokeStyle=b;g.lineWidth=w;g.stroke()}
}
function R(c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
function O(c,x,y,a,b=a,r=0,d,w=1){g.beginPath();g.ellipse(x,y,a,b,r,0,T);brush(c,d,w)}
function line(c,w,...a){
 g.beginPath();g.moveTo(a[0],a[1])
 if(a.length===8)g.bezierCurveTo(...a.slice(2))
 else if(a.length===6)g.quadraticCurveTo(...a.slice(2))
 else g.lineTo(a[2],a[3])
 brush(null,c,w)
}
const paths=new Map()
function P(c,s,b,w=1){
 let p=paths.get(s)
 if(!p){p=new Path2D('M'+s);paths.set(s,p)}
 if(c){g.fillStyle=c;g.fill(p)}
 if(b){g.strokeStyle=b;g.lineWidth=w;g.stroke(p)}
}
function grad(x,y,u,v,...cs){
 let a=g.createLinearGradient(x,y,u,v)
 cs.forEach((c,i)=>a.addColorStop(i/(cs.length-1),c))
 return a
}
function words(s,x,y,n,w,c,serif=false){
 g.fillStyle=c;g.font=serif?'italic bold '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif'
 g.textAlign='center';g.textBaseline='middle';g.direction=G.way(s);g.fillText(s,x,y,w)
}
function grain(w,h,k,a){
 let r=rand(k),d=g.getImageData(0,0,w,h)
 for(let i=0;i<d.data.length;i+=4){
  let q=a*(r()+r()-1)
  for(let j=0;j<3;j++)d.data[i+j]+=q
 }
 g.putImageData(d,0,0)
}
function leaf(x,y,z,r,c='#42834e',lit='#b9d054',wide=1){
 at(x,y,z*wide,r,z)
 P(c,'0 0C-16 -7 -20 -23 -4 -39L1 -47C21 -26 16 -8 0 0')
 P('#122f3437','1 -2Q7 -21 1 -47Q26 -16 1 -2')
 P('#edffb137','-1 -5Q-17 -18 -2 -37Q-9 -23 -1 -5')
 line(lit,1.4,0,1,3,-17,1,-40)
 for(let i=0;i<3;i++){
  line(lit,.8,1,-8-i*7,-6,-13-i*7,-9+i,-19-i*7)
  line('#d9ef9994',.9,2,-10-i*7,9-i,-20-i*7)
 }
 up()
}
function bloom(k,x,y,z,r,v){
 at(x,y,z,r)
 O('#271f1940',4,6,32,30)
 if(k===0){
  for(let i=0;i<6;i++){
   at(0,0,i<3?1:.83,i*2.27)
   P(['#d32820','#f24520','#bf1b21','#ff4825','#f53023','#ff6341'][i],
    '0 5Q-25 -8 -22 -23Q-21 -32 -15 -30Q-10 -38 -2 -35Q7 -39 12 -34Q24 -35 21 -21Q20 -4 0 5')
   P('#8b132584','0 4Q-9 0 -11 -11L-3 -7L4 -16L6 -7L14 -10Q9 2 0 4')
   for(let j=-2;j<3;j++)line('#ffac644f',1.3,j*3,-8,j*8,-21,j*8,-32+abs(j)*3)
   up()
  }
  O('#321f30',0,0,10)
  for(let i=0;i<17;i++)O('#ffd873',11*cos(i*2.4),11*sin(i*2.4),1.22)
  O('#91a243',0,0,5);O('#e4ce74',-1,-2,2.5)
 }else if(k===2){
  for(let i=0;i<32;i++){
   at(0,0,i<16?1:.86,i*2.75+i*.019)
   P(i<16?'#ed8112':i%2?'#ffcf16':'#ffea49','0 -8Q-14 -23 1 -42Q13 -20 0 -8')
   line('#d354164d',1.3,0,-12,0,-29);up()
  }
  O('#99401b',0,0,21);O('#4f281b',0,0,17)
  for(let i=0;i<91;i++){
   let a=i*2.4,d=sqrt(i)*1.92
   O(i<28?'#966128':i<66?'#d78725':'#ffca26',cos(a)*d,sin(a)*d,1.19)
  }
 }else if(k===3){
  for(let i=0;i<16;i++){
   at(0,0,1-i*.052,i*2.4)
   P(i%2?(v?'#f8a793':'#e73967'):(v?'#e7645d':'#bf194b'),'0 3Q-38 -10 -21 -26Q7 -41 23 -19L12 6Z')
   P('#ffc6b1','-26 -19Q-15 -39 13 -27Q-14 -33 -26 -19');up()
  }
  O('#942339',0,0,4)
 }else{
  for(let i=0;i<66;i++){
   let d=sqrt(66-i)*3.45
   at(d*cos(i*2.4),d*sin(i*2.4),1,i*2.4+1.5)
   O(i%3?'#ed6810':'#fa9410',0,-2,6,9)
   P(i%2?'#ffce23':'#ffae11','-6 -6Q-8 -13 -1 -10Q6 -16 6 -6L0 -3Z')
   up()
  }
 }
 up()
}
function plant(k,v,seed,u){
 let r=rand(431+seed*341+k*713+v*673),z=.42+.58*u,h=step(.04,.98,u)
 at(0,19,1,(r()-.5)*.22)
 O('#2c201770',4,7,18+36*u,9+19*u)
 if(k===6){
  function pad(x,y,n,a,c){
   at(x,y,n,a);O('#114737',0,-20,17,27);O(c,-2,-22,16,26)
   line('#b8db77',1.8,-15,-16,-20,-38,-4,-45)
   for(let j=0;j<12;j++){
    let x=j%3*9-10,y=floor(j/3)*10-38
    O('#275433',x,y,1.8);line('#ffe197',1.2,x,y,x-2,y-2)
   }
   up()
  }
  pad(0,0,z*1.2,.06,'#83b753')
  if(u>.05){
   pad(-6,-30*z,h*1.13,-.83,'#56a362');pad(7,-26*z,h*1.05,.95,'#99c853')
   pad(1,-40*z,h,.23,'#4a9657')
   for(let [x,y] of [[-37,-59],[46,-54],[14,-82]]){
    O(v?'#f69724':'#cd3655',x*h,y*h,7*h,11*h,.3)
    O('#ffe9aa',x*h-2,y*h-5,2*h)
   }
  }
 }else if(k===7){
  for(let i=0;i<16;i++){
   at(0,-12*u,(.3+u*.7)*(1-i*.035),i*2.4,.23+u*(1-i*.04))
   P(i%2?'#297d70':'#499c78','0 5Q-24 -15 -5 -70Q-2 -44 9 -26Q14 -6 0 5',pine,1)
   P('#b3cd64','-2 1Q-13 -16 -5 -70Q-3 -18 4 -3')
   for(let j=0;j<6;j++)O(cream,-10+j,-15-j*6,1.25)
   up()
  }
 }else{
  let count=2+floor(14*u),fern=k===0||k===5||k===8
  for(let j=0;j<count;j++){
   let a=j*2.4+1.3,b=z*(1+r()*.6),x=sin(a)*25*u,y=cos(a)*22*u-13*u
   line('#7daa38',2.5,0,0,x,y)
   leaf(x,y,b,a,['#448a44','#669a39','#35754c','#83b542'][j%4],'#ccdc77',fern?.55:1.1)
  }
  if(k===1&&h>.06){
   for(let i=-1;i<=1;i++){
    let x=i*30,y=-93*h+13*abs(i)
    line('#ab7238',4,i*19,6,x,y)
    for(let j=0;j<5*h;j++){
     let dx=x*(.63+j*.07),dy=y*(.18+.15*j)
     line('#a5c849',2,dx,dy,dx+21,dy-7,dx-12,dy-13,dx,dy-19)
     leaf(dx,dy,.58*h,j%2?1.1:-1.1,j%2?'#88bf35':'#3b903f')
    }
    if(h>.45){
     line('#204728',10*h,x,y+13,x+22,y+44,x+10,y+56)
     line('#bce352',7*h,x,y+12,x+22,y+44,x+10,y+56)
     for(let j=0;j<3;j++)O(v?'#ffcbd4':'#ff624a',x+j*5,y+j*4,5,6,.7*j)
    }
   }
  }else if(k===1)return up()
  else if(k===8){
   for(let j=0;j<13;j++){
    let x=(j-6)*9*h,y=-(50+r()*38)*h
    line('#759449',2,0,0,x,y)
    for(let i=0;i<7;i++)O(['#693baa','#ac76f5','#dab6ff'][i%3],x*(1-i*.036)+(i%2?2:-2),y+i*4*h,4*h,6*h,i%2?.6:-.6)
   }
  }else if(k===4){
   for(let j=0;j<8;j++){
    let x=sin(4*j)*43*h,y=cos(j)*21*h-48*h
    line('#468039',3,0,0,x,y)
    leaf(x,y,h*.74,j%2?.81:-.83)
    at(x,y,h,sin(j*4)*.65)
    P(j%3===1?'#ff8523':'#f52e13','0 0C-17 13 -3 38 12 43C0 31 21 8 0 0','#9b280f',1.6)
    line('#ffc76b',2,-4,8,-6,17,-1,23)
    P('#adc833','-8 6L0 -5L10 6L2 4L-2 9L-5 3Z');up()
   }
  }else{
   for(let j=0;j<4;j++){
    let x=[-32,29,24,-12][j]+(r()-.5)*15,y=[-48,-60,-9,-17][j]+r()*11
    x=(x+(r()-.5)*10)*h;y=(y+(r()-.5)*15)*h
    line('#335c2b',3,0,0,x,y)
    if(h>.05)bloom(k,x,y,h*[.64,.83,.59,.99][j],r()*6,v)
   }
  }
 }
 up()
}

const X=i=>100+160*i,Y=i=>100+144*i,mid=i=>[X(i%5)+80,Y(floor(i/5))+72],
 center=e=>{let [x,y,u,v]=ends(e);return [X(x+.5*u),Y(y+.5*v)]}
let sheet,night,tiles=new Map()
let printing=false
function tile(id,w,h,fn){
 if(printing)id='print:'+id
 if(!tiles.has(id)){
  if(tiles.size>=76){let k=tiles.keys().next().value;tiles.get(k).width=1;tiles.delete(k)}
  let z=printing?2:1.5
 tiles.set(id,canvas(w*z,h*z,()=>{g.scale(z,z);g.translate(w/2,h/2);fn()}))
 }
 let a=tiles.get(id)
 tiles.delete(id);tiles.set(id,a)
 g.drawImage(a,-w/2,-h/2,w,h)
}
function paper(){
 return sheet??=canvas(1500,1440,()=>{
  g.scale(1.5,1.5)
  let r=rand(17)
  g.beginPath();g.moveTo(34,24)
  for(let i=0;i<118;i++)g.lineTo(34+i*8,25+r()*4)
  for(let i=0;i<114;i++)g.lineTo(969-r()*4,25+i*8)
  for(let i=0;i<118;i++)g.lineTo(969-i*8,936-r()*7)
  for(let i=0;i<114;i++)g.lineTo(31+r()*6,934-i*8)
  g.closePath()
  g.fillStyle=grad(0,0,976,950,'#fffef3','#fffbe9','#f9ebc8')
  g.shadowColor='#57371654';g.shadowOffsetY=12;g.shadowOffsetX=6;g.shadowBlur=21;g.fill();g.shadowColor='transparent';g.clip()
  for(let j=-2;j<25;j++){
   let x=100+40*j,y=100+36*j
   line('#4787ac52',1.55,30,y,510,y+r()*2,970,y)
   line('#5292b155',1.5,x,20,x-1,480,x,940)
  }
  line('#c853443d',2.2,65,25,65,939)
  for(let i=0;i<22;i++){
   let y=54+40*i
   O('#fff',46,y+2,6,7);O('#bfab84',46,y,6,7);O('#dac79e',46,y+1,5,5)
  }
  for(let i=0;i<1200;i++)O('#ab70421c',r()*1000,r()*960,r()*2.3,r()*.9)
  grain(1500,1440,351,18)
 })
}
function meadow(){
 return night??=canvas(1500,1440,()=>{
  g.scale(1.5,1.5)
  R(grad(90,50,730,980,'#b6b94e','#6b963b','#315e39','#0c4139'),0,0,1000,960)
  let r=rand(50)
  for(let i=0;i<8000;i++){
   let x=r()*1000,y=r()*960
   O(i%3?'#072e2426':'#ffed7136',x,y,r()*5,r()*11,r()*3)
   if(i%19===0)O(i%2?'#fff0a1':'#ffab3b',x,y,3,4)
  }
  for(let i=0;i<160;i++){
   let s=i%4,x=s<2?i%2?986:14:r()*1000,y=s<2?r()*960:s===2?16:944
   leaf(x,y,r()*1.55,r()*T,i%3?'#2b7139':'#67a243')
  }
  grain(1500,1440,554,25)
 })
}
function earth(i){
 let r=rand(i*872+70)
 R(grad(0,-72,0,72,'#542e24','#a65c2f','#864426'),-80,-72,160,144)
 for(let j=0;j<97;j++){
  let x=r()*153-76,y=r()*139-69
  O(j%2?'#e1944e84':'#281f1e54',x,y,1+r()*4,1+r()*2,r())
 }
 for(let j=0;j<34;j++){
  let a=j*1.6
  leaf(64*cos(a),57*sin(a),.26+r()*.3,a+2.3,j%2?'#719f3e':'#427137')
 }
}
function hedge(e,u=1){
 let [x,y,a,b]=ends(e),d=b?144:160
 at(X(x),Y(y),1,b?PI/2:0)
 if(printing){
  line('#27332d',2,0,0,d,0)
  for(let i=16;i<d-8;i+=18)for(let s of [-1,1])O(null,i,4*s,6,2.5,s*.57,'#272727',1.5)
  up();return
 }
 if(u<1){g.beginPath();g.rect(-10,-40,10+(d+8)*u,80);g.clip()}
 at(d/2,0)
 tile('h'+b+'-'+e%7,190,64,()=>{
  let r=rand(777+e%7)
  line('#44220f36',22,11-d/2,6,d/2-5,6)
  line('#174533',20,9-d/2,0,d/2-9,0)
  for(let j=0;j<80;j++){
   let x=(r()-.5)*(d-12),y=(r()-.5)*17
   O(['#347042','#599134','#276336','#246038','#689d3c'][j%5],x,y,4+r()*6,5+r()*3,r()*5)
  }
  for(let j=0;j<32;j++){
   let x=(j/32-.5)*(d-18),y=(r()-.5)*8
   leaf(x,y,.17+.16*r(),j%2?1.1:2.2,['#9ab93a','#76a536','#4f9137'][j%3])
   if(j%10===2)O(j%3?'#fff6b8':'#ffbe46',x,y-4,2.8)
  }
 })
 up();up()
}
function pin(x,y,f){
 at(x,y)
 if(f){O('#123826',0,0,12);O('#527132',-2,-3,9);O('#d5cf5f',-5,-6,3)}
 else{
  O('#fffbe4',0,0,15)
  O(ink,0,0,11.7,12.3,.57);O('#254f79',-2,-3,8,7)
  line('#6b91a9',1.9,-6,-3,-3,-8,3,-6)
 }
 up()
}
function bee(x,y,z,r){
 at(x,y,z,r)
 for(let a of [-1,1]){
  O('#effaff',-3,a*13,8,14,a*.56,ink,1.7)
  line('#76adb5',1.2,1,a*7,-8,a*20)
  line(dark,2,12,a*3,20,a*9,20,a*13)
 }
 O('#2e261f',-1,0,18,11);O('#ffc525',-8,0,4,9);O('#ffd64b',2,0,3,9)
 O(dark,13,0,8);O(cream,16,-3,2);up()
}
function visitor(o,t){
 let [x,y]=mid(o.i)
 at(x+o.dx,y+o.dy)
 if(o.k==='bench'){
  at(0,1,1,-.17)
  O('#2e17186e',3,8,60,28)
  for(let j of [-1,1]){R('#292e21',j*37-3,-19,8,45);R('#b46525',j*38-2,17,6,12)}
  for(let j=-2;j<=1;j++){
   R('#753814',-51,j*11-3,102,12);R(j<0?'#e59038':'#ffbc58',-51,j*11-5,102,10)
   for(let i of [-38,38])O(clay,i,j*11-1,1.7)
  }
  up()
 }else if(o.k==='wash'){
  if(o.dy>0)g.rotate(PI/2)
  for(let x of [-171,171]){line('#513423',10,x,23,x,-10);O('#d8aa57',x,-11,6)}
  line('#fff9dc',2.8,-171,-8,0,34,171,-8)
  for(let j=-3;j<=3;j++){
   at(j*44,12-j*j*1.35,.84,-.06*j+.045*sin(t*2+j))
   P(j%3===0?snow:j%2?'#f8643e':'#68c5d1','-12 1L-24 8L-20 21L-13 19L-13 40H13V19L20 22L25 10L12 0Q1 8 -12 1Z','#854830',1.5)
   R('#12463b35',-11,29,24,4)
   for(let v of [-1,1])R(gold,9*v-2,-3,4,11)
   up()
  }
 }else if(o.k==='scare'){
  line('#663821',8,0,36,0,-41)
  P('#67a9cd','-7 -15L-43 -9L-41 4H-15L-18 21H20L15 5L42 8L44 -6L8 -16Z',pine,2)
  O('#ffcc7b',0,-25,19)
  O('#f39b21',0,-39,31,8,.07);R('#e58922',-14,-54,28,16);R(clay,-15,-45,30,5)
  for(let j of [-1,1])O(dark,j*7,-24,2.6)
  line(clay,2,-3,-14,3,-16)
 }else if(o.k==='frog'){
  O('#164226',0,5,25,15)
  for(let j of [-1,1]){
   O('#89c432',j*18,8,9,14,j*.5);O('#bada42',j*10,-10,9)
   O(cream,j*10,-12,7);O(dark,j*10,-13,4)
  }
  O('#a5d231',0,4,17,12);line(pine,2,-11,2,-4,12,11,3)
 }else bee(9*sin(t*2),-10+6*cos(3*t),.88,.56*sin(t*2))
 up()
}
function tag(e,i,p){
 let [x,y]=center(e)
 at(x,y,.87,(e<30?-.14:.19)+(i%4)*.02)
 R('#754125',-3,-13,7,22)
 P('#fff2bf','-25 -28H21L26 -17L21 -6H-25Z','#6b4528',1.7)
 O('#895522',-18,-17,4);O('#ffdf85',-19,-18,1.8)
 for(let j=0;j<2;j++)line('#846449',2,-11,-21+j*7,8+j*6,-21+j*7)
 up()
}
function gate(x,u){
 at(500,824)
 for(let s of [-1,1]){
  at(114*s,0,-s,0,1)
  R('#6b3721',-15,-43,28,74);R('#e89536',-13,-43,20,68);O('#ffe18a',-3,-42,15,9)
  at(5,0,1,u*.79)
  for(let y of [0,-31])R('#784328',0,y,107,12)
  for(let j=0;j<6;j++){
   at(j*18+2,2)
   P(j%2?'#dd6132':'#ee7840','0 9V-43L8 -51L16 -43V9Z','#663718',2)
   line('#ffbd6e',2,3,6,3,-40);up()
  }
  line('#ffbc58',6,4,1,104,-36)
  up();up()
 }
 up()
 at(500,903,1,-.018)
 P(printing?'#fff':'#ffefc3','-447 -36L445 -39L442 30L-444 27Z',printing?'#111':'#9a5224',3)
 for(let j of [-1,1]){
  O('#79542e',425*j,-4,5)
  words(x.p[(j+1)/2][0],j*218,-4,39,373,printing?'#111':pine)
 }
 words('&',0,-4,35,40,clay,true);up()
}

function board(x,n=x.m.length,part=1,t=0,choice=-1,decor=false,open=1,trail=0){
 let r=replay(x,n),done=n===60
 let dusk=done?E(open):0
 at(500,480,1,-.026);g.translate(-500,-480)
 if(dusk<1)g.drawImage(paper(),0,0,1000,960)
 if(dusk&&!printing){at();g.globalAlpha=dusk;g.drawImage(meadow(),0,0,1000,960);up()}
 let buds=[]
 r.beds.forEach((b,i)=>{
  if(!b)return
  let [x,y]=mid(i),f=b.born===n?step(.28,.9,part):1
  if(!f)return
  at(x,y,f)
  if(!printing)tile('b'+i,160,144,()=>earth(i))
  up()
  buds.push([i,b,x,y,f])
 })
 r.turns.forEach(({e},i)=>hedge(e,i===n-1?part:1))
 for(let [i,b,a,c,f] of buds){
  let k=x.p[b.p][1],age=K((n-b.born+part-1)/11)
 let j=round(12*(age+(1-age)*dusk)**.67),seed=(i+floor(i/5)*2)%9,v=seed%2
  at(a,c,f)
  tile('p'+[k,v,seed,j],196,196,()=>plant(k,v,seed,j/12))
  up()
 }
 for(let j=0;j<6;j++)for(let i=0;i<6;i++){
  pin(X(i),Y(j),done)
  if(!done&&!decor){
   if(!j)words('ABCDEF'[i],X(i),62,28,42,ink)
   if(i===5)words(String(j+1),936,Y(j),28,40,ink)
  }
 }
 if(decor===true){
  at(745,245,1,-.13)
  g.setLineDash([8,12])
  line('#634c2e',3,-150,90,-48,115,104,28,31,-7)
  line('#634c2e',3,31,-7,-36,-44,-44,74,91,20)
  g.setLineDash([]);bee(105,10,1.85,-.65);up()
 }
 let guests=visitors(x,r.beds)
 for(let o of guests)visitor(o,t)
 if(!printing)for(let {e,s,p} of r.turns)if(s)tag(e,e,p)
 if(choice>=0){
  let [x,y,u,v]=ends(choice),a=X(x),b=Y(y),c=X(x+u),d=Y(y+v)
  line('#fff7cf',30,a,b,c,d);line('#e44920',16,a,b,c,d)
  for(let [i,j] of [[a,b],[c,d]]){O('#dc3d20',i,j,20);O(cream,i,j,9)}
 }
 if(part<1&&n){
  let event=r.turns[n-1]
  for(let i of event.closed){
   let [a,b]=mid(i),rng=rand(i+97)
   for(let j=0;j<23;j++){
    let theta=j*2.4,d=(32+rng()*83)*part
    let u=sin(PI*part),px=a+cos(theta)*d,py=b+sin(theta)*d*.68-u*39
    O([gold,'#ff7333',snow,'#873b20'][j%4],px,py,4*u,9*u,theta+part*3)
   }
  }
 }
 if(done){
  if(printing)gate(x,1)
  else if(dusk){
   at()
   g.globalAlpha=dusk
   R(grad(0,0,620,930,'#ffca4659','#ff841713','#5b234e40','#13294f77'),0,0,1000,960)
   for(let i=0;i<28;i++){
    let x=47+i*287%900,y=32+i*349%762
    g.globalAlpha=step(.05+i%5*.1,.92,open)
    O('#ffe77143',x,y,9);O('#fff890',x,y,3)
   }
   g.globalAlpha=step(0,.32,open)
   gate(x,step(.32,1,open));up()
  }
 }
 up()
}
function still(c){
 frame(c,1200,630,()=>{
  R('#fff3d1',0,0,1200,630)
  at(-66,-122,.93,.018)
  board(example(home,41),41,1,0,-1,'cover')
  up()
  at(910,305,.97,-.06)
  P('#69382432','-260 -179L264 -184L278 194L-266 197Z')
  P('#fff6d4','-272 -188L262 -191L267 179L-270 188Z')
  P(null,'-258 -175L250 -177L256 166L-255 175Z','#326349',3)
  let s=tr(home,'title').split(' ')
  words(s.slice(0,2).join(' '),0,-65,110,447,pine,true)
  words(s.slice(2).join(' '),0,54,116,466,'#b93620',true)
  line('#e79922',6,-105,131,8,118,98,131)
  bee(140,-175,1.85,-.25);up()
 })
}
function duration(n){return min(10.8,2.4+.45*n)}
function movie(c,t,x){
 if(x.still)t=seconds
 frame(c,1000,1250,()=>{
  let l=x.l,n=x.m.length,start=1.05,len=duration(n),end=n===60
  let a=K((t-start)/len)*n,j=Math.ceil(a),part=j?min(1,(a-j+1)*1.16):1
  let v=replay(x,j),turn=v.turns[j-1],d=end?step(11.85,14.3,t):0
  R(grad(0,0,0,1250,'#fff9de','#f6dfaf'),0,0,1000,1250)
  if(d){at();g.globalAlpha=d;R(grad(0,0,0,1250,'#fcba61','#80422d','#12483e'),0,0,1000,1250);up()}
  words(tr(l,'title'),500,82,86,916,pine,true)
  at(0,133);board(x,j,part,t,-1,false,d);up()
  let s=j===n&&part===1&&!unsafe(last(x)[1])?last(x)[1]:''
  if(s){
   R('#fff5da',14,1094,972,144)
   let lines=G.fold(s,22,2)
   lines.forEach((line,i)=>words(line,500,1165+(i-(lines.length-1)/2)*59,47,912,pine))
  }else if(end&&t>13.6)words(tr(l,'gate'),500,1160,62,900,cream,true)
 })
}

// Little impacts in soil, two steel blades, the hinge, and the same bird.
function soundtrack(k,x,muted=false){
 let rate=48000,film=k==='film',buffer=new AudioBuffer({numberOfChannels:1,sampleRate:rate,length:rate*(film?seconds:2)}),a=buffer.getChannelData(0)
 if(muted)return buffer
 let r=rand(272)
 function note(t,d,f,h,v,dust=0,trill=0){
  let p=0,b=0
  for(let i=0,j=round(t*rate);i<d*rate&&i+j<a.length;i++){
   let u=i/(d*rate),l=i/rate
   p+=T/rate*(f+(h-f)*E(u)+trill*sin(l*48))
   b+=.37*(r()*2-1-b)
   a[j+i]+=v*min(1,l/.007)*(1-u)**1.5*(sin(p)+.25*sin(p*2.01)+b*dust)
  }
 }
 function effect(kind,t,v=1){
  if(kind==='snip'){
   note(t,.095,2300,1090,.033*v,8);note(t+.036,.11,832,272,.065*v,3);note(t+.13,.06,343,189,.089*v,4)
  }else if(kind==='dig'){
   note(t,.42,197,50,.13*v,3.7);note(t+.056,.28,1094,630,.038*v,2)
   for(let i=0;i<13;i++)note(t+r()*.36,.07,400+r()*240,130,.04*v,2)
  }else if(kind==='gate'){
   note(t,.13,332,119,.19,2);note(t+.14,1.15,608,237,.085,.98,27)
   note(t+1,.27,178,64,.19,1.6)
  }else{
   note(t,.32,1535,2630,.078*v,0,66);note(t+.2,.21,2490,1620,.084*v,0,105)
   note(t+.5,.44,1860,2290,.077*v,0,118)
  }
 }
 if(film){
  let r=replay(x)
  r.turns.forEach(({closed},i)=>{
   let t=1.05+(i+.12)*duration(x.m.length)/x.m.length
   effect('snip',t,.66);if(closed.length)effect('dig',t+.05,.7)
  })
  for(let t of [0,4,9,14])effect('bird',t,.26+.72*x.m.length/60*t/14)
  if(x.m.length===60)effect('gate',12)
 }else if(k==='bird')effect(k,0,.25+.75*x.m.length/60)
 else if(k==='gate'){effect(k,0);effect('bird',1.04)}
 else{effect('snip',0);if(k==='dig')effect('dig',.14);if(x.m.length%5===0||k==='dig')effect('bird',.6,.25+.75*x.m.length/60)}
 for(let i=0;i<a.length;i++)a[i]=max(-.85,min(.85,a[i]))
 for(let i=0;i<a.length;i++)a[i]=Math.tanh(a[i]*3.6)
 return buffer
}let on=false,retry=false,ac=null
function soundLabel(){
 S.textContent=L(retry?'retry':on?'on':'off');S.setAttribute('aria-pressed',String(on))
}
function hush(){G.close(ac);ac=null;G.loud(false)}
function mute(failed=false){hush();on=false;retry=failed;soundLabel()}
function noise(k,x=current){
 if(!on||away||job||!ac)return
 try{
  let s=ac.createBufferSource()
  s.buffer=soundtrack(k,x);s.connect(ac.destination);s.start()
 }catch{mute(true)}
}
document.addEventListener('click',e=>{
 if(e.isTrusted&&on&&!ac&&!away&&!job&&!G.reading()&&!e.target.closest('#sound,#film,#send,a'))listen(false)
},true)
function listen(test=true){
 if(!on||away||job||ac)return
 let a
 function fail(){if(!a||ac===a)mute(true)}
 try{
  G.loud(true);a=ac=new(window.AudioContext||window.webkitAudioContext)()
  let ran=a.state==='running'
  a.onstatechange=()=>{
   if(a.state==='running')ran=true
   else if(ran||a.state!=='suspended')fail()
  }
  let t=a.currentTime
  a.resume().catch(fail)
  setTimeout(()=>{if(a===ac&&(a.state!=='running'||a.currentTime<=t))fail()},1600)
   if(test)noise('bird')
  else{
   let s=a.createBufferSource();s.buffer=a.createBuffer(1,1,a.sampleRate)
   s.connect(a.destination);s.start()
  }
 }catch{fail()}
}
S.onclick=()=>{
 if(away||job)return
 if(on)mute()
 else{on=true;retry=false;soundLabel();listen()}
 file=prepared=null;F.textContent=L('film')
}

const add=(p,k,s='',id='')=>{let a=el(k);a.textContent=s;if(id)a.id=id;p.append(a);return a},
 row=p=>{let a=add(p,'div');a.className='row';return a},
 hint=(p,k,cls='fine')=>{let a=add(p,'p',L(k));a.className=cls;return a},
 btn=(p,k,fn,cls='',id=k)=>{
  let a=add(p,'button',L(k),id);a.type='button';a.className=cls
  a.onclick=()=>{if(!away&&!job&&a.isConnected)fn(a)};return a
 },
 details=(p,k,id=k)=>{let a=add(p,'details','',id);add(a,'summary',L(k));return a},
 set=(s,t)=>$(s).textContent=t,
 field=(p,k,id)=>{
  let a=add(add(p,'label',L(k)),'input','',id)
  a.dir='auto';a.autocomplete='off'
 a.setAttribute('aria-describedby',id==='name'||id==='note'?'privacy error':'error')
  a.oninput=()=>set('#error','');return a
 },
 caption=(x,p)=>L('here',{name:iso(x.p[p][0]),plant:L('p'+x.p[p][1])}),
 last=x=>x.m[x.m.length-1],
 dotName=(x,t)=>L('signed',{name:iso(x.p[t.p][0]),edge:edge(t.e)})
let current=example(home,41),state,mode='',picked=-1,drag,historyStack=[],here,
 raf=0,anim=null,away=false,job=null,file,prepared,touring=false
const known=new Map(),undos=new WeakMap()
function clearShare(){
 I.replaceChildren();B.hidden=true;B.value='';B.setAttribute('aria-label',L('copy'))
}
function err(k,a){set('#error',L(k));a?.focus();$('#error').scrollIntoView({block:'nearest'})}
function redraw(n=current.m.length,part=1,t=0,gate=1,trail=0){
 if(job||away)return
 let width=25*min(60,max(18,Math.ceil(C.clientWidth*min(2,window.devicePixelRatio||1)/25)))
 if(width!==C.width){C.width=width;C.height=width*24/25}
 frame(C.getContext('2d'),1000,960,()=>board(current,n,part,t,picked,mode==='front'&&!touring,gate,trail))
}
function stop(){
 cancelAnimationFrame(raf);raf=0;anim=null;touring=false
}
function paint(){
 if(away||job)return
 if(!anim){redraw();return}
 let a=anim,t=now()
 if(t-a.last<.05){raf=requestAnimationFrame(paint);return}
 a.last=t
 let d=t-a.start,u=K(d/a.len),n=current.m.length
 if(u>=1||calm.matches){
  stop();a.done();return
 }
 if(a.tour){
  let v=60*K((d-.25)/11)
  redraw(Math.ceil(v),v?min(1,(v-Math.ceil(v)+1)*1.3):1,d,step(11.25,13.2,d))
 }else redraw(n,step(0,.55,d),d,step(.6,2.6,d),d)
 raf=requestAnimationFrame(paint)
}
function watch(tour=false){
 stop()
 if(calm.matches&&!tour){redraw();return}
 if(tour){
  current=example(lang,60)
  touring=true;$('#tour').textContent=L('stop')
  if(calm.matches){
   redraw()
   C.setAttribute('aria-label',L('evening',{a:current.p[0][0],b:current.p[1][0]})+' '+L('wash')+' '+L('frog'))
   return
  }
 }
 anim={start:now(),last:-1,len:tour?15:state.n===60?3.1:1.1,tour,
  done:()=>tour?front(false):redraw()}
 paint()
}
function base(m,x,title,focus=true){
 stop();current=x;state=replay(x);mode=m;picked=-1;drag=null;file=prepared=null;clearShare()
 document.body.className=m;document.documentElement.lang=lang?'es':'en';document.title=L('title')
 $('#lang').hidden=m!=='front'
 set('#lang',L(lang?'english':'spanish'));soundLabel()
 if(G.reading())$('#bigger')?.close()
 if($('#giftWords'))set('#giftWords','')
 W.replaceChildren();M.replaceChildren();$('#fork').replaceChildren()
 $('#longNotice')?.remove();$('#fileActions')?.remove()
 $('#dotsPrint')?.remove()
 $('#tools').hidden=true;set('#bad','');set('#error','');set('h1',title)
 if(m==='front')set('#privacy','')
 else if($('#privacy').textContent!==L('privacy'))set('#privacy',L('privacy'))
 let end=state.n===60
 C.setAttribute('aria-label',m==='front'?L('sample'):end?L('evening',{a:iso(x.p[0][0]),b:iso(x.p[1][0])}):L(state.n?'scene':'empty'))
 if(focus){$('h1').focus({preventScroll:true});scrollTo(0,0)}
 redraw()
}
function rules(){
 let d=details(M,'rules')
 for(let k of ['rule1','rule2','rule3'])hint(d,k)
}
function address(path,push=false){
 try{history[push?'pushState':'replaceState'](null,'',path);here=location.href;return true}
 catch{set('#bad',L('notSaved'));return false}
}
function front(focus=true){
 historyStack=[]
 base('front',example(lang,41),L('title'),focus)
 hint(W,'intro','lead')
 let r=row(W)
 btn(r,'start',()=>{
  let x={l:lang,id:fresh(),p:[],m:[]}
  choose(x)
 },'gold')
 btn(r,'tour',()=>touring?front(false):watch(true))
 rules()
 let d=details(M,'saved'),form=add(d,'form'),a=field(form,'savedLink','savedURL')
 a.dir='ltr';a.spellcheck=false;a.autocapitalize='off'
 let b=add(form,'button',L('open'),'open');b.type='submit'
 form.onsubmit=e=>{
  e.preventDefault()
  let x
  try{x=pasted(a.value)}catch{return err('bad',a)}
  if(address(url(x),true))load()
 }
 let upload=add(add(d,'label',L('readFile')),'input','','readFile')
 upload.type='file';upload.accept='.txt,text/plain'
 upload.onchange=async()=>{
  let file=upload.files[0]
  if(!file)return
  upload.value=''
  try{
   check(file.size<=137000)
   let x=pasted(await file.text())
   if(upload.isConnected&&address(url(x),true))load()
  }catch{if(upload.isConnected)err('bad',upload)}
 }
}
function goHome(){
 if(address(lang?'/es/dots/':'/dots/',true))front()
}
$('#lang').onclick=()=>{lang=1-lang;goHome()}
function large(s){
 let first=!$('#bigger')
 G.bigger(s)
 let d=$('#bigger');if(first)G.fit(d)
 d.setAttribute('aria-label',L('large'));set('#bigger button',L('close'))
 d.querySelector('#labelHelp')?.remove()
 if(incoming(current)&&unsafe(s)){
  let a=el('a');a.id='labelHelp';a.href='/awake/';a.textContent=L('help')
  d.querySelector('button').before(a)
 }
 $('#giftWords').focus({preventScroll:true});$('#giftWords').scrollTop=d.scrollTop=0
 d.onclose=()=>{if(!d.open){d.querySelector('#labelHelp')?.remove();$('#giftWords').textContent=''}}
}
function help(p){
 let a=add(p,'div','','help');a.setAttribute('role','status')
 let link=add(a,'a',L('help'));link.href='/awake/'
 return link
}
function journal(x,r){
 if(!x.m.length)return
 let d=details(M,'look','diary')
 if(x.p.length===2)add(d,'h2',L('pair',{a:iso(x.p[0][0]),b:iso(x.p[1][0])}))
 let guests=visitors(x,r.beds),seen=new Set()
 for(let o of guests){
  if(seen.has(o.k))continue
  seen.add(o.k);add(d,'p',L('seen',{where:coord(o.i),what:L(o.k)}))
 }
 let rows=new Map(),grown=new Set()
 r.beds.forEach((b,i)=>{
  if(!b)return
  let j=floor(i/5),k=x.p[b.p][1],age=r.n===60?11:r.n-b.born
  if(age>=11&&!grown.has(k)){grown.add(k);add(d,'p',L('leaf'+k))}
  if(!rows.has(j))rows.set(j,[])
  rows.get(j).push(L('bed',{at:coord(i),plant:L('p'+k)})+' · '+L('age'+(age<2?0:age<11?1:2)))
 })
 for(let [j,list] of rows){
  let part=add(d,'details');add(part,'summary',L('rowAt',{n:j+1}))
  for(let line of list)add(part,'p',line)
 }
 let hedges=details(d,'planted')
 for(let j of seq(6)){
  let list=all.filter(e=>ends(e)[1]===j&&r.used[e]>=0)
  if(list.length)add(hedges,'p',L('rowAt',{n:j+1})+' · '+list.map(edge).join(', '))
 }
 let labels=r.turns.filter(o=>o.s)
 if(!labels.length)return
 let book=details(M,'notes')
 for(let o of labels){
  let b=btn(book,'large',()=>large(o.s),'tag','tag'+o.e)
  b.textContent=dotName(x,o)+' · ';add(b,'bdi',o.s)
 }
}
function recent(x,r){
 if(!x.m.length)return
 let a=r.turns[r.turns.length-1],d=add(W,'div','','recent')
 if(r.n===60&&!a.s){d.remove();return}
 if(r.n<60)add(d,'strong',dotName(x,a))
 if(a.s){
  let b=btn(d,'large',()=>large(a.s),'','latest');b.textContent=a.s;b.dir='auto'
 }
}
let delivery
function incoming(x){
 if(x.m===delivery?.m){
  let turns=replay(x).turns
  return turns.slice(turns[turns.length-1]?.start||0).some(o=>unsafe(o.s))
 }
 return unsafe(last(x)?.[1]||'')
}
function choices(x,name,k,draft,e){
 let f=add(W,'form'),a=field(f,'name','name');a.value=name
 let s=add(f,'div','','seeds');s.setAttribute('role','group');s.setAttribute('aria-label',L('seed'))
 function mark(){
  Array.from(s.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(k===i)))
 }
 for(let j of seq(9)){
  let b=btn(s,'p'+j,()=>{k=j;mark()})
  let c=el('canvas');c.width=214;c.height=174;c.setAttribute('aria-hidden','true')
  b.prepend(c)
  frame(c.getContext('2d'),180,146,()=>{at(90,94,.98);plant(j,0,1,1);up()})
 }
 mark()
 let r=row(f)
 btn(r,'back',()=>x.m.length?book(x):front(),'plain')
 let go=add(r,'button',L('join'),'join');go.type='submit';go.className='gold'
 f.onsubmit=ev=>{
  ev.preventDefault()
  if(!f.isConnected||job||away)return
  let n=clean(a.value.slice(0,2049))
  if(a.value.length>2048||!n||!good(n,14))return err('badName',a)
  if(!valid(n,14))return err('short',a)
  play({...x,p:[...x.p,[n,k]]},true,draft,e)
 }
}
function choose(x,old,draft='',e=-1){
 base('choose',x,L('choose'))
 if(x.m.length)recent(x,state)
 if(incoming(x))help(W).hidden=false
 choices(x,old?.[0]||'',old?.[1]??(x.p.length?2:0),draft,e)
 journal(x,state)
 if(x.m.length)compareUI(x)
}
function selectHedge(e,announce=true){
 if(mode!=='play')return
 stop();picked=e
 let pick=$('#hedge')
 if(e>=0)pick.fillRow(ends(e)[1])
 pick.value=e<0?'':String(e)
 $('#clearPick').hidden=e<0
 let d=$('#picked');d.replaceChildren()
 if(e>=0){
  let n=closure(state,e)
  add(d,'strong',L('preview',{edge:edge(e)}))
  if(n)add(d,'p',L(n===2?'twice':'closes'))
  if(announce)set('#error','')
 }
 redraw()
}
function play(x,edit=false,draft='',e=-1){
 let r=replay(x),p=r.play
 if(!x.p[p])return choose(x)
 let extra=r.n&&r.turns[r.n-1].closed.length
 base('play',x,L(extra?'again':'first'))
 add(W,'strong',caption(x,p))
 if(extra&&!incoming(x))hint(W,extra===2?'double':'newbed')
 if(x.m.length&&(!extra||last(x)[1]))recent(x,r)
 hint(W,'touch')
 let f=add(W,'form'),names=details(f,'byname')
 let rows=add(add(names,'label',L('rowName')),'select','','rowPick')
 let pick=add(add(names,'label',L('chooseLine')),'select','','hedge')
 let open=all.filter(i=>r.used[i]<0)
 for(let j of seq(6))if(open.some(i=>ends(i)[1]===j))rows.add(new Option(L('rowAt',{n:j+1}),j))
 pick.fillRow=j=>{
  if(pick.dataset.row===String(j))return
  pick.dataset.row=rows.value=String(j)
  pick.replaceChildren(new Option(L('chooseLine'),''))
  for(let side of [0,1]){
   let group=add(pick,'optgroup');group.label=L(side?'upright':'edges')
   for(let i of open)if(ends(i)[1]===j&&Number(i>=30)===side){
    let n=closure(r,i)
    group.append(new Option(edge(i)+(n?' · '+L(n===2?'twice':'closes'):''),i))
   }
   if(!group.children.length)group.remove()
  }
 }
 pick.fillRow(+rows.value)
 rows.onchange=()=>{pick.fillRow(+rows.value);selectHedge(-1)}
 pick.onchange=()=>selectHedge(pick.value===''?-1:+pick.value)
 let preview=add(f,'div','','picked');preview.setAttribute('role','status');preview.setAttribute('aria-atomic','true')
 btn(f,'clearPick',()=>{selectHedge(-1);names.open=true;pick.focus()},'plain').hidden=true
 let label=field(f,'label','note');label.value=draft
 let caution=!!incoming(x),a=help(caution?W:f)
 if(caution)W.insertBefore(a.parentElement,f)
 function safety(){a.hidden=!(caution||unsafe(label.value.slice(0,2049)))}
 label.addEventListener('input',safety);label.addEventListener('compositionend',safety);safety()
 let bar=row(f),go=add(bar,'button',L('plant'),'plant');go.className='gold';go.type='submit'
 if(edit)btn(bar,'change',()=>choose({...x,p:x.p.slice(0,-1)},x.p[p],label.value,picked),'plain')
 if(historyStack.length)btn(bar,'undo',undo,'plain')
 placePins()
 if(e>=0)selectHedge(e)
 f.onsubmit=event=>{
  event.preventDefault();if(!f.isConnected||away||job||drag)return
  if(picked<0||state.used[picked]>=0){names.open=true;return err('need',pick)}
  let s=clean(label.value.slice(0,2049))
  if(label.value.length>2048||!good(s,40))return err('badLabel',label)
  if(!valid(s,40))return err('short',label)
  let gained=closure(r,picked)
  historyStack.push({x,edit,s,e:picked})
  let y={...x,m:[...x.m,[picked,s]]}
  undos.set(y,historyStack.slice());remember(y)
  let saved=address(url(y),historyStack.length===1||shared.has(x))
  if(saved&&gained&&y.m.length<60)play(y)
  else book(y)
  if(!saved)set('#bad',L('notSaved'))
  if(!incoming(y)){watch();noise(y.m.length===60?'gate':gained?'dig':'snip')}
 }
 journal(x,r);rules()
 if(x.m.length&&!edit)compareUI(x)
}
function undo(){
 let h=historyStack.pop()
 if(!h)return
 let prev=h.x.m.length===1?{...h.x,p:h.x.p.slice(0,1)}:h.x
 let keep=shared.has(current)
 if(!address(prev.m.length?url(prev):(lang?'/es/dots/':'/dots/'),keep)){
  historyStack.push(h);return
 }
 if(!keep)known.set(prev.id,(known.get(prev.id)||[]).filter(y=>y!==current))
 if(prev.m.length)remember(prev)
 play(h.x,h.edit,h.s,h.e)
}

const shared=new WeakSet()
function continues(a,b){
 return a.id===b.id&&a.l===b.l&&a.m.length<=b.m.length&&
  a.p.every(([s,k],i)=>b.p[i]?.[0]===s&&b.p[i][1]===k)&&
  a.m.every(([e,s],i)=>b.m[i][0]===e&&b.m[i][1]===s)
}
function remember(x){
 let list=known.get(x.id)||[]
 let same=list.find(y=>x.m.length===y.m.length&&continues(x,y))
 if(same)return same
 if(!list.some(y=>continues(x,y)))known.set(x.id,[...list.filter(y=>!continues(y,x)),x])
 return x
}
function compareUI(x){
 fork(x)
 if(mode!=='book')btn(M,'view',()=>book(x),'plain')
 let d=details(M,'find'),f=add(d,'form'),a=field(f,'paste','paste')
 a.type='url';a.dir='ltr';a.autocapitalize='off';a.spellcheck=false;f.noValidate=true
 let b=add(f,'button',L('compare'),'compare');b.type='submit'
 f.onsubmit=e=>{
  e.preventDefault();if(job||away)return
  let y
  try{y=pasted(a.value)}catch{return err('bad',a)}
  if(y.id!==x.id)return err('different',a)
  if(x.m.length===y.m.length&&continues(x,y)){
   set('#error','');set('#comparison',L('same'));return
  }
  set('#error','');set('#comparison','')
  fork(x,remember(y))
  $('#fork summary').focus()
 }
 let feedback=add(f,'p','','comparison');feedback.setAttribute('role','status')
}
function fork(x,other){
 let q=$('#fork');q.replaceChildren()
 let list=(known.get(x.id)||[]).filter(y=>y!==other&&!continues(y,x))
 if(other)list.unshift(other)
 if(!list.length)return
 let summary=list.some(y=>!continues(x,y)&&!continues(y,x))?'equal':continues(x,list[0])?'fuller':'earlier'
 let d=details(q,summary,'paths');d.open=!!other
 for(let [i,y] of list.entries()){
  let reason
  if(continues(x,y))reason=L('fuller')+' '+edge(y.m[x.m.length][0])
  else if(continues(y,x))reason=L('earlier')+' '+edge(last(y)[0])
  else{
   let j=y.p.findIndex(([s,k],j)=>x.p[j]&&(s!==x.p[j][0]||k!==x.p[j][1]))
   let k=y.m.findIndex(([e,s],j)=>x.m[j]&&(e!==x.m[j][0]||s!==x.m[j][1]))
   if(j>=0)reason=L('otherSeed',{seed:caption(y,j)})
   else if(k<0)reason=L(y.l?'spanish':'english')
   else if(x.m[k][0]===y.m[k][0]){
    let [e,s]=y.m[k]
    reason=L('otherNote',{edge:edge(e)})
    if(s&&!unsafe(s))reason+=' · '+iso(s)
   }
   else reason=L('forkAt',{a:edge(x.m[k][0]),b:edge(y.m[k][0])})
  }
  let b=btn(d,'switch',()=>{
   if(!address(url(y),true))return
   receive(y)
   fork(y,x)
  },'plain','path'+i)
  let letter='',n=i+1
  while(n){n--;letter='ABCDEFGHIJKLMNOPQRSTUVWXYZ'[n%26]+letter;n=floor(n/26)}
  b.textContent=(list.length>1?L('pathName',{letter})+' · ':'')+reason+' · '+L('switch')
 }
}
function receive(x){
 delivery=x
 lang=x.l
 historyStack=undos.get(x)?.slice()||[]
 let r=replay(x)
 if(x.m.length===60)book(x)
 else if(!x.p[r.play])choose(x)
 else play(x)
 if(!incoming(x))watch()
}
function book(x){
 let end=x.m.length===60
 base('book',x,L(end?'gate':'other'))
 if(end)add(W,'p',L('pair',{a:iso(x.p[0][0]),b:iso(x.p[1][0])})).className='lead'
 recent(x,state)
 if(incoming(x))help(W).hidden=false
 else if(!end)hint(W,x.m.length===1?'wait':'sent')
 $('#tools').hidden=false;set('#send',L('send'));set('#film',L('film'))
 let r=row(M)
 if(historyStack.length)btn(r,'undo',undo,'plain')
 if(!end)btn(r,'next',()=>play(x),'plain')
 else btn(r,'share',printGarden,'plain')
 if(url(x).length>2000){
  let f=new File([url(x)],L('file'),{type:'text/plain'})
  hint($('#tools'),'long').id='longNotice'
  let actions=row($('#tools'));actions.id='fileActions'
  btn(actions,'saveLink',()=>{shared.add(x);download(f)},'plain')
  try{
   if(navigator.canShare?.({files:[f]}))btn(actions,'shareLink',async()=>{
    shared.add(x)
    try{await navigator.share({files:[f]})}catch(e){if(e.name!=='AbortError'&&current===x)download(f)}
   })
  }catch{}
 }
 journal(x,state);compareUI(x)
 btn(M,'more',goHome,'plain')
}
function printGarden(){
 prepareSheet()
 window.print()
}
function prepareSheet(){
 let x=current
 if(x.m.length!==60||mode!=='book'||$('#dotsPrint'))return
 let d=add(document.body,'div','','dotsPrint')
 d.setAttribute('aria-hidden','true')
 let a
 try{
  printing=true
  a=canvas(1800,1728,()=>{
   frame(g,1000,960,()=>{R('#fff',0,0,1000,960);board(x)})
  })
 }catch{d.remove();return}
 finally{printing=false}
 d.append(a);document.body.classList.add('printed')
 let remove=()=>{
  if(d.isConnected){document.body.classList.remove('printed');d.remove()}
  a.width=1
 }
 window.addEventListener('afterprint',remove,{once:true})
}
addEventListener('beforeprint',prepareSheet)
$('#send').onclick=()=>{
 if(job||away||mode!=='book')return
 clearShare()
 if($('#undo')&&!$('#copyNote')){
  $('#undo').textContent=L('branch')
  let a=hint(M,'sentCopy');a.id='copyNote';$('#undo').parentElement.after(a)
 }
 shared.add(current)
 G.send(url(current),{info:I,box:B})
}
const messages=new Map(['show','copyIt','instruction','copied'].map(k=>dict.get(k)))
new MutationObserver(()=>{
 if(!lang)return
 for(let e of [I,...I.querySelectorAll('button')])for(let node of e.childNodes)
  if(node.nodeType===3&&messages.has(node.data))node.data=messages.get(node.data)
 if(!B.hidden)B.setAttribute('aria-label',L('manual'))
}).observe(I,{subtree:true,childList:true})
// Invert the slight turn of the page before looking for the nearest segment.
function point(e){
 let r=C.getBoundingClientRect(),x=(e.clientX-r.left)*1000/r.width-500,y=(e.clientY-r.top)*960/r.height-480
 return [500+x*cos(.026)-y*sin(.026),480+x*sin(.026)+y*cos(.026)]
}
function nearest(p){
 let [a,b]=p,best=-1,d=72
 for(let e of all){
  let [x,y,u,v]=ends(e),tx=a-X(x),ty=b-Y(y),len=u?160:144
  let q=min(len-17,max(17,tx*u+ty*v)),dist=Math.hypot(tx-u*q,ty-v*q)
  if(mode==='play'&&state.used[e]>=0){
   if(dist>23||!state.turns[state.used[e]].s)continue
  }
  if(dist<d){d=dist;best=e}
 }
 return best
}
function samplePointer(p){
 let e=nearest(p)
 if(drag.anchor){
  let [x,y]=drag.anchor,dx=p[0]-X(x),dy=p[1]-Y(y)
  let h=abs(dx)/160>abs(dy)/144
  if(max(abs(dx),abs(dy))<30)e=-1
  else if(h){
   let j=x-(dx<0?1:0)
   e=j<0||j>=5?-1:y*5+j
  }else{
   let j=y-(dy<0?1:0)
   e=j<0||j>=5?-1:30+j*6+x
  }
  if(max(abs(dx),abs(dy))>220)e=-1
 }
 if(e!==drag.e){
  drag.e=e
  if(mode==='play'&&e>=0&&state.used[e]<0)selectHedge(e)
  else if(mode==='play')selectHedge(drag.was)
 }
}
const pins=add($('#scene'),'div','','pins')
pins.setAttribute('aria-hidden','true')
for(let i of seq(36)){
 let target=add(pins,'span')
 target.style.left=X(i%6)/10+'%'
 target.style.top=Y(floor(i/6))/9.6+'%'
}
function placePins(){
 if(mode==='play'){
  pins.style.width=C.clientWidth+'px'
  pins.style.height=C.clientHeight+'px'
 }
}
if(window.ResizeObserver)new ResizeObserver(placePins).observe(C)
pins.onpointerdown=C.onpointerdown=e=>{
 if(job||away||drag||e.button||!e.isPrimary||mode==='front')return
 if(document.activeElement?.matches('input,select'))document.activeElement.blur()
 try{C.setPointerCapture(e.pointerId)}catch{return}
 let p=point(e),x=round((p[0]-100)/160),y=round((p[1]-100)/144)
 let anchor=mode==='play'&&x>=0&&x<=5&&y>=0&&y<=5&&Math.hypot(p[0]-X(x),p[1]-Y(y))<48
 drag={id:e.pointerId,was:picked,anchor:anchor?[x,y]:null,x:e.clientX,y:e.clientY,first:nearest(p)}
 samplePointer(p)
}
function track(e){
 if(!drag||drag.id!==e.pointerId)return
 let r=C.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){
  release({pointerId:drag.id,type:'cancel'});return
 }
 if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>10)drag.moved=true
 samplePointer(point(e))
}
C.onpointermove=track
function release(e){
 if(!drag||e.pointerId!==drag.id)return
 if(e.type==='pointerup')track(e)
 let d=drag
 if(!d)return
 drag=null
 if(e.type!=='pointerup'||d.e<0||state.used[d.e]>=0){
  if(mode==='play')selectHedge(d.was)
  if(e.type==='pointerup'&&!d.moved&&d.first===d.e){
   let s=state.turns[state.used[d.e]]?.s
   if(s)large(s)
  }
 }
}
addEventListener('pointerdown',e=>{
 if(drag&&drag.id!==e.pointerId)release({pointerId:drag.id,type:'cancel'})
},true)
C.onpointercancel=C.onlostpointercapture=C.onpointerup=release
function download(f){
 let b=el('a');b.href=URL.createObjectURL(f);b.download=f.name
 document.body.append(b);b.click();b.remove()
 setTimeout(()=>URL.revokeObjectURL(b.href),60000)
}
window.visualViewport?.addEventListener('resize',()=>{
 let a=document.activeElement
 if(!a?.matches('input,select'))return
 requestAnimationFrame(()=>{
  if(a!==document.activeElement||!a.isConnected||visualViewport.scale>1.05)return
  let v=visualViewport,b=a.getBoundingClientRect()
  if(b.top<v.offsetTop+8||b.bottom>v.offsetTop+v.height-8)a.scrollIntoView({block:'nearest'})
 })
})
const fonts=Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).catch(()=>{})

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
 function releaseCodecs(){
  for(let q of [audio,video])try{if(q&&q.state!=='closed')q.close()}catch{}
 }
 signal.addEventListener('abort',releaseCodecs,{once:true})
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
  signal.removeEventListener('abort',releaseCodecs);releaseCodecs()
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
const spec={width:864,height:1080,fps:30,bitrate:4200000}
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
   let zero=a.currentTime+.08,previous=-1
   s.start(zero)
   function frame(){
    if(done)return
    try{
     if(a.state!=='running')return cancel()
     let t=max(0,a.currentTime-zero)
     if(t>=seconds){full=true;r.stop();return}
     let i=floor(t*spec.fps)
    if(i!==previous){previous=i;movie(g,t,x);progress(t/seconds)}
    id=requestAnimationFrame(frame)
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
 let prep=prepared,x=prep?.x||{...current,still:calm.matches}
 if(plan===undefined){I.textContent=L('loading');return}
 clearShare()
 let token=job=new AbortController(),signal=token.signal,rec,timeout,
 controls=[...document.querySelectorAll('input,button,textarea,select')].filter(b=>b!==F&&!b.disabled)
 function done(){
  if(job!==token)return
  clearTimeout(timeout);G.close(rec);job=null;controls.forEach(b=>b.disabled=false)
  F.textContent=L(file?'save':prepared?'tap':'film');refresh()
 }
 signal.addEventListener('abort',done,{once:true})
 let previous=-1
 function progress(p){
  if(signal.aborted||p===previous)return
  previous=p
  clearTimeout(timeout)
  timeout=setTimeout(()=>{if(token===job){token.abort();I.textContent=L('fail')}},45000)
  F.textContent=L('cancel',{n:round(K(p)*100)})
 }
 controls.forEach(b=>b.disabled=true);progress(0);stop();hush()
 try{
  let mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4'].find(s=>window.MediaRecorder?.isTypeSupported?.(s))
  if(mime)try{
   rec=new(window.AudioContext||window.webkitAudioContext)();rec.resume().catch(()=>{})
  }catch{}
  let sound=prep?.sound,blob
  if(!sound){
   sound=soundtrack('film',x)
   await fonts
   if(signal.aborted)return
   if(plan&&plan.how!=='fast'||!plan&&!window.VideoEncoder&&mime){prepared={x,sound};return}
  }

  prepared=null
  if(signal.aborted)return
  if(plan)try{
   blob=(await plan.lib.film({...spec,seconds,sound,signal,onProgress:progress,draw:(g,t)=>movie(g,t,x)})).blob
  }catch{if(signal.aborted)return}
  if(!blob?.size&&window.VideoEncoder&&window.AudioEncoder)try{
   blob=await fixedWebm(x,sound,signal,progress)
  }catch{if(signal.aborted)return}
  if(!blob?.size&&rec?.state==='running'&&mime)blob=await live(x,rec,sound,mime,signal,progress)
  if(!blob?.size)throw 0
  if(!signal.aborted)file=new File([blob],L(blob.type.startsWith('video/webm')?'webm':'mp4'),{type:blob.type})
 }catch{if(!signal.aborted)set('#status',L('fail'))}
 finally{done()}
 }
function refresh(){if(!anim)redraw()}
function load(){
 here=location.href;job?.abort();mute();lang=+location.pathname.startsWith('/es/');historyStack=[]
 if(location.hash||/\/you(?:\/index\.html|\/)?$/.test(location.pathname)){
  let x
  try{x=read()}catch{front(false);set('#bad',L('broken'));return}
  receive(remember(x))
 }else front(false)
}
function navigate(){if(location.href!==here)load()}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
G.nap(()=>{
 away=true
 if(drag&&mode==='play')selectHedge(drag.was)
 drag=null;cancelAnimationFrame(raf);raf=0;hush();job?.abort()
},gap=>{
 let sleeping=anim
 away=false;navigate()
 if(anim&&anim===sleeping){anim.start+=gap;paint()}
 else if(!anim)refresh()
 placePins()
})
function motion(){
 if(job)job.abort()
 file=prepared=null;F.textContent=L('film')
 if(calm.matches&&anim){let a=anim;stop();a.done()}
 refresh()
}
if(calm.addEventListener)calm.addEventListener('change',motion)
else calm.addListener?.(motion)
load()
fonts.then(refresh)
let resizeFrame
addEventListener('resize',()=>{
 cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(refresh)
})
window.dots={seconds,ready:fonts,draw:(ctx,t)=>ctx.canvas.width>ctx.canvas.height?still(ctx):movie(ctx,K((+t||0)/seconds)*seconds,example(home,60))}
})()
