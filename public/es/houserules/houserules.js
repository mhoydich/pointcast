/* House rules. A hedgehog cross-stitches the rules of somebody’s house, one from each person who lives there or used to: “one sock is a tragedy. two is laundry.” Two people can add one at the same moment and the copies go back together. Every cross on the screen is a square on a real chart that prints on Letter or A4, with the colors listed, so somebody can sit down and stitch it. She never corrects a rule and never says who hasn’t written one: pointcast.xyz/houserules/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#work'),B=$('#link'),I=$('#status'),F=$('#film'),S=$('#sound'),box=$('#box'),panel=$('#panel'),
 home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),seconds=16,
 {min,max,sin,cos,PI,abs,round,floor,ceil,exp}=Math,TAU=PI*2,
 K=x=>min(1,max(0,x)),step=(a,b,t)=>{let u=K((t-a)/(b-a));return u*u*(3-2*u)},
 mix=(a,b,t)=>a+(b-a)*t,now=()=>performance.now()/1000,
 iso=s=>'\u2068'+safeDisplay(s)+'\u2069'
const words=`
home pointcast|pointcast
title house rules.|reglas de casa.
off sound off|sin audio
on sound on|con audio
retry retry sound|reintentar
big large print|ampliar
close close|salir
opening every house has them. she’s been waiting for somebody to write them down.|en todas las casas hay reglas. lleva años esperando a que alguien las escriba.
start start a sampler|empezar
see see an example|ver ejemplo
sample at our place|en casa
r0 whoever finishes the milk tells somebody.|quien se acabe la leche, que avise.
r1 the good scissors live in the drawer.|las tijeras buenas viven en el cajón.
r2 nobody talks to sam before coffee.|a sam no se le habla antes del café.
r3 the cat was here first.|el gato llegó primero.
last0 there’s always one more chair.|siempre cabe otra silla.
last1 there’s room for yours by mine.|junto a los míos caben los tuyos.
last2 ask anyway.|tú pregunta.
last3 the last piece cuts in two.|el último pedazo se parte en dos.
last4 the spare key is yours.|la otra llave es tuya.
last5 save the story till we’re all here.|guárdanos el cuento hasta que lleguemos.
last6 a light stays on till you’re in.|queda una luz hasta que llegues.
last7 wake me up. that’s what i’m here for.|despiértame. para eso estoy.
last8 a lap counts as a seat.|en las piernas también hay sitio.
last9 the good things are for today.|las cosas bonitas son para hoy.
last10 no need to knock on the way back.|de vuelta, entra sin tocar.
last11 if you can’t say it, sit by me.|si no te sale decirlo, siéntate aquí.
remark0 i’ve put my needle down somewhere.|por aquí dejé la aguja.
remark1 that’s the short end. of course.|claro. este era el cabo corto.
remark2 that knot wasn’t in the pattern.|ese nudo no venía en el patrón.
remark3 one for the back. nobody looks there.|una puntada por detrás. nadie mira ahí.
new where do these rules live?|¿dónde viven estas reglas?
place name of the place · up to 20 letters|nombre del lugar · hasta 20 letras
rule one rule · up to 48 letters|una regla · hasta 48 letras
initials initials, if you like · up to 3 letters|iniciales, si quieres · hasta 3 letras
thread thread · {name}|hilo · {name}
motif a little something · {name}|un detalle · {name}
add add a rule|otra regla
stitch stitch it in|bordar
finish finish the border|cerrar la orla
finishQ ready to hang it up?|¿ya lo colgamos?
finishHint she’ll tie off the border. keep the earlier link if you want to add a rule later.|va a rematar la orla. guarda el enlace anterior por si quieres añadir otra regla.
hang hang it up|colgar
wrongPlace a name for the place, please. up to 20 letters.|escribe el nombre del lugar. hasta 20 letras.
wrongRule a rule in 1 to 48 letters, please.|escribe una regla de 1 a 48 letras.
wrongInit up to 3 letters for the initials.|hasta 3 letras para las iniciales.
tooLong that’s more thread than one link can hold. try a shorter line.|es mucho hilo para un enlace. prueba con una frase más corta.
privacy anyone with the link can read it. this page keeps no other copy.|quien tenga el enlace puede leerlo. la página no guarda otra copia.
tip send this link around. open the newest one to add a rule.|pasa el enlace. abre el más reciente para añadir otra regla.
care if home doesn’t feel safe,|si en casa no te sientes a salvo,
awake help is here|hay apoyo
join join two links|unir enlaces
joinQ two copies?|¿dos copias?
joinHint paste the links, one per line. a rule that traveled in both comes back just once.|pega los enlaces, uno por línea. si una regla venía en los dos, se borda una sola vez.
first one link|un enlace
other the other link|el otro enlace
together stitch together|unir
different these are for different places. look for two copies of the same sampler.|son de lugares distintos. busca dos copias del mismo bordado.
badJoin check the links. use one complete house rules link per line.|revisa los enlaces. pega un enlace completo de reglas de casa por línea.
same everything in those links is already here.|ya está todo aquí.
split keep all these links. to add another reply, join it with all the pieces.|guarda todos los enlaces. si llega otra respuesta, únela con todas las partes.
piece first sampler|primera tela
extra another piece|otra tela
broken part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
c0 cherry red|rojo cereza
c1 pine green|verde pino
c2 cornflower blue|azul aciano
c3 burnt orange|naranja tostado
c4 ripe plum|ciruela
c5 old gold|oro viejo
c6 deep turquoise|turquesa oscuro
c7 walnut brown|café nogal
m0 mug|taza
m1 leaf|hoja
m2 mouse|ratón
m3 one sock|un calcetín
m4 scissors|tijeras
m5 cat|gato
m6 little house|casita
m7 pear|pera
m8 key|llave
m9 tulip|tulipán
m10 teapot|tetera
m11 moon|luna
m12 heart|corazón
m13 bird|pájaro
m14 milk bottle|botella de leche
m15 chair|silla
hello an old hedgehog in half-moon glasses has a needle tucked among her spines. the linen says “{title}” in little crosses.|una eriza de muchos años con lentes de media luna lleva una aguja entre las púas. en la tela se lee «{title}» en punto de cruz.
working she takes a needle from her back. up through the linen, down again. she slows down for the last word and bites the thread.|saca una aguja de entre las púas. sube por la tela y vuelve a bajar. al llegar a la última palabra va más despacio. corta el hilo con los dientes.
closing she ties the last knot in the border.|remata la orla con un nudo.
hers a little smaller, in her own hand|en letra más chica, de su puño y letra
open a cross-stitch sampler on the worktable.|un bordado en punto de cruz sobre la mesa.
hung a sampler in a wooden frame, hanging a little crooked in the hall.|un bordado con marco de madera, un poco torcido en el pasillo.
level the frame hangs straight.|el marco está derecho.
straight straighten the frame|enderezar
straightened there. straight.|ya quedó.
look take a closer look|ver de cerca
zoom zoom in|acercar
out zoom out|alejar
pause pause|pausa
resume resume|seguir
skip see the result|ver resultado
again stitch it again|volver a bordar
more another sampler|otro bordado
send send it|enviar
film as a video|en video
warn the film includes the whole sampler and shows how it would look finished.|el video incluye todo el bordado y muestra cómo quedaría terminado.
chart the chart|el patrón
fridge print for the fridge|para el refri
print print the chart|imprimir patrón
paper print the whole chart together on Letter or A4, portrait. leave extra cloth on every side.|imprime todo el patrón en carta o A4, en vertical. deja tela de sobra en los cuatro lados.
chartNote one cross per symbol. leave blanks bare. top stitch from upper left to lower right.|una cruz por símbolo. deja los cuadros vacíos sin bordar. la puntada de encima baja de izquierda a derecha.
joinPaper heavy lines every 10. shaded edges repeat 6 squares. stitch them once.|línea gruesa cada 10. los bordes sombreados repiten 6 cuadros. bórdalos una sola vez.
count {w} × {h} squares · {n} crosses|{w} × {h} cuadros · {n} cruces
cloth 14-count Aida · stitches {w} × {h} cm · grid {a} × {b} cm|aída de 14 puntos por pulgada · bordado {w} × {h} cm · cuadrícula {a} × {b} cm
printHelp no print sheet? open this link in your browser.|¿no se abrió la impresión? abre el enlace en tu navegador.
emoji emoji stay in the text. they can’t be stitched. the motif will go on the linen.|los emojis quedan en el texto. no se pueden bordar. el motivo sí se borda.
local some letters use this device’s fonts. check the lettering and print all sheets here.|algunas letras usan las fuentes de este dispositivo. revísalas e imprime aquí todas las hojas.
sheet sheet {i} of {n}|hoja {i} de {n}
where columns {a}–{b} · rows {c}–{d}|columnas {a}–{b} · filas {c}–{d}
legend threads · total crosses per color|hilos · total de cruces por color
unavailable printing isn’t available here. open the link in your browser.|aquí no se puede imprimir. abre el enlace en tu navegador.
show show the link|ver enlace
copyIt copy the link|copiar enlace
instruction use copy or press and hold|toca copiar o mantén el dedo encima
copied link copied |enlace copiado 
copy copy link|copiar
manual the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
save send or save|compartir
tap tap to record|grabar
cancelFilm cancel · {n}%|parar · {n}%
fail no video this time. try the link.|no salió el video. prueba con el enlace.
loading one moment. please try again.|un momento. prueba otra vez.
nothing nothing saved? open this page in your browser.|¿no se guardó? abre esta página en tu navegador.
mp4 house-rules.mp4|reglas-de-casa.mp4
webm house-rules.webm|reglas-de-casa.webm
`
const dict=new Map(words.slice(1,-1).split('\n').map(row=>{let i=row.indexOf(' ');return [row.slice(0,i),row.slice(i+1).split('|')]})),
 tr=(l,k,v={})=>dict.get(k)[l].replace(/\{(\w+)\}/g,(_,p)=>v[p]),L=(k,v)=>tr(lang,k,v)
let lang=home
const colors=['#a12438','#155343','#284c8a','#b0441a','#683359','#a56b0d','#006866','#503125']
const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),b=>b.toString(36).padStart(2,'0')).join(''),
 sample=l=>[1,l,'samplecloth0',tr(l,'sample'),[14,4,0,5].map((m,i)=>[i+'sampleline0'+i,tr(l,'r'+i),[2,1,3,0][i],m,'']),0],
 integer=(n,k)=>Number.isInteger(n)&&n>=0&&n<k,
 word=(s,n)=>typeof s==='string'&&s.length<=n*20&&G.letters(s).length<=n&&/[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&!/[\p{Cc}\ud800-\udfff\u2028\u2029]/u.test(n===48?s.replace(/\n/g,' '):s),
 id=s=>typeof s==='string'&&/^[a-z0-9]{12}$/.test(s),
 safeDisplay=s=>s.replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff]/gu,'')
function nextId(rows){
 let n=0
 for(let [k] of rows)n=max(n,35*(k.length-13)+parseInt(k[k.length-13],36)+1)
 return 'z'.repeat(floor(n/35))+(n%35).toString(36)+uid()
}
function valid(x){
 if(!Array.isArray(x)||x.length!==6)return false
 let [v,l,key,title,rows,f]=x
 return v===1&&integer(l,2)&&id(key)&&word(title,20)&&integer(f,2)&&Array.isArray(rows)&&rows.length>0&&rows.length<=12&&
 rows.every(r=>Array.isArray(r)&&r.length===5&&typeof r[0]==='string'&&/^z*[0-9a-y][a-z0-9]{12}$/.test(r[0])&&word(r[1],48)&&integer(r[2],8)&&integer(r[3],16)&&(r[4]===''||word(r[4],3)))&&new Set(rows.map(r=>r[0])).size===rows.length
}
function pack(x){
 let raw=G.write(x)
 if(raw.length<=3900)return x
 // A repeated grapheme (including a whole family emoji) can travel once.
 let list=[],index=new Map()
 function encode(s){
  return G.letters(s).map(ch=>{
   if(!index.has(ch)){index.set(ch,list.length);list.push(ch)}
   return String.fromCharCode(65+index.get(ch))
  }).join('')
 }
 let rows=x[4].map(([k,s,c,m,a])=>[k,encode(s),c,m,encode(a)])
 let y=[2,x[1],x[2],x[3],rows,x[5],list]
 return G.write(y).length<raw.length?y:x
}
function unpack(x){
 if(Array.isArray(x)&&x.length===7&&x[0]===2){
  let list=x[6]
  if(!Array.isArray(list)||list.length>612||!list.every(s=>typeof s==='string'&&s.length<=960&&G.letters(s).length===1)||!Array.isArray(x[4])||x[4].length>12)throw 0
  function read(s,n){
   if(typeof s!=='string'||s.length>n)throw 0
   return Array.from(s,v=>{let ch=list[v.charCodeAt(0)-65];if(!ch)throw 0;return ch}).join('')
  }
  x=[1,x[1],x[2],x[3],x[4].map(r=>{
   if(!Array.isArray(r)||r.length!==5)throw 0
   return [r[0],read(r[1],48),r[2],r[3],read(r[4],3)]
  }),x[5]]
 }
 if(!valid(x)||!fits(x))throw 0
 return x
}
function fits(x){return G.write(pack(x)).length<=4000}
const link=x=>location.origin+'/es/houserules/you/#'+G.write(pack(x))
function pasted(s){
 if(s.length>5000)throw 0
 let u=new URL(s.trim())
 if(u.origin!==location.origin||u.username||u.password||!/^\/(?:es\/)?houserules\/you(?:\/index\.html|\/)?$/.test(u.pathname)||u.hash.length>4097)throw 0
 let hash=decodeURIComponent(u.hash)
 if(hash.includes('%'))hash=decodeURIComponent(hash)
 let m=/^#v2_([\w-]+)_end(?:[?&](?:utm_\w+|fbclid|gclid|igsh|igshid|twclid)=[\w.%+&=-]*)?[\s.,!?:;)\]}'"’”。，、…»›」』】）〉》،؛؟]*$/.exec(hash)
 if(!m)throw 0
 let x=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))))
 if(G.write(x)!=='v2_'+m[1]+'_end')throw 0
 return unpack(x)
}
function merge(a,b,...rest){
 let map=new Map(),finished=0
 for(let x of [a,b,...rest]){
  if(x[2]!==a[2]||x[1]!==a[1]||x[3]!==a[3])throw 'different'
  finished=max(finished,x[5])
  for(let r of x[4]){
   let old=map.get(r[0])
   if(old&&JSON.stringify(old)!==JSON.stringify(r))throw 'badJoin'
   map.set(r[0],r)
  }
 }
 let rows=[...map.values()].sort((a,b)=>a[0]<b[0]?-1:1)
 let make=rs=>[1,a[1],a[2],a[3],rs,finished],parts=[]
 while(rows.length){
  let n=min(12,rows.length)
  while(n&&!fits(make(rows.slice(0,n))))n--
  if(!n)throw 'tooLong'
  parts.push(make(rows.splice(0,n)))
 }
 return parts
}
const plain=s=>s.normalize('NFKD').toLowerCase().replace(/[\p{M}\p{Cf}'’]/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
function concern(s){
 let t=plain(s).replace(/\b(?:its|it is|thats|that is) (?:unsafe|not safe) to (?:leave the (?:oven|stove)|run|play|climb)\b/g,' ')
 if(/\b(?:(?:not allowed|forbidden) to|(?:cant|cannot|may not)|(?:wont|dont|doesnt|will not|do not) let (?:me|us)|(?:ban|stop|keep) (?:me|us) from) (?:have|bring|invite|see|call|visit|talk to|text|meet|contact|speak to|seeing|having|inviting) (?:any |my |our |a )?(?:friends?|anyone|anybody|family|people|visitors?|guests?|someone|mum|mom|dad|sisters?|brothers?)\b/.test(t))return true
 if(/\b(?:no (?:me |nos )?(?:dejan?|permiten?|puedo|podemos|tengo permitido|tengo permiso de|tengo permiso para)|(?:me|nos) prohiben?|tengo prohibido) (?:que )?(?:traer|traiga|traigamos|vengan|venga|invitar|invite|invitemos|tener|tenga|recibir|ver|vea|hablar con|llamar|salir con|quedar con|juntarme con) (?:a )?(?:(?:mis|mi|los|las|un|una|ningun|ninguna|nuestros|nuestras) )?(?:amig[oa]s?|amistades|gente|nadie|visitas?|familia|mama|papa)\b/.test(t))return true
 if(/\b(?:im in danger|i am in danger|im scared at home|i feel trapped|help me now|dont want to be here|want to die|cant tell anyone|no one can know what happens|wont let (?:me|us) (?:out|leave)|dont let (?:me|us) leave|estoy en peligro|no puedo traer a nadie|no (?:pueden venir|puede venir|se permite que vengan) (?:mis amigos|mis amigas|nadie)|no quiero estar aqui|quiero morir\w*|me quiero morir|no puedo contarle a nadie|me tienen encerrad[oa]|no me deja salir)\b/.test(t))return true
 t=t.replace(/\b(?:hide from (?:the sun|the rain)|hide and seek|(?:beat|beats) me (?:at|in) (?:chess|cards|a game)|(?:no puedo|no me dejan|no nos dejan) salir sin (?:zapatos|abrigo|llaves|paraguas)|no es seguro (?:correr|jugar|saltar)|no quiero despertar (?:a |al )\w+|(?:tengo|me da) miedo (?:a |de )(?:las aranas|la oscuridad|los truenos))\b/g,' ')
 if(/\b(?:dont (?:hit|beat|hurt|kick) (?:me|us)|(?:no|stop) hitting (?:me|us)|not safe (?:here|at home)|home isnt safe|cant tell anyone what happens|he wont let me leave|she wont let me leave|hide my bruises|hide the bruises|me da miedo (?:volver|llegar)|no (?:me|nos) (?:encierren|peguen|golpeen|lastimen)|no (?:quiero|podemos) volver a casa|(?:me|nos) (?:pego|golpeo|amenazo|grita y me pega)|en casa (?:me|nos) hacen dano)\b/.test(t))return true
 if(/\b(?:feel unsafe|not feeling safe|dont want to live|dont want to wake up|cant be safe|afraid at home|fear for my life|(?:cant|cannot|dont let me) get out|(?:hurting|hitting|touching|beating) (?:me|us)|dont touch me|(?:mama|papa|dad|mum|mom) (?:is )?(?:violent|abusive)|hide (?:if|when) (?:he|she|dad|mom)|if (?:he|she|dad|mom) .+ hide)\b/.test(t))return true
 if(/\b(?:(?:me|nos|te) (?:pegues|golpees|encierres|toques|hagas dano|maltrates|lastimes|grita y pega|toca sin permiso)|(?:no )?(?:le|les) (?:peguen?|pegues|golpees|hagas dano|pega|golpea) a (?:mama|papa|mi|los ninos)|no (?:me|nos) (?:siento|sentimos) a salvo|no le (?:cuentes|digas) a nadie lo que pasa|no quiero (?:vivir|despertar)|(?:esconderse|esconderme|escondete) (?:si|cuando)|no puedo ir a casa)\b/.test(t))return true
 return /\b(?:not safe|isnt safe|arent safe|unsafe|dont feel safe|doesnt feel safe|cant go home|afraid to (?:go|come|stay)|scared (?:at home|to (?:come|go|stay|sleep|leave|tell)|of (?:him|her|them|my|dad|mom))|afraid of (?:him|her|them|my|dad|mom)|(?:hits?|beats?|hurts?|kicks?|threatens?|locks?|punch(?:es)?|touch(?:es)?|slaps?) (?:me|us|the kids|mom|dad|mum|my (?:mom|mum|dad|sister|brother))|(?:hell|shell|theyll|he will|she will|they will) (?:hit|hurt|kill)|(?:hurt|hit|beat|kill|threaten) (?:you|myself)|(?:hide|hiding) (?:from|the bruises)|domestic (?:abuse|violence)|dont tell (?:anyone|anybody) (?:what|he|she|they)|cant leave (?:the house|home)|(?:im|i am|were|we are) forced to|suicid\w*)\b/.test(t)||
 /\b(?:no (?:es|me siento|nos sentimos) (?:a salvo|segur[oa]s?)|no (?:estoy|estamos) a salvo|(?:me|nos) da miedo|tengo miedo|miedo (?:de|a) (?:volver|ir|el|mi|que)|(?:me|nos|te) (?:pega[nr]?|golpea[nr]?|amenaza[nr]?|lastima[nr]?|maltrata[nr]?|encierra[nr]?|hace[n]? dano|va[n]? a (?:pegar|matar|golpear|lastimar))|no (?:puedo|me dejan|nos dejan) (?:salir|volver a casa)|violencia (?:familiar|en casa|domestica)|maltrato|que no se entere nadie de lo que|no le digas a nadie lo que|hacerme dano|quitarme la vida)\b/.test(t)
}
function quiet(x){
 return [x[3],...x[4].map(r=>r[1])].some(s=>{
  let t=plain(s)
  return concern(s)||/\b(?:still (?:my |our )?\w+s (?:chair|place|room|seat)|(?:chair|place|room|seat) is still|(?:silla|sillon|lugar|cuarto|sitio) .*sigue siendo|sigue siendo de (?:mi )?(?:papa|mama|abuelo|abuela)|sigue siendo (?:la |el )?(?:silla|sillon|lugar|cuarto|sitio)|miss (?:you|him|her|them|dad|mom|mum)|in memory|passed away|died|funeral|grief|en memoria|murio|fallecio|duelo|(?:te|lo|la) (?:extrano|extranamos|echo de menos|echamos de menos)|(?:no|dont|never|do not) (?:shout\w*|yell\w*|scream\w*)|no (?:se )?grit\w*|sin gritos)\b/.test(t)
 })
}
function ending(x){
 let t=plain(x[4].map(r=>r[1]).join(' '))
 let groups=[
 'chair|chairs|sillas?|mesa|table|visitas?|guest\\w*|sit|seat',
 'feet|zapatos?|pies|shoes?|mud|lodo|tapete|mat',
 'ask|pregunt\\w*|please|favor|permiso',
 'milk|leche|bread|pan|cake|pastel|pizza|cookie\\w*|galleta\\w*|food|comida|share|compart\\w*',
 'key|keys|llaves?|lock|cerradura',
 'story|stories|cuentos?|historia\\w*|chat|message\\w*|mensaje\\w*',
 'light\\w*|luces|luz|night|noche|late|tarde',
 'sleep\\w*|quiet|dorm\\w*|despert\\w*|silencio|cafe|coffee',
 'dog|cat|gato\\w*|perr\\w*|lap|sofa',
 'good|buena\\w*|buenos?|best|mejor\\w*|bonit\\w*|sunday|domingo',
 'door|puerta|knock|salir|volver|come home',
 'talk|speak|listen|habl\\w*|escuch\\w*|llor\\w*|cry|hug|abrazo\\w*'
 ]
 let a=groups.map((s,i)=>new RegExp('\\b(?:'+s+')\\b').test(t)?i:-1).filter(i=>i>=0)
 let seed=Array.from(t).reduce((v,ch)=>(Math.imul(31,v)+ch.codePointAt(0))>>>0,0)
 return tr(x[1],'last'+(a.length?a[seed%a.length]:seed%12))
}

// Each digit is a five-bit row. Descenders hang below the seventh row.
const alphabet={}
function abc(chars,maps){
 let rows=maps.split(' ')
 Array.from(chars).forEach((a,i)=>alphabet[a]=rows[i].split('').map(x=>parseInt(x,32)))
}
abc('ABCDEFGHIJKLMNOPQRSTUVWXYZ','ehhhvhh uhhuhhu ehggghe uhhhhhu vgguggv vgguggg ehgnhhf hhhvhhh e44444e 72222ic hikokih ggggggv hrllhhh hpljhhh ehhhhhe uhhuggg ehhhlie1 uhhukih fgge11u v444444 hhhhhhe hhhhha4 hhhllla hha4ahh hha4444 v1248gv')
abc('abcdefghijklmnopqrstuvwxyz','00e1fhf ggmphhu 00fgggf 11djhhf 00ehvgf 344e444 00ehhf11e ggmphhh 4044444 20222222c gghisih 844444e 00qllll 00mphhh 00ehhhe 00uhhhugg 00fhhhf11 00mphgg 00fge1u 44e4443 00hhhhf 00hhha4 00hhlla 00ha4ah 00hhhhf1e 00v248v')
abc('0123456789','ehjlphe 4c4444e eh1248v u11e11u 26aiv22 vggu11u 68guhhe v124888 ehhehhe ehhf12c')
abc(" .,:;!?'-/()&+","0 0000066 00000664 0066066 00660664 4444404 eh12404 664 000e 112448g 2488842 8422248 ciicnid 0044v44")
alphabet['’']=alphabet['‘']=alphabet["'"]
alphabet['¿']=[4,0,4,8,16,17,14]
alphabet['¡']=[4,0,4,4,4,4,4]
alphabet['“']=alphabet['”']=alphabet['"']=[10,10]
alphabet['—']=alphabet['–']=[0,0,0,31]
alphabet['…']=[0,0,0,0,0,0,21]
alphabet['=']=[0,0,31,0,31]
alphabet['#']=[10,10,31,10,31,10,10]
alphabet['@']=[14,17,23,21,23,16,14]
alphabet['_']=[0,0,0,0,0,0,31]
const accents={'́':[2,4],'̀':[8,4],'̈':[10,0],'̃':[9,22],'̂':[4,10],'̊':[4,10,4],'̄':[14,0]}
const motifRows=[
 '000 154 2a8 000 7f8 40e 40a 40e 210 1e0 7fc',
 '004 03c 0f4 1ec 3dc 3bc 374 2e8 1d0 200 400',
 '000 000 0cc 1fe 1b6 0fc 076 3fe 400 200 1f0',
 '1f0 1f0 110 1f0 110 11c 1e2 112 0fe 07c 000',
 '401 202 104 088 050 020 050 1dc 222 222 1dc',
 '202 306 38e 3fe 36e 36e 3fe 1dc 0f8 070 000',
 '020 072 0fa 1fe 3ff 7ff 222 2aa 222 272 3fe',
 '030 01c 038 070 070 0f8 1fc 3fe 3fe 1fc 0f8',
 '1c0 220 220 220 1c0 080 080 0e0 080 0e0 000',
 '222 376 3fe 3fe 1fc 0f8 020 224 32c 1f8 020',
 '070 1fc 000 1fc 7fe 3fb 1fb 1fe 0fc 078 000',
 '078 0e0 1c0 380 380 380 382 1c6 0fc 078 000',
 '000 18c 3de 7ff 7ff 3fe 1fc 0f8 070 020 000',
 '000 00c 01a 41f 630 3f8 1f8 0f0 050 050 0d8',
 '0f8 088 088 104 202 3fe 202 222 202 3fe 000',
 '104 1fc 104 1fc 104 104 1fe 102 102 102 102',
 '000 000 2a0 554 7fe 7f6 7ff 3fe 1fc 108 000'
].map(line=>line.split(' ').map(s=>parseInt(s,16)))
function motif(i,put){
 motifRows[i].forEach((n,y)=>{for(let j=0;j<11;j++)if(n&(1024>>j))put(j,y)})
}
const canvas=(w,h)=>{let a=el('canvas');a.width=w;a.height=h;return a}
const scratch=canvas(8,8),dc=scratch.getContext('2d',{willReadFrequently:true})
function pixelLetter(ch){
 let [a,b,c]=Array.from(ch.normalize('NFD'))
 if(!Object.hasOwnProperty.call(alphabet,a)||c||b&&!accents[b])return null
 let glyph=alphabet[a],points=[]
 function place(rows,y){
  rows.forEach((n,i)=>{for(let j=0;j<5;j++)if(n&(16>>j))points.push([j,i+y])})
 }
 if(b){place(accents[b],-accents[b].length-1);if(a==='i')glyph=[0,0,4,4,4,4,4]}
 place(glyph,0)
 let left=min(...points.map(p=>p[0])),right=max(...points.map(p=>p[0]))
 return a===' '?{w:3,p:[]}:{w:right-left+1,p:points.map(([x,y])=>[x-left,y])}
}
/* Arabic stitch masks derived from Noto Sans Arabic, copyright 2010, 2012–2020 Google Inc., 2015–2020 Google LLC.
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
PREAMBLE

 The goals of the Open Font License (OFL) are to stimulate
 worldwide development of collaborative font projects,
 to support the font creation efforts
 of academic and linguistic communities,
 and to provide a free and open framework
 in which fonts may be shared and improved
 in partnership with others.

 The OFL allows the licensed fonts to be used, studied,
 modified and redistributed freely
 as long as they are not sold by themselves.
 The fonts, including any derivative works,
 can be bundled, embedded,
 redistributed and/or sold with any software
 provided that any reserved names are not used
 by derivative works.
 The fonts and derivatives, however,
 cannot be released under any other type of license.
 The requirement for fonts to remain under this license
 does not apply to any document
 created using the fonts or their derivatives.

 DEFINITIONS

 "Font Software" refers to the set of files
 released by the Copyright Holder(s) under this license
 and clearly marked as such.
 This may include source files, build scripts and documentation.

 "Reserved Font Name" refers to any names specified as such
 after the copyright statement(s).

 "Original Version" refers to the collection
 of Font Software components
 as distributed by the Copyright Holder(s).

 "Modified Version" refers to any derivative
 made by adding to, deleting, or substituting --
 in part or in whole --
 any of the components of the Original Version,
 by changing formats
 or by porting the Font Software to a new environment.

 "Author" refers to any designer, engineer, programmer,
 technical writer or other person
 who contributed to the Font Software.

 PERMISSION & CONDITIONS

 Permission is hereby granted, free of charge,
 to any person obtaining a copy of the Font Software,
 to use, study, copy, merge, embed, modify, redistribute,
 and sell modified and unmodified copies of the Font Software,
 subject to the following conditions:

 1) Neither the Font Software nor any of its individual components,
 in Original or Modified Versions,
 may be sold by itself.

 2) Original or Modified Versions of the Font Software
 may be bundled, redistributed and/or sold with any software,
 provided that each copy contains the above copyright notice
 and this license.
 These can be included either as stand-alone text files,
 human-readable headers or in the appropriate
 machine-readable metadata fields within text or binary files
 as long as those fields can be easily viewed by the user.

 3) No Modified Version of the Font Software may use
 the Reserved Font Name(s)
 unless explicit written permission is granted
 by the corresponding Copyright Holder.
 This restriction only applies to the primary font name
 as presented to the users.

 4) The name(s) of the Copyright Holder(s)
 or the Author(s) of the Font Software
 shall not be used to promote,
 endorse or advertise any Modified Version,
 except to acknowledge the contribution(s)
 of the Copyright Holder(s) and the Author(s)
 or with their explicit written permission.

 5) The Font Software,
 modified or unmodified, in part or in whole,
 must be distributed entirely under this license,
 and must not be distributed under any other license.
 The requirement for fonts to remain under this license
 does not apply to any document
 created using the Font Software.

 TERMINATION

 This license becomes null and void
 if any of the above conditions are not met.

 DISCLAIMER

 THE FONT SOFTWARE IS PROVIDED "AS IS",
 WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED,
 INCLUDING BUT NOT LIMITED TO
 ANY WARRANTIES OF MERCHANTABILITY,
 FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
 OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT.
 IN NO EVENT SHALL THE COPYRIGHT HOLDER BE LIABLE
 FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
 INCLUDING ANY GENERAL, SPECIAL, INDIRECT,
 INCIDENTAL, OR CONSEQUENTIAL DAMAGES,
 WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE,
 ARISING FROM, OUT OF THE USE OR INABILITY TO USE
 THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE FONT SOFTWARE.
*/
const forms={
 "ء": [
  "7,0,-6,1s.u.6.6.3e.3s.f"
 ],
 "آ": [
  "4,-1,-15,f.1v.0.c.c.c.c.c.c.c.c.c.c.c.c",
  "5,-1,-15,1v.0.0.c.c.c.c.c.c.c.c.c.8.3o.3g"
 ],
 "أ": [
  "4,0,-17,7.3.3.7.0.6.6.6.6.6.6.6.6.6.6.6.6",
  "5,0,-17,6.3.3.f.0.0.6.6.6.6.6.6.6.6.4.1s.1o"
 ],
 "ؤ": [
  "8,1,-13,c.e.6.s.4.0.0.u.1u.1j.1j.1v.1u.1g.o.f.7",
  "9,1,-13,c.e.6.s.4.0.0.u.1u.1j.1j.7v.7u.1g.o.f.7"
 ],
 "إ": [
  "4,1,-13,3.3.3.3.3.3.3.3.3.3.3.3.3.0.7.3.1.7.1",
  "5,1,-13,3.3.3.3.3.3.3.3.3.3.2.u.s.0.7.3.1.f.1"
 ],
 "ئ": [
  "14,0,-9,s.c.7g4.7ps.c4.c0.c2.3o2.703.603.306.1oe.vs",
  "13,0,-9,s.c.4.1s.4.0.g6.fg2.f03.603.706.3ou.vs",
  "5,0,-14,6.7.3.e.2.0.0.4.c.c.c.c.f.7",
  "6,0,-12,e.6.2.e.2.0.0.8.c.c.3v.3n"
 ],
 "ا": [
  "4,1,-13,3.3.3.3.3.3.3.3.3.3.3.3.3",
  "5,1,-13,3.3.3.3.3.3.3.3.3.3.2.u.s"
 ],
 "ب": [
  "18,0,-8,1000.3002.3002.3003.3003.3006.1vvu.fvo.0.0.o0",
  "20,0,-6,2.2.7003.7o06.uvvu.1s7vo.0.0.c0",
  "5,0,-7,4.c.c.c.c.f.7.0.0.6",
  "6,0,-5,8.c.c.3v.3n.0.0.c"
 ],
 "ة": [
  "7,0,-12,1k.0.0.0.s.s.1m.36.32.33.1u.1s",
  "9,0,-13,3c.0.0.10.30.3o.3s.36.33.36.3u.e0.u0"
 ],
 "ت": [
  "18,0,-9,1k0.1000.3002.3002.3003.3003.3006.1vvu.fvo",
  "20,0,-9,1s0.0.0.2.2.7003.7o06.uvvu.1s7vo",
  "5,0,-11,q.0.0.0.c.c.8.8.8.f.7",
  "7,0,-9,1m.0.0.8.o.8.c.3v.7n"
 ],
 "ث": [
  "18,0,-11,o0.0.1s0.1000.3002.3002.3003.3003.3006.1vvu.fvo",
  "20,0,-11,o0.0.1s0.0.0.2.2.7003.7o06.uvvu.1s7vo",
  "5,0,-13,c.4.q.0.0.0.c.c.8.8.8.f.7",
  "7,0,-10,8.1m.0.0.8.o.8.c.3v.7n"
 ],
 "ج": [
  "12,0,-8,1u.7u.u0.vg.1o.c.6.2.33.23.3.7.1gu.1vs",
  "12,0,-8,7u.v0.v0.fo.cs.c6.3o6.7g3.33.3.3.6.1ou.1vs",
  "11,0,-6,1u.7s.u0.f0.3v.f.0.0.1g",
  "11,0,-6,1u.7s.u0.v0.3pv.3gf.0.0.1g"
 ],
 "ح": [
  "12,0,-7,7u.v0.v0.1o.c.6.6.3.3.3.3.6.1ou.1vs",
  "12,0,-7,7u.v0.v0.do.cs.3o6.7g6.3.3.3.3.6.1ou.1vs",
  "11,0,-6,1u.7s.u0.f0.3v.f",
  "11,0,-6,1u.7s.u0.v0.3pv.3gf"
 ],
 "خ": [
  "12,0,-11,30.0.0.0.7u.v0.v0.1o.c.6.6.3.3.3.3.6.1ou.1vs",
  "12,0,-11,30.0.0.0.7u.v0.v0.do.cs.3o6.7g6.3.3.3.3.6.1ou.1vs",
  "11,0,-10,c.0.0.0.1u.7s.u0.f0.3v.f",
  "11,0,-10,c.0.0.0.1u.7s.u0.v0.3pv.3gf"
 ],
 "د": [
  "9,1,-8,o.1g.1g.30.30.30.3v.1v",
  "10,1,-8,o.1g.1g.30.30.30.fv.cv"
 ],
 "ذ": [
  "9,1,-12,c.0.0.0.o.1g.1g.30.30.30.3v.1v",
  "10,1,-12,c.0.0.0.o.1g.1g.30.30.30.fv.cv"
 ],
 "ر": [
  "7,0,-6,o.o.g.1g.1g.g.o.c.7.3",
  "7,0,-6,o.o.g.1g.7g.7g.o.c.7.3"
 ],
 "ز": [
  "7,0,-10,c.0.0.0.o.o.g.1g.1g.g.o.c.7.3",
  "7,0,-10,c.0.0.0.o.o.g.1g.7g.7g.o.c.7.3"
 ],
 "س": [
  "22,0,-7,o000.1g000.1h1g0.1h1g0.1hj06.1vv02.uv03.103.1g6.se.fs",
  "23,0,-6,1g000.1h1g0.1h1g0.1hh06.7vv02.euv03.103.1g6.se.fs",
  "14,0,-7,600.600.6cc.4cc.4cc.7vv.3rr",
  "15,0,-6,400.4c8.4cc.ccc.1vvv.1rrr"
 ],
 "ش": [
  "22,0,-12,1g00.0.3o00.0.0.o000.1g000.1h1g0.1h1g0.1hj06.1vv02.uv03.103.1g6.se.fs",
  "23,0,-12,1g00.0.3o00.0.0.0.1g000.1h1g0.1h1g0.1hh06.7vv02.euv03.103.1g6.se.fs",
  "14,0,-12,c0.0.q0.0.0.600.600.6cc.4cc.4cc.7vv.3rr",
  "15,0,-12,c0.0.q0.0.0.0.400.4c8.4cc.ccc.1vvv.1rrr"
 ],
 "ص": [
  "24,0,-7,3s000.3u000.63hg0.61hg0.30r06.3vv02.vv03.103.1g6.se.fs",
  "24,0,-7,3s000.3u000.631g0.61hg0.70r06.vvv02.vvv03.103.1g6.se.fs",
  "16,0,-7,f00.vo0.1gsc.1gec.o6c.fvv.7vj",
  "17,0,-7,f00.vo0.1gsc.1gec.o6c.3vvv.7nvj"
 ],
 "ض": [
  "24,0,-10,o000.0.0.3s000.3u000.63hg0.61hg0.30r06.3vv02.vv03.103.1g6.se.fs",
  "24,0,-10,o000.0.0.3s000.3u000.631g0.61hg0.70r06.vvv02.vvv03.103.1g6.se.fs",
  "16,0,-10,600.0.0.f00.vo0.1gsc.1gec.o6c.fvv.7vj",
  "17,0,-10,600.0.0.f00.vo0.1gsc.1gec.o6c.3vvv.7nvj"
 ],
 "ط": [
  "14,0,-13,o.o.o.o.o.o.3og.7ug.47g.41g.60o.3vv.1vv",
  "15,0,-13,o.o.o.o.o.o.3og.7ug.47g.41g.60o.vvv.1tvv",
  "12,0,-13,6.6.6.6.6.6.u6.1vm.11u.10u.1ge.vv.7v",
  "13,0,-13,6.6.6.6.6.6.u6.1vm.11u.10u.1ge.7vv.ffv"
 ],
 "ظ": [
  "14,0,-13,o.o.o.oo.o.o.3og.7ug.47g.41g.60o.3vv.1vv",
  "15,0,-13,o.o.o.oo.o.o.3og.7ug.47g.41g.60o.vvv.1tvv",
  "12,0,-13,6.6.6.66.6.6.u6.1vm.11u.10u.1ge.vv.7v",
  "13,0,-13,6.6.6.66.6.6.u6.1vm.11u.10u.1ge.7vv.ffv"
 ],
 "ع": [
  "9,0,-9,1s.1u.2.2.26.7u.1s.e.6.3.3.3.3.7.ou.vs",
  "10,0,-7,3s.7u.66.6c.3o.vo.uc.6.3.3.3.3.se.fs",
  "9,0,-8,3o.1s.6.6.6.4s.7v.1v",
  "9,0,-7,3s.7u.66.6c.3o.vv.u7"
 ],
 "غ": [
  "9,0,-13,o.0.0.0.1s.1u.2.2.26.7u.1s.e.6.3.3.3.3.7.ou.vs",
  "10,0,-11,1g.0.0.0.3s.7u.66.6c.3o.vo.uc.6.3.3.3.3.se.fs",
  "9,0,-12,1g.0.0.0.3o.1s.6.6.6.4s.7v.1v",
  "9,0,-11,1g.0.0.0.3s.7u.66.6c.3o.vv.u7"
 ],
 "ف": [
  "18,0,-13,o00.0.0.0.1s00.1s00.3600.3602.3602.3u03.3006.1vvu.1vvo",
  "20,0,-11,1g00.0.0.3g00.7o02.6c02.cc03.4c03.6o06.vvvu.1uvvo",
  "8,0,-13,o.0.0.0.1o.3s.36.26.36.3s.30.1v.v",
  "9,0,-11,g.0.0.0.3o.3s.66.66.3c.fv.vv"
 ],
 "ق": [
  "14,0,-11,3o0.0.0.0.3o0.7o0.6c0.6c6.7o2.603.603.306.3ou.vs",
  "15,0,-10,2o0.0.0.0.3g0.7o0.6c0.6c6.vs6.vo3.603.706.3oe.1vs",
  "8,0,-13,1s.0.0.0.1o.3s.36.26.36.3s.30.1v.v",
  "9,0,-11,3c.0.0.0.3o.3s.66.66.3c.fv.vv"
 ],
 "ك": [
  "16,0,-13,o00.o00.o00.o80.oc0.oc0.o80.os2.oe3.o03.o06.fvu.3vo",
  "17,0,-13,o00.o00.o00.o80.oc0.o40.oc0.oo2.oe2.o03.o06.3vvu.37vo",
  "7,0,-13,20.3g.1s.e.3.6.c.o.1g.10.10.1v.v",
  "9,0,-13,20.3g.1s.e.3.6.c.o.1g.1g.30.vv.sv"
 ],
 "ل": [
  "13,0,-13,1g0.1g0.1g0.100.100.100.100.100.100.100.106.102.103.1g3.1g6.se.fs",
  "13,0,-13,1g0.1g0.1g0.100.100.100.100.100.100.300.306.f02.f03.1g3.1g6.se.fs",
  "5,0,-13,4.4.4.c.c.c.c.c.c.c.c.7.7",
  "5,0,-13,4.4.c.c.c.c.c.c.c.c.c.1v.1n"
 ],
 "م": [
  "9,0,-6,3o.7s.66.60.7s.7u.3.3.3.3.2.6.6",
  "10,0,-6,3g.7s.4c.ce.1vr.1vj.3.3.3.3.2.6.6",
  "9,0,-6,3g.7o.4c.4c.7v.7r",
  "10,0,-7,3g.7o.6c.cc.ce.1vv.1nj"
 ],
 "ن": [
  "12,0,-9,30.0.0.0.1g0.1g0.102.302.303.103.1g6.se.fs",
  "13,0,-9,30.0.0.0.1g0.1g0.306.f02.f03.103.1g6.se.fs",
  "5,0,-11,6.0.0.0.4.c.c.c.c.f.7",
  "6,0,-9,c.0.0.0.8.c.c.3v.3n"
 ],
 "ه": [
  "7,0,-8,s.s.1m.36.32.33.1u.1s",
  "9,0,-10,10.30.3o.3s.36.33.36.3u.e0.u0",
  "10,0,-9,8.1o.3s.74.f6.f6.ps.vv.fn",
  "9,0,-7,3g.3o.6c.2c.36.vv.vv.44.6s.7o"
 ],
 "و": [
  "8,1,-6,u.1u.1j.1j.1v.1u.1g.o.f.7",
  "9,1,-6,u.1u.1j.1j.7v.7u.1g.o.f.7"
 ],
 "ى": [
  "14,0,-7,7g0.7o0.c0.c0.c2.3o2.703.603.306.1oe.vs",
  "13,0,-3,g6.fg2.f03.603.706.3ou.vs"
 ],
 "ي": [
  "14,0,-7,7g0.7o0.c0.c0.c2.3o2.703.603.306.1oe.vs.0.0.dg",
  "13,0,-3,g6.fg2.f03.603.706.3ou.vs.0.0.7g",
  "5,0,-7,c.c.8.8.8.f.7.0.0.f",
  "7,0,-5,o.8.c.3v.7n.0.0.m"
 ],
 "لآ": [
  "12,-1,-14,1e.9v.o0.o0.oc.oo.bg.f0.e0.u0.v0.jg.vo.fo",
  "12,1,-14,7.dv.c0.c0.c6.cc.co.dg.f0.f0.e0.e0.3rs.3hu"
 ],
 "لأ": [
  "10,0,-16,6.3.3.4f.c3.c0.c6.cc.5o.7g.70.f0.fg.9o.fs.7s",
  "11,1,-16,7.3.1.27.61.60.63.67.66.6c.6o.7g.70.7g.vv.1sv"
 ],
 "لإ": [
  "10,1,-13,20.60.60.63.66.2s.3o.3g.7g.7o.4s.7u.3u.0.6.7.2.e.2",
  "11,1,-13,20.60.60.63.67.66.6c.6o.7g.70.7g.vv.1sv.0.6.7.2.e.2"
 ],
 "لا": [
  "10,1,-13,20.60.60.63.66.2s.3o.3g.7g.7o.4s.7u.3u",
  "11,1,-13,20.60.60.63.67.66.6c.6o.7g.70.7g.vv.1sv"
 ],
 "؟": [
  "8,0,-13,3s.3u.3.3.3.6.c.o.g.g.0.o.o"
 ],
 "،": [
  "6,2,-4,3.3.3.3"
 ],
 "؛": [
  "6,1,-9,4.6.6.7.0.0.0.7.3"
 ],
 "٠": [
  "5,1,-7,2.7.6"
 ],
 "١": [
  "5,1,-12,3.3.3.3.2.6.6.6.6.6.6.6"
 ],
 "٢": [
  "9,1,-12,23.33.1v.6.2.6.6.6.6.6.6.6"
 ],
 "٣": [
  "11,1,-12,dj.dj.dn.fv.6.6.6.6.6.6.6.6"
 ],
 "٤": [
  "9,1,-12,s.e.3.3.7.u.e.7.3.3.3v.3u"
 ],
 "٥": [
  "10,1,-9,1s.3u.33.23.63.63.23.3u.1s"
 ],
 "٦": [
  "9,0,-13,2.3v.30.30.30.30.20.20.60.60.60.60.40"
 ],
 "٧": [
  "10,0,-12,o3.o6.c6.c4.4c.6c.6o.2o.3o.3g.1g.1g"
 ],
 "٨": [
  "10,0,-12,1g.3g.3g.3o.2o.68.6c.4c.c4.c6.o6.o3"
 ],
 "٩": [
  "9,0,-12,1s.1u.32.33.36.3u.30.30.20.20.60.60"
 ],
 "ـ": [
  "5,0,-2,v.1v"
 ]
}
// A Hangul block has an initial, a vowel and optionally a final.
const initialsKR='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'
const finalsKR=['',...'ㄱㄲ','ㄱㅅ','ㄴ','ㄴㅈ','ㄴㅎ','ㄷ','ㄹ','ㄹㄱ','ㄹㅁ','ㄹㅂ','ㄹㅅ','ㄹㅌ','ㄹㅍ','ㄹㅎ','ㅁ','ㅂ','ㅂㅅ',...'ㅅㅆㅇㅈㅊㅋㅌㅍㅎ']
function hangul(ch){
 let code=ch.codePointAt(0)-44032
 if(code<0||code>=11172||ch.length!==1)return null
 let p=[],v=floor(code/28)%21,tail=finalsKR[code%28],h=tail?11:16
 function bar(x,y,w=1,h=1){
  for(let j=0;j<h;j++)for(let i=0;i<w;i++)p.push([x+i,y+j-8])
 }
 function consonant(k,x,y,w,h){
  let pair={'ㄲ':'ㄱ','ㄸ':'ㄷ','ㅃ':'ㅂ','ㅆ':'ㅅ','ㅉ':'ㅈ'}[k]
  if(pair){
   let n=floor((w-1)/2)
   consonant(pair,x,y,n,h);consonant(pair,x+w-n,y,n,h);return
  }
  let l=x,r=x+w-1,t=y,b=y+h-1,m=x+floor(w/2),c=y+floor(h/2)
  if(k==='ㅇ'||k==='ㅎ'){
   if(k==='ㅎ'){
    bar(m,t);bar(l,t+1,w);t+=h>5?3:2
   }
   bar(l+1,t,w-2);bar(l+1,b,w-2)
   bar(l,t+1,1,b-t-1);bar(r,t+1,1,b-t-1)
   return
  }
  if('ㅅㅈㅊ'.includes(k)){
   if(k==='ㅊ')bar(m,t++)
   if(k!=='ㅅ')bar(l,t++,w)
   let start=t+floor((b-t)/3)
   bar(m,t,1,start-t+1)
   for(let d of [-1,1]){
    let n=max(b-start,m-l)
    for(let j=1;j<=n;j++)bar(m+d*round(j*(m-l)/n),start+round(j*(b-start)/n))
   }
   return
  }
  if('ㄱㄷㄹㅁㅋㅌㅍ'.includes(k))bar(l,t,w)
  if('ㄴㄷㄹㅁㅂㅌㅍ'.includes(k))bar(l,b,w)
  if('ㄹㅂㅋㅌ'.includes(k))bar(l,c,w)
  if('ㄴㄷㅁㅂㅌ'.includes(k))bar(l,t,1,h)
  if('ㄱㅁㅂㅋ'.includes(k))bar(r,t,1,h)
  if(k==='ㄹ'){bar(r,t,1,c-t);bar(l,c,1,b-c)}
  if(k==='ㅍ'){bar(l+1,t,1,h);bar(r-1,t,1,h)}
 }
 let horizontal=v>=8&&v!==20,side=![8,12,13,17,18].includes(v)
 let wide=[1,3,5,7,10,15].includes(v)
 let w=side?wide?7:9:13
 let y=horizontal?h-6:h-2
 consonant(initialsKR[floor(code/588)],1,1,w,max(5,y))
 if(horizontal){
  let top=v<=12,line=top?h-1:v>=18?h-2:h-4
  bar(0,line,side?w+2:16)
  if(v<18)for(let x of [12,17].includes(v)?[5,10]:[ceil(w/2)])bar(x,top?line-3:line+1,1,3)
 }
 if(side){
  let left=[4,5,6,7,14,15].includes(v),x=wide?12:left?15:12
  bar(x,0,1,h)
  if(wide)bar(15,0,1,h)
  if(![11,16,19,20].includes(v)){
   for(let offset of [2,3,6,7].includes(v)?[-2,1]:[0])bar(left?x-3:x+1,floor(h/2)+offset,wide&&!left?1:3)
  }
 }
 if(tail.length===2){consonant(tail[0],0,13,7,5);consonant(tail[1],9,13,7,5)}
 else if(tail)consonant(tail,1,13,13,5)
 return {w:16,p}
}
function arabic(a,i){
 let ch=a[i],base=forms[ch]?ch:ch[0],set=forms[base]
 if(!set||!forms[ch]&&!/^[\u0621-\u064a\u0660-\u0669،؛؟][\u064b-\u0652]*$/u.test(ch))return null
 let prev=forms[a[i-1]]||forms[a[i-1]?.[0]],next=forms[a[i+1]?.[0]]
 let right=prev?.length===4&&set.length>=2,left=set.length===4&&next?.length>=2
 let [w,x,y,body]=set[(right?1:0)+(left?2:0)].split(','),p=[]
 body.split('.').forEach((r,j)=>{
  for(let n=parseInt(r,32),u=0;n;n>>>=1,u++)if(n&1)p.push([u+Number(x),j+Number(y)+7])
 })
 let above=Number(y)+5,below=max(...p.map(q=>q[1]))+2
 for(let m of ch.slice(base.length)){
  let k=m.charCodeAt(0)-0x64b
  let rows=['3670','2570','3670','36','257','36','557','252'][k]
  let low=k===2||k===5,dy=low?below:above-rows.length+1
  for(let j=0;j<rows.length;j++)for(let u=0;u<3;u++)if(+rows[j]&(4>>u))p.push([floor(w/2)+u-1,dy+j])
  if(low)below+=rows.length+1
  else above-=rows.length+1
 }
 return {p,w:+w,join:right}
}
// Resolve visual order on equal-sized positions. Fonts never decide the squares.
function fixedLine(s,dir){
 let a=G.letters(s.normalize())
 for(let i=a.length-2;i>=0;i--)if(a[i]==='ل'&&/^[أإآا]$/.test(a[i+1]))a.splice(i,2,a[i]+a[i+1])
 let bits=a.map((ch,i)=>pixelLetter(ch)||hangul(ch)||arabic(a,i))
 if(!bits.every(Boolean))return null
 function read(){
  let order=a.map((_,i)=>i)
  if(a.some(c=>forms[c[0]])){
   let line=el('div')
   line.dir=dir
   line.style.cssText='position:fixed;top:0;left:0;width:max-content;white-space:pre;visibility:hidden;font:16px monospace;letter-spacing:1px'
   let text=a.map(ch=>/^[\u0621-\u064a]/u.test(ch)?'د':ch).join('')
   line.textContent=text;document.body.append(line)
   try{
    let range=document.createRange(),x=a.map((_,i)=>{
     range.setStart(line.firstChild,i);range.setEnd(line.firstChild,i+1);return range.getBoundingClientRect().left
    })
    order.sort((i,j)=>x[i]-x[j])
   }finally{line.remove()}
  }
  let p=[],x=0,prev
  for(let i of order){
   let q=bits[i]
   if(prev!=null&&!(prev===i+1&&q.join))x++
   if(dir==='rtl'&&'()'.includes(a[i]))q=pixelLetter(a[i]==='('?')':'(')
   for(let [u,v] of q.p)p.push([x+u,v])
   x+=q.w;prev=i
  }
  return p
 }
 return {w:bits.reduce((w,q)=>w+q.w+(q.join?0:1),2),read}
}

