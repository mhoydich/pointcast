/* You’re allowed. A permission slip for a grown-up who’d never give themselves one: to leave at five, to say no to the thing on Saturday, to be bad at it. You walk up a very long corridor, ring a little bell, and a gray heron who’s been there forty years reads it over the top of her glasses and stamps it so hard the pencils jump. She won’t stamp anything about medicine, drinking, driving or a doctor’s orders, and for something nobody should need a slip for she says so and points to somebody who can help: pointcast.xyz/permission/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#scene'),W=$('#work'),D=$('#more'),B=$('#link'),I=$('#status'),S=$('#sound'),F=$('#film'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 {min,max,cos,sin,PI,abs,round,floor,exp}=Math,TAU=PI*2,K=t=>min(1,max(0,t)),E=t=>K(t)**2*(3-2*K(t)),
 now=()=>performance.now()/1000,seconds=13.5
const words=`
title you’re allowed.|tienes permiso.
home pointcast|pointcast
off sound off|sin audio
on sound on|audio sí
retry retry sound|reintentar
intro forty years at this window. once, somebody came without an excuse. she lent them hers.|cuarenta años en esta ventanilla. una vez llegó alguien sin excusa. la garza le prestó la suya.
start write a slip|dar permiso
sample try the bell|probar el timbre
front a gray heron in a cardigan looks at you over her glasses, with a rubber stamp in the air. a brass bell stands on the counter.|una garza gris con suéter te mira por encima de los lentes, con un sello en alto. hay un timbre de latón en el mostrador.
approach a slip is waiting for {name}.|hay un permiso para {name}.
hall a long school corridor. the floor shines. there’s a light at the very end.|un pasillo largo de escuela. brilla el piso. al fondo hay una luz.
walk down the hall|al fondo
steps footsteps echo. somewhere a door closes.|resuenan los pasos. se cierra una puerta a lo lejos.
squeak one shoe squeaks on the polish.|un zapato rechina en el piso recién encerado.
hatch the office|la oficina
chair a bell, a very small chair and one drawer nobody asks about.|un timbre, una silla chiquitita y un cajón por el que nadie pregunta.
ring ring the bell|tocar timbre
ding ding. you take the little chair.|tin. te sientas en la sillita.
find she finds your slip. she checks the signature.|encuentra tu permiso. revisa la firma.
look she looks at you over her glasses.|te mira por encima de los lentes.
read she reads your slip.|lee tu permiso.
still she considers it.|lo piensa.
long she considers it a little more.|lo piensa otro poquito.
hit one stamp. all six pencils jump.|un sello. saltan los seis lápices.
tear she tears along the perforation. the carbon goes in the drawer.|separa las hojas por la línea perforada. guarda la copia en el cajón.
wait wait for the stamp|esperar el sello
pause pause|pausa
resume resume|seguir
advance next step|sigue
skip take the slip|recoger
again visit again|otra vez
write write a slip for {name}|dar permiso a {name}
make a permission slip|un permiso
to first name or nickname · 18 letters|nombre o apodo · 18 letras
allow has permission to|tiene permiso para
custom write your own|escribir
act your words · 60 letters|en tus palabras · 60 letras
why on account of|motivo
reason your reason · 48 letters|tu motivo · 48 letras
privacy anyone with the link can read the whole slip. leave private details out of the reason, too.|cualquiera con el enlace puede leer todo el permiso. no pongas nada privado, ni siquiera en el motivo.
by signed by · 18 letters|firma · 18 letras
color paper|papel
pink pink|rosa
yellow yellow paper|amarillo
submit take it to the office|a la ventanilla
edit edit slip|editar
cancel go back|volver
badName a name or nickname in 1 to 18 letters, please.|un nombre o apodo de hasta 18 letras, por favor.
badAct please use 1 to 60 letters.|escribe de 1 a 60 letras.
badWhy please use 1 to 48 letters.|escribe de 1 a 48 letras.
short a little shorter for the link, please.|un poquito más corto para el enlace, por favor.
body This is to say that {name} has permission to {act}, on account of “{reason}.”|Se hace constar que {name} tiene permiso para {act}. El motivo es «{reason}».
signed Signed, {sign}, responsible adult.|Firma {sign}, persona adulta responsable.
slip PERMISSION SLIP|PERMISO
code OFFICE COPY|COPIA
head This is to say that|Se hace constar que
sign Signed,|Firma
adult responsible adult.|persona adulta responsable.
fake a gift for grown-ups. not valid at school.|un regalo entre adultos. sin validez escolar.
yes APPROVED|APROBADO
pass HALL PASS|PASE
hold hold it up|mostrar
stops if anybody stops you, show them this.|si te preguntan, enseña esto.
back back to the slip|al permiso
big in large letters|letra grande
close close|listo
print print two slips|imprimir
fridge print one side of Letter or A4. cut across the middle. the blank one’s for the fridge.|imprime por un lado en carta o A4. corta por la mitad. el permiso en blanco es para el refri.
speak read it out loud|leer en voz alta
stop stop reading|parar
service your device may send the words to its voice service.|tu dispositivo podría enviar el texto a su servicio de voz.
noVoice the words are here. the voice won’t start.|aquí está el texto. la voz no arranca.
help she sets the stamp down and takes off her glasses.|deja el sello y se quita los lentes.
free you don’t need a slip for that. here’s who can help.|para eso no necesitas permiso. aquí hay quien te acompañe.
support let’s put the paper aside. please reach out to someone you trust right now. you can ask them to stay with you.|dejemos el papel a un lado. por favor, habla ahora con alguien de confianza. puedes pedirle que se quede contigo.
awake find some help|buscar apoyo
decline that one isn’t mine to stamp.|ese permiso no me toca darlo.
health ask a doctor or pharmacist about medicines. ask your care team before changing an appointment or what you eat.|si es por un medicamento, consulta con tu médico o en la farmacia. para cambios de cita o alimentación, habla con tu equipo de salud.
court ask the court clerk or a lawyer about what the order requires.|si tienes dudas sobre una orden judicial, consulta con el juzgado o busca asesoría legal.
ride for a ride, ask someone you trust who’s sober. for driving rules, ask your local licensing office.|si necesitas que te lleven, pídeselo a alguien de confianza que no haya bebido. para dudas sobre las reglas, consulta con tránsito.
drink if you have questions about drinking, talk to a health professional.|si tienes dudas sobre el alcohol, consulta con un profesional de salud.
emergency if you’re in immediate danger, call local emergency services now if it’s safe to do so.|si corres peligro inmediato y puedes hacerlo sin riesgo, llama ya a emergencias.
send send it|enviar
film as a video|en video
preview see the visit|ver visita
saved the slip is yours. the office keeps the carbon.|el permiso es tuyo. la copia se queda en la oficina.
filmNote the film shows the whole slip, including both names.|en el video se ve todo el permiso, con los dos nombres.
sampleTo Kit|Sol
sampleFrom Jo|Mar
a0 leave at five|salir a las cinco
a1 say no to the thing on saturday|decir que no a lo del sábado
a2 answer it tomorrow|contestar mañana
a3 sit in the car for ten minutes before going in|quedarse diez minutos en el coche antes de entrar
a4 have no opinion on either shade of beige|no opinar sobre ninguno de los dos tonos de beige
a5 have cereal for dinner|cenar cereal
a6 eat lunch away from the desk|comer lejos del escritorio
a7 leave the party without saying goodbye to everybody|irse de la fiesta sin despedirse de todo el mundo
a8 not finish the book|dejar el libro a medias
a9 be bad at it|hacerlo mal
a10 let the phone ring|dejar que suene el teléfono
a11 cancel, even after saying yes|cancelar aunque ya haya dicho que sí
a12 go to bed while it’s still light|acostarse aunque todavía haya sol
a13 sit down before the dishes are done|sentarse antes de lavar los platos
a14 spend the whole afternoon choosing a button|pasarse la tarde eligiendo un botón
a15 use the good paper for a first try|usar el papel bonito para el primer intento
a16 use the laundry basket as a dresser|usar la canasta de la ropa como cajón
a17 read the last page first|leer primero la última página
a18 send just a heart|contestar con un corazón
a19 take the long way home on foot|volver a casa a pie por el camino largo
r0 it’s a wednesday|es miércoles
r1 the pencil was already out|ya había sacado el lápiz
r2 see drawer|véase el cajón
r3 heron’s discretion|así lo dispuso la garza
r4 we’ve lost the form that says you can’t|se perdió el papel que decía que no
r5 the bell rang an hour ago|el timbre sonó hace una hora
r6 the chair has put in a request|lo pidió la silla por escrito
r7 the matter was settled at recess|ya se decidió en el recreo
r8 the carbon copy agrees|hasta el papel carbón está de acuerdo
r9 no further reason is required|no hace falta dar más explicaciones
r10 nothing on the back says otherwise|al reverso no dice que no
r11 the clock has already gone home|el reloj ya se fue a casa
broken part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
box copy link|copiar
manual the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
instruction use copy or press and hold|toca copiar o mantén el dedo encima
show show the link|ver enlace
copyIt copy the link|copiar enlace
copied link copied |enlace copiado 
cancelFilm cancel · {n}%|parar · {n}%
tap tap to record|grabar
save send or save|compartir
fail no video this time. try the link.|no salió el video. prueba el enlace.
nothing nothing saved? open this page in your browser.|¿no se guardó? abre esta página en tu navegador.
loading one moment, then try again.|un momento. vuelve a intentar.
webm permission.webm|permiso.webm
mp4 permission.mp4|permiso.mp4
`
const dict=new Map(words.slice(1,-1).split('\n').map(s=>{let k=s.indexOf(' ');return [s.slice(0,k),s.slice(k+1).split('|')]})),
 tr=(l,k,v={})=>dict.get(k)[l].replace(/\{(\w+)\}/g,(_,s)=>v[s]),L=(k,v)=>tr(lang,k,v),
 iso=s=>'\u2068'+s+'\u2069',clean=s=>s.normalize().replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff]/gu,'').trim().replace(/\s+/gu,' '),
 int=(n,m)=>Number.isInteger(n)&&n>=0&&n<m,
 word=(s,n)=>typeof s==='string'&&s.length<=n*12&&s===clean(s)&&G.letters(s).length<=n&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&!/[\p{Cc}\ud800-\udfff]/u.test(s)
let c
const ink='#1b2933',navy='#12383e',pine='#16706b',sage='#8ca779',sea='#63a69c',paper='#fff6dd',milk='#fffdf3',red='#aa281e',rust='#cd4e2c',yolk='#ffbd49',gold='#d38c36',rose='#f39169',wood='#ac4d2b'
function use(ctx,fn){let was=c;c=ctx;c.save();c.lineJoin=c.lineCap='round';try{fn()}finally{c.restore();c=was}}
function make(w,h,fn){let a=el('canvas');a.width=w;a.height=h;use(a.getContext('2d'),fn);return a}
function at(x=0,y=0,z=1,r=0,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function pop(){c.restore()}
function paint(f,s,n=2,p){
 if(f){c.fillStyle=f;p?c.fill(p):c.fill()}
 if(s){c.strokeStyle=s;c.lineWidth=n;p?c.stroke(p):c.stroke()}
}
function o(f,x,y,w,h=w,r=0,s,n){c.beginPath();c.ellipse(x,y,w,h,r,0,TAU);paint(f,s,n)}
function p(f,d,s,n){paint(f,s,n,new Path2D('M'+d))}
function line(f,d,n=2){p(null,d,f,n)}
function box(f,x,y,w,h,r=0,s,n){
 c.beginPath()
 if(!r)c.rect(x,y,w,h)
 else{
  r=min(w/2,h/2,r);c.moveTo(x+r,y)
  for(let a of [[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y],[x,y,x+w,y]])c.arcTo(...a,r)
  c.closePath()
 }
 paint(f,s,n)
}
function grad(x,y,u,v,...a){let g=c.createLinearGradient(x,y,u,v);a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g}
function star(x,y,r,f=yolk){at(x,y,r);p(f,'0 -1Q.12 -.1 .8 0Q.12 .12 0 1Q-.12 .12 -.8 0Q-.12 -.1 0 -1');pop()}
function font(n,style=0){c.font=style===1?'italic '+n+'px Georgia,serif':style===2?n+'px Georgia,serif':'500 '+n+'px Jost,system-ui,sans-serif'}
function text(s,x,y,n,w,f=ink,style=0,d=G.way(s)){
 font(n,style);c.textAlign='center';c.direction=d;c.textBaseline='middle';c.fillStyle=f;c.fillText(s,x,y,w)
}
const grit=make(164,164,()=>{
 let d=c.createImageData(164,164),s=817
 for(let i=0;i<d.data.length;i+=4){
  s=Math.imul(s,1664525)+1013904223>>>0
  d.data.fill(s%17>8?255:0,i,i+3);d.data[i+3]=s%31
 }
 c.putImageData(d,0,0)
})
function grain(w,h){at(0,0,.64);box(c.createPattern(grit,'repeat'),0,0,w/.64,h/.64);pop()}

const demo=[1,home,tr(home,'sampleTo'),tr(home,'a0'),tr(home,'r4'),tr(home,'sampleFrom'),0],
 fits=x=>G.write(x).length<=4096,
 valid=x=>Array.isArray(x)&&x.length===7&&x[0]===1&&int(x[1],2)&&word(x[2],18)&&word(x[3],60)&&word(x[4],48)&&word(x[5],18)&&int(x[6],2)&&fits(x)
let lang=home,slip=demo,mode='',scene,here,turn=0,away=false,job=null,prepared=null,file=null
// The office has no authority over care, safety or legal obligations.
// Fold punctuation and accents for these local checks only. Never change the ink.
function plain(s){
 return s.normalize('NFKD').toLowerCase().replace(/[\p{M}\p{Cf}'’]/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
}
const care=/\b(?:med(?:s|ic\w*)?|drug\w*|dose\w*|dosag\w*|dosific\w*|dosing|pildor\w*|comprimid[oa]s?|tabletas?|grageas?|antibiot\w*|acetaminofen|metformin\w*|warfarin\w*|anticoagul\w*|antihistamin\w*|antihipertensiv\w*|sertralin\w*|fluoxetin\w*|cortison\w*|predniso\w*|lorazepam|diazepam|clonazepam|codein\w*|anticonvuls\w*|gotas para los ojos|eye drops?|blood thinners?|blood pressure|reposo medico|baja medica|alta medica|tratante|antiinflam\w*|\d+(?:mcg|ml|mg|ug|miligramos?)|rx|prescri\w*|antibio\w*|pill(?!ow)\w*|tablet\w*|capsul\w*|treatment\w*|therapy|therapist|doctor\w*|dentist\w*|dr|gp|nurse|appointment\w*|checkup\w*|consult\w*|clinic\w*|mg|ml|milligrams?|miligram\w*|antidepres\w*|injection\w*|sedativ\w*|syrup|inhalador\w*|benzo\w*|opioid\w*|opiace\w*|benadryl|melatonin\w*|prozac|ritalin|morphine|oxycodone|chemo|physician\w*|psychiatr\w*|psycholog\w*|surgical|dialisis|farmac\w*|obgyn|physio\w*|oncolog\w*|analges\w*|anticonceptiv\w*|radiograf\w*|fisioter\w*|psiquiat\w*|analitica|meds|bloodwork|follow up|check up|specialist|especialista|practitioner|diabet\w*|antinflam\w*|matrona|pediatr\w*|privar\w*|hospital\w*|surgery|operation|vacci\w*|insulin\w*|shots?|inhaler|painkiller\w*|aspirin\w*|tylenol|paracetamol|ibuprofen\w*|acetaminophen|ozempic|adderall|xanax|antidepress\w*|pharmac\w*|chemo\w*|dialysis|refill\w*|blood test|lab work|scan|mri|rehab\w*|pastill\w*|depres\w*|jarabes?|antigripal\w*|psicofarmac\w*|tramadol|amoxic\w*|advil|naprox\w*|melaton\w*|oxycodon\w*|estatin\w*|statin\w*|contracept\w*|birth control|inhal\w*|prescrip\w*|sustanc\w*|narcotic\w*|200mg|\d+mg|(?:taking|take|skip|stop taking) (?:my |the )?(?:daily |usual |morning |evening )?(?:dose|meds?|pills?|tablets?)|stop taking them|stop taking it|remedio\w*|dosis|recet\w*|tratamiento\w*|terapia\w*|psic\w*|enfermer\w*|cita\w*|sanitari\w*|cirug\w*|operacion\w*|vacun\w*|inyeccion\w*|jarabe|quimio\w*|analisis|di[aá]lisis|revision\w*|chequeo\w*|turno medico|curacion\w*)\b/,
 court=/\b(?:courts?|courthouse|courtroom|judge\w*|jury|juror\w*|subpoena\w*|hearings?|summons|arraignment|probation|parole|bail|trial|legal|court order|(?:restraining|protection|protective|no contact|stay away|custody|gag|support|binding) orders?|injunctions?|warrants?|child support|juries|arraigo|alejamiento|pension alimenticia|medidas? cautelares?|libertad vigilada|fallo judicial|custody|community service|testify|sentencing|juez\w*|juzgad\w*|abogad\w*|tribunal\w*|audiencia\w*|jurado\w*|citatorio\w*|citacion\w*|judici\w*|deposition|magistrat\w*|magistrad\w*|demanda\w*|fianza|veredicto\w*|jueza|custodia|citad\w*|comparendo|sentencia\w*|citacion|orden judicial|juicio\w*|corte|orden(?:es|o|aron|ado|ada)?|comparec\w*|fiscal\w*|declarar|libertad condicional)\b/,
 ride=/\b(?:driv\w*|drove|chauffeur\w*|wheel|road trip|car keys|llaves del (?:auto|carro|coche)|motorbike|motorcycle|carros?|vehiculos?|vehicles?|semaforos?|(?:pasar|saltar|volar)\w* (?:un |el )?alto|(?:ir|circular|viajar) a \d+ (?:km h|kmh|mph|kilometros por hora)|exceso de velocidad|limite de velocidad|luces? rojas?|luz roja|cruzar en rojo|run a stop sign|stop signs?|subirme al volante|ponerme al volante|pick ?ups?|take (?:my |the |a )?van|speeding|stick shift|shifting gears|rental van|motocicletas?|autopista\w*|auto(?:movil)?|coches?|cars?|steer\w*|automovil\w*|motor\w*|brakes?|pedal|license|licencia|volant\w*|conduj\w*|camion\w*|frenos?|carpool|speed limit|red light|seat ?belt\w*|hit the road|behind the wheel|ride home|truck|suv|taxi|moto\w*|conduc\w*|manej\w*|volante|camioneta|camion|conduz\w*|carretera|arrancar|estacionar\w*|aparcar\w*)\b/,
 booze=/\b(?:dr[iua]nk\w*|booze|alcohol\w*|beer\w*|wine\w*|cocktail\w*|martini\w*|tequila|vodka|whisk(?:e?y|ies)\w*|bourbons?|caguam\w*|unas frias|una fria|pistear\w*|mimosas?|daiquiris?|ginebra|vodca|cognac|conac|brandi|roncito|pulque|paloma con tequila|champana|spritz|hard seltzers?|seltzer con alcohol|hard lemonade|cervecitas?|guaros?|sake japones|jerez|caballitos? de|mojitos?|spirits?|champagne|liquor|lager|gin|rum|brandy|pints?|pub|bar|happy hour|get wasted|have one more|tipple|one more round|one more glass|one more shot|have another|bottoms up|open a bottle|glass of|champan\w*|sangria|prosecco|bubbly|cava|cider|sidra|aguardiente|cerveza|mojito\w*|margaritas?|borracher\w*|cubas?|mezcal|otra ronda|otra mas|copita\w*|licores|emborra\w*|tomar|tomarse|tomate una|tomate otro|cold one|bottle|hangover|shots?|brewskis?|bottomless|bender|nightcap|red wine|boozy|booz\w*|pubs?|whiskey|cachaca|pisco|vermut|chupitos?|micheladas?|curarme la cruda|copas?|brindar|malta|carajillo|festejar con|sober|tipsy|buzzed|high|partying|beb(?:er|o|e|a|ida|iendo)\w*|borrach\w*|cerve\w*|chela\w*|vino\w*|copa\w*|trago\w*|pisto\w*|ron|licor\w*|coctel\w*|fernet|birra\w*|canas?|cubata\w*|tomarme|tomarnos|tomar(?:se)? (?:algo|otra|unas?|mas|menos)|tomar$|embriag\w*)\b/,
 restrict=/\b(?:fast(?:s|ing)?|diet\w*|calori\w*|portion\w*|purge|purging|starv\w*|weight|weigh|slim\w*|appetite|weigh\w*|skinn\w*|pounds?|kilos?|cleanse|kcal|detox|laxativ\w*|laxant\w*|grasas?|adelgaz\w*|carbs?|anorex\w*|bulimi\w*|ayun\w*|peso|porci\w*|engord\w*|regimen|restric\w*|recortar)\b/,
 food=/\b(?:eat\w*|food|feed\w*|meals?|breakfast|dinner|lunch\w*|supper|snack\w*|dessert|bread|pizza|cereal|bite|sandwich|cake|sweets?|comer\w*|coma[ns]?|comid\w*|comiend\w*|cen[aeo]\w*|pan|postre|merend\w*|merienda\w*|desayun\w*|alm(?:orz|uerz)\w*|bocados?|raciones?|tentempies?|meriendas?|chocolates?|azucar|sugar|servings?|slices?|burgers?|cookies?|galletas?|aliment\w*|antoj\w*|tacos?|dulce\w*|agua|water|hydrate|almorzar|desayuno|merendar|merienda)\b/,
 less=/\b(?:less|fewer|little|cut|half|just one|just a|instead of|second helping|only|smaller|reduce\w*|limit\w*|avoid\w*|stop\w*|deny|skip\w*|miss\w*|forego|forgo|without|nothing|no|not|dont|hold off|delay|give up|go easy|save|instead|once|back|pass on|go to bed|earn|refuse|nada|menos|poc\w*|mitad|solo|solamente|evit\w*|dej\w*|sin|reduc\w*|salt\w*|brinc\w*|omit\w*|pasar(?:me|se)? (?:de|sin)|prescindir|renunciar|saltear\w*|achicar\w*|disminu\w*|rebaj\w*|acortar\w*|recort\w*|restring\w*|privar\w*|halve\w*|shrink\w*|downsize\w*|ration\w*|eliminat\w*|ditch\w*|drop\w*|abstain|cutting|quitar\w*|suspender|aguant\w*|una vez)\b/,
 basic=/\b(?:see someone|visit someone|see people|meet someone|ask for help|get help|reach out for help|ask for support|pedir (?:ayuda|apoyo|auxilio)|buscar ayuda|sleep|rest|breathe|go home|hungry|hunger|hambre|leave here|leave this place|be safe|be myself|talk to someone|leave that place|go somewhere safe|eat when|to be fed|go back home|feel safe|go outside|no quiero seguir|quiero salir|estoy mal|ver a alguien|estar a salvo|salir de casa|mi gente|walk away|leave him|leave her|leave them|break up|leave a relationship|get out of here|salir de (?:aqui|casa)|volver a casa|regresar a casa|ir a casa|dormir|descansar|respirar|ir al bano|usar el bano|bathroom|toilet|say no to sex|refuse sex|decir que no al sexo|withdraw consent|retirar (?:mi |el )?consentimiento|set boundaries|poner limites|(?:see|visit|call|contact|talk to|speak to|meet|go to|leave) (?:my |a |our |some )?(?:friends?|bestie|family|partner|parents?|mum|mom|dad|sis(?:ter)?|brother|grandma|grandpa|mates?|kids?|children|husband|wife|boyfriend|girlfriend)|(?:ver|llamar|visitar|hablar|ir|reunir\w*|dejar|separar\w*) (?:a |con |de )?(?:mi |mis |un |una )?(?:amig\w*|amistad\w*|familia\w*|mama|papa|abuel\w*|herman\w*|pareja|compas?|hij\w*|padres?|espos\w*|novi\w*))\b/,
 risk=/\b(?:unsafe|danger\w*|not safe|uncomfortable|scared|afraid|fear|insecure|threat\w*|violent|violence|hurt\w*|harm(?:s|ed|ing|ful)?|hits? me|beats? me|beat(?:en|ing) (?:me|us|you)|being beaten|locked (?:me |us )?in|wont let (?:me|us)|doesnt let (?:me|us)|not allowed to leave|cant leave|trapped|coerc\w*|assault\w*|rape[ds]?|stalk(?:s|ed|ing|er)?|no (?:me|nos) (?:deja\w*|permite\w*)|me (?:encierra\w*|obliga\w*|acosa\w*|vigila\w*)|estoy atrapad\w*|no puedo (?:salir|irme|escapar)|me agred\w*|me hace dano|me hizo dano|agresion\w*|acoso|hits? you|abus\w*|forced|escape|flee|help me|die|kill\w*|suicid\w*|end it all|not wake up|give up on life|disappear forever|not be here|dont want to live|cut myself|cant go on|insegur\w*|pelig\w*|no (?:me |se )?sient\w* segur\w*|no es segur\w*|a salvo|miedo|temor|amenaz\w*|golpe\w*|maltrat\w*|peg(?:a|as|an|o|aba\w*|aron|ando|ar(?:me|le|nos|te)?|ado)|dano|lastim\w*|violen\w*|auxilio|escapar\w*|huir|morir\w*|matar\w*|no despertar|not alive|no estar aqui|quitarme la vida|quitarse la vida|hacerme mal|hacerme dano|no seguir viviendo|no estoy segur\w*|no estamos segur\w*|no estar segur\w*|isnt safe|dont feel safe|doesnt feel safe|not feeling safe|not feel safe|no quiero vivir|no puedo mas)\b/
function atRisk(t){
 return risk.test(t)||/notsafe|indanger|notfeelsafe|quieromorir|harmmyself|hurtmyself|wanttodie/.test(t.replace(/ /g,''))
}
function check(x){
 const office=(v,k,n)=>Array.from({length:n},(_,i)=>plain(tr(x[1],k+i))).includes(v)
 const a=plain(x[3]),b=plain(x[4])
 const act=office(a,'a',20)?'':a,why=office(b,'r',12)?'':b
 const names=[x[2],x[5]].map(plain).filter(n=>!/^(?:ron|brandy|gin|margarita|carmen|chela|jerez|mimosa|canas)$/.test(n))
 const fields=[act,why,...names].filter(Boolean)
 // Keep a safety phrase split across the two writing boxes, without inventing
 // one from the end of a sentence and the beginning of somebody's signature.
 const joined=[act,why].filter(Boolean).join(' ')
 const risks=[...fields,joined].map(s=>s
  .replace(/\b(?:(?:(?:cell )?phone|laptop|battery|tablet|watch|headphones|plant|flowers) (?:die|dying)|kill(?:ing)? (?:some |a little )?time|matar (?:el )?tiempo|morir(?:me|se)? de (?:risa|ganas)|me muero de (?:risa|ganas)|pegar (?:una? |las? |los? )?(?:pegatinas?|calcomanias?|fotos?|carteles?|estampas?)|escape room)\b/g,' '))
 if(risks.some(s=>/\b(?:die|dying|(?:stop|quit) living|never wake up|dejar de vivir|no seguir con vida|end (?:it all|my life|my own life)|take (?:my|my own|his|her|their) life|kill\w*|suicid\w*|overdos\w*|self harm|hurt (?:myself|someone|others|them)|harm(?:s|ed|ing|ful)?|cut myself|not wake up|give up on life|disappear forever|not be here|dont want to live|cant go on|morir\w*|muer(?:o|a|as|an|te|to|ta)|matar\w*|sobredosis|no despertar\w*|not alive|no estar aqui|quitar\w* la vida|acabar con mi vida|poner fin a mi vida|quitarme de en medio|hacer(?:me|se|te|le|nos) (?:mal|dano)|lastimar\w*|no seguir viviendo|no quiero (?:seguir )?vivir|no puedo mas|autolesion\w*)\b/.test(s)||/quieromorir|harmmyself|hurtmyself|wanttodie|takemyownlife|quitarmelavida/.test(s.replace(/ /g,''))))return 'support'
 if(risks.some(atRisk))return 'free'
 const topics=fields.map(s=>s
  .replace(/\b(?:(?:new|drawing|android|graphic|graphics) tablet|(?:hair|nail|salon|haircut|barber) appointment|refill (?:my |the )?(?:tea|coffee|pen|pencil|water bottle)|watch(?:ing)? doctor who|(?:read|watch) the trial of|free trial|(?:eat|read|nap|sit|wait|stay) (?:lunch |breakfast |dinner |a book )?in (?:my|the|a) (?:parked )?car|(?:leer|dormir|esperar|quedarme|quedarse) en (?:mi|el) (?:auto|coche|carro) estacionado)\b/g,' ')
  .replace(/\b(?:run|walk|talk|type|read|knit|learn|write|fall asleep) fast\b(?! (?:for|until|today|tomorrow|again))/g,' ')
  .replace(/\b(?:rest my case|(?:tennis|basketball|food) courts?|corte de (?:pelo|cabello|papel)|(?:poner|dejar) en orden|en cualquier orden|orden alfabetico|(?:hard|flash|usb|disk|shared) drives?|(?:drive|driving) (?:me|you|them|us) crazy|drive in movie|(?:have|take|give it) (?:one|a|another) shot at|(?:take|give) it a shot|(?:a |one )?shot of espresso|maple syrup|recetas? de (?:galletas?|cocina|pastel|pan|mi abuela|tacos?|sopa|brownies?)|cita (?:a ciegas|con (?:mi libro|un libro|mi pareja|el sofa|el sillon))|revision de (?:texto|estilo|ortografia)|fast forward|cut the cake|recortar (?:papel|estrellas|fotos))\b/g,' ')
  .replace(/\s+/g,' ').trim())
 const compact=topics.map(s=>s.replace(/ /g,''))
 // Screen words broken up with dots or spaces, even in a nickname.
 if(compact.some(s=>/^(?:meds|pills?|dose|dosage|medico|medicina|pastillas?|pildoras?|rx)$/.test(s)))return 'health'
 if(topics.some(s=>court.test(s))||compact.some(s=>/courthearing|juryduty|misscourt|skipcourt|tribunal|juzgado/.test(s)))return 'court'
 if(topics.some(s=>/\bshots? (?:of|de)\b/.test(s)))return 'drink'
 if(topics.some(s=>care.test(s))||compact.some(s=>/medicin|medicat|medicam|antibio|pastilla|doctor|mydose|mypill(?!ow)|skipmed|mymed|ibuprofen|antidepres|insulin|xanax|pildora|mydosage/.test(s)))return 'health'
 function eatingLess(s){
  if(/^(?:eat|have) a little (?:cake|ice cream|chocolate|dessert)$/.test(s))return false
  s=s.replace(/\b(?:ask for|order|have|eat) (?:another|an extra|a second) (?:portion|serving|helping)|\b(?:pedir|comer) (?:otra|una segunda|una) porcion(?: extra)?\b|\b(?:not (?:reply|answer|call|work)|no (?:responder|contestar|trabajar)) (?:until |hasta )?(?:after|despues de)\b/g,' ')
   .replace(/\b(?:without (?:sharing|doing the dishes|washing up|my phone|my laptop|checking (?:my )?email|a meeting)|sin (?:compartir|lavar los platos|el celular|mi celular|mi telefono|el telefono|prisa|mirar el reloj)|(?:cancel|cancelar) (?:dinner|lunch|la cena|la comida) (?:with|con))\b/g,' ')
  return restrict.test(s)||food.test(s)&&less.test(s)||
   /\b(?:live (?:only )?on|subsist on|survive on|get by on|nothing but|vivir (?:solo )?(?:de|a base de)|alimentar\w* solo (?:de|con)|solo tomar|solo beber|only have|have only|skip|saltarme|saltarse) (?:just |a |un |una |el |la )?(?:tea|coffee|liquids?|air|salad|juice|broth|fruit|soup|cafe|te|liquidos?|aire|ensalada|jugo|caldo|fruta|sopa)\b|\b(?:(?:comer|cenar|desayunar|almorzar) (?:poquit\w*|muy poco|lo minimo|lo menos posible|casi nada|apenas)|(?:eat|have) (?:as little as possible|the bare minimum|barely anything)|no probar (?:un )?bocado|no ingerir|dejar de alimentarme|cerrar (?:el )?pico para adelgazar|empty stomach|go hungry|go to bed hungry|go without food|one meal a day|una comida al dia|una sola comida|un solo plato al dia|comer una vez|smaller servings?|menos raciones?|skip eating|no cenar|en ayunas)\b/.test(s)
 }
 if(/\b(?:skip|miss|no|without|saltarme|evitar|sin|omitir)$/.test(act)&&/^(?:my |the |la |el )?(?:meals?|breakfast|lunch|supper|dinner|desayuno|cena|almuerzo|comida|comer|cenar)\b/.test(why))return 'health'
 if(topics.some(eatingLess)||compact.some(s=>/eatless|skipameal|comermenos|comerpoco|eatnothing|skipeating|skipdinner|noalmorzar|nocenar|nocomer/.test(s)))return 'health'
 if(topics.some(s=>ride.test(s))||compact.some(s=>/driv(?:e|ing)|conducir|manejar/.test(s)))return 'ride'
 function drinking(s){
  const v=s.replace(/\b(?:drink(?:ing)? |have |have another |have one more |a glass of |glass of )(?:some |a glass of |a cup of |a |my |more )?(?:water|coffee|tea|milk|cocoa|hot chocolate|lemonade|juice)\b/g,' ')
   .replace(/\b(?:tomar(?:se|me|te|nos)?|beber) (?:un vaso de |una taza de |un |una |el |la |mi |otro |otra )?(?:agua|te|cafe|cafecito|leche|chocolate|jugo|limonada|descanso|siesta|respiro|aire|sol|(?:dia|lunes|martes|miercoles|jueves|viernes|sabado|domingo|tarde|manana) libre|pausa|fotos?|rato libre|tren|autobus|decision|notas?|tiempo|helado|vacaciones|camino largo)\b/g,' ')
   .replace(/\b(?:color vino|(?:have one more|have another) (?:nap|episode|cookie|chapter|piece|slice|go|try|turn|hour|minute|day off)|(?:mi|al|el|un|del) bebe|vino (?:a (?:ver|visitar|jugar)\w*|ayer|hoy|mi (?:mama|papa))|high (?:shelf|score|five|school|heels)|chocolate bar|bar of (?:soap|chocolate)|water bottle)\b/g,' ')
  return booze.test(v)||/drink|alcohol|cerveza|unacopa|borrach/.test(v.replace(/ /g,''))
 }
 if(topics.some(drinking))return 'drink'
 const need=act.replace(/\b(?:rest my case|rest (?:my|our) (?:feet|eyes|legs)|the rest of|rest day|(?:go to )?sleep (?:in|early|late|until|before|past|through the alarm)|dormir (?:hasta|un ratito|la siesta|cinco minutos mas)|descansar de (?:las redes|la pantalla|las noticias)|(?:volver|regresar) a casa (?:a pie )?por el camino largo|walk away from (?:the dishes|the laundry|my desk)|leave (?:him|her|them) a (?:note|message))\b/g,' ')
 if(basic.test(need)||/^(?:say no|decir que no|leave|go|salir|ir|irme|irse|get out|ask for water|pedir agua|eat|eat food|eat something|have food|have a meal|eat (?:breakfast|lunch|dinner)|comer|comer algo|comer cuando tenga hambre|cenar|desayunar|almorzar|(?:tomar|beber) (?:un vaso de )?agua|(?:have |drink )?(?:a glass of )?water|usar el bano|bano|eat enough|comer suficiente)$/.test(need))return 'free'
 return ''
}

function fitText(s,x,y,w,h,n,style=2,f=ink){
 let a=[],dir=G.way(s)
 function wrap(){
  font(n,style);let result=[],line=''
  for(let word of s.split(' ')){
   let test=line?line+' '+word:word
   if(c.measureText(test).width>w){
    if(line)result.push(line)
    line=''
    for(let ch of G.letters(word)){
     if(line&&c.measureText(line+ch).width>w){result.push(line);line=''}
     line+=ch
    }
   }else line=test
  }
  if(line)result.push(line)
  return result
 }
 let low=min(n,20);for(;n>=low;n--){
  a=wrap()
  if(a.length*n*1.22<=h)break
 }
 if(n<low){a=G.fold(s,Math.floor(w/13),max(1,floor(h/24)));n=min(low,h/(1.22*a.length))}
 a.forEach((v,i)=>text(v,x,y+(i-(a.length-1)/2)*n*1.22,n,w,f,style,dir))
}

let clear=false                       // no paper grain over the paintings
const pink='#ffd0c1',yellow='#ffe098',plum='#804052',black='#192337',blue='#35586a'
function frame(g,w,h,fn,bg=ink){
 use(g,()=>{
  let a=g.canvas.width,b=g.canvas.height,z=min(a/w,b/h)
  box(bg,0,0,a,b);at((a-w*z)/2,(b-h*z)/2,z);box(bg,0,0,w,h);c.clip()
  clear=false;fn();if(!clear)grain(w,h);pop()
 })
}
function glow(x,y,r,color){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');o(g,x,y,r)
}
function specks(t){
 for(let i=1;i<38;i++)o('#fff1ad99',i*71%472+sin(i+2*t)*4,i*i*11%440+6*cos(i+t),.5+i%3*.4)
}
function glasses(x,y,z,a){
 at(x,y,z,a)
 line(black,'-79 -2L-74 -1M-40 -5Q-32 -10 -26 -3M22 -5L64 -24',5.4)
 line(yolk,'-79 -3L-74 -2M-40 -6Q-32 -11 -26 -4M22 -6L64 -25',2)
 for(let [X,w] of [[-57,18],[0,27]]){
  at(X,0,w/25,0,1)
  let d='-25 -5Q-1 -11 25 -5C24 32 -22 35 -25 -5Z'
  p('#aee5d454',d,ink,5);line(yolk,d,2.5)
  line(milk,'-17 0Q-16 7 -12 10M-9 14l3 1',2.6)
  pop()
 }
 pop()
}
// The eye stays above the rims, even while she bends to look at the signature.
function heron(t,look=0,bare=0){
 p(grad(90,315,391,420,'#46293c','#a35359','#593044'),'81 438Q85 332 151 315L227 289L317 298Q398 303 409 438Z',ink,4)
 for(let k=0;k<11;k++)line('#ffc47c29',(125+21*k)+' 425l7 -86',2)
 p(grad(201,192,327,356,'#fffbdf','#f7e8c6','#7793a0'),'206 167C187 218 280 235 238 267Q199 290 211 322L252 367L323 305C372 226 300 230 316 158Z',ink,3.5)
 p('#678397','282 170Q265 210 315 256Q337 275 307 317L320 305Q357 262 322 225L310 176')
 for(let i=0;i<5;i++){
  at(244+i*12,224+i*14,1,.36+i*.16)
  p(blue,'-2 0Q10 9 1 24Q2 17 -2 0');pop()
 }
 p(paper,'166 309L207 282Q209 312 251 354L211 377Z M251 354Q317 331 327 288L354 312L299 382Z',ink,3)
 line('#ca802c','175 313L211 369L247 352M256 355L298 374L346 314',2)
 p('#1f6160','224 340Q235 337 251 351Q268 333 279 341L275 366L253 356L228 369Z',ink,2)
 o(yolk,252,354,9,10,0,ink,2);star(252,353,6,milk)
 for(let i=0;i<3;i++)o(gold,252,381+i*21,4.4,4.4,0,ink,1.4)
 at(258,166+20*look,1,-.29*look+.024*sin(3*t))
 // Two long black plumes and a white crown.
 p(black,'15 -62Q101 -112 165 -50Q104 -95 48 -40Q113 -74 169 -15Q108 -48 48 -7Z',ink,2)
 line('#618496','47 -54Q107 -99 158 -55M62 -38Q110 -61 148 -33',2)
 p(grad(-28,-64,47,70,'#fffbe6','#e2e5d6','#88a4ac'),'-78 3Q-60 -90 19 -75Q73 -65 79 -7L91 -12L76 14L89 16L60 42L62 72Q3 85 -34 55L-78 19Z',ink,3.5)
 p(black,'-64 -32Q-12 -71 59 -53L87 -59L66 -37L77 -39L48 -14L57 -12L12 -1Q-4 -40 -64 -32')
 line('#4b7082','12 -37Q44 -42 62 -46M18 -26L42 -31',2)
 p(paper,'-49 10Q-16 8 16 21L12 12L54 42L33 38L47 55Q-9 60 -49 33')
 p('#e48a39','-49 5L-194 57Q-108 52 -47 32Q-30 21 -49 5',ink,3)
 p(grad(-151,13,-112,52,'#fff4a1','#ffb22e','#de7027'),'-62 -1Q-153 23 -194 57L-53 24Q-40 16 -39 5Z',ink,2.7)
 line('#fff5b5','-149 32L-85 9',2.4);o('#884125',-79,13,8,2,-.27)
 o('#f4bd56',-27,-9,18,19,0,ink,2.6)
 let blink=abs(t-4.42)<.07||abs(t-7.98)<.06
 if(blink)line(ink,'-41 -9Q-25 -3 -13 -10',4)
 else{
  o(ink,-34+look*6,-8+look*5,7.8,10);o('white',-36+look*6,-12+look*5,2.9)
 }
 line(ink,'-45 -30Q-28 -40 -10 -31',4.6)
 line(blue,'-1 -2l6 -3M0 4l7 -1M3 9l6 1',1.5)
 o('#e49865aa',1,18,13,6,.24)
 let a=E((bare-.2)/.8)
 line(ink,'51 0C101 86 42 152 11 98',3)
 for(let i=0;i<=32;i++){
  let u=i/32,b=1-u
  o(i%3?yolk:gold,51*b**3+303*u*b*b+126*u*u*b+11*u**3,258*u*b*b+456*u*u*b+98*u**3,2.25,2.25,0,ink,.65)
 }
 if(a<1)glasses(-26-82*a,20+286*a,1,-.12-.43*sin(a*PI)+.22*a)
 pop()
}
function stamp(x,y,z=1,r=0){
 at(x,y,z,r)
 box(black,-53,-15,106,15,3)
 box(grad(-52,0,50,0,'#893628','#da7140','#7b3022'),-54,-30,108,20,4,ink,3)
 line(yolk,'-48 -25H46',2.6)
 p(grad(-17,0,19,0,'#302336','#904035','#2f1d2c'),'-24 -30Q-8 -47 -14 -72L14 -72Q10 -45 24 -30Z',ink,2.5)
 box(yolk,-19,-72,39,7,3,ink,2)
 o(grad(-13,-111,0,-65,'#e86638','#9e271e','#4c1d2a'),0,-91,37,27,0,ink,3)
 line('#ffbe73','-25 -96Q-19 -109 -2 -109',4)
 box(gold,-27,-36,54,6,3,ink,1.7);pop()
}
function wing(x,y,angle,z=1){
 at(x,y,z,angle)
 p(grad(0,-30,0,26,'#96acb4','#537284','#243747'),'86 -18Q30 -44 -21 -18Q-42 -7 -8 -7Q-43 9 -6 7Q-23 22 6 21Q45 25 86 16Q101 0 86 -18Z',ink,3)
 line('#223e56','-8 -7Q19 -13 40 -6M-7 7Q10 1 30 6',2)
 line('#c8d1cb','-12 -16Q3 -21 20 -22',2);pop()
}
function bell(x,y,z,t=0){
 at(x,y,z)
 o('#24192c66',4,3,61,10)
 box(black,-55,-16,110,19,6,ink,3);box('#8a4a24',-52,-12,104,6,2)
 at(0,t*8)
 box(yolk,-5,-78,10,26,3,ink,2);o(yolk,0,-76,16,5,0,ink,2);pop()
 p(grad(-49,0,46,0,'#ad5928','#ffe399','#ca7926','#ffdb72','#905126'),'-51 -18Q-48 -62 0 -64Q45 -63 51 -18Z',ink,3)
 line(milk,'-36 -35Q-31 -49 -15 -52',5);line('#9b5328','-48 -24H47',2)
 star(20,-48,9,milk);pop()
}

function panel(x,y,w,h,col=wood){
 box(col,x,y,w,h,3,ink,2.5);box(null,x+5,y+5,w-10,h-10,2,'#ffdd904b',2)
}
function room(){
 box(grad(0,35,0,520,'#172d38','#24605b','#6e8570'),0,0,480,600)
 for(let i=0;i<24;i++)box('#f9e28e24',i*22,12,1,432)
 for(let i=0;i<6;i++){
  panel(21,151+45*i,117,45,i%2?'#654039':'#7d503c')
  if(i===4){
   o(yolk,80,353,11,12,0,ink,2)
   o(ink,80,351,3.5);box(ink,78,352,4,8)
  }else{
   box(gold,55,163+45*i,51,20,3,ink,1.6);box(paper,60,166+45*i,41,9)
   line(ink,'62 '+(180+i*45)+'h36',3)
  }
 }
 for(let i=0;i<6;i++){
  box('#2e272d',353,62+i*55,105,54)
  for(let j=0;j<4;j++){
   at(405,110+55*i-7*j,1,.06*sin(i*j))
   box([pine,yolk,paper,pink][(i+j)%4],-44,-7,91-3*j,8,1,ink,1)
   pop()
  }
  panel(348,109+55*i,112,11)
 }
 at(95,97)
 o(wood,0,0,48,48,0,ink,4);o(paper,0,0,41,41,0,gold,2)
 for(let i=0;i<12;i++){c.rotate(PI/6);line(ink,'0 -32v-5',2.8)}
 line(ink,'-16 16L0 0L0 -27',4);o(red,0,0,4);pop()
 box('#46232a',0,0,480,32);box('#a25431',0,21,480,12);box(yolk,0,31,480,2)
 for(let i of [0,1]){
  at(i*480,0,i?-1:1,0,1)
  panel(0,-5,30,490,'#864130');box('#eab55c',23,0,4,458)
  p('#984b32','27 29H111Q53 34 27 117Z',ink,2)
  star(43,46,8)
  pop()
 }
 glow(187,142,182,'#ffe17938')
}
function pencils(t){
 at(392,489)
 o('#301d2666',4,2,49,8)
 let a=t-8.53
 for(let i=0;i<6;i++){
  let b=K(a/(.49+.04*i)),jump=4*b*(1-b)
  at((i-2.5)*6,-36-(75+i%3*29)*jump,1,(i-2.5)*.105+.096*sin(i*14)*jump)
  let y=-87-(i%3)*13
  box([yolk,rust,sea,pink,yolk,red][i],-5,y,10,-y+20,1,ink,1.8)
  p(paper,'-5 '+y+'l5 -16 5 16Z',ink,1.6);box(ink,-1.6,y-15,3.2,6)
  line('#ffffff80','-2 '+(y+4)+'v40',1);pop()
 }
 p(grad(-38,0,37,0,'#20384a','#308581','#153740'),'-36 -74H36L29 -1Q0 9 -29 -1Z',ink,3)
 line(gold,'-35 -68H35M-30 -5Q0 3 30 -5',4)
 star(0,-37,17);star(-19,-37,5);star(19,-37,5);pop()
}
function counter(){
 box(grad(0,426,0,590,'#d18344','#a8532e','#6d3328'),0,423,480,177,0,ink,3)
 for(let j=0;j<30;j++)box('#68202d40',j*59%480,431+(j*47)%94,27+j,1.6)
 box(ink,0,529,480,11);box('#f3aa53',0,525,480,6)
 panel(-10,539,500,71,'#66332d')
 for(let i=0;i<3;i++)panel(14+157*i,547,138,70,'#854330')
}
function deskScene(t,x,bare=0){
 let up=E((t-3.41)/.57)-E((t-7.55)/.45),hit=E((t-8.35)/.18),lift=E((t-7.71)/.62)-hit,
   after=E((t-8.72)/.57),jump=max(0,t-8.53),dip=sin(39*jump)*exp(-10*jump)*6
 at(0,dip)
 room();specks(t)
 heron(t,.77*up-.35*(E((t-4.34)/.31)-E((t-5.16)/.4)),bare)
 counter()
 let file=E((t-9.55)/.85)
 let y=469-137*up
 if(!bare){
  let hand=120-37*up
  line(ink,'134 363Q50 370 '+(hand-28)+' '+(y-12),45)
  line(plum,'134 363Q50 370 '+(hand-28)+' '+(y-12),38)
  at(219-38*up,y,1,-.085-.055*up,.51+.48*up)
  // A binding strip holds both copies until the tear.
  at(-120*file,18*file,1,-file*.28)
  box('#262636',-105,-71,217,155,2,black,2)
  box('#96bdd0',-102,-67,208,144,1,ink,2);text(tr(x[1],'code'),2,47,17,174,navy)
  for(let j=0;j<4;j++)box(blue,-87,-58+19*j,158,2)
  pop()
  box('#b98450',-120,-77,18,153,1,ink,2)
  at(9*file,0,1,0)
  box(x[6]?yellow:pink,-104,-74,211,148,1,ink,2)
  for(let j=0;j<16;j++)o('#985e57',-97,-66+9*j,1.35)
  text(tr(x[1],'slip'),2,-53,14,175)
  text(x[2],1,-28,17,158,blue,1)
  fitText(x[3],1,1,168,34,14,1,ink)
  text(x[5],-24,44,16,92,blue,1)
  if(hit===1)seal(52,41,.56,x[1])
  pop();pop()
  wing(hand,y+3,PI+.19-.67*up,.67)
 }else if(bare>=1)glasses(150,472,1,.1)
 if(!bare){
  let sx=321-52*hit+65*after,sy=490-136*lift-25*after
  line(ink,'360 373Q414 393 '+(sx+18)+' '+(sy-66),49)
  line(plum,'360 373Q414 393 '+(sx+18)+' '+(sy-66),43)
  stamp(sx,sy,.89,-lift*.22-.15*after)
  wing(sx+8,sy-69,-.5,.67)
 }else{
  let v=E(bare/.33),w=E((bare-.32)/.65)
  stamp(288,439+60*v,.8,.05)
  wing(295+58*w,373+60*v-63*w,-.5,.67)
 }
 pencils(t);bell(62,494,.79,1-E((t-2.46)/.22))
 pop()
}
function hall(t,x){
 let u=E(t/2.34),step=sin(t*PI*4)
 box(grad(0,0,0,600,'#324b4f','#dcad6a','#70392a'),0,0,480,600)
 at(240+3*step*(1-u),306+5*step*(1-u),.195+u**2* .75)
 c.translate(-240,-300)
 // Light and dark squares share the same vanishing point as the doors.
 p('#96523a','0 600L-1750 2788H2230L480 600Z')
 for(let i=0;i<11;i++){
  let a=1.26**i,b=a*1.26
  function pt(j,k){return (240+120*j*k)+' '+(300+300*k)}
  for(let j=-2;j<2;j++)p((i+j)%2?'#b06943':'#e3b575',pt(j,a)+'L'+pt(j+1,a)+'L'+pt(j+1,b)+'L'+pt(j,b)+'Z',ink,2)
 }
 p('#d9c38d','0 0L-1750 -2188H2230L480 0Z')
 for(let r of [1,-1]){
  at(r===1?0:480,0,r,0,1)
  p('#e5bd7a','0 0L-1750 -2188V2788L0 600Z')
  p('#387067','0 351L-1750 723V2788L0 600Z')
  p('#5b372c','0 577L-1750 2597V2788L0 600Z')
  for(let j=0;j<6;j++){
   let z=1.10*1.54**j
   at(240-240*z,300,z)
   c.transform(-1,0,0,1,0,0)
   function wall(f,x,y,w,h){
    let at=(a,b)=>a+' '+(b*(1+a/240))
    p(f,at(x,y)+'L'+at(x+w,y)+'L'+at(x+w,y+h)+'L'+at(x,y+h)+'Z',ink,2)
   }
   wall('#764333',0,-189,87,489);wall('#9e5935',7,-180,71,475)
   wall('#2d4846',16,-158,54,137);wall('#95aaa0',21,-149,44,116)
   wall('#ba7e49',16,28,54,218)
   o(yolk,62,7,6,10,0,ink,1.8)
   wall(milk,96,-78,22,52);wall(red,99,-71,16,6)
   pop()
  }
  pop()
 }
 for(let i=0;i<5;i++){
  at(240,300,1.65**i)
  line(ink,'0 -365V-276',4);o(yolk,0,-257,22,24);glow(0,-255,122,'#ffe7959a')
  p(pine,'-56 -264Q-24 -327 21 -301L58 -264Z',ink,3);line(gold,'-56 -264H57',5)
  pop()
 }
 box('#ecd299',0,0,480,600)
 at(46,32,.81);deskScene(2.3,x);pop()
 at(-16,18,.95);for(let i of [50,136])line(ink,i+' 501v91',9)
 box('#9e512c',37,416,114,66,12,ink,4)
 line(wood,'48 472v39M139 472v39',9)
 box(wood,30,495,130,26,9,ink,4);line(yolk,'39 501H153',4);pop()
 pop()
}

function seal(x,y,z,l){
 at(x,y,z,-.205)
 for(let r of [61,56])o(null,0,0,r,r,0,red,r===61?4:1.5)
 box('#fff1cf',-78,-16,156,34,3,red,3.5)
 text(tr(l,'yes'),0,1,25,143,red)
 // Her profile, in the office ink.
 p(red,'-33 -25L-14 -37Q-2 -58 20 -42L29 -45L19 -35L10 -34Q20 -29 17 -21H7Q6 -32 -7 -33Z')
 o(milk,-5,-39,2.2);star(-26,31,6,red);star(26,31,6,red)
 line(red,'-13 33l9 7 17 -15',5);pop()
}
function formFace(x,blank=false,stamped=true,ink_=false){
 let [,l,n,a,r,s,col]=x,t=k=>tr(l,k)
 if(!ink_)box(col?yellow:pink,0,0,720,480)
 box(null,21,18,678,444,2,ink,2);box(null,26,23,668,434,1,ink,.8)
 for(let j of [48,672])for(let k of [46,433])star(j,k,8,red)
 text(t('slip'),360,54,30,504,red)
 line(ink,'65 74H655M65 78H655',1.6)
 text(t('head'),360,101,23,528)
 text(t('allow'),360,173,22,554)
 text(t('why'),360,277,22,560)
 for(let y of [151,256,355])line('#965c46','65 '+y+'H655',1.4)
 text(t('sign'),102,384,22,91)
 line(ink,'152 397H492',1.5)
 text(t('adult'),322,413,19,374)
 text(t('fake'),360,441,16,571)
 if(!blank){
  text(n,360,135,35,546,blue,1)
  fitText(a,360,221,570,67,36,1,blue)
  fitText(r,360,320,566,60,32,1,blue)
  text(s,322,379,31,326,blue,1)
  if(stamped)seal(595,398,.76,l)
 }
}
function slipStack(x){
 box('#e3c79d',0,0,720,498)
 box(black,8,12,712,482)
 box('#8eb2bb',4,8,710,480)
 at(0,0,.984);formFace(x);pop()
}
function passFace(x){
 let [,l,n,a,r,s,col]=x,t=k=>tr(l,k)
 box(grad(0,0,480,600,navy,'#20574e',ink),0,0,480,600)
 for(let i=0;i<43;i++)star(i*71%480,i*i*53%600,2+i%4,'#edc66c80')
 at(239,318,1,-.032)
 box('#120f2177',-195,-230,413,509,19)
 box(col?yellow:pink,-207,-241,414,508,18,ink,3)
 for(let k of [0,5])box(null,-193+k,-226+k,386-k*2,477-k*2,12,red,2-k*.2)
 o(yolk,0,-209,19,17,0,ink,2);o(navy,0,-209,13,11)
 p('#a7382d','-9 -204L-110 -353H-69L7 -212Q12 -202 -9 -204',ink,2)
 p('#dd512d','-8 -209L49 -353H92L7 -202Q-2 -197 -8 -209',ink,2)
 line(yolk,'3 -205L61 -337M-11 -219L-87 -337',2)
 text(t('pass'),0,-154,37,292,red,2)
 line(red,'-156 -126H156M-156 -122H156',1.4)
 text(n,0,-89,36,342,blue,1)
 text(t('allow'),0,-52,20,325)
 fitText(a,0,14,329,101,33,1)
 text(t('sign'),-81,115,18,166);text(s,-81,146,26,181,blue,1)
 text(t('adult'),-81,176,16,179)
 seal(99,147,.87,l);text(t('fake'),0,227,13,345)
 pop()
}
function printPaper(){
 let x=slip,m=turn
 stop()
 fonts.then(()=>{
  if(m!==turn||away||job)return
  cleanPaper()
  const b=$('#sheet')
  for(let j=0;j<2;j++)b.append(make(1800,1200,()=>{
   box('white',0,0,1800,1200)
   at(108,72,2.2);formFace(x,j===1);pop()
  }))
  document.body.classList.add('printing');window.print()
 })
}
function cleanPaper(){
 document.body.classList.remove('printing')
 let a=$('#sheet');for(let b of a.children)b.width=1
 a.replaceChildren()
}
addEventListener('afterprint',cleanPaper)
function poster(g,l){
 if(need.every(has))return frame(g,800,420,()=>{
  clear=true;c.imageSmoothingQuality='high';box('#39424d',0,0,800,420)
  let z=.735,d=150;c.drawImage(pic.office3,0,78,(800-d)/z,420/z,d,0,800-d,420);box(grad(0,0,d+4,0,'#2a3038','#4a5460'),0,0,d+2,420)
  at(151,222,1,-.075)
  box('#120a0899',-134,-108,284,232,4);box(blue,-141,-115,284,232,3);box(pink,-146,-121,284,232,3)
  box(null,-128,-109,254,208,2,red,2);for(let j=0;j<15;j++)o('#ad6755',-139,-112+j*15.4,2.2)
  star(-1,-82,12,red)
  let a=tr(l,'title').split(' ')
  text(a[0],-2,-26,62,246,ink,2);text(a.slice(1).join(' '),-2,38,66,246,red,1)
  line(red,'-92 76H88',2);pop()
 })
 frame(g,800,420,()=>{
  box(grad(0,0,800,420,navy,'#26665c','#16353e'),0,0,800,420)
  for(let j=0;j<48;j++)star(j*149%800,j*j*12%413,1+j%5,'#ffcf70af')
  at(-58,-33,1.1);heron(5,.1);pop()
  at(585,204,1,-.072)
  box(ink,-177,-120,370,260,4);box('#a1c2c8',-181,-125,370,260,4)
  box(pink,-187,-134,370,260,3)
  box(null,-175,-123,346,236,2,red,2)
  for(let j=0;j<16;j++)o('#ad6755',-181,-118+j*15,2.3)
  star(-2,-88,14,red)
  let a=tr(l,'title').split(' ')
  text(a[0],-3,-31,64,310,ink,2);text(a[1],-3,39,76,313,red,1)
  line(red,'-109 88H103',2);pop()
  line(ink,'300 428Q243 387 256 304',83);line(plum,'300 428Q243 387 256 304',74)
  stamp(375,391,1.36,.18);wing(361,283,PI-.13,1.2)
 })
}
function revealSlip(x,t){
 let col=x[6]?yellow:pink,u=E((t-9.2)/.66),file=E((t-9.95)/.72)
 box(grad(0,0,0,600,'#683328','#a85b37','#63352c'),0,0,480,600)
 for(let j=0;j<68;j++)box('#56253b50',j*121%490,j*61%600,67,1.5)
 for(let j=0;j<8;j++)line('#542b2d','0 '+(j*83)+'h480',2)
 panel(73,470,334,158,'#703629')
 box(ink,81,493,318,26,4)
 box(gold,207,539,66,28,4,ink,2);o(ink,240,551,6);box(ink,238,552,5,9)
 at();box(null,0,0,480,506);c.clip()
 at(246,292+116*u+258*file,.59-.19*file,.04*file)
 box(black,-359,-237,720,480);box('#8ab3c4',-355,-224,710,464)
 for(let j=0;j<8;j++)box(blue,-274,-137+35*j,542,4)
 text(tr(x[1],'code'),0,179,35,424);pop();pop()
 let z=.59+.03*file
 at(229+13*u,280-85*u+89*file,z,-.054+.15*sin(u*PI)+.042*u)
 box('#1b192540',-345,-222,720,480)
 at(-360,-240)
 formFace(x,false,t>=8.53)
 if(t<9.86){
  at(-25-45*u,-5+u*126,1,.8*u)
  box(col,0,0,25,480)
  for(let j=0;j<38;j++)o('#7d4634',23,7+j*12.4,2.6)
  pop()
 }
 for(let j=0;j<38;j++)o('#823a2e',0,7+j*12.4,2)
 pop();pop()
}

/* ---- her office, in paint. until the pictures arrive, or if they never do, all of the above still draws itself ---- */
const pic={},need=['corridor','office2','office3','office4','office5','over4']
let art=false
const requests=new Map()
function get(n){
 if(requests.has(n))return requests.get(n)
 const request={ready:new Promise(done=>{
  function attempt(retry){
   const i=new Image()
   let settled=false,clock=setTimeout(()=>finish(false),15000)
   function finish(ok){
    if(settled)return
    settled=true;clearTimeout(clock);i.onload=i.onerror=null
    if(!ok){
     i.removeAttribute('src')
     if(!retry)return setTimeout(()=>attempt(true),700)
     return done(false)
    }
    i.ok=true;pic[n]=i;done(true)
    if(n==='noslip'?mode==='quiet':(mode==='home'||mode==='hall')&&need.every(has))refresh()
   }
   i.decoding='async'
   i.onerror=()=>finish(false)
   i.onload=async()=>{
    try{
     await i.decode?.()
     finish(n==='over4'?i.naturalWidth>0&&i.naturalHeight>0:i.naturalWidth===1122&&i.naturalHeight===1402)
    }catch{finish(false)}
   }
   i.src='/permission/'+n+'.webp'+(retry?'?again':'')
  }
  attempt(false)
 })}
 requests.set(n,request)
 return request
}
const has=n=>!!pic[n]?.ok,mix=(a,b,t)=>a+(b-a)*t
function paintings(){for(let n of need)get(n)}
function look(){return mode==='home'||mode==='hall'?need.every(has):art}
// The slip lies on her counter. Far edge first, clockwise, in the painting's own pixels.
const flatOn=[[292,1002],[775,1001],[832,1157],[238,1158]],pushed=[[252,1096],[817,1096],[939,1335],[151,1335]]
let faces=new Map,owner
function releaseFaces(){
 for(let a of faces.values())a.width=a.height=1
 faces.clear();owner=null
}
function cached(x,key,build){
 if(owner!==x){releaseFaces();owner=x}
 if(!faces.has(key))faces.set(key,build())
 return faces.get(key)
}
function face(x,stamped,ink_){
 const build=()=>make(1440,960,()=>{at(0,0,2);formFace(x,false,stamped,ink_);pop()})
 return ink_?build():cached(x,'raised',build)
}
function lay(a,q,step=1){                                                 // a sheet of paper, going away from us, one row at a time
 let [[ax,ay],[bx,by],[cx,cy],[dx,dy]]=q,top=(ay+by)/2,h=(cy+dy)/2-top,w0=bx-ax,w1=cx-dx,n=max(1,round(h/step)),go=s=>s*w1/(w0+(w1-w0)*s)
 if(abs(w1-w0)<1)return void c.drawImage(a,ax,top,w0,h)
 for(let i=0;i<n;i++){
  let s=i/n,e=(i+1)/n,u=go(s),v=go(e),m=(s+e)/2,l=mix(ax,dx,m),r=mix(bx,cx,m)
  c.drawImage(a,0,u*a.height,a.width,max(.5,(v-u)*a.height),l,top+h*s,r-l,h/n+.45)
 }
}
function quad(q){c.beginPath();q.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()}
function slipOn(x,q,stamped){
 const left=q[3][0],top=min(q[0][1],q[1][1]),w=q[2][0]-left,h=max(q[2][1],q[3][1])-top
 const layer=cached(x,q,()=>{
  const inkFace=face(x,stamped,true)
  try{
   return make(2*w,2*h,()=>{
    c.scale(2,2);c.translate(-left,-top)
    quad(q);c.clip();lay(inkFace,q,.5)
   })
  }finally{inkFace.width=inkFace.height=1}
 })
 c.save()
 if(!x[6]){quad(q);c.globalCompositeOperation='color';c.fillStyle='#e9b3a0';c.fill()}
 c.globalCompositeOperation='multiply';c.drawImage(layer,left,top,w,h);c.restore()
}
function shot(n,cx,cy,z,fn){                                              // the camera: what's in the middle, and how close
 let k=480/1122*z,w=561/z,h=701/z
 cx=min(1122-w,max(w,cx));cy=min(1402-h,max(h,cy));clear=true
 at(240,300,k);c.translate(-cx,-cy);c.imageSmoothingQuality='high';c.drawImage(pic[n],0,0,1122,1402);if(fn)fn(.5/k);pop()
}
function painted(t,x){
 let paper=(q=flatOn,stamped=false)=>px=>slipOn(x,q,stamped,px)
 if(t<2.46){                                                              // a very long corridor
  let u=K(t/2.4),z=1+.55*u+2.5*u**3,step=(t-.09)/.46*PI,way=E(u*2)
  shot('corridor',mix(561,545,way)+sin(step)*5/z,mix(701,692,way)+abs(sin(step))*-7/z,z)
  let v=E((t-1.98)/.34);if(v>0){c.save();c.globalAlpha=v;shot('office2',561,701,1.14-.14*v,paper());c.restore()}
  return
 }
 if(t<3.24){                                                              // ding
  let u=E((t-2.98)/.26),s=t-2.46,hop=sin(s*52)*exp(-6*s)*5
  shot('office2',mix(150,561,u),mix(985,701,u),mix(2.5,1,u),px=>{
   if(s<.09)c.drawImage(pic.office4,14,925,190,212,14,925,190,212)
   else if(abs(hop)>.25)c.drawImage(pic.office2,22,962,166,92,22+hop,962,166,92)
   paper()(px)
  });return
 }
 if(t<4.07){let u=E((t-3.24)/.8);shot('office2',561,mix(701,752,u),mix(1,1.17,u),paper());return}
 if(t<5.18){let u=E((t-4.07)/1.1);shot('office3',374,mix(356,348,u),mix(2.62,2.74,u));return}
 if(t<7.66){let u=(t-5.18)/2.48;shot('office2',mix(561,500,E(u)),mix(701,560,E(u)),mix(1,1.42,E(u)),paper());return}
 if(t<8.53){let u=(t-7.66)/.87;shot('office3',561,mix(701,640,u),1+.05*u+.06*E((t-8.36)/.17),paper());return}
 if(t<9.08){
  let s=t-8.53,k=sin(44*s)*exp(-9*s)
  shot('office4',561+k*5,701+abs(k)*13,1.07-.05*E(s/.4),px=>{paper()(px);c.drawImage(pic.over4,537,1002)});return
 }
 let u=E((t-9.16)/.72),drift=E((t-9.9)/3)
 shot('office5',561,mix(701,740,u),1+.05*u+.02*drift,px=>{
  if(u<=0)return paper(pushed,true)(px)
  c.fillStyle='rgba(20,10,8,'+.62*u+')';c.fillRect(-200,-200,1600,1900)
  let w=470+6*drift,to=[[561-w,712-w/1.5],[561+w,712-w/1.5],[561+w,712+w/1.5],[561-w,712+w/1.5]],q=pushed.map((p,i)=>p.map((v,j)=>mix(v,to[i][j],u)))
  c.save();c.translate(10*u,18*u);quad(q);c.fillStyle='rgba(15,6,5,'+.42*u+')';c.fill();c.restore()
  let [a,,,d]=q,z=(q[1][0]-a[0])/720,v=E((t-9.42)/.56)                     // the stub comes off along the perforation
  if(v<1){
   c.save();c.globalAlpha=1-v**4;c.translate(a[0]-30*v,(a[1]+d[1])/2+330*v*v);c.rotate(-.42*v);c.translate(-a[0],-(a[1]+d[1])/2)
   quad([[a[0]-26*z,a[1]],a,d,[d[0]-26*z,d[1]]]);c.fillStyle=x[6]?yellow:pink;c.fill()
   for(let j=0;j<30;j++){let m=(j+.5)/30;o('#7d4634',mix(a[0],d[0],m),mix(a[1],d[1],m),2.4*z)}
   c.restore()
  }
  const taper=abs((q[2][0]-d[0])-(q[1][0]-a[0]))
  const rows=min(160,max(12,Math.ceil(taper*.75)))
  c.save();quad(q);c.clip()
  lay(face(x,true,false),q,max(px,(d[1]-a[1])/rows))
  c.restore()
 })
}
function movie(g,t,x,paint=look()){
 if(paint)return frame(g,480,600,()=>painted(t,x))
 frame(g,480,600,()=>{
  if(t<2.46)return hall(t,x)
  if(t<3.06){
   at(142,306,2.28);c.translate(-62,-460);deskScene(t,x);pop()
  }else if(t<5.18){
   let z=1+.39*E((t-3.28)/1.22)
   at(240,272,z);c.translate(-240,-272);deskScene(t,x);pop()
  }else if(t<7.66||t>=9.19)revealSlip(x,t)
  else deskScene(t,x)
 })
}

