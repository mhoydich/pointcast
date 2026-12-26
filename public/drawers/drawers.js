/* A small cabinet with seven drawers, one for every day of a week, and a small present in each. A drawer opens on its day where they are. The lock is a paper one, like a calendar’s: pointcast.xyz/drawers/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,C=$('canvas'),D=$('dialog'),F=$('form'),Y=$('#say'),A=$('#film'),I=$('#status'),B=$('#link'),[N,R,Z]=F.querySelectorAll('input'),[W,H]=F.querySelectorAll('select'),
{min,max,sin,cos,PI}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
pages='knit noodles fortune notyet scratch clink clover'.split(' '),
things='wool|soup|fortune cookie|letter|scratch card|two glasses|clover'.split('|'),
weeks=`getting better|first week at the new job|far from home|a new baby|a hard week|birthday week|no reason at all`.split('|'),
lines=`0hi. i knit you a nap|1i saved you the good spoon|2your bed has voted to keep you|4a delivery of absolutely no errands|5to the cold side of the pillow|6a little green for the windowsill|3i miss you. even the part where you steal my fries. especially that part.
6hello, new desk. look after my friend|0a spare pocket for all those names|2the printer is scared of you too|1lunch with somebody who knows you|4a window seat for the ride home|5to your first last meeting of the week|3i knew you before they did. i am so glad they get to find out.
4hello from the other end of the map|1we can still have lunch together|0a bit of home for your suitcase|2the moon works both shifts|5to being awake at the same time|6i picked this on our street|3i saw something funny today and turned to tell you. i like that my first thought still thinks you're here.
0hello, little one. hello, big one|1this bowl is for the grownup|2the baby has called another meeting|5to breakfast at four in the afternoon|4a parcel of clean shirts|6one for each tiny fist|3everyone wants to know who the baby looks like. i keep thinking how lucky that face is to see yours.
3hi. it's me. no need to write back.|1i'm leaving this by the door|0a blanket big enough for two|2this cookie contains no predictions|4there's nothing you owe me under here|5to sitting here without talking|6this is the last drawer. i'm still here.
4hello, birthday week|2seven days is the minimum, by law|1the soup has been told it's a party|6a wish for later|0i made the cake a little too soft|5to the year i got to know you|3of all the days i wasn't there for, i'm especially fond of the one when you arrived.
2hello. no occasion was available|6this one was leaning toward your house|0i saw this and thought of you|1the alphabet is having a bath|4a very small package from nowhere|5to a perfectly ordinary day|3there isn't a date on the calendar for how glad i am i know you. so i picked seven.`.split('\n').map(s=>s.split('|'))
function day(d,n=0){
let x=new Date(d)
x.setDate(x.getDate()+n)
return x
}
const iso=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>('0'+x).slice(x>99?-4:-2)).join('-'),
date=(a,i)=>day(a[2]+'T06:00',i),
label=d=>d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'}).toLowerCase()
function gift(a,i){
let [n,r,,w]=a,s=a[i+4],k=+s[0],m=s.slice(1).trim(),q=i%6
if(!/^[0-6]/.test(s)||!m||m.length>[74,60,90,240,60,80,80][k])throw i
if(!k){
let b=[]
for(let l of m.split('\n')){
l=l.trim()
while(l.length>24){
let j=l.lastIndexOf(' ',24)
if(j<1){
j=0
for(let x of G.letters(l)){if(j+x.length>24)break;j+=x.length}
if(!j)throw i
}
b.push(l.slice(0,j));l=l.slice(j).trimStart()
}
if(l)b.push(l)
}
if(b.length>3||b.some(l=>l.length>24))throw i
return [b,[53,19,17,5,31,32,60][w],q]
}
if(k==5){m='to '+m.replace(/^to\s+/i,'');if(m.length>80)throw i}
return [0,[m,n,q],[m,n],[n,m,r,iso(date(a,i))+'T06:00',q,w%6],[m,[2,1,3,2,5,4,2][w],n,r],[m,n,[3,1,3,2,5,0,1][w]],[w*89+i,m,r]][k]
}
let data,draft,file,rec,busy,muted,ac,focus=-1,at,hand,from=0,hit=-1,lift,raf,today
const buttons=[],rows=[],each=f=>Array.from({length:7},(_,i)=>f(i))
function scene(c,t,w,h,a,live){
let S=min(w/306,h/(live?495:630)),u=live?t-at:0,top=0,ink='#402334',gold='#ffc778',ivory='#fff1cf'
c.save();c.translate(w/2,h/2);c.scale(S,S)
function box(f,...r){c.fillStyle=f;c.fillRect(...r)}
function dot(f,x,y,r,b=r,z=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,b,z,0,7);c.fill()}
function p(f,s,l){
let v=new Path2D('M'+s)
if(l){c.lineWidth=l;c.strokeStyle=f;c.stroke(v)}else{c.fillStyle=f;c.fill(v)}
}
function text(s,x,y,z=13,f=ivory,m=240){
c.font='500 '+z+'px Jost,Futura,system-ui';c.textAlign='center';c.fillStyle=f;c.direction=G.way(s);c.fillText(s,x,y,m)
}
function thing(k){
let blue='#91c6bc',red='#d54942'
c.lineCap='round'
dot('#3c192b77',0,20,32,5)
if(!k){
for(let i of [-16,1]){
p(ivory,i+' -26l19 44',2);dot(gold,i,-26,3)
}
dot(red,0,3,19)
for(let i=-12;i<=12;i+=5)dot('#ff9480',i*.7,3,2,15,.6)
p('#ff7965','-14 12Q-32 20 -40 7M-17 7Q-10 -8 13 -9M-14 11Q-5 -3 15 -5',2)
}else if(k==1){
p(blue,'-26 0Q-21 30 20 17L26 0Z')
dot(ivory,0,0,28,5);dot('#e07144',0,-4,24,6);dot(gold,0,-9,5)
p(ivory,'-20 6Q0 14 20 6',2)
}else if(k==2){
p(gold,'-29 10Q-21 -25 8 -16Q24 -10 26 17L4 4Q-4 21 -29 10')
p('#c16938','-26 10Q-5 4 4 -8L4 5Q-5 20 -26 10')
p(ivory,'5 4l27 7 -2 7 -26 -10')
}else if(k==3){
box(ivory,-31,-19,62,40)
p('#d59972','-31 -19L0 5L31 -19M-31 21L0 -3L31 21',1)
dot(red,0,4,8);dot('#fb8461',0,3,5)
}else if(k==4){
box('#df7553',-25,-19,50,40)
box('#bdc8d4',-21,-14,42,29)
p('white','-20 6L0 -14H12L-17 15H-20ZM-4 15L21 -10V-4L2 15')
}else if(k==5){
for(let i of [-1,1]){
c.save();c.translate(i*14,0);c.rotate(i*.3)
p(gold,'-8 -10H8Q8 8 0 3Q-8 5 -8 -10')
p(ivory,'-10 -19H10Q11 4 0 4Q-11 4 -10 -19M0 4V18M-8 18H8',2);c.restore()
}
}else{
box(blue,-17,-15,34,36);box(gold,-19,-20,38,6)
for(let j of [-1,1])for(let i of [-1,1])dot('#23775a',i*5,j*5,5,7,i*j*.8)
p(ivory,'-13 -10v23M0 1L5 19',2)
}
}
if(!live){
box('#192339',-2*w/S,-h/S,4*w/S,2*h/S)
c.translate(0,-36)
text([a[0]&&'for '+a[0],a[1]&&'from '+a[1]].filter(Boolean).join(' · '),0,-247,18)
}
let hCanvas=h,state=each(i=>{
let q=t-1-i*1.24,b=live?+(i<today):E((q-.35)/.58),
f=live?i==focus?hit>=0?1:from+(1-from)*E(u*3):0:E(q*2.6)*(i==6?1:1-E((q-.72)*2)),
j=live&&hit==i&&u<.5&&!calm.matches?sin(u*PI*2):0,
gap=28*b+(1-b)*(live&&i==today?10:0)
if(live&&hand?.i==i){
if(i>today)j=hand.p
else f=max(f,hand.p)
}
gap+=f*(69-gap)+j*5
let h=52+f*42+4*b
top+=h
return {b,f,j,gap,h}
})
let y=-top/2
dot('#140f2066',0,-y+21,146,11)
for(let x of [-118,118]){
box(ink,x-11,-y,22,24);box('#ad6647',x-8,-y,4,22)
}
box('#572e37',-143,y-10,286,top+22)
for(let x of [-142,131]){
box('#b96744',x,y,11,top)
box(gold,x+2,y,1,top)
}
for(let b of [y-12,-y]){
box('#824036',-149,b,298,13);box('#db8755',-149,b,298,4)
box(gold,-145,b+1,290,1)
}
state.forEach(({b,f,j,gap,h},i)=>{
let k=+a[i+4][0],r=h-gap-4,m=y+gap+r/2,
color=['#b94639','#126f70','#d67a36','#354f82','#a64060','#488061','#793d70'][i]
if(live){
let s=buttons[i].style
s.left=(w/2-131*S)/w*100+'%';s.width=262*S/w*100+'%'
s.top=(.5+y*S/hCanvas)*100+'%';s.height=h*S/hCanvas*100+'%'
}
box('#261c30',-131,y,262,h)
if(gap){
c.save();c.translate(0,y)
p('#905133','-126 0H126L108 '+gap+'H-108Z')
box('#602f32',-107,2,214,gap)
c.beginPath();c.rect(-130,0,260,gap);c.clip()
let z=.5+.57*f
c.translate(0,gap/2+(!b&&!f?5+2*sin(t*4):0));c.scale(z,z)
if(!live||i<=today&&(!lift||i!=focus))thing(k)
c.restore()
}
c.save();c.translate(j*3*sin(81*u),m);c.scale(1,min(1,r/25))
box(color,-129,-r/2,258,r)
box('#ffcf9477',-129,-r/2,258,2)
box('#28142c66',-129,r/2-3,258,3)
for(let n=0;n<54;n++)box('#ffdf9322',sin(17*n+i)*109,sin(2*n)*r*.44,12+7*cos(n),.7)
for(let d of [-1,1]){
c.save();c.scale(d,min(1,r/36))
p('#ffd78e99','19 0Q40 -26 62 0T112 0',1)
for(let n=0;n<3;n++){
c.save();c.translate(41+n*32,cos(n*3)*4)
if(i==1||i==5){
p(ivory,'-12 2Q-6 -12 0 -4Q6 -12 12 2Q6 9 0 12Q-6 9 -12 2')
if(i==5)p(color,'-10 0L0 -5L10 0L0 8Z')
}else for(let l=0;l<5+i;l++){
c.rotate(PI*2/(5+i))
dot(n%2?gold:ivory,0,7,i==3?1:2+i%2,i==2?2:5,i==6?.7:0)
}
dot(ink,0,0,4);dot(gold,0,0,2)
c.restore()
}
c.restore()
}
dot(ink,0,2,13);dot('#9c512f',0,0,11);dot(gold,0,-2,10);dot(ivory,-3,-5,5,3)
text(String(i+1),0,3,12,ink)
c.restore()
if(live&&lift&&i==focus){
let a=calm.matches?0:E((t-lift)*4),v=y+gap/2,z=1.07+.49*a
c.save();c.translate(0,v-a*min(47,v+hCanvas/(2*S)-46))
c.scale(z,z);thing(k);c.restore()
}
y+=h
})
if(!live&&t>8.6){
c.globalAlpha=E((t-8.6)*2)
let s=G.letters(a[10].slice(1)),n=s.length>100?38:28,b=[]
while(s.length){
let i=s.length<=n?s.length:s.lastIndexOf(' ',n)
if(i<8)i=n
b.push(s.splice(0,i).join('').trim())
}
if(b.length>4){
c.globalAlpha=E((t-9.1)*2)
let h=21*b.length+28,y=-52-h/2
box('#110c2366',-195,y+6,398,h)
box(ivory,-199,y,398,h)
box(gold,-199,y,398,4)
b.forEach((s,i)=>text(s,0,y+30+i*21,17,ink,366))
}else b.forEach((s,i)=>text(s,0,269+i*18,16,ivory,320))
}
c.restore()
}
function sound(r,id=-1){
let a=id<0?draft||data:data,b=new AudioBuffer({length:r*(id<0?12:1),sampleRate:r,numberOfChannels:1}),v=b.getChannelData(0),s=11
each(i=>{
if(id>=0&&i!=id)return
let k=id>=0&&i>today?3:+a[i+4][0],f=[89,364,700,120,500,986,550][k]*6.28,z=0
for(let j=0;j<r*.8;j++){
let t=j/r,x=t%.19
z+=[.04,.16,.69,.4,.8,.05,.28][k]*((s=s*16807%2147483647)/1e9-1-z)
v[(id<0?Math.round(r*(1+i*1.24)):0)+j]=1.7*K(1-t/.8)*K(t*100)*(.34*z*(.26+.74*K(1-7*x))+.08*sin(t*f)*Math.exp(-(k==5?6:29)*x))
}
})
return b
}
function hush(){G.close(ac);ac=null}
function play(i){
if(muted)return
try{
if(!ac){ac=new AudioContext();ac.onstatechange=()=>{if(ac?.state=='interrupted')hush()}}
ac.resume().catch(()=>{})
let b=ac.createBufferSource();b.buffer=sound(24000,i);b.connect(ac.destination);b.start()
}catch{}
}
$('#ear').onclick=e=>{
muted=!muted;e.target.textContent=muted?'sound':'mute';G.loud(!muted)
if(muted)hush();else play(max(0,focus))
}
function paint(){
cancelAnimationFrame(raf)
if(busy||document.hidden||D.open)return
let t=now()
let c=C.getContext('2d')
c.clearRect(0,0,C.width,C.height)
scene(c,calm.matches?at+1:t,C.width,C.height,data,true)
if(!calm.matches&&(lift||t-at<.6||today>=0&&today<7&&focus!=today&&t-at<4))raf=requestAnimationFrame(paint)
}
new ResizeObserver(size).observe($('main'))
function size(){
if(D.open||busy)return
let z=min(devicePixelRatio,2)
C.width=C.clientWidth*z;C.height=C.clientHeight*z;paint()
}
function clock(force){
let n=each(i=>date(data,i)<=new Date()).filter(Boolean).length-1
let end=n==6&&day(date(data,6),1)<=new Date()
if(!force&&(end?7:n)==today)return
today=end?7:n;at=now()-1;hit=-1
if(focus>n)focus=-1
$('#for').textContent=[data[0]&&'for '+data[0],data[1]&&'from '+data[1]].filter(Boolean).join(' · ')
Y.textContent=(end&&focus>=0?'all seven are yours. ':'')+(focus>=0?'lift out the '+things[+data[focus+4][0]]:end?'all seven are yours to keep.':n<0?'first one '+label(date(data,0))+' at six':'pull drawer '+(n+1))
buttons.forEach((b,i)=>b.setAttribute('aria-label','drawer '+(i+1)+', '+label(date(data,i))+(focus==i?', lift out the '+things[+data[i+4][0]]:i<=n?', open':', closed')))
paint()
}
function use(i,p=0){
if(lift)return
clock()
play(i)
if(i==focus){
let k=+data[i+4][0]
try{history.replaceState({i,key:location.hash},'')}catch{}
lift=now();paint()
setTimeout(()=>{lift=0;location.href=location.origin+'/'+pages[k]+'/you/#'+G.write(gift(data,i))},calm.matches?0:260)
return
}
if(i<=today){focus=i;from=p}
clock(true);hit=i>today?i:-1;at=now()
if(hit>=0){
Y.textContent=label(date(data,i))+' at six in the morning'
let stamp=at
setTimeout(()=>{if(hit==i&&at==stamp&&!lift&&!hand)clock(true)},2600)
}
paint()
}
each(i=>{
let b=document.createElement('button')
$('main').append(b);buttons.push(b)
b.onclick=e=>{if(!e.detail)use(i)}
b.onpointerdown=e=>{
if(e.isPrimary&&!e.button){hand={id:e.pointerId,i,y:e.clientY,p:0};b.setPointerCapture(e.pointerId)}
}
b.onpointermove=e=>{
if(hand?.id==e.pointerId&&!calm.matches){hand.p=K((e.clientY-hand.y)/75);paint()}
}
b.onpointerup=b.onlostpointercapture=b.onpointercancel=e=>{
if(hand?.id!=e.pointerId)return
let p=hand.p;hand=null
if(e.type=='pointerup')use(i,p);else paint()
}
})
function load(){
let a,bad=false
try{
if(location.hash.length>=1900)throw 0
a=G.read()
if(!Array.isArray(a)||a.length!=11||a[2]>'9999-12-25'||a.some((s,i)=>i==3?!Number.isInteger(s)||!weeks[s]:typeof s!='string')||a[0].length>18||a[1].length>20||iso(date(a,0))!==a[2]||!/^\d{4}-\d\d-\d\d$/.test(a[2]))throw 0
each(i=>gift(a,i))
}catch{
bad=location.hash||location.pathname.includes('/you')
a=['jo','sam',iso(day(new Date(),-2)),6,...lines[6]]
}
data=a;focus=history.state?.key==location.hash?history.state.i:-1
clock(true);size()
if(bad)Y.textContent="part of this link is missing. here's one anyway."
}
onhashchange=load
onresize=calm.onchange=size
G.nap(()=>{hand=null;cancelAnimationFrame(raf);hush()},()=>{clock();size()})
setInterval(()=>{if(!document.hidden)clock()},1000)
weeks.forEach(w=>W.add(new Option(w)))
each(i=>{
let b=document.createElement('details')
b.innerHTML='<summary></summary><select aria-label="thing"></select><textarea aria-label="words" dir="auto"></textarea>'
let [l,s,t]=b.children
things.forEach(x=>s.add(new Option(x)))
$('section').append(b)
rows.push({b,l,s,t})
b.oninput=()=>l.textContent=(i+1)+' · '+things[s.selectedIndex]+' · '+t.value.slice(0,90)
})
function fresh(){
file=draft=null;B.hidden=true;I.textContent='';A.textContent='as a video'
}
function fill(){
rows.forEach(({b,s,t},i)=>{
let v=lines[W.selectedIndex][i]
s.selectedIndex=+v[0];t.value=v.slice(1);b.open=false;b.oninput()
})
fresh()
}
let week=W.selectedIndex,kept=[]
W.onchange=()=>{
kept[week]=rows.map(({s,t})=>[s.selectedIndex,t.value])
week=W.selectedIndex
if(!kept[week])return fill()
rows.forEach(({b,s,t},i)=>{
;[s.selectedIndex,t.value]=kept[week][i]
b.open=false;b.oninput()
})
fresh()
}
H.onchange=()=>Z.hidden=H.selectedIndex!=2
F.oninput=fresh
G.fit(D)
$('#make').onclick=()=>{hush();D.showModal()}
$('#close').onclick=()=>D.close()
D.onclose=size
D.oncancel=e=>{if(busy)e.preventDefault()}
function read(){
let d=new Date(),v=H.selectedIndex,x=v==2?Z.value:iso(day(d,v?(8-d.getDay())%7||7:1))
if(!x){I.textContent='pick a first day';Z.focus();return}
if(!/^[1-9]\d{3}-\d\d-\d\d$/.test(x)||x>'9999-12-25'){I.textContent='pick another date';return}
let a=[N.value.trim(),R.value.trim(),x,W.selectedIndex,...rows.map(({s,t})=>s.selectedIndex+t.value.trim())]
try{each(i=>gift(a,i))}
catch(i){
let {b,t,s}=rows[i]
b.open=true;t.focus()
t.setCustomValidity(!t.value.trim()?'a few words first':s.selectedIndex?'up to '+[0,60,90,240,60,80,80][s.selectedIndex]+' characters':'three lines of 24 or less')
t.reportValidity();t.setCustomValidity('')
I.textContent='drawer '+(i+1)+' needs '+(!t.value.trim()?'a few words':s.selectedIndex?'a shorter line':'three lines of 24 or less')
return
}
return a
}
F.onsubmit=e=>{
e.preventDefault()
let a=read()
if(!a)return
let url=location.origin+'/drawers/you/#'+G.write(a)
if(url.length>=1900){I.textContent='a little less to fit in the post, please';return}
G.send(url,{info:I,box:B})
}
const opts={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>rec=(await m.canFilm({...opts,sound:true})).ok?m:false).catch(()=>rec=false)
window.DRAWERS={seconds:12,draw:(c,t,w,h)=>scene(c,t,w,h,draft||data),sound}
A.onclick=async()=>{
if(file){
try{if(navigator.canShare?.({files:[file]}))return await navigator.share({files:[file]})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.download=file.name;a.href=URL.createObjectURL(file);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!rec){I.textContent=rec===false?'no video here. the link still works.':'one moment, then try again';return}
draft=read()
if(!draft)return
busy=F.inert=true;A.textContent='0%';I.textContent=''
try{
let m=await rec.film({...opts,seconds:12,sound:sound(48000),draw:(c,t)=>DRAWERS.draw(c,t,1080,1350),onProgress:p=>A.textContent=Math.round(100*p)+'%'})
file=new File([m.blob],'drawers.mp4',{type:'video/mp4'});A.textContent='send the video'
}catch{fresh();I.textContent='no video here. the link still works.'}
finally{busy=F.inert=false;draft=null}
}
fill();load()
document.fonts.load('500 14px Jost').then(paint,paint)
})()
