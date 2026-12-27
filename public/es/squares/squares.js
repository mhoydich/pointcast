/* A hundred squares for a big game, for a family or an office, refereed by a guinea pig in a striped shirt who doesn’t follow the game. Everybody taps squares and puts a name on them; replies that crossed are combined, and nobody is thrown away to make room. When the names are in, the numbers 0 to 9 are shuffled once across and once down on the starter’s phone, and after each quarter somebody enters the score and the square lights up. The prizes are whatever the starter writes, a wing, the good chair, control of the remote. There’s no league, no team and no money anywhere in it. The board is in the link and nowhere else: pointcast.xyz/squares/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 M=$('#maker'),P=$('#panel'),I=$('#inside'),D=$('#show'),F=$('#film'),info=$('#status'),box=$('#link'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),es=/^es\b/i.test(document.documentElement.lang),
 {min,max,round,ceil,floor,abs,sin,cos,PI,exp}=Math,tau=2*PI,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),
 now=()=>performance.now()/1000,seq=n=>Array.from({length:n},(_,i)=>i),ten=seq(10),all=seq(100),four=seq(4),
 iso=s=>'\u2068'+s+'\u2069',set=(id,s)=>$('#'+id).textContent=s
const copy=`
up to 24 names. keep this browser until you draw. take your squares first, then send the link.|hasta 24 nombres. vuelve a este navegador para el sorteo. elige tus casillas y luego manda el enlace.
start a copy|crear copia
tap again to record.|toca otra vez para grabar.
silent video|video sin sonido
only if the starter lost access and nobody has drawn. agree in the chat first. combine every reply before copying. old links won’t join the copy.|solo si quien empezó perdió el acceso y aún no hubo sorteo. pónganse de acuerdo en el chat. une todas las respuestas antes de copiar. los enlaces anteriores no sirven para la copia.
new board. send this copy to everyone.|tablero nuevo. manda esta copia al grupo.
open every reply here or paste it in combine links. send the combined board for a name check before drawing.|abre aquí cada respuesta o pégala en «unir enlaces». antes del sorteo, manda el tablero al grupo para revisar los nombres.
send your link back to the starter. check your squares on the combined board.|devuélvele el enlace a quien empezó. revisa tus casillas en el tablero del grupo.
this link carries the draw. replay shows the same numbers. use the starter’s first draw in the chat.|este enlace lleva el sorteo. al repetirlo salen los mismos números. vale el primer sorteo que mande al chat quien empezó.
no draw until you tap draw now. it shuffles 0 to 9 once across and once down. links can be edited. use the starter’s first draw in the chat.|al tocar «sortear» se mezclan los números del 0 al 9 por separado para filas y columnas. los enlaces se pueden editar. vale el primer sorteo que mande al chat quien empezó.
one name has conflicting picks. keep both links and check the picks.|no coinciden las casillas de una persona. guarda ambos enlaces y revisa la lista.
too long together. keep both links.|no caben en un solo enlace. guarda los dos.
check the draw|revisa el sorteo
is this the first draw the starter sent? the link can’t verify that.|¿es el primer sorteo que mandó quien empezó? el enlace no puede comprobarlo.
missing or changed picks · {names}|casillas distintas o ausentes · {names}
use this draw|usar sorteo
this draw leaves out some picks. check the names with the starter.|faltan casillas en este sorteo. revisa los nombres con quien empezó.
someone has no square. check the list before drawing.|alguien se quedó sin casilla. revisa la lista antes del sorteo.
dealing starts at a random name and takes turns. these extras can go over the pick limit.|el reparto empieza por un nombre al azar y sigue por turnos. las casillas extra pueden superar el límite.
same pick? fewer requests come first, then fewer squares, then a fixed random order. we look nearby for a free square. new replies can move it again.|si coinciden, tiene prioridad quien pidió menos, luego quien tiene menos y por último decide un orden fijo al azar. buscamos una casilla libre cerca. puede volver a cambiar.
pointcast|pointcast
a square each|una casilla para ti
a square|una casilla
each|para ti
sound on|sonido
sound off|sin audio
retry sound|reintentar
another board|otro tablero
a guinea pig in stripes with a whistle and a leaf of lettuce|un conejillo de Indias con camiseta de rayas, silbato y una hoja de lechuga
pick squares. pass the board around. the last digit of each score picks a square.|elige tus casillas y pasa el tablero. la última cifra de cada marcador decide qué casilla gana.
make a board|empezar
see the draw|ver sorteo
i’m here for the lettuce.|yo vine por la lechuga.
the board|el tablero
big squares|ampliar
by name|nombres
your name · 12 letters|tu nombre · 12 letras
take my squares|anotarme
clear picks|borrar
choose a quarter|elige un cuarto
find the square|ver quién ganó
send it|enviar
as a video|en video
copy link|copiar
combine links|unir enlaces
draw the numbers|sortear números
four prizes|premios
save picture|guardar foto
print it|imprimir
go back|volver
top team|equipo de arriba
side team|equipo de la izquierda
18 letters each|18 letras por equipo
squares per person|casillas por persona
one prize per quarter · 24 letters each|un premio por cuarto · 24 letras por premio
open the board|abrir tablero
numbered leaves come out of a helmet|salen hojas numeradas de un casco
see the board|ver tablero
first quarter|primer cuarto
second quarter|segundo cuarto
third quarter|tercer cuarto
fourth quarter|último cuarto
picks the movie|elige la película
skips the dishes|hoy no lava los platos
the last of the dip|lo que queda de la salsa
gets the good chair|se queda con la silla
the guinea pig|el árbitro
empty|libre
{x} and {y}|{x} y {y}
top · {name}|arriba · {name}
side · {name}|izquierda · {name}
just in · {names}|ya en la lista · {names}
the draw stands. some picks came after it. check the names.|el sorteo ya se hizo. faltan casillas de otro enlace. revisa los nombres.
two scores crossed for the same quarter. check the scores and enter the right one.|se cruzaron dos marcadores del mismo cuarto. revisa cuál vale y anótalo.
only 24 names fit. keep both links and check the list.|solo caben 24 nombres. guarda ambos enlaces y revisa la lista.
some squares just filled. check your picks.|se ocuparon algunas casillas. revisa las tuyas.
these are different draws. check which link the group is using.|son dos sorteos distintos. pregunta en el grupo qué enlace están usando.
the board changed. check it before sending.|cambió el tablero. revísalo antes de enviarlo.
part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
i kept the newer squares and scores on this phone.|conservé las casillas y los marcadores más recientes de este teléfono.
{name} kept {square}. no space left for {other}.|{name} se quedó con {square}. ya no hay otra libre para {other}.
{name} kept {square}. i moved {other} to {next}.|{name} se quedó con {square}. pasé a {other} a la casilla {next}.
paste another link from this board. then send the combined one.|pega otro enlace de este tablero. luego envía el que reúne los dos.
another link|otro enlace
try a whole link from this board.|prueba con el enlace completo de este tablero.
that’s a different board.|ese enlace es de otro tablero.
already here.|ya lo tenía.
combined. send this link on.|ya los uní. pasa este enlace.
your pick|tu elección
tap a square for the full name.|toca una casilla para ver el nombre completo.
{n} squares left|casillas libres · {n}
that’s the limit. tap a pick to undo it.|ya llegaste al límite. toca una de tus casillas para soltarla.
{picked} picked · {left} more available|elegiste {picked} · puedes tomar {left} más
a name up to 12 letters, please.|un nombre de hasta 12 letras, por favor.
that name’s here. add an initial?|ya está ese nombre. ¿le pones una inicial?
a little shorter for the link, please.|un poco más corto para que quepa en el enlace.
you’re on the board, {name}. send the link to the chat.|ya estás en el tablero, {name}. manda el enlace al chat.
crossed picks · {n}|cruces · {n}
watch for {pair}|fíjate si sale {pair}
top digit first. the last digit of each score is what counts.|primero va la cifra de arriba. cuenta la última cifra de cada marcador.
{name} · squares · {n}|{name} · casillas · {n}
i don’t follow the game. how’s the lettuce?|no sigo el partido. ¿cómo va la lechuga?
all full. i’ll get the helmet.|se llenó. voy por el casco.
pick an empty square. i’ve washed the numbers.|elige una casilla libre. ya lavé los números.
all 24 names are in.|ya tengo los 24 nombres.
all full. the starter can draw now.|se llenó. ya puede sortear los números quien creó el tablero.
i’m keeping your place.|te guardo tu lugar.
take your squares first. then send the link.|elige tus casillas primero. luego manda el enlace.
enter the scores yourself. send the new link after each quarter.|anota tú el marcador. manda el enlace nuevo al final de cada cuarto.
open each reply here or paste it below. pass the combined link on.|abre aquí cada respuesta o pega el enlace abajo. pasa el enlace con todas.
this browser can’t remember. keep this tab open and paste replies here.|este navegador no guarda el tablero. deja la pestaña abierta y pega las respuestas aquí.
the starter’s phone drew both sets of digits. the order is in this link.|el teléfono de quien creó el tablero sorteó las dos series de números. el orden va en el enlace.
only the starting browser can draw. it shuffles each side at the draw, after the names are in. send that link to everyone.|solo se puede hacer el sorteo en el navegador donde se creó el tablero. primero van los nombres. al sortear se mezclan los números de cada lado. pasa ese enlace al grupo.
use the final score, including overtime.|anota el marcador final, con la prórroga si la hubo.
use the score at the end of the quarter.|anota el marcador al final del cuarto.
the score changed. check it before you enter yours.|cambió el marcador. revísalo antes de anotar el tuyo.
names · {n}. empty squares · {free}.|nombres · {n}. casillas libres · {free}.
have you opened every reply? after the draw, the names and numbers stay put.|¿ya abriste todas las respuestas? después del sorteo quedan fijos los nombres y los números.
empty squares|casillas libres
the guinea pig keeps them|se las queda el árbitro
deal them out, one each in turn|repartirlas de una en una
draw now|sortear
send this draw to the chat.|manda el sorteo al chat.
as many as you like|las que quieras
same as the first|igual que el primero
same prize for all four|repetir el premio
up to 18 letters per team, please.|hasta 18 letras por equipo, por favor.
give each side a different name.|pon un nombre distinto en cada lado.
up to 24 letters per prize, please.|hasta 24 letras por premio, por favor.
you can also press and hold the picture.|también puedes mantener el dedo sobre la imagen.
that last one was for me.|la última era para mí.
i count every leaf.|cuento hasta la última hoja.
across|arriba
down|izquierda
send or save|compartir
one moment, then try again.|espera un momento y vuelve a intentarlo.
cancel · {n}%|parar · {n}%
no video this time. try the link.|esta vez no salió el video. prueba con el enlace.
the link. use copy, or press and hold|el enlace. toca «copiar» o mantén presionado
use copy or press and hold|toca «copiar» o mantén presionado
show the link|ver el enlace
copy the link|copiar enlace
link copied |enlace copiado 
jo|jo
mabel|mabel
ren|ren
sam|sam
max|max
lee|lee
sol|sol
luz|luz
`
const dict=new Map(copy.trimStart().split('\n').filter(Boolean).map(s=>s.split('|'))),
 L=(s,v={})=>(es&&dict.get(s)||s).replace(/\{(\w+)\}/g,(_,k)=>v[k]),
 quarters=['first quarter','second quarter','third quarter','fourth quarter'].map(x=>L(x)),
 treats=['picks the movie','skips the dishes','the last of the dip','gets the good chair'].map(x=>L(x)),
 pigments=['#ffb897','#acdecd','#ffdf85','#d4c2f0','#9bd9ed','#fac4d5','#d5e894','#efd0ae'],
 str=JSON.stringify,eq=(a,b)=>str(a)===str(b),clean=s=>s.normalize().trim().replace(/\s+/gu,' '),
 good=(s,n)=>typeof s==='string'&&s.length<=n*16&&s===clean(s)&&
 /[^\p{M}\p{C}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&
 !/[\p{Cc}\p{Cs}\p{Bidi_Control}\u200b\u00ad]/u.test(s)&&G.letters(s).length<=n,
 int=(v,n)=>Number.isInteger(v)&&v>=0&&v<=n,
 url=v=>location.origin+'/es/squares/you/#'+G.write(v),
 alphabet='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_',
 row=i=>floor(i/10),col=i=>i%10,coord=i=>'ABCDEFGHIJ'[row(i)]+(col(i)+1)
function random(n){
 let x,m=4294967296-(4294967296%n)
 do{x=crypto.getRandomValues(new Uint32Array(1))[0]}while(x>=m)
 return x%n
}
function shuffle(){
 let a=ten.slice()
 for(let i=9;i;i--){let j=random(i+1);[a[i],a[j]]=[a[j],a[i]]}
 return a.join('')
}
const id=()=>random(4294967296).toString(16).padStart(8,'0')
// Six squares per character. The final character uses only its low four bits.
function pack(a){
 let z=seq(17).fill(0)
 for(let x of a)z[floor(x/6)]|=1<<(x%6)
 return z.map(x=>alphabet[x]).join('')
}
function unpack(s){return all.filter(i=>alphabet.indexOf(s[floor(i/6)])&(1<<(i%6)))}
const order=(p,q)=>p[0]<q[0]?-1:p[0]>q[0]?1:0,
 config=v=>v.slice(0,5),permutation=s=>s.split('').sort().join('')==='0123456789'
function valid(v){
 if(!Array.isArray(v)||v.length!==9)return false
 let [key,a,b,g,k,pp,d,r,o]=v
 if(typeof key!=='string'||!/^[a-f0-9]{16}$/.test(key)||!good(a,18)||!good(b,18)||a.toLowerCase()===b.toLowerCase()||
 !Array.isArray(g)||g.length!==4||!g.every(s=>good(s,24))||!int(k,10)||!int(o,1)||
 !Array.isArray(pp)||!pp.length||pp.length>24||pp[0]?.[0]!=='0')return false
 for(let [i,p] of pp.entries()){
  if(!Array.isArray(p)||p.length!==3||typeof p[0]!=='string'||i&&(!/^[a-f0-9]{8}$/.test(p[0])||order(pp[i-1],p)>=0)||
  !good(p[1],12)||typeof p[2]!=='string'||!/^[\w-]{16}[0-9a-f]$/.test(p[2]))return false
  let n=unpack(p[2]).length
  if(!n||n>(k||100))return false
 }
 if(typeof d!=='string'||!Array.isArray(r)||r.length!==4)return false
 if(d===''){if(!r.every(x=>x===0))return false}
 else if(!/^\d{22}$/.test(d)||!permutation(d.slice(0,10))||!permutation(d.slice(10,20))||
 (+d.slice(20)!==99&&+d.slice(20)>=pp.length)||!r.every(s=>s===0||Array.isArray(s)&&s.length===3&&
 int(s[0],999999999)&&s[0]>0&&int(s[1],9999)&&int(s[2],9999)))return false
 return url([...v.slice(0,6),'0'.repeat(22),four.map(()=>[999999999,9999,9999]),o]).length<4000
}
// Keep the requests even after moving a name. A third link can change a tie.
function merge(a,b){
 if(!eq(config(a),config(b)))throw Error('other')
 if(a[6]||b[6]){
  if(!a[6]||!b[6])return a[6]?a:b
  if(a[6]!==b[6]||!eq(a[5],b[5]))throw Error('other')
  let r=a[7].map((x,i)=>{
   let y=b[7][i]
   if(!x||!y)return x||y
   return x[0]===y[0]?str(x)>str(y)?x:y:x[0]>y[0]?x:y
  })
  return [...a.slice(0,7),r,max(a[8],b[8])]
 }
 let m=new Map
 for(let p of [...a[5],...b[5]]){
  let q=m.get(p[0])
  if(!q)m.set(p[0],p)
  else{
   let both=[...new Set([...unpack(p[2]),...unpack(q[2])])].sort((x,y)=>x-y)
   if(p[1]!==q[1]||both.length>(a[4]||100))throw Error('claim')
   m.set(p[0],[p[0],p[1],pack(both)])
  }
 }
 if(m.size>24)throw Error('full')
 let joined=[...config(a),[...m.values()].sort(order),'',four.map(()=>0),max(a[8],b[8])]
 if(!valid(joined))throw Error('long')
 return joined
}
function conflict(e){
 return L(e.message==='full'?'only 24 names fit. keep both links and check the list.':
  e.message==='claim'?'one name has conflicting picks. keep both links and check the picks.':
  e.message==='long'?'too long together. keep both links.':
  'these are different draws. check which link the group is using.')
}
function resolve(v){
 let pp=v[5],d=v[6],slots=all.map(()=>-1),count=pp.map(()=>0),req=pp.map(p=>unpack(p[2])),
  waiting=[],moves=[],ids=seq(pp.length),names=pp.map((p,i)=>{
   let same=ids.filter(j=>pp[j][1].toLowerCase()===p[1].toLowerCase())
   return p[1]+(same.length>1?' · '+(same.indexOf(i)+1):'')
  })
 function assign(i,j){slots[i]=j;count[j]++}
 // Uncontested squares first. At a tie use the stable order of the claim IDs.
 let rank=j=>parseInt(j?pp[j][0]:v[0].slice(-8),16)
 let claims=all.map(i=>ids.filter(j=>req[j].includes(i)))
 claims.forEach((a,i)=>{if(a.length===1)assign(i,a[0])})
 claims.forEach((a,i)=>{
  if(a.length<2)return
  a.sort((x,y)=>req[x].length-req[y].length||count[x]-count[y]||rank(x)-rank(y)||x-y)
  assign(i,a[0])
  for(let j of a.slice(1))waiting.push([j,i])
 })
 let empty=all.filter(i=>slots[i]<0)
 while(waiting.length&&empty.length){
  waiting.sort(([x,i],[y,j])=>count[x]-count[y]||rank(x)-rank(y)||x-y||i-j)
  let [j,i]=waiting.shift(),distance=k=>(row(k)-row(i))**2+(col(k)-col(i))**2
  empty.sort((a,b)=>distance(a)-distance(b)||a-b)
  let k=empty.shift()
  if(k!==undefined)assign(k,j)
  moves.push([j,i,k,slots[i]])
 }
 for(let [j,i] of waiting)moves.push([j,i,undefined,slots[i]])
 if(d&&+d.slice(20)!==99)empty.sort((a,b)=>a-b).forEach((i,k)=>assign(i,(k+Number(d.slice(20)))%pp.length))
 return {slots,count,names,moves,req,free:slots.filter(j=>j<0).length}
}
const digits=(v,i)=>[v[6][col(i)],v[6][10+row(i)]],
 target=(v,s)=>v[6].slice(0,10).indexOf(String(s[1]%10))+10*v[6].slice(10,20).indexOf(String(s[2]%10)),
 owner=(v,b,i)=>b.slots[i]<0?L(v[6]?'the guinea pig':'empty'):b.names[b.slots[i]],
 pair=(v,i)=>v[6]?L('{x} y {y}',{x:digits(v,i)[0],y:digits(v,i)[1]}):coord(i),
 paintOf=j=>j<0?'#fff7dc':pigments[j%pigments.length],
 short=s=>{let w=s.split(' ');return (w.length>1?G.letters(w[0])[0]+G.letters(w[w.length-1])[0]:G.letters(s).slice(0,2).join(''))}


let c
const ink='#192c37',deep='#10423d',grass='#226e53',mint='#86d99e',
 milk='#fff6d9',gold='#ffbd42',red='#d84932',rust='#a0472c',lime='#c5ef67',
 seed=s=>()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)

function at(x=0,y=0,s=1,r=0,sy=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,sy)}
function back(){c.restore()}
function rect(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(!r){c.fillRect(x,y,w,h);return}
 r=min(w/2,h/2,r);c.beginPath();c.moveTo(x+r,y)
 for(let a of [[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y],[x,y,x+w,y]])c.arcTo(...a,r)
 c.fill()
}
function o(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,tau);c.fill()}
function path(f,d,w){
 let q=new Path2D('M'+d)
 if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(q)}
 else{c.fillStyle=f;c.fill(q)}
}
function l(f,x,y,u,v,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function grad(x,y,u,v,...fs){
 let g=c.createLinearGradient(x,y,u,v)
 fs.forEach((f,j)=>g.addColorStop(j/(fs.length-1),f));return g
}
function paper(w,h=w){let a=el('canvas');a.width=w;a.height=h;return a}
const dust=paper(192)
{
 let g=dust.getContext('2d'),a=g.createImageData(192,192),r=seed(92)
 for(let i=0;i<a.data.length;i+=4){a.data.fill(r()<.52?255:9,i,i+3);a.data[i+3]=r()*24}
 g.putImageData(a,0,0)
}
function paint(g,w,h,fn){
 c=g;let W=g.canvas.width,H=g.canvas.height,s=min(W/w,H/h)
 at();c.lineCap=c.lineJoin='round';rect(deep,0,0,W,H)
 at((W-w*s)/2,(H-h*s)/2,s);c.beginPath();c.rect(0,0,w,h);c.clip()
 fn()
 at(0,0,.5);rect(c.createPattern(dust,'repeat'),0,0,w*2,h*2);back();back();back()
}
function label(s,x,y,n,w,f=milk,italic=false){
 c.font=italic?'italic '+n+'px Georgia,serif':'700 '+n+'px Jost,system-ui,sans-serif'
 c.fillStyle=f;c.textAlign='center';c.direction=G.way(s);c.fillText(s,x,y,w)
}
function field(w,h){
 rect(grad(0,0,0,h,deep,grass,'#3e9864'),0,0,w,h)
 for(let j=0;j<14;j++){
  let x=j*w/13
  if(j%2)rect('#07432e38',x,0,w/13,h)
  l('#fffed733',x,0,x,h,1.4)
  for(let i=0;i<4;i++)rect('#fffad64a',x+i*w/52,h*.56,1.6,11)
 }
 for(let j=0;j<=w/26;j++){
  let x=j*26,y=9+24*sin(x*PI/w)
  l(milk,x,y,x+26,9+24*sin((x+26)*PI/w),1.5)
  at(x,y,1,.15*cos(x*PI/w));path([gold,milk,red,mint][j%4],'1 1H24L12 23Z');back()
 }
}
function leaf(x,y,s,r,n){
 at(x,y,s,r)
 let d='0 55Q-15 43 -25 43Q-42 40 -36 23Q-61 16 -45 -6Q-55 -29 -33 -34Q-29 -58 -7 -45Q10 -67 23 -46Q47 -47 43 -21Q61 -11 45 9Q55 29 32 32Q30 49 9 47Z'
 at();path(ink,d,6);path(lime,d);c.clip(new Path2D('M'+d))
 path('#87c742','-64 -10Q-20 33 60 -18L51 60H-52Z')
 for(let k of [-1,1])for(let j=0;j<3;j++)l('#5caa42',0,j*20-8,k*(36-4*j),j*21-29,3)
 path('#f3ffb9','2 54Q-4 29 -2 -27',4)
 o('#e2f890',0,-4,33,32)
 label(String(n),0,15,55,56,deep)
 back();back()
}
function helmet(x,y,s,r=0){
 at(x,y,s,r)
 o('#082c2ba1',0,48,79,13)
 path(ink,'-69 9C-68 -75 49 -82 62 -12L39 -8L31 42Q-25 73 -69 9')
 path(red,'-64 7C-58 -68 41 -74 58 -14L36 -12L26 39Q-20 65 -64 7')
 path('#ff8757','-56 -6Q-23 -53 39 -32Q-20 -68 -56 -6')
 path(milk,'-32 -48Q4 -65 36 -36L47 -26Q14 -49 -32 -48')
 for(let f of [ink,milk]){
  let w=f===ink?9:4
  path(f,'22 6L78 5Q86 32 64 46L18 37',w)
  path(f,'23 18L78 24M52 6L46 42',w)
 }
 o(ink,8,15,16);o('#aa3327',8,15,10);o(ink,8,15,7)
 o(milk,26,3,5);back()
}
function ref(x,y,z,chew=0,blink=false){
 at(x,y,z)
 o('#051e2e55',-3,93,92,12)
 for(let k of [-1,1])o('#ef9070',k*49,90,23,9)
 let shirt='-49 -4Q-103 3 -98 49L-70 55L-76 85Q-34 103 63 91L68 60L90 52Q92 8 52 0Z'
 at();path(ink,shirt,6);path(milk,shirt);c.clip(new Path2D('M'+shirt))
 for(let j=-5;j<6;j++)path(ink,(j*18)+' 0q-12 44 -3 101',10)
 path('#7b2e3e50','-104 28Q-35 75 94 21V0H-110Z');back()
 path(red,'-41 17L5 82L47 30',6)
 at(2,chew*4,1,.06*chew)
 o(ink,-5,-23,85,66);o('#d47436',-5,-24,82,63)
 path('#ffae56','-80 -34Q-58 -94 0 -82Q-27 -65 -39 2Z')
 path('#763c2c','20 -81Q80 -67 76 -15L35 17L15 -16Z')
 for(let k of [-1,1]){
  at(67*k,-63,k,.32*k,1)
  o(ink,0,0,22,21);o('#9d5639',0,0,19,18);o('#e38970',3,1,12,10)
  path('#8b422d','-5 7Q-3 -8 14 0',3);back()
 }
 path(milk,'-4 -86Q16 -92 23 -79Q4 -42 44 -20Q82 -7 52 24Q16 59 -47 24Q-65 -3 -24 -19Q-2 -34 -4 -86')
 path(milk,'-3 -78L-13 -99L5 -88L18 -101L17 -81')
 for(let k of [-1,1]){
  let x=42*k
  if(blink)path(ink,(x-9)+' -25q9 7 18 0',4)
  else{
   o(ink,x,-26,11,13);o('#060f1e',x+2,-26,8);o('#fff',x+4,-31,3.5);o(milk,x-5,-21,1.5)
  }
  o('#f09372',k*56,-4,11,6,k*.26)
  for(let j=-1;j<=1;j++)l(milk,k*43,j*4+6,k*99,j*14+7,1.4)
 }
 o('#f2cc92',-11,6,17,12);o('#f2cc92',14,6,17,12)
 o(ink,3,13,6,3+6*chew)
 path(ink,'-11 -7Q1 -13 17 -7Q16 1 3 5Q-10 0 -11 -7')
 o('#ff9c82',3,-5,8,3)
 path(ink,'3 3Q-6 18 -18 8M3 3Q9 17 21 8',2.7)
 back()
 at(5,75,.79,.26)
 o(ink,0,-14,10);o(gold,0,-14,6)
 path(ink,'-21 -6L78 -43L84 -19L27 14Q24 54 -13 49Q-50 38 -21 -6')
 path(gold,'-17 -3L74 -38L78 -22L23 12Q19 50 -11 44Q-44 36 -17 -3')
 o('#c07024',-3,19,21);o('#ffda7d',-4,16,19)
 path(ink,'18 -11L44 -20L49 -11L26 -2Z')
 l(milk,52,-25,72,-32,3);back()
 for(let k of [-1,1]){
  o('#99422d',k*74,46,17,13)
  for(let j=-1;j<=1;j++)o('#ffb589',k*74+j*8,48-abs(j)*2,5,8,-k*.2)
 }
 back()
}
function cover(wide){
 let w=wide?800:400,h=wide?420:340
 field(w,h)
 if(wide){
  at(581,198,1,-.048);rect(ink,-201,-104,403,223,16);rect(milk,-200,-111,400,219,16)
  rect(deep,-192,-103,384,203,12)
  label(L('a square'),0,-13,84,342,milk,true);label(L('each'),0,76,107,280,gold,true);back()
  ref(181,222,1.64);helmet(695,349,.91,.1);leaf(372,305,1.26,.27,7)
 }else{
  ref(165,174,1.27);helmet(300,265,1,-.1);leaf(319,113,.94,.29,7)
  for(let k of [-1,0,1])l(milk,331+k*12,181,335+k*17,199,3)
 }
}
function hero(){
 paint($('#cover').getContext('2d'),400,340,()=>cover(false))
 paint($('#pig').getContext('2d'),200,190,()=>ref(100,92,.91))
}
function board(v,b,q=-1){
 let d=v[6],s=v[7][q],hit=s?target(v,s):-1
 rect(milk,0,0,400,500)
 rect(deep,0,0,400,51)
 label(v[1]===L('across')?v[1]:L('arriba · {name}',{name:iso(v[1])}),200,21,18,378)
 label(v[2]===L('down')?v[2]:L('izquierda · {name}',{name:iso(v[2])}),200,42,18,378,gold)
 let u=34
 rect(ink,12,57,376,376,3)
 for(let i of ten){
  label(d?d[i]:String(i+1),64+i*u,81,19,30)
  label(d?d[10+i]:'ABCDEFGHIJ'[i],30,115+i*u,19,30)
 }
 for(let i of all){
  let j=b.slots[i],x=47+col(i)*u,y=92+row(i)*u,
   on=s&&(col(hit)===col(i)||row(hit)===row(i)),f=i===hit?ink:paintOf(j)
  rect(on?red:f,x,y,33,33)
  if(on)rect(f,x+2,y+2,29,29)
  if(j<0){
   if(d)o(i===hit?milk:ink,x+16.5,y+16.5,2.5)
   continue
  }
  let name=owner(v,b,i),lines=G.letters(name).length<=6?[name]:G.fold(name,6,2)
  if(lines.length===1&&G.letters(name).length>7)lines=[G.letters(name).slice(0,6).join(''),G.letters(name).slice(6).join('')]
  lines.forEach((t,k)=>label(t,x+16.5,y+(lines.length===1?21:14+12*k),lines.length===1?12:10.7,30,i===hit?milk:ink))
 }
 if(s){
  label(quarters[q]+' · '+s[1]+' – '+s[2]+' · '+pair(v,hit),200,450,14,372,deep)
  label(owner(v,b,hit),200,474,23,372,red)
  label(v[3][q],200,493,16,372,ink)
 }else four.forEach(j=>label((j+1)+' · '+v[3][j],105+190*(j%2),456+24*floor(j/2),14,181,deep))
}


// A sealed roster is final. Later links may contribute scores, never new squares.
let v,b,mine,selected=new Set(),last=-1,q=0,dirty=false,local=true,job,file,run,raf,away=false,
 ac,muted=false,asked=false
let replacement
const key=()=> 'squares.'+v[0],host=()=>mine==='0'||replacement===v[0]||read(key()+'.host')===true,
 person=()=>v[5].findIndex(p=>p[0]===mine),
 drawn=()=>!!v[6],full=()=>!b.free,limit=()=>v[4]||100,
 room=()=>drawn()||person()<0&&v[5].length>=24?0:max(0,limit()-(b.req[person()]?.length||0)),
 memory=new Map(),
 read=k=>{
  if(memory.has(k)){local=false;return memory.get(k)}
  try{return JSON.parse(localStorage.getItem(k))}catch{local=false}
 },
 store=(k,a)=>{
  try{localStorage.setItem(k,str(a));memory.delete(k)}
  catch{local=false;memory.set(k,a)}
 }
function message(s){set('news',s)}
function issue(s){set('error',s)}
function button(parent,s,f,gold=false){
 let e=el('button');e.type='button';e.textContent=s;e.onclick=f
 if(gold)e.className='gold'
 parent.append(e);return e
}
function para(e,text){
 let p=el('p');p.textContent=text;e.append(p);return p
}
function clear(){
 file=null;info.replaceChildren();box.hidden=true;box.value='';set('film',L('as a video'));set('note','')
}
function alerts(a,h,result){
 let out=[],oldIds=new Set(a[5].map(p=>p[0])),first=result[5].filter(p=>!oldIds.has(p[0]))
 if(first.length)out.push(L('ya en la lista · {names}',{names:first.map(p=>iso(p[1])).join(', ')}))
 if(Boolean(a[6])!==Boolean(h[6])){
  let earlier=a[6]?h:a
  if(earlier[5].some(p=>!result[5].some(r=>p[0]===r[0]&&unpack(p[2]).every(i=>unpack(r[2]).includes(i)))))
   out.push(L('this draw leaves out some picks. check the names with the starter.'))
 }
 if(a[6]&&h[6])a[7].forEach((s,i)=>{
  let t=h[7][i]
  if(s&&t&&(s[1]!==t[1]||s[2]!==t[2]))
   out.push(quarters[i]+' · '+s[1]+'–'+s[2]+' / '+t[1]+'–'+t[2]+'\n'+L('two scores crossed for the same quarter. check the scores and enter the right one.'))
 })
 
 return out.join('\n')
}
function change(v2,msg='',reset=false){
 v=v2;b=resolve(v)
 if(reset){dirty=false;q=four.reduce((j,i)=>(v[7][i][0]||0)>(v[7][j][0]||0)?i:j,0);last=-1;selected.clear()}
 let prior=read(key())
 if(!eq(prior,v)&&!(v[6]&&valid(prior)&&prior[6]&&(prior[6]!==v[6]||!eq(prior[5],v[5]))))store(key(),v)
 // Refresh and back navigation should recover even the first board.
 if(valid(v))try{history.replaceState(history.state,'',location.pathname+location.search+'#'+G.write(v))}catch{}
 let free=room(),before=selected.size
 selected=new Set([...selected].filter(i=>b.slots[i]<0).slice(0,free))
 if(before!==selected.size)msg+='\n'+L('some squares just filled. check your picks.')
 message(msg.trim());issue('');clear();render()
}
function sync(force=false){
 if(!v||job||G.reading()&&!force)return
 let a=read(key())
 if(!valid(a)||eq(a,v)||!eq(config(a),config(v)))return
 let r
 try{r=merge(v,a)}catch(e){message(conflict(e));return false}
 let msg=alerts(v,a,r)
 if(!eq(v,r)||!eq(a,r))change(r,msg||L('the board changed. check it before sending.'),!v[6]&&r[6])
}
function load(){
 job?.abort();stop();$('#sheet').removeAttribute('src')
 document.querySelectorAll('dialog[open]').forEach(d=>d.close())
 local=true;v=null;mine=null;selected.clear();last=-1;dirty=false;clear()
 set('bad','');$('#name').value=''
 if(location.hash||location.pathname.includes('/you'))try{
  let a=G.read()
  if(!valid(a))throw 0
  v=a
 }catch{set('bad',L("part of this link is missing. here's one anyway."))}
 if(v){
  mine=read(key()+'.me')
  let a=read(key()),r=v,msg=''
  if(valid(a)&&!eq(config(v),config(a)))return change(a,L('that’s a different board.'),true)
  if(valid(a)){
   if(!a[6]&&v[6]){
    let incoming=v
    change(a,'',true)
    return reviewDraw(a,incoming)
   }
   try{
    r=merge(a,v);msg=alerts(a,v,r)
    if(!msg&&!eq(r,v))msg=L('i kept the newer squares and scores on this phone.')
   }catch(e){r=a;msg=conflict(e)}
  }
  change(r,msg,true)
 }else render()
}
function notice(){
 let msgs=drawn()?[]:b.moves.map(([j,i,k,w])=>k===undefined?
  L('{name} se quedó con {square}. ya no hay otra libre para {other}.',{name:iso(b.names[w]),square:coord(i),other:iso(b.names[j])}):
  L('{name} se quedó con {square}. pasé a {other} a la casilla {next}.',{name:iso(b.names[w]),square:coord(i),other:iso(b.names[j]),next:coord(k)}))
 if(v[8])msgs.push(L('only 24 names fit. keep both links and check the list.'))
 return msgs
}
function reviewDraw(open,final){
 let before=str(open)
 panel(L('check the draw'),()=>{
  para(I,L('is this the first draw the starter sent? the link can’t verify that.'))
  let missing=open[5].filter(([id,name,bits])=>!final[5].some(p=>
   p[0]===id&&p[1]===name&&unpack(bits).every(i=>unpack(p[2]).includes(i))))
  if(missing.length)para(I,L('casillas distintas o ausentes · {names}',{names:missing.map(p=>iso(p[1])).join(', ')}))
  para(I,resolve(final).names.map(iso).join(', '))
  button(I,L('use this draw'),()=>{
   P.close()
   if(sync(true)===false||str(v)!==before)return message(L('the board changed. check it before sending.'))
   change(final,alerts(open,final,final),true)
  },true)
 })
}
function mergeLink(){
 panel(L('combine links'),()=>{
  para(I,L('paste another link from this board. then send the combined one.'))
  let input=el('textarea');input.rows=3;input.setAttribute('aria-label',L('another link'));I.append(input)
  let note=para(I,'');note.setAttribute('role','alert')
  button(I,L('combine links'),()=>{
   let a,here=location.href,state=history.state
   try{
    let link=new URL(input.value.trim())
    if(!link.hash||link.hash.length>4097)throw 0
    try{history.replaceState(state,'',location.pathname+location.search+link.hash);a=G.read()}
    finally{history.replaceState(state,'',here)}
    if(!valid(a))throw 0
   }catch{note.textContent=L('try a whole link from this board.');return}
   if(!eq(config(v),config(a))){note.textContent=L('that’s a different board.');return}
   if(sync(true)===false){note.textContent=$('#news').textContent;return}
   if(!drawn()&&a[6]){P.close();return reviewDraw(v,a)}
   let r
   try{r=merge(v,a)}catch(e){note.textContent=conflict(e);return}
   let msg=alerts(v,a,r)||L(eq(v,r)?'already here.':'combined. send this link on.')
   P.close();change(r,msg,!v[6]&&r[6]);$('#news').scrollIntoView({block:'center'})
  },true)
 })
}
const nameFor=i=>b.slots[i]<0&&!drawn()&&selected.has(i)?L('your pick'):owner(v,b,i),
 textFor=i=>pair(v,i)+' · '+iso(nameFor(i)),
 active=()=>!dirty&&v[7][q]?target(v,v[7][q]):-1
function grid(){
 let g=$('#grid'),hit=active(),focus=g.contains(document.activeElement)?document.activeElement.dataset.num:null
 g.replaceChildren()
 function head(text,lit=false){
  let h=el('span');h.textContent=text;h.setAttribute('aria-hidden','true')
  if(lit)h.dataset.lit=''
  g.append(h)
 }
 head('·')
 ten.forEach(i=>head(drawn()?v[6][i]:i+1,hit>=0&&col(hit)===i))
 for(let i of all){
  if(!col(i))head(drawn()?v[6][10+row(i)]:'ABCDEFGHIJ'[row(i)],row(hit)===row(i))
  let j=b.slots[i],s=selected.has(i)?'✓':j<0?drawn()?'•':'':short(b.names[j])
  let e=button(g,s,()=>tap(i));e.dataset.num=i;e.dir='auto'
  e.setAttribute('aria-label',textFor(i));e.style.setProperty('--c',paintOf(j))
  if(!drawn()&&j<0&&room())e.setAttribute('aria-pressed',String(selected.has(i)))
  if(hit>=0&&(row(i)===row(hit)||col(i)===col(hit)))e.dataset.lit=''
  if(i===hit)e.dataset.win=''
  if(last===i)e.dataset.last=''
  e.tabIndex=i===(last>=0?last:hit>=0?hit:0)?0:-1
 }
 if(focus!=null)g.querySelector('[data-num="'+focus+'"]')?.focus({preventScroll:true})
 set('tile',last>=0?textFor(last):hit>=0?textFor(hit):drawn()?L('tap a square for the full name.'):L('casillas libres · {n}',{n:b.free}))
}
$('#grid').onkeydown=e=>{
 let d={ArrowRight:1,ArrowLeft:-1,ArrowUp:-10,ArrowDown:10}[e.key]
 if(!d)return
 e.preventDefault()
 let i=Number(e.target.dataset.num)+d
 if(!int(i,99)||abs(d)===1&&row(i)!==row(i-d))return
 let next=$('#grid').querySelector('[data-num="'+i+'"]')
 e.target.tabIndex=-1;delete e.target.dataset.last
 last=i;next.tabIndex=0;next.dataset.last='';next.focus()
 set('tile',textFor(i))
}
function tap(i){
 if(job)return
 last=i;issue('')
 if(!drawn()&&b.slots[i]<0&&room()){
  if(selected.has(i))selected.delete(i)
  else if(selected.size<room())selected.add(i)
  else issue(L('that’s the limit. tap a pick to undo it.'))
 }
 grid();picks()
}
function picks(){
 let n=room(),left=min(n,b.free)-selected.size
 $('#take').hidden=!n||full()
 $('#sign').hidden=person()>=0
 $('#claim').disabled=$('#undo').disabled=!selected.size
 set('guide',L('elegiste {picked} · puedes tomar {left} más',{picked:selected.size,left}))
 $('#post').hidden=!v[5].length
 $('#send').disabled=!!selected.size||dirty
 $('#save').disabled=$('#print').disabled=!v[5].length||dirty
 $('#closeBoard').hidden=!host()||drawn()||!v[5].length
 $('#closeBoard').disabled=!!selected.size
 $('#rescue').hidden=host()||drawn()||!v[5].length||!!selected.size
 set('send',L('send it'))
}
$('#undo').onclick=()=>{selected.clear();last=-1;issue('');grid();picks()}
$('#claim').onclick=()=>{
 let before=selected.size
 if(sync(true)===false)return
 if(!before||before!==selected.size||!room())return
 let j=person(),s=j<0?clean($('#name').value):v[5][j][1]
 if(!good(s,12)){issue(L('a name up to 12 letters, please.'));$('#name').focus();return}
 if(j<0&&v[5].some(p=>p[1].toLowerCase()===s.toLowerCase())){
  issue(L('that name’s here. add an initial?'));$('#name').focus();return
 }
 if(j<0&&mine!=='0'){
  do{mine=id()}while(v[5].some(p=>p[0]===mine))
 }
 let entry=[mine,s,pack([...(b.req[j]||[]),...selected])],
  a=[...config(v),[...v[5].filter(p=>p[0]!==mine),entry].sort(order),'',v[7],v[8]]
 if(!valid(a)){issue(L('a little shorter for the link, please.'));return}
 store(key()+'.me',mine);selected.clear()
 change(a,L('ya estás en el tablero, {name}. manda el enlace al chat.',{name:iso(s)}))
 $('#send').focus({preventScroll:true});$('#post').scrollIntoView({block:'nearest'})
}
function panel(title,build){
 I.replaceChildren();set('what',title);build()
 P.showModal();P.scrollTop=0;$('#what').focus()
}
function showList(big){
 panel(L(big?'big squares':'by name'),()=>{
  if(big){
   para(I,$('#teams').textContent)
   let out=para(I,'');out.setAttribute('role','status')
   let group=el('div');I.append(group)
   for(let i of all){
    let pick=!drawn()&&b.slots[i]<0&&room()
    let f=button(group,'',()=>{
     tap(i);update()
     out.textContent=$('#error').textContent||textFor(i)+' '+($('#take').hidden?'':$('#guide').textContent)
    })
    function update(){
     f.style.backgroundColor=selected.has(i)?gold:paintOf(b.slots[i])
     f.textContent=pick?coord(i)+(selected.has(i)?' ✓':' ○'):textFor(i)
     f.setAttribute('aria-label',textFor(i))
     if(pick)f.setAttribute('aria-pressed',String(selected.has(i)))
    }
    update()
   }
  }else{
   para(I,$('#teams').textContent)
   if(drawn())para(I,L('top digit first. the last digit of each score is what counts.'))
   for(let [j,s] of b.names.entries()){
    let a=all.filter(i=>b.slots[i]===j)
    let text=L('{name} · casillas · {n}',{name:iso(s),n:a.length})
    if(drawn()&&a.length)text+='\n'+L('fíjate si sale {pair}',{pair:pair(v,a.shift())})
    if(a.length)text+='\n'+a.map(i=>pair(v,i)).join(' · ')
    let p=para(I,text)
    p.className='swatch';p.style.setProperty('--c',paintOf(j))
   }
   if(b.free)para(I,owner(v,b,b.slots.indexOf(-1))+' · '+b.free)
  }
 })
}
$('#list').onclick=()=>showList(false)
$('#big').onclick=()=>showList(true)
$('#combine').onclick=mergeLink
$('#rescue').onclick=()=>{
 if(sync(true)===false||host()||drawn()||selected.size)return
 let before=str(v)
 panel(L('start a copy'),()=>{
  para(I,L('only if the starter lost access and nobody has drawn. agree in the chat first. combine every reply before copying. old links won’t join the copy.'))
  para(I,b.names.map(iso).join(' · '))
  button(I,L('start a copy'),()=>{
   P.close()
   if(sync(true)===false||before!==str(v)||drawn()||host())return message(L('the board changed. check it before sending.'))
   do{replacement=id()+v[0].slice(-8)}while(replacement===v[0])
   v=[replacement,...v.slice(1)]
   store(key()+'.host',true)
   if(person()>=0)store(key()+'.me',mine)
   change(v,L('new board. send this copy to everyone.'),true)
   $('#news').scrollIntoView({block:'center'})
  },true)
 })
}


function render(){
 $('#intro').hidden=!!v;$('#game').hidden=$('#new').hidden=!v
 if(!v){hero();return}
 let lock=drawn()
 set('teams',L('arriba · {name}',{name:iso(v[1])})+'   /   '+L('izquierda · {name}',{name:iso(v[2])}))
 set('call',L(lock?'i don’t follow the game. how’s the lettuce?':full()?'all full. i’ll get the helmet.':
  'pick an empty square. i’ve washed the numbers.'))
 if(!lock&&!room()&&!full())set('call',L(person()>=0?'i’m keeping your place.':'all 24 names are in.'))
 if(!lock&&full()&&!host())set('call',L('all full. the starter can draw now.'))
 $('#end').hidden=$('#again').hidden=F.hidden=!lock
 $('#combine').hidden=!v[5].length
 let step=lock?'enter the scores yourself. send the new link after each quarter.':
  !v[5].length?'take your squares first. then send the link.':
  host()?'open every reply here or paste it in combine links. send the combined board for a name check before drawing.':
  'send your link back to the starter. check your squares on the combined board.'
 set('steps',L(step)+(local?'':'\n'+L('this browser can’t remember. keep this tab open and paste replies here.')))
 set('fair',L(lock?'this link carries the draw. replay shows the same numbers. use the starter’s first draw in the chat.':
  'no draw until you tap draw now. it shuffles 0 to 9 once across and once down. links can be edited. use the starter’s first draw in the chat.'))
 $('#prizes').replaceChildren()
 four.forEach(j=>para($('#prizes'),quarters[j]+' · '+iso(v[3][j])))
 let msgs=notice(),news=$('#news')
 if(!lock&&b.moves.length)news.append('\n'+L('same pick? fewer requests come first, then fewer squares, then a fixed random order. we look nearby for a free square. new replies can move it again.'))
 if(msgs.length<=3)message([news.textContent,...msgs].filter(Boolean).join('\n'))
 else{
  let d=el('details'),t=el('summary');t.textContent=L('cruces · {n}',{n:msgs.length})
  d.append(t);para(d,msgs.join('\n'));news.append(d)
 }
 if(lock)scoreUI()
 grid();picks();hero();$('#sheet').removeAttribute('src')
}
function scoreUI(){
 let s=dirty?0:v[7][q],nav=$('nav')
 nav.replaceChildren()
 four.forEach(i=>{
  let z=v[7][i],text=String(i+1)+(z?' · '+z[1]+'–'+z[2]:'')
  let k=button(nav,text,()=>{
   if(q===i)return
   q=i;last=-1;dirty=false;clear();scoreUI();grid();picks();$('#sheet').removeAttribute('src');nav.children[i].focus({preventScroll:true})
  })
  k.setAttribute('aria-pressed',String(q===i));k.setAttribute('aria-label',quarters[i]+(z?' · '+z[1]+' – '+z[2]:''))
 })
 set('a',v[1]);set('b',v[2])
 if(!dirty){$('#x').value=s?s[1]:'';$('#y').value=s?s[2]:''}
 let result=$('#result')
 result.textContent=quarters[q]+(s?' · '+pair(v,target(v,s)):'')
 if(s){
  let star=el('strong');star.dir='auto';star.textContent=owner(v,b,target(v,s));result.append(star)
 }
 result.append('\n'+iso(v[3][q]))
 set('manual',L(q===3?'use the final score, including overtime.':'use the score at the end of the quarter.'))
}
let editing
$('#score').oninput=()=>{
 if(!dirty)editing=v[7][q]
  dirty=true;clear();picks()
  $('#result').textContent=quarters[q]+'\n'+iso(v[3][q])
  last=-1;grid()
}
$('#score').onsubmit=e=>{
 e.preventDefault()
 let x=Number($('#x').value),y=Number($('#y').value),before=dirty?editing:v[7][q]
 if(!int(x,9999)||!int(y,9999))return
 if(sync(true)===false)return
 if(!eq(before,v[7][q])){
  editing=v[7][q]
  message(L('the score changed. check it before you enter yours.')+' '+editing[1]+'–'+editing[2])
  $('#news').scrollIntoView({block:'nearest'});return
 }
 let r=v[7].slice()
 r[q]=[min(999999999,max(...r.map(s=>s[0]||0))+1),x,y]
 last=-1;dirty=false;change([...v.slice(0,7),r,v[8]])
 listen();play(1);$('#result').scrollIntoView({block:'center'})
}
$('#closeBoard').onclick=()=>{
 if(sync(true)===false)return
 if(!host()||drawn()||!v[5].length||selected.size)return
 let snapshot=str(v)
 panel(L('draw the numbers'),()=>{
  para(I,L('nombres · {n}. casillas libres · {free}.',{n:b.names.length,free:b.free}))
  para(I,b.names.map((s,i)=>iso(s)+' × '+b.count[i]).join(', '))
  if(b.count.includes(0))para(I,L('someone has no square. check the list before drawing.'))
  if(b.free)para(I,L('dealing starts at a random name and takes turns. these extras can go over the pick limit.'))
  para(I,L('have you opened every reply? after the draw, the names and numbers stay put.'))
  let menu=el('select')
  if(b.free){
   let label=el('label');label.textContent=L('empty squares')
   menu.add(new Option(L('the guinea pig keeps them'),'pig'))
   menu.add(new Option(L('deal them out, one each in turn'),'deal'))
   label.append(menu);I.append(label)
  }
  let ok=button(I,L('draw now'),()=>{
   if(sync(true)===false){P.close();return}
   if(snapshot!==str(v)){P.close();message(L('the board changed. check it before sending.'));return}
   let start=menu.value==='deal'?random(v[5].length):99
   let d=shuffle()+shuffle()+String(start).padStart(2,'0')
   P.close();change([...v.slice(0,6),d,v[7],v[8]],L('send this draw to the chat.'),true)
   ceremony(v)
  },true);ok.id='confirm'
 })
}
function maker(){
 set('firstStep',L('up to 24 names. keep this browser until you draw. take your squares first, then send the link.'))
 set('problem','');M.showModal();M.scrollTop=0
}
$('#new').onclick=$('#start').onclick=maker
for(let k of [...ten.map(i=>i+1),0])$('#cap').add(new Option(k||L('as many as you like'),k))
$('#cap').value='4'
four.forEach(i=>{
 let label=el('label'),e=el('input');label.textContent=quarters[i];e.id='prize'+i;e.dir='auto'
 if(i)e.placeholder=L('same as the first')
 else e.value=treats[0]
 e.required=!i;label.append(e);$('#four').append(label)
})
button($('#four'),L('same prize for all four'),()=>{
 for(let i of [1,2,3])$('#prize'+i).value=$('#prize0').value
})
$('#create').onsubmit=e=>{
 e.preventDefault()
 function warn(id,s){set('problem',L(s));$('#'+id).focus()}
 let a=clean($('#top').value),h=clean($('#side').value),g=[]
 if(!good(a,18)||!good(h,18))return warn(good(a,18)?'side':'top','up to 18 letters per team, please.')
 if(a.toLowerCase()===h.toLowerCase())return warn('side','give each side a different name.')
 for(let i of four){
  let s=clean($('#prize'+i).value)||g[0]
  if(!good(s,24))return warn('prize'+i,'up to 24 letters per prize, please.')
  g.push(s)
 }
 M.close();mine='0';local=true;selected.clear();last=-1;q=0;dirty=false;$('#name').value=''
 v=[id()+id(),a,h,g,+$('#cap').value,[],'',four.map(()=>0),0]
 set('problem','');set('bad','');message('');clear();issue('')
 b=resolve(v);store(key()+'.me',mine);render()
 window.scrollTo(0,0);$('#teams').focus({preventScroll:true})
}
for(let dialog of [P,M,D]){
 G.fit(dialog);dialog.querySelector('.back').onclick=()=>dialog.close()
 dialog.onclose=()=>{
  if(dialog.open)return
  if(dialog===D){stop();$('#new').before($('#sound'))}
  sync()
 }
}
$('#send').onclick=()=>{
 let before=str(v)
 if(sync(true)===false||before!==str(v)){
  $('#news').scrollIntoView({block:'center'})
  return
 }
 if(valid(v)&&!dirty&&!selected.size)G.send(url(v),{info,box})
}
// Render the large sheet only when requested, with a line to write on for each quarter.
function snapshot(){
 if(!v||!v[5].length)return
 let sheet=$('#sheet')
 if(sheet.hasAttribute('src'))return
 let page=paper(2400,3300)
 c=page.getContext('2d');at(0,0,6);c.lineCap=c.lineJoin='round'
 board(v,b,q)
 rect(milk,0,434,400,116)
 for(let i of four){
  let y=455+i*27,s=v[7][i]
  l('#cdb89a',14,y+5,386,y+5)
  label(String(i+1),23,y,14,17,deep)
  label(v[3][i],118,y,13,161,ink)
  if(s){
   label(s[1]+' – '+s[2],245,y,13,75,deep)
   label(owner(v,b,target(v,s)),337,y,14,97,red)
  }
 }
 back();sheet.src=page.toDataURL('image/png')
}
addEventListener('beforeprint',snapshot)
function download(f){
 let a=el('a');a.download=f.name;a.href=URL.createObjectURL(f);document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 download(f)
}
$('#save').onclick=()=>{
 snapshot();let src=$('#sheet').src
 if(!src)return
 let bytes=Uint8Array.from(atob(src.split(',')[1]),x=>x.charCodeAt(0))
 share(new File([bytes],'squares.png',{type:'image/png'}))
 panel(L('save picture'),()=>{
  para(I,L('you can also press and hold the picture.'))
  let image=el('img');image.src=src;image.alt=$('#teams').textContent;I.append(image)
 })
}
$('#print').onclick=async()=>{snapshot();try{await $('#sheet').decode()}catch{}window.print()}


// Two shuffles, two rows of leaves. The film never calls the random generator.
const seconds=16
function frame(g,t,a,layout){
 paint(g,400,500,()=>{
  if(t>=10.8){board(a,layout);return}
  field(400,500)
  for(let j of [0,1]){
   let y=84+j*71
   rect(deep,9,y-23,382,69,9)
   label(a[1+j],200,y-4,17,352)
   for(let i of ten){
    let n=i+j*10
    if(t>=.29+n*.406+.61)leaf(38+36*i,y+22,.337,.045*sin(n),a[6][n])
    else o('#082d2d',38+36*i,y+22,12)
   }
  }
  let eat=K((t-8.72)/1.68),bite=abs(sin(eat*12.566))
  ref(246,336,1.26,bite,t>9&&bite>.76)
  helmet(94,391,1.02+.036*sin(t*15)*(t<8.72),-.13)
  for(let n=0;n<20;n++){
   let u=(t-.29-n*.406)/.61
   if(u<0||u>=1)continue
   let z=E(u)
   leaf(94+(38+36*(n%10)-94)*z,365+(106+71*floor(n/10)-365)*z-60*sin(u*PI),.34+.56*sin(u*PI),.6*sin(u*6),a[6][n])
  }
  if(t>8.5&&eat<1){
   let z=E(eat*2)
   leaf(96+150*z,339+55*sin(z*PI)+16*z,(.83-.64*easeBite(eat))*(1-.12*bite),-.6+z,'')
  }
  label(L(t>8.5?'that last one was for me.':'i count every leaf.'),200,482,21,376,milk,true)
 })
}
function easeBite(u){return floor(u*6)/6}
function wave(k){
 let a=new Float32Array(k?9100:5200),r=seed(92)
 for(let i=0;i<a.length;i++){
  let t=i/48000,u=i/a.length
  a[i]=min(1,i/230,(a.length-i)/550)*(k===1?
   .14*sin(2*PI*1760*t+sin(112*t)*.94)+.035*sin(2*PI*1915*t):
   k===2?(r()-.5)*.32*abs(sin(t*73))*exp(-t*8):
   (.16*sin(2*PI*395*t)+.24*(r()-.5))*exp(-u*5))
 }
 return a
}
const sounds=[0,1,2].map(wave),cues=[...seq(20).map(j=>[.90+.406*j,0]),[9.18,2],[9.59,2],[10,2],[10.8,1]]
const louder=(b,k)=>{for(let c=0;c<b.numberOfChannels;c++){let x=b.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=Math.max(-.95,Math.min(.95,x[i]*k))}return b}
function soundtrack(){
 let b=new AudioBuffer({numberOfChannels:1,length:seconds*48000,sampleRate:48000})
 for(let [s,k] of cues)b.getChannelData(0).set(sounds[k],round(s*48000))
 return b
}
function hush(){G.close(ac);ac=null;G.loud(false)}
function sound(retry=false){
 set('sound',L(muted?'sound off':retry?'retry sound':'sound on'))
 $('#sound').setAttribute('aria-pressed',String(!muted&&!retry))
}
function listen(){
 if(muted||away||ac?.state==='running')return
 hush()
 try{
  if(asked)G.loud(true)
  let a=ac=new (window.AudioContext||window.webkitAudioContext)()
  function check(){if(ac===a){let fail=a.state!=='running';if(fail)hush();sound(fail)}}
  a.resume().then(check,check);setTimeout(check,850)
  a.onstatechange=()=>{if(['closed','interrupted'].includes(a.state))check()}
 }catch{hush();sound(true)}
}
function play(k){
 if(!ac||muted||away)return
 try{
  let x=ac.createBufferSource();x.buffer=ac.createBuffer(1,sounds[k].length,48000)
  x.buffer.getChannelData(0).set(sounds[k]);x.connect(ac.destination);x.start()
 }catch{hush();sound(true)}
}
$('#sound').onclick=()=>{
 muted=$('#sound').getAttribute('aria-pressed')==='true'
 asked=!muted;hush();sound()
 if(!muted){listen();play(0)}
}
function stop(){cancelAnimationFrame(raf);run=null;hush()}
function ceremony(a){
 D.append($('#sound'))
 listen();run={a,layout:resolve(a),start:now(),prev:0}
 D.showModal();D.scrollTop=0;tick()
}
function tick(){
 if(!run||away)return
 let {a,layout,start,prev}=run,t=calm.matches?seconds:now()-start
 frame($('#stage').getContext('2d'),t,a,layout)
 if(!calm.matches)for(let [time,k] of cues)if(time>prev&&time<=t)play(k)
 if(!prev||prev<8.5&&t>=8.5||prev<10.8&&t>=10.8)
  set('caption',t>=10.8?iso(a[1])+' · '+a[6].slice(0,10).split('').join(' ')+'\n'+iso(a[2])+' · '+a[6].slice(10,20).split('').join(' '):
   L(t>8.5?'that last one was for me.':'i count every leaf.'))
 run.prev=t
 if(t<10.8)raf=requestAnimationFrame(tick)
}
function example(){
 return ['0000000000000000',L('across'),L('down'),treats,0,['jo','mabel','ren','sam','max','lee','sol','luz'].map((s,i)=>
 [i?String(i).padStart(8,'0'):'0',s,pack(all.filter(n=>(n*3+row(n)*5+n%3)%8===i))]),'7093168452831564902799',[0,0,0,0],0]
}
$('#example').onclick=()=>ceremony(example())
$('#again').onclick=()=>ceremony(v)
G.nap(()=>{away=true;cancelAnimationFrame(raf);hush();job?.abort()},gap=>{
 away=false
 if(run){
  run.start+=gap
  if(!muted&&run.prev<10.8)sound(true)
  tick()
 }else sync()
})
addEventListener('storage',e=>{if(v&&e.key===key())sync()})
addEventListener('hashchange',load)
if(es){
 for(let x of document.querySelectorAll('a,button,h1,h2,span,p,summary'))
  if(dict.has(x.textContent))x.textContent=L(x.textContent)
 for(let x of document.querySelectorAll('[aria-label]'))x.setAttribute('aria-label',L(x.getAttribute('aria-label')))
 $('#sheet').alt=L('the board')
 new MutationObserver(()=>{
  for(let e of [info,...info.querySelectorAll('button')])for(let t of e.childNodes)
   if(t.nodeType===3&&dict.has(t.data))t.data=L(t.data)
  if(!box.hidden)box.setAttribute('aria-label',L('the link. use copy, or press and hold'))
 }).observe(info,{childList:true,subtree:true})
}
const spec={width:864,height:1080,fps:30,bitrate:4500000}
let movie,withAudio
F.onclick=async()=>{
 if(job){job.abort();return}
 if(file)return share(file)
 if(!drawn())return
 if(dirty)return
 clear();hush()
 let token=job=new AbortController(),controls=Array.from(document.querySelectorAll('button:not(#film),input')).filter(e=>!e.disabled)
 let a=v,layout=b,onProgress=p=>{if(!token.signal.aborted)set('film',L('parar · {n}%',{n:round(p*100)}))}
 controls.forEach(x=>x.disabled=true);onProgress(0)
 try{
  if(!movie){
   let m=await import('/weightless/movie.js')
   let plan=await m.canFilm({...spec,sound:{sampleRate:48000,numberOfChannels:1}})
   let audio=plan.ok
   if(!audio)plan=await m.canFilm({...spec,sound:false})
   if(!plan.ok)throw 0
   await document.fonts?.ready
   if(token.signal.aborted)return
   movie=m;withAudio=audio
   if(plan.how!=='fast'){info.textContent=L('tap again to record.');return}
  }
  let out=await movie.film({...spec,sound:withAudio?louder(soundtrack(),2.2):null,seconds,signal:token.signal,onProgress,draw:(g,t)=>frame(g,t,a,layout)})
  if(!token.signal.aborted){
   file=new File([out.blob],'squares.mp4',{type:'video/mp4'})
   if(!withAudio)info.textContent=L('silent video')
  }
 }catch{if(!token.signal.aborted)info.textContent=L('no video this time. try the link.')}
 finally{job=null;controls.forEach(x=>x.disabled=false);set('film',L(file?'send or save':'as a video'));sync()}
}
load()
Promise.all([400,600,700].map(w=>document.fonts?.load(w+' 22px Jost'))).then(()=>{
 hero();$('#sheet').removeAttribute('src')
},()=>{})
window.SQUARES={seconds,draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)paint(ctx,800,420,()=>cover(true))
 else{
  let a=v&&drawn()?v:example()
  frame(ctx,t,a,resolve(a))
 }
}}
})()