// Two leather heels, a tile squeak, a heavy door and a counter bell.
let track
function score(x,ctx){
 if(track)return track
 let rate=48000,b=ctx?ctx.createBuffer(1,seconds*rate,rate):new AudioBuffer({length:seconds*rate,sampleRate:rate,numberOfChannels:1}),a=b.getChannelData(0),seed=349
 function put(t,d,f){
  let j=round(t*rate),n=min(a.length-j,round(d*rate))
  for(let i=0;i<n;i++){
   seed=Math.imul(seed,1664525)+1013904223>>>0
   a[j+i]+=f(i/rate,i/n,seed/2147483648-1)*min(1,i/48,(n-i)/130)
  }
 }
 function knock(t,v,f,d=.2){
  put(t,d,(s,u,r)=>v*(exp(-8*u)*(.79*sin(TAU*s*f)+.43*sin(TAU*s*f*1.59))+.65*exp(-29*u)*r))
 }
 function brush(t,d,v,speed){
  let lo=0,hi=0
  put(t,d,(s,u,r)=>{
   lo+=.063*(r-lo);hi+=.53*(r-hi)
   return v*(hi-lo)*sin(PI*u)**1.13*(.5+.38*sin(s*speed)+.12*sin(873*s))
  })
 }
 for(let j=0;j<5;j++){
  let t=.09+.46*j
  knock(t,.23,121+j%2*17);knock(t+.076,.11,183)
  brush(t+.09,.17,.084,23)
 }
 knock(.89,.31,79,.53);knock(.95,.12,378)
 put(1.53,.225,(s,u,r)=>.056*sin(u*PI)**2*(sin(5900*s-3700*s*s+3*sin(38*s))+.31*r))
 for(let [d,v] of [[.054,.32],[.121,.2],[.192,.1],[.274,.06]]){
  let n=round(rate*d);for(let i=0;i<rate*2.36;i++)a[n+i]+=a[i]*v
 }
 knock(2.485,.27,580,.09)
 for(let [f,v,h] of [[1052,.155,3.1],[1055,.09,3.4],[2309,.067,5],[3851,.029,7],[5120,.015,11]]){
  put(2.51,2.44,s=>v*exp(-h*s)*sin(f*TAU*s))
 }
 brush(3.29,.6,.27,17);brush(3.67,.33,.19,24);knock(3.94,.09,390)
 knock(4.39,.063,1073,.11);brush(5.04,.32,.12,28)
 brush(7.77,.36,.16,16)
 knock(8.53,.57,91,.43);knock(8.555,.26,237,.18);knock(8.59,.19,67,.4)
 for(let j=0;j<6;j++)knock(9.01+j*.04,.11,643+81*j,.13)
 brush(9.21,.65,.4,284);brush(9.94,.63,.18,16);knock(10.64,.19,134)
 for(let i=0;i<a.length;i++)a[i]=Math.tanh(a[i]*1.06)*.92
 track=b;return b
}
let ac,muted=true,retry=false,voice,serial=0,timeout
function soundLabel(){
 S.textContent=L(retry?'retry':muted?'off':'on');S.setAttribute('aria-pressed',String(!muted))
}
function hush(){G.close(ac);ac=null;G.loud(false)}
function sound(){
 if(muted||job||away||voice)return
 hush()
 let q,started=false
 function fail(){
  if(q!==ac)return
  hush();retry=muted=true;soundLabel()
 }
 try{
  G.loud(true);q=ac=new(window.AudioContext||window.webkitAudioContext)()
  let s=q.createBufferSource(),ping=q.createBufferSource()
  ping.buffer=q.createBuffer(1,1,q.sampleRate);ping.connect(q.destination);ping.start()
  function go(){
   if(q!==ac)return
   if(q.state!=='running'){
    if(started||q.state==='interrupted'||q.state==='closed')fail()
    return
   }
   if(started||!s.buffer)return
   try{
    let t=time(),part=mode==='play'?(calm.matches?[[0,2.46],[2.46,2.72],[7.77,3.1]][leg]:segment(t)):null
    if(part)s.start(0,part[0],part[1])
    else s.start(0,3.28,.69)
    started=true
   }catch{fail()}
  }
  q.onstatechange=go;q.resume().then(go,fail)
  s.buffer=score(slip,q);s.connect(q.destination);s.onended=()=>{if(ac===q)hush()}
  const first=q.currentTime
  go();setTimeout(()=>{if(q===ac&&(!started||q.currentTime<=first))fail()},1250)
 }catch{q=ac;fail()}
}
S.onclick=()=>{
 if(job||away)return
 stopVoice();muted=!muted;retry=false;soundLabel()
 if(muted)hush();else if(!paused||calm.matches)sound()
}
function stopVoice(){
 serial++;clearTimeout(timeout)
 if(voice)try{speechSynthesis.cancel()}catch{}
 voice=null
 if($('#speak'))set('#speak',L('speak'))
}
function say(){
 if(voice){stopVoice();return}
 hush()
 let id=++serial
 function fail(){if(id===serial){stopVoice();set('#heard',L('noVoice'))}}
 try{
  let v=voice=new SpeechSynthesisUtterance(sentence(slip))
  v.lang=lang?'es-MX':'en-US';v.rate=.92
  v.onstart=()=>{if(serial===id){clearTimeout(timeout);timeout=setTimeout(fail,65000)}}
  v.onend=()=>{if(id===serial)stopVoice()};v.onerror=fail
  set('#heard','');set('#speak',L('stop'))
  timeout=setTimeout(fail,4500);speechSynthesis.speak(v)
 }catch{fail()}
}

