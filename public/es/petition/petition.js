/* We, the undersigned. A very small request on a very long scroll, signed by the whole chat with a finger, a paw or a potato, and carried by a snail who’s been taking signatures for a hundred years. Two people can sign at once and both copies come back together. It’s never against a person and nothing real: no politics, companies, schools or laws. Nobody sees who hasn’t signed: pointcast.xyz/petition/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=q=>document.querySelector(q),el=t=>document.createElement(t),
 es=/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/'),
 root=es?'/es':'',calm=matchMedia('(prefers-reduced-motion: reduce)'),
 {min,max,floor,ceil,round,abs,sin,cos,PI,exp}=Math,T=PI*2,
 K=x=>max(0,min(1,x)),ease=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
 iso=s=>'\u2068'+s+'\u2069',clean=s=>s.normalize().replace(/\s+/gu,' ').trim()
const lines=`
home|pointcast|pointcast
title|we, the undersigned.|quienes firmamos.
first|we, the|quienes
second|undersigned.|firmamos.
notary|NOTARY|NOTARÍA
since|IN OFFICE SINCE 1926|EN EL CARGO DESDE 1926
sample|a sample|ejemplo
desk|a snail with a scroll|un caracol con un pergamino
alt|a snail in tiny spectacles tends the scroll. {place}|un caracol con lentes diminutos cuida el pergamino. {place}
law|this has no standing in any court. it has quite a lot in the kitchen.|esto no tiene peso en ningún tribunal. en la cocina pesa bastante.
bad|part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
to|to {office}|para {office}
o0|whoever does the shopping|quien hace las compras
o1|the management|la gerencia
o2|the thermostat|el termostato
o3|the weather|el clima
o4|the cat|el gato
o5|the kitchen|la cocina
o6|the group chat|el grupo
o7|the team|el equipo
o8|the remote control|el control remoto
o9|the pillow department|la sección de almohadas
o10|whoever holds the keys|quien tenga las llaves
o11|the weekend|el fin de semana
w0|bring back the good biscuits.|que vuelvan las galletas buenas.
w1|grandma should do the potatoes every time.|que las papas las haga siempre la abuela.
w2|one more episode.|otro capítulo.
w3|the window stays open.|la ventana se queda abierta.
w4|bring back Taco Tuesday.|que vuelvan los martes de tacos.
w5|a vote before anyone changes the group name again.|antes de volver a cambiarle el nombre al grupo, se vota.
w6|let the dog finish the dream.|que el perro termine de soñar.
w7|move Monday to the afternoon.|que el lunes empiece por la tarde.
a0|granted.|se concede.
a1|granted, on Sundays.|se concede los domingos.
a2|we’re looking into it. we’re on our second magnifying glass.|se está estudiando. ya van dos lupas.
a3|denied. but beautifully signed.|se deniega. qué bonitas firmas.
sample0|Jo|Jo
sample1|Sol|Sol
sample2|نور|نور
sample3|Pip|Pip
sample4|Inés|Inés
sample5|민지|민지
sample6|Coco|Coco
sample7|Ali|Ali
sample8|Luz|Luz
sample9|Bo|Bo
sample10|Milo|Milo
sample11|Paz|Paz
sample12|Sam|Sam
sample13|Nuri|Nuri
sample14|Eva|Eva
sample15|Teo|Teo
sample16|Ren|Ren
sample17|Uma|Uma
sample18|Mel|Mel
sample19|Kit|Kit
r0|i was promised.|me lo prometieron.
r1|the last time was 2019.|la última vez fue en 2019.
r2|i just like signing things.|me encanta firmar.
r3|i still have the tin.|todavía tengo la lata.
r4|i’ve put the kettle on.|ya puse el agua.
r5|the round ones, please.|las redondas, por favor.
r6|i speak for the dog.|vengo de parte del perro.
r7|and the ones with the holes.|y las de agujerito.
r8|see crumbs attached.|adjunto migas.
r9|i second the dog.|apoyo al perro.
r10|the tin is getting lonely.|la lata se siente sola.
r11|my cup is the blue one.|mi taza es la azul.
r12|we saved the best plate.|guardamos el plato bonito.
r13|i know where they keep them.|sé dónde las guardan.
r14|for the dunking.|para mojar en el café.
r15|the dog has a point.|el perro tiene razón.
r16|the square ones, too.|también las cuadradas.
r17|i’ve done the dishes.|ya lavé los platos.
r18|see other side for crumbs.|más migas al reverso.
r19|i brought the milk.|traje la leche.
p1|it’s reached the edge of the desk.|ya llegó al borde del escritorio.
p2|all the way across the floor.|cruzó todo el piso.
p3|over the dog. still asleep.|pasó por encima del perro. ni se enteró.
p4|out the door.|ya salió por la puerta.
p5|past the mailbox. no stamp required.|pasó el buzón. sin estampilla.
p8|down the steps, one at a time.|bajó la escalera, escalón por escalón.
p12|the end of the paper is on a bicycle.|la punta del papel va en bicicleta.
p16|over the hill. the other side is very green.|al otro lado de la colina todo es verde.
p20|the end has taken a boat.|la punta se fue en barco.
full|i’ve run out of table.|se me acabó la mesa.
intro|i’ve been taking signatures for a hundred years. yours can be a potato.|llevo cien años recogiendo firmas. la tuya puede ser de papa.
inked|signed. send this copy back to the chat.|ya está tu firma. devuelve esta copia al grupo.
returned|sealed. send the answer back to the chat.|ya tiene sello. manda la respuesta al grupo.
answer|the answer|la respuesta
pending|still waiting for an answer.|aún espero respuesta.
make|make one|crear
unroll|unroll ↓|abrir ↓
top|back to the top ↑|al inicio ↑
soundOn|sound on|sonido
soundOff|sound off|silencio
retry|retry sound|reintentar
large|large print|ampliar
big|in large letters|en letra grande
close|close|salir
more|more|más
open|the notary’s desk|la notaría
write|put it in writing|por escrito
office|to which office?|¿a quién va?
officeHint|pick an office. even the cat has one.|elige una oficina. hasta el gato tiene una.
request|what would you like? · 60 letters|¿qué te gustaría? · 60 letras
ideas|one of the snail’s|ideas del caracol
pick|choose a request|elige una
private|anyone with the link can see the writing, the marks and any names. use a doodle instead of your usual signature.|quien tenga el enlace verá el texto, los trazos y los nombres. mejor un dibujo que tu firma de siempre.
firstSign|sign it first|firma primero
sign|sign it|firmar
decline|i’d rather not|paso, gracias
quiet|of course. that stays between us.|claro. queda entre tú y yo.
label|what’s your mark?|¿cómo firmas?
draw|doodle here|dibuja aquí
pad|draw a little something instead of your usual signature. or tap a paw or a potato.|haz un dibujo en vez de tu firma real. también puedes elegir una huella o una papa.
empty|a blank piece of paper|un papel en blanco
doodle|a drawing in ink|un dibujo a tinta
paw|paw print|patita
potato|potato print|papa feliz
undo|undo last|deshacer
clear|clear pad|borrar
name|name, if you like · 12 letters|nombre opcional · 12 letras
reason|why, if you like · 32 letters|motivo opcional · 32 letras
add|put it on the scroll|poner mi firma
back|edit request|editar
inkLimit|my pen holds eight strokes. undo one or use a print.|mi pluma da para ocho trazos. deshaz uno o usa un sello.
need|a little ink, please. a dot will do.|un poco de tinta, por favor. con un punto basta.
want|what shall i put on the paper?|¿qué pongo en el papel?
length|up to {n} letters here, please.|aquí caben hasta {n} letras.
simple|that won’t fit through the mail slot. try a shorter line or a simpler mark.|no cabe por la ranura del buzón. prueba con menos texto o una firma más sencilla.
shortReply|there’s only a little paper left. try a shorter answer or pick one of mine.|queda poco papel. prueba con menos palabras o elige una de mis respuestas.
kind|i’ll put my pen down for a moment. this scroll is for things we’d like, never for going after someone.|voy a soltar la pluma un momento. aquí pedimos cosas que nos gustan, sin meternos con nadie.
serious|this is a pretend petition. real politics, laws, schools and companies need a real conversation. for help finding the words, try here.|esto es un juego. de política, leyes, escuelas y empresas de verdad hay que hablar en serio. aquí puedes buscar las palabras.
safety|if someone is hurting you or you’re not safe, tell someone you trust now. in immediate danger, contact local emergency services. these pages can help you find words.|si alguien te hace daño o no te sientes a salvo, cuéntaselo ahora a alguien de confianza. si hay peligro inmediato, llama a emergencias de tu zona. estas páginas te ayudan a decirlo.
say|find the words|cómo decirlo
awake|i need company|necesito compañía
care|you don’t need signatures for this. here’s a place to find the words or have a little company.|para esto no necesitas firmas. aquí puedes buscar las palabras o un poco de compañía.
join|join two copies|unir copias
joinHelp|paste the other link from the chat. i’ll keep each signature once. two different potatoes can look just alike.|pega el otro enlace del grupo. cada firma va una sola vez. dos papas distintas pueden parecerse mucho.
oneLink|the first link|el primer enlace
joinBoth|paste both links from the chat. i’ll keep each signature once. two different potatoes can look just alike.|pega los dos enlaces del grupo. cada firma va una sola vez. dos papas distintas pueden parecerse mucho.
joinLabel|the other link|el otro enlace
merge|join them|unir
joined|the two copies are together. send this link back.|ya están juntas. manda este enlace al grupo.
address|the address above didn’t change. use “send it” for the new link.|la dirección de arriba no cambió. toca «enviar» para obtener el nuevo enlace.
same|these signatures are already together.|esas firmas ya están juntas.
repeat|i’ve seen this name or drawing here. if that was you, just close this window.|ya vi este nombre o dibujo aquí. si era tu firma, basta con cerrar esta ventana.
another|add a separate signature|añadir otra firma
other|these are different petitions. i’ll keep them separate.|son dos peticiones distintas. las dejo por separado.
closed|this copy stays sealed. to include a late signature, join the two unsealed copies and ask the office again.|esta copia se queda sellada. si llegó otra firma, une las dos copias sin sello y vuelve a preguntar.
overflow|these two copies won’t fit in one link. keep both and send them together. every signature is still there.|estas dos copias no caben en un solo enlace. guarda los dos y mándalos juntos. ahí siguen todas las firmas.
wrong|i can’t read that copy. paste the whole link from the chat.|no puedo leer esa copia. pega el enlace completo del grupo.
latest|sign it once and send it back to the chat. if two of you signed at the same moment, “join two copies” puts all the names on one.|firma una vez y mándalo de vuelta al grupo. si firmaron dos al mismo tiempo, «unir copias» junta todas las firmas.
deliver|deliver it|entregar
arrival|delivery for {office}|entrega para {office}
reading|the notary rides the paper up to the desk, takes off the spectacles and reads.|el caracol sube al escritorio en el papel, se quita los lentes y lee.
read|read it aloud|escuchar
stop|stop reading|parar
noVoice|no local voice here. the notary has put it in large print.|aquí no hay voz local. el caracol lo puso en letra grande.
answerHelp|anyone with this link can answer for the office. the seal closes this copy.|quien tenga el enlace puede responder en nombre de la oficina. el sello cierra esta copia.
choose|give an answer|responder
custom|in your own words|a tu manera
reply|your answer · 60 letters|respuesta · 60 letras
seal|apply the seal|sellar
thump|thump.|¡pum!
send|send it|enviar
film|as a video|en video
picture|save picture|guardar foto
print|print one page|imprimir
cancel|cancel · {n}%|parar · {n}%
record|tap to record|grabar
save|send or save|compartir
again|ready to save|guardar
videoFail|no film this time. the link still works.|no salió el video. el enlace sí funciona.
photoFail|no picture this time. try printing instead.|no salió la foto. prueba imprimir.
silent|the film is silent in this browser.|en este navegador el video va sin sonido.
download|nothing saved? open this page in your browser.|¿no se guardó? abre la página en tu navegador.
webm|petition.webm|peticion.webm
mp4|petition.mp4|peticion.mp4
png|petition.png|peticion.png
copy|copy link|copiar
copyLink|copy the link|copiar enlace
show|show the link|ver enlace
link|the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
copied|link copied |enlace copiado 
use|use copy or press and hold|toca copiar o mantén el dedo encima
`.slice(1,-1).split('\n').map(s=>s.split('|'))
const words=new Map(lines.map(([k,en,v])=>[k,es?v:en])),translations=new Map(lines.map(([,en,v])=>[en,v])),
 L=(k,x={})=>words.get(k).replace(/\{(\w+)\}/g,(_,i)=>x[i]),
 place=n=>L('p'+[20,16,12,8,5,4,3,2,1].find(i=>n>=i)),
 office=p=>L('o'+p[3]),wish=p=>typeof p[2]==='string'?p[2]:L('w'+p[2]),
 reply=p=>p[5]===null?'':typeof p[5]==='string'?p[5]:L('a'+p[5])
if(es){document.documentElement.lang='es';$('#home').href='/es/hi/'}

// Each dot costs two safe characters. Bit five of y lifts the pen.
// The thumb sees exactly the same 64 by 32 tracing that arrives.
const abc='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_',
 id=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>abc[b&63]).join(''),
 int=(v,n)=>Number.isInteger(v)&&v>=0&&v<n,limit=3500,
 prefix=location.origin+'/es/petition/you/#',url=p=>prefix+G.write(p),
 size=p=>url(p).length,room=p=>size([...p.slice(0,5),'x'.repeat(128)])+(es?0:3)<=limit
function encode(strokes){
 return strokes.map(a=>a.map(([x,y],i)=>abc[x]+abc[y+(i?0:32)]).join('')).join('')
}
function decode(s){
 let a=[]
 for(let j=0;j<s.length;j+=2){
  let x=abc.indexOf(s[j]),y=abc.indexOf(s[j+1])
  if(x<0||y<0||(!j&&y<32))throw Error()
  if(y>=32)a.push([])
  a[a.length-1].push([x,y%32])
 }
 return a
}
function compress(raw){
 let a=raw.map(row=>row.slice()),n=a.reduce((s,r)=>s+r.length,0)
 // Keep each end, then the bends that move the pen furthest off a straight line.
 while(n>26){
  let best=Infinity,row,k
  for(let r of a)for(let j=1;j<r.length-1;j++){
   let [u,v]=r[j-1],[x,y]=r[j],[b,c]=r[j+1],dx=b-u,dy=c-v
   let t=K(((x-u)*dx+(y-v)*dy)/(dx*dx+dy*dy||1))
   let d=(x-u-t*dx)**2+(y-v-t*dy)**2
   if(d<best){best=d;row=r;k=j}
  }
  row.splice(k,1);n--
 }
 return encode(a)
}
const sampleMarks=[
 '3,20 13,9 22,5 14,24 10,29 5,28 7,22 19,18 32,12 26,11 21,18 24,21 30,19 32,13 38,15 55,11',
 '38,8 32,5 23,6 12,13 16,16 27,17 29,20 25,23 9,26 4,22/43,16 36,14 32,19 35,22 40,21 44,16 47,18 55,6 57,5 52,16 47,21 51,22 61,17',
 '8,22 10,7 34,23 35,6 31,5 20,12 17,19 21,22 37,20 49,17 47,13 40,17 41,22 53,21 60,18/6,26 48,24',
 '11,27 20,5 11,10 23,4 31,6 31,10 21,15 14,15/32,16 29,21 39,17 35,27 44,12 49,12 51,16 45,20 59,17/34,9',
 '7,23 10,11 18,6 26,8 31,15 38,8 46,6 53,12 52,19 32,28 23,23 15,15 15,9 21,6/5,28 59,23',
 '17,6 52,5 51,21 17,22 9,14 16,6 17,26 49,25/23,12 27,13/40,11 42,11/27,17 36,19 42,16',
 '31,2 38,12 55,10 42,17 48,29 32,22 16,29 20,17 6,11 25,12 31,2/15,27 44,6',
 '6,18 16,10 27,7 36,8 47,14 53,20 56,11 57,22 44,17 35,21 23,22 8,19 5,15/16,14 18,14/21,9 16,5 30,6',
 '11,22 16,20 27,3 32,6 27,16 19,20 14,17 12,12 24,7 34,4 43,6 44,12 39,17 26,19 33,23 48,21 54,14 57,17 48,26/9,28 59,23',
 '5,12 14,18 17,9 26,21 32,6 38,21 49,8 46,23 53,20 61,14/7,24 51,28 59,26',
 '10,25 22,5 23,21 40,6 41,20 49,14 48,21 58,15/5,20 23,16 39,23 52,25/54,6',
 '11,23 16,14 15,8 23,5 28,9 26,15 20,17 25,20 30,19 35,7 36,21 44,17 48,8 42,21 57,17/31,13 53,12'
].map(s=>encode(s.split('/').map(r=>r.split(' ').map(z=>z.split(',').map(Number)))))
const sampleInk=[0,1,'paw',3,2,'potato','paw',10,6,'paw','potato',8,9,5,4,'paw',7,'potato',11,6]
const demo=[1,'sample000000',0,0,sampleInk.map((m,i)=>[abc[i]+'000000',m==='paw'?1:m==='potato'?2:sampleMarks[m],L('sample'+i),L('r'+i)]),1]
function field(s,n,blank=false){
 return typeof s==='string'&&s.length<=n*12&&s===clean(s)&&G.letters(s).length<=n&&
 (blank&&s===''||/[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s))&&
 !/[\p{Cc}\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff\ud800-\udfff]/u.test(s)
}
// A local pause, not an identity check. Apply it to incoming prose too.
function concern(s,name=false){
 if(name&&/^(?:zara|harris|regan|mayor|ley)$/iu.test(s))return ''
 let x=s.toLowerCase().normalize('NFC').replace(/(^|[^\p{L}])él(?!\p{L})/gu,'$1elpron')
  .normalize('NFKD').replace(/[\p{M}\p{Cf}]/gu,'').replace(/[’']/g,'')
  .replace(/[^\p{L}\p{N}]+/gu,' ').trim()
 if(/\b(?:i (?:want to|wanna) die|kill myself|end my life|i cant breathe|not okay|dont touch me|stop touching me|wont let me leave|locked me in|keep me safe|me quiero morir|quiero (?:morir|morirme|matarme)|quitarme la vida|no puedo respirar|no me toques|(?:me tocan|me toca) sin permiso|me encierra\w*|no me dejan volver|me obligan? a|me hizo dano|me grita\w*|me golpeo|me dejen de (?:pegar|golpear|tocar|gritar)|dont hit|pegan a|no me hagan dano|me pegu\w*|me hagan dano|me lastim\w*|violacion\w*|me viol\w*|no me toqu\w*|no me griten|pegarme|golpearme|tocarme sin permiso|gritarme|me persigue\w*)\b/.test(x))return 'safety'
 if(/\b(unsafe|not safe|isnt safe|arent safe|not feeling safe|in trouble|not ok|being beaten|blackmail\w*|in danger|hit(?:s|ting)? (?:us|her|him|them)|violat\w*|me esta pegando|no tengo donde dormir|nos (?:pega\w*|hacen? dano|golpea\w*)|golpearon|me esta haciendo dano|dont feel secure|is beating me|i feel unsafe|im getting hit|beaten up|beating me|in pain|self harm|dont want to live|cant go home|no quiero vivir|no puedo volver a casa|me estan pegando|me estan haciendo dano|no me dejan salir|me duele|me hicieron dano|me han hecho dano|me han pegado|me pego|no estoy bien|dont feel safe|scared|afraid|threaten\w*|hurt(?:s|ing)?|harm(?:s|ed|ing|ful)?|abuse\w*|abusiv\w*|bull(?:y|ied|ying)|suicid\w*|assault\w*|rape\w*|molest(?:s|ed|ing|ation|er|ers)?|(?:me|nos) molest\w*|stalk(?:s|ed|ing|er|ers)?|hit(?:s|ting)? me|violence|danger|insegur\w*|peligro\w*|tengo miedo|me da miedo|no (?:me siento|estoy) (?:a salvo|segur\w*)|me (?:pega\w*|lastima\w*|hacen? dano|golpea\w*)|maltrat\w*|abus\w*|acos(?!t)\w*|agred\w*|amenaz\w*|violencia|ayudame)\b/.test(x))return 'safety'
 if(/\b(?:help me(?! (?:with|find|finish|bake|make|choose)\b)|please help(?! (?:with|me with)\b)|i need (?:some |a little )?(?:help(?! with (?:the )?(?:dishes|laundry|cake|shopping)\b)|company|food|water|shelter|a safe place|somewhere to sleep|someone to talk to)|i have no (?:food|water|home|place to sleep)|i cant afford food|let me (?:eat|sleep|go home)|i (?:want|need) to go home|leave me (?:alone|in peace)|stop yelling at me|let me out|please listen to me|give me my (?:meds|medicine|insulin)|i (?:want|need) to be safe|i need (?:somewhere safe|someone to listen|my medicine|my meds)|make (?:him|her|them) stop|dont leave me alone|im (?:alone|lonely)|i feel alone|necesito (?:que me ayuden|estar a salvo|mis medicamentos|ayuda|apoyo|compania|comida|agua|un lugar seguro|hablar con alguien)|me hace falta (?:ayuda|compania)|no tengo (?:comida|agua|que comer|donde vivir)|no me dejan (?:comer|dormir)|me dejen? (?:comer|dormir|en paz)|deja(?:d|n)?me en paz|dejenme en paz|quiero (?:volver|regresar) a casa|dejenme salir|me siento sol[oa]|no puedo mas|no se metan conmigo|nadie se meta con|me dejen salir|necesito mis medicinas|me devuelvan mis medicinas)\b/.test(x))return 'care'
 x=x.replace(/\b(?:keep (?:me|us|the dog|the cat) company|good company|some company|the best company|(?:la mejor|buena) compania|en compania de|hacer(?:me|nos|le)? compania|(?:herman[oa]|prim[oa]|hij[oa]) mayor|(?:mother|father|sister|brother|son|daughter) in law|(?:vote for|vot\w+ por) (?:the |la |los |las )?(?:pizza|tacos|biscuits|galletas|chocolate|cake|pastel|a nap|una siesta))\b/g,' ')
 if(/\b(politic\w*|presiden\w*|govern\w*|parliament|election\w*|senat\w*|congress\w*|mayor|republican\w*|democrat\w*|trump|biden|harris|sheinbaum|milei|petro|pedro sanchez|legislat\w*|laws?|legal\w*|constitution\w*|ordinance|regulation\w*|school\w*|college|universit\w*|academy|district|company|companies|corporat\w*|inc|llc|ltd|boycott\w*|union|government|microsoft|apple inc|apple computer|ford motor|google|amazon|tesla|nike|walmart|starbucks|nestle|facebook|netflix|disney|tiktok|instagram|mcdonalds|coca cola|meta|openai|o[x]+o|pemex|mercadona|bimbo|gobiern\w*|alcald\w*|diputad\w*|congres\w*|senad\w*|partido politico|whatsapp|youtube|twitter|target corp|burger king|costco|dunkin|samsung|uber|tesco|zara|carrefour|pepsi|airbnb|apple store|discriminacion|ministerio|cabildo|ayuntamiento|juzgado|eleccion\w*|campana electoral|parlament\w*|ley(?:es)?|constitucion|decreto\w*|reglamento\w*|municip\w*|escuela\w*|colegio\w*|instituto\w*|universidad\w*|empresa\w*|compania\w*|boicot\w*)\b/.test(x)||/\b(vote (for|against|out)|vot[ae]\w* (por|contra)|ban the bill|pass a bill|repeal|derogar|reelect\w*|elect|electoral\w*|city council|town council|campaign for|urnas|reeleccion|candidat\w*|ballot\w*|referendum\w*|concejal\w*|vot\w* en las urnas|escuela primaria|la secundaria|la prepa|el cole|al cole|del cole|bachillerato|highschool|headteacher|teacher|maestr[ao]s? de la escuela|no haya clases|student council|junta escolar|distrito escolar|normativa|estatuto\w*|court order|amendment\w*|supreme court|ceo|corporacion\w*|multinacional\w*|s a de c v)\b/.test(x))return 'serious'
 if(/^(?:please )?(?:stop changing (?:the |our )?(?:group|chat|group chat) name(?: without a vote)?|no more (?:changes to the group name|group name changes)|que no (?:se )?cambien? (?:mas )?el nombre del grupo(?: sin votar)?)$/.test(x))return ''
 if(/\b(?:mute(?! (?:the )?(?:tv|television|alarm|ads|commercials|group chat)\b)|block(?! of\b)|unfriend|ostracize|humiliate|ridicule|insult\w*|mock|make fun of|laugh at|ignore(?! (?:the )?(?:alarm|clock|weather|instructions)\b)|bully|(?:no one|nobody) (?:likes|wants|loves)|nadie (?:quiere|soporta) a|nobody (?:talk|speak)\w* to|no (?:food|water|dinner) for|(?:not|dont|never) (?:include|invite|talk to)|(?:dont|never) let .+ (?:come|join|in|play|eat)|is (?:an? )?(?:jerk|moron|bully)|is the worst|doesnt belong|should leave|must leave|out of (?:our|the) (?:group|chat)|silenci\w* a|bloque\w* a|borr\w* a|elimin\w* a|ignor\w* a|exclu\w* a|humill\w*|burl\w* de|reir\w* de|que nadie le|nadie (?:hable|invite)|no (?:le hablen|incluyan|invitemos)|no (?:hay )?(?:comida|agua|cena) para|es (?:un |una )?(?:inutil|imbecil|desastre)|es lo peor|se quede sin|no (?:puede|debe) (?:venir|entrar)|se (?:va|sale) del grupo|se va del chat|que salga (?!el sol\b|la luna\b)\w+|(?:del chat|del grupo) ya)\b/.test(x))return 'kind'
 x=x.replace(/\b(?:no more|stop|ban|replace|remove|get rid of|we hate|i hate) (?:the |our )?(?:mondays?|mornings?|alarms?|alarm clocks?|broccoli|raisins?|pineapple on pizza|putting raisins (?:in|on)|(?:early )?meetings?|stealing my (?:fries|chips|food)|waking me up|homework|peas|rain|bedtime|soggy biscuits|cold coffee|remote|thermostat|batteries|chores)\b/g,' ')
  .replace(/\b(?:let (?:the |our )?(?:dog|cat|puppy) go|take (?:the |our )?(?:dog|trash|bins|rubbish) out|(?:rain|snow|work) (?:to )?stop|(?:rain|snow|monday) go away|(?:el perro|el gato) (?:deje de (?:ladrar|maullar)|no entre (?:al|en el) (?:cuarto|dormitorio))|a sack of|(?:a moment of|we want|some) silence|leave (?:the |our )?(?:dog|cat|puppy) alone|ech\w* (?:una |la )?siesta|ech\w* (?:mas )?(?:queso|sal|azucar|leche|papas)|(?:comer|cenar|jugar|dormir) fuera|(?:que )?(?:el lunes|la alarma|la lluvia|el despertador) (?:se vaya|no vuelva|deje de|pare)|que (?:el sol|la luna) salga|(?:que )?salga (?:el sol|la luna)|sacar a pasear al perro)\b/g,' ')
 if(/\b(stop(?:ped|ping)?|quit|cease|leave us alone|fire[ds]?|firing|sack(?:ed|ing)?|dismiss\w*|resign\w*|punish\w*|arrest\w*|deport\w*|expel\w*|evict\w*|suspend\w*|scold\w*|reprimand\w*|shame\w*|ban(?:ned|ning)?|kick\w*|needs? to go|should go|out of the club|off the team|tell off|banish\w*|dump(?:s|ed|ing)?|boot(?:ed|ing)?|leave .* alone|replac\w*|get out|resign|let .+ go|out of here|boot\w* out|remove\w*|exclude\w*|replace\w*|oust\w*|silence|blame\w*|hate\w*|against|idiot\w*|stupid|loser\w*|shut up|kill\w*|get rid of|do away with|no more|leave the group|has to go|must go|go away|go home|not allowed|goes away|barred|not welcome|no longer welcome|leave our group|vote .+ out|not invited|not invite|uninvite|reprimand|take .+ off|out of (our|the) (team|chat|group)|despid\w*|despide|despedi\w*|echen\w*|cese\w*|vete|vete de aqui|que se largue|deben? irse|que se calle|callar\w*|que .+ (?:pare|salga|se largue|se retire|se marche|se detenga)|no queremos a|no dejen a|no inviten a|deshacerse de|amonest\w*|desaloj\w*|retar a|debe parar|tiene que irse|quitar a|destitu\w*|desped\w*|despido\w*|echa\w*|fuera|expuls\w*|corran\w*|correr a|sacar a|saquen\w*|castig\w*|regan\w*|renunci\w*|dimiti\w*|reprend\w*|prohib\w*|quit[ae]\w* a|par(?:an|en|ar) a|deten\w*|call(?:ate|alo|ala|en|ense|arse|ad)|contra|odio|odiamos|idiota\w*|tont[oa]s?|matar\w*|se vaya|deje de|no pueda|no vuelva|que no venga|no queremos que|dejar fuera|no entre|no regrese|quitale|quitenle|sin (?:ti|elpron|ella|ellos|ellas))\b/.test(x)||/\b(tell|told|throw\w*|thrown|toss\w*|send|take|keep|boot)\b.*\b(off|out|away|down|home)\b/.test(x)||/\b(you|your|he|she|they|tu|usted|el jefe|la jefa)\s+(must|should|need|cant|cannot|debes?|tienes?|no)\b/.test(x))return 'kind'
 return ''
}
function valid(p){
 if(!Array.isArray(p)||p.length!==6||p[0]!==1||typeof p[1]!=='string'||!/^[a-zA-Z0-9_-]{12}$/.test(p[1])||p[1]===demo[1]||
  !(int(p[2],8)||field(p[2],60))||!int(p[3],12)||!Array.isArray(p[4])||p[4].length<1||p[4].length>20||
  !(p[5]===null||int(p[5],4)||field(p[5],60)))throw Error()
 let ids=new Set(),last=-1
 for(let row of p[4]){
  if(!Array.isArray(row)||row.length!==4)throw Error()
  let [ticket,m,n,r]=row
  if(typeof ticket!=='string'||!/^[a-zA-Z0-9_-]{7}$/.test(ticket)||ids.has(ticket)||!field(n,12,true)||!field(r,32,true))throw Error()
  let depth=abc.indexOf(ticket[0])
  if(depth>ids.size||depth<last||ids.size&&depth===0)throw Error()
  if(m!==1&&m!==2&&(typeof m!=='string'||!m.length||m.length>52||m.length%2||decode(m).length>8))throw Error()
  last=depth;ids.add(ticket)
 }
 if(size(p)>limit||p[5]===null&&size([...p.slice(0,5),'x'.repeat(128)])>limit+root.length)throw Error()
 const problems=[p[2],p[5]].filter(v=>typeof v==='string').map(v=>concern(v))
 for(let [,,name,reason] of p[4])problems.push(concern(name,true),concern(reason))
 for(let k of ['safety','care','serious','kind'])if(problems.includes(k))throw Error(k)
 return p
}
function joined(a,b){
 if(a[1]!==b[1]||a[2]!==b[2]||a[3]!==b[3])throw Error('other')
 if(a[5]!==null||b[5]!==null)throw Error('closed')
 const rows=new Map()
 for(let entry of [...a[4],...b[4]]){
  let k=entry[0]
  if(rows.has(k)&&JSON.stringify(rows.get(k))!==JSON.stringify(entry))throw Error('other')
  rows.set(k,entry)
 }
 if(a[4][0][0]!==b[4][0][0])throw Error('other')
 let all=Array.from(rows.values()).sort(([a],[b])=>abc.indexOf(a[0])-abc.indexOf(b[0])||(a<b?-1:a>b?1:0))
 let p=[...a.slice(0,4),all,null]
 if(all.length>20||!room(p))throw Error('overflow')
 return valid(p)
}

// Enamel, walnut, sealing wax. A single coordinate system for the desk and the camera.
const ink='#152937',pine='#093d3c',green='#177066',mint='#7ed3ab',milk='#fff4cd',sun='#ffd15d',
 orange='#eb7529',red='#be2924',wine='#701f23',brown='#693424',tan='#bc7440',blue='#224677',aqua='#71d7d9'
let c
function at(x=0,y=0,z=1,r=0,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function up(){c.restore()}
function paint(f,b,n=3){if(f){c.fillStyle=f;c.fill()}if(b){c.strokeStyle=b;c.lineWidth=n;c.stroke()}}
function rect(f,x,y,w,h,r=0,b,n){c.beginPath();if(r&&c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);paint(f,b,n)}
function oval(f,x,y,w,h=w,r=0,b,n){c.beginPath();c.ellipse(x,y,w,h,r,0,T);paint(f,b,n)}
const paths=new Map()
function path(d){
 if(!paths.has(d)){if(paths.size>500)paths.clear();paths.set(d,new Path2D('M'+d))}
 return paths.get(d)
}
function p(f,d,b,n=3){
 let a=path(d)
 if(f){c.fillStyle=f;c.fill(a)}
 if(b){c.lineWidth=n;c.strokeStyle=b;c.stroke(a)}
}
function line(d,b=ink,n=3){p(null,d,b,n)}
function grad(x,y,u,v,...swatches){
 let a=c.createLinearGradient(x,y,u,v)
 swatches.forEach((col,i)=>a.addColorStop(i/(swatches.length-1),col));return a
}
function type(s,x,y,n,w,f=ink,serif=false,weight=600){
 c.font=(serif?'italic bold '+n+'px Georgia,serif':weight+' '+n+'px Jost,system-ui,sans-serif')
 c.textAlign='center';c.textBaseline='middle';c.direction=G.way(s);c.fillStyle=f;c.fillText(s,x,y,w)
}
function textBlock(s,x,y,w,n,chars,rows,f,serif=true){
 let a=G.fold(s,chars,rows)
 a.forEach((t,i)=>type(t,x,y+(i-(a.length-1)/2)*n*1.06,n,w,f,serif))
}
function draw(ctx,w,h,fn){
 if(!ctx)return
 const old=c;c=ctx;c.save()
 const W=c.canvas.width,H=c.canvas.height,z=min(W/w,H/h)
 c.setTransform(1,0,0,1,0,0);c.lineCap=c.lineJoin='round';c.globalAlpha=1
 rect(pine,0,0,W,H)
 at((W-z*w)/2,(H-z*h)/2,z)
 c.beginPath();c.rect(0,0,w,h);c.clip()
 try{fn()}finally{up();up();c=old}
}
function rng(s){return ()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)}
const texture=el('canvas')
{
 texture.width=texture.height=220
 let g=texture.getContext('2d')
 if(g){let a=g.createImageData(220,220),r=rng(198)
 for(let i=0;i<a.data.length;i+=4){a.data.fill(r()>.5?255:0,i,i+3);a.data[i+3]=38*r()}
 g.putImageData(a,0,0)}
}
function grain(w,h){at(0,0,.6);rect(c.createPattern(texture,'repeat'),0,0,w*2,h*2);up()}
function star(x,y,s,f=milk,r=0){at(x,y,s,r);p(f,'0 -1Q.08 -.08 .8 0Q.08 .08 0 1Q-.08 .08 -.8 0Q-.08 -.08 0 -1');up()}
function rule(x,y,w,f){
 at(x,y);for(let j of [-1,1]){
  at(0,0,j,0,1);rect(f,19,-1,w/2-27,2);oval(f,w/2-8,0,3);p(f,'13 0Q38 0 40 -8Q27 -8 13 0');up()
 }star(0,0,12,f);up()
}
function brass(x,y,z){
 at(x,y,z);oval(brown,1,3,10);oval(grad(-6,-7,4,9,milk,sun,tan),0,0,9,9,0,brown,2);line('-5 3L5 -3',brown,2);up()
}
function shell(x,y,z,f=false){
 at(x,y,z)
 let b=f?wine:ink
 oval(f?'#be2a21':grad(-65,-80,48,65,'#ffdf71','#ff9143','#d64720','#822331'),0,0,91,86,-.24,b,6)
 if(!f)for(let i=0;i<24;i++){
  at(0,0,1,i*T/24)
  p(i%2?'#ffbd51':'#db5425','-6 -81L5 -81L2 -64L-10 -57Z');up()
 }
 const coil='-75 40C-104 -50 -8 -98 47 -40C91 8 30 77 -19 46C-62 21 -31 -31 5 -20C34 -11 21 22 2 14Q-8 9 0 1'
 line(coil,f?wine:'#873124',16);line(coil,f?'#ff8b62':'#ffcf70',8)
 if(!f){oval('#fff1a78c',-25,-58,26,8,-.4);oval(milk,-39,-59,8,4,-.45)}
 up()
}
function spectacles(x,y,z=1,r=0){
 at(x,y,z,r)
 line('-78 -8L-56 -3M-7 0Q0 -8 7 0M56 -4L85 -17',ink,6)
 for(let i of [-1,1]){at(33*i,0)
  oval('#d9ffff24',0,0,27,28,0,ink,8);oval(null,0,0,27,28,0,'#ffdc81',3)
  line('-19 -6Q-15 -18 -6 -19','#ffffffcf',3.7);up()
 }
 up()
}
function stamper(x,y,z,r=0){
 at(x,y,z,r)
 rect(ink,-35,-12,70,15,4,ink,4)
 rect(grad(-35,0,38,0,tan,sun,milk,orange,brown),-36,-23,72,18,5,ink,4)
 p(grad(-25,0,24,0,wine,'#ff4d32',red,wine),'-20 -23Q-7 -46 -22 -63C-58 -105 58 -105 22 -63Q7 -46 20 -23Z',ink,5)
 rect(sun,-21,-34,42,10,4,ink,3);oval('#ffb08b',-11,-83,10,4,-.5);up()
}
// He takes his spectacles off to read. They are for looking at people.
function notary(x,y,z,t=0,off=0){
 at(x,y,z)
 oval('#2d181968',-6,1,174,21)
 let flesh=grad(0,-180,0,5,'#ffdc72','#ffbd40','#e68228')
 shell(57,-110,.98)
 p(flesh,'-146 -44Q-174 -87 -141 -144L-35 -132Q-20 -93 -32 -51C8 -65 85 -34 108 -44Q145 -50 160 -73Q162 -6 80 -1H-128Q-176 -1 -146 -44Z',ink,6)
 p('#ffdc6f','-148 -24Q-16 0 128 -30Q117 -10 80 -7H-125Q-143 -8 -148 -24')
 for(let i=0;i<8;i++)oval('#b45528',i*17-12,-24-4*cos(i),4,3)
 // Waistcoat, collar and bow.
 p(green,'-147 -84L-47 -114Q-16 -105 5 -50L-43 -17L-138 -31Z',ink,5)
 p(milk,'-155 -95L-33 -112L-55 -60L-88 -76L-134 -55Z',ink,4)
 for(let i of [-1,1]){at(-100,-64,i,.08,1);p('#df4027','0 -2Q43 -35 33 5Q37 26 0 5Z',ink,4);line('11 0L22 -5',wine,3);up()}
 oval(orange,-100,-64,10,10,0,ink,4);brass(-76,-38,.71)
 at(-100,-142+1.8*sin(t*2),1,-.055)
 for(let i of [-1,1]){
  let d=i*31+' -22q'+i*6+' -29 '+i*14+' -46'
  line(d,ink,15);line(d,'#ffb54d',7);oval(orange,i*45,-70,11,12,0,ink,4)
 }
 oval(grad(-30,-62,22,49,'#ffe688','#ffcb56','#f6a137'),0,0,76,62,.02,ink,5.5)
 for(let i of [-1,1]){
  let x=32*i
  oval('#fffbee',x,-9,23,27,0,ink,3)
  oval(ink,x-5,-7+off*7,11,16);oval('white',x-9,-14+off*7,4)
  line((x-11)+' -40q10 -7 21 -2',brown,4)
  oval('#f27e43',i*51,18,12,7)
 }
 p(wine,'-22 22Q-5 33 19 19Q-4 47 -22 22Z',ink,3)
 oval('#ff864a',-4,10,13,8,0,brown,2)
 if(off<.98){at();c.globalAlpha*=1-off;spectacles(-2,-7+12*off,1,off*.4);up()}
 // Green visor.
 p(grad(0,-83,0,-46,green,pine),'-37 -56L-29 -89Q11 -105 52 -70L51 -41Z',ink,4)
 p(mint,'-38 -70Q4 -76 53 -52L52 -41L-39 -56Z',ink,3)
 p('#238774','51 -47Q-17 -62 -90 -51Q-61 -87 39 -57Z',ink,5);line('-78 -56Q-58 -67 -35 -66',sun,3)
 up()
 stamper(35,-17,.92,.28)
 oval('#ffc155',0,-62,27,19,-.4,ink,5);line('-11 -57l8 -5M-6 -51l9 -6',brown,2.5)
 if(off>0){at();c.globalAlpha*=off;spectacles(-117,-15,.82,.13);up()}
 up()
}
function wax(x,y,z,r=0){
 at(x,y,z,r)
 for(let j of [-1,1]){
  at(0,0,j,0,1);p('#ac2422','0 42L41 20L79 120L44 105L28 137Z',wine,3);line('42 55L63 103','#f4814a',4);up()
 }
 oval('#50171362',3,8,83,79)
 for(let i=0;i<15;i++)oval('#9e2321',61*sin(i*T/15),61*cos(i*T/15),19+i%4,22)
 oval(grad(-40,-65,36,68,'#ff6941','#dd3223','#952023'),0,0,76)
 oval(null,0,0,63,63,0,wine,7);oval(null,-1,-3,63,63,0,'#ff7951',4)
 shell(6,-5,.38,true)
 line('-42 -9Q-48 31 -17 31H40M-44 -9L-54 -24M-44 -9L-37 -26',wine,8)
 line('-42 -10Q-48 28 -17 28H40M-44 -10L-54 -25M-44 -10L-37 -27','#ff9b6c',4)
 star(-20,46,6,'#ff9861');star(20,46,6,'#ff9861')
 up()
}
function deskTop(x,y,w,h){
 rect(grad(0,y,0,y+h,'#713729','#b46533','#7e3926'),x,y,w,h)
 let r=rng(45)
 for(let j=0;j<h;j+=6){
  at(x,y+j);line('0 0q190 -11 420 1t420 -1t420 -2',r()>.48?'#54251b52':'#f0a35555',1+r()*3);up()
 }
 for(let j=94;j<h;j+=109){rect('#462321',x,y+j,w,5);rect('#db8346',x,y+j+5,w,2)}
}
function blotter(x,y,w,h){
 rect(ink,x,y+9,w,h,29)
 rect(grad(x,y,x+w,y+h,'#20615a',pine,'#0b3035'),x,y,w,h,29,ink,5)
 rect(null,x+12,y+12,w-24,h-24,21,'#daa74e',2)
 at();c.setLineDash([6,8]);rect(null,x+19,y+19,w-38,h-38,18,'#ffd98295',2);up()
 for(let i of [x+30,x+w-30])for(let j of [y+30,y+h-30])brass(i,j,.9)
}
function hero(sample,t){
 blotter(18,10,724,388)
 rule(238,75,298,sun)
 type(L('first'),237,151,94,328,milk,true)
 type(L('second'),237,238,79,369,sun,true)
 type(L('since'),237,310,23,355,milk,false,500)
 notary(591,336,.907,t)
 for(let [x,y,z] of [[64,121,10],[409,113,9],[658,104,12],[697,132,8],[408,304,9],[67,280,7]])star(x,y,z,sun)
 if(sample){at(608,56,1,.08);rect('#96261f',-80,-22,160,44,5,ink,3);type(L('sample'),0,-1,27,144,milk,true);up()}
}
function roller(y,w,x=380){
 at(x,y)
 let l=w/2
 for(let j of [-1,1]){
  at(0,0,j,0,1)
  rect(grad(0,-13,0,14,tan,sun,brown),l-15,-14,49,28,6,brown,4)
  oval(orange,l+32,0,11,18,0,brown,4)
  rect(grad(0,-36,0,36,brown,sun,'#fdefb7',tan,brown),l-11,-39,20,78,8,brown,4)
  up()
 }
 rect(grad(0,-35,0,35,'#e09740','#fff0ae','#fff9d8','#efba6a','#9a552c'),-l,-34,w,68,8,brown,4)
 for(let j of [-1,1])for(let d of [18,26])rect('#af592a',j*(l-d),-31,3,62)
 up()
}
function pen(x,y,z,rot){
 at(x,y,z,rot)
 p(grad(-20,-50,24,-50,'#db932d',milk,sun),'0 0L-18 -52L-10 -83H10L18 -52Z',ink,3)
 line('0 -38V-3',ink,2);oval(ink,0,-44,4)
 rect(grad(-17,0,16,0,pine,mint,pine,ink),-16,-310,32,234,15,ink,4)
 for(let j of [-86,-98,-253])rect(sun,-18,j,36,8,3,brown,2)
 line('6 -280Q27 -284 22 -202',sun,5);up()
}

function bloom(x,y,z,f=milk){
 at(x,y,z);for(let j=0;j<7;j++)oval(f,12*cos(T*j/7),12*sin(T*j/7),11,5,T*j/7)
 oval(orange,0,0,9);oval(sun,-1,-2,7);up()
}
function grass(x,y,z){
 at(x,y,z)
 p('#285c40','0 0Q-22 -42 -35 -43Q-17 -43 -4 -24L-12 -65Q6 -44 9 -18Q19 -49 40 -57L14 0Z')
 line('2 -1L-5 -42M10 -5L26 -33','#badd62',3);up()
}
function dog(){
 at(0,1248)
 oval('#56262399',396,49,398,191)
 oval('#c76730',372,0,339,190,0,brown,6);oval('#8b4222',481,-41,168,125)
 line('598 22Q739 -106 705 69Q673 154 629 67',brown,60)
 line('598 22Q739 -106 705 69Q673 154 629 67','#d67e34',49)
 line('676 99Q651 101 629 67',milk,49)
 for(let x of [69,175]){
  oval('#e99c52',x,124,50,92,-.32,brown,5)
  oval(milk,x+15,184,52,41,0,brown,5)
  line((x+4)+' 220l-2 -23m27 22l-4 -24',brown,4)
 }
 at(126,-23,1,-.28)
 oval(red,94,7,49,119,.1,brown,5);brass(108,102,1.85)
 oval(grad(0,-116,0,120,'#ffc262','#c76e2e'),4,0,119,116,0,brown,6)
 p(milk,'-117 -19Q-53 -66 -14 -97Q-14 -35 1 13L23 92L-69 79Z')
 oval('#884025',42,-39,41,51)
 for(let j of [-1,1]){at(-13+j*47,-24);line('-23 0Q-5 26 21 -1',ink,7);line('17 4l11 1',ink,4);up()}
 oval('#fff0c4',-48,63,83,55,-.07,brown,4);oval(ink,-82,35,37,25);oval('#5b6060',-89,23,16,5)
 line('-83 46V69Q-62 96 -30 67',brown,4)
 for(let j=0;j<3;j++)oval(brown,-11-19*j,48+j%2*6,3)
 p(grad(60,-80,98,99,'#632c26','#a34b29','#56292b'),'55 -90Q151 -142 164 -26Q184 104 116 115Q55 128 68 39Q84 -32 55 -90Z',brown,6)
 line('83 -82Q132 -77 136 -33','#e1964b',6);up()
 for(let j=0;j<3;j++){at(65+j*25,-168-j*44,.7+j*.2,.24-j*.16);line('-12 -11H13L-12 15H13',milk,5);up()}
 up()
}
function mailbox(){
 at(628,1738,1,.04)
 rect(tan,2,10,36,185,7,brown,5);rect(sun,7,10,4,181)
 p(red,'-115 -22V-91Q-113 -159 -58 -159H45Q103 -154 106 -101V-23Z',ink,6)
 p(grad(-13,0,106,0,'#ff8752','#eb3628',wine),'-12 -22V-94C-15 -175 102 -188 106 -99V-22Z',ink,5)
 rect(ink,6,-103,84,24,8);rect(wine,8,-74,81,6,3);brass(51,-50,1.1)
 line('-64 -90V-212',ink,14);line('-64 -90V-212',sun,7)
 p(sun,'-68 -216H11L-7 -191L11 -170H-68Z',ink,4);brass(-64,-87,1.4)
 at(55,-88,.8,-.12);rect(milk,-43,0,86,56,4,brown,3);line('-43 0L0 33L43 0',brown,3);oval(red,0,31,8);up()
 up()
}
function bike(){
 at(149,3197,.88,-.1)
 for(let j of [-1,1]){
  at(j*89,0)
  oval('#eeb372',0,0,66)
  for(let i=0;i<10;i++){at(0,0,1,PI*i/10);line('0 -63V63',milk,1.7);up()}
  oval(null,0,0,67,67,0,ink,14);oval(null,0,0,62,62,0,milk,3);brass(0,0,1.1);up()
 }
 for(let [f,n] of [[ink,18],['#e83929',11],['#ffae47',2]])line('-89 0L-29 -85L-3 0H-89M-3 0L56 -85L-29 -85M89 0L49 -110',f,n)
 for(let j of [-1,1]){at(-3,0,j,.3,j);line('0 0L24 19',ink,6);rect(ink,14,14,28,10,3);up()}
 oval(ink,-3,0,17);brass(-3,0,1.2)
 line('49 -110Q46 -133 75 -129H90Q111 -123 95 -107M-29 -85L-39 -110M-136 -83H-49L-89 0Z',ink,7)
 oval(brown,-46,-111,32,11,.06,ink,4);line('-66 -114H-28',tan,4);brass(67,-139,1.4)
 line('-130 -91Q-126 -182 -117 -240H-50',brown,6)
 p(red,'-118 -239L-50 -239L-64 -222L-47 -204H-121Z',ink,4);star(-96,-222,12)
 rect('#f1ab44',-142,-129,83,44,7,brown,5)
 for(let i=0;i<6;i++)line((-135+i*13)+' -123v33',brown,2)
 // The luggage rack is carrying a fold of the same paper.
 p(milk,'-98 -91Q-85 -162 -14 -158L206 -151V-110L-5 -109Q-58 -141 -98 -91Z',brown,3)
 line('-70 -131Q-22 -166 171 -138',orange,3)
 up()
}
function boat(){
 at(600,5050,1,-.08)
 for(let i of [-1,1])line((-138*i)+' 108l'+i*120+' -80',milk,5)
 line('0 -179V18',brown,12)
 p('#ffe6a1','-10 -177L-120 -25H-10Z',ink,4)
 p(milk,'10 -153L103 -28H10Z',ink,4)
 p(red,'-4 -190L94 -169L-4 -145Z',ink,4);star(28,-168,12)
 // The ferryman holds the last two corners.
 oval(ink,21,-26,47,53);oval('#f1a267',18,-83,36,35,0,ink,4)
 for(let j of [-1,1])oval(ink,6+j*12,-84,4,6)
 line('0 -69q11 8 19 0',brown,3)
 p(ink,'-24 -103Q-24 -149 56 -128L46 -101Z');rect(milk,-17,-116,70,13,5,ink,3)
 for(let j of [0,1,2])rect(milk,-14,-51+j*15,72,6)
 line('42 -45L-20 -24L-74 -59',ink,17)
 rect(milk,-312,-80,247,78,6,brown,4);line('-302 -68H-76V-15',tan,3)
 oval('#efaa70',-75,-67,13,13,0,ink,3)
 p(red,'-151 -10Q-30 10 139 -14L99 59H-108Z',ink,6)
 line('-129 10Q-6 27 122 9',milk,8)
 for(let i of [-1,0,1])brass(i*62,33,.9)
 line('-157 67q28 -18 55 0t55 0t55 0t55 0t55 0',milk,6)
 up()
}
const start=700,step=224,endOf=p=>start+step*p[4].length,
 total=p=>endOf(p)+(p[5]===null?234:480)
function surroundings(lo,hi,n){
 function visible(a,b){return a<=hi&&b>=lo}
 if(visible(0,n<4?1900:1590)){
  deskTop(0,0,760,n<4?1900:1590)
  rect('#512527',0,763,760,49);rect('#df9751',0,764,760,10)
  pen(63,705,1.1,.092)
  at(711,631,1,.08)
  rect(ink,-55,-23,100,84,17,brown,6);rect('#27716a',-41,-10,77,56,12);rect(ink,-27,-40,48,23,6);oval(aqua,-3,-42,26,8,0,ink,5)
  line('0 -39L-15 -164',milk,5);p(milk,'-10 -93Q-74 -120 -45 -245Q27 -201 -10 -93Z',ink,3);line('-41 -224L-10 -93',tan,3);up()
  for(let y of [874,907,957,1380]){rect(wine,0,y,760,18);rect(sun,0,y+3,760,3)}
  if(n>=3)dog()
  if(n<4)return
  for(let j of [-1,1]){at(j<0?760:0,1480,j,0,1);rect('#8b3f2b',0,-45,90,120,5,brown,6);rect('#502923',18,-34,50,110);brass(40,26,2);up()}
  rect('#d49958',0,1526,760,44,5,brown,6)
 }
 if(!visible(1565,5700))return
 rect(grad(0,1565,0,4680,'#b4cc55','#618f47','#c7d773','#428044'),0,1565,760,3800)
 if(visible(1570,2020)){
  for(let i=0;i<18;i++)p('#fff0c5',i*47+' 1810v-140l20 -28l20 28v140Z',brown,3)
  rect('#edba76',0,1762,760,23,3,brown,3)
  if(n>=5)mailbox()
 }
 if(n>=8&&visible(1980,2590)){
  for(let i=0;i<6;i++){
   at(380,1985+i*97,1-i*.016);rect('#724335',-378,12,756,98,12,ink,4)
   rect(grad(0,0,0,79,'#f3d995','#ce9067'),-378,0,756,75,11,brown,4)
   line('-366 60H367',milk,4)
   for(let j of [-1,1])oval('#935d46',j*323,25,12,7)
   up()
  }
 }
 if(visible(2590,3620)){
  rect('#deae69',0,2590,760,1030)
  let r=rng(695)
  for(let j=0;j<170;j++)oval(j%2?'#f7d893':'#c18a54',760*r(),2590+r()*1010,3+r()*12,4)
  if(n>=12)bike()
 }
 if(n>=16&&visible(3600,5600)){
  rect(grad(0,3600,0,4435,'#53bdae','#8adccf','#fff3ba'),0,3600,760,918)
  oval(sun,645,3845,86);oval('#fff3b1',645,3845,72)
  for(let j of [0,1,2]){at(j%2?602:70,3720+j*172,.8)
   oval(milk,0,0,115,26);oval(milk,25,-28,61,46);oval(milk,-38,-16,40,30);up()}
  p('#36796a','0 4220Q116 3938 394 4180T760 4025V4700H0Z')
  p('#a2be42','0 4152Q178 4217 521 4090Q706 3992 760 4140V4710H0Z')
  for(let j=0;j<6;j++){at(610+j*22,4115+14*cos(j),.75)
   rect(brown,-4,-72,8,86);oval(pine,0,-71,16,44+19*sin(j));up()}
  p('#479451','0 4412Q231 4130 760 4340V4785H0Z')
  rect(grad(0,4630,0,5600,'#119595','#0a6079','#0f424f'),0,4630,760,1060)
  for(let i=0;i<88;i++){at(i*237%820-30,4640+(i*79)%970,.42+i%4*.22);line('0 0q16 12 32 0t32 0',i%3?mint:milk,3);up()}
  if(n>=20)boat()
 }
 for(let i=0;i<60;i++){
  let y=1600+i*51
  if(!visible(y-80,y+60)||n>=12&&y>2860&&y<3310||y>=3600&&y<4150||y>4600)continue
  let x=(i%2?724:28)+23*sin(i*3)
  grass(x,y,1.1);if(i%3)bloom(x,y-13,.6+i%4*.24,i%4?milk:sun)
 }
}
function center(y){
 let n=(y-start)/step
 let margin=width(y)+52
 return max(margin,min(760-margin,380+K(n)*(81*sin(n*1.25-1)+24*sin(n*.88))+137*exp(-((n-10.85)**2)/.65)-92*exp(-((n-19.35)**2)/.8)))
}
function width(y){return 317-99*ease((y-500)/375)-55*exp(-(((y-1250)/200)**2))-29*exp(-(((y-5050)/194)**2))}
function scrollBody(end){
 function edge(side,margin){
  for(let j=0;j<=ceil((end-378)/12);j++){
   let y=side===1?min(end,378+j*12):max(378,end-j*12)
   c.lineTo(center(y)+side*(width(y)-margin),y)
  }
 }
 c.beginPath();edge(1,0);edge(-1,0);c.closePath()
 at(4,14);paint('#34151356');up()
 paint(grad(0,0,760,0,'#db994e','#fff1bb','#fff9dc','#ffeeb6','#cf843d'),brown,4)
 for(let j of [-1,1])for(let m of [14,21]){
  c.beginPath();edge(j,m);paint(null,m===14?'#ae502d':'#d89047',m===14?3:1.5)
 }
}
const inks=[blue,wine,pine,'#513668','#19324c']
function mark(m,x,y,z,f,r=0){
 at(x,y,z,r)
 if(m===1){
  p(f,'-55 27Q-57 10 -34 -9Q0 -50 33 -9Q58 15 54 30Q47 51 17 44Q0 40 -17 44Q-51 52 -55 27Z')
  for(let i of [-3,-1,1,3])oval(f,i*20,abs(i)===3?-17:-48,15,23,i*.17)
 }else if(m===2){
  p(f,'-76 13Q-88 -30 -44 -50Q-12 -70 38 -46Q79 -33 74 10Q71 59 10 54Q-56 66 -76 13Z')
  for(let j of [-1,1])oval(milk,j*22,-12,6,10)
  line('-22 13Q0 42 24 10',milk,7)
  for(let i=0;i<14;i++)oval('#fff0cf75',58*cos(i*.49),37*sin(i*.49),2+i%2,2)
 }else{
  for(let a of decode(m)){
   c.beginPath()
   for(let [u,v] of a)c.lineTo((u-31.5)*4,(v-15.5)*4)
   if(a.length===1)oval(f,(a[0][0]-31.5)*4,(a[0][1]-15.5)*4,4)
   else paint(null,f,6)
  }
 }
 up()
}
function entry(a,x,y,w,h,i,curve=false){
 let [,m,n,r]=a,f=inks[i%5]
 at(x,y)
 mark(m,0,n||r?-h*.188:0,min(w/282,h/(n&&r?277:248)),f,(i%5-2)*.037)
 let nameY=h*(r?.115:.22),whyY=h*(n?.334:.255)
 if(n)type(n,curve?center(y+nameY)-x:0,nameY,h*.146,w,f,true)
 if(r)textBlock(r,curve?center(y+whyY)-x:0,whyY,curve?2*width(y+whyY)-96:w,h*.114,23,2,ink,false)
 up()
}
function world(p,lo,hi,t=0){
 const end=endOf(p),bottom=total(p),roll=bottom-85,a=p[4]
 surroundings(lo,hi,a.length)
 if(lo<405)hero(p===demo,t)
 scrollBody(roll)
 if(lo<700){
  roller(380,650)
  type(L('to',{office:office(p)}),380,467,34,525,wine)
  textBlock(wish(p),380,564,535,49,20,3,ink)
  rule(380,673,415,tan)
 }
 a.forEach((row,i)=>{
  const y=start+step*(i+.5)
  if(y+130<lo||y-126>hi)return
  entry(row,center(y),y,2*width(y)-105,step,i,true)
  if(i<a.length-1)rule(center(y+112),y+112,2*width(y+112)-120,'#ce985a')
 })
 if(hi>end-40){
  if(p[5]!==null){
   rule(center(end),end,270,tan)
   type(L('answer'),center(end+42),end+42,26,263,wine)
   let rows=G.fold(reply(p),16,4)
   rows.forEach((s,i)=>{
    let y=end+145+(i-(rows.length-1)/2)*36
    type(s,center(y),y,34,2*width(y)-96,ink,true)
   })
   let dt=t<0?-t:1,x=center(end+291),y=end+291
   if(dt>=.23)wax(x,y,.75,-.16)
   if(dt<.54)stamper(x,y-1030*(1-ease(dt/.23)+ease((dt-.23)/.31)),2.1,-.08)
  }else{
   rule(center(end+40),end+40,240,tan)
   type(L('notary'),center(end+87),end+85,23,170,wine)
  }
  roller(roll,2*width(roll)+9,center(roll))
 }
}

function poster(){
 deskTop(0,0,1200,630)
 blotter(30,26,1140,572)
 at(383,320,1,-.057)
 rule(0,-201,518,sun)
 type(L('first'),0,-97,145,560,milk,true)
 type(L('second'),0,51,135,619,sun,true)
 rule(0,173,484,sun)
 up()
 notary(941,469,1.29)
 rect('#ffefbd',728,479,450,151,3,brown,4)
 roller(487,402,953)
 wax(897,496,1.29,-.17)
 for(let [x,y,z] of [[108,145,25],[668,133,16],[1098,136,24],[1010,100,9],[617,477,12]])star(x,y,z,sun)
 grain(1200,630)
}
function sheet(ctx,p){
 draw(ctx,1600,2120,()=>{
  rect('#fff8e0',0,0,1600,2120)
  for(let m of [25,38])rect(null,m,m,1600-2*m,2120-2*m,15,m===25?pine:tan,m===25?8:2)
  for(let x of [69,1531])for(let y of [72,2048])star(x,y,22,wine)
  type(L('title'),718,127,104,1180,pine,true)
  notary(1390,220,.62)
  type(L('to',{office:office(p)}),748,231,42,1200,wine)
  textBlock(wish(p),800,346,1380,68,32,2,ink)
  rule(800,450,1360,tan)
  const n=p[4].length,cols=n<=1?1:n<=8?2:n<=15?3:4,rows=ceil(n/cols),w=1440/cols,h=1240/rows
  p[4].forEach((row,i)=>{
   let j=floor(i/cols),count=min(cols,n-j*cols)
   let x=800+(i%cols-(count-1)/2)*w,y=476+(j+.5)*h
   entry(row,x,y,w-26,min(390,h-12),i)
   if(j<rows-1)rule(x,y+h/2,w*.7,'#d7ac70')
  })
  rule(800,1744,1360,tan)
  type(place(n),800,1814,40,1370,pine)
  if(p[5]!==null){
   textBlock(reply(p),700,1940,1130,55,31,2,wine)
   wax(1364,1921,1.14,-.17)
  }else{
   type(L('since'),800,1906,32,1020,wine)
   rule(800,1987,452,tan)
  }
  grain(1600,2120)
 })
}
function arrival(p,t){
 deskTop(0,0,760,445);blotter(27,20,706,379)
 let u=ease(t/1.5)
 at(0,0)
 rect(milk,488,305,205,151,0,brown,3)
 roller(321,236,590)
 rect(grad(0,293,0,456,milk,'#eaab59'),-13,311,570,172,8,brown,3)
 roller(325,485,263)
 let marks=p[4].slice(-3)
 marks.forEach((a,i)=>mark(a[1],268+(i-(marks.length-1)/2)*184,393,.61,inks[(p[4].length-marks.length+i)%5]))
 up()
 notary(-159+566*u,319+66*(1-u)-7*sin(16*u)*(1-u),1.09,t,ease((t-1.5)/.54))
 for(let j=0;j<4;j++)star(101+169*j,86+60*(j%2),10+6*sin(t+j),sun)
}
const seconds=12
function movie(ctx,t,p){
 if(ctx.canvas.width>ctx.canvas.height)return draw(ctx,1200,630,poster)
 const n=p[4].length,distance=max(0,total(p)-950)
 draw(ctx,760,950,()=>{
  if(t<8.85){
   let u=K((t-2.1)/5.56),lo=distance*(.76*u+.24*ease(u))
   at(0,-lo);world(p,lo,lo+950,t);up()
   if(t>7.32){
    at(0,126*(1-ease((t-7.32)/.45)))
    rect(pine,0,827,760,124);rect(sun,0,827,760,3)
    textBlock(place(n),380,889,692,38,32,2,milk,true);up()
   }
  }else{
   deskTop(0,0,760,950);blotter(16,18,728,902)
   notary(401,351,1.02,t,ease((t-8.9)/.55))
   rect(milk,64,359,632,480,9,brown,5);roller(355,635)
   type(p[5]===null?L('title'):L('answer'),380,442,46,513,wine,true)
   textBlock(reply(p)||wish(p),380,559,552,46,22,3,ink)
   rule(380,683,425,tan)
   if(p[5]===null){type(L('pending'),380,748,35,520,wine,true);grain(760,950);return}
   if(t>=10.25)wax(380,748,1.16+.11*exp(-12*(t-10.25))*sin(45*(t-10.25)),-.16)
   if(t<10.63)stamper(380,749-1100*(1-ease((t-9.77)/.48)+ease((t-10.25)/.38)),2.68,-.08)
   else for(let i=0;i<8;i++){
    let a=i*T/8
    star(380+159*cos(a),748+109*sin(a),15*(1-ease((t-10.63)/1.03)),wine)
   }
  }
  grain(760,950)
 })
}
// Felt mallet, turning paper and a little pizzicato procession.
function score(ctx,kind){
 let len=kind==='film'?seconds:.72,rate=48000,
 b=ctx?ctx.createBuffer(1,len*rate,rate):new AudioBuffer({length:len*rate,numberOfChannels:1,sampleRate:rate}),
 a=b.getChannelData(0),random=rng(100)
 function tap(t,hz,end,dur,v,air=0){
  let ph=0,m=0
  for(let j=0,k=round(t*rate);j<dur*rate&&k+j<a.length;j++){
   let u=j/(dur*rate);ph+=T*(hz+(end-hz)*u)/rate;m+=.58*(random()*2-1-m)
   a[k+j]+=min(1,j/80)*min(1,(1-u)*17)*exp(-4*u)*v*((sin(ph)+.19*sin(ph*2.02))*(1-air)+air*m)
  }
 }
 function seal(t){tap(t,167,35,.39,.58,.29);tap(t+.026,365,98,.14,.24,.85);tap(t+.17,988,988,.52,.087)}
 if(kind==='film'){
  for(let i=0;i<24;i++){
   let f=[293.66,369.99,440,587.33,493.88,440,369.99,220][i%8],t=.17+.396*i
   tap(t,f,f,.57,.113);tap(t+.18,2*f,f*2,.18,.041)
   if(i%2===0)tap(t,147,146,.51,.12,.11)
  }
  for(let i=0;i<36;i++)tap(2.13+i*.155,1212,130,.24,.046,1)
  if(current[5]!==null)seal(10.25)
 }else if(kind==='seal')seal(0)
 else{tap(0,440,440,.32,.16,.16);tap(.086,659,659,.53,.13)}
 {let d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.tanh(d[i]*1.7)}
 return b
}
let asleep=false,ac,sound=false,speech,spokenTimer
function quiet(failed=false){
 sound=false;G.close(ac);ac=null;G.loud(false)
 $('#voice').setAttribute('aria-pressed','false');$('#voice').textContent=L(failed?'retry':'soundOff')
}
function play(kind){
 if(!sound||asleep||busy)return
 let a
 const fail=()=>{if(!a||ac===a)quiet(true)}
 try{
  a=ac=ac||new(window.AudioContext||window.webkitAudioContext)()
  a.onstatechange=()=>{if(ac===a&&(a.state==='interrupted'||a.state==='closed'||a.state==='suspended'&&a.currentTime>0))fail()}
  let time=a.currentTime;a.resume().catch(fail)
  let node=a.createBufferSource();node.buffer=score(a,kind);node.connect(a.destination);node.start()
  setTimeout(()=>{if(a.state!=='running'||a.currentTime<=time)fail()},1100)
 }catch{fail()}
}
$('#voice').onclick=()=>{
 if(sound)return quiet()
 if(busy||asleep)return
 G.loud(true);sound=true;$('#voice').setAttribute('aria-pressed','true');$('#voice').textContent=L('soundOn');play()
}

const box=$('#box'),panel=$('#panel'),desk=$('#desk'),bar=$('#bar'),info=$('#status'),link=$('#link'),
 show=(q,on)=>$(q).hidden=!on,set=(q,t)=>{if($(q).textContent!==t)$(q).textContent=t}
let current=demo,here,mode='',busy=null,prepared,file,photo,active=false,lastSigned=false,refused=false,
 raf=0,ride=0,rideTime=0,rideStart=0,release=()=>{},returnTo
function add(parent,tag,text='',cls=''){
 let e=el(tag);e.textContent=text;if(cls)e.className=cls;parent.append(e);return e
}
const row=parent=>add(parent,'div','','row'),note=(parent,key)=>add(parent,'p',L(key),'fine')
function button(parent,key,fn,cls=''){
 let b=add(parent,'button',L(key),cls)
 if(key==='picture'||key==='film'){
  b.dataset.media=key
  if(key==='film'&&(file||prepared))b.textContent=L(file?'save':'record')
  if(key==='picture'&&photo)b.textContent=L('again')
 }
 b.type='button';b.onclick=()=>{if(!asleep&&(!busy||b===busy.button))fn(b)}
 return b
}
function tell(s){set('#notice',s)}
function error(code,n,field){
 let a=$('#error')
 if(a.hasChildNodes())a.replaceChildren()
 if(a.parentNode!==box)$('#slot').before(a)
 for(let input of panel.querySelectorAll('[aria-invalid]')){
  input.removeAttribute('aria-invalid');input.removeAttribute('aria-describedby')
 }
 if(!code)return
 a.append(L(code,{n}))
 if(['safety','care','serious'].includes(code)){
  let links=row(a)
  for(let k of ['say','awake'])add(links,'a',L(k)).href=root+'/'+k+'/'
 }
 if(field){
  field.after(a)
  field.setAttribute('aria-invalid','true')
  field.setAttribute('aria-describedby','error')
 }
 if(field&&!a.querySelector('a'))field.focus({preventScroll:true})
 else if(a.querySelector('a')){a.tabIndex=-1;a.focus({preventScroll:true})}
 fitError()
}
function resetShare(){info.replaceChildren();link.hidden=true;link.value=''}
function share(){
 if(current===demo||busy)return
 G.send(url(current),{info,box:link})
}
if(es)new MutationObserver(()=>{
 for(let a of [info,...info.querySelectorAll('button')])for(let node of a.childNodes)
  if(node.nodeType===3&&translations.has(node.data)&&translations.get(node.data)!==node.data)node.data=translations.get(node.data)
 if(!link.hidden)link.setAttribute('aria-label',L('link'))
}).observe(info,{childList:true,subtree:true})
function stopReading(){
 clearTimeout(spokenTimer)
 if(speech){speech=null;try{speechSynthesis.cancel()}catch{}}
}
function resetDialog(){
 release();release=()=>{};stopReading();cancelAnimationFrame(ride)
 resetShare();$('#dock').prepend($('#share'));error();panel.replaceChildren();mode=''
}
function shut(){
 if(busy)busy.token.abort()
 if(box.open)box.close()
 resetDialog()
 if(returnTo?.isConnected)returnTo.focus({preventScroll:true})
 returnTo=null
}
G.fit(box)
function fitError(){
 requestAnimationFrame(()=>{
  let a=$('#error')
  if(!box.open||!a.textContent||window.visualViewport?.scale>1.05)return
  let active=document.activeElement
  if(active!==box&&!a.contains(active)&&!active?.matches('[aria-invalid]')&&active?.matches('input,textarea'))return
  let field=panel.querySelector('[aria-invalid]')
  let start=field&&a.offsetHeight+field.offsetHeight+36<=box.clientHeight?field:a
  let top=start.getBoundingClientRect().top-box.getBoundingClientRect().top
  let bottom=a.getBoundingClientRect().bottom-box.getBoundingClientRect().top
  if(top<10||bottom>box.clientHeight-10)box.scrollTop+=top-12
 })
}
window.visualViewport?.addEventListener('resize',fitError)
box.onclose=()=>{if(!box.open&&mode)shut()}
$('#close').onclick=shut
function modal(k,title=L(k)){
 if(box.open)window.getSelection()?.removeAllRanges()
 if(!box.open)returnTo=document.activeElement
 resetDialog();mode=k
 $('#slot').append($('#share'));set('#heading',title)
 if(!box.open)box.showModal()
 $('#heading').focus({preventScroll:true});box.scrollTop=0
}
const refreshFit=()=>{if(box.open)box.dispatchEvent(new Event('focusin'))}
if(window.ResizeObserver){
 new ResizeObserver(refreshFit).observe(box)
 new ResizeObserver(()=>{document.body.style.setProperty('--pad',$('#dock').offsetHeight+'px')}).observe($('#dock'))
}
function sayMark(m){return L(m===1?'paw':m===2?'potato':'doodle')}
function transcript(p){
 return [p===demo&&L('sample'),L('title'),L('to',{office:office(p)}),iso(wish(p)),...p[4].map(([,m,n,r])=>[n&&iso(n),sayMark(m),r&&iso(r)].filter(Boolean).join(' · ')),place(p[4].length),reply(p)&&L('answer')+' · '+iso(reply(p))].filter(Boolean)
}
function big(){
 if(box.open)shut()
 G.bigger(transcript(current).join('\n\n'))
 let d=$('#bigger');d.setAttribute('aria-label',L('big'));d.querySelector('button').textContent=L('close')
}
$('#big').onclick=big
function paintScroll(){
 raf=0
 if(asleep||busy)return
 const worldEl=$('#world'),b=worldEl.getBoundingClientRect()
 if(!b.width)return
 const scale=b.width/760,h=min(total(current),innerHeight/scale),lo=min(total(current)-h,max(0,-b.top/scale))
 let w=10*round(min(1670,max(760,b.width*min(3,devicePixelRatio||1)))/10),H=round(h*w/760)
 if(desk.width!==w||desk.height!==H){desk.width=w;desk.height=H}
 desk.style.height=h*scale+'px'
 draw(desk.getContext('2d'),760,h,()=>{
  let dt=sealTime?max(.001,now()-sealTime):0
  at(0,-lo);world(current,lo,lo+h,-dt);up();grain(760,h)
  if(dt&&dt<.55)requestPaint()
  else sealTime=0
 })
}
function requestPaint(){if(!raf&&!asleep&&!busy)raf=requestAnimationFrame(paintScroll)}
function layout(){
 let a=$('#world')
 a.style.height=(total(current)*a.clientWidth/760)+'px'
 document.body.style.setProperty('--pad',$('#dock').offsetHeight+'px')
 requestPaint()
}
addEventListener('resize',layout);addEventListener('scroll',requestPaint,{passive:true})
function go(y){
 let a=$('#world')
 scrollTo({top:y<0?0:max(0,a.getBoundingClientRect().top+scrollY+y*a.clientWidth/760),behavior:calm.matches?'auto':'smooth'})
}
function unroll(){
 let screen=innerHeight-($('#dock').offsetHeight||0)
 let end=$('#end').getBoundingClientRect().top
 let top=scrollY+min(end,max(60,screen*.84))
 scrollTo({top:end<=screen-24?0:top,behavior:calm.matches?'auto':'smooth'})
}
function available(){
 if(current===demo||current[5]!==null||current[4].length===20)return false
 return room([...current.slice(0,4),[...current[4],['0000000',1,'','']],null])
}
function render(message='',jump='top'){
 let p=current,n=p[4].length,sample=p===demo,answered=p[5]!==null,can=available()
 let copy=$('#copy'),actions=$('#actions')
 copy.replaceChildren();actions.replaceChildren();bar.replaceChildren()
 $('#end').setAttribute('aria-labelledby','dispatch')
 let story=transcript(p),first=sample?4:3
 for(let t of story.slice(0,first))add(copy,'p',t)
 let list=add(copy,'ul')
 for(let t of story.slice(first,first+n))add(list,'li',t)
 for(let t of story.slice(first+n))add(copy,'p',t)
 desk.setAttribute('aria-label',L('alt',{place:place(n)}))
 set('#dispatch',place(n)+(!sample&&!answered&&!can?' '+L('full'):'')+(jump==='last'||jump==='seal'?' '+(answered?L('returned'):L('inked')):''))
 tell(message)
 if(sample){
  button(bar,'unroll',unroll,'text')
  button(bar,'make',maker,'go')
  button(actions,'make',maker,'go')
  button(actions,'join',join)
 }else{
  if(!answered&&!lastSigned&&can&&jump!=='joined'){
   button(bar,'sign',()=>sign(p),'go')
   button(bar,'deliver',delivery)
  }else{
   button(bar,'send',share,'go')
   button(bar,'film',film)
  }
  if(!answered){
   if(can&&!lastSigned){
    button(actions,'sign',()=>sign(p),'go')
    button(actions,'decline',decline,'text')
   }
   button(actions,'deliver',delivery)
   button(actions,'join',join)
  }else button(actions,'picture',picture)
  button(actions,'make',maker)
 }
 let more=button(bar,'more',menu,'text');more.setAttribute('aria-haspopup','dialog')
 button(actions,'top',()=>go(-130),'text')
 layout()
 if(jump==='top'||jump==='joined')scrollTo(0,0)
 else if(jump==='seal'){
  let a=$('#world'),y=endOf(p)+228
  scrollTo(0,scrollY+a.getBoundingClientRect().top+y*a.clientWidth/760-(innerHeight-$('#dock').offsetHeight)/2)
 }else if(jump==='last')go(max(0,endOf(p)-step-190))
 if(jump!=='keep')$(jump==='seal'||jump==='last'?'#end':'#title').focus({preventScroll:true})
 requestPaint()
}
function decline(){
 shut();quiet();refused=true;clearMedia()
 for(let q of ['#world','#copy','#end','#dock','#big','#voice'])show(q,false)
 tell(L('quiet'));scrollTo(0,0)
 $('#notice').tabIndex=-1;$('#notice').focus()
}
function menu(){
 modal('open')
 if(current===demo)note(panel,'intro')
 else{
  note(panel,'private')
  let a=row(panel)
  button(a,'send',share,'go');button(a,'film',film)
  a=row(panel);button(a,'picture',picture);button(a,'print',printPage)
  if(current[5]===null){
   let can=available()
   note(panel,can?(lastSigned?'inked':'latest'):'full')
   a=row(panel)
   if(can&&!lastSigned)button(a,'sign',()=>sign(current))
   button(a,'deliver',delivery)
   if(can&&!lastSigned)button(row(panel),'decline',decline,'text')
  }
 }
 let a=row(panel)
 if(current===demo||current[5]===null)button(a,'join',join)
 button(a,'make',maker)
 button(row(panel),'large',big,'text')
}
function clearMedia(){
 busy?.token.abort();file=prepared=photo=null
 $('#print').hidden=true;$('#print').removeAttribute('src')
}
function keep(p,message,jump){
 valid(p);clearMedia();shut()
 let dest=url(p),replace=active&&current[1]===p[1]&&p[5]===null
 current=p;refused=false;set('#bad','')
 try{
  if(replace)history.replaceState(null,'',dest)
  else history.pushState(null,'',dest)
 }catch{}
 here=location.href;active=here===dest
 if(!active)set('#bad',L('address'))
 render(message,jump)
}
function control(parent,key,tag,number){
 let lab=add(parent,'label',L(key))
 let a=add(parent,tag);a.id='f-'+key;lab.htmlFor=a.id
 if(tag!=='select'){
  a.dir='auto';a.autocomplete='off'
  if(tag==='textarea')a.rows=2
  a.oninput=()=>error()
  if(number)a.dataset.max=number
 }
 return a
}
function read(a,optional=false){
 let n=Number(a.dataset.max)
 if(a.value.length>max(1024,n*16)){error('length',n,a);return null}
 let s=clean(a.value),problem=concern(s,a.id==='f-name')
 if(problem||!field(s,n,optional)){error(problem||(s?'length':'want'),n,a);return null}
 return s
}
function submit(form,key,fn){
 let b=add(form,'button',L(key),'go');b.type='submit'
 let composing=false
 form.addEventListener('compositionstart',()=>composing=true)
 form.addEventListener('compositionend',()=>composing=false)
 form.onsubmit=e=>{e.preventDefault();if(box.open&&panel.contains(form)&&!asleep&&!busy&&!composing)fn()}
}
function select(a,n,k){
 for(let i=0;i<n;i++)add(a,'option',L(k+i)).value=i
}
function maker(b,saved){
 modal('write');note(panel,'intro')
 let form=add(panel,'form'),o=control(form,'office','select')
 select(o,12,'o');note(form,'officeHint')
 let a=control(form,'request','textarea',60)
 let list=control(form,'ideas','select')
 add(list,'option',L('pick')).value='';select(list,8,'w')
 list.onchange=()=>{
  if(list.value==='')return
  a.value=L('w'+list.value);a.oninput()
  o.value=[0,5,8,1,5,6,4,11][list.value]
 }
 note(form,'private')
 submit(form,'firstSign',()=>{
  let s=read(a)
  if(s===null)return
  let choice=Array.from({length:8},(_,i)=>L('w'+i)).indexOf(s)
  sign([1,id(12),choice<0?s:choice,+o.value,[],null],{s,o:o.value},saved)
 })
}
function sign(p,draft,saved){
 modal('label')
 add(panel,'p',L('to',{office:office(p)}),'fine')
 add(panel,'p',wish(p),'quote').dir='auto'
 let pad=add(panel,'canvas');pad.id='ink';pad.width=768;pad.height=384;pad.setAttribute('role','img')
 pad.setAttribute('aria-describedby','howToMark')
 note(panel,'pad').id='howToMark'
 let marks=add(panel,'div');marks.id='marks'
 let raw=saved?.raw||[],print=saved?.print||0,pointer=null,bounds,stroke,m='',index=p[4].length,prior=0
 let undo=button(marks,'undo',()=>{if(pointer!==null)return cancel();if(print)print=0;else raw.pop();preview()})
 button(marks,'clear',()=>{cancel();raw=[];print=0;preview()})
 let choices=[1,2].map(k=>button(marks,k===1?'paw':'potato',()=>{cancel();print=print===k?0:k;preview()}))
 function preview(){
  if($('#error').hasChildNodes())error()
  m=print||compress(raw)
  choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(print===j+1)))
  undo.disabled=!m
  pad.setAttribute('aria-label',m?sayMark(m):L('empty'))
  draw(pad.getContext('2d'),256,128,()=>{
   rect('#fffaf0',0,0,256,128)
   for(let y=16;y<128;y+=16)for(let x=16;x<256;x+=16)oval('#d7b582',x,y,.75)
   line('6 97H250','#e5ca9e',.9)
   if(m)mark(m,128,64,1,inks[index%5])
   else type(L('draw'),128,59,20,200,'#775530',true)
  })
 }
 function point(e){
  let x=round(K((e.clientX-bounds.left)/bounds.width)*63),y=round(K((e.clientY-bounds.top)/bounds.height)*31)
  let last=stroke[stroke.length-1]
  if(last&&x===last[0]&&y===last[1])return
  if(stroke.length===96)stroke.splice(0,96,...decode(compress([stroke]))[0])
  stroke.push([x,y])
 }
 function end(cancelled){
  if(pointer===null)return
  let k=pointer;pointer=null
  if(cancelled){raw.pop();print=prior}
  else if(stroke.length>26)raw[raw.length-1]=decode(compress([stroke]))[0]
  try{pad.releasePointerCapture(k)}catch{}
  preview()
 }
 function cancel(){end(true)}
 release=cancel
 pad.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault()},{passive:false})
 pad.onpointerdown=e=>{
  if(pointer!==null||e.button!==0||asleep||!e.isPrimary)return
  if(raw.length>=8)return error('inkLimit')
  e.preventDefault()
  error();bounds=pad.getBoundingClientRect()
  try{pad.setPointerCapture(e.pointerId)}catch{return}
  prior=print;print=0;stroke=[];pointer=e.pointerId;raw.push(stroke);point(e);preview()
 }
 function trace(e){
  if(pointer!==e.pointerId)return
  let b=pad.getBoundingClientRect()
  if(abs(b.left-bounds.left)>1||abs(b.top-bounds.top)>1||b.width!==bounds.width)return end(false)
  let outside=e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom
  if(!outside)point(e)
  if(outside||e.type==='pointerup')end(false)
  else preview()
 }
 pad.onpointermove=pad.onpointerup=trace
 pad.onlostpointercapture=pad.onpointercancel=e=>{if(pointer===e.pointerId)cancel()}
 preview()
 let form=add(panel,'form'),n=control(form,'name','input',12),r=control(form,'reason','input',32)
 if(saved){n.value=saved.name;r.value=saved.reason}
 note(form,'private')
 submit(form,'add',()=>{
  if(pointer!==null)return
  if(!m)return error('need')
  let name=read(n,true);if(name===null)return
  let why=read(r,true);if(why===null)return
  let entry=[abc[index]+id(6),m,name,why],next=[...p.slice(0,4),[...p[4],entry],null]
  if(!room(next))return error('simple')
  function commit(){
   if(!box.open||!panel.contains(form)||pointer!==null)return
   lastSigned=true;play()
   keep(next,L('inked'),index?'last':'top')
  }
  if(p[4].some(([,old,who])=>name&&who.toLowerCase()===name.toLowerCase()||typeof m==='string'&&old===m)){
   error('repeat')
   let confirm=button(row($('#error')),'another',()=>{
    if(n.value===originalName&&r.value===originalReason&&m===entry[1])commit()
   })
   const originalName=n.value,originalReason=r.value
   confirm.focus()
   return
  }
  commit()
 })
 if(draft)button(row(panel),'back',()=>{
  cancel();maker(null,{raw,print,name:n.value,reason:r.value});$('#f-request').value=draft.s;$('#f-office').value=draft.o
 },'text')
 else button(row(panel),'decline',decline,'text')
}

// A pasted second copy never has to replace the first one in the address bar.
function pasted(input){
 let s=input.value.trim()
 if(s.length>4300)throw Error()
 let u=new URL(s)
 if(u.origin!==location.origin||!/^\/(?:es\/)?petition\/you(?:\/index\.html|\/)?$/.test(u.pathname))throw Error()
 let hash=decodeURIComponent(u.hash.slice(1))
 if(/^(?:%76|v%|v2[%_])/i.test(hash)&&hash.includes('%'))hash=decodeURIComponent(hash)
 let m=hash.match(/^v2_([\w-]+)_end(?:[?&](?:utm_\w+|fbclid|gclid|igsh|igshid|twclid)=[\w.%+&=-]*)?[\s.,!?:;)\]}'"’”。，、…»›」』】）〉》،؛؟]*$/u)
 if(!m)throw Error()
 let bytes=Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))
 let p=valid(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)))
 if(G.write(p)!=='v2_'+m[1]+'_end')throw Error()
 return p
}
function join(){
 modal('join')
 let sample=current===demo
 note(panel,sample?'joinBoth':'joinHelp')
 let f=add(panel,'form'),a=sample&&control(f,'oneLink','textarea'),b=control(f,'joinLabel','textarea')
 for(let input of [a,b])if(input){input.dir='ltr';input.spellcheck=false;input.autocapitalize='none'}
 submit(f,'merge',()=>{
  try{
   let left=a?pasted(a):current,right=pasted(b),combined=joined(left,right)
   if(combined[4].length===left[4].length&&(!a||right[4].length===left[4].length))return error('same')
   if(sample)lastSigned=false
   keep(combined,L('joined'),'joined')
  }catch(e){error(['closed','other','overflow','safety','care','kind','serious'].includes(e.message)?e.message:'wrong')}
 })
}
function playRide(){
 cancelAnimationFrame(ride)
 let canvas=$('#ride')
 if(!canvas||asleep)return
 rideStart=now()
 function frame(){
  if(asleep||!canvas.isConnected)return
  let t=now()
  rideTime=calm.matches?2.1:min(2.1,rideTime+t-rideStart);rideStart=t
  draw(canvas.getContext('2d'),760,445,()=>{arrival(current,rideTime);grain(760,445)})
  if(rideTime<2.1)ride=requestAnimationFrame(frame)
 }
 frame()
}
function delivery(){
 modal('deliver',L('arrival',{office:office(current)}))
 let canvas=add(panel,'canvas')
 canvas.id='ride';canvas.width=1140;canvas.height=668
 canvas.setAttribute('role','img');canvas.setAttribute('aria-label',L('reading'))
 rideTime=0;playRide()
 let quote=add(panel,'p',wish(current),'quote');quote.dir='auto'
 let speak=button(row(panel),'read',()=>{
  if(speech){stopReading();speak.textContent=L('read');return}
  const fail=()=>{
   stopReading();speak.textContent=L('read');status.textContent=L('noVoice')
   quote.style.fontSize='2rem';quote.scrollIntoView({block:'nearest'})
  }
  try{
   let text=wish(current),first=text.match(/\p{L}/u)?.[0]||''
   let local=es?'es':'en',lang=/\p{Script=Hangul}/u.test(first)?'ko':/\p{Script=Arabic}/u.test(first)?'ar':local
   let voices=speechSynthesis.getVoices().filter(v=>v.localService&&v.lang.toLowerCase().split(/[-_]/)[0]===lang)
   if(!voices.length)return fail()
   let q=speech=new SpeechSynthesisUtterance(lang===local?L('to',{office:office(current)})+'. '+text:text)
   q.voice=voices.find(v=>v.lang===(es?'es-MX':'en-US'))||voices[0];q.lang=q.voice.lang;q.rate=.9
   q.onend=()=>{if(speech===q){speech=null;speak.textContent=L('read')}}
   q.onerror=()=>{if(speech===q)fail()}
   q.onstart=()=>{
   if(speech!==q)return
   clearTimeout(spokenTimer)
   spokenTimer=setTimeout(()=>{if(speech===q)fail()},45000)
  }
   status.textContent='';speak.textContent=L('stop')
   spokenTimer=setTimeout(()=>{if(speech===q)fail()},3200)
   speechSynthesis.speak(q)
  }catch{fail()}
 })
 speak.id='speak'
 let status=add(panel,'p','','fine');status.setAttribute('role','status')
 note(panel,'answerHelp')
 let form=add(panel,'form'),s=control(form,'choose','select')
 select(s,4,'a');add(s,'option',L('custom')).value='own'
 let div=add(form,'div'),a=control(div,'reply','textarea',60)
 div.hidden=true
 s.onchange=()=>{error();div.hidden=s.value!=='own';if(!div.hidden)a.focus()}
 submit(form,'seal',()=>{
  let value=div.hidden?+s.value:read(a)
  if(value===null)return
  let next=[...current.slice(0,5),value]
  if(size(next)>limit)return error('shortReply',60,a)
  keep(next,L('thump')+' '+L('returned')+' '+iso(reply(next)),'seal')
  sealTime=calm.matches?0:now()
  if(calm.matches)play('seal')
  else setTimeout(()=>{if(!asleep&&current===next&&sealTime)play('seal')},230)
 })
}
let sealTime=0
const fonts=Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).catch(()=>{})
function pageCanvas(){
 let a=el('canvas');a.width=1600;a.height=2120
 let ctx=a.getContext('2d')
 if(!ctx)throw Error()
 sheet(ctx,current);return a
}
function preparePrint(){
 let a=$('#print')
 if(a.hidden){a.src=pageCanvas().toDataURL('image/png');a.hidden=false}
 return a
}
addEventListener('beforeprint',()=>{if(!$('#world').hidden)try{preparePrint()}catch{}})
async function printPage(){
 let p=current
 try{
  await fonts
  if(p!==current||asleep)return
  let a=preparePrint()
  if(a.decode)await a.decode()
  if(p===current&&!asleep){shut();window.print()}
 }catch{info.textContent=L('photoFail')}
}
async function give(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 if(asleep||f!==photo&&f!==file)return
 let a=el('a')
 a.href=URL.createObjectURL(f);a.download=f.name;document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 info.textContent=L('download')
}
function updateMedia(){
 for(let b of document.querySelectorAll('[data-media]')){
  if(busy?.button===b)continue
  b.textContent=L(b.dataset.media==='film'?(file?'save':prepared?'record':'film'):(photo?'again':'picture'))
 }
}
async function picture(b){
 if(photo)return give(photo)
 let p=current
 b.disabled=true;resetShare()
 try{
  await fonts
  if(p!==current||!b.isConnected)return
  let blob=await new Promise(resolve=>pageCanvas().toBlob(resolve,'image/png'))
  if(!blob)throw Error()
  if(p===current)photo=new File([blob],L('png'),{type:'image/png'})
 }catch{if(p===current)info.textContent=L('photoFail')}
 finally{b.disabled=false;updateMedia()}
}
const spec={width:864,height:1080,fps:30,bitrate:4200000},web='video/webm;codecs=vp8,opus'
function liveFilm(p,audio,signal,progress){
 return new Promise((resolve,reject)=>{
  let ctx,source,stream,rec,frame,done=false,all=false,chunks=[]
  function finish(ok){
   if(done)return
   done=true;cancelAnimationFrame(frame);signal.removeEventListener('abort',abort)
   try{if(rec&&rec.state!=='inactive')rec.stop()}catch{}
   stream?.getTracks().forEach(t=>t.stop());G.close(ctx)
   if(ok&&chunks.length)resolve(new Blob(chunks,{type:'video/webm'}))
   else reject()
  }
  function abort(){finish(false)}
  signal.addEventListener('abort',abort,{once:true})
  try{
   ctx=new(window.AudioContext||window.webkitAudioContext)()
   let start=ctx.resume()
   start.catch(abort)
   let bus=ctx.createMediaStreamDestination(),a=el('canvas')
   source=ctx.createBufferSource();source.buffer=audio;source.connect(bus)
   a.width=spec.width;a.height=spec.height
   let g=a.getContext('2d',{alpha:false})
   movie(g,0,p);stream=a.captureStream(spec.fps);stream.addTrack(bus.stream.getAudioTracks()[0])
   rec=new MediaRecorder(stream,{mimeType:web,videoBitsPerSecond:spec.bitrate})
   rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   rec.onstop=()=>finish(all);rec.onerror=abort
   start.then(()=>{
    if(done)return
    rec.start()
    let zero=ctx.currentTime+.05;source.start(zero)
    function tick(){
     if(done)return
     try{
      if(ctx.state!=='running')return abort()
      let t=max(0,min(seconds,ctx.currentTime-zero))
      movie(g,t,p);progress(t/seconds)
      if(t>=seconds){all=true;rec.stop()}
      else frame=requestAnimationFrame(tick)
     }catch{abort()}
    }
    tick()
   }).catch(abort)
  }catch{abort()}
 })
}
async function film(b){
 if(busy)return busy.token.abort()
 if(file)return give(file)
 if(sealTime){sealTime=0;paintScroll()}
 let p=current,plan=prepared,token=new AbortController(),{signal}=token,timeout,percent=-1
 prepared=null;busy={token,button:b};resetShare();stopReading();cancelAnimationFrame(raf);raf=0
 let controls=[...document.querySelectorAll('button:enabled')].filter(a=>a!==b&&a!==$('#close'))
 controls.forEach(a=>a.disabled=true)
 function finish(){
  if(busy?.token!==token)return
  clearTimeout(timeout);busy=null;controls.forEach(a=>a.disabled=false)
  updateMedia();requestPaint()
 }
 function progress(k){
  let n=round(K(k)*100)
  if(signal.aborted||n===percent)return
  percent=n;b.textContent=L('cancel',{n})
  clearTimeout(timeout);timeout=setTimeout(()=>{if(busy?.token===token){token.abort();info.textContent=L('videoFail')}},35000)
 }
 signal.addEventListener('abort',finish,{once:true});progress(0)
 try{
  if(!plan){
   let [lib]=await Promise.all([import('/weightless/movie.js').catch(()=>null),fonts])
   if(signal.aborted)return
   let audio=null
   try{audio=score(null,'film')}catch{}
   const test=async sound=>{try{return await lib.canFilm({...spec,sound})}catch{return {ok:false}}}
   let result=await test(audio||false)
   if(signal.aborted)return
   if(!result.ok&&audio&&desk.captureStream&&window.MediaRecorder?.isTypeSupported?.(web)){
    prepared={web:true,audio};return
   }
   if(!result.ok&&audio){audio=null;result=await test(false)}
   if(signal.aborted)return
   if(!result.ok)throw Error()
   plan={lib,audio}
   if(result.how!=='fast'){prepared=plan;return}
  }
  let blob
  try{
   blob=plan.web?await liveFilm(p,plan.audio,signal,progress):
    (await plan.lib.film({...spec,seconds,signal,sound:plan.audio,onProgress:progress,draw:(g,t)=>movie(g,t,p)})).blob
   if(!blob?.size)throw Error()
  }catch(e){
   if(signal.aborted)return
   if(!plan.web&&plan.audio&&desk.captureStream&&window.MediaRecorder?.isTypeSupported?.(web)){
    prepared={web:true,audio:plan.audio};return
   }
   throw e
  }
  if(signal.aborted)return
  file=new File([blob],L(plan.web?'webm':'mp4'),{type:blob.type})
  if(!plan.audio)info.textContent=L('silent')
 }catch{if(!signal.aborted)info.textContent=L('videoFail')}
 finally{finish()}
}
function load(){
 here=location.href;clearMedia();shut();$('#bigger[open]')?.close()
 active=lastSigned=refused=false;current=demo;sealTime=0
 let bad=$('#bad');bad.replaceChildren();tell('')
 for(let q of ['#world','#copy','#end','#dock','#big','#voice'])show(q,true)
 if(location.hash||/\/you(?:\/index\.html|\/)?$/.test(location.pathname))try{
  current=valid(G.read())
 }catch(e){
  let k=e?.message
  if(['kind','serious','safety','care'].includes(k)){
   bad.append(L(k))
   if(k!=='kind')for(let a of ['say','awake']){bad.append(' ');add(bad,'a',L(a)).href=root+'/'+a+'/'}
   if(k==='care'||k==='safety'){
    quiet()
    for(let q of ['#world','#copy','#end','#dock','#big','#voice'])show(q,false)
    bad.tabIndex=-1;bad.focus();scrollTo(0,0);return
   }
  }else bad.textContent=L('bad')
 }
 let answer=reply(current)
 render(current===demo?'':answer?L('answer')+' · '+iso(answer):available()?L('latest'):L('full')+' '+L('answerHelp'),'top')
}
function navigate(){if(here!==location.href)load()}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
G.nap(()=>{
 asleep=true;release();cancelAnimationFrame(ride);cancelAnimationFrame(raf);raf=0;sealTime=0
 busy?.token.abort();quiet();stopReading()
 if($('#speak'))set('#speak',L('read'))
},()=>{
 asleep=false;navigate();layout();playRide();refreshFit()
})
calm.onchange=()=>{sealTime=0;requestPaint();playRide()}
for(let [q,k] of [['#title','title'],['#big','large'],['#voice','soundOff'],['#law','law'],['#close','close']])set(q,L(k))
link.setAttribute('aria-label',L('copy'))
load()
fonts.then(()=>{layout();playRide()})
window.PETITION={seconds:12,draw:(ctx,t)=>movie(ctx,max(0,min(12,Number(t)||0)),demo)}
})()
