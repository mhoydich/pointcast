;(()=>{
'use strict'
let $=s=>document.querySelector(s),q=$('#q'),w=$('#ways'),b=$('#picks'),n=$('#notice'),m=$('#mix'),l=$('#lang'),h=$('#shelf'),
all=[...h.querySelectorAll('li')],es=/^es/.test(navigator.language),key='',bag=[],d=new Date,
id=a=>a.firstElementChild.pathname.slice(1,-1).replace('/','-'),
by=s=>all.find(a=>id(a)==s),
one=by(d.getMonth()==11&&d.getDate()>25||!d.getMonth()&&d.getDate()<3?'fireworks':'plane')||all[0],
clean=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^\p{L}\d]+/gu,' ').trim(),
pad=s=>' '+clean(s)+' ',
data=all.map(a=>{
let [f,r='']=a.dataset.for.split(';')
return [a,f.split(' ').filter(Boolean).map(x=>[pad(x),x[0]=='-'?1:x.includes('+')?9:5]),r.split(' ').map(by).filter(Boolean),pad([id(a),...Array.from(a.querySelectorAll('b,span'),e=>e.textContent)].join(' '))]
})
function show(){
let r=window.CARE?.(q.value),on=r&&!r.after,t=es?'es':'en'
for(let a of [w,b,m,l,h,$('#all'),$('#intro'),$('footer'),$('#safe')])a.hidden=!!on
n.replaceChildren()
n.lang=r?.lang||t
if(r){
if(r.html)n.innerHTML=r.html
else{
let a=$(on?'#aid':'#gone').content
let u=a.querySelector('[lang='+n.lang+']')||a.firstElementChild
let [x,y,z,j]=u.textContent.split('|'),[tel,sms,web]=$('#calls').content.cloneNode(true).children
tel.setAttribute('aria-label',u.dataset.call);sms.setAttribute('aria-label',u.dataset.text)
n.append(x,tel,y,sms,z,web,j)
}
if(on)return
}
let v=key||clean(q.value),s=' '+v+' ',has=x=>s.includes(pad(x)),list=[one]
for(let a of w.children)a.setAttribute('aria-pressed',a.value==key)
b.className=v?'':'solo'
m.hidden=!!v;w.hidden=!!v&&!key
if(v){
let terms=v.split(' ').filter(x=>x.length>2&&!/^(thing|something|the|with|one|and|for|that|her|him|his|its|they|you|your|how|was|she|have|dad|mom|mum|mis|sus|como|papa|mama|from|gift|this|who|los|las|una|con|del|que|para|por|esa|algo)$/.test(x))
let hit=data.map(([a,f,,words])=>{
let k=[id(a),...Array.from(a.querySelectorAll('b'),e=>e.textContent)].some(x=>clean(x)==v)?50:0
for(let [x,y] of f)if(s.includes(x))k+=y
if(!key)for(let x of terms)if(words.includes(' '+x+' '))k+=3
if(id(a)=='candles'&&/\b([1-9]\d?|1[01]\d)\b/.test(v))k+=/\b(is|s|turns|cumple|wordt|wird|fait) \d/.test(v)?10:1
return [a,k]
}).filter(x=>x[1]).sort((a,b)=>b[1]-a[1])
hit=hit.filter(x=>x[1]>=Math.min(5,hit[0][1])).map(x=>x[0])
let pain=r||/cancer|chemo|diagnos|intensive care|icu\b|(not|isn t|isnt) getting better|terminally|rehab|divorce|moved out|quimio/.test(v)
if(pain||/\b(death|dying of|died|dead\b|funeral|miscar|griev|stillbirth|bereav|grief|mourning|without (?:(?:my|her|his|our|their) (?:mom|mum|mother|dad|father|parents|husband|wife|partner|brother|sister|son|daughter|baby|friend|grandma|grandpa|grandmother|grandfather|dog|cat)|dad|mom|mum|him|her|them)\b|lost (my|her|his|their|our|the|a) (?!(?:first |front |baby )?(?:tooth|teeth|bet|game|match|race|keys?|phone|wallet|glasses|job|way)\b)|passed (away|on)|memorial|loss of|stillborn|murio|falleci|perdio al bebe|muerte|duelo)/.test(v))list=[by('porchlight'),by('say'),by('squeeze'),by('drawers')]
else{
if(!hit.length)n.textContent=es?'¿una carta? en una carta cabe todo.':'maybe a letter. there’s room for anything in a letter.'
let a=hit[0]||by('notyet')||one
list=[...new Set([a,...hit,...(!hit.length||key?data.find(x=>x[0]==a)[2]:[])])]
if(/\b(sick|hurt|surgery|operation|vet|missing|ran away|put down|enferm|perdid|krank|malad|ziek)/.test(v))list=list.filter(x=>!['dog','lost'].includes(id(x)))
}
}
list=list.filter(Boolean)
if(!list.length)list=[by('porchlight')||one]
b.replaceChildren(...list.map(a=>{
let [i,...copy]=a.firstElementChild.children,x=a.firstElementChild.cloneNode()
if(!v||key){
let pic=new Image()
pic.alt='';pic.loading='lazy';pic.decoding='async'
pic.src=key?i.src:'/hi/'+id(a)+'.jpg'
pic.onerror=()=>{pic.onerror=null;pic.src=i.src}
x.append(pic)
}
x.append(...copy.map(e=>e.cloneNode(true)))
for(let z of (a.dataset.at||'').split(';')){
let [k,f]=z.split(':')
if(f?.split(' ').some(has)){if(k.endsWith('/'))x.pathname+=k;else x.hash=k;break}
}
return x
}))
let u=document.createElement('i')
let msg=list.slice(0,3).map(a=>a.querySelector('div[lang='+t+'] b').textContent).join('. ')
n.append(u);setTimeout(()=>u.textContent=msg,260)
}
function set(){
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
m.onclick=()=>{
if(!bag.length)bag=all.filter(a=>a!=one)
one=bag.splice(Math.random()*bag.length,1)[0]||one
show();b.firstChild?.focus()
}
if(typeof CARE=='function'){
q.oninput=()=>{key='';show()}
q.onkeydown=e=>{
if(e.key=='Enter'&&!e.isComposing){
show()
;(n.querySelector('a')||b.firstChild)?.focus()
}
}
onpagehide=()=>{q.value=key=''}
onpageshow=e=>{if(e.persisted)show()}
$('#ask').hidden=false
}
$('#intro strong').textContent=all.length
l.hidden=false
set()
})()
