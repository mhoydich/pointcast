/* A solemn agreement between two people about something small. Both sign with a finger, it gets a seal, and two hands hook little fingers over it: pointcast.xyz/pact/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,L=G.letters,D=$('dialog'),F=$('form'),I=$('#status'),B=$('#link'),[A,H,W,,U]=F.elements,
{min,max,sin,cos,PI}=Math,K=x=>min(1,max(0,x)),split=s=>s.split('|'),
ideas=split("llamarnos los martes|terminar el rompecabezas, cielo incluido|leer el mismo libro a kilómetro y medio de distancia|vernos bajo el reloj de la estación|mandarnos retratos malísimos por correo|turnarnos para elegir el camino más largo a casa|bailar mientras se secan las sábanas|esperarnos para ver el último episodio|ponerles nombre a todas las plantas de la casa|aprender la otra mitad del dueto|construir un fuerte con biblioteca|enseñarle al gato nuestra forma secreta de tocar la puerta|inventar un día festivo y celebrarlo|escribirle dos veces a la luna|cavar hasta encontrar una piedra que valga la pena|tomar doce fotos del mismo árbol|aprender tres constelaciones|mandarnos postales el primero de cada mes|ver un amanecer entero, tú y yo|guardar nuestros mejores chistes en un frasco"),
rules=split("ninguna de las partes podrá mencionar el karaoke.|la sopa cuenta.|el perro es testigo.|basta con asentir.|el martes se puede cambiar de día.|la luna no tiene voto.|los kilómetros no cuentan.|los bolsillos son privados.|la lluvia no cambia nada.|el primer intento es de práctica.|se permite el silencio.|un meñique tiene más autoridad que un pulgar.|todos los mapas son aproximados.|el gato podrá apelar.|no se revela el final.|se disculpa a quien se quede dormido.|no se levantará acta.|ir en pijama cuenta como ir de gala.|la pluma buena se queda aquí.|un fuerte se considera domicilio.|nadie tiene que cantar.|las erratas se quedan.|saludar con la mano cuenta como visita.|se admiten cláusulas absurdas.|los deseos siguen bajo sello.|los días perdidos aparecen después.|se admite un guiño.|el cielo es de las dos partes.|la rapidez no da puntos.|esta parte es muy pequeña."),
marks=split('estrella|cangrejo|búho|manos|caracol'),S=[rules,rules,rules,marks].map((r,i)=>{
let b=document.createElement('select')
b.setAttribute('aria-label',i==3?'sello':'cláusula '+(i+1))
r.forEach(x=>b.add(new Option(x)))
$('section').append(b);return b
})
let v,mode,ink,id,file,png,rec,ac,raf,hook=0
const intro=()=>['las partes, '+v[0]+' y '+v[1]+',','en uso de casi todas sus facultades, acuerdan lo siguiente.'],
until=()=>v[3]?'hasta '+v[3]:'hasta nuevo aviso',
terms=()=>v[4].map((x,i)=>i+1+'. '+rules[x]),
ctx=c=>c.getContext('2d'),inkColor='#183f7b'
function trace(c,s,n,f=1){
c.fillStyle=c.strokeStyle=inkColor;c.lineCap='round'
if(!f)return [12,36]
if(s=='*'){
c.font='italic 56px Georgia,serif';c.textAlign='center';c.fillText(L(n)[0],90,52,144)
return [106,40]
}
let x=12,y=36
for(let i=0;i<s.length*f;i+=3){
let a=parseInt(s.slice(i,i+3),36),w=a/11520|0
c.beginPath()
if(w)c.moveTo(x,y)
x=a%180;y=(a/180|0)%64
if(w){c.lineWidth=.8*w+.6;c.lineTo(x,y);c.stroke()}
else{c.arc(x,y,1.5,0,7);c.fill()}
}
return [x,y]
}
let base,model
function draw(c,t,w,h){
let [a,b,msg,,,k,r,l,m]=v,p='#fff1cc',g='#1b514e',o='#b68640',d='#882938',j=K((t-7)*2)
function box(f,...a){c.fillStyle=f;c.fillRect(...a)}
function path(f,s,z){
let q=new Path2D('M'+s)
if(z){c.lineWidth=z;c.strokeStyle=f;c.stroke(q)}
else{c.fillStyle=f;c.fill(q)}
}
function dot(f,x,y,r,h=r,u=0){c.beginPath();c.ellipse(x,y,r,h,u,0,7);c.fillStyle=f;c.fill()}
function text(s,y,z,f=g,x=0,u=310){
c.textAlign='center';c.direction=G.way(s);c.fillStyle=f;c.font=z+'px Georgia,serif';c.fillText(s,x,y,u)
}
function at(x,y,z=1,u=0){c.save();c.translate(x,y);c.rotate(u);c.scale(z,z)}
let end=()=>c.restore()
box('#182332',0,0,w,h)
let z=min(w/400,h/500)
at(w/2,h/2-250*z,z);c.beginPath();c.rect(-200,0,400,500);c.clip()
if(t>=0){
if(model!=v){
base=document.createElement('canvas')
base.width=1080;base.height=1350
draw(ctx(base),-2,1080,1350);model=v
}
c.drawImage(base,-200,0,400,500)
}else{
box(p,-200,0,400,500)
for(let i=0;i<2300;i++)box('#8a561511',199*sin(73*i),i%500,3,.8)
for(let i=0;i<4;i++){
let h=i%2?500:400
at(i==0||i==3?-200:200,i<2?0:500,1,i*PI/2)
for(let n of [6,8,22,25])box(n==22?o:g,n,n,h-2*n,.85)
for(let n=0;n<10;n++){
c.beginPath()
for(let x=15;x<h-14;x+=1)c.lineTo(x,15+5*sin(x*(.15+r%37/170)+n*.45)*cos(x*.047+n*.18+r))
c.strokeStyle=n%3?g:o;c.lineWidth=.43;c.stroke()
}
at(20,20);dot(g,0,0,13)
for(let n=0;n<12;n++)dot(p,0,0,1.6,11,n*PI/12)
dot(o,0,0,4);end();end()
}
if(t==-1){
box(g,-194,6,388,488)
box('#153839',-190,6,11,488)
for(let i of [18,21]){c.strokeStyle=o;c.strokeRect(-180+i,8+i,364-2*i,484-2*i)}
box(d,-200,225,400,37)
for(let i of [-1,1]){
box('#d26856',-200,243+i*14,400,2)
at(0,244,1,.61*i);path(d,'-10 0V88L0 77L10 88V0');end()
}
for(let i of [-1,1])dot('#ba4142',37*i,235,46,13,-i*.36)
for(let i of [-1,1])dot(d,40*i,234,32,7,-i*.36)
dot(o,0,244,14);dot('#8f4925',0,244,11);text('✦',251,21,p)
text('PRIVADO',141,24,p);text('para '+(m?a:b),352,30,p)
end();return
}
at(0,68)
path(g,'-34 -19Q-21 -12 0 -26Q21 -12 34 -19Q36 16 0 30Q-36 16 -34 -19')
path(o,'0 -23Q22 -9 31 -16Q33 15 0 27')
for(let i of [-1,1]){
c.save();c.scale(i,1)
let n=i<0?a:b,x=0
for(let u of n)x+=u.codePointAt(0)
path(o,'5 33Q70 31 82 -17M41 15Q73 2 118 5',1)
for(let j=0;j<8;j++){
let y=30-j*j*.83
dot(g,29+7*j,y-6,3,9+x%4,-.4)
dot(g,35+7*j,y,3,10,1+x%5/10)
}
end()
text(L(n)[0].toUpperCase(),8,23,p,i*14,21)
}
end()
text('pacto solemne',140,36)
intro().forEach((s,i)=>text(s,164+18*i,15))
let q=['']
c.font='italic 20px Georgia,serif'
for(let x of msg.split(/( )/).flatMap(x=>c.measureText(x).width>303?L(x):x)){
if(c.measureText(q.at(-1)+x).width>305)q.push('')
q[q.length-1]+=x
}
q.forEach((s,i)=>text(s.trim(),228+(i-(q.length-1)/2)*min(22,76/q.length),'italic '+min(20,72/q.length),d))
text(until(),274,14)
terms().forEach((s,i)=>text(s,290+i*15,13))
end();return
}
for(let i of [0,1]){
let x=i*170-85,f=K((t-.6-i*3)/2.6)
box(g,x-67,377,134,.8)
text(v[i],393,13,g,x,137)
at(x-65,328,.72)
let [X,Y]=trace(c,i?m:l,v[i],f)
if(t>=i*3.4&&t<(i?6.8:3.4)||!v[7+i]&&t>10&&(i==0||l)){
at(X,Y,1,-.24)
path(o,'0 0L20 -6V6Z')
box('#182434',17,-6,118,12);box(o,24,-6,4,12);box(o,86,-5,45,3)
end()
}
end()
}
if(m&&j){
at(0,424,1+2*(1-j)**2,-.08)
c.globalAlpha=j
for(let i of [-1,1]){
at(0,0,1,i*.54);path(d,'-10 0V64L0 55L10 64V0');box('#de6652',4,0,2,58);end()
}
dot('#642335',0,3,33)
for(let i=0;i<30;i++)dot('#ac2936',26*sin(i*2.3),26*cos(i*2.3),8+i%3)
dot('#73172b',0,0,28);dot('#e1634b',0,2,27);dot('#ac2936',0,0,25)
let stamp=[
'0 -17L4 -5H17L7 3L10 15L0 8L-11 15L-7 3L-17 -5H-4Z',
'-10 2C-10 -9 10 -9 10 2C10 12 -10 12 -10 2M-9 0L-16 -7V-13L-12 -9L-9 -13V-8L-13 -4M9 0L16 -7V-13L12 -9L9 -13V-8L13 -4M-10 2L-17 5M10 2L17 5M-9 6L-15 12M9 6L15 12M-4 -6V-9M4 -6V-9',
'-12 -14Q0 -7 12 -14Q14 18 0 14Q-14 18 -12 -14M-9 -3a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M1 -3a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M-2 2l2 3 2 -3',
'-16 -4L-7 -8L0 -6L-5 -1Q-4 2 2 -2L11 6L4 11L-16 3ZM0 -6L6 -8L16 -5V3L10 5M0 4L5 10M4 2L8 7',
'-16 9H9Q17 9 15 -5H9L6 5H-13ZM11 -5L8 -11M14 -5L16 -12M2 5C10 -15 -17 -16 -12 -1C-9 9 4 2 -2 -5Q-6 -8 -7 -2'][k]
path('#77192b',stamp,2.5);c.translate(0,1);path('#ffca79',stamp,1.55)
end()
let f=K((t-8.6)*2.5)*K((11.9-t)*2)
if(f>0){
for(let i of [-1,1]){
at(i*(265-151*f-126*f*K((t-9)*1.4)),430+3*i)
c.scale(-i,-i)
let h='-147 32V-8Q-115 -26 -82 -7L-59 -3Q-37 -2 -23 -15C-3 -38 26 -28 22 -2C20 14 4 11 6 -2C8 -17 -4 -15 -13 -4Q-58 47 -100 28Z'
path('#ffc492',h);path('#8c4229',h,1.6)
path('#b46c49','-65 2q8 6 8 13M-43 -2l4 9M-22 -11l6 6M9 2q6 4 10 0M-99 1q12 9 9 24M-91 0q13 6 12 23M-81 0q13 8 12 21',1)
box(g,-235,-21,128,60);box(p,-113,-18,9,54);dot(o,-123,23,4)
end()
}
}
}
end()
}
function sound(rate,live=false){
let b=new AudioBuffer({length:rate*(live?3:12),sampleRate:rate,numberOfChannels:1}),x=b.getChannelData(0)
for(let [i,f] of [196,294,392,494,587,784].entries())
for(let j=0;j<rate*1.6;j++){
let t=j/rate,u=t*6.283*f
x[Math.round(rate*((live?0:7)+.35+.136*i))+j]+=.11*min(1,t*80)*Math.exp(-4*t)*(sin(u)+.25*sin(2*u))
}
for(let i=0;i<x.length;i++)x[i]=Math.tanh(x[i]*2.3)
return b
}
window.PACT={seconds:12,draw,sound}
const calm=matchMedia('(prefers-reduced-motion:reduce)'),paint=t=>draw(ctx(sheet),t,1080,1350),
days=()=>{
let d=new Date()
return (Date.parse(v[3])-Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/864e5
}
function date(){
if(mode==5){
let d=days(),s=d<0?'venció. estuvo bien. ¿otra vez?':d==0?'último día':d?d+' día'+(d==1?'':'s')+' por delante':until()
if(say.textContent!=s)say.textContent=s
}
}
function watch(){
clearTimeout(watch.timer)
if(document.hidden)return
date()
watch.timer=setTimeout(watch,60000-Date.now()%60000)
}
watch()
function show(m){
mode=m
cancelAnimationFrame(raf)
B.hidden=true;I.textContent=''
go.hidden=!m
go.textContent=['','abrir','firmar como '+v[1],'enviar','unir meñiques',m==5&&returned?'compartir pacto':'devolver','firmar como '+v[0]][m]
film.hidden=pic.hidden=m!=5
make.hidden=m==4
make.textContent=m==3||m==6?'editar':'hacer un pacto'
say.textContent=['','para '+v[v[8]?0:1],'toca el papel para leer en letra grande','falta una firma','arrastra los meñiques hasta juntarlos','',''][m]
date()
sheet.setAttribute('aria-label',m==1?'abrir carpeta':m==4?'unir meñiques':'leer en letra grande')
sheet.style.touchAction=m==4?'none':'manipulation'
paint(m==1?-1:m==4?9:12)
}
let start
function seal(){
let t=(performance.now()-start)/1200
if(t>=1||calm.matches)return show(4)
paint(7+2*t);raf=requestAnimationFrame(seal)
}
let x
sheet.onpointerdown=e=>{
if(mode==4&&e.isPrimary){
hook=0
sheet.setPointerCapture(e.pointerId);x=e.clientX;id=e.pointerId
}
}
sheet.onpointermove=e=>{
if(mode==4&&id==e.pointerId){
hook=K(Math.abs(e.clientX-x)/sheet.clientWidth*4)
if(!calm.matches)paint(9+.72*hook)
}
}
sheet.onpointerup=sheet.onpointercancel=sheet.onlostpointercapture=e=>{
if(mode!=4||id!=e.pointerId)return
id=null
if(e.type=='pointerup'&&(hook>.85||Math.abs(e.clientX-x)<7))join(hook)
else paint(9)
hook=0
}
function join(h=0){
if(mode!=4)return
mode=7;go.disabled=true
let at=performance.now()
function meet(){
let t=(performance.now()-at)/1000
if(calm.matches||t>=1.35){go.disabled=false;show(5);return}
paint(9+.72*(h+(1-h)*sin(K(t/.42)*PI/2))+2.18*K((t-.78)/.57))
raf=requestAnimationFrame(meet)
}
meet()
}
sheet.tabIndex=0;sheet.setAttribute('role','button')
sheet.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)sheet.click()}}
sheet.onclick=e=>{
if(mode==4&&!e.detail)return join()
if(mode==1)return go.click()
if(mode!=4&&mode!=7)G.bigger([...intro(),v[2],until(),...terms()].join('\n'))
}
const open=f=>{
F.hidden=!f;$('article').hidden=f
D.setAttribute('aria-label',f?'hacer un pacto':'firma como en una tarjeta de cumpleaños, no como en un cheque. un garabato también cuenta como firma.')
D.showModal()
}
G.fit(D)
cancel.onclick=()=>D.close()
let n=0
pick.onclick=()=>W.value='prometemos '+ideas[++n%20]+'.'
for(let b of [A,H,W]){
b.dir='auto';b.setAttribute('aria-label',b==W?'pacto, hasta 90 caracteres':b.placeholder)
b.maxLength=b==W?600:20
}
make.onclick=()=>{
let [a,b,t,u,r,k]=v
let edit=mode==3||mode==6
A.value=edit?a:'';H.value=edit?b:'';W.value=t;U.value=edit?u:''
S.forEach((s,i)=>s.selectedIndex=i==3?k:r[i])
open(true)
}
F.onsubmit=e=>{
e.preventDefault()
let a=[A,H,W].map(b=>b.value.trim().replace(/\s+/g,' '))
if(a.includes(''))return [A,H,W][a.indexOf('')].focus()
if(L(a[2]).length>90||G.write(a).length>1060)return alert('un poco más corto, por favor. hasta 90 letras.')
let d=new Date()
if(U.valueAsNumber<Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))return alert('de hoy en adelante, por favor')
if(U.value&&U.value.length!=10)return alert('cuatro cifras para el año, por favor')
let [i,j,k,h]=S.map(s=>s.selectedIndex)
if(new Set([i,j,k]).size<3)return alert('elige tres cláusulas distintas')
returned=false
v=[...a,U.value,[i,j,k],h,Math.floor(Math.random()*1e7),'','']
file=png=null;film.textContent='en video';pic.textContent='guardar imagen'
D.close();show(6)
}
let y,last,timer
function pen(wet=false){
let c=ctx(pad)
c.setTransform(3,0,0,3,0,0);c.clearRect(0,0,180,64);c.save()
trace(c,ink,v[mode==6?0:1])
sign.disabled=!ink||id!=null
let title=ink.length>=1050?'sin tinta · firmar':'firmar'
if(sign.textContent!=title)sign.textContent=title
if(wet){
c.globalAlpha=.7;c.translate(0,-.68)
trace(c,ink,'')
clearTimeout(timer);timer=setTimeout(()=>pen(),350)
}
c.restore()
}
function point(e,down){
let r=pad.getBoundingClientRect(),a=Math.round(K((e.clientX-r.left)/r.width)*179),b=Math.round(K((e.clientY-r.top)/r.height)*63),
d=Math.hypot(a-x,b-y)
if(!down&&d<1.7)return
let w=down?0:1+Math.floor(2.99*K(1-2*d/max(1,e.timeStamp-last)))
ink+=(w*11520+b*180+a).toString(36).padStart(3,'0')
x=a;y=b;last=e.timeStamp
if(ink.length>=1050)id=null
}
pad.onpointerdown=e=>{
if(id!=null||!e.isPrimary||e.button||ink.length>=1050)return
if(ink=='*')ink=''
pad.setPointerCapture(id=e.pointerId);point(e,true);pen(true)
}
pad.onpointermove=e=>{
if(id!=e.pointerId)return
for(let p of e.getCoalescedEvents?.()||[])if(id!=null)point(p,false)
if(id!=null)point(e,false)
pen(true)
}
pad.onpointerup=pad.onlostpointercapture=pad.onpointercancel=e=>{
if(id!=e.pointerId)return
if(e.type=='pointerup')point(e,false)
id=null;pen(true)
}
initial.onclick=()=>{id=null;ink='*';pen()}
clearIt.onclick=()=>{id=null;ink='';pen()}
go.onclick=()=>{
if(mode==1){
show(v[8]?5:2)
if(!calm.matches)sheet.animate({transform:['perspective(900px) rotateY(-54deg)','none']},350)
return
}
if(mode==3||mode==5)return G.send(location.origin+'/es/pact/you/#'+G.write(v),{info:I,box:B})
if(mode==4)return join()
clearIt.click();open(false)
}
sign.onclick=()=>{
id=null;D.close()
if(mode==6){v[7]=ink;show(3);return}
v[8]=ink
try{history.replaceState({signed:true},'','#'+G.write(v))}catch{}
mode=7;go.disabled=true;make.hidden=true;say.textContent='queda pactado.'
try{
G.close(ac)
let a=ac=new AudioContext(),s=a.createBufferSource()
let stop=()=>{if(ac===a){G.close(a);ac=null}}
a.onstatechange=()=>{if(a.state=='interrupted')stop()}
s.onended=stop;a.resume().catch(stop)
s.buffer=sound(ac.sampleRate,true);s.connect(ac.destination);s.start()
}catch{}
go.disabled=false;go.hidden=true;start=performance.now();seal()
}
let opts={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opts,sound:true})).ok)rec=m}).catch(()=>{})
async function keep(f){
let files=[f]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(f);a.download=f.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
pic.onclick=()=>{
if(png)return keep(png)
film.disabled=pic.disabled=make.disabled=true
sheet.toBlob(b=>{
film.disabled=pic.disabled=make.disabled=false
if(b){png=new File([b],'pact.png',{type:b.type});pic.textContent='guardar imagen'}
else I.textContent='reintentar'
})
}
film.onclick=async()=>{
if(file)return keep(file)
if(!rec)return I.textContent='prueba con la imagen.'
film.disabled=make.disabled=pic.disabled=go.disabled=true
try{
let r=await rec.film({...opts,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>film.textContent=Math.round(100*p)+'%'})
file=new File([r.blob],'pact.mp4',{type:'video/mp4'});film.textContent='enviar el video'
}catch{film.textContent='reintentar';I.textContent='la imagen sigue funcionando.'}
film.disabled=make.disabled=pic.disabled=go.disabled=false
}
let returned=false
function load(){
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read(),[x,y,t,u,r,k,z,l,m]=a
if(!Array.isArray(a)||a.length!=9||[x,y,t].some((s,i)=>typeof s!='string'||!s.trim()||(i==2?L(s).length>90:s.length>20))||
typeof u!='string'||u&&new Date(u).toISOString().slice(0,10)!=u||
!Array.isArray(r)||r.length!=3||new Set(r).size!=3||[...r,k,z].some((n,i)=>!Number.isInteger(n)||n<0||n>=[30,30,30,5,1e7][i])||
!l||[l,m].some(s=>typeof s!='string'||s!='*'&&(s.length>1050||!/^([a-z0-9]{3})*$/.test(s)||s&&(parseInt(s.slice(0,3),36)>=11520||s.match(/.../g).some(a=>parseInt(a,36)>=46080))))||G.write(a.slice(0,7)).length>1200)throw 0
returned=!!m&&!history.state?.signed
v=a;show(1);return
}catch{showSample();I.textContent="falta parte del enlace. igual hay regalo.";return}
showSample()
}
function showSample(){
v=['jo','sam','prometemos llamarnos los martes.','',[0,1,2],0,456,'2yajhuip0j8kne8p6wpbhohbniglc1mzsntvnk5m1dl79lc1mgali3','29wit7isvkb5lf3mjxndzohgogumf9lvjno5nohm0onollw3njym6dnp9m6qnunmmf']
show(0)
}
G.nap(()=>{id=null;if(D.open&&F.hidden)pen();hook=0;G.close(ac);ac=null},watch)
onhashchange=()=>location.reload()
load()
})()
