/* You heard what? One writes a line, the next one draws it, the next one says what they see, along a fence of birds with a magpie at the switchboard, until it gets to the goose, who’s very sure. Then the whole fence unrolls. No drawing’s ever bad, there’s no timer and no right answer, and a pass is a real turn. The tortoise who’s hard of hearing is never the joke: pointcast.xyz/telephone/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 C=$('#garden'),W=$('#work'),M=$('#more'),F=$('#film'),I=$('#status'),B=$('#link'),S=$('#sound'),
 {sin,cos,PI,min,max,abs,round,floor,hypot,exp}=Math,tau=PI*2,
 clamp=t=>max(0,min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t)),now=()=>performance.now()/1000,
 calm=matchMedia('(prefers-reduced-motion: reduce)'),
 home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/')),
 seconds=20,copy=`
pointcast|pointcast
you heard what?|¿qué oíste?
English|English
español|español
sound off|sin audio
sound on|sonido
retry sound|reintentar
one writes. the next draws. the next says what they see. four to eight turns, one link at a time.|alguien escribe. quien sigue dibuja. alguien más dice qué ve. de cuatro a ocho turnos, un enlace a la vez.
start a line|empezar
try the example|ver ejemplo
go ahead, caller.|adelante, te escucho.
the whole line travels in this link. leave private things out.|el enlace lleva toda la conversación. deja fuera lo privado.
the hare|la liebre
the hen|la gallina
the tortoise|la tortuga
the mole|el topo
the goat|la cabra
the squirrel|la ardilla
the cat|el gato
the owl|el búho
the goose|el ganso
sunset over a garden fence. a hare and a hen hold tin cans. between them a magpie in a birdhouse wears a walnut headset.|atardece en el jardín. una liebre y una gallina sostienen latas junto a la cerca. entre las dos, una urraca atiende la central con unos audífonos de cáscara de nuez.
one night i put a call through exactly as i got it. nobody rang back.|una vez pasé un recado tal como me lo dieron. no volvieron a llamar.
how it travels|cómo viaja
you see the last message. anyone with the link can read the whole line, names and all. leave private things out.|ves el último recado. quien tenga el enlace puede ver toda la cadena, con nombres y todo. no incluyas nada privado.
two replies to one link grow two fences. we have plenty of garden.|si dos personas responden al mismo enlace, salen dos cercas. sobra jardín.
after four turns anyone can end it. at eight, the goose takes the call.|a partir del cuarto turno, cualquiera puede cerrar la línea. al octavo contesta el ganso.
your name · optional · 12 letters|tu nombre · opcional · 12 letras
one line · 40 letters|una frase · 40 letras
one of the magpie’s|ideas de la urraca
the dentist has bought a boat.|la dentista compró un barco.
somebody put a sweater on the horse.|le pusieron suéter al caballo.
my uncle’s in charge of the moon now.|mi tío está a cargo de la luna.
the piano is expecting a parcel.|el piano espera un paquete.
a whale is waiting for the bus.|una ballena espera el autobús.
the king is taking the sink for a walk.|el rey sacó a pasear el lavabo.
the lighthouse has laid an egg.|el faro puso un huevo.
a snail is delivering hot soup.|un caracol lleva sopa caliente.
the sun has borrowed my umbrella.|le presté mi paraguas al sol.
the train has stopped for ice cream.|el tren se detuvo por un helado.
two pears are getting married.|se casan dos peras.
the baker is teaching a cloud to sit.|la panadera enseña a sentarse a su nube.
grandma’s coming on sunday.|mi abuela llega el domingo.
glasses, curls and a box with a handle|lentes, rizos y una caja con asa
the judge brought a suitcase.|la jueza trajo una maleta.
an oval at a desk with a little hammer|un óvalo en un escritorio con un mazo
a potato in court.|una papa en el juzgado.
mo|mo
sol|sol
jo|jo
luz|luz
kit|cris
your turn|tu turno
your turn, {name}|te toca, {name}
turns so far · {n} of 8|turnos · {n} de 8
from {name}|de parte de {name}
draw this|dibújalo
a square of paper. draw with one finger, or use words below.|una hoja cuadrada. dibuja con un dedo o usa palabras abajo.
pencil|lápiz
eraser|goma
undo last|deshacer
clear page|borrar
draw in words|con palabras
use the pencil|usar lápiz
for someone listening · optional · 40 letters|para quien escucha · opcional · 40 letras
a drawing. nobody’s put it into words.|hay un dibujo. nadie lo ha descrito.
you can pass or ask in the chat.|puedes pasar o preguntar en el chat.
for someone listening, tell them the shapes you see. keep the line to yourself.|para quien escucha, describe las formas que ves. guarda la frase en secreto.
put the picture into words · 40 letters|dibuja con palabras · 40 letras
what’s this?|¿qué es?
in words|en texto
i see exactly what you mean.|ya veo lo que quieres decir.
put it on the line|pasar la voz
pass|paso
you passed. the message goes on unchanged.|pasaste. el recado sigue igual.
who’s next? · optional · 12 letters|¿quién sigue? · opcional · 12 letras
send this link to the next caller in the chat.|manda este enlace a quien sigue en el chat.
this one’s for {name}.|este es para {name}.
that’s enough|hasta aquí
end here and hear the whole fence? the links already out there can carry on.|¿cerramos aquí para oír toda la línea? los enlaces que ya mandaste pueden seguir.
end the line|terminar
keep it open|seguir
go back|volver
change my turn|editar turno
i can’t carry any more, caller.|ya no me cabe ni un recado más.
that’s eight. the goose has been here since breakfast.|van ocho. el ganso lleva aquí desde el desayuno.
the goose is on the line.|el ganso está en la línea.
send this last link back to the whole chat.|devuelve este último enlace al grupo.
send it|enviar
as a video|en video
hear the whole line|oír la línea
one can at a time|lata por lata
the string pulls tight.|se tensa el hilo.
a walnut clicks. the magpie connects the next can.|clic. la urraca conecta la siguiente lata.
the pencil goes round the paper.|el lápiz recorre el papel.
the tortoise is taking minutes.|la tortuga levanta acta.
the mole heard every word. no comment.|el topo oyó todo. sin comentarios.
the goat has eaten six inches of the line.|la cabra se comió un trozo de hilo.
the goose has been listening all day.|el ganso lleva todo el día escuchando.
the goose puts on his hat.|el ganso se pone el sombrero.
that’s what they said, love. i only work here.|eso dijeron, cariño. yo solo trabajo aquí.
pause|pausa
resume|seguir
next can|otra más
to the goose|al ganso
the card|tarjeta
previous can|anterior
all at once|ver todo
first|al principio
last|al final
the first and last words, side by side|la primera y la última frase, lado a lado
last picture|último dibujo
all along the fence|de lata en lata
read it larger|ampliar
in large letters|en letra grande
close|salir
play again|repetir
start a new line|otra línea
save the card|guardar
print the strip|imprimir
say it aloud|leer en alto
turn on sound to hear the last line if your device has a voice for it.|activa el sonido para oír la última frase si tu dispositivo tiene una voz disponible.
the words are here. no voice is available right now.|aquí está la frase. por ahora no hay voz disponible.
draw a mark or choose “draw in words.”|haz un trazo o elige «con palabras».
my pencil’s down to a stub. try undo, or send it as it is.|me queda una puntita de lápiz. deshaz un trazo o envíalo así.
use up to {n} letters here.|escribe hasta {n} letras aquí.
pass. the message goes on unchanged.|paso. el recado sigue igual.
a little shorter, caller. i’m running out of string.|un poco más corto, por favor. se me acaba el hilo.
no more string. undo a stroke or draw in words.|se acabó el hilo. deshaz un trazo o dibuja con palabras.
part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
copy link|copiar
copy the link|copiar enlace
show the link|ver enlace
link copied |enlace copiado 
the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
use copy or press and hold|toca copiar o mantén el dedo encima
cancel · {n}%|parar · {n}%
tap to record|grabar
send or save|compartir
no video this time. try the link.|no salió el video. prueba el enlace.
nothing saved? open this page in your browser.|¿no se guardó? abre la página en tu navegador.
try the print button instead.|prueba con el botón de imprimir.
telephone.mp4|telefono.mp4
telephone.webm|telefono.webm
telephone.png|telefono.png
`.trimStart().split('\n').filter(Boolean).map(s=>s.split('|'))
const words=new Map(copy),tr=(l,s,p={})=>(l?words.get(s):s).replace(/\{(\w+)\}/g,(_,k)=>p[k]),
 L=(s,p)=>tr(lang,s,p),iso=s=>'\u2068'+s+'\u2069',
 group=(start,n)=>copy.slice(copy.findIndex(a=>a[0]===start)).slice(0,n).map(a=>a[0]),
 cast=group('the hare',9),ideas=group('the dentist has bought a boat.',12),
 route=location.origin+'/es/telephone/you/#',link=x=>route+G.write(x),fits=x=>link(x).length<=3490,
 trim=s=>s.normalize().replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff]/gu,'').trim().replace(/\s+/gu,' '),
 good=(s,n)=>typeof s==='string'&&s.length<=512&&s===trim(s)&&G.letters(s).length<=n&&
 /[^\p{C}\p{Z}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)&&!/[\p{Cc}\ud800-\udfff]/u.test(s),
 optional=s=>s===''||good(s,12)
const readTurn=(r,l)=>r.length===1?tr(l,'pass. the message goes on unchanged.'):
 r[1]||tr(l,'a drawing. nobody’s put it into words.')
const latest=(a,n)=>a.slice().reverse().find(r=>n?r.length===n:r.length>1)

// [caller] passes. [caller, line] speaks. [caller, description, strokes] draws.
// With strokes the description is optional. Without strokes the words are the drawing.
// Absolute positions cost two characters. The common little steps cost one.
const axes='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',
 steps='!#$%&()*+,/:;<=>?@[]',
 offsets=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1],[-2,0],[2,0],[0,2],[0,-2],[-1,2],[1,2],[-1,-2],[1,-2],[-2,-1],[2,-1],[-2,1],[2,1]]
function pack(paths){
 let s=''
 for(let [rub,points] of paths){
  s+=rub?'~':'.'
  let before
  for(let [x,y] of points){
   let i=before?offsets.findIndex(([a,b])=>x-before[0]===a&&y-before[1]===b):-1
   s+=i<0?axes[x]+axes[y]:steps[i]
   before=[x,y]
  }
 }
 return s
}
function unpack(s){
 if(typeof s!=='string'||s.length>488)throw 0
 let a=[],p,n=0
 for(let i=0;i<s.length;i++){
  let ch=s[i]
  if(ch==='.'||ch==='~'){
   if(p&&!p.length||a.length>=48)throw 0
   a.push([ch==='~',p=[]]);continue
  }
  if(!p||++n>220)throw 0
  let d=steps.indexOf(ch),x,y
  if(d>=0){
   if(!p.length)throw 0
   let [u,v]=p[p.length-1]
   x=u+offsets[d][0];y=v+offsets[d][1]
  }else{
   if(++i>=s.length)throw 0
   x=axes.indexOf(ch);y=axes.indexOf(s[i])
  }
  if(x<0||x>63||y<0||y>63)throw 0
  p.push([x,y])
 }
 if(p&&!p.length||a.length&&a[0][0])throw 0
 return a
}
// Keep taps and both ends of every stroke. Spend the rest on the biggest bends anywhere on the sheet.
function simplify(raw,limit=220){
 let bends=[],kept=[],used=0
 function measure(j,l,r){
  let a=raw[j][1],[x,y]=a[l],u=a[r][0]-x,v=a[r][1]-y,len=u*u+v*v||1,best=.54,k
  for(let i=l+1;i<r;i++){
   let dx=a[i][0]-x,dy=a[i][1]-y,t=clamp((dx*u+dy*v)/len)
   let d=(dx-t*u)**2+(dy-t*v)**2
   if(d>best){k=i;best=d}
  }
  if(k!==undefined)bends.push({j,l,r,k,best})
 }
 raw.forEach(([,a],j)=>{
  let r=a.length-1,m=new Set([0,r])
  used+=m.size;kept.push(m);measure(j,0,r)
 })
 while(bends.length&&used<limit){
  let top=0
  for(let i=1;i<bends.length;i++)if(bends[i].best>bends[top].best)top=i
  let {j,l,r,k}=bends.splice(top,1)[0]
  kept[j].add(k);used++
  measure(j,l,k);measure(j,k,r)
 }
 return raw.map(([rub,a],i)=>[rub,a.filter((_,j)=>kept[i].has(j))])
}
function check(x){
 if(!Array.isArray(x)||x.length!==5||x[0]!==1||![0,1].includes(x[1])||![0,1].includes(x[2])||!optional(x[3]))throw 0
 let a=x[4]
 if(!Array.isArray(a)||a.length<(x[2]?4:1)||a.length>(x[2]?8:7)||x[2]&&x[3])throw 0
 let drawing=false
 for(let [i,r] of a.entries()){
  if(!Array.isArray(r)||!optional(r[0]))throw 0
  if(i&&r.length===1)continue
  if(r.length!==(drawing?3:2))throw 0
  let paths=drawing?unpack(r[2]):[]
  if(paths.length&&!visible(paths))throw 0
  if(!(paths.length&&r[1]==='')&&!good(r[1],40))throw 0
  drawing=!drawing
 }
 if(!fits(x)||!x[2]&&link([1,x[1],0,'',a]).length>3490-260*max(0,4-a.length))throw 0
 return x
}
function example(l){
 let a=group('grandma’s coming on sunday.',5).map(s=>tr(l,s)),b=group('mo',5).map(s=>tr(l,s))
 function pencil(...strokes){return pack(strokes.map(s=>[false,s.split(' ').map(pair=>pair.split(',').map(Number))]))}
 return [[b[0],a[0]],[b[1],a[1],pencil(
 '12,20 10,17 12,12 17,12 18,7 23,6 26,10 30,6 34,8 34,12 39,14 37,20',
 '13,19 13,27 17,32 25,34 34,30 37,19','14,22 17,19 22,20 23,24 20,27 16,26 14,22 26,22 27,19 33,19 35,24 32,26 28,26 26,22',
 '21,29 25,30 28,28','23,34 15,48 32,48 24,34','20,49 20,57 16,57','27,49 27,57 30,57','21,36 10,41','27,36 44,39',
 '37,44 56,43 57,55 37,56 37,44','43,43 44,38 50,38 50,43','6,59 59,58')],
 [b[2],a[2]],[b[3],a[3],pencil(
 '14,37 12,30 14,21 20,13 28,10 35,13 37,20 34,26 36,34 32,38 14,37','20,20 20,22','30,20 30,22','21,28 28,27','17,27','31,16','26,33',
 '34,30 39,26 44,30 49,19','44,15 48,9 59,17 55,23 44,15','6,37 57,38 58,55 7,56 6,37','8,41 57,42','42,35 54,35')],
 [b[4],a[4]]]
}
const demos=[example(0),example(1)]
const sheet='#fffbee',ink='#283436',blue='#203e51',cream='#ffefc4',honey='#ffbe4d',rust='#a43e25',moss='#19574b'
function canvas(w,h=w){let a=el('canvas');a.width=w;a.height=h;return a}
let c
function use(ctx,draw){
 let old=c;c=ctx;c.save();c.lineCap=c.lineJoin='round'
 try{draw()}finally{c.restore();c=old}
}
function at(x=0,y=0,z=1,a=0,h=z){c.save();c.translate(x,y);c.rotate(a);c.scale(z,h)}
function pop(){c.restore()}
function paint(f,s,n=3,p){
 if(f){c.fillStyle=f;p?c.fill(p):c.fill()}
 if(s){c.strokeStyle=s;c.lineWidth=n;p?c.stroke(p):c.stroke()}
}
function p(f,d,s,n){paint(f,s,n,new Path2D('M'+d))}
function line(s,d,n=3){p(null,d,s,n)}
function oval(f,x,y,w,h=w,a=0,s,n){c.beginPath();c.ellipse(x,y,w,h,a,0,tau);paint(f,s,n)}
function rect(f,x,y,w,h,r=0,s,n){
 c.beginPath()
 if(!r)c.rect(x,y,w,h)
 else{
  r=min(w/2,h/2,r);c.moveTo(x+r,y)
  for(let q of [[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y],[x,y,x+w,y]])c.arcTo(...q,r)
  c.closePath()
 }
 paint(f,s,n)
}
function grad(x,y,u,v,...colors){
 let g=c.createLinearGradient(x,y,u,v)
 colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
}
function star(x,y,z,f=cream){at(x,y,z);p(f,'0 -1Q.08 -.1 .9 0Q.1 .05 0 1Q-.06 .04 -.9 0Q-.08 -.1 0 -1');pop()}
function label(s,x,y,n,w,f=ink,serif=false,d=G.way(s)){
 c.font=serif?'italic bold '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif'
 c.fillStyle=f;c.textAlign='center';c.textBaseline='middle';c.direction=d;c.fillText(s,x,y,w)
}
function wrap(s,x,y,w,h,n,f=ink,serif=true){
 let a=G.fold(s,max(6,floor(1.72*w/n)),max(2,floor(h/n)+1)),z=min(n,h/(a.length*1.18))
 a.forEach((r,i)=>label(r,x,y+(i-(a.length-1)/2)*z*1.18,z,w,f,serif,G.way(s)))
}
function frame(ctx,w,h,fn){
 use(ctx,()=>{
  let W=c.canvas.width,H=c.canvas.height,s=min(W/w,H/h)
  rect(moss,0,0,W,H);at((W-s*w)/2,(H-s*h)/2,s);rect(cream,0,0,w,h);c.clip()
  fn()
  at(0,0,.72);rect(c.createPattern(grain,'repeat'),0,0,w/.72,h/.72);pop();pop()
 })
}
const grain=canvas(192)
{
 let g=grain.getContext('2d'),im=g.createImageData(192,192),seed=1000
 for(let i=0;i<im.data.length;i+=4){
  seed=Math.imul(seed,1664525)+1013904223>>>0
  im.data.fill(seed&256?255:15,i,i+3);im.data[i+3]=(seed>>>24)%31
 }
 g.putImageData(im,0,0)
}
// Erase only on the paper. A hole in the paper would otherwise show the birdhouse.
function pencil(ctx,paths,u=1){
 let w=ctx.canvas.width,tip
 use(ctx,()=>{
  c.clearRect(0,0,w,w)
  at(w*.039,w*.039,w*.922/63)
  let remaining=paths.reduce((n,[,a])=>n+max(1,a.length-1),0)*clamp(u)
  for(let [rub,a] of paths){
   if(remaining<=0)break
   let width=rub?5.7:1.62
   c.globalCompositeOperation=rub?'destination-out':'source-over'
   tip=[...a[0],rub]
   oval(blue,...a[0],width/2)
   c.beginPath();c.moveTo(...a[0])
   for(let j=1;j<a.length&&remaining>j-1;j++){
    let t=clamp(remaining-j+1),[x,y]=a[j-1]
    tip=[x+(a[j][0]-x)*t,y+(a[j][1]-y)*t,rub]
    c.lineTo(tip[0],tip[1])
   }
   paint(null,blue,width)
   remaining-=max(1,a.length-1)
  }
  pop()
 })
 return tip
}
const layer=canvas(608)
function sketch(s,x,y,w,u=1){
 rect(sheet,x-w/2,y-w/2,w,w,6)
 let tip=pencil(layer.getContext('2d'),unpack(s),u)
 c.drawImage(layer,x-w/2,y-w/2,w,w)
 return tip
}

// Profiles face right. Each caller holds the far end of a very real tin of peaches.
const tan='#bb6840',apricot='#ef9751',pink='#e98472',plum='#693445',night='#173647',mint='#a1c980'
function eye(x,y,r,t,look=0){
 if(t<0){line(ink,(x-r)+' '+y+'q'+r+' '+r+' '+(2*r)+' 0',4);return}
 oval('#fff9dc',x,y,r,r*1.1,0,ink,2.8)
 oval(ink,x+r*(.32+look),y-r*t*.17,r*.51,r*.72)
 oval('white',x+r*(.46+look),y-r*(.31+t*.17),r*.18)
}
function scarf(f){
 at(-2,42,1,-.15)
 p(f,'-47 4Q-101 33 -85 75L-58 65L-40 13Z',ink,3)
 line(cream,'-81 59l17 -5M-78 48l17 -5',5)
 rect(f,-62,-15,128,35,16,ink,4)
 for(let i=0;i<6;i++)line(cream,(-45+i*18)+' -6l-4 17',3)
 oval(f,-56,7,16,17,0,ink,3);pop()
}
function hat(u){
 if(!u)return
 at(-3,-49-125*(1-u),1,-.14-.65*(1-u))
 oval(ink,0,0,79,12)
 p(grad(-48,0,47,0,night,'#366076',night),'-40 0L-49 -68Q1 -76 47 -69L39 1Z',ink,4)
 oval('#447581',-1,-69,48,9,0,ink,4)
 p('#df5937','-42 -28Q0 -21 42 -28L40 -10Q2 -4 -40 -10Z')
 star(23,-17,11);pop()
}
function friend(j,t,reply=0,talk=0,cap=0){
 let nod=sin(t*3+j),blink=sin(3*t+j*2.3)>.991?-1:reply
 let fur=['#d89354','#fff3cf','#9dbb69','#514556','#ffebc2','#c2522c','#ef9a40','#96513a','#fff3d2'][j]
 const e=(x,y,r)=>eye(x,y,r,blink),fill=(f,s)=>p(f,s,ink,4),rim=(f,x,y,w,h,a=0)=>oval(f,x,y,w,h,a,ink,4)
 if(j===5){
  fill('#b7492e','-20 121Q-186 125 -159 -42C-134 -137 -33 -102 -66 -37Q-92 4 -113 -30Q-111 31 -42 36')
  line(apricot,'-48 104Q-135 79 -139 -11Q-137 -71 -98 -65',11)
 }
 if(j===2){
  rim(moss,-51,87,75,99,.16)
  for(let i=0;i<3;i++)line('#e9ba54','-120 '+(76+i*23)+'l28 -20 25 11 22 -17',6)
 }
 if(j===8){
  rim(fur,-45,110,98,58,-.14)
  fill(fur,'-70 124Q-24 63 -37 -15L20 -6Q10 65 34 136')
 }else{
  rim(fur,-6,91,80,90)
  oval(j===3?'#99756e':cream,14,101,49,71,-.16)
  if(j===7)for(let i=0;i<3;i++)for(let k=-1;k<=1;k++)line(tan,(k*24+6)+' '+(78+i*18)+'l7 5 7 -6',3)
 }
 at(0,nod*2-reply*11-talk*3,1,-.045+.038*nod-.13*reply+.044*talk)
 if(j===0){
  for(let i of [-1,1]){
   at(-29+i*24,-37,1,i*.21-.22+reply*.14+sin(t*3+i)*.033)
   rim(fur,0,-58,24,90)
   oval('#f4ae8b',1,-62,13,70);line('#944d3b','-4 -116q-7 43 1 88',3);pop()
  }
  rim(fur,1,-3,72,65)
  fill(cream,'-26 35Q-22 14 3 5Q36 -18 82 8Q102 44 49 51Q-7 65 -26 35')
  e(49,-21,11);e(7,-19,14)
  rim(plum,78,8,12,8,-.16)
  line(ink,'74 14Q58 39 36 25',3)
  if(talk)oval(plum,53,32,10,2+8*talk)
  for(let i=-1;i<=1;i++)line(ink,'3 '+(18+i*6)+'l-52 '+(i*12),1.8)
  oval(pink,-17,1,12,6)
  line(ink,'-10 -43q11 -9 21 -6',3)
 }else if(j===1){
  for(let i=-1;i<=1;i++)rim('#d6452b',-14+i*32,-69,21,36,i*.52)
  rim('#c9332c',50,38,15,29,-.17)
  fill(fur,'-77 33Q-52 7 -62 -24C-76 -103 72 -88 61 -6L69 31L47 25L38 54L18 43L-3 56L-20 43L-48 55L-46 34Z')
  for(let i=0;i<3;i++)line('#e39a50',(-50+11*i)+' 6l5 9',4)
  e(9,-19,16)
  line(ink,'-6 -39l-7 -8M4 -42L1 -53',3)
  at(51,4,1,talk*.53)
  fill('#ee7327','0 0L48 2L4 19Z');pop()
  fill(honey,'48 5Q59 -27 105 5Z')
  oval('#ef8653',-12,6,12,8)
 }else if(j===2){
  fill(fur,'-74 26Q-86 -33 -43 -51C-5 -72 43 -47 52 -17Q101 -16 80 25Q58 59 -16 52Z')
  oval('#d4de90',29,24,49,19)
  for(let i=0;i<4;i++)oval('#688d54',-50+i%2*16,-4+floor(i/2)*14,5)
  e(55,-17,10);e(7,-18,13)
  for(let i of [54,6])oval('#fffed82a',i,-13,21,22,0,plum,4)
  line(plum,'-15 -13L-66 -20M27 -12L33 -12',4)
  line(ink,'35 23q14 9 42 -5',3);oval(ink,73,-1,3)
  at(-53,-48,1,-.24)
  rim(rust,0,-6,39,17);rect('#ef7742',-13,-25,9,7,3);pop()
 }else if(j===3){
  rim(fur,-4,-1,76,68)
  fill('#bea18b','-39 24Q1 -29 84 4Q88 49 11 48Q-20 48 -39 24')
  rim('#eb9177',82,5,17,14)
  for(let i of [-10,32]){
   oval('#202433',i,-16,20,20,0,honey,4);line('#97c1ba',(i-10)+' -15l9 -10m-3 19 12 -13',3)
  }
  line(honey,'-31 -16L-71 -9',3);line(ink,'28 25q7 4 18 0',3)
  for(let i=0;i<3;i++)line(ink,'13 '+(9+i*5)+'l-44 '+(i*9-7),1.7)
 }else if(j===4){
  for(let i of [-1,1]){
   at(-8+i*31,-49,i,0,1)
   fill('#ba8645','-12 0Q-4 -58 48 -67Q24 -41 18 3Z')
   line(ink,'7 -28l14 8M1 -16l15 7',2)
   rim(fur,48,11,46,17,.32);oval(pink,52,15,33,8,.32);pop()
  }
  fill(cream,'0 12L16 88L25 74L38 91L55 18Z')
  fill(fur,'-58 -15Q-61 -70 4 -63Q62 -76 62 -2Q87 61 20 52Q-28 46 -58 -15')
  for(let i of [-14,36]){rim(honey,i,-14,12,14);rect(ink,i-9,-17,18,6,3)}
  rim('#efae7c',37,26,40,25)
  for(let i of [32,57])oval(ink,i,17,4,3)
  line(ink,'30 32q13 10 32 0')
  line(cream,'53 37q52 4 30 -25q-19 -12 -6 8q19 19 32 5',5)
 }else if(j===5||j===6||j===7){
  for(let i of [-1,1]){
   at(i*44,-28,i,0,1)
   fill(fur,'-38 -19L22 -60L25 9Z');p(pink,'-16 -16L15 -44L17 -3Z')
   if(j===5)line(ink,'14 -54l5 -25m0 20 14 -12',4)
   pop()
  }
  rim(fur,0,0,76,62)
  if(j===7){
   for(let x of [-21,38]){rim(cream,x,-10,32,34);e(x,-9,19)}
   fill(honey,'-2 6L22 6L8 29Z')
  }else{
   for(let x of [-11,37])e(x,-12,12)
   oval(cream,19,20,42,26)
   rim(ink,26,9,9,5);line(ink,'26 15q-3 15 -19 9M26 15q4 12 17 7')
   if(j===6)for(let i=-1;i<=1;i++)line(ink,'-11 '+(21+i*6)+'l-76 '+(i*11),2)
   else rect(sheet,16,29,14,13,2,ink,2)
  }
 }else{
  rim(fur,-4,-4,66,55)
  at(44,10,1,talk*.22);fill('#cb5327','-15 -6L79 10Q86 33 32 28Q-13 23 -15 -6');pop()
  fill('#ff9c31','-19 -12Q10 -18 30 -6L77 -1Q89 0 85 12Q38 22 -19 0Z')
  oval(ink,66,-3,4,3)
  e(8,-14,11);line(ink,'-7 -36q12 -8 23 -4',3)
  oval('#ffa881',-19,4,12,6)
  hat(cap)
 }
 pop()
 if(j!==1&&j!==4&&j!==7)scarf([moss,rust,'#277277','#c94f2e',moss,moss,rust,moss,'#ce4c34'][j])
}
function can(x,y,z,a=0){
 at(x,y,z,a)
 let steel=grad(0,-38,0,38,'#588680','#f5ffdf','#a4c6be','#6c9b98','#3a6768')
 p(steel,'-46 -35H50Q72 0 50 35H-46Z',ink,4)
 for(let i=0;i<5;i++){
  line('#42656a',(-21+13*i)+' -33q13 32 0 66',3)
  line('#f7efc4',(-17+13*i)+' -31q12 29 0 60',2)
 }
 oval('#639094',-45,0,19,36,0,ink,4);oval(night,-45,0,13,30,0,cream,2)
 line('#f8ffef','-22 -22h59',3);oval(ink,61,0,5)
 pop()
}
function phone(j,x,y,z,dir,t,reply,talk,cap){
 at(x,y,z*dir,0,z)
 friend(j,t,reply,talk,cap)
 can(97,53,.96,.18-.12*talk)
 oval([tan,cream,mint,'#766368',cream,tan,apricot,tan,cream][j],70,78,34,18,-.41,ink,4)
 line('#633d30','82 62l4 12M72 65l5 13',2)
 pop()
}
function walnut(){
 oval('#c18442',0,0,24,31,0,ink,4)
 line('#703625','-5 -23q-15 7 -5 21q-9 8 5 22M5 -22q15 8 5 21q9 10 -4 24',4)
 line('#ffda7e','0 -29Q-8 0 1 27',4)
}
function exchange(x,y,z,t,call=0){
 at(x,y,z)
 rect('#693623',-28,112,56,320,3,ink,5);rect('#b36a34',-20,112,14,320)
 rect('#a43b2a',-119,-93,238,239,4,ink,6)
 for(let i=-4;i<=4;i++)rect(i%2?'#c85d31':'#d9763b',i*25-10,-87,21,217)
 p('#ed8c3b','-121 -80L0 -200L121 -80Z',ink,4)
 rect('#642839',-87,-99,174,200,78,ink,5)
 oval(night,0,4,75,91)
 p(moss,'-153 -73L-150 -103L-12 -220Q0 -230 15 -219L154 -99L148 -72L0 -183Z',ink,6)
 line('#82b897','-135 -99L0 -207L139 -97',5)
 star(0,-147,21)
 for(let i of [-1,1])oval(honey,i*98,79,6,6,0,ink)
 at(-2,2+sin(t*3)*3,1,-.08+.055*sin(t*2.4))
 p(night,'-57 75Q-92 33 -64 -27Q-36 -95 11 -72Q73 -70 69 5L65 80Z',ink,4)
 oval(cream,14,54,53,48)
 p('#327a83','-55 76Q-101 71 -69 1Q-35 18 -26 46Z',ink,4)
 line('#95d2c0','-60 29l12 24M-69 38l9 21',4)
 p(night,'-50 -49Q-105 -72 -84 -82L-52 -73L-74 -105Q-29 -115 -5 -60')
 line(ink,'-59 2Q-79 -106 4 -90Q74 -81 64 -2',16)
 line(honey,'-60 -3Q-69 -103 4 -88Q67 -80 65 -12',5)
 at(-57,-1);walnut();pop()
 eye(1,-24,16,call);eye(44,-26,12,call)
 line(cream,'-20 -48q10 -10 24 -8M35 -46q5 -7 13 -6',3)
 at(32,1,1,.16+.44*call);p('#d05f26','-13 -5L63 -1L-2 19Z',ink,4);pop()
 p(honey,'18 0Q30 -22 64 -10L102 0Q81 9 18 3Z',ink,4)
 line(ink,'-54 24Q-41 54 11 32',7);line(honey,'-54 24Q-41 54 11 32',2)
 oval(ink,11,32,10,8)
 pop()
 rect(tan,-137,88,274,23,6,ink,5);rect('#f9af60',-132,91,264,6,3)
 rect(night,-99,109,198,63,8,ink,5)
 for(let i=0;i<6;i++){
  oval(i===floor(t*3)%6?cream:i%2?honey:'#e8643c',i*29-73,125,7,7,0,'#e7bc74',2)
  oval(ink,i*29-73,149,8,8,0,'#97c4a9',3)
 }
 line('#f46a41','-73 149C-73 210 14 210 14 149',6)
 line('#f4ca63','-14 149C-14 236 74 211 72 149',6)
 pop()
}

function evening(w,h,pan=0){
 rect(grad(0,0,0,h,'#427982','#e6926c','#ffce73','#f9dc87','#64936a','#154a48'),0,0,w,h)
 let sun=w*.74-26*pan
 for(let r of [164,125,94,76])oval(r===76?'#fff3b2':'#ffdf6d3d',sun,h-385,r)
 for(let i=-1;i<7;i++){
  at(((i*265+1200-36*pan)%1250)-180,h-500+i*38,.67+i%3*.18)
  p('#ffedb866','-173 8Q-109 1 -77 -5Q-57 -44 -22 -27Q19 -87 71 -15Q101 -20 121 0L159 7Z');pop()
 }
 for(let j=0;j<3;j++){
  at(0,h-288+j*49)
  let f=['#b37966','#7e8057','#3e7252'][j]
  for(let i=-1;i<7;i++){
   let x=i*234-(pan*(17+21*j))%234
   oval(f,x,16,163,59+27*cos(i*2+j))
   if(j===0){
    at(x+25,-21,1.1);rect(f,-33,-57,76,68)
    p(f,'-44 -55L-5 -99L52 -56Z');rect(f,17,-92,10,32)
    rect(honey,-8,-43,10,13);rect(honey,18,-43,10,13);pop()
   }else{
    for(let k=-2;k<=2;k++)oval(f,x+46*k,-27,33,74+31*cos(4*i+k),.15*k)
   }
  }
  rect(f,0,14,w,300);pop()
 }
 for(let i=0;i<21;i++)star((i*133+61)%w,(i*i*11+42)%(h-265),i%4+3,'#fff3c3c9')
 at(0,h)
 for(let i=-1;i<13;i++){
  let x=i*96-((pan*398)%96)
  at(x,-163+6*sin(7*i))
  p(grad(0,0,20,190,'#cd7846','#aa5636','#663732'),'1 196V4L14 -12L69 -17L90 0V196Z','#613833',4)
  line('#ffd682','7 77V7L17 -5L66 -10',4)
  for(let k=1;k<5;k++)line('#702c2547',k*17+' 6q-6 42 0 72t1 100',3)
  oval(ink,43,86,6);oval('#f7c76f',42,84,3);pop()
 }
 rect('#884128',0,-79,w,38,0,ink,4);rect('#da8250',0,-76,w,7)
 pop()
}
function leaves(w,h,pan=0){
 for(let i=-1;i<w/65+2;i++){
  let x=i*65-(pan*445)%65,y=h-13+15*sin(7*i)
  at(x,y,1,sin(25*i)*.33)
  for(let j=-2;j<3;j++){
   at(0,32,1,j*.56)
   let a=64+17*sin(i*33+j*5)
   oval(j%2?'#225950':'#153f3c',0,-a/2,22,a*.68)
   line('#71935d','0 0V'+(-a),2);pop()
  }
  if(i%3!==1){
   line(moss,'0 17L0 -54',5)
   at(0,-53,.62+.14*cos(i))
   for(let k=0;k<7;k++){c.rotate(tau/7);oval(i%3?cream:'#ed7138',0,-18,8,16)}
   oval(honey,0,0,11);pop()
  }
  pop()
 }
}
function post(x,y){
 at(x,y)
 p(grad(-32,0,35,0,'#ffbe65','#ce773d','#9c472c'),'-34 184V-12L-20 -22H21L34 -11V184Z',ink,4)
 line('#ffcf7d','-28 147V-10L-20 -15H19',5)
 for(let i=-1;i<2;i++)line('#954530',i*17+' 3q-9 40 1 100',2)
 oval(ink,1,33,7);oval('#ffc891',0,30,4);pop()
}
function taut(x,y,b,d,u=0,sag=45){
 let s=x+' '+y+'Q'+((x+b)/2)+' '+((y+d)/2+sag*(1-u))+' '+b+' '+d
 line(ink,s,9);line('#ffd17b',s,4)
}
function welcome(ctx){
 frame(ctx,960,620,()=>{
  evening(960,620)
  exchange(480,247,1.07,.4,.5)
  for(let x of [154,806])post(x,443)
  phone(0,163,318,1.51,1,.7,.18,.95)
  phone(1,801,329,1.56,-1,.8,.26,.05)
  taut(392,413,403,405,.2,130);taut(565,421,574,406,.2,102)
  leaves(960,620)
 })
}
function poster(ctx,l){
 frame(ctx,1200,630,()=>{
  evening(1200,630)
  exchange(890,289,1.22,.45,.86)
  post(221,537);phone(0,238,405,1.73,1,1,.43,1)
  taut(502,517,803,471,.77,167)
  leaves(1200,630)
  at(417,123,1,-.045)
  p(sheet,'-331 -79H275Q331 -79 331 -17V22Q331 77 275 77H64L23 123L24 77H-281Q-335 77 -335 19V-32Q-335 -72 -303 -79Z',ink,6)
  label(tr(l,'you heard what?'),0,-4,86,594,ink,true);pop()
 })
}
const lastWord=a=>latest(a,2)
function clock(a){
 let beat=min(3.35,15/a.length),end=beat*a.length
 return {beat,end,total:end+5}
}
function card(ctx,a,l){
 frame(ctx,800,1000,()=>{
  evening(800,1000)
  rect(grad(0,0,0,163,'#162d38ac','#162d3800'),0,0,800,163)
  label(tr(l,'you heard what?'),400,82,72,740,sheet,true)
  let last=latest(a),even=last.length===3
  for(let j=0;j<2;j++){
   let row=j?lastWord(a):a[0]
   at(208+384*j,365,1,j?.034:-.034)
   rect('#60321c4d',-176,-199,359,445,8);rect(sheet,-180,-211,360,445,7)
   rect(null,-167,-198,334,419,5,'#c58550',2)
   label(tr(l,j?'last':'first'),0,-155,32,299,rust)
   wrap(row[1],0,-12,313,220,44)
   if(row[0])label(row[0],0,167,34,298,moss)
   oval(rust,0,-206,12);oval(honey,-2,-209,6);pop()
  }
  if(even){
   at(589,785,1,.07);rect(sheet,-147,-162,294,319,5)
   if(last[2])sketch(last[2],0,-23,232)
   else wrap(last[1],0,-22,269,202,35)
   label(tr(l,'last picture'),0,117,25,263,rust);pop()
  }else exchange(570,770,.86,1,.26)
  phone(8,226,792,1.23,1,1,.12,0,1);leaves(800,1000)
 })
}
function panel(a,l,i,u){
 let r=a[i],pic=!!r[2]
 at(400,234)
 p('#8e402955','-347 -193H352V207H-347Z')
 rect(sheet,-353,-203,706,400,22,ink,4)
 p(sheet,'-190 186L-213 249L-110 185')
 line(ink,'-195 198L-213 249L-129 198',4)
 if(pic){
  let tip=sketch(r[2],0,-21,305,ease((u-.015)/.76))
  if(u<.775&&tip){
   let [x,y,rub]=tip
   at((x-31.5)*4.464,-21+(y-31.5)*4.464,.84,1.04+.09*sin(u*23))
   at(0,rub?148:-31)
   p(honey,'-12 -134H12V0L0 31L-12 0Z',ink,3)
   p(ink,'-6 17L0 31L6 17Z');rect(pink,-12,-150,24,19,3,ink,3);pop();pop()
  }
 }else wrap(readTurn(r,l),0,-28,636,239,63)
 let n=r[0]||tr(l,cast[i])
 label(n,0,155,37,555,moss)
 pop()
}
function film(ctx,t,a,l){
 if(ctx.canvas.width>ctx.canvas.height)return poster(ctx,l)
 let {beat,end,total}=clock(a)
 t=max(0,min(total,t))
 if(t>=end+2.5)return card(ctx,a,l)
 frame(ctx,800,1000,()=>{
  let finale=t>=end,i=finale?a.length:floor(t/beat),u=finale?(t-end)/2.5:t/beat-i
  let pan=i+(finale?0:ease((u-.79)/.21)),dx=(i-pan)*480,j=finale?8:i,k=i+1===a.length?8:i+1
  evening(800,1000,pan)
  let who=j=>j<a.length?j:8
  if(!finale&&i===floor(a.length/2)-1)exchange(410+dx,619,.57,t,abs(sin(t*10)))
  for(let h=-1;h<=2;h++){
   let pos=i+h,x=158+dx+h*480
   if(pos<0||pos>a.length||x< -175||x>970)continue
   post(x,830)
   let dir=h===0?1:-1
   if(h===1&&u>.9)dir=1
   let turn=h===1?exp(-((u-.90)**2)*530):0
   let y=727+(h===1?9:0)
   phone(who(pos),x,y-22*turn,1.19-.085*turn,dir,t,h===1?ease((u-.47)*3.5):.18,h===0&&j!==3?abs(sin(t*11))*.85:0,finale?ease((u-.26)/.43):0)
  }
  if(!finale){
   let tight=ease((u-.18)*4)
   if(u<=.9)taut(340+dx,807,457+dx,816-22*exp(-((u-.90)**2)*530),tight,133)
   else{
    taut(340+dx,807,494+dx,1007,0,112)
    if(i+1<a.length)taut(820+dx,794,937+dx,816,0,133)
   }
   let v=clamp((u-.34)/.39)
   if(v>0&&v<1)star(340+dx+117*v,808+8*v+sin(PI*v)*67*(1-tight),19)
   panel(a,l,i,u)
  }else{
   exchange(578,692,.98,t,.55)
   taut(340,809,506,840,.75,136)
   rect(sheet,40,45,720,347,22,ink,4)
   label(tr(l,'the goose'),400,109,38,608,rust)
   wrap(lastWord(a)[1],400,248,635,200,56)
  }
  leaves(800,1000,pan)
 })
}
// INTERFACE
let lang=home,mode='',rows=[],demo=false,here,away=false,job,prepared,file,picture,
 release,playing=false,pos=0,index=0,raf,last,sound=false,retry=false,ac,speech,track
const context=()=>C.getContext('2d'),set=(s,v)=>$(s).textContent=v,
 notice=k=>set('#notice',k?L(k):''),press=(b,on)=>b.setAttribute('aria-pressed',String(on)),
 landscape='sunset over a garden fence. a hare and a hen hold tin cans. between them a magpie in a birdhouse wears a walnut headset.',
 caption=(r,i)=>[L(cast[i]),r[0]&&iso(r[0])].filter(Boolean).join(' · ')
function put(p,t,s='',cls=''){
 let b=el(t);if(s)b.textContent=s;if(cls)b.className=cls;p.append(b);return b
}
function row(p=W){return put(p,'div','','row')}
function say(k,p=W,cls='small'){return put(p,'p',L(k),cls)}
function button(p,k,fn,cls='',id=''){
 let b=put(p,'button',L(k),cls);b.type='button'
 if(id)b.id=id
 b.onclick=()=>{if(!job&&!away&&b.isConnected)fn(b)}
 return b
}
function details(p,k){let b=put(p,'details');put(b,'summary',L(k));return b}
function field(p,k,id,v='',long=false){
 let lab=put(p,'label',L(k)),b=put(lab,long?'textarea':'input')
 b.dir='auto';b.id=id;b.autocomplete='off';b.value=v
 if(long)b.rows=2
 b.oninput=()=>{clearError();resetShare()}
 return b
}
function resetShare(){
 I.replaceChildren();B.hidden=true;B.value='';B.setAttribute('aria-label',L('copy link'))
}
function clearError(){
 for(let b of document.querySelectorAll('[aria-invalid]')){b.removeAttribute('aria-invalid');b.removeAttribute('aria-describedby')}
 let d=$('#description')
 if(d){
  if($('#descriptionHelp').hidden)d.removeAttribute('aria-describedby')
  else d.setAttribute('aria-describedby','descriptionHelp')
 }
 set('#error','')
}
function problem(b,k,params){
 clearError()
 let e=$('#error')
 if(b){
  ;(b.closest('label')||b).after(e)
  b.setAttribute('aria-invalid','true');b.setAttribute('aria-describedby','error')
  b.focus({preventScroll:true})
 }
 e.textContent=L(k,params);e.scrollIntoView({block:'nearest'})
 keepVisible()
 return false
}
function validate(b,n,blank=false){
 let s=trim(b.value)
 if(!s&&blank)return true
 if(!good(s,n))return problem(b,'use up to {n} letters here.',{n})
 return true
}
function keepVisible(){
 let a=document.activeElement,v=window.visualViewport
 if(!v||v.scale>1.05||!a?.matches('input,textarea'))return
 requestAnimationFrame(()=>{
  if(a!==document.activeElement)return
  let r=a.getBoundingClientRect(),y=v.offsetTop+8,b=y+v.height-16
  let bottom=a.hasAttribute('aria-invalid')?$('#error').getBoundingClientRect().bottom:r.bottom
  if(r.top<y)scrollBy(0,r.top-y)
  else if(bottom>b)scrollBy(0,min(r.top-y,bottom-b))
 })
}
for(let k of ['resize','scroll'])window.visualViewport?.addEventListener(k,keepVisible)
document.addEventListener('focusin',keepVisible)
function rules(){
 let d=details(M,'how it travels')
 say('you see the last message. anyone with the link can read the whole line, names and all. leave private things out.',d)
 say('two replies to one link grow two fences. we have plenty of garden.',d)
 say('after four turns anyone can end it. at eight, the goose takes the call.',d)
}
function page(m,title,n=0){
 stop();release?.();release=null;mode=m
 $('#out').before($('#error'));clearError();resetShare();notice('')
 for(let p of [W,M,$('#strip')])p.replaceChildren()
 $('#strip').hidden=$('#out').hidden=F.hidden=true
 $('#stage').className=m
 document.documentElement.lang=lang?'es':'en';document.title=L('you heard what?')
 let b=$('#language')
 b.textContent=L(lang?'English':'español');b.lang=lang?'en':'es';b.hidden=!['home','intro','finish'].includes(mode)
 S.hidden=!['show','intro','finish'].includes(m);soundLabel()
 set('#count',n?L('turns so far · {n} of 8',{n}):'')
 set('h1',title)
 C.setAttribute('aria-label',L(landscape))
 for(let b of [C,$('#count')])b.setAttribute('aria-hidden',String(m==='show'))
 let big=m==='show'||m==='finish'
 C.width=big?1200:1440;C.height=big?1500:930
 if(!big&&m!=='turn')welcome(context())
 $('h1').focus({preventScroll:true});scrollTo(0,0)
}
function homePage(){
 ending=null;demo=false;rows=[];clearMedia()
 page('home',L('you heard what?'))
 say('one writes. the next draws. the next says what they see. four to eight turns, one link at a time.',W,'')
 button(row(),'start a line',()=>turn([]),'go','new')
 button(row(),'try the example',()=>{demo=true;rows=demos[lang];clearMedia();intro()},'plain','try')
 say('one night i put a call through exactly as i got it. nobody rang back.',M,'operator')
 rules()
}
function share(x){
 try{check(x)}catch{return problem(null,'a little shorter, caller. i’m running out of string.')}
 G.send(link(x),{info:I,box:B})
}
function sendControls(fn,video=false){
 $('#out').hidden=false;F.hidden=!video
 let b=$('#send');b.textContent=L('send it')
 b.onclick=()=>{if(!away&&!job)fn()}
 F.textContent=L(file?'send or save':prepared?'tap to record':'as a video')
}
new MutationObserver(()=>{
 if(!lang)return
 for(let e of [I,...I.querySelectorAll('button')])for(let n of e.childNodes)
  if(n.nodeType===3&&words.has(n.data)&&n.data!==L(n.data))n.data=L(n.data)
 if(!B.hidden)B.setAttribute('aria-label',L('the link. use copy, or press and hold'))
}).observe(I,{childList:true,subtree:true})
function imageOf(p,r){
 let d=canvas(640);d.className='sketch';d.setAttribute('role','img');d.setAttribute('aria-label',readTurn(r,lang))
 pencil(d.getContext('2d'),unpack(r[2]));p.append(d)
}
function visible(paths){
 let ctx=layer.getContext('2d')
 pencil(ctx,paths)
 let a=ctx.getImageData(0,0,layer.width,layer.height).data
 for(let i=3;i<a.length;i+=4)if(a[i]>96)return true
 return false
}
function pad(p,draft){
 let switcher=row(p.previousElementSibling),box=put(p,'div'),tools=row(box),pad=canvas(672)
 switcher.classList.add('choice')
 switcher.append(p.previousElementSibling.querySelector('h2'))
 tools.id='pencils';pad.id='pad';pad.tabIndex=-1;pad.setAttribute('role','img')
 pad.setAttribute('aria-label',L('a square of paper. draw with one finger, or use words below.'))
 box.append(pad)
 let raw=draft.raw,g=pad.getContext('2d'),rub=false,id=null,stroke,cleanPaths,points=raw.reduce((n,r)=>n+r[1].length,0)
 let pen=button(tools,'pencil',()=>choose(false)),eraser=button(tools,'eraser',()=>choose(true))
 let undo=button(tools,'undo last',()=>{finish();points-=raw.pop()[1].length;redraw()})
 let clear=button(tools,'clear page',()=>{finish();raw.length=points=0;redraw()})
 let toggle=button(switcher,'draw in words',()=>{finish();[desc.value,draft.other]=[draft.other||'',desc.value];draft.words=!draft.words;sync();if(draft.words)desc.focus()},'plain','inWords')
 let label=put(p,'label'),title=put(label,'span'),desc=put(label,'textarea')
 desc.id='description';desc.rows=2;desc.autocomplete='off';desc.dir='auto';desc.value=draft.line
 desc.oninput=clearError
 let help=say('for someone listening, tell them the shapes you see. keep the line to yourself.',p)
 help.id='descriptionHelp';desc.setAttribute('aria-describedby',help.id)
 function sync(){
  help.hidden=!draft.words;box.hidden=draft.words;clearError();notice('')
  toggle.textContent=L(draft.words?'use the pencil':'draw in words')
  desc.rows=draft.words?2:1
  title.textContent=L(draft.words?'put the picture into words · 40 letters':'for someone listening · optional · 40 letters')
 }
 function choose(r){rub=r;press(pen,!r);press(eraser,r)}
 function redraw(){
  cleanPaths=simplify(raw);pencil(g,cleanPaths)
  eraser.disabled=clear.disabled=undo.disabled=!raw.length
  if(!raw.length)choose(false)
  clearError();notice(raw.length>=48||points>=6000?'my pencil’s down to a stub. try undo, or send it as it is.':'')
 }
 function finish(e){
  if(id===null||e&&e.pointerId!==id)return
  let old=id;id=null;stroke=null
  try{if(pad.hasPointerCapture?.(old))pad.releasePointerCapture(old)}catch{}
  redraw()
 }
 release=()=>finish()
 function move(e){
  if(e.pointerId!==id)return
  let r=pad.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,
   u=round(63*clamp((x-.039)/.922)),v=round(63*clamp((y-.039)/.922)),last=stroke[stroke.length-1]
  if(!last||u!==last[0]||v!==last[1]){stroke.push([u,v]);points++}
  if(points>=6000||x<0||x>1||y<0||y>1)return finish()
  pencil(g,[...cleanPaths,[rub,stroke]])
 }
 pad.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||id!==null||away||points>=6000||raw.length>=48)return
  e.preventDefault();document.activeElement?.blur();id=e.pointerId
  try{pad.setPointerCapture(id)}catch{}
  raw.push([rub,stroke=[]]);move(e)
 }
 pad.onpointermove=move;pad.onpointerup=e=>{move(e);finish(e)}
 pad.onpointercancel=pad.onlostpointercapture=finish
 pad.onpointerleave=e=>{if(!pad.hasPointerCapture?.(e.pointerId))finish(e)}
 pad.oncontextmenu=e=>e.preventDefault()
 sync();redraw()
 return {desc,read:()=>{
  finish()
  if(draft.words)return ''
  if(!visible(cleanPaths))return problem(toggle,'draw a mark or choose “draw in words.”')
  return pack(cleanPaths)
 }}
}
function endOption(a,p,back){
 if(a.length<4)return
 let d=details(p,'that’s enough')
 say('end here and hear the whole fence? the links already out there can carry on.',d)
 let r=row(d)
 button(r,'end the line',()=>endLine(a,'',back),'go','end')
 button(r,'keep it open',()=>{d.open=false;d.querySelector('summary').focus()},'plain')
}
function turn(a,to='',draft={raw:[],name:to,line:'',words:false}){
 clearMedia();ending=null;demo=false;rows=a
 set('#bad','')
 let n=a.length,prior=latest(a),drawing=prior?.length===2
 page(n?'turn':'start',!n?L('go ahead, caller.'):to?L('your turn, {name}',{name:iso(to)}):L('your turn'),n)
 let pair=put(W,'div','',n?'pair':''),left=put(pair,'div'),right=put(pair,'div')
 if(n){
  if(prior[0])put(left,'p',L('from {name}',{name:iso(prior[0])}),'small')
  if(prior[2]){
   imageOf(left,prior)
   if(prior[1])put(details(left,'in words'),'p',prior[1]).dir='auto'
   else say('you can pass or ask in the chat.',left)
  }else put(left,'p',prior[1],'slip').dir='auto'
  put(drawing?left:right,'h2',L(drawing?'draw this':'what’s this?'))
 }
 let sketch=drawing?pad(right,draft):null
 let line=sketch?.desc||field(right,'one line · 40 letters','line',draft.line,true)
 if(!n){
  let d=details(right,'one of the magpie’s');d.className='ideas'
  for(let k of ideas)button(d,k,()=>{line.value=L(k);clearError();d.open=false;line.focus()})
 }
 let name=field(right,'your name · optional · 12 letters','name',draft.name)
 say('the whole line travels in this link. leave private things out.',right)
 function back(){draft.name=name.value;draft.line=line.value;turn(a,to,draft)}
 button(row(right),'put it on the line',()=>{
  let s=drawing?sketch.read():''
  if(s===false||!validate(line,40,!!s)||!validate(name,12,true))return
  let item=[trim(name.value),trim(line.value)]
  if(drawing)item.push(s)
  commit(item)
 },'go','submit')
 function commit(item,passing=false){
  let next=[...a,item],count=next.length,used=link([1,lang,+(count===8),'',next]).length
  if(used>3490-260*max(0,4-count)){
   if(item[2])return problem($('#inWords'),'no more string. undo a stroke or draw in words.')
   return problem(passing?name:line,'a little shorter, caller. i’m running out of string.')
  }
  if(count===8||count>=4&&used>3150)return endLine(next,count===8?'that’s eight. the goose has been here since breakfast.':'i can’t carry any more, caller.',back)
  postTurn(next,back,passing)
 }
 if(n){
  button(row(right),'pass',()=>{if(validate(name,12,true))commit([trim(name.value)],true)},'plain','pass')
  endOption(a,right)
 }else button(row(right),'go back',homePage,'plain')
 rules()
}
function postTurn(a,back,passing=false){
 rows=a
 page('post',L(passing?'you passed. the message goes on unchanged.':'i see exactly what you mean.'),a.length)
 say('send this link to the next caller in the chat.')
 say('the whole line travels in this link. leave private things out.',M)
 let next=field(W,'who’s next? · optional · 12 letters','to')
 next.addEventListener('input',()=>notice(''))
 sendControls(()=>{
  if(!validate(next,12,true))return
  let to=trim(next.value),x=[1,lang,0,to,a]
  if(!fits(x))return problem(next,'a little shorter, caller. i’m running out of string.')
  set('#notice',to?L('this one’s for {name}.',{name:iso(to)}):'')
  share(x)
 })
 endOption(a,M,back)
 button(row(M),passing?'go back':'change my turn',back,'plain','change')
 rules()
}
function endLine(a,why,back){
 rows=a;demo=false;clearMedia()
 intro(why,back)
}
function releases(){
 if(demo)return
 say('send this last link back to the whole chat.')
 sendControls(()=>share([1,lang,1,'',rows]),true)
}
let ending
function intro(why='',back){
 ending=[why,back]
 page('intro',L('the goose is on the line.'),rows.length)
 if(why)say(why,W,'operator')
 let r=row()
 if(!calm.matches)button(r,'hear the whole line',()=>reveal(true),'go','play')
 button(r,'one can at a time',()=>reveal(false),calm.matches?'go':'','step')
 button(row(),'all at once',finishPage,'plain','all')
 releases()
 if(back)button(row(M),'change my turn',back,'plain','change')
 if(demo)button(row(M),'start a line',()=>turn([]),'plain','new')
 say('turn on sound to hear the last line if your device has a voice for it.',M)
}
function clearMedia(){picture=file=prepared=track=moviePlan=null}
function big(){
 G.bigger(rows.map((r,i)=>caption(r,i)+'\n'+iso(readTurn(r,lang))).join('\n\n'))
 $('#bigger').setAttribute('aria-label',L('in large letters'));set('#bigger button',L('close'))
 let p=$('#bigger p');p.tabIndex=0;p.scrollTop=0;p.focus({preventScroll:true})
}
function finishPage(){
 page('finish',L('that’s what they said, love. i only work here.'))
 card(context(),rows,lang)
 let first=rows[0],end=lastWord(rows),last=latest(rows)
 C.setAttribute('aria-label',[L('the first and last words, side by side'),iso(first[1]),iso(end[1]),last.length===3?L('last picture')+' '+iso(readTurn(last,lang)):''].filter(Boolean).join('\n'))
 let o=row()
 button(o,'play again',()=>reveal(!calm.matches),'','again')
 button(o,'one can at a time',()=>reveal(false))
 button(o,'say it aloud',()=>{sound=true;retry=false;soundLabel();aloud()},'plain','read')
 releases()
 let r=row(M)
 button(r,'save the card',()=>save(picture),'','save').disabled=true
 button(r,'print the strip',()=>window.print(),'','print')
 button(r,'read it larger',big,'plain')
 button(row(M),'start a new line',()=>turn([]),demo?'go':'plain','new')
 let box=$('#strip');box.hidden=false
 put(box,'h2',L('all along the fence'))
 let ol=put(box,'ol');ol.setAttribute('role','list')
 rows.forEach((r,i)=>{
  let li=put(ol,'li')
  put(li,'p',(i+1)+' · '+caption(r,i),'tag')
  if(r[2]){imageOf(li,r);li.lastElementChild.setAttribute('aria-hidden','true')}
  put(li,'p',readTurn(r,lang),r[2]?'small':'').dir='auto'
 })
 let b=$('#save'),a=rows,l=lang
 fonts.then(()=>{
  if(!b.isConnected)return
  if(picture){b.disabled=false;return}
  let v=canvas(1600,2000)
  card(v.getContext('2d'),a,l)
  v.toBlob(blob=>{
   v.width=v.height=1
   if(!b.isConnected)return
   if(!blob)return notice('try the print button instead.')
   picture=new File([blob],L('telephone.png'),{type:'image/png'});b.disabled=false
  })
 })
}

// Plucked string, the plugs in the walnut exchange, graphite and a very small brass band.
function score(a,ctx){
 const {beat,end,total}=clock(a),rate=48000,n=round(rate*total)
 let b=ctx?ctx.createBuffer(1,n,rate):new AudioBuffer({length:n,sampleRate:rate,numberOfChannels:1})
 let data=b.getChannelData(0),seed=2374
 function add(t,d,fn){
  let lo=round(t*rate),size=min(n-lo,round(d*rate)),h=0
  for(let i=0;i<size;i++){
   seed=Math.imul(1664525,seed)+1013904223>>>0
   let r=seed/2147483648-1;h+=.22*(r-h)
   data[lo+i]+=fn(i/rate,i/size,r,h)*min(1,i/112,(size-i)/415)
  }
 }
 function pluck(t,f,level){
  add(t,.84,(s,u,r)=>{
   let p=tau*f*s*(1+.042*exp(-40*s))
   return level*exp(-6*s)*(sin(p)+.48*sin(2*p)*exp(-2*s)+.25*sin(3.02*p)+.6*r*exp(-140*s))
  })
 }
 let notes=[294,370,440,494,392,330,440,370]
 a.forEach((r,i)=>{
  let t=beat*i
  for(let k of [0,1])add(t+.03+.081*k,.13,(s,u,x)=>.14*exp(-42*s)*(sin(s*(k?2113:1700))+x))
  pluck(t+.39*beat,notes[i],.132)
  pluck(t+.45*beat,notes[i]*2,.052)
  if(r[2]){
   let paths=unpack(r[2]),units=paths.reduce((m,[,p])=>m+max(1,p.length-1),0),at=0
   let time=u=>t+beat*(.015+.76*(.5-sin(Math.asin(1-2*u/units)/3)))
   for(let [rub,p] of paths){
    let start=time(at);at+=max(1,p.length-1)
    add(start,max(.022,time(at)-start),(s,u,x,h)=>{
     let drag=sin(PI*u)**.45*(.6+.26*cos(49*s)+.14*sin(91*s))
     return drag*(rub?.43*h:.15*(x-h)+.046*sin(s*5198)*sin(62*s))
    })
   }
  }
 })
 for(let i of [0,1]){
  let ph=0
  add(end+.13+i*.31,.26+i*.17,(s,u)=>{
   ph+=tau*(229-40*i+48*sin(u*PI)-34*u)/rate
   return .116*sin(PI*u)**.7*(sin(ph)+.45*sin(2*ph)+.32*sin(3*ph)+.17*sin(5*ph))
  })
 }
 ;[294,370,440,587,740].forEach((f,i)=>pluck(end+2.43+.106*i,f,.126))
 for(let i=3800;i<n;i++)data[i]=.89*Math.tanh(data[i]+.16*data[i-3800])
 return b
}
function soundLabel(){
 S.textContent=L(retry?'retry sound':sound?'sound on':'sound off');press(S,sound&&!retry)
}
function hush(){
 if(speech){speech=null;window.speechSynthesis?.cancel()}
 G.close(ac);ac=null;G.loud(false)
}
function listen(test=false){
 if(!sound||retry||job||away)return
 let q
 function fail(){
  if(q!==ac)return
  if(mode==='show'&&playing)pause()
  else hush()
  retry=true;soundLabel()
 }
 try{
  G.close(ac);ac=q=null;G.loud(true)
  q=ac=new(window.AudioContext||window.webkitAudioContext)()
  let running=q.state==='running'
  q.onstatechange=()=>{
   if(q.state==='running')running=true
   else if(running||q.state==='closed'||q.state==='interrupted')fail()
  }
  let tap=q.createBufferSource()
  tap.buffer=q.createBuffer(1,1,q.sampleRate);tap.connect(q.destination);tap.start()
  q.resume().then(()=>{if(q.state==='running')running=true},fail)
  let src=q.createBufferSource()
  if(!track)track=score(rows,q)
  src.buffer=track;src.connect(q.destination)
  if(!test)src.playbackRate.value=pace()
  if(test)src.start(0,clock(rows).end+2.4,1.15)
  else src.start(0,pos)
  src.onended=()=>{if(ac===q){G.close(q);ac=null;if(!speech)G.loud(false)}}
  setTimeout(()=>{if(ac===q&&(q.state!=='running'||!q.currentTime))fail()},1150)
 }catch{fail()}
}
function aloud(){
 if(!sound||retry||away||job)return
 let synth=window.speechSynthesis,v
 function unavailable(){notice('the words are here. no voice is available right now.')}
 try{
  let text=lastWord(rows)[1],letter=text.match(/\p{L}/u)?.[0]||''
  let code=/\p{Script=Hangul}/u.test(letter)?'ko':/\p{Script=Arabic}/u.test(letter)?'ar':lang?'es':'en'
  let voices=synth.getVoices().filter(v=>v.localService&&v.lang.toLowerCase().split(/[-_]/)[0]===code)
  if(!voices.length)return unavailable()
  if(speech){speech=null;synth.cancel()}
  v=speech=new SpeechSynthesisUtterance(text)
  v.voice=voices.find(q=>q.lang===(lang?'es-MX':'en-US'))||voices[0]
  v.lang=v.voice.lang
  v.onend=v.onerror=e=>{
   if(speech!==v)return
   speech=null;if(!ac)G.loud(false)
   if(e.type==='error')unavailable()
  }
  let started=false
  v.onstart=()=>{started=true}
  notice('');G.loud(true);synth.speak(v)
  setTimeout(()=>{
   if(speech!==v||started)return
   speech=null;synth.cancel()
   if(!ac)G.loud(false)
   unavailable()
  },3500)
 }catch{speech=null;if(!ac)G.loud(false);unavailable()}
}
S.onclick=()=>{
 if(away||job)return
 sound=retry||!sound;retry=false;soundLabel();hush()
 if(sound){
  try{window.speechSynthesis?.getVoices()}catch{}
  if(mode==='finish'||mode==='show'&&index===rows.length)aloud()
  else listen(!playing)
 }
}
function stop(){
 playing=false;cancelAnimationFrame(raf);hush()
}
function redraw(){
 if(job||away)return
 if(mode==='show')film(context(),pos,rows,lang)
 else if(mode==='finish')card(context(),rows,lang)
 else if(mode!=='turn')welcome(context())
}
function showCan(i){
 index=i
 let n=rows.length,r=rows[i],goose=i===n
 let stage=goose?['the goose has been listening all day.','the goose puts on his hat.']:
  r.length===1?['the string pulls tight.']:[i===0?'the string pulls tight.':i===2?'the tortoise is taking minutes.':i===3?'the mole heard every word. no comment.':i===4?'the goat has eaten six inches of the line.':'a walnut clicks. the magpie connects the next can.']
 if(r?.[2])stage.push('the pencil goes round the paper.')
 let desc=stage.map(k=>L(k)).join(' ')
 C.setAttribute('aria-label',desc)
 set('#count',goose?L('the goose'):(i+1)+' / '+n+' · '+caption(r,i))
 set('#speaker',$('#count').textContent)
 set('#caption',goose?lastWord(rows)[1]:readTurn(r,lang))
 $('#caption').dir='auto'
 set('#aside',desc)
 set('#next',L(goose?'the card':i===n-1?'to the goose':'next can'))
 $('#previous').disabled=!i
 if(goose)aloud()
}
function stationary(i){
 stop()
 if(i>rows.length)return finishPage()
 let {end,beat}=clock(rows)
 pos=i===rows.length?end+2.15:(i+.785)*beat
 set('#pause',L('resume'));showCan(i);redraw()
}
function pace(){return min(1,clock(rows).beat/3.35)}
function tick(){
 if(away||!playing||job)return
 let t=now(),{beat,end}=clock(rows)
 pos+=(t-last)*pace();last=t
 if(pos>=end+2.5){
  if(speech&&pos<end+15){raf=requestAnimationFrame(tick);return}
  return finishPage()
 }
 let i=pos>=end?rows.length:floor(pos/beat)
 if(i!==index)showCan(i)
 redraw();raf=requestAnimationFrame(tick)
}
function run(){
 if(calm.matches)return stationary(index)
 playing=true;set('#pause',L('pause'));listen()
 if(!playing)return
 if(index===rows.length)aloud()
 last=now();raf=requestAnimationFrame(tick)
}
function pause(){
 if(index===rows.length)pos=min(pos,clock(rows).end+2.15)
 stop();set('#pause',L('resume'))
}
function reveal(auto){
 page('show',L('all along the fence'))
 let buttons=row();buttons.id='steps'
 let status=put(W,'div');status.setAttribute('aria-live','polite');status.setAttribute('aria-atomic','true')
 put(status,'span','','sr').id='speaker'
 put(status,'p').id='caption';put(status,'p','','small').id='aside'
 let r=buttons
 button(r,'previous can',()=>stationary(max(0,index-1)),'','previous')
 button(r,'pause',()=>playing?pause():run(),'','pause').hidden=calm.matches
 button(r,'next can',()=>stationary(index+1),'go','next')
 button(row(),'all at once',finishPage,'plain','all')
 pos=index=0
 if(auto&&!calm.matches){showCan(0);redraw();run()}else stationary(0)
}
calm.onchange=()=>{
 if(mode==='show'){$('#pause').hidden=calm.matches;stationary(index)}
 else if(mode==='intro')$('#play')?$('#play').hidden=calm.matches:intro(...ending)
}
const spec={width:864,height:1080,fps:30,bitrate:4100000},
 fonts=Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).catch(()=>{})
async function save(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(file!==f&&picture!==f||away)return
 let a=put(document.body,'a')
 a.download=f.name;a.href=URL.createObjectURL(f);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 notice('nothing saved? open this page in your browser.')
}
// An audio WebM is preferable to losing the pencil on a phone without an AAC encoder.
const webType='video/webm;codecs=vp8,opus'
function webMovie(r,audio,signal,progress){
 let seconds=clock(r).total,l=lang
 return new Promise((resolve,reject)=>{
  let ctx,stream,rec,frame,deadline,parts=[],done=false,complete=false
  function end(ok){
   if(done)return
   done=true;clearTimeout(deadline);cancelAnimationFrame(frame)
   try{if(rec&&rec.state!=='inactive')rec.stop()}catch{}
   stream?.getTracks().forEach(t=>t.stop());G.close(ctx)
   if(ok&&parts.length)resolve(new Blob(parts,{type:'video/webm'}))
   else reject()
  }
  let fail=()=>end(false)
  signal.addEventListener('abort',fail,{once:true})
  try{
   ctx=new(window.AudioContext||window.webkitAudioContext)({sampleRate:48000})
   let started=ctx.resume(),dst=ctx.createMediaStreamDestination(),src=ctx.createBufferSource()
   src.buffer=audio;src.connect(dst)
   let cv=canvas(spec.width,spec.height),g=cv.getContext('2d')
   film(g,0,r,l);stream=cv.captureStream(spec.fps);stream.addTrack(dst.stream.getAudioTracks()[0])
   rec=new MediaRecorder(stream,{mimeType:webType,videoBitsPerSecond:spec.bitrate})
   rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data)}
   rec.onstop=()=>end(complete);rec.onerror=fail
   deadline=setTimeout(fail,(seconds+6)*1000)
   started.then(()=>{
    if(done)return
    rec.start()
    let zero=ctx.currentTime+.04,last=-1
    src.start(zero)
    function step(){
     if(done)return
     if(ctx.state!=='running')return fail()
     try{
      let t=max(0,ctx.currentTime-zero),n=floor(t*spec.fps)
      if(n!==last){last=n;film(g,min(t,seconds),r,l);progress(clamp(t/seconds))}
      if(t>=seconds){complete=true;rec.stop()}
      else frame=requestAnimationFrame(step)
     }catch{fail()}
    }
    step()
   }).catch(fail)
  }catch{fail()}
 })
}
let moviePlan
function planFor(r){
 if(moviePlan?.room===r)return moviePlan.ready
 let readyPlan=(async()=>{
  let lib=await import('/weightless/movie.js').catch(()=>null)
  await fonts
  let sound=score(r),test=lib?await lib.canFilm({...spec,sound}):{},web=!test.ok
  if(web&&!(window.MediaRecorder?.isTypeSupported?.(webType)&&C.captureStream))throw 0
  return {lib,sound,web,fast:test.how==='fast'}
 })()
 moviePlan={room:r,ready:readyPlan}
 readyPlan.catch(()=>{if(moviePlan?.ready===readyPlan)moviePlan=null})
 return readyPlan
}
F.onclick=async()=>{
 if(job)return job.abort()
 if(!['finish','intro'].includes(mode)||away||demo)return
 if(file)return save(file)
 let plan=prepared,r=rows,seconds=clock(r).total,l=lang
 resetShare();hush()
 let token=job=new AbortController(),signal=token.signal
 let buttons=[...document.querySelectorAll('button:enabled')].filter(b=>b!==F)
 buttons.forEach(b=>b.disabled=true)
 function progress(f){if(!signal.aborted)F.textContent=L('cancel · {n}%',{n:round(clamp(f)*100)})}
 function end(){
  if(token!==job)return
  job=null
  buttons.forEach(b=>b.disabled=false)
  F.textContent=L(file?'send or save':prepared?'tap to record':'as a video')
  redraw()
 }
 signal.addEventListener('abort',end,{once:true});progress(0)
 try{
  if(!plan){
   plan=await planFor(r)
   if(signal.aborted)return
   if(!plan.fast){prepared=plan;return}
  }
  let draw=(ctx,t)=>film(ctx,t,r,l)
  let blob=plan.web?await webMovie(r,plan.sound,signal,progress):
   (await plan.lib.film({...spec,draw,sound:plan.sound,seconds,signal,onProgress:progress})).blob
  if(!blob?.size)throw 0
  if(!signal.aborted)file=new File([blob],L(plan.web?'telephone.webm':'telephone.mp4'),{type:blob.type})
 }catch{if(!signal.aborted)notice('no video this time. try the link.')}
 finally{end()}
}
$('#language').onclick=()=>{
 if(away||job)return
 lang=1-lang;clearMedia()
 if($('#bad').textContent)set('#bad',L("part of this link is missing. here's one anyway."))
 if(demo)rows=demos[lang]
 if(mode==='home')homePage()
 else if(mode==='intro')intro(...ending)
 else finishPage()
}
function load(){
 here=location.href;job?.abort();stop();clearMedia()
 if($('#bigger')?.open)$('#bigger').close()
 lang=home;sound=retry=demo=false;set('#bad','')
 if(!location.hash&&!/\/you(?:\/index\.html|\/)?$/.test(location.pathname))return homePage()
 let x
 try{x=check(G.read())}catch{
  set('#bad',L("part of this link is missing. here's one anyway."))
  demo=true;rows=demos[lang];return intro()
 }
 lang=x[1];rows=x[4]
 if(x[2])intro()
 else turn(rows,x[3])
}
function navigate(){if(location.href!==here)load()}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
addEventListener('blur',()=>release?.())
G.nap(()=>{
 away=true;release?.();job?.abort()
 if(mode==='show')pause();else stop()
},()=>{away=false;navigate();redraw()})
load();fonts.then(redraw)
window.TELEPHONE={seconds,draw:(ctx,t)=>film(ctx,Number.isFinite(t)?t:0,demos[home],home)}
})()
