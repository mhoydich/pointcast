/* The pigeons like you. Somebody tells two pigeons on a windowsill something good about a friend, and when the friend opens the window the two of them are already talking about it, and haven’t noticed. Only good things: anything else they don’t pass on: pointcast.xyz/pigeons/
 * By Astra (GPT-6.3), December 27, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#sill'),S=$('#sound'),F=$('#film'),post=$('#post'),form=$('#maker'),
 home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 reduced=matchMedia('(prefers-reduced-motion: reduce)'),seconds=18,
 {min,max,round,ceil,floor,sin,cos,exp,abs,PI}=Math,T=2*PI,
 clamp=x=>max(0,min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),mix=(a,b,t)=>a+(b-a)*t,
 now=()=>performance.now()/1000,rand=n=>()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296),
 iso=s=>'\u2068'+s+'\u2069',set=(q,t)=>$(q).textContent=t,show=(q,v)=>$(q).hidden=!v
function put(parent,tag,text=''){const e=el(tag);e.textContent=text;parent.append(e);return e}
let lang=home
const lines=`
title the pigeons like you.|las palomas hablan bien de ti.
posterA the pigeons|las palomas
posterB like you.|hablan bien de ti.
off sound off|sin audio
on sound on|sonido
retry try sound again|reintentar
closed two pigeons have something lovely to tell you. their backs are turned to the window.|dos palomas tienen algo bonito que contarte. están de espaldas a la ventana.
open open the window|abrir ventana
resume keep listening|seguir
pause pause|pausa
next next line|siguiente
push lift it a little more|subirla un poco más
crumb leave a crumb|dar una miga
again hear it again|otra vez
read read the conversation|leer la charla
make tell them something good|contarles algo bueno
reply say something kind back|decir algo bonito
edit change the words|cambiar el texto
for for {name}|para {name}
maker tell them something good.|cuéntales algo bueno.
return now, about the one who sent it…|ahora, de quien lo mandó…
who their name · up to 24 letters|su nombre · hasta 24 letras
how how should the pigeons say it?|¿cómo quieres que lo digan?
p0 just the name|el nombre
p1 she|ella
p2 he|él
p3 they|elle
prompt up to three true things. 60 letters each.|hasta tres cosas ciertas. 60 letras cada una.
one first thing|primera
two second thing|segunda
three third thing|tercera
more add another|otra más
soft one reads. the other just says “yes.”|una lee. la otra solo dice «sí».
gentle they’ll sit close. one reads each line and the other says “yes.”|se sientan juntitas. una lee cada frase y la otra dice «sí».
privacy anyone with the link can read the name and the words.|quien tenga el enlace puede leer el nombre y las frases.
safe if you’re not safe, there’s help here.|si corres peligro, aquí hay ayuda.
finish let them hear it|que lo oigan
back go back|volver
nameError a name, up to 24 letters, please.|un nombre de hasta 24 letras, por favor.
factError something kind, up to 60 letters per line.|algo bueno, hasta 60 letras por frase.
tooLong a little shorter, so it fits in the link.|un poco más corto para que quepa en el enlace.
no we only pass on kind words. could you put that bit another way?|solo contamos cosas bonitas. ¿lo dices de otra forma?
declined we couldn’t pass those words on. here’s a kind one instead.|esas palabras no las contamos. aquí va algo bonito.
broken part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
send send it|enviar
film as a video|en video
note the video tells the first one.|el video cuenta la primera.
download send or save|compartir
record tap to record|grabar
percent cancel · {n}%|parar · {n} %
againSave nothing saved? open this page in your browser.|¿no se guardó? abre la página en tu navegador.
failed the video didn’t work. try the link.|no salió el video. prueba con el enlace.
mp4 pigeons.mp4|palomas.mp4
webm pigeons.webm|palomas.webm
copy copy link|copiar
copy2 copy the link|copiar enlace
copied link copied |enlace copiado 
show show the link|ver enlace
hand use copy or press and hold|toca copiar o mantén el dedo encima
manual the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
close close|listo
sampleName Jo|Sol
sample1 drove four hours in the rain to help me move.|manejó cuatro horas con lluvia para ayudarme con la mudanza.
sample2 remembers everybody's birthday.|se acuerda del cumpleaños de todo el mundo.
sample3 never once told me i told you so.|ni una vez me dijo «te lo dije».
sash the pigeons like you. the window sticks an inch short. the gray pigeon knows the whole story. the other has one foot up.|las palomas hablan bien de ti. la ventana se atasca casi al final. la gris se lo sabe todo. la otra tiene una pata levantada.
stuck the window sticks.|se atasca la ventana.
pair the pigeons sit close together.|las palomas se sientan muy juntas.
gray the gray one|la gris
other the one with a foot up|la de la patita recogida
says {bird} · {line}|{bird} · {line}
aside {bird}, very quietly · {line}|{bird}, en voz baja · {line}
walk the one with a foot up puts it down, walks to the end of the sill and comes back.|la de la patita recogida la baja, va hasta la punta del alféizar y vuelve.
turn a second look. feathers all puffed out.|vuelve a mirar. se le esponjan las plumas.
caught silence. they look around, then at each other. suddenly the roofs are fascinating.|silencio. se vuelven, se miran. de pronto, qué interesantes los tejados.
bread a crumb. back to the conversation.|una miga. sigue la charla.
quote “{line}”|«{line}»
yes yes.|sí.
whoSaid who gets to hear it next?|¿y ahora a quién se lo cuento?
source me, please.|a mí, por favor.
kind0 i like {name}.|{name} me cae muy bien.
kind1 i’ve got a soft spot for {name}.|a {name} le tengo cariño.
kind2 i do like {name}.|qué bien me cae {name}.
kind3 {name}. such a good heart.|{name}. qué buen corazón.
d0 all that way?|¿todo ese camino?
d1 she went all that way?|¿ella hizo todo ese camino?
d2 he went all that way?|¿él hizo todo ese camino?
d3 they went all that way?|¿elle hizo todo ese camino?
y0 all that way.|todo el camino.
y1 she did.|sí, ella.
y2 he did.|sí, él.
y3 they did.|sí, elle.
about0 about {name}?|¿de {name}?
about1 about her?|¿de ella?
about2 about him?|¿de él?
about3 about them?|¿de elle?
back0 right. {name}.|a ver. {name}.
back1 so. where were we?|bueno. ¿por dónde íbamos?
back2 there’s more.|hay más.
back3 and listen to this bit.|y oye esto.
more0 give me a moment.|dame un segundo.
more1 i had a feeling.|ya decía yo.
more2 one second. i need both feet for this.|un segundo. para esto necesito las dos patas.
more3 i’m all ears.|soy toda oídos.
more4 wait. this is my good ear.|espera. de este lado oigo mejor.
four four hours?|¿cuatro horas?
rain in the rain.|bajo la lluvia.
RAIN in the RAIN?|¿bajo la LLUVIA?
drive to help with the move.|para ayudar con la mudanza.
drive2 four whole hours.|cuatro horas enteras.
time four. i counted twice.|cuatro. las conté dos veces.
dry i thought the rain was a detail.|yo creí que lo de la lluvia era un detalle.
point the rain is the point.|la lluvia es lo importante.
birth one birthday?|¿un cumpleaños?
all everybody’s.|el de todo el mundo.
all2 everybody’s?|¿el de TODO el mundo?
book where does it all go?|¿y dónde caben tantas fechas?
head in here, presumably.|aquí dentro, digo yo.
book2 i’d need a second head.|a mí me haría falta otra cabeza.
once not even once?|¿ni una sola vez?
never not once.|ni una.
never2 not even very quietly?|¿ni en voz bajita?
never3 not even the “i”.|ni el «te».
never4 i’ve got it right here on the tip of my beak.|yo ya lo tengo en la punta del pico.
r0a i saved a line for you.|te guardé una frase.
r0b the whole thing?|¿enterita?
r0c i wrote it down word for word.|la apunté tal cual.
r0d on what?|¿dónde?
r0e on the inside of my head.|aquí. detrás de los ojos.
r1a it came in through the kitchen.|me llegó por la cocina.
r1b the little window?|¿por la ventanita?
r1c i’m putting that under my wing.|me lo guardo bajo el ala.
r1d which wing?|¿cuál?
r1e both. i’m making a copy.|las dos. voy a hacer una copia.
r2a say it exactly.|sin cambiar ni una coma.
r2b exactly as i heard it.|tal como me lo contaron.
r2c i’ll take that with me.|me la llevo.
r2d the whole thing?|¿entera?
r2e right down to the last comma.|hasta la última coma.
r3a i’ve been up here since dawn.|llevo aquí desde que amaneció.
r3b what for?|¿para qué?
r3c you saved that for me all morning?|¿me lo guardaste toda la mañana?
r3d yes.|sí.
r3e tomorrow i’ll get here earlier.|mañana vengo más temprano.
r4a i heard it twice.|lo oí dos veces.
r4b i’d like to hear it twice.|yo también quiero oírlo dos veces.
r4c was that the first or the second?|¿esa fue la primera o la segunda?
r4d the first.|la primera.
r4e carry on.|pues sigue.
r5a come closer.|acércate.
r5b our wings are touching.|ya se nos juntaron las alas.
r5c the chimney heard that.|lo oyó la chimenea.
r5d what’s it doing?|¿y qué hace?
r5e it’s telling the sky.|se lo está contando al cielo.
r6a come here by the glass.|ven, aquí junto al vidrio.
r6b here?|¿aquí?
r6c that pigeon’s listening too.|esa paloma también está escuchando.
r6d that’s your reflection.|es tu reflejo.
r6e well, it’s got excellent taste.|pues qué buen gusto tiene.
r7a i’ve got it here.|aquí lo tengo.
r7b read it slowly.|léelo despacito.
r7c leave a little space.|deja un huequito.
r7d what for?|¿para qué?
r7e for my “oh.”|para mi «ay».
oh oh.|ay.
r8a listen. word for word.|escucha. tal cual.
r8b i’m all ears.|a ver, a ver.
r8c i’ll have to tell someone.|se lo tengo que contar a alguien.
r8d tell me.|a mí.
r8e come closer, then.|acércate, pues.
r9a the word on the roof is good.|del tejado me llegó algo bonito.
r9b go on.|cuenta.
r9c can the next roof hear us?|¿nos oyen en el tejado de al lado?
r9d the next two.|en los dos de al lado.
r9e both roofs!|¡en los dos!
r10a i’ve been saving this bit.|esta parte la guardé para ahora.
r10b go on, then. quietly.|anda, pero bajito.
r10c that’s going to stay with me.|eso se me va a quedar aquí.
r10d where?|¿dónde?
r10e just here.|aquí mismito.
r11a this is what i heard.|esto fue lo que oí.
r11b every word, please.|con puntos y comas, por favor.
r11c excuse me. my feathers.|perdón. las plumas.
r11d what about them?|¿qué les pasa?
r11e they’re doing it again.|otra vez se me esponjaron.
filmA listen to this.|oye esto.
filmB word for word?|¿así, tal cual?
filmC word for word.|tal cual.
filmD i’m going to need the whole ledge.|voy a necesitar todo el alféizar.
home pointcast|pointcast
heard i heard something lovely about {name}.|me contaron algo muy bonito de {name}.
seat a seat?|¿un lugar?
seat2 kept it free.|lo guardó.
seat3 a whole seat, just for one person.|un lugar entero, para alguien en especial.
seat4 move over a little.|hazte un poquito para allá.
soup soup?|¿sopa?
soup2 soup.|sopa.
soup3 i heard “a spoon.”|yo había oído «una cuchara».
soup4 the soup itself.|la sopa. con todo y caldo.
soup5 oh. that’s quite different.|ah. eso cambia la cosa.
call every day?|¿todos los días?
call2 every day.|todos los días.
call3 even on the day after the day before?|¿hasta el día después del día anterior?
call4 that day too.|ese también.
laugh a smile?|¿una sonrisa?
laugh2 a laugh.|una risa.
laugh3 that’s a smile with the window open.|es una sonrisa con la ventana abierta.
ear and then what?|¿y luego?
ear2 listened.|escuchó.
ear3 oh. that’s the hard bit.|ay. eso es lo difícil.
ear4 …|…
ear5 i’m trying it.|estoy practicando.
joinA one more thing about {name}.|otra cosa de {name}.
joinB here’s what i heard next.|y luego me contaron esto.
joinC this bit, nice and low.|esto va bajito.
joinD hang on. let me settle in.|espera. deja que me acomode.
joinE i’m quite ready.|ya estoy.
joinF i’m not going anywhere.|de aquí no me muevo.
heard2 want to hear something lovely about {name}?|¿te cuento algo bonito de {name}?
heard3 i love this bit about {name}.|me encanta esto que me contaron de {name}.
word0 every word?|¿cada palabra?
word1 every word.|cada palabra.
word2 even that last one?|¿hasta la última?
word3 that’s the one i came to tell.|por esa vine.
word4 i’m glad i got up.|qué bueno que madrugué.
road no, wait. how long?|a ver, otra vez. ¿cuánto tiempo?
air give me a minute. i need some air.|un momento. necesito aire.
outside we’re outside.|estamos afuera.
air2 more air.|más aire.
`.trim().split('\n').map(row=>{const i=row.indexOf(' ');return [row.slice(0,i),row.slice(i+1).split('|')]})
const dict=new Map(lines),tr=(l,k,v={})=>dict.get(k)[l].replace(/\{(\w+)\}/g,(_,p)=>v[p]),L=(k,v)=>tr(lang,k,v)
const sample=l=>[1,l,tr(l,'sampleName'),1,[1,2,3].map(i=>tr(l,'sample'+i)),0]
const plain=s=>s.normalize('NFKD').toLowerCase().replace(/[\p{M}\p{Cf}'’]/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
function danger(t){
 const s=plain(t).replace(/\bwould not\b/g,'wouldnt').replace(/\bwas not\b/g,'wasnt').replace(/\bwere not\b/g,'werent')
 const alone=/\b(?:(?:nobody|no one|noone) (?:would |will |even |ever )*(?:notice|care|miss me)|(?:they|you) wouldnt (?:even )?(?:notice|care|miss me))\b/.test(s)
 const gone=/\b(?:i (?:wasnt|werent|was not|was gone|disappeared|died|vanished|left forever)|im gone|without me|my absence)\b/.test(s)
 const nadie=/\b(?:nadie (?:lo |se |me |ni |siquiera )*(?:notaria|daria cuenta|echaria de menos|extranaria|iba a notar|va a notar)|a nadie le importaria|ni se darian cuenta)\b/.test(s)
 const falta=/\b(?:no (?:estuviera|estuviese|estoy|estuviera yo|existiera)|faltara|muriera|desapareciera|mi ausencia|sin mi)\b/.test(s)
 return alone&&gone||nadie&&falta||/\b(?:better off without me|mejor sin mi|i (?:cant|cannot) (?:go on|do this any ?more|stay safe)|no puedo mas|i (?:want to|wanna|plan to) (?:die|kill myself)|me quiero (?:morir|matar)|quiero (?:morir|morirme|matarme)|i dont want to live|no quiero vivir)\b/.test(s.replace(/\b(?:me quiero morir|quiero morirme) de (?:la )?risa\b/g,' '))
}
function unsafe(t){
 if(danger(t))return true
 const s=plain(t).replace(/\b(?:no estoy segur[oa] (?:si|de|que)|(?:me quiero morir|quiero morirme) de (?:la )?risa)\b/g,' ')
 return /\b(?:not safe|unsafe|dont feel safe|doesnt feel safe|cant stay here|afraid of (?:him|her|them)|afraid for my life|wont let me leave|not feeling safe|wanna hurt myself|cut myself|selfharm|nothing to live for|i cant keep going|i give up on life|want to disappear|wish i (?:was|were) dead|dont want to be alive|isnt safe|im scared|afraid to go home|in danger|hit[s]? me|hurt(?:s|ing)? (?:me|myself)|abusing me|threaten(?:s|ed)? me|cant (?:go on|do this any ?more|stay safe)|(?:kill|harm) myself|self harm|suicid\w*|end (?:my life|it all)|(?:want to|wanna|going to) die|(?:dont|doesnt) want to (?:live|be alive|wake up|be here any ?more)|wants to (?:die(?! laughing)|kill (?:himself|herself|themselves))|no quiere (?:vivir|seguir viviendo|despertar)|quiere (?:morir|morirse|matarse)(?! de )|need help now|help me please|en peligro|no (?:estoy|estamos|me siento|se siente) (?:a salvo|segur[oa]s?)|tengo miedo|me siento insegur[oa]|me quiero ir de este mundo|ya no quiero seguir|no me dejan salir|no puedo seguir|necesito ayuda|me (?:pega\w*(?!\w| (?:la )?(?:risa|alegria|cancion))|golpea\w*|amenaza\w*|maltrata\w*|hace dano|quiero morir|quiero matar)|quiero (?:morir\w*|matarme)|quitarme la vida|no quiero (?:vivir|despertar|seguir viviendo)|hacerme dano|no puedo mas|auxilio|socorro)\b/.test(s)||/🆘|죽고 싶|살려줘|لست بأمان|أريد أن أموت/u.test(t)
}
function somber(t){
 const s=plain(t)
  .replace(/\b(?:(?:nearly )?died (?:of laughter|laughing)|dying to|(?:phone|battery) died|me (?:muero|mori) de (?:la )?risa|rip (?:out|up|off)|we lost (?:the |a |our )?(?:game|match|keys|bus|train|way)|perdimos (?:el |la |un |una )?(?:partido|juego|bus|tren|apuesta)|passed on (?:a|the|my|our|her|his|their|that|this) \w+)\b/g,' ')
 if(/\b(?:since (?:she|he|they) left us|would have turned|in remembrance|gone but not forgotten|rest easy|rest in love|nos falta desde|desde que (?:se fue|nos falto)|ya no (?:la|lo|le) tenemos|hoy cumpliria|habria cumplido|en recuerdo de|siempre en nuestros corazones|que descanse en paz|q e p d|r i p)\b/.test(s))return true
 return unsafe(t)||/\b(?:bad news|not good news|heartbroken|grief|griev(?:e[ds]?|ing)|bereave\w*|mourning|miss (?:her|him|them|you)|gone too soon|no longer (?:here|with us|alive)|the late (?:mr|mrs|ms)|no longer around|in loving memory|dementia|hospice care|(?:she|he|they|mum|dad|mom) passed(?:$| (?:in|last|this|yesterday|today|on))|last goodbye|not with us anymore|bad diagnosis|still miss|after we lost|lost (?:(?:my|our) (?:baby|dad|mom|mum|father|mother|brother|sister|friend|dog|cat|job)|him|her|them)|we lost|would have been (?:\d+|your birthday|her birthday|his birthday|their birthday)|passed (?:away|on)|is gone|was my (?:rock|best friend|world|everything)|rest in peace|rip|in memory|in heaven|isnt with us|last breath|we miss|funeral|died|dying|dead|death|killed|funeral|burial|memorial|grave|stillborn|miscarri\w*|cancer|chemo\w*|diagnos\w*|diagnostic\w*|hospital\w*|surgery|hospice|sick|illness|very ill|stroke|heart attack|accident|laid off|fired|divorce\w*|malas? noticias?|fallec\w*|murio|murieron|ha muerto|muert[oa]s?|muerte|muriendo|se nos fue|nos dejo (?!una? |la |el |las |los )|en el cielo|al cielo|ya no (?:vive|esta con nosotros)|nos hace falta|despedimos a|que en paz descanse|te echamos de menos|te extranamos|perdi (?:a|mi)|perdimos|extrano a|(?:te|la|le|lo) (?:extrano|echo de menos)|ya no esta|en memoria|descanse en paz|duelo|luto|velorio|entierro|aborto|enfer[mo]\w*|quimio\w*|operaron|cirugia|infarto|accidente|sin trabajo|me despidieron|nos separamos)\b/.test(s)||/🕯|🪦|⚰|💔|돌아가|세상을 떠|توفي|رحمه الله/u.test(t)
}
// A local, deliberately narrow language check. Never edit the original quote.
function unkind(t){
 const s=plain(t.replace(/[@4301$!]/g,c=>({'@':'a',4:'a',3:'e',0:'o',1:'i','$':'s','!':'i'})[c])).replace(/(.)\1{2,}/gu,'$1')
 const a=plain(t)
 const test=/\b(?:idiot\w*|moron\w*|stupid|dumb(?:ass)?|loser|ugly|fat(?:so|ty)?|gross|disgusting|worthless|useless|pathetic|lazy|annoying|obnoxious|jerk|creep|bitch\w*|asshole|arsehole|bastard|slut|whore|dickhead|prick|cunt|fuck\w*|shit\w*|sucks?|stinks?|smells bad|deserves? to die|go die|kill yourself|go to hell|rot in hell|(?:kill|murder) (?:her|him|them|you)|hope (?:he|she|you|they) (?:die|dies)|not the (?:brightest|sharpest)|two faced|piece of trash|good for nothing|what a joke|what a clown|such a pain|a pain in the|a waste of|you re the worst|the worst|youre horrible|nobody loves|hate (?:her|him|you|them)|nobody likes|no one likes|unlike (?:you|her|him|them|the rest)|(?:is|are|youre|shes|hes|theyre) (?:better|worse) than|for (?:once|a change)|(?:even though|despite|for someone) (?:being |youre |shes |hes |theyre |your |her |his |their )?(?:so |that )?(?:useless|slow|age|size|weight|looks|clueless)|except when (?:she|he|they|you) (?:talk|speak)\w*|for (?:your|his|her|their) (?:age|size|weight)|para (?:tu|su|la) edad|para (?:lo|la) que (?:eres|es|sabes|sabe)|para tener (?:tu edad|su edad|tantos anos|\d+ anos)|(?:smart|clever|pretty|good looking) for (?:a (?:girl|boy|woman|man)|someone (?:like|so))|backhanded|not (?:so|that) (?:terrible|annoying|bad)|even (?:he|she|they|you) can|(?:not|isnt|arent) (?:very |that )?(?:nice|kind|smart|pretty|clever|good|helpful)|no (?:es|eres) (?:muy )?(?:buena?|buen[oa]|list[oa]|amable|inteligente)|only (?:nice|kind|good) when|surprisingly (?:smart|useful|kind)|not (?:bad for|as bad|as dumb|that bad)|(?:best|better|prettier|nice|good|beautiful|like you) when (?:she|he|they|you) (?:shut|leave|sleep|keep quiet)\w*|shut up|just kidding|yeah right|sarcasm|kys|imbecil\w*|estupid[oa]s?|idiota\w*|inutil\w*|asqueros[oa]|tont[oa]s?|feo|fea|gord[oa]s?|pendej\w*|mierda|put[oa]s?|pinche|cabron\w*|gilipollas|bolud[oa]|tarad[oa]|maldit[oa]|apesta|da asco|nadie (?:te|le) quiere|te odio|vete al (?:infierno|carajo)|ojala (?:muera|mueras)|das pena|dan pena|no sirve[sn]? para nada|eres lo peor|es lo peor|no da una|ni para eso|muerete|callate|cuando (?:se calla|te callas)|por (?:una vez|fin hizo)|(?:eres|es|son) (?:mejor|peor) que|para ser (?:tu|el|ella|mujer|hombre|una? (?:chic[oa]|mujer|hombre|nin[oa]))|(?:a pesar de|aunque sea) (?:tu |su |lo )?(?:edad|peso|aspecto|cara|torpe)|cuando se queda callad[oa]|no es tan|es broma|sarcasmo)\b/
 const edge=/\b(?:never fail(?:s)? to disappoint|(?:you|she|he|they) (?:make|makes) (?:us|everyone|me) miserable|(?:no one|nobody) (?:wants|needs|can stand|cares about|would miss) (?:you|her|him|them)|(?:youre|you are|shes|she is|hes|he is|theyre|they are) (?:such |just |a |an |so |really )*(?:trash|liars?|burdens?|mistakes?|embarrassment|disappointment|horrible|awful|unlovable|unwanted|mean|cruel|boring)|(?:nice|good|lovely|pretty|useful|smart|great) (?:only )?when (?:youre|shes|hes|theyre|you are) (?:quiet|silent|gone|asleep)|(?:kind|good|nice|sweet|brave|strong) for (?:a girl|a boy|someone (?:like|so))|(?:no|ni) (?:te|lo|la|le) (?:quiere|aguanta|soporta|necesita) nadie|nadie (?:te|lo|la|le) (?:aguanta|soporta|necesita)|(?:es|eres) (?:una? |muy |tan |que )*(?:basura|pesad[oa]|mentiros[oa]|asco|carga|fracaso|desastre|verguenza)|no (?:es|eres) (?:nada|tan) (?:amable|buen[oa]|list[oa])|solo (?:sirve|sirves) para|(?:mejor|bien) (?:con la boca cerrada|cuando (?:te callas|se calla))|ojala (?:no existieras|desaparecieras))\b/
 const spelling=a.replace(/\b(?:[a-z] ){2,}[a-z]\b/g,w=>w.replace(/ /g,''))
 return /^(?:liar|trash|basura|mentiros[oa])$/.test(a)||edge.test(a)||test.test(spelling)||test.test(a)||test.test(s)||/🖕|🤮|🙄|💩|🤡|🤢|🤥|😒|\/s\s*$|死ね|바보|멍청|غبي/u.test(t)
}
function valid(t,n){
 return typeof t==='string'&&t.length<=1200&&G.letters(t).length<=n&&
 /[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(t)&&
 !/[\p{Cc}\ud800-\udfff\u061c\u200e\u200f\u2028-\u202e\u2066-\u206f]/u.test(t.replace(/\n/g,''))
}
function checked(v){
 if(!Array.isArray(v)||v.length!==6||v[0]!==1||![0,1].includes(v[1])||
 !valid(v[2],24)||v[2].includes('\n')||![0,1,2,3].includes(v[3])||
 !Array.isArray(v[4])||!v[4].length||v[4].length>3||!v[4].every(t=>valid(t,60))||
 ![0,1].includes(v[5])||G.write(v).length>4000)throw 'broken'
 if([v[2],...v[4],v[4].join(' ')].some(danger))throw 'care'
 if([v[2],...v[4],v[4].join(' ')].some(unkind))throw 'no'
 return [1,v[1],v[2],v[3],v[4].slice(),+(v[5]||v[4].some(somber))]
}
function routine(s,l){
 const a=s.normalize('NFC').trim().toLowerCase().replace(/[.!]+$/,'').replace(/\s+/g,' ')
 const line=l?a.replace(/^(?:ella|él|elle) /,''):a.replace(/^(?:she|he|they) /,'')
 const known=l?[
  ['seat',/^me guardó (?:un|el) (?:lugar|sitio|asiento)$/],
  ['soup',/^me trajo sopa$/],
  ['call',/^me (?:llama|llamaba|llamó) (?:a diario|todos los días)$/],
  ['laugh',/^me hizo reír$/],
  ['ear',/^(?:solo )?me escuchó$/],
  ['rain',/^(?:manejó|condujo) (?:cuatro|4) horas (?:bajo la lluvia|con lluvia) para ayudarme (?:a mudarme|con (?:la|mi) mudanza)$/],
  ['birth',/^se acuerda del cumpleaños de todo el mundo$/],
  ['once',/^ni una vez me dijo (?:«te lo dije»|te lo dije)$/]
 ]:[
  ['seat',/^saved me a seat$/],
  ['soup',/^brought me soup$/],
  ['call',/^(?:called|calls) me every day$/],
  ['laugh',/^made me laugh$/],
  ['ear',/^(?:just )?listened(?: to me)?$/],
  ['rain',/^drove (?:four|4) hours in the rain to help me move$/],
  ['birth',/^remembers? every(?:body|one)['’]s birthday$/],
  ['once',/^never once told me i told you so$/]
 ]
 return known.find(([,pattern])=>pattern.test(line))?.[0]||''
}
// Each performance has its own script. Pause, the crumb and the reading copy all use that same script.
function script(data,film=false,r=Math.random){
 const [,l,name,pron,facts,soft]=data,events=[],v={name:iso(name)},say=(id,o=v)=>tr(l,id,o)
 const draw=n=>floor(r()*n),bag=Array.from({length:12},(_,i)=>i)
 function action(id,d){events.push({id,d,b:-1,text:''})}
 function speak(b,text,low=false,blink=false){
  const n=G.letters(text).length
  events.push({l,b,text,low,blink,d:1.23+.064*n+(low?.38:0)})
 }
 const a=(id,w)=>speak(0,say(id),w),b=(id,p)=>speak(1,say(id),false,p)
 action(soft?'pair':'sash',1.13)
 const rows=film?facts.slice(0,1):facts
 const subjects=l?[[],['ella'],['él'],['elle']]:
  [[],['she','her','hers'],['he','him','his'],['they','them','their','theirs']]
 const conflict=pron&&facts.some(s=>{
  const tokens=s.toLowerCase().normalize('NFC').split(/[^\p{L}]+/u)
  return subjects.some((group,index)=>index!==pron&&group.some(w=>tokens.includes(w)))
 })
 const ref=conflict?0:pron
 if(!soft){
  if(film)a('kind0')
  else{
   a(['heard','heard2','heard3'][draw(3)])
   b('about'+ref)
  }
 }
 let intro=draw(4),echo=draw(5)
 rows.forEach((s,i)=>{
  const words=say('quote',{line:s})
  const quote=(bird=0)=>speak(bird,words,true)
  if(soft){quote();b('yes');return}
  if(film){
   quote()
   b('filmD')
   action('walk',3.45)
   quote(1)
   return
  }
  const k=routine(s,l),q=bag.splice(draw(bag.length),1)[0],id=j=>'r'+q+j
  if(i){
   if(draw(2)){a('back'+(intro+i)%4);b('more'+(echo+i)%5)}
   else{a(['joinA','joinB','joinC'][(intro+i)%3]);b(['joinD','joinE','joinF'][(echo+i)%3])}
  }
  if(k){
   quote()
   if(k==='rain'){
    if(draw(2)){b('d'+ref,true);a('y'+ref)}
    else b('road')
    b('four');a('rain',true);b('RAIN',true)
    if(draw(2)){b('dry');a('point',true)}else{a('drive',true);b('drive2')}
   }else if(k==='birth'){
    b('birth');a('all',true);b('all2',true);b('book');a('head',true);b('book2')
   }else if(k==='once'){
    b('once');a('never');b('never2',true);a('never3',true);b('never4')
   }else if(k==='seat'){b('seat');a('seat2',true);b('seat3',true);b('seat4')}
   else if(k==='soup'){b('soup');a('soup2');b('soup3');a('soup4',true);b('soup5',true)}
   else if(k==='call'){b('call');a('call2');b('call3',true);a('call4',true)}
   else if(k==='laugh'){b('laugh');a('laugh2');b('laugh3',true)}
   else{b('ear');a('ear2',true);b('ear3',true);b('ear4');b('ear5')}
  }else{
   const first=+(q===2)
   speak(first,say(id('a')));speak(1-first,say(id('b')),q===10)
   if(q===0)a(id('c'))
   quote()
   if(q===0){b(id('d'),true);a(id('e'),true)}
   else{b(id('c'),true);a(id('d'),true);b(id('e'))
    if(q===7)b('oh')
   }
  }
  if(i===0){
   if(draw(3)===0){b('air');a('outside');b('air2')}
   action('walk',3.45)
  }
  quote(1)
 })
 if(!soft&&!film){b('whoSaid');a('source',true)}
 let t=0
 if(film){
  const fixed=soft?1.13:4.58,rest=events.reduce((n,e)=>e.b>=0?n+e.d:n,0)
  const scale=(seconds-fixed)/rest
  for(const e of events)if(e.b>=0){
   e.d*=scale
   e.voiced=min(e.d,soft&&e.b===1?.85:1.15+.077*G.letters(e.text).length)
  }
 }
 for(const e of events){e.t=t;t+=e.d}
 return {events,length:t,l,soft:!!soft}
}
function report(p,e){
 const label=k=>tr(p.l,k)
 if(e.b<0)return label(e.id)
 return tr(p.l,e.low?'aside':'says',{bird:label(e.b?'other':'gray'),line:iso(e.text)})
}
function transcript(p,interruption=-1,crumb=false,asTurns=false){
 const lines=[]
 for(const [i,e] of p.events.entries()){
  if(i===interruption){
   if(crumb&&e.b>=0)lines.push(report(p,e))
   lines.push(tr(p.l,'caught'))
   if(crumb)lines.push(tr(p.l,'bread'))
  }
  lines.push(report(p,e)+(e.blink?'\n'+tr(p.l,'turn'):''))
 }
 return asTurns?lines:lines.join('\n\n')
}
// Wet roofs. Work in a wider field than the window so the postcard can have its own composition.
let g
function use(c,fn){
 const old=g;g=c;g.save();g.lineJoin=g.lineCap='round'
 try{fn()}finally{g.restore();g=old}
}
function sheet(w,h,fn){
 const c=el('canvas');c.width=w;c.height=h;use(c.getContext('2d'),fn);return c
}
function at(x=0,y=0,z=1,a=0,h=z){g.save();g.translate(x,y);g.rotate(a);g.scale(z,h)}
function up(){g.restore()}
function paint(f,b,w,p){
 if(f){g.fillStyle=f;p?g.fill(p):g.fill()}
 if(b){g.strokeStyle=b;g.lineWidth=w||1;p?g.stroke(p):g.stroke()}
}
function P(d,f,b,w){paint(f,b,w,new Path2D('M'+d))}
function pen(d,b,w){P(d,null,b,w)}
function O(f,x,y,w,h=w,a=0,b,n){g.beginPath();g.ellipse(x,y,w,h,a,0,T);paint(f,b,n)}
function R(f,x,y,w,h){g.fillStyle=f;g.fillRect(x,y,w,h)}
function tint(q,c){c.forEach((v,i)=>q.addColorStop(i/(c.length-1),v));return q}
function grad(x,y,u,v,...c){return tint(g.createLinearGradient(x,y,u,v),c)}
function down(y,v,...c){return grad(0,y,0,v,...c)}
function haze(x,y,r,...c){return tint(g.createRadialGradient(x,y,0,x,y,r),c)}
const ink='#1b3141',ivory='#fff6dc',shine='#ffedb6',brass='#ad692d'
function grain(w,h,n,r){
 for(let i=0;i<n;i++)R(i%2?'#1c224414':'#fff9d929',r()*w,r()*h,.45+r()*2,.4+r()*1.6)
}
function roofs(){
 const r=rand(7381)
 R(down(0,650,'#749eb3','#b8cfd0','#ffe4bc','#f6ab80','#c88a70'),0,0,1200,930)
 R(haze(415,399,365,'#ffefd2','#ffe8a57a','#ffdea300'),0,0,1200,700)
 for(let i=0;i<56;i++){
  at(r()*1320-60,45+r()*370,.35+r(),-.065,.3+r()*.6)
  P('-173 6Q-26 0 2 -10Q18 -21 50 -16Q82 -48 135 -17Q159 -22 175 -11L345 -9Q135 -2 -173 6Z',i%2?'#fff1cf63':'#fff9df44')
  up()
 }
 O('#fffbd9',417,385,65)
 for(let i=0;i<3;i++)R('#ffdbb3a3',307+i*37,381+i*21,241,4+i)
 for(let j=0;j<2;j++){
  at(0,430+55*j)
  for(let i=-45;i<1200;){
   const w=32+r()*86,y=r()*60-43,c=j?'#987e7d':'#c0917a'
   at(i,y)
   P('0 0L'+w*.35+' -31H'+w*.74+'L'+w+' 0V160H0Z',c)
   if(r()<.7)R(c,8,-48,8,50)
   R(c,0,0,w,160)
   for(let x=9;x<w-6;x+=16)R(r()<.2?shine:'#fff4da46',x,10,6,11)
   up();i+=w-2
  }
  up()
 }
 at(794,391)
 P('-33 89V0H33V89M-35 -4Q-29 -43 0 -59Q29 -43 35 -4Z','#957476')
 pen('0 -49V-94M-9 -82H9','#957476',3);O('#957476',0,-61,6)
 R('#ffd79e',-34,-4,69,4);up()
 for(let i=0;i<6;i++){
  at(619+r()*179,269+r()*61,.45+r()*.51,r()*.6-.3)
  P('-23 -6Q-7 -6 0 2Q6 -6 20 -10Q5 0 0 7Q-5 1 -23 -6','#4e5360');up()
 }
 function stack(x,y,z){
  at(x,y,z)
  for(let a of [0,39]){
   at(a,-51)
   R(grad(0,0,30,0,'#f6b273','#a8553a','#603840','#433141'),0,0,30,55)
   for(let b of [-5,6,40])R(grad(0,0,34,0,'#ffc686','#a85d40','#4a333e'),-3,b,36,7)
   O('#352638',15,-5,18,3);up()
  }
  R('#954e43',-8,0,87,162);R('#653e43',21,0,60,165)
  for(let j=1;j<10;j++){
   R('#ffc48757',-8,j*14,88,2)
   for(let i=0;i<3;i++)R('#44294177',i*28+j%2*12,j*14+1,2,13)
  }
  R('#472e3d',-13,1,99,14);R('#e69c64',-14,-2,100,5);up()
 }
 function slate(x,y,z,lit){
  at(x,y,z)
  R('#bb7457',-110,144,561,211)
  R('#583c47',-118,147,589,27)
  for(let i=0;i<5;i++){
   at(-70+i*113,193)
   R('#f6b274',-6,-5,57,80);R(i%3?ink:'#ffcd77',0,0,48,71)
   R('#884939',20,0,6,74);R('#754342',0,22,50,4);up()
  }
  at();g.transform(1,0,-.69,1,0,0)
  R(down(0,153,'#394357','#65788a','#334d62'),0,0,570,155)
  R(grad(0,0,520,0,'#263c57a8',lit?'#ffdc9a7d':'#82afc335','#121a364a'),0,0,570,154)
  for(let j=0;j<8;j++){
   for(let i=0;i<15;i++){
    let x=i*39-(j%2)*19,y=j*19
    R(r()<.5?'#deefed20':'#0829392c',x,y,37,18)
    R('#20304683',x,y+17,39,2)
    R(lit?'#fff7c898':'#aedbf38c',x+r()*4,y+15,3+33*r(),1.8)
    if(r()<.3)R('#e8fcfc95',x+5,y+12,r()*17,1)
   }
  }
  R('#304258',-8,-4,594,10);R('#ffd39d',-8,-6,594,3)
  R(ink,-14,150,606,12);R('#b1d4d4',-14,149,606,3);up()
  at(265,27)
  P('-71 70V8L-10 -36 52 5V70Z','#734946')
  P('-96 14L-9 -51 89 12 52 11 -9 -34 -70 14Z','#233647')
  pen('-97 12L-9 -51 88 11','#fcd599',4)
  R('#412f3c',-47,0,67,64);R('#ffb351',-42,6,55,54)
  R('#713c35',-18,3,5,69);R('#854a3e',-42,26,62,4)
  R('#27435b',-77,66,141,9);up();up()
 }
 stack(600,464,.54);slate(440,490,.58,true)
 stack(940,410,.84);slate(788,518,1.12,false)
 stack(276,431,.79);slate(52,549,1.09,true)
 stack(103,580,1.1);slate(275,693,1.16,false)
 for(let x of [179,905]){
  at(x,x===179?366:313,1,.038)
  pen('0 130V0M-38 22L48 10M-39 32L49 20M-18 5L22 45','#374158',3)
  for(let j=-2;j<=2;j++)R('#46465a',19*j,9-j*2,2,35)
  up()
 }
 R(down(350,730,'#febd8809','#ffbb7b2b','#3363860a'),0,350,1200,400)
 // Rolled seams in the lead and thin puddles reflecting the sky.
 R('#2e414e',0,733,1200,197);R('#ffe0b5',0,737,1200,4)
 R(down(742,886,'#9baeb5','#ffd7a4','#a2bfca','#668392'),0,742,1200,142)
 for(let i=0;i<560;i++){
  const x=r()*1200,y=744+138*r()
  O(i%3?'#ffe9c463':'#20436132',x,y,1+43*r(),.25+r()*1.45,-.022)
 }
 for(let x of [160,412,834,1040]){
  at(x,740,1,(x-600)*-.00061)
  R('#384a59',0,0,11,165);R('#8fa7b1',-2,0,9,165);R(ivory,-1,2,2,162);up()
 }
 R('#284453',0,882,1200,48);R('#efd6af',0,881,1200,4)
 for(let i=0;i<96;i++){
  let x=r()*1200,y=766+r()*114,z=.6+2.6*r()
  O('#234b6380',x,y,2*z,z);O('#d2eef0',x-1,y-1,z,z*.7)
 }
 grain(1200,930,57000,r)
}
function sash(){
 // The glass ends in a painted rail with a worn brass pull.
 const r=rand(775)
 R(down(0,825,'#34586833','#fbffef0b','#6f9fa91a'),0,0,800,825)
 P('20 0H199L-84 731Z M230 0H275L0 725V600Z M766 0H880L590 812H528Z','#fcffff1f')
 for(let i=0;i<96;i++){
  let x=r()*800,y=r()*805,z=.6+r()**3*5
  O('#1b48604f',x,y,z,z*1.32);O('#c2e2e39a',x-1,y-1,z*.87,z)
  O('#fffde9cf',x-z*.28,y-z*.45,z*.4)
  if(i%7===0)R('#f2fff945',x,y-11*z,1,10*z)
 }
 R('#0f242e',0,808,800,97)
 R(down(810,889,'#f8bd83','#6b8b88','#22444f','#133343'),0,810,800,77)
 for(let y of [818,878,889]){R('#0c2330',0,y,800,4);R('#e2e2b366',0,y+4,800,2)}
 R('#2b525b',0,895,800,6)
 O('#101e2b90',400,870,110,17)
 for(let x of [308,492]){
  O('#503327',x,852,22,21);O(haze(x-8,842,32,'#fff2be','#bb7633','#573423'),x,850,21,19)
  O('#543322',x-12*(x<400?1:-1),850,4)
 }
 const d='308 850Q314 832 345 833H455Q486 832 492 850'
 pen(d,'#40262b',23);pen(d,down(821,860,'#905027','#ffe1a1','#bb7435','#67402b'),19)
 pen('316 837Q324 828 346 828H453Q473 828 481 835','#fff3bd',3)
}
let town,glass
function scenery(){
 if(!town){town=sheet(1200,930,roofs);glass=sheet(800,905,sash)}
}
// The back and folded flight feathers are painted once. Feet, breast, neck, skull,
// eye and both halves of the bill have different pivots.
const skins=[]
function plumage(pale){
 const r=rand(400+pale),edge='#1c293b'
 const tail=sheet(170,194,()=>{
  g.translate(85,12)
  for(let j=-2;j<=2;j++){
   at(j*13,0,1,-j*.045)
   P('-17 2L-17 150Q-9 168 17 155L18 0Z',down(12,160,'#24344a','#65738a','#24334d','#233248'),edge,2)
   pen('-15 150L-14 49','#c8d7dd7d',2)
   up()
  }
 })
 const body=sheet(340,420,()=>{
  g.translate(188,350)
  const d='-52 -280C-109 -226 -147 -145 -101 -77C-64 -26 57 -12 94 -89C129 -160 87 -234 49 -282Z'
  P(d,haze(-59,-219,234,pale?'#fff4d8':'#bfd7df',pale?'#b6b9c0':'#71829b',pale?'#64697a':'#374358','#18253c'),edge,3)
  at();g.clip(new Path2D('M'+d))
  for(let j=0;j<10;j++)for(let i=0;i<13;i++){
   at(i*21-143+j%2*10,-255+j*21+r()*7,1,.2)
   P('-13 -4Q-5 20 14 -3L7 -10Z',r()>.4?'#20264416':'#fff6ca17')
   pen('-12 -3Q-1 13 11 0','#fcf7dc31',1.7);up()
  }
  up()
  P('-60 -260Q-145 -211 -119 -68Q-92 -135 -60 -260Z',grad(-125,-150,-74,-152,'#ffcf99','#526884','#31364b'),edge,2)
  const wing='56 -237C6 -269 -75 -226 -87 -140Q-96 -57 -133 2Q-32 -25 30 -75C91 -128 103 -207 56 -237Z'
  P(wing,haze(-9,-201,171,pale?'#fff5dd':'#c5d8e3',pale?'#c2c6ca':'#94a8c0','#485471',edge),edge,2)
  at();g.clip(new Path2D('M'+wing))
  for(let i=0;i<6;i++){
   at(-128+i*12,6-i*6,1,.08*i)
   P('0 0Q15 -56 81 -124L106 -112Q77 -26 0 0Z',i%2?'#404e68':'#323f56','#94a3b7',1.8);up()
  }
  for(let j=0;j<5;j++)for(let i=0;i<8;i++){
   at(i*24-87+j%2*11,-242+j*23+.0027*(i*24-87)**2+r()*9,.85+r()*.32,.48)
   P('-14 -9Q-18 8 -6 18Q11 18 15 -7',pale&&r()<.31?'#f3eee1b9':r()<.5?'#36395226':'#fff8dc1a','#2b38542b',1.4)
   pen('-9 13Q-3 24 10 11','#effbff65',2);up()
  }
  for(let j of [0,1]){
   at(-26-j*26,-109+j*42,1,-.4)
   P('-70 -16Q-16 9 109 -37L91 -8Q8 29 -72 2Z',pale?'#363849':'#26354b')
   pen('-62 4Q9 26 99 -12','#eae1d786',3)
   up()
  }
  up()
  pen('-100 -63Q-74 -158 -53 -191Q-6 -251 43 -239','#f9edca9c',3)
  pen('-128 0Q-52 -19 19 -72','#bec3d191',2)
  at();g.clip(new Path2D('M'+d));g.translate(-132,-288);grain(256,270,4200,r);up()
 })
 const neck=sheet(260,270,()=>{
  g.translate(130,150)
  const d='-51 -108C-54 -47 -87 -32 -88 19Q-85 4 -79 5Q-90 35 -57 52L-62 41Q-39 78 -12 73L-17 68Q16 91 52 65L48 71Q85 57 92 13Q91 -14 65 -51L55 -115Z'
  P(d,grad(-74,-18,87,24,'#81969f','#354562','#225966','#29344c','#142a3c'))
  at();g.clip(new Path2D('M'+d))
  R(haze(-7,33,96,'#985283','#693f7f9a','#47235800'),-102,-87,224,174)
  R(haze(-22,-22,76,'#46c498','#168983bd','#00856e00'),-99,-112,193,184)
  for(let j=0;j<12;j++)for(let i=-9;i<=9;i++){
   const x=11*i+r()*6,y=-100+13*j+r()*7-x*x*.003
   at(x,y,.63+r()*.6,-x*.007)
   P('-6 -3Q0 13 7 -3',r()<.5?'#04183427':y>8?'#ff95dc30':'#a2efc035')
   pen('-6 1Q0 9 5 3',r()<.5?'#103a504d':'#b2ffe844',1.1);up()
  }
  pen('-72 -30Q-26 -3 76 -30','#97ebc958',3)
  if(pale)P('-92 8Q-54 37 -34 31L-36 42L-14 42Q-41 60 -91 36Z','#fff9e2d9')
  up()
 })
 const skull=sheet(162,170,()=>{
  g.translate(81,76)
  const d='-63 28C-69 -10 -53 -59 -9 -62C35 -68 66 -41 66 -2Q72 27 53 59Q22 81 -23 69Q-63 57 -63 28Z'
  P(d,haze(-29,-45,116,pale?'#c1c6cd':'#8196ac',pale?'#788292':'#435572','#24344a','#243e51'))
  at();g.clip(new Path2D('M'+d))
  for(let i=0;i<460;i++){
   const x=r()*128-64,y=r()*139-68
   O(i%2?'#1a223b24':'#ffeabc25',x,y,1+r(),.6+r()*2,-x*.011)
  }
  if(pale)P('-59 -57Q-36 -7 -20 -15L-18 -20Q-8 -6 7 -18Q31 -35 39 -71Z','#fff5dcde')
  up()
  pen('-61 -9Q-50 -62 -5 -61Q26 -64 44 -45','#ffe1a7b0',3.3)
 })
 return {body,neck,skull,tail}
}
function toes(x,y,side,upward){
 at(x,y,1,upward*.87)
 const pink='#d67a6a'
 let shank='0 -64L-4 -27 2 0'
 pen(shank,ink,12);pen(shank,'#9a4850',9);pen('0 -39L-2 -25 3 -5',pink,4)
 for(let j of [-1,0,1]){
  at(0,-2,1,j*.39,j===1?-.75:1)
  const a=j===1?-19:24+side*3
  let d='0 0Q'+a*.42+' -7 '+a+' 4'
  pen(d,'#492f43',9);pen(d,pink,5)
  pen(a+' 4q'+(a>0?6:-6)+' 0 '+(a>0?7:-7)+' 5',ink,3);up()
 }
 up()
}
// yaw runs from the nape, through profile, to a direct look into the room.
function bird(i,x,y,z,t,yaw,talk,puff,stride=0,turn=1,still=false,tilt=0){
 const {body,neck,skull,tail}=skins[i]||(skins[i]=plumage(i))
 at(x,y,i?-z:z,0,z)
 const foot=i?.88:0,hop=abs(sin(stride)),bob=still?0:2.6*sin(2.68*t+4*i)
 O('#1929424a',-15*turn,7,128,19)
 O('#23324874',2,2,65,9)
 for(let j of [-1,1]){
  let lift=stride?max(0,sin(stride)*j):j===1?foot:0
  at(27*j-15*j*cos(stride)*(stride?1:0)*turn,-36*lift,turn<0?-1:1,0,1)
  toes(0,0,j,lift);up()
 }
 const step=stride?hop*(sin(stride)>0?11:6):0
 at(0,bob-step,1+.069*puff,tilt*.2,1+.02*puff)
 at(-54*turn,-124,1,.41*turn)
 g.drawImage(tail,-85,-12);up()
 // The near wing changes sides as the back goes square to the glass.
 const weight=ease((1-turn)/2)
 if(weight<1)g.drawImage(body,-188,-350)
 if(weight>0){at(0,0,-1,0,1);g.globalAlpha=weight;g.drawImage(body,-188,-350);up()}
 if(turn<0)g.scale(-1,1)
 const thrust=24*sin(stride)+10*puff
 const neckY=-257-9*puff-5*talk
 at(4+thrust*.4,neckY,1+.08*puff,tilt+thrust/136,1+.06*puff)
 g.drawImage(neck,-130,-150);up()
 at(3+thrust+9*yaw,-341+(.4*bob)-13*puff-7*talk,1,tilt+.054*talk)
 g.drawImage(skull,-81,-76)
 const face=ease((yaw-1)/.95),side=ease(yaw),blink=still?0:clamp(1-abs(((t+1.31*i)%4.11)-2.9)*14)
 function eye(x,scale){
  if(scale<.018)return
  at(x,-7,scale,0,1)
  O('#162536',0,0,16,16);O('#dfab86',0,0,14.6,14.6)
  O('#603a32',0,0,12.4,12.4);O('#ff913c',0,0,11,11)
  O('#ffd16a',0,3,9,7)
  O('#091529',.6,-.5,7.4);O('#fffdda',-2,-4,2.7);O('#fffbdd',4,1,1)
  if(blink>.02){O('#3e5063',0,-14+14*blink,16,16*blink);pen('-13 0Q-2 7 13 0','#182537',1.6)}
  up()
 }
 if(side>.36){
  const bx=61-61*face
  at(bx,9,side,0,side)
  at(0,0,1-.89*face,0,1)
  at(0,3,1,talk*.36)
  P('-4 -4Q13 1 44 11Q7 23 -8 8Z','#535060','#172236',3);up()
  P('-11 -10Q30 -14 47 15L31 10Q8 10 -8 2Z','#222638','#111f30',2)
  pen('9 -5Q33 -1 41 9','#aa9a96',2)
  up()
  if(face>.02){
   at(0,0,face,0,1)
   P('-15 4L0 29 15 4 0 -10Z','#252438',ink,2)
   pen('0 -3V21','#685e63',3);up()
  }
  O('#ddcfc7',-1,-6,15,9,.16);O('#fff8e5',-5,-9,10,7,.1)
  O('#eee9de',8,-4,7,6);O('#7a6a68',9,-4,3,1.8)
  up()
 }
 eye(66-40*side+9*face,ease((yaw-.35)/.48)*(1-.19*face));eye(-60+25*face,ease((face-.5)*2)*.82)
 up();up();up()
}
const textCache=new Map()
function box(text){
 if(textCache.has(text))return textCache.get(text)
 let rows,n=64
 const dir=G.way(text)
 g.direction=dir
 for(;n>=24;n-=2){
  rows=[];g.font='500 '+n+'px Jost,system-ui,sans-serif'
  for(const part of text.split('\n')){
   const a=G.letters(part)
   let i=0
   if(!a.length)rows.push('')
   while(i<a.length){
    let end=i+1,gap=0
    while(end<a.length){
     if(a[end]===' ')gap=end+1
     if(g.measureText(a.slice(i,end+1).join('')).width>568)break
     end++
    }
    if(end<a.length&&gap>i)end=gap
    rows.push(a.slice(i,end).join(''));i=end
   }
  }
  if(rows.length*n*1.25<=251||n===24)break
 }
 const h=min(254,rows.length*n*1.25),w=min(580,max(142,...rows.map(s=>g.measureText(s).width)))
 const data={rows,n:min(n,h/rows.length/1.23),w,h,dir}
 if(textCache.size>72)textCache.clear()
 textCache.set(text,data);return data
}
function bubble(e){
 const {rows,n,w,h,dir}=box(e.text.split('\n').length>5?e.text.replace(/\n/g,' '):e.text),b=e.b,x=400+(b?1:-1)*min(109,(640-w)/2)
 at(x,368-(h+52)/2)
 const a=(w+82)/2,d=(h+52)/2
 g.beginPath();g.moveTo(-a+45,-d);g.quadraticCurveTo(0,-d-7,a-45,-d)
 g.quadraticCurveTo(a+5,-d,a,-d+46);g.lineTo(a,d-43);g.quadraticCurveTo(a,d,a-43,d)
 const point=(b?523:269)-x,base=max(-a+68,min(a-68,point+(b?-47:47)))
 g.lineTo(base+25,d);g.quadraticCurveTo(base+5,d+13,point,d+37)
 g.quadraticCurveTo(base-4,d+17,base-24,d);g.lineTo(-a+42,d);g.quadraticCurveTo(-a,d,-a,d-43)
 g.lineTo(-a,-d+47);g.quadraticCurveTo(-a-5,-d,-a+45,-d)
 paint(e.low?'#fff1cf':'#fffaf0',ink,3)
 g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';g.direction=dir
 g.font='500 '+n+'px Jost,system-ui,sans-serif'
 rows.forEach((s,i)=>g.fillText(s,0,(i+.5-rows.length/2)*h/rows.length,580))
 up()
}
function poster(c,l){
 scenery()
 use(c,()=>{
  g.setTransform(c.canvas.width/1200,0,0,c.canvas.height/630,0,0)
  g.drawImage(town,0,-234)
  bird(0,702,572,1.21,0,.1,0,.15,0,1,true)
  bird(1,995,574,1.1,0,1.13,0,.4,0,1,true,-.075)
  R(grad(0,0,645,0,'#ffebcfff','#ffebcfe9','#ffebcf00'),0,0,657,630)
  g.direction='ltr';g.textBaseline='alphabetic';g.textAlign='left';g.fillStyle=ink
  g.font='italic 106px Georgia,serif';g.fillText(tr(l,'posterA'),49,237,513)
  g.font=l?'italic 78px Georgia,serif':'italic 128px Georgia,serif'
 g.fillText(tr(l,'posterB'),50,l?339:364,l?489:481)
  pen('67 405Q208 376 398 395','#ab4c31',6)
  pen('99 413Q202 395 280 398','#ab4c31',2)
 })
}
function currentBeat(p,t){
 let i=0
 while(i+1<p.events.length&&p.events[i+1].t<=t)i++
 return i
}
function frame(c,p,t,still=false,extra={}){
 scenery()
 const e=p.events[currentBeat(p,t)],u=t-e.t,walk=e.id==='walk',soft=p.soft,
  alarm=extra.alarm,freeze=alarm!=null,dawn=t<0,beat=still?0:t
 use(c,()=>{
  g.setTransform(c.canvas.width/800,0,0,c.canvas.height/930,0,0)
  g.drawImage(town,-200,0)
  for(let i=0;i<2;i++){
   const speaking=e.b===i&&!dawn&&!freeze&&extra.crumb==null,late=i?.15:0
   let x=soft?(i?501:295):(i?522:259),y=i?830:813
   let yaw=dawn?(i?.56:.13):soft?.85:speaking?1:.66,tilt=soft?-.11:0
   let puff=0,stride=0,turn=1
   if(!still&&!dawn){
    yaw=soft?.84:.68+.32*(speaking?ease(u/.26):1-ease(u/.45))
    yaw+=.064*sin(beat*2.4+i*6)
    tilt+=.048*sin(beat*3+i*5)
   }
   if(i&&e.blink&&!soft){
    puff=still?.84:ease(u/.26)
    yaw+=still?.16:.55*(ease(u/.25)-ease((u-.28)/.26))+.29*ease((u-.56)/.21)
    tilt+=still?0:-.16*sin(10*u)*exp(-1.3*u)
   }
   if(i&&walk&&still){yaw=.92;puff=.65}
   if(!i&&walk&&!still){
    const watch=ease((u-.27)/.9)-ease((u-2.04)/1.08)
    yaw=.89+.22*watch;tilt=.13*watch
   }
   if(extra.crumb!=null){
    const v=extra.crumb-.17-i*.2
    const dip=still?0:ease(v/.23)-ease((v-.54)/.35)
    yaw=.98;tilt=.46*dip;y+=18*dip
    x+=(i?-1:1)*23*dip
   }
   if(i&&walk&&!still){
    const a=ease((u-.23)/1.17),b=ease((u-1.93)/1.26)
    x+=109*(a-b)
    stride=2*T*(a+b)
    turn=cos(PI*ease(u/.28))*cos(PI*ease((u-1.5)/.46))
    yaw=.91-.87*(sin(PI*ease(u/.28))+sin(PI*ease((u-1.5)/.46)))
    puff=1-b
   }
   if(freeze){
    let a=still?3:alarm
    if(i&&walk){
     turn=mix(turn,1,ease(a/.34));stride=0
    }
    yaw=mix(yaw,1.98,ease((a-.19-late)/.34))
    yaw=mix(yaw,.98,ease((a-1.01-late)/.29))
    yaw=mix(yaw,.03,ease((a-1.79-late)/.4))
    tilt=0
   }
   const duration=e.voiced||e.d,count=pulses(e)
  const sound=still||!speaking||u>=duration?0:max(0,sin(PI*(u/duration*count%1)))**3
   bird(i,x,y,i?.91:.98,beat,yaw,sound,puff,stride,turn,still||freeze,tilt)
  }
  if(extra.crumb!=null){
   const q=still?1:ease(extra.crumb/.38)
   for(let j=0;j<5;j++)O('#ffc577',397+14*sin(j*17)+(1-q)*77,819+9*cos(j*21)-190*(1-q),j?5:10,j?4:8,j,brass,2)
  }
  let lift=dawn?0:still?1:ease(t/.91)+.012*sin((t-.91)*31)*exp(-14*(t-.91))*(t>.91?1:0)
  if(extra.lift!=null)lift=extra.lift
  if(freeze||extra.raised)lift=1.081
  g.drawImage(glass,0,-837*lift)
  for(let j of [0,1]){
   at(j?800:0,0,j?-1:1,0,1)
   R(grad(0,0,26,0,'#163542','#62807c','#192f37','#132d38'),0,0,26,930)
   R('#f3cc95',21,0,2,930);up()
  }
  R(down(891,930,'#f5c890','#5d7877','#143444'),0,892,800,38)
  if(!freeze&&!dawn&&extra.crumb==null&&e.b>=0)bubble(e)
 })
}
function movie(c,t,x){frame(c,x.art,min(seconds,max(0,t)),x.calm)}
// A coo is a breath with pulses in it. No microphone, speech service or voice.
const counts={hours:1,hour:1,didnt:2,never:2,everybody:4,everybodys:4,everything:3,loveliest:3,both:1,doesnt:2,people:2,especially:4,window:2,birthday:2,remember:3,remembers:3,exactly:3,saved:1,turned:1,asked:1,heard:1,called:1,listened:2,somewhere:2,quietly:3,quiet:2,move:1,lovely:2,once:1,whole:1,windowsill:3,who:1,said:1,somebody:3,someone:2,again:2,im:1,youd:1,whod:1,ear:1,ears:1,you:1,come:1,give:1,one:1,closer:2,bit:1,were:1,are:1,there:1,theres:1,being:2}
function pulses(e){
 if(e.b<0||e.text==='…')return 0
 if(e.beats)return e.beats
 const tokens=plain(e.text).match(/\p{Script=Latin}+|[\p{L}\p{N}]/gu)||[]
 let n=0
 for(const w of tokens){
  if(!e.l&&Object.prototype.hasOwnProperty.call(counts,w)){n+=counts[w];continue}
  if(e.l&&['oi','oido','oyes','dias','dia','lluvia','tenia','crei','aqui','ria','reir','oigo','ahi','ruido'].includes(w)){
   n+=['oido','tenia'].includes(w)?3:2;continue
  }
  let a=e.l?w.replace(/qu([ie])/g,'q$1'):w.replace(/([^aeiouyl])e(s?)$/,'$1$2')
  n+=max(1,(a.match(e.l?/[iu]?[aeo][iu]?|[iu]+/g:/[aeiouy]+/g)||[]).length)
 }
 return e.beats=n||max(1,G.letters(e.text).filter(s=>/\p{Extended_Pictographic}/u.test(s)).length)
}
function sing(e,out,rate,offset=0){
 if(e.voiced)e={...e,d:e.voiced}
 const r=rand(9377+e.b),at=round(rate*offset)
 function noise(t,d,f,volume,slide=0){
  let m=0
  for(let j=0,i=at+round(rate*t);j<d*rate&&i<out.length;j++,i++){
   let u=j/(d*rate),s=j/rate
   m+=.45*(2*r()-1-m)
   out[i]+=volume*min(1,u*60)*exp(-5*u)*(m+.35*sin(T*s*(f+slide*s))+.16*sin(T*s*2.46*f))
  }
 }
 if(e.id==='walk'){
  for(let t of [.39,.68,.94,1.27,1.61,2.11,2.38,2.69,3.05]){
   noise(t,.087,740,.096);noise(t+.029,.082,1260,.061)
  }
 }else if(e.id==='sash'||e.id==='pair'||e.id==='caught'){
  const d=e.id==='caught'?.2:.87
  for(let j=0;j<d*50;j++)noise(j/50,.071,155+55*sin(6*j/50),.045*sin(PI*j/(d*50)),340)
  noise(d,.18,119,.158);noise(d+.057,.12,233,.065)
 }else if(e.id==='bread'){noise(.17,.08,475,.07);noise(.31,.08,950,.055)}
 else if(e.b>=0){
  let a=0,m=0,n=pulses(e),base=e.b?367:259,level=e.low?.061:.112
  for(let i=0;i<e.d*rate&&at+i<out.length;i++){
   const s=i/rate,u=s/e.d,k=u*n,q=k%1
   let f=base*(1+.08*sin(PI*q)+.046*sin(5*s)+.012*sin(86*s)-.095*u+(/[?？]\s*$/.test(e.text)?.19*u**5:0))
   a+=T*f/rate
   m+=.18*(r()*2-1-m)
   out[at+i]+=level*min(1,s*20,(e.d-s)*13)*(.92+.08*sin(43*s))*
    sin(PI*q)**2*(sin(a)+.46*sin(2*a+.62)+.2*sin(3*a)+.29*m)
  }
 }
}
function soundtrack(art,enabled){
 const rate=48000,b=new AudioBuffer({numberOfChannels:1,length:rate*seconds,sampleRate:rate})
 if(enabled)for(const e of art.events)sing(e,b.getChannelData(0),rate,e.t)
 for(let a=b.getChannelData(0),i=0;i<a.length;i++)a[i]=Math.tanh(a[i]*2.5)
 return b
}
let ac=null,ring=false,retry=false,src=null,tracking=null
function soundLabel(){
 S.setAttribute('aria-pressed',String(ring));set('#sound span',L(retry?'retry':ring?'on':'off'))
}
function cut(){if(src)try{src.stop()}catch{}src=tracking=null}
function quiet(){cut();G.close(ac);ac=null;G.loud(false)}
function lost(a){
 if(ac!==a)return
 quiet();ring=false;retry=true;soundLabel();invalidate()
}
function sound(e,elapsed=0){
 if(!ac||!ring||ac.state!=='running'||away||job||tracking===e||G.reading())return
 cut()
 if(elapsed>=e.d)return
 try{
  let b=ac.createBuffer(1,ceil(24000*e.d),24000)
  sing(e,b.getChannelData(0),24000)
  src=ac.createBufferSource();src.buffer=b;src.connect(ac.destination)
  src.start(0,max(0,elapsed));tracking=e
 }catch{lost(ac)}
}
function listen(){
 if(!ring||away||job||document.hidden||G.reading())return
 if(ac?.state==='running')return
 if(ac)quiet()
 let a=null
 try{
  G.loud(true);a=ac=new (window.AudioContext||window.webkitAudioContext)()
  const start=a.currentTime
  a.onstatechange=()=>{
   if(a===ac&&(a.state==='interrupted'||a.state==='closed'||a.state==='suspended'&&a.currentTime>start))lost(a)
  }
  const b=a.createBufferSource();b.buffer=a.createBuffer(1,1,a.sampleRate);b.connect(a.destination);b.start()
  a.resume().then(()=>{
   if(a!==ac||a.state!=='running')return
   if(away||document.hidden||job||G.reading())return
   if(bread>=0&&bread<.45)sound({id:'bread',b:-1,d:.45},bread)
   else if(mode==='caught'&&alarm<.5)sound({id:'caught',b:-1,d:.5},alarm)
   else if((mode==='playing'||mode==='paused')&&bread<0)syncSound()
   else if(mode==='closed'||mode==='end')sound({b:0,d:.58,beats:2,text:''})
  }).catch(()=>lost(a))
  setTimeout(()=>{if(a.state!=='running'||a.currentTime<=start)lost(a)},1350)
 }catch{lost(a)}
}
let data,play,own=false,received=false,mode='closed',page='',away=false,job=null,file=null,prepared=null
let interruption=-1,t=-1,last=0,raf=0,hand=null,alarm=0,raised=false,bread=-1,prior='',spoken=-1,hasRead=false
let I=$('#status'),B=$('#link'),observer
function clearShare(){
 observer?.disconnect()
 const info=I.cloneNode(false),box=B.cloneNode(false)
 I.replaceWith(info);B.replaceWith(box);I=info;B=box;B.value='';B.hidden=true
 B.setAttribute('aria-label',L('copy'))
 if(lang){
  const map=new Map(['copy2','show','hand','copied'].map(k=>dict.get(k)))
  observer=new MutationObserver(()=>{
   for(let e of [I,...I.querySelectorAll('button')])for(let a of e.childNodes)
    if(a.nodeType===3&&map.has(a.data))a.data=map.get(a.data)
   if(!B.hidden)B.setAttribute('aria-label',L('manual'))
  })
  observer.observe(I,{childList:true,subtree:true})
 }
}
function invalidate(){
 file=prepared=null;F.textContent=L('film')
}
function titleFocus(){$('h1').focus({preventScroll:true});scrollTo(0,0)}
function labels(){
 document.documentElement.lang=lang?'es':'en';document.title=L('title');set('h1',L('title'))
 for(const key of ['push','next','read','send','who','prompt','privacy','more','finish','back'])set('#'+key,L(key))
 set('#movieNote',L('note'));set('legend',L('how'));set('#soft span',L('soft'));set('#awake',L('safe'))
 C.setAttribute('aria-label',L('closed'));soundLabel()
}
const rail=$('#rail')
function controls(){
 const closed=mode==='closed',end=mode==='end',still=mode==='paused',caught=mode==='caught'
 const canLift=closed||(!play.soft&&!caught&&!end&&!raised&&t>=.91)
 set('#go',L(closed?'open':end?'again':caught?'crumb':still?'resume':'pause'))
 show('#next',!closed&&!end&&!caught)
 show('#push',!closed&&canLift)
 rail.hidden=!canLift
 rail.classList.toggle('high',!closed)
 const visible=closed||end
 show('#post',own&&visible)
 $('#stage').classList.toggle('posting',own&&visible)
 show('#make',visible&&(!received||own||end||hasRead)||received&&!own&&hasRead&&mode==='paused')
 set('#make',L(own?'edit':received?'reply':'make'))
 set('#for',visible&&(own||received)?L('for',{name:iso(data[2])}):'')
 C.setAttribute('aria-label',L(closed?'closed':caught?'caught':play.soft?'pair':'sash'))
}
function stop(){cancelAnimationFrame(raf);last=raf=0}
function release(){
 if(!hand)return
 let id=hand.id;hand=null
 try{rail.releasePointerCapture(id)}catch{}
}
function suspend(){stop();release();cut()}
function syncSound(){
 const e=play.events[currentBeat(play,t)]
 sound(e,t-e.t)
}
function draw(){
 let props={raised}
 if(hand?.moved&&!reduced.matches)props.lift=hand.lift
 if(mode==='caught')props.alarm=alarm
 if(bread>=0)props.crumb=bread
 frame(C.getContext('2d'),play,t,reduced.matches,props)
}
function notify(){
 const i=currentBeat(play,t)
 if(i===spoken||mode==='closed'||mode==='caught'||bread>=0)return
 spoken=i
 const e=play.events[i]
 set('#voice',e.id==='sash'?L('stuck'):report(play,e)+(e.blink?' '+L('turn'):''))
}
function tick(ms){
 raf=0
 if(away||document.hidden||job||!form.hidden||G.reading())return
 const dt=last?min(.16,(ms-last)/1000):0
 if(last&&dt<.039){raf=requestAnimationFrame(tick);return}
 last=ms
 const old=spoken,hadBread=bread>=0
 if(mode==='playing'&&bread<0){
  const prev=t
  t=min(play.length,t+dt)
  if(prev<.91&&t>=.91)controls()
  if(t>=play.length){mode='end';release();controls();cut()}
  else syncSound()
 }else if(mode==='caught')alarm+=dt
 if(bread>=0){bread+=dt;if(bread>=1.65)bread=-1}
 notify()
 if(!reduced.matches||spoken!==old||dt===0||t===play.length||bread<0&&hadBread)draw()
 if(mode==='playing'||mode==='caught'&&!reduced.matches&&alarm<2.4||bread>=0)raf=requestAnimationFrame(tick)
 else last=0
}
function paintPage(){
 stop()
 if(away||document.hidden||job||!form.hidden||G.reading())return
 const w=min(960,max(480,round(C.clientWidth*2)))
 if(C.width!==w){C.width=w;C.height=round(w*930/800)}
 notify();draw()
 if(mode==='playing'||mode==='caught'||bread>=0)raf=requestAnimationFrame(tick)
}
function start(offset=0){
 suspend();alarm=0;raised=false;spoken=bread=interruption=-1
 t=offset;mode='playing';listen();controls();paintPage();$('#frame').scrollIntoView({block:'nearest'})
}
function surprise(){
 if(play.soft||raised||!['paused','playing'].includes(mode))return
 suspend();prior=mode;mode='caught';alarm=0;interruption=max(1,currentBeat(play,t))
 set('#voice',L('caught'));listen();sound({id:'caught',b:-1,d:.5})
 controls();paintPage();$('#go').focus({preventScroll:true})
}
function act(){
 if(away||job||G.reading())return
 if(mode==='end'&&!play.soft){
  const previous=play.events[1].text
  for(let i=0;i<5;i++){
   play=script(data)
   if(play.events[1].text!==previous)break
  }
 }
 if(mode==='closed'||mode==='end')return start()
 suspend()
 if(mode==='caught'){
  raised=true;bread=0;mode=prior;t=play.events[interruption].t;spoken=-1
  set('#voice',L('bread'));listen();sound({id:'bread',b:-1,d:.45})
 }else if(mode==='playing')mode='paused'
 else{mode='playing';listen()}
 controls();paintPage()
}
const go=$('#go')
let crumbTap=null,crumbTimer=0
go.onpointerdown=e=>{
 clearTimeout(crumbTimer)
 crumbTap=mode==='caught'&&e.pointerType==='touch'&&e.isPrimary?
  {id:e.pointerId,x:e.clientX,y:e.clientY}:null
}
go.onpointercancel=()=>{crumbTap=null}
go.onpointerup=e=>{
 const p=crumbTap;crumbTap=null
 if(!p||p.id!==e.pointerId||mode!=='caught'||Math.hypot(e.clientX-p.x,e.clientY-p.y)>12)return
 const r=go.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return
 const scene=play
 crumbTimer=setTimeout(()=>{
  if(play===scene&&mode==='caught'&&form.hidden&&!document.hidden&&!away&&!G.reading())act()
 },380)
}
go.onclick=()=>{clearTimeout(crumbTimer);act()}
$('#push').onclick=surprise
$('#next').onclick=()=>{
 if(away||job)return
 suspend();bread=-1
 const i=currentBeat(play,t)
 t=play.events[i+1]?.t??play.length
 mode=t===play.length?'end':'paused';controls();paintPage()
 if(mode==='end')$('#go').focus()
 else if(bread<0){listen();syncSound()}
}
rail.onpointerdown=e=>{
 if(rail.hidden||job||away||hand||e.button||!e.isPrimary||G.reading())return
 try{rail.setPointerCapture(e.pointerId)}catch{return}
 hand={id:e.pointerId,x:e.clientX,y:e.clientY,height:C.getBoundingClientRect().height,moved:false,closed:mode==='closed'}
}
addEventListener('pointerdown',e=>{
 if(hand&&hand.id!==e.pointerId){release();paintPage()}
},true)
rail.onpointermove=e=>{
 if(hand?.id!==e.pointerId)return
 const dy=hand.y-e.clientY
 if(!hand.moved&&(dy<=6||dy<=abs(e.clientX-hand.x)))return
 hand.moved=true
 hand.lift=hand.closed?clamp(dy/(hand.height*.9)):1+.081*clamp(dy/55)
 if(!reduced.matches)draw()
}
rail.onpointerup=e=>{
 if(hand?.id!==e.pointerId)return
 const dy=hand.y-e.clientY,dx=abs(e.clientX-hand.x),first=hand.closed
 const tap=!hand.moved&&abs(dy)<9&&dx<9
 const lift=clamp(dy/(hand.height*.9))
 release()
 if((dy>18&&dy>dx)||(first&&tap)){
  if(first){
   const phase=.5-Math.sin(Math.asin(1-2*lift)/3)
   start(tap||reduced.matches?0:.91*phase)
  }else surprise()
 }else paintPage()
}
rail.onlostpointercapture=rail.onpointercancel=e=>{if(hand?.id===e.pointerId){release();paintPage()}}
C.onclick=()=>{if(mode==='closed'&&!hand&&!away&&!job&&!G.reading())start()}
for(let k of ['blur','resize'])addEventListener(k,()=>{if(hand||k==='resize'){release();paintPage()}})
S.onclick=()=>{
 if(job||away)return
 ring=!ring;retry=false;invalidate()
 if(ring)listen();else quiet()
 soundLabel()
}
$('#read').onclick=()=>{
 if(job||away||G.reading())return
 suspend();hasRead=true
 if(mode==='playing')mode='paused'
 const first=!$('#bigger')
 const turns=transcript(play,interruption,raised,true)
 G.bigger('')
 const d=$('#bigger'),p=$('#giftWords')
 d.removeAttribute('aria-describedby')
 p.setAttribute('role','list')
 for(const line of turns){
  const part=put(p,'span',line)
  part.setAttribute('role','listitem');part.dir='auto'
 }
 if(first)G.fit(d)
 d.setAttribute('aria-label',L('read'));set('#bigger button',L('close'))
 p.focus({preventScroll:true});p.scrollTop=0
 d.onclose=()=>{
  p.textContent=''
  if(!form.hidden)return
  controls()
  paintPage()
 }
}
function reset(x,author){
 suspend();lang=x[1];clearShare();own=author;data=x;play=script(data)
 set('#error','');set('#gentle','');show('#awake',false)
 t=-1;spoken=bread=interruption=-1;raised=false;mode='closed';hasRead=false
 form.hidden=true;form.reset();$('#facts').replaceChildren()
 show('#stage',true);show('#sound',true);set('#voice','')
 labels();invalidate();controls();paintPage()
}
let chosenQuiet=false
const inputs=()=>Array.from($('#facts').children)
function addFact(value=''){
 const i=inputs().length
 if(i>=3)return
 const f=put($('#facts'),'textarea')
 f.rows=2;f.value=value;f.dir='auto';f.autocomplete='off'
 f.setAttribute('aria-label',L(['one','two','three'][i]));f.setAttribute('aria-describedby','prompt')
 show('#more',i<2)
 return f
}
function writing(){
 set('#error','')
 for(const f of form.querySelectorAll('[aria-invalid]')){
  f.removeAttribute('aria-invalid')
  if(f.id==='name')f.removeAttribute('aria-describedby');else f.setAttribute('aria-describedby','prompt')
 }
 const vals=inputs().map(f=>f.value.slice(0,1201))
 const name=$('#name').value.slice(0,1201)
 const help=vals.some(unsafe)||unsafe(vals.join(' '))||(plain(name)!=='socorro'&&unsafe(name))
 show('#awake',help)
 set('#gentle',!help&&vals.some(somber)&&!$('#quiet').checked?L('gentle'):'')
}
$('#make').onclick=()=>{
 if(job||away||G.reading())return
 suspend();quiet();clearShare()
 set('#bad','');show('#stage',false);show('#sound',false);form.hidden=false
 set('h2',L(received&&!own?'return':'maker'))
 $('#name').value=own?data[2]:''
 $('#pronouns').replaceChildren()
 for(let i=0;i<4;i++){
  const label=put($('#pronouns'),'label'),radio=put(label,'input')
  radio.type='radio';radio.name='pron';radio.value=String(i);radio.checked=i===(own?data[3]:0)
  label.append(L('p'+i))
 }
 $('#facts').replaceChildren()
 for(const s of own?data[4]:[''])addFact(s)
 $('#quiet').checked=own&&chosenQuiet;writing()
 $('h2').focus({preventScroll:true});scrollTo(0,0)
}
$('#more').onclick=()=>addFact()?.focus()
form.oninput=e=>{if(!e.isComposing)writing()}
form.oncompositionend=writing
$('#back').onclick=()=>{
 form.hidden=true;form.reset();$('#facts').replaceChildren();show('#stage',true);show('#sound',true)
 controls();paintPage();$('#make').focus()
}
form.onsubmit=e=>{
 e.preventDefault()
 if(away||job)return
 writing()
 function warn(k,f){
  f.setAttribute('aria-invalid','true');set('#error',L(k))
  f.setAttribute('aria-describedby',f.id==='name'?'error':'prompt error')
  f.focus();f.scrollIntoView({block:'nearest'})
 }
 const name=$('#name'),all=inputs(),nonempty=all.filter(f=>f.value.trim())
 const words=nonempty.map(f=>f.value.slice(0,1201))
 if([name.value.slice(0,1201),...words,words.join(' ')].some(danger)){
  show('#awake',true);$('#awake').focus();return
 }
 if(!valid(name.value,24))return warn('nameError',name)
 if(!nonempty.length)return warn('factError',all[0])
 for(const f of nonempty)if(!valid(f.value,60))return warn('factError',f)
 for(const f of [name,...nonempty])if(unkind(f.value))return warn('no',f)
 if(unkind(words.join(' ')))return warn('no',nonempty[0])
 const packet=[1,lang,name.value,+$('#pronouns input:checked').value,nonempty.map(f=>f.value),+$('#quiet').checked]
 if(G.write(packet).length>4000)return warn('tooLong',nonempty.reduce((a,b)=>a.value.length>b.value.length?a:b))
 chosenQuiet=$('#quiet').checked;reset(checked(packet),true);titleFocus()
}
$('#send').onclick=()=>{
 if(!own||job||away)return
 clearShare();G.send(location.origin+'/es/pigeons/you/#'+G.write(data),{info:I,box:B})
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
  signal.removeEventListener('abort',closeCodecs);closeCodecs()
  canvas.width=canvas.height=0
 }
}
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
const spec={width:864,height:1080,fps:30,bitrate:4200000}
const engine=import('/weightless/movie.js').catch(()=>null)
const fonts=Promise.all([400,500,700].map(n=>document.fonts?.load(n+' 28px Jost'))).catch(()=>{})
async function deliver(f){
 try{let files=[f];if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(file!==f||away)return
 const a=put(document.body,'a');a.download=f.name;a.href=URL.createObjectURL(f)
 a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);I.textContent=L('againSave')
}
function timeout(p,ms,backup=null){return Promise.race([p,new Promise(r=>setTimeout(()=>r(backup),ms))])}
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||post.hidden||G.reading())return
 if(file)return deliver(file)
 const token=job=new AbortController(),signal=token.signal,x=data,enabled=true
 const buttons=[...document.querySelectorAll('input:enabled,button:enabled')].filter(b=>b!==F)
 let rec,timer,plan=prepared,previous=-1
 function done(){
  if(job!==token)return
  clearTimeout(timer);G.close(rec);job=null
  for(let b of buttons)b.disabled=false
  F.textContent=L(file?'download':prepared?'record':'film');paintPage()
 }
 function progress(p){
  if(signal.aborted||token!==job)return
  let n=round(clamp(p)*100)
  if(n===previous)return
  previous=n;F.textContent=L('percent',{n})
  clearTimeout(timer);timer=setTimeout(()=>{if(job===token){token.abort();I.textContent=L('failed')}},45000)
 }
 suspend();quiet();clearShare();buttons.forEach(b=>b.disabled=true)
 signal.addEventListener('abort',done,{once:true});progress(0)
 try{
  if(!plan){
   const [lib]=await Promise.all([timeout(engine,2600),timeout(fonts,1400)])
   if(signal.aborted)return
   const art=script(x,true),sound=soundtrack(art,enabled)
   let test
   if(lib)try{test=await timeout(lib.canFilm({...spec,sound}),3000)}catch{}
   if(signal.aborted)return
   plan={art,sound,lib:test?.ok?lib:null,calm:reduced.matches}
   if(plan.lib&&test.how!=='fast'){prepared=plan;return}
  }
  let blob
  prepared=null
  if(plan.live){
   rec=new(window.AudioContext||window.webkitAudioContext)()
   await timeout(rec.resume(),2000)
   if(signal.aborted)return
   if(rec.state!=='running')throw 0
   blob=await live(plan,rec,plan.sound,plan.live,signal,progress)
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
 }catch{if(!signal.aborted){prepared=null;I.textContent=L('failed')}}
 finally{done()}
}
function load(){
 page=location.href;job?.abort();suspend();ring=retry=false;quiet()
 $('#bigger[open]')?.close()
 received=false;let message='',x=sample(home),raw,help=false
 if(page.includes('#')||/\/you(?:\/index\.html|\/)?$/.test(location.pathname)){
  try{raw=G.read();x=checked(raw);received=true}
  catch(e){
   if(e==='care'||e==='no'){
    x=sample(raw[1]);help=e==='care'
    if(!help)message=tr(raw[1],'declined')
   }else message=tr(home,'broken')
  }
 }
 show('#support',help);set('#bad',message);reset(x,false)
 if(help){
  set('#support',L('safe'));show('#stage',false);show('#sound',false)
  $('#support').focus()
 }
}
function moved(){if(page!==location.href)load()}
addEventListener('hashchange',moved);addEventListener('popstate',moved)
G.nap(()=>{
 away=true;suspend();quiet();job?.abort()
 if(mode==='playing'){mode='paused';controls()}
},()=>{away=false;moved();paintPage()})
function motion(){job?.abort();invalidate();release();paintPage()}
if(reduced.addEventListener)reduced.addEventListener('change',motion)
else reduced.addListener?.(motion)
load()
fonts.then(()=>{textCache.clear();paintPage()})
document.fonts?.addEventListener?.('loadingdone',()=>{textCache.clear();paintPage()})
const demo=script(sample(home),true)
window.pigeons={seconds:18,draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)poster(ctx,home)
 else movie(ctx,Number.isFinite(t)?t:0,{art:demo,calm:false})
}}
})()
