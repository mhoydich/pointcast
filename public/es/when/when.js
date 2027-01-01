/* For a group chat that can decide anything except when. An old stork at a hotel desk has the appointment book. Somebody says what it’s for and which days to choose from, and the link goes round once: everybody crosses out the days they can’t do, with a thumb, circles one they’d love, and writes their name at the end. The newest link shows how many can come to each day and who’d be missed, links that crossed are put together on the phone that opens them, and when there’s a day everybody can do it’s circled in red. Whoever opened the book says that’s the day, and the page tears itself out to be pinned in the chat, with a calendar file made on the phone. Nobody’s calendar is read, there’s no account, and it never asks why. The names and the days are in the link, on the phones that opened it, and nowhere else: pointcast.xyz/when/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('#maker'),Q=$('#detail'),
W=$('#what'),H=$('#hour'),R=$('#range'),N=$('#name'),B=$('#book'),T=$('#dates'),
I=$('#status'),L=$('#link'),F=$('#film'),A=$('#pencil'),Y=$('#voice'),warn=$('#bad'),
calm=matchMedia('(prefers-reduced-motion: reduce)'),{sin,cos,PI,min,max,floor}=Math,
K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),ms=86400000,
seq=(d,n)=>Array.from({length:n},(_,i)=>i+d),rand=()=>crypto.getRandomValues(new Uint32Array(1))[0]+1,
day=d=>new Date(d*ms),civil=x=>Date.UTC(x.getFullYear(),x.getMonth(),x.getDate())/ms,
today=()=>civil(new Date),wd=d=>day(d).getUTCDay(),month=(d,i=0)=>Date.UTC(day(d).getUTCFullYear(),day(d).getUTCMonth()+i,1)/ms,
lang=/^es/i.test(navigator.language)?navigator.language:'es-MX',num=new Intl.NumberFormat(lang,{useGrouping:false}).format,
fmt=o=>new Intl.DateTimeFormat(lang,{timeZone:'UTC',calendar:'gregory',...o}).format,
long=fmt({dateStyle:'full'}),brief=fmt({weekday:'long',day:'numeric',month:'short'}),
year=fmt({year:'numeric'}),numYear=d=>year(day(d)),mon=fmt({month:'short'}),ym=fmt({year:'numeric',month:'long'}),dow=fmt({weekday:'short'}),
clock=fmt({hour:'numeric',minute:'2-digit'}),dateText=d=>brief(day(d)),
clean=s=>s.trim().replace(/\s+/gu,' '),isolate=s=>'\u2068'+s+'\u2069',json=JSON.stringify,
ok=(s,n)=>typeof s==='string'&&s.length<=100&&clean(s)===s&&/[^\s\p{M}\p{Cf}]/u.test(s)&&
 !/[\p{Cc}\u2028-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s)&&G.letters(s).length<=n&&new TextEncoder().encode(s).length<=190,
int=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b,id=x=>int(x,1,4294967296),
list=(a,n)=>Array.isArray(a)&&a.length===n,
el=(p,tag,s)=>{let e=document.createElement(tag);e.textContent=s;p.append(e);return e},
hide=(s,x)=>$(s).hidden=!!x,write=(s,x)=>$(s).textContent=x
let sunday=/-(US|CA|MX|CO|BR|JP|KR|PH|TW|IL|IN|SA|PR)\b/i.test(lang)
try{
 let l=new Intl.Locale(lang),w=l.getWeekInfo?.()||l.weekInfo
 if(w)sunday=w.firstDay===7
}catch{}
const start=sunday?0:1
// [book, occasion, minutes or -1, day numbers, local offsets, replies, pinned day, overflow]
function valid(v){
 if(!list(v,8))return false
 let [b,s,t,d,z,r,p,o]=v
 return id(b)&&ok(s,24)&&int(t,-1,1439)&&Array.isArray(d)&&int(d.length,1,20)&&
 d.every((x,i)=>int(x,1,2932896)&&(!i||d[i-1]<x))&&list(z,d.length)&&z.every(x=>int(x,-840,840))&&
 Array.isArray(r)&&r.length<=10&&r.every(a=>list(a,4)&&id(a[0])&&int(a[1],1,1e9)&&ok(a[2],16)&&
 typeof a[3]==='string'&&a[3].length===d.length&&/^[012]+$/.test(a[3]))&&
 new Set(r.map(a=>a[0])).size===r.length&&(p===0||d.includes(p))&&int(o,0,1)&&G.write(v).length<=4096
}
function offset(d,t){
 if(t<0)return 0
 let a=day(d),x=new Date(a.getUTCFullYear(),a.getUTCMonth(),a.getUTCDate(),floor(t/60),t%60)
 return civil(x)===d&&x.getHours()*60+x.getMinutes()===t?-x.getTimezoneOffset():null
}
const instant=(v,i)=>v[3][i]*ms+(v[2]<0?0:(v[2]-v[4][i])*60000),
past=i=>v[2]<0?v[3][i]<today():instant(v,i)<=Date.now(),
localDay=i=>v[2]<0?v[3][i]:civil(new Date(instant(v,i))),
zone=z=>'UTC'+(z<0?'−':'+')+new Date(Math.abs(z)*60000).toISOString().slice(11,16),
time=v=>v[2]<0?'a cualquier hora':clock(v[2]*60000),
here=(v,i,short=false)=>{
 let x=new Date(instant(v,i)),d=civil(x)
 if(v[2]<0||-x.getTimezoneOffset()===v[4][i])return ''
 let delta=d-v[3][i],s=clock((x.getHours()*60+x.getMinutes())*60000)
 if(!delta)return s
 if(short&&Math.abs(delta)===1)return s+(delta>0?' del día siguiente':' del día anterior')
 return long(day(d))+' · '+s
}
function bookTime(a,i){
 return time(a)+(a[2]<0||!here(a,i)?'':' · '+zone(a[4][i]))
}
function both(i){
 let h=here(v,i)
 return h?'en la agenda · '+bookTime(v,i)+'\naquí · '+h:bookTime(v,i)
}
let v,sample,mine,owner,marks,tool,editing,drag,selected,base,picked,cursor,shift=0,
busy,file,url,ac,nap=false,pulse,common='',failed=false,yearShown=false
const memory=new Map,key=()=> 'when:'+v[0],host=()=>key()+':host',me=()=>key()+':me',
get=k=>{if(memory.has(k))return memory.get(k);try{return JSON.parse(localStorage.getItem(k))}catch{return null}},
put=(k,x)=>{try{localStorage.setItem(k,json(x));memory.delete(k)}catch{failed=true;memory.set(k,x)}},
my=()=>v[5].find(a=>a[0]===mine),
shareURL=()=>location.origin+'/es/when/you/#'+G.write(v)
function merge(a,b){
 if(!valid(b)||json(a.slice(0,5))!==json(b.slice(0,5)))return a
 if(a[6]||b[6])return !b[6]||a[6]&&json(a)>=json(b)?a:b
 let m=new Map
 for(let p of [...a[5],...b[5]]){
  let q=m.get(p[0])
  if(!q||p[1]>q[1]||p[1]===q[1]&&json(p)>json(q))m.set(p[0],p)
 }
 let u=a.slice()
 u[5]=[...m.values()].sort((x,y)=>x[0]-y[0])
 u[7]=+(a[7]||b[7])
 if(!valid(u)){
  let keep=b[5].length>=a[5].length?b:a
  return [...keep.slice(0,7),1]
 }
 return u
}
function remember(){
 if(sample)return
 v=merge(v,get(key()))
 put(key(),v)
 try{history.replaceState(null,'','#'+G.write(v))}catch{}
 warn.textContent=[failed?'deja esta pestaña abierta. este navegador no puede guardar la agenda.':'',
 v[7]?'no cupieron todas las respuestas. guarda los dos enlaces. revisa en el chat los nombres y las respuestas que falten.':''].filter(Boolean).join(' ')
}
$('#combine').onclick=()=>{
 if(sample||busy||editing||v[6])return
 let field=$('#other'),before=location.href,a
 try{
  let h=new URL(field.value.trim()).hash
  if(!h||h.length>4097)throw 0
  try{history.replaceState(null,'',h);a=G.read()}
  finally{history.replaceState(null,'',before)}
  if(!valid(a)||json(v.slice(0,5))!==json(a.slice(0,5)))throw 0
 }catch{return write('#notice','prueba con un enlace de respuesta completo de esta misma agenda.')}
 let next=merge(a,v)
 if(json(next)===json(v))return write('#notice',v[7]?'revisa los nombres. guarda los dos enlaces.':'ese enlace no trae nada nuevo.')
 field.value='';v=next;remember();view();topPage()
 if(!v[6]&&!v[7])warn.textContent+=' ya junté las respuestas. pasa este enlace.'
}
function refresh(){
 if(sample||nap||busy||D.open||Q.open||editing)return
 let who=get(me()),a=merge(v,get(key()))
 if(id(who)&&who!==mine){mine=who;v=a;remember();view();return}
 if(json(a)!==json(v)){v=a;remember();view();if(v[6])write('#hint','la agenda está cerrada.');else if(!v[7])warn.textContent+=' ya junté las respuestas. pasa este enlace.'}
}
function sampleBook(){
 let d=seq(today()+1,8)
 return [1,'empanadas',1140,d,d.map(x=>offset(x,1140)??0),
 [[1,1,'jo','10102011'],[2,1,'sam','01012010'],[3,1,'mo','11002101'],[4,1,'lee','00110200']],0,0]
}
function boot(){
 busy?.abort()
 for(let q of [Q,D])if(q.open)q.close()
 warn.textContent='';sample=true;owner=false;mine=0;failed=false
 if(location.hash||location.pathname.includes('/you'))try{
  let a=G.read()
  if(!valid(a))throw 0
  v=a;sample=false;owner=get(host())===true;mine=get(me());if(!id(mine))mine=0;remember()
  if(json(v)!==json(a)&&!v[6]&&!v[7])warn.textContent+=' ya junté las respuestas. pasa este enlace.'
 }catch{warn.textContent="falta parte del enlace. aquí tienes un ejemplo."}
 if(sample)v=sampleBook()
 view()
}
function stats(a=v){
 let people=a[5]
 return a[3].map((d,i)=>{
  let no=people.filter(p=>p[3][i]==1),love=people.filter(p=>p[3][i]==2)
  return {d,i,no,love,n:people.length-no.length}
 })
}
const rank=(a,b)=>b.n-a.n||b.love.length-a.love.length||a.d-b.d,
same=s=>s.normalize('NFKC').replace(/\p{Cf}/gu,'').toLowerCase(),
person=x=>{
 let group=v[5].filter(p=>same(p[2])===same(x[2])).sort((a,b)=>a[0]-b[0])
 return isolate(x[2])+(group.length>1?' ('+num(group.indexOf(x)+1)+')':'')
},
names=a=>a.map(person).join(', '),
works=()=>!v[7]&&v[5].length>=2&&stats().some(x=>!past(x.i)&&!x.no.length)
let looking=false,stamp
const quick=()=>!sample&&!owner&&!my()&&v[5].length<10&&!looking,
changes=()=>json([today(),v[3].map((_,i)=>[past(i),here(v,i)])])
function clear(){
 file=null;I.textContent=L.value='';L.hidden=true;F.textContent='en video'
}
function view(){
 editing=false;drag=null;clear()
 $('#invite small')?.remove();looking=false;stamp=changes()
 hide('#signature',1);write('#read','')
 let [,s,,days,,r,p]=v,l=r.length,a=stats(),open=a.filter(x=>!past(x.i)),
 good=open.filter(x=>!x.no.length),best=open.slice().sort(rank)[0],
 fixed=!!p,idx=days.indexOf(p),slip=$('#slip'),full=l===10&&!my()
 yearShown=day(days[0]).getUTCFullYear()!==day(days[days.length-1]).getUTCFullYear()
 B.className=fixed?'final':''
 write('#title',s);write('#time',time(v))
 if(!fixed&&(yearShown||numYear(days[0])!==numYear(today())))el($('#time'),'small',numYear(days[0])+(yearShown?' – '+numYear(days[days.length-1]):''))
 let local=days.map((_,i)=>here(v,i,true))
 common=fixed?here(v,idx):local.every(q=>q===local[0])?local[0]:''
 if(common){
  $('#time').firstChild.textContent='en la agenda · '+(fixed?bookTime(v,idx):time(v))
  el($('#time'),'small','aquí · '+common)
 }else if(!fixed&&local.some(Boolean))$('#time').prepend('en la agenda · ')
 else if(fixed)write('#time',bookTime(v,idx))
 hide('#slip',!fixed);hide('#reply',1);hide('#cancel',1);hide('#ics',!fixed)
 hide('#share',sample||!fixed&&!best);hide('#pencil',fixed||full||!best)
 hide('#look',fixed||!best||!quick());write('#look','ver quién puede ir')
 hide('#rescue',sample||fixed);write('#notice','')
 hide('#again',sample||fixed||good.length)
 write('#again','otras dos semanas')
 hide('#dates',fixed);hide('#key',fixed)
 hide('#new',false);write('#new',sample?'nueva agenda':'otra agenda')
 $(!sample&&!my()?'#invite':'#bottom').prepend(A)
 A.textContent=sample?'nueva agenda':my()?'cambiar mis días':'marcar mis días'
 write('#help',sample?'un ejemplo. toca un día para ver quién puede ir.':fixed?'fija este enlace en el chat.':
 failed?'deja esta pestaña abierta y pega abajo cada respuesta. pasa el enlace más reciente.':
 'abre aquí cada respuesta y pasa el enlace que las reúne. para elegir el día, usa el navegador donde abriste la agenda.')
 if(url){let old=url;url=null;setTimeout(()=>URL.revokeObjectURL(old),60000)}
 if(fixed){
  slip.replaceChildren()
  let x=day(p)
  el(slip,'div',fmt({weekday:'long'})(x));el(slip,'b',num(x.getUTCDate()))
  el(slip,'div',fmt({month:'long',year:'numeric'})(x))
  let yes=r.filter(x=>x[3][idx]!=='1')
  if(yes.length)el(slip,'p','pueden ir · '+names(yes))
  if(a[idx].no.length)el(slip,'p','vamos a extrañar a '+names(a[idx].no)+'.')
  dayCheck()
  write('#hint','');calendar();return
 }
 Y.textContent=!best?'esas fechas ya pasaron. el lápiz sigue en servicio.':
 v[7]?'no me caben todas las respuestas. revisa la lista, por favor.':
 !l?'le saqué punta al lápiz por los dos lados. ¿qué día te viene bien?':
 !good.length?'no hay un día en común. por eso guardo dos semanas de repuesto.':
 l===1?'una respuesta. dejo la agenda abierta.':
 good.length===1?'el '+dateText(best.d)+' es el único día en que coinciden por ahora. un círculo. a pulso.':
 good.length===open.length?'por ahora les viene bien cualquier día. y yo que le saqué punta al lápiz.':
 num(good.length)+' días en común por ahora. ya los marqué con círculos.'
 write('#hint',!best?'abre otra agenda con fechas nuevas.':
 sample?'toca un día para ver quién puede ir.':
 full?'diez respuestas. revisa en el chat si hay más.':
 owner?'toca un día para ver los nombres y elegirlo.':
 my()?'toca un día para ver los nombres.':'deja en blanco los días que puedas ir. pon tu nombre al final.')
 if(best&&!good.length)$('#hint').prepend(best.n?'el '+dateText(best.d)+' es cuando más gente puede ir. extrañaríamos a '+names(best.no)+'. ':'prueba con otras dos semanas. ')
 if(quick()&&best)el($('#invite'),'small','toca un día para tacharlo.')
 write('#key',!l?'aún no hay respuestas':num(l)+(l===1?' respuesta':' respuestas')+' · '+names(r)+(my()?' · tú: '+person(my()):''))
 cells()
}
function cells(){
 T.replaceChildren();T.className=editing?'mark':''
 let a=stats(),n=v[5].length
 a.forEach(x=>{
  let b=el(T,'button',''),d=day(x.d)
  b.type='button';b.dataset.i=x.i
  el(b,'span',dow(d));el(b,'b',num(d.getUTCDate()));el(b,'span',mon(d)+(yearShown?' '+year(d):''))
  el(b,'em','')
  if(!common&&here(v,x.i))el(b,'small','aquí · '+here(v,x.i,true))
  b.onclick=()=>{
   if(busy||past(x.i))return dayCheck()
   if(!editing){
    if(!quick())return inspect(x)
    edit(x.i)
   }
   mark(x.i)
  }
  decorate(b,x,n)
 })
}
function decorate(b,x,n){
 let {i,d,love}=x,m=editing?marks[i]:0,all=n>=2&&x.n===n
 b.className=editing?['','no','love'][m]:all?'all':n&&!x.n?'no':''
 b.querySelector('em').textContent=editing?['·','×','○'][m]:n?num(x.n)+'/'+num(n)+(love.length?' ♡':''):'–'
 let s=editing?['sí puedo','no puedo','favorito'][m]:!n?'sin respuestas':num(x.n)+' de '+num(n)+(x.n===1?' puede ir. ':' pueden ir. ')+num(love.length)+(love.length===1?' lo prefiere.':' lo prefieren.')
 b.disabled=past(i)
 if(!editing&&v[7]&&b.className==='all')b.className=''
 if(b.disabled){b.className='';s=b.querySelector('em').textContent='pasó'}
 b.setAttribute('aria-label',[long(day(d)),both(i),s,!editing&&!b.disabled&&quick()?'tachar':''].filter(Boolean).join('. '))
}
$('#look').onclick=()=>{
 $('#invite small')?.remove();looking=true;hide('#look',1);write('#pencil','marcar mis días')
 write('#hint','toca un día para ver los nombres.');cells()
 T.querySelector('button:enabled')?.focus()
}
function inspect(x){
 selected=x.i
 write('#date',long(day(x.d)));write('#clock',both(x.i))
 let out=$('#names');out.replaceChildren()
 if(!v[5].length)el(out,'p','aún no hay respuestas.')
 for(let [s,a] of [['pueden ir',v[5].filter(p=>!x.no.includes(p))],['lo prefieren',x.love],['extrañaríamos a',x.no]]){
  if(a.length)el(out,'p',s+' · '+names(a))
 }
 hide('#pin',!owner||sample)
 if(owner)el(out,'small','así queda la página definitiva. revisa que no falte nadie por responder.')
 if(!owner&&!sample){
  let more=el(out,'details','')
  el(more,'summary','¿ya no tienes el navegador original?')
  el(more,'p','primero abre el enlace más reciente donde empezaste. si ya no puedes, pónganse de acuerdo en el chat, revisa los nombres y manda otra página definitiva. la agenda anterior queda aparte.')
  el(more,'button','elegir este día en otra copia').onclick=()=>pin(true)
 }
 Q.showModal();Q.scrollTop=0
}
$('#close').onclick=()=>Q.close()
Q.onclose=()=>setTimeout(refresh,0)
$('#pin').onclick=()=>pin(false)
function pin(copy){
 let a=merge(v,get(key()))
 Q.close()
 if(json(v)!==json(a)){v=a;remember();view();warn.textContent='la agenda cambió. échale otro vistazo.';return}
 if(sample||v[6]||!owner&&!copy)return
 if(past(selected)){view();warn.textContent='ya pasó esa hora. elige otro día.';return}
 if(copy){
  let n
  do{n=rand()}while(n===v[0]||get('when:'+n))
  v=[n,...v.slice(1)];owner=true;put(host(),true)
 }
 v[6]=v[3][selected];remember();view();B.classList.add('tear');sound('tear');topPage()
}
function celebrate(){
 sound('bell')
}
function topPage(){$('#title').focus({preventScroll:true});scrollTo(0,0)}
function choose(i){
 tool=i
 for(let j of [1,2])$(j===1?'#cross':'#circle').setAttribute('aria-pressed',String(j===i))
}
$('#cross').onclick=()=>choose(1)
$('#circle').onclick=()=>choose(2)
function edit(first){
 let y=first==null?0:T.children[first].getBoundingClientRect().top
 $('#bottom').prepend(A)
 editing=true;clear();base=my()
 marks=base?[...base[3]].map(Number):v[3].map(()=>0)
 N.setCustomValidity('');N.value=base?.[2]||'';choose(1)
 marks=marks.map((m,i)=>m===2&&(past(i)||i!==marks.findIndex((x,j)=>x===2&&!past(j)))?0:m)
 $('#invite small')?.remove();hide('#signature',0)
 for(let k of ['#share','#again','#key','#new','#rescue','#look'])hide(k,1)
 hide('#reply',0);hide('#cancel',0);A.textContent='anótame'
 write('#hint','');write('#help','si puedes ir, deja el día en blanco. no hace falta explicar nada.')
 Y.textContent='en blanco es un sí. mi lápiz tiene borrador.'
 cells()
 if(first==null){
  $('#cross').focus({preventScroll:true});$('#reply').scrollIntoView({block:'start'})
 }else{
  let b=T.children[first]
  b.focus({preventScroll:true});scrollBy(0,b.getBoundingClientRect().top-y)
 }
}
function fitName(){
 if(document.activeElement!==N||window.visualViewport?.scale>1.05)return
 let vp=window.visualViewport,r=N.getBoundingClientRect(),y=vp?.offsetTop||0,h=vp?.height||innerHeight
 if(r.top<y+8||r.bottom>y+h-8)scrollBy(0,r.top-y-(h-r.height)/2)
}
window.visualViewport?.addEventListener('resize',fitName)
addEventListener('resize',fitName)
N.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();A.click()}}
function mark(i,set=marks[i]===tool?0:tool){
 if(past(i))return
 let old=marks.indexOf(2)
 if(set===2&&old>=0){marks[old]=0;decorate(T.children[old],stats()[old],v[5].length)}
 marks[i]=set;decorate(T.children[i],stats()[i],v[5].length)
 write('#read',T.children[i].getAttribute('aria-label'))
 let rest=marks.filter((_,j)=>!past(j))
 write('#hint',rest.every(x=>x===1)?'¿ningún día? me parece una respuesta perfecta.':'')
 if(!drag)sound('pencil')
}
T.onpointerdown=e=>{
 if(!editing||!e.isPrimary||e.button||drag)return
 let b=e.target.closest('button')
 if(!b||b.disabled||tool!==1)return
 drag={id:e.pointerId,i:+b.dataset.i,x:e.clientX,y:e.clientY}
}
T.onpointermove=e=>{
 let s=drag
 if(!s||s.id!==e.pointerId)return
 let dx=e.clientX-s.x,dy=e.clientY-s.y,n=Math.ceil(Math.hypot(dx,dy)/12)
 if(!s.old){
  if(Math.abs(dx)<9||Math.abs(dx)<Math.abs(dy))return
  try{T.setPointerCapture(e.pointerId)}catch{drag=null;return}
  s.old=marks.slice();s.seen=new Set([s.i]);s.value=marks[s.i]===1?0:1
  mark(s.i,s.value)
 }
 for(let k=1;k<=n;k++){
  let b=document.elementFromPoint(s.x+dx*k/n,s.y+dy*k/n)?.closest('#dates button')
  if(!b)continue
  let i=+b.dataset.i
  if(!s.seen.has(i)){s.seen.add(i);mark(i,s.value)}
 }
 s.x=e.clientX;s.y=e.clientY
}
function cancelDrag(){
 if(!drag)return
 let old=drag.old;drag=null
 if(old){marks=old;cells();write('#hint','');write('#read','borré la última marca.')}
}
T.onpointerup=T.onpointercancel=T.onlostpointercapture=e=>{
 if(e.pointerId!==drag?.id||e.type==='lostpointercapture'&&e.target!==T)return
 if(e.type!=='pointerup')return cancelDrag()
 let stroke=drag.old;drag=null
 if(stroke)sound('pencil')
}
$('#cancel').onclick=()=>{view();refresh()}
A.onclick=()=>{
 if(sample)return make()
 if(!editing)return edit()
 let name=clean(N.value)
 if(!ok(name,16))return invalid(N,'#hint','un nombre de hasta 16 letras.')
 let a=merge(v,get(key()))
 if(a[6]||!base&&a[5].length===10){v=a;remember();view();warn.textContent=a[6]?'mientras escribías, ya eligieron el día.':'se llenó la agenda mientras escribías.';topPage();return}
 if(v[3].every((_,i)=>past(i))){view();topPage();return}
 let latest=a[5].find(x=>x[0]===mine)
 if(json(latest)!==json(base)||id(get(me()))&&get(me())!==mine){
  v=a;mine=get(me());remember();view();warn.textContent='tu respuesta cambió en otra pestaña. revísala antes de editarla.';topPage();return
 }
 if(a[5].some(x=>x[0]!==mine&&same(x[2])===same(name)))return invalid(N,'#hint','ese nombre ya está en la agenda. ¿le pones una inicial?')
 if(!id(mine))do{mine=rand()}while(a[5].some(x=>x[0]===mine))
 let rev=latest?.[1]||0
 let p=[mine,rev+1,name,marks.join('')],b=a.slice()
 b[5]=a[5].filter(x=>x[0]!==mine).concat([p])
 if(!valid(b))return write('#hint','un nombre más corto, por favor.')
 v=b;put(me(),mine);remember();view();topPage()
 if(my())$('#hint').prepend('tus días ya están en esta copia. manda el enlace de vuelta al chat. ')
 if(works())celebrate()
}
function invalid(field,out,s){
 write(out,s);field.setCustomValidity(s);field.focus();field.reportValidity()
}
for(let field of [W,N])field.oninput=()=>field.setCustomValidity('')
// Booking dates are civil days. Only the calendar export needs an instant.
function make(next=false){
 shift=next?max(today()+1,v[3][v[3].length-1]+1):0
 W.value=next?v[1]:''
 H.value=next?(v[2]<0||here(v,v[3].length-1)?'':new Date(v[2]*60000).toISOString().slice(11,16)):'19:00'
 W.setCustomValidity('')
 R.selectedIndex=1;picked=new Set;cursor=month(shift||today())
 range();D.showModal();D.scrollTop=0
}
$('#new').onclick=()=>make()
$('#again').onclick=()=>make(true)
$('#back').onclick=()=>D.close()
D.onclose=()=>setTimeout(refresh,0)
function choices(){
 let t=today(),m=R.selectedIndex
 let first=t
 if(H.value){
  let [h,m]=H.value.split(':').map(Number),u=h*60+m,z=offset(t,u)
  if(z!==null&&t*ms+(u-z)*60000<=Date.now())t++
 }
 if(!m)return seq(t,7-(wd(first)-start+7)%7-(t-first))
 if(m===1)return seq(max(t,shift),14)
 if(m===2){
  let end=min(month(t,3),month(t,2)+day(t).getUTCDate()-1)
  return seq(t,end-t).filter(d=>wd(d)%6===0)
 }
 return [...picked].sort((a,b)=>a-b)
}
function range(){
 hide('#picker',R.selectedIndex!==3)
 if(R.selectedIndex===3){
  let grid=$('#grid');grid.replaceChildren()
  write('#month',ym(day(cursor)))
  $('#prev').disabled=cursor<=month(today())
  $('#next').disabled=month(cursor,1)>2932896
  let offset=(wd(cursor)-start+7)%7
  for(let j=0;j<7;j++)el(grid,'span',fmt({weekday:'narrow'})(day(3+start+j)))
  for(let d=cursor;d<month(cursor,1);d++){
   let b=el(grid,'button',num(day(d).getUTCDate()))
   if(cursor===d)b.style.gridColumnStart=offset+1
   b.disabled=d<today()
   b.setAttribute('aria-label',long(day(d)))
   b.setAttribute('aria-pressed',picked.has(d))
   b.onclick=()=>{
    if(picked.has(d))picked.delete(d)
    else if(picked.size<14)picked.add(d)
    else return write('#chosen','hasta 14 días. vuelve a tocar un día para quitarlo.')
    b.setAttribute('aria-pressed',picked.has(d));count()
   }
  }
 }
 count()
}
function count(){
 let a=choices()
 write('#chosen',a.length?num(a.length)+(a.length===1?' día · ':' días · ')+dateText(a[0])+(a.length>1?' – '+dateText(a[a.length-1]):''):R.selectedIndex===0?'ya no queda tiempo esta semana. prueba con las dos que siguen.':'toca los días que quieras proponer.')
}
H.oninput=count
R.onchange=()=>{shift=0;range()}
$('#prev').onclick=()=>{cursor=month(cursor,-1);range()}
$('#next').onclick=()=>{cursor=month(cursor,1);range()}
$('#clear').onclick=()=>{picked.clear();range()}
$('#open').onclick=()=>{
 let title=clean(W.value),d=choices(),[h,m]=H.value.split(':').map(Number),t=H.value?h*60+m:-1
 if(!ok(title,24))return invalid(W,'#chosen','¿para qué? hasta 24 letras.')
 if(!d.length||d[0]<today())return write('#chosen','elige al menos un día a partir de hoy.')
 let z=d.map(x=>offset(x,t)),i=z.indexOf(null)
 if(i>=0)return write('#chosen',dateText(d[i])+' · esa hora no existe por el cambio de horario. prueba con otra.')
 if(!H.validity.valid)return write('#chosen','revisa la hora o déjala en blanco.')
 if(t>=0&&d[0]*ms+(t-z[0])*60000<=Date.now())return write('#chosen','esa hora ya pasó. elige otra más tarde o quita el día de hoy.')
 let a=[rand(),title,t,d,z,[],0,0]
 if(!valid(a))return write('#chosen','revisa las fechas y la hora.')
 D.close();v=a;sample=false;mine=0;owner=true;failed=false
 put(host(),true);remember();view();sound('bell');topPage()
 write('#hint','marca tus días o pasa primero la agenda. vuelve a este navegador para elegir el día.')
}
G.fit(D);G.fit(Q)
$('#send').onclick=()=>{
 refresh()
 G.send(shareURL(),{info:I,box:L})
}
function calendar(){
 let i=v[3].indexOf(v[6]),t=instant(v,i),all=v[2]<0,
 stamp=x=>new Date(x).toISOString().replace(/[-:]/g,'').slice(0,15)+'Z',
 dt=x=>all?';VALUE=DATE:'+stamp(x).slice(0,8):':'+stamp(x),
 escape=s=>s.replace(/[\\;,]/g,'\\$&'),enc=new TextEncoder()
 function fold(s){
  let r='',n=0
  for(let ch of s){
   let len=enc.encode(ch).length
   if(n+len>75){r+='\r\n ';n=1}
   n+=len;r+=ch
  }
  return r
 }
 let rows=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//pointcast//when//ES','BEGIN:VEVENT',
 'UID:when-'+v[0]+'@pointcast.xyz','DTSTAMP:'+stamp(Date.now()),'DTSTART'+dt(t),
 ...(all?['DTEND'+dt(t+ms)]:[]),'SUMMARY:'+escape(v[1]),'DESCRIPTION:'+escape(names(v[5].filter(x=>x[3][i]!=='1'))),
 'END:VEVENT','END:VCALENDAR','']
 let link=$('#ics'),help=()=>write('#hint','si no se abre nada, mira en descargas. también puedes abrir esta página en safari o chrome y volver a intentarlo.')
 let blob=new Blob([rows.map(fold).join('\r\n')],{type:'text/calendar;charset=utf-8'})
 link.onclick=help;link.removeAttribute('href')
 try{url=URL.createObjectURL(blob);link.href=url}
 catch{link.hidden=true;help()}
 try{
  let files=[new File([blob],'when.ics',{type:'text/calendar'})]
  if(navigator.canShare?.({files})){
   let b=el(slip,'button','compartir archivo');b.className='gold'
   b.onclick=async()=>{help();try{await navigator.share({files})}catch{}}
  }
 }catch{}
}
// The morning shift. Four hundred drawing units across the desk.
let c
const ink='#192f31',iv='#fff1cb',gold='#edb559',red='#b73825',teal='#17514e',wood='#783d28'
function at(x,y,r=0,s=1,h=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,h)}
function end(){c.restore()}
function rect(f,x,y,w,h){c.fillStyle=f;c.fillRect(x,y,w,h)}
function o(f,x,y,w,h=w,a=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,a,0,7);c.fill()}
function path(f,d,w){
 let p=new Path2D('M'+d)
 if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(p)}
 else{c.fillStyle=f;c.fill(p)}
}
function grad(a,b,...colors){
 let g=c.createLinearGradient(0,a,0,b)
 colors.forEach((x,i)=>g.addColorStop(i/(colors.length-1),x));return g
}
function text(s,x,y,h,w,f=ink,serif=false){
 c.fillStyle=f;c.textAlign='center';c.direction=G.way(s)
 c.font=serif?'italic '+h+'px Georgia,serif':'500 '+h+'px Jost,system-ui,sans-serif'
 c.fillText(s,x,y,w)
}
function gleam(x,y,r){at(x,y,0,r);path('#fffce0','0 -1Q.04 0 .82 0Q0 .07 0 1Q-.06 0 -.85 0Q0 -.07 0 -1');end()}
function pencil(x,y,a,s,f){
 at(x,y,a,s)
 path('#47271466','0 3L14 -2H108V8H14Z')
 rect('#8e3922',13,-5,87,10);rect(f,13,-4,87,6);rect(iv,13,-4,85,1.3)
 path('#ffdb99','0 0L14 -5V5Z');path(ink,'0 0L5 -2V2Z')
 rect('#c65644',96,-5,13,10);rect('#a7773d',94,-5,8,10);rect('#ffe9ab',95,-4,6,5)
 end()
}
function lobby(t,writing=false){
 rect(wood,0,0,400,192)
 // Letter rack, envelopes, brass room keys.
 for(let i=0;i<6;i++)for(let j=0;j<5;j++){
  at(34*i,5+31*j)
  rect('#411f1c',2,1,32,30);rect(grad(3,25,'#2e1f1c','#804128'),5,4,28,23)
  if((i*7+j*3)%5<3){
   at(18,21,sin(i+j)*.19)
   rect(j%2?'#e8b773':'#f7db9e',-12,-8,24,15);path('#b77b41','-12 -7L0 1L12 -7',.8);o(red,0,0,1.8);end()
  }
  rect('#a26238',1,24,34,7);rect('#e1984e',1,24,34,1)
  rect('#6f3829',10,25,16,6);rect('#ecb962',11,25,14,5)
  text(String(501-100*j+i),18,29,4.8,12)
  if((i*3+j)%7===2){
   o(gold,18,32,3);o(wood,18,32,1.6);rect(gold,17,34,2,9);rect(gold,18,40,3,2)
  }
  end()
 }
 rect('#491e17',203,0,197,163)
 for(let i=0;i<5;i++)rect(i%2?'#7e3824':'#b96f37',207+6*i,0,4,159)
 // A revolving door, a street and a striped awning beyond the glass.
 o('#c0803c',320,90,81,90);o('#452b21',320,90,77,86)
 o(grad(10,95,'#82b3a5','#ffedaa'),320,90,70,78)
 rect(grad(60,156,'#ffedab','#ffbd68'),250,70,140,86)
 for(let i=0;i<9;i++){
  let y=54+i*17%27,x=250+15*i
  rect(i%2?'#c59055':'#e5ac70',x,y,15,67)
  for(let k=0;k<4;k++)rect('#885648',x+4+6*(k%2),y+6+13*floor(k/2),3,8)
  rect(i%2?iv:'#c65a35',x,104,15,9)
  o(i%2?iv:'#c65a35',x+7.5,113,7.5,4)
 }
 path('#ffe5a394','250 126H389V152H250Z')
 for(let i=-3;i<=3;i++)path('#b17a3c','320 66L'+(320+68*sin(i*.37))+' '+(68-54*cos(i*.37)),2)
 path('#704128','250 66H389M320 44V153M287 67V146L320 153L365 141V66',5)
 path('#ffe1a2','250 64H389M320 45V150M286 67V146L320 151L365 140V66',1.6)
 path('#35696170','289 68H318V149L289 144Z')
 path('#fff5cb99','335 68H351L323 117V92Z')
 path('#e6a947','239 154H400V165H239Z')
 for(let j=0;j<14;j++){
  at(382,151,-1.23+j*.16,.55+.44*absin(j))
  path([teal,'#34674d','#87954c'][j%3],'0 0Q-28 -55 2 -82Q10 -47 0 0')
  path('#e2bb6755','0 0Q-9 -47 2 -81',1.5);end()
 }
 rect('#c56931',358,137,42,23);rect(gold,355,136,45,5)
 path('#ffeda338','294 8H390L222 186H102Z')
 for(let i=0;i<26;i++)o('#fff6c2b0',245+137*absin(57*i),i*37%148+2*cos(i+t),.5+i%2*.45)
 // The concierge.
 at(202,110)
 path(ink,'-70 59Q-72 -4 -12 -9Q65 -25 83 58Z')
 path(teal,'-64 55Q-62 0 -9 -5Q68 -19 76 58Z')
 path('#123939','-20 -3L-42 13L-27 18L-40 25L-5 59H28L57 15L39 12L48 2Z')
 path(iv,'-22 -6L4 57L34 -10Z')
 for(let j of [24,35,46])o(ink,5,j,2.2)
 o(gold,50,31,13,6,-.26);o('#fff0c0',50,30,10,3,-.26)
 path('#babb96','10 12Q45 -27 14 -52L-19 -47Q4 -21 -10 9Z')
 path('#fff4d7','-10 9Q1 -18 -25 -44L16 -42Q31 -17 9 10Z')
 path('#8e291f','4 10Q-32 -14 -22 22L4 13Q33 32 32 -3Q23 -7 4 10')
 path('#e54825','2 10L-22 0L-16 13L2 11L28 3L24 15Z');o(red,4,11,7,6);o('#f77237',3,8,5,3)
 at(-6,-51,.025*sin(2*t))
 if(!writing)pencil(20,18,-.91,.7,'#ffbf32')
 path('#e7c786','20 2Q45 14 53 3L39 1L56 -3L38 -16Z')
 o('#dfcba2',1,1,42,38);o('#fff6d9',-2,-3,40,36)
 path('#fff6d9','16 6L50 6L34 -2L52 -6L27 -20Z')
 // Cap, eyebrows and the two little lenses at the end of the bill.
 at(-4,-30,-.14)
 path(ink,'-31 12L-33 -10Q-3 -27 32 -12L33 9Z')
 path(teal,'-29 6L-29 -9Q-1 -22 30 -11V7Z')
 path(gold,'-30 -9Q-6 -22 30 -11M-31 4Q-1 -4 32 3',2)
 o(gold,0,-7,5);o(ink,0,-7,3);gleam(0,-7,3)
 path('#152525','-32 7Q-69 20 -38 19L27 8Q-5 1 -32 7');end()
 for(let k of [-1,1]){
  let x=k*15-14
  path(ink,(x-7)+' -9q6 -5 13 -2',2)
  o(ink,x,0,3.7,cos(1.7*t)<-.987?1:5.4)
  if(cos(1.7*t)>=-.987)o('white',x-1,-2,1.25)
 }
 o('#f5a06c',16,11,8,4,.08)
 path('#9c321f','-16 5Q-65 7 -119 54Q-66 43 -8 18Z')
 path('#f06c2c','-16 4Q-63 9 -119 54Q-64 34 -11 13Z')
 path('#ffbc51','-19 6Q-61 12 -105 45Q-56 19 -19 11Z')
 path('#732e1e','-119 54L-13 14',1.5)
 path(ink,'-29 8H0L33 -1',1.6)
 for(let x of [-30,1]){
  o('#b3e8ce55',x,11,12);o('#fff9cc',x-6,8,1.3,4,.4)
  c.strokeStyle=ink;c.lineWidth=2;c.beginPath();c.arc(x,11,12,0,PI*2);c.stroke()
 }
 end();end()
 rect(grad(155,192,'#ab5d31','#632e22','#311f1b'),0,155,400,37)
 rect(gold,0,155,400,2);rect('#e2a353',0,184,400,2)
 path('#ffc56e80','276 155H372L346 182H213Z')
 for(let k of [-1,1]){
  at(204+k*58,158,k*.12)
  o(ink,0,0,24,10)
  for(let j=-1;j<=1;j++)o('#fff2d3',j*10,2,7,9-j*j*2,-k*.28)
  end()
 }
 at(59,162)
 o('#26152599',4,9,42,8);o(ink,0,6,38,8);o(gold,0,3,36,7);o(wood,0,1,32,5)
 rect('#ad6f2f',-2,-34,4,11);o('#ffcd62',0,-34,8,3)
 path(grad(-27,5,'#c87c30','#ffda67','#a35320','#ffcb61'),'-30 1Q-28 -28 0 -27Q26 -27 30 1Q1 8 -30 1')
 o('#ffefa4',-11,-19,9,3,-.5);gleam(-18,-18,6+2*sin(t*2));end()
 at(328,165,-.04)
 rect('#462821',-38,-10,77,19);rect('#fbd077',-36,-9,72,15);rect(wood,-34,-7,68,11)
 text('RECEPCIÓN',0,1,8,62,iv);end()
}
function absin(n){return Math.abs(sin(n))}
function paint(t=.4){
 if(nap||busy)return
 c=C.getContext('2d');at(0,0,0,3);c.lineJoin=c.lineCap='round';lobby(t);end()
}
function animate(){
 clearTimeout(pulse)
 if(nap||busy)return
 if(!calm.matches&&!D.open&&!Q.open&&C.getBoundingClientRect().bottom>0)paint(performance.now()/1000)
 if(!calm.matches)pulse=setTimeout(animate,170)
}
// A little pencil, the desk bell, the boards of the book and the perforation.
function noise(ctx,k,when){
 let r=ctx.sampleRate,d={bell:1.3,pencil:.17,bang:.65,tear:.48}[k],
 b=ctx.createBuffer(1,floor(r*d),r),x=b.getChannelData(0),a=0
 for(let i=0;i<x.length;i++){
  let t=i/r,u=t/d,m=Math.random()*2-1
  a+=.17*(m-a)
  let f=n=>sin(2*PI*n*t)
  x[i]=K(800*t)*K(25*(1-u))*(k==='bell'?(.18*f(1040)+.10*f(2091)+.06*f(2577))*Math.exp(-4*t):
   k==='bang'?(.24*f(118)+.11*f(67)+.4*a)*Math.exp(-10*t)+.12*m*Math.exp(-60*t):
   k==='tear'?(.26*a+.065*m)*(.66+.34*f(37))*sin(PI*u):
   .047*(m-a)*sin(PI*u)*(.8+.2*f(77)))
 }
 for(let i=0;i<x.length;i++)x[i]=.82*x[i]
 let s=ctx.createBufferSource();s.buffer=b;s.connect(ctx.destination);s.start(when)
}
function sound(k){
 try{
  if(!ac||['interrupted','closed'].includes(ac.state)){
   G.close(ac);ac=new (window.AudioContext||window.webkitAudioContext)()
  }
  let ctx=ac,when=performance.now()
  let play=()=>{
   if(ctx===ac&&!nap&&ctx.state==='running'&&performance.now()-when<500)noise(ctx,k,ctx.currentTime)
  }
  if(ctx.state==='running')play()
  else ctx.resume().then(play).catch(()=>{})
 }catch{}
}
function frame(ctx,t,a,days,d){
 c=ctx;at(0,0,0,c.canvas.width/400);c.lineCap=c.lineJoin='round'
 rect(wood,0,0,400,500);lobby(t,t>1.35&&t<8.55)
 rect(grad(185,500,'#65301f','#aa6036','#46211e'),0,186,400,314)
 for(let j=0;j<55;j++)rect('#ffce6a29',j*53%310,191+j*39%310,124,1)
 at(200,333,-.024)
 rect('#2e1616aa',-177,-140,368,307);rect('#58261f',-184,-146,368,307)
 rect('#deae6e',-175,-139,351,293);rect(grad(-140,151,'#ffefc4','#fff8e5','#f8e1b3'),-176,-141,351,290)
 rect('#af6a3b',-140,-91,280,1)
 text(a[1],0,-104,28,294,ink,true)
 let left=E((t-8.35)/.9)
 if(left<1){
  at(0,0);c.globalAlpha=1-left
  for(let i=0;i<7;i++){
   let y=-68+i*31,x=day(days[i])
   rect('#b489645e',-151,y+9,302,1)
   if(i!==6||!left)text(days[i]?brief(x):'·  ·  ·  ·  ·  ·  ·  ·  ·',0,y,18,227)
   text(num(i+1),-137,y,12,20,wood)
   if(i<6){
    let q=K((t-2.15-i*.82)/.49)
    if(q)path('#434349','-107 '+(y-1)+'l'+q*217+' '+(-10*q),2.6)
   }
  }
  end()
 }
 let ring=K((t-7.25)/.8),y=118-left*88
 if(left){
  c.globalAlpha=left
  text(d?'quedamos así.':'la agenda está abierta.',0,-51,21,300,red,true)
  text(d?bookTime(a,a[3].indexOf(d)):'abre el enlace y marca tus días.',0,112,20,302);c.globalAlpha=1
 }
 if(ring){
  c.beginPath();c.ellipse(0,y-5,128+left*22,17+left*28,-.035,-PI/2,ring*6.72-PI/2)
  c.strokeStyle=red;c.lineWidth=3;c.stroke()
 }
 if(left)text(d?long(day(d)):'¿qué día?',0,y+3*left,18+left*8,263,ink,true)
 let step=(t-2.15)/.82,j=min(5,max(0,floor(step))),u=K((t-2.15-j*.82)/.49),back=E((t-2.64-j*.82)/.33)
 if(t>1.35&&t<8.55){
  let ang=ring*6.72-PI/2,exit=E((t-8.05)/.49)*360
  let X=t>=7.25?128*cos(ang):-107+217*(u-back)+(j===5?107*back:0)
  let Y=t>=7.25?113+17*sin(ang):-69+j*31-10*u+back*(j===5?10:41)
  pencil(X+exit,Y+260*(1-E((t-1.35)/.8))+exit,-.83+.07*sin(t*8),1.35,t>=7.25?red:'#e7a323')
 }
 let q=cos(PI*E((t-.65)/1.25))
 if(q>0){
  at(-183,0,0,q,1)
  rect('#53211b',0,-146,367,300);rect('#823c26',10,-144,355,291)
  for(let i of [15,20])path(gold,i+' '+(i-146)+'H'+(365-i)+'V'+(147-i)+'H'+i+'Z',1.5)
  text('citas',183,4,36,272,iv,true)
  for(let j of [-65,62])gleam(183,j,11)
  end()
 }
 end();end()
}
const spec={width:864,height:1080,fps:30}
async function shareFile(f){
 let files=[f]
 try{if(navigator.canShare?.({files}))return await navigator.share({files})}
 catch(e){if(e.name==='AbortError')return}
 let a=document.createElement('a');a.download=f.name;a.href=URL.createObjectURL(f);a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
F.onclick=async()=>{
 if(busy)return busy.abort()
 refresh()
 if(file)return shareFile(file)
 if(sample||editing)return
 let j=busy=new AbortController(),signal=j.signal,a=v,d=a[6]
 let days=[0,0,0,0,0,0,d]
 let progress=x=>{if(!signal.aborted)F.textContent='parar · '+Math.round(100*x)+'%'}
 $('#send').disabled=true;B.inert=true;A.disabled=$('#again').disabled=$('#new').disabled=true
 clear();progress(0)
 try{
  let m=await import('/weightless/movie.js')
  if(!(await m.canFilm({...spec,sound:true})).ok)throw 0
  if(signal.aborted)return
  let ctx=new OfflineAudioContext(2,12*48000,48000)
  noise(ctx,'bell',.1);noise(ctx,'bang',1.45)
  for(let i=0;i<6;i++)noise(ctx,'pencil',2.15+.82*i)
  for(let i=0;i<4;i++)noise(ctx,'pencil',7.25+.18*i)
  noise(ctx,'bell',9.25)
  let sound=await ctx.startRendering()
  if(signal.aborted)return
  let res=await m.film({...spec,seconds:12,sound,signal,onProgress:progress,draw:(ctx,t)=>frame(ctx,t,a,days,d)})
  if(!signal.aborted)file=new File([res.blob],'when.mp4',{type:'video/mp4'})
 }catch{if(!signal.aborted)I.textContent='esta vez no salió el video. prueba con el enlace.'}
 finally{
  busy=null;B.inert=false;A.disabled=$('#new').disabled=$('#again').disabled=$('#send').disabled=false
 F.textContent=file?'enviar o guardar':'en video';refresh();animate()
 }
}
addEventListener('hashchange',()=>{if(failed){boot();topPage()}else location.reload()})
addEventListener('storage',e=>{if(e.key===key())refresh()})
function dayCheck(){
 if(nap||busy||!v)return
 if(v[6]){
  let d=localDay(v[3].indexOf(v[6])),s=d===today()?'es hoy.':d<today()?'una página para el álbum.':'ya lo pasé a tinta.'
  if(Y.textContent!==s)Y.textContent=s
 }
 if(D.open||Q.open||changes()===stamp)return
 if(editing){cancelDrag();stamp=changes();cells();if(v[3].every((_,i)=>past(i)))write('#hint','esas fechas ya pasaron. vuelve para abrir una página nueva.')}
 else view()
}
window.WHEN={seconds:12,draw:(ctx,t)=>{
 let a=sampleBook(),d=a[3][6],days=[...a[3].slice(0,6),d]
 if(ctx.canvas.width<=ctx.canvas.height)return frame(ctx,t,a,days,d)
 // the picture on the link: the desk, and a page of the book
 c=ctx;at(0,0,0,c.canvas.width/400);c.lineCap=c.lineJoin='round';rect('#3b1a15',0,0,400,210);at(-94,-4,0,1.16);lobby(1.2);end()
 at(316,110,.035,.62);rect('#2e161688',-150,-143,310,304);rect('#fff4d4',-156,-150,310,304);rect('#af6a3b',-130,-91,260,1);text(a[1],0,-104,34,270,ink,true)
 for(let i=0;i<7;i++){let y=-62+i*30,s=['monday','tuesday','wednesday','thursday','friday','sunday','sábado 16'][i];rect('#b489645e',-130,y+9,260,1);text(s,0,y,22,240);if(i<6)path('#434349','-112 '+(y-1)+'l224 -9',3)}
 c.beginPath();c.ellipse(0,113,122,20,-.03,0,7);c.strokeStyle=red;c.lineWidth=4;c.stroke();end();end()
}}
setInterval(dayCheck,15000)
G.nap(()=>{
 nap=true;cancelDrag();busy?.abort();G.close(ac);ac=null;clearTimeout(pulse)
},()=>{nap=false;refresh();dayCheck();paint();animate()})
calm.onchange=()=>{paint();animate()}
boot();paint();animate()
document.fonts?.load('500 24px Jost').then(()=>paint(),()=>{})
})()
