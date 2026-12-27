/* How we met, both versions. One of the two answers five small questions; the other answers the same five without seeing; then both are played side by side in a paper theater, with a goose who was there for the official version, which is both. The last thing said is what each of them thought. Nobody’s version is ever wrong, there’s no score, and it never says what the two of them are to each other. “not a good day, actually” is an answer, and then nobody makes a joke: pointcast.xyz/howwemet/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#theatre'),W=$('#work'),I=$('#status'),B=$('#link'),F=$('#film'),S=$('#sound'),
 home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),seconds=18,
 {sin,cos,PI,min,max,round,floor,abs,pow,exp}=Math,T=2*PI,K=t=>max(0,min(1,t)),E=t=>K(t)**2*(3-2*K(t)),
 step=(a,b,t)=>E((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u,wrap=(a,b)=>(a%b+b)%b,
 now=()=>performance.now()/1000,iso=s=>'\u2068'+s+'\u2069'
let lang=home
const table=`
home pointcast|pointcast
title how we met. (my version)|cómo nos conocimos. (mi versión)
short how we met.|cómo nos conocimos.
house two tellings. five little questions. one goose who was there.|dos versiones. cinco preguntas. y una gansa que estuvo ahí.
start tell my version|contar la mía
sample see a rehearsal|ver el ensayo
cast who plays us?|¿quién nos interpreta?
me me|yo
you the other one|la otra persona
players the cast|el reparto
a0 bear|oso
a1 heron|garza
a2 rabbit|conejo
a3 fox|zorro
a4 badger|tejón
a5 mouse|ratón
a6 frog|rana
a7 cat|gato
a8 elephant|elefante
a9 owl|búho
ask first question|empezar
back go back|volver
next next question|siguiente
part question {n} of {total}|pregunta {n} de {total}
q0 where was it?|¿dónde fue?
q1 what was the weather doing?|¿qué hacía el cielo?
q2 who spoke first, and what did they say?|¿quién habló primero y qué dijo?
q3 what did the other one have with them?|¿qué llevaba la otra persona?
q4 and what did you think?|¿y tú qué pensaste?
p00 at a bus stop|en la parada
p01 in a comment section|en los comentarios
p02 in somebody’s kitchen|en una cocina ajena
p03 at the very back of the line|hasta el final de la fila
p04 not a good day, actually|no fue un buen día
p10 pouring rain|un aguacero
p11 blazing sunshine|un sol tremendo
p12 the wind took a hat|se voló un sombrero
p13 we were indoors|había techo
p14 we had two different skies|cada quien tenía su cielo
p20 is somebody sitting here?|¿está libre este lugar?
p21 that's my soup.|es mi sopa.
p22 you dropped this.|se te cayó esto.
p23 can you hear me now?|¿ya me escuchas?
p24 is this the end of the line?|¿aquí acaba la fila?
p30 a bowl of soup|una sopa
p31 a tall ladder|una escalera
p32 somebody else’s coat|el abrigo ajeno
p33 a very small dog|un perrito
p34 one more chair|otra silla
p40 i hope the bus takes ages.|ojalá tarde en llegar el bus.
p41 i’ll sit here.|aquí me quedo.
p42 i hope we get to do this again.|ojalá se repita.
p43 i already had something to tell you.|ya tenía algo que contarte.
p44 i should have asked your name.|debí preguntarte cómo te llamabas.
forgot i honestly don't remember|la verdad, no me acuerdo
any or your own · up to 40 letters|o a tu manera · hasta 40 letras
both both of us|a la vez
unsure not sure|no sé
who who went first?|¿quién empezó?
soft a quiet telling|sin bromas
required pick one or write a line.|elige una opción o escribe algo.
long up to 40 letters, please.|hasta 40 letras, por favor.
need pick who spoke or tap “not sure”.|elige quién habló o toca «no sé».
length it’s too much for one link. try a shorter line.|no cabe en un enlace. prueba con una frase más corta.
seal fold mine up|doblar
ready my version.|mi versión.
invite send this to the other actor. the curtain goes up when they finish.|mándaselo a quien comparte el escenario contigo. al terminar, se abre el telón.
honor it’s on the honor system. anyone with the link can read what’s folded inside.|es cuestión de confianza. quien tenga el enlace puede leer lo que va dentro.
wait they've told theirs. now you. no peeking.|ya está la otra versión. te toca. sin espiar.
shoes one curtain is down. a pair of shoes taps underneath it.|un telón cerrado. debajo, un par de zapatos marca el compás.
thePair on both stages, {a} and {b}.|en ambos escenarios, {a} y {b}.
castLabel you play {a}.|tú haces de {a}.
cue up with both curtains|abrir los telones
edit change my answers|editar
send send it|enviar
return send the play back|enviar la obra
public anyone with this link can read both tellings.|quien tenga este enlace puede leer las dos versiones.
film as a video|en video
filmNote the video shows your answers. send the link for a turn behind the curtain.|el video muestra tus respuestas. manda el enlace para que la otra persona pueda contar su versión.
again play again|repetir
another start another|otra obra
pause pause|pausa
resume keep going|seguir
step next scene|siguiente
prev previous scene|anterior
view read the play|leer la obra
mine read my version|leer la mía
close close|salir
off sound off|sin audio
on sound on|sonido
retry retry sound|reintentar
broken part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
theater two paper stages, one warm, one cool. a goose has a program and a bag of peanuts.|dos escenarios de papel, uno cálido y otro azul. una gansa tiene un programa y una bolsa de cacahuates.
opening four shoes tap. both velvet curtains rise at once.|cuatro zapatos marcan el compás. los dos telones de terciopelo se alzan a la vez.
tennis one row of heads turns left, then right, then left.|toda una fila de cabezas mira a la izquierda, a la derecha y de nuevo a la izquierda.
hats the audience takes off its hats.|el público se quita los sombreros.
rain a mouse rocks a frame of rain threads.|un ratón mece un marco con hilos de lluvia.
sun the sun comes up on a stick.|el sol sube en una varita.
down the wall slides down a little.|la pared baja un poquito.
peek the actors lean around the wall to see each other.|se asoman por los lados de la pared para verse.
giggle the biggest laugh of the evening. the goose nearly drops a peanut.|la mayor carcajada de la función. a la gansa casi se le cae un cacahuate.
stand the goose sets down a peanut and stands up.|la gansa deja un cacahuate y se pone de pie.
low the footlights fade. one thought, then the other.|bajan las luces. un pensamiento y luego el otro.
says {a} · {s}|{a} · {s}
left left · {s}|izquierda · {s}
right right · {s}|derecha · {s}
role0 the bear|el oso
role1 the heron|la garza
role2 the rabbit|el conejo
role3 the fox|el zorro
role4 the badger|el tejón
role5 the mouse|el ratón
role6 the frog|la rana
role7 the cat|el gato
role8 the elephant|el elefante
role9 the owl|el búho
thought {a} thought|pensó {a}
where the setting|el lugar
weather the weather|el cielo
speech the first words|las primeras palabras
carried what the other one had with them|lo que llevaba la otra persona
witness and the goose? she was there.|¿y la gansa? ella estuvo ahí.
official the official version|la versión oficial
ladder i had to climb the ladder to see what was in the soup.|tuve que subir la escalera para ver qué traía la sopa.
rainSun one wing got wet. the other got a tan.|se me mojó un ala. la otra se me bronceó.
bus i let three buses go by. i wanted to see what happened.|dejé pasar tres autobuses. quería ver qué pasaba.
dog the dog was a witness too. that cost me two biscuits.|el perro también fue testigo. me cobró dos galletas.
online i was typing too. it takes a while with a beak.|yo también estaba escribiendo. con el pico me tardo.
chair i sat on the extra chair. that squeak was the chair.|me senté en la otra silla. el chirrido fue de la silla.
first you both spoke first. i came in a close third.|cada quien habló primero. yo también, pero un poco después.
wet i shook myself dry. i owe the front row an apology.|me sacudí para secarme. le debo una disculpa a la primera fila.
place i could find the place again. i left a feather there.|sé volver. dejé una pluma para marcar el sitio.
echo even the echo knew its lines.|hasta el eco se sabía su papel.
wind if anyone finds a hat with two holes for feathers, it’s mine.|si ven un sombrero con dos agujeros para las plumas, es mío.
notes i took notes. then i wrapped the peanuts in them.|tomé apuntes. luego envolví los cacahuates en la hoja.
ink i signed both versions, one with each foot.|firmé las dos versiones, una con cada pata.
memory you can leave the gaps. i kept both programs.|no hace falta acordarse de todo. guardé los dos programas.
quietHere i kept both versions safe under my wing.|guardé las dos versiones bajo el ala.
verdict both versions are official.|las dos versiones son oficiales.
asMe me · {a}|yo · {a}
g10 it was quiet|sin ruido
g11 a little light in the window|un poco de luz en la ventana
g12 i wasn’t looking up|no miré al cielo
g20 hello.|hola.
g21 i’m right here.|aquí estoy.
g22 would you like a seat?|¿quieres sentarte?
g30 a folded piece of paper|un papel doblado
g31 a sweater|un suéter
g32 nothing|nada
g40 i remember that voice.|recuerdo esa voz.
g41 i’m glad you were there.|qué bueno que estabas ahí.
g42 i didn’t have words yet.|todavía no sabía qué decir.
thoughts the last two lines are yours.|las dos últimas frases son suyas.
soloEnd i’m saving a seat.|guardo un lugar.
save send or save|compartir
tap tap to record|grabar
cancelFilm cancel · {n}%|parar · {n}%
fail no video this time. try the link.|no salió el video. prueba con el enlace.
loading the film is getting ready. tap again in a moment.|se está preparando el video. toca otra vez en un momento.
nothing nothing saved? open this page in your browser.|¿no se guardó? abre esta página en tu navegador.
mp4 howwemet.mp4|elencuentro.mp4
webm howwemet.webm|elencuentro.webm
show show the link|ver enlace
copyIt copy the link|copiar enlace
instruction use copy or press and hold|toca copiar o mantén presionado
copied link copied |enlace copiado 
copy copy link|copiar
manual the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
`.slice(1,-1).split('\n').map(row=>{let i=row.indexOf(' ');return [row.slice(0,i),row.slice(i+1).split('|')]}),
 dict=new Map(table),tr=(l,k,v={})=>dict.get(k)[l].replace(/\{(\w+)\}/g,(_,p)=>v[p]),L=(k,v)=>tr(lang,k,v)
const clean=s=>s.normalize().trim().replace(/\s+/gu,' '),
 integer=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b,
 good=s=>typeof s==='string'&&s.length<=2048&&s===clean(s)&&G.letters(s).length<=40&&
 (!s||/[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s))&&
 !/[\p{Cc}\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff\ud800-\udfff]/u.test(s)
// [format, language, first actor, second actor, first account, optional second account]
// Each account is [place, sky, [speaker, words], prop, thought, quiet bit].
// Speaker numbers are stage identities, including when the other player answers.
const arr=(v,n)=>Array.isArray(v)&&v.length===n
function valid(x){
 if(!arr(x,5)&&!arr(x,6))return false
 let [v,l,a,b]=x
 if(v!==1||!integer(l,0,1)||!integer(a,0,9)||!integer(b,0,9)||a===b)return false
 for(let r of x.slice(4)){
  if(!arr(r,6)||!integer(r[5],0,1)||!arr(r[2],2)||!integer(r[2][0],0,3))return false
  if(![r[0],r[1],r[2][1],r[3],r[4]].every(s=>s&&good(s)))return false
 }
 return G.write(x).length<=4000
}
const sample=l=>{
 let p=k=>tr(l,'p'+k)
 return [1,l,0,1,[p('00'),p(10),[0,p(20)],p(30),p(40),0],[p('00'),p(11),[1,p(21)],p(31),p(41),0]]
}
const key=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/gu,' ').replace(/[?!.,¿¡。！？，…“”«»]/gu,'').trim()||s,
 same=(a,b)=>key(a)===key(b),
 forgotten=s=>/^(?:i (?:honestly )?(?:don['’]?t|can['’]?t) remember|(?:la verdad )?no (?:me acuerdo|lo recuerdo|recuerdo))$/.test(key(s)),
 raw=(a,n)=>n===2?a[n][1]:a[n],
 alike=(a,b,n)=>!!b&&same(raw(a,n),raw(b,n))&&(n!==2||a[2][0]===b[2][0]),
 match=(s,k)=>dict.get(k).some(t=>same(t,s))
function quiet(a){
 let s=a.slice(0,5).map((v,n)=>raw(a,n)).join(' ').toLowerCase().normalize('NFKD').replace(/[\p{M}\p{Cf}]/gu,'')
 return !!a[5]||match(a[0],'p04')||/\b(?:hospital\w*|icu|hospice|funeral\w*|mourn\w*|grief|bereave\w*|cemeter\w*|dying|died|death|loss|memorial|cancer|clinic\w*|bad (?:year|day)|awful|hard (?:day|year)|terrible|worst|not a good|rough (?:day|year)|urgencias|uci|velorio|velatorio|sepelio|panteon|tanatorio|cementerio|entierro|duelo|muerte|murio|fallec\w*|pesim\w*|triste\w*|mal (?:dia|ano)|no fue un buen|(?:ano|dia) (?:dificil|malo|duro)|dolor)\b|병원|장례|مستشفى|جنازة|🏥|🕯|💔|😭/u.test(s)
}
function kind(s,n){
 if(forgotten(s))return -2
 for(let j=0;j<5;j++)if(match(s,'p'+n+j))return j
 let a=key(s).normalize('NFD').replace(/\p{M}/gu,'')
 if(n===0&&/\b(online|chat|internet|comentarios|foro|forum)\b/.test(a))return 1
 if(n===1){
  if(/\b(?:no|sin|not|never|nunca|wasn.t|didn.t)\b/.test(a))return -1
  if(/\b(pouring|rain|rained|raining|rainy|drizzle|lluvia|llov\w*|aguacero|chispeaba)\b/.test(a))return 0
  if(/\b(sun|sunny|sunshine|soleado|sol|calor)\b/.test(a))return 1
  if(/\b(wind|windy|viento|aire)\b/.test(a))return 2
 }
 if(n===3){
  if(/\b(?:nothing|none|empty handed|empty-handed|nada|las manos vacias|sin nada)\b/.test(a))return -2
  if(/\b(?:not|no|without|sin|neither|ni|hot dogs?|perros? calientes?)\b/.test(a))return -1
  for(let [i,r] of [/\b(soup|sopa|caldo)\b/,/\b(ladder|escalera)\b/,/\b(coat|abrigo)\b/,/\b(dog|perrito|perro|puppy)\b/,/\b(chair|silla)\b/].entries())if(r.test(a))return i
 }
 return -1
}
function script(x){
 let [,l,a,b,A,B]=x,T=(k,v)=>tr(l,k,v),cast=[T('a'+a),T('a'+b),T('both'),T('unsure')]
 let list=B?[A,B]:[A],soft=list.some(quiet),skipSky=list.some(r=>match(r[0],'p04'))
 let eq=Array.from({length:4},(_,i)=>!(i===1&&skipSky)&&!forgotten(raw(A,i))&&alike(A,B,i))
 let weather=list.map(q=>soft?-1:kind(q[1],1)),prop=list.map(q=>kind(q[3],3))
 let missing=list.some(r=>[0,1,2,3,4].some(i=>!(i===1&&skipSky)&&forgotten(raw(r,i))))
 let laughs=false
 let line=(r,n)=>n===2&&!forgotten(raw(r,n))?T('says',{a:cast[r[2][0]],s:iso(raw(r,n))}):raw(r,n)
 let beats=[],dur=0
 function beat(id,label,lines,narr='',len=0){
  let letters=lines.reduce((total,s)=>total+G.letters(s).length,0)
  let d=len||max(3.1,1.8+letters*.082+(lines.length===2?.65:0))
  beats.push({id,label,lines,narr,start:dur,d});dur+=d
 }
 let roles=[a,b].map(i=>T('role'+i))
 let castText=T('thePair',{a:roles[0],b:roles[1]})
 beat(-1,T('short'),[],T('opening')+' '+T('theater'),2.25)
 for(let j=0;j<4;j++){
  if(j===1&&skipSky)continue
  let narr=[]
  if(!j)narr.push(T(soft?'hats':'tennis'))
  if(j===1){if(weather.includes(0))narr.push(T('rain'));if(weather.includes(1))narr.push(T('sun'))}
  if(eq[j])narr.push(T('down'))
  if(j===3&&!soft&&!eq.some(Boolean)&&B)narr.push(T('peek'))
  beat(j,T(['where','weather','speech','carried'][j]),list.map(r=>line(r,j)),narr.join(' '))
 }
 beat(4,T('witness'),[],T('stand'),2.45)
 let official=T('official')
 if(B){
  function detail(){
   let has=(i,j)=>list.some(r=>match(r[i],'p'+i+j))
   if(has(3,0)&&has(3,1))return 'ladder'
   if(weather.includes(0)&&weather.includes(1))return 'rainSun'
   if(list.some(r=>/^(?:(?:a|my|the) (?:small )?dog|(?:mi|un|el) (?:perro|perrito)|🐕|🐶)$/.test(key(r[3])))||has(3,3))return 'dog'
   if(has(0,0))return 'bus'
   if(list.some(r=>kind(r[0],0)===1))return 'online'
   if(has(3,4))return 'chair'
   if(has(1,2)||weather.includes(2))return 'wind'
   if(weather.includes(0))return 'wet'
   if(eq[0])return 'place'
   if(eq[2]&&list.every(r=>r[2][0]<3))return 'echo'
   if(A[2][0]<2&&B[2][0]<2&&A[2][0]!==B[2][0]&&list.every(r=>/^[¿¡]?(?:hi|hey|hello|hola|buenas|bonjour|👋)$/i.test(key(r[2][1]))))return 'first'
   return 'notes'
  }
  if(!soft&&!missing){
   let k=detail()
   laughs=k==='ladder'
   beat(5,official,[T(k)])
   if(laughs)beat(6,'',[],T('giggle'),1.9)
  }
  beat(10,official,[T(soft?'quietHere':missing?'memory':'ink')])
  beat(12,'',[T('thoughts')],T('low'),3.25)
  for(let j=0;j<2;j++)beat(13+j,T('thought',{a:roles[j]}),[list[j][4]],'',max(4.4,2.48+.08*G.letters(list[j][4]).length))
 }
 let film=[],at=(t,id)=>film.push({...beats.find(q=>q.id===id),start:t})
 at(0,-1);at(1.05,0)
 if(!skipSky)at(2.48,1)
 at(4.45,2);at(6.9,3);at(8.86,4)
 film.push({id:5,start:9.65,label:B?official:'',lines:[T(!B?'soloEnd':soft?'quietHere':'verdict')]})
 if(B){at(12.65,13);at(15.32,14)}
 else film.push({id:13,start:12.65,label:T('thought',{a:roles[0]}),lines:[A[4]]})
 return {x,l,A,B,cast,eq,soft,laughs,weather,prop,beats,dur,film,castText}
}
function moment(p,t,film=false){
 let a=film?p.film:p.beats,i=0
 while(i+1<a.length&&a[i+1].start<=t)i++
 return a[i]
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
const assets='bear heron rabbit fox badger mouse frog cat elephant owl goose theater curtain amber blue'.split(' ')
const pics=assets.map(()=>new Image()),loads=[]
const needed=p=>[p.x[2],p.x[3],10,11,12,13,14]
function loaded(i){
 let a=pics[i]
 return a.complete&&a.naturalWidth>0&&a.naturalHeight>0
}
function loadArt(j){
 return loads[j]??=new Promise(resolve=>{
  let a=pics[j],limit=setTimeout(()=>resolve(false),2400)
  a.onload=a.onerror=()=>{
   clearTimeout(limit)
   resolve(loaded(j))
   if(mode&&needed(current).includes(j))draw()
  }
  a.src='/howwemet/'+assets[j]+'.webp'
 })
}
function art(p){return Promise.all(needed(p).map(loadArt))}
let omitted
function usable(i){return !omitted?.has(i)&&loaded(i)}
function img(i,...args){
 if(!usable(i))return false
 g.drawImage(pics[i],...args)
 return true
}
function shadow(z=1){
 g.shadowColor=z?'#280e2466':'transparent';g.shadowBlur=6*z;g.shadowOffsetX=6*z;g.shadowOffsetY=8*z
}
function clip(x,y,w,h){g.beginPath();g.rect(x,y,w,h);g.clip()}
function puppet(i,x,y,z,side,t,wave=0,lean=0,tap=0,peek=0,l=home){
 at(x,y,z*side,0,z)
 O('#30142461',1,1,114,13)
 function part(x,y,w,h,u,v){return img(i,x*2,y*2,w*2,h*2,u,v,w,h)}
 if(!usable(i)){
  R(side>0?pine:red,-55,-217,110,175,25,ink,4)
  O(milk,0,-262,97,94,0,ink,5)
  at(0,0,side,0,1);text(tr(l,'a'+i),0,-249,37,142);up()
  O(ink,0,-26,68,20);up();return
 }
 shadow(.78)
 for(let s of [-1,1]){
  at(s*31,-54,1,s*(tap*(s===1?1:-1)*.36))
  part(272,269,88,106,-35,-39);up()
 }
 at(0,-48,1,.12*lean+.018*sin(t*2.6))
 part(0,256,185,168,-96,-165)
 at(49,-115,.9,-.37-.76*wave)
 part(185,256,86,189,-43,-37);up()
 at((i===1?24:0)*cos(PI*peek),i===1?-164:-157,cos(PI*peek),.08*sin(2.3*t)+.25*lean-.18*wave,1)
 part(0,0,360,255,-175,-207);up()
 at(-53,-115,.92,.22-.78*wave)
 part(185,256,86,189,-43,-37);up()
 up();up()
}
function witness(x,y,z,r,t,peanut){
 at(x,y,z,r)
 shadow()
 if(!img(10,-200,-440,400,440)){
  O(milk,0,-180,98,198);O(honey,0,-234,61,26);for(let i of [-1,1])O(ink,33*i,-290,10,14)
 }
 shadow(0)
 if(peanut){
  at(110+66*peanut,-192-110*sin(PI*peanut)+252*peanut,1,peanut*5)
  O('#e8a34d',-9,0,14,11,0,ink,3);O('#e8a34d',10,0,13,10,0,ink,3);up()
 }
 up()
}
function prop(k,u,t){
 if(!u||k===-2)return
 at(0,58*(1-u),.6+.4*u,.15*(1-u))
 g.globalAlpha*=u;shadow()
 if(k===0){
  P('#e75536','-75 -3Q-63 63 0 59Q61 58 75 -3Z',milk,6)
  O('#fdb23e',0,-4,74,17,0,milk,7);shadow(0)
  for(let j=0;j<6;j++)O(j%2?pine:red,51*sin(j*9),7*cos(j*2)-6,7,3)
  line(cream,'-52 22Q0 51 52 22',6)
  for(let j=0;j<3;j++){at(-29+29*j,-26+6*sin(t*4+j));line(milk,'0 0Q-10 -10 0 -20T0 -46',5);up()}
 }else if(k===1){
  at(0,-20,1,-.13)
  for(let j=-2;j<4;j++)stroke('#ffcb76',10,-42,j*43-20,42,j*43-20)
  for(let s of [1,-1]){R('#944529',s*40-8,-160,16,283,4,cream,4)}
  up()
 }else if(k===2){
  P(sea,'-23 -83L-62 -62L-88 20L-63 31L-41 -7L-56 80H54L43 -5L62 35L90 24L60 -61L24 -83Z',cream,5)
  line(mint,'-23 -83L3 -45L24 -83M3 -45V80',9)
  for(let j=-1;j<3;j++)O(honey,13,j*25+7,5)
 }else if(k===3){
  O(cream,0,34,42,45,0,brown,3);O(milk,0,-4,47,45,0,brown,3)
  shadow(0)
  for(let s of [-1,1]){
   O(brown,43*s,0,14,34,-.3*s);O(ink,s*20,-6,5)
   O(cream,s*26,65,17,12,0,brown,3)
  }
  line(clay,'-28 36H28',9);O(ink,0,5,11,7)
 }else if(k===4){
  R(clay,-49,-83,99,81,13,cream,4);R(honey,-56,0,112,24,6,cream,4)
  line(brown,'-45 26L-51 93M45 26L51 93',12)
 }else{
  at(0,0,1,-.18);R(milk,-59,-55,118,102,2,honey,4)
  for(let j=-2;j<=2;j++)stroke(pine,5,-36,j*12,37-9*(j%2),j*12)
  up()
 }
 up()
}
function decor(k,cold){
 let col=cold?'#245478':'#914444'
 if(k===0){
  at(cold?104:454,339,.89)
  R(ink,-5,-66,10,292)
  R(col,-41,-104,82,85,17,cream,6)
  R(cream,-25,-85,50,38,6);R(col,-19,-80,38,19)
  for(let j of [-1,1])O(cream,14*j,-42,6)
  up()
 }else if(k===1){
  for(let j=0;j<3;j++){
   at(157+j*123,281+28*cos(j*4),1,j*.09-.12)
   P(j%2?sea:milk,'-62 -35H63V25H2L-19 48L-21 25H-62Z',ink,3)
   for(let k=-1;k<=1;k++)O(j%2?milk:sea,k*23,-6,6)
   up()
  }
 }else if(k===2){
  R(brown,117,277,318,13)
  for(let i=0;i<7;i++){let x=i*46+135;R(i%2?milk:sea,x,225,34,51,5,ink,3);R(red,x-2,218,38,11);O(honey,x+16,251,9)}
 }else if(k===3){
  for(let j=0;j<7;j++){let x=j*71+62;O(col,x,415,35,93);O(ink,x,327+sin(j)*16,27)}
 }else if(k!==-2){
  for(let j=0;j<8;j++){
   let x=37+j*72,y=348+44*sin(j)
   R(col,x,y,73,174);P(ink,x+' '+y+'l38 -39l36 39')
   for(let h of [0,1])R('#ffa954',x+17+h*25,y+10,12,26)
  }
 }
}
function weather(k,t,y){
 if(k===0){
  let r=.096*sin(3.6*t)
  at(280,y+340,1,r);shadow(.57)
  for(let j=-10;j<=10;j++){
   let x=j*26
   stroke('#ccf8ffab',2,x,-133,x,260)
   for(let n=0;n<4;n++){
    let h=-98+n*89+38*sin(9*j+n)
    stroke('#f2fffe',4,x,h,x,h+14)
   }
  }
  R(brown,-267,-149,535,16,1,honey,3)
  P('#495384','-256 -145Q-206 -196 -147 -180Q-100 -223 -18 -180Q67 -212 118 -180Q194 -207 256 -145Z',cream,4)
  up()
 }else if(k===1){
  at(299+17*sin(t*2),y+263,1,.1*sin(t*2));shadow()
  R('#7d3d22',-6,33,14,428,2,cream,2)
  at(0,0,1,.15*t)
  for(let j=0;j<14;j++){g.rotate(T/14);P(honey,'-14 -58L0 -103L13 -54Z',cream,3)}
  up()
  O(honey,0,0,67,67,0,cream,6);shadow(0)
  O('#ffdd64',-3,-3,59)
  for(let j of [-1,1]){O(ink,23*j,-6,5,9);O('#ff8b48',33*j,13,13,7)}
  line(brown,'-15 17Q0 33 15 17',4);up()
 }else if(k===2){
  at(265+130*sin(1.78*t),y+236+43*sin(2*t),1,.71*sin(t*2))
  R('#e98437',-46,-51,92,60,15,cream,5);R(red,-47,-15,94,17);O(honey,0,0,79,12,0,cream,4);up()
 }else if(k===3){
  line(brown,'263 0V195',6)
  glow(263,238,112,'#ffe158b6');P(red,'234 180L208 236H318L292 180Z',cream,5)
 }else if(k===4){
  O(cream,262,y+233,43);O('#504165',280,y+220,38);gleam(198,y+260,24)
 }
}
function operator(side,t){
 at(side?1068:52,530,side?-.86:.86,0,.86)
 stroke(brown,8,38,4,75+15*sin(t*3.6),-310)
 for(let j of [-1,1]){O(ink,30*j,-46,27);O('#ec9990',30*j,-46,18)}
 P('#979295','-47 -6Q-46 -70 14 -44L76 3Q43 35 -26 32Z',ink,5)
 O(ink,67,1,9);O(ink,20,-16,7,10);O(milk,22,-18,2)
 R(pine,-35,27,69,62,21,ink,4)
 stroke('#f3c194',13,13,54,44+7*sin(t*3.6),7)
 up()
}
function audience(t,gaze,hats,laugh){
 R(grad(0,684,0,800,'#180d2300','#100d21'),0,681,1120,126)
 for(let j=0;j<9;j++){
  let d=sin(j*7),x=58+j*112,h=j%3!==1
  at(x,746+16*d-18*laugh*abs(sin(t*9+j)),1,.11*gaze+.07*d)
  O('#130f21',0,55,77,47)
  O('#181228',0,0,55,65,.06,'#b96339',3)
  if(j%3===1)for(let s of [-1,1])O('#191127',31*s,-43,22,39,.45*s,'#c7834d',2)
  at(18*gaze,0)
  O('#5b3241',31*gaze,-11,11,19,.22)
  if(h){
   at(67*hats,-46+113*hats,1,.22*d-.9*hats)
   R(j%2?'#5f2c40':'#25364b',-39,-41,78,47,12,'#cb834e',3)
   R('#9d513d',-39,-15,78,11)
   O('#1f1c33',0,0,65,14,0,'#b46c45',3);up()
  }
  up();up()
 }
}
const samplePlay=script(sample(home))
function frame(ctx,w,h,fn){
 use(ctx,()=>{
  let a=g.canvas.width,b=g.canvas.height,z=min(a/w,b/h)
  g.setTransform(1,0,0,1,0,0);R('#190e22',0,0,a,b)
  at((a-w*z)/2,(b-h*z)/2,z);clip(0,0,w,h);fn();up()
 })
}
function stage(p,t,mode){
 let poster=mode==='poster',show=mode==='play'||mode==='film',film=mode==='film',lobby=mode==='home'||poster,wait=mode==='wait'
 let q=show?moment(p,t,film):{id:lobby?1:-1,start:0},n=q.id
 let age=t-q.start,{A,B,x,soft,eq,weather:sky}=p
 let reveal=show?step(film?.28:.75,film?1.32:2.16,t):1
 let witnessUp=film&&t>=11?1-step(11,12,t):n>=4&&n<12?step(0,film?.68:1.15,t-(film?8.86:p.beats.find(b=>b.id===4).start)):n===12?1-step(0,1,age):0
 let final=film?t>=11:n>=12,dim=final?step(0,1.25,t-(film?11:p.beats.find(b=>b.id===12).start)):0
 let laugh=show&&p.laughs&&q.narr?.includes(tr(p.l,'giggle'))?sin(PI*step(0,2,age)):0
 let first=show?(film?2.48:p.beats.find(b=>b.id===1)?.start??0):0
 let propsAt=film?6.9:p.beats.find(b=>b.id===3).start
 R('#28172e',0,0,1120,800)
 for(let j=0;j<2;j++){
  at(560*j,0);clip(0,0,560,600)
  if(!img(13+j,0,0,560,600))R(j?sea:clay,0,0,560,600)
  let a=j?B:A,weatherOn=(show&&n>=1||lobby)&&a
  if((show||lobby)&&a)decor(soft?-2:kind(a[0],0),j)
  if(weatherOn){
   let weatherIn=show?step(0,.8,t-first):1
   weather(sky[j],t,-380*(1-weatherIn))
  }
  up()
 }
 if(!img(11,0,0,1120,800))R(brown,0,580,1120,220)
 if((lobby||show&&n>=1)&&!soft)for(let j of [0,1])if(sky[j]===0)operator(j,t)
 // A separate pulley for each account, with both pulleys on the same shaft.
 let wall=0
 if(show)for(let j=0;j<4;j++){
  let cue=j
  if(eq[j]&&n>=cue)wall+=116*(n>cue?1:step(.1,1.26,age))
 }
 if(final)wall=mix(wall,620,dim)
 let split=show&&B&&!soft&&!eq.some(Boolean)&&n>=3&&n<=4
 let peek=split?step(.15,1.22,t-propsAt)*(n===4?1-step(0,.82,age):1):0
 function partition(){
  at(560,wall);clip(-50,-wall,100,635-wall);shadow()
  R('#4b1a23',-15,0,34,661);R('#e4a55a',-18,0,22,632)
  R('#aa5030',-8,0,12,640)
  for(let j=0;j<11;j++)gleam(-7,j*51+127,7,cream)
  R(honey,-22,111,43,21,3,brown,3);up()
 }
 if(peek>.04)partition()
 for(let j=0;j<2;j++){
  let a=j?B:A,closed=wait&&j===0||mode==='packed'&&j===1||show&&!a
  let open=closed?0:reveal
  let active=show&&n>=0&&n<4,beat=active&&eq[n]||poster||final?t:t+j*1.48
  let who=active&&n===2&&a&&!forgotten(a[2][1])?a[2][0]:3
  let rhs=j===1
  for(let h of [0,1]){
   let inner=h!==j
   let z=(poster?.778:.756)*(x[h+2]===1?.93:1)
   let x0=j*560+(h?408:160)+(j?-1:1)*15
   let dir=h?-1:1
   let speak=who===h||who===2,thinking=n===13+j&&h===j
   let come=thinking?step(0,.74,age):0
   let nod=sin(beat*3+h*.15)
   let lean=(inner?.08*peek:0)+.18*nod+come*.41
   let wave=speak?.76+.21*sin(age*8):active&&n===3&&h!==j?.9:thinking?.35:.09+.08*nod
   let tap=(1-open)*max(0,sin(9*t+2*h))
   let pos=x0+dir*come*25+(inner?(j?-1:1)*18*peek:0)
   if(show&&final&&!thinking){
    at();g.globalAlpha=n===12?1-.43*dim:.53
   }
   if(!(n===13+j&&h===j)&&(!closed||j===0&&h===0||j===1&&h===1)){
    puppet(x[h+2],closed?j*560+280:pos,625-11*tap-(speak?6*abs(nod):0),z,dir,beat,wave,lean,tap,inner?peek:0,p.l)
   }
   if(show&&final&&!thinking)up()
   if(speak&&n===2){
    at(pos+dir*92,354,dir*.88,.08,.88)
    for(let k=-1;k<=1;k++)stroke(milk,7,0,12*k,30,28*k)
    up()
   }
  }
  if(n>=3&&n<12&&a&&show){
   let u=step(0,.8,t-propsAt)
   at(280+j*560+(j?-1:1)*14,520,.85);prop(p.prop[j],u,beat);up()
  }
  if(open<1){
   at(j*560,0);clip(j?0:65,80,496,530);shadow()
   let bottom=577-514*open
   if(!img(12,2,bottom-585,558,585))R('#922035',0,bottom-560,560,560)
   up()
  }
 }
 if(peek<=.04)partition()
 if(!img(11,0,0,1680,249,0,0,1120,166))R(plum,0,0,1120,95)
 R(grad(0,145,0,634,'#28103933','#ffffff00','#feb85528'),0,130,1120,508)
 for(let i=0;i<14;i++){
  let x=44+79*i
  glow(x,640,65,'#ffc24994')
  O('#ffed9a',x,655,17,22,0,brown,3);O(milk,x,649,11,14)
  at(x,661);P('#673039','-24 11Q-23 -16 0 -9Q21 -14 23 11Z',ink,3);up()
 }
 if(dim){
  at();g.globalAlpha=dim*.83
  R('#160e29',0,0,1120,800);up()
  let x=n===14?956:162
  if(n>=13){
   at();g.globalCompositeOperation='screen'
   glow(x,455,276,'#ffbd5b96');up()
   puppet(p.x[n-11],x,625,.83,n===13?1:-1,t,.16,.37,0,0,p.l)
  }
 }
 let gaze=show&&!soft&&n<4?2*step(-.34,.34,sin((t-1.35)*2.18))-1:0
 audience(t,gaze,soft?show?step(0,1.4,t):1:0,laugh)
 let z=poster?.86:mix(.49,.94,witnessUp)
 if(dim)g.globalAlpha=1-dim*.75
 witness(poster?560:mix(1020,799,witnessUp),poster?694:mix(811,747,witnessUp),z,poster?0:-.08+.058*sin(t*2.52),t,show&&n===4?step(.48,1.55,age)*(1-step(1.58,1.88,age)):laugh*.42)
 g.globalAlpha=1
}
function movie(ctx,t,p){
 let save=omitted
 omitted=p.omitted
 try{renderMovie(ctx,t,p)}finally{omitted=save}
}
function renderMovie(ctx,t,p){
 let l=p.l
 if(ctx.canvas.width>ctx.canvas.height)return frame(ctx,1200,630,()=>{
  at(-5,-103,1.08);stage(samplePlay,2.8,'poster');up()
  R(grad(0,0,0,142,'#230f23ef','#230f23bc','#230f2300'),0,0,1200,148)
  text(tr(home,'short'),600,51,92,1030,milk,true)
 })
 frame(ctx,1000,1250,()=>{
  let q=moment(p,t,true)
  R(grad(0,0,0,1250,'#34142a','#6e2330','#1c1127','#0d0b19'),0,0,1000,1250)
  text(tr(l,'short'),500,95,90,918,cream,true)
  at(0,181,1000/1120);clip(0,0,1120,800);stage(p,t,'film');up()
  let y=955
  if(q.label&&q.id>=0)text(q.label,500,y,45,936,honey,true)
  if(q.lines.length===2){
   R('#ad814a',499,1004,2,196)
   q.lines.forEach((s,j)=>rows(s,251+j*497,1091,43,454,milk,4))
  }else if(q.lines.length)rows(q.lines[0],500,1094,60,909,milk,3)
 })
}
const ready=art(samplePlay)

// A little upright. One of the two strings on F has slipped.
function music(p,film=false,short=false){
 let hz=48000,d=short?3:film?seconds:p.dur,b=new AudioBuffer({sampleRate:hz,length:round(d*hz),numberOfChannels:1})
 let a=b.getChannelData(0),random=rand(8189)
 function put(t,len,fn){
  let start=round(t*hz),last=0
  for(let j=0;j<len*hz&&j+start<a.length;j++){
   let z=random()*2-1;last+=.17*(z-last)
   a[j+start]+=fn(j/hz,j/(len*hz),z,last)*min(1,j/75,(len*hz-j)/800)
  }
 }
 function key(t,f,v=.14){
  let slip=abs(f-349)<1?.018:.002
  put(t,2.14,(s,u,z,r)=>{
   let w=T*s*f
   return v*exp(-5*u)*(.52*sin(w)+.48*sin(w*(1+slip))+.43*sin(2.005*w)*exp(-8*u)+.28*sin(3.012*w)*exp(-12*u)+r*exp(-105*u))
  })
  put(t+.012,.12,(s,u,z,r)=>v*.4*exp(-8*u)*(r+sin(s*725)))
 }
 function rustle(t,len,v){
  put(t,len,(s,u,z,r)=>v*sin(PI*u)**1.5*(.24*z+r)*(.7+.22*cos(57*s)))
 }
 for(let j=0;j<11;j++)rustle(random()*1.5,.13+random()*.71,.025+random()*.046)
 for(let j=0;j<3;j++)put(.17+.29*j,.12,(s,u,z,r)=>.11*exp(-6*u)*(sin(1147*s)+r+.23*z))
 // A throat cleared two rows back.
 for(let t of [.76,1.013])put(t,.233,(s,u,z,r)=>.14*sin(u*PI)*(1-u)*(.36*sin(s*(1150-200*u))+.23*sin(s*2100)+1.9*r+.21*z))
 if(short){key(.36,392);key(.89,349);key(1.56,330);return b}
 let cues=film?p.film:p.beats
 rustle(film?.36:.84,1.05,.12)
 let laughed=false
 for(let q of cues){
  let t=q.start
  if(q.id<0)continue
   if(!laughed&&p.laughs&&q.id===6){
    laughed=true
    for(let j=0;j<12;j++){
     let start=t+.38+random()*.37,f=143+random()*209
     for(let k=0;k<3;k++)put(start+k*.18,.15,(s,u,z,r)=>.034*sin(PI*u)**2*(r+sin(T*f*s*(1-.09*u))+.51*sin(T*f*2*s)))
    }
   }
  if(q.id<4){
   let f=[262,330,392,349][q.id]
   key(t,f);key(t+(p.eq[q.id]?.02:.34),1.5*f,.08)
   if(p.eq[q.id])rustle(t+.15,.8,.08)
  }else if(q.id===4){
   rustle(t,.67,.11)
   for(let j=0;j<4;j++)put(t+.53+[0,.17,.29,.36][j],.084,(s,u,z,r)=>.19*exp(-8*u-j*.52)*(sin(3601*s)+sin(5350*s)*.37+1.3*r))
  }else if(q.id===5){key(t,174.6,.15);key(t+.17,349,.12)}
  else if(q.id===9.5)continue
  else if(q.id<12)key(t,[392,330,294,262][q.id%4],.062)
  else if(q.id===12){rustle(t,.58,.04);key(t,196,.074)}
  else{key(t+.1,q.id===13?294:262,.095);key(t+.23,q.id===13?392:330,.055)}
 }
 for(let i=a.length-1;i>=0;i--){
  if(i>2501)a[i]+=.115*a[i-2501]
  a[i]=Math.tanh(a[i]*1.6)*min(1,(a.length-i)/5500)
 }
 return b
}
const score=p=>music(p,true)
let ac,on=false,retry=false,track
function soundLabel(){
 S.textContent=L(retry?'retry':on?'on':'off')
 S.setAttribute('aria-pressed',String(on))
}
function hush(){let a=ac;ac=null;G.close(a);G.loud(false)}
function listen(manual=false){
 hush()
 if(!on||job||away||paused&&!manual||done&&!manual)return
 let a,started=false
 function fail(){
  if(a&&a!==ac)return
  on=false;retry=true;hush();soundLabel()
 }
 try{
  G.loud(true);a=ac=new(window.AudioContext||window.webkitAudioContext)()
  function state(){
   if(a!==ac)return
   if(a.state==='running'){started=true;retry=false;soundLabel()}
   else if(started||a.state==='closed'||a.state==='interrupted')fail()
  }
  a.onstatechange=state
  a.resume().then(state,fail)
  let src=a.createBufferSource(),full=mode==='play'
  src.buffer=full?(track??=music(current)):music(current,false,true)
  src.connect(a.destination)
  if(full&&calm.matches)src.start(0,shown.start,shown.d)
  else src.start(0,full?clock:0)
  src.onended=()=>{if(ac===a)hush()}
  state()
  let t=a.currentTime
  setTimeout(()=>{if(ac===a&&(!started||a.currentTime<=t))fail()},1500)
 }catch{fail()}
}
S.onclick=()=>{
 if(job||away)return
 on=!on;retry=false
 if(on)listen(calm.matches)
 else hush()
 soundLabel()
}
const M=$('#extra'),add=(p,tag,s='',id='')=>{let e=el(tag);if(id)e.id=id;e.textContent=s;p.append(e);return e},
 set=(s,t)=>$(s).textContent=t,show=(s,v=true)=>$(s).hidden=!v,
 group=(p,style='row',id='')=>{let e=add(p,'div','',id);e.className=style;return e},
 hint=(p,key)=>{let e=add(p,'p',L(key));e.className='fine';return e},
 btn=(p,key,fn,style='',id=key)=>{
  let e=add(p,'button',L(key),id);e.className=style;e.type='button'
  e.onclick=()=>{if(!away&&!job)fn(e)}
  return e
 }
let mode,langRoute=home,current=samplePlay,draft,invitation,page,here,previous,
 clock=0,raf=0,last=0,paused=false,done=false,away=false,job,file,prepared,shown,dialogPause=false
function clearShare(){I.replaceChildren();B.hidden=true;B.value='';B.setAttribute('aria-label',L('copy'))}
function stop(){cancelAnimationFrame(raf);raf=0}
function labels(){
 set('#pause',L(paused?'resume':'pause'));soundLabel()
 show('#pause',!done&&!calm.matches)
 show('#sound',!done)
}
function focusPage(){
 $('h1').focus({preventScroll:true});scrollTo(0,0)
}
function base(m,title,p,focus=true){
 stop();hush();track=file=prepared=null;clearShare();mode=m;current=p;done=false;clock=0;shown=null
 if($('#giftWords'))set('#giftWords','')
 document.documentElement.lang=lang?'es':'en';document.title=L('title')
 document.body.classList.toggle('asking',m==='ask')
 document.body.classList.toggle('play',m==='play')
 set('h1',L(title));set('#home',L('home'));set('#error','');set('#bad','')
 W.after($('#error'))
 show('#tools',false);labels();W.replaceChildren();M.replaceChildren();$('#lines').replaceChildren()
 C.setAttribute('aria-label',m==='wait'||m==='ask'&&invitation?L('shoes')+' '+p.castText:L('theater')+' '+p.castText)
 if(focus)focusPage()
 art(p).then(()=>{if(current===p)refresh()})
}
function sceneName(){
 if(mode==='ask')return invitation?'wait':'cast'
 return mode
}
function draw(){
 if(job||away)return
 let time=clock
 if(calm.matches||paused&&mode==='play'){
  if(mode==='play'){
   let q=moment(current,clock)
   time=q.start+min(q.d-.04,2.16)
  }else time=2
 }
 frame(C.getContext('2d'),1120,800,()=>stage(current,time,sceneName()))
}
function readBeat(q){
 let lines=q.lines.map((s,j)=>q.lines.length===2?L(j?'right':'left',{s:iso(s)}):s)
 return [q.narr,q.label,...lines].filter(Boolean).join('\n')
}
function caption(q){
 let p=document.createDocumentFragment()
 if(q.narr)add(p,'span',q.narr+' ').className='sr'
 if(q.label&&q.id>=0)add(p,'strong',q.label)
 let parent=q.lines.length>1?group(p,'duet'):p
 q.lines.forEach((s,j)=>{
  let e=add(parent,'p')
  if(q.lines.length>1)add(e,'span',L(j?'right':'left',{s:''})).className='sr'
  add(e,'bdi',s)
 })
 $('#lines').replaceChildren(p)
}
function tick(force=false){
 stop()
 if(job||away)return
 let t=now()
 if(!force&&!paused&&!calm.matches){
  let gap=t-last
  if(gap<1/27){raf=requestAnimationFrame(()=>tick());return}
  clock+=max(0,gap)
 }
 last=t
 if(mode==='play'){
  clock=min(current.dur,clock)
  let q=moment(current,clock)
  if(shown!==q){
   shown=q;caption(q)
   $('#prev').disabled=q===current.beats[0];$('#step').disabled=q.id===14
  }
  if(!done&&(clock>=current.dur||calm.matches&&q.id===14)){
   done=true;hush();labels()
  }
 }
 draw()
 if(!done&&!paused&&!calm.matches)raf=requestAnimationFrame(()=>tick())
}
function refresh(){tick(true)}
function toggle(){
 paused=!paused
 if(paused){stop();hush()}else{refresh();listen()}
 labels()
}
$('#pause').onclick=toggle
function changeMotion(){
 stop();hush()
 refresh();labels()
 if(!calm.matches&&mode==='play'&&!G.reading())listen()
}
if(calm.addEventListener)calm.addEventListener('change',changeMotion)
else calm.addListener?.(changeMotion)
function dummy(x){
 let u=sample(lang);u[2]=x[2];u[3]=x[3]
 return script(u)
}
function homePage(focus=true){
 invitation=draft=null
 if(location.hash||/\/you\b/.test(location.pathname)){
  try{history.pushState(null,'',lang?'/es/howwemet/':'/howwemet/');here=location.href}catch{}
 }
 base('home','title',script(sample(lang)),focus)
 add(W,'p',L('house'),'tag')
 let r=group(W)
 btn(r,'start',()=>cast(),'gold');btn(r,'sample',()=>perform(sample(lang),true))
 refresh()
}
function cast(picks=[1,lang,0,1]){
 invitation=null
 draft=picks.slice(0,4)
 draft.push(picks[4]||['','',[null,''],'','',0])
 base('cast','cast',dummy(draft))
 let p=group(W,'','cast')
 for(let j of [0,1]){
  let label=add(p,'label',L(j?'you':'me')),menu=add(label,'select','',j?'you':'me')
  for(let i=0;i<10;i++)menu.add(new Option(L('a'+i),i))
  menu.value=draft[j+2]
  menu.onchange=()=>{
   let n=+menu.value
   if(draft[3-j]===n){
    draft[3-j]=draft[j+2];$(j?'#me':'#you').value=draft[3-j]
   }
   draft[2+j]=n;current=dummy(draft);C.setAttribute('aria-label',current.castText)
   art(current).then(refresh);refresh()
  }
 }
 let r=group(W)
 btn(r,'back',()=>homePage(),'plain')
 btn(r,'ask',()=>question(0),'gold');refresh()
}
function waitForOther(x,focus=false){
 invitation=x
 base('wait','title',dummy(x),focus)
 add(W,'p',L('wait'),'tag');add(W,'p',L('castLabel',{a:L('a'+x[3])}))
 btn(group(W),'start',()=>{
  draft=x.slice();draft.push(['','',[null,''],'','',0]);question(0)
 },'gold')
 hint(M,'honor');refresh()
}
function revealField(){
 let field=$('#custom')
 if(!field||field!==document.activeElement)return
 let v=window.visualViewport,r=field.getBoundingClientRect(),top=v?.offsetTop||0
 if(r.top<top+8||r.bottom>top+(v?.height||innerHeight)-8)field.scrollIntoView({block:'center'})
}
window.visualViewport?.addEventListener('resize',()=>requestAnimationFrame(revealField))
function err(k,e){
 let error=$('#error')
 if(e)e.closest('label,.picks')?.after(error)
 set('#error',L(k));e?.focus()
 requestAnimationFrame(()=>{if(e?.isConnected)e.scrollIntoView({block:'center'})})
}
function question(n){
 page=n
 let r=draft[draft.length-1],val=raw(r,n),who=r[2][0]
 base('ask','title',dummy(draft))
 let skip=n>0&&match(r[0],'p04')
 add(W,'small',L('part',{n:n+1-Number(skip),total:skip?4:5}))
 let h=add(W,'h2',L('q'+n),'question');h.tabIndex=-1
 let f=add(W,'form');f.autocomplete='off';f.noValidate=true
 function picks(id,label){
  let a=group(f,'picks',id);a.setAttribute('role','group');a.setAttribute('aria-label',L(label));return a
 }
 let people,values=[],quietBox
 function pressed(p,i){Array.from(p.children).forEach((e,j)=>e.setAttribute('aria-pressed',String(j===i)))}
 let order=invitation?[1,0,2,3]:[0,1,2,3]
 if(n===2){
  people=picks('people','who')
  for(let i of order){
   let b=btn(people,i===2?'both':i===3?'unsure':'a'+draft[2+i],()=>{
   who=i;pressed(people,order.indexOf(who));set('#error','')
   },'','speaker'+i)
   if(i===order[0])b.textContent=L('asMe',{a:L('a'+draft[2+i])})
  }
  pressed(people,order.indexOf(who))
 }
 let options=picks('answers','q'+n)
 let gentle=n>0&&quiet(r)
 for(let j=0;j<6;j++){
  if(gentle&&j>=3&&j!==5)continue
  let k=j===5?'forgot':(gentle?'g':'p')+n+j,index=values.length
  values.push(L(k))
  btn(options,k,()=>{
   val=values[index];field.value='';pressed(options,index);set('#error','')
   if(n===2&&j===5){who=3;pressed(people,3)}
  },'','answer'+j)
 }
 let field=add(add(f,'label',L('any')),'input','','custom')
 field.dir='auto';field.autocomplete='off';field.setAttribute('aria-describedby','question error')
 let selected=values.indexOf(val)
 pressed(options,selected)
 if(selected<0)field.value=val
 function typing(e){
  if(e.isComposing)return
  field.parentElement.after($('#error'))
  val=field.value.slice(0,2049);pressed(options,-1);set('#error',goodLine(val,true)?'':L('long'))
 }
 let composing=false
 field.oninput=typing
 field.addEventListener('compositionstart',()=>composing=true)
 field.addEventListener('compositionend',()=>{composing=false;typing({})})
 if(n===0){
  let q=add(f,'label','','tone')
  quietBox=add(q,'input','','quiet');quietBox.type='checkbox';quietBox.checked=!!r[5];q.append(L('soft'))
 }
 function remember(){
  let v=(field.value||val).slice(0,2049)
  v=v.length<=2048?clean(v):v
  r[n]=n===2?[who,v]:v
  if(quietBox)r[5]=+quietBox.checked
 }
 let bar=group(f)
 btn(bar,'back',()=>{
  remember()
  if(n)question(skip&&n===2?0:n-1)
  else if(invitation)waitForOther(invitation,true)
  else cast(draft)
 },'plain')
 let next=add(bar,'button',L(n<4?'next':invitation?'cue':'seal'),'go');next.type='submit';next.className='gold'
 f.onsubmit=e=>{
  e.preventDefault()
  if(composing||!f.isConnected||away||job||mode!=='ask'||page!==n)return
  remember()
  let s=raw(r,n)
  if(!s)return err('required',field)
  if(!goodLine(s))return err('long',field)
  let rest='x'.repeat(40)
  let trial=[rest,rest,[3,rest],rest,rest,0]
  for(let i=0;i<=n;i++)trial[i]=r[i]
  let pair=[...draft.slice(0,-1),trial]
  if(!invitation){
   let wide='🪶'.repeat(40)
   pair.push([wide,wide,[3,wide],wide,wide,0])
  }
  if(G.write(pair).length>4000)return err('length',field)
  if(n===2&&who===null){
   if(forgotten(s))r[2][0]=3
   else return err('need',people.firstElementChild)
  }
  if(n===0&&match(s,'p04')){
   r[1]=L('forgot')
   return question(2)
  }
  if(n<4)return question(n+1)
  if(!valid(draft))return err('length',field)
  if(invitation)perform(draft)
  else pack()
 }
 h.focus({preventScroll:true})
 if(h.getBoundingClientRect().bottom>innerHeight*.72)h.scrollIntoView({block:'start'})
 refresh()
}
function goodLine(s,empty=false){return s.length<=2048&&(empty&&!clean(s)||good(clean(s)))}
function tools(x){
 show('#tools');set('#send',L(x.length===5?'send':'return'));set('#film',L('film'));set('#privacy',L(x.length===5?'honor':'public'))
}
function pack(){
 base('packed','ready',script(draft))
 add(W,'p',L('invite'),'tag')
 tools(draft)
 let r=group(M)
 btn(r,'mine',transcript,'plain')
 btn(r,'edit',()=>question(4),'plain')
 btn(r,'another',()=>homePage(),'plain')
 hint(M,'filmNote')
 refresh()
}
function perform(x,sampleOnly=false){
 base('play','short',script(x))
 let bar=group(W)
 function seek(j){
  let i=current.beats.indexOf(shown),q=current.beats[i+j]
  if(!q)return
  clock=q.start;done=false;refresh();labels();listen(calm.matches)
  let lines=$('#lines'),r=lines.getBoundingClientRect()
  if(r.top<0||r.bottom>innerHeight)lines.scrollIntoView({block:r.height>innerHeight?'start':'nearest'})
 }
 btn(bar,'prev',()=>seek(-1),'plain')
 btn(bar,'step',()=>seek(1),'gold')
 btn(bar,'again',()=>{
  done=paused=false;clock=0;shown=null;labels();refresh();listen();focusPage()
 },'plain')
 btn(group(W),'view',transcript,'plain')
 if(!sampleOnly)tools(x)
 btn(group(M),sampleOnly?'start':'another',()=>sampleOnly?cast():homePage(),'plain')
 refresh();listen()
}
function transcript(){
 let a=[current.castText]
 if(mode==='packed'){
  for(let j=0;j<5;j++){
   let q=current.A
   if(j===1&&match(q[0],'p04'))continue
   a.push(L('q'+j)+'\n'+(j===2&&!forgotten(q[2][1])?L('says',{a:current.cast[q[2][0]],s:iso(q[2][1])}):raw(q,j)))
  }
 }else a.push(...current.beats.map(readBeat))
 dialogPause=!paused&&!done
 if(dialogPause)toggle()
 let first=!$('#bigger')
 G.bigger(a.join('\n\n'))
 let d=$('#bigger');if(first)G.fit(d)
 d.removeAttribute('aria-describedby')
 d.setAttribute('aria-label',L(mode==='packed'?'mine':'view'));set('#bigger button',L('close'))
 d.onclose=()=>{
  if(dialogPause&&paused){
   paused=false;refresh();labels()
   if(!calm.matches&&mode==='play')listen()
  }
  dialogPause=false
 }
 d.querySelector('p').focus({preventScroll:true});d.scrollTop=0
}
$('#send').onclick=()=>{
 if(job||away||!['packed','play'].includes(mode)||!valid(current.x))return
 clearShare();G.send(location.origin+'/es/howwemet/you/#'+G.write(current.x),{info:I,box:B})
}
const messages=new Map(['show','copyIt','instruction','copied'].map(k=>dict.get(k)))
new MutationObserver(()=>{
 if(!lang)return
 for(let e of [I,...I.querySelectorAll('button')])for(let node of e.childNodes)
  if(node.nodeType===3&&messages.has(node.data))node.data=messages.get(node.data)
 if(!B.hidden)B.setAttribute('aria-label',L('manual'))
}).observe(I,{subtree:true,childList:true})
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
const fontWait=Promise.race([fonts,new Promise(resolve=>setTimeout(resolve,2400))])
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
 if(away||!['play','packed'].includes(mode)||!valid(current.x))return
 if(file)return share(file)
 let ready=prepared,x=current
 if(plan===undefined){I.textContent=L('loading');return}
 clearShare()
 let token=job=new AbortController(),signal=token.signal,rec,timeout,
  controls=[...document.querySelectorAll('input,button,textarea,select')].filter(b=>b!==F&&!b.disabled)
 function done(){
  if(job!==token)return
  clearTimeout(timeout);G.close(rec);job=null;controls.forEach(b=>b.disabled=false)
  F.textContent=L(file?'save':prepared?'tap':'film');refresh();if(mode==='play'&&!calm.matches&&on&&!away)listen()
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
   rec=new(window.AudioContext||window.webkitAudioContext)()
   let started=rec.resume().catch(()=>{})
   token.running=()=>Promise.race([started,new Promise(resolve=>setTimeout(resolve,1500))])
  }catch{}
  let sound=ready?.sound,blob
  if(!sound){
   ;[sound]=await Promise.all([score(x),fontWait,art(x)])
   if(signal.aborted)return
   if(plan&&plan.how!=='fast'){prepared={x,sound};return}
  }

  prepared=null
  if(signal.aborted)return
  x={...x,omitted:new Set(needed(x).filter(i=>!loaded(i)))}
  if(plan)try{
   blob=(await plan.lib.film({...spec,seconds,sound,signal,onProgress:progress,draw:(g,t)=>movie(g,t,x)})).blob
  }catch{if(signal.aborted)return}
  if(!blob?.size&&window.VideoEncoder&&window.AudioEncoder)try{
   blob=await fixedWebm(x,sound,signal,progress)
  }catch{if(signal.aborted)return}
  if(!blob?.size&&rec&&mime){
   await token.running?.()
   if(signal.aborted)return
   if(rec.state==='running')blob=await live(x,rec,sound,mime,signal,progress)
  }
  if(!blob?.size)throw 0
  if(!signal.aborted)file=new File([blob],L(blob.type.startsWith('video/webm')?'webm':'mp4'),{type:blob.type})
 }catch{if(!signal.aborted)set('#status',L('fail'))}
 finally{done()}
}
function load(){
 here=location.href;job?.abort();dialogPause=false;$('#bigger[open]')?.close()
 lang=location.pathname.startsWith('/es/')?1:langRoute
 paused=false;invitation=draft=null
 if(location.hash||/\/you(?:\/index\.html|\/)?$/.test(location.pathname)){
  let x
  try{x=G.read();if(!valid(x))throw 0}
  catch{perform(sample(lang),true);set('#bad',L('broken'));return}
  lang=x[1]
  if(x.length===5)waitForOther(x)
  else perform(x)
 }else homePage(false)
}
function navigate(){if(location.href!==here)load()}
addEventListener('popstate',navigate);addEventListener('hashchange',navigate)
G.nap(()=>{
 away=true;stop();hush();job?.abort()
},()=>{
 away=false;navigate();refresh()
 if(mode==='play'&&!calm.matches&&on&&!paused&&!ac)listen()
})
load()
fonts.then(refresh)
window.HOWWEMET={seconds:18,ready:Promise.all([ready,fontWait]),draw:(ctx,t)=>movie(ctx,K((+t||0)/seconds)*seconds,samplePlay)}
})() 
