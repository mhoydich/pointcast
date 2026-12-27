/* What was the good bit? Everybody in the chat puts one good thing from today in a paper lantern and hangs it on the wire, and each one lights up a little more of a dark garden, till there’s a cat, and a pond, and whoever left the hose out. It never says who hasn’t hung one, and nobody’s is small. “There wasn’t one today.” is a real lantern, a blue one, and nobody asks why: pointcast.xyz/goodbit/
 * By Astra (GPT-6.3), December 27, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#art'),W=$('#work'),F=$('#film'),D=$('#join'),S=$('#sound'),X=$('#extra'),
 es=/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')||new URLSearchParams(location.search).get('lang')==='es',
 calm=matchMedia('(prefers-reduced-motion: reduce)'),seconds=16,
 {sin,cos,PI,min,max,round,floor,abs,exp}=Math,T=PI*2,
 K=n=>min(1,max(0,n)),ease=n=>K(n)**2*(3-2*K(n)),mix=(a,b,u)=>a+(b-a)*u,
 now=()=>performance.now()/1000,iso=s=>'\u2068'+s+'\u2069',set=(s,v)=>$(s).textContent=v
if(es)document.documentElement.lang='es'
const table=`
title|what was the good bit?|¿qué fue lo mejor de hoy?
home|pointcast|pointcast
soundOff|sound off|sin audio
soundOn|sound on|sonido
retry|try sound again|probar sonido
empty|a wire across a garden at dusk.|un cable cruza el jardín al anochecer.
lit|paper lanterns in a garden at dusk.|farolitos de papel en un jardín al anochecer.
one|a paper lantern in a garden at dusk.|un farolito de papel en un jardín al anochecer.
sample|the cat came and sat with me.|el gato vino a sentarse conmigo.
intro|let’s each hang a lantern before we peek.|primero colgamos un farolito. luego miramos los demás.
line|your good bit|lo mejor de hoy
limit|up to 80 letters|hasta 80 letras
meter|{n} / 80|{n} / 80
name|name · optional · up to 10 letters|nombre opcional · hasta 10 letras
hang|hang my lantern|colgar mi farolito
none|there wasn't one today.|hoy no hubo.
safe|if you’re not safe, help is here.|si corres peligro, aquí hay ayuda.
privacy|anyone with the link can read it.|quien tenga el enlace puede leerlo.
previewBlue|a blue lantern, a flower on the water. your words stay out of the link. people may recognize you in the chat.|un farolito azul y una flor en el agua. tu frase no va en el enlace. en el chat podrían saber que eres tú.
signBlue|add my name · {name}|poner mi nombre · {name}
confirmBlue|hang it in blue|colgar en azul
edit|change mine|cambiar
saveEdit|save my words|guardar
versions|send the new link after a change. earlier links keep the original.|el cambio va en el nuevo enlace. los anteriores quedan como estaban.
conflict|two edits to the same lantern. keep both links.|hay dos cambios en el mismo farolito. guarda ambos enlaces.
repeat|there’s a match on the wire. is this another lantern?|ya hay uno igual. ¿quieres colgar otro?
another|hang another|colgar otro
checkBlue|find my blue one|buscar el azul
pass|send the joined link|enviar enlace unido
added|send this link so it reaches the garden.|envía este enlace para que llegue al jardín.
hideWords|the video has sound. other lanterns appear gold, without words.|el video tiene sonido. los demás farolitos salen dorados, sin texto.
missing|part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes uno.
shorter|up to 80 letters. you can put just one word.|hasta 80 letras. puede ser una sola palabra.
nickname|up to 10 letters for your name.|hasta 10 letras para tu nombre.
bytes|this won’t fit in the link. try a shorter line or name.|no cabe en el enlace. prueba con menos letras o un apodo.
blue|a blue lantern.|un farolito azul.
amber|a golden lantern.|un farolito dorado.
from|from {name}|de {name}
yours|your lantern|tu farolito
open|look inside the sample|ver un ejemplo
copyHome|send the newest link back to the chat. if two come back, join them.|devuelve al chat el enlace más reciente. si llegan dos, júntalos.
left|previous light|el anterior
right|next light|siguiente
move|move my light|mover el mío
slide|slide yours along the wire, or use the buttons.|desliza el tuyo por el cable o usa los botones.
west|move left|izquierda
east|move right|derecha
finish|leave it here|aquí queda
moth|a little moth|una polilla
big|a light from here.|un poquito de luz desde aquí.
leaveHere|leave “i’m here.”|dejar «aquí estoy»
here|i’m here.|aquí estoy.
beside|beside this light|junto al farolito
rest|a moth has folded its wings here.|una polilla dobló las alas aquí.
bring|put two links together|juntar dos enlaces
paste|paste the other link to this garden.|pega el otro enlace de este jardín.
merge|put them together|juntarlos
cancel|go back|volver
other|that link belongs to a different garden. keep both links.|ese enlace es de otro jardín. guarda los dos.
many|together they’d be too many for one wire. keep both links.|no caben en un solo cable. guarda los dos enlaces.
broken|i can’t open that copy. try the whole link.|no puedo abrir esa copia. prueba con el enlace completo.
same|those lights are already here.|esos farolitos ya están aquí.
done|there. send this link to share both copies together.|listo. envía este enlace con las dos copias juntas.
old|each link holds the garden as it was when it was sent.|cada enlace guarda el jardín tal como estaba al enviarlo.
recover|mine’s already up|ya colgué el mío
find|use your words or choose blue. leave the name blank if you did before.|escribe tu frase o elige azul. si no pusiste nombre, déjalo en blanco.
lookup|find my light|buscar el mío
twins|which lantern is yours?|¿cuál es el tuyo?
claim|this one’s mine|este es mío
position|light {n} from the left.|farolito {n} desde la izquierda.
nope|i couldn’t find yours in this copy. try another link.|no encuentro el tuyo en esta copia. prueba con otro enlace.
draft|that would fill the wire. save your draft first.|se llenaría el cable. guarda primero lo que escribiste.
full|the wire is full. you can find your light or start another garden.|el cable está lleno. puedes buscar tu farolito o abrir otro jardín.
new|another garden|otro jardín
fresh|an empty wire. this garden stays in its link.|un cable vacío. este jardín queda en su enlace.
start|start a new wire|otro cable
send|send it|enviar
film|as a video|en video
include|include my words in the video|incluir mi frase en el video
save|send or save|compartir
tap|tap to record|grabar
loading|getting the garden ready. tap once it’s lit.|preparando el jardín. toca cuando se ilumine.
cancelFilm|cancel · {n}%|parar · {n}%
nothing|no video saved? open this page in your browser.|¿no se guardó? abre la página en tu navegador.
fail|the video didn’t work. you can send the link.|no salió el video. puedes enviar el enlace.
mp4|garden.mp4|jardín.mp4
webm|garden.webm|jardín.webm
copy|copy link|copiar
copy2|copy the link|copiar enlace
show|show the link|ver enlace
copied|link copied |enlace copiado 
hand|use copy or press and hold|toca copiar o mantén el dedo encima
link|the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
large|in large letters|en letra grande
close|close|salir
cat|a bit of wall. half a cat.|un trozo de muro. medio gato.
table|a little blue table, set for two.|una mesa azul puesta para dos.
bike|daisies in the basket of a red bicycle.|margaritas en la cesta de una bici roja.
boots|yellow boots by the gate. a ripple in the pond.|botas amarillas junto a la puerta. algo se mueve en el estanque.
flower|a white flower opens in the dark water.|una flor blanca se abre en el agua oscura.
gate|a ring to pull the gate shut.|una argolla para cerrar la puerta.
reeds|tall reeds at the edge of the pond.|juncos en la orilla del estanque.
nest|a little wooden house in the ivy.|una casita de madera entre las hojas.
cloth|a towel left on a chair.|una toalla en el respaldo de una silla.
fish|a goldfish just under the water.|un pez naranja justo bajo el agua.
tree|red apples still on the tree.|manzanas rojas que siguen en el árbol.
tooFar|this copy can’t hold another move.|en esta copia ya no se puede mover.
keep|keep the link you send. this browser couldn’t change the address.|guarda el enlace que envíes. el navegador no pudo cambiar la dirección.
`.slice(1,-1).split('\n').map(s=>s.split('|'))
const words=new Map(table.map(([id,a,b])=>[id,es?b:a])),translate=new Map(table.map(([,a,b])=>[a,b]))
const L=(id,v={})=>words.get(id).replace(/\{(\w+)\}/g,(_,k)=>v[k])
let I=$('#status'),B=$('#link'),observer
function clearShare(){
 observer?.disconnect()
 const box=B.cloneNode(false),info=I.cloneNode(false)
 B.replaceWith(box);I.replaceWith(info);B=box;I=info;B.hidden=true;B.value='';B.setAttribute('aria-label',L('copy'))
 if(es){
  observer=new MutationObserver(()=>{
   for(const node of [I,...I.querySelectorAll('button')])for(const t of node.childNodes)
    if(t.nodeType===3&&translate.has(t.data))t.data=translate.get(t.data)
   if(!B.hidden)B.setAttribute('aria-label',L('link'))
  })
  observer.observe(I,{childList:true,subtree:true})
 }
}
const clean=s=>s.normalize('NFC').replace(/[\u0000-\u001f\u007f-\u009f\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff\ud800-\udfff]/gu,' ').trim().replace(/\s+/gu,' ')
function valid(s,n){
 return typeof s==='string'&&s.length<=1024&&s===clean(s)&&G.letters(s).length<=n&&
  /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)
}
// Only the person at the keyboard gets the light by the door. No marker travels with the words.
function needsLight(value){
 const s=clean(value.slice(0,2048)).normalize('NFD').toLowerCase().replace(/\p{M}/gu,'').replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ')
  .replace(/\b(?:me quiero morir|quiero morirme|me muero|morirme) de (?:la )?(?:risa|hambre|sueno|ganas)\b/g,' ')
  .replace(/\b(?:no puedo mas (?:de|con) (?:la )?(?:risa|hambre|sueno)|no estoy segur[oa] (?:de|si|que)|(?:want|wanna|going|ready) (?:to )?die (?:laughing|of laughter)|(?:cant|cannot) (?:go on|do this anymore) (?:laughing|without laughing))\b/g,' ')
 if(/\b(?:no puedo (?:seguir (?:asi|adelante)|con esto|hacer esto (?:ya|mas))|ya no (?:aguanto|puedo seguir)|no aguanto mas|estoy en riesgo|no me siento a salvo|me (?:estan? siguiendo|sigue[n]?|amenaz\w*|han pegado|quiero matar|voy a matar|lastim\w*)|tengo miedo de (?:el|ella|volver a casa)|no quiero seguir|(?:i am |im )?(?:being (?:followed|hurt|abused)|scared to go home|in danger)|following me|cant (?:stay safe|carry on|do this any longer|take (?:it|this) any ?more)|(?:do not|dont) (?:want to live|feel safe)|not feeling safe|wont let me leave|threatening me|i need help right now)\b/.test(s))return true
 return /\b(?:suicid\w*|kill myself|self harm|hurt(?:ing)? myself|end (?:it all|my life)|(?:want|wanna|going|ready) (?:to )?die|dont want to (?:live|be alive|wake up)|wish i (?:was|were) dead|(?:cant|cannot) (?:go on|keep myself safe|do (?:this|it|any of it) any ?more)|(?:not|dont feel|isnt|arent|never feel) safe|unsafe|(?:im|were|i am) in danger|(?:scared|afraid) to (?:go|come) home|(?:hit|hits|hurts|abusing|threatened|beating) me|help me please|please help me|i need help now|no (?:estoy|me siento|estamos) (?:a salvo|segur[oa]s?)|(?:estoy|estamos) en peligro|no quiero (?:vivir|seguir viviendo|despertar)|quiero (?:morir\w*|matarme|desaparecer)|quitarme la vida|hacerme dano|me (?:pega|pegan|hace dano|amenaza|quiero morir)|tengo miedo de (?:volver|ir a casa)|no me dejan salir|no puedo mas|necesito ayuda|socorro)\b/.test(s)||/죽고 싶|안전하지|살려줘|خطر على حياتي|لست بأمان|أريد أن أموت|🆘/u.test(value)
}
// Keep the old bookmark slot readable. New links leave it empty.
function edition(a){return a.edit||0}
function rowData(a){
 const r=[a.id,a.name,a.text,a.x,a.rev,a.gifts]
 if(edition(a))r.push(a.edit)
 return r
}
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',
 random=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>alphabet[x&63]).join(''),
 cmp=(a,b)=>a<b?-1:a>b?1:0,integer=(n,m)=>Number.isInteger(n)&&n>=0&&n<=m,
 encode=new TextEncoder(),record=rowData,
 pack=(g,bookmark='')=>[1,g.key,bookmark,...g.lights.map(record)],
 fits=a=>encode.encode(JSON.stringify(record({...a,x:99,rev:4095,gifts:7}))).length<=300
function parse(v){
 if(!Array.isArray(v)||v.length<3||v.length>13||v[0]!==1||typeof v[1]!=='string'||!/^[\w-]{12}$/.test(v[1]))throw 0
 const ids=new Set(),lights=[]
 for(const row of v.slice(3)){
  if(!Array.isArray(row)||!(row.length===6||row.length===7&&integer(row[6],4095)&&row[6]>0))throw 0
  const [id,name,text,x,rev,gifts,edit=0]=row,a={id,name,text,x,rev,gifts,edit}
  if(typeof id!=='string'||!/^[\w-]{9}$/.test(id)||ids.has(id)||name!==''&&!valid(name,10)||
    text!==0&&!valid(text,80)||!integer(x,99)||!integer(rev,4095)||!integer(gifts,text===0?7:0)||!fits(a))throw 0
  ids.add(id);lights.push(a)
 }
 if(v[2]!==''&&!ids.has(v[2]))throw 0
 return {key:v[1],mine:v[2],lights:lights.sort((a,b)=>cmp(a.id,b.id))}
}
function pasted(s){
 if(s.length>4800)throw 'broken'
 try{
  const u=new URL(s.trim())
  if(u.origin!==location.origin||!/^\/(?:es\/)?goodbit\/you(?:\/index\.html|\/)?$/.test(u.pathname))throw 0
  let q=u.hash.slice(1)
  for(let i=0;i<2&&q.includes('%');i++)q=decodeURIComponent(q)
  q=q.replace(/_end[?&](?:utm_\w+|fbclid|gclid|igsh|igshid|twclid)=[\w.%+&=-]*[)\].,!?]*$/,'_end')
     .replace(/[\s.,!?:;)\]}'"’”。，、…»›」』】）〉》،؛؟]+$/u,'')
  if(q.length>4096||!/^v2_[\w-]+_end$/.test(q))throw 0
  const raw=atob(q.slice(3,-4).replace(/-/g,'+').replace(/_/g,'/'))
  const v=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(raw,c=>c.charCodeAt(0))))
  if(G.write(v)!==q)throw 0
  return parse(v)
 }catch{throw 'broken'}
}
function union(a,b){
 if(a.key!==b.key)throw 'other'
 const rows=new Map()
 for(const q of [...a.lights,...b.lights]){
  const p=rows.get(q.id)
  if(!p){rows.set(q.id,{...q});continue}
  if(edition(q)===edition(p)){
   if(q.name!==p.name||q.text!==p.text)throw 'conflict'
   p.gifts|=q.gifts
  }else if(edition(q)>edition(p)){
   Object.assign(p,{text:q.text,name:q.name,edit:q.edit,gifts:q.gifts})
  }
  if(q.rev>p.rev||q.rev===p.rev&&q.x>p.x){p.rev=q.rev;p.x=q.x}
 }
 if(rows.size>10)throw 'many'
 return parse([1,a.key,a.mine,...Array.from(rows.values(),record)])
}
// The next wire is the same from any branch of this one. There is no calendar.
function tomorrow(key){
 let c=23
 return [...key].map((l,i)=>{
  c=(c*13+alphabet.indexOf(l)+17*i)&63
  return alphabet[c]
 }).join('')
}
const address=(g,me='')=>location.origin+'/es/goodbit/you/#'+G.write(pack(g,me))
const seats=[44,26,85,8,66,35,94,17,76,55]
function free(lights){
 for(const x of seats)if(lights.every(l=>abs(x-l.x)>=8))return x
 let best=-1,spot=0
 for(let x=0;x<100;x++){
  const distance=min(...lights.map(l=>abs(l.x-x)))
  if(distance>best){best=distance;spot=x}
 }
 return spot
}
function layout(lights){
 // Two fresh copies sometimes use the same hook. Give the second light
 // an open hook until its writer moves it. The link keeps the original request.
 const placed=[],twins=[]
 for(const l of [...lights].sort((a,b)=>b.rev-a.rev||cmp(a.id,b.id))){
  if(!l.rev&&placed.some(p=>p.x===l.x))twins.push(l)
  else placed.push(l)
 }
 for(const l of twins)placed.push({...l,x:free(placed)})
 const a=placed.map(l=>({...l,X:51+698*l.x/99})).sort((a,b)=>a.x-b.x||cmp(a.id,b.id))
 const gap=min(692/max(1,a.length-1),a.length<4?120:a.length<6?103:88)
 // Project crowded neighbors onto the wire without altering their requested positions.
 const groups=[]
 for(let i=0;i<a.length;i++){
  groups.push({x:a[i].X-i*gap,n:1})
  while(groups.length>1&&groups[groups.length-2].x>groups[groups.length-1].x){
   const p=groups.pop(),q=groups.pop()
   groups.push({x:(p.x*p.n+q.x*q.n)/(p.n+q.n),n:p.n+q.n})
  }
 }
 let i=0
 for(const q of groups)for(let k=0;k<q.n;k++,i++)
  a[i].X=max(50,min(750-gap*(a.length-1),q.x))+gap*i
 return a
}
// Garden coordinates are 800 by 1000. These are the things the light falls on.
const finds=[
 [8,64,627,'boots'],[17,124,460,'gate'],[26,278,643,'table'],[35,282,423,'nest'],
 [44,449,306,'cat'],[55,455,667,'cloth'],[66,594,875,'fish'],
 [76,711,154,'tree'],[85,696,508,'bike'],[94,734,755,'reeds']
]
function find(l,n){
 if(l.text===0)return [l.x,621,849,'flower']
 const options=finds
 return options.reduce((a,b)=>abs(l.x-b[0])<abs(l.x-a[0])?b:a)
}
function sheet(w,h){
 const c=el('canvas');c.width=w;c.height=h;return c
}
const ctx=c=>c.getContext('2d')
function at(g,x,y,s=1,a=0,h=s){
 g.save();g.translate(x,y);g.rotate(a);g.scale(s,h)
}
function oval(g,f,x,y,w,h=w,a=0){
 g.fillStyle=f;g.beginPath();g.ellipse(x,y,w,h,a,0,T);g.fill()
}
function path(g,d,f,b,n=2){
 const p=new Path2D(d)
 if(f){g.fillStyle=f;g.fill(p)}
 if(b){g.strokeStyle=b;g.lineWidth=n;g.stroke(p)}
}
function grad(q,...colors){
 colors.forEach((c,i)=>q.addColorStop(i/(colors.length-1),c));return q
}
function glow(g,x,y,w,h,color,alpha=1){
 at(g,x,y,w,0,h)
 g.globalAlpha*=K(alpha)
 const q=g.createRadialGradient(0,0,0,0,0,1)
 for(const [p,v] of [[0,'ff'],[.28,'d4'],[.59,'66'],[.84,'12'],[1,'00']])q.addColorStop(p,color+v)
 g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()
}
function rand(seed){
 return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
}
// A paper shadow theater for the train, before the paintings arrive.
function silhouette(bright){
 const c=sheet(800,1000),g=ctx(c),r=rand(71)
 const ink=bright?'#482835':'#030d19',wall=bright?'#c4793b':'#101c2b',leaf=bright?'#49603a':'#071522',honey=bright?'#ffcb60':'#112138'
 g.fillStyle=grad(g.createLinearGradient(0,0,0,450),'#03162c','#12455f','#b87367');g.fillRect(0,0,800,1000)
 g.fillStyle=wall;g.fillRect(0,390,800,610)
 for(let i=0;i<14;i++)for(let j=-1;j<10;j++){
  g.strokeStyle=ink;g.lineWidth=2;g.strokeRect(j*83+i%2*41,390+i*34,83,34)
 }
 g.fillStyle=leaf;g.fillRect(0,652,800,380)
 for(let i=0;i<180;i++)oval(g,i%2?leaf:ink,r()*800,980-r()*320,26,15,r()*3)
 for(let i=0;i<95;i++)oval(g,i%2?leaf:ink,r()*159+652,r()*349-48,38,25,r()*4)
 for(let i=0;i<7;i++)oval(g,bright?"#d24b32":ink,666+120*r(),60+r()*209,18)
 path(g,'M453 386Q414 353 455 287L430 218 465 237Q490 220 516 240L544 219 535 285Q593 390 539 392Z',honey)
 for(const x of [468,508])oval(g,ink,x,259,6,8)
 path(g,'M530 376Q643 354 597 458',null,honey,27)
 path(g,'M214 640L349 818M353 640L216 818',null,ink,12)
 oval(g,bright?'#559cc2':'#28576b',279,647,132,29)
 for(const x of [239,327]){g.fillStyle=honey;g.fillRect(x,611,28,30)}
 path(g,'M25 654V584H54V642H85Q95 663 26 659M86 654V584H115V642H146Q156 663 87 659',honey)
 path(g,'M40 566V419Q114 336 178 419V561Z',ink)
 oval(g,honey,143,466,13);oval(g,ink,143,466,9)
 path(g,'M244 445V386L279 353 314 386V445Z',honey);oval(g,ink,280,400,10)
 for(const x of [658,804]){oval(g,ink,x,575,60);oval(g,wall,x,575,52)}
 path(g,'M658 575L702 483 795 478 743 576 658 575M743 576L702 483 668 468M804 575L777 446',null,bright?'#a63821':ink,9)
 path(g,'M403 728L448 598 519 605 464 727Z M385 737H464L508 826H483L448 755H398Z',ink)
 path(g,'M460 598L510 604 479 702 425 695Z',bright?'#ffdda6':wall)
 path(g,'M433 674L486 681M431 683L484 689',null,ink,5)
 path(g,'M633 460H714L701 494H641Z',honey)
 for(let j=0;j<7;j++){
  const x=639+j*11,y=442+9*sin(2*j)
  for(let i=0;i<6;i++)oval(g,bright?'#fff7dc':wall,x+7*cos(i*T/6),y+7*sin(i*T/6),4)
  oval(g,honey,x,y,4)
 }
 for(let i=0;i<10;i++)path(g,'M741 820l'+(i*9-42)+' '+(-85-45*sin(i)),null,leaf,5)
 oval(g,bright?'#236079':'#103352',645,898,212,107)
 oval(g,honey,602,901,23,9,-.4)
 if(!bright){g.fillStyle='#010718aa';g.fillRect(0,0,800,1000)}
 return c
}
const spare=[silhouette(false),silhouette(true)],photos=[null,null],requests=[0,0]
let dirt=0
function picture(id){
 return new Promise(resolve=>{
  const im=new Image(),ticket=++requests[id]
  let ended=false
  const finish=ok=>{
   if(ended)return
   ended=true;clearTimeout(timer);im.onload=im.onerror=null
   if(!ok)im.removeAttribute('src')
   if(ticket===requests[id]&&ok){
    photos[id]=im
    if(photos.every(Boolean)){
     const [a,b]=photos
     if(abs(a.naturalWidth/a.naturalHeight-b.naturalWidth/b.naturalHeight)>.002)photos.fill(null)
     if(!drag)refresh()
    }
   }
   resolve()
  }
  const timer=setTimeout(()=>finish(false),12000)
  im.onload=async()=>{
   try{if(im.decode)await im.decode();finish(im.naturalWidth>0&&im.naturalHeight>0)}
   catch{finish(false)}
  }
  im.onerror=()=>finish(false)
  im.src='/goodbit/'+(id?'light':'dark')+'.webp'
 })
}
const artReady=Promise.all([picture(0),picture(1)])
addEventListener('online',()=>{photos.forEach((im,i)=>{if(!im)picture(i)})})
function paints(){
 return photos.every(Boolean)?photos:spare
}
function bloom(g,p){
 if(p<=0)return
 at(g,621,847)
 g.globalAlpha*=p
 glow(g,0,0,134,70,'#529eff',.75)
 for(let j=1;j<4;j++){
  g.strokeStyle='#bcefff77';g.lineWidth=1.5;g.beginPath()
  g.ellipse(0,6,j*30,j*9,0,0,T);g.stroke()
 }
 for(let j=-4;j<=4;j++){
  at(g,0,0,1,.37*j*(.36+.64*p))
  path(g,'M0 4Q-20 -12 0 -40Q18 -11 0 4',j%2?'#defaff':'#abcfff','#f1ffff',1.3)
  g.restore()
 }
 oval(g,'#fff7a9',0,-3,9,5);g.restore()
}
function backdrop(layer,lamps,images){
 const g=ctx(layer),w=layer.width,h=layer.height
 g.setTransform(w/800,0,0,h/1000,0,0)
 g.clearRect(0,0,800,1000)
 const power=lamps.reduce((v,l)=>v+l.p,0)
 let blue=0
 // A soft pool tracks the hook, and another catches the thing below it.
 for(const l of lamps){
  const p=l.p,x=l.X,[,u,v,k]=find(l,lamps.length)
  if(p<=0)continue
  if(k==='flower')blue=max(blue,p)
  glow(g,x,180,195,228,'#ffffff',p*.69)
  glow(g,x,333,200,305,'#ffffff',p*.39)
  const light=([,cx,cy,key],weight)=>{
   if(weight<=0)return
   glow(g,cx+(x-cx)*.09,cy,key==='cat'?179:246,key==='cat'?208:239,'#ffffff',weight)
   if(cy>460)glow(g,x*.6+cx*.4,454,164,356,'#ffffff',weight*.53)
   if(key==='boots')glow(g,614,900,186,106,'#ffffff',weight*.54)
  }
  const right=finds.findIndex(q=>q[0]>l.x)
  if(k==='flower'||right<=0)light([0,u,v,k],p)
  else{
   const a=finds[right-1],b=finds[right],f=ease(((l.x-a[0])/(b[0]-a[0])-.24)/.52)
   light(a,p*(1-f));light(b,p*f)
  }
 }
 if(power>1){
  g.fillStyle='rgba(255,255,255,'+min(.9,.015*(power-1)+.79*ease((power-3)/7))+')'
  g.fillRect(0,0,800,1000)
 }
 g.globalCompositeOperation='source-in';g.drawImage(images[1],0,0,800,1000)
 g.globalCompositeOperation='destination-over';g.drawImage(images[0],0,0,800,1000)
 g.globalCompositeOperation='source-over'
 for(const l of lamps)if(l.text===0){
  glow(g,l.X,298,200,422,'#315ff0',.39*l.p)
 }
 if(blue)glow(g,624,850,203,129,'#1746bb',.42*blue)
 bloom(g,blue)
 for(const l of lamps)if(l.text===0&&l.p>0){
  const x=496+l.X*.34,y=914+13*sin(l.X*.016)
  glow(g,x,y,22,12,'#79dfff',.83*l.p)
  at(g,x,y);g.globalAlpha*=l.p
  oval(g,'#dcfaff',0,0,5,2)
  oval(g,'#b2ecff',4,6,3,1.2);g.restore()
 }
 const r=rand(81)
 for(let j=0;j<50;j++)oval(g,'#fff4d693',r()*800,28+r()*220,.35+r()*.92)
}
// A strip of dyed paper, folded and pinched into a pair of hoops.
const paper=new Map()
function shade(blue,variant){
 const key=variant+4*blue
 if(paper.has(key))return paper.get(key)
 const c=sheet(294,392),g=ctx(c),r=rand(41+variant)
 g.scale(2,2);g.translate(73,22);g.lineCap=g.lineJoin='round'
 const top=variant===1?37:32,waist=[58,51,61,55][variant],height=[126,134,111,127][variant]
 let rows=[]
 for(let i=0;i<=14;i++){
  const t=i/14,y=height*t
  const w=top+(waist-top)*sin(PI*t)**.66
  rows.push([w+r()*1.8,y+(i%2?1:0)])
 }
 const p=new Path2D()
 rows.forEach(([w,y])=>p.lineTo(w,y))
 for(let [w,y] of rows.slice().reverse())p.lineTo(-w,y+1.6)
 p.closePath()
 g.save();g.clip(p)
 const q=grad(g.createRadialGradient(-6,72,1,-2,62,85),...(blue?
 ['#eaffff','#62ccff','#2b71f0','#15278d','#121557']:
 ['#fffef0','#fff69b','#ffc03e','#fa7421','#a02d16']))
 g.fillStyle=q;g.fillRect(-70,-5,140,155)
 for(let i=0;i<14;i++){
  const y=rows[i][1],z=rows[i+1][1],w=rows[i][0]
  g.fillStyle=grad(g.createLinearGradient(0,y,0,z),blue?'#00104966':'#8d240940','#ffffff04','#fffde77a')
  g.fillRect(-68,y,136,z-y+.3)
  g.beginPath();g.moveTo(-w,y);g.quadraticCurveTo(2,y+4,w,y-1)
  g.strokeStyle=blue?'#1836946b':'#c64b1657';g.lineWidth=.85;g.stroke()
 }
 for(let j of [-.85,-.54,.26,.66,.91]){
  g.beginPath()
  for(const [w,y] of rows)g.lineTo(w*j,y)
  g.lineWidth=1.3;g.strokeStyle='#6c261929';g.stroke()
 }
 for(let j=0;j<3200;j++){
  g.fillStyle=j%2?'#53240823':'#ffffff4f'
  g.fillRect(r()*128-64,r()*139,.2+r()*1.4,.25+r()*.5)
 }
 g.restore()
 g.strokeStyle=blue?'#92d7ff':'#ffca52';g.lineWidth=1.2;g.stroke(p)
 for(let y of [0,height]){
  at(g,0,y,1,-.018)
  oval(g,blue?'#172349':'#5c271c',0,0,top+1,4.7)
  g.fillStyle=blue?'#233360':'#64251b';g.fillRect(-top,-4,top*2,6)
  oval(g,blue?'#63bcff':'#fbb64a',0,-3.7,top,2.7)
  oval(g,blue?'#18255c':'#8f3817',0,-4.1,top-1,1.8)
  g.restore()
 }
 path(g,'M0 '+height+'v12',null,'#6b2e28',2)
 oval(g,blue?'#64b5f2':'#ec7f20',0,height+9,4)
 for(let i=-3;i<=3;i++)path(g,'M0 '+(height+12)+'l'+(i*1.9)+' '+(14+r()*5),null,blue?'#658aea':i%2?'#e76119':'#ffa535',1.9)
 paper.set(key,c);return c
}
function moth(g,t,s=1){
 at(g,0,0,s,.34)
 for(const j of [-1,1]){
  at(g,0,0,j*(.77+.19*cos(t*4)),0,1)
  path(g,'M0 1Q13 -24 30 -19L23 -2Q24 14 11 14L0 9Z','#ffeac2','#9d6944')
  oval(g,'#bc7542',16,-5,4)
  path(g,'M0 -8Q4 -18 9 -17',null,'#f2dbab',1.6);g.restore()
 }
 oval(g,'#764b44',0,0,4,12);oval(g,'#fff6dd',0,-9,4);g.restore()
}
function wireY(x){return 26+48*sin(PI*x/800)}
function sizeOf(n){return n===1?1.32:n===2?1.06:n===3?.87:n<=5?.76:n<=7?.65:.55}
function lamp(g,l,t,z,chosen=false){
 const x=l.X,y=wireY(x),blue=l.text===0,seed=l.id.charCodeAt(2),p=l.p
 const sway=(.038*sin(t*1.83+seed)+.022*cos(t*1.37)+.27*(1-p)*sin(p*5))*(l.drag?.24:1)
 const drop=21+(seed%3)*6+63*(l.low||0),s=z*(.87+.13*p)
 at(g,x,y-94*(1-p),s,sway)
 g.globalAlpha*=p
 const gold=blue?'#77caff':'#ffbb45'
 glow(g,0,drop+66,151,171,gold,.27)
 glow(g,0,drop+64,96,111,gold,.58)
 path(g,'M-30 '+drop+'L0 0L30 '+drop,null,'#211929',2.2)
 path(g,'M-28 '+drop+'L0 1L29 '+drop,null,'#f4b974',.83)
 oval(g,'#392c30',0,0,4,5);oval(g,'#d4884d',-1,0,2)
 at(g,0,drop,1,.026*(seed%4-1.4))
 g.drawImage(shade(blue,seed%4),-73,-22,147,196)
 if(chosen){
  path(g,'M-11 178L0 168L11 178',null,'#1c2033',9)
  path(g,'M-11 178L0 168L11 178',null,'#fff5c5',5)
 }
 if(l.gifts&1){at(g,38,22,1,-.43);moth(g,t,1.08);g.restore()}
 for(let j=1;j<=2;j++)if(l.gifts&(1<<j)){
  const a=j===1?-1:1
  at(g,45*a,111,1,-.21*a)
  path(g,'M0 -13V39',null,'#f7d790',2)
  path(g,'M-12 26H12V64L0 58L-12 64Z',j===1?'#ffb43a':'#ffeaca','#783749',1)
  oval(g,'#6a5656',0,33,2.5);g.restore()
 }
 g.restore();g.restore()
}
const liveLayer=sheet(800,1000),movingLayer=sheet(400,500)
let filmLayer
function movieLayer(){return filmLayer||(filmLayer=sheet(864,1080))}
function scene(g,a,t,images,which='',film=false,z=sizeOf(a.length)){
 const layer=film?movieLayer():(drag?.move||land)?movingLayer:liveLayer
 const key=a.map(l=>[l.X,l.x,l.p,l.text===0]).join('|')
 if(layer.key!==key||layer.source!==images[0]){
  backdrop(layer,a,images)
  layer.key=key;layer.source=images[0]
 }
 g.drawImage(layer,0,0,800,1000)
 g.lineCap=g.lineJoin='round'
 g.beginPath()
 for(let x=-2;x<=804;x+=6)g.lineTo(x,wireY(x))
 g.lineWidth=4;g.strokeStyle='#070e1a';g.stroke()
 g.translate(0,-1.6);g.lineWidth=1.15;g.strokeStyle='#cdb697b0';g.stroke();g.translate(0,1.6)
 const stagger=ease((a.reduce((v,l)=>v+l.p,0)-4)/3)
 for(const l of a){
  if(l.p>0)lamp(g,{...l,low:stagger*(.5-.5*cos(PI*(l.X-50)/78))},t,z,l.id===which)
 }
}
const demo=seats.map((x,i)=>({id:'Gb'+String.fromCharCode(68+i)+'Garden',x,text:i===4?0:L('sample'),name:'',rev:0,gifts:i===4?1:0}))
const covered=l=>({...l,text:'',name:'',gifts:0})
function forFilm(){
 return filmCast(current.lights.map(l=>l.id===writer?l:covered(l)))
}
function poster(g,images){
 const l={...demo[0],X:388,p:1}
 backdrop(movieLayer(),[l],images);filmLayer.key=null
 g.drawImage(filmLayer,0,-46,958,1197)
 const shade=grad(g.createLinearGradient(0,0,404,0),'#041023f0','#071733c9','#09152200')
 g.fillStyle=shade;g.fillRect(0,0,800,420)
 path(g,'M-4 18Q386 127 805 22',null,'#120e18',4)
 path(g,'M-4 16Q386 125 805 20',null,'#dbba7c',1)
 lamp(g,l,0,1.61)
 g.fillStyle='#fff1ce';g.textAlign='left';g.textBaseline='alphabetic';g.direction='ltr'
 const parts=L('title').split(' ')
 const rows=[parts.slice(0,2),parts.slice(2,4),parts.slice(4)]
 g.font='italic 65px Georgia,serif'
 rows.forEach((r,i)=>g.fillText(r.join(' '),36,184+71*i,228))
}
function caption(g,text){
 const lines=G.fold(text,17,5),s=min(54,300/lines.length),bottom=785,top=bottom-lines.length*s*1.27
 g.fillStyle=grad(g.createLinearGradient(0,top-48,0,bottom+28),'#07132000','#071320f5','#071320f5','#071320f5','#07132000')
 g.fillRect(0,top-48,800,bottom+76-top)
 g.textAlign='center';g.textBaseline='middle';g.font='500 '+s+'px Jost,system-ui,sans-serif';g.fillStyle='#fff6d9'
 lines.forEach((line,i)=>{g.direction=G.way(line);g.fillText(line,400,top+(i+.5)*s*1.27,724)})
}
function arrival(i,n){return i===0?.96:3.28+(i-1)*7.33/max(1,n-2)}
function movie(g,t,x){
 const {width:w,height:h}=g.canvas
 g.save()
 try{
  g.setTransform(w/800,0,0,h/(w>h?420:1000),0,0)
  if(w>h){poster(g,x.images);return}
  if(x.calm){
   scene(g,x.cast.map(l=>({...l,p:1})),0,x.images,'',true)
   if(x.words)caption(g,x.words)
   return
  }
  const lamps=x.cast.map((l,i)=>({...l,p:ease((t-arrival(i,x.cast.length))/.92)})).filter(l=>l.p>0)
  lamps.sort((a,b)=>a.X-b.X)
  const u=lamps.reduce((sum,l)=>sum+l.p,0)
  scene(g,lamps,t,x.images,'',true,mix(sizeOf(max(1,floor(u))),sizeOf(max(1,floor(u)+1)),u-floor(u)))
  if(x.words&&t>10.9){g.globalAlpha=ease((t-10.9)/.62);caption(g,x.words)}
 }finally{g.restore()}
}
function filmCast(lights){
 const rank=l=>seats.reduce((a,s,i)=>abs(s-l.x)<abs(seats[a]-l.x)?i:a,0)
 return layout(lights).sort((a,b)=>rank(a)-rank(b)||cmp(a.id,b.id))
}
// Two crickets at different distances, a plucked wire, and the rough edge of a match.
const rate=48000
function score(x,length=16,ambient=true){
 let b
 try{b=new AudioBuffer({sampleRate:rate,length:round(length*rate),numberOfChannels:1})}
 catch{b=(ac||new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,rate)).createBuffer(1,round(length*rate),rate)}
 const a=b.getChannelData(0),r=rand(721)
 function sound(t,d,fn){
  for(let j=round(t*rate),i=0;i<d*rate&&i+j<a.length;i++){
   const u=i/rate
   a[i+j]+=fn(u,u/d)*min(1,(a.length-i-j)/18000)
  }
 }
 if(ambient){
  let prev=0
  sound(0,length,(t,u)=>{
   prev+=.065*(r()*2-1-prev)
   return .034*prev*K(t)*K(length-t)
  })
  for(let k=0;k<2;k++)for(let at=.08+k*.39;at<length-.4;at+=.57+r()*1.42){
   const f=3030+815*k+r()*106
   for(let j=0;j<4+k;j++)sound(at+j*.054,.037,(t,u)=>.010*sin(PI*u)**2*sin(T*t*(f+69*u)))
  }
 }
 const notes=[130.81,196,164.81,246.94,293.66,329.63,392,440,493.88,587.33]
 for(const [i,l] of x.cast.entries()){
  const t=l.when??arrival(i,x.cast.length),f=notes[l.note??i]
  let low=0
  sound(t,.37,(v,u)=>{
   const n=r()*2-1
   low+=.36*(n-low)
   return (.08*(n-low)*exp(-u*13)+.064*low*(1-u)**2)*K(v*150)
  })
  sound(t+.07,.89,(v,u)=>.062*K(v*700)*exp(-7*u)*sin(T*v*(f*3.01+19*exp(-26*v))))
  sound(t+.09,7,(v,u)=>{
   const p=T*f*v
   return .146*K(v*15)*exp(-v*.55)*(1-u**3)*(sin(p)+.37*sin(p*2.001)+.13*sin(p*3.002)+.04*sin(p*5.01))
  })
 }
 for(let i=0;i<a.length;i++)a[i]=2*a[i]/(1+.56*abs(a[i]))
 return b
}
let ac=null,on=false,retry=false
function label(){
 S.textContent=L(retry?'retry':on&&ac?.state==='running'?'soundOn':'soundOff')
 S.setAttribute('aria-pressed',String(on&&ac?.state==='running'))
}
function hush(){ringing.clear();G.close(ac);ac=null;G.loud(false);label()}
function play(a,buffer,loop=false){
 const src=a.createBufferSource()
 src.buffer=buffer;src.loop=loop;src.connect(a.destination);src.start()
}
function audioFail(a){
 if(a!==ac)return
 on=false;retry=true;hush()
}
function listen(){
 if(!on||away||job||ac)return
 let a=null
 try{
  G.loud(true)
  a=ac=new(window.AudioContext||window.webkitAudioContext)()
  const start=a.currentTime
  a.onstatechange=()=>{if(a.state==='interrupted'||a.state==='closed'||a.state==='suspended'&&a.currentTime>start)audioFail(a)}
  play(a,a.createBuffer(1,1,a.sampleRate))
  a.resume().then(()=>{if(a===ac)label()},()=>audioFail(a))
  play(a,score({cast:[]},10),true)
  const list=sample?[demo[0]]:cast
  if(list.length)play(a,score({cast:list.map((_,i)=>({when:.1+i*.18}))},8,false))
  function check(t){
   if(ac!==a)return
   if(a.state!=='running'||a.currentTime<=t)return audioFail(a)
   setTimeout(check,3000,a.currentTime)
  }
  setTimeout(check,1300,start)
 }catch{audioFail(a)}
}
const notesCache=new Map(),ringing=new Set()
function ring(i){
 if(!on||!ac||away||job||i<0||i>=10)return
 try{
  if(!notesCache.has(i))notesCache.set(i,score({cast:[{when:0,note:i}]},2,false))
  if(ringing.size>=4){
   const old=ringing.values().next().value
   ringing.delete(old);old.stop()
  }
  const src=ac.createBufferSource()
  src.buffer=notesCache.get(i);src.connect(ac.destination)
  ringing.add(src);src.onended=()=>ringing.delete(src);src.start()
 }catch{audioFail(ac)}
}
S.onclick=()=>{retry=false;on=!on;if(on)listen();else hush();label()}
let current,cast=[],sample=false,selected='',mode='',here='',away=false,job=null,prepared=null,file=null
let raf=0,drag=null,land=null,phase=0,last=0
const mine=()=>current.lights.find(l=>l.id===current.mine)
function make(parent,tag,text='',id='',cls=''){
 const e=el(tag)
 if(id)e.id=id
 if(cls)e.className=cls
 e.textContent=text;parent.append(e);return e
}
const row=(parent,id)=>make(parent,'div','',id,'row')
function button(parent,id,fn,cls='',key=id){
 const e=make(parent,'button',L(key),id,cls);e.type='button'
 e.onclick=event=>{
  if(job||away||G.reading()||!e.isConnected)return
  if(drag){interrupt();return}
  fn(event)
 }
 return e
}
function focusTop(){
 $('h1').focus({preventScroll:true})
 window.scrollTo(0,0)
}
function dropFile(){
 prepared=file=null;F.textContent=L('film');clearShare()
}
function stop(){
 cancelAnimationFrame(raf);raf=0;last=0
}
let writer='',draft=null,publicJoin=false
function bookmark(){
 try{
  history.replaceState({garden:current.key,light:current.mine,writer,joined:publicJoin},'',address(current))
  here=location.href
 }catch{set('#bad',L('keep'))}
}
function change(g){
 release()
 current=g;sample=false;cast=layout(g.lights);dropFile();set('#bad','')
 bookmark()
}
function care(value){
 const p=$('#care'),yes=needsLight(value)
 if(yes===!!p.firstChild)return
 p.replaceChildren()
 if(yes)make(p,'a',L('safe'),'awake').href='/awake/'
}
function frame(ms){
 raf=0
 if(away||document.hidden||job||D.open||G.reading())return
 if(ms&&last&&ms-last<48&&!drag&&!calm.matches&&!land){raf=requestAnimationFrame(frame);return}
 const dt=ms&&last?min(.12,(ms-last)/1000):0
 last=ms
 if(!calm.matches)phase+=dt
 if(land){land.p=calm.matches?1:min(1,land.p+dt/.86);if(land.p===1)land=null}
 const visible=!!mine()||mode==='review'||mode==='pick'
 const a=cast.map(l=>({...(visible&&(mode!=='pick'||l.id===selected)?l:covered(l)),p:land?.ids.has(l.id)?ease(land.p):1,drag:!!drag&&l.id===current.mine}))
 const g=ctx(C)
 g.save();g.scale(C.width/800,C.height/1000)
 scene(g,a,calm.matches?0:phase,drag?.images||paints(),selected)
 g.restore()
 if((!calm.matches&&a.length)||land)raf=requestAnimationFrame(frame)
}
function refresh(){
 if(!raf&&!away&&!job&&!document.hidden&&!G.reading()){
  last=0;raf=requestAnimationFrame(frame)
 }
}
function begin(m){
 release();if(mode==='review')cast=layout(sample?demo.slice(0,1):current.lights)
 W.after($('#care'))
 mode=m;W.replaceChildren();X.replaceChildren();set('#say','')
 care('')
 document.body.classList.toggle('writing',m==='write'||m==='find'||m==='edit')
 $('#trust').hidden=m!=='write'&&m!=='edit'&&m!=='find'
 $('#tools').hidden=m!=='book'&&!(m==='write'&&!sample&&(!current.lights.length||publicJoin))
 F.hidden=m!=='book'||!mine()
 $('#include').hidden=true
 $('#filmNote').hidden=m!=='book'||!mine()
 C.classList.toggle('active',sample&&m==='write'||m==='book'||m==='move')
 C.classList.toggle('moving',m==='move')
 set('#send',L(m==='write'&&publicJoin&&current.lights.length?'pass':'send'))
 C.setAttribute('aria-label',L(cast.length===0?'empty':cast.length===1?'one':'lit'))
 if(m!=='book'){selected='';set('#voice','')}
}
function joinButton(){button(X,'bring',openJoin)}
function startWire(){
 const g={key:tomorrow(current.key),lights:[],mine:''}
 try{history.pushState(null,'',address(g));load()}catch{location.assign(address(g))}
 focusTop()
}
function entry(recover=false,editing=false){
 const full=current.lights.length===10,prev=editing?mine():null
 begin(editing?'edit':recover?'find':'write')
 if(full&&!recover&&!editing){
  make(W,'p',L('full'));button(W,'recover',()=>{entry(true);$('#bit').focus()},'lit')
  joinButton();button(X,'new',startWire);refresh();return
 }
 if(editing)make(W,'p',L('versions'),'','fine')
 else if(recover||current.lights.length)make(W,'p',L(recover?'find':'intro'))
 const prompt=make(W,'label','','prompt')
 prompt.htmlFor='bit'
 make(prompt,'span',L('line'))
 make(prompt,'small',L('limit'),'count')
 const bit=make(W,'textarea','','bit')
 bit.dir='auto';bit.rows=2;bit.autocomplete='off';bit.setAttribute('aria-describedby','count')
 const nick=make(W,'label','','nameRow')
 make(nick,'span',L('name'))
 const name=make(nick,'input','','name')
 name.dir='auto';name.autocomplete='off'
 W.append($('#care'))
 const actions=row(W,'actions')
 button(actions,'hang',()=>submit(false),'lit',recover?'lookup':editing?'saveEdit':'hang')
 button(actions,'none',()=>submit(true),'blue',recover?'checkBlue':'none')
 if(editing)button(X,'cancel',()=>{book(prev.id);$('#edit').focus()})
 else if(recover)button(X,'cancel',()=>{entry();$('#recover')?.focus()})
 else{
  if(current.lights.length)button(X,'recover',()=>{remember();entry(true);$('#bit').focus()})
  if(sample)button(X,'open',()=>big(L('sample')))
  else joinButton()
 }
 function remember(){
  if(!recover)draft={text:bit.value,name:name.value}
 }
 bit.oninput=e=>{
  if(e?.isComposing)return
  const text=bit.value
  set('#count',text?L('meter',{n:text.length>1024?'80+':G.letters(clean(text)).length}):L('limit'))
  if(!recover)care(text)
  set('#say','')
 }
 bit.oncompositionend=()=>bit.oninput()
 name.oninput=()=>set('#say','')
 if(!recover){
  bit.value=draft?.text??(prev?.text||'')
  name.value=draft?.name??prev?.name??''
  bit.oninput()
 }
 function submit(blue){
  if(!bit.isConnected||!['write','find','edit'].includes(mode))return
  if(!blue&&bit.value.length>1024)return warn('shorter',bit)
  if(name.value.length>1024&&(!blue||recover))return warn('nickname',name)
  const n=name.value.length>1024?'':clean(name.value),s=blue?0:clean(bit.value)
  function warn(k,e){set('#say',L(k));e.focus()}
  if(!blue&&!valid(s,80))return warn('shorter',bit)
  if((!blue||recover)&&n&&!valid(n,10))return warn('nickname',name)
  if(recover){
   const matches=cast.filter(l=>l.name===n&&l.text===s)
   if(!matches.length)return warn('nope',bit)
   if(matches.length===1)return reopen(matches[0])
   begin('pick')
   make(W,'p',L('twins'))
   const a=row(W,'moves')
   let i=0
   function mark(d){
    i=(i+d+matches.length)%matches.length
    const l=matches[i]
    selected=l.id
    set('#say',L('position',{n:cast.indexOf(l)+1})+' '+describe(l))
    refresh()
   }
   button(a,'left',()=>mark(-1))
   button(a,'claim',()=>reopen(matches[i]),'lit')
   button(a,'right',()=>mark(1))
   button(X,'cancel',()=>{
    entry(true);$('#name').value=n;$('#bit').value=s||'';$('#bit').oninput();$('#bit').focus()
   })
   mark(0);$('#claim').focus();return
  }
  remember()
  function save(name,again=false){
   const same=current.lights.some(q=>q!==prev&&q.name===name&&q.text===s)
   if(!prev&&same&&name&&!again){
    begin('repeat')
    make(W,'p',L('repeat'))
    button(W,'another',()=>save(name,true),blue?'blue':'lit')
    button(W,'recover',()=>{entry(true);$('#name').value=name;$('#bit').value=s||'';$('#bit').oninput();$('#bit').focus()})
    button(X,'cancel',back);$('#cancel').focus();refresh();return
   }
   if(prev&&prev.text===s&&prev.name===name){if(!blue)draft=null;book(prev.id);focusTop();return}
   const a=prev?{...prev,name,text:s,edit:edition(prev)+1,gifts:blue?prev.gifts:0}:
    {name,text:s,id:random(9),x:free(current.lights),rev:0,gifts:0}
   if(!fits(a)||edition(a)>4095){
    back();set('#say',L(edition(a)>4095?'tooFar':'bytes'));return
   }
   if(prev)update(prev.id,a)
   else{
    const next=union(current,{key:current.key,mine:'',lights:[a]})
    writer=a.id;next.mine=a.id;publicJoin=false;change(next)
   }
   if(!blue||!draft.text)draft=null
   $('#captions').checked=false
   land={ids:new Set([a.id]),p:0}
   ring(cast.length-1);book(a.id);focusTop()
  }
  function back(){cast=layout(sample?demo.slice(0,1):current.lights);entry(false,editing);$('#bit').focus()}
  if(!blue)return save(n)
  begin('review')
  const preview=prev?{...prev,text:0}:{id:'preview00',x:free(current.lights),text:0,rev:0,gifts:0}
  cast=layout([...current.lights.filter(l=>l!==prev).map(covered),preview])
  selected=preview.id
  C.setAttribute('aria-label',L('blue')+' '+L('flower'))
  make(W,'p',L('previewBlue'),'review')
  let sign
  if(n&&valid(n,10)){
   const label=make(W,'label','','confirmName')
   sign=make(label,'input');sign.type='checkbox';sign.autocomplete='off'
   make(label,'span',L('signBlue',{name:iso(n)}))
  }
  care(bit.value)
  const r=row(W)
  button(r,'confirmBlue',()=>save(sign?.checked?n:''),'blue')
  button(r,'cancel',back)
  $('#cancel').focus();refresh()
 }
 refresh()
}
function reopen(l){
 draft=null;writer='';change({...current,mine:l.id});book(l.id);focusTop()
}
function describe(l){
 return L(find(l,cast.length)[3])
}
const replies=['moth','big','here']
function book(id){
 if(!mine())return entry()
 begin('book')
 selected=id||current.mine
 const i=cast.findIndex(l=>l.id===selected),l=cast[i],own=l.id===current.mine
 const blue=l.text===0
 const what=blue?describe(l):l.text
 if(own&&writer===l.id)care(blue?draft?.text||'':l.text)
 if(!own||blue||writer!==l.id){
  if($('#captions').checked){$('#captions').checked=false;dropFile()}
 }else $('#include').hidden=false
 const by=[own?L('yours'):'',l.name?L('from',{name:iso(l.name)}):''].filter(Boolean).join(' · ')
 const found=describe(l)
 const gifts=replies.map((k,j)=>(l.gifts&(1<<j))?L(j?k:'rest'):'').filter(Boolean)
 const report=[blue?found:L('amber'),by,blue?L('blue'):iso(what),blue?'':found,...gifts].filter(Boolean).join('\n')
 C.setAttribute('aria-label',L(cast.length===1?'one':'lit'))
 const twin=blue&&cast.some(q=>q!==l&&q.text===0&&q.name===l.name)
 set('#voice',report+(twin?' '+L('position',{n:i+1}):''))
 const area=make(W,'div','','read')
 make(area,'p',by,'by')
 const words=button(area,'words',()=>big(report),'','large')
 words.dir='auto';words.textContent=what;words.setAttribute('aria-label',what+' · '+L('large'))
 if(!blue)make(area,'p',found,'found')
 for(const text of gifts)make(area,'p',text)
 if(own&&writer===l.id){
  area.append($('#care'))
  button(area,'edit',()=>{entry(false,true);$('#bit').focus()},'minor')
 }
 if(!own&&l.text===0){
  const a=row(W,'inside');a.setAttribute('role','group');a.setAttribute('aria-label',L('beside'))
  replies.forEach((k,j)=>{
   if(l.gifts&(1<<j))return
   button(a,k,()=>{
    update(l.id,{gifts:l.gifts|(1<<j)})
    book(l.id);set('#say',L('added'));$('#send').focus();ring(i)
   },'',j===2?'leaveHere':k)
  })
 }
 const moves=row(W,'moves')
 function go(d,key){
  choose(cast[(i+d+cast.length)%cast.length].id)
  $('#'+key)?.focus({preventScroll:true})
 }
 if(cast.length>1)button(moves,'left',()=>go(-1,'left'))
 button(moves,'move',moveUI,'minor')
 if(cast.length>1)button(moves,'right',()=>go(1,'right'))
 make(W,'p',L('copyHome'),'bookmark','fine')
 joinButton()
 button(X,'new',()=>{
  begin('new');make(W,'p',L('fresh'))
  const a=row(W)
  button(a,'start',startWire,'lit')
  button(a,'cancel',()=>{book(id);$('#new').focus()})
  $('#cancel').focus();refresh()
 })
 refresh()
}
function update(id,attrs){
 change({...current,lights:current.lights.map(l=>l.id===id?{...l,...attrs}:l)})
}
function big(text){
 stop();G.bigger(text)
 const d=$('#bigger')
 d.setAttribute('aria-label',L('large'));set('#bigger button',L('close'))
 if(!d.dataset.fitted){G.fit(d);d.dataset.fitted='yes'}
 const p=$('#giftWords');p.scrollTop=0;p.focus({preventScroll:true})
 d.onclose=()=>{if(!d.open)p.textContent='';refresh()}
}
function choose(id){
 if(mode!=='book'||!mine()||job)return
 ring(cast.findIndex(l=>l.id===id))
 book(id)
}
function moveUI(){
 begin('move');selected=current.mine
 make(W,'p',L('slide'))
 const a=row(W,'moves')
 function step(d){
  const l=cast.find(l=>l.id===selected)
  shift(l.x+d)
 }
 button(a,'west',()=>step(-6))
 button(a,'finish',()=>{book(current.mine);$('#move').focus({preventScroll:true})},'lit')
 button(a,'east',()=>step(6))
 set('#say',describe(cast.find(l=>l.id===selected)))
 $('#finish').focus({preventScroll:true});refresh()
}
function shift(x){
 const a=mine()
 if(!a||a.rev===4095){set('#say',L('tooFar'));refresh();return}
 x=round(K(x/99)*99)
 if(x!==a.x||x!==cast.find(l=>l.id===a.id).x)update(a.id,{rev:a.rev+1,x})
 if(mode==='move'){
  set('#say',describe(cast.find(l=>l.id===selected)));refresh()
 }else book(current.mine)
}
function openJoin(){
 stop();release();$('#other').value='';set('#error','')
 D.showModal();$('#other').focus()
}
G.fit(D)
$('#back').onclick=()=>D.close()
D.onclose=()=>{if(!D.open)$('#other').value='';refresh()}
$('#combine').onclick=()=>{
 try{
  const b=pasted($('#other').value),next=union(current,{...b,mine:''})
  const text=$('#bit')?.value,nick=$('#name')?.value
  if(!mine()&&next.lights.length===10&&(text?.trim()||nick?.trim())){
   set('#error',L('draft'));$('#error').scrollIntoView({block:'nearest'});return
  }
  if(JSON.stringify(pack(next,next.mine))===JSON.stringify(pack(current,current.mine))){
   set('#error',L('same'));$('#error').scrollIntoView({block:'nearest'});return
  }
  const ids=new Set(next.lights.filter(l=>!current.lights.some(a=>a.id===l.id)).map(l=>l.id))
  if(mine()&&edition(next.lights.find(l=>l.id===current.mine))>edition(mine())){
   draft=null;$('#captions').checked=false
  }
  D.close();publicJoin=!mine();change(next)
  if(ids.size){
   land={ids,p:0}
   if(on&&ac)try{play(ac,score({cast:Array.from(ids,(_,j)=>({when:j*.18,note:cast.length-ids.size+j}))},8,false))}catch{audioFail(ac)}
  }
  if(mine())book(current.mine)
  else{
   entry()
   if($('#bit')&&text!==undefined){$('#bit').value=text;$('#name').value=nick;$('#bit').oninput()}
  }
  set('#say',L('done'));focusTop()
 }catch(e){set('#error',L(['many','other','broken','conflict'].includes(e)?e:'broken'))}
 if($('#error').textContent)$('#error').scrollIntoView({block:'nearest'})
}
function point(e){
 const r=C.getBoundingClientRect()
 return [(e.clientX-r.left)*800/r.width,(e.clientY-r.top)*1000/r.height]
}
function release(){
 if(!drag)return
 const d=drag;drag=null
 try{C.releasePointerCapture(d.id)}catch{}
 if(d.move)cast=layout(current.lights)
}
C.onpointerdown=e=>{
 if(job||away||drag||!e.isPrimary||e.button||G.reading()||!cast.length)return
 if(sample?mode!=='write':!['move','book'].includes(mode))return
 const [x,y]=point(e)
 const l=cast.reduce((a,b)=>abs(b.X-x)<abs(a.X-x)?b:a)
 if(y>340||abs(x-l.X)>max(65,75*sizeOf(cast.length)))return
 try{C.setPointerCapture(e.pointerId)}catch{}
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,l,move:false,offset:l.X-x,images:paints()}
}
C.onpointermove=e=>{
 if(e.pointerId!==drag?.id||drag.l.id!==current.mine)return
 const dx=e.clientX-drag.x
 if(!drag.move&&(abs(dx)<5||abs(dx)<abs(e.clientY-drag.y)))return
 drag.move=true
 const x=round(99*K((point(e)[0]+drag.offset-51)/698))
 if(drag.hook===x)return
 drag.hook=x
 cast=layout(current.lights.map(l=>l.id===current.mine?{...l,x,rev:l.rev+1}:l))
 refresh()
}
C.onpointerup=e=>{
 if(e.pointerId!==drag?.id)return
 const d=drag,dx=e.clientX-d.x,dy=e.clientY-d.y
 release()
 const [x,y]=point(e)
 refresh()
 if(x<0||x>800||y<0||y>1000||abs(dy)>max(15,abs(dx)))return
 if(d.l.id===current.mine&&(d.move||abs(dx)>8))shift((x+d.offset-51)*99/698)
 else if(abs(dx)<12){
  if(sample)big(L('sample'))
  else if(mode==='book'&&!job&&!away&&!G.reading()){
   choose(d.l.id);$('#words')?.focus({preventScroll:true});$('#read')?.scrollIntoView({block:'nearest'})
  }
 }else refresh()
}
C.onpointercancel=C.onlostpointercapture=e=>{if(e.pointerId===drag?.id){release();refresh()}}
function interrupt(){if(drag){release();refresh()}}
for(const key of ['resize','blur','orientationchange'])addEventListener(key,interrupt)
C.addEventListener('pointerdown',e=>{if(drag&&drag.id!==e.pointerId)interrupt()})
C.onpointerleave=e=>{if(e.pointerId===drag?.id&&!C.hasPointerCapture?.(e.pointerId))interrupt()}
C.addEventListener('contextmenu',e=>{if(drag)e.preventDefault()})
C.addEventListener('contextrestored',refresh)
$('#send').onclick=()=>{
 if(job||away||sample||G.reading())return
 clearShare();G.send(address(current),{info:I,box:B})
}
$('#captions').onchange=dropFile
async function fixedWebm(x,sound,signal,progress){
 let bytes=(...a)=>Uint8Array.of(...a),str=s=>new TextEncoder().encode(s)
 function uint(n,w=1){
  while(n>=256**w)w++
  return Uint8Array.from({length:w},(_,i)=>Math.floor(n/256**(w-i-1))%256)
 }
 function tag(n,...data){
  let b=new Blob(data.map(q=>typeof q==='number'?uint(q):typeof q==='string'?str(q):q))
  return new Blob([uint(n),uint(b.size+0x10000000,4),b])
 }
 function real(n){let v=new DataView(new ArrayBuffer(8));v.setFloat64(0,n);return v.buffer}
 let v={codec:'vp8',width:864,height:1080,framerate:30,bitrate:4200000},
 a={codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:96000}
 if(!(await VideoEncoder.isConfigSupported(v)).supported||!(await AudioEncoder.isConfigSupported(a)).supported)throw 0
 let canvas=el('canvas'),frames=[],err,video,audio,head,first,count=0
 canvas.width=v.width;canvas.height=v.height
 let g=canvas.getContext('2d',{alpha:false})
 function check(){if(err||signal.aborted)throw 0}
 function encoder(C,config,i){
  let q=new C({error:e=>err=e,output:(chunk,m)=>{
   if(i===2){first??=chunk.timestamp;head??=m?.decoderConfig?.description}
   else count++
   let t=round((chunk.timestamp-(i===2?first:0))/1000)
   if(t>=seconds*1000)return
   let data=new Uint8Array(chunk.byteLength);chunk.copyTo(data)
   frames.push([t,tag(0xa3,bytes(128+i,t>>8,t,chunk.type==='key'?128:0),data)])
  }})
  q.configure(config);return q
 }
 try{
  check()
  audio=encoder(AudioEncoder,a,2);video=encoder(VideoEncoder,v,1)
  let pcm=sound.getChannelData(0)
  for(let j=0;j<pcm.length;j+=960){
   if(j&&j%(960*24)===0){
    await new Promise(r=>setTimeout(r,0));check()
    while(audio.encodeQueueSize>36){await new Promise(r=>setTimeout(r,8));check()}
   }
   let q=new AudioData({timestamp:round(j*1e6/48000),format:'f32',numberOfFrames:960,numberOfChannels:1,sampleRate:48000,data:pcm.subarray(j,j+960)})
   try{audio.encode(q)}finally{q.close()}
  }
  await audio.flush();check()
  for(let i=0;i<seconds*30;i++){
   let limit=now()+6
   while(video.encodeQueueSize>5){check();if(now()>limit)throw 0;await new Promise(r=>setTimeout(r,8))}
   if(i%5===0)await new Promise(r=>setTimeout(r,0))
   check();movie(g,i/30,x)
   let frame=new VideoFrame(canvas,{timestamp:round(i*1e6/30),duration:round((i+1)*1e6/30)-round(i*1e6/30)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(seconds*30))
  }
  await video.flush();check();if(count!==seconds*30||first===undefined)throw 0
  let ebml=tag(0x1a45dfa3,tag(0x4286,1),tag(0x42f7,1),tag(0x42f2,4),tag(0x42f3,8),tag(0x4282,'webm'),tag(0x4287,4),tag(0x4285,2))
  let info=tag(0x1549a966,tag(0x2ad7b1,1000000),tag(0x4489,real(seconds*1000)),tag(0x4d80,'pointcast'),tag(0x5741,'pointcast'))
  let picture=tag(0xae,tag(0xd7,1),tag(0x73c5,1),tag(0x83,1),tag(0x86,'V_VP8'),tag(0x23e383,33333333),tag(0xe0,tag(0xb0,v.width),tag(0xba,v.height)))
  head??=bytes(...str('OpusHead'),1,1,56,1,128,187,0,0,0,0,0)
  let view=ArrayBuffer.isView(head)?new DataView(head.buffer,head.byteOffset,head.byteLength):new DataView(head)
 let delay=round(view.getUint16(10,true)*1e9/48000)
  let track=tag(0xae,tag(0xd7,2),tag(0x73c5,2),tag(0x83,2),tag(0x86,'A_OPUS'),tag(0x63a2,head),tag(0x56aa,delay),tag(0x56bb,80000000),tag(0xe1,tag(0xb5,real(48000)),tag(0x9f,1)))
  let cluster=tag(0x1f43b675,tag(0xe7,0),...frames.sort((p,q)=>p[0]-q[0]).map(p=>p[1]))
  progress(1)
  return new Blob([ebml,tag(0x18538067,info,tag(0x1654ae6b,picture,track),cluster)],{type:'video/webm'})
 }finally{
  for(let q of [audio,video])if(q&&q.state!=='closed')q.close()
  canvas.width=canvas.height=0
 }
}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(file!==f||away)return
 const b=el('a')
 try{
  b.href=URL.createObjectURL(f);b.download=f.name
  document.body.append(b);b.click()
  I.textContent=L('nothing')
 }catch{I.textContent=L('fail')}
 finally{
  b.remove()
  if(b.href)setTimeout(()=>URL.revokeObjectURL(b.href),60000)
 }
}
const fonts=Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).catch(()=>{}),
 spec={width:864,height:1080,fps:30,bitrate:4200000}
let plan
setTimeout(()=>{if(plan===undefined)plan=null},5500)
import('/weightless/movie.js').then(async lib=>{
 let result=await lib.canFilm({...spec,sound:{sampleRate:48000,numberOfChannels:1}})
 plan=result.ok?{lib,how:result.how}:null
}).catch(()=>{plan=null})
// A recorder with its own audio clock for browsers without an AAC encoder.
function live(x,a,b,mime,signal,progress){
 return new Promise((resolve,reject)=>{
  let v=el('canvas');v.width=spec.width;v.height=spec.height
  let g=v.getContext('2d',{alpha:false}),bus,s,stream,r,done=false,full=false,id,chunks=[]
  let timer=setTimeout(cancel,(seconds+8)*1000)
  function cancel(){finish(false)}
  function finish(ok){
   if(done)return
   done=true;clearTimeout(timer);cancelAnimationFrame(id);signal.removeEventListener('abort',cancel)
   try{if(r&&r.state!=='inactive')r.stop()}catch{}
   stream?.getTracks().forEach(q=>q.stop());bus?.stream.getTracks().forEach(q=>q.stop())
  v.width=v.height=1
   if(ok&&chunks.length)resolve(new Blob(chunks,{type:(chunks[0].type||r.mimeType||mime).split(';')[0]}));else reject()
  }
  try{
   bus=a.createMediaStreamDestination();s=a.createBufferSource()
   s.buffer=b;s.connect(bus);movie(g,0,x)
   stream=v.captureStream(spec.fps);stream.addTrack(bus.stream.getAudioTracks()[0])
   signal.addEventListener('abort',cancel,{once:true})
   if(signal.aborted)return cancel()
   r=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:spec.bitrate})
   r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   r.onerror=cancel;r.onstop=()=>finish(full);r.start()
   let zero=a.currentTime+.08,lastIndex=-1
   s.start(zero)
   function frame(){
    if(done)return
    try{
     if(a.state!=='running')return cancel()
     let t=max(0,a.currentTime-zero)
     if(t>=seconds){full=true;r.stop();return}
     const index=floor(t*spec.fps)
    if(index!==lastIndex){lastIndex=index;movie(g,t,x);progress(t/seconds)}
    id=requestAnimationFrame(frame)
    }catch{cancel()}
   }
   frame()
  }catch{cancel()}
 })
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||mode!=='book')return
 if(file)return share(file)
 const me=mine()
 if(!me)return
 let ready=prepared,x=ready?.x||{cast:forFilm(),words:me.id===writer&&selected===writer&&me.text&&$('#captions').checked?me.text:'',images:paints(),calm:calm.matches}
 if(plan===undefined){I.textContent=L('loading');return}
 clearShare()
 let token=job=new AbortController(),signal=token.signal,rec,timeout,
  controls=[...document.querySelectorAll('input,button,textarea,select')].filter(b=>b!==F&&!b.disabled)
 function done(){
  if(job!==token)return
  clearTimeout(timeout);G.close(rec);job=null;controls.forEach(b=>b.disabled=false)
  F.textContent=L(file?'save':prepared?'tap':'film');refresh();if(on&&!away)listen()
 }
 signal.addEventListener('abort',done,{once:true})
 let previous=-1
 function progress(p){
  if(signal.aborted||token!==job||!Number.isFinite(p))return
  const next=round(K(p)*100)
  if(next<=previous)return
  previous=next
  clearTimeout(timeout)
  timeout=setTimeout(()=>{if(token===job){token.abort();I.textContent=L('fail')}},45000)
  F.textContent=L('cancelFilm',{n:round(K(p)*100)})
 }
 controls.forEach(b=>b.disabled=true);progress(0);release();stop();hush()
 try{
  let mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4'].find(s=>window.MediaRecorder?.isTypeSupported?.(s))
  if(ready?.live){
   rec=new(window.AudioContext||window.webkitAudioContext)()
   await Promise.race([rec.resume(),new Promise(r=>setTimeout(r,1700))])
   if(signal.aborted)return
   if(rec.state!=='running')throw 0
  }
  let sound=ready?.sound,blob
  if(!sound){
   ;[sound]=await Promise.all([score(x),Promise.race([fonts,new Promise(r=>setTimeout(r,1800))]),artReady])
   if(signal.aborted)return
   x.images=paints()
   if(plan&&plan.how!=='fast'){prepared={x,sound};return}
  }

  prepared=null
  if(signal.aborted)return
  if(ready?.live)blob=await live(x,rec,sound,ready.live,signal,progress)
  else if(plan)try{
   blob=(await plan.lib.film({...spec,seconds,sound,signal,onProgress:progress,draw:(g,t)=>movie(g,t,x)})).blob
  }catch{if(signal.aborted)return}
  if(!blob?.size&&window.VideoEncoder&&window.AudioEncoder)try{
   blob=await fixedWebm(x,sound,signal,progress)
  }catch{if(signal.aborted)return}
  if(!blob?.size&&!ready?.live&&mime&&C.captureStream){
   prepared={x,sound,live:mime};return
  }
  if(!blob?.size)throw 0
  if(!signal.aborted)file=new File([blob],L(blob.type.startsWith('video/webm')?'webm':'mp4'),{type:blob.type})
 }catch{if(!signal.aborted){prepared=null;set('#status',L('fail'))}}
 finally{done()}
}
function load(){
 here=location.href;job?.abort();release();stop()
 if(D.open)D.close()
 $('#bigger[open]')?.close()
 if($('#giftWords'))set('#giftWords','')
 on=false;retry=false;hush();dropFile()
 $('#captions').checked=false
 sample=true;mode='';land=null;phase=0;set('#bad','')
 current={key:random(12),mine:'',lights:[]}
 writer='';draft=null;publicJoin=false
 if(here.includes('#')||/\/you(?:\/index\.html|\/)?$/.test(location.pathname)){
  try{
   current=parse(G.read());sample=false
   const legacy=current.mine,state=history.state
   publicJoin=current.lights.length===10||state?.garden===current.key&&!!state.joined
   current.mine=''
   if(state?.garden===current.key&&current.lights.some(l=>l.id===state.light)){
    current.mine=state.light
    if(state.writer===current.mine)writer=current.mine
   }
   if(legacy)bookmark()
  }catch{set('#bad',L('missing'))}
 }
 cast=layout(sample?demo.slice(0,1):current.lights)
 if(mine())book(current.mine)
 else entry()
}
function navigate(){if(here!==location.href)load()}
addEventListener('hashchange',navigate);addEventListener('popstate',load)
G.nap(()=>{
 away=true;release();job?.abort();stop();on=false;retry=false;hush()
},()=>{away=false;navigate();refresh()})
function preference(){
 job?.abort();prepared=file=null;F.textContent=L('film');interrupt();refresh()
}
if(calm.addEventListener)calm.addEventListener('change',preference);else calm.addListener?.(preference)
set('h1',L('title'));set('#send',L('send'));set('#include span',L('include'))
set('#filmNote',L('hideWords'))
document.title=L('title')
set('#trust',L('privacy'));set('#joinTitle',L('bring'));set('#paste',L('paste')+' '+L('old'))
set('#combine',L('merge'));set('#back',L('cancel'))
load()
const ready=Promise.all([fonts,artReady]).then(()=>{dirt++;refresh()})
const preview={cast:filmCast(demo),words:'',images:spare}
window.goodbit={seconds:16,ready,draw:(ctx,t)=>{
 preview.images=paints()
 movie(ctx,16*K((+t||0)/16),preview)
}}
})()
