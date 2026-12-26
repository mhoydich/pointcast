/* The evening news does the weather for one person, the night before their day: an exam, a first day, an operation, a birthday. Up to five magnets on a wooden television, each with a place, an hour and a line, and the weather in each one comes out of the screen. The next day it goes back with what really happened. It says "not a real forecast" on the set, and it is not one: pointcast.xyz/weatherman/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),F=$('form'),I=$('form div[role]'),V=$('#film'),Y=$('#say'),M=$('#make'),A=$('#go'),B=$('[readonly]'),[P,T,U]=F.elements,
{abs,sin,cos,min,max,PI}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
calm=matchMedia('(prefers-reduced-motion:reduce)'),list=s=>s.split('|'),
sky=list('sol|lluvia|nieve|viento|niebla|nube|arcoíris|estrellas|confeti|amor|trueno|sopa'),
sets=list('examen|primer día|operación|cumpleaños|mudanza|partido|día libre|un martes cualquiera'),
middle=list("escritorio|0|vuelve la palabra que buscabas.|sala de profes|5|una nube idéntica a quien manda.|recuperación|9|pensando en ti todo el tiempo.|pastel|8|un pequeño incendio bajo control.|puerta nueva|6|gira la llave. se abre el cielo.|cancha|3|viento a favor de ida y de vuelta.|bañera|7|el teléfono está en otro municipio.|escritorio|1|aplausos leves del oeste."),
date=()=>{let d=new Date;return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5},
iso=n=>new Date(n*864e5).toISOString().slice(0,10),
preset=i=>[iso(date()+1),0,list("todo indica que te irá bien.|pronto sabrás dónde están las plumas buenas.|aquí estoy, cuando tengas ganas de hablar.|otra vuelta al sol.|cajas dispersas. despeja en primavera.|desde aquí se oyen los aplausos.|ni un despertador en el horizonte.|90 % de probabilidad de miércoles.")[i],['07:00','cuarto',4,'niebla hasta el café.'],['09:00',list('autobús|tren|coche|entrada|cajas|casillero|almohada|autobús')[i],[3,1,5,0,4,7,2,6][i],list('nervios. despeja a las diez.|lluvia de nombres nuevos.|yo también estaré en pie.|hoy sale el sol en tu honor.|¿en qué caja pusimos la tetera?|calcetines de la suerte a la vista.|cobija gruesa. caminos cerrados.|un asiento estupendo junto a la ventana.')[i]],['14:00',middle[i*3],+middle[i*3+1],middle[i*3+2]],['18:00',i==2?'junto a la cama':'sofá',i==2?9:11,i==2?'todo mi cariño.':'frente cálido. sopa.'],['22:00','cama',7,'despejado hasta la luna.']],
url=v=>location.origin+'/es/weatherman/you/#'+G.write(v),
str=(s,n)=>typeof s=='string'&&s.length<720&&G.letters(s).length<=n,
valid=v=>Array.isArray(v)&&v.length>=4&&v.length<=8&&[0,1].includes(v[1])&&str(v[0],10)&&/^\d{4}-\d\d-\d\d$/.test(v[0])&&iso(Date.parse(v[0])/864e5)==v[0]&&str(v[2],60)&&v.slice(3).every(a=>Array.isArray(a)&&a.length==4&&str(a[0],5)&&/^([01]\d|2[0-3]):[0-5]\d$/.test(a[0])&&str(a[1],24)&&a[1].trim()&&Number.isInteger(a[2])&&sky[a[2]]&&str(a[3],48))&&url(v).length<1100
let v=preset(0),clip,file,movie,busy,ac,mute,start,raf,pick=-1,stamp,diff,current,proof,placed
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read()
if(!valid(a))throw 0
v=a
}catch{Y.textContent="falta parte del enlace. igual hay regalo."}
let rows=v.slice(3),spots=[[72,131],[158,156],[71,190],[70,246],[158,222]],line=a=>[a[0],a[1],sky[a[2]],a[3]].filter(Boolean).join(' · ')
function clock(){
let old=current
let d=new Date
diff=Date.parse(v[0])/864e5-Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5
current=0
rows.forEach(([t],i)=>{
 if(!diff&&(new Date(v[0]+'T'+t)<=d||+t.replace(':','')<=d.getHours()*100+d.getMinutes()))current=i
})
$('#day').textContent=v[1]?'lo que pasó de verdad · '+v[0]:diff==-1?'el pronóstico era para ayer. ¿y cómo te fue de verdad?':diff<0?'el pronóstico era para el '+v[0]+'. ¿y cómo te fue de verdad?':diff==1?'mañana':diff?v[0]:'hoy'
if(!placed&&current!=old)pick=-1
M.textContent=proof?'editar y enviar':diff<0&&!v[1]?'responder':'haz uno'
}
function draw(c,t,w,h,live=false){
let a=live?v:clip||v,r=a.slice(3),n=r.length,d=min(2,8/n),real=t
if(!live&&t>1.5)t=1.5+(t-1.5)*2/d
let j=min(n-1,max(0,Math.floor((t-1.5)/2))),q=live?pick:j,
i=q>=0?q:t>2*n+1?current:j,[x,y]=spots[i],k=r[i][2],
quiet=live&&calm.matches,u=quiet?5.2:real,b=E(live?q<0?0:quiet?1:now()-stamp:real-max(7,2+(n-1)*d)),
wind=k==3?b:0,s=min(w/360,h/450),ink='#271d31',iv='#fff2cc',gold='#ffc04f',red='#ee6042',
box=(f,x,y,w,h,l=0)=>{c.fillStyle=f;c.beginPath();c.roundRect?c.roundRect(x,y,w,h,l):c.rect(x,y,w,h);c.fill()},
dot=(f,x,y,z,h=z,d=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,z,h,d,0,7);c.fill()},
at=(x,y,d=0)=>{c.save();c.translate(x,y);c.rotate(d)},pop=()=>c.restore(),
p=(f,d,l)=>{let o=new Path2D('M'+d);if(l){c.lineWidth=l;c.strokeStyle=f;c.stroke(o)}else{c.fillStyle=f;c.fill(o)}},
text=(m,x,y,z,w,f=iv)=>{c.font='700 '+z+'px Jost,system-ui';c.direction=G.way(m);c.textAlign='center';c.fillStyle=f;c.fillText(m,x,y,w)},
glow=(x,y,z,f)=>{let g=c.createRadialGradient(x,y,0,x,y,z);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');dot(g,x,y,z)}
at(w/2,h/2);c.scale(s,s);c.translate(-180,-225);c.lineCap='round'
box('#356062',-500,-500,1400,1400)
for(let i=0;i<18;i++)for(let j=0;j<21;j++){
let x=i*22,y=j*19
dot('#507874',x,y,4,8,.7);dot('#224954',x+8,y,4,8,-.7)
}
box(ink,-500,365,1400,500)
box('#994849',-500,377,1400,500)
for(let i=0;i<420;i++)box('#ffbf643d',i*47%359,378+i*37%73,7,2)
dot('#35192ea6',185,400,168,22)
for(let x of [52,308]){
at(x,342,x>100?-.26:.26);box(ink,-8,0,16,69);box(gold,-8,60,16,9);pop()
}
p(ink,'105 0L160 93L226 6',4)
for(let j=-2;j<3;j++){
at(j*18,0,-.14-wind*(.25+.19*sin(4*u+j*.2)))
box(j%2?'#bc5737':'#e88148',-12,-40,24,400,11)
box('#ffbf77',-10,0,2,355);pop()
}
at(288,69,wind*.41*sin(u*5))
for(let j=-4;j<=4;j++)dot(j%2?'#97ae53':'#224538',j*9,-22+abs(j)*4,10,36,j*.34)
box('#df7547',-23,-12,46,37);box(gold,-26,-15,52,7);pop()
box(ink,10,88,344,272,20)
box('#b36b42',11,82,338,269,18)
box('#f1b373',19,84,321,3)
for(let j=0;j<87;j++)box('#63253344',16+j%4,90+3*j,324,1)
box(ink,19,94,270,234,25)
box('#d69254',295,94,46,234,7)
for(let j=0;j<19;j++)box(ink,301,222+j*5,34,3)
for(let y of [128,185]){
dot(ink,318,y,21);dot(iv,318,y,17);dot('#513844',318,y,14)
at(318,y,y==128?-1+E(t*4)*1.8:2);box(gold,-2,-16,4,15);pop()
}
dot(t?red:ink,318,339,4)
for(let j=0;j<12;j++){at(318,128,j*PI/6);box(iv,-.6,-20,1.2,3);pop()}
at(0,0);box('#142433',26,101,256,220,21);c.clip()
if(!t){
p('#ffffff0c','26 101H176L61 321H26')
text('↻',249,142,27,32,gold)
}else{
at(154,211);c.scale(.01+.99*E(t*2),.01+.99*E((t-.34)*1.7));c.translate(-154,-211)
box('#206189',26,101,256,220)
p('#77afa2','18 147Q88 67 165 125T178 202L203 258L123 282L19 247')
for(let j=0;j<7;j++){
at(95,189,j*.16);p('#dff1b77a','-'+(52+j*10)+' 0q54 -123 121 -48t-34 113t-87 -65',1);pop()
}
for(let j=0;j<7;j++)dot(red,36+j*18,217+38*sin(j*.24),9)
p('#223449','27 217Q143 284 167 257V310H25')
at(238,190)
p('#62372d','-42 80L-33 22Q0 6 32 22L48 80')
p(iv,'-18 18H16L0 62')
p(red,'-6 23H6L3 31L7 47L0 61L-7 47L-3 31')
p('#ae6b3e','-27 21L0 67L-29 40L-20 34H-32M25 21L0 67L26 41L18 34H31')
for(let x of [-23,23])dot(ink,x,-28,12)
dot('#c37742',0,-8,32,31)
dot('#ffce84',-7,4,20,14);dot(ink,-9,0,8,5)
box(ink,-28,-18,49,2)
for(let x of [-17,8]){
dot(ink,x,-14,12);dot(iv,x,-14,10);dot(ink,x-3,-14+(y-180)/25,4)
}
p(ink,'-14 11L-5 10',2)
pop()
p('#754430','232 253L197 223',18)
let [X,Z]=spots[max(0,i-1)],e=pick<0&&live&&t<2*n||!live?E((t-1.5-j*2)*3):1
p(ink,'196 222L'+(X+(x-X)*e)+' '+(Z+(y-Z)*e),3)
dot(gold,196,222,9)
function badge(k,x,y,z){
at(x,y);c.scale(z,z)
dot(ink,1,3,15);dot(iv,0,0,15);dot('#254270',0,0,13)
if(!k||k==2){
for(let j=0;j<8;j++){
c.rotate(PI/4)
p(k?iv:gold,k?'0 0V10M-3 6L0 8L3 6':'0 8V10',1.6)
}
if(!k)dot(gold,0,0,6)
}else if(k==5||k==1){
for(let x of [-5,0,5])dot(iv,x,x?0:-3,4)
if(k==1)for(let x of [-4,1,6])dot('#7ddaff',x-1,7,1,2,.4)
}else text('   ≋☰ ∩✦※♥ϟ♨'[k]+'\uFE0E',0,6,18,21,k==9?red:gold)
pop()
}
r.forEach(([h,m,l],j)=>{
let [x,y]=spots[j],f=E((t-1.5-j*2)*2)
if(live&&placed){
if(!placed[j]){
f=0;dot(ink,x,y,14);text('+',x,y+6,21,25)
text(m,x,y+24,12,72)
}else f=quiet?1:E((now()-placed[j])*3)
}
if(f){
box(i==j?gold:ink,x-38,y+13,76,15,5)
text(m,x,y+24,12,72,i==j?ink:iv)
badge(l,196+(x-196)*f,222+(y-222)*f-29*sin(f*PI),1+.4*sin(PI*f))
}
})
box(ink,25,274,259,48)
text(r[i][0]+'   '+r[i][1],154,286,12,232,gold)
text(r[i][3],154,301,14,245)
box('#994041',26,305,256,16)
text(a[2],quiet?154:154+256*(1-E(u/4)),317,13,248)
for(let j=102;j<321;j+=3)box('#06012a1c',25,j,257,1)
pop()
c.globalAlpha=1-E(t-.3);box(iv,153-127*E(t*2),209,3+254*E(t*2),4)
}
pop()
text('no es un pronóstico real',154,343,11,200)
if(b){
if(b<1){
glow(x,y,23+100*b,'#ffda8955')
for(let j=0;j<24;j++)dot(iv,x+b*287*sin(j*4),y+b*211*cos(j*4),2*(1-b))
}
c.globalAlpha=b
if(!k){
glow(73,55,255,'#ffa239bb')
for(let j=0;j<12;j++){
at(73,55,j*.524+u*.08)
p('#ffec9833','0 0L-24 255H24Z');pop()
}
dot(iv,73,55,26)
}
if(k==6)for(let j=0;j<6;j++){
c.strokeStyle=['#f75','#fb6','#fe8','#9db','#6ad','#a9d'][j]
c.lineWidth=7;c.beginPath();c.arc(174,184,171-7*j,PI,2*PI);c.stroke()
}
if(k==10){
glow(182,25,239,'#b599ff99')
p(iv,'201 -5L138 42H174L127 85L213 32H174Z')
}
if(k==11){
dot('#653046',202,423,69,9)
p('#5abcb3','144 391C155 440 241 440 252 391')
dot(iv,198,391,54,10);dot('#e66031',198,390,49,8)
for(let i=-1;i<=1;i++){
at(198+19*i,388+4*sin(u*3+i))
p('#ffeedd99','0 0Q-16 -12 0 -23T0 -49',3);pop()
}
}
for(let j=0;j<79;j++){
let x=j*89%290+29,d=(j*.293+u*(k==1?1.6:.29))%1,y=321+d*110
if(k==1){
let h=393+j%45
if(y<h)dot('#b6efff',x,y,1,7,.08)
else if(y<h+20){
dot('#afffffaa',x,h,(y-h)*.56,1.4)
for(let i of [-1,1])dot(iv,x+i*(y-h)/3,h-5*sin((y-h)*.15),1)
}
}
if(k==2){
dot(iv,x,84-j%6,7,b*(6+j%4))
dot(iv,x+13*sin(d*6+j),89*d,1+j%3)
}
if(k==3&&j<18){
at(d*415-35,43+35*sin(d*5+j)+340*(j%2),u+j)
dot(j%2?gold:'#e66234',0,0,6,2);pop()
}
if(k==4&&j<16)dot('#fff9dc42',x+69*sin(j+u*.47),397+33*sin(j*9),98,29)
if(k==5&&j<12){
let h=117+j*13+38*sin(u)
dot('#8199b3',h,56,22,19+9*sin(j))
dot(iv,h,49,22,19+9*sin(j))
}
if(k==7){
let y=j*61%450
if(y<87||y>352){glow(x,y,17,'#ffc55499');text('✦',x,y+4,11+5*sin(u*3+j),20)}
}
if(k==8)box([red,iv,gold][j%3],x+20*sin(u+j),d*450,4,5*sin(u*5+j))
if(k==9&&j<16)text('♥',x,450-d*423,13+7*sin(u+j),23,j%2?red:'#ffb599')
}
}
pop()
}
function sound(rate,l=-1){
let b=new AudioBuffer({sampleRate:rate,length:rate*12,numberOfChannels:1}),x=b.getChannelData(0),s=71,g=0
for(let i=0;i<x.length;i++){
let t=i/rate,r=(s=s*16807%2147483647)/1073741824-1,j=Math.floor(t*5),a=t%.2,d=t-7
g+=.18*(r-g)
if(t<.9)x[i]=(.2*g+.06*sin(t*(467+810*t)))*E(1-t)
if(j>=4&&j<10)x[i]+=.16*sin(a*[1644,2072,2463,3288,2463,4144][j-4])*E(a*90)*E(1-a*5)
let z=clip||v,n=z.length-3,b=min(2,8/n),p=l<0?b:2,h=t-1.5-.225*p
if((l<0||l==12)&&h>=0&&h<(l<0?n:5)*p)x[i]+=r*.2*Math.exp(-46*(h%p))
if(l>=0&&l<12&&t<.12)x[i]=.19*sin(t*1600)*Math.exp(-32*t)
if(l<0)d=t-max(7,2+(n-1)*b)
if(d>=0&&(l<0?z.at(-1)[2]:l)==1)x[i]+=(g*.29+r*.08*sin(49*d)**20)*E(d*3)*E(12-t)
}
return b
}
window.WEATHERMAN={seconds:12,draw,sound}
function hush(){G.close(ac);ac=null}
let cache=[]
function warm(){
for(let k of [0,1,12])cache[k]=sound(24000,k)
}
setTimeout(warm,50)
function play(k){
hush()
if(mute)return
try{
ac=new AudioContext()
ac.resume().catch(()=>{})
ac.onstatechange=()=>{if(ac?.state=='interrupted')hush()}
let s=ac.createBufferSource()
s.buffer=cache[k==1||k==12?k:0]||sound(24000,k);s.connect(ac.destination)
s.onended=()=>{if(ac==s.context)hush()}
s.start(0,k==1?7:0,k==1?5:k==12?rows.length*2+.4:.15)
}catch{}
}
let keys=spots.map((_,i)=>{
let o=document.createElement('button'),[x,y]=spots[i]
o.style.left=x/3.6+'%';o.style.top=(y+5)/4.5+'%'
o.onclick=()=>{
if(!rows[i])return
pick=i;stamp=now()
if(placed)placed[i]=stamp
play(rows[i][2]);paint()
}
$('main').append(o);return o
})
function paint(){
cancelAnimationFrame(raf)
if(document.hidden||G.reading())return
let t=start?calm.matches?14:now()-start:0
draw(C.getContext('2d'),t,C.width,C.height,true)
keys.forEach((o,i)=>{
let hidden=!rows[i]||t<2+i*2
if(o.hidden!=hidden)o.hidden=hidden
if(rows[i]&&!o.getAttribute('aria-label'))o.setAttribute('aria-label',line(rows[i]))
})
if(start){
let i=pick>=0?pick:t>2*rows.length+1?current:min(rows.length-1,max(0,Math.floor((t-1.5)/2)))
let m=placed&&rows.some((_,j)=>!placed[j])?'toca cada + para poner tu pronóstico':line(rows[i])+(pick<0&&t>=2?' · toca un imán':'')
if(Y.textContent!=m)Y.textContent=m
if(!calm.matches&&(t<=2*rows.length+1||t<4||pick>=0&&(now()-stamp<([6,10].includes(rows[pick][2])?1.1:8))))raf=requestAnimationFrame(paint)
}
}
document.addEventListener('close',paint,true)
A.onclick=()=>{
placed=null;start=now();pick=-1;play(12);A.textContent='otra vez';paint()
}
C.onclick=e=>{if(!start||e.offsetX>C.clientWidth*.8)A.click()}
$('#mute').onclick=e=>{mute=!mute;G.loud(!mute);if(mute)hush();e.target.textContent=mute?'sonido':'silenciar'}
$('#read').onclick=()=>G.bigger([v[0],...rows.map(line),v[2],'no es un pronóstico real'].join('\n\n'))
onkeydown=e=>{if(!G.reading()&&!e.repeat&&!e.metaKey&&!e.ctrlKey&&start&&/^[1-5]$/.test(e.key))keys[e.key-1]?.click()}
function tick(){
 clearTimeout(tick.id)
 if(document.hidden)return
 let d=diff,i=current
 clock()
 if(d!==diff||i!==current)paint()
 tick.id=setTimeout(tick,60000-Date.now()%60000)
}
tick()
G.nap(()=>{clearTimeout(tick.id);hush();cancelAnimationFrame(raf)},g=>{if(start)start+=g;tick();paint()})
onhashchange=()=>location.reload()
clock();paint()
let fields=spots.map((_,i)=>{
let d=document.createElement('div')
d.innerHTML='<input dir="auto" placeholder="lugar"><input type="time"><select></select><input dir="auto" placeholder="pronóstico">'
$('section').append(d)
sky.forEach(x=>d.children[2].add(new Option(x)))
return [...d.children].map((b,j)=>{
b.setAttribute('aria-label',i+1+' '+list('lugar, 24 letras|hora|tiempo|línea, 48 letras')[j]);return b
})
})
P.add(new Option('lo que pasó de verdad'))
sets.forEach(s=>P.add(new Option(s)))
function fresh(){
let day=T.value?new Date(T.value+'T12:00').toLocaleDateString('es-MX',{dateStyle:'full'}):'elige una fecha'
$('form small').textContent=day+' · revisa qué día es allá. deja un lugar en blanco para quitarlo · 24 letras por lugar · 48 por línea'
I.textContent='';file=null;B.hidden=true;V.textContent='en video'
}
function fill(){
let i=P.selectedIndex,a=i?preset(i-1):v
T.value=a[0];U.value=i?a[2]:'sol y dos aguaceros. uno fue de lágrimas de alegría.'
fields.forEach(([m,t,k,l],j)=>{
let [h,s,w,z]=a[j+3]||['','',0,'']
t.value=h;m.value=s;k.selectedIndex=w;l.value=i?z:''
})
fresh()
}
let drafts=[],slot,lastAction
const inputs=[P,T,U,...fields.flat()]
function swap(i){
if(slot!=null)drafts[slot]=inputs.map(x=>x.value)
slot=i
if(drafts[i]){
 inputs.forEach((x,j)=>x.value=drafts[i][j])
 fresh()
}else{P.selectedIndex=i;fill()}
}
P.onchange=()=>{
let d=T.value,i=+!!P.selectedIndex
fill()
if(i&&slot===i&&d)T.value=d
slot=i;fresh()
}
F.oninput=fresh
M.onclick=()=>{
hush();clock()
let i=+(diff>=0||v[1])
if(!proof&&i!==lastAction&&i!==slot)swap(i)
lastAction=i
D.showModal();D.scrollTop=0
}
G.fit(D)
$('#back').onclick=()=>D.close()
D.onclose=paint
D.oncancel=e=>{if(busy)e.preventDefault()}
function draft(){
if(!T.reportValidity())return
for(let [m,t,k,l] of fields){
if(!m.value.trim())continue
let b=!t.value?t:!str(m.value.trim(),24)?m:!str(l.value.trim(),48)?l:null
if(b){
b.setCustomValidity(b==t?'pon una hora':b==m?'24 letras por lugar':'48 letras por línea')
b.reportValidity();b.setCustomValidity('');return
}
}
let r=fields.map(([m,t,k,l])=>[t.value,m.value.trim(),k.selectedIndex,l.value.trim()]).filter(a=>a[1]).sort((a,b)=>a[0].localeCompare(b[0]))
let a=[T.value,+!P.selectedIndex,U.value.trim(),...r]
if(valid(a))return a
I.textContent=!r.length?'primero un lugar':!str(U.value.trim(),60)?'60 letras para el texto en movimiento':'un poco más corto para que quepa en el enlace, por favor.'
}
$('#look').onclick=()=>{
let a=draft()
if(!a)return
v=a;rows=v.slice(3);proof=true;placed=[];pick=-1
keys.forEach(o=>o.removeAttribute('aria-label'))
D.close();start=now()-14;clock();A.textContent='reproducir';paint()
}
F.onsubmit=e=>{
e.preventDefault()
let a=draft()
if(a)G.send(url(a),{info:I,box:B})
}
const opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
V.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let b=document.createElement('a')
b.href=URL.createObjectURL(file);b.download=file.name;b.click()
setTimeout(()=>URL.revokeObjectURL(b.href),60000);return
}
if(!movie)return I.textContent='prueba con el enlace.'
clip=draft()
if(!clip)return
fresh();busy=F.inert=true
try{
let r=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>V.textContent=Math.round(p*100)+'%'})
file=new File([r.blob],'weather.mp4',{type:'video/mp4'});V.textContent='enviar el video'
}catch{fresh();I.textContent='prueba con el enlace.'}
finally{busy=F.inert=false;clip=null}
}
})()
