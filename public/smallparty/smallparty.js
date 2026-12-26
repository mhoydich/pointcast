/* A very small party for somebody who is staying in: working the night shift on New Year's Eve, or ill, or happy at home. They pull a cord, the lamp goes out, a mirror ball the size of an orange comes down, a banner opens with what was written, and three guests and a cat make the music. On the last night of the year it counts down to their real midnight; any other night they can make it midnight themselves. Nothing flashes, the lights glide: pointcast.xyz/smallparty/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),A=$('#go'),H=$('#horn'),F=$('#film'),S=$('#say'),I=$('#status'),B=$('#link'),[W,N]=$('form').elements,
{sin,cos,min,max,PI,exp,floor}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>Date.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
list=s=>s.split('|'),names=list('plant|kettle|lamp|goldfish|robot vacuum|coat stand|teddy|radio|DJ cat'),
lines=list("happy new year, night shift|we saved you the good chair|the whole party came to you|no shoes. no small talk.|a very small party for two|you made it through the week|happy birthday, homebody|the cat takes requests"),
sets=[list('living room|hospital|hotel|kitchen|night desk'),names.slice(0,8),names.slice(0,8),names.slice(0,8),list('rose|honey|mint|sky|violet')],
guest=v=>[...v.slice(3,6),8],url=v=>location.origin+'/smallparty/you/#'+G.write(v)
let data=[lines[0],'sam',0,0,1,2,0],clip
function valid(v){
return Array.isArray(v)&&v.length==7&&[0,1].every(i=>typeof v[i]=='string'&&v[i].length<640&&G.letters(v[i]).length<=(i?24:50))&&v[0].trim()&&sets.every((a,i)=>Number.isInteger(v[i+2])&&a[v[i+2]])&&new Set(guest(v)).size==4&&url(v).length<900
}
if(location.hash||location.pathname.includes('/you'))try{
let v=G.read()
if(!valid(v))throw 0
data=v
}catch{S.textContent="part of this link is missing. here's one anyway."}
let start,end,pull=0,held,muted,busy,file,movie,raf,on=[1,1,1,1]
const places=[[63,345],[180,345],[297,345],[272,232]]
function draw(c,t,w,h,live=false){
let [msg,by,r,,,,col]=live?data:clip||data,cast=guest(live?data:clip||data),still=live&&calm.matches,
v=live?t:t-1.25,d=live?(end||1e12)-now():8-v,
party=v>=0,p=still?+party:E(v),z=still?+(d<=-6):E(-d/(live?6:3)),hot=p*(1-z),
horn=live?held==null?0:K((now()-held)*4):E((v-4)*5)*E((5-v)*5),
jump=still?0:horn*13,beat=still?0:hot*sin(PI*2*v)**2,
s=min(w/360,h/450),a=w/s/2,b=h/s/2,
ink='#241c38',milk='#fff1c3',gold='#ffbd55',red='#ee6652',sea='#48b7a9',blue='#516990',hue=[333,36,153,203,267][col],
color=i=>'hsl('+(hue+i)+',86%,69%)',
box=(f,x,y,w,h,r=0)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);c.fillStyle=f;c.fill()},
dot=(f,x,y,r,h=r,o=0)=>{c.beginPath();c.ellipse(x,y,r,h,o,0,7);c.fillStyle=f;c.fill()},
at=(x,y,o=0)=>{c.save();c.translate(x,y);c.rotate(o)},pop=()=>c.restore(),
line=(f,l,x,y,u,v)=>{c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=f;c.lineWidth=l;c.stroke()},
path=(f,x)=>{c.fillStyle=f;c.fill(new Path2D('M'+x))},
glow=(x,y,r,f)=>{let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,'transparent');dot(g,x,y,r)},
text=(l,x,y,n,w,f=ink)=>{c.font='600 '+n+'px Jost,system-ui';c.fillStyle=f;c.direction=G.way(l);c.textAlign='center';c.fillText(l,x,y,w)}
at(w/2,h/2);c.scale(s,s);c.translate(-180,-225);c.lineCap='round'
box(['#744452','#51707c','#595072','#376566','#383958'][r],180-a,225-b,2*a,2*b)
for(let i=-30;i<52;i++){
let x=i*16
box('#ffc49a16',x,-900,4,1220)
if(r==3)line(ink,.7,-500,x,900,x)
}
box(ink,180-a,291,2*a,500)
box('#643749',180-a,302,2*a,500)
for(let i=-14;i<15;i++)line('#26172d77',2,180+i*35,302,180+i*75,600)
box(ink,18,22,109,159,4)
box(blue,25,29,95,143)
dot(milk,91,58,15)
for(let i=0;i<9;i++){
let x=25+i*10,y=105+23*sin(i*35)
box('#273253',x,y,12,172-y)
for(let j=y+5;j<164;j+=12)box(i%3?gold:party&&-d>=(still?0:i*.09+(j-y)*.009)?milk:blue,x+3,j,4,5)
}
box(ink,68,26,5,152);box(ink,20,90,105,5);box('#c07b5e',12,177,120,6)
dot('#311e37',180,375,177,61);dot('#a14959',180,370,172,58);dot('#fda567',180,370,162,51);dot('#763552',180,370,158,48)
if(r<3){
let f=r?'#e4c5a5':'#24797e'
for(let x of [70,190])box(ink,x,281,10,27)
box(r?blue:'#224856',56,203,158,91,14)
for(let x of [66,136])box(f,x,209,66,52,10)
box(r?milk:sea,57,259,157,19,8)
for(let x of [48,196])box(f,x,245,25,43,9)
at(100,238,.22);box(gold,-22,-17,44,34,6);path(red,'-16 0L0 -13L16 0L0 13Z');pop()
if(r==1){box(milk,171,186,33,29,4);box(red,184,191,7,19);box(red,178,197,19,7)}
if(r==2)text('207',164,242,18,50)
}else{
box('#bd6850',45,247,165,51)
for(let x of [52,129])box('#ed9761',x,255,70,39,3)
box(milk,41,243,174,9)
if(r==4){
box(ink,88,192,84,50,6);box('#327574',94,197,72,39)
path('#91d5ad','97 233L143 199H161L124 233');text('CAM 2',119,213,12,44,milk)
}else for(let x of [86,139]){box(ink,x,209,6,30);dot(gold,x,229,16);dot(red,x,229,12)}
}
for(let x=230;x<318;x+=11)box('#d08b6e',x,252,10,45,5)
box(milk,225,250,95,7,3)
line(gold,4,32,284,32,208);dot(ink,32,287,21,5)
if(!party||z==1)glow(38,217,192,'#ffb650')
path(party&&z<1?blue:gold,'16 188H47L59 223H4Z')
box(party&&z<1?'#10092996':'#170d282e',180-a,225-b,2*a,2*b)
c.globalAlpha=hot*.64
for(let i=0;i<37;i++){
let x=180+sin(i*17+(still?0:v*.63))*178,y=155+127*cos(i*5+(still?0:v*.35))
dot(color(i%3*34+17*sin(v*.64)),x,y,13,7,i)
}
c.globalAlpha=1
let date=new Date,real=live&&nye(),m=real?date.getMinutes():d<=0?0:d<=60?59:55
at(265,59)
for(let [f,r] of [[ink,37],[gold,33],[milk,30]])dot(f,0,0,r)
for(let i=0;i<12;i++){c.rotate(PI/6);dot(ink,0,-26,1.6)}
for(let i of [m/60,((real?date.getHours():d<=0?0:11)+m/60)/12]){
at(0,0,PI*2*i);line(ink,3,0,0,0,i==m/60?-24:-15);pop()
}
dot(red,0,0,3);pop()
let y=138-70*hot+(live?pull:36*E(t)*E(2-t))
line(milk,2,331,-600,331,y);dot(gold,331,y,8,12)
if(party){
at(180,60*p-180*(1-p))
line(ink,3,0,-600,0,0)
glow(0,0,95,color(0))
dot(ink,0,0,28)
for(let i=-4;i<=4;i++){
let w=Math.sqrt(712-i*i*36)
for(let j=0;j<10;j++){
let a=((j+(still?0:(v+min(0,d))*1.4+(live?6:3)*.7*(1-(1-K(-d/(live?6:3)))**2)))%10+10)%10*.314
box(j%3?color(j*14):milk,w*cos(a)-2,i*6-2,5,5)
}
}
pop()
at(179,140);c.scale(1,max(.001,p))
for(let i of [-1,1])line(gold,2,157*i,-70,142*i,-33)
box(ink,-151,-36,302,80,5)
box(milk,-150,-40,300,80,5)
for(let i of [-142,142])dot(red,i,-33,3)
let l=z==1?'thank you for coming':msg,q=G.letters(l),rows=[]
while(q.length){
let j=q.lastIndexOf(' ',18)
rows.push(q.splice(0,q.length<=18||j<7||q.length-j>37-18*rows.length?18:j+1).join('').trim())
}
if(z==1||!live&&t>=10)rows=['thank you for coming',by].filter(Boolean)
rows.forEach((l,i)=>text(l,0,7+(i-(rows.length-1)/2)*23,rows.length==1?28:21,286))
pop()
}
cast.forEach((k,i)=>{
let cat=k==8,[x,y]=places[i],active=live?on[i]:true,
b=active?beat:0,f=d<61&&d>0,sleep=cat&&(!party||z>.75)
dot('#170d2888',x,y+37,43,8)
at(x,y-jump-b*5)
if(cat){
if(party){
box(ink,-42,4,84,20,5);dot('#151324',0,5,36,11)
dot(red,0,5,15,6);dot(milk,23*b,6,3)
}
c.translate(0,sleep?1:-13)
dot('#df8541',9,0,30,15)
path(gold,'-27 -2L-28 -35L-10 -24H10L25 -35L25 -2')
dot(gold,0,-7,27,19)
for(let j of [-1,1]){
if(!sleep){dot(ink,j*27,-8,7,13);line(sea,2,j*30,-14,j*30,-4)}
dot(milk,j*6,0,8,6)
}
dot(ink,0,-3,4,3)
dot(gold,14+10*b,16,9,6)
}else{
c.rotate((i-1||.6)*b*.16)
if(!k){
for(let j=-3;j<=3;j++){at(0,0,j*.46);dot(j%2?sea:'#277964',0,-24,12,27);pop()}
box(red,-23,-6,46,42,8);box(gold,-26,-7,52,8)
}else if(k==1){
dot(ink,0,-9,28);dot(milk,0,-8,22)
path(gold,'-16 9L-44 -21H-30L0 4')
dot(sea,0,9,30,25);box(ink,-19,-18,38,6)
if(b)dot('#fff9',-38,-25-24*b,7,10)
}else if(k==2){
line(gold,6,0,-10,0,33);dot(gold,0,34,22,5)
path(red,'-20 -34H20L35 10H-35Z');box(gold,-36,7,72,5)
}else if(k==3){
dot('#80dfffaa',0,2,34);box(milk,-23,-28,46,4)
path(red,'6 2L28 -15V17Z');dot(gold,-6,2,19,15)
}else if(k==4){
dot(ink,0,18,41,20);dot(sea,0,8,41,22);dot(milk,24,7,5)
}else if(k==5){
for(let j of [-1,1]){
line(gold,6,0,32,j*22,38);line(gold,6,0,1,j*24,-22)
}
box(gold,-5,-37,10,74);dot(red,0,-8,16)
}else if(k==6){
for(let j of [-1,1])dot(gold,j*21,-21,11)
dot('#bc6846',0,17,24);dot(gold,0,-6,27);dot(milk,0,5,11,7)
}else{
line(milk,2,10,0,25,-43)
box(red,-36,-16,72,50,7)
for(let x=-26;x<=26;x+=6)box(ink,x,14,3,14)
}
c.translate(0,[14,3,-6,1,6,-9,-5,0][k])
}
for(let j of [-1,1]){let y=cat?-10:0;dot(milk,j*8,y,6,sleep?0:7);dot(ink,j*8+(f?x<240?3:-2:0),y-(f?4:0),3,sleep?1:4)}
if(!active&&party)text('×',23,13,17,18,milk)
if(party&&!cat){
c.scale(p,p)
c.translate(0,-[49,36,29,34,20,29,25,17][k]+(!k?z*47:0))
path(color(i*49),'-17 4L0 -28L17 4Z');dot(milk,0,-28,5);box(gold,-17,-4,34,5)
}
pop()
})
if(horn){
at(50,420,-.05)
box(gold,0,0,230*horn,15)
for(let i=0;i<220*horn;i+=22)line(red,6,i,0,i+7,15)
dot(red,230*horn,7,17,18-horn*10);pop()
}
if(party&&d<=0){
for(let i=0;i<90;i++){
let f=still?1:K(-d/(1.4+sin(i*4)*.75+i%4*.2))
box(color(i*43),180+sin(i*76)*220*f,73-470*f*(1-f)+(305+48*cos(i*7))*f,4,7)
}
dot(red,72,54,22,27);line(milk,1,72,81,64,112)
}
if(party&&d>0&&d<=5){
dot(ink,265,59,32);text(''+Math.ceil(d),265,73,40,60,milk)
}
pop()
}

function music(rate,k){
let n=k==10?1:k==11?3:8,b=new AudioBuffer({sampleRate:rate,numberOfChannels:1,length:n*rate}),x=b.getChannelData(0),r=47
function hit(at,d,m,f){
let w=6.283*220*2**(m/12)
for(let i=0;i<d*rate;i++){
let t=i/rate,p=t*w,u=t/d,h=(r=r*16807%2147483647)/1073741824-1
x[(Math.round(at*rate)+i)%x.length]+=f(p,t,u,h)*min(1,t*180,(1-u)*9)
}
}
if(k==10)hit(0,1,2,(p,t)=>.19*Math.tanh(4*sin(p+6*sin(31.416*t)+2*sin(2*p))))
else if(k==11){
for(let i of [0,4,7,11,14,19])hit(i*.025,2,5+i,(p,t)=>.12*sin(p)*exp(-2.5*t))
}else for(let i=0;i<32;i++){
let j=i%8,a=i*.25+j%2*.035,m=[5,2,-3,0][i>>3],l=[17,21,24,0,21,19,17,0,14,17,21,0,24,21,0,17,12,16,19,21,0,19,16,12,14,0,12,9,12,0,16,0][i]
if(k==9){
if(!(j%2))hit(a,.32,0,(p,t)=>.33*sin(.24*p-13*exp(-44*t))*exp(-12*t))
if(j==2||j==6)hit(a,.16,0,(p,t,u,h)=>.15*h*exp(-24*t))
}else if(!k)hit(a,.13,0,(p,t,u,h)=>h*(j%2?.105:.04)*sin(PI*u)**3)
else if(k==8){
if(j==7||i==20)hit(a,.21,0,(p,t,u,h)=>.09*(h+sin(p*(2-1.8*u)))*sin(PI*u))
}else if(k==2){
if([0,3,4,6].includes(j))hit(a,.39,m-12+(j==6?7:0),(p,t)=>.2*(sin(p)+.21*sin(2*p))*exp(-5*t))
}else if(k==6){
if(!j)for(let q of [0,7])hit(a,2,m+q,(p,t,u)=>.09*sin(p)*sin(PI*u))
}else if(l)hit(a,.32,l-(k==7?12:k==4?24:0),(p,t,u)=>.14*sin(p+.3*sin(32*t)+(k==3?5*exp(-40*t):0))*(k==1?sin(PI*u):exp(-8*t)))
}
return b
}
function sound(r){
let b=new AudioBuffer({sampleRate:r,numberOfChannels:1,length:12*r}),x=b.getChannelData(0)
for(let k of [...guest(clip||data),9,10,11]){
let y=music(r,k).getChannelData(0),at=k==11?9.25:k==10?5.25:1.25
for(let i=Math.round(at*r),j=0;i<x.length&&(k!=10||j<r);i++,j++)x[i]+=.78*y[j%y.length]*K((x.length-i)/r/2)
}
return b
}
window.SMALLPARTY={seconds:12,draw,sound}
let ac,gains=[],horn,master
function stop(){
horn=held=null;G.close(ac);ac=null;gains=[]
}
function play(k,at=0){
let a=ac,s=a.createBufferSource(),g=a.createGain()
s.buffer=music(24000,k);s.loop=k!=11
s.connect(g);g.connect(master);s.start(at)
return g.gain
}
function band(){
if(muted||!start||done||bang||ac||D.open)return
try{
ac=new AudioContext()
let a=ac
a.onstatechange=()=>{if(ac===a&&a.state=='interrupted')stop()}
a.resume().catch(()=>{if(ac===a)stop()})
master=ac.createGain();master.connect(ac.destination)
let t=ac.currentTime+.19
gains=[...guest(data),9].map((k,i)=>{
let g=play(k,t);g.value=on[i]??1;return g
})
}catch{stop()}
}
const nye=(d=new Date)=>d.getMonth()==11&&d.getDate()==31
let drag,done,bang,last
const actions=list('shaker|whistle|bass|bubbles|bass|pluck|chords|tune|scratch'),
buttons=guest(data).map((k,i)=>{
let e=document.createElement('button')
$('main').append(e)
e.setAttribute('aria-label',names[k]+' · '+actions[k])
e.onclick=()=>{
band()
ac?.resume().catch(()=>{})
on[i]^=1
gains[i]?.setTargetAtTime(on[i],ac.currentTime,.02)
ui()
}
return e
})
function ui(){
let run=start&&!done
buttons.forEach((e,i)=>{e.hidden=!run;e.setAttribute('aria-pressed',!!on[i])})
H.hidden=!run
A.hidden=!!(run&&end)
A.textContent=run?'make it midnight':'pull the cord'
}
function paint(){
cancelAnimationFrame(raf)
if(document.hidden||busy||D.open)return
let t=now(),d=end-t
if(start&&!done){
if(!end&&nye()){end=new Date().setHours(24,0,0,0)/1000;ui()}
if(d<=0&&!bang){
bang=true
if(ac){play(11);master.gain.setTargetAtTime(0,ac.currentTime+1,1.25)}
}
if(d<=5&&last!==max(0,Math.ceil(d))){
last=max(0,Math.ceil(d))
if(d>0)S.textContent=last
else S.textContent=new Date(end*1000).getMonth()==0&&new Date(end*1000).getDate()==1?'happy new year!':'midnight!'
}
if(d<=-6){
done=true;stop();ui();S.textContent='thank you for coming'+(data[1]?' · '+data[1]:'')
}
if(!done)raf=requestAnimationFrame(paint)
}
draw(C.getContext('2d'),start?t-start:-1,C.width,C.height,true)
}
function size(){
let w=C.clientWidth,h=C.clientHeight,s=min(w/360,h/450),z=min(devicePixelRatio,2)
C.width=w*z;C.height=h*z
buttons.forEach((e,i)=>{
let [x,y]=places[i]
e.style.left=w/2+(x-180)*s+'px'
e.style.top=h/2+(y-225)*s+'px'
})
paint()
}
function go(){
if(start&&!done){if(!end)end=now()+5}
else{
let d=new Date
end=nye()?d.setHours(24,0,0,0)/1000:undefined
done=bang=false;start=now();last=null;band()
S.textContent=[data[0],data[1]&&'from '+data[1],'tap the guests',end&&'countdown at your midnight'].filter(Boolean).join(' · ')
}
ui();paint()
}
A.onclick=go
C.onpointerdown=e=>{
if(start&&!done||!e.isPrimary||e.button)return
C.setPointerCapture(e.pointerId);drag=e
}
C.onpointermove=e=>{
if(drag?.pointerId!=e.pointerId)return
pull=calm.matches?0:min(60,max(0,e.clientY-drag.clientY));paint()
}
C.onpointerup=C.onlostpointercapture=C.onpointercancel=e=>{
if(drag?.pointerId!=e.pointerId)return
pull=0;drag=null
if(e.type=='pointerup')go();else paint()
}
function blow(){
if(held!=null||done)return
held=now()
if(ac){horn??=play(10);horn.setTargetAtTime(1,ac.currentTime,.006)}
}
function release(){
held=null
if(ac&&horn)horn.setTargetAtTime(0,ac.currentTime,.01)
}
H.onpointerdown=e=>{H.setPointerCapture(e.pointerId);blow()}
H.onpointerup=H.onlostpointercapture=()=>{
let a=held
if(a!=null)setTimeout(()=>{if(a==held)release()},360-1000*(now()-a))
}
H.onpointercancel=H.onblur=release
H.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)blow()}}
H.onkeyup=release
H.onclick=e=>{if(!e.detail){blow();setTimeout(release,750)}}
$('#mute').onclick=e=>{
muted=!muted;G.loud(!muted);e.target.textContent=muted?'sound off':'sound on'
if(muted)stop();else if(!done)band()
}
G.nap(()=>{drag=null;pull=0;stop();cancelAnimationFrame(raf)},()=>{size();if(!done)band()})
new ResizeObserver(size).observe(C)
let controls=sets.map((a,i)=>{
let s=document.createElement('select')
a.forEach(x=>s.add(new Option(x)))
s.setAttribute('aria-label',i==4?'lights':i?'guest '+i:'room')
s.selectedIndex=data[i+2]
if(i>0&&i<4){
let old=s.selectedIndex
s.onchange=()=>{
let other=controls.find((b,j)=>j>0&&j<4&&b!=s&&b.selectedIndex==s.selectedIndex)
if(other){other.selectedIndex=old;other.onchange()}
old=s.selectedIndex;fresh()
}
}
$('#cast').append(s);return s
})
let j=0
W.value=lines[0];N.value=''
function fresh(){
file=null;I.textContent='';B.hidden=true;F.textContent='as a video'
}
$('form').oninput=e=>{
let a=e.target
fresh()
if(e.isComposing||a!=W&&a!=N)return
let n=a==W?50:24,l=G.letters(a.value)
if(l.length>n){a.value=l.slice(0,n).join('');I.textContent=n+' letters at most'}
}
$('#idea').onclick=()=>{W.value=lines[++j%8];fresh()}
$('#make').onclick=()=>{stop();D.showModal()}
$('#back').onclick=()=>D.close()
D.onclose=()=>{size();if(!done)band()}
G.fit(D)
function draft(){
let v=[W.value.trim(),N.value.trim(),...controls.map(s=>s.selectedIndex)]
if(valid(v))return v
I.textContent=!v[0]?'a banner first':new Set(guest(v)).size<4?'three different guests, please':'a little shorter, please'
}
$('form').onsubmit=e=>{
e.preventDefault()
let v=draft()
if(v)G.send(url(v),{info:I,box:B})
}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
D.oncancel=e=>{if(busy)e.preventDefault()}
F.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
let v=draft()
if(!v)return
if(!movie){I.textContent='try the link instead.';return}
fresh();busy=$('form').inert=true;F.textContent='0%'
try{
clip=v
let m=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=Math.round(p*100)+'%'})
file=new File([m.blob],'party.mp4',{type:'video/mp4'});F.textContent='send the video'
}catch{F.textContent='try again';I.textContent='the link still works.'}
finally{busy=$('form').inert=false;clip=null}
}
onhashchange=()=>location.reload()
addEventListener('blur',release)
setInterval(()=>{if(!start)paint()},15000)
ui();size()
document.fonts.load('600 21px Jost').then(size,size)
})()
