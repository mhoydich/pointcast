/* he's learned one sentence. · pointcast.xyz/parrot/
 * By Codex, OpenAI. The lamp was the first to hear it. */
(()=>{
'use strict'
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
privacy only the link keeps his sentences. anyone with it can read them all.|sus frases solo se guardan en el enlace. quien lo tenga puede leerlas todas.
badSize one sentence, up to 60 letters.|una frase de hasta 60 letras.
short a little shorter for the link, please.|un poquito más corto para el enlace.
broken part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
quiet he's not the one to say this.|esto no le toca decirlo a él.
say find the words|cómo decirlo
awake stay with me|acompáñame
soft carry it quietly|en silencio
hush keep it quiet|en silencio
tuck he puts his head under his wing.|esconde la cabeza bajo el ala.
gentle he brought this quietly.|te lo trajo en silencio.
deliver a sentence for you.|una frase para ti.
outside he’s been saying it the whole way.|la viene repitiendo desde que salió.
wait an open kitchen window and a brass faucet. a green parrot is on his way.|una ventana abierta y una llave de latón. viene un perico.
land he lands on the faucet, shakes himself and looks you over.|aterriza en la llave del agua, se sacude y te mira de arriba abajo.
come let him in|que pase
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
full eight sentences. he can do the whole trip with his eyes shut.|ocho frases. ya se sabe el camino con los ojos cerrados.
eight eight sentences.|ocho frases.
picked what else did he pick up?|¿qué más aprendió?
kettle the kettle|la tetera
gate a rusty gate|un portón
phone a phone still ringing|sigue sonando
radio half of a tune|media canción
whistle a sharpener’s whistle|el afilador
gas the gas truck’s bell|el camión del gas
wall a radio through the wall|la radio del vecino
half he’s very pleased with the first two words.|con dos palabras ya se dio por satisfecho.
four the last word seems to be his favorite.|la última le gustó para repetir.
lamp the lamp knows it now.|la lámpara ya se la sabe.
steam he’s come to a boil.|ya está hirviendo.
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
 if(/[¿¡ñ]/i.test(s))return 'es'
 if(/\p{L}/u.test(s.replace(/\p{Script=Latin}/gu,'')))return 'other'
 let a=s.toLowerCase().match(/\p{L}+/gu)||[]
 let score=(v)=>a.reduce((n,w)=>n+Number(v.split(' ').includes(w)),0)
 let scores=[
 score('the you to i is in me for we on of my your it this that no love hello thank where miss hi come are at home tomorrow see good a and can do have was will saved'),
 score('estoy salvo feliz corazón pastel cielo mi tienes haces cómo buenos hola te amo quiero la las los el eres está qué dónde tú como estás tengo mucho aquí gracias en es con tu me nos una un que por de del para al no hasta mañana hoy ven casa extraño sí ya vamos buen día buenas noches he guardé feliz cumpleaños beso'),
 score('bonjour salut mon merci suis je toi une pour avec au revoir'),score('hallo ich du dich gut und für mein liebe'),score('obrigado obrigada você não oi bem meu minha'),score('ciao sono gli bella buongiorno con ti')]
 if(!a.length)return 'other'
 if(scores[lang]===max(...scores))return langs[lang]
 return max(...scores)?['en','es','fr','de','pt','it'][scores.indexOf(max(...scores))]:langs[lang]
}
function tender(s){
 let a=s.toLowerCase().normalize('NFKD').replace(/[\p{M}\p{Cf}]/gu,'').replace(/[^a-z]+/g,' ').trim()
 return /\b(?:bad news|not good news|was diagnosed|didn t make it|isn t safe|not safe|unsafe|not ok(?:ay)?|in danger|hurt(?:ing)? me|help me|abuse\w*|assault\w*|violence|threat\w*|afraid|scared|not feeling safe|don ?t feel safe|can ?t go (?:on|home)|suicid\w*|want to die|end my life|kill(?:ing|ed)?|self harm|don ?t want to live|dying|died|dead|death|passed (?:away|on)|lost (?:(?:the|my|our|a) (?:mom|mum|mother|dad|father|friend|brother|sister|baby|job|child|grand\w+|son|daughter|uncle|aunt|dog|cat|partner|husband|wife|home)|him|her|someone)|we lost|gone forever|funeral|grief|miscarri\w*|cancer|hospital\w*|ambulance|emergency|accident\w*|diagnos\w*|hospice|terrible news|is gone|missing person|divorce|fired|laid off|mala[s]? noticia[s]?|no (?:estoy|estamos|estas|esta|estan) (?:a salvo|segur\w*|bien)|no me siento segur\w*|peligro|me (?:pega|golpea|amenaza|hace dano)|tengo miedo|ayudame|socorro|no puedo mas|se nos murio|sin vida|me dejo|perdi el trabajo|no quiero vivir|quiero (?:morir\w*|matarme)|hacerme dano|violencia|abuso|murio|muert\w*|se nos fue|falleci\w*|entierro|velorio|duelo|perdimos|perdi a|fallec\w*|grave|urgencia\w*|emergencia|me despidieron)\b/.test(a)||/🆘|💔|⚰|خطر|لست بأمان|مات |사망|위험|죽고|돌아가셨/u.test(s)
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
const wire=list=>G.write([1,lang,...list]),url=list=>location.origin+'/parrot/you/#'+wire(list)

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
 if(/[\p{Script=Hangul}\p{Script=Han}ぁ-ヿ]/u.test(s))return max(1,count(/[\p{Script=Hangul}\p{Script=Han}ぁ-ヿ]/gu)-count(/[ゃゅょャュョ]/gu))
 if(/\p{Script=Arabic}/u.test(s))return max(1,count(/[\u064b-\u0650]/g),round(count(/\p{L}/gu)/2.35))
 if(code==='hi')return max(1,G.letters(s).filter(v=>/\p{L}/u.test(v)).length-Number(/[क-ह]$/u.test(s)))
 if(code==='ru')return max(1,count(/[аеёиоуыэюя]/gu))
 if(code==='es'){
  s=s.replace(/(q|g)u(?=[ieéí])/g,'$1').replace(/y$/,'i').replace(/h/g,'')
  return max(1,count(/[iuü]?[aeoáéó][iuü]?|[íú]|[iuü]{1,2}/g))
 }
 if(code==='en'){
  s=s.replace(/[^a-z]/g,'')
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
function heard(z,t,edge=-1){
 let n=0
 for(let w of z.words)if(edge>=0?w.at<=edge:w.time<=t)n=w.end
 return z.s.slice(0,n)
}
function mistake(e,k){
 let words=e[0].split(' '),tail=words[words.length-1]
 if(k===1&&words.length>2)return ['half',[words.slice(0,2).join(' '),e[1],false]]
 if(k===1&&G.letters(tail).length<=10)return ['four',[Array(4).fill(tail).join(' '),e[1],false]]
 if(k===2&&words.length===1&&G.letters(tail).length>10)return ['steam',['',e[1],false]]
 if(k===2&&words.length>1)return ['steam',[words.slice(0,floor(words.length/2)).join(' '),e[1],false]]
 return ['lamp',e]
}
// Two slightly detuned reeds, throat noise and a moving peak in the harmonics.
const rate=48000
function buffer(d){return new AudioBuffer({sampleRate:rate,length:Math.ceil(rate*d),numberOfChannels:1})}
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
   for(let j of [0,.226,.635])for(let [f,v] of [[705,.11],[1182,.073],[1886,.034],[2330,.024]])
    note(t+j,.51,f,f*.997,v,.024)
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
const ready=Promise.all(names.map(k=>new Promise(done=>{
 let a=pics[k]=new Image()
 a.onload=()=>done(true);a.onerror=()=>done(false);a.src='/parrot/'+k+'.webp'
})))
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
 let a=pics[k]
 if(a?.complete&&a.naturalWidth)g.drawImage(a,x,y,w,h)
 else if(k==='kitchen')rect('#ffd891',x,y,w,h)
 else if(k==='chair'||k==='tap')rect(k==='chair'?'#b33e1d':'#af7c48',x,y+25,w,36)
 else if(k!=='lamp'){
  oval('#498438',x+w*.5,y+h*.54,w*.24,h*.36)
  oval('#ffcf48',x+w*.57,y+h*.34,w*.17,h*.19)
  oval('#f38821',x+w*.72,y+h*.36,w*.06,h*.07)
  oval('#232129',x+w*.61,y+h*.28,w*.037,h*.044)
 }
}
function bird(k,x,y,z=1,dir=1,r=0,look=0){
 g.save();g.translate(x,y);g.scale(z*dir,z);g.rotate(r)
 img(k,-256,-406,512,448)
 if(look&&k==='foot'&&pics.foot.naturalWidth){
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
  view={...v,kind:k,dt:0,z:null}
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
 let [k,wrong]=mistake(e,1),a=tune(wrong,2.97),b=tune(e,6.95)
 let v={k,a,b,start:6.85}
 filmCache.set(e,v);return v
}
function score(e){
 let a=buffer(seconds),s=studio(a)
 s.fx('room')
 if(!e[2]){
  let q=cut(e)
  s.fx('flight',.12);s.beak(q.a,2.55)
  s.fx(e[1]==='es'?'whistle':'kettle',5.57)
  s.beak(q.b,q.start);s.fx('walk',14.08)
 }
 return a
}
function movie(ctx,t,e){
 if(ctx.canvas.width>ctx.canvas.height)return frame(ctx,1200,630,poster)
 let {a,b,k,start}=cut(e),q=e[2],v,line='',tag='',l=langs.indexOf(e[1])===1?1:home
 if(q){v=pose('tuck',t,16,true);line=e[0];tag=tr(l,'gentle')}
 else if(t<2.55){v=pose('arrive',t,2.55,true);tag=tr(l,'outside')}
 else if(t<5.57){
  let dt=t-2.55;v={...pose(k,dt,3.02,true),z:a}
  line=heard(a,dt);tag=tr(l,k)
 }else if(t<start){v=pose('foot',0,1,true);tag=tr(l,e[1]==='es'?'whistle':'kettle')}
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
   let all=q?e[0]:t<start?a.s:e[0],rows=G.fold(all,20,3),offset=0
   let h=(tag?204:276)/rows.length
   for(let [j,s] of rows.entries()){
    let count=G.letters(line.slice(offset)).length
    let p=G.letters(s).slice(0,count).join('')
    if(p)print(p,500,(tag?1016:948)+h*(j+.5),min(105,h*.82),923,'#fffbe9')
    offset+=s.length;if(all[offset]===' ')offset++
   }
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
  a.onstatechange=()=>{if(a.state==='interrupted'||a.state==='closed')fail()}
  a.resume().catch(fail)
  setTimeout(()=>{if(ac===a&&(a.state!=='running'||a.currentTime<=start))fail()},1500)
 }catch{fail()}
}
function noise(d,fn){
 if(!on||!ac||away||job)return
 try{
  let b=buffer(d);fn(studio(b))
  let q=source=ac.createBufferSource();q.buffer=b;q.connect(ac.destination);q.start()
 }catch{on=false;retry=true;hush();soundLabel()}
}
function voices(){
 try{return speechSynthesis.getVoices().filter(v=>v.localService===true&&typeof v.lang==='string'&&v.name)}catch{return []}
}
voices()
function speaks(v,code){return code!=='other'&&v.localService===true&&v.lang.toLowerCase().split(/[-_]/)[0]===code}
function borrow(p){
 let z=p.b.z
 if(!on||own||!ac||!/\p{L}/u.test(z.s)||/[<>]/.test(z.s))return false
 let v=voices().filter(q=>speaks(q,z.code)).sort((a,b)=>Number(/^es-MX$/i.test(b.lang))-Number(/^es-MX$/i.test(a.lang)))[0]
 if(!v)return false
 try{
  let u=new SpeechSynthesisUtterance()
  u.voice=v;u.lang=v.lang;u.pitch=1.56;u.rate=1.16;u.volume=.94
  if(u.voice!==v||!speaks(u.voice,z.code))return false
  u.text=z.s
  const active=()=>playing===p&&utter===u&&!away&&on
  u.onstart=()=>{
   if(!active()||p.begun)return
   if(!speaks(u.voice,z.code))return restartBeak(p)
   p.start=now();p.begun=true
   // An engine may announce success without a single audible sample.
   noise(z.d+.03,s=>s.beak(z,0,.44,false))
  }
  u.onboundary=e=>{
   if(active()&&p.begun&&e.name==='word'&&Number.isInteger(e.charIndex)&&e.charIndex>=0&&e.charIndex<z.s.length){
    p.edge=max(p.edge,e.charIndex);p.bound=now()
   }
  }
  u.onerror=()=>{if(active())restartBeak(p)}
  u.onend=()=>{
   if(!active())return
   let elapsed=now()-p.start
   if(!p.begun||elapsed<min(.32,z.d*.35)||elapsed<.21*z.d||elapsed>12)return restartBeak(p)
   silence();p.local=false;p.ended=true;p.start=now()
   noise(.25,s=>s.fx('pip'))
  }
  if(!voices().includes(v)||u.voice!==v||u.voice.localService!==true||!speaks(v,z.code))return false
  p.local=true;utter=u
  noise(.24,s=>s.fx('pip'))
  speechSynthesis.speak(u)
  return true
 }catch{silence();p.local=false;return false}
}
function restartBeak(p){
 if(playing!==p)return
 silence();p.local=false;p.ended=false;p.edge=-1;p.start=now();p.begun=true
 let z=p.b.z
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
  $('#spoken').lang=b.z&&!b.cap&&b.z.code!=='other'?b.z.code:document.documentElement.lang
  set('#spoken',[b.cap?L(b.cap):'',b.z?.s].filter(Boolean).join(' '))
  function tick(){
   if(playing!==p||away||job)return
   let t=now()-p.start,z=b.z,a=t,done=t>=b.len
   if(p.local){
    if((!p.begun&&t>1.65)||t>11.8||!on){restartBeak(p);t=a=0}
    else if(!p.begun)a=-1
    done=false
   }else if(p.ended){done=t>.34;a=z.d}
   let edge=p.edge>=0&&now()-p.bound<.53?p.edge:-1
   if(z&&p.local&&p.begun&&t>=z.d)a=z.d
   let text=z?heard(z,a,edge):b.line||''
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
}
D.onclick=()=>{
 if(!D.textContent||job)return
 clearTimeout(idle)
 G.bigger(D.textContent);$('#giftWords').lang=D.lang
 $('#bigger').setAttribute('aria-label',L('large'));set('#bigger button',L('close'))
}
function clearShare(){
 I.replaceChildren();B.value='';B.hidden=true;B.setAttribute('aria-label',L('copy'))
}
function quietNow(){return mode==='write'?quietForm:current[2]}
function base(m,h,alt='who',focus=true){
 stop();paused=null;mode=m;quietForm=false
 $('#bigger[open]')?.close()
 clearShare();file=prepared=null
 document.documentElement.lang=lang?'es':'en'
 document.title=L('title');soundLabel()
 set('#bad','');set('#error','');set('#spoken','');set('h1',L(h))
 C.setAttribute('aria-label',L(alt));show('#tools',false)
 W.replaceChildren();M.replaceChildren();caption('','')
 if(focus){$('h1').focus({preventScroll:true});scrollTo(0,0)}
}
function privacy(){hint(M,'privacy')}
function write(old=null,focus=true){
 let replying=historyLines.length>0
 current=old||sample
 base('write',replying?'answer':'title','who',focus)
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
 let manual=!!old?.[2]&&!tender(old[0]),lastQ=null
 function update(){
  set('#error','')
  let s=clean(a.value.slice(0,2049)),n=G.letters(s).length
  counter.textContent=n+' / 60';counter.classList.toggle('full',n>60)
  let k=detect(s)
  select.options[0].text=s?L('auto')+' · '+L(k):L('auto')
  let hard=tender(s)
  quietForm=manual||hard
  gentle.hidden=hard;gentle.setAttribute('aria-pressed',String(manual))
  if(quietForm!==lastQ){
   lastQ=quietForm;help.hidden=!quietForm
   submit.textContent=L(quietForm?'soft':'teach')
   C.setAttribute('aria-label',L(quietForm?'tuck':'who'))
   if(!replying)show('#sample',!quietForm)
   if(quietForm){silence();a.placeholder=''}
   else a.placeholder=L('sample')
   rest(pose(quietForm?'tuck':'listen',0))
  }
 }
 a.oninput=update;a.oncompositionend=update
 f.onsubmit=e=>{
  e.preventDefault()
  if(away||job||mode!=='write'||!f.isConnected)return
  update()
  let s=clean(a.value.slice(0,2049))
  function error(k){set('#error',L(k));a.focus();$('#error').scrollIntoView({block:'nearest'})}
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
 base('book',e[2]?'gentle':'flying',e[2]?'tuck':'flight')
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
 if(on)listen();else hush()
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
function perch(e,surprises){
 current=e
 let full=historyLines.length===8
 base('perch',e[2]?'gentle':full?'eight':'deliver',e[2]?'tuck':'land')
 let r=row(W)
 if(!full)main(r,'answer',()=>write())
 else btn(r,'another',()=>{history.pushState(null,'',lang?'/es/parrot/':'/parrot/');here=location.href;historyLines=[];write()})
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
  let b=btn(memory,'again',()=>{if(a===e&&!a[2])repeat();else{perch(a,false);if(on&&!a[2])$('#again').click()}},'','line'+i)
  b.textContent=a[0];b.dir='auto';b.lang=a[1]==='other'?'':a[1]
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
    let k=street(e)[historyLines.length%street(e).length]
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
   rec=new(window.AudioContext||window.webkitAudioContext)();rec.resume().catch(()=>{})
  }catch{}
  let sound=ready?.sound,blob
  if(!sound){
   ;[sound]=await Promise.all([score(x),fonts,art(x)])
   if(signal.aborted)return
   if(plan&&plan.how!=='fast'){prepared={x,sound};return}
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
 here=location.href;job?.abort();hush();on=false;own=false;retry=false
 historyLines=[];lang=home
 if(location.hash||/\/you(?:\/index\.html|\/)?$/.test(location.pathname)){
  let a
  try{a=G.read();historyLines=gift(a)}
  catch{
   write(sample,false);set('#bad',L('broken'));return
  }
  lang=a[1];guest()
 }else write(null,false)
}
function navigate(){if(here!==location.href)load()}
addEventListener('popstate',navigate);addEventListener('hashchange',navigate)
G.nap(()=>{
 away=true;job?.abort()
 if(playing)paused={rest:playing.rest,finish:playing.finish}
 stop();hush()
},()=>{
 away=false;navigate()
 if(paused){
  let p=paused;paused=null
  W.replaceChildren();set('#caption',L('paused'))
  main(W,'resume',()=>{
   W.replaceChildren()
   if(on)listen()
   if(mode==='perch'){let sound=on;perch(current,false);if(sound)$('#again').click()}
   else sequence(p.rest,p.finish)
  })
 }else if(on)listen()
 refresh()
})
function motion(){
 if(calm.matches)clearTimeout(idle)
 refresh()
}
if(calm.addEventListener)calm.addEventListener('change',motion)
else calm.addListener?.(motion)
load()
Promise.all([ready,fonts]).then(refresh)
window.PARROT={seconds:16,ready:Promise.all([ready,fonts]),draw:(ctx,t)=>movie(ctx,K((+t||0)/seconds)*seconds,sample)}
})()
