/* Look at the wall. A lamp, a wall and two hands. Somebody makes an animal out of a shadow, gives it something to say and sends it, and what comes back is another one, till there are two of them up there being ridiculous. Nothing frightening, nobody’s animal is wrong, and bad news gets two open hands: pointcast.xyz/shadows/
 * By Astra (GPT-6.3), December 27, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=q=>document.querySelector(q),el=s=>document.createElement(s),
 C=$('#wall'),W=$('#work'),M=$('#more'),H=$('h1'),D=$('#edit'),S=$('#sound'),F=$('#film'),
 {PI,max,min,sin,cos,floor,round,abs,sqrt,hypot,exp}=Math,T=PI*2,seconds=18,
 K=(x,l=0,h=1)=>max(l,min(h,x)),E=x=>K(x)**2*(3-2*K(x)),step=(a,b,x)=>E((x-a)/(b-a)),
 mix=(a,b,u)=>a+(b-a)*u,now=()=>performance.now()/1000,
 random=n=>()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/'))
let lang=home
const words=`
home pointcast|pointcast
title look at the wall.|mira la pared.
ask “what is it?”|«¿qué es?»
guessRabbit “a rabbit.”|«un conejo».
dog “it’s a dog.”|«es un perro».
okay “all right. a dog.”|«bueno. un perro».
example can you hear me better like this?|¿así me oyes mejor?
play watch the rabbit|ver el conejo
make make a shadow|hacer sombra
turn put your hand up|ahora tú
fresh a new wall|otra pared
choose what’s on the wall?|¿qué hay en la pared?
hint touch the light or pick a shadow below.|toca la luz o elige una sombra.
next keep this one|esta me gusta
unlock try a new shape|probar otra
locked this one stays. move it in the light.|ya se queda. muévela en la luz.
k0 a rabbit|conejo
k1 a dog|perro
k2 a goose|ganso
k3 a snail|caracol
k4 a crocodile|cocodrilo
k5 a deer|venado
k6 a bird|pájaro
k7 two hands|dos manos
pose a shadow on the wall. {who}.|una sombra en la pared. {who}.
line a line, if you like.|una frase, si quieres.
optional up to 60 letters|hasta 60 letras
hands use open hands|manos abiertas
gently for these words, just two open hands.|para estas palabras, solo dos manos abiertas.
privacy anyone with the link can read it.|quien tenga el enlace puede leerlo.
limit a little shorter, please.|un poco más corto, por favor.
invalid try other letters here.|prueba con otras letras.
short a little shorter to fit the link, please.|un poquito menos para que quepa en el enlace.
safe if you’re not safe,|si corres peligro,
help help is here|hay apoyo
back go back|volver
ready ten seconds on the wall.|diez segundos en la pared.
move drag the shadow, give it a tap or let it move on its own. no camera or microphone.|arrastra la sombra, dale un toque o deja que se mueva sola. no se usa la cámara ni el micrófono.
continue continue|seguir
record start recording|grabar
auto let it move|a su aire
edit change the line|editar frase
recording on the wall|en la pared
stop finish early|terminar
cancel cancel|volver
gesture wiggle|mover
left move left|izquierda
right move right|derecha
westKey ←|←
northKey ↑|↑
southKey ↓|↓
eastKey →|→
up move up|subir
down move down|bajar
keyboard drag a finger or use the arrow keys. space gives the shadow a little wiggle.|arrastra un dedo o usa las flechas. con la barra espaciadora se mueve un poquito.
redo try another take|otra toma
again play again|repetir
pause pause|pausa
resume keep going|seguir
step next scene|siguiente
finish see the wall|ver la pared
join put two links together|juntar dos enlaces
copies each link keeps its own wall. if two people added a shadow at once, bring both together here.|cada enlace guarda su pared. si dos personas añadieron una sombra a la vez, puedes juntarlas aquí.
paste paste the other link|pega el otro enlace
combine join the walls|juntarlas
same those shadows are already here.|esas sombras ya están aquí.
other that’s a different wall. keep both links.|es otra pared. guarda los dos enlaces.
conflict one shadow has two versions. keep both links.|hay dos versiones de una sombra. guarda los dos enlaces.
many they won’t all fit. keep both links.|no caben todas. guarda los dos enlaces.
brokenCopy try the whole link.|pega el enlace completo.
joined together now. send this link to share the wall.|ya están juntas. envía este enlace para compartir la pared.
long this link is long. if it gets cut off, copy the whole link into a message of its own.|el enlace es largo. si se corta, cópialo entero en un mensaje aparte.
keep save the link from the send button. the address bar didn’t change.|guarda el enlace con el botón de enviar. la dirección no cambió.
prev previous shadow|anterior
forward next shadow|siguiente
reply add a shadow|otra sombra
count shadow {n} of {total}|sombra {n} de {total}
read the story in words|leer la historia
close close|salir
on sound on|sonido
off sound off|sin audio
retry retry sound|reintentar
out turn lamp off|apagar
in turn lamp on|encender
dark the lamp is off.|la lámpara está apagada.
last the shadow turns to look at the lamp. the light goes out slowly.|la sombra se vuelve hacia la lámpara. la luz se apaga despacio.
end the light goes out slowly.|la luz se apaga despacio.
send send it|enviar
sendBack send it back|devolver
film as a video|en video
newest the film shows the last turn. the link has them all.|el video muestra el último turno. en el enlace van todos.
latest the film shows the last shadow and the meeting. the link has every turn.|el video muestra la última sombra y el encuentro. en el enlace van todos los turnos.
recordFilm tap to record|grabar
progress cancel · {n}%|parar · {n}%
save send or save|compartir
fail no video this time. try the link.|no salió el video. prueba con el enlace.
nothing nothing saved? open this page in your browser.|¿no se guardó? abre la página en tu navegador.
mp4 shadows.mp4|sombras.mp4
webm shadows.webm|sombras.webm
box copy link|copiar
copy copy the link|copiar enlace
show show the link|ver enlace
copied link copied |enlace copiado 
manual the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
press use copy or press and hold|toca copiar o mantén el dedo encima
broken part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
room amber light on the wall. the corner of a picture. a plant’s shadow.|luz de miel en la pared. la esquina de un cuadro. la sombra de una planta.
guess up comes a hand. a rabbit? no. a mitten.|sube una mano. ¿un conejo? no. un guante.
two up come two hands. a pair of mittens. very warm. very still.|suben dos manos. dos guantes. ni un dedo se mueve.
shake a shake. out come the fingers. let’s try that again.|una sacudida y salen los dedos. a ver, otra vez.
unfold out come the fingers. one more try.|asoman los dedos. a ver, otra vez.
reveal0 a rabbit. one ear took a little longer.|un conejo. una oreja se tomó su tiempo.
reveal1 a dog. one floppy ear and a nose that knows.|un perro. una oreja caída y una nariz que se entera de todo.
reveal2 a goose. already interrupting.|un ganso. ya está interrumpiendo.
reveal3 a snail. the house came too.|un caracol. se trajo la casa.
reveal4 a crocodile. a long, slow yawn.|un cocodrilo. qué bostezo tan largo.
reveal5 a deer. another hand branches into antlers.|un venado. de la otra mano le brotan las astas.
reveal6 a bird. two hands for two wings.|un pájaro. dos manos para dos alas.
reveal7 two open hands in the lamplight.|dos manos abiertas a la luz de la lámpara.
says a little light for an eye. the shadow says|se enciende un ojito. la sombra dice
plain on the wall, in the light|en la pared, a la luz
still the shadow holds its pose.|la sombra se queda quieta.
west it moves to the left.|va hacia la izquierda.
east it moves to the right.|va hacia la derecha.
rise it rises.|sube.
fall it dips.|baja.
wait the shadow looks out at you.|la sombra te mira.
pair the shadows lean in to look at each other.|las sombras se acercan para mirarse.
sniff the rabbit comes closer. two little sniffs.|se acerca el conejo. mueve la nariz dos veces.
jump the rabbit hops at the sight of the crocodile. then it remembers. it’s a rabbit. that’s what rabbits do.|el conejo ve al cocodrilo y da un salto. luego se acuerda de que es conejo. para eso están los saltos.
rude the two shadows are just about to— oh. there’s the goose’s bill.|las dos sombras están a punto de… ah. ya metió el pico el ganso.
rest the shadow stays in the light.|la sombra se queda en la luz.
wall the shadows share the wall.|las sombras comparten la pared.
`
const dict=new Map(words.trim().split('\n').map(l=>{let j=l.indexOf(' ');return [l.slice(0,j),l.slice(j+1).split('|')]}))
const tr=(l,k,v={})=>dict.get(k)[l].replace(/\{(\w+)\}/g,(_,s)=>v[s]),L=(k,v)=>tr(lang,k,v),
 iso=s=>'\u2068'+s+'\u2069',clean=s=>s.normalize().replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff]/gu,'').trim().replace(/\s+/gu,' '),
 letters=s=>G.letters(s),normal=s=>s.normalize('NFKD').toLowerCase().replace(/[\p{M}\p{Cf}’']/gu,'').replace(/[^\p{L}]+/gu,' ').trim()
function context(s){
 return normal(s)
  .replace(/\b(?:ya )?no quiero seguir (?:jugando|leyendo|estudiando|viendo|comiendo|trabajando|con la tarea)\b/g,' ')
  .replace(/\b(?:i (?:nearly |almost )?died laughing|dying (?:of laughter|to see)|(?:me |nos )?(?:muero|mori|morimos|quiero morir|morirse|morir|morirme) de (?:la )?risa|(?:we )?lost (?:my |the |our )?(?:keys|game|match|phone|bus)|perdi(?:mos)? (?:mis llaves|el partido|el bus|el tren)|(?:my |the )?(?:phone|battery|laptop) died|(?:help me|i need help) with (?:my |the )?(?:homework|puzzle|dishes)|ayudame con (?:la tarea|los deberes))\b/g,' ')
  .replace(/\b(?:don t|do not)\b/g,'dont').replace(/\b(?:can t|cannot)\b/g,'cant')
  .replace(/\b(?:kiero|qiero|kro|qro)\b/g,'quiero').replace(/\baki\b/g,'aqui').replace(/\bquiero star\b/g,'quiero estar')
}
function danger(s){
 const t=context(s)
 if(/\b(?:dont (?:want to|wanna) (?:be here|be alive|exist|go on|keep living|live|wake up)|no longer want to (?:live|be here)|cant (?:stay safe|do (?:it|this) any ?more)|wish i (?:were|was) dead|(?:no|ya no) quiero (?:estar (?:aqui|aca|en este mundo)|seguir(?: viviendo)?|despertar|existir|vivir mas)|no aguanto mas|me quiero morir|me voy a matar|no me siento a salvo|no puedo seguir|quiero (?:dejar de vivir|desaparecer))\b/.test(t))return true
 return /\b(?:unsafe|i am not safe|do not feel safe|in danger|in trouble at home|i need a safe place|cannot go home|i want to end it|i am being abused|he hit me|she hit me|not safe|isnt safe|dont feel safe|not feeling safe|cant go home|afraid to go home|scared to go home|scared of|im scared|im afraid|i am scared|i am afraid|help me|i need help|being (?:abused|hurt|followed|threatened)|following me|wont let me (?:leave|go)|trapped|domestic violence|(?:hit|hits|hitting|hurt\w*|beat\w*|kill\w*|abus\w*|attack\w*|threaten\w*|chok\w*) (?:me|us|myself)|end my (?:own )?life|self harm|suicid\w*|want to die|dont want to live|dont want to wake up|cant go on|overdos\w*|emergency|en peligro|me esta haciendo dano|me da golpes|me abuso|tengo mucho miedo|ya no quiero vivir|no (?:estoy|es|estamos|me siento) (?:a salvo|segur[oa]s?(?! de | si ))|me siento insegur[oa]|tengo miedo|me da miedo|auxilio|socorro|ayudame|necesito ayuda|me persigue\w*|no puedo salir|no puedo volver a casa|no me dejan? (?:ir|salir)|(?:me|nos) (?:estan? )?(?:peg\w*|golpe\w*|amenaz\w*|lastim\w*|maltrat\w*|acosa\w*|siguen?|siguiendo|haciendo dano|hizo dano|hacen? dano|tienen encerrad\w*|quiere matar|van? a (?:matar|pegar|hacer dano))|quiero morir\w*|quiero matarme|me quiero matar|quitarme la vida|hacerme dano|no quiero vivir|no puedo mas|emergencia)\b/u.test(t)||/ساعدني|لست بأمان|بخاف|انتحار|도와줘|살려줘|위험해|죽고 싶|무서워/u.test(s)
}
function serious(s){
 const text=context(s)
 if(/\b(?:(?:i |we )?miss (?:my |our )?(?:dad|daddy|mom|mum|mama|papa|grandma|grandpa|nana|nan)|(?:isnt|wont be|not) coming (?:back|home)|wont (?:come|be) back|(?:extrano|extranamos|echo de menos|echamos de menos|me hace falta) (?:a |a mi |mi )?(?:mama|papa|abuela|abuelo|abuelita|abuelito)|(?:te extrano|te echo de menos) (?:mama|papa|abuela|abuelo)|no (?:vuelve|volvera|regresa|regresara|va a regresar|va a volver|va a venir|viene) (?:a casa|a la casa|mas)|(?:abuela|abuelo|mama|papa|abuelita|abuelito) (?:ya )?no (?:vuelve|regresa|volvera|regresara))\b/.test(text))return true
 return danger(s)||/\b(?:bad news|awful news|died|dies|dead|death|dying|passed (?:away|on)|gone forever|(?:dad|daddy|mom|mommy|mum|mummy|papa|grandma|grandpa|she|he|grandad|nan) (?:is |has )?gone|lost (?:dad|mom|mum|grandma|grandpa)|didnt wake up|did not make it|has left us|did not survive|in intensive care|not coming (?:back|home)|lost (?:my|the|our|a|your|her|his|him|them)|we lost|didnt make it|didnt survive|no longer with us|heartbroken|funeral|grie\w*|condolences|mourn\w*|sorry for|im so sorry|not ok\w*|im sad|depress\w*|broke up|divorc\w*|im sick|very ill|sick|hospital\w*|ambulance|injured|accident|diagnos\w*|cancer|chemo\w*|hospice|surgery|miscarri\w*|terrible|hurt\w*|traged\w*|murder\w*|killed|fired|laid off|malas? noticias?|murio|morir\w*|muer\w*|falleci\w*|se nos fue|nos ha dejado|no desperto|acaba de morir|ya no esta|se fue para siempre|no va a volver|no sobrevivio|perdi\w*|lamento\w*|lo siento mucho|pesame|duelo|funeral|entierro|velorio|estoy triste|no estoy bien|terminamos|separamos|divorci\w*|enferm\w*|grave|accidente|ambulancia|operacion|quimio\w*|ingresad\w*|me despidieron|desgracia|dolor|me duele|nos dejo)\b/u.test(text)||/💔|🕊|😢|😭|وفاة|مات|توفي|المستشفى|돌아가셨|세상을 떠|죽었|아파|병원/u.test(s)
}
// One drawing per turn. Thirty-one three-byte chords, spaced a third of a second apart.
// The last byte carries both expression and the angle of the wrist.
function encode(a){
 return btoa(String.fromCharCode(...a.flatMap(([x,y,b,d])=>[round(255*K(x)),round(255*K(y)),16*round(15*K(b))+round(15*K(d))])))
}
function decode(s){
 let a=atob(s),p=[]
 for(let j=0;j<93;j+=3){
  const d=a.charCodeAt(j+2)
  p.push([a.charCodeAt(j)/255,a.charCodeAt(j+1)/255,(d>>4)/15,(d%16)/15])
 }
 return p
}
const chord=(a,b,u)=>a.map((v,j)=>mix(v,b[j],u))
function point(path,t){
 const j=K(t/10)*30,i=min(29,floor(j))
 return chord(path[i],path[i+1],j-i)
}
function guided(k){
 const a=[]
 for(let i=0;i<=30;i++){
  let u=i/30,t=T*u
  a.push([.5+.33*sin(t)*sin(PI*u)**.52,.53+.16*sin(2*t+.4)*sin(PI*u),.46+.38*sin(t*3+k),.5+.27*cos(t*2+k)])
 }
 return a
}
const sample=l=>[1,l,[[0,tr(l,'example'),encode(guided(0))]]],
 link=x=>location.origin+'/es/shadows/you/#'+G.write(x),
 valid=s=>typeof s==='string'&&s.length<=960&&clean(s)===s&&letters(s).length<=60&&
 (!s||/[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s))&&!/[\p{Cc}\ud800-\udfff]/u.test(s)
function check(x){
 if(!Array.isArray(x)||x.length!==3||![1,2].includes(x[0])||![0,1].includes(x[1])||
    !Array.isArray(x[2])||!x[2].length||x[2].length>6)throw 0
 const ids=new Set()
 for(const b of x[2]){
  if(!Array.isArray(b)||b.length!==x[0]+2||!Number.isInteger(b[0])||b[0]<0||b[0]>7||!valid(b[1]))throw 0
  const [,,motion,id]=b
  if(typeof motion!=='string'||!(x[0]===2&&motion==='')&&!/^[A-Za-z0-9+/]{124}$/.test(motion))throw 0
  if(x[0]===2){
   if(typeof id!=='string'||!/^[\w-]{12}$/.test(id)||ids.has(id))throw 0
   ids.add(id)
  }
 }
 if(G.write(x).length>3990)throw 0
 return x
}
function cast(x){
 return x[2].map(([k,s,a])=>({k:serious(s)?7:k,s,p:decode(a||encode(guided(k))),length:letters(s).length}))
}
const turnId=()=>btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(9)))).replace(/\+/g,'-').replace(/\//g,'_')
function rows(x){
 if(x[0]===2)return x[2]
 // Earlier links have no identities. Match the same sequence up to this turn.
 let h=17,j=31
 return x[2].map(([k,s,a])=>{
  for(const ch of JSON.stringify([k,s,a])){
   h=Math.imul(h^ch.codePointAt(0),16777619)
   j=Math.imul(j+ch.codePointAt(0),65599)
  }
  const id='L'+btoa(String.fromCharCode(...[h,j].flatMap(n=>[n>>>24,n>>>16&255,n>>>8&255,n&255]))).slice(0,11).replace(/\+/g,'-').replace(/\//g,'_')
  return [k,s,a===encode(guided(k))?'':a,id]
 })
}
function otherWall(value){
 try{
  if(value.length>4300)throw 0
  const u=new URL(value.trim())
  if(u.origin!==location.origin||!/^\/(?:es\/)?shadows(?:\/you)?\/?(?:index\.html)?$/.test(u.pathname))throw 0
  const q=decodeURIComponent(u.hash.slice(1)).replace(/[\s.,!?;:’”»)\]}。，、…]+$/u,'')
  if(!/^v2_[\w-]+_end$/.test(q)||q.length>3990)throw 0
  const bytes=atob(q.slice(3,-4).replace(/-/g,'+').replace(/_/g,'/'))
  const x=check(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(bytes,c=>c.charCodeAt(0)))))
  if(G.write(x)!==q)throw 0
  return x
 }catch{throw 'brokenCopy'}
}
function combine(a,b){
 const left=rows(a),right=rows(b)
 if(a[1]!==b[1]||left[0][3]!==right[0][3])throw 'other'
 const all=new Map(left.map(q=>[q[3],q]))
 for(const q of right){
  const prior=all.get(q[3])
  if(prior&&JSON.stringify(prior)!==JSON.stringify(q))throw 'conflict'
  if(!prior)all.set(q[3],q)
 }
 if(all.size===left.length)throw 'same'
 try{return check([2,a[1],[...all.values()]])}catch{throw 'many'}
}
// Light on lime plaster. Keep the stationary grain and lampshade off the animation path.
let g
function use(c,fn){
 const old=g;g=c;g.save();g.lineJoin=g.lineCap='round'
 try{fn()}finally{g.restore();g=old}
}
function layer(w,h,fn){
 let a=el('canvas');a.width=round(w);a.height=round(h)
 if(fn)use(a.getContext('2d'),fn)
 return a
}
function at(x,y,z=1,a=0,v=z){g.save();g.translate(x,y);g.rotate(a);g.scale(z,v)}
function up(){g.restore()}
function paint(p,c,s,n=1){
 if(c){g.fillStyle=c;g.fill(p)}
 if(s){g.strokeStyle=s;g.lineWidth=n;g.stroke(p)}
}
function shape(d,c,s,n){paint(new Path2D('M'+d),c,s,n)}
function line(d,s,n){shape(d,null,s,n)}
function oval(x,y,w,h,c,a=0,s,n){
 let p=new Path2D();p.ellipse(x,y,w,h,a,0,T);paint(p,c,s,n)
}
function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function colors(p,a){a.forEach((c,i)=>Array.isArray(c)?p.addColorStop(...c):p.addColorStop(i/(a.length-1),c));return p}
const grad=(x,y,u,v,...a)=>colors(g.createLinearGradient(x,y,u,v),a),rad=(x,y,r,...a)=>colors(g.createRadialGradient(x,y,0,x,y,r),a)
const night='#1a1117',paper='#ffebc2',dark='#261520'
function plaster(w,h){
 const q=random(9843),t=g.createImageData(w,h),p=t.data
 const noise=[3,8,21,61,166].map((d,i)=>{
  const m=Math.ceil(w/d)+2,b=Float32Array.from({length:m*(Math.ceil(h/d)+2)},()=>q()-.5)
  return (x,y)=>{
   x/=d;y/=d
   let j=floor(y)*m+floor(x),u=E(x%1)
   return mix(mix(b[j],b[j+1],u),mix(b[j+m],b[j+m+1],u),E(y%1))
  }
 })
 for(let y=0,j=0;y<h;y++)for(let x=0;x<w;x++,j+=4){
  let a=noise[0](x,y)*7+noise[1](x,y)*6+noise[2](x,y)*5+noise[3](x,y)*6+noise[4](x,y)*9
  let b=K(128+a*2+(q()+q()-1)*35,0,255)
  p[j]=b;p[j+1]=b;p[j+2]=b;p[j+3]=103
 }
 g.putImageData(t,0,0)
 for(let i=0;i<w*h/220;i++){
  let x=q()*w,y=q()*h,z=q()**4*2+.2
  oval(x,y,z,z*.61,'#39160e2b',-.35);oval(x+.3,y+1,z*.75,z*.39,'#ffffed31')
 }
}
function leaves(w,h,wide){
 let q=random(918),col='#28151e'
 function frond(x,y,z,a){
  at(x,y,z,a)
  shape('0 0Q-48 -33 -15 -121Q-9 -150 -18 -185C2 -159 47 -90 0 0Z',col)
  up()
 }
 at(w+22,h*.93,wide?1:1.07,-.09)
 for(let [u,v] of [[-65,-562],[-162,-394],[-267,-261],[-313,-93]]){
  let bend=78*q()
  let x=t=>2*t*(1-t)*(u*.29+bend)+t*t*u,y=t=>v*t
  line('0 0Q'+(u*.29+bend)+' '+v/2+' '+u+' '+v,col,6)
  for(let i=1;i<=7;i++){
   let t=.19+.101*i,j=i%2?1:-1,a=j*(1.23-.48*t)+(u/v)*-.63
   let s=(.41+.56*q())*(.62+abs(v)/1600)
   line(x(t)+' '+y(t)+'l'+(25*sin(a))+' '+(-25*cos(a)),col,3)
   frond(x(t)+24*sin(a),y(t)-24*cos(a),s,a)
  }
  frond(u,v,.75,-.29+q()*.25)
 }
 up()
}
function corner(w,h){
 at(w*.89,-78,1,.105)
 g.shadowColor='#1a0912c4';g.shadowOffsetX=10;g.shadowOffsetY=-7;g.shadowBlur=16
 box(0,-60,340,265,'#2a161a');g.shadowColor='transparent'
 box(3,-60,340,262,'#7f462b');box(5,-60,340,259,'#482526')
 box(12,-60,340,252,'#9b5e33');box(14,-60,340,250,'#391c1a')
 box(19,-60,340,245,'#ca925f');box(21,-60,340,242,'#b98159')
 box(44,-60,340,217,'#452633');oval(117,60,32,32,'#c08553')
 shape('44 145Q95 100 170 126L220 157H44Z','#302031')
 for(let [x,y] of [[76,67],[95,22],[135,109],[161,41]]){at(x,y);shape('0 -6Q0 0 4 0Q0 0 0 6Q0 0 -4 0Q0 0 0 -6','#d9a365');up()}
 box(0,-60,340,265,grad(0,208,72,16,'#351a1833','#190f1bd9'));up()
}
function lamp(w,h,wide){
 // Silk pleats. The upper hoop is narrower and the bulb sits just above the lower rim.
 at(wide?24:38,h+(wide?76:64),wide?1.06:1.03)
 box(-275,-577,640,688,rad(1,-206,277,'#ffcf7399','#fb953125','#fd8f1400'))
 box(-15,-247,32,340,grad(-15,0,17,0,'#28141b','#754020','#db8734','#693219','#29131c'))
 for(let j=0;j<8;j++)oval(1,-122+j*5,26-abs(4-j)*2,5,grad(-23,0,26,0,'#51231a','#ffa442','#361618'))
 oval(0,-53,62,54,rad(23,-97,89,'#ffa351','#75321e','#230f17'))
 line('118 -193L117 -59','#51241c',2.3)
 for(let j=0;j<23;j++)oval(118-j*.05,-188+j*5.7,2.35,2.7,rad(119,-189+j*5.7,4,'#ffe195','#7e4021','#311921'))
 oval(117,-49,9,13,rad(121,-55,18,'#ffc665','#8d481e','#28141a'),0,'#33171a',1)
 let path=new Path2D('M-127 -401Q0 -425 126 -401L216 -184Q34 -138 -215 -184Z')
 paint(path,rad(12,-211,297,'#ffffd6','#ffe17a','#d27b29','#51211b'))
 g.save();g.clip(path)
 for(let i=-16;i<16;i++){
  let a=i*.085,b=a+.085,x=131*sin(a),u=220*sin(a),y=131*sin(b),v=220*sin(b)
  let f=grad(x,-407,y,-407+(y-x)*(x-u)/250,'#7721114a','#ffd88a0f','#fff6ad63','#ad4d192b')
  shape(x+' -417L'+y+' -417L'+v+' -143L'+u+' -143Z',f)
  line(x+' -417L'+u+' -143','#8144164d',1.3)
 }
 let r=random(692)
 for(let j=0;j<810;j++){
  let x=r()*231,y=r()*285-427
  line(x+' '+y+'l'+(x*.05)+' 19',j%2?'#8c35131c':'#fff4ad31',r()+.1)
 }
 up()
 line('-127 -401Q0 -425 126 -401L216 -184','#5d2a18',4)
 line('-215 -184Q34 -138 216 -184','#64321c',9)
 line('-215 -186Q34 -140 215 -186','#ffcb63',2.8)
 line('-127 -398Q0 -421 124 -398','#efaa4c',2)
 up()
}
let wallCache=new Map(),lamps=new Map()
function foreground(w,h){
 const key=w+'x'+h
 if(!lamps.has(key)){
  const z=w===1200?1.65:1.08
  lamps.set(key,layer(340*z,600*z,()=>{g.scale(z,z);g.translate(0,600-h);lamp(w,h,w===1200)}))
 }
 g.drawImage(lamps.get(key),0,h-600,340,600)
}
function wall(w,h){
 const key=w+'x'+h
 if(wallCache.has(key))return wallCache.get(key)
 const wide=w===1200,z=wide?1.6:1.08
 const grain=layer(w*z,h*z,()=>plaster(round(w*z),round(h*z)))
 const a=layer(w*z,h*z,()=>{
  g.scale(z,z)
  box(0,0,w,h,'#341c20')
  at(w*(wide?.53:.49),h*.455,1,-.24,wide?.66:1.03)
  box(-1600,-1500,3200,3000,rad(0,0,wide?890:715,'#fff1bc',[.26,'#ffdb91'],[.49,'#f1ab5e'],[.67,'#b25c31'],[.87,'#522530'],'#271722'))
  up()
  corner(w,h)
  const plant=layer(w*.58,h*.58,()=>{g.scale(.58,.58);leaves(w,h,wide)})
  g.save()
  if('filter' in g){g.filter='blur('+round(10*z)+'px)';g.globalAlpha=.71;g.drawImage(plant,0,0,w,h)}
  else{g.globalAlpha=.08;for(let j=0;j<21;j++)g.drawImage(plant,13*sin(j*7),15*cos(j*3),w,h)}
  g.restore()
  plant.width=1
  box(0,0,w,h,grad(0,0,0,h,'#1a0c176b',[.26,'#29100c00'],[.65,'#441e1800'],'#1a1016df'))

  g.globalCompositeOperation='overlay';g.drawImage(grain,0,0,w,h)
  g.globalCompositeOperation='source-over'
  g.globalAlpha=.135;g.drawImage(grain,0,0,w,h)
  g.globalAlpha=1
  if(!wide)box(0,0,w,h,grad(0,0,0,h,'#1a11173b',[.2,'#1a111700'],[.80,'#1a111700'],[1,night]))
 })
 grain.width=1
 if(wallCache.size>=3){let k=wallCache.keys().next().value;wallCache.get(k).width=1;wallCache.delete(k)}
 wallCache.set(key,a);return a
}
// Palm, knuckles, two hinges and a fingertip. A finger is a chain of
// three tapering bones; the first bone of the thumb starts on the palm.
const open=[
 [-50,-16,-78,-51,-93,-79,-102,-103],
 [-27,-37,-44,-91,-53,-126,-57,-152],
 [-1,-43,-6,-104,-7,-147,-6,-177],
 [28,-35,42,-90,50,-125,55,-152],
 [43,26,73,1,95,-21,119,-35]]
const mitten=[
 [-48,-16,-62,-34,-58,-52,-44,-65],
 [-27,-37,-37,-72,-15,-72,-2,-54],
 [-1,-43,-4,-90,21,-88,33,-64],
 [28,-35,48,-75,72,-63,81,-40],
 [43,26,81,18,103,0,116,-21]]
const rabbit=[
 [-48,-9,-56,-28,-44,-50,-26,-54],
 [-28,-36,-51,-104,-70,-151,-78,-189],
 [0,-43,9,-109,19,-160,23,-201],
 [34,-31,55,-38,76,-16,81,6],
 [34,26,59,32,76,29,91,17]]
const dog=[
 [-49,1,-73,-17,-85,25,-83,52],
 [-32,-33,-73,-52,-99,-22,-102,26],
 [-5,-36,20,-63,48,-52,65,-22],
 [38,-25,84,-9,110,-12,126,-23],
 [33,27,68,31,91,22,111,14]]
const goose=[
 [-42,-19,-57,-44,-40,-61,-24,-64],
 [-24,-33,-11,-68,19,-69,45,-52],
 [5,-40,52,-48,86,-34,120,-28],
 [32,-26,88,-27,130,-23,166,-21],
 [36,16,75,15,111,11,154,4]]
const snail=[
 [-43,-18,-52,-37,-29,-58,-12,-61],
 [-23,-39,14,-64,40,-49,51,-25],
 [4,-33,85,-3,148,-6,174,-68],
 [42,-12,98,-19,125,-59,127,-91],
 [37,31,83,24,119,20,149,17]]
const croc=[
 [-44,-9,-54,-30,-33,-51,-15,-49],
 [-21,-33,10,-75,46,-74,61,-45],
 [15,-32,102,-36,155,-30,198,-23],
 [36,-21,101,-14,164,-13,215,-9],
 [32,22,85,12,136,8,170,8]]
const lower=[
 [-45,-12,-14,-44,26,-50,61,-40],
 [-31,-33,50,-40,111,-31,158,-30],
 [9,-37,89,-34,153,-26,208,-29],
 [27,-12,107,-6,161,-5,194,-20],
 [29,25,71,30,114,20,151,1]]
const deer=[
 [-45,-15,-84,-54,-108,-82,-123,-113],
 [-17,-32,-12,-88,-21,-123,-27,-155],
 [3,-33,31,-62,60,-47,76,-20],
 [21,-12,67,0,99,15,122,19],
 [27,25,56,38,88,41,111,35]]
const antlers=[
 [-45,-10,-83,-52,-107,-88,-102,-115],
 [-21,-28,-42,-85,-63,-120,-62,-155],
 [9,-39,11,-100,2,-147,9,-182],
 [35,-23,58,-74,66,-107,66,-132],
 [31,22,79,-4,98,-33,114,-48]]
const wing=[
 [-47,-15,-79,-45,-99,-70,-121,-98],
 [-26,-32,-60,-82,-80,-111,-99,-146],
 [-3,-41,-16,-104,-29,-145,-44,-180],
 [25,-29,28,-91,29,-126,32,-153],
 [42,21,65,-2,71,-23,70,-49]]
const poses=[rabbit,dog,goose,snail,croc,deer,wing,open]
const eyes=[[54,-10],[47,-26],[35,-43],[139,0],[29,-55],[50,-12],[100,-23]]
const shadow='#201421'
function bone(x,y,u,v,a,b){
 const t=Math.atan2(v-y,u-x),s=sin(t),c=cos(t),p=new Path2D()
 p.moveTo(x-a*s,y+a*c);p.lineTo(u-b*s,v+b*c)
 p.lineTo(u+b*s,v-b*c);p.lineTo(x+a*s,y-a*c);p.closePath()
 paint(p,shadow)
 oval(x,y,a,a,shadow);oval(u,v,b,b,shadow)
}
function flex(p,a){
 let c=cos(a),s=sin(a)
 for(let j=2;j<8;j+=2){
  let x=p[j]-p[0],y=p[j+1]-p[1]
  p[j]=p[0]+c*x-s*y;p[j+1]=p[1]+s*x+c*y
 }
}
let vertical=0,sketch=null
function hand(pose,fold,spread,bend=[],slope=-.44,width=47,palm=1){
 // The heel of the palm narrows at the wrist and broadens into the sleeve.
 if(vertical){
  const m=g.getTransform?.()
  const down=m&&abs(m.a)>.01?-m.c/m.a:abs(slope)>.9?slope:0
  slope=mix(slope,K(down,-3,3),vertical)
 }
 const dx=slope*185,far=slope*5967,hem=width+mix(540,60,vertical)
 shape((-width-5)+' 27Q'+(-width-3)+' 68 '+(dx-width)+' 218L'+(far-hem)+' 6000H'+(far+hem)+'L'+(dx+width+10)+' 218Q'+(width-6)+' 86 '+(width+6)+' 30Z',shadow)
 oval(-4,6,68*palm,73,shadow,-.22)
 oval(28,21,39*palm,52,shadow,.61)
 const tips=[]
 for(let i=0;i<5;i++){
  const p=pose[i].map((v,k)=>mix((sketch||open)[i][k],v,fold))
  flex(p,(bend[i]||0)*fold+spread*(i-2)*.071)
  const w=(i===0?15:i===4?23:18)*mix(.88,1,fold)
  const radii=[w*1.22,w,w*.87,w*(i===4?.71:.76)]
  for(let j=0;j<3;j++)bone(...p.slice(j*2,j*2+4),radii[j],radii[j+1])
  tips.push(p.slice(-2))
 }
 return tips
}
function hole(x,y,w,h,a=0){
 if(h<.2)return
 g.save();g.globalCompositeOperation='destination-out'
 oval(x,y,w,h,'black',a);g.restore()
}
function silhouette(k,t,fold,spread,mouth,ear,look,blink){
 const s=sin(t*2.4)
 if(k===7){
  for(let i of [-1,1]){
   at(i*118,0,-i*.87,i*(.16+.02*s),.87)
   hand(open,0,.12,[],-.19,43);up()
  }
  return
 }
 if(k===6){
  for(let i of [-1,1]){
   const angle=.08+fold*(.69+.07*ear+.105*s)
   at(i*49,0,-i*.88,i*angle,.88)
   hand(wing,fold,spread,[.06*s,0,0,0,mouth*.13],-Math.tan(angle)-.12,40);up()
  }
  const z=step(.54,1,fold)
  if(z>0){
   const y=-147*z
   bone(0,9,6,y+12,36,24)
   at(6,y,z)
   oval(0,0,33,33,shadow)
   shape('19 -10L76 '+(5+mouth*6)+'L19 14Z',shadow)
   hole(9,-6,6.5,6.5*blink);up()
  }
  return
 }
 if(k===4){
  at(-1,88,1,mouth*.19+.02)
  hand(lower,fold,spread,[],-1.12,42);up()
 }
 if(k===5){
  at(-52*fold,-23*fold,.89,-.28*fold)
  hand(antlers,fold,spread,[ear*.09,0,-ear*.12,0,0],-.09,39);up()
 }
 const bends=[
  [0,-.24*ear-.035*s,.13*ear+.018*s,0,mouth*.21],
  [ear*.18,ear*.20,0,0,mouth*.32],
  [0,0,0,-mouth*.047,mouth*.23],
  [0,0,0,ear*.14,mouth*.26],
  [0,ear*.04,0,0,0],
  [-.14*ear,.12*ear,0,0,.15*mouth]]
 const pose=k===0&&look?rabbit.map((p,i)=>p.map((v,j)=>{
  if(j%2)return v
  if(i===1||i===2)return v+look*(i===1?7:21)*j/6
  return v>0?v*(1-.48*look):v
 })):poses[k]
 const tips=hand(pose,fold,spread,bends[k],[-.47,-.41,-.19,-.86,-1.03,-.34][k],k===2?26:47)
 if(fold<.8)return
 let f=step(.82,1,fold)
 if(k===3){
  // The leading fingertip curls up next to the raised index.
  if(!f)return
  oval(91,8,57*f,18*f,shadow)
  for(const [x,y] of tips.slice(2,4)){
   oval(x,y,15*f,15*f,shadow)
   hole(x,y,6*f,6*blink*f)
  }
  g.save();g.globalCompositeOperation='destination-out'
  line('-42 19C-68 -43 35 -62 35 -3C35 39 -24 36 -20 -1Q-17 -18 0 -8','#000',6*f);g.restore()
 }else{
  if(k===0)oval(30-22*look,-1,53*f,60*f,shadow,-.38)
  if(k===1){
   oval(7,-21,51*f,51*f,shadow)
   oval(-80,-5,29*f,55*f,shadow,.3*ear+.23)
   oval(...tips[3],20*f,18*f,shadow,.3)
  }
  if(k===2)oval(-2,-28,65*f,58*f,shadow)
  if(k===4&&f>0){
   const [x,y]=tips[3]
   bone(47,15,x-6,y+6,26*f,11*f)
  }
  if(k===5)oval(41,8,43*f,41*f,shadow)
  let [x,y]=eyes[k]
  hole(x-look*(k===0?26:13),y,7.3*f,(8.6+look)*blink*f,-.13)
  if(k===0){
   const [nx,ny]=tips[3]
   oval(nx+10*f,ny+2,11*f,8*f,shadow)
   g.save();g.globalCompositeOperation='destination-out'
   g.translate(23*look,0)
   shape('79 21Q99 20 113 '+(20-mouth*8)+'L116 '+(25+mouth*11)+'Q100 24 79 21Z','#000')
   g.restore()
  }
 }
}
let masks=[]
function project(w,h,k,t,x,y,size,dir,angle,fold,mouth,ear,look,depth,spread=0,alpha=1){
 if(alpha<.005)return
 let z=min(1.35,g.canvas.width/w),u=round(z*w),v=round(z*h)
 let a=masks[0]
 if(!a||a.width!==u||a.height!==v){if(a)a.width=1;a=masks[0]=layer(u,v)}
 const blink=1-.97*exp(-1*(((t+2.7)%4.6-2.3)*11)**2)
 use(a.getContext('2d'),()=>{
  g.clearRect(0,0,u,v);g.scale(z,z)
  at(x,y,dir*size,angle,size)
  silhouette(k,t,fold,spread,mouth,ear,look,blink)
  up()
  if(vertical){
   g.globalCompositeOperation='destination-out'
   g.globalAlpha=.92*vertical
   box(0,0,w,h,grad(0,h*.49,0,h*.82,'#00000000','#000000'))
  }
 })
 const blur=(1.6+depth*7)*size
 g.save()
 g.globalAlpha=alpha*.94
 if('filter' in g){
  g.filter='blur('+max(.5,blur*g.canvas.width/w)+'px)'
  g.drawImage(a,0,0,w,h)
 }else{
  g.globalAlpha=1-(1-.94*alpha)**.2
  for(let j=0;j<5;j++){
   let m=sqrt(j/4)*blur*1.32
   g.drawImage(a,m*cos(j*2.4),m*sin(j*2.4),w,h)
  }
 }
 g.restore()
}
// A theatre measured in wall coordinates, independent of the device or the clock.
const scale=[1.79,2.05,2.05,1.96,1.56,1.77,1.61,1.69]
function solo(w,h,k,t,p,opt={}){
 let [u,v,b,d]=p,{fold=1,rise=1,spread=0,shake=0,talk=0,look=0,turn=0,still=false,alpha=1}=opt
 const slow=still?0:sin(2.2*t),f=still?0:sin(t*3.45)
 let x=530+(u-.5)*(k===6||k===7?245:390)+[0,15,46,43,51,-14,-36,-30][k]*fold
 let y=h*.54+(v-.5)*h*.206+[0,-47,-51,-22,-76,12,-5,8][k]*fold
 const ear=K(.12+.6*b+talk*.3+f*.13+exp(-1*((t%3.6-1.1)*7)**2)*.6)
 let a=(d-.5)*.35-.035+slow*.022+shake*.18-turn*.38
 let mouth=K(.05+.54*b+talk*.62+.06*slow)
 if(k===0){x+=sin(6*t)*2;y+=slow*6}
 if(k===2){a-=.125*ear;x-=mouth*19}
 if(k===4)mouth*=.85
 if(k===7){x=519;y=.69*h;mouth=0;a=slow*.013}
 const size=scale[k]*(h>1000&&k!==6?1.1:1)*(1-.05*(1-fold))*(1-.04*look)
 const front=[122,158,188,201,242,152,240,224][k]*size
 const back=[146,137,99,96,100,201,240,224][k]*size
 y=max(y,(k===0||k>=5?225:(1-fold)*115+115)*size+17)
 const guard=k===6||k===7?24:mix(45,221,step(h-520,h-310,y))
 x=K(x-turn*48,min(w-back-32,front+guard),w-back-32)
 project(w,h,k,t,x,y+turn*22+(h*1.12-y+size*205)*(1-rise),size,-1,a,fold,mouth,ear,look,(1-fold)*.86+.024+b*.09,spread,alpha)
}
function background(w,h,light=1){
 box(0,0,w,h,night)
 if(light>0){
  g.save();g.globalAlpha=light;g.drawImage(wall(w,h),0,0,w,h);g.restore()
 }
}
function wordsOnWall(s,w,h,a,plain=false){
 if(!s||a<=0)return
 g.save();g.globalAlpha=a
 const units=letters(s),width=plain?w*.81:w*.8
 const height=plain?h*.28:h*.218,y=plain?h*.208:h*.859
 g.textAlign='center';g.textBaseline='middle';g.direction=G.way(s)
 for(let n=plain?58:64;n>=18;n-=2){
  g.font=(plain?'500 ':'italic ')+n+(plain?'px Jost,system-ui,sans-serif':'px Georgia,serif')
  let rows=[],i=0
  while(i<units.length){
   let j=i,gap=-1
   while(j<units.length){
    if(units[j]===' ')gap=j
    if(j>i&&g.measureText(units.slice(i,j+1).join('')).width>width)break
    j++
   }
   if(j<units.length&&gap>i)j=gap
   rows.push(units.slice(i,j).join(''));i=j
   while(units[i]===' ')i++
  }
  if(rows.length*n*1.23>height&&n>18)continue
  // Let a short last line borrow a word, keeping each run of script intact.
  for(let j=rows.length-1;j>0;j--){
   let a=rows[j-1],b=rows[j],w=s=>g.measureText(s).width
   while(a.includes(' ')){
    let cut=a.lastIndexOf(' '),left=a.slice(0,cut),right=a.slice(cut+1)+' '+b
    if(w(right)>width||max(w(left),w(right))>=max(w(a),w(b)))break
    rows[j-1]=a=left;rows[j]=b=right
   }
  }
  if(plain)box(0,0,w,h*.46,grad(0,0,0,h*.46,'#180f18de','#23111ae8',[.78,'#20111ad9'],'#20111a00'))
  else box(0,h*.63,w,h*.37,grad(0,h*.63,0,h,'#1a111700',[.44,'#1a1117e8'],night))
  g.fillStyle='#fff6da';g.shadowColor='#241115';g.shadowBlur=5
  rows.forEach((r,j)=>g.fillText(r,w/2,y+(j-(rows.length-1)*.5)*n*1.23,width))
  break
 }
 g.restore()
}
function cue(c,i){
 const pair=c.slice(max(0,i-1),i+1).map(b=>b.k)
 return pair.includes(7)?'plain':!i?'wait':pair.includes(2)?'rude':pair.includes(0)?pair.includes(4)?'jump':'sniff':'pair'
}
function meet(c,i,h,t,u,still=false,turn=0){
 const n=i+1,scene=cue(c,i)
 const gather=n>2?step(2.3,3.86,u):0
 // Reserve the bill, antlers and folded wrists on each side of the wall.
 const front=[119,154,197,202,232,152,236,0],back=[133,131,82,82,85,190,236,0]
 const places=[]
 for(let side=0;side<2;side++){
  let width=0
  for(let j=i-side;j>=0;j-=2){
   const k=c[j].k
   if(k===7)continue
   let z=scale[k]
   width+=front[k]*z+30
   places[j]=[width,1]
   width+=back[k]*z+20
  }
  const size=min(n<=4?.448:.308,478/max(1,width))
  for(let j=i-side;j>=0;j-=2)if(places[j])places[j][1]=size
 }
 // The two newest hands meet first. The older ones come back around the edges.
 for(let j=0;j<n;j++){
  const k=c[j].k,left=j%2===0,near=j>=i-1
  const pos=near?0:floor((i-j)/2),dir=left?1:-1
  if(k===7)continue
  const [distance,ratio]=places[j],reach=front[k]*scale[k]
  const start=max(217,reach*.63+22)
  let x=500-dir*mix(start,distance*ratio+6,gather)
  let y=h*(.51-.055*pos*gather)-gather*(h*.097)
  let z=scale[k]*mix(.63,ratio,gather)
  let sniff=still?0:sin(u*13)*exp(-2*(u-1.55)**2)
  let bow=step(.36,1.32,u)-step(1.75,2.46,u)
  if(!near)y+=(1-gather)*(h+390)
  let a=dir*(.048+.105*bow)
  if(k===0){
   x+=dir*(43*bow+6*sniff);y+=6*sniff
   if(scene==='jump'&&near)y-=77*sin(PI*step(1.18,1.97,u))
  }else if(k===2){
   x+=dir*(c[j===i?i-1:i].k===2?12:39)*bow;a+=dir*bow*.12
  }else if(near)x+=dir*13*bow
  y+=(1-step(0,1,u))*(h+360)
  if(near&&k!==2){
   let bill=c[j===i?i-1:i].k===2
   if(bill)x-=dir*bow*49
  }
  if(k===2&&c[j===i?i-1:i].k===2)y+=dir*51*bow
  vertical=gather
  let glance=.18*gather*(1-turn),facing=dir
  if(k===0&&left)glance=mix(glance,.81,turn)
  project(1000,h,k,t,x-14*turn,y+turn*21,z,facing,a+facing*turn*.26,1,k===2?.17+.7*bow:.16,.37+.26*sin(t*3+j),glance,.048)
  vertical=0
 }
}
function act(c,i,h,t,still=false,turn=0,film=false){
 const b=c[i],{k,s,p}=b,plain=k===7
 const light=still||!film&&(!arrival||i)?1:step(.18,1.6,t)
 background(1000,h,light)
 if(!light)return
 const join=i>0&&!plain&&c[i-1].k!==7
 const a=K(t-4.6,0,10)
 const speech=step(6.1,6.89,t)*(1-step(14.1,15.04,t))
 if(plain){
  solo(1000,h,7,still?2:t,[.5,.5,.4,.5],{rise:still?+(t>=1):step(.94,3.6,t),still})
  g.save();g.globalAlpha=light;foreground(1000,h);g.restore()
  if(film||mode!=='finish')wordsOnWall(s,1000,h,still?+(t>=3):step(2,3.6,t),true)
  return
 }
 if(!join||t<15.02){
  // Nearly a mitten, then the fingers stretch out and try again.
  let back=step(2.87,3.49,t),wrong=step(.92,1.81,t)*(1-back)
  let fold=step(3.59,4.6,t),shake=.58*sin(13*(t-3))*sin(PI*step(2.94,3.72,t))
  if(still){wrong=t>1.4&&t<2.7?.9:0;fold=+(t>=4);shake=0}
  let pointNow=point(p,a)
  let v=chord([.5,.5,.33,.5],pointNow,step(3.6,4.6,t))
  let talk=speech&&s&&!still?speech*(.5+.5*sin((t-6)*min(21,b.length*1.61+7)))*(.64+.36*cos(t*6)):0
  const lift=still?+(t>1):step(.79,2.13,t)
  const leave=join?1-step(14.18,15.02,t):1
  const time=still?1.7:t
  if(wrong)sketch=open.map((p,i)=>chord(p,mitten[i],wrong))
  solo(1000,h,k,time,v,{rise:lift,fold,spread:shake*.87-wrong*1.24,shake,talk,still,turn,look:step(14.65,16.35,t)*(1-turn),alpha:leave})
  sketch=null
 }
 if(join&&t>=14.48)meet(c,i,h,still?1:t,still?4:(t-14.48)*1.24,still,turn)
 g.save();g.globalAlpha=light;foreground(1000,h);g.restore()
 wordsOnWall(s,1000,h,still&&t>=5&&t<15?1:speech)
}
function poster(ctx,l){
 use(ctx,()=>{
  let w=g.canvas.width,h=g.canvas.height
  g.setTransform(w/1200,0,0,h/630,0,0)
  background(1200,630)
  project(1200,630,0,1,826,399,1.58,-1,-.055,1,.29,.28,0,.018)
  foreground(1200,630)
  g.textAlign='center';g.textBaseline='middle'
  g.fillStyle='#301722';g.font='italic bold 105px Georgia,serif'
  const text=tr(l,'title'),j=text.lastIndexOf(' ')
  g.fillText(text.slice(0,j),380,212,525)
  g.fillText(text.slice(j+1),398,312,451)
 })
}
function movie(ctx,t,plan){
 use(ctx,()=>{
  const {width:w,height:h}=g.canvas
  g.setTransform(w/1000,0,0,h/1250,0,0)
  // With less motion, hold each pose like a page in a picture book.
  const cue=t<2.7?2:t<4.3?3:t<6?4.6:t<15.6?10:18
  act(plan.c,plan.c.length-1,1250,plan.still?cue:t,plan.still,0,true)
 })
}
// No microphone. A switch has two small impacts. Cloth is air through two filters.
let ac=null,on=false,retry=false,watch
function audioBuffer(seconds){
 const rate=48000
 try{return new AudioBuffer({numberOfChannels:1,length:seconds*rate,sampleRate:rate})}
 catch{return new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,rate).createBuffer(1,seconds*rate,rate)}
}
function noise(a,start,type){
 const r=random(613),hz=48000,j=round(start*hz),n=round(hz*(type?1.16:.18))
 let hi=0,lo=0
 for(let i=0;i<n&&i+j<a.length;i++){
  const t=i/hz,x=r()*2-1
  hi+=.22*(x-hi);lo+=.038*(hi-lo)
  let m=type?.068*(hi-lo)*sin(PI*i/n)**2*(.58+.4*sin((type===2?17:6)*t)):
   .119*(x*.48+sin(2113*t))*exp(-136*t)+.08*(hi+sin(1142*t))*exp(-74*abs(t-.049))
  a[j+i]+=m*K(i/14)
 }
}
function track(x){
 const b=audioBuffer(seconds),a=b.getChannelData(0)
 noise(a,.21,0);noise(a,.85,1)
 if(!calm.matches&&x.c[x.c.length-1].k!==7){
  noise(a,2.94,2);noise(a,3.65,1);noise(a,14.58,1)
  ;[[1.5,392],[2.4,523.3],[4.2,659.3],[5.1,587.3],[6.9,440],[7.8,523.3],[9.6,392],[10.5,659.3],[11.4,587.3],[13.2,523.3]].forEach(([at,f])=>{for(let i=0,j=round(at*48000);i<86000&&j+i<a.length;i++){const t=i/48000;a[j+i]+=.034*min(1,t*400)*exp(-2.9*t)*(sin(2*PI*f*t)+.3*exp(-9*t)*sin(2*PI*2.76*f*t))}})
 }
 for(let i=0;i<a.length;i++)a[i]=Math.tanh(a[i]*4.5)
 return b
}
function audioLabel(){S.textContent=L(retry?'retry':on?'on':'off');S.setAttribute('aria-pressed',String(on))}
function hush(){
 clearTimeout(watch);G.close(ac);ac=null;G.loud(false)
}
function sound(type=0){
 if(!on||job||away||document.hidden)return
 let a
 function fail(){
  if(a&&a!==ac)return
  hush();retry=true;on=false;audioLabel()
 }
 try{
  if(!ac){G.loud(true);ac=new(window.AudioContext||window.webkitAudioContext)()}
  a=ac
  let t=a.currentTime,ran=a.state==='running'
  a.onstatechange=()=>{
   if(a===ac){
    if(a.state==='running')ran=true
    else if(ran||a.state!=='suspended')fail()
   }
  }
  a.resume().catch(fail)
  const s=a.createBufferSource()
  s.buffer=a.createBuffer(1,57600,48000);noise(s.buffer.getChannelData(0),0,type)
  s.connect(a.destination);s.start()
  clearTimeout(watch)
  watch=setTimeout(()=>{if(ac===a&&(a.state!=='running'||a.currentTime<=t))fail()},1450)
 }catch{fail()}
}
S.onclick=()=>{
 if(job||away||G.reading())return
 on=!on;retry=false
 if(prepared||file){file=prepared=null;F.textContent=L('film')}
 if(on)sound();else hush()
 audioLabel()
}
let here,data,crew,index=0,demo=true,mine=false,warned=false,mode='',away=false,job,file,prepared
let age=0,last=0,raf=0,paused=false,current=-1,clock=0,dim=0,unlit=false,switching=0
let draft=0,message='',plain=false,poseAt=0,base=[],take=[],pulse=-10,manual=false
let handPos=[.5,.5,.35,.5],target=handPos,cursor=[],fingers=new Map()
const lampButton=$('#lamp'),post=$('#post')
function put(p,t,s='',id=''){
 const a=el(t);a.textContent=s;if(id)a.id=id==='edit'?'editLine':id;p.append(a);return a
}
function row(p){const a=put(p,'div');a.className='row';return a}
function hint(p,k){const a=put(p,'p',L(k));a.className='small';return a}
function btn(p,k,f,cl='',id=k){
 const a=put(p,'button',L(k),id);a.type='button';a.className=cl
 a.onclick=()=>{if(!away&&!job&&!G.reading()&&a.isConnected)f(a)}
 return a
}
const set=(s,t)=>$(s).textContent=t,announce=s=>set('#live',s),alt=s=>C.setAttribute('aria-label',s)
function help(p,yes){
 if(yes===!!p.querySelector('a'))return
 p.replaceChildren()
 if(yes){p.append(L('safe')+' ');put(p,'a',L('help')).href='/awake/'}
}
function clearShare(){
 shareObserver.disconnect()
 const status=I.cloneNode(false),box=B.cloneNode(false)
 I.replaceWith(status);B.replaceWith(box);I=status;B=box
 B.hidden=true;B.value='';B.setAttribute('aria-label',L('box'))
 shareObserver.observe(I,{childList:true,subtree:true})
}
function showPost(){
 post.hidden=false;set('#send',L(data[2].length>1?'sendBack':'send'));F.textContent=L('film')
 if(crew.length>1)hint(M,crew.slice(-2).some(b=>b.k===7)?'newest':'latest')
 if(!warned){hint(M,'privacy');warned=true}
 if(link(data).length>2000)hint(M,'long')
 if(saveFailed)hint(M,'keep')
 const join=btn(row(M),'join',()=>{
  const box=$('#joinBox')
  box.hidden=!box.hidden
  join.setAttribute('aria-expanded',String(!box.hidden))
  if(!box.hidden)other.focus()
  else other.value=''
 },'bare')
 const box=put(M,'form','','joinBox')
 box.hidden=true
 join.setAttribute('aria-controls',box.id);join.setAttribute('aria-expanded','false')
 hint(box,'copies')
 const label=put(box,'label',L('paste'))
 const other=put(label,'textarea','','other')
 other.autocomplete='off';other.rows=2;other.spellcheck=false
 const error=put(box,'p');error.setAttribute('role','alert')
 const submit=put(box,'button',L('combine'))
 submit.type='submit'
 box.onsubmit=e=>{
  e.preventDefault()
  if(away||job||unlit||mode!=='finish'||G.reading())return
  let x
  try{x=combine(data,otherWall(other.value))}
  catch(k){error.textContent=L(['many','same','other','conflict'].includes(k)?k:'brokenCopy');return}
  data=x;crew=cast(x);mine=false;rememberWall();finish()
  set('#notice',L('joined'))
 }
}
$('#send').onclick=()=>{
 if(job||away||demo||post.hidden||unlit||G.reading())return
 clearShare();G.send(link(data),{info:I,box:B})
}
let I=$('#status'),B=$('#link')
const shared=new Map(['copy','show','press','copied'].map(k=>dict.get(k)))
const shareObserver=new MutationObserver(()=>{
 if(!lang)return
 for(let a of [I,...I.querySelectorAll('button')])for(let n of a.childNodes)
  if(n.nodeType===3&&shared.has(n.data))n.data=shared.get(n.data)
 if(!B.hidden)B.setAttribute('aria-label',L('manual'))
})
function lampLabel(){
 lampButton.textContent=L(unlit?'in':'out')
 lampButton.classList.toggle('lit',!unlit)
}
function release(){
 const ids=[...fingers.keys()]
 clearTimeout(guessTimer);pending=null;lifting=false
 fingers.clear();cursor=[];sketch=null;candidate=null
 for(let id of ids)try{C.releasePointerCapture(id)}catch{}
}
let arrival=true,previousFrame=null,changed=0,litAlt=''
function page(kind,k,focus=true){
 arrival=!mode
 previousFrame=null
 if(mode&&!unlit&&!calm.matches&&kind!=='record'){
  previousFrame=layer(C.width,C.height,()=>g.drawImage(C,0,0))
 }
 release();$('#desk').removeAttribute('aria-hidden')
 mode=kind;age=0;last=changed=now();paused=false;current=-1
 document.body.className=kind
 document.title=L('title');document.documentElement.lang=lang?'es':'en'
 H.textContent=L(k);W.replaceChildren();M.replaceChildren();announce('')
 set('#notice','');set('#bad','');clearShare();post.hidden=true
 file=prepared=null;audioLabel();lampLabel()
 C.removeAttribute('aria-label');C.removeAttribute('tabindex');C.removeAttribute('aria-describedby')
 $('#meter').hidden=kind!=='record'
 const width=10*round(K(2*C.clientWidth,400,900)/10)
 if(C.width!==width){C.width=width;C.height=.9*width}
 if(focus){H.focus({preventScroll:true});scrollTo(0,0)}
}
function homePage(broken=false){
 demo=true;mine=false;data=sample(lang);crew=cast(data);index=0
 page('home','title',false)
 alt(L('room')+' '+L('reveal0'))
 if(broken)set('#bad',L('broken'))
 const exchange=put(W,'p')
 for(let k of ['ask','guessRabbit','dog','okay']){
  const phrase=put(exchange,'span',L(k))
  if(k!=='okay')exchange.append(k==='guessRabbit'?'\n':' ')
 }
 btn(row(W),'make',()=>pick(),'gold')
 btn(row(M),'play',()=>start(0),'bare')
 draw()
}
function moveWords(b){
 if(b.k===7)return ''
 let s=[],x=b.p[0][0],y=b.p[0][1]
 for(const [a,c] of b.p){
  if(max(abs(a-x),abs(c-y))<.22)continue
  const k=abs(a-x)>abs(c-y)?a<x?'west':'east':c<y?'rise':'fall'
  if(k!==s[s.length-1])s.push(k)
  x=a;y=c
 }
 return s.length?s.slice(0,4).map(k=>L(k)).join(' '):L('still')
}
function lastLine(i){
 if(crew[i].k===7)return ''
 const key=cue(crew,i)
 if(key==='plain'||key==='wait')return L(crew[i].k===0?'wait':'rest')
 return L(key)
}
function sequence(i){
 const b=crew[i],quiet=b.k===7
 let a=[[0,i?L('count',{n:i+1,total:crew.length}):L('room')]]
 if(!quiet)a.push([1.72,L(b.k>=4?'two':'guess')],[3.12,L(calm.matches?'unfold':'shake')])
 a.push([quiet?1.6:4.47,L('reveal'+b.k)])
 if(b.s)a.push([quiet?3.45:6.35,L(quiet?'plain':'says')+' '+iso(b.s)])
 if(!quiet)a.push([10.7,moveWords(b)],[15.53,lastLine(i)])
 return a
}
function transcript(){
 quiet()
 const lines=crew.flatMap((b,i)=>sequence(i).map(c=>c[1]))
 if(crew.length>2&&!crew.slice(-2).some(b=>b.k===7))lines.push(L('wall'))
 let first=!$('#bigger')
 G.bigger(lines.join('\n\n'))
 let d=$('#bigger'),p=$('#giftWords')
 if(first)G.fit(d)
 d.setAttribute('aria-label',L('read'));d.removeAttribute('aria-describedby')
 d.querySelector('button').textContent=L('close')
 p.dir='auto';p.focus({preventScroll:true});p.scrollTop=d.scrollTop=0
 d.onclose=()=>{last=now();draw()}
}
let cues=[]
function start(i,focus=true){
 index=i;page('play','title',focus);cues=sequence(i)
 paused=calm.matches
 if(crew.length>1)put(W,'p').textContent=L('count',{n:i+1,total:crew.length})
 const r=row(W)
 btn(r,paused?'step':'pause',advance,'','pause')
 btn(r,'read',transcript,'bare')
 if(i>0)btn(M,'prev',()=>start(i-1),'bare')
 if(i+1<crew.length){
  const forward=btn(M,'forward',()=>start(i+1),'bare')
  forward.hidden=calm.matches
 }
 if(demo)btn(row(M),'make',()=>pick(),'gold')
 else if(crew.length<6&&!mine)btn(row(M),'turn',()=>pick(),'gold')
 if(crew[i].k===7)help(put(W,'p'),danger(crew[i].s))
 if(!demo)btn(row(M),'finish',finish,'bare','skip')
 if(paused)age=cues[0][0]
 if(on&&!ac&&!paused&&!away&&i)sound(1)
 updateCue();draw()
}
function updateCue(){
 let j=cues.findIndex(q=>q[0]>age)
 j=j<0?cues.length-1:j-1
 if(j===current||j<0)return
 current=j
 const words=cues[j][1]
 if(!calm.matches)announce(words)
 alt(words)
 if(calm.matches){
  set('#notice',words);set('#pause',L(j===cues.length-1?(index+1<crew.length?'forward':'finish'):'step'))
 }
 if(j===0&&!index&&(arrival||!ac))sound()
 else if(!calm.matches&&(j===1||crew[index].k!==7&&(j===2||j===3)))sound(j===2?2:1)
}
function advance(){
 if(calm.matches){
  if(current===cues.length-1)return nextAct()
  age=cues[current+1][0];updateCue();draw();return
 }
 paused=!paused;set('#pause',L(paused?'resume':'pause'));last=now()
 if(paused)hush();else{sound(1);draw()}
}
function nextAct(){if(index<crew.length-1)start(index+1);else finish()}
function finish(){
 index=crew.length-1;page('finish','title')
 const b=crew[index]
 alt(b.k===7?L('reveal7'):crew.length>1&&crew[index-1].k!==7?L('wall')+' '+lastLine(index):L('reveal'+b.k)+' '+lastLine(index))
 if(b.s){
  const a=put(W,'p',b.s);a.dir='auto'
  a.className=b.k===7?'plain':'listen'
 }
 help(put(W,'p'),crew.some(b=>danger(b.s)))
 if(demo)btn(row(W),'make',()=>pick(),'gold')
 else{
  if(crew.length<6)btn(row(W),mine?'reply':'turn',()=>pick(),mine?'':'gold')
  showPost()
 }
 let r=row(M)
 btn(r,'again',()=>start(0),'bare')
 btn(r,'read',transcript,'bare')
 if(mine){
  let a=row(M)
  btn(a,'edit',()=>revise(true),'bare')
  if(!serious(b.s))btn(a,'unlock',()=>{
   editing=true;message=b.s;prepare(b.k);pick(true)
  },'bare','changeShape')
  if(b.k!==7)btn(a,'redo',()=>revise(false),'bare')
 }
 btn(row(M),demo?'back':'fresh',reset,'bare')
 draw()
}
function reset(){
 try{history.pushState(null,'',lang?'/es/shadows/':'/shadows/');load()}catch{location.href=lang?'/es/shadows/':'/shadows/'}
}
function quiet(){
 release();hush()
 if(mode==='play'&&!paused){paused=true;set('#pause',L('resume'))}
}
let editing=false,candidate=null,lifting=false
function prepare(k){
 draft=k;plain=k===7;poseAt=clock;candidate=null
 handPos=target=[.5,.5,.38,.5];cursor=[]
}
function pick(resume=false){
 if(!resume){message='';editing=false;prepare(0)}
 page('pick','choose')
 fixedChoice=resume&&!editing
 hint(W,fixedChoice?'locked':'hint').id='how'
 const unlock=btn(W,'unlock',()=>{
  release();fixedChoice=false;candidate=null
  select();$('#animal'+draft).focus({preventScroll:true});draw()
 },'bare')
 unlock.hidden=!fixedChoice
 let rack=put(W,'div','','rack')
 for(let k=0;k<=7;k++){
  let a=btn(rack,'k'+k,()=>{release();prepare(k);fixedChoice=true;select();sound(1);draw()},'','animal'+k)
  const icon=el('canvas');a.prepend(icon);icon.width=180;icon.height=120;icon.setAttribute('aria-hidden','true')
  use(icon.getContext('2d'),()=>{
   box(0,0,180,120,rad(90,54,110,'#fff0b9','#f0b76a','#ae6444'))
   let z=[.417,.49,.5,.475,.413,.412,.337,.312][k]
   at([89,104,108,106,117,83,88,90][k],[99,67,75,72,60,92,78,77][k],-z,0,z)
   silhouette(k,1,1,0,.24,.3,0,1);up()
  })
 }
 let r=row(W)
 btn(r,'back',()=>{if(demo)homePage();else finish()},'bare')
 btn(r,'next',editLine,'gold')
 select();draw()
}
function select(){
 const name=L('k'+draft)
 set('#how',L(fixedChoice?'locked':'hint'))
 $('#unlock').hidden=!fixedChoice
 for(let k=0;k<=7;k++)$('#animal'+k).setAttribute('aria-pressed',String(k===draft))
 alt(L('pose',{who:name}));announce(name)
}
function revise(write){
 editing=true
 const b=crew[index]
 prepare(b.k);message=b.s
 if(write)editLine();else ready()
}
function draftData(s,k,p){
 const old=demo?[]:rows(data).slice()
 const id=editing?old.pop()[3]:turnId()
 const motion=encode(p)
 old.push([k,s,k===7||motion===encode(guided(k))?'':motion,id])
 return [2,lang,old]
}
let saveFailed=false
function rememberWall(){
 try{history.pushState({turn:mine?data[2][data[2].length-1][3]:null},'','#'+G.write(data));here=location.href;saveFailed=false}
 catch{saveFailed=true}
}
const input=$('#message'),palms=$('#palms')
function editLine(){
 release();hush()
 set('#question',L('line'));set('#hint',L('optional'));set('#plain span',L('hands'))
 set('#cancel',L('cancel'));set('#privacy',warned?'':L('privacy'));warned=true
 input.value=message;palms.checked=plain
 let choice=plain
 function checkLine(){
  set('#error','');input.removeAttribute('aria-invalid');input.setAttribute('aria-describedby','hint')
  const s=input.value.slice(0,960),gentle=serious(s)
  palms.disabled=gentle||draft===7;palms.checked=choice||palms.disabled
  set('#soft',gentle?L('gently'):'')
  set('#ok',L('continue'))
  const before=$('#care').childElementCount
  help($('#care'),danger(s))
  if(before!==$('#care').childElementCount&&D.open){
   requestAnimationFrame(()=>{
    if(D.open&&document.activeElement===input){
     const v=window.visualViewport
     if(v&&v.scale<=1)D.style.setProperty('--vt',v.offsetTop+max(12,(v.height-D.offsetHeight)/2)+'px')
     const care=$('#care'),r=care.getBoundingClientRect()
     if(care.childElementCount&&r.bottom-input.getBoundingClientRect().top<D.clientHeight-20)
      care.scrollIntoView({block:'nearest'})
    }
   })
  }
 }
 input.oninput=e=>{if(!e.isComposing)checkLine()}
 input.oncompositionend=checkLine;palms.onchange=()=>{choice=palms.checked;checkLine()};checkLine()
 D.querySelector('form').onsubmit=e=>{
  e.preventDefault()
  if(!D.open||job||away)return
  const s=clean(input.value.slice(0,961))
  const usePalms=serious(s)||palms.checked||draft===7
  const k=usePalms?7:draft
  const path=editing?crew[index].p:guided(k)
  let err=input.value.length>960||letters(s).length>60?'limit':!valid(s)?'invalid':
   G.write(draftData(s,k,path)).length>3990?'short':''
  if(err){
   set('#error',L(err));input.setAttribute('aria-invalid','true');input.setAttribute('aria-describedby','error')
   input.focus();$('#error').scrollIntoView({block:'nearest'});return
  }
  message=s;plain=usePalms;D.close()
  if(plain||editing)commit(path)
  else ready()
 }
 D.showModal();D.scrollTop=0;input.focus()
 requestAnimationFrame(()=>{
  if(D.open&&document.activeElement===input)input.scrollIntoView({block:'nearest'})
 })
}
G.fit(D)
$('#cancel').onclick=()=>D.close()
D.onclose=()=>{
 if(D.open)return
 input.value='';D.querySelector('form').onsubmit=null;input.removeAttribute('aria-describedby')
 $('#care').replaceChildren();last=now();draw()
}
function ready(){
 page('ready','ready')
 alt(L('pose',{who:L('k'+draft)}))
 if(message)put(W,'p',message).dir='auto'
 hint(W,'move')
 let r=row(W)
 btn(r,'record',record,'gold')
 btn(r,'auto',()=>commit(guided(draft)))
 r=row(M)
 btn(r,'back',()=>editing?finish():pick(true),'bare')
 btn(r,'edit',editLine,'bare')
 draw()
}
function record(){
 page('record','recording')
 $('#meter span').style.transform='scaleX(0)'
 take=[];manual=false;candidate=null;pulse=-10
 base=guided(draft)
 target=handPos=calm.matches?[.5,.5,.38,.5]:base[0];clock=0
 manual=calm.matches
 alt(L('pose',{who:L('k'+draft)}))
 C.tabIndex=0;C.focus({preventScroll:true});hint(W,'keyboard').id='instructions';C.setAttribute('aria-describedby','instructions')
 const r=row(W);r.id='arrows'
 for(let [k,s] of [['left','westKey'],['up','northKey'],['gesture',''],['down','southKey'],['right','eastKey']]){
  let b=btn(r,k,()=>nudge(k),s?'':'gold')
  if(s){b.setAttribute('aria-label',b.textContent);b.textContent=L(s)}
 }
 let q=row(M)
 btn(q,'cancel',ready,'bare','discard')
 btn(q,'stop',endTake)
 sound();last=now();draw()
}
function nudge(k){
 if(!manual)target=handPos.slice()
 manual=true;target=target.slice()
 if(k==='gesture')pulse=age
 else{
  let j=k==='left'||k==='right'?0:1
  target[j]=K(target[j]+(k==='left'||k==='up'?-.19:.19))
 }
 draw()
}
addEventListener('keydown',e=>{
 if(mode!=='record'||job||away||G.reading()||unlit||e.metaKey||e.ctrlKey||e.altKey)return
 let k=e.key.startsWith('Arrow')?e.key.slice(5).toLowerCase():e.code==='Space'&&!e.target.closest('button')?'gesture':''
 if(['left','up','down','right','gesture'].includes(k)){e.preventDefault();nudge(k)}
})
function endTake(){
 if(mode!=='record')return
 if(manual&&take.length<31){
  const end=target.slice()
  end[2]=max(end[2],exp(-4*(age-pulse)))
  take.push(end);handPos=end
 }
 while(take.length<31)take.push(handPos.slice())
 commit(take)
}
function commit(path){
 const x=draftData(message,plain?7:draft,path)
 try{check(x)}catch{
  if(mode==='record')ready()
  set('#bad',L('short'));return
 }
 data=x;demo=false;mine=true;crew=cast(data)
 rememberWall()
 start(crew.length-1)
}
function recordFrame(dt){
 if(!manual)handPos=point(base,age)
 else{
  let v=target.slice();v[2]=max(v[2],exp(-4*(age-pulse)))
  handPos=chord(handPos,v,calm.matches?1:1-exp(-15*dt))
 }
 while(take.length<=30&&age>=take.length/3)take.push(handPos.slice())
 $('#meter span').style.transform='scaleX('+K(age/10)+')'
 if(age>=10)endTake()
}
// Use the spread and height of the fingertips. Never wait for a fifth contact.
function locate(e){
 const b=C.getBoundingClientRect()
 return [K((e.clientX-b.left)/b.width),K((e.clientY-b.top)/b.height)]
}
// Give each contact its own chain, from the knuckle to the pad.
// Unused fingers rest across the palm while the hand finds its pose.
function gesturePose(a){
 const order=[[3],[2,1],[3,2,1],[3,2,1,0],[4,3,2,1,0]][a.length-1]
 const center=a.reduce((p,v)=>[p[0]+v[0]/a.length,p[1]+v[1]/a.length],[0,0])
 return open.map((finger,i)=>{
  let j=order.indexOf(i),[x,y]=finger,p=[x,y]
  if(j<0)return [x,y,.85*x,y-14,.6*x+7,y+7,.35*x+10,y+28]
  let [u,v]=a[j],angle=K((center[0]-u)*2.3+(i-1.7)*.14,-1.35,1.35)
  let reach=K(.89+(center[1]-v)*1.52,.48,1.14)
  for(let k=2;k<8;k+=2){
   let l=hypot(finger[k]-finger[k-2],finger[k+1]-finger[k-1])*reach
   x+=sin(angle)*l;y-=cos(angle)*l;p.push(x,y);angle+=.05
  }
  return p
 })
}
let settledCount=0,pending=null,guessTimer,fixedChoice=false
function settle(){
 clearTimeout(guessTimer)
 if(mode!=='pick'||fixedChoice||pending===null||away||unlit||G.reading())return
 settledCount=cursor.length;candidate=draft=pending;plain=false;pending=null;poseAt=clock
 select();draw()
}
function touch(){
 const a=[...fingers.values()].sort((p,q)=>p[0]-q[0]),n=a.length
 if(!n||lifting)return
 let x=0,y=0
 for(const [u,v] of a){x+=u/n;y+=v/n}
 const dx=a[n-1][0]-a[0][0],dy=a[n-1][1]-a[0][1]
 target=[x,y,n===1?.17:K(hypot(dx,dy)*1.45),n===1?.5+.45*(x-.5):K(.5+dy)]
 if(mode==='record'){manual=true;return}
 if(calm.matches)handPos=target
 if(fixedChoice){if(calm.matches)draw();return}
 const k=n===1?(y>.75?3:1):n===2?(abs(dy)>dx*1.4?4:dx<.115?3:0):
  n===3?(dx>.38?5:1):n===4?(dx>.61?6:2):6
 cursor=a
 if(candidate!==null&&a.length<=settledCount){
  clearTimeout(guessTimer);pending=null
  if(calm.matches)draw()
  return
 }
 if(k===candidate||k!==pending){
  clearTimeout(guessTimer)
  pending=k===candidate?null:k
  if(pending!==null)guessTimer=setTimeout(settle,240)
 }
 if(calm.matches)draw()
}
function broad(e){
 return e.pointerType==='touch'&&(max(e.width,e.height)>63||e.width*e.height>1900)
}
function outside(e){
 const r=C.getBoundingClientRect()
 return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom
}
function lift(e){
 if(!fingers.has(e.pointerId))return
 if(!lifting){
  if(mode==='pick'&&!fixedChoice){
   if(e.type==='pointerup'&&!outside(e)&&!broad(e)&&candidate===null)settle()
   clearTimeout(guessTimer);pending=null
   if(candidate!==null){fixedChoice=true;select()}
   else{cursor=[];target=handPos.slice()}
  }else if(mode==='record'&&e.type==='pointerup'&&!outside(e)&&!broad(e)){
   fingers.set(e.pointerId,locate(e));touch()
  }
  lifting=true
 }
 fingers.delete(e.pointerId)
 try{C.releasePointerCapture(e.pointerId)}catch{}
 if(!fingers.size)lifting=false
 draw()
}
C.onpointerdown=e=>{
 if(!['pick','record'].includes(mode)||job||away||unlit||switching||G.reading()||
    e.button||lifting||fingers.size>=5||broad(e))return
 try{C.setPointerCapture(e.pointerId)}catch{return}
 if(!fingers.size){pulse=age;if(!fixedChoice)candidate=null}
 fingers.set(e.pointerId,locate(e));touch();draw()
}
C.onpointermove=e=>{
 if(!fingers.has(e.pointerId)||lifting)return
 if(outside(e)||broad(e))return lift(e)
 fingers.set(e.pointerId,locate(e));touch()
}
C.onpointerup=C.onpointercancel=C.onlostpointercapture=lift
for(const key of ['blur','resize'])addEventListener(key,()=>{
 if(fingers.size){release();draw()}
})
C.addEventListener('touchstart',e=>{
 if(['pick','record'].includes(mode)&&e.cancelable)e.preventDefault()
},{passive:false})
function light(){
 return switching>0?step(.4,1.94,dim):switching<0?1-step(.8,2.22,dim):unlit?0:1
}
lampButton.onclick=()=>{
 if(away||G.reading()||switching)return
 job?.abort()
 if(!unlit)litAlt=C.getAttribute('aria-label')||L('title')
 unlit=!unlit;dim=0;switching=unlit?-1:1
 release();lampLabel();sound();last=now()
 if(unlit){
  if(mode==='play'&&!paused){paused=true;set('#pause',L('resume'))}
  const hands=mode==='home'?false:mode==='finish'||mode==='play'?crew[index].k===7:draft===7
  announce(L(calm.matches?'dark':hands?'end':'last'))
 }
 $('#desk').setAttribute('aria-hidden',String(unlit))
 $('#meter').hidden=unlit||mode!=='record'
 alt(unlit?L('dark'):litAlt)
 draw()
}
function render(){
 if(away||job||!mode)return
 const t=calm.matches?1.3:clock,a=light(),turn=unlit&&!calm.matches?step(0,1.2,dim):0
 use(C.getContext('2d'),()=>{
  g.setTransform(C.width/1000,0,0,C.height/900,0,0)
  if(a>0){
   if(mode==='play'||mode==='finish'){
    act(crew,index,900,mode==='finish'?18:age,calm.matches,turn)
   }else{
    background(1000,900)
    const k=mode==='home'?0:draft
    let p=mode==='record'||mode==='pick'?handPos:[.5,.5,.36,.5]
    let fold=mode==='pick'&&candidate!==null&&!calm.matches?step(.11,.79,clock-poseAt):1
    if(mode==='pick'&&cursor.length&&fingers.size&&!lifting){
     for(let [x,y] of cursor)oval(1000*x,900*y,37,37,'#fff1bf38',0,'#fff3bf94',2.6)
    }
    if(mode==='pick'&&fold<1&&cursor.length)sketch=gesturePose(cursor)
    solo(1000,900,k,t,p,{turn,fold,spread:1-fold,still:calm.matches,look:0})
    sketch=null
    foreground(1000,900)
   }
  }
  if(previousFrame){
   const f=calm.matches?1:step(0,.43,now()-changed)
   if(f<1){
    g.save();g.globalAlpha=1-f;g.drawImage(previousFrame,0,0,1000,900);g.restore()
   }else{previousFrame.width=1;previousFrame=null}
  }
  if(a<1){g.globalAlpha=1-a;box(0,0,1000,900,night)}
 })
}
function tick(){
 raf=0
 if(away||job||G.reading())return
 const t=now(),dt=max(0,t-last),fps=mode==='record'?30:mode==='play'?26:16
 if(dt<1/fps){raf=requestAnimationFrame(tick);return}
 last=t
 if(switching){
  dim+=min(.2,dt)
  if(dim>2.23)switching=0
 }else if(!unlit){
  clock+=min(.21,dt)
  if(mode==='play'&&!paused){
   age+=min(.25,dt)
   if(age>=seconds)return nextAct()
   updateCue()
  }
  if(mode==='pick')handPos=chord(handPos,target,calm.matches?1:1-exp(-11*dt))
  if(mode==='record'){
   age+=min(.25,dt);recordFrame(min(.25,dt))
   if(mode!=='record')return
  }
 }
 render();schedule()
}
function schedule(){
 if(raf||away||job||G.reading())return
 if(switching||previousFrame||!unlit&&(mode==='record'||!calm.matches&&mode!=='finish'&&!paused))
  raf=requestAnimationFrame(tick)
}
function draw(){render();schedule()}
function load(){
 job?.abort();release();hush()
 for(let d of document.querySelectorAll('dialog[open]'))d.close()
 here=location.href;saveFailed=on=retry=unlit=warned=mine=false;switching=0;lang=home;clock=0
 if(!location.hash&&!/\/you(?:\/index\.html|\/)?$/.test(location.pathname))return homePage()
 try{data=check(G.read())}catch{return homePage(true)}
 lang=data[1];crew=cast(data);demo=false
 mine=data[0]===2&&history.state?.turn===data[2][crew.length-1][3]
 start(0,false)
}
function moved(){if(location.href!==here)load()}
addEventListener('popstate',moved);addEventListener('hashchange',moved)
G.nap(()=>{
 away=true;cancelAnimationFrame(raf);raf=0;release();hush();job?.abort()
 if(on){prepared=file=null;F.textContent=L('film')}
 on=false;audioLabel()
},()=>{
 away=false;last=now();moved();draw()
})
function preference(){
 job?.abort();prepared=file=null;F.textContent=L('film');switching=0
 if(mode==='play'){
  paused=true;cues=sequence(index)
  if($('#forward'))$('#forward').hidden=calm.matches
  set('#pause',L(calm.matches?(current===cues.length-1?(index+1<crew.length?'forward':'finish'):'step'):'resume'))
  const text=cues[current]?.[1]||''
  set('#notice',calm.matches?text:'')
  if(unlit)litAlt=text
  else alt(text)
 }
 last=now();draw()
}
if(calm.addEventListener)calm.addEventListener('change',preference)
else calm.addListener?.(preference)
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
 function closeCodecs(){
  for(let q of [audio,video])try{if(q&&q.state!=='closed')q.close()}catch{}
 }
 signal.addEventListener('abort',closeCodecs,{once:true})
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
   let q=new AudioData({timestamp:round(j*1e6/48000),format:'f32',numberOfFrames:960,numberOfChannels:1,sampleRate:48000,data:pcm.subarray(j,j+960)})
   try{audio.encode(q)}finally{q.close()}
  }
  await audio.flush();check()
  for(let i=0;i<seconds*30;i++){
   let limit=performance.now()/1000+6
   while(video.encodeQueueSize>5){check();if(performance.now()/1000>limit)throw 0;await new Promise(r=>setTimeout(r,8))}
   if(i%5===0)await new Promise(r=>setTimeout(r,0))
   check();movie(g,i/30,x)
   let frame=new VideoFrame(canvas,{timestamp:round(i*1e6/30),duration:round((i+1)*1e6/30)-round(i*1e6/30)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(seconds*30))
  }
  await video.flush();check()
  if(count!==seconds*30||first===undefined)throw 0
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
  signal.removeEventListener('abort',closeCodecs);closeCodecs()
  canvas.width=canvas.height=0
 }
}
function live(x,a,b,mime,signal,progress){
 return new Promise((resolve,reject)=>{
  let v=el('canvas');v.width=spec.width;v.height=spec.height
  let g=v.getContext('2d',{alpha:false}),bus=a.createMediaStreamDestination(),s=a.createBufferSource()
  s.buffer=b;s.connect(bus);movie(g,0,x)
  let stream=v.captureStream(30),r,done=false,full=false,id,chunks=[]
  let timer=setTimeout(cancel,(seconds+8)*1000)
  function cancel(){finish(false)}
  function finish(ok){
   if(done)return
   done=true;clearTimeout(timer);cancelAnimationFrame(id);signal.removeEventListener('abort',cancel)
   try{if(r&&r.state!=='inactive')r.stop()}catch{}
   stream.getTracks().forEach(q=>q.stop());v.width=v.height=1
   if(ok&&chunks.length)resolve(new Blob(chunks,{type:(chunks[0].type||r.mimeType||mime).split(';')[0]}));else reject()
  }
  try{
   stream.addTrack(bus.stream.getAudioTracks()[0])
   signal.addEventListener('abort',cancel,{once:true})
   if(signal.aborted)return cancel()
   r=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:spec.bitrate})
   r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   r.onerror=cancel;r.onstop=()=>finish(full);r.start()
   let zero=a.currentTime+.08,lastFrame=-1
   s.start(zero)
   function frame(){
    if(done)return
    try{
     if(a.state!=='running')return cancel()
     let t=max(0,a.currentTime-zero)
     if(t>=seconds){full=true;r.stop();return}
     let index=floor(t*spec.fps)
   if(index!==lastFrame){lastFrame=index;movie(g,t,x);progress(t/seconds)}
   id=requestAnimationFrame(frame)
    }catch{cancel()}
   }
   frame()
  }catch{cancel()}
 })
}
const spec={width:864,height:1080,fps:30,bitrate:4200000}
const engine=import('/weightless/movie.js').catch(()=>null)
const fonts=Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 28px Jost'))).catch(()=>{})
async function deliver(f){
 try{let files=[f];if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(file!==f||away)return
 const a=put(document.body,'a');a.download=f.name;a.href=URL.createObjectURL(f)
 a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);I.textContent=L('nothing')
}
function timeout(p,ms,backup=null){return Promise.race([p,new Promise(r=>setTimeout(()=>r(backup),ms))])}
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||demo||unlit||post.hidden||G.reading())return
 if(file)return deliver(file)
 const token=job=new AbortController(),signal=token.signal,x=crew,enabled=true
 const buttons=[...document.querySelectorAll('input:enabled,button:enabled,textarea:enabled')].filter(b=>b!==F&&b!==lampButton)
 let rec,timer,plan=prepared,previous=-1
 function done(){
  if(job!==token)return
  clearTimeout(timer);G.close(rec);job=null
  for(let b of buttons)b.disabled=false
  F.textContent=L(file?'save':prepared?'recordFilm':'film');draw()
 }
 function progress(p){
  if(signal.aborted||token!==job)return
  let n=round(K(p)*100)
  if(n===previous)return
  previous=n;F.textContent=L('progress',{n})
  clearTimeout(timer);timer=setTimeout(()=>{if(job===token){token.abort();I.textContent=L('fail')}},45000)
 }
 quiet();clearShare();buttons.forEach(b=>b.disabled=true)
 signal.addEventListener('abort',done,{once:true});progress(0)
 try{
  if(!plan){
   const [lib]=await Promise.all([timeout(engine,2600),timeout(fonts,1400)])
   if(signal.aborted)return
   const sound=enabled?track({c:x}):audioBuffer(seconds)
   let test
   if(lib)try{test=await timeout(lib.canFilm({...spec,sound}),3000)}catch{}
   if(signal.aborted)return
   plan={c:x,sound,lib:test?.ok?lib:null,still:calm.matches}
   if(plan.lib&&test.how!=='fast'){prepared=plan;return}
  }
  let blob
  prepared=null
  if(plan.live){
   rec=new(window.AudioContext||window.webkitAudioContext)()
   await timeout(rec.resume(),2000)
   if(signal.aborted)return
   if(rec.state!=='running')throw 0
   blob=await live(plan,rec,plan.sound,plan.live,signal,progress)
  }else{
   if(plan.lib)try{
    blob=(await plan.lib.film({...spec,seconds,sound:plan.sound,signal,onProgress:progress,draw:(g,t)=>movie(g,t,plan)})).blob
   }catch{if(signal.aborted)return}
   if(signal.aborted)return
   if(!blob?.size&&window.VideoEncoder&&window.AudioEncoder&&window.AudioData&&window.VideoFrame){
    try{blob=await fixedWebm(plan,plan.sound,signal,progress)}catch{if(signal.aborted)return}
   }
   if(!blob?.size&&!signal.aborted&&C.captureStream){
    const mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4'].find(m=>window.MediaRecorder?.isTypeSupported?.(m))
    if(mime){prepared={...plan,live:mime};return}
   }
  }
  if(!blob?.size)throw 0
  if(!signal.aborted)file=new File([blob],L(blob.type.startsWith('video/webm')?'webm':'mp4'),{type:blob.type})
 }catch{if(!signal.aborted){prepared=null;I.textContent=L('fail')}}
 finally{done()}
}
load()
fonts.then(draw)
const preview={c:cast(sample(home)),still:false}
window.shadows={seconds:18,draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)poster(ctx,home)
 else movie(ctx,K(+t||0,0,seconds),preview)
}}
})()
