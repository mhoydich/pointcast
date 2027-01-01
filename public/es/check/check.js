/* Dinner’s over and the check has come in one lump. Put the lines in, tap who had what, and a hedgehog with an adding machine shares out the tax and the tip in proportion, in whole cents, so that the shares always add up to the total. The birthday person pays nothing. Replies that crossed come together in one check. It never says anything about what anybody ate, spent or tipped, never puts anybody in order, and there is nothing here to pay with. The check is in the link and nowhere else: pointcast.xyz/check/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 work=$('#work'),after=$('#after'),art=$('#art'),dialog=$('#panel'),inside=$('#inside'),
 info=$('#status'),box=$('#link'),F=$('#film'),sound=$('#sound'),
 es=/^es\b/i.test(document.documentElement.lang),locale=navigator.language||'en-US',
 {floor,min,max,sin,cos,PI,abs}=Math,seq=n=>Array.from({length:n},(_,i)=>i),
 sum=a=>a.reduce((x,y)=>x+y,0),str=JSON.stringify,iso=s=>'\u2068'+s+'\u2069',
 calm=matchMedia('(prefers-reduced-motion: reduce)')
const copy=`
pointcast|pointcast
who had the fries?|¿de quién eran las papas?
who had|¿de quién
the fries?|eran las papas?
a hedgehog in a green eyeshade works an adding machine beside a box of fries.|un erizo con visera verde usa una sumadora junto a unas papas fritas.
sound on|sonido
sound off|sin audio
retry sound|reintentar
new check|otra cuenta
table nine|mesa nueve
somebody did.|de alguien eran.
split a check|hacer cuentas
or try table nine. tap a name.|o prueba con la mesa nueve. toca un nombre.
send it|enviar
as a video|en video
save the whole check|guardar la cuenta
go back|volver
copy link|copiar
soup|sopa
pizza|pizza
lemonade|limonada
the fries|las papas
the check adds up.|la cuenta cuadra.
the fries don’t.|las papas no.
one’s behind his ear.|el erizo trae una detrás de la oreja.
everybody|la mesa
our treat · {name}|la mesa invita a {name}
the check changed. take another look.|cambió la cuenta. dale otro vistazo.
updated. send the new check.|listo. manda la cuenta nueva.
left as it was.|queda como estaba.
edit a copy|editar copia
this starts a separate check. replies to the old one stay there.|se abre otra cuenta. las respuestas de la anterior se quedan ahí.
start over? keep a link if you need this check again.|¿empezamos de nuevo? guarda el enlace si vas a necesitar esta cuenta.
start over|empezar
who’s here?|¿quién vino?
one name per line, or use commas.|un nombre por renglón o separados por comas.
up to 12 people · 12 letters each|hasta 12 personas · 12 letras por nombre
currency|moneda
decimal places|decimales
three letters or leave blank. changing the code doesn’t convert prices.|tres letras o nada. los precios no se convierten a otra moneda.
next · the check|sigue la cuenta
use 1 to 12 names, up to 12 letters each.|de 1 a 12 nombres, hasta 12 letras por nombre.
two names match. add an initial?|hay dos nombres iguales. ¿pones una inicial?
try a code like MXN or leave it blank.|usa un código como MXN o deja el espacio en blanco.
shorter names, please. leave room for 40 lines.|nombres más cortos, por favor. así caben 40 renglones.
those prices won’t fit. check the decimal places.|esos precios no caben. revisa los decimales.
the check|la cuenta
one price each. i’ll do the multiplying.|pon el precio de uno. yo multiplico.
item · 24 letters|concepto · 24 letras
how many|cuántos
price each|precio por unidad
add line|añadir
same again|otro igual
who had what?|¿para quién?
{n} of 40 · {sum}|{n} de 40 · {sum}
names and currency|nombres y moneda
save line|guardar
finish this line first.|termina este renglón primero.
remove line|quitar
cancel|volver
a shorter item, please. this still has to fit in a link.|un concepto más corto, por favor. tiene que caber en el enlace.
give this line a name, up to 24 letters.|ponle un nombre de hasta 24 letras.
a whole number from 1 to 999, please.|un número entero del 1 al 999, por favor.
use up to {d} decimal places. no grouping. maximum {max}.|hasta {d} decimales. sin separar los miles. máximo {max}.
clear|borrar selección
previous|atrás
next line|siguiente
tax and tip|impuesto y propina
edit lines|editar
still waiting for a name.|aquí falta un nombre.
{item} · tap a name or choose “everybody”.|{item} · toca un nombre o elige «la mesa».
share the rest with everyone · {n}|repartir lo que falta · {n}
nobody yet|sin nombre
the little lines|los últimos detalles
subtotal · {sum}|subtotal · {sum}
tax as printed · leave blank if included|impuesto de la cuenta · en blanco si ya está incluido
discount amount|importe del descuento
tip or service|propina o servicio
already included|ya se incluye
none|nada
amount|importe
percent|porcentaje
percent of the subtotal after discount, before tax.|porcentaje del subtotal con descuento, antes del impuesto.
our treat · this person pays nothing|hoy invita la mesa · esta persona no paga
another day|otro día
we’ll share their part equally among the others.|su parte se reparte por igual entre el resto.
the discount is bigger than the subtotal.|el descuento supera el subtotal.
use 0 to 100%, up to two decimal places.|de 0 a 100 %, con dos decimales como máximo.
i need a subtotal to share that.|necesito un subtotal para repartir eso.
total · {sum}|total · {sum}
see the split|ver reparto
back to the lines|volver a la lista
open a reply|pegar enlace
paste one or more reply links from this check.|pega uno o varios enlaces de respuesta de esta cuenta.
reply links|enlaces de respuesta
see replies|ver cambios
use whole reply links from this check.|usa enlaces de respuesta completos de esta cuenta.
already seen.|ya lo vi.
suggestions · {n}|sugerencias · {n}
{name} · add me to {item}|{name} · inclúyeme en {item}
{name} · take me off {item}|{name} · quítame de {item}
already like that.|ya está así.
that leaves nobody. share it among the others?|así se queda sin nombre. ¿lo repartimos entre el resto?
share with the others|repartir al resto
accept|acepto
got it|listo
leave it|dejarlo
subtotal|subtotal
discount|descuento
tax|impuesto
tip or service included|ya incluye propina o servicio
total|total
table nine · {sum}|mesa nueve · {sum}
two versions crossed. check the lines before sharing.|se cruzaron dos versiones. revisa la cuenta antes de mandarla.
this browser can’t remember. keep this tab open and paste replies here.|este navegador no guarda los cambios. deja la pestaña abierta y pega aquí las respuestas.
tap your name|toca tu nombre
in large letters|en letra grande
close|listo
change my lines|hacer cambios
the whole check|toda la cuenta
odd cents go to the largest remainders. the shares add up exactly.|los centavos que sobran van a los restos mayores. la suma da el total exacto.
everyone with the link can see the whole check.|quien tenga el enlace puede ver toda la cuenta.
open each reply here or paste it above. accept the changes, then send the new link.|abre aquí cada respuesta o pégala arriba. acepta los cambios y manda el enlace nuevo.
tap a line to change it. tap again to undo.|toca un renglón para cambiarlo. vuelve a tocarlo para deshacer el cambio.
send changes|enviar
take me off|quítame
add me|a mí
on my check|en mi parte
not on mine|fuera
a little shorter for the link, please.|un poco más corto para que quepa en el enlace.
i kept the newer check on this phone.|conservé la cuenta más reciente de este teléfono.
part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
press and hold the picture to keep it.|mantén el dedo sobre la imagen para guardarla.
save picture|guardar
cancel · {n}%|parar · {n}%
silent video|video sin sonido
no video this time. try the link.|esta vez no salió el video. prueba con el enlace.
send or save|compartir
tap to record|grabar
the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
use copy or press and hold|toca copiar o mantén el dedo encima
show the link|ver enlace
copy the link|copiar enlace
link copied |enlace copiado 
sam|sam
luz|luz
jo|jo
min|min
1/|1/
table-nine.png|table-nine.png
table-nine.mp4|table-nine.mp4
largest remainders get the last units. the shares add up exactly.|las últimas unidades van a los restos mayores. la suma da el total exacto.
that leaves nobody. edit a copy to change the line.|así se queda sin nombre. edita una copia para cambiar ese renglón.
USD|USD
`
const dict=new Map(copy.trimStart().split('\n').filter(Boolean).map(s=>s.split('|')))
const L=(s,v={})=>(es&&dict.get(s)||s).replace(/\{(\w+)\}/g,(_,k)=>v[k])
const clean=s=>s.normalize('NFC').trim().replace(/\s+/gu,' '),
 bytes=s=>new TextEncoder().encode(str(s)).length-2,
 good=(s,n)=>typeof s==='string'&&s.length<=256&&clean(s)===s&&G.letters(s).length<=n&&
 /[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&
 !/[\x00-\x1f\x7f-\x9f\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ud800-\udfff]/u.test(s),
 rid=()=>Array.from(crypto.getRandomValues(new Uint32Array(2)),x=>x.toString(16).padStart(8,'0')).join(''),
 int=(x,a,b)=>Number.isSafeInteger(x)&&x>=a&&x<=b,
 alphabet='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_',
 pack=(x,n)=>seq(n).map(i=>alphabet[floor(x/64**i)%64]).join(''),
 unpack=s=>sum([...s].map((ch,i)=>alphabet.indexOf(ch)*64**i)),
 full=v=>2**v.names.length-1,price=r=>r.qty*r.unit,
 subtotal=v=>sum(v.rows.map(price)),cap=9999999999,
 tipOf=v=>v.tip<0?Number((BigInt(subtotal(v)-v.off)*BigInt(-v.tip)+5000n)/10000n):v.tip||0
// Integer minor units. 27720 is divisible by every possible party size.
function apportion(amount,weights,tie=()=>0n){
 let d=weights.reduce((a,x)=>a+BigInt(x),0n),out=weights.map(()=>0)
 if(!d||!amount)return out
 let remainders=weights.map((x,i)=>{
  let n=BigInt(x)*BigInt(amount)
  out[i]=Number(n/d);return n%d
 })
 let order=seq(out.length).sort((i,j)=>Number(remainders[j]-remainders[i])||Number(tie(j)-tie(i))||i-j)
 for(let i=0,n=amount-sum(out);i<n;i++)out[order[i]]++
 return out
}
function split(v){
 let ids=seq(v.names.length),base=ids.map(()=>0),weight=ids.map(()=>0n)
 let lines=v.rows.map(r=>{
  let people=ids.filter(i=>r.mask&(1<<i)),n=people.length,total=price(r)
  if(!n)throw Error()
  let a=ids.map(()=>0)
  for(let i of people)weight[i]+=BigInt(total)*(27720n/BigInt(n))
  // Equal remainders on a line. Give priority to whoever is furthest behind.
  const debt=i=>weight[i]-BigInt(base[i])*27720n
  people.sort((i,j)=>Number(debt(j)-debt(i))||i-j)
  people.forEach((i,k)=>{a[i]=floor(total/n)+(k<total%n?1:0);base[i]+=a[i]})
  return a
 })
 let due=base.slice(),gift=ids.map(()=>0),scale=BigInt(subtotal(v))*27720n
 function balance(){
  let total=BigInt(sum(due))
  return i=>weight[i]*total-BigInt(due[i])*scale
 }
 let first=balance(),off=apportion(v.off,base,i=>-first(i))
 due=due.map((x,i)=>x-off[i])
 let tax=apportion(v.tax,weight,balance())
 due=due.map((x,i)=>x+tax[i])
 let tip=apportion(tipOf(v),weight,balance())
 due=due.map((x,i)=>x+tip[i])
 if(v.guest>=0){
  gift=apportion(due[v.guest],ids.map(i=>+(i!==v.guest)),balance())
  gift[v.guest]=-due[v.guest];due=due.map((x,i)=>x+gift[i])
 }
 let total=subtotal(v)+v.tax+tipOf(v)-v.off
 if(sum(due)!==total||due.some(x=>!int(x,0,total)))throw Error()
 return {base,lines,tax,tip,off,gift,due,total}
}
const digits=s=>s.trim().replace(/[０-９٠-٩۰-۹]/g,x=>String(x.charCodeAt(0)&15)).replace(/[,٫，．]/g,'.')
function parse(s,d,limit=cap){
 s=digits(s)
 if(!s||s.length>20||!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(s))return null
 let [w,f='']=s.split('.')
 if(f.length>d||!d&&s.includes('.'))return null
 let x=Number(w+f.padEnd(d,'0'))
 return int(x,0,limit)?x:null
}
const decimal=new Intl.NumberFormat(locale,{numberingSystem:'latn'}).formatToParts(1.5).find(p=>p.type==='decimal')?.value||'.',
 fmt=new Intl.NumberFormat(locale,{numberingSystem:'latn',maximumFractionDigits:0}),
 region=(locale.match(/-([a-z]{2})(?:-|$)/i)?.[1]||'').toUpperCase(),
 localCode=({US:'USD',CA:'CAD',GB:'GBP',MX:'MXN',ES:'EUR',AR:'ARS',CO:'COP',CL:'CLP',PE:'PEN',JP:'JPY',KR:'KRW',CN:'CNY',IN:'INR',BR:'BRL',AU:'AUD',NZ:'NZD',TW:'TWD',HK:'HKD',ZA:'ZAR',IL:'ILS',FR:'EUR',DE:'EUR',IT:'EUR',PT:'EUR',NL:'EUR',IE:'EUR',AT:'EUR',VN:'VND',CH:'CHF'})[region]||''
function places(code){
 if(!code)return 2
 try{return new Intl.NumberFormat('en',{style:'currency',currency:code}).resolvedOptions().maximumFractionDigits}catch{return 2}
}
function amount(x,d,group=true){
 let unit=10**d,n=floor(abs(x)/unit)
 return (x<0?'−':'')+(group?fmt.format(n):n)+(d?decimal+String(abs(x)%unit).padStart(d,'0'):'')
}
function fresh(code=localCode){
 return {id:rid(),code,d:places(code),names:[],rows:[],tax:0,tip:0,off:0,guest:-1,rev:0}
}
function example(){
 let v=fresh(es?'MXN':'USD')
 v.names=['sam','luz','jo','min']
 v.rows=[['soup',2,625,3],['pizza',2,1385,15],['lemonade',3,275,13],['the fries',1,525,15]].map(([s,qty,unit,mask])=>({s:L(s),qty,unit,mask}))
 v.tax=428;v.tip=-1500
 return v
}
// One fixed-width prefix per line. Reserve space for all forty masks and a reply.
function fits(names,rows){
 return sum(names.map(bytes))+sum(rows.map(r=>max(40,bytes(r.s))))+(40-rows.length)*40<=2240
}
function wire(v,who=-1,changes=''){
 return [v.id,v.code,v.d,v.names,v.rows.map(r=>pack(r.mask,2)+pack(r.qty,2)+pack(r.unit,6)+r.s),
 v.tax,v.tip,v.off,v.guest,v.rev,who,changes]
}
const url=(...args)=>location.origin+'/es/check/you/#'+G.write(wire(...args))
function decode(a){
 if(!Array.isArray(a)||a.length!==12)throw 0
 let [id,code,d,names,items,tax,tip,off,guest,rev,who,changes]=a
 if(typeof id!=='string'||!/^[a-f0-9]{16}$/.test(id)||typeof code!=='string'||!/^(?:[A-Z]{3})?$/.test(code)||!int(d,0,4)||
 !Array.isArray(names)||!int(names.length,1,12)||!names.every(s=>good(s,12))||
 new Set(names.map(s=>s.toLowerCase())).size!==names.length||!Array.isArray(items)||!int(items.length,1,40)||
 !int(tax,0,cap)||!(tip===null||int(tip,-10000,cap))||!int(off,0,cap)||
 !int(guest,-1,names.length>1?names.length-1:-1)||!int(rev,0,999999999)||
 !int(who,-1,names.length-1)||typeof changes!=='string'||changes.length>items.length||
 !!changes!==(who>=0)||new Set(changes).size!==changes.length||
 [...changes].some(ch=>!int(alphabet.indexOf(ch),0,items.length-1)))throw 0
 let rows=items.map(t=>{
  if(typeof t!=='string'||!/^[\w-]{10}/.test(t))throw 0
  let mask=unpack(t.slice(0,2)),qty=unpack(t.slice(2,4)),unit=unpack(t.slice(4,10)),s=t.slice(10)
  if(!int(mask,1,2**names.length-1)||!int(qty,1,999)||!int(unit,0,cap)||!good(s,24))throw 0
  return {mask,qty,unit,s}
 })
 let v={id,code,d,names,rows,tax,tip,off,guest,rev}
 if(!fits(names,rows)||off>subtotal(v)||(!subtotal(v)&&(tax||tip))||G.write(a).length>4096)throw 0
 return {v,who,changes}
}

let v,calc,person=-1,demo=false,edit=false,away=false,job,file,prepared,here,muted=true,ac,
 index=0,selected=new Set(),local=true,updates=false,conflict=false
const mem=new Map(),key=()=> 'check.'+v.id,
 money=x=>x===null?'':amount(x,v.d),whole=x=>(v.code?v.code+' ':'')+money(x),
 label=r=>(r.qty>1?r.qty+' × ':'')+iso(r.s),
 owners=m=>m===full(v)?L('everybody'):v.names.filter((s,j)=>m&(1<<j)).map(iso).join(', '),
 treated=()=>L('our treat · {name}',{name:iso(v.names[v.guest])})
function read(k){
 try{let s=localStorage.getItem(k);if(s!==null&&!mem.get(k)?.failed)return JSON.parse(s)}catch{local=false}
 return mem.get(k)?.a
}
function save(k,a){
 let failed=false
 try{localStorage.setItem(k,str(a))}catch{local=false;failed=true}
 mem.set(k,{a,failed})
}
function signature(x){return str(wire({...x,rev:0,rows:x.rows.map(r=>({...r,mask:1}))}))}
function current(){
 try{
  let b=decode(read(key())).v
  if(signature(v)===signature(b))return b
 }catch{}
}
function remember(write=true){
 if(write)save(key(),wire(v))
 let hash='#'+G.write(wire(v))
 if(location.hash!==hash)try{history.replaceState(history.state,'',location.pathname+location.search+hash)}catch{}
 here=location.href
}
// Each suggestion has its own mailbox. Opening a second reply cannot replace the first.
function inbox(){
 let prefix=key()+'.q.',keys=new Set(mem.keys()),out=[]
 try{for(let k of Object.keys(localStorage))if(k.startsWith(prefix))keys.add(k)}catch{local=false}
 for(let k of keys){
  if(typeof k!=='string'||!k.startsWith(prefix))continue
  let m=k.slice(prefix.length).match(/^(\d{1,9})\.(\d{1,2})\.(\d{1,2})\.([01])$/)
  if(!m||read(k)!==1)continue
  let [,rev,j,i,want]=m.map(Number)
  if(i<v.rows.length&&j<v.names.length)out.push({k,i,j,want,rev})
 }
 return out.sort((a,b)=>a.rev-b.rev||a.i-b.i||b.want-a.want||a.j-b.j)
}
function receive({v:x,who,changes}){
 if(signature(v)!==signature(x))throw Error()
 let old=current()
 if(old&&old.rev>=v.rev)v=old
 if(who<0&&x.rev>v.rev)v=x
 else if(x.rev>=v.rev&&str(wire(x))!==str(wire(v)))conflict=true
 for(let ch of changes){
  let i=alphabet.indexOf(ch),want=+( !(x.rows[i].mask&(1<<who)) )
  let k=key()+'.q.'+[x.rev,who,i,want].join('.')
  if(read(k)==null)save(k,1)
 }
 remember(!old||v.rev>old.rev)
}
function sync(){
 if(!v||demo||edit||job||away||G.reading())return
 let x=current()
 if(x&&x.rev===v.rev&&str(wire(x))!==str(wire(v))){conflict=updates=true;v=x}
 if(x&&x.rev>v.rev||updates||conflict&&!work.querySelector('.conflict')){
  if(x&&x.rev>v.rev)v=x
  updates=false;selected.clear();remember(false);show(person,false)
  notice(L('the check changed. take another look.'))
  return true
 }
}
function decide(request,yes){
 let id=v.id
 function run(){
  if(v.id===id&&!edit&&!away&&!job&&!G.reading())commitReply(request,yes)
 }
 try{if(navigator.locks)return navigator.locks.request(key(),run).catch(()=>notice(L('the check changed. take another look.')))}catch{}
 run()
}
function commitReply(request,yes){
 let {j,i,k,want}=request,old=current()
 if(old&&str(wire(old))!==str(wire(v))||read(k)!==1){updates=true;sync();return}
 if(yes&&v.rev>=999999999){notice(L('edit a copy'));return}
 let r=v.rows[i],bit=1<<j
 if(yes&&!!(r.mask&bit)!==!!want){
  if(!want&&r.mask===bit){show(-1,false);return}
  r.mask=want?r.mask|bit:r.mask&~bit
  v.rev++;remember()
 }
 save(k,yes?2:3);show(-1,false);notice(L(yes?'updated. send the new check.':'left as it was.'))
}
function add(p,tag,s='',className=''){
 let a=el(tag);a.textContent=s;a.className=className;p.append(a);return a
}
const div=(p,cl='')=>add(p,'div','',cl),small=(p,s)=>add(p,'p',s,'small'),
 row=p=>div(p,'row'),notice=s=>{
  let old=work.querySelector('[aria-describedby="notice"]')
  old?.removeAttribute('aria-invalid');old?.removeAttribute('aria-describedby')
  $('#notice').textContent=s
 },
 focus=e=>{e.focus({preventScroll:true});e.scrollIntoView({block:'nearest'})}
function btn(p,s,fn,cl=''){
 let a=add(p,'button',s,cl);a.type='button';a.onclick=fn;return a
}
function entry(p,text,value,fn){
 let a=fn?btn(p,'',fn,'entry'):div(p,'entry')
 add(a,'span',text);add(a,'b',value);return a
}
function field(p,text,id,value='',tag='input',mode=''){
 let l=add(p,'label',text),x=add(l,tag);x.id=id;x.autocomplete='off'
 if(mode)x.inputMode=mode;else x.dir='auto'
 if(tag!=='select')x.value=value
 return x
}
function error(e,s){
 let a=$('#notice')
 e.closest('label').after(a);notice(s);e.setAttribute('aria-invalid','true');e.setAttribute('aria-describedby','notice');focus(e)
 e.addEventListener('input',()=>{if(e.hasAttribute('aria-invalid'))notice('')},{once:true})
}
function panel(title,build){
 inside.replaceChildren();$('#title').textContent=title;build()
 dialog.style.removeProperty('--vh');dialog.style.removeProperty('--vt')
 dialog.showModal();dialog.scrollTop=0;$('#title').focus({preventScroll:true})
}
G.fit(dialog);$('#close').onclick=()=>dialog.close()
$('#notice').tabIndex=-1
dialog.onclose=()=>sync()
function clear(){
 file=prepared=null;info.replaceChildren();box.hidden=true;box.value=''
 F.textContent=L('as a video')
}
function screen(title,remark='',editing=true,top=true){
 let scroll=scrollY
 edit=editing;clear();notice('');work.after($('#notice'));work.replaceChildren();after.replaceChildren()
 $('#post').hidden=true;$('#send').hidden=false;$('#new').hidden=demo&&!edit
 document.body.classList.toggle('edit',edit)
 $('h1').textContent=title;$('#remark').textContent=remark
 if(top){window.scrollTo(0,0);$('h1').focus({preventScroll:true})}
 else requestAnimationFrame(()=>{if(scrollY<scroll&&document.activeElement===document.body)window.scrollTo(0,scroll)})
 draw()
}
function begin(copy=false){
 stop();demo=false;person=-1;selected.clear();conflict=updates=false
 v=copy?{...v,id:rid(),rev:0,rows:v.rows.map(r=>({...r}))}:fresh()
 index=0;$('#bad').textContent=''
 if(location.hash)try{history.pushState(null,'','/check/');here=location.href}catch{}
 namesPage()
}
function confirmNew(copy){
 panel(L(copy?'edit a copy':'new check'),()=>{
  add(inside,'p',L(copy?'this starts a separate check. replies to the old one stay there.':'start over? keep a link if you need this check again.'))
  btn(inside,L(copy?'edit a copy':'start over'),()=>{dialog.close();begin(copy)},'go')
 })
}
$('#new').onclick=()=>confirmNew(false)
function namesPage(){
 screen(L('who’s here?'),L('one name per line, or use commas.'))
 let n=field(work,L('up to 12 people · 12 letters each'),'names',v.names.join('\n'),'textarea')
 n.rows=4;n.enterKeyHint='enter'
 let f=div(work,'fields'),code=field(f,L('currency'),'currency',v.code),d=field(f,L('decimal places'),'places','','select')
 code.placeholder='USD';code.autocapitalize='characters'
 for(let i of seq(5))d.add(new Option(String(i),i))
 d.value=v.d;code.oninput=()=>d.value=places(code.value.trim().toUpperCase())
 small(work,L('three letters or leave blank. changing the code doesn’t convert prices.'))
 btn(work,L('next · the check'),()=>{
  let names=n.value.split(/[\n,،，]+/).map(clean).filter(Boolean),c=code.value.trim().toUpperCase(),next=+d.value
  if(!int(names.length,1,12)||!names.every(x=>good(x,12)))return error(n,L('use 1 to 12 names, up to 12 letters each.'))
  if(new Set(names.map(x=>x.toLowerCase())).size!==names.length)return error(n,L('two names match. add an initial?'))
  if(!/^(?:[A-Z]{3})?$/.test(c))return error(code,L('try a code like MXN or leave it blank.'))
  if(!fits(names,v.rows))return error(n,L('shorter names, please. leave room for 40 lines.'))
  let convert=x=>next>=v.d?x*10**(next-v.d):x/10**(v.d-next)
  if(![...v.rows.map(r=>r.unit),v.tax,v.off,max(0,v.tip)].every(x=>int(convert(x),0,cap)))return error(d,L('those prices won’t fit. check the decimal places.'))
  let map=v.names.map(x=>names.findIndex(y=>x.toLowerCase()===y.toLowerCase()))
  for(let r of v.rows){
   r.unit=convert(r.unit)
   let missing=map.some((j,i)=>j<0&&(r.mask&(1<<i)))
  r.mask=missing?0:sum(map.map((j,i)=>r.mask&(1<<i)?1<<j:0))
  }
  v.guest=names.length>1?map[v.guest]??-1:-1
  v.names=names;v.code=c;v.off=convert(v.off);v.tax=convert(v.tax);if(v.tip>0)v.tip=convert(v.tip)
  v.d=next;linesPage()
 },'go wide')
}
function linesPage(){
 screen(L('the check'),L('one price each. i’ll do the multiplying.'))
 let form=add(work,'form'),name=field(form,L('item · 24 letters'),'item'),f=div(form,'fields')
 let qty=field(f,L('how many'),'qty','1','input','numeric'),unit=field(f,L('price each')+(v.code?' · '+v.code:''),'unit','','input',v.d?'decimal':'numeric')
 qty.parentNode.className='qty';unit.placeholder=money(0);unit.enterKeyHint='done';name.enterKeyHint=qty.enterKeyHint='next'
 for(let [a,b] of [[name,unit],[qty,unit]])a.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();b.focus();b.select()}}
 qty.onfocus=()=>qty.select()
 let actions=row(form),submit=add(actions,'button',L('add line'),'go'),again=btn(actions,L('same again'),()=>insert({...v.rows[v.rows.length-1],mask:0}))
 submit.type='submit'
 let sub=add(work,'p'),next=btn(work,L('who had what?'),()=>{
  if(name.value.trim()||unit.value.trim()||editing>=0||qty.value!=='1'){if(!commit(false))return}
  index=max(0,v.rows.findIndex(r=>!r.mask));assign()
 },'wide warm')
 let list=div(work),editing=-1
 btn(after,L('names and currency'),()=>{
  if(editing>=0||name.value||unit.value||qty.value!=='1')return error(name,L('finish this line first.'))
  namesPage()
 },'plain')
 function refresh(){
  list.replaceChildren()
  sub.textContent=L('{n} of 40 · {sum}',{n:v.rows.length,sum:whole(subtotal(v))})
  next.disabled=!v.rows.length&&!name.value.trim()&&!unit.value.trim()
  again.disabled=!v.rows.length||v.rows.length>=40||editing>=0||!!name.value||!!unit.value||qty.value!=='1'
  submit.textContent=L(editing>=0?'save line':'add line')
  let maxed=v.rows.length>=40&&editing<0
  form.hidden=maxed
  for(let i=v.rows.length-1;i>=0;i--){
   let r=v.rows[i]
   entry(list,(i+1)+' · '+label(r),money(price(r)),()=>{
    if(editing>=0||name.value||unit.value||qty.value!=='1')return error(name,L('finish this line first.'))
    editing=i;name.value=r.s;qty.value=r.qty;unit.value=amount(r.unit,v.d,false);refresh();focus(name)
   })
  }
  remove.hidden=cancel.hidden=editing<0
 }
 function reset(){editing=-1;name.value=unit.value='';qty.value='1';notice('');refresh()}
 let remove=btn(actions,L('remove line'),()=>{v.rows.splice(editing,1);reset()},'plain'),cancel=btn(actions,L('cancel'),reset,'plain')
 function insert(r,more=true){
  let a=v.rows.slice();if(editing<0)a.push(r);else a[editing]=r
  if(a.length>40||!fits(v.names,a))return error(name,L('a shorter item, please. this still has to fit in a link.'))
  v.rows=a;reset();if(more)focus(form.hidden?next:name)
  return true
 }
 function commit(more){
  let s=clean(name.value),n=parse(qty.value,0,999),x=parse(unit.value,v.d)
  if(!good(s,24))return error(name,L('give this line a name, up to 24 letters.'))
  if(!n)return error(qty,L('a whole number from 1 to 999, please.'))
  if(x===null)return error(unit,priceError())
  return insert({s,qty:n,unit:x,mask:v.rows[editing]?.mask||0},more)
 }
 form.onsubmit=e=>{e.preventDefault();commit(true)}
 form.oninput=()=>{again.disabled=!!name.value||!!unit.value||qty.value!=='1'||!v.rows.length||editing>=0;next.disabled=!v.rows.length&&!name.value.trim()&&!unit.value.trim()}
 refresh()
}
const priceError=()=>L('use up to {d} decimal places. no grouping. maximum {max}.',{d:v.d,max:amount(cap,v.d,false)})
function assign(){
 let r=v.rows[index]
 screen(L('who had what?'),(index+1)+' / '+v.rows.length+' · '+label(r)+' · '+whole(price(r)))
 let group=div(work,'choices')
 if(v.names.length===4)group.classList.add('four')
 let buttons=v.names.map((s,i)=>btn(group,iso(s),()=>{r.mask^=1<<i;paint()}))
 let bar=row(work)
 btn(bar,L('everybody'),()=>{r.mask=full(v);paint()})
 btn(bar,L('clear'),()=>{r.mask=0;paint()},'plain')
 let aside=div(work,'aside'),face=add(aside,'canvas')
 face.width=face.height=160;face.id='glance';face.setAttribute('aria-hidden','true')
 let say=add(aside,'p');say.setAttribute('role','status')
 let arrows=row(work)
 btn(arrows,L('previous'),()=>{index--;assign()}).disabled=!index
 btn(arrows,L(index===v.rows.length-1?'tax and tip':'next line'),()=>{
  if(index<v.rows.length-1){index++;assign()}else finish()
 },'go')
 let rest=btn(work,'',()=>{for(let a of v.rows)if(!a.mask)a.mask=full(v);paint()},'wide warm')
 let done=btn(work,L('tax and tip'),finish,'plain')
 let list=div(work)
 btn(after,L('edit lines'),linesPage,'plain')
 function finish(){
  let j=v.rows.findIndex(x=>!x.mask)
  if(j>=0){index=j;assign();notice(L('still waiting for a name.'));return}
  extras()
 }
 function paint(){
  buttons.forEach((a,i)=>a.setAttribute('aria-pressed',String(!!(r.mask&(1<<i)))))
  face.hidden=!!r.mask;glance()
  say.textContent=r.mask?owners(r.mask):L('{item} · tap a name or choose “everybody”.',{item:iso(r.s)})
  let n=v.rows.filter(x=>!x.mask).length
  rest.textContent=L('share the rest with everyone · {n}',{n});rest.hidden=!n
  done.hidden=index===v.rows.length-1
  list.replaceChildren()
  v.rows.forEach((a,i)=>entry(list,(i+1)+' · '+label(a),owners(a.mask)||L('nobody yet'),()=>{index=i;assign()}))
 }
 paint()
}
function extras(){
 screen(L('the little lines'),L('subtotal · {sum}',{sum:whole(subtotal(v))}))
 const input=(s,id,x)=>field(work,L(s),id,x?amount(x,v.d,false):'','input',v.d?'decimal':'numeric')
 let tax=input('tax as printed · leave blank if included','tax',v.tax),off=input('discount amount','off',v.off)
 let m=field(work,L('tip or service'),'tip','','select')
 for(let [s,x] of [['already included','in'],['none','no'],['amount','cash'],['percent','pct']])m.add(new Option(L(s),x))
 m.value=v.tip===null?'in':v.tip<0?'pct':v.tip?'cash':'no'
 let tips=div(work,'pills')
 let choices=['US','CA'].includes(region)?[15,18,20,22]:region==='GB'?[5,10,12.5,15]:['JP','KR'].includes(region)?[0,5,10]:[5,10,15,20]
 let x=field(work,'','custom',v.tip<0?amount(-v.tip,2,false):v.tip?amount(v.tip,v.d,false):'','input','decimal')
 let caption=document.createTextNode('');x.parentNode.prepend(caption)
 for(let n of choices)btn(tips,amount(Math.round(n*100),2,false).replace(/[.,]00$/,'').replace(/([.,]\d)0$/,'$1')+'%',()=>{
  m.value=n?'pct':'no';x.value=String(n).replace('.',decimal);update()
 })
 let basis=small(work,L('percent of the subtotal after discount, before tax.'))
 let guest=field(work,L('our treat · this person pays nothing'),'guest','','select')
 guest.add(new Option(L('another day'),-1));v.names.forEach((s,i)=>guest.add(new Option(iso(s),i)))
 guest.value=v.guest;guest.parentNode.hidden=v.names.length<2
 let kind=small(work,L('we’ll share their part equally among the others.'));kind.hidden=v.names.length<2
 let live=add(work,'h2');live.setAttribute('role','status')
 function get(report){
  let a={...v,guest:+guest.value}
  function fail(e,s){if(report)error(e,s)}
  a.tax=tax.value.trim()?parse(tax.value,v.d):0;a.off=off.value.trim()?parse(off.value,v.d):0
  if(a.tax===null)return fail(tax,priceError())
  if(a.off===null)return fail(off,priceError())
  if(a.off>subtotal(a))return fail(off,L('the discount is bigger than the subtotal.'))
  let pct=m.value==='pct'
  if(pct||m.value==='cash'){
   let t=parse(x.value,pct?2:v.d,pct?10000:cap)
   if(t===null)return fail(x,pct?L('use 0 to 100%, up to two decimal places.'):priceError())
   a.tip=pct?-t:t
  }else a.tip=m.value==='in'?null:0
  if(!subtotal(a)&&(a.tax||a.tip))return fail(a.tax?tax:x,L('i need a subtotal to share that.'))
  return a
 }
 function update(){
  x.parentNode.hidden=!['cash','pct'].includes(m.value)
  if(x.hasAttribute('aria-invalid')&&(x.parentNode.hidden||!x.value||get(false)))notice('')
  tips.hidden=basis.hidden=m.value!=='pct'
  caption.data=L(m.value==='pct'?'percent':'amount')
  let a=get(false)
  live.textContent=a?L('total · {sum}',{sum:whole(split(a).total)}):''
 }
 m.onchange=()=>{x.value='';update();if(!x.parentNode.hidden)x.focus()}
 for(let e of [tax,off,x])e.oninput=update
 btn(work,L('see the split'),()=>{
  let a=get(true);if(!a)return
  v=a;remember();show(-1);ring()
 },'go wide')
 btn(after,L('back to the lines'),()=>{let a=get(false);if(a)v=a;assign()},'plain')
 update()
}
function paste(){
 panel(L('open a reply'),()=>{
  small(inside,L('paste one or more reply links from this check.'))
  let input=field(inside,L('reply links'),'replies','','textarea');input.rows=4;input.dir='ltr'
  let issue=add(inside,'p','','error');issue.setAttribute('role','alert')
  btn(inside,L('see replies'),()=>{
   let links=input.value.trim().split(/\s+/),all=[]
   try{
    if(links.length>40||!links[0])throw 0
    for(let s of links){
     let u=new URL(s)
     if(u.origin!==location.origin||!/^\/check\/you\/?$/.test(u.pathname)||u.hash.length>4097)throw 0
     let hash=decodeURIComponent(u.hash.slice(1)).replace(/_end[.,!?…)]*$/,'_end')
     if(!/^v2_[\w-]+_end$/.test(hash))throw 0
     let raw=atob(hash.slice(3,-4).replace(/-/g,'+').replace(/_/g,'/'))
     let bytes=Uint8Array.from(raw,c=>c.charCodeAt(0))
     let value=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes))
     let a=decode(value)
     if(G.write(value)!==hash||signature(a.v)!==signature(v)||a.who<0)throw 0
     all.push(a)
    }
   }catch{issue.textContent=L('use whole reply links from this check.');return}
   dialog.close();for(let x of all)receive(x)
   show(-1);if(!inbox().length)notice(L('already seen.'))
  },'go')
 })
}
function requests(){
 let all=inbox()
 if(!all.length)return
 let wrap=div(work)
 add(wrap,'h2',L('suggestions · {n}',{n:all.length}))
 for(let req of all){
  let {i,j,want}=req,r=v.rows[i],on=!!(r.mask&(1<<j))
  let p=div(wrap,'request')
  add(p,'p',L(want?'{name} · add me to {item}':'{name} · take me off {item}',{name:iso(v.names[j]),item:(i+1)+' · '+label(r)}))
  let same=on===!!want,last=on&&!want&&r.mask===1<<j
  if(same)small(p,L('already like that.'))
  if(last)small(p,L('that leaves nobody. edit a copy to change the line.'))
  if(!same&&!last)btn(p,L('accept'),()=>decide(req,true),'go')
  btn(p,L(same?'got it':'leave it'),()=>decide(req,false),'plain')
 }
}
function accounts(person=-1){
 let a=[],all=person<0
 for(let [i,r] of v.rows.entries())if(all||r.mask&(1<<person)){
  let text=label(r)
  if(all)text+='\n'+owners(r.mask)
  else if(r.mask&(r.mask-1))text+=' · 1/'+v.names.filter((_,j)=>r.mask&(1<<j)).length
  a.push([text,all?price(r):calc.lines[i][person]])
 }
 a.push([L('subtotal'),all?subtotal(v):calc.base[person]])
 if(v.off)a.push([L('discount'),-(all?v.off:calc.off[person])])
 if(v.tax)a.push([L('tax'),all?v.tax:calc.tax[person]])
 let tip=all?tipOf(v):calc.tip[person]
 if(v.tip===null)a.push([L('tip or service included'),null])
 else if(tip)a.push([L('tip or service'),tip])
 if(!all&&v.guest>=0)a.push([treated(),calc.gift[person]])
 return a
}
function ticket(p,j){
 let a=div(p,'slip fresh'),all=j<0
 add(a,'div',L('table nine'),'brand')
 if(!all){
  add(a,'h2',iso(v.names[j]))
  let num=add(a,'strong',whole(calc.due[j]),'amount')
  if(money(calc.due[j]).length>7){
   num.style.fontSize='1.25rem'
   if(v.code)num.textContent=v.code+'\n'+money(calc.due[j])
   num.style.whiteSpace='pre-line'
  }
  num.tabIndex=-1
  num.setAttribute('role','group')
  num.setAttribute('aria-label',iso(v.names[j])+' · '+whole(calc.due[j]))
 }
 for(let [s,x] of accounts(j)){
  let e=entry(a,s,money(x));e.firstChild.style.whiteSpace='pre-line'
 }
 entry(a,L('total'),whole(all?calc.total:calc.due[j])).classList.add('total')
 if(all){
  if(v.guest>=0)small(a,treated())
  for(let i in v.names)entry(a,iso(v.names[i]),money(calc.due[i]))
 }
 return a
}
function show(j=-1,top=true){
 calc=split(v);person=j;selected.clear()
 screen(L('who had the fries?'),demo?L('somebody did.'):L('table nine · {sum}',{sum:whole(calc.total)}),false,top)
 if(demo){
  btn(work,L('split a check'),()=>begin(),'go start')
  small(work,L('or try table nine. tap a name.'))
 }else{
  if(conflict)small(work,L('two versions crossed. check the lines before sharing.')).classList.add('conflict')
  requests()
  if(!local)small(work,L('this browser can’t remember. keep this tab open and paste replies here.'))
  add(work,'h2',L('tap your name'))
 }
 let group=div(work,'choices')
 if(v.names.length===4)group.classList.add('four')
 v.names.forEach((name,i)=>{
  let b=btn(group,iso(name),()=>{
   if(i===j){show(-1,false);focus(work.querySelectorAll('.choices button')[i]);return}
   show(i,false);focus(work.querySelector('.amount'))
  })
  b.setAttribute('aria-pressed',String(i===j))
 })
 if(j>=0){
  let a=ticket(work,j)
  btn(work,L('in large letters'),()=>{
   G.bigger(a.innerText)
   $('#bigger').setAttribute('aria-label',L('in large letters'));$('#bigger button').textContent=L('close')
   $('#bigger').onclose=()=>sync()
  },'plain')
  if(!demo)btn(work,L('change my lines'),correct,'go')
 }
 let d=add(work,'details');add(d,'summary',L('the whole check'));ticket(d,-1)
 small(work,L(v.d!==2?'largest remainders get the last units. the shares add up exactly.':'odd cents go to the largest remainders. the shares add up exactly.'))
 if(demo)return
 $('#post').hidden=false;F.hidden=$('#picture').hidden=false
 $('#send').textContent=L('send it')
 small(work,L('everyone with the link can see the whole check.'))
 btn(after,L('open a reply'),paste,'plain')
 btn(after,L('edit a copy'),()=>confirmNew(true),'plain')
 small(after,L('open each reply here or paste it above. accept the changes, then send the new link.'))
}
function correct(){
 screen(iso(v.names[person]),L('tap a line to change it. tap again to undo.'))
 small(work,L('everyone with the link can see the whole check.'))
 let controls=row(work),go=btn(controls,L('send changes'),suggest,'go')
 btn(controls,L('go back'),()=>show(person),'plain')
 let list=div(work),buttons=[]
 for(let [i,r] of v.rows.entries()){
  let b=entry(list,(i+1)+' · '+label(r)+' · '+whole(price(r)),'',()=>{selected.has(i)?selected.delete(i):selected.add(i);update()})
  buttons.push(b)
 }
 let end=btn(work,L('send changes'),suggest,'wide go')
 function update(){
  go.disabled=end.disabled=!selected.size
  clear()
  buttons.forEach((b,i)=>{
   let on=v.rows[i].mask&(1<<person),pick=selected.has(i)
   b.lastChild.textContent=L(pick?on?'take me off':'add me':on?'on my check':'not on mine')
   b.setAttribute('aria-pressed',String(pick))
   if(pick)b.lastChild.textContent='✓ '+b.lastChild.textContent
  })
 }
 update()
 function suggest(){
  let latest=current()
  if(latest&&str(wire(latest))!==str(wire(v))){
   edit=false;updates=true;sync();focus($('#notice'));return
  }
  let u=url(v,person,[...selected].map(i=>alphabet[i]).join(''))
  $('#post').hidden=false;F.hidden=$('#picture').hidden=$('#send').hidden=true
  deliver(u)
 }
}
function deliver(s){
 if(s.length>4096){notice(L('a little shorter for the link, please.'));return}
 G.send(s,{info,box})
}
$('#send').onclick=()=>{if(!edit&&!demo&&!sync())deliver(url(v))}
function load(){
 here=location.href;stop();job?.abort()
 document.querySelectorAll('dialog[open]').forEach(d=>d.close())
 $('#bad').textContent='';local=true;demo=true;updates=conflict=false
 v=example()
 let msg=''
 if(location.hash||/\/you\/?$/.test(location.pathname))try{
  let input=decode(G.read())
  v=input.v
  let old=current()
  if(old){v=old;if(old.rev>input.v.rev)msg=L('i kept the newer check on this phone.')}
  receive(input);demo=false
  if(input.who>=0&&!inbox().length)msg=L('already seen.')
 }catch{v=example();$('#bad').textContent=L("part of this link is missing. here's one anyway.")}
 show();notice(msg)
}
function navigate(){if(here!==location.href)load()}
addEventListener('storage',e=>{if(v&&e.key?.startsWith(key())){updates=true;sync()}})
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)

// A late table, a brass lever and the last box of fries.
let c
const ink='#202737',coffee='#542934',chest='#894333',red='#c63c28',tea='#08554e',green='#21977e',
 sun='#ffba39',cream='#fff4cd',white='#fffced'
function at(x=0,y=0,z=1,r=0,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function pop(){c.restore()}
function rect(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(!r){c.fillRect(x,y,w,h);return}
 r=min(w/2,h/2,r);c.beginPath();c.moveTo(x+r,y)
 for(let a of [[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y],[x,y,x+w,y]])c.arcTo(...a,r)
 c.fill()
}
function oval(f,x,y,w,h=w,r=0){
 c.beginPath();c.ellipse(x,y,w,h,r,0,7);c.fillStyle=f;c.fill()
}
function path(f,s,w){
 let p=new Path2D('M'+s)
 if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(p)}else{c.fillStyle=f;c.fill(p)}
}
function line(f,x,y,u,v,w=1){
 c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=f;c.lineWidth=w;c.stroke()
}
function grad(y,h,...colors){
 let g=c.createLinearGradient(0,y,0,h);colors.forEach((x,i)=>g.addColorStop(i/(colors.length-1),x));return g
}
function text(s,x,y,n,w,f=ink,align='center',serif=false){
 c.font=serif?'italic '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif'
 c.fillStyle=f;c.direction=G.way(s);c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y,w)
}
function glow(x,y,r){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#ffe08b92');g.addColorStop(1,'#ffc85e00')
 oval(g,x,y,r)
}
function room(){
 rect(grad(-160,225,'#101d32','#193949','#39756d'),-40,-320,700,720)
 for(let i=-5;i<6;i++)for(let j=-1;j<11;j++){
  let x=j*66+i%2*33,y=i*36
  rect((i+j)%2?'#8aebc012':'#0b253929',x,y,64,34,3)
  line('#7ce4ca29',x+4,y+3,x+59,y+3,1)
 }
 for(let x of [29,61,535,567]){
  let y=x%3*7
  rect(ink,x-8,102+y,16,59,4);rect('#a34835',x-6,108+y,12,30,3)
  rect(cream,x-9,120+y,18,13,3);rect(sun,x-4,92+y,8,13,2)
 }
 rect(ink,-20,155,660,14);rect('#af6850',-20,155,660,5)
 line(ink,68,-250,68,22,4)
 glow(68,54,98);oval(cream,68,51,14,13)
 path(ink,'15 51Q24 22 60 16V9H76V16Q111 21 120 51Z')
 path(green,'21 47Q33 19 68 20Q97 19 114 47Z')
 path('#7bc591','33 42Q46 25 65 23L49 41Z')
 rect(sun,16,46,104,7,3)
 rect(grad(229,320,'#ffb350','#c36438','#743036'),-30,229,670,170)
 for(let i=0;i<74;i++)rect('#702b2535',i*97%608-42,231+i*39%88,25+i%63,1.6)
 rect(coffee,-20,308,660,45);rect('#f09640',-20,309,660,4)
}
function fries(x,y,s){
 at(x,y,s,.06)
 oval('#471e2890',0,11,68,12)
 for(let j=-4;j<5;j++){
  at(j*8,-23,1,.12*j)
  let h=60+(j*47+195)%28
  rect('#ad5421',-6,-h,14,h,3);rect(sun,-5,-h,11,h,2);rect('#ffe788',-5,-h,5,h,2)
  rect(cream,-5,-h,10,4,2);pop()
 }
 path('#922535','-47 -61Q-3 -22 47 -61L35 9H-35Z')
 path(red,'-44 -59Q1 -22 44 -59L32 4H-32Z')
 path('#ff6650','-43 -56L-31 3H-16L-25 -46Z')
 path(cream,'-44 -61Q1 -25 44 -61',4)
 oval(sun,0,-18,16,14);text('9',0,-17,21,22,coffee)
 pop()
}
function paw(x,y,angle){
 at(x,y,1,angle)
 oval(coffee,0,0,25,17);oval('#ec9960',0,-2,23,14)
 for(let j=-1;j<2;j++){
  oval('#ffbf82',j*12,-5,7,10);oval('#fee1b6',j*12+1,-3,3,5)
 }
 pop()
}
function clerk(x,y,z,look,pull,t){
 at(x,y,z)
 oval(ink,0,115,123,21)
 oval(coffee,-10,13,110,101)
 for(let i=0;i<29;i++){
  let a=2*PI*i/29
  at(-10+96*cos(a),12+84*sin(a),1,a)
  path(i%2?'#4d2431':'#632835','-31 -32L'+(32+9*cos(i*9))+' -9L-14 29Z')
  path(i%3?chest:'#ad5838','-19 -27L'+(23+9*cos(i*9))+' -9L-20 12Z')
  path('#eb9954','2 -16L'+(22+9*cos(i*9))+' -9L9 -7Z');pop()
 }
 for(let j of [-1,1]){
  at(j*77,77,1,-j*(.32+.28*pull))
  oval(ink,0,5,35,48);oval(cream,0,3,32,47)
  rect(coffee,-33,-7,66,17,6);rect(red,-34,-8,68,11,5)
  rect(sun,-11,-10,20,16,3);rect(coffee,-7,-7,12,10,2);pop()
 }
 path(ink,'-64 50H58L76 134H-74Z')
 path(cream,'-59 48H57L66 127H-66Z')
 path(tea,'-23 61H26L4 88L18 127H-14L-4 88Z')
 line('#9f3523',-52,70,-48,127,10);line('#9f3523',49,70,43,127,10)
 oval(sun,-50,110,6);oval(sun,45,110,6)
 at(1,-4-9*look,1,.065-.14*look)
 if(t>11.65){
  at(79,-21,1,.23,ease((t-11.65)/.45))
  rect(coffee,-9,-92,18,90,3);rect(sun,-7,-90,14,86,2)
  rect('#ffe788',-6,-89,5,84);rect(cream,-7,-90,14,5,2);pop()
 }
 for(let j of [-1,1]){
  oval(coffee,j*76,-21,26,30);oval('#ffb76b',j*76,-23,21,24);oval('#c65747',j*76,-20,14,16)
 }
 oval(coffee,2,6,91,77)
 oval(grad(-50,82,'#ffa854','#ffd795','#f3a558'),3,3,87,75)
 path(cream,'-72 13Q-65 -31 -27 -24Q7 -19 16 18Q30 -25 62 -20Q79 -15 87 18Q102 51 56 72Q-12 97 -61 51Z')
 for(let j of [-1,1]){
  let u=12+j*40
  oval('#f59b68',u,40,16,9)
  path(chest,(u-12)+' -4q12 -9 24 -2',4)
  oval(ink,u+4-4*look,23-13*look,7.6,10)
  oval(white,u+6-4*look,19-13*look,2.6)
  oval('#87c3b92c',u,21,26,24)
  c.beginPath();c.arc(u,21,25,0,7);c.strokeStyle=ink;c.lineWidth=4;c.stroke()
  path(white,(u-19)+' 16q3 -10 10 -12',2.2)
 }
 path(ink,'-3 21Q11 12 27 21M-53 17L-81 4M77 14L89 9',4)
 oval('#ffdfac',17,48,32,20)
 path(coffee,'-1 36Q16 25 36 37Q37 47 18 52Q0 48 -1 36')
 oval('#ffbca6',11,37,6,2.7)
 path(coffee,'18 52Q10 64 1 55M18 52Q25 64 35 54',2.6)
 at(0,-46,1,-.09)
 path(ink,'-95 -16Q-16 -47 84 -22L90 8Q-12 -6 -91 19Z')
 path(tea,'-91 -13Q-17 -41 80 -20L85 5Q-22 -11 -88 15Z')
 path('#67c897','-85 -10Q-25 -30 65 -20',3)
 path(ink,'-82 14Q-6 -13 89 2L113 28Q38 46 -82 14')
 path('#1b9168','-76 13Q-4 -9 88 5L106 26Q51 39 -76 13')
 path('#83cd8e','-48 13Q24 3 82 9L94 21Q58 11 -48 13')
 path('#a0db7b','-71 15Q26 39 106 26',2.5)
 rect(sun,-39,-19,40,22,5);text('9',-19,-7,18,22,coffee);pop()
 pop()
 paw(-84,118,-.2)
 paw(96+12*pull,94+15*pull,.32)
 pop()
}
function machine(x,y,z,pull,total,film=false){
 at(x,y,z)
 oval('#381d2b90',0,73,137,18)
 let length=film?1-.69*pull:1
 at(98,13,1,film?.096+.16*pull:.24+pull*.86,length)
 rect(ink,-9,-115,18,120,6);rect('#dda04a',-5,-110,9,108,4)
 rect(cream,-4,-92,3,72);at(0,-115,film?.8:1,0,(film?.8:1)/length)
 oval(ink,0,0,20);oval(red,0,-2,17);oval('#ff9671',-5,-8,7,5);pop();pop()
 rect(ink,-99,-70,200,152,22)
 rect(tea,-95,-68,190,142,20)
 rect('#219281',-92,-65,184,126,18)
 rect('#8ac799',-91,-64,181,9,5)
 rect(ink,-75,-58,150,13,6);rect('#d39656',-72,-50,144,3)
 rect('#104641',-76,-39,154,42,7);rect(ink,-72,-35,146,33,5)
 text(total,0,-17,24,132,'#ffdb79')
 for(let j=0;j<3;j++)for(let i=0;i<6;i++){
  let u=i*27-77,v=j*18+8+(i===4&&j===1?pull*4:0)
  rect(ink,u,v+3,22,15,5);rect(i===5?j===0?sun:'#f05739':cream,u,v,22,14,5)
  rect(i===5?coffee:'#967455',u+8,v+6,6,2)
 }
 rect(ink,-100,65,201,17,6);rect('#24766c',-94,65,189,7,4)
 oval(sun,95,13,8);oval(ink,95,13,4);pop()
}
function paperTop(x,y,w,h){
 rect('#22172a4d',x+5,y-h+3,w,h)
 rect(white,x,y-h,w,h)
 for(let i=0;i<w-5;i+=9)path(white,(x+i)+' '+(y-h+1)+'l4 -5 5 5Z')
 rect('#bc753f42',x,y-7,w,7)
}
function shop(wide){
 room()
 clerk(213,131,1.05,.72,.14,0)
 fries(64,284,.94)
 paperTop(342,161,169,126)
 if(wide){
  text(L('who had'),426,72,36,150,coffee,'center',true)
  text(L('the fries?'),426,113,38,157,red,'center',true)
 }else{
  text(L('table nine'),426,66,24,140,coffee,'center',true)
  for(let j=0;j<3;j++){
   rect('#a17b60',369,91+16*j,50+16*j,3)
   rect(tea,471,91+16*j,31,3)
  }
 }
 machine(426,207,1.07,.12,wide||edit?'?':demo?'9':whole(calc?.total||0))
}
function paint(ctx,w,h,fn){
 c=ctx;let W=c.canvas.width,H=c.canvas.height,z=min(W/w,H/h)
 at();rect(ink,0,0,W,H);c.lineJoin=c.lineCap='round'
 at((W-w*z)/2,(H-h*z)/2,z);c.beginPath();c.rect(0,0,w,h);c.clip()
 fn();pop();pop()
}
function glance(){
 let face=$('#glance')
 if(face&&!face.hidden&&!away&&!job)paint(face.getContext('2d'),200,200,()=>{
  rect(tea,0,0,200,200)
  clerk(92,95,.88,.78,0,0)
 })
}
function draw(){
 if(away||job)return
 paint(art.getContext('2d'),600,320,()=>shop(false))
 glance()
}
const seconds=15,ease=x=>(x=min(1,max(0,x)),x*x*(3-2*x))
function frame(ctx,t,a){
 paint(ctx,400,500,()=>{
  let n=a.rows.length,progress=ease((t-.35)/7.7),count=min(n,floor(progress*(n+1))),hold=ease((t-8.6)/.55)-ease((t-11.65)/.48),
   end=ease((t-11.55)/.6),pull=sin(PI*min(1,t/.85))+.3*abs(sin(progress*PI*(n+1)))*(t<8),
   total=amount(a.total,a.d),h=74+min(6,progress*(n+1))*24+32*ease((t-8)/.6)
  at(0,158,1);room();pop()
  let left=149,base=300
  paperTop(left,base,224,h)
  let y=base-h+21
  text(L('table nine'),261,y,18,200,tea)
  let travel=max(0,min(n,progress*(n+1))-6)
  at();c.beginPath();c.rect(left,y+10,224,274-y);c.clip()
  y-=(travel-floor(travel))*24
  for(let j=max(0,count-6);j<count;j++){
   let r=a.rows[j];y+=24
   at();c.globalAlpha=ease((y-(base-h+31))/13)
   text(label(r),159,y,14,125,ink,'left')
   text(amount(price(r),a.d),358,y,14,72,ink,'right');pop()
  }
  pop()
  if(t>8.35){
   line('#c4b391',165,y+13,357,y+13)
   text(L('total'),159,y+27,16,62,red,'left')
   if(!end)line(ink,231,y+32,358,y+32)
   else text(total,358,y+27,17,126,tea,'right')
  }
  clerk(69,295,.72,hold,pull,t)
  machine(261,354,1.02,pull,t<12?'?':(a.code?a.code+' ':'')+total,true)
  fries(56,416,.68)
  rect(ink,0,441,400,59);rect(sun,0,441,400,3)
  text(t<8.4?L('the check adds up.'):t<11.8?L('the fries don’t.'):L('one’s behind his ear.'),200,471,23,374,cream,'center',true)
 })
}
function filmData(x){return {...x,total:split(x).total}}
function picture(){
 let pic=el('canvas'),g=pic.getContext('2d')
 let names=v.names.map((s,i)=>[iso(s),calc.due[i]]),w=480,h=206+names.length*43+(v.guest>=0?45:0)
 g.font='600 18px Jost,system-ui,sans-serif'
 let a=accounts().map(([s,x],i)=>{
  let what=s.split('\n')[0],who=[]
  if(i<v.rows.length){
   let m=v.rows[i].mask
   if(m===full(v))who.push(L('everybody'))
   else for(let [j,name] of v.names.entries())if(m&(1<<j)){
    let k=who.length-1,t=who[k]+', '+iso(name)
    if(k<0||g.measureText(t).width>426)who.push(iso(name));else who[k]=t
   }
  }
  h+=46+26*who.length
  return {what,x,who}
 })
 let scale=min(2,8000/h)
 pic.width=Math.ceil(w*scale);pic.height=Math.ceil(h*scale)
 paint(g,w,h,()=>{
  rect(tea,0,0,w,h);rect(white,10,10,w-20,h-20)
  text(L('table nine'),240,45,31,408,coffee,'center',true)
  text(whole(calc.total),240,91,34,430,tea)
  let y=138
  for(let {what,x,who} of a){
   text(what,26,y,22,256,ink,'left');text(money(x),454,y,22,164,ink,'right')
   for(let t of who){y+=26;text(t,26,y,18,428,tea,'left')}
   line('#dfcfae',26,y+22,454,y+22);y+=46
  }
  if(v.guest>=0){text(treated(),240,y,20,410,red);y+=45}
  for(let [s,x] of names){
   text(s,26,y,22,213,ink,'left');text(money(x),454,y,23,197,tea,'right')
   y+=43
  }
  text(L('total')+' · '+whole(calc.total),240,y+4,26,418,coffee)
 })
 return pic
}

function stop(){G.close(ac);ac=null;G.loud(false)}
function noise(b,start,bell=false){
 let a=b.getChannelData(0),r=b.sampleRate
 for(let i=0,k=floor(r*start);i<r*(bell?.85:.12)&&k+i<a.length;i++){
  let t=i/r,u=t*2*PI
  a[k+i]+=min(1,t*500)*Math.exp(-t*(bell?6:44))*(bell?
   .15*(sin(u*1047)+.38*sin(u*1573)):.14*(sin(u*231)+sin(u*417)+sin(u*3401)*sin(i*i)))
 }
}
const louder=(b,k)=>{for(let c=0;c<b.numberOfChannels;c++){let x=b.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=Math.max(-.95,Math.min(.95,x[i]*k))}return b}
function track(n){
 let b=new AudioBuffer({numberOfChannels:1,length:48000*seconds,sampleRate:48000})
 noise(b,0);noise(b,.23)
 for(let i=1;i<=n;i++){
  let lo=0,hi=1
  for(let k=0;k<12;k++){let m=(lo+hi)/2;if(ease(m)<i/(n+1))lo=m;else hi=m}
  noise(b,.35+7.7*hi)
 }
 noise(b,8.4);noise(b,11.65);noise(b,12,true)
 return b
}
function toggle(){
 sound.setAttribute('aria-pressed',String(!muted))
 sound.textContent=L(muted?'sound off':'sound on')
}
function ring(){
 if(muted||away||job)return
 try{
  if(!ac||ac.state==='closed'||ac.state==='interrupted'){stop();G.loud(true);ac=new (window.AudioContext||window.webkitAudioContext)()}
  let ctx=ac,s=ctx.createBufferSource()
  function fail(){if(ac===ctx){stop();muted=true;toggle();sound.textContent=L('retry sound')}}
  ctx.resume().catch(fail)
  s.buffer=ctx.createBuffer(1,48000,48000);noise(s.buffer,0);noise(s.buffer,.14,true)
  s.connect(ctx.destination);s.start()
  setTimeout(()=>{if(ctx.state!=='running')fail()},900)
 }catch{stop();muted=true;toggle();sound.textContent=L('retry sound')}
}
sound.onclick=()=>{if(file||prepared)clear();muted=!muted;stop();toggle();ring()}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 let a=el('a');a.href=URL.createObjectURL(f);a.download=f.name
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
$('#picture').onclick=()=>{
 if(sync())return
 panel(L('the whole check'),()=>{
  let image=add(inside,'img');image.alt=L('the whole check')+' · '+whole(calc.total)
  small(inside,L('press and hold the picture to keep it.'))
  let savePic=btn(inside,L('save picture'),()=>{},'go')
  inside.prepend(savePic);savePic.disabled=true
  let pic=picture()
  pic.toBlob(b=>{
   if(!b||!dialog.open||!image.isConnected)return
   let f=new File([b],'table-nine.png',{type:'image/png'})
   image.src=URL.createObjectURL(f)
   dialog.addEventListener('close',()=>URL.revokeObjectURL(image.src),{once:true})
   savePic.disabled=false;savePic.onclick=()=>share(f)
  })
 })
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(sync())return
 if(file)return share(file)
 let plan=prepared
 clear();stop()
 let token=job=new AbortController(),signal=token.signal,opt={width:864,height:1080,fps:30,bitrate:4000000}
 let controls=Array.from(document.querySelectorAll('button:enabled')).filter(e=>e!==F)
 controls.forEach(b=>b.disabled=true)
 let progress=x=>{if(!signal.aborted)F.textContent=L('cancel · {n}%',{n:Math.round(x*100)})}
 progress(0)
 try{
  let a=filmData(v)
  if(!plan||plan.muted!==muted){
   let movie=await import('/weightless/movie.js'),audio=null
   if(signal.aborted)return
   try{audio=louder(track(a.rows.length),1.9)}catch{}
   let test=await movie.canFilm({...opt,sound:audio||false})
   if(!test.ok&&audio){audio=null;test=await movie.canFilm({...opt,sound:false})}
   if(!test.ok)throw 0
   await document.fonts?.ready
   if(signal.aborted)return
   plan={movie,audio,muted}
   if(test.how!=='fast'){prepared=plan;return}
  }
  let out=await plan.movie.film({...opt,seconds,signal,sound:plan.audio,onProgress:progress,draw:(g,t)=>frame(g,t,a)})
  if(!signal.aborted){
   file=new File([out.blob],'table-nine.mp4',{type:'video/mp4'})
   if(!plan.audio)info.textContent=L('silent video')
  }
 }catch{if(!signal.aborted)info.textContent=L('no video this time. try the link.')}
 finally{
  controls.forEach(b=>b.disabled=false);job=null
  F.textContent=L(file?'send or save':prepared?'tap to record':'as a video')
  draw();sync()
 }
}
if(es){
 function translate(e){
  for(let t of e.childNodes)if(t.nodeType===3&&dict.has(t.data))t.data=L(t.data)
 }
 document.querySelectorAll('button,h1').forEach(translate)
 for(let x of document.querySelectorAll('[aria-label]'))x.setAttribute('aria-label',L(x.getAttribute('aria-label')))
 new MutationObserver(()=>{
  translate(info);info.querySelectorAll('button').forEach(translate)
  if(!box.hidden)box.setAttribute('aria-label',L('the link. use copy, or press and hold'))
 }).observe(info,{subtree:true,childList:true})
}
G.nap(()=>{away=true;stop();job?.abort()},()=>{away=false;navigate();sync();draw()})
load()
Promise.all([400,500,600].map(n=>document.fonts?.load(n+' 24px Jost'))).then(draw,draw)
window.CHECK={seconds,draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)paint(ctx,600,315,()=>shop(true))
 else frame(ctx,max(0,min(seconds,t)),filmData(edit||demo?example():v))
}}
})()
