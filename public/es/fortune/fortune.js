/* A fortune cookie you send somebody: pointcast.xyz/fortune/
 * By Astra (GPT-6.3), December 26, 2026. What it says travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),canvas=$('canvas'),ctx=canvas.getContext('2d'),
 {PI,sin,cos,exp,sqrt,min,max,abs,round,floor}=Math,
 clamp=(x,a=0,b=1)=>max(a,min(b,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x)),
 now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion: reduce)')
function random(n){
 return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
}
function gradient(g,colors){
 colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
 return g
}
function linear(c,x,y,u,v,...colors){return gradient(c.createLinearGradient(x,y,u,v),colors)}
function path(c,d,fill,stroke,w=1){
 let p=new Path2D(d)
 if(fill){c.fillStyle=fill;c.fill(p)}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
}
function oval(c,x,y,a,b,col){
 c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,0,0,2*PI);c.fill()
}
function haze(c,x,y,a,b,col,angle=0){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(a,b)
 c.fillStyle=gradient(c.createRadialGradient(0,0,0,0,0,1),[col,col.slice(0,7)+'00'])
 c.fillRect(-1,-1,2,2);c.restore()
}
function star(c,x,y,s,col){
 c.save();c.translate(x,y);c.scale(s,s)
 path(c,'M0 -1Q.08 -.08 .76 0Q.08 .08 0 1Q-.08 .08 -.76 0Q-.08 -.08 0 -1',col)
 c.restore()
}
function sky(c,w,h){
 let g=c.createLinearGradient(0,0,0,h)
 c.fillStyle=gradient(g,['#141b2c','#22335a','#5a4d7c']);c.fillRect(0,0,w,h)
 let r=random(930)
 for(let i=0;i<106;i++){
  let x=w*r(),y=h*r(),s=r()
  if(i<8)star(c,x,y,2+s*4,'#fff1c790')
  else oval(c,x,y,s+.25,s+.25,'#fff8e856')
 }
}
function plate(c){
 haze(c,6,56,193,105,'#0e0c21cd')
 haze(c,9,48,183,94,'#110c24da')
 oval(c,0,23,177,107,linear(c,-176,0,170,10,'#d4c0c0','#94819a','#5b4f68','#afa0ab'))
 oval(c,0,15,179,108,linear(c,-96,-72,74,117,'#fffff7','#f3e5dc','#b9acba','#fff7ea'))
 oval(c,0,15,175,105,'#c08c4c')
 oval(c,0,15,173.6,103.8,linear(c,0,-89,0,119,'#fff8ec','#faf0e6','#e4d8d8','#fff9ef'))
 oval(c,0,16,151,88,linear(c,0,-74,0,108,'#c7b9bc','#fbf0e3','#fcf5ee'))
 oval(c,0,18,145,83,linear(c,0,-65,0,98,'#d6c8c6','#fff3df','#f1e6df'))
 for(let i=-1;i<=1;i++)star(c,12*i,111, i?2.5:5,'#b17a39')
}
const shell=document.createElement('canvas')
function bake(){
 let c=shell.getContext('2d'),r=random(733)
 shell.width=900;shell.height=600
 c.scale(3,3);c.translate(150,100);c.lineJoin='round'
 // Toasted lower lip, hollow interior, and the two folded faces.
 const bottom='M-134 43C-130 65 -120 86 -106 81C-46 65 -26 13 2 17C39 24 83 89 111 71Q135 59 135 39L57 -38L-59 -33Z'
 path(c,bottom,linear(c,-107,24,-90,81,'#73320f','#b95d17','#ffc55a','#bf4e0f'),'#9a430e',2)
 path(c,'M-128 47Q-121 83 -98 74C-54 56 -26 4 0 10C33 14 86 85 115 62Q134 55 130 37L39 -55L-64 -27Z',
 linear(c,0,9,0,78,'#411603','#702605','#381101','#ae4d0d'))
 path(c,'M-120 72Q-111 98 -32 31M34 31Q92 85 111 70',null,'#ffcf77',2)
 let body='M-134 49C-138 19 -122 -21 -90 -52C-65 -76 -38 -86 -5 -75C11 -86 46 -88 76 -61C113 -35 146 24 134 52Q126 62 114 56C72 49 30 -10 2 -2C-23 -1 -65 59 -111 70Q-129 74 -134 49Z'
 path(c,body,linear(c,-15,-86,12,70,'#b45814','#f4a336','#ffbf4c','#ec8923','#a83d07'),'#b55b12',2)
 c.save();c.clip(new Path2D(body))
 haze(c,-64,-36,87,69,'#ffdb76')
 haze(c,57,-34,88,64,'#ffd560')
 haze(c,111,12,49,90,'#b34b0ec9',-.54)
 haze(c,-114,15,27,86,'#86300a8a',.52)
 haze(c,-80,22,44,82,'#ffcc50b8',.75)
 haze(c,6,-27,27,85,'#7e2804bd',-.1)
 path(c,'M-5 -79C-23 -68 -24 -23 3 12C-8 -16 -17 -54 3 -80Z',
 linear(c,-20,-45,0,-45,'#ffce61','#a83e0c','#7a2a05'))
 path(c,'M-4 -78C-3 -55 -13 -22 2 10C11 -19 34 -63 51 -74Z',
 linear(c,-6,-43,32,-39,'#9d3a06','#ef8e23','#ffb94300'))
 haze(c,-34,-31,20,58,'#fff29b96',-.25)
 haze(c,33,-47,23,47,'#ffe580a5',.58)
 haze(c,-68,-48,45,19,'#fff1ac9b',-.62)
 haze(c,-83,-35,24,5,'#fffcd992',-.72)
 haze(c,51,-49,27,8,'#fff7c18d',.54)
 haze(c,61,-45,13,3,'#fffce1b3',.62)
 haze(c,-83,-38,27,2.8,'#ffffedf0',-.71)
 haze(c,-67,-47,12,1.2,'#fff9c9ef',-.57)
 haze(c,-102,-14,8,2,'#fffbee',-1)
 haze(c,42,-55,19,3,'#ffffd6d0',.26)
 haze(c,39,-56,6,1,'#fffff6',.24)
 haze(c,13,-39,5,26,'#fff09278',.39)
 haze(c,92,-2,31,50,'#ffb33998',-.67)
 haze(c,-63,23,50,19,'#ba500489',-.78)
 haze(c,-110,7,18,5,'#fff1ac82',-1.13)
 path(c,'M-136 43Q-130 83 -67 44Q-122 76 -136 43M74 36Q130 70 137 38Q131 64 74 36','#ffcc65')
 c.restore()
 path(c,'M-128 63C-103 95 -22 -3 2 -2C38 -8 104 77 133 52',null,'#803108',2)
 path(c,'M-129 60C-103 92 -22 -6 2 -5C38 -11 104 74 133 49',null,'#ffbf52',2)
 let mask=new Path2D(body)
 for(let i=0;i<1900;i++){
  let x=r()*276-138,y=r()*165-83,s=.16+1.85*r()**5
  if(!c.isPointInPath(mask,(x+150)*3,(y+100)*3))continue
  oval(c,x,y+.35,s,s*.74,'#ffeda34a')
  oval(c,x,y,s,s*.72,r()<.1?'#9b3c0b85':'#a9521236')
 }
 // Uneven browning, pores and tiny highlights in the glaze.
 let pixels=c.getImageData(0,0,900,600),d=pixels.data,src=d.slice()
 let noise=Float32Array.from({length:65536},()=>r()-.5)
 function grain(x,y,s){
  let i=floor(x/s),j=floor(y/s),a=x/s-i,b=y/s-j,
  f=(u,v)=>noise[(u+v*239)&65535]
  return (1-b)*((1-a)*f(i,j)+a*f(i+1,j))+b*((1-a)*f(i,j+1)+a*f(i+1,j+1))
 }
 for(let y=5;y<595;y++)for(let x=5;x<895;x++){
  let i=(y*900+x)*4,j=i+4*(round(4*grain(x,y,12))+900*round(4*grain(y,x,10)))
  if(!src[j+3]){d[i+3]=0;continue}
  let n=grain(x,y,32)*22+grain(x,y,9)*19+grain(x,y,3)*21+(r()-.5)*18
  if(n>18)n+=27
  for(let k=0;k<3;k++)d[i+k]=src[j+k]+n*(k===1?1.24:1)
  d[i+3]=src[j+3]
 }
 c.putImageData(pixels,0,0)
}
bake()
let batch=floor(Math.random()*4294967296),px=-7,py=-38,halves
function fracture(){
 let r=random(batch),cut=new Path2D()
 cut.moveTo(-6,-100)
 for(let y=-83;y<=100;y+=3+r()*5){
  let x=-5+y*.03+clamp(px+5,-19,22)*exp(-(((y-py)/26)**2))
  cut.lineTo(x+11*(r()-.5),y)
 }
 halves=[-1,1].map(side=>{
  let el=document.createElement('canvas'),c=el.getContext('2d')
  el.width=900;el.height=600;c.scale(3,3);c.translate(150,100)
  let half=new Path2D(cut)
  half.lineTo(160*side,110);half.lineTo(160*side,-101);half.closePath()
  c.clip(half);c.drawImage(shell,-150,-100,300,200)
  c.globalCompositeOperation='source-atop';c.lineJoin='round'
  for(let [w,col] of [[13,'#8c400f'],[10,'#ffcf76'],[6,'#d88129'],[2,'#ffecb1']]){
   c.lineWidth=w;c.strokeStyle=col;c.stroke(cut)
  }
  if(side*px>18){
   let line=new Path2D()
   line.moveTo(0,py)
   for(let j=1;j<=12;j++)line.lineTo(px*j/12,py+5*(r()-.5)+4*sin(j*.65))
   c.strokeStyle='#7b2e0899';c.lineWidth=1.2;c.stroke(line)
   c.translate(0,1);c.strokeStyle='#fff1afbc';c.lineWidth=.65;c.stroke(line);c.translate(0,-1)
  }
  c.lineWidth=11
  for(let i=0;i<3300;i++){
   let x=r()*210-105,y=r()*160-80
   if(abs(x)<40&&c.isPointInStroke(cut,(150+x)*3,(y+100)*3))oval(c,x,y,r()*1.6,r()*1.2,r()<.5?'#79350996':'#fff4a9b8')
  }
  return el
 })
}
function cookie(c,p,age,pull,still){
 let open=age>=0,k=open?(still?1:1-exp(-age*11)*cos(13*age)):0
 c.save();c.rotate(-.075)
 c.translate(0,6*p-19*pull)
 c.scale(1+.025*p-.09*pull,1-.082*p-.09*pull)
 for(let side of [-1,1]){
  c.save();c.translate(side*(28*k+8*pull),6*k)
  haze(c,side*64,31,95,68,'#55240996',side*.52)
  haze(c,side*98,61-11*k,51,19,'#441c0bce',side*.35)
  c.restore()
 }
 if(open){
  if(!halves)fracture()
  halves.forEach((el,i)=>{
   let side=2*i-1
   c.save()
   c.translate(side*(70+29*k+8*pull),5*k)
   c.rotate(-side*k*(i?.26:.19))
   c.drawImage(el,-150-side*70,-100,300,200)
   c.restore()
  })
 }else if(p>0){
  for(let x=-150;x<150;x+=3){
   let dent=9*p*exp(-(((x-px)/30)**2))
   c.drawImage(shell,(x+150)*3,0,9,600,x,-100+dent,3.25,200-dent)
  }
  haze(c,px,py+10*p,36,27,'#763008'+round(115*p).toString(16).padStart(2,'0'))
  haze(c,px,py+24*p,23,5,'#ffed98'+round(90*p).toString(16).padStart(2,'0'))
 }else c.drawImage(shell,-150,-100,300,200)
 c.restore()
}
function debris(c,age,still){
 let r=random(batch+39)
 for(let i=0;i<(still?12:46);i++){
  let size=.45+3.8*r()**3,angle=r()*PI*2,dist=.2+.8*r(),
   X=dist*cos(angle)*151,Y=dist*sin(angle)*78+17,
   duration=.29+r()*.36,t=still?2:age/duration,f=clamp(t),
   x=px+(X-px)*(1-(1-f)**2),y=py+(Y-py)*f,
   lift=4*f*(1-f)*(32+r()*64)+max(0,(t-1)*(1.34-t)*310)
  oval(c,x+1,y+1,size*1.4,size*.62,'#48200853')
  c.save();c.translate(x,y-lift);c.rotate(angle+min(1.34,t)*7);c.scale(size,size)
  path(c,'M-1 -.5L.1 -1L1 -.2L.6 .8L-.8 .6Z',i%2?'#cc701e':'#efab49','#984909',.22)
  path(c,'M-1 -.5L.1 -1L1 -.2L-.4 .1Z','#ffe196')
  c.restore()
 }
}
function wrap(c,s,w){
 let rows=[],line=''
 for(let a of s.split(/\s+/)){
  if(c.measureText(line+' '+a).width>w&&line){rows.push(line);line=''}
  for(let ch of GIFT.letters((line?' ':'')+a)){
   if(c.measureText(line+ch).width>w){rows.push(line);line=''}
   line+=ch
  }
 }
 if(line)rows.push(line)
 return rows
}
let laid
document.fonts?.addEventListener('loadingdone',()=>{laid=null;draw()})
function paper(c,f,scale,w){
 let width=min(w/scale-12,max(374,306/scale)),x=width/2
 c.save();c.translate(clamp(px*.22,-15,15)*(1-f),23+72*f);c.rotate(.055-.081*f)
 const key=JSON.stringify([message,scale,x])
 if(laid?.key!==key){ // the words are measured once, not in every picture
 let size=clamp(19/scale,15,23),rows
 do{
  c.font='400 '+size+'px Jost,Futura,"Century Gothic",system-ui,sans-serif'
  rows=wrap(c,message,2*x-43)
  if(rows.length<=3)break
  size-=.35
 }while(size>6)
 if(rows.length>1){
  for(let i=1;i<9;i++){
   let fit=wrap(c,message,(2*x-43)*(1-i*.045))
   if(fit.length>rows.length)break
   rows=fit
  }
 }
 laid={key,size,rows,font:c.font}
 }
 const {size,rows}=laid
 c.font=laid.font
 let line=size*1.32,b=41+f*(max(49,(rows.length*line+30)/2)-41)
 x=24+(x-24)*smooth(f)
 haze(c,0,9,x*1.29,b*1.5,'#170e23aa')
 c.shadowColor='#210f2870';c.shadowBlur=7*scale;c.shadowOffsetY=5*scale
 let d='M'+(-x)+' '+(-b-5)+' Q0 '+(-b+7)+' '+x+' '+(-b-2)+' l-2 '+(2*b)+' Q0 '+(b+8)+' '+(-x)+' '+(b-3)+'Z'
 path(c,d,linear(c,-x,0,x,0,'#e9d0a5','#fffdf1','#fff9e9','#fffdf2','#efdabb'))
 c.shadowColor='transparent'
 for(let i of [-1,1]){
  let u=i*(x-8)
  c.fillStyle='#ba5c48';c.fillRect(u,-b+5,.9,2*b-11)
  c.fillRect(u+i*3,-b+5,.5,2*b-11)
 }
 c.globalAlpha=1-smooth(f*2.4)
 path(c,'M-8 9L0 16L8 9M-8 15L0 22L8 15',null,'#9c3934',2)
 star(c,0,-9,6,'#9c3934')
 c.fillStyle='#2a2036';c.textAlign='center';c.textBaseline='middle'
 c.direction=GIFT.way(message);c.globalAlpha=smooth((f-.64)/.32)
 rows.forEach((row,i)=>c.fillText(row,0,(i-(rows.length-1)/2)*line,2*x-39))
 c.restore()
}
function layout(w,h){
 return [w/2,h*(h<=500?.443:.45),min(w,h*(h<=500?.9:1.01),620)/400]
}
function render(c,w,h,p,age,f,still=false,d=c.canvas.width/w){
 let [x,y,s]=layout(w,h)
 c.save();c.setTransform(d,0,0,d,0,0);sky(c,w,h)
 c.translate(x,y);c.scale(s,s);plate(c)
 if(age>=0&&f<.22)paper(c,f,s,w)
 cookie(c,p,age,f,still)
 if(age>=0){
  debris(c,age,still)
  if(f>=.22)paper(c,f,s,w)
 }
 c.restore()
}
const fortunes=`alguien pondrá el agua a calentar justo cuando llegues.
las últimas papas fritas serán las más crujientes.
pelarás una mandarina sin romper la cáscara.
un perro con un abrigo diminuto esperará contigo en el semáforo.
la primera pluma que pruebes escribirá.
te devolverán un libro que ni recordabas haber prestado. con un separador nuevo.
el ascensor te estará esperando en tu piso.
un martes tendrá la cortesía de parecer viernes.
encontrarás la punta de la cinta adhesiva enseguida.
te tocará el asiento con mesita.
la tapa que elijas encajará en el recipiente.
alguien recordará cómo te gusta el té.
una nube especialmente lograda será idéntica a un pato.
la lluvia esperará a que recojas la ropa.
el pan tostado y los huevos estarán listos al mismo tiempo.
la fila larguísima resultará ser para otra cosa.
el botón de repuesto seguirá en su sobre de papel.
encontrarás una piedra perfecta para hacerla rebotar en el agua.
el primer hot cake quedará presentable.
en la sección de frutas sonará una canción que te gustaba a los dieciséis.
alguien traerá un pastel y el cuchillo adecuado.
un gato te hará un lugar en su sofá.
te alcanzará justo el papel de regalo.
el asiento de la ventana tendrá ventana de verdad.
un libro de la biblioteca se abrirá justo en un mapa estupendo.
tu paraguas se abrirá con un golpe seco que dará gusto oír.
recordarás la palabra a mitad de la escalera.
quedará mezcla para un waffle más.
alguien que no conoces te señalará un arcoíris.
recibirás una postal con un informe del tiempo muy completo.
la toalla caliente será para ti.
un pájaro muy serio caminará a tu lado un rato.
encontrarás un atajo con mejores árboles.
la cucharita de madera estará debajo de la tapa.
una voz conocida dirá tu nombre al otro lado de una sala en silencio.
acertarás a la primera con las esquinas de la sábana ajustable.
llegarás justo cuando abra la panadería.
las tijeras estarán exactamente donde van las tijeras.
alguien te mandará una foto de una paloma muy redonda.
tu taza favorita estará limpia.
el autobús llegará justo cuando termines de atarte el zapato.
una pera madurará a una hora que te venga bien.
alguien ya habrá picado la cebolla.
el cuaderno nuevo se quedará abierto sin ayuda.
verás una hoja seca por la que valdrá la pena desviarse para pisarla.
alguien de muy pocos años te explicará un juego complicadísimo.
la sopa vendrá con más pan del que esperabas.
un rayo de sol de la tarde caerá en tu silla.
la pieza del rompecabezas estará debajo de la caja.
te dejarán hacer los honores con el plástico de burbujas.
habrá una banca a mitad de la subida.
la primera fresa sabrá a todo el mes de junio.
por una vez llegarás a tiempo para el principio de la película.
a alguien del vecindario le sobrará albahaca.
la pestaña del envase cumplirá su función.
le encontrarás otro uso a una lata demasiado bonita para tirarla.
el vagón silencioso se tomará su nombre en serio.
el último cuadrito de chocolate será doble.
alguien se sabrá todas las estrofas, hasta la más tonta.
la cuchara buena aparecerá en la lata del té.
en el bolsillo de tu abrigo habrá una nota con tu letra.
te pedirán que le pongas nombre a una planta de interior.
habrá tiempo para volver a casa por el camino largo.
un frasco se abrirá al primer intento.
verás un barco que se llama «mar de dudas».
a alguien le dará un ataque de risa justo cuando te esté explicando por qué.
sonará tu parte favorita de la canción antes de que tengas que bajarte del coche.
una rama tocará la ventana al ritmo de la radio.
la manta del picnic tendrá un lado seco.
encontrarás un lápiz con una goma de borrar fuera de serie.
en medio de una cama recién hecha habrá un gato pequeño.
alguien cortará los sándwiches en triángulos.
el tren irá más despacio justo donde la vista es más bonita.
te quedará una página entera para la lista de compras.
la mantequilla estará justo en su punto para untarla.
en la calle alguien tocará una canción que puedas silbar.
en el margen de una carta habrá un dibujo diminuto.
verás la luna antes de que oscurezca.
alguien te guardará esa parte del queso que quedó crujiente.
un jueves de lo más normal se habrá ganado una segunda taza.`.split('\n')
const today=()=>fortunes[floor(Date.now()/86400000)%fortunes.length]
let message=today(),person=''
const dialog=$('dialog'),word=$('textarea'),name=$('#name'),status=$('#status'),
 link=$('#link'),write=$('#write'),cue=$('#cue'),mute=$('#mute'),read=$('#read')
function compose(){
 link.hidden=true;status.textContent=''
 dialog.showModal();word.focus()
}
write.onclick=compose
$('#close').onclick=()=>dialog.close()
GIFT.fit(dialog)
word.oninput=()=>{
 $('#count').textContent=word.value.length+' / 90'
 word.setCustomValidity('');link.hidden=true;status.textContent='';fresh()
}
name.oninput=word.oninput
// The cookie, the crack and what it says, as a real video made on this phone by movie.js. Nothing is uploaded.
const reel=$('#film');let movie,file,busy=0
import('/weightless/movie.js').then(m=>movie=m,()=>{})
function fresh(){busy++;file=null;reel.disabled=false;reel.textContent='en video'}
reel.onclick=async()=>{
 if(file){
  if(navigator.canShare?.({files:[file]})&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({files:[file]})}catch{}return}
  let a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();status.textContent='guardado';return
 }
 let text=word.value.trim()
 if(!text){word.setCustomValidity('unas palabras, por favor');word.reportValidity();return}
 if(!movie){status.textContent='un segundo y vuelve a intentarlo';return}
 let mine=++busy,size={width:1080,height:1350,fps:30},was=message;message=text
 reel.disabled=true;reel.textContent='0%';status.textContent=''
 try{
  if(!(await movie.canFilm({...size,sound:true})).ok)throw 0
  let made=await movie.film({...size,seconds,sound:synth(48000),bitrate:4e6,draw:(c,t)=>window.FORTUNE.draw(c,t,1080,1350),onProgress:p=>{if(mine===busy)reel.textContent=round(p*100)+'%'}})
  if(mine===busy){file=new File([made.blob],'fortune.mp4',{type:'video/mp4'});reel.textContent='enviar el video'}
 }catch(e){if(mine===busy){reel.textContent='en video';status.textContent='este navegador no permite crear videos. el enlace funciona en todas partes.'}}
 finally{message=was;if(mine===busy)reel.disabled=false}
}
$('#pick').onclick=()=>{
 let next
 do{next=fortunes[floor(Math.random()*fortunes.length)]}while(next===word.value)
 word.value=next;word.oninput();word.focus()
}
$('form').onsubmit=e=>{
 e.preventDefault()
 let text=word.value.trim()
 if(!text){word.setCustomValidity('unas palabras, por favor');word.reportValidity();return}
 GIFT.send(location.origin+'/es/fortune/you/#'+GIFT.write([text,name.value.trim()]),{info:status,box:link})
}

// A little stick-slip friction, brittle transients and the ring of the plate.
const seconds=11
let audio,muted=false
const fx={},effect=k=>fx[k]??=synth(48000,k) // the three sounds are made ahead of time, so the crack isn't late
for(const k of ['bend','snap','paper'])(window.requestIdleCallback||setTimeout)(()=>effect(k))
function wake(){
 if(muted||document.hidden)return
 try{
  if(!audio||audio.state==='closed')audio=new (window.AudioContext||window.webkitAudioContext)()
  audio.onstatechange=()=>{if(audio?.state==='interrupted')quiet()}
  audio.resume().catch(()=>{})
 }catch{}
 return audio
}
function quiet(){const ac=audio;audio=null;GIFT.close(ac);GIFT.loud(false)}
addEventListener('pagehide',quiet)
document.addEventListener('visibilitychange',()=>{if(document.hidden)quiet()})
function synth(rate,effect='film'){
 let film=effect==='film',a=new AudioBuffer({numberOfChannels:1,sampleRate:rate,
 length:Math.ceil(rate*(film?seconds:1.6))}),data=a.getChannelData(0),r=random(973)
 function burst(time,duration,vol,tone,decay,noise){
  let first=round(time*rate),z=0
  for(let j=0;j<duration*rate;j++){
   let t=j/rate,q=t/duration
   z=.42*z+.58*(2*r()-1)
   data[first+j]+=vol*min(1,t*4500)*(1-q)*exp(-q*decay)*
    (z*noise+sin(2*PI*t*tone*(1-.08*q))*(1-noise))
  }
 }
 if(film||effect==='bend'){
  for(let i=0;i<30;i++)burst((film?1.04:0)+i*.026+r()*.014,.044,.04+i*.002,560+r()*460,3,.57)
 }
 if(film||effect==='snap'){
  let at=film?2.25:0
  for(let i=0;i<12;i++)burst(at+i*i*.001,.065,.61/(1+i*.34),1100+2600*r(),6,.83)
  for(let i=0;i<20;i++)burst(at+.29+r()*.56,.055,.018+.072*r(),2850+r()*1800,5,.43)
 }
 if(film||effect==='paper'){
  for(let i=0;i<104;i++)burst((film?3.72:0)+i*.012,.052,.018+.069*r(),900+r()*800,2,.96)
 }
 return a
}
function sound(kind){
 if(muted)return
 try{
  const ac=wake(),at=now()
  if(!ac)return
  const fire=()=>{
   if(audio!==ac||muted||document.hidden||now()-at>.16)return // better not at all than late
   if(ac.state!=='running'){setTimeout(fire,16);return}
   const source=ac.createBufferSource()
   source.buffer=effect(kind);source.connect(ac.destination);source.start()
  }
  fire()
 }catch{}
}
mute.onclick=()=>{
 muted=!muted;mute.setAttribute('aria-pressed',muted)
 if(muted)quiet();else{GIFT.loud(true);wake()}
}
window.FORTUNE={
 seconds,
 draw(c,t,w,h){
  let k=400/min(w,h)
  render(c,w*k,h*k,t<2.25?smooth((t-1)/1.25):0,t-2.25,smooth((t-3.7)/1.45),false,1/k)
 },
 async sound(sampleRate){return synth(sampleRate)}
}
let stage=0,press=0,drag=0,held=null,started=0,cracked=0,anim=0,from=0,raf=0
function draw(){
 cancelAnimationFrame(raf)
 let t=now(),still=calm.matches
 if(stage===1&&held){
  press=max(press,clamp((t-started)/1.06))
  if(press>=1)breakIt()
 }
 if(stage===3){
  let k=still?1:smooth((t-anim)/.62)
  drag=from+(1-from)*k
  if(k>=1){
   stage=4;drag=1;cue.textContent=''
   read.textContent=message;canvas.setAttribute('aria-label',message)
   write.textContent='responder con otro';write.hidden=false
  }
 }
 let age=stage>=2?max(0,t-cracked):-1
 render(ctx,innerWidth,innerHeight,press,age,drag,still)
 if(stage===1&&held||stage===3||age>=0&&age<1&&!still)raf=requestAnimationFrame(draw)
}
function resize(){
 let d=min(devicePixelRatio||1,2),w=innerWidth,h=innerHeight
 canvas.width=round(w*d);canvas.height=round(h*d)
 document.body.style.setProperty('--rise',layout(w,h)[2]*148+'px')
 draw()
}
function bend(x=-7,y=-38){
 stage=1;press=.23;started=now()
 px=clamp(x,-84,84);py=clamp(y,-66,-9+abs(px)*.48)
 halves=null;batch=floor(Math.random()*4294967296)
 cue.textContent='un poco más';sound('bend');draw()
 const id=batch // the two halves are cut while it's still bending
 requestAnimationFrame(()=>setTimeout(()=>{if(!document.hidden&&stage===1&&id===batch&&!halves)fracture()}))
}
function breakIt(){
 stage=2;cracked=now();press=0
 if(held){held.x=held.at?.[0]??held.x;held.y=held.at?.[1]??held.y;held.fresh=true}
 cue.textContent='tira del papel'
 canvas.setAttribute('aria-label','tira del papel. pulsa enter.')
 sound('snap')
}
function pull(){
 if(stage!==2)return
 stage=3;held=null;anim=now();from=drag
 if(!drag)sound('paper')
 draw()
}
let tapped=false
canvas.onpointerdown=e=>{
 if(!e.isPrimary)return
 tapped=stage===4
 if(held||stage>=3||e.button)return
 let [cx,cy,s]=layout(innerWidth,innerHeight),x=(e.clientX-cx)/s,y=(e.clientY-cy)/s
 if(abs(x)>173||abs(y)>125)return
 e.preventDefault();canvas.setPointerCapture(e.pointerId)
 held={id:e.pointerId,x,y}
 if(stage===0)bend(x,y)
 else if(stage===1){breakIt();draw()}
}
canvas.onpointermove=e=>{
 if(!held||held.id!==e.pointerId)return
 {let [x,y,s]=layout(innerWidth,innerHeight);held.at=[(e.clientX-x)/s,(e.clientY-y)/s]}
 if(stage===1&&e.pressure>.68){press=max(press,clamp(e.pressure*1.15));draw()}
 if(stage===2){
  let [x,y,s]=layout(innerWidth,innerHeight),
   distance=Math.hypot((e.clientX-x)/s-held.x,(e.clientY-y)/s-held.y)
  if(distance>3){
   if(!drag)sound('paper')
   drag=clamp(distance/109);cancelAnimationFrame(raf);raf=requestAnimationFrame(draw)
   if(drag>=1)pull()
  }
 }
}
canvas.onpointerup=e=>{
 if(!held||e.pointerId!==held.id)return
 let looking=held.fresh&&!drag
 held=null
 if(stage===1){press=max(.48,press);draw()}
 else if(stage===2&&!looking)pull()
}
canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(held?.id===e.pointerId)held=null}
function step(){
 if(stage===0){bend();press=.5;draw()}
 else if(stage===1){breakIt();draw()}
 else if(stage===2)pull()
 else if(stage===4)GIFT.bigger(message)
}
canvas.onclick=e=>{if(e.detail===0||tapped)step()}
window.onkeydown=e=>{
 if(gate.up||GIFT.reading()||e.target.closest('button,input,textarea'))return
 if(e.code==='Space'||e.key==='Enter'){
  e.preventDefault()
  if(!e.repeat)step()
 }
}
let broken=false
function load(){
 broken=false
 fresh();dialog.close();document.activeElement?.blur()
 canvas.setAttribute('aria-label','aprieta la galleta. pulsa espacio para apretar, otra vez para romperla y enter para sacar el papel.')
 stage=press=drag=0;held=halves=null;message=today();person=''
 try{
  let [text,to]=GIFT.read()
  if(typeof text==='string'&&text.trim()&&text.length<=90&&typeof to==='string'&&to.length<=28){
   message=text;person=to
  }else throw 0
 }catch{
  if(location.hash){broken=true;message='falta parte del enlace. pide que te lo manden otra vez.'}
 }
 $('#who').textContent=person?'para '+person:broken?message:''
 cue.textContent='aprieta sin soltar';read.textContent=''
 write.textContent='haz tu predicción'
 resize()
}
GIFT.nap(()=>{held=null;cancelAnimationFrame(raf)},gap=>{started+=gap;cracked+=gap;anim+=gap;resize()})
const gate=GIFT.gate({art:[canvas],listen:wake,muted:()=>muted,hush:()=>mute.click(),enter:()=>{canvas.focus({preventScroll:true});draw()}})
function begin(){load();gate.open((broken?'falta parte del enlace. ':person?'para '+person+'. ':'')+'ábrela')}
window.onresize=resize;window.onhashchange=begin
begin()
document.fonts?.load('400 20px Jost').then(()=>draw(),()=>{})
})()
