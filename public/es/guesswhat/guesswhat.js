/* For good news that’s too good to type straight out. A shrew who can’t keep a secret has it behind a curtain. They guess, and he does his best. The matching is done on the phone and is generous, but it never says somebody is right when they aren’t, and anybody who would rather not guess can just be told. If the news is sad or frightening he stops being funny and points to /say/. He never says who’s next. The news is in the link and nowhere else: pointcast.xyz/guesswhat/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),set=(s,x)=>$(s).textContent=x,
 C=$('#stage'),N=$('#news'),Q=$('#guess'),R=$('#reply'),S=$('#sound'),H=$('#hold'),F=$('#film'),
 info=$('#status'),link=$('#link'),es=/^es\b/i.test(document.documentElement.lang),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),now=()=>performance.now()/1000,
 {PI,min,max,cos,sin,abs,round,floor}=Math,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x))
const copy=`
pointcast|pointcast
guess what.|adivina qué.
sound off|sin audio
sound on|con audio
retry sound|reintentar audio
my news|mi noticia
edit news|editar noticia
your news|tu noticia
the shrew swore he wouldn’t tell. he wants to know if spelling counts.|la musaraña juró no decirlo. pregunta si deletrearlo cuenta.
write a plain message|escribir un mensaje sin juegos
a message|un mensaje
the reply|la respuesta
just tell me|dímelo ya
include my guesses in my reply|incluir mis intentos en la respuesta
right! both paws on the rope.|¡acertaste! las dos patas en la cuerda.
tell me everything|cuéntamelo todo
guess saved.|intento anotado.
copy your message first. you can paste it on the next page.|copia tu mensaje antes de seguir. puedes pegarlo en la siguiente página.
can’t save it here? open this page in your browser.|si no puedes guardarlo aquí, abre esta página en tu navegador.
ask for the link again.|pide que te manden el enlace de nuevo.
a shrew, a rope, a drum and a closed red curtain|una musaraña, una cuerda, un tambor y un telón rojo cerrado
the shrew knows. he’s had to sit on his tail.|la musaraña ya lo sabe. tuvo que sentarse en la cola.
your news · up to 60 letters|tu noticia · hasta 60 letras
this one might be better said plainly.|tal vez sea mejor decirlo sin rodeos.
say it plainly|sin rodeos
keep the curtain|seguir con telón
try it|probar
guess his secret|adivina el suyo
send it|enviar
as a video|en video
the link lets them guess. the video gives it away.|con el enlace pueden adivinar. el video lo cuenta todo.
your guess · up to 60 letters|¿qué crees que es? · hasta 60 letras
guess|decir
hold it down|sujétalo
let go|soltar
curtain up|abrir
in large letters|en letra grande
he’s all right. it’s the relief.|está bien. fue del alivio.
your reply goes back with your guesses, in order.|con tu respuesta van tus intentos, en orden.
your own words · 40 letters|tus palabras · 40 letras
send back|responder
copy link|copiar
the guesses|los intentos
and then|y luego
the shrew isn’t the only one who can’t keep a secret. anyone with the link can read it.|la musaraña no es la única que no sabe guardar secretos. cualquiera que tenga el enlace puede leerlo.
anyone with the link can read it.|cualquiera que tenga el enlace puede leerlo.
we’re coming home this weekend!|¡este fin de semana volvemos a casa!
WHAT|QUÉ
finally|por fin
i knew it|lo sabía
i’m calling you right now|te llamo ya
i’m crying at work|lloro en la ofi
he studies the ceiling.|estudia el techo.
he rocks on his heels.|se balancea sobre los talones.
his whiskers twitch.|le tiemblan los bigotes.
one paw on the rope.|una pata en la cuerda.
both paws on the rope.|las dos patas en la cuerda.
i know the last bit. it comes after the first bit.|sé cómo termina. termina después del principio.
it’s round. that rules out a lot of things. not wheels.|es redondo. eso descarta muchas cosas. las ruedas no.
the smallest pair of socks i’ve ever seen.|los calcetines más chiquitos que he visto.
i can hear something jingling in a pocket.|oigo algo que tintinea en un bolsillo.
i’ve been asked to sit on a suitcase.|me pidieron que me sentara en una maleta.
somebody backstage is wagging the curtain.|alguien detrás del telón lo mueve con la cola.
there’s a hat involved. i’ve said too much.|hay un sombrero de por medio. ya dije de más.
the window seats went first.|ya no quedan asientos junto a la ventana.
they asked where i see myself in five years. here.|me preguntaron dónde me veo en cinco años. aquí.
there are crumbs on the script.|hay migas en el guion.
i’ve polished the little handles.|ya les saqué brillo a las dos asitas.
it’s on a piece of paper. i’ve put it face down.|está en un papel. lo puse boca abajo.
i was told there’d be no more whiskers.|me dijeron que los únicos bigotes serían los míos.
a little paper moon|una lunita de papel
a ring|un anillo
a baby carriage|un cochecito de bebé
a set of keys|unas llaves
a suitcase|una maleta
a dog who wasn’t in the play|un perro que no salía en la obra
a cap and gown|un birrete y una toga
a plane|un avión
a certificate|un certificado
a cake|un pastel
a very small trophy|un trofeo diminuto
a clipboard|una tabla con una hoja
a cat|un gato
one word. there goes my hat.|una palabra. se me cayó el sombrero.
{n} words. there goes my hat.|{n} palabras. se me cayó el sombrero.
one letter is {letter}. there goes my tie.|una de las letras es {letter}. se me cayó el moño.
no letters. there goes my tie.|ni una letra. se me cayó el moño.
write your news in up to 60 letters.|escribe tu noticia en un máximo de 60 letras.
the curtain is inching up.|el telón sube poquito a poco.
there goes a drumstick.|se me cayó una baqueta.
the curtain will wait.|el telón te espera.
open it when you like.|abre el telón cuando quieras.
he waits while you type.|te espera mientras escribes.
it’ll rise on its own. hold the curtain or tap “hold it down”.|subirá solo. mantén el dedo en el telón o toca «sujétalo».
in the lights, {prop}. the shrew faints with relief.|bajo los focos, {prop}. la musaraña se desmaya del alivio.
make a guess in up to 60 letters.|escribe lo que crees en 60 letras o menos.
guess {n} · {move}|intento {n} · {move}
write up to 40 letters.|escribe hasta 40 letras.
a little shorter for the link, please.|un poco más corto para que quepa en el enlace.
all the guesses take {n} links. send each in order. this is {i}.|tus intentos ocupan {n} enlaces. envíalos en orden. este es el {i}.
part {i}|n.º {i}
the guesses · part {i} of {n}|los intentos · parte {i} de {n}
he knows.|ya lo sabe.
he hasn’t said a word.|no ha dicho ni una palabra.
that was his tie.|eso fue el moño.
part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
cancel · {n}%|parar · {n}%
silent video|video sin sonido
no video this time. try the link.|esta vez no salió el video. prueba con el enlace.
send or save|compartir
tap to record|toca y graba
close|salir
the link. use copy, or press and hold|el enlace. toca «copiar» o mantén presionado
use copy or press and hold|toca «copiar» o mantén presionado
show the link|ver enlace
copy the link|copiar enlace
link copied |enlace copiado 
guesswhat.mp4|guesswhat.mp4
`
const rows=copy.trimStart().split('\n').filter(Boolean).map(s=>s.split('|')),dict=new Map(rows),
 L=(key,args={})=>(es&&dict.get(key)||key).replace(/\{(\w+)\}/g,(_,k)=>args[k]),
 series=(first,n)=>rows.slice(rows.findIndex(x=>x[0]===first)).slice(0,n).map(x=>x[+es]),
 responses=[L('WHAT'),L('tell me everything'),...series('i knew it',3)],moves=series('he studies the ceiling.',5),
 hints=series('i know the last bit. it comes after the first bit.',13),
 props=series('a little paper moon',13),
 bytes=s=>new TextEncoder().encode(JSON.stringify(s)).length,
 iso=s=>'\u2068'+s+'\u2069',
 good=(s,n)=>typeof s==='string'&&s.length<=985&&bytes(s)<=985&&G.letters(s).length<=n&&
 /[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&
 !/[\x00-\x1f\x7f-\x9f\u061c\u200e\u200f\u2028-\u202e\u2066-\u206f\ud800-\udfff]/u.test(s)
// Normalization is for comparison only. Keep every original letter in the link.
function plain(s){
 return s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/['’]/g,'')
  .replace(/[^\p{L}\p{N}]+/gu,' ').trim()
}
function quiet(s){
 let x=plain(s.replace(/\bi['’]ll\b/gi,'i will'))
 if(/\b(no heartbeat|no pulse|not breathing|cant breathe|scared|terrified|in danger|unsafe|emergency|ambulance|to the er|in the er|bad results|attacked|assaulted|abuse|suicid\w*|killed|(?:is|went|gone|are) missing|burned down|burnt down|evicted|still birth|crash|overdose|not safe|didnt survive|no longer pregnant|we lost|lost (a|another) baby|ectopic|passed (last night|this morning|today|yesterday))\b/.test(x))return true
 if(/\b(mom|mum|dad|grandma|grandpa|he|she|father|mother|brother|sister|son|daughter|cat|dog|aunt|uncle|friend) (just )?passed$/.test(x))return true
 if(/\b(no (hay|tiene) (latidos?|pulso)|no respira|no puedo respirar|miedo|asustad[oa]|peligro|urgencias|emergencia|ambulancia|malos resultados|atacaron|asaltaron|suicid\w*|mataron|desapareci\w*|se incendio|nos echaron de casa|desalojo|perdi (un|otro) bebe|perdida del embarazo|embarazo ectopico|choque|sobredosis|no sobrevivio|no se salvo|ya no estoy embarazada|no estoy a salvo|se perdio mi)\b/.test(x))return true
 if(/توفي|(?:^| )مات(?:ت|وا)?(?: |$)|وفاة|خائف|الطوارئ/.test(x)||/돌아가셨|세상을 떠|사망|응급실|무서워/.test(s.normalize()))return true
 x=x.replace(/\b(cortamos el (pastel|liston)|rompimos el record|terminamos (la casa|la carrera|el proyecto)|passed on (the|my|our) first try)\b/g,' ')
 return /\b(died|dying|dies|death|dead|has passed(?! (the|my|a|her|his|their|our|its) )|passed away|passed on|lost (my|our|the|him|her|mom|dad)|we lost|no longer with us|lost someone|didnt make it|lost his battle|lost her battle|buried|mourning|stillbirth|loss of|passed in (his|her|their) sleep|funeral|miscarri\w*|stillborn|grief|bereav\w*|cancer|leukemia|leukaemia|lymphoma|pneumonia|alzheimer\w*|heart failure|not well|not doing well|has (the )?flu|got (the )?flu|is poorly|is in pain|critical condition|in intensive care|broke (his|her|my) (leg|arm|hip)|cancerous|tumou?r|sick|ill|illnesses|illness|unwell|disease|hospital\w*|icu|surgery|stroke|heart attack|diagnos\w*|chemo\w*|hospice|injured|accident|covid|dementia|terminal|bad news|fired|let go|laid (me |us |them |him |her )?off|laying (me|us|them|him|her) off|downsized|lost (a |my |his |her |their )?(job|position)|no longer employed|job (is gone|ended)|layoffs?|redundan\w*|sacked|unemployed|out of work|jobless|lost (his|her|their) job|didnt get (the |a )?job|broke up|broke it off|broken up|breaking it off|breakup|split with|not together|no longer together|leaving me|leaving (him|her)|breaking up|split up|separat\w*|divorc\w*|dumped|left me|left him|left her|were done|relationship is over|wedding is off|marriage is over|ended our marriage|lost the baby|lost my baby|its over|ended (it|things|our relationship)|called off|put down|put to sleep)\b/.test(x)||
 /\b(murio|murieron|morir|muriendo|muerte|muert[oa]s?|se nos fue|nos dejo|nos ha dejado|ya no esta con nosotros|ha perdido (su|el) (trabajo|empleo)|leucemia|neumonia|demencia|quimioterapia|esta mal de salud|paro cardiaco|no esta bien|tiene gripe|esta en cuidados intensivos|esta en terapia intensiva|esta delicad[oa]|se nos murio|ya no esta con (nosotros|nosotras)|perdi (el |mi )?embarazo|nos dejaron|me quede sin|ya no estamos juntos|ya no somos pareja|se termino|me separo|nos vamos a separar|separarnos|nos hemos separado|hemos terminado|he cortado con|ya no andamos|me deja|ya no tengo trabajo|no me contrataron|fallec\w*|velorio|duelo|perdimos|perdi (a|al|el|mi|la)|aborto|enferm\w*|esta (muy )?mal|grave|internad[oa]|cirugia|operacion|derrame|infarto|uci|tumor|quimio\w*|accidente|malas noticias|despid\w*|despedid[oa]s?|despido|sin (trabajo|empleo|chamba)|me (despiden|han echado|han despedido|echaron|corrieron|cesaron)|perdio (el |su )?(trabajo|empleo)|terminamos|cortamos|rompimos|se acabo|me (dejo|corto)|lo dejamos|nos separamos|ruptura|separad[oa]s?|termino (conmigo|la relacion))\b/.test(x)
}
const topics=[
 /engaged|engagement|marry|married|marriage|matrimonio|nos casaremos|me casare|nos vamos a casar|casamos|me voy a casar|te casas|pedida de mano|pidieron matrimonio|wedding|propos(ed|al)|said yes|ring|nos casamos|me caso|casar(me|nos|se)?|boda|compromet\w*|compromiso|anillo|pidio matrimonio|dije que si/,
 /pregnan\w*|expecting (a baby|twins)|bun in the oven|going to be (a |an )?(mom|mum|dad|parent|parents)|having (a |another )?baby|newborn|gave birth|twins|embaraz\w*|gemel\w*|voy a ser (mama|papa)|dio a luz|nacio|estoy en cinta|vamos a ser (papas|mamas|padres)|seremos (papas|padres)|viene en camino|tener (un bebe|una beba|un hijo|una hija)|encinta|^(a baby|baby|un bebe|bebe)$/,
 /moving|moved|new (flat|place|home|house|apartment)|bought (a|the) house|keys|me mudo|te mudas|mudamos|mudanza|mud[ea]|mudar\w*|casa nueva|nueva casa|nuevo (piso|departamento)|llaves/,
 /(coming|going|back|come|get|visiting) (back )?home|home (this|for)|visit(ing)? you|vuelvo|regreso|volvemos a casa|regresamos a casa|voy a casa|a verte|a verlos|vuelvo a casa|de vuelta|maleta|suitcase/,
 /dog|dogs|puppy|pup|puppies|doggie|doggy|doggo|perr(it)?[oa]s?|cachorr[oa]s?|lomito/,
 /graduat\w*|diploma|degree|cap and gown|gradu\w*|titulo|titule|birrete/,
 /flight|flying|plane|trip|tickets?|travel|travell?ing|abroad|holiday|vacation|fly|avion|vuelo|viaj\w*|boletos?|vacaciones|pasajes?/,
 /hired|job|they picked me|got the position|offered me the role|job offer|emplearon|new position|got the role|new job|started work|promotion|promoted|contract|trabajo|chamba|empleo|contrat\w*|puesto|ascenso|ascendieron|me dieron el si|nuevo trabajo|me ficharon/,
 /birthday|cake|anniversary|cumple(anos)?|pastel|torta|tarta|aniversario/,
 /won|win|champion\w*|trophy|prize|award|gane|ganaste|ganamos|campeon\w*|premio|trofeo/,
 /test|results?|good news from the doctor|todo salio bien|salio bien|all clear|negative|passed|exam|examen\w*|prueba|resultados?|todo (salio )?bien|negativ[oa]|aprobe|analisis/,
 /cat|kitten|kitty|kittens|gat(it)?[oa]s?|michi/
].map(r=>new RegExp('(?:^| )(?:'+r.source+')(?: |$)'))
const symbols=['','💍','👶🤰','🏠🔑','🧳','🐶🐕','🎓','✈🛫','💼','🎂','🏆','🧪','🐱🐈']
const negative=x=>/\b(no|not|never|nunca|didnt|isnt|arent|wont|wasnt|dont|sin|cannot|cant|havent|hasnt|hadnt|couldnt|wouldnt|doesnt|werent|neither|ni|jamas|tampoco)\b/.test(x)
function kind(s){
 let x=plain(s)
 if(negative(x)||quiet(s)||/\b(quit|renuncie|resigned)\b/.test(x))return 0
 let i=topics.findIndex(r=>r.test(x))
 return i<0?max(0,symbols.findIndex(group=>[...group].some(a=>s.includes(a)))):i+1
}
const skip=new Set(('a an and are at be been de del el en es esta estoy estas got going have i im it its la las le lo los me mi my of on our que se te the to tu un una we were with you your youre y ya voy nos').split(' '))
function tokens(x){return [...new Set(x.split(' ').filter(w=>w&&!skip.has(w)))]}
function almost(x,y){
 if(min(x.length,y.length)<5||abs(x.length-y.length)>1)return false
 if(x.length<y.length)return almost(y,x)
 let i=0
 while(i<y.length&&x[i]===y[i])i++
 return x.slice(i+1)===y.slice(i+(x.length===y.length?1:0))
}
const answers=[
 [/^(?:(?:i'm|i am|we're|we are) (?:having|expecting) a baby|(?:i'm|we're|we are) expecting|(?:voy|vamos) a tener un beb[eé]|(?:esperamos|estamos esperando) un beb[eé])$/,
  /^(?:(?:you're|youre|your|you are|are you) (?:having|expecting) a baby|(?:vas|van) a tener un beb[eé]|espera[sn] un beb[eé])$/],
 [/^(?:(?:i'm|i am) pregnant|estoy embarazada)$/,
  /^(?:(?:you're|youre|your|you are|are you) pregnant|est[aá]s embarazada)$/],
 [/^(?:we're getting married|we are getting married|nos vamos a casar)$/,
  /^(?:(?:you're|youre|you are|are you) getting married|se van a casar)$/],
 [/^(?:we're engaged|we are engaged|nos comprometimos)$/,
  /^(?:(?:you're|youre|you are|are you) engaged|se comprometieron)$/],
 [/^(?:we bought a house|compramos una casa)$/,
  /^(?:you bought a house|did you buy a house|compraron una casa)$/],
 [/^(?:i got the job|consegu[ií] el trabajo)$/,
  /^(?:you got the job|did you get the job|conseguiste el trabajo)$/],
 [/^(?:(?:we're|we are) coming home this weekend|este fin de semana volvemos a casa)$/,
  /^(?:(?:you're|youre|you are|are you) coming home this weekend|(?:este fin de semana vuelven a casa|vuelven a casa este fin de semana))$/]
]
function solved(news,guess){
 const tidy=s=>s.normalize().trim().replace(/\s+/gu,' ').replace(/’/g,"'")
 let a=tidy(news),b=tidy(guess)
 if(a===b)return true
 if(/[?¿？]/u.test(a))return false
 a=a.replace(/^¡+|[!.！。]+$/gu,'').trim()
 b=b.replace(/^[¿¡]+|[!?.！？。]+$/gu,'').trim()
 if(a&&a===b&&/[\p{L}\p{N}]/u.test(a))return true
 a=a.toLowerCase();b=b.toLowerCase()
 return answers.some(([from,to])=>from.test(a)&&to.test(b))||
  answers[1][0].test(a)&&answers[0][1].test(b)
}
function warm(news,guess){
 let x=plain(news),y=plain(guess)
 if(solved(news,guess))return 4
 if(x===y)return x?2:0
 if(negative(x)!==negative(y))return 0
 let k=kind(news),l=kind(guess),u=tokens(x),v=tokens(y)
 if(quiet(news)!==quiet(guess))return 0
 if(/\b(quit|renuncie|resigned|left|deje)\b/.test(x)!==/\b(quit|renuncie|resigned|left|deje)\b/.test(y)&&(k===8||l===8))return 1
 let shared=u.filter(w=>v.includes(w)).length
 if(k&&k===l){
  for(let r of [/\b(twins|gemelos|gemelas)\b/,/\b(boy|nino|hijo)\b/,/\b(girl|nina|hija)\b/,/\b(positive|positiv[oa])\b/,/\b(negative|negativ[oa])\b/,/\b(engaged|engagement|compromet\w*)\b/]){
   if(r.test(x)!==r.test(y))return 1
  }
 }
 let score=shared*2/(u.length+v.length||1)
 if(k&&k===l)return score>=.78?3:2
 if(shared)return score>=.78?3:score>=.38?2:1
 if(u.some(w=>v.some(t=>almost(w,t))))return 2
 if((k===4&&l===7)||(l===4&&k===7)||(k===5&&l===12)||(k===12&&l===5))return 1
 let a=G.letters(x),b=G.letters(y)
 if(a.length>=2&&b.length>=2&&(x.includes(y)||y.includes(x))&&!/[a-z]/.test(x+y))return 2
 return 0
}
function clues(s){
 let words=s.match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’][\p{L}\p{M}\p{N}]+)*/gu)||[]
 let first=G.letters(s).find(ch=>/\p{L}/u.test(ch))
 return [L(words.length===1?'one word. there goes my hat.':'{n} palabras. se me cayó el sombrero.',{n:words.length}),
 first?L('una de las letras es {letter}. se me cayó el moño.',{letter:iso(first)}):L('no letters. there goes my tie.'),
 hints[kind(s)]]
}
// An invitation, or a numbered part of a reply. No cookies or browser storage.
const url=v=>location.origin+'/es/guesswhat/you/#'+G.write(v),
 uint=n=>Number.isSafeInteger(n)&&n>=0,
 fits=v=>G.write(v).length<=4096