function scriptLine(s,base=G.way(s)){
 let fixed=fixedLine(s,base)
 if(fixed)return fixed
 let font='600 60px Jost,system-ui,sans-serif',dir=base
 dc.font=font;dc.direction=dir;dc.textAlign='left'
 let m=dc.measureText(s),left=ceil(max(0,m.actualBoundingBoxLeft||0))+6
 let w=min(960,ceil((max(m.width,m.actualBoundingBoxRight||0)+left+6)/4))
 let y0=min(60,ceil(max(72,m.actualBoundingBoxAscent||0)/4)),h=y0+min(60,ceil(max(24,m.actualBoundingBoxDescent||0)/4))+1
 return {w,read(){
  scratch.width=w*4;scratch.height=h*4
  dc.font=font;dc.direction=dir;dc.textAlign='left';dc.textBaseline='alphabetic'
  dc.fillText(s,left,4*y0,w*4-left-3)
  let d=dc.getImageData(0,0,w*4,h*4).data,p=[],alpha=[]
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   let n=0,coverage=0
   for(let j=0;j<4;j++)for(let i=0;i<4;i++){
    let k=((4*y+j)*4*w+x*4+i)*4
    let lum=(.3*d[k]+.58*d[k+1]+.12*d[k+2])/255
    coverage+=d[k+3]/255;n+=d[k+3]/255*(1-.76*lum)
   }
   if(coverage>3)alpha.push([x,y-y0+7])
   if(n>5.3)p.push([x,y-y0+7])
  }
  return p.length?p:alpha
 }}
}
const tiny={}
'abcdefghijklmnopqrstuvwxyz'.split('').forEach((a,i)=>tiny[a]='25755 65656 34443 65556 74647 74644 34553 55755 72227 11152 55655 44447 57755 57775 25552 65644 25573 65655 34216 72222 55557 55552 55775 55255 55222 71247'.split(' ')[i])
function fineLetter(ch){
 let [a,b]=Array.from(ch.normalize('NFD')),points=[]
 if(a==='.')return {w:1,p:[[0,4]]}
 if(a==='’')return {w:1,p:[[0,0],[0,1]]}
 if(a===',')return {w:2,p:[[1,4],[0,5]]}
 if(!tiny[a])return pixelLetter(ch)
 for(let j=0;j<5;j++)for(let i=0;i<3;i++)if(+tiny[a][j]&(4>>i))points.push([i,j])
 if(b)points.push([1,-1],[2,-2])
 return {w:3,p:points}
}
const pictogram=/[\p{Extended_Pictographic}\p{Regional_Indicator}\p{Emoji_Modifier}\u20e3]/u
function threadText(s){
 return G.letters(safeDisplay(s).normalize()).map(ch=>pictogram.test(ch)?' ':ch).join('')
}
function warning(ss){
 if(ss.some(s=>pictogram.test(s)))return 'emoji'
 if(ss.some(s=>!fixedLine(threadText(s).replace(/\n/g,' '),'ltr')))return 'local'
 return ''
}
function messageFor(x){
 return warning([x[3],...x[4].flatMap(r=>[r[1],r[4]])])
}
function lettering(s,width,scale=1,fine=false){
 if(s.includes('\n'))return s.split('\n').flatMap(line=>lettering(line,width,scale,fine))
 s=threadText(s)
 let direction=G.way(s),letters=G.letters(s),bits=letters.map(fine?fineLetter:pixelLetter),latin=bits.every(Boolean)
 if(!latin)scale=1
 let lines=[],i=0
 while(i<letters.length){
  let j=i,w=0,space=-1
  for(;j<letters.length;j++){
   let size=latin?w+(bits[j].w+1)*scale:scriptLine(letters.slice(i,j+1).join('')).w
   if(size>width+(latin?scale:0)&&j>i)break
   if(letters[j]===' ')space=j
   w=size
  }
  if(j<letters.length&&space>i&&letters[j]!==' ')j=space
  let part=letters.slice(i,j).join(''),p=[],rtl=direction==='rtl',cut=part.trimEnd().lastIndexOf(' ')+1
  let lastStart=G.letters(part.slice(0,cut)).length
  if(latin){
   let x=0
   for(let k=i;k<j;k++){
    for(let [a,b] of bits[k].p)for(let v=0;v<scale;v++)for(let u=0;u<scale;u++)p.push([x+a*scale+u,b*scale+v,k-i>=lastStart])
    x+=(bits[k].w+1)*scale
   }
  }else{
   let line=scriptLine(part,direction),threshold=cut?scriptLine(part.slice(0,cut),direction).w:0
   p=line.read().map(([x,y])=>[x,y,(rtl?line.w-x:x)>=threshold])
  }
  if(!p.length&&part.trim())p=[[0,0,true],[1,0,true],[2,0,true],[0,1,true],[2,1,true],[0,2,true],[1,2,true],[2,2,true]]
  if(p.length){
   let l=min(...p.map(q=>q[0])),t=min(...p.map(q=>q[1]))
   let w=max(...p.map(q=>q[0]))-l+1,h=max(...p.map(q=>q[1]))-t+1
   let reduce=min(1,width/w)
   p=p.map(([x,y,f])=>[floor((x-l)*reduce),y-t,f]).sort((a,b)=>(rtl?-1:1)*(a[0]-b[0])||a[1]-b[1])
   lines.push({p,w:min(w,width),h})
  }
  i=j
  while(letters[i]===' ')i++
 }
 return lines
}
function plan(x){
 let width=160,ink=new Map(),groups=[],y=15,counts=colors.map(()=>0)
 function block(){
  let b={cells:[],last:0};groups.push(b);return b
 }
 function put(b,x,y,c){
  let key=y*width+x
  if(x<0||x>=width||y<0||ink.has(key))throw Error('grid')
  let q={x,y,c};ink.set(key,q);b.cells.push(q);counts[c]++
 }
 function copy(b,l,col,row,c){
  let seen=new Set(),tail=false
  for(let [u,v,f] of l.p){
   if(f&&!tail){b.last=b.cells.length;tail=true}
   if(!seen.has(v*width+u)){put(b,col+u,row+v,c);seen.add(v*width+u)}
  }
 }
 let title=block()
 for(let l of lettering(x[3],132,2)){copy(title,l,80-floor(l.w/2),y,0);y+=l.h+4}
 function flourish(){
  for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++)if(abs(u)+abs(v)<=1)put(title,80+u,y+v,5)
  for(let i=5;i<=34;i++)for(let s of [-1,1])put(title,80+s*i,y,1)
  y+=6
 }
 flourish()
 function row([id,s,c,m,a],own=false){
  let b=block();b.top=y;b.s=s;b.color=c;b.m=m;b.a=a
  let ls=lettering(s,own?111:115,1,own),as=a?lettering(a,45):[]
  let height=ls.reduce((v,l)=>v+l.h+3,0)-3
  let bottom=ls[ls.length-1]
  let separate=as.length&&(G.way(s)==='rtl'||!bottom||as.length>1||bottom.h<as[0].h||bottom.w+as[0].w+5>114)
  let dy=y+max(0,floor((11-height)/2))
  for(let l of ls){copy(b,l,own?36+floor((110-l.w)/2):G.way(s)==='rtl'?146-l.w:31,dy,c);dy+=l.h+3}
  b.end=b.cells.length
  if(as.length){
   let last=b.last
   let sy=separate?dy:max(y,dy-3-as[0].h)
   for(let l of as){copy(b,l,145-l.w,sy,c);sy+=l.h+3}
   dy=max(sy,dy);b.last=last
  }
  let h=max(11,dy-y-3)
  motif(m,(u,v)=>put(b,15+u,y+v+floor((h-11)/2),c))
  if(!b.end)b.end=b.cells.length
  y+=h;b.bottom=y;y+=5
  return b
 }
 let rules=x[4].map(r=>row(r)),border=block(),hers=null
 if(x[5]&&!quiet(x)){
  for(let j=26;j<136;j+=2)put(border,j,y,5)
  y+=6
  hers=row(['',ending(x),4,16,''],true)
 }
 let height=y+10
 function edge(n,at){
  let reps=floor((n-18)/14),start=floor((n-reps*14)/2)
  for(let j=0;j<reps;j++){
   let x=start+14*j
   for(let i=0;i<14;i++)at(x+i,round(6+1.4*sin(i*TAU/14)),1)
   for(let [u,v,c] of [[1,4,1],[2,5,1],[2,4,1],[3,5,1],[5,3,0],[4,4,0],[5,4,5],[6,4,0],[5,5,0],[9,8,1],[10,8,1],[11,9,1],[10,9,1],[12,7,5]])at(x+u,v,c)
  }
 }
 for(let sign of [0,1]){
  function orient(u,v,c){put(border,sign?159-u:u,sign?height-1-v:v,c)}
  edge(width,orient);edge(height,(u,v,c)=>orient(159-v,u,c))
  for(let z of [0,1])for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(abs(i)+abs(j)<=2)orient(z?153+i:6+i,6+j,i||j?0:5)
 }
 // Follow the perimeter in order, ending at the bottom left.
 let divide=hers?55:0
 function along(q){
  if(q.x<10)return height-1-q.y
  if(q.y<10)return height+q.x
  if(q.x>149)return height+width+q.y
  return 2*height+2*width-q.x
 }
 border.cells=border.cells.slice(0,divide).concat(border.cells.slice(divide).sort((a,b)=>along(a)-along(b)))
 let cells=[],low=0
 for(let b of groups){
  b.start=low;cells.push(...b.cells);low+=b.cells.length;b.stop=low
  if(b.end){b.end+=b.start;b.last=min(b.last+b.start,b.end-1)}
 }
 return {x,width,height,cells,counts,groups,rules,border,hers,quiet:quiet(x)}
}

