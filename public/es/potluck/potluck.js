/* For the question everybody asks before a dinner. Whoever’s having people over lays the table: what for, which day, what’s covered already, what’s still missing. The link goes in the chat, and each person who opens it sees one long table with a place set for them, picks something to bring or writes their own, or just comes as they are, which gets the best napkin. The page gives back a link with everybody on it so far, and two links that crossed can be put together on any phone. The ingredients of a dish can go on its label in the cook’s own words; the page never says that anything is safe to eat. A raccoon under the tablecloth would like it known that he’s invited. The morning after, the same link knows whose bowl that is. The names, the dishes and the day are in the links and nowhere else: pointcast.xyz/potluck/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('#maker'),Q=$('#guest'),
I=$('#status'),L=$('#link'),F=$('#reel'),W=$('#want'),N=$('#name'),O=$('#own'),U=$('#inside'),
calm=matchMedia('(prefers-reduced-motion: reduce)'),{PI,sin,cos,min,max,ceil,floor}=Math,
K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
quick=['hielo','tenedores','sillas','algo verde','un postre','un cucharón','cuchillo con filo','alguien que abra el vino'],
lang=document.documentElement.lang||'en',zone=()=>Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC',
local=z=>new Intl.DateTimeFormat('sv-SE',{timeZone:z,calendar:'gregory',numberingSystem:'latn'}).format(new Date),
nice=s=>new Date(s+'T12:00Z').toLocaleDateString(lang,{weekday:'long',month:'long',day:'numeric',timeZone:'UTC'}),
hour=t=>new Date('2027-01-01T'+t+'Z').toLocaleTimeString(lang,{hour:'numeric',minute:'2-digit',timeZone:'UTC'}),
id=()=>Array.from(crypto.getRandomValues(new Uint32Array(2)),n=>n.toString(36).padStart(7,'0')).join(''),
uid=x=>typeof x==='string'&&/^[a-z0-9]{14}$/.test(x),
iso=s=>'\u2068'+s+'\u2069',json=JSON.stringify,
set=(s,v)=>$(s).textContent=v,hide=(s,v)=>$(s).hidden=!!v,
el=(p,t,s)=>{let b=document.createElement(t);b.textContent=s;p.append(b);return b},
val=s=>$(s).value.trim(),lines=x=>x.value.split('\n').map(s=>s.trim()).filter(Boolean),
ok=(s,n,exact=false)=>typeof s==='string'&&s.length<=512&&(exact||s===s.trim())&&
 /[^\s\p{M}\p{Cf}]/u.test(s)&&!/[\p{Cc}\u2028-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s)&&G.letters(s).length<=n,
fit=x=>G.write(x).length<=4096
function valid(x){
 if(!Array.isArray(x)||x.length!==9)return false
 let [a,b,d,t,z,h,f,w,r]=x
 if(!uid(a)||!ok(b,24)||typeof d!='string'||!/^[1-9]\d{3}-\d\d-\d\d$/.test(d)||
 typeof t!='string'||t!==''&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(t)||!ok(z,64)||!ok(h,16))return false
 try{if(new Date(d+'T00:00Z').toISOString().slice(0,10)!==d)return false;local(z)}catch{return false}
 return [f,w].every((l,i)=>Array.isArray(l)&&l.length<=6+i*2&&l.every(s=>ok(s,28)))&&
 Array.isArray(r)&&r.length<=16&&r.every(p=>Array.isArray(p)&&p.length===5&&uid(p[0])&&
 Number.isSafeInteger(p[1])&&p[1]>0&&ok(p[2],16)&&(p[3]===''||ok(p[3],28))&&
 (p[4]===''||!!p[3]&&ok(p[4],28,true)))&&new Set(r.map(p=>p[0])).size===r.length&&fit(x)
}
const types=/*as is*/[
 'ice cubes|ice|hielo|hielos','some forks|forks|tenedores','chairs|sillas','salad|salads|ensalada|ensaladas|something green|algo verde',
 'dessert|postre|cake|pastel|tarta','big spoon|spoon|cuchara grande|cucharon','knife that cuts|knife|cuchillo que corte|cuchillo con filo|cuchillo',
 'wine|vino','hummus|humus','bread|pan|baguette','cheese|queso','pizza','olives|aceitunas',
 'cookies|galletas','grapes|uvas','ham|jamon','pie|pay','water|agua','soda|refrescos|refresco',
 'chips|papas fritas|totopos','guacamole|guac','rice|arroz','tacos','tamales','chicken|pollo',
 'fruit|fruta','pasta|espagueti|spaghetti','soup|sopa','flowers|flores','napkins|servilletas','beer|cerveza','lemons|limones'
]/*to here*/.map(s=>s.split('|')),
norm=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/^(a|an|the|un|una|unos|unas|el|la|los|las) /,'').trim(),
kind=s=>types.findIndex(l=>l.includes(norm(s))),
pairs=/*as is*/[
 ...types.filter((_,i)=>![3,4,5,6,9,19,26].includes(i)),
 ['bread','pan'],['baguette'],['pasta'],['espagueti','spaghetti'],['totopos'],
 ['salad','salads','ensalada','ensaladas'],['something green','algo verde'],
 ['dessert','postre'],['cake','pastel'],['tarta'],['big spoon','cuchara grande','cucharon'],
 ['knife','cuchillo'],['knife that cuts','cuchillo que corte','cuchillo con filo'],
 ['someone to open the wine','alguien que abra el vino','quien abra el vino'],['chips'],['papas fritas']
]/*to here*/,
same=(a,b)=>a.normalize().toLowerCase()===b.normalize().toLowerCase()||
 pairs.some(l=>l.includes(norm(a))&&l.includes(norm(b))),
