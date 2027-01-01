/* He’s learned one sentence. You teach a parrot a line, on the back of a kitchen chair; he gets it wrong, he gets it nearly right, and out of the window he goes, to say it to a friend from their kitchen tap. He won’t leave until he’s been taught an answer. He borrows a voice only if it lives on the phone (localService), because nothing anybody types here may leave it; otherwise he does it in his own, made in code, a squawk for each syllable. He never gets it wrong by changing letters or by joining two people’s sentences, and for bad news he puts his head under his wing: pointcast.xyz/parrot/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#stage'),W=$('#work'),M=$('#extra'),I=$('#status'),B=$('#link'),F=$('#film'),S=$('#sound'),D=$('#line'),
 home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),seconds=16,
 {sin,cos,PI,min,max,round,floor,abs,pow,exp}=Math,T=2*PI,K=t=>max(0,min(1,t)),
 E=t=>K(t)**2*(3-2*K(t)),step=(a,b,t)=>E((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u,
 now=()=>performance.now()/1000,iso=s=>'\u2068'+s+'\u2069'
let lang=home
const table=`
home pointcast|pointcast
title he's learned one sentence.|se aprendió una frase.
who a round green parrot on a red kitchen chair. one yellow cheek, one feather sticking up.|un perico verde y redondo en una silla roja. un cachete amarillo y una pluma de punta.
sample i saved you the corner piece.|te guardé la orillita del pastel.
first one sentence for him · 60 letters|una frase para el perico · 60 letras
try try this one|prueba esta
reply your answer · 60 letters|tu respuesta · 60 letras
language language of this line|idioma de la frase
auto language · auto|idioma · auto
en English|inglés
es Spanish|español
ko Korean|coreano
ar Arabic|árabe
hi Hindi|hindi
ja Japanese|japonés
zh Chinese|chino
fr French|francés
de German|alemán
pt Portuguese|portugués
it Italian|italiano
ru Russian|ruso
other another language|otro idioma
teach teach him|enseñar
watch he’s listening.|te escucha.
lesson one more time|otra vez
window open the window|abrir ventana
flight he’s gone over the rooftops, saying it to himself.|se fue de azotea en azotea, repitiéndola bajito.
flying he’s on his way.|ya va.
privacy only the link keeps these lines. anyone with it can read them all. reply to the newest link to keep the whole conversation.|las frases solo se guardan en el enlace. quien lo tenga puede leerlas todas. responde al enlace más reciente para conservar toda la conversación.
badSize one sentence, up to 60 letters.|una frase de hasta 60 letras.
short a little shorter for the link, please.|un poquito más corto para el enlace.
broken this link is incomplete. ask for the whole link again.|falta parte del enlace. pide que te lo manden completo.
quiet he's not the one to say this.|esto no le toca decirlo a él.
say find the words|cómo decirlo
awake stay with me|acompáñame
soft carry it quietly|llevar la frase en silencio
hush keep it quiet|sin sonido ni bromas
tuck he puts his head under his wing.|esconde la cabeza bajo el ala.
folded he’ll take it quietly.|la llevará en silencio.
gentle he brought this quietly.|te lo trajo en silencio.
respond write back|responder
deliver a sentence for you.|una frase para ti.
outside he’s been saying it the whole way.|la viene repitiendo desde que salió.
wait an open kitchen window and a brass faucet. a green parrot is on his way.|una ventana abierta y una llave de latón. viene un perico.
land he lands on the faucet, shakes himself and looks you over.|aterriza en la llave del agua, se sacude y te mira de arriba abajo.
come let him in with sound|que pase con sonido
mute just the words|solo leer
answer teach him an answer|responder
another start a new trip|otro viaje
back go back|volver
change change the line|editar
again say it again|repetir
stop stop him|parar
resume take it from the top|de nuevo
paused he waited for you.|te esperó.
tip no voice? try his beak.|¿no se oye? prueba el pico.
beak just his beak|solo el pico
borrow try phone voice|probar voz
learned what he knows · {n} of 8|lo que sabe · {n} de 8
turnA {n} · first voice|{n} · primera voz
turnB {n} · second voice|{n} · segunda voz
latest back to the latest line|volver a la última frase
full eight sentences. he can do the whole trip with his eyes shut.|ocho frases. ya se sabe el camino con los ojos cerrados.
eight eight sentences.|ocho frases.
picked what else did he pick up?|¿qué más aprendió?
kettle the kettle|la tetera
gate a rusty gate|un portón que rechina
phone a phone still ringing|un teléfono que no deja de sonar
radio half of a tune|media canción
whistle the knife sharpener’s whistle|el silbato del afilador
gas the gas truck’s bell|la campana del camión del gas
wall a radio through the wall|el radio del vecino. hasta acá se oye.
lamp right words. wrong audience.|la frase le salió bien. se la dijo a la lámpara.
steam that was the kettle.|esa fue la tetera.
proud he needs a longer chair.|le falta silla.
nap he even says it in his sleep.|hasta en sueños la repite.
sleep a green parrot asleep on the faucet.|un perico verde dormido sobre la llave.
still he’s been practicing.|ha estado ensayando.
large in large letters|en letra grande
close close|salir
send send it|enviar
film as a video|en video
save send or save|compartir
tap tap to record|grabar
cancelFilm cancel · {n}%|parar · {n}%
fail no video this time. try the link.|no salió el video. prueba con el enlace.
loading the film is getting ready. tap again in a moment.|se está preparando el video. toca otra vez en un momento.
nothing nothing saved? open this page in your browser.|¿no se guardó? abre la página en tu navegador.
mp4 parrot.mp4|perico.mp4
webm parrot.webm|perico.webm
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
 good=s=>typeof s==='string'&&s.length<=2048&&s===clean(s)&&G.letters(s).length<=60&&
 /[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&
 !/[\p{Cc}\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff\ud800-\udfff]/u.test(s)
const langs=['en','es','ko','ar','hi','ja','zh','fr','de','pt','it','ru','other']
function detect(s){
 let signs=[['ko',/\p{Script=Hangul}/u],['ar',/\p{Script=Arabic}/u],['hi',/\p{Script=Devanagari}/u],['ja',/[ぁ-ヿ]/u],['zh',/\p{Script=Han}/u],['ru',/\p{Script=Cyrillic}/u]]
 for(let [k,r] of signs)if(r.test(s))return k
 if(/[¿¡]/i.test(s))return 'es'
 if(/\p{L}/u.test(s.replace(/\p{Script=Latin}/gu,'')))return 'other'
 let a=s.toLowerCase().match(/\p{L}+/gu)||[]
 let score=(v)=>a.reduce((n,w)=>n+Number(v.split(' ').includes(w)),0)
 let scores=[
 score('the you to i is in me for we on of my your it this that no love hello thank where miss hi come are at home tomorrow see good a and can do have was will saved'),
 Number(/ñ/i.test(s))+score('ahí ahi vemos rato tarde llego llegué encontré voy llamar llamo vienes siempre también orillita perdón siento papá mamá biopsia estoy salvo feliz corazón pastel cielo mi tienes haces cómo buenos hola te amo quiero la las los el eres está qué dónde tú como estás tengo mucho aquí gracias en es con tu me nos una un que por de del para al no hasta mañana hoy ven casa extraño sí ya vamos buen día buenas noches he guardé feliz cumpleaños beso'),
 score('bonjour salut mon merci suis je toi une pour avec au revoir'),score('hallo ich du dich gut und für mein liebe'),score('obrigado obrigada você não oi bem meu minha'),score('ciao sono gli bella buongiorno con ti')]
 if(!a.length)return /[0-9]/.test(s)?langs[lang]:'other'
 if(scores[lang]===max(...scores))return langs[lang]
 return max(...scores)?['en','es','fr','de','pt','it'][scores.indexOf(max(...scores))]:langs[lang]
}
function tender(s){
 let a=s.toLowerCase().normalize('NFKD').replace(/[\p{M}\p{Cf}]/gu,'').replace(/[^a-z]+/g,' ').trim()
 a=a.replace(/\b(?:pan de muerto|(?:my |the )?(?:phone|battery|laptop) died|we lost (?:the |our )?(?:remote|game|keys|bus)|perdimos (?:el |la )?(?:autobus|partido|camion|llave)|me dejo (?:pastel|un mensaje)|no estoy segur[oa] de (?:que pedir|que comer))\b/g,' ')
 if(/\b(?:biops(?:y|ies|ia|ias)|surgery|cirugia|operacion|me operan|sorry (?:about|for) (?:your|the)|sorry to hear|my condolences|my heart goes out|pesame|condolencias|siento (?:mucho )?(?:lo de|por|tu perdida|su perdida)|lamento (?:mucho )?(?:lo de|tu perdida|su perdida)|nos dejo|en paz descanse|se fue para siempre|no sobrevivio|no lo logro|necesito ayuda|me lastima|no me siento a salvo|estoy en riesgo|i need help|i m in trouble|i feel unsafe|can t keep going|i m being hurt)\b/.test(a))return true
 return /\b(?:bad news|not good news|was diagnosed|didn t make it|isn t safe|not safe|unsafe|not ok(?:ay)?|in danger|hurt(?:ing)? me|help me|abuse\w*|assault\w*|violence|threat\w*|afraid|scared|not feeling safe|don ?t feel safe|can ?t go (?:on|home)|suicid\w*|want to die|end my life|kill(?:ing|ed)?|self harm|don ?t want to live|dying|died|dead|death|passed (?:away|on)|lost (?:(?:the|my|our|a) (?:mom|mum|mother|dad|father|friend|brother|sister|baby|job|child|grand(?:ma|pa|mother|father|child|son|daughter|parents)|son|daughter|uncle|aunt|dog|cat|partner|husband|wife|home)|him|her|someone)|we lost|gone forever|funeral|grief|miscarri\w*|cancer|hospital\w*|ambulance|emergency|accidents?|diagnos\w*|hospice|terrible news|is gone|missing person|divorce|fired|laid off|mala[s]? noticia[s]?|no (?:estoy|estamos|estas|esta|estan) (?:a salvo|segur\w*|bien)|no me siento segur\w*|peligro|me (?:pega|golpea|amenaza|hace dano)|tengo miedo|ayudame|socorro|no puedo mas|se nos murio|sin vida|me dejo|perdi el trabajo|no quiero vivir|quiero (?:morir\w*|matarme)|hacerme dano|violencia|abuso|murio|muert\w*|se nos fue|falleci\w*|entierro|velorio|duelo|perdimos|perdi a|fallec\w*|grave|urgencia\w*|emergencia|me despidieron)\b/.test(a)||/🆘|💔|⚰|خطر|لست بأمان|مات |사망|위험|죽고|돌아가셨/u.test(s)
}
const sample=[tr(home,'sample'),langs[home],false]
function gift(a){
 if(!Array.isArray(a)||a.length<3||a.length>10||a[0]!==1||![0,1].includes(a[1]))throw 0
 let list=a.slice(2).map(e=>{
  if(!Array.isArray(e)||e.length!==3||!good(e[0])||!langs.includes(e[1])||typeof e[2]!=='boolean')throw 0
  return [e[0],e[1],e[2]||tender(e[0])]
 })
 if(G.write([1,a[1],...list]).length>4040)throw 0
 return list
}
const wire=list=>G.write([1,lang,...list]),url=list=>(lang?location.origin+'/es/parrot/you/#':location.origin+'/es/parrot/you/#')+wire(list)

// Word offsets are in the original string. Never take a bite out of a name.
function tokens(s,code){
 let parts=[],end=0
 for(let m of s.matchAll(/\S+/gu)){
  let word=m[0],p=m.index,items=[word]
  if(!/[\p{L}\p{N}]/u.test(word)&&/\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(word))items=G.letters(word)
  else if(/[ぁ-ヿ\p{Script=Han}]/u.test(word)&&globalThis.Intl?.Segmenter){
   let seg=new Intl.Segmenter(code==='ja'?'ja':'zh',{granularity:'word'})
   items=Array.from(seg.segment(word),v=>v.segment)
  }
  for(let v of items){
   end=p+v.length;parts.push({word:v,at:p,end});p=end
  }
 }
 return parts
}
function beats(word,code){
 let s=word.toLowerCase(),count=r=>(s.match(r)||[]).length
 let digits=s.replace(/^\p{P}+|\p{P}+$/gu,'')
 if(/^\d+$/.test(digits)){
  let es=code==='es',unit=es?[2,2,1,1,2,2,1,2,2,2]:[2,1,1,1,1,1,1,2,1,1]
  if(/^20\d\d$/.test(digits)){
   let n=+digits.slice(2),ones=n%10
   if(!n)return es?2:3
   if(n<10)return (es?2:4)+unit[n]
   if(n<20)return (es?[1,2,2,2,3,2,3,4,3,4]:[1,3,1,2,2,2,2,3,2,2])[n-10]+2
   return 2+(es?(n<30?2:n<40?2:3):n<70||n>=80?2:3)+(ones?unit[ones]+Number(es&&n>=30):0)
  }
  return Array.from(digits).reduce((n,d)=>n+unit[d],0)
 }
 if(/^(siobhán|siobhan|schedule|queue|lol)$/u.test(s.replace(/\p{P}/gu,'')))return /queue|lol/.test(s)?1:2
 if(/[\p{Script=Hangul}\p{Script=Han}ぁ-ヿ]/u.test(s))return max(1,count(/[\p{Script=Hangul}\p{Script=Han}ぁ-ヿ]/gu)-count(/[ゃゅょャュョ]/gu))
 if(/\p{Script=Arabic}/u.test(s))return max(1,count(/[\u064b-\u0650]/g),round(count(/\p{L}/gu)/2.35))
 if(code==='hi')return max(1,G.letters(s).filter(v=>/\p{L}/u.test(v)).length-Number(/[क-ह]$/u.test(s)))
 if(code==='ru')return max(1,count(/[аеёиоуыэюя]/gu))
 if(code==='es'){
  s=s.replace(/(q|g)u(?=[ieéí])/g,'$1').replace(/y$/,'i').replace(/h/g,'')
  return max(1,count(/[iuü]?[aeoáéó][iuü]?|[íú]|[iuü]{1,2}/g))
 }
 if(code==='en'){
  s=s.normalize('NFD').replace(/[^a-z]/g,'')
  let fixed={one:1,once:1,every:2,learned:1,people:2,favorite:3,chocolate:3,quiet:2,fire:1,beautiful:3,our:1,somebody:3,recipe:3}
  if(Object.hasOwn?.(fixed,s))return fixed[s]
  if(s.length>3&&!/[^aeiou]le$/.test(s))s=s.replace(/([^td])ed$/,'$1').replace(/e$/,'')
  s=s.replace(/^y/,'')
 }
 return max(1,count(/[aeiouyáéíóúüàâãôêöä]+/gu)||round(count(/\p{L}/gu)/3))
}
function tune(e,limit=9){
 let [s,code]=e,words=tokens(s,code),notes=[],cursor=.21
 for(let w of words){
  w.time=cursor
  let n=beats(w.word,code)
  for(let j=0;j<n;j++){
   let a=.155+(j===n-1?.063:0)
   notes.push({t:cursor,d:a-.012,seed:w.word.codePointAt(0)+j})
   cursor+=a
  }
  cursor+=/[,:;،.!?؟…]$/u.test(w.word)?.16:.052
 }
 let stretch=min(1.17,limit/(cursor+.25))
 for(let w of words)w.time*=stretch
 let question=/[?？؟]/u.test(s)
 notes.forEach((v,i)=>{
  v.t*=stretch;v.d*=stretch
  let last=notes.length-i
  v.hz=410+52*sin(i*1.91)+v.seed%49+(question&&last<3?55:0)
  v.bend=last===1?(question?1.6:.7):i%3===1?.86:1.16
 })
 return {s,code,notes,words,d:(cursor+.25)*stretch}
}
function heard(z,t){
 return t<0?'':z.s
}
function mistake(e,k){
 return k===1?['steam',['',e[1],false]]:['lamp',e]
}
// Two slightly detuned reeds, throat noise and a moving peak in the harmonics.
const rate=48000
function buffer(d){
 let length=Math.ceil(rate*d)
 if(ac)return ac.createBuffer(1,length,rate)
 return new AudioBuffer({sampleRate:rate,length,numberOfChannels:1})
}
function studio(b){
 let data=b.getChannelData(0),seed=1607
 function note(at,d,h,end,vol,grit=0,timbre=0,vib=0){
  let p=0,r=0,n=0,ns=round(d*rate),start=round(at*rate)
  for(let i=0;i<ns&&i+start<data.length;i++){
   let u=i/ns,t=i/rate
   let f=mix(h,end,step(.08,.97,u))*(1+vib*sin(67*t)+timbre*.065*sin(u*PI))
   p+=T*f/rate;r+=T*f*(1.047+.018*sin(t*131))/rate
   seed=(Math.imul(1664525,seed)+1013904223)>>>0
   let raw=seed/2147483648-1;n+=.28*(raw-n)
   let a=sin(p)+grit*(raw*.43+n)
   if(timbre)a=.57*a+.32*sin(r)+.42*sin(2*p+.8*sin(r))+.28*sin(3*p+2*sin(u*4))+.17*sin(4*r)+.11*sin(6*p)
   let env=min(1,t/.012,(d-t)/.024)*pow(max(0,sin(PI*u)),.37)
   if(i+start>=0)data[i+start]+=vol*env*a
  }
 }
 function chirp(t,v,up){
  note(t,.112,up?493:798,up?840:513,v,.41,1,.047)
  note(t+.066,.082,1235,712,v*.25,.26,1)
 }
 function beak(z,t=0,v=1,bookends=true){
  if(bookends)chirp(t,.095*v,true)
  for(let {t:x,d,hz,bend,seed} of z.notes){
   note(t+x,d,hz,hz*bend,v*.165,.29,1,.032)
   note(t+x+.004,d*.3,1870+seed%310,970,.03*v,1)
  }
  if(bookends)chirp(t+z.d-.16,.09*v,false)
 }
 function fx(k,t=0){
  if(k==='kettle'){
   note(t,1.24,680,1610,.083,.54,0,.008);note(t+.04,1.19,1360,3220,.029,.3)
   note(t+.33,.87,110,127,.016,5)
  }else if(k==='gate'){
   for(let i=0;i<3;i++)note(t+i*.24,.32,285+125*i,575+80*i,.105,.39,1,.09)
   note(t+.97,.113,166,66,.21,1.6)
  }else if(k==='phone'){
   for(let j of [0,.59])for(let i=0;i<7;i++){
    note(t+j+i*.054,.051,832,817,.074);note(t+j+i*.054,.044,1131,1131,.064)
   }
  }else if(k==='gas'){
   for(let [delay,gain] of [[0,1],[.16,.58],[.67,.81]]){
    note(t+delay,.052,235,94,.094*gain,2.6)
    for(let [f,v,len] of [[347,.103,.34],[554,.078,.46],[907,.058,.31],[1423,.047,.24],[2296,.029,.11]])
     note(t+delay,len,f,f*.991,v*gain,.11)
   }
  }else if(k==='whistle'){
   let h=[861,1032,1244,1410,1652,1902,1698,1380,1130,942]
   h.forEach((f,i)=>note(t+i*.103,.143,f,f*1.027,.096,.17,0,.006))
  }else if(k==='radio'||k==='wall'){
   let wall=k==='wall'
   ;[330,415,494,466,415].forEach((h,i)=>{
    note(t+[0,.205,.4,.77,.95][i],.26,h,h*.995,wall?.077:.094,.052,0,.009)
    note(t+i*.228,.28,h/2,h/2,.068)
    if(!wall)note(t+i*.227,.23,h*2,h*2,.039)
   })
   if(wall)note(t,1.19,91,91,.01,1)
  }else if(k==='flight'){
   for(let j=0;j<6;j++)note(t+j*.128,.14,133,63,.042,2.7)
  }else if(k==='walk'){
   for(let j=0;j<9;j++)note(t+j*.19,.064,425,199,.083,1.1)
  }else if(k==='room'){
   for(let j=0;j<16;j++)note(j,.071,510+(j%2)*122,178,.024,1.2)
   note(0,16,98,99,.003,1.24)
  }else chirp(t,.097,true)
 }
 return {fx,beak}
}

// Each cut-out has a 512 by 448 registration box. Feet at (256,406).
const pics={},names='kitchen chair tap lamp listen wrong right walk fly land foot sleep tuck'.split(' ')
function bounded(p){
 return Promise.race([p,new Promise(resolve=>setTimeout(resolve,3500))])
}
let filmArt=null
const ready=bounded(Promise.all(names.map(k=>new Promise(done=>{
 let a=pics[k]=new Image()
 a.onload=()=>{done(true);refresh()}
 a.onerror=()=>done(false);a.src='/parrot/'+k+'.webp'
}))))
const art=()=>ready
let g
function frame(ctx,w,h,fn){
 let before=g;g=ctx;g.save()
 try{
  let W=g.canvas.width,H=g.canvas.height,z=min(W/w,H/h)
  g.setTransform(1,0,0,1,0,0);rect('#123e38',0,0,W,H)
  g.translate((W-w*z)/2,(H-h*z)/2);g.scale(z,z)
  g.beginPath();g.rect(0,0,w,h);g.clip();fn()
 }finally{g.restore();g=before}
}
function rect(c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
function oval(c,x,y,w,h){g.beginPath();g.ellipse(x,y,w,h,0,0,T);g.fillStyle=c;g.fill()}
function img(k,x,y,w,h){
 let a=(filmArt||pics)[k]
 if(a?.complete&&a.naturalWidth){g.drawImage(a,x,y,w,h);return}
 g.save();g.translate(x,y);g.scale(w/512,h/448)
 if(k==='kitchen'){
  rect('#ffda99',0,0,512,448)
  rect('#35736a',76,8,367,278);rect('#a2dcd3',83,14,353,260)
  oval('#fff3b8',357,81,36,32)
  for(let i=0;i<7;i++){
   let y=180+27*sin(i*3.8)
   rect(['#e68858','#efb55e','#da7661'][i%3],83+50*i,y,53,275-y)
   rect('#805145',81+50*i,y,55,6);rect('#fff0ae',96+50*i,y+14,15,21)
  }
  rect('#fef1cb',60,275,397,12);rect('#be7241',0,340,512,108)
 }else if(k==='chair'){
  for(let i of [42,142,242,342,442])rect('#9c3425',i,40,26,408)
  rect('#be4228',0,30,512,61);rect('#ee7641',0,30,512,9)
 }else if(k==='tap'){
  rect('#94552d',341,78,70,370);rect('#f5be63',349,78,18,370)
  rect('#af7130',37,53,350,69);rect('#f9cd71',38,53,345,12)
  oval('#af7130',376,86,35,34);rect('#ac682f',37,88,69,93)
  oval('#714936',71,178,35,13);oval('#8ed7cf',70,226,12,19)
 }else if(k==='lamp'){
  rect('#814431',243,140,26,260);oval('#773a29',256,398,140,21)
  oval('#ffbf39',256,121,176,111);rect('#ffbf39',80,122,352,65)
  oval('#fff8c1',256,188,176,24)
 }else{
  let tuck=k==='tuck',sleep=k==='sleep'
  oval('#205949',192,322,56,110)
  for(let j of [226,297])oval('#ce6a23',j,403,32,11)
  oval('#368044',256,266,120,133);oval('#95ba48',293,287,70,98)
  if(!tuck){
   oval('#326e38',257,79,14,42)
   oval('#499836',278,161,101,107);oval('#ffce48',302,174,63,62)
   oval('#ef7b16',376,184,37,26);oval('#b44620',370,k==='wrong'?231:207,28,15)
   oval('#292224',317,139,17,sleep?3:20)
   if(!sleep)oval('#fff9df',322,132,5,6)
  }else oval('#edc947',216,207,53,51)
  oval('#21694f',tuck?234:196,tuck?239:267,tuck?103:63,92)
  if(tuck){
   oval('#368044',227,244,74,70)
   oval('#21694f',250,224,76,61)
   oval('#efc047',168,197,17,29)
  }
 }
 g.restore()
}
function bird(k,x,y,z=1,dir=1,r=0,look=0){
 g.save();g.translate(x,y);g.scale(z*dir,z);g.rotate(r)
 img(k,-256,-406,512,448)
 if(look&&k==='foot'&&(filmArt||pics).foot?.complete&&pics.foot.naturalWidth){
  // The painted eye tracks down, waits, then comes straight back to you.
  g.translate(-256,-406);g.beginPath();g.ellipse(360,164,23,24,-.44,0,T);g.clip()
  let paper=g.createLinearGradient(340,145,363,183)
  paper.addColorStop(0,'#efc79a');paper.addColorStop(1,'#fff1d6')
  rect(paper,330,136,60,60)
  g.translate(-12*look,8*look)
  g.beginPath();g.ellipse(367,160,15.8,18.7,-.5,0,T);g.clip()
  g.drawImage(pics.foot,0,0)
 }
 g.restore()
}
function kitchen(open){
 img('kitchen',0,-12,1000,1000)
 if(open>=1)return
 // A second sash catches the sky, then folds back against the jamb.
 let w=347*(1-open)
 g.save();g.globalAlpha=1-step(.77,1,open)
 for(let i of [0,1]){
  g.save();g.translate(i?853:166,21);g.scale(i?-1:1,1)
  rect('#bcdcc32c',0,0,w,565)
  let sheen=g.createLinearGradient(0,291,w,408)
  ;['#ffffff00','#fffcda42','#ffffff06','#ffe7bb30'].forEach((c,j)=>sheen.addColorStop(j/3,c))
  rect(sheen,0,0,w,565)
  rect('#426a56',w-10,0,12,573);rect('#d2d8ac',w-12,0,3,567)
  rect('#478578',0,557,w,16);rect('#ffe7ab',0,555,w,4)
  oval('#b86a28',w-9,423,9,13);oval('#ffe184',w-12,419,4,5)
  g.restore()
 }
 g.restore()
}
function pose(kind,dt,len=1,tap=false){
 return {kind,dt,len,tap}
}
function stage(v){
 let {kind:k,dt:t,len:d,tap,z,edge,part}=v
 let f=K(t/d),out=k==='leave',arr=k==='arrive',asleep=k==='sleep',quiet=k==='tuck'
 let windowOpen=tap||k==='gone'?1:out?step(0,.32,f):0
 kitchen(windowOpen)
 if(k==='lamp'||k==='lampLook')img('lamp',707,393,274,343)
 if(tap)img('tap',263,434,387,340)
 else img('chair',102,518,796,387)
 if(k==='gone'||k==='empty')return
 let x=tap?479:491,y=tap?477:557,r=0,dir=1,scale=tap?1.12:1.285,b=k
 let turn=k==='walk',flight=false,look=0
 if(arr){
  let a=step(.085,.49,f)
  if(f<.085)return
  x=692-213*a;y=118+359*a-95*sin(PI*a)
  scale*=.15+.85*a;flight=a<1
  b=flight?'fly':f<.68?'land':'foot'
  if(!flight&&f<.68)r=.065*sin(67*t)*K(1-(f-.5)*4)
  if(f>=.68){look=step(.68,.8,f)-step(.88,1,f);r=f<.89?-.05:.025}
  if(flight)dir=-1
 }else if(out){
  let a=step(.24,.98,f)
  x+=142*sin(a*PI)+28*a;y-=380*a+89*sin(a*PI)
  scale*=1-.93*a;flight=a>0;b=flight?'fly':'foot'
  if(a>.958)return
 }else if(turn){
  let n=f*9,u=n%1
  x+=204*sin(f*T)
  dir=f<.25||f>.75?1:-1
  b=u<.48?'walk':'land';y-=abs(sin(PI*u))*14;r=.045*sin(T*n)
 }else if(k==='listen'){
  b=t>.44&&t<.96?'foot':'listen';r=t>.97?.046:0
 }else if(k==='lampLook')b='foot'
 else if(k==='hold')b='right'
 else if(k==='land'&&t>.38)b=t>.81?'land':'foot'
 if(z&&!asleep&&!quiet){
  let a=part??t
  let speaking=z.notes.some(n=>a>=n.t&&a<n.t+n.d*.73)
  b=speaking?'wrong':a>=z.d-.13?'right':'listen'
  if(k==='lamp')r=.092
  if(speaking)r-=.033
 }
 if(asleep||quiet){b=k;y+=2*sin(3*t)}
 if(part===-1){b='listen';r=0}
 if(!flight)oval('#582a2a47',x,y-2,91*scale,10)
 bird(b,x,y,scale,dir,r,look)
 if(asleep)rect('#11234f4a',0,0,1000,790)
}
function draw(v){
 if(!v||job||away)return
 let view=v
 if(calm.matches){
  let k=({arrive:'land',leave:'gone',walk:'right',lampLook:'foot'})[v.kind]||v.kind
  view={...v,kind:k,dt:0,part:0,z:k==='lamp'?v.z:null}
 }
 frame(C.getContext('2d'),1000,790,()=>stage(view))
}
function print(s,x,y,n,w,col,serif=false){
 g.font=serif?'italic bold '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif'
 g.textAlign='center';g.textBaseline='middle';g.direction=G.way(s)
 g.fillStyle=col;g.fillText(s,x,y,w)
}
function poster(){
 img('kitchen',0,-147,1200,1200)
 g.save();g.translate(853,291);g.rotate(-.051)
 let a=tr(home,'title').split(' '),n=2
 rect('#70311d42',-320,-158,645,340)
 rect('#fff5cd',-325,-170,645,340)
 g.strokeStyle='#ad4023';g.lineWidth=4;g.strokeRect(-312,-157,619,314)
 print(a.slice(0,n).join(' '),2,-65,92,561,'#174e42',true)
 print(a.slice(n).join(' '),2,56,103,571,'#ac3821',true)
 g.restore()
 bird('wrong',182,1140,3.34)
}
const filmCache=new WeakMap()
function cut(e){
 if(filmCache.has(e))return filmCache.get(e)
 let [k,wrong]=mistake(e,2),a=tune(wrong,2.97),b=tune(e,6.95)
 let v={k,a,b,start:6.85}
 filmCache.set(e,v);return v
}
function score(e){
 let a=buffer(seconds),s=studio(a)
 if(!e[2]){
  s.fx('room')
  let q=cut(e)
  s.fx('flight',.12);s.beak(q.a,2.55)
  s.fx(street(e)[0],5.57)
  s.beak(q.b,q.start);s.fx('walk',14.08)
 }
 return a
}
function movie(ctx,t,e){
 if(ctx.canvas.width>ctx.canvas.height)return frame(ctx,1200,630,poster)
 let {a,b,k,start}=cut(e),q=e[2],v,line='',tag='',l=e[1]==='es'?1:e[1]==='en'?0:lang
 if(q){v=pose('tuck',t,16,true);line=e[0];tag=tr(l,'gentle')}
 else if(t<2.55){v=pose('arrive',t,2.55,true);tag=tr(l,'outside')}
 else if(t<5.57){
  let dt=t-2.55;v={...pose(k,dt,3.02,true),z:a}
  line=heard(a,dt);tag=tr(l,k)
 }else if(t<start){v=pose('foot',0,1,true);tag=tr(l,street(e)[0])}
 else{
  let dt=t-start
  v=t>=14?pose('walk',t-14,2,false):dt>b.d+.25?pose('right',0,1,true):{...pose('listen',dt,b.d,true),z:b}
  line=heard(b,dt)
 }
 frame(ctx,1000,1250,()=>{
  rect('#fff3cd',0,0,1000,1250)
  print(tr(l,q?'deliver':'title'),500,68,78,923,'#a33520',true)
  g.save();g.translate(0,139);g.beginPath();g.rect(0,0,1000,790);g.clip();stage(v);g.restore()
  rect('#12564a',0,929,1000,321)
  if(tag)print(tag,500,line?977:1089,49,904,'#ffe4a0',true)
  if(line){
   let rows=G.fold(line,20,3),h=(tag?204:276)/rows.length
   rows.forEach((s,j)=>print(s,500,(tag?1016:948)+h*(j+.5),min(105,h*.82),923,'#fffbe9'))
  }
 })
}

let on=false,retry=false,ac=null,playing=null,source=null,utter=null,own=false,
 view=pose('listen',0),raf=0,away=false,job=null,file=null,prepared=null,idle=0
function soundLabel(){
 S.textContent=L(retry?'retry':on?'on':'off')
 S.setAttribute('aria-pressed',String(on))
}
function silence(){
 let s=source;source=null
 if(s)try{s.stop();s.disconnect()}catch{}
 if(utter){
  let u=utter;utter=null
  u.detach?.()
  u.onstart=u.onend=u.onboundary=u.onerror=null
  try{speechSynthesis.cancel()}catch{}
 }
}
function hush(){silence();G.close(ac);ac=null;G.loud(false)}
function listen(){
 if(!on||away||job)return
 let a
 function fail(){
  if(a&&a!==ac)return
  retry=true;on=false;hush();soundLabel()
  if(playing?.local)restartBeak(playing)
 }
 try{
  if(!ac){
   G.loud(true);ac=new(window.AudioContext||window.webkitAudioContext)()
  }
  a=ac
  let start=a.currentTime
  let q=a.createBufferSource();q.buffer=a.createBuffer(1,1,a.sampleRate);q.connect(a.destination);q.start()
  let ran=a.state==='running'
  a.onstatechange=()=>{
   if(a!==ac)return
   if(a.state==='running')ran=true
   else if(ran||a.state==='interrupted'||a.state==='closed')fail()
  }
  a.resume().catch(fail)
  setTimeout(()=>{if(ac===a&&(a.state!=='running'||a.currentTime<=start))fail()},1500)
 }catch{fail()}
}
function noise(d,fn){
 if(!on||!ac||away||job||quietNow()||document.hidden)return
 try{
  if(source){try{source.stop();source.disconnect()}catch{}source=null}
  let b=buffer(d);fn(studio(b))
  let q=source=ac.createBufferSource();q.buffer=b;q.connect(ac.destination);q.start()
 }catch{on=false;retry=true;hush();soundLabel()}
}
function voices(){
 try{return Array.from(speechSynthesis.getVoices())}catch{return []}
}
voices()
function speaks(v,code){
 return code!=='other'&&v?.localService===true&&typeof v.name==='string'&&v.name.trim()!==''&&
  typeof v.lang==='string'&&v.lang.toLowerCase().split(/[-_]/)[0]===code
}
function borrow(p){
 let z=p.b.z
 if(!on||own||quietNow()||!ac||away||job||document.hidden||!/\p{L}/u.test(z.s)||/[<>]/.test(z.s))return false
 try{
  let synth=speechSynthesis
  let v=voices().filter(q=>speaks(q,z.code)).sort((a,b)=>Number(/^es[-_]MX$/i.test(b.lang))-Number(/^es[-_]MX$/i.test(a.lang)))[0]
  if(!v)return false
  let u=new SpeechSynthesisUtterance()
  u.lang=v.lang;u.voice=v;u.pitch=1.56;u.rate=1.16;u.volume=.94
  if(u.voice!==v||!speaks(v,z.code))return false
  u.text=z.s
  const active=()=>playing===p&&utter===u&&!away&&on
  function eligible(){
   try{
    let list=voices()
    return list.includes(v)&&!list.some(w=>w!==v&&(w.name===v.name||v.voiceURI&&w.voiceURI===v.voiceURI))&&
     u.voice===v&&u.lang===v.lang&&speaks(u.voice,z.code)&&!document.hidden
   }catch{return false}
  }
  function changed(){if(active()&&!eligible())restartBeak(p)}
  u.onstart=()=>{
   if(!active()||p.begun)return
   if(!eligible())return restartBeak(p)
   p.start=now();p.begun=true
   noise(z.d+.03,s=>s.beak(z,0,.55,false))
  }
  u.onerror=()=>{if(active())restartBeak(p)}
  u.onend=()=>{
   if(!active())return
   if(!p.begun)return restartBeak(p)
   // A silent engine can send both events. Let every note finish.
   p.local=false;utter=null;p.unwatch()
  }
  noise(.24,s=>s.fx('pip'))
  if(!on||!ac||away||job||playing!==p||synth.speaking||synth.pending||synth.paused||!eligible())return false
  p.local=true;utter=u
  p.unwatch=()=>synth.removeEventListener('voiceschanged',changed)
  synth.addEventListener('voiceschanged',changed)
  u.detach=p.unwatch
  if(!active()||!eligible()){p.unwatch();utter=null;p.local=false;return false}
  synth.speak(u)
  return true
 }catch{silence();p.local=false;return false}
}
function restartBeak(p){
 if(playing!==p)return
 silence();p.local=false;p.start=now();p.begun=true
 let z=p.b.z
 if(p.drew&&!$('#spoken bdi')){
  let words=add($('#spoken'),'bdi',z.s)
  if(z.code!=='other')words.lang=z.code
 }
 noise(z.d+.02,s=>s.beak(z,0,p.b.kind==='sleep'?.49:1))
}
function stop(){
 clearTimeout(idle);cancelAnimationFrame(raf);raf=0;playing=null;silence()
}
function refresh(){draw(view)}
function rest(v,line='',cap=''){
 view=v;draw(v);caption(line,cap)
}
function sing(e,tap=false,kind='listen',local=true,cap=''){
 let z=tune(e)
 return {...pose(kind,0,z.d,tap),z,local,cap}
}
function moment(kind,len,tap=false,fx='',cap=''){
 return {...pose(kind,0,len,tap),fx,cap}
}
function sequence(list,finish){
 stop()
 let todo=list.slice()
 function stepNext(){
  silence()
  if(!todo.length){playing=null;finish();return}
  let b=todo.shift(),p=playing={b,start:now(),edge:-1,rest:[b,...todo],finish}
  if(b.z){
   if(!(b.local&&borrow(p)))restartBeak(p)
  }else if(b.fx)noise(b.len,s=>s.fx(b.fx))
  let status=$('#spoken')
  status.replaceChildren()
  if(b.cap)add(status,'span',L(b.cap)+' ')
  if(b.z&&!p.local){
   let words=add(status,'bdi',b.z.s)
   if(b.z.code!=='other')words.lang=b.z.code
  }
  function tick(){
   if(playing!==p||away||job||document.hidden)return
   let t=now()-p.start,z=b.z,a=t,done=t>=b.len
   if(p.local){
    if(!p.begun){
     if(t>1.65||!on){restartBeak(p);t=a=0}
     else a=-1
     done=false
    }else done=t>=min(11.8,max(3,z.d*1.7+1))
   }
   let text=z?heard(z,a):b.line||''
   view={...b,dt:t,part:a}
   if(!calm.matches||!p.drew){draw(view);p.drew=true}
   caption(text,b.cap||'')
   if(done){
    if(z)caption(z.s,b.cap||'')
    stepNext()
   }else raf=requestAnimationFrame(tick)
  }
  tick()
 }
 stepNext()
}
S.onclick=()=>{
 if(away||job)return
 on=!on;retry=false
 if(on){
  listen()
  if(playing?.b.z)restartBeak(playing)
  else if(!playing&&!quietNow())noise(.23,s=>s.fx('pip'))
 }else{
  hush()
  if(playing?.local)restartBeak(playing)
 }
 soundLabel()
}

const show=(s,v=true)=>$(s).hidden=!v,set=(s,t)=>{if($(s).textContent!==t)$(s).textContent=t},
 add=(p,tag,s='',id='')=>{let e=el(tag);if(id)e.id=id;e.textContent=s;p.append(e);return e},
 row=p=>{let r=add(p,'div');r.className='row';return r},
 hint=(p,k)=>{let a=add(p,'p',L(k));a.className='fine';return a},
 btn=(p,k,fn,cls='',id=k)=>{
  let b=add(p,'button',L(k),id);b.type='button';b.className=cls
  b.onclick=()=>{if(!job&&!away&&b.isConnected)fn(b)}
  return b
 },
 main=(p,k,fn)=>btn(p,k,fn,'gold')
let mode='',here='',historyLines=[],current=sample,paused,quietForm=false
function caption(s,k){
 D.hidden=!s;D.lang=current[1]==='other'?'':current[1];set('#line',s);set('#caption',k?L(k):'')
 D.title=L('large')
}
D.onclick=()=>{
 if(!D.textContent||job||away)return
 clearTimeout(idle)
 if(playing)pauseScene()
 let first=!$('#bigger')
 G.bigger(D.textContent)
 let d=$('#bigger'),words=$('#giftWords')
 if(first)G.fit(d)
 words.lang=D.lang
 d.setAttribute('aria-label',L('large'));set('#bigger button',L('close'))
 words.focus({preventScroll:true});d.scrollTop=0
}
document.addEventListener('close',e=>{
 if(e.target.id==='bigger'&&!away)offerResume()
},true)
function clearShare(){
 I.replaceChildren();B.value='';B.hidden=true;B.setAttribute('aria-label',L('copy'))
}
function quietNow(){return mode==='write'?quietForm:current[2]}
function base(m,h,alt='who',focus=true){
 stop();paused=null;mode=m;quietForm=false
 $('#bigger[open]')?.close()
 if($('#giftWords'))set('#giftWords','')
 clearShare();file=prepared=null
 document.documentElement.lang=lang?'es':'en'
 document.title=L(current[2]&&m!=='write'?'deliver':'title')
 if(quietNow()){hush();on=retry=false}
 S.hidden=quietNow();soundLabel()
 set('#bad','');set('#error','');set('#spoken','');set('h1',L(h))
 C.setAttribute('aria-label',L(alt));show('#tools',false)
 $('#tools').before($('#error'))
 W.replaceChildren();M.replaceChildren();caption('','')
 if(focus){$('h1').focus({preventScroll:true});scrollTo(0,0)}
}
function privacy(){
 let p=$('#privacy')||add($('#desk'),'p','','privacy')
 p.className='fine';p.textContent=L('privacy')
}
function write(old=null,focus=true){
 let replying=historyLines.length>0,latest=historyLines[historyLines.length-1]
 let manual=old?old[2]&&!tender(old[0]):!!latest?.[2],lastQ=null
 current=old||sample
 base('write',replying?latest[2]?'respond':'answer':'title','who',focus)
 let f=add(W,'form'),label=add(f,'label',L(replying?'reply':'first')),a=add(label,'textarea','','words')
 f.autocomplete='off';a.autocomplete='off';a.autocapitalize='off';a.spellcheck=false
 a.setAttribute('autocorrect','off');a.dir='auto';a.rows=2
 a.setAttribute('aria-describedby','count error')
 a.placeholder=L('sample');a.value=old?.[0]||''
 let pick=add(f,'div','','pick'),choice=add(pick,'label'),sr=add(choice,'span',L('language'))
 sr.className='sr'
 let select=add(choice,'select','','language'),counter=add(pick,'span','','count')
 for(let k of ['auto',...langs])select.add(new Option(L(k),k))
 select.value=old?.[1]||'auto'
 let help=add(f,'div','','help');hint(help,'quiet')
 for(let k of ['say','awake'])add(help,'a',L(k)).href='/'+k+'/'
 let actions=row(f),submit=add(actions,'button','','teach')
 submit.type='submit';submit.className='gold'
 if(replying)btn(actions,'back',()=>perch(historyLines[historyLines.length-1],false),'plain')
 else btn(actions,'try',()=>{a.value=L('sample');select.value='auto';update();a.focus()},'plain','sample')
 let gentle=btn(M,'hush',()=>{manual=!manual;update()},'plain')
 help.setAttribute('role','status')
 function update(){
  set('#error','')
  let s=clean(a.value.slice(0,2049)),n=G.letters(s).length
  counter.textContent=n+' / 60';counter.classList.toggle('full',n>60)
  let k=detect(s)
  select.options[0].text=s?L('auto')+' · '+L(k):L('auto')
  let hard=tender(s)
  quietForm=manual||hard
  gentle.hidden=hard;gentle.setAttribute('aria-pressed',String(manual))
  help.hidden=!hard
  if(quietForm!==lastQ){
   lastQ=quietForm
   submit.textContent=L(quietForm?'soft':'teach')
   C.setAttribute('aria-label',L(quietForm?'tuck':'who'))
   if(!replying)show('#sample',!quietForm)
   let heading=L(quietForm?(replying?'respond':'deliver'):replying?'answer':'title')
   set('h1',heading);document.title=heading;S.hidden=quietForm
   if(quietForm){hush();on=retry=false;soundLabel();a.placeholder=''}
   else a.placeholder=L('sample')
   rest(pose(quietForm?'tuck':'listen',0))
  }
 }
 let composing=false
 a.oncompositionstart=()=>{composing=true}
 a.oninput=e=>{if(!composing&&!e.isComposing)update()}
 a.oncompositionend=()=>{composing=false;update()}
 f.onsubmit=e=>{
  e.preventDefault()
  if(composing||away||job||mode!=='write'||!f.isConnected)return
  update()
  let s=clean(a.value.slice(0,2049))
  function error(k){
   let message=$('#error')
   message.textContent=L(k)
   label.after(message)
   a.focus();a.scrollIntoView({block:'center'})
  }
  if(a.value.length>2048||!good(s))return error('badSize')
  let entry=[s,select.value==='auto'?detect(s):select.value,quietForm]
  // Reserve space for sixty four-byte characters on every future trip.
  let trial=[...historyLines,entry]
  while(trial.length<8)trial.push(['🐦'.repeat(60),'other',false])
  if(wire(trial).length>4030)return error('short')
  a.blur();current=entry
  if(quietForm)book(entry)
  else lesson(entry,1)
 }
 update();privacy()
}
function lesson(e,n){
 base('lesson','title')
 function finish(){
  W.replaceChildren()
  let r=row(W),last=n===3
  if(last){
   rest(pose('right',0),e[0],'proud')
   main(r,'window',()=>{
    base('leaving','title','flying')
    sequence([moment('leave',1.69,false,'flight','flying')],()=>book(e))
   })
  }else main(r,'lesson',()=>lesson(e,n+1))
  btn(r,'change',()=>write(e),'plain')
 }
 let clips=[moment('listen',1.08,false,'','watch')]
 if(n<3){
  let [k,a]=mistake(e,n)
  if(k==='lamp')clips.push(moment('lampLook',.52))
  if(a[0])clips.push(sing(a,false,k,false,k))
  if(k==='steam')clips.push({...moment('foot',1.34,false,'kettle',k),line:a[0]})
 }else clips.push(sing(e),{...moment('walk',1.92,false,'walk','proud'),line:e[0]})
 sequence(clips,finish)
 btn(W,'change',()=>write(e),'plain')
}
function book(e){
 current=e
 base('book',e[2]?'folded':'flying',e[2]?'tuck':'flight')
 rest(pose(e[2]?'tuck':'gone',0),e[0],e[2]?'':'flight')
 show('#tools');set('#send',L('send'));set('#film',L('film'))
 btn(M,'change',()=>write(e),'plain')
 privacy()
}
$('#send').onclick=()=>{
 if(job||away||mode!=='book')return
 clearShare();G.send(url([...historyLines,current]),{info:I,box:B})
}
const translations=new Map(['show','copyIt','instruction','copied'].map(k=>dict.get(k)))
new MutationObserver(()=>{
 if(!lang)return
 for(let e of [I,...I.querySelectorAll('button')])for(let n of e.childNodes)
  if(n.nodeType===3&&translations.has(n.data))n.data=translations.get(n.data)
 if(!B.hidden)B.setAttribute('aria-label',L('manual'))
}).observe(I,{childList:true,subtree:true})

function street(e){
 return e[1]==='es'||(e[1]==='other'&&lang)?['whistle','gas','wall']:['kettle','gate','phone','radio']
}
function enter(e,audible){
 if(mode!=='wait')return
 on=audible;retry=false
 if(!audible){hush();return perch(e,false)}
 listen()
 base('in','deliver','land')
 btn(W,'stop',()=>perch(e,false),'plain')
 sequence([moment('arrive',3.22,true,'flight','land'),sing(e,true)],()=>perch(e,true))
}
function guest(){
 let e=current=historyLines[historyLines.length-1]
 if(e[2]){perch(e,false);return}
 base('wait','deliver','wait')
 rest(pose('empty',0,1,true),'','outside')
 let r=row(W)
 main(r,'come',()=>enter(e,true));btn(r,'mute',()=>enter(e,false),'plain')
 privacy()
}
function newTrip(){
 let path=lang?'/es/parrot/':'/parrot/'
 try{history.pushState(null,'',path)}catch{location.assign(path);return}
 load()
}
function perch(e,surprises){
 current=e
 let full=historyLines.length===8
 base('perch',e[2]?'gentle':full?'eight':'deliver',e[2]?'tuck':'land')
 let index=historyLines.indexOf(e)
 if(index>=0)add(W,'small',L(index%2?'turnB':'turnA',{n:index+1}))
 let r=row(W),latest=historyLines[historyLines.length-1]
 if(e!==latest)main(r,'latest',()=>perch(latest,false))
 else if(!full)main(r,e[2]?'respond':'answer',()=>write())
 else btn(r,'another',newTrip)
 let replay=btn(r,'again',()=>{
  if(playing){still();return}
  if(!on){on=true;retry=false;listen();soundLabel()}
  repeat()
 })
 let help=hint(W,'tip')
 let manual=btn(W,own?'borrow':'beak',b=>{
  own=!own;b.textContent=L(own?'borrow':'beak')
  if(!on){on=true;retry=false;listen();soundLabel()}
  repeat()
 },'plain','voice')
 let extras=add(W,'details','','pickups')
 add(extras,'summary',L('picked'))
 let sounds=row(extras)
 for(let k of street(e))btn(sounds,k,()=>{
  if(!on){on=true;retry=false;listen();soundLabel()}
  perform([moment('foot',1.4,true,k,k)],()=>still(k))
 })
 let memory=add(M,'details','','memory')
 add(memory,'summary',L('learned',{n:historyLines.length}))
 historyLines.forEach((a,i)=>{
  let b=btn(memory,'again',()=>perch(a,false),'','line'+i)
  b.replaceChildren()
  add(b,'small',L(i%2?'turnB':'turnA',{n:i+1}))
  let text=add(b,'bdi',a[0]);text.lang=a[1]==='other'?'':a[1]
  if(a===e)b.setAttribute('aria-current','true')
 })
 if(e[2]){
  replay.hidden=help.hidden=manual.hidden=extras.hidden=true
  rest(pose('tuck',0,1,true),e[0],'')
 }else{
  still()
  if(full)hint(W,'full')
  if(surprises&&!calm.matches)schedule(0)
 }
 function perform(beats,done){
  if(e[2]||current!==e)return
  replay.textContent=L('stop')
  sequence(beats,done)
 }
 function still(k=''){
  stop();replay.textContent=L('again')
  C.setAttribute('aria-label',L('land'))
  rest(pose('land',0,1,true),e[0],k)
 }
 function repeat(){
  C.setAttribute('aria-label',L('land'))
  perform([sing(e,true)],()=>still())
 }
 function schedule(i){
  idle=setTimeout(()=>{
   if(mode!=='perch'||away||job||G.reading()||calm.matches||memory.open||extras.open||document.hidden)return
   if(i===0){
    let k=street(e)[(historyLines.length-1)%street(e).length]
    perform([moment('foot',1.3,true,k,k),moment('land',.75,true),sing(e,true,'listen',false,'still')],()=>{still();schedule(1)})
   }else{
    C.setAttribute('aria-label',L('sleep'))
    perform([moment('sleep',1.17,true,'','nap'),sing(e,true,'sleep',false,'nap')],()=>{
     replay.textContent=L('again');rest(pose('sleep',0,1,true),e[0],'nap')
    })
   }
  },i?13200:8650)
 }
 privacy()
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
const fonts=bounded(Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).catch(()=>{})),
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
  clearTimeout(timeout);G.close(rec);job=null;filmArt=null;controls.forEach(b=>b.disabled=false)
  F.textContent=L(file?'save':prepared?'tap':'film');refresh()
  if(on){on=false;soundLabel()}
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
   ;[sound]=await Promise.all([score(x),fonts,art(x)])
   if(signal.aborted)return
   if(plan&&plan.how!=='fast'){prepared={x,sound};return}
  }

  filmArt=Object.fromEntries(Object.entries(pics).filter(([,a])=>a.complete&&a.naturalWidth))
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
 here=location.href;job?.abort();hush();on=false;own=false;retry=false
 historyLines=[];lang=location.pathname.startsWith('/es/')?1:home
 if(location.hash||/\/you(?:\/index\.html|\/)?$/.test(location.pathname)){
  let a
  try{a=G.read();historyLines=gift(a)}
  catch{
   current=[ '', 'other', true ]
   base('broken','deliver','tuck',false)
   rest(pose('tuck',0));set('#bad',L('broken'))
   $('#privacy')?.remove()
   main(W,'another',newTrip);return
  }
  lang=a[1];guest()
 }else write(null,false)
}
function navigate(){if(here!==location.href)load()}
addEventListener('popstate',navigate);addEventListener('hashchange',navigate)
function pauseScene(){
 let p=playing
 if(!p)return
 stop()
 if(mode==='perch'){perch(current,false);return}
 paused={rest:p.rest,finish:p.finish}
}
function offerResume(){
 if(!paused||$('#resume'))return
 set('#caption',L('paused'))
 main(W,'resume',b=>{
  let p=paused;paused=null;b.remove()
  if(on)listen()
  sequence(p.rest,p.finish)
 })
}
G.nap(()=>{
 away=true;job?.abort()
 if(playing)pauseScene()
 stop();hush()
},()=>{
 away=false;navigate()
 if(paused)offerResume()
 else if(on){on=false;retry=true;soundLabel()}
 if(mode==='write')$('#words')?.dispatchEvent(new Event('input'))
 refresh()
})
function motion(){
 if(calm.matches){
  clearTimeout(idle)
  if(mode==='perch'&&playing)return perch(current,false)
 }
 refresh()
}
if(calm.addEventListener)calm.addEventListener('change',motion)
else calm.addListener?.(motion)
load()
Promise.all([ready,fonts]).then(refresh)
window.PARROT={seconds:16,ready:Promise.all([ready,fonts]),draw:(ctx,t)=>movie(ctx,K((+t||0)/seconds)*seconds,sample)}
})()