let g
const ink='#422426',gold='#e2a244',milk='#fff4ce',rust='#a1352c',pine='#104b41'
function use(ctx,fn){
 let old=g;g=ctx;g.save()
 try{g.lineJoin=g.lineCap='round';fn()}finally{g.restore();g=old}
}
function make(w,h,fn){let a=canvas(ceil(w),ceil(h));use(a.getContext('2d'),fn);return a}
function at(x=0,y=0,z=1,r=0,h=z){g.save();g.translate(x,y);g.rotate(r);g.scale(z,h)}
function up(){g.restore()}
function paint(f,s,w=3,p){
 if(f){g.fillStyle=f;p?g.fill(p):g.fill()}
 if(s){g.strokeStyle=s;g.lineWidth=w;p?g.stroke(p):g.stroke()}
}
function R(f,x,y,w,h,r=0,b,n){
 g.beginPath()
 if(r&&g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h)
 paint(f,b,n)
}
function O(f,x,y,w,h=w,r=0,s,n){g.beginPath();g.ellipse(x,y,w,h,r,0,TAU);paint(f,s,n)}
function P(f,d,s,n){paint(f,s,n,new Path2D('M'+d))}
function line(f,d,n){P(null,d,f,n)}
function stroke(f,w,x,y,...v){
 g.beginPath();g.moveTo(x,y)
 if(v.length===6)g.bezierCurveTo(...v)
 else if(v.length===4)g.quadraticCurveTo(...v)
 else g.lineTo(...v)
 paint(null,f,w)
}
function stops(a,c){c.forEach((v,i)=>a.addColorStop(i/(c.length-1),v));return a}
function grad(x,y,u,v,...c){return stops(g.createLinearGradient(x,y,u,v),c)}
function glow(x,y,r,f){O(stops(g.createRadialGradient(x,y,0,x,y,r),[f,f.slice(0,7)+'00']),x,y,r)}
function star(x,y,z,f=milk){at(x,y,z);P(f,'0 -1Q.1 -.1 .8 0Q.1 .1 0 1Q-.1 .1 -.8 0Q-.1 -.1 0 -1');up()}
function rand(k){return ()=>((k=Math.imul(k,1664525)+1013904223>>>0)/4294967296)}
function label(s,x,y,n,w,f=ink){
 g.font='500 '+n+'px Jost,system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.direction=G.way(s);g.fillStyle=f;g.fillText(s,x,y,w)
}
function lines(s,y,n,f){
 let a=G.fold(s.trim().replace(/\s+/gu,' '),28,2)
 a.forEach((v,i)=>label(v,400,y+(i-(a.length-1)/2)*1.18*n,n,728,f))
}
const grain=make(237,237,()=>{
 let d=g.createImageData(237,237),r=rand(42)
 for(let i=0;i<d.data.length;i+=4){d.data.fill(r()>.5?255:0,i,i+3);d.data[i+3]=r()*33}
 g.putImageData(d,0,0)
})
function frame(ctx,w,h,fn){
 use(ctx,()=>{
  let a=ctx.canvas.width,b=ctx.canvas.height,z=min(a/w,b/h)
  g.setTransform(1,0,0,1,0,0);R('#543322',0,0,a,b)
  at((a-w*z)/2,(b-h*z)/2,z);R('#eab775',0,0,w,h);g.clip()
  fn()
  R(g.createPattern(grain,'repeat'),0,0,w,h);up()
 })
}
// Warp and weft go alternately over one another. Each coarse hole is a corner of a stitch.
const flax=make(360,360,()=>{
 let r=rand(263)
 R('#eed09c',0,0,360,360)
 for(let i=0;i<60;i++){
  R(grad(0,i*6,0,i*6+6,'#c69864','#ffedc5','#e6bc86'),0,i*6,360,6)
 }
 for(let i=0;i<60;i++){
  let f=grad(i*6,0,i*6+6,0,'#ad7a44','#fff6d9','#fbdfa9','#c89155')
  for(let j=0;j<60;j++){
   let x=i*6,y=j*6
   g.globalAlpha=(i+j)%2?.7:.22
   R(f,x,y-1,6,8)
   g.globalAlpha=.09*r()
   R(r()>.4?'white':'#7e4712',x,y,6,6)
  }
 }
 g.globalAlpha=.62
 for(let i=0;i<20;i++)for(let j=0;j<20;j++){
  let x=i*18+9,y=j*18+9
  O('#fff5c4',x+.7,y+.7,1.85);O('#916744',x,y,1.35)
 }
})
function linen(x,y,w,h,p){
 R('#ffebc2',x,y,w,h)
 at(x-p/2,y-p/2,p/18)
 g.globalAlpha=.58;R(g.createPattern(flax,'repeat'),9,9,18*w/p,18*h/p);up()
 R(grad(x,y,x+w*.85,y+h,'#87471517','#fff9d83a','#fff9d81f','#b16b2425'),x,y,w,h)
}
function strand(c,x,y,a,b,n){
 let dx=b-y,dy=x-a,z=Math.hypot(dx,dy)||1
 dx*=n/z;dy*=n/z
 stroke('#43161355',n*1.12,x+.8,y+1.3,a+.8,b+1.3)
 stroke(c,n,x,y,a,b)
 stroke('#20091b4a',n*.28,x+dx*.32,y+dy*.32,a+dx*.32,b+dy*.32)
 stroke('#fff9c761',n*.19,x-dx*.18,y-dy*.18,a-dx*.18,b-dy*.18)
 for(let i=1;i<8;i+=2){
  let u=i/9
  stroke('#fffae548',n*.09,mix(x,a,u)+dx*.24,mix(y,b,u)+dy*.24,mix(x,a,u+.1)-dx*.26,mix(y,b,u+.1)-dy*.26)
 }
}
function cross(c,t=1){
 for(let [x,y] of [[0,0],[36,36],[0,36],[36,0]]){
  glow(x,y,11,'#612d0c50');O('#6c3f26',x,y,2.8)
 }
 strand(c,1,35,1+34*K(2*t),35-34*K(2*t),11.5)
 if(t>.5)strand(c,1,1,1+34*(t*2-1),1+34*(t*2-1),12)
}
const skeins=colors.map(c=>make(60,60,()=>{at(12,12);cross(c);up()}))
function sew(c,x,y,z){g.drawImage(skeins[c],x-z/3,y-z/3,z*5/3,z*5/3)}
function stampCells(cells,start,end,z){
 for(let i=start;i<end;i++){let q=cells[i];sew(q.c,q.x*z,q.y*z,z)}
}
// One mutable cloth per active view. Rewinding starts with a clean piece.
function cloth(p,n=p.cells.length){
 n=floor(n)
 let z=min(9,3600/p.height),r=p.raster
 if(!r){
  let a=canvas(ceil(p.width*z),ceil(p.height*z))
  r=p.raster={a,n:-1,z}
 }
 if(r.n!==n)use(r.a.getContext('2d'),()=>{
  if(r.n<0||n<r.n){linen(0,0,r.a.width,r.a.height,z);r.n=0}
  stampCells(p.cells,r.n,n,z);r.n=n
 })
 return r.a
}
function sprig(x,y,z,a){
 at(x,y,z,a)
 line(pine,'0 0Q4 -22 -1 -48',3)
 for(let j=0;j<4;j++){
  let d=j%2?1:-1
  O(j%2?'#4a7150':'#285743',d*9,-11-j*8,13,5,d*-.68)
  stroke('#ffe0a670',1,d*2,-6-j*8,d*14,-16-j*8)
 }
 O(rust,0,-49,6);O('#ffcb70',-1,-50,2);up()
}
function wallpaper(){
 R(grad(0,0,800,600,'#884735','#dd924a','#eab261','#af5c38'),0,0,800,825)
 for(let j=0;j<11;j++)for(let i=0;i<10;i++){
  at(80*i+40*(j%2),85*j,.88)
  line('#8a422350','-41 0Q-7 -5 0 -49Q7 -5 41 0Q7 4 0 48Q-7 4 -41 0',2)
  for(let s of [-1,1])O('#fff4b736',9*s,-3,4,14,.7*s)
  star(0,8,11,'#92362845');up()
 }
 P('#fff6b337','45 0H289L800 612V825H705Z')
 P('#fff6b31e','324 0H412L800 423V568Z')
}
function spools(x,y,z,c,r=0){
 at(x,y,z,r)
 O('#3d160c44',8,8,57,11)
 R('#b57939',-42,-9,84,15,6,ink,3)
 R(c,-34,-80,68,73,5,ink,4)
 for(let i=0;i<20;i++)stroke(i%2?'#fff4bd56':'#4c121555',2,-33,-76+i*3.4,31,-74+i*3.4)
 R(grad(-34,0,34,0,'#2a111c55','#ffffff22','#13030f55'),-34,-80,68,73)
 R('#c88c4a',-42,-91,84,15,6,ink,3);O('#ffda83',0,-89,40,6,0,ink,2);O(ink,0,-90,11,3)
 up()
}
let workshop,hall
function background(inHall){
 wallpaper()
 if(inHall){
  R('#763d29',0,727,800,116)
  R(grad(0,716,0,750,'#653525','#fbc072','#864425','#492726'),0,716,800,38)
  for(let j=0;j<6;j++)R('#874633',j*148+9,765,130,125,3,'#562921',5)
  for(let j=0;j<7;j++)sprig(6,810,2.8,.26*j-.67)
  O('#175457',30,832,58,68,0,ink,3)
  P('#65281e42','800 0V825H605L693 0Z')
  return
 }
 // window and curtain
 R('#622e21',-30,0,266,417,0,ink,6)
 R(grad(0,0,0,387,'#79b8c0','#fff4b5','#ffd065'),0,0,217,392)
 for(let i=0;i<12;i++){
  O(i%2?'#6a963d':'#395d36',i*21,277+50*cos(i*11),47,72)
  O('#f6ce65',i*19,285+47*cos(i*11),7)
 }
 for(let i of [107,210])R('#ad5e32',i,0,14,396,0,ink,3)
 R('#9a502d',0,157,223,16,0,ink,4)
 R('#ffc775',0,158,223,4)
 for(let j=0;j<4;j++){
  at(15*j,0)
  P(grad(0,0,42,0,'#d79054','#ffe69f','#efbd6e'),'0 0H70Q48 124 0 200L33 359H-47Z','#ad5e3370',3);up()
 }
 R('#bd7341',-30,371,273,29,3,ink,4)
 let x=675
 at(x,159)
 line(ink,'0 -128V140',6)
 O('#783525',0,5,82,85,0,ink,4);O('#ffe0a5',0,0,70,70,0,gold,5)
 for(let i=0;i<12;i++){at(0,0,1,PI*i/6);line(ink,'0 -55V-61',3);up()}
 line(ink,'27 20L0 0L-39 -25',6);O(rust,0,0,6)
 O(gold,0,130,19,24,0,ink,3);up()
 for(let i=0;i<5;i++)sprig(738,430,1.8,-1+i*.49)
 O('#2a6c60',739,426,54,63,0,ink,4)
 R(grad(0,442,0,825,'#a74e24','#e89a51','#9a4d26'),0,447,800,378,0,ink,6)
 for(let i=0;i<77;i++)R('#5a26184d',i*313%800,452+i*31%370,75+i,1.7)
 spools(74,516,1.1,colors[6]);spools(743,511,1.15,colors[0],.09)
}
function room(h=false){
 let a=h?(hall??=make(1000,1032,()=>{g.scale(1.25,1.25);background(true)})):(workshop??=make(1000,1032,()=>{g.scale(1.25,1.25);background(false)}))
 g.drawImage(a,0,0,800,825)
}
function wood(w,h){
 let f=grad(-w,-h,w,h,'#582817','#c17236','#fbc373','#9b4c24','#763a20')
 R(f,-w,-h,2*w,2*h,6,ink,5)
 R(null,-w+6,-h+6,2*w-12,2*h-12,3,'#f7be75',3)
 R(null,-w+13,-h+13,2*w-26,2*h-26,3,'#6f361e',4)
 R(null,-w+19,-h+19,2*w-38,2*h-38,1,'#f7c988',3)
 for(let i of [-1,1])for(let j of [-1,1]){
  stroke('#4b1d1c',2,i*w,j*h,i*(w-26),j*(h-26))
  O('#75321a',i*(w-13),j*(h-13),4)
 }
}
function hung(p,tilt){
 room(true)
 let z=min(616/160,528/p.height),w=80*z+42,h=p.height*z/2+42
 at(400,400,1,tilt)
 stroke(ink,4,-w*.72,-h+3,-sin(-tilt)*-325,-324,w*.72,-h+3)
 R('#3815104f',-w+13,-h+19,w*2+9,h*2+3,6)
 wood(w,h);R('#ffeab6',24-w,24-h,2*w-48,2*h-48)
 g.drawImage(cloth(p),-80*z,-p.height*z/2,160*z,p.height*z)
 R(grad(0,-h,0,h,'#50260024','#fff2980b','#41170018'),24-w,24-h,2*w-48,2*h-48)
 up()
 O(ink,400,75,10);O('#f9d080',397,72,4)
}
function laid(p,n=p.cells.length){
 room()
 R('#a25b32',0,0,800,825)
 for(let j=0;j<23;j++){
  R(grad(0,j*40,0,j*40+40,'#64311d33','#f9b65f22','#ac502914'),0,j*40,800,40)
  stroke('#481e172a',2,0,42*j,470,42*j-18,800,42*j+14)
 }
 spools(58,115,1,colors[4],-.22);spools(730,810,.95,colors[2],.22)
 let z=min(706/160,700/p.height),w=z*160,h=z*p.height
 at(400,407,1,-.023)
 R('#35141566',-w/2-4,-h/2,w+30,h+34)
 linen(-w/2-15,-h/2-15,w+30,h+30,z)
 for(let i=0;i<w+29;i+=4)stroke('#ffdd9c',2,i-w/2-15,h/2+13,i-w/2-16,h/2+21+4*sin(i))
 g.drawImage(cloth(p,n),-w/2,-h/2,w,h);up()
}

