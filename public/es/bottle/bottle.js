/* A letter in a bottle that comes in with the tide. How long it was at sea is worked out from when it was thrown, and on the back of the paper is a small log of what it passed: pointcast.xyz/bottle/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),A=$('#go'),F=$('#film'),M=$('#make'),I=$('#status'),B=$('#link'),W=$('textarea'),N=$('form input'),G=GIFT,L=G.letters,
{min,max,sin,cos,exp,floor,abs}=Math,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),calm=matchMedia('(prefers-reduced-motion:reduce)'),
lines="casi te llamo desde la tienda.|sigo durmiendo en mi lado de la cama.|qué raras las buenas noticias sin ti.|quise presumir. perdón.|todavía compro para dos.|ojalá me hubiera quedado a tomar el té.|me gustó que me criaras tú.|me acuerdo de lo que llevabas puesto.|dejé sonar demasiado el teléfono.|ojalá sepas que aún lo guardo.|extraño no hacer nada contigo.|le cuento a la gente nuestra historia.|sí había lugar. debí preguntar.|hoy te habrías reído.|ya tenía listo todo el discurso.|no me importaba volver por el camino largo.|probé a decir tu nombre en voz alta.|fui yo quien te guardó el lugar.|llegué hasta tu puerta.|creo que lo sabías.".split('|'),
log="un ferry con todas las luces encendidas|una ballena que leyó la carta|una isla en venta|la luna equivocada|dos zapatos izquierdos|una sirena de niebla ensayando|un chaparrón muy localizado|alguien de la aduana con sueño|una gaviota en su hora de comer|el revés de un arcoíris|una boya llamada dot|un banco de un solo pez|un barco lleno de naranjas|una puerta de entrada flotando|un segundo desayuno|una campana sin iglesia|una carrera entre dos sombreros|un bote salvavidas vacío para ratones|una ola de vuelta a casa|un pulpo haciendo cuentas|un pequeño malentendido|alguien que buceaba buscando sus llaves|un domingo larguísimo|un faro de puntillas|un destello verde|medio sándwich|un piano en la niebla|una zona de agua fría|un cangrejo caminando en línea recta|un trueno en voz baja|casi dos metros de cinta azul|un submarino en pantuflas|una boda en un muelle|una estrella que seguía en vela al mediodía|una milla de lluvia tibia|el otro extremo de una cuerda|una foca en un sofá|una postal rumbo al este|un puerto que aguantaba la respiración|el olor a pan tostado".split('|'),
things='concha de mar|llave|boleto de autobús|pluma|vidrio azul|banderita'.split('|'),
[O,T]=D.querySelectorAll('select')
things.forEach(x=>O.add(new Option(x)))
for(let x of ['mañana','atardecer','noche luminosa'])T.add(new Option(x))
let v,age,list
function set(a){
v=a
let t=a[4],m=max(0,floor((Date.now()-t)/60000)),n=m<60?m:m<1440?floor(m/60):floor(m/1440)
age=m?((n==1?m>59&&m<1440?'una':'un':'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce'.split(' ')[n]||n)+' '+(m<60?'minuto':m<1440?'hora':'día')+(n==1?'':'s')+' en el mar'+(m<10?'. qué rápido.':'')):'menos de un minuto en el mar'
list=Array.from({length:1+[10,60,360,1440,4320].filter(x=>m>=x).length},(_,i)=>log[(t+i*17)%40])
}
function draw(c,t,w,h,u=t,j=0,pull=0,back=false){
let [msg,name,o,k]=v,s=min(w/360,h/540),X=w/s/2,Y=h/s/2,r=431,R=()=>(r=r*16807%2147483647)/2147483647,
f='#fff6d8',b='#173448',a=['#ffd89a','#ff9265','#62ffed'][k],g=k==2,
box=(l,...x)=>{c.fillStyle=l;c.fillRect(...x)},
dot=(l,x,y,z,h=z)=>{c.beginPath();c.ellipse(x,y,z,h,0,0,7);c.fillStyle=l;c.fill()},
path=(l,d,n)=>{let p=new Path2D('M'+d);if(n){c.strokeStyle=l;c.lineWidth=n;c.stroke(p)}else{c.fillStyle=l;c.fill(p)}},
grad=(y,h,...l)=>{let p=c.createLinearGradient(0,y,0,h);l.forEach((x,i)=>p.addColorStop(i/(l.length-1),x));return p},
at=(x,y,d=0,z=1)=>{c.save();c.translate(x,y);c.rotate(d);c.scale(z,z)},pop=()=>c.restore()
at(w/2,h/2,0,s)
box(grad(-Y,-134,['#234577','#271f54','#07122c'][k],['#82b3ca','#c3596c','#172952'][k],g?'#395780':a),-X,-Y,2*X,Y)
for(let i=9;i;i--)dot(g?'#b1dcff08':'#ffb76612',70,-172,13*i)
dot(f,70,-172,16)
for(let i=0;i<110;i++)dot(g?'#fff9':'#fff2',R()*2*X-X,-140-R()*(Y-140),g?R():R()*81,R()*2)
path('#263a56','-400 -130V-180L-203 -172L-158 -178L-108 -154L-89 -155L-22 -130')
path(b,'-114 -174q7 -2 11 4q3 -4 9 -4m7 -8q5 0 7 3q4 -4 8 -3',1.4)
box(grad(-134,230,g?'#0c2641':'#24516d',g?'#056076':'#49999b',a),-X,-134,2*X,Y+134)
let q=u*1.5708,p=.5-.5*cos(q+.36*sin(q)),y=24+126*p+pull*66,
edge=x=>y+8*sin(x/43+u)+3*cos(x/12-u)+2*sin(x*.43+q)
for(let i=0;i<1700;i++){
let d=R(),x=(R()-.5)*2*X
box(abs(x-70+sin(i)*17)<12+53*d?(g?'#a8dafe44':'#ffdeb599'):(i%2?'#fff7':'#00233833'),x,-133+300*d*d+2*d*sin(i+u),1+R()*24*d,.3+1.6*d)
}
c.beginPath()
for(let x=-X;x<X+4;x+=3)c.lineTo(x,edge(x))
c.lineTo(X+4,Y);c.lineTo(-X,Y);c.closePath()
c.fillStyle=grad(25,250,g?'#254361':'#b89888',g?'#15283e':a,g?'#101930':'#aa6952');c.fill()
c.save();c.clip()
box(grad(y-12,193,g?'#51eaff55':'#30648199','#ffffff00'),-X,0,X*2,210)
for(let i=0;i<170;i++)box(g?'#72d9ff33':'#fff6cb59',68+R()*76-38,24+R()*150,R()*19,.8)
for(let i=0;i<580;i++)dot(i%2?'#34132644':'#fff5',(R()-.5)*2*X,20+R()*Y,R()*1.5,R())
pop()
for(let x=-X;x<X;x+=3){
let h=edge(x)
box(grad(h-40,h,g?'#00ffff00':'#0a446400',g?'#12fffd94':'#0f667680','#fff7'),x,h-40,3.2,40)
}
for(let i=0;i<750;i++){
let x=(R()-.5)*2*X
dot(g?'#61ffee77':'#fffbea88',x,edge(x)-R()**3*(20+28*p),R()*5,1+R()*2)
}
let z=E(t/4+.062*sin(Math.PI*t)),l=E(t-4),m=E((t-5)*1.6),d=E((t-5.48)*1.85),e=E((t-6)*2),n=K((t-6.5)/1.5),J=K(j),
x=(1-z)*(64+22*sin(q))+sin(q)*6-92*m-240*e+J*55,
H=(-118+z*(180+32*p)+6*sin(5*u))*(1-m)-100*m-j*(180+32*p)-131*sin(3.14*J),
angle=(-.31+.17*sin(q))*(1-m)+1.06*m+J*7,
size=(.045+.955*z)*(1-.94*J)
if(j<1&&e<1){
c.save();c.globalAlpha=1-e
at(x+4,H+size*29,angle,size*(1-m)*(1-J))
dot('#10222755',-17,2,89,16);pop()
at(x,H,angle,size)
if(t<5.25){
c.save();c.globalAlpha=1-E((t-5)*4)
at(85+l*42,-110*E((t-5)*4),.32*sin(l*15))
box(grad(-11,11,'#754323','#efbe73','#743623'),0,-11,32,22)
for(let i=0;i<80;i++)box('#50251f99',R()*30,R()*21-11,2,1)
dot('#c58b52',32,0,4,11);pop();pop()
}
let shape='-87 -33H24Q49 -33 53 -17L97 -14V14L53 17Q49 33 24 33H-87Q-97 31 -97 0T-87 -33Z'
path(grad(-33,33,'#084644','#7ecca7db','#16655d','#102e32'),shape)
if(t<6){
at(-20+185*d,0)
box(grad(-11,11,f,'#d6aa6e',f),-53,-11,106,22)
dot('#754630',53,0,3,11)
box('#b64a2e',-6,-11,5,22);pop()
}
path(grad(-33,33,'#fffac778','#71efbb22','#09755044','#083735d9','#8ab670'),shape)
path('#fff9','-81 -24H21Q39 -25 48 -14M62 -10L90 -8',4)
path('#09342e','-83 -31Q-91 0 -83 31M88 -14V14',5)
box(grad(-17,17,b,f,'#146964',b),91,-17,10,34)
for(let i=0;i<106;i++)dot('#ffde99ae',R()*119-84,29-R()**3*44,R()*1.5)
pop();pop()
if(!m&&!j)for(let i=0;i<95;i++){
let x=R()*164-82
dot(g?'#7fffee88':'#fff9',x,edge(x)-R()*9,R()*3,1)
}
let h=8+7*cos(u*7)
at(x,H,u,1-z)
path(f,'0 -27L2 -2L18 0L2 2L0 27L-2 2L-18 0L-2 -2')
dot(f,0,0,h/3);pop()
}else if(j>=1){
let a=E((j-1)*2)
for(let i=0;i<54;i++)dot('#fff9',55+(R()-.5)*76*a,-112-R()*34*sin(3.14*a),2-2*a)
}
if(t>=6){
at(-12*(1-e),44-181*e-44*n,1.06*(1-e)-.035,.36+.64*e)
let y=352*n
box('#22132555',-147,9,310,y+20)
box(grad(0,355,'#e2bd86',f,'#fff4d6','#eacc99'),-155,0,310,y)
c.save();c.beginPath();c.rect(-154,0,308,y);c.clip()
for(let i=0;i<650;i++)box('#98552316',R()*310-155,R()*350,4,.8)
function text(a,y,h){
c.direction=G.way(a);c.textAlign='center';c.font='400 '+h+'px Jost,system-ui';c.fillStyle=b;c.fillText(a,0,y,273)
}
text(back?'por el camino me crucé con':age,32,15)
let rows,z=22
do{
c.font='400 '+--z+'px Jost,system-ui'
rows=[]
let line='',wide=x=>c.measureText(x).width>271
for(let word of msg.split(/\s+/)){
if(line&&wide(line+' '+word)){rows.push(line);line=''}
if(line)line+=' '
for(let x of L(word)){
if(line&&wide(line+x)){rows.push(line);line=''}
line+=x
}
}
rows.push(line)
if(name)rows.push('— '+name)
}while(rows.length*z>195&&z>11)
if(back){rows=list;z=20}
rows.forEach((x,i)=>text(x,171+(i-(rows.length-1)/2)*min(z*1.21,224/rows.length),min(z,195/rows.length)))
at(0,311,-.2)
if(!o){
path('#d77753','-9 12Q-42 -21 0 -20Q42 -21 9 12Z')
for(let x=-16;x<=16;x+=4)path(f,'0 11L'+x+' -15',1)
}
if(o==1){dot('#ae682d',-17,0,12);dot(f,-17,0,6);path('#ae682d','-10 0H24V9M17 0V7',6)}
if(o==2){box('#ed9a68',-34,-14,68,28);text('bus   07',5,15)}
if(o==3){path('#64788b','-28 9Q-8 -21 31 -8Q13 14 -28 9');path(b,'-36 13L22 -6',1)}
if(o==4)path('#0386b9bb','-18 8L-6 -15L19 -4L7 12Z')
if(o==5){box(b,-13,-20,2,42);path('#bc4833','-11 -20L23 -8L-11 1')}
pop();pop()
let r1=15-10*n
box(grad(y-r1,y+r1,'#ac7646',f,'#cb9659','#784532'),-156,y-r1,312,r1*2)
dot('#603719',156,y,4,r1);dot(f,156,y,2,r1*.57)
pop()
}
pop()
}
function sound(rate,id=-1){
let b=new AudioBuffer({sampleRate:rate,length:rate*(id>0?1:12),numberOfChannels:1}),x=b.getChannelData(0),r=8,l=0,h=0
if(id<=0)for(let i=0;i<x.length;i++){
let t=i/rate,z=(r=r*16807%2147483647)/1073741824-1
l+=.15*(z-l);h+=.018*(l-h)
let p=sin(t*.785398)**2,g=t-2.7
x[i]=id>0?0:((.1+.52*p)*h+(.014+.14*p**4)*l+z*.036*p*sin(83*t)**16+
(g>0&&g<1?.018*sin(g*3.14)**2*sin(5100*g+97*sin(g*8)):0))*min(1,t*6,(12-t)*6)
}
if(id<=0)for(let i=0;i<170;i++){
let o=floor(rate*(2.1+i%3*4+1.55*abs(sin(i*73))))
for(let j=0;j<rate*.04;j++){
let t=j/rate
x[o+j]+=.018*sin(t*(2600+i*53))*exp(-114*t)
}
}
for(let [j,o] of [[1,3.74],[2,4.73],[3,6.5],[4,1.25]])if(id==j||id<0&&j<4){
for(let i=0;i<rate;i++){
let t=i/rate,a=7100*t
x[i+(id>0?0:Math.round(o*rate))]+=K(t*490)*(j==1?.09*exp(-7*t)*(sin(a)+.5*sin(a*2.61)):j==2?.32*exp(-22*t)*sin(t*(2700-5100*t)):(r=(r*16807)%2147483647,r/1073741824-1)*exp(-5*t)*(j==3?.034+.031*cos(t*55):.11))
}
}
for(let i=0;i<x.length;i++)x[i]=Math.tanh(x[i]*2.7)
return b
}
window.BOTTLE={seconds:12,draw,sound}
let ac,mute=true,music=[],ear=$('#ear')
if(window.AudioBuffer)for(let i=0;i<5;i++)setTimeout(()=>music[i]??=sound(24000,i),100+i*70)
function hush(){G.close(ac);ac=null;ear.textContent='oír el mar'}
function play(i=0){
if(mute||document.hidden)return
try{
if(!ac){
ac=new AudioContext()
ac.onstatechange=()=>{if(ac?.state=='interrupted')hush()}
ac.resume().catch(()=>{});ear.textContent='silenciar'
if(i)play()
}else if(!i&&ac.sea)return
let z=ac.createBufferSource()
z.buffer=music[i]??=sound(24000,i)
z.loop=!i;z.connect(ac.destination);z.start(0,i?0:u%12)
if(!i)ac.sea=true
}catch{}
}
ear.onclick=()=>{
mute=!!ac;G.loud(!mute)
if(mute)hush();else play()
}
let step,t,j,u=0,hand,raf,file,busy,movie,url,then=0,i=0,pull=0
const target=[0,4,5,6.5,8,9,5,4,4,4]
function ui(){
let a=['trae la marea','gira el corcho','inclínala','desenrolla','dale la vuelta','la carta','mete el corcho','tira hacia atrás','en el mar','enviar'][step]
A.textContent=a;A.disabled=step==8||!!busy
M.disabled=A.disabled
M.textContent=step<4?'escribe uno':step<6?'responde con otra':'editar'
F.hidden=step!=9
C.setAttribute('aria-label',step==4||step==5?words():a)
}
function words(){return [age,...step==4?[v[0],v[1]]:list,things[v[2]]].join('\n')}
function frame(ms){
cancelAnimationFrame(raf)
if(busy||document.hidden||G.reading())return
let dt=min(.1,K((ms-then)/1e3))
then=ms
let still=calm.matches
if(!still)u+=dt
if(!hand){
pull*=exp(-5*dt)
let goal=target[step]
if(!step){
t=still?4:min(4,t+dt*(.57+.38*sin(u*1.57)))
if(t==4){step=1;ui();if(ac)play(1)}
}else if(step==8){
let a=j
j=still?2:j+dt*.8
if(a<1&&j>=1&&ac)play(4)
if(j>=1.6){step=9;ui()}
}else t=still||step==4&&t>8||step==5?goal:t+max(-dt*3,min(dt*1.9,goal-t))
}
if(!hand&&!busy)A.disabled=step==8||step>0&&step<8&&t!=target[step]
draw(C.getContext('2d'),t,C.width,C.height,u,j,pull,step==5)
if(!still&&step!=9&&!(step==4&&t==8||step==5))raf=requestAnimationFrame(frame)
}
function paint(){frame(performance.now())}
function size(){
let d=min(devicePixelRatio,2,1600/max(innerWidth,innerHeight))
C.width=C.clientWidth*d;C.height=C.clientHeight*d;paint()
}
function act(){
if(A.disabled||busy||step==8||hand)return
if(step==9)return G.send(url,{info:I,box:B})
play([1,2,1,3,3,3,2,1][step])
if(step==3)set(v)
if(step==7){
t=4;v[4]=Date.now();set(v)
url=location.origin+'/es/bottle/you/#'+G.write(v)
}
step=step==5?4:step+1
ui();paint()
}
A.onclick=act
C.onpointerdown=e=>{
C.read=false
if(A.disabled||hand||!e.isPrimary||e.button||busy||step>=8)return
hand=[e.pointerId,e.clientX,e.clientY,t]
C.setPointerCapture(e.pointerId)
}
C.onpointermove=e=>{
if(hand?.[0]!=e.pointerId||calm.matches)return
let [,x,y,a]=hand,d=e.clientY-y,h=e.clientX-x,r=K(d/160)
if(!step){pull=r;t=min(4,a+4*r)}
if(step==1)t=4+K(Math.hypot(d,h)/94)
if(step==2)t=5+1.5*r
if(step==3)t=6.5+1.5*K(d/min(250,innerHeight*.5))
if(step==6)t=5-K(Math.hypot(d,h)/80)
if(step==7)j=-r*.28
}
C.onpointerup=e=>{
if(hand?.[0]!=e.pointerId)return
let d=Math.hypot(e.clientX-hand[1],e.clientY-hand[2]);hand=null
if((C.read=step==4||step==5))return
if(step==3&&d>10&&t<7.4&&!calm.matches)return
act()
}
C.onpointercancel=C.onlostpointercapture=e=>{
if(e.pointerId==hand?.[0]){hand=null;j=0;paint()}
}
C.onclick=e=>{
if((step==4||step==5)&&(!e.detail||C.read))G.bigger(words())
else if(!e.detail)act()
}
C.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)C.click()}}
G.nap(()=>{hand=null;if(j<0)j=0;hush();cancelAnimationFrame(raf)},()=>{then=performance.now();size()})
window.onresize=size
calm.onchange=paint
document.addEventListener('close',size,true)
G.fit(D)
M.onclick=()=>{hush();hand=null;if(j<0)j=0;if(!T.touched)T.selectedIndex=v[3]
T.onchange=()=>T.touched=true
D.showModal()}
$('#back').onclick=()=>D.close()
$('#pick').onclick=()=>{W.value=lines[++i%20]+' ';W.focus();$('form').oninput()}
$('form').oninput=()=>{
let a=L(W.value.trim()).length,b=L(N.value.trim()).length
$('form div').textContent=b>24?'nombre · '+b+' / 24':a>=140?'carta · '+a+' / 160':''
}
W.value=lines[0]+' '
$('form').onsubmit=e=>{
e.preventDefault()
let a=[W.value.trim(),N.value.trim(),O.selectedIndex,T.selectedIndex,Date.now()]
if(!a[0]||L(a[0]).length>160||L(a[1]).length>24||G.write(a).length>4095)return $('form div').textContent='hasta 160 para la carta y 24 para el nombre. ¿un poco menos?'
set(a);play(3);step=6;t=5;j=0;hand=file=null
I.textContent='';B.hidden=true;F.textContent='en video'
D.close();ui();paint()
}
let opts={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opts,sound:true})).ok)movie=m}).catch(()=>{})
F.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!movie)return I.textContent='en este teléfono, prueba con el enlace.'
busy=F.disabled=true;F.textContent='0%';hush();ui();I.textContent='';B.hidden=true
try{
let r=await movie.film({...opts,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=Math.round(100*p)+'%'})
file=new File([r.blob],'bottle.mp4',{type:'video/mp4'});F.textContent='enviar el video'
}catch{F.textContent='reintentar';I.textContent='el enlace sigue funcionando.'}
busy=F.disabled=false;ui();paint()
}
function load(){
D.close();hush();step=t=j=0;hand=null;B.hidden=true;I.textContent=''
set(['todavía me vuelvo para contarte cosas. hoy eran dos perros en la misma tabla de surf.','sam',0,0,Date.now()-39600000])
if(location.hash||location.pathname.includes('/you/'))try{
let a=G.read()
if(!Array.isArray(a)||a.length!=5||[160,24].some((n,i)=>typeof a[i]!='string'||L(a[i]).length>n)||!a[0].trim()||[6,3,1e14].some((n,i)=>!Number.isSafeInteger(a[i+2])||a[i+2]<0||a[i+2]>=n))throw 0
set(a)
}catch{I.textContent="falta parte del enlace. igual hay regalo."}
ui();size()
}
onhashchange=()=>location.reload()
load()
document.fonts.load('400 21px Jost').then(paint,paint)
})()
