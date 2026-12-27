/* For small troubles. A printer has jammed, or somebody got the wrong mustard, and instead of oh no they get a concert: a cricket in white tie plays it in D minor, in one of three degrees of sadness, and whoever it’s for can take the bow. If what is written could be a real trouble he takes off his glasses and doesn’t play, and the page points to better words. The checking is done on the phone. It is careful rather than clever, and it can’t understand everything. What was written is in the link and nowhere else: pointcast.xyz/violin/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 C=$('#art'),D=$('#maker'),F=$('#film'),S=$('#sound'),I=$('#status'),B=$('#link'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),es=/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/'),
 root=es?'/es':'',route=location.origin+'/es/violin/you/#',
 {min,max,PI,abs,cos,sin,round,floor,exp}=Math,T=PI*2,
 K=(x,a=0,b=1)=>min(b,max(a,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
 set=(s,v)=>$(s).textContent=v,show=(s,b)=>$(s).hidden=!b,
 iso=s=>'\u2068'+s+'\u2069',clean=s=>s.normalize().trim().replace(/\s+/gu,' '),
 dict=new Map(`
pointcast|pointcast
sound on|sonido
sound off|sin audio
retry sound|reintentar
send one|dedicar
the world’s smallest violin|el violín más pequeño del mundo
a cricket in white tie, alone on a very big stage.|un grillo de frac, solo en un escenario enorme.
he’s played for royalty. he’s played for a man whose sandwich had the wrong mustard. he makes no distinction.|ha tocado para reyes y para un señor al que le pusieron otra mostaza en el sándwich. no hace distinciones.
for solo violin (very small).|para violín solo (muy pequeño).
large print|ampliar
read aloud|escuchar
stop reading|parar
i couldn’t read that aloud. here it is in large print.|no pude leerlo en voz alta. aquí está en letra grande.
what to say|qué decir
up at night|sin sueño
lower|grave
higher|agudo
play a note|una nota
play {pitch}|toca {pitch}
take your seat|toma asiento
skip ahead|saltar
let him play|que toque él
end the piece|terminar
send a reply|responder
edit mine|editar
encore|otra
a dedication|una dedicatoria
for little things you’d both laugh about.|para cosas que les den risa a los dos.
go back|volver
for · 16 letters|para · 16 letras
what happened?|¿qué pasó?
in your words · 40 letters|en tus palabras · 40 letras
how sad?|¿qué tan triste?
a little|un poco
very|mucho
opera|ópera
when he takes his glasses off|cuando se quite los lentes
your last line · 60 letters|tu última frase · 60 letras
your words appear here, without music.|aquí aparecen tus palabras, sin música.
from the audience|desde la butaca
your reply · 40 letters|tu respuesta · 40 letras
anyone with the link can read it.|quien tenga el enlace puede leerlo.
try it|probar
send it|enviar
as a video|en video
copy link|copiar
in my own words|en mis palabras
choose one|elige una
the printer.|la impresora.
the wi-fi at the airport.|el wifi del aeropuerto.
somebody ate the good yogurt.|se comieron el yogur bueno.
it’s monday again.|otra vez es lunes.
the toast landed that way.|el pan cayó del lado de la mantequilla.
one wet sock.|un calcetín mojado.
the door said pull.|la puerta decía «jale».
the last pistachio was shut.|el último pistache no se abrió.
the avocado was ready yesterday.|el aguacate era para ayer.
the tea went cold. again.|se enfrió el té. otra vez.
the other line moved.|la otra fila sí avanzó.
the fitted sheet.|la sábana con elástico.
the cat chose the box.|el gato prefirió la caja.
only the heel of the bread was left.|solo quedó la tapa del pan.
the elevator stopped on every floor.|el ascensor paró en cada piso.
one spoon. after all those dishes.|ya lavé todo. aparece una cuchara.
the cookie didn’t fit in the mug.|la galleta no cabía en la taza.
the lid is from something else.|la tapa es de otra cosa.
the last ice cube fell out.|se cayó el último hielo.
the banana opened at both ends.|el plátano se abrió por los dos lados.
the straw went all the way in.|el popote se fue hasta el fondo.
the sleeve went in the soup.|la manga en la sopa.
the book closed. no bookmark.|se cerró el libro. sin separador.
a whole blanket. one cold foot.|una manta entera. un pie frío.
the sticker left a little of itself.|la etiqueta dejó un recuerdo.
the pen worked until i had to sign.|la pluma servía hasta que fui a firmar.
the dog got the warm spot.|el perro se quedó con el lugar tibio.
the charger is two inches short.|al cable le faltan cinco centímetros.
the ad was louder than the movie.|el anuncio sonaba más que la película.
the window seat had no window.|el asiento de ventana no tenía ventana.
a seedless grape. with a seed.|una uva sin semilla. con semilla.
the butter was harder than the toast.|la mantequilla, más dura que el pan.
the knot got smaller.|el nudo se hizo más chiquito.
the dishwasher says one minute.|el lavavajillas dice «un minuto».
the dishwasher’s longest minute.|el minuto más largo del lavavajillas.
the umbrella is in the other bag.|el paraguas está en la otra bolsa.
the umbrella is the other way round.|el paraguas está al revés.
a parking spot! oh. a tiny car.|¡un lugar libre! ah. un coche chiquito.
three spoons. no fork.|tres cucharas. ni un tenedor.
the cereal was in. there was no milk.|ya había cereal. no había leche.
the corner brownie was spoken for.|ya apartaron la esquina del brownie.
the ticket came out upside down.|el boleto salió al revés.
the zipper caught the lining.|el cierre mordió el forro.
both earbuds said left.|los dos audífonos decían «izquierdo».
the duvet is all in one corner.|todo el relleno se fue a una esquina.
the new pencil rolled under the stove.|el lápiz nuevo se fue bajo la estufa.
one popcorn kernel. still thinking.|un grano de maíz. sigue pensando.
the song cut off before the big note.|se cortó justo antes de la nota alta.
the little pull tab came off alone.|la pestañita salió sola.
four messages about the printer.|cuatro mensajes sobre la impresora.
i’m bringing soup. you pick the bowls.|llevo sopa. tú eliges los platos.
do you want me to call them?|¿quieres que les llame yo?
that really is annoying, though.|eso sí molesta.
tell me the long version. i’ve got time.|cuéntame la versión larga. tengo tiempo.
i saved you the good one.|te guardé el bueno.
you can send a fifth message. i’m here.|me puedes mandar un quinto mensaje. aquí estoy.
i love you. even before the first note.|te quiero. desde antes de la primera nota.
applause|aplausos
a single rose|una sola rosa
again. slower.|otra. más lento.
jo|jo
for {name}|para {name}
from {name}|de {name}
{piece}, in D minor.|{piece}, en re menor.
adagio.|adagio.
adagio, then adagio.|adagio y luego adagio.
adagio. full orchestra (also him).|adagio. orquesta completa (también él).
tonight’s program|el programa de hoy
the house lights go down. the balcony is empty.|se apagan las luces. el palco está vacío.
he’s on his way. it’s a big stage.|ya viene. es un escenario enorme.
he tunes the violin.|afina el violín.
a bow for you. one for the balcony.|una reverencia para ti. otra para el palco.
your thumb is the bow|tu dedo es el arco
slide sideways. faster is louder, up is higher. or use the buttons.|desliza de lado a lado. más rápido, más fuerte. más arriba, más agudo. o usa los botones.
he waits, bow in the air, looking at you.|te mira y espera, con el arco en el aire.
the cricket plays for you alone.|el grillo toca solo para ti.
one tear. it’s his.|una lágrima. es de él.
someone in the empty balcony blows their nose.|en el palco vacío, alguien se suena la nariz.
he closes the case.|cierra el estuche.
he comes closer and takes off his glasses.|se acerca y se quita los lentes.
from the front of the stage|desde el borde del escenario
the cricket puts down his bow and takes off his glasses.|el grillo deja el arco y se quita los lentes.
i’ll put the violin away.|voy a guardar el violín.
if you’d like a few words instead, try here.|si buscas qué decir, aquí tienes algunas ideas.
a reply from the only seat in the house.|una respuesta desde la única butaca de la sala.
a name, up to 16 letters.|un nombre de hasta 16 letras.
what happened? up to 40 letters.|¿qué pasó? hasta 40 letras.
a few words for afterward, up to 60 letters.|unas palabras para después, hasta 60 letras.
a reply, up to 40 letters.|una respuesta de hasta 40 letras.
a little shorter for the link, please.|un poco más corto para que quepa en el enlace.
part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
sound didn’t start. try again or carry on quietly.|no se oyó. vuelve a intentar o sigue en silencio.
resume|seguir
in large letters|en letra grande
close|salir
tap to record|toca y graba
one moment, then try again.|espera un momento y vuelve a intentarlo.
cancel · {n}%|parar · {n}%
send or save|envía/guarda
no video this time. try the link.|no salió el video. prueba con el enlace.
nothing saved? open this page in your browser.|¿no se guardó? abre esta página en tu navegador.
violin.mp4|violin.mp4
violin.webm|violin.webm
the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
use copy or press and hold|toca copiar o mantén el dedo encima
show the link|ver enlace
copy the link|copiar enlace
link copied |enlace copiado 
the printer|la impresora
in D minor|en re menor
`.slice(1,-1).split('\n').map(s=>s.split('|'))),
 keys=[...dict.keys()],group=(s,n)=>keys.slice(keys.indexOf(s),keys.indexOf(s)+n),
 L=(s,v={})=>(es&&dict.get(s)||s).replace(/\{(\w+)\}/g,(_,i)=>v[i]),
 events=group('the printer.',50),lines=group('i’m bringing soup. you pick the bowls.',7),
 replies=group('applause',3),tempi=group('adagio.',3),
 choice=(k,list)=>typeof k==='string'?k:L(list[k]),
 title=x=>L('{piece}, in D minor.',{piece:iso(choice(x[2],events).replace(/[.,;:!?。！？]+$/u,''))}),
 ending=x=>choice(x[4],lines),forYou=x=>L('for {name}',{name:iso(x[1])}),
 demo=[1,L('jo'),49,1,5],seconds=30
function translate(node){
 for(let a of node.childNodes)if(a.nodeType===3&&dict.has(a.data))a.data=L(a.data)
}
if(es){
 document.documentElement.lang='es'
 document.querySelectorAll('a,label,button,p,legend,h1,h2').forEach(translate)
 for(let a of document.querySelectorAll('[aria-label]'))a.setAttribute('aria-label',L(a.getAttribute('aria-label')))
 new MutationObserver(()=>{
  translate(I);I.querySelectorAll('button').forEach(translate)
  if(!B.hidden)B.setAttribute('aria-label',L('the link. use copy, or press and hold'))
 }).observe(I,{childList:true,subtree:true})
}
for(let a of document.querySelectorAll('a:not(#home)'))a.setAttribute('href',root+a.getAttribute('href'))
const index=(n,a)=>Number.isInteger(n)&&n>=0&&n<a.length,
 good=(s,n)=>typeof s==='string'&&s.length<=1024&&clean(s)===s&&G.letters(s).length<=n&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&
 !/[\p{Cc}\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ud800-\udfff]/u.test(s)
function valid(x){
 if(!Array.isArray(x)||!good(x[1],16))return false
 if(x[0]===2)return x.length===3&&(index(x[2],replies)||good(x[2],40))
 return x[0]===1&&x.length===5&&(index(x[2],events)||good(x[2],40))&&index(x[3],tempi)&&(index(x[4],lines)||good(x[4],60))
}
// Only the fixed selections are trusted. Check all free text, including names,
// before playing, sending or filming. No words go to a service.
const serious=[
 /\b(run over|ran over|put .{1,14} down|heaven|heavens|in a better place|last breath|nothing left|won t wake up|not breathing|gave up|leukemia|ms diagnosis|the end for me|not coming back|won t be here|not going to be here|end my life|wish it would end|can t stop|out of meds|do not feel safe|strangled|too much to bear|i need help|depression|abandonment|behind on|creditors|collectors|custody|under investigation|taken away|policia|me quitaron|no regresa|no va a regresar|no quiere vivir|no quiero estar|se nos acaba|no doy mas|no estar aqui|no tiene caso|me siento fatal|me siento mal|ya no hay|ya no puedo|ya no quiero|cielo|no aguanto|no se que hacer|no lo logro|no pude salvar|la han ingresado|sin comer|me han robado|choque|me han despedido|me han echado|me siento insegur\w*|quedamos sin|le hicieron dano|ya no aguanto|se lo llevaron|se la llevaron|me van a echar|me han dejado|pagar|desahuci\w*|hospitaliz\w*)\b/,
 /\b(sad|suicidal|sick|panic|depressed|mourning|hospice|scared|hurt|die|died|dead|dying|cancer|heartbreak|broken|frightened|help|death|debt|jail|prison|rape|suicidio|muerte|murio|cancer|triste|miedo|violacion|deuda|carcel)\b/,
 /\b(mental health|sectioned|chemo|rehab|grief|paraly\w*|injur\w*|trauma\w*|pneumon\w*|seiz\w*|schiz\w*|septic|disease\w*|collaps\w*|car wreck|abduct\w*|stabbed|victim\w*|blind|deaf|bedridden|dreading|terrible news|no longer alive|crossed over|took their own|not here anymore|bad (?:fall|news)|want to leave|don t feel safe|being watched|feeling down|no job|laid me off|redundan\w*|eviction|out of (?:money|cash)|can t make rent|reposses\w*|facing time|being held|in custody|overdrawn|fired me|let go|fading away|my (?:mom|mum|mother|dad|father|sister|brother|friend) is gone)\b/,
 /\b(clinic\w*|neumon\w*|ictus|tumor\w*|victima\w*|ansiedad|psic\w*|tengo panico|no duerme|esta fatal|agon\w*|acaban de morir|ha partido|no (?:va a )?volver|se (?:ha )?marchado|ataud|se (?:me )?perdio|da[nñ]\w* fisico|no me siento|sin fuerzas|sin recursos|no (?:le|les) alcanza|no se como pagar|estoy en la calle|sin techo|no queda nada|me (?:han )?dejado|me cort[o]|quiero acabar|ya me canse|no le veo sentido|que todo termine|ya no mas|no puedo seguir|tengo deudas|me van a sacar|estoy en riesgo|sin ganas|me (?:estan )?busca\w*|robaron|robo|rejas|secuestro|delito\w*|procesad\w*|prision|sentenci\w*)\b/,
 /\b(i miss|we miss|miss me|miss mum|miss mom|miss dad|i wish|wish (?:you|she|he)|passed on|didn t wake|never woke|no longer here|not with us|put (?:her|him|them) down|rainbow bridge|had to say goodbye|memorial|bury|ashes|suicide|euthani\w*)\b/,
 /\b(stage (?:one|two|three|four|iv|iii|[oi])|a e|aed|rushed|terminal\w*|test came|prognosis|sepsis|pneumonia|kidney|dialysis|suffer\w*|heart|clot|numb\w*|concussion|passed out|can t move|can t eat|can t sleep|won t wake|won t eat|can t feel|can t walk|disabled|wheelchair|bad news|not doing (?:good|well)|cut (?:my|him|her|your|them)\w*|cutting|hanging|hang myself|jump\w*|spiked|blackmail\w*|beat\w*|fighting|following|followed|attacked|chasing|chased|shak\w*|screaming|scream|anorexi\w*|bulimi\w*|bipolar|ptsd|mental|anemia|panic|drug\w*|drunk|rehab|drinking again)\b/,
 /\b(moved out|walking out|ran away|we re over|it s over|done with|went away|abandoned|unfaithful|doesn t love|doesn t want|stopped loving|no longer loves|doesnt love|said goodbye|wants a break|ran off|affair|another (?:woman|man)|doesn t care|blocked me|cut me off|my ex|ex wife|ex husband|broke our|relationship|love me|doesn t talk|won t talk|won t come home|won t come back|hasn t come home|hasn t come back|no home|nowhere|no place to|shelter|sleeping (?:outside|rough)|let (?:me|us|her|him|them) go|made redundant|redundancy|unpaid|out of work|no work|savings|bail\w*|bust\w*|sheriff|warrant\w*|restraining|charged|sentenc\w*|criminal|accus\w*|indict\w*|took \w+ away|dui|probation|trouble|fines?|summons|visa|eviction|reposse\w*|laid me off|can t make ends meet|no (?:gas|electricity)|lights cut off)\b/,
 /\b(can t do|can t (?:keep|live|bear|stand)|can t anymore|can t (?:see|find) a way|give up|all over|ending (?:it|everything)|make it stop|want (?:it|everything|this) (?:all )?to (?:end|stop)|i m done|im done|i am done|done living|tired of|i hate|hate myself|no (?:one|reason|way|hope|future|more|point|will)|nothing (?:left|matters|to live)|nobody (?:would|cares|loves)|a burden|without me|vanish|fade|ever wake|forever|wake up|last (?:day|night|time|note|message|text|letter|words)|don t want|not (?:exist|be here)|want to sleep|wanna (?:go|leave|sleep)|there s no|can t carry on|empty|can t anymore|done fighting|had enough|worth it|anymore|any longer|end everything|end my|take my|take (?:his|her) life|slit|wrists?|wants? to hurt|worth living|no longer want|out of here|on a bridge|better off|different world|i give up)\b/,
 /\b(no desper\w*|no (?:se |me )?sient\w* bien|se (?:nos |me )?(?:ha |han )?(?:ido|muerto)|ya no (?:esta|estara|volv\w*|vino|viene|respira)|no (?:volvio|regreso|esta con)|en paz|nos (?:falta|abandono)|partio|ya part\w*|partida|enterr\w*|me hace falta|la falta que|te echo|te extrano|malas noticias|sueno eterno|fallecio|colapso|terapia|gripe|ataque|embolia|ictus|clinica|dolor|infec\w*|sindrome|desmay\w*|convuls\w*|contagi\w*|ahog\w*|no pued\w* (?:dormir|comer|caminar)|cuidado intensivo|cuidados|no (?:responde|reacciona|come)|de (?:gravedad|salud)|hospital|no da senales|pronostico|pronostican|ingresaron|fractur\w*|choc(?!olates?\b)\w*|diabet\w*|me siento fatal|se siente mal)\b/,
 /\b(sigui\w*|me sigue\w*|persig\w*|aterr\w*|aterror\w*|pavor|espant\w*|grit\w*|mied\w*|pelea\w*|pele\w*|abandon\w*|ya no (?:me|nos|lo|la|le|te)|me (?:odio|odia)|no me (?:ama|quiere|habla|contesta)|cuernos?|con otr\w*|se acabo|distanci\w*|me (?:plant\w*|traicion\w*|rechaz\w*|bloque\w*|cambi\w* por)|mi ex|se largo|me cambio|no vuelve|mi relacion|se march\w*|me fui de casa|echar\w* de casa|nos peleamos)\b/,
 /\b(corrieron|me (?:corri\w*|echaron|botaron|sacaron)|sin (?:nada|ingresos|fondos|chamba|empleo|curro|laburo|donde|hogar)|no tengo|no hay para|no (?:me |nos )?(?:lleg\w*|alcan\w*)|fin de mes|cobr\w*|embarg\w*|pension|sueldo|credit\w*|multa\w*|desemple\w*|imput\w*|captur\w*|defensor|fiscal\w*|juici\w*|detencion|acusa\w*|lio\w*|orden de|sentenc\w*|calabozo|me llevaron|se lo llevaron|me llevaron|econom\w*)\b/,
 /\b(me quiero|quiero (?:ir|que (?:acabe|termine)|dormir|acabar)|quisiera|ojala|ya no|hart[oa]s?|cansad\w* de|no (?:sirv\w*|soport\w*|hay|valgo|encuentro)|de vivir|sin (?:ganas|razon)|quiero que pare|para que (?:vivir|seguir)|sin mi|sin (?:mi|esperanza)|nunca mas|me rindo|me canse|odio mi vida|me odio|hasta aqui|un estorbo|una carga|todo acabe|terminar con|ultimo (?:dia|mensaje|adios)|hasta nunca|sin fuerzas|vaci[oa]|ahorc\w*|saltar|tirar\w* al|acabar\w* todo)\b/,
 /\b(death|dead|die[ds]?|dying|deceased|fatal\w*|funeral\w*|rip|grie\w*|bereav\w*|mourn\w*|cemeter\w*|widow\w*|orphan\w*|hospice|miscar\w*|stillborn|passed|gone|loss|lost|missing|drown\w*|kill\w*|murder\w*|buried|burial|coffin|put down|put to sleep|no longer with|didn t make it)\b/,
 /\b(muer\w*|murio|morir\w*|muri\w*|mat[aoe]\w*|fallec\w*|defuncion|funera\w*|velori\w*|entierro|luto|duelo|pesame|dep|qepd|viud\w*|huerfan\w*|aborto\w*|perdi\w*|perder\w*|desaparec\w*|se (?:nos |me )?fue|nos dejo|ya no esta|al cielo|descans\w* en paz|no sobreviv\w*|lo durmieron)\b/,
 /\b(ill|illness\w*|unwell|sick\w*|poorly|flu|cold|fever\w*|hospital\w*|er|icu|urgent|emergenc\w*|ambulanc\w*|diagnos\w*|doctor\w*|medical|health|scan\w*|test results?|positive|lump|tumou?r\w*|cancer\w*|chemo\w*|radiation|surg\w*|operat\w*|coma|pain\w*|ache\w*|\w+ache|covid\w*|virus|infect\w*|strok\w*|seizure\w*|dementia|diabet\w*|attack\w*|heart\w*|hiv|aids|pregnan\w*|blood\w*|ble[ed]\w*|pills?|overdos\w*|addict\w*|relaps\w*|treatment|nause\w*|vomit\w*|faint\w*|breath\w*|chok\w*|exhaust\w*|injur\w*|hurt\w*|fractur\w*|burn\w*|wound\w*|fell|fall\w*|accident\w*|crash\w*|broken|broke\w*|hit|bruise\w*)\b/,
 /\b(enferm\w*|malit\w*|grave\w*|salud|fiebre|gripe|catarro|tos|resfriad\w*|urgencia\w*|uci|uti|internad\w*|ingres\w*|medic\w*|diagnost\w*|analisis|resultados|positiv\w*|bulto\w*|quimio\w*|cirug\w*|oper\w*|duele\w*|dol(or|io|iend)\w*|infarto\w*|derrame\w*|corazon\w*|sangr\w*|herid\w*|herir\w*|lastim\w*|lesion\w*|golpe\w*|peg[oa]\w*|romp\w*|rot[oa]s?|quebr\w*|quem\w*|accident\w*|choq\w*|cai\w*|cayo|atropell\w*|embara\w*|bebe|vomit\w*|mare\w*|pastill\w*|tratamiento\w*|adic\w*|recaid\w*|demencia|demasiado mal|est\w* mal|siento mal|no (?:pued\w* )?respir\w*)\b/,
 /\b(afraid|fear\w*|scared?|scary|terrif\w*|fright\w*|anxi\w*|panic\w*|worri\w*|worry\w*|unsafe|danger\w*|threat\w*|bull(y|i)\w*|abuse\w*|abusiv\w*|assault\w*|harass\w*|stalk\w*|rape\w*|viol(?!in(?:es|s)?\b)\w*|kidnap\w*|shoot\w*|gun\w*|weapon\w*|knife|war|trauma\w*|help|cry\w*|cried|devastat\w*|upset|not (?:ok\w*|fine|well|safe)|alone|lonely|left|leav\w*|divorc\w*|separat\w*|cheat\w*|dump\w*|break\w* up|breakup|split|abandon\w*|ended it|walked out|goodbye|ghosted|rejected|miss (?:you|him|her|them|my))\b/,
 /\b(miedo\w*|susto|asust\w*|temor\w*|temo|terror\w*|preocup\w*|ansie\w*|ansios\w*|angust\w*|panico|peligro\w*|amenaz\w*|insegur\w*|acos\w*|agres\w*|secuestr\w*|arm[ao]s?|dispar\w*|guerra|maltrat\w*|abus\w*|ayud\w*|llor\w*|trist\w*|no est\w* bien|soledad|sol[oa]s?|dej[oa]\w*|se va|se han ido|se ha ido|termin\w*|cort\w*|separ\w*|engana\w*|engan[oa]|infiel\w*|ruptura|rechaz\w*|adios|extran\w*|echo de menos)\b/,
 /\b(money|cash|financial\w*|rent\w*|evict\w*|debt\w*|owe\w*|loan\w*|bank\w*|bills?|credit|pay\w*|paid|afford\w*|poor|broke|fired|laid off|layoff\w*|unemploy\w*|job\w*|food|hungr\w*|starv\w*|homeless\w*|foreclos\w*|mortgage\w*|stolen|rob(?!ots?\b)\w*|scam\w*|fraud\w*|arrest\w*|detain\w*|police|cops?|jail\w*|prison\w*|court\w*|law\w*|sued|suing|legal\w*|illegal\w*|trial|custody|charges?|convict\w*|deport\w*|immigra\w*|in trouble)\b/,
 /\b(dinero|plata|lana|peso\w*|deud\w*|deb[oe]\w*|prestamo\w*|pag\w*|pago|alquiler\w*|renta\w*|banc\w*|hipoteca\w*|desahuc\w*|desaloj\w*|factura\w*|quiebra|pobre\w*|hambre|sin (?:comer|casa|techo|trabajo|empleo|un peso|sueldo)|despid\w*|desped\w*|echar\w*|echaron|paro|desemple\w*|estafa\w*|asalt\w*|polici\w*|poli|carcel\w*|prision\w*|pres[oa]s?|deten\w*|detuv\w*|arrest\w*|abogad\w*|ley|denunci\w*|demanda\w*|juicio\w*|juez\w*|juzgad\w*|migr\w*|custodia|problemas|lios|apuros)\b/,
 /\b(depress\w*|depres\w*|suic\w*|sui\w*dal|self harm\w*|harm\w*|despair|hopeless\w*|worthless|pointless|end it|no point|do not want|cant (?:go|take|cope)|can t (?:go|take|cope)|give up|giving up|kms|kys|od|over it|quit life|unali\w*|fade away|leave this world|disappear\w*|exist\w*|want out|want to go|not wake|my life|better off|sin (?:ganas|salida|sentido)|no (?:puedo|aguanto|quiero|quiere|quedo|hay salida|vale la pena)|quitar\w* la vida|acabar con|desesper\w*|rend\w*|rindo|irme|me voy|no despertar|hac\w* dano|dano\w*|para siempre|ya basta)\b/,
 /[💔⚰🪦💀☠🆘🔫🔪🩸🏥🚑😭😰😨😱🤕🤒]/u
]
const sensitiveWords='hospital urgencias enfermo enferma quimio ambulancia cancer funeral fallecio muerte suicide suicidal suicidio matarme depressed depression depresion despidieron despedido despido desahucio eviction miscarriage murdered divorcio divorce'.split(' ')
function nearWord(s,t){
 if(abs(s.length-t.length)>1)return false
 if(s.length>t.length)return nearWord(t,s)
 let i=0
 while(i<s.length&&s[i]===t[i])i++
 if(i===s.length)return true
 if(s.length<t.length)return s.slice(i)===t.slice(i+1)
 return s.slice(i+1)===t.slice(i+1)||
  s[i]===t[i+1]&&s[i+1]===t[i]&&s.slice(i+2)===t.slice(i+2)
}
function heavy(s){
 let a=s.normalize('NFKD').toLowerCase().replace(/[\p{M}\p{Cf}]/gu,'').replace(/[013457@$]/g,c=>({'0':'o','1':'i','3':'e','4':'a','5':'s','7':'t','@':'a','$':'s'})[c])
 let b=a.replace(/[^a-z]+/g,' ').trim(),d=b.replace(/ /g,'')
 let plain=b.replace(/([a-z])\1{2,}/g,'$1')
 let short=b.replace(/([a-z])\1+/g,'$1')
 let unrelated=/^(?:fuerte|suerte|cancel|dancer)$/
 if(b.split(' ').some(w=>w.length>=5&&!unrelated.test(w)&&sensitiveWords.some(t=>nearWord(w,t))))return true
 if(/[$€£¥]\s*\d|\d\s*[$€£¥]/u.test(s))return true
 if(/\b(hospi?|hospit\w*|ospital\w*|urgenc\w*|a and e|nicu|intensive care|intensivos|er again|dide|die+d|ded|mur[iy]o|fayec\w*|se nos fue|se me fue|ya descansa|q e p d|rest in peace|past away|won ?t make it|isn ?t eating|not eating|didn ?t come (?:home|back)|never came home|say bye|arco ?iris|not gonna make it)\b/.test(b))return true
 if(/\b(vets?|veterinar\w*|durmi[eo]\w* a|dormirl[oa]s?|eutan\w*|put .{1,19} (?:to sleep|down)|had to put|last walk|crossed the bridge|over the rainbow|said bye|saying goodbye|no more walks|durmieron|dormir a|sacrific\w*|se nos durmio|se quedo dormid[oa]|no aparece|no ha vuelto|no ha regresado|sigue sin comer)\b/.test(b))return true
 if(/\b(sacked|axed|pink slip|let me go|laid ?off?|la[iy]d? .{1,12} off|downsizing|hours? (?:got )?cut|furlough\w*|last shift|cut (?:my|our) hours|got the sack|contract|despido|desvincul\w*|de baja|chamba|laburo|curro|contrato|recorte|liquidaron|cesante|me (?:acaban de )?correr|me echaron|me fui al paro)\b/.test(b))return true
 if(/\b(last (?:dollar|cent|penny)|dollars?|quid|card (?:was |got )?declined|need groceries|nothing to eat|ni para (?:el |la )?(?:bus|camion|comer|pan|gas)|can t afford|until payday|till payday|overdraft|can t cover|past due|no cash|zero balance|sin (?:un |una )?(?:duro|centavo|cinco|varos?|cobre|peso|guita|lucas?)|en numeros rojos|no (?:me |nos )?da para|no (?:me |nos )?queda|cortaron la luz)\b/.test(b))return true
 if(/\b(packed (?:her|his|their|my) bags|wants? (?:some )?space|needs? (?:some )?space|called it quits|we (?:re|are) (?:done|through|over)|ended things|asked for a break|isn ?t coming back|we ended|took the kids|not together|just friends|moving out|no longer together|nos dimos un tiempo|pidio (?:un )?tiempo|quiere espacio|somos amigos|solo amigos|lo dejamos|lo nuestro|se fue de casa|me fue infiel)\b/.test(b))return true
 if(/\b(can ?t(?:$| (?:do|go|keep|take|handle|cope|bear|see|stand|face|live|deal|carry|pay|make|sleep|eat|aford|any|more))|canot|can not|couldn ?t cope|duno if|don ?t know if|don ?t wana|do not wana|don ?t want|cant take|im not ok|can i go on|keep going|go on living|out of options|end things|end it|end this|what ?s the point|i ?m so done|a way out|no way out|rather be dead|bad thoughts|no (?:m |me )?da para|no (?:kiero|qiero|kero|puedo|puedo mas|pudo mas|pued|pu[eod]|puo|pued[oa] seguir)|no se si puedo|me quede sin (?:casa|nada|lana)|no se si seguir|no sigo|no mas|no doy|me rindo|pa que seguir)\b/.test(short))return true
 if(/hospital|hosptial|urgencias|laidmeoff|laidoff|firedme|puttosleep|dogdown|catdown|gotdumped|wedone|cantdo|canttake|cannotdo|cantcope|nomedapara|nokiero|noquier|nopued|nomeda[mp]|noseguir|mehequedadosin|sintrabajo|me(?:han)?despid|me(?:ha)?dejado|sefuemiperro|sefuemigat|murio|muerte/.test(d))return true
 return serious.some(r=>r.test(b)||r.test(a)||r.test(plain))||/died|didntmakeit|deceased|wanttobegone|bemyend|enditall|notwake|donthavetolive|dolor|mepeg[o]|semefue|mimamaenferma|sefueparasiempre|sick|murio|muerte|fallec|cancer|quitarse|quitarselavida|matarme|suicid|suisid|unalive|selfharm|killmyself|killyourself|endmylife|dontwantto|dontwannabe|wanttodie|wannadie|wishiw|wasntalive|cantdoit|cantanymore|nolongerlive|notwanttolive|notbehere|tiredof(living|life|everything)|notaroundanymore|neverwa[kt]|notworthliving|goodbyeforever|heartbroken|passedaway|passaway|lastbreath|depression|quitarme|matarme|matarse|quieromor|nomass|tiredofitall|icant|cantgoon|cantkeep|mequiero|quierodejar|nomassentido|nomasvida|nopuedomas|noquiero|noviv|novalevivir|vivirmas|dormirparasiempre|dejar(de)?existir|dejar(de)?vivir|yaparaque|sinmi|seh(a|an)ido|medejo|sindinero|lavidanotiene/.test(d)
}
function phrase(s){
 return s.normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'')
  .replace(/[’']/g,'').replace(/[.,!?¡¿…"]/g,' ').trim().replace(/\s+/g,' ')
}
const familiar=new Set([...events,...lines,...replies].flatMap(s=>[phrase(s),phrase(dict.get(s))]))
function small(s){
 let p=phrase(s).replace(/^(?:lol|jaja(?:ja)*) /,'').replace(/ (?:again|otra vez|lol|jaja(?:ja)*)$/,'')
 if(familiar.has(p))return true
 return [
  /^(?:(?:my|the) )?(?:(?:phone|cell|cellphone|mobile|laptop|battery|printer|charger|plant|houseplant) (?:just )?(?:died|is dead|broke|is broken)|dead battery)$/,
  /^(?:im |i am )?dying of boredom$/,
  /^(?:rip (?:my |the )?(?:phone|battery|charger)|(?:i )?broke a nail)$/,
  /^(?:i )?(?:killed (?:my|the) (?:house ?plant|plant|cactus)|lost (?:my|the) (?:(?:left|right) )?(?:keys|sock|earbuds?|headphones))$/,
  /^(?:(?:my|the) )?(?:(?:coffee|tea) (?:went|got|is) cold|cold (?:tea|coffee)|toast (?:is burnt|fell butter side down)|(?:smallest )?violin)$/,
  /^(?:se (?:me )?murio (?:el|mi|la) (?:cel(?:ular)?|movil|telefono|bateria|pila|planta|plantita)|(?:mi|el|la) (?:cel(?:ular)?|movil|telefono|bateria|planta) (?:se )?murio|(?:pila|bateria) muerta)$/,
  /^(?:me muero (?:de|del) aburrimiento|mate (?:a )?(?:mi|la) (?:planta|plantita)|perdi (?:mis|las) llaves|se me perdieron (?:mis|las) llaves|se acabo el cafe|se me cayo la tostada|se me rompio una una)$/
 ].some(re=>re.test(p))
}
function blocked(x){
 // Some ordinary first names also look like a warning. Only exempt
 // a complete name in the dedication, never a word in the message.
 let name=phrase(x[1]),known=/^(?:rob|robb?ie|robyn|robin|robert[oa]?|bill|mateo|matteo|violet[a]?|viola|beatriz|beatrice|dolores|sol|lana|matea|mateus|owen|courtney|lawrence|paz|lola|soledad|esperanza)$/
 let free=[x[2],x[4]].filter(v=>typeof v==='string'&&!small(v))
 if(free.some(v=>/^(?:(?:lol|jaja) )?(?:my|our|mi|nuestro|nuestra) (?:dad|mom|mum|dog|puppy|cat|kitten|pet|papa|mama|perr(?:it)?[oa]|gat(?:it)?[oa]|mascota)$/.test(phrase(v))))return true
 if(free.some(heavy))return true
 let who=known.test(name)?'':x[1]
 if(who&&heavy(who)){
  let [first,...tail]=name.split(' ')
  if(!known.test(first)||!tail.length||heavy(tail.join(' ')))return true
  who=tail.join(' ')
 }
 let parts=[who,...free].filter(Boolean)
 return parts.length>1&&heavy(parts.join(' '))
}
// The stalls, two unoccupied galleries and a very small member of the orchestra.
let c
const black='#100f20',wine='#68152f',ruby='#ab2740',copper='#b56535',gold='#ffc565',
 cream='#fff1bf',lime='#daf08b',jade='#60bd86',green='#287561',pine='#103e39',coat='#20243b'
function at(x=0,y=0,r=0,z=1,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function up(){c.restore()}
function box(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(r&&c.roundRect){c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}else c.fillRect(x,y,w,h)
}
function o(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,T);c.fill()}
const paths=new Map()
function p(f,d,n=0){
 let q=paths.get(d)
 if(!q){
  q=new Path2D('M'+d)
  if(paths.size<450)paths.set(d,q)
 }
 if(n){c.strokeStyle=f;c.lineWidth=n;c.stroke(q)}else{c.fillStyle=f;c.fill(q)}
}
function crop(x,y,w,h){c.beginPath();c.rect(x,y,w,h);c.clip()}
function grad(x,y,X,Y,...a){
 let g=c.createLinearGradient(x,y,X,Y)
 a.forEach((s,i)=>g.addColorStop(i/(a.length-1),s));return g
}
function glow(x,y,w,f){
 let g=c.createRadialGradient(x,y,0,x,y,w)
 g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');o(g,x,y,w)
}
function jewel(x,y,r,f=cream){
 at(x,y,0,r);p(f,'0 -1Q.1 -.07 .76 0Q.1 .07 0 1Q-.1 .07 -.76 0Q-.1 -.07 0 -1');up()
}
function draw(g,w,h,fn){
 c=g;let a=c.canvas,z=min(a.width/w,a.height/h)
 at();c.setTransform(1,0,0,1,0,0);c.lineCap=c.lineJoin='round'
 box(black,0,0,a.width,a.height)
 at((a.width-z*w)/2,(a.height-z*h)/2,0,z);crop(0,0,w,h);fn();up();up()
}
function text(s,x,y,size,w,f=cream,serif=false){
 c.font=serif?'italic '+size+'px Georgia,serif':'500 '+size+'px Jost,system-ui,sans-serif'
 c.direction=G.way(s);c.textAlign='center';c.textBaseline='middle';c.fillStyle=f;c.fillText(s,x,y,w)
}
function block(s,x,y,w,h,n,rows,f=cream,serif=false){
 let a=G.fold(s,max(8,floor(w/n*1.83)),rows),d=min(h/a.length,n*1.26)
 a.forEach((q,i)=>text(q,x,y+(i-(a.length-1)/2)*d,d/1.26,w,f,serif))
}
function trim(x,y,w){
 at(x,y)
 for(let k of [-1,1]){
  at(0,0,0,k,1);p(gold,'14 0H'+w,1.4);o(gold,14,0,2);up()
 }
 jewel(0,0,8,gold);up()
}
function stand(x,y,z){
 at(x,y,-.025,z)
 o('#170f2280',0,0,49,6)
 p(black,'-34 0L0 -18L34 0M0 -2V-96',6);p(copper,'0 -20V-82',2)
 o(black,0,-77,8);o(gold,0,-78,5)
 p(black,'-45 -81L-36 -131H36L46 -81Z')
 for(let i of [-1,1]){
  at(0,0,0,i,1)
  p('#c27e4a','0 -84V-125L33 -131L40 -85Z')
  p(cream,'0 -87V-128Q19 -137 33 -134L39 -90Z')
  for(let j=0;j<2;j++){
   at(4,-122+16*j,-.1)
   for(let k=0;k<5;k++)box('#906657',0,k*2.1,26,.65)
   for(let k=0;k<4;k++){
    let u=4+6*k,v=3+(j*5+k*13+i+1)%7
    o(black,u,v,1.7,1.2,-.4);box(black,u+1,v-5,1,5)
   }
   up()
  }
  up()
 }
 box(black,-48,-86,96,7,3);box(gold,-47,-86,94,1.5);up()
}
function glasses(x,y,r=0,z=1){
 at(x,y,r,z)
 p(black,'-10 -3Q0 -11 10 -3M-54 -2L-68 -9M54 -2L66 -9',4)
 p(gold,'-9 -4Q0 -10 9 -4',1.7)
 for(let j of [-1,1]){
  at(31*j,0)
  o('#d6fffc12',0,0,23)
  c.beginPath();c.arc(0,0,23,0,T);c.lineWidth=5;c.strokeStyle=black;c.stroke()
  c.lineWidth=2.1;c.strokeStyle=gold;c.stroke()
  p('#fffff982','-18 -7Q-14 -17 -4 -18',2.5);o('#fffedd',-22,1,1.7)
  up()
 }
 up()
}
function face(t,shut,tilt,gaze,tear,off,mouth){
 at(0,-159,tilt)
 for(let j of [-1,1]){
  at(j*21,-43,j*(.08+.065*sin(t*3+j)),j,1)
  let a='0 0Q20 -74 53 -53Q69 -43 55 -35'
  p(black,a,6);p('#dbbb67',a,2.3);o(black,54,-35,7,6);o(lime,54,-36,5,4);up()
 }
 let shell='-70 -7C-70 -49 -42 -63 -4 -56C41 -65 74 -35 70 7Q67 52 5 57Q-61 57 -70 -7Z'
 p(black,shell,7);p(grad(0,-57,0,55,'#d9ed82','#65c68c','#32987c',pine),shell)
 p('#fef99a','-55 -32Q-34 -60 -5 -51Q-36 -49 -55 -32')
 o('#a0de8c',0,10,65,42);o('#ceea8b',0,25,48,25)
 for(let j of [-1,1]){
  at(31*j,-4)
  o(pine,0,1,23,25);o('#fff7c9',0,0,21,23)
  if(shut>.19){
   at(0,1+8*(1-shut),0,1,.5+.5*shut)
   o('#3d332a',-4+gaze,-1+5*(1-shut),13,17)
   o(black,-4+gaze,-3,11,14);o('white',-8+gaze,-10,4.5);o('#fff798',-1+gaze,1,2)
   up()
  }
  if(shut<1){
   at();c.beginPath();c.ellipse(0,0,21,23,0,0,T);c.clip()
   let h=shut<.2?24:6-31*shut;box('#86cf80',-23,-24,46,24+h);if(shut<.2)p(pine,'-16 2Q-1 14 15 2',3)
   up()
  }
  at(0,-30,j*-.19)
  p(pine,'-13 1Q-3 -6 11 -1',4.6);up()
  o('#f69862',j*14,29,10,5,j*-.16)
  for(let i=0;i<3;i++)o(cream,j*(9+i*5),27+i%2*3,1.45)
  up()
 }
 o('#499d67',0,9,10,7);o('#beef80',0,7,9,6);o('#ecf9aa',-3,5,4,1.7)
 if(mouth>.1)o(pine,0,31,8,2+mouth*4)
 else p(pine,'-12 28Q0 35 12 27',3)
 if(tear>0&&tear<1){
  at(-40,14+72*tear**2,.16,min(1,tear*6,(1-tear)*8))
  p('#e1fcff','0 -9Q16 10 0 13Q-15 10 0 -9')
  o('#5fc8ed',0,5,6,6);o('white',-2,3,2.4);up()
 }
 if(off<.58)glasses(-2-26*off,-4+111*off,.46*off,1-.25*off)
 up()
}
function instrument(x,y,angle,z=1){
 at(x,y,angle,z)
 let wood='-48 0C-49 -25 -30 -33 -14 -23L-8 -23C-11 -12 9 -10 13 -19L18 -18C46 -28 48 20 18 18L13 19C9 10 -11 12 -8 23L-14 23C-31 33 -49 25 -48 0Z'
 at(0,4);p(black,wood,6);p('#78231d',wood);up()
 p('#491828',wood,5);p(grad(0,-24,0,25,'#a22d16','#fa8024','#ffb63b','#d64314','#782135'),wood)
 at(0,0,0,.92);p('#882714',wood,1.5);up()
 p('#ffe27e','-41 -10Q-34 -25 -19 -20M22 -14Q31 -17 36 -9',2.6)
 for(let j of [-1,1]){
  at(-4,10*j,0,1,j)
  p('#421624','-7 4C-7 -3 7 8 7 0',2.3);o(black,-7,4,1.7);o(black,7,0,1.7);up()
 }
 box('#66212a',31,-5,71,12,4);box('#ff9943',39,-4,64,5,3)
 p(black,'-45 -2L-24 -6V6L-45 2Z');o(black,-35,13,10,7,-.35)
 p('#322133','12 -6L100 -3V3L12 6Z')
 box('#ffe7a4',-4,-8,3,16)
 for(let i=-1;i<=1;i++)box('#fff3c6',-27,i*2,127,.65)
 for(let j=0;j<4;j++){
  let a=j%2?1:-1
  box(black,83+j*5,a*3-5,2,10);o(black,84+j*5,a*8,3,3)
 }
 o(black,107,0,8);o('#e46224',107,-1,6);o('#72241f',107,0,3)
 up()
}
function hand(x,y,z=1){
 at(x,y,0,z);o(black,0,0,12,11);o(jade,0,-1,10,9)
 for(let i=-1;i<=1;i++)o(lime,i*6,-3+abs(i)*2,3.8,5,.12*i)
 up()
}
function arm(x,y,X,Y,b){
 let a=x+' '+y+'Q'+b+' '+(y+56)+' '+X+' '+Y
 p(black,a,17);p(coat,a,11);o(cream,X,Y+3,10,8);hand(X,Y)
}
function bow(x,y,r,z=1){
 at(x,y,r,z)
 p(black,'0 5V-143L7 -149L10 -145V3Z',3)
 p('#e8b470','1 4V-143L8 -148',3);box(cream,6,-145,4,135)
 box(black,-3,-14,17,18,3);box(gold,-2,-11,15,4);o(cream,5,-2,2.3);up()
}
// His shoes land alternately. The bow travels along its own axis.
function cricket(x,y,z,t,a={}){
 let {walk=0,dip=0,play=0,stroke=0,pitch=0,tear=0,put=0,off=0,wait=false,talk=0,still=false}=a
 let step=walk*sin(t*10),breath=still?0:1.4*sin(t*2.6)
 at(x,y,0,z)
 o('#1b0f22a1',0,0,86,10)
 for(let j of [-1,1]){
  at(0,0,0,j,1)
  p(black,'16 -56Q74 -95 73 -69L39 -9',11);p(green,'16 -56Q74 -95 73 -69L39 -9',6)
  p(lime,'39 -68Q66 -85 70 -75',2)
  for(let i=0;i<3;i++)p(pine,(56+i*4)+' '+(-42-i*7)+'l9 1',2)
  let X=30+17*step,Y=-7-15*max(0,step*j)
  p(black,'13 -43L'+X+' '+Y,13);p(jade,'15 -43L'+X+' '+Y,7)
  at(X,Y);o(black,6,0,21,8);o('#5b5474',11,-3,8,2);box(gold,-8,4,31,2);up()
  up()
 }
 at(0,breath-abs(step)*3+.3*dip,0,1,1-dip*.13)
 for(let j of [-1,1]){
  at(0,0,0,j,1)
  p(black,'13 -100Q65 -93 78 -26Q44 -23 20 -41Z')
  p('#427660','23 -96Q65 -87 74 -35Q37 -58 23 -96')
  p('#90ae6c','31 -88L68 -42',2);up()
 }
 o(black,0,-68,41,54)
 p(coat,'-36 -84L-29 -112L29 -112L37 -73L28 -29L0 -44L-28 -29Z')
 p(cream,'-27 -107H27L1 -45Z')
 for(let j of [-1,1]){
  at(0,0,0,j,1)
  p('#46435d','30 -114L38 -93L27 -92L32 -82L0 -42Z')
  p('#9991a0','33 -92L25 -91L30 -82L4 -49',1.5)
  p(black,'0 -96L28 -108Q34 -95 27 -82Z',4)
  p('#fff9e2','0 -96L28 -108Q34 -95 27 -82Z')
  p('#d8c3a0','2 -95L21 -97L15 -92Z');up()
 }
 o('#fffde7',0,-95,8);for(let j=0;j<3;j++)o(gold,0,-80+12*j,2.4)
 let eyes=wait||off>0?1:1-E(dip+play*.94)
 if(!still&&abs((t+.3)%4.7-2.3)<.07)eyes=0
 face(t,eyes,-.08+.24*dip+.13*play+.025*stroke,wait?4:play?0:6,tear,off,talk)
 if(put<1){
  at(0,0,0,1-.34*put)
  let vx=40+put*79,vy=-98+put*88+dip*20
  arm(30,-85,vx+58,vy-5,97)
  instrument(vx,vy,(-.14+pitch*.055)*(1-put))
  hand(vx+54+pitch*6,vy+1,.88)
  let r=.49+pitch*.08+(wait?.26:0),travel=72+stroke*35-(wait?36:0)-put*52
  let bx=vx-6-sin(r)*travel,by=vy+cos(r)*travel
  bow(bx,by,r)
  arm(-31,-84,bx,by,-75)
  up()
 }else{
  arm(32,-85,47,-39,60)
  let h=E(off*2)
  arm(-31,-85,-49,-38-56*h,-74)
  if(off>=.58)glasses(-67,-106+31*E((off-.58)/.42),-.69,.73)
 }
 up();up()
}
function caseArt(x,y,z,closed,inside){
 at(x,y,-.035,z)
 o('#1a0f2377',0,7,103,12)
 let shape='-100 0Q-112 -28 -70 -30L75 -18Q102 -14 96 6Q94 18 68 18L-67 23Q-97 23 -100 0Z'
 at(0,-17,0,1,1-.98*closed)
 at(0,-19);p(black,shape,8);p(wine,shape);up();up()
 p(black,shape,9);p('#b97946',shape,3);p('#63172d',shape)
 if(inside)instrument(-19,-1,0,.82)
 at(0,-19+19*closed,0,1,closed+.001)
 p('#262235',shape);p('#ae7961',shape,2);up()
 for(let i of [-60,42])box(gold,i,16,12,8,2)
 up()
}
let hall,grain,curtains
function auditorium(){
 if(!hall){
  let g=c
  hall=el('canvas');hall.width=1120;hall.height=888;c=hall.getContext('2d')
  c.scale(2,2);c.lineCap=c.lineJoin='round'
  box(grad(0,0,0,444,'#100f23','#22172f','#341529'),0,0,560,444)
  for(let row=0;row<3;row++){
   at(0,21+88*row)
   for(let i=-1;i<=15;i++){
    let x=i*40,y=41-((x-280)/55)**2
    at(x,y,.00063*(280-x))
    box('#201429',-21,-36,42,39)
    p('#482039','-18 0V-17Q0 -47 18 -17V0Z')
    p('#190f20','-13 0V-15Q0 -34 13 -15V0Z')
    box('#7e3f39',-20,-29,3,34)
    o('#e1974b',-19,-22,2)
    if(i%2){glow(0,-11,16,'#ffac492e');o('#fdac58',0,-10,1.8)}
    up()
   }
   p('#632037','0 15Q280 67 560 15V46Q280 100 0 46Z')
   for(let j of [15,19,39,47])p(j===39?black:'#cc8142','0 '+j+'q280 53 560 0',j===15?4:2)
   for(let i=0;i<=28;i++){
    let x=i*20,y=30+106*i/28*(1-i/28)
    jewel(x,y,4,'#cd7a43')
   }
   up()
  }
  for(let j=0;j<6;j++)for(let i=0;i<23;i++){
   at(26*i-(j%2)*13,275+j*18);o(black,0,0,14,17);o('#5d2036',0,0,11,14)
   p('#a24445','-9 -8Q-2 -18 7 -10',1.6);up()
  }
  box(grad(0,313,0,442,'#321926','#6d2f32','#372036','#120f20'),0,317,560,127)
  for(let j=0;j<16;j++)p('#1c182686',(j*38)+' 317L'+(280+(j*38-280)*2.9)+' 444',1)
  for(let j=0;j<6;j++)box('#bc704d44',0,319+j*j*4,560,1.3)
  for(let i=0;i<115;i++)box('#ffc75e16',i*137%560,321+i*157%123,8+i%53,1)
  box('#a95038',0,425,560,19);box('#311528',0,428,560,16)
  for(let i=0;i<16;i++){
   at(17+35*i,435);o(black,0,0,9,6);o('#e48842',0,-1,6,4);o(cream,0,-2,4,2)
   glow(0,-2,18,'#ffad4844');up()
  }
  grain=el('canvas');grain.width=grain.height=180
  let a=grain.getContext('2d'),m=a.createImageData(180,180),r=71
  for(let i=0;i<m.data.length;i+=4){
   r=(Math.imul(1664525,r)+1013904223)>>>0
   m.data.fill(r&256?255:0,i,i+3);m.data[i+3]=r>>>27
  }
  a.putImageData(m,0,0);c=g
 }
 c.drawImage(hall,0,0,560,444)
}
function drapes(){
 if(!curtains){
  let g=c;curtains=el('canvas');curtains.width=1120;curtains.height=888
  c=curtains.getContext('2d');c.scale(2,2);c.lineCap=c.lineJoin='round';velvet();c=g
 }
 c.drawImage(curtains,0,0,560,444)
}
function velvet(){
 for(let j of [-1,1]){
  at(j<0?560:0,0,0,j,1)
  let d='0 0H108Q95 125 35 224Q46 310 72 411Q24 431 0 421Z'
  p(black,d,9);p(grad(0,0,100,0,'#46132e','#9e2135','#de4440','#5d132a','#b1233c','#450f27'),d)
  for(let i=0;i<4;i++){
   p('#41102a96',(15+25*i)+' -3Q'+(20+17*i)+' 118 '+(12+6*i)+' 223L'+(12+15*i)+' 418',7)
  }
  p(copper,'0 194Q12 225 42 213Q72 217 59 255',7)
  p(gold,'0 191Q12 222 42 210Q72 214 59 252',3);o(gold,58,254,6)
  p('#e79d3d','58 257L49 286Q58 290 68 286Z');p(cream,'58 261L54 285',1.6)
  at(0,-4)
  for(let i=0;i<3;i++){
   let a=82-i*23
   p(i===0?gold:'#5e1229','-12 -8V'+(a-20)+'Q109 '+(a+46)+' 286 -19Z',6)
   p(grad(0,0,0,a+6,'#400f28','#86162e','#bd293c','#5b1126'),'-12 -8V'+(a-20)+'Q109 '+(a+46)+' 286 -19Z')
  }
  up();up()
 }
}
function spot(x,y,r,t){
 at(x,y,0,r/120)
 p(grad(0,-520,0,0,'#fffce697','#ffda854d','#ffbf6026'),'-24 -640H24L120 0H-120Z')
 o('#ffbd5930',0,0,130,25);o('#ffe69c9c',0,0,119,22);o('#fff4af73',0,-2,111,18)
 glow(0,-133,171,'#ffae4640')
 for(let i=0;i<49;i++){
  let h=(i*193+t*10)%420
  o('#fff6cd88',sin(i*9+t*.22)*(100-.16*h),-h,i%4?.8:1.6)
 }
 up()
}
function texture(w,h){at(0,0,0,.55);box(c.createPattern(grain,'repeat'),0,0,w*2,h*2);up()}
function hallScene(t,x,pose={},still=false){
 let q=E((t-1.7)/4.8),inLight=E(t/1.36),walk=E((t-2.2)/4),dip=E((t-7.25)/.38)-E((t-7.65)/.4)+.76*(E((t-8.08)/.27)-E((t-8.38)/.36))
 let put=E((t-20.8)/1.06),close=E((t-21.95)/.54),near=E((t-22.58)/1.43),off=E((t-24)/.92)
 let cx=297-334*(1-walk)-18*near,cy=357+19*q+112*near,z=.29+.96*q+.53*near
 auditorium()
 box('rgba(7,6,21,'+(.22+.54*inLight)+')',0,0,560,444)
 if(inLight){at();c.globalAlpha=inLight;spot(297,357+19*q,49+118*q,t);up()}
 stand(202-76*q,361+19*q,.47+.69*q)
 if(t>20.601)caseArt(462,369,.86*E((t-20.6)/.42),close,put===1)
 let a={walk:walk>0&&walk<1?1:near>0&&near<1?.54:0,dip,put,off,tear:K((t-17.85)/1.66),
  talk:t>25&&t<28&&!still?.48+.46*sin(16*t):0,still,...pose}
 cricket(cx,cy,z,t,a)
 drapes();texture(560,444)
}
function poster(){
 at(0,-50,0,800/560,1.22);auditorium();up()
 box('#080820aa',0,0,800,420)
 spot(594,410,195,8)
 at(-24,0,0,848/560,.82);velvet();up()
 stand(407,408,.9);cricket(557,404,1.4,8,{play:0,stroke:.18,tear:.62})
 trim(242,112,91)
 text(L('the printer'),242,180,70,294,cream,true)
 text(L('in D minor'),242,250,67,290,gold,true)
 trim(242,319,91);texture(800,420)
}
function movie(g,t,x){
 if(g.canvas.width>g.canvas.height)return draw(g,800,420,poster)
 draw(g,560,700,()=>{
  box(grad(0,0,0,700,'#160f25','#30162e','#110f20'),0,0,560,700)
  block(forYou(x),280,48,482,74,34,2,gold,true)
  at(0,97);crop(0,0,560,444);hallScene(t,x,poseAt(t,x[3]));up()
  let end=t>=24.7
  if(end){
   box('#110f20',0,535,560,165)
   block(ending(x),280,614,508,144,36,4,cream)
  }else if(t<5.7){
   block(title(x),280,599,494,101,39,3,cream,true)
   text(L(tempi[x[3]]),280,666,26,488,gold,true)
  }else if(t<9)text(L('for solo violin (very small).'),280,617,32,486,cream,true)
  else if(t>=19.65&&t<21.75)block(L('someone in the empty balcony blows their nose.'),280,613,465,119,30,3,cream,true)
  else trim(280,620,108)
 })
}
// Three settings of the same sigh. Start in seconds, MIDI note, bow pressure.
const scores=[
 [[0,69,.68],[1.32,67,.55],[2.06,65,.68],[3.8,64,.47],[4.55,62,.64],[6.26,65,.67],[7.15,64,.46],[8.3,62,.57]],
 [[0,62,.58],[1.03,69,.79],[2.68,70,.77],[3.38,69,.68],[4.39,67,.62],[5.1,65,.77],[6.45,64,.58],[7.23,61,.44],[8.37,62,.68]],
 [[0,69,.56],[.77,74,.8],[2.19,76,.66],[2.82,77,.94],[4.39,76,.81],[4.96,74,.73],[5.88,70,.84],[6.62,69,.77],[7.32,65,.68],[7.86,64,.56],[8.62,62,.65]]
],scale=[55,57,58,60,62,64,65,67,69,70,72,74,76,77],hz=n=>440*2**((n-69)/12)
function poseAt(t,k){
 if(t<6.25||t>=19.95)return {}
 if(t<9)return t<7.25?{stroke:.68*sin((t-6.25)*6.3),play:.6}:{wait:true}
 let a=scores[k],s=t-9,i=0
 while(i+1<a.length&&s>=a[i+1][0])i++
 let u=K((s-a[i][0])/((a[i+1]?.[0]??10.95)-a[i][0]))
 return {play:E(s/.6)*(1-E((s-10.4)/.55)),pitch:(a[i][1]-67)/12,stroke:(i%2?1:-1)*(2*E(u)-1)}
}
let impulse
function random(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/2147483648-1)}
function hallAudio(a){
 let input=a.createGain(),room=a.createConvolver(),send=a.createGain(),out=a.createGain()
 out.gain.value=.54;out.connect(a.destination);input.connect(out)
 if(impulse?.sampleRate!==a.sampleRate){
  let r=random(73),lo=0
  let scale=a.sampleRate/48000
  impulse=a.createBuffer(1,round(81600*scale),a.sampleRate)
  let y=impulse.getChannelData(0)
  for(let i=round(1250*scale);i<y.length;i++){
   lo+=.44*(r()-lo)
   y[i]=lo*.041*exp(-i/scale/13900)*E((i/scale-1250)/1400)/Math.sqrt(scale)
  }
  for(let [i,v] of [[1438,.26],[2131,-.17],[3646,.19],[4917,.09]])y[round(i*scale)]=v
 }
 room.normalize=false;room.buffer=impulse;send.gain.value=.69
 input.connect(room);room.connect(send);send.connect(out)
 let noise=a.createBuffer(1,48000,48000),r=random(731),samples=noise.getChannelData(0)
 for(let i=0;i<samples.length;i++)samples[i]=r()
 let hiss=a.createBufferSource();hiss.buffer=noise;hiss.loop=true;hiss.start()
 let waves=new Map()
 // Body resonance, air cavity and bridge hill. Avoid aliasing on high strings.
 function wave(n){
  if(waves.has(n))return waves.get(n)
  let re=new Float32Array(41),im=new Float32Array(41),sum=0
  for(let i=1;i<41;i++){
   let f=hz(n)*i
   if(f>min(10500,a.sampleRate*.43))break
   let peak=(x,w)=>exp(-(((f-x)/w)**2))
   let v=(.39+peak(282,69)*.68+peak(470,108)*.84+peak(590,92)*.42+peak(1050,300)*.54+
    peak(2650,720)*.43+peak(3800,750)*.14)*abs(sin(.122*PI*i))/(i**1.24)
   v*=1/(1+(f/5400)**2)
   re[i]=v*cos(i*2.38+.42*sin(i*1.66));im[i]=v*sin(i*2.38+.42*sin(i*1.66))
   sum+=v*v
  }
  for(let i=1;i<41;i++){re[i]/=Math.sqrt(sum);im[i]/=Math.sqrt(sum)}
  let w=a.createPeriodicWave(re,im,{disableNormalization:true});waves.set(n,w);return w
 }
 function filter(f,q=1){
  let b=a.createBiquadFilter();b.type='bandpass';b.frequency.value=f;b.Q.value=q;hiss.connect(b);return b
 }
 let bowNoise=filter(3500,.85)
 function string(n,start){
  let osc=a.createOscillator(),amp=a.createGain(),scratch=a.createGain(),tone=a.createBiquadFilter()
  osc.setPeriodicWave(wave(n));osc.frequency.value=hz(n);amp.gain.value=0
  scratch.gain.value=.048;tone.type='lowpass';tone.frequency.value=4900;tone.Q.value=-3
  osc.connect(tone);tone.connect(amp);bowNoise.connect(scratch);scratch.connect(amp);amp.connect(input)
  osc.onended=()=>{bowNoise.disconnect(scratch);amp.disconnect()};osc.start(start)
  return {osc,g:amp.gain,f:tone.frequency}
 }
 // Schedule from an arbitrary point, so a call can interrupt a phrase.
 function schedule(k,offset,until){
  let base=a.currentTime+.025-offset
  function segment(t,len,fn){
   let skip=max(0,offset-t),duration=min(len,until-t)-skip
   if(duration<.006||t>=until)return
   let start=base+t+skip
   function curve(param,value,rate=120){
    let n=max(3,round(duration*rate))
    let y=Float32Array.from({length:n},(_,i)=>value(skip+duration*i/(n-1),i/(n-1)))
    param.setValueCurveAtTime(y,start,duration)
   }
   fn(start,start+duration,curve)
  }
  function note(t,len,n,v,from=n,tune=0){
   segment(t,len,(s,e,curve)=>{
    let {osc,g,f}=string(n,s),end=t+len>=19.95
    curve(osc.detune,u=>{
     let vib=E((u-.15)/.42)*(13+4*k+3*sin(3*u))*sin(T*(5.31*u+.065*u*u)+.12*sin(7*u))
     return vib+(from===n?-15:K((from-n)*19,-68,68))*(1-E(u/.108))+
      2.4*sin(21*u)+1.1*sin(81*u)+1.2*sin(161*u)-tune*(1-E(u/.29))-7*E((u-len+.12)/.12)
    })
    curve(g,(u,r)=>.246*v*E(u/min(.115,len*.23))*E((len-u)/(end?.65:min(.24,len*.35)))*
     (.78+.22*sin(PI*u/len)+.031*sin(34*u)+.023*sin(79*u))*E(r*80))
    curve(f,u=>2450+2300*v+480*sin(PI*u/len),20)
    osc.stop(e)
   })
  }
  function effect(t,len,f,v,kind=0){
   segment(t,len,(s,e,curve)=>{
    let g=a.createGain(),b=filter(f,.91);g.gain.value=0
    b.connect(g);g.connect(input)
    curve(g.gain,u=>v*E(u/.023)*E((len-u)/.046)*(kind?.7+.26*sin(u*57)+.09*sin(u*137):exp(-3*u/len)))
    if(kind){
     curve(b.frequency,u=>f+440*sin(u*6)-u*510)
     let osc=a.createOscillator(),voice=a.createGain()
     osc.type='triangle';voice.gain.value=.22;osc.connect(voice);voice.connect(g)
     curve(osc.frequency,u=>247+75*sin(6*u)-96*u+9*sin(77*u));osc.start(s);osc.stop(e)
    }
   })
  }
  for(let j=0;j<8;j++)effect(2.64+j*.44,.095,780+j*48,.091+j*.008)
  note(6.24,.52,69,.38,69,68);note(6.73,.54,62,.46);note(6.74,.49,69,.29)
  let song=scores[k]
  song.forEach(([u,n,v],i)=>note(9+u,(song[i+1]?.[0]??10.94)-u+(i===song.length-1?.06:.109),n,v,song[i-1]?.[1]))
  effect(20.05,.47,922,.185,1);effect(20.56,.19,1080,.112,1)
  effect(22.4,.19,175,.39);effect(22.52,.09,1520,.22);effect(22.56,.069,2650,.15)
  for(let j=0;j<3;j++)effect(22.78+.4*j,.115,640,.068)
 }
 return {string,schedule,fade(){
  out.gain.setTargetAtTime(0,a.currentTime,.008)
  hiss.stop(a.currentTime+.06)
 }}
}
async function score(k){
 let O=window.OfflineAudioContext||window.webkitOfflineAudioContext
 let a=new O(1,seconds*48000,48000)
 hallAudio(a).schedule(k,0,seconds)
 let b=await a.startRendering()
 let y=b.getChannelData(0),peak=.001
 for(let v of y)peak=max(peak,abs(v))
 if(peak>.6)for(let i=0;i<y.length;i++)y[i]*=.6/peak
 return b
}
let ac,band,voice,level=0,lastPitch=0,asked=false,releaseTimer,muted=false,suspended=false,speech
function hush(){
 clearTimeout(releaseTimer);voice=null;band=null;let a=ac;ac=null;G.close(a);G.loud(false)
 if(speech)try{speechSynthesis.cancel()}catch{}
 speech=null;set('#voice',L('read aloud'))
}
function mute(b,fail=false){
 muted=b;if(b){release();hush();paint()}
 S.setAttribute('aria-pressed',String(!b));S.textContent=L(fail?'retry sound':b?'sound off':'sound on')
 set('#audioIssue',fail?L(soundLine):'')
}
function unlock(){
 if(muted||away||job)return
 if(ac?.state==='running'){
  ac.resume().catch(()=>{})
  return band
 }
 hush()
 try{
  if(asked)G.loud(true)
  let a=ac=new(window.AudioContext||window.webkitAudioContext)()
  function fail(){if(ac===a)mute(true,true)}
  let src=a.createBufferSource();src.buffer=a.createBuffer(1,1,a.sampleRate);src.connect(a.destination);src.start()
  a.onstatechange=()=>{
   if(ac!==a||away||document.hidden||a.state==='running')return
   if(active&&!suspended){
    cancelAnimationFrame(raf);suspended=true;hush()
    set('#start',L('resume'));show('#start',true);show('#skip',false)
   }else if(mode==='play'&&!suspended){
    release();hush();pauseBow();paint()
   }
  }
  a.resume().catch(fail)
  let at=a.currentTime
  setTimeout(()=>{if(ac===a&&(a.state!=='running'||a.currentTime<=at))fail()},1050)
  band=hallAudio(a);return band
 }catch{mute(true,true)}
}
function soften(v,a){
 if(!v)return
 let t=a.currentTime
 v.g.cancelScheduledValues(t);v.g.setTargetAtTime(0,t,.054);v.osc.stop(t+.29)
}
function rest(){
 clearTimeout(releaseTimer)
 if(voice&&ac)soften(voice,ac)
 voice=null;level=0
}
function touchSound(n,v,len=.158){
 clearTimeout(releaseTimer)
 if(!muted&&ac&&band){
  let a=ac,t=a.currentTime
  if(!voice||voice.n!==n){
   let prev=voice
   if(prev)soften(prev,a)
   let u=voice=band.string(n,t);u.n=n;u.born=t
   u.osc.detune.value=prev?K((prev.n-n)*24,-70,70):-14
   u.osc.detune.setTargetAtTime(0,t,.033)
   let lfo=a.createOscillator(),depth=a.createGain()
   lfo.frequency.value=5.44;depth.gain.value=0
   depth.gain.setTargetAtTime(17+3*gift[3],t+.19,.21)
   lfo.connect(depth);depth.connect(u.osc.detune);lfo.start()
   u.osc.addEventListener("ended",()=>{try{lfo.stop()}catch{}})
  }
  voice.g.cancelScheduledValues(t)
  voice.g.setTargetAtTime(.18*v,t,.049)
  voice.g.setTargetAtTime(0,t+len,.054)
  voice.f.setTargetAtTime(2050+2100*v,t,.06)
 }
 level=v;lastPitch=n
 releaseTimer=setTimeout(()=>{rest();paint()},len*1000)
}
// Only the entrance and the last two bars run on a clock when you have the bow.
let gift=demo,mode='seat',t=0,until=0,raf=0,stamp,away=false,job,file,here,preview=false,sample=true,
 drag,stroke=0,keyIndex=6,lastChange=0,active=false,replying=false,lastCue=''
const titlePage='the world’s smallest violin',artLabel='a cricket in white tie, alone on a very big stage.',
 blockedLine='i’ll put the violin away.',soundLine='sound didn’t start. try again or carry on quietly.'
function head(s,focus=true){
 set('h1',s)
 if(focus){$('h1').focus({preventScroll:true});window.scrollTo(0,0)}
}
function caption(s){
 if(s!==lastCue){lastCue=s;set('#cue',s?L(s):'')}
}
function describe(s){C.setAttribute('aria-label',s)}
function reset(){
 for(let s of ['story','program','start','again','skip','words','auto','keys','end','reply','help','edit'])show('#'+s,false)
 show('#make',true);show('#sound',true);show('#stage',true);$('#house').classList.remove('solo')
 $('h1').removeAttribute('aria-describedby')
 C.className='';caption('');set('#cue','');set('#plain','')
}
function program(){
 show('#program',true);set('#dedication',forYou(gift))
 set('#piece',title(gift));set('#tempo',L(tempi[gift[3]]))
}
function paint(){
 if(away||job||mode==='reply')return
 let still=calm.matches
 draw(C.getContext('2d'),560,444,()=>{
  if(mode==='kind'){
   auditorium();box('#110f2280',0,0,560,444);spot(280,367,151,3)
   cricket(280,367,1.25,4,{put:1,off:1,still:true});bow(162,392,1.52,.9)
   velvet();texture(560,444)
  }else if(mode==='seat')hallScene(8.98,gift,{wait:true},true)
  else if(mode==='play'){
   let u=level&&!still?stroke:0
   hallScene(9,gift,{wait:!level||still,play:still?0:min(1,level*1.38),stroke:u,pitch:level&&!still?(lastPitch-67)/12:0},still)
  }else if(mode==='done')hallScene(30,gift,{},true)
  else if(still){
   let s=t<17.85?9:t<19.84?18.8:t<21.65?20:t<22.9?22.55:29
   hallScene(s,gift,{wait:s===9},true)
  }else hallScene(t,gift,poseAt(t,gift[3]))
 })
}
function release(){
 if(drag){
  let d=drag;drag=null;pitchLabel()
  try{C.releasePointerCapture(d.id)}catch{}
 }
 rest()
}
function stop(){
 cancelAnimationFrame(raf);active=false;suspended=false;release();hush()
}
function present(x,trial=false,isSample=false){
 stop();reset();set('#audioIssue','');gift=x;preview=trial;sample=isSample
 if(blocked(x)){
  mode='kind';head(L(blockedLine));caption('if you’d like a few words instead, try here.')
  show('#help',true);show('#sound',false);show('#make',false);show('#edit',trial)
  describe(L('the cricket puts down his bow and takes off his glasses.'));paint();return
 }
 if(x[0]===2){
  mode='reply';show('#stage',false);show('#sound',false);$('#house').classList.add('solo')
  head(L('from {name}',{name:iso(x[1])}));caption('a reply from the only seat in the house.')
  words(choice(x[2],replies));return
 }
 mode='seat';keyIndex=6;stroke=0;head(L(titlePage));describe(L(artLabel))
 if(isSample)show('#story',true);else set('#cue',forYou(gift))
 set('#start',L('take your seat'));show('#start',true);show('#edit',trial)
 paint()
}
function words(s){
 set('#plain',s);show('#words',true)
 show('#voice',!muted&&!!window.speechSynthesis)
}
function performer(){
 active=false;mode='play';reset();head(L('your thumb is the bow'))
 C.className='live';pitchLabel()
 describe(L('he waits, bow in the air, looking at you.'))
 caption('slide sideways. faster is louder, up is higher. or use the buttons.')
 show('#auto',true);show('#end',true);show('#keys',true)
 paint()
}
function finalLine(){
 stop();reset();mode='done';head(L('from the front of the stage'))
 describe(L('he comes closer and takes off his glasses.'))
 words(ending(gift));show('#reply',!preview&&!sample);show('#again',true);show('#edit',preview)
 paint();$('#plain').focus({preventScroll:true});$('#plain').scrollIntoView({block:'nearest'})
}
function speak(){
 if(speech){hush();return}
 try{
  let voices=speechSynthesis.getVoices().filter(v=>v.localService)
  let s0=$('#plain').textContent
  let lang=/\p{Script=Arabic}/u.test(s0)?'ar':/\p{Script=Hangul}/u.test(s0)?'ko':es?'es':'en'
  let v=voices.find(a=>a.lang===({es:'es-MX',en:'en-US'})[lang])||voices.find(a=>a.lang.startsWith(lang))
  if(!v)throw 0
  let s=speech=new SpeechSynthesisUtterance($('#plain').textContent)
  s.voice=v;s.lang=v.lang;s.rate=.91
  function end(){if(speech===s){speech=null;set('#voice',L('read aloud'))}}
  let started=false
  s.onstart=()=>{started=true}
  s.onend=end
  s.onerror=()=>{if(speech===s)voiceFallback()}
  set('#voice',L('stop reading'));speechSynthesis.speak(s)
  setTimeout(()=>{if(speech===s&&!started)voiceFallback()},3500)
 }catch{voiceFallback()}
 function voiceFallback(){
  hush()
  if(away||G.reading()||$('#words').hidden)return
  set('#cue',L('i couldn’t read that aloud. here it is in large print.'))
  $('#big').click()
 }
}
$('#voice').onclick=speak
$('#big').onclick=()=>{
 hush()
 let page=[$('#plain').textContent]
 if(mode==='done')page.push(forYou(gift),title(gift),L(tempi[gift[3]]))
 G.bigger(page.join('\n\n'))
 $('#bigger').setAttribute('aria-label',L('in large letters'));set('#bigger button',L('close'))
}
function cues(){
 let s=t<2.2?'the house lights go down. the balcony is empty.':t<6.24?'he’s on his way. it’s a big stage.':
 t<7.3?'he tunes the violin.':t<9?'a bow for you. one for the balcony.':t<17.85?'the cricket plays for you alone.':
 t<19.84?'one tear. it’s his.':t<21.65?'someone in the empty balcony blows their nose.':t<22.9?'he closes the case.':'he comes closer and takes off his glasses.'
 if(lastCue!==s){caption(s);describe(L(s))}
}
function tick(){
 cancelAnimationFrame(raf)
 if(!active||away||job||suspended)return
 let before=t;t=min(until,now()-stamp)
 if(t>=until)return until===9?performer():finalLine()
 let s=lastCue;cues()
 if(!calm.matches||s!==lastCue||before===0||t-before>.3)paint()
 raf=requestAnimationFrame(tick)
}
function music(){
 let a=unlock()
 if(a&&active)try{a.schedule(gift[3],t,until)}catch{mute(true,true)}
}
function run(start,to){
 stop();reset();t=start;until=to;active=true;mode='concert'
 program()
 $('h1').setAttribute('aria-describedby','dedication piece tempo')
 head(L('tonight’s program'))
 show('#skip',true);show('#make',false);stamp=now()-t
 cues();music();paint();tick()
}
function enter(){run(0,9)}
$('#start').onclick=()=>{
 if(!suspended)return enter()
 suspended=false
 if(mode==='play'){unlock();performer();return}
 show('#start',false);show('#skip',true);stamp=now()-t;music();tick()
}
$('#again').onclick=enter
$('#auto').onclick=()=>run(9,25)
$('#end').onclick=()=>run(21.75,25)
$('#skip').onclick=()=>{
 if(until===9){
  cancelAnimationFrame(raf)
  performer()
  if(band&&ac?.state==='running'){
   try{band.fade();band=hallAudio(ac)}catch{mute(true,true)}
  }else unlock()
 }
 else finalLine()
}
S.onclick=()=>{
 asked=muted;mute(!muted)
 if(!muted){
  if(suspended)return
  if(active){t=K(now()-stamp,0,until);music()}
  else if(mode==='play')keyPlay()
  else if(mode==='done')show('#voice',!!window.speechSynthesis)
  else if(mode==='seat')try{unlock()?.schedule(gift[3],6.24,7.28)}catch{mute(true,true)}
 }else show('#voice',false)
}
function pitchLabel(){
 let names=es?['do','do♯','re','mi♭','mi','fa','fa♯','sol','la♭','la','si♭','si']:
  ['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B']
 let n=scale[keyIndex]
 set('#note',L('play {pitch}',{pitch:names[n%12]+(floor(n/12)-1)}))
}
function keyPlay(){
 if(mode!=='play'||suspended)return
 unlock();stroke=stroke>0?-.82:.82
 pitchLabel();touchSound(scale[keyIndex],.74,1.26);paint()
}
$('#note').onclick=keyPlay
$('#lower').onclick=()=>{keyIndex=max(0,keyIndex-1);keyPlay()}
$('#higher').onclick=()=>{keyIndex=min(scale.length-1,keyIndex+1);keyPlay()}
function point(e){
 let r=C.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>=r.right||e.clientY<r.top||e.clientY>=r.bottom)return
 return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]
}
C.onpointerdown=e=>{
 if(mode!=='play'||suspended||away||job||drag||e.button||!e.isPrimary)return
 let pos=point(e);if(!pos)return
 try{C.setPointerCapture(e.pointerId)}catch{}
 let [x,y]=pos
 lastChange=0
 drag={id:e.pointerId,x,time:now(),speed:0,n:round((1-y)*(scale.length-1))}
 if(!muted&&ac&&ac.state!=='running')ac.resume().catch(()=>{})
}
C.addEventListener('pointerup',()=>{
 if(mode==='play'&&!muted&&!suspended&&!G.reading()&&ac?.state!=='running')unlock()
})
C.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return
 let pos=point(e)
 if(!pos){release();paint();return}
 let [x,y]=pos,d=drag,n=now(),dx=abs(x-d.x),dt=max(.008,n-d.time)
 if(dx<.0012)return
 let q=(1-y)*(scale.length-1)
 if(abs(q-d.n)>.7&&n-lastChange>.137){d.n+=K(round(q)-d.n,-2,2);lastChange=n}
 let retain=exp(-dt/.065)
 d.speed=retain*d.speed+(1-retain)*min(2,dx/dt);d.time=n;d.x=x
 stroke=(2*x-1)*.97;keyIndex=d.n
 touchSound(scale[d.n],K(.08+.79*Math.sqrt(d.speed),.08,1))
 paint()
}
function lift(e){
 if(e.pointerId!==drag?.id)return
 release();paint()
}
C.onpointerleave=C.onlostpointercapture=lift
addEventListener('pointerup',lift,true)
addEventListener('pointercancel',lift,true)
addEventListener('blur',()=>{if(drag||level){release();paint()}})
// On the program, a number means a line we can translate on the other phone.
const selections=[['event','own',events,'trouble'],['last','mine',lines,'line'],['response','personal',replies,'message']]
for(let [k,s,list,i] of selections){
 let a=$('#'+k)
 a.add(new Option(L('choose one'),''));a.add(new Option(L('in my own words'),'own'))
 list.forEach((v,j)=>a.add(new Option(L(v),String(j))))
 let pick=el('span'),read=el('span')
 pick.className='choice';read.setAttribute('aria-hidden','true')
 a.after(pick);pick.append(read,a)
 a.onchange=()=>{
  let own=a.value==='own'
  show('#'+s,own);read.textContent=a.options[a.selectedIndex].text
  if(D.open)clear()
 }
}
let prepared,filmKey
function clear(){
 prepared=null;I.replaceChildren();B.hidden=true;B.value='';file=null;F.textContent=L('as a video')
 set('#error','');$('#actions').before($('#error'))
 for(let a of D.querySelectorAll('[aria-invalid]')){a.removeAttribute('aria-invalid');a.removeAttribute('aria-describedby')}
}
function warn(a,s){
 let p=$('#error');p.textContent=L(s)
 a.setAttribute('aria-invalid','true');a.setAttribute('aria-describedby','error')
 ;(a.closest('label')||a).after(p);a.focus()
 requestAnimationFrame(()=>{
  if(!D.open||!p.textContent)return
  p.scrollIntoView({block:'nearest'})
  D.dispatchEvent(new Event('focusin'))
 })
}
D.oninput=clear
G.fit(D)
if(window.ResizeObserver)new ResizeObserver(()=>{if(D.open)D.dispatchEvent(new Event('focusin'))}).observe(D)
function open(reply,edit=false){
 if(job||D.open)return
 release();hush();clear();replying=reply
 if(mode==='play'&&!muted)pauseBow()
 show('#write',!reply);show('#answer',reply);show('#try',!reply);show('#film',!reply)
 set('#heading',L(reply?'send a reply':'a dedication'))
 if(!edit)$('form').reset()
 for(let [k] of selections)$('#'+k).onchange()
 if(!reply&&edit&&preview&&mode!=='kind'){
  $('#who').value=gift[1]
  for(let j of [0,1]){
   let [k,,,a]=selections[j],v=gift[j?4:2]
   $('#'+k).value=typeof v==='string'?'own':String(v)
   $('#'+a).value=typeof v==='string'?v:''
   $('#'+k).onchange()
  }
  D.querySelectorAll('[name="sad"]')[gift[3]].checked=true
 }
 D.showModal();D.scrollTop=0
}
$('#make').onclick=()=>open(false)
$('#edit').onclick=()=>open(mode==='kind'&&gift[0]===2,true)
$('#reply').onclick=()=>open(true)
$('#close').onclick=()=>{job?.abort();D.close()}
D.oncancel=()=>job?.abort()
D.onclose=()=>{if(!D.open){job?.abort();clear();paint()}}
function value(i){
 let [k,,list,a]=selections[i],v=$('#'+k).value
 return v==='own'?clean($('#'+a).value):v===''?'':+v
}
function draft(){
 clear()
 let name=replying?gift[1]:clean($('#who').value)
 let x=replying?[2,name,value(2)]:[1,name,value(0),+$('input[name="sad"]:checked').value,value(1)]
 if(x.every(v=>typeof v!=='string'||v.length<=1024)&&blocked(x)){
  D.close();present(x,true);return
 }
 if(!good(name,16))return warn($('#who'),'a name, up to 16 letters.')
 for(let i of replying?[2]:[0,1]){
  let [k,,list,a]=selections[i],v=x[i===1?4:2]
  if(!index(v,list)&&!good(v,i===1?60:40))return warn($('#'+($('#'+k).value==='own'?a:k)),
   ['what happened? up to 40 letters.','a few words for afterward, up to 60 letters.','a reply, up to 40 letters.'][i])
 }
 if(!valid(x)||G.write(x).length>4000){set('#error',L('a little shorter for the link, please.'));$('#error').scrollIntoView({block:'nearest'});return}
 return x
}
$('form').onsubmit=e=>{
 e.preventDefault();if(job)return
 let x=draft()
 if(x)G.send(route+G.write(x),{info:I,box:B})
}
$('#try').onclick=()=>{
 let x=draft();if(!x)return
 D.close();present(x,true);enter()
}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(file!==f)return
 let b=el('a');b.href=URL.createObjectURL(f);b.download=f.name
 document.body.append(b);b.click();b.remove()
 setTimeout(()=>URL.revokeObjectURL(b.href),60000)
 I.textContent=L('nothing saved? open this page in your browser.')
}
const fonts=Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).catch(()=>{}),
 spec={width:864,height:1080,fps:30,bitrate:4200000}
let plan
setTimeout(()=>{if(plan===undefined)plan=null},4500)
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
   if(ok&&chunks.length)resolve(new Blob(chunks,{type:mime.split(';')[0]}));else reject()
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
     let n=floor(t*spec.fps)
    if(n!==lastFrame){lastFrame=n;movie(g,t,x);progress(t/seconds)}
    id=requestAnimationFrame(frame)
    }catch{cancel()}
   }
   frame()
  }catch{cancel()}
 })
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||replying)return
 let ready=prepared,previous=file
 let x=draft();if(!x)return
 let key=G.write(x)
 if(previous&&key===filmKey){
  file=previous;F.textContent=L('send or save');return share(file)
 }
 if(ready&&key!==G.write(ready.x))ready=null
 filmKey=key
 if(plan===undefined){I.textContent=L('one moment, then try again.');return}
 let token=job=new AbortController(),signal=token.signal,rec,
  controls=[...D.querySelectorAll('input,button,textarea,select')].filter(b=>b!==F&&b.id!=='close'&&!b.disabled)
 function done(){
  if(job!==token)return
  G.close(rec);job=null;controls.forEach(b=>b.disabled=false)
  F.textContent=L(file?'send or save':prepared?'tap to record':'as a video');paint()
  if(D.open&&!signal.aborted)(I.textContent?I:F).scrollIntoView({block:'nearest'})
 }
 signal.addEventListener('abort',done,{once:true})
 let progress=p=>{if(!signal.aborted)F.textContent=L('cancel · {n}%',{n:round(K(p)*100)})}
 controls.forEach(b=>b.disabled=true);progress(0);hush()
 try{
  let mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4'].find(s=>window.MediaRecorder?.isTypeSupported?.(s))
  if(mime&&(!plan||ready))try{
   rec=new(window.AudioContext||window.webkitAudioContext)();rec.resume().catch(()=>{})
  }catch{}
  let sound=ready?.sound,blob
  if(!sound){
   ;[sound]=await Promise.all([score(x[3]),fonts])
   if(signal.aborted)return
   if(plan&&plan.how!=='fast'||!plan&&mime&&rec?.state!=='running'){prepared={x,sound};return}
  }
  prepared=null
  if(signal.aborted)return
  if(plan&&!ready?.live)try{
   blob=(await plan.lib.film({...spec,seconds,sound,signal,onProgress:progress,draw:(g,t)=>movie(g,t,x)})).blob
  }catch{if(signal.aborted)return}
  if(!blob?.size&&mime&&!rec&&!ready){
   prepared={x,sound,live:true};return
  }
  if(!blob?.size&&rec&&mime){
   if(rec.state!=='running')await Promise.race([rec.resume(),new Promise(r=>setTimeout(r,1200))])
   if(signal.aborted)return
   if(rec.state==='running')blob=await live(x,rec,sound,mime,signal,progress)
  }
  if(!blob?.size)throw 0
  if(!signal.aborted)file=new File([blob],L(blob.type.startsWith('video/webm')?'violin.webm':'violin.mp4'),{type:blob.type})
 }catch{if(!signal.aborted)set('#status',L('no video this time. try the link.'))}
 finally{done()}
}
function load(){
 here=location.href;job?.abort();stop();clear();set('#bad','')
 for(let d of document.querySelectorAll('dialog[open]'))d.close()
 $('form').reset()
 if(location.hash||/\/you\/?$/.test(location.pathname)){
  let x
  try{x=G.read();if(!valid(x)||G.write(x).length>4000)throw 0}
  catch{present(demo,false,true);set('#bad',L("part of this link is missing. here's one anyway."));return}
  present(x)
 }else present(demo,false,true)
}
function navigate(){if(here!==location.href)load()}
addEventListener('popstate',navigate);addEventListener('hashchange',navigate)
function pauseBow(){
 C.className='';show('#keys',false);show('#auto',false);show('#end',false)
 suspended=true;set('#start',L('resume'));show('#start',true)
}
G.nap(()=>{
 away=true;cancelAnimationFrame(raf);release();job?.abort();hush()
 if(mode==='play'&&!muted)pauseBow()
 if(active){
  suspended=true;show('#skip',false);set('#start',L('resume'));show('#start',true)
 }
},()=>{
 away=false;navigate()
 if(D.open)for(let [id] of selections){
  let a=$('#'+id)
  if(a.previousElementSibling.textContent!==a.selectedOptions[0]?.text)a.onchange()
 }
 paint()
})
calm.onchange=paint
load();fonts.then(paint)
window.VIOLIN={seconds,draw:(ctx,t)=>movie(ctx,K(t,0,seconds),demo)}
})()