// She leaves the eye just clear of her quills.
let fur
function coat(){
 let r=rand(64)
 O('#57302d',348,306,243,207,0,ink,6)
 for(let k=0;k<6;k++){
  let rad=220-k*23
  for(let j=0;j<35;j++){
   let a=-2.32+j*.117+.05*r()
   at(348+rad*sin(a),306-rad*.92*cos(a),.66+.46*r(),a-.12-r()*.43)
   let size=63+r()*35
   P(grad(-26,0,21,0,'#4d2828','#a35432','#663028'),' -26 10Q-24 -35 3 -'+size+'Q18 -37 23 11L0 43Z','#452425',3)
   P(j%4?'#f3ae5b':'#ffe099','-8 -'+(size-26)+'L3 -'+(size-4)+'L9 -'+(size-23)+'L1 -'+(size-28)+'Z')
   stroke('#ed9450',2,-5,1,0,-size+34)
   up()
  }
 }
 P(grad(160,332,571,516,'#843639','#ba4034','#721f2c'),'108 515Q111 386 256 352L476 349Q603 371 645 511Z',ink,5)
 for(let j=0;j<22;j++){
  at(163+j*20,452,1,.42*sin(j))
  line('#e8905566','0 0V48',4);up()
 }
 P(pine,'219 352Q235 418 416 451Q553 446 542 368L496 335Z',ink,5)
 line('#fac566','252 389Q416 482 531 404',4)
 O(gold,405,443,17,19,0,ink,3);star(405,443,12)
}
function face(t,nod,blink,bite){
 at(399,293+nod*38,1,.02+.16*nod)
 for(let s of [-1,1]){
  O('#a35530',s*137,-83,50,53,.18*s,ink,5)
  O('#ec995b',s*137,-83,41,44,.18*s)
  O('#703431',s*137,-77,29,31)
  line('#fdd198',(s*137-26)+' -102q18 -26 43 -8',5)
 }
 P(grad(-51,-116,47,152,'#e48c4c','#ffcc81','#ffe2a2','#ce753f'),'-178 6L-165 -3L-182 -29L-163 -26Q-145 -177 -16 -110Q103 -186 155 -37L177 -47L169 -15L184 -20L174 7Q183 91 70 118Q-15 168 -118 87L-143 84L-140 71L-164 59Z',ink,5)
 P('#fff0bb','-149 -13Q-126 -146 -23 -80Q11 -61 26 -86Q121 -142 157 -19Q132 -59 94 -53Q60 -51 24 -7L28 42L-35 26Q-58 -73 -149 -13')
 for(let i=0;i<17;i++){
  let x=-133+i*16
  stroke('#ffffdf85',3,x,-75+cos(i*.4)*15,x+4,-80+cos(i*.4)*15)
 }
 for(let j=0;j<3;j++)stroke('#97452199',2,-29,-61+7*j,8,-49+6*j,31,-67+6*j)
 for(let s of [-1,1]){
  at(s*73,-9)
  O('#ee705599',s*36,47,35,20)
  for(let j=0;j<3;j++)O('#ac482c',s*(33+7*j),45+j%2*5,2.5)
  at(-5,-28,1,s*.18);line('#69362d','-23 0Q0 -17 22 -3',7);line(milk,'-20 -4Q-8 -15 6 -11',3);up()
  if(blink)line(ink,'-23 5Q-2 19 21 3',5)
  else{
   O('#542a25',0,0,15,21,0,ink,3)
   O('#211b23',-4*s+sin(t)*3,6,11,15)
   O(milk,-5,0,4.8);O('#e7a656',4,11,2.2)
  }
  for(let j=0;j<3;j++)stroke('#973f2f',1.7,s*19,11+j*4,s*32,7+j*7)
  up()
 }
 P(grad(0,25,0,141,'#ffdd99','#fff2be','#e9a15b'),'-101 67Q-46 40 -17 -15Q4 -36 28 0Q62 42 117 54Q85 123 10 137Q-63 128 -101 67')
 line('#744338','-159 -29L-135 -39M141 -56L157 -42',4)
 for(let s of [-1,1]){
  at(82*s,18,1,.11*s)
  let d='-55 -9Q0 -1 55 -10C55 67 -52 66 -55 -9Z'
  P('#84c9be48',d,ink,8);line('#e7aa48',d,4)
  line('#fff9da','-39 0Q-37 19 -21 26M-12 29l4 1',4)
  stroke(ink,6,s*55,-7,s*88,-60)
  stroke(gold,3,s*55,-7,s*88,-60)
  up()
 }
 line(ink,'-27 4Q0 -14 27 4',7);line(gold,'-27 4Q0 -14 27 4',3)
 line('#5a2826','-31 94Q3 110 34 91M0 80V100',4)
 if(bite>0){O(ink,0,102,18,11*bite);R(milk,-9,95,17,10*bite,3);stroke(ink,1,0,95,0,104)}
 P(grad(0,41,11,93,'#784137','#291c21','#1d1c24'),'-32 63C-35 36 34 33 37 60Q35 72 5 87Q-20 83 -32 63Z',ink,4)
 O('#fbdcb7',-12,55,11,5,-.32);O('#f4b273',6,54,3)
 for(let s of [-1,1])for(let j=0;j<3;j++){
  O('#ad5837',s*(45+9*j),75-j%2*8,2)
  stroke('#794332',1.5,61*s,79+j*5,125*s,61+14*j,158*s,68+j*17)
 }
 up()
}
function pin(x,y,a,z=1){
 at(x,y,z,a)
 stroke(ink,6,0,0,0,94);stroke('#d7e2d1',3,0,0,0,92)
 O(ink,0,-4,8,12);O('#f7f8df',0,-4,6,10);O(ink,0,-4,2.6,7);up()
}
function hand(x,y,s,z=1,angle=0){
 at(x,y,s*z,angle,z)
 P(grad(-12,-37,4,33,'#ffda8d','#d87b43','#983f2c'),'-61 -29Q-33 -55 -9 -29C21 -50 29 -14 8 -9C32 -17 36 12 11 15Q20 24 0 31Q-43 40 -61 16Z',ink,4)
 line('#7d3928','-13 -9L9 -10M-13 14L11 15',3)
 line('#ffe2a0','-33 -28Q-27 -20 -29 -12M1 -28l9 2M10 1h6',4)
 up()
}
function sleeve(x,y,u,v,m,n){
 stroke(ink,85,x,y,u,v,m,n);stroke('#9f322c',76,x,y,u,v,m,n)
 stroke('#f17642',8,x-24,y,u-23,v,m-23,n)
 at(m,n,1,Math.atan2(n-v,m-u))
 R(pine,-27,-43,41,84,10,ink,4)
 for(let k=0;k<4;k++)star(-7,-29+k*19,8,'#ffcb61')
 up()
}
function hedgehog(t,nod,bite=0){
 if(!fur)fur=make(1030,788,()=>{g.scale(1.5,1.5);coat()})
 g.drawImage(fur,0,0,1030/1.5,788/1.5)
 face(t,nod,abs(t-1.18)<.09||abs(t-6.3)<.085||bite>.65,bite)
}
function needle(x,y,a,length,c,tx,ty,slack=1){
 let ex=x+sin(a)*length,ey=y-cos(a)*length
 let u=(tx+ex)/2,v=max(ty,ey)+slack*109
 stroke('#3e180e44',7,tx,ty+5,u+84*slack,v+5,ex,ey)
 stroke(c,5.6,tx,ty,u+84*slack,v,ex,ey)
 stroke('#ffdab555',1.65,tx,ty-1,u+84*slack,v-1,ex,ey-1)
 at(x,y,1,a)
 P(grad(-5,0,6,0,'#4c3d36','#e7efec','#fff','#8c8a81','#42413b'),'0 0L-5 -'+length+'H5Z','#533926',1.3)
 O('#edf2e4',0,-length,6,12,0,'#645140',1.5);O('#61534a',0,-length,2.8,8)
 O(c,0,-length,3.4);star(-2,-length*.79,9,'#ffffff');up()
}
function introPoster(l,wide=false){
 let span=wide?1200:800,h=wide?630:365,word=tr(l,'title'),ls=lettering(word,wide?48:78)
 let rows=ls.reduce((v,q)=>v+q.h+3,0)-3,z=min((span-(wide?206:222))/max(...ls.map(q=>q.w)),(h-(wide?150:110))/rows)
 let tx,ty,y=(h-rows*z)/2
 linen(0,0,span,h,z)
 for(let j=0;j<ls.length;j++){
  let a=ls[j],x=(span-a.w*z)/2
  for(let [u,v] of a.p){
   if(!tx&&j===ls.length-1&&u>a.w*.73){tx=x+(u+.1)*z;ty=y+(v+.8)*z}
   sew(j===ls.length-1?0:1,x+u*z,y+v*z,z)
  }
  y+=(a.h+3)*z
 }
 for(let s of [-1,1]){
  let x=span/2+s*(span/2-59)
  for(let j=0;j<2;j++){
   motif(j?1:9,(u,v)=>sew(j?1:3,x+(u-5)*6,h*.5+(j?9:-10)*6+v*6-33,6))
  }
 }
 if(wide){
  for(let y of [32,594])for(let j=0;j<142;j++)sew(j%9?1:5,32+j*8,y+sin(j*.72)*6,8)
  needle(tx,ty,.78,279,colors[0],tx-36,ty+14,1.65)
 }
 return [tx,ty]
}
function readyScene(l,t=0){
 room();hedgehog(t,.18)
 pin(161,122,-.34,1.3)
 at(0,460);let [x,y]=introPoster(l);up()
 sleeve(181,412,104,437,101,481);hand(147,487,1,1,.27)
 sleeve(581,420,682,402,685,490)
 needle(x,y+460,Math.atan2(631-x,y-32),Math.hypot(631-x,y-32),colors[0],x-57,y+480,1.12)
 hand(631,492,-1,1,-.22)
}
function position(b,u){
 let a=b.start,end=b.end,k=max(a+1,b.last)
 if(u<.1)return a+u/.1
 // Each cross of the final word gets more time, even when the word is long.
 if(k===a+1)k=max(a+1,end-ceil((end-a)*.28))
 let split=.1+.86*(k-a)/(k-a+2.35*(end-k))
 if(u<split)return mix(a+1,k,step(.1,split,u))
 if(u<.96)return mix(k,end,step(split,.96,u))
 return mix(end,b.stop,step(.96,1,u))
}
function stitching(p,b,t){
 let u=K((t-1.9)/5.65),n=position(b,u)
 let reach=step(.12,.68,t),pluck=step(.66,1.19,t),swing=step(1.12,1.9,t)
 let pull=step(7.54,8.3,t),bite=step(8.18,8.41,t)-step(8.42,8.64,t)
 let nod=.06+.83*swing-.69*pull
 room();hedgehog(t,nod,bite)
 at(0,469)
 linen(0,0,800,356,28)
 let i=min(b.end-1,floor(n)),cur=p.cells[i],phase=n-floor(n)
 let progress=step(1.66,2.6,t),z=mix(15,33,progress)-step(3,4,t)*13+step(5.7,6.9,t)*7
 let cx=0,cy=0,weight=0
 for(let j=-18;j<=18;j++){
  let q=p.cells[min(b.end-1,max(b.start,i+j))],w=(19-abs(j-phase))
  if(abs(q.x-cur.x)>11||abs(q.y-cur.y)>9)continue
  weight+=w;cx+=(q.x+.5)*w;cy+=(q.y+.5)*w
 }
 cx=mix(p.cells[b.start].x+.5,cx/weight,step(2.24,2.92,t));cy=mix(p.cells[b.start].y+.5,cy/weight,step(2.24,2.92,t))
 let px=394-cx*z,py=173-cy*z
 R(null,0,0,800,356);g.clip()
 // A small draw toward the stitch, strongest just as the eye goes under.
 let tug=sin(PI*step(.62,1,phase*2%1))*step(1.9,2.15,t)*(1-step(2.48,2.7,t)+step(7.08,7.33,t))
 let tension=1-.023*tug
 g.translate(394*(1-tension),173*(1-tension));g.scale(tension,tension)
 linen(px%z-z,py%z-z,800+3*z,356+3*z,z)
 for(let j=b.start;j<i;j++){
  let q=p.cells[j],x=px+q.x*z,y=py+q.y*z
  if(x>-z&&x<801&&y>-z&&y<356)sew(q.c,x,y,z)
 }
 let x=px+cur.x*z,y=py+cur.y*z
 let turn=phase*2%1,enter=step(.46,1,turn),lift=sin(PI*turn)
 let tx=x,ty=y+(phase>.5?0:z)
 if(n>=b.end){phase=1;enter=1;lift=0}
 if(t>1.9){
  at(x,y,z/36);glow(18,18,53,'#89511a29')
  if(phase>=.5)strand(colors[cur.c],1,35,35,1,11.5)
  if(turn>0||phase===1){
   let v=phase===1?1:enter
   if(v)strand(colors[cur.c],1,phase>.5?1:35,1+34*v,phase>.5?1+34*v:35-34*v,11.5)
  }
  up()
 }
 up()
 let hue=colors[cur.c],toX=x+z*enter,toY=y+469+z*(phase>.5?enter:1-enter)
 let nx=mix(209-36*pluck,toX,swing),ny=mix(238-122*pluck,toY,swing)
 let fast=step(2.47,2.88,t)*(1-step(6.9,7.3,t))
 lift=mix(lift,.5+.45*cos((t-2.5)*23),fast)
 let a=mix(-.37,.5-.87*lift,swing),len=mix(127,19+lift*135,swing)+pull*119
 let hx=mix(nx,397+sin(t*4)*34,fast*.78)+sin(a)*len*.81,hy=mix(ny,636,fast*.68)-cos(a)*len*.81
 if(fast>0){a=Math.atan2(hx-nx,ny-hy);len=Math.hypot(hx-nx,ny-hy)/.81}
 if(t<1.9){
  let xx=nx+sin(a)*len,yy=ny-cos(a)*len
  needle(nx,ny,a,len,hue,xx-50,yy+115,.69)
 }else if(t<7.55){
  O('#8c512b',nx,ny,3+2*lift,2.5)
  needle(nx,ny,a,len,hue,tx,ty+469,.23+lift*.48)
 }else{
  hx=mix(toX,334,pull);hy=mix(toY,420,pull)
  let cut=step(8.41,8.81,t),mx=390,my=399+nod*38
  stroke(hue,5,toX,toY,mx+98,my+94,mix(toX,mx,pull),mix(toY,my,pull)+cut*183)
  if(!cut)stroke(hue,5,hx,hy,mix(toX,mx,pull),mix(toY,my,pull))
 }
 let handX=mix(150,hx,reach),handY=mix(445,hy,reach)
 sleeve(164,408,111,handY-55,handX-56,handY)
 hand(handX-6,handY,1,.92)
 sleeve(572,421,689,430,687,508+13*lift)
 hand(638,515+13*lift,-1,1.12,-.23)
}
function closeOut(p,t){
 let b=p.border,h=p.hers
 if(t>=4.46)return hung(p,.065+.137*exp(-(t-4.46)*2)*sin((t-4.46)*6))
 if(!h)t*=2.39/4.46
 let n=mix(b.start,b.stop,step(0,1.75,t))
 if(h&&t>=2.4)n=mix(h.start,h.stop,step(2.4,4.19,t))
 laid(p,n)
 if(t<2.4){
  let q=p.cells[min(b.stop-1,floor(n))],z=min(706/160,700/p.height)
  at(400,407,1,-.023)
  let x=(q.x-79.5)*z,y=(q.y+.5-p.height/2)*z,tie=step(1.78,2.36,t),f=colors[q.c]
  at(x,y)
  if(t>1.75){
   O(null,5,-7,3+24*(1-tie),3+17*(1-tie),-.73,f,4)
   stroke(f,3,0,0,37,17,51+tie*64,-12-tie*50)
  }
  needle(0,0,1.9,54+12*sin(34*t),f,5,4,.27)
  at(69,30,.69,.35)
  sleeve(760,640,165,17,52,0);hand(0,0,-1);up()
  up();up()
 }else if(t<4.19){
  let q=p.cells[floor(n)],z=min(706/160,700/p.height)
  at(400,407,1,-.023)
  let x=(q.x-79.5)*z,y=(q.y+.5-p.height/2)*z
  needle(x,y,1.1,67,colors[4],x-14,y,.22)
  at(x+65,y-30,.66,-.24)
  sleeve(785,585,172,-16,54,0);hand(0,0,-1);up();up()
 }
}
function movie(ctx,t,p){
 let l=p.x[1]
 frame(ctx,800,1000,()=>{
  R(grad(0,0,0,1000,'#3a201f','#8a4229','#3a201f'),0,0,800,1000)
  at(0,0);R(null,0,0,800,825);g.clip()
  if(t<8.85)stitching(p,p.rules[0],t)
  else if(t<10.4)laid(p,mix(p.rules[0].stop,p.border.start,((t-8.85)/1.55)**2))
  else closeOut(p,t-10.4)
  up()
  R('#ebb765',0,825,800,5)
  for(let x=16;x<800;x+=18)R('#d5914c',x,845,9,2)
  let b=t<1.82?tr(l,'title'):t<8.85?p.rules[0].s:t<12.8||!p.hers?p.x[3]:p.hers.s
  lines(b,916,t<1.82?51:36,milk)
 })
}
// The printed chart is a set of vector paths in the very same integer grid.
// The order here is also the order in the key. No color printer required.
const symbols=[
 'M-3 -3L3 3M3 -3L-3 3','M0 -3A3 3 0 1 0 .01 -3Z','M-3 -3H3V3H-3Z',
 'M-3 0H3M0 -3V3','M0 -3.5L3.5 3H-3.5Z','M-3 3L3 -3','M-3.5 0L0 -3.5L3.5 0L0 3.5Z','M-3 -3H3M-3 0H3M-3 3H3'
]
const report=p=>L('count',{w:p.width,h:p.height,n:p.cells.length})
function sizeOf(p){
 let l=p.width,r=0,t=p.height,b=0
 for(let q of p.cells){l=min(l,q.x);r=max(r,q.x);t=min(t,q.y);b=max(b,q.y)}
 const size=n=>(n*2.54/14).toFixed(1)
 return L('cloth',{w:size(r-l+1),h:size(b-t+1),a:size(p.width),b:size(p.height)})
}
function pages(p){
 const H=90,W=83,overlap=6,dx=W-overlap,dy=H-overlap
 let leaves=[],across=ceil((p.width-overlap)/dx),down=max(1,ceil((p.height-overlap)/dy)),total=across*down
 let bands=Array.from({length:down},()=>[])
 for(let q of p.cells){
  let j=min(down-1,floor(q.y/dy))
  bands[j].push(q)
  if(j&&q.y-j*dy<overlap)bands[j-1].push(q)
 }
 for(let y=0;y<down*dy;y+=dy)for(let x=0;x<across*dx;x+=dx){
  let rows=min(H,p.height-y),a=document.createElementNS('http://www.w3.org/2000/svg','svg')
  a.setAttribute('viewBox','0 0 920 1235')
  function put(tag,attrs,parent=a){
   let c=document.createElementNS(a.namespaceURI,tag)
   for(let [k,v] of Object.entries(attrs))c.setAttribute(k,v)
   parent.append(c);return c
  }
  function text(s,x,y,size,anchor='start'){
   let c=put('text',{x,y,'text-anchor':anchor,'font-size':size,'font-family':'Jost,system-ui,sans-serif'})
   if(y===28){
    c.setAttribute('direction',G.way(s))
    if(G.way(s)==='rtl')c.setAttribute('text-anchor','end')
    dc.font=size+'px Jost,system-ui,sans-serif'
    if(dc.measureText(s).width>620){c.setAttribute('textLength',620);c.setAttribute('lengthAdjust','spacingAndGlyphs')}
   }
   c.textContent=s
  }
  function symbol(i,x,y,parent){
   put('path',{d:symbols[i],transform:'translate('+x+' '+y+')',fill:i===1?'black':'none',stroke:'black','stroke-width':1.3,'stroke-linecap':'round','stroke-linejoin':'round'},parent)
  }
  text(threadText(p.x[3]),60,28,22);text(L('sheet',{i:leaves.length+1,n:total}),860,27,18,'end')
  text(report(p),60,55,17);text(L('where',{a:x+1,b:x+W,c:y+1,d:y+rows}),860,55,17,'end')
  const X=45,Y=96
  const shade=(w,h)=>put('rect',{x:X,y:Y,width:w,height:h,fill:'#e3e3e3'})
  if(x)shade(10*overlap,10*rows)
  if(y)shade(10*W,10*overlap)
  let thin='',bold=''
  for(let i=0;i<=W;i++){
   let d='M'+(X+i*10)+' '+Y+'v'+(10*rows)
   if((x+i)%10)thin+=d;else bold+=d
   if(i<W&&(x+i+1)%10===0)
    for(let v of [86,114+10*rows])text(String(x+i+1),X+5+10*i,v,13,'middle')
  }
  for(let j=0;j<=rows;j++){
   let d='M'+X+' '+(Y+j*10)+'h'+(W*10)
   if((y+j)%10)thin+=d;else bold+=d
   if(j<rows&&(y+j+1)%10===0)
    for(let u of [22,898])text(String(y+j+1),u,105+10*j,13,'middle')
  }
  put('path',{d:thin,stroke:'#999','stroke-width':.5,fill:'none'})
  put('path',{d:bold,stroke:'#333','stroke-width':1.12,fill:'none'})
  let marks=put('g',{'data-x':x,'data-y':y})
  for(let q of bands[y/dy])if(q.x>=x&&q.x<x+W)
   symbol(q.c,X+5+10*(q.x-x),Y+5+10*(q.y-y),marks)
  text(L('legend'),60,1045,17)
  for(let i=0;i<8;i++){
   let u=60+415*(i%2),v=1073+24*floor(i/2)
   symbol(i,u+6,v-6)
   put('rect',{x:u+22,y:v-18,width:18,height:18,fill:colors[i]})
   text(L('c'+i),u+53,v,17);text(String(p.counts[i]),u+357,v,17,'end')
  }
  for(let [s,v] of [[sizeOf(p),1168],[L('chartNote'),1193],[L('joinPaper'),1218]]){
   dc.font='16px Jost,system-ui,sans-serif'
   text(s,460,v,min(16,16*840/max(1,dc.measureText(s).width)),'middle')
  }
  leaves.push(a)
 }
 return leaves
}
function fridge(p){
 return make(2024,2717,()=>{
  R('white',0,0,2024,2717)
  let z=min(1850/p.width,2550/p.height)
  at(1012,1358)
  wood(p.width*z/2+42,p.height*z/2+42)
  at(-p.width*z/2,-p.height*z/2)
  linen(-18,-18,p.width*z+36,p.height*z+36,z)
  stampCells(p.cells,0,p.cells.length,z);up();up()
 })
}
function cleanPaper(){
 document.body.classList.remove('printing')
 let d=$('#sheets');for(let b of d.querySelectorAll('canvas'))b.width=1
 d.replaceChildren()
}
function print(chart){
 if(!window.print){set('#status',L('unavailable'));return}
 if(!current||away||job)return
 cleanPaper();hush()
 try{
  let d=$('#sheets')
  if(chart)d.append(...pages(current));else d.append(fridge(current))
  document.body.classList.add('printing')
  set('#status',L('printHelp'))
  window.print()
 }catch{cleanPaper();set('#status',L('unavailable'))}
}
addEventListener('afterprint',cleanPaper)
// The clock has a wooden case. The hum is three vowels with just a little pitch drift.
const rate=48000
let track,ac,on=false,retry=false
function score(){
 if(track)return track
 let b
 try{b=new AudioBuffer({length:seconds*rate,sampleRate:rate,numberOfChannels:1})}
 catch{
  let ctx=ac||new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,rate)
  b=ctx.createBuffer(1,seconds*rate,rate)
 }
 let a=b.getChannelData(0),r=rand(72)
 function put(t,d,fn){
  let start=round(t*rate),n=round(rate*d)
  for(let i=0;i<n&&i+start<a.length;i++)a[i+start]+=fn(i/rate,i/n,r()*2-1)*min(1,i/34,(n-i)/103)
 }
 function tick(t,f,v){
  put(t,.086,(s,u,h)=>v*exp(-u*8)*(.55*sin(TAU*s*f)+.26*sin(TAU*s*f*2.06)+h*.49))
 }
 function tug(t,d,v){
  let lo=0,hi=0
  put(t,d,(s,u,h)=>{
   lo+=.09*(h-lo);hi+=.53*(h-hi)
   return (hi-lo)*sin(PI*u)*v*(.78+.21*sin(s*294)+.15*sin(s*1754))
  })
 }
 for(let i=0;i<seconds;i++)tick(.17+i,i%2?749:996,.119)
 tug(.75,.6,.28);tick(1.15,1850,.12)
 for(let t=1.9;t<7.53;){
  let d=t<2.45?.282:t<5.7?.074:.23
  tick(t,520+r()*250,.23);tug(t+.014,d,.25)
  t+=d
 }
 tug(7.6,.66,.38);tick(8.41,1380,.31)
 for(let t=8.87;t<14.5;t+=t<10.4?.083:.104){tick(t,598+r()*250,.107);tug(t,.09,.18)}
 tick(14.86,134,.42);tick(15.19,252,.15)
 for(let [start,notes] of [[.39,[196,247,294,277,247,220,196]],[5.5,[220,247,196,165]],[9.37,[196,247,294,330,294,247,220,196]]]){
  let ph=0
  for(let j=0;j<notes.length;j++){
   let f=notes[j],d=j===notes.length-1?1.1:.59
   put(start+j*.6,d,(s,u,h)=>{
    ph+=TAU*(mix(notes[max(0,j-1)],f,step(0,.076,s))+1.3*sin(32*s)+.35*h)/rate
    return .076*min(1,u*6,(1-u)*7)*(.82*sin(ph)+.48*sin(ph*2)+.24*sin(ph*3)+.13*sin(ph*5)+.033*h)
   })
  }
 }
 return track=b
}
function soundLabel(){S.textContent=L(retry?'retry':on?'on':'off');S.setAttribute('aria-pressed',String(on))}
function hush(){let q=ac;ac=null;G.close(q);G.loud(false)}
function listen(){
 hush()
 if(!on||away||paused||job||box.open||mode==='hung'||mode==='open')return
 let q,started=false
 function fail(){if(q===ac){hush();on=false;retry=true;soundLabel()}}
 try{
  G.loud(true);q=ac=new(window.AudioContext||window.webkitAudioContext)()
  let ping=q.createBufferSource()
  ping.buffer=q.createBuffer(1,1,q.sampleRate);ping.connect(q.destination);ping.start()
  function state(){
   if(q!==ac)return
   if(q.state==='running')started=true
   else if(started||q.state==='closed'||q.state==='interrupted')fail()
  }
  q.onstatechange=state;q.resume().then(state,fail)
  let s=q.createBufferSource();s.buffer=score();s.connect(q.destination)
  let t=mode==='closing'?10.4+age:mode==='sewing'?age:0
  if(t<seconds)s.start(0,t,mode==='welcome'?1.9:seconds-t)
  s.onended=()=>{if(q===ac)hush()}
  let time=q.currentTime
  function check(){
   if(q!==ac)return
   if(!started||q.state!=='running'||q.currentTime<=time)return fail()
   time=q.currentTime;setTimeout(check,1000)
  }
  state();setTimeout(check,1700)
 }catch{q=ac;fail()}
}

