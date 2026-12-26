/* The front door: say who the present is for and why, and it suggests three. Everything is worked out here, on this device,
 * and nothing anybody types is sent. By Astra (GPT-6.3), December 26, 2026. care.js is by Claude: pointcast.xyz/hi/ */
;(()=>{
'use strict'
const $=s=>document.querySelector(s),q=$('#q'),ways=$('#ways'),mix=$('#mix'),lang=$('#lang'),more=$('#more'),box=$('#picks'),note=$('#notice'),shelf=$('#shelf'),
all=[...shelf.querySelectorAll('li')],id=a=>a.querySelector('a').pathname.slice(1,-1).replace('/','-'),
clean=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^\p{L}\d]+/gu,' ').trim(),
date=new Date(),season=date.getMonth()==11&&date.getDate()>=26||date.getMonth()==0&&date.getDate()<3,
chips=['birthday','luck','thanks','hug','proud','play'],
by=s=>all.find(a=>id(a)==s),
original=new Map()
if(season)shelf.prepend(shelf.lastElementChild)
let typed='',es=navigator.language.startsWith('es'),picks=[],choice='',timer
const watch=new IntersectionObserver(entries=>{
for(let {target:a,isIntersecting:v} of entries)if(v){
if(a.isConnected)a.src=a.dataset.pic;watch.unobserve(a)
}
})
function show(){
for(let a of box.querySelectorAll('img'))watch.unobserve(a)
box.replaceChildren(...picks.map((li,i)=>{
let a=li.querySelector('a').cloneNode(true),pic=new Image(),spot=(li.dataset.at||'').split(';').map(x=>x.split(':')).find(([,l])=>l?.split(' ').some(w=>typed.includes(' '+clean(w)+' ')))
if(spot)a.hash=spot[0]
a.querySelector('img')?.remove()
if(i)a.lastElementChild.remove()
pic.alt='';pic.dataset.pic='/hi/'+id(li)+'.jpg'
pic.onerror=()=>pic.remove()
a.prepend(pic);watch.observe(pic)
return a
}))
note.replaceChildren()
note.lang=''
if(CARE(q.value)?.after)lines(gone[es?'es':'en'],'left',es?'es':'en')
else if(note.className=='left')note.className=''
if(note.className=='miss')note.append(es?'quizá una carta. en ella cabe todo.':'maybe a letter. there’s room for anything in a letter.')
let s=document.createElement('span')
s.textContent=' '+picks.map(a=>a.querySelector('b').textContent).join('. ')
note.append(s)
for(let b of ways.children)b.setAttribute('aria-pressed',b.value==choice)
}
function find(key=''){
clearTimeout(timer)
choice=key
let v=key||clean(q.value),words=typed=' '+v+' ',score=a=>{
let list=a.dataset.for.split(';')[0].split(' '),n=v&&[id(a),a.querySelector('b').textContent].some(x=>clean(x)==v)?8:0
for(let s of list)if(words.includes(' '+clean(s)+' '))n+=s[0]=='-'?1:s.includes('+')?5:2
if(id(a)=='candles'&&/\b([1-9]\d?|1[01]\d)\b/.test(v))n+=/\b(is|turns|cumple|wordt|wird|fait) \d/.test(v)?4:1
return n
}
let rank=all.map(a=>[a,score(a)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])
let pain=CARE(q.value)?.after||/cancer|chemo|diagnos|intensive care|icu\b|(not|isn t|isnt) getting better|terminally|rehab|divorce|moved out|quimio/.test(v)
if(pain||/\b(death|dying of|died|dead\b|funeral|miscar|griev|stillbirth|bereav|grief|mourning|without (?:(?:my|her|his|our|their) (?:mom|mum|mother|dad|father|parents|husband|wife|partner|brother|sister|son|daughter|baby|friend|grandma|grandpa|grandmother|grandfather|dog|cat)|dad|mom|mum|him|her|them)\b|lost (my|her|his|their|our|the|a) (?!(?:first |front |baby )?(?:tooth|teeth|bet|game|match|race|keys?|phone|wallet|glasses|job|way)\b)|passed (away|on)|memorial|loss of|stillborn|murio|falleci|perdio al bebe|muerte|duelo)/.test(v))rank=[by('porchlight'),by('squeeze'),by('drawers')]
else if(rank[0]==by('squeeze'))rank.length=1
if(/\b(sick|hurt|surgery|operation|vet|missing|ran away|put down|enferm|perdid|krank|malad|ziek)/.test(v))rank=rank.filter(a=>id(a)!='dog')
note.className=q.value.trim()&&!rank.length?'miss':''
let first=rank[0]||by(note.className?'notyet':season?'fireworks':'plane')
let near=(first.dataset.for.split(';')[1]||'').split(' ').map(by).filter(Boolean)
picks=[...new Set([first,...rank,...near,...first.closest('ul').children,...all])].slice(0,3)
show()
}
function translate(a,t){
if(!original.has(a))original.set(a,a.textContent)
a.textContent=es?t:original.get(a)
}
function language(){
document.documentElement.lang=es?'es':'en'
for(let a of document.querySelectorAll('[data-es]')){
let nodes=a.matches('li')?a.querySelectorAll('b,span'):[a]
nodes.forEach((n,i)=>{
translate(n,a.dataset.es.split('|')[i])
})
}
for(let [s,t] of Object.entries({'label':'¿para quién y por qué?','#safe':'sin nombres. tu búsqueda no se envía.','#mix':'sorpréndeme','#more':'otra idea','#intro':'pequeños detalles para enviar por mensaje. sin instalar nada ni registrarte. elige uno, hazlo suyo y envíaselo.','footer':'nadie guarda lo que escribes. va en el enlace o se queda en tu teléfono.'})){
translate($(s),t)
}
lang.lang=es?'en':'es';lang.textContent=es?'english':'español'
q.placeholder=es?'mi papá cumple 70 el viernes':'my dad is 70 on friday'
ways.replaceChildren(...chips.map((v,i)=>{
let b=document.createElement('button')
b.value=v;b.textContent=(es?'cumpleaños|suerte|gracias|un abrazo|bravo|jugar':'birthday|good luck|thank you|a hug|well done|let’s play').split('|')[i]
b.onclick=()=>{q.value='';find(choice==v?'':v)}
return b
}))
if(picks.length)show();else find()
}
// somebody who may not be safe: who to call, and nothing else. care.js decides, on this device
const aid={
en:'that sounds like a lot to carry, and you shouldn’t have to carry it alone. please talk to somebody now. in the us, call |or text |, any hour. you can call about somebody else, too. anywhere else, ~ has a number near you.',
es:'no tienes que cargar con esto a solas. habla con alguien ahora. en ee. uu., a cualquier hora, llama al |(oprime 2 para español) o manda AYUDA al |. también puedes llamar por otra persona. en otros países, en ~ hay un número cerca de ti.',
fr:'tu n’as pas à porter ça sans aide. parle à quelqu’un maintenant. aux états-unis, à toute heure, appelle le |ou écris au |. ailleurs, ~ a un numéro près de chez toi.',
de:'du musst das nicht allein tragen. sprich jetzt mit jemandem. in den usa, rund um die uhr: ruf |an oder schreib an |. überall sonst hat ~ eine nummer in deiner nähe.',
nl:'je hoeft dit niet alleen te dragen. praat nu met iemand. in de vs, dag en nacht: bel |of sms naar |. ergens anders heeft ~ een nummer bij jou in de buurt.',
it:'non devi affrontarlo senza aiuto. parla con qualcuno adesso. negli stati uniti, a ogni ora, chiama il |o scrivi al |. altrove, su ~ c’è un numero vicino a te.',
pt:'você não precisa enfrentar isso sem apoio. fale com alguém agora. nos eua, a qualquer hora, ligue |ou mande mensagem para |. em outros países, ~ tem um número perto de você.',
sv:'du behöver inte bära det här ensam. prata med någon nu. i usa, dygnet runt: ring |eller sms:a |. på andra ställen har ~ ett nummer nära dig.'}
const gone={en:'i’m sorry. if you or they need somebody to talk to: in the us, call |or text |, any hour. anywhere else, ~.',es:'lo siento. si tú o esa persona necesitan hablar con alguien: en ee. uu., a cualquier hora, llama al |(oprime 2) o manda AYUDA al |. en otros países, ~.'}
let helping=false
function lines(text,kind,tongue){
note.className=kind;note.lang=tongue
let [a,b,c]=text.split('|'),tel=document.createElement('a'),sms=document.createElement('a'),web=document.createElement('a'),[d,e]=c.split('~')
tel.href='tel:988';sms.href='sms:988';web.href='https://findahelpline.com';web.target='_blank';web.rel='noreferrer'
tel.textContent=sms.textContent='988';web.textContent='findahelpline.com'
note.replaceChildren(a,tel,' '+b,sms,d,web,e)
}
function help(){
let r=CARE(q.value),on=!!r?.lang&&!r.after
for(let a of [mix,lang,ways,box,more,shelf,$('#intro'),$('footer'),$('#safe')])a.hidden=on
if(on){clearTimeout(timer);lines(aid[r.lang],'aid',r.lang)}
else if(helping){note.className='';note.lang='';find()}
return helping=on
}
q.oninput=e=>{clearTimeout(timer);if(!help()&&!e.isComposing)timer=setTimeout(()=>find(),220)}
q.onkeydown=e=>{if(!helping&&e.key=='Enter'&&!e.isComposing){find();q.blur();box.firstChild.focus()}}
lang.onclick=()=>{es=!es;language()}
mix.onclick=()=>{
clearTimeout(timer)
q.value=choice=note.className=''
let pool=all.filter(a=>a!=picks[0])
picks=[]
while(picks.length<3)picks.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0])
show()
}
function turn(back){
if(helping)return
if(back)picks.unshift(picks.pop());else picks.push(picks.shift())
show()
}
more.onclick=()=>turn(false)
box.onkeydown=e=>{
if(['ArrowLeft','ArrowRight'].includes(e.key)){
e.preventDefault();turn(e.key=='ArrowLeft');box.firstChild.focus()
}
}
let start
box.ontouchstart=e=>start=e.touches.length==1?e.touches[0]:null
box.ontouchcancel=()=>start=null
box.addEventListener('touchend',e=>{
let a=start,b=e.changedTouches[0];start=null
if(!a||a.identifier!=b.identifier)return
let dx=b.clientX-a.clientX
if(Math.abs(dx)>maxSwipe(b.clientY-a.clientY)){
if(e.cancelable)e.preventDefault()
turn(dx>0)
}
},{passive:false})
function maxSwipe(d){return Math.max(40,1.6*Math.abs(d))}
$('#ask').hidden=mix.hidden=lang.hidden=false
language()
})()
