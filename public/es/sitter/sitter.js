/* For the week when somebody’s away and somebody else is feeding the cat, or the dog, or the fish, or the fern. The person who’s leaving writes the note for the kitchen counter: who, which days, up to six jobs, where things are. Whoever gets the link sees the note as it was written, and beside it, in red crayon, what the cat would like to add. The cat never says a word beside tablets, or beside anything that begins with no or never. The sitter opens the same link every day and stamps what’s done with a paw, and one tap sends the day home: what got done and when, and the cat’s own account of it. On the first day the cat is two eyes under the sofa. By the fourth it’s asleep on the note. On the last day it writes a reference. The names, the jobs and the times are in the links and on the phones that opened them, and nowhere else: pointcast.xyz/sitter/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),D=$('#maker'),C=$('#art'),F=$('#reel'),
J=$('#jobs'),P=$('#pet'),W=$('#who'),K=$('#kind'),A=$('#first'),Z=$('#last'),
L=$('#link'),I=$('#status'),V=$('#verdict'),H=$('#heading'),T=$('#list'),
{PI,cos,sin,max,min,floor,abs}=Math,tau=2*PI,cl=x=>max(0,min(1,x)),ease=x=>cl(x)**2*(3-2*cl(x)),
calm=matchMedia('(prefers-reduced-motion: reduce)'),
kinds=['gato','perro','pez','plantas'],
heads=['notas del gato','notas del perro','notas del pez','notas de las plantas'],
adds=['el gato añade:','el perro añade:','el pez añade:','las plantas añaden:'],
jobs=['desayuno','cena','agua','paseo','el arenero','juego','medicina','otra cosa'],
words=[
 ['TENGO UN RELOJ DIMINUTO.','ESTE RELOJ ES MÍO.','MI REFLEJO. OTRA VEZ.','CONOZCO ESA VENTANA.','UN POCO DE PRIVACIDAD.','DEJÉ GANAR AL JUGUETE.','',''],
 ['¡OÍ TUS CALCETINES! ¡LOS OÍ!','¡OTRA VEZ! ¡LOS OÍ OTRA VEZ!','¡MIS OREJAS HACEN OLAS! ¡OLAS!','¡CONOZCO CADA ÁRBOL! ¡CADA ÁRBOL!','¡CONOZCO A ESE GATO! ¡LO CONOZCO!','¡SUEÑO CON PELOTAS DE TENIS! ¡DE TENIS!','',''],
 ['OTRA VEZ ESA CARA.','¿NOS CONOCEMOS?','CONOZCO A TODAS LAS BURBUJAS.','OTRA VUELTA AL CASTILLO. ¿CUÁNTAS VAN?','VIVO EN EL PISO DE ARRIBA.','¡MI RÉCORD! ¿DE QUÉ?','',''],
 ['EL HELECHO PASÓ LISTA.','EL HELECHO TOMÓ NOTAS.','SE REPORTA UN VIDRIO EMPAÑADO.','CONSTE QUE LA VISTA ES EXCELENTE.','TIENE LA PALABRA LA MACETA.','HAY CUÓRUM.','','']
],
reports=[
 ['VI LOS ZAPATOS.','CONOZCO ESA VOZ.','ME SENTÉ BASTANTE CERCA.','LE QUITÉ EL FRÍO A UNA RODILLA.'],
 ['¡ME CAES BIEN! ¡ME CAES BIEN!','¡CONOZCO ESOS PASOS! ¡CLARO QUE SÍ!','¡MI PERSONA FAVORITA! ¡MI FAVORITA!','¡SIGUES AQUÍ! ¡SIGUES AQUÍ!'],
 ['¿QUIÉN ERA?','YA NOS CONOCEMOS. CREO.','ME SUENA ESA CARA. ¿POR QUÉ?','TENÍA UN DISCURSO. SE ME FUE.'],
 ['UNA VISITA. CONSTE EN ACTA.','EL HELECHO SECUNDA TU CANDIDATURA.','NOS INCLINAMOS PARA ESCUCHAR.','HOJA NUEVA. POR UNANIMIDAD.']
],
grades=['TE DEJÉ MEDIA SILLA.','¡QUÉDATE! ¡QUÉDATE!','ME ACUERDO DE TU CARA.','VOTAMOS A FAVOR DE QUE TE QUEDES.'],
progress=[
 ['dos ojos debajo del sofá.','un gato gris enorme encima del refrigerador, de cara a la pared.','un gato gris levanta una ceja. una patita blanca sobre la barra de la cocina.','un gato gris enorme duerme sobre la nota. una patita blanca.'],
 ['un perro se asoma por la puerta.','un perro con una oreja levantada.','un perro trae una pelota.','un perro duerme junto a la nota.'],
 ['un ojo detrás de las plantas acuáticas.','un pez se asoma.','un pez junto al vidrio.','un pez y una hilera de burbujas.'],
 ['un helecho y un cactus.','un brote nuevo en el borde de la ventana.','el helecho se inclina un poco más hacia ti.','una florecita en el cactus.']
],
pad=n=>String(n).padStart(2,'0'),now=()=>{let x=new Date;return pad(x.getHours())+':'+pad(x.getMinutes())},
ms=86400000,iso=n=>new Date(n*ms).toISOString().slice(0,10),
today=()=>{let x=new Date;return Date.UTC(x.getFullYear(),x.getMonth(),x.getDate())/ms},
date=n=>new Date(n*ms).toLocaleDateString('es-MX',{weekday:'short',month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}),
no=n=>['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez'][n]||String(n),
text=(s,x)=>$(s).textContent=x,hide=(s,h)=>$(s).hidden=!!h,
make=(p,t,s='',k='')=>{let e=document.createElement(t);e.className=k;e.textContent=s;p.append(e);return e},
safe=(s,n,blank=false)=>typeof s==='string'&&s.length<=512&&!/[\p{Cc}\u2028-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s)
 &&(blank&&s===''||/[^\s\p{Cf}\p{M}]/u.test(s))&&G.letters(s).length<=n,
integer=(n,l,r)=>Number.isInteger(n)&&n>=l&&n<=r,arr=(x,n)=>Array.isArray(x)&&x.length===n,
clock=s=>typeof s==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(s),
isolate=s=>'\u2068'+s+'\u2069',
noteID=s=>typeof s==='string'&&/^[a-f0-9]{24}$/.test(s),
mapping=(m,n)=>arr(m,2)&&noteID(m[0])&&arr(m[1],n)&&
 m[1].every((i,j)=>integer(i,0,5)&&(!j||i>m[1][j-1])),
valid=a=>{
 if(!arr(a,9))return false
 let [r,u,p,k,f,l,j,b,id]=a
 return integer(r,0,1)&&safe(u,14)&&safe(p,14)&&integer(k,0,3)&&integer(f,0,2932896)&&integer(l,f,2932896)
 &&Array.isArray(j)&&j.length>=1&&j.length<=6&&j.every(x=>arr(x,3)&&integer(x[0],0,7)&&(clock(x[1])||!r&&x[1]==='')&&safe(x[2],40,x[0]!==7))
 &&(r?integer(b,f,l)&&(id===''||mapping(id,j.length)):Array.isArray(b)&&b.length<=3&&b.every(s=>safe(s,40))&&noteID(id))
 &&G.write(a).length<=4096
}
// Free text is never interpreted as a serving size or a dosage.
// Give prohibitions a wide berth, including leading bullets and quotation marks.
const plain=s=>s.normalize('NFKC').replace(/\p{Cf}/gu,'').toLowerCase(),
med=([i,,s])=>i===6||/\b(tablets?|pills?|meds?|medicin\w*|medication\w*|capsules?|dose\w*|insulin\w*|pastillas?|medicamentos?|comprimidos?|dosis)\b|\d\s*(mg|mcg|ml)\b/u.test(plain(s)),
quiet=x=>med(x)||!!x[2],
remark=(k,x)=>quiet(x)?'':words[k][x[0]],
markTime=x=>x[1]||'sin hora',
stage=()=>d===a[5]?3:min(2,Math.ceil(2*(d-a[4])/(a[5]-a[4]))),
nameLine=v=>'para {sitter} · {name}'.replace(/\{(sitter|name)\}/g,(_,x)=>'\u2068'+v[x==='name'?2:1]+'\u2069'),
key=i=>'sitter:'+a[8]+':'+d+':'+i,
memory=new Map()
let a,d,stamps=[],demo=false,preview=false,storeFail=false,lastDay,roll,active=false,ac,
job,file,serial,backTo,ctx
function stamp(i){
 let k=key(i)
 return get(k)||(get(k+':undo')?'':get(k+':via'))
}
function get(key){
 if(memory.has(key))return memory.get(key)
 try{let x=localStorage.getItem(key);return clock(x)?x:''}catch{storeFail=true;return ''}
}
function put(key,v){
 if(!demo)try{if(v)localStorage.setItem(key,v);else localStorage.removeItem(key);memory.delete(key);return}catch{storeFail=true}
 memory.set(key,v)
}
function resetShare(){
 $('#copy').hidden=true;$('#copy').value='';text('#answer','');text('#said','')
}
function boot(){
 let t=today()
 demo=true;preview=false
 a=[0,'jo','mabel',0,t-3,t+2,[[0,'07:00','una medida. no dos.'],[2,'','el tazón azul.'],[1,'18:00','media lata.'],[5,'','el cordón con el nudo.']],['la comida está debajo del fregadero.','las toallas están en el cajón de arriba.'],'demo']
 if(location.hash||location.pathname.includes('/you'))try{
  let v=G.read()
  if(!valid(v))throw 0
  a=v;demo=false
 }catch{
  text('#bad','falta parte del enlace. pide que te manden la nota otra vez.')
  a=null;hide('#paper',true);hide('footer',true);hide('#kitchen',true);return
 }
 page(a[0]?a[7]:t)
 if(!demo)matchReport(a)
}
async function matchReport(v){
 let [r,,,,,,rows,day,meta]=v
 if(r&&(!meta||day!==today()))return
 let id=r?meta[0]:meta,prefix='sitter:'+id+':',saved=0,conflict=false
 try{
  let keys=await Promise.all(rows.map(async([kind,,line],j)=>{
   let i=r?meta[1][j]:j
   let bytes=new TextEncoder().encode(JSON.stringify([id,...v.slice(1,6),i,kind,line]))
   let hash=await crypto.subtle.digest('SHA-256',bytes)
   return btoa(String.fromCharCode(...new Uint8Array(hash)))
  }))
  if(!r){
   localStorage.setItem(prefix+'rows',JSON.stringify(keys))
   return
  }
  let known=JSON.parse(localStorage.getItem(prefix+'rows'))
  if(!known||today()!==day)return
  if(!keys.every((s,j)=>known[meta[1][j]]===s)){
   text('#warning','las instrucciones no coinciden. consulta con la otra persona a cargo. no se añadieron huellas.')
   return
  }
  rows.forEach(([,time],j)=>{
   let k=prefix+day+':'+meta[1][j],old=localStorage.getItem(k)||localStorage.getItem(k+':via')
   if(old||localStorage.getItem(k+':undo')){
    if(old!==time||localStorage.getItem(k+':undo'))conflict=true
    return
   }
   localStorage.setItem(k+':via',time)
   saved++
  })
  text('#warning',(saved?'se añadieron huellas a la nota de hoy. ':'')+(conflict?'aquí hay registros distintos. antes de repetir una tarea, consulta con la otra persona a cargo.':saved?'':'estas huellas ya están en la nota de hoy.'))
 }catch{
  if(r)text('#warning','revisa la nota y compara las horas con la otra persona a cargo. este navegador no pudo guardar todos los cambios.')
  else{storeFail=true;sayWarning()}
 }
}
function crayon(p,s){
 if(!s)return
 let b=make(p,'p','','crayon')
 make(b,'span',adds[a[3]]+' ','speaker');b.append(s)
}
function sayWarning(){
 if(demo||a[0])return text('#warning','')
 let via=stamps.some((s,i)=>s&&!get(key(i)))
 text('#warning',storeFail?'este navegador puede perder las huellas. compara las horas en el chat.':
  via?'«informe» indica que la huella llegó por un enlace compartido. confirma si ya se hizo la tarea antes de repetirla.':'')
}
function paintStamp(i,b,flash=false){
 let v=stamps[i],x=a[6][i]
 b.classList.toggle('fresh',!!v&&flash)
 b.setAttribute('aria-pressed',String(!!v))
 let via=!!v&&!get(key(i))
 b.setAttribute('aria-label',[jobs[x[0]],markTime(x),x[2]&&isolate(x[2]),v?(via?'según el informe · ':'huella de este teléfono · ')+v+'. deshacer':'todavía no'].filter(Boolean).join(' · '))
 b.lastChild.textContent=via?'informe\n'+v:v||'todavía no'
}
function tick(i,b){
 if(!active||a[0])return
 if(today()!==d){page(today());text('#warning','ya cambió el día. revisa la fecha.');return}
 let s=stamp(i)
 if(stamps[i]!==s){page(d);text('#warning','cambiaron las huellas. revisa las horas.');return}
 if(s&&!confirm([jobs[a[6][i][0]],markTime(a[6][i]),a[6][i][2],'¿quitar la huella ( '+s+' ) de este teléfono?'].filter(Boolean).join('\n')))return
 if(today()!==d||stamp(i)!==s)return page(today())
 resetShare()
 let v=stamps[i]=s?'':now()
 if(s)put(key(i)+':undo',s)
 put(key(i),v)
 put(key(i)+':via','')
 if(v)put(key(i)+':undo','')
 paintStamp(i,b,true);sayWarning()
 text('#said',[jobs[a[6][i][0]],markTime(a[6][i]),v?'huella de este teléfono · '+v:'huella eliminada'].join(' · '))
 hide('#report',!stamps.some(Boolean));sound(v?'stamp':'rub')
}
function row(x,i){
 let block=make(T,'div','','task'+(med(x)?' med':'')),p=make(block,'div')
 make(p,'strong',a[0]?jobs[x[0]]:markTime(x)+' · '+jobs[x[0]])
 if(x[2])make(p,'p',x[2],'ink').dir='auto'
 if(a[0])make(p,'p','huella de este teléfono · '+x[1])
 if(a[0]||!active&&!stamps[i])return
 if(!active){make(p,'p',(!get(key(i))?'según el informe · ':'huella de este teléfono · ')+stamps[i]);return}
 let b=make(block,'button','','stamp')
 b.type='button'
 b.innerHTML='<svg aria-hidden="true" viewBox="0 0 50 50"><ellipse cx="10" cy="21" rx="4" ry="6" transform="rotate(-25 10 21)"/><ellipse cx="20" cy="13" rx="4" ry="6"/><ellipse cx="31" cy="13" rx="4" ry="6"/><ellipse cx="41" cy="21" rx="4" ry="6" transform="rotate(21 41 21)"/><path d="M12 35Q25 11 38 35Q41 44 31 41Q25 39 19 41Q9 44 12 35"/></svg><span></span>'
 paintStamp(i,b)
 b.onclick=()=>{if(T.contains(b))tick(i,b)}
}
function page(n){
 let [r,u,p,k,f,l,j,places]=a,t=lastDay=today()
 d=max(f,min(l,n));active=!r&&t===d
 resetShare();T.replaceChildren();V.replaceChildren();$('#where').replaceChildren()
 stamps=r?[]:j.map((_,i)=>stamp(i))
 H.textContent=r?'una nota de '+isolate(p):'cuidados'
 text('#for',r?'con '+isolate(u):nameLine(a))
 hide('nav #prev',r||f===l);hide('#next',r||f===l)
 $('#prev').disabled=d<=f;$('#next').disabled=d>=l
 let day=$('#date');day.replaceChildren()
 make(day,'strong',(active?'hoy · ':'')+'día '+no(d-f+1))
 day.append(date(d))
 hide('#today',r||active||t<f||t>l)
 hide('#return',!preview)
 hide('#report',r||!stamps.some(Boolean))
 text('#report',demo?'ver informe':active?'enviar el informe de hoy':'enviar el informe de ese día')
 let past=!r&&d<t&&stamps.some(Boolean)
 text('#guide',r?'las horas corresponden al lugar donde se marcó cada tarea':active?(demo?'ejemplo · ':'')+'toca una patita al terminar cada tarea. ¿se turnan? revisa primero el chat.':past?'huellas de ese día':d<t?'la nota original · para consultar':'así será ese día. vuelve entonces.')
 sayWarning()
 j.forEach((x,i)=>{if(!past||stamps[i])row(x,i)})
 if(!r&&places.length){
  let w=$('#where');make(w,'h3','dónde está cada cosa')
  places.forEach(s=>make(w,'p',s,med([7,'',s])?'ink exact':'ink').dir='auto')
 }
 if(r)crayon(V,reports[k][stage()])
 else if(d>=t){
  let notes=j.map(x=>remark(k,x)).filter(Boolean)
  crayon(V,notes.length?notes[(d-f)%notes.length]:[
   'DEJÉ UN PELO EN EL DOBLEZ.',
   '¡ME SÉ TUS ZAPATOS DE MEMORIA! ¡DE MEMORIA!',
   'FIRMÉ CON BURBUJAS.',
   'EL HELECHO FIRMÓ CADA HOJA CON SUS INICIALES.'
  ][k])
 }
 if(d===l&&(r||active||t>l)){
  let g=make(V,'div','','grade')
  make(g,'h3','carta de recomendación para '+isolate(u))
  make(g,'b','5 / 5').setAttribute('aria-hidden','true');make(g,'span','cinco de cinco','sr')
  crayon(g,grades[k])
 }
 text('#foot',demo?preview?'un informe de ejemplo.':'un ejemplo. toca una patita o vuelve al primer día.':r?'con cariño, desde la barra de la cocina.':'¿se turnan? abre primero esta nota y luego el informe de hoy en este mismo navegador. los teléfonos no se sincronizan. antes de repetir una tarea, confirmen entre ustedes si ya se hizo.')
 draw()
}
$('#prev').onclick=()=>page(d-1)
$('#next').onclick=()=>page(d+1)
$('#today').onclick=()=>page(today())
function send(v,info,box){
 if(valid(v))G.send(location.origin+'/es/sitter/you/#'+G.write(v),{info,box})
 else info.textContent='acorta un poco el texto para que quepa en el enlace.'
}
$('#report').onclick=()=>{
 if(active&&today()!==d)return page(today())
 if(stamps.some((s,i)=>stamp(i)!==s)){page(d);text('#warning','cambiaron las huellas. revisa las horas y vuelve a enviar.');return}
 let v=a.slice()
 v[0]=1;v[6]=a[6].flatMap(([i,,s],k)=>stamps[k]?[[i,stamps[k],s]]:[])
 v[7]=d;v[8]=demo?'':[a[8],stamps.flatMap((s,i)=>s?[i]:[])]
 if(!v[6].length)return
 if(demo){backTo=a;a=v;preview=true;page(d);scrollTo(0,0);H.focus({preventScroll:true})}
 else send(v,$('#answer'),$('#copy'))
}
$('#return').onclick=()=>{a=backTo;preview=false;page(d);midnight();scrollTo(0,0)}
function midnight(){
 clearTimeout(roll)
 if(!a[0]&&today()!==lastDay)page(today())
 let t=new Date;t.setHours(24,0,0,80)
 if(!a[0])roll=setTimeout(midnight,max(100,min(60000,+t-Date.now())))
}
function sync(){
 if(!a||a[0]||demo||!stamps.some((s,i)=>s!==stamp(i)))return
 let i=[...T.querySelectorAll('.stamp')].indexOf(document.activeElement)
 page(d)
 if(i>=0)T.querySelectorAll('.stamp')[i]?.focus({preventScroll:true})
 text('#said','se actualizaron las huellas. revisa las horas.')
}
addEventListener('storage',sync)
addEventListener('hashchange',()=>location.reload())
// The maker. A new version gets its own blank set of paw prints.
let touched=false,lastDraft=''
function fresh(){
 file=null;L.hidden=true;L.value=I.textContent='';F.textContent='en video'
}
function labels(){
 let all=[...J.children]
 all.forEach((e,i)=>{
  let words=['tarea','hora opcional','quitar tarea','nota · 40 letras','borrar hora']
  ;[...e.children].forEach((b,n)=>b.setAttribute('aria-label',words[n]+' · '+(i+1)))
 })
 hide('#add',all.length===6)
}
function add(i,t=''){
 if(J.children.length>=6)return
 let row=make(J,'div','','tarea'),s=make(row,'select'),h=make(row,'input'),b=make(row,'button','×'),line=make(row,'input','','line')
 jobs.forEach((x,y)=>s.add(new Option(x,y)))
 s.selectedIndex=i;h.type='time';h.value=t;b.type='button'
 line.dir='auto';line.autocomplete='off';line.placeholder='una nota breve';line.autocapitalize='none';line.spellcheck=false;line.setAttribute('autocorrect','off')
 let clear=make(row,'button','sin hora','any')
 clear.type='button'
 h.oninput=()=>clear.textContent='sin hora'
 clear.onclick=()=>{h.value='';h.setCustomValidity('');touched=true;fresh();clear.textContent='sin hora ✓'}
 b.onclick=()=>{touched=true;let next=row.nextElementSibling;row.remove();labels();fresh();(next?.firstChild||$('#add')).focus({preventScroll:true})}
 labels();fresh()
}
kinds.forEach((s,i)=>K.add(new Option(s,i)))
$('#add').onclick=()=>{touched=true;add(7);J.lastChild.firstChild.focus()}
G.fit(D)
$('#make').onclick=()=>{
 if(!A.value&&!Z.value&&!J.children.length){
  A.value=iso(today());Z.value=iso(today()+4)
  add(0,'07:00');add(2);add(1,'18:00')
 }
 fresh();D.showModal();D.scrollTop=0
}
$('#back').onclick=()=>{job?.abort();D.close()}
D.oncancel=()=>job?.abort()
D.oninput=e=>{if(J.contains(e.target))touched=true;e.target.setCustomValidity?.('');fresh()}
K.onchange=()=>{
 fresh()
 if(touched)return
 J.replaceChildren()
 if(K.selectedIndex===3){
  for(let s of ['revisa la tierra.','revisa las hojas.','busca brotes nuevos.']){
   add(7);J.lastChild.querySelector('.line').value=s
  }
 }else if(K.selectedIndex===2)add(7)
 else{add(0,'07:00');add(K.selectedIndex===1?3:2);add(1,'18:00')}
}
function error(e,s){
 I.textContent=s;e.setCustomValidity(s);e.focus();e.reportValidity()
}
function draft(){
 for(let e of D.querySelectorAll('input,textarea'))e.setCustomValidity('')
 for(let e of [W,P])if(!safe(e.value.trim(),14))return error(e,'un nombre de hasta 14 letras.')
 let f=A.valueAsNumber/ms,l=Z.valueAsNumber/ms
 if(!integer(f,0,2932896))return error(A,'elige el primer día.')
 if(!integer(l,f,2932896))return error(Z,'elige el mismo día de inicio o una fecha posterior.')
 let j=[]
 for(let row of J.children){
  let [s,h,,line]=row.children,i=s.selectedIndex
  if(h.validity.badInput||h.value&&!clock(h.value))return error(h,'escribe una hora o deja el campo en blanco.')
  if(i===6&&!safe(line.value,40))return error(line,'escribe las instrucciones exactas para dar la medicina · hasta 40 letras.')
  if(!safe(line.value,40,i!==7))return error(line,'una línea breve de hasta 40 letras.')
  j.push([i,h.value,line.value])
 }
 if(!j.length){I.textContent='añade al menos una tarea.';return $('#add').focus()}
 let w=$('#places'),places=w.value.split('\n').filter(x=>x.trim())
 if(places.length>3||places.some(x=>!safe(x,40)))return error(w,'hasta tres líneas de 40 letras cada una.')
 let content=JSON.stringify([W.value.trim(),P.value.trim(),K.selectedIndex,f,l,j,places])
 if(content!==lastDraft){lastDraft=content;serial=null}
 serial??=Array.from(crypto.getRandomValues(new Uint8Array(12)),x=>x.toString(16).padStart(2,'0')).join('')
 let v=[0,W.value.trim(),P.value.trim(),K.selectedIndex,f,l,j,places,serial]
 let full=[1,...v.slice(1,6),j.map(([i,,s])=>[i,'23:59',s]),l,[serial,j.map((_,i)=>i)]]
 if(valid(v)&&valid(full))return v
 I.textContent='acorta un poco el texto para que quepa en un solo enlace.'
}
$('form').onsubmit=e=>{e.preventDefault();let v=draft();if(v)send(v,I,L)}
// A winter kitchen, in 400 drawing units. The counter runs into the paper.
const navy='#203448',deep='#152839',snow='#fff6db',sky='#9dcacb',mint='#498c85',pine='#145259',ochre='#eda33a',peach='#f8b16c',red='#b13020',coral='#dc4b31',fur='#6e7c8b',light='#a7b4bd',dark='#3a4a61'
function at(x,y,r=0,w=1,h=w){ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.scale(w,h)}
function end(){ctx.restore()}
function box(f,x,y,w,h){ctx.fillStyle=f;ctx.fillRect(x,y,w,h)}
function dot(f,x,y,w,h=w,r=0){ctx.beginPath();ctx.ellipse(x,y,w,h,r,0,7);ctx.fillStyle=f;ctx.fill()}
function path(f,d,w=0){
 let l=new Path2D('M'+d)
 if(w){ctx.lineWidth=w;ctx.strokeStyle=f;ctx.stroke(l)}else{ctx.fillStyle=f;ctx.fill(l)}
}
function line(f,x,y,u,v,w=1){path(f,x+' '+y+'L'+u+' '+v,w)}
function grad(y,z,...colors){
 let g=ctx.createLinearGradient(0,y,0,z);colors.forEach((f,i)=>g.addColorStop(i/(colors.length-1),f));return g
}
function type(s,x,y,size,width,f=navy,hand=false){
 ctx.direction=G.way(s);ctx.textAlign='center';ctx.fillStyle=f
 ctx.font=hand?size+'px CounterSerif,Georgia,serif':'600 '+size+'px Jost,system-ui,sans-serif'
 ctx.fillText(s,x,y,width)
}
function star(x,y,r,f=snow){at(x,y,0,r);path(f,'0 -1Q.08 -.1 .8 0Q.08 .1 0 1Q-.12 .1 -.8 0Q-.1 -.1 0 -1');end()}
function souvenir(c){
 ctx=c;at(108,94,-.01,2.4)
 dot('#5f391f',0,2,36);dot('#edb745',0,0,36);dot(snow,0,0,34);dot('#14516a',0,0,32);dot('#8fd5d4',0,0,29)
 dot('#ffe28a',10,-13,10)
 path('#267186','-29 0H29A29 29 0 0 1 -29 0')
 for(let i=0;i<4;i++)path(snow,(-23+3*i)+' '+(5+4*i)+'q5 -3 9 0t9 0t9 0',1.3)
 path('#f6ae4d','-28 7L-10 -3L6 3L20 1L0 10Z')
 path(snow,'-18 2L-13 -16H-6L-3 2Z')
 path(coral,'-19 -16L-10 -23L-2 -16ZM-14 -11H-5V-7H-15ZM-17 -4H-4V0H-18Z')
 path(navy,'-14 -14H-7V-11H-14Z')
 for(let [x,y] of [[4,-4],[14,-3]])path(navy,x+' '+y+'q2 -4 5 -2q1 -3 5 -3',1.2)
 star(-22,-16,6);end()
}
function paw(x,y,z=1,f=deep){
 at(x,y,0,z);path(f,'-8 4Q0 -10 8 4Q10 10 0 8Q-10 10 -8 4')
 for(let i of [-1.5,-.5,.5,1.5])dot(f,6*i,-9+2.6*i*i,2.6,3.6,i*.28)
 end()
}
function room(h){
 box('#c5cfb7',0,0,400,h)
 for(let y=0;y<175;y+=23)for(let x=0;x<400;x+=26){
  box((x+y)%3?'#8bb8ac':'#9cbfb2',x,y,25,22)
  dot('#cee2c855',x+4,y+3,2,1)
 }
 box('#764635',97,0,201,133);box('#f1c389',102,0,191,127)
 box(grad(0,120,'#70afca','#ffdcab','#ffbc67'),108,0,179,120)
 dot('#fff0a659',230,64,44);dot('#fff6c8',230,64,28)
 for(let i=0;i<6;i++){
  let y=86+(i*17)%23
  at(122+30*i,y)
  box(['#457589','#9e6151','#d37e54'][i%3],-14,0,29,34)
  box('#754b44',6,-17,5,14)
  path('#39576b','-17 1L-1 -13L17 1Z')
  path('#fff4d8','-15 -1L-1 -14L16 -1',4)
  for(let k of [-9,3]){box(navy,k,5,6,11);box(peach,k+1,7,4,7)}
  end()
 }
 for(let i of [116,151,262,274]){
  at(i,121,0,i===151?.74:1);path(pine,'-19 0L-9 -22H-16L-6 -40H-11L0 -62L11 -40H6L16 -22H9L19 0Z')
  path(snow,'-8 -44L0 -62L9 -43L0 -51ZM-10 -27L-3 -35L8 -27L0 -30Z');end()
 }
 for(let i=0;i<50;i++)dot('#fffdeaab',111+i*67%173,5+i*i*37%107,i%3*.65+.45)
 box('#fff5cd',108,116,179,6)
 for(let i of [-1,1]){
  at(i===1?109:286,116,0,i,-1)
  for(let j=0;j<14;j++){
   at(4*j,0,j*.06-.4,.94-j*.051)
   line('#e7ffffde',0,0,0,43,1.4)
   for(let k=0;k<5;k++)for(let v of [-1,1])line('#fffce9cb',0,7*k,v*(10-k),7*k+10,1.5)
   end()
  }
  end()
 }
 box('#92563a',191,0,12,124);box('#ffe1af',197,0,7,124)
 box('#92563a',105,35,183,9);box('#ffe1af',105,36,183,4)
 box('#794733',96,122,200,11);box('#ffdfa0',94,121,205,6)
 for(let j of [-1,1]){
  at(j===1?98:298,0,0,j,1)
  path('#275865','0 0H58Q41 44 20 63L35 113H0Z')
  path('#4c9693','3 0H49L13 60L24 108H3Z')
  path('#a4c5aa','12 59L18 0H27ZM21 59L38 0H47Z')
  for(let i=0;i<10;i++)line('#e6e2bb99',1,5+i*10,max(17,55-i*6),5+i*10,3)
  line('#cf7133',0,62,25,57,7);line(ochre,0,60,25,56,4)
  end()
 }
 // An open doorway and the low clearance under the sofa.
 box('#754835',0,0,97,168);box('#edb878',0,0,92,166)
 box('#345765',0,0,85,164)
 for(let i=0;i<10;i++)box('#72a39c68',i*10,0,3,108)
 box('#74432c',20,22,44,55);box(ochre,21,23,41,52);box('#ffe3ad',24,26,35,46)
 dot('#cb542e',43,51,11,14,.46);path(pine,'46 41Q46 29 56 34Q54 41 46 41')
 box('#2e1c22',0,108,83,51)
 path('#652f32','0 87Q47 75 66 88L71 109Q89 103 82 137H0Z')
 path('#c14c35','0 85Q46 75 63 88L68 111L63 120H0Z')
 path('#f08a50','0 115H62L61 128H0Z')
 path('#e26b38','60 119Q58 101 70 101Q84 98 80 119L77 130H59Z')
 line('#ffbd6c',0,126,59,126,2)
 at(21,101,.21);box('#efa944',-14,-14,28,26);star(0,0,10);end()
 box('#94613f',0,156,95,20)
 // Refrigerator, enamel handle and postcard.
 path('#2b595d','302 172V64Q302 49 323 49H400V172Z')
 path('#568d84','306 171V64Q306 51 322 51H400V171Z')
 path('#c7dfbb','315 162V64Q315 51 337 51H400V162Z')
 path('#fff0bc','317 82Q317 55 337 55H392',3)
 box('#427171',304,95,96,4);box('#fff0cc',319,99,81,2)
 for(let y of [66,108]){box(wood,322,y,9,22);box('#fdbf6e',321,y,7,19);box(snow,322,y+1,3,17)}
 at(367,81,.15)
 box(snow,-18,-17,36,32);box('#4ba6ae',-15,-14,30,23);dot('#ffe289',8,-7,4)
 path('#faf3cb','-14 9L-3 -8L5 2L11 -3L15 9Z');dot(red,-1,-14,4);end()
 box('#683c2d',0,159,400,h-159);box(grad(162,h,'#b2653c','#edb476','#c27c4d'),0,163,400,h-163)
 path('#ffe4a94f','138 163H254L400 '+h+'H218Z')
 for(let i=0;i<33;i++)line('#602c2229',i*79%423-58,165+i*31%(h-165),i*79%423+17,165+i*31%(h-165),1.3)
}
const wood='#7f4732'
function tins(){
 for(let j=0;j<2;j++){
  at(111+37*j,167,0,j?.78:1)
  dot('#55291c55',-3,1,29,5)
  box(j?pine:red,-19,-54,38,54);dot(j?pine:red,0,0,19,3)
  box(j?mint:coral,-13,-52,28,53)
  box(ochre,-21,-55,42,7);dot('#ffc866',0,-55,21,3)
  dot(snow,0,-25,14);dot(ochre,0,-25,12);star(0,-25,10,j?pine:red)
  for(let y of [-44,-7])line('#fbe5a9',-17,y,17,y,1.7)
  end()
 }
}
function fruit(){
 at(351,155)
 dot('#50231669',0,34,56,8)
 dot('#284a4f',0,1,48,16)
 for(let [x,y,k] of [[-8,-16,0],[22,-21,1],[-26,0,1],[3,0,2],[30,-1,0]]){
  at(x,y);dot('#964023',0,1,16);dot([ochre,coral,'#acd05e'][k],1,-2,15,14)
  dot('#fff1ad',6,-8,5,2,-.45);line(wood,0,-14,3,-21,2)
  path(pine,'0 -14Q-15 -12 -17 -24Q-2 -25 0 -14');end()
 }
 path('#166473','-49 0Q-43 38 0 37Q43 37 49 0Q0 15 -49 0')
 path(sky,'-48 2Q0 17 48 2L42 14Q0 25 -42 14Z')
 for(let k=-3;k<=3;k++)star(k*11,25-k*k,5)
 end()
}
function bowl(s,x,y){
 at(x,y)
 dot('#56262073',-3,9,65,11)
 path('#8b2f27','-45 -27L-57 2Q-60 16 0 16Q60 16 57 2L45 -27Z')
 path('#c5492b','-45 -27L-55 4Q0 19 55 4L45 -27Z')
 dot('#ffce86',0,-26,45,10);dot('#572e2b',0,-26,40,7);dot('#994436',0,-24,36,4)
 type(s,0,3,16,88,snow);star(-47,0,4);star(47,0,4)
 end()
}
function eye(x,y,j,closed,dog){
 at(x,y,0,j,1)
 if(closed)path(deep,'-10 -2Q0 7 11 -4',3.4)
 else{
  dot(deep,0,0,12,13);dot(dog?'#fff8d3':'#ffc95e',0,1,10.5,11)
  dot(deep,-2,0,dog?8:4,10)
  dot('white',-4,-5,2.8);dot(snow,1,4,1.1)
 }
 end()
}
function face(dog,closed=false){
 let f=dog?'#c76c35':fur,g=dog?'#ffbe67':light
 for(let j of [-1,1]){
  at(0,0,0,j,1)
  if(dog){dot('#6c3526',54,0,21,46,-.24);dot('#9c4c2c',55,-1,18,43,-.26)}
  else{
   path(deep,'15 -36L52 -65Q60 -45 52 -5Z')
   path(f,'16 -32L50 -60Q57 -43 51 -13Z')
   path('#ed9e89','24 -33L48 -53L47 -21Z')
   path('#ffcc99','32 -31L43 -43L40 -30Z')
  }
  end()
 }
 dot(deep,0,0,59,49);dot(f,0,-1,57,47)
 dot(g,4,1,51,43)
 if(dog){dot('#93422b',-24,-5,22,29,.3);path(snow,'-4 -42H7L17 15H-14Z')}
 else for(let j of [-1,0,1]){
  at(j*14,-43,j*.22);path(dark,'-6 2Q-4 16 0 24Q6 13 6 1Z');end()
 }
 for(let j of [-1,1]){
  at(0,0,0,j,1)
  if(!dog){
   path(dark,'55 0L37 7L54 8ZM52 14L33 15L46 23Z')
   path(f,'45 -25L63 -14L53 -12L64 -5L46 1Z')
   for(let i=0;i<3;i++)line(deep,19,16+i*5,72-i*2,8+i*11,1.4)
  }
  dot(dog?snow:'#d2d4cc',12,18,18,13,.1)
  end()
  eye(23*j,-4,j,closed,dog)
  if(!closed)path(deep,(j*22-10)+' -22q12 '+(j===1?'-8 19 -5':'2 19 6'),3)
 }
 if(dog&&!closed){dot('#7a2331',0,27,11,9);dot('#ef847d',0,34,8,11);line(red,0,30,0,37,1.4)}
 path(deep,'0 15V23Q-7 30 -14 22M0 23Q8 30 15 22',2)
 dot(dog?deep:'#9e5356',0,12,dog?12:7,dog?8:4)
 dot(dog?'#9d9789':'#ffb69e',-2,10,4,1.7)
 for(let i of [-1,1])for(let j=0;j<3;j++)dot(dark,i*(11+4*j),16+j%2*4,1)
}
function foot(x,y,color,s=1){
 at(x,y,-.04,s);dot(deep,0,2,21,12)
 for(let i=-1;i<2;i++){dot(color,i*11,-abs(i)*1.6,9,11);if(i<1)path('#28334788',(i*11+5)+' 4q2 -3 0 5',1.2)}
 end()
}
function pet(k,n,rest){
 let dog=k===1,f=dog?'#c9703d':fur,g=dog?'#eda251':light
 dot('#52291d66',0,11,131,12)
 if(rest){
  path(deep,'39 -14Q142 -9 114 -68Q106 -86 94 -71',24)
  path(f,'39 -14Q142 -9 114 -68Q106 -86 94 -71',19)
  if(!dog)for(let [x,y,r] of [[114,-68,-.4],[119,-48,-.1],[115,-31,.55]])dot(dark,x,y,10,4,r)
  dot(deep,13,-29,92,55);dot(f,13,-30,90,53);dot(g,20,-43,72,39)
  if(!dog)for(let i=0;i<3;i++)dot(f,22+i*20,-64+i*4,7,16,.3)
  at(-46,-29,-.17,.89);face(dog,true);end()
  foot(-5,15,dog?g:snow);foot(-76,9,f)
 }else{
  dot(deep,0,-27,72,47);dot(f,0,-28,70,45)
  dot(g,2,-19,44,35)
  path(red,'-46 -38Q0 -15 46 -38L44 -24Q0 -3 -44 -23Z');dot(ochre,0,-17,9);star(1,-18,6)
  at(0,-73,.09);face(dog);end()
  foot(-46,7,f);foot(43,8,dog?g:snow)
  if(dog&&n===2){dot('#af4425',-13,0,16);dot(ochre,-12,-2,15);path(snow,'-24 -10Q-5 -8 -8 10',3)}
 }
}
function tank(n){
 dot('#55271b66',0,7,86,11)
 path('#d0f1e8','-55 -115Q-111 -42 -50 0Q0 11 50 0Q111 -42 55 -115Z')
 path(grad(-104,0,'#84dcdb','#167b91'),'-62 -100Q-105 -38 -45 -3Q0 7 45 -3Q105 -38 62 -100Z')
 dot('#acffff',0,-99,62,6)
 dot(pine,0,-115,62,10);dot(sky,0,-116,57,7)
 function fish(){
  at(-32+n*15,-52-n*4,.15,.84+n*.09)
  path('#f16b2f','-21 0Q-40 -8 -41 -19Q-57 -3 -44 19Z')
  path(coral,'-14 -14Q-4 -38 17 -17L6 -9')
  dot(red,0,0,30,20);dot('#ff9143',1,-1,29,18)
  dot('#ffd775',6,8,20,9);dot(coral,-10,4,11,6,-.34)
  dot(snow,14,-6,10);dot(deep,18,-5,6);dot('white',20,-8,2)
  dot(red,29,3,4,3);end()
 }
 if(n<2)fish()
 for(let j of [-1,1]){
  at(-39*j,-10,0,j===1?1:-.65,1)
  for(let k=-2;k<=2;k++)dot(k%2?pine:'#57954f',k*10,-27+(k*k*3),7,43-k*k*5,k*.24)
  end()
 }
 if(n>=2)fish()
 for(let i=0;i<17;i++)dot([ochre,snow,coral][i%3],i*31%95-47,-7-i*i%9,5,4)
 for(let i=0;i<=n;i++){dot(snow,43-i%2*9,-65-i*9,3.9);dot('#71c0c7',43-i%2*9,-65-i*9,2.7)}
 path('#fffeefd4','-61 -86Q-74 -54 -61 -38',4);star(68,-67,7)
}
function green(n){
 dot('#55271b77',0,5,113,12)
 for(let j=-3;j<=3;j++){
  at(-22,-41,.42*j+n*.068,.74+(j*j%4)*.07)
  path(pine,'0 0Q10 -68 0 -114',3)
  for(let i=0;i<8;i++)for(let k of [-1,1])dot((j+i)%2?pine:'#699c46',k*(20-i*1.8)+5,-23-i*11,23-i*1.9,6,-k*.55)
  end()
 }
 if(n){at(-5,-54,.38);path('#bcd352','0 0Q-14 -93 6 -95C22 -96 12 -74 6 -84',5);end()}
 for(let k of [0,1]){
  at(k?68:-29,0,0,k?.7:1)
  if(k){
   dot(pine,0,-86,29,59);dot('#44865d',4,-86,24,58)
   dot('#326549',25,-92,16,28,.65)
   for(let i=0;i<36;i++)star(i*33%40-17,-62-i*13%67,2.8,'#f7d888')
   if(n===3){for(let i=0;i<6;i++)dot('#e35350',12*sin(i),-145+12*cos(i),8);dot(ochre,0,-145,7)}
  }
  path('#9a402a','-49 -54H49L38 0H-38Z')
  path('#d56135','-35 -53H47L37 -3H-28Z')
  box('#ffae6c',-52,-57,104,13);box('#9a402a',-51,-44,101,5)
  for(let i=-2;i<=2;i++)star(i*15,-22,8)
  end()
 }
}
function still(v,n,h,post=false){
 let k=v[3],p=v[2],dog=k===1
 room(h);tins();fruit()
 if(!post&&k<2&&n===0){
  if(dog){at(21,87,.32,.56);face(true);end()}
  else for(let i of [-1,1]){dot('#ffdc76',38+i*10,146,6,5);dot(deep,38+i*10,146,2,5);dot(snow,37+i*10,144,1)}
 }else if(!post&&k<2&&n===1){
  at(dog?46:353,dog?156:46,0,dog?.83:.60)
  if(dog){at(0,-15,.25,.71);face(true);end();dot('#703e27',25,-49,9,24,.46);foot(20,7,ochre);foot(-20,7,ochre)}
  else{
   dot(dark,0,-19,48,29);path(dark,'-32 -23L-34 -69L-10 -55H10L35 -70L32 -20Z')
   dot(fur,4,-25,40,32);dot(light,0,-15,39,20)
   for(let i of [-1,0,1])dot(dark,i*12,-38,3,11)
   path(dark,'14 -2Q-86 0 -73 39Q-69 54 -60 49',14)
   for(let i=0;i<4;i++)dot(fur,-64+i*15,8-i*3,3,7,.2)
  }
  end()
 }
 if(post){
  let y=h-43
  at(198,y-27,-.075)
  box('#62331e77',-145,1,297,60)
  box('#fff1c7',-147,-4,296,60);path('#cd9d6d','-147 -4L0 46L149 -4',2)
  dot(red,0,38,15);paw(0,38,.88,snow)
  end()
  if(k<2){
   at(66,h-37,0,.78);bowl(p,0,0);end()
   at(215,y-31,n===3?0:(1-n)*.055,n===3?1.38:1.26+n*.09)
   pet(k,n,n===3)
   end()
  }else{
   at(192,y-32,0,1.17)
   if(k===2)tank(n);else green(n)
   end();bowl(p,75,h-38)
  }
 }else{
  if(n===3&&k<2){
   at(246,215,.02);box(snow,-137,-8,278,45)
   for(let i=0;i<3;i++)line(sky,-130,i*9,129,i*9)
   end()
  }
  at(n===3?236:201,204,0,k<2?1:.99)
  if(k<2&&n>=2)pet(k,n,n===3)
  if(k===2)tank(n)
  if(k===3)green(n)
  end()
  bowl(p,n<2&&k<2?191:78,196)
 }
}
function draw(){
 if(job||!a)return
 let h=a[0]?304:230
 C.height=h*3
 ctx=C.getContext('2d');at(0,0,0,3);ctx.lineJoin=ctx.lineCap='round'
 still(a,stage(),h,!!a[0]);end()
 let scene=progress[a[3]][stage()]
 if(a[0]&&a[3]<2)scene=stage()===3?
  ['un gato gris duerme con una patita blanca sobre el sello.','un perro duerme encima del sobre.'][a[3]]:
  ['un gato gris con una patita blanca está sentado en la carta.','un perro trajo el correo.'][a[3]]
 C.setAttribute('aria-label','sol de invierno en la barra de la cocina. en el tazón se lee « '+isolate(a[2])+' ». '+scene)
 souvenir($('#magnet').getContext('2d'))
}
// Short, quiet effects. No audio is needed to know whether a job was stamped.
function fx(c,k,t){
 let r=c.sampleRate,l=k==='stamp'?.16:k==='drop'?.52:.28,b=c.createBuffer(1,floor(r*l),r),x=b.getChannelData(0),z=0
 for(let i=0;i<x.length;i++){
  let s=i/r,m=Math.random()*2-1,f=n=>sin(n*tau*s)
  z+=.19*(m-z)
  x[i]=cl(i/60)*cl((x.length-i)/180)*(k==='rub'?.062*(m-z)*sin(PI*s/l)**2*(.6+.36*f(14)):
   k==='drop'?(.19*f(632)+.09*f(1207)+.1*z)*Math.exp(-12*s):
   (.21*f(181)+.28*z)*Math.exp(-34*s))
 }
 let e=c.createBufferSource();e.buffer=b;e.connect(c.destination);e.start(t)
}
function sound(k){
 try{
  if(!ac||['closed','interrupted'].includes(ac.state)){
   G.close(ac);ac=new (window.AudioContext||window.webkitAudioContext)()
  }
  let c=ac,t=performance.now()
  if(c.state==='running')fx(c,k,c.currentTime)
  else c.resume().then(()=>{
   if(ac===c&&c.state==='running'&&performance.now()-t<400)fx(c,k,c.currentTime)
  }).catch(()=>{})
 }catch{}
}
// The film uses only the current draft. Quiet pages carry no red writing.
function pen(wax){
 let f=wax?red:pine
 path(wax?'#bc3726':navy,'0 0L13 -5H100V5H13Z')
 box(f,17,-5,75,10);box(wax?'#ffb477':'#edad50',22,-5,64,10)
 for(let i of [24,27,79,82])box(f,i,-5,1.5,10)
 box('#fffbcc79',14,-3,85,2)
 if(wax){dot(red,55,0,9,4);star(55,0,4)}
 else{box(gold,92,-5,6,10);path(gold,'96 3H74V6',2);box(navy,100,-2,5,4)}
}
const gold='#ffbe58'
function filmPlan(v){
 let pages=[],t=0,list=v[6].slice()
 while(list.length){
  let lines=list.splice(0,2),len=lines.length===2?8:6
  pages.push({lines,start:t,len});t+=len
 }
 let add=v[6].map(x=>remark(v[3],x)).find(Boolean)
 if(add){pages.push({lines:[],start:t,add});t+=4}
 return {pages,seconds:t+3}
}
// Wrap without changing any characters, particularly spaces or numbers.
function wrap(s){
 if(G.letters(s).length<=23)return [s]
 let a=G.letters(s),i=Math.ceil(a.length/2)
 for(let j=0;j<6;j++)for(let k of [i+j,i-j])if(a[k]===' '&&k>0&&k<a.length-1)return [a.slice(0,k+1).join(''),a.slice(k+1).join('')]
 return [s]
}
function movieFrame(c,t,v,{pages,seconds}){
 ctx=c;at(0,0,0,c.canvas.width/400);c.lineJoin=c.lineCap='round'
 at(0,0,0,1,.86);still(v,3,230);end()
 box(grad(190,500,'#c07e50','#f2be7a','#9b522f'),0,190,400,320)
 for(let i=0;i<10;i++)line('#914e2f55',i*49,190,i*55-32,500,1.5)
 let n=pages.filter(e=>e.start<=t).length-1,{start,lines,len}=pages[n],u=t-start,sw=t-seconds+3
 let moving=1-ease(u/.58)
 at(198+moving*425,322+moving*14,-.026+moving*.17)
 box('#58261570',-171,-134,350,284);box('#eed198',-175,-135,350,280)
 box(grad(-139,140,'#ffeec4','#fffbed','#ffefca'),-175,-139,350,280)
 type(nameLine(v),0,-111,21,242,navy)
 if(pages.length>1)type((n+1)+'/'+pages.length,152,-117,12,30)
 line('#3c7e8a',-155,-101,155,-101,1.4)
 let tool=null,add=pages[n].add
 lines.forEach((x,i)=>{
  let y=lines.length===1?-27:-69+103*i
  if(i)line('#81a69c',-155,y-27,155,y-27)
  type(markTime(x)+' · '+jobs[x[0]],0,y,21,310)
  if(x[2])wrap(x[2]).forEach((s,j)=>type(s,0,y+30+j*28,22,310))
 })
 if(add){
  type(adds[v[3]],0,-36,22,302)
  let q=u-1.15,r=cl(q/1.48)
  ctx.font='16px CounterSerif,Georgia,serif'
  let w=min(293,ctx.measureText(add).width),x0=-w/2,y0=26
  if(r){
   at(x0,y0,-.014)
   ctx.beginPath();ctx.rect(-3,-19,6+r*w,25);ctx.clip()
   ctx.textAlign='left';ctx.direction='ltr';ctx.fillStyle=red;ctx.font='16px CounterSerif,Georgia,serif'
   let width=min(w,ctx.measureText(add).width)
   ctx.beginPath();ctx.rect(-4,-20,5+width*r,26);ctx.clip()
   ctx.fillText(add,0,0,w)
   end();w=width
  }
  if(q>=-.32&&q<1.68){
   let lift=q<0?1-ease((q+.32)/.32):ease((q-1.48)/.2)
   tool=[x0+r*w+lift*320,y0-.014*r*w-5+3*sin(52*q)-18*lift,q]
  }
 }
 if(tool){at(tool[0],tool[1],-.87+.07*cos(19*tool[2]),1.16);pen(true);end()}
 end()
 at(52,194,-.18,.24);c.drawImage($('#magnet'),-108,-95);end()
 let push=v[3]<2?ease((sw-.69)/.4):0,fall=v[3]<2?cl((sw-.88)/.62):0
 at(92-push*101-86*fall,485+120*fall*fall,-.06-push*.25-3*fall,1.53)
 pen(false);end()
 let x=451-196*ease(sw/.67)-113*push+367*ease((sw-1.34)/.86)
 if(x<427&&v[3]<2){
  at(x,476,.08-.11*push)
  dot('#4c251e55',132,10,162,29)
  let dog=v[3]===1
  path(deep,'1 -19Q63 -37 302 -32V23Q107 34 1 22Z')
  path(dog?'#a8562b':fur,'1 -16Q97 -34 302 -29V19Q108 29 2 19Z')
  path(dog?'#f3ac55':light,'6 -18Q86 -33 302 -29V-3L4 8Z')
  for(let j=0;j<3;j++)dot(dog?wood:dark,61+j*32,-9,7,16,.3)
  at(0,2,1.56,1.55);foot(0,0,dog?'#f3b566':snow,1.1);end();end()
 }
 end()
}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files}))return await navigator.share({files})}
 catch(e){if(e.name==='AbortError')return}
 let b=document.createElement('a')
 b.download=f.name;b.href=URL.createObjectURL(f);b.click()
 setTimeout(()=>URL.revokeObjectURL(b.href),60000)
}
F.onclick=async()=>{
 if(job)return job.abort()
 let v=draft()
 if(!v)return
 if(file&&file.key===G.write(v))return share(file.data)
 let task=job=new AbortController(),signal=job.signal,plan=filmPlan(v),seconds=plan.seconds,
 spec={width:864,height:1080,fps:30},progress=p=>{if(!signal.aborted)F.textContent='cancelar · '+Math.round(100*p)+'%'}
 file=null;$('#fields').disabled=$('#send').disabled=true;I.textContent='';L.hidden=true;progress(0)
 try{
  let m=await import('/weightless/movie.js')
  let sound=null,Audio=window.OfflineAudioContext||window.webkitOfflineAudioContext
  let audio=Audio&&(await m.canFilm({...spec,sound:true})).ok
  if(!audio){
   if(!(await m.canFilm({...spec,sound:false})).ok)throw 0
   I.textContent='este navegador puede hacer el video sin sonido.'
  }
  if(signal.aborted)return
  if(audio){
   let c=new Audio(2,seconds*48000,48000)
   for(let {add,start} of plan.pages){
    fx(c,'stamp',start+.46)
    if(add)for(let j=0;j<5;j++)fx(c,'rub',start+1.15+.28*j)
   }
   if(v[3]<2){fx(c,'rub',seconds-2.31);fx(c,'drop',seconds-1.49)}
   sound=await c.startRendering()
  }
  await document.fonts?.ready
  if(signal.aborted)return
  let result=await m.film({...spec,seconds,signal,sound,onProgress:progress,draw:(c,t)=>movieFrame(c,t,v,plan)})
  if(!signal.aborted)file={key:G.write(v),data:new File([result.blob],'sitter.mp4',{type:'video/mp4'})}
 }catch{if(!signal.aborted)I.textContent='esta vez no salió el video. prueba con el enlace.'}
 finally{
  job=null;$('#fields').disabled=$('#send').disabled=false;F.textContent=file?'enviar o guardar':'en video';draw()
 }
}
G.nap(()=>{
 job?.abort();G.close(ac);ac=null;clearTimeout(roll)
},()=>{
 if(!a)return
 midnight();sync()
})
window.SITTER={seconds:12,draw:(x,t)=>{
 let v=[0,'jo','mabel',0,1,6,[[0,'07:00','una medida. no dos.'],[2,'','el tazón azul.'],[1,'18:00','media lata.']],[],'demo']
 if(x.canvas.width<=x.canvas.height)return movieFrame(x,t,v,filmPlan(v))
 // the picture on the link: the counter, and the note with an opinion on it
 ctx=x;at(0,0,0,x.canvas.width/400);x.lineJoin=x.lineCap='round'
 at(-50,-6,0,.99);still(v,3,230);end();box('#9b522f',338,0,70,215)
 at(293,104,.03);box('#58261570',-99,-86,204,186);box(grad(-90,92,'#ffeec4','#fffbed','#ffefca'),-103,-91,204,186)
 type('7:00 · breakfast',0,-55,19,190);type('una medida. no dos.',0,-25,24,190,navy,true);line('#81a69c',-88,-8,86,-8)
 type('el gato añade:',0,13,14,170)
 x.textAlign='center';x.fillStyle=red;x.save();x.rotate(-.045);x.font='25px CounterSerif,Georgia,serif';x.fillText('I HAVE A VERY',-3,44,186);x.fillText('SMALL WATCH.',0,74,186);x.restore();end()
 at(375,190,-.62,.8);pen(true);end();end()
}}
boot();if(a)midnight()
document.fonts?.load('600 24px Jost').then(draw,draw)
document.fonts?.load('24px CounterSerif').then(draw,draw)
})()
