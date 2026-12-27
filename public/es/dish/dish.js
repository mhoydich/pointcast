/* It never goes back empty. Somebody leaves a covered dish on a friend’s step; under the cloth is whatever they put there; and when the dish goes home it’s got three lemons in it, or a note, or a pair of socks. It never says anybody owes anything, whose turn it is or how long it’s been. After a loss it’s a plain white dish, and there’s no need to give the dish back: pointcast.xyz/dish/
 * By Astra (GPT-6.3), December 27, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=q=>document.querySelector(q),el=k=>document.createElement(k),
 C=$('#dish'),W=$('#work'),M=$('#more'),S=$('#sound'),F=$('#film'),I=$('#status'),B=$('#link'),
 home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),seconds=15,
 {sin,cos,PI,min,max,round,floor,abs,exp,pow,sqrt}=Math,T=2*PI,
 K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),step=(a,b,x)=>E((x-a)/(b-a)),
 mix=(a,b,k)=>a+(b-a)*k,now=()=>performance.now()/1000,iso=s=>'\u2068'+s+'\u2069'
let lang=home
const table=`
home pointcast|pointcast
language español|English
title it never goes back empty.|el plato nunca vuelve vacío.
arrival a dish on your step.|un plato en tu puerta.
wrapped a blue and white dish on the doorstep, covered with a striped cloth.|un plato blanco y azul en la entrada, tapado con un paño de rayas.
socks you came out in your socks.|saliste en calcetines.
lift lift the corner|levanta la punta
start fill a dish|llenar un plato
cover cover it|tápalo
corner a blue and white dish under a striped cloth on a sunny doorstep. lift the corner or use the button.|un plato blanco y azul al sol, en la entrada. levanta la punta del paño de rayas o usa el botón.
example three figs.|tres higos.
message the one on the left grew on the neighbor’s side.|el de la izquierda creció del lado de la vecina.
owner Lola|Lola
open a blue and white dish with a chip on the rim, holding {item}|un plato blanco y azul, desportillado en la orilla, con {item}
steam a little steam rises.|sale un poco de vapor.
still it’s still warm.|todavía guarda el calor.
leaf there was a leaf in it.|venía una hojita.
bundle a little bundle with a handwritten tag.|un paquetito con una etiqueta escrita a mano.
larger read in large letters|ver en letra grande
close close|salir
wash wash the dish|lava el plato
washing water runs over the rim.|el agua corre por el borde.
clean on the draining board.|en el escurridor.
dry the chip’s still there.|sigue desportillado.
again set it down again|ponlo en la mesa
board the dish is clean.|el plato está limpio.
fill put something in|ponle algo
under turn it over|dale la vuelta
tape the tape underneath|la cinta de abajo
backside the underside of the dish with a strip of masking tape.|la base del plato con una tira de cinta adhesiva.
writing a blue and white dish on a kitchen table.|un plato blanco y azul en la mesa de la cocina.
blank a strip of tape, no name on it.|una tira de cinta sin nombre.
next a little something|un detallito
food what’s in it? · 40 letters|¿qué lleva? · 40 letras
line a note, if you like · 56 letters|si quieres, una nota · 56 letras
name a name for the tape, if you like · 40 letters|un nombre para la cinta, si quieres · 40 letras
soup soup. it’s only soup.|sopita. nada más.
fruit three lemons.|tres limones.
shears your good scissors, finally.|tus tijeras buenas. por fin.
hard for a loss, an illness or a hard week|por una pérdida, una enfermedad o una semana difícil
quiet no need to give the dish back.|no hace falta que devuelvas el plato.
white a plain white dish. the cloth is folded beside it.|un plato blanco liso. el paño está doblado a un lado.
leave leave it here|déjalo aquí
placed ready to leave on the step.|listo para dejarlo en la puerta.
edit change it|editar
back go back|volver
preview look under the cloth|mira qué lleva
done close it|cerrar
safe if you’re not safe, there’s help here.|si no estás a salvo, aquí hay ayuda.
privacy only the link keeps it. anyone with it can read the names, this note and the last ten fillings.|todo queda en el enlace. quien lo tenga puede leer los nombres, esta nota y las últimas diez cosas que llevó el plato.
missing part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
needed put something in the dish. even a leaf.|ponle algo al plato. aunque sea una hojita.
length up to {n} letters here, please.|aquí caben hasta {n} letras.
short this won’t fit in the link. try a shorter line.|no cabe en el enlace. prueba con algo más corto.
one a single blue brushstroke.|una pincelada azul.
some a few blue brushstrokes in the glaze.|unas pinceladas azules bajo el esmalte.
boat a little blue boat. one person rows and the other bails.|una barquita azul. una persona rema y la otra saca el agua.
send send it|enviar
film as a video|en video
save send or save|compartir
tap tap to record|grabar
cancel cancel · {n}%|parar · {n}%
fail no video this time. the link still works.|no salió el video. el enlace sí funciona.
nothing nothing saved? open this page in your browser.|¿no se guardó? abre la página en tu navegador.
mp4 the-dish.mp4|el-plato.mp4
webm the-dish.webm|el-plato.webm
loading the film is getting ready. tap again in a moment.|el video se está preparando. toca de nuevo en un momento.
show show the link|ver enlace
copyIt copy the link|copiar enlace
instruction use copy or press and hold|toca copiar o mantén presionado
copied link copied |enlace copiado 
copy copy link|copiar
manual the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
on sound on|con sonido
off sound off|sin sonido
retry retry sound|reintentar
to who’s it for? · optional · 40 letters|¿para quién? · opcional · 40 letras
address for {who}.|para {who}.
copyNote each link is a copy. replies travel separately.|cada enlace es una copia. las respuestas van por separado.
quietPrivacy only the link keeps it. anyone with it can read what’s here and your note. no tape goes with it.|solo se guarda en el enlace. quien lo tenga puede leer lo que lleva el plato y tu nota. va sin cinta.
quietNeeded what would you like to leave here?|¿qué quieres dejar aquí?
tapeName on the tape · {who}|en la cinta · {who}
history what this dish has carried, oldest first|lo que ha llevado el plato, desde lo más antiguo
latest this time|esta vez
`.slice(1,-1).split('\n').map(r=>{let i=r.indexOf(' ');return [r.slice(0,i),r.slice(i+1).split('|')]}),
 dict=new Map(table),tr=(l,k,v={})=>dict.get(k)[l].replace(/\{(\w+)\}/g,(_,p)=>v[p]),L=(k,v)=>tr(lang,k,v)
const clean=s=>s.normalize().replace(/^[\s\u061c\u200e\u200f]+|[\s\u061c\u200e\u200f]+$/gu,'').replace(/\s+/gu,' '),
 good=(s,n,optional=false)=>typeof s==='string'&&s.length<=2048&&s===clean(s)&&G.letters(s).length<=n&&
 (s?/[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s):optional)&&
 !/[\p{Cc}\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff\ud800-\udfff]/u.test(s)
const norm=s=>s.toLowerCase().normalize('NFKD').replace(/[\p{M}\p{Cf}]/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
function unsafe(s){
 let a=norm(s)
  .replace(/\bno (?:estoy|estamos) segur[ao]s? (?:de|del|si|que|cual|cuanto|como|con la receta|con el tiempo)\b/g,' ')
  .replace(/\b(?:not safe|isn ?t safe|unsafe) (?:to eat|for (?:cats|dogs)|in the (?:oven|microwave))\b/g,' ')
 if(/\b(?:unsafe|i need to get out|i can ?t do this (?:anymore|any more)|(?:he|she|they|someone) (?:hit|hurt|will hurt|is hurting|threatened|is threatening) (?:me|us|my (?:mom|mum|kids|child))|i (?:am|m) afraid|i ?m scared|in an abusive|don ?t want to be here anymore|afraid to go back|can ?t stay here|i might hurt myself|no puedo mas|quiero desaparecer|no quiero seguir asi|tengo que salir de aqui|me da miedo (?:el|ella|mi)|me esta (?:pegando|golpeando|amenazando)|me hizo dano|me maltrata|me han amenazado|quiere hacerme dano|no quiero estar aqui|nos hace dano|amenazas? de muerte|death threats?|i (?:do not|don ?t) feel safe|not feeling safe|not safe anymore|scared of (?:him|her|them|my)|afraid (?:of|to go home)|can ?t get out|(?:hit|hurt|hurts|beat|beats|threatens|is following|abuses) (?:me|us)|domestic violence|being followed|in trouble at home|self harm|harm myself|can ?t go on|don ?t want to wake up|never wake up|want to disappear|want to end it all|rather be dead|en peligro|en riesgo|no (?:me|nos) senti(?:mos)? (?:a salvo|segur[oa]s?)|no nos sentimos (?:a salvo|segur[oa]s?)|no estoy segur[oa] (?:en|aqui|con|a su lado)|no es seguro (?:aqui|volver|en casa)|no puedo (?:salir|regresar a casa)|(?:me|nos) (?:pegan?|pego|golpean?|golpeo|amenazan?|amenazo|maltratan?|lastiman?|hacen dano|siguen?|quiere matar|va a matar)|abusan? de mi|violencia (?:en casa|domestica)|me da miedo (?:volver|ir a casa)|auxilio|necesito ayuda (?:ya|ahora)|me quiero (?:morir|matar)|quitarme la vida|no quiero despertar|no quiero seguir viviendo)\b/.test(a))return true
 return /\b(?:not safe|isn ?t safe|aren ?t safe|unsafe at home|unsafe right now|i(?: m| am)? unsafe|unsafe here|i m in danger|in (?:immediate )?danger|don ?t feel safe|scared to go home|can ?t go home|hurting me|hits me|need help now|help me (?:please|now|get out)|being abused|threatening me|want to die|end my life|kill myself|hurt myself|suicid\w*|don ?t want to live|no (?:estoy|estamos) (?:a salvo|segur[oa]s?(?:$| (?:aqui|en casa|con)))|no me siento (?:a salvo|segur[oa])|(?:estoy|estamos) en peligro|no estoy segur[oa] en mi casa|corro peligro|me (?:pega|golpea|amenaza|hace dano|lastima)|tengo miedo|ayudame (?:por favor|a salir)|socorro|no puedo volver a casa|no quiero vivir|quiero (?:morir\w*|matarme|hacerme dano))\b/.test(a)||/🆘|لست بأمان|في خطر|위험해|죽고 싶/u.test(s)
}
function tender(s){
 let a=norm(s)
 if(/\b(?:death threats?|amenazas? de muerte|pena de muerte|danger of death|riesgo de muerte|herid[oa] de muerte)\b/.test(a))return true
 a=a.replace(/\b(?:death by chocolate|chocolate to die for|pan de muertos?|dia de (?:los )?muertos|dead battery|(?:my |your |the )?(?:phone|battery|laptop) died|hospitality|a sick joke|sick of|sick beats|de muerte lenta|to die for|(?:pastel|pan|tarta|bizcocho|torta|postre|chocolate|sopa|lasana|galletas?|flan|brownies?|comida|receta|esta|estan|quedo|quedaron) de muerte|esta de miedo|we lost the (?:keys|game)|perdimos el (?:bus|partido)|lost in translation|una (?:llave|receta) perdida|una llamada perdida|memorial day|chicken soup for the soul)\b/g,' ')
 if(/\b(?:when words fail|i ?m (?:so |very )?sorry(?:$| about)|sorry for (?:what happened|everything)|no need to (?:reply|answer|give (?:it|the dish) back)|don ?t worry about the dish|you can keep the dish|after (?:the |your )?(?:scan|appointment|test results|burial)|we lost (?:a |our )?(?:baby|child|someone)|we said goodbye|had to say goodbye|your (?:mom|mum|dad|father|mother|sister|brother) s (?:gone|death)|sorry to learn|condolence|cemetery|burial|shiva|heartbroken|(?:hard|rough|bad|difficult) (?:couple of |past )?weeks?|been through a lot|your (?:first |last )?round of chemo|hospital stay|healing|on the mend|rest up|the tests came back|after the news|wake(?! (?:up|me|you|him|her|us|them|the baby)\b)|no words|(?:can ?t|cannot) find the words|thinking of you|in memory of|rest in peace|(?:lost|missing) (?:you|someone)|(?:your|our|my) (?:mum|mom|dad|baby|sister|brother|friend|dog|cat) (?:has )?(?:passed|is gone)|after the service|stillbirth|pregnancy loss|layoff|laid off|very bad|what a week|one of those weeks|hell of a week|hard time|rough patch|i ?m here for you|not doing well|treatment|dialysis|radiation|infusion|injured|hurt your|emergency room|in the er|icu|after (?:the )?op|post op|discharged|palliative|not feeling (?:good|great)|under the weather|feel better|on bed rest|bedridden|broken heart)\b/.test(a))return true
 if(/\b(?:cenizas de|semana de esas|lo siento$|no hace falta (?:que )?(?:lo |me lo )?(?:devuelvas|devolver|contestar|respondas)|quedate con el plato|no te preocupes por el plato|no hay que devolverlo|siento tu|para despues (?:de la consulta|del alta)|despues de lo que paso|en estos momentos|despedimos a|se ha ido|cementerio|otra semana asi|(?:vaya|que) semana|(?:unas? )?semanas (?:muy )?(?:duras|terribles|dificiles)|(?:vaya|que) racha|andas mal|dias dificiles|esta mal de salud|en cama|esta en el hospital|te dieron de alta|en el medico|velatorio|velacion|velada funebre|tanatorio|sepelio|novena|responso|difunt[oa]s?|descanse en paz|en memoria de|sin palabras|no (?:hay|tengo|encuentro) palabras|no se que decir(?:te)?|te acompano en el sentimiento|ya no esta con nosotros|se fue para siempre|perdiste a|abort[oa]|mal(?:a|isima)? racha|semana (?:de locos|de perros|de terror|de los mil demonios|de pesadilla|complicada)|(?:que|vaya) semanita|semana (?:ha sido )?muy complicada|tratamiento|internacion|hospitalizacion|alta medica|al salir del hospital|radioterapia|dialisis|terapia intensiva|uci|cancer|tumor|convalec\w*|fractura|operad[oa]|intervencion|catarro|gripa|mal de salud|no te sientes bien|mejorate|pronta mejoria|que te alivies)\b/.test(a))return true
 return /\b(?:we lost (?:him|her|them|grand\w*|mom|dad|mum|nana)|lost someone|(?:grand\w*|mom|mum|dad|wife|husband) s passing|bereav\w*|griev\w*|grief|loss|lost (?:my|our|your|the|his|her|their|a) (?:baby|child|son|daughter|dad|mom|mum|father|mother|sister|brother|grand\w*|wife|husband|cat|dog|friend|job|home)|sorry about your|sorry to hear|condolences|memorial|funeral|mourning|passed away|died|dying|death|(?:he|she|they|dad|mom|mum) (?:is |s |are )?(?:gone|dead)|dead (?:dog|cat)|miscarri\w*|stillborn|bad news|(?:bad|awful|terrible|rough|tough|difficult|hard|lousy|horrible|shitty|worst|longest|brutal) (?:few )?(?:week\w*|day\w*|month\w*|time)|week (?:has been|was|has felt) (?:really |so |very )?(?:bad|awful|hard|rough|terrible)|week from hell|hospital\w*|hospice|surgery|operation|diagnos\w*|sick\w*|ill|illness\w*|unwell|not well|flu|fever|sore throat|got a cold|down with (?:a|the)|heart attack|broken (?:arm|leg)|migraine|injury|cancer|chemo\w*|biops\w*|recover\w*|covid\w*|pneumonia|get well|not feeling well|accident|duelo|luto|perdida|perdimos a|perdi a|pesame|lo siento mucho|lo de tu (?:mama|papa|abuela|abuelo)|siento (?:mucho )?(?:lo de|por)|fallec\w*|muerte|muert[oa]|murio|se nos fue|se me fue|un mal dia|velorio|funerales|condolencias|animo con el tratamiento|infarto|resfriado|resfriada|internad[ao]|malit[ao]|otras malas noticias|entierro|enferm\w*|cirugia|operacion|operaron|recuper\w*|quimio\w*|fiebre|gripe|neumonia|urgencias|accidente|malas noticias|(?:malisima|pesima|mala|dura|dificil|terrible|pesada|peor|horrible) semana|semana (?:ha sido |fue )?(?:muy |mas |tan |bastante )?(?:pesima|malisima|mala|dificil|dura|terrible|pesada|horrible|fatal|de mierda)|mal momento|que te mejores)\b/.test(a)||/🕯|💔|⚰|🏥|جنازة|وفاة|مريض|병원|장례|돌아가셨/u.test(s)
}
// A quiet delivery is [2, language, food, note]. No history, identity or return path.
function plain(l,food,note){
 return {l,food,note,q:true}
}
function read(a){
 if(!Array.isArray(a)||![0,1].includes(a[1])||![4,8,9].includes(a.length))throw 0
 if(a.length===4){
  const [v,l,food,note]=a
  if(v!==2||!good(food,40)||!good(note,56,true)||G.write(a).length>4000)throw 0
  if([food,note].some(unsafe))throw 'unsafe'
  return plain(l,food,note)
 }
 const [v,l,id,n,name,list,note,q,to='']=a
 if((v===1?a.length!==8:v!==2||a.length!==9)||typeof id!=='string'||!/^[0-9a-f]{16}$/.test(id)||
 !Number.isInteger(n)||!good(name,40,true)||!good(to,40,true)||!Array.isArray(list)||list.length<1||list.length>10||
 min(8,list.length)!==n||!list.every(s=>good(s,40))||!good(note,56,true)||typeof q!=='boolean'||G.write(a).length>4000)throw 0
 const food=list[list.length-1],words=[food,note,name,to]
 if(words.some(unsafe))throw 'unsafe'
 if(q||words.some(tender))return plain(l,food,note)
 if(list.some(unsafe))throw 'unsafe'
 return {l,id,n,name,list,note,food,to,q:false}
}
const wire=x=>x.q?[2,x.l,x.food,x.note]:
 (x.to||G.letters(x.name).length>14?[2,x.l,x.id,x.n,x.name,x.list,x.note,false,x.to||'']:
 [1,x.l,x.id,x.n,x.name,x.list,x.note,false]),
 url=x=>location.origin+'/es/dish/you/#'+G.write(wire(x)),
 newId=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),v=>v.toString(16).padStart(2,'0')).join(''),
 sample=l=>read([1,l,'0000000000000000',1,tr(l,'owner'),[tr(l,'example')],tr(l,'message'),false])
const pantry={
 lasagna:'lasagna lasagne lasana',walnut:'walnut nuez',key:'key llave cle 🔑 🗝',lemon:'lemon limon citron 🍋',
 fig:'fig higo figue fico',cookie:'cookie biscuit galleta 🍪',tomato:'tomato tomate jitomate 🍅',egg:'egg huevo oeuf 🥚 🍳',
 pancakes:'pancakes hotcakes panqueques tortitas 🥞',melon:'watermelon sandia 🍉',bananas:'bananas banana platano platanos cambur 🍌',
 peppers:'chiles chile jalapenos jalapeno peppers 🌶',sushi:'sushi maki 寿司 초밥 🍣',samosas:'samosas samosa समोसा',tortillas:'tortilla tortillas',corn:'corn maiz elote esquites 🌽',
 leaf:'leaf leaves hoja hojita nope rien 🍃 🍂',
 charger:'charger cable cargador 🔌',scissors:'scissors shears tijera tijeras ✂',socks:'socks sock calcetines calcetas medias 🧦',
 keys:'key keys llave llaves cle clefs 🔑 🗝',letter:'letter envelope carta sobre nota ✉ 💌',book:'book libro livre 📗 📚 📖',
 cat:'cat kitten kitty gato gata gatito gatita michi chat neko 🐈 🐱',seeds:'seeds seed semillas pepitas',candle:'candle vela velita',
 yarn:'wool yarn estambre lana 🧶',shells:'shells seashells caracoles conchas_marinas 🐚',gift:'gift present regalo regalito 🎁',
 broth:'broth caldo caldito consome pho ramen 汤面 라면 🍜',stew:'stew guiso guisado estofado cocido potaje curry ragout 🍲 🍛 🥘',
 soup:'soup sopa sopita crema gazpacho soupe zuppa suppe caldo شوربة حساء 국 수프 미역국 汤 スープ 🥣',
 beans:'beans frijoles frijolitos judias alubias porotos feijao 🫘',
 tacos:'taco tacos 🌮',tamales:'tamal tamales tamalitos',dumplings:'dumpling dumplings gyoza momo wontons ravioles mandu jiaozi 饺子 餃子 만두 🥟',
 rice:'rice arroz arrocito riz riso reis nasi ارز رز चावल ご飯 おにぎり 米饭 밥 🍚 🍙',
 sandwich:'sandwich sandwiches bocadillo emparedado 🥪',pasta:'pasta macaroni macarrones spaghetti espagueti 🍝',
 concha:'concha conchas',empanadas:'empanada empanadas empanaditas',croissant:'croissant croissants cuernito medialuna 🥐',
 pie:'pie pay tarta 🥧',cake:'cake cakes pastel pasteles bizcocho torta tarta pastelito pastelitos gateau 🍰 🎂',
 biscuits:'cookie cookies biscuits biscuit crackers galletas galleta galletitas biscotti 🍪',
 bread:'bread loaf toast sourdough baguette pan pancito bolillo bolillos pain pane pao brot خبز 빵 パン रोटी 🍞 🥖',
 eggs:'egg eggs huevo huevos huevitos oeuf oeufs 🥚',cheese:'cheese queso fromage 🧀',honey:'honey miel 🍯',
 chocolate:'chocolate chocolates chocolat 🍫',mushrooms:'mushrooms mushroom setas hongos champinones champignon 🍄',
 potatoes:'potato potatoes papa papas patatas patata 🥔',carrots:'carrot carrots zanahoria zanahorias 🥕',olives:'olives olive aceitunas aceituna olivas 🫒',
 avocado:'avocados avocado aguacate aguacates palta paltas 🥑',cucumbers:'cucumber cucumbers pepinos pepino 🥒',
 tomatoes:'tomato tomatoes tomate tomates jitomate jitomates pomodori 🍅',herbs:'herbs hierbas cilantro basil albahaca perejil mint menta',
 lemons:'lemon lemons limon limones citron citrons limoni ليمون 🍋',figs:'fig figs higo higos figues fichi تين',
 apple:'apple apples manzana manzanas pomme pommes manzana 사과 苹果 🍎 🍏',pears:'pear pears pera peras 🍐',grapes:'grape grapes uvas raisin 🍇',
 strawberries:'strawberry strawberries fresas frutillas fraises 🍓',oranges:'orange oranges naranja naranjas mandarinas 🍊',
 walnuts:'walnut walnuts nut nuts nuez nueces',rose:'rose rosa 🌹',flowers:'flowers flower flores rosas bouquet ramo tulips margaritas tulipanes 💐 🌼 🌷'
}
const liquid=['soup','broth','stew','beans']
const sets={walnut:'walnuts',key:'keys',lemon:'lemons',fig:'figs',cookie:'biscuits',tomato:'tomatoes',egg:'eggs'}
const singles=Object.fromEntries(Object.entries(sets).map(([one,many])=>[many,one]))
const amounts=new Map()
;['zero cero','one un una uno','two dos','three tres','four cuatro','five cinco','six seis','seven siete','eight ocho','nine nueve','ten diez','eleven once','twelve doce'].forEach((row,i)=>{
 for(const word of row.split(' '))amounts.set(word,i)
})
const lexicon=new Map(),icons=new Map()
const extra={
 soup:'sinigang borscht borsch pozole minestrone soups sopas çorba ciorbă суп شوربا スープ 국물',
 broth:'caldos caldo phở udon',stew:'guisos estofados fabada lentejas sancocho ragú 찌개',
 pancakes:'pancake hotcake panqueque tortita',peppers:'pepper chilis chilies chiles guindillas pimientos',
 bananas:'plátano banano plátanos guineos',socks:'calcetín calceta',
 scissors:'tijeras tijeritas ciseaux tesoura 가위',cat:'cats kittens gatos gatas michis 고양이 猫',
 dumplings:'dumplings wonton wontons ravioli',bread:'panes hogaza hogazas bolillo panecillos brioche хлеб',
 mushrooms:'champiñón seta hongo champignons',cake:'pastelitos pasteles bizcochos queque gâteau',
 sandwich:'bocadillos emparedados',beans:'frijol fríjoles feijões',rice:'рис 쌀',
 lemon:'limón limone',lemons:'limones citrons',walnuts:'nueces noix noci',eggs:'œufs uova',egg:'œuf uovo',
 fig:'figue',figs:'figues fichi',cucumbers:'pepino pepinos',strawberries:'fresa frutilla fraise',
 flowers:'flor tulipán',grapes:'uva',potatoes:'potatoes patatas',tomato:'pomodoro',letter:'sobrecito'
}
for(const [k,words] of Object.entries(pantry)){
 for(const w of (words+' '+(extra[k]||'')).split(' ')){
  const v=norm(w)
  if(v&&!lexicon.has(v))lexicon.set(v,k)
  for(const i of w.match(/\p{Extended_Pictographic}/gu)||[])if(!icons.has(i))icons.set(i,k)
 }
}
for(const w of ['nope','rien','sobre','present','chat','pain','pay','pie','papa','crema','medias'])lexicon.delete(w)
function identify(s,a){
 if(/^(?:nothing|empty|nada|vaci[oa]|sorry nothing|perdon nada|rien|nope)\b/.test(a))return 'leaf'
 if(/\b(?:leftovers?|sobras?|recalentado|recipe|receta|not a|no more|sin nada|hot chocolate|chocolate caliente|cat food|dog food|comida para|ice cream|helado|apple watch|apple pie recipe|cold feet|a key to|book of|libro de|rice pudding|arroz con leche|de papel|soup spoons?|soup bowl|soup can|key to|llave de mi corazon|pet food|cat toys?|stuffed cat|peluche|dibujos? de|photos? of|fotos? de|a can of|apple juice|orange juice|jugo de|zumo de|cuchara de sopa|soap|peanut butter|lemonade|limonada)\b/.test(a))return 'parcel'
 if(/\bropa vieja\b/.test(a))return /\b(?:lavar|tender|coser|guardar|doblar|de la abuela|lavada|lavanderia|camisas?|pantalones|trapos|armario|donar|doblada|ropa usada|de bebe|de mi|del closet)\b/.test(a)?'parcel':'stew'
 if(/\b(?:sea ?shells?|conchas? (?:de mar|marinas?))\b/.test(a))return 'shells'
 if(/\b(?:chicken noodle|sopa de fideos|consome|sopa de pollo)\b/.test(a))return 'broth'
 if(/\b(?:soup|sopa|sopita|crema de|sinigang)\b/.test(a)&&!/\b(?:soap|spoon|spoons|soup bowl|soup can)\b/.test(a))return 'soup'
 if(/\b(?:banana bread|pan de (?:platano|banana)|garlic bread|pan de ajo)\b/.test(a))return 'bread'
 if(/\b(?:arroz con|fried rice|arroz frito)\b/.test(a))return 'rice'
 if(/\b(?:pie|pay de|tarta de manzana)\b/.test(a)&&!/\b(?:a pie|mi pie|el pie|pie de foto)\b/.test(a))return 'pie'
 if(/\b(?:cake|pastel|bizcocho|tarta|gateau|pastelito|cheesecake)\b/.test(a))return 'cake'
 if(/\b(?:cookies|galletas|biscuits|galletitas)\b/.test(a))return 'biscuits'
 if(/\b(?:cookie|galleta|biscuit)\b/.test(a))return 'cookie'
 const meal=a.match(/\b(?:tacos?|tamal(?:es)?|empanadas?|sandwich(?:es)?|bocadillos?)\b/)
 if(meal)return lexicon.get(meal[0])||'parcel'
 if(/\b(?:cat|gato|gatita|gata|kitten)\b/.test(a)&&/\b(?:toy|juguete|foto|picture|photo)\b/.test(a))return 'parcel'
 if(/चावल/.test(s))return 'rice'
 if(/रोटी/.test(s))return 'bread'
 if(/餃子|饺子|만두/.test(s))return 'dumplings'
 if(/汤面|ラーメン|라면/.test(s))return 'broth'
 if(/スープ|味噌汁|みそ汁|汤|湯|미역국|된장국|شوربة|حساء/.test(s))return 'soup'
 if(/米饭|米飯|ご飯|おにぎり/.test(s))return 'rice'
 if(/寿司|초밥/.test(s))return 'sushi'
 if(/(?:^|\s)papa(?:$|[.,!?\s])/iu.test(s.normalize())&&!/\b(?:mi|tu|su|el|para) papa\b/.test(a))return 'potatoes'
 if(/^(?:pain|du pain|pain frais|pain maison|pain de campagne)$/.test(a))return 'bread'
 if(/^(?:chat|un chat|le chat|mon chat)$/.test(a))return 'cat'
 if(/^(?:crema|pay|medias|un sobre|a present)$/.test(a))return ({crema:'soup',pay:'pie',medias:'socks','un sobre':'letter','a present':'gift'})[a]
 const found=new Set()
 for(const w of a.split(' '))if(lexicon.has(w))found.add(lexicon.get(w))
 if(found.size===1)return [...found][0]
 if(!found.size){
  for(const i of s.match(/\p{Extended_Pictographic}/gu)||[])if(icons.has(i))found.add(icons.get(i))
  if(found.size===1)return [...found][0]
 }
 return 'parcel'
}
let lastFood,match
function fillingInfo(s){
 if(s===lastFood)return match
 const a=norm(s)
 let k=identify(s,a),unit=singles[k]||(sets[k]?k:null),count=0
 if(unit){
  const words=a.split(' '),index=words.findIndex(w=>[unit,sets[unit]].includes(lexicon.get(w)))
  let mark=words[index-1]
  if(!amounts.has(mark)&&!/^\d+$/.test(mark))mark=words[0]
  count=amounts.get(mark)??(/^\d+$/.test(mark)?Number(mark):0)
  const symbols=s.match(/\p{Extended_Pictographic}/gu)||[]
  if(!count&&symbols.length>1&&symbols.every(i=>icons.get(i)===unit))count=symbols.length
  if(count>12||/^(?:zero|cero|0|no|half|media|medio|dozens? of|hundreds? of)\b/.test(a))k='parcel'
  else if(count)k=count===1?unit:sets[unit]
 }
 const warm=['soup','broth','stew','beans','dumplings','rice','tamales','pasta','lasagna','pancakes','samosas'].includes(k)&&
 !/\b(?:cold|cool|chilled|icy|frozen|frio|fria|frios|frias|gazpacho|helad[oa]s?|congelad[oa]s?|not hot|sin calentar|no esta caliente|vichyssoise)\b/.test(a)
 lastFood=s
 return match={k,unit,count,warm}
}
const kind=s=>fillingInfo(s).k,hot=s=>fillingInfo(s).warm

// The request list and its order don't depend on anyone's words.
const pictures={},names=['step','bowl','table','sink','white','base',...Object.keys(pantry)]
const loaded=Promise.all(names.map(k=>new Promise(resolve=>{
 let a=pictures[k]=new Image()
 a.onload=()=>{
  resolve(true)
  if(current.q&&mode&&!stillArt&&whole(current)){stillArt=snapshot();redraw();return}
  if(!mode||mode==='safe'||current.q||motion||drag)return
  const {k:food,unit}=fillingInfo(current.food||'')
  if(![view.room||'step',view.back?'base':'bowl',food,unit].includes(k))return
  if(['open','preview','write'].includes(mode)&&current.food)alt(describe(current))
  redraw()
 }
 a.onerror=()=>resolve(false)
 a.src='/dish/'+k+'.webp'
})))
const fonts=Promise.all([400,500,600,700].map(w=>document.fonts?.load(w+' 28px Jost'))).catch(()=>{})
const bounded=p=>Promise.race([p,new Promise(resolve=>setTimeout(resolve,6000))])
const ready=bounded(Promise.all([loaded,fonts]))
let g,stock=pictures,stillArt=null
// The plain dish waits a moment for its painting, then holds still.
function whole(x){const {k,unit}=fillingInfo(x.food||'');return ['table','white',k,unit].every(n=>!names.includes(n)||pictures[n].complete)}
function snapshot(){
 return Object.fromEntries(names.filter(k=>pictures[k].complete&&pictures[k].naturalWidth).map(k=>[k,pictures[k]]))
}
const navy='#183c82',cream='#fff6df',clay='#993920',brown='#69422e'
function frame(ctx,w,h,fn,art=pictures){
 let prev=g,old=stock;g=ctx;stock=art;g.save()
 try{
  let a=ctx.canvas.width,b=ctx.canvas.height,z=min(a/w,b/h)
  g.setTransform(1,0,0,1,0,0);rect(cream,0,0,a,b)
  g.translate((a-z*w)/2,(b-z*h)/2);g.scale(z,z)
  g.beginPath();g.rect(0,0,w,h);g.clip()
  g.lineCap=g.lineJoin='round';fn()
 }finally{g.restore();g=prev;stock=old}
}
function at(x=0,y=0,z=1,r=0,h=z){g.save();g.translate(x,y);g.rotate(r);g.scale(z,h)}
function up(){g.restore()}
function rect(c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
function pen(c,w=3){g.strokeStyle=c;g.lineWidth=w;g.stroke()}
function fill(c){g.fillStyle=c;g.fill()}
function dot(c,x,y,w,h=w,r=0){g.beginPath();g.ellipse(x,y,w,h,r,0,T);if(c)fill(c)}
function path(d,c,b,n=3){
 let p=new Path2D('M'+d)
 if(c){g.fillStyle=c;g.fill(p)}
 if(b){g.lineWidth=n;g.strokeStyle=b;g.stroke(p)}
}
function line(d,c,n){path(d,null,c,n)}
function gradient(x,y,u,v,...list){
 let f=g.createLinearGradient(x,y,u,v)
 list.forEach((c,i)=>f.addColorStop(i/(list.length-1),c));return f
}
function text(s,x,y,n,w,c=navy,serif=false,dir=G.way(s)){
 g.font=serif?'italic bold '+n+'px Georgia,serif':'500 '+n+'px Jost,system-ui,sans-serif'
 g.textAlign='center';g.textBaseline='middle';g.direction=dir;g.fillStyle=c
 const m=g.measureText(s),l=m.actualBoundingBoxLeft??m.width/2,r=m.actualBoundingBoxRight??m.width/2
 const a=m.actualBoundingBoxAscent??n/2,b=m.actualBoundingBoxDescent??n/2
 at(x,y,min(1,(w-2)/max(1,l+r)),0,min(1,n/max(1,a+b)))
 g.fillText(s,(l-r)/2,(a-b)/2);up()
}
function lines(s,x,y,n,w,count,c=navy,serif=false){
 let rows=G.fold(s,floor(1.7*w/n),count)
 rows.forEach((row,i)=>text(row,x,y+(i-(rows.length-1)/2)*n*1.15,n,w,c,serif,G.way(s)))
}
function photo(k,x,y,w,h){
 let a=stock[k]
 if(!a?.complete||!a.naturalWidth)return false
 g.drawImage(a,x,y,w,h);return true
}
function backdrop(k){
 if(photo(k,0,-60,1000,1000))return
 let wet=k==='sink'
 rect(gradient(0,200,700,840,...(wet?['#f6f2d4','#80b6b0']:['#fff0c3','#e5ac6f'])),0,0,1000,840)
 if(k==='step'){
  rect('#25675e',0,0,1000,183);rect('#a96536',0,164,1000,21)
  rect('#784834',0,817,1000,23)
 }else for(let i=0;i<15;i++)rect('#692c1c22',0,i*(wet?65:183),1000,5)
}
function shadow(w=1){
 at(560,694,w,0,.24*w)
 let f=g.createRadialGradient(0,0,19,0,0,420)
 f.addColorStop(0,'#472331b3');f.addColorStop(.6,'#52251f63');f.addColorStop(1,'#57222200')
 dot(f,0,0,420);up()
}
function bowl(white){
 if(photo(white?'white':'bowl',115,251,770,488))return
 path('118 422Q155 748 500 735Q853 748 882 422Z',white?gradient(138,410,825,675,'#d0ccc4','#fff','#dad6cf'):gradient(138,410,825,675,'#e3cb98','#fff7d9','#ceae8b'))
 if(!white)for(let i=-3;i<=3;i++){
  at(500+i*88,654-i*i*7,.8,-.14*i)
  for(let j=0;j<6;j++){g.rotate(PI/3);dot(navy,0,25,9,17)}up()
 }
 dot(white?'#fff':cream,500,424,384,171);pen(white?'#e7d7c3':navy,9)
 dot(white?gradient(228,278,677,569,'#ddd9d1','#f8f8f6','#fff'):gradient(228,278,677,569,'#c99463','#ffe4b5','#fff8e5'),500,424,363,154)
}
function glaze(n){
 at(500,467,1,0,.82)
 g.globalCompositeOperation='multiply';g.globalAlpha=.88
 let blue='#164795',pale='#4975ad'
 line('-165 57 Q-85 46 -33 58 T111 58',blue,6)
 if(n>1)line('-201 31q38 8 69 3 M-52 76q67 4 98-1M130 54q30 8 76-2',pale,4)
 if(n>2)line('-128 -5Q-61 15 128 -6',blue,7)
 if(n>3)path('-132 -10Q-117 48 -69 49L71 49Q106 46 131 -11Q73 22 -6 20Q-80 20 -132 -10Z',blue)
 if(n>4){
  dot(blue,-58,-53,14,15);path('-71 -39Q-90 -27 -79 1L-42 5Q-37 -38 -71 -39',blue)
  line('-57 -31L-34 -13L-14 -24',blue,9)
 }
 if(n>5){
  line('0 -34L-118 61',pale,7)
  path('-104 39L-149 66L-135 77L-95 51Z',blue)
  line('119 -77q13 -9 23 1q4 -12 20 -11',pale,4)
 }
 if(n>6){
  path('26 5Q34 -51 71 -36L85 -3Z',blue)
  dot(blue,75,-51,14)
  line('59 -29L83 -16L110 -38',blue,8)
 }
 if(n>=8){
  at(119,-34,1,.88)
  path('-13 -12L-10 12H11L15 -12Z',blue)
  line('-17 -13H18',blue,4);up()
  line('131 -44Q173 -66 189 -13 M139 -36Q156 -37 161 -22',pale,5)
  for(let j=0;j<4;j++)dot(blue,176+11*j,-12+sin(5*j)*13,3.5,6,-.4)
 }
 up()
}
function tag(s){
 at(581,450,1,-.085)
 line('-216 -44 Q-322 -169 -80 -211',brown,4)
 path('-231 -54L-194 -78H205V73H-191L-231 37Z','#8b491855')
 path('-233 -59L-197 -85H197V64H-197L-233 31Z','#fff3c8','#aa7246',3)
 dot('#b78649',-207,-18,12);dot(brown,-207,-18,7)
 const rows=G.fold(s,14,3),n=rows.length===1?55:rows.length===2?47:36
 rows.forEach((v,i)=>text(v,5,-10+(i-(rows.length-1)/2)*n*1.13,n,351,brown,true,G.way(s)))
 up()
}
function parcel(s,t,quiet){
 let hop=quiet?0:sin(PI*step(5.7,6.22,t%9))**2
 at(489,384-11*hop,1,.033*hop)
 path('-243 68 Q-242 -74 -106 -127 Q-126 -160 -176 -192 Q-117 -221 -34 -177 L92 -203 L64 -143 Q197 -121 238 67 Q178 159 -79 154 Q-188 133 -243 68',gradient(-182,-121,225,71,'#dfb988','#ffe0ae','#cb8156','#964e37'),brown,3)
 line('-94 -119Q-24 -155 61 -136M-76 -111Q-7 -146 60 -128','#914520',8)
 line('-76 -108Q-195 -32 -201 61M-39 -117Q21 -19 1 86M27 -116Q122 -58 136 36','#ac573344',14)
 up();at(489,384-11*hop,1,.033*hop);g.translate(-489,-384);tag(s);up()
}
const emptyGift=s=>/^(?:nothing|empty|nada|vaci[oa]|sorry nothing|perdon nada|rien|nope)\b/.test(norm(s))
function filling(s,t,q){
 if(q&&emptyGift(s))return
 let k=kind(s),a=stock[k]
 at()
 // Keep the near lip in front of whatever has been put inside.
 let porcelain=q&&stock.white?.complete&&stock.white.naturalWidth
 if(porcelain){g.translate(0,66);g.scale(1,.73)}
 let clip=new Path2D('M139 426L155 -100H845L862 426C862 513 698 575 500 575C302 575 139 513 139 426')
 g.clip(clip)
 if(porcelain&&!liquid.includes(k)){g.scale(1,1/.73);g.translate(0,-139)}
 const {unit,count}=fillingInfo(s)
 if(k!=='parcel'&&unit&&count>1&&!stock[unit]?.naturalWidth)parcel(s,t,q)
 else if(k==='walnuts'&&count===11&&stock.walnut?.naturalWidth&&stock.walnut.complete){
  for(let i=0;i<11;i++){
   let row=floor(i/4)
   at(500+118*(i%4-(row===2?1:1.5)),362+row*62+8*sin(7*i),1,sin(i)*.9)
   g.shadowColor='#4c271692';g.shadowBlur=9;g.shadowOffsetY=8
   photo('walnut',-69,-63,138,126);up()
  }
 }else if(k!=='parcel'&&unit&&count>1){
  const im=stock[unit],cols=Math.ceil(sqrt(count*1.25)),rows=Math.ceil(count/cols)
  const dx=min(245,538/cols),dy=min(181,277/rows)
  const z=min(dx*.93/im.naturalWidth,dy*(rows>1?1.45:1.05)/im.naturalHeight)
  const w=im.naturalWidth*z,h=im.naturalHeight*z
  for(let i=0;i<count;i++){
   const r=floor(i/cols),across=min(cols,count-r*cols),heap=rows>1?min(64,112/(rows-1)):0 // they stand on the bottom of the dish, the near ones in front
   at(500+dx*(i%cols-(across-1)/2)+(rows>2?(r%2?.17:-.17)*dx:0),(rows>1?546:528)-heap*(rows-1-r)-h/2,1,.09*sin(5*i))
   dot('#5c2a1140',0,h/2-4,w*.4,h*.09)
   g.shadowColor='#4c271655';g.shadowBlur=8;g.shadowOffsetY=6
   photo(unit,-w/2,-h/2,w,h);up()
  }
 }else if(liquid.includes(k)){
  dot(null,500,469,337,122);g.clip()
  if(!photo(k,163,347,674,244)){
   rect(k==='soup'?'#e88b28':'#a44423',150,337,700,300)
   for(let i=0;i<36;i++)dot(i%2?'#629239':'#ffd971',500+305*cos(i*9)*cos(i),458+100*sin(i),12,7)
  }
  rect(gradient(250,352,619,565,'#5c18055a','#feba1211','#ffd18822'),130,309,745,300)
 }else if(a?.complete&&a.naturalWidth){
  let w=a.naturalWidth,h=a.naturalHeight
  let small=['leaf','walnut','fig','key','cookie','egg','lemon','tomato'].includes(k)
  let z=min((small?301:k==='cat'?602:545)/w,(small?234:364)/h)
  dot('#73361b3b',521,507,min(276,w*z*.55),70)
  g.shadowColor='#48261182';g.shadowBlur=13;g.shadowOffsetY=12;g.shadowOffsetX=8
  g.drawImage(a,500-w*z/2,554-h*z,w*z,h*z)
 }else if(k==='leaf'){
  at(515,436,.79,-.46)
  path('-139 0Q-91 -95 8 -74Q69 -64 141 3Q7 119 -139 0',gradient(0,-59,0,58,'#afae24','#54822d','#326535'))
  line('-176 12Q-59 -14 132 2','#e1c667',5)
  for(let j=-2;j<=2;j++){
   at(j*35,-5);line('0 0l38 -38M0 0l44 35','#dfd26599',3);up()
  }
  up()
 }else parcel(s,t,q)
 up()
}
function steam(t){
 at()
 for(let i=0;i<4;i++){
  let u=(.25*i+t*.32)%1
  g.globalAlpha=.64*sin(u*PI)*(stock===pictures&&g.canvas===C?1-step(3.5,4.5,t):1)
  at(352+96*i+12*sin(t*2+i),410-u*208,1,0,1+u)
  line('0 0C44 -41 -38 -41 1 -92','#fffde2bb',6+5*u)
  up()
 }
 up()
}

// A linen warp. The near right corner leads, the middle sags and the far hem follows last.
let weave
function linen(){
 if(weave)return weave
 let a=el('canvas');a.width=a.height=180
 let c=a.getContext('2d'),v=c.createImageData(180,180),seed=729
 for(let y=0;y<180;y++)for(let x=0;x<180;x++){
  let i=(x+y*180)*4
  seed=Math.imul(seed,1664525)+1013904223>>>0
  let h=seed/4294967296
  v.data[i]=v.data[i+1]=v.data[i+2]=(x%4===0)!==(y%4===0)?255:59
  v.data[i+3]=h*42
 }
 c.putImageData(v,0,0);return weave=a
}
function cloth(u,tall=1){
 if(u>=1)return
 at()
 const fold=sin(PI*u),lift=step(.04,1,u),last=step(.43,1,u)
 function point(a,b){
  let x=500+(a-.5)*(824+b*97)+b*12*sin(8*a+1)
  let y=415-(208+54*tall)*pow(max(0,sin(PI*a)),.71)+13*sin(11*a)
  let hem=534+92*sin(PI*a)+94*pow(abs(a*2-1),7)+16*sin(29*a)+19*sin(a*13)
  let f=sin(PI*b)
  let trial=.12+.88*pow(a,1.55)*(.29+.71*b)
  let w=fold*trial
  x+=f*(19*sin(a*17)+7*sin(31*a))-lift*246-415*last-94*w+fold*40*b
  y=mix(y,hem,b)-f*(20+18*sin(a*29))+b*4*sin(a*59)
  y-=447*w+u*178+560*last
  y+=38*fold*f*(1-a)
  return [x,y]
 }
 function patch(a,b,c,d){
  g.beginPath()
  for(let [x,y,x1,y1] of [[a,b,c,b],[c,b,c,d],[c,d,a,d],[a,d,a,b]]){
   let n=1+Math.ceil(abs(x1-x)*100+abs(y1-y)*27)
   for(let j=0;j<=n;j++)g.lineTo(...point(mix(x,x1,j/n),mix(y,y1,j/n)))
  }
  g.closePath()
 }
 patch(0,0,1,1)
 g.shadowColor='#45211477';g.shadowBlur=14+18*fold;g.shadowOffsetX=7;g.shadowOffsetY=12+15*fold
 fill('#bfa37e');g.shadowColor='transparent';g.clip()
 rect(gradient(180,185,316,635,'#fffbed','#fff3d6','#f5ce9a','#ffebc7'),-900,-1100,2100,2100)
 for(let [x,w] of [[.134,.006],[.15,.022],[.183,.006],[.827,.007],[.844,.029],[.885,.006]]){
  patch(x,0,x+w,1);fill('#b43d29')
 }
 for(let [y,h] of [[.843,.007],[.867,.031],[.916,.008]]){
  patch(0,y,1,y+h);fill('#b13825ed')
 }
 for(let i=0;i<13;i++){
  let a=i/13,sh=point(a+.04,1),lo=point(a,1),hi=point(a+.083,1)
  let fade=g.createLinearGradient(...lo,...hi)
  fade.addColorStop(0,'#60260e00');fade.addColorStop(.27,'#fffee363')
  fade.addColorStop(.64,i%3?'#66301140':'#75402b70');fade.addColorStop(1,'#59240a00')
  let top=point(a+.058,.11+.14*(i%4))
  path(top.join(' ')+' Q'+[sh[0]-21,sh[1]-54,...lo].join(' ')+' L'+hi.join(' ')+'Z',fade)
 }
 rect(gradient(65,294,925,425,'#9b562a5b','#fff9d745','#fffff234','#9259311e','#441d1866'),-900,-1100,2100,2100)
 rect(g.createPattern(linen(),'repeat'),-900,-1100,2100,2100)
 g.setLineDash([5,4]);patch(.008,.01,.991,.975);pen('#8b523d90',1.7);g.setLineDash([])
 patch(0,0,1,1);pen('#9a593c66',5)
 up()
}
function towel(){
 at(771,669,1,-.145)
 for(let i=2;i>=0;i--){
  let y=14*i
  rect('#a99f8c',-151,y-34,321,149)
  rect('#fffaf0',-151,y-39,321,149)
  for(let j of [105,127])rect('#a7bcb3',j,y-39,6,149)
 }
 up()
}
function flip(x){
 if(!photo('base',112,209,776,525)){
  dot(cream,500,471,389,241);pen(navy,6)
  dot('#eedbbc',500,364,225,137);pen('#b78e66',13)
 }
 at(500,358,1,-.049)
 g.shadowColor='#6f391552';g.shadowBlur=7;g.shadowOffsetY=4
 path('-190 -43L191 -43L183 -26L190 -16L185 2L191 14L186 27L192 45H-191L-186 26L-191 7L-185 -4L-192 -17L-184 -25Z','#fff1bbef')
 g.shadowColor='transparent'
 text(x.name,0,2,53,330,navy,true)
 up()
}
function rinse(t){
 let w=step(0,.24,t)*(1-step(1.53,1.84,t))
 if(w<=0)return
 at();g.globalAlpha*=w
 let x=423+48*sin(4*t)
 rect(gradient(x-15,0,x+25,0,'#eaffffee','#b8e3f28f','#fffee5ac','#75bac18a'),x-15,-100,40,563)
 dot('#a8dfdb81',505,460,277,102)
 for(let j=0;j<34;j++){
  let u=(t*1.1+j*.326)%1,v=(j%2?1:-1)
  dot('#ecfeffca',x+v*u*(58+153*abs(cos(j))),462-abs(sin(PI*u))*(44+139*abs(sin(j*2))),4+j%7,7+j%8)
  pen('#96c3b882',1)
 }
 for(let i=0;i<4;i++){let u=(t*1.6+i/4)%1;dot(null,x,466,186*u,57*u);pen('#fff9e7ab',4*(1-u))}
 up()
}
function scene(x,{room='step',u=1,t=0,empty=false,back=false,water=-1,dx=0,dy=0,tilt=0,zoom=1}={}){
 backdrop(room)
 at(500+dx,500+dy,zoom,tilt);g.translate(-500,-500)
 shadow(back?1.14:1)
 if(back)flip(x)
 else{
  bowl(x.q)
  if(!empty&&x.food&&(u>0||x.q)){
   filling(x.food,t,x.q)
   if(!x.q&&u>.8&&hot(x.food)&&t>0&&!bundled(x.food,stock))steam(t)
  }
  if(empty&&x.n&&!x.q)glaze(x.n)
  if(x.q)towel()
  else if(u<1)cloth(u,liquid.includes(kind(x.food))?.06:1)
  if(!x.q&&water>=0)rinse(water)
 }
 up()
}
function poster(l){
 rect('#fff1cb',0,0,1200,630)
 at(314,-80,.97)
 backdrop('step');up()
 rect(gradient(320,0,636,0,'#fff1cb','#fff1cbe8','#fff1cb70','#fff1cb00'),0,0,640,630)
 at(449,-18,.75)
 shadow();bowl(false);cloth(0,1);up()
 at(260,304,1,-.061)
 let words=tr(l,'title').split(' ')
 let rows=[words.slice(0,2).join(' '),words.slice(2,4).join(' '),words[4]]
 rows.forEach((s,j)=>text(s,0,(j-1)*115,114,448,j===2?clay:navy,true))
 for(let i of [-1,1]){line('-116 '+i*194+'q94 -5 232 0',navy,4);dot(clay,0,i*194,9)}
 up()
}
function movie(ctx,t,x,art=x.art||pictures){
 let l=x.l
 if(ctx.canvas.width>ctx.canvas.height)return frame(ctx,1200,630,()=>poster(l),art)
 frame(ctx,1000,1250,()=>{
  rect(cream,0,0,1000,1250)
  let v={t},heading=tr(l,x.q?'quiet':'arrival'),say=true
  if(x.q){v={room:'table',t:0}}
  else if(t<8.1){
   v.u=step(2.18,4.27,t)
   v.zoom=1+.045*step(.1,2.4,t)
   v.dy=-935*step(7.44,8.1,t)
   say=t>3.72
  }else if(t<11.72){
   v.room='sink';v.empty=true;v.water=t-8.57
   v.dy=-922*(1-step(8.1,8.72,t)+step(11.1,11.72,t));say=false
   heading=tr(l,'clean')
  }else{
   v.room='step';v.u=0
   v.dy=-890*(1-step(11.72,12.31,t))-122*step(13.8,15,t)
   v.dx=-1100*step(13.8,15,t);v.tilt=-.055*step(13.92,15,t)
   heading=tr(l,'title');say=false
  }
  text(heading,500,90,x.q?57:76,905,navy,true)
  at(0,172);g.beginPath();g.rect(0,0,1000,840);g.clip();scene(x,v);up()
  if(say){
   lines(x.food,500,x.note?1080:1124,49,898,2,navy,true)
   if(x.note)lines(x.note,500,1186,37,899,2,brown)
  }else if(!x.q&&t<2.27)text(tr(l,'socks'),500,1115,51,900,brown)
 },art)
}

// The wood speaks first. The foot of the dish touches again, a little farther round.
function soundtrack(k,muted=false){
 let rate=48000,len=k==='film'?seconds:2.65
 let b=new AudioBuffer({length:round(rate*len),sampleRate:rate,numberOfChannels:1})
 if(muted)return b
 let data=b.getChannelData(0),seed=97
 function voice(t,d,f,v,decay,hiss=0,bend=0){
  let n=0,p=0
  for(let i=0,j=round(t*rate);i<d*rate&&i+j<data.length;i++){
   seed=Math.imul(1664525,seed)+1013904223>>>0
   let s=i/rate,u=s/d,r=seed/2147483648-1
   n+=.24*(r-n);p+=T*f*(1+bend*exp(-u*13))/rate
   data[i+j]+=v*min(1,s/.0025,(d-s)/.013)*exp(-u*decay)*(sin(p)+hiss*(n+.15*r))
  }
 }
 function down(t){
  for(let [lag,gain] of [[0,1],[.046,.45],[.095,.14]]){
   for(let [f,d,v] of [[102,.23,.27],[207,.15,.16],[396,.105,.084],[788,.55,.095],[1226,.48,.073],[2006,.29,.044],[3373,.18,.027]])
    voice(t+lag,d,f,v*gain,6,f<120?.98:.084,f<400?.24:0)
   voice(t+lag,.047,380,.12*gain,5,2.3)
  }
  voice(t+.12,.106,138,.042,2,2.3)
 }
 function stepIn(t){
  for(let [i,f] of [[0,910],[.36,685]])for(let r of [1,2.014,3.09])voice(t+i,1.33,r*f,.101/r,5,0,.004)
  for(let i of [1.1,1.58]){
   voice(t+i,.18,95,.093,5,.7,.37)
   for(let j=0;j<12;j++)voice(t+i+j*.016,.066,0,.039*sin(PI*j/12),1,1.67)
  }
 }
 function lid(t){
  for(let i of [0,.08])for(let f of [533,1061,2167,2970])voice(t+i,.44,f,i?.022:.06,5,.15)
  for(let i=0;i<19;i++)voice(t+i*.034,.115,0,.037*sin(PI*i/19),2,1.56)
 }
 function water(t){
  voice(t,.108,751,.071,5,1.1)
  for(let i=0;i<87;i++){
   let z=min(1,i/12,(87-i)/10)
   voice(t+i*.019,.13,0,.064*z,1.6,1)
   voice(t+i*.019,.059,410+1290*abs(cos(46*i)),.023*z,3,.23,-.34)
  }
  for(let i of [1.8,2.12])voice(t+i,.09,1043*i,.043,4,.18,-.46)
 }
 if(k==='film'){stepIn(.07);lid(2.32);water(8.55);down(12.29);voice(13.95,.23,114,.08,5,1.2);voice(14.43,.24,95,.068,5,1.3)}
 else ({bell:stepIn,down,lid,water})[k](.01)
 for(let i=data.length-1;i>=0;i--){
  if(i>1452)data[i]+=.13*data[i-1452]
  data[i]=Math.tanh(data[i]*2.4)*min(1,(data.length-i)/1500)
 }
 return b
}
let ac,on=false,retry=false,away=false,job,file,prepared
function soundLabel(){
 S.textContent=L(retry?'retry':on?'on':'off')
 S.setAttribute('aria-pressed',String(on))
}
function hush(){let a=ac;ac=null;G.close(a);G.loud(false)}
function audioFailed(){hush();on=false;retry=true;soundLabel()}
function listen(){
 if(!on||away||job||current.q)return
 try{
  if(ac?.state==='running')return
  hush();G.loud(true)
  let a=ac=new(window.AudioContext||window.webkitAudioContext)(),t=a.currentTime,ran=false
  function fail(){if(ac===a)audioFailed()}
  function state(){
   if(ac!==a)return
   if(a.state==='running')ran=true
   else if(ran||a.state==='closed'||a.state==='interrupted')fail()
  }
  let ping=a.createBufferSource()
  ping.buffer=a.createBuffer(1,1,a.sampleRate);ping.connect(a.destination);ping.start()
  a.onstatechange=state;a.resume().then(state,fail);state()
  setTimeout(()=>{if(ac===a&&(!ran||a.currentTime<=t))fail()},1500)
 }catch{audioFailed()}
}
function sound(k){
 if(!on||current.q||away||job)return
 if(ac?.state!=='running')listen()
 if(!ac)return
 try{
  let src=ac.createBufferSource()
  src.buffer=soundtrack(k);src.connect(ac.destination);src.start()
 }catch{audioFailed()}
}
S.onclick=()=>{
 if(away||job||current.q)return
 on=!on;retry=false;file=prepared=null
 if(mode==='book')F.textContent=L('film')
 if(on)sound(mode==='door'?'bell':'down')
 else hush()
 soundLabel()
}

const add=(p,tag,s='',id='')=>{
 let e=el(tag);e.textContent=s;if(id)e.id=id;p.append(e);return e
},row=p=>{let r=add(p,'div');r.className='row';return r},
btn=(p,k,fn,cls='')=>{
 let b=add(p,'button',L(k),k);b.type='button';b.className=cls
 b.onclick=()=>{if(b.isConnected&&!away&&!job&&!motion)fn(b)}
 return b
},main=(p,k,fn)=>btn(p,k,fn,'blue'),
paragraph=(p,s,cls='')=>{let e=add(p,'p',s);e.className=cls;e.dir='auto';return e},
alt=s=>C.setAttribute('aria-label',s),
heading=s=>{$('h1').textContent=s;$('h1').dir='auto'}
let mode='',here,original=null,current=sample(home),broken=false,draft=null,view={},motion,drag,
 raf=0,last=0,clock=0,language=$('#lang'),tableTop=false
function stop(){cancelAnimationFrame(raf);raf=0}
function redraw(){if(!raf&&!away&&!job&&mode)raf=requestAnimationFrame(tick)}
function refresh(){stop();last=now();tick()}
function tick(){
 stop()
 if(away||job||mode==='safe')return
 let t=now(),dt=min(.08,max(0,t-last));last=t
 let moves=!calm.matches&&!current.q
 if(motion){
  motion.t+=dt
  let f=moves?K(motion.t/motion.len):1
  view=motion.path(f)
  if(f>=1){let done=motion.done;motion=null;done();return}
 }
 if(current.q&&!stillArt)return frame(C.getContext('2d'),1000,840,()=>{})
 const alive=moves&&!motion&&['open','preview'].includes(mode)&&current.food&&clock<4.5
 if(alive)clock+=dt
 const bundle=current.food&&bundled(current.food)
 const drifting=alive&&!bundle&&hot(current.food)
 const time=drifting?clock:alive&&bundle?5.7+clock:0
 frame(C.getContext('2d'),1000,840,()=>scene(current,{...view,t:time}),stillArt||motion?.art||drag?.art||pictures)
 if(motion||drifting||alive&&bundle&&clock<.54)redraw()
}
function move(len,path,done){
 motion={len,path,done,t:0,art:snapshot()}
 refresh()
}
function release(){
 let d=drag;drag=null
 if(d)try{pad.releasePointerCapture(d.id)}catch{}
}
function clearShare(){
 I.replaceChildren();B.value='';B.hidden=true;B.setAttribute('aria-label',L('copy'))
}
function base(m,x,h,label,v,focus=true){
 stop();release();motion=null;clock=0;mode=m;current=x;view=v
 stillArt=x.q?(stillArt||(whole(x)?snapshot():null)):null
 if(x.q&&!stillArt)setTimeout(()=>{if(current.q&&!stillArt){stillArt=snapshot();redraw()}},3000)
 file=prepared=null;clearShare()
 $('#bigger[open]')?.close()
 if($('#giftWords'))$('#giftWords').textContent=''
 document.body.className=m+(x.q?' quiet':'')
 document.documentElement.lang=lang?'es':'en'
 document.title=L(m==='safe'?'home':x.q?'quiet':original?'arrival':'title')
 language.hidden=false;language.textContent=L('language');language.lang=lang?'en':'es'
 S.hidden=!!x.q
 if(x.q){on=retry=false;hush()}
 soundLabel()
 $('#home').textContent=L('home');$('#tools').hidden=true
 $('#bad').textContent=broken?L('missing'):''
 $('#privacy').textContent=L(x.q?'quietPrivacy':'privacy')
 W.replaceChildren();M.replaceChildren()
 heading(h);alt(label)
 if(focus){$('h1').focus({preventScroll:true});scrollTo(0,0)}
 refresh()
}
function help(){
 broken=false;draft=null
 base('safe',{q:true},'','',{},false)
 $('#privacy').textContent=''
 let a=add(W,'a',L('safe'));a.href='/awake/';a.focus()
}
function large(s){
 let first=!$('#bigger')
 G.bigger(s)
 let d=$('#bigger')
 if(first)G.fit(d)
 d.setAttribute('aria-label',L('larger'))
 d.querySelector('button').textContent=L('close')
 $('#giftWords').focus({preventScroll:true});d.scrollTop=0
}
function bundled(s,art=pictures){
 const {k,count,unit}=fillingInfo(s)
 if(k==='parcel')return true
 if(k==='leaf'||liquid.includes(k))return false
 return !art[count>1&&unit?unit:k]?.naturalWidth
}
function describe(x){
 if(x.q)return L('white')
 const k=kind(x.food)
 return [L('open',{item:iso(x.food)}),bundled(x.food)?L('bundle'):k==='leaf'&&emptyGift(x.food)?L('leaf'):hot(x.food)&&mode!=='write'&&!calm.matches?L('steam'):''].filter(Boolean).join(' ')
}
function words(x){
 if(x.q)paragraph(W,x.food,'note')
 if(x.note)paragraph(W,x.note,'note')
 if(!x.q){
  if(emptyGift(x.food))paragraph(W,L('leaf'))
  else if(!bundled(x.food)&&hot(x.food))paragraph(W,L('still'))
 }
 btn(M,'larger',()=>large([x.food,x.note].filter(Boolean).map(iso).join('\n\n')),'plain')
}
function door(focus=true){
 let x=original||sample(lang)
 if(x.q){
  base('quiet',x,L('quiet'),L('white'),{room:'table'},focus)
  words(x);return
 }
 base('door',x,L(original?'arrival':'title'),L('corner'),{u:0},focus)
 if(x.to)paragraph(W,L('address',{who:iso(x.to)}),'note')
 paragraph(W,L('socks'))
 if(original)paragraph(M,L('copyNote'),'fine')
 let r=row(W)
 main(r,'lift',()=>lift(view.u))
 if(!original)btn(r,'start',()=>write(),'plain')
}
function lift(from){
 release();sound('lid')
 move(.89*(1-from)+.12,f=>({u:mix(from,1,E(f))}),()=>opened(false))
}
const pad=$('#scene'),hem=$('#hem')
function cancelPull(){
 if(!drag)return
 release();view.u=0;redraw()
}
document.addEventListener('pointerdown',e=>{
 if(drag&&drag.id!==e.pointerId)cancelPull()
},true)
addEventListener('resize',cancelPull)
pad.onpointerdown=e=>{
 if(mode!=='door'||motion||away||job||drag||e.button||!e.isPrimary)return
 const corner=e.target===hem
 try{pad.setPointerCapture(e.pointerId)}catch{return}
 drag={art:snapshot(),id:e.pointerId,x:e.clientX,y:e.clientY,h:max(1,C.getBoundingClientRect().height),
  corner,moved:false,u:0,at:e.timeStamp,dy:0,speed:0}
}
function pull(e){
 const d=drag,dx=d.x-e.clientX,dy=d.y-e.clientY
 if(abs(dx)+abs(dy)>9)d.moved=true
 if(!d.moved)return
 if(!d.corner||dy< -10||abs(dx)>max(16,1.35*abs(dy)))return cancelPull()
 const dt=e.timeStamp-d.at
 if(dt>0&&(d.dy!==dy||dt>75)){
  d.speed=(dy-d.dy)/dt;d.at=e.timeStamp;d.dy=dy
 }
 const u=K((dy+.15*dx-7)/(.61*d.h))
 d.u=u*(.46+.54*u)
 if(!calm.matches){view.u=d.u;redraw()}
}
pad.onpointermove=e=>{if(e.pointerId===drag?.id)pull(e)}
pad.onpointerup=e=>{
 if(e.pointerId!==drag?.id)return
 pull(e)
 if(!drag)return
 const d=drag,f=view.u
 release()
 if(!d.moved||d.u>=.35||d.dy>max(25,d.h*.15)&&d.speed>.5)return lift(f)
 if(!f)return
 move(.26+.22*f,t=>({u:f*(1-t*t)}),()=>{view.u=0;refresh()})
}
pad.onpointercancel=pad.onlostpointercapture=e=>{if(e.pointerId===drag?.id)cancelPull()}
function opened(preview){
 let x=current
 base(preview?'preview':'open',x,x.food,describe(x),{u:1})
 words(x)
 if(preview){main(row(W),'done',()=>book(x));return}
 let r=row(W)
 main(r,'wash',()=>{
  alt(L('washing'));sound('water')
  move(2.44,f=>({room:'sink',empty:true,water:2.44*f,dy:-98*(1-step(0,.14,f))}),()=>cleanDish(false))
 })
 btn(r,'cover',()=>door(),'plain')
}
function cleanDish(wood){
 tableTop=wood
 let x=current,room=wood?'table':'sink'
 base('clean',x,L(wood?'board':'clean'),L('board')+' '+L(x.n===1?'one':x.n<8?'some':'boat'),{room,empty:true})
 paragraph(W,L('dry'))
 let r=row(W)
 main(r,'fill',()=>write())
 btn(r,'under',tape)
 btn(M,'again',()=>{
  let hit=false
  move(.57,f=>{if(!hit&&f>=.92){sound('down');hit=true}return ({room:'table',empty:true,dy:-102*sin(PI*f)**2,tilt:.036*sin(T*f)})},()=>cleanDish(true))
 },'plain')
}
function tape(){
 let x=current
 base('tape',x,L('tape'),L('backside'),{room:'table',back:true})
 if(x.name)paragraph(W,L('tapeName',{who:iso(x.name)}),'note')
 else paragraph(W,L('blank'))
 let ol=add(W,'ol','','paper')
 ol.setAttribute('aria-label',L('history'))
 x.list.forEach((s,i)=>{
  const li=add(ol,'li')
  if(i===x.list.length-1)add(li,'span',L('latest')+' ')
  add(li,'bdi',s).dir='auto'
 })
 let r=row(M)
 btn(r,'back',()=>cleanDish(tableTop),'plain')
 btn(r,'larger',()=>large([x.name,...x.list].filter(Boolean).map(iso).join('\n')),'plain')
 main(r,'fill',()=>write())
}

function candidate(d){
 if(d.hard||[d.food,d.line,d.name,d.to||''].some(tender))return plain(lang,d.food,d.line)
 const list=[...(original?.list||[]),d.food].slice(-10)
 return {l:lang,id:d.id,n:min(8,list.length),name:d.name,food:d.food,note:d.line,list,to:d.to||'',q:false}
}
function write(d=null){
 if(!d)d={name:original?.name||'',to:'',food:'',line:'',hard:false,id:original?.id||newId(),back:mode}
 broken=false
 draft=d
 let x=candidate(d)
 base('write',x,L(x.q?'quiet':'next'),L('writing'),{room:'table'})
 let f=add(W,'form');f.autocomplete='off';f.noValidate=true
 function field(k,n){
  let a=add(add(f,'label',L(k)),k==='line'?'textarea':'input','',k)
  a.dir='auto';a.autocomplete='off';a.autocapitalize='off';a.spellcheck=false;a.setAttribute('autocorrect','off')
  a.setAttribute('aria-describedby',k==='food'?'error privacy':'error')
  if(k==='line')a.rows=2
  a.value=d.raw?.[k]??d[k]??''
  a.oninput=e=>{if(!e.isComposing)update()}
  a.oncompositionend=update
  let count=add(a.parentElement,'span','','count-'+k);count.className='count';count.setAttribute('aria-hidden','true')
  return {a,k,n,count}
 }
 let fields=[field('food',40)]
 let ideas=row(f);ideas.id='ideas'
 for(let k of ['soup','fruit','shears'])btn(ideas,k,()=>{fields[0].a.value=L(k);update()},'plain')
 fields.push(field('line',56))
 fields.push(field('to',40))
 if(!original)fields.push(field('name',40))
 let care=add(f,'label','','care'),hard=add(care,'input','','hard')
 hard.type='checkbox';hard.checked=d.hard;hard.onchange=update;care.append(L('hard'))
 f.prepend(care)
 let error=add(f,'p','','error');error.setAttribute('role','alert')
 let support=add(f,'div','','support');support.setAttribute('role','status')
 let r=row(f)
 btn(r,'back',()=>{
  if(d.back==='door')return door()
  current=original||sample(lang)
  if(d.back==='tape')return tape()
  cleanDish(tableTop)
 },'plain')
 let leave=add(r,'button',L('leave'),'leave');leave.type='submit';leave.className='blue'
 function update(){
  if(!f.isConnected)return
  error.textContent=''
  for(let {a,k,n,count} of fields){
   d.raw??={}
   d.raw[k]=a.value
   d[k]=a.value.length>2048?'':clean(a.value)
   const tooLong=a.value.length>2048,m=tooLong?0:G.letters(d[k]).length
   count.textContent=tooLong?L('short'):m+' / '+n
   count.hidden=!tooLong&&m<n-8;count.classList.toggle('long',tooLong||m>n)
   a.removeAttribute('aria-invalid')
  }
  d.hard=hard.checked
  const risk=[d.name,d.food,d.line,d.to||''].some(unsafe)
  if(risk&&!support.firstChild)add(support,'a',L('safe')).href='/awake/'
  if(!risk)support.replaceChildren()
  current=risk?plain(lang,'',''):candidate(d)
  let q=current.q
  stillArt=q?(stillArt||snapshot()):null
  if(q&&(on||retry)){on=retry=false;hush();soundLabel()}
  document.body.classList.toggle('quiet',q);S.hidden=ideas.hidden=q
  for(const {a,k} of fields)if(k==='to'||k==='name')a.parentElement.hidden=q&&!unsafe(d[k])&&!tender(d[k])
  $('#privacy').textContent=L(q?'quietPrivacy':'privacy')
  heading(risk?'':L(q?'quiet':'next'));document.title=L(risk?'home':q?'quiet':'title')
  if(!good(current.food,40))current={...current,food:''}
  alt(current.food?describe(current):L(q?'white':'writing'))
  redraw()
 }
 f.onsubmit=e=>{
  e.preventDefault()
  if(away||job||!f.isConnected||motion)return
  update();if(!f.isConnected)return
  function err(k,a,n){
   error.textContent=L(k,{n});a.setAttribute('aria-invalid','true')
   a.focus();a.scrollIntoView({block:'center'})
  }
  if(support.firstChild){support.firstChild.focus();return}
  if(fields[0].a.value.length>2048)return err('short',fields[0].a)
  if(!d.food)return err(current.q?'quietNeeded':'needed',fields[0].a)
  for(let {a,k,n} of fields){
   if(a.parentElement.hidden)continue
   if(a.value.length>2048)return err('short',a)
   if(!good(d[k],n,k!=='food'))return err('length',a,n)
  }
  let next=candidate(d)
  try{next=read(wire(next))}catch(reason){
   if(reason==='unsafe')return help()
   return err('short',fields[0].a)
  }
  document.activeElement?.blur()
  if(next.q)return book(next)
  for(const control of f.elements)control.disabled=true
  sound('lid')
  move(.82,f=>({room:'table',u:1-f*f}),()=>book(next,true))
 }
 update()
}
function book(x,land=false){
 x={...x,l:lang}
 base('book',x,L(x.q?'quiet':'placed'),L(x.q?'white':'wrapped'),x.q?{room:'table'}:{u:0})
 if(x.q)words(x)
 else{
  if(x.to)paragraph(W,L('address',{who:iso(x.to)}))
  paragraph(W,x.food,'note')
  paragraph(M,L('copyNote'),'fine')
  if(x.note)paragraph(W,x.note)
  btn(M,'preview',()=>opened(true),'plain')
 }
 $('#tools').hidden=false;$('#send').textContent=L('send');F.textContent=L('film')
 btn(M,'edit',()=>write(draft),'plain')
 if(land&&!x.q)sound('down')
}
$('#send').onclick=()=>{
 if(job||away||mode!=='book')return
 clearShare()
 G.send(url(current),{info:I,box:B})
}
const messages=new Map(['show','copyIt','instruction','copied'].map(k=>dict.get(k)))
new MutationObserver(()=>{
 if(!lang)return
 for(let e of [I,...I.querySelectorAll('button')])for(let n of e.childNodes)
  if(n.nodeType===3&&messages.has(n.data))n.data=messages.get(n.data)
 if(!B.hidden)B.setAttribute('aria-label',L('manual'))
}).observe(I,{childList:true,subtree:true})
window.visualViewport?.addEventListener('resize',()=>{
 const a=document.activeElement
 if(!a?.matches('#work input,#work textarea,#link'))return
 requestAnimationFrame(()=>{
  if(!a.isConnected||document.activeElement!==a||visualViewport.scale>1.05)return
  const r=a.getBoundingClientRect(),v=visualViewport
  if(r.bottom>v.offsetTop+v.height-8||r.top<v.offsetTop+8)a.scrollIntoView({block:'center'})
 })
})
language.onclick=()=>{
 if(job||motion||away||G.reading())return
 lang=1-lang
 if(mode==='write')return write(draft)
 if(mode==='book')return book(current)
 if(mode==='preview')return opened(true)
 current=original||sample(lang)
 if(mode==='open')return opened(false)
 if(mode==='tape')return tape()
 if(mode==='clean')return cleanDish(tableTop)
 door()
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
 let prep=prepared,x=prep?.x||{...current}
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
  F.textContent=L('cancel',{n:round(K(p)*100)})
 }
 controls.forEach(b=>b.disabled=true);progress(0);stop();hush()
 try{
  let mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4'].find(s=>window.MediaRecorder?.isTypeSupported?.(s))
  if(mime)try{
   rec=new(window.AudioContext||window.webkitAudioContext)();rec.resume().catch(()=>{})
  }catch{}
  let sound=prep?.sound,blob
  if(!sound){
   sound=soundtrack('film',x.q)
   if(!x.q)await bounded(Promise.all([loaded,fonts]))
   x.art=x.q&&stillArt?stillArt:snapshot()
   if(signal.aborted)return
   if(plan&&plan.how!=='fast'||!plan&&!window.VideoEncoder&&mime){prepared={x,sound};return}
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
 }catch{if(!signal.aborted)I.textContent=L('fail')}
 finally{done()}
}

function load(){
 here=location.href;on=retry=false;job?.abort();hush()
 lang=home;broken=false;original=draft=null;tableTop=false;stillArt=null
 if(location.hash||/\/you(?:\/index\.html|\/)?$/.test(location.pathname)){
  try{
   const data=G.read()
   if(Array.isArray(data)&&[0,1].includes(data[1]))lang=data[1]
   original=read(data)
  }catch(e){if(e==='unsafe')return help();lang=home;broken=true}
 }
 door(false)
}
function navigate(){if(here!==location.href)load()}
addEventListener('popstate',navigate);addEventListener('hashchange',navigate)
G.nap(()=>{
 away=true;stop();hush();job?.abort()
 if(drag){release();view.u=0}
},()=>{away=false;navigate();refresh()})
function reduce(){
 if(calm.matches&&drag){release();view.u=0}
 refresh()
}
if(calm.addEventListener)calm.addEventListener('change',reduce)
else calm.addListener?.(reduce)
load()
fonts.then(redraw)
const example=sample(home)
window.DISH={seconds,ready,draw:(ctx,t)=>movie(ctx,K((Number(t)||0)/seconds)*seconds,example)}
})()
