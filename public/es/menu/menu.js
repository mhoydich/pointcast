/* A waiter for everybody who can’t decide where to eat. Somebody writes down two to six places, or dishes, or films, and how many are at the table, and sends the menu. A pelican in a waistcoat brings it, takes a pencil out of its beak and waits. Everybody crosses out what they couldn’t face tonight and circles what they’d love, signs it and passes it on. “i don’t mind” is an answer the pelican will only accept the third time. When the last one at the table has had a turn it goes through the swing door and comes back with a silver lid. Nothing crossed out can be under it, the most circles wins, and everybody who opens the last link sees the same dish. The marks and the names are in the link and nowhere else: pointcast.xyz/menu/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),{min,max,sin,cos,PI,abs,floor,random}=Math
const C=$('canvas'),M=$('#marks'),F=$('#maker'),S=$('#share'),I=$('#status'),B=$('#link'),R=$('#film'),N=$('#name'),T=$('#time'),Y=$('#say'),P=$('#people'),A=$('#pass'),V=$('#vote'),D=$('#read'),K=$('#mind')
const calm=matchMedia('(prefers-reduced-motion: reduce)'),now=()=>performance.now()/1000
const key=s=>s.normalize('NFKC').toLowerCase().replace(/[\u200b\u2060\ufeff]/g,'').replace(/\s+/g,' ').trim()
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),ok=(s,n)=>typeof s==='string'&&s.length<=512&&s.trim()===s&&/[^\s\p{Cf}\p{M}]/u.test(s)&&!/[\x00-\x1f\x7f\u2028-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s)&&G.letters(s).length<=n
const list=(x,n,m)=>Array.isArray(x)&&x.length>=n&&x.length<=m
const unique=a=>new Set(a.map(key)).size===a.length
const none="lo que sea",url=d=>location.origin+'/es/menu/you/#'+G.write(d)
const fits=d=>G.write(d).length<=4096,full=d=>d[3].length===d[1]

function check(d){
 if(!list(d,5,5))throw 0
 let [seed,seats,items,votes,time]=d
 if(!Number.isInteger(seed)||seed<0||seed>=4200000000||!Number.isInteger(seats)||seats<2||seats>8||
 !list(items,2,6)||!items.every(x=>ok(x,24))||!unique(items)||!list(votes,0,seats)||
 !votes.every(v=>list(v,3,3)&&ok(v[0],10)&&Number.isInteger(v[1])&&v[1]>=0&&v[1]<(1<<items.length)&&
 Number.isInteger(v[2])&&v[2]>=-1&&v[2]<items.length&&!(v[1]&(1<<v[2])))||
 !unique(votes.map(v=>v[0]))||!(time===''||full(d)&&ok(time,10))||!fits(d))throw 0
 return d
}

// Every possible tie size divides 4,200,000,000.
function drawLot(){
 let n
 do{n=crypto.getRandomValues(new Uint32Array(1))[0]}while(n>=4200000000)
 return n
}
function pick([seed,,items,votes]){
 let best=-1,ties=[]
 items.forEach((s,i)=>{
  if(votes.some(v=>v[1]>>i&1))return
  let n=votes.filter(v=>v[2]===i).length
  if(n>best){best=n;ties=[]}
  if(n===best)ties.push(s)
 })
 return ties.length?ties[seed%ties.length]:''
}
const words=d=>pick(d)?'esta noche: '+pick(d):'no ganó nada. solo la tapa.'

let erase=-1,d,mode,seed,H,mask,fav,mind,clock=0,start=0,beat=0,last=0,stroke,away=false,filming=false,ac,muted=false
let file,movie,version=0
const pencils=['#a82f36','#176596','#24744e','#744599','#a35212','#00626a','#ac2866','#393846']
const store=v=>'menu:'+v[0]

function remember(v){
 try{
  let t=Date.now()
  localStorage.setItem(store(v),JSON.stringify([t,v]))
  for(let k of Object.keys(localStorage))if(/^menu:\d+$/.test(k)){
   try{if(t-JSON.parse(localStorage.getItem(k))[0]>86400000)localStorage.removeItem(k)}catch{}
  }
 }catch{}
}
function combine(v){
 if(full(v))return v
 try{
  let [t,other]=JSON.parse(localStorage.getItem(store(v)))
  if(Date.now()-t>86400000||!eq(v.slice(0,3),check(other).slice(0,3)))return v
  let a=v[3].slice()
  for(let b of other[3]){
   let old=a.find(x=>key(x[0])===key(b[0]))
   if(old&&!eq(old,b)||!old&&a.length===v[1]){
    $('#bad').textContent='los votos no coinciden. quédense con un solo enlace en el chat. si falta tu nombre, vota ahí.'
    return v
   }
   if(!old)a.push(b)
  }
  if(a.length>v[3].length){
   let joined=check([...v.slice(0,3),a,other[4]])
   let note=$('#bad'),add=document.createElement('button')
   note.textContent='también en este teléfono: '+a.slice(v[3].length).map(x=>'\u2068'+x[0]+'\u2069').join(', ')+'. '
   add.textContent='sumar estos votos'
   add.className='gold'
   add.onclick=()=>{
    if(d!==v)return
    if((mask||mind||fav>=0||N.value.trim())&&!confirm('¿dejas este voto a medias y sumamos los votos guardados?'))return
    saveTurn(joined)
   }
   note.append(add)
  }
 }catch{}
 return v
}

function fresh(){
 version++;file=null;R.textContent='en video';R.disabled=false
 I.replaceChildren();B.hidden=true;B.value=''
}
function message(s){Y.textContent=s}
function report(){
 let lines=[D.textContent,...d[2]],votes=d[3].slice()
 if(mode==='vote'&&(mask||fav>=0||mind))votes.push(['tus marcas',mask,fav])
 for(let [n,m,f] of votes){
  let a=d[2].filter((_,i)=>m>>i&1)
  lines.push(n+' · '+[a.length?'tachó: '+a.join(', '):'',f>=0?'marcó con un círculo: '+d[2][f]:'',!m&&f<0?none:''].filter(Boolean).join(' · '))
 }
 if(mode==='end')lines.push(words(d),G.letters(T.value).slice(0,10).join(''))
 G.bigger(lines.join('\n\n'))
}
D.onclick=report
function signatures(){
 let a=d[3].map(v=>'\u2068'+v[0]+'\u2069')
 D.textContent=(mode==='vote'?'voto '+(a.length+1)+' de '+d[1]:'mesa para '+d[1])+(a.length?' · ya votaron: '+a.join(', '):'')
 D.setAttribute('aria-label',D.textContent+'. leer el menú y las marcas en letra grande')
}
function announce(){
 message(mind?['','«lo que sea». ¿y cómo lo quieres, bien cocido?','un poco de pan mientras lo piensas.','el mesero ya se sentó.'][mind]+(mask?' tus cruces siguen contando.':''):'× lo descarta para todos. ○ marca tu favorito.')
}
function sync(){
 V.hidden=M.hidden=mode!=='vote';$('#end').hidden=mode!=='end'
 $('#next').hidden=mode!=='pass'
 $('#make').hidden=mode==='show';D.hidden=mode==='show'
 if(!F.open){
  $(mode==='pass'?'#next':'#make').before(S)
  S.hidden=!['pass','end'].includes(mode)
  R.hidden=mode==='pass'
  $('#send').textContent=mode==='pass'?'mandar el siguiente enlace':'mandar el resultado a todos'
 }
 $('#end label').hidden=!pick(d)
 signatures()
 $('#skip').hidden=!['ready','show'].includes(mode)
}
function turn(){
 mode='vote';erase=-1;start=clock;stroke=null;N.value='';mind=mask=0;fav=-1
 A.textContent=d[3].length+1===d[1]?'pedir':'sumar mi voto'
 M.replaceChildren()
 d[2].forEach((s,i)=>{
  for(let j of [0,1]){
   let b=document.createElement('button')
   b.type='button'
   b.style.cssText='height:'+100/d[2].length+'%;top:'+100*i/d[2].length+'%;'+(j?'right':'left')+':0'
   b.setAttribute('aria-label',(j?'encierra en un círculo ':'tacha ')+s)
   b.onclick=()=>mark(i,j);M.append(b)
  }
 })
 update();sync();announce();paint()
 if(d[3].length)message('vota una sola vez, en el enlace más reciente. '+Y.textContent)
}
function update(){
 Array.from(M.children).forEach((b,j)=>b.setAttribute('aria-pressed',!!(j%2?fav===j>>1:mask>>(j>>1)&1)))
}
function mark(i,circle){
 if(mode!=='vote')return
 erase=-1
 listen();sound(1)
 if(circle){
  if(d[3].some(v=>v[1]>>i&1))return message('alguien ya tachó ese. no puede ganar.')
  if(mask>>i&1)return message('primero toca tu cruz para quitarla.')
  fav=fav===i?-1:i
 }else{mask^=1<<i;if(fav===i)fav=-1}
 mind=0;update();announce();paint()
 if(mask===(1<<d[2].length)-1)message('todo tachado. vamos a necesitar otro menú.')
}
function point(e){
 let r=C.getBoundingClientRect()
 return [(e.clientX-r.left)*360/r.width,(e.clientY-r.top)*H/r.height]
}
M.onpointerdown=e=>{
 if(e.target!==M||stroke||!e.isPrimary||e.button)return
 let p=point(e)
 try{M.setPointerCapture(e.pointerId)}catch{return}
 stroke={id:e.pointerId,i:floor((p[1]-230)/50),a:[p]}
}
M.onpointermove=e=>{
 if(stroke?.id!==e.pointerId)return
 if(stroke.a.length<400)stroke.a.push(point(e))
 paint()
}
function drop(){if(stroke){stroke=null;paint()}}
M.onlostpointercapture=M.onpointercancel=e=>{if(stroke?.id===e.pointerId)drop()}
addEventListener('blur',drop)
M.onpointerup=e=>{
 if(stroke?.id!==e.pointerId)return
 let {a,i}=stroke,end=point(e)
 drop()
 if(i<0||i>=d[2].length||end[0]<0||end[0]>360||abs(end[1]-255-50*i)>32)return
 a.push(end)
 let xs=a.map(p=>p[0]),ys=a.map(p=>p[1]),w=max(...xs)-min(...xs),h=max(...ys)-min(...ys)
 let dist=Math.hypot(end[0]-xs[0],end[1]-ys[0])
 if(max(w,h)<10||w>15&&h>18&&dist<max(w,h)*.6)mark(i,true)
 else if(w>=14&&w>h*1.5)mark(i,false)
}
K.onclick=()=>{
 if(fav>=0)return message('primero toca tu círculo para quitarlo.')
 listen();mind=min(3,mind+1);beat=clock;sound(1)
 announce();paint()
}

function finish(){
 mode='end';sync();message(words(d)+(T.value?' · nos vemos ahí · '+T.value:''));paint()
}
function serve(){
 listen();start=clock;mode='show';sync()
 if(calm.matches)return finish()
 message('un momento, por favor.');paint()
}
$('#skip').onclick=()=>{
 if(mode==='ready')serve()
 else if(mode==='held'){listen();mode='show';message('un momento, por favor.')}
 else finish()
}
$('#again').onclick=serve

function open(v){
 d=v;H=278+50*d[2].length;C.height=2*H
 $('#scene').style.setProperty('--wide',36000/H+(CSS.supports('height','1dvh')?'dvh':'vh'))
 M.style.top=23000/H+'%';M.style.height=5000*d[2].length/H+'%'
 $('section').append(S);fresh();mind=mask=0;fav=-1;stroke=null
 T.value=full(d)&&pick(d)?d[4]:''
 T.setCustomValidity('');N.setCustomValidity('')
 if(full(d)){
  mode='ready';sync();start=clock
  message('ya están todos a la mesa.');paint()
 }else turn()
}
function send(v){G.send(url(v),{info:I,box:B})}
function fail(e,s){e.setCustomValidity(s);e.focus();e.reportValidity()}
for(let e of [N,T])e.oninput=()=>{
 e.setCustomValidity('');fresh()
 if(e===T)message(words(d))
 paint()
}
V.onsubmit=e=>{
 e.preventDefault()
 if(mode!=='vote')return
 let n=N.value.trim()
 if(!ok(n,10))return fail(N,'tu nombre · de 1 a 10 letras')
 if(d[3].some(a=>key(a[0])===key(n)))return fail(N,'¿ya votaste? pasa el enlace más reciente. ¿alguien se llama igual? agrega una inicial.')
 if(!mask&&fav<0&&!mind){K.click();A.focus();return}
 let v=[...d.slice(0,3),[...d[3],[n,mask,fav]],'']
 if(!fits(v))return message('un nombre más corto para el enlace, por favor.')
 saveTurn(v)
}
function saveTurn(v){
 d=v;remember(d);fresh();stroke=null;mind=mask=0;fav=-1
 $('#bad').textContent=''
 try{let menu=G.write(d);history.replaceState({...history.state,menu},'','#'+menu)}catch{}
 if(full(d)){T.value=pick(d)?d[4]:'';serve();return}
 mode='pass';sync()
 message('manda este enlace a alguien que no haya votado. ¿hay dos enlaces? quédense con uno. si falta tu nombre, vota ahí.')
 paint();$('#send').focus()
}
$('#next').onclick=()=>{fresh();turn();M.firstChild.focus()}

for(let i=2;i<=8;i++)P.add(new Option(i))
const fields=Array.from({length:6},(_,i)=>{
 let x=document.createElement('input')
 x.dir='auto'
 x.placeholder=['el de los fideos','pizza','el lugar junto al puente'][i]||'otra opción'
 x.setAttribute('aria-label','opción '+(i+1));$('#items').append(x);return x
})
G.fit(F)
F.oninput=()=>{seed=drawLot();fresh()}
$('#make').onclick=()=>{
 seed=drawLot();fresh();F.append(S);S.hidden=R.hidden=false;$('#send').textContent='mandar a quien vota primero';F.showModal();F.scrollTop=0
}
$('#close').onclick=()=>F.close()
F.onclose=()=>{fresh();$('section').append(S);sync();paint()}
function draft(){
 if(F.open){
  let a=fields.map(x=>x.value.trim()).filter(Boolean)
  if(a.length<2||a.some(x=>!ok(x,24))||!unique(a)){
   I.textContent='de dos a seis opciones distintas · 24 letras cada una';return
  }
  let v=[seed,+P.value,a,[],'']
  if(fits(v))return v
 }else{
  let time=full(d)?T.value.trim():''
  if(time&&!ok(time,10))return fail(T,'hasta 10 letras para la hora')
  let v=[...d.slice(0,4),time]
  if(fits(v))return v
 }
 I.textContent='un poco más corto para que quepa en el enlace, por favor.'
}
$('#first').onclick=()=>{
 let v=draft()
 if(v){F.close();$('#bad').textContent='';open(v);D.focus()}
}
$('#send').onclick=()=>{
 let v=draft()
 if(v){
  if(!F.open&&full(v)){
   d=v
   try{history.replaceState(history.state,'','#'+G.write(v))}catch{}
  }
  remember(v);send(v)
 }
}
function load(){
 if(F.open)F.close()
 $('#bad').textContent=''
 if(location.hash||/\/you\/?$/.test(location.pathname))try{
  let v=combine(check(G.read()))
  if(!$('#bad').textContent)remember(v)
  open(v)
  if(!full(v)&&history.state?.menu===G.write(v)&&!$('#bad').textContent)saveTurn(v)
  return
 }catch{$('#bad').textContent="falta parte del enlace. igual te dejamos un menú."}
 open([drawLot(),2,['el de los fideos','pizza','el lugar junto al puente'],[['jo',2,0]],''])
}

// A late sitting. The same drawing runs on the table and in the film.
const ink='#202230',paper='#fff0cd',red='#a12e31',gold='#ffc669',white='#fff9e6'
const E=x=>(x=min(1,max(0,x)),x*x*(3-2*x))
function draw(c,v,t,u,m,b,intro,live){
 let [,,items,votes,time]=v,h=278+50*items.length
 let s=c.canvas.width/360
 c.save();c.scale(s,s);c.lineJoin=c.lineCap='round';c.textAlign='center'
 function box(f,x,y,w,h){c.fillStyle=f;c.fillRect(x,y,w,h)}
 function oval(f,x,y,a,r=a){
  c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,r,0,0,2*PI);c.fill()
 }
 function path(f,p,w){
  let a=new Path2D('M'+p)
  if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(a)}
  else{c.fillStyle=f;c.fill(a)}
 }
 function at(x,y,r=0,z=1){
  c.save();c.translate(x,y);c.rotate(r);c.scale(z,z)
 }
 const pop=()=>c.restore()
 function txt(str,x,y,n,w,f=ink,face='Jost, sans-serif'){
  c.direction=G.way(str);c.font=n+'px '+face;c.fillStyle=f;c.fillText(str,x,y,w)
 }
 function wrap(str){
  let a=G.fold(str,17,2),g=G.letters(str)
  if(a.some(x=>G.letters(x).length>18))
   a=[g.slice(0,Math.ceil(g.length/2)).join(''),g.slice(Math.ceil(g.length/2)).join('')]
  return a
 }
 function glow(x,y,r){
  let g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,'#ffcb60a8');g.addColorStop(1,'#ff963200');oval(g,x,y,r)
 }

 const away=E((u-1.3)/1.2)-E((u-3.55)/1.25),lift=E((u-6.1)/.8),arrive=E(intro/.95)
 let enter=max(away,1-arrive),lamp=u>2.6&&u<4.3

 // Wallpaper, panelling, the wet street.
 box('#174340',0,0,360,h)
 for(let x=0;x<360;x+=20)for(let y=0;y<170;y+=23){
  at(x,y);path('#28605a','0 -5Q0 0 4 0Q0 0 0 5Q0 0 -4 0Q0 0 0 -5');pop()
 }
 box('#653629',0,134,360,75)
 for(let i=0;i<360;i+=17)box('#391e20',i,134,2,75)
 box('#d08046',0,134,360,3)
 box('#371f26',-2,8,131,143);box('#c28051',0,13,124,134);box('#355470',0,16,120,126)
 for(let i=0;i<6;i++){
  let x=i*22,y=62+i*47%45
  box('#192d47',x,y,24,142-y)
  for(let j=0;j<3;j++)if((i+j)%3)box('#fac179',x+5,y+6+j*13,6,7)
 }
 for(let i=0;i<92;i++){
  let x=i*37%118,y=20+(i*71+t*(50+i%7*17))%116
  path('#aed8ef88',x+' '+y+'l-1 6',.9)
 }
 box('#48212a',55,15,6,129);box('#48212a',0,75,120,5)
 for(let i=0;i<8;i++){
  let f=i%2?'#f1bd83':red
  box(f,i*16,0,16,30);oval(f,i*16+8,30,8)
 }

 // The swing door.
 box('#442122',256,18,95,190)
 let swing=sin(u*10)*max(0,1-abs(u-2.6),1-abs(u-3.8),1-intro)
 box(lamp?'#ffdb81':ink,262,24,83,175)
 at(345,24)
 c.scale(1-.84*abs(swing),1);c.transform(1,.12*swing,0,1,0,0)
 box('#99392b',-83,0,83,175);box('#742329',-77,7,71,160)
 oval('#dfa450',-41,46,24);oval(lamp?gold:ink,-41,46,20)
 path('#fff4c974','-57 43q2 -10 13 -13',3)
 box('#b67549',-77,93,14,39);pop()
 if(lamp)glow(303,69,67)

 // The waiter.
 let sitting=+(m>=3)*(1-E(u/.5)),wait=sin(t*2.3)*1.2
 if(enter<1){
  at(210+93*enter,198-21*enter+abs(sin(enter*16))*6+19*sitting,0,1-.65*enter)
  if(sitting){
   oval('#4a2325',30,-27,63,55);oval('#a75531',30,-28,58,49)
  }
  at(0,wait,-.04*sin(t))
  path('#151a28','-60 8Q-71 -76 -22 -100Q69 -117 78 12Z')
  path('#82303b','-35 -88L-9 -22L30 -92L54 7H-51Z')
  path('#c55b43','-32 -76L-15 -51L-35 -57L-12 -31Z')
  path(white,'-17 -148Q53 -158 26 -96L-8 -42L-34 -100Z')
  path(ink,'-31 -98L-8 -60L-6 -91L15 -63L26 -98Z')
  for(let y of [-37,-22,-7])oval(gold,-8,y,2.5)
  path('#dc3932','-30 -99Q-39 -88 -30 -79L-11 -87Q15 -68 9 -99L-10 -93Z')
  oval(red,-11,-90,5)
  path('#151a28','28 -85Q82 -71 68 -14Q52 4 14 -8L19 -38L46 -38')
  path('#faf0d6','36 -50L57 -48L59 -12L46 -15L39 -12Z')

  // The order pad.
  let writing=m&&u<0,swallow=E(u/.5)-E((u-.8)/.5)
  at(16,-53-(1-E((intro-.5)/.6))*54,writing?-.14:.13)
  box('#562621',-29,-14,60,44);box(paper,-27,-16,54,42)
  for(let i=-11;i<23;i+=8)box('#af9378',-22,i,44,.5)
  if(writing){
   c.save();c.beginPath();c.rect(-23,-9,46*E(b/.7),21)
   c.clip();txt(none,0,4,10,48);pop()
  }
  pop()

  // Head and pouch.
  at(-6,-129,swallow*.42+(writing?.09:0))
  path(white,'-46 12C-55 -26 -14 -60 17 -39L36 -47L29 -38Q51 -37 53 -27L36 -29Q58 1 30 39L0 52Z')
  oval(white,-5,-4,46,44)
  let gape=swallow*.45+.33*(1-E((intro-.65)/.7))
  at(4,2,-gape)
  path('#eb7751','0 0Q-12 54 -75 39L-125 9Z')
  path('#ff9770','-15 11Q-42 46 -86 26L-107 13Z');pop()
  path('#ffc052','6 1Q-9 -17 -35 -11Q-129 -6 -128 11Q-129 19 -120 21L-119 13Q-48 13 6 1')
  path('#94432f','-120 12Q-41 13 5 2',1.7)
  oval('#a74e32',-39,-5,4,1.6)
  for(let j of [-1,1]){
   at(-10+14*j,-18)
   oval('#f7d8a5',0,0,12,14);oval(white,0,-1,11,13)
   let blink=abs(sin(t*1.3))<.07
   oval(ink,writing?4:-2,2,4,blink?1:6)
   if(!blink)oval(white,writing?5:-1,0,1.5)
   at(0,-17-(j>0?8:1)*(m||u>5?1:0),j*(m?.33:-.16))
   path(ink,'-8 0Q0 -4 8 0',3.6);pop();pop()
  }
  pop()

  // Pencil.
  if(u<.35){
   let p=E((intro-.65)/.67)
   at(-83+63*p+(writing?29+42*E(b/.7):0),-110+55*p+(writing?3*sin(38*min(.7,b)):0),.3-1.05*p)
   box('#ea9c32',-3,-56,6,49);box('#ffda65',-2,-56,2,49)
   box('#ef7d77',-3,-60,6,6)
   path('#ffddb3','-3 -7H3L0 1Z');oval(ink,0,0,1.6)
   oval('#262738',0,-20,12,9);pop()
   path(ink,'-42 -77Q-76 -50 -42 -43L-29 -70Z')
  }
  pop();pop()
 }

 // Paper over the checked cloth.
 box('#ae3a32',0,182,360,h)
 for(let j=0;j<h;j+=24){
  box('#ffdfae66',j,182,12,h);box('#ffdfae66',0,182+j,360,12)
 }
 let cloth=c.createRadialGradient(78,210,15,168,230,350)
 cloth.addColorStop(0,'#ffe6b9');cloth.addColorStop(1,'#d69f80')
 box(cloth,0,188,360,h-205)
 path('#d2af89','0 321H360M170 188L132 '+h,1)
 oval('#733b2733',58,203,39,7)

 // The candle.
 at(39,202)
 path('#184839','-9 0Q-19 -1 -18 -28L-7 -51V-69H7V-51L18 -28Q19 0 9 0')
 box('#357059',-11,-29,4,24)
 box('#f5ce88',-16,-22,32,17);oval(red,0,-14,6)
 box(white,-5,-96,10,31);oval(white,4,-85,3,11)
 glow(0,-106,61)
 at(0,-106,.14*sin(5*t))
 path('#ffaf3b','0 -18Q16 7 0 10Q-12 8 0 -18')
 oval(white,0,1,3,7);pop();pop()

 // Bread.
 if(m>=2){
  at(306,181,-.1,E(b*3+Number(m>2)))
  oval('#703619',0,5,39,13);oval('#dc9551',0,0,37,12)
  for(let j of [-1,0,1]){
   at(19*j,-6,.53*j)
   oval('#ad5223',0,0,12,18);oval(gold,0,-4,10,14)
   path('#fff3b0','-7 -7l12 -4m-10 12l12 -4',2)
   pop()
  }
  pop()
 }
 for(let x of [16,344]){
  at(x,288)
  path('#797270','0 42V-18',5)
  path(white,'-1 38V-15',1.4)
  if(x<30)path('#797270','-6 -42V-23Q0 -10 6 -23V-42M0 -21V-42',2.7)
  else path('#797270','2 -9H-8Q-8 -40 2 -45Z')
  pop()
 }

 // The menu and everyone's pencils.
 let fold=E(u/.64),eat=E((u-.57)/.46),out=live?1:E((intro-.38)/.72)
 if(eat<1){
  at(180-46*fold+92*(1-out)*(1-arrive),194-39*(1-out)-109*fold,-.17*(1-out)-fold*.22,(.27+.73*out)*(1-eat))
  c.scale(1-fold*.64,1-fold*.85)
  let bottom=h-214
  box('#54242036',-148,5,302,bottom)
  box(paper,-151,0,302,bottom)
  c.strokeStyle='#b37045';c.lineWidth=1;c.strokeRect(-145,6,290,bottom-12)
  txt('MENÚ',0,30,22,130,red,'Georgia,serif')
  for(let j of [-1,1]){
   box(red,72*j-25,22,50,1);oval(red,106*j,22,2)
  }
  items.forEach((str,i)=>{
   let y=61+50*i
   box('#d6b994',-128,y+24,256,.7)
   let a=wrap(str)
   a.forEach((q,k)=>txt(q,0,y+(a.length>1?-4+19*k:6),a.length>1?17:20,191,ink,'Georgia,serif'))
   if(live){
    at(-122,y);path(red,'-6 -6L6 6M-6 6L6 -6',2.3);pop()
    c.beginPath();c.arc(122,y,8,0,2*PI)
    c.strokeStyle='#226456';c.lineWidth=2;c.stroke()
   }
   if(live&&erase===i&&b<.58){
    at(0,y)
    c.globalAlpha=1-E(b/.58)
    path(pencils[votes.length],'-91 0L89 3L-83 -4L94 0',2)
    pop()
   }
   let all=live?[...votes,['',mask,fav]]:votes
   all.forEach(([name,x,f],j)=>{
    if(!(x>>i&1)&&f!==i)return
    let color=pencils[j],z=j%2?1:-1
    at(0,y+(j%4-1.5)*1.35,.017*z*(1+j%3))
    c.globalAlpha=live&&j===votes.length?.9:.57
    if(x>>i&1)path(color,'-96 1Q-22 -4 96 1L-80 6Q-13 -4 89 -4',1.6)
    else{
     c.scale(1+j*.008,1)
     path(color,'76 -10C36 -24 -103 -21 -101 3C-99 26 98 24 101 0Q101 -11 57 -16',2)
    }
    let mine=live&&j===votes.length
    pop()
    if(mine)oval(color,f===i?122:-122,y,4)
   })
  })
  votes.forEach(([n],j)=>{
   let count=min(4,votes.length-4*floor(j/4))
   at((j%4-(count-1)/2)*67,bottom-14-(votes.length>4&&j<4?11:0),sin(j*5+1)*.07)
   c.transform(1,0,-.1-j%3*.09,1,0,0)
   txt(n,0,0,12,61,pencils[j],j%2?'Georgia,serif':'Jost, sans-serif')
   pop()
  })
  if(fold){
   let w=145*fold
   box('#efce9e',-151,0,w,bottom)
   box('#f6dfb5',151-w,0,w,bottom)
   box('#a76844',-151+w,0,2,bottom)
   box('#a76844',151-w,0,2,bottom)
  }
  pop()
 }
 if(live&&stroke){
  c.beginPath()
  for(let [x,y] of stroke.a)c.lineTo(x,y)
  c.strokeStyle=pencils[votes.length];c.lineWidth=2;c.stroke()
 }

 // The silver dish, the card, and a little longer than necessary.
 if(u>3.55){
  let put=E((u-3.55)/1.42),y=min(h-98,197+(h-197)*.53)
  at(290-110*put,124+(y-124)*put,0,.22+.78*put)
  let steel=c.createLinearGradient(-110,0,110,0)
  ;['#495263','#fbfbec','#8494a1','#fef8e4','#64727f','#b7c8ce','#374459'].forEach((f,i)=>steel.addColorStop(i/6,f))
  oval('#40282c36',0,10,135,32)
  if(full(v)&&pick(v)){
   box(white,-100,15,200,72)
   txt('nos vemos ahí',0,54,16,168)
   txt(time,0,78,21,170,red,'Georgia,serif')
  }
  oval(steel,0,0,136,34);oval(ink,0,-2,125,23);oval(white,0,-3,121,21)
  if(lift){
   // With every choice crossed out, serve an empty plate.
   for(let j of [-1,1]){
    at(j*116,-11-8*sin(t*5+j))
    path('#fffaf0dc','0 0q-12 -14 0 -32t0 -34',3)
    pop()
   }
   box('#80532a',-3,-81,6,82)
   box(red,-108,-87,216,63)
   txt(!full(v)?'en el menú':pick(v)?'esta noche:':'',0,-67,14,159,paper)
   let a=wrap(full(v)?pick(v)||words(v):'te toca')
   a.forEach((q,i)=>txt(q,0,a.length>1?-49+i*19:pick(v)?-39:-49,20,200,white,'Georgia,serif'))
  }
  at(96*lift,-lift*154,lift*.5)
  c.globalAlpha=1-E((lift-.6)*2.5)
  path(steel,'-120 -3C-111 -143 111 -143 120 -3Q0 31 -120 -3')
  oval('#434b59',0,-110,17,8);oval(gold,0,-113,13,7)
  path('#ffffffad','-92 -31Q-82 -71 -44 -83',5)
  pop();pop()
 }
 if(filming&&u<0&&m){
  box(ink,85,130,190,37)
  txt(m===1?'«lo que sea».':m===2?'un poco de pan mientras lo piensas.':'el mesero se sienta.',180,154,17,182,paper)
 }
 c.restore()
}

// Rain, graphite, a hinge, the pans and the bell.
function audio(k,length){
 let r=48000,a=new AudioBuffer({length:r*length,numberOfChannels:2,sampleRate:r})
 for(let j=0;j<2;j++){
  let data=a.getChannelData(j),low=0
  for(let i=0;i<data.length;i++){
   let t=i/r,x=random()-.5,w=t*2*PI
   low+=.19*(x-low)
   data[i]=min(1,t*200,(length-t)*80)*(k===0?low*.21+x*.008:[
    0,
    (x-low)*.13*sin(t*36)**2,
    .068*sin(310*w+24*sin(t*12))*sin(PI*t/length),
    (.18*sin(w*1032)+.085*sin(w*2051)+.063*sin(w*2760))*Math.exp(-4*t),
    (.11*sin(w*175)+.19*x)*Math.exp(-11*(t%.18))
   ][k])
  }
 }
 return a
}
const durations=[4,.34,.45,1.5,.54]
const cues=[[.1,1],[2.3,2],[2.78,4],[3.65,2],[5.21,4],[6.2,3]]
function sound(k){
 if(!ac||muted||away||k&&ac.state!=='running')return
 try{
  let s=ac.createBufferSource()
  s.buffer=audio(k,durations[k]);s.loop=!k
  s.connect(ac.destination);s.start()
 }catch{retry(ac)}
}
function hush(){G.close(ac);ac=null}
function retry(a){
 if(a!==ac||muted||away)return
 hush();muted=true;G.loud(false)
 $('#sound').setAttribute('aria-pressed','false')
 $('#sound').setAttribute('aria-label','probar otra vez el sonido')
 $('#sound svg').style.display='none'
 $('#sound').append('probar el sonido')
}
function listen(){
 if(muted||away||filming)return
 try{
  if(ac?.state==='closed')hush()
  let first=!ac,a=ac||new (window.AudioContext||window.webkitAudioContext)()
  ac=a
  if(a.state!=='running'){
   a.resume().catch(()=>retry(a))
   setTimeout(()=>{if(a.state!=='running')retry(a)},900)
  }
  if(first)sound(0)
 }catch{retry(ac)}
}
$('#sound').onclick=()=>{
 let icon=$('#sound svg')
 icon.style.display=''
 $('#sound').replaceChildren(icon)
 $('#sound').setAttribute('aria-label','sonido')
 muted=!muted;G.loud(!muted)
 $('#sound').setAttribute('aria-pressed',!muted)
 if(muted)hush();else listen()
}
function score(){
 let a=audio(0,14)
 for(let [t,k] of [[1.1,1],[1.8,1],[2.3,1],...cues.map(([t,k])=>[6+t,k])]){
  let s=audio(k,durations[k])
  for(let j=0;j<2;j++){
   let data=a.getChannelData(j)
   s.getChannelData(j).forEach((x,i)=>data[Math.round(t*48000)+i]+=x)
  }
 }
 return a
}

function paint(){
 if(!d||filming||away)return
 let u=mode==='end'?8:mode==='show'||mode==='held'?clock-start:-1
 let v=mode==='end'?[...d.slice(0,4),G.letters(T.value.trim()).slice(0,10).join('')]:d
 draw(C.getContext('2d'),v,calm.matches?2:clock,u,mind,calm.matches?2:clock-beat,calm.matches||mode!=='vote'?2:clock-start,mode==='vote')
}
function frame(){
 let t=now(),dt=min(.1,t-last);last=t
 if(!away&&!filming&&!G.reading()&&!calm.matches&&mode!=='held'){
  clock+=dt
  if(mode==='show'){
   let u=clock-start
   for(let [at,k] of cues)if(u>=at&&u-dt<at)sound(k)
   if(u>=7.1)finish()
  }
  paint()
 }
 requestAnimationFrame(frame)
}
calm.onchange=()=>{if(mode==='show'||mode==='held')finish();else paint()}
G.nap(()=>{away=true;stroke=null;hush()},()=>{
 away=false;last=now()
 if(mode==='show'&&!muted){
  mode='held';message('de vuelta a la mesa. levanta la tapa para seguir.')
 }
 paint()
})
document.addEventListener('click',e=>{
 if(!e.target.closest('#sound,#film,#send,#status'))listen()
})

// The film is made here, on the phone.
import('/weightless/movie.js').then(m=>movie=m,()=>movie=false)
R.onclick=async()=>{
 if(file){
  try{
   if(navigator.canShare?.({files:[file]})&&matchMedia('(pointer:coarse)').matches){
    await navigator.share({files:[file]});return
   }
  }catch(e){if(e.name==='AbortError')return}
  let a=document.createElement('a')
  a.href=URL.createObjectURL(file);a.download=file.name;a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),60000)
  return
 }
 let v=draft()
 if(!v)return
 if(movie===false)return I.textContent='esta vez no hay video. prueba con el enlace.'
 if(!movie||filming){I.textContent='espera un momento y vuelve a intentar.';return}
 let mine=++version,size={width:720,height:2*(278+50*v[2].length),fps:30}
 R.disabled=true;R.textContent='0%';I.replaceChildren();filming=true;hush()
 try{
  if(!(await movie.canFilm({...size,sound:true})).ok)throw 0
  let made=await movie.film({
   ...size,
   seconds:14,
   sound:score(),
   bitrate:3500000,
   draw:(c,t)=>draw(c,v,t,t-6,t<1.8?0:t<3.4?1:t<4.9?2:3,t<3.4?t-1.8:t-3.4,t,false),
   onProgress:p=>{
    if(mine===version)R.textContent=Math.round(100*p)+'%'
   }
  })
  if(mine===version){
   file=new File([made.blob],'menu.mp4',{type:'video/mp4'})
   R.textContent='enviar o guardar'
  }
 }catch{
  if(mine===version){
   R.textContent='en video'
   I.textContent='esta vez no hay video. prueba con el enlace.'
  }
 }finally{
  filming=false;R.disabled=false;paint()
 }
}
window.MENU={seconds:14,draw:(c,t)=>draw(c,d,t,t-6,t<1.8?0:t<3.4?1:t<4.9?2:3,t<3.4?t-1.8:t-3.4,t,false),sound:()=>score()}
window.addEventListener('hashchange',load)
load();frame()
document.fonts?.load('400 18px Jost').then(paint,paint)
})()
