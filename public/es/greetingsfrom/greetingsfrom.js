/* Greetings from the couch. A big-letter postcard from somewhere nobody’s ever sent one from: the couch, gate B14, the back of the line. Every letter’s got a little scene from the place in it, a retired gull minds the rack, and there’s a back to write on. It never asks where anybody is and never works it out, and for a hard place the gull takes his hat off and the scenes are kind ones: pointcast.xyz/greetingsfrom/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 es=/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/'),
 root=es?'/es':'',calm=matchMedia('(prefers-reduced-motion: reduce)'),
 {sin,cos,PI,round,min,max,floor,abs,exp}=Math,T=2*PI,
 K=(n,a=0,b=1)=>min(b,max(a,n)),E=n=>K(n)**2*(3-2*K(n)),
 mix=(a,b,t)=>a+(b-a)*t,now=()=>performance.now()/1000,
 iso=s=>'\u2068'+s+'\u2069',mod=(x,n)=>(x%n+n)%n
const table=`
home|pointcast|pointcast
title|greetings from the couch.|saludos desde el sofá.
greet|Greetings from|Saludos desde
p0|the couch|el sofá
p1|gate B14|sala B14
p2|the dentist’s|el dentista
p3|my mother’s|casa de mamá
p4|the slow lane|carril lento
p5|the laundromat|la lavandería
p6|bed|la cama
p7|this meeting|esta reunión
a0|a cushion, the lost remote, a mountainous crumb and the cat who got here first.|un cojín, el control perdido, una montaña de migas y el gato que llegó primero.
a1|a plane, a suitcase and the one outlet that works.|un avión, una maleta y el único enchufe que sirve.
a2|a tiny mirror, a mint and a very clean tooth.|un espejito, una menta y un diente impecable.
a3|flowers, a pot on the stove and a chair pulled up for you.|flores, una olla en la estufa y una silla para ti.
a4|a little car, an orange cone and a traffic light.|un coche, un cono naranja y un semáforo.
a5|a washer, a basket and a sock traveling alone.|una lavadora, una canasta y un calcetín que viaja por su cuenta.
a6|a pillow, a patchwork quilt and a moon still on duty.|una almohada, una colcha de retazos y la luna que sigue de guardia.
a7|a clock, a coffee cup and an ambitious graph.|un reloj, una taza de café y una gráfica muy optimista.
a8|a window and a plant leaning toward the light.|una ventana y una planta que busca el sol.
a10|two tickets. now serving 02. you have 98.|dos turnos. van en el 02. te tocó el 98.
a9|a window, a blanket and a little light under a door.|una ventana, una cobija y un poquito de luz bajo la puerta.
line0|weather: indoors.|clima: bajo techo.
line1|the food’s good. i made it.|se come bien. cociné yo.
line2|we’ve met some lovely people. they live here.|conocimos a unas personas encantadoras. viven aquí.
line3|the stamp cost more than the trip.|me salió más caro el sello que el viaje.
line4|the locals are friendly and one of them’s asleep on me.|la gente de aquí es un amor. tengo a medio pueblo dormido encima.
line5|the sea is just off the postcard. about three hundred miles off.|el mar quedó fuera de la postal. por unos quinientos kilómetros.
kind0|thinking of you.|pienso en ti.
kind1|i saved you a place by the window.|te guardé un lugar junto a la ventana.
kind2|a little hello. no need to write back.|solo quería saludarte. no hace falta contestar.
wish|wish you were here.|ojalá estuvieras aquí.
crossed|“wish you were here” is crossed out.|«ojalá estuvieras aquí» está tachado.
post|POST CARD|POSTAL
to|to|para
soundOn|sound on|sonido
soundOff|sound off|sin audio
retry|retry sound|reintentar
spin|spin the rack. pick a card.|dale una vuelta y elige una postal.
rackAlt|a retired gull in a sun hat tends a rotating wire rack of postcards.|una gaviota jubilada, con sombrero de paja, cuida un exhibidor giratorio de postales.
rackCard|{p} · card {n} of 9|{p} · postal {n} de 9
story|in every port he found a postcard of the sea. he wanted one of his couch.|en cada puerto había postales del mar. buscaba una de su sofá.
prev|previous|anterior
next|next card|siguiente
pick|pick this card|elegir esta
blank|my own place|otro lugar
vacant|a blank card|en blanco
custom|what goes in the big letters?|¿qué pintamos en grande?
place|place · 16 letters, spaces are free|lugar · 16 letras, sin contar espacios
name|to · 24 letters|para · 24 letras
message|a few words of your own · 120 letters|algo tuyo · 120 letras
choose|or a line from the gull|o una frase de la gaviota
scratch|cross it out|tachar
front|picture side|anverso
back|message side|reverso
mark|lick the stamp|poner sello
turn|turn it over|voltear
return|back to the rack|al exhibidor
modify|change it|editar
ready|one for the mail.|lista para salir.
theirs|a postcard for you.|una postal para ti.
answer|send one back|contestar
swipe|swipe across or tap to turn it over.|desliza el dedo o toca la postal para voltearla.
safe|a nickname is enough. no addresses. anyone with the link can read both sides.|con un apodo basta. sin direcciones. quien tenga el enlace puede leer los dos lados.
badPlace|a place in 1 to 16 letters, please.|un lugar de 1 a 16 letras, por favor.
badName|a name in 1 to 24 letters, please.|un nombre de 1 a 24 letras, por favor.
badNote|a few words, up to 120 letters.|unas palabras, hasta 120 letras.
short|a little shorter for the link, please.|un poquito más corto para el enlace.
street|just the couch, love, not the whole house.|con el sofá basta, corazón. la dirección no hace falta.
avoid|please leave out the street address.|omite la dirección, por favor.
lost|part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
quiet|he takes off his hat.|la gaviota se quita el sombrero.
talk|something hard to say?|¿te cuesta decirlo?
awake|up at night?|¿sin sueño?
sent|postmarked {p} · {time}|matasellos de {p} · {time}
face|{g} {p}. a painted linen postcard.|{g} {p}. una postal de lino pintada a mano.
motif|from a set of drawings including {pictures}|de una serie de dibujos que incluye {pictures}
reverse|on the back, a gull stamp. to {to}. {wish} {note} {mark}|al reverso, un sello con una gaviota. para {to}. {wish} {note} {mark}
fridge|on the fridge|con imanes
shelf|prop it up|al estante
mat|on the mat|al tapete
large|large print|ampliar
big|in large letters|en letra grande
close|close|salir
save|save a picture|guardar foto
both|both sides|ambos
print|print it|imprimir
printTip|6 × 4 inches. print at actual size on both sides, flip on the long edge. cut at the marks.|15.24 × 10.16 cm. imprime al tamaño real por ambos lados, con giro por el borde largo. corta por las marcas.
send|send it|enviar
film|as a video|en video
stop|cancel · {n}%|parar · {n}%
share|send or save|compartir
fail|no video this time. try the link.|no salió el video. prueba con el enlace.
photoFail|couldn’t save the picture. try the link.|no se guardó la imagen. prueba con el enlace.
download|nothing saved? open this page in your browser.|¿no se guardó? abre la página en tu navegador.
movie|postcard.mp4|postal.mp4
webm|postcard.webm|postal.webm
image|postcard.png|postal.png
copy|copy link|copiar
copyLink|copy the link|copiar enlace
show|show the link|ver enlace
copied|link copied |enlace copiado 
link|the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
hold|use copy or press and hold|toca copiar o mantén el dedo encima
record|tap to record|grabar
time|the stamp shows your clock’s date and time. the gull never checks where you are.|el sello lleva la fecha y la hora de tu reloj. no se consulta tu ubicación.
sam|jo|jo
making|making the picture…|preparando la imagen…
keep|save this image|guardar imagen
placeHint|a room, a seat, a state of mind. no addresses.|un rincón, un asiento, un estado de ánimo. sin direcciones.
chooseLine|write your own|escribir
writing|write a postcard.|escribe tu postal.
soft|keep it gentle|sin bromas
scene|inside the letters|dentro de las letras
auto|let the gull choose|que elija la gaviota
softLine|his hat’s off. choose a gentle line or write your own.|ya se quitó el sombrero. elige una frase sin bromas o escribe la tuya.
`.slice(1,-1).split('\n').map(s=>s.split('|'))
const words=new Map(table.map(([k,a,b])=>[k,es?b:a])),translations=new Map(table.map(([,a,b])=>[a,b]))
const say=(k,v={})=>words.get(k).replace(/\{(\w+)\}/g,(_,p)=>v[p])
const simple=s=>s.toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').normalize('NFC')
const cues=[
 /^(?:(?:the|my|our|el|mi|en el) )?(?:couch|sofa|sillon|canape|living room|أريكة|اريكة|الاريكة|소파)$/,
 /^(?:(?:the|my|el|la|mi|en el) )?(?:airport|aeropuerto|avion|plane|terminal|gate|vuelo|flight|المطار|공항)(?: [a-z]?[0-9]{1,4}[a-z]?)?$|^(?:puerta|sala|seat|asiento|gate) [a-z]?[0-9]{1,4}[a-z]?$/,
 /^(?:(?:the|my|el|la|mi|en el) )?(?:dentist(?:['’]?s)?|dentista|consultorio dental|치과)$/,
 /^(?:(?:at|my|mi|en|casa de|casa de mi|con mi) )?(?:mom|mum|mother|mama|madre|mami|ma)(?:['’]?s)?$/,
 /^(?:(?:the|in|el|la|en el|en|en la) )?(?:slow lane|traffic|traffic jam|trafico|atasco|carril lento|car|auto|coche|carro|embotellamiento)$/,
 /^(?:(?:the|my|el|la|mi|en la) )?(?:laundry|laundry room|laundromat|launderette|lavanderia|lavadero|세탁소)$/,
 /^(?:(?:the|my|in|in my|en|en la|mi|la|en mi) )?(?:bed|cama|침대|السرير)$/,
 /^(?:(?:the|a|this|my|la|una|mi|esta|en una) )?(?:meeting|reunion|junta|oficina|office|회의)$/
]
const hard=/(?:^|[^a-z])(?:hosp(?:ital(?!ity)\w*|ice|icio)?|wards?|nicu|picu|ccu|a&e|e\.? ?r\.?|i\. ?c\. ?u\.?|maternity ward|stillbirth|miscarriage|intensive care|cuidados intensivos|terapia intensiva|neonatos|ucin|perdida|perdi a|se nos fue|funeraria|funeral home|burial|crematorio|sepelio|pesame|luto|desahucio|no tengo casa|sin techo|sin rumbo|nowhere to go|lockup|jailhouse|behind bars|covid|oncolog\w*|sala de partos?|parto|dialysis|dialisis|reclusorio|calabozo|comisaria|waiting(?: room)?|urgent\w*|emergency|icu|care home|doctor\w*|hospice|clinic\w*|chemo\w*|cancer|medical|surgery|ambulance|nursing home|funeral\w*|morgue|cemeter\w*|grave(?:s|side|yard)?|memorial|grief|grieving|died|death|dead|dying|loss|prison\w*|cell|court|jail|rehab|refuge|detention|shelter|custody|nowhere|nowhere land|bad (?:day|night)|terrible day|rough time|having a cry|not great|can.t go home|bereavement|mourning|abuso|velatorio|tanatorio|pesimo dia|dia de mierda|dia pesado|bad day|hard day|not home|worst day|gloomy|bad place|struggling|awful|in tears|broken heart|llanto|sin hogar|mal dia|mal rato|😞|😢|rough (?:day|night)|hard (?:day|night)|alone|lonely|depress\w*|hurt\w*|pain(?:s|ful(?:ly)?|killers?)?|sad|crying|panic|divorce|lost|homeless|unemployed|fired|breakup|war|miss you|miss (?:my|him|her|them)|sick\w*|enferm\w*|urgencia\w*|uci|uti|hospital\w*|sala de espera|espera|consulta|medic(?:[oa]s?|ina|inas|amento|amentos)?|quimio\w*|operacion|cirugia|ambulancia|duelo|muerte|murio|muert\w*|fallec\w*|velorio|entierro|panteon|cementerio|carcel|prision|penal|reclus\w*|juzgado|albergue|refugio|ningun (?:lado|lugar)|ninguna parte|la nada|no se donde|mal|dia (?:malo|dificil|horrible)|mala noche|triste\w*|depres\w*|soledad|a solas|llor\w*|dolor\w*|duele|despid\w*|sin (?:casa|trabajo)|divorci\w*|guerra|te extrano|te echo de menos)(?:[^a-z]|$)|مستشفى|انتظار|السجن|جنازة|وحيد|حزين|병원|장례|대기실|감옥|교도소|외로|슬퍼|💔|🪦|🏥|⚰|😭/u
const trouble=/\b(?:not (?:ok\w*|safe|well)|no longer|scared|afraid|terrified|fear|unsafe|violence|abuse\w*|help|suici\w*|self harm|end it|want to die|can t go on|can t cope|don t want to live|can t do this|overdose|kill\w*|danger\w*|attack\w*|threat\w*|hopeless|despair|can t sleep|no puedo mas|no puedo dormir|no estoy bien|no aguanto|tengo miedo|miedo|peligro|ayuda\w*|socorro|me pega|maltrat\w*|violencia|quiero morir\w*|no quiero vivir|matarme|morirme|hacerme dano|sin salida|desesper\w*)\b|مساعدة|خائف|살려|무서워|죽고|🆘/u
function cabinet(p,m=''){
 let original=(p+' '+m).normalize('NFC').replace(/\p{Cf}/gu,'')
 let a=simple(p).trim(),b=simple(original).replace(/\s+/gu,' ')
 if(/(?:^| )wake[.!?]*$/.test(a)||/\b(?:the|a|his|her|their|['’]s) wake\b/.test(b.trim())||hard.test(b)||trouble.test(b.replace(/['’]/g,' '))||trouble.test(original)||
    /(?:病院|医院|醫院|急诊|急診|手術|葬儀|葬礼|葬禮|刑務所|监狱|監獄|候诊室|候診室|待合室|अस्पताल|हॉस्पिटल|शवगृह|जेल|शोक|अंतिम संस्कार|इंतज़ार|मदद|डर लग|कब्रिस्तान|خايف|مستشفي|سجن|عزاء|장례식장|응급실|구치소|빈소|힘들|도와줘)/u.test(b+' '+original)||
    /\b(?:cant (?:go on|cope|do this|go home)|dont want to live|in trouble|no estoy a salvo|me hacen dano|me quiero morir|no quiero seguir|no tengo donde ir|estoy (?:solo|sola)|sin nadie)\b/.test(b)||
    /^(?:home|casa|mi casa|en casa) (?:solo|sola)$/.test(a))return 9
 if(/^(?:(?:the )?(?:back|end) of (?:the )?(?:line|queue)|(?:in |the )?(?:line|queue)|(?:al final de |en )?(?:la )?(?:fila|cola))$/.test(a))return 10
 if(/^(?:🛋|सोफ़ा|सोफा|الكنبة|الاريكه|소파에서)/u.test(p))return 0
 if(/^(?:✈|🛫|🛬|हवाई अड्डा|공항에서|في المطار)/u.test(p))return 1
 if(/^(?:🛏|बिस्तर|침대에서)/u.test(p))return 6
 let n=cues.findIndex(r=>r.test(a.replace(/[.!?]+$/,'')))
 return n<0?8:n
}
const size=s=>G.letters(s).length,clean=s=>s.normalize().trim().replace(/\s+/gu,' '),
 valid=(s,n)=>typeof s==='string'&&s.length<=2048&&s===clean(s)&&
 (n===16?size(s)<=31&&size(s.replace(/ /g,''))<=16&&s.split(' ').every(t=>/[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(t)):size(s)<=n)&&
 /[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&
 !/[\p{Cc}\u061c\u200e\u200f\u2028-\u202e\u2066-\u206f\ufeff\ud800-\udfff]/u.test(s)
function address(s,place=false){
 let raw=simple(s).replace(/\p{Cf}/gu,'').replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)&15))
 if(/(?:^|\s)(?:c\s*\/|c\.\s+|avda\.?\s+|cll\.?\s+|carrera\s+|kra\.?\s+|p\.\s*o\.\s*box\s*)[^;\n]{0,42}\d|[-+]?\d{1,3}\.\d{3,}\s*[,; ]\s*[-+]?\d{1,3}\.\d{3,}/u.test(raw))return true
 let a=raw.replace(/[.,،]/g,' ').replace(/\s+/g,' ').trim()
 if(/\b(?:p ?o box|apartado postal|codigo postal|zip code)\s*\d|\b\d{1,6}[a-z]?[ -]+(?:[\p{L}\d'-]+ ){1,5}(?:st|street|road|rd|ave|av|avenue|blvd|boulevard|way|drive|dr|lane|ln|ct|court|pl|place|pkwy|circle|crescent|terrace|highway|hwy|calle)\b|\b(?:calle|callejon|avenida|av|carrera|cra|paseo|plaza|camino|privada|blvd|rua|via|street|rue|avda|cll|kra)\b.{0,47}\d|\b[\p{L}]+\s+(?:road|rd|ave|street|st|lane|dr)\s+#?\d|شارع.{0,22}[0-9٠-٩]|[로길]\s?\d+|\b\d+[a-z]? (?:rue|avenue|calle|avda|paseo) /u.test(a))return true
 if(cues.some(r=>r.test(a))||/^(?:room|habitacion|cuarto|sala|turno|fila|row|mesa|table|and[eé]n|platform|track|piso|ward|gate|asiento|seat|vuelo|flight) #?\d{1,5}[a-z]?$/.test(a))return false
 if(/^(?:reforma|insurgentes|juarez|hidalgo|gran via|libertad|corrientes|santa fe|mayor) \d+[a-z]?$/.test(a))return true
 if(!place)return false
 if(/^[\p{L}]+ n[oº°]\s*\d{1,6}[a-z]?$/u.test(a))return true
 return /^(?:\d{1,6}[a-z]?\s+[\p{L}]+|(?:c\/|calle|callejon|avenida|av|paseo|carrera|cra|privada|blvd|rue|شارع) .+)|(?:^| )[\p{L}]+ (?:street|st|avenue|av|ave|road|rd|blvd|drive|lane|ln|way|terrace|boulevard)$|(?:#|n[º°])\s*\d|^[\p{L}]+ \d{3,}$|^\d{4,}$|^[\p{L}]+ [\p{L}]+ [0-9]{2,}[a-z]?$/u.test(a)
}
// Six inks, two overprints and the little white holes in the weave.
let g
const navy='#153447',ink='#172f3e',aqua='#57b9ba',teal='#167e85',green='#246654',leaf='#8fac51',
 sky='#8bd3cd',yellow='#ffc44c',sand='#ffdf8a',ivory='#fff1cf',milk='#fff9e6',orange='#f27b38',
 red='#cd4031',rust='#9b3330',rose='#f4a68b',purple='#694458',brown='#774135'
function sheet(w,h){let c=el('canvas');c.width=w;c.height=h;return c}
function use(c,fn){let last=g;g=c.getContext('2d');g.save();g.lineCap=g.lineJoin='round'
 try{fn()}finally{g.restore();g=last}return c}
function at(x=0,y=0,z=1,r=0,h=z){g.save();g.translate(x,y);g.rotate(r);g.scale(z,h)}
function up(){g.restore()}
function fill(f,b,n=3){if(f){g.fillStyle=f;g.fill()}if(b){g.strokeStyle=b;g.lineWidth=n;g.stroke()}}
function R(f,x,y,w,h,r=0,b,n){g.beginPath();if(r&&g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);fill(f,b,n)}
function O(f,x,y,w,h=w,r=0,b,n){g.beginPath();g.ellipse(x,y,w,h,r,0,T);fill(f,b,n)}
const paths=new Map()
function shape(d){
 if(!paths.has(d)){let q=new Path2D('M'+d);if(paths.size<640)paths.set(d,q);return q}
 return paths.get(d)
}
function P(f,d,b,n=3){let p=shape(d);if(f){g.fillStyle=f;g.fill(p,'evenodd')}if(b){g.strokeStyle=b;g.lineWidth=n;g.stroke(p)}}
const L=(b,d,n=3)=>P(null,d,b,n)
function grad(x,y,X,Y,...a){let z=g.createLinearGradient(x,y,X,Y);a.forEach((s,i)=>z.addColorStop(i/(a.length-1),s));return z}
function clip(x,y,w,h){g.beginPath();g.rect(x,y,w,h);g.clip()}
function text(s,x,y,size,w,col=ink,font='Jost,system-ui,sans-serif',weight='700',dir=G.way(s)){
 g.font=weight+' '+size+'px '+font;g.textAlign='center';g.textBaseline='middle';g.direction=dir
 g.fillStyle=col;g.fillText(s,x,y,w)
}
function rnd(i){return ()=>((i=Math.imul(i,1664525)+1013904223>>>0)/4294967296)}
let cloth
function linen(w,h,alpha=1){
 if(!cloth)cloth=use(sheet(360,320),()=>{
  let m=g.createImageData(360,320),r=rnd(953)
  for(let y=0;y<320;y++)for(let x=0;x<360;x++){
   let i=(y*360+x)*4,a=(x+floor(y/4)*2)%4,b=y%4,v=(r()-.47)*.19+(a===0?.09:a===2?-.069:0)+(b===0?.074:b===3?-.06:0)
   m.data.fill(v>0?255:2,i,i+3);m.data[i+3]=abs(v)*255
  }
  g.putImageData(m,0,0)
  for(let j=0;j<450;j++)R(j%2?'#fff4cc49':'#4a1b1018',r()*360,r()*320,r()*5+1,1)
 })
 at();g.globalAlpha*=alpha;R(g.createPattern(cloth,'repeat'),0,0,w,h);up()
}
function gem(x,y,z,f=ivory,r=0){at(x,y,z,r);P(f,'0 -1Q.1 -.09 .78 0Q.1 .09 0 1Q-.1 .09 -.78 0Q-.1 -.09 0 -1');up()}
function flash(x,y,z,f=ivory){at(x,y,z);for(let i=0;i<8;i++){g.rotate(T/8);L(f,'0 -22V-10',i%2?3:4)}up()}
function cloud(x,y,z,f=ivory){
 at(x,y,z);P(f,'-82 0Q-83 -20 -48 -19Q-29 -67 12 -35Q39 -45 48 -16Q75 -21 82 0Z')
 L(f,'-59 7H31M50 7H62',3);up()
}
function rays(x,y,n,r,f,a=0){
 at(x,y,1,a);for(let j=0;j<n;j++){g.rotate(T/n);P(f,'0 0L'+(-1.37*r/n)+' -'+r+'h'+(2.74*r/n)+'Z')}up()
}
// The shop alphabet. The empty counters cut all the way through the landscape.
const alphabet={
 A:'16 0H84L100 120H62L60 98H40L38 120H0ZM50 19L42 72H58Z',
 B:'0 0H74L96 14V49L83 58L99 70V105L77 120H0ZM38 24V47H57V24ZM38 71V96H59V71Z',
 C:'18 0H82L100 17V48H61V28H39V92H61V71H100V103L82 120H18L0 103V17Z',
 D:'0 0H72L100 22V98L72 120H0ZM38 27V93H54L61 87V33L54 27Z',
 E:'0 0H95V29H39V46H85V73H39V91H97V120H0Z',
 F:'0 0H96V30H40V50H86V80H40V120H0Z',
 G:'17 0H82L100 15V41H61V26H39V94H62V77H49V52H100V103L82 120H18L0 103V17Z',
 H:'0 0H39V44H61V0H100V120H61V76H39V120H0Z',
 I:'0 0H62V22H49V98H62V120H0V98H13V22H0Z',
 J:'11 0H96V103L78 120H17L0 103V63H35V92H56V29H11Z',
 K:'0 0H38V47L61 0H102L72 55L104 120H61L38 70V120H0Z',
 L:'0 0H42V87H94V120H0Z',
 M:'0 0H44L58 48L72 0H116V120H82V53L68 120H48L34 53V120H0Z',
 N:'0 0H38L65 60V0H100V120H61L35 61V120H0Z',
 O:'19 0H81L100 17V103L81 120H19L0 103V17ZM40 27V93H60V27Z',
 P:'0 0H79L99 17V67L82 82H40V120H0ZM40 26V56H61V26Z',
 Q:'18 0H82L100 17V94L90 104L102 120H62L59 114H18L0 96V17ZM39 26V88H61V26Z',
 R:'0 0H80L99 16V60L83 71L103 120H62L43 78H39V120H0ZM39 26V52H60V26Z',
 S:'17 0H83L100 16V40H62V25H38V42L86 52L100 65V104L82 120H18L0 104V79H38V95H62V78L14 68L0 55V16Z',
 T:'0 0H104V33H72V120H32V33H0Z',
 U:'0 0H39V90H61V0H100V103L82 120H18L0 103V17V0Z',
 V:'0 0H41L51 87L62 0H102L82 120H20Z',
 W:'0 0H35L42 68L52 0H82L92 68L99 0H134L116 120H77L67 67L57 120H18Z',
 X:'0 0H41L52 35L64 0H104L78 58L105 120H64L52 83L40 120H0L26 59Z',
 Y:'0 0H42L53 42L65 0H106L73 74V120H33V74Z',
 Z:'0 0H98V27L49 90H98V120H0V93L49 30H0Z',
 0:'18 0H82L100 16V104L82 120H18L0 104V16ZM39 26V94H61V26Z',
 1:'0 19L32 0H63V90H82V120H0V90H22V40L0 49Z',
 2:'0 17L18 0H82L100 17V59L41 93H100V120H0V75L61 41V26H39V45H0Z',
 3:'0 16L18 0H82L100 16V47L84 59L100 71V104L82 120H18L0 104V79H39V94H61V73H32V46H61V26H39V40H0Z',
 4:'37 0H92V64H105V91H92V120H54V91H0V65ZM54 26L32 64H54Z',
 5:'0 0H97V27H37V44H82L100 61V104L82 120H18L0 104V81H39V94H61V69H0Z',
 6:'18 0H80L98 16V37H61V25H39V47H82L100 62V104L82 120H18L0 104V16ZM39 71V95H61V71Z',
 7:'0 0H99V28L60 120H15L56 31H0Z',
 8:'17 0H83L100 16V47L85 59L100 72V104L82 120H18L0 104V72L15 59L0 47V16ZM38 25V47H62V25ZM38 72V95H62V72Z',
 9:'18 0H82L100 16V104L82 120H19L2 104V83H39V95H61V73H18L0 58V16ZM39 25V49H61V25Z',
 '’':'0 0H32V28L15 48H1L10 26H0Z','-':'0 46H62V76H0Z','.':'0 84H34V120H0Z','!':'0 0H43L38 78H5ZM2 88H41V120H2Z'
}
const widths={I:62,M:116,W:134,T:104,K:104,X:105,Y:106,1:82,4:105,'’':32,'-':62,'.':34,'!':43,' ':36}
// Connected brush strokes for both headings. Coordinates start at the baseline.
const script={
 G:[86,'64 -53C78 -102 1 -71 3 -18C5 14 57 -8 70 -40L52 4C37 51 -12 32 27 13Q55 -2 88 -10M43 -36Q67 -43 83 -40'],
 S:[75,'51 -51C91 -85 33 -86 18 -59C7 -40 63 -42 58 -17C54 7 -9 6 2 -12Q8 -20 20 -21M52 -6L76 -10'],
 f:[38,'-4 -5C23 -18 53 -82 33 -80C15 -79 2 20 -2 34C13 33 22 3 11 -6L40 -10M0 -40H40'],
 r:[37,'-2 -8Q12 -19 15 -42Q9 -39 14 -31L32 -35C15 0 21 8 39 -11'],
 o:[41,'28 -38C6 -42 -10 0 10 0C27 1 38 -35 27 -34C20 -32 24 -14 43 -23'],
 m:[62,'-2 -9L12 -37L2 -2C53 -78 20 -11 25 -2C72 -77 36 12 64 -10'],
 e:[35,'0 -12C32 -23 30 -45 13 -35C-5 -25 -10 18 37 -11'],
 t:[29,'-2 -9Q19 -34 27 -66C-3 -2 -1 12 31 -10M-3 -38L34 -41'],
 i:[23,'-3 -9L13 -35Q-8 20 25 -11M19 -54L18 -52'],
 n:[42,'-3 -8L12 -38L1 -2C50 -78 14 15 44 -11'],
 g:[39,'34 -34C19 -50 -8 -6 6 -2Q15 3 35 -35L17 19C9 43 -19 40 -5 25Q12 8 41 -10'],
 s:[36,'-2 -8L22 -39Q25 -42 20 -31C19 -24 29 -11 15 -3Q4 3 0 -2L38 -10'],
 a:[40,'30 -33C15 -53 -8 1 9 -1Q19 0 34 -36Q19 18 42 -11'],
 l:[24,'-3 -10C44 -73 20 -90 13 -63C1 -29 -10 17 26 -10'],
 u:[42,'-3 -9L12 -37Q-12 38 35 -37Q22 16 44 -10'],
 d:[44,'30 -33C16 -53 -9 1 9 -1Q28 -7 49 -74Q11 28 46 -11'],
 ' ':[31,'']
}
function brush(x,y,z){
 let s=say('greet'),w=[...s].reduce((a,b)=>a+script[b][0],0)
 at(x,y,z,-.057);g.transform(1,0,-.14,1,-w/2,0)
 for(let [dx,dy,f,n] of [[3,6,rust,11],[0,0,ivory,9],[-1,-1,milk,3]]){
  at(dx,dy)
  for(let b of s){let [v,d]=script[b];if(d)L(f,d,n);g.translate(v,0)}
  up()
 }
 P(red,(w-160)+' 17q165 -20 229 -44q-23 26 -229 44');up()
}
// Each cabinet has eight views. Large props are also painted in the margins.
const cabinets=[
 'cushion remote crumb sunset cat sofa lamp tea',
 'socket jet case seat coffee board ticket watch',
 'tooth mirror mint chair cup fish timer plant',
 'rose pot chair frame plant mug lamp cake',
 'car cone tree arrow clock light cup sunset',
 'washer sock basket bubbles shirt coin book watch',
 'pillow moon watch quilt cat book lamp tea',
 'clock pen mug chart chair bulb paper plant',
 'window plant tea book lamp rain moon chair',
 'window quilt coat door tea moon lamp plant',
 'called clock coat chair number watch arrow book'
].map(x=>x.split(' '))
const palettes=[
 [teal,aqua,ivory,yellow,orange,red,navy],['#255774',sky,sand,orange,red,teal,navy],
 [teal,sky,milk,sand,aqua,teal,navy],['#aa3941',rose,ivory,yellow,orange,green,navy],
 ['#3b6484',aqua,sand,orange,rust,purple,navy],[teal,sky,ivory,rose,red,teal,navy],
 ['#273359','#7681ad',rose,sand,'#bb5670',purple,navy],[green,aqua,ivory,yellow,orange,teal,navy],
 ['#276490',sky,sand,yellow,orange,teal,navy],['#415b79',sky,ivory,sand,'#d5805c','#447878',navy],
 [teal,sky,milk,yellow,orange,purple,navy]]
function leafSprig(x,y,z,r=0,col=green){
 at(x,y,z,r)
 L(col,'0 0Q8 -45 -5 -112',6)
 for(let j=0;j<4;j++)for(let k of [-1,1]){
  at(2,-11-j*23,k*(1-j*.11),-.07*k,1-j*.09)
  P(col,'1 0Q9 -31 49 -32Q34 -1 1 0');L('#ffe99c80','6 -3L34 -23',2);up()
 }
 up()
}
function flower(x,y,z,col=red){
 at(x,y,z)
 for(let i=0;i<7;i++){g.rotate(T/7);O(col,0,-14,9,15)}
 O(orange,0,0,11);O(yellow,-2,-2,8);up()
}
function cup(col){
 O(col,39,2,20,22,0,ink,5);O(ivory,39,2,11,12,0,ink)
 P(col,'-37 -22H34L29 24Q26 42 -21 36Q-35 32 -37 -22Z',ink,5)
 O(brown,-2,-22,35,8,0,ivory,5);gem(-3,8,15,ivory)
 L(milk,'-13 -35q-11 -11 -1 -24M9 -35q12 -11 0 -28',5)
}
function chair(){
 for(let j of [-1,1])L(brown,j*32+' 11l'+j*9+' 40',10)
 R(orange,-39,-56,78,79,16,ink,5);R(yellow,-27,-42,54,54,12)
 R(red,-48,1,96,25,10,ink,5)
}
function item(k,x,y,z,r=0){
 at(x,y,z,r)
 switch(k){
 case 'cat':
  P(orange,'-44 -5L-47 -54L-19 -33Q-2 -39 17 -33L44 -56L41 -4C53 50 -53 50 -44 -5Z',ink,5)
  P(rose,'-39 -40L-35 -21L-26 -28ZM36 -42L32 -21L24 -29Z')
  for(let i=-1;i<=1;i++)P(rust,(i*13-6)+' -32l7 19l6 -19')
  for(let j of [-1,1]){at(17*j,1);L(ink,'-9 -3Q0 5 9 -3',5);O(sand,-6*j,13,15,10);up()
   at(0,0,j,0,1);L(ink,'32 7L59 3M31 14L58 20',3);up()}
  P(ink,'-6 6H6L0 12Z');L(ink,'-10 16Q-4 20 0 13Q5 19 10 16',3)
  O(orange,-28,40,17,12,0,ink,4);O(orange,26,40,17,12,0,ink,4);break
 case 'remote':
  at(0,0,1,.28);R(ink,-27,-61,54,122,11,ivory,4);O(red,-13,-46,7);R(aqua,2,-51,17,9,2)
  for(let i=-1;i<=1;i++)for(let j=0;j<3;j++)O(ivory,14*i,-25+14*j,4)
  O(sky,0,30,17);O(ink,0,30,10);up();break
 case 'sofa':case 'sunset':
  if(k==='sunset'){O(yellow,9,-28,41);for(let j=0;j<4;j++)R(orange,-38,-30+j*10,98,4)}
  R(red,-48,-23,96,57,13,ink,5);R(orange,-34,-16,68,40,10)
  R(red,-44,7,88,30,11,ink,4)
  for(let j of [-1,1]){R(rust,44*j-13,-7,26,49,12,ink,5);O(rose,44*j,-2,10,6);R(sand,j*16-14,7,28,9,4)}
  break
 case 'crumb':
  P('#c36624','-49 28L-38 -11L-12 -46L16 -42L42 -11L51 24L37 42H-35Z',ink,5)
  P(yellow,'-46 22L-35 -12L-14 -43L15 -38L35 -13L20 15L-7 25Z')
  for(let i=0;i<8;i++)O(brown,28*sin(5*i),-2+23*cos(i*2),i%3+3)
  O(yellow,56,39,7);O(orange,-49,44,6);gem(40,-40,18);break
 case 'pillow':case 'cushion':
  P(k==='pillow'?ivory:red,'-53 -44Q-1 -25 51 -44Q39 -2 52 43Q-1 31 -50 43Q-38 0 -53 -44Z',ink,5)
  L(k==='pillow'?teal:sand,'-42 -34Q0 -19 41 -34Q31 0 40 34Q-2 24 -40 34Q-31 0 -42 -34Z',4)
  gem(0,0,21,k==='pillow'?aqua:yellow);break
 case 'quilt':
  R(ivory,-48,-44,96,88,6,ink,5)
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){at(a*29,b*26);P((a+b)%2?red:aqua,'-14 13V-12H14Z');P((a+b)%2?yellow:teal,'-13 13H14V-11Z');up()}break
 case 'moon':P(sand,'10 -51C-57 -59 -66 42 -2 46Q32 49 48 10C4 32 -17 -19 10 -51',ink,4);gem(25,-26,19);break
 case 'socket':
  R(ivory,-40,-52,80,104,9,ink,5)
  for(let j of [-1,1]){O(sand,0,24*j,21,19,0,brown,3);for(let d of [-1,1])R(ink,7*d-3,j*24-11,6,13,2);O(ink,0,24*j+9,4)}
  flash(41,-49,.7,yellow);break
 case 'jet':
  at(0,0,1,-.41)
  P(milk,'-63 -25L-49 -26L-33 -9H-8L-30 -57L-13 -55L20 -10Q63 -13 65 1Q63 10 21 11L-17 52H-33L-10 10L-48 6Z',ink,4)
  P(red,'-60 -23L-51 -24L-36 -10L-55 -8Z');L(teal,'-39 2H55',5);up();break
 case 'case':case 'board':
  L(ink,'-18 -23V-53H18V-23',8);R(k==='case'?red:ink,-52,-31,104,77,10,ink,5)
  if(k==='case'){for(let j of [-1,1])R(sand,j*32-5,-30,10,75);O(ivory,1,0,17);gem(1,0,15,teal)}
  else for(let j=-1;j<=1;j++){L(ivory,'-40 '+(j*19+7)+'h55',5);O(j?yellow:red,35,j*19+7,5)}break
 case 'seat':case 'chair':case 'coat':
  chair()
  if(k==='coat'){P('#466491','-38 -53L-8 -64L30 -54L40 37L-5 51L-29 -6L-48 18L-56 7Z',ink,5)
   L(sky,'-28 -52L-8 -26L16 -57M-8 -25L1 42',4);O(sand,5,0,4);O(sand,9,19,4)}break
 case 'cup':case 'mug':case 'tea':case 'coffee':cup(k==='coffee'||k==='tea'?red:teal);break
 case 'lamp':L(ink,'0 -7V43M-31 46H31',9);P(red,'-25 -50H25L46 1H-46Z',ink,5);L(yellow,'-10 -45L-21 -4M8 -45L22 -4',5);O(sand,0,3,41,7);break
 case 'watch':case 'timer':case 'clock':
  if(k!=='clock'){for(let i of [-1,1])O(red,i*31,-36,23,17,i*.53,ink,5);L(ink,'-21 33L-30 49M21 33L30 49',8)}
  O(k==='clock'?teal:red,0,0,46,46,0,ink,5);O(ivory,0,0,37)
  for(let j=0;j<12;j++){g.rotate(T/12);R(ink,-2,-33,4,6)}
  L(ink,'-18 -9L0 0L9 -25',6);O(red,0,0,5);break
 case 'plant':case 'rose':
  leafSprig(0,20,.73,-.1);if(k==='rose'){flower(-18,-28,1.02,red);flower(22,-47,.77,orange)}
  P(red,'-37 7H37L26 52H-26Z',ink,5);R(orange,-41,-2,82,14,3,ink,4);gem(0,30,12);break
 case 'pot':
  R(red,-48,-11,96,55,17,ink,4);L(ink,'-59 3H-43M42 3H60M-45 -15H45M-9 -24H9',8);L(ivory,'-32 4V23M-14 -32q-12 -12 0 -28M12 -33q-10 -10 0 -23',5);break
 case 'cake':
  R(orange,-44,-18,88,57,8,ink,5);R(ivory,-43,11,86,8);R(milk,-45,-24,90,17,8,ink,3)
  for(let i=-1;i<=1;i++)O(red,i*27,-31,11,10,0,ink,3)
  L(ink,'-51 41H51',6);break
 case 'light':R(ink,-27,-62,54,124,9,yellow,5);for(let j=-1;j<=1;j++)O([red,yellow,leaf][j+1],0,j*37,15);break
 case 'cone':P(orange,'-41 41L-11 -55H11L41 41Z',ink,5);R(ink,-54,38,108,12,4);P(ivory,'-16 -24H16L21 -6H-22ZM-27 10H27L33 27H-32Z');break
 case 'car':
  R(red,-49,-15,98,49,12,ink,6);P(sky,'-40 -13L-27 -44H25L40 -13Z',ink,6)
  for(let i of [-1,1]){R(ink,i*34-10,25,20,20,4);O(sand,i*32,6,10,10,0,ink,3)}L(ink,'-14 12H14',5);break
 case 'tree':L(brown,'0 49V-35',10);P(green,'-55 18L-27 -10L-40 -11L0 -62L44 -9L31 -8L57 18Z',ink,4);break
 case 'mint':case 'coin':
  O(yellow,0,0,45,45,0,ink,6);O(k==='mint'?red:orange,0,0,37,37,0,ivory,4)
  if(k==='mint'){for(let i=0;i<7;i++){g.rotate(T/7);P(ivory,'0 0Q4 -24 26 -23L35 -11Q11 -12 0 0')}}else gem(0,0,29);break
 case 'tooth':
  P(milk,'-43 -19C-48 -55 -21 -56 0 -43C27 -57 52 -54 42 -17C32 4 37 50 19 51C6 50 14 13 0 13C-13 13 -4 52 -19 51Q-34 52 -43 -19Z',ink,5)
  gem(33,-43,24,yellow);L(aqua,'-29 -19Q-33 -38 -16 -35',5);break
 case 'mirror':L(ink,'-37 52L11 -21',13);O(sky,12,-22,33,33,0,ink,6);L(ivory,'-6 -20L14 -39M0 -9L24 -32',6);break
 case 'fish':P(orange,'-58 0Q-16 -53 27 -14L56 -31V31L27 14Q-16 54 -58 0Z',ink,5);O(ink,-29,-5,5);L(ivory,'-9 -24Q9 0 -8 24',7);break
 case 'washer':
  R(milk,-43,-54,86,108,7,ink,6);R(teal,-38,-49,76,19,3);O(red,23,-40,7);O(ink,0,8,34);O(aqua,0,8,26)
  P(milk,'-24 7Q-10 -7 2 6Q13 13 24 5C23 37 -24 37 -24 7');break
 case 'basket':
  for(let i=-1;i<=1;i++)O(i===1?yellow:i?red:teal,i*22,-13,22,33,.21*i,ink,4)
  P(orange,'-53 -9H53L39 43H-39Z',ink,5);for(let i=-3;i<=3;i++)R(sand,i*11-3,2,6,30,2);break
 case 'bubbles':
  for(let [a,b,c] of [[-21,18,29],[18,-26,23],[35,31,10],[-31,-32,11]]){O('#94d9d8',a,b,c,c,0,ivory,4);O(milk,a-c/3,b-c/3,c*.22)}break
 case 'shirt':P(red,'-28 -44L-55 -13L-33 4L-25 -7V46H26V-7L33 4L55 -13L28 -44L13 -48Q0 -19 -13 -48Z',ink,5);gem(0,9,17);break
 case 'sock':P(red,'-6 -50H39L38 27Q37 52 8 52H-38Q-66 20 -28 9L-6 4Z',ink,5);R(ivory,-11,-56,55,21,3,ink);L(sand,'-3 -20H36M-3 -7H36',5);break
 case 'arrow':case 'exit':
  L(ink,'-3 50V-3',10);P(k==='exit'?green:red,'-59 -32H17V-52L61 -10L17 31V12H-59Z',ivory,5);L(ivory,'-37 -10H25M12 -23L26 -10L12 2',6);break
 case 'window':case 'frame':case 'door':
  R(k==='door'?teal:sky,-41,-53,82,111,3,ink,6)
  if(k==='door'){O(yellow,21,4,6);L(sand,'-39 51H39',8)}
  else{O(yellow,16,-25,14);P(green,'-38 26L-11 -18L39 34V55H-38Z')
   if(k==='window')L(milk,'0 -50V55M-37 0H37',7)}break
 case 'rain':P(ivory,'-53 -15Q-54 -34 -29 -38Q0 -80 28 -35Q51 -36 52 -15Z',ink,4)
  for(let i=-2;i<=2;i++)L(teal,(i*18+5)+' -2l-9 32',7);break
 case 'elbow':L(ink,'-37 -41L-11 28L43 -11',48);L(red,'-37 -41L-11 28L43 -11',39);O(brown,-13,27,17,12,.45,ivory,3);break
 case 'bulb':O(yellow,0,-10,38,38,0,ink,5);R(ink,-16,21,32,32,6);gem(0,-11,27);break
 case 'pen':at(0,0,1,.5);R(yellow,-14,-57,28,92,3,ink,5);P(ivory,'-14 34L0 60L14 34Z',ink,4);R(red,-14,-57,28,21,4);up();break
 case 'number':case 'called':
  at(0,0,1,-.16)
  R(ivory,-53,-37,106,74,7,ink,5)
  L(rust,'-43 -26H43M-43 26H43',4)
  text(k==='called'?'02':'98',0,0,46,81,ink)
  up();break
 case 'book':case 'paper':case 'chart':case 'ticket':
  at(0,0,1,-.16)
  R(k==='book'?red:ivory,-42,-50,84,100,5,ink,5)
  if(k==='chart'){L(teal,'-28 23L-9 -9L5 6L27 -30',8);L(red,'10 -28H27V-11',5)}
  else{for(let i=0;i<3;i++)L(k==='book'?ivory:teal,'-26 '+(i*13-28)+'h52',6);gem(2,22,16,k==='book'?yellow:red)}
  up();break
 }
 up()
}
function vista(i,j,b,letter=''){
 const p=palettes[i],k=cabinets[i][j%8],x=b/2
 R(grad(0,0,0,120,p[0],p[1],p[2],p[3]),-40,-30,b+80,174)
 let side=j%2?1:-1
 O(sand,x-side*.24*b,32,19);cloud(x+side*b*.3,26,.32)
 cloud(x-side*b*.29,45,.22,milk)
 for(let h=0;h<3;h++){
  at(x,64+h*22,1,side*.04*(1-h))
  P(p[4+h],'-160 21Q-76 -34 -29 -8Q-2 6 29 -9Q69 -27 155 13V106H-160Z')
  L(sand,'-147 31Q-72 -24 -29 -4Q-2 10 29 -5Q69 -23 155 17',1.5)
  up()
 }
 for(let q=0;q<9;q++)R('#ffefc582',q*31%99,98+q*19%21,11+q%5,1.3)
 let [cx,y,z]=({
  T:[52,64,.39],A:[23,78,.3],B:[20,58,.33],C:[20,58,.36],D:[19,59,.35],E:[26,60,.35],F:[28,64,.38],G:[19,59,.33],H:[50,60,.42],I:[31,60,.31],J:[74,61,.36],K:[29,59,.45],L:[21,61,.37],M:[56,75,.32],N:[52,61,.41],O:[20,62,.35],P:[20,57,.34],Q:[20,59,.34],R:[21,62,.34],S:[52,60,.35],U:[20,65,.34],V:[29,62,.31],W:[33,92,.25],X:[52,60,.46],Y:[53,65,.38],Z:[51,60,.35],0:[20,60,.35],1:[42,53,.36],2:[53,62,.3],3:[75,57,.38],4:[72,57,.34],5:[24,59,.34],6:[20,60,.34],7:[44,15,.23],8:[50,60,.32],9:[78,56,.33]
 })[letter]||[x,64,.66]
 let px=b-cx
 if(/[OUDQB0]/.test(letter)){
  item(cabinets[i][(j+3)%8],px,85,.24,.09)
  gem(px,44,6)
 }
 O('#371f3659',cx,y+z*46,51*z,10*z)
 item(k,cx,y,z,side*.06)
 gem(x-12,17,5,milk);gem(b*.8,103,6,sand);gem(b*.24,104,4,milk)
}
function splitPlace(s){
 let a=s.split(' ')
 if(a.length<2){
  let letters=G.letters(s)
  if(letters.length<=9||!letters.every(c=>/^[\p{Script=Latin}\p{Script=Hangul}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Nd}\p{Extended_Pictographic}\p{Regional_Indicator}]/u.test(c)))return [s]
  let mid=round(letters.length/2)
  return [letters.slice(0,mid).join(''),letters.slice(mid).join('')]
 }
 let at=1,best=Infinity
 for(let i=1;i<a.length;i++){
  let d=abs(size(a.slice(0,i).join(' '))-size(a.slice(i).join(' ')))
  if(d<best){best=d;at=i}
 }
 return [a.slice(0,at).join(' '),a.slice(at).join(' ')]
}
function latin(s){
 let row=[],x=0
 for(let c of G.letters(s)){
  let [v,...marks]=Array.from(c.normalize('NFD'))
  if(v==="'")v='’'
  if(marks.length>1||(!alphabet[v]&&v!==' ')||marks.some(m=>!'\u0301\u0300\u0303\u0308\u0302'.includes(m)))return
  let w=widths[v]||100
  if(v!==' ')row.push({v,w,x,mark:marks[0]})
  x+=w+(v===' '?0:16)
 }
 return {w:x-16,row}
}
function accent(mark,w){
 if(!mark)return
 at(w/2,0)
 let d=({'́':'-16 -6L3 -22H25L5 -6Z','̀':'15 -6L-3 -22H-24L-5 -6Z','̃':'-30 -9Q-22 -27 0 -19Q17 -13 28 -24L26 -10Q19 -3 -1 -9Q-18 -15 -30 -5Z','̈':'-24 -22H-7V-7H-24ZM7 -22H24V-7H7Z','̂':'-26 -7L-8 -22H8L26 -7H10L0 -12L-10 -7Z'})[mark]
 P(red,d,navy,6);P(sand,d,ivory,2);up()
}
function latinLine(q,y,h,i,j){
 let sx=min(1300/q.w,h/120*1.37),sy=h/120,w=sx*q.w
 at(750-w/2,y,sx,0,sy)
 let t=max(.86,sy/sx),d=3*min(1.35,t)
 for(let [dx,dy,f,b,n] of [[d*2,12,red,navy,6],[d*1.7,10,rust,rust,3],[d,6,orange,red,5],[d*.55,4,red,navy,4],[0,0,ivory,navy,7],[0,0,ivory,ivory,4]]){
  for(let a of q.row){at(a.x+dx,dy);P(f,alphabet[a.v],b,n);up()}
 }
 for(let a of q.row){
  at(a.x,0)
  g.save();g.clip(shape(alphabet[a.v]),'evenodd');vista(i,j++,a.w,a.v);g.restore()
  L(ivory,alphabet[a.v],3.2)
  L(navy,alphabet[a.v],1.2);accent(a.mark,a.w);up()
 }
 up();return w
}
// Shape a whole line, including joins, combining marks and color emoji, before applying the paint.
function nativeLine(s,y,h,i,j){
 let dir=G.way(s),n=G.letters(s).length
 let font='700 220px Jost,system-ui,"Noto Sans Arabic","Noto Sans Devanagari","Noto Sans CJK KR","Apple Color Emoji","Noto Color Emoji",sans-serif'
 at()
 g.font=font;g.textAlign='left';g.direction=dir;g.textBaseline='alphabetic'
 let m=g.measureText(s),x=m.actualBoundingBoxLeft||0,b=m.actualBoundingBoxAscent??175
 let uw=max(1,x+m.actualBoundingBoxRight||m.width),hh=max(1,b+(m.actualBoundingBoxDescent??45))
 let limit=/^\p{P}+$/u.test(s)?min(h,160):h
 let w=min(1260,limit*uw/hh),z=min(limit,w*hh/uw*1.42)
 let sx=w/uw,sy=z/hh
 let tile=sheet(Math.ceil(uw)+4,Math.ceil(hh)+4)
 use(tile,()=>{
  g.scale(1/sx,1/sy)
  let count=max(1,round(w/z*1.2)),cell=w/count
  for(let k=0;k<count;k++){
   at(k*cell,0,cell/100,0,z/120)
   clip(-1,0,102,121)
   vista(i,j+(dir==='rtl'?count-1-k:k),100)
   up()
  }
  R('#12314b82',0,0,w+4,z+4)
 })
 g.translate((1500-w)/2,y+(h-z)/2)
 g.scale(sx,sy)
 if(/\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20e3/u.test(s)){
  // Color fonts may ignore strokeText. Outline the alpha of the complete shaped line.
  let mask=use(sheet(Math.ceil(w)+16,Math.ceil(z)+16),()=>{
   at(8,8,sx,0,sy);g.font=font;g.direction=dir;g.textAlign='left';g.textBaseline='alphabetic'
   g.fillText(s,x,b);up()
  })
  for(let [color,r] of [[navy,8],[ivory,5]]){
   use(mask,()=>{g.globalCompositeOperation='source-in';R(color,0,0,mask.width,mask.height)})
   for(let k=0;k<12;k++)g.drawImage(mask,(-8+r*cos(k*T/12))/sx,(-8+r*sin(k*T/12))/sy,mask.width/sx,mask.height/sy)
  }
  mask.width=mask.height=1
 }
 let edge=min(1.65,16/max(sx,sy))
 for(let [f,dx,dy,r] of [[navy,3,7,9],[red,2,5,6],[navy,0,0,11],[ivory,0,0,7],[navy,0,0,3]]){
  g.strokeStyle=f;g.lineWidth=edge*r
  g.strokeText(s,x+dx*edge,b+dy*edge)
 }
 g.fillStyle=g.createPattern(tile,'repeat')||navy
 g.fillText(s,x,b)
 up();tile.width=tile.height=1
 return w
}
function skyPaper(i){
 const p=palettes[i]
 R('#f6e5bb',0,0,1500,1000)
 R(p[0],29,29,1442,942);R(ivory,34,34,1432,932)
 at();clip(43,43,1414,914)
 R(grad(0,43,0,960,p[0],p[1],p[2],p[3]),43,43,1414,914)
 rays(756,791,32,1700,'#fff3bf48',.05)
 for(let [x,y,z] of [[86,550,2.45],[1344,404,2.04],[301,685,1.53],[1382,700,2.3],[107,228,1.48],[1250,285,1.06]])cloud(x,y,z,'#fff2cfb8')
 for(let j=0;j<3;j++){
  at(750,822+j*68,1,j%2?-.033:.03)
  P(p[4+j],'-780 -140Q-541 33 -262 -29T288 -6Q581 -22 800 -157V400H-780Z')
  L(sand,'-784 -132Q-541 41 -262 -21T288 2Q581 -14 800 -149',4)
  up()
 }
 for(let j=0;j<2;j++){
  at(j?1454:46,957,j?-1:1,0,1)
  for(let k=0;k<5;k++){at(4,3,2.96-k*.26,.11+k*.31);P(j?navy:teal,'0 0Q-5 -65 27 -90Q41 -42 0 0');L(aqua,'4 -7L24 -78',1.6);up()}
  up()
 }
 for(let [x,y,z] of [[142,143,23],[238,187,13],[1131,167,17],[1342,131,38],[1212,124,9],[104,323,14],[1384,641,19],[336,114,9]])gem(x,y,z,milk)
 up()
}
function capitals(s){
 let upper=s.toUpperCase()
 return size(upper.replace(/ /g,''))<=16?upper:s
}
function front(p,i,width=1500){
 let a=splitPlace(capitals(p)),single=a.length===1
 return use(sheet(width,round(width*2/3)),()=>{
  g.scale(width/1500,width/1500);skyPaper(i)
  at(750,500);g.transform(1,-.056,0,1,0,0);g.translate(-750,-500)
  let j=0
  for(let [row,s] of a.entries()){
   let q=latin(s),h=single?min(536,215+1450/size(s)):row?266:240
   let y=single?564-h/2:row?584:257
   if(q?.row.some(a=>a.mark)){y+=h*.18;h*=.82}
   let w=q&&q.row.length&&q.row.some(a=>!['.','’','-'].includes(a.v))?latinLine(q,y,h,i,j):nativeLine(s,y,h,i,j)
   if(row===0&&w<1050){
    let m=(1340-w)/2,z=min(2.45,(m-12)/121)
    for(let k of [-1,1]){
     let x=750+k*(w/2+m*.52),a=k===1?(i===0?'cat':cabinets[i][1]):cabinets[i][0]
     at(x,y+h*.54,z,k*.16)
     O(ivory,0,0,56,56,0,navy,3);O(i===0?yellow:palettes[i][3],0,0,51)
     item(a,0,3,.82);up()
    }
   }
   j+=size(s.replace(/ /g,''))
  }
  up()
  brush(737,166,1.32)
  linen(1500,1000)
 })
}
// His traveling days are over. The hat still gets an outing.
function hat(x,y,z,r){
 at(x,y,z,r)
 P(yellow,'-64 2Q-58 -58 -27 -61Q23 -68 40 -49L59 4Z',ink,5)
 for(let j=0;j<4;j++)L('#e48c37',(-43+j*22)+' -41l17 19',2)
 P(red,'-57 -21Q0 -10 51 -24L58 -3Q0 14 -63 0Z',ink,3)
 P(sand,'-103 -6Q-56 -1 12 -4Q69 -8 101 -18Q104 9 43 14Q-88 23 -103 -6Z',ink,5)
 L(orange,'-81 0Q10 16 88 -9',3)
 up()
}
function gull(x,y,z,off=false,lick=0){
 at(x,y,z)
 O('#152d3750',-12,142,115,13)
 for(let j of [-1,1]){
  at(j*32,92,1,j*.1)
  P(orange,'-7 -17H7L4 30Q44 29 46 43L24 40L15 45L-11 41Z',ink,4)
  L(yellow,'1 24V1',3);up()
 }
 P(navy,'-49 36L-155 21L-132 48L-148 51Q-89 89 -22 69Z',ink,4)
 P(milk,'-55 -26C-53 -130 62 -146 75 -70Q77 -58 69 -38C69 -2 116 46 68 90C24 131 -65 118 -99 70Q-128 24 -55 -26Z',ink,5)
 P('#afd0cf','-96 34Q-46 118 45 87Q79 75 87 39Q89 106 5 111Q-96 116 -102 46Z')
 P(red,'-48 -26Q7 4 70 -24L75 -6Q15 27 -61 -10Z',ink,4)
 for(let j=0;j<5;j++)O(milk,-36+j*23,1-6*((j-2)/2)**2,3)
 P(red,'-43 -15Q-80 -39 -117 -24L-100 -15L-111 1Q-75 -13 -54 -6Z',ink,4)
 P('#7d9eab','-27 -3Q35 15 -17 52Q-79 89 -121 40Q-90 44 -79 27Q-52 -6 -27 -3Z',ink,5)
 L(milk,'-21 16Q-48 46 -86 44M-22 34Q-42 51 -61 53',5)
 O('#fbb092',18,-43,16,9,-.12)
 if(lick>.25)L(ink,'11 -61q10 -11 20 -1',5)
 else{O(ink,23,-63,7,10);O('white',25,-67,2.7)}
 L(ink,'10 -83q10 -7 19 -2',4)
 at(50,-51,1,lick*.22)
 P(orange,'-9 -3L75 6Q33 34 -8 -1Z',ink,4)
 if(lick>0){at(35,11,1,.4,lick);P('#ec776c','0 0Q17 47 27 30Q37 16 16 0Z',ink,3);up()}
 P(yellow,'6 -23Q90 -18 85 12L6 4Q-4 1 -8 -7Z',ink,4)
 L(ivory,'20 -15L50 -10',3);O(brown,17,-7,5,2,.1);P(red,'58 6Q66 -15 75 9Z')
 up()
 if(!off)hat(-1,-104,1,-.115)
 else{L(ink,'-24 -106q17 -18 28 -5M-13 -104q3 -23 -11 -16',4);hat(-86,78,.66,-.48)}
 up()
}
function postage(off){
 at(1298,172,1,.046)
 R('#78442233',-103,-120,220,261)
 R(milk,-110,-126,220,259)
 for(let k of [-1,1]){
  for(let j=-5;j<=5;j++)O('#edd8af',j*20,k*130+4,6)
  for(let j=-6;j<=6;j++)O('#edd8af',k*110,j*20+4,6)
 }
 R(teal,-95,-111,190,230,1,navy,3)
 R(sky,-85,-101,170,210,0,ivory,3);O(yellow,0,-3,78)
 gull(4,4,.59,off)
 for(let j of [-1,1])gem(j*67,-85,10,milk)
 up()
}
function clockTime(){
 let d=new Date
 return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,16)
}
function timeLabel(s){return s.slice(8,10)+' · '+s.slice(5,7)+' · '+s.slice(0,4)+'   '+s.slice(11)}
function cancelInk(q){
 at(1090,254,1,-.22)
 let f='#252d48'
 g.globalAlpha=.82
 for(let i=-2;i<=2;i++)L(f,'155 '+(i*21)+'q31 -19 59 -3t61 -1t61 1t59 1',5)
 O(null,0,0,153,153,0,f,7);O(null,0,0,141,141,0,f,2)
 for(let j of [-1,1]){L(f,'-128 '+(j*54)+'h256',4);gem(0,j*119,9,f)}
 let a=splitPlace(capitals(q.place))
 a.forEach((s,j)=>text(s,0,-(a.length===1?81:93)+j*29,32,190,f))
 text(q.time.slice(11),0,2,70,224,f)
 text(timeLabel(q.time).split('   ')[0],0,86,26,200,f)
 up()
}
function back(q,stamp=true,marked=true){
 return use(sheet(1500,1000),()=>{
  R(grad(0,0,1500,1000,'#f0d5a7','#fff5d9','#f4dfba'),0,0,1500,1000)
  R(null,26,27,1448,946,1,'#bf8c6a',2)
  for(let i=0;i<82;i++){
   at(i*18.6,0);P(i%2?red:teal,'0 5H10L4 17H-6Z');P(i%2?red:teal,'0 983H10L4 995H-6Z');up()
  }
  L('#b07351','826 63V939M834 63V939',2)
  text(say('post'),425,102,47,407,teal,'Georgia,serif')
  for(let i of [-1,1]){
   at(425,102,i,0,1);gem(176,0,12,red);L(teal,'201 0H332M203 7H311',3);up()
  }
  text(say('to'),1149,552,39,414,teal,'Georgia,serif','italic')
  L('#b88e72','905 713H1400M905 823H1400',3)
  g.font='500 68px Jost,system-ui,sans-serif'
  let names=g.measureText(q.to).width>484?splitPlace(q.to):[q.to]
  names.forEach((name,index)=>text(name,1152,666+110*index,68,484,navy,undefined,'500',G.way(q.to)))
  gem(1152,894,19,red);for(let x of [1111,1193])gem(x,894,9,teal)
  at(424,493,1,-.032)
  if(q.kind!==9){
   text(say('wish'),0,-254,54,655,navy,'Georgia,serif','italic')
   if(q.cross)L(red,'-249 -241Q-62 -249 242 -266Q141 -247 -246 -256',6)
  }
  let a=G.fold(q.note,21,7),n=min(72,568/a.length)
  a.forEach((s,j)=>{
   let y=(j-(a.length-1)/2)*n*1.21+(q.kind===9?0:76)
   L('#cfb590','-346 '+(y+n*.53)+'h692',2)
   text(s,0,y,n,679,'#22395b',undefined,'500',G.way(q.note))
  })
  up()
  if(stamp)postage(q.kind===9)
  else{
   at(1298,172,1,.046)
   g.setLineDash([8,6]);R(null,-101,-119,202,240,0,'#aa795c',3);up()
  }
  if(marked)cancelInk(q)
  linen(1500,1000,.8)
 })
}
const pockets=new Map()
function stock(i){
 i=mod(i,9)
 if(!pockets.has(i)){
  let k=i!==8?front(say('p'+i),i,660):use(sheet(660,440),()=>{
   R(ivory,0,0,660,440);R(null,16,16,628,408,0,teal,4)
   brush(329,132,.75)
   for(let x of [87,573])gem(x,276,20,red)
   L(navy,'130 306Q287 294 528 292',4);L(teal,'164 323L505 310',2)
   at(403,245,1,-.71)
   P(yellow,'-105 0L-64 -13H111V13H-64Z',ink,3);R(red,87,-12,24,24);R(teal,75,-14,12,28)
   P(ink,'-105 0L-87 -6V6Z');L(orange,'-63 6H74',6);up()
   linen(660,440)
  })
  pockets.set(i,k)
 }
 return pockets.get(i)
}
function awning(w,h){
 R(grad(0,0,0,h,sky,'#fff2bd','#ed9662'),0,0,w,h)
 cloud(48,h*.25,1.6);cloud(w-98,h*.38,2)
 for(let i=0;i<w/110+1;i++){
  at(i*110-10,0)
  P('#172f3e30','0 18H110V92Q55 150 0 92Z')
  P(i%2?milk:red,'0 -4H111V71Q55 139 0 71Z')
  R(i%2?'#e8d6af':rust,0,49,111,12);up()
 }
}
function wire(d,n=9){
 L(ink,d,n+5);L('#95a298',d,n);L(ivory,d,n*.28)
}
function displayRack(pos,selected=null,remove=0){
 at();clip(0,0,1000,820);awning(1000,820)
 for(let k of [-1,1]){
  at(500,0,k,0,1)
  leafSprig(472,722,3,-.45,teal);leafSprig(462,767,2.55,-.92,green);up()
 }
 R('#e79850',0,727,1000,120);R('#fff0ab',0,728,1000,8)
 for(let j=0;j<5;j++)L('#a6453040','0 '+(747+17*j)+'l1010 -8',3)
 O('#91412b55',494,765,382,32)
 O(navy,500,752,233,27);O(teal,500,743,231,23,0,ink,5)
 wire('500 83V741',28)
 for(let y of [151,689]){
  O('#e0ac52',500,y,413,54,0,ink,9);O(teal,500,y-2,409,48,0,ivory,4)
 }
 O(yellow,500,105,27,28,0,ink,6);O(milk,493,94,8)
 let first=round(pos)
 for(let i of [first-1,first+1,first].sort((a,b)=>abs(b-pos)-abs(a-pos))){
  let d=i-pos,side=sin(K(d,-1.45,1.45)*1.02),z=1-.24*side**2
  let x=500+side*734,y=404-12*side**2,w=z*(1-.43*side**2)
  if(x+380*w<0||x-380*w>1000)continue
  at(x,y,w,side*.04,z);g.transform(1,-.044*side,0,1,0,0)
  wire('-385 236V-127Q-385 -153 -365 -153H365Q385 -153 385 -127V236')
  let face=selected&&i===0?selected:stock(i)
  for(let j=2;j>=1;j--){
   at(j*5,-j*5,1,j*.009)
   R(j===1?'#edce91':ivory,-366,-244,732,488,3,brown,3);up()
  }
  if(!remove||i!==0){
   R('#21283677',-360,-238,736,491)
   g.drawImage(face,-366,-244,732,488)
  }
  wire('-386 138V253Q-386 270 -373 270H375Q386 270 386 254V138',10)
  wire('-386 142H-340V213Q-340 222 -329 222H330Q340 222 340 212V142H386',9)
  for(let j of [-1,1]){O(yellow,j*363,141,12,12,0,navy,4);O(milk,j*363-2,138,4)}
  up()
 }
 gull(137,668,.97,!!selected&&selected.quiet===true)
 linen(1000,820,.52);up()
}
let room,roomKey
function surroundings(where){
 if(roomKey!==where||!room){
  if(room)room.width=room.height=1
  room=use(sheet(1400,1148),()=>{g.scale(1.4,1.4);paintRoom(where)})
  roomKey=where
 }
 g.drawImage(room,0,0,1000,820)
}
function paintRoom(where){
 if(where==='mat'){
  R('#b45f3d',0,0,1000,820)
  for(let j=0;j<110;j++)L(j%2?'#f4b66193':'#893c2c80','0 '+j*8+'h1000',4)
  for(let j=0;j<65;j++)L('#ffe9b13d',j*16+' 0v820',5)
  for(let j of [0,1]){at(0,j*820,1,0,j?-1:1);R(teal,0,43,1000,31);R(sand,0,55,1000,6);R(navy,0,82,1000,7);up()}
 }else if(where==='fridge'){
  R(grad(0,0,990,0,'#448888',sky,'#a8e2d9',aqua),0,0,1000,820)
  R(navy,0,50,1000,17);R(milk,0,70,1000,5);R(teal,0,78,1000,6)
  R(grad(0,0,49,0,ink,milk,sky,ink),-26,241,73,373,32,navy,4)
 }else{
  R('#f5d893',0,0,1000,820)
  for(let i=0;i<26;i++)R('#fff8d453',20+i*40,0,14,820)
  leafSprig(19,342,2.8,.27,green);leafSprig(980,554,3,-.4,teal)
  R(orange,0,664,1000,156);R(brown,0,718,1000,82);R(yellow,0,712,1000,9)
  item('clock',888,95,1.6,-.08)
 }
 linen(1000,820,.54)
}
function magnets(){
 for(let [x,f] of [[136,red],[859,yellow]]){
  O('#233c4155',x+6,148,29);O(rust,x,143,29,29,0,navy,3);O(f,x,137,29,29,0,ink,3);O(milk,x-10,124,6,4,-.6)
 }
}
// Project a bowed sheet in narrow strips. The fore edge moves before the spine.
let hand=1
function bend(p,x,y,w,u,angle=0,direction=1){
 let a=PI*u,s=sin(a),b=cos(a),side=b<0?-1:1,c=side<0?p.back:p.front
 at(x,y,w/900,angle-.073*s*direction)
 R('#1b263641',-451*abs(b)+11,-285,902*abs(b)+5,604,10)
 if(s<.002){
  R('#ab8454',-451,-298,902,605,8)
  R(ivory,-450,-300,900,604,6)
  at();P(ink,'-450 -300H450V270Q446 299 418 300H-449Z');g.clip(shape('-450 -300H450V270Q446 299 418 300H-449Z'))
  g.drawImage(c,-450,-300,900,600);up()
  P('#fff2c8cc','409 300Q444 301 450 268Q438 284 409 300')
 }else{
  let edge=t=>{let v=t*2-1,d=s*(direction*v*.13+.18*(1-v*v)),z=1+d
   return [450*b*v*z+direction*57*s*(1-v*v),z*300]}
  let [left,h]=edge(-1)
  for(let j=0;j<80;j++){
   let [right,k]=edge((j+1)/80),w=abs(right-left),l=min(left,right),ht=(h+k)/2
   if(w>.2){
    g.drawImage(c,(side>0?j:79-j)*c.width/80,0,c.width/80,c.height,l,-ht,w+1,ht*2)
    R('rgba(39,27,32,'+s*(.07+.27*(1-j/80))+')',l,-ht,w+.3,ht*2)
   }
   left=right;h=k
  }
  R('#eed7ad',left-2*s,-h,s*5,h*2)
 }
 up()
}
function stampAction(p,t){
 let q=p.card,u=E(t/.49)-E((t-1.12)/.42),lick=q.kind===9?0:sin(PI*K((t-.42)/.46)),fly=E((t-.82)/.5)
 if(t<1.58){
  gull(555,-219+493*u,1.19,q.kind===9,lick)
  if(t>=.34){
   at(720+109*fly,306+27*lick-98*fly,.6,.36*(1-fly))
   g.translate(-1298,-172);postage(q.kind===9);up()
  }
 }else{at(50,105,.6);postage(q.kind===9);up()}
 if(t>=1.8){
  at(50,105,.6);cancelInk(q);up()
 }
 let press=E((t-1.47)/.33)-E((t-1.81)/.35)
 if(press>0){
  at(712,-345+592*press,1,-.16)
  R(ink,-141,-41,282,71,14);R(orange,-133,-70,266,79,11,ink,6)
  R(brown,-36,-168,72,96,22,ink,6);O(red,0,-173,76,47,0,ink,6);O(rose,-24,-193,22,8);up()
 }
}
// A sprung axle, stiff paper, a little wet sound and a rubber stamp.
function sounds(out,t,k){
 let r=rnd(12),rate=48000
 function sound(d,len,hz,end,v,noise=0){
  let phase=0,last=0
  for(let i=0,j=round((t+d)*rate);i<len*rate&&i+j<out.length;i++){
   let u=i/(rate*len)
   phase+=T*mix(hz,end,u)/rate
   last+=.43*(r()*2-1-last)
   out[j+i]+=v*K(u*32)*(1-u)**1.8*(sin(phase)+.22*sin(phase*2)+noise*last)
  }
 }
 if(k==='spin'){
  sound(0,.22,911,1445,.077,1);sound(.073,.18,1382,720,.043,.6)
  sound(.2,.11,211,128,.21,1.5)
 }else if(k==='turn'){
  for(let j=0;j<6;j++)sound(.024*j,.18,90,155,.028,4)
  sound(.31,.13,183,78,.18,1)
 }else if(k==='stamp'){
  sound(0,.13,550,1120,.13,1.6);sound(.37,.12,220,77,.21,1.9)
  sound(1.04,.23,151,51,.49,1);sound(1.053,.066,1224,231,.092,2)
 }else{sound(0,.26,523,524,.12);sound(.09,.32,784,785,.08)}
}
function track(k){
 let delay=k==='stamp'&&!calm.matches ? .76:0
 let b=k?ac.createBuffer(1,round(48000*(k==='stamp'?1.35+delay:.5)),48000):new AudioBuffer({length:48000*seconds,numberOfChannels:1,sampleRate:48000}),a=b.getChannelData(0)
 if(k)sounds(a,delay,k)
 else for(let [t,s] of [[.09,'spin'],[.95,'spin'],[1.54,'spin'],[2.07,'spin'],[2.6,'turn'],[3.75,'hello'],[6.13,'turn'],[8.41,'stamp'],[10.05,'hello']])sounds(a,t,s)
 return b
}
let ac=null,on=false,retry=false
function soundLabel(){
 $('#sound').textContent=say(retry?'retry':on?'soundOn':'soundOff')
 $('#sound').setAttribute('aria-pressed',String(on))
}
function hush(){
 G.close(ac);ac=null;G.loud(false);soundLabel()
}
let lastSound
function chirp(k){
 if(!on||asleep||job)return
 let a=ac,b
 function fail(){
  if(ac===a&&(!b||lastSound===b)){on=false;retry=true;hush()}
 }
 try{
  if(!a){
   G.loud(true);a=ac=new(window.AudioContext||window.webkitAudioContext)()
  }
  b=lastSound=a.createBufferSource()
  a.onstatechange=()=>{if(a.state==='closed'||a.state==='interrupted')fail()}
  b.buffer=track(k);b.connect(a.destination)
  b.onended=()=>{if(a===ac&&lastSound===b)hush()}
  let t=a.currentTime
  b.start()
  if(a.state!=='running')a.resume().catch(fail)
  setTimeout(()=>{if(a.state!=='running'||a.currentTime<=t)fail()},1000)
 }catch{fail()}
}
$('#sound').onclick=()=>{on=!on;retry=false;if(on)chirp('hello');else hush();soundLabel()}
const seconds=12
function pairOf(card){
 let f=front(card.place,card.kind)
 f.quiet=card.kind===9
 return {front:f,back:back(card),plain:back(card,false,false),card}
}
let example,mat
function souvenir(){
 return example||=pairOf({place:say('p0'),kind:0,note:say('line4'),time:'2026-08-17T15:24',to:say('sam'),cross:false})
}
function poster(){
 awning(1200,630)
 R(orange,0,528,1200,102);R(sand,0,538,1200,11)
 leafSprig(1197,463,3,-.36,teal)
 bend(souvenir(),454,321,845,0,-.048)
 at(994,374,-1,0,1);gull(0,0,1.36);up()
 linen(1200,630,.5)
}
function movie(ctx,t,p){
 let wide=ctx.canvas.width>ctx.canvas.height,w=wide?1200:1000,h=wide?630:1250
 use(ctx.canvas,()=>{
  g.setTransform(ctx.canvas.width/w,0,0,ctx.canvas.height/h,0,0)
  if(wide)return poster()
  let a=E((t-2.55)/1.2),b=E((t-5.54)/1.5),stamp=t-7.65
  if(!mat)mat=use(sheet(1000,1250),()=>{
   at(0,0,1,0,1250/820);surroundings('mat');up()
   linen(1000,1250,.45)
  })
  g.drawImage(mat,0,0)
  if(a<1){
   at(-110*a,215+400*a,1+.22*a)
   displayRack(-2*(1-E(t/2.4)),p.front,t>=2.55);up()
   if(a>0)R('rgba(30,22,29,'+a*.35+')',0,0,w,h)
  }
  if(t>=2.55){
   at(0,215+8*sin(PI*K((stamp-1.8)/.13)))
   if(stamp>=0&&stamp<2.2){
    bend({back:p.plain},500,405,900,1);stampAction(p,stamp)
   }else bend(stamp<0?{front:p.front,back:p.plain}:p,500,404+a-177*sin(a*PI),732+168*a,b,-.13*sin(a*PI))
   up()
  }
 })
}
const C=$('#art'),form=$('#maker'),field=$('#place'),who=$('#to'),note=$('#note'),lines=$('#lines'),
 film=$('#film'),info=$('#status'),box=$('#link'),soft=$('#soft'),cross=$('#cross'),
 show=(s,v)=>$(s).hidden=!v,set=(s,v)=>$(s).textContent=v
let mode='rack',index=0,pos=0,face=0,flip=0,where='mat',packet,draft,quiet,here,
 asleep=false,raf=0,motion,drag,job,prepared,file,photo,wait,revision=0
for(let e of document.querySelectorAll('[data-t]'))e.textContent=say(e.dataset.t)
box.setAttribute('aria-label',say('copy'))
const scene=$('#scene'),kinds=[0,1,2,3,4,5,6,7,8,10]
scene.add(new Option(say('auto'),''))
for(let i of kinds)scene.add(new Option(say('a'+i),String(i)))
if(es)new MutationObserver(()=>{
 for(let e of [info,...info.querySelectorAll('button')])for(let t of e.childNodes)
  if(t.nodeType===3&&translations.has(t.data))t.data=translations.get(t.data)
 if(!box.hidden)box.setAttribute('aria-label',say('link'))
}).observe(info,{childList:true,subtree:true})
function resetShare(){
 info.replaceChildren();box.hidden=true;box.value=''
}
function invalidate(){
 hush();revision++;resetShare();file=prepared=photo=null
 film.textContent=say('film');show('#download',false);$('#save').setAttribute('aria-expanded','false');show('#photos',false);show('#instructions',false)
 $('#paper').replaceChildren()
}
function stringify(q){
 let a=[1,q.place,q.to,q.note,q.cross,q.time,q.kind===9]
 if(q.kind!==9&&kinds.includes(q.scene)){a[0]=2;a.push(q.scene)}
 return G.write(a)
}
function read(){
 let a=G.read()
 if(!Array.isArray(a))throw 0
 let [v,place,to,note,cross,time,soft,choice]=a
 if(!(v===1&&a.length===7||v===2&&a.length===8&&!soft&&kinds.includes(choice)))throw 0
 if(typeof cross!=='boolean'||typeof soft!=='boolean'||!valid(place,16)||!valid(to,24)||!valid(note,120)||
   typeof time!=='string'||!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(time)||new Date(time+'Z').toISOString().slice(0,16)!==time||
   address(place,true)||address(to)||address(note)||G.write(a).length>4000)throw 0
 let kind=soft?9:cabinet(place,note)
 if(kind!==9&&choice!==undefined)kind=choice
 if(kind===9&&gullLine(note))note=say('kind0')
 return {place,to,note,cross:kind!==9&&cross,time,kind,scene:choice}
}
function description(q,side){
 if(!side){
  let title=say('face',{g:say('greet'),p:iso(q.place)})
  return title+' '+say('motif',{pictures:say('a'+q.kind)})
 }
 return say('reverse',{to:iso(q.to),note:iso(q.note),wish:q.kind===9?'':say(q.cross?'crossed':'wish'),mark:say('sent',{p:iso(q.place),time:timeLabel(q.time)})})
}
function announce(){
 let alt
 if(mode==='rack'){
  let label=say('rackCard',{p:say(index===8?'vacant':'p'+index),n:index+1})
  set('#which',label);alt=say('rackAlt')+' '+label
 }else if(mode==='compose'){
  let q=draft.card
  alt=face?say('back')+' · '+iso(q.place):q.place?description(q,0):say('vacant')
 }
 else alt=description(packet.card,face)
 C.setAttribute('aria-label',alt)
 if(mode==='ready'||mode==='receive'){
  $('#turn').setAttribute('aria-label',say('turn')+' · '+say(face?'front':'back'))
 }else set('#sideRead','')
}
function screen(focus=true){
 let browse=mode==='rack',make=mode==='compose',sent=mode==='ready',got=mode==='receive'
 show('#browse',browse);show('#maker',make);show('#where',!face);show('#write',face)
 show('#revise',face);show('#rack',!browse&&!got);show('#result',sent||got)
 show('#post',sent);show('#keep',got);show('#support',!browse&&(make?quiet:packet.card.kind===9))
 set('#commit',say(face?'mark':'turn'));set('#tip',say(got?'swipe':'time'))
 set('h1',say(browse?'title':make?(face?'writing':'custom'):got?'theirs':'ready'))
 for(let k of ['fridge','shelf']){
  set('#'+k,say(where===k?'mat':k))
  $('#'+k).setAttribute('aria-pressed',String(where===k))
 }
 announce()
 if(focus){$('h1').focus({preventScroll:true});window.scrollTo(0,0)}
 repaint()
}
function repaint(){
 if(job||asleep)return
 cancelAnimationFrame(raf);raf=0
 let stamp=-1
 if(motion){
  let m=motion,t=now()-m.start,u=calm.matches?1:K(t/m.len)
  if(m.k==='spin')pos=m.a+(m.b-m.a)*E(u)
  if(m.k==='turn')flip=m.a+(m.b-m.a)*E(u)
  if(m.k==='stamp'&&u<1)stamp=t
  if(u>=1){motion=null;pos=index;flip=face}
 }
 use(C,()=>{
  g.scale(C.width/1000,C.height/820)
  if(mode==='rack')return displayRack(pos)
  let p=mode==='compose'?draft:packet
  surroundings(where)
  bend(stamp>=0?{back:p.plain}:p,500,405,900,flip,stamp>=0?0:where==='mat'?-.046:where==='shelf'?.024:0,hand)
  if(stamp>=0)stampAction(p,stamp)
  else if(where==='fridge')magnets()
  else if(mode==='compose')gull(143,721,.55,quiet)
 })
 if(motion)raf=requestAnimationFrame(repaint)
}
function stop(){
 cancelAnimationFrame(raf);raf=0;motion=null;drag=null;pos=index;flip=face
}
function move(k,a,b,len){
 if(motion?.k==='stamp')hush()
 motion={k,a,b,len,start:now()}
 if(abs(a-b)>.025||k==='stamp')chirp(k)
 repaint()
}
function spin(n){
 if(mode!=='rack')return
 drag=null;let dest=index+n
 if(motion?.k==='spin')pos+=round((index-pos)/9)*9
 index=mod(dest,9);announce()
 move('spin',pos,dest,.36)
}
$('#prev').onclick=()=>spin(-1)
$('#next').onclick=()=>spin(1)
function rack(focus=true){
 stop();invalidate();mode='rack';packet=draft=null;where='mat';face=flip=0;form.reset();clearError()
 screen(focus)
}
$('#rack').onclick=()=>rack()
$('#reply').onclick=()=>{
 let url=root+'/greetingsfrom/'
 try{history.pushState(null,'',url)}catch{location.assign(url);return}
 here=location.href
 rack()
}
function clearError(){
 set('#error','')
 for(let e of form.querySelectorAll('[aria-invalid]')){e.removeAttribute('aria-invalid');if(e===field)e.setAttribute('aria-describedby','privacy');else e.removeAttribute('aria-describedby')}
}
function warn(k,e){
 set('#error',say(k))
 e.setAttribute('aria-invalid','true');e.setAttribute('aria-describedby','error')
 e.closest('label').insertAdjacentElement('afterend',$('#error'))
 e.focus()
 requestAnimationFrame(()=>{if(document.activeElement===e)e.scrollIntoView({block:'center'})})
 return false
}
function gullLine(s){
 return table.some(([k,a,b])=>/^line\d/.test(k)&&(s===a||s===b))||
  ['back when the battery goes.','vuelvo cuando se acabe la pila.','didn’t see much of the coast.','el mar se ve mejor en el mapa.'].includes(s)
}
function entered(e){return e.value.length>2048?'':clean(e.value)}
function values(){
 let p=entered(field),m=entered(note),to=entered(who),kind=soft.checked?9:cabinet(p,m)
 let choice=scene.value===''?undefined:Number(scene.value)
 if(kind!==9&&kinds.includes(choice))kind=choice
 show('#sceneLabel',kind!==9)
 if(quiet!==(kind===9)){
  quiet=kind===9
  lines.replaceChildren(new Option(say('chooseLine'),''))
  for(let j=0;j<(quiet?3:6);j++){
   let k=(quiet?'kind':'line')+j
   lines.add(new Option(say(k),k))
  }
  if(!m)lines.selectedIndex=1
  if(quiet)cross.checked=false
 }
 show('#wish',!quiet);show('#support',quiet)
 if(!m&&lines.value)m=say(lines.value)
 return {place:p,note:m,to,kind,scene:choice,cross:kind!==9&&cross.checked,time:clockTime()}
}
function preview(){
 clearTimeout(wait)
 if(mode!=='compose')return
 let q=values()
 if(!valid(q.place,16)||address(q.place,true))q.place=''
 if(!valid(q.to,24)||address(q.to))q.to=''
 if(!valid(q.note,120)||address(q.note)||q.kind===9&&gullLine(q.note))q.note=''
 let old=draft
 let f=old&&old.card.place===q.place&&old.card.kind===q.kind?old.front:q.place?front(q.place,q.kind):stock(8)
 draft={card:q,front:f,back:back(q,false,false)}
 announce();repaint()
}
function compose(i,card){
 set('#bad','')
 stop();invalidate();clearError();quiet=undefined;form.reset();face=flip=0;where='mat';mode='compose'
 scene.value=String(card?.scene??'')
 field.value=card?.place??(i===8?'':say('p'+i))
 who.value=card?.to||'';cross.checked=!!card?.cross;soft.checked=card?.kind===9
 note.value=card?.note||''
 if(card){
  values()
  let opt=Array.from(lines.options).find(a=>a.value&&a.text===note.value)
  if(opt){lines.value=opt.value;note.value=''}
 }
 packet=null;preview();screen()
 if(i===8&&!card)field.focus()
}
$('#own').onclick=()=>compose(8)
$('#pick').onclick=()=>compose(index)
$('#edit').onclick=()=>compose(index,packet.card)
form.oninput=e=>{
 clearError()
 if(e.target===note)lines.value=''
 if(e.target===lines&&lines.value)note.value=''
 if(e.isComposing){clearTimeout(wait);return}
 if(e.target===field&&address(entered(field),true)){
  field.closest('label').insertAdjacentElement('afterend',$('#error'))
  set('#error',say('street'))
 }
 values();clearTimeout(wait);wait=setTimeout(preview,145)
}
lines.onchange=()=>{if(lines.value)note.value='';preview()}
function check(e,n,k){
 let s=entered(e)
 if(address(s,e===field))return warn(e===field?'street':'avoid',e)
 if(!valid(s,n))return warn(k,e)
 return true
}
function turn(){
 if(job||asleep||mode==='rack')return
 drag=null
 if(mode==='compose'){
  clearError()
  if(!face&&!check(field,16,'badPlace')){flip=face;repaint();return}
  preview()
 }
 face=1-face
 move('turn',flip,face,max(.16,.72*abs(face-flip)))
 if(mode==='compose')screen()
 else{
  announce()
  set('#sideRead',description(packet.card,face))
 }
}
$('#turn').onclick=$('#revise').onclick=turn
form.onsubmit=e=>{
 e.preventDefault()
 if(mode!=='compose')return
 if(!face)return turn()
 clearError()
 let q=values()
 if(!valid(q.place,16)||address(q.place,true)){
  face=0;stop();preview();screen();check(field,16,'badPlace');return
 }
 if(!check(who,24,'badName'))return
 if(q.kind===9&&gullLine(q.note))return warn('softLine',note)
 if(!valid(q.note,120)||address(q.note))return warn(address(q.note)?'avoid':'badNote',note)
 if(stringify(q).length>4000)return warn('short',note)
 stop();packet=pairOf(q);mailed=false;draft=null;mode='ready';move('stamp',0,1,2.2);screen()
}
$('#large').onclick=()=>{
 let first=!$('#bigger')
 G.bigger(description(packet.card,face))
 let dialog=$('#bigger')
 if(first)G.fit(dialog)
 let words=dialog.querySelector('p')
 words.focus({preventScroll:true})
 dialog.scrollTop=0
 dialog.setAttribute('aria-label',say('big'));set('#bigger button',say('close'))
 dialog.onclose=()=>{if(!$('#result').hidden)$('#large').focus({preventScroll:true})}
}
for(let k of ['fridge','shelf'])$('#'+k).onclick=()=>{stop();where=where===k?'mat':k;screen(false)}
let mailed=false
function stampNow(send=false){
 if(!send&&mailed)return
 if(mode==='ready'&&packet.card.time!==clockTime()){
  packet.card.time=clockTime();packet.back=back(packet.card);invalidate()
  announce();repaint()
 }
}
$('#send').onclick=()=>{
 if(job||mode!=='ready')return
 ++revision;stampNow(true);mailed=true
 G.send(location.origin+'/es/greetingsfrom/you/#'+stringify(packet.card),{info,box})
}
function cancelDrag(){
 if(!drag)return
 let id=drag.id
 stop()
 try{C.releasePointerCapture(id)}catch{}
 repaint()
}
C.onpointerdown=e=>{
 if(!e.isPrimary){cancelDrag();return}
 if(drag||e.button||job||asleep)return
 try{C.setPointerCapture(e.pointerId)}catch{return}
 let r=C.getBoundingClientRect()
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,w:r.width,left:r.left,far:0,active:false}
}
C.onpointermove=e=>{
 if(e.pointerId!==drag?.id)return
 let d=drag,x=e.clientX-d.x,y=e.clientY-d.y
 d.far=max(d.far,abs(x),abs(y))
 if(!d.active){
  if(d.far<8)return
  if(abs(y)>=abs(x))return cancelDrag()
  if(motion?.k==='spin')pos+=round((index-pos)/9)*9
  if(motion?.k==='stamp')hush()
  d.start=pos;d.active=true;motion=null
 }
 if(calm.matches)return
 if(mode==='rack')pos=d.start-K(x/d.w*1.85,-2,2)
 else{
  hand=(x<0?1:-1)*(face?-1:1)
  flip=face+(face?-1:1)*K(abs(x/d.w)*1.8)
 }
 repaint()
}
C.onpointerup=C.onpointercancel=C.onlostpointercapture=e=>{
 if(e.pointerId!==drag?.id)return
 let d=drag,dx=e.clientX-d.x,dy=e.clientY-d.y,x=dx/d.w
 if(e.type!=='pointerup'||abs(dy)>=max(8,abs(dx)))return cancelDrag()
 drag=null
 if(max(abs(dx),abs(dy),d.far)<8){
  if(mode!=='rack')turn()
  else if(e.clientX-d.left<d.w*.11)spin(-1)
  else if(e.clientX-d.left>d.w*.89)spin(1)
  else compose(index)
 }else if(mode==='rack')spin(abs(x)<.075?0:-Math.sign(x)*min(2,max(1,round(abs(x)*1.85))))
 else if(abs(x)>.14)turn()
 else move('turn',flip,face,.25)
}
addEventListener('resize',()=>{if(drag){stop();repaint()}})
function motionPreference(){
 if(calm.matches)stop()
 repaint()
}
if(calm.addEventListener)calm.addEventListener('change',motionPreference)
else calm.addListener?.(motionPreference)
$('#save').onclick=()=>{
 let e=$('#photos');e.hidden=!e.hidden
 $('#save').setAttribute('aria-expanded',String(!e.hidden))
 if(!e.hidden)e.scrollIntoView({block:'nearest'})
}
async function photograph(which){
 stampNow()
 let id=++revision
 show('#photos',true);$('#save').setAttribute('aria-expanded','true')
 resetShare();show('#download',false);info.textContent=say('making')
 try{
  await fonts
  if(id!==revision)return
  let p=packet,src=which==='both'?use(sheet(1500,2000),()=>{
   g.drawImage(p.front,0,0);g.drawImage(p.back,0,1000)
  }):p[which]
  let b=await new Promise(f=>src.toBlob(f,'image/png'))
  if(id!==revision)return
  if(!b?.size)throw 0
  photo=new File([b],say('image'),{type:'image/png'})
  info.textContent='';show('#download',true);$('#download').scrollIntoView({block:'nearest'})
 }catch{if(id===revision)info.textContent=say('photoFail')}
}
for(let k of ['front','back','both'])$('#'+k+'Pic').onclick=()=>photograph(k)
$('#download').onclick=()=>give(photo)
function sheets(){
 let parent=$('#paper')
 parent.replaceChildren()
 if(!packet)return
 for(let side of [packet.front,packet.back]){
  let div=el('div');parent.append(div)
  div.append(use(sheet(1728,1248),()=>{
   R('white',0,0,1728,1248)
   g.drawImage(side,96,112,1536,1024)
   for(let x of [96,1632])for(let y of [112,1136]){
    at(x,y,x===96?-1:1,0,y===112?-1:1);L('black','12 0H77M0 12V77',1.6);up()
   }
  }))
 }
}
addEventListener('beforeprint',()=>{if(!$('#paper').children.length)sheets()})
addEventListener('afterprint',()=>{
 for(let c of document.querySelectorAll('#paper canvas'))c.width=c.height=1
 $('#paper').replaceChildren()
})
$('#print').onclick=()=>{
 stampNow();show('#instructions',true)
 $('#instructions').scrollIntoView({block:'nearest'});sheets()
 window.print()
}
// Encode offscreen. On phones without an AAC encoder the second tap starts a local recording.
const spec={width:864,height:1080,fps:30,bitrate:4100000}
let engine
const movieLib=import('/weightless/movie.js').then(async lib=>{
 let plan=await lib.canFilm({...spec,sound:{sampleRate:48000,numberOfChannels:1}})
 return engine={audio:plan.ok,gesture:plan.how==='live'||plan.how==='mixed',lib}
}).catch(()=>null)
const fonts=Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).catch(()=>{})
fonts.then(()=>{
 pockets.clear();example=null
 $('#paper').replaceChildren()
 if(packet)packet=pairOf(packet.card)
 if(mode==='compose'){draft=null;preview()}else repaint()
})
async function give(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 if(file!==f&&photo!==f)return
 let a=el('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000);info.textContent=say('download')
}
// A short, single-cluster WebM for browsers that offer Opus but cannot write AAC.
async function fixed(p,sound,signal,progress){
 const clock=()=>performance.now()/1000,bytes=(...a)=>Uint8Array.of(...a),str=s=>new TextEncoder().encode(s)
 function uint(n,w=1){
  while(n>=256**w)w++
  return Uint8Array.from({length:w},(_,i)=>floor(n/256**(w-i-1))%256)
 }
 function tag(id,...args){
  let b=new Blob(args.map(q=>typeof q==='number'?uint(q):typeof q==='string'?str(q):q))
  return new Blob([uint(id),uint(b.size+0x10000000,4),b])
 }
 function real(n){let v=new DataView(new ArrayBuffer(8));v.setFloat64(0,n);return v.buffer}
 let v={codec:'vp8',width:864,height:1080,framerate:30,bitrate:4200000},
 a={codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:96000}
 if(!(await VideoEncoder.isConfigSupported(v)).supported||!(await AudioEncoder.isConfigSupported(a)).supported)throw 0
 let sheet=el('canvas');sheet.width=v.width;sheet.height=v.height
 let g=sheet.getContext('2d',{alpha:false}),frames=[],err,video,audio,head,first,count=0
 function check(){if(err||signal.aborted)throw 0}
 function encoder(Type,config,i){
  let q=new Type({error:e=>err=e,output:(chunk,m)=>{
   if(i===2){first??=chunk.timestamp;head??=m?.decoderConfig?.description}
   else count++
   let t=round((chunk.timestamp-(i===2?first:0))/1000)
   if(t>=seconds*1000)return
   let data=new Uint8Array(chunk.byteLength);chunk.copyTo(data)
   frames.push([t,tag(0xa3,bytes(128+i,t>>8,t,chunk.type==='key'?128:0),data)])
  }})
  q.configure(config);return q
 }
 function close(){for(let q of [audio,video])if(q&&q.state!=='closed')q.close()}
 try{
  check()
  audio=encoder(AudioEncoder,a,2);video=encoder(VideoEncoder,v,1)
  signal.addEventListener('abort',close,{once:true})
  let pcm=sound.getChannelData(0)
  for(let j=0;j<pcm.length;j+=960){
   let q=new AudioData({timestamp:round(j*1e6/48000),format:'f32',numberOfFrames:960,numberOfChannels:1,sampleRate:48000,data:pcm.subarray(j,j+960)})
   try{audio.encode(q)}finally{q.close()}
  }
  await audio.flush();check()
  for(let i=0;i<seconds*30;i++){
   let limit=clock()+6
   while(video.encodeQueueSize>5){check();if(clock()>limit)throw 0;await new Promise(r=>setTimeout(r,8))}
   if(i%4===0)await new Promise(r=>setTimeout(r,0))
   check();movie(g,i/30,p)
   let frame=new VideoFrame(sheet,{timestamp:round(i*1e6/30),duration:round((i+1)*1e6/30)-round(i*1e6/30)})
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
 }finally{signal.removeEventListener('abort',close);close();sheet.width=sheet.height=1}
}
function record(a,q,signal,progress){
 return new Promise((resolve,reject)=>{
  let sheet=el('canvas');sheet.width=spec.width;sheet.height=spec.height
  let ctx=sheet.getContext('2d',{alpha:false}),chunks=[],rec,video,bus,finished=false,all=false,frame
  function abort(){finish(false)}
  function finish(ok){
   if(finished)return
   finished=true;cancelAnimationFrame(frame);signal.removeEventListener('abort',abort)
   try{if(rec&&rec.state!=='inactive')rec.stop()}catch{}
   for(let tr of [...(video?.getTracks()||[]),...(bus?.stream.getTracks()||[])])tr.stop()
   sheet.width=sheet.height=1
   if(ok&&chunks.length)resolve(new Blob(chunks,{type:(chunks[0].type||rec.mimeType||q.mime).split(';')[0]}));else reject()
  }
  try{
   if(signal.aborted)return abort()
   signal.addEventListener('abort',abort,{once:true})
   movie(ctx,0,q)
   bus=a.createMediaStreamDestination();video=sheet.captureStream(spec.fps)
   video.addTrack(bus.stream.getAudioTracks()[0])
   let src=a.createBufferSource();src.buffer=q.sound;src.connect(bus)
   rec=new MediaRecorder(video,{mimeType:q.mime,videoBitsPerSecond:spec.bitrate})
   rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   rec.onerror=abort;rec.onstop=()=>finish(all);rec.start()
   let zero=a.currentTime+.08
   src.start(zero)
   function tick(){
    if(finished)return
    try{
     if(a.state!=='running')return abort()
     let t=max(0,a.currentTime-zero)
     if(t>=seconds){all=true;rec.stop();return}
     movie(ctx,t,q);progress(t/seconds);frame=requestAnimationFrame(tick)
    }catch{abort()}
   }
   tick()
  }catch{abort()}
 })
}
film.onclick=async()=>{
 if(job)return job.abort()
 if(asleep||mode!=='ready')return
 if(file)return give(file)
 if(!prepared)stampNow()
 ++revision;photo=null;show('#download',false);show('#photos',false);$('#save').setAttribute('aria-expanded','false')
 let q=prepared||{...packet},token=job=new AbortController(),{signal:stop}=token,rec,timeout
 let controls=Array.from(document.querySelectorAll('button')).filter(b=>!b.disabled&&b!==film)
 motion=null;drag=null;flip=face;cancelAnimationFrame(raf);hush();resetShare()
 use(C,()=>{
  g.scale(C.width/1000,C.height/820)
  surroundings(where);bend(packet,500,405,900,face,-.046)
 })
 controls.forEach(b=>b.disabled=true)
 function finish(){
  if(job!==token)return
  clearTimeout(timeout);G.close(rec);job=null;controls.forEach(b=>b.disabled=false)
  film.textContent=say(file?'share':prepared?'record':'film');repaint()
 }
 stop.addEventListener('abort',finish,{once:true})
 let lastProgress=-1
 function progress(x){
  if(stop.aborted||x<=lastProgress)return
  lastProgress=x
  clearTimeout(timeout)
  timeout=setTimeout(()=>{if(job===token){token.abort();info.textContent=say('fail')}},40000)
  film.textContent=say('stop',{n:round(100*K(x))})
 }
 progress(0)
 try{
  let blob
  if(prepared?.mime){
   rec=new(window.AudioContext||window.webkitAudioContext)()
   let alarm
   try{
    await Promise.race([rec.resume(),new Promise((_,fail)=>{alarm=setTimeout(fail,2200)})])
   }finally{clearTimeout(alarm)}
   if(stop.aborted)return
   blob=await record(rec,q,stop,progress)
  }else{
   if(!prepared){
    let ready=engine&&document.fonts?.status==='loaded'
    if(!ready)await Promise.all([fonts,movieLib])
    if(stop.aborted)return
    q={...packet,sound:track()}
    if(!ready&&engine?.gesture){prepared=q;return}
   }
   if(engine?.audio)try{
    blob=(await engine.lib.film({...spec,seconds,signal:stop,sound:q.sound,onProgress:progress,draw:(ctx,t)=>movie(ctx,t,q)})).blob
   }catch{if(stop.aborted)return}
   if(stop.aborted)return
   if(!blob?.size&&window.VideoEncoder&&window.AudioEncoder){
    lastProgress=-1;progress(0)
    try{blob=await fixed(q,q.sound,stop,progress)}catch{if(stop.aborted)return}
   }
   if(stop.aborted)return
   if(!blob?.size){
    q.mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4','video/webm'].find(s=>window.MediaRecorder?.isTypeSupported?.(s))
    if(!q.mime||!C.captureStream)throw Error()
    prepared=q;return
   }
  }
  if(stop.aborted)return
  if(!blob?.size)throw Error()
  file=new File([blob],say(blob.type.startsWith('video/webm')?'webm':'movie'),{type:blob.type})
  prepared=null
 }catch{if(!stop.aborted){prepared=null;info.textContent=say('fail')}}
 finally{finish()}
}
function load(){
 here=location.href;job?.abort();stop();invalidate();hush()
 $('#bigger[open]')?.close()
 set('#bad','');index=pos=face=flip=0;draft=null;where='mat'
 if(location.href.includes('#')||/\/you(?:\/index\.html|\/)?$/.test(location.pathname)){
  try{
   packet=pairOf(read());mode='receive';screen(false);return
  }catch{set('#bad',say('lost'))}
 }
 rack(false)
}
function navigate(){
 if(here===location.href)return
 load()
 if(mode==='receive')requestAnimationFrame(()=>{
  if(mode==='receive'&&C.getBoundingClientRect().top<0)C.scrollIntoView({block:'start'})
 })
}
addEventListener('popstate',navigate);addEventListener('hashchange',navigate)
G.nap(()=>{
 asleep=true;job?.abort();hush();cancelAnimationFrame(raf);raf=0
 if(drag)stop()
},gap=>{
 asleep=false;if(motion)motion.start+=gap
 navigate();repaint()
})
load()
window.GREETINGSFROM={seconds:12,draw:(ctx,t)=>movie(ctx,K(+t||0,0,seconds),souvenir())}
})()
