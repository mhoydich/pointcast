/* A receipt for everything somebody has done: fourteen rides to the airport, soup, no questions asked. It prints a line at a time, they tear it off, and it goes on the fridge. It is a thank-you and never a bill: no currency signs and nothing to pay: pointcast.xyz/itemized/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('#stage'),A=$('#go'),D=$('dialog'),I=$('#status'),B=$('#link'),F=$('#film'),R=$('section'),Y=$('select'),
{min,max,round,sin,PI}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),L=G.letters,calm=matchMedia('(prefers-reduced-motion:reduce)'),
sets=[
"mother|mom's|family|9 calls from the parking lot|soup, no questions asked|knowing by my hello",
"father|dad's|family|14 rides to the airport|checking the tires again|holding the ladder, no advice",
"sibling|jo's|family|6 cover stories|the bigger half, by a crumb|not telling mom until now",
"old friend|sam's|family|14 rides to the airport|soup, no questions asked|2 not saying i told you so",
"neighbor|lee's|next door|32 tomatoes over the fence|bringing in the bins in socks|watering the late basil",
"teacher|ms. bell's|extra time|7 goes at fractions|reading my entire horse novel|introducing me as the author",
"work|pat's|teamwork|11 loud coughs at five|the chair that rolls|taking me off reply all",
"home|kit's|family|83 cold feet welcomed|toast on the right setting|leaving the hall light on"
].map(s=>s.split('|'))
function stamp(){
let d=new Date
return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,16)
}
function preset(i){
let [a,b,d,...r]=sets[i]
return [b,i==3?'1987':'','i owe you one.','hugs',d,stamp(),...r.map((s,j)=>[parseInt(s)||1,s.replace(/^\d+ /,''),['0.00','free','priceless'][j]])]
}
function check(a){
if(!Array.isArray(a)||a.length<7||a.length>18)throw 0
function ok(s,n){if(typeof s!='string'||L(s).length>n||!s.trim()||/\p{Sc}|\b(amount|balance|payment|total) due\b|[\x00-\x1f]/iu.test(s))throw 0}
ok(a[0],24);if(a[1]!=='')ok(a[1],12)
ok(a[2],40);ok(a[3],18);ok(a[4],18);ok(a[5],16)
if(!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(a[5])||isNaN(Date.parse(a[5])))throw 0
for(let r of a.slice(6)){
if(!Array.isArray(r)||r.length!=3||!Number.isInteger(r[0])||r[0]<1||r[0]>999)throw 0
ok(r[1],30);ok(r[2],10)
}
return a
}
function slip([shop,since,total,paid,off,date,...rows]){
let a=document.createElement('canvas'),c=a.getContext('2d'),list=[],y=125,sum=0,ink='#282329',red='#a03625',h=0
for(let s of [shop,since,total,paid,off,...rows.flat()].join())h=h*31+s.codePointAt(0)>>>0
let H=395+rows.length*47
a.width=1080;a.height=3*H;c.scale(3,3)
c.beginPath()
for(let x=0;x<=360;x+=4)c.lineTo(x,x%8)
for(let x=360;x>=0;x-=4)c.lineTo(x,H-x%8)
c.clip()
c.fillStyle='#fff6df';c.fillRect(0,0,360,H)
for(let i=1;i<24000;i++){
c.fillStyle=i%2?'#7644200e':'#fff9'
c.fillRect(i*92.72%360,(1+sin(i*852))*1e6%H,1.3,.6)
}
function text(s,y,n=15,x=180,w=322,f=ink,face='monospace',align='center'){
c.font=n+'px '+face;c.direction=G.way(s);c.textAlign=align;c.fillStyle=f;c.fillText(s,x,y,w)
}
function rule(y){
for(let i=17;i<342;i+=9)c.fillRect(i,y,6,1.4)
}
let hours='open all hours'+(since?' since '+since:'')
list.push(shop,hours)
text(shop,66,'bold 39',180,316,ink,'Georgia')
text(hours,92)
rule(104)
function pair(l,r){
text(l,y,16,18,211,ink,'monospace','left')
text(r,y,16,342,101,ink,'monospace','right')
let x=min(230,22+c.measureText(l).width)
for(;x<333-min(101,c.measureText(r).width);x+=6)c.fillRect(x,y-2,2,2)
y+=23
}
for(let [q,s,r] of rows){
sum+=q;list.push(q+' × '+s+' · '+r)
let l=L(s),i=18,b=q+' × '
if(l.length>17){
while(i>7&&l[i]!=' ')i--
if(i==7)i=15
text(b+l.splice(0,i).join(''),y,16,18,320,ink,'monospace','left')
b='   '+l.join('').trim()
}else b+=s
y+=20;pair(b,r);y+=4
}
rule(y-10);y+=13
for(let [s,r] of [['subtotal',sum+(sum==1?' thing':' things')],[off+' discount','all of it']]){
list.push(s+' · '+r);pair(s,r)
}
rule(y-11)
let focus=y+36
text('T O T A L',y+11,17)
let l=L(total),i=l.length
if(i>20){
i=round(i/2)+2;while(i>max(9,l.length-21)&&l[i]!=' ')i--
if(l[i]!=" ")i=round(l.length/2)
text(l.splice(0,i).join(''),y+46,'bold 29',180,328,red,'Georgia')
}
text(l.join('').trim(),y+(L(total).length>20?78:63),'bold 34',180,328,red,'Georgia')
let b='paid in: '+paid,d=date.replace('T','  '),z='no returns. no refunds. come again.'
list.push('total · '+total,b,d,z)
text(b,y+104,17)
for(let x=67;x<292;){
h=(h*1664525+1013904223)>>>0
let w=1+(h>>18&3)
c.fillRect(x,y+118,w,31);x+=w+1+(h>>23&3)
}
text(d,y+167,14);text(z,y+190,14)
return {a,H,list,focus}
}
let print,clip
function draw(c,t,w,h,p=clip||print){
let {a,H,focus}=p,z=min(w/400,h/500),W=w/z,V=h/z,
u=K((t-.3)/6.6)*round(H/24),len=18+(H-18)*(Math.floor(u)+E(u%1*1.6))/round(H/24),
r=K(t-7),lift=E((t-7.7)*2),fr=E((t-8)*2)
c.save();c.translate(w/2,h/2);c.scale(z,z)
function box(f,x,y,b,d,j=0){
c.fillStyle=f;c.beginPath();c.roundRect(x,y,b,d,j);c.fill()
}
function grad(y,d,...a){
let g=c.createLinearGradient(0,y,0,y+d)
a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g
}
function shadow(n){
c.shadowColor='#100d17aa';c.shadowBlur=n*z;c.shadowOffsetY=n*z*.6
}
if(fr<1){
box(grad(-V/2,V,'#101326','#31364a','#be7446'),-W/2,-V/2,W,V)
let base=min(135,V*.17)*E((t+.4)/3)
c.translate(0,base)
box('#ffe8b4',62,-V*.36,43,43,23)
box('#20263b',52,-V*.36-4,42,42,21)
for(let i=1;i<87;i++){
let x=sin(i*37)*W/2,y=-79-(i*79)%(.46*V)
box('#fff9',x,y,2,2)
}
for(let x=-W/2;x<W/2;x+=49){
let d=52+sin(x)*41
box('#171d30',x,-60-d,50,d+23)
for(let i=0;i<9;i++)if(sin(x+i)>.2)box('#ffbd7499',x+8+i%3*13,-53-d+13*(i/3|0),6,9)
}
for(let x of [-131,121])box('#101421',x,-V,11,V)
box('#101421',-W/2,-62,W,16)
box(grad(-49,V*.6,'#e09b56','#833d29','#211823'),-W/2,-49,W,V)
for(let i=0;i<440;i++)box('#2c151b29',sin(i*67)*W*.65,-48+i*i%(V*.6),43+i%137,.8)
let m=min(V/2+base-72,421),l=.74*len,b=min(m,l)
function tug(){
c.save()
c.translate(133,-lift*V);c.rotate(.19*r);c.translate(-133,0)
}
if(l>m){
tug()
c.translate(0,-m)
c.beginPath();c.rect(-208,0,320,(l-m)*1.6);c.clip()
c.beginPath();c.moveTo(-131,0)
c.bezierCurveTo(-212,8,-157,m-69,-206,m+40)
c.lineTo(18,m+28);c.lineTo(94,0)
c.fillStyle=grad(0,m,'#f7dbac','#886e59','#ceb18d','#fff2c9')
c.fill();c.restore()
}
shadow(21)
box(grad(-32,149,'#fdf1c9','#a99d86','#564943'),-174,-32,348,149,28)
shadow(0)
box('#fff4cc',-148,-30,296,3,2)
box('#423031',-163,10,326,97,20)
box(grad(12,91,'#6b8984','#305155','#233237'),-164,12,328,91,19)
for(let i=0;i<21;i++)box('#162633',i*8-76,38,4,36,2)
box('#1c2529',-146,43,26,24,12)
c.shadowColor='#ffbd52';c.shadowBlur=t?16*z:0
box(t?'#ffd067':'#c65535',-141,47,16,16,8)
shadow(0)
box('#9cbeb0',-139,19,278,1)
box('#18282d',101,35,39,41,10)
c.save()
if(!calm.matches&&t<.19)c.translate(0,5*sin(PI*t/.19))
box(grad(35,34,'#ff9461','#a73521'),104,34,33,34,8)
box('#ffb877',110,37,21,2)
c.restore()
box('#251b20',-148,-9,296,16,7)
for(let x=-136;x<135;x+=6){
c.beginPath();c.moveTo(x,5);c.lineTo(x+3,-2);c.lineTo(x+6,5);c.fillStyle='#d5c29f';c.fill()
}
tug();shadow(12)
c.scale(.74,.74)
c.drawImage(a,0,(len-b/.74)*3,1080,b/.74*3,-180,-b/.74,360,b/.74)
shadow(0)
if(l>m)box(grad(-b/.74,76,'#937455','#fffef588','#fff0'),-180,-b/.74,360,76)
box(grad(-32,32,'#42120700','#42120755'),-180,-32,360,32)
c.restore()
c.translate(0,-base)
}
if(fr){
c.globalAlpha=fr
box(grad(-V/2,V,'#305657','#90b6a1','#477873'),-W/2,-V/2,W,V)
let y=48-V/2-E((t-8.8)/1.7)*max(0,focus-V/2+48)
c.translate(0,y);c.rotate(.017)
shadow(11);c.drawImage(a,-180,0,360,H)
shadow(4);box('#872926',-20,-16,40,41,20)
shadow(0);box(grad(-18,39,'#ff9961','#af251b'),-20,-18,40,39,20)
box('#ffe6ad',-10,-11,10,5,3)
}
c.restore()
}
function sound(rate,p=clip||print){
let a=new AudioBuffer({sampleRate:rate,length:12*rate,numberOfChannels:2}),n=round(p.H/24),s=9
for(let j=0;j<2;j++){
let b=a.getChannelData(j),v=0
for(let i=0;i<rate*9;i++){
let t=i/rate,u=(t-.3)*n/6.6,d=u%1,r=t-7,h=t-8.4,x=(s=s*16807%2147483647)/1073741824-1
v+=.34*(x-v)
if(u>=0&&u<n)b[i]=sin(PI*K(d*1.55))*(.17*v+.086*sin(320*d+7*sin(8*d))+.052*sin(1020*d-31*sin(6*d))+.09*x*sin(522*d))+.23*x*Math.exp(-36*d)
else if(r>0&&r<.8)b[i]=(x*.54+v)*(.25+.17*sin(214*r+sin(57*r)*3))*sin(PI*r/.8)
else if(h>0)b[i]=.36*Math.exp(-29*h)*(v+sin(1040*h))
else if(t<.13)b[i]=.28*Math.exp(-38*t)*(sin(1610*t)+v)
}
}
return a
}
window.ITEMIZED={seconds:12,draw,sound}
let data,broken=false
try{data=check(G.read())}catch{
broken=location.hash||location.pathname.includes('/you/')
data=preset(3)
}
print=slip(data)
let tape=sound(24000),ac,src,frame,t=0,last,hand,busy,done
function stop(){src?.stop();src=null}
function play(end){
stop()
try{
ac??=new AudioContext()
ac.onstatechange=()=>{if(ac?.state!='running')stop()}
ac.resume().catch(()=>{})
src=ac.createBufferSource();src.buffer=tape;src.connect(ac.destination);src.start(0,t,end-t)
}catch{}
}
let now=()=>performance.now()/1000
function pin(){
done=true;C.width=C.height=0
C.hidden=$('footer').hidden=true
$('article').replaceChildren(print.a)
for(let s of print.list){
let li=document.createElement('li');li.dir='auto';li.textContent=s;$('ol').append(li)
}
$('#save').disabled=true
print.a.toBlob(b=>{if(b){png=new File([b],'thank-you.png',{type:b.type});$('#save').disabled=false}})
$('main').hidden=false;$('#read').focus()
}
let paused=false
function pause(){
hand=null;stop()
if(!done&&t&&t!=7){paused=true;A.textContent='carry on'}
}
function paint(){
cancelAnimationFrame(frame)
if(done||document.hidden||D.open||busy)return
if(paused)return draw(C.getContext('2d'),t,C.width,C.height)
let n=now()
if(t&&t<7)t=min(7,t+n-last)
else if(t>7)t+=n-last
last=n
if(t>=8.8||calm.matches&&t>7)return pin()
let label=!t?'print it':t<7?'pull up or tap for all':t==7?'tear it off':'on the fridge'
if(A.textContent!=label)A.textContent=label
draw(C.getContext('2d'),hand?.tear&&!calm.matches?7+hand.d:t,C.width,C.height)
if(t&&t!=7)frame=requestAnimationFrame(paint)
}
function size(){
if(done||D.open)return
let z=min(2,devicePixelRatio,Math.sqrt(26e5/innerWidth/innerHeight))
C.width=C.clientWidth*z;C.height=C.clientHeight*z;paint()
}
function act(r=0){
if(paused){
paused=false;last=now();play(t<7?7:9);paint();return
}
if(done||hand||t>7)return
$('#say').textContent='';last=now()
if(t==7){
play(9);src?.playbackRate.setValueAtTime(1.4/(1.4-r),ac.currentTime);t=calm.matches?8.5:7.001+r
}else{
let fast=t||calm.matches
play(fast?t+.16:7);t=fast?7:.001
}
paint()
}
A.onclick=()=>act()
C.onpointerdown=e=>{
if(hand||e.button||!e.isPrimary)return
if(paused){hand={id:e.pointerId,resume:true};return}
if(t>7)return
if(!t)last=now()
C.setPointerCapture(e.pointerId)
hand={id:e.pointerId,x:e.clientX,y:e.clientY,t,tear:t==7,d:0}
}
C.onpointermove=e=>{
let a=hand
if(a?.id!=e.pointerId)return
if(a.resume)return
let y=a.y-e.clientY
a.d=K(Math.hypot(e.clientX-a.x,y)/155)*.69
if(!a.tear&&y>10){
if(!t)last=now()
t=calm.matches?7:max(t,min(7,a.t+y/44))
}
if(t&&broken)$('#say').textContent=''
paint()
}
C.onpointerup=C.onpointercancel=C.onlostpointercapture=e=>{
let a=hand
if(a?.id!=e.pointerId)return
if(a.resume){hand=null;if(e.type=='pointerup')act();return}
if(e.type=='pointerup')C.onpointermove(e)
hand=null
if(e.type=='pointerup'&&(a.d<.04&&a.tear==(t==7)||a.tear&&a.d>.32))act(a.tear?a.d:0)
else{if(e.type=='pointerup'&&!a.tear&&t){if(t==7){t=6.59;play(7);t=7}else play(7)};paint()}
}
$('#read').onclick=function(){
let a=$('article')
a.hidden=!a.hidden;this.textContent=a.hidden?'paper':'big letters'
}
G.nap(()=>{pause();cancelAnimationFrame(frame);G.close(ac);ac=src=null},()=>{last=now();size()})
window.onresize=size;window.onhashchange=()=>location.reload()
if(broken)$('#say').textContent="part of this link is missing. here's one anyway."
size()
document.fonts.load('400 17px Jost').then(paint,paint)
let file,movie,date,png
const opt={width:1080,height:1350,fps:30,bitrate:4e6}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opt,sound:true})).ok?m.film:false).catch(()=>movie=false)
async function keep(f){
if(navigator.canShare?.({files:[f]})){
try{return await navigator.share({files:[f]})}catch(e){if(e.name=='AbortError')return}
}
let a=document.createElement('a')
a.href=URL.createObjectURL(f);a.download=f.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
$('#save').onclick=()=>{if(png)keep(png)}
function fresh(){
clearPreview()
file=date=null;F.textContent='as a video';I.textContent='';B.hidden=true
}
function field(parent,name,s,n){
let e=document.createElement('input')
e.autocomplete='off';e.enterKeyHint='next';e.dir='auto';e.placeholder=name;e.setAttribute('aria-label',name);e.value=s
if(n){
let l=document.createElement('label');l.textContent=name;l.append(e);$(parent).append(l)
}else R.append(e)
return e
}
function add(r=[1,'','free']){
let n=R.children.length/3+1
field(0,'quantity '+n,r[0]).inputMode='numeric'
field(0,'line '+n,r[1])
field(0,'cost '+n,r[2])
$('#add').disabled=n==12
}
function fill(){
let [b,s,t,p,d,,...r]=preset(Y.selectedIndex)
for(let x of [R,$('#top'),$('#end')])x.replaceChildren()
field('#top','shop name',b,1)
field('#top','open all hours since',s,1)
r.forEach(add)
field('#end','discount for',d,1)
field('#end','total · up to 40',t,1)
field('#end','paid in',p,1)
fresh()
}
for(let [s] of sets)Y.add(new Option(s))
Y.onchange=fill;fill()
$('#add').onclick=()=>{fresh();add();R.children[R.children.length-2].focus()}
D.oninput=e=>{
fresh()
let a=e.target,s=a.value.trim(),i=[...R.children].indexOf(a)
if(!a.matches('input')||i>=0&&i%3==0)return
let n=i>=0?i%3==1?30:10:[24,12,18,40,18][[...D.querySelectorAll('label input')].indexOf(a)]
if(L(s).length>n)I.textContent=a.placeholder+' · '+n+' letters at most'
}
D.onkeydown=e=>{
if(e.key=='Enter'&&e.target.matches('input:not([readonly])')&&!e.isComposing){
e.preventDefault()
let a=[...D.querySelectorAll('input:not([readonly])')]
;(a[a.indexOf(e.target)+1]||$('#peek')).focus()
}
}
G.fit(D)
$('#make').onclick=()=>{
pause();D.showModal()
}
$('#back').onclick=()=>D.close()
D.oncancel=e=>{if(busy)e.preventDefault()}
D.onclose=()=>{last=now();size()}
function draft(link=false){
let [b,s,d,t,p]=Array.from(D.querySelectorAll('label input'),e=>e.value.trim())
let a=[b,s,t,p,d,date??=stamp()]
for(let i=0;i<R.children.length;i+=3){
let q=j=>R.children[i+j].value.trim()
if(!q(1))continue
let j=!/^\d{1,3}$/.test(q(0))||!+q(0)?0:L(q(1)).length>30?1:!q(2)||L(q(2)).length>10?2:-1
if(j>=0){
let e=R.children[i+j]
e.focus();e.setCustomValidity(['enter 1 to 999','30 letters at most','enter a cost, up to 10 letters'][j])
e.reportValidity();e.setCustomValidity('');return
}
a.push([+q(0),q(1),q(2)])
}
if(!a[0]||!t||!d||!p||a.length==6)return void(I.textContent='fill in the labels and at least one line')
try{
let url=location.origin+'/itemized/you/#'+G.write(check(a))
if(!link||url.length<2000)return {a,url}
I.textContent='the link is long. shorten a line or two.'
}catch{I.textContent='shop 24 · since 12 · quantity 1–999 · line 30 · cost 10 · discount and paid in 18 · total 40. no currency signs.'}
}
function clearPreview(){
let a=$('aside canvas')
if(a){a.width=a.height=0;a.remove()}
}
$('#peek').onclick=()=>{
clearPreview()
let v=draft()
if(v){
let p=slip(v.a);p.a.setAttribute('aria-label',p.list.join('. '));$('aside').replaceChildren(p.a)
$('aside').scrollIntoView()
}
}
$('#send').onclick=()=>{
let v=draft(true)
if(v)G.send(v.url,{info:I,box:B})
}
F.onclick=async()=>{
if(file)return keep(file)
let v=draft()
if(!v)return
if(!movie)return I.textContent=movie===false?'try the link instead':'one moment, then try again'
clearPreview();busy=D.inert=true;F.textContent='0%'
try{
clip=slip(v.a)
let r=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=round(p*100)+'%'})
file=new File([r.blob],'itemized.mp4',{type:'video/mp4'});F.textContent='send or save'
}catch{fresh();I.textContent='try the link instead'}
finally{busy=D.inert=false;if(clip)clip.a.width=clip.a.height=0;clip=null}
}
})()
