/* For a house where somebody very small, or somebody tired, has just come home, and everybody wants to come over. They set half-hour visits, a few house rules and what would really help, and put one link in the family chat. A dormouse who works nights keeps the desk, with a bell, a visitors’ book and her fourth cup of tea. Whoever opens it picks a time, or says they’ll come when they’re ready, or sends a wave. Not yet belongs to the browser that opened the desk, and it can be used as often as they like. It says nothing medical, it never guesses who has come home, and nobody is counted for not answering. What they write is in the link and nowhere else: pointcast.xyz/visiting/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 add=(p,t,s='')=>{let e=el(t);e.textContent=s;p.append(e);return e},
 button=(p,s,fn)=>{let b=add(p,'button',s);b.type='button';b.onclick=fn;return b},
 set=(s,t)=>$(s).textContent=t,hide=(s,b)=>$(s).hidden=!!b,
 fill=(s,v)=>s.replace(/\{(\w+)\}/g,(_,k)=>v[k]),iso=s=>'\u2068'+s+'\u2069',
 C=$('canvas'),D=$('#maker'),Q=$('#guest'),F=$('#film'),I=$('#status'),B=$('#link'),
 day=$('#day'),hour=$('#hour'),kind=$('#kind'),name=$('#visitor'),own=$('#own'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),{sin,cos,PI,min,max,floor,ceil,round,exp}=Math,
 clamp=x=>max(0,min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),now=()=>performance.now()/1000,
 clean=s=>s.trim().replace(/\s+/gu,' '),val=s=>clean($(s).value),json=JSON.stringify,
 locale='en-US',zone=()=>Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC',
 kinds=['bebé','alguien que prefiere visitas tranquilas','un cachorro','alguien que acaba de mudarse','la gerencia'],
 rules=[
 'primero, a lavarse las manos. luego, los halagos.',
 'no es obligatorio cargarme. dicen que eso es un alivio.',
 'lavar los platos cuenta como regalo.',
 'veinte minutos ya son una muy buena visita.',
 'si estoy durmiendo, puedes admirarme desde la puerta.',
 'aún no decidimos a quién me parezco. no se aceptan votos.',
 'por ahora, sin besos, por favor.',
 'si alguien tiene catarro, mejor otro día.',
 'mándame un mensaje cuando llegues, por favor.',
 'deja dormir al timbre.',
 'deja los zapatos en la entrada, por favor.',
 'pregunta antes de tomar una foto, por favor.',
 'que las fotos queden entre tú y yo, por favor.',
 'hoy sin fotos, por favor.',
 'ven sin compañía, por favor.',
 'puede que te salude sin abrir los ojos.',
 'puedes dejar la comida en la puerta.',
 'por favor, trae algo de comer en un recipiente.',
 'por favor, saca la basura al salir.',
 'puede que me vaya a dormir antes de que te vayas.',
 'espera a que yo me acerque, por favor.',
 'ojo con la reja. tengo planes.',
 'deja a las demás mascotas en casa, por favor.',
 'me encantaría dar una vuelta a la manzana.',
 'tráeme una historia que no conozca.',
 'dime tu nombre al entrar, por favor.',
 'tal vez me encuentres a medio desempacar.',
 'te saludo desde aquí. pasa.',
 'llama antes de salir, por favor.',
 'durante la visita, hablemos bajito.',
 'con un saludo rápido basta.',
 'las tazas buenas están en la caja que dice «libros».'
 ],
 first=[[0,6,7,4,1,5],[3,7,8,15,17,19],[20,21,22,9,11,23],[24,25,26,31,28,3],[0,3,7,8,17,2]],
 helps=['algo de comer para compartir','las compras','lavar los platos','lavar una tanda de ropa','sacar al perro a pasear','ir a la farmacia','sacar la basura','hacer un mandado'],
 ruleText=r=>typeof r==='number'?rules[r]:r,helpText=h=>typeof h==='number'?helps[h]:h,
 fmt=(ms,z,options)=>new Intl.DateTimeFormat(locale,{timeZone:z,...options}).format(ms),
 dateKey=(ms,z)=>new Intl.DateTimeFormat('sv-SE',{timeZone:z,calendar:'gregory',numberingSystem:'latn'}).format(ms),
 dateTitle=(ms,z)=>fmt(ms,z,{weekday:'short',month:'short',day:'numeric',year:'numeric'}),
 clock=(ms,z)=>fmt(ms,z,{hour:'numeric',minute:'2-digit'}),
 minute=60000,stamp=()=>floor(Date.now()/minute),pretty=z=>z.replaceAll('_',' '),
 int=(x,lo,hi)=>Number.isSafeInteger(x)&&x>=lo&&x<=hi,
 word=(s,n)=>typeof s==='string'&&s.length<=512&&s===clean(s)&&G.letters(s).length<=n&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}]/u.test(s)&&!/[\p{Cc}\u061c\u200e\u200f\u2028-\u202e\u2066-\u206f\ud800-\udfff\ufeff]/u.test(s),
 id=()=>Array.from(crypto.getRandomValues(new Uint32Array(2)),n=>n.toString(36).padStart(7,'0')).join(''),
 uid=s=>typeof s==='string'&&/^[a-z0-9]{14}$/.test(s),
 fits=x=>G.write(x).length<=4096,
 withSpace=x=>fits([...x.slice(0,8),1000000,x[9]]),
 listOK=(a,n,f)=>Array.isArray(a)&&a.length<=n&&a.every(f)&&new Set(a).size===a.length
// The first eight fields never change. Odd desk numbers mean closed.
// A row is a person, revision, name, visit (or wait/wave), offer, entry time and desk number.
function valid(x){
 if(!Array.isArray(x)||x.length!==10)return false
 let [key,z,version,u,c,t,r,h,g,a]=x
 if(!uid(key)||!word(z,70)||version!==1||!(u===''||word(u,14))||!int(c,1,24)||!int(g,0,1000000))return false
 try{dateKey(Date.now(),z)}catch{return false}
 if(!listOK(t,12,(m,i)=>int(m,0,68374079)&&(!i||m-t[i-1]>=30))||!t.length)return false
 if(!listOK(r,5,s=>int(s,0,rules.length-1)||word(s,40))||!listOK(h,4,s=>int(s,0,helps.length-1)||word(s,24)))return false
 if(!Array.isArray(a)||a.length>24)return false
 for(let p of a){
  if(!Array.isArray(p)||p.length!==7)return false
  let [i,n,s,b,o,j,e]=p
  if(!uid(i)||!int(n,1,1000000)||!word(s,14)||!int(b,-2,t.length-1)||!int(j,1,5000000000000)||!int(e,0,g))return false
  if(b===-2?!int(o,0,40000):b===-1?o!=='':e%2||!(o===''||h.includes(o)||word(o,24)))return false
 }
 return new Set(a.map(p=>p[0])).size===a.length&&fits(x)
}
const sameBook=(x,y)=>valid(y)&&json(x.slice(0,8))===json(y.slice(0,8)),
 order=(p,q)=>p[5]-q[5]||(p[0]<q[0]?-1:p[0]>q[0]?1:0)
function join(x,y){
 let map=new Map()
 for(let p of [...x[9],...y[9]]){
  let a=map.get(p[0])
  if(!a||p[1]>a[1]||p[1]===a[1]&&json(p)>json(a))map.set(p[0],p)
 }
 let u=[...x.slice(0,8),max(x[8],y[8]),[...map.values()].sort(order)]
 return valid(u)&&(withSpace(u)||json(u[9])===json(x[9])||json(u[9])===json(y[9]))?u:null
}
let v,demo,host,local=[],broken=false,blocked=false,overflow=false,away=false,job,file,here,
 edit,slot,offer,gate,muted=true,ac,raf,started,photo,view,refused=false
const memory=new Map(),key=()=>'visiting.'+v[0],closed=()=>v[8]%2,
 current=p=>p[3]>=0&&p[6]===v[8],atSlot=i=>v[9].filter(p=>current(p)&&p[3]===i),
 seated=i=>atSlot(i).slice(0,v[4]),waiting=p=>current(p)&&!seated(p[3]).includes(p),
 room=i=>v[4]-seated(i).length,over=i=>v[5][i]+30<=stamp(),
 today=()=>dateKey(Date.now(),v[1]),dateOf=i=>dateKey(v[5][i]*minute,v[1]),
 title=()=>v[3]?fill('la gerencia · {name}',{name:iso(v[3])}):'la gerencia',
 remaining=n=>n===1?'una silla libre':n?fill('{n} sillas libres',{n}):'full',
 desc=i=>{
  let m=v[5][i]*minute,z=v[1],s=clock(m,z)+' – '+clock(m+30*minute,z)
  if(z!==zone())s+='\n'+fill('tu hora · {time}',{time:fmt(m,zone(),{weekday:'short',day:'numeric',month:'short'})+' · '+clock(m,zone())})
  return s
 },
 sample=()=>{
  let t=(floor(stamp()/30)+1)*30
  return ['00000000000000',zone(),1,'jo',2,[t,t+60,t+120],[0,5,9,6],[0,2],0,[['00000000000001',1,'sam',0,0,1,0]]]
 }
function get(k){
 if(memory.has(k))return memory.get(k)
 try{return JSON.parse(localStorage.getItem(k))}catch{blocked=true;return null}
}
function put(k,x){
 try{localStorage.setItem(k,json(x));memory.delete(k)}
 catch{blocked=true;memory.set(k,x)}
}
function identity(){
 let a=get(key()+'.mine')
 local=Array.isArray(a)?a.filter(uid):[]
 host=get(key()+'.host')===json(v.slice(0,8))
}
function keep(){
 if(demo)return
 if(overflow)return
 if(json(get(key()))!==json(v))put(key(),v)
 let h='#'+G.write(v)
 if(location.hash!==h)try{history.replaceState(history.state,'',h);here=location.href}catch{}
}
function collect(){
 if(demo)return
 identity()
 let old=get(key())
 if(sameBook(v,old)){
  let u=join(v,old)
  if(!u){
   overflow=true
   let latest=max(v[8],old[8])
   if(old[8]<latest){old[8]=latest;put(key(),old)}
   if(v[8]<latest){
    v[8]=latest
    if(fits(v))try{history.replaceState(history.state,'','#'+G.write(v));here=location.href}catch{}
   }
   return
  }
  overflow=false;v=u
 }
 keep()
}
function warn(){
 let a=[]
 if(broken)a.push("falta parte del enlace. aquí tienes un ejemplo.")
 if(overflow)a.push('no caben todas las respuestas en un enlace. guarda los dos y revisa los nombres en el chat.')
 if(blocked&&!demo)a.push('este navegador no puede guardar el libro. deja esta pestaña abierta y pega las respuestas abajo.')
 set('#bad',a.join('\n'))
}
function clear(){
 I.replaceChildren();B.hidden=true;B.value='';file=null;F.textContent='en video'
 set('#merged','');set('#answer','');set('#picNote','')
 if(photo){URL.revokeObjectURL(photo);photo=null}
 hide('#print',true)
}
function load(){
 here=location.href;job?.abort();stop();for(let d of document.querySelectorAll('dialog[open]'))d.close()
 host=overflow=broken=false;demo=true;local=[];clear()
 $('#cross').open=false;$('#url').value=''
 if(location.hash||/\/you\/?$/.test(location.pathname))try{
  let x=G.read();if(!valid(x))throw 0
  v=join(x,x);demo=false
 }catch{broken=true}
 if(demo)v=sample();else collect()
 render()
}
function tickKey(){return today()+'|'+v[5].map(m=>m+30<=stamp()?2:m<=stamp()?1:0).join('')}
function sync(){
 if(job||away||D.open)return
 if(Q.open){
  let latest=!demo&&get(key())
  if(!sameBook(v,latest)||latest[8]<=v[8])return
  Q.close()
 }else if(G.reading())return
 let old=json([v,host,local]),was=overflow
 collect()
 if(old!==json([v,host,local])||was!==overflow||view!==tickKey()){
  let changed=old!==json([v,host,local])
  if(changed)clear()
  else if(photo){URL.revokeObjectURL(photo);photo=null;hide('#print',true);set('#picNote','el libro cambió. vuelve a guardar la imagen.')}
  render()
  if(changed)set('#answer','el libro cambió. revisa la última versión.')
 }
}
function focusOn(s){let e=$(s);e.focus({preventScroll:true});e.scrollIntoView({block:'nearest'})}
function tell(s){set('#answer',s);focusOn('#answer')}
if(locale.startsWith('es')){
 let labels=new Map([
  ['copy the '+'link','copiar enlace'],['show the '+'link','ver enlace'],
  ['link '+'copied ','enlace copiado '],['use copy or '+'press and hold','use copy or press and hold']
 ])
 new MutationObserver(()=>{
  for(let e of [I,...I.querySelectorAll('button')])
   for(let t of e.childNodes)if(t.nodeType===3&&labels.has(t.data))t.data=labels.get(t.data)
  if(!B.hidden)B.setAttribute('aria-label','el enlace. toca «copiar» o mantén presionado el enlace')
 }).observe(I,{childList:true,subtree:true})
}
$('#send').onclick=()=>{
 sync()
 if(!demo&&!job&&fits(v))G.send(location.origin+'/es/visiting/you/#'+G.write(v),{info:I,box:B})
}
$('#merge').onsubmit=e=>{
 e.preventDefault();if(job||demo)return
 sync()
 let before=location.href,x
 try{
  let u=new URL(val('#url'))
  if(u.origin!==location.origin||!/^\/visiting(?:\/you)?\/?$/.test(u.pathname)||!u.hash||u.hash.length>4097)throw 0
  try{history.replaceState(history.state,'',u.hash);x=G.read()}finally{history.replaceState(history.state,'',before)}
  if(!valid(x))throw 0
 }catch{return set('#merged','pega el enlace completo de la respuesta.')}
 if(!sameBook(v,x))return set('#merged','ese enlace es de otro libro de visitas.')
 let u=join(v,x)
 if(!u){
  if(x[8]>v[8]){v[8]=x[8];clear();keep();render()}
  return set('#merged','no caben todas las respuestas en un enlace. guarda los dos y revisa los nombres en el chat.')
 }
 let old=json(v)
 v=u;clear();collect();render()
 if(overflow)return set('#merged','no caben todas las respuestas en un enlace. guarda los dos y revisa los nombres en el chat.')
 $('#url').value=''
 set('#merged',old===json(v)?'ya está en el libro.':'ya se juntaron las respuestas. manda el nuevo enlace al chat.')
 if($('#alert').textContent)focusOn('#alert')
}
$('#pause').onclick=()=>{
 if(!host||demo||away)return
 let before=v[8]
 if(job){job.abort();collect();clear();render()}
 else sync()
 if(!host||v[8]!==before)return
 let x=v.slice();x[8]++
 if(!valid(x))return tell('el enlace está lleno. avisa en el chat.')
 v=x;clear()
 if(overflow){
  let old=get(key())
  if(sameBook(v,old)){old[8]=v[8];put(key(),old)}
  try{history.replaceState(history.state,'','#'+G.write(v));here=location.href}catch{}
 }else keep()
 render()
 tell(closed()?'manda este enlace al chat. si alguien ya viene en camino, avísale también.':'manda el nuevo enlace. hay que volver a elegir hora.')
}
// The night shift. Only the person at the desk chooses any rules.
let slots=[],picked=[],wants=[]
const pressed=(b,on)=>b.setAttribute('aria-pressed',String(on)),
 error=(s,msg,x)=>{
  let a=$(s)
  if(!a.home){a.home=document.createComment('');a.before(a.home)}
  if(a.field)a.field.removeAttribute('aria-describedby')
  a.field=x
  if(x){
   let anchor=x.closest('label,#slots')||x
   anchor.before(a);x.setAttribute('aria-describedby',a.id)
  }else a.home.after(a)
  a.textContent=msg
  if(x)x.focus({preventScroll:true})
  a.scrollIntoView({block:'center'})
 },
 removeText=s=>fill('quitar {item}',{item:iso(s)})
for(let d of [D,Q]){
 G.fit(d);d.querySelector('.back').onclick=()=>d.close()
 d.onclose=()=>{
  if(d===Q&&!Q.open){stop();set('#heard','')}
  sync();paint()
 }
}
function modal(d){d.showModal();d.scrollTop=0}
kinds.forEach(t=>kind.add(new Option(t)))
for(let i=1;i<=24;i++)$('#capacity').add(new Option(String(i),String(i)))
for(let i=0;i<48;i++)hour.add(new Option(clock(i*30*minute,'UTC'),String(i)))
function days(){
 let p=$('#days');p.replaceChildren()
 for(let [j,s] of ['hoy','mañana','en dos días'].entries()){
  let d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+j)
  let key=dateKey(d,zone())
  let b=button(p,s,()=>{day.value=key;days()});pressed(b,day.value===key)
 }
}
day.onchange=days
function drawTimes(){
 let p=$('#chosen');p.replaceChildren();set('#timeError','')
 for(let m of slots){
  let t=fmt(m*minute,zone(),{weekday:'short',month:'short',day:'numeric'})+' · '+clock(m*minute,zone())
  let b=button(p,t+' ×',()=>{slots=slots.filter(v=>v!==m);drawTimes()})
  b.setAttribute('aria-label',removeText(t))
 }
}
$('#add').onclick=()=>{
 let j=hour.selectedIndex,d=day.value+'T'+String(floor(j/2)).padStart(2,'0')+(j%2?':30':':00'),a=new Date(d),m=+a/minute
 if(!int(m,stamp()+1,68374079)||a.getHours()*2+a.getMinutes()/30!==j||dateKey(+a,zone())!==day.value)
  return error('#timeError','elige una hora que aún no haya pasado ese día.')
 if(slots.length===12)return error('#timeError','hasta doce visitas.')
 if(slots.some(n=>Math.abs(n-m)<30))return error('#timeError','esa media hora ya está en el libro.')
 slots.push(m);slots.sort((a,b)=>a-b);drawTimes()
 hour.selectedIndex=(j+1)%48
 if(j===47){day.value=dateKey((m+30)*minute,zone());days()}
}
function choices(){
 let a=first[kind.selectedIndex]
 for(let s of ['#quick','#more','#picked','#wants','#offers'])$(s).replaceChildren()
 function choice(where,i,what,list,n,msg,key){
  let b=button($(where),what(i),()=>{
   if(list.includes(i))list.splice(list.indexOf(i),1)
   else if(list.length===n)return error(key,msg)
   else list.push(i)
   set(key,'');choices()
   $(where).children[orderIndex].focus({preventScroll:true})
  })
  let orderIndex=$(where).children.length-1
  pressed(b,list.includes(i))
 }
 for(let i of [...a,...rules.map((_,j)=>j).filter(j=>!a.includes(j))])
  if(i!==7)choice(a.includes(i)?'#quick':'#more',i,ruleText,picked,4,'hasta cuatro reglas.','#ruleError')
 helps.forEach((_,i)=>{if(i!==5)choice('#offers',i,helpText,wants,4,'hasta cuatro cosas.','#helpError')})
 for(let [where,list,what] of [['#picked',picked,ruleText],['#wants',wants,helpText]]){
  list.forEach((item,i)=>{
   let b=button($(where),what(item)+' ×',()=>{list.splice(i,1);choices();set('#ruleError','');set('#helpError','')})
   b.dir='auto';b.setAttribute('aria-label',removeText(what(item)))
  })
 }
}
kind.onchange=choices
function custom(isRule){
 let s=isRule?'#custom':'#wish',t=val(s),a=isRule?picked:wants,k=isRule?'#ruleError':'#helpError'
 if(!word(t,isRule?40:24))return error(k,isRule?'use up to 40 letters.':'use up to 24 letters.',$(s))
 if(a.some(x=>(isRule?ruleText:helpText)(x)===t))return error(k,'ya está en la lista.',$(s))
 if(a.length>=4)return error(k,isRule?'hasta cuatro reglas.':'hasta cuatro cosas.',$(s))
 a.push(t);$(s).value='';set(k,'');choices();return true
}
$('#addRule').onclick=()=>custom(true)
$('#addHelp').onclick=()=>custom(false)
for(let input of [$('#custom'),$('#wish')]){
 input.onkeydown=e=>{
  if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){
   e.preventDefault();custom(input.id==='custom')
  }
 }
}
$('#new').onclick=()=>{
 if(job)return
 $('#create').reset();slots=[];picked=[];wants=[];kind.selectedIndex=4
 $('#capacity').value='2';hour.selectedIndex=28
 let d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+1)
 day.min=dateKey(Date.now(),zone());day.value=dateKey(+d,zone())
 set('#zone',pretty(zone()));days();drawTimes();choices()
 for(let e of D.querySelectorAll('[role="alert"]'))e.textContent=''
 D.querySelector('details').open=false;modal(D)
}
$('#create').onsubmit=e=>{
 e.preventDefault()
 let s=val('#boss')
 if(s&&!word(s,14))return error('#makeError','usa hasta 14 letras o deja el nombre en blanco.',$('#boss'))
 if(!slots.length||slots.some(m=>m<=stamp()))return error('#timeError','agrega al menos media hora. quita las horas que ya pasaron.')
 if(val('#custom')&&!custom(true)||val('#wish')&&!custom(false))return
 // The choice of suggestions stays here. Only the selected rules travel.
 let x=[id(),zone(),1,s,+$('#capacity').value,slots.slice(),picked.slice(),wants.slice(),0,[]]
 if(!valid(x))return error('#makeError','acórtalo un poco para que quepa en el enlace, por favor.')
 if(!demo)try{history.pushState(null,'','/visiting/')}catch{}
 demo=broken=overflow=false;v=x;host=true;local=[]
 put(key()+'.host',json(v.slice(0,8)));keep();clear();D.close();render()
 $('h1').focus({preventScroll:true});window.scrollTo(0,0)
}
function entry(b=0,p=null,another=false){
 sync();if(job)return
 let picker=$('#returning')
 let mine=v[9].filter(r=>local.includes(r[0])&&(r[3]<0||!current(r)||!over(r[3])))
 if(!p&&!another&&mine.length&&!overflow){
  set('#enter',b===-2?$('#wave').textContent:b===-1?$('#wait').textContent:'anótate')
  picker.replaceChildren();picker.hidden=false;hide('#sign',true)
  add(picker,'p','¿de quién quieres cambiar la respuesta?')
  if(b<0&&mine.some(current))add(picker,'p','si cambias una visita por un mensaje, la silla queda libre.')
  for(let r of mine){
   let label=iso(r[2])+(current(r)?' · '+dateTitle(v[5][r[3]]*minute,v[1])+' · '+clock(v[5][r[3]]*minute,v[1]):'')
   button(picker,label,()=>entry(b,r))
  }
  if(v[9].length<24)button(picker,'otro nombre',()=>entry(b,null,true))
  return modal(Q)
 }
 if(Q.open)Q.close()
 picker.hidden=true;hide('#sign',false)
 edit=p
 if(p&&!v[9].some(x=>json(x)===json(p)))return tell('el libro cambió. revisa la última versión.')
 if(overflow)return tell('no caben todas las respuestas en un enlace. guarda los dos y revisa los nombres en el chat.')
 if(!p&&v[9].length>=24)return tell('ya hay 24 nombres en el libro. escribe en el chat.')
 if(b>=0&&closed())return
 gate=v[8];slot=b<0?b:p&&current(p)&&!waiting(p)&&v[5][p[3]]>=stamp()?p[3]:null
 name.value=p?.[2]||'';$('#km').value=b===-2&&p?.[4]?p[4]:''
 offer=b>=0&&p&&current(p)?p[4]:''
 own.value=typeof offer==='string'?offer:''
 set('#signError','');hide('#visits',b<0);hide('#distance',b!==-2)
 set('#enter',b===-2?$('#wave').textContent:b===-1?$('#wait').textContent:'anótate')
 set('#save',p?'cambiar plan':'anotarme')
 let s=$('#slots'),h=$('#bring');s.replaceChildren();h.replaceChildren()
 if(b>=0){
  set('#times',fill('elige media hora · {zone}',{zone:pretty(v[1])}))
  let opts=[]
  v[5].forEach((m,i)=>{
   let n=room(i)+(p&&seated(i).some(q=>q[0]===p[0])?1:0)
   if(!n||m<stamp())return
   let a=button(s,dateTitle(m*minute,v[1])+'\n'+desc(i)+' · '+remaining(n),()=>{
    slot=i;for(let [j,b] of opts)pressed(b,j===i)
   })
   opts.push([i,a]);pressed(a,slot===i)
  })
  if(!opts.length)return tell('por ahora no hay horarios libres. puedes mandar un saludo.')
  hide('#helpTitle',!v[7].length)
  let mark=()=>Array.from(h.children).forEach((e,i)=>pressed(e,v[7][i]===offer))
  v[7].forEach(t=>button(h,helpText(t),()=>{offer=offer===t?'':t;own.value='';mark()}).dir='auto')
  own.oninput=()=>{offer=val('#own');mark()};mark()
 }
 modal(Q)
}
$('#sign').onsubmit=e=>{
 e.preventDefault()
 let n=val('#visitor'),o=slot===-2?Number(val('#km')):slot===-1?'':val('#own')||offer
 if(!word(n,14))return error('#signError','tu nombre, hasta 14 letras.',name)
 if(slot===null)return error('#signError','elige media hora libre.',$('#slots button'))
 if(slot===-2&&(!/^\d{0,5}$/.test(val('#km'))||!int(o,0,40000)))return error('#signError','use whole kilometers, up to 40,000.',$('#km'))
 if(slot>=0&&o!==''&&!v[7].includes(o)&&!word(o,24))return error('#signError','use up to 24 letters.',own)
 let before=json(v)
 collect()
 if(before!==json(v)||overflow){clear();render()}
 let prev=edit&&v[9].find(x=>x[0]===edit[0])
 if(gate!==v[8]){
  Q.close();return tell(closed()?$('#rest').textContent:'el libro cambió. revisa la última versión.')
 }
 if(overflow||json(prev)!==json(edit)||slot>=0&&(closed()||v[5][slot]<stamp()||
  room(slot)<1&&!seated(slot).includes(prev)))return error('#signError','el libro cambió. vuelve y revisa la última versión.')
 let who=edit?.[0]||id(),ticket=edit&&edit[3]===slot&&edit[6]===gate?edit[5]:max(Date.now(),...v[9].map(p=>p[5]+1))
 let row=[who,(edit?.[1]||0)+1,n,slot,o,ticket,gate],a=v.slice()
 a[9]=[...v[9].filter(p=>p[0]!==who),row].sort(order)
 if(!valid(a)||!withSpace(a))return error('#signError','no cabe en el enlace. acorta tu propuesta o escríbela en el chat.')
 v=a;if(!local.includes(who))local.push(who)
 if(!demo)put(key()+'.mine',local)
 keep();clear();Q.close();render()
 let note=slot===-1?'dejé la taza para subrayar eso dos veces.':
  slot===-2?'una patita te devuelve el saludo.':fill('ya está en el libro · {time}',{time:dateTitle(v[5][slot]*minute,v[1])+' · '+desc(slot)})
 tell(note+(demo?'':'\n'+'manda el enlace al chat.'))
}
$('#wait').onclick=()=>entry(-1)
$('#wave').onclick=()=>entry(-2)
function row(d,p,archived=false){
 let a=add(d,'div');a.className='line'
 let s=add(a,'span');add(s,'bdi',p[2])
 if(p[3]===-2)s.append(' · '+(p[4]?fill('desde {n} km de distancia, un saludo',{n:p[4].toLocaleString(locale)}):'un saludo'))
 else if(p[3]===-1)s.append(' · '+$('#wait').textContent)
 else if(waiting(p)&&!archived){
  let m=v[5][p[3]]*minute
  s.append(' · '+dateTitle(m,v[1])+' · '+clock(m,v[1])+' · ')
  s.append(!local.includes(p[0])?'se cruzaron los enlaces. falta elegir otra hora.':
   v[5].some((t,i)=>t>=stamp()&&room(i))?'se cruzaron los enlaces. elige otra hora, por favor.':'se cruzaron los enlaces. aún no hay hora. puedes dejar un mensaje.')
 }
 else if(archived&&(!current(p)||waiting(p)))s.append(' · '+dateTitle(v[5][p[3]]*minute,v[1])+' · '+clock(v[5][p[3]]*minute,v[1]))
 else if(p[4]!==''){s.append(' · ');add(s,'bdi',helpText(p[4]))}
 if(!local.includes(p[0]))return
 function action(label,b){
  let btn=button(a,label,()=>entry(b,p));btn.className='sub'
  btn.setAttribute('aria-label',label+' · '+iso(p[2]))
 }
 let free=!closed()&&v[5].some((m,i)=>m>=stamp()&&room(i))
 if(free&&(p[3]<0||archived&&!current(p)))action('elegir hora',0)
 if(!archived){
  if(p[3]<0||free||!waiting(p)&&v[5][p[3]]>=stamp())action('cambiar plan',p[3])
  if(p[3]>=0)action('espero',-1)
 }
}
function pages(){
 let book=$('#book'),other=$('#other')
 book.replaceChildren();other.replaceChildren()
 set('#clock',fill('hora de la casa · {zone}',{zone:pretty(v[1])}))
 let past=el('details');add(past,'summary','visitas anteriores')
 let days=new Map()
 if(!closed())v[5].forEach((m,i)=>{
  let k=dateOf(i),a=over(i)
  if(!a&&!days.has(k)){
   let d=add(book,'article');days.set(k,d)
   add(d,'h3',(k===today()?'hoy'+' · ':'')+dateTitle(m*minute,v[1]))
  }
  let d=add(a?past:days.get(k),'div');d.className='visit'
  let head=add(d,'p');add(head,'b',(a?dateTitle(m*minute,v[1])+'\n':'')+desc(i)).style.whiteSpace='pre-line'
  if(!a)add(head,'small',m<stamp()?'ahora':remaining(room(i)))
  for(let p of seated(i))row(d,p,a)
 })
 for(let [key,d] of days){
  let b=button(d,'guardar imagen',()=>fridge(key))
  b.setAttribute('aria-label',b.textContent+' · '+d.querySelector('h3').textContent)
 }
 if(past.children.length>1)book.append(past)
 hide('#jump',!days.has(today()))
 $('#jump').onclick=()=>focusOn('#pages h2')
 let crossed=v[9].filter(p=>waiting(p)&&!over(p[3]))
 set('#alert',crossed.length?'se cruzaron algunas respuestas. revisa los nombres de cada horario, por favor.':'')
 if(crossed.length){
  let d=el('article');add(d,'h3','otra hora');crossed.forEach(p=>row(d,p));book.prepend(d)
 }
 let notes=v[9].filter(p=>p[3]<0)
 if(notes.length){
  add(other,'h3','mensajes para la gerencia')
  notes.forEach(p=>row(other,p))
 }
 let earlier=v[9].filter(p=>p[3]>=0&&(!current(p)||waiting(p)&&over(p[3])))
 if(earlier.length){
  let d=add(other,'details');add(d,'summary','invitaciones anteriores')
  earlier.forEach(p=>row(d,p,true))
  if(!closed()&&earlier.some(p=>local.includes(p[0])&&!current(p)))d.open=true
 }
}
function render(){
 view=tickKey();refused=false
 set('#title',title());hide('#pause',!host);set('#pause',closed()?'abrir visitas':'aún no')
 set('#rest',closed()?'la gerencia está descansando. no es por ti.':'')
 set('#voice',closed()?'el timbre ya tiene puesto su calcetín.':'cuarta taza de té. primer turno.')
 hide('#sample',!demo);hide('#out',demo);hide('#cross',demo)
 hide('#film',closed()||overflow);hide('#bells',closed());hide('#ding',closed()||overflow)
 hide('#actions',overflow);hide('#out',demo||overflow&&!closed())
 let d=$('#rules');d.replaceChildren()
 hide('#rulesTitle',!v[6].length||closed());hide('#large',closed()||!(v[6].length||v[7].length))
 if(!closed())for(let s of v[6])add(d,'li',ruleText(s)).dir='auto'
 let h=$('#help');h.replaceChildren()
 if(!closed()&&v[7].length){
  add(h,'h3','lo que ayudaría');add(h,'p',v[7].map(a=>iso(helpText(a))).join(' · '))
 }
 set('#hint',demo?'':blocked&&host?'deja abierta esta pestaña para decir «aún no». manda el último enlace al chat.':host?(closed()?'manda este enlace. al volver a abrir, las visitas anteriores no se reactivan.':'usa este navegador para decir «aún no». manda el enlace más reciente al chat.'):
 closed()?'por ahora no hay visitas. qué gusto si mandas un saludo.':'revisa el último enlace del chat antes de salir.')
 pages();warn();paint()
}
$('#large').onclick=()=>{
 let lines=[title(),...v[6].map(ruleText)]
 if(v[7].length)lines.push('lo que ayudaría',...v[7].map(helpText))
 G.bigger(lines.join('\n\n'))
 $('#bigger').setAttribute('aria-label','en letra grande')
 set('#bigger button','salir')
 let words=$('#bigger p');words.tabIndex=0;words.scrollTop=0;words.focus()
}
// The lamp is left on. Everything moves in the same little room, 440 across.
let c
const ink='#211d31',wood='#703b3d',gold='#ffb54f',honey='#ffdd83',milk='#fff0c9',
 teal='#237770',mint='#8dd2af',red='#bd4c41',rust='#9d5036',
 at=(x=0,y=0,r=0,z=1,h=z)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)},
 pop=()=>c.restore(),
 box=(f,x,y,w,h,r=0)=>{c.fillStyle=f;if(r&&c.roundRect){c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}else c.fillRect(x,y,w,h)},
 o=(f,x,y,w,h=w,r=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,7);c.fill()},
 path=(f,s,w=0)=>{let a=new Path2D('M'+s);if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(a)}else{c.fillStyle=f;c.fill(a)}},
 grad=(y,b,...a)=>{let g=c.createLinearGradient(0,y,0,b);a.forEach((s,i)=>g.addColorStop(i/(a.length-1),s));return g},
 glow=(x,y,r,color='#ffac4f85')=>{let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'#ffb94900');o(g,x,y,r)},
 star=(x,y,s)=>{at(x,y,0,s);path(milk,'0 -8Q1 -1 5 0Q1 1 0 8Q-1 1 -5 0Q-1 -1 0 -8');pop()}
function begin(g,w,h){
 c=g;let z=min(g.canvas.width/w,g.canvas.height/h)
 at();c.lineJoin=c.lineCap='round';box(ink,0,0,g.canvas.width,g.canvas.height)
 at((g.canvas.width-w*z)/2,(g.canvas.height-h*z)/2,0,z)
}
function end(){pop();pop()}
function text(s,x,y,n,w,f=milk,weight=500){
 c.direction=G.way(s);c.fillStyle=f;c.textAlign='center';c.textBaseline='middle'
 c.font=weight+' '+n+'px Jost,system-ui,sans-serif';c.fillText(s,x,y,w)
}
function lamp(){
 at(67,22)
 glow(0,61,124)
 o(ink,0,143,36,7);o('#155354',0,139,32,6);o(mint,0,137,23,2)
 box(ink,-6,32,12,106);box(gold,-3,32,4,104)
 o(ink,0,124,12,13);o(teal,0,123,10,11);o(mint,-4,120,3,6)
 path('#ffd97916','-44 57L-100 160H119L44 57Z')
 path(gold,'36 53V104',1.6);o(honey,36,104,4)
 o(wood,0,8,7);o(gold,0,5,5)
 path(ink,'-31 9Q0 1 31 9L53 59Q3 78 -53 59Z')
 path(grad(8,64,'#bd512f','#ffac36','#ffe885'),'-28 11Q0 3 28 11L49 57Q0 73 -49 57Z')
 for(let j=-3;j<=3;j++)path(j%2?'#ffe88b':'#e68836',(j*8)+' 10L'+(j*14)+' 58',3)
 o(wood,0,59,51,10);o('#fff7b7',0,58,47,7)
 for(let j=-4;j<=4;j++)o(honey,11*j,66-j*j*.35,3)
 glow(0,67,62,'#fff59fb3');pop()
}
function wall(){
 box(grad(0,190,'#102238','#204a55','#45313f'),0,0,440,256)
 for(let j=0;j<16;j++){
  box('#081f3255',j*29,0,4,167)
  for(let k=0;k<4;k++)o('#7ab4a223',j*29+16,k*40+18,3,6,.3)
 }
 box(ink,284,-4,142,151,9);box('#91604b',289,-5,132,147,7)
 box(grad(0,142,'#122349','#42618a'),294,0,122,136)
 for(let i=0;i<24;i++)star(300+i*31%116,13+i*23%90,.2+(i%4)*.13)
 glow(365,42,44,'#ffca703c');o(honey,366,41,20);o('#263c61',374,34,19)
 for(let i=0;i<7;i++){
  let x=294+17*i,y=105-15*sin(i*7)
  box('#192743',x,y,18,136-y)
  path('#192743',x+' '+y+'l9 -10 9 10Z')
  if(i%2)box('#eeb670',x+3,y+6,4,6)
 }
 box(ink,294,75,122,5);box(ink,319,0,6,135)
 box(wood,278,137,154,9,3);box('#c17c53',279,136,154,3)
 for(let j of [-1,1]){
  at(j===1?433:281,0,0,j,1)
  path('#672c48','-30 0Q-32 62 -5 87L-20 146H10V0Z')
  path('#993e4c','-22 0Q-23 63 -5 87L-13 142',7)
  path(gold,'-15 86L8 90',4);pop()
 }
 lamp()
}
function paw(x,y,r=0){
 at(x,y,r);o(ink,0,0,16,10);o('#eead73',0,-1,14,9)
 for(let i=-1;i<=1;i++){o('#ffcf93',i*7,3,5,5);if(i<1)path(rust,(i*7+4)+' 0v5',1.4)}
 pop()
}
function mouse(t,nod,shh){
 at(221,166)
 path(ink,'51 1Q124 8 113 -25C107 -41 81 -32 99 -15',17)
 path('#c17a56','51 1Q124 8 113 -25C107 -41 81 -32 99 -15',11)
 o(ink,0,-3,83,57);o(grad(-55,13,'#187574','#39958a','#1b6067'),0,-2,80,54)
 for(let j of [-1,1]){
  at(0,0,0,j,1)
  path('#144a51','38 9Q43 -12 52 -19',3)
  for(let i=0;i<4;i++)path('#84c3a1',(39+8*i)+' -16l3 6 3 -5',1.6)
  path('#123f47','17 -40L3 13',8);path('#89bfa0','17 -39L3 12',3)
  path(milk,'0 -36L20 -8L34 -35Z');pop()
 }
 o(gold,0,2,5);o(wood,0,2,1.7)
 at(0,-79+8*nod,-.06+.1*nod+.07*shh)
 for(let j of [-1,1]){
  at(j*56,-27,.1*j);o(ink,0,0,32,34);o('#c7753f',0,-1,29,30)
  o('#814039',0,1,22,24);o('#f19a76',0,4,19,22);o('#fbb991',-4,-6,9,8);pop()
 }
 path(ink,'-69 12Q-72 -53 -18 -57L-22 -65L-6 -59L3 -68L8 -58Q67 -57 69 8Q78 37 49 49Q-3 73 -50 48Q-79 37 -69 12')
 o(grad(-61,55,'#ffce80','#d48745','#b2603f'),0,0,67,57)
 path('#f7ac51','-27 -44L-19 -60L-6 -54L2 -64L6 -52L19 -55L15 -44')
 for(let j of [-1,1]){
  at(0,0,0,j,1)
  o('#f2a357',38,14,31,30)
  o('#ffe3ac',26,28,35,22,-.3);o('#fff0ca',13,31,26,23)
  o('#f68b62',50,19,13,7,.16)
  path(ink,'17 -22Q26 -29 38 -25',3)
  if(nod>.76)o(ink,28,1,9,1.6,-.12)
  else{
   o('#442339',28,0,9,13);o(ink,27,2,7,10)
   o('#fffaf2',25,-4,3.5);o(honey,30,5,1.5)
  }
  path('#532137','53 1L69 -8M3 0a25 24 0 1 0 50 0a25 24 0 1 0 -50 0',5)
  path(gold,'3 -1a25 24 0 1 0 50 0a25 24 0 1 0 -50 0',2.8)
  path(milk,'9 -13Q13 -20 22 -21',2.4)
  for(let i=0;i<3;i++)path('#ffe8b9',(36+i*3)+' '+(29+i*4)+'Q62 '+(19+i*9)+' 86 '+(16+i*13),1.6)
  for(let j=0;j<3;j++)o('#a66039',19+j*5,27+j%2*5,1.25)
  pop()
 }
 path(ink,'-5 -2Q0 -7 5 -2',4)
 path(ink,'0 17V29M-6 32Q-2 29 5 31',2)
 path('#582839','-11 13Q0 7 11 13Q11 20 0 23Q-11 20 -11 13')
 o('#ffab8a',-4,14,3,1.5)
 pop();pop()
}
function cup(t){
 at(368,179,-.04)
 o('#381d2e88',0,14,50,11);o(ink,0,10,45,10);o(mint,0,8,43,9);o(teal,0,8,30,6)
 path(ink,'27 -25Q58 -40 45 -13Q42 -4 26 -4',11)
 path(milk,'27 -25Q58 -40 45 -13Q42 -4 26 -4',6)
 path(ink,'-33 -36H33Q34 13 9 11H-9Q-34 14 -33 -36')
 path(grad(-35,7,'#fff5c8','#ffc46f','#dd8241'),'-30 -34H30Q31 11 9 9H-9Q-31 12 -30 -34')
 o(milk,0,-35,33,8);o('#722e28',0,-35,28,5);o('#cd7342',0,-33,25,3)
 path(teal,'-30 -23Q0 -13 30 -23',4)
 for(let j=-1;j<=1;j++){o(red,j*15,-9,4);o(teal,j*15+4,-14,2,4,.6)}
 for(let i=0;i<2;i++){
  let x=i*14-9+sin(t*1.8+i)*3
  path('#ffefd477',x+' -46q-9 -11 0 -20t-2 -18',2.5)
 }
 pop()
}
function bell(x,y,t,z=1){
 at(x,y,0,z)
 o('#321c2e77',0,4,48,9);box(ink,-43,-9,86,14,6);box('#994633',-40,-8,80,7,3)
 box(honey,-36,-8,72,3)
 at(0,-10,.055*t)
 box(ink,-4,-40,8,14);o(ink,0,-43+5*t,12,5);o(gold,0,-44+5*t,10,3)
 path(ink,'-36 0Q-35 -35 0 -35Q35 -35 36 0Z')
 path(grad(-34,0,'#fee899','#ffaa39','#bd5d21'),'-33 -2Q-32 -33 0 -33Q32 -33 33 -2Z')
 path(milk,'-25 -10Q-21 -23 -10 -26',4);o('#fff7da',-5,-27,2)
 box(gold,-37,-5,74,6,3);box(honey,-34,-5,68,2);pop();pop()
}
function book(y,open){
 at(217,y,-.045)
 o('#32142787',0,9,114,25)
 for(let j of [1,-1]){
  at(0,0,0,j*(j>0?1:open),1)
  path(ink,'0 -22L81 -30L107 24L5 34L-1 28Z')
  path('#984531','0 -20L80 -28L103 22L6 31L-1 27Z')
  path('#d49150','0 -22L79 -29L98 18L3 26Z')
  path(milk,'0 -24Q16 -36 77 -33L95 13Q23 14 0 23Z')
  for(let i=0;i<5;i++)path('#d8a471','10 '+(8*i-18)+'l62 -6',1.15)
  for(let i=0;i<3;i++)path('#714641',(11+i*3)+' '+(9*i-22)+'q8 -8 11 0t10 -1l12 -2',1.6)
  pop()
 }
 if(open<1){
  at(0,0,0,cos(PI*open),1)
  path(teal,'-2 -24L82 -36L105 20L1 29Z')
  path(gold,'3 -20L80 -30L97 16L4 23Z',1.7);star(48,-5,1.6);pop()
 }
 path(red,'-4 -23L6 -23L12 38L5 35L1 41Z');pop()
}
function roomArt(t=0,nod=0,refusal=0,open=1){
 wall();mouse(t,nod,refusal)
 box(grad(163,255,'#e1a064','#ac5841',wood),0,164,440,94)
 for(let i=0;i<70;i++)box('#69313946',i*97%440,166+i*29%70,18+i%51,1)
 box(wood,0,237,440,19);box('#e6a65a',0,239,440,3)
 cup(t);book(196,open);bell(74,222,nod)
 paw(161,166-nod*6,-.16);paw(281-52*refusal,166-49*refusal,.17-refusal)
 at(319,206,-.55);box(ink,-3,-23,6,55,2);box(gold,-3,-11,6,4);path(honey,'-3 31H3L0 43Z');pop()
}
function paint(t=0){
 if(away||job)return
 let u=sin(PI*clamp(t/1.1))
 begin(C.getContext('2d'),440,256);roomArt(t,refused?0:u,refused?u:0);end()
}
function hush(){G.close(ac);ac=null;G.loud(false)}
function stop(){cancelAnimationFrame(raf);hush()}
function lull(b){ // the ward clock, a teaspoon, and somebody humming very quietly
 let x=b.getChannelData(0),r=b.sampleRate
 let note=(t,hz,v,len)=>{let k=round(t*r),m=min(x.length-k,round(len*r*6));for(let i=0;i<m;i++){let u=i/r;x[k+i]+=v*min(1,u*90)*exp(-u/len)*(sin(2*PI*hz*u)+.2*sin(4*PI*hz*u))}}
 for(let i=0;i<x.length;i++)x[i]*=2.2
 for(let t=.5;t<17.5;t++)note(t,t%2<1?1900:1650,.028,.008)
 ;[[.5,392],[1.5,466],[2.5,392],[3.5,466],[4.5,392],[5,466],[5.5,622],[6.5,587],[7.5,523],[8.5,523],[9.5,466],[10.5,349],[11,392],[11.5,415],[12.5,349],[13.5,466]].forEach(([t,hz])=>note(t,hz,.12,.5))
 note(3.1,2600,.05,.05);note(3.32,2450,.045,.06);note(15.18,247,.1,.8);return b
}
function chime(a,n,when){
 let r=a?.sampleRate||48000,b=a?a.createBuffer(1,r*n,r):new AudioBuffer({sampleRate:r,length:n*r,numberOfChannels:1}),x=b.getChannelData(0)
 for(let i=0;i<r*1.35;i++){
  let t=i/r
  x[round(when*r)+i]=min(1,t*130)*exp(-4.7*t)*.063*(sin(2*PI*t*988)+.24*sin(2*PI*t*1983))
 }
 return b
}
function ring(loud){
 if(job||away)return
 sync();if(closed())return
 stop();refused=loud
 if(!calm.matches){
  started=now()
  function tick(){let t=now()-started;paint(t);if(t<1.12)raf=requestAnimationFrame(tick)}
  tick()
 }
 set('#voice',loud?'una vez lo hice. se despertó el té.':'listo. solo lo oyó la cucharita.')
 if(loud)return
 entry()
 let heard=$('#voice').textContent
 set('#heard',heard)
 if(muted)return
 let a
 function fail(){
  if(a&&ac!==a)return
  hush();muted=true;pressed($('#sound'),false);set('#sound','silencio')
  set('#voice','el timbre está en silencio. el libro está abierto.')
  if(Q.open)set('#heard',$('#voice').textContent)
 }
 try{
  G.loud(true)
  a=ac=new (window.AudioContext||window.webkitAudioContext)()
  let s=a.createBufferSource()
  a.resume().catch(fail);s.buffer=chime(a,2,0);s.connect(a.destination);s.start()
  setTimeout(()=>{if(a.state!=='running')fail()},650);setTimeout(()=>{if(a===ac)hush()},1500)
 }catch{fail()}
}
$('#ding').onclick=$('#ring').onclick=()=>ring(false)
$('#big').onclick=()=>{ring(true);$('#voice').scrollIntoView({block:'nearest'})}
$('#sound').onclick=()=>{muted=!muted;pressed($('#sound'),!muted);set('#sound',muted?'silencio':'sonido');hush();file=null;F.textContent="en video"}
// A fridge page belongs to one date at the house.
function download(f){
 let a=el('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
async function share(f,alt=''){
 let files=[f],snap=json(v)
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 if(json(v)!==snap)return
 download(f)
 if(alt){
  let img=$('#print')
  if(photo)URL.revokeObjectURL(photo)
  img.alt=alt;img.src=photo=URL.createObjectURL(f);img.hidden=false
  set('#picNote','también puedes mantener presionada la imagen.');img.scrollIntoView({block:'nearest'})
 }else I.textContent='¿no se guardó? abre esta página en tu navegador.'
}
async function fridge(k){
 sync()
 if(closed()||job)return
 let rows=[],z=v[1],day='',snap=json(v),tick=tickKey()
 v[5].forEach((m,i)=>{
  if(dateOf(i)!==k||over(i))return
  day=dateTitle(m*minute,z)
  rows.push([clock(m*minute,z)+' – '+clock((m+30)*minute,z),true])
  for(let p of seated(i))rows.push([iso(p[2])+(p[4]!==''?' · '+iso(helpText(p[4])):'')])
  if(!seated(i).length)rows.push(['todavía no hay nombres'])
 })
 if(!day)return
 let titleLine=title(),a=el('canvas'),height=186+rows.reduce((n,r)=>n+(r[1]?67:55),0)
 a.width=1440;a.height=height*2
 try{
  await document.fonts?.ready
  begin(a.getContext('2d'),720,height)
  box('#fff8df',0,0,720,height);box(teal,0,0,720,142)
  text(titleLine,360,35,31,659,milk,600);text(day,360,79,39,658,milk,600)
  text(pretty(z),360,117,23,652)
  let y=148
  for(let [s,h] of rows){
   if(h)box('#d9e5cf',20,y+6,680,57,8)
   text(s,360,y+(h?35:29),h?32:30,651,h?'#10584e':ink,h?600:500)
   y+=h?67:55
  }
  end()
  let blob=await new Promise(r=>a.toBlob(r))
  if(!blob)throw 0
  if(snap!==json(v)||tick!==tickKey())return set('#picNote','el libro cambió. vuelve a guardar la imagen.')
  await share(new File([blob],'visits.png',{type:'image/png'}),[titleLine,day,pretty(z),...rows.map(r=>r[0])].join('\n'))
 }catch{set('#picNote','esta vez no salió la imagen. prueba con el enlace.')}
}
const seconds=18
function poster(g){
 begin(g,800,420)
 at(106,-5,0,1.72);roomArt(0,0,.94);pop()
 box(grad(0,420,'#183d48','#102535'),0,0,306,420)
 path(gold,'14 15H292V405H14Z',3);path('#c99556','21 22H285V398H21Z',1)
 star(152,80,2);star(85,96,.8);star(223,96,.8)
 text('horario',153,160,72,247,milk,600);text('de visitas',153,236,81,246,honey,600)
 bell(153,352,0,1.1);end()
}
function frame(g,t,x){
 if(g.canvas.width>g.canvas.height)return poster(g)
 begin(g,440,550)
 box(grad(250,550,'#143645','#101d2c'),0,0,440,550)
 roomArt(min(t,16),ease((t-15)/.42)-ease((t-15.42)/.69),0,ease((t-.6)/1.32))
 let words=x[6].map(ruleText)
 if(!words.length)words.push('cuarta taza de té. primer turno.')
 let index=min(words.length-1,floor((t-3)*words.length/12)),last=t>=15
 let s=last?'tocar bajito':index<0?'horario de visitas':words[index]
 text(titleForFilm(x),220,304,25,394,honey,600)
 if(last)bell(220,408,ease((t-15)/.2)-ease((t-15.2)/.4),1.1)
 else star(220,355,1)
 let lines=G.fold(s,22,4),size=min(36,134/lines.length)
 lines.forEach((line,i)=>text(line,220,(last?464:437)+(i-(lines.length-1)/2)*size*1.1,size,393))
 end()
}
function titleForFilm(x){return x[3]?fill('la gerencia · {name}',{name:iso(x[3])}):'la gerencia'}
const drawFilm=frame
function liveFilm(given,audio,q,ac,signal,progress){
 return new Promise((resolve,reject)=>{
  let canvas=el('canvas'),g=canvas.getContext('2d')
  canvas.width=864;canvas.height=1080
  let mimeType=['video/webm;codecs=vp8,opus','video/mp4'].find(s=>MediaRecorder.isTypeSupported(s))
  if(!mimeType||ac.state!=='running')throw 0
  let bus=ac.createMediaStreamDestination(),s=ac.createBufferSource(),pieces=[]
  s.buffer=audio;s.connect(bus)
  drawFilm(g,0,given)
  let stream=canvas.captureStream(30)
  stream.addTrack(bus.stream.getAudioTracks()[0])
  let r,id,done=false,complete=false
  function finish(ok){
   if(done)return
   done=true;cancelAnimationFrame(id)
   if(r&&r.state!=='inactive')r.stop()
   stream.getTracks().forEach(t=>t.stop())
   if(ok&&pieces.length)resolve(new Blob(pieces,{type:mimeType.split(';')[0]}))
   else reject(0)
  }
  try{
   r=new MediaRecorder(stream,{mimeType,videoBitsPerSecond:4000000})
   signal.addEventListener('abort',()=>finish(false),{once:true})
   r.ondataavailable=e=>{if(e.data.size)pieces.push(e.data)}
   r.onerror=()=>finish(false);r.onstop=()=>finish(complete)
   let start=ac.currentTime+.05,until=now()+q.seconds*1.6+2
   function frame(){
    if(done)return
    let t=max(0,ac.currentTime-start)
    if(t>=q.seconds){complete=true;r.stop();return}
    if(now()>until||ac.state!=='running')return finish(false)
    try{drawFilm(g,t,given);progress(t/q.seconds);id=requestAnimationFrame(frame)}
    catch{finish(false)}
   }
   r.start();s.start(start);frame()
  }catch{finish(false)}
 })
}
const movie=import('/weightless/movie.js').catch(()=>null)
F.onclick=async()=>{
 if(job)return job.abort()
 sync()
 if(demo||closed()||away)return
 if(file)return share(file)
 stop();paint();I.replaceChildren();B.hidden=true
 let x=v,work=job=new AbortController(),signal=work.signal,a,
 controls=[...document.querySelectorAll('button')].filter(b=>!b.disabled&&b!==F&&b.id!=='pause')
 controls.forEach(b=>b.disabled=true)
 let onProgress=n=>{if(!signal.aborted)F.textContent=fill('parar · {n}%',{n:round(n*100)})}
 onProgress(0)
 try{
  let m,sound=null,blob,spec={width:864,height:1080,fps:30}
  try{
   a=new (window.AudioContext||window.webkitAudioContext)()
   a.resume().catch(()=>{});signal.addEventListener('abort',()=>G.close(a))
   sound=lull(chime(null,seconds,15.18))
  }catch{}
  m=await movie
  let can=async s=>{try{return m&&(await m.canFilm({...spec,sound:s})).ok}catch{return false}}
  let yes=await can(sound)
  await document.fonts?.ready
  if(signal.aborted)return
  if(!yes&&sound&&a&&window.MediaRecorder&&C.captureStream){
   try{blob=await liveFilm(x,sound,{seconds},a,signal,onProgress)}catch{}
  }
  if(signal.aborted)return
  if(!yes&&!blob&&sound){sound=null;yes=await can(null)}
  if(!blob){
   if(!yes||signal.aborted)throw 0
   let out=await m.film({...spec,signal,seconds,sound,bitrate:4000000,onProgress,draw:(g,t)=>frame(g,t,x)})
   blob=out.blob
  }
  if(!signal.aborted){
   file=new File([blob],blob.type.startsWith('video/webm')?'visits.webm':'visits.mp4',{type:blob.type})
   if(!sound)I.textContent='video sin sonido'
  }
 }catch{if(!signal.aborted)I.textContent='esta vez no salió el video. prueba con el enlace.'}
 finally{
  G.close(a);job=null;controls.forEach(b=>b.disabled=false);F.textContent=file?'enviar o guardar':'en video'
  sync();paint()
 }
}
function navigate(){if(location.href!==here)load()}
G.nap(()=>{away=true;stop();job?.abort()},()=>{away=false;navigate();sync();paint()})
addEventListener('storage',sync)
addEventListener('hashchange',navigate)
addEventListener('popstate',navigate)
setInterval(sync,15000)
calm.onchange=()=>{stop();paint()}
load()
document.fonts?.load('600 24px Jost').then(()=>paint(),()=>paint())
window.VISITING={seconds,draw:(ctx,t)=>frame(ctx,t,sample())}
})()
