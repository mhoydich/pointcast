/* A small red box on a wall with one thing behind the glass, sent today for some other day: in case of monday, in case nobody texts back. They leave it whole until they need it. Then a hammer, a crack from exactly where they hit, and the pane comes down. Broken or whole is remembered on that phone only, and there is always a new pane: pointcast.xyz/glass/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),A=$('#go'),B=$('#alt'),Y=$('#say'),F=$('#film'),I=$('#status'),L=$('#link'),G=GIFT,[W,S,M,N]=$('form').elements,
{min,max,sin,cos,PI,abs}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
things='biscuit|key|paper crown|cassette|disco ball|clean socks|lemon|torch|teabag|party popper|sleeping dog|folded note'.split('|'),
base=location.origin+'/glass/you/#'
things.forEach(s=>S.add(new Option(s)))
function careful(text){
return !!window.CARE?.(text)?.lang||/danger|unsafe|not(feeling)?safe|suicid|selfharm|harm(myself|yourself)|get(ting)?hurt|abuse|feellikedying|dontwannabehere|dontwannalive|notsureimsafe|beinghit|wish(iwas|iwere)nt(here|alive)|nolongerhere|want(ing)?tobeharmed|kill(myself|me|yourself)|hurt(myself|me|yourself)|behurt|end(itall|mylife)|want(ing)?(to)?(die|hurt|disappear)|wan(nadie|nahurt)|(dont|doesnt|not|nolonger)want(ing)?(to)?(live|behere|exist|bealive)|wish(iwas|iwere)dead/.test(text.normalize('NFKC').toLowerCase().replace(/[^a-z]/g,''))
}
function valid(v){
return Array.isArray(v)&&v.length==5&&Number.isSafeInteger(v[4])&&[30,100,24].every((n,i)=>typeof v[i]=='string'&&G.letters(v[i]).length<=n)&&v[0].trim()&&v[1].trim()&&Number.isInteger(v[3])&&things[v[3]]
}
let v=['a bad day','i saved you the warm end of the sofa.','jo',10,0],bad='',clip,file,movie,busy
if(location.hash||location.pathname.includes('/you'))try{
let x=G.read()
if(!valid(x)||careful(x[0]))throw 0
v=x
}catch{bad="part of this link is missing. here's one anyway."}
let key='glass'+v[4],open=0,arm,hand,hit,ring,sweep,raf,ac
try{open=[0,1,2][localStorage[key]]||0}catch{}
function store(n){
open=n;png=null
try{localStorage[key]=n}catch{}
}
const of=s=>/^(you|i|it|we|they|he|she|nobody|someone|no one)\b/i.test(s)?0:1
function scene(c,t,w,h,live=false){
let [title,msg,name,k]=live?v:clip||v,s=min(w/360,h/450),u=t-3,
a=E((t-6)/1.2),b=E((t-7.4)/1.2),r=84,R=()=>(r=r*16807%2147483647)/2147483647,
ink='#301d2a',milk='#fff4cd',red='#e54735',gold='#ffbd4c',blue='#29798a',
box=(f,...p)=>{c.fillStyle=f;c.fillRect(...p)},
dot=(f,x,y,r,h=r,o=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,o,0,7);c.fill()},
path=(f,d,n)=>{
let p=new Path2D('M'+d)
if(n){c.lineWidth=n;c.strokeStyle=f;c.stroke(p)}else{c.fillStyle=f;c.fill(p)}
},
at=(x,y,z=0)=>{c.save();c.translate(x,y);c.rotate(z)},pop=()=>c.restore(),
grad=(g,...l)=>{l.forEach((x,i)=>g.addColorStop(i/(l.length-1),x));return g},
light=(x,y,r)=>dot(grad(c.createRadialGradient(x,y,0,x,y,r),'#fff7b4bd','#ff9f322d','#ff992000'),x,y,r),
metal=()=>grad(c.createLinearGradient(0,-13,0,13),ink,'#88a7b0','white','#547487',ink),
txt=(m,y,n,f=milk,l=221)=>{c.font='bold '+n+'px Georgia,serif';c.textAlign='center';c.direction=G.way(m);c.fillStyle=f;c.fillText(m,158,y,l)}
at(w/2,h/2);c.scale(s,s);c.translate(-180,-225)
box(grad(c.createLinearGradient(0,0,200,485),'#457b76','#265050','#112d36'),-900,-900,2200,2200)
for(let x=-180;x<560;x+=28){
box('#ffeca313',x,-500,2,1400)
for(let y=-130;y<640;y+=40)for(let d of [-1,1])dot('#ffe19624',x+15+d*3,y,2,6,d*.6)
}
let z=live&&ring&&!calm.matches?K((now()-ring)*1.5):0,j=sin(z*PI)
if(k==4&&a)for(let i=0;i<110;i++)dot('rgba(255,227,143,'+a*.63+')',180+260*sin(i*23+t*.47),225+340*cos(i*7),7,4,i)
for(let i=0;i<10;i++)box('#12091f1c',27+i*2,52+i*2,274,339)
box('#521f26',17,32,282,354)
box('#88262a',21,37,270,344)
box(grad(c.createLinearGradient(0,38,272,376),'#ff7550',red,'#b31f26','#e44c32'),23,38,264,337)
box('#ffbc78',20,33,272,3)
for(let x of [30,284])for(let y of [47,366]){
dot(ink,x,y,5);dot('#e1b98c',x,y-1,4);dot(ink,x,y-1,3,.8,x)
}
txt('I N   C A S E'+(of(title)?'   O F':''),62,16)
txt(title,91,26)
box('#74232b',33,108,250,260)
box(ink,38,113,240,250)
box(grad(c.createLinearGradient(0,129,0,353),'#70352b','#e59347','#6c3027'),48,123,220,230)
path('#fdba65','38 363L48 344H268L278 363')
light(158,141,155);dot(milk,158,127,9,12);box(ink,149,113,18,8)
if(b){
at(158,200,-.034);c.scale(b,b);c.translate(-158,-200)
box('#49163166',55,149,213,119);box(milk,51,145,213,118)
let l=G.letters(msg.replace(/\s+/g,' ')),q=[]
while(l.length){
let i=l.lastIndexOf(' ',22)
q.push(l.splice(0,l.length>22&&i>=max(8,l.length-1-22*(4-q.length))?i+1:22).join('').trim())
}
q.forEach((s,i)=>txt(s,198+(i-(q.length-1)/2)*18,16,ink,201))
txt(name,254,13,'#943038',185);pop()
}
let y=288+24*b-26*sin(a*PI)-11*j
dot('#371b2ba8',158,343,63,7)
at(158,y,.16*j+.09*sin(a*PI*2))
c.scale(1.15-.46*b,1.15-.46*b)
if(!k){
dot('#854124',0,5,43);dot('#efac56',0,0,43)
for(let i=1;i<36;i++)dot(i%4?'#af6132':ink,6*sin(i*8)*Math.sqrt(i),6*cos(i*8)*Math.sqrt(i),i%4?2:4)
for(let i=0;i<3;i++)dot('#a5512c',28+i*7,-27+i*8,10*a)
}
if(k==1){
at(0,0,-.5+a)
box(gold,-27,-5,88,10);box(gold,37,0,10,18);box(gold,53,0,8,14)
dot(gold,-35,0,24);dot(ink,-35,0,13);box(milk,-12,-4,71,2);pop()
}
if(k==2){
path(gold,'-50 -26L-23 -3L0 -40L23 -3L50 -26L41 28H-41Z')
box(red,-42,15,84,6);dot(blue,0,0,8)
for(let x of [-45,0,45])dot(milk,x,x?-26:-40,a*8)
}
if(k==3){
box(ink,-55,-33,110,68);box(milk,-50,-27,100,44);box(red,-50,-22,100,8)
box(blue,-30,-10,60,23)
for(let x of [-24,24]){at(x,2,a*12);dot(ink,0,0,12);box(milk,-7,-2,14,4);pop()}
}
if(k==4){
dot(ink,0,0,46)
for(let i=-5;i<=5;i++)for(let h=0;h<14;h++){
let x=(h+t*a*2)%14*PI/14
box(['#88b4da',milk,'#ec99aa',blue][(h+i+8)%4],cos(x)*Math.sqrt(1900-64*i*i)-3,i*8-3,1+6*sin(x),7)
}
}
if(k==5)for(let d of [-1,1]){
at(d*20,d*4,d*a*.35)
box(milk,-15,-41,29,76);dot(milk,-9,30,23,12);box(red,-15,-35,29,6);box(blue,-15,-25,29,4);pop()
}
if(k==6){
dot('#ffdb31',0,0,49,33,-.45);dot('#46824c',-42,-19,22,9,.55);dot(milk,-6,-17,17,3,-.55)
for(let i=1;i<9;i++)dot(gold,71*sin(i)*a,69*cos(i)*a,3*a)
}
if(k==7){
at(0,0,-.62);box(blue,-53,-15,81,30);box(red,-6,-19,13,6)
path(ink,'20 -15L45 -28V28L20 15');dot(milk,45,0,6,28)
if(a)light(52,0,132*a)
pop()
}
if(k==8){
path(milk,'-39 -21L-27 -37H3L15 -21V38H-39Z')
box('#bc693a',-35,-4,46,38);path(ink,'-12 -31Q47 -63 46 0',2);box(red,34,-5,23,24)
for(let i=1;i<=3;i++)dot('#fff8',-31+i*12,-37-i*a*9,3*a,8*a)
}
if(k==9){
path(red,'-39 41L-21 -34L36 7')
path(gold,'-34 20L-9 -27M-17 21L13 -9',8)
for(let i=1;i<69;i++)box([blue,milk,gold,red][i%4],119*a*sin(i*7),a*(i%8*13-209+145*a),4*a,9*a)
}
if(k==10){
dot('#ab592c',-13,6,57,32);dot(gold,-26,0,42,26)
dot(milk,0,27,19,7);dot(milk,38,28,16,6)
dot('#cb7436',18,4-6*a,22,26)
at(25,6-25*a,-.14)
dot('#db803a',0,0,33,25);dot('#823825',-29,-2,12,24,.26);dot('#823825',28,-3,10,23,-.4)
dot(milk,0,11,16,10);dot(ink,1,5,7,5);dot(red,1,21,5,8*a)
for(let x of [-10,10])dot(ink,x,-4-j*3,3,1+4*max(a,j))
pop()
}
if(k==11){
path(milk,'-48 -26L0 '+(9-82*a)+'L48 -26V28H-48Z')
path('#bc7957','-48 -26L0 '+(9-82*a)+'L48 -26',2)
dot(red,0,9-82*a,10)
}
pop()
let [X,Y]=live?spot:[147,219],sw=live&&sweep?E((now()-sweep)*1.4):0
if(u<.62){
box(grad(c.createLinearGradient(38,115,266,345),'#afffff52','#fffffc0d','#89d9fc46'),38,113,240,250)
path('#fffce42b','43 120H114Q95 226 47 318ZM123 120H137L49 354H41ZM269 192V318L242 352H208Q253 270 269 192')
for(let x of [84,208,222])for(let i=1;i<12;i++){
let p=new Path2D()
p.ellipse(x,153+x%57,1+i*.85,i*1.6,x*.04,.5+i*.1,6)
c.lineWidth=.8;c.strokeStyle='#fff9e841';c.stroke(p)
}
}
if(u>=0&&!(live&&open==2&&(!sweep||sw==1))){
let q=[]
for(let i=0;i<20;i++){
let f=(i%5+R()*.55*(i%5!=0))/5,d=i/5|0,
x=[f,1,1-f,0][d]*240+38,y=[0,f,1,1-f][d]*250+113
q.push([0,1,2,3,4,5].map(j=>{
let p=j&&j<5?(j-.44+R()*.88)/5:j/5
return [X+(x-X)*p,Y+(y-Y)*p]
}))
}
c.save()
if(u<.4){c.beginPath();c.arc(X,Y,340*E(u/.4),0,7);c.clip()}
q.forEach((row,i)=>{
for(let j=0;j<5;j++){
let l=q[(i+1)%20],p=[row[j],row[j+1],l[j+1],l[j]],
x=(p[0][0]+p[2][0])/2,y=(p[0][1]+p[2][1])/2,
g=K((u-.62-(363-y)*.002-R()*.35)/1.07),
m=g*g,h=E((g-.74)*4),r=R()*10-5
at(min(x+g*r*7,355-465*sw),y+(394+R()*39-y)*m,r*m)
c.scale(1-h*.54,(1-h*.71)*cos(6.28*m))
c.beginPath()
for(let [a,b] of p)c.lineTo(a-x,b-y)
c.closePath();c.fillStyle=g?i%3?'#9ce7ff66':'#fffec692':'#fff1';c.fill()
c.lineWidth=1;c.strokeStyle='#fffed3cc';c.stroke();pop()
}
})
pop()
if(live&&t>=9){
at(315-465*sw,402,.49)
box(gold,-3,-36,6,43);path('#ef9937','-10 0H10L18 26H-18Z');box(red,-12,3,24,6);pop()
}
}
let f=live?hand?.move?1:arm?.47:0:E((t-1)/2),
[x,H]=live&&hand?.move?hand.move:[318+(X-318)*f,215+(Y-215)*f-75*sin(f*PI)],
o=f*.81+j*.36
if(u>=0){let p=E(u/.79);x=X+(318-X)*p;H=Y+(215-Y)*p;o=.81*(1-p)}
for(let i=0;i<=36;i++){
let p=i/36
at(293+(x-82*sin(o)-293)*p-9*sin(6.28*p),159+(H+82*cos(o)-159)*p+83*sin(PI*p),i*.39)
dot(ink,0,0,4,6);dot('#c6c3b0',0,0,3,5);dot(ink,0,0,1,3);pop()
}
at(x,H,o)
box(ink,-6,0,12,86);box('#ab7951',-4,9,8,68);box(milk,-3,13,2,61)
box(metal(),-29,-12,58,24);box(ink,-22,-12,2,24);box(ink,19,-12,2,24);pop()
pop()
}
function sound(rate,tap=false){
let b=new AudioBuffer({sampleRate:rate,length:rate*(tap?2:12),numberOfChannels:1}),x=b.getChannelData(0),r=28,R=()=>(r=r*16807%2147483647)/2147483647
for(let i=0;i<(tap?1:101);i++){
let p=tap?0:i?3.59+1.94*R()**.74:3,f=i?690*2**((i%3?R()*28:[0,7,12,16,21,26][i%7%6])/12):tap?956:372
for(let j=0;j<rate*(i?.68:1.7);j++){
let t=j/rate,a=t*6.283*f
x[j+Math.round(p*rate)]+=(i?.028:.16)*min(1,t*2400)*((sin(a)+.42*sin(a*2.013)+.22*sin(a*3.4))*Math.exp(-(i?7:5)*t)+(R()-.5)*(i||tap?.5:3)*Math.exp(-98*t))
}
}
return b
}
window.GLASS={seconds:12,draw:scene,sound}
let crash
setTimeout(()=>crash??=sound(24000),80)
function play(tap){
try{
G.close(ac);ac=new AudioContext();ac.resume().catch(()=>{})
let a=ac,s=a.createBufferSource();s.buffer=tap?sound(24000,true):(crash??=sound(24000))
s.onended=()=>{if(ac==a)G.close(a)}
s.connect(ac.destination);s.start(0,tap?0:3)
}catch{}
}
let spot=[158,231],locked,png
function paint(){
cancelAnimationFrame(raf)
if(document.hidden)return
let t=open?hit&&!calm.matches?min(12,3+now()-hit):12:0
if(locked&&t>=9){locked=false;store(1);ui()}
scene(C.getContext('2d'),t,C.width,C.height,true)
if(t&&t<12||now()-ring<1||now()-sweep<.8)raf=requestAnimationFrame(paint)
}
const note=()=>v[1]+(v[2]?'\n— '+v[2]:'')
function ui(){
A.textContent=locked?'…':open?'hang a new pane':arm?'break glass':'take hammer'
A.disabled=$('#pic').disabled=!!locked
if(!locked&&!png)$('#pic').textContent=open?'keep with note':'keep picture'
B.hidden=locked||(!arm&&open!=1)
B.textContent=open?'sweep up':'put it back'
Y.textContent=bad||(locked?'':open?note():arm?'tap where you want to break it.':(v[2]?v[2]+' hung this here. ':'')+'save it until you need it.')
C.setAttribute('aria-label','in case '+(of(v[0])?'of ':'')+v[0]+'. '+things[v[3]]+'. '+(locked?'opening':open?'read card':arm?'break glass':'tap the glass'))
}
function strike(p){
spot=p;bad='';arm=ring=null;locked=true;open=1;play(false);hit=now();ui();paint()
}
A.onclick=()=>{
if(arm)return strike(spot)
if(open){store(0);hit=sweep=null;spot=[158,231]}
else{bad='';arm=true}
ui();paint()
}
B.onclick=()=>{
arm=false
if(open==1){store(2);if(!calm.matches)sweep=now()}
ui();paint()
}
function point(e){
let r=C.getBoundingClientRect(),s=min(r.width/360,r.height/450)
return [(e.clientX-r.left-r.width/2)/s+180,(e.clientY-r.top-r.height/2)/s+225]
}
function tap(p){
if(locked)return
let [x,y]=p
if(open)return x>277&&y>365&&open==1?B.click():G.bigger(note())
if(x>283&&y>150&&y<325)return arm?B.click():A.click()
if(arm&&x>=38&&x<=278&&y>=113&&y<=363)return strike(p)
play(true);ring=now();paint()
}
C.onpointerdown=e=>{
if(!e.isPrimary||e.button||locked)return
C.setPointerCapture(e.pointerId)
let [x,y]=point(e)
hand={id:e.pointerId,x,y,lift:!open&&x>284&&y>150&&y<325}
}
C.onpointermove=e=>{
if(e.pointerId==hand?.id&&hand.lift){let p=point(e);if(Math.hypot(p[0]-hand.x,p[1]-hand.y)>6)hand.move=p;paint()}
}
C.onpointerup=e=>{
if(e.pointerId!=hand?.id)return
C.onpointermove(e)
let p=point(e)
if(hand.lift&&hand.move){
hand=null
if(p[0]>278||p[0]<38||p[1]<113||p[1]>363){arm=false;ui();return paint()}
return strike(p)
}
hand=null;ui();tap(p);paint()
}
C.onlostpointercapture=C.onpointercancel=e=>{if(hand?.id==e.pointerId){hand=null;paint()}}
C.onclick=e=>{if(!e.detail)tap(spot)}
C.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)C.click()}}
onkeydown=e=>{if(e.key=='Escape'&&arm&&!G.reading())B.click()}
function size(){
let d=min(devicePixelRatio,2,1800/max(innerWidth,innerHeight));C.width=C.clientWidth*d;C.height=C.clientHeight*d;paint()
}
new ResizeObserver(size).observe(C);calm.onchange=paint
G.nap(()=>{hand=null;G.close(ac);cancelAnimationFrame(raf)},g=>{if(hit)hit+=g;size()})
onhashchange=()=>location.reload()
ui()
async function save(f){
try{if(navigator.canShare?.({files:[f]}))return await navigator.share({files:[f]})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
$('#pic').onclick=e=>{
if(png)return save(png)
let a=document.createElement('canvas')
a.width=1200;a.height=1500
let state=open
scene(a.getContext('2d'),state?12:0,1200,1500,true)
a.toBlob(b=>{if(b&&state==open&&!locked){png=new File([b],'glass.png',{type:b.type});$('#pic').textContent='save picture'}})
}
G.fit(D)
$('#make').onclick=()=>{arm=false;ui();paint();D.showModal()}
$('#back').onclick=()=>D.close()
D.oncancel=e=>{if(busy)e.preventDefault()}
function block(){
let b=careful(W.value)
F.parentNode.hidden=b
if(b){
let a=[['988','tel:988'],['988','sms:988'],['findahelpline.com','https://findahelpline.com']].map(([s,h])=>Object.assign(document.createElement('a'),{textContent:s,href:h,style:'text-decoration:underline;padding:0'}))
I.replaceChildren('this one needs a person, not a box. in the us you can call ',a[0],' or text ',a[1],' at any hour, about yourself or somebody else. anywhere else, ',a[2],' has a number near you. if somebody’s in danger right now, call emergency services.')
}
return b
}
let id
D.oninput=()=>{
id=null
L.hidden=true;file=null;F.textContent='as a video';I.textContent='';block()
}
function draft(){
if(block())return
let a=[W.value.trim(),M.value.trim(),N.value.trim(),S.selectedIndex,id??=Date.now()]
if(!valid(a))I.textContent='30 letters on the box, 100 inside, 24 for your name.'
else if((base+G.write(a)).length>=1000)I.textContent='a little shorter for the link, please.'
else return a
}
$('form').onsubmit=e=>{
e.preventDefault()
let a=draft()
if(a)G.send(base+G.write(a),{info:I,box:L})
}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opt,sound:true})).ok&&m.film).catch(()=>{})
F.onclick=async()=>{
let a=draft()
if(!a)return
if(file)return save(file)
if(!movie)return I.textContent='try the link instead'
I.textContent='';L.hidden=true;clip=a;busy=$('form').inert=true;F.textContent='0%'
try{
let m=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>scene(c,t,1080,1350),onProgress:p=>F.textContent=Math.round(100*p)+'%'})
file=new File([m.blob],'glass.mp4',{type:'video/mp4'});F.textContent='send the video'
}catch{F.textContent='try again';I.textContent='the link still works.'}
finally{clip=null;busy=$('form').inert=false}
}
})()
