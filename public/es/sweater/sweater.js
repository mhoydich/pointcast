/* Take a sweater. A bear at the door, on the way somewhere, and somebody who isn’t going to let them leave without one: then a hat, then two umbrellas, then a lamp, until there’s only a nose. And at the bottom of it all, what they were really trying to say. For something hard there’s one sweater and no pile: pointcast.xyz/sweater/
 * By Astra (GPT-6.3), December 27, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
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
soundOff|sound off|sin sonido
soundOn|sound on|con sonido
retry|try sound again|probar sonido
make|make one|haz uno
start|a bear with a suitcase at the door.|un oso con su maleta en la puerta.
offer|a bear with a suitcase. one paw on the doorknob. two hands offer a sweater.|un oso con su maleta y una pata en el picaporte. dos manos le ofrecen un suéter.
hold|a bear with a suitcase. two hands hold out a sweater.|un oso con su maleta. dos manos le ofrecen un suéter.
name|name · up to 14 letters|nombre · hasta 14 letras
place|on the luggage tag, if you like · 24 letters|en la etiqueta, si quieres · 24 letras
last|a line for the door · 80 letters|una frase de despedida · 80 letras
call|call me when you get there.|llámame cuando llegues.
soft|just the sweater and my words|solo el suéter y mi frase
gentle|one sweater and your line. the extras stay here.|solo el suéter y tu frase. lo demás se queda aquí.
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
guide|pull the sweater down to take it, or tap a button.|tira del suéter hacia abajo para llevártelo o toca un botón.
wrap|slide sideways to wrap the scarf, or tap a button.|desliza de lado para poner la bufanda o toca un botón.
fit|there.|ya está.
fit2|oh. i’d rehearsed the whole argument.|¿ya? si me sabía hasta tu parte.
fits|the hands let go of the hem.|las manos sueltan el borde del suéter.
go|off you go.|anda, ve.
side|if i turn sideways…|¿y si paso de lado…?
push|one hand nudges the wool. the suitcase gets through too.|una mano empuja un poco la lana. también pasa la maleta.
out|the door closes. a coat hook swings in the quiet hall.|se cierra la puerta. un gancho se mece en el silencio de la entrada.
extra|one more thing… {thing}|y esto… {thing}
carry|a hand offers {thing}|una mano ofrece {thing}
cold|you were right. it was cold.|tenías razón. hacía frío.
warm|i'm here. i'm warm.|ya llegué. no tengo frío.
arrived|a street corner, a glowing window. the bear smiles under all that wool.|una esquina, una ventana iluminada. el oso sonríe entre tanta lana.
quietHere|a bear in a sweater on a quiet street.|un oso con su suéter en una calle tranquila.
own|my own words · 80 letters|mi frase · 80 letras
return|send my words back|enviar mi frase
again|see it again|repetir
book|the whole conversation|toda la conversación
read|in large letters|en letra grande
close|close|salir
privacy|only the link keeps this. anyone with it can read it.|solo se guarda en el enlace. quien lo tenga puede leerlo.
awake|if you’re not safe, there’s help here.|si no estás a salvo, aquí hay ayuda.
badName|a name in 1 to 14 letters, please.|pon un nombre de hasta 14 letras.
badPlace|up to 24 letters on the luggage tag.|hasta 24 letras en la etiqueta.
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
bag|a paper bag labeled “{thing}”|una bolsa de papel con la etiqueta «{thing}»
asIs|two sleeves meet around the bear.|dos mangas rodean al oso.
m2|i know. so’s the sweater.|ya sé. el suéter también.
m3|it’s the ears i’m thinking of.|lo digo por las orejas.
m4|then we’ll put the lid on.|entonces le pongo la tapa.
m5|this was already wrapped.|esto ya estaba envuelto.
m6|here. it opens with one thumb.|mira, se abre con un dedo.
m7|this one opens with the other thumb.|y este con el otro.
m8|i’ve warmed the cover.|te calenté la funda.
m9|i left the light on for you.|te dejé la luz encendida.
m10|these two go everywhere together.|estas dos van juntas a todas partes.
m11|the chair’s had this on all day.|la silla lleva todo el día con esto puesto.
m12|just the loose end.|solo esta puntita.
m13|it’s for the hat.|es para el gorro.
m14|i did the snowflake myself.|el copito lo hice yo.
m15|i kept the fringe.|le dejé los flecos.
m16|i found the other pair.|aparecieron las otras.
m17|this one was waiting its turn.|este estaba esperando su turno.
m18|one turn. well, two.|una vuelta. bueno, dos.
m19|the bobble was your idea.|lo del pompón fue idea tuya.
m20|i’ve done the tricky button.|ya va abrochado.
m21|i’ll just tuck this in.|te meto la punta por aquí.
m22|these are for waving.|estas son para decir adiós.
m23|feel how it gives.|mira cómo cede.
m24|the knot’s done.|ya tiene el nudo hecho.
m25|i’ve left an ear out.|te dejé una oreja fuera.
m26|i had a little wool left.|me sobró un poco de lana.
m27|well. quite a bit.|bueno. bastante.
m28|these were in the sleeves.|estas estaban en las mangas.
m29|this one still smells of home.|este todavía huele a casa.
m30|i know. i’m nearly done.|ya sé. ya casi termino.
m31|i know. i like doing this.|ya sé. es que me gusta.
m32|i know. this is the last one.|ya sé. este sí es el último.
bear|the bear|el oso
hall|from the hall|desde el pasillo
next|go on|seguir
reply|a reply to “take a sweater.”|respuesta a «llévate un suéter»
fromTag|the name on the tag · {name}|en la etiqueta · {name}
another|oh, and this… {thing}|ah, y esto… {thing}
lastThing|nearly forgot… {thing}|casi se me olvida… {thing}
handIn|a hand reaches in from the side.|asoma una mano por un lado.
handles|a paper bag swings in by its handles.|aparece una bolsa de papel colgada de las asas.
sweep|slide sideways or tap a button.|desliza de lado o toca un botón.
quietReply|i got your message.|leí tu mensaje.
replyHelp|send this link to the person who sent the sweater.|envía este enlace a quien te mandó el suéter.
sampleReply|this is a sample. you can try a reply here.|es un ejemplo. puedes probar una respuesta.
sock|a pair of socks on a string.|un par de calcetines unidos por un cordón.
n1|i'm fine.|estoy bien.
r1|i know. just in case.|ya sé. por si refresca.
a1|a scarf. round once, twice, and a thumb under the last turn.|una bufanda. una vuelta, otra, y un pulgar bajo la última.
n2|it's july.|es julio.
r2|this one’s for indoors.|por el aire acondicionado.
a2|a second sweater. the ears come through in the other order.|otro suéter. las orejas salen en el otro orden.
n3|i'm only going to the shop.|solo voy a la tienda.
r3|the freezer aisle.|¿y los congelados?
a3|both hands pull a hat down over the eyes.|las dos manos bajan el gorro hasta taparle los ojos.
n4|i can’t see.|no veo.
r4|i’ll tell you when we get to the step.|yo te aviso cuando venga el escalón.
a4|a flask slips under one arm.|un termo se acomoda bajo el brazo.
n5|what’s in the foil?|¿qué va en el paquete?
r5|more foil.|el papel que sobró.
a5|a silver parcel tied with a red ribbon.|un paquete de papel de aluminio con una cinta roja.
n6|it’s not raining.|no llueve.
r6|then it’s a walking stick.|pues hoy es bastón.
a6|an umbrella hooks over one arm.|un paraguas colgado de un brazo.
n7|i’ve got an umbrella.|ya llevo paraguas.
r7|that one’s for coming back.|ese es para la vuelta.
a7|an umbrella under the other arm.|otro paraguas bajo el otro brazo.
n8|i’m taking the bus.|voy en autobús.
r8|i’ve sat on those seats.|ya sé. me he sentado ahí.
a8|a hot-water bottle, buttoned into a wool cover.|una bolsa de agua caliente con funda de lana y botón.
n9|it’s still light.|aún es de día.
r9|here. now it’ll stay that way.|ten. así te dura.
a9|a lamp. it’s already on.|una lámpara. ya viene encendida.
n10|i’ve only got two hands.|solo tengo dos manos.
r10|exactly.|por eso.
a10|two mittens, joined by a string.|dos manoplas unidas por un cordón.
n11|that’s everything.|ya está todo.
r11|what about the one on the chair?|¿y la rebequita de la silla?
a11|one more sweater. two thumbs pull the hem down.|otro suéter. dos pulgares tiran del borde.
n12|you can let go now.|ya me puedes soltar.
r12|i am. very slowly.|eso hago. poquito a poco.
a12|a striped scarf goes round.|otra vuelta de bufanda, esta de rayas.
n13|i’ve got a hat on.|ya llevo gorro.
r13|this keeps it on.|este sujeta el otro.
a13|a hat settles over the first hat.|un gorro encima del otro.
n14|the door’s right there.|ahí está la puerta.
r14|there’s a draft right there.|justo ahí hay corriente.
a14|another sweater, with a little snowflake.|un suéter con un copo de nieve.
n15|it’s five minutes.|son cinco minutos.
r15|ten, counting the way back.|diez, ida y vuelta.
a15|a scarf with a long fringe.|una bufanda de flecos largos.
n16|i’ve got pockets.|tengo bolsillos.
r16|i know. i made them.|ya sé. los hice yo.
a16|another pair of mittens hangs beside the first.|otro par de manoplas cuelga junto al primero.
n17|the suitcase won’t close.|no cierra la maleta.
r17|good thing this goes on you.|menos mal que esto va por fuera.
a17|a sweater stretches over the rest.|un suéter se estira sobre los demás.
n18|i’m going south.|voy al sur.
r18|the front step faces north.|el portal da al norte.
a18|a scarf goes twice around the collar.|dos vueltas de bufanda al cuello.
n19|i’ll take a taxi.|voy en taxi.
r19|then wave the hat.|pues con el gorro lo paras.
a19|a third hat, with a bobble.|un tercer gorro con pompón.
n20|i’m late.|ya voy tarde.
r20|i’ve done up the buttons for you.|ya te abroché los botones.
a20|a sweater, already buttoned.|un suéter con los botones abrochados.
n21|i’ll be indoors.|estaré dentro.
r21|that’s where the doors are.|ahí es donde están las puertas.
a21|a hand tucks in the end of the scarf.|una mano mete la punta de la bufanda.
n22|i’ll keep my hands in my pockets.|dejo las manos en los bolsillos.
r22|and how will you wave?|¿y cómo me dices adiós?
a22|mittens with room to wave.|manoplas para decir adiós.
n23|it’s been folded up for years.|lleva años en el cajón.
r23|the wool remembers how.|la lana ya sabe.
a23|the wool gives a little.|la lana cede un poco.
n24|it’s just across the street.|solo cruzo la calle.
r24|that’s the shady side.|de ese lado da la sombra.
a24|another scarf with a knot.|otra bufanda con nudo.
n25|i like the breeze.|me gusta el aire.
r25|i’ll leave one ear out.|te dejo una oreja fuera.
a25|a hat leaves one ear out.|un gorro deja una oreja fuera.
n26|i’ll call if i need anything.|si necesito algo, te llamo.
r26|you can call if you don’t.|y si no, también.
a26|a sweater with a cable down the front.|un suéter con una trenza en medio.
n27|it’ll be warm on the train.|en el tren hace calor.
r27|this is for the platform.|esta es para el andén.
a27|a scarf goes over the last one.|una bufanda sobre la anterior.
n28|whose mittens are these?|¿de quién son estas manoplas?
r28|yours. i’ve just decided.|tuyas. desde ahora.
a28|a pair of lined mittens.|unas manoplas con forro.
n29|i can borrow one.|me prestan uno.
r29|here. borrow mine.|ten. te presto el mío.
a29|another sweater, soft at the neck.|otro suéter de cuello suave.
n30|i’m practically there.|ya casi llego.
r30|this is for the “practically.”|esta es para el «casi».
a30|one more scarf.|una bufanda más.
n31|i really am fine.|de verdad que estoy bien.
r31|i know. i like doing this.|ya sé. es que me gusta.
a31|two hands fold the brim of a hat.|dos manos doblan el borde de un gorro.
n32|is that the last one?|¿es el último?
r32|on this hook, yes.|en esta percha, sí.
a32|one last sweater. the hook is bare.|un último suéter. la percha queda vacía.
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
// Evaluate the words locally. No separate safety flag goes in the link.
function needsLight(value){
 const s=plain(value.slice(0,4096)).replace(/\b(?:(?:me quiero morir|quiero morirme) de (?:la )?risa|dying to (?:get|go|see)|(?:want|going) to die laughing|no (?:estoy|estamos) segur[ao]s? (?:de|del|si|que|cual|cuando|como)|(?:necesito ayuda|please help me|help me please) (?:con (?:la maleta|el equipaje|los deberes)|to pack|packing|with (?:my bag|the bags|my luggage)))\b/g,' ')
 if(/\b(?:suicid\w*|kill myself|self harm|hurt(?:ing)? myself|end (?:it all|my life)|(?:want|wanna|going|ready) (?:to )?die|dont want to (?:live|be alive|wake up)|wish i (?:was|were) dead|(?:cant|cannot) (?:go on|keep myself safe|do (?:this|it|any of it) any ?more)|(?:not|dont feel|isnt|arent|never feel) safe|unsafe|in (?:immediate )?danger|(?:scared|afraid) (?:of (?:him|her|them)|to (?:go|come|return) home)|(?:hit|hits|hurt|hurting|hurts|abusing|threatened|threatening|beating) (?:me|us)|wont let me leave|being abused|being followed|i cant get out|(?:i |we )?cant go home|hurting me|threatens me|trying to kill me|im being hurt|help me please|please help me|i need help now)\b/.test(s))return true
 return /\b(?:no (?:estoy|me siento|estamos|nos sentimos) (?:a salvo|segur[oa]s?)|en peligro|corro peligro|no quiero (?:vivir|seguir viviendo|despertar)|quiero (?:morir\w*|matarme|desaparecer)|quitarme la vida|hacerme dano|me quiero (?:morir|matar)|(?:me|nos) (?:esta |estan )?(?:pega|pegan|pego|pegando|golpea|golpeo|golpeando|hace dano|hizo dano|lastima|amenaza|amenazando|amenazo|sigue|quiere matar)|tengo miedo (?:de |a )?(?:volver|ir a casa|regresar|mi pareja)|no me dejan salir|no puedo (?:mas|salir|volver a casa)|necesito ayuda (?:ya|ahora|urgente)|auxilio|socorro)\b/.test(s)||/^(?:necesito ayuda|ayudame|help me)$/.test(s)||/죽고 싶|안전하지|살려줘|خطر على حياتي|لست بأمان|أريد أن أموت|🆘/u.test(value)
}

const plain=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[’']/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
function hard(s){
 const a=plain(s).replace(/\b(?:died laughing|dying to (?:go|get|see)|to die for|death by chocolate|memorial day|dying (?:of laughter|to meet|to visit)|me muero de (?:ganas|risa)|de muerte de risa|border collie|border of (?:the )?(?:blanket|sweater)|deportes?|polideportivo|refugio de montana)\b/g,' ')
 if(needsLight(s)||/🏥|⚰|🪦|병원|장례|مستشفى|جنازة|نزوح|病院|医院|葬礼/u.test(s))return true
 if(/\b(?:hospitals?|hospitales|hospitalari[oa]s?|hospitaliz\w*|hospice|hospicio|funeral\w*|cemeter\w*|memorial|mourning|grie[fv]\w*|burial|(?:the|a|his|her|their) wake|wake service|died|dying|death|passed away|graveyard|chemo\w*|cancer|surgery|icu|emergency|clinic\w*|rehab(?:ilitation)?|detox|infirmary|nursing home|medical ward|dialysis|treatment|palliative|miscarriage|stillbirth|lost (?:my|our|your|the) (?:baby|child|dad|mum|mom|father|mother|sister|brother)|last goodbye|final goodbye|say goodbye for good)\b/.test(a))return true
 if(/\b(?:tanatorio|velorio|velatorio|entierro|cementerio|sepelio|fallec\w*|muerte|murio|murieron|luto|duelo|urgencias|cirugia|quimio\w*|cuidados (?:intensivos|paliativos)|uci|operacion|rehabilitacion|desintoxicacion|tratamiento|dialisis|internar\w*|ingresad[oa]|perdi (?:a|el bebe)|ultimo adios|ultimo viaje|despedida final)\b/.test(a))return true
 if(/\b(?:evacua\w*|exile|refugees?|deport(?:ed|ation|ing|ar\w*|acion|ad[oa]s?)|prison|detention|flee(?:ing)?|shelter|war|evict\w*|escaping|made (?:me|us) leave|leaving because|had no choice|displaced|asylum|forced (?:out|to)|no choice|nowhere to go|not by choice|leaving home for good|kicked (?:me|us) out|have to leave home|cant go (?:home|back)|albergue|exilio|refugiad[oa]s?|guerra|huir|huyendo|desalojo|desahucio|a la fuerza|me echan de casa|me echaron|me obligaron|nos tuvimos que ir|me tuve que ir|tuve que irme|sin querer ir\w*|no (?:puedo|puedes) volver|sin (?:casa|opcion)|me tengo que ir de casa)\b/.test(a))return true
 return /^(?:wake|ward|the ward|el hospital|la frontera|frontera|the border|border)$/.test(a)||/\b(?:cross(?:ing)? (?:the )?border|(?:to|at) the border|(?:cruzar|cruzando|a|en) la frontera|(?:the|my|your) (?:last )?will|(?:your|my|the) (?:medication|meds|medicine)|medication|testamento|medicacion|medicamentos?|tus medicinas)\b/.test(a)
}
function check(v){
 if(!Array.isArray(v))throw 0
 if(v.length===5&&v[0]===2){
  const [,name,note,count,soft]=v
  if(!valid(name,14)||![1,2,3].includes(note)&&!valid(note,80)||typeof soft!=='boolean'||
   !Number.isInteger(count)||count<0||count>32||soft&&(note===1||count!==0)||!soft&&note===3||G.write(v).length>4000)throw 0
  const msg=typeof note==='string'?note:'',help=needsLight(msg)||needsLight(name),quiet=soft||help||hard(msg)
  return {name,place:'',line:'',things:[],note,count:quiet?0:count,quiet,help}
 }
 if(v.length!==8)throw 0
 const [ver,name,place,line,things,soft,note,count]=v
 if(ver!==1||!valid(name,14)||place!==''&&!valid(place,24)||line!==''&&!valid(line,80)||
  !Array.isArray(things)||things.length>3||!things.every(s=>valid(s,24))||typeof soft!=='boolean'||
  !Number.isInteger(count)||count<0||count>32||!['',1,2].includes(note)&&!valid(note,80)||
  note===''&&count!==0||G.write(v).length>4000)throw 0
 const fields=[place,line,...things,typeof note==='string'?note:'']
 const quiet=soft||fields.some(hard),help=[name,...fields].some(needsLight)
 if(note)return {name,place:'',line:'',things:[],quiet:quiet||help,note,count:quiet||help?0:count,help}
 return {name,place,line,things:quiet||help?[]:things,quiet:quiet||help,note,count:0,help}
}
function packet(x,note=x.note,count=x.count){
 if(note){
  const q=x.quiet||typeof note==='string'&&hard(note)
  return [2,x.name,note,q?0:count,q]
 }
 return [1,x.name,x.place,x.line,x.things,x.quiet,'',0]
}
const url=v=>location.origin+'/es/sweater/you/#'+G.write(v)
const closing=x=>x.line||L('call'),answer=x=>x.note===1?L('cold'):x.note===2?L('warm'):x.note===3?L('quietReply'):x.note
const tag=x=>x.place?L('to',{name:iso(x.name),place:iso(x.place)}):x.name
const demo=check([1,L('sample'),L('shop'),'',[],false,'',0])
const kinds='knit scarf knit hat flask foil left right bottle lamp gloves knit scarf hat knit scarf gloves knit scarf hat knit scarf gloves knit scarf hat knit scarf gloves knit scarf hat knit'.split(' ')
const turn=i=>min(i,32)
function object(s){
 const t=plain(s)
 if(/^(?:a hug|hug|un abrazo|abrazo|un abrazo fuerte)$/.test(t)||/^(?:🫂|🤗)$/u.test(s))return 'hug'
 if(/^(?:(?:a pair of |my |your )?socks|(?:mis |tus )?(?:calcetines|calcetas))$/.test(t)||s==='🧦')return 'socks'
 if(/^(?:mittens|gloves|guantes|manoplas)$/.test(t))return 'gloves'
 if(/\b(?:soup spoon|soup bowl|cuchara de sopa|apple pie|apple juice|book of|glove box)\b/.test(t))return 'bag'
 if(s==='🍲'||s==='🥣')return 'soup'
 if(s==='🔑')return 'key'
 if(/\b(scissors|tijeras)\b/.test(t)||s.includes('✂'))return 'snip'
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
 g.textAlign='center';g.textBaseline='middle';g.direction=G.way(s);g.fillStyle=f
 const m=g.measureText(s),l=m.actualBoundingBoxLeft??m.width/2,r=m.actualBoundingBoxRight??m.width/2
 const a=m.actualBoundingBoxAscent??z/2,b=m.actualBoundingBoxDescent??z/2
 at(x,y,min(1,(w-2)/max(1,l+r)),0,min(1,z/max(1,a+b)))
 g.fillText(s,(l-r)/2,(a-b)/2);up()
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
  piece('hand',920,260,-646,-90,()=>{
  fibre('-640 -80L-95 -44Q-68 -10 -95 44L-640 102Z',2,270)
  for(let i=0;i<3;i++)star(-158-i*52,0,.76)
  at(-101,-47,1,PI/2);ribs(45,-10,91,48,2);up()
  P(grad(-8,-38,2,40,'#ffe1aa','#f0ab75','#b96345'),'-87 -27Q-53 -22 -34 -32Q-12 -43 31 -48C50 -49 54 -35 39 -29L17 -22L56 -31C75 -36 80 -17 66 -10Q81 1 61 10Q71 22 48 30Q2 53 -51 33L-86 27Z','#70312a',3)
  Ls('#b96047','63 -10Q44 -4 25 -1M61 10Q41 15 23 15',2)
  })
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
function arm(j,n,paw,street,k){
 // Pivot at the shoulder, allowing the elbows to lift as things accumulate.
 const v=K(n/11)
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
  piece('arm'+k,234,156,-43,-62,()=>{
  fibre('-7 -43Q35 -63 130 -37L130 37Q34 59 -7 45Q-49 -3 -7 -43Z',k,110)
  at(99,-1,1,PI/2);ribs(0,-36,80,36,k);up()
  })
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
 case 'socks':
  Ls(ivory,'-38 -45Q0 -119 38 -45',4)
  for(const j of [-1,1]){
   at(j*39,0,j,.13*j,1)
   fibre('-29 -44H26V19L56 36Q75 66 27 69L-31 48Z',j>0?2:0,49)
   ribs(0,-54,63,26,j>0?2:0);star(0,0,.73);up()
  }
  break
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
  a.onload=()=>{clearTimeout(timer);pictures[id]=a;resolve();if(!motion&&!drag&&!current.quiet)refresh()}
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
function mittens(i,u){
 const j=layers[i].rank
 at([0,222,10,194][j],[0,-35,-85,-124][j])
 objectAt('gloves',u);up()
}
function objectAt(k,u,label='',index=-1){
 if(k==='hug'){
  const close=ease(u/.36)-ease((u-.66)/.34)
  if(close>0)for(const front of [false,true])pair(0,603,565-480*close,.15,front,.9)
  return
 }
 const [x,y,z,r]=index<0?slots[k]:[[-54,742,.84,-.11],[228,749,.83,.14],[91,753,.86,0]][index]
 const j=x<0?-1:1,a=ease(u/.82),dx=mix(j*565,x,a),dy=y-78*sin(PI*a)
 const h=dx+j*(k==='left'||k==='right'?17:51)+j*520*ease((u-.77)/.23)
 if(u<1)hand(h,dy,-j,-.07*j,1)
 at(dx,dy,z,r+j*(1-a)*.41)
 if(k==='left'||k==='right'){g.translate(-x,-y);umbrella(j)}
 else if(k==='gloves'||k==='bottle'||k==='socks')piece(k,300,300,-120,-120,()=>prop(k))
 else prop(k,label)
 up()
 if(u<1)hand(h,dy,-j,-.07*j,1,true)
}
function offer(u=0,soft=false){
 const a=ease(u/.33),x=mix(-140,0,a),y=mix(soft?633:588,129,a)
 const pull=ease((u-.28)/.57),settle=sin(PI*ease((u-.75)/.25))
 const top=mix(y,538,pull)-19*settle
 const w=126+43*sin(PI*pull)+22*pull,h=134+129*pull+31*sin(PI*pull)+26*settle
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
const layers=kinds.map((type,i)=>{
 const rank=kinds.slice(0,i).filter(k=>k===type).length
 const yarn=type==='knit'?[0,2,3,1,5,4,2,3,1,0]:type==='scarf'?[1,0,2,4,5,1,3,2]:[3,1,5,2,0]
 return {rank,color:yarn[rank],width:148+rank*12,top:538+rank,bottom:801-13*rank}
})
const pieces=new Map()
function piece(key,w,h,x,y,paint){
 if(!pieces.has(key))pieces.set(key,use(sheet(w,h),()=>{g.scale(1.25,1.25);g.translate(-x,-y);paint()}))
 g.drawImage(pieces.get(key),x,y,w/1.25,h/1.25)
}
function cap(i,y,w){
 at(0,y,w/165)
 piece('h'+i,440,350,-176,-240,()=>hat(0,165,layers[i].color));up()
}
function wrapBand(i,y,w){
 at(0,y,w/176)
 piece('s'+i,500,200,-200,-80,()=>{
  band(0,176,layers[i].color,i)
  if(i===24)fibre('-24 -21L18 -20L28 14L-13 30Z',layers[i].color,25)
 })
 up()
}
function pullOn(i,w,top,bottom){
 shirt(layers[i].color,w,top,bottom)
 if(i===20)for(let j=0;j<4;j++)O(gold,0,top+(bottom-top)*(.24+.16*j),6,6,0,dark,1.5)
}
function dress(k,n,u,w,y,street){
 const a=ease((u-.08)/.72),exit=540*ease((u-.79)/.21),bounce=sin(PI*ease((u-.7)/.3))
 if(k==='knit'){
  const v=layers[n],top=mix(65,v.top,a)-bounce*31
  const width=mix(102,v.width,a)+61*sin(PI*a),h=mix(206,v.bottom-v.top,a)+32*bounce
  pair(0,top+h-31,width+exit,.12,false)
  pullOn(n,width,top,top+h)
  pair(0,top+h-31,width+exit,.12,true,.7)
 }else if(k==='hat'){
  const j=layers[n].rank,v=mix(-32,(street?388:440)-23*j,a)+bounce*26
  const d=168+6*j+exit+21*sin(PI*a)
  pair(0,v,d,-.22,false);cap(n,v,d-exit);pair(0,v,d,-.22,true,.7)
 }else if(k==='scarf'){
  const l=w*1.08,r=-l*cos(3*PI*a),t=sin(PI*a)
  hand(r+24+exit,y+33*sin(T*a)-21,-1,-.2,1)
  at();g.beginPath();g.rect(-l-20,y-130,a<1/3?l+20+r:2*l+40,314);g.clip()
  wrapBand(n,y,w)
  if(a>2/3){
   g.beginPath();g.rect(-l-20,y-130,l+20+r,314);g.clip()
   wrapBand(n,y+25*(1-a),w)
  }
  up()
  if(u<.85&&!(a>1/3&&a<2/3)){
   at(r,y,.87,-1.26*(1-a)-.3*t)
   fibre('-38 -27H30L44 255H-32Z',layers[n].color,42);up()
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
 const old=done>=0,settling=moving&&k==='knit'&&u>=.8
 const top=settling?n:done
 let coat=top
 while(coat>0&&kinds[coat]!=='knit')coat--
 for(const j of [-1,1])arm(j,level+(old?1:n===0?ease((u-.52)/.3):0),true,street,layers[max(0,coat)].color)
 O(grad(-120,555,121,747,'#faca78','#ba612c','#7c3317'),0,663,135,144,0,dark,5)
 O('#efae61',0,686,87,95)
 for(let i=0;i<=done;i++)if(kinds[i]==='knit'){
  const v=layers[i];pullOn(i,v.width,v.top,v.bottom)
 }
 if(settling){
  if(n===0)offer(u,x.quiet)
  else dress(k,n,u,w,y,street)
 }
 for(let i=6;i<=7&&i<=done;i++)objectAt(kinds[i],1)
 caseOf(x)
 if(level>1)Ls('#783626','-211 668L'+(-167-min(level,11)*10)+' '+(649-min(level,11)*9),14)
 head(n,u,t,street)
 const bands=[],caps=[]
 for(let i=1;i<=done;i++){
  if(kinds[i]==='scarf')bands.push(i)
  if(kinds[i]==='hat')caps.push(i)
 }
 const wrapping=moving&&k==='scarf'?ease((u-.08)/.72):0
 const line=street?579:538-lift
 const span=i=>163+layers[i].rank*10+min(level,11)*2
 if(bands.length){
  tail(552,w)
  bands.forEach((i,j)=>wrapBand(i,line+21*(bands.length-1-j+wrapping),span(i)))
 }
 for(const i of [4,5,8,9])if(i<=done)objectAt(kinds[i],1)
 for(let i=10;i<=done;i++)if(kinds[i]==='gloves')mittens(i,1)
 caps.forEach((i,j)=>cap(i,(street?388:440)-23*j,168+6*j))
 if(done>=25){
  at(-171,329,1,-.23);g.drawImage(ear,-56,-56,112,112);up()
 }
 if(!street&&done>=3)nose(464)
 if(street&&done>=1)Ls(dark,'-26 495Q0 522 26 495',4)
 if(n===-1||n===0&&moving&&!settling){
  const a=p.bring??1
  at(-427*(1-a),90*(1-a));g.globalAlpha*=a;offer(n===-1?0:u,x.quiet);up()
 }else if(moving&&!settling){
  if(k==='gloves')mittens(n,u)
  else dress(k,n,u,k==='scarf'?span(n):w,line,street)
 }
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
 const a=[],n=x.quiet?0:12+x.things.length
 for(let j=0;j<n;j++)a.push(1.04+9.33*(.7*j/n+.3*(1-(1-j/n)**2)))
 return a
}
function movie(c,t,x){
 let p={n:-1,u:1,t,extras:0,bring:ease((t-.23)/.71)},caption=''
 if(c.canvas.width>c.canvas.height)p={n:11,u:1,t:2,extras:0}
 else if(x.note){
  p={n:x.count,u:1,t:x.quiet?1:t,extras:0,street:true};caption=answer(x)
 }else if(x.quiet){p={n:-1,u:1,t:1,extras:0,bring:1};caption=closing(x)}
 else{
  const a=timing(x)
  for(let i=0;i<a.length;i++)if(t>=a[i]){
   const u=K((t-a[i])/((a[i+1]||10.37)-a[i]))
   if(i<12){p.n=i;p.u=u}
   else{p.u=1;p.extras=i-12+u}
  }
  p.exit=max(0,t-10.52)
  if(t>=13.06)caption=closing(x)
 }
 frame(c,x,p,x.pics||pictures)
 if(caption)use(c.canvas,()=>{
  g.setTransform(c.canvas.width/800,0,0,c.canvas.height/1000,0,0)
  const rows=G.fold(caption,19,5),s=min(62,292/rows.length);let y=x.note?866:x.quiet?124:368,h=rows.length*s*1.19
  y=min(y,964-h*.5);g.globalAlpha=x.quiet?1:ease((t-(x.note?0:x.quiet?2:13.06))/.43)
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
  if(x.quiet)return b
  play(0,16,.016,0,0,1,.04)
  if(x.note||x.quiet)wool(1)
  else{timing(x).forEach((t,i)=>foley(t,i===2?'zip':i<12?kinds[i]:object(x.things[i-12])));shut(10.52)}
 }else if(kind==='door')shut(0)
 else foley(0,kind)
 for(let i=0;i<a.length;i++)a[i]=Math.tanh(a[i]*3)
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
  let ran=false
  function state(){
   if(a!==ac)return
   if(a.state==='running')ran=true
   else if(ran||a.state==='interrupted'||a.state==='closed')fail(a)
  }
  const ping=a.createBufferSource()
  ping.buffer=a.createBuffer(1,1,a.sampleRate);ping.connect(a.destination);ping.start()
  a.onstatechange=state
  a.resume().then(state,()=>fail(a));state()
  setTimeout(()=>{if(ac===a&&(!ran||a.currentTime<=start))fail(a)},1500)
 }catch{fail(a)}
}
S.onclick=()=>{
 if(away||job||current.quiet)return
 retry=false;on=!on
 if(on){listen();effect('wool')}else hush()
 label()
}
document.addEventListener('click',e=>{
 if(e.isTrusted&&e.target!==S&&on&&!ac&&!current.quiet&&!job&&!away)listen()
},true)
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
 if($('#giftWords'))set('#giftWords','')
 if(ac)hush()
 no=0;historyLines=[];$('#script div').replaceChildren();script.open=false
 pos={n:-1,u:1,t:1,extras:0}
}
let still=null,wait
function draw(){
 if(away||job||G.reading())return
 const active=drag||motion
 if(!active){
  const w=4*round(min(880,max(320,C.getBoundingClientRect().width*min(devicePixelRatio||1,2)))/4)
  if(w!==C.width){C.width=w;C.height=w*5/4}
 }
 if(current.quiet){const k=+!!current.note;if(!still?.[k]&&!pictures[k]&&performance.now()<3500){clearTimeout(wait);wait=setTimeout(draw,120);return}if(!still?.[k])still=pictures.slice()}
 else still=null
 const art=still||(active?(active.pics??=pictures.slice()):pictures)
 frame(C.getContext('2d'),current,pos,art)
}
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
 if(u===1){motion=null;last=0;m.done();if(!motion&&m.pics?.some((p,i)=>p!==pictures[i]))draw()}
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
 if(current.quiet||!inPlay&&s!=='busy')straight.hidden=true
 Q.hidden=!inPlay||current.quiet
 S.hidden=!!current.quiet
 if(current.quiet){on=retry=false;hush()}
 set('#error','');set('#tag',s==='make'?'':tag(current))
 A.hidden=!current.help
 set('h1',L('title'));document.title=L('title')
 if(s!=='pause')set('#voice','')
}
function say(text,alt){
 set('#voice',text||alt||'')
 C.setAttribute('aria-label',alt||L('start'))
}
const bearSays=s=>L('bear')+' — '+s,hallSays=s=>L('hall')+' — '+s
function record(...lines){
 const v=lines.filter(Boolean).join('\n')
 if(!v)return
 historyLines.push(v)
 const e=make($('#script div'),'p',v);e.dir='auto'
 script.hidden=false
}
function big(v){
 const first=!$('#bigger')
 release();stop();hush();G.bigger(v)
 const d=$('#bigger')
 if(first)G.fit(d)
 d.setAttribute('aria-label',L('read'));set('#bigger button',L('close'));d.onclose=refresh
 $('#giftWords').focus({preventScroll:true});d.scrollTop=0
}
function reading(v,id){
 const e=button(W,id,()=>big(v),'bare','read')
 e.dir='auto';e.textContent=v;e.setAttribute('aria-label',v+' · '+L('read'))
}
const straight=button(X,'skip',()=>finish(true),'bare')
W.before(straight)
function skip(){straight.hidden=false}
function offerStart(x,example=false,fromMaker=false){
 reset();isDemo=example;author=fromMaker;current=x
 begin('offer')
 if(x.quiet){
  reading(closing(x),'lineEnd');say(closing(x),L('hold'))
  endActions()
 }else{
  say(hallSays(L('title')),L('offer'))
  record(L('offer'),hallSays(L('title')));choices()
 }
 refresh()
}
function choices(){
 const first=pos.n<0,i=turn(no+1),lastHook=no===32
 if(!first){
  const a=$('#lastNo').textContent,b=$('#say').textContent
  begin('pause');make(W,'p',a,'lastNo');make(W,'p',b,'say')
 }
 const a=row()
 if(!lastHook)button(a,'no',()=>dressNext(false),'main','n'+i)
 button(a,'take',()=>dressNext(true),lastHook?'main':'',first?'try':'leave')
 if(!first)button(a,'fine',()=>{
  if(!lastHook)return dressNext(false,0,true)
  record(bearSays(L('n1')));extras(0)
 },'bare','n1')
 Q.hidden=lastHook
 Q.className=first?'offered':''
 if(!lastHook)make(W,'p',L(first?'guide':kinds[i]==='scarf'?'wrap':'sweep'),'guide')
 skip()
 if(author)button(X,'edit',()=>maker(true))
 if(!first)focusChoice($('#no')||$('#take'))
}
function focusChoice(b){
 b.focus({preventScroll:true})
 const r=b.getBoundingClientRect()
 if(r.top<0||r.bottom>innerHeight)b.scrollIntoView({block:'nearest'})
}
function layer(i,u){pos={n:i,u,t:1+i*.43+u*.38,extras:0}}
function wear(i,start,done){
 const len=(i===0?1.37:kinds[i]==='scarf'?1.12:.95)*(1-start)
 run(max(.15,len),u=>layer(i,mix(start,1,u)),done,i===2?'zip':kinds[i])
}
function beat(next){
 if(!calm.matches)return next()
 focusChoice(button(W,'next',next,'main'))
}
function dressNext(yes,start=0,fine=false){
 if(motion||job||away||!['offer','pause'].includes(mode))return
 release()
 const first=no===0
 if(yes&&!first){record(bearSays(L('leave')));extras(0);return}
 begin('busy');skip()
 if(yes){
  record(bearSays(L('try')),L('first'))
  make(W,'p',L('try'),'lastNo');say(bearSays(L('try')),L('first'))
  wear(0,start,()=>{
   const a=bearSays(L('fit')),b=hallSays(L('fit2'))
   record(a,b,L('fits'))
   set('#lastNo',L('fit'));make(W,'p',L('fit2'),'say');say([a,b,L('fits')].join(' '),L('fits'))
   beat(()=>run(2.4,()=>{},()=>extras(0)))
  })
  return
 }
 no=turn(no+1)
 const a=L(fine?'n1':'n'+no),b=L((fine?'m':'r')+no),d=L('a'+no)
 const lines=[bearSays(a),hallSays(b),first?L('first'):'',d].filter(Boolean)
 record(...lines)
 make(W,'p',a,'lastNo');make(W,'p',b,'say')
 say(lines.join(' '),d)
 const next=()=>wear(no,first?max(0,start*2-1):start,choices)
 if(first&&start<.5)wear(0,2*start,next);else next()
}
function extras(i){
 if(i>=current.things.length)return exitDoor()
 begin('busy');skip()
 const s=current.things[i],k=object(s),v={thing:iso(s)}
 const phrase=L(['extra','another','lastThing'][i],v)
 const alt=k==='hug'?L('asIs'):k==='bag'?L('bag',v):k==='socks'?L('sock'):L('carry',v)
 const action=k==='hug'||k==='socks'?alt:L(k==='bag'?'handles':'handIn')
 make(W,'p',phrase,'say');record(hallSays(phrase),action)
 say([hallSays(phrase),action].filter(Boolean).join(' '),alt)
 run(1.7,u=>{pos.extras=i+(calm.matches&&k==='hug'?.5:ease(u*1.36))},()=>{
  beat(()=>{pos.extras=i+1;extras(i+1)})
 },k)
}
function exitDoor(){
 begin('busy');skip()
 const tight=pos.n>=3,a=L(tight?'side':'go'),b=tight?L('push'):''
 const line=tight?bearSays(a):hallSays(a)
 make(W,'p',a,'say');record(line,b);say([line,b].filter(Boolean).join(' '),b||a)
 beat(()=>run(3.2,u=>{pos.exit=u*3.2},()=>finish(false),'door'))
}
function finish(jump){
 stop();release();motion=null;if(jump)hush()
 if(jump){pos.n=no;pos.u=1;pos.extras=current.things.length}
 pos.exit=3.2
 begin('end')
 record(L('out'),hallSays(iso(closing(current))))
 reading(closing(current),'lineEnd');say(closing(current),L('out'))
 endActions();refresh();focusTop()
}
function endActions(){
 if(!author){
  const a=row()
  if(isDemo)make(W,'p',L('sampleReply'))
  if(!current.quiet)button(a,'cold',()=>respond(1),'main')
  button(a,'warm',()=>respond(current.quiet?3:2),current.quiet?'main':'',current.quiet?'quietReply':'warm')
  const l=make(W,'label',L('own'))
  const e=make(l,'textarea','','own')
  e.rows=2;e.dir='auto';e.autocomplete='off';e.setAttribute('aria-describedby','error')
  const input=()=>{set('#error','');light(current.help||needsLight(e.value))}
  e.oninput=ev=>{if(!ev.isComposing)input()};e.oncompositionend=input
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
 if(away||job)return
 const a=packet(current,v,no)
 if(G.write(a).length>4000){set('#error',L('short'));return}
 const x=check(a),before=current,count=no,lines=historyLines.slice(),text=$('#own').value
 ready(x,()=>{
  if(job||away)return
  offerStart(before,isDemo)
  if(!before.quiet){
   no=count;pos={n:count,u:1,t:2,extras:before.things.length,exit:3.2}
   historyLines=[];$('#script div').replaceChildren()
   begin('end')
   for(const line of lines)record(line)
   reading(closing(before),'lineEnd');say(closing(before),L('out'));endActions();refresh()
  }
  $('#own').value=text;$('#own').dispatchEvent(new Event('input'));focusTop()
 })
 if(!isDemo&&!x.help)send()
}
function ready(x,reply=false){
 reset();current=x
 if(!reply)isDemo=false
 begin('ready')
 if(x.note){
  const title=L('reply')
  set('h1',title);document.title=title
  set('#tag',L('fromTag',{name:iso(x.name)}))
  pos={n:x.count,u:1,t:2,street:true,extras:0}
  reading(answer(x),'answer')
  say(answer(x),L(x.quiet?'quietHere':'arrived'))
  if(!reply||isDemo)show('#tools',false)
  if(reply){
   if(!isDemo)make(W,'p',L('replyHelp'))
   button(X,'back',reply,'','cancel')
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
 set('#bad','');current=demo;begin('make');preview();focusTop();$('#name').focus()
 button(X,'cancel',load)
}
function formData(){
 const [name,place,line,...a]=fields.map(val)
 const things=a.filter(Boolean),soft=$('#soft').checked
 return [1,name,place,line,things,soft,'',0]
}
function preview(){
 const v=formData(),texts=[v[2],v[3],...v[4]]
 const help=[v[1],...texts].some(needsLight),quiet=v[5]||help||texts.some(hard)
 light(help);show('#calm',quiet)
 if(quiet&&(on||retry)){on=false;retry=false;hush()}
 S.hidden=quiet
 $('#more').hidden=quiet&&!v[4].length&&!$('#more').open
 current={...demo,name:valid(v[1],14)?v[1]:'',place:valid(v[2],24)?v[2]:'',quiet,help}
 C.setAttribute('aria-label',L(quiet?'hold':'offer'))
 set('#error','');draw()
}
M.oninput=e=>{if(!e.isComposing)preview()}
M.oncompositionend=preview
M.onsubmit=e=>{
 e.preventDefault()
 if(mode!=='make'||away||job)return
 preview()
 const v=formData()
 if(current.quiet){v[4]=[];v[5]=true}
 for(const [i,id] of fields.entries()){
  if(current.quiet&&i>=3)continue
  const s=val(id)
  if((i===0||s)&&!valid(s,[14,24,80,24,24,24][i])){
   set('#error',L(['badName','badPlace','badLine'][i]||'badThing'))
   if(i>=3)$('#more').open=true
   const field=$('#'+id);field.focus();field.scrollIntoView({block:'center'});return
  }
 }
 if(G.write(v).length>4000){set('#error',L('short'));return}
 ready({...check(v),help:current.help})
}
$('#make').onclick=()=>maker()
function cancelDrag(){
 if(!drag)return
 release();refresh()
}
document.addEventListener('pointerdown',e=>{
 if(drag&&e.pointerId!==drag.id)cancelDrag()
},true)
Q.onpointerdown=e=>{
 if(drag||e.button||!e.isPrimary||motion||job||away||Q.hidden||no>=32)return
 try{Q.setPointerCapture(e.pointerId)}catch{return}
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,w:max(1,C.getBoundingClientRect().width),i:turn(no+1),v:0,prev:pos}
}
function pull(e){
 const d=drag,x=abs(e.clientX-d.x),y=e.clientY-d.y
 if(!d.axis){
  if(max(x,abs(y))<10)return
  if(!no&&y>1.35*x)d.axis='down'
  else if(x>1.35*abs(y))d.axis='across'
  else return cancelDrag()
 }
 const take=d.axis==='down',along=take?y:x,across=take?x:abs(y)
 if(across>max(17,along))return cancelDrag()
 d.v=K((along-8)/(.38*d.w))
 if(calm.matches)return
 if(take)layer(0,d.v)
 else if(!no&&d.v<.5)layer(0,d.v*2)
 else layer(d.i,no?d.v:2*d.v-1)
 if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})
}
Q.onpointermove=e=>{if(e.pointerId===drag?.id)pull(e)}
Q.onpointerup=e=>{
 if(e.pointerId!==drag?.id)return
 pull(e)
 if(!drag)return
 const {v,axis}=drag
 release();stop()
 if(v<.35)return draw()
 dressNext(axis==='down',calm.matches?0:v)
}
Q.onpointercancel=Q.onlostpointercapture=e=>{if(e.pointerId===drag?.id)cancelDrag()}
addEventListener('resize',()=>{if(drag)cancelDrag();else if(!motion)draw()})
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
  F.textContent=L(file?'save':prepared?'tap':'film');refresh()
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
 if($('#giftWords'))set('#giftWords','')
 M.reset();$('#more').open=false;still=null;author=false
 on=false;retry=false;hush();set('#bad','')
 if(href.includes('#')||/\/you(?:\/index\.html|\/)?$/.test(location.pathname)){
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
function preference(){release();refresh()}
if(calm.addEventListener)calm.addEventListener('change',preference);else calm.addListener?.(preference)
for(const [id,k] of Object.entries({make:'make',who:'name',where:'place',last:'last','check span':'soft',calm:'gentle','more summary':'more',ready:'ready',awake:'awake',send:'send','script summary':'book',privacy:'privacy'}))set('#'+id,L(k))
$('#line').placeholder=L('call')
for(let i=0;i<3;i++){
 const lab=make($('#more div'),'label',L('add')),e=make(lab,'input','','thing'+i)
 e.dir='auto'
}
for(const [i,id] of fields.entries()){
 const a=$('#'+id)
 a.setAttribute('aria-describedby','error')
 a.setAttribute('autocorrect','off');a.spellcheck=false
 if(i>2)a.setAttribute('aria-label',L('add')+' · '+(i-2))
}
function light(show){
 if(A.hidden===show){
  A.hidden=!show
  set('#voice',show?L('awake'):'')
 }
}
function fitField(){
 const a=document.activeElement,v=window.visualViewport
 if(!v||!a?.matches('textarea,input')||v.scale>1.05)return
 requestAnimationFrame(()=>{
  if(!a.isConnected||document.activeElement!==a)return
  const r=a.getBoundingClientRect()
  if(r.bottom>v.offsetTop+v.height-8||r.top<v.offsetTop+8)a.scrollIntoView({block:'center'})
 })
}
window.visualViewport?.addEventListener('resize',fitField)
document.addEventListener('focusin',fitField)
load()
const loaded=Promise.all([fonts,artReady]).then(()=>{if(!motion&&!drag)draw()})
window.sweater={seconds:16,ready:loaded,draw:(ctx,t)=>movie(ctx,16*K((+t||0)/16),demo)}
})()
