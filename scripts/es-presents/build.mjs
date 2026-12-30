// The Spanish copies of the presents, in public/es/. Every sentence goes back exactly where its English stood, and nothing else changes.
//
//   npm install --no-save acorn        the one thing it needs that the site doesn't
//   node scripts/es-presents/build.mjs [name...]
//
// Run it after changing one of the pages in words.json, and add the Spanish of any new sentence there: it says which ones have none.
// The words are by GPT-6.3 Astra, each page read by a second one and by Claude. Nobody who grew up speaking Spanish has read them all: corrections are very welcome.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import * as acorn from 'acorn';

const P = new URL('../../public/', import.meta.url).pathname, OUT = P + 'es/', ONLY = process.argv.slice(2);
const W = JSON.parse(readFileSync(new URL('words.json', import.meta.url), 'utf8')), G = Object.keys(W.pages), read = f => readFileSync(P + f, 'utf8');
// these have one page and no other for whoever receives it, and newyear's script has a name of its own
const FILE = { painted: 'painted', midnights: 'midnights', newyear: 'midnight', everybody: 'everybody', answers: 'answers' };
const PARTS = g => [g + '/index.html', ...(FILE[g] ? [] : [g + '/you/index.html']), g + '/' + (FILE[g] || g) + '.js'], MADE = OUT + 'made-from.json', made = existsSync(MADE) ? JSON.parse(readFileSync(MADE, 'utf8')) : {};
const left = [], miss = []; let done = 0;

