(()=>{
'use strict'
let $=s=>document.querySelector(s),q=$('#q'),w=$('#ways'),b=$('#picks'),n=$('#notice'),m=$('#mix'),l=$('#lang'),h=$('#shelf'),
all=[...h.querySelectorAll('li')],es=location.hash=='#es'||/^es/.test(navigator.language),key='',bag=[],d=new Date,
id=a=>a.firstElementChild.getAttribute('href').replace(/^(\/es)?\//,'').slice(0,-1).replace('/','-'),
by=s=>all.find(a=>id(a)==s),
one=by(d.getMonth()==11&&d.getDate()>25||!d.getMonth()&&d.getDate()<4?'fireworks':'plane')||all[0],
clean=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^\p{L}\d]+/gu,' ').trim(),
pad=s=>' '+clean(s)+' ',
data=all.map(a=>{
let [f,r='']=a.dataset.for.split(';')
return [a,f.split(' ').filter(Boolean).map(x=>[pad(x),x[0]=='-'?1:x.includes('+')?9:5]),r.split(' ').map(by).filter(Boolean),pad([id(a),...Array.from(a.querySelectorAll('b,span'),e=>e.textContent)].join(' ')),(a.dataset.see||'').split(' ').filter(Boolean).map(pad),[id(a),...Array.from(a.querySelectorAll('b'),e=>e.textContent)].map(clean)]
})
for(let i of h.querySelectorAll('.strip img'))i.fetchPriority='low'
// a loss, in eight languages. nobody who says one of these is shown anything funny
let SAD=/\b(?:put (?:\w+ ){0,3}(?:dog|cat|pup|puppy|kitty|kitten|horse|pony|rabbit|bunny|pet|boy|girl|him|her)s? (?:\w+ )?(?:to sleep|down)(?! (?:for|on|as|to)\b)|put to sleep|rainbow bridge|ivf|hospice|widow\w*|buried|burial|cremat\w*|(?:his|her|their|s) ashes|heavenly|in heaven|angel baby|no longer with us|(?:should|would)(?: ve| have|ve) (?:been|turned|be) (?:\w+ )?(?:due|born|\d+)|due date (?:would|should)|(?:first|1st) (?:\w+ )?without (?:her|him|them|mum|mom|dad)|(?:dormir|sacrificar) a (?:la|el|mi|nuestr[oa]) (?:perr|gat)\w*|velorio|entierro|enterr\w*|se nos fue|en el cielo|luto|viud\w*|aborto|(?:hubiera|habria) cumplido|cumpliria|divorci\w*|separand\w*|separaron|deced\w*|morte?s?(?! de (?:rire|faim|fatigue|trouille|soif|peur|froid|honte|chaud|sommeil))|obseques|funerailles|deuil|fausse couche|euthanas\w*|(?:endormir|piquer) (?:\w+ ){0,2}(?:chien|chat)\w*|veuf|veuve|nous a quitte\w*|aurait (?:eu|fete)|divorc\w*|gestorben|verstorben\w*|beerdigung|trauer\w*|einschlafern|eingeschlafert|fehlgeburt|begrab\w*|krebs|scheidung|geschieden|witwer?|(?:ist|war|sind|jetzt|sei) tot|tod|beileid|ware heute|overleden|overleed|gestorven|begrafenis|begraven|crematie|inslapen|miskraam|rouw|kanker|scheiding|gescheiden|gecondoleerd|dood(?!moe|leuk)|weduwe\w*|zou (?:vandaag|\d+)|mort[oaie](?! (?:dal|di|dalle) (?:ridere|risate|fame|sonno|freddo|paura|noia|stanchezza|invidia|sete|caldo))|mancat[oa]|funerale|lutto|soppress\w*|sopprimere|divorzi\w*|tumore|cancro|vedov\w*|condoglianze|avrebbe compiuto|falec\w*|morreu|enterro|viuv\w*|separou|teria feito|faria \d+|dott|avlid\w*|begravning\w*|missfall|avliva\w*|skilsmass\w*|(?:har|hon|han|mormor|morfar|farfar|farmor|pappa|mamma) dog|skulle ha fyllt)\b/
let cards=new WeakMap
let timer,spoken=$('#spoken')
function show(){
clearTimeout(timer)
let r,t=es?'es':'en'
try{r=window.CARE?.(q.value)}catch{r={lang:t}}
let on=r&&!r.after
for(let a of [w,b,m,l,h,$('#all'),$('#intro'),$('footer'),$('#safe')])a.hidden=!!on
let code=r?(on?'!':'+')+(r.lang||t):''
$('#hint').textContent=''
$('header').hidden=!!on
$('#ask').classList.toggle('help',!!on)
if(on||!q.value)spoken.textContent=''
if(on)b.replaceChildren()
if(n.dataset.mode!==code){
n.dataset.mode=code
n.replaceChildren()
n.lang=r?.lang||t
if(r){
let a=$(on?'#aid':'#gone').content
let u=a.querySelector('[lang='+n.lang+']')||a.firstElementChild
let [x,y,z,more,j]=u.textContent.split('¦'),[tel,sms,web]=$('#calls').content.cloneNode(true).children
n.lang=u.lang
tel.textContent=y.replace('#','988')
sms.textContent=z.replace('#','988')
web.textContent=j.replace('#',web.textContent)
n.append(x,tel,sms,more,web)
}
}
if(on)return
let v=key||clean(q.value),s=' '+v+' ',has=x=>s.includes(pad(x)),list=[one]
for(let a of w.children)a.setAttribute('aria-pressed',a.value==key)
b.className=v?'':'solo'
m.hidden=!!v;w.hidden=!!v&&!key
if(r||v){
let terms=v.split(' ',140).filter(x=>x.length>2&&!/^(thing|something|the|with|one|and|for|that|her|him|his|its|they|you|your|how|was|she|have|dad|mom|mum|mis|sus|como|papa|mama|from|gift|this|who|los|las|una|con|del|que|para|por|esa|algo)$/.test(x))
// "the one with the ___": what's in its picture counts for more when that's all somebody remembers
let recall=v.split(' ').length<3||/\b(with|remember|del|de la|con|el de|la de)\b/.test(v)
let named=/ (with|remember|the one|del|de la|con|el de|la de) /.test(s)
let hit=data.map(([a,f,,words,see,titles])=>{
let k=titles.includes(v)?50:0
for(let [x,y] of f)if(s.includes(x))k+=y
for(let x of see)if(s.includes(x)||x==' cat '&&has('gato'))k+=named?12:recall?4.9:1
if(!key)for(let x of terms)if(words.includes(' '+x+' '))k+=3
if(id(a)=='candles'&&/\b([1-9]\d?|1[01]\d)\b/.test(v))k+=/\b(is|s|turns|cumple|wordt|wird|fait) \d/.test(v)?10:1
return [a,k]
}).filter(x=>x[1]).sort((a,b)=>b[1]-a[1])
hit=hit.filter(x=>x[1]>=Math.min(4.9,hit[0][1])).map(x=>x[0])
let pain=r||/cancer|chemo|diagnos|intensive care|icu\b|(not|isn t|isnt) getting better|terminally|rehab|divorce|moved out|quimio/.test(v)
if(pain||/\b(death|dying of|died|dead\b(?! (?:tired|batter|phone|line|end|funny|serious|jealous|good|easy|cute|heat|pan|excited|proud|on time|chuffed|posh))|funeral|miscar|griev|stillbirth|bereav|grief|mourning|without (?:(?:my|her|his|our|their) (?:mom|mum|mother|dad|father|parents|husband|wife|partner|brother|sister|son|daughter|baby|friend|grandma|grandpa|grandmother|grandfather|dog|cat)|dad|mom|mum|him|her|them)\b|lost (?:her|him|them)$|lost (my|her|his|their|our|the|a) (?!(?:first |front |baby )?(?:tooth|teeth|bet|game|match|race|keys?|phone|wallet|glasses|job|way)\b)|passed (away|on)|memorial|loss of|stillborn|murio|falleci|(?:perdi|perdio|perdimos|perder) (?:a|al)\b|perdi(?:o|mos)? (?:mi|su) (?:madre|padre|mama|papa|herman|hij|abuel)|muert[oa]\b|muerte|duelo)/.test(v)||SAD.test(v))list=[by('porchlight'),by('squeeze'),by('drawers')]
else{
if(!hit.length)$('#hint').textContent=es?'¿una carta? en una carta cabe todo.':'maybe a letter. there’s room for anything in a letter.'
let a=hit[0]||by('notyet')||one
list=[...new Set([a,...hit,...(!hit.length||key?data.find(x=>x[0]==a)[2]:[])])]
if(/\b(sick|hurt|surgery|operation|vet|missing|ran away|put down|enferm|perdid|krank|malad|ziek)/.test(v))list=list.filter(x=>!['dog','lost'].includes(id(x)))
}
}
list=list.filter(Boolean)
if(!list.length&&!r)list=[by('porchlight')||one]
let rows=list.slice(0,6).map(a=>{
let [i,...copy]=a.firstElementChild.children,x=a.firstElementChild.cloneNode()
if(v&&cards.has(a))x=cards.get(a)
else{
let pic=new Image()
pic.alt='';pic.loading='eager';pic.fetchPriority='high';pic.decoding='async'
pic.src=v?i.src:'/hi/'+id(a)+'.jpg'
pic.onerror=()=>{pic.onerror=null;pic.src=i.src}
x.append(pic)
x.append(...copy.map(e=>e.cloneNode(true)))
if(v)cards.set(a,x)
}
x.href=a.firstElementChild.href
for(let z of (a.dataset.at||'').split(';')){
let [k,f]=z.split(':')
if(f?.split(' ').some(has)){x.hash=k;break}
}
return x
})
rows.forEach((x,i)=>{if(b.children[i]!=x)b.insertBefore(x,b.children[i]||null)})
while(b.children.length>rows.length)b.lastChild.remove()
if(!v||r){spoken.textContent='';return}
let msg=list.slice(0,3).map(a=>a.querySelector('div[lang='+t+'] b').textContent).join('. ')
if(msg!==spoken.textContent)timer=setTimeout(()=>spoken.textContent=msg,700)
}
// these have no Spanish page of their own yet
let same=/^(for|cards|clips|clips-for|painted|midnights|newyear|everybody|icebreakers|sign|pass|answers)$/
function set(){
for(let a of all){let x=a.firstElementChild,p='/'+id(a).replace('-','/')+'/';if(!same.test(id(a)))x.setAttribute('href',(es?'/es':'')+p)}
cards=new WeakMap
$('#walk a')?.setAttribute('href',(es?'/es':'')+'/ourstreet/')
document.documentElement.lang=$('main').className=es?'es':'en'
l.lang=es?'en':'es';l.textContent=es?'english':'español'
q.placeholder=es?'papá cumple 70 · o «gato»':'dad’s 70 · or try “cat”'
;[...w.children].forEach((a,i)=>a.textContent=(es?'cumpleaños|gracias|un abrazo|suerte|bravo|jugar':'birthday|thank you|a hug|good luck|well done|let’s play').split('|')[i])
show()
}
l.onclick=()=>{es=!es;set()}
w.onclick=e=>{
let k=e.target.value
if(k){q.value='';key=k==key?'':k;show()}
}
let turns=0
m.onclick=()=>{
if(++turns==5){
m.children[0].textContent='just one more'
m.children[1].textContent='otra y ya'
}
if(!bag.length)bag=all.filter(a=>a!=one)
one=bag.splice(Math.random()*bag.length,1)[0]||one
show();b.firstChild?.focus()
}
if(typeof CARE=='function'){
q.oninput=()=>{key='';show()}
q.onkeydown=e=>{
if(e.key=='Enter'&&!e.isComposing){
show();clearTimeout(timer)
;(n.firstElementChild?n:b.firstChild)?.focus()
}
}
onpagehide=()=>{q.value=key='';clearTimeout(timer);cards=new WeakMap}
onpageshow=e=>{if(e.persisted){q.value=key='';show()}}
$('#ask').hidden=false
}
$('#intro strong').textContent=all.length
l.hidden=false
set()
})()
