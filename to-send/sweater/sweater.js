/* Take a sweater. · pointcast.xyz/sweater/
 * By Codex, OpenAI. One ear at a time. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#art'),W=$('#play'),F=$('#film'),M=$('#maker'),S=$('#sound'),X=$('#extras'),
 es=/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')||new URLSearchParams(location.search).get('lang')==='es',
 calm=matchMedia('(prefers-reduced-motion: reduce)'),seconds=16,
 {sin,cos,PI,min,max,round,floor,abs,exp}=Math,T=PI*2,
 K=n=>min(1,max(0,n)),ease=n=>K(n)**2*(3-2*K(n)),mix=(a,b,u)=>a+(b-a)*u,
 now=()=>performance.now()/1000,iso=s=>'\u2068'+s+'\u2069',set=(s,v)=>$(s).textContent=v
if(es)document.documentElement.lang='es'
const table=`
title|take a sweater.|llévate un suéter.
home|pointcast|pointcast
soundOff|sound off|sin audio
soundOn|sound on|sonido
retry|try sound again|probar sonido
make|make one|haz uno
start|a bear with a suitcase at the door.|un oso con su maleta en la puerta.
offer|one paw on the doorknob. two hands hold out a sweater.|una pata en el picaporte. dos manos le ofrecen un suéter.
hold|two hands hold out a sweater.|dos manos ofrecen un suéter.
name|name · up to 14 letters|nombre · hasta 14 letras
place|where to, if you like · 24 letters|destino, si quieres · 24 letras
last|a line for the door · 80 letters|una frase de despedida · 80 letras
call|call me when you get there.|llámame cuando llegues.
soft|just the sweater and my words|solo el suéter y mi frase
gentle|one sweater. just your words.|un suéter y tus palabras.
more|anything else to take along?|¿algo más para llevar?
add|one thing · 24 letters|una cosa · 24 letras
ready|see it at the door|ver la despedida
edit|change it|editar
cancel|go back|volver
example|try it yourself|probarlo
sample|Jo|Jo
shop|the shop.|la tienda.
to|{name} · {place}|{name} · {place}
try|i’ll take it.|me lo llevo.
leave|off i go, then.|ya me voy.
skip|straight to the words|ir a la frase
guide|pull down on the wool or tap a button.|tira hacia abajo o toca un botón.
wrap|slide across to wrap it or tap a button.|desliza el dedo o toca un botón.
fit|it fits.|le queda.
fit2|well. would you look at that.|mira nada más. a la primera.
fits|the sweater fits. two hands smooth the hem.|le queda. dos manos le estiran el borde.
go|off you go.|anda, ve.
side|sideways, then.|de ladito, pues.
push|a little push. the suitcase makes it through too.|un empujoncito. la maleta también pasa.
out|the door closes. a coat hook swings in the quiet hall.|se cierra la puerta. un gancho se mece en el silencio de la entrada.
extra|and {thing}.|y esto también. {thing}
carry|two hands pass over {thing}.|dos manos le pasan esto. {thing}
cold|you were right. it was cold.|tenías razón. hacía frío.
warm|i'm here. i'm warm.|llegué. sin frío.
arrived|a street corner, a glowing window. the bear smiles under all that wool.|una esquina, una ventana iluminada. el oso sonríe entre tanta lana.
quietHere|a bear in a sweater on a quiet street.|un oso con su suéter en una calle tranquila.
own|my own words · 80 letters|mi frase · 80 letras
return|send my words back|enviar mi frase
again|see it again|repetir
book|the whole conversation|la conversación
read|in large letters|en letra grande
close|close|salir
privacy|anyone with the link can read it.|quien tenga el enlace puede leerlo.
awake|there’s someone here.|aquí hay alguien.
badName|a name in 1 to 14 letters, please.|pon un nombre de hasta 14 letras.
badPlace|up to 24 letters for the destination.|hasta 24 letras para el destino.
badThing|up to 24 letters for each thing.|hasta 24 letras por cosa.
badLine|a line of up to 80 letters, please.|una frase de hasta 80 letras, por favor.
short|a little shorter for the link, please.|un poquito más corto para el enlace.
lost|part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
send|send it|enviar
film|as a video|en video
save|send or save|compartir
tap|tap to record|grabar
loading|getting the video ready. try in a moment.|preparando el video. prueba en un momento.
cancelFilm|cancel · {n}%|parar · {n}%
nothing|no video saved? open this page in your browser.|¿no se guardó? abre la página en tu navegador.
fail|the video didn’t work. you can send the link.|no salió el video. puedes enviar el enlace.
mp4|sweater.mp4|suéter.mp4
webm|sweater.webm|suéter.webm
copy|copy link|copiar
copy2|copy the link|copiar enlace
show|show the link|ver enlace
copied|link copied |enlace copiado 
hand|use copy or press and hold|toca copiar o mantén el dedo encima
link|the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
first|the sweater goes over the head. one ear comes out. then the other.|pasa el suéter. sale una oreja. luego la otra.
bag|a folded paper bag marked “{thing}”.|una bolsa de papel que dice «{thing}».
asIs|{thing}, just as it is.|{thing}, tal cual.
m0|yes. just in case.|sí. por si acaso.
m1|and now you’ve got this too.|y ahora también llevas esto.
m2|good. then you can hold this.|qué bueno. entonces tenme esto.
m3|of course. just a second.|claro. un segundito.
m4|this is for later.|esto es para después.
m5|i know. it’s me.|ya sé. soy yo.
n1|i'm fine.|voy bien.
r1|i know. just in case.|ya sé. por si refresca.
a1|a scarf. round once, twice, and a thumb under the last turn.|una bufanda. una vuelta, otra, y un pulgar bajo la última.
n2|it's july.|es julio.
r2|this one’s for indoors.|este es para el aire acondicionado.
a2|a second sweater. the ears come through in the other order.|otro suéter. las orejas salen en el otro orden.
n3|i'm only going to the shop.|solo voy a la tienda.
r3|the freezer aisle.|¿y los congelados?
a3|both hands pull a hat down over the eyes.|las dos manos bajan el gorro hasta taparle los ojos.
n4|i can’t see.|no veo.
r4|that’s the front. here, hold this.|así sabes cuál es el frente. ten.
a4|a flask slides under one arm.|un termo bajo el brazo.
n5|i’ve got a bag.|ya llevo bolsa.
r5|i know. i’ve put one in there too.|ya sé. ahí te puse otro.
a5|a sandwich in foil. the corners get folded in.|un sándwich en papel de aluminio. le doblan las esquinas.
n6|it’s not raining.|no llueve.
r6|it wasn’t when you came in, either.|tampoco llovía cuando entraste.
a6|an umbrella hooks over one arm.|un paraguas colgado de un brazo.
n7|i’ve got an umbrella.|ya llevo paraguas.
r7|that one’s for coming back.|ese es para la vuelta.
a7|an umbrella under the other arm.|otro paraguas bajo el otro brazo.
n8|there’s a bus.|hay autobús.
r8|what if it snows.|¿y si nieva?
a8|a hot-water bottle, buttoned into a wool cover.|una bolsa de agua caliente con funda de lana y botón.
n9|it’s still light.|aún es de día.
r9|here. now it’ll stay that way.|ten. así te dura.
a9|a lamp. it’s already on.|una lámpara. ya viene encendida.
n10|i’ve only got two hands.|solo tengo dos manos.
r10|exactly.|por eso.
a10|two mittens, joined by a string.|dos manoplas unidas por un cordón.
n11|that’s everything.|ya está todo.
r11|this was on the back of the chair.|y esta rebequita que se quedó en la silla.
a11|one more sweater, right down to the cuffs.|otro suéter. un tirón en cada puño.
n12|i can walk from here.|ya puedo ir a pie.
r12|not in just the one scarf.|con una sola bufanda, no.
a12|a striped scarf goes round.|otra vuelta de bufanda, esta de rayas.
n13|i’ve got a hat on.|ya llevo gorro.
r13|this keeps it on.|este sujeta el otro.
a13|a hat settles over the first hat.|un gorro encima del otro.
n14|the door’s right there.|ahí está la puerta.
r14|there’s a draft right there.|justo ahí hay corriente.
a14|another sweater, with a little snowflake.|un suéter con un copo de nieve.
n15|it’s five minutes.|son cinco minutos.
r15|ten if you come back.|diez con la vuelta.
a15|a scarf with a long fringe.|una bufanda de flecos largos.
n16|i’ve got pockets.|tengo bolsillos.
r16|i know. i made them.|ya sé. los hice yo.
a16|a pair of mittens goes into the pockets.|un par de manoplas va a los bolsillos.
n17|there’s no room.|ya no cabe.
r17|this one goes on the outside.|este va por fuera.
a17|a sweater stretches over the rest.|un suéter se estira sobre los demás.
n18|i’m going south.|voy al sur.
r18|you have to turn the corner first.|primero hay que doblar la esquina.
a18|a scarf goes twice around the collar.|dos vueltas de bufanda al cuello.
n19|i’ll take a taxi.|voy en taxi.
r19|those have windows.|esos tienen ventanas.
a19|another hat. the tassel gets straightened.|otro gorro. le enderezan la borla.
n20|i’m late.|es tarde.
r20|i’ve done up the buttons for you.|ya te abroché los botones.
a20|a sweater, already buttoned.|un suéter con los botones abrochados.
n21|i’ll be indoors.|estaré dentro.
r21|that’s where the doors are.|ahí es donde están las puertas.
a21|a scarf is tucked in with one finger.|un dedo mete la punta de la bufanda.
n22|i’ll keep my hands in my pockets.|dejo las manos en los bolsillos.
r22|and how will you wave?|¿y cómo me dices adiós?
a22|mittens with room to wave.|manoplas para decir adiós.
n23|it won’t fit.|no entra.
r23|the wool remembers how.|la lana ya sabe.
a23|the wool gives a little.|la lana cede un poco.
n24|it’s just across the street.|solo cruzo la calle.
r24|that’s the shady side.|de ese lado da la sombra.
a24|another scarf with a knot.|otra bufanda con nudo.
n25|i like the breeze.|me gusta el aire.
r25|leave one ear out.|te dejo una oreja fuera.
a25|a hat leaves one ear out.|un gorro deja una oreja fuera.
n26|i’ll ring if i need anything.|si hace falta, llamo.
r26|what if i’m calling you?|¿y si te estoy llamando yo?
a26|a sweater with a cable down the front.|un suéter con una trenza en medio.
n27|it’ll be warm on the train.|en el tren hace calor.
r27|this is for the platform.|esta es para el andén.
a27|a scarf goes over the last one.|una bufanda sobre la anterior.
n28|the sun’s out.|hay sol.
r28|give it time.|dale tiempo.
a28|a pair of lined mittens.|unas manoplas con forro.
n29|i can borrow one.|me prestan uno.
r29|here. borrow mine.|ten. te presto el mío.
a29|another sweater, soft at the neck.|otro suéter de cuello suave.
n30|i’m practically there.|ya casi llego.
r30|perfect. you can give it back then.|perfecto. ahí me la devuelves.
a30|one more scarf.|una bufanda más.
n31|i really am fine.|voy bien, créeme.
r31|i know. i like doing this.|ya sé. es que me gusta.
a31|two hands fold the brim of a hat.|dos manos doblan el borde de un gorro.
n32|is that the last one?|¿es el último?
r32|on this hook, yes.|de este gancho, sí.
a32|a sweater comes off the hook.|un suéter sale del gancho.
`.slice(1,-1).split('\n').map(s=>s.split('|'))
const words=new Map(table.map(([id,a,b])=>[id,es?b:a])),translate=new Map(table.map(([,a,b])=>[a,b]))
const L=(id,v={})=>words.get(id).replace(/\{(\w+)\}/g,(_,k)=>v[k])
let I=$('#status'),B=$('#link'),observer
function clearShare(){
 observer?.disconnect()
 const box=B.cloneNode(false),info=I.cloneNode(false)
 B.replaceWith(box);I.replaceWith(info);B=box;I=info;B.hidden=true;B.value='';B.setAttribute('aria-label',L('copy'))
 if(es){
  observer=new MutationObserver(()=>{
   for(const node of [I,...I.querySelectorAll('button')])for(const t of node.childNodes)
    if(t.nodeType===3&&translate.has(t.data))t.data=translate.get(t.data)
   if(!B.hidden)B.setAttribute('aria-label',L('link'))
  })
  observer.observe(I,{childList:true,subtree:true})
 }
}
const clean=s=>s.normalize('NFC').replace(/[\u0000-\u001f\u007f-\u009f\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff\ud800-\udfff]/gu,' ').trim().replace(/\s+/gu,' ')
function valid(s,n){
 return typeof s==='string'&&s.length<=1024&&s===clean(s)&&G.letters(s).length<=n&&
  /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)
}
// Only the person at the keyboard gets the light by the door. No marker travels with the words.
function needsLight(value){
 const s=clean(value.slice(0,2048)).normalize('NFD').toLowerCase().replace(/\p{M}/gu,'').replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').replace(/\b(?:me quiero morir|quiero morirme) de (?:la )?risa\b/g,' ')
 return /\b(?:suicid\w*|kill myself|self harm|hurt(?:ing)? myself|end (?:it all|my life)|(?:want|wanna|going|ready) (?:to )?die|dont want to (?:live|be alive|wake up)|wish i (?:was|were) dead|(?:cant|cannot) (?:go on|keep myself safe|do (?:this|it|any of it) any ?more)|(?:not|dont feel|isnt|arent|never feel) safe|unsafe|(?:im|were|i am) in danger|(?:scared|afraid) to (?:go|come) home|(?:hit|hits|hurts|abusing|threatened|beating) me|help me please|please help me|i need help now|no (?:estoy|me siento|estamos) (?:a salvo|segur[oa]s?)|(?:estoy|estamos) en peligro|no quiero (?:vivir|seguir viviendo|despertar)|quiero (?:morir\w*|matarme|desaparecer)|quitarme la vida|hacerme dano|me (?:pega|pegan|hace dano|amenaza|quiero morir)|tengo miedo de (?:volver|ir a casa)|no me dejan salir|no puedo mas|necesito ayuda|socorro)\b/.test(s)||/죽고 싶|안전하지|살려줘|خطر على حياتي|لست بأمان|أريد أن أموت|🆘/u.test(value)
}

const plain=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[’']/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
function hard(s){
 return needsLight(s)||/\b(hospitals?|hospitales|hospitalario|hospitalaria|hospitaliz\w*|hospice|funeral\w*|cemeter\w*|memorial|mourning|grie[ fv]\w*|burial|wake service|died|death|passed away|graveyard|chemo\w*|cancer|surgery|icu|emergency|clinic\w*|rehab|infirmary|nursing home|ward|evacua\w*|exile|refug\w*|deport\w*|prison|detention|flee\w*|shelter|war|evict\w*|escaping|made (?:me|us) leave|leaving because|had no choice|displaced|asylum|forced (?:out|to)|(?:have|has|had|need) to (?:go|leave|move)|no choice|cant (?:go|come|stay|go back)|nowhere to go|not by choice|not safe|leaving home for good|last goodbye|tanatorio|velorio|velatorio|entierro|cementerio|sepelio|fallec\w*|muerte|duelo|urgencias|cirugia|quimio\w*|cuidados intensivos|uci|operacion|albergue|exilio|guerra|huir|huyendo|desalojo|desahucio|(?:tienes|tuviste|tengo|tenemos|tuvo|tuvieron) que (?:ir\w*|salir|march\w*|huir)|no (?:hay|hubo|tenemos) (?:otra|opcion)|a la fuerza|me echaron|me obligaron|nos tuvimos que ir|me tuve que ir|tuve que irme|sin querer ir\w*|no (?:puedo|puedes) (?:volver|quedar\w*))\b/.test(plain(s).replace(/died laughing/g,''))||/🏥|⚰|🪦|병원|장례|مستشفى|جنازة|نزوح|病院|医院|葬礼/u.test(s)
}
function check(v){
 if(!Array.isArray(v)||v.length!==8)throw 0
 const [ver,name,place,line,things,soft,note,count]=v
 if(ver!==1||!valid(name,14)||place!==''&&!valid(place,24)||line!==''&&!valid(line,80)||
  !Array.isArray(things)||things.length>3||!things.every(s=>valid(s,24))||typeof soft!=='boolean'||
  !Number.isInteger(count)||count<0||count>32||!['',1,2].includes(note)&&!valid(note,80)||
  note===''&&count!==0||G.write(v).length>4000)throw 0
 const fields=[name,place,line,...things,typeof note==='string'?note:'']
 const quiet=soft||fields.some(hard)
 if(quiet&&note===1)throw 0
 return {name,place,line,things:quiet?[]:things,quiet,note,count:quiet?0:count,help:fields.some(needsLight)}
}
const packet=(x,note=x.note,count=x.count)=>[1,x.name,x.place,x.line,x.things,x.quiet,note,count]
const url=v=>location.origin+'/sweater/you/'+(es?'?lang=es':'')+'#'+G.write(v)
const closing=x=>x.line||L('call'),answer=x=>x.note===1?L('cold'):x.note===2?L('warm'):x.note
const tag=x=>x.place?L('to',{name:iso(x.name),place:iso(x.place)}):x.name
const demo=check([1,L('sample'),L('shop'),'',[],false,'',0])
const kinds='knit scarf knit hat flask foil left right bottle lamp gloves knit scarf hat knit scarf gloves knit scarf hat knit scarf gloves knit scarf hat knit scarf gloves knit scarf hat knit'.split(' ')
const turn=i=>i<=32?i:12+(i-33)%21
function object(s){
 const t=plain(s)
 if(/\b(scissors|tijeras)\b/.test(t))return 'snip'
 if(/\b(soup|sopa|caldo)\b/.test(t))return 'soup'
 if(/\b(glove|guante|mitten|manopla)\b/.test(t))return 'glove'
 if(/\b(book|libro)\b/.test(t))return 'book'
 if(/\b(keys?|llaves?)\b/.test(t))return 'key'
 if(/\b(flask|termo)\b/.test(t))return 'flask'
 if(/\b(sandwich|bocadillo)\b/.test(t))return 'foil'
 if(/\b(apple|manzana)\b/.test(t))return 'apple'
 return 'bag'
}
// Everything from here to the door is measured from the middle of the rug.
let g
const dark='#361b1c',ivory='#fff2c9',navy='#16384a',red='#be3022',gold='#ffbd47',sea='#116461'
const sheet=(w,h)=>Object.assign(el('canvas'),{width:w,height:h})
function use(c,fn){
 const old=g;g=c.getContext('2d');g.save();g.lineCap=g.lineJoin='round'
 try{fn()}finally{g.restore();g=old}
 return c
}
function at(x=0,y=0,s=1,a=0,h=s){g.save();g.translate(x,y);g.rotate(a);g.scale(s,h)}
function up(){g.restore()}
function fill(f,b,w){
 if(f){g.fillStyle=f;g.fill()}
 if(b){g.strokeStyle=b;g.lineWidth=w||3;g.stroke()}
}
function R(f,x,y,w,h,r=0,b,n){
 g.beginPath();if(r&&g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);fill(f,b,n)
}
function O(f,x,y,w,h=w,a=0,b,n){
 g.beginPath();g.ellipse(x,y,w,h,a,0,T);fill(f,b,n)
}
const paths=new Map()
function shape(d){
 let p=paths.get(d)
 if(!p){p=new Path2D('M'+d);if(paths.size<280)paths.set(d,p)}
 return p
}
function P(f,d,b,n=3){
 const p=shape(d)
 if(f){g.fillStyle=f;g.fill(p)}
 if(b){g.strokeStyle=b;g.lineWidth=n;g.stroke(p)}
}
const Ls=(b,d,n=3)=>P(null,d,b,n)
function grad(x,y,u,v,...c){
 let z=g.createLinearGradient(x,y,u,v);c.forEach((s,i)=>z.addColorStop(i/(c.length-1),s));return z
}
function text(s,x,y,z,w,f=dark,font='600',serif=false){
 g.font=font+' '+z+'px '+(serif?'Georgia,serif':'Jost,system-ui,sans-serif')
 g.textAlign='center';g.textBaseline='middle';g.direction=G.way(s);g.fillStyle=f;g.fillText(s,x,y,w)
}
function labelRows(s,x,y,h,w,n,m,f=dark){
 const a=G.fold(s,n,m)
 a.forEach((v,i)=>text(v,x,y+(i-(a.length-1)/2)*h,h*.92,w,f))
}
function rng(n){return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}
const yarn=use(sheet(144,144),()=>{
 const r=rng(97)
 for(let i=-1;i<=18;i++)for(let j=-1;j<=16;j++){
  at(i*8,j*9+r(),1,r()*.12-.06)
  for(let k of [-1,1]){
   O('#2e112344',k*2,1,1.9,5,-k*.39)
   O('#fffad841',k*1.6,-1,1.42,4.9,k*.42)
  }up()
 }
 for(let j=0;j<520;j++)O(j%3?'#fffdec40':'#33111043',r()*144,r()*144,.68,r()*4,r()*6)
})
const speck=use(sheet(240,240),()=>{
 const v=g.createImageData(240,240),r=rng(81)
 for(let i=0;i<v.data.length;i+=4){
  const a=r()-.49;v.data.fill(a>0?255:5,i,i+3);v.data[i+3]=abs(a)*52
 }
 g.putImageData(v,0,0)
})
const cols=[
 ['#8c2019','#ef5732','#b22319','#631a26'],
 ['#9f561c','#ffcd45','#ec8d19','#a34510'],
 ['#103840','#238780','#0d595e','#092936'],
 ['#942119','#fe5836','#c22718','#711a22'],
 ['#67402a','#ffedb0','#f2c683','#974421'],
 ['#3e2044','#a44367','#782644','#421931']]
function fibre(d,k=0,w=150,y=0){
 const c=cols[k%6]
 P(grad(-w,y,w,y+23,...c),d,dark,4)
 at();g.clip(shape(d));g.globalAlpha*=.67;R(g.createPattern(yarn,'repeat'),-450,-600,900,1600);up()
 Ls('#ffda9857',d,1.4)
}
function ribs(x,y,w,h,k=0){
 at(x,y,w/200,0,h/50)
 fibre('-100 0Q0 9 100 0V45Q0 55 -100 45Z',k,100)
 for(let i=-94;i<100;i+=7){
  const y=5*(1-i*i/10000)
  R('#3311285c',i,y,2.3,43,1);R('#fff1b231',i+3,y,2.4,42,1)
 }
 up()
}
function star(x,y,s,f=ivory){
 at(x,y,s)
 for(let i=0;i<8;i++){g.rotate(T/8);P(f,'0 0L-4 -12L0 -21L4 -12Z')}
 O(gold,0,0,3);up()
}
function fur(x,y,w,h,seed=12){
 const r=rng(seed)
 at(x,y,w/100,0,h/100)
 O(grad(-85,-75,81,84,'#ffd08a','#cd7639','#a74f22','#63241c'),0,0,100,100,0,dark,3)
 for(let j=0;j<770;j++){
  const t=r()*T,a=101*Math.sqrt(r())
  O(j%2?'#ffe5a037':'#55201937',a*cos(t),a*sin(t),.8+r(),2+r()*4,t-1.4+r()*.32)
 }
 up()
}
const face=use(sheet(620,530),()=>{
 g.translate(310,252);g.scale(1.8,1.8)
 fur(0,0,151,124)
 for(let j of [-1,1]){
  at(0,0,j,0,1)
  O('#d65a305c',102,30,27,17,-.18)
  Ls('#592716','60 -43Q72 -51 81 -44',5)
  for(let i=0;i<3;i++)O('#69261992',93+i*9,32-6*(i%2),2)
  up()
 }
 O(grad(-24,0,38,96,'#ffe5a7','#ffcf82','#db854d'),0,42,76,55)
 for(let j of [-1,1])for(let i=0;i<3;i++)O('#a95130',j*(37+9*i),42+(i%2)*7,2)
})
const ear=use(sheet(202,202),()=>{
 g.translate(101,101);g.scale(1.8,1.8)
 fur(0,0,48,51,42);O('#753524',0,3,32,34);O('#e38d60',1,12,25,23)
})
function nose(y){
 at(0,y)
 P(grad(-8,-23,7,22,'#653632','#33191a','#140f17'),'-35 -5Q-36 -23 -2 -23Q37 -22 35 -5C29 25 -24 33 -35 -5Z',dark,3)
 O('#ffdcab',-14,-14,9,3,-.17);up()
}
function caseOf(x){
 at(-207,771,1,-.094)
 R(null,-42,-101,84,63,16,dark,17);R(null,-42,-101,84,63,16,'#c27843',10)
 R('#652b1e',-118,-68,236,162,17,dark,6)
 R(grad(0,-73,0,86,'#e29346','#b75326','#843723'),-117,-73,234,153,18,dark,4)
 R(null,-107,-64,214,134,13,'#f8b560',2)
 for(let j of [-1,1]){
  R('#703125',j*72-10,-72,21,151,5,dark,3)
  R(gold,j*72-16,-43,32,23,5,dark,3);R(dark,j*72-8,-35,16,6)
  O(gold,j*72,61,3)
 }
 Ls('#f5c982','-18 -99L35 -22',3)
 at(17,8,1,.12)
 P('#fff1bd','-88 -34H69L87 -17V19L67 35H-88Z',dark,3)
 O('#84411f',71,0,5)
 text(x.name,-9,x.place?-10:0,26,138)
 if(x.place)text(x.place,-9,15,18,140)
 up();up()
}
// The cuffs come first. The thumb goes in front of the cloth.
function hand(x,y,j,a=0,pinch=0,front=false){
 at(x,y,j,a,1)
 if(!front){
  fibre('-640 -80L-95 -44Q-68 -10 -95 44L-640 102Z',2,270)
  for(let i=0;i<3;i++)star(-158-i*52,0,.76)
  at(-101,-47,1,PI/2);ribs(45,-10,91,48,2);up()
  P(grad(-8,-38,2,40,'#ffe1aa','#f0ab75','#b96345'),'-87 -27Q-53 -22 -34 -32Q-12 -43 31 -48C50 -49 54 -35 39 -29L17 -22L56 -31C75 -36 80 -17 66 -10Q81 1 61 10Q71 22 48 30Q2 53 -51 33L-86 27Z','#70312a',3)
  Ls('#b96047','63 -10Q44 -4 25 -1M61 10Q41 15 23 15',2)
 }else{
  at(-47,22,1,-.21+pinch*.42)
  P(grad(0,-40,6,10,'#ffe6b8','#f1ad77','#cd7553'),'-16 -8Q6 -30 38 -46C63 -59 83 -36 61 -21L34 0Q14 17 -15 10','#903b2b',2.6)
  O('#ffdcb3',53,-35,11,6,-.5);Ls('#c97857','17 -18Q23 -19 26 -13',2);up()
 }
 up()
}
function pair(x,y,d,r,front,pinch=0){
 for(const j of [-1,1])hand(x+j*d,y+j*4,-j,j*r,pinch,front)
}
const jumpers=new Map()
function sweater(k){
 if(jumpers.has(k))return jumpers.get(k)
 const c=use(sheet(660,614),()=>{
  g.translate(330,56);g.scale(2,2)
  fibre('-66 0Q-108 11 -127 46Q-144 134 -148 189Q-165 248 -112 250Q0 265 113 250Q162 249 149 194L127 45Q107 6 66 0Z',k)
  for(let i=-3;i<=3;i++){
   at(i*38,81-i*i*1.28,.84,.033*-i)
   star(0,0,1.1)
   for(let j of [-1,1]){O(ivory,0,j*31,3);O(gold,20,j*17,3)}
   up()
  }
  for(let j of [30,126])Ls('#fff1bd','-125 '+j+'q125 28 250 0',5)
  for(let i=-3;i<=3;i++){
   at(i*38,149-i*i*.94)
   for(let j=0;j<4;j++){
    Ls('#4417215c','-9 0Q-14 7 0 12T10 24',7)
    Ls('#fffab14a','10 0Q10 6 0 12T-9 24',6)
    g.translate(0,19)
   }up()
  }
  ribs(0,219,285,36,k)
  ribs(0,-15,174,47,k)
 })
 jumpers.set(k,c);return c
}
function shirt(k,w,top,bottom){
 at(0,top,w/150,0,(bottom-top)/255)
 g.drawImage(sweater(k),-165,-28,330,307);up()
}
function mitten(x,y,j,k){
 at(x,y,1,j*.21)
 at(0,0,j,0,1)
 fibre('-29 -31H28Q34 -20 32 -1C56 -21 65 8 32 34Q23 76 -13 67Q-46 58 -29 -31Z',k,38)
 star(0,23,.9);ribs(0,-39,65,25,k)
 up();up()
}
function arm(j,n,paw,street){
 // Pivot at the shoulder, allowing the elbows to lift as things accumulate.
 const v=K(n/11),k=n<3?0:n<11?2:3
 const door=j===1&&!street?1-ease(n/1.35):0
 const dx=j*mix(mix(158,300,v),176,door),dy=mix(mix(658,542,v),471,door)
 const x=j*mix(88,154,v),y=570
 const length=Math.hypot(dx-x,dy-y)
 at(x,y,1,Math.atan2(dy-y,dx-x))
 const z=1+v*.61
 at(0,0,length/148,0,z)
 if(n<=0){
  O(grad(0,-45,0,45,'#ca7736','#84361b'),63,0,91,42,0,dark,3)
 }else{
  fibre('-7 -43Q35 -63 130 -37L130 37Q34 59 -7 45Q-49 -3 -7 -43Z',k,110)
  at(99,-1,1,PI/2);ribs(0,-36,80,36,k);up()
 }
 up()
 g.translate(length-149,0)
 if(paw){
  O(grad(146,-30,167,32,'#e5a158','#8a391d'),151,0,35,33,0,dark,3)
  Ls('#6e301d','168 -7l15 2M166 4l16 3',2.6)
 }
 up()
}
function hat(y,w,k,down=1){
 at(0,y,w/165)
 fibre('-151 8Q-159 -111 -90 -148Q-40 -180 -2 -175Q94 -180 140 -104Q157 -67 151 10Z',k,150)
 for(let i=-3;i<=3;i++){
  at(i*40,-90-i*i*.93,.88,-.045*i)
  star(0,0,1.12)
  for(let j of [-1,1])O(ivory,0,31*j,3)
  up()
 }
 Ls(gold,'-136 -56Q0 -26 137 -56',6)
 for(let j=0;j<2;j++)Ls(ivory,'-126 '+(-136+9*j)+'q111 28 253 0',4)
 at(0,-35,1,.035*down)
 ribs(0,0,335,60,k)
 up()
 const r=rng(910)
 at(-4,-179)
 O('#f6c994',0,0,44)
 for(let i=0;i<125;i++){g.rotate(T/125);O(i%3?'#fff0bc':'#eaaa65',0,31,2,10+12*r())}
 O('#ffefc6',-6,-7,29);up();up()
}
function band(y,w,k,i=0){
 at(0,y,w/176,.065*sin(i*11))
 fibre('-160 -42Q-43 -11 156 -44Q185 -47 175 18Q175 44 133 42Q-17 71 -154 44Q-191 41 -177 -19Z',k,178)
 for(let j=-3;j<=3;j++){
  at(45*j,10-1.8*j*j,.72,-.04*j)
  if(i%2)star(0,0,.91)
  else{Ls('#ffdda5bc','-6 -40V42M3 -39V41',6);Ls('#64253280','14 -41V41',3)}
  up()
 }
 up()
}
function tail(y,w){
 at(-w*.49,y,.98,.23)
 fibre('-41 0H49V209Q-9 223 -43 204Z',1,49)
 for(let i=-4;i<=4;i++)Ls(i%2?gold:ivory,(i*10)+' 209l-2 '+(23+7*sin(i*3)),7)
 for(let i=0;i<3;i++)R(i===1?red:ivory,-42,142+i*16,89,9)
 up()
}
function umbrella(j){
 at(j*266,603,1,-j*.32)
 Ls(dark,'0 188V-213q0 -53 41 -48q34 5 26 43',17)
 Ls('#e59342','0 187V-213q0 -53 41 -48q34 5 26 43',9)
 P(j===1?sea:red,'0 165L-49 -166Q-35 -187 -23 -159Q-7 -189 5 -155Q26 -184 33 -159Q44 -171 52 -156Z',dark,4)
 Ls('#fff3c487','-22 -157L0 160L31 -155M5 -155L0 149',4)
 R(gold,-25,-21,50,25,7,dark);O(dark,11,-9,4)
 up()
}
function prop(k,s=''){
 switch(k){
 case 'flask':
  R(grad(-42,0,43,0,'#6c241c','#f98435','#ca381b','#762416'),-43,-87,86,183,18,dark,4)
  for(let j of [-1,1])R(grad(-43,0,42,0,'#474558','#ffefcc','#798798'),-43,j*74-12,86,26,7,dark)
  R(sea,-38,-119,76,50,9,dark);star(0,-6,1.43);break
 case 'foil':
  P(grad(-86,-43,71,57,'#55617e','#fffae9','#9da4ac','#e5ebed','#66798a'),'-77 -49L66 -53L83 -40L80 42L62 55L-71 48L-86 32L-83 -40Z',navy,4)
  Ls('#525569','-81 -29L-21 14H29L79 -36M-77 43L-26 14M70 40L31 16M46 -44L36 -12M-54 -10L-65 20')
  Ls('#fffce6','-76 -40L-19 7H27L66 -37M-47 32L-35 26M44 28L63 14',5)
  R('#c84425',-6,-53,13,106);break
 case 'bottle':
  fibre('-40 -103H40L32 -68Q73 -56 72 -25V63Q73 98 34 97H-39Q-72 97 -72 61V-29Q-72 -58 -32 -68Z',0,73)
  ribs(0,-109,96,46,0);star(0,23,2.2);O(gold,0,-40,12,12,0,dark)
  break
 case 'lamp':
  O('#ffcd4033',0,-32,121);O('#ffdf6655',0,-29,97)
  R('#a46325',-9,-19,18,134,8,dark);O(gold,0,109,55,12,0,dark,4)
  P(grad(-82,0,86,0,'#ce5e19','#ffdb64','#ffffbd','#f49724'),'-50 -92H50L87 10Q0 26 -87 10Z',dark,4)
  Ls('#994c1b','-24 -87L-39 13M24 -87L39 13M-80 -4Q0 10 80 -4')
  O('#fff8bb',0,11,84,10,0,'#c17616')
  Ls(gold,'55 18V76');O(gold,55,76,7);break
 case 'gloves':
  Ls(ivory,'-54 -33Q0 -111 54 -34',5)
  mitten(-52,1,-1,2);mitten(52,1,1,2);break
 case 'glove':mitten(0,0,1,0);break
 case 'snip':
  P('#cbd6d4','-26 14L-12 -4L13 -86L9 -6L27 15L14 22L0 8L-15 23Z',dark)
  for(let j of [-1,1])O(red,25*j,29,21,28,.48*j,dark,4),O(ivory,25*j,29,12,18,.48*j)
  O(gold,0,-3,7,7,0,dark);break
 case 'key':
  O(gold,0,-44,37,37,0,dark);O(navy,0,-44,16)
  P(gold,'-9 -12H9V36H34V55H9V62H28V81H-9Z',dark);break
 case 'soup':
  R('#e98941',-62,-60,124,132,17,dark,5)
  R('#fff3be',-57,-24,114,60,7);O(red,0,6,22);R(sea,-67,-74,134,26,9,dark);break
 case 'apple':
  O(red,-21,5,43,56,-.19,dark);O('#e34527',21,5,43,56,.19,dark)
  Ls('#6f391e','0 -40L8 -80',9);O(sea,26,-65,26,12,-.6);break
 case 'book':
  R(sea,-66,-84,132,164,11,dark);R(ivory,-55,55,121,20,4,dark);star(0,-20,1.6);break
 default:
  P(grad(-96,0,92,2,'#a75c28','#ffd484','#e0a256'),'-94 -59H85L98 82H-90Z',dark,4)
  Ls('#825228','-44 -52Q-43 -147 0 -141Q44 -145 45 -52',9)
  R('#fff2c9',-84,-42,160,111,6,'#8c5133')
  labelRows(s,-3,13,29,149,8,3)
 }
}
const pictures=[null,null]
function imageFile(id){
 return new Promise(resolve=>{
  const a=new Image(),timer=setTimeout(resolve,8000)
  a.onload=()=>{clearTimeout(timer);pictures[id]=a;resolve();refresh()}
  a.onerror=()=>{clearTimeout(timer);resolve()}
  a.src='/sweater/'+(id?'street':'hall')+'.webp'
 })
}
const artReady=Promise.all([imageFile(0),imageFile(1)])
addEventListener('online',()=>pictures.forEach((p,i)=>{if(!p)imageFile(i)}))
function ground(street,pics){
 const im=pics[+street]
 if(im)g.drawImage(im,-400,0,800,1000)
 else{
  R(grad(0,0,0,1000,'#102346','#d27e56','#593133'),-400,0,800,1000)
  for(let i=-5;i<6;i++){
   const y=380+55*cos(i*6.96)
   R('#373043',i*90,y,87,320)
   for(let j=0;j<3;j++)R(gold,i*90+14,y+24+j*78,31,48)
  }
  if(!street){
   for(const j of [-1,1]){
    R('#b75f32',j<0?-400:166,0,235,1000)
    R('#5d3029',j<0?-200:163,0,38,747)
   }
   R('#875034',-400,710,800,300);P('#ab3927','-160 734H160L300 1000H-300Z')
   R(sea,179,60,139,722);O(gold,179,471,20)
   R('#582e21',-400,236,160,66)
  }
 }
}
function hook(t){
 at(-308,266,1,t>0?.7*sin(9*t)*exp(-1.4*t):0)
 Ls('#44241d','0 0V54Q-2 94 24 86Q39 85 35 62',9)
 Ls('#db8930','-2 0V57Q-3 93 24 83Q36 82 33 62',4)
 for(let [x,y,r] of [[0,0,10],[35,61,7]]){
  O('#b76616',x,y,r,r,0,dark,2);O('#ffdf79',x-2,y-3,r*.4)
 }
 up()
}
// The traveling coordinate system has its origin at the threshold.
function head(n,u,t,street){
 const taking=kinds[n]==='knit'&&u<1,blink=cos(t*1.9+1)>.995||taking&&u>.37&&u<.7
 for(let j of [-1,1]){
  let first=n===2?1:-1
  const z=taking?1-.86*ease((u-.24)/.12)+.86*ease((u-(j===first?.55:.693))/.12):1
  at(115*j,340,z,.2*j);g.drawImage(ear,-56,-56,112,112);up()
 }
 g.drawImage(face,-172,294,344,294)
 for(let j of [-1,1]){
  at(j*70,435)
  if(street||blink)Ls(dark,street?'-13 2Q-2 -16 13 2':'-10 1Q0 5 10 1',6)
  else{
   O('#25151b',0,0,11,15);O('#fffad4',-3,-6,3.9)
  }
  up()
 }
 Ls(dark,street?'-26 496Q0 531 26 496':'0 483V502M-12 506Q-5 499 0 502L13 505',4)
 nose(464)
}
const slots={flask:[193,629,.82,.22],foil:[-173,621,.76,-.34],left:[-275,613,1,0],right:[275,613,1,0],bottle:[95,710,.88,.21],lamp:[-246,393,.85,-.1],gloves:[-72,692,.82,.13]}
function objectAt(k,u,label='',index=-1){
 const [x,y,z,r]=index<0?slots[k]:[[-54,742,.84,-.11],[228,749,.83,.14],[91,753,.86,0]][index]
 const j=x<0?-1:1,a=ease(u/.82),dx=mix(j*565,x,a),dy=y-78*sin(PI*a)
 const h=dx+j*(k==='left'||k==='right'?17:51)+j*520*ease((u-.77)/.23)
 if(u<1)hand(h,dy,-j,-.07*j,1)
 at(dx,dy,z,r+j*(1-a)*.41)
 if(k==='left'||k==='right'){g.translate(-x,-y);umbrella(j)}else prop(k,label)
 up()
 if(u<1)hand(h,dy,-j,-.07*j,1,true)
}
function offer(u=0,soft=false){
 const a=ease(u/.33),x=mix(-140,0,a),y=mix(soft?633:588,129,a)
 const pull=ease((u-.28)/.57),settle=sin(PI*ease((u-.75)/.25))
 const top=mix(y,538,pull)-19*settle
 const w=126+43*sin(PI*pull)+21*pull,h=134+104*pull+31*sin(PI*pull)+26*settle
 const d=w+9+550*ease((u-.82)/.18)
 const hy=top+h*(.6+.31*pull)
 pair(x,hy,d,.12,false,.44)
 at(x,0)
 for(const j of [-1,1]){
  at(j*w*.66,top+h*.14,j*(1-pull*.78),j*.58*(1-pull),1-pull*.78)
  fibre('-26 2Q14 -22 31 6L42 108H-28Z',0,38)
  ribs(8,86,76,32,0);up()
 }
 shirt(0,w,top,top+h);up()
 pair(x,hy,d,.12,true,.52)
}
function dress(k,n,u,w,y,street){
 const a=ease((u-.08)/.72),exit=540*ease((u-.79)/.21),bounce=sin(PI*ease((u-.7)/.3))
 if(k==='knit'){
  const top=mix(65,532,a)-bounce*31
  const width=mix(102,w,a)+61*sin(PI*a),h=206+45*a+32*bounce
  pair(0,top+h-31,width+exit,.12,false)
  shirt(n===2?2:3,width,top,top+h)
  pair(0,top+h-31,width+exit,.12,true,.7)
 }else if(k==='hat'){
  const v=mix(-32,street?390:444,a)+bounce*26
  const d=158+exit+21*sin(PI*a)
  pair(0,v,d,-.22,false);hat(v,d-exit,n===3?3:1);pair(0,v,d,-.22,true,.7)
 }else if(k==='scarf'){
  const l=w*1.08,r=-l*cos(3*PI*a),t=sin(PI*a)
  hand(r+24+exit,y+33*sin(T*a)-21,-1,-.2,1)
  at();g.beginPath();g.rect(-l-20,y-130,a<1/3?l+20+r:2*l+40,314);g.clip()
  band(y,w,n===1?1:0,n)
  if(a>2/3){
   g.beginPath();g.rect(-l-20,y-130,l+20+r,314);g.clip()
   band(y+25*(1-a),w,n===1?1:0,n)
  }
  up()
  if(u<.85&&!(a>1/3&&a<2/3)){
   at(r,y,.87,-1.26*(1-a)-.3*t)
   fibre('-38 -27H30L44 255H-32Z',1,42);up()
  }
  hand(r+24+exit,y+33*sin(T*a)-21,-1,-.2,1,true)
 }else objectAt(k,u)
}
function bear(x,p){
 const {n,u,t,street,extras}=p
 const moving=n>=0&&u<1,k=kinds[n],done=moving?n-1:n
 const level=max(0,n-1+u),narrow=K((level-3)/7)
 const w=146+min(level,11)*8.6
 const lift=street?0:narrow*53
 const y=538-lift+(street?38:0)
 // Little shoes stay on the mat until the wool moves.
 for(let j of [-1,1]){
  at(69*j,820-(p.walk||0)*j,1,-.08*j)
  O('#853f23',0,-7,47,70,0,dark)
  O(grad(0,-18,0,49,'#af5130','#6b261c','#381a1d'),12*j,22,63,37,0,dark,4)
  O('#eb9d66',j*26,8,18,5,-j*.25);up()
 }
 const old=done>=0
 arm(-1,level+(old?1:0),true,street)
 arm(1,level+(old?1:0),true,street)
 O(grad(-120,555,121,747,'#faca78','#ba612c','#7c3317'),0,663,135,144,0,dark,5)
 O('#efae61',0,686,87,95)
 if(old){
  shirt(0,w-1,533,801+min(level,7)*2)
  if(done>=2)shirt(2,w,538,783)
  if(done>=11)shirt(3,w,542,746)
 }
 for(let i=6;i<=7&&i<=done;i++)objectAt(kinds[i],1)
 caseOf(x)
 if(level>1)Ls('#783626','-211 668L'+(-167-min(level,11)*10)+' '+(649-min(level,11)*9),14)
 head(n,u,t,street)
 if(done>=1){
  tail(552,w)
  for(let i=0;i<min(7,floor(done/1.5));i++){
   const j=min(7,floor(done/1.5))-1-i
   band(y+49+j*23,w*.82+j*4,[2,4,3,1,2,3,4][j],i)
  }
  band(y,155+min(level,11)*4,1,1)
 }
 for(const i of [4,5,8,9,10])if(i<=done)objectAt(kinds[i],1)
 if(done===25){
  at(-158,329,1,-.23);g.drawImage(ear,-56,-56,112,112);up()
 }
 if(done>=3){
  hat(street?388:440,168+min(level,10),done>=13?1:3)
  if(!street&&done>=6)nose(464)
 }
 if(n>11&&done>=12){
  band(y+19,w*.86,done%2?2:0,done)
  if(kinds[done]==='gloves')objectAt('gloves',1)
 }
 if(street&&done>=1) Ls(dark,'-26 495Q0 522 26 495',4)
 if(n===-1||n===0&&moving){
  const a=p.bring??1
  at(-427*(1-a),90*(1-a));g.globalAlpha*=a;offer(n===-1?0:u,x.quiet);up()
 }
 else if(moving)dress(k,n,u,k==='scarf'?165+min(level,11)*4:w,y,street)
 for(let i=0;i<extras;i++)objectAt(object(x.things[i]),K(extras-i),x.things[i],i)
}
function frame(c,x,p,pics=pictures){
 use(c.canvas,()=>{
  const wide=c.canvas.width>c.canvas.height,street=!!p.street,e=p.exit||0
  g.setTransform(c.canvas.width/800,0,0,c.canvas.height/(wide?420:1000),c.canvas.width/2,0)
  if(wide){
   at(14,-160,1.13);ground(false,pics);up()
   
   at(169,-194,.90);bear(x,p);up()
   R(grad(-400,0,-31,0,'#28111ae9','#401414b9','#41142700'),-400,0,369,420)
   const s=L('title').split(' ')
   for(let i=0;i<2;i++)text(i?s.pop():s.slice(0,-1).join(' '),-240,197+i*69,62,275,ivory,'italic',true)
  }else{
   ground(street,pics)
   if(!street)hook(e>1.5?e-1.5:0)
   const tight=p.n>=3,spin=ease((e-.53)/.54),push=ease((e-1.15)/.76)
   const size=(street?1.035:1)-.18*ease(e/.64)-.52*push
   const feet=880-142*ease(e/.76)-156*push+sin(e*28)*min(1,e*8)*6
   const side=tight?1-.53*spin:1-.22*spin
   const dx=tight?-29*sin(spin*PI):0
   if(e<2.24){
    at(dx,feet,size*side,0,size)
    g.globalAlpha*=1-ease((e-2.12)/.12)
    O('#2b0b206e',-31,-5,307,38)
    g.translate(0,-880)
    bear(x,{...p,street,walk:sin(e*19)*min(1,e*14)*13});up()
   }
   if(tight&&e>.83&&e<1.91){
    const a=ease((e-.83)/.39)-ease((e-1.47)/.44)
    at(0,0,1,0,1);hand(-627+520*a,588-91*a,1,-.25,0);hand(-627+520*a,588-91*a,1,-.25,0,true);up()
   }
   if(e>1.74){
    const d=ease((e-1.74)/.61)
    at(166,50,d,0,1)
    P(grad(0,0,166,0,'#6b381f','#b45b2d','#e69443'),'0 29L113 -45 134 -43 136 715 4 672Z')
    R('#6a3219',1,13,36,670);R('#8b411f',4,10,20,669)
    P('#b56332','0 670L138 710V758L0 691Z')
    Ls('#572120','2 678L141 720',7)
    up()
    at(164,84,-340*d,0,620)
    R(grad(0,0,1,.1,'#152c31','#305550','#214745','#132f36'),0,0,1,1)
    for(const y of [.05,.52]){
     R('#352922',.07,y,.86,.41);R('#295352',.084,y+.01,.846,.395);R(grad(0,y,1,y+.42,'#162f35','#284643','#1a3536'),.11,y+.03,.783,.351)
    }
    up();O('#e19c37',164-308*d,471,15*d,17,0,dark);O('#ffe291',164-304*d,465,5*d,5)
   }
  }
  R(g.createPattern(speck,'repeat'),-400,0,800,wide?420:1000)
 })
}
function timing(x){
 const a=[],n=x.quiet?0:11+x.things.length
 for(let j=0;j<n;j++)a.push(1.04+8.99*(.53*j/n+.47*(1-(1-j/n)**2.4)))
 return a
}
function movie(c,t,x){
 let p={n:-1,u:1,t,extras:0,bring:ease((t-.23)/.71)},caption=''
 if(c.canvas.width>c.canvas.height)p={n:11,u:1,t:2,extras:0}
 else if(x.note){
  p={n:x.count,u:1,t,extras:x.things.length,street:true};caption=answer(x)
 }else if(x.quiet)caption=t>2?closing(x):''
 else{
  const a=timing(x)
  for(let i=0;i<a.length;i++)if(t>=a[i]){
   const u=K((t-a[i])/((a[i+1]||10.37)-a[i]))
   if(i<11){p.n=i;p.u=u}
   else p.extras=i-11+u
  }
  if(t>=a[10]&&x.things.length&&t>=a[11])p.u=1
  p.exit=max(0,t-10.52)
  if(t>=13.06)caption=closing(x)
 }
 frame(c,x,p,x.pics||pictures)
 if(caption)use(c.canvas,()=>{
  g.setTransform(c.canvas.width/800,0,0,c.canvas.height/1000,0,0)
  const rows=G.fold(caption,19,5),s=min(62,292/rows.length);let y=x.quiet?124:x.note?866:368,h=rows.length*s*1.19
  y=min(y,964-h*.5);g.globalAlpha=ease((t-(x.note?0:x.quiet?2:13.06))/.43)
  R('#281c21ed',28,y-h*.5+max(0,h*.5-y+36)-22,744,h+44,22)
  rows.forEach((v,i)=>text(v,400,max(y,h*.5+36)+s*1.19*(i-(rows.length-1)/2),s,685,ivory,'italic',true))
 })
}
// Wool sliding past an ear, the two runs of a zip, brass, wood.
function score(x,kind='movie'){
 const rate=48000,film=kind==='movie',len=film?seconds:kind==='door'?4:1.5
 const b=new AudioBuffer({sampleRate:rate,numberOfChannels:1,length:rate*len})
 const a=b.getChannelData(0),r=rng(18)
 function play(at,d,v,f,h,noise=0,grain=.2){
  let phase=0,low=0,prev=0
  for(let i=0,j=round(at*rate);i<d*rate&&i+j<a.length;i++){
   const u=i/(rate*d)
   phase+=T*mix(f,h,u)/rate
   low+=grain*(2*r()-1-low);prev+=.015*(low-prev)
   a[i+j]+=v*min(1,45*u)*(1-u)**1.7*(sin(phase)+noise*(low-prev))
  }
 }
 function wool(t){
  for(let j=0;j<7;j++)play(t+j*.044,.28+r()*.1,.025+r()*.021,0,0,2.55,.046+j*.014)
 }
 function foley(t,k){
  if(k==='zip')return zip(t)
  if(k==='foil'||k==='bag'){
   for(let i=0;i<47;i++)play(t+r()*.29,.009+r()*.042,.02+r()*.046,0,0,2,.75)
  }else if(k==='flask'||k==='key'||k==='snip'){
   for(const f of [905,1452,2499])play(t+.16,.38,.034, f,f,.14)
   play(t+.18,.09,.081,329,305,.5)
  }else if(k==='left'||k==='right'||k==='lamp'){
   const f=k==='lamp'?931:k==='left'?321:398
   play(t+.06,.22,.1,0,0,1.45,.17)
   play(t+.17,.06,.082,f,f*.8,1,.6);play(t+.205,.076,.068,f*.5,f*.3,1,.36)
  }else if(k==='bottle'||k==='soup'||k==='book'){
   play(t+.08,.24,.129,153,89,.51);play(t+.09,.13,.057,191,150,.71)
  }else{wool(t);if(k==='scarf')wool(t+.27)}
 }
 function zip(t){
  for(let j=0;j<22;j++)play(t+(j<8?.018*j:.36+.011*(j-8)),.042,.075,418+j*35,341+j*20,1,.5)
  play(t+.52,.09,.12,590,240,1)
 }
 function shut(t){
  play(t+.82,.33,.072,71,46,.7)
  play(t+1.78,.65,.027,271,166,1)
  play(t+2.28,.35,.21,112,67,.89);play(t+2.32,.33,.094,79,66,.53)
  play(t+2.33,.085,.12,667,224,1)
  for(let j=0;j<4;j++){
   const f=j%2?1123:1247
   play(t+2.39+j*.32,.31,.029/(j+1),f,f,.23)
   play(t+2.39+j*.32,.23,.017/(j+1),f*2.62,f*2.62,.25)
  }
 }
 if(film){
  play(0,16,.016,0,0,1,.04)
  if(x.note||x.quiet)wool(1)
  else{timing(x).forEach((t,i)=>foley(t,i===2?'zip':i<11?kinds[i]:object(x.things[i-11])));shut(10.52)}
 }else if(kind==='door')shut(0)
 else foley(0,kind)
 return b
}
let ac=null,on=false,retry=false
function label(){
 S.textContent=L(retry?'retry':on?'soundOn':'soundOff')
 S.setAttribute('aria-pressed',String(on))
}
function hush(){G.close(ac);ac=null;G.loud(false);label()}
function fail(a){
 if(a!==ac)return
 on=false;retry=true;hush()
}
function effect(k){
 if(!on||!ac||away||job)return
 try{
  const src=ac.createBufferSource()
  src.buffer=score(null,k);src.connect(ac.destination);src.start()
 }catch{fail(ac)}
}
function listen(){
 if(!on||away||job||ac)return
 let a=null
 try{
  G.loud(true)
  a=ac=new(window.AudioContext||window.webkitAudioContext)()
  const start=a.currentTime
  a.onstatechange=()=>{if(a.state==='interrupted'||a.state==='closed'||a.state==='suspended'&&a.currentTime>start)fail(a)}
  a.resume().catch(()=>fail(a))
  effect('wool')
  setTimeout(()=>{if(a.state!=='running'||a.currentTime<=start)fail(a)},1500)
 }catch{fail(a)}
}
S.onclick=()=>{retry=false;on=!on;if(on)listen();else hush();label()}
let current=demo,mode='',isDemo=true,author=false,away=false,href='',job=null,prepared=null,file=null
let pos,raf=0,last=0,motion=null,drag=null,historyLines=[],no=0
const Q=$('#grip'),A=$('#awake'),script=$('#script'),fields=['name','place','line','thing0','thing1','thing2']
const val=id=>clean($('#'+id).value),show=(s,y)=>$(s).hidden=!y
function make(parent,t,v='',id='',cls=''){
 const e=el(t)
 if(id)e.id=id
 if(cls)e.className=cls
 e.textContent=v;parent.append(e);return e
}
function row(parent=W){return make(parent,'div','','','row')}
function button(parent,id,fn,cls='',k=id){
 const e=make(parent,'button',L(k),id,cls);e.type='button';e.onclick=fn;return e
}
function focusTop(){
 $('h1').focus({preventScroll:true});scrollTo(0,0)
}
function dropFile(){
 file=prepared=null;clearShare();F.textContent=L('film')
}
function stop(){cancelAnimationFrame(raf);raf=0;last=0}
function release(){
 if(!drag)return
 const d=drag;drag=null;pos=d.prev
 try{Q.releasePointerCapture(d.id)}catch{}
}
function reset(){
 release();stop();motion=null;dropFile()
 no=0;historyLines=[];$('#script div').replaceChildren();script.open=false
 pos={n:-1,u:1,t:1,extras:0}
}
function draw(){if(!away&&!job&&!G.reading())frame(C.getContext('2d'),current,pos)}
function refresh(){stop();draw();if(motion&&!away&&!job&&!G.reading())raf=requestAnimationFrame(tick)}
function tick(t){
 raf=0
 if(!motion||away||job||G.reading())return
 if(last&&t-last<32){raf=requestAnimationFrame(tick);return}
 const m=motion
 if(last)m.time+=min(.1,(t-last)/1000)
 last=t
 const u=calm.matches?1:K(m.time/m.len)
 m.update(u);draw()
 if(u===1){motion=null;last=0;m.done()}
 else raf=requestAnimationFrame(tick)
}
function run(len,update,done,k){
 if(k)effect(k)
 motion={len,update,done,time:0}
 if(calm.matches){motion=null;update(1);draw();done()}
 else refresh()
}
function begin(s){
 mode=s;W.replaceChildren();X.replaceChildren()
 M.hidden=s!=='make';show('#tools',s==='ready')
 show('#script',!!historyLines.length&&!['make','ready'].includes(s))
 const inPlay=s==='offer'||s==='pause'
 Q.hidden=!inPlay||current.quiet
 set('#error','');set('#tag',s==='make'?'':tag(current))
 A.hidden=!current.help
 set('h1',L('title'))
}
function say(text,alt){
 set('#voice',[alt,text].filter(Boolean).join(' '))
 C.setAttribute('aria-label',alt||L('start'))
}
function record(...lines){
 const v=lines.filter(Boolean).join('\n')
 if(!v)return
 if(historyLines.length>=72){historyLines.splice(1,1);$('#script div').children[1]?.remove()}
 historyLines.push(v)
 const e=make($('#script div'),'p',v);e.dir='auto'
}
function big(v){
 stop();G.bigger(v)
 const d=$('#bigger')
 d.setAttribute('aria-label',L('read'));set('#bigger button',L('close'));d.onclose=refresh
}
function reading(v,id){
 const e=button(W,id,()=>big(v),'bare','read')
 e.dir='auto';e.textContent=v;e.setAttribute('aria-label',v+' · '+L('read'))
}
function skip(){button(X,'skip',()=>finish(true))}
function offerStart(x,example=false,fromMaker=false){
 reset();isDemo=example;author=fromMaker;current=x
 begin('offer');say(L('title'),L(x.quiet?'hold':'offer'))
 if(x.quiet){
  reading(closing(x),'lineEnd');say(closing(x),L('hold'))
  endActions()
 }else{
  record(L('offer'),L('title'));choices()
 }
 refresh()
}
function choices(){
 const first=pos.n<0,i=turn(no+1)
 if(!first){
  const a=$('#lastNo').textContent,b=$('#say').textContent
  begin('pause');make(W,'p',a,'lastNo');make(W,'p',b,'say')
  say(b,L('a'+no))
 }
 const a=row()
 button(a,'no',()=>dressNext(false),'main','n'+i)
 button(a,'take',()=>dressNext(true),'',first?'try':'leave')
 make(W,'p',L(kinds[i]==='scarf'?'wrap':'guide'),'guide')
 skip()
 if(author)button(X,'edit',()=>ready(current))
 if(!first){
  button(X,'fine',()=>dressNext(false,0,true),'','n1')
  $('#no').focus({preventScroll:true})
 }
}
function layer(i,u){pos={n:i,u,t:1+i*.43+u*.38,extras:0}}
function wear(i,start,done){
 const len=(i===0?1.37:kinds[i]==='scarf'?1.12:.95)*(1-start)
 run(max(.15,len),u=>layer(i,mix(start,1,u)),done,i===2?'zip':kinds[i])
}
function dressNext(yes,start=0,fine=false){
 if(motion||job||!['offer','pause'].includes(mode))return
 release()
 const first=no===0
 if(yes&&!first){extras(0);return}
 begin('busy');skip()
 if(yes){
  say(L('try'),L('first'))
  wear(0,start,()=>{
   record(L('try'),L('first'),L('fit'),L('fit2'),L('fits'))
   make(W,'p',L('fit'),'lastNo');make(W,'p',L('fit2'),'say');say(L('fit2'),L('fits'))
   run(1.6,()=>{},()=>extras(0))
  })
  return
 }
 no=turn(no+1)
 const a=L(fine?'n1':'n'+no),b=L(fine?'m'+(no%6):'r'+no),d=L('a'+no)
 record(a,b,first?L('first'):'',d)
 make(W,'p',a,'lastNo');make(W,'p',b,'say')
 say(b,(first?L('first')+' ':'')+d)
 const next=()=>wear(no,start,choices)
 if(first&&!start)wear(0,0,next);else next()
}
function extras(i){
 if(i>=current.things.length)return exitDoor()
 begin('busy');skip()
 const s=current.things[i],k=object(s),v={thing:iso(s)}
 const phrase=L('extra',v),alt=L('carry',v)+' '+L(k==='bag'?'bag':'asIs',v)
 make(W,'p',phrase,'say');say(phrase,alt);record(phrase,alt)
 run(1.35,u=>{pos.extras=i+ease(u*1.36)},()=>extras(i+1),k)
}
function exitDoor(){
 begin('busy');skip()
 const tight=pos.n>=3,a=L(tight?'side':'go'),b=tight?L('push'):L('go')
 make(W,'p',a,'say');record(a,tight?b:'');say(a,b)
 run(3.2,u=>{pos.exit=u*3.2},()=>finish(false),'door')
}
function finish(jump){
 stop();release();motion=null
 if(jump){pos.n=no;pos.u=1;pos.extras=current.things.length}
 pos.exit=3.2
 begin('end')
 record(L('out'),closing(current))
 reading(closing(current),'lineEnd');say(closing(current),L('out'))
 endActions();refresh();focusTop()
}
function endActions(){
 if(!author){
  const a=row()
  if(!current.quiet)button(a,'cold',()=>respond(1),'main')
  button(a,'warm',()=>respond(2),current.quiet?'main':'')
  const l=make(W,'label',L('own'))
  const e=make(l,'textarea','','own')
  e.rows=2;e.dir='auto';e.autocomplete='off'
  e.oninput=()=>{set('#error','');A.hidden=!(current.help||needsLight(e.value))}
  button(W,'return',()=>{
   const v=clean(e.value)
   if(!valid(v,80)){set('#error',L('badLine'));e.focus();return}
   respond(v)
  })
 }
 if(author)button(X,'edit',()=>ready(current),'','cancel')
 if(!current.quiet)button(X,'again',()=>{offerStart(current,isDemo,author);focusTop()})
}
function respond(v){
 const a=packet(current,v,no)
 if(G.write(a).length>4000){set('#error',L('short'));return}
 const x=check(a)
 ready(x,true)
 if(!isDemo)send()
}
function ready(x,reply=false){
 reset();current=x
 if(!reply)isDemo=false
 begin('ready')
 if(x.note){
  pos={n:x.count,u:1,t:2,street:true,extras:x.things.length}
  reading(answer(x),'answer')
  say(answer(x),L(x.quiet?'quietHere':'arrived'))
  if(!reply||isDemo)show('#tools',false)
  if(reply){
   button(X,'back',()=>{
    clearShare();current=check(packet(x,'',0));no=x.count;author=false
    if(current.quiet)offerStart(current,isDemo);else finish(true)
   },'','cancel')
  }
 }else{
  reading(closing(x),'lineEnd')
  say(closing(x),L(x.quiet?'hold':'offer'))
  button(X,'test',()=>{offerStart(current,false,true);focusTop()},'','example')
  button(X,'edit',()=>maker(true))
 }
 refresh();focusTop()
}
function send(){
 if(away||job||isDemo||mode!=='ready')return
 clearShare();G.send(url(packet(current)),{info:I,box:B})
}
$('#send').onclick=send
function maker(resume=false){
 reset()
 if(!resume){M.reset();$('#more').open=false}
 current=demo;begin('make');preview();focusTop();$('#name').focus({preventScroll:true})
 button(X,'cancel',load)
}
function formData(){
 const [name,place,line,...a]=fields.map(val)
 const things=a.filter(Boolean),soft=$('#soft').checked
 return [1,name,place,line,things,soft,'',0]
}
function preview(){
 const v=formData(),texts=[v[2],v[3],...v[4]]
 texts.push(v[1]);const quiet=v[5]||texts.some(hard),help=texts.some(needsLight)
 A.hidden=!help;show('#calm',quiet)
 $('#more').hidden=quiet&&!v[4].length
 current={...demo,name:valid(v[1],14)?v[1]:'',place:valid(v[2],24)?v[2]:'',quiet,help}
 C.setAttribute('aria-label',L(quiet?'hold':'offer'))
 set('#error','');draw()
}
M.oninput=preview
M.onsubmit=e=>{
 e.preventDefault()
 const v=formData()
 for(const [i,id] of fields.entries()){
  const s=val(id)
  if((i===0||s)&&!valid(s,[14,24,80,24,24,24][i])){
   set('#error',L(['badName','badPlace','badLine'][i]||'badThing'));$('#'+id).focus();return
  }
 }
 if(v[5]||[v[1],v[2],v[3],...v[4]].some(hard)){v[4]=[];v[5]=true}
 if(G.write(v).length>3000){set('#error',L('short'));return}
 ready(check(v))
}
$('#make').onclick=()=>maker()
Q.onpointerdown=e=>{
 if(drag||e.button||!e.isPrimary||motion||job||away)return
 try{Q.setPointerCapture(e.pointerId)}catch{return}
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,w:C.getBoundingClientRect().width,i:turn(no+1),v:0,prev:pos}
}
Q.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return
 const d=drag,s=kinds[d.i]==='scarf'
 const x=abs(e.clientX-d.x),y=e.clientY-d.y
 const v=K((s?max(x,no?y:0):max(y,.3*x))/(d.w*.38))
 d.v=v
 if(!calm.matches){
  if(!no&&y>x&&y>5){d.take=true;layer(0,K(y/(d.w*.38)))}
  else if(v>0){d.take=false;layer(d.i,v)}
  draw()
 }
}
Q.onpointerup=e=>{
 if(drag?.id!==e.pointerId)return
 const d=drag,dx=abs(e.clientX-d.x),dy=e.clientY-d.y
 release()
 const take=!no&&dy>dx&&dy>8
 if(take||max(dx,dy)>9)dressNext(take,calm.matches?0:take?K(dy/(d.w*.38)):d.v)
 else draw()
}
Q.onpointercancel=Q.onlostpointercapture=e=>{if(e.pointerId===drag?.id){release();draw()}}
addEventListener('resize',()=>{if(drag){release();draw()}})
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
 if(away||mode!=='ready')return
 if(file)return share(file)
 let ready=prepared,x=ready?.x||{...current,pics:pictures.slice()}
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
   rec=new(window.AudioContext||window.webkitAudioContext)();rec.resume().catch(()=>{})
  }catch{}
  let sound=ready?.sound,blob
  if(!sound){
   ;[sound]=await Promise.all([score(x),fonts,artReady])
   if(signal.aborted)return
   x.pics=pictures.slice();if(plan&&plan.how!=='fast'){prepared={x,sound};return}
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
function load(){
 href=location.href;job?.abort();release();stop()
 $('#bigger[open]')?.close()
 on=false;retry=false;hush();set('#bad','')
 if(location.hash||/\/you\/?$/.test(location.pathname)){
  try{
   const x=check(G.read())
   if(x.note){isDemo=false;ready(x);return}
   offerStart(x);return
  }catch{set('#bad',L('lost'))}
 }
 offerStart(demo,true)
}
function navigate(){if(href!==location.href)load()}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
G.nap(()=>{
 away=true;release();job?.abort();stop();on=false;retry=false;hush()
},()=>{away=false;navigate();refresh()})
if(calm.addEventListener)calm.addEventListener('change',refresh);else calm.addListener?.(refresh)
for(const [id,k] of Object.entries({make:'make',who:'name',where:'place',last:'last','check span':'soft',calm:'gentle','more summary':'more',ready:'ready',awake:'awake',send:'send','script summary':'book',privacy:'privacy'}))set('#'+id,L(k))
$('#line').placeholder=L('call')
for(let i=0;i<3;i++){
 const lab=make($('#more div'),'label',L('add')),e=make(lab,'input','','thing'+i)
 e.dir='auto'
}
load()
const loaded=Promise.all([fonts,artReady]).then(refresh)
window.sweater={seconds:16,ready:loaded,draw:(ctx,t)=>movie(ctx,16*K((+t||0)/16),demo)}
})()