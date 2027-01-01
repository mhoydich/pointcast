/* For the text that has never once been about milk. Somebody writes the list, up to twelve things, and sends it. If they remember eggs, one tap adds a line, and whatever is already in the basket stays in the basket. The person in the shop taps things in with one thumb, and when the shop hasn’t got it, sends home what they do have; one tap at home settles it. Links that cross are put together on whichever phone opens them. At ten to nine the checkout takes over. She has a scale, a light on a pole and red spectacles, she’s been here twenty years, and now and then she says something about a lemon. Before the receipt she asks what else was in the bag. The receipt goes home, and the last thing out of it is the doughnut. The list is in the link and on the phones that opened it, and nowhere else: pointcast.xyz/milk/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
let movie,attempt=0
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),form=$('form'),title=$('h1'),
L=$('#list'),T=$('#tools'),Y=$('#say'),bad=$('#bad'),foot=$('footer'),info=$('#status'),box=$('#link'),
calm=matchMedia('(prefers-reduced-motion: reduce)'),{min,max,sin,cos,PI,floor}=Math,
tau=2*PI,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),
uid=()=>Date.now()*4096+rand()%4096,
rand=()=>crypto.getRandomValues(new Uint32Array(1))[0],
same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),
whole=(x,m=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(x)&&x>=0&&x<=m,
ok=(s,n)=>typeof s==='string'&&s.length<=800&&s.trim()===s&&/[^\s\p{Cf}]/u.test(s)&&
 !/[\x00-\x1f\x7f\u2028-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s)&&G.letters(s).length<=n,
fits=v=>G.write(v).length<=4096,iso=s=>'\u2068'+s+'\u2069',
fmt=(s,x)=>s.replace('{}',()=>iso(x)),name=r=>r[3]===3?r[4][0]:r[1],
row=(id,s)=>[id,s,0,0,[],0],added=r=>r[0]>12,
fresh=n=>(floor(abs(n)/1000000)+1)*1000000+rand()%1000000,abs=Math.abs,
key=v=>'milk:'+v[0],tag='¿me traes leche?'
let d,base,mode,run,solo,away=false,busy=false,file,ac,muted=false,raf,t=0,last=0,flash,job,serial=0
// One revision for a question or answer. A signed revision for putting it in or taking it out.
function valid(v){
 if(!Array.isArray(v)||v.length!==5)return false
 let [id,a,b,rows,end]=v
 return whole(id)&&[a,b].every(x=>x===''||ok(x,14))&&Array.isArray(rows)&&rows.length>0&&rows.length<=12&&
 rows.every(r=>{
  if(!Array.isArray(r)||r.length!==6)return false
  let [i,s,n,k,o,m]=r
  return whole(i)&&i>0&&ok(s,28)&&whole(n,1e14)&&whole(k,4)&&Array.isArray(o)&&
   (k===1||k===2?o.length>=1&&o.length<=3:o.length===+(k===3))&&o.every(x=>ok(x,28))&&
   whole(abs(m),1e14)&&Number.isInteger(m)&&(!m||!k||k===3)&&(!k||n>0)
 })&&new Set(rows.map(r=>r[0])).size===rows.length&&rows.some(r=>!added(r))&&
 (end===null||Array.isArray(end)&&end.length===2&&end.every((s,i)=>s===''||ok(s,i?12:28)))
}
function join(a,b){
 if(!same(a.slice(0,3),b.slice(0,3))||!same(a[3].filter(r=>!added(r)).map(r=>r.slice(0,2)),b[3].filter(r=>!added(r)).map(r=>r.slice(0,2))))return
 let rows=new Map(a[3].map(r=>[r[0],r]))
 for(let r of b[3]){
  let p=rows.get(r[0])
  if(p&&p[1]!==r[1])return
  function rank(x){
   return [floor(x[2]/1e6),[1,0,2,3,4][x[3]],x[2],abs(x[5]),JSON.stringify(x)]
  }
  if(!p){rows.set(r[0],r);continue}
  let l=rank(r),h=rank(p),j=l.findIndex((x,i)=>x!==h[i])
  if(j>=0&&l[j]>h[j])rows.set(r[0],r)
 }
 return [...a.slice(0,3),Array.from(rows.values()).sort((x,y)=>x[0]-y[0]),null]
}
function save(v){
 d=v
 if(v[4])return
 if(v[0]!==solo)try{
  for(let k of Object.keys(localStorage))if(/^(paid:)?milk:\d+$/.test(k)){
   try{if(Date.now()-JSON.parse(localStorage[k])[0]>172800000)localStorage.removeItem(k)}catch{}
  }
  localStorage.setItem(key(v),JSON.stringify([Date.now(),v]))
 }catch{bad.textContent='este navegador no puede guardar la canasta. guarda el enlace más reciente.'}
 if(fits(v))try{history.replaceState(null,'','#'+G.write(v))}catch{}
}
function merge(v){
 if(v[4]||v[0]===solo)return v
 try{
  let [time,b]=JSON.parse(localStorage.getItem(key(v)))
  if(!whole(time)||Date.now()-time>172800000||!valid(b)||b[4])return v
  let j=join(v,b)
  if(!j||j[3].length>12||!fits(j)){
   bad.textContent='las dos listas no caben en un solo enlace. guarda los dos. vamos a comprar con esta lista.'
   solo=v[0];return v
  }
  if(!same(j,v))bad.textContent='dos enlaces, una sola canasta. pasa esta lista.'
  return j
 }catch{return v}
}
function el(p,k,s=''){
 let b=document.createElement(k);b.textContent=s;p.append(b);return b
}
function btn(p,s,f,go=false){
 let b=el(p,'button',s);b.type='button';b.onclick=f
 if(go)b.className='go'
 return b
}
function clear(){
 file=null;serial++;info.replaceChildren();box.hidden=true;box.value=''
 for(let b of document.querySelectorAll('.film'))b.textContent='en video'
}
function send(v){
 if(!v[4]){
  let j=merge(v)
  if(!same(j,v)){save(j);shop();v=j}
 }
 if(!fits(v)){info.textContent='no cabe todo en un enlace. acorta algún nombre o decide primero qué llevar en su lugar.';return}
 G.send(location.origin+'/es/milk/you/#'+G.write(v),{info,box})
}
function close(){
 job?.abort()
 if(D.open)D.close()
 $('section').append(foot);clear()
}
function dialog(s){
 clear();form.replaceChildren();D.append(foot);$('#title').textContent=s
 form.onsubmit=e=>e.preventDefault();form.oninput=clear
 D.showModal();D.scrollTop=0
}
G.fit(D)
$('#back').onclick=close
D.oncancel=e=>{e.preventDefault();close()}
function field(p,s,n=28,multi=false){
 let b=el(el(p,'label',s),multi?'textarea':'input')
 b.dir='auto';b.autocomplete='off'
 if(multi)b.rows=5
 b.read=()=>{
  let x=b.value.trim()
  if(x&&!ok(x,n))fail(b)
  return x
 }
 return b
}
function fail(b,s='una cosa por línea, hasta 28 letras.'){
 info.textContent=s;b.focus();b.scrollIntoView({block:'nearest'});throw null
}
function act(p,s,f,go=false){
 let b=btn(p,s,()=>{if(!busy)try{f()}catch(e){if(e!==null)throw e}},go)
 return b
}
function share(p,get,f){
 act(p,'enviar',f,true)
 act(p,'en video',()=>film(get())).className='film'
}
$('#make').onclick=()=>{
 dialog('¿me traes…?')
 let list=field(form,'una cosa por línea o separadas por comas · hasta 12 cosas · 28 letras cada una',28,true)
 list.placeholder='leche\npan\nlimones'
 let pair=el(form,'div');pair.className='pair'
 let a=field(pair,'quién pide · opcional',14),b=field(pair,'quién va · opcional',14)
 el(form,'small','nombres de hasta 14 letras. en el video aparecen también huevos y una dona.')
 function draft(){
  let raw=list.value.trim(),rows=raw.split(/\r?\n/)
  if(rows.length===1){
   let depth=0,line=''
   rows=[]
   for(let i=0;i<raw.length;i++){
    let c=raw[i]
    if(c==='(')depth++
    if(c===')'&&depth)depth--
    if(c===','&&!depth&&!(/\d/.test(raw[i-1])&&/\d/.test(raw[i+1]))){
     rows.push(line);line=''
    }else line+=c
   }
   rows.push(line)
  }
  let x=rows.map(s=>s.trim().replace(/^(?:(?:[-–—*]\s+|[•◦▪☐☑☒✓✔✅🔲○●]|\[[ xX✓]?\])\uFE0F?\s*)+/u,'').trim()).filter(Boolean)
  if(!x.length||x.length>12)fail(list,'de una a doce cosas, por favor.')
  if(!x.every(s=>ok(s,28)))fail(list)
  for(let f of [a,b])if(f.value.trim()&&!ok(f.value.trim(),14))fail(f,'hasta 14 letras por nombre.')
  return [uid(),a.read(),b.read(),x.map((s,i)=>row(i+1,s)),null]
 }
 function make(pass){
  let v=draft()
  if(!fits(v))return fail(list,'un poco más corto para que quepa en el enlace, por favor.')
  close();bad.textContent=''
  if(location.hash)try{history.pushState(null,'','#'+G.write(v))}catch{}
  save(v);shop()
  if(pass)send(d)
 }
 share(form,draft,()=>make(true))
 act(form,'ya en la tienda',()=>make(false))
 list.focus()
}
function commit(r,next,pass=false){
 let v=merge(d)
 let p=r&&v[3].find(x=>x[0]===r[0])
 if(r&&!same(p,r)||!r&&v[3].length>=12){
  close();save(v);shop();Y.textContent='cambió la lista. revísala antes de volver a intentarlo.';return
 }
 let rows=r?v[3].map(x=>x===p?next:x):[...v[3],next]
 v=[...v.slice(0,3),rows,null]
 if(!fits(v)){
  info.textContent='no cabe todo en un enlace. acorta algún nombre o decide primero qué llevar en su lugar.'
  info.scrollIntoView({block:'nearest'});return
 }
 close();save(v);shop()
 if(pass)send(d)
 return true
}
function extra(again=false){
 dialog('ah, y')
 if(again)el(form,'p','esa bolsa ya está cerrada. ¿mandamos solo esto?')
 let b=field(form,'una cosa más · 28 letras')
 function add(){
  let x=b.read()
  if(!x)return fail(b)
  if(again){
   let v=[uid(),d[1],d[2],[row(1,x)],null]
   if(!fits(v))return fail(b,'un poco más corto para que quepa en el enlace, por favor.')
   close();base=null
   try{history.pushState(null,'','#'+G.write(v))}catch{}
   save(v);shop();send(d);return
  }
  commit(null,row(uid(),x),true)
 }
 let go=act(form,'añade y envía',add,true)
 form.onsubmit=e=>{e.preventDefault();go.click()};b.focus()
}
function ask(r){
 let [i,s,v,k,o]=r
 dialog(k===1?'en vez de…':k===2?'lo que prefieras':"no hay")
 el(form,'p',s).dir='auto'
 function set(m,x=[],picked=0,pass=true){
  commit(r,[i,s,fresh(v),m,x,picked],pass)
 }
 if(k===1||k===2){
  el(form,'small',k===1?'elige una opción y responde, o deja que decida quien está en la tienda.':'toca lo que vas a poner en la canasta.')
  for(let x of o)btn(form,x,()=>set(3,[x],k===2?1:0,k===1),true).dir='auto'
  if(k===1)btn(form,'elige tú',()=>set(2,o))
  btn(form,'no lo lleves',()=>set(4))
  btn(form,'ya lo encontré',()=>set(0,[],1,false))
  return
 }
 let fields=['sí hay','o','o'].map(x=>field(form,x))
 el(form,'small','hasta 28 letras por opción. manda la pregunta a casa.')
 act(form,'pregunta en casa',()=>{
  let a=fields.map(x=>x.read()).filter(Boolean)
  if(!a.length)fail(fields[0],'¿qué otras opciones hay?')
  set(1,a)
 },true)
 btn(form,'no lo lleves',()=>set(4,[],0,false))
 if(k)btn(form,'volver a lo pedido',()=>set(0,[],0,false))
}
const bought=v=>v[3].filter(r=>r[5]>0)
const printed=new Map()
function remember(v){
 let ids=v[3].map(r=>r[0])
 printed.set(v[0],ids)
 try{localStorage.setItem('paid:'+key(v),JSON.stringify([Date.now(),ids]))}catch{}
}
function sale(v){
 try{
  let [time,ids]=JSON.parse(localStorage.getItem('paid:'+key(v)))
  if(whole(time)&&Date.now()-time<=172800000&&Array.isArray(ids)&&ids.length<=12&&ids.every(i=>whole(i)))return ids
 }catch{}
 return printed.get(v[0])
}
function screen(m,h,s){
 mode=m;run=null;flash=null;t=0;clear();L.replaceChildren();T.replaceChildren()
 title.textContent=h;Y.textContent=s;$('#make').hidden=m==='scan'||m==='pack'
 if(m!=='shop'&&m!=='ticket')bad.textContent=''
 if(m==='shop')base=null
 else{title.focus({preventScroll:true});scrollTo(0,0)}
}
function shop(){
 let [id,a,b,rows]=d
 let count=bought(d).length
 screen('shop',tag,[a&&fmt('pide · {}',a),b&&fmt('compra · {}',b),count+' / '+rows.length].filter(Boolean).join(' · '))
 C.setAttribute('aria-label','faltan diez para las nueve. lluvia en el vidrio. una caja de autocobro con lentes rojos.')
 if(rows.some(r=>r[3]===1))Y.append('\nelige otra opción y manda la respuesta.')
 else Y.append('\ntoca para ponerlo en la canasta. vuelve a tocar para sacarlo.')
 let left=rows.filter(r=>r[5]<=0&&r[3]!==4)
 if(rows.length>4){
  let jump=btn(L,left.length?left.length+' por comprar · '+iso(name(left[0])):'todo listo · a la caja',()=>{
   if(!left.length)return checkout()
   let row=$('#r'+left[0][0])
   row.focus({preventScroll:true});row.scrollIntoView({block:'center'})
  })
  jump.className='jump'
 }
 for(let r of rows){
  let [i,s,v,k,o,m]=r,div=el(L,'div'),open=k===1||k===2||k===4
  div.className='row'+(added(r)?' added':'')
  let b=btn(div,'',()=>{
   if(open)return ask(r)
   let y=b.getBoundingClientRect().top
   if(!commit(r,[i,s,v,k,o,(m>0?-1:1)*fresh(m)]))return
   let target=$('#r'+i)
   if(target){target.focus({preventScroll:true});scrollBy(0,target.getBoundingClientRect().top-y)}
   if(m<=0){flash=name(r);t=0;play([[0,330]])}
  })
  b.className='tick';b.id='r'+i
  if(!open)b.setAttribute('aria-pressed',m>0)
  let txt=el(b,'span')
  if(added(r))el(txt,'small','ah, y')
  el(txt,'bdi',name(r))
  if(k)el(txt,'small',['','elige otra opción','a tu gusto · elige una opción',fmt('en vez de {}',s),'se queda en la tienda'][k])
  let more=btn(div,open?'cambiar':'¿no hay?',()=>ask(r))
  more.className='ask';more.setAttribute('aria-label',fmt(open?'cambiar {}':"no hay {}",name(r)))
 }
 let ids=sale(d),late=ids&&rows.filter(r=>!ids.includes(r[0]))
 if(late?.length)Y.append('\ndespués del recibo · '+late.map(r=>iso(name(r))).join(' · '))
 if(rows.length<12)btn(T,'ah, y',()=>extra(!!sale(d)))
 btn(T,'a la caja',checkout,true)
 btn(T,'solo el recibo',()=>printBag(''))
 el(T,'br');share(T,()=>d,()=>send(d))
 el(T,'small','deja esta página abierta en la tienda. puede que el video necesite señal.')
 el(T,'small','si se cruzan dos enlaces, abre los dos aquí y manda el nuevo. la lista se guarda en el enlace y en este teléfono.')
 btn(T,'borrar de aquí',()=>{
  dialog('¿borrar la lista de este teléfono?')
  el(form,'p','los enlaces que ya mandaste seguirán funcionando.')
  btn(form,'borrar',()=>{
   printed.delete(d[0])
   try{localStorage.removeItem(key(d));localStorage.removeItem('paid:'+key(d))}catch{info.textContent='no se pudo borrar la lista de este navegador.';return}
   close();history.replaceState(null,'','/milk/');load()
  })
 })
 paint()
}
// Exact words only. Nothing is inferred from part of a line.
const food=new Map()
;['milk|leche','bread|pan','baguette|barra de pan','eggs|huevos','lemon|limón|limon','lemons|limones','apples|manzanas','orange|naranja','tomatoes|tomates','butter|mantequilla','coffee|café','tea|té','rice|arroz','pasta|espaguetis','flour|harina','sugar|azúcar','salt|sal','cheese|queso','carrots|zanahorias','bananas|plátanos|bananos','potatoes|papas|patatas','onions|cebollas','garlic|ajo','lettuce|lechuga','pears|peras','grapes|uvas','chocolate','honey|miel','olive oil|aceite de oliva','jam|mermelada','doughnut|donut|dona|rosquilla|a doughnut|two doughnuts|una dona|dos donas'].forEach((s,i)=>s.split('|').forEach(x=>food.set(x,i)))
const plain=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')
for(let [x,k] of food)food.set(plain(x),k)
;['leches','panes|bolillo|pan de molde','baguettes','egg|huevo','limon','limones','apple|manzana','oranges|naranjas','tomato|tomate|jitomate|jitomates','mantequillas','cafe','te','','espagueti|fideos','','','','','carrot|zanahoria','banana|platano|banano|bananas|guineos','potato|papa|patata','onion|cebolla','ajos','lechugas','pear|pera','grape|uva','','','','','doughnuts|donuts|donas|rosquillas','avocado|avocados|aguacate|aguacates|palta|paltas','tortillas|corn tortillas|tortillas de maiz','beans|black beans|frijoles|frijoles negros|frijol|porotos|alubias|judias'].forEach((a,i)=>{
 if(a)for(let x of a.split('|'))food.set(x,i)
})
function kind(s){
 let x=plain(s).replace(/[.!?¿¡,;:]+$/u,'').replace(/\s*\([^()]*\)\s*$/u,'').trim()
 x=x.replace(/^(?:\d+(?:[.,]\d+)?\s*(?:x\s*|(?:kg|g|l|ml)\s+(?:de\s+)?)?|(?:a|an|one|two|un|una|dos)\s+)/u,'')
 return food.get(x.trim())
}
const lines=[
 'leche. ya decía yo.',
 'pan. reconocería ese crujido hasta dentro de la bolsa.',
 'una baguette. no cabe. nunca cabe. tú pásala.',
 'huevos. voy a parar la banda.',
 'un limón. lo huelo desde aquí.',
 'limones. me llega el olor por los agujeritos de la bolsa.',
 'manzanas. siempre vuelven a mí rodando.',
 'una naranja. de ese color era mi foquito.',
 'tomates. aquí a un ladito, que no los aplasten.',
 'mantequilla. con esta sí me apuro.',
 'café. estoy aquí hasta las diez. por si pasas.',
 'té. extraño la parte en que me preguntan «¿y tú?».',
 'arroz. conozco esa lluvia.',
 'pasta. la oigo hasta con la caja cerrada.',
 'harina. ya nevó en mis lentes.',
 'azúcar. ahí está otra vez ese crujidito.',
 'sal. fue lo primero que aprendí a leer.',
 'queso. le redondeé la esquina para que no te rompa la bolsa.',
 'zanahorias. las hojas por fuera, por favor. me alegran la vista.',
 'plátanos. esa estampita me la sé de memoria.',
 'papas. se vino un pedacito de campo.',
 'cebollas. son los lentes. se me empañan.',
 'ajo. lo reconocí antes del bip.',
 'lechuga. la oí llegar.',
 'peras. les gusta viajar acostadas.',
 'uvas. yo vigilo a la que se soltó.',
 'chocolate. conozco ese papel de aluminio.',
 'miel. esa tapa y yo ya somos viejas conocidas.',
 'aceite de oliva. qué bonita se ve la luz a través de la botella.',
 'mermelada. tiene la etiqueta un poco torcida. yo también.',
 'por el agujerito alcanzo a ver el reloj.',
 'aguacates. yo pongo el freno.',
 'tortillas. me dejaron calientito el vidrio.',
 'frijoles. conozco ese sonidito.'
]
function checkout(){
 dialog('¿vamos a la caja?')
 let no=d[3].filter(r=>r[5]<=0)
 if(no.length)el(form,'small','esto se queda en la tienda, incluidos los cambios que siguen sin respuesta.')
 btn(form,'escanear todo',()=>{
  if(!current())return
  close();start(false)
 },true)
 btn(form,'volver a la lista',close)
 for(let r of no)el(form,'p',name(r)).dir='auto'
}
function start(home){
 let a=bought(d).map(name)
 if(home&&d[4][0])a.push(d[4][0])
 screen(home?'home':'scan',home?'home':'caja de autocobro',home?'':'hay algo en mi báscula. ah. mis lentes.')
 C.setAttribute('aria-label',home?'una bolsa de papel sobre la barra de la cocina.':'la caja de autocobro recoge sus lentes de la báscula.')
 run={a,i:-1,at:home?.3:2.15,last:-2}
 btn(T,home?'ver el recibo':'ir a la bolsa',finish)
 if(!home)btn(T,'volver a la lista',shop)
 if(!home)play([[0,415]])
 if(calm.matches&&a.length){
  let next=btn(T,home?'sacar algo':'siguiente',()=>{
   if(!run)return
   run.at=t;advance();paint()
   if(run&&run.i===run.a.length-1){next.remove();T.firstChild.focus()}
  },true)
  T.prepend(next);paint()
 }
 else paint()
 scrollTo(0,0)
}
function advance(){
 let r=run,home=mode==='home'
 if(!r||t<r.at)return
 let s=r.a[++r.i]
 if(!s)return finish()
 let line=!home&&r.i-r.last>=2&&lines[kind(s)]
 if(line)r.last=r.i
 let last=home&&r.i===r.a.length-1&&d[4][0]
 r.since=t;r.at=t+(last?3:home?1.25:line?max(2.6,line.length/16):1.15)
 Y.textContent=home?iso(s):iso(s)+(line?'\n'+line:'')
 if(!home)play([[0,975]])
}
function finish(){
 if(mode==='home')return receipt()
 screen('pack','¿y eso que no venía en la lista?','')
 let x=field(L,'en el recibo · opcional · 28 letras')
 act(T,'imprimir recibo',()=>printBag(x.read(),x),true)
 btn(T,'volver a la lista',shop)
 paint()
}
function current(){
 let v=merge(d)
 if(same(v,d))return true
 close();save(v);shop();Y.textContent='cambió la lista. échale un vistazo antes de pasar por la caja.'
 title.focus();return false
}
function printBag(extra,input){
 if(!current())return
 let rows=d[3].map(([i,s,n,k,o,m])=>[i,s,1,k===3?3:0,k===3?o:[],+(m>0)])
 let v=[...d.slice(0,3),rows,[extra,'']]
 if(!fits(v)){
  info.textContent='no cabe en el enlace del recibo. acorta el nombre de lo que agregaste o resuelve un cambio.'
  input?.focus();info.scrollIntoView({block:'nearest'});return
 }
 base=d;d=v;remember(d)
 try{history.pushState({basket:base},'','#'+G.write(d))}catch{}
 play([[0,630],[.18,890]]);receipt(true)
}
function receipt(mine=false){
 let [id,a,b,rows,[gift,total]]=d
 screen('ticket',mine?'todo en la bolsa':'en la barra de la cocina',[b&&fmt('de {}',b),a&&fmt('para {}',a)].filter(Boolean).join(' · '))
 C.setAttribute('aria-label',mine?'está encendida la luz de arriba de la caja.':'la bolsa está vacía. todo está sobre la barra de la cocina.')
 let ticket=el(L,'div');ticket.className='ticket'
 for(let r of rows){
  let p=el(ticket,'p')
  if(added(r))el(p,'small','ah, y')
  if(r[5]<=0)p.append(fmt('fuera de la bolsa · {}',r[1]))
  else if(r[3]===3)p.append('{new} en vez de {old}'.replace(/\{(new|old)\}/g,(_,k)=>iso(k==='new'?name(r):r[1])))
  else p.append(fmt('en la bolsa · {}',name(r)))
 }
 if(total)el(ticket,'p',fmt('total · {}',total))
 if(gift){el(ticket,'small','y eso que no venía en la lista');el(ticket,'p',gift).className='treat';ticket.lastChild.dir='auto'}
 if(mine){
  btn(T,'enviar recibo a casa',()=>send(d),true)
  btn(T,'volver a la lista',()=>{let v=base;base=null;save(merge(v));shop();title.focus()})
 }else{
  btn(T,'volver a vaciar la bolsa',()=>{play([[0,330]]);start(true)})
  btn(T,'ah, y',()=>extra(true))
 }
 paint()
}
function load(){
 close();hush();bad.textContent='';base=solo=null
 let v
 if(location.hash||location.pathname.includes('/you'))try{
  v=G.read();if(!valid(v)||!fits(v))throw 0
 }catch{v=null;bad.textContent="falta parte del enlace. aquí tienes una lista de muestra."}
 if(!v){
  let x=['leche','baguette','café','limones','huevos'].map((s,i)=>row(i===4?13:i+1,s))
  v=[uid(),'','',x,null]
 }
 d=v
 if(d[4]){
  remember(d)
  let basket=history.state?.basket
  if(valid(basket)&&!basket[4]&&basket[0]===d[0]){base=basket;receipt(true)}
  else start(true)
 }
 else{let j=merge(v);if(j&&location.hash)save(j);shop()}
}
function sound(events,seconds){
 let hz=48000,b=new AudioBuffer({numberOfChannels:1,length:Math.ceil(seconds*hz),sampleRate:hz}),a=b.getChannelData(0)
 for(let [at,f] of events)for(let j=0;j<hz*.22;j++){
  let x=j/hz,w=x*tau*f
  a[Math.round(at*hz)+j]+=.3*min(1,x*110)*Math.exp(-22*x)*(sin(w)+.24*sin(w*2.01))
 }
 return b
}
function hush(){G.close(ac);ac=null;G.loud(false)}
let loud=false
function play(events){
 if(muted||away||busy)return
 let ctx
 function retry(){
  if(ac!==ctx)return
  mute(true);$('#sound').textContent='probar sonido'
 }
 try{
  if(ac&&['closed','interrupted'].includes(ac.state))hush()
  if(loud)G.loud(true)
  ctx=ac=ac||new (window.AudioContext||window.webkitAudioContext)()
  ctx.onstatechange=()=>{if(ctx.state==='interrupted')retry()}
  let s=ctx.createBufferSource()
  s.buffer=sound(events,.5);s.connect(ctx.destination)
  if(ctx.state==='running'){s.start();return}
  let z=ctx.createBufferSource()
  z.buffer=ctx.createBuffer(1,1,ctx.sampleRate);z.connect(ctx.destination);z.start()
  let began=performance.now()
  ctx.resume().then(()=>{
   if(ac===ctx&&ctx.state==='running'&&performance.now()-began<400)s.start()
  }).catch(retry)
  setTimeout(()=>{if(ctx.state!=='running')retry()},800)
 }catch{ctx=ac;retry()}
}
function mute(m){
 muted=m;loud=!m;$('#sound').textContent=m?'silencio':'sonido'
 $('#sound').setAttribute('aria-pressed',!m)
 if(m)hush();else play([[0,560]])
}
$('#sound').onclick=()=>mute(!muted)
// The late shift. All measurements here are on a 420-wide drawing.
let c
const ink='#172f38',paper='#fff2ce',red='#df5041',gold='#ffc458',mint='#88d0b6',sea='#277979'
function at(x,y,r=0,z=1){c.save();c.translate(x,y);c.rotate(r);c.scale(z,z)}
function pop(){c.restore()}
function rect(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(!r||!c.roundRect)return c.fillRect(x,y,w,h)
 c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
}
function dot(f,x,y,w,h=w,r=0){c.beginPath();c.ellipse(x,y,w,h,r,0,tau);c.fillStyle=f;c.fill()}
function path(f,s,n){
 let p=new Path2D('M'+s)
 if(n){c.strokeStyle=f;c.lineWidth=n;c.stroke(p)}else{c.fillStyle=f;c.fill(p)}
}
function text(s,x,y,n,f=ink,w=380){
 c.direction=G.way(s);c.textAlign='center';c.fillStyle=f;c.font='500 '+n+'px Jost,system-ui,sans-serif';c.fillText(s,x,y,w)
}
function grad(y,h,...a){
 let g=c.createLinearGradient(0,y,0,h);a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g
}
function glow(x,y,r){
 let g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,'#ffdc80b0');g.addColorStop(1,'#ffb34300');dot(g,x,y,r)
}
function item(s,x,y,z=1,a=0){
 at(x,y,a,z)
 let k=kind(s),f=[paper,'#db863d',gold,paper,gold,gold,red,'#ff942c',red,gold,'#6c4034',sea,paper,red,paper,'#91bad8',mint,gold,'#f78533',gold,'#ce965a','#d99060',paper,'#78b851','#b9c85b','#84598c','#703b2b',gold,'#6f8d46',red,'#e68739'][k]
 dot('#22162f44',0,18,21,4)
 if(k===undefined){
  path('#d5904c','-25 -25l7 4 7-4 7 4 7-4 7 4 7-4 8 4V18H-25Z')
  rect('#ebb974',-22,-17,40,35);rect(paper,-24,-13,46,25)
  let a=G.fold(s,10,3)
  a.forEach((x,i)=>text(x,-1,2+(i-(a.length-1)/2)*8,8,ink,43))
 }else if(k===0||k===28){
  path(f,'-6 -26h12v10q8 5 8 12v19q0 4-5 4H-9q-5 0-5-4V-4q0-7 8-12Z')
  rect(k?gold:red,-8,-27,16,6,2);rect(k?paper:sea,-14,-3,28,14)
  dot(k?sea:paper,0,4,4);rect('#ffffff80',-10,-10,3,9)
 }else if(k===1||k===2){
  at(0,-4,.43,k===2?1:.82)
  let w=k===1?18:10
  dot('#aa502c',0,0,w,33);dot(f,-1,-2,w-1,30)
  for(let j=-2;j<=2;j++)dot(paper,-1,j*9,w*.68,2,-.48)
  pop()
 }else if(k===3){
  for(let i=-1;i<=1;i++)dot(paper,i*14,-3,7,12)
  rect('#86a6b9',-23,-3,46,17,4);rect('#becfd1',-25,-4,50,5)
 }else if(k===17){
  path(gold,'-21 -6L18 -19V16H-21Z');path('#ffeb8b','-21 -6L13 -21L21 -6Z')
  for(let x of [-13,0,11])dot('#df8e28',x,4+sin(x)*5,4)
 }else if(k===18||k===19){
  for(let i of [-1,0,1]){
   at(i*7,0,i*.32)
   if(k===18){dot('#559450',0,-20,4,10);path(f,'-6 -14H6L0 22Z')}
   else{path('#c98527','-12 -16Q-6 10 15 13Q-16 22-12 -16');path(f,'-12 -18Q-5 8 15 12Q-17 17-12 -18')}
   pop()
  }
 }else if(k===31){
  dot('#356543',0,0,16,22,.3);dot('#b4cf62',0,0,13,19,.3)
  dot('#915036',-2,5,8);dot('#d78751',-4,2,3)
 }else if(k===32){
  for(let j=0;j<4;j++)dot(j%2?paper:gold,0,7-4*j,23,10)
  for(let j=0;j<7;j++)dot('#c18132',sin(j*5)*13,-5+cos(j*2)*5,2,1)
 }else if(k===33){
  rect(red,-16,-19,32,36,4)
  for(let y of [-19,15])rect(paper,-17,y,34,4)
  for(let j of [-1,0,1])dot(ink,8*j,-2+j%2*4,4,6,.6)
 }else if(k===30){
  for(let [y,f] of [[4,'#b65c30'],[0,'#eda455'],[-3,'#fa9d9f']]){
   c.beginPath();c.arc(0,y,20,0,tau);c.moveTo(7,y);c.arc(0,y,7,0,tau);c.fillStyle=f;c.fill('evenodd')
  }
  for(let i=0;i<17;i++)dot(i%2?paper:ink,14*cos(i*2.4),14*sin(i*2.4)-3,2,.9,i)
 }else if(k>=4&&k<=8||k>=20&&k<=25){
  for(let i=0;i<(k===25?9:k===23?5:2);i++){
   let u=sin(i*2.2)*10,v=cos(i*2.2)*10
   dot(f,u,v,k===25?7:12,k===25?7:14,i);dot('#ffffff65',u-4,v-5,3,2)
  }
  dot('#397447',7,-18,10,4,-.5)
 }else{
  rect(f,-16,-20,32,38,4);rect('#00000029',10,-18,6,34)
  rect(k===27||k===29?red:ink,-16,-21,32,5)
  rect('#fff2c7',-15,-11,29,20);text(s,0,3,10,ink,27)
 }
 pop()
}
function room(t,home){
 rect(grad(0,190,'#172e4c','#41688c','#efaa68'),0,0,420,252)
 for(let j=0;j<9;j++){
  let x=j*25,y=50+sin(j*23)*18
  rect(j%2?'#1f3b54':'#2d4c68',x,y,25,100)
  for(let i=0;i<8;i++)if((i+j)%3)rect(i%2?gold:'#ff905d',x+5+i%2*10,y+6+floor(i/2)*15,5,8)
 }
 rect('#163247',0,133,218,65)
 for(let j=0;j<100;j++)rect(j%3?'#638db2aa':'#feca7999',j*67%210,135+j*17%54,2+j%11,1.5)
 for(let j=0;j<108;j++){
  let x=j*97%212,y=(j*67+t*(62+j%4*21))%183
  path('#cdf7ff80',x+' '+y+'l-2 7',1)
 }
 rect(ink,60,0,6,190);rect(ink,0,103,220,6)
 rect(ink,198,0,222,194)
 for(let i=0;i<4;i++){
  rect('#c77b45',208,i*46,212,44)
  rect(grad(0,170,'#fff49c','#eb8750'),209,i*46,211,6)
  for(let j=0;j<11;j++){
   let x=213+j*19,y=i*46+40,h=14+(j*7+i*3)%17
   rect([sea,red,'#763834',gold,paper][(i+j)%5],x,y-h,15,h,3)
   rect('#fff5c89c',x,y-h+4,14,7);rect(ink,x,y-h,14,3)
  }
  rect('#673737',208,i*46+40,212,5)
 }
 if(home){
  rect('#e2a856',195,0,225,180);rect('#c46a45',200,0,102,150,4);rect('#c46a45',308,0,106,150,4)
  for(let x of [287,322])dot(gold,x,126,6)
  rect(ink,90,0,3,49);glow(92,73,100);dot(paper,92,68,14);path(red,'44 65Q91 -8 140 65Z')
 }else{
  for(let i=0;i<10;i++){let f=i%2?paper:red;rect(f,21*i,0,21,19);dot(f,i*21+10.5,19,10.5,9)}
  rect(ink,76,43,107,49,8);rect('#f9bc73',79,46,101,43,6);rect('#3e3943',81,48,97,39,5)
  text('8:50',129,77,29,'#ffdf97');glow(120,74,67)
 }
 rect(ink,0,home?137:178,420,100);rect(grad(home?140:181,242,home?'#efb766':'#bce2cf',home?'#be6740':'#518a87'),0,home?140:182,420,home?100:58)
 rect('#ffce87',0,240,420,3)
 for(let i=0;i<44;i++)rect('#fffedf35',i*137%420,187+i*13%51,2+i%55,1)
}
function glasses(x,y,r){
 at(x,y,r)
 for(let j of [-1,1]){
  dot('#cff3cf15',j*25,0,22,19)
  c.strokeStyle='#f06649';c.lineWidth=5;c.beginPath();c.ellipse(j*25,0,22,19,0,0,tau);c.stroke()
  path('#fff7d794',(j*25-14)+' -5q2-7 10-8',2)
 }
 path(red,'-5 -4h10M-53 -6h7M46 -6h7',5);pop()
}
function till(t,talk,lamp,lift){
 rect(ink,378,36,9,152);rect('#8da89d',380,36,3,152)
 rect(ink,363,14,39,46,9);rect(lamp?gold:'#954949',367,18,31,32,8)
 if(lamp){glow(382,31,66);rect(paper,371,21,20,13,5)}
 dot('#1a343b77',271,216,101,12)
 rect(ink,212,111,132,108,12);rect(sea,217,111,122,100,9)
 for(let i=0;i<6;i++)rect(ink,305,165+i*6,26,3)
 rect(ink,228,170,64,12,4);rect(paper,235,176,49,26)
 for(let i=0;i<5;i++)rect('#a27757',240,180+i*4,i===3?20:36,1)
 rect(ink,123,203,116,17,5);rect('#e4dcba',118,195,121,12,5);rect('#739090',123,204,113,3)
 at(275,99,-.044+.033*sin(t*2))
 rect(ink,-50,-73,100,36,13);rect('#ece0b6',-43,-69,88,28,11)
 for(let i=0;i<3;i++)path('#967f59',(-34+i*6)+' -67q-7 9 0 16',1)
 rect('#13333b',-85,-56,170,121,23);rect('#e5b16c',-81,-54,162,114,20)
 rect('#fff0bb',-81,-54,162,108,20);rect(sea,-75,-48,150,98,17)
 rect(ink,-69,-43,138,86,14)
 for(let i=0;i<20;i++)rect('#5cbda21c',-63,-39+i*4,126,1)
 for(let j of [-1,1]){
  let x=j*25
  let blink=cos(t*2.5+2)>.99
  dot(mint,x-5+sin(t*2)*3,-3,7,blink?1:10)
  if(!blink)dot(paper,x-6+sin(t*2)*3,-7,2.3)
  path(mint,(x-11)+' '+(-26-5*j)+'q12 -4 22 1',3)
  dot('#f99874',j*48,13,6,3)
 }
 if(talk)dot(mint,0,25,8,3+2*sin(t*22))
 else path(mint,'-10 25q10 5 20-2',2.4)
 if(lift===1)for(let j of [-1,1])for(let i=0;i<12;i++)dot(gold,j*(53+13*sin(i*.24)),i*4-6,1.3)
 if(lift===1)glasses(0,-3,0)
 pop()
 if(lift<1)glasses(170+105*lift,184-88*lift,.12*(1-lift))
}
function stage(g,t,arr,home=false,s=null,p=1,lamp=false,lift=1){
 c=g;at(0,0,0,g.canvas.width/420);c.lineJoin=c.lineCap='round'
 room(t,home)
 if(home){
  for(let j=0;j<3;j++)rect('#89453555',0,153+j*36,420,2)
  dot('#60293255',344,219,72,9)
  rect('#93512b',301,83,98,137);rect('#c98c52',311,90,78,128)
 }else{
  till(t,!!s,lamp,lift)
  rect('#732d34',12,161,108,53,8)
  path(ink,'30 166Q60 72 104 166',6)
 }
 arr.forEach((x,i)=>{
  let j=home?i%7:i%4
  item(x,home?24+j*42:32+j*23,home?163+floor(i/7)*52:148-floor(i/4)*13,home?.84:.7,sin(i*8)*.24)
 })
 if(s){
  let u=E(p)
  let j=arr.length,x=home?24+j%7*42:32+j%4*23,y=home?163+floor(j/7)*52:148-floor(j/4)*13
  let arch=sin(PI*u)
  if(home){
   let h=E(min(1,p*2)),land=E(max(0,p*2-1))
   item(s,350-140*h+(x-210)*land,155-91*h+(y-64)*land,.85+(kind(s)===30?1.45:.75)*arch,-.28*arch)
  }else item(s,x+(181-x)*(1-u),y+(1-u)*20-62*arch,.85+.46*arch,-.23*arch)
 }
 if(home){
  rect('#eeb26a',301,106,98,114)
  for(let j=0;j<8;j++)path('#eeb26a',(301+j*12)+' 107l6 -7 7 7Z')
  path('#aa693f','301 106l16 17v78l-16 19Z');path('#aa693f','398 106l-12 17v78l12 19Z')
  dot('#fcda8f',351,161,24);path('#a45732','337 160q14 24 28 0',3)
 }else{
  rect('#ba4336',12,162,108,59,7);rect('#f97946',8,158,116,12,4)
  for(let i=0;i<8;i++)rect('#713436',19+i*12,177,7,33,3)
  path(gold,'15 166H117',2)
 }
 pop()
}
function paint(){
 if(!d||away||busy)return
 let a=bought(d).map(name),home=mode==='home'||mode==='ticket'&&!base,s=null,p=0
 if(run){
  s=run.a[run.i]
  let final=home&&run.i===run.a.length-1&&d[4][0]
  p=K((t-run.since)/(final?2.15:.85))
  if(final)p=p<.3?p/.6:p<.67?.5:.5+(p-.67)/.66
  a=run.a.slice(0,max(0,run.i))
  if(calm.matches&&s){a.push(s);s=null}
 }else if(mode==='ticket'&&d[4][0])a.push(d[4][0])
 else if(flash&&!calm.matches&&t<.5){s=flash;p=t*2;a.splice(a.indexOf(s),1)}
 stage(C.getContext('2d'),calm.matches?1:t,a,home,s,p,mode==='ticket',mode==='scan'&&!calm.matches?E((t-.7)/.85):1)
}
function frame(ms){
 raf=requestAnimationFrame(frame)
 if(ms-last<32&&last)return
 let dt=last?min(.1,(ms-last)/1000):0;last=ms
 if(away||busy||G.reading()||calm.matches||!run&&t>=5)return
 t+=dt;advance();paint()
}
function refresh(){
 if(away||busy||D.open||mode!=='shop')return
 let v=merge(d)
 if(!same(v,d)){save(v);shop()}
}
addEventListener('storage',e=>{if(d&&e.key===key(d)&&e.newValue)refresh()})
G.nap(()=>{away=true;hush();job?.abort()},()=>{away=false;last=0;refresh();paint()})
calm.onchange=()=>{
 if(run)start(mode==='home')
 else paint()
}
addEventListener('hashchange',load)
document.fonts?.load('500 22px Jost').then(paint,paint)
// The invitation is made from this list, before it has been shopped.
async function camera(signal){
 if(movie)return movie
 if(navigator.onLine===false)throw 0
 let timer,stop
 try{
  let wait=new Promise((_,reject)=>{
   stop=()=>reject(0)
   signal.addEventListener('abort',stop)
   timer=setTimeout(stop,12000)
  })
  let src='/weightless/movie.js'+(attempt?'?retry='+attempt:'')
  attempt++
  movie=await Promise.race([import(src),wait])
  return movie
 }finally{
  clearTimeout(timer);signal.removeEventListener('abort',stop)
 }
}
function clip(g,t,v){
 let a=v[3].map(name),n=a.length,eggs=a.findIndex(x=>kind(x)===3)
 let i=min(n-1,floor((t-5.7)*n/5.4)),end=t>=11.1
 stage(g,t,a.slice(0,end?n:max(0,i)),false,end?'dona':a[i],
 end?E((t-11.75)/1.3):((t-5.7)*n/5.4)%1,end,1)
 c=g;at(0,0,0,g.canvas.width/420)
 rect('#133139',0,252,420,273)
 text(tag,210,287,26,paper)
 at(210,399,-.03)
 rect('#fff4d4',-183,-89,366,189)
 let line=min(32,142/n)
 for(let j=0;j<n;j++){
  let y=-68+line*j+line/2
  rect('#aac3bb',-171,y+3,342,1)
  let extra=added(v[3][j])
  let q=G.letters(extra?'ah, y '+a[j]:a[j])
  text(q.slice(0,Math.ceil(q.length*K(t*n/4-j))).join(''),0,y,min(23,line*.95),extra?'#394ba1':ink,320)
  if(j<i||end)path(red,'-110 '+(y-3)+'l220 -5',1.7)
 }
 if(t>=4)text(end?'¿y eso que no venía en la lista?':eggs<0?'ah, y huevos':'',0,86,19,'#394ba1',340)
 pop()
 if(t>11.4){
  at(350,363,sin(t*5)*.15,1.9*E((t-11.4)/.5))
  item('dona',0,0);pop()
 }
 pop()
}
async function film(v){
 let b=$(D.open?'form .film':'#tools .film'),id=serial
 if(file){
  let files=[file]
  try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
  let a=document.createElement('a')
  a.href=URL.createObjectURL(file);a.download=file.name;document.body.append(a);a.click();a.remove()
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
 }
 if(busy)return
 let work=job=new AbortController(),root=D.open?D:document.body,size={width:840,height:1050,fps:30}
 let controls=[...root.querySelectorAll('button,input,textarea')].filter(x=>x!==b)
 controls.forEach(x=>x.disabled=true)
 busy=true;hush();info.replaceChildren();box.hidden=true;b.textContent='parar · 0%';let old=b.onclick;b.onclick=()=>work.abort()
 try{
  let m,n=v[3].length
  try{m=await camera(work.signal)}
  catch{
   if(!work.signal.aborted&&id===serial){
    info.textContent='la lista sigue funcionando. prueba otra vez con el video cuando tengas señal.'
    info.scrollIntoView({block:'nearest'})
   }
   return
  }
  let audio=null
  try{audio=sound([...v[3].map((_,i)=>[5.7+i*5.4/n,975]),[11.2,630],[11.38,890]],14)}catch{}
  if(!(await m.canFilm({...size,sound:audio})).ok){
   if(!(await m.canFilm(size)).ok)throw 0
   audio=null
  }
  await document.fonts?.ready
  if(work.signal.aborted||serial!==id)throw 0
  let out=await m.film({...size,seconds:14,sound:audio,bitrate:4000000,signal:work.signal,
   draw:(g,t)=>clip(g,t,v),onProgress:p=>b.textContent='parar · '+Math.round(p*100)+'%'})
  if(!work.signal.aborted&&serial===id){
   file=new File([out.blob],'milk.mp4',{type:'video/mp4'})
   if(!audio)info.textContent='este navegador hizo el video sin sonido.'
  }
 }catch{if(serial===id&&!work.signal.aborted)info.textContent='esta vez no se pudo hacer el video. prueba con el enlace.'}
 finally{
  controls.forEach(x=>x.disabled=false);busy=false;job=null
  b.onclick=old;b.textContent=file?'enviar o guardar':'en video';paint()
 }
}
window.MILK={seconds:14,draw:(g,t)=>{
 let list=['leche','baguette','café','limones','huevos'].map((s,i)=>row(i===4?13:i+1,s))
 if(g.canvas.width<=g.canvas.height)return clip(g,t,[1,'','',list,null])
 // the picture on the link: ten to nine, and the thing that wasn’t on the list
 c=g;at(0,0,0,g.canvas.width/420);c.lineJoin=c.lineCap='round';at(-59,-21,0,1.15)
 room(1.3,false);till(1.35,false,true,2);glasses(276,111,-.04);item('dona',178,181,1.8)
 at(101,152,-.05);rect('#0f242b66',-41,-43,88,96);rect('#fff4d4',-44,-47,88,96)
 list.filter((r,i)=>i!==1).forEach((r,i)=>text(added(r)?'ah, y '+r[1]:r[1],0,-26+i*20,13.5,added(r)?'#394ba1':ink,80))
 pop();pop();pop()
}}
load();frame(0)
})()