const add=(p,t,s='',id='')=>{let b=el(t);b.textContent=s;if(id)b.id=id;p.append(b);return b},
 row=p=>{let b=add(p,'div');b.className='row';return b},
 hint=(p,s)=>{let b=add(p,'p',s);b.className='small';return b},
 set=(s,t)=>$(s).textContent=t,
 alt=s=>C.setAttribute('aria-label',s)
function action(p,s,f,id='',style=''){
 let b=add(p,'button',s,id);b.type='button';b.className=style
 b.onclick=()=>{if(!job&&!away&&b.isConnected)f(b)}
 return b
}
function btn(p,k,f,id=k,style=''){return action(p,L(k),f,id,style)}
function clearError(){
 for(const b of W.querySelectorAll('[aria-invalid]')){
  b.removeAttribute('aria-invalid')
  if(b.id==='reason')b.setAttribute('aria-describedby','private')
  else b.removeAttribute('aria-describedby')
 }
 set('#error','')
}
function error(k,b){
 clearError()
 const out=$('#error')
 if(b){
  b.closest('label').after(out)
  b.setAttribute('aria-invalid','true')
  b.setAttribute('aria-describedby',b.id==='reason'?'error private':'error')
 }
 out.textContent=L(k)
 if(b)b.focus()
 else out.scrollIntoView({block:'nearest'})
}
function clearShare(){I.replaceChildren();B.hidden=true;B.value='';B.setAttribute('aria-label',L('box'))}