function valid(v){
 if(!Array.isArray(v)||v[0]!==1||!good(v[1],60)||![0,1].includes(v[2]))return false
 if(v.length===3)return fits(v)
 if(v.length!==8||!good(v[3],40))return false
 let [,,,,index,total,start,list]=v
 return uint(index)&&uint(total)&&total>=1&&index<total&&uint(start)&&start<=4294967294&&start>=index&&total<=4294967295&&
 (index!==0||start===0)&&(index===0||start<=index*1000)&&Array.isArray(list)&&list.length<=1000&&start+list.length<=4294967295&&
 (total===1||list.length>0)&&list.every(s=>good(s,60))&&fits(v)
}
function parts(v,reply,guesses){
 let out=[],start=0,chunk=[]
 function add(){out.push([...v,reply,out.length,0,start,chunk]);start+=chunk.length;chunk=[]}
 for(let g of guesses){
  let next=[...chunk,g]
  if(!fits([...v,reply,out.length,guesses.length,start,next])){
   if(!chunk.length)return []
   add()
   if(!fits([...v,reply,out.length,guesses.length,start,[g]]))return []
  }
  chunk.push(g)
 }
 add()
 for(let p of out)p[5]=out.length
 return out.every(valid)?out:[]
}

let c
const ink='#211530',deep='#140e24',red='#f44335',rust='#8e1730',gold='#ffbf47',cream='#fff1c7',
 white='#fffdf2',pink='#ff9888',teal='#26a39c',jade='#12526b',brass='#b65328',blue='#6772ae'
