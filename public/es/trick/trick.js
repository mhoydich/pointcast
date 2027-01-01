/* The twenty-one card trick, done by text message. A pair of white gloves deals seven rows of three, asks which column three times, and then a rabbit gets it wrong, and then it gets it right. The card’s on the page the whole time and it still works, because it’s only arithmetic: “how?” tells them the secret so they can do it to somebody with a real deck. On the back of their card is a line from whoever sent it. The line is in the link and nowhere else: pointcast.xyz/trick/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,C=$('canvas'),D=$('dialog'),A=$('nav'),Y=$('#say'),W=$('textarea'),F=$('#film'),I=$('#info'),B=$('#link'),calm=matchMedia('(prefers-reduced-motion:reduce)'),
{sin,cos,min,max,PI,abs,random}=Math,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
seq=n=>Array.from({length:n},(_,i)=>i),red='#bb233c',gold='#ffc35c',iv='#fff4d9',ink='#23172c',blue='#194e70',
ranks='A 2 3 4 5 6 7 8 9 10 J Q K'.split(' '),name=i=>({0:'as',10:'jota',11:'reina',12:'rey'}[i>>2]||ranks[i>>2])+' de '+'picas corazones tréboles diamantes'.split(' ')[i%4],
valid=s=>typeof s=='string'&&s.trim()&&G.letters(s).length<=80&&G.write(s).length<=500
let c,line="me lo enseñó mi abuelo. ya lo conoces un poco.",bad='',clip,file,busy,movie
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read()
if(!valid(a))throw 0
line=a
}catch{bad="falta parte del enlace. igual hay regalo."}
const at=(x,y,r=0,z=1)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(z,z)},pop=()=>c.restore(),
box=(f,x,y,w,h,r=0)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()},
o=(f,x,y,a,b=a,r=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,r,0,7);c.fill()},
p=(f,s,n)=>{let a=new Path2D('M'+s)
if(n){c.lineWidth=n;c.strokeStyle=f;c.stroke(a)}else{c.fillStyle=f;c.fill(a)}},
txt=(s,y,n,f=iv,w=320,font='bold #px Georgia,serif')=>{
c.font=font.replace('#',n);c.textAlign='center';c.fillStyle=f;c.direction=G.way(s);c.fillText(s,0,y,w)
},
star=(x,y,k)=>{at(x,y,0,k);p(gold,'0 -12Q1 0 8 0Q1 0 0 12Q-1 0 -8 0Q-1 0 0 -12');pop()}
function table(ctx,w,h){
c=ctx;at(w/2,h/2,0,min(w/360,h/450));c.translate(-180,-225)
let g=c.createRadialGradient(163,181,30,180,221,252)
g.addColorStop(0,'#277765');g.addColorStop(1,'#072634')
box(g,-800,-800,2000,2000)
for(let j=0;j<220;j++)o('#ffdc8725',j%13*28+12,12+26*(j/13|0),1,2)
for(let j of [6,10]){c.strokeStyle='#ffc77987';c.strokeRect(j,j,360-2*j,450-2*j)}
c.lineCap=c.lineJoin='round'
for(let x of [16,344])for(let y of [19,431])star(x,y,.8)
}
function card(i,x,y,r=0,z=1,edge=false){
at(x,y,r,z)
box('#100e2277',-43,-57,91,125,8)
box('#baa889',-45,-61,90,124,7)
box(iv,-45,-61,90,122,7)
if(i<0){
box(red,-40,-56,80,112,5)
for(let j=0;j<35;j++)star(j%5*15-30,(j/5|0)*15-45,.44)
o(ink,0,0,26,31);o(iv,0,0,22,27);txt('?',12,37,red)
}else{
let a=i%4,k=i>>2,f=a%2?red:ink
function pip(x,y,z){
at(x,y,0,z)
p(f,['0 -12C-27 9 -5 11 0 4L-4 12H4L0 4C5 11 27 9 0 -12','0 11C-24 -4 -8 -17 0 -7C8 -17 24 -4 0 11','0 1L-4 12H4Z','0 -12L10 0L0 12L-10 0'][a])
if(a==2)for(let j of [-1,0,1])o(f,j*6,j?3:-6,6)
pop()
}
for(let j of [0,PI]){
at(0,0,j);at(-19,-32);txt(ranks[k],0,30,f,34);pop();pip(16,-42,1.07);pop()
}
if(edge){pop();return}
if(k<10){
if(k%2==0)pip(0,0,k?.55:1.85)
for(let j=0;j<(k+1>>1);j++)for(let d of [-1,1])pip((j==4?0:j%2?24:-24)*d,(j==4?14:j<2?-20:-6.6)*d,.52)
}else{
let q=k==11,j=k==10
o(blue,0,0,33,28)
o(q?red:gold,0,24,26,8)
o(q?gold:ink,-1,-1,23,24)
o('#ffce96',0,0,16,19)
p(j?red:gold,'-17 -11L-21 -29L-9 -21L0 -32L9 -21L20 -29L17 -11')
o(red,0,-19,3)
for(let x of [-7,7]){
if(j)p(ink,x-3+' 0q3 4 6 0',2)
else o(ink,x,q?4:0,2,3)
if(!q&&!j)o(ink,x,11,10,5,x/19)
}
if(q){p(iv,'0 14L-22 8V24L0 31L22 24V8Z');box(red,-1,14,2,17)}
if(j){o(ink,0,11,4);at(25,-6,-.2);txt('z',0,18);pop()}
}
}
pop()
}
function bun(x,y,r=0,z=1,look=0){
at(x,y,r,z)
o(ink,0,87,84,72)
p(iv,'-35 31H35L0 111')
for(let j of [-1,1]){
at(27*j,-49,j*(.23+.33*look))
o(iv,0,-34,21,70);o('#f39687',0,-38,11,52);pop()
}
o(iv,0,0,75,65)
for(let j of [-1,1]){
o('#f7b7a4',j*46,17,17,8)
let x=j*26
o(ink,x,-7,8,14-8*look)
o(iv,x-2+look*5,-12+6*look,3)
p(ink,(x-9)+' '+(-28-11*j*look)+'q8 -6 17 -1',4)
for(let i of [-1,1])p(ink,j*32+' 21l'+j*54+' '+i*8,1.5)
o(red,j*21,68,23,15,-j*.33)
}
o(gold,0,68,10)
p(ink,'-19 25Q0 '+(53-32*look)+' 19 25',4)
box('white',-6,34,12,9,2);o(red,0,13,10,7)
pop()
}
function glove(x,y,j,z=1){
at(x,y,-j*.13,z);c.scale(j,1)
box(ink,-310,-26,248,52)
box('#dfd3c5',-89,-32,25,64,6);o(gold,-76,16,5)
o(iv,-39,0,38,30)
for(let i=0;i<4;i++)box(iv,-46,13*i-26,58+12*sin(i*1.7),15,7)
o('#d8bdac',-31,-21,32,12,-.65);o('white',-34,-25,31,12,-.65)
for(let i of [-1,0,1])p('#b49f9a','-5 '+(i*13+7)+'h12',1.4)
pop()
}
function note(){
box('#0004',-155,-97,320,211,18)
box(iv,-160,-105,320,210,15)
for(let i of [0,4]){c.strokeStyle=red;c.strokeRect(-149+i,-94+i,298-2*i,188-2*i)}
for(let j of [-1,1]){o(red,0,j*92,21,10);star(0,j*92,.72)}
let l=G.fold(clip||line,19,6)
l.forEach((s,i)=>{at(0,6+26*(i-(l.length-1)/2),.022*sin(8*i+1))
txt(s,0,l.length>5?21:25,blue,266,'italic #px "Bradley Hand",cursive');pop()})
}
let deck,old,order,round,phase,start,end,raf,ac,place=random()*6|0
const props=['la tostadora','una taza','una nuez','una oreja','un sombrero de copa','una carta'],
collect=(a,k)=>seq(21).map(i=>a[i%7*3+k[i/7|0]])
function deal(t){
if(!round&&t<.6){
for(let i=0;i<21;i++){
let j=i%2?1:-1,f=E((t-i*.016)*4)
card(-1,180+j*89*(1-f),245-i*2-27*sin(PI*f),j*(1-f)*.26)
}
for(let j of [-1,1])glove(180+j*(114-66*E(t*2)),225,-j)
return
}
if(round&&t<.84){
order.slice().reverse().forEach((j,k)=>{
let u=E((t-.26-k*.11)*3),x=180+(j-1)*110*(1-u)
for(let i=0;i<7;i++)card(old[i*3+j],x,222+(i-3)*(45-44*E(t*3)),-.04*u,1.09,i<6)
if(k==1)for(let d of [-1,1])glove(x+d*(142-94*E(4*t)),221,-d,.78)
})
return
}
if(phase==3||phase==4)return magic(t-.84)
t-=round?.84:.6
let h=K(t/.14)*K((1.72-t)*6)
if(h){
card(-1,52,235,-.18)
glove(32,243,1)
}
for(let i=0;i<21;i++){
let u=K((t-i*.072)*3.7)
if(!u)break
let f=1-(1-u)**3,x=52+(18+i%3*110)*f,y=235+((i/3|0)*45-148)*f
card(deck[i],x,y,(1-u)*.38+.009*sin(i),1.09,i<18&&t>i*.072+.36)
}
if(h)glove(411-(203+73*cos(29*t))*h,99+160*t,-1,.78)
}
function magic(t){
let l=E((t-1.35)*4),u=E(t*3),a=E((t-2)*3),v=E((t-3.52)*1.62),j=place,f=E((t-2.67)*1.95),x=j==3?154:237,y=j==3?119:304
function rabbit(){bun(180-83*a-48*v,620-426*u+17*l+34*v,-.25*l+.34*a-.3*v,1-.32*a-.22*v,l-a)}
if(j!=3||a<1)rabbit()
if(a<1){
let y=565-234*u+240*a
card(deck[3],180,y,.09,1.46)
for(let d of [-1,1])glove(180+d*65,y+28,-d)
return
}
function object(){
at(x,y-(j==1?133*f:0),j==1?-.43*f:0,(1-v)*E((t-2.32)*4))
if(!j){box(red,-77,-46,154,101,22);box(ink,-64,-38,128,9,4);o(gold,47,25,11);box(iv,-66,-19,8,54,4);box(gold,75,-12-31*f,13,11)}
if(j==1){o(iv,51,0,35);o(ink,51,0,23);box(gold,-52,-45,110,100,8);o(ink,3,-40,54,9)}
if(j==2)for(let i of [-1,1]){
at((28+37*f)*i,0,i*(.36+f));o('#bd653b',0,0,29,46)
for(let k of [-1,1])p(gold,k*12+' -34q14 10 0 28t0 41',4);pop()
}
if(j==4){box(ink,-62,-45,124,100,11);box(red,-62,-34,124,18);o(ink,0,-46,89,15);o('#48314b',0,-48,67,10)}
if(j==5){box(iv,-76,-43,152,86);p('#bc9570','-76 -43L0 9L76 -43',3);o(red,0,7,13)}
pop()
}
if(j==2)object()
at(0,0)
if(!j||j>=4){
c.beginPath();c.rect(0,0,360,263+187*v);c.clip()
}
let dy=[-110,40,-18,-7,-110,-108][j]
card(deck[10],x+(180-x)*v+(j==3?82*f*(1-v):0),y+(216-y)*v+dy*f*(1-v)+35*(1-f),.09*(1-v),f*(1+.8*v))
pop()
if(j==3)rabbit()
else if(j!=2)object()
if(v)glove(95,327,1,.72*v)
if(v)for(let i=0;i<18;i++){
at(180,218,i*PI/9);star(0,158+8*sin(i),v);pop()
}
}
const six=[40,45,50,51,41,46],five=[47,42,49,44,43]
function draw(ctx,t,w,h){
table(ctx,w,h)
at(180,0)
let a=t<5.1,u=t-6,l=E((t-9.35)*2)
if(t<9.9){
txt(a?'piensa en una.':u<0?'mmm…':'la tuya ya no está.',62,33,gold)
let f=a?E((t-4.3)*1.7):1-E(u*2)
if(f)bun(0,645-f*390,.12*sin(t*10),1.1,1)
;(a?six:five).forEach((i,j)=>{
let d=a?E((t-j*.13)*3)-E((t-4.25-j*.05)*2):E((u-j*.12)*3)*(1-l)
if(a&&t<1&&d<1)card(-1,(j%3-1)*105,185+(j>2?148:0),0,1.09*(1-d))
if(d>0)card(i,(j%3-1)*105*d,533-(348-(j>2?148:0))*d,(1-d)*.6,1.09)
})
}
if(l){
let h=E((t-9.35)*1.6),q=cos(PI*E((t-9.97)*1.8))
at(105*(1-h),333-107*h,-.03);c.scale(abs(q),1)
if(q>0)card(-1,0,0,0,l*(1.09+h))
else note()
pop()
}
pop();pop()
}
function sound(rate,m=-1){
let b=new AudioBuffer({sampleRate:rate,length:rate*(m<0?14:5),numberOfChannels:1}),x=b.getChannelData(0),r=5
function hit(t,z=1,p=.082,f=191){
let l=0
for(let i=0;i<rate*p;i++){
let u=i/rate,v=u/p,h=(r=r*16807%2147483647)/1073741824-1
l+=.26*(h-l)
x[Math.round(rate*t)+i]+=z*(.34*l+.13*h+.18*sin(f*u*6.28))*sin(PI*v)**.5*(1-v)**3
}
}
if(!m)for(let i=0;i<21;i++)hit(.016*i,.57,.05,400+i*22)
if(m==1||m==2)for(let i of [0,.31,.52])hit(i,.7,.41)
if(m==0||m==1)for(let j=0;j<21;j++)hit((m?1.04:.8)+j*.072,1,.092,171+j%3*36)
if(m==2){hit(1.12);hit(2.4,.7,.27,88);hit(3.55);hit(4.61,1,.4,709)}
if(m==3)hit(.22,.8,.4)
if(m<0){
six.forEach((_,i)=>hit(.29+i*.13))
five.forEach((_,i)=>hit(6.29+i*.12))
hit(4.45,1,.64);hit(10.1,1,.54)
}
return b
}
window.TRICK={seconds:14,draw,sound}
function hush(){G.close(ac);ac=null}
function play(m){
hush()
if(calm.matches)return
try{
ac=new AudioContext();ac.resume().catch(()=>{})
let b=ac.createBufferSource();b.buffer=sound(24000,m);b.connect(ac.destination)
b.onended=()=>{if(ac==b.context)hush()}
b.start()
}catch{}
}
function show(s,...buttons){
Y.textContent=s;A.replaceChildren()
for(let [label,fn,alt] of buttons){
let b=document.createElement('button')
b.textContent=label;b.onclick=fn
if(alt)b.setAttribute('aria-label',alt)
A.append(b)
}
if(phase)A.firstChild.focus({preventScroll:true})
}
function paint(){
cancelAnimationFrame(raf)
if(document.hidden||D.open)return
let t=min(end,now()-start),k=deck[10]
if(calm.matches)t=end
table(C.getContext('2d'),900,1125)
if(!phase){
bun(180,196,-.08)
for(let i=-3;i<=3;i++)card(-1,180+i*31,337+i*i*3,i*.24)
for(let j of [-1,1])glove(180+j*103,368,-j)
}else if(phase<5){
deal(t)
if(phase==3){
let s=t<1.21?'':t<2.34?name(deck[3])+'?':t<3.55?'no. esa era la mía.':''
if(s!=Y.textContent)Y.textContent=s
}
}else{
let a=E(t*1.35),f=cos(a*PI)
bun(49+131*a,245-143*a,-.21+.3*a,.46,1-a)
if(a<1)glove(95-140*a,327,1,.72)
at(180,216+8*a,-.04*a);c.scale(abs(f),1)
if(f>0)card(k,0,0,0,1.8)
else note()
pop()
}
pop()
if(phase%2){
if(t<end)raf=requestAnimationFrame(paint)
else{
phase++
if(phase==2)show(round?(round==1?'otra vez':'última vez')+' · la misma carta, ¿en qué columna?':'elige una carta. ¿en qué columna está?',...['izquierda','centro','derecha'].map((s,i)=>[s,()=>choose(i),s+'. '+deck.filter((_,j)=>j%3==i).map(name).join(', ')]))
if(phase==4)show(name(k)+'. el conejo se lleva todo el mérito.',['dale la vuelta',()=>run(5,.76,3)])
if(phase==6)show('',['leer',()=>G.bigger(line),line+'. leer en letra grande'],['¿cómo?',()=>G.bigger('reparte 21 cartas boca arriba en siete filas de tres, de izquierda a derecha. pregunta en qué columna está la carta.\njunta las cartas de cada columna en un montón. pon los montones boca abajo, con la primera carta encima. apila los tres montones con el que te señalaron en medio.\nrepite dos veces y pregunta cada vez. la carta queda primero entre las posiciones 8 y 14, luego entre la 10 y la 12 y al final en la 11. cuenta desde arriba.')],['otra vez',begin])
}
}
}
function skip(){hush();start=now()-end-1;paint()}
function run(n,d,m){
phase=n;end=d
show(n==1?round?'sigue pensando en ella.':"elige una de las que ves. no me digas cuál.":'',['saltar',skip]);play(m);start=now();paint()
}
function begin(){
place=(place+1+(random()*5|0))%6
let a=seq(52)
deck=seq(21).map(()=>a.splice(random()*a.length|0,1)[0])
round=0;run(1,2.4,0)
}
function choose(i){
old=deck;order=[(i+1)%3,i,(i+2)%3]
deck=collect(old,order)
if(++round==3)run(3,5.05,2)
else run(1,2.65,1)
}
let down
C.onpointerdown=e=>{if(e.isPrimary)down=phase}
C.onclick=e=>{
if(down!=phase)return
if(phase==2){
let x=360*e.offsetX/C.clientWidth,y=450*e.offsetY/C.clientHeight,i=Math.round((x-70)/110)
if(y>=20&&y<=425&&abs(x-70-i*110)<=50)choose(i)
}else if(phase==6)G.bigger(line)
else if(!phase||phase==4)A.firstChild.click()
}
const opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opt,sound:true})).ok&&m.film).catch(()=>movie=false)
function draft(){
let s=W.value.trim().replace(/\s+/g,' ')
if(valid(s))return s
I.textContent=!s?'una frase para el dorso, por favor':G.letters(s).length>80?'hasta 80 letras':'un poco más corto para que quepa en el enlace'
}
W.oninput=()=>{I.textContent='';if(W.value.trim())draft();B.hidden=true;file=null;F.textContent='en video'}
G.fit(D)
$('#make').onclick=()=>{
if(phase%2)skip()
D.showModal();W.focus()
}
$('#back').onclick=()=>D.close()
D.oncancel=e=>{if(busy)e.preventDefault()}
$('#send').onclick=()=>{
let s=draft()
if(s)G.send(location.origin+'/es/trick/you/#'+G.write(s),{info:I,box:B})
}
F.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.download=file.name;a.href=URL.createObjectURL(file);a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),30000);return
}
let s=draft()
if(!s)return
if(!movie)return I.textContent=movie===false?'prueba con el enlace':'espera un momento y prueba otra vez'
clip=s;busy=D.inert=true;I.textContent='';B.hidden=true;F.textContent='0%'
try{
let r=await movie({...opt,seconds:14,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=Math.round(100*p)+'%'})
file=new File([r.blob],'trick.mp4',{type:'video/mp4'})
F.textContent='enviar el video'
}catch{F.textContent='reintentar';I.textContent='el enlace sigue funcionando.'}
finally{clip=null;busy=D.inert=false}
}
G.nap(()=>{hush();cancelAnimationFrame(raf)},g=>{start+=g;paint()})
window.onhashchange=()=>location.reload()
phase=start=end=0;deck=[]
show(bad||"yo reparto. tú elige una sin decirme cuál.",['repartir',begin]);paint()
})()
