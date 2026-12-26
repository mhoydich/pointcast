/* A big-letter postcard from anywhere, the old linen kind, with a small painting inside every letter. A place of up to sixteen letters in any alphabet, eight scenes, four times of day, and a message on the back with a stamp and a postmark that says NOT LOST. It never names a real company, and the place is only what somebody typed: pointcast.xyz/greetings/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,L=G.letters,C=$('canvas'),D=$('dialog'),F=$('form'),Y=$('#say'),A=$('#go'),P=$('#save'),V=$('#film'),I=$('#status'),B=$('#link'),[place,kind,sky,to,msg,from]=F.elements,
{min,max,abs,sin,cos,PI}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
ink='#172f49',iv='#fff1cd',red='#c73826',gold='#ffb637',sea='#007c87',hand='italic 25px "Bradley Hand","Segoe Print",cursive'
for(let [b,s] of [[kind,'beach|city|couch|airport|kitchen|woods|office|outer space'],[sky,'morning|noon|sunset|night']])for(let x of s.split('|'))b.add(new Option(x))
for(let b of [place,to,msg,from])b.dir='auto'
function cards([name,k,h,to,note,from,date]){
let c,r=37,R=()=>(r=r*16807%2147483647)/2147483647
function sheet(){
let a=document.createElement('canvas')
a.width=1500;a.height=1000
c=a.getContext('2d');c.scale(2.5,2.5);c.textAlign='center';c.lineJoin='round'
return a
}
function box(f,...q){c.fillStyle=f;c.fillRect(...q)}
function dot(f,x,y,r,b=r,a=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,b,a,0,7);c.fill()}
function path(f,s,n){
let p=new Path2D('M'+s)
if(n){c.strokeStyle=f;c.lineWidth=n;c.stroke(p)}
else{c.fillStyle=f;c.fill(p)}
}
function at(x,y,a=0){c.save();c.translate(x,y);c.rotate(a)}
function pop(){c.restore()}
function text(s,x,y,font=hand,w=275,f=ink){
c.direction=G.way(s);c.font=font;c.fillStyle=f;c.fillText(s,x,y,w)
}
function wash(y,...l){
let g=c.createLinearGradient(0,0,0,y)
l.forEach((f,i)=>g.addColorStop(i/(l.length-1),f))
return g
}
function grain(){
for(let i=0;i<17000;i++)box(i%2?'#fff8cf24':'#41172c14',600*R(),400*R(),R()*3,.7)
for(let i=0;i<400;i+=2)box('#6e383111',0,i,600,.6)
}
let back=sheet()
box(iv,0,0,600,400)
box('#956544',330,45,1,310)
text('P O S T   C A R D',165,50,'bold 17px Georgia',270,red)
at(32,93,-.035)
c.textAlign='left';c.font=hand
let lines=['']
for(let x of L(note.replace(/\r\n?/g,'\n').replace(/\n{3,}/g,'\n\n'))){
if(x=='\n'){lines.push('');continue}
let a=lines.at(-1)
if(a&&c.measureText(a+x).width>264){
let j=a.lastIndexOf(' ')<a.length*.6?a.length:a.lastIndexOf(' ')
lines[lines.length-1]=a.slice(0,j);lines.push((a.slice(j)+x).trimStart())
}else lines[lines.length-1]+=x
}
let gap=min(33,265/lines.length)
c.transform(1,0,-.09,1,14,0)
lines.forEach((l,i)=>text(l,0,i*gap+sin(i*7)*2,hand.replace('25',min(25,gap*.94))))
pop()
for(let [i,s] of [to,from].entries()){
box('#a58466',359,232+i*90,209,1)
text(i?'FROM':'TO',382,181+i*90,'bold 13px Georgia',60,red)
text(s,462,222+i*90,hand,204)
}
at(532,80,.08)
box(sea,-39,-49,78,98)
for(let i of [-1,1])for(let j=0;j<10;j++){
dot(iv,i*39,j*10-45,3);dot(iv,j*8-36,i*49,3)
}
dot(gold,0,-9,27)
path(ink,'-28 15L-5 -17L12 6L18 -1L29 15')
path(iv,'-15 -3L-5 -17L5 -3L-5 -7')
text('AIR   5',0,35,'bold 14px Georgia',60,iv);pop()
at(426,91,-.19)
for(let r of [39,44]){c.beginPath();c.arc(0,0,r,0,7);c.strokeStyle=ink;c.lineWidth=1.4;c.stroke()}
for(let i=-2;i<3;i++)path(ink,'44 '+i*7+'q22 -8 41 0t47 0',1)
text('NOT LOST',0,-4,'bold 14px Georgia',71)
text(date,0,14,'13px monospace',67);pop();grain()
let bg=sheet()
box(iv,0,0,600,400)
at(0,0);c.beginPath();c.rect(13,13,574,374);c.clip()
box(wash(380,['#5794b0','#1675ae','#693875','#101537'][h],['#fff1a5','#87dfdf','#ff9761','#36658a'][h],gold),13,13,574,374)
dot(h==3?iv:gold,503,85,49)
for(let i=0;i<46;i++)dot('#fff5dc91',70+451*R(),30+324*R(),h==3?1:12+42*R(),h==3?1:1+R()*4)
for(let i=0;i<4;i++){
c.beginPath();c.moveTo(0,400)
for(let x=0;x<=600;x++)c.lineTo(x,349+9*i+7*sin(x/49+i*2)+2*sin(x/14+i))
c.lineTo(600,400);c.fillStyle=[red,gold,sea,ink][i];c.fill()
}
for(let j=0;j<88;j++)box('#fff5',600*R(),344+42*R(),25*R(),1)
pop()
at(228,79,-.095)
let script='bold italic 55px Georgia,serif'
text('Greetings from',2,3,script,369,ink)
text('Greetings from',0,0,script,369,iv)
path(red,'-135 13Q4 1 179 16Q33 8 -135 19')
pop()
for(let x of [405,437,460])path(ink,x+' '+(67+10*sin(x))+'q9 -3 14 4q5 -9 14 -8',2)
grain()
function view(i){
let a=i*73%43,b=[red,sea,'#70425c','#e26831'][i%4],y=95+a
box(wash(200,[sea,'#306aa1','#c4514b',ink][k==7?3:i%3],['#ffe48d','#ffac73',iv][i%3],gold),0,0,100,200)
dot(iv,23+a,47+a,23)
for(let j=0;j<7;j++)dot('#fff7',R()*100,R()*90,29,2)
box([sea,ink,b,'#668888','#bf6237',sea,ink,ink][k],0,y,100,120)
at(50,y)
if(!k){
for(let j=0;j<34;j++)box(iv,R()*100-60,R()*88,17,1)
if(i%2){
path(ink,'-46 14H41L24 31H-30');path(iv,'-30 6L-3 -67V6');path(red,'2 -54L40 6H2')
}else{
path(ink,'-31 96Q10 -17 -12 -37Q17 -12 -15 96')
for(let j=-2;j<=2;j++){
at(-9,-36,j*.72);path(ink,'0 0Q-16 -45 14 -57Q4 -40 0 0');pop()
}
}
}
if(k==1)for(let j=-2;j<=2;j++){
let h=26+R()*89
box(j%2?b:ink,j*20-10,-h,22,h+40)
for(let z=6;z<h+20;z+=11)box(R()<.6?gold:sea,j*20-6,z-h,10,6)
}
if(k==2&&i%2){
box(ink,-42,-33,84,41);box(gold,-38,-29,76,32)
for(let x of [-27,19])dot(red,x,-17,14,19,x*.02)
dot(ink,1,-14,21)
path(ink,'-19 -18V-45L0 -26L21 -46V-15')
for(let x of [-8,9])dot(iv,x,-17,2)
}
if(k==2&&!(i%2)){
box(ink,-3,-49,6,58);dot(ink,0,8,26,5)
path(gold,'-39 -29L-21 -79H21L39 -29')
dot(iv,0,-29,39,7)
}
if(k==3&&i%2){
box(iv,-50,30,100,3)
at(0,-36,-.3-a/90)
path(ink,'-53 0L-55 -22H-49L-39 -6H32Q68 2 30 5H-36Z')
path(red,'20 0L-23 -41H-31L0 0L-27 42H-13Z');pop()
}
if(k==3&&!(i%2)){
path(ink,'-14 29V-36L-36 -64H37L14 -36V29')
box(red,-2,-96,4,33);box(iv,-20,-58,40,9)
}
if(k==4&&i%2){
dot(red,0,-9,36);dot(iv,-19,-18,4,10,.6)
path(ink,'0 -35Q-29 -35 -30 -60Q0 -59 0 -35Q8 -62 28 -59Q27 -34 0 -35')
}else if(k==4||k==6){
path(ink,'15 -32Q62 -39 39 -7L12 0',7)
path(k==4?red:sea,'-38 -46H24Q25 5 8 6H-25Q-38 5 -38 -46')
dot(iv,-7,-46,31,8);dot(ink,-7,-45,26,5)
path(iv,'-14 -59q-9 -11 0 -21t0 -20',3)
if(k==6){box(gold,-50,20,100,12);box(iv,-50,35,100,10)}
}
if(k==5)for(let j=-2;j<3;j++){
at(j*19,R()*75-33);path(j%2?ink:sea,'0 -72L-25 15H-7V66H6V15H26Z');pop()
}
if(k==7){
dot(b,0,-10,35)
dot(gold,-8,-22,12,8)
dot(iv,0,-10,68,6,-.4)
for(let j=0;j<42;j++)dot(iv,R()*100-50,R()*74+21,1.5)
}
pop()
}
let rows=name.normalize().toUpperCase().split('\n'),id=0
if(rows.length==1&&L(rows[0]).length>10&&/^[\p{Script=Latin}\p{Script=Cyrillic}\p{Script=Greek}\d .’'-]+$/u.test(rows[0])){
let a=L(rows[0]),i=Math.round(a.length/2)
for(let j of [0,1,-1,2,-2,3,-3])if(a[i+j]==' '){i+=j;break}
rows=[a.splice(0,i).join(''),a.join('').trim()]
}
let side=sheet(),face=sheet(),mask=sheet(),pics=sheet()
for(let [j,s] of rows.entries()){
let a=L(s),single=/^[\p{Script=Latin}\p{Script=Cyrillic}\p{Script=Greek}\d .’'-]+$/u.test(s)
let H=rows.length==1?198:94,N=a.length-(single?a.filter(l=>l==' ').length*.57:0),W=min(single?534:H*1.45,534/N),x=306-W*N/2
for(let l of single?a:[s]){
let n=single?l==' '?.43:1:a.length,w=W*n,y=113+j*118+19*((x+w/2-300)/265)**2
if(l!=' '){
for(let b of [side,face,mask]){
c=b.getContext('2d')
at(x+w/2,y)
c.direction=G.way(l);c.font='1000 120px "Arial Black",system-ui'
let m=c.measureText(l),t=m.actualBoundingBoxAscent,d=m.actualBoundingBoxDescent,r=m.actualBoundingBoxRight,p=m.actualBoundingBoxLeft,
sx=min(2.6,(w-9)/max(25,p+r)),sy=H/max(single?88:30,t+d)
if(single&&/[.’'-]/.test(l)){t=88;sx=min(sx,w/80)}
for(let i=b==side?15:0;i>=0;i--){
at(-i*.66,i)
c.scale(sx,sy)
let h=(p-r)/2
function pen(f,z){
c.strokeStyle=c.fillStyle=f;c.lineWidth=z;c.strokeText(l,h,t);c.fillText(l,h,t)
}
if(b==face||i==15)pen(ink,5+5/sx)
pen(b==side?i>11?ink:i>7?red:ink:iv,b==mask?4:4+2/sx)
pop()
}
pop()
}
c=pics.getContext('2d')
for(let i=0;i<n;i++){
at(x+i*W,y)
c.scale(W/100,H/200);c.beginPath();c.rect(0,-10,101,220);c.clip()
view(++id);pop()
}
}
x+=w
}
}
grain()
c.globalCompositeOperation='destination-in';c.drawImage(mask,0,0,600,400)
face.getContext('2d').drawImage(pics,0,0,600,400)
pics.width=mask.width=0
return [bg,side,face,back]
}
let v,paper,step=0,start=now(),raf,drag,lean=0,file,movie,busy,broken=''
function draw(c,t,w,h,angle=0){
let s=min(w/600,h/400),a=E(t/1.4),b=E((t-2)/1.2),f=cos(PI*E(t-7)),y=h/2
c.save()
c.fillStyle='#472d29';c.fillRect(0,0,w,h)
c.translate(w/2,y);c.scale(s,s)
let top=max(-y/s+33,-280)
c.save();c.globalAlpha=1-b
c.fillStyle='#a5653e';c.fillRect(-298,top-32,596,200)
c.fillStyle='#a5653e';c.fillRect(-298,-150,596,335)
for(let i=0;i<320;i++){
c.fillStyle=i%3?'#ffd68830':'#4f242856';c.fillRect(-298,i-142,596,1)
}
c.strokeStyle='#693731';c.lineWidth=5;c.strokeRect(-283,-133,566,300)
for(let x of [-221,221]){
c.fillStyle='#d58849';c.fillRect(x-25,top-27,50,54)
}
c.fillStyle='#db9e52';c.fillRect(-240,top-21,480,42)
c.fillStyle='#231717';c.fillRect(-229,top-11,458,22)
for(let x of [-237,237]){
c.fillStyle='#613529';c.beginPath();c.arc(x,top,4,0,7);c.fill()
}
c.restore()
c.beginPath();c.rect(-600,top-100*b,1200,y/s-top+100*b);c.clip()
c.translate(0,(top-184)*(1-a)+21*a*(1-b)+10*sin(PI*a))
c.rotate((.16-.29*a)*(1-b)+angle*.035)
let z=.68+.32*b-.04*abs(angle)
c.scale(z*max(.008,abs(f)),z)
c.transform(1,angle*.028+.06*sin(PI*E(t-7)),0,1,0,0)
c.fillStyle='#180e1499';c.fillRect(-293,-189,600,400)
let put=(i,x=0)=>c.drawImage(paper[i],x-300,-200,600,400)
if(f<0)put(3)
else{put(0);put(1);put(2,angle*7)}
c.restore()
}
window.GREETINGS={seconds:12,draw,sound(rate){
let b=new AudioBuffer({sampleRate:rate,length:rate*12,numberOfChannels:1}),d=b.getChannelData(0),r=1
for(let t of [.12,1.26,2.12,7.15])for(let i=0;i<rate*.72;i++){
let x=i/rate
d[Math.round(t*rate)+i]=t==1.26?.34*sin(463*x)*Math.exp(-25*x):.19*((r=r*16807%2147483647)/1e9-1)*sin(4.36*x)**4
}
return b
}}
const words=()=>['Greetings from '+v[0],kind.options[v[1]].text+' · '+sky.options[v[2]].text,v[3]&&'to '+v[3],v[4],v[5]&&'from '+v[5],'NOT LOST · '+v[6]].filter(Boolean).join('\n')
function paint(){
cancelAnimationFrame(raf);raf=0
if(busy||document.hidden)return
let u=calm.matches?3:now()-start,t=[min(u,1.6),min(2+u,4),min(7+u,8),max(7,8-u)][step]
draw(C.getContext('2d'),t,C.width,C.height,calm.matches?0:lean)
if(u<[1.4,1.2,1,1][step])raf=requestAnimationFrame(paint)
}
function size(){
let s=min(3,1800/max(C.clientWidth,C.clientHeight))
C.width=C.clientWidth*s;C.height=C.clientHeight*s;paint()
}
function show(i){
photo=null;step=i;start=now();lean=0
A.textContent=i?'turn it over':'pick it up'
P.textContent=i==2?'keep back':'keep front'
C.setAttribute('aria-label',(i==2?words():'Greetings from '+v[0]+', '+kind.options[v[1]].text+' at '+sky.options[v[2]].text)+'. '+A.textContent)
Y.textContent=i==2?'tap big letters to read':i?calm.matches?'':'drag to tilt · swipe to turn':broken
if(i==2){
let s=document.createElement('span')
s.style.cssText='position:absolute;clip-path:inset(50%);width:1px;overflow:hidden'
s.textContent=words();Y.prepend(s)
}
paint()
}
A.onclick=()=>show(!step?1:step==2?3:2)
C.onclick=e=>{if(!e.detail)A.click()}
C.onkeydown=e=>{if(['Enter',' ','ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();if(!e.repeat)A.click()}}
C.onpointerdown=e=>{
if(!drag&&e.isPrimary&&!e.button){C.setPointerCapture(e.pointerId);drag=e}
}
C.onpointermove=e=>{
if(e.pointerId!=drag?.pointerId||!step)return
lean=2*K(.5+(e.clientX-drag.clientX)/120)-1;paint()
}
C.onpointerup=e=>{
if(e.pointerId!=drag?.pointerId)return
let d=abs(e.clientX-drag.clientX),y=abs(e.clientY-drag.clientY)
drag=null
if(max(d,y)<10||d>y&&(calm.matches?d>24:d>56))A.click()
else{lean=0;paint()}
}
C.onpointercancel=C.onlostpointercapture=e=>{
if(drag?.pointerId==e.pointerId){drag=null;lean=0;paint()}
}
$('#big').onclick=()=>{G.bigger(words());$('#bigger').scrollTop=0}
let tilt=$('#tilt')
tilt.hidden=!window.DeviceOrientationEvent||calm.matches
tilt.onclick=async()=>{
if(window.ondeviceorientation){
window.ondeviceorientation=null;tilt.textContent='tilt';lean=0;paint();return
}
try{
if(DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!='granted')throw 0
let zero
window.ondeviceorientation=e=>{
if(!step||busy||drag||G.reading()||document.hidden||calm.matches)return
let a=screen.orientation?.angle??window.orientation??0,x=abs(a)%180?e.beta:e.gamma
if(x==null)return
if(zero?.a!==a)zero={a,x}
let l=2*K(.5+(x-zero.x)*(a==90||a==-180||a==180?-1:1)/38)-1
if(abs(l-lean)<.015)return
lean=l
if(!raf)raf=requestAnimationFrame(paint)
}
tilt.textContent='tilt off'
}catch{tilt.hidden=true}
}
G.nap(()=>{drag=null;cancelAnimationFrame(raf)},g=>{start+=g;size()})
function day(){
let d=new Date
return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)
}
let base=location.origin+'/greetings/you/#'
function check(a){
let [p,k,h,t,m,f,d]=a
if(!Array.isArray(a)||a.length!=7||![p,t,m,f,d].every(x=>typeof x=='string')||![k,h].every(Number.isInteger)||!kind.options[k]||!sky.options[h]||!/^\d{4}-\d\d-\d\d$/.test(d))return 'check the card'
if(!p.trim())return 'where are you writing from?'
if(p.split('\n').length>2||p.includes('\n\n')||L(p.replace('\n','')).length>16)return 'a shorter place for those big letters? 16 across two lines.'
if(L(m).length>160||L(t).length>30||L(f).length>30)return '160 letters for the message, 30 for each name'
if(a.join('').length>1200||(base+G.write(a)).length>=1200)return 'a little shorter for the post, please'
}
function draft(){
let a=[place.value.trim().split('\n').map(x=>x.trim()).join('\n'),kind.selectedIndex,sky.selectedIndex,to.value.trim(),msg.value.trim(),from.value.trim(),day()]
I.textContent=check(a)||''
if(!I.textContent)return a
I.scrollIntoView({block:'nearest'})
}
G.fit(D)
to.enterKeyHint=from.enterKeyHint='next'
for(let b of [to,from])b.onkeydown=e=>{
if(e.key=='Enter'&&!e.isComposing){
e.preventDefault()
if(b==to)msg.focus()
else $('#look').focus()
}
}
$('#make').onclick=()=>{D.showModal();place.focus()}
$('#close').onclick=()=>D.close()
$('#look').onclick=()=>{
let a=draft()
if(a){D.close();v=a;original.hidden=!reply;replace(v);broken='';$('#make').textContent='edit';show(1)}
}
F.oninput=()=>{file=null;V.textContent='as a video';I.textContent='';B.hidden=true}
F.onsubmit=e=>{
e.preventDefault()
let a=draft()
if(a)G.send(base+G.write(a),{info:I,box:B})
}
async function keep(f){
let files=[f]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(f);a.download=f.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
let photo
P.onclick=()=>{
if(photo)return keep(photo)
if(P.textContent=='preparing')return
P.textContent='preparing'
let c=document.createElement('canvas')
c.width=1500;c.height=1000
let back=step==2,a=v
draw(c.getContext('2d'),back?10:6,1500,1000)
c.toBlob(b=>{
c.width=0
if(a!=v||back!=(step==2))return
if(!b)return P.textContent='try again'
photo=new File([b],back?'back.png':'front.png',{type:b.type})
P.textContent='tap to save'
})
}
let opt={width:1500,height:1000,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m}).catch(()=>{})
D.oncancel=e=>{if(busy)e.preventDefault()}
V.onclick=async()=>{
if(file)return keep(file)
let a=draft()
if(!a)return
if(!movie)return I.textContent='try the link instead.'
busy=F.inert=true;B.hidden=true;V.textContent='0%'
try{
replace(a)
let r=await movie.film({...opt,seconds:12,sound:GREETINGS.sound(48000),draw:(c,t)=>draw(c,t,1500,1000),onProgress:p=>V.textContent=Math.round(100*p)+'%'})
file=new File([r.blob],'greetings.mp4',{type:'video/mp4'});V.textContent='send the video'
}catch{I.textContent='try the link instead.';V.textContent='as a video'}
finally{replace(v);busy=F.inert=false;paint()}
}
onhashchange=()=>location.reload()
v=['El Segundo',0,2,'Jo','All the way to the sea and the first thing I did was look for your car.','Sam',day()]
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read()
if(check(a))throw 0
v=a
}catch{broken="part of this link is missing. here's one anyway."}
function replace(a){paper?.forEach(b=>b.width=0);paper=cards(a)}
let received=v,original=$('#original')
const reply=location.hash&&!broken
if(reply){to.value=v[5];from.value=v[3]}
else $('#make').textContent='write one'
original.onclick=()=>{
D.close();v=received;replace(v);original.hidden=true
$('#make').textContent='edit mine';show(2)
}
replace(v)
window.onresize=calm.onchange=size
size();show(0)
})()