function at(x=0,y=0,z=1,r=0,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function pop(){c.restore()}
function box(f,x,y,w,h,r=0){
 c.fillStyle=f;if(!r){c.fillRect(x,y,w,h);return}
 r=min(w/2,h/2,r);c.beginPath();c.moveTo(x+r,y)
 for(let p of [[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y],[x,y,x+w,y]])c.arcTo(...p,r)
 c.fill()
}
function o(f,x,y,w,h=w,r=0){c.beginPath();c.ellipse(x,y,w,h,r,0,2*PI);c.fillStyle=f;c.fill()}
function path(f,s,w){
 let p=new Path2D('M'+s)
 if(w){c.lineWidth=w;c.strokeStyle=f;c.stroke(p)}else{c.fillStyle=f;c.fill(p)}
}
function line(f,x,y,u,v,w=2){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=f;c.stroke()}
function grad(h,...colors){
 let g=c.createLinearGradient(0,0,0,h)
 colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g
}
function text(s,x,y,n,w,f=cream,serif=false){
 c.font=serif?'italic '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif'
 c.direction=G.way(s);c.textAlign='center';c.textBaseline='middle';c.fillStyle=f;c.fillText(s,x,y,w)
}
function paint(ctx,w,h,fn){
 c=ctx;let W=c.canvas.width,H=c.canvas.height,k=min(W/w,H/h)
 at();c.lineCap=c.lineJoin='round';box(ink,0,0,W,H)
 at((W-w*k)/2,(H-h*k)/2,k);c.beginPath();c.rect(0,0,w,h);c.clip()
 fn();pop();pop()
}
function star(x,y,z){at(x,y,z);path(cream,'0 -1Q0 0 .78 0Q0 0 0 1Q0 0 -.78 0Q0 0 0 -1');pop()}
function glow(x,y,r,f){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');o(g,x,y,r)
}
function hoop(x,y,r,f,w){
 c.beginPath();c.arc(x,y,r,0,PI*2);c.strokeStyle=f;c.lineWidth=w;c.stroke()
}
function medal(x,y){
 at(x,y)
 path(red,'-9 6L-14 34L-2 26L7 32L11 3Z')
 for(let j=0;j<12;j++){c.rotate(PI/6);o(gold,0,-12,5,6)}
 o(brass,0,0,12);star(0,0,9);pop()
}
function bow(x,y,z,r=0){
 at(x,y,z,r)
 for(let j of [-1,1]){
  at(0,0,j,0,1)
  path(rust,'0 0Q26 -27 33 -15L30 20Q26 24 0 0')
  path(red,'0 -2Q29 -25 31 -14L28 15Q26 19 0 -2')
  path('#fe8260','4 -1L20 -8L13 2Z');pop()
 }
 box(rust,-7,-9,15,21,5);box('#ff6751',-6,-8,12,15,4);pop()
}
function prop(k,t){
 at(0,0)
 o('#1f0e3070',0,64,73,10)
 switch(k){
 case 1:
  hoop(0,14,42,brass,16);hoop(0,12,42,gold,12);hoop(0,9,42,cream,3)
  path(ink,'-38 -47L-20 -67H19L38 -47L0 -10Z',6)
  path('#6ed3dc','-38 -47L-20 -67H19L38 -47L0 -10Z')
  path(white,'-38 -47L-20 -67L-10 -47L0 -11Z');path(jade,'13 -47H38L0 -10Z')
  path(cream,'-36 -47H35M-10 -47L0 -67L13 -47L0 -12',2)
  star(37,-53,13+3*sin(t*4));break
 case 2:
  for(let x of [-35,35]){o(ink,x,45,21);hoop(x,45,15,gold,4);o(cream,x,45,5)}
  path(cream,'-35 44L32 4M35 44L-39 6M46 -8L67 -40H82',5)
  path(teal,'-70 -10Q-68 -71 -9 -70V-10Z')
  path(cream,'-42 -10Q-42 -53 -9 -70M-64 -10Q-60 -62 -9 -70',3)
  path('#f27e74','-71 -12H64Q54 33 -7 33Q-64 33 -71 -12')
  box(gold,-74,-15,141,9,4);star(-4,11,12);break
 case 3:
  at(0,-43,1,.09*sin(t*3))
  hoop(0,0,24,cream,6)
  for(let j of [-1,1]){
   at(j*13,15,1,j*.39)
   box(brass,-9,14,18,78,4);box(gold,-7,10,14,78,3)
   for(let y of [63,78])box(gold,1,y,24,10)
   o(brass,0,0,24);o(gold,0,-2,21);o(ink,0,-4,10);line(cream,-4,-6,6,-11,4);pop()
  }
  pop();break
 case 4:
  path(gold,'-23 -32V-55H23V-32',8);box(brass,-76,-35,152,96,13);box('#e28a45',-76,-40,152,92,14)
  box('#ffbd66',-72,-34,144,14,7)
  for(let x of [-51,44]){box(rust,x,-40,12,95);box(gold,x-4,2,20,14,2)}
  at(-6,11,1,-.3);box(cream,-24,-22,48,44,3);o(teal,0,0,18);path(gold,'-17 6L0 -12L16 7Z');pop();break
 case 5:case 12:{
  let dog=k===5
  at(dog?370*(1-E((t-8.02)/.65)):0,0,1,0,1)
  at(41,33,1,.5*sin(t*9));path(cream,'0 5Q49 -17 33 -49',13);pop()
  o('#d58247',10,25,48,33)
  for(let x of [-27,-5,34]){box('#ac573a',x-8,32,16,31,6);o(cream,x-4,59,13,7)}
  at(-18,-18,1,.15*sin(4*t))
  for(let j of [-1,1]){
   at(0,0,j,0,1)
   if(dog)o('#673444',39,-9,19,39,-.18)
   else{path('#d58247','17 -31L43 -58L47 0Z');path(pink,'30 -30L40 -47L42 -12Z')}
   pop()
  }
  o('#fbb05d',0,-5,44,39);o(cream,0,12,25,19)
  for(let x of [-18,18]){o(ink,x,-10,6,9);o(white,x+2,-13,2)}
  o(ink,0,4,11,7);if(dog)o(red,2,26,8,11)
  path(ink,'0 6Q-1 25 -14 17M0 7Q0 25 13 17',2);pop();bow(-15,24,.51);pop();break
 }
 case 6:
  path('#223560','-29 -12L-66 15L-43 39L-29 26L-39 60H40L31 26L45 39L67 15L27 -12Z')
  path(gold,'-27 -12L0 17L26 -12M0 18V58',5);box('#36477c',-43,-46,86,37,7)
  path(ink,'-79 -47L0 -70L79 -47L0 -24Z');path('#7279ab','-78 -46L0 -24L77 -46',3)
  path(gold,'0 -46L59 -41V-6',3);o(gold,60,-5,6,12);break
 case 7:
  at(0,0,1,-.35)
  path(teal,'-24 -5L-59 -67L-38 -67L24 0L-28 55L-53 55L-22 4Z')
  path(cream,'-80 -42H-66L-42 -17H43Q78 -19 82 3Q61 23 -75 9Z')
  for(let x=-36;x<44;x+=15)o(jade,x,-3,4,6)
  path(blue,'51 -12L66 -10L75 -2H52Z');line(red,-70,5,54,8,4);pop();break
 case 8:
  at(0,0,1,-.12);box('#d28742',-58,-57,123,124,5);box(cream,-62,-62,122,122,5)
  path(brass,'-54 -54H52V52H-54Z',2)
  star(0,-34,13)
  for(let j=0;j<4;j++)line(blue,-38,-12+11*j,j===3?-6:38,-12+11*j,4)
  medal(30,28);pop();break
 case 9:
  o(teal,0,53,78,11);box('#c3544e',-58,-9,116,61,8)
  for(let y of [9,33])box('#ffcf78',-58,y,116,8)
  box(cream,-60,-17,120,22,8)
  for(let x=-50;x<=50;x+=20)o(cream,x,4,10,7)
  for(let x of [-29,0,29]){box(teal,x-4,-51,8,35);o(gold,x+2*sin(t*5),-60,5,10);glow(x,-60,18,'#ffbc5577')}
  break
 case 10:
  at(0,9,.72)
  for(let x of [-39,39])hoop(x,-27,23,gold,7)
  box(brass,-6,-9,12,59);box(ink,-38,48,76,19,4);box(gold,-30,47,60,6)
  path(gold,'-43 -61H43Q42 10 0 14Q-39 11 -43 -61')
  path(cream,'-33 -54Q-31 -12 -14 -4',6);star(1,-24,17);pop();break
 case 11:
  box(jade,-49,-63,98,125,10);box(cream,-42,-55,84,110,6)
  box(gold,-24,-67,48,18,3)
  for(let y of [-27,-13])line(blue,-29,y,29,y,4)
  hoop(0,21,23,teal,4);path(teal,'-12 21L-2 30L13 10',6);break
 default:
  line(gold,0,-105,0,-50,1.6)
  at(0,-5,1,.11*sin(t*2))
  glow(0,0,88,'#ffc4536b')
  path(gold,'7 -59C-76 -73 -83 49 -9 58Q36 64 55 19C-9 53 -39 -31 7 -59')
  path(cream,'-14 -55Q-60 -37 -49 10',4)
  star(23,-12,23);star(57,-39,9);star(-64,32,9);pop()
 }
 pop()
}

function drum(x,y,z,t,roll,loss){
 at(x,y,z)
 o('#130a27aa',0,34,63,10)
 box(ink,-59,-33,118,69,9);box('#2e7f91',-56,-32,112,64,6)
 for(let i=-54;i<50;i+=27)path(cream,i+' -26l13 48l13 -48',3)
 for(let y of [-33,24]){box(brass,-60,y,120,12,4);box(gold,-60,y,120,7,4)}
 o(gold,0,-31,60,13);o(cream,0,-33,56,11);o('#ffaa6c',0,-31,38,6)
 o(rust,0,-4,18);star(0,-4,14)
 for(let j of [-1,1]){
  let u=j===1?loss:0
  at(12*j+33*u,-40+u*78,j,.09*j+u*.56,1)
  at(0,0,1,-.62+(roll&&!u?.52*sin(63*t+j*1.5):0))
  line(ink,0,0,74,0,9);line('#ffad53',0,0,74,0,5)
  line(cream,52,0,66,0,3);o(ink,0,0,9);o(gold,0,-1,7);pop();pop()
 }
 pop()
}
function hat(x,y,z,r){
 at(x,y,z,r)
 box(ink,-24,-41,48,40,5);box('#41405b',-21,-39,42,33,4);box('#6f6790',-14,-38,6,29)
 box(red,-24,-16,48,11);box(ink,-34,-7,68,12,6);box('#5c4c71',-32,-7,63,5,2);star(11,-12,6);pop()
}
function shrew(x,y,z,t,h,loss,fall,still=false){
 let f=E(fall),a=h/4,v=still?0:sin(32*t)*(.65+1.5*a+loss*.29),shake=still?0:sin(t*7)
 o('#150a24aa',x-5,y+4,79+26*f,10)
 at(x+v,y-27*f*z,z)
 at(0,0,1,-1.44*f)
 // Tail, spats and a small borrowed evening coat.
 path(ink,'20 -30C96 -78 119 -7 74 -13C43 -18 76 -48 86 -32',11)
 path('#db847c','20 -30C96 -78 119 -7 74 -13C43 -18 76 -48 86 -32',6)
 for(let j of [-1,1]){
  at(j*21,-8,1,0,1)
  box(ink,-12,-24,24,31,6);o(ink,-5,3,23,8);o('#554462',-12,1,11,3)
  box(cream,-12,-12,24,12,4);o(brass,4,-7,2);pop()
 }
 at(-a*11,-a*9+shake*1.7,1,-a*.12)
 o(ink,3,-55,49,47);o('#244360',3,-56,46,43);o('#c78666',-5,-60,33,42)
 path(cream,'-34 -75H16L-13 -17Z')
 for(let y of [-49,-35])o(gold,-11,y,3)
 path(teal,'12 -76L29 -59L2 -27L-3 -28Z')
 // The snout goes to the ceiling first. The paws get there much later.
 let tilt=h===0?.37:h===1?.16:h===2?-.11:h===3?.06:-.19
 at(-1,-116+2*v,1,tilt+.024*shake)
 for(let [x,y,r] of [[-34,-42,26],[39,-40,33]]){
  o(ink,x,y,r+2);o('#bf775e',x,y,r);o('#773748',x,y,r-6);o('#ff9d8e',x-1,y+2,r-9)
 }
 let face='-83 8C-55 -3 -54 -55 -10 -60C38 -68 70 -26 57 13C47 49 -13 61 -83 8Z'
 path(ink,face,6);path('#b77054',face)
 path('#df9568','-82 8C-45 -9 -50 -63 2 -55Q33 -50 40 -28Q3 -45 -12 -15Z')
 path('#fbd3a4','-83 9Q-34 7 2 10Q45 -7 53 16Q32 73 -83 9')
 path('#eba882','-22 -54L-17 -69L-6 -52L7 -71L12 -48')
 o(pink,25,15,16,9)
 for(let j of [-1,1]){
  let X=j<0?-36:2,Y=j<0?-12:-14,r=j<0?13:18
  if(f>.46)path(ink,(X-10)+' '+Y+'q10 12 21 0',4)
  else{
   o(ink,X,Y,r+2,r+4);o(white,X,Y,r,r+2)
   let u=X-3-a*3,w=Y-7+9*a
   o(ink,u,w,r*.54,r*.69);o(white,u-1,w-4,3);o(white,u+4,w+3,1.4)
  }
  at(X,Y-r-8-a*4,1,j*.36);path(ink,'-8 1Q0 -3 9 0',3);pop()
 }
 for(let j=-1;j<=1;j++)line('#ffe3b3',-40,17+j*3,-78,23+j*14,1.3)
 o(ink,-82,8,13,10,-.28);o('#92405b',-83,6,9,6,-.28);o('#ffc8ac',-86,3,3.5,2)
 if(h>=3&&!f)o(ink,-24,24,6,3+h)
 else path(ink,'-26 22q6 4 12 0',2.7)
 if(h>=2&&!f)for(let i of [0,1])o('#9ee4db',57+i*9,-1+13*i+shake*3,3,6,-.45)
 let lost=K(loss)
 if(!lost)hat(6,-57,1,-.15)
 pop()
 if(loss<=1)bow(-14,-72,.78,.15)
 for(let j of [-1,1]){
  let grabbing=!fall&&(h>=4||h===3&&j===-1)
  let X=grabbing?-93:j<0?-38-a*18:18-a*50,Y=grabbing?-87+20*j:-46-a*20+j*v
  let arm=(j*32)+' -62Q'+(j*56)+' -22 '+X+' '+Y
  path(ink,arm,22);path(j<0?'#23617a':'#377788',arm,17)
  o(cream,X+7,Y+4,12,11)
  for(let i=-1;i<=1;i++){o(ink,X-2,Y+i*7,12,6);o('#f7af87',X-2,Y+i*7,10,4.7)}
 }
 pop();pop();pop()
 if(loss>0){
  let u=K(loss)
  hat(x+(5+65*u+36*sin(PI*u))*z,y+(-173+176*u-29*sin(PI*u))*z,(1-.28*u)*z,-.15+.57*u+2*sin(PI*u))
 }
 if(loss>1){
  let u=K(loss-1)
  bow(x-(14+40*u)*z,y+(-72+83*u)*z,(.78-.18*u)*z,.15-.43*u+sin(PI*u))
 }
}
function velvet(w,h,u){
 let bottom=h*(1-u)
 if(bottom<=0)return
 at();c.beginPath();c.rect(0,0,w,bottom);c.clip()
 for(let i=0;i<14;i++){
  let x=w*i/14,s=w/14,g=c.createLinearGradient(x,0,x+s,0)
  ;['#590f2b','#97142d','#d21c33','#ef3640','#ab112a','#580e2d'].forEach((f,k)=>g.addColorStop(k/5,f))
  box(g,x,0,s+1,bottom)
  path('#ff635526',x+' 0l'+s*.4+' 0l'+s*.22+' '+bottom+'Z')
 }
 box(grad(h,'#2a061fcc','#60091b00','#4b091f87'),0,0,w,bottom)
 box(rust,0,bottom-20,w,20);box(gold,0,bottom-17,w,4)
 for(let x=0;x<w;x+=8)line(x%16?brass:gold,x,bottom-9,x,bottom-2,5)
 pop()
}
function rail(w,h){
 for(let j of [0,w-22]){
  box(ink,j,0,22,h);box(brass,j+4,0,14,h);box(rust,j+7,0,8,h)
  for(let i=12;i<h;i+=25){o(gold,j+11,i,5);o(cream,j+11,i,3)}
 }
 for(let i=0;i<3;i++){
  let x=i*w/3,z=w/3
  let d=x+' 0q'+z/2+' 81 '+z+' 0Z'
  path(ink,d,8);path(gold,d,4);path(rust,d)
  path('#ff5142',x+' 0q'+z/2+' 52 '+z+' 0Z')
  star(x+z/2,21,10)
 }
}
function rope(x,h){
 line(ink,x,0,x,h,10);line('#eca34a',x,0,x,h,7)
 for(let i=0;i<h;i+=8)line(cream,x-3,i+3,x+3,i,2)
 o(brass,x,h,9);o(gold,x,h,7);path(gold,(x-6)+' '+(h+6)+'l-6 26h24l-6 -26Z')
 for(let i=-1;i<=1;i++)line(brass,x+i*4,h+10,x+i*7,h+30,1.4)
}
function sign(s,x,y,w,h,n){
 box(ink,x-w/2-6,y-h/2-6,w+12,h+12,16)
 box(gold,x-w/2,y-h/2,w,h,14);box(brass,x-w/2+4,y-h/2+4,w-8,h-8,11)
 box(ink,x-w/2+13,y-h/2+13,w-26,h-26,7)
 for(let i of [-1,1]){
  for(let j=0;j<=16;j++)o(cream,x-w/2+10+j*(w-20)/16,y+i*(h/2-8),3.4)
  for(let j=1;j<6;j++)o(cream,x+i*(w/2-8),y-h/2+8+j*(h-16)/6,3.2)
 }
 let size=0,lines=[s]
 c.font='600 48px Jost,system-ui,sans-serif'
 let letters=G.letters(s)
 for(let i=1;i<=4;i++){
  let a=i===1?[s]:G.fold(s,Math.ceil(letters.length/i),i)
  let z=min(n,(h-37)/(a.length*1.22),...a.map(x=>48*(w-42)/max(1,c.measureText(x).width)))
  if(z>size){size=z;lines=a}
 }
 lines.forEach((r,i)=>text(r,x,y+(i-(lines.length-1)/2)*size*1.22,size,w-39,cream))
}
function theater(s,t,h,loss,u,fall,still=false,rolling=false){
 box(grad(420,'#201233','#104362','#421434'),0,0,500,420)
 for(let i=0;i<52;i++)star(i*197%500,i*i*41%339,1.2+i%6)
 if(u>0){
  path('#feefab18','189 0H311L398 342H102Z')
  glow(238,248,157,'#ffb54468')
  at(231,272,.83);prop(kind(s),t);pop()
  sign(s,250,126,426,150,56)
 }
 velvet(500,341,u)
 rail(500,340)
 box(grad(420,'#421534','#e68a49'),0,341,500,79)
 for(let i=0;i<16;i++)line('#954438',i*34,341,i*44-85,408,1.5)
 box(ink,0,401,500,19);box(brass,0,401,500,3)
 for(let i=0;i<16;i++){let x=10+i*32;glow(x,413,17,'#ff9e3e99');o(cream,x,413,5)}
 let x=374+35*u,r=1-.35*u
 rope(x-105*r,312-u*308)
 drum(118-52*u,332+29*u,1.35-u*.59,t,(u>.05&&u<.96||rolling)&&!still,K(loss-2))
 shrew(x,365+10*u,r,t,u>.16?min(2,h):h,loss,fall,still)
}
function poster(){
 velvet(600,315,0);rail(600,315);box('#b75839',0,268,600,48)
 rope(348,210)
 shrew(470,280,1.13,0,4,0,0,true)
 drum(141,267,.9,0,false,0)
 sign(L('guess what.'),173,131,279,132,63)
}
const seconds=13
function film(ctx,t,s){
 let u=E((t-7.25)/1.24)
 paint(ctx,500,625,()=>{
  box(grad(625,deep,'#351226',deep),0,0,500,625)
  text(L('guess what.'),250,56,57,440,gold,true)
  at(0,105);theater(s,t,min(4,floor(t/1.48)),E((t-2.24)/.46)+E((t-4.2)/.44)+E((t-6.3)/.47),u,E((t-8.6)/.54),false,t>=1.98&&t<8.47);pop()
  text(L(t<2.6?'he knows.':t<5.1?'he hasn’t said a word.':t<7.4?'that was his tie.':t<9.3?'':'he’s all right. it’s the relief.'),250,570,27,452,cream,true)
 })
}


// The play clock runs only while the audience can see it.
let phase,invite,trial,filmed,heat,elapsed,lift,fall,historyList,leaked,tips,
 last,raf,beat=0,opening,fromLift,held,pinned,here,away=false,job,file,plan,
 sound=false,ac
const sample=L('we’re coming home this weekend!'),
 privacy=L('the shrew isn’t the only one who can’t keep a secret. anyone with the link can read it.'),
 closed=L('a shrew, a rope, a drum and a closed red curtain'),
 blocked=()=>quiet(N.value),
 writing=()=>!!Q.value||document.activeElement===Q,
 visible=(sel,b)=>$(sel).hidden=!b
function button(parent,text,fn){
 let b=el('button');b.textContent=text;b.type='button';b.onclick=fn;$(parent).append(b);return b
}
function clearShare(){
 info.replaceChildren();link.value='';link.hidden=true
 set('#error','');set('#pieces','');visible('#parts',false)
 file=plan=null;F.textContent=L('as a video')
}
function error(input,key){
 if(input.value.length>985||bytes(input.value)>985)key='a little shorter for the link, please.'
 let message=$('#error')
 ;(input.form||input.closest('label')).after(message)
 input.setAttribute('aria-invalid','true');input.setAttribute('aria-describedby','error')
 message.textContent=L(key);input.focus();input.scrollIntoView({block:'nearest'})
 input.addEventListener('input',()=>{
  input.removeAttribute('aria-invalid');input.removeAttribute('aria-describedby')
 },{once:true})
}
function care(){
 let stop=phase==='plain'||phase==='broken'||phase==='make'&&blocked()||phase==='read'&&quiet(R.value)
 document.body.classList.toggle('quiet',stop)
 for(let id of ['#house','#sound','#post','#story','#spoiler','#sample','#relief'])visible(id,!stop)
 visible('#plain',phase==='make'||phase==='plain'||stop&&phase==='read')
 visible('#buttons',!stop)
 $('#plain').classList.toggle('gold',stop)
 if(phase==='read')visible('#book',!stop&&historyList.length>0)
 let note=stop&&phase==='make'?L('copy your message first. you can paste it on the next page.'):''
 if($('#care').textContent!==note)set('#care',note)
 set('h1',L(!stop?'guess what.':phase==='make'?'your news':'a message'))
 set('#privacy',stop?L('anyone with the link can read it.'):privacy)
 if(stop){silence();cancelAnimationFrame(raf)}
}
function draft(){
 if(blocked()){care();return}
 if(!good(N.value,60))return error(N,'write your news in up to 60 letters.')
 return [1,N.value,0]
}
N.oninput=N.onchange=()=>{clearShare();care();wake()}
$('#sample').onclick=()=>show([1,sample,0],true)
$('#try').onclick=()=>{let v=draft();if(v)show(v,true)}
$('#send').onclick=()=>{let v=draft();if(v){clearShare();G.send(url(v),{info,box:link})}}
$('#make').onclick=()=>{
 if((invite&&!trial)||phase==='broken'||location.hash){
  try{history.pushState(null,'',location.pathname.replace(/you\/?$/,''));load()}
  catch{location.href=location.pathname.replace(/you\/?$/,'');return}
 }else show(null)
 N.focus()
}
function draw(){
 if(away||job||$('#house').hidden)return
 let still=calm.matches||phase==='receipt'
 let loss=phase==='receipt'?3:0
 if(!loss)for(let start of [7,15,23])loss+=still?+(elapsed>=start):E((elapsed-start)/.5)
 let t=phase==='opening'?7.25+opening:phase==='receipt'||phase==='read'?10:beat
 paint(C.getContext('2d'),500,420,()=>theater(invite?.[1]||'',still?10:t,heat,loss,lift,fall,still))
}
function holdState(){
 let stop=!!held||pinned
 H.setAttribute('aria-pressed',String(stop))
 H.textContent=L(pinned?'let go':'hold it down')
 set('#pace',L(stop?'the curtain will wait.':calm.matches?'open it when you like.':writing()?'he waits while you type.':'it’ll rise on its own. hold the curtain or tap “hold it down”.'))
 if(phase==='play')wake()
}
function tick(){
 cancelAnimationFrame(raf)
 if(away||job||$('#house').hidden||G.reading())return
 let n=now(),dt=min(.12,n-last)
 if(dt<.032){raf=requestAnimationFrame(tick);return}
 last=n;beat+=dt
 if(phase==='play'&&(held||pinned||writing()))return
 if(phase==='play'){
  elapsed+=dt
  if(leaked<3&&elapsed>=[7,15,23][leaked]){
   let p=el('p');p.textContent=tips[leaked++]
   if(leaked===3)p.append(' '+L('there goes a drumstick.'))
   $('#leaks').append(p)
   play('slip');if(calm.matches)draw()
  }
  if(!calm.matches&&elapsed>=28){
   if(lift===0)C.setAttribute('aria-label',L('the curtain is inching up.'))
   let step=elapsed-28
   lift=.045*(floor(step)+E((step%1)/.43))
   if(elapsed>=40){openStage();return}
  }
 }else if(phase==='opening'){
  opening+=dt;lift=fromLift+(1-fromLift)*E(opening/1.24);fall=E((opening-1.35)/.54)
  if(calm.matches||opening>=1.94){reveal();return}
 }
 if(!calm.matches)draw()
 if(phase==='play'&&calm.matches&&leaked===3)return
 if(phase==='play'||phase==='opening'||phase==='make'&&beat<4&&!calm.matches)raf=requestAnimationFrame(tick)
}
function wake(){
 cancelAnimationFrame(raf);last=now();draw()
 if(!job&&!away&&!$('#house').hidden)raf=requestAnimationFrame(tick)
}
function openStage(instant=false){
 if(phase!=='play')return
 held=null;pinned=false;C.classList.remove('grab');phase='opening';opening=0;fromLift=lift
 visible('#watch',false);set('#error','');Q.blur()
 if(instant||calm.matches){reveal();return}
 play('roll');wake()
}
$('#tell').onclick=()=>openStage(true)
$('#open').onclick=()=>openStage()
function reveal(){
 let receipt=phase==='receipt'
 if(!receipt)phase='read'
 lift=fall=1;draw()
 C.setAttribute('aria-label',L('bajo los focos, {prop}. la musaraña se desmaya del alivio.',{prop:props[kind(invite[1])]}))
 set('#words',invite[1]);visible('#reveal',true);visible('#react',!trial&&!receipt)
 visible('#privacy',!trial&&!receipt)
 visible('#consent',historyList.length>0)
 $('#include').checked=false
 if(!receipt){
  let e=$('#words');e.tabIndex=-1;e.focus({preventScroll:true})
  if(C.getBoundingClientRect().top<0)C.scrollIntoView({block:'start'})
  e.scrollIntoView({block:'nearest'})
 }
}
function reaction(s){
 if(quiet(s))return L('guess saved.')
 return heat===4?L('right! both paws on the rope.'):moves[heat]
}
function record(s){
 historyList.push(s)
 heat=quiet(s)?0:warm(invite[1],s)
 let li=el('li'),word=el('bdi'),body=el('small')
 word.textContent=s;body.textContent=phase==='plain'?'':reaction(s);li.append(word,body);$('#list').append(li)
 visible('#book',true)
}
$('#play').onsubmit=e=>{
 e.preventDefault()
 if(phase!=='play')return
 if(!good(Q.value,60))return error(Q,'make a guess in up to 60 letters.')
 let guess=Q.value
 record(guess);Q.value='';set('#error','')
 if(heat===4||quiet(guess))pinned=true
 Q.blur();holdState()
 set('#body',L('intento {n} · {move}',{n:historyList.length,move:reaction(guess)}))
 if(!quiet(guess))play('tap')
 $('#body').scrollIntoView({block:'nearest'})
}
Q.onfocus=Q.onblur=holdState
Q.oninput=()=>{set('#error','');holdState()}
{
 const target=C
 target.onpointerdown=e=>{
  if(phase!=='play'||e.button||!e.isPrimary||held||away)return
  held={id:e.pointerId}
  try{target.setPointerCapture(e.pointerId)}catch{}
  holdState()
 }
 function release(e){
  if(e.pointerId!==held?.id)return
  held=null;holdState()
 }
 target.onpointermove=e=>{
  let b=target.getBoundingClientRect()
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)release(e)
 }
 target.onpointerleave=target.onpointerup=target.onpointercancel=target.onlostpointercapture=release
 target.oncontextmenu=e=>{if(phase==='play')e.preventDefault()}
 addEventListener('blur',()=>{if(held){held=null;holdState()}})
}
H.onclick=()=>{if(phase==='play'){pinned=!pinned;holdState()}}
$('#big').onclick=()=>{
 G.bigger(invite[1]);$('#bigger').setAttribute('aria-label',L('in large letters'));set('#bigger button',L('close'))
}
function respond(s){
 if(phase!=='read'||trial)return
 clearShare()
 if(!good(s,40))return error(R,'write up to 40 letters.')
 let batch=parts(invite,s,$('#include').checked?historyList:[])
 if(!batch.length)return error(R,'a little shorter for the link, please.')
 function give(i){
  if(batch.length>1)set('#how',L('tus intentos ocupan {n} enlaces. envíalos en orden. este es el {i}.',{n:batch.length,i:i+1}))
  G.send(url(batch[i]),{info,box:link})
 }
 if(batch.length>1){
  visible('#parts',true)
  batch.forEach((_,i)=>button('#pieces',L('n.º {i}',{i:i+1}),()=>give(i)))
 }
 give(0)
}
responses.forEach(s=>button('#buttons',s,()=>respond(s)))
$('#custom').onsubmit=e=>{e.preventDefault();respond(R.value)}
R.oninput=()=>{clearShare();care();draw()}
$('#include').onchange=clearShare
function show(v,preview=false,broken=false){
 cancelAnimationFrame(raf);if(!preview)silence();clearShare()
 for(let field of [N,Q,R]){
  field.removeAttribute('aria-invalid');field.removeAttribute('aria-describedby')
 }
 invite=v;trial=preview
 historyList=[];elapsed=lift=fall=leaked=beat=0;heat=1;held=null;pinned=false
 Q.value=R.value=''
 for(let s of ['#leaks','#words','#list','#scream','#bad','#body'])set(s,'')
 for(let s of ['#reveal','#book','#ending','#react'])visible(s,false)
 phase=broken?'broken':!v?'make':quiet(v[1])||v.length===8&&quiet(v[3])?'plain':v.length===3?'play':'receipt'
 visible('#watch',phase==='play');visible('#maker',phase==='make');visible('#make',phase!=='make');visible('#privacy',phase==='make'||phase==='plain')
 set('#make',L(preview&&N.value?'edit news':'my news'));set('#bookTitle',L('the guesses'))
 C.setAttribute('aria-label',closed);C.classList.toggle('grab',phase==='play')
 care()
 if(phase==='play'){
  tips=clues(v[1]);holdState();set('#body',L('he knows.'))
 }else if(phase==='plain'){
  set('#words',v[1]);visible('#reveal',true)
 }
 if(v?.length===8){
  $('#list').start=v[6]+1
  for(let s of v[7])record(s)
  if(v[5]>1)set('#bookTitle',L('los intentos · parte {i} de {n}',{i:v[4]+1,n:v[5]}))
  set('#ending h2',L(v[7].length&&phase==='receipt'?'and then':'the reply'))
  set('#scream',v[3]);visible('#ending',true)
  if(phase==='receipt')reveal()
 }
 if(v?.length!==8)$('#list').start=1
 wake()
 if(preview){window.scrollTo(0,0);$('h1').focus({preventScroll:true})}
}
function load(){
 here=location.href;job?.abort();N.value=''
 document.querySelectorAll('dialog[open]').forEach(d=>d.close())
 let v=null,broken=false
 if(location.hash||/\/you\/?$/.test(location.pathname))try{
  v=G.read();if(!valid(v))throw 0
 }catch{broken=true;v=null}
 show(v,false,broken)
 if(broken)set('#bad',L('ask for the link again.'))
}
function navigate(){if(location.href!==here)load()}
addEventListener('popstate',navigate);addEventListener('hashchange',navigate)



