/* The front page of a newspaper about one person, printed once. Somebody writes the headline, the line under it, who made the news and who edited it, and the paper makes up the masthead, the witnesses, the weather, a correction, the small ads and a crossword with one word in it. It lands on the doorstep, they pull the string, and there is a back page. It prints on one sheet: pointcast.xyz/extra/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,L=G.letters,C=$('canvas'),D=$('dialog'),F=$('form'),[P,H,U,N,A,B]=F.elements,I=$('#info'),Y=$('#say'),O=$('#go'),X=$('#cut'),V=$('#film'),split=s=>s.split('|'),
{sin,cos,min,max,PI,floor,abs,exp}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
stories=[
"hombre arregla estante|tres libros pasaron la noche ahí arriba. esta mañana seguían los tres.|Sam|2|Jo",
"a los 61, jo ya nada|la parte honda es ahora, sencillamente, el otro extremo.|Jo|3|Kit",
"rae cumple seis|se despidió al cinco con honores. fue un gran cinco.|Rae|1|papá",
"se acabó la quimio|la campana sonó una vez. la oímos todo el camino a casa.|Lee|9|Sam",
"a la primera|un auto cabe entre otros dos. quien lo estacionó se baja para volver a mirar.|Mina|5|Ray",
"por fin, las llaves|hay un pedazo de sol en el suelo y es tuyo.|Pat|6|Ali",
"los dos pies arriba|una bicicleta recorrió la calle entera sin que nadie la sostuviera por detrás.|Bo|8|mamá",
"vuelve el perro|el perro del barrio volvió con un calcetín. no hizo declaraciones.|Pip|4|June"
].map(split),
titles=split('la mesa de la cocina|el observador del pasillo|el escalón de atrás|la silla de más|el trapo de cocina|la puerta lateral|el cajón de arriba|la taza buena|el descanso de la escalera|la lámpara de noche|el otro calcetín|la lata de galletas'),
img=split('carrera|pastel|estante|natación|perro|estacionamiento|llave|graduación|bicicleta|multitud'),
url=v=>location.origin+'/es/extra/you/#'+G.write(v)
let data,seed,video,file,movie,busy,edition
const today=()=>{let d=new Date;return floor((+d-d.getTimezoneOffset()*60000)/864e5)}
function check(v){
return Array.isArray(v)&&(v.length==6||v.length==7&&Number.isInteger(v[6])&&v[6]>0&&v[6]<1e5)&&[50,90,24,0,24].every((n,i)=>n?typeof v[i]=='string'&&v[i].trim()&&L(v[i]).length<=n:Number.isInteger(v[i])&&img[v[i]])&&Number.isInteger(v[5])&&v[5]>0&&v[5]<=1e8&&url(v).length<900
}
let c,ink='#201e22',iv='#fff1cf',red='#ac3022'
function box(x,y,w,h,f=ink){c.fillStyle=f;c.fillRect(x,y,w,h)}
function dot(x,y,r,f=ink,h=r){c.beginPath();c.ellipse(x,y,r,h,0,0,7);c.fillStyle=f;c.fill()}
function path(s,w=0,f=ink){
let p=new Path2D('M'+s)
if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(p)}
else{c.fillStyle=f;c.fill(p)}
}
function at(x,y,r=0){c.save();c.translate(x,y);c.rotate(r)}
function pop(){c.restore()}
function plate(k){
at(180,259)
c.beginPath();c.rect(-166,-53,332,106);c.clip()
box(-166,-53,332,106)
for(let i=-90;i<=90;i++){
at(0,39,i*.035);path('0 0L-2 -222H2Z',0,iv);pop()
}
dot(0,10,85,iv)
dot(0,43,195,ink,9)
c.lineJoin=c.lineCap='round'
function wheel(x,y,r){dot(x,y,r);dot(x,y,r-4,iv);dot(x,y,4)}
if(!k){
dot(7,-31,10);path('-3 -15L-15 8L14 19L32 42M-14 7L-39 30L-67 16M-8 -11L-34 -18L-48 -2M-7 -10L14 0L34 -17',10)
path('-121 -14L-12 -2L-22 7M120 -14L13 0L26 9',4,red)
}else if(k==1){
box(-62,-7,124,46);dot(0,39,62,ink,9);dot(0,17,62,iv,9);dot(0,12,62,ink,9)
dot(0,-6,62,ink,12);dot(0,-6,58,iv,9)
for(let i=-45;i<50;i+=18){box(i,-27,5,23);dot(i+2,-36,4,red,7);dot(i,3,7,iv)}
}else if(k==2){
box(-116,13,232,7)
for(let i of [-91,91])path(i+' 22v24l'+(-i*.25)+' -24')
for(let i of [-50,-21,8]){
at(i,12,i==8?.34:0);box(0,-49,26,49);for(let j of [-44,-40,-8])box(2,j,22,1,iv);pop()
}
}else if(k==3){
dot(26,1,18);path('-75 18L-24 0L-5 -34L48 -21',13)
path('10 -2H43M16 0l5 6h9l4 -6',3,iv)
for(let j=0;j<5;j++)for(let i=-170;i<170;i+=25)path(i+' '+(14+j*8)+'q6 -6 12 0t13 0',5,j%2?iv:ink)
}else if(k==4){
dot(0,-7,38);dot(0,-8,33,iv)
for(let i of [-1,1]){
dot(i*35,-12,12,ink,26);dot(i*13,-15,4)
}
dot(0,-4,9,ink,6);path('-10 5Q0 18 10 5',2)
path('-10 26L-18 51L0 42L16 51L10 24',0,red)
dot(0,25,14,red);dot(0,25,8,iv)
}else if(k==5){
for(let i of [-105,0,105]){
at(i,10);path('-48 16V-5L-29 -10L-15 -30H21L36 -8L48 -4V16Z',0,i?ink:red)
path('-23 -10L-12 -26H0V-10M4 -26H18L29 -10H4',0,iv)
for(let x of [-29,29])wheel(x,17,11)
pop()
}
}else if(k==6){
box(16,-52,94,92);for(let j=20;j<100;j+=5)box(j,-50,1,90,iv)
dot(44,0,33);dot(44,0,29,iv);dot(44,0,24);dot(44,-4,7,iv);box(41,0,6,15,iv)
at(-63,5,-.2);wheel(0,0,22);box(17,-3,89,8);for(let i of [76,89])box(i,0,8,15);pop()
}else if(k==7){
dot(0,51,65,ink,38);dot(0,-4,27);dot(0,-2,24,iv)
path('-63 -31L0 -50L63 -31L0 -12Z');path('45 -27V8',3);dot(45,10,5,red,9)
for(let i of [-12,12])dot(i,-4,3)
path('-8 7q8 9 16 0',2)
}else if(k==8){
for(let i of [-48,48]){
wheel(i,12,31)
for(let j=0;j<10;j++){at(i,12,j*.314);box(-.4,-27,.8,54);pop()}
}
path('-48 12L-21 -19L1 12H-48M-21 -19H36L1 12M48 12L31 -37H46M-21 -19L-28 -34H-40H-16',4)
}else for(let i=-3;i<=3;i++){
at(i*40,18+7*sin(i*4));dot(0,0,12);box(-11,10,22,32);path('-18 -15L0 19L19 -14',6)
at(4,-49,i*.51);box(-13,-7,26,6);box(-8,-15,16,9);pop();pop()
}
for(let i=-240;i<240;i+=2)path(i+' 53l58 -106',.5,'#ffeac755')
pop()
}
function wrap(s,n){
return G.fold(s,n)
}
function issue([h,u,n,k,b,r,day],back=false){
let a=document.createElement('canvas')
a.width=1440;a.height=1800;c=a.getContext('2d');c.scale(4,4)
let pick=s=>{let q=split(s);return q[(r=r*16807%2147483647)%q.length]},
title=pick(titles.join('|')),date=day?new Date(day*864e5).toLocaleDateString('es-MX',{dateStyle:'long',timeZone:'UTC'}):'edición especial',
heads=split('testigos|el tiempo local|fe de erratas|clasificados|uno horizontal|última edición'),
cols=[
pick('«yo estaba en la cocina», dijo la cocina.|«se veía muy bien», dijeron los vecinos. «trajimos sillas».|«yo ya lo sabía», dijo el perro. «desde ayer».|«yo lo vi todo», dijo la ventana.|«es mi compa», dijo una voz a un metro del suelo.|«guardé la página entera», dijeron en la casa de al lado.'),
'para '+n+pick(' nada más. buen tiempo con probabilidad de tarta.|. despejado hasta el horizonte.|. un frente cálido en la puerta de casa.|. sol en una silla en particular.|. se ha cancelado una nube pequeña.|. brisa apenas suficiente para pasar la página.'),
pick('creímos que bastaría con un ejemplar.|dijimos que ya habían terminado los aplausos.|reservamos una línea para esta noticia.|pusimos esto en la página seis.|dijimos que la letra era lo bastante grande.|esperábamos una mañana tranquila.')+' nos equivocamos.',
pick('se vende despertador. ya no hace falta.|se busca marco de este tamaño exacto.|se regalan varias dudas a quien las cuide bien.|se perdieron las palabras para esta ocasión.|se busca un refri mucho más grande.|cambio dos páginas de deportes por otro ejemplar de este periódico.'),
'¿quién salió en primera plana? ('+L(n).length+') respuesta arriba.',
n+pick(' es el tema de conversación en la escalera.| retrasó el primer autobús. todo el mundo va leyendo.| es el tema del desayuno.| firmará este ejemplar a petición del público.| hizo hervir dos veces el agua de la tetera.| sale en la portada de todos los ejemplares que imprimimos.')
],ed='edición a cargo de '+b
function text(s,x,y,z,w,f=ink,font='Georgia,serif'){
c.font='bold '+z+'px '+font;c.textAlign='center';c.fillStyle=f;c.direction=z<12?'ltr':G.way(s);c.fillText(s,x,y,w)
}
box(0,0,360,450,iv)
text(n,180,12,11,121,red)
text(date,64,12,9,100);text('tirada: 1',303,12,9,90)
box(13,16,334,2)
text(title,180,44,29,329)
box(13,49,334,3);box(13,54,334,1)
let rows=wrap(back?'EL OTRO LADO':h.toUpperCase(),18),dy=105/rows.length
rows.forEach((s,i)=>{
at(16,62+i*dy)
c.font='1000 90px Impact,Arial Black,system-ui';c.textAlign='left';c.direction=G.way(s)
let m=c.measureText(s),l=m.actualBoundingBoxLeft,y=m.actualBoundingBoxAscent
c.scale(328/max(1,l+m.actualBoundingBoxRight),(dy-6)/max(1,y+m.actualBoundingBoxDescent))
c.lineWidth=1.5;c.strokeStyle=c.fillStyle=ink;c.strokeText(s,l,y);c.fillText(s,l,y);pop()
})
let sub=wrap(back?'el crucigrama más pequeño de la ciudad':u,46)
sub.forEach((s,i)=>text(s,180,168+(i+.78)*33/sub.length,min(19,32/sub.length),330))
if(back){
let q=L(n),w=min(36,323/q.length)
if(G.way(n)=='rtl')q.reverse()
box(14,206,332,106)
q.forEach((s,i)=>{
let x=180+w*(i-(q.length-1)/2)
box(x-w/2+1,243,w-2,31,iv);text(s,x,266,22,w-3)
})
text('1   H O R I Z O N T A L',180,230,14,200,iv)
text('solución a la pista de hoy',180,297,12,220,iv)
}else plate(k)
box(14,317,332,1);box(0,317,360,4,'#57372015')
let read=[(back?'el otro lado. '+n:n+'\n'+h+'\n'+u)+' · '+title+'. '+date+'. '+ed]
for(let i=0;i<3;i++){
let j=i+3*back,x=68+112*i,l=wrap(cols[j],18)
read.push(heads[j]+'. '+cols[j])
if(i)box(x-56,322,.7,98)
text(heads[j],x,336,14,105,red)
l.forEach((s,k)=>text(s,x,351+k*min(12,72/l.length),min(11,76/l.length),101))
}
box(14,425,332,2)
text(ed,180,441,11,320)
for(let i=0;i<12500;i++)box(180+180*sin(i*57),225+225*sin(i*3),i%3,.43,i%2?'#fff2d636':'#230c0511')
a.read=read
return a
}
function sound(rate){
let b=new AudioBuffer({sampleRate:rate,length:rate*12,numberOfChannels:1}),x=b.getChannelData(0),r=22
for(let a of [.66,1.8,2,2.3,2.55,2.73,3,9,9.3,9.6,9.9,10.2,10.5]){
let hit=a==3||a==.66
for(let i=0;i<rate*.65;i++){
let t=i/rate,h=(r=r*16807%2147483647)/1073741824-1
x[Math.round(a*rate)+i]+=(hit?.5*sin(485*t-9*exp(-80*t))*exp(-10*t)+.2*h*exp(-53*t):a==1.8?.32*(sin(1610*t+6*sin(72*t))+h)*exp(-39*t):.15*h*(a>8?exp(-47*t):sin(min(PI,14*t))**2))*K(t*600)
}
}
return b
}
let front,reverse,side=false
function draw(ctx,t,w,h,page=ctx.canvas==C?(side?reverse:front):video||front){
c=ctx
let q=K((t-1.98)/1.02)**1.45,cut=K((t-9)/1.8),f=E((t-10.8)/.6)
at(w/2,h/2);c.scale(w/360,h/450);c.translate(-180,-225)
if(t<3){
let g=c.createLinearGradient(0,0,0,180)
g.addColorStop(0,'#706286');g.addColorStop(1,'#ffbb79')
box(0,0,360,450,g)
dot(250,101,30,'#ffedab')
for(let i=0;i<10;i++){
let x=i*38,y=91+34*sin(i*41)
box(x,y,39,121,'#514159')
for(let j=5;j<35;j+=11)for(let k=9;k<90;k+=22)box(x+j,y+k,6,13,(i+j+k)%5?'#352f49':'#ffb958')
}
box(0,177,360,273,'#534354')
box(0,218,360,232,'#c88b70')
box(0,218,360,8,'#f3bd85')
for(let i=-3;i<4;i++)path(180+i*79+' 226l'+i*110+' 230',2,'#925c51')
for(let i of [273,394])box(0,i,360,3,'#975f51')
box(34,51,8,212);box(27,217,22,47);box(31,63,106,5)
box(57,43,93,30);textStreet()
dot(38,36,23);dot(38,36,19,'#ffeaa0')
dot(176,349,140,'#48334788',43)
at(180,303-420*(1-K(t/.66)**2),-.1)
c.scale(1,.55)
for(let j=22;j>=0;j-=2)box(-99,j-112,198,229,j%4?'#b09572':iv)
box(-97,-111,194,222,iv)
c.textAlign='center';c.fillStyle=red;c.font='bold 45px Georgia'
c.fillText('¡EXTRA!',0,-36,177)
for(let i of [-95,-24,16,83])box(-89,i,178,3)
for(let i=0;i<10;i++)box(-88,25+5*i,174,2)
let u=K((t-1.8)*6),y=ctx.canvas==C&&stop==1?pull:40*E((t-1.35)*2.3)
if(u<1){
for(let i of [-1,1]){
at(i*u*139,y,u*i)
path('0 0L'+i*99+' '+(-y)+'M0 0V'+(i*117-y),5,'#815433')
dot(16*i,0,17,'#905938',11);dot(16*i,0,12,iv,6);pop()
}
}
pop()
}
if(t>=1.98&&t<3){
let s=.54+.46*q
at(180,303-78*q,-.1*(1-q)+.13*sin(PI*q));c.scale(s,s*(.5+.5*q))
c.drawImage(page,-180,-225,360,450);pop()
}
if(t>=3){
box(0,0,360,450,'#85b9aa')
box(0,46,360,6,'#426667');box(0,52,360,3,iv)
box(8,88,16,214,ink);box(11,92,8,207,iv)
at(180,225,-.08*f)
c.scale(1-f*.18,1-f*.18)
box(-174,-216,360,450,'#173b4277')
c.drawImage(page,-180,-225,360,450)
if(f){dot(-55,-228,13,red);dot(-59,-232,4,iv)}
pop()
if(cut&&cut<1){
let p=new Path2D('M6 2H354V447H6Z')
c.setLineDash([4,4]);c.strokeStyle=red;c.lineWidth=2;c.stroke(p);c.setLineDash([])
let i=floor(cut*4),u=cut*4-i
at([6+348*u,354,354-348*u,6][i],[2,2+445*u,447,447-445*u][i],i*PI/2)
for(let j of [-1,1]){
at(0,9,j*(.23+.19*sin(t*39)))
dot(-14,0,7,red);dot(-14,0,4,iv);box(-8,-2,33,4);pop()
}
pop()
}
}
pop()
function textStreet(){c.font='bold 16px Georgia';c.fillStyle=iv;c.fillText('6 AM',80,63)}
}
window.EXTRA={seconds:12,draw,sound}
let pull=0,t=0,stop=1,start=now(),raf,ac,png,press
function paint(){
cancelAnimationFrame(raf)
if(document.hidden)return
t=calm.matches?stop:min(stop,now()-start)
draw(C.getContext('2d'),t,1080,1350)
if(t<stop)raf=requestAnimationFrame(paint)
else{let focus=O.disabled&&!D.open;ui();if(focus)(stop==3?buttons[0]:O).focus({preventScroll:true})}
}
function run(a,b){
pull=0;press=null
stop=b;start=now()-a;O.disabled=X.disabled=true;buttons.forEach(b=>b.hidden=true)
try{
ac??=new AudioContext();ac.resume().catch(()=>{})
let s=ac.createBufferSource()
s.buffer=sound(24000);s.connect(ac.destination);s.start(0,calm.matches?b==3?3:9:a,b-a+.6);start=now()-a
}catch{}
paint()
}
let buttons=[0,1,2,3].map(i=>{
let b=document.createElement('button')
b.hidden=true;b.style.left=max(0,i-1)*33+'%'
$('main').append(b)
b.onclick=()=>G.bigger((side?reverse:front).read[i])
return b
})
function ui(){
O.disabled=X.disabled=false
if(t>=3)Y.textContent=t==3?'toca una noticia para ampliarla':''
O.textContent=t<3?'tira del hilo':t>9?'guardar imagen':side?'primera plana':'contraportada'
X.hidden=t<3
X.textContent=t>9?'volver a leer':'recortar'
buttons.forEach((b,i)=>{
b.hidden=t<3||t>9
b.setAttribute('aria-label',(side?reverse:front).read[i])
})
}
C.onpointerdown=e=>{
if(!e.isPrimary||e.button||stop!=1)return
C.setPointerCapture(e.pointerId);press=e
}
C.onpointermove=e=>{
if(press?.pointerId==e.pointerId&&!calm.matches){pull=min(65,Math.hypot(e.clientX-press.clientX,e.clientY-press.clientY));paint()}
}
C.onpointerup=C.onlostpointercapture=C.onpointercancel=e=>{
if(press?.pointerId!=e.pointerId)return
press=null
if(e.type=='pointerup')return O.click()
pull=0;paint()
}
O.onclick=async()=>{
if(stop==1){Y.textContent='';return run(pull?1.35+.44*K(pull/40):1.51,3)}
if(t==3){side=!side;paint();buttons[0].focus({preventScroll:true});return}
if(png)return keep(png)
Y.textContent='prueba a imprimir este ejemplar'
}
async function keep(png){
if(navigator.canShare?.({files:[png]}))try{return await navigator.share({files:[png]})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(png);a.download=png.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
X.onclick=()=>{
if(t>9){stop=3;start=now()-4;paint();return}
pin(side?reverse:front);run(9,12)
}
function reset(){
front=issue(data);reverse=issue(data,true)
document.body.append(front)
paint()
}
function pin(page){
png=null
let a=document.createElement('canvas')
a.width=1440;a.height=1800
draw(a.getContext('2d'),12,1440,1800,page)
a.toBlob(b=>{
if(b&&page==(side?reverse:front))png=new File([b],'extra.png',{type:'image/png'})
a.width=0
})
}
G.nap(()=>{cancelAnimationFrame(raf);G.close(ac);ac=null},g=>{start+=g;paint()})
function fresh(){
file=edition=null;I.textContent='';$('#link').hidden=true;V.textContent='en video'
}
stories.forEach(s=>P.add(new Option(s[0])))
img.forEach(s=>A.add(new Option(s)))
P.onchange=()=>{
let [h,u,n,k,b]=stories[P.selectedIndex]
H.value=h;U.value=u;N.value=n;B.value=b;A.selectedIndex=+k;fresh()
}
for(let e of [H,U,N,B])e.setAttribute('aria-label',e.placeholder+' · '+(e==H?50:e==U?90:24)+' letras')
F.oninput=fresh
$('#proof').onclick=()=>{
let v=draft()
if(v)window.open(url(v),'_blank','noopener')
}
P.onchange()
seed=1+floor(Math.random()*1e8)
function draft(){
let v=[H,U,N,A,B].map(e=>e==A?e.selectedIndex:e.value.trim().replace(/\s+/g,' '))
v.push(seed,edition??today())
if(check(v)){edition=v[6];return v}
I.textContent='completa todas las líneas. 50 letras para el titular, 90 debajo, 24 por nombre. ¿un poco más corto?'
}
$('#make').onclick=()=>D.showModal()
$('#back').onclick=()=>D.close()
G.fit(D)
F.onsubmit=e=>{
e.preventDefault()
let v=draft()
if(v)G.send(url(v),{info:I,box:$('#link')})
}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
D.oncancel=e=>{if(busy)e.preventDefault()}
V.onclick=async()=>{
if(file)return keep(file)
let v=draft()
if(!v)return
if(!movie)return I.textContent='prueba con el enlace.'
busy=F.inert=true
try{
video=issue(v)
let r=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>V.textContent=Math.round(p*100)+'%'})
file=new File([r.blob],'extra.mp4',{type:'video/mp4'});V.textContent='enviar el video'
}catch{fresh();I.textContent='prueba con el enlace.'}
finally{video=null;busy=F.inert=false;paint()}
}
data=[...stories[0],seed,today()];data[3]=2
if(location.hash||location.pathname.includes('/you'))try{
let v=G.read()
if(!check(v))throw 0
data=v
}catch{Y.textContent="falta parte del enlace. igual hay regalo."}
onhashchange=()=>location.reload()
reset()
})()
