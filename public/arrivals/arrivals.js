/* A split-flap station board with somebody's news on it. Up to four lines of twenty letters, a time, a platform or a gate, and a status, in any alphabet. The board clatters round to it. The other rows are the last of the cookies, a good idea that is delayed, and a patch of sun: pointcast.xyz/arrivals/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('#edit'),T=$('#list'),H=$('#hint'),A=$('#go'),F=$('#film'),I=$('#status'),B=$('#link'),U=$('#mute'),P=$('select'),
{PI,sin,cos,min,max,floor,round,exp}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
split=s=>s.split('|'),trains=split('09:12 THE LAST OF THE COOKIES/2/DEPARTED|09:40 A GOOD IDEA/7/DELAYED|10:05 AUNT ROSA/5/EARLY AS EVER|10:16 THE OTHER SOCK/1/NOT FOUND|10:24 A SMALL DOG/4/IN A BAG|10:31 THE WEEKEND/6/ON ITS WAY|10:45 YOUR OLD FRIEND/3/UNCHANGED|10:52 THE RAIN/8/HERE TO STAY|11:02 A PATCH OF SUN/3/ON THE FLOOR|11:09 THE MAIL/1/ALL FOR YOU|11:17 A BETTER IDEA/7/ALSO DELAYED|11:22 THE NEXT TRAIN/4/SEE BELOW|11:25 ONE RED BALLOON/9/GOING UP|11:37 SOME GOOD NEWS/5/ON FOOT|11:48 A VERY LONG NAP/6/BOARDING|12:00 LUNCH/2/RIGHT ON TIME').map(s=>{
let [x,p,y]=s.split('/')
return [x.slice(6),'','','',x.slice(0,5),'TRACK '+p,y]
}),
ready=split('JUNIPER/7 LB 4 OZ/08:42/GATE THE BLUE ROOM/ARRIVED|ME/FROM WORK//FRONT DOOR/LATE AGAIN|DAD/FROM SURGERY//ROOM 214/DOING FINE|THE PIE/OUT OF THE OVEN//KITCHEN/READY|WE LANDED/ALL OF US//GATE 4/SAFE|WE GOT THE HOUSE/THE ONE WITH THE/RED DOOR//AT LAST/OURS|ME/WITH COFFEE//YOUR DESK/ON MY WAY|IT’S A GIRL/HELLO WORLD//IN OUR ARMS/ARRIVED|WE’RE HOME/COME ON OVER//BACK DOOR/OPEN|I PASSED/THE TEST//FIRST TRY/CONFIRMED|YOUR RIDE/BLUE CAR//OUTSIDE/HERE|GRANDMA/ON THE TRAIN/15:22/PLATFORM 2/ON TIME|DINNER/GETTING COLD/19:00/THE TABLE/BOARDING|THE KEYS/FOUND//COAT POCKET/AS USUAL|FIRST DAY/AT THE NEW JOB//ON THE BUS/DONE|ALL CLEAR/GOOD NEWS TODAY//THE CLINIC/GOING HOME|WE SAID YES/BOTH OF US//CITY HALL/MARRIED|ONE MORE HOUR/TILL I SEE YOU//GATE 12/BOARDING|I GOT IT/THE JOB//CALL ME/IT’S REAL|ME/COMING HOME//YOUR ARMS/EARLY').map(s=>{
let a=s.split('/'),b=a.splice(-3)
while(a.length<4)a.push('')
return a.concat(b)
})
const ink='#10171d',cream='#fff1cd',gold='#ffc35a',drum=' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:.',
noise=i=>{let x=sin(92+i*47)*5413;return x-floor(x)}
function pad(w,h){
let c=document.createElement('canvas')
c.width=w;c.height=h;return c.getContext('2d')
}
function box(c,f,...a){c.fillStyle=f;c.fillRect(...a)}
function shade(c,y,h,...a){
let g=c.createLinearGradient(0,y,0,y+h)
a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g
}
function hall(){
let c=pad(1024,1600)
c.setTransform(2,0,0,2,512,316)
function b(f,...a){box(c,f,...a)}
function dot(x,y,r,f){c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function line(x,y,u,v,f,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=f;c.lineWidth=w;c.stroke()}
b(shade(c,-150,620,'#132834','#4c858c','#ffc37b','#ffe2a5'),-256,-160,512,820)
for(let i=-14;i<=14;i++)line(i*45,-160,i*8,416,'#192c35',3)
for(let i=0;i<9;i++){
c.beginPath();c.arc(0,360,525-i*56,PI,2*PI)
c.strokeStyle='#182e37';c.lineWidth=9-i*.8;c.stroke()
c.strokeStyle='#ffd38a66';c.lineWidth=1;c.stroke()
}
for(let i=-6;i<=6;i++){
let x=i*45
b('#364047',x,394,7,56);b(ink,x-2,431,11,19)
b('#5e5050',x,418,45,6)
}
b(shade(c,446,143,'#c18b63','#453b3d','#15212a'),-260,446,520,220)
for(let i=-12;i<=12;i++)line(i*16,446,i*75,650,'#161e2888')
for(let i=0;i<42;i++){
let x=noise(i)*460-230,y=448+noise(i+57)*25,h=8+y-442
b('#33273266',x-2,y,6,h*.8)
let a=noise(i+21)*5
for(let m of [-1,1])line(x+m*a,y,x+m,y-h*.5,ink,1.8)
dot(x,y-h,h*.1,ink)
line(x,y-h+5,x,y-h*.4,ink,h*.21)
if(i%4==0)b('#88412b',x+3,y-7,6,8)
}
for(let i of [-1,1])for(let j=1;j<4;j++){
let x=i*j*50,y=53-j*17
line(x,-180,x,y,ink,2)
for(let r of [25,17,12])dot(x,y,r,'#ffc3522b')
dot(x,y,6,cream);b(ink,x-9,y-5,18,4)
}
line(0,-180,0,30,ink,6)
for(let [r,f] of [[32,ink],[29,gold],[27,ink],[24,cream]])dot(0,36,r,f)
for(let i=0;i<60;i++){
let a=i*PI/30,r=i%5?21:18
line(r*sin(a),36+r*cos(a),22*sin(a),36+22*cos(a),ink,i%5?.5:2)
}
line(-11,29,0,36,ink,3);line(0,36,15,26,ink,2);dot(0,36,2,'#c9411e')
for(let x of [-126,126])b(ink,x,-160,6,240)
b('#11122266',-184,80,372,345)
b(ink,-185,73,370,347);b('#ba8849',-183,75,366,343)
b('#242d32',-181,77,362,339)
c.font='600 15px Jost,system-ui';c.textAlign='center';c.fillStyle=gold;c.fillText('N O W   A R R I V I N G',0,96,200)
for(let m of [-1,1]){
for(let j=0;j<3;j++)line(m*(104+j*6),84+j*3,m*161,84+j*3,gold,1.3)
dot(m*173,87,2,cream);dot(m*173,411,2,gold)
}
b('#0b1014',-177,101,354,305)
return c.canvas
}
function build(v){
let rows=[],ticks=[],again=[],cache={}
function band(row,x,y,w,h,n,old,s,f,delay){
let W=round(w*(h>60?1.6:3)/n),H=round(h*(h>60?1.6:3)),a=pad(W*n*2,H),key=[W,H,f],z=cache[key]
function print(c,s,u){
box(c,shade(c,0,H,'#464c50','#23272d','#32363b'),u,0,c.canvas.width-u,H)
c.textAlign='center';c.textBaseline='middle';c.direction=G.way(s)
c.fillStyle=f;c.font='600 '+min(H*.9,W*1.39)+'px Jost,system-ui'
let b=G.letters(s),wide=c==a&&/[^ -~]/.test(s)
if(wide)c.fillText(s,u+W*n/2,H*.52,min(W*n-2,W*b.length))
else b.forEach((l,i)=>c.fillText(l,u+W*(i+.5),H*.52,W*.94))
for(let i=u;i<c.canvas.width;i+=W)box(c,wide?'#05070c44':'#080c11',i,0,2,H)
box(c,'#ffffff26',u,0,c.canvas.width-u,2)
}
if(!z){cache[key]=z=pad(W*drum.length,H);print(z,drum,0)}
print(a,old,0);print(a,s,n*W)
let letters=G.letters(s),list=Array.from({length:n},(_,i)=>{
let j=ticks.length+i,r=noise(j+81),q=noise(j+14),from=drum.indexOf(old[i]||' '),to=drum.indexOf(letters[i]||' '),N=drum.length
let m=to<0?12+floor(16*q):from||to?(to-from+N)%N||N:0
let t=delay+.018*i+.25*r,d=.064+.014*q,b=i*.014+r*.13
for(let l=1;l<=m;l++)if(l==m||noise(j+l)>.8)ticks.push(t+d*l)
for(let l=N;l>0;l-=4)again[row].push(b+l*.05)
return {m,t,d,b,from,to}
})
rows[row].push((c,t,re)=>{
let width=w/n
if(!re&&(t<delay||t>delay+4)){
c.drawImage(a.canvas,t<delay?0:n*W,0,n*W,H,x,y,w,h)
}else list.forEach(({m,t:start,d,b,from,to},i)=>{
let X=x+i*width,Y=y+h/2,N=drum.length
if(re){start=b;d=.05;m=N;from=to}
let u=max(0,(t-start)/d),k=floor(u),p=cos(PI*(u-k))
function slice(l,side,r=1){
let first=l==0&&!re,last=l>=m||!l&&re
let j=first?i:last?n+i:(max(0,from)+l)%N
c.drawImage(first||last?a.canvas:z.canvas,j*W,side*H/2,W,H/2,X,Y-(1-side)*h*r/2,width+.09,h*r/2)
}
if(k>=m||!u){
c.drawImage(a.canvas,((k>=m||re?n:0)+i)*W,0,W,H,X,y,width+.09,h)
return
}
slice(k+1,0);slice(k,1)
let bottom=+(p<0),r=Math.abs(p)
if(r>.005){
slice(k+bottom,bottom,r)
box(c,'rgba(0,0,0,'+(.86*(1-r))+')',X,Y,width,-p*h/2)
}
})
let l=max(.45,h*.026)
box(c,'#050609a6',x,y+(h-l)/2,w,l)
})
}
for(let j=0;j<=8;j++){rows.push([]);again.push([])}
for(let j=0;j<8;j++){
let a=trains[j],b=trains[j+8],t=1.55+j*.24
band(j,0,5,63,27,5,a[4],b[4],gold,t)
band(j,69,0,277,20,23,a[0],b[0],cream,t)
band(j,69,21,93,14,8,a[5],b[5],cream,t+.08)
band(j,173,21,173,14,13,a[6],b[6],gold,t+.14)
}
let l=v.slice(0,4).filter(Boolean),h=115/l.length
function hero(s,y,w,H,f,x,t){
let n=G.letters(s).length
w=min(w,n*H*.84)
let old=G.letters(s).map((a,i)=>drum[(drum.indexOf(a)+28-floor(22*noise(i+y)))%drum.length]).join('')
band(8,x-w/2,y,w,H,n,old,s,f,t)
}
if(v[4])hero(v[4],4,93,25,gold,51,4.28)
if(v[5])hero(v[5],4,v[4]?235:338,25,gold,v[4]?222:173,4.38)
l.forEach((s,i)=>hero(s,32+h*i,338,h-4,cream,173,4.52+.23*i))
hero(v[6],149,338,34,gold,173,5.95)
return {v,rows,ticks,again,end:max(...ticks)+.22}
}
let bg=hall(),book,clip,focus=-1,when=0
function draw(c,t,w,h,live=false){
let {rows}=live?book:clip||book,z=live?fit(w,h):min(w/384,h/480),u=E((t-4)/.88)
c.save();box(c,'#132834',0,0,w,h)
c.translate(w/2,h/2-240*z);c.scale(z,z)
c.drawImage(bg,-256,-158,512,800)
c.translate(-173,103);c.beginPath();c.rect(-3,0,352,301);c.clip()
function row(j,y){
c.save();c.translate(0,y)
let hot=live&&focus==j
for(let f of rows[j])f(c,hot?now()-when:t,hot)
c.restore()
}
for(let j=0;j<8;j++){
let y=(j+(j<3?-2:j>3?2:0)*u)*38
if(y<301&&y> -36&&(j!=3||u<1))row(j,y)
}
if(u){
c.beginPath();c.rect(-3,132-94*u,352,188*u);c.clip()
box(c,ink,-3,38,352,188)
row(8,38)
}
c.restore()
}
function sound(rate,row=-1){
let o=clip||book,a=row<0?o.ticks:o.again[row],b=new AudioBuffer({sampleRate:rate,length:rate*(row<0?12:3),numberOfChannels:1}),d=b.getChannelData(0)
a.forEach((t,j)=>{
let p=round(t*rate),f=4100+noise(j)*4900,r=j+1,l=0
for(let k=0;k<rate*.036;k++){
let u=k/rate
l+=min(1,14000/rate)*((r=r*16807%2147483647)/1073741824-1-l)
d[p+k]+=(.5*l+.42*sin(f*u)+.13*sin(f*u*1.63))*exp(-146*u)*min(1,u*2500)*(.11+.16*noise(j+9))
}
})
for(let i=0;i<d.length;i++)d[i]=1.2*Math.tanh(d[i]+.34*(d[i-round(.089*rate)]||0)+.26*(d[i-round(.161*rate)]||0))
return b
}
window.ARRIVALS={seconds:12,draw,sound}
let start,raf,ac,muted=false,busy=false,movie,file,preview=false
const lines=v=>v.slice(0,4).filter(Boolean).join(' · '),
url=v=>location.origin+'/arrivals/you/#'+G.write(v),
upper=s=>s.trim().normalize().replace(/\p{Ll}/gu,x=>{let a=x.toUpperCase();return [...a].length==1?a:x}),
limit=[20,20,20,20,5,20,12]
function valid(v){
return Array.isArray(v)&&v.length==7&&v.every((s,i)=>typeof s=='string'&&s.length<640&&G.letters(s).length<=limit[i]&&s==upper(s))&&lines(v)&&v[6]&&(!v[4]||/^([01]\d|2[0-3]):[0-5]\d$/.test(v[4]))&&url(v).length<900
}
let data=ready[0]
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read()
if(!valid(a))throw 0
data=a
}catch{H.textContent="part of this link is missing. here's one anyway."}
function hush(){G.close(ac);ac=null}
function play(j=-1,offset=0){
hush()
if(muted||document.hidden)return
try{
let a=ac=new AudioContext()
a.resume().catch(()=>{})
a.onstatechange=()=>{if(ac==a&&a.state=='interrupted')hush()}
let s=a.createBufferSource()
s.buffer=j<0?book.buf??=sound(24000):sound(24000,j)
s.onended=()=>{if(ac==a)hush()}
s.connect(a.destination);s.start(0,min(offset,11.99))
}catch{}
}
function paint(){
cancelAnimationFrame(raf)
if(busy||document.hidden||G.reading())return
let t=start==null?0:calm.matches||A.textContent=='again'?12:now()-start
if(focus>=0&&(calm.matches||now()-when>2.6))focus=-1
draw(C.getContext('2d'),t,C.width,C.height,true)
if(t>=book.end&&A.textContent!='again'){
A.textContent='again'
H.textContent='tap a row · 1–4'
$('span').textContent=book.v.filter(Boolean).join('. ')
}
if(t<book.end&&start!=null||focus>=0)raf=requestAnimationFrame(paint)
}
function size(){
let z=min(2,devicePixelRatio,1650/max(innerWidth,innerHeight))
C.width=C.clientWidth*z;C.height=C.clientHeight*z;paint()
}
function display(v){
book=build(v);start=null;focus=-1
A.textContent='come in'
$('#make').textContent=preview?'edit':'put one up'
size()
setTimeout(()=>{if(!busy&&!muted)try{book.buf??=sound(24000)}catch{}},100)
}
function table(done){
let v=book.v,body=$('tbody')
body.replaceChildren()
for(let a of done?[trains[10],v,trains[12],trains[13]]:trains.slice(0,8)){
let r=body.insertRow()
for(let s of [a[4],lines(a),a[5],a[6]]){
let d=r.insertCell();d.dir='auto';d.textContent=s
}
if(done){
let b=document.createElement('button'),j=[2,8,4,5][r.sectionRowIndex]
b.textContent=lines(a);b.onclick=()=>{T.close();run(j)}
r.cells[1].replaceChildren(b)
}
}
}
function run(j){
if(busy||G.reading())return
if(j>=0&&A.textContent=='again'){
focus=j;play(j);when=now()
}else{
focus=-1;play();start=now();H.textContent=$('span').textContent=''
A.textContent='start over'
}
paint()
}
A.onclick=()=>run(-1)
function fit(w,h){
return matchMedia('(min-aspect-ratio:6/5)').matches?min(w/680,h/480):min(w/384,h/580)
}
C.onclick=e=>{
let a=C.getBoundingClientRect(),z=fit(a.width,a.height),y=(e.clientY-a.top-a.height/2)/z+137
if(start==null)return run(-1)
if(Math.abs(e.clientX-a.left-a.width/2)>176*z)return
if(A.textContent!='again')return
if(y>=0&&y<301)run(y<38?2:y<228?8:y<266?4:5)
}
window.onkeydown=e=>{
if(e.repeat||G.reading()||e.metaKey||e.altKey||e.ctrlKey)return
if(e.target==document.body&&['Enter',' '].includes(e.key)){e.preventDefault();run(-1)}
if(A.textContent=='again'&&'1234'.includes(e.key))run([2,8,4,5][+e.key-1])
}
U.onclick=()=>{
muted=!muted;G.loud(!muted);U.textContent=muted?'sound off':'sound on'
if(muted)hush()
else if(start!=null&&A.textContent!='again')play(-1,now()-start)
}
$('#read').onclick=()=>{hush();table(A.textContent=='again');T.showModal();T.scrollTop=0}
$('#list>button').onclick=()=>T.close()
T.onclose=D.onclose=size
G.nap(()=>{hush();cancelAnimationFrame(raf)},g=>{if(start!=null)start+=g;when+=g;size()})
onresize=size;onhashchange=()=>location.reload()
calm.onchange=paint
let fields=Array.from({length:4},(_,i)=>{
let b=document.createElement('input')
b.dir='auto';b.placeholder='line '+(i+1)
b.setAttribute('aria-label',b.placeholder+', 20 letters')
$('section').append(b);return b
}).concat([...D.querySelectorAll('form>input:not(#link),label input,#state input')])
ready.forEach(v=>P.add(new Option(lines(v))))
split('ON TIME|LANDED|ON MY WAY|BOARDING|DELAYED|EARLY|ARRIVED').forEach(s=>$('#states').append(new Option(s,s)))
$('#states').onchange=e=>{
let s=e.target
if(s.selectedIndex)fields[6].value=s.value
s.selectedIndex=0;fresh()
}
function fresh(){
file=null;B.hidden=true;I.textContent='';F.textContent='as a video'
}
P.onchange=()=>{fields.forEach((b,i)=>b.value=ready[P.selectedIndex][i]);fresh()}
P.onchange()
fields.forEach((b,i)=>b.oninput=b.oncompositionend=e=>{
fresh()
if(!e.isComposing&&i!=4&&G.letters(b.value).length>limit[i]){
b.value=G.letters(b.value).slice(0,limit[i]).join('')
I.textContent=limit[i]+' letters here'
}
})
$('#none').onclick=()=>{fields[4].value='';fresh()}
function draft(){
if(!fields[4].reportValidity())return
let v=fields.map(b=>upper(b.value))
if(valid(v))return v
I.textContent=!lines(v)?'one line first.':!v[6]?'a status, please.':'a little shorter for the link, please.'
}
G.fit(D)
$('#make').onclick=()=>{hush();D.showModal()}
$('#back').onclick=()=>{
D.close()
if(preview){preview=false;H.textContent=$('span').textContent='';display(data)}
}
$('#try').onclick=()=>{
let v=draft()
if(v){D.close();preview=true;display(v);run(-1)}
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
clip=build(v)
let m=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=round(p*100)+'%'})
file=new File([m.blob],'arrivals.mp4',{type:'video/mp4'});F.textContent='send the video'
}catch{F.textContent='try again';I.textContent='the link still works.'}
finally{busy=$('form').inert=false;clip=null}
}
display(data)
document.fonts.load('600 20px Jost').then(()=>{if(!busy){bg=hall();book=build(book.v);paint()}},()=>{})
})()
