/* A birthday cake carried in from the dark. They blow the candles out with a finger or with their own breath, the lamp comes on, and there is their name. The microphone only listens for loudness and is off again when the last candle is: pointcast.xyz/candles/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),el=$('canvas'),D=$('dialog'),go=$('#go'),mic=$('#mic'),make=$('#make'),say=$('#say'),info=$('#status'),box=$('#link'),film=$('#film'),
{PI,sin,cos,min,max,abs,exp,hypot,round}=Math,T=PI*2,
K=x=>max(0,min(x,1)),E=x=>K(x)**2*(3-2*K(x)),
lines=`happy birthday
i saved you the cherry
my favorite person to do nothing with
dad, i used the good plates
a whole cake and the day off
it's been a while. i remembered.
there's a seat here for you
wish i could cut this with you
best friend. best slice.
i miss your kitchen
i know which bit you'll eat first
i'm glad you're my sister
for my brother, even the frosting
i still know your birthday by heart
i'd take the long way home with you
dad, this one's all yours
i made enough for breakfast
same time next year, at my place
i love being on your team
i'm very glad you were born`.split('\n'),
cream='#fff0c9',red='#b42345',dark='#29152a',
colors=['#ffb6ad','#fff0cc','#a7dfd1','#ccb5f9','#ffcf6e'],
crumb=['#ffce81','#ffdf60','#66312b','#ff999d','#ffc885'],
cut=(s,n)=>GIFT.letters(s.trim()).slice(0,n).join('')
let data=['jo',lines[0],'sam',0,0,0],c,icing,N,count,card,base
function rect(f,...a){c.fillStyle=f;c.fillRect(...a)}
function dot(f,x,y,r,h=r){
c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,0,0,T);c.fill()
}
function path(f,p,l){
let a=new Path2D('M'+p)
if(l){c.strokeStyle=f;c.lineWidth=l;c.stroke(a)}
else{c.fillStyle=f;c.fill(a)}
}
function grad(x,y,w,h,...a){
let g=c.createLinearGradient(x,y,w,h)
a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v))
return g
}
function glow(x,y,r,f){
let g=c.createRadialGradient(x,y,0,x,y,r)
g.addColorStop(0,f);g.addColorStop(1,'#ff801000')
rect(g,x-r,y-r,2*r,2*r)
}
function text(s,x,y,r,w,f){
c.fillStyle=f;c.direction=GIFT.way(s);c.textAlign='center';c.textBaseline='middle'
c.font='600 '+r+'px Jost,sans-serif';
if(c.canvas===card){
c.fillStyle='#68123788';c.fillText(s,x,y+1.4,w)
c.fillStyle='#fffbe9';c.fillText(s,x,y-.9,w)
c.fillStyle=f
}
c.fillText(s,x,y,w)
}
function prepare(){
icing=colors[data[3]];N=data[5]||5;count=N>24?2:N
card??=document.createElement('canvas');card.width=720;card.height=360
c=card.getContext('2d');c.scale(3,3)
let a=GIFT.letters(data[1]),s=[]
while(a.length){
let n=min(23,a.length)
if(n<a.length)for(let j=n;j>max(14,a.length-23*(2-s.length));j--)if(a[j]==' '){n=j+1;break}
s.push(a.splice(0,n).join('').trim())
}
s.forEach((l,i)=>text(l,120,(data[0]?34:48)+(i-(s.length-1)/2)*19,s.length>1?15:19,175,red))
text(data[0],120,data[1]?77:46,data[0].length>12?22:29,157,'#7d2445')
base??=document.createElement('canvas')
base.width=1200;base.height=900
c=base.getContext('2d');c.scale(3,3);c.translate(200,100)
cake()
c.globalCompositeOperation='source-atop'
rect('#160819c5',-200,-100,400,300)
}
function plate(){
dot('#27102277',0,101,190,88)
dot('#ac7356',0,95,183,90)
dot(cream,0,89,184,88)
dot('#db9858',0,89,178,84)
dot('#fbe5ca',0,89,176,82)
dot(grad(0,5,0,167,'#cd8667','#ffeed3'),0,81,158,78)
}
function puff(x,y,r){
dot('#75283c55',x,y+3,r,r*.8);dot(cream,x,y,r,r*.8)
dot('#f2bc92',x,y,r*.65,r*.55);dot('#fff9df',x+1,y-2,r*.55)
}
function cake(lamp){
plate()
let g=grad(-145,0,145,0,'#83334c',icing,icing,'#83334c')
dot(g,0,86,145,78)
rect(g,-145,0,290,86)
for(let i=0;i<37;i++){
let a=i*PI/36,x=139*cos(a),y=78*sin(a)
puff(x,y+82,9)
if(i%2)dot(cream,x,y+47,3)
}
dot('#aa4650',0,5,145,82)
for(let i=0;i<27;i++){
let a=i*PI/26
dot(cream,139*cos(a),75*sin(a),9,17+8*sin(i*4))
}
dot(grad(0,-80,0,80,cream,icing,icing),0,0,146,81)
for(let i=0;i<48;i++){
let a=i*T/48,x=136*cos(a),y=75*sin(a)
puff(x,y,10)
if(i%4==1){
dot(red,x,y-5,9);dot('#f24953',x-1,y-7,7);dot(cream,x-4,y-9,2)
}
}
if(lamp){
c.globalAlpha=lamp
for(let i=0;i<720;i+=6){
let x=i/3-120
c.drawImage(card,i,0,6,360,x,-39-x*x*.001+sin(x*.13)*.55,2.08,120)
}
c.globalAlpha=1
}
}
function stick(i,t,lit,bend,smoke){
let a=count==1?0:2.68*(i/(count-1)-.5),x=N>24?i*50-25:119*sin(a),y=-60*cos(a),h=N>24?58:54+9*sin(i*7)
c.save();c.translate(x,y)
c.globalAlpha=lit?.85:.055
let f=['#e74863','#40aeab','#f18c38'][i%3]
if(N>24){
let n=String(N)[i]
c.lineWidth=7;c.strokeStyle=cream;text(n,0,-26,72,47,red);c.strokeText(n,0,-26,47);text(n,0,-26,72,47,red)
}else{
rect(cream,-3,-h,6,h)
for(let j=4;j<h;j+=9)path(f,'-3 '+-j+'l6 -3',3)
}
c.translate(0,-h-5);rect(dark,-1,-2,2,8)
if(lit){
c.globalAlpha=1
let v=sin(13*t+i*4)+sin(19*t-i)
glow(0,-7,42+v*4,'#ff9400a6')
c.rotate(bend*1.26+v*.07);c.scale(1,1+v*.09-abs(bend)*.38)
path('#ff9211','0 1Q-12 -4 1 -26Q12 -4 0 1')
dot('#fffbd0',0,-8,4,9);dot('white',0,-5,2,4)
}else if(smoke<1){
c.globalAlpha=.32*(1-smoke)
path(cream,'0 0q-9 -14 2 -25t'+(12*sin(i+t*5))+' -30',2)
}
c.restore()
}

let p=0,t=0,at=0,wind=0,left=0,scale,hand,cuts=[],file,busy
function slice(k){
let f=crumb[data[4]],jam=data[4]==4?'#ac123a':cream
c.save();c.translate(0,-10)
plate()
path(f,'-108 15L91 -21V80L-108 115Z')
for(let j of [39,73])path(jam,'-107 '+j+'l199 -35v11l-199 35Z')
for(let j=0;j<170;j++){
let x=191*(j*.618%1)
dot(data[4]?'#4b16183a':colors[j%5],x-104,27-x*.175+j*j%83,1+j%3*.6)
}
path('#572338','91 -22Q124 0 106 73L91 80Z')
path(icing,'-110 6L69 -75Q124 -69 94 -25V-11L-110 23Z')
for(let j=0;j<6;j++)puff(70+17*sin(j*.45),-73+10*j,11)
dot(red,70,-75,14);dot(cream,66,-80,4)
dot(f,-119,20+94*K((k-.76)*5)**2,5)
c.restore()
}
function draw(ctx,time,w,h,live=false,photo=false){
let still=live&&calm.matches,s=min(w/390,(h-(live?min(h*.3,92*el.width/innerWidth):0))/470),z=live?p:1,age=live?t-at:0,
out=live?z>=5?age:-2:time-8.15,
lamp=z>5?1:E((out-1)*4),a=still&&time?1:E((time-.6)/3),
b=live?wind:E((time-7.3)*1.2),
n=live?left:Math.ceil(count*(1-b)),
light=still?.7:(.68+.04*sin(time*14)+.03*sin(24*time))*min(1,n*.3+.55)
c=ctx;c.save();c.setTransform(s,0,0,s,w/2,live?min(h*.47,h-202*s-min(h*.3,92*el.width/innerWidth)):h*.48)
c.lineCap=c.lineJoin='round'
if(live)scale=s
rect('#0d0b16',-2e3,-1e3,4e3,2e3)
let door=E(time*1.15)
rect('#332035',-160,-211,163,286)
rect('#160f1e',-155,-206,153,281)
rect('#ffab48',-155,-206,door*145,281)
path('#331b2c',(-155+139*door)+' -206L-2 -206V75H'+(-155+139*door)+'Z')
if(!time){
for(let y of [-194,-70])rect('#261626',-141,y,122,109)
rect('#946042',-153,72,150,2)
dot('#d0994a',-12,-78,4)
}
if(time>0){
rect('#61383d',15,-172,310,11)
for(let i=0;i<5;i++){
let x=49+53*i
rect(['#59848a','#bd8559'][i%2],x,-204,30,32)
rect('#d3ac7c',x-2,-208,34,6)
}
rect('#98513f',-2e3,57,4e3,900)
for(let i=0;i<10;i++)rect('#52253377',-2e3,84+i*i*6,4e3,2)
glow(0,-270,490,cream)
rect('#362033',-3,-1200,6,925)
path('#a33e35','-70 -226Q0 -355 70 -226Z')
dot(cream,0,-226,70,9)
rect('rgba(13,9,24,'+(1-lamp*.7)+')',-2e3,-1e3,4e3,2e3)
if(lamp)glow(0,-226,274,'#ffe7a677')
if(time<3.7)rect('#ffc16d',-155,-206,139*door*(1-a),281)
if(out<0&&n){
c.globalAlpha=still?1:light*1.2
glow(-130+130*a,-194,232*door,'#ffab4040')
glow(-135+135*a,-94,194*door,'#ff941847');c.globalAlpha=1
}
}
if(time>.58||photo){
c.save()
c.translate(-122*(1-a)+sin(7*time)*(1-a)*6,-108*(1-a)+sin(11*time)*(1-a)*5)
let m=.16+.84*a
c.scale(m,m)
let k=photo||z==9?1:z==8?still?1:E(age/1.2):0
if(k<1){
c.save()
c.translate(0,-220*k);c.scale(1-.5*k,1-.5*k)
if(lamp<1){c.globalAlpha=n?1:.38;c.drawImage(base,-200,-100,400,300)}
if(lamp){c.globalAlpha=lamp;cake(lamp)}
c.globalAlpha=1
if(z>=7)for(let x of cuts)path(dark,'0 0L'+x+' '+(80*Math.sqrt(1-(x/145)**2)),2)
if(k)path(dark,'0 0L'+cuts[0]+' 65Q0 100 '+cuts[1]+' 65Z')
if(z==7){
c.save();c.rotate(hand?.r??(cuts.length?1:2));path('#d9dfea','0 0L92 -10V10Q17 12 0 0');rect(dark,92,-6,60,12);c.restore()
}
c.restore()
}
if(k){
c.translate(288*(1-k),182*(1-k));slice(k)
}
if(lamp<1){
if(n){
c.globalAlpha=light
glow(0,-36,189,'#ffae4ac9');glow(9,90,113,'#ffa42c66')
c.globalAlpha=1
}
for(let i=0;i<count;i++)stick(i,still?0:time,live&&!right?i<n:i>=count-n,b,out<0?2:out)
}
c.restore()
if(lamp&&data[2])text('from '+data[2],0,198,17,290,cream)
if(photo)text(data[0],0,-148,32,290,cream)
}
c.restore()
}

function sound(rate=44100,laugh=false){
let b=new AudioBuffer({numberOfChannels:2,sampleRate:rate,length:rate*(laugh?1.5:12)}),l=b.getChannelData(0),r=b.getChannelData(1)
for(let j=0;j<4;j++){
let t=j*j*.015+.1,h=0,i=0
for(let n of laugh?[7,4,5,0]:[0,0,2,0,5,4,0,0,2,0,7,5,0,0,12,9,5,4,2,10,10,9,5,7,5]){
let d=laugh?.265:[0,6,12,19].includes(i)?.21:[1,7,13,20].includes(i)?.075:[5,11,18,24].includes(i)?.55:.28
i++
let f=(j%2?196:98)*2**((n+j*.05)/12)
for(let k=0;k<d*rate;k++){
let u=k/rate,a=round(t*rate)+k
h+=T*f*(1+(laugh?.055:.009)*sin(33*u+j)-(laugh?.34:.015)*u/d)/rate
let v=.042*K(u*28)*K((d-u)*(laugh?7:15))*(sin(h)+.52*sin(2*h)+.27*sin(3*h)+(laugh?.4:.09)*sin(5*h))
l[a]+=v*(j%2?.6:1);r[a]+=v*(j%2?1:.6)
}
t+=d
}
}
if(!laugh){
let s=37,v=0
for(let i=7*rate;i<12*rate;i++){
let t=i/rate
v+=.2*((s=s*16807%2147483647)/1073741824-1-v)
for(let j of [0,1]){
let a=t-9.24-j*.04
let z=.27*v*K(1-abs(t-7.75)*2)
if(a>0)z+=v*.59*(exp(-60*(a%.29))+exp(-66*(a%.221)))
;(j?r:l)[i]+=z*K(12-t)
}
}
}
return b
}
window.CANDLES={seconds:12,draw,sound}
let ac,band,ha,source,stream,meter,token=0,buf=new Float32Array(1024),level=0
setTimeout(()=>{band=sound(24000);ha=sound(24000,true)},40)
function stop(){
source?.stop();source=null
}
function play(b,o=0,len){
stop()
if(!ac||!b||ac.state!='running')return
source=ac.createBufferSource();source.buffer=b
source.connect(ac.destination);source.start(0,o,len??b.duration-o)
}
function off(){
mic.removeAttribute('aria-describedby')
if(p==2||p==4)say.textContent='sweep across to blow'
level=0;token++;stream?.getTracks().forEach(s=>s.stop())
stream=meter=null;mic.textContent='use my breath'
}
mic.onclick=async()=>{
if(stream)return off()
if(mic.textContent=='cancel')return off()
if(mic.textContent=='use my breath'){
say.textContent='only its loudness, nothing recorded, nothing sent.'
mic.textContent='allow microphone'
mic.setAttribute('aria-describedby','say')
return
}
mic.textContent='cancel'
let id=++token
ac?.resume()
try{
let s=await navigator.mediaDevices.getUserMedia({audio:true})
if(id!=token)return s.getTracks().forEach(t=>t.stop())
stream=s;ac.resume();meter=ac.createAnalyser();meter.fftSize=1024
ac.createMediaStreamSource(s).connect(meter)
mic.removeAttribute('aria-describedby')
say.textContent='blow now'
mic.textContent='stop microphone'
}catch{if(id==token){off();say.textContent='a finger works too. sweep across.'}}
}
const calm=matchMedia('(prefers-reduced-motion:reduce)'),now=()=>performance.now()/1000
let raf,then=now(),last=0
function paint(){
if(!busy)draw(el.getContext('2d'),t,el.width,el.height,true)
}
function size(){
if(busy)return
let d=min(2,devicePixelRatio)
el.width=innerWidth*d;el.height=innerHeight*d;paint()
}
function state(q,msg='',label=''){
p=q;at=t;hand=null
if(q==5)stop()
el.setAttribute('aria-label',q==6||q==10?'read icing. '+data.slice(0,3).join('. '):q==7?'cut the cake':label||msg||'cake')
say.textContent=msg;go.hidden=!label;go.textContent=label
mic.hidden=q!=2&&q!=4&&!(q==3&&stream)
make.hidden=$('#home').hidden=q>0&&q<6
if(mic.hidden)off()
paint()
}
let right
function blow(dir=1){
if(left==count&&p==2)right=dir>0
if(p!=2&&p!=4)return
ac?.resume()
if(mic.textContent=='allow microphone')off()
last=t;wind=dir
left=max(0,left-Math.ceil(count*.56))
if(left)say.textContent='again.'
else if(p==2)state(3)
else state(5)
}
function tick(){
cancelAnimationFrame(raf)
if(D.open||busy||document.hidden)return
let dt=min(.2,now()-then)
if(dt>.028){
then=now();t+=dt
wind*=exp(-dt*5)
if(meter){
meter.getFloatTimeDomainData(buf)
let v=Math.sqrt(buf.reduce((s,x)=>s+x*x,0)/buf.length)
level=v<.04?0:level<0?-1:v>.055?level+min(.07,dt):level
if(level>.14&&t-last>.65){level=-1;blow()}
}
let a=t-at
if(p==1&&a>7.55)state(2,'sweep across to blow')
else if(p==3&&a>.55){
left=1;play(ha);state(4,'one more.')
}else if(p==5&&a>1.25){
play(band,9.25);state(6,'did you make a wish?','yes')
}else if(p==8&&a>1.25){state(9,'','keep my slice')}
paint()
}
if(p&&p<6||p==8)raf=requestAnimationFrame(tick)
}
function sliceCut(x){
cuts.push((cuts.length?1:-1)*min(115,max(36,abs(x))))
if(cuts.length==2){state(8);tick()}
else state(7,'one more cut')
}
el.onpointerdown=e=>{
press=[e.clientX,e.clientY,p]
if(e.isPrimary&&[2,4,7].includes(p)){
hand={id:e.pointerId,x:e.clientX,y:e.clientY,r:1.57,t:now()}
el.setPointerCapture(e.pointerId)
}
}
el.onpointermove=e=>{
if(hand?.id!=e.pointerId)return
let x=e.clientX-hand.x,y=e.clientY-hand.y
hand.r=Math.atan2(y,x);hand.d=hypot(x,y)
if(p==7)paint()
else wind=(x<0?-1:1)*min(1,hand.d/100,hand.d/(now()-hand.t+.01)/300)
}
el.onpointerup=e=>{
if(hand?.id!=e.pointerId)return
let a=hand;hand=null
a.d=hypot(e.clientX-a.x,e.clientY-a.y)
if(p==7){
if(a.d>24)sliceCut((e.clientX-a.x)*el.width/innerWidth/scale);else paint()
}else if(a.d>54&&a.d/(now()-a.t)>105)blow(e.clientX<a.x?-1:1)
}
el.onlostpointercapture=el.onpointercancel=e=>{if(hand?.id==e.pointerId){hand=null;paint()}}
let press
el.onclick=e=>{
if(e.detail&&press&&(press[2]!=p||hypot(e.clientX-press[0],e.clientY-press[1])>10))return
if(!p)go.click()
else if(p==6||p==10)GIFT.bigger(data.slice(0,3).join('\n'))
else if(!e.detail){if(p==7)sliceCut(80);else if(p==9)go.click();else blow()}
}
let finger
document.addEventListener('touchstart',e=>{finger=e.touches.length==1?e.touches[0]:null},{passive:true})
document.addEventListener('touchend',e=>{
let a=finger,b=e.changedTouches[0],v=e.target;finger=null
if(!a||!b||!e.cancelable||a.identifier!=b.identifier||hypot(a.clientX-b.clientX,a.clientY-b.clientY)>10)return
if(v==el&&p==6||v==go&&p==9){e.preventDefault();v.click()}
},{passive:false})
window.onkeydown=e=>{
if(D.open||![el,document.body].includes(e.target))return
if(e.target===el&&['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)el.click();return}
if(e.key==' '&&!e.repeat){e.preventDefault();if(p==7)sliceCut(80);else if(go.hidden)blow();else go.click()}
}

function save(f){
let a=document.createElement('a'),v={files:[f]}
if(navigator.canShare?.(v))return navigator.share(v).catch(()=>{})
a.href=URL.createObjectURL(f);a.download=f.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function reset(msg=''){
file=null;cuts=[];left=count;t=wind=last=0;stop()
state(0,msg,'come in')
}
go.onclick=()=>{
if(p==0||p==10){
reset()
try{
ac??=new AudioContext()
ac.onstatechange=()=>{if(ac.state!='running'){off();stop()}}
ac.resume().then(()=>{if(p==1&&t<7.24)play(band,t,7.24-t)})
}catch{}
state(1);then=now();tick()
}else if(p==6)state(7,"good. don't tell me. draw two cuts.")
else if(p==9){
if(file)return save(file)
let a=document.createElement('canvas')
a.width=1080;a.height=1350
draw(a.getContext('2d'),12,1080,1350,true,true)
a.toBlob(b=>{
if(b&&p==9){file=new File([b],'slice.png',{type:'image/png'});go.textContent='save picture'}
})
}
}
let fields=[...D.querySelectorAll('input,select')].slice(0,6),i=0
;[['rose','vanilla','mint','lilac','apricot'],['confetti','lemon','chocolate','strawberry','lots of jam'],['a polite number',...Array.from({length:99},(_,i)=>i+1)]].forEach((a,i)=>a.forEach(x=>fields[i+3].add(new Option(x))))
let draft,video
$('#back').onclick=()=>D.close()
function sync(){
draft=fields.map((e,i)=>i<3?cut(e.value,[24,60,24][i]):e.selectedIndex)
video=null;film.textContent='as a video';info.textContent='';box.hidden=true
}
D.oninput=e=>{
let v=e.target,a=fields.indexOf(v)
if(a<3&&!e.isComposing)v.value=GIFT.letters(v.value).slice(0,a==1?60:24).join('')
sync()
}
GIFT.fit(D)
make.onclick=()=>{
draft??=['',lines[0],'',...data.slice(3)]
fields.forEach((e,i)=>e[i<3?'value':'selectedIndex']=draft[i])
sync();D.showModal()
}
$('#look').onclick=()=>{data=draft;prepare();reset();D.close();t=11;left=0;state(10,'','try it')}
$('#next').onclick=()=>{fields[1].value=lines[++i%20];sync()}
$('#send').onclick=()=>{
let s=GIFT.write(draft)
if(s.length>4096)return info.textContent='a little less writing, please'
GIFT.send(location.origin+'/candles/you/#'+s,{info,box})
}
let rec
const opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)rec=m.film}).catch(()=>{})
D.oncancel=e=>{if(busy)e.preventDefault()}
film.onclick=async()=>{
if(video)return save(video)
let old=data
if(!rec)return info.textContent='video unavailable. try the link.'
busy=D.inert=true;film.textContent='0%'
try{
data=draft;prepare()
let r=await rec({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>film.textContent=round(p*100)+'%'})
video=new File([r.blob],'candles.mp4',{type:'video/mp4'})
film.textContent='send or save'
}catch{film.textContent='try again'}
finally{data=old;prepare();busy=D.inert=false;size()}
}
let msg=''
if(location.hash||location.pathname.includes('/you/'))try{
let a=GIFT.read()
if(!Array.isArray(a)||a.length!=6||a.some((v,i)=>i<3?typeof v!='string':!Number.isInteger(v)||v<0||v>(i==5?99:4)))throw 0
data=a.map((v,i)=>i<3?cut(v,i==1?60:24):v)
}catch{msg="part of this link is missing. here's one anyway."}
GIFT.nap(()=>{hand=null;off();stop();cancelAnimationFrame(raf)},()=>{then=now();size();tick()})
window.onresize=size;window.onhashchange=()=>location.reload()
document.fonts.load('600 32px Jost').then(()=>{prepare();paint()})
prepare();size();reset(msg)
})()