// where the words are in a page
const find=(html,js,parse)=>{
const out=[],put=(k,s,c='',x={})=>{out.push({k,s,c,...x})},un=s=>s.replace(/&quot;/g,'"').replace(/&#x27;|&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&')
const get=(re)=>{const m=html.match(re);return m?un(m[1]):''}
put('t',get(/<title>([^<]*)<\/title>/),'title');put('t',get(/name="description" content="([^"]*)"/),'line');put('t',get(/og:image:alt" content="([^"]*)"/),'picture')
const body=html.slice(html.indexOf('.css">',html.lastIndexOf('rel="stylesheet"'))+6,html.lastIndexOf('<script src'))
const tag=/<(\/?)([a-z][\w-]*)((?:\s+[\w:-]+(?:="[^"]*")?)*)\s*\/?>|([^<]+)/gi
let m,open=[]
while(m=tag.exec(body)){
if(m[4]){const s=un(m[4]);if(/\p{L}{2}|\p{L}/u.test(s)&&s.trim())put('h',s.trim(),'<'+(open.at(-1)||'')+'>')}
else if(!m[1]){
for(const a of m[3].matchAll(/([\w:-]+)="([^"]*)"/g))if(['aria-label','placeholder','title','alt','aria-description','label'].includes(a[1])&&/\p{L}/u.test(a[2]))put('h',un(a[2]),a[1])
if(!/^(input|br|img|link|meta|path|circle|hr)$/i.test(m[2])&&!/\/>$/.test(m[0]))open.push(m[2])
}else open.pop()
}
const ast=parse(js,{ecmaVersion:'latest',ranges:false}),skip=new Set,lits=[]
const visit=(n,p,key)=>{
if(!n||typeof n.type!='string')return
if(n.type=='Literal'&&typeof n.value=='string'){lits.push([n.start,n.end,n.value,p,key]);return}
if(n.type=='TemplateLiteral'){for(const q of n.quasis)lits.push([q.start,q.end,q.value.cooked,n,'quasi']);for(const e of n.expressions)visit(e,n,'expr');return}
for(const k in n){if(k=='type'||k=='start'||k=='end'||k=='loc')continue;const v=n[k];if(Array.isArray(v))v.forEach(x=>visit(x,n,k));else if(v&&typeof v=='object')visit(v,n,k)}
}
visit(ast,null,'')
lits.sort((a,b)=>a[0]-b[0])
const css=/^(#[\da-f]{3,8}|[\d.]+(px|em|%|vw|dvh|s|ms)?|[\d.]+px .*|\d+ \d+px .*|(bold|italic|normal|\d{3}) .*(px|serif|Jost).*|source-over|lighter|multiply|screen|destination-\w+|evenodd|nonzero|center|left|right|middle|alphabetic|round|butt|bevel|ltr|rtl|white|black|transparent|none|auto|smooth|block|nearest|start|end)$/i
const name=/^(use strict|2d|lowpass|highpass|bandpass|sine|square|triangle|sawtooth|suspended|running|closed|interrupted|visibilitychange|pointer\w+|key\w+|click|change|input|resize|pageshow|pagehide|Arrow\w+|Enter|Escape|Space|Tab|Home|End|AbortError|NotAllowedError|video\/mp4|image\/\w+|audio\/\w+|text\/\w+|canvas|button|div|span|select|option|label|p|a|b|i|em|small|section|article|dialog|header|footer|nav|main|h1|h2|img|video|audio|input|textarea|path|svg|string|number|object|function|undefined|boolean|aria-\w+|role|hidden|disabled|tabindex|lang|dir|href|src|class|id|value|type|max|min|step|width|height|title|alt|true|false|polite|numeric|2-digit|long|short|narrow|full|medium|always|UTC|NFD|NFC|NFKD|en|en-US|en-GB|sv-SE|h23|month|day|year|weekday|hour|minute|second|grapheme|word|data-\w+|\w+=\w*)$/
for(const [a,z,s,p,key] of lits){
if(!/\p{L}/u.test(s)||css.test(s.trim())||name.test(s.trim()))continue
if(/^[MmLlHhVvCcSsQqTtAaZz\d\s.,+-]+$/.test(s)&&/\d/.test(s))continue
if(/^[#.\[]?[\w-]+([\s>:.#\[\]="'()*,~+-]|\w)*$/.test(s)&&/[#.\[>:=]/.test(s)&&!/ [a-z]+ [a-z]/.test(s)&&!/\.$|: $|\. /.test(s))continue
if(p&&p.type=='MemberExpression')continue
if(p&&p.type=='Property'&&key=='key')continue
if(p&&p.type=='CallExpression'&&p.callee&&(p.callee.name=='$'||/^(querySelector|querySelectorAll|closest|addEventListener|removeEventListener|getContext|createElement|matchMedia|matches|setProperty|getPropertyValue|getElementById|load|check|setAttribute|toggle|add|remove|contains)$/.test(p.callee.property?.name||'')&&(key!='arguments'||p.arguments[0].start==a)))continue
const n=js.slice(Math.max(0,a-26),a).replace(/\s+/g,' ')+'['+']'+js.slice(z,z+22).replace(/\s+/g,' ')
put('j',s,n,{at:a})
}
out.forEach((x,i)=>x.i=i+1)
return out}
// never words for people
const drop=s=>/^#?(?=[\da-f]*\d)[\da-f]{3,8}$|^[\da-f]{6}$|^(bold|italic|normal)[\s\d]*(px)?\s*$|^\s*px\s*$|^(source-|destination-|multiply|screen|granted|suspended|running|image\/|video\/|audio\/|text\/)|^ABCDEFGH|serif$|^[^\p{L}]*$|^(l|m|s|r|t|b|c|e|x|y|to|h|w)$|^\.[\w-]+$|^[a-z]+\([^)]*\)$|^(2d|en-US|en-GB|short|long|numeric|2-digit|auto|center|middle|round|square|butt|bevel|miter|alphabetic|hanging|evenodd|nonzero|smooth|nearest|Enter|Escape|Tab|Space|ArrowLeft|ArrowRight|ArrowUp|ArrowDown|high|low|touch|mouse|pen|none|block|inline|hidden|true|false|polite|assertive|button|input|canvas|option|select)$/u.test(s)||/^\(?(prefers|orientation|pointer|min-|max-)|^https?:|^\/[\w/.#-]*$|px .*(Jost|Georgia|serif|system-ui)|^[A-Z]$|^[\da-f\s]{40,}$|^use |\bcodecs=/.test(s)
const esc=(s,q)=>s.replace(/\\/g,'\\\\').split(q).join('\\'+q).replace(/\n/g,'\\n').replace(/\r/g,''),html_=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'),edge=(e,s)=>(e.match(/^\s*/)[0]||(/^[’']s\b/.test(e)&&!/^[,.;:?!]/.test(s.trim())?' ':''))+s.trim()+e.match(/\s*$/)[0]
// names the scripts use among themselves: a state, a class, an id, a kind of field. never words for people
const EVERY=new Set('repeat scroll storage blur noopener _blank monospace off canceled interrupted checkbox fieldset li figure address resize interactive'.split(' ')),HERE={bigday:'look soup lid dusk popstate hashchange all returned sent home made flask sheet awake asleep (any-pointer:coarse) focusin mo heard answer tell door ?again async',thekey:'gold card sign open pot home street step room later made sent returned answered gate walk fire wind popstate hashchange strip bare brass ring key k a tall',bicycle:'popstate hashchange inactive _end v2_ utf-8 bicycle. results work welcome watch pencil ring free joined feet pedal zero nosteer steer noseat seat pair uneven egg trike solo navigation end back front',visiting:'popstate hashchange inactive summary details pre-line bdi custom visiting. latn gregory es pause navigate',myname:'output legend popstate hashchange sample sent own inactive bdi one loud long px) px, translate( translateY( tap draft error',thankyou:'popstate hashchange own error how sent sample italic thankyou. scaleX(1)',hearts:'hashchange',samemoon:'hashchange',friday:'hashchange focus salir DOODDO LUNLSL TTRMMM MMRMIM JJUJEE VVIVVV SDASDD SUUDDD MONMOM TTSTUT WESWNE TTSHTT FRIFFF rgba(6,12,26,',bracket:'hashchange',newhome:'hashchange',outofoffice:'hashchange fast error cope italic',rabbit:'hashchange first early late bigger th st nd rd q italic desk',potluck:':me :home: bdi Error italic hashchange latn gregory',onmyway:'hashchange popstate received sent answered park edit quiet default {text} italic',sitter:'stamp rub drop name hashchange NFKC',decorations:'seal in wait cover note ready saved tape open rip film hashchange popstate pushState replaceState',milk:'home shop scan ticket pack new hashchange',late:'walk turn open read hashchange',textme:'travel try sample demo sent reply update hashchange',when:'summary mark no love all bell bang tear pencil final details lostpointercapture NFKC gregory :me :host DTSTART DTEND ;VALUE=DATE: hashchange monday tuesday wednesday thursday friday sunday span',nengajo:'nengajo. desk deliver paper kind care send try line tone by for to heading issue counter face wait ready post win flip draw arrive ja en hashchange title bad make sound when lang rest open say',slice:'bite win cut confirm ask table miss tk crumbs knife pull move paper gold f d g abc abdeg abcdef a c e b slice. sample NFKC pinch-zoom auto',shoe:'night set pinch-zoom hashchange done day auto',snooze:'SELECT INPUT',menu:'show vote pass ready end vh dvh held NFKC',forehead:'tick bell pass go count end game score hashchange',early:'fullscreenchange webkitfullscreenchange Jost,system-ui Asia/Rangoon Asia/Katmandu Asia/Calcutta',photo:'hashchange {n} {name} part summary details legend photo.',resolved:'hashchange summary details error NFKC',hunt:'c hunt. INPUT voice-unavailable',allday:'rgb(',grapes:'live home done reply warning static pinch-zoom hashchange es',suitcase:'walk tear road paper open done (any-pointer:coarse)',everybody:'copied shared skipped sticky static',newyear:'los angeles',fortune:'bend snap paper film',fireworks:'make ready playing resume done undo count send',clink:'bell air voices',squeeze:'tap',snap:'back',coupon:'gold page',sparkler:'gold',snowman:'field dawn',calendar:'fil strong',overdue:'text date',fort:'the',crossword:'status',jigsaw:'jig',glass:'glass',sleeps:'sleeps',one:'one',clover:'done',fruit:'quiet',auction:'spoken'}
const asis=(js,at)=>{for(const m of js.matchAll(/\/\*as is\*\/[^]*?(?:\/\*to here\*\/|$)/g))if(at>m.index&&at<m.index+m[0].length)return true;return false}
// a page with its own dictionary (english|spanish, a line each) looks the English up: its keys stay as they are
const swap=(o,a,z)=>{let hit=0;const own=o.includes('\n'+a+'|');for(const q of ["'",'"','`']){const lit=q+esc(a,q)+q,to=q+esc(z,q)+q;for(let at=0,i;(i=o.indexOf(lit,at))>=0;){hit=1;if(own&&asis(o,i)){at=i+lit.length;continue}o=o.slice(0,i)+to+o.slice(i+lit.length);at=i+to.length}}return [o,hit]}
const inside=(g,x)=>g=='nengajo'&&/[\u3040-\u30ff\u4e00-\u9fff〒]/.test(x.s)&&!/[a-z]{4}/.test(x.s)||x.k=='j'&&(EVERY.has(x.s)||(HERE[g]||'').split(' ').includes(x.s)||/(className|\.id|\.type|\btype|autocomplete|enterKeyHint|ariaLive|autocapitalize|inputMode|\.role|behavior|cursor|touchAction|fill|easing)\s*=?:?\s*\[\]/.test(x.c)&&!/type=\[\]\+/.test(x.c)||/'role',\[\]|'autocorrect',\[\]|querySelector\(\[\]/.test(x.c))
// put right by hand, where a word is glued to others or had been taken for code
const PATCH = {
myname:[["):'middle'","):'tono medio'"]],
outofoffice:[["lang='en-US'","lang='es-MX'"],["year:'numeric'}).format(n*day)","year:'numeric'}).format(n*day).replace(',','')"]],
sitter:[["+'day '+no(","+'día '+no("]],milk:[["open?'change':","open?'cambiar':"]],
decorations:[["'january february march april may june july august september october november december'","'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'"],["months[m-1]+' '+d+([11,12,13].includes(d)?'th':(['th','st','nd','rd'][d%10]||'th'))+' '+y","d+' de '+months[m-1]+' de '+y"],["'SUMMARY:open the box · '","'SUMMARY:abre la caja · '"],["'DESCRIPTION:open the decorations box'","'DESCRIPTION:abrir la caja de los adornos'"]],
menu:[["pick(v)?'tonight:'","pick(v)?'esta noche:'"]],resolved:[["'use the good pen for the shopping list.'","'usar la pluma buena para la lista de compras.'"]],
nengajo:[["'to '+isolate(v[2])","'para '+isolate(v[2])"],["lang=ja?'ja':'en'","lang=ja?'ja':'es'"],["$('#lang').lang=ja?'en':'ja'","$('#lang').lang=ja?'es':'ja'"]],
when:[["lang=navigator.language||'en'","lang=/^es/i.test(navigator.language)?navigator.language:'es-MX'"],["good.length===1?dateText(best.d)+' es el único","good.length===1?'el '+dateText(best.d)+' es el único"],["prepend(best.n?dateText(best.d)+' es cuando","prepend(best.n?'el '+dateText(best.d)+' es cuando"],["' de '+num(n)+' pueden ir. '+num(love.length)+' lo prefieren.'","' de '+num(n)+(x.n===1?' puede ir. ':' pueden ir. ')+num(love.length)+(love.length===1?' lo prefiere.':' lo prefieren.')"],["[['sí puedo',v[5]","[['pueden ir',v[5]"],["['favorito',x.love]","['lo prefieren',x.love]"]],
folded:[["'middle'","'cuerpo'"]],
crayon:[["['left','middle','right']","['izquierda','centro','derecha']"]],
wordsearch:[["' second'","' segundo'"]],
notyet:[[",'second')",",'segundo')"],[",'minute')",",'minuto')"],[",'hour')",",'hora')"],[",'day')",",'día')"]],
flowers:[["'day '+day","'día '+day"]],pact:[["' day'+","' día'+"]],
jar:[["'day ':","'día ':"],["toLocaleString('en-US')","toLocaleString('es-MX')"]],
bottle:[["(('zero one two three four five six seven eight nine ten eleven twelve'.split(' ')[n]||n)+' '+(m<60?'minute':m<1440?'hour':'day')","((n==1?m>59&&m<1440?'una':'un':'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce'.split(' ')[n]||n)+' '+(m<60?'minuto':m<1440?'hora':'día')"]],
story:[["'a '+x+' en el bolsillo'","x+' en el bolsillo'"]],
stars:[["' · por el rumbo de '+s.con","(' · por el rumbo de '+s.con).replace(' de el ',' del ')"],["(d<0?'left':'right')","(d<0?'izquierda':'derecha')"],["btn('center'","btn('centrar'"],["toLocaleString('en-GB'","toLocaleString('es-MX'"]],
truths:[["(v[8]?'right':","(v[8]?'acertó':"],["v.lang.startsWith('en')","v.lang.startsWith('es')"]],trick:[["['left','middle','right']","['izquierda','centro','derecha']"]],
jam:[["' step '","' paso '"]],awards:[["field('year'","field('año'"]],
fruit:[["+' · '+l+' left'","+' · quedan '+l"],["'use a fork'","'con tenedor'"]],
tape:[["'low','high'","'grave','agudo'"]],coupon:[["/airport/","/airport|aeropuerto/"],["defineProperty(edit,'abrir'","defineProperty(edit,'open'"],["'used':'tú'","'used':'you'"],["'use it'","'úsalo'"],["fillText(date,0,31)","fillText(new Date(date).toLocaleDateString('es-MX',{month:'short',day:'numeric',year:'numeric'}),0,31)"],["'. used '+q.date","'. usado el '+new Date(q.date).toLocaleDateString('es-MX',{month:'long',day:'numeric',year:'numeric'})",1],["'. usado '+q.date","'. usado el '+new Date(q.date).toLocaleDateString('es-MX',{month:'long',day:'numeric',year:'numeric'})",1]],
clover:[["'use arrows'","'usa las flechas'"]],candles:[["'use my breath'","'con mi soplo'"]],snowglobe:[["'use motion'","'con movimiento'"],["'left','right'","'izquierda','derecha'"]],
clink:[["map(x=>'to '+x)","map(x=>'por '+x)"],["'to '+word.value.trim().replace(/^to(?:\\s+|$)/i,'')","'por '+word.value.trim().replace(/^por(?:\\s+|$)/i,'')"]],
twelve:[["enterKeyHint=i==13?'listo':'siguiente'","enterKeyHint=i==13?'done':'next'"],["'january february march april may june july august september october november december'","'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'"],["/\\bice cream/i.test(s)","/\\b(helado|paleta)/i.test(s)"]],
knit:[["/\\bteapot/i.test(s)","/\\bteter/i.test(s)"],["/tea/i","/\\bt[eé]\\b|teter/i"]],
doorframe:[["ft?'en-US':'en-GB'","'es-MX'"]],weatherman:[["toLocaleDateString('en-GB'","toLocaleDateString('es-MX'"]],
claw:[["':'left')","':'izquierda')"],["':'right')","':'derecha')"]],museum:[[":'object')",":'objeto')"]],pressone:[["'option '+i/2","'opción '+i/2"]],calendar:[["sel('month')","sel('mes')"],["sel('day')","sel('día')"],["phone=navigator.language","phone=/^es/.test(navigator.language)?navigator.language:'es'"]],
scratch:[["defineProperty(edit,'abrir'","defineProperty(edit,'open'"]],crossword:[["'de','to'","'de','para'"]],drawers:[["'/'+pages[k]+'/you/#'","'/es/'+pages[k]+'/you/#'"]],one:[["'/'+path+'/'","AT(path)"]],ourstreet:[["'/'+L[i][0]+'/'","AT(L[i][0])"],["a.href='/'+s+'/'","a.href=AT(s)"]],
forehead:[["'running for the bus'","'barrer la mala suerte'"],["'round '+(roundNo+1)","'ronda '+(roundNo+1)"]],
early:[["'en-GB'","'es-MX'"]],
photo:[["rows[4][a[4]+1]+' lentes'","'lentes '+rows[4][a[4]+1]"],["rows[6][a[6]+1]+' camiseta'","'camiseta '+rows[6][a[6]+1]"]],
slice:[["action('pull',pull)","action('sacar',pull)"]],
cootie:[["x.lang.startsWith('en')","x.lang.startsWith('es')"]],dog:[["v.lang.startsWith('en')","v.lang.startsWith('es')"]],
fort:[["/^the\\s+/","/^(?:el|la|los|las)\\s+/"]],rps:[["/^who\\s+/i","/^¿?qui[eé]n(?:es)?\\s+/i"]],
sleeps:[["/cake|birth|party/i","/pastel|tarta|cumple|fiesta/i"],["/bus|school|trip/i","/autob|escuela|cole|viaje/i"]],
hunt:[["p[0]=='c'","p[1]=='i'"],["/(?:clue|slip) (\\d+)/","/(?:pista|papelito) (\\d+)/"]],
howareyou:[[`$('dialog[aria-label="choose six"]')`,`$('dialog')`]],
invite:[["toLocaleString('en-US'","toLocaleString('es-MX'"]],
everybody:[["location.origin+'/'+paths","location.origin+'/es/'+paths"],["const $=s=>document.querySelector(s),G=GIFT","const SAY={copied:'copiado',shared:'compartido',skipped:'saltado'},$=s=>document.querySelector(s),G=GIFT"],["' — '+x.done","' — '+SAY[x.done]"],["[r.done,v.warn]","[SAY[r.done],v.warn]"],["r.own??r.done??","r.own??SAY[r.done]??"]],
answers:[["location.origin+root","location.origin+'/es/answers/'"]],
newyear:[["new Intl.DateTimeFormat('en-US',{timeZone:local,...o})","new Intl.DateTimeFormat(/^es/i.test(navigator.language)?navigator.language:'es-MX',{timeZone:local,...o})"],[",hour12:true})","})"],["[[86400,'day'],[3600,'hour'],[60,'minute'],[1,'second']]","[[86400,'día'],[3600,'hora'],[60,'minuto'],[1,'segundo']]"],
["here?'aquí será medianoche a las ':'en '+p.name+' será medianoche a las '","(here?'tu medianoche es ':'en '+p.name+' será medianoche ')+(/^0?1\\D/.test(time(p.at))?'a la ':'a las ')"],["escapeText('en '+p.name","escapeText('medianoche en '+p.name"],["'quitar '+name+","'quitar a '+name+"],
["'/clips/for/'+encodeURIComponent(name.replace(/\\s+/g,'_'))+'?say=newyear'","'/es/midnights/#1='+encodeURIComponent(name)"],["{place:p.name,at:String(t/1000)}","{place:p.name,at:String(t/1000),lang:'es'}"],["'https://pointcast.xyz/sparkler/'","'https://pointcast.xyz/es/sparkler/'"],["PRODID:-//midnight//new year//EN","PRODID:-//midnight//new year//ES"],
["const [name,x,y,extra='',es=name] = entry.split(',')\n    places.push({zone,name,x:+x,y:+y,terms:clean(extra+' '+es)})","const [en,x,y,extra='',name=en] = entry.split(',')\n    places.push({zone,en,name,x:+x,y:+y,terms:clean(extra+' '+en)})"],["places.find(p=>p.zone===local && p.name===me.name) ||","places.find(p=>p.zone===local && p.en===me.name) ||"],["  year=new Date(t-60*3600000).getUTCFullYear()+1","  year=(home?.en===me.name&&(me.name=home.name),new Date(t-60*3600000).getUTCFullYear()+1)"],["places.find(q=>q.name===city)","places.find(q=>q.en===city||q.name===city)"],["[s.name,s.p.name]","[s.name,s.p.en||s.p.name]"]]},
HTM={thekey:[['href="/awake/"','href="/es/awake/"'],['https://pointcast.xyz/thekey/card.jpg','https://pointcast.xyz/es/thekey/card.jpg']],forehead:[['value="saturday."','value="el sábado."']],early:[['>use this clock<','>usar este reloj<']],platform:[['>running · 16 letters<','>corriendo · 16 letras<']],stars:[['<script src="/hi/sky.js"></script>','<script src="/hi/sky.js"></script>\n<script src="/es/sky.js"></script>']],clink:[['required>to ','required>por ']],candles:[['>use my breath<','>con mi soplo<']],snowglobe:[['>use motion<','>con movimiento<']],dial:[['placeholder="to" aria-label="to"','placeholder="para" aria-label="para"']],greetings:[['placeholder="to" aria-label="to"','placeholder="para" aria-label="para"']],notyet:[['aria-label="to" placeholder="to"','aria-label="para" placeholder="para"']],plane:[['placeholder="to"','placeholder="para"']],newyear:[['<a href="/clips/for/?say=newyear">a video with their name</a><a href="/midnights/">','<a href="/es/midnights/">'],['>use a sparkler<','>con una luz de bengala<'],['<a href="/sign/?say=newyear">a card everybody signs</a>','<a href="/es/firstfoot/">la primera visita del año</a>'],['<a href="/hi/">','<a href="/es/hi/">'],['<a href="/films/#','<a href="/es/films/#'],['<a href="/grapes/">','<a href="/es/grapes/">'],['<a href="/suitcase/">','<a href="/es/suitcase/">'],['<a href="/fireworks/">','<a href="/es/fireworks/">'],['<a href="/twelve/">','<a href="/es/twelve/">'],['<a href="/clink/">','<a href="/es/clink/">'],['<a href="/sparkler/">','<a href="/es/sparkler/">'],['<a lang="es" href="/es/newyear/">en español</a>','<a lang="en" href="/newyear/">in english</a>']],
arrivals:[['aria-label="status"','aria-label="estado"'],['placeholder="status"','placeholder="estado"'],['>status<','>estado<']]}

for(const g of G){if(ONLY.length&&!ONLY.includes(g))continue
 made[g]=createHash('sha256').update(PARTS(g).map(read).join('')).digest('hex').slice(0,16)
 const html=read(g+'/index.html'),you=FILE[g]?null:read(g+'/you/index.html'),F=FILE[g]||g,js=read(g+'/'+F+'.js'),r=find(html,js,acorn.parse).filter(x=>!drop(x.s.trim())&&x.s!='pointcast'&&!(x.k=='j'&&asis(js,x.at)));r.forEach((x,i)=>x.i=i+1)
 const say = e => { const s = W.pages[g]?.[e] ?? W.common[e]; return s == null ? null : edge(e, s); };
 // the script
 const ends={};const walk=n=>{if(!n||typeof n!='object')return;if(Array.isArray(n))return n.forEach(walk);if(n.type=='Literal'&&typeof n.value=='string')ends[n.start]=[n.end,'s'];if(n.type=='TemplateElement')ends[n.start]=[n.end,'t'];for(const k in n)if(k!='type'&&n[k]&&typeof n[k]=='object')walk(n[k])};walk(acorn.parse(js,{ecmaVersion:'latest'}))
 let o=js;for(const x of r.filter(x=>x.k=='j').sort((a,b)=>b.at-a.at)){if(inside(g,x)){continue}const s=say(x.s);if(s==null){continue}const [z,t]=ends[x.at];
  o=o.slice(0,x.at)+(t=='s'?js[x.at]+esc(s,js[x.at])+js[x.at]:s.replace(/\\/g,'\\\\').replace(/`/g,'\\`').replace(/\$\{/g,'\\${'))+o.slice(z);done++}
 o=o.split(`location.origin+'/${g}/`).join(`location.origin+'/es/${g}/`).replace(/toLocaleDateString\((\[\]|undefined|'en-US'|'en')/g,(m,l,at,all)=>g=='coupon'?m:"toLocaleDateString('es-MX'");for(const [a,z] of W.lists[g]||[]){let hit;[o,hit]=swap(o,a,z);if(!hit)miss.push(g+' '+a.slice(0,60))}for(const [a,z,ok] of PATCH[g]||[]){if(!o.includes(a)){ok||miss.push(g+' '+a.slice(0,60));continue}o=o.split(a).join(z)}
 // the page
 const page=(h,isYou)=>{let b=h;for(const [a,z] of HTM[g]||[]){if(!b.includes(a)){miss.push(g+' html '+a);continue}b=b.split(a).join(z)}const S=b.indexOf('.css">',b.lastIndexOf('rel="stylesheet"'))+6,E=b.lastIndexOf('<script src');let head=b.slice(0,S),body=b.slice(S,E),tail=b.slice(E)
  const un=s=>s.replace(/&quot;/g,'"').replace(/&#x27;|&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&')
  head=head.replace(/(<title>)([^<]*)(<\/title>)/,(m,a,s,z)=>a+html_((isYou&&W.titles[g]?.[0]||null)??say(un(s))??un(s))+z).replace(/(<meta (?:name|property)="(?:description|og:title|og:description|og:image:alt|twitter:title|twitter:description|twitter:image:alt)" content=")([^"]*)(")/g,(m,a,s,z)=>{const e=un(s),t=(isYou&&W.titles[g]&&(/title/.test(a)?W.titles[g][0]:/image/.test(a)?null:W.titles[g][1])||null)??say(e);if(t==null)left.push(g+' '+e.slice(0,60));return a+html_(t??e)+z})
  head=head.replace(/<html lang="en"/,'<html lang="es"').split(`https://pointcast.xyz/${g}/"`).join(`https://pointcast.xyz/es/${g}/"`).split(`https://pointcast.xyz/${g}/you/"`).join(`https://pointcast.xyz/es/${g}/you/"`)
  body=body.replace(/<(\/?)([a-z][\w-]*)((?:\s+[\w:-]+(?:="[^"]*")?)*)\s*\/?>|([^<]+)/gi,(m,c,t,at,tx)=>{if(tx!=null){const e=un(tx);if(!e.trim()||!/\p{L}/u.test(e))return m;const s=say(e.trim());if(s==null){if(e.trim()!='pointcast'&&!drop(e.trim()))left.push(g+' '+e.trim().slice(0,60));return m}return html_(edge(e,s))}return c?m:m.replace(/([\w:-]+)="([^"]*)"/g,(k,n,v)=>{if(!['aria-label','placeholder','title','alt','aria-description','label'].includes(n)||!/\p{L}/u.test(v))return k;const s=say(un(v));if(s==null){left.push(g+' '+un(v).slice(0,60));return k}return n+'="'+html_(s)+'"'})})
  return (head+body.replace('href="/hi/"','href="/es/hi/"')+tail).replace(`src="/${g}/${F}.js`,`src="/es/${g}/${F}.js`).replace('src="/hi/gift.js','src="/es/gift.js').replace('src="/hi/pictures.js','src="/es/pictures.js').replace(/<link rel="alternate" hreflang="es" href="https:\/\/pointcast\.xyz\/es\//,'<link rel="alternate" hreflang="en" href="https://pointcast.xyz/')}
 mkdirSync(OUT+g+(you?'/you':''),{recursive:true});if(g=='coupon'){mkdirSync(OUT+'coupon/used',{recursive:true});const t=W.titles.coupon;W.titles.coupon=W.titles['coupon/used'];writeFileSync(OUT+'coupon/used/index.html',page(read('coupon/used/index.html').split('/coupon/used/"').join('/coupon/you/"'),true).split('/coupon/you/"').join('/coupon/used/"'));W.titles.coupon=t}writeFileSync(OUT+g+'/index.html',page(html,false));if(you)writeFileSync(OUT+g+'/you/index.html',page(you,true));acorn.parse(o,{ecmaVersion:'latest'});writeFileSync(OUT+g+'/'+F+'.js',o)}
writeFileSync(MADE, JSON.stringify(made, null, 1) + '\n');
if (miss.length) console.log('Looked for and not found, so check these by hand:', miss);
const mine = JSON.stringify(HTM), still = [...new Set(left)].filter(l => !mine.includes(l.slice(l.indexOf(' ') + 1)));
if (still.length) console.log('Still in English:', still);
console.log(done, 'sentences put back in', ONLY.length || G.length, 'pages');
