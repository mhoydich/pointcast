/* The pencil marks on the side of the kitchen door, for somebody who lives too far away to see it: a name, a line, a date, up to six names and fourteen marks, in feet or centimeters. The pencil draws them again from the first one up while the years go by, and then they can put their own mark on the same door and send it back. The dog can have marks, and so can a houseplant. Everything is in the link and nowhere else, and a nickname does fine: pointcast.xyz/doorframe/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,C=$('canvas'),D=$('dialog'),F=$('form'),Y=$('#say'),M=$('#make'),V=$('#film'),A=$('#go'),B=$('#link'),I=$('#status'),U=$('#unit'),calm=matchMedia('(prefers-reduced-motion:reduce)'),
{min,max,round,sin,cos,abs}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
tails="puras piernas.|la puerta se acuerda.|el lápiz también estuvo aquí.|junto a la bisagra.|el libro estaba nivelado.|en calcetines.|la tetera lo vio.|había fila.|antes de desayunar.|después de los hot cakes.|buen día para una raya.|el lápiz de siempre.|cuidado con la pintura fresca.|el libro era un diccionario.|al segundo intento.|se enfrió el pan tostado.|el piso lo puede confirmar.|esta vez sin zapatos.|ahí va otro año.|la puerta se queda con la marca.|qué bonita luz.|medimos dos veces.|el perro supervisó.|con buena luz.|medio lápiz después.|el refri tarareaba.|después de lavar los platos.|casi se cae el libro.|justo a tiempo para el té.|un poco de historia.|todavía se está secando la pintura.|bajo el mismo techo.|el lápiz está de acuerdo.|esta se queda.|el reloj se atrasaba.|una miga en la bisagra.|eso lo dejamos ahí.|el comienzo de una historia.|entró el sol.|cabe otra raya.".split('|'),
today=()=>{let d=new Date;return new Date(+d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)},
date=s=>new Date(s+'T12:00Z').toLocaleDateString('es-MX',{timeZone:'UTC',month:'short',day:'numeric',year:'numeric'}).toLowerCase(),
url=a=>location.origin+'/es/doorframe/you/#'+G.write(a),
demo=[['bean · perro',385,20170101],['jo',1020,20170101],['kit',840,20180101],['fern · planta',630,20190513],['fern · planta',420,20190801],['bean · perro',501,20200203],['jo',1270,20210101],['tío ed',1780,20220604],['kit',1310,20230101],['jo',1510,20240602],['jo',1561,20250101]]
let ft=/-(US|LR|MM)$/i.test(navigator.language),v,clip,pan=1010,sel=-1,t=0,start,raf,drag,ac,busy,file,pic,movie,bad='',sample=true,j=round(Math.random()*39)
function size(n){
let i=round(n/2.54)/10
return ft?Math.floor(i/12)+'′'+ +(i%12).toFixed(1)+'″':n/10+' cm'
}
function height(s){
s=s.toLowerCase().trim().replace(',','.').replace(/feet|foot|ft|[‘’′]/g,"'").replace(/inches|inch|in|[“”″]/g,'"')
let m=s.match(/^(\d+(?:\.\d+)?)\s*(?:cm)?$/)
if(m)return round(+m[1]*10)
m=s.match(/^(\d+)\s*(?:'|\s)\s*(\d*(?:\.\d+)?)\s*"?$/)
if(m&&+m[2]<12)return round((12*m[1]+ +m[2])*25.4)
m=s.match(/^(\d+(?:\.\d+)?)\s*(["'])$/)
return m&&round(m[1]*(m[2]=="'"?304.8:25.4))
}
function build(a){
if(!Array.isArray(a)||!a.length||a.length>14||url(a).split('#')[1].length>=1200)throw 0
let names=new Set
let p=a.map(r=>{
if(!Array.isArray(r)||r.length!=3)throw 0
let [n,h,d]=r,s=String(d).replace(/^(\d{4})(\d\d)(\d\d)$/,'$1-$2-$3')
if(typeof n!='string'||!n.trim()||G.letters(n).length>18||!Number.isInteger(h)||h<10||h>2750||!Number.isInteger(d)||d<10000101||Date.parse(s)>Date.parse(today())+1728e5||new Date(s).toISOString().slice(0,10)!=s)throw 0
names.add(n)
return {n,h,s,y:1390-h/2}
}).sort((a,b)=>a.s.localeCompare(b.s))
if(names.size>6&&a!==demo)throw 0
let q=p.slice().sort((a,b)=>a.y-b.y),x=9
for(let r of q)r.z=x=max(r.y,x+44)
x=1455
for(let r of q.reverse())r.z=(r.z+(x=min(r.y,x-44)))/2
x=9
for(let r of q.reverse())r.z=x=max(r.z,x+44)
x=1455
for(let r of q.reverse())r.z=x=min(r.z,x-44)
for(let r of q)r.text=date(r.s)
return p
}
const label=r=>'\u2068'+r.n+'\u2069 · '+size(r.h)+' · '+r.text
function end(p){
let b=p.at(-1),a=p.slice(0,-1).reverse().find(r=>r.n==b.n)
return (a&&b.h>=a.h?(a.h==b.h?'misma altura':ft?b.h-a.h==1?'un pelo':+((b.h-a.h)/25.4).toFixed(1)+' pulg.':size(b.h-a.h))+' desde '+new Date(a.s+'T12:00Z').toLocaleDateString('es-MX',{timeZone:'UTC',month:'short',year:'numeric'}).toLowerCase()+'. ':'')+tails[j]
}
let c,wood=document.createElement('canvas'),gold='#f5b443',iv='#fff1c9',ink='#373437',teal='#386364',red='#bd5037',seed=78,R=()=>(seed=seed*16807%2147483647)/2147483647
function box(f,...a){c.fillStyle=f;c.fillRect(...a)}
function dot(f,x,y,r,h=r){c.beginPath();c.ellipse(x,y,r,h,0,0,7);c.fillStyle=f;c.fill()}
function path(f,s,w){
let p=new Path2D('M'+s)
if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(p)}
else{c.fillStyle=f;c.fill(p)}
}
function at(x,y,r=0){c.save();c.translate(x,y);c.rotate(r)}
function txt(s,x,y,n,w,f=ink){
c.font='italic '+n+'px "Bradley Hand","Segoe Print",Georgia,serif'
c.fillStyle=f;c.direction=G.way(s);c.textAlign='center';c.fillText(s,x,y,w)
}
function grad(y,h,...a){
let g=c.createLinearGradient(0,y,0,h)
a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g
}
wood.width=720;wood.height=2920;c=wood.getContext('2d');c.scale(2,2)
box(grad(20,900,'#754530','#e4b16c','#ffcb84'),0,0,360,1460)
box('#6e4939',220,450,140,353)
box(grad(450,801,'#7ca9be',iv),224,457,135,340)
dot('#fff7cc',279,555,35)
for(let i=0;i<230;i++)dot(['#9caa56','#537c54','#ebbe53','#eed892'][i%4],212+R()*160,625+R()*170,2+R()*19)
for(let x of [243,308])box(iv,x,450,9,350)
for(let y of [450,606,795])box(iv,213,y,147,10)
box('#794534',218,804,142,8)
for(let i=0;i<6;i++){
box(i%2?'#f8da99':'#eeb983',220,813+26*i,140,25)
for(let x=238;x<359;x+=32)box('#fff4bd',x,813+26*i,1,25)
}
path(ink,'261 0V298',3)
dot(iv,261,351,19)
path(red,'202 347Q207 296 254 296H268Q310 302 321 347')
dot(gold,261,347,60,7);dot(iv,261,348,47,4)
path('#ffec9350','221 350L109 940H360V549L301 350')
for(let x of [252,295]){
dot('#904731',x,920,21,5)
box(x==252?teal:red,x-20,887,40,33)
dot(iv,x,887,20,5);dot('#622f24',x,888,16,3)
path(iv,x+' 876q-12 -15 0 -28t0 -26',2)
}
box('#773d28',210,923,150,32);box(iv,210,922,150,6)
box(teal,210,951,150,350)
for(let y of [961,1030,1099,1168]){
box('#203f42',224,y,96,65);box('#688f78',228,y,90,61)
box(teal,230,y+3,88,58);dot('#4e3833',276,y+35,8);dot(gold,276,y+32,7)
}
box('#562f2c',210,1250,150,210)
for(let i=0;i<7;i++)box(i%2?'#b86f44':'#9c5738',211,1270+27*i,150,25)
path('#ffce7088','211 1271H310L255 1460H206')
path('#0e3037','309 0H360V1460L302 1333')
path('#295156','320 0H360V1460L311 1335')
for(let y of [171,718,1036]){
box('#18373b',334,y,30,240);box('#567a70',340,y+5,20,231)
}
box('#bd8041',315,882,18,75)
dot('#6a4029',315,913,19);dot('#e49837',306,910,20);dot('#ffdf8d',302,905,14);dot(iv,297,902,6)
box('#ffce82',205,0,16,1396)
box('#633d32',208,0,4,1395)
box(grad(0,1400,'#bda27c','#fff1cc','#f9dc9c','#cf9469'),0,0,205,1460)
for(let x of [5,19,197]){
box('#98573799',x,0,4,1460);box('#fff6cf',x+4,0,3,1460)
}
for(let i=0;i<950;i++)box('#81301812',R()*207,R()*1460,.85,4+R()*180)
for(let i=0;i<26000;i++)box(i%3?'#78443122':'#fff2c241',R()*360,R()*1460,1+R()*2,1)
for(let i=0;i<200;i++)box('#66422855',198+R()*8,R()*1460,R()*4,R()*9)
path('#ffef9c42','0 600L360 340V481L0 772')
box('#8a5637',0,1390,209,3)
const span=p=>min(9,p.length*2),stop=y=>min(1010,max(0,y-235))
function draw(ctx,t,w,h,p=clip||v,live=false,print=false){
let n=p.length,u=max(0,(t-.45)*n/span(p)),i=min(n-1,u|0),a=u-i,r=p[i],q=p[i-1],
y=q?q.z:1390,
scroll=print?0:live&&!start?pan:stop(y+(r.y-y)*E(a*3)+(r.z-r.y)*E((a-.51)*2.5)),scale=min(w/360,h/(print?1460:450))
if(live)pan=scroll
c=ctx;c.save();box(teal,0,0,w,h)
c.translate((w-360*scale)/2,(h-(print?1460:450)*scale)/2);c.scale(scale,scale);c.translate(0,-scroll)
c.drawImage(wood,0,0,360,1460)
let age=K(u/n)
box('rgba(86,157,148,'+.58*age+')',0,0,19,1460)
box('rgba(255,250,219,'+.38*age+')',24,0,173,1389)
if(age>.23){
at(200,775,.28)
dot(iv,0,0,20);dot(red,0,0,18)
path(gold,'0 -16L4 -5L15 -5L6 2L10 13L0 7L-10 13L-6 2L-15 -5H-4Z')
if(age>.6)for(let i=-16;i<7;i++)box('#ead9b6',-16+sin(i*13)*6,i,27+sin(i)*5,1.1)
c.restore()
}
if(age>.48){
dot(iv,17,1021,9,17);dot('#704234',16,1018,9,17);dot('#b37d46',18,1024,7,10)
}
for(let [j,o] of p.entries()){
let f=K((u-j-.32)*5),g=K((u-j-.61)*3.5),{n,h,s,z,y}=o
if(!f)break
if(live&&sel==j)box('#ffcf62',26,z-21,151,42)
path(ink,'209 '+y+'l'+(-43*f)+' '+(sin(j*13)*f*2),2)
if(!g)continue
path('#71462699','168 '+y+'L154 '+z,1)
at(92,z,.033*sin(j*68+1))
c.beginPath();c.rect(-66,-22,132*g,45);c.clip()
txt(n,0,-2,20,123)
txt(o.text+' · '+size(h),0,15,14,126)
c.restore()
}
if(!t){
at(46,1388,-1.21)
box('#76382755',10,-4,175,17);box(gold,14,-8,147,16);box(iv,14,-6,147,3);box(ink,159,-8,12,16);box(red,171,-8,16,16)
path(ink,'0 0L14 -8V8');c.restore()
}
if(u<n){
let f=E((a-.06)*4)*E((1-a)*6),y=r.y
at(219+160*(1-f),y-22*(1-f),-.12*(1-f))
if(r.n.endsWith('· planta')){
box(teal,74,4,5,178)
for(let j=0;j<6;j++)dot('#728046',76+24*cos(j*3.14),19+j*22,26,12)
box(red,35,143,84,72)
}else{
let skin='#d78b56'
path([red,teal,gold][r.n.charCodeAt(0)%3],'1 300L17 149Q22 114 66 107H95Q148 113 160 161V300')
for(let i=0;i<8;i++)box(iv,25,147+i*18,117,5)
box(skin,62,69,30,51);dot(skin,77,114,16,12)
dot(skin,77,54,44,49)
dot('#49292a',80,43,48,43)
for(let j=0;j<15;j++)dot('#49292a',79+33*sin(j*7),41+25*cos(j*7),16)
dot(skin,35,61,8,12);dot(skin,118,61,8,12)
path('#935037','57 30q16 -17 33 -13M99 24q13 8 12 21',2)
if(r.n.endsWith('· perro'))for(let x of [35,122])dot(ink,x,66,16,43)
}
box(red,-3,-17,138,17);box(iv,3,-14,130,11);box('#a47042',4,-8,125,1)
box('#6d3024',-3,-18,9,18)
c.restore()
let g=K((a-.61)*3.5),x=209-43*K((a-.32)*5)
let lift=E((a-.52)/.09)
x+=(29+125*g-x)*lift
at(x+205*(1-f),y+(r.z-y)*lift+sin(76*a)*lift*6,-.53+.05*sin(a*33))
path('#e4a76e','0 0L24 -7V7');path(ink,'0 0L9 -3V3')
box(gold,23,-7,148,14);box('#ac5421',23,2,149,5);box(iv,23,-6,148,2)
box(red,173,-7,16,14);box(ink,163,-7,12,14)
c.restore()
}
if(u>=n&&(!live||sel<0)){
at(285,min(1375,max(93,r.z-95)),.045)
c.globalAlpha=E(t-.45-span(p))
box('#4c221a66',-62,-58,130,131)
box('#fff0b9',-65,-62,130,130)
box('#ebce8dbf',-28,-71,58,19)
let a=end(p).split(' '),l=['']
for(let x of a)if(l.at(-1).length+x.length>14)l.push(x)
else l[l.length-1]+=' '+x
l.forEach((s,i)=>txt(s.trim(),0,8+19*(i-(l.length-1)/2),17,118))
c.restore()
}
c.restore()
}
function sound(rate=24000,p=clip||v){
let a=new AudioBuffer({length:12*rate,sampleRate:rate,numberOfChannels:1}),x=a.getChannelData(0),z=0,s=1
for(let i=0;i<x.length;i++){
let t=i/rate,r=(s=s*16807%2147483647)/1073741824-1,u=(t-.45)*p.length/span(p),d=(u%1-.27)*span(p)/p.length,m=t%3.8
z+=.07*(r-z)
x[i]=E(t*9)*E(12-t)*(.12*z+.014*sin(690*t)+.038*sin(5260*m)*Math.exp(-10*m)+(u>0&&u<p.length&&d>0?.2*sin(994*d)*Math.exp(-37*d)+.15*(r-z)*E(19*d)*E((.93-u%1)*17)*(.6+.4*sin(75*t)):0))
}
return a
}
window.DOORFRAME={seconds:12,draw,sound}
let H=$('#keep')
function paint(){
cancelAnimationFrame(raf)
if(document.hidden||busy)return
if(start)t=now()-start
draw(C.getContext('2d'),t,1080,1350,v,true)
if(start){
if(t<span(v)+2)raf=requestAnimationFrame(paint)
else{halt();show()}
}
}
function show(){
U.textContent=ft?'ver cm':'ver pies'
A.textContent=start?'saltar':t?'otra vez':'ver'
Y.textContent=bad||(sel>=0?label(v[sel]):!t?[...new Set(v.map(r=>r.n))].join(' · ')+' · la puerta de la cocina':label(v.at(-1))+'\n'+end(v))
}
function halt(){
G.close(ac);ac=null;start=0
}
function visit(i=-1){
if(start||!t)pan=stop(v.at(-1).z)
halt();bad='';t=12;sel=i
if(i>=0)pan=stop(v[i].z)
show();paint()
}
A.onclick=()=>{
if(start)return visit()
if(t){j=(j+1)%40;fresh()}
bad='';sel=-1;pic=null;H.textContent='guardar imagen'
if(calm.matches){pan=stop(v.at(-1).z);return visit()}
try{
ac=new AudioContext();ac.resume().catch(()=>{})
let b=ac.createBufferSource()
b.buffer=sound();b.connect(ac.destination);b.start()
}catch{}
start=now();Y.textContent='';A.textContent='saltar';paint()
}
U.onclick=()=>{if(start)visit();ft=!ft;pic=file=null;H.textContent='guardar imagen';V.textContent='en video';show();paint()}
C.onpointerdown=e=>{
if(!e.isPrimary||e.button)return
C.setPointerCapture(e.pointerId)
drag={id:e.pointerId,y:e.clientY,p:pan}
}
C.onpointermove=e=>{
if(e.pointerId!=drag?.id)return
let d=drag.y-e.clientY
if(abs(d)<7&&!drag.m)return
drag.m=true;halt();t=12;sel=-1
pan=min(1010,max(0,drag.p+d*360/C.clientWidth))
A.textContent='otra vez';Y.textContent='toca una marca';paint()
}
C.onpointerup=e=>{
if(e.pointerId!=drag?.id)return
let m=drag.m;drag=null
if(m)return
if(!t||start)return A.click()
let r=C.getBoundingClientRect(),y=pan+(e.clientY-r.top)*450/r.height,x=(e.clientX-r.left)*360/r.width
if(x>220)return
let a=v.map((o,i)=>i).filter(i=>abs(v[i][x>157?'y':'z']-y)<23)
if(a.length){let p=pan;visit(a[(a.indexOf(sel)+1)%a.length]);if(abs(p-pan)<185)pan=p;paint()}
}
C.onlostpointercapture=C.onpointercancel=e=>{if(drag?.id==e.pointerId)drag=null}
C.onkeydown=e=>{
if(['Enter',' '].includes(e.key)){e.preventDefault();A.click()}
if(e.key.startsWith('Arrow')){
e.preventDefault()
visit(sel<0?(/Up|Right/.test(e.key)?0:v.length-1):(sel+(/Up|Right/.test(e.key)?1:-1)+v.length)%v.length)
}
}
$('#all').onclick=()=>G.bigger(v.map(label).join('\n')+'\n\n'+end(v))
async function keep(f){
let files=[f]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(f);a.download=f.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
H.onclick=()=>{
if(pic)return keep(pic)
H.disabled=true
let b=document.createElement('canvas'),a=v,k=j,u=ft
b.width=1080;b.height=4380
draw(b.getContext('2d'),12,1080,4380,v,false,true)
b.toBlob(x=>{
b.width=0;H.disabled=false
if(x&&a==v&&k==j&&u==ft){
pic=new File([x],'doorframe.png',{type:x.type});H.textContent='guardar imagen'
}
})
}
function fresh(){
file=null;B.hidden=true;I.textContent='';V.textContent='en video'
}
F.oninput=fresh
function row(n='',h,s=today()){
let d=document.createElement('div')
d.innerHTML='<input aria-label="nombre" dir="auto" placeholder="apodo"><input aria-label="estatura" placeholder="estatura"><input type="date" aria-label="cuándo"><button type="button" aria-label="quitar marca">×</button>'
let [a,b,t,r]=d.children
a.value=n;b.value=h?h/10+' cm':'';t.max=today();t.value=s
if(h)t.dataset.original=s
else{t.auto=true;t.oninput=()=>t.auto=false}
r.onclick=()=>{fresh();d.remove()}
F.append(d);return a
}
$('#add').onclick=()=>{
if(F.children.length==14)return I.textContent='en esta puerta caben catorce marcas.'
fresh();row().focus()
}
M.onclick=()=>{
if(start)visit()
if(!F.children.length){
if(!sample)v.forEach(o=>row(o.n,o.h,o.s))
if(F.children.length<14)row()
}
D.showModal();dates();D.scrollTop=0;$('#back').focus()
}
$('#new').onclick=()=>{
if(F.querySelector('input')&&!confirm('¿borramos estas marcas y empezamos de cero?'))return
F.replaceChildren();fresh();row().focus()
}
function dates(){
clearTimeout(dates.timer)
if(!D.open||document.hidden)return
let s=today()
for(let d of F.children){
let [n,h,t]=d.children
let old=t.dataset.original
t.max=old>s?old:s
if(t.auto&&!n.value&&!h.value&&t.value!=s)t.value=s
}
dates.timer=setTimeout(dates,60000-Date.now()%60000)
}
G.fit(D)
$('#back').onclick=()=>D.close()
D.oncancel=e=>{if(busy)e.preventDefault()}
function draft(){
let a=[],names=new Set
for(let d of F.children){
let [n,h,t]=d.children,s=n.value.trim().normalize(),x=height(h.value)
if(!s&&!h.value.trim())continue
names.add(s)
let y=!s||G.letters(s).length>18||names.size>6?n:!x||x<10||x>2750?h:!t.value||t.value>today()&&t.value!=t.dataset.original||t.value<'1000-01-01'?t:null
if(y){
I.textContent=y==n?'seis nombres, hasta 18 letras cada uno.':y==h?'¿revisas esa estatura? prueba con 124 cm o 4′ 1″.':'¿cuándo fue? hoy o antes.'
y.focus();y.setCustomValidity(I.textContent);y.reportValidity();y.setCustomValidity('');return
}
a.push([s,x,+t.value.replaceAll('-','')])
}
try{return [build(a),a]}catch{I.textContent=a.length?'apodos más cortos, por favor.':'primero una marca.'}
}
$('#look').onclick=()=>{
let a=draft()
if(!a)return
v=a[0];sample=false;D.close();pic=null;M.textContent='editar esta puerta'
t=0;A.click()
}
$('#send').onclick=()=>{
let a=draft()
if(a)G.send(url(a[1]),{info:I,box:B})
}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
V.onclick=async()=>{
if(file)return keep(file)
let a=draft()
if(!a)return
if(!movie)return I.textContent='prueba con el enlace'
fresh();busy=D.inert=true;clip=a[0]
try{
let r=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>V.textContent=round(100*p)+'%'})
file=new File([r.blob],'doorframe.mp4',{type:'video/mp4'});V.textContent='enviar o guardar'
}catch{I.textContent='el enlace sigue funcionando';V.textContent='reintentar'}
finally{busy=D.inert=false;clip=null;paint()}
}
if(location.hash||location.pathname.includes('/you/'))try{
v=build(G.read());sample=false;M.textContent='espalda recta'
}catch{bad="falta parte del enlace. igual hay regalo."}
v??=build(demo)
G.nap(()=>{drag=null;cancelAnimationFrame(raf);ac?.suspend().catch(()=>{})},g=>{dates();if(start)start+=g;ac?.resume().catch(()=>{});paint()})
window.onhashchange=()=>location.reload()
show();paint()
document.fonts.load('400 16px Jost').then(paint,paint)
})()
