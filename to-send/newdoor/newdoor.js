// say hi. Astra for pointcast.xyz/hi/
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
let es=navigator.language.startsWith('es'),picks=[],choice='',timer
const watch=new IntersectionObserver(entries=>{
for(let {target:a,isIntersecting:v} of entries)if(v){
if(a.isConnected)a.src=a.dataset.pic;watch.unobserve(a)
}
})
function show(){
for(let a of box.querySelectorAll('img'))watch.unobserve(a)
box.replaceChildren(...picks.map((li,i)=>{
let a=li.firstElementChild.cloneNode(true),pic=new Image()
if(i)a.lastElementChild.remove()
pic.alt='';pic.dataset.pic='/hi/'+id(li)+'.jpg'
pic.onerror=()=>pic.remove()
a.prepend(pic);watch.observe(pic)
return a
}))
note.replaceChildren()
if(note.className)note.append(es?'quizá una carta. en ella cabe todo.':'maybe a letter. there’s room for anything in a letter.')
let s=document.createElement('span')
s.textContent=' '+picks.map(a=>a.querySelector('b').textContent).join('. ')
note.append(s)
for(let b of ways.children)b.setAttribute('aria-pressed',b.value==choice)
}
function find(key=''){
clearTimeout(timer)
choice=key
let v=key||clean(q.value),words=' '+v+' ',score=a=>{
let list=a.dataset.for.split(';')[0].split(' '),n=v&&[id(a),a.querySelector('b').textContent].some(x=>clean(x)==v)?8:0
for(let s of list)if(words.includes(' '+clean(s)+' '))n+=s.includes('+')?5:2
if(id(a)=='candles'&&/\b([1-9]\d?|1[01]\d)\b/.test(v))n+=/\b(is|turns|cumple|wordt|wird|fait) \d/.test(v)?4:1
return n
}
let rank=all.map(a=>[a,score(a)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])
if(rank[0]==by('squeeze'))rank.length=1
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
for(let [s,t] of Object.entries({'label':'¿qué tienes en mente?','#safe':'sin nombres. tu búsqueda no se envía.','#mix':'sorpréndeme','#more':'otra idea','#intro':'pequeños detalles para enviar por mensaje. sin instalar nada ni registrarte. elige uno, hazlo suyo y envíaselo.','footer':'nadie guarda lo que escribes. va en el enlace o se queda en tu teléfono.'})){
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
q.oninput=e=>{clearTimeout(timer);if(!e.isComposing)timer=setTimeout(()=>find(),220)}
q.onkeydown=e=>{if(e.key=='Enter'&&!e.isComposing){find();q.blur();box.firstChild.focus()}}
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