// An alternating snare roll. The wires keep rattling after the head goes quiet.
function track(cue='film'){
 let live=cue!=='film',rate=48000,length=live?(cue==='roll'?2.5:.8):seconds
 let buffer=live?ac.createBuffer(1,rate*length,rate):new AudioBuffer({sampleRate:rate,length:rate*length,numberOfChannels:1})
 let data=buffer.getChannelData(0),seed=405
 function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 function add(start,duration,fn){
  let i=round(start*rate)
  for(let j=0;j<rate*duration&&i+j<data.length;j++)data[i+j]+=fn(j/rate)*min(1,j/28,(duration*rate-j)/260)
 }
 function hit(t,a){
  let f=2*PI*(184+rand()*11),prev=0,low=0
  add(t,.245,u=>{
   let noise=rand()*2-1
   low+=.71*(noise-low)
   let wire=low-prev;prev+=.32*wire
   let skin=sin(f*u+.62*sin(64*u))+.54*sin(1.63*f*u)+.26*sin(2.46*f*u)
   return a*(skin*.36*Math.exp(-39*u)+wire*1.35*Math.exp(-22*u)+noise*.28*Math.exp(-198*u))
  })
 }
 function rope(t,d){
  let x=0
  add(t,d,u=>{
   x+=.3*(rand()-.5-x)
   return sin(PI*u/d)*(.16*x+.024*sin(1810*u+9*sin(55*u)))*(.75+.25*sin(97*u))
  })
 }
 if(cue==='tap')hit(0,.33)
 else if(cue==='slip')rope(0,.35)
 else{
  let up=live?0:7.25
  if(!live){
   for(let i of [2.54,4.53,6.67]){rope(i-.26,.3);hit(i,.32)}
   for(let i=0;i<5;i++)hit(.45+.34*i,.23+i*.038)
  }
  let start=live?0:1.98,end=up+1.22,i=0
  for(let t=start;t<end-.08;){
   let u=(t-start)/(end-start),a=(.146+.29*u*u)*(i++%2?.81:1)
   hit(t,a);hit(t+.019+rand()*.005,a*.6)
   t+=.094-.044*u+rand()*.006
  }
  hit(end,.67);rope(up,1.16)
  add(up+1.83,.47,u=>(.34*sin(2*PI*(103-54*u)*u)+.11*(rand()-.5))*Math.exp(-14*u))
 }
 for(let i=0;i<data.length;i++)data[i]=Math.tanh(data[i])
 return buffer
}
function silence(){
 G.close(ac);ac=null;G.loud(false)
 if(sound){
  sound=false;soundLabel()
  if(phase==='make'){file=plan=null;F.textContent=L('as a video')}
 }
}
function soundLabel(retry=false){
 S.setAttribute('aria-pressed',String(sound&&!retry))
 S.textContent=L(retry?'retry sound':sound?'sound on':'sound off')
}
function play(cue){
 if(!sound||away||job||$('#house').hidden)return
 let ctx
 function fail(){if(ctx===ac){silence();sound=false;soundLabel(true)}}
 try{
  if(!ac){
   G.loud(true)
   ac=new (window.AudioContext||window.webkitAudioContext)()
  }
  ctx=ac
  ctx.onstatechange=()=>{if(ctx.state==='interrupted'||ctx.state==='closed')fail()}
  let s=ctx.createBufferSource(),start=ctx.currentTime
  ctx.resume().catch(fail)
  s.buffer=track(cue);s.connect(ctx.destination);s.start()
  setTimeout(()=>{if(ctx.state!=='running'||ctx.currentTime<=start)fail()},900)
 }catch{silence();sound=false;soundLabel(true)}
}
S.onclick=()=>{
 let enable=!sound
 silence();sound=enable;soundLabel()
 if(phase==='make'){file=plan=null;F.textContent=L('as a video')}
 if(sound)play('tap')
}
function download(f){
 let a=el('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 download(f)
 info.textContent=L('can’t save it here? open this page in your browser.')
}
F.onclick=async()=>{
 if(job)return job.abort()
 let v=draft();if(!v)return
 if(file&&filmed===v[1])return share(file)
 let ready=plan
 clearShare();cancelAnimationFrame(raf)
 let token=job=new AbortController(),signal=token.signal,opt={width:864,height:1080,fps:30,bitrate:4100000}
 let buttons=Array.from(document.querySelectorAll('button:enabled,input:enabled,select:enabled')).filter(x=>x!==F)
 let progress=x=>{if(!signal.aborted)set('#film',L('parar · {n}%',{n:round(x*100)}))}
 function finish(){
  if(job!==token)return
  buttons.forEach(x=>x.disabled=false);job=null
  F.textContent=L(file?'send or save':plan?'tap to record':'as a video')
  wake()
 }
 signal.addEventListener('abort',finish,{once:true})
 buttons.forEach(x=>x.disabled=true);progress(0)
 try{
  if(!ready){
   let movie=await import('/weightless/movie.js'),audio=null
   if(signal.aborted)return
   try{audio=track()}catch{}
   let test=await movie.canFilm({...opt,sound:audio||false})
   if(!test.ok&&audio){audio=null;test=await movie.canFilm({...opt,sound:false})}
   if(!test.ok)throw 0
   await document.fonts?.ready
   if(signal.aborted)return
   ready={movie,audio}
   if(test.how!=='fast'){plan=ready;return}
  }
  let out=await ready.movie.film({...opt,seconds,signal,sound:ready.audio,onProgress:progress,draw:(g,t)=>film(g,t,v[1])})
  if(!signal.aborted){
   filmed=v[1]
   file=new File([out.blob],'guesswhat.mp4',{type:'video/mp4'})
   if(!ready.audio)info.textContent=L('silent video')
  }
 }catch{if(!signal.aborted)info.textContent=L('no video this time. try the link.')}
 finally{finish()}
}
if(es){
 function translate(e){
  for(let t of e.childNodes)if(t.nodeType===3&&dict.has(t.data))t.data=L(t.data)
 }
 document.querySelectorAll('button,a,label,p,h1,h2,#consent span').forEach(translate)
 for(let e of document.querySelectorAll('[aria-label]'))e.setAttribute('aria-label',L(e.getAttribute('aria-label')))
 new MutationObserver(()=>{
  translate(info);info.querySelectorAll('button').forEach(translate)
  if(!link.hidden)link.setAttribute('aria-label',L('the link. use copy, or press and hold'))
 }).observe(info,{childList:true,subtree:true})
}
G.nap(()=>{
 away=true;held=null;cancelAnimationFrame(raf);silence();job?.abort()
},()=>{
 away=false;navigate()
 if(phase==='make')care()
 if(phase==='play')holdState()
 else wake()
})
calm.onchange=()=>{
 if(phase==='play'){if(calm.matches){lift=0;C.setAttribute('aria-label',closed)}holdState()}
 wake()
}
load()
Promise.all([400,500,600].map(n=>document.fonts?.load(n+' 24px Jost'))).then(draw,draw)
window.GUESSWHAT={seconds,draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)paint(ctx,600,315,poster)
 else film(ctx,max(0,min(seconds,t)),sample)
}}
})()
