/* A crowd, a station, a big dark field at midnight: one of you holds the phone up, and it’s the sign. The same word, colour and little picture is on everybody’s phone, so you look for that instead of shouting. Nothing ever flashes. It never asks where anybody is, and once it’s open it needs no signal at all, because on the thirty-first there won’t be any: pointcast.xyz/overhere/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 C=$('#square'),S=$('#screen'),H=$('#hold'),D=$('#desk'),T=$('#words'),P=$('#where'),A=$('#when'),R=$('#own'),
 U=$('#sound'),F=$('#film'),B=$('#picture'),I=$('#status'),X=$('#link'),foot=$('footer'),bar=$('#exports'),
 es=/^es\b/i.test(document.documentElement.lang),calm=matchMedia('(prefers-reduced-motion: reduce)'),
 {PI,min,max,abs,sin,cos,floor,ceil}=Math,tau=PI*2,
 E=x=>(x=max(0,min(x,1)),x*x*(3-2*x)),now=()=>performance.now()/1000,
 iso=s=>'\u2068'+s+'\u2069',set=(s,t)=>$(s).textContent=t
// Both are requested at startup, even if no one ever taps the film button.
const movie=import('/weightless/movie.js').catch(()=>null),
 fonts=Promise.all([400,500,600,700].map(w=>document.fonts?.load(w+' 40px Jost'))).catch(()=>{})
const copy=`
pointcast|pointcast
sound on|sonido
sound off|sin audio
retry sound|reintentar
make a sign|tu letrero
edit sign|editar
we’re over here|estamos aquí
hold it up|mostrar
found them|¡ya te vi!
tap the middle to come back. turn up the brightness if you need to. the screen may still go to sleep.|toca el centro para volver. si hace falta, sube el brillo. la pantalla puede apagarse sola.
answer back|responder
your reply includes the sign and any meeting details. anyone with the link can read them.|tu respuesta incluye el letrero y los datos del encuentro. quien tenga el enlace puede leer todo.
send it|enviar
as a video|en video
big picture|imagen
copy link|copiar
has she ever been lost?|¿se ha perdido alguna vez?
“never. people have been lost near me.”|«yo nunca. a mi lado sí se ha perdido gente».
“i don’t know where you are either. that’s why there’s a sign.”|«yo tampoco sé dónde estás. para eso es el letrero».
only the words and picture you choose and the time you enter go in the link. anyone with it can read them.|en el enlace solo van lo que escribas, el dibujo y la hora que pongas. quien tenga el enlace lo puede leer.
phones with matching clocks change together. with reduced motion, the words stay put.|si los relojes marcan la misma hora, los letreros cambian a la vez. con menos movimiento, el texto se queda fijo.
go back|volver
sign · 24 letters|letrero · 24 letras
pick a picture|elige un dibujo
meeting spot · optional · 40 letters|punto de encuentro · opcional · 40 letras
time · optional|hora · opcional
your own words · 40 letters|tu respuesta · 40 letras
use this sign|usar letrero
tap the middle to come back|toca el centro para volver
OVER HERE|POR AQUÍ
yellow duck|pato amarillo
red umbrella|paraguas rojo
green boot|bota verde
blue fish|pez azul
orange|naranja
white swan|cisne blanco
pink balloon|globo rosa
black cat on gold|gato negro sobre fondo dorado
i can see you|ya te veo
stay there|espera ahí
i can see a man with a ladder|veo a un señor con escalera
a giraffe with a folded umbrella holds your sign.|una jirafa con un paraguas cerrado sostiene el letrero.
the giraffe opens her umbrella.|la jirafa abre el paraguas.
“oh. there you are.”|«ah. ahí estás».
“it’s nothing. a little rain under my glasses.”|«no es nada. me llovió un poquito detrás de los lentes».
a reply|una respuesta
the sign works without a signal while this page stays open.|con la página abierta, el letrero funciona sin señal.
part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
a few words, up to 24 letters.|escribe algo de hasta 24 letras.
up to 40 letters here, please.|aquí caben hasta 40 letras.
a reply, up to 40 letters.|escribe una respuesta de hasta 40 letras.
check the time.|revisa la hora.
a little shorter for the link, please.|un poco más corto para que quepa en el enlace.
send or save|envía/guarda
save picture|guardar
you can also press and hold the picture.|también puedes mantener el dedo sobre la imagen.
nothing saved? open this page in your browser.|¿no se guardó? abre la página en tu navegador.
cancel · {n}%|parar · {n}%
silent video|video sin sonido
no video this time. try the picture.|esta vez no salió el video. prueba con la imagen.
no picture this time. try the link.|esta vez no salió la imagen. prueba con el enlace.
over-here.mp4|aqui.mp4
over-here.png|aqui.png
the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
use copy or press and hold|toca copiar o mantén el dedo encima
show the link|ver enlace
copy the link|copiar enlace
link copied |enlace copiado 
`
const rows=copy.trimStart().split('\n').filter(Boolean).map(s=>s.split('|')),dict=new Map(rows),
 L=(s,v={})=>(es&&dict.get(s)||s).replace(/\{(\w+)\}/g,(_,k)=>v[k]),
 list=(s,n)=>rows.slice(rows.findIndex(x=>x[0]===s)).slice(0,n).map(x=>x[+es]),
 pictures=list('yellow duck',8),answers=list('i can see you',3),
 sample=[L('OVER HERE'),0,'','',''],
 clean=s=>s.trim().replace(/\s+/gu,' '),
 text=(s,n)=>typeof s==='string'&&s.length<=700&&s===clean(s)&&G.letters(s).length<=n&&
 (!s||/[^\p{M}\p{C}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s))&&!/[\p{Cc}\p{Cs}\p{Bidi_Control}\u200b\u00ad]/u.test(s),
 time=s=>typeof s==='string'&&(!s||/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(s))
function valid(v){
 if(!Array.isArray(v)||v.length!==5)return false
 let [s,k,p,h,r]=v
 return !!s&&text(s,24)&&Number.isInteger(k)&&k>=0&&k<8&&text(p,40)&&time(h)&&text(r,40)&&G.write(v).length<=4096
}
const ink='#17182d',sky='#101932',cream='#fff2c7',gold='#ffcc53',red='#f64945',
 // Ground, lettering, silhouette. Each pair keeps the same ground for both faces.
 palettes=[
 [sky,cream,'#ffdc25'],['#ffdfad',ink,'#cc122a'],[sky,cream,'#4fe378'],['#ffeca7',ink,'#094cbb'],
 [sky,cream,'#ff8618'],['#163955',cream,'#fffdf3'],[sky,cream,'#ff80ba'],['#ffcb3e',ink,'#10101b']]
let c
function at(x=0,y=0,z=1,r=0,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function pop(){c.restore()}
function box(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(r&&c.roundRect){c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 else c.fillRect(x,y,w,h)
}
function o(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,7);c.fill()}
function p(f,d,w){
 let s=new Path2D('M'+d)
 if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(s)}else{c.fillStyle=f;c.fill(s)}
}
function grad(y,h,...a){
 let g=c.createLinearGradient(0,y,0,h)
 a.forEach((f,j)=>g.addColorStop(j/(a.length-1),f));return g
}
function glow(x,y,r){
 let g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,'#ffc353ac');g.addColorStop(1,'#ff853400');o(g,x,y,r)
}
function start(ctx){c=ctx;at();c.lineCap=c.lineJoin='round'}
function clip(x,y,w,h){c.beginPath();c.rect(x,y,w,h);c.clip()}
function star(x,y,z){at(x,y,z);p(cream,'0 -1Q.05 -.06 .8 0Q.05 .06 0 1Q-.05 .06 -.8 0Q-.05 -.06 0 -1');pop()}
function icon(k,x,y,size){
 let [bg,,f]=palettes[k]
 at(x,y,size/200)
 if(!k){
  p('#ff791a','39 -44L92 -54Q95 -22 43 -23Z')
  o(f,25,-41,44)
  p(f,'-91 -8Q-62 10 -18 -4Q76 -27 78 20Q81 84 2 84Q-88 84 -91 -8')
  o(ink,40,-51,7);p('#f49b15','-55 15Q-23 29 22 10Q12 60 -32 47Q-51 39 -55 15')
 }else if(k===1){
  p(ink,'0 -84V61C0 93 -45 93 -45 61',12)
  p(f,'-96 1C-87 -104 83 -104 96 1Q69 -18 47 4Q24 -18 0 5Q-24 -18 -47 4Q-70 -18 -96 1')
 }else if(k===2){
  p(f,'-75 -84H14L5 13Q15 28 60 32Q88 34 87 65H-77L-69 21Z')
  p(f,'-78 73H88V87H-14L-20 79H-30L-34 87H-78Z')
  box(bg,-78,-65,96,9)
 }else if(k===3){
  p(f,'-95 -62Q-70 -47 -44 -27Q27 -100 97 0Q26 100 -44 27Q-71 50 -95 62L-82 0Z')
  o(bg,51,-10,10);p(bg,'25 -36Q5 0 25 36',7)
 }else if(k===4){
  o(f,0,12,78);p('#78d457','-3 -57Q-2 -107 68 -87Q42 -45 -3 -57')
  p(cream,'-55 -8Q-51 -21 -39 -28',8)
 }else if(k===5){
  p(f,'-95 -9Q-43 32 -11 10Q34 -15 49 10C73 -26 15 -18 12 -57C8 -95 59 -99 70 -65Q65 -47 42 -55C47 -34 92 -21 76 29C49 116 -81 105 -95 -9')
  p('#ff8b26','65 -72L94 -48L62 -52Z');o(ink,51,-72,4)
  p('#b0d6e1','-66 19Q-32 43 16 23Q-7 86 -66 19')
 }else if(k===6){
  p(cream,'0 36C-44 67 28 65 -6 94',5)
  o(f,0,-30,64,65);p(f,'0 29L-13 49H13Z')
  p(cream,'-42 -40Q-40 -56 -22 -66',9)
 }else{
  p(f,'-81 -85L-33 -50Q0 -58 33 -50L81 -85L77 -11C115 113 -115 113 -77 -11Z')
  for(let i of [-1,1]){
   o(bg,36*i,-2,17,12,-.24*i);o(f,36*i,-2,5,13)
   at(0,0,i,0,1);p(f,'49 24L96 15M46 31L94 41',5);pop()
  }
  p(bg,'-10 19H10L0 29Z')
 }
 pop()
}
// Measure whole runs with the phone’s actual fonts, including ink beyond the advance.
const cache=new Map()
function font(n){
 c.font='700 '+n+'px Jost,system-ui,sans-serif'
 c.textAlign='center';c.textBaseline='alphabetic'
}
function fit(s,w,h){
 let key=w+'|'+h+'|'+s
 if(cache.has(key))return cache.get(key)
 font(100);c.direction=G.way(s)
 let a=G.letters(s),n=a.length,memo=new Map(),best=0,result
 function measure(i,j){
  let id=i*100+j
  if(!memo.has(id)){
   let v=a.slice(i,j).join('').trim(),m=c.measureText(v)
   let left=m.actualBoundingBoxLeft,right=m.actualBoundingBoxRight
   let ink=left+right>0&&m.actualBoundingBoxAscent+m.actualBoundingBoxDescent>0
   memo.set(id,{v,w:ink?left+right:max(1,m.width),
    dx:ink?(left-right)/2:0,
    a:ink?m.actualBoundingBoxAscent:70,b:ink?m.actualBoundingBoxDescent:18})
  }
  return memo.get(id)
 }
 let loose=/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u
 let breaks=new Set(),start=0
 for(let i=0;i<=n;i++)if(i===n||a[i]===' '){
  if(i-start>=6)for(let j=start+1;j<i;j++)breaks.add(j)
  start=i+1
 }
 let edges=Array.from({length:n},()=>[])
 for(let i=0;i<n;i++)for(let j=i+1;j<=n;j++){
  if(a[i]===' '||a[j-1]===' ')continue
  let end=j+(a[j]===' '?1:0),cut=j<n&&a[j]!==' '&&!loose.test(a[j-1]+a[j])
  if(cut&&(!breaks.has(j)||![a[j-1],a[j]].every(ch=>/^[\p{Script=Latin}\p{Script=Hangul}\p{Script=Cyrillic}\p{N}]/u.test(ch))))continue
  edges[i].push({end,cut,m:measure(i,j)})
 }
 for(let split of breaks.size?[false,true]:[false]){
  let lo=0,hi=max(w,h),plan
  for(let pass=0;pass<19;pass++){
   let z=(lo+hi)/2,dp=[{height:0,rows:[]}]
   for(let i=0;i<n;i++)if(dp[i])for(let {end,cut,m} of edges[i]){
    if(cut&&!split||m.w*z>w)continue
    let height=dp[i].height+(i?14:0)+m.a+m.b
    if(height*z>h||dp[end]&&dp[end].height<=height)continue
    dp[end]={height,rows:dp[i].rows.concat(m)}
   }
   if(dp[n]){lo=z;plan=dp[n]}else hi=z
  }
  let value=lo*(split?.63:1)
  if(plan&&value>best){best=value;result={...plan,z:lo}}
 }
 if(!result){
  let m=measure(0,n),height=m.a+m.b
  result={rows:[m],height,z:min(w/m.w,h/height)}
 }
 if(cache.size>72)cache.clear()
 cache.set(key,result);return result
}
function type(s,x,y,w,h,f){
 if(!s)return
 at(x,y)
 let {rows,z,height}=fit(s,w,h),v=-height/2
 c.scale(z,z);font(100);c.direction=G.way(s);c.fillStyle=f
 for(let m of rows){v+=m.a;c.fillText(m.v,m.dx,v);v+=m.b+14}
 pop()
}
function tile(v,x,y,w,h,r=0){
 let [s,k]=v,[bg,f]=palettes[k]
 box(bg,x,y,w,h,r)
 if(w>h*1.35){
  let z=min(h*.92,w*.37)
  icon(k,x+.04*w+z/2,y+h/2,z)
  type(s,x+w*.51+z/2,y+h/2,w*.86-z,h*.8,f)
 }else{
  icon(k,x+w/2,y+h*.32,min(w*.95,h*.59))
  type(s,x+w/2,y+h*.79,w*.89,h*.33,f)
 }
}
function meeting(v){return [v[2]&&iso(v[2]),v[3]].filter(Boolean).join(' · ')}
function print(ctx,v){
 start(ctx)
 let w=ctx.canvas.width,h=ctx.canvas.height,[bg,f]=palettes[v[1]],m=meeting(v)
 let reply=v[4],a=h-(m?h*.21:0)-(reply?h*.26:0)
 box(bg,0,0,w,h);tile(v,0,0,w,a)
 if(reply){
  box(gold,0,a,w,h*.26)
  type(reply,w*.5,a+h*.13,w*.92,h*.21,ink)
 }
 if(m)type(m,w*.5,h*.89,w*.92,h*.17,f)
 pop()
}
// Six changes per minute. Keep the ground still, even on the way across.
const beat=10,slide=3
function signal(v,x,y,w,h,t,still=false,pad=[0,0,0,0]){
 let [s,k]=v,[bg,f]=palettes[k],[l,top,r,b]=pad
 let W=w-l-r,H=h-top-b,cx=l+W/2,cy=top+H/2
 if(W<=0||H<=0)return
 let u=E(t%beat/slide),pic=still?0:floor(t/beat)%2?1-u:u
 at(x,y);clip(0,0,w,h);box(bg,0,0,w,h)
 let a=W*.945,d=H*.91,short=min(W,H)
 let stripe=short*.022
 box(palettes[k][2],l,top,W,stripe)
 box(palettes[k][2],l,top+H-stripe,W,stripe)
 let layout=fit(s,a,d),gap=H-layout.height*layout.z
 if(pic>0){
  c.globalAlpha=pic
  icon(k,cx,cy+(1-pic)*short*.025,short*.98)
 }
 if(pic<1){
  c.globalAlpha=1-pic
  let badge=gap>short*.42?min(short*.32,gap*.58):0
  let side=!badge&&W-max(...layout.rows.map(m=>m.w))*layout.z>short*.42
  if(side){
   icon(k,l+short*.16,cy,short*.26)
   cx+=short*.15
  }else{
   if(still&&!badge){badge=short*.22;d-=badge*1.15}
   if(badge)icon(k,cx,top+stripe+badge*.58,badge)
   cy+=badge*.49
  }
  type(s,cx,cy-pic*short*.015,a,d,f)
 }
 pop()
}
function umbrella(x,y,z,open){
 at(x,y,z,-.12)
 p(ink,'0 -84V29Q0 42 -11 42Q-21 42 -21 32',7)
 p(cream,'0 -84V29Q0 42 -11 42Q-21 42 -21 32',3)
 at(0,-73,.14+.86*open,0,1.58-.58*open)
 p('#9b2648','-72 42Q-64 1 0 -5Q64 1 72 42Q54 30 36 45Q18 34 0 47Q-18 34 -36 45Q-54 30 -72 42')
 p(red,'-72 39Q-66 -1 0 -6Q65 -1 72 39Q54 24 36 42Q18 31 0 44Q-18 31 -36 42Q-54 24 -72 39')
 p('#ff9c55','-36 42Q-33 7 0 -6Q33 7 36 42Q18 31 0 44Q0 12 0 -6Q-21 8 -36 42')
 p('#ffe7ae','-63 24Q-46 0 -6 -4',2)
 pop();o(gold,0,-81,4);pop()
}
function leg(x,y,a){
 at(x,y,1,a);box('#f5ac43',-6,0,12,59,4)
 o('#bd5323',0,20,6,9);box(ink,-7,51,19,11,4);pop()
}
// The tour guide, drawn around the bottom of her coat.
function guide(x,y,z,t=0,q=0,walk=false){
 at(x,y,z)
 let step=walk?sin(t*6):0
 leg(-19,-4,step*.44);leg(19,-4,-step*.44)
 at(0,-abs(step)*4,1,-.025*step)
 let warm='#ffbf53',spot='#b7552b',sea='#138984'
 p('#dc853c','-30 -74Q-7 -137 -32 -214L19 -219L40 -76Z')
 p(warm,'-24 -70Q-2 -135 -27 -212L18 -220L33 -82Z')
 for(let i=0;i<5;i++)o(spot,4+sin(i*3)*6+(i%2?12:-11),-182+19*i,10,8,i)
 for(let j=0;j<5;j++)o('#92333c',-22,-185+16*j,9,12,-.4)
 p('#103951','-61 4Q-58 -97 -23 -104H24Q58 -92 63 4Z')
 p(sea,'-53 -3Q-48 -95 -21 -102H17Q51 -78 55 -3Z')
 p('#62caba','-34 -86L-13 -55L-5 -69L7 -56L31 -89',6)
 for(let i=0;i<3;i++)o(gold,-5,-49+18*i,4)
 at(22,-39,1,.11);box(cream,-15,-11,30,22,3);o(red,0,0,6);pop()
 p('#9e2d47','-20 -104L-68 -54L-33 -47L1 -91Z')
 p('#ec4046','-34 -114Q3 -97 34 -118L36 -95Q4 -75 -36 -98Z')
 p(gold,'-30 -107Q0 -91 30 -110',4)
 at(0,-206-5*q,1,-.1+.08*step-.11*q)
 for(let j of [-1,1]){
  at(0,0,j,0,1)
  p(warm,'33 -24Q50 -58 80 -50Q75 -13 37 -9')
  p('#e07942','41 -22Q57 -46 73 -45Q68 -28 41 -22')
  box(warm,18,-82,11,45,5);o('#85323a',23,-81,10,9)
  pop()
 }
 o(warm,0,-2,48,58)
 for(let j=0;j<3;j++)o(spot,-30+j*16,-27+j%2*11,7,9,j)
 at(-4,-48,1,-.07)
 o(ink,0,0,54,11);o('#266671',0,-10,43,16)
 p('#40a197','-41 -11Q-30 -29 19 -25Q38 -21 43 -10Z')
 o('#16243f',7,-3,56,10);p(gold,'-40 -8Q0 0 39 -10',4);star(5,-15,8);pop()
 for(let j of [-1,1]){
  at(4+26*j,1)
  o('#ed8151',2*j,15,12,6)
  o(ink,0,1,21);o('#ffdb88',0,0,18);o(cream,0,0,15)
  if(q>.74)p(ink,'-7 1Q0 -8 8 1',3.4)
  else{o(ink,4,0,7,10);o('white',6,-4,2.7)}
  pop()
 }
 p(ink,'-3 1Q3 -6 10 1',4)
 o('#e58947',12,37,43,26);o('#ffe09a',13,33,42,25)
 for(let j of [-1,1])o('#793b38',15+j*21,28,4,6,j*.5)
 p(ink,'4 41Q14 50 28 39',3)
 if(q>.6){at(-36,25+14*(q-.6),.83);p('#68dced','0 -8Q-13 8 0 9Q12 8 0 -8');pop()}
 pop()
 p('#195168','-40 -72Q-74 -42 -74 -88',25)
 p('#279a8b','-43 -74Q-69 -47 -71 -89',17)
 at(-74,-95-24*q,1,-.16+step*.1)
 umbrella(0,0,1,q);o(ink,0,0,13,15);p('#a64c44','-9 -6L5 -2',3);pop()
 p('#0c4954','38 -78Q70 -55 76 -82',22);o(ink,76,-85,13)
 pop();pop()
}
function square(w,h){
 box(grad(0,h,'#111b40','#58447b','#f78059','#feae58'),0,0,w,h)
 for(let i=0;i<110;i++)o(cream,i*113%w,i*i*31%(h*.53),i%3?.7:1.3)
 o('#ffde97',w*.57,h*.29,38)
 for(let j=0;j<2;j++){
  for(let i=0;i<w/47+1;i++){
   let y=h*(.4+.13*j)+37*sin(7*i+3*j),dark=j?'#302442':'#58335a'
   at(i*47,y)
   box(dark,0,0,49,h)
   p(dark,'-4 2L24 -21L52 2Z');box(dark,6,-17,7,19)
   for(let u=0;u<12;u++){
    let x=6+13*(u%3),v=floor(u/3)*23+8
    box((i+u)%4?u%3?'#ffb45d':'#ffed9a':'#6c3c50',x,v,7,13)
    box(dark,x,v+6,8,2)
   }
   pop()
  }
 }
 for(let j=0;j<2;j++){
  let y=j?49:0,a=j?-.16:.12
  at(0,y)
  c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(w/2,86+w*a*.5,w,w*a);c.strokeStyle=ink;c.lineWidth=2;c.stroke()
  for(let i=0;i<w;i+=28){
   let x=i+11,u=x/w,v=172*u*(1-u)+x*a
   if(j&&i%3){p(i%2?red:'#27b4a8',(x-8)+' '+v+'l16 -2 -6 23Z');continue}
   box(ink,x-2,v,4,6);glow(x,v+10,18);o(i%3?cream:gold,x,v+10,5,6)
  }
  pop()
 }
}
function crowd(w,y,n,z,seed){
 for(let j=0;j<n;j++){
  let a=j+seed
  at((j+.5)*w/n,y+sin(a*7)*13*z,z*(.88+.19*cos(4*a)),.1*sin(3*a))
  let f=['#16213d','#5b2a49','#27355a','#14485c','#382143'][a%5]
  o('#11182c',0,0,23,27);o('#ea865a',20,3,5,8)
  if(a%3===0)o(ink,-9,-24,13)
  else if(a%3===1){
   o(f,0,-9,25,24);box('#df6656',-26,-13,52,10,5);o(gold,1,-34,6)
  }else p('#613644','-21 -9Q-5 -27 19 -12',5)
  o(f,0,84,48,68);box(f,-43,67,86,92)
  if(a%2)p('#a2424a','-28 24Q5 38 25 22',9)
  pop()
 }
}
function lamps(w,h){
 for(let j=0;j<49;j++){
  let x=j*151%w,y=h*.54+(j*j*13%107)
  glow(x,y,10+j%12);o(j%2?cream:gold,x,y,2+j%3)
 }
}
function show(v,q=0){
 square(500,400)
 crowd(500,241,17,.64,4);lamps(500,400)
 guide(111+74*q,350,.99,0,q)
 at(328+37*q,196+21*q,1-.19*q,.02-.09*q)
 box('#25193680',-137,-112,284,249,20)
 box(ink,-144,-121,288,244,18);box(cream,-140,-119,280,236,14)
 if(v[4]){
  tile(v,-133,-112,266,131,10)
  box(gold,-133,25,266,85,10)
  type(v[4],0,67,245,70,ink)
 }else tile(v,-133,-112,266,222,10)
 o(ink,-140,65,13,16);p('#b25f47','-149 60l12 3',3)
 pop()
 crowd(500,392,9,1.28,0)
}
function poster(){
 square(600,315);lamps(600,315)
 guide(128,351,1.14)
 at(386,155,1,-.055)
 box(ink,-189,-110,378,231,20);box(gold,-185,-109,370,222,16)
 type(sample[0],0,0,332,181,ink)
 o(ink,-184,80,14,17);pop()
 crowd(600,316,12,1,2)
}
function phone(v,x,y,z,tilt,t){
 at(x,y,z,tilt)
 p('#6d394c','-26 101L-66 287',68)
 p('#ef9964','-26 96L-39 162',51)
 p('#147f81','-40 159L-99 337',76)
 p(gold,'-76 159L-8 182',6)
 o('#b45e47',21,46,58,61)
 box(ink,-69,-118,138,236,19);box('#e59667',-67,-117,134,232,18)
 box('#1e1a35',-65,-115,130,228,17)
 signal(v,-60,-103,120,202,t+5)
 for(let j=0;j<4;j++)o('#f7af72',66,2+24*j,17-j,11,-.28)
 o('#f8b478',-66,60,17,49,.13);o('#ffdda0',-66,32,11,15)
 pop()
}
const seconds=15
function film(ctx,t,v=sample){
 let {width:w,height:h}=ctx.canvas,wide=w>h,z=wide?w/600:min(w/400,h/500)
 start(ctx);box(sky,0,0,w,h)
 if(wide){c.scale(z,z);poster()}
 else{
  c.translate((w-400*z)/2,(h-500*z)/2);c.scale(z,z);clip(0,0,400,500)
  let two=E((t-2.35)/2.15),end=E((t-10.4)/1.65)
  square(400,500);crowd(400,310,16,.6,8);lamps(400,500);crowd(400,393,10,1,1)
  phone(v,564-266*two+186*end,184+57*end,.86,.085,t)
  crowd(400,460,8,1.35,5)
  phone(v,193-95*two-108*end,245+52*(1-E(t/1.4))+28*two+257*end,1.56-.49*two,-.07,t)
  guide(206,895-498*end,1.16,t,E((t-12)/1.05))
  if(t<5.6&&meeting(v)){
   let lift=E((t-.5)/.65)-E((t-4.95)/.65)
   at(0,500-85*lift);box(ink,0,0,400,86)
   type(meeting(v),200,42,351,59,cream);pop()
  }
  if(t>12.5){
   let q=E((t-12.5)/1.05)
   at(0,112*(1-q));box(ink,0,421,400,80)
   type(v[4]||L('“oh. there you are.”'),200,459,352,v[4]?61:44,cream);pop()
  }
 }
 pop()
}
let data,selected=0,editing=false,found=false,away=false,job,ac,muted=false,asked=false,
 current,stroll,anim,last,elapsed=0,png,mp4,up=false,lock,turn=0,timer
function score(rate,n,notes){
 let b=ac?ac.createBuffer(1,n*rate,rate):new AudioBuffer({length:n*rate,sampleRate:rate,numberOfChannels:1}),a=b.getChannelData(0)
 for(let [time,f] of notes)for(let i=0,k=floor(time*rate);i<rate&&k+i<a.length;i++){
  let u=i/rate,p=tau*f*u
  a[k+i]+=.1*min(1,100*u)*Math.exp(-5*u)*(sin(p)+.3*sin(2.01*p)+.12*sin(p*3))
 }
 return b
}
function hush(){G.close(ac);ac=null;G.loud(false)}
function sound(retry=false){
 U.setAttribute('aria-pressed',String(!muted&&!retry))
 U.textContent=L(retry?'retry sound':muted?'sound off':'sound on')
}
function failedSound(){hush();muted=true;asked=false;sound(true)}
function play(){
 if(muted||away||job)return
 try{
  hush();if(asked)G.loud(true)
  let a=ac=new (window.AudioContext||window.webkitAudioContext)(),s=a.createBufferSource()
  function fail(){if(ac===a)failedSound()}
  a.resume().then(()=>{if(ac===a)sound()},fail)
  s.buffer=score(24000,2,[[0,494],[.2,659],[.54,740],[.71,988]])
  s.connect(a.destination);s.start();s.onended=()=>{if(ac===a)hush()}
  setTimeout(()=>{if(ac===a&&a.state!=='running')fail()},950)
 }catch{failedSound()}
}
U.onclick=()=>{
 muted=U.getAttribute('aria-pressed')==='true';asked=!muted
 hush();sound();clear();if(asked)play()
}
function describe(v){
 return [v[0],pictures[v[1]],meeting(v),v[4]].filter(Boolean).join('. ')
}
function paint(){
 if(job||away||up||!data)return
 start(C.getContext('2d'));c.scale(C.width/500,C.height/400)
 show(data,found?E(elapsed/1.24):0);pop()
}
function tick(){
 cancelAnimationFrame(anim)
 if(job||away||up||D.open)return
 let n=now();elapsed=calm.matches?4:elapsed+min(.08,n-last);last=n;paint()
 if(found&&elapsed<3.6)anim=requestAnimationFrame(tick)
 else if(found){
  let msg=(calm.matches?L('“oh. there you are.”')+'\n':'')+L('“it’s nothing. a little rain under my glasses.”')
  if($('#said').textContent!==msg)set('#said',msg)
 }
}
function wake(){last=now();tick()}
$('#found').onclick=()=>{
 if(found)return
 found=true;elapsed=0;play()
 set('#said',L('“oh. there you are.”'))
 C.setAttribute('aria-label',describe(data)+'. '+L('the giraffe opens her umbrella.'))
 $('#found').hidden=true;H.focus({preventScroll:true});wake()
}
// The phase is never counted forward. Even a tab asleep since Tuesday reads the clock anew.
let size
function resize(){
 if(!up||away)return
 let view=window.visualViewport
 S.style.height=!full()&&view&&view.scale===1?view.height+'px':''
 let b=S.firstElementChild,r=b.getBoundingClientRect()
 if(!r.width||!r.height)return
 let d=min(2,devicePixelRatio||1,2200/max(r.width,r.height)),st=getComputedStyle(S)
 size=[st.paddingLeft,st.paddingTop,st.paddingRight,st.paddingBottom].map(x=>ceil(parseFloat(x)*d)||0)
 let w=ceil(r.width*d),h=ceil(r.height*d)
 if(b.width!==w)b.width=w
 if(b.height!==h)b.height=h
 live()
}
function rest(){clearTimeout(timer);cancelAnimationFrame(stroll)}
function live(){
 rest()
 if(!up||away||job)return
 let b=S.firstElementChild,w=b.width,h=b.height,t=(Date.now()%60000)/1000
 start(b.getContext('2d'))
 signal(data,0,0,w,h,t,calm.matches,size)
 let walk=t>=23&&t<30
 if(!calm.matches&&walk){
  let [l,top,r,bottom]=size,z=min(w-l-r,h-top-bottom)/1200
  if(z>0)guide(-160*z+(t-23)/7*(w+320*z),h-bottom-62*z,z,t,0,true)
 }
 pop()
 if(calm.matches)return
 let wait=walk||t%beat<slide?40:1000*(beat-t%beat)
 timer=setTimeout(()=>{stroll=requestAnimationFrame(live)},wait)
}
function release(){
 turn++
 let l=lock;lock=null
 try{l?.release().catch(()=>{})}catch{}
}
async function keep(){
 if(!up||away||lock)return
 let id=++turn
 try{
  let l=await navigator.wakeLock.request('screen')
  if(!up||away||turn!==id){await l.release();return}
  lock=l;l.addEventListener('release',()=>{if(lock===l)lock=null},{once:true})
 }catch{}
}
function full(){return document.fullscreenElement||document.webkitFullscreenElement}
function cover(on){
 document.documentElement.classList.toggle('up',on)
 for(let x of [$('header'),$('main')]){
  x.inert=on
  if(on)x.setAttribute('aria-hidden','true');else x.removeAttribute('aria-hidden')
 }
}
function down(){
 if(!up)return
 up=false;release();rest()
 if(full()===S)try{(document.exitFullscreen||document.webkitExitFullscreen).call(document)?.catch(()=>{})}catch{}
 S.hidden=true;cover(false);H.focus({preventScroll:true});wake()
}
let raised=0
H.onclick=()=>{
 if(up||job)return
 up=true;raised=now();hush();S.hidden=false
 S.setAttribute('aria-label',[iso(data[0]),pictures[data[1]],L('tap the middle to come back')].join('. '))
 S.focus({preventScroll:true});cover(true);resize()
 try{
  let f=S.requestFullscreen||S.webkitRequestFullscreen
  if(f)f.call(S)?.then(()=>{if(up)resize();else if(full()===S)document.exitFullscreen()?.catch(()=>{})}).catch(()=>{})
 }catch{}
 keep()
}
S.onclick=e=>{
 if(e.detail){
  let r=S.getBoundingClientRect(),edge=min(40,r.width*.12,r.height*.12)
  if(now()-raised<.5||min(e.clientX-r.left,r.right-e.clientX,e.clientY-r.top,r.bottom-e.clientY)<edge)return
 }
 down()
}
function changed(){
 if(away||document.hidden)return
 if(full()===S)resize()
 else if(up&&!full())down()
}
for(let e of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(e,changed)
addEventListener('keydown',e=>{if(up&&e.key==='Escape')down()})
addEventListener('resize',resize);window.visualViewport?.addEventListener('resize',resize)
function clear(){
 mp4=png=null;I.replaceChildren();X.hidden=true;X.value=''
 F.textContent=L('as a video');B.textContent=L('big picture');set('#error','')
 let bad=D.querySelector('[aria-invalid]')
 if(bad){bad.removeAttribute('aria-invalid');bad.removeAttribute('aria-describedby')}
}
function page(v,edit=false){
 data=v;found=false;elapsed=0;clear()
 $('#found').hidden=false;set('#said','')
 set('h1',edit?v[0]:L('we’re over here'))
 $('#answer').hidden=!v[4];set('#answer',v[4])
 if(v[4])$('h1').append(' · '+L('a reply'))
 set('#meet',meeting(v));set('#make',L(edit?'edit sign':'make a sign'))
 C.setAttribute('aria-label',L('a giraffe with a folded umbrella holds your sign.')+' '+describe(v))
 S.style.backgroundColor=palettes[v[1]][0];wake()
}
function load(){
 current=location.href;job?.abort();down();hush()
 if(D.open)D.close()
 set('#bad','')
 if(location.hash||/\/you\/?$/.test(location.pathname))try{
  let v=G.read();if(!valid(v))throw 0
  return page(v,true)
 }catch{set('#bad',L("part of this link is missing. here's one anyway."))}
 page(sample)
}
function navigate(){if(location.href!==current)load()}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
if(es){
 for(let e of document.querySelectorAll('a,button,h1,h2,summary,details p,#tip,#forward,legend,label'))
  for(let t of e.childNodes)if(t.nodeType===3)t.data=L(t.data)
 for(let e of document.querySelectorAll('[aria-label]'))e.setAttribute('aria-label',L(e.getAttribute('aria-label')))
 new MutationObserver(()=>{
  for(let e of [I,...I.querySelectorAll('button')])for(let t of e.childNodes)
   if(t.nodeType===3&&dict.has(t.data))t.data=L(t.data)
  if(!X.hidden)X.setAttribute('aria-label',L('the link. use copy, or press and hold'))
 }).observe(I,{subtree:true,childList:true})
}
function choose(k){
 clear();selected=k
 Array.from($('#icons').children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===k)))
}
pictures.forEach((s,k)=>{
 let b=el('button'),pic=el('canvas')
 pic.width=pic.height=192;pic.setAttribute('aria-hidden','true')
 b.style.background=palettes[k][0];b.setAttribute('aria-label',s)
 start(pic.getContext('2d'));icon(k,96,96,166);pop()
 b.append(pic);b.onclick=()=>choose(k);$('#icons').append(b)
})
function warn(x,s){
 let e=$('#error');e.textContent=L(s);x.closest('label').after(e)
 x.setAttribute('aria-invalid','true');x.setAttribute('aria-describedby','error')
 x.focus();x.scrollIntoView({block:'center'})
}
function check(v){
 if(valid(v))return v
 I.textContent=L('a little shorter for the link, please.')
}
function draft(){
 if(!D.open)return data
 if(!editing){
  let s=clean(R.value)
  if(!s||!text(s,40))return warn(R,'a reply, up to 40 letters.')
  return check([...data.slice(0,4),s])
 }
 let s=clean(T.value),p=clean(P.value)
 if(!s||!text(s,24))return warn(T,'a few words, up to 24 letters.')
 if(!text(p,40))return warn(P,'up to 40 letters here, please.')
 if(!time(A.value)||A.validity.badInput)return warn(A,'check the time.')
 return check([s,selected,p,A.value,''])
}
function use(v){
 try{
  history.replaceState(history.state,'','#'+G.write(v))
  current=location.href
 }catch{}
 set('#bad','');page(v,true)
}
function send(){
 clear();let v=draft()
 if(!v)return
 if(D.open&&editing)use(v)
 G.send(location.origin+'/es/overhere/you/#'+G.write(v),{info:I,box:X})
}
answers.forEach(s=>{
 let b=el('button');b.textContent=s;b.onclick=()=>{R.value=s;send()}
 $('#choices').append(b)
})
function desk(edit){
 if(job||D.open)return
 hush();cancelAnimationFrame(anim);editing=edit;clear()
 set('#title',L(!edit?'answer back':data===sample?'make a sign':'edit sign'))
 $('#editor').hidden=$('#use').hidden=F.hidden=B.hidden=!edit
 $('#responses').hidden=edit
 if(edit){
  T.value=data[0];P.value=data[2];A.value=data[3];choose(data[1])
 }else R.value=''
 $('#bottom').append(bar,foot);D.showModal();D.scrollTop=0
}
$('#make').onclick=()=>desk(true);$('#reply').onclick=()=>desk(false)
$('#send').onclick=send
$('#use').onclick=()=>{
 let v=draft();if(!v)return
 D.close();use(v);H.focus({preventScroll:true});H.scrollIntoView({block:'nearest'})
}
G.fit(D);D.oninput=clear
$('#back').onclick=()=>{job?.abort();D.close()}
D.oncancel=()=>job?.abort()
D.onclose=()=>{
 if(D.open)return
 $('#reply').after(bar,foot);F.hidden=B.hidden=false;clear();wake()
}
async function share(file){
 let files=[file]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(file!==png&&file!==mp4)return
 let a=el('a');a.href=URL.createObjectURL(file);a.download=file.name
 document.body.append(a);a.click();a.remove()
 if(file===png){
  let img=el('img')
  img.src=a.href;img.alt=describe(draft()||data);img.style.width='100%'
  I.replaceChildren(L('you can also press and hold the picture.'),img)
  img.scrollIntoView({block:'nearest'})
 }else I.textContent=L('nothing saved? open this page in your browser.')
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
const louder=(b,k)=>{if(!b)return b;for(let c=0;c<b.numberOfChannels;c++){let x=b.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=Math.max(-.95,Math.min(.95,x[i]*k))}return b}
async function build(video){
 if(job)return job.abort()
 let file=video?mp4:png
 if(file)return share(file)
 let v=draft();if(!v)return
 clear();hush();cancelAnimationFrame(anim)
 let token=job=new AbortController(),signal=token.signal,b=video?F:B,
 controls=Array.from(document.querySelectorAll('button,input')).filter(x=>x!==b&&x!==$('#back')&&!x.disabled),
 onProgress=x=>{if(!signal.aborted)b.textContent=L('cancel · {n}%',{n:Math.round(100*x)})}
 let stopped=new Promise(resolve=>signal.addEventListener('abort',()=>resolve(null),{once:true}))
 controls.forEach(x=>x.disabled=true);onProgress(0)
 try{
  await Promise.race([fonts,stopped])
  if(signal.aborted)return
  if(video){
   let M=await Promise.race([movie,stopped])
   if(signal.aborted)return
   if(!M)throw 0
   let opt={width:864,height:1080,fps:30},sound=null
   try{if(!muted)sound=louder(score(48000,seconds,[[.4,330],[.69,494],[3.23,392],[3.6,494],[6.25,587],[6.57,740],[9.2,494],[9.6,659],[12,494],[12.35,659],[12.72,740],[13.1,988]]),1.9)}catch{}
   let can=async s=>!signal.aborted&&(await Promise.race([M.canFilm({...opt,sound:s}),stopped]))?.ok
   if(sound&&!await can(sound))sound=null
   if(!sound&&!await can(false))throw 0
   if(signal.aborted)return
   let out=await M.film({...opt,seconds,signal,onProgress,sound,bitrate:4500000,draw:(g,t)=>film(g,t,v)})
   if(!signal.aborted){
    mp4=new File([out.blob],L('over-here.mp4'),{type:'video/mp4'})
    if(!sound)I.textContent=L('silent video')
   }
  }else{
   let a=el('canvas');a.width=2400;a.height=1350;print(a.getContext('2d'),v)
   let blob=await new Promise(resolve=>a.toBlob(resolve,'image/png'))
   if(!blob)throw 0
   if(!signal.aborted)png=new File([blob],L('over-here.png'),{type:'image/png'})
  }
 }catch{
  if(!signal.aborted)I.textContent=L(video?'no video this time. try the picture.':'no picture this time. try the link.')
 }finally{
  job=null;controls.forEach(x=>x.disabled=false)
  F.textContent=L(mp4?'send or save':'as a video');B.textContent=L(png?'save picture':'big picture');wake()
 }
}
F.onclick=()=>build(true);B.onclick=()=>build(false)
G.nap(()=>{
 away=true;release();hush();cancelAnimationFrame(anim);rest();job?.abort()
},()=>{
 away=false;navigate();if(up){resize();keep()}else wake()
})
calm.onchange=()=>up?live():wake()
load()
fonts.then(()=>{cache.clear();if(up)live();else paint()})
set('#offline',L('the sign works without a signal while this page stays open.'))
window.OVERHERE={seconds,draw:(ctx,t)=>film(ctx,max(0,min(seconds,t)))}
})()
