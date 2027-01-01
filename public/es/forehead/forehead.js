/* A party game about the people playing it. One phone, held sideways against a forehead, the words facing everybody else, and they have to get you to say it. You write the words yourselves: six to sixty cards, whatever only your family would know. The link goes round the chat, everybody adds a few face down and sends it on, and two links that crossed become one deck. The same cards three times: any words you like, then one word, then no words at all. The others tap the screen, so it needs no sensors and asks for nothing. There’s a deck of forty about the last night of the year to start with. The cards are in the link and on the phones that opened it, and nowhere else: pointcast.xyz/forehead/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),{sin,cos,PI,min,max,round,random}=Math,
 C=$('canvas'),D=$('#maker'),N=$('#notes'),W=$('#when'),F=$('#film'),info=$('#status'),box=$('#link'),
 B=$('#board'),card=$('#card'),start=$('#start'),calm=matchMedia('(prefers-reduced-motion:reduce)'),
 say=s=>info.textContent=s,now=()=>performance.now(),gold='#ffca67',milk='#ffedc9',ink='#151831',red='#da4542',green='#208780'
const sample=[
 'el tío ronca a las once','la ropa interior roja','un globo en el pelo','la vuelta con la maleta',
 'doce uvas en la boca','el billete en el zapato','barrer la mala suerte','el anillo en la copa',
 'lentejas en el bolsillo','a gatas bajo la mesa','la tía reparte besos','la abuela baila salsa',
 'el perro roba el pavo','el gato en el pesebre','cantar con la cuchara','la gelatina que tiembla',
 'foto con ojos cerrados','hielo por la espalda','soplarle al ponche','la tapa que no sale',
 'aflojar el cinturón','un limón en el ojo','la servilleta de babero','espuma hasta los codos',
 'el baile del robot','el bebé dirige la banda','el gallo de madrugada','se vuela la peluca',
 'se fue la luz','un mosquito en la oreja','la piñata se escapa','el acordeón invisible',
 'el mantel como capa','tres primos a cuestas','la pelota en el techo','una lluvia de confeti',
 'el hipo en el brindis','el abrazo en cadena','besar la pantalla','el primer café del año'
]
const clean=s=>s.trim().replace(/\s+/gu,' '),key=s=>s.normalize().toLowerCase(),
 valid=s=>typeof s==='string'&&s.length<=512&&s===clean(s)&&/[^\s\p{M}\p{Cf}]/u.test(s)&&
 !/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s)&&G.letters(s).length<=24,
 union=a=>Array.from(new Map(a.map(s=>[key(s),s])).values()),
 slot=n=>'forehead:'+n,number=()=>crypto.getRandomValues(new Uint32Array(2)).join('-')
function check(v){
 if(!Array.isArray(v)||v.length!==2||typeof v[0]!=='string'||!/^\d{1,10}-\d{1,10}$/.test(v[0]))throw 0
 let a=v[1]
 if(!Array.isArray(a)||a.length<6||a.length>60||!a.every(valid)||union(a).length!==a.length)throw 0
 return v
}
// A second spelling for long links. The commonest characters take one
// printable byte each. Uncommon ones travel unchanged after a tilde.
const alphabet=Array.from({length:94},(_,i)=>String.fromCharCode(i+33)).filter(x=>!['"','\\','~'].includes(x))
function encode(v){
 let h=G.write(v)
 if(h.length<=4096)return h
 let text=v[1].join('\n'),freq=new Map()
 for(let x of text)freq.set(x,(freq.get(x)||0)+1)
 let table=[...freq.keys()].sort((a,b)=>freq.get(b)-freq.get(a)).slice(0,alphabet.length)
 let body=Array.from(text,x=>alphabet[table.indexOf(x)]||'~'+x).join('')
 return G.write([v[0],table.join(''),body])
}
function decode(v){
 if(Array.isArray(v)&&v.length===3){
  if(typeof v[1]!=='string'||typeof v[2]!=='string')throw 0
  let table=Array.from(v[1]),a=Array.from(v[2]),s=''
  if(!table.length||table.length>alphabet.length)throw 0
  for(let i=0;i<a.length;i++){
   let x=a[i]==='~'?a[++i]:table[alphabet.indexOf(a[i])]
   if(x===undefined)throw 0
   s+=x
  }
  v=[v[0],s.split('\n')]
 }
 return check(v)
}
let id,deck,storage,extra='',file,busy=false,away=false,game=false,muted=false
function fresh(){
 file=null;F.textContent='en video';box.hidden=true;box.value='';say('')
}
function tell(s){
 say(s);info.scrollIntoView({block:'nearest'})
}
function hint(){
 let a=N.value.split(/\r?\n/).map(clean).filter(Boolean)
 let n=union([...(id?deck:[]),...a]).length
 $('#merge').hidden=!id
 $('#tip').textContent=n<6?'empieza con 6–60 cartas distintas.':n>=60?'envía el enlace o juega aquí.':'pasa el enlace. cada quien puede añadir unas cartas.'
 let status=n+' / 60'+(n>60?' · sobran cartas':n<6?' · '+(6-n)+' más para empezar':a.length?' · contando estas':' · boca abajo')+(storage?' · guarda el enlace. este teléfono no puede guardar las cartas.':extra)
 if($('#count').textContent!==status)$('#count').textContent=status
}
function counts(){
 let n=deck.length
 $('#deck').textContent=id?n+' cartas · nuestro mazo':'fin de año · 40 cartas'
 $('#make').textContent=id?'añadir/enviar':'crear un mazo'
 hint()
 $('#forget').hidden=!id
 $('#bad').textContent=storage?'este teléfono no puede guardar las cartas. guarda el enlace.':''
}
// Discard old copies on the next visit. Shared links stand on their own.
const stale=t=>!Number.isFinite(t)||Date.now()-t>86400000
try{
 for(let k of Object.keys(localStorage))if(/^forehead:\d+-\d+$/.test(k)){
  try{if(stale(JSON.parse(localStorage.getItem(k))[0]))localStorage.removeItem(k)}catch{}
 }
}catch{}
function saved(n){
 try{
  let [t,v]=JSON.parse(localStorage.getItem(slot(n)))
  if(!stale(t)&&v[0]===n)return check(v)[1]
 }catch{}
 return []
}
function keep(n,a){
 id=n;deck=a;storage=false
 try{localStorage.setItem(slot(n),JSON.stringify([Date.now(),[n,a]]))}catch{storage=true}
 let h=encode([n,a])
 if(h.length<=4096)try{history.replaceState(null,'','#'+h)}catch{}
 counts()
}
function join(n,a){
 let both=union([...saved(n),...a]),diff=both.length-a.length
 if(both.length>60){
  id=n;deck=a;extra=' · en total son más de 60. solo se usan las de este enlace.';counts()
  $('#bad').textContent='juntas suman más de 60. jugaremos con las de este enlace. el otro mazo sigue en este teléfono.'
  return
 }
 extra=diff?' · '+diff+' más que había en este teléfono':''
 keep(n,both)
 if(diff)$('#bad').textContent+=encode([n,both]).length>4096?' aquí se juntaron, pero no caben en un solo enlace.':' '+diff+' más en el mazo. envía el enlace con todas las cartas.'
}
function load(){
 if(ask.open)ask.close()
 job?.abort()
 if(game)leave()
 if($('#bigger')?.open)$('#bigger').close()
 if(D.open)D.close()
 fresh();id=null;deck=sample;N.value=extra='';W.value=W.defaultValue;storage=false;counts()
 if(location.hash||location.pathname.includes('/you'))try{
  join(...decode(G.read()))
 }catch{$('#bad').textContent="falta parte del enlace. aquí va un mazo."}
 paint()
}
function add(send=false){
 let a=N.value.split(/\r?\n/).map(clean).filter(Boolean),i=a.findIndex(s=>!valid(s))
 fresh()
 if(i>=0){tell('revisa la carta '+(i+1)+' · hasta 24 letras');return}
 let n=id||number(),base=id?union([...saved(n),...deck]):[],all=union([...base,...a])
 if(base.length>60&&!a.length)return [id,deck]
 if(all.length<6||all.length>60){tell('de 6 a 60 cartas distintas, por favor. tienes '+all.length+'.');return}
 let more=all.length-(id?deck.length:0)
 if(send&&a.length&&encode([n,all]).length>4096){tell('no caben en un solo enlace. acorta las frases o juega aquí.');return}
 extra=more?' · '+more+' más en el mazo':''
 N.value='';keep(n,all);paint()
 if(a.length&&!more)tell('ya está en el mazo.')
 return [n,all]
}
G.fit(D)
$('#make').onclick=()=>{
 if(id)join(id,deck)
 fresh();D.showModal();D.scrollTop=0
}
N.oninput=()=>{fresh();hint()}
W.oninput=fresh
$('#add').onclick=()=>add(true)
$('#use').onclick=()=>{if(add()){D.close();begin()}}
$('#send').onclick=()=>{
 let v=add(true)
 if(!v)return
 let h=encode(v)
 if(h.length>4096)return tell('no caben en un solo enlace. puedes jugar aquí.')
 G.send(location.origin+'/es/forehead/you/#'+h,{info,box})
}
const ask=$('#ask')
G.fit(ask)
function confirmAction(question,action,fn){
 $('#question').textContent=question
 $('#yes').textContent=action
 $('#yes').onclick=()=>{ask.close();fn()}
 ask.showModal();$('#stay').focus()
}
$('#stay').onclick=()=>ask.close()
$('#forget').onclick=()=>confirmAction('¿borrar estas cartas de este teléfono? los enlaces que ya enviaste seguirán funcionando.','borrar mazo',()=>{
 try{localStorage.removeItem(slot(id))}catch{return tell('no se pudieron borrar las cartas. revisa los ajustes del navegador.')}
 location.replace('/forehead/')
})
addEventListener('hashchange',load)
addEventListener('storage',e=>{
 if(!id||e.key!==slot(id))return
 if(!e.newValue){if(!game)location.replace('/forehead/');return}
 if(!game&&!busy){
  let a=saved(id)
  if(a.some(x=>!deck.some(y=>key(y)===key(x)))){fresh();join(id,deck);paint()}
 }
})

// The left and right buttons rotate with the words, even with rotation locked.
const rules=['pistas libres','una palabra','sin palabras'],sides=['equipo 1','equipo 2'],
 shuffle=a=>{
  for(let i=a.length-1;i>0;i--){let j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  return a
 }
let roundNo,side,teams,piles,record,points,live=false,paused=false,zero,lastCue,lock,serial=0,block=0,first=true
function size(){
 if(B.hidden)return
 let w=innerWidth,h=innerHeight
 B.style.width=max(w,h)+'px';B.style.height=min(w,h)+'px'
 B.classList.toggle('side',h>w)
 let a=card.firstChild
 if(!a)return
 let lo=8,hi=card.clientHeight
 while(lo<hi){
  let n=Math.ceil((lo+hi)/2)
  card.style.fontSize=n+'px'
  if(a.offsetHeight>card.clientHeight||a.scrollWidth>card.clientWidth)hi=n-1
  else lo=n
 }
 card.style.fontSize=lo+'px'
}
function show(s){
 let a=document.createElement('span')
 a.textContent=s;card.replaceChildren(a);size()
}
addEventListener('resize',size)
function release(){
 serial++;lock?.release().catch(()=>{});lock=null
}
async function awake(){
 let n=++serial
 try{
  let l=await navigator.wakeLock.request('screen')
  if(n===serial)lock=l
  else await l.release()
 }catch{}
}
function deal(){
 let a=shuffle(deck.slice())
 piles=teams?[[],[]]:[a]
 if(teams)a.forEach((s,i)=>piles[(i+side)%2].push(s))
 record.push(piles.map(()=>[[],[]]))
}
function begin(){
 document.body.classList.add('game')
 game=true;first=true;block=side=roundNo=0;teams=$('#teams').checked
 record=[];points=[0,0];deal()
 $('#lobby').hidden=true;$('#rest').hidden=false
 $('#bad').textContent='';between('')
}
$('#play').onclick=begin
const recap=$('#recap')
let from
function between(note,turn){
 live=false;paused=false;release()
 B.hidden=true;card.replaceChildren();document.body.classList.remove('playing')
 let done=roundNo===3,who=$('#who')
 $('#rest').classList.toggle('finished',done)
 recap.replaceChildren();recap.hidden=!turn
 if(turn){
  who.textContent=turn[0].length+' aciertos · '+turn[1].length+' sin adivinar'
  turn.forEach((words,i)=>{
   let col=document.createElement('div'),label=document.createElement('strong')
   label.textContent=i?'sin adivinar':'aciertos'
   col.append(label)
   for(let word of words.length?words:['—']){
    let line=document.createElement('div')
    line.dir='auto';line.textContent=word;col.append(line)
   }
   recap.append(col)
   col.tabIndex=0
  })
 }else who.textContent=teams?'adivina el equipo 1':'tú adivinas'
 $('#score').textContent=first?'':[done?'terminaron las tres rondas':'',note,teams?'equipo 1 · '+points[0]+' / equipo 2 · '+points[1]:points[0]+' aciertos en total'].filter(Boolean).join(' · ')
 $('#guide').hidden=!first
 $('#rule').textContent=done?'':'ronda '+(roundNo+1)+' · '+['el resto da pistas sin decir la respuesta','el resto da una sola palabra por carta','el resto hace mímica. ni una palabra.'][roundNo]
 start.textContent=first?'vamos · 60 segundos':(teams?sides[side]+' adivina':'nuevo turno')+' · 60s'
 $('#setup').hidden=done
 $('#results').hidden=first
 $('#quit').textContent=done?'volver a mazos':first?'volver':'salir'
 start.removeAttribute('aria-describedby')
 who.setAttribute('aria-describedby',first?'guide rule':'score')
 who.focus();scrollTo(0,0)
}
function leave(){
 game=false;live=paused=false;release();quiet()
 B.hidden=$('#rest').hidden=true;card.replaceChildren();record=piles=null
 document.body.classList.remove('playing','game');$('#lobby').hidden=false;counts();paint()
}
$('#quit').onclick=()=>{
 if(now()<block&&!paused)return
 if(roundNo===3||first&&!paused)return leave()
 confirmAction('¿salir de la partida? se pierden los puntos. las cartas se quedan.','salir',leave)
}
$('#results').onclick=()=>{
 if(now()<block)return
 let a=[]
 record.forEach((r,i)=>r.forEach(([yes,no],j)=>{
  if(yes.length+no.length)a.push([rules[i]+(teams?' · '+sides[j]:''),
   'aciertos · '+yes.length,...yes,'sin adivinar · '+no.length,...no].join('\n'))
 }))
 G.bigger(a.join('\n\n'))
}
function end(){
 tone('end')
 block=now()+460
 let r=record[roundNo][side]
 if(card.dataset.dealt&&piles[side].length)r[1].push(piles[side].shift())
 let turn=r.map((a,i)=>a.slice(from[i]))
 let note=piles.reduce((n,a)=>n+a.length,0)+' por jugar en esta ronda'
 first=false
 if(teams)side=1-side
 if(!piles.some(a=>a.length)){
  note=rules[roundNo]+' · '+record[roundNo].reduce((n,a)=>n+a[0].length,0)+' de '+deck.length
  if(++roundNo<3){side=teams?roundNo%2:0;deal()}
 }else if(!piles[side].length)side=1-side
 between(note,turn)
}
function clock(){
 if(!live||paused)return
 let t=now()-zero,n=Math.ceil((60000-spent-max(t,0))/1000)
 if(n<=0)return end()
 let cue=t<0?-Math.ceil(-t/1000):n
 if(cue===lastCue)return
 lastCue=cue
 $('#seconds').textContent=n
 if(t<0){show(String(-cue));tone('count');return}
 if(!card.dataset.dealt){
  card.dataset.dealt='1';show(piles[side][0]);if(n>10)tone('go')
 }
 if(n<=10)tone('tick')
}
function ready(ms){
 if(!paused)from=record[roundNo][side].map(a=>a.length)
 listen();awake();live=true;paused=false;lastCue=null
 spent=ms;zero=now()+3000;block=zero
 $('#phase').textContent=rules[roundNo]
 B.hidden=false;document.body.classList.add('playing')
 delete card.dataset.dealt
 $('#left').focus();clock()
}
let elapsed,spent
function pause(){
 if(!live||paused)return
 elapsed=spent+max(0,now()-zero)
 if(elapsed>=60000)return end()
 paused=true;release();quiet();card.replaceChildren()
 B.hidden=true;document.body.classList.remove('playing')
 recap.hidden=true;$('#guide').hidden=true
 $('#who').setAttribute('aria-describedby','score')
 start.setAttribute('aria-describedby','score rule')
 $('#quit').textContent='salir'
 $('#who').textContent=teams?sides[side]+' · pausa':'pausa'
 $('#rule').textContent=rules[roundNo]
 $('#score').textContent=Math.ceil((60000-max(0,elapsed))/1000)+' s restantes'
 $('#results').hidden=true
 start.textContent='seguir';start.focus()
}
$('#pause').onclick=pause
start.onclick=()=>{if(!away&&(paused||now()>=block))ready(paused?elapsed:0)}
function tap(got){
 if(!live||paused||away||!card.dataset.dealt||now()<block)return
 if(spent+now()-zero>=60000)return end()
 block=now()+460
 listen()
 let a=piles[side]
 record[roundNo][side][got?0:1].push(a.shift())
 if(got)points[side]++
 tone(got?'bell':'pass')
 if(!a.length)return end()
 show(a[0])
}
for(let b of [$('#left'),$('#right')]){
 let allowed=true
 b.onpointerdown=e=>{allowed=e.isPrimary&&!!card.dataset.dealt&&now()>=block}
 b.onpointercancel=()=>{allowed=false}
 b.onclick=e=>{if(!e.detail||allowed)tap(b.id==='right')}
}
addEventListener('keydown',e=>{
 if(!live||paused)return
 if(e.key==='Escape')return pause()
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();if(!e.repeat)tap(e.key==='ArrowRight')
 }
})
addEventListener('blur',pause)
G.nap(()=>{away=true;pause();quiet();job?.abort()},()=>{away=false;paint()})

// Little paired bells. The same notes go on the invitation.
let ac,pending,loud=false
function quiet(){G.close(ac);ac=null;pending=null;G.loud(false)}
function listen(){
 if(away||muted||ac?.state==='running')return
 quiet()
 let a=null
 function fail(){
  if(ac!==a)return
  quiet();muted=true
  $('#sound').textContent='probar sonido'
  $('#sound').setAttribute('aria-pressed','false')
 }
 function check(){
  if(ac!==a)return
  if(a.state!=='running')return fail()
  if(pending&&now()-pending.time<300)tone(pending.k)
  pending=null
 }
 try{
  if(loud)G.loud(true)
  a=ac=new (window.AudioContext||window.webkitAudioContext)()
  a.onstatechange=check
  let s=a.createBufferSource()
  s.buffer=a.createBuffer(1,1,a.sampleRate);s.connect(a.destination);s.start()
  a.resume().then(check,fail)
  setTimeout(check,900)
 }catch{fail()}
}
function tune(c,out,t,k){
 let notes={count:[392],go:[523,784],pass:[294,220],bell:[880,1318],tick:[640],end:[523,392,330,262]}[k]
 notes.forEach((f,i)=>{
  let a=c.createOscillator(),g=c.createGain(),s=t+i*(k==='end'?.18:.075),
   d=k==='tick'?.065:k==='bell'?.55:k==='end'?.47:.16
  a.type=k==='pass'?'triangle':'sine';a.frequency.value=f
  g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(k==='pass'?.05:.095,s+.009)
  g.gain.exponentialRampToValueAtTime(.0001,s+d)
  a.connect(g);g.connect(out);a.start(s);a.stop(s+d+.01)
 })
}
function tone(k){
 if(!ac||muted)return
 if(ac.state!=='running'){pending={k,time:now()};return}
 try{tune(ac,ac.destination,ac.currentTime,k)}catch{}
}
$('#sound').onclick=()=>{
 muted=!muted;loud=!muted
 $('#sound').textContent=muted?'sin sonido':'con sonido'
 $('#sound').setAttribute('aria-pressed',!muted)
 if(muted)quiet();else{listen();tone('bell')}
}

// The sitting room. Nothing in here takes a card face.
function party(c,t,invite){
 const film=!!invite,night='#182039',fur='#96b4ae',shade='#50757b',peach='#ff9574',
  E=x=>(x=min(1,max(0,x)),x*x*(3-2*x)),z=c.canvas.width/400
 function at(x,y,r=0,s=1,h=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,h)}
 function pop(){c.restore()}
 function dot(f,x,y,w,h=w,r=0){c.beginPath();c.ellipse(x,y,w,h,r,0,7);c.fillStyle=f;c.fill()}
 function box(f,x,y,w,h,r=0){
  c.beginPath()
  if(r&&c.roundRect)c.roundRect(x,y,w,h,r)
  else c.rect(x,y,w,h)
  c.fillStyle=f;c.fill()
 }
 function path(f,p,w){
  let a=new Path2D('M'+p)
  if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(a)}
  else{c.fillStyle=f;c.fill(a)}
 }
 function txt(s,y,n,w=358,f=milk){
  c.direction=G.way(s);c.font='600 '+n+'px Jost,system-ui,sans-serif'
  c.textAlign='center';c.fillStyle=f;c.fillText(s,200,y,w)
 }
 function star(x,y,r,f=milk){
  at(x,y,0,r);path(f,'0 -1Q.1 -.09 .8 0Q.1 .09 0 1Q-.1 .09 -.8 0Q-.1 -.09 0 -1');pop()
 }
 function back(x,y,r,s,f=red){
  at(x,y,r,s)
  box('#17163155',-32,-44,68,96,6);box(milk,-34,-48,68,96,5);box(f,-31,-45,62,90,4)
  path(gold,'-27 -41H27V41H-27Z',1)
  for(let j of [-1,1]){
   star(j*20,-33,5);star(j*20,33,5)
   path(gold,'-18 '+j*25+'q18 '+j*15+' 36 0',1.5)
  }
  for(let i=0;i<12;i++){c.rotate(PI/6);box(gold,-1,-22,2,i%2?5:8)}
  dot(milk,0,0,12);dot(f,4,-3,10);star(6,0,6)
  pop()
 }
 at(0,0,0,z);c.lineJoin=c.lineCap='round'
 box(ink,0,0,400,500)
 let rise=film?E((t-2.3)/.8):1
 at(0,film?76:0)
 c.beginPath();c.rect(0,0,400,300);c.clip()
 box('#254469',0,0,400,300)
 for(let x=0;x<400;x+=12)box('#1d3959',x,0,4,235)
 box('#17213f',77,0,246,219)
 for(let i=0;i<59;i++)star(82+i*73%237,i*47%166,1+i%4,i%3?gold:milk)
 dot(gold,285,44,19);dot('#17213f',277,39,17)
 for(let i=0;i<16;i++){
  let h=90+i*31%51
  box('#315479',75+i*16,h,15,90)
  for(let j=0;j<3;j++)box(gold,79+i*16,h+j*12+4,5,6)
 }
 for(let j of [1,-1]){
  at(j===1?0:400,0,0,j,1)
  path('#8f3040','0 0H100Q88 68 50 106L88 212H0Z')
  path('#cb4244','0 0H77Q70 78 44 101L69 196H0Z')
  path('#f06649','26 0Q41 41 26 97Q59 54 57 0Z')
  path(gold,'0 92Q24 111 53 100',6)
  dot(gold,52,111,4,9);pop()
 }
 path('#523241','0 9Q107 80 200 7Q291 81 400 9',2)
 for(let j=0;j<2;j++)for(let i=0;i<8;i++){
  let a=(i+.5)/8,x=j*200+200*a,y=12+143*a*(1-a)
  dot('#ffba4233',x,y,13);dot(i%3?gold:peach,x,y,4,5);dot(milk,x-1,y-1,2)
 }
 for(let i=0;i<38;i++){
  at((i*83+6*sin(i+t))%400,(i*53+13*t)%230,i+t)
  box([peach,gold,'#94d6bb'][i%3],0,0,3,7);pop()
 }
 // One increasingly doubtful walrus.
 let doubt=film?E((t-3.6)/.4)+E((t-5.3)/.4)+E((t-6.8)/.4)-3*E((t-11.6)/.45):0
 let wave=sin(3*t),shake=sin(8*t)*max(0,sin(t*2.2)),blink=Math.abs(sin(1.75*t))<.09
 at(200,165+2*wave)
 dot('#943945',0,12,83,90)
 dot('#123d45',0,43,92,79)
 path('#24776d','-90 60Q-90 -2 -44 -18L44 -18Q90 0 90 60Z')
 path(milk,'-44 -13H44L0 72Z')
 path('#143e4d','-54 -10L-25 52L-19 29L0 76L-47 25L-34 19L-62 10Z')
 for(let j of [21,33,45])dot(ink,0,j,2.8)
 at(0,9,.06*wave)
 path(red,'0 0Q-36 -27 -26 13Q-23 23 0 4Q33 26 30 7Q34 -28 0 0Z')
 dot('#ff7753',0,2,7);pop()
 at(0,-52,.065*wave+.07*shake-.066*doubt)
 dot(shade,0,-1,65,61);dot(fur,0,-7,62,56)
 dot('#b5cbc0',-6,-22,52,39)
 for(let j of [-1,1]){
  dot(peach,44*j,7,12,8)
  dot(milk,21*j,-8,12,13)
  dot(ink,21*j+4*sin(t*2),-10,5,blink?1:7)
  if(!blink)dot(milk,21*j+4*sin(t*2)+1,-12,1.7)
  at(22*j,-24+(j<0?3*wave:0),j*(.21*wave+.2))
  path(ink,'-10 0Q-2 -6 10 0',3);pop()
  at(28*j,22,j*.14,j,1)
  path('#e6c998','-10 0Q-12 34 5 48Q12 51 11 43L12 -1Z')
  path(milk,'-9 0Q-7 31 6 44L8 -2Z');pop()
 }
 dot(ink,0,28,22,9+5*shake)
 dot(peach,0,32,9,4)
 for(let j of [-1,1]){
  at(0,7,0,j,1)
  path('#d29b59','0 -4Q38 -5 53 25Q27 34 0 13Z')
  path('#ffe4aa','0 -4Q39 -6 51 20Q27 28 0 10Z')
  for(let i=0;i<4;i++){
   at(10+i*7,5+i*2)
   dot('#ac744c',0,0,1.4)
   path(milk,'7 3q15 1 24 '+(i*4-6),1.4);pop()
  }
  pop()
 }
 dot('#52323a',0,0,15,9);dot('#99514a',-4,-3,6,2)
 at(0,-49-2*wave,.018*shake)
 box('#070f23',-62,-29,124,58,10)
 box('#ebe6cd',-59,-26,118,52,8)
 box(night,-57,-24,114,48,7)
 for(let j of [-1,1])star(46*j,0,7,gold)
 for(let j=-1;j<=1;j++){
  let q=j?E(doubt-(j===1?1:2)):1
  if(!q)continue
  at(26*j,0,j*.17,q*(j?.57:1-.08*doubt))
  path(gold,'-11 -6C-10 -26 17 -22 12 -6Q11 -1 2 3V7',6)
  dot(milk,2,16,3.5);pop()
 }
 for(let j of [-1,1]){
  at(j*59,6,j*-.19,j,1)
  path('#174e52','6 2Q65 76 27 165L1 147Q36 77 -8 22Z')
  path('#efdfb9','-10 16L22 -1L29 13L-1 32Z')
  dot(shade,3,-3,13,21,.2);dot(fur,-3,6,13,7,-.65);pop()
 }
 pop();pop();pop()

 // A fox and a rabbit attempting the same clue.
 for(let j of [1,-1]){
  let fox=j===1,f=fox?'#eb7641':'#e6c8ac',coat=fox?'#265673':'#9a3645'
  at(fox?36:364,176+5*sin(5*t+j),0,j,1)
  dot(coat,0,26,47,56)
  at(0,-40,.1*wave*j)
  if(fox){
   path('#9e3d32','-36 0L-33 -59L-4 -33L26 -52L33 1Z')
   path(f,'-34 -3L-31 -52L-3 -22L23 -44L28 0Z')
  }else for(let k of [-1,1]){
   dot(f,12*k,-51,12,44,k*.27);dot(peach,12*k,-51,6,34,k*.27)
  }
  dot(f,0,-4,39,36)
  if(fox){
   path(milk,'-29 13L13 1L55 10Q16 53 -29 13Z')
   path(f,'1 -20L57 7L14 17Z');dot(ink,53,8,7,6)
  }else{
   dot(milk,26,10,20,14);dot(peach,39,3,6,4)
  }
  dot(ink,19,-10,4,6);dot(milk,20,-12,1.6);dot('#d64d43',-1,6,8,5)
  dot(ink,25,20,7,5+wave*3);pop()
  for(let i of [1,-1]){
   at(i>0?29:-10,21,i>0?.62+.55*sin(t*6+j):.1+.54*sin(t*5+j),.92)
   box(coat,-11,-55,22,69,10);box(gold,-12,-54,24,10,2)
   dot(f,0,-62,12,16)
   for(let k of [-1,0,1])dot(f,k*8,-74+3*k*k,4,10,k*.22)
   pop()
  }
  pop()
 }
 box('#ac4140',0,218,400,82)
 for(let i=0;i<400;i+=30){
  box('#ffd78b55',i,218,14,82);if(i<82)box('#ffd78b55',0,218+i,400,min(14,82-i))
 }
 dot('#55344555',200,259,129,26)
 for(let j of [1,-1]){
  at(200+146*j,258)
  dot('#803137',0,7,41,15);dot(milk,0,2,41,16);dot(green,0,1,36,13);dot(milk,0,1,34,11)
  for(let i=0;i<4;i++){
   dot(i%2?gold:'#f58b3c',i*12-18,-4-5*sin(i*4),10,9)
   dot('#478354',i*12-14,-12-5*sin(i*4),6,2,-.6)
  }
  pop()
 }
 for(let j=-2;j<=2;j++)back(200+j*27,261+4*j*j,j*.21,.84,[red,green,night,red,green][j+2])
 pop()
 if(film){
  txt('hicimos un mazo con cosas nuestras.',48,24)
  if(rise<1){
   at(0,0)
   c.beginPath();c.rect(0,76,400,300);c.clip()
   for(let i=-2;i<=2;i++)back(200+i*54*E((t+.35)/1.5),225+10*i*i+380*rise,i*.21+rise,1.7,i%2?green:red)
   pop()
  }
  txt(invite.n+' cartas · tres rondas',412,18,350,gold)
  if(t>=8){
   let a=G.fold(invite.when,16,2)
   a.forEach((s,i)=>txt(s,a.length===1?467:448+i*34,32))
  }else txt('en la frente',465,32)
 }
 pop()
}
function paint(){
 if(!busy&&!game&&!away)party(C.getContext('2d'),calm.matches?.6:now()/1000)
}
let last=0
function frame(t){
 if(!away){
  if(game)clock()
  else if(!busy&&!calm.matches&&!D.open&&t-last>41){last=t;paint()}
 }
 requestAnimationFrame(frame)
}
calm.onchange=paint
document.fonts?.load('600 48px Jost').then(()=>{size();paint()},()=>{})
const spec={width:864,height:1080,fps:30}
let recorder,job
import('/weightless/movie.js').then(async m=>{
 recorder=(await m.canFilm({...spec,sound:true})).ok?m:false
}).catch(()=>recorder=false)
async function music(){
 let c=new OfflineAudioContext(2,14*48000,48000)
 for(let [t,k] of [[0,'count'],[.65,'count'],[1.3,'count'],[2.35,'go'],[4,'pass'],[5.6,'pass'],[7.6,'bell'],[10,'tick'],[10.5,'tick'],[11,'tick'],[12,'end']])tune(c,c.destination,t,k)
 return c.startRendering()
}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 let a=document.createElement('a')
 a.href=URL.createObjectURL(f);a.download=f.name;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
D.oncancel=()=>job?.abort()
$('#close').onclick=()=>{job?.abort();D.close()}
F.onclick=async()=>{
 if(busy)return
 if(file)return share(file)
 let v=add()
 if(!v)return
 let when=clean(W.value)||'el sábado.'
 if(!valid(when)){W.focus();return say('cuándo · hasta 24 letras')}
 if(!recorder)return say(recorder===false?'aquí no se puede hacer el video. prueba con el enlace.':'espera un momento y vuelve a intentarlo.')
 let invite={n:v[1].length,when},controls=D.querySelectorAll('button:not(#close),input,textarea')
 busy=true;quiet();job=new AbortController()
 controls.forEach(b=>b.disabled=true);F.textContent='0%'
 try{
  let sound=await music()
  if(job.signal.aborted)return fresh()
  let result=await recorder.film({...spec,seconds:14,sound,bitrate:4e6,signal:job.signal,
   draw:(c,t)=>party(c,t,invite),onProgress:p=>F.textContent=round(100*p)+'%'})
  if(job.signal.aborted)return fresh()
  file=new File([result.blob],'forehead.mp4',{type:'video/mp4'})
  F.textContent='envía o guarda'
 }catch{
  fresh();if(!job.signal.aborted)say('esta vez no salió el video. prueba con el enlace.')
 }finally{
  busy=false;job=null;controls.forEach(b=>b.disabled=false);paint()
 }
}
window.FOREHEAD={seconds:14,draw:(c,t)=>party(c,t,{n:24,when:'el sábado.'}),sound:()=>music()}
load();requestAnimationFrame(frame)
})()