const add=(p,t,s='',id='')=>{let a=el(t);if(id)a.id=id;a.textContent=s;p.append(a);return a},
 set=(q,s)=>$(q).textContent=s,
 row=p=>{let a=add(p,'div');a.className='row';return a},
 hint=(p,k)=>{let a=add(p,'p',L(k));a.className='hint';return a},
 button=(p,k,fn,style='',id=k)=>{
  let b=add(p,'button',L(k),id)
  b.type='button';b.className=style;b.onclick=()=>{if(!job&&!away&&b.isConnected)fn()}
  return b
 }
let mode='',current,example=false,here,job,file,prepared,paused=false,away=false,raf=0,age=0,base=0,
 tilt=.065,drag=null,looked=false,resetAt=0,fromTilt=0,levelAt=0,reader=false,active,lastRun
const fonts=Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).catch(()=>{})
function clearShare(){I.replaceChildren();B.hidden=true;B.value='';B.setAttribute('aria-label',L('copy'))}
function note(p,x){
 let show=x&&[x[3],...x[4].map(r=>r[1])].some(concern)
 if(show&&!p.hidden&&p.firstChild?.textContent===L('care')+' ')return
 p.replaceChildren();p.hidden=!show
 if(!p.hidden){p.append(L('care')+' ');add(p,'a',L('awake')).href='/awake/'}
}
function menu(k){
 if(job)return
 capture();hush();cancelAnimationFrame(raf)
 panel.replaceChildren()
 set('#heading',L(k));set('#close',L('close'))
 if(!box.open)box.showModal()
 box.scrollTop=0
 $('#heading').focus({preventScroll:true})
}
function shut(){
 for(let a of panel.querySelectorAll('canvas'))a.width=1
 panel.replaceChildren()
 if(box.open)box.close()
}
G.fit(box)
$('#close').onclick=shut
box.onclose=()=>{
 if(box.open)return
 panel.replaceChildren()
 refresh()
}
function field(parent,k,initial='',multiline=false){
 let label=add(parent,'label',L(k)),f=add(label,multiline?'textarea':'input','',k)
 f.dir='auto';f.value=initial;f.autocomplete='off';f.autocapitalize='off'
 return f
}
function error(k,b){
 let a=$('#error');a.textContent=L(k)
 if(b){
  b.setAttribute('aria-invalid','true');b.setAttribute('aria-describedby','error')
  b.parentNode.after(a);b.focus()
 }
 a.scrollIntoView({block:'nearest'})
}
function picker(f,key,prefix,count,initial,update){
 let group=add(f,'fieldset'),name=add(group,'legend'),area=add(group,'div'),choice=initial
 area.className='picks'
 function select(i){
  choice=i;name.textContent=L(key,{name:L(prefix+i)})
  Array.from(area.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))
 }
 function icons(){
  Array.from(area.children).forEach((b,j)=>{
   let a=b.firstChild
   use(a.getContext('2d'),()=>{
    g.clearRect(0,0,96,96)
    if(key==='thread'){
     at(48,54,.77,-.21);spools(0,39,.94,colors[j]);up()
    }else motif(j,(u,v)=>sew(update(true),9+u*7,9+v*7,7))
   })
  })
 }
 for(let i=0;i<count;i++){
  let b=button(area,prefix+i,()=>{select(i);update(false)})
  b.setAttribute('aria-label',L(prefix+i));b.replaceChildren(canvas(96,96))
  b.firstChild.setAttribute('aria-hidden','true')
 }
 select(initial);icons()
 return {read:()=>choice,icons}
}
function maker(first=false){
 menu(first?'new':'add')
 let f=add(panel,'form'),name=first?field(f,'place'):null,s=field(f,'rule','',true)
 let gentle=add(f,'p');gentle.hidden=true;gentle.setAttribute('role','status')
 let guide=add(f,'p','','guide');guide.setAttribute('role','status')
 let n=first?0:current.rules.length,preview=add(f,'canvas','','sampleRule')
 preview.width=800;preview.height=168;preview.hidden=true;preview.setAttribute('aria-hidden','true')
 let color=picker(f,'thread','c',8,[1,0,2,4,3,6,7,5][n%8],()=>{icon.icons();update()})
 let icon=picker(f,'motif','m',16,n%16,query=>query?color.read():update())
 let initials=field(f,'initials'),privacy=hint(f,'privacy')
 privacy.id='privacy'
 let err=add(f,'p','','error');err.setAttribute('role','alert')
 let commit=add(f,'button',L('stitch'),'commit');commit.type='submit';commit.className='main'
 function update(){
  let value=s.value
  note(gentle,[1,lang,'',name?.value.slice(0,400)??(first?'':current.x[3]),[[0,value.slice(0,960)]]])
  let warn=warning([name?.value.slice(0,400)||'',value.slice(0,960),initials.value.slice(0,60)])
  guide.textContent=warn?L(warn):''
  preview.hidden=!word(value,48)
  if(preview.hidden)return
  let ls=lettering(value,115),h=ls.reduce((n,l)=>n+l.h+3,0),z=min(5.7,143/max(11,h)),c=color.read()
  use(preview.getContext('2d'),()=>{
   linen(0,0,800,168,6)
   motif(icon.read(),(x,y)=>sew(c,21+x*6,50+y*6,6))
   let y=84-(h-3)*z/2
   for(let l of ls){
    for(let [a,b] of l.p)sew(c,415+(a-l.w/2)*z,y+b*z,z)
    y+=(l.h+3)*z
   }
  })
 }
 for(let b of [name,s,initials].filter(Boolean)){
  b.setAttribute('aria-describedby','guide')
  b.oninput=e=>{b.removeAttribute('aria-invalid');b.setAttribute('aria-describedby','guide');err.textContent='';if(!e.isComposing)update()}
  b.oncompositionend=update
 }
 f.onsubmit=e=>{
  e.preventDefault()
  if(away||!box.open)return
  if(name&&!word(name.value,20))return error('wrongPlace',name)
  if(!word(s.value,48))return error('wrongRule',s)
  if(initials.value&&!word(initials.value,3))return error('wrongInit',initials)
  let x=first?[1,lang,uid(),name.value,[],0]:current.x.slice()
  x[4]=[...x[4],[nextId(x[4]),s.value,color.read(),icon.read(),initials.value]]
  if(!valid(x)||!fits(x)){
   if(first)return error('tooLong',s)
   let piece=[1,lang,x[2],x[3],[x[4][x[4].length-1]],0]
   if(!valid(piece)||!fits(piece))return error('tooLong',s)
   let previous=current.x
   shut();adopt(piece,'sewing');join([previous,piece]);return
  }
  commit.disabled=true
  shut();adopt(x,'sewing')
 }
 box.scrollTop=0
}
function join(pieces){
 menu('joinQ');hint(panel,'joinHint')
 let a=field(panel,'first',current&&!example?link(current.x):'',true),b=field(panel,'other','',true)
 let err=add(panel,'p','','error');err.setAttribute('role','alert')
 function combine(){
  let parts
  try{
   let read=f=>f.value.trim().split(/\r?\n/).map(s=>s.trim()).filter(Boolean)
   let links=[...read(a),...read(b)]
   if(links.length<2)throw 'badJoin'
   parts=merge(...links.map(pasted))
  }catch(e){error(e==='different'||e==='tooLong'?e:'badJoin');return}
  if(parts.length>1){
   menu('joinQ');hint(panel,'split')
   parts.forEach((x,i)=>{
    let k=i?'extra':'piece',url=link(x),f=field(panel,k,url,true)
    f.id='piece'+i;f.readOnly=true;f.onfocus=()=>f.select()
    f.parentNode.firstChild.textContent=L(k)+' · '+(i+1)
    let info=add(panel,'div');info.setAttribute('role','status')
    let manual=add(panel,'input');manual.readOnly=true;manual.hidden=true
    manual.setAttribute('aria-label',L('manual'));localize(info,manual)
    let b=button(panel,'send',()=>G.send(url,{info,box:manual}),'','send'+i)
    b.setAttribute('aria-label',L('send')+' · '+(i+1))
    let view=add(panel,'a',L(k)+' · '+(i+1));view.href=url;view.target='_blank';view.rel='noopener'
   })
   return
  }
  let x=parts[0]
  if(current&&JSON.stringify(x)===JSON.stringify(current.x)){err.textContent=L('same');return}
  shut();adopt(x)
 }
 if(pieces){
  a.value=link(pieces[0]);b.value=link(pieces[1])
  return combine()
 }
 button(panel,'together',combine,'main')
 box.scrollTop=0
}
function transcript(){
 if(mode==='welcome')return L('hello',{title:L('title')})+'\n\n'+L('opening')
 let a=[iso(current.x[3])],warn=messageFor(current.x);if(warn)a.push(L(warn))
 if(mode==='sewing')a.push(L('working'))
 if(mode==='closing')a.push(L('closing'))
 if(mode==='hung')a.push(L(tilt?'hung':'level'))
 for(let b of current.rules)a.push([iso(b.s),b.a?iso(b.a):'',L('m'+b.m),L('c'+b.color)].filter(Boolean).join(' · '))
 if(current.hers&&(mode==='hung'||age>=2.4))a.push(L('hers')+'\n'+current.hers.s)
 return a.join('\n\n')
}
$('#words').onclick=()=>{
 if(job||away)return
 capture();reader=true;hush();cancelAnimationFrame(raf)
 let first=!$('#bigger');G.bigger(transcript())
 let d=$('#bigger'),p=d.querySelector('p')
 if(first)G.fit(d)
 d.setAttribute('aria-label',L('big'));set('#bigger button',L('close'))
 p.focus({preventScroll:true});p.scrollTop=d.scrollTop=0
 if(running()&&!paused){paused=true;set('#pause',L('resume'))}
 d.onclose=()=>{if(!d.open){reader=false;refresh()}}
}
function closer(){
 menu('look')
 let a=add(panel,'div','','patterns');a.tabIndex=0
 let copy=cloth(current),c=canvas(copy.width,copy.height)
 c.getContext('2d').drawImage(copy,0,0)
 c.setAttribute('role','img');c.setAttribute('aria-label',transcript());a.append(c)
 let b=button(panel,'zoom',()=>{b.textContent=L(a.classList.toggle('near')?'out':'zoom')})
}
function chart(){
 menu('chart')
 let warn=messageFor(current.x);if(warn)hint(panel,warn)
 add(panel,'p',report(current));add(panel,'p',sizeOf(current))
 let table=add(panel,'div')
 for(let i=0;i<8;i++){
  if(!current.counts[i])continue
  let a=add(table,'div')
  let swatch=make(32,32,()=>{R(colors[i],0,0,32,32,5)})
  swatch.style.cssText='width:1em;vertical-align:middle'
  swatch.setAttribute('aria-hidden','true')
  a.append(swatch,' '+L('c'+i)+' · '+current.counts[i])
 }
 hint(panel,'chartNote');hint(panel,'joinPaper');hint(panel,'paper')
 let a=row(panel)
 button(a,'print',()=>{shut();print(true)},'main')
 button(a,'fridge',()=>{shut();print(false)})
}
function finish(){
 menu('finishQ');hint(panel,'finishHint')
 button(panel,'hang',()=>{
  let x=current.x.slice();x[5]=1
  shut();adopt(x,'closing',example)
 },'main')
}
function adopt(x,run='',demo=false,save=true){
 if(!demo&&save){
  try{history.pushState(null,'',link(x))}
  catch{location.hash=G.write(pack(x))}
  here=location.href
 }
 example=demo;lang=x[1];current=plan(x)
 page(run||(x[5]?'hung':'open'))
}
function welcome(){
 lang=home;current=null;example=false;page('welcome')
}
function page(m,focus=true){
 if(calm.matches&&(m==='closing'||m==='sewing'))m=current.x[5]?'hung':'open'
 stop();hush();cleanPaper();clearShare()
 file=prepared=null;mode=m;age=0;paused=false;active=null
 let start=m==='welcome',open=m==='open',done=m==='hung',anim=!start&&!done&&!open
 let x=current?.x,actions=$('#actions'),more=$('#more'),intro=$('#intro'),details=$('#details'),play=$('#playback')
 for(let a of [actions,more,intro,details,play])a.replaceChildren()
 document.documentElement.lang=lang?'es':'en';document.title=L('title')
 set('#home',L('home'));set('#words',L('big'));set('#bad','');set('#voice','')
 set('h1',start?L('title'):iso(x[3]))
 S.hidden=open||done;soundLabel()
 C.className=done?'hung':open?'open':''
 C.setAttribute('aria-label',start?L('hello',{title:L('title')}):L(done?'hung':open?'open':m==='closing'?'closing':'working'))
 play.hidden=!anim;details.hidden=start||anim
 $('#tools').hidden=start||anim||example
 set('#send',L('send'));set('#film',L('film'))
 intro.after($('#care'));note($('#care'),x)
 if(start){
  add(intro,'p',L('opening'))
  button(row(actions),'start',()=>maker(true),'main')
  let r=row(more);button(r,'see',()=>adopt(sample(lang),'',true),'plain');button(r,'join',join,'plain')
 }else if(anim){
  lastRun=m;active=current.rules[current.rules.length-1]
  if(m==='sewing')add(intro,'p',iso(active.s))
  else add(intro,'p',L('closing'))
  if(!calm.matches)button(play,'pause',toggle)
  button(play,'skip',settle,'plain')
  if(calm.matches)paused=true
 }else{
  crooked()
  if(open){
   if(example)button(row(actions),'start',()=>maker(true),'main')
   else button(row(actions),'add',()=>maker(false),'main')
   if(!example&&x[4].length<12)hint(intro,'tip')
  }else button(row(actions),'straight',straight)
  let r=row(more)
  button(r,'look',closer,'plain')
  button(r,'again',()=>page(done?'closing':'sewing'),'plain').hidden=calm.matches
  if(open)button(r,'finish',finish,'plain')
  let q=row(more)
  button(q,'chart',chart,'plain')
  if(!example)button(q,'join',join,'plain')
  if(done||!example)button(q,'more',()=>maker(true),'plain','newCloth')
  if(!example){hint(more,'privacy');if(open)hint(more,'warn')}
  for(let b of [...current.rules,...(done&&current.hers?[current.hers]:[])]){
   let p=add(details,'p')
   if(b===current.hers){p.className='own';p.setAttribute('aria-label',L('hers')+' '+b.s)}
   let a=make(88,88,()=>motif(b.m,(i,j)=>sew(b.color,i*8,j*8,8)))
   if(b.m===16)a.setAttribute('aria-hidden','true')
   else{a.setAttribute('role','img');a.setAttribute('aria-label',L('m'+b.m)+' · '+L('c'+b.color))}
   p.append(a);add(p,'bdi',safeDisplay(b.s))
   if(b.a)add(p,'small',iso(b.a))
  }
 }
 if(focus){$('h1').focus({preventScroll:true});scrollTo(0,0)}
 refresh();if(anim&&!paused)listen()
}
function settle(){page(current.x[5]?'hung':'open')}
function running(){return mode==='sewing'||mode==='closing'}
function draw(){
 frame(C.getContext('2d'),800,825,()=>{
  if(mode==='welcome')readyScene(lang)
  else if(mode==='open')laid(current)
  else if(mode==='hung')hung(current,tilt)
  else if(mode==='closing')closeOut(current,calm.matches?4.36:age)
  else stitching(current,active,calm.matches?4.2:age)
 })
}
function stop(){cancelAnimationFrame(raf);raf=0;capture(false)}
function tick(force=false){
 cancelAnimationFrame(raf);raf=0
 if(away||reader||box.open||job)return
 let time=now(),gap=time-base
 if(!force&&gap<1/32){raf=requestAnimationFrame(()=>tick());return}
 base=time
 if(running()&&!paused){
  if(!force)age+=gap
  if(age>=(mode==='sewing'?8.96:5.6))return settle()
  if(mode==='sewing'&&age>2.1&&!current.quiet&&!$('#voice').textContent&&current.rules.length%3===1)
   set('#voice',L('remark'+(active.s.length%4)))
  if(mode==='closing'&&current.hers&&age>2.5&&!$('#voice').textContent)set('#voice',current.hers.s)
 }
 if(mode==='hung'&&looked&&!drag&&!calm.matches){
  if(time<levelAt+.36)tilt=fromTilt*(1-step(levelAt,levelAt+.36,time))
  else if(!current.quiet&&time>=resetAt)tilt=.065*step(resetAt,resetAt+1.1,time)
  else tilt=0
  if(current.quiet&&time>=levelAt+.36)looked=false
  else if(time>=resetAt+1.1)crooked()
 }
 draw()
 if((running()&&!paused)||(mode==='hung'&&looked&&!drag&&!calm.matches))raf=requestAnimationFrame(()=>tick())
}
function refresh(){tick(true)}
function toggle(){
 paused=!paused;set('#pause',L(paused?'resume':'pause'))
 if(paused){stop();hush()}else{refresh();listen()}
}
function crooked(){
 tilt=.065;looked=false
 if(mode==='hung'&&$('#straight')){set('#straight',L('straight'));C.setAttribute('aria-label',L('hung'))}
}
function straight(){
 if(mode!=='hung'||job||away)return
 fromTilt=tilt;levelAt=now();resetAt=levelAt+5.8;looked=true
 if(calm.matches)tilt=0
 set('#straight',L('straightened'));C.setAttribute('aria-label',L('level'));refresh()
}
function capture(restore=true){
 if(!drag)return
 let q=drag;drag=null
 try{C.releasePointerCapture(q.id)}catch{}
 if(restore){tilt=q.initial;refresh()}
}
// touch-action on the frame leaves vertical scrolling and pinch zoom to the browser.
C.onpointerleave=e=>{if(e.pointerId===drag?.id&&!C.hasPointerCapture?.(e.pointerId))capture()}
addEventListener('blur',()=>capture())
C.onpointerdown=e=>{
 if(!e.isPrimary){capture();return}
 if(mode!=='hung'||job||away||e.button||drag)return
 let r=C.getBoundingClientRect()
 try{C.setPointerCapture(e.pointerId)}catch{return}
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,initial:tilt,r}
}
C.onpointermove=e=>{
 if(e.pointerId!==drag?.id)return
 let {x,y,r,initial}=drag
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom||abs(e.clientY-y)>max(12,abs(e.clientX-x)))return capture()
 tilt=max(-.23,min(.23,initial-(e.clientX-x)/r.width));draw()
}
C.onpointerup=e=>{
 if(e.pointerId!==drag?.id)return
 let {r,x,y}=drag
 if(abs(e.clientY-y)>max(12,abs(e.clientX-x)))return capture()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return capture()
 capture(false);straight()
}
C.onpointercancel=C.onlostpointercapture=e=>{if(drag?.id===e.pointerId)capture()}
addEventListener('resize',()=>capture())
addEventListener('pointerdown',e=>{if(drag&&e.pointerId!==drag.id)capture()},true)
S.onclick=()=>{
 if(away||job)return
 on=!on;retry=false;soundLabel();if(on)listen();else hush()
}
$('#send').onclick=()=>{
 if(!current||example||away||job||!valid(current.x)||!fits(current.x))return
 clearShare();G.send(link(current.x),{info:I,box:B})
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
const spec={width:864,height:1080,fps:30,bitrate:4200000}
let engine
setTimeout(()=>{if(engine===undefined)engine=null},5500)
import('/weightless/movie.js').then(async lib=>{
 let result=await lib.canFilm({...spec,sound:{sampleRate:48000,numberOfChannels:1}})
 engine=result.ok?{lib,how:result.how}:null
}).catch(()=>{engine=null})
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
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||example||!current||!['open','hung'].includes(mode))return
 if(file)return share(file)
 let ready=prepared,x=ready?.x||plan([...current.x.slice(0,5),1])
 if(engine===undefined){I.textContent=L('loading');return}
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
  let sound=ready?.sound,blob
  if(ready?.live){
   rec=new(window.AudioContext||window.webkitAudioContext)()
   await rec.resume()
   if(signal.aborted)return
  }
  if(!sound){
   ;[sound]=await Promise.all([score(x),fonts])
   if(signal.aborted)return
   x=plan(x.x)
   if(engine&&engine.how!=='fast'){prepared={x,sound};return}
  }

  prepared=null
  if(signal.aborted)return
  if(ready?.live)blob=await live(x,rec,sound,mime,signal,progress)
  else if(engine)try{
   blob=(await engine.lib.film({...spec,seconds,sound,signal,onProgress:progress,draw:(g,t)=>movie(g,t,x)})).blob
  }catch{if(signal.aborted)return}
  if(!blob?.size&&window.VideoEncoder&&window.AudioEncoder)try{
   blob=await fixedWebm(x,sound,signal,progress)
  }catch{if(signal.aborted)return}
  if(!blob?.size&&!ready?.live&&mime&&C.captureStream){prepared={x,sound,live:true};return}
  if(!blob?.size)throw 0
  if(!signal.aborted)file=new File([blob],L(blob.type.startsWith('video/webm')?'webm':'mp4'),{type:blob.type})
 }catch{if(!signal.aborted)set('#status',L('fail'))}
 finally{done()}
}
const messages=new Map(['show','copyIt','instruction','copied'].map(k=>dict.get(k)))
function localize(info,field){
 new MutationObserver(()=>{
 if(!lang)return
 for(let e of [info,...info.querySelectorAll('button')])for(let node of e.childNodes)
  if(node.nodeType===3&&messages.has(node.data))node.data=messages.get(node.data)
 if(!field.hidden)field.setAttribute('aria-label',L('manual'))
 }).observe(info,{subtree:true,childList:true})
}
localize(I,B)
function load(){
 here=location.href;job?.abort();shut();$('#bigger[open]')?.close()
 if($('#giftWords'))set('#giftWords','')
 on=retry=reader=false
 if(!here.includes('#')&&!/\/you(?:\/index\.html|\/)?$/.test(location.pathname))return welcome()
 let x
 try{x=unpack(G.read())}
 catch{adopt(sample(home),'',true,false);set('#bad',L('broken'));return}
 adopt(x,'',false,false)
}
function navigate(){if(here!==location.href)load()}
addEventListener('popstate',navigate);addEventListener('hashchange',navigate);addEventListener('pageshow',navigate)
G.nap(()=>{
 away=true;capture();stop();hush();job?.abort()
 if(running()&&!paused){paused=true;if($('#pause'))set('#pause',L('resume'))}
},gap=>{
 away=false;navigate()
 if(mode==='hung'&&looked){levelAt+=gap;resetAt+=gap}
 refresh()
})
function preference(){
 capture()
 if(calm.matches&&running())return settle()
 if($('#again'))$('#again').hidden=calm.matches
 if(calm.matches&&mode==='hung'&&looked)tilt=0
 refresh()
}
if(calm.addEventListener)calm.addEventListener('change',preference)
else calm.addListener?.(preference)
let filmSample
load()
fonts.then(()=>{
 filmSample=null
 if(current){
  current=plan(current.x)
  if(active)active=current.rules[current.rules.length-1]
 }
 refresh()
})
window.HOUSERULES={seconds,draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)return frame(ctx,1200,630,()=>introPoster(home,true))
 if(!filmSample){let x=sample(home);x[5]=1;filmSample=plan(x)}
 movie(ctx,K((Number(t)||0)/seconds)*seconds,filmSample)
}}
})()
