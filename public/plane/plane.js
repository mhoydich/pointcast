/* A note folded into a paper plane, five folds, and thrown. It can go back and forth six times, and the paper remembers: pointcast.xyz/plane/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),N=$('textarea'),Y=$('select'),A=$('#go'),B=$('#film'),M=$('#make'),E=$('#ear'),H=$('#past'),L=$('form input'),info=$('#status'),box=$('#link'),
{sin,cos,min,max,PI,abs}=Math,k=x=>max(0,min(1,x)),e=x=>k(x)**2*(3-2*k(x)),calm=matchMedia('(prefers-reduced-motion:reduce)'),
ideas=`come outside
look at the moon
i'm on the next train
you left your scarf
the cat is in your chair
save me the end piece
same bench as last time
you'd like the sky here
the first tomato is ready
bring the good binoculars
i made too much soup again
you were right about the book
i put the kettle on
your song just came on
there's snow on the boats`.split('\n')
for(let s of ['school notebook','graph paper','sheet music','map','brown paper','receipt'])Y.add(new Option(s))
let seed
function r(){return (seed=seed*16807%2147483647)/2147483647}
function tile(w,h){
let a=document.createElement('canvas');a.width=w;a.height=h
return a.getContext('2d')
}
let c,ink='#20374a',cream='#fff2cb',red='#bd442c'
function rect(f,...a){c.fillStyle=f;c.fillRect(...a)}
function path(d,f,w){
let p=new Path2D('M'+d)
if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(p)}
else{c.fillStyle=f;c.fill(p)}
}
function dot(f,x,y,a,b=a){c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fillStyle=f;c.fill()}
function grad(y,h,f,b){
let g=c.createLinearGradient(0,y,0,h);g.addColorStop(0,f);g.addColorStop(1,b);return g
}
const room=tile(2160,1500)
c=room;c.scale(1.5,1.5);c.translate(520,230);seed=19
rect('#386465',-520,-230,1440,1000)
rect(grad(-20,190,'#579dbd','#fff5cf'),18,-190,364,400)
dot('#ffe595',251,57,30)
for(let i=0;i<13;i++)dot('#fffae8a1',62+r()*258,36+r()*78,12+r()*35,6)
for(let i=0;i<18;i++){
let x=i*20+21,y=125+r()*40
rect(i%2?'#efc38b':'#ffe5b5',x,y,23,65)
path(x+' '+y+'l12 -12 12 12',red)
for(let j=0;j<3;j++)rect('#5a676f',x+6,y+6+j*14,6,9)
}
path('80 66q7 -2 10 5q4 -8 10 -8M112 50q7 1 8 5q4 -6 9 -6',ink,1.6)
for(let x of [10,374]){
rect(cream,x,-190,16,384)
path((x+8)+' 190l'+(x<20?50:-50)+' -28v-348',cream,8)
}
rect(cream,0,-190,400,14)
rect(cream,0,188,400,12)
rect('#9a663f',0,200,400,10)
rect(grad(210,584,'#efb669','#874636'),-520,210,1440,560)
path('0 210h375L-110 770h-200v-290','#ffe19193')
for(let i=0;i<1200;i++)rect('#72272519',r()*1200-420,210+r()*560,r()*200,.6)
for(let i=0;i<16;i++){
c.save();c.translate(32,186);c.rotate((r()-.5)*2.7)
let y=-40-r()*100
path('0 0V'+y,'#315338',3)
dot(i%2?'#295949':'#6b9042',0,y,11,32);c.restore()
}
path('-5 167H69L58 221H7','#bd5637')
rect('#f08c56',-6,165,77,10)
dot('#51273456',340,338,62,21)
dot(ink,352,319,49,19);dot(red,352,313,48,18)
path('352 313L392 147L338 94',ink,11)
dot('#ffc064',392,147,9)
dot(cream,316,172,25)
path('278 143L319 80Q346 65 365 104L372 181Z',red)
path('278 143L372 181','#f28950',7)
dot('#50213054',32,465,54,42)
dot('#fff7d8',12,418,28,20);dot('#8e5638',12,419,19,12)
dot('#e6ab73',36,452,41,39)
dot(cream,36,439,42,41);dot('#612d1f',36,439,35)
path('9 437q3 -26 38 -27','#cd9460',4)
c.save();c.rotate(.36);rect('#faab33',472,232,11,138);rect(red,472,355,11,15)
path('472 232l5 -20 6 20',cream)
c.restore()
for(let i=0;i<84000;i++)rect('#44183013',r()*990-200,r()*980-200,1,1)
let book,p,msg,to,power,front=tile(780,900),back=tile(780,900)
function text(s,y,n,w){
c.font='italic '+n+'px Jost,sans-serif';c.textAlign='center';c.direction=GIFT.way(s)
c.fillStyle=ink;c.fillText(s,0,y,w)
}
function paper(){
p=book[0]
;[msg,to,power]=book.at(-1)
c=back;c.setTransform(3,0,0,3,390,0);seed=27
rect(['#fff8de','#eef5e4','#fff1c9','#f6dfab','#d7a667','#fffdf2'][p],-130,0,260,300)
let blue='#22759749'
if(p<2){
for(let i=-120;i<300;i+=15){
rect(blue,-130,i,260,.6)
if(p)rect(blue,i,0,.6,300)
}
if(!p)rect('#d95453aa',-102,0,1,300)
}
if(p==2)for(let y=16;y<300;y+=54){
for(let j=0;j<5;j++)rect('#66462f4d',-130,y+j*5,260,.7)
for(let x=-117;x<120;x+=22){
let a=y+(r()*10|0)*2.5
dot('#52403477',x,a,4,2.7);rect('#52403477',x+3,a,1,-14)
}
}
if(p==3){
for(let i=0;i<88;i++){
rect(r()<.2?'#a3bc80':'#ecc486',r()*260-130,r()*300,26,22)
}
path('-130 33C66 90 -127 185 130 230','#7bbacc',18)
for(let i=0;i<14;i++)path((r()*260-130)+' -4l'+(r()*190-90)+' 320','#fff4d7',3)
path('-130 250L-40 213L12 76L130 46','#ec8254',5)
}
if(p==5){
text('corner shop',30,17,170)
for(let i=0;i<82;i++)rect(ink,-92+r()*184,264,1,23)
for(let i=0;i<8;i++)rect('#38413588',-110,44+i*26,218,1)
}
for(let i=0;i<6500;i++)rect('#67341412',r()*260-130,r()*300,1,1)
c=front;c.setTransform(3,0,0,3,390,0)
c.save()
if(book.length%2)c.scale(-1,1)
c.drawImage(back.canvas,-130,0,260,300);c.restore()
rect('#fff5ddcb',-116,77,232,137)
let a=GIFT.letters(msg),l=[]
while(a.length){
let j=a.indexOf('\n')
if(j>=0&&j<=16&&l.length+1+Math.ceil((a.length-j-1)/16)<=5){
l.push(a.splice(0,j+1).join('').trim());continue
}
let n=min(16,a.length)
if(n<a.length)for(let j=n;j>max(10,a.length-16*(4-l.length)-2);j--)if(a[j]==' '){n=j+1;break}
l.push(a.splice(0,n).join('').trim())
}
let z=l.length-1,q=l[z-1]?.lastIndexOf(' '),n=l[z-1]?.slice(q+1)+' '+l[z]
if(q>3&&GIFT.letters(l[z]).length<6&&GIFT.letters(n).length<=16){l[z]=n;l[z-1]=l[z-1].slice(0,q)}
l.forEach((s,i)=>text(s,153+23*(i-(l.length-1)/2),22,210))
rect('#fff1cb82',-47,232,94,20)
text('flight '+(book.length-1)+' / 6',246,13,93)
if(book.length>2){
c.save();c.scale(-1,1);c.globalAlpha=.13
text(book.at(-2)[0],62,17,195);c.restore()
}
if(!write||book.length>2)crease()
}
function bend(f){
let b=k(f-4)
return b*(1.04-book.length*.015)+sin(PI*b)*.86
}
function wing(s,f){
c.save();c.scale(s,1)
let a=bend(f)
c.transform(cos(a),.26*sin(a),0,1,0,0)
function layer(i){
if(!i){
c.save();c.scale(s,1);c.drawImage(front.canvas,-130,0,260,300);c.restore();return
}
let u=k(f-2*i+1+(s<0?1:0)),r=PI/(2**(i+1))
if(!u)return layer(i-1)
for(let m=0;m<2;m++){
c.save();c.rotate(-r)
if(m)c.transform(cos(u*PI),-.25*sin(u*PI),0,1,0,0)
c.beginPath();c.rect(m?0:-500,-10,500,530);c.clip()
c.rotate(r)
if(m&&u>.5){
c.beginPath();c.moveTo(0,0);c.lineTo(130,i==1?0:130);c.lineTo(130,300);c.lineTo(0,300);c.clip()
c.drawImage(back.canvas,-130,0,260,300)
rect(s<0?'#381f3033':'#ffffeb44',0,0,130,300)
}else layer(i-1)
c.restore()
}
}
c.beginPath();c.rect(-.2,-40,161,400);c.clip()
layer(2)
c.restore()
}
function plane(f){
for(let s of [-1,1])wing(s,f)
let a=k(f-4)
if(a){
c.save();c.globalAlpha*=a
path('0 0L-16 303L0 300L16 303Z','#76554a')
path('0 0L1 300L16 303Z','#fff0bf')
if(to&&a>.9){
c.globalAlpha*=e(10*a-9)
c.translate(35,241);c.rotate(-1.71)
rect('#fff5dbe3',-52,-16,104,21)
text(to,0,18,100)
}
c.restore()
}
}
function crease(){
for(let s of [-1,1]){
c.save();c.scale(s,1)
c.beginPath();c.rect(0,0,130,300);c.clip()
c.save();c.globalAlpha*=.48
for(let x of [0,124,300]){
let d='0 0L'+x+' 300'
path(d,'#60382933',book.length*.38+1)
c.translate(1.4,0);path(d,'#fff7d694',1);c.translate(-1.4,0)
}
c.restore()
seed=5
for(let i=1;i<book.length;i++)path('130 '+(300*r())+'l-48 '+(r()*90-45),'#703e211f',1)
c.restore()
}
}
function draw(g,t,w,h,f,dy=0){
c=g;c.save()
let S=min(w/400,h/520),H=h/S
c.translate(w/2,h/2);c.scale(S,S);c.translate(-200,-270)
rect('#386465',200-w/S/2,270-H/2,w/S,H)
c.drawImage(room.canvas,-520,-230,1440,1000)
let live=f!=null,send=t<1.8,u=k((t-2.65)/3.1),v=e((t-5.75)/1.05),hard=power>72,
loop=hard?k((u-.31)/.38):0,q=hard?(u-.38*loop)/.62:u,l=loop*2*PI,
a=sin(PI*q),b=power/100,x=148+89*q-54*a+69*sin(l),
y=93+222*q+sin(PI*2*q)*a*39+59*(1-b)*a-63*(1-cos(l)),
z=(.05+.46*q)*(1+.18*a),rot=1.51+1.42*(1-e(2*q))-l+.32*a*sin(q*10),
bank=.65+.33*sin(13*q)+.14*sin(l)
if(!live){
let j=k((t-6.9)/2.35)*5
f=send?4+e(t/.8):5-(j|0)-e(j%1)
}
if(send){
let j=k((t-1.16)/.63)
x=200+36*sin(j*3);y=302+(live?dy*(1-j):48*e((t-.89)/.27))-(H/2+475)*j*j
rot=-.09+.19*j;bank=1;z=.91-.34*j
}else{
x-=37*v;y-=13*v+13*sin(PI*k((t-5.75)*4))
bank+=(1-bank)*v;rot+=(.32-l-rot)*v;z+=.4*v
}
let o=k(5-f)
rot=(rot+(loop==1?l:0))*(1-o)-.05*o
if(live){
bank*=flip
let short=k((610-H)/90)
y-=short*53
z*=1-.15*short+.14*e(1-f)*(1-short)
}
if(!send&&!u){c.restore();return}
if(!send&&u<.14)c.globalAlpha=e(u/.14)
if(t>5.75&&t<6.14){
c.save();c.translate(311,309);c.globalAlpha=1-(t-5.75)/.39
for(let i=0;i<5;i++){c.rotate(1.25);rect(cream,10+41*(t-5.75),0,10,2)}
c.restore()
}
c.save();c.translate(x+7,send?y+15:max(265,y+15));c.rotate(rot);c.scale(z*bank,z)
let angle=bend(f),j=126*cos(angle),m=150+32*sin(angle)
c.beginPath()
let edge=n=>-150+130*k(n)+170*k(n-2)
c.moveTo(0,-150);c.lineTo(-j,edge(f));c.lineTo(-j,m)
c.lineTo(0,150);c.lineTo(j,m);c.lineTo(j,edge(f-1))
c.fillStyle='#59253140';c.fill()
c.restore()
c.translate(x,y);c.rotate(rot);c.scale(z*bank,z)
c.translate(0,-150)
plane(f)
if(!live&&write&&book.length==2&&f<1){c.globalAlpha=1-f;crease()}

c.restore()
}
function sound(rate){
seed=77
let a=new AudioBuffer({sampleRate:rate,length:11*rate,numberOfChannels:2})
for(let j=0;j<2;j++){
let y=a.getChannelData(j),v=0
for(let i=0;i<y.length;i++){
let t=i/rate,h=t-5.75,x=r()-.5,d=t<1?t:(t-6.9)%.47,
f=t<1||t>=6.9&&t<9.25?sin(PI*k(d/.43)):0
v+=.16*(x-v)
y[i]=1.6*(x-v)*(.15*f*(.7+.3*sin(t*217))+.36*Math.exp(-24*abs(d-.36))*(t<1||t>6.9&&t<9.25))+
1.6*v*(.65*sin(PI*k((t-1.16)/.57))+.45*sin(PI*k((t-2.65)/3.1))*(1+.4*sin(9*t)))+
(h>0?.35*Math.exp(-19*h)*(sin(2560*h)+.43*sin(6470*h))+.29*v*sin(PI*k(h)):0)
}
}
return a
}
window.PLANE={seconds:11,draw,sound}
let sample,ac,src,mute=false,flip=1,pull=0,f=5,t=1.8,write=false,drag,anim,id,start,job,file
const tape=sound(48000),now=()=>performance.now()/1000
function hush(){src?.stop();src=null}
function play(o,d){
if(mute)return
try{
hush();ac??=new AudioContext()
ac.onstatechange=()=>{if(ac?.state=='interrupted'||ac?.state=='suspended')hush()};ac.resume().catch(()=>{})
src=ac.createBufferSource();src.buffer=tape;src.connect(ac.destination);src.start(0,o,d)
}catch{}
}
E.onclick=()=>{
mute=!mute;GIFT.loud(!mute);E.textContent=mute?'sound off':'sound on'
if(mute)hush();else play(0,.42)
}
function paint(){
if(!job&&!document.hidden&&!D.open)draw(C.getContext('2d'),t,C.width,C.height,f,drag?.y||pull)
}
function size(){
if(job)return
let d=min(2,devicePixelRatio,Math.sqrt(24e5/innerWidth/innerHeight))
C.width=C.clientWidth*d;C.height=C.clientHeight*d;paint()
}
function controls(){
let done=write&&f==5,read=!write&&!f
if(info.textContent=='swipe to fold')info.textContent=''
A.textContent=write?done?'send it':'fold '+(f+1)+' of 5':t<2?'let it in':read?'read it':'unfold '+(6-f)+' of 5'
C.setAttribute('aria-label',read?msg+'. read in large letters':done?'pull back and flick up':A.textContent)
A.hidden=false;B.hidden=!done;H.hidden=!read||book.length<3

M.hidden=!write&&t>=2&&!read
M.textContent=write?'edit':read&&!sample&&book.length<7?'write back':'write one'
if(!info.textContent&&write&&!file)info.textContent=done?'pull back and flick up':'swipe to fold'
if(!write&&t>2)info.textContent=read?'':'swipe to unfold'
paint()
}
function step(){
cancelAnimationFrame(id)
if(!anim||document.hidden)return
let [d,fn,end]=anim,u=calm.matches?1:k((now()-start)/d)
fn(u);paint()
if(u==1){anim=null;controls();end?.()}
else id=requestAnimationFrame(step)
}
function run(d,fn,end){
if(document.activeElement==A)C.focus({preventScroll:true})
A.hidden=B.hidden=M.hidden=H.hidden=true
start=now();anim=[d,fn,end];step()
}
function arrive(){
info.textContent='';if(!calm.matches)play(2.56,4.24)
run(4.24,u=>t=2.56+4.24*u)
}
function fold(b){
let v=f,h=abs(v-b)
play(h<.7?.24:0,.51)
run(.13+.35*h,u=>f=v+(b-v)*e(u))
}
function send(p,y=0){
let a=book.at(-1)
a[2]=power=p
let s=GIFT.write(book)
if(s.length>4096){info.textContent='try a shorter note';return}
fresh()
play(1.15,.67)
run(.65,u=>{t=1.15+.65*u;pull=y},()=>{pull=t=0;paint()})
GIFT.send(location.origin+'/plane/you/#'+s,{info,box})
}
function act(){
if(anim||drag||job)return
if(!write&&t<2)return arrive()
if(write&&f==5)return send(power)
if(!write&&!f)return GIFT.bigger(msg)
fold(f+(write?1:-1))
}
A.onclick=act
C.onclick=e=>{if(!e.detail)act()}
C.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)act()}}
C.onpointerdown=e=>{
if(anim||job||drag||!e.isPrimary||e.button)return
C.setPointerCapture(e.pointerId)
drag={id:e.pointerId,a:e.clientX,b:e.clientY,f,y:0,last:e.clientY,time:e.timeStamp,v:0}
}
function move(e){
let a=drag
if(a?.id!=e.pointerId)return
let x=e.clientX-a.a,y=e.clientY-a.b
if(Math.hypot(x,y)<15&&!a.m)return
if(!a.m&&ac?.state=='running'&&(write||t>2&&f))play(0,.34)
a.m=true
if(write&&a.f==5){
if(e.timeStamp>a.time&&abs(e.clientY-a.last)>2){
a.v=(a.last-e.clientY)/(e.timeStamp-a.time);a.time=e.timeStamp;a.last=e.clientY
}
a.y=max(-190,min(76,y));a.pull=max(a.pull||0,y)
}else if(write||t>=2&&a.f){
f=a.f+(write?1:-1)*k(Math.hypot(x,y)/min(144,C.clientWidth*.35))
}
cancelAnimationFrame(id);id=requestAnimationFrame(paint)
}
C.onpointermove=e=>{
for(let q of e.getCoalescedEvents?.()||[])move(q)
move(e)
}
C.onpointerup=C.onpointercancel=C.onlostpointercapture=e=>{
let a=drag
if(a?.id!=e.pointerId)return
let ok=e.type=='pointerup'
if(ok)move(e)
drag=null
if(!ok){f=a.f;paint();return}
if(!a.m)return write&&f==5?paint():act()
if(write&&a.f==5){
if(a.pull-a.y>40&&a.v>0&&e.timeStamp-a.time<160)send(Math.round(100*k(a.v/1.45)),a.y)
else paint()
}else if(f!=a.f)fold(a.f+(abs(f-a.f)>.38?write?1:-1:0))
else paint()
}
H.onclick=()=>GIFT.bigger(book.slice(1,-1).map(a=>a[0]).join('\n\n'))
const cut=(s,n)=>GIFT.letters(s).slice(0,n).join('')
for(let a of [N,L])a.oninput=ev=>{if(ev.isComposing)return
let n=a==N?60:16,s=cut(a.value,n)
$('#limit').textContent=s==a.value?GIFT.letters(s).length+' / '+n:'kept the first '+n
a.value=s}
GIFT.fit(D)
let j=0
$('#idea').onclick=()=>{N.value=ideas[++j%15];N.oninput({})}
let draft
D.onclose=paint
function tuck(){draft=[N.value,L.value,Y.selectedIndex,Y.disabled];D.close()}
$('#back').onclick=tuck
D.oncancel=e=>{e.preventDefault();tuck()}
M.onclick=()=>{
if(job||drag||anim)return
let reply=!write&&!f&&!sample&&book.length<7
Y.disabled=reply||write&&book.length>2
$('#title').textContent=Y.disabled?'earlier notes go too':'paper plane'
Y.selectedIndex=p;N.value=write?msg:ideas[j];L.value=write?to:reply?book.at(-2)?.[1]||'':''
$('#limit').textContent='16 for the name, 60 for the note'
if(draft?.[3]!=Y.disabled)draft=null
if(draft)[N.value,L.value,Y.selectedIndex]=draft
D.showModal();N.focus()
if(!draft)N.select()
}
$('form').onsubmit=ev=>{
ev.preventDefault()
if(!N.value.trim())return N.focus()
draft=null;D.close()
let turn=!write&&Y.disabled
if(write)book.pop()
if(!Y.disabled)book=[Y.selectedIndex]
book.push([cut(N.value.trim(),60),cut(L.value.trim(),16),55])
play(0,.43);write=true;t=f=0;fresh()
if(turn){
run(.62,u=>{
flip=abs(cos(PI*u))
if(turn&&u>=.5){turn=false;paper()}
})
}else{paper();controls()}
}
function fresh(){
A.disabled=M.disabled=B.disabled=false
job?.abort();job=file=null;box.hidden=true;info.textContent=''
B.textContent='as a video'
}
function load(){
draft=anim=drag=null;hush();D.close();fresh()
write=false;t=1.8;f=5;pull=0;flip=1
sample=false
try{
book=GIFT.read()
if(!Array.isArray(book)||book.length<2||book.length>7||!Number.isInteger(book[0])||!Y.options[book[0]])throw 0
for(let a of book.slice(1)){
if(!Array.isArray(a)||a.length!=3||typeof a[0]!='string'||typeof a[1]!='string'||!Number.isInteger(a[2])||a[2]<0||a[2]>100)throw 0
a[0]=cut(a[0],60);a[1]=cut(a[1],16)
if(!a[0].trim())throw 0
}
}catch{
sample=true;book=[0,[ideas[1],'jo',86]]
if(location.hash||location.pathname.includes('/you/'))info.textContent="part of this link is missing. here's one anyway."
}
paper();size();controls()
}
GIFT.nap(()=>{
if(drag)f=drag.f
drag=null;cancelAnimationFrame(id);GIFT.close(ac);ac=src=null
},gap=>{start+=gap;size();step()})
window.onresize=size;window.onhashchange=load
load()
document.fonts.load('italic 22px Jost').then(()=>{if(!job){paper();paint()}})
const opt={width:1080,height:1350,fps:30,bitrate:4e6}
let film
import('/weightless/movie.js').then(async m=>film=(await m.canFilm({...opt,sound:true})).ok?m.film:false).catch(()=>film=false)
B.onclick=async()=>{
if(job||drag)return
if(file){
if(navigator.canShare?.({files:[file]})&&matchMedia('(pointer:coarse)').matches){
try{await navigator.share({files:[file]})}catch{}
return
}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),30000);return
}
if(!film){info.textContent=film===false?'try sending the link':'one sec, then try again';return}
let a=job=new AbortController()
A.disabled=M.disabled=B.disabled=true
hush();B.textContent='0%';info.textContent=''
try{
let r=await film({...opt,seconds:11,sound:tape,signal:a.signal,draw:(g,t)=>draw(g,t,1080,1350),onProgress:p=>B.textContent=Math.round(p*100)+'%'})
if(job==a){file=new File([r.blob],'plane.mp4',{type:'video/mp4'});B.textContent='send the video'}
}catch{if(job==a){fresh();info.textContent='try sending the link'}}
finally{if(job==a){A.disabled=M.disabled=B.disabled=false;job=null;paper();size()}}
}
})()