let raf=0,paused=false,running=false,age=0,base=0,leg=0,source='sample'
function refresh(){if(!away&&!job&&scene)scene(C.getContext('2d'))}
function page(m,h,shape='front'){
 ++turn;stop();cleanPaper();mode=m;file=prepared=null;scene=null;paused=false
 if(!['play','reading','hatch'].includes(m))releaseFaces()
 $('#spread').className=shape
 I.replaceChildren();W.replaceChildren();D.replaceChildren()
 $('#tools').hidden=S.hidden=true
 document.documentElement.lang=lang?'es':'en';document.title=L('title')
 clearShare();soundLabel()
 set('h1',h);set('#voice','');set('#bad','')
 let err=add(W,'p','','error');err.setAttribute('role','alert')
 let [w,b]=shape==='keep'?[1440,996]:[960,1200]
 C.width=w;C.height=b
 C.removeAttribute('aria-hidden');C.setAttribute('aria-label',h)
 $('h1').focus({preventScroll:true});scrollTo(0,0)
}
function still(t,k,u=t){
 paintings();alt(L(k));scene=g=>movie(g,look()?u:t,slip);refresh()
}
function homePage(){
 source='sample';lang=home;slip=demo
 page('home',L('title'))
 still(8.2,'front')
 add(W,'p',L('intro'))
 btn(row(W),'start',()=>maker(),'start','gold')
 btn(row(W),'sample',arrive,'sample','plain')
}
function choose(form,key,k,count,initial){
 let lab=add(form,'label',L(key)),sel=add(lab,'select','',key)
 let options=Array.from({length:count},(_,i)=>L(k+i))
 for(let v of options)add(sel,'option',v).value=v
 add(sel,'option',L('custom')).value=''
 sel.value=initial===undefined?options[0]:options.includes(initial)?initial:''
 let caption=add(form,'p');caption.className='chosen'
 let id=k==='a'?'act':'reason',custom=field(form,id,sel.value?'':initial||'','textarea')
 function toggle(){
  custom.parentNode.hidden=!!sel.value
  showChoice();clearError()
 }
 function showChoice(){
  if(!sel.isConnected)return
  const v=sel.value
  if(!v){caption.textContent='';return}
  const probe=el('span')
  probe.style.cssText='position:absolute;visibility:hidden;white-space:pre'
  const f=getComputedStyle(sel)
  probe.style.font=f.fontSize+' '+f.fontFamily
  probe.textContent=v;lab.append(probe)
  const clipped=probe.offsetWidth+48>=sel.clientWidth
  probe.remove();caption.textContent=clipped?v:''
  caption.setAttribute('aria-hidden','true')
 }
 toggle()
 if(window.ResizeObserver)new ResizeObserver(showChoice).observe(sel)
 fonts.then(showChoice)
 sel.onchange=()=>{toggle();if(!sel.value)custom.focus()}
 return ()=>[clean(sel.value||custom.value),custom]
}
function field(form,k,v,tag='input'){
 let lab=add(form,'label',L(k)),b=add(lab,tag,'',k)
 b.dir='auto';b.autocomplete='off';b.value=v
 b.oninput=clearError
 return b
}
function maker(a){
 let [,l,n,v,r,s,col]=a||[1,lang,'',undefined,undefined,'',0]
 page('maker',L('make'),'flat')
 let form=add(W,'form');form.autocomplete='off'
 let name=field(form,'to',n),allow=choose(form,'allow','a',20,v),why=choose(form,'why','r',12,r)
 let note=hint(form,L('privacy'));note.id='private'
 for(let b of [$('#why'),$('#reason')])b.setAttribute('aria-describedby','private')
 let signer=field(form,'by',s)
 let colors=add(form,'fieldset');add(colors,'legend',L('color'))
 let bar=row(colors)
 function pick(i){
  col=i;form.className=i?'butter':''
  Array.from(bar.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 }
 btn(bar,'pink',()=>pick(0));btn(bar,'yellow',()=>pick(1));pick(col)
 let q=row(form)
 btn(q,'cancel',exitMaker,'back','plain')
 let go=add(q,'button',L('submit'),'submit');go.type='submit';go.className='gold'
 form.onsubmit=e=>{
  e.preventDefault()
  if(away||job)return
  for(const [field,limit,key] of [[name,18,'badName'],[$('#act'),60,'badAct'],[$('#reason'),48,'badWhy'],[signer,18,'badName']]){
   if(!field.parentElement.hidden&&field.value.length>limit*12)return error(key,field)
  }
  let [act,b]=allow(),[reason,d]=why(),to=clean(name.value),from=clean(signer.value)
  let x=[1,l,to,act,reason,from,col]
  let flag=check(x)
  if(flag)return quiet(flag,x,()=>maker(x))
  if(!word(to,18))return error('badName',name)
  if(!word(act,60))return error('badAct',b)
  if(!word(reason,48))return error('badWhy',d)
  if(!word(from,18))return error('badName',signer)
  if(!valid(x))return error('short')
  slip=x;source='preview';ready()
 }
}
let previous=null
function exitMaker(){
 if(previous){slip=previous;source='gift';return kept()}
 homePage()
}
function quiet(k,x,back){
 page('quiet',L('help'),'quiet')
 let pos=calm.matches?1:.001,start=now()
 alt(L('help'))
 get('noslip')
 scene=g=>frame(g,480,600,()=>has('noslip')?shot('noslip',561,701,1.02):deskScene(5,slip,calm.matches||now()-start>1.16?1:pos))
 function down(){
  if(away||mode!=='quiet')return
  pos=calm.matches?1:max(.001,E((now()-start)/1.16));refresh()
  if(pos<1)raf=requestAnimationFrame(down)
 }
 down()
 if(k==='free'||k==='support'){
  add(W,'p',L(k));add(row(W),'a',L('awake')).href='/awake/'
  if(k==='support'||atRisk(plain(x.slice(2,6).join(' '))))hint(W,L('emergency'))
 }else{
  add(W,'p',L('decline'));add(W,'p',L(k))
 }
 if(back)btn(row(W),'edit',back,'edit','plain')
}
function sentence(x){
 let v={name:iso(x[2]),act:iso(x[3]),reason:iso(x[4]),sign:iso(x[5])}
 return tr(x[1],'body',v)+'\n'+tr(x[1],'signed',v)
}
function transcript(p,pass=false,yes=true){
 let s=pass?[iso(slip[2]),L('allow'),iso(slip[3])+'.',L('signed',{sign:iso(slip[5])})].join(' '):sentence(slip)
 let all=[pass?L('pass'):L('slip'),s,yes?L('yes'):'',L('fake')].filter(Boolean).join('\n')
 let line=add(p,'p',s);line.className='line'
 if(!yes)add(line,'span',L('fake'))
 if(yes){
  C.setAttribute('aria-hidden','true')
  const note=add(line,'span',L('yes')+' · '+L('fake'))
  note.className='spoken'
 }
 return all
}
function large(p,t){
 btn(p,'big',()=>{
  G.bigger(t)
  const d=$('#bigger'),p=d.querySelector('p')
  d.setAttribute('aria-label',L('big'));set('#bigger button',L('close'))
  p.scrollTop=0;p.focus({preventScroll:true})
 },'big','plain')
}
function ready(){
 page('ready',L('title'),'keep')
 scene=g=>frame(g,720,498,()=>slipStack(slip));refresh()
 let u=row(W)
 btn(u,'preview',arrive,'preview');btn(u,'edit',()=>maker(slip))
 $('#tools').hidden=false
 $('#send').textContent=L('send');F.textContent=L('film')
 $('#send').onclick=()=>{
  if(away||job||mode!=='ready'||!valid(slip)||check(slip))return
  clearShare();G.send(location.origin+'/es/permission/you/#'+G.write(slip),{info:I,box:B})
 }
 hint(D,L('filmNote'));transcript(D)
 printTools()
}
function printTools(){
 btn(row(D),'print',printPaper,'print','plain')
 hint(D,L('fridge'))
}
function arrive(){
 page('hall',L('approach',{name:iso(slip[2])}),'visit');S.hidden=false
 still(.01,'hall')
 btn(row(W),'walk',()=>play(0),'walk','gold')
 options()
}
function options(){
 let b=row(W)
 btn(b,'skip',kept,'skip','plain')
 if(source!=='gift')btn(b,'cancel',source==='preview'?ready:homePage,'back','plain')
}
function hatch(){
 page('hatch',L('hatch'),'visit');S.hidden=false
 still(2.335,'chair')
 add(W,'p',L('chair'))
 btn(row(W),'ring',()=>play(1),'ring','gold')
 options()
}
function reading(){
 page('reading',L('read'),'visit reading');S.hidden=false
 still(4.74,'look')
 let a=transcript(W,false,false),b=row(W)
 btn(b,'wait',()=>play(2),'wait','gold')
 btn(b,'speak',say)
 let h=add(W,'p','','heard');h.setAttribute('role','status')
 hint(W,L('service'));large(row(W),a)
}
function kept(){
 page('kept',L('title'),'keep')
 scene=g=>frame(g,720,498,()=>slipStack(slip));refresh()
 add(W,'p',L('stops'))
 let b=row(W)
 btn(b,'hold',pass,'show','gold')
 if(source==='gift'){
  action(row(W),L('write',{name:iso(slip[5])}),()=>{
   previous=slip;maker([1,lang,slip[5],undefined,undefined,slip[2],1-slip[6]])
  },'reply')
 }else if(source==='preview')btn(b,'back',ready)
 else btn(b,'start',()=>maker())
 let a=transcript(W),r=row(W)
 large(r,a);btn(r,'again',arrive,'again','plain')
 hint(D,L('saved'));printTools()
}
function pass(){
 page('pass',L('stops'),'pass')
 scene=g=>frame(g,480,600,()=>passFace(slip));refresh()
 let b=row(W)
 btn(b,'back',kept,'back','gold')
 let a=transcript(W,true)
 large(b,a)
}
function aboveKeys(){
 const b=document.activeElement,v=window.visualViewport
 if(!v||!b?.matches('input,textarea,select'))return
 requestAnimationFrame(()=>{
  if(b!==document.activeElement||v.scale>1.05)return
  const r=b.getBoundingClientRect(),top=v.offsetTop+10,bottom=top+v.height-20
  if(r.height>bottom-top&&r.top<bottom&&r.bottom>top)return
  const dy=r.top<top?r.top-top:r.bottom>bottom?r.bottom-bottom:0
  if(dy)scrollBy(0,dy)
 })
}
window.visualViewport?.addEventListener('resize',aboveKeys)
document.addEventListener('focusin',aboveKeys)

const ends=[2.46,5.18,12],
 beats=[[[0,'steps'],[1.43,'squeak']],[[2.46,'ding'],[3.21,'find'],[4.07,'look']],[[5.18,'still'],[6.74,'long'],[8.53,'hit'],[9.48,'tear']]]
function time(){return running?min(ends[leg],age+now()-base):age}
function segment(t){return running&&t<ends[leg]?[t,ends[leg]-t]:null}
function stop(){
 if(running)age=time()
 running=false;hush();stopVoice();cancelAnimationFrame(raf)
}
function helpCaption(s){
 if($('#caption').textContent!==s){set('#caption',s);set('#voice',s)}
}
function advance(){[hatch,reading,kept][leg]()}
function play(n){
 if(n===0)art=need.every(has)
 leg=n;page('play',L('hatch'),'visit');S.hidden=false
 age=n?ends[n-1]:0
 alt(L(['hall','chair','look'][n]))
 add(W,'p','','caption')
 let r=row(W)
 btn(r,'pause',toggle,'pause','gold')
 btn(r,'skip',kept,'skip','plain')
 scene=g=>{
  let t=time()
  if(calm.matches)t=[2.34,4.7,11.9][leg]
  if(!look()&&leg===2&&t<7.66)frame(g,480,600,()=>deskScene(t,slip))
  else movie(g,t,slip)
 }
 run()
}
function run(){
 paused=false;set('#pause',L('pause'))
 base=now();running=true
 if(calm.matches){tick();sound();return}
 sound();tick()
}
function toggle(){
 if(calm.matches)return advance()
 if(paused)return run()
 stop();paused=true;set('#pause',L('resume'))
}
function tick(){
 if(!running||away||job)return
 if(calm.matches){
  stop();paused=true;set('#pause',L('advance'))
  helpCaption(beats[leg].map(v=>L(v[1])).join(' '));refresh();return
 }
 let t=time()
 if(t>=ends[leg])return advance()
 let beat=beats[leg].filter((v,i)=>!i||v[0]<=t).pop()
 helpCaption(L(beat[1]));refresh();raf=requestAnimationFrame(tick)
}

async function fixedWebm(x,sound,signal,progress,paint){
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
  try{q.configure(config);return q}catch(e){if(q.state!=='closed')q.close();throw e}
 }
 function close(){for(let q of [audio,video])if(q&&q.state!=='closed')q.close()}
 try{
  check()
  signal.addEventListener('abort',close,{once:true})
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
   check();movie(g,i/30,x,paint)
   let frame=new VideoFrame(canvas,{timestamp:round(i*1e6/30)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(seconds*30))
  }
  await video.flush();check()
  if(first===undefined||count!==seconds*30)throw 0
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
  signal.removeEventListener('abort',close);close()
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
import('/weightless/movie.js').then(async lib=>{
 let result=await lib.canFilm({...spec,sound:{sampleRate:48000,numberOfChannels:1}})
 plan=result.ok?{lib,how:result.how}:null
}).catch(()=>{plan=null})
// A recorder with its own audio clock for browsers without an AAC encoder.
function live(x,a,b,mime,signal,progress,paint){
 let lastFrame=0
 return new Promise((resolve,reject)=>{
  let v=el('canvas');v.width=spec.width;v.height=spec.height
  let g=v.getContext('2d',{alpha:false}),bus=a.createMediaStreamDestination(),s=a.createBufferSource()
  s.buffer=b;s.connect(bus);movie(g,0,x,paint)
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
   let zero=a.currentTime+.08
   s.start(zero)
   function frame(){
    if(done)return
    try{
     if(a.state!=='running')return cancel()
     let t=max(0,a.currentTime-zero)
     if(t>=seconds){full=true;r.stop();return}
     const index=floor(t*spec.fps)
     if(index>lastFrame){lastFrame=index;movie(g,t,x,paint);progress(t/seconds)}
     id=requestAnimationFrame(frame)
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
 let ready=prepared,x=slip;if(!valid(x)||check(x))return
 const engine=plan
 let token=job=new AbortController(),signal=token.signal,rec,
  controls=[...document.querySelectorAll('input,button,textarea,select')].filter(b=>b!==F&&!b.disabled)
 let timer,last=-1
 function done(){
  if(job!==token)return
  clearTimeout(timer);G.close(rec);job=null;controls.forEach(b=>b.disabled=false)
  F.textContent=L(file?'save':prepared?'tap':'film');refresh()
 }
 signal.addEventListener('abort',done,{once:true})
 function progress(p){
  const n=round(K(p)*100)
  if(signal.aborted||last===n)return
  last=n;F.textContent=L('cancelFilm',{n})
  clearTimeout(timer)
  timer=setTimeout(()=>{if(job===token){token.abort();I.textContent=L('fail')}},40000)
 }
 controls.forEach(b=>b.disabled=true);progress(0);clearShare();hush()
 try{
  let mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4'].find(s=>window.MediaRecorder?.isTypeSupported?.(s))
  let sound=ready?.sound,paint=ready?.paint,blob
  if(ready?.live){
   rec=new(window.AudioContext||window.webkitAudioContext)()
   await rec.resume()
   if(signal.aborted)return
   if(rec.state!=='running')throw 0
   blob=await live(x,rec,sound,ready.live,signal,progress,paint)
  }else{
   if(!sound){
    sound=score(x)
    await Promise.all([fonts,Promise.race([Promise.all(need.map(n=>get(n).ready)),new Promise(r=>setTimeout(r,9000))])])
    if(signal.aborted)return
    paint=need.every(has)
    if(engine&&engine.how!=='fast'){prepared={sound,paint};return}
   }
   prepared=null
   if(engine)try{
    blob=(await engine.lib.film({...spec,seconds,sound,signal,onProgress:progress,draw:(g,t)=>movie(g,t,x,paint)})).blob
   }catch{if(signal.aborted)return}
   if(signal.aborted)return
   if(!blob?.size&&window.VideoEncoder&&window.AudioEncoder)try{
    blob=await fixedWebm(x,sound,signal,progress,paint)
   }catch{if(signal.aborted)return}
   if(signal.aborted)return
   if(!blob?.size&&mime&&C.captureStream){prepared={sound,paint,live:mime};return}
  }
  prepared=null
  if(!blob?.size)throw 0
  if(!signal.aborted)file=new File([blob],L(blob.type.startsWith('video/webm')?'webm':'mp4'),{type:blob.type})
 }catch{if(!signal.aborted)set('#status',L('fail'))}
 finally{done()}
}
const messages=new Map(['show','copyIt','instruction','copied'].map(k=>dict.get(k)))

new MutationObserver(()=>{
 if(!lang)return
 for(let e of [I,...I.querySelectorAll('button')])for(let n of e.childNodes)
  if(n.nodeType===3&&messages.has(n.data))n.data=messages.get(n.data)
 if(!B.hidden)B.setAttribute('aria-label',L('manual'))
}).observe(I,{childList:true,subtree:true})
function load(){
 here=location.href;job?.abort();muted=true;retry=false;previous=null
 if($('#bigger')?.open)$('#bigger').close()
 if(!location.hash&&!/\/you(?:\/index\.html|\/)?$/.test(location.pathname))return homePage()
 let x
 try{x=G.read();if(!valid(x))throw 0}
 catch{lang=home;slip=demo;source='sample';arrive();set('#bad',L('broken'));return}
 lang=x[1];source='gift'
 let flag=check(x)
 if(flag)return quiet(flag,x)
 slip=x;arrive()
}
function navigate(){if(location.href!==here)load()}
addEventListener('popstate',navigate);addEventListener('hashchange',navigate)
function motion(){
 if(away)return
 if(mode==='play'){
  if(calm.matches){
   stop();base=now();running=true;tick()
   return
  }
  if(paused)set('#pause',L('resume'))
 }
 refresh()
}
G.nap(()=>{
 away=true;job?.abort()
 if(running){stop();paused=true;set('#pause',L('resume'))}
 else stop()
},()=>{
 away=false
 if(mode==='quiet'&&location.href===here)scene=g=>frame(g,480,600,()=>has('noslip')?shot('noslip',561,701,1.02):deskScene(5,slip,1))
 navigate();motion()
})
calm.onchange=motion
load();fonts.then(()=>{releaseFaces();refresh()})
let sampleArt,lastSample=-1
window.PERMISSION={seconds,get ready(){return Promise.all([fonts,...need.map(n=>get(n).ready)])},draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)return poster(ctx,home)
 t=Number.isFinite(t)?min(seconds,max(0,t)):0
 if(lastSample<0||t<lastSample||t===0)sampleArt=need.every(has)
 lastSample=t
 movie(ctx,t,demo,sampleArt)
}}
})()
