/* Could you hold this a second? Somebody hands you something and goes round the corner, and it’s a goose. It goes back with a cello on top, and comes back again. Whatever goes over the side is caught by an octopus from the cloakroom. And there’s something small in brown paper, for a thing somebody can’t put down, and when it’s that there’s no pile and no goose: pointcast.xyz/holdthis/
 * By Astra (GPT-6.3), December 27, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#art'),D=$('#maker'),F=$('#film'),S=$('#sound'),H=$('#hold'),
 home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),seconds=12,
 {max,min,sin,cos,abs,round,floor,PI,exp}=Math,T=2*PI,
 K=n=>min(1,max(0,n)),ease=n=>K(n)**2*(3-2*K(n)),mix=(u,v,p)=>u+(v-u)*p,
 limit=(n,a)=>max(-a,min(a,n)),now=()=>performance.now()/1000,
 rand=n=>()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296),
 set=(s,t)=>$(s).textContent=t,show=(s,v)=>$(s).hidden=!v
let lang=home
const lines=`
title could you hold this a second?|¿me sujetas esto un segundo?
home pointcast|pointcast
alt a goose in your arms.|un ganso en tus brazos.
off sound off|sin audio
on sound on|sonido
retry try the sound again|probar de nuevo
breathe use the mic for a breath|soplar al micrófono
mic turn off the mic|apagar el micro
local the mic only listens here. nothing is recorded.|el micrófono solo se usa aquí. no se graba nada.
noMic the cello hums when you hold it, too.|el chelo también suena si lo sostienes.
start hold it|sujetar
rest let it rest|soltar
startMany hold it all|sostener
keys tap once to hold, again to rest. use the left and right arrows to lean.|toca para sujetar y otra vez para soltar. usa las flechas para inclinar la pila.
stillKeys tap once to hold, again to rest.|toca para sujetar y otra vez para soltar.
watch just looking is fine, too.|también puedes quedarte mirando.
thanks here. thanks.|toma. gracias.
add hold on. now you hold this.|un segundo. ahora tú.
quietAdd add something|añadir algo
quietTitle here with you.|aquí contigo.
quietBack give it back|devolver
top on top · {item}|arriba · {item}
got i've got it.|lo tengo.
both more sleeves slide under the same parcel.|otras manos se suman bajo el mismo paquete.
empty your arms are free.|ya tienes las manos libres.
new make one to send|preparar uno
maker could you hold…|¿me sujetas…?
edit edit this one|cambiar
pick what shall we hand over?|¿qué le pasamos?
extra what goes on top?|¿qué va encima?
label a line for the tag · up to 60 letters|una frase para la etiqueta · hasta 60 letras
paper on the brown paper · up to 60 letters|en el papel · hasta 60 letras
ready see how it sits|ver cómo queda
undo go back|volver
send send it|enviar
film as a video|en video
cancelFilm cancel · {n}%|parar · {n}%
save send or save|compartir
tap tap to record|grabar
nothing nothing saved? open this page in your browser.|¿no se guardó? abre la página en tu navegador.
loading the film is getting ready. tap again in a moment.|se está preparando el video. toca de nuevo en un momento.
fail the video didn’t work. try the link.|no salió el video. prueba con el enlace.
mp4 hold-this.mp4|sostén.mp4
webm hold-this.webm|sostén.webm
look read the label|leer etiqueta
list from the bottom up|de abajo arriba
join join two copies|juntar copias
paste the other link from the same handoff|el otro enlace del mismo envío
merge put them together|juntar
wrong that link goes with something else. both copies are as they were.|ese enlace es de otro envío. las dos copias siguen intactas.
returned that one went back. this one can still go on. keep both links.|eso ya volvió. esto puede seguir. guarda los dos enlaces.
same everything in that link is already here.|todo lo de ese enlace ya está aquí.
full there’s no room here for both. keep both links.|aquí no caben las dos. guarda ambos enlaces.
joined they’re together. send this link on.|ya está todo junto. puedes pasar el enlace.
long if the chat cuts the link short, send the text file. copy the whole link from it into a browser.|si el chat corta el enlace, manda el archivo de texto. copia el enlace entero del archivo y pégalo en el navegador.
saveLink link as a file|como archivo
filename hold-this.txt|aqui.txt
length up to 60 letters on the tag.|hasta 60 letras en la etiqueta.
short a little shorter so it fits in the link.|un poco más corto para que quepa en el enlace.
broken part of this link is missing. here's one anyway.|falta un trocito del enlace. aquí va uno de muestra.
missing that copy is incomplete. this one is still here.|a esa copia le falta un trocito. esta sigue aquí.
privacy anyone with the link can read every label.|quien tenga el enlace puede leer todas las etiquetas.
safe if you’re not safe, help is here.|si corres peligro, aquí hay ayuda.
copy copy link|copiar
copy2 copy the link|copiar enlace
copied link copied |enlace copiado 
show show the link|ver enlace
hand use copy or press and hold|toca copiar o mantén el dedo encima
manual the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
big in large letters|en letra grande
close close|listo
sample it's only till friday.|solo hasta el viernes.
k0 a white goose|un ganso
k1 a wooden cello|un chelo
k2 a wobbly jelly|una gelatina
k3 a ladder with a brush|una escalera
k4 a very long loaf|una barra de pan
k5 a reading fish|un pez que lee
k6 an accordion|un acordeón
k7 a front door|una puerta
k8 a july snowball|bola de nieve
k9 something in brown paper|algo envuelto en papel
a0 a goose with one foot tucked away|un ganso con una pata escondida
a1 a cello that left its bow at home|un chelo que dejó el arco en casa
a2 a jelly on the good plate|una gelatina en el plato de las visitas
a3 a ladder with a paintbrush on the last rung|una escalera con una brocha en el último peldaño
a4 a loaf as long as a bus|una barra de pan tan larga como un autobús
a5 a bowl with a goldfish halfway through a book|una pecera con un pez que va por la mitad de un libro
a6 an accordion taking a breath|un acordeón que toma aire
a7 the front door, with the key still in it|la puerta de entrada con la llave puesta
a8 a snowball in july|una bola de nieve en julio
h0 the goose has put the other foot away.|el ganso ya guardó la otra pata.
h1 the wood is humming against your sleeve.|la madera vibra contra tu manga.
h2 the plate stopped first.|el plato ya paró. la gelatina no.
h3 even the brush has a good view.|hasta la brocha tiene buenas vistas.
h4 the other end is already around the corner.|la otra punta ya dobló la esquina.
h5 the fish turns a page.|el pez pasa la página.
h6 the accordion lets out a little sigh.|al acordeón se le escapa un suspiro.
h7 the key turns. the door stays shut.|gira la llave. la puerta sigue cerrada.
h8 a little bit of winter on your cuff.|te quedó un poco de invierno en la manga.
catch an octopus from the cloakroom tucks it back on top.|un pulpo del guardarropa lo acomoda encima.
post1 could you hold|¿me sujetas esto
post2 this a second?|un segundo?
`.trim().split('\n').map(row=>{const i=row.indexOf(' ');return [row.slice(0,i),row.slice(i+1).split('|')]})
const dict=new Map(lines),tr=(l,k,v={})=>dict.get(k)[l].replace(/\{(\w+)\}/g,(_,p)=>v[p]),L=(k,v)=>tr(lang,k,v)

// A link is a snapshot. Equal generations are simultaneous, with a stable tie break.
// 0 handoff, 1 returned, 2 shared parcel. No device identity or saved history.
const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(9)),n=>n.toString(16).padStart(2,'0')).join('')
function check(x){
 if(!Array.isArray(x)||x.length!==4||x[0]!==1||![0,1].includes(x[1])||![0,1,2].includes(x[2])||!Array.isArray(x[3])||!x[3].length||x[3].length>9)throw 'broken'
 const ids=new Set()
 const a=x[3].map(r=>{
  if(!Array.isArray(r)||r.length!==4)throw 'broken'
  const [id,g,k,s]=r
  if(typeof id!=='string'||!/^[a-f0-9]{18}$/.test(id)||ids.has(id)||!Number.isInteger(g)||g<0||g>8||!Number.isInteger(k)||k<0||k>9)throw 'broken'
  if(typeof s!=='string'||s.length>2800||/[\p{Cc}\ud800-\udfff\u2028-\u202e\u2066-\u2069]/u.test(s)||G.letters(s).length>60)throw 'length'
  ids.add(id)
  return [id,g,k,s]
 }).sort((a,b)=>a[1]-b[1]||(a[0]<b[0]?-1:1))
 if(a[0][1]||a.some((r,i)=>i&&(!r[1]||r[1]>a[i-1][1]+1)))throw 'broken'
 if(a.some(r=>r[2]===9)?a.length!==1||x[2]===1:x[2]===2)throw 'broken'
 const v=[1,x[1],x[2],a]
 if(G.write(v).length>32000)throw 'short'
 return v
}
const url=x=>location.origin+'/es/holdthis/you/#'+G.write(x)
function other(src){
 // Parse only a complete gift from this page, without rewriting the open tab.
 try{
  if(src.length>96256)throw 0
  const u=new URL(src.trim())
  if(u.origin!==location.origin||!/^\/(?:es\/)?holdthis\/you(?:\/index\.html|\/)?$/.test(u.pathname))throw 0
  let h=decodeURIComponent(u.hash.slice(1))
  if(h.includes('%'))h=decodeURIComponent(h)
  h=h.replace(/_end[?&](?:utm_\w+|fbclid|gclid|igsh|igshid|twclid)=.*$/,'_end').replace(/[\s.,!?:;)\]}'"’”。，、…»›」』】）〉》،؛؟]+$/u,'')
  if(h.length>32000||!/^v2_[\w-]+_end$/.test(h))throw 0
  const raw=atob(h.slice(3,-4).replace(/-/g,'+').replace(/_/g,'/'))
  const p=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(raw,c=>c.charCodeAt(0))))
  if(G.write(p)!==h)throw 0
  return check(p)
 }catch{throw 'missing'}
}
function union(a,b){
 const same=(p,q)=>JSON.stringify(p)===JSON.stringify(q)
 if(!same(a[3][0],b[3][0])||a[1]!==b[1]||a[3][0][2]===9)throw 'wrong'
 if(a[2]||b[2])throw 'returned'
 const m=new Map(a[3].map(r=>[r[0],r]))
 for(const r of b[3]){
  if(m.has(r[0])&&!same(m.get(r[0]),r))throw 'wrong'
  m.set(r[0],r)
 }
 if(m.size===a[3].length)throw 'same'
 if(m.size>9)throw 'full'
 try{return check([1,a[1],0,[...m.values()]])}catch{throw 'full'}
}
function tone(text){
 const s=text.normalize('NFKD').toLowerCase().replace(/[\p{M}\p{Cf}’']/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
  .replace(/\b(?:(?:nearly )?died (?:laughing|of laughter)|dying to|(?:phone|battery) died|me (?:muero|mori|quiero morir) de (?:la )?risa|no estoy segur[oa] (?:si|de|que))\b/g,' ')
 if(/\b(?:(?:cant|cannot|can not) (?:do|handle) (?:this|it) (?:on my own|alone|by myself)(?: any ?more)?|(?:said|says|told me) (?:that )?(?:hed|shed|theyd|hell|shell|theyll|(?:he|she|they) (?:would|will)) (?:find|hurt|kill) me|(?:he|she|they) (?:hit|hurt|threatened) me|(?:dijo|dice|dijeron|dicen) que (?:me (?:iba|va|van|iban) a (?:encontrar|buscar|matar|lastimar|hacer dano)|(?:iba|va|van|iban) a (?:encontrarme|buscarme|matarme|lastimarme|hacerme dano)|me (?:encontraria|encontrara|mataria|matara))|no puedo (?:hacer|llevar) esto (?:a solas|sol[oa]|por mi cuenta))\b/.test(s))return 2
 const vet=/\b(?:(?:vet|veterinarian|animal hospital) (?:just )?(?:called|rang|phoned)|(?:llamo|hablo|marco) (?:el |la )?veterinari[oa]|veterinari[oa] (?:me |nos )?(?:llamo|hablo|marco))\b/.test(s)
 if(/\b(?:suicid\w*|not safe|im not feeling safe|isnt safe|unsafe|in danger|dont think im safe|cant do it any ?more|i wanna die|i want it all to end|im going to die|want to end my life|afraid to go back|scared to go home|not feeling safe|dont feel safe|cant (?:stay safe|go on|keep going|do this any ?more|keep myself safe)|i want to (?:die|disappear)|wish i (?:was|were) dead|dont want to (?:live|wake up|be here|be alive)|(?:hurt|harm|kill|cut) myself|end (?:it all|my life)|better off without me|self ?harm|(?:no one|nobody) would (?:even )?(?:notice|miss me|care)|(?:hurt|hit|threaten)s? me|being abused|afraid (?:of|to go home)|wont let me leave|im scared|need help now|en peligro|no (?:me siento|estoy) (?:a salvo|segur[oa])|no puedo (?:con esto|estar a salvo)|me da miedo volver a casa|ojala no (?:despierte|despertara)|estoy en riesgo|estoy en peligro|ya no quiero estar|tengo miedo|me quiero (?:morir|matar)|quiero (?:morir\w*|matarme|desaparecer)|quitarme la vida|hacerme dano|no quiero (?:vivir|seguir|estar aqui|despertar)|no puedo (?:mas|seguir)|me (?:amenaza\w*|pega|golpea\w*|lastima|hace dano)|no me dejan salir|nadie (?:lo |se |me )*(?:notaria|daria cuenta|extranaria)|sin mi estarian mejor|ayuda urgente)\b/.test(s)||/🆘|죽고 싶|أريد أن أموت|لست بأمان/u.test(text))return 2
 return +(vet||/\b(?:scan\w*|biops\w*|results?|diagnos\w*|bad news|cancer|chemo\w*|hospice|hospital\w*|surgery|operation|tumou?r|tests?|miscarri\w*|dementia|death|died|dying|passed away|we lost|lost my|funeral|grief|depress\w*|panic|pain|afraid|havent told|i cant|we broke up|evicted|i miss (?:him|her|them|you)|passed on|is gone|in mourning|leaving|im sick|illness|very ill|divorc\w*|laid off|still miss|accident\w*|escane\w*|resonancia|tomografia|pruebas?|analisis|resultados?|malas noticias|no (?:se )?(?:lo )?he (?:dicho|contado)|no le he (?:dicho|contado)|quimio\w*|operacion|cirugia|enferm\w*|murio|muerte|muert[oa]|fallec\w*|entierro|duelo|se nos fue|perdi a|me despidieron|aborto|dolor|panico|estoy mal|no puedo|nos dejo|me tengo que ir|me voy)\b/.test(s)||/🕯|💔|⚰/u.test(text))
}
const severity=x=>max(...x[3].map(r=>tone(r[3]))),sample=l=>[1,l,0,[['deed00000000000001',0,0,tr(l,'sample')]]]
const picture=new Image()
let street=null
const artReady=new Promise(resolve=>{
 const timer=setTimeout(resolve,5500)
 picture.onload=()=>{clearTimeout(timer);street=picture;resolve();refresh()}
 picture.onerror=()=>{clearTimeout(timer);resolve()}
})
picture.src='/holdthis/corner.webp'
// Painter's coordinates. Each object rests at (0,0) and has its own contact height.
let g
function use(c,fn){const old=g;g=c;c.save();c.lineCap=c.lineJoin='round';try{fn()}finally{c.restore();g=old}}
function sheet(w,h,fn){
 const c=el('canvas');c.width=w;c.height=h
 use(c.getContext('2d'),fn);return c
}
function at(x=0,y=0,z=1,a=0,h=z){g.save();g.translate(x,y);g.rotate(a);g.scale(z,h)}
function up(){g.restore()}
const ink='#392b32',cream='#fff2c9',pine='#133e44'
function grad(x,y,u,v,...colors){const q=g.createLinearGradient(x,y,u,v);colors.forEach((f,i)=>q.addColorStop(i/(colors.length-1),f));return q}
const V=(a,b,...f)=>grad(0,a,0,b,...f),U=(a,b,...f)=>grad(a,0,b,0,...f)
function P(s,f,b,w=1.6){
 const p=new Path2D('M'+s)
 if(f){g.fillStyle=f;g.fill(p)}
 if(b){g.lineWidth=w;g.strokeStyle=b;g.stroke(p)}
 return p
}
const line=(s,b,w)=>P(s,null,b,w)
function O(x,y,w,h,f,a=0,b,d=1){
 g.beginPath();g.ellipse(x,y,w,h,a,0,T);g.fillStyle=f;g.fill()
 if(b){g.strokeStyle=b;g.lineWidth=d;g.stroke()}
}
function R(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function grit(x,y,w,h,n,seed=93){
 const r=rand(seed)
 for(let j=0;j<n;j++)R(x+w*r(),y+h*r(),.3+r()*1.6,.35+r()*.88,j%2?'#391c311d':'#fffee044')
}
function shade(x,y,r,h){
 const q=g.createRadialGradient(0,0,.02,0,0,1)
 q.addColorStop(0,'#39213277');q.addColorStop(1,'#351e2500')
 at(x,y,r,0,h);O(0,0,1,1,q);up()
}
const cache=new Map()
function layer(key,x,y,w,h,draw,z=2,bend=0){
 if(!cache.has(key))cache.set(key,sheet(Math.ceil(w*z),Math.ceil(h*z),()=>{g.scale(z,z);g.translate(-x,-y);draw()}))
 const im=cache.get(key)
 if(abs(bend)<.05){g.drawImage(im,x,y,w,h);return}
 // The ends of the loaf lag behind the part resting on the palms.
 const strips=32,part=w/strips
 for(let i=0;i<strips;i++){
  const dy=bend*((2*i+1)/strips-1)**2
  g.drawImage(im,i*part*z,0,part*z,h*z,x+i*part,y+dy,part+.45,h)
 }
}
function letters(s,x,y,size,w,color=ink,serif=false){
 g.save();g.font=serif?'italic '+size+'px Georgia,serif':'500 '+size+'px Jost,system-ui,sans-serif'
 g.textAlign='center';g.textBaseline='middle';g.fillStyle=color;g.direction=G.way(s);g.fillText(s,x,y,w);g.restore()
}
function pavement(pic,t,quiet){
 if(pic)g.drawImage(pic,0,0,500,625)
 else{
  R(0,0,500,625,V(0,625,'#bb8680','#ffda91','#c58868'))
  P('0 0H338L188 221 0 188Z','#ac482c');P('188 221V0H337L310 50Z','#713943')
  for(let i=0;i<7;i++)line('0 '+(220+i*88)+'l500 -126','#7d52424a',3)
  P('0 491L302 625H0Z M500 0L386 262 500 200Z','#57476450')
 }
 if(quiet)R(0,0,500,625,'#ffb85a23')
 if(!quiet&&t<1.48){
  at();g.clip(new Path2D('M314 0H500V200H205L314 51Z'))
  const u=ease(t/1.48)
  at(346-164*u,-8-62*u,.92,-.1)
  shade(11,111,70,9)
  for(let j of [-1,1]){
   at(j*13,42,1,.22+j*.53*sin(9*t))
   P('-12 -6H10L6 48H-10Z','#282836')
   P('-10 40Q-14 54 -26 56Q-42 68 7 61L6 41Z','#673739',ink)
   up()
  }
  P('-48 -95H42L36 19Q42 39 84 44Q69 77 3 68L-42 52Z',U(-46,63,'#0b3545','#176266','#358688'),pine,2)
  line('4 -22Q8 48 64 57','#88c8ac',2);up();up()
 }
}

// Each sleeve is painted once at double resolution. The cuff comes in front of the load.
function sleeve(red){
 const dark=red?'#632f35':'#102e38',mid=red?'#b84a37':'#136464',lit=red?'#ed8052':'#38958a'
 const outline=P('-49 6Q-58 7 -55 42L-54 60Q-76 73 -67 114L-78 344H80L67 139Q78 88 57 56Q64 1 49 3Q-2 -5 -49 6Z',U(-72,71,dark,mid,lit,mid,dark),dark,3)
 g.save();g.clip(outline)
 const r=rand(874)
 for(let i=-8;i<9;i++){
  const x=9*i
  for(let y=67;y<343;y+=8){
   at(x+sin(y*.04+i*.1)*2,y,1,.08)
   line('-4 -3Q-2 4 0 6Q4 1 4 -4','#10203656',2.8)
   line('-3 -3Q-3 1 0 4M2 2L4 -3','#fff2c13e',1.7)
   up()
  }
 }
 for(let i=-2;i<3;i++){
  for(let j=0;j<6;j++){
   at(i*34,67+j*34)
   for(let m of [-1,1]){
    at(0,0,m,0,1)
    const d='-9 -3C-9 10 11 18 9 33'
    line(d,dark+'a8',10);line(d,mid,7);line('-10 -1Q-8 9 4 20','#ffedb667',2.1)
    for(let k=0;k<7;k++)line((-11+k*3)+' '+(3+k*4)+'l5 -3','#fff0b941',1)
    up()
   }
   up()
  }
 }
 for(let i=-8;i<=8;i++){
  at(i*7.1,5+.001*i*i*43,1,r()*.025)
  line('0 0V50',dark,4);line('-2 0V48','#ffffff39',2.6);up()
 }
 for(let y of [60,66,105,112])line('-78 '+(y-7)+'q74 15 159 0',y===66||y===105?cream:'#ef973d',4)
 for(let i=-4;i<=4;i++){
  at(i*21,88-.001*(21*i)**2)
  P('0 -13L9 0 0 12 -9 0Z',i%2?'#f09631':cream)
  P('0 -6L4 0 0 6 -4 0Z',dark);up()
 }
 R(-82,0,164,340,U(-72,68,'#1a102754','#ffea9e16','#00000000','#070d2b7a'))
 grit(-82,0,164,335,6700)
 g.restore()
}
function palms(x,y,spread,red,front,empty,lift=0){
 const skin=red?['#6c3230','#be6845','#eea568']:['#953f32','#e88e57','#ffcb86']
 for(let m of [-1,1]){
  at(x+m*spread,y+m*lift,-m,0,1)
  at(0,0,red?.82:mix(.76,1,K((spread-40)/53)),.43)
  if(!front){
   P('-42 19Q-47 -15 -30 -45Q-10 -83 50 -78Q85 -41 40 25Z',V(-76,13,...skin),ink)
   if(empty)for(let i=0;i<4;i++){
    at(-22+i*18,-35,1,.06+.08*i)
    O(0,-28,11,31+i%3*6,grad(-12,0,12,0,...skin),0,skin[0]);up()
   }
  }else{
   layer('sleeve'+red,-83,-3,166,312,()=>sleeve(red))
   const p='-41 6Q-49 -2 -44 -19Q-45 -56 -34 -68Q-17 -84 -12 -60L-9 -41Q-5 -23 20 -17Q39 -14 41 4Q-1 -2 -41 6Z'
   P(p,grad(-42,-5,5,-50,skin[0],skin[1],skin[2]),skin[0],1.6)
   O(-29,-56,8.3,12,red?'#dd9267':'#ffd197',.2)
   line('-39 -40Q-31 -37 -24 -41M-41 -36L-30 -34',skin[0]+'84',1.3)
   line('-44 5Q-6 -3 43 4',red?'#743231':'#143944',4)
  }
  up();up()
 }
}
function goose(t,held,calmly,compact){
 const room=Number(compact)
 const bob=sin(t*2.5)*2
 const turn=calmly?0:ease((t%8-2)/.62)-ease((t%8-4.7)/.67)
 const h=held*19+room*18
 at(-40,-21,1,held*.24)
 P('-17 -24L3 -18Q-8 -9 -8 -4L-4 3Q-24 8 -41 0L-32 -6 -37 -11 -18 -8Z','#dc6324','#95351f');up()
 at(29,-11-held*24,1,-.19*held)
 P('-14 -14H6L8 -1L27 0Q38 8 20 8L-13 7Z','#f2812f','#b64f24');up()
 layer('body',-186,-176,312,180,()=>{
  let p=P('-155 -96L-181 -130Q-160 -128 -119 -119L-150 -149Q-109 -143 -77 -132C-11 -161 92 -161 111 -109C139 -49 81 -7 24 -6Q-118 4 -155 -96Z',grad(-10,-149,-38,0,'#fffadd','#fff5db','#e3d8c2','#9794a2'),'#58434a',2)
  at();g.clip(p)
  const r=rand(69)
  for(let i=0;i<300;i++){
   at(r()*287-157,r()*155-150,1,r()*.7)
   line('-4 0Q2 3 6 -1',i%2?'#a069482b':'#ffffff79',1.5);up()
  }
  grit(-180,-157,302,155,4100);up()
 })
 // The S of the neck shortens when the goose settles. The bill turns through front view.
 const x=79-26*turn+53*room+5*sin(t*1.3),y=-230+h+bob
 const d='18 -117C51 -139 49 -161 '+(x-32)+' '+(y+18)+'Q'+(x+4)+' '+(y-12)+' '+(x+29)+' '+(y+21)+'C'+(x+18)+' '+(y+56)+' 119 -143 116 -92Q111 -61 88 -51'
 P(d,U(32,118,'#e0d2b5','#fff6da','#fffdea','#ebdfc9'))
 line('18 -117C51 -139 49 -161 '+(x-32)+' '+(y+18),'#7b6155',1.8)
 line((x+29)+' '+(y+21)+'C'+(x+18)+' '+(y+56)+' 119 -143 116 -92','#62484a',2)
 at(x,y,1,-.14+.19*held+.045*sin(t*2))
 O(0,0,48,42,grad(2,-39,-13,42,'#fffef0','#fff9dc','#e5d8ba'),0,'#795c4a',1.3)
 O(-2,14,40,31,V(-9,45,'#fff8df','#f6edcf'))
 line('-23 -34Q-12 -42 9 -38M-16 -36L-26 -43','#fff7d7',3)
 const front=1-abs(2*turn-1),dir=1-2*turn
 for(let m of [-1,1]){
  const scale=m===1?K((.75-turn)*4):K((turn-.25)*4)
  if(!scale)continue
  const eye=m*(14+14*front),blink=calmly?1:K(abs(t%4.7-3.75)*12)
  O(eye,-4,8*scale,8*blink+.65,'#da803a')
  O(eye,-4,6*scale,6.7*blink+.7,'#241f28')
  if(blink>.45)O(eye-1.5,-7,2*scale,2,'white')
 }
 at(dir*35,8,dir<0?-1:1,0,1)
 const len=63-42*front
 P('-7 1L'+len+' 15Q'+(len+3)+' 30 -6 18Z','#c5501f','#a5411c')
 P('-8 -9Q3 -18 14 -6L'+len+' 7Q'+(len+9)+' 16 '+(len-5)+' 17Q-4 15 -8 7Z',V(-9,16,'#ffb22e','#fa711c','#df551d'),'#ac491e',1.4)
 line('7 -7L'+(len-7)+' 8','#ffd473',2);O(10,0,4,1.9,'#903620',.3)
 up();up()
 at(-13,-99,1,bob*.012+held*.07)
 layer('wing',-152,-52,202,121,()=>{
  const p=P('-147 -31Q-105 -24 -61 -38C34 -69 78 28 13 52Q-73 83 -147 -31Z',grad(0,-44,-35,68,'#fffdf0','#fff0d3','#c5b6a8'),'#a68f78')
  at();g.clip(p)
  for(let j=0;j<3;j++)for(let i=0;i<7;i++){
   at(-127+22*i+j*12,-18+j*16+.23*i*10,1,-.3)
   P('31 -13Q9 10 -12 -4Q-18 10 2 13Q21 15 31 -13Z',j===2?'#f6ebd364':'#fff9e2ce')
   line('-12 -4Q-18 10 2 13Q21 15 31 -13','#a8938266',1.3);up()
  }
  grit(-151,-52,200,120,1900);up()
 })
 up()
}
function cello(v){
 layer('cello',-225,-104,449,113,()=>{
  line('-220 -52H-151',ink,6);line('-218 -53H-153','#f9d69a',1)
  at(-39,-50,.79,0,.63)
  const wood=grad(-125,-80,31,101,'#672025','#cc4b18','#f39826','#b83e15','#61212a')
  function body(){
   return '-147 0C-151 -85 -80 -99 -23 -62L-8 -65C-9 -39 22 -30 30 -58L44 -54C112 -80 144 -46 143 0C144 46 112 80 44 54L30 58C22 30 -9 39 -8 65L-23 62C-80 99 -151 85 -147 0Z'
  }
  at(0,8);P(body(),'#762a1a',ink,3);up()
  const p=P(body(),wood,'#502329',4)
  at();g.clip(p)
  for(let i=-80;i<81;i+=2)line('-155 '+i+'h300',i%3?'#66192927':'#ffd37d40',1)
  up()
  at(0,0,.958);line(body(),'#ffc667',2);up()
  for(let j of [-1,1]){
   at(-4,29*j,j,0,j)
   line('-30 3C-33 -14 -12 1 7 3Q34 6 23 -5','#471c1a',4);O(-28,3,5,4,ink);O(22,-5,4,4,ink);up()
  }
  P('-143 -5L-63 -15V15L-143 5Z',ink)
  R(-33,-20,7,40,'#ffda82')
  grit(-92,-19,147,39,390);up()
  P('-36 -64L173 -56V-46L-36 -37Z',V(-62,-36,ink,'#512e25','#170f17'),ink)
  R(161,-58,37,15,'#b44b1e')
  for(let j=0;j<4;j++){
   let y=j%2?-68:-33,x=162+j*9
   R(x,-68,3,35,ink);O(x,y,5,6,ink)
  }
  O(208,-50,13,15,'#c95b20',0,'#52232a',3)
  line('215 -52C214 -65 197 -54 205 -47Q214 -43 211 -52','#62302a',3)
 })
 for(let i=-1.5;i<=1.5;i++)line('-108 '+(-50+i*4)+'Q16 '+(-50+i*4+v)+' 187 '+(-50+i*2),cream,.86)
}
function jelly(t,v){
 layer('plate',-150,-43,300,47,()=>{
  O(0,-20,146,24,'#32525e');O(0,-25,145,23,'#fffcee',0,pine,2)
  O(0,-25,131,17,'#95b9b3',0,'#ca7139',2)
 })
 at(0,-21);g.transform(1,0,v*.09,1-abs(v)*.034,0,0)
 layer('jelly',-114,-147,228,158,()=>{
  for(let i=-3;i<4;i++){
   const u=sin(.41*i)
   at(u*65,0,1,0,1-.043*i*i/3)
   const p=P('-29 -14L-19 -96Q-19 -125 0 -125Q21 -124 22 -95L31 -17Q36 8 -1 9Q-34 8 -29 -14Z',grad(-30,-52,22,-48,'#b01136','#ff6136','#ed2941','#9e1238'),'#8d132e',1.2)
   at();g.clip(p);R(-33,-118,67,123,V(-120,4,'#ffbc615e','#a50c2b00','#7f123671','#ff455338'));grit(-31,-121,62,136,530);up()
   line('-12 -87Q-14 -110 -5 -111','#ffd7a48c',6);line('-16 -68L-17 -57','#fffbd9b9',4);up()
  }
  O(0,-119,55,12,'#ff8342');O(0,-120,38,7,'#cf1a32')
  O(-19,-124,13,2,'#fff6d9')
 })
 up()
}

function ladder(angle){
 layer('ladder',-225,-95,450,98,()=>{
  for(let i=0;i<8;i++){
   at(-190+i*53,-48,1,.045)
   R(-7,-32,14,65,U(-7,7,'#703c22','#e9a544','#ad5b22'))
   line('-4 -31V31','#efc169',2);up()
  }
  for(const y of [-89,-21]){
   R(-219,y,438,20,V(y,y+20,'#e6b95e','#b8632a','#914422'))
   R(-217,y+2,430,3,'#ffce72')
   for(let j=0;j<8;j++)O(-190+j*53,y+10,3,3,'#654337',0,cream,1)
   grit(-216,y,431,19,700)
   for(let i of [-219,204])R(i,y,15,20,pine)
  }
 })
 at(169,-78,1,angle)
 P('-4 5V-20Q-2 -27 3 -20L5 5 13 27H-11Z','#f4a43c',ink)
 R(-12,22,26,15,'#9ea6a4');R(-11,35,25,20,'#fff6d2')
 P('-11 40L-5 45 0 41 7 44 14 40V59H-11Z','#15817b')
 up()
}
function loaf(lift){
 layer('bread',-233,-92,466,96,()=>{
  const p=P('-226 -34C-208 -87 -138 -72 -68 -80Q48 -97 177 -76Q220 -73 228 -43Q232 -10 180 -8Q36 -1 -168 -3Q-226 -4 -226 -34Z',V(-87,-2,'#ffda83','#e79739','#b4551e','#84371f'),'#8a3f25',2)
  at();g.clip(p)
  for(let i=-3;i<=3;i++){
   at(i*56-10,-64,1,-.11)
   P('-19 39C1 12 -18 -5 37 -22Q12 -1 13 12Q9 33 -19 39Z','#ffe7a3')
   line('-13 37Q22 32 13 6','#9d411c',3)
   line('-16 15Q-12 -4 19 -20','#ffdfa398',4);up()
  }
  grit(-230,-85,460,88,5200)
  const r=rand(3)
  for(let i=0;i<96;i++)O(r()*430-220,r()*50-71,2.4,1,cream,r()*3)
  up()
 },2,lift)
}
function bowl(t,p,a){
 const jar='-67 -179C-137 -130 -107 -28 -55 -4Q0 4 55 -4C107 -28 137 -130 67 -179Z'
 P(jar,'#c8fcff8c',pine,2.5)
 at();g.clip(new Path2D('M'+jar))
 at(0,-139,1,-a)
 P('-146 0Q-50 -4 0 0T146 0V155H-146Z',V(0,152,'#55b7c9','#187494','#153e56'))
 O(0,0,92,10,'#78ded6',0,'#cffbea',2)
 up()
 for(let i=0;i<24;i++)O(-68+6*i,-14-sin(i*43)*4,8,5,i%2?'#f5b873':'#eccf8b',i)
 for(let i=-1;i<=1;i++)line('-57 -16Q'+(-69+i*47)+' -43 '+(-66+i*14)+' -83','#4aab74',7)
 for(let i=0;i<7;i++)O(42+9*sin(i),-73-((t*8+i*11)%60),2+i%3,2+i%3,'#ffffff30',0,'#defdfb',1.3)
 at(-9,-92+sin(t*2)*3)
 at(-33,1,1,.31*sin(t*4))
 P('2 -7Q-14 -25 -42 -29L-31 -6 -42 20Q-16 21 8 9Z','#f78c30','#973f26');up()
 P('-20 -18Q-20 -37 12 -36L20 -20Z','#e3511a')
 O(0,0,42,26,U(-38,38,'#ed4d1a','#ff911d','#ffcf44'),-.06,'#a84224',1.5)
 for(let i=0;i<7;i++)line((-32+i*4)+' -7q9 3 0 8','#ffdf6c83',2)
 O(19,-5,11,11,'#fffbd5',0,ink,1.5);O(21,-1,5,5,ink)
 O(38,6,4,2,'#bf3b22')
 at(28,34,.85,-.16)
 P('-46 -20L0 -8 40 -23 43 17 4 33 -44 21Z','#a42b25','#671d22',3)
 P('-41 -24Q-17 -25 0 -11Q15 -27 38 -26V10Q10 11 2 25Q-21 13 -41 14Z',cream)
 for(let j of [-1,1])for(let i=0;i<4;i++)line((j*6)+' '+(-6+i*6)+'l'+(j*26)+' -9','#a57450',1)
 at(0,-11,cos(PI*p),0,1);P('0 0Q19 -25 38 -18V10Q16 10 0 36Z','#fff9d9','#b58054',1);up()
 up();O(0,15,15,7,'#ffad1c',.48);up();up()
 line('-75 -149Q-94 -120 -89 -82M-84 -68L-81 -57','#fffbeaaf',8)
 line('90 -73Q83 -34 53 -16','#a2f6fb',3)
 O(0,-178,72,13,'#9fd4d595',0,pine,3);O(0,-179,65,9,'#ffffff31',0,'#fffbed',2)
}
function accordion(s){
 const d=76+17*s
 R(-d,-134,2*d,127,'#5b1f2b')
 for(let i=-7;i<=7;i++){
  const x=i*d/7
  P((x-6)+' -137l9 4v126l-9 5Z',U(x-6,x+4,'#ffbb5c','#cb3f29','#7e2026'),ink,1.2)
  R(x-6,-128,3,116,'#fff0ac74')
 }
 for(let m of [-1,1]){
  at(d*m,0,m,0,1)
  layer('box'+m,-8,-150,86,155,()=>{
   P('-4 -5V-139Q-5 -147 9 -146H60Q72 -146 72 -136V-8Q72 2 55 1H7Z',U(-4,71,'#882123','#d43923','#9c2725','#601626'),ink,2)
   R(3,-138,5,132,cream)
   if(m===-1){
    for(let i=0;i<14;i++){R(16,-136+i*9,44,8,V(-136+i*9,-128+i*9,'#fff8ce','#e3c69a'))}
    for(let i=1;i<14;i++)if(i%7!==3&&i%7!==0)R(15,-139+i*9,25,5,ink)
   }else{
    for(let i=0;i<4;i++)for(let j=0;j<9;j++)O(21+i*10,-125+12*j+i%2*6,3,3,cream,0,ink)
    line('61 -128Q80 -65 60 -20',ink,7)
   }
   grit(4,-144,61,139,850)
  })
  up()
 }
}
function door(t){
 layer('door',-157,-168,319,171,()=>{
  R(-153,-166,306,165,ink);R(-150,-163,300,158,U(-150,150,'#103d42','#347464','#16585d'))
  for(const i of [-134,-4])for(const j of [-148,-74]){
   R(i,j,121,56,'#81a078');R(i,j,119,54,'#0e353b')
   R(i+6,j+8,109,44,'#326956');R(i+10,j+12,99,37,'#1a574e')
   R(i+9,j+12,101,2,'#b09052')
  }
  grit(-150,-165,300,158,5500)
  R(-117,-116,18,72,'#7a451d');R(-114,-113,15,66,'#e4aa48');R(-110,-109,4,58,ink)
  O(67,-84,22,22,ink);O(67,-87,19,19,V(-107,-64,cream,'#d08b30','#704022'))
  O(61,-96,6,4,cream)
 })
 at(111,-83,1,t)
 O(0,0,8,8,ink);line('0 1L12 23','#f8c65b',6)
 O(16,29,9,11,'#0000',-.4,'#f9c858',5);up()
}
function snow(t){
 layer('snow',-106,-197,212,202,()=>{
  const q=g.createRadialGradient(-39,-140,12,-12,-105,117)
  ;['#fffef0','#ebf7ff','#a9cbe0','#698099'].forEach((s,i)=>q.addColorStop(i/3,s))
  O(0,-97,98,97,q)
  const r=rand(22)
  for(let i=0;i<1600;i++){
   const a=r()*T,b=Math.sqrt(r())*97,z=r()*4+.6
   O(cos(a)*b,-97+sin(a)*b,z,z*.8,i%4?'#fffef59e':'#4e7d9a37',a)
  }
 })
 for(let i=0;i<3;i++){
  const p=(t*.21+i*.34)%1
  O(-41+46*i,-10+p*9,2+p*4,2+p*5,'#c3eaf2',0,'#6593b1')
 }
}
function parcel(){
 layer('parcel',-165,-151,334,157,()=>{
  P('-157 -112L-116 -144 144 -140 161 -108 153 -4 -132 -1 -163 -30Z',V(-140,1,'#e4ac66','#cb8e4d','#8c5229'),'#603626',2)
  P('-159 -110L-125 -84 160 -107 154 -4 -133 -1Z','#c58849')
  P('-157 -112L-117 -144 144 -140 162 -108 -126 -79Z','#efbf7a')
  line('-132 -3L-126 -79 -159 -111M-157 -29L-137 -60 -159 -96M153 -12L126 -49 156 -84','#734322',2)
  grit(-128,-134,276,129,6700)
  for(const path of ['-158 -70L-130 -43 158 -57','-44 -143L-66 -86 -69 -1']){
   line(path,'#884a2f',6);line(path,'#ffe1a3',3.5)
  }
  line('-66 -49C-120 -114 -138 -20 -65 -49C-17 -110 5 -37 -65 -49L-94 -15M-64 -49Q-44 -21 -26 -27','#764127',5)
  line('-66 -51C-120 -116 -138 -22 -65 -51C-17 -112 5 -39 -65 -51L-94 -17M-64 -51Q-44 -23 -26 -29','#ffebae',3.4)
 })
}
const types=[
 // width, contact height, full height, mass, grip
 [366,141,276,2.9,.6],[440,97,103,3.5,.54],[295,149,152,1.8,.53],
 [445,90,105,4.8,.78],[460,76,90,1,.89],[210,182,196,4.6,.41],
 [320,138,150,3.2,.82],[308,163,166,6.5,.61],[200,181,200,1.9,.32],[328,137,149,1,.92]
]
function thing(k,t,h,after,a,quiet,compact){
 if(quiet){t=1.3;h=0;after=0}
 const wob=quiet?0:sin(28*after)*exp(-2.4*after)
 switch(k){
  case 0:goose(t,h,quiet,compact);break
  case 1:cello(sin(t*73)*(h*2+wob));break
  case 2:jelly(t,wob);break
  case 3:ladder(.2*sin(t*3)+.45*wob);break
  case 4:loaf(3+h*7+4*wob);break
  case 5:bowl(t,h*ease(after/.98),limit(a,.36));break
  case 6:accordion(.48*sin(t*2.8)-h);break
  case 7:door(h*ease(after/.68)*1.54);break
  case 8:snow(t);break
  case 9:parcel()
 }
}

function cloak(x,y,m,t){
 // One continuous arm with a tapered tip and two lines of suckers.
 const start=m*(283+(1-t)*176),sy=min(-45,y+196),s=m*72
 const point=u=>{
  const v=1-u
  return [v*v*v*start+3*v*v*u*(start-s*1.9)+3*v*u*u*(x+s*1.8)+u*u*u*x,
    v*v*v*sy+3*v*v*u*(sy-128)+3*v*u*u*(y+67)+u*u*u*y]
 }
 for(const [c,dy,r] of [['#62213c',1,4],['#a93650',0,1],['#f47656',-6,-8]]){
  for(let j=0;j<50;j++){
   const [a,b]=point(j/50),[e,f]=point((j+1)/50)
   line(a+' '+(b+dy)+'L'+e+' '+(f+dy),c,max(2,52-42*j/50+r))
  }
 }
 for(let i=0;i<15;i++){
  const u=i/15,[xx,yy]=point(u),r=9-6*u
  O(xx,yy+r,r,r*.76,'#ffc39b',0,'#8c3943',1.3)
  O(xx,yy+r,r*.55,r*.38,'#a73f48')
 }
 at(start-77*m,sy-82,m,0,1)
 O(0,0,46,54,V(-51,38,'#ff8c5e','#ac3354'))
 for(let j of [-1,1]){
  O(-16+j*14,-5,12,16,cream);O(-19+j*14,-11,6,8,ink)
 }
 at(3,-47,1,.18)
 P('-38 0L-36 -26Q0 -41 37 -26V2Z',pine,ink)
 R(-36,-7,71,4,'#f7bb59');O(-7,-16,6,6,cream);up();up()
}
function tag(s,x,y,angle,anchorX,anchorY,paper){
 if(!s)return
 const rows=G.fold(s,17,4),h=33+rows.length*27
 line(anchorX+' '+anchorY+'Q'+(anchorX-106)+' '+(anchorY+104)+' '+(x-124)+' '+(y-angle*124),'#6d4127',4.6)
 line(anchorX+' '+anchorY+'Q'+(anchorX-106)+' '+(anchorY+104)+' '+(x-124)+' '+(y-angle*124),'#ffe3a6',2.7)
 at(x,y,1,angle)
 const d='-146 0l24 '+(-h/2)+'h267v'+h+'h-267Z'
 at(2,6);P(d,'#39212c55');up()
 P(d,paper?'#f2c887':V(-h/2,h/2,'#fff4cc','#ffe4ab'),'#86502d',1.5)
 at(0,0,.956,0,(h-11)/h);line(d,'#b67145',1);up()
 O(-123,0,8,8,'#a97134');O(-123,0,5,5,'#552e1d')
 line('-123 0L-146 -3','#fff1b9',3)
 rows.forEach((r,i)=>letters(r,12,(i-(rows.length-1)/2)*27,24,237,ink,true))
 up()
}
// At each contact, take the moment of the whole load above it. A compliant grip
// shares motion with the item below. Friction and a restoring torque limit drift.
const step=1/60
function rig(data,seed,staticPose=false){
 const rows=data[3],r=rand(seed),paper=rows[0][2]===9,quiet=paper||!!severity(data)
 const joints=rows.map((row,i)=>{
  const [w,h,high,m,f]=types[row[2]],k=row[2],bias=(r()-.5)*.11
  return {k,w,h,high,m,f,bias,phase:r()*T,angle:bias,spin:0,x:bias*130,v:0}
 })
 return {data,joints,paper,quiet,t:0,held:0,arm:0,speed:0,lean:0,grab:null,after:staticPose?8:0,cool:0,still:staticPose}
}
function advance(q,n,holding,target){
 const a=q.joints,dt=step
 q.t+=dt;q.after+=dt
 const t=q.t
 q.held=mix(q.held,+holding,.095)
 q.lean=mix(q.lean,q.quiet?0:target,.112)
 q.speed+=((q.lean-q.arm)*70-q.speed*12)*dt
 q.arm=limit(q.arm+q.speed*dt,1)
 const grip=q.held
 let mass=0,moment=0,height=0
 for(let i=n-1;i>=0;i--){
  const b=a[i],lower=a[i-1],h=b.h,m=b.m
  // Passing a moment down adds the horizontal displacement of all supported mass.
  moment+=(mass+m*.5)*sin(b.angle)*h+(mass+m)*b.x
  mass+=m;height+=h
  const balance=limit(moment/(mass*height),.42)
  const wave=sin(t*(.84+1.5/b.m)+b.phase)+.46*sin(t*1.57+b.phase)
  const wind=q.quiet?0:wave*(.046-.028*grip)
  const goal=limit(b.bias*.86+wind+.36*balance+(lower?lower.angle*.48:0)+
   q.arm*(lower?.113:.19)-q.speed*.023,.36)
  b.spin+=dt*((goal-b.angle)*(47+15*b.f)/Math.sqrt(m/2)-(8+2*b.f)*b.spin)
  b.angle=limit(b.angle+dt*b.spin,.34)
  const surface=lower?min(lower.w,b.w):b.w,cap=surface*(i===n-1&&n>1?.38:.135)
  const accel=(lower?.angle||q.arm*.08)*920-(q.speed*205)+(b.bias*110+wind*48-b.x)*(7+7*b.f+12*grip)
  b.v+=dt*(accel-(4+5*b.f)*b.v)
  b.x=limit(b.x+b.v*dt,cap)
  if(i===n-1&&!q.grab&&abs(q.arm)<.42&&abs(b.x)<surface*.13)q.caught=false
  if(i===n-1&&n>1&&!q.caught&&!q.grab&&!q.quiet&&t>q.cool&&t>1&&
    (abs(b.x)>surface*.215||abs(q.arm)>.81&&holding)){
   q.caught=true
   const side=abs(b.x)>surface*.215?b.x:q.arm
   q.grab={t,m:Math.sign(side)||1,at:b.x,theta:b.angle}
   q.cool=t+4
  }
 }
 if(q.grab&&t-q.grab.t>2.15){
  const b=a[n-1]
  b.x=b.v=b.spin=b.angle=0;b.bias*=.25;q.grab=null
 }
}
function size(q,n){
 let h=0,w=0
 for(let i=0;i<n;i++){
  const j=q.joints[i]
  h+=i===n-1?j.high:j.h
  w=max(w,j.w)
 }
 return min(1.36,426/w,(n>1?391:342)/h)
}
function pose(q,n,enter=1){
 const z=mix(size(q,max(1,n-1)),size(q,n),enter)
 let x=0,y=0,low=0,high=0,catcher,load=[]
 const W=z
 for(let i=0;i<n;i++){
  const j=q.joints[i],last=i===n-1
  let a=j.angle
  x+=j.x*z
  if(q.grab&&last){
   const u=(q.t-q.grab.t)/2.15,m=q.grab.m
   const lift=ease(u/.31)-ease((u-.55)/.32),out=1-ease((u-.36)/.4)
   const px=x-j.x*z
   x=px+out*(q.grab.at*z+m*lift*62)
   a=q.grab.theta*out+.17*m*lift
   const clearance=455+y-z*(cos(a)*j.high+abs(sin(a))*j.w/2)-9
   y-=lift*max(0,min(43,81*z,clearance))
   const reach=ease(u/.14)-ease((u-.82)/.18)
   catcher={x:mix(460*m,x,reach),y:y+4,m,reach}
  }
  if(last&&enter<1){
   x+=(1-enter)*460;y-=45*(1-enter);a+=.3*(1-enter)
  }
  const tip=x+sin(a)*j.high*z,half=cos(a)*j.w*W/2
  const left=min(x,tip)-half
  let right=max(x,tip)+half
  if(j.k===0)right+=W*(last?5:5+54*(i===n-2?enter:1))
  const fit=last?ease((enter-.63)/.37):1
  low=mix(low,min(low,left),fit)
  high=mix(high,max(high,right),fit)
  load.push({x,y,a,j})
  x+=sin(a)*j.h*z;y-=cos(a)*j.h*z
 }
 const reach=limit(27*q.arm,28)
 const squeeze=min(1,478/max(1,high-low))
 const base=max(11-low*squeeze,min(489-high*squeeze,250+reach))
 return {base,load,catcher,z,W,squeeze}
}
function scene(c,q,pic,n=q.joints.length,enter=1,exit=0,newTag=1){
 const t=q.t,held=q.held,quiet=q.quiet,shared=q.data[2]===2
 const {base,load,catcher,z,W,squeeze}=pose(q,n,enter)
 use(c,()=>{
  g.setTransform(c.canvas.width/500,0,0,c.canvas.height/625,0,0)
  pavement(pic,q.still?3:t,quiet)
  const rise=q.still?0:(1-ease(t/.91))*463
  const rest=q.still?0:sin(t*2.2)*1.8+10*(1-held)
  const foot=load[0],grip=max(51,limit(foot.j.w*W*.286,110)*squeeze)
  const x=base+foot.x*squeeze,y=(n>2?455:411+44*(n===2?enter:0))+rest+rise+held*7,tilt=foot.a*grip
  shade(x,y+65,231,36)
  if(shared)palms(x,y-35,144,true,false,false)
  palms(x,y,grip,false,false,exit>.64,tilt)
  const top=q.data[3][n-1]
  if(exit<1){
   at(base+exit*535,y-exit*86,squeeze,.2*exit,1)
   if(catcher)cloak(catcher.x,catcher.y,catcher.m,catcher.reach)
   for(let i=n-1;i>=0;i--){
    const {x,y,a,j}=load[i]
    at(x,y,W,a,z)
    shade(0,-1,j.w*.42,12)
    thing(j.k,q.still?1.3:t+j.phase,held,q.after,a,quiet,i===n-2?enter:i<n-1?1:0)
    up()
   }
   up()
  }
  if(shared)palms(x,y-35,144,true,true,false)
  palms(x,y,grip,false,true,exit>.64,tilt)
  if(exit<1&&newTag>0&&top[3]){
   at();g.globalAlpha=newTag
   tag(top[3],250+exit*530+q.arm*17,y+(n>1?61:80)-exit*51,-.074+q.arm*.1+.017*sin(t*2),x+exit*530-52,y-39-exit*58,q.paper);up()
  }
 })
}
function poster(c,l,plain){
 use(c,()=>{
  g.setTransform(c.canvas.width/1200,0,0,c.canvas.height/630,0,0)
  if(street)g.drawImage(street,0,-306,1200,1500)
  else R(0,0,1200,630,'#edb475')
  R(0,0,760,630,U(0,760,'#ffefcfff','#ffedcfee','#ffeacbc7','#ffe4ac00'))
  at(865,452,1.54,-.08)
  palms(0,0,plain?66:103,false,false,plain)
  if(!plain)goose(.8,.5,true,false)
  palms(0,0,plain?66:103,false,true,false)
  up()
  letters(tr(l,'post1'),293,241,l?78:86,517,pine,true)
  letters(tr(l,'post2'),293,340,l?93:91,510,pine,true)
  line('112 402Q278 381 445 393','#9e4025',6)
 })
}
// The film uses the same solver at the same fixed step, even when frames arrive out of order.
function cinema(data,demo=false,still=false){
 const q=rig(data,359482,still),n=data[3].length
 const arrivals=Array.from({length:n},(_,i)=>i?1.25+i*(n===4?2:6.4/(n-1)):0)
 return {q,n,data,arrivals,demo,still,tick:0,pic:street}
}
function movie(c,t,x){
 t=K(t/seconds)*seconds
 if(t*60<x.tick-.001){
  const pic=x.pic
  Object.assign(x,cinema(x.data,x.demo,x.still),{pic})
 }
 const {q,n,arrivals,still}=x
 const count=u=>arrivals.filter(v=>v<=u).length
 if(!still)while(x.tick<floor(t*60)){
  const u=++x.tick/60,k=count(u)
  const pull=q.quiet?0:(n===1?.31*sin(u*1.7):.27*sin(u*2)+(u>8.6&&u<9.65?.98:u>=9.65?-.29:0))
  if(abs(u-arrivals[k-1])<.0167||abs(u-5)<.0167)q.after=0
  advance(q,k,u>1.3,pull)
 }
 const k=still?n:count(t),v=still||k===1?1:ease((t-arrivals[k-1])/.74)
 const back=x.data[2]===1&&!still?ease((t-10.65)/1.12):0
 scene(c,q,x.pic,k,v,back,still||k===1?1:v)
 if(x.data[2]&&(still||t>=8.5))use(c,()=>{
  g.setTransform(c.canvas.width/500,0,0,c.canvas.height/625,0,0)
  g.globalAlpha=still?1:ease((t-8.5)/.5)
  R(25,21,450,61,'#fff0ccf2')
  letters(tr(x.data[1],x.data[2]===2?'got':'thanks'),250,51,36,423,pine,true)
 })
}

// Air and wood. A reed, a bowed C and the nasal attack of one short honk.
function soundAt(a,rate,at,k,gain=1){
 const r=rand(9921+k),len=[.63,2.7,.48,.48,.55,.48,1.8,.62,.42,.7][k]
 let phase=0,lo=0
 for(let j=0,i=round(at*rate);j<len*rate&&i<a.length;j++,i++){
  const t=j/rate,u=t/len,env=sin(PI*u)**.85
  const noise=r()*2-1
  lo+=.12*(noise-lo)
  let v=0
  if(k===0){
   phase+=T/rate*(219+134*sin(PI*u**.74)+5*sin(t*54))
   v=(sin(phase)+.55*sin(phase*2)+.47*sin(phase*3)+.31*sin(phase*5)+.2*lo)*min(1,t*18)*exp(-2.4*u)*.21
  }else if(k===1){
   phase+=T/rate*(130.81+.57*sin(32*t))
   v=.102*(sin(phase)+.55*sin(2*phase+.12)+.31*sin(phase*3)+.12*sin(phase*6)+.28*lo)
  }else if(k===6){
   v=.13*lo
   for(let f of [196,197.3,246.94,293.66]){
    const p=T*f*t+.19*sin(t*7)
    v+=(sin(p)+.31*sin(2*p)+.12*sin(4*p))*.036*(1-u)
   }
  }else if(k===2||k===3||k===7){
   for(let z of [0,.18]){
    const s=t-z,f=k===2?1130:k===7?740:365
    if(s>0)v+=.34*(sin(T*s*f)+.45*sin(T*s*f*2.48)+.7*noise)*exp(-37*s)
   }
  }else v=(lo*.33+noise*.021)*(.54+.4*sin(27*t+sin(t*72)))
  a[i]+=gain*v*env
 }
}
function score(x){
 const rate=48000
 let b
 try{b=new AudioBuffer({sampleRate:rate,length:rate*seconds,numberOfChannels:1})}
 catch{b=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,rate).createBuffer(1,rate*seconds,rate)}
 if(!x.enabled||x.q.quiet)return b
 const used=new Set()
 x.q.joints.forEach(({k},i)=>{
  if(k===0&&used.has(0))return
  used.add(k);soundAt(b.getChannelData(0),rate,x.arrivals[i]+(i?.6:1.14),k,.88)
 })
 const d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.tanh(d[i]*1.9)
 return b
}
let on=false,ac=null,retry=false,away=false,job=null,file=null,prepared=null
let stream=null,analyser=null,listenID=0,breathAt=-5,honked=false,sounded=0
const mic=$('#breath')
let asking=false
function micLabel(){
 mic.textContent=L(stream||asking?'mic':'breathe');mic.setAttribute('aria-pressed',String(!!stream||asking))
 mic.hidden=!on||!q||q.quiet||!q.joints.some(j=>j.k===1)||!navigator.mediaDevices?.getUserMedia||mode==='empty'
}
function muteMic(){
 asking=false;listenID++
 stream?.getTracks().forEach(t=>t.stop());stream=analyser=null;breathAt=-5
 if($('#speech').textContent===L('local'))set('#speech','')
 micLabel()
}
function hush(){
 muteMic();G.close(ac);ac=null;G.loud(false)
}
function soundLabel(){
 S.setAttribute('aria-pressed',String(on));S.textContent=L(retry?'retry':on?'on':'off')
 micLabel()
}
function playSound(k){
 if(!on||q.quiet||ac?.state!=='running'||away||job||G.reading()||k===0&&honked)return
 try{
  if(k===0)honked=true
  const s=ac.createBufferSource(),r=24000
  s.buffer=ac.createBuffer(1,r*2.8,r)
  soundAt(s.buffer.getChannelData(0),r,0,k)
  s.connect(ac.destination);s.start()
 }catch{lost(ac)}
}
function lost(a){
 if(a!==ac)return
 hush();on=false;retry=true;soundLabel();invalidate()
}
function listen(test=false){
 if(!on||away||job||document.hidden||G.reading()||q.quiet)return
 if(ac?.state==='running')return
 if(ac)hush()
 let a
 try{
  G.loud(true);a=ac=new(window.AudioContext||window.webkitAudioContext)()
  const src=a.createBufferSource();src.buffer=a.createBuffer(1,1,a.sampleRate);src.connect(a.destination);src.start()
  const before=a.currentTime
  a.onstatechange=()=>{if(a===ac&&!away&&(a.state==='interrupted'||a.state==='closed'||a.state==='suspended'&&a.currentTime>before))lost(a)}
  a.resume().then(()=>{
   if(a!==ac||a.state!=='running')return
   if(test||holding())voices()
  }).catch(()=>lost(a))
  setTimeout(()=>{if(a===ac&&(a.state!=='running'||a.currentTime<=before))lost(a)},1400)
 }catch{lost(a||null)}
}
function voices(){
 if(!on||q.quiet||now()-sounded<.55||ac?.state!=='running')return
 sounded=now()
 const a=q.joints.map(v=>v.k),top=a[a.length-1]
 for(const k of new Set([top,...a.filter(k=>k===0||k===1||k===6)]))playSound(k)
}
S.onclick=()=>{
 if(job||away)return
 on=!on;retry=false;invalidate()
 if(on)listen(true);else hush()
 soundLabel()
}
mic.onclick=async()=>{
 if(stream||asking)return muteMic()
 if(!on||away||job||G.reading()||q.quiet)return
 listen()
 if(!ac)return
 const id=++listenID
 asking=true;micLabel()
 set('#speech',L('local'))
 try{
  const feed=await navigator.mediaDevices.getUserMedia({audio:true})
  if(id!==listenID||!on||!ac||away||job||G.reading()){
   feed.getTracks().forEach(t=>t.stop())
   if(id===listenID)muteMic()
   return
  }
  asking=false;stream=feed
  analyser=ac.createAnalyser();analyser.fftSize=512
  ac.createMediaStreamSource(feed).connect(analyser)
  feed.getAudioTracks()[0].onended=()=>{if(feed===stream)muteMic()}
  micLabel();refresh()
 }catch{if(id===listenID){muteMic();set('#speech',L('noMic'))}}
}
const samples=new Uint8Array(512)
function breath(){
 if(!analyser||now()-breathAt<2.6)return
 analyser.getByteTimeDomainData(samples)
 let power=0
 for(const n of samples)power+=(n-128)**2
 if(power/samples.length>27){breathAt=now();q.after=0;playSound(1)}
}
// The animation may sleep entirely. Holding is optional and independent of sharing.
let data,q,mode='sample',basis=null,task='',selected=0,editMode='',href='',bad=''
let hand=null,latched=false,keys=new Set(),raf=0,last=0,carry=0,exit=0,focusBefore
let I=$('#status'),B=$('#link'),watch
function holding(){return !!hand||latched||keys.size>0}
function stop(){cancelAnimationFrame(raf);last=raf=0}
function clearHand(){
 const old=hand;hand=null
 if(old)try{C.releasePointerCapture(old.id)}catch{}
}
function release(){
 clearHand();keys.clear();latched=false;holdLabel()
}
function holdLabel(){
 H.textContent=L(latched?'rest':q?.joints.length>1?'startMany':'start')
 H.setAttribute('aria-pressed',String(latched))
}
function react(){
 q.after=0
 if(!q.quiet&&!stream){
  const text=L('h'+q.joints[q.joints.length-1].k)
  if($('#speech').textContent!==text)set('#speech',text)
 }
 if(!q.quiet){listen();voices()}
 refresh()
}
function render(){
 if(q.still){q.held=Number(holding());q.after=q.held?8:0}
 scene(C.getContext('2d'),q,street,undefined,1,ease(exit))
}
function awake(){return !away&&!job&&!document.hidden&&!G.reading()&&q}
function refresh(){
 if(!awake())return
 render()
 if(!raf&&(!calm.matches&&(mode!=='empty'||exit<1)||stream))raf=requestAnimationFrame(tick)
}
function tick(ms){
 raf=0
 if(!awake())return
 const dt=last?min(.12,(ms-last)/1000):0
 const slow=q.joints.length>5||(!holding()&&q.t>3&&!q.grab)
 if(last&&dt<(slow?.048:.03)){raf=requestAnimationFrame(tick);return}
 last=ms
 breath()
 if(!calm.matches){
  carry+=dt
  const target=hand?.target??(Number(keys.has('ArrowRight'))-Number(keys.has('ArrowLeft')))
  while(carry>=step){
   carry-=step
   const was=q.grab
   advance(q,q.joints.length,holding(),target)
   if(!was&&q.grab){
    if(!stream&&$('#speech').textContent!==L('catch'))set('#speech',L('catch'))
   }
   if(mode==='empty')exit=K(exit+step*1.32)
  }
  render()
 }
 if(!calm.matches&&(mode!=='empty'||exit<1)||stream)raf=requestAnimationFrame(tick)
 else last=0
}
C.onpointerdown=e=>{
 if(hand||e.button||!e.isPrimary||!awake()||mode==='empty'||data[2]===2)return
 const b=C.getBoundingClientRect()
 if(e.clientX<13||e.clientX>innerWidth-13)return
 try{C.setPointerCapture(e.pointerId)}catch{return}
 hand={id:e.pointerId,x:e.clientX,w:b.width,target:0}
 react()
}
C.onpointermove=e=>{
 if(hand?.id!==e.pointerId)return
 hand.target=limit((e.clientX-hand.x)/max(55,hand.w*.31),1)
}
function off(e){
 if(hand?.id!==e.pointerId)return
 if(e.type==='pointerup'&&on&&!q.quiet&&awake()){
  const a=ac
  if(!a)listen(true)
  else if(a.state==='suspended'){
   try{a.resume().then(()=>{if(ac===a)voices()}).catch(()=>lost(a))}
   catch{lost(a)}
  }
 }
 clearHand();refresh()
}
C.onpointerup=C.onpointercancel=C.onlostpointercapture=off
addEventListener('blur',()=>{release();refresh()})
H.onclick=()=>{latched=!latched;holdLabel();if(latched)react();else refresh()}
H.onkeydown=e=>{
 if(calm.matches||q.quiet||!['ArrowRight','ArrowLeft'].includes(e.key)||e.altKey||e.ctrlKey||e.metaKey)return
 e.preventDefault()
 if(!keys.has(e.key)){keys.add(e.key);react()}
}
H.onkeyup=e=>{if(keys.delete(e.key))refresh()}
H.onblur=()=>{if(keys.size){keys.clear();refresh()}}
let previousJoin=null
function reset(v,m,from=null,edit='',prior=null){
 previousJoin=prior
 stop();release();hush()
 data=v;lang=v[1];mode=m;basis=from;editMode=edit
 q=rig(v,crypto.getRandomValues(new Uint32Array(1))[0],calm.matches)
 if(m==='empty')q.t=3
 exit=m==='empty'&&calm.matches?1:0
 carry=0;honked=false;retry=false;sounded=-5
 if(q.quiet||m==='empty')on=false
 document.documentElement.lang=lang?'es':'en';document.title=L('title')
 set('h1',L(v[2]===2?'got':q.quiet?'quietTitle':'title'))
 invalidate();clearShare();ui();refresh()
}
function btn(group,k,fn,main=false){
 const b=el('button');b.type='button';b.textContent=L(k);b.onclick=fn
 if(main)b.className='main'
 $(group).append(b);return b
}
function listText(){
 const list=data[3].map(r=>{
  const key=(q.quiet?'k':'a')+r[2]
  return L(key)+(r[3]?'\n\u2068'+r[3]+'\u2069':'')
 })
 if(data[2]===2)list.push(L('both'))
 return list.join('\n\n')
}
function big(){
 stop();release();hush()
 G.bigger(listText())
 const d=$('#bigger')
 if(!d.dataset.fit){G.fit(d);d.dataset.fit='yes'}
 d.setAttribute('aria-label',L(data[3].length>1?'list':'big'))
 set('#bigger button',L('close'));$('#giftWords').focus({preventScroll:true});$('#giftWords').scrollTop=0
 d.onclose=()=>{set('#giftWords','');refresh()}
}
function focusTitle(){$('h1').focus({preventScroll:true});scrollTo(0,0)}
function ui(){
 const a=data[3],top=a[a.length-1],many=a.length>1
 const shared=data[2]===2,empty=mode==='empty',post=mode==='ready'||empty
 $('#actions').replaceChildren();$('#tools').replaceChildren()
 set('#bad',bad?L(bad):'')
 set('#privacy',L('privacy'))
 for(const s of ['#draftHelp a','#help a'])set(s,L('safe'))
 show('#help',severity(data)===2)
 show('#sound',!q.quiet&&!empty);soundLabel()
 show('#post',post);set('#send',L('send'))
 show('#play',!empty);show('#hold',!shared);holdLabel()
 set('#watch',empty||shared?'':L('watch'))
 holdHint()
 const speech=empty?'empty':''
 set('#speech',data[2]===1&&!empty?L('thanks'):speech?L(speech):'')
 let description=empty?L('empty'):listText()
 if(!empty&&many){
  const level=severity(data)
  const item=level?[...a].reverse().find(r=>tone(r[3])===level):top
  const name=L((q.quiet?'k':'a')+item[2])
  description=(item===top?L('top',{item:name}):name)+(item[3]?'\n\u2068'+item[3]+'\u2069':'')
 }
 C.setAttribute('aria-label',description)
 show('#tag',!empty&&(!!top[3]||many))
 set('#tag',L(many?'list':'look'));$('#tag').onclick=big
 if(mode==='sample')btn('#actions','new',()=>open('new'),true)
 if(mode==='open'&&data[2]===0){
  if(q.paper)btn('#actions','got',()=>reply(2),true)
  else{
   btn('#actions',q.quiet?'quietBack':'thanks',()=>reply(1),true)
   if(a.length<9)btn('#actions',q.quiet?'quietAdd':'add',()=>open('add'))
  }
 }
 if(post&&url(data).length>1800){
  const note=el('p');note.className='fine';note.textContent=L('long')
  $('#tools').append(note);btn('#tools','saveLink',linkFile)
 }
 if(post&&editMode)btn('#tools','edit',()=>open(editMode,true))
 if(post&&basis)btn('#tools','undo',()=>{
  bad=''
  if(previousJoin)reset(...previousJoin)
  else reset(basis,'open')
  focusTitle()
 })
 if(!q.paper&&!data[2]&&(many||mode==='open')){
  btn('#tools','join',()=>open('join'))
 }
 if(mode==='open'&&data[2]===1)btn('#actions','new',()=>open('new'),true)
}
function reply(code){
 if(job)return
 const v=[1,lang,code,data[3]]
 bad='';reset(v,code===1?'empty':'ready',data)
 $('#send').focus({preventScroll:true});send()
}
function clearShare(){
 watch?.disconnect()
 const i=I.cloneNode(false),b=B.cloneNode(false)
 I.replaceWith(i);B.replaceWith(b);I=i;B=b;B.hidden=true;B.value='';B.setAttribute('aria-label',L('copy'))
 if(lang){
  const map=new Map(['copy2','copied','show','hand'].map(k=>dict.get(k)))
  watch=new MutationObserver(()=>{
   for(const x of [I,...I.querySelectorAll('button')])for(const node of x.childNodes)
    if(node.nodeType===3&&map.has(node.data))node.data=map.get(node.data)
   if(!B.hidden)B.setAttribute('aria-label',L('manual'))
  })
  watch.observe(I,{childList:true,subtree:true})
 }
}
function send(){
 if(job||away||!['empty','ready'].includes(mode))return
 muteMic();clearShare();G.send(url(data),{info:I,box:B})
}
$('#send').onclick=send
async function linkFile(){
 if(job||away||G.reading())return
 muteMic()
 const x=data,f=new File([url(x)],L('filename'),{type:'text/plain'})
 try{
  const files=[f]
  if(navigator.canShare?.({files})){await navigator.share({files});return}
 }catch(e){if(e.name==='AbortError')return}
 if(x!==data||away)return
 const a=el('a'),src=URL.createObjectURL(f)
 a.download=f.name;a.href=src;document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(src),60000)
}
function invalidate(){file=prepared=null;F.textContent=L('film')}

let source
function choose(k){
 selected=k
 for(const [i,b] of [...$('#choices').children].entries())b.setAttribute('aria-pressed',String(i===k))
 set('#write',L(k===9?'paper':'label'))
}
function previewIcons(){
 for(const [k,c] of [...document.querySelectorAll('#choices canvas')].entries()){
  use(c.getContext('2d'),()=>{
   const [w,,h]=types[k]
   g.clearRect(0,0,200,111)
   const z=min(186/w,101/h);at(100,55+z*h/2,z)
   thing(k,1,0,2,0,true,false);up()
  })
 }
}
function draftCare(){
 const s=$('#words').value.slice(0,2800)
 const prior=task==='add'||task==='join'?source:null
 show('#draftHelp',!!prior&&severity(prior)===2||task!=='join'&&tone(s)===2)
 set('#error','')
}
function open(k,edit=false){
 if(job||away||G.reading())return
 stop();release();hush()
 task=k;source=edit?basis:data
 const join=k==='join',a=data[3],r=a[a.length-1]
 set('#heading',L(join?'join':k==='new'?'maker':'extra'))
 set('legend',L(k==='new'?'pick':'extra'));set('#combine label',L('paste'))
 set('#done',L(join?'merge':'ready'));set('#back',L('undo'))
 show('#pick',!join);show('#combine',join)
 $('#other').value='';$('#words').value=edit?r[3]:''
 const group=$('#choices');group.replaceChildren()
 if(!join){
  for(let i=0;i<(k==='new'?10:9);i++){
   const b=btn('#choices','k'+i,()=>choose(i))
   const c=el('canvas');c.width=200;c.height=111;c.setAttribute('aria-hidden','true')
   b.prepend(c)
   if(i===9)b.className='parcel'
  }
  previewIcons()
  choose(edit?r[2]:k==='new'?0:(r[2]+1)%9)
 }
 draftCare()
 $('#privacyHere').append($('#privacy'))
 focusBefore=document.activeElement
 D.showModal();D.scrollTop=0
 if(join)$('#other').focus();else if(edit)$('#words').focus()
 else group.children[selected].focus()
}
D.oninput=draftCare
$('#words').oncompositionend=draftCare
G.fit(D)
$('#back').onclick=()=>D.close()
let sending=false
D.addEventListener('close',()=>{
 if(D.open)return
 $('#words').value=$('#other').value=''
 show('#draftHelp',false);set('#error','')
 $('#privacyHome').append($('#privacy'))
 if(sending){sending=false;focusTitle()}
 else if(focusBefore?.isConnected)focusBefore.focus({preventScroll:true})
 refresh()
})
$('#done').onclick=()=>{
 try{
  let out
  if(task==='join')out=union(source,other($('#other').value))
  else{
   const text=$('#words').value.trim().replace(/[\r\n\t]+/g,' ')
   const prev=task==='new'?[]:source[3]
   if(prev.length>=9)throw 'full'
   const gen=prev.length?prev[prev.length-1][1]+1:0
   out=check([1,lang,0,[...prev,[uid(),gen,selected,text]]])
  }
  sending=true
  const joined=task==='join'
  bad='';D.close()
  const prior=joined?[data,mode,basis,editMode,previousJoin]:null
  reset(out,'ready',task==='new'?null:source,joined?'':task,prior)
  if(joined)set('#speech',L('joined'))
 }catch(e){
  set('#error',L(['missing','same','returned','wrong','length','short','full'].includes(e)?e:'broken'))
  $(task==='join'?'#other':'#words').focus()
  $('#error').scrollIntoView({block:'nearest'})
 }
}

addEventListener('resize',()=>{
 if(hand&&abs(C.getBoundingClientRect().width-hand.w)>1)clearHand()
 refresh()
})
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
  for(const q of [audio,video])try{if(q&&q.state!=='closed')q.close()}catch{}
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
  signal.removeEventListener('abort',closeCodecs);closeCodecs()
  canvas.width=canvas.height=0
 }
}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(file!==f)return
 let b=el('a');b.href=URL.createObjectURL(f);b.download=f.name
 document.body.append(b);b.click();b.remove()
 setTimeout(()=>URL.revokeObjectURL(b.href),60000)
 I.textContent=L('nothing')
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
     const index=floor(t*spec.fps)
     if(index!==lastFrame){lastFrame=index;movie(g,t,x);progress(t/seconds)}
     id=requestAnimationFrame(frame)
    }catch{cancel()}
   }
   frame()
  }catch{cancel()}
 })
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||!['ready','empty'].includes(mode))return
 if(file)return share(file)
 let ready=prepared,x=ready?.x||cinema(data,false,calm.matches);x.enabled=true
 if(plan===undefined){I.textContent=L('loading');return}
 clearShare()
 let token=job=new AbortController(),signal=token.signal,rec,timeout,
  controls=[...document.querySelectorAll('input,button,textarea,select')].filter(b=>b!==F&&!b.disabled)
 function done(){
  if(job!==token)return
  clearTimeout(timeout);G.close(rec);job=null;controls.forEach(b=>b.disabled=false)
  F.textContent=L(file?'save':prepared?'tap':'film');refresh()
 }
 signal.addEventListener('abort',done,{once:true})
 let previous=-1
 function progress(p){
  p=round(K(p)*100)
  if(token!==job||signal.aborted||p===previous)return
  previous=p
  clearTimeout(timeout)
  timeout=setTimeout(()=>{if(token===job){token.abort();I.textContent=L('fail')}},45000)
  F.textContent=L('cancelFilm',{n:p})
 }
 release();controls.forEach(b=>b.disabled=true);progress(0);stop();hush()
 try{
  let mime=['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4'].find(s=>window.MediaRecorder?.isTypeSupported?.(s))
  if(mime)try{
   rec=new(window.AudioContext||window.webkitAudioContext)();rec.resume().catch(()=>{})
  }catch{}
  let sound=ready?.sound,blob
  if(!sound){
   ;[sound]=await Promise.all([score(x),fonts,artReady])
   if(signal.aborted)return
   x.pic=street;if(plan&&plan.how!=='fast'){prepared={x,sound};return}
  }

  prepared=null
  if(signal.aborted)return
  if(plan)try{
   blob=(await plan.lib.film({...spec,seconds,sound,signal,onProgress:progress,draw:(g,t)=>movie(g,t,x)})).blob
  }catch{if(signal.aborted)return}
  if(!blob?.size&&window.VideoEncoder&&window.AudioEncoder)try{
   blob=await fixedWebm(x,sound,signal,progress)
  }catch{if(signal.aborted)return}
  if(!blob?.size&&rec?.state==='running'&&mime)blob=await live(x,rec,sound,mime,signal,progress)
  if(!blob?.size)throw 0
  if(!signal.aborted)file=new File([blob],L(blob.type.startsWith('video/webm')?'webm':'mp4'),{type:blob.type})
 }catch{if(!signal.aborted)set('#status',L('fail'))}
 finally{done()}
}
function load(){
 href=location.href
 job?.abort();if(D.open)D.close()
 $('#bigger[open]')?.close()
 bad='';on=false
 if(href.includes('#')||/\/you(?:\/index\.html|\/)?$/.test(location.pathname)){
  try{
   const v=location.hash.length<=4097?check(G.read()):other(location.origin+'/es/holdthis/you/#'+G.seal(G.payload(96256)))
   reset(v,'open');return
  }catch{bad='broken'}
 }
 reset(sample(home),'sample')
}
function moved(){if(location.href!==href)load()}
addEventListener('popstate',moved);addEventListener('hashchange',moved)
G.nap(()=>{away=true;job?.abort();release();stop();hush()},()=>{away=false;moved();refresh()})
function holdHint(){
 H.title=L(calm.matches||q.quiet?'stillKeys':'keys')
 set('#how',H.title)
}
function motion(){
 release();stop();job?.abort();invalidate();holdHint()
 q=rig(data,319,calm.matches);q.t=3
 if(mode==='empty')exit=1
 refresh()
}
if(calm.addEventListener)calm.addEventListener('change',motion)
else calm.addListener?.(motion)
fonts.then(refresh)
load()
const demo=cinema([1,home,0,[0,1,3,5].map((k,i)=>[i,i,k,''])],true)
window.holdthis={seconds:12,draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)poster(ctx,home,t<0)
 else{demo.pic=street;movie(ctx,Number.isFinite(t)?t:0,demo)}
}}
})()
