/* You don’t have to answer this. For somebody with eleven messages they can’t face: a note, and two moles in overalls who are already taking the reply button away. Four screws, a trolley, a docket, and it only goes through the door on the diagonal. It all happens by itself, and there’s a biscuit at the end. If they’d like the button back, they bring it, and don’t say a word: pointcast.xyz/noreply/
 * By Astra (GPT-6.3), December 27, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=k=>document.createElement(k),
 C=$('#picture'),D=$('#door'),Rtn=$('#returned'),W=$('#work'),M=$('#more'),S=$('#sound'),
 I=$('#status'),B=$('#link'),F=$('#film'),post=$('#post'),H=$('h1'),
 home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),seconds=12,
 {sin,cos,PI,min,max,abs,round,floor}=Math,T=2*PI,
 K=t=>max(0,min(1,t)),step=(a,b,t)=>{let u=K((t-a)/(b-a));return u*u*(3-2*u)},
 band=(t,a,b,c,d)=>step(a,b,t)-step(c,d,t),mix=(a,b,t)=>a+(b-a)*t,
 rand=k=>()=>((k=Math.imul(1664525,k)+1013904223>>>0)/4294967296),
 now=()=>performance.now()/1000
let lang=home
const words=`
home pointcast|pointcast
title you don't have to answer this.|no hace falta que contestes.
sample i saw a dog with your haircut.|vi un perro con tu mismo corte de pelo.
make write a note|escribir
watch watch the move|ver la mudanza
again play it again|otra vez
back go back|volver
pause pause|pausa
resume resume|seguir
skip just the note|solo la nota
read the move in words|mudanza en texto
large the note in large print|nota en letra grande
close close|salir
reply reply|contestar
return actually, could i have that back?|siempre sí, ¿me lo regresan?
replyTitle a note back|una nota de vuelta
answer write a reply|contestar
paw got it.|lo vi.
pawDesc a paw print beside the note.|una huella junto a la nota.
write a note for someone|una nota para alguien
yourLine your words · up to 90 letters|tu mensaje · hasta 90 letras
sheet extras, if any · up to three|si quieres, hasta tres extras
item0 the stack of dishes|los trastes
item1 monday morning|el lunes por la mañana por la mañana
item2 the plant with high expectations|la planta tan exigente
item3 the meeting that could’ve been a note|la junta que pudo ser un recado
item4 the clothes on the chair|la ropa de la silla
item5 the sock without a partner|el calcetín sin pareja
small the button goes first, then the clock, the check marks, the dots and the rug.|primero el botón. luego el reloj, las palomitas, los puntitos y el tapete.
limit three fit. tap a checked item to take it off.|caben tres. toca uno marcado para quitarlo.
quiet just the button, in silence|solo el botón, sin ruido
soft just the button, in silence.|solo el botón, sin ruido.
question there’s a question in your note. you can send it as it is.|hay una pregunta en tu nota. puedes mandarla así.
empty put a few words on the paper.|escribe algo en el papel.
long up to 90 letters fit on the paper.|en el papel caben hasta 90 letras.
short a little shorter for the link, please.|un poco más corto para que quepa en el enlace.
see preview the note|ver la nota
ready your note|tu nota
edit change it|editar
new another note|otra nota
noOpen this page tells no one you opened the note.|esta página no avisa a nadie que abriste la nota.
privacy anyone with the link can read the note.|quien tenga el enlace puede leer la nota.
broken part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes una de muestra.
safe if you’re not safe,|si corres peligro,
awake help is here|hay ayuda
nothingToDo nothing to press. the note is yours.|no hace falta tocar nada. la nota es tuya.
hold prop the door open|mantener la puerta abierta
held the door is propped open.|la puerta se queda abierta.
loose the wedge is out.|ya quitaron la cuña.
one one.|una.
two two.|dos.
mind0 mind the paint.|aguas con la pintura.
mind1 it’s on the sheet.|aquí viene apuntado.
mind2 easy, bert.|despacito, chava.
begin0 on three, bert.|a la de tres, chava.
begin1 we said three.|quedamos en tres.
begin2 we always say three.|como siempre.
flat not that way.|de frente no.
side nor that way.|de ladito tampoco.
angle same as the piano.|igual que el piano.
paint it was like that.|así estaba.
paint2 it is now.|ya quedó como estaba.
ticks mind the draft.|que no les dé el aire.
dots left a cap.|se le quedó la gorra.
parcel and {thing}.|también {thing}.
intro two moles in overalls have a trolley and a docket. four screws hold the reply button in place.|dos topos de overol traen un carrito y una orden de trabajo. el botón de contestar tiene cuatro tornillos.
lift they undo the screws. they agree to lift on three. on two, up it goes.|quitan los tornillos. quedan en levantarlo a la de tres. al decir «dos» ya lo levantaron.
jam the button won’t go through the door flat. sideways won’t do either. diagonally, it fits.|el botón no pasa de frente ni de lado. en diagonal, sí.
scuff a scuff on the doorframe. one wets a thumb and rubs it out.|un rayón en el marco. uno se moja el pulgar y lo borra.
clock back they come for the clock.|regresan por el reloj.
checks the two check marks keep floating up. a paw on each.|las dos palomitas se les escapan. una pata en cada una.
march three dots follow like ducklings. the last one goes back for a hat.|los tres puntitos salen en fila como patitos. el último vuelve por su gorra.
load they wheel out {thing}.|se llevan {thing}.
rug they roll up the rug and take it too.|enrollan el tapete y también se lo llevan.
end a note in the sunlight and a cookie on a saucer.|una nota al sol y una galleta en un platito.
solemn two moles take off their caps. they carry the reply button out quietly.|dos topos se quitan la gorra. se llevan el botón de contestar en silencio.
alone the note in the afternoon light.|la nota a la luz de la tarde.
bring without a word, they bring the button back, plug it in and step aside.|sin decir nada, traen el botón, lo conectan y se hacen a un lado.
plug the reply button is back in its place.|el botón de contestar está en su sitio.
send send it|enviar
film as a video|en video
save send or save|compartir
recordFilm tap to record|grabar
progress cancel · {n}%|parar · {n}%
fail no video this time. try the link.|no salió el video. prueba con el enlace.
nothing if it didn’t save, open this page in your browser.|si no se guardó, abre la página en tu navegador.
mp4 note.mp4|nota.mp4
webm note.webm|nota.webm
show show the link|ver enlace
copyIt copy the link|copiar enlace
instruction use copy or press and hold|toca copiar o mantén el dedo encima
copied link copied |enlace copiado 
copy copy link|copiar
manual the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
on sound on|con sonido
off sound off|sin sonido
retry retry sound|reintentar
english English|English
spanish español|español
`
const dict=new Map(words.trim().split('\n').map(l=>{let j=l.indexOf(' ');return [l.slice(0,j),l.slice(j+1).split('|')]}))
const tr=(l,k,v={})=>dict.get(k)[l].replace(/\{(\w+)\}/g,(_,s)=>v[s]),L=(k,v)=>tr(lang,k,v),
 iso=s=>'\u2068'+s+'\u2069',clean=s=>s.normalize().replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff]/gu,'').trim().replace(/\s+/gu,' '),
 letters=s=>G.letters(s),normal=s=>s.normalize('NFKD').toLowerCase().replace(/[\p{M}\p{Cf}’']/gu,'').replace(/[^\p{L}]+/gu,' ').trim()
function danger(s){
 const t=normal(s).replace(/\b(?:i m|i am)\b/g,'im').replace(/\b(won|don|can|isn) t\b/g,'$1t')
 if(/\b(?:(?:im not (?:going to|gonna) be|i (?:wont|will not) be|i might not be|i may not be) (?:here|around|with you|alive) (?:for )?(?:much )?(?:longer|long|tomorrow)|i dont want to (?:be (?:here|alive|around)|exist)|i cant keep doing this|nobody would (?:even )?notice|i wish i (?:were|was) dead|i dont want to go back there|doesnt let me (?:leave|go)|im being hurt|i want to disappear)\b/u.test(t))return true
 if(/\b(?:(?:ya )?no (?:voy a estar|estare|me queda|creo (?:que )?(?:vaya a estar|estar)) (?:por aqui |aqui |con ustedes |con vosotros |contigo )?(?:mucho )?(?:mas tiempo|tiempo|mucho|mas)|me queda poco tiempo|ya no (?:quiero (?:seguir|estar aqui)|puedo seguir(?: asi)?|aguanto)|no puedo seguir asi|no (?:me |nos )?deja[n]? (?:irme|irnos|salir|volver)|no quiero volver (?:a casa|ahi|alla)|me da miedo volver|ojala (?:no despierte|me muera)|me quiero hacer dano|estoy en riesgo)\b/u.test(t))return true
 return /\b(?:i cant keep myself safe|i cant go on|cant do this any more|no aguanto mas|no quiero seguir viviendo|no estoy a salvo|me estan siguiendo|cant do this anymore|cannot do this any ?more|no puedo con esto|unsafe|i am not safe|do not feel safe|i dont think i can keep going|im being followed|cant keep going|me estan vigilando|me quiero morir|no quiero despertar|tengo miedo de volver|in danger|in trouble at home|i need a safe place|cannot go home|i want to end it|i am being abused|he hit me|she hit me|not safe|isnt safe|dont feel safe|not feeling safe|cant go home|afraid to go home|scared to go home|scared of|im scared|im afraid|i am scared|i am afraid|help me|i need help|being (?:abused|hurt|followed|threatened)|following me|wont let me (?:leave|go)|trapped|domestic violence|(?:hit|hits|hitting|hurt\w*|beat\w*|kill\w*|abus\w*|attack\w*|threaten\w*|chok\w*) (?:me|us|myself)|end my (?:own )?life|self harm|suicid\w*|want to die|dont want to live|dont want to wake up|cant go on|overdos\w*|emergency|en peligro|me esta haciendo dano|me da golpes|me abuso|tengo mucho miedo|ya no quiero vivir|no (?:estoy|es|estamos|me siento) (?:a salvo|segur[oa]s?(?! de | si ))|me siento insegur[oa]|tengo miedo|me da miedo|auxilio|socorro|ayudame|necesito ayuda|me persigue\w*|no puedo salir|no puedo volver a casa|no me dejan? (?:ir|salir)|(?:me|nos) (?:estan? )?(?:peg\w*|golpe\w*|amenaz\w*|lastim\w*|maltrat\w*|acosa\w*|siguen?|siguiendo|haciendo dano|hizo dano|hacen? dano|tienen encerrad\w*|quiere matar|van? a (?:matar|pegar|hacer dano))|quiero morir\w*|quiero matarme|me quiero matar|quitarme la vida|hacerme dano|no quiero vivir|no puedo mas|emergencia)\b/u.test(t)||/🆘|في خطر|ساعدني|لست بأمان|بخاف|انتحار|도와줘|살려줘|위험해|죽고 싶|무서워/u.test(s)
}
function serious(s){
 const text=normal(s).replace(/\b(?:me muero de (?:risa|ganas)|muert[oa] de (?:risa|sueno)|pan de muerto|dying to (?:see|hear|know|meet)|(?:he|she) passed (?:the|his|her|an?) (?:test|exam|ball)|(?:we |i )?lost (?:my|the|our|your) (?:keys?|phone|socks?|game|bet|bus)|perdi (?:las llaves|el partido|el autobus|el camion|mi celular))\b/g,' ')
 if(/\b(?:the (?:scan|biopsy|test results) came back|the scan is|sorry about your (?:mom|dad|mum)|ya (?:llegaron|salieron) los resultados|le dieron el diagnostico|se me murio|acaba de fallecer)\b/.test(text))return true
 return danger(s)||/\b(?:he passed|she passed|we had to say goodbye|had to put (?:him|her|them|my dog|my cat) (?:down|to sleep)|did not make it|didnt make it|is gone|is dying|no lo logro|no salio bien|nos despedimos|mal resultado|malas noticias|bad news|awful news|died|dies|dead|death|dying|passed (?:away|on)|gone forever|(?:dad|daddy|mom|mommy|mum|mummy|papa|grandma|grandpa|she|he|grandad|nan) (?:is |has )?gone|lost (?:dad|mom|mum|grandma|grandpa)|didnt wake up|did not make it|has left us|did not survive|in intensive care|not coming (?:back|home)|lost (?:my|the|our|a|your|her|his|him|them)|we lost|didnt make it|didnt survive|no longer with us|heartbroken|funeral|grie\w*|condolences|mourn\w*|sorry for|im so sorry|not ok\w*|im sad|depress\w*|broke up|divorc\w*|im sick|very ill|sick|hospital\w*|ambulance|injured|accident|diagnos\w*|cancer|chemo\w*|hospice|surgery|miscarri\w*|terrible|hurt\w*|traged\w*|murder\w*|killed|fired|laid off|malas? noticias?|murio|morir\w*|muer\w*|falleci\w*|se nos fue|nos ha dejado|no desperto|acaba de morir|ya no esta|se fue para siempre|no va a volver|no sobrevivio|perdi\w*|lamento\w*|lo siento mucho|pesame|duelo|funeral|entierro|velorio|estoy triste|no estoy bien|terminamos|separamos|divorci\w*|enferm\w*|grave|accidente|ambulancia|operacion|quimio\w*|ingresad\w*|me despidieron|desgracia|dolor|me duele|nos dejo)\b/u.test(text)||/💔|🕊|😢|😭|وفاة|مات|توفي|المستشفى|돌아가셨|세상을 떠|죽었|아파|병원/u.test(s)
}
function question(s){
 if(/\b(?:are you (?:picking up|getting)|can you pick up|(?:vas a|puedes|podrias) (?:pasar por|recoger|ir por|buscar)|(?:pasas|vas) por (?:los|las)|recoges a (?:los|las)|buscas a (?:los|las))\b/.test(normal(s)))return true
 return /[?¿؟？⁇⁈⁉❓❔]/u.test(s)||/^(?:how are|how did|how was|what (?:do|did|is|are)|where (?:do|are|is)|when (?:can|will)|(?:would|do|could|can|will|did|are|have) you|is it|what time|how long|whats|whens|wheres|hows|would it|any news|te parece|estas bien|como (?:estas|te fue|sigues|va|te va|andas)|que tal|me (?:llamas|dices|avisas)|(?:puedes|quieres|podrias|tienes|sabes) )\b/u.test(normal(s))
}
const valid=s=>typeof s==='string'&&s.length>0&&s.length<=2700&&s===clean(s)&&letters(s).length<=90&&
 /[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&!/[\p{Cc}\ud800-\udfff]/u.test(s)
const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),v=>v.toString(16).padStart(2,'0')).join('')
// [version, language, random ticket, note/answer/paw, text, docket, caps off]
function data(l,id,k,s,a=[],plain=false){
 const soft=!!plain||serious(s)
 return [1,l,id,k,s,soft||k?[]:a.slice(),+soft]
}
function parse(x){
 if(!Array.isArray(x)||x.length!==7)throw 0
 let [v,l,id,k,s,a,b]=x
 if(v!==1||![0,1].includes(l)||typeof id!=='string'||!/^[a-f0-9]{24}$/.test(id)||
  ![0,1,2].includes(k)||!valid(s)||!Array.isArray(a)||a.length>3||new Set(a).size!==a.length||
  a.some(i=>!Number.isInteger(i)||i<0||i>5)||![0,1].includes(b)||(k||b)&&a.length||
  k===2&&(s!==tr(l,'paw')||b)||G.write(x).length>3950)throw 0
 return data(l,id,k,s,a,b)
}
const sample=l=>data(l,'000000000000000000000000',0,tr(l,'sample'),[4])
const url=x=>location.origin+'/es/noreply/you/#'+G.write(x)
const ink='#2d2225',cream='#fff4d1',teal='#1d5956',red='#b83923',brass='#c88132',gold='#ffc45a'
let g
function use(c,f){
 let old=g;g=c;g.save();g.lineJoin=g.lineCap='round'
 try{f()}finally{g.restore();g=old}
}
function layer(w,h,f){
 let a=el('canvas');a.width=w;a.height=h;use(a.getContext('2d'),f);return a
}
function at(x=0,y=0,z=1,a=0,v=z){g.save();g.translate(x,y);g.rotate(a);g.scale(z,v)}
function up(){g.restore()}
function fade(f){g.globalAlpha*=K(f)}
function grad(x,y,X,Y,...colors){
 let a=g.createLinearGradient(x,y,X,Y);colors.forEach((c,i)=>a.addColorStop(i/(colors.length-1),c));return a
}
function glow(x,y,r,...colors){
 let a=g.createRadialGradient(x,y,0,x,y,r);colors.forEach((c,i)=>a.addColorStop(i/(colors.length-1),c));return a
}
function brush(c,b,w){
 if(c){g.fillStyle=c;g.fill()}
 if(b){g.strokeStyle=b;g.lineWidth=w;g.stroke()}
}
function R(c,x,y,w,h,r=0,b,d=1){
 if(!r&&!b){g.fillStyle=c;g.fillRect(x,y,w,h);return}
 r=min(r,w/2,h/2)
 g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r)
 g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();brush(c,b,d)
}
function O(c,x,y,u,v=u,a=0,b,w=1){
 g.beginPath();g.ellipse(x,y,u,v,a,0,T);brush(c,b,w)
}
const paths=new Map()
function P(c,s,b,w=1){
 let p=paths.get(s)
 if(!p){p=new Path2D('M'+s);if(paths.size<300)paths.set(s,p)}
 if(c){g.fillStyle=c;g.fill(p)}
 if(b){g.strokeStyle=b;g.lineWidth=w;g.stroke(p)}
}
function pen(c,w,s){P(null,s,c,w)}
function line(c,w,x,y,u,v,a,b){
 g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y)
 if(a===undefined)g.lineTo(u,v);else g.quadraticCurveTo(u,v,a,b)
 g.stroke()
}
const serif='Georgia,"Times New Roman",serif',sans='Jost,system-ui,sans-serif'
function type(s,x,y,n,width,c=ink,font=serif,weight='italic bold'){
 g.font=weight+' '+n+'px '+font;g.direction=G.way(s);g.textAlign='center';g.textBaseline='middle'
 g.fillStyle=c;g.fillText(s,x,y,width)
}
function rows(s,x,y,w,h,size,color=ink,bold=false){
 const a=letters(s),family=/[^\u0000-\u024F\u2000-\u206f]/u.test(s)?sans:serif
 g.direction=G.way(s);g.textAlign='center';g.textBaseline='middle';g.fillStyle=color
 for(let n=size;n>=12;n-=2){
  g.font=(family===sans?'500':bold?'italic bold':'italic')+' '+n+'px '+family
  let lines=[],i=0
  while(i<a.length){
   let j=i,cut=-1,word=''
   while(j<a.length){
    if(a[j]===' ')cut=j
    if(j>i&&g.measureText(word+a[j]).width>w)break
    word+=a[j++]
   }
   if(j<a.length&&cut>i)j=cut
   lines.push(a.slice(i,j).join(''));i=j
   while(a[i]===' ')i++
  }
  if(lines.length*n*1.2>h&&n>13)continue
  let lh=min(n*1.2,h/lines.length)
  lines.forEach((s,i)=>g.fillText(s,x,y+(i-(lines.length-1)/2)*lh,w))
  return n
 }
}
let grain
function texture(w,h){
 grain||=layer(256,256,()=>{
  let d=g.createImageData(256,256),r=rand(412)
  for(let i=0;i<d.data.length;i+=4){
   let v=r()>.48?255:36
   d.data[i]=v;d.data[i+1]=v-12;d.data[i+2]=v-24;d.data[i+3]=floor(37*r()**2)
  }
  g.putImageData(d,0,0)
 })
 g.fillStyle=g.createPattern(grain,'repeat');g.fillRect(0,0,w,h)
}
function shadow(x,y,w,h){
 at(x,y,1,0,h/w);O(glow(0,0,w,'#2b1014ac','#3c131a50','#34140e00'),0,0,w);up()
}
function flower(c,x,y,z=1){
 at(x,y,z)
 for(let j=0;j<6;j++){g.rotate(T/6);O(c,0,-6,2.4,4.5)}
 O(c,0,0,2);up()
}
let backdrop
function room(){
 backdrop||=layer(1200,1500,()=>{
  g.scale(1.5,1.5);g.translate(0,60)
  R(grad(0,-60,650,680,'#56827a','#b9b989','#92a278','#4b756b'),0,-60,800,1000)
  for(let i=0;i<23;i++)for(let j=0;j<11;j++){
   at(i*39,79*j+(i%2)*39-55)
   let c='#23554a4d'
   pen(c,1.4,'0 28Q-42 -12 0 -33Q42 -12 0 28M0 17V-5')
   for(let a of [-1,1]){O(c,a*5,7,3,8,a*.7);O(c,a*11,-10,2,5,a*.31)}
   flower(c,0,-7,.9);O('#fffac552',0,34,2.4);up()
  }
  R(grad(0,467,0,669,'#173d3b','#366963','#254946'),0,467,800,206)
  for(let i=0;i<9;i++){
   let x=i*95-21
   R('#193a39',x,488,78,154,3);R('#77a182',x+3,490,76,154,3)
   R(grad(0,490,0,634,'#214742','#3a6457','#254c48'),x+4,493,72,148,2)
   line('#d8cc8f62',2,x+75,640,x+75,500)
  }
  R('#173b39',0,466,800,17);R('#478273',0,461,800,12);R('#9aae80',0,459,800,4)
  R('#244745',0,655,800,23);R('#839574',0,652,800,5);R('#162d29',0,674,800,6)
  R(grad(0,678,0,951,'#985132','#db9653','#ac5e38','#69362a'),0,679,800,266)
  let r=rand(82)
  for(let j=0;j<22;j++){
   let x=(j-10)*60+414
   line('#542d256e',2,x,680,x*1.91-385,950)
   line('#ffcd8159',2,x+2,680,x*1.91-382,950)
   for(let k=0;k<14;k++){
    let y=r()*257+681,a=x+55*r(),f=(a-419)*.0034,b=a+f*(y-680)
    line(k%2?'#52232444':'#f4c1774c',.5+2*r(),b,y,b+f*32+r()*6,y+32,b+f*68,y+68)
   }
  }
  for(let j of [717,784,902]){line('#62301f',2,0,j,800,j);line('#ffe3a14d',2,0,j+2,800,j+2)}
  R(glow(203,303,670,'#fff2a995','#ffe19644','#91501700'),0,-60,800,1000)
  P(grad(0,96,672,736,'#fff9bd9c','#ffe79b6b','#f7973715'),'0 23L692 371L691 671L0 335ZM0 368L683 707L775 932L0 610Z')
  P('#25424a32','174 -60L195 -60L164 682L-112 944H-164L139 678Z')
  R(glow(391,376,660,'#40202000','#40202000','#31192464'),0,-60,800,1000)
  // A painted reveal with a strip of old light around the door.
  R('#32172554',573,310,224,372,6);R('#623824',565,304,225,374,4)
  R('#b57339',570,310,214,366,2);R('#f0b45f',570,310,8,366)
  R('#77432b',584,320,191,357);R('#ffcf81',588,323,185,354)
  R('#49322a',592,328,181,353)
  R(grad(614,350,761,665,'#1a2928','#492e26','#a95626'),599,337,168,343)
  P('#e88434','599 625L729 608L767 625V681H599Z')
  P('#ffe09074','599 668L734 616L767 627L682 683Z')
  line('#e4a050',5,598,678,770,678)
  line('#edc27a',4,569,307,789,307)
  R('#512e21',561,297,234,13,4);R('#f2bf71',560,296,234,6,3)
  texture(800,939)
 })
 g.drawImage(backdrop,0,-60,800,1000)
}
function door(u){
 at(768,339,-max(.048,1-.95*u),0,1)
 R('#512c23',-3,0,175,339)
 R(grad(0,0,164,338,'#84432d','#bc753a','#92542d'),0,0,166,334)
 for(let y of [18,196])for(let x of [14,90]){
  R('#e2a359',x,y,63,117,1);R('#663522',x,y,60,114)
  R('#ab6030',x+5,y+5,53,107)
  line('#f7ac54',2,x+6,y+109,x+57,y+109)
 }
 R('#683323',141,148,15,38,6);O('#63351a',147,164,11)
 O(glow(144,155,13,'#fff3aa','#f1b745','#976120'),147,160,10)
 up()
}
function rug(u){
 if(u>=1)return
 at(0,762)
 let left=8+u*790
 at();g.beginPath();g.rect(left,-110,800,220);g.clip()
 O('#4b241968',354,11,350,102)
 for(let i=0;i<147;i++){
  let a=T*i/147
  line('#efc677',4,353+338*cos(a),95*sin(a),353+350*cos(a),105*sin(a))
 }
 for(let [w,c] of [[338,'#702e2e'],[326,'#e2a048'],[318,'#a23f2e'],[292,'#f6bc63'],[286,'#9d3827'],[217,'#bd5230']])
  O(c,353,0,w,w*.287)
 for(let i=0;i<45;i++){
  let a=i*T/45
  O('#ffc66c',353+305*cos(a),88*sin(a),8,3,-.5)
  O('#752824',353+246*cos(a),71*sin(a),12,4,.5)
 }
 up()
 if(u>0){
  g.beginPath();g.rect(0,-140,769,280);g.clip()
  at(left,-67*step(.76,1,u),min(1,u*14)*(.67+.38*Math.sqrt(u)),-.14)
  R(grad(-27,0,27,0,'#5b2222','#ea7e39','#9f3427','#562224'),-26,-94,52,188,15)
  for(let y of [-80,-64,60,76])R('#ffbf63',-26,y,52,5)
  O('#ffa958',0,88,26,13,0,'#6d201d',3);pen('#983223',3,'1 89Q-8 84 -9 89C-10 98 22 94 14 86Q9 78 -12 82')
  up()
 }
 up()
}
// Both are drawn facing the load. The boots walk under the hips, not under the nose.
function cap(b){
 let mid=b?'#a73924':'#175759',hi=b?'#eb6e37':'#408886',lo=b?'#59272a':'#122f38'
 P(lo,'-79 -1Q-80 23 -42 28L68 25L62 -9Z',ink,3)
 P(grad(-10,-52,0,16,hi,mid,lo),'-84 -2Q-87 -42 -27 -48C22 -54 63 -33 82 0Q94 14 46 12L-41 21Q-80 18 -84 -2Z',ink,3)
 pen('#ffcf8275',2,'-68 0Q-66 -23 -25 -41M-18 -43Q-7 -33 1 8M-12 -44Q25 -40 51 2')
 P(lo,'-15 14Q57 0 97 7Q121 14 69 26Q61 15 -15 22Z',ink,3)
 pen('#ffc678',2.3,'-8 16Q71 4 98 10')
 O(mid,-23,-48,10,5,0,ink,2)
 O(gold,-48,11,4)
 if(!b){at(-52,13,1,-.45);R('#fdbe3c',-20,-5,67,9,1,ink,1.5);P('#ffdd95','47 -5L64 0L47 4Z');R('#d35b43',-24,-5,12,9);R(ink,60,-1,5,2);up()}
}
function head(b,t,off,lick){
 let light=b?'#985942':'#625252',base=b?'#603d32':'#373239'
 P(grad(-34,-95,7,66,light,base,'#241e25'),'-86 31Q-106 -26 -63 -67C-22 -109 40 -80 59 -40Q72 -19 120 -9Q142 1 108 23Q85 51 48 59L54 69L19 64L14 72L-53 63L-76 72L-73 55L-91 58Z',ink,3)
 let r=rand(b?52:12)
 for(let i=0;i<95;i++){
  let x=-84+r()*114,y=-47+r()*93
  if(x< -69&&y< -31)continue
  line(i%3?'#f9cca01c':'#080c1663',1+r()*2,x,y,x-4-r()*7,y+2+r()*7)
 }
 P(grad(22,-28,57,36,b?'#b67855':'#8b6c5d',b?'#86503c':'#564141'),'21 -12Q44 -33 63 -30Q75 -16 122 -8L123 9Q71 45 21 36Q-7 20 21 -12Z')
 for(let i=0;i<24;i++){let x=25+r()*54,y=r()*27;line('#f4d39b49',1,x,y,x-9,y+6)}
 P('#351b20','106 -9Q124 -23 141 -9Q153 3 136 15Q115 25 106 -9Z')
 O(grad(120,-16,130,16,'#fea785','#cb614e','#863c3a'),128,0,18,14,.25,ink,2)
 O('#ffd0a0',131,-6,7,3,.3);O('#70363a',118,1,3,4)
 pen('#261d21',3.4,'65 28Q83 34 99 21')
 if(lick)O('#f08e7b',91,30,13*lick,6,.22)
 for(let j=0;j<3;j++){
  line('#ffddb096',1.5,66+j*6,9+j*4,114,4+j*10,149-j*9,15+j*17)
  O(ink,59+j*6,13+j%2*7,1.6)
 }
 let blink=abs(sin(t*1.23+b*2))<.085
 O('#261e1c',35,-24,10,blink?1:12)
 if(!blink){O(cream,39,-28,3.6);O('#c68057',33,-17,2)}
 pen('#221b20',5,b?'16 -47Q24 -51 42 -41':'18 -43L46 -39')
 if(!b){
  line('#c5833a',4,-46,-23,10,-21)
  for(let x of [81,37]){
   O('#ffe49c24',x,-21,x>40?12:23,22,-.16,ink,6)
   O(null,x,-21,x>40?12:23,22,-.16,'#f2b75d',3.6)
   line('#ffefcebd',2.5,x-7,-33,x-11,-24)
  }
  line(gold,4,60,-22,69,-22)
 }
 if(b){
  P('#201b20','-40 -24Q-58 3 -25 16L-17 -7Z')
  pen('#b98b63',2,'-45 -12L-35 6M-37 -10L-28 4')
 }
 if(off<1){
  at(-14,-78-off*41,1,-.12-off*.45);fade(1-step(.48,.8,off));cap(b);up()
 }
}
function boot(x,y,a){
 at(x,y,1,a)
 R('#273841',-21,-47,39,33,7,ink,2)
 R('#45717a',-23,-38,44,13,3,ink,2)
 P(grad(0,-31,0,0,'#b36933','#663d2a','#392328'),'-23 -26H17L21 -19Q57 -18 49 -2L-25 -1Z',ink,3)
 R('#211d21',-27,-7,79,10,3)
 pen('#efb26c',2,'15 -21L8 -15M22 -18L17 -13M31 -15L41 -12')
 up()
}
function paw(x,y,z=1,a=0){
 at(x,y,z,a)
 O('#a65137',0,0,20,19,0,ink,3)
 for(let j=0;j<4;j++){
  let d=j-1.5
  O('#f2ae79',13-abs(d)*3,d*10,15,6.4,d*.12,'#74382e',1.5)
 }
 O('#f4b685',-1,-14,15,8,-.36,'#753d31',2)
 pen('#ffe2aa',2,'-6 -17L3 -20M14 -5L19 -5M16 4L21 4')
 up()
}
function docket(){
 at(-50,-131,.92,-.17)
 R('#70402c',-37,-51,74,102,4,ink,3);R('#fff2bf',-32,-46,64,91)
 R('#394547',-20,-54,40,15,4);O('#ce9652',0,-50,5)
 for(let j=0;j<5;j++){
  let y=-27+j*14
  line('#b07954',2,-8,y,23-j%2*10,y)
  line('#246565',2.8,-24,y,-20,y+4);line('#246565',2.8,-20,y+4,-14,y-4)
 }
 up()
}
function mole(b,x,y,z,dir,t,o={}){
 let {walk=0,bend=0,off=0,grip,book=false,lick=0,turn=0}=o
 let stride=sin(t*12+b*2)*walk,low=b?0:17,body=low+26*bend-abs(stride)*6
 shadow(x,y+1,z*105,z*23)
 at(x,y,z*dir,0,z)
 const phase=o.phase??(t*12+b*2)
 for(let d of [-1,1]){
  const lift=max(0,d*cos(phase))*walk
  boot(d*(23+sin(phase)*30*walk),-14*lift,d*.16*lift*sin(phase))
 }
 at(bend*17,body,1,.055*bend)
 let wool=b?'#e9b667':'#e59b39',denim=b?'#1b474c':'#214256'
 P(grad(-73,-117,80,-90,'#a85b2c',wool,'#f7c16e'),'-62 -48Q-94 -162 -40 -200L45 -188Q85 -144 56 -37Z',ink,3)
 P(grad(-75,-70,68,-56,'#131f2c',denim,'#387176'),'-62 -127Q-20 -110 9 -145L59 -159Q62 -110 76 -91Q91 -38 32 -29L-57 -34Q-89 -48 -62 -127Z',ink,4)
 P(denim,'-7 -117L-31 -177L-5 -185L21 -129Z',ink,3)
 pen('#d1bf72',1.6,'21 -106L27 -76L53 -78L58 -111ZM17 -54Q42 -48 63 -60M31 -96L52 -99M-18 -175L9 -119')
 O(gold,13,-135,7,7,0,ink,2)
 if(b)P('#aa3222','-50 -198L58 -204L41 -157L-35 -172L-88 -148L-75 -171L-97 -177Z',ink,2.5)
 if(book)docket()
 at(-6,-247,1,.04+.12*bend+turn);head(b,t,off,lick);up()
 let ax=-42,ay=-133,px=19,py=-83+stride*23
 if(grip){
  const u=(grip[0]-x)*dir/z-17*bend,v=(grip[1]-y)/z-body,r=.055*bend
  px=u*cos(r)+v*sin(r);py=v*cos(r)-u*sin(r)
 }
 if(lick){px=mix(px,86,lick);py=mix(py,-207,lick)}
 let ex=mix(ax,px,.39)-10,ey=mix(ay,py,.39)+26
 for(let [c,w] of [[ink,49],[wool,43]]){
  line(c,w,ax,ay,ex,ey);line(c,w,ex,ey,px,py)
 }
 line('#90412174',5,ax-14,ay,ex-11,ey)
 line('#fff2a1a8',4,ax+5,ay-12,ex+6,ey-7)
 let angle=Math.atan2(py-ey,px-ex)
 at(px,py,1,angle)
 R('#f6cb80',-29,-22,16,43,5,'#6e4126',2);line('#be6a35',3,-20,-18,-20,16)
 up()
 paw(px,py,1,angle*.75)
 if(off>.65){at(-41,-81,.56,.9);fade(step(.65,1,off));cap(b);up();paw(-52,-83,.73)}
 up();up()
}
function trolley(x,y,z,t,squish=0){
 at(x,y,z)
 shadow(0,2,173,18)
 for(let a of [-110,110]){
  O(ink,a,-22,23);O('#60514a',a,-22,16);O('#e3a84f',a,-22,10)
  line('#38262a',3,a-8*sin(t),-22-8*cos(t),a+8*sin(t),-22+8*cos(t))
  line('#795537',10,a-13,-52,a,-22);O('#fff2ab',a,-22,4)
 }
 at(0,6*squish)
 R('#612f21',-162,-74,324,27,7,ink,3)
 R(grad(0,-76,0,-51,'#ffdf87','#de9134','#bb5926'),-162,-76,324,21,6,ink,2.5)
 for(let x of [-143,-112,112,143])O('#72351f',x,-65,4)
 for(let x=-86;x<100;x+=24)line('#74381d',7,x,-60,x+8,-71)
 up();up()
}
function screw(x,y,t=0){
 at(x,y,1,.74+t);O('#7c1917',1,3,10);O(grad(0,-9,0,8,'#ffeda5','#cd8735','#874920'),0,0,9,9,0,ink,1.6);line('#70391c',3,-6,0,6,0);up()
}
function buttonFace(l,x,y,z,angle,stretch=1,loose=0,live=false){
 at(x,y,z*stretch,angle,z)
 R('#531a19',-181,-61,362,145,46,ink,4)
 R(grad(0,-20,0,87,'#fa7944','#a7211d','#681918'),-179,-63,358,139,44)
 R(grad(0,-76,0,67,'#ff9160','#e03e24','#b52116','#881617'),-180,-76,360,142,46,'#531b1a',4)
 R(null,-170,-66,340,121,37,'#ffcf91',3)
 pen('#ffebac',4,'-154 -50Q-149 -58 -130 -59H70M89 -59H122')
 let label=tr(l,'reply')
 type(label,0,3,l?66:91,248,'#741814')
 type(label,0,-2,l?66:91,248,cream)
 for(let i=0;i<4;i++){
  let a=i%2?149:-149,b=i<2?-39:30
  if(i<loose&&!live)O('#551c16',a,b,5)
  else screw(a,b)
 }
 up()
}
function clock(x,y,z,t){
 at(x,y,z,.06*sin(t))
 O('#623932',0,3,39);O('#b55c29',0,0,39,39,0,ink,3)
 O('#ffebaf',0,0,32,32,0,'#773627',2)
 for(let i=0;i<12;i++){g.rotate(PI/6);line(ink,2.5,0,-27,0,-23)}
 pen(ink,4,'-15 -10L0 0L13 -17');O(red,0,0,4);up()
}
function tick(x,y,a,z=1){
 at(x,y,z,a)
 for(let [c,w] of [[ink,14],['#ffb848',9],['#ffe29e',4]])pen(c,w,'-22 0L-7 16L24 -21')
 up()
}
function dot(x,y,t,walking,hat=false){
 at(x,y,1,.08*sin(t*3))
 if(walking)for(let d of [-1,1]){
  let v=sin(t*20)*d
  line(ink,4,d*6,8,d*6+v*6,24-abs(v)*3)
  O(ink,d*6+v*6+3,25-abs(v)*3,6,2.6)
 }
 O(ink,0,0,17);O('#524045',-5,-7,6,4,-.5);O(cream,9,-3,2)
 if(hat){at(-1,-16,.19,.09);cap(1);up()}
 up()
}
function printPaw(x,y,z,c=ink){
 at(x,y,z,-.27);O(c,0,7,16,12)
 for(let i=-2;i<=2;i++)O(c,i*9,-12+i*i*2.3,3.7,6.8,i*.28)
 up()
}
function cookie(x,y,t=0){
 at(x,y,1,.06*sin(t));shadow(3,10,100,21)
 O('#a37c57',0,3,76,21);O('#fff9da',0,-3,79,21,0,'#724738',2)
 O(null,0,-4,68,16,0,teal,3);O('#b6a780',3,-5,46,10)
 at(0,-17,1,-.13,.53)
 O('#753417',1,14,43);O('#d08030',0,7,44);O('#ffbd52',0,-2,43,43,0,'#9c481d',3)
 O(null,0,-2,35,35,0,'#bf641e',3)
 for(let i=0;i<14;i++){g.rotate(T/14);O('#a75420',0,29,2.5)}
 printPaw(1,0,.85,'#ac531b')
 up()
 for(let i=0;i<4;i++)O('#bb6520',40+5*i,-3+4*cos(4*i),2.5)
 up()
}
function cargo(i){
 let wood='#8d492b'
 if(i===0){
  for(let j=0;j<6;j++){
   at(6*sin(j),-j*11,1,.07*cos(j))
   P(j%2?cream:'#95c5b3','-67 -13H67Q59 3 33 4H-33Q-59 3 -67 -13Z',ink,3)
   line('#286066',2,-53,-8,53,-8);up()
  }
  at(-1,-78,1,.13)
  O(null,30,-12,18,17,0,ink,11);O(null,30,-12,18,17,0,gold,6)
  R(gold,-32,-32,65,57,13,ink,3);O(cream,0,-30,31,7,0,ink,3)
  flower(red,-3,0,1.5);up()
 }else if(i===1){
  R('#9b633e',-62,-120,124,120,5,ink,4)
  R(cream,-58,-122,116,116,6,ink,3);R(red,-58,-122,116,35,4)
  for(let x of [-33,33])R(gold,x-5,-132,10,28,5,ink,2)
  for(let j=0;j<15;j++)R(j%5?teal:red,-46+j%5*19,-75+22*floor(j/5),13,13,3)
 }else if(i===2){
  for(let j=-1;j<=1;j++){
   at(j*30,-62-21*(j%2===0),1,j*.34)
   pen(teal,5,'0 39Q-8 -16 0 -61')
   for(let v of [-1,1])O(v<0?'#37765c':'#83a54c',v*12,-18+v*9,10,21,v*.78,teal,2)
   flower(j?red:gold,0,-55,2.4);O(ink,0,-55,7);up()
  }
  P('#c95e32','-56 -65H56L42 0H-42Z',ink,4);R('#ec8d41',-64,-74,128,24,4,ink,3)
 }else if(i===3||i===4){
  for(let a of i===3?[-1,1]:[1]){
   at(i===3?53*a:0,0,a*(i===3?.68:1),0,i===3?.68:1)
   for(let x of [-39,39])line(wood,10,x,0,x,-(x<0?62:150))
   R(wood,-54,-73,109,17,5,ink,3);R('#cd7638',-51,-148,99,38,7,ink,3)
   if(i===4)for(let j=0;j<6;j++){
    let c=['#e9a631',teal,'#da6146',cream,'#496386','#ad3923'][j]
    at(10*sin(j*2),-81-j*18,1,sin(j)*.12)
    R(c,-64,-12,128,24,12,ink,2.5)
    if(j===3||j===5){R(c,-50+j*12,-6,40,74,9,ink,2);line(gold,6,-47+j*12,55,-13+j*12,55)}
    up()
   }
   up()
  }
  if(i===3){R(wood,-7,-69,14,68);R('#ebaa4e',-62,-78,125,17,4,ink,3);O('#999984',0,-91,43,7)}
 }else{
  at(9,-64,1,.27)
  P('#cb4329','-22 -70H30L27 46Q22 79 -48 67Q-86 49 -50 30L-17 19Z',ink,4)
  pen(cream,10,'-17 -53L24 -53M-17 -34H24M-40 32L-30 62');up()
 }
}
let noteCache
function fitPaper(){
 const room=$('#room'),letter=$('#letter')
 if(!note||letter.hidden||noteCache?.s!==note[4]||!C.clientWidth)return
 const unit=parseFloat(getComputedStyle(document.documentElement).fontSize)
 const large=unit>20||noteCache.size*C.clientWidth/800<unit
 room.classList.toggle('typeset',large)
 const text=large?note[4]:''
 if(letter.textContent!==text)letter.textContent=text
}
if(window.ResizeObserver){
 const size=new ResizeObserver(fitPaper)
 size.observe(C);size.observe(H)
}else addEventListener('resize',fitPaper)
function paper(s,paw=false){
 if(noteCache?.s!==s||noteCache.paw!==paw){
  let size,a=layer(1050,405,()=>{
   g.scale(1.5,1.5);g.translate(350,135)
   let shape='-324 -108Q-105 -101 316 -117L324 86L297 108Q8 99 -318 111Z'
   at(7,10);P('#3e241950',shape);up()
   P(grad(-290,-43,238,160,'#fff3c8','#fffbe2','#ffeab2'),shape,'#b89052',1)
   P('#cfa571','295 108L323 85L294 81Z')
   P('#ffedb4','293 108L322 85L289 81Z')
   for(let i of [-1,1]){
    at(i*270,-88)
    O('#84432265',5,6,14,9,.57)
    O(glow(-4,-4,15,'#ffc272','#c7381c','#76201b'),0,0,11);O(cream,-4,-4,3);up()
   }
   size=rows(s,paw?-50:0,3,paw?439:570,178,paw?82:62,ink,true)
   if(paw)printPaw(211,1,2.3,'#9c341e')
  })
  noteCache={s,paw,a,size}
 }
 at(396,161,1,-.022);g.drawImage(noteCache.a,-350,-135,700,270);up()
}
function say(s,right=false){
 at(right?514:251,342,1,right?.03:-.03)
 let w=min(476,max(183,letters(s).length*17+50))
 R('#50292038',-w/2+4,-40,w,90,27)
 R('#fff6d8',-w/2,-45,w,90,27,ink,3)
 at(0,0,right?-1:1,0,1)
 P('#fff6d8','-34 43L-71 65L-59 43',ink,3);line('#fff6d8',6,-56,43,-37,43);up()
 rows(s,0,0,w-28,78,34,ink,true)
 up()
}
const endTime=x=>x[3]?0:x[6]?6:26+4*x[5].length
const cue=(l,k,i)=>tr(l,k,{thing:tr(l,'item'+i)})
function vignette(c,f,wide=false){
 use(c,()=>{
  let {width:w,height:h}=c.canvas
  if(wide){g.setTransform(w/1200,0,0,h/630,0,0);f();texture(1200,630);return}
  let z=min(w/800,h/880)
  g.setTransform(1,0,0,1,0,0);R('#4a5948',0,0,w,h)
  g.setTransform(z,0,0,z,(w-800*z)/2,(h-880*z)/2)
  f();at(0,-60);texture(800,1000);up()
 })
}
function poster(c,l,plain){
 vignette(c,()=>{
  at(0,-446,1.5);room();door(.65);up()
  at(140,-107,1.3);rug(0);up()
  at(595,plain?298:143,plain?1.12:1,-.025)
  P('#41201c55','-488 -92L501 -89L495 114L-488 119Z')
  P(grad(-440,-87,370,99,'#ffedb4','#fff9dd','#ffecb4'),'-497 -108L491 -98L483 102L-488 109Z','#b79c5f',2)
  for(let j of [-1,1])O(red,445*j,-68,12,12,0,'#732417',3)
  let text=tr(l,'title').split(' ')
  type(text.slice(0,3).join(' '),0,-48,99,830,ink)
  type(text.slice(3).join(' '),0,31,92,621,'#932e1e');up()
  if(plain)return
  trolley(611,606,1.44,1)
  buttonFace(l,613,394,1.53,-.12,1,4)
  mole(0,207,619,1.16,1,.73,{book:true,grip:[352,463],bend:.55})
  mole(1,1008,613,1.11,-1,.73,{grip:[878,427],bend:.22})
 },true)
}
function liftCue(t){
 return t<2.25?null:t<3.25?['begin0',0]:t<3.74?['one',1]:t<4.14?['two',0]:
  t<5.04?['begin1',1]:t<6.1?['begin2',0]:t<6.95?['flat',0]:t<7.87?['side',1]:
  t<9.25?['angle',0]:t<10.34?null:t<11.48?['paint',1]:t<12.54?['paint2',0]:null
}
// Two failed fits. At the sill the handles turn away in depth too.
function loadPose(t,jump=0){
 let move=step(5,6.17,t)-.28*band(t,6.17,6.67,7.57,8.45),
  side=step(6.64,7.46,t),diag=step(7.6,8.56,t),out=step(8.39,10.56,t),
  strain=band(t,3.03,3.77,3.77,4.14),raise=step(3.75,4.19,t),drop=step(4.21,4.58,t),
  roll=step(5,8.6,t),z=1-.22*roll-.22*out,tilt=-1.56*side+.78*diag,
  stretch=1-.47*diag,
  x=355+80*move+66*side+75*diag+382*out-21*band(t,5,6.17,6.17,6.67),
  base=737-38*roll-40*out,
  bottom=135*stretch*abs(sin(tilt))+38*cos(tilt)+46*Math.hypot(stretch*sin(tilt),cos(tilt)),
 settle=6*band(t,4.45,4.56,4.56,4.89),
 lift=62*(raise-drop)+3*band(t,4.62,4.71,4.71,4.83),
 y=base+(-76-bottom+settle-lift-jump*5*(raise-drop))*z,
  dx=149*stretch*cos(tilt),dy=149*stretch*sin(tilt)
 return {x,y,z,tilt,stretch,base,dx,dy,strain,side,diag,out}
}
function crew(l,t,jump,hit){
 let {x,y,z,tilt,stretch,base,dx,dy,strain,side,diag,out}=loadPose(t,jump)
 let walk=band(t,5,5.24,6,6.17)+band(t,6.17,6.38,7.24,7.46)+band(t,7.57,7.89,10.25,10.56)
 let turn=step(6.5,7.5,t),gap=243-90*turn+9*diag,foot=base+23*z
 let left=x-gap*z,right=x+gap*z
 if(t<10.6){
  let loose=min(4,floor(t/.54))
  if(hit)hit.box=[x,y,tilt,stretch,z]
  trolley(x,base,z,x*.04,band(t,4.45,4.56,4.56,4.89))
  shadow(x+11,base-46,z*169,16)
  buttonFace(l,x,y,z,tilt,stretch,loose)
  for(let i=0;i<2;i++){
   let d=i?1:-1,j=floor(t/.54),u=t/.54-j,tool=j<4&&j%2===i
   const shift=step(6.28,7.36,t)
   const localX=mix(d*149,i?-51:-111,shift)*stretch,localY=mix(22,d*59,shift)
   let gx=x+(localX*cos(tilt)-localY*sin(tilt))*z
   let gy=y+(localX*sin(tilt)+localY*cos(tilt))*z
   if(tool){
    let a=1.08+.22*sin(17*t),ty=y+(j<2?-39:30)
    at(gx,ty,1,d*(a-PI/2))
    line('#2c2828',10,0,0,0,61);line('#b5c9bc',5,0,1,0,61)
    R('#b1381b',-11,37,22,54,10,ink,3)
    line(gold,4,5*sin(18*u),45,5*sin(18*u),80);up()
    gx+=d*65*cos(a);gy=ty+65*sin(a)
   }
   let rub=i?0:step(9.07,9.91,t)
   let xx=i?right:mix(left,503,rub)
   let zz=mix(z,.82,rub)
   let grip=[mix(gx,575,rub),mix(gy,550,rub)]
   const brace=.43*band(t,4.21,4.59,4.59,4.98)
   mole(i,xx,mix(foot,699,rub),zz,-d,t,{walk:walk*(1-rub),phase:-d*xx/28+i*PI,
    grip,book:!i&&t<3.5,bend:.13+strain*.84+brace,turn:-.09*jump})
  }
 }else if(t<12.92){
  let leave=step(11.96,12.92,t)
  mole(0,503+372*leave,699-32*leave,.82-.22*leave,1,t,{walk:leave?1:0,
   grip:leave?[575+366*leave,554]:[574+5*sin(t*51),549+11*sin(36*t)],lick:band(t,10.62,10.88,11.02,11.26),bend:.24})
 }
}
function littleThings(t,hop=0){
 let a=step(13.18,14.17,t),b=step(14.48,16.29,t),walk=step(12.52,13.37,t)
 let x=971-722*walk+727*b,y=721-59*(1-walk+b)
 if(t>12.52&&t<16.32){
  for(let i=0;i<2;i++){
   const p=step(13.54+.16*i,14.71+.16*i,t),hold=step(.45,.83,p)
   const gx=mix(x+(i?74:5),x+7+50*i,hold),gy=mix(y-(i?151:115),y-197-16*hop,hold)
   mole(1-i,x+(i?153:-75),y+10*i,i?.79:.78,i||walk<.9?-1:1,t,
    {walk:walk<1||b>0?1:0,grip:[gx,gy],book:!!i})
  }
 }
 if(t<16.25){
  clock(mix(212,x+31,a),mix(410,y-129,a)-hop*20,1-a*.14,t)
  for(let i=0;i<2;i++){
   let p=step(13.54+.16*i,14.71+.16*i,t)
   let h=sin(PI*p)
   tick(mix(310+49*i,x+7+50*i,p)+12*h*sin(t*9),mix(415,y-184,p)-107*h+19*h*sin(t*13)-hop*16,.27*h*sin(t*13),1-p*.24)
   // The two grips above catch the ticks.
  }
 }
}
function dots(t,hop=0){
 let back=band(t,18.06,18.81,19.08,20.94)
 for(let i=2;i>=0;i--){
  let s=t-15.84-.37*(2-i),down=step(0,.87,s)
  let x=mix(442+i*46,395+i*42,down)+step(.78,2.6,s)*(470-i*14)
  if(!i&&t>18.06)x=mix(x,371,back)
  let y=mix(414,703,down)-sin(down*PI)*52-abs(sin(s*11))*down*16-16*hop
  if(x<820){
   shadow(x+3,730,26*down+.1,6)
   dot(x,y,t,down>.55,i===0&&t>18.81)
  }
 }
 if(t>=16.95&&t<=18.81){at(372,694,.2,-.32);cap(1);up()}
}
function take(i,l,t,talk){
 let u=step(0,1.51,t),v=step(2.13,4,t),x=-224+530*u+791*v,z=.63+.25*(u-v),y=671+88*(u-v)
 trolley(x,y,z,x/23)
 at(x,y-76*z,z,-.026*sin(9*t)*abs(sin(PI*(u+v))));cargo(i);up()
 for(let j of [-1,1])mole(+(j>0),x+191*j*z,y+6,z*.89,-j,t,{walk:u<1||v?1:0,grip:[x+j*143*z,y-96*z],book:j<0})
 if(talk&&t>.62&&t<3.24)say(cue(l,'parcel',i))
}
function finish(t){
 let a=step(0,1.62,t),b=step(1.62,4.45,t),edge=8+790*b
 let x=mix(874,edge-59+92*(1-step(0,.16,b)),a)+172*step(4.37,4.85,t)
 if(t<4.85){
  const press=band(t,1.35,1.77,4.24,4.53)
  mole(0,x,758-62*step(.77,1,b),.84-.14*b,t<1.48?-1:1,t,
   {walk:1,bend:press,grip:[mix(x+(t<1.48?-58:58),edge-10,press),mix(657,707-64*step(.76,1,b),press)]})
  const serve=step(2.32,3.69,t),leave=step(4.07,4.85,t),tray=-136+532*serve
  if(serve>0)mole(1,tray-101+625*leave,725-51*leave,.79,1,t,
   {walk:serve<1||leave?1:0,bend:band(t,3.47,3.94,4,4.22),
    grip:[tray-44+625*leave,627+112*band(t,3.57,3.95,4,4.22)]})
 }
}
function solemn(l,t,back=false,from=null,hit=null){
 let u=back?1-step(.02,1.98,t):step(1.96,5.26,t)
 let z=1-.45*u,x=355+583*u,y=576-38*u-48*(back?1-step(2.05,2.63,t):step(1.38,2,t))
 let angle=-.37*sin(u*PI),width=1
 if(back&&from){
  const [cx,cy,r,w,scale]=from
  x=mix(355,cx,u);y=mix(576,cy,u)-24*sin(PI*u)
  angle=r*u;width=mix(1,w,u);z=mix(1,scale,u)
 }
 const off=back?1:step(.3,1.31,t),aside=back?step(2.89,3.95,t):0
 if(u<1||from){
  if(hit)hit.box=[x,y,angle,width,z]
  buttonFace(l,x,y,z,angle,width,0,true)
  if(aside<1)for(let i=0;i<2;i++){
   const d=i?1:-1,turn=step(.35,1.45,abs(angle))
   const a=mix(d*157,i?-51:-111,turn)*width,b=mix(28,d*59,turn)
   const dx=(a*cos(angle)-b*sin(angle))*z,dy=(a*sin(angle)+b*cos(angle))*z
   const xx=x+d*((245-turn*92)*z+aside*315)
   const walk=aside>0||u>0&&(!from||abs(from[0]-355)>45)
   mole(i,xx,755-(back?62:85)*u,z,-d,t,{walk:walk?1:0,off,
    grip:[x+dx+d*307*aside,y+dy],bend:.25*off})
  }
 }
 if(back&&t>1.8){
  at();fade(step(1.8,2.2,t))
  let p=step(2.38,2.98,t)
  pen(ink,8,'520 606Q591 634 563 675Q561 700 600 686');line(ink,8,600,686,601+p*37,684)
  R(cream,637,662,50,40,6,ink,3)
  for(let j of [0,1])O(ink,652+17*j,679,3,6)
  at(601+p*37,684);R(ink,-7,-12,27,24,4);R(brass,19,-7,12,4);R(brass,19,4,12,4);up();up()
 }
}
function scene(c,x,t,opt={}){
 const [,l,,k,s,a,soft]=x,{still=false,film=false,back=false,held=false,hit,fx={}}=opt
 let end=endTime(x),reduced=still&&!back
 if(film&&!soft&&!k)t=t<8.63?t*10.57/8.63:t<11.37?15.83+(t-8.63)*1.88:end
 if(film&&soft)t*=.62
 let done=!back&&t>=end,tail=t-21-4*a.length
 let jump=fx.jump||0,hop=fx.hop||0
 vignette(c,()=>{
  room()
  let open=back?1-step(2.98,4,t):done?0:held?1-step(end-.38,end,t):soft?band(t,.6,1.94,5.21,6):band(t,1.7,5.8,end-1,end)
  if(reduced)open=done?0:1
  door(open)
  if(held&&!done&&!back&&t<end-.38){
   P('#813c1c','700 688L760 668V692H700Z',ink,3)
   P('#ffc254','700 688L755 668L765 673L704 691Z')
  }
  if(!soft&&!k&&!done&&!back){
   at(0,-hop*6);rug(reduced?0:step(1.62,4.45,tail));up()
  }
  if(back||done){
   if(back){
    at();g.beginPath();g.rect(0,0,769,880);g.clip()
    solemn(l,t,true,opt.from);up()
   }
   if(!soft&&!k)cookie(396,749-hop*16)
  }else if(reduced){
   if(t<2)buttonFace(l,355,576,1,0)
   if(!soft){
    if(t<5)clock(212,410,1,0)
    if(t<7)for(let i=0;i<2;i++)tick(310+i*49,415,0)
    for(let i=0;i<3;i++)if(t<10-i)dot(442+i*46,414,0,false)
    let j=floor((t-10)/3)
    if(j>=0&&j<a.length){at(355,699,1);cargo(a[j]);up()}
   }
   if(t<2)mole(0,112,758,1,1,.55,{off:soft,grip:[195,602],book:!soft})
   if(t<2)mole(1,598,758,1,-1,.55,{off:soft,grip:[514,602]})
  }else{
   at();g.beginPath();g.rect(-5,-51,774,1000);g.clip()
   if(soft)solemn(l,t,false,null,hit)
   else{
    if(t<12.2){
     at();fade(band(t,7.8,8.12,11.2,11.94))
     pen('#5d3225',5,'565 548L586 538M567 554L581 549');pen('#ffd486',2,'565 551L586 540');up()
    }
    if(!film||t<10.57)littleThings(t,hop)
    dots(t,hop)
    if(t<12.92)crew(l,t,jump,hit)
    if(t>=21&&tail<0)take(a[floor((t-21)/4)],l,(t-21)%4,!film)
    if(tail>=0){
     finish(tail)
     let put=step(2.32,3.69,tail)
     if(put)cookie(-136+532*put,637+112*step(3.57,3.95,tail))
    }
   }
   up()
  }
  paper(s,k===2)
  if(!soft&&!back&&!done&&!reduced&&!film){
   let talk=liftCue(t)
   if(fx.s)say(fx.s)
   else if(talk)say(tr(l,talk[0]),talk[1])
   else if(t>13.65&&t<15.32)say(tr(l,'ticks'))
   else if(t>18.32&&t<19.72)say(tr(l,'dots'))
  }
 })
}
function movie(c,t,p){scene(c,p.c,p.still?endTime(p.c):t,{film:!p.still,still:p.still})}

// Felt wheels, a loose bearing, the screwdriver and the foreman's breath.
function audioBuffer(n){
 const rate=48000,length=round(n*rate)
 try{return new AudioBuffer({length,numberOfChannels:1,sampleRate:rate})}
 catch{return new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,rate).createBuffer(1,length,rate)}
}
const sounds=[[.08,0],[.62,0],[1.16,0],[1.7,0],[3.63,1],[4.48,2],[5.1,3],[6.18,2],[7.41,2],[8.16,4],[8.68,3],[10.99,0],[13.98,2],[15,3],[16.86,5],[17.3,5],[17.75,5],[18.85,5],[19.6,5],[20.21,5]]
function foley(buf,t,k){
 let a=buf.getChannelData(0),rnd=rand(61+k)
 function note(dt,len,f,h,v,b=0,w=0){
  let p=0,m=0
  for(let j=round(48000*(t+dt)),i=0,n=round(len*48000);i<n&&j+i<a.length;i++){
   let u=i/n
   p+=T*(mix(f,h,u)+w*sin(19*u))/48000
   m+=.31*(2*rnd()-1-m)
   a[j+i]+=v*min(1,u*17)*(1-u)**1.6*(sin(p)+.21*sin(p*2.02)+b*m)
  }
 }
 if(!k){
  for(let j=0;j<3;j++)note(j*.113,.105,1270,680,.024,4,143)
  note(.37,.11,2230,2080,.037)
 }else if(k===1){
  note(0,.54,145,83,.106,.52,14);note(.021,.39,282,194,.051,.9,20)
 }else if(k===2){note(0,.29,122,54,.17,1.4);note(.05,.14,421,318,.044)}
 else if(k===3){
  for(let j=0;j<20;j++)note(j*.054,.092,88+rnd()*47,68,j%4?.027:.067,2.3)
  note(.56,.19,857,1142,.015,1,83)
 }else if(k===4){note(0,.62,389,201,.045,1.3,32);note(.32,.51,601,507,.018,.84,26)}
 else note(0,.086,397,236,.07,1.4)
}
function track(){
 const a=audioBuffer(seconds)
 for(let [t,k] of sounds){
  if(t<10.57)foley(a,t*8.63/10.57,k)
  if(t>=16)foley(a,8.63+(t-15.83)/1.88,k)
 }
 foley(a,11.38,2)
 // phones are quiet things
 const x=a.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.tanh(x[i]*3.1)
 return a
}
let on=false,ac,retry=false
const playingSounds=new Set()
function soundLabel(){
 S.textContent=L(retry?'retry':on?'on':'off')
 S.setAttribute('aria-pressed',String(on))
}
function silence(){
 for(let s of playingSounds)try{s.stop()}catch{}
 playingSounds.clear()
}
function quiet(){silence();G.close(ac);ac=null;G.loud(false)}
function mute(fail=false){quiet();on=false;retry=fail;soundLabel()}
function playBuffer(b){
 let s=ac.createBufferSource()
 playingSounds.add(s);s.onended=()=>playingSounds.delete(s)
 s.buffer=b;s.connect(ac.destination);s.start()
}
function sound(k){
 if(!on||!ac||away||job||note[6]||note[3]||back||calm.matches)return
 try{let b=audioBuffer(1.3);foley(b,0,k);playBuffer(b)}catch{mute(true)}
}
S.onclick=()=>{
 if(away||job||G.reading())return
 file=prepared=null;F.textContent=L('film')
 if(on)return mute()
 try{
  G.loud(true)
  let a=ac=new(window.AudioContext||window.webkitAudioContext)(),t=a.currentTime,ran=a.state==='running'
  function fail(){if(ac===a)mute(true)}
  a.onstatechange=()=>{if(a.state==='running')ran=true;else if(ran||a.state!=='suspended')fail()}
  on=true;retry=false;soundLabel()
  a.resume().catch(fail)
  playBuffer(audioBuffer(.02));sound(5)
  setTimeout(()=>{if(a.state!=='running'||a.currentTime<=t)fail()},1450)
 }catch{mute(true)}
}

// One clock for the room. A hidden page, a dialog and the encoder all stop it.
let note,mode='',demo=false,job,file,prepared,away=false,here,
 age=0,last=0,raf=0,back=false,held=false,paused=false,playing=false,hit={},
 reacted=-9,bounced=-9,remarks=0,script=[],saved,privateShown=false
let skipDoor=false,biscuit=0,returnPose=null,gesture=null
const live=s=>$('#live').textContent=s
function put(p,tag,t='',cls='',id=''){
 const a=el(tag);a.textContent=t;if(cls)a.className=cls;if(id)a.id=id;p.append(a);return a
}
const row=p=>put(p,'div','','row')
function button(p,k,f,cls='plain',id=k){
 let a=put(p,'button',L(k),cls,id);a.type='button'
 a.onclick=()=>{if(a.isConnected&&!away&&!job&&!G.reading())f(a)}
 return a
}
function clearShare(){
 I.replaceChildren();B.hidden=true;B.value='';B.setAttribute('aria-label',L('copy'))
}
const messages=new Map(['show','copyIt','instruction','copied'].map(k=>dict.get(k)))
new MutationObserver(()=>{
 if(!lang)return
 for(let e of [I,...I.querySelectorAll('button')])for(let n of e.childNodes)
  if(n.nodeType===3&&messages.has(n.data))n.data=messages.get(n.data)
 if(!B.hidden)B.setAttribute('aria-label',L('manual'))
}).observe(I,{childList:true,subtree:true})
function care(s){
 const p=$('#care'),show=danger(s)
 if(show===!!p.firstChild)return
 p.replaceChildren()
 if(show){p.append(L('safe')+' ');put(p,'a',L('awake')).href='/awake/'}
}
function big(s){
 if(job||away||G.reading())return
 silence()
 let first=!$('#bigger')
 G.bigger(s)
 let d=$('#bigger'),p=$('#giftWords')
 if(first)G.fit(d)
 d.querySelector('button').textContent=L('close')
 d.setAttribute('aria-label',L('large'))
 p.focus({preventScroll:true});p.scrollTop=0
 d.onclose=()=>{if(!d.open){p.textContent='';resumeClock()}}
}
function story(x){
 if(x[3])return [[0,L(x[3]===2?'pawDesc':'alone')]]
 if(x[6])return [[0,L('solemn')],[6,L('alone')]]
 let a=x[5].map((i,j)=>[21+4*j,cue(lang,'load',i)])
 return [[0,L('intro')],[1.9,L('lift')],[5.95,L('jam')],[10,L('scuff')],[12.7,L('clock')],
 [14.2,L('checks')],[16.3,L('march')],...a,[endTime(x)-4.8,L('rug')],[endTime(x),L('end')]]
}
function describe(){
 if(back)return L(age>=4?'plug':'bring')
 if(!playing)return script[script.length-1][1]
 return L(note[6]?'solemn':'intro')
}
function draw(){
 if(job||away||!note)return
 hit={}
 let fx={jump:band(age-reacted,0,.2,.7,1.06),hop:band(age-bounced,0,.13,.21,.45)}
 if(remarks&&age-reacted<1.55)fx.s=L('mind'+(remarks-1)%3)
 const previous=noteCache
 scene(C.getContext('2d'),note,age,{hit,back,held,from:returnPose,still:calm.matches&&mode!=='front',fx})
 if(previous!==noteCache||age===0)fitPaper()
}
function resumeClock(){last=now();draw();schedule()}
function schedule(){
 cancelAnimationFrame(raf)
 if(playing&&!job&&!away&&!paused&&!G.reading())raf=requestAnimationFrame(advance)
}
function advance(){
 if(!playing||job||away||paused||G.reading())return
 const t=now(),dt=t-last
 if(dt<1/25)return schedule()
 let old=age
 last=t;age+=min(.25,dt)*(calm.matches?2:1)
 if(age>=(back?4:endTime(note)))return finishMove()
 if(!back){
  if(!calm.matches){
   for(let [s,k] of sounds)if(s>old&&s<=age)sound(k)
   for(let i=0;i<note[5].length;i++)for(let s of [21.27+4*i,23.38+4*i])if(s>old&&s<=age)sound(3)
   if(old<endTime(note)-.39&&age>=endTime(note)-.39)sound(2)
   // The complete move is available in text, at the reader’s pace.
  }else{
   if(age>=12+3*note[5].length||note[6]&&age>=2)return finishMove()
   if(floor(old)===floor(age))return schedule()
  }
 }
 draw();schedule()
}
function finishMove(){
 age=back?4:endTime(note);playing=false;held=false
 const target=document.activeElement
 let a=$('#actions'),focused=a?.contains(target)||target===D||target===S&&mode==='reading'
 S.hidden=!!note[6]||mode==='reading'||calm.matches;D.hidden=true;D.setAttribute('aria-pressed','false')
 if(a)a.hidden=true
 if(back){
  Rtn.hidden=false
  if(!G.reading()&&(target===document.body||target===$('#backplease')))Rtn.focus({preventScroll:true})
 }else if(mode==='ready'||demo){
  let play=$('#again')
  if(play){play.hidden=false;if(focused)play.focus({preventScroll:true})}
 }else if(focused)$('#letter').focus({preventScroll:true})
 C.setAttribute('aria-label',describe());live(back?describe():'');draw()
}
function move(){
 age=0;paused=held=back=false;playing=true
 reacted=bounced=-9;remarks=0
 D.hidden=!!note[6]||calm.matches;D.setAttribute('aria-pressed','false')
 Rtn.hidden=true;C.setAttribute('aria-label',describe())
 $('#actions').hidden=false;$('#pause').textContent=L('pause')
 if($('#again'))$('#again').hidden=true
 resumeClock()
}
D.onclick=e=>{
 if(skipDoor&&e.detail)return
 if(!playing||paused||D.hidden||back||away||job||G.reading())return
 held=!held;D.setAttribute('aria-pressed',String(held))
 live(L(held?'held':'loose'));sound(4);draw()
}
function touch(e){
 if(e.isPrimary===false)return
 skipDoor=false
 if(e.button||job||away||back||paused||calm.matches||note[6]||note[3]||G.reading())return
 if(mode==='writing')return
 const {x,y,box}=e
 if(box&&(playing||mode==='front')){
  let [u,v,r,w,z]=box,dx=x-u,dy=y-v
  if(abs(dx*cos(r)+dy*sin(r))<185*w*z+18&&abs(dx*sin(r)-dy*cos(r))<88*z+18){
   if(mode==='front'){show(note,'sample');reacted=0;remarks=1;draw();return}
   skipDoor=e.target===D
   if(age-reacted>1.1){
    reacted=age;remarks++;live(L('mind'+(remarks-1)%3));sound(1);draw()
   }
   return
  }
 }
 if(e.target===D)return
 if(playing&&age-bounced>.46){bounced=age;sound(5);draw()}
 else if(!playing&&abs(x-396)<110&&abs(y-742)<62){
  let start=now(),ticket=note
  function hop(){
   if(ticket!==note||playing||back||away||job||calm.matches||G.reading())return
   let f=K((now()-start)/.48)
   scene(C.getContext('2d'),note,age,{fx:{hop:sin(f*PI)}})
   if(f<1)biscuit=requestAnimationFrame(hop)
  }
  cancelAnimationFrame(biscuit);hop()
 }
}
function press(e){
 if(!e.isPrimary||e.button||job||away||G.reading())return
 const a=C.getBoundingClientRect()
 skipDoor=false
 gesture={id:e.pointerId,target:e.currentTarget,startX:e.clientX,startY:e.clientY,
  x:(e.clientX-a.left)*800/a.width,y:(e.clientY-a.top)*880/a.height,
  box:hit.box,book:note,playing}
 try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}
}
function cancelTouch(){
 if(gesture?.target===D)skipDoor=true
 gesture=null
}
function drift(e){
 if(gesture?.id===e.pointerId&&Math.hypot(e.clientX-gesture.startX,e.clientY-gesture.startY)>10)cancelTouch()
}
for(const node of [C,D]){
 node.addEventListener('pointerdown',press)
 node.addEventListener('pointermove',drift)
 node.addEventListener('pointercancel',cancelTouch)
 node.addEventListener('lostpointercapture',e=>{if(gesture?.id===e.pointerId)cancelTouch()})
 node.addEventListener('pointerup',e=>{
  drift(e)
  const a=gesture
  if(!a||a.id!==e.pointerId)return
  gesture=null
  if(a.book===note&&a.playing===playing&&a.target===node)touch(a)
 })
}
document.addEventListener('pointerdown',e=>{
 if(gesture&&gesture.id!==e.pointerId)cancelTouch()
},true)
addEventListener('blur',cancelTouch)
function page(kind,x,key,focus=true){
 cancelAnimationFrame(raf);cancelAnimationFrame(biscuit);silence()
 note=x;lang=x[1];mode=kind;demo=kind==='front'||kind==='sample'
 script=story(x);age=0;reacted=bounced=-9;remarks=0
 held=back=playing=paused=false
 returnPose=gesture=null;skipDoor=false;D.setAttribute('aria-pressed','false')
 file=prepared=null;clearShare();live('')
 W.replaceChildren();M.replaceChildren();$('#care').replaceChildren()
 post.hidden=Rtn.hidden=D.hidden=true
 $('#language').hidden=kind!=='front'
 $('#language').lang=lang?'en':'es'
 $('#language').textContent=L(lang?'english':'spanish')
 document.body.className=kind==='sample'?'reading':kind
 document.documentElement.lang=lang?'es':'en';document.title=L('title')
 H.textContent=L(key)
 $('#first').textContent=kind==='reading'?L('nothingToDo'):''
 $('#bad').textContent=''
 S.hidden=!!x[3]||!!x[6]||calm.matches;soundLabel()
 $('#privacy').textContent=''
 if(!demo&&!privateShown){$('#privacy').textContent=L('privacy');privateShown=true}
 $('#copy').textContent=kind==='writing'?'':iso(x[4])
 $('#copy').className='sr'
 $('#room').classList.remove('typeset')
 $('#letter').textContent=''
 $('#letter').hidden=kind==='writing'
 $('#letter').setAttribute('aria-label',L('large'))
 $('#letter').onclick=()=>big(x[4])
 D.setAttribute('aria-label',L('hold'));Rtn.setAttribute('aria-label',L('answer'))
 C.setAttribute('aria-label',script[0][1])
 if(focus){H.focus({preventScroll:true});scrollTo(0,0)}
}
function front(focus=true){
 page('front',sample(lang),'title',focus)
 button(row(W),'make',()=>write(),'primary')
 button(M,'watch',()=>show(note,'sample'))
 draw()
}
$('#language').onclick=()=>{lang=1-lang;front()}
function show(x,kind,repeated=false,focus=true){
 page(kind,x,kind==='ready'?'ready':'title',focus)
 care(x[4])
 const receiver=kind==='reading',ready=kind==='ready'
 if(receiver){
  if(repeated)S.hidden=true
  put(W,'p',L('noOpen'),'fine')
  if(!x[3])button(W,'return',bring,'plain','backplease')
 }
 if(kind==='sample')button(W,'make',()=>write(),'primary')
 if(ready){
  post.hidden=false
  $('#send').textContent=L('send');F.textContent=L('film')
  button(M,'edit',()=>write(x))
  if(x[3])button(M,'back',restore)
  else button(M,'new',()=>write())
 }
 if(!repeated&&!x[3]&&!calm.matches){
  let controls=row(M);controls.id='actions'
  button(controls,'pause',b=>{
   paused=!paused;b.textContent=L(paused?'resume':'pause')
   if(paused)silence();resumeClock()
  })
  button(controls,'skip',()=>{silence();finishMove()})
  // Only transport controls disappear at the end.
  if(!receiver)button(M,'again',()=>{move();$('#pause').focus({preventScroll:true})}).hidden=true
  move()
 }else{
  age=endTime(x);C.setAttribute('aria-label',describe());draw()
 }
 if(!x[3]&&!x[6]){
  button(M,'read',()=>{
   const lines=[...script]
   for(const [at,key] of [[2.25,'begin0'],[3.25,'one'],[3.74,'two'],[4.14,'begin1'],[5.04,'begin2'],[6.1,'flat'],[6.95,'side'],[7.87,'angle'],[10.34,'paint'],[11.48,'paint2'],[13.65,'ticks'],[18.32,'dots']]){
    lines.push([at,'— '+L(key)])
   }
   big([iso(x[4]),...lines.sort((a,b)=>a[0]-b[0]).map(v=>v[1])].join('\n\n'))
  })
 }
 if(kind==='sample')button(M,'back',()=>front())
}
function bring(){
 if(back||mode!=='reading'||note[3]||away||job||G.reading())return
 returnPose=playing&&hit.box?hit.box.slice():null
 cancelAnimationFrame(biscuit);gesture=null;skipDoor=false
 D.setAttribute('aria-pressed','false')
 saved=note;silence();held=paused=false;back=playing=true;age=0
 $('#backplease').hidden=true;M.replaceChildren();D.hidden=true
 S.hidden=true;C.setAttribute('aria-label',L('bring'));live('')
 if(calm.matches)return finishMove()
 resumeClock()
}
function restore(){
 show(saved,'reading',true)
 back=true;age=4;$('#backplease').hidden=true;M.replaceChildren();finishMove();Rtn.focus({preventScroll:true})
}
Rtn.onclick=()=>{if(back&&!playing&&!job&&!away&&!Rtn.hidden&&!G.reading())write(null,true)}
$('#send').onclick=()=>{if(!job&&!away&&mode==='ready'&&!G.reading())G.send(url(note),{info:I,box:B})}

function write(old=null,reply=false){
 const answer=reply||!!old?.[3],id=uid()
 let items=old?.[5].slice()||[]
 let draft=old&&old[3]!==2?old[4]:''
 page('writing',data(lang,id,answer?1:0,draft),answer?'replyTitle':'write')
 const f=put(W,'form'),label=put(f,'label',L('yourLine')),a=put(label,'textarea','','','note')
 f.autocomplete='off';a.rows=3;a.dir='auto';a.value=draft
 if($('#privacy').textContent){
  put(f,'p',$('#privacy').textContent,'fine');$('#privacy').textContent=''
 }
 let warn=put(f,'p','','','warning'),soft=put(f,'p','','fine')
 warn.setAttribute('role','status')
 let box=put(f,'label',L('quiet'),'','soft'),plain=el('input')
 plain.id='plain';plain.type='checkbox';plain.checked=!!old?.[6]&&!serious(draft);box.prepend(plain)
 let list=put(f,'fieldset')
 put(list,'legend',L('sheet'))
 let tray=put(list,'div','','','sheet'),limit=put(list,'p','','fine')
 limit.setAttribute('role','status')
 if(!answer)for(let i=0;i<6;i++){
  let b=button(tray,'item'+i,()=>{
   if(items.includes(i))items=items.filter(j=>j!==i)
   else if(items.length===3){limit.textContent=L('limit');return}
   else items.push(i)
   limit.textContent='';update()
  },'')
  let icon=layer(100,100,()=>{at(50,91,.51);cargo(i);up()})
  icon.setAttribute('aria-hidden','true');b.prepend(icon)
 }
 let error=put(f,'p','','','error')
 error.setAttribute('role','alert');a.setAttribute('aria-describedby','warning error')
 let actions=row(f),go=put(actions,'button',L('see'),'primary','see');go.type='submit'
 if(answer){
  let b=button(actions,'paw',()=>show(data(lang,id,2,L('paw')),'ready'),'')
  let icon=layer(80,80,()=>printPaw(40,40,1.65,teal));icon.setAttribute('aria-hidden','true');b.append(icon)
 }
 button(actions,'back',()=>old?show(old,'ready'):answer?restore():front())
 function update(){
  const s=clean(a.value.slice(0,2701)),tooLong=a.value.length>2700||letters(s).length>90
  a.removeAttribute('aria-invalid');error.textContent=''
  let hard=serious(s),q=!hard&&question(s)?L('question'):''
  if(warn.textContent!==q)warn.textContent=q
  care(s)
  const caption=!answer&&hard&&!danger(s)?L('soft'):''
  if(soft.textContent!==caption)soft.textContent=caption
  box.hidden=answer||hard
  list.hidden=answer||hard||plain.checked
  Array.from(tray.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(items.includes(i))))
  note=data(lang,id,answer?1:0,valid(s)?s:'',items,hard||plain.checked)
  if(tooLong)error.textContent=L('long')
  S.hidden=answer||!!note[6]||calm.matches
  C.setAttribute('aria-label',answer?L('alone'):L(note[6]?'solemn':'intro'))
  draw()
 }
 a.oninput=e=>{if(!e.isComposing)update()};a.oncompositionend=plain.onchange=update
 f.onsubmit=e=>{
  e.preventDefault()
  if(!f.isConnected||away||job)return
  update()
  if(!error.textContent&&!valid(note[4]))error.textContent=L('empty')
  if(!error.textContent&&G.write(note).length>3950)error.textContent=L('short')
  if(error.textContent){
   a.setAttribute('aria-invalid','true');a.focus();error.scrollIntoView({block:'nearest'});return
  }
  show(note,'ready')
 }
 update()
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
 function closeCodecs(){
  for(let q of [audio,video])try{if(q&&q.state!=='closed')q.close()}catch{}
 }
 signal.addEventListener('abort',closeCodecs,{once:true})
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
   let limit=performance.now()/1000+6
   while(video.encodeQueueSize>5){check();if(performance.now()/1000>limit)throw 0;await new Promise(r=>setTimeout(r,8))}
   if(i%5===0)await new Promise(r=>setTimeout(r,0))
   check();movie(g,i/30,x)
   let frame=new VideoFrame(canvas,{timestamp:round(i*1e6/30),duration:round((i+1)*1e6/30)-round(i*1e6/30)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(seconds*30))
  }
  await video.flush();check()
  if(count!==seconds*30||first===undefined)throw 0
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
  signal.removeEventListener('abort',closeCodecs);closeCodecs()
  canvas.width=canvas.height=0
 }
}
function recordLive(x,a,b,mime,signal,progress){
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
   let zero=a.currentTime+.08,lastFrame=-1
   s.start(zero)
   function frame(){
    if(done)return
    try{
     if(a.state!=='running')return cancel()
     let t=max(0,a.currentTime-zero)
     if(t>=seconds){full=true;r.stop();return}
     let index=floor(t*spec.fps)
   if(index!==lastFrame){lastFrame=index;movie(g,t,x);progress(t/seconds)}
   id=requestAnimationFrame(frame)
    }catch{cancel()}
   }
   frame()
  }catch{cancel()}
 })
}
const spec={width:864,height:1080,fps:30,bitrate:4200000}
const engine=import('/weightless/movie.js').catch(()=>null)
const fonts=Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 28px Jost'))).catch(()=>{})
async function deliver(f){
 try{let files=[f];if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(file!==f||away)return
 const a=put(document.body,'a');a.download=f.name;a.href=URL.createObjectURL(f)
 a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);I.textContent=L('nothing')
}
function timeout(p,ms,backup=null){return Promise.race([p,new Promise(r=>setTimeout(()=>r(backup),ms))])}
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||demo||!note||post.hidden||G.reading())return
 if(file)return deliver(file)
 const token=job=new AbortController(),signal=token.signal,x=note,enabled=true
 const buttons=[...document.querySelectorAll('input:enabled,button:enabled')].filter(b=>b!==F)
 let rec,timer,plan=prepared,previous=-1
 function done(){
  if(job!==token)return
  clearTimeout(timer);G.close(rec);job=null
  for(let b of buttons)b.disabled=false
  F.textContent=L(file?'save':prepared?'recordFilm':'film');resumeClock()
 }
 function progress(p){
  if(signal.aborted||token!==job)return
  let n=round(K(p)*100)
  if(n===previous)return
  previous=n;F.textContent=L('progress',{n})
  clearTimeout(timer);timer=setTimeout(()=>{if(job===token){token.abort();I.textContent=L('fail')}},45000)
 }
 quiet();clearShare();buttons.forEach(b=>b.disabled=true)
 signal.addEventListener('abort',done,{once:true});progress(0)
 try{
  if(!plan){
   const [lib]=await Promise.all([timeout(engine,2600),timeout(fonts,1400)])
   if(signal.aborted)return
   const sound=enabled&&!x[6]&&!x[3]&&!calm.matches?track({c:x}):audioBuffer(seconds)
   let test
   if(lib)try{test=await timeout(lib.canFilm({...spec,sound}),3000)}catch{}
   if(signal.aborted)return
   plan={c:x,sound,lib:test?.ok?lib:null,still:calm.matches}
   if(plan.lib&&test.how!=='fast'){prepared=plan;return}
  }
  let blob
  prepared=null
  if(plan.live){
   rec=new(window.AudioContext||window.webkitAudioContext)()
   await timeout(rec.resume(),2000)
   if(signal.aborted)return
   if(rec.state!=='running')throw 0
   blob=await recordLive(plan,rec,plan.sound,plan.live,signal,progress)
  }else{
   if(plan.lib)try{
    blob=(await plan.lib.film({...spec,seconds,sound:plan.sound,signal,onProgress:progress,draw:(g,t)=>movie(g,t,plan)})).blob
   }catch{if(signal.aborted)return}
   if(signal.aborted)return
   if(!blob?.size&&window.VideoEncoder&&window.AudioEncoder&&window.AudioData&&window.VideoFrame){
    try{blob=await fixedWebm(plan,plan.sound,signal,progress)}catch{if(signal.aborted)return}
   }
   if(!blob?.size&&!signal.aborted&&C.captureStream){
    const mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4'].find(m=>window.MediaRecorder?.isTypeSupported?.(m))
    if(mime){prepared={...plan,live:mime};return}
   }
  }
  if(!blob?.size)throw 0
  if(!signal.aborted)file=new File([blob],L(blob.type.startsWith('video/webm')?'webm':'mp4'),{type:blob.type})
 }catch{if(!signal.aborted){prepared=null;I.textContent=L('fail')}}
 finally{done()}
}

// Just a random docket number stays here. No words, no date, no read receipt.
const opened=new Set()
function already(x){
 let key='noreply.'+x[2],seen=opened.has(key)||history.state?.docket===key
 opened.add(key)
 try{
  seen=seen||localStorage.getItem(key)==='1'
  localStorage.setItem(key,'1')
 }catch{
  try{history.replaceState({docket:key},'',location.href)}catch{}
 }
 return seen
}
function load(){
 job?.abort();mute();here=location.href
 $('#bigger[open]')?.close()
 saved=null;lang=home;privateShown=false
 if(!here.includes('#')&&!/\/you(?:\/index\.html|\/)?$/.test(location.pathname))return front(false)
 let x
 try{x=parse(G.read())}
 catch{front(false);$('#bad').textContent=L('broken');return}
 show(x,'reading',already(x),false)
}
function navigate(){if(location.href!==here)load()}
addEventListener('popstate',navigate);addEventListener('hashchange',navigate)
G.nap(()=>{
 away=true;cancelTouch();cancelAnimationFrame(raf);cancelAnimationFrame(biscuit);job?.abort();mute()
},()=>{away=false;navigate();resumeClock()})
function motion(){
 job?.abort();file=prepared=null;F.textContent=L('film')
 if(calm.matches){mute();cancelAnimationFrame(biscuit)}
 S.hidden=calm.matches||!!note[3]||!!note[6]||back||mode==='reading'&&!playing
 if(calm.matches&&playing)finishMove()
 else draw()
}
if(calm.addEventListener)calm.addEventListener('change',motion)
else calm.addListener?.(motion)
load()
fonts.then(()=>{noteCache=null;draw()})
const example={c:sample(home)}
window.noreply={seconds:12,draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)poster(ctx,home,t<0)
 else movie(ctx,K((+t||0)/seconds)*seconds,example)
}}
})()
