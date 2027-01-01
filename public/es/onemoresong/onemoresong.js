/* One more song. The dance is over, the chairs are up on the tables and a mouse is sweeping, and somebody asks for one more. A tortoise with an accordion always says yes. Two names are on the dance cards; it’s a kitchen waltz, everybody takes their shoes off, and whoever the link goes to can leave theirs by the stage, and ask again. The music is written for it and made on the phone. It never says who the two of them are to each other, and one name on its own dances very well: pointcast.xyz/onemoresong/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 C=$('#hall'),W=$('#work'),M=$('#more'),F=$('#film'),I=$('#status'),B=$('#link'),S=$('#sound'),Q=$('#closet'),
 {PI,sin,cos,abs,floor,round,min,max,exp,sqrt}=Math,tau=2*PI,seconds=18,
 K=(x,a=0,b=1)=>max(a,min(x,b)),E=x=>K(x)**2*(3-2*K(x)),mix=(x,y,t)=>x+(y-x)*t,
 now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion: reduce)'),
 home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/'))
let lang=home
const dict=new Map(`home pointcast|pointcast
title one more song|la última y nos vamos
call one more song|una más
off sound off|sin audio
on sound on|sonido
retry retry sound|reintentar
broken part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
late the chairs are up on the tables.|las sillas ya están sobre las mesas.
yes the tortoise sighs and puts his arm back in the sleeve.|la tortuga suspira y vuelve a meter el brazo en la manga.
yes2 that little sigh again.|otra vez ese suspiro.
yes3 a nod. the mouse has the best view.|dice que sí con la cabeza. la ratona tiene el mejor sitio.
yes4 a sigh. a little tug at the cuff.|un suspiro. un tironcito en la manga.
yes5 he knows one more.|se sabe otra.
turn the accordion opens. a turn across the floor.|se abre el acordeón. una vuelta por el salón.
pause pause|pausa
resume resume|seguir
first the mouse sweeps in threes.|la ratona barre a ritmo de vals.
watch the mouse leans on her broom.|la ratona se apoya en la escoba.
coat somebody came back, coat buttoned all the way up.|alguien volvió con el abrigo abrochado hasta arriba.
lamp half the light is in the floorboards.|la mitad de la luz está en el piso.
sleep the tortoise is asleep. the accordion breathes in and out.|se durmió la tortuga. el acordeón respira.
return start over|reiniciar
make make a card|crear tarjeta
purpose pick who dances. friends can sign with their shoes.|elige quién baila. cada quien puede firmar con sus zapatos.
start who’s dancing?|¿quién baila?
name a name · 16 letters|un nombre · 16 letras
other another name if you like · 16 letters|otro nombre si quieres · 16 letras
banner on the paper banner · 60 letters|en la pancarta de papel · 60 letras
pick choose a dancer|elige quién baila
change change this dancer · {animal}|cambiar · {animal}
next hang it up|colgar
back go back|volver
close close|listo
edit change it|cambiar
private the whole card is in the link. anyone who has it can read it.|la tarjeta va entera en el enlace. quien lo tenga puede leerla.
nameErr a name, up to 16 letters.|un nombre de hasta 16 letras.
lineErr a line for the banner, up to 60 letters.|una frase de hasta 60 letras para la pancarta.
short a little shorter, please, so it fits in the link.|un poquito más corto para que quepa en el enlace.
stage by the stage|junto al escenario
shoes leave your shoes|dejar zapatos
shoeName name on the tag · optional · 16 letters|nombre en la etiqueta · opcional · 16 letras
which pick a pair|elige un par
tie leave this pair|dejar este par
round send it around|pasar al chat
explain this link is for the people signing. pass on the newest link, with everybody’s shoes.|este enlace es para firmar. pasa el más reciente con todos los zapatos.
split two links came back?|¿dos enlaces?
paste paste the other signing link here. this keeps the shoes from both links.|pega aquí el otro enlace para firmar. así se juntan los zapatos de ambos enlaces.
otherlink the other signing link|el otro enlace para firmar
join join the links|unir enlaces
joined together now. pass on this link.|ya están juntos. pasa este enlace.
same those shoes are here already.|esos zapatos ya están aquí.
wrong that’s a different hall. nothing changed.|es otro salón. nada cambió.
wrongType that one opens the door. use the link for signing.|ese abre la puerta. usa el enlace para firmar.
missing try the whole signing link, right to the end.|prueba con el enlace para firmar completo, hasta el final.
conflict two different tags on the same pair. both links are unchanged.|hay dos etiquetas distintas en el mismo par. los dos enlaces siguen igual.
full the edge of the stage is full. both links are unchanged.|ya no queda sitio junto al escenario. los dos enlaces siguen igual.
added {name}, your shoes are by the stage. send this link back to the chat.|{name}, tus zapatos ya están junto al escenario. devuelve este enlace al chat.
changed more shoes by the stage. use the updated link.|llegaron más zapatos. usa el enlace nuevo.
door get it ready to send|preparar envío
final the door’s open|la puerta está abierta
how this link opens the hall. send it with the shoes you see here.|este enlace abre el salón. mándalo con los zapatos que ves aquí.
listen the video has music.|el video lleva música.
preview open the door|abrir puerta
again back to the links|a los enlaces
send send it|enviar
film as a video|en video
record tap to record|grabar
save send or save|compartir
cancel cancel · {n}%|parar · {n} %
fail no video this time. try the link.|no salió el video. prueba con el enlace.
download nothing saved? open this page in your browser.|¿no se guardó? abre la página en tu navegador.
mp4 one-more-song.mp4|la-ultima.mp4
webm one-more-song.webm|la-ultima.webm
big in large letters|letra grande
tags the little tags|las etiquetas
pair {name} · {shoes}|{name} · {shoes}
names {a} & {b}|{a} y {b}
playing an accordion waltz in a village hall under a mirror ball.|un vals de acordeón bajo una bola de espejos en el salón del pueblo.
hall after midnight in a village hall. a mouse sweeps under a mirror ball. an old tortoise has one arm out of his jacket, his accordion on his knee.|pasada la medianoche en el salón del pueblo. una ratona barre bajo una bola de espejos. una tortuga muy vieja, con un brazo fuera de la manga, tiene el acordeón en las rodillas.
duet {a} and {b} turn slowly across the floor.|{a} y {b} dan vueltas despacito por la pista.
solo {a} turns slowly across the floor, eyes closed.|{a} da vueltas despacito por la pista, con los ojos cerrados.
dark one bulb, the moon in the high window and the accordion breathing.|un foco, la luna en lo alto del ventanal y el acordeón que respira.
turnLeft turn left|izquierda
turnRight turn right|derecha
lost a picture didn’t load.|no se cargó una imagen.
example the kitchen was just big enough.|cabíamos justo en la cocina.
a0 the red fox|el zorro
a1 the rabbit|el conejo
a2 the bear|el oso
a3 the cat|el gato
a4 the badger|el tejón
a5 the sheep|la oveja
a6 the duck|el pato
a7 the hound|el perro
a8 the red panda|el panda rojo
a9 the lion|el león
a10 the otter|la nutria
a11 the hedgehog|el erizo
s0 yellow rubber boots|botas de lluvia amarillas
s1 one sandal and one house slipper|una sandalia y una pantufla
s2 shoes that know the steps|zapatos que se saben los pasos
s3 the good brown shoes|los zapatos cafés de vestir
s4 green sneakers|tenis verdes
s5 pink heels|tacones rosas
s6 brown hiking boots|botas de montaña cafés
s7 navy blue loafers|mocasines azul marino
s8 bright orange clogs|zuecos naranjas
s9 shoes with little bows|zapatos con moño
s10 roller skates|patines
s11 red shoes with ribbons|zapatos rojos con lazo
s12 shoes with buckles on|zapatos con hebilla
s13 purple lace-up boots|botas moradas
s14 pom-pom slippers|pantuflas con pompones
s15 silver dancing shoes|zapatos de plata
box copy link|copiar
copy copy the link|copiar enlace
show show the link|ver enlace
copied link copied |enlace copiado 
manual the link. use copy, or press and hold|el enlace. mantén el dedo encima para copiarlo
press use copy or press and hold|mantén el dedo encima para copiar
left Lu|Lu
right Sam|Sam
g0 Mo|Mo
g1 Jo|Jo
g2 Kit|Cris
g3 Sol|Sol
g4 Bea|Bea
g5 Pip|Pep
g6 Ray|Luz
loading the hall lights are coming on.|se encienden las luces del salón.
reload try the pictures again|volver a cargar
audioOnly the music can play without the picture.|puedes escuchar la música sin la imagen.
fresh keep the new link before leaving. the address bar couldn’t be updated.|guarda el nuevo enlace antes de salir. no se pudo actualizar la dirección.
unsigned your shoes are by the stage. send this link back to the chat.|tus zapatos ya están junto al escenario. devuelve este enlace al chat.
duplicate that name is on a tag. leave another pair?|ese nombre ya está en una etiqueta. ¿dejas otro par?
another leave another pair|dejar otro par
noRoom there’s no more room by the stage. your pair hasn’t been added.|no queda sitio junto al escenario. no se añadió tu par.
rest the accordion is quiet.|el acordeón descansa.
restOne {a} on the dance floor.|en la pista, {a}.
restTwo {a} and {b} on the dance floor.|en la pista, {a} y {b}.
guide turn on the floor|girar en la pista
drag drag across the floor or use these buttons.|desliza el dedo por la pista o usa estos botones.
filmMissing the video needs the missing picture. try loading it again.|falta una imagen para el video. vuelve a cargarla.
`.trimEnd().split('\n').map(s=>{let i=s.indexOf(' ');return [s.slice(0,i),s.slice(i+1).split('|')]})),
 tr=(l,k,p={})=>dict.get(k)[l].replace(/\{(\w+)\}/g,(_,x)=>p[x]),L=(k,p)=>tr(lang,k,p),
 iso=s=>'\u2068'+s+'\u2069',nameOf=(r,l=lang)=>r[1].length===2?tr(l,'names',{a:iso(r[1][0][1]),b:iso(r[1][1][1])}):iso(r[1][0][1]),
 sample=l=>['midnightsong',[[0,tr(l,'left')],[1,tr(l,'right')]],tr(l,'example'),[0,4,2,1,9,10,11].map((s,i)=>['sampleguest'+i,s,tr(l,'g'+i)])]
const demo=sample(home)
function random(s){return()=>{s=Math.imul(s,1664525)+1013904223>>>0;return s/4294967296}}

// The room and each pair have their own identity. No address book, cookies or storage.
const route=location.origin+'/es/onemoresong/you/#',packet=(r,d=0)=>[1,lang,d,r],
 link=(r,d)=>route+G.write(packet(r,d)),fits=r=>G.write([1,0,0,r]).length<=4000,
 key=s=>typeof s==='string'&&/^[\da-z]{12}$/.test(s),
 clean=s=>s.normalize().replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff]/gu,'').trim().replace(/\s+/gu,' '),
 valid=(s,n)=>typeof s==='string'&&s.length<=1024&&s===clean(s)&&G.letters(s).length<=n&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&!/[\p{Cc}\ud800-\udfff]/u.test(s),
 arr=(x,n)=>Array.isArray(x)&&x.length===n,num=(i,n)=>Number.isInteger(i)&&i>=0&&i<n,
 same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
function id(){
 let a=crypto.getRandomValues(new Uint8Array(12))
 return Array.from(a,x=>(x%36).toString(36)).join('')
}
function check(x){
 if(!arr(x,4)||x[0]!==1||!num(x[1],2)||!num(x[2],2))throw 0
 let r=x[3]
 if(!arr(r,4)||!key(r[0])||!valid(r[2],60)||!arr(r[1],1)&&!arr(r[1],2))throw 0
 if(!r[1].every(a=>arr(a,2)&&num(a[0],12)&&valid(a[1],16)))throw 0
 let a=r[3]
 if(!Array.isArray(a)||a.length>20||!a.every(p=>arr(p,3)&&key(p[0])&&num(p[1],16)&&(p[2]===''||valid(p[2],16))))throw 0
 if(new Set(a.map(p=>p[0])).size!==a.length||!fits(r))throw 0
 return x
}
function pasted(s){
 if(s.length>4600)throw 0
 let u=new URL(s.trim())
 if(u.origin!==location.origin||!/^\/(?:es\/)?onemoresong\/you(?:\/index\.html|\/)?$/.test(u.pathname)||u.hash.length>4097)throw 0
 let h=u.hash.slice(1)
 for(let i=0;i<2&&h.includes('%');i++)h=decodeURIComponent(h)
 let m=h.match(/^v2_([\w-]+)_end(?:[?&](?:utm_\w+|fbclid|gclid|igsh|igshid|twclid)=[\w.%+&=-]*)?[\s.,!?:;)\]}'"’”。，、…»›」』】）〉》،؛؟]*$/u)
 if(!m)throw 0
 let b=atob(m[1].replace(/-/g,'+').replace(/_/g,'/'))
 let x=check(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(b,c=>c.charCodeAt(0)))))
 if(G.write(x)!=='v2_'+m[1]+'_end')throw 0
 return x
}
function union(r,x){
 if(x[2])throw 'wrongType'
 let s=x[3]
 if(!same(r.slice(0,3),s.slice(0,3)))throw 'wrong'
 let map=new Map(r[3].map(p=>[p[0],p]))
 for(let p of s[3]){
  if(map.has(p[0])&&!same(p,map.get(p[0])))throw 'conflict'
  map.set(p[0],p)
 }
 if(map.size>20)throw 'full'
 if(map.size===r[3].length)return r
 let a=[...r.slice(0,3),[...map.values()].sort((a,b)=>a[0]<b[0]?-1:1)]
 if(!fits(a))throw 'short'
 return a
}

let room=demo,mode='',here,signing=false,preview=false,channel,away=false,job=null,file,prepared,
 raf=0,last=0,clock=0,songs=0,playing=false,paused=false,offset=0,base=0,seed=0,beat=.625,
 angle=0,turns=[0,0],feet=[0,0],pointers=new Map(),draft,chosen=0,
 sound=null,retry=false,source,watch,music
const pics={},assets=['hall','faces','coats','stage','shoes']
const core=assets.slice(0,4),complete=()=>core.every(n=>pics[n]?.ok)
const pending=()=>core.some(n=>!pics[n]?.ok&&!pics[n]?.failed)
const needsShoes=()=>room[3].length>0||mode==='sign'
const required=()=>needsShoes()?assets:core
let pictures
let c
function use(ctx,f){let old=c;c=ctx;c.save();c.lineCap=c.lineJoin='round';try{f()}finally{c.restore();c=old}}
function at(x=0,y=0,z=1,a=0,h=z){c.save();c.translate(x,y);c.rotate(a);c.scale(z,h)}
function pop(){c.restore()}
function rect(f,x,y,w,h){c.fillStyle=f;c.fillRect(x,y,w,h)}
function oval(f,x,y,w,h=w){c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fillStyle=f;c.fill()}
function stroke(f,w,...p){
 c.beginPath();c.moveTo(p[0],p[1])
 if(p.length===4)c.lineTo(...p.slice(2));else c.quadraticCurveTo(...p.slice(2))
 c.strokeStyle=f;c.lineWidth=w;c.stroke()
}
function glow(f,x,y,w,h=w){
 at(x,y,w,0,h);let a=c.createRadialGradient(0,0,0,0,0,1)
 a.addColorStop(0,f);a.addColorStop(1,f.slice(0,7)+'00');rect(a,-1,-1,2,2);pop()
}
function sprite(n,i,cols,rows,x,y,w,h=w){
 let q=pics[n];if(!q?.ok)return
 let a=(q.naturalWidth||q.width)/cols,b=(q.naturalHeight||q.height)/rows
 c.drawImage(q,i%cols*a,floor(i/cols)*b,a,b,x-w/2,y-h/2,w,h)
}
function prop(i,x,y,z=1,r=0,h=z){at(x,y,z,r,h);sprite('stage',i,4,3,0,0,240);pop()}
function shoes(i,x,y,w){sprite('shoes',i,4,4,x,y,w,w*.75)}
function face(i,k,x,y,z=1,a=0){at(x,y,z,a,abs(z));sprite('faces',i*6+k,6,12,0,-54,200,260);pop()}
const dark='#321d29',paper='#fff1c4',gold='#ffc459',red='#852c25',
 cloth=['#226060','#bc3730','#494361','#bb6037','#34586c','#327f78','#a33d38','#42736c','#294861','#883844','#a04729','#1c6164'],
 fur=['#db5a23','#efcfa2','#97502e','#33404a','#787471','#fbefcf','#ffd780','#b4703d','#b73e24','#da893a','#804633','#905436']
function text(s,x,y,n,w,f=dark,serif=false,dir=G.way(s)){
 c.font=serif?'italic '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif'
 c.direction=dir;c.fillStyle=f;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y,w)
}
function wrap(s,x,y,n,w,h,m=3){
 let a=G.fold(s,max(4,floor(w/(n*.52))),m),size=min(n,h/(a.length*1.18))
 a.forEach((v,i)=>text(v,x,y+(i-(a.length-1)/2)*size*1.18,size,w,red,true,G.way(s)))
}

// One shoulder goes round before the other. The far hands are behind both coats.
function limb(x,y,u,v,bend,width,f,end){
 let a=(x+u)/2,b=(y+v)/2+bend
 stroke(dark,width+5,x,y,a,b,u,v);stroke(f,width,x,y,a,b,u,v)
 stroke('#ffefbd42',3,x-3,y-4,a-3,b-6,u-3,v-5)
 oval(dark,u,v,width*.62);oval(end,u,v,width*.54)
}
function dance(r,t,phase,light,spin,extra,lift,step){
 let pair=r[1].length===2,h=phase*tau/3,travel=K(step)
 let x=480+sin(h*.33)*33*travel,y=897+cos(h*.5)*20*travel
 let d=pair?96-light*12:0
 let dancers=r[1].map(([i],j)=>{
  let a=spin+j*PI,b=a+extra[j],dx=cos(b),dz=sin(b)
  let u=x-d*cos(a),v=y-d*sin(a)*.51,s=1-.09*sin(a)
  let beat=phase+j*.09,rock=sin(beat*tau/3),bounce=travel*(5+5*cos(tau*beat+.4))
  let tilt=.052*rock+.025*sin(t*2+j)+lift[j]*.09+(pair?0:.058*travel*sin(h*.5))
  let X=u+tilt*76,Y=v-(93+bounce)*s
  return {u,v,s,dx,dz,i,j,beat,rock,bounce,tilt,X,Y}
 })
 function arm(p,k){
  let {X,Y,dx,dz,s,i,j}=p
  let handX,handY
  if(pair){
   let z=dancers[1-j],a=k*(j?-1:1)
   handX=(X+z.X)/2-33*(dz-z.dz)*a
   handY=(Y+z.Y)/2+15*(dx-z.dx)*a-8-9*sin(h+k*.7)
  }else{
   handX=X+(dx*52-k*dz*85)*s
   handY=Y+dx*k*32-18+20*sin(h+k)
  }
  limb(X-k*(j?-1:1)*dz*34*s,Y,handX,handY,33*s,24*s,cloth[i],fur[i])
 }
 let order=dancers.slice().sort((a,b)=>a.v-b.v)
 for(let p of order){
  let {u,v,s}=p
  glow('#58202b85',u,v,133,24);oval('#3c18295e',u,v,62,9)
  at(u,v,1,0,-.62);c.globalAlpha=.12;oval(cloth[p.i],0,-66,49,70);pop()
 }
 let near=cos(spin)>=0?1:-1
 for(let p of order)arm(p,-near)
 for(let p of order){
  let {u,v,s,dx,dz,i,j,beat,rock,bounce,tilt}=p
  at(u,v,s)
  if(abs(dx)>.17&&![6,11].includes(i)){
   at(-31*dx,-56,dx,rock*.18,1)
   sprite('coats',3*i+2,3,12,0,0,180,150);pop()
  }
  for(let k of [-1,1]){
   let w=PI*(beat+(k>0?1:0)),stride=sin(w)*19*travel
   let x=k*20+stride*dx-5*rock,y=-6-abs(stride)*.21-max(0,cos(w))*travel*10
   limb(k*19,-42-bounce,x,y,0,15,dark,dark)
   at(x,y,1,.12*rock*k);oval(dark,5*dx,0,17,8);oval('#f6c48e',8*dx,-3,6,1.7);pop()
  }
  at(0,-bounce,1,tilt)
  sprite('coats',i*3+(dz<0?1:0),3,12,0,-69,180,150)
  let k=abs(dz)<.32?2:round(Math.acos(K(dz,-1,1))*5/PI)
  face(i,k,dx*3,-148,dx<0?-.97:.97,.09*rock+.075*dx)
  pop();pop()
 }
 for(let p of order)arm(p,near)
}
function player(t,on,fold,sleep){
 at(302,439,.79)
 oval('#281524ad',0,106,100,12)
 prop(0,0,0)
 let sigh=sin(PI*fold),breath=sin(t*(sleep?1.55:3.1))
 prop(sleep?2:1,9+fold*9,-111+sigh*13+(sleep?31:0)+breath*3,.75,-.07+.22*sigh+(sleep?.26:0))
 // A loose sleeve, the bare arm finding the cuff, then the two hands on the ends.
 let w=42+on*16+breath*mix(sleep?7:2,15,on)
 let elbow=-87-13*fold
 prop(3,elbow+17*fold,-8,.68,.53-.88*fold)
 let x=mix(-111,-w-23,fold),y=mix(-69,22,fold)-28*sigh

 at(11,-9+breath*3,1,-.1+breath*.04)
 prop(6,0,0,w/112,0,.71)
 prop(4,-w-17,0,.67);prop(5,w+17,0,.67)
 limb(-76,-41,mix(x,-w-34,fold),mix(y,11,fold),17-59*sigh,24,fold>.5?'#83513e':'#999e4a','#c6bd63')
 limb(57,-33,w+33,9,-1,22,'#724133','#c6bd63')
 pop();pop()
}
function sweep(t,rest){
 let z=sin(t*1.13)*(1-rest)
 at(847+10*z,659,.82)
 oval('#37162673',-13,101,96,9)
 prop(7,0,0,1,.09*z-.15*rest)
 let a=-.32+.33*z+.28*rest,x=-64+z*35
 prop(8,x,-1,1,a)
 limb(3,2,x+sin(a)*36,-37+rest*23,19,17,'#437386','#ba9283')
 limb(-32,9,x-sin(a)*13,13-22*rest,14,14,'#558496','#d39e86')
 pop()
}
function banner(r,l,closing){
 at(493,207+closing*17,1+closing*.065,.082)
 stroke('#492333',4,-303,-105,10,-77,307,-18)
 for(let j of [-1,1]){
  at(j*268,0,j,0,1)
  c.fillStyle='#b94c33';c.fill(new Path2D('M-34 -47H67L42 3L69 51H-31Z'))
  rect('#763432',-22,-44,32,92);pop()
 }
 let h=116+closing*66
 rect('#431a27a8',-271,7-h/2,552,h);rect('#ffe9b8',-276,-h/2,552,h)
 for(let j of [-1,1]){
  stroke('#d67b49',2,-269,j*(h/2-7),269,j*(h/2-7))
  oval('#6f372f',264*j,11-h/2,4)
 }
 if(closing){at();c.globalAlpha=closing;text(nameOf(r,l),0,-52,32,510);pop()}
 wrap(r[2],0,20*closing,42,502,96+16*closing)
 pop()
}
function pairs(r){
 let a=r[3],n=a.length
 let per=n>10?Math.ceil(n/2):n
 a.forEach((p,i)=>{
  let row=floor(i/per),count=min(per,n-row*per),step=min(94,632/count)
  let x=455+(i%per-(count-1)/2)*step,y=(n>10?517:563)+row*65
  at(x,y,step/91,(i%3-1)*.056)
  oval('#31162685',0,14,46,7)
  shoes(p[1],0,-11,85)
  if(!p[2]){pop();return}
  stroke('#e2b084',2,10,1,24,28,0,27)
  at(0,29,1,-.055);rect(paper,-40,-12,80,24)
  text(p[2],0,0,17,74);pop();pop()
 })
}
function bulbs(t,d){
 let bulbs=[]
 for(let j of [-1,1]){
  let x=480+j*784
  stroke('#251728',5,x,-160,480+j*370,187,480,29)
  for(let i=0;i<10;i++){
   let u=(i+.25)/10
   bulbs.push([480+j*(740*u+44*u*u),29+316*u-505*u*u])
  }
 }
 stroke(dark,4,480,-20,480,137);prop(11,480,99,.35,.12*t)
 for(let i=0;i<bulbs.length;i++){
  let [x,y]=bulbs[i],a=1-E((d-(.09+.9*((i*7)%20)/20))/.055)
  if(i===3)a=1
  rect(dark,x-6,y,12,17)
  oval('#41212c',x,y+21,8,11)
  if(!a)continue
  c.save();c.globalAlpha=a
  glow('#ffa5416b',x,y+23,62);glow('#ffd174cf',x,y+21,21);oval('#fff4be',x,y+21,7,10)
  let h=827+145*sin(i*13)
  glow('#ffc06437',x,h,20,129)
  for(let k=0;k<17;k++)oval('#ffe18a3d',x+10*sin(k*13+i),h+71*cos(k*31+i),2+abs(sin(k))*5,2)
  pop()
 }
}
function world(r,l,o){
 let {t,phase=0,level=0,on=0,fold=0,spin=0,extra=[0,0],lift=[0,0],watch=0,coat=0,sleep=false,poster=false,closing=false}=o
 rect('#4d2932',-240,0,1440,1200)
 if(!complete()){
  if(!poster)banner(r,l,closing)
  return
 }
 sprite('hall',0,1,1,480,600,1440,1200)
 if(coat){
  at();c.globalAlpha=coat
  prop(10,870,492,1)
  glow('#ffc07156',839,623,122,61)
  prop(9,874-14*coat,547,.66);pop()
 }
 if(!poster)player(t,on,fold,sleep)
 sweep(t,watch)
 at();c.globalAlpha=level*.69;rect('#070c2b',-240,0,1440,1200);pop()
 if(level){
  glow('#94bbff51',842,219,150*level)
  oval('#fff4cb',841,221,21*level)
  glow('#ffc86b66',490,796,438*level,273*level)
 }
 for(let i=0;i<37;i++){
  let a=t*.11+i*37.5,x=480+580*cos(a),y=310+173*sin(i*32)+28*sin(a)
  oval('#fff9c437',x,y,3+3*abs(sin(a)),6)
 }
 bulbs(t,level)
 if(!poster){banner(r,l,closing);if(pics.shoes?.ok)pairs(r)}
 dance(r,t,phase,level,spin,extra,lift,on)
}
function camera(g,r,l,o,x=480,y=600,z=1){
 use(g,()=>{
  let {width:w,height:h}=g.canvas,s=min(w/960,h/1200)*z
  rect('#180f20',0,0,w,h)
  at(w/2-x*s,h/2-y*s,s);world(r,l,o);pop()
 })
}
function still(g,l){
 use(g,()=>{
  let {width:w,height:h}=g.canvas,s=max(w/1440,h/756)
  at(w/2-480*s,h/2-600*s,s)
  rect('#4d2932',-240,222,1440,756)
  sprite('hall',0,1,1,480,600,1440,1200)
  rect('#180e2055',-240,222,1440,756)
  glow('#ffc86b66',480,722,490,274)
  if(pics.stage?.ok){
   at(480,748,2.04);at(-302,-439);player(.4,0,.5,false);pop();pop()
  }
  rect(gradTitle(),-240,222,1440,298)
  function gradTitle(){
   let m=c.createLinearGradient(0,222,0,520)
   m.addColorStop(0,'#180e20fc');m.addColorStop(.5,'#180e20cc');m.addColorStop(1,'#180e2000')
   return m
  }
  c.shadowColor='#2d1523';c.shadowBlur=15
  text(tr(l,'title'),480,338,l?110:144,1185,paper,true)
  pop()
 })
}
function movie(g,time,r,l){
 let t=K(time,0,seconds)
 let q=(a,d)=>E((t-a)/d),w=max(0,t-3),level=K(w/12)
 let keys=[[0,480,600,1],[2,239,485,1.92],[3.75,303,388,2.48],[5.1,303,388,2.48],[7,480,766,1.85],[9.3,480,778,1.8],[10.8,480,600,1],[11.7,480,600,1],[13.2,456,547,1.42],[14.4,456,547,1.42],[15.6,480,600,1],[18.1,480,600,1]]
 let n=keys.findIndex(k=>k[0]>t),a=keys[n-1],b=keys[n],u=q(a[0],b[0]-a[0])
 let [x,y,z]=[1,2,3].map(i=>mix(a[i],b[i],u))
 let phase=K((t-4.5)*1.92,0,24)
 camera(g,r,l,{t,phase,level,fold:1-q(.4,1.2)+q(3,.9),on:q(4.5,.6)-q(16,1),spin:.08+phase*tau/12,
  watch:q(9,.9),coat:q(10,.7),sleep:t>=16.4,closing:q(14.7,1)},x,y,z)
 if(t<2){
  let k=E(1-t/2)
  use(g,()=>{let w=g.canvas.width,h=g.canvas.height
   for(let j of [-1,1]){
    at(w/2+j*w*(1-k)*.5,0,j,0,1)
    rect('#1b1422',0,0,w/2,h);rect('#6f3b34',3,0,14,h)
    rect('#3e2029',w*.07,h*.2,w*.4,h*.68)
    oval(gold,w*.062,h*.57,w*.022);pop()
   }
  })
 }
}

// Eight bars in three. An answering phrase remembers the opening, even when the key changes.
function score(s,d,film=false,entry=false){
 let rate=film?48000:24000,lead=film?4.5:entry?0:2.25,duration=film?seconds:entry?2.85:lead+d*24+1.25
 let a=new Float32Array(round(rate*duration)),rand=random(s),noise=random(473),wave=new Float32Array(4096)
 let root=[60,62,65,67][s%4]
 for(let i=0;i<wave.length;i++){
  let x=tau*i/4096
  wave[i]=sin(x)+.46*sin(2*x+.2)+.25*sin(3*x)+.19*sin(4*x+.7)+.062*sin(5*x)+.028*sin(7*x)
 }
 function note(t,len,m,vol,treble=true){
  let f=440*2**((m-69)/12)*4096/rate,phase=0,q=261,breath=0
  let start=round(t*rate),n=min(a.length-start,round(len*rate)),attack=rate*(treble?.052:.024),release=rate*min(.134,len*.39)
  let f2=f*(treble?1.0055:.997),w=0
  for(let i=0;i<n;i++){
   if(!(i%96))w=1+.0012*sin(i/rate*32)-.004*exp(-i/(rate*.032))
   phase+=f*w;q+=f2*w;breath+=.2*(noise()*2-1-breath)
   let e=min(1,i/attack,(n-i)/release),u=i/n
   a[start+i]+=vol*e*(1-.2*u)*(.73+.27*sin(PI*u))*(wave[phase&4095]+.63*wave[q&4095]+.095*breath)
  }
 }
 function air(t,len,v,step=false){
  let b=round(t*rate),n=min(a.length-b,round(len*rate)),f=0
  for(let i=0;i<n;i++){
   let x=noise()*2-1,u=i/n
   f+=.13*(x-f)
   a[b+i]+=v*(step?exp(-u*8)*min(1,i/70)*(f+.61*sin(tau*106*i/rate)):sin(PI*u)**2*(f+.21*x)*(.75+.25*sin(46*i/rate)))
  }
 }
 if(entry&&songs>=5){air(.1,1.16,.09);air(1.4,1.28,.07)}
 else if(film||entry){
  for(let [k,m] of [7,2,0].entries())note(.07+.405*k,k===2?1:.43,root+m,.128)
  air(1.4,.62,.13);air(1.83,.32,.115,true)
 }
 if(!entry){
  air(lead-2,.92,.08);air(lead-1.32,.91,.11);air(lead-.4,.23,.15,true)
  // Each beat has a bass or an offbeat chord. The melody can steal half a beat.
  let chords=[[0,4,7],[9,12,16],[5,9,12],[7,11,14],[0,4,7],[5,9,12],[7,11,14],[0,4,7]]
  let tunes=[
   [[4,7,12],[4,2,0],[7,4,7]],
   [[12,11,9],[9,12,16],[9,7,4]],
   [[9,7,5],[5,9,12],[12,9,5]],
   [[2,5,11],[11,9,7],[7,5,2]]]
  let phrase=tunes.map(a=>a[floor(rand()*3)])
  let bars=phrase.concat([phrase[0],phrase[2],rand()<.5?[11,9,7]:[7,2,-1],[0]])
  for(let b=0;b<8;b++){
   let t=lead+3*b*d,c=chords[b],last=b===7
   note(t,d*(last?2.2:.84),root+c[0]-24,.093,false)
   for(let k of last?[0]:[1,2])for(let m of c)note(t+d*k,d*(last?2.56:.57),root+m-12,.032,false)
   let swing=rand()<.55&&!last&&b!==6
   bars[b].forEach((m,j)=>{
    let x=t+j*d,v=.111+.017*cos(b*1.45+j),next=bars[b][j+1]
    if(j===1&&swing){
     note(x,.56*d,root+m,v)
     note(x+.55*d,.43*d,root+m+Math.sign(next-m)*2*(abs(next-m)>2?1:0),v*.77)
    }else note(x,d*(last?2.85:j===0?1.05:.96),root+m,v)
    if(b>=4&&j===0&&!last)note(x,d*.88,root+c[0]-12,.039)
   })
   for(let j=0;j<3;j++)air(t+d*j+(j===2?.076:.018),.16,j===0?.145:.086,true)
   if(film?b<3:songs<=2)air(t+.12,1.68*d,.035)
   air(t+2*d,d*.88,.022)
  }
 }
 // Four unequal returns from the boards, the rafters and the back wall.
 let delays=[.067,.103,.157,.229].map(n=>round(n*rate))
 for(let lag of delays){
  let y=0
  for(let i=lag;i<a.length;i++){
   y+=.48*(a[i-lag]-y)
   a[i]+=.205*y
  }
 }
 for(let i=0;i<a.length;i++)a[i]=.92*Math.tanh(a[i]*1.56)*min(1,(a.length-i)/(.38*rate))
 let b
 try{b=new AudioBuffer({numberOfChannels:1,length:a.length,sampleRate:rate})}
 catch{b=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,rate).createBuffer(1,a.length,rate)}
 b.getChannelData(0).set(a);return b
}
function soundLabel(){
 let live=sound?.state==='running'
 S.textContent=L(retry?'retry':live?'on':'off')
 S.setAttribute('aria-pressed',String(live))
}
function cut(){
 if(source)try{source.stop()}catch{}
 source=null
}
function hush(fail=false){
 if(fail&&playing&&!paused)pauseSong()
 clearTimeout(watch);cut();G.close(sound);sound=null;retry=fail;G.loud(false);soundLabel()
}
function playAudio(){
 if(sound?.state!=='running'||job||away||paused)return
 try{
  cut()
  let b=playing?(music||=score(seed,beat)):score(0,beat,false,true)
  let t=playing?elapsed():0
  if(t>=b.duration)return
  let q=source=sound.createBufferSource();q.buffer=b;q.connect(sound.destination);q.start(0,t)
 }catch{hush(true)}
}
S.onclick=()=>{
 if(away||job)return
 if(sound)return hush()
 let a,rang=false,start
 function fail(){if(a===sound||!a&&!sound)hush(true)}
 function check(){
  if(a!==sound)return
  if(a.state==='running'){
   if(!rang){rang=true;if(!playing&&!songs){clock=0;last=0;wake()} retry=false;soundLabel();playAudio()}
  }else if(rang||a.state!=='suspended')fail()
 }
 try{
  G.loud(true)
  a=sound=new(window.AudioContext||window.webkitAudioContext)()
  let s=a.createBufferSource();s.buffer=a.createBuffer(1,1,a.sampleRate);s.connect(a.destination);s.start()
  start=a.currentTime;a.onstatechange=check
  watch=setTimeout(()=>{if(a===sound&&(a.currentTime<=start||a.state!=='running'))fail()},1250)
  a.resume().then(check,fail);check()
 }catch{fail()}
}

function put(p,tag,s='',cl=''){
 let b=el(tag);b.textContent=s;if(cl)b.className=cl;p.append(b);return b
}
const row=p=>put(p,'div','','row'),set=(s,v)=>$(s).textContent=v,press=(b,on)=>b.setAttribute('aria-pressed',String(on)),
 say=(p,k,cl='small')=>put(p,'p',L(k),cl)
function btn(p,k,f,cl=''){
 let b=put(p,'button',L(k),cl);b.type='button'
 b.onclick=()=>{if(!job&&!away&&b.isConnected)f(b)}
 return b
}
function details(p,k){let d=put(p,'details');put(d,'summary',L(k));return d}
function field(p,k,id,value='',long=false){
 let a=put(put(p,'label',L(k)),long?'textarea':'input')
 a.autocomplete='off';a.spellcheck=false;a.dir='auto';a.id=id;a.value=value
 if(long)a.rows=2
 a.oninput=clearError;return a
}
function clearError(){
 set('#error','')
 for(let a of document.querySelectorAll('[aria-invalid]')){
  a.removeAttribute('aria-invalid');a.removeAttribute('aria-describedby')
 }
}
function revealField(){
 requestAnimationFrame(()=>{
  let a=document.activeElement,v=window.visualViewport
  if(!v||v.scale>1.1||!a?.matches('input,textarea')||G.reading())return
  let r=a.getBoundingClientRect(),edge=v.offsetTop+v.height-12
  let end=a.hasAttribute('aria-invalid')?$('#error').getBoundingClientRect().bottom:r.bottom
  let dy=min(r.top-v.offsetTop-12,max(0,end-edge))
  if(abs(dy)>1)scrollBy(0,dy)
 })
}
document.addEventListener('focusin',revealField)
for(let ev of ['resize','scroll'])window.visualViewport?.addEventListener(ev,revealField)
function error(a,k){
 clearError()
 let p=$('#error');(a.closest('label')||a).after(p)
 a.setAttribute('aria-invalid','true');a.setAttribute('aria-describedby',p.id)
 p.textContent=L(k);a.focus()
 if(window.visualViewport)revealField()
 else p.scrollIntoView({block:'nearest'})
}
function big(s){
 pauseSong();release()
 G.bigger(s);set('#bigger button',L('close'))
 $('#bigger').setAttribute('aria-label',L('big'))
 let p=$('#giftWords');p.scrollTop=0;p.focus({preventScroll:true})
}
function clear(){
 I.replaceChildren();B.value='';B.hidden=true;B.setAttribute('aria-label',L('box'))
 file=prepared=null;F.textContent=L('film')
}
function page(k,title,focus=true){
 cut();resetDance();mode=k
 $('#post').before($('#notice'),$('#error'));clearError();clear()
 W.replaceChildren();M.replaceChildren();$('#post').hidden=true
 S.hidden=k!=='dance';if(S.hidden&&sound)hush()
 $('main').className=k;C.setAttribute('aria-hidden',String(k!=='dance'))
 document.documentElement.lang=lang?'es':'en';document.title=L('title')
 set('h1',title);set('#bad','');set('#notice','');soundLabel()
 if(focus){$('h1').focus({preventScroll:true});scrollTo(0,0)}
 artStatus();draw();wake()
}
function thumb(p,k,i){
 let a=el('canvas');a.width=176;a.height=k==='a'?169:132
 a.dataset.part=k;a.dataset.i=i;a.setAttribute('aria-hidden','true')
 p.prepend(a);thumbArt(a)
}
function thumbArt(a){
 let i=+a.dataset.i
 use(a.getContext('2d'),()=>{
  c.clearRect(0,0,a.width,a.height)
  if(a.dataset.part==='s')shoes(i,88,66,176)
  else face(i,1,84,i===1?125:102,i===1?.65:1)
 })
}
function tagText(i,n){return n?L('pair',{name:iso(n),shoes:L('s'+i)}):L('s'+i)}
function tags(p,open=false){
 if(!room[3].length)return
 let d=details(p,'tags');d.open=open
 let list=put(d,'div','','tags')
 room[3].forEach(([,i,n])=>{
  let t=tagText(i,n)
  let b=btn(list,'s'+i,()=>big(t));b.replaceChildren();b.setAttribute('aria-label',t)
  thumb(b,'s',i);if(n)put(b,'span',n).dir='auto'
  if(!pics.shoes?.ok)put(b,'small',L('s'+i)).className='shoeText'
 })
}
function readAll(){
 big([nameOf(room),room[2],...room[3].map(([,i,n])=>tagText(i,n))].join('\n\n'))
}
function summary(p){
 put(p,'p',nameOf(room),'note')
 put(p,'p',room[2]).dir='auto'
}
function make(edit=false){
 disconnect();signing=preview=false
 if(!edit)draft=[[[0,''],[1,'']],'']
 room=[demo[0],draft[0],draft[1],[]]
 page('maker',L('start'));say(W,'purpose')
 let form=put(W,'form')
 let names=draft[0].map(([i,n],j)=>{
  let p=put(form,'div','','person')
  let b=btn(p,'pick',()=>closet(j),'face');b.id='face'+j;updateFace(j)
  return field(p,j?'other':'name','name'+j,n)
 })
 let banner=field(form,'banner','line',draft[1],true)
 let b=put(row(form),'button',L('next'),'go');b.type='submit'
 say(M,'private');btn(row(M),'back',()=>load(),'plain')
 function update(){
  function previewText(a,n){
   let s=clean(a.value)
   return s.length>1024?'':G.letters(s).slice(0,n).join('')
  }
  draft[0].forEach((v,j)=>v[1]=previewText(names[j],16))
  room[2]=draft[1]=previewText(banner,60);draw()
 }
 form.oninput=update
 form.onsubmit=e=>{
  e.preventDefault();if(away||job||Q.open)return
  for(let a of names)if((a===names[0]||clean(a.value))&&!valid(clean(a.value),16))return error(a,'nameErr')
  if(!valid(clean(banner.value),60))return error(banner,'lineErr')
  update()
  let r=[id(),draft[0].filter(a=>a[1]).map(a=>a.slice()),draft[1],[]]
  if(!fits(r))return error(banner,'short')
  room=r;signing=true;remember();hub();connect()
 }
}
function updateFace(j){
 let i=draft[0][j][0],b=$('#face'+j)
 b.textContent=L('a'+i);thumb(b,'a',i)
 b.setAttribute('aria-label',L('change',{animal:L('a'+i)})+' · '+L(j?'other':'name'))
}
G.fit(Q)
function closet(j){
 set('#which',L('pick'));set('#close',L('close'))
 let a=$('#animals');a.replaceChildren()
 for(let i=0;i<12;i++){
  let b=btn(a,'a'+i,()=>{
   draft[0][j][0]=i;updateFace(j);Q.close();draw()
   $('#face'+j).focus({preventScroll:true})
  })
  press(b,draft[0][j][0]===i);thumb(b,'a',i)
 }
 Q.style.removeProperty('--vt');Q.style.removeProperty('--vh')
 Q.showModal();Q.scrollTop=a.scrollTop=0;$('#which').focus({preventScroll:true})
}
$('#close').onclick=()=>Q.close()
function post(door){
 $('#post').hidden=false;F.hidden=!door
 let b=$('#send');b.textContent=L(door?'send':'round')
 b.onclick=()=>{if(!away&&!job&&signing)G.send(link(room,+door),{info:I,box:B})}
}
function hub(msg=''){
 page('hub',L('stage'));summary(W)
 if(room[3].length<20)btn(row(W),'shoes',sign).id='leavePair'
 say(W,'explain');post(false)
 btn(row(M),'door',finalPage,'go')
 let d=details(M,'split')
 say(d,'paste')
 let a=field(d,'otherlink','paste')
 a.dir='ltr'
 btn(row(d),'join',()=>{
  let r
  try{r=union(room,pasted(a.value))}catch(e){return error(a,typeof e==='string'?e:'missing')}
  if(r===room){a.value='';clearError();announce(L('same'));d.querySelector('summary').focus();d.open=false;return}
  room=r;remember();publish();hub(L('joined'))
 })
 say(M,'private');tags(M,true)
 if(draft&&!room[3].length)btn(row(M),'edit',()=>make(true),'plain').id='editCard'
 announce(msg)
}
function announce(s){
 W.prepend($('#notice'));set('#notice',s)
}
function sign(){
 page('sign',L('shoes'))
 let form=put(W,'form'),a=field(form,'shoeName','tag')
 let b=el('button');b.className='go';b.type='submit'
 put(form,'h2',L('which'))
 let grid=put(form,'div','','shoes');chosen=0
 let confirmed=''
 function resetPair(){
  confirmed='';set('#notice','');b.textContent=L('tie')+' · '+L('s'+chosen)
 }
 a.addEventListener('input',resetPair)
 for(let i=0;i<16;i++){
  let q=btn(grid,'s'+i,()=>{
   chosen=i
   Array.from(grid.children).forEach((e,j)=>press(e,i===j))
   resetPair()
  })
  thumb(q,'s',i);press(q,!i)
 }
 row(form).append(b);b.textContent=L('tie')+' · '+L('s0')
 btn(row(M),'back',()=>hub(),'plain');say(M,'private')
 form.onsubmit=e=>{
  e.preventDefault();if(away||job)return
  let name=clean(a.value)
  if(a.value.trim()&&!valid(name,16))return error(a,'nameErr')
  if(room[3].length>=20){set('#notice',L('noRoom'));return}
  if(name&&confirmed!==name&&room[3].some(p=>p[2].toLowerCase()===name.toLowerCase())){
   confirmed=name;set('#notice',L('duplicate'));b.textContent=L('another');b.focus();return
  }
  let r
  try{r=union(room,packet([...room.slice(0,3),[[id(),chosen,name]]]))}
  catch(e){return error(a,typeof e==='string'?e:'short')}
  room=r;remember();publish();hub(name?L('added',{name:iso(name)}):L('unsigned'))
 }
}
function finalPage(){
 preview=false;page('final',L('final'));summary(W)
 say(W,'how');post(true);say(M,'listen')
 let p=row(M)
 btn(p,'preview',()=>{preview=true;door()});btn(p,'again',()=>hub(),'plain')
 say(M,'private');tags(M,true)
}
function remember(){
 try{history.replaceState(null,'',link(room,0));here=location.href;set('#address','')}
 catch{set('#address',L('fresh'))}
}
function disconnect(){channel?.close();channel=null}
function publish(){try{channel?.postMessage(packet(room))}catch{}}
function connect(){
 if(!signing||channel||!window.BroadcastChannel)return
 let key=room[0]
 try{
  let ch=channel=new BroadcastChannel('song-'+key)
  ch.onmessage=e=>{
   if(ch!==channel||!signing||room[0]!==key)return
   if(e.data==='hello'){publish();return}
   let r
   try{r=union(room,check(e.data))}catch(err){
    if(typeof err==='string')set('#notice',L(err))
    return
   }
   if(r===room)return
   job?.abort();room=r;remember();clear();publish()
   if(mode!=='sign'){
    let list=M.querySelector('.tags')?.closest('details')
    let open=list?list.open:mode!=='dance'
    let focus=list?.contains(document.activeElement)
    list?.remove();tags(M,open)
    if(focus)M.querySelector('.tags')?.closest('details').querySelector('summary').focus({preventScroll:true})
    $('#editCard')?.remove()
    if(room[3].length>=20)$('#leavePair')?.remove()
   }
   draw();set('#notice',L('changed'))
  }
  ch.postMessage('hello');publish()
 }catch{disconnect()}
}
const translate=new Map(['copy','show','copied','press'].map(k=>dict.get(k)))
new MutationObserver(()=>{
 if(!lang)return
 for(let b of [I,...I.querySelectorAll('button')])for(let t of b.childNodes)
  if(t.nodeType===3&&translate.has(t.data))t.data=translate.get(t.data)
 if(!B.hidden)B.setAttribute('aria-label',L('manual'))
}).observe(I,{childList:true,subtree:true})

let idleUntil=5
const elapsed=()=>playing&&!paused&&!away?offset+now()-base:offset
function resetDance(){
 cancelAnimationFrame(raf);raf=0;last=0;clock=0;playing=paused=false;offset=0
 idleUntil=5;songs=0;music=null;angle=.09;turns=[0,0];feet=[0,0];release()
}
function door(focus=true){
 page('dance',nameOf(room),focus)
 put(W,'p',room[2],'note').dir='auto'
 let b=btn(W,'call',encore,'go');b.id='song'
 let d=put(W,'p');d.id='beat';d.setAttribute('role','status')
 d.textContent=L('late')
 let p=row(M)
 btn(p,'big',readAll,'plain')
 if(preview)btn(p,'again',finalPage,'plain')
 else btn(p,'make',()=>make(),'plain')
 tags(M)
 let ways=details(M,'guide');say(ways,'drag')
 let keys=row(ways)
 for(let i of [-1,1])btn(keys,i<0?'turnLeft':'turnRight',()=>{angle+=i*PI/5;draw()})
 $('#work').after($('#missing'),$('#reloadArt'))
 describe();artStatus();draw()
}
function describe(){
 let a=room[1].map(x=>L('a'+x[0]))
 let moving=playing&&!paused
 let scene=moving?'playing':paused?'rest':songs>=5?'dark':songs?'rest':'hall'
 let action=moving?(a.length===1?'solo':'duet'):(a.length===1?'restOne':'restTwo')
 C.setAttribute('aria-label',L(scene)+' '+L(action,{a:a[0],b:a[1]}))
}
function pauseSong(){
 if(!playing||paused)return
 offset=elapsed();paused=true;cut();cancelAnimationFrame(raf);raf=0
 set('#song',L('resume'));set('#beat',L('rest'));describe()
}
function encore(){
 if(playing){
  if(!paused)return pauseSong()
  last=0;base=now();paused=false;set('#song',L('pause'))
  set('#beat',L(offset>=2.25?'turn':'yes'));describe()
  if(retry&&!sound)S.click()
  else playAudio()
  wake();return
 }
 seed=(Math.random()*4294967296)>>>0
 beat=.601+(seed%92)/1000
 songs++;music=null;cut()
 if(sound?.state==='running')try{music=score(seed,beat)}catch{hush(true)}
 set('#song',L('pause'));set('#beat',L(songs===1?'yes':songs>5?(songs%2?'yes5':'yes2'):'yes'+songs))
 base=now();offset=0;playing=true;paused=false;describe()
 playAudio();draw();wake()
}
function finishSong(){
 offset=0;playing=false;music=null
 idleUntil=clock+4;set('#song',L('call'))
 set('#beat',L(['','first','watch','coat','lamp','sleep'][min(5,songs)]))
 if(songs===5){
  let list=M.querySelector('.tags')?.closest('details')
  if(list)list.open=true
  btn(row(M),'return',()=>door(),'plain')
 }
 describe();draw()
}
function snapshot(){
 let dance=mode==='dance',t=calm.matches?0:clock
 let q=elapsed(),phase=playing?K((q-2.25)/beat,0,24):0
 let progress=playing?E(phase/24):1
 let motion=playing&&!calm.matches,n=songs-(playing?(motion?1-progress:1):0)
 let level=n<=5?n*.19:1-.05*exp(-(n-5)/4)
 let end=playing?E((phase-21)/3):1
 let fold=!dance?1:playing?(motion?E((q-.28)/1.44)*(1-E((q-2.25-24*beat)/1.1)):1):
  songs?0:calm.matches?0:1-E((clock-.4)/1.5)
 return {t,on:motion?E((q-2.25)/.6)*(1-end):0,fold,level,closing:E(n-4),
  phase:motion?phase:0,spin:angle+(motion?phase*tau/12:0),
  extra:turns,lift:feet,watch:songs<2?0:songs===2&&playing?motion?end:0:1,
  coat:songs<3?0:songs===3&&playing?motion?end:0:1,sleep:songs>=5&&!playing}
}
function draw(){
 if(away||job)return
 let width=C.clientWidth
 if(!width)return
 let w=4*K(round(width*min(2,window.devicePixelRatio||1)/4),1,240)
 if(C.width!==w){C.width=w;C.height=w*5/4}
 let r=room
 if(mode==='maker')r=[room[0],room[1].filter((a,i)=>!i||a[1]),G.letters(room[2]).slice(0,60).join(''),[]]
 camera(C.getContext('2d'),r,lang,snapshot())
}
function wake(){
 if(!raf&&!away&&!job&&!paused&&mode==='dance'&&(playing||complete()&&!calm.matches&&clock<idleUntil))raf=requestAnimationFrame(tick)
}
function tick(){
 raf=0;if(away||job||paused||mode!=='dance')return
 let n=now(),gap=last?n-last:1
 if(gap<(calm.matches?.15:playing?1/30:1/12))return wake()
 clock+=last?min(.2,gap):0;last=n
 let t=elapsed()
 if(playing&&t>=2.25+24*beat+1.25){finishSong();wake();return}
 if(playing&&t>2.25&&$('#beat').textContent!==L('turn'))set('#beat',L('turn'))
 if(!calm.matches){
  feet=feet.map(x=>x*.85)
  if(!pointers.size)turns=turns.map(x=>x*.83)
  draw()
 }
 wake()
}
// A single hand turns the hold around its center. With two hands, each leads a shoulder.
function locate(e){
 let r=C.getBoundingClientRect()
 return [(e.clientX-r.left)/r.width*960,(e.clientY-r.top)/r.height*1200]
}
function release(){
 let ids=[...pointers.keys()]
 pointers.clear();turns=[0,0];feet=[0,0]
 for(let id of ids)try{floorArea.releasePointerCapture(id)}catch{}
}
function up(e){
 if(!pointers.delete(e.pointerId))return
 try{floorArea.releasePointerCapture(e.pointerId)}catch{}
 if(!pointers.size){
  if(calm.matches||paused){release();draw()}
  else{idleUntil=clock+1.5;wake()}
 }
}
const floorArea=$('#floor')
floorArea.onpointerdown=e=>{
 if(mode!=='dance'||away||job||G.reading()||e.button||pointers.size>=room[1].length)return
 let [x,y]=locate(e),s=snapshot()
 let j=room[1].length===1?0:pointers.size?1-[...pointers.values()][0].j:
  (x-480)*cos(s.spin)+(y-819)*sin(s.spin)>0?1:0
 pointers.set(e.pointerId,{x,y,j})
 try{floorArea.setPointerCapture(e.pointerId)}catch{}
}
floorArea.onpointermove=e=>{
 let d=pointers.get(e.pointerId);if(!d||away||job)return
 let [x,y]=locate(e),dx=x-d.x,dy=y-d.y
 let a=Math.atan2(d.y-807,d.x-480),b=Math.atan2(y-807,x-480)
 let step=Math.atan2(sin(b-a),cos(b-a))
 if(Math.hypot(d.x-480,d.y-807)<85||abs(step)>.6)step=dx*.009+dy*.004
 else if(abs(step)<.002)step=dx*.005+dy*.003
 if(pointers.size===1)angle+=step
 else{angle+=step*.47;turns[d.j]+=step*.78}
 feet[d.j]=K((dx+dy)*.05,-1,1)
 d.x=x;d.y=y
 if(!calm.matches&&(!playing||paused))draw()
}
floorArea.onlostpointercapture=up
floorArea.onpointerleave=e=>{if(!floorArea.hasPointerCapture?.(e.pointerId))up(e)}
floorArea.oncontextmenu=e=>e.preventDefault()
addEventListener('pointerup',up);addEventListener('pointercancel',up)
addEventListener('blur',()=>{release();draw()});addEventListener('resize',()=>{release();draw()})
calm.onchange=()=>{release();draw();wake()}

function recorders(){
 if(!C.captureStream||!window.MediaRecorder)return []
 return ['video/mp4;codecs=avc1.42E020,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4']
  .filter(m=>MediaRecorder.isTypeSupported?.(m))
}
function webFilm(v,l,sound,signal,spec,progress,mime){
 return new Promise((resolve,reject)=>{
  let ctx,stream,rec,frame,timer,can,parts=[],done=false,complete=false
  function stop(ok){
   if(done)return
   done=true;clearTimeout(timer);cancelAnimationFrame(frame)
   try{if(rec&&rec.state!=='inactive')rec.stop()}catch{}
   stream?.getTracks().forEach(t=>t.stop());G.close(ctx)
   signal.removeEventListener('abort',fail)
   if(can)can.width=can.height=0
   if(ok&&parts.length)resolve(new Blob(parts,{type:(rec.mimeType||mime).split(';')[0]}))
   else reject()
  }
  let fail=()=>stop(false)
  signal.addEventListener('abort',fail,{once:true})
  try{
   ctx=new (window.AudioContext||window.webkitAudioContext)()
   let audio=ctx.createMediaStreamDestination(),source=ctx.createBufferSource()
   source.buffer=sound;source.connect(audio)
   can=el('canvas');can.width=spec.width;can.height=spec.height
   let g=can.getContext('2d')
   movie(g,0,v,l);stream=can.captureStream(spec.fps)
   stream.addTrack(audio.stream.getAudioTracks()[0])
   rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:spec.bitrate})
   rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data)}
   rec.onstop=()=>stop(complete);rec.onerror=fail
   timer=setTimeout(fail,(seconds+5)*1000)
   ctx.resume().then(()=>{
    if(done)return
    rec.start()
    let zero=ctx.currentTime+.05,prev=-1
    source.start(zero)
    function step(){
     if(done)return
     if(ctx.state!=='running')return fail()
     try{
      let t=max(0,ctx.currentTime-zero)
      let index=floor(t*spec.fps)
      if(index!==prev){prev=index;movie(g,min(t,seconds),v,l);progress(K(t/seconds))}
      if(t>=seconds){complete=true;rec.stop()}
      else frame=requestAnimationFrame(step)
     }catch{fail()}
    }
    step()
   }).catch(fail)
  }catch{fail()}
 })
}

async function save(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(file!==f||away)return
 let a=put(document.body,'a')
 a.download=f.name;a.href=URL.createObjectURL(f);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 I.textContent=L('download')
}
const spec={width:864,height:1080,fps:30,bitrate:4400000}
async function webm(draw,sound,signal,progress){
 const {width,height,fps,bitrate}=spec
 let bytes=(...a)=>Uint8Array.of(...a),str=s=>new TextEncoder().encode(s)
 function uint(n,w=1){
  while(n>=256**w)w++
  return Uint8Array.from({length:w},(_,i)=>floor(n/256**(w-i-1))%256)
 }
 function tag(id,...args){
  let b=new Blob(args.map(q=>typeof q==='number'?uint(q):typeof q==='string'?str(q):q))
  return new Blob([uint(id),uint(b.size+0x10000000,4),b])
 }
 function real(n){let v=new DataView(new ArrayBuffer(8));v.setFloat64(0,n);return v.buffer}
 let v={codec:'vp8',width,height,framerate:fps,bitrate},
 a={codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:96000}
 if(!(await VideoEncoder.isConfigSupported(v)).supported||!(await AudioEncoder.isConfigSupported(a)).supported)throw 0
 let canvas=el('canvas'),frames=[],err,video,audio,head,first
 canvas.width=v.width;canvas.height=v.height
 function close(){
  for(const q of [audio,video])try{if(q&&q.state!=='closed')q.close()}catch{}
 }
 signal.addEventListener('abort',close,{once:true})
 let g=canvas.getContext('2d',{alpha:false})
 function check(){if(err||signal.aborted)throw 0}
 function encoder(Type,config,i){
  let q=new Type({error:e=>err=e,output:(chunk,m)=>{
   if(i===2){first??=chunk.timestamp;head??=m?.decoderConfig?.description}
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
   if(j%30720===0){await new Promise(r=>setTimeout(r,0));check()}
   let q=new AudioData({timestamp:round(j*1e6/48000),format:'f32',numberOfFrames:960,numberOfChannels:1,sampleRate:48000,data:pcm.subarray(j,j+960)})
   try{audio.encode(q)}finally{q.close()}
  }
  await audio.flush();check()
  for(let i=0;i<seconds*fps;i++){
   let limit=now()+6
   while(video.encodeQueueSize>5){check();if(now()>limit)throw 0;await new Promise(r=>setTimeout(r,8))}
   if(i%5===0)await new Promise(r=>setTimeout(r,0))
   check();await draw(g,i/fps);check()
   let frame=new VideoFrame(canvas,{timestamp:round(i*1e6/fps)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(seconds*fps))
  }
  await video.flush();check()
  if(first===undefined||frames.length<seconds*fps+seconds*50)throw Error('incomplete')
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
  signal.removeEventListener('abort',close);close()
  canvas.width=canvas.height=0
 }
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||mode!=='final'||!signing)return
 if(file)return save(file)
 let token=job=new AbortController(),signal=token.signal,r=room,l=lang,plan=prepared,timer
 let buttons=[...document.querySelectorAll('button:enabled,input:enabled')].filter(b=>b!==F)
 buttons.forEach(b=>b.disabled=true);I.replaceChildren();B.hidden=true;cancelAnimationFrame(raf);raf=0
 function progress(f){
  if(signal.aborted||job!==token)return
  clearTimeout(timer)
  timer=setTimeout(()=>{if(job===token){token.abort();I.textContent=L('fail')}},45000)
  F.textContent=L('cancel',{n:round(K(f)*100)})
 }
 function end(){
  if(job!==token)return
  clearTimeout(timer);job=null
  buttons.forEach(b=>b.disabled=false)
  F.textContent=L(file?'save':prepared?'record':'film');refresh()
 }
 signal.addEventListener('abort',end,{once:true});progress(0)
 try{
  if(!plan){
   let timeout=ms=>new Promise(resolve=>setTimeout(()=>resolve(null),ms))
  let module=Promise.race([import('/weightless/movie.js').catch(()=>null),timeout(4000)])
  let ok=await ready(required())
  if(signal.aborted)return
  if(!ok){I.textContent=L('filmMissing');return}
  let lib=await module
  if(signal.aborted)return
  let audio=score(7,.5208333333333334,true),test
  if(lib)try{test=await Promise.race([lib.canFilm({...spec,sound:audio}),timeout(4000)])}catch{}
  if(signal.aborted)return
  let formats=recorders()
  let fixed=!!(window.AudioEncoder&&window.AudioData&&window.VideoEncoder&&window.VideoFrame)
  if(!test?.ok&&!fixed&&!formats.length)throw 0
  plan={lib:test?.ok?lib:null,audio,formats,fixed}
  if(plan.lib?test.how!=='fast':!fixed){prepared=plan;return}
 }
 let blob,draw=(g,t)=>movie(g,t,r,l)
 if(plan.lib)try{
  blob=(await plan.lib.film({...spec,seconds,signal,sound:plan.audio,onProgress:progress,draw})).blob
 }catch{}
 if(signal.aborted)return
 if(!blob?.size&&plan.fixed)try{
  blob=await webm(draw,plan.audio,signal,progress)
 }catch{}
 if(signal.aborted)return
 if(!blob?.size){
  if(!plan.formats.length)throw 0
  if(plan.lib||plan.fixed){prepared={...plan,lib:null,fixed:false};return}
  try{
   blob=await webFilm(r,l,plan.audio,signal,spec,progress,plan.formats[0])
   if(!blob?.size)throw 0
  }catch(e){
   if(signal.aborted)return
   if(plan.formats.length<2)throw e
   prepared={...plan,formats:plan.formats.slice(1)};return
  }
 }
 if(!signal.aborted){
  let web=blob.type.startsWith('video/webm')
  file=new File([blob],L(web?'webm':'mp4'),{type:web?'video/webm':'video/mp4'})
  prepared=null
 }
 }catch{if(!signal.aborted){prepared=null;I.textContent=L('fail')}}
 finally{end()}
}

function load(focus=true){
 let previous=signing?room:null,previousLang=lang;set('#address','')
 here=location.href;job?.abort();hush();disconnect();resetDance()
 for(let d of document.querySelectorAll('dialog[open]'))d.close()
 if($('#giftWords'))set('#giftWords','')
 signing=preview=false;draft=null;lang=home;room=demo
 if(!location.hash&&!/\/you(?:\/index\.html|\/)?$/.test(location.pathname))return door(focus)
 let x
 try{x=check(G.read())}catch{door(focus);set('#bad',L('broken'));return}
 lang=x[1];room=x[3]
 if(x[2])return door(focus)
 signing=true
 let msg=''
 if(previous&&previous[0]===room[0]){
  try{
   let merged=union(previous,x)
   if(!same(merged,room)){room=merged;remember();msg=L('joined')}
  }catch(e){
   room=previous;lang=previousLang;remember()
   msg=L(typeof e==='string'?e:'missing')
  }
 }
 hub(msg);connect()
}
function moved(){if(location.href!==here)load()}
addEventListener('hashchange',moved);addEventListener('popstate',moved)
addEventListener('pagehide',disconnect)
G.nap(()=>{
 if(playing&&!paused)pauseSong()
 away=true;release();cancelAnimationFrame(raf);raf=0;job?.abort()
 if(sound)hush(true)
},()=>{
 away=false;last=0
 if(here!==location.href)return load()
 base=now();refresh()
 if(!channel)connect()
 else try{channel.postMessage('hello');publish()}catch{disconnect();connect()}
})
function artStatus(){
 let failed=required().some(n=>pics[n]?.failed)
 let wait=mode==='dance'&&pending()&&!playing
 let b=$('#reloadArt'),s=$('#song')
 if(s)s.disabled=wait&&!playing
 S.disabled=wait&&!sound
 b.hidden=!failed;b.textContent=L('reload')
 let msg=wait?L('loading'):failed?L('lost')+(mode==='dance'&&!complete()?' '+L('audioOnly'):''):''
 if($('#missing').textContent!==msg)set('#missing',msg)
}
function refresh(n){
 if(!mode||away||job)return
 artStatus();draw();wake()
 for(let a of document.querySelectorAll('canvas[data-part]')){
  let part=a.dataset.part==='s'?'shoes':'faces'
  if(!n||part===n)thumbArt(a)
 }
 if(pics.shoes?.ok)for(let t of document.querySelectorAll('.shoeText'))t.remove()
}
function get(n,retry){
 return new Promise(resolve=>{
  let img=new Image(),done=false
  img.decoding='async'
  let timer=setTimeout(()=>finish(null),9000)
  function finish(q){
   if(done){q?.close?.();return}
   done=true;clearTimeout(timer);img.onload=img.onerror=null
   if(q!==img)img.removeAttribute('src')
   pics[n]=q?Object.assign(q,{ok:true}):{failed:true}
   resolve();refresh(n)
  }
  img.onerror=()=>finish(null)
  img.onload=async()=>{
   try{
    if(img.decode)await img.decode()
    if(done)return
    let w=img.naturalWidth,h=img.naturalHeight
    if(!w||!h||n==='hall'&&w*5!==h*6||n==='faces'&&w*13!==h*5)return finish(null)
    let cap={hall:1440,faces:900,coats:648,stage:1152,shoes:704}[n]
    if(w<=cap)return finish(img)
    let height=round(h*cap/w)
    if(window.createImageBitmap){
     try{
      let q=await createImageBitmap(img,{resizeWidth:cap,resizeHeight:height,resizeQuality:'high'})
      if(q.width===cap&&q.height===height)return finish(q)
      q.close()
     }catch{}
    }
    if(done)return
    let q=el('canvas');q.width=cap;q.height=height
    q.getContext('2d').drawImage(img,0,0,cap,height);finish(q)
   }catch{finish(null)}
  }
  img.src='/onemoresong/'+n+'.webp'+(retry?'?again='+Date.now():'')
 })
}
function fetchArt(retry=false){
 let todo=assets.filter(n=>retry?pics[n]?.failed:true)
 for(let n of todo)pics[n]={}
 let tasks={...pictures}
 for(let order of [['faces','hall'],['stage','coats','shoes']]){
  let chain=Promise.resolve()
  for(let n of order)if(todo.includes(n))tasks[n]=chain=chain.then(()=>get(n,retry))
 }
 return tasks
}
$('#reloadArt').onclick=()=>{
 if(away||job)return
 pictures=fetchArt(true);refresh()
}
pictures=fetchArt()
const fonts=Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).catch(()=>{})
async function ready(list=assets){
 await Promise.all([...list.map(n=>pictures[n]),Promise.race([fonts,new Promise(r=>setTimeout(r,2500))])])
 return list.every(n=>pics[n]?.ok)
}
fonts.then(()=>refresh())
load(false)
window.ONEMORESONG={seconds:18,ready,draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)still(ctx,home)
 else movie(ctx,Number.isFinite(t)?t:0,demo,home)
}}
})()
