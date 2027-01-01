/* A foil pack of five trading cards. Four are commons, a folding chair, the spare key, a guy named Greg, and the last one is a shiny one of one of somebody you know, with their number, their position (couch, left side) and career highlights. Everybody on the commons is made up and it copies no real card, team or brand: pointcast.xyz/pack/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),Y=$('select'),O=$('#go'),S=$('#say'),H=$('#big'),T=$('#tilt'),P=$('#keep'),F=$('#film'),I=$('#status'),B=$('#link'),
{min,max,sin,cos,abs,round}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
rows=s=>s.split('\n').map(r=>r.split('|')),
sets=rows(`madre|mamá|7|luces de la entrada|junto a la ventana|llamadas perdidas · 0|dejó la luz del pasillo encendida hasta que giré la llave.|¿a quién le tocó el primer hot cake?
padre|papá|84|búhos del taller|escalera corta|frascos abiertos · 58|volvió a revisar el nudo. menos mal.|¿qué nudo?
hermano|ben|2|tiburones de alfombra|cama de arriba|intercambios · injustos|me dio una piedra brillante a cambio de todo mi postre.|¿todavía la tienes?
hermana|kit|9|cambio de calcetines|de guardia en la puerta|coartadas · 14|tosió dos veces al oír pasos en la escalera.|¿quién estaba en el armario?
mejor amigo o amiga|jo|11|cenas tardías|sofá, lado izquierdo|viajes al aeropuerto · 14|se aprendió de memoria el número de mi vuelo.|¿qué terminal?
maestra|profe bell|6|polvo de tiza|junto al mapa|mundos · 32|leyó las nueve páginas sobre mi caballo.|¿cómo se llamaba?
con quien vivo|lee|3|coro del fregadero|pared delgada|notas afinadas · casi todas|me hizo los coros desde el otro lado de la pared del baño.|¿qué canción era?
del trabajo|pat|42|helechos de oficina|junto a la tetera|rescates · 5|marcó mi extensión para sacarme de una reunión.|¿qué se quemaba?
peque|bea|5|estrellas de barro|en un árbol|bolsillos · llenos|se trajo la playa a casa en un zapato.|¿en qué pie?
de al lado|mo|8|chícharos de la cerca|casa de al lado|tomates · 91|cada día dejaba uno aún caliente en el picaporte.|¿quién se comió los verdes?
abuela o abuelo|abuela|1|guardianes de la lata|cabecera de la mesa|galletas · de más|tenía un cajón entero solo para nosotros.|¿dónde estaba la llave?
perro|biscuit|0|inspectores de rejas|sobre mis pies|siestas · 412|oyó el queso a través de dos puertas cerradas.|¿cuántas puertas van ya?`),
pool=rows(`silla plegable|cocina|se dobla · sí|25 84L71 47H35L19 10M34 47L70 85M16 19L30 12
la llave de repuesto|bajo la maceta|abre · quién sabe|20 80L60 40A20 20 0 1 1 61 41M30 70L40 80
martes|tras la comida|lunes superados · todos|17 20H83V83H17ZM17 39H83M45 50H57L44 70H58
un tal greg|en la fila|otro greg · su papá|10 40H90M15 40V60H40V40M60 40V60H85V40M40 75H60
un calcetín|tras el tambor|pares · ½|44 15H72V73L28 85L18 62L44 55Z
la última papa frita|fondo de la bolsa|largo · 2 cm|24 80L55 12L74 20L43 88Z
carrito del súper|canal|ruedas buenas · 3|7 18H21L35 65H77L88 30H27M40 78V79M70 78V79
guante izquierdo|autobús|derecho · no|25 53V11H69V53L82 42L89 51L61 84H25Z
monedas sueltas|sofá|valor · pegajoso|50 16A34 34 0 1 1 49 16M40 45L53 34V66
cuchara torcida|cajón|recoge · de lado|20 85L59 60L48 41A19 19 0 1 1 49 41
lluvia|aquí arriba|momento · perfecto|50 10Q0 80 50 85Q100 80 50 10
la pluma buena|no aparece|préstamos · 1|12 86L20 62L67 12L85 29L35 79Z
caja de cartón|pasillo|gatos · 2|13 27H87V80H13ZM50 28V52
pelusa|bolsillo|origen · dudoso|25 71Q0 11 63 61T40 20T25 71
pizza fría|desayuno|horas · 9|12 27Q50 5 88 27L50 88ZM48 46H51
letrero de salida|sobre la puerta|direcciones · 1|12 50H88L60 22M88 50L60 78`),
animals='garza oso tostadora cactus cometa taza faro caracol'.split(' '),
art=rows(`10 55Q46 63 47 26Q51 2 70 17L93 25H60Q72 82 38 73ZM40 73V91M52 72L61 89|12 53Q35 33 53 55Q43 73 12 53|59 21
20 40C-5 11 37 1 37 24Q50 20 63 24C63 1 105 11 80 40Q102 89 50 89Q-2 89 20 40|27 71Q50 29 73 71Q50 98 27 71|33 47 67 47 50 62
23 50V25Q12 5 50 10Q88 5 77 25V50Z|12 80V49Q12 34 27 34H73Q88 34 88 49V80Z|35 54 65 54
37 89V64Q8 64 9 34H24Q24 49 37 48V25Q50 -1 63 25V55Q75 55 75 42H91Q92 71 63 71V89Z|46 16Q22 3 42 2L50 9L62 1Q74 9 46 16|44 34 56 34
13 41L94 4L75 38L91 34L60 72Z|9 60A31 31 0 1 0 71 60A31 31 0 1 0 9 60|29 55 49 55
62 34C106 19 106 72 62 67L63 54Q94 48 63 46Z|10 25H69Q75 84 40 84Q7 84 10 25|27 44 50 44
25 91L39 26H61L75 91Z|25 27L50 6L75 27ZM33 53L66 41L70 59L30 73Z|50 35
6 83L64 66L72 40L68 23L81 37L93 22Q102 90 73 83Z|10 62C-3 4 82 4 63 66Q39 87 26 58Q22 34 46 42L44 55|68 23 93 22`)
let card,draft,c,deck,hand,file,busy,movie,ac,raf,start,turn=false,page=0,light=0,tilted=false
let fade=0,dir=-1,reveal=0
const ink='#191937',milk='#fff2cc',red='#ed4750',sun='#ffbd44'
function box(f,x,y,w,h,r=0){
c.fillStyle=f;c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);c.fill()
}
function txt(s,y,n,f=ink,w=262,x=150){
c.fillStyle=f;c.direction=G.way(s);c.font='700 '+n+'px Jost,system-ui';c.textAlign='center';c.fillText(s,x,y,w)
}
function grad(x,y,w,h,...a){
let g=c.createLinearGradient(x,y,x+w,y+h)
a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g
}
function ray(f,x,y,r,n=4){
c.save();c.translate(x,y);c.beginPath()
for(let i=0;i<2*n;i++){c.rotate(Math.PI/n);c.lineTo(0,i%2?r*.24:r)}
c.fillStyle=f;c.fill();c.restore()
}
function shine(x){
let k=150+x*210
c.save()
c.beginPath();c.rect(0,0,300,420);c.clip()
box(grad(k-120,210,240,-94,'#eff0','#7cf6','#fae9','#fff9','#ee76','#5ff4','#eff0'),0,0,300,420)
for(let i=0;i<312;i++){
let a=i%16*20,b=(i>>4)*23,d=sin(i*53),z=K(1-abs(a-k-(b-210)*.39+d*35)/100)
if(!z)continue
c.fillStyle='hsla('+(i*77%360)+',99%,80%,'+z*.75+')'
c.beginPath();c.moveTo(a,b);c.lineTo(a+20,b);c.lineTo(a+(d>0?20:0),b+23);c.fill()
if(i%11==0)ray('white',a,b,16*z)
}
c.restore()
}
function face(a,j,x){
let [name,num,team,pos,,,,,bio,q,f,g,m]=a,h=j>=5,b=j==6,u=deck?.[j-1],col=h?g:[red,'#30b6b5',sun,'#a299ee'][j-1]
c.save();c.lineJoin=c.lineCap='round'
box(ink,0,0,300,420,13);c.clip()
box(h?'#86bdda':milk,3,3,294,414,10)
box(b?milk:ink,11,11,278,398,7)
if(!b){
box(col,17,49,266,192)
c.save();c.clip();ray('#fff6',150,148,275,24);c.restore()
if(h)shine(x)
box(ink,11,11,278,38)
txt(h?team.toUpperCase():'DE CASA   /   0'+j,38,21,milk,210,129)
txt(h?'#'+num:'✦',38,21,sun,45,256)
box(milk,16,232,268,171,4)
txt((h?name:u[0]).toUpperCase(),269,36,ink,248)
txt('posición · '+(h?pos:u[1]),294,17,'#93233f',244)
let stats=h?a.slice(4,8).filter(Boolean):[u[2]]
stats.forEach((s,i)=>{
let y=318+i*23
box('#33213555',31,y-17,238,1);txt(s,y,17,ink,238)
})
if(stats.length<3)txt(h?'✦    1   DE   1    ✦':'✦    C O M Ú N    ✦',383,15)
}else{
txt(name,41,21,'#93233f');txt('GRANDES MOMENTOS',65,17)
let y=88
for(let s of G.fold(bio,21)){txt(s,y,18);y+=20}
txt('1 de 1',340,18)
c.save();c.translate(300,420);c.rotate(Math.PI)
box(ink,17,17,266,46)
let [l1,l2]=G.fold(q,24,2)
if(l2)txt(l1,36,16,milk,250)
txt(l2||l1,l2?54:46,17,milk,250);c.restore()
}
c.translate(150,b?287:141);c.scale(b?.63:1.72,b?.63:1.72);c.translate(-50,-50)
let [r,s,o]=art[m]
for(let [p,v] of h?[[r,f],[s,g]]:[[u[3],milk]]){
let path=new Path2D('M'+p)
c.strokeStyle=ink;c.lineWidth=h?4:6
if(!b){c.fillStyle=v;c.fill(path)}
c.stroke(path)
}
if(h){
let l=o.split(' ')
while(l.length){
let i=+l.shift(),j=+l.shift()
box(milk,i-6,j-6,12,12,6);box(ink,i-4,j-4,8,8,4)
}
}
c.restore()
}
function foil(p){
let metal=grad(0,0,300,30,ink,'#cacff8','#596ba4','#33235b','#b3e8fc','#412770',ink)
for(let i of [1,0]){
c.save()
if(i){
let z=min(1,p*2)
let cut=300*z
if(p<.5){box(metal,cut,-16,305-cut,37)
for(let i=0;i<18;i+=3)box('#11173e99',cut,i-16,305-cut,1)}
c.beginPath();c.rect(-10,-500,p>=.5?330:cut+10,530);c.clip()
c.translate(cut,0);c.rotate(z*.27);c.translate(-cut,-440*E((p-.48)*3))
}else c.translate(0,850*E((p-.47)*1.9))
let y=i?-16:420
box(metal,-5,i?-16:21,310,i?37:416)
for(let j=0;j<18;j+=3)box('#11173e99',-5,y+j,310,1)

if(!i){
box('#1a174a',6,35,288,365)
c.save();c.clip()
ray(red,150,197,285,17)
ray(sun,150,197,156,12)
c.translate(150,180);c.rotate(-.13);c.translate(-150,-180)
for(let j of [7,0]){
box(j?ink:milk,38,118+j,224,142,13)
txt('CINCO',184+j,82,j?red:ink,205)
txt('TARJETAS',244+j,60,j?red:ink,205)
}
c.restore()
c.globalAlpha=.62;shine(-.56+p);c.globalAlpha=1
box(ink,25,340,250,38);txt('4 COMUNES   +   1 BRILLANTE',366,18,milk)
box(ink,40,28,220,30);txt('→   ABRE AQUÍ   →',49,16,milk)
for(let i=0;i<600*min(p,.5);i+=5)box(i%2?milk:ink,i,20,5,2+i%3)
}
c.restore()
}
}
function deal(a){
let h=5,l=pool.slice()
for(let s of a.join())h=h*31+s.codePointAt(0)>>>0
deck=Array.from({length:4},()=>l.splice((h=h*16807%2147483647)%l.length,1)[0])
}
function scene(ctx,w,h,v,x,a,d=-1){
let z=min(w/360,h/503),j=min(5,v|0),p=v-j
c=ctx;c.save();c.translate(w/2,h/2);c.scale(z,z)
box(grad(-270,-260,480,550,'#e79855','#97432e','#441d28'),-3000,-3000,6000,6000)
for(let i=1;i<=460;i++)box(i%49?'#35132026':'#45192b99',sin(17*i)*510-320,i*97%900-450,620,i%49?.9:3)
c.translate(-150,-210)
c.shadowColor='#170d29aa';c.shadowBlur=17*z;c.shadowOffsetY=10*z
if(j==5){c.translate(150,0);c.scale(max(.01,abs(cos(p*Math.PI))),1);c.translate(-150,0)}
box(ink,0,0,300,420,12);c.shadowColor='transparent'
for(let i=5;i>=max(1,j);i--){
c.save()
c.translate(150,210)
if(i==j&&j<5){c.translate(d*540*p,-45*p);c.rotate(d*p*.46)}
if(i>j)c.rotate((i-j)*(j?1-p:E((p-.6)*3))*.03)
c.translate(-150,-210)
if(i>max(j,1)+1)box(milk,0,0,300,420,12)
else face(a,j==5&&p>.5?6:i,x)
c.restore()
}
if(!j)foil(p)
c.restore()
}
function sound(rate=24000){
let b=new AudioBuffer({sampleRate:rate,length:rate*12,numberOfChannels:2}),s=13
for(let j of [0,1]){
let y=b.getChannelData(j),l=0
for(let k of [1,3,4,5,6,10]){
for(let i=0;i<rate*.6;i++){
let t=i/rate,n=(s=s*16807%2147483647)/1073741824-1
l+=.18*(n-l)
y[k*rate+i]=k==1?(n-l)*.36*sin(t*5.235)*(.31+.69*sin(176*t+sin(79*t))**6):
l*.58*sin(5.235*t)**4+(k==6?.1*sin(t*8219)*sin(t*937)*sin(t*5.235):0)
}
}
}
return b
}
window.PACK={seconds:12,sound,draw(c,t,w,h){
let v=E((t-1)/1.18)+E((t-3)*2)+E((t-4)*2)+E((t-5)*2)+E((t-6)*2)+E(t-10)
scene(c,w,h,v,sin(t*1.72),draft)
}}
let tape,drag=0
try{tape=sound()}catch{}
function paint(){
cancelAnimationFrame(raf)
if(D.open||document.hidden)return
let t=now(),v=page
if(turn){
let p=calm.matches?1:K((t-start)/(page?.48:.93))
v=page+(page==6?-1:1)*(drag+(1-drag)*E(p))
if(p==1){page=v=round(v);drag=0;dir=-1;turn=false;if(page==5)reveal=t;ui()}
}else v+=drag
let k=hand||tilted||calm.matches?0:E((t-fade)*1.4)
scene(C.getContext('2d'),C.width,C.height,v,light*(1-k)-cos((t-reveal)*1.9)*k,card,dir)
if(turn||page==5&&!calm.matches&&!hand&&!tilted)raf=requestAnimationFrame(paint)
}
function size(){
C.width=round(2*C.clientWidth);C.height=round(2*C.clientHeight);paint()
}
function ui(){
let h=page>=5
O.textContent=h?'dar la vuelta':page?'desliza':'abre el sobre'
H.hidden=!page;P.hidden=!h;T.hidden=page!=5
P.textContent=page==6?'guardar reverso':'guardar anverso'
H.setAttribute('aria-label',h?'letra grande · '+card[0]+' · '+animals[card[12]]:'letra grande')
S.textContent=!page?'rasga por arriba':!h?deck[page-1].slice(0,3).join(' · '):page==5?card[0]+' · arrastra para que brille':'grandes momentos'
}
H.onclick=()=>G.bigger(page<5?S.textContent:(page==5?[card[2],'#'+card[1],card[0],animals[card[12]],...card.slice(3,8)]:[card[0],'grandes momentos',card[8],'1 de 1',card[9]]).filter(Boolean).join(' · '))
function step(){
if(turn||hand)return
turn=true;start=now()
if(!drag||page||ac?.state!='running')play()
paint()
}
function play(){
try{
ac??=new AudioContext()
ac.resume().catch(()=>{})
let n=ac.createBufferSource();n.buffer=tape;n.connect(ac.destination)
n.start(0,[1,3,4,5,6,10,10][page],.61)
}catch{}
}
O.onclick=step
C.onpointerdown=e=>{
if(turn||hand||!e.isPrimary||e.button)return
C.setPointerCapture(e.pointerId)
hand=e
}
C.onpointermove=e=>{
if(hand?.pointerId!=e.pointerId)return
let b=C.getBoundingClientRect(),x=e.clientX-hand.clientX
if(page==5){fade=now();light=K((e.clientX-b.left)/b.width+.35*((e.clientY-b.top)/b.height-.5))*2-1}
else if(page<5&&!calm.matches){
if(!page&&!drag&&abs(x)>3)play()
dir=x>0?1:-1;drag=min(page?.85:.49,abs(x)/min(b.width,b.height*.75))}
paint()
}
C.onpointerup=e=>{
if(hand?.pointerId!=e.pointerId)return
let d=Math.hypot(e.clientX-hand.clientX,e.clientY-hand.clientY)
let x=e.clientX-hand.clientX
hand=null
if(d<9||page<5&&abs(x)>23&&abs(x)>d*.7)step()
else{cancel();paint()}
}
function cancel(){hand=null;if(!turn){drag=0;dir=-1}}
C.onpointercancel=C.onlostpointercapture=e=>{if(hand?.pointerId==e.pointerId){cancel();paint()}}
window.onkeydown=e=>{
if(G.reading()||e.repeat)return
if(['ArrowRight','ArrowLeft'].includes(e.key))step()
}
T.onclick=async()=>{
try{
let o=DeviceOrientationEvent
if(tilted){tilted=false;window.ondeviceorientation=null;fade=now();T.textContent='permitir inclinar';paint();return}
if(o.requestPermission&&await o.requestPermission()!='granted')throw 0
let base
window.ondeviceorientation=e=>{
if(hand||e.gamma==null||page!=5)return
if(!tilted)T.textContent='sin inclinación'
base??=e.gamma;tilted=true;light=K(.5+(e.gamma-base)/40)*2-1;paint()
}
S.textContent='inclina o arrastra para que brille'
}catch{S.textContent='arrastra para que brille'}
}
async function save(f){
try{if(navigator.canShare?.({files:[f]}))return await navigator.share({files:[f]})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.download=f.name;a.href=URL.createObjectURL(f);a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
P.onclick=()=>{
if(turn)return
let a=document.createElement('canvas'),j=page
a.width=750;a.height=1050;c=a.getContext('2d');c.scale(2.5,2.5)
face(card,j,-.47)
a.toBlob(b=>{if(b)save(new File([b],j==5?'front.png':'back.png',{type:b.type}))})
}
const limits=[16,2,18,20,26,26,26,26,140,48,7,7,1],
fields='nombre|número|equipo|posición|dato · valor|dato 2|dato 3|dato 4|grandes momentos|pregunta curiosa|primera tinta|segunda tinta|mascota'.split('|').map((s,i)=>{
let l=document.createElement('label'),e=document.createElement(i==8?'textarea':i==12?'select':'input')
if(i==12)animals.forEach(s=>e.add(new Option(s)))
else if(i>=10)e.type='color'
else if(i==1)e.inputMode='numeric'
e.dir='auto';l.textContent=s+(i<10?' · '+limits[i]:'');l.append(e);$('section').append(l);return e
})
sets.forEach(([s])=>Y.add(new Option(s)))
function preset(i){
let [,n,r,t,p,v,h,q]=sets[i]
return [n,r,t,p,v,i==4?'llaves encontradas · 3':'',i==4?'chistes con éxito · casi todos':'',i==4?'siestas · 412':'',h,q,sun,red,String(i%8)]
}
function valid(a){
return Array.isArray(a)&&a.length==13&&a.every((s,i)=>typeof s=='string'&&s.length<1000&&G.letters(s).length<=limits[i]&&(i==1?/^\d{1,2}$/.test(s):i==12?/^[0-7]$/.test(s):i>=10?/^#[\da-f]{6}$/i.test(s):i>=4&&i<=7||s.trim()))
}
let preview=document.createElement('canvas')
preview.width=600;preview.height=840
preview.style.cssText='width:210px;height:294px;margin:auto;touch-action:pan-y'
let flip=document.createElement('button'),side=5
flip.textContent='ver reverso'
flip.onclick=()=>{
side=11-side
flip.textContent=side==5?'ver reverso':'ver frente'
showPreview()
}
D.insertBefore(preview,$('#send'))
preview.after(flip)
function fresh(){
I.textContent='';B.hidden=true;file=null;F.textContent='en video'
showPreview()
}
function showPreview(){
let a=values()
flip.hidden=preview.hidden=!valid(a)
if(!preview.hidden){
c=preview.getContext('2d');c.setTransform(2,0,0,2,0,0)
c.clearRect(0,0,300,420)
face(a,side,-.56)
}
}
Y.onchange=()=>{
preset(Y.selectedIndex).forEach((s,i)=>fields[i][i==12?'selectedIndex':'value']=s);fresh()
}
Y.onchange()
D.oninput=e=>{
let f=e.target,i=fields.indexOf(f)
if(i<0||i>=10||e.isComposing)return fresh()
let a=G.letters(f.value)
if(a.length>limits[i]){f.value=a.slice(0,limits[i]).join('');fresh();I.textContent='no cabe más'}else fresh()
}
function values(){return fields.map((e,i)=>i==12?String(e.selectedIndex):e.value.trim())}
function read(){
let a=values()
if(!valid(a)){I.textContent='llena todo menos las estadísticas · número del 0 al 99';return}
draft=a;deal(a);return true
}
G.fit(D)
$('#make').onclick=()=>{cancel();D.showModal()}
$('#close').onclick=()=>D.close()
D.oncancel=e=>{if(busy)e.preventDefault()}
D.onclose=()=>{draft=card;deal(card);size()}
$('#send').onclick=()=>{
if(!read())return
let url=location.origin+'/es/pack/you/#'+G.write(draft)
if(url.length>=1300)return I.textContent='un poco más corto para que quepa en el enlace, por favor'
G.send(url,{info:I,box:B})
}
const opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
F.onclick=async()=>{
if(file)return save(file)
if(!read())return
if(!movie)return I.textContent='prueba con el enlace'
busy=D.inert=true
try{
let r=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>PACK.draw(c,t,1080,1350),onProgress:p=>F.textContent=round(p*100)+'%'})
file=new File([r.blob],'pack.mp4',{type:'video/mp4'});F.textContent='enviar o guardar'
}catch{F.textContent='reintentar'}
finally{busy=D.inert=false}
}
let bad=false
card=preset(4)
if(location.hash||location.pathname.includes('/you/'))try{
let a=G.read()
if(!valid(a))throw 0
card=a
}catch{bad=true}
draft=card;deal(card);ui()
if(bad)S.textContent="falta parte del enlace. igual hay regalo."
G.nap(()=>{cancel();G.close(ac);ac=null;cancelAnimationFrame(raf)},gap=>{start+=gap;size()})
window.onresize=size;window.onhashchange=()=>location.reload()
size();document.fonts.load('700 20px Jost').then(paint,paint)
})()