missing=x=>{
 let w=x[7].slice()
 for(let p of x[8]){
  let j=w.findIndex(s=>same(s,p[3]))
  if(j>=0)w.splice(j,1)
 }
 return w
},
sample=()=>['00000000000000','la mesa de la cocina',local(zone()),'19:00',zone(),'jo',
 ['hummus','un cucharón','uvas'],[quick[0],quick[1],quick[3]],
 [['00000000000001',1,'sam','pastel de limón',''],['00000000000002',1,'bea','', ''],['00000000000003',1,'sol','aceitunas','']]],
key=()=> 'potluck:'+v[0],mem=new Map
let v,demo,mine,base,morning,items,storageOK=true,conflict=false,job,file,paused=false
function get(k){
 if(mem.has(k))return mem.get(k)
 try{return JSON.parse(localStorage.getItem(k))}catch{storageOK=false;return null}
}
function put(k,s){
 try{localStorage.setItem(k,json(s));mem.delete(k)}catch{storageOK=false;mem.set(k,s)}
}
// A person has a number, even if two people have the same name.
// The higher revision wins. A tie is settled the same way on every phone.
const compare=(x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0,
related=(x,y)=>valid(y)&&json(x.slice(0,8))===json(y.slice(0,8))
function merge(x,y){
 if(!related(x,y))return x
 let m=new Map
 for(let p of [...x[8],...y[8]]){
  let a=m.get(p[0])
  if(!a||p[1]>a[1]||p[1]===a[1]&&json(p)>json(a))m.set(p[0],p)
 }
 let u=[...x.slice(0,8),[...m.values()].sort(compare)]
 return valid(u)?u:null
}
function remember(x){
 let u=merge(x,get('potluck:'+x[0]))
 if(!u){conflict=true;return false}
 conflict=false;v=u;put(key(),v)
 try{history.replaceState(null,'','#'+G.write(v))}catch{}
 return true
}
const mineRow=x=>x[8].find(p=>p[0]===mine),
late=()=>!demo&&local(v[4])>v[2],
warning=()=>set('#bad',conflict?'no caben todas las respuestas. guarda los dos enlaces y revisa los nombres en el chat.':!storageOK?'este navegador no puede guardar la mesa. deja abierta esta pestaña y pega las respuestas abajo.':'')
function boot(){
 demo=true;mine=null;conflict=false;set('#bad','')
 if(location.hash||location.pathname.includes('/you/'))try{
  let x=G.read()
  if(!valid(x))throw 0
  demo=false;v=x;mine=get(key()+':me');remember(x);warning()
 }catch{demo=true;set('#bad',"falta parte del enlace. aquí tienes una mesa de muestra.")}
 if(demo)v=sample()
 render()
}
function refresh(e){
 if(paused||job||demo||Q.open||D.open)return
 if(morning&&e?.key?.startsWith(key()+':home:'))return render()
 let old=get(key()),u=merge(v,old),who=get(key()+':me')
 if(!u){
  let redraw=!conflict||late()!==morning
  conflict=true
  if(redraw)render()
  warning();return
 }
 if(related(v,old)&&json(u)!==json(old))put(key(),u)
 if(conflict||json(u)!==json(v)||who!==mine||late()!==morning){
  mine=who;remember(u);render();warning()
 }
}
$('#combine').onclick=()=>{
 if(job||demo)return
 refresh();clear();set('#result','')
 let before=location.href,x
 try{
  let h=new URL(val('#other')).hash
  if(!h||h.length>4097)throw 0
  try{history.replaceState(null,'',h);x=G.read()}finally{history.replaceState(null,'',before)}
  if(!related(v,x))throw 0
 }catch{return set('#result','pega un enlace completo de esta mesa.')}
 let u=merge(v,x)
 if(!u||!remember(u)){
  if(conflict){render();warning()}
  return set('#result','no cabe todo en un enlace. guarda los dos y compara los nombres.')
 }
 conflict=false;$('#other').value='';render();warning()
 set('#result','ya está todo junto. pasa este enlace.')
 $('#send').focus({preventScroll:true})
 $('#send').scrollIntoView({block:'center'})
}
function clear(){
 file=null;L.hidden=true;L.value=I.textContent='';F.textContent='en video'
}
function entries(x,am=false){
 let [,,,,,host,f,,r]=x
 return [...f.map((s,i)=>[host,s,'','h'+i]),...r.filter(p=>!am||p[3]).map(([id,n,u,s,w])=>[u,s,w,id+'.'+n])]
}
function talk(){
 if(morning)return 'lavé los platos. y las dos mangas.'
 return ['te guardé la mejor servilleta.',
  'me confiaron la lista. el lápiz lo amarraron.',
  'ya van cuarenta. una vez hasta me invitaron.'][parseInt(v[0].slice(-2),36)%3]
}
const home=p=>key()+':home:'+p[3],returned=p=>morning&&get(home(p))===true
function render(){
 clear();morning=late();items=entries(v,morning);hide('#hear',!items.length);set('#sound','')
 let [,s,d,t,z,h,,,r]=v,w=missing(v)
 set('#title',morning?'¿de quién es este plato?':s)
 set('#when',(morning?iso(s)+' · ':'')+nice(d)+(t?' · '+hour(t)+(zone()===z?'':' · '+z.replaceAll('_',' ')):'')+' · '+iso(h))
 set('#voice',talk())
 set('#ask',morning?items.length?'toca lo que ya devolviste':'ni un plato por lavar.':w.length?'¿qué falta?':'¿qué puedo llevar?')
 let needs=$('#needs');needs.replaceChildren()
 let full=!mineRow(v)&&r.length>=16
 if(!morning)for(let s of w){
  let b=el(needs,'button',s);b.dir='auto';b.disabled=full||conflict;b.onclick=()=>guest(s)
 }
 if(!morning&&full)el(needs,'p','ya hay 16 respuestas. pon la tuya en el chat.')
 hide('#join',morning||full||conflict);set('#join',demo?'probar una respuesta':mineRow(v)?'cambiar mi respuesta':'yo llevo…')
 hide('#share',demo||conflict);hide('#cross',demo);hide('#reel',morning)
 set('#hint',conflict?'':demo?'una muestra. pon tu propia mesa.':morning?'toca otra vez para deshacer. las marcas quedan solo en este navegador.':
 'pasa el enlace más reciente. abre aquí las respuestas para juntarlas.')
 set('#double',!morning&&v[7].some(s=>r.filter(p=>same(s,p[3])).length>v[7].filter(t=>same(s,t)).length)?'se apuntaron varias personas para lo mismo. guardé cada respuesta.':'')
 let list=$('#list'),hits=$('#hits');list.replaceChildren();hits.replaceChildren()
 hide('#cook',morning||!items.some(p=>p[1]))
 let height=heightFor(items)
 C.height=height*3;C.setAttribute('aria-label',morning?'un mapache lavando platos. cada plato limpio lleva un nombre.':'una mesa a la luz de las velas. dos patitas bajo el mantel. la lista viene después.')
 items.forEach((p,i)=>{
  let [u,s,n]=p,b=el(list,morning?'button':'div','')
  b.className='entry'
  el(b,'bdi',u);b.append(' · ');el(b,'bdi',s||'solo yo')
  if(n&&!morning){el(b,'small','qué lleva');el(b,'span',n).dir='auto'}
  if(!morning)return
  let x=el(hits,'div',''),[l,y]=position(i,items.length)
  Object.assign(x.style,{left:(l-65)/4.4+'%',top:(y-54)*100/height+'%',width:'29.5%',height:10800/height+'%'})
  x.setAttribute('aria-hidden','true')
  function update(){b.setAttribute('aria-pressed',String(returned(p)))}
  update();x.onclick=b.onclick=()=>{if(job)return;put(home(p),!returned(p));update();warning();still()}
 })
 play()
}
function error(q,s,b){
 let p=q.querySelector('p[role="alert"]')
 p.id=q.id+'Error'
 q.querySelector('[aria-invalid]')?.removeAttribute('aria-invalid')
 q.querySelector('[aria-describedby="'+p.id+'"]')?.removeAttribute('aria-describedby')
 let target=b?.closest('label')||q.querySelector('.gold')
 target.before(p);p.textContent=s
 if(b){b.setAttribute('aria-invalid','true');b.setAttribute('aria-describedby',p.id);b.focus()}
 if(s)p.scrollIntoView({block:'nearest'})
}
for(let q of [D,Q]){
 G.fit(q);q.querySelector('.back').onclick=()=>q.close()
 q.onclose=()=>{refresh();still()}
}
function show(q){stop();error(q,'');q.showModal();q.scrollTop=0}
$('#new').onclick=()=>{
 if(!$('#day').value)$('#day').value=local(zone())
 show(D)
}
function shortcuts(){
 $('#quick').replaceChildren()
 for(let s of quick){
  let b=el($('#quick'),'button',s)
  b.setAttribute('aria-pressed',String(lines(W).includes(s)))
  b.onclick=()=>{
   let l=lines(W)
   if(l.includes(s))l.splice(l.indexOf(s),1)
   else if(l.length<8)l.push(s)
   else return error(D,'hasta ocho cosas.')
   W.value=l.join('\n');error(D,'');shortcuts();$('#quick').children[quick.indexOf(s)].focus({preventScroll:true})
  }
 }
}
W.oninput=shortcuts;shortcuts()
$('#open').onclick=()=>{
 let f=lines($('#have')),w=lines(W),t=$('#hour'),d=val('#day')
 if(!ok(val('#what'),24))return error(D,'¿para qué ocasión? hasta 24 letras.',$('#what'))
 if(!d||d<local(zone()))return error(D,'elige hoy o una fecha posterior.',$('#day'))
 if(!t.validity.valid)return error(D,'revisa la hora o déjala en blanco.',t)
 if(!ok(val('#host'),16))return error(D,'un nombre de hasta 16 letras.',$('#host'))
 if(f.length>6||f.some(s=>!ok(s,28)))return error(D,'hasta seis cosas, 28 letras cada una.',$('#have'))
 if(w.length>8||w.some(s=>!ok(s,28)))return error(D,'hasta ocho cosas, 28 letras cada una.',W)
 let x=[id(),val('#what'),d,t.value,zone(),val('#host'),f,w,[]]
 if(!valid(x))return error(D,'revisa la fecha o acorta la lista.')
 demo=false;mine=null;conflict=false;remember(x);D.close();top()
}
function top(){
 render();if(!demo)warning()
 scrollTo(0,0);$('#title').focus({preventScroll:true})
}
function guest(choice){
 refresh()
 if(morning||job||conflict)return
 base=mineRow(v)
 if(!base&&v[8].length===16)return
 N.value=base?.[2]||'';O.value=choice||base?.[3]||''
 U.value=O.value===base?.[3]?base[4]:''
 let pick=$('#pick');pick.replaceChildren()
 set('#cleared','');U.oninput=()=>set('#cleared','')
 let previous=O.value
 O.oninput=()=>{
  if(previous!==O.value&&U.value){
   U.value='';set('#cleared','cambiaste lo que llevas. borré la nota de ingredientes.')
  }
  previous=O.value
  for(let b of pick.children)b.setAttribute('aria-pressed',String(b.textContent===O.value))
 }
 for(let s of missing(v)){
  let b=el(pick,'button',s);b.dir='auto'
  b.onclick=()=>{O.value=s;O.oninput();O.scrollIntoView({block:'nearest'})}
 }
 O.oninput()
 pick.previousElementSibling.hidden=!pick.children.length
 show(Q);N.focus()
}
$('#join').onclick=()=>guest()
$('#save').onclick=()=>val('#own')?answer(val('#own')):error(Q,'¿qué vas a llevar? hasta 28 letras.',O)
$('#me').onclick=()=>answer('')
function answer(s){
 let n=val('#name'),w=s?U.value:''
 if(!ok(n,16))return error(Q,'un nombre de hasta 16 letras.',N)
 if(s&&!ok(s,28))return error(Q,'¿qué vas a llevar? hasta 28 letras.',O)
 if(w&&!ok(w,28,true))return error(Q,'¿qué lleva? hasta 28 letras.',U)
 let x=demo?v:merge(v,get(key()))
 if(!x||late()||json(mineRow(x))!==json(base)||!demo&&get(key()+':me')!==mine)
  return error(Q,'la mesa cambió. vuelve y revisa la lista.')
 let p=[mine||id(),(base?.[1]||0)+1,n,s,w],u=[...x.slice(0,8),[...x[8].filter(y=>y[0]!==mine),p].sort(compare)]
 if(!valid(u)||!demo&&!remember(u))return error(Q,'no cabe en el enlace. acorta tu respuesta o escríbela en el chat.')
 mine=p[0];if(demo)v=u;else put(key()+':me',mine)
 Q.close();top()
 if(!demo){set('#hint','ya está tu respuesta. mándala al chat.');$('#send').focus();$('#send').scrollIntoView({block:'nearest'})}
}
$('#send').onclick=()=>{
 refresh();if(conflict)return warning()
 G.send(location.origin+'/es/potluck/you/#'+G.write(v),{info:I,box:L})
}
// The dining room, 440 units across.
let c
const ink='#242536',milk='#fff4d5',red='#c83d31',gold='#ffb63f',leaf='#367246',blue='#267581',
at=(x=0,y=0,r=0,s=1,h=s)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(s,h)},
end=()=>c.restore(),box=(f,x,y,w,h)=>{c.fillStyle=f;c.fillRect(x,y,w,h)},
o=(f,x,y,w,h=w,r=0)=>{c.beginPath();c.ellipse(x,y,w,h,r,0,7);c.fillStyle=f;c.fill()},
path=(f,s,w=0)=>{let q=new Path2D('M'+s);if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(q)}else{c.fillStyle=f;c.fill(q)}},
grad=(y,h,...a)=>{let g=c.createLinearGradient(0,y,0,h);a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g},
heightFor=a=>196+112*max(1,ceil(a.length/3)),
position=(i,n)=>[220+(i%3-(min(3,n-floor(i/3)*3)-1)/2)*137,111+112*floor(i/3)]
function text(s,x,y,n,w,f=ink,serif=false){
 c.textAlign='center';c.direction=G.way(s);c.fillStyle=f
 c.font=serif?'italic bold '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif'
 c.fillText(s,x,y,w)
}
function tape(s,x,y,w,r=0,f='#fff1bb',n=14){
 at(x,y,r)
 for(let j of [2,0]){
  at(-w/2,j)
  path(j?'#42241648':f,'0 -10h'+w+'l-2 4 2 3 -2 5 2 7h-'+w+'l2 -4 -2 -3 2 -4Z');end()
 }
 text(s,0,4,n,w-7);end()
}
function paw(x,y,r=0,s=1){
 at(x,y,r,s);o(ink,0,0,19,14)
 for(let i=-1;i<=1;i++){o('#373644',i*10,5,6,10-i*i*2);o('#c7ad97',i*10,11-i*i*2,2,2.6)}
 end()
}
function host(y,u,am,t){
 at(220,y)
 if(am){
  box('#466d76',-199,-50,398,99);box('#87b4b9',-190,-41,380,88)
  path(ink,'111 13V-65Q110 -106 74 -91Q57 -85 59 -59',13)
  path('#dce8dd','110 13V-67Q109 -103 75 -90Q59 -84 60 -60',8)
  box(blue,54,-61,12,5)
  for(let i=0;i<16;i++)o('#e9fcf3ce',-162+i*22,13+6*sin(i),10+i%6)
 }
 at(0,105*(1-u),.08*sin(t*1.5)*u)
 for(let j of [-1,1]){
  at(43*j,-55,.43*j);o(ink,0,0,19,27);o('#a9a39a',0,0,16,24);o('#603e42',0,2,11,17);end()
 }
 path(ink,'-71 -4Q-63 -77 0 -78Q62 -79 71 -4L59 -8L64 4Q0 49 -64 4L-59 -8Z')
 o(grad(-73,23,'#aaa99f','#726e71','#e0c596'),0,-24,65,50)
 for(let j of [-1,1]){
  at(0,0,0,j,1)
  path(milk,'4 -35Q25 -66 60 -34L65 -8Q30 16 0 8Z')
  path(ink,'2 -22Q24 -55 62 -28L64 -10Q46 4 9 -8Z')
  o('#111424',26,-24,10,11);o(milk,23,-29,3.6);o(gold,31,-21,1.6)
  path(ink,'16 -49Q22 -55 33 -53',3);end()
 }
 o(milk,0,-4,24,19);o(ink,0,-11,12,8);o('#a69b98',-3,-14,4,2)
 path(ink,'0 -6V1Q-6 7 -12 2M0 1Q6 8 12 2',2)
 end()
 box(am?'#477785':'#543126',-220,12,440,49)
 box(am?'#daeee7':'#d58749',-220,12,440,5)
 at(-104,21,-.17);box('#f7dfab',-44,-25,88,49)
 for(let j=0;j<4;j++){box(blue,-31,j*10-16,51-j*4,1);path(red,'-35 '+(j*10-17)+'l3 2 5 -6',2)}
 box(red,24,-30,5,53);end()
 for(let j of [-1,1]){
  if(am){at(j*62,7,-j*.6);box('#ca593e',-15,-21,30,32);box(milk,-19,-7,38,14);end()}
  paw(j*(am?74:60),10,j*.15)
 }
 o('#795039',128,25,17,5)
 let x=128-48*E((t-2.4)/.6)
 o('#83952e',x,18,11,8,-.5);o(red,x-6,20,3);o('#ebec97',x+2,14,4,2)
 end()
}
function cloth(h,am){
 box(grad(0,h,am?'#91c9c1':'#512b26',am?'#f4dda2':'#995331'),0,0,440,h)
 for(let x=0;x<440;x+=26){
  box('#52142b25',x,0,2,h)
  if(!am)o('#ffcf8244',x,18+sin(x)*7,6)
 }
 let bottom=h-118
 box('#51201f66',10,50,420,bottom)
 box(grad(41,bottom,am?'#fffadb':'#fbe4aa',am?'#fce5b8':'#e6b572'),12,41,416,bottom-28)
 for(let i=12;i<max(h,440);i+=28){
  if(i<425)box('#b440342b',i,41,10,bottom-28)
  if(i>41&&i<bottom)box('#bb49342b',12,i,416,10)
 }
 for(let x of [20,417])box('#a3362f',x,41,3,bottom-28)
 box('#93352d',12,bottom+9,416,5)
 for(let x of [61,379]){
  o('#61352360',x,52,23,6);o('#99552c',x,49,19,5);o(gold,x,48,16,3)
  box(am?milk:red,x-6,17,12,30);box('#ffe2ae',x-4,17,3,29)
  if(!am){o('#ffb73544',x,12,17);o(gold,x,10,5,10,.16);o(milk,x,13,3,6)}
 }
 for(let j of [-1,1])for(let i=0;i<8;i++){
  let x=220+j*(19+i*15)
  o(leaf,x,37+sin(i)*4,13,5,j*(i%2?.58:-.58));o(i%2?red:gold,x,37,3)
 }
}
function dish([u,s],am,foil=false,sketch=null){
 let k=foil?-1:sketch??kind(s)
 o('#63302155',3,12,55,23)
 o('#703830',0,5,53,25);o('#fff7d9',0,1,53,25);o(blue,0,0,50,22);o(milk,0,0,48,20);o('#e9d9b8',0,0,41,15)
 if(am){o('#ffffffb0',-17,-7,13,3,-.15);star(30,-13)}
 else if(!s||k===29){
  at(0,-7,-.15)
  for(let i=-2;i<=2;i++){box(i%2?'#b92c38':'#e55342',i*12-6,-24,13,48);box('#ffd079',i*12-3,-23,1,45)}
  box(gold,-34,-7,68,14);star(0,0);end()
 }else if(k<0){
  path(grad(-42,15,'#fff','#7893a5','#f7fcff','#7b889a'),'-48 3L-43 -20L-22 -37L9 -43L29 -30L46 -16L48 5Q1 28 -48 3')
  for(let j=-4;j<=4;j++)path(j%2?'#f6fcffb0':'#42577973',j*9+' 7l-6 -20 10 -8 -6 -9 13 11Z')
 }else if([1,5,6].includes(k)){
  for(let j of k===1?[-1,0,1]:[0]){
   at(12*j,-10,.9+j*.27);box(ink,-4,-8,8,36);box('#e1b55d',-3,-3,3,29)
   if(k===5)o('#8ca4b2',0,-19,12,18)
   if(k===6)path('#718da2','-4 -7V-40Q8 -34 7 -7Z')
   if(k===1){box('#62758a',-6,-20,12,13);for(let x of [-5,0,5])box('#576878',x-1,-34,2,16)}
   end()
  }
 }else if(k===2){
  for(let x of [-21,21]){
   box('#803b27',x-14,-40,28,19)
   for(let j of [-13,10])box(ink,x+j,-39,4,52)
   box('#c86b2c',x-16,-9,32,10)
  }
 }else if([7,17,18,30].includes(k)){
  for(let j of [-1,1]){
   at(16*j,7,.11*j)
   let f=k===17?'#6dbcca':k===18?red:k===30?'#844122':'#264834'
   box(f,-11,-34,22,37);o(f,0,-32,11,10);box(f,-5,-50,10,20)
   box(gold,-6,-51,12,4);box(milk,-11,-25,22,17);o(red,0,-16,5)
   box('#ffffff66',-8,-32,3,30);end()
  }
 }else if([4,10,11,15,16,24].includes(k)){
  let f=k===4?'#883e29':k===15?'#a6372b':'#cb7027'
  o(f,0,-4,42,19);o(k===15?'#ec8878':k===4?milk:gold,0,-13,42,19)
  for(let i=0;i<9;i++){
   let x=31*sin(i*7),y=-14+13*cos(i*7)
   if(k===4){o(red,x,y-2,5);o(milk,x-1,y-4,1.4)}
   if(k===11)o(red,x,y,6,4)
   if(k===10)o('#b46622',x,y,4,3)
   if(k===16)path(f,(i*7-28)+' -22l7 18',3)
   if(k===15)path('#913638',(i*6-28)+' -24l8 22',1.6)
  }
  if(k===24){
   o('#9e4421',0,-18,29,20)
   for(let j of [-1,1]){o('#e98a35',22*j,-9,13,14);o(milk,32*j,0,7,4)}
  }
 }else if([9,22,23].includes(k)){
  for(let i=-1;i<=1;i++){
   at(23*i,-9,.36+i*.2)
   o('#9d4817',0,2,15,25);o(k===23?'#afaf42':gold,0,0,14,25)
   for(let j=-2;j<=2;j++)o(k===22?j%2?leaf:red:milk,k===22?8:0,7*j,7,2,-.4)
   end()
  }
 }else{
  let f=[0,8,12,19,20,21,25,26,27].includes(k)?blue:red
  path(f,'-44 -10Q-38 32 0 17Q41 24 44 -10Z');o(milk,0,-10,45,18)
  o(k===8?'#e8b96e':k===20?'#99ac34':k===27?'#dc6230':'#984c29',0,-11,41,15)
  for(let i=0;i<28;i++){
   let x=33*sin(13*i)*cos(i),y=-13+10*cos(i*8)-i*.45
   if(k===0){
    at(x,y,sin(i));box('#87d6e6',-8,-8,16,16);box('#ecffff',-8,-8,15,4)
    box('#b5f2ff',-7,-4,4,10);end()
   }
   if(k===3)o([leaf,'#93bc41',red,'#679632'][i%4],x,y,9,6,i)
   if(k===8||k===20||k===27)o([leaf,red,gold][i%3],x*.78,y+7,2,1.5)
   if(k===12||k===14||k===31){
    o(k===31?'#ffdb34':k===14?'#633960':'#556326',x,y,7,6);o('#ffffff77',x-2,y-2,2)
   }
   if(k===13){o('#d48332',x,y,10,7);o(ink,x,y,2);o(ink,x+4,y-3,1.5)}
   if(k===19)path(i%2?gold:'#ffe080',x+' '+y+'l-6 -13 18 4Z')
   if(k===21)o(milk,x,y,7,3,i)
   if(k===25)o([red,gold,'#a1b62c'][i%3],x,y,8)
   if(k===26)path(i%2?'#fcbe4d':'#e26e29',x+' '+y+'q12 -9 7 1t-14 0',3)
   if(k===28){path(leaf,'0 0L'+x+' '+(y-11),2);o(i%2?milk:'#f26d4f',x,y-11,7);o(gold,x,y-11,3)}
  }
 }
 if(s)tape(s,0,am?-4:9,119,-.045)
 tape(u,0,s?am?20:32:24,104,.036,'#ffe7a3',15)
}
function star(x,y){path('#fff',''+x+' '+y+'l-7 -1 6 -2 2 -8 2 8 7 2 -7 2 -2 7Z')}
function begin(g,w){
 c=g;at(0,0,0,g.canvas.width/w);c.lineCap=c.lineJoin='round'
}
function scene(t){
 if(job||paused)return
 begin(C.getContext('2d'),440)
 let h=C.height/3
 cloth(h,morning)
 items.forEach((p,i)=>{
  let [x,y]=position(i,items.length),u=K((t-.23*i)/.46)
  if(!u)return
  let r=1-E(u)
  at(x,y-130*r+5*sin(PI*u),.2*r,1,1-.06*sin(PI*u))
  c.globalAlpha=returned(p)?.22:1-r;dish(p,morning);end()
 })
 at();c.beginPath();c.rect(0,h-179,440,179);c.clip()
 host(h-47,E((t-.45)/.96),morning,min(t,3.4));end();end()
}
// Three little sounds in each landing. The crockery, its rim and the table.
let raf,ac,start,anim=false
function stop(){
 cancelAnimationFrame(raf);anim=false;G.close(ac);ac=null;G.loud(false)
}
function still(){if(!anim)scene(20)}
function land(a,p,t,i){
 let k=kind(p[1]),f=(!p[1]?240:k<0?135:178+(k*89%425))+i*9
 for(let j=0;j<3;j++){
  let o=a.createOscillator(),g=a.createGain(),s=t+j*.026
  o.frequency.setValueAtTime(f*[1,2.04,.5][j],s)
  o.frequency.exponentialRampToValueAtTime(f*(j===1?1.95:.48),s+.14)
  g.gain.setValueAtTime(.0001,s)
  g.gain.exponentialRampToValueAtTime(.13/(j+1),s+.006)
  g.gain.exponentialRampToValueAtTime(.0001,s+.24)
  o.connect(g);g.connect(a.destination);o.start(s);o.stop(s+.25)
 }
}
function play(audio=false){
 stop()
 if(paused||job)return
 if(audio)try{
  G.loud(true)
  let a=ac=new (window.AudioContext||window.webkitAudioContext)()
  let fail=()=>{if(ac===a){G.close(a);ac=null;G.loud(false);set('#sound','toca otra vez para oírlo.')}}
  let z=a.createBufferSource()
  z.buffer=a.createBuffer(1,1,a.sampleRate);z.connect(a.destination);z.start()
  a.onstatechange=()=>{if(a.state==='interrupted'||a.state==='closed')fail()}
  a.resume().then(()=>{
   if(ac!==a||a.state!=='running')return
   let t=a.currentTime
   items.forEach((p,i)=>land(a,p,t+.365+.23*i,i))
   setTimeout(()=>{if(ac===a){G.close(a);ac=null;G.loud(false)}},900+230*items.length)
  }).catch(fail)
  setTimeout(()=>{if(a.state!=='running')fail()},900)
 }catch{stop();set('#sound','aquí no hay sonido.')}
 if(calm.matches||morning)return still()
 start=now();anim=true
 function tick(){
  let t=now()-start;scene(t)
  if(t<max(3.5,.23*items.length+.5))raf=requestAnimationFrame(tick)
  else anim=false
 }
 tick()
}
$('#hear').onclick=()=>{set('#sound','');play(true)}
// The link picture has its own table. No names or notes from the invitation.
function poster(){
 box('#1a4541',0,0,800,420)
 at(0,-68,0,1.82);cloth(446,false)
 at(94,113,.09,1.12);dish(['jo','hummus'],false);end()
 at(235,98,-.1,1.1);dish(['sam','hielo'],false);end()
 at(361,100,.08,1);dish(['sol','una sorpresa'],false);end()
 end()
 at(597,370,-.07,1.94);c.translate(-220,0);host(0,1,false,1);end()
 at(204,300,-.078)
 box('#41201a70',-169,-71,354,166);box(milk,-176,-78,352,166)
 box('#e09675',-154,-78,2,166)
 text('¿qué puedo',4,-8,60,302,ink,true);text('llevar?',3,59,68,302,red,true)
 end()
}
const beats=[2,3.25,4.5,5.75]
function shots(x){
 let l=entries(x)
 if(l.length>4)l=l.slice(0,3).concat([l.slice(3).find(p=>kind(p[1])<0&&p[1])||l[3]])
 for(let s of missing(x))if(l.length<4)l.push(['?',s])
 while(l.length<4)l.push(['?',''])
 return l
}
function film(g,t,x){
 let wide=g.canvas.width>g.canvas.height,w=wide?800:440,h=w*g.canvas.height/g.canvas.width
 begin(g,w)
 if(wide){at(0,0,0,1,h/420);poster();end();end();return}
 at(0,(h-550)/2);box('#582e23',0,-h,440,3*h);cloth(665,false)
 tape('',220,99,364,-.03);box(milk,39,60,362,65)
 text(x[1],220,103,33,331,ink,true)
 let list=shots(x)
 list.forEach((p,i)=>{
  let k=K((t-beats[i]+.51)/.51)
  if(!k)return
  at(118+i%2*204,208+floor(i/2)*148-350*(1-E(k)),.19*(1-k),1.48)
  dish(p,false);end()
 })
 if(t>7){
  at(220,479,.05,E((t-7)/.55));box(milk,-121,-36,242,72)
  text('¿y mi lugar?',0,16,52,208,red,true);end()
 }
 at(380,640-156*E((t-8.4)/.76),.25,2.4)
 box(ink,-12,0,24,94);paw(0,0,PI);end()
 end();end()
}
async function save(f){
 let files=[f]
 try{if(navigator.canShare?.({files}))return await navigator.share({files})}
 catch(e){if(e.name==='AbortError')return}
 let b=el(document.body,'a','');b.download=f.name;b.href=URL.createObjectURL(f);b.click();b.remove()
 setTimeout(()=>URL.revokeObjectURL(b.href),60000)
 I.textContent='¿no se guardó? abre esta página en tu navegador.'
}
F.onclick=async()=>{
 if(job)return job.abort()
 refresh()
 if(demo||morning||conflict)return
 if(file)return save(file)
 stop();still()
 let x=v,work=job=new AbortController(),signal=work.signal,spec={width:864,height:1080,fps:30}
 let buttons=[...document.querySelectorAll('button')].filter(b=>b!==F&&!b.disabled)
 buttons.forEach(b=>b.disabled=true)
 clear()
 function finish(){
  if(job!==work)return
  buttons.forEach(b=>b.disabled=false);job=null;F.textContent=file?'envíalo o guárdalo':'en video'
  refresh();still()
 }
 signal.addEventListener('abort',finish,{once:true})
 let progress=p=>{if(!signal.aborted)F.textContent='parar · '+Math.round(p*100)+'%'}
 progress(0)
 try{
  let m=await import('/weightless/movie.js'),sound=null,Audio=window.OfflineAudioContext||window.webkitOfflineAudioContext
  if(signal.aborted)return
  if(Audio&&(await m.canFilm({...spec,sound:true})).ok){
   if(signal.aborted)return
   let a=new Audio(2,576000,48000)
   shots(x).forEach((p,i)=>land(a,p,beats[i],i))
   sound=await a.startRendering()
  }else if((await m.canFilm({...spec,sound:false})).ok){
   if(signal.aborted)return
   I.textContent='el video saldrá sin sonido.'
  }else throw 0
  await document.fonts?.ready
  if(signal.aborted)return
  let out=await m.film({...spec,signal,seconds:12,sound,onProgress:progress,draw:(g,t)=>film(g,t,x)})
  if(!signal.aborted)file=new File([out.blob],'potluck.mp4',{type:'video/mp4'})
 }catch{if(!signal.aborted)I.textContent='esta vez no salió el video. prueba con el enlace.'}
 finally{finish()}
}
G.nap(()=>{paused=true;job?.abort();stop()},()=>{paused=false;refresh();still()})
addEventListener('storage',refresh)
addEventListener('hashchange',()=>location.reload())
setInterval(refresh,30000)
calm.onchange=()=>{stop();still()}
boot()
document.fonts?.load('600 22px Jost').then(still,still)
window.POTLUCK={seconds:12,draw:(ctx,t)=>film(ctx,t,sample())}
})()
