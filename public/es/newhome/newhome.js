/* For somebody who has just moved. The room is empty, and the first thing in it is an echo: knock before anything is unpacked, then again after each thing comes out of the box, and hear the room fill up. The echo is worked out from what is actually in there, so a rug takes more of it than a clock does. Up to five things from whoever sent it, one of them in brown paper, and a note by the light switch. They can put things where they like and send the room back. No microphone is used. The names, the things and the note are in the link and nowhere else: pointcast.xyz/newhome/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 C=$('#room'),D=$('#maker'),A=$('#places'),F=$('#film'),tray=$('#unpack'),
 info=$('#status'),box=$('#link'),calm=matchMedia('(prefers-reduced-motion: reduce)'),
 es=/^es\b/i.test(document.documentElement.lang),{PI,sin,cos,exp,round,min,max,floor,abs,hypot}=Math,
 T=2*PI,clamp=(x,a=0,b=1)=>max(a,min(b,x)),E=x=>clamp(x)**2*(3-2*clamp(x)),now=()=>performance.now()/1000,
 random=s=>()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)
let ac,muted=false,away=false,job,file,voices=new Map
// Each object has an absorption weight. Even a box with just a mug changes the last knock.
const padding=[.58,.28,.66,.93,.5,2.8,1.98,.2,1.16,.81,.55,.4,.54,.7,.61,.9,.78]
function soft(items,n){
 if(!n)return 0
 let sum=a=>a.reduce((s,k)=>s+padding[k],0),a=sum(items.slice(0,n))
 return .44*n/items.length+.53*a/sum(items)+.03*(1-exp(-a))
}
const tail=s=>2.76-2.51*s
// A short wooden impulse, mirrored wall paths, then increasingly dense scattered returns.
function knockWave(s,x,y){
 let hz=24000,dur=tail(s),out=new Float32Array(Math.ceil((dur+.11)*hz)),r=random(752)
 let tap=new Float32Array(2200),low=new Float32Array(tap.length),noise=0
 for(let i=0;i<tap.length;i++){
  let t=i/hz,w=T*t
  noise=.36*noise+.64*(r()*2-1)
  tap[i]=min(1,t*2600)*(.49*sin(254*w)*exp(-63*t)+.31*sin(463*w)*exp(-95*t)+
   .19*sin(918*w)*exp(-128*t)+(.34*noise+.15*sin(2107*w))*exp(-420*t))
  low[i]=(low[i-1]||0)*.9+tap[i]*.1
 }
 function path(t,g,f){
  let j=round(t*hz)
  for(let i=0;i<tap.length&&j+i<out.length;i++)out[j+i]+=g*(tap[i]*(1-f)+low[i]*f)
 }
 path(0,.83,.08+.4*s)
 let w=10,h=8,z=4.5,px=x/400*w,py=y/460*h
 function mirror(i,v,l){return i*l+(i%2?l-v:v)}
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)for(let k=-1;k<=1;k++){
  let b=abs(i)+abs(j)+abs(k)
  if(!b)continue
  let d=hypot(mirror(i,px,w)-px,mirror(j,py,h)-py,mirror(k,1.5,z)-1.5)
  path(.006+d/343,.23*(1-.78*s)**b/(1+d*.24),min(1,.11*b+.56*s))
 }
 for(let j=1;j<9;j++){
  let t=j*.187
  if(t<dur)path(t,.5*exp(-3.65*t/dur)*(1-s),min(1,.08*j+s))
 }
 for(let j=0;j<1250;j++){
  let t=.039+dur*Math.sqrt(r())
  path(t,.095*(r()*2-1)*exp(-4.7*t/dur)*(1-.85*s),min(.97,.15+t/dur+.65*s))
 }
 for(let i=0;i<out.length;i++)out[i]=.88*Math.tanh(1.25*out[i])
 return out
}
function clickWave(metal){
 let a=new Float32Array(5400),r=random(58)
 for(let i=0;i<a.length;i++){
  let t=i/24000,u=t<.077?t:t-.077
  a[i]=.22*min(1,u*1400)*exp(-u*(metal?52:36))*((r()-.5)+sin(u*T*(metal?(t<.077?1320:788):147)))
 }
 return a
}
function hush(){G.close(ac);ac=null;voices.clear()}
function speaker(retry=false){
 $('#sound').setAttribute('aria-pressed',String(!muted))
 set('#sound',L(retry?'retry sound':muted?'sound off':'sound on'))
}
function audio(data){
 if(muted||away||job)return
 function fail(){hush();muted=true;G.loud(false);speaker(true)}
 try{
  if(!ac||['closed','interrupted'].includes(ac.state)){
   hush();ac=new (window.AudioContext||window.webkitAudioContext)()
  }
  let a=ac,v=a.createBufferSource(),g=a.createGain()
  a.resume().catch(()=>{if(ac===a)fail()})
  v.buffer=a.createBuffer(1,data.length,24000);v.buffer.getChannelData(0).set(data)
  g.gain.value=.77;v.connect(g);g.connect(a.destination)
  if(voices.size>=4){let [old,vol]=voices.entries().next().value
   vol.gain.setTargetAtTime(0,a.currentTime,.008);old.stop(a.currentTime+.04);voices.delete(old)}
  voices.set(v,g);v.onended=()=>{voices.delete(v);v.disconnect();g.disconnect()};v.start()
  setTimeout(()=>{if(ac===a&&a.state!=='running')fail()},850)
 }catch{fail()}
}

const words=`
pointcast|pointcast
a house-warming|para estrenar casa
sound on|sonido
sound off|sin sonido
retry sound|probar audio
pack your box|arma tu caja
turn your key|gira la llave
knock|toca
move things|mover cosas
send the room back|envía cómo quedó
go back|volver
where?|¿dónde?
for · 14 letters|para · 14 letras
from · 14 letters|de · 14 letras
which door?|¿qué puerta?
in the box · pick up to five|en la caja · elige hasta cinco
in brown paper · 24 letters|en papel kraft · 24 letras
by the light switch · 60 letters|junto al interruptor · 60 letras
try the key|probar
send it|enviar
as a video|en video
copy link|copiar
edit box|editar
back to my room|volver al cuarto
the red door|puerta roja
a blue door, four flights up|azul, cuatro pisos arriba
a glass door by the elevator|de vidrio junto al ascensor
a wooden door with a screen|puerta con mosquitero
a door with an old sticker|con una calcomanía vieja
bread|pan
salt|sal
a broom|escoba
a plant that forgives you|una planta que te perdona
a reading lamp|lámpara de lectura
a woven rug|alfombra tejida
a stack of books|una pila de libros
the good mug|la taza favorita
somebody’s uncle’s chair|el sillón de un tío
a drawer for takeout menus|un cajón para menús a domicilio
a radio|radio
a kettle|tetera
a bowl of lemons|un tazón de limones
a clock|reloj
a box full of tools|una caja de herramientas
a picture of the sea|un cuadro del mar
your own words|tus palabras
{n} of 5|{n} de 5
five fit. tap one to take it out.|caben cinco. toca algo para sacarlo.
put something in the box first.|primero pon algo en la caja.
up to {n} letters here, please.|aquí caben hasta {n} letras.
a name, please.|escribe un nombre.
what’s in the paper?|¿qué envuelves?
a little shorter for the link, please.|un poco más corto para que quepa en el enlace, por favor.
part of this link is missing. here's one anyway.|falta parte del enlace. aquí tienes un ejemplo.
jo|jo
sam|sam
a tin of rainy sundays|una lata de domingos
i’ll bring breakfast. you find two spoons.|yo llevo el desayuno. tú busca dos cucharas.
for {to} · from {from}|para {to} · de {from}
{to}’s place|casa de {to}
{to} put everything away.|{to} ya puso todo en su sitio.
oh. hello.|ah. hola.
the key sticks a little.|la llave se atora un poquito.
a quarter turn to the right.|un cuarto de vuelta a la derecha.
hello again.|hola otra vez.
the third stair creaks. it means it nicely.|el tercer escalón cruje. es su manera de saludar.
i can see the elevator from here.|desde aquí veo el ascensor.
i let the breeze in.|a la brisa sí la dejo pasar.
i’m keeping the sticker.|la calcomanía se queda.
i’ve been practicing. knock anywhere.|he estado ensayando. toca donde quieras.
there. there. there.|ahí. ahí. ahí.
i keep a spare knock.|guardo un toc de repuesto.
i get the sun all the way over here.|hasta aquí me da el sol.
one of my boards knows a song.|una de mis tablas se sabe una canción.
i’m down to one echo. echo.|ya solo me queda un eco. eco.
it sounds like somebody lives here.|ya suena a que aquí vive alguien.
bread, so nobody here goes hungry.|pan, para que aquí nadie pase hambre.
salt, so life tastes like something.|sal, para que la vida tenga sabor.
drag from the box or tap it to pick a spot.|arrastra el objeto o toca la caja para elegir dónde ponerlo.
knock again. hear the difference?|vuelve a tocar. ¿se nota el cambio?
put down {thing}|colocar {thing}
move {thing}|mover {thing}
{thing} · {spot}|{thing} · {spot}
under the window|bajo la ventana
back center|al fondo, en el centro
back, on the right|al fondo, a la derecha
middle, on the left|en medio, a la izquierda
center|centro
middle, on the right|en medio, a la derecha
front, on the left|delante, a la izquierda
front center|delante, en el centro
front, on the right|delante, a la derecha
a brass key in the lock.|una llave de latón en la cerradura.
late sun through a tall window. bare floorboards.|el sol de la tarde entra por una ventana alta. el piso de madera está vacío.
the light in the window fades.|va cayendo la tarde.
the light is on. a note by the switch.|se encendió la luz. hay una nota junto al interruptor.
the light is on.|se encendió la luz.
knock. a long echo bounces from wall to wall.|un golpe. un eco largo va de pared a pared.
knock. the echo is getting shorter.|un golpe. el eco dura cada vez menos.
knock. a soft little echo.|un golpe. apenas queda eco.
read the note in large letters|leer la nota en letra grande
in large letters|en letra grande
close|salir
knock, knock|toc, toc
one moment, then try again.|espera un momento y vuelve a intentarlo.
cancel · {n}%|parar · {n}%
send or save|envía o guarda
no video this time. try the link.|esta vez no salió el video. prueba con el enlace.
4|4
…|…
✓|✓
the link. use copy, or press and hold|el enlace. toca «copiar» o mantén presionado
use copy or press and hold|toca «copiar» o mantén presionado
show the link|ver el enlace
copy the link|copiar enlace
link copied |enlace copiado 
`
const table=words.trimStart().split('\n').filter(Boolean).map(s=>s.split('|')),dict=new Map(table),
 L=(s,args={})=>((es&&dict.get(s))||s).replace(/\{(\w+)\}/g,(_,k)=>args[k]),
 names=(first,n)=>table.slice(table.findIndex(r=>r[0]===first)).slice(0,n).map(r=>r[+es]),
 doors=names('the red door',5),things=names('bread',17),spots=names('under the window',9),
 set=(s,t)=>{let e=$(s);if(e.textContent!==t)e.textContent=t},iso=s=>'\u2068'+s+'\u2069',
 clean=s=>s.trim().replace(/\s+/gu,' '),
 good=(s,n)=>typeof s==='string'&&s.length<=1024&&clean(s)===s&&G.letters(s).length<=n&&
 /[^\p{M}\p{Z}\p{C}]/u.test(s)&&!/[\x00-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s),
 num=(i,a,b)=>Number.isInteger(i)&&i>=a&&i<=b,
 sample=[L('jo'),L('sam'),0,[3,6,5,7,4],'',L('i’ll bring breakfast. you find two spoons.'),[]]
// Recipient, sender, door, contents in order, parcel, note, optional floor coordinates.
function valid(v){
 if(!Array.isArray(v)||v.length!==7)return false
 let [to,from,k,a,wrap,note,xy]=v
 return good(to,14)&&good(from,14)&&num(k,0,4)&&Array.isArray(a)&&num(a.length,1,5)&&
  a.every(i=>num(i,0,16))&&new Set(a).size===a.length&&(a.includes(16)?good(wrap,24):wrap==='')&&
  (note===''||good(note,60))&&Array.isArray(xy)&&(!xy.length||xy.length===a.length&&xy.every((p,j)=>
   Array.isArray(p)&&p.length===2&&num(p[0],0,400)&&num(p[1],0,460)&&bound(a[j],...p).every((x,i)=>x===p[i])))&&G.write(v).length<=4096
}
const item=(v,j)=>v[3][j]===16?v[4]:things[v[3][j]]
let c
const ink='#332335',wine='#752f35',red='#c54333',orange='#ef7838',gold='#efaf48',sun='#ffdb78',
 paper='#fff3d5',white='#fffce8',teal='#266462',jade='#56a290',navy='#293d57',blue='#547eae',
 wood='#9c512f',tan='#df9052',dark='#522d32',leaf='#58793e'
function at(x=0,y=0,s=1,r=0,h=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,h)}
function pop(){c.restore()}
function rect(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(r&&c.roundRect){c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 else c.fillRect(x,y,w,h)
}
function oval(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,T);c.fill()}
function p(f,path,w){
 let q=new Path2D('M'+path)
 if(w){c.lineWidth=w;c.strokeStyle=f;c.stroke(q)}
 else{c.fillStyle=f;c.fill(q)}
}
function line(f,x,y,u,v,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function colors(g,a){a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g}
function grad(x,y,u,v,...a){return colors(c.createLinearGradient(x,y,u,v),a)}
function glow(x,y,r,f){let g=colors(c.createRadialGradient(x,y,0,x,y,r),[f,f.slice(0,7)+'00']);oval(g,x,y,r)}
function txt(s,x,y,size,f,w,bold=500,font='Jost,system-ui,sans-serif'){
 c.font=bold+' '+size+'px '+font;c.fillStyle=f;c.textAlign='center';c.direction=G.way(s);c.fillText(s,x,y,w)
}
function wordsOn(s,x,y,w,h,n,rows=3,f=ink){
 let a=G.fold(s,max(5,floor(w/(.61*n))),rows),z=min(n,h/a.length/1.25)
 a.forEach((v,i)=>txt(v,x,y+z*(.33+1.21*(i-(a.length-1)/2)),z,f,w,600))
}
const grain=el('canvas')
grain.width=grain.height=180
{
 let g=grain.getContext('2d'),im=g.createImageData(180,180),r=random(817)
 for(let i=0;i<im.data.length;i+=4){im.data.fill(r()<.5?0:255,i,i+3);im.data[i+3]=r()*31}
 g.putImageData(im,0,0)
}
function frame(ctx,fn,w=400,h=460){
 c=ctx;let W=c.canvas.width,H=c.canvas.height,s=min(W/w,H/h)
 at();c.lineCap=c.lineJoin='round';rect(ink,0,0,W,H)
 at((W-w*s)/2,(H-h*s)/2,s);c.beginPath();c.rect(0,0,w,h);c.clip()
 fn()
 at(0,0,.48);rect(c.createPattern(grain,'repeat'),0,0,w*2+1,h*2+1);pop();pop();pop()
}

const widths=[38,21,32,44,42,94,37,31,52,46,40,37,38,30,40,42,58],
 heights=[36,44,113,108,129,52,49,37,101,61,57,62,47,64,52,72,71],
 bound=(k,x,y)=>{let w=widths[k]+3;return [round(clamp(x,w,400-w)),round(clamp(y,k===5?335:max(291,202+heights[k]),k===5?420:444))]}
function sprig(x,y,w,h,r,f){
 at(x,y,1,r)
 p(f,'0 0Q'+(-w*1.8)+' '+(-h*.53)+' 0 '+(-h)+'Q'+(w*1.8)+' '+(-h*.42)+' 0 0')
 line('#ffde864c',0,-1,0,-h*.74,1.2);pop()
}
function shade(x,y,s,on){
 at(x,y,s)
 if(on)glow(0,19,105,'#ffb531bb')
 p('#783836','-23 -22H23L37 20Q0 32 -37 20Z')
 p(grad(-33,0,33,0,...(on?['#f78e33','#fff097','#f99a32']:['#9a4930','#f1a647','#c96234'])),'-22 -24H22L36 17H-36Z')
 for(let i=-3;i<=3;i++)line('#78383648',i*6,-23,i*10,17,1.6)
 oval(on?white:'#ad5b35',0,18,36,6);oval(on?'#fff2ac':sun,0,18,30,4)
 pop()
}
function object(k,s='',on=false){
 if(k===0){
  oval(wood,0,-15,36,15,-.12);oval(grad(0,-33,0,-4,sun,tan,wood),0,-18,35,15,-.12)
  for(let i=-1;i<=1;i++){oval('#b76025',14*i,-22-2*i,4,9,.55);oval('#ffe194',14*i+2,-21-2*i,3,8,.55)}
  for(let i=0;i<19;i++)oval(sun,sin(i*14)*26,-12+3*cos(i*3),1.1,.65)
 }else if(k===1){
  rect(navy,-16,-35,32,35,6);rect('#92b6bb',-14,-34,28,32,4)
  p(white,'-12 -24L12 -19V-4H-12Z');rect('#bddee6',-10,-25,3,19)
  rect(ink,-14,-41,28,10,3);rect('#b9bbaf',-11,-40,20,3);oval('#dde2d7',0,-41,13,3)
  for(let x of [-5,0,5])oval(ink,x,-41,1.3,.8)
 }else if(k===2){
  line(dark,19,-110,-3,-28,7);line(tan,18,-110,-4,-28,4)
  p(wood,'-13 -40H9L26 -1H-29Z')
  for(let i=-6;i<=6;i++)line([gold,sun,tan][(i+6)%3],-2+i*1.4,-38,-2+i*4,-3,3)
  rect(red,-15,-36,26,8,2);rect(wine,-17,-24,30,4)
 }else if(k===3){
  for(let i=0;i<9;i++){
   let r=[-.9,.38,-.4,.89,-1.36,.3,-.65,1.33,-.15][i],y=-51-(i%4)*9
   line(teal,0,-26,9*sin(r),y,2.4)
   sprig(9*sin(r),y,12,31,r,[teal,leaf,'#8fa647','#418672'][i%4])
  }
  oval(dark,0,-37,25,6)
  p(grad(-24,0,23,0,orange,'#bf4d29','#883632'),'-24 -36L-17 -1H17L24 -36Z')
  rect(orange,-27,-40,54,10,2);rect('#ffa052',-26,-40,35,3)
  for(let i=-2;i<=2;i++)oval(sun,i*7,-17,2.5,4,.35)
 }else if(k===4){
  oval(ink,0,-6,30,7);oval(teal,0,-9,29,5);rect(dark,-4,-106,8,97)
  rect(gold,-3,-102,3,91);oval(gold,0,-20,6,8);line(ink,18,-87,18,-58,1.5);oval(gold,18,-56,3)
  shade(0,-102,1.05,on)
 }else if(k===5){
  at(0,0,1,0,.4)
  for(let i=-10;i<=10;i++)for(let j of [-1,1])line(paper,j*78,i*6,j*(90+2*sin(i*4)),i*6+2,4)
  rect(wine,-81,-65,162,130);rect(red,-78,-61,156,122);rect(sun,-71,-53,142,106)
  rect(teal,-66,-47,132,94)
  for(let x of [-42,0,42]){
   at(x,0,x?.65:1)
   p(orange,'-27 0L0 -44L27 0L0 44Z');p(paper,'-16 0L0 -26L16 0L0 26Z');p(wine,'-10 0L0 -15L10 0L0 15Z');pop()
  }
  for(let i=-8;i<=8;i++)for(let j of [-1,1])oval(paper,i*8,j*58,1.8,2.5)
  pop()
 }else if(k===6){
  for(let i=0;i<4;i++){
   at(sin(i*5)*5,-6-i*11,1,i===3?-.065:0)
   rect([wine,teal,gold,navy][i],-30,-6,60,12,2);rect(paper,-17,-4,46,8);rect(tan,-4,0,33,1);rect(sun,-26,-5,2,10);pop()
  }
 }else if(k===7){
  oval(wine,15,-19,14,13);oval(paper,15,-20,13,12);oval(dark,17,-19,7,7)
  rect(ink,-21,-34,40,34,9);rect('#ffeece',-20,-33,38,31,8);oval(teal,-1,-32,20,5);oval('#8a4331',-1,-32,16,3)
  p(red,'-2 -10C-24 -24 -7 -28 -2 -21C4 -29 18 -23 -2 -10')
 }else if(k===8){
  for(let i of [-1,1])line(dark,i*32,-26,i*36,-3,9)
  rect(ink,-39,-99,78,83,20);rect(teal,-38,-100,76,80,19)
  rect(jade,-33,-94,66,55,16)
  for(let i=-1;i<=1;i++)oval(teal,i*16,-73,3,4)
  rect('#18414a',-43,-47,86,34,9);rect(jade,-35,-46,70,17,7)
  for(let i of [-1,1]){
   rect(teal,i*39-12,-61,24,46,11);oval('#78b299',i*39,-54,12,9)
   oval(gold,i*39,-36,2.5)
  }
  at(-13,-58,1,-.19);rect(gold,-17,-16,34,30,5);p(paper,'0 -12L13 0L0 11L-13 0Z');oval(orange,0,0,5);pop()
 }else if(k===9){
  rect(dark,-41,-43,82,40,3);p(tan,'-41 -43L-33 -54H38L41 -43Z')
  rect(wood,-35,-37,70,26)
  for(let i of [-1,0,1]){
   at(16*i,-26,1,i*.16);rect([paper,sun,'#c5e1c7'][i+1],-15,-24,31,35)
   oval(red,0,-17,9,4);line(ink,-10,-10,10,-10,1.6);pop()
  }
  rect(tan,-38,-30,76,30,2);rect(wood,-32,-26,64,22);oval(gold,0,-14,6,5)
 }else if(k===10){
  p(ink,'-23 -32V-51H23V-32',5);rect(dark,-39,-42,78,42,7);rect(red,-38,-44,76,41,7)
  rect(gold,-33,-37,66,8,2);line(ink,16,-36,16,-30,2)
  for(let i=0;i<4;i++)line(wine,-30,-23+i*5,4,-23+i*5,3)
  oval(ink,21,-17,10);oval(paper,21,-18,7)
 }else if(k===11){
  p(navy,'-16 -27Q-25 -69 4 -58Q25 -51 16 -21',6)
  p(teal,'-15 -11L-36 -42H-26L-9 -29');oval(ink,0,-20,27,20);oval(jade,0,-22,26,20)
  rect(navy,-23,-9,46,7,3);oval(teal,0,-40,18,4);oval(ink,0,-45,5)
  oval(paper,-14,-28,3,8,.55)
 }else if(k===12){
  for(let i of [-1,0,1]){oval(gold,i*18,i?-24:-34,14,12,i);oval(sun,i*18-3,i?-28:-37,10,8)}
  sprig(0,-32,5,22,.95,leaf);p(blue,'-35 -24H35Q28 7 0 -1Q-32 2 -35 -24');line(paper,-34,-22,34,-22,4)
  for(let i=-2;i<=2;i++)oval(paper,i*9,-13,2,3)
 }else if(k===13){
  for(let i of [-1,1])line(dark,12*i,-13,18*i,-3,5)
  oval(red,0,-33,29);oval(ink,0,-33,25);oval(paper,0,-33,23)
  for(let i=0;i<12;i++)oval(wood,19*sin(i*T/12),-33+19*cos(i*T/12),1.4)
  p(ink,'0 -51V-33L-7 -22',3);oval(red,0,-33,3)
 }else if(k===14){
  p(ink,'-17 -30V-48H17V-30',6);rect(wine,-39,-34,78,34,3)
  rect(red,-39,-37,78,14,3);rect(tan,-37,-37,74,2)
  for(let i of [-1,1])rect(gold,21*i-5,-28,10,12,2)
 }else if(k===15){
  rect(dark,-41,-69,82,69);rect(tan,-41,-71,82,69);rect(paper,-37,-67,74,59)
  rect(blue,-32,-62,64,49);rect(teal,-32,-33,64,20);oval(sun,-17,-47,9)
  p(paper,'8 -54L-8 -31H8ZM10 -49V-31H23Z');p(wine,'-14 -29H27L20 -23H-8Z')
 }else{
  rect(wood,-56,-65,112,65,4);rect('#cb8146',-56,-69,112,65,4)
  p(tan,'-55 -68L0 -34L55 -68Z');p('#804126','-39 -69V-5M-56 -21H56',2)
  p(paper,'-40 -20C-77 -46 -37 -47 -39 -21C-20 -51 -8 -20 -40 -20M-40 -20L-28 -7',1.8)
  at(6,-37,1,-.035);rect(paper,-43,-24,86,49,2);wordsOn(s,0,0,79,43,14);pop()
 }
}
function boxArt(k,s,t){
 rect('#f2d49b',0,0,104,96)
 rect(wood,13,54,77,40);rect(dark,16,55,72,28)
 at(52,75-16*E(t*2),min(62/(heights[k]+3),40/widths[k]),.07*(1-E(t*2)));object(k,s);pop()
 rect(tan,13,66,77,27);rect('#e7b570',43,66,17,27)
 p('#edb975','13 66L3 54H39L51 66L60 54H99L90 66Z')
 line(wood,21,82,32,82,2);line(wood,21,87,29,87,2)
}

const brass=()=>grad(-28,-16,26,18,'#9b5724','#fbd573','#fff3ac','#d69235','#965025')
function keyArt(q,arrow){
 at(207,276)
 oval('#391e2a88',3,5,49);oval(dark,0,0,48);oval(brass(),0,0,45)
 oval(wood,0,0,39);oval(brass(),0,0,37);oval(dark,0,0,26);oval('#865434',0,0,22)
 for(let i of [-32,32]){oval(wood,i,0,3);line(dark,i-2,1,i+2,-1,1)}
 if(arrow&&q<.8){
  at();c.globalAlpha=1-q
  p('#59343388','39 -83Q85 -64 92 -20',7)
  p(white,'39 -85Q85 -66 92 -22M79 -33L92 -20L101 -37',4.3);pop()
 }
 at(0,0,1,q*PI/2)
 oval(ink,0,0,18)
 for(let j of [0,1]){
  at(j?0:5,j?0:9)
  let f=j?brass():'#29132180'
  rect(f,-9,-65,18,78,4);rect(f,-13,-44,26,9,3);rect(f,-14,-57,28,8,3)
  if(j){rect('#fff4b9',-7,-49,4,55);rect('#a65917',4,-44,4,48)}
  oval(f,0,-82,34,31)
  if(j){
   oval(sun,0,-83,31,28);oval(wood,0,-82,25,21);oval(dark,0,-79,22,17)
   oval('#ffd46b',0,-63,9,6);p(white,'-26 -89Q-20 -106 4 -106',3)
   oval(white,-16,-98,3)
  }
  pop()
 }
 pop();pop()
}
function door(v,q=0,icon=false){
 let k=v[2],base=[red,'#376c9d','#477571',teal,'#cd8738'][k],lo=[wine,navy,navy,'#183d42','#81422d'][k]
 rect(grad(0,0,0,460,'#2e4550','#8aa58e','#e0a763'),0,0,400,460)
 for(let i=0;i<10;i++)rect('#31365255',0,i*46,400,3)
 p('#ffdf8d88','0 36L302 0L0 270Z')
 rect(ink,34,2,332,440,8);rect('#eeb875',39,0,322,430,3)
 rect(paper,43,4,313,421);rect('#813e30',49,10,300,415);rect(ink,54,14,292,411)
 rect(grad(50,10,338,400,base,base,lo),59,18,282,406)
 for(let y of [41,326])for(let x of [78,208]){
  let h=y===41?248:79
  rect(lo,x,y,114,h);rect('#ffe3a867',x+4,y+5,114,h)
  rect(base,x+8,y+9,102,h-9);rect(lo,x+11,y+12,95,h-15)
  rect(base,x+14,y+15,90,h-20)
 }
 if(k===2||k===3){
  rect(lo,76,37,248,278)
  rect(grad(0,44,0,310,'#8ec1c4','#eac99b','#596b67'),81,42,238,268)
  if(k===3){
   for(let j=0;j<19;j++)sprig(98+j*13,310,32,48+j%4*31,.6*sin(j),'#356151')
   for(let x=83;x<320;x+=5)rect('#133e49a0',x,42,1,268)
   for(let y=43;y<310;y+=5)rect('#133e49a0',81,y,238,1)
   rect(teal,80,172,240,14);rect(teal,195,41,10,270)
  }else{
   p('#fffceb4c','81 135L196 42H263L81 203ZM81 228L296 42H318L81 252Z')
   rect(navy,11,121,38,87,4);rect('#a7c5c5',14,124,32,80,3)
   p(ink,'21 156L30 141L39 156ZM21 171H39L30 186Z')
  }
 }
 if(k===1){
  rect(navy,3,125,42,85,3)
  p(gold,'10 171H17V164H25V157H33V150H40',3)
  txt('4',24,197,22,white,26,600)
 }
 p('#fff8ae23','59 18H319L59 386Z')
 for(let y of [68,328]){rect(ink,50,y,15,53,4);rect(gold,51,y+2,9,46,3);rect(tan,53,y+9,6,29)}
 if(k===4){
  at(121,196,1,-.27)
  oval('#ffe9b2',0,0,34);oval('#467fa0',0,0,30);oval(gold,0,0,18);oval('#467fa0',8,-6,16)
  p(paper,'14 -16L17 -10H23L18 -6L20 0L14 -4L8 0L10 -7L5 -11H12Z')
  p('#a75b35','-33 2L-7 33H-35Z');p('#fff0ba','-33 2Q-6 0 -7 33Z')
  pop()
 }
 if(icon)return
 at(200,102)
 rect('#351b2a99',-101,-29,205,69,9);rect(dark,-104,-34,208,68,9)
 rect(grad(-100,-20,80,32,gold,paper,sun),-100,-31,200,62,6)
 for(let i of [-90,90]){oval(wood,i,0,4);line(sun,i-2,-1,i+2,1)}
 wordsOn(v[0],0,-1,165,52,29,v[0].includes(' ')?2:1);pop()
 keyArt(q,true)
 rect('#592e34',0,424,400,36);rect(tan,17,419,366,11,2);rect(sun,19,419,362,2)
 p('#c38244','95 433H305L330 470H68Z')
 for(let j=0;j<35;j++)line('#773933',97+j*6,436,81+j*7,460,1.4)
 for(let i=0;i<9;i++)sprig(12,435,18,70+i%3*25,-.9+i*.29,[teal,leaf,'#9da640'][i%3])
 rect('#b74f30',-11,415,56,45,4);rect(orange,-14,411,64,12,4)
}

function tone(a,b,q){
 let v=i=>((a>>i)&255)*(1-q)+((b>>i)&255)*q
 return 'rgb('+[16,8,0].map(i=>round(v(i))).join(',')+')'
}
function windowArt(q){
 rect('#66373166',27,24,149,236,4);rect('#a76c44',23,19,148,235)
 rect(paper,26,22,143,228);rect(dark,32,28,131,215)
 at(36,31)
 c.beginPath();c.rect(0,0,123,207);c.clip()
 rect(grad(0,0,0,193,tone(0x80c4d3,0x263468,q),tone(0xffdeb0,0x90608a,q),tone(0xffc066,0xf49568,q)),0,0,123,207)
 oval('#fff6ba',72,95+95*q,23)
 for(let i=0;i<19;i++)oval('#fffad3',i*37%121,i*67%100,.9*q)
 for(let i=0;i<3;i++)rect('#ffeab45e',i*28-9,65+sin(i*4)*12,52,2)
 for(let i of [0,1,2]){
  at(31+15*i,49-7*sin(i*4),.8-i*.13)
  p('#49354b','-8 -3Q-2 -3 0 1Q3 -3 9 -2',1.7);pop()
 }
 for(let i=0;i<6;i++){
  let x=i*27-9,y=148+sin(i*6.9)*18-cos(i*7)*9
  rect('#935956',x+2,y-26,7,24);rect('#4f4058',x+1,y-26,10,4)
  rect(tone(0xad5451,0x443757,q),x,y,31,80)
  at(x,y);p('#57384b','-4 0L11 -21H23L35 0Z');p('#e6955c','-4 0L11 -21H15L0 0Z');pop()
  for(let k=0;k<4;k++)rect(k%2&&q>.5?sun:navy,x+4+13*(k%2),y+6+floor(k/2)*19,7,11)
 }
 for(let j=0;j<19;j++)oval(tone(0x42695d,0x243651,q),j*8,198+sin(j*4)*7,13,11)
 pop()
 for(let x of [95])rect(paper,x,30,6,211)
 for(let y of [92,163]){rect('#a8714d',34,y,127,8);rect(paper,34,y,127,6)}
 rect(wood,13,247,169,10,2);rect('#ffefc3',11,243,172,7,2)
 p('#fff4ce6b','36 190L130 31H155L36 221Z')
 // Soft folds and a loose hem.
 rect(dark,4,13,185,4);oval(gold,189,15,5)
 for(let i of [0,1]){
  at(i?195:0,0,i?-1:1,0,1)
  p('#fce5b4c9','9 17H46Q32 106 24 135L35 237Q16 247 4 232Z')
  p('#b465455e','24 18Q23 114 17 133L22 238L11 233Z')
  p('#fff8dc','40 18Q25 110 23 136L32 235',3)
  p('#d97844','7 131L27 135',7);p(sun,'7 130L27 133',2)
  pop()
 }
}
function room(q,on,W=400){
 const color=(a,b)=>tone(a,b,q)
 rect(grad(0,0,W,252,color(0xf3bd79,0x805775),color(0xffdf97,0x9b6060),color(0xcd8159,0x493c58)),0,0,W,283)
 for(let y=7;y<270;y+=27)for(let x=181+y%2*12;x<W;x+=26){
  oval('#fff6bf1c',x,y,1.6,4,.65);oval('#632e4112',x+2,y+2,2,4,-.62)
 }
 p('#56213a29','0 0H400V21L0 6Z');rect('#fed89c',0,0,W,5)
 rect(dark,0,258,W,22);rect(color(0xbf7846,0x743d3d),0,259,W,17)
 rect(color(0xffde87,0xc48464),0,257,W,4);rect(color(0xdb9255,0x8c4f45),0,273,W,3)
 rect(grad(0,279,0,460,color(0xc4693d,0x87434b),color(0xe29755,0x794451),color(0xc9733f,0x3e354e)),0,279,W,181)
 let r=random(72)
 for(let i=-10;i<=Math.ceil(W/26);i++){
  let x=166+i*26,X=166+i*63
  line('#552533aa',x,279,X,460,1.9);line('#ffda815e',x+2,280,X+3,460,1.6)
  for(let j=0;j<9;j++){
   let f=r(),y=279+f*182,z=x+(X-x)*f+(26+37*f)*r()
   line(j%2?'#57173538':'#ffd89340',z,y,z+(X-x)*.1,y+18,r()*2)
  }
  let a=r(),u=x+(X-x)*a,y=279+181*a
  line('#55223399',u,y,u+26+37*a,y,1.5);oval(dark,u+5,y-3,1.3,.8)
 }
 windowArt(q)
 at();c.globalAlpha=1-q
 p(grad(0,0,340,352,'#fff6bf00','#ffe59f86'),'31 235L156 35L415 277L390 447Z')
 p('#fff4a478','40 280L160 280L437 424L224 424Z')
 p('#fff59da0','54 304H153L224 348H109ZM165 304H241L330 348H240ZM118 356H238L339 420H192ZM256 356H345L468 420H361Z')
 glow(88,143,159,'#ffdc7680')
 for(let i=0;i<57;i++)oval('#fff6bdaa',95+r()*212,126+r()*194,r()*1.5)
 pop()
 at();c.globalAlpha=on
 glow(269,141,205,'#ffce65ec');glow(270,298,169,'#ffb84c88')
 p(grad(0,89,0,305,'#ffdf7ec2','#ffc26000'),'245 87L298 87L392 301H139Z')
 oval('#ffae432f',268,358,195,67);pop()
 line(ink,270,0,270,70,3);rect(dark,257,-5,26,14,4);rect(gold,264,48,12,21,4)
 oval(on>.5?white:'#fce3b6',270,88,14,19)
 p(navy,'219 89Q236 76 242 62L263 56H277L298 62Q304 76 321 89Z')
 p(teal,'229 86L247 63L267 58H277L293 62L308 86Z')
 p(jade,'239 80L250 65L266 61',3);rect(gold,217,86,106,5,2)
 if(on){at();c.globalAlpha=on;glow(270,97,56,'#ffda6cdd');oval(white,270,95,12,10);pop()}
 if(W>400)return
 rect('#44223866',367,165,22,34,4);rect(paper,364,163,22,32,3);rect(tan,370,169,10,18,2)
 rect(white,371,on>.5?175:169,8,12,1)
}

function switchNote(v){
 if(!v[5])return
 at(275,154,1,-.035)
 rect('#47203659',-75,-39,159,85,3);rect('#ffeba5',-80,-41,159,85,2)
 rect('#eda459be',-26,-48,48,15)
 wordsOn(v[5],0,1,146,71,17,5)
 pop()
}
function floorScene(v,places,q,on,fly=-1,lift=0){
 room(q,on)
 if(on>.5)switchNote(v)
 let order=places.map(([x,y],i)=>({x,y,k:v[3][i],i}))
 order.sort((a,b)=>(a.i===fly?900:a.k===5?0:a.y)-(b.i===fly?900:b.k===5?0:b.y))
 for(let {x,y,k,i} of order){
  let w=widths[k],dy=i===fly?lift:0
  oval('#321b3473',x+6,y+1,w*.97,k===5?20:6+w*.11)
  if(k!==5)oval('#38192e38',x+12*(1-q),y+3,w*1.1,8,.08)
  if(k===4&&on)glow(x,y-87,139,'#ffc555ad')
  at(x,y-dy,1,dy?-.09:0);object(k,v[4],on>.5);pop()
 }
}
// Unfold the room like a row of mirrors. The arcs continue across the seams.
function rings(x,y,age,s,still=false,w=400,h=460){
 let life=tail(s),u=age/life
 if(u<0||u>=1)return
 let radius=(still?.32:u)*life*393
 at();c.beginPath();c.rect(0,0,w,h);c.clip()
 for(let j=0;j<3;j++){
  let r=radius-j*(14+13*(1-s))
  if(r<=0)continue
  for(let i=-3;i<=3;i++)for(let k=-3;k<=3;k++){
   let X=i*w+(i%2?w-x:x),Y=k*h+(k%2?h-y:y)
   if(X+r<0||X-r>w||Y+r<0||Y-r>h)continue
   let a=(1-u)**1.35*(1-j*.2)/(1+.24*(abs(i)+abs(k)))
   c.beginPath();c.arc(X,Y,r,0,T)
   c.globalAlpha=a*.48;c.strokeStyle=wine;c.lineWidth=5.5;c.stroke()
   c.globalAlpha=a;c.strokeStyle=j===1?sun:white;c.lineWidth=j===1?3.3:2.5;c.stroke()
  }
 }
 pop()
}
function opening(v,u,angle){
 if(u>0)floorScene(v,[],0,0)
 at(0,0,max(.004,1-u),0,1)
 c.transform(1,u*.12,0,1,0,0)
 door(v,angle)
 if(u)rect('rgba(30,12,28,'+(.66*u)+')',0,0,400,460)
 pop()
}
function poster(){
 at(0,0,1.1);room(.24,.39,730);pop()
 glow(587,99,294,'#ffe091dd')
 at(206,388,1.26);object(5);pop()
 at(115,366,1.46);object(3);pop()
 at(323,377,1.52);object(8);pop()
 at(454,395,1.25);object(6);pop()
 at(451,337,1.03);object(7);pop()
 at(681,376,1.27);object(4,'',true);pop()
 glow(680,245,96,'#ffd46988')
 at();c.beginPath();c.rect(0,0,435,420);c.clip()
 for(let j=0;j<4;j++){c.beginPath();c.arc(115,344,132+31*j,4.01,6.25);c.lineWidth=4;c.strokeStyle=j%2?white:sun;c.stroke()}
 pop()
 at(574,120,1,-.045)
 txt(L('knock, knock'),0,25,78,ink,391,700);pop()
}
let v,places,mode,angle,trial,example,startTime,knocks,lastPlace,flare,drag,raf,spoken,previous
const done=()=>places.length===v[3].length,quiet=()=>soft(v[3],places.length),
 tick=()=>now()-startTime,lit=()=>mode==='inside'&&done()
function draw(){
 cancelAnimationFrame(raf)
 if(job||away||G.reading())return
 let t=tick(),instant=calm.matches,age=instant?6:now()-lastPlace
 if(mode==='opening'&&(instant||t>=.64)){enter();return}
 let moving=mode==='opening'||age<1.3
 frame(C.getContext('2d'),()=>{
  if(mode!=='inside'){opening(v,mode==='opening'?E(t/.64):0,angle);return}
  let n=places.length,a=places.slice(),fly=-1,lift=0
  if(drag?.point){
   fly=drag.index;a[fly]=drag.point;lift=instant?0:10
  }else if(age<.38&&n){fly=n-1;lift=(1-E(age/.38))*28}
  let q=(n-(1-E(age/1.15)))/v[3].length
  floorScene(v,a,.88*clamp(q),done()?E((age-.2)/.82):0,fly,lift)
  flare=flare.filter(r=>now()-r.at<tail(r.s))
  for(let r of flare)rings(r.x,r.y,now()-r.at,r.s,instant)
  if(flare.length&&!instant)moving=true
 })
 if(!tray.hidden){
  let age=instant?1:now()-previous
  frame($('#unpack canvas').getContext('2d'),()=>boxArt(v[3][places.length],v[4],age),104,96)
  moving=moving||age<.54
 }
 if(moving)raf=requestAnimationFrame(draw)
}
function knock(x=200,y=232){
 if(mode!=='inside'||away||job||G.reading())return
 let s=quiet()
 if(!muted)audio(knockWave(s,x,y))
 flare=flare.slice(-2);flare.push({x,y,s,at:now()})
 if(!knocks++)previous=now()
 let msg=L(!s?'knock. a long echo bounces from wall to wall.':s>.75?'knock. a soft little echo.':'knock. the echo is getting shorter.')
 let count=places.length,room=v
 try{
  msg+=' '+tail(s).toLocaleString(es?'es-MX':'en-US',{style:'unit',unit:'second',unitDisplay:'long',maximumFractionDigits:2})+'.'
 }catch{}
 set('#echo','');requestAnimationFrame(()=>{
  if(mode==='inside'&&v===room&&places.length===count)set('#echo',msg)
 })
 if(done())spoken=''
 else spoken=knocks===1?'there. there. there.':knocks===2?'i keep a spare knock.':knocks===3?'i get the sun all the way over here.':knocks===4?'one of my boards knows a song.':quiet()>.57?'i’m down to one echo. echo.':'there. there. there.'
 ui();draw()
 if(calm.matches)setTimeout(draw,1000*tail(s)+20)
}
const spot=([x,y])=>(y<338?0:y<392?3:6)+(x<135?0:x<265?1:2)
function ui(){
 let n=places.length,inside=mode==='inside',end=lit(),returned=!!v[6].length
 let who=L('for {to} · from {from}',{to:iso(v[0]),from:iso(v[1])})
 set('h1',returned?L('{to} put everything away.',{to:iso(v[0])}):who)
 set('#make',L(trial?'edit box':'pack your box'))
 $('#key').hidden=inside;$('#key').disabled=mode==='opening'
 $('#knock').hidden=!inside
 tray.hidden=!inside||!knocks||end
 $('#visit').hidden=!end||example||trial||returned
 $('#move').hidden=!n||returned
 $('#sample').hidden=!end||!example||trial
 $('#restore').hidden=!trial
 let note=$('#note');note.hidden=!end||!v[5]
 note.textContent=note.hidden?'':v[5]
 if(!note.hidden)note.setAttribute('aria-label',v[5]+'. '+L('read the note in large letters'))
 let alt=[doors[v[2]],L('a brass key in the lock.'),who],hint='',say=''
 if(!inside){
  say=L(returned?'hello again.':spoken||['oh. hello.','the third stair creaks. it means it nicely.','i can see the elevator from here.','i let the breeze in.','i’m keeping the sticker.'][v[2]])
  hint=L('a quarter turn to the right.')
 }else{
  alt=[L(end?(v[5]?'the light is on. a note by the switch.':'the light is on.'):n?'the light in the window fades.':'late sun through a tall window. bare floorboards.')]
  for(let j=0;j<n;j++)alt.push(describe(j))
  say=L(end?'it sounds like somebody lives here.':!knocks?'i’ve been practicing. knock anywhere.':spoken)
  if(end&&!returned&&spoken)hint=L(spoken)
  if(!tray.hidden){
   let thing=item(v,n)
   set('#unpack span',thing);tray.setAttribute('aria-label',L('put down {thing}',{thing:iso(thing)}))
   hint=L('drag from the box or tap it to pick a spot.')
   if(v[3][n]<2)hint=L(v[3][n]?'salt, so life tastes like something.':'bread, so nobody here goes hungry.')+' '+hint
  }
 }
 C.setAttribute('aria-label',alt.join('\n'));set('#say',say);set('#hint',hint)
}
function describe(i){return L('{thing} · {spot}',{thing:iso(item(v,i)),spot:spots[spot(places[i])]})}
function enter(){
 mode='inside';places=v[6].map(a=>a.slice());lastPlace=-10
 ui();draw();$('#knock').focus()
}
function turn(){
 if(mode!=='door'||away||G.reading())return
 audio(clickWave(true));angle=1;mode='opening';startTime=now();ui();draw()
}
function settle(i,point){
 let k=v[3][i],j=spot(point)
 if(k===5)return point
 let best=point,low=Infinity
 function tryAt(p){
  let [x,y]=p,cost=hypot(x-point[0],y-point[1])
  if(spot(p)!==j)return
  places.forEach(([u,z],r)=>{
   let h=v[3][r]
   if(r===i||h===5)return
   let dx=min(x+widths[k],u+widths[h])-max(x-widths[k],u-widths[h])
   let dy=min(y,z)-max(y-heights[k],z-heights[h])
   if(dx>0&&dy>0)cost+=500*(dx*dy/(2*min(widths[k]*heights[k],widths[h]*heights[h])))**2
  })
  if(cost<low){low=cost;best=p}
 }
 tryAt(point)
 if(low>0)for(let x of [point[0],0,134,135,264,265,400])
  for(let y of [point[1],291,337,338,391,392,444])tryAt(bound(k,x,y))
 return best
}
function place(i,point){
 if(v[6].length||i>places.length||i>=v[3].length)return
 let fresh=i===places.length
 clear();places[i]=settle(i,point);drag=null
 if(fresh)lastPlace=previous=now()
 if(fresh)spoken='knock again. hear the difference?'
 audio(clickWave(false));ui();draw()
 set('#echo',describe(i)+(done()&&v[5]?' · '+v[5]:''))
 if(done()&&fresh)$('#knock').focus()
}
$('#key').onclick=turn
$('#knock').onclick=()=>knock()
$('#sound').onclick=()=>{
 muted=!muted;G.loud(!muted);speaker()
 if(muted)hush();else audio(clickWave(true))
}
$('#note').onclick=()=>{
 G.bigger(v[5])
 $('#bigger').setAttribute('aria-label',L('in large letters'))
 set('#bigger button',L('close'));$('#bigger').onclose=draw
}

// The key turns about its pin. A short drag can be continued with another thumb.
function roomPoint(e){
 let a=C.getBoundingClientRect()
 return [(e.clientX-a.left)*400/a.width,(e.clientY-a.top)*460/a.height]
}
function touch(e){
 if(drag||!e.isPrimary||e.button!==0||away||G.reading()||mode==='opening')return
 let [x,y]=roomPoint(e),key=mode==='door',index=-1,fromBox=e.currentTarget===tray
 if(fromBox)index=places.length
 else if(key){
  if(hypot(x-207,y-276)>132)return
 }else if(!v[6].length){
  let best=Infinity
  places.forEach(([u,z],j)=>{
   let k=v[3][j],dx=abs(x-u),dy=k===5?abs(y-z):abs(y-z+heights[k]/2)
   if(dx<=widths[k]+9&&dy<heights[k]/2+11){
    let score=dx+dy+(k===5?110:0)
    if(score<best){index=j;best=score}
   }
  })
 }
 skipClick=false
 let el=e.currentTarget
 drag={key,index,el,id:e.pointerId,x,y,fromBox,theta:Math.atan2(x-207,276-y),start:angle}
 try{el.setPointerCapture(e.pointerId)}catch{}
}
function track(e){
 let d=drag
 if(!d||e.pointerId!==d.id)return
 let [x,y]=roomPoint(e)
 if(!d.moved&&hypot(x-d.x,y-d.y)*C.getBoundingClientRect().width/400<9)return
 d.moved=true
 if(d.key){
  if(hypot(x-207,y-276)<20)return
  let delta=Math.atan2(x-207,276-y)-d.theta
  let u=clamp(d.start+Math.atan2(sin(delta),cos(delta))/(PI/2))
  angle=u-.065*Math.exp(-((u-.71)**2)/.004)
  angle=clamp(angle)
 }else if(d.index>=0){
  let k=v[3][d.index],old=places[d.index]
  d.point=old?bound(k,old[0]+x-d.x,old[1]+y-d.y):bound(k,x,y+(k===5?0:heights[k]*.42))
 }
 draw()
}
// After a drag some webviews omit the next click. Give a real click priority
// so its release cannot also select a spot in the newly opened dialog.
let skipClick=false,pending
addEventListener('pointerdown',()=>clearTimeout(pending),true)
function release(e){
 if(!drag||e.pointerId!==drag.id)return
 let [rx,ry]=roomPoint(e)
 if(drag.key&&(rx<0||rx>400||ry<0||ry>460))return cancel(e)
 track(e)
 let d=drag;drag=null
 if(d.key){
  if(angle>=.935)turn()
  else{spoken='the key sticks a little.';ui();draw()}
 }else if(d.point){
  skipClick=d.fromBox
  let [x,y]=roomPoint(e)
  if(x>=-18&&x<=418&&y>=-18&&y<=478)place(d.index,d.point)
  else draw()
 }else if(!d.moved&&d.fromBox){
  pending=setTimeout(()=>{
   if(!away&&!tray.hidden&&!G.reading()&&places.length===d.index)showPositions(d.index)
  },390)
 }else if(!d.moved){
  if(lit()&&v[5]&&d.x>=194&&d.x<=356&&d.y>=110&&d.y<=200)$('#note').click()
  else knock(d.x,d.y)
 }
}
function cancel(e){
 if(!drag||e&&e.pointerId!==drag.id)return
 if(drag.key)angle=drag.start
 drag=null;draw()
}
for(let elem of [tray,C]){
 elem.onpointerdown=touch
 elem.onlostpointercapture=cancel
}
addEventListener('pointermove',track)
addEventListener('pointerup',release)
addEventListener('pointercancel',cancel)
addEventListener('blur',()=>{clearTimeout(pending);cancel()})
function showPositions(i){
 let d=$('#options');d.replaceChildren()
 d.className=i==null?'':'grid'
 set('#where',i==null?L('move things'):L(i===places.length?'put down {thing}':'move {thing}',{thing:iso(item(v,i))}))
 let list=i==null?places.map((_,j)=>describe(j)):spots
 list.forEach((s,j)=>{
  let b=el('button');b.textContent=s;d.append(b)
  if(i==null)b.onclick=()=>showPositions(j)
  else{
   let here=places[i]&&j===spot(places[i])
   if(v[3][i]!==5&&places.some((xy,k)=>k!==i&&v[3][k]!==5&&spot(xy)===j))b.disabled=true
   if(here){b.className='here';b.setAttribute('aria-current','true')}
   b.onclick=()=>{
    A.close();place(i,bound(v[3][i],[73,200,327][j%3],[302,362,428][floor(j/3)]))
   }
  }
 })
 if(!A.open)A.showModal()
 d.querySelector('button:not(:disabled)')?.focus();A.scrollTop=0
}
tray.onclick=e=>{clearTimeout(pending);if(!tray.hidden&&!A.open&&(!e.detail||!skipClick))showPositions(places.length)}
$('#move').onclick=()=>showPositions(null)
$('#back').onclick=()=>A.close()
G.fit(A);A.onclose=draw

// The desk owns a separate draft. Neither preview nor a film mutates a received box.
const fields=['#to','#from','#own','#line'].map($),foot=$('footer'),own=$('#own')
let picked=[],which=0,icons=[]
if(es){
 for(let e of document.querySelectorAll('button:not(#unpack),span,legend,h1,h2'))e.textContent=L(e.textContent)
 box.setAttribute('aria-label',L('copy link'))
 new MutationObserver(()=>{
  for(let e of [info,...info.querySelectorAll('button')])for(let t of e.childNodes)
   if(t.nodeType===3&&dict.has(t.data))t.data=L(t.data)
  if(!box.hidden)box.setAttribute("aria-label",L("the link. use copy, or press and hold"))
 }).observe(info,{childList:true,subtree:true})
}
fields[0].placeholder=L('jo');fields[1].placeholder=L('sam')
own.placeholder=L('a tin of rainy sundays');fields[3].placeholder=sample[5]
function clear(){
 info.replaceChildren();box.hidden=true;box.value='';file=null
 F.textContent=L('as a video');set('#error','')
 for(let x of D.querySelectorAll('[aria-describedby="error"]')){
  x.removeAttribute('aria-describedby');x.removeAttribute('aria-invalid')
 }
 if($('#error').nextElementSibling!==$('#try'))$('#try').before($('#error'))
}
function send(value){
 if(valid(value))G.send(location.origin+'/es/newhome/you/#'+G.write(value),{info,box})
 else info.textContent=L('a little shorter for the link, please.')
}
$('#visit').onclick=()=>send([...v.slice(0,6),places])
function choices(){
 for(let {k,i,b} of icons){
  let n=k?picked.indexOf(i)+1:+(i===which)
  b.setAttribute('aria-pressed',String(!!n));b.dataset.n=k?String(n):'✓'
 }
 own.disabled=picked.length===5&&!picked.includes(16)
 set('#count',L('{n} of 5',{n:picked.length}))
}
function tooMany(){
 set('#count',L('five fit. tap one to take it out.'))
 $('#count').scrollIntoView({block:'nearest'})
}
function mini(){
 for(let {k,i,pic} of icons){
  let g=pic.getContext('2d')
  if(!k)frame(g,()=>door(['','',i],0,true))
  else frame(g,()=>{
   rect('#f1e3c7',0,0,120,96)
   at(60,i===5?48:83,min(55/widths[i],74/heights[i],1.55))
   object(i,i===16?'…':'',false);pop()
  },120,96)
 }
}
for(let k of [0,1])(k?things:doors).forEach((s,i)=>{
 let b=el('button'),pic=el('canvas')
 pic.width=k?240:200;pic.height=k?192:230;pic.setAttribute('aria-hidden','true')
 b.append(pic,s);$(k?'#things':'#doors').append(b);icons.push({k,i,b,pic})
 b.onclick=()=>{
  clear()
  if(!k)which=i
  else if(picked.includes(i)){picked=picked.filter(x=>x!==i);if(i===16)own.value=''}
  else if(picked.length===5)return tooMany()
  else{picked.push(i);if(i===16)own.focus()}
  choices()
 }
})
own.oninput=()=>{
 if(!clean(own.value))picked=picked.filter(x=>x!==16)
 else if(!picked.includes(16)){
  if(picked.length>=5)return tooMany()
  picked.push(16)
 }
 choices()
}
function draft(){
 let data=fields.map(x=>clean(x.value))
 function bad(x,s){
  let err=$('#error'),target=x.closest('#things')||x
  target.before(err)
  x.setAttribute('aria-describedby','error')
  x.setAttribute('aria-invalid','true')
  err.textContent=s
  x.focus();x.scrollIntoView({block:'center'})
 }
 if(!picked.length)return bad($('#things button'),L('put something in the box first.'))
 for(let i=0;i<4;i++){
  let n=[14,14,24,60][i]
  if(i===2&&!picked.includes(16)||i===3&&!data[i])continue
  if(!data[i])return bad(fields[i],L(i===2?'what’s in the paper?':'a name, please.'))
  if(!good(data[i],n))return bad(fields[i],L('up to {n} letters here, please.',{n}))
 }
 let value=[data[0],data[1],which,picked.slice(),picked.includes(16)?data[2]:'',data[3],[]]
 if(valid(value)&&G.write([...value.slice(0,6),picked.map(()=>[200,377])]).length<=4096)return value
 set('#error',L('a little shorter for the link, please.'))
}
G.fit(D)
D.oninput=clear
function edit(){
 if(job)return
 cancel();hush();clear();D.append(foot);choices();D.showModal();D.scrollTop=0
}
$('#make').onclick=$('#sample').onclick=edit
$('#close').onclick=()=>{job?.abort();D.close()}
D.oncancel=()=>job?.abort()
D.onclose=()=>{
 job?.abort()
 if(!D.open){$('section').append(foot);clear();draw()}
}
$('#send').onclick=()=>{let value=draft();if(value)send(value)}
$('#try').onclick=()=>{
 let value=draft();if(!value)return
 if(!trial)original={v,places,example,angle,mode,knocks,spoken,broken:!!$('#bad').textContent}
 D.close();reset(value,true,false);window.scrollTo(0,0);$('#key').focus({preventScroll:true})
}
$('#restore').onclick=()=>{
 if(!original)return
 let old=original;original=null
 reset(old.v,false,old.example,old.broken)
 ;({places,angle,mode,knocks,spoken}=old)
 previous=-10
 if(mode==='opening')enter()
 else{ui();draw()}
 $('h1').focus()
}
function reset(data,preview,isExample,broken=false){
 clearTimeout(pending);set('#echo','');hush();v=data;places=[];trial=preview;example=isExample
 angle=knocks=0;drag=spoken=null;mode='door';flare=[];lastPlace=-10;clear()
 set('#bad',broken?L("part of this link is missing. here's one anyway."):'')
 ui();draw()
}
let current,original
function load(){
 original=null
 current=location.href;job?.abort()
 document.querySelectorAll('dialog[open]').forEach(d=>d.close())
 let a,broken=false
 if(location.hash||location.pathname.includes('/you'))try{
  a=G.read();if(!valid(a))throw 0
 }catch{broken=true;a=null}
 reset(a||sample,false,!a,broken)
}
function navigate(){if(current!==location.href)load()}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
G.nap(()=>{away=true;clearTimeout(pending);cancel();hush();cancelAnimationFrame(raf)},gap=>{
 if(mode==='opening')startTime+=gap
 if(knocks)previous+=gap
 lastPlace+=gap;flare=[]
 away=false;navigate();draw()
})
calm.onchange=()=>{flare=[];draw()}

// A fixed sitting for the film. Make room for tall pieces at the back.
const land=(i,n)=>n===1?8:5.22+5*i/(n-1)
function layout(v){
 let spots=[[72,324],[335,332],[194,345],[119,424],[274,432]],out=[],a=v[3]
 a.map((k,i)=>i).sort((i,j)=>heights[a[j]]-heights[a[i]]).forEach(i=>{
  let k=a[i],id=k===5?-1:k===4?1:k===3?0:k===8?2:-1
  let p=k===5?[201,385]:spots.splice(max(0,spots.findIndex(x=>x[0]===[72,335,194][id])),1)[0]
  out[i]=bound(k,...p)
 })
 if(a.length===1)out[0]=[200,377]
 return out
}
function filmFrame(g,t,v){
 let a=v[3],n=a.length,list=layout(v),m=list.filter((_,i)=>t>=land(i,n)).length
 frame(g,()=>{
  rect(paper,0,0,400,500)
  at();c.beginPath();c.rect(0,0,400,460);c.clip()
  if(t<2.12){
   let u=E((t-.35)/1.1)
   opening(v,E((t-1.45)/.67),u-.054*exp(-((u-.68)**2)/.004))
  }else{
   let i=m-1,last=m?land(i,n):0,z=m?E((t-last)/.56):0
   floorScene(v,list.slice(0,m),.88*clamp((m-1+z)/n),m===n?E((t-last-.38)/.93):0,z===1?-1:i,(1-z)*148)
   rings(192,237,t-2.41,0)
   if(n>1)rings(138,285,t-7.24,soft(a,Math.ceil((n-1)*.4)))
   rings(205,295,t-11.86,soft(a,n))
  }
  pop();rect(paper,0,460,400,40)
  let caption=t<2.12?L('for {to} · from {from}',{to:iso(v[0]),from:iso(v[1])}):t<10.8?L('a house-warming'):L('{to}’s place',{to:iso(v[0])})
  txt(caption,200,489,25,ink,368,600)
 },400,500)
}
function trackSound(v){
 let b=new AudioBuffer({sampleRate:48000,length:48000*14,numberOfChannels:1}),a=b.getChannelData(0),n=v[3].length
 function mix(t,s,g=1){
  for(let j=0,k=round(t*48000);j<s.length;j++,k+=2){
   a[k]+=s[j]*g;a[k+1]+=((s[j+1]||0)+s[j])*g*.5
  }
 }
 mix(1.42,clickWave(true));mix(2.41,knockWave(0,192,237))
 for(let i=0;i<n;i++)mix(land(i,n)+.49,clickWave(false),.57)
 if(n>1)mix(7.24,knockWave(soft(v[3],Math.ceil((n-1)*.4)),138,285))
 mix(land(n-1,n)+.93,clickWave(true),.46)
 mix(11.86,knockWave(soft(v[3],n),205,295))
 return b
}
const spec={width:864,height:1080,fps:30,bitrate:4500000}
let movie
import('/weightless/movie.js').then(async m=>{
 movie=(await m.canFilm({...spec,sound:{sampleRate:48000,numberOfChannels:1}})).ok?m:false
}).catch(()=>{movie=false})
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 let a=el('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
F.onclick=async()=>{
 if(job){job.abort();return}
 if(file)return share(file)
 let value=draft();if(!value)return
 if(movie===undefined){info.textContent=L('one moment, then try again.');return}
 clear();hush();cancelAnimationFrame(raf)
 let token=job=new AbortController(),controls=D.querySelectorAll('button:not(#close):not(#film),input,textarea')
 let onProgress=p=>{if(!token.signal.aborted)F.textContent=L('cancel · {n}%',{n:round(100*p)})}
 controls.forEach(x=>x.disabled=true);onProgress(0)
 try{
  if(!movie)throw 0
  let out=await movie.film({...spec,sound:trackSound(value),signal:token.signal,seconds:14,onProgress,draw:(g,t)=>filmFrame(g,t,value)})
  if(!token.signal.aborted)file=new File([out.blob],'a-house-warming.mp4',{type:'video/mp4'})
 }catch{if(!token.signal.aborted)info.textContent=L('no video this time. try the link.')}
 finally{
  job=null;controls.forEach(x=>x.disabled=false);choices();F.textContent=L(file?'send or save':'as a video');draw()
 }
}
mini();load()
Promise.all([500,600,700].map(w=>document.fonts?.load(w+' 22px Jost'))).then(()=>{mini();draw()},()=>{})
window.NEWHOME={seconds:14,draw:(ctx,t)=>{
 if(ctx.canvas.width>ctx.canvas.height)frame(ctx,poster,800,420)
 else filmFrame(ctx,t,v)
}}
})()
