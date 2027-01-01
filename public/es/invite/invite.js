/* An invitation to a table seen from above. They pull out the chair for yes or turn the plate over for no, and the answers collect on the phone of whoever asked: pointcast.xyz/invite/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),H=$('#hint'),J=$('#guests'),F=$('#film'),I=$('#status'),B=$('#link'),G=GIFT,L=G.letters,
[P,W,T,A,N,Q,U,R,S]= $('form').elements,
split=s=>s.split('|'),lines=split("no traigas nada. ven tú. bueno, trae hielo.|te guardé el pedazo de la orilla.|de todos modos habrá pay.|quédate diez minutos o hasta el desayuno.|podemos sentarnos en los escalones.|ven temprano a probar cosas.|ya saqué los platos buenos.|ven como estés. yo también.|tú eliges la música.|extraño tu risa en esta sala.|trae al perro también.|sin discursos. tenedores diminutos.|la puerta se atora. empuja con el hombro.|me gustaría que te sentaras a mi mesa.|ya sé que mañana hay clases.|ya nos toca vernos.|no hay dos sillas iguales.|dejaré la luz encendida.|ven a ayudarme a terminar el pastel.|ha pasado demasiado tiempo desde el martes pasado."),zone=()=>Intl.DateTimeFormat().resolvedOptions().timeZone,
id=()=>crypto.getRandomValues(new Uint32Array(3)).join(''),hour=36e5,
{min,max,sin,cos,PI}=Math,E=x=>x<0?0:x>1?1:x*x*(3-2*x)
let v,reply,answer,guests=[],times,past,start,frame,hand,pull=0,flip=0,file,movie,busy,j=0
for(let s of split("cena|un cumpleaños|fin de año|un paseo|noche de cine|el partido|ayúdame con la mudanza y pongo la pizza|con mis palabras"))P.add(new Option(s))
for(let s of split("la cocina|una manta en el parque|una fogata en la playa|un escritorio con globos|una mesa larguísima"))U.add(new Option(s))
function when(t,z){
let fmt=(d,o)=>new Date(d).toLocaleString('es-MX',{timeZone:z,...o}).toLowerCase(),
day=d=>Date.parse(new Date(d).toLocaleDateString('sv-SE',{timeZone:z}))/864e5,
n=z==zone()?day(t)-day(Date.now()):7
return (n==0?'hoy':n==1?'mañana':(n>1&&n<7?'este ':'')+fmt(t,n>1&&n<7?{weekday:'long'}:{weekday:'short',month:'short',day:'numeric',year:'numeric'}))+' a las '+fmt(t,{hour:'numeric',minute:'2-digit'}).replace(':00','')
}
function clock(){
let [,,t,z]=v,l=zone()
times=[when(t,l)]
if(z!=l){times[0]+=' aquí';times.push(when(t,z)+' · '+z.split('/').pop().replaceAll('_',' '))}
past=Date.now()>=t+2*hour
if(past)hand=anim=null
}
function draw(c,t,w,h,live=false){
let [,what,,,where,line,k,name]=v,s=min(w/360,h/500),a=E((t-.5)/1.1),u=E((t-1.6)/1.65),b=E((t-3)/1.4),end=live&&past,
iv='#fff4cf',ink='#303652',red='#ae3c2d',gold='#ffc365',blue='#246078',
save=(x,y,r=0)=>{c.save();c.translate(x,y);c.rotate(r)},pop=()=>c.restore(),
box=(f,...p)=>{c.fillStyle=f;c.fillRect(...p)},
o=(f,x,y,r,h=r,d=0)=>{c.beginPath();c.ellipse(x,y,r,h,d,0,7);c.fillStyle=f;c.fill()},
grad=(x,y,...l)=>{let g=c.createLinearGradient(0,0,x,y);l.forEach((f,i)=>g.addColorStop(i/(l.length-1),f));return g},
path=(p,f,n)=>{let q=new Path2D('M'+p);if(n){c.strokeStyle=f;c.lineWidth=n;c.stroke(q)}else{c.fillStyle=f;c.fill(q)}return q},
txt=(m,y,n,f=ink,r=241)=>{
c.font=n>24?'italic '+n+'px Georgia,serif':'500 '+n+'px Jost,system-ui'
c.fillStyle=f;c.direction=G.way(m);c.fillText(m,0,y,r)
}
save(w/2,h/2);c.scale(s,s);c.translate(0,-250);c.textAlign='center'
box(grad(90,490,['#a65131','#758350','#1e4356','#7e5062','#495944'][k],'#301c25'),-900,-900,1800,2300)
for(let i=0;i<980;i++)box(i%2?'#ffcc7518':'#17042617',i*37%460-300,i*107%607-50,156,.9)
if(k==2)for(let i=-220;i<220;i++){
let y=325+39*sin(i*.017)+8*sin(i*.06+t)
box('#e9ad70',i,y,1,610);box('#fff9',i,y-7,1,9)
}
if(k==1)for(let i=1;i<42;i++){
let x=159*sin(7*i),y=483*cos(11*i)
for(let j=0;j<5;j++)o(iv,x+4*sin(j*1.26),y+4*cos(j*1.26),3)
o(gold,x,y,3)
}
if(u<1){
save(0,255+240*u,-.08*(1-u))
box('#44192677',-144,-81,302,193)
box(iv,-148,-92,296,192)
save(0,-91);c.scale(1,2*a-1)
c.clip(path('-148 0L0 -111L148 0',a<.5?'#ffdc99':blue))
if(a>.5)
for(let i=0;i<7;i++)for(let x=-6+i;x<=6-i;x++){
o(gold,x*21,-9-i*14,4)
o('#aec69a',x*21+6,-14-i*14,5,2,-.6)
}
pop()
path('-148 -91L0 23L148 -91V100H-148','#e2a969')
path('-148 100L0 -6L148 100','#ffe1a7')
o(red,0,13,26);o('#83272b',0,13,20);txt('♥',21,21,gold)
pop()
}
if(!u)return pop()
save(0,250+100*(1-u),.09*(1-u));c.scale(u,u);c.translate(0,-250)
let f=[blue,red,'#167471','#a44359','#46603f'][k],linen=['#ffedc7','#ffeada','#f9d9a0','#ffead8','#efe3bc'][k]
if(k==3)for(let x of [-151,150]){
path(x+' 60v170',iv,1);o(x<0?red:blue,x,48,36,45);o('#fff9',x-15,28,6,11,.5)
}
let y=k==4?-250:40
box('#180d2490',-144,y+9,304,380-y+50)
box(linen,-151,y,302,422-y)
for(let i=-145;i<150;i+=k==1?18:3){
box(k==1?'#b83c2314':'#a3743510',i,y,k==1?9:1,422-y)
if(k==1)box('#b83c2314',-151,i+222,302,9)
}
for(let x of [-1,1]){
box(f,x*137,y,3,422-y);box(f,x*142,y,1,422-y)
for(let i=0;i<18;i++)o(f,x*131,62+i*20,2,5,x*.6)
}
if(!end){
if(k==4)for(let x of [-110,110])for(let y=-236;y<0;y+=86){
o(f,x,y,40);o(iv,x,y,37);o('#d5b68c',x,y,26)
}
for(let x of [-1,1]){
save(x*(157+88*(1-b)),361,x*1.57)
o('#62261f55',3,4,38);o(f,0,0,38);o(iv,0,0,35);o(f,0,0,30);o(linen,0,0,29)
o('#50132533',-44,41,17);o('#597978',-46,39,16);o(iv,-46,39,14);o('#b74c32',-46,39,11);o('#fffc',-51,35,3)
pop()
}
save(0,370+150*(1-b),.04)
path('-59 30v-44M-65 -30v16h12v-16M-59 -30v16M58 -30v60M58 -30q-9 7 -6 27h6',ink,3)
pop()
save(-69,55-160*(1-b),-.34)
o('#451b2244',6,10,55,25);o('#86391e',0,0,53,24);o('#df883c',0,-3,51,22);o('#f6ac56',-5,-7,44,15)
for(let x of [-29,-9,11,31])o(iv,x,-5,4,13,.57)
pop()
save(34,58-150*(1-b))
o('#74333366',6,6,21);o(blue,0,0,22);o('#78a6aa',0,0,19);o(iv,0,0,16);o('#fff',-10,-7,4)
pop()
save(96,55)
o('#71362855',6,6,23);o('#ae6535',0,0,22);o(gold,0,0,19);o(iv,0,0,14)
let g=c.createRadialGradient(0,-8,0,0,-8,81)
g.addColorStop(0,'#ffac39');g.addColorStop(1,'#ffa32200')
o(g,0,-8,81)
for(let i=0;i<(k==2?7:1);i++)o(i%2?'#ff7225':iv,8*sin(i*4),-10-i,5,12+i,.4*sin(t*4+i))
pop()
let d=live?pull:E((t-8)/2),m=live?flip:0
save(0,428+38*d+110*(1-E(t-4)))
for(let x of [-48,42])box('#854026',x,-26,7,47)
o('#482128',0,8,64,28);o('#b55d33',0,3,64,28);o('#ffbc63',0,-2,63,25);o('#a04b2b',0,-4,56,19)
save(0,0,-.04);box(iv,-47,-15,94,30);txt(name,6,17,ink,88);pop();pop()
save(160*(1-E(t-3.7)),367)
o('#55213155',6,5,45)
c.scale(1,Math.abs(cos(m*PI)))
o(f,0,0,45);o('#fffbed',0,0,42);o(f,0,0,36);o(iv,0,0,34)
for(let i=0;i<18;i++){c.rotate(PI/9);o(f,0,29,1.6,3,.6)}
if(m>.5){o(f,0,0,19);o(iv,0,0,16);txt('×',6,20)}
else{path('-14 9L14 -9',f,2);for(let i=-1;i<=1;i++)o(f,i*7,-5-i*5,3,7,-.5);o(red,13,-9,5)}
pop()
}
c.globalAlpha=E((t-4)/1.3)
function words(m,y,n,l,r){
let a=G.fold(m,l,r)
a.forEach((p,i)=>txt(p,y+(i-(a.length-1)/2)*n,n))
}
words(what,124,L(what).length>17?24:32,20,2)
let date=o=>new Date(v[2]).toLocaleString('es-MX',{timeZone:v[3],...o}).toLowerCase()
let labels=live?times:[date({weekday:'short',month:'short',day:'numeric',year:'numeric'}),date({hour:'numeric',minute:'2-digit',timeZoneName:'short'})]
labels.forEach((p,i)=>txt(p,173+i*20,19,f))
words(where,229,16,22,3)
words(line,289,14,26,4)
if(live&&!end)guests.slice(1).filter(x=>x[1]).slice(0,10).forEach(([n],i)=>{
save(i%2?151:-151,107+51*(i>>1),i%2?1.58:-1.58)
o(f,0,4,25,22);o(iv,0,0,22);txt(n,4,13,ink,41);pop()
})
pop();pop()
}
function sound(rate){
let b=new AudioBuffer({sampleRate:rate,length:rate*12,numberOfChannels:1}),x=b.getChannelData(0),r=4
for(let [p,f] of [[.7,0],[2,0],[3.9,808],[4.6,583],[8.4,296],[9,440],[9.6,520]])
for(let i=0;i<rate*1.6;i++){
let t=i/rate,a=t*f*6.28
x[Math.round(p*rate)+i]+=f?.14*E(t*100)*Math.exp(-4*t)*(sin(a)+.3*sin(2.01*a)):.08*((r=r*16807%2147483647)/2147483647-.5)*sin(t*PI/.8)**6*E(.8-t)
}
for(let i=0;i<x.length;i++)x[i]=Math.tanh(x[i]*3)
return b
}
window.INVITE={seconds:12,draw,sound}
let bad,calm=matchMedia('(prefers-reduced-motion:reduce)'),now=()=>performance.now()/1e3,anim
function paint(){
cancelAnimationFrame(frame)
if(busy||document.hidden)return
let t=calm.matches?12:now()-start
if(answer){
let a=E(t-5)
pull=answer[1]?a:0;flip=answer[1]?0:a
}
if(anim){
let [yes,time,d]=anim,x=calm.matches?1:E((now()-time)/.53)
if(yes)pull=d+(1-d)*x
else flip=d+(1-d)*x
if(x==1&&(calm.matches||now()-time>=.88)){anim=null;edit(yes)}
}
draw(C.getContext('2d'),t,C.width,C.height,true)
if(t<6.1||anim)frame=requestAnimationFrame(paint)
}
function size(){
C.width=C.clientWidth*2;C.height=C.clientHeight*2;paint()
}
function refresh(){
clock()
$('#ask').hidden=past||!!answer
$('#cal').hidden=past
H.textContent=bad?"falta parte del enlace. igual hay regalo.":past?'ya solo quedan migas. gracias por la compañía.':answer?'alrededor de la mesa':'saca la silla o dale la vuelta al plato'
C.setAttribute('aria-label',[v[7],v[1],...times,v[4],v[5]].join('. '))
size()
}
function choose(yes){
if(past||answer||anim||D.open)return
if(!calm.matches&&now()-start<5.3){start=now()-6;return paint()}
start=min(start,now()-6)
anim=[yes,now(),yes?pull:flip];paint()
}
$('#yes').onclick=()=>choose(true)
$('#no').onclick=()=>choose(false)
C.onpointerdown=e=>{
if(!e.isPrimary||e.button||anim)return
let r=C.getBoundingClientRect(),s=min(r.width/360,r.height/500),x=(e.clientX-r.left-r.width/2)/s,y=(e.clientY-r.top-r.height/2)/s+250
if(now()-start<4.5&&!calm.matches){start=now()-7;return paint()}
if(y>210&&y<269){hand=[e.pointerId,e.clientY,null,s];C.setPointerCapture(e.pointerId);return}
let plate=Math.hypot(x,y-367)<=45,chair=Math.hypot(x/65,(y-429)/34)<=1
if(!(plate||chair)||answer||past)return G.bigger(C.getAttribute('aria-label'))
e.preventDefault()
hand=[e.pointerId,e.clientY,!plate,s]
C.setPointerCapture(e.pointerId)
}
C.onpointermove=e=>{
if(e.pointerId!=hand?.[0]||calm.matches)return
if(hand[2]==null)return
if(hand[2])pull=E((e.clientY-hand[1])/hand[3]/40)
else flip=E(Math.abs(e.clientY-hand[1])/hand[3]/70)
paint()
}
C.onpointerup=e=>{
if(e.pointerId==hand?.[0]){let a=hand;hand=null;if(a[2]==null)return copy();choose(a[2])}
}
C.onlostpointercapture=e=>{if(e.pointerId==hand?.[0])reset()}
function reset(){hand=anim=null;pull=flip=0;size()}
async function copy(){
try{await navigator.clipboard.writeText(v[4]);H.textContent='lugar copiado'}
catch{prompt('copia el lugar',v[4])}
}
$('#copy').onclick=copy
function save(b,n){
let a=document.createElement('a')
a.href=URL.createObjectURL(b);a.download=n;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
$('#cal').onclick=()=>{
let [i,w,t,z,a,n]=v,stamp=d=>new Date(d).toISOString().replace(/[-:]|\.\d+/g,''),
esc=s=>s.replace(/[\\;,]/g,'\\$&').replace(/\r\n?|\n/g,'\\n'),
s=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//pointcast//invite//EN','BEGIN:VEVENT','UID:'+i+'@pointcast.xyz','DTSTAMP:'+stamp(Date.now()),'DTSTART:'+stamp(t),'DTEND:'+stamp(t+2*hour),'SUMMARY:'+esc(w),'LOCATION:'+esc(a),'DESCRIPTION:'+esc(n),'END:VEVENT','END:VCALENDAR',''].map(l=>{
let r='',j=0
for(let x of l){
let d=new TextEncoder().encode(x).length
if(j+d>75){r+='\r\n ';j=1}
r+=x;j+=d
}
return r
}).join('\r\n')
save(new Blob([s],{type:'text/calendar;charset=utf-8'}),'invite.ics')
}
let key,from=id(),event,guest='',current
const val=x=>x.value.trim(),local=d=>new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,16)
function fresh(){
file=null;F.textContent='en video';B.hidden=true;I.textContent=''
}
function edit(yes){
reply=yes!=null
$('#edit').hidden=F.hidden=T.disabled=$('#look').hidden=reply
S.hidden=!reply
if(reply&&current!==yes)S.value=''
R.required=reply
R.value=reply?v[7]:guest
R.placeholder=reply?'tu nombre':'nombre en la silla'
$('#send').textContent=reply?yes?'enviar un sí':"enviar un no":'enviar'
current=yes;fresh();D.showModal();D.scrollTop=0
}
G.fit(D)
P.onchange=()=>{W.hidden=P.selectedIndex!=7;if(!W.hidden)W.focus()}
$('#pick').onclick=()=>{N.value=lines[++j%20];fresh()}
$('#make').onclick=()=>{reset();edit()}
$('#back').onclick=()=>D.close()
$('#look').onclick=()=>{
let x=pack()
if(!x)return
v=x;answer=null;bad=false;guests=[];J.textContent=''
start=now();D.close();refresh()
}
let tap
D.ontouchstart=e=>{tap=e.touches.length==1?e.touches[0]:null}
D.ontouchend=e=>{
let x=e.changedTouches[0],b=e.target,a=tap;tap=null
if(a&&b.tagName=='BUTTON'&&e.cancelable&&Math.hypot(a.clientX-x.clientX,a.clientY-x.clientY)<10&&document.elementFromPoint(x.clientX,x.clientY)==b){
e.preventDefault();b.click()
}
}
D.oncancel=e=>{if(busy)e.preventDefault()}
D.onclose=()=>{if(!reply)guest=R.value;reset()}
$('form').oninput=e=>{
fresh()
let x=e.target,l=x==W?40:x==A||x==S?60:x==R?24:x==N?80:0
if(l&&!e.isComposing&&L(x.value).length>l){x.value=L(x.value).slice(0,l).join('');I.textContent=l+' letras como máximo'}
}
function pack(){
let t=new Date(T.value),w=W.hidden?P.value:val(W)
if(!reply){
let b=!w?W:!(t>Date.now())||local(t)!=T.value?T:!val(A)?A:null
if(b){
b.focus()
b.setCustomValidity(b==T?'elige una hora que aún no haya pasado':b==W?'¿qué se celebra?':'¿dónde nos vemos?')
b.reportValidity();b.setCustomValidity('');return
}
}
if(reply&&!val(R))return fail('tu nombre, por favor')
let a=[w,+t,zone(),val(A),val(N),U.selectedIndex]
if(!reply&&JSON.stringify(event?.slice(1,7))!=JSON.stringify(a))event=[id(),...a]
if(reply&&L(val(R)).length<=24){
let key='reply.'+v[0]+'.'+val(R).normalize().toLowerCase()
try{
from=sessionStorage.getItem(key)||id()
sessionStorage.setItem(key,from)
}catch{}
}
let x=reply?[...v,val(R),current,val(S),from]:[...event,val(R)]
if(!valid(x)||G.write(x).length>(reply?4095:3000))return fail('un poco más corto, por favor')
return x
}
function fail(s){I.textContent=s}
$('form').onsubmit=e=>{
e.preventDefault()
let x=pack()
if(x)G.send(location.origin+'/es/invite/you/#'+G.write(x),{info:I,box:B})
}
function valid(x){
let [i,w,t,z,a,n,k,g,r,y,m,q]=x,str=(s,l)=>typeof s=='string'&&L(s).length<=l,num=x=>typeof x=='string'&&/^\d{1,32}$/.test(x)
return Array.isArray(x)&&num(i)&&str(w,40)&&w.trim()&&Number.isSafeInteger(t)&&t>0&&t<2e14&&str(z,64)&&str(a,60)&&a.trim()&&str(n,80)&&Number.isInteger(k)&&k>=0&&k<5&&str(g,24)&&(x.length==8||x.length==12&&str(r,24)&&r.trim()&&typeof y=='boolean'&&str(m,60)&&num(q))
}
function table(){
key='invite.'+v[0]
let ok=true
try{let a=JSON.parse(localStorage.getItem(key)||'[]');guests=a.filter(x=>Array.isArray(x)&&valid([...v,...x]))}catch{ok=false}
guests=[answer,...guests.filter(a=>a[3]!=answer[3])]
try{localStorage.setItem(key,JSON.stringify(guests))}catch{ok=false}
J.textContent=guests.map(([n,y,m])=>n+(y?' · sí':" · no puedo")+'   '+m+'\n').join('')+(ok?'las respuestas se quedan solo en este teléfono.':'este navegador no pudo guardar la mesa.')
let b=document.createElement('button')
b.textContent='vaciar mesa';J.append(b)
b.onclick=()=>{
try{localStorage.removeItem(key)}catch{return H.textContent='no se pudo vaciar la mesa'}
history.replaceState(null,'','#'+G.write(v))
load()
}
}
function load(){
if(busy)return
D.close();J.textContent='';guests=[];answer=null;from=id()
let d=new Date();bad=false
d.setDate(d.getDate()+1);d.setHours(19,0,0,0)
T.value=local(d);N.value=lines[0];P.selectedIndex=U.selectedIndex=0;W.hidden=true;W.value=''
A.value=S.value=guest=''
v=[id(),'cena',+d,zone(),'la casita azul',lines[0],0,'jo']
if(location.hash||location.pathname.includes('/you'))try{
let x=G.read()
if(!valid(x))throw 0
when(x[2],x[3])
v=x.slice(0,8)
if(x.length==12){answer=x.slice(8);v[7]=answer[0];table()}
}catch{bad=true}
start=now()-(answer?4.8:0);hand=anim=null;pull=flip=0;refresh()
}
window.onhashchange=load;window.onresize=size;calm.onchange=paint
G.nap(()=>{if(hand)reset();cancelAnimationFrame(frame)},gap=>{start+=gap;if(anim)anim[1]+=gap;if(!busy)refresh()})
load()
function watch(){
if(!document.hidden&&!busy){
let a=times+past
clock()
if(a!=times+past)refresh()
}
setTimeout(watch,60000-Date.now()%60000)
}
watch()
document.fonts.load('500 19px Jost').then(paint,paint)
const opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opt,sound:true})).ok&&m).catch(()=>{})
F.onclick=async()=>{
if(file){
try{if(navigator.canShare?.({files:[file]}))return await navigator.share({files:[file]})}catch(e){if(e.name=='AbortError')return}
return save(file,file.name)
}
let x=pack()
if(!x)return
if(!movie)return fail('prueba con el enlace')
let old=v,hash=location.hash
v=x;clock();busy=$('form').inert=true;F.textContent='0%'
try{
let r=await movie.film({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=Math.round(100*p)+'%'})
file=new File([r.blob],'invite.mp4',{type:'video/mp4'});F.textContent='enviar el video'
}catch{fresh();fail('prueba con el enlace')}
finally{busy=$('form').inert=false;v=old;if(hash!=location.hash)load();else refresh()}
}
})()
