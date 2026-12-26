/* A very small world under glass that somebody made for somebody. Shake it and it disappears, and slowly it comes back. There is a key underneath, and a brass plate: pointcast.xyz/snowglobe/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,C=$('canvas'),D=$('dialog'),F=$('#film'),I=$('input'),M=$('#tilt'),info=$('#status'),box=$('#link'),
{min,max,cos,sin,PI,exp,sqrt,abs}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)')
let c,seed,R=()=> (seed=seed*16807%2147483647)/2147483647
function tile(w,h){
let a=document.createElement('canvas')
a.width=w*2;a.height=h*2
c=a.getContext('2d');c.scale(2,2)
return a
}
let room=tile(720,540),ball=tile(300,300),foot=tile(300,130)
const ink='#192039',milk='#fff4d8',ice='#dae7f3',red='#bf392d',gold='#ffd184'
function B(f,x,y,w,h){c.fillStyle=f;c.fillRect(x,y,w,h)}
function O(f,x,y,r,h=r,a=0){
c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,a,0,7);c.fill()
}
function P(f,s,w){
let a=new Path2D('M'+s)
if(w){c.lineWidth=w;c.strokeStyle=f;c.stroke(a)}
else{c.fillStyle=f;c.fill(a)}
}
function grad(a,x,y,w,h=0){
let g=h<0?c.createRadialGradient(x,y,0,x,y,w):c.createLinearGradient(x,y,x+w,y+h)
a.split(' ').forEach((v,i,b)=>g.addColorStop(i/(b.length-1),'#'+v))
return g
}
function glow(x,y,r,f='ffba54'){
O(grad(f+' '+f.slice(0,6)+'00',x,y,r,-1),x,y,r)
}
function start(a,x,y){
c=a.getContext('2d');c.setTransform(2,0,0,2,x*2,y*2);c.clearRect(-x,-y,a.width,a.height)
}
seed=317
start(room,360,240)
B(grad('723c38 37203a 171429',-300,0,500),-360,-240,720,540)
for(let i=-350;i<360;i+=23){
let y=-R()*180-35
B(['#926047','#412536','#30424a','#863636'][i*i%7%4],i,y,21,190-y)
for(let j of [6,10,42,147])B('#ffcf7977',i,y+j,21,2)
}
B(grad('995538 3c1922 130e1c',0,126,0,180),-360,126,720,180)
for(let i=0;i<270;i++)B('#13041922',R()*720-530,126+R()*140,340,R()*2)
B('#110e2099',-360,-240,720,540)
glow(-195,-83,254,'ff9e40bd')
for(let i=0;i<28;i++)O('#ffdf8338',R()*600-300,-100+R()*205,2+R()*7)

start(foot,150,-103)
for(let [y,w,h] of [[128,108,64],[189,116,12],[198,121,8],[122,114,12]]){
let g=grad('32101a b76636 79361e 421725 1e0f18',-w,y,w*2)
B(g,-w,y,w*2,h);O(g,0,y,w,10);O(g,0,y+h,w,9)
O('#19091999',0,y+h,w,8)
for(let i=0;i<h;i++)B('#ffcd7527',-w,y+i,w*2,R())
}
B('#d89e58',-114,134,228,1);B('#c67d47',-116,195,232,1)
O('#4c201b',0,121,111,9);O('#96bbd1',0,118,95,6)
B(grad('995822 fff2a7 d8994c ffd788 a66835',-91,0,182),-91,147,182,38)
for(let i of [-85,85])O('#62321e',i,166,2)
let data,roof,nose
function tree(x,y,z){
for(let i=0;i<4;i++){
let w=z*(4-i)*.08,h=y-i*z*.18
P(i%2?'#14424b':'#245259',x+' '+(h-z*.46)+'l'+w+' '+z*.46+'h-'+w*2+'Z')
O(ice,x-w*.24,h-3,w*.69,1.8)
}
}
function build(){
let [a,b,d,e,f]=data
seed=754
start(ball,150,150)
if(a==5){
P('#667a99','-97 34L-10 -72L76 34')
P('#39466b','-10 -72L-18 -14L21 34H76')
P(ice,'-51 -22L-10 -72L29 -24L5 -37L8 -20L-18 -43')
}else if(a==3){
P(red,'-73 40L-13 -39H22L77 28L39 40')
P(gold,'-73 40L-13 -39L39 40')
P(ink,'-42 40L-13 -14L8 40')
}else if(a==1){
P(milk,'-28 37L-14 -56H14L28 37')
P(red,'-21 -11L19 -30L22 -8L-24 11M-25 -68L0 -84L25 -68')
B(ink,-22,-69,44,20);B(gold,-15,-67,30,15)
}else{
if(a==4){
B(ink,-51,-29,102,65);B('#7096a2',-46,-22,92,58)
B(red,-61,-34,122,9);B(ink,-35,12,70,9)
B(ink,66,-23,3,63);O(red,68,-25,10);B(milk,62,-28,12,6)
}else{
B('#763043',-38,-59,12,39);B(milk,-40,-61,16,4)
P('#923634','-56 38V-14L-23 -48H24L58 -9V38')
P('#ec8854','-56 38V-14L-23 -48L9 -9V38')
P(ink,'-26 -50H26L68 -7H10')
P(milk,'-64 -6L-25 -51H27L68 -7M-25 -51L12 -7H67',5)
O(gold,-23,-17,6);P(ink,'-29 -17H-17M-23 -23V-11',1.5)
B(ink,-34,3,21,36);O(gold,-19,22,2)
B(gold,18,1,29,22);P('#95402b','32 1V23M18 12H47',2)
for(let i=0;i<5;i++)B('#fff6',-33,6+i*6,18,1)
if(a==2)for(let i=0;i<11;i++)B(i%2?red:milk,-58+i*11,-8,11,12)
}
}
let pixels=c.getImageData(0,0,600,600).data
roof=Array.from({length:240},(_,i)=>{
let j=120
while(j<380&&!pixels[(j*600+i*2+60)*4+3])j++
return j/2-150
})
c.save();c.globalCompositeOperation='destination-over'
O('#50548544',13,38,82,9)
O(grad('fff8ea c1dbee 6595ba',0,31,0,105),0,109,205,80)
for(let i=0;i<36;i++)tree(R()*310-155,49,18+R()*45)
P('#54658a','-153 62V-8L-98 -56L-60 -17L52 -46L83 -21L126 -46L156 7V60')
O(milk,65,-71,16);glow(65,-71,45,'fff1b98a')
for(let i=0;i<95;i++)O(milk,R()*270-135,-R()*139,R())
O(grad(['132749ed 364e79fa fba778','773d74cd ffa784ef ffd889','438ad7dd 8ddfeeee fffbc1','be758ac9 fbac7fee ffdca5'][f],0,-143,0,169),0,0,150)
for(let i=0;i<38;i++){
let z=1.56-i*.026
c.save();c.beginPath();c.arc(0,0,104+i*1.26,0,7);c.clip()
c.drawImage(room,-360*z,-240*z,720*z,540*z);c.restore()
}
c.restore()
for(let i=0;i<14;i++){
c.save();c.beginPath();c.arc(0,0,150,0,7);c.arc(0,0,148-i,0,7);c.clip('evenodd')
let z=1.15-i*.041
c.globalAlpha=.04
c.drawImage(room,-360*z,-240*z,720*z,540*z)
c.restore()
}
nose=null
;[b,d,e].forEach((n,i)=>{
if(!n)return
let x=[-74,73,0][i],y=[65,64,91][i]
c.save();c.translate(x,y);O('#55619666',6,0,23,4)
if(x>0)c.scale(-1,1)
if(n<4){
let l=['','#995033',ink,'#ed672e'][n]
P(l,'-6 -7Q-28 -14 -18 -23',5)
O(l,-3,-9,13,9);O(l,8,-19,10)
O(milk,15,-16,7,4);O(ink,21,-18,2);O('#080811',12,-21,1.6)
if(n==1){O('#4b2224',1,-19,5,9);nose=[x+(x>0?-21:21),y-21]}
else P(l,'-1 -21L1 -35L9 -24L16 -34V-19')
B(red,0,-13,14,3)
}else if(n<6)for(let j of n==4?[-10,10]:[0]){
c.save();c.translate(j,0)
P(ink,'-4 0V-15H4V0',4)
P(red,n==4?'-13 -13L0 -24L13 -13':'-10 -11L0 -24L11 -20L15 -35',4)
B(j>0?ink:red,-6,-24,12,16)
O(gold,0,-30,6);O(ink,0,-34,7,4);c.restore()
}else if(n==6){
O(milk,0,-10,12);O(milk,0,-27,9);O(ink,3,-29,1.6)
B(red,-10,-22,20,4);P('#f80','4 -28L16 -25H4')
}else if(n==7){
P(red,'-25 -11H25L16 0H-16');P(milk,'0 -46V-14H-21M4 -39V-14H20')
}else if(n==8)tree(0,0,73)
else if(n==9){
B(ink,-3,-26,6,26);B(red,-13,-37,26,19);B(ink,-9,-31,18,4)
}else{
B(ink,-22,-29,44,29)
for(let j=-19;j<20;j+=4)B(milk,j,-15,3,6)
}
c.restore()
})
if(!a||a==2)for(let i=0;i<6;i++)O('#fff3',-32-i*i,-66-i*6,2+i)
if(a<3)glow(a==1?0:32,a==1?-60:12,46,'ffb22fbf')
}
let stamp=tile(20,20),flakes,tilt=0,frame,t0=-20,key=-20,hand,plate,busy,s,cy
function storm(q,old=[]){
start(stamp,10,10)
let n=data[5]
if(n==4){
B(milk,-8,-5,16,10);P(red,'-8 -5L0 1L8 -5',1.6)
}else if(n==3)P('#ffe47b','0 -10L3 -3L10 -2L4 2L6 9L0 5L-6 9L-4 2L-10 -2L-3 -3')
else if(n)O(n==1?'#ff95b0':'#e9702b',0,0,5,9,.7)
else O('#fff',0,0,7)
seed=q||16
flakes=Array.from({length:n?480:900},(_,i)=>{
let x=R()*222-111,y=roof[120+x|0]
if(!q||i>157||y>=39)y=94+R()*31-x*x*.002
if(i==1&&nose&&q&&!n){
let [X,Y]=nose
return [...(old[i]?.at(-1)||[X,106]),X,Y-2,0,92,9.95,3.7,1,[]]
}
if(i>65&&old.length&&calm.matches)return old[i]
return [...(old[i]?.at(-1)||[x,100+24*R()-x*x*.002]),x,y-R()*3,6.28*R(),139*sqrt(R()),1.8+8*R()**2,(n?4:1.3)*(1+R()),R(),[]]
})
}
function scene(ctx,w,h,u,k,dx,slow){
c=ctx;c.save()
let z=ctx.canvas==C?s*w/C.clientWidth:min(w/330,h/407)
c.translate(w/2,h/2-31*z);c.scale(z,z)
let A=max(0,w/z/2-359),J=max(0,h/z/2-208),H=max(0,h/z/2-268)
c.drawImage(room,-360-A,-240-J,720+2*A,540+J+H)
O('#10051299',14,201,151,16)
let m=slow?0:sin(u*21)*exp(-4*u)
c.translate(17*m,0);c.rotate(m*.09)
c.save();c.beginPath();c.arc(0,0,150,0,7);c.clip()
c.drawImage(ball,-150,-150,300,300)
let veil=slow?0:E(u*1.9)*E((3-u)/2)
c.globalAlpha=.78*veil;B('#f4faff',-150,-150,300,300)
let i=0
for(let [X0,Y0,x,y,a,r,d,l,p,pos] of flakes){
let t=slow?11:u,v=E(t/(.55+p*.39))*E((d-t)/(d-.96))
let b=a+6*(1-exp(-t*1.4))+p*t*.5
if(slow){v=t>0?K(1-t):0;b=-1.57;r=90}
if(t<(slow?.001:.95)){x=X0;y=Y0}
let X=x+(r*cos(b)-x)*v,Y=y+(r*sin(b)-y)*v
pos[0]=X;pos[1]=Y
c.globalAlpha=.65+p*.35
let j=l*(v+.65)
if(data[5]){
c.save();c.translate(X,Y);c.rotate(a+t*v)
c.drawImage(stamp,-j,-j,j*2,j*2);c.restore()
}else c.drawImage(stamp,X-j,Y-j,2*j,2*j)
}
c.globalAlpha=1
O(grad('ffffff00 ffffff00 ffffff00 ffffff00 33638733 0b173881 bdfaff75',0,0,150,-1),0,0,150)
c.save();c.translate(dx,-104);c.rotate(PI)
c.beginPath();c.ellipse(0,0,53,17,0,0,7);c.clip();c.globalAlpha=.24
c.drawImage(room,-56,-24,112,50)
B(gold,-34,-10,1,17);P(milk,'-42 -5H-25L-29 -12H-38')
c.restore()
P('#e5fbffc9','-142 42A148 148 0 0 1 84 -122M142 -42A148 148 0 0 1 97 112',1.6)
P('#fff8','-137 13Q-138 45 -108 83M128 -53Q144 -18 135 19',3)
c.rotate(dx*.012)
glow(-102,-79,57,'ffe6b567')
O('#fff9',-101,-79,34,9,-.88);O('#fff',-111,-72,16,4,-.92)
O('#fffb',-78,-104,6,3,-.58)
O('#fff5',112,64,17,3,-1)
c.restore()
c.drawImage(foot,-150,103,300,130)
c.textAlign='center'
let a=G.letters(data[6]),j=Math.ceil(a.length/2)
for(let i=0;i<6;i++){
if(a[j+i]==' '){j+=i;break}
if(a[j-i]==' '){j-=i;break}
}
let b=a.length>21?[a.slice(0,j),a.slice(j)]:[a]
c.font='500 '+(b.length>1?13:16)+'px Jost,serif'
b.forEach((v,i)=>{
let l=v.join('').trim(),y=171+(i-(b.length-1)/2)*14
c.direction=G.way(l);c.fillStyle=milk;c.fillText(l,0,y+1,156)
c.fillStyle='#472313';c.fillText(l,0,y,156)
})
c.translate(0,209);c.rotate(slow?0:4*PI*E(k))
for(let x of [-10,10]){O('#663721',x,2,11,8);O(gold,x,0,11,8);O('#532821',x,0,7,5)}
O(milk,0,0,4)
c.restore()
}
let reel,ac,src,movie,file,tune
function sound(rate=24000){
let b=new AudioBuffer({sampleRate:rate,length:12*rate,numberOfChannels:2}),x=b.getChannelData(0)
let h=data.slice(0,6).reduce((s,n)=>s*11+n,0),root=h%9
for(let i=0;i<11;i++){
let n=[0,4,7,12,11,7,9,4,2,7,0][i]
if(i%3==1)n=[2,4,7,9,12][h%5]
let f=440*2**((n+root)/12),o=Math.round(rate*(.11+.57*i+.033*i*i))
for(let j=0;j<2.6*rate&&o+j<x.length;j++){
let t=j/rate,a=t*PI*2*f
x[o+j]+=.23*K(t*500)*exp(-2.5*t)*(sin(a)+.35*sin(a*2.006)+.31*sin(a*5.2)*exp(-11*t))
}
h=h*31%65521
}
let y=b.getChannelData(1)
for(let j=0;j<x.length;j++)y[j]=.84*x[j]+.16*(x[j-(rate*.073|0)]||0)
return b
}
window.SNOWGLOBE={seconds:12,sound,draw(g,t,w,h){
let old=flakes;flakes=reel
scene(g,w,h,max(0,t-1),t,9*sin(t*.7))
flakes=old
}}
function draw(){
cancelAnimationFrame(frame)
if(!data||busy||G.reading()||document.hidden)return
let t=now(),u=t-t0,k=t-key
scene(C.getContext('2d'),C.width,C.height,u,k,tilt,calm.matches)
if(!calm.matches&&(u<10||k<1))frame=requestAnimationFrame(draw)
}
function size(){
if(D.open)return
let d=min(2,devicePixelRatio,1650/max(innerWidth,innerHeight))
C.width=C.clientWidth*d;C.height=C.clientHeight*d
s=min(C.clientWidth/330,(C.clientHeight-(innerWidth<innerHeight*1.2?112:0))/407);cy=C.clientHeight/2-31*s
draw()
}
function shake(){
if(G.reading()||busy)return
storm(1+Math.floor(Math.random()*2e9),flakes)
t0=now();draw()
}
function stop(){src?.stop();src=null}
function wind(){
key=now();draw()
try{
stop();ac??=new AudioContext()
ac.onstatechange=()=>{if(ac&&ac.state=='interrupted'){stop();G.close(ac);ac=null}}
ac.resume().catch(stop);src=ac.createBufferSource();src.buffer=tune??=sound()
src.connect(ac.destination);src.start()
}catch{}
}
$('#wind').onclick=wind
$('#shake').onclick=shake
C.onpointerdown=e=>{
if(e.isPrimary&&!e.button){
plate=false;hand=[e.pointerId,e.clientX,e.clientY];C.setPointerCapture(hand[0])
}
}
C.onpointermove=e=>{
if(hand?.[0]!=e.pointerId)return
if(Math.hypot(e.clientX-hand[1],e.clientY-hand[2])>24){
hand=null;shake()
}
}
C.onpointerup=e=>{
if(hand?.[0]!=e.pointerId)return
hand=null
let y=(e.clientY-cy)/s
let x=abs(e.clientX-innerWidth/2)/s
if(y>188&&y<235&&x<37)wind()
else if(abs(y-166)<23&&x<96&&data[6])plate=true
else shake()
}
C.onlostpointercapture=C.onpointercancel=e=>{if(hand?.[0]==e.pointerId)hand=null}
C.onclick=e=>{if(!e.detail)shake();else if(plate)G.bigger(data[6])}
window.onkeydown=e=>{
if([C,document.body].includes(e.target)&&[' ','Enter'].includes(e.key)){
e.preventDefault();if(!e.repeat)shake()
}
}
M.hidden=!window.DeviceMotionEvent
M.onclick=async()=>{
if(window.ondevicemotion){window.ondevicemotion=null;tilt=0;draw();M.textContent='use motion';return}
try{
if(DeviceMotionEvent.requestPermission&&await DeviceMotionEvent.requestPermission()!='granted')throw 0
M.textContent='motion off'
window.ondevicemotion=e=>{
if(G.reading()||document.hidden)return
if(Math.hypot(e.acceleration?.x,e.acceleration?.y,e.acceleration?.z)>13&&now()-t0>.75)shake()
let x=max(-9,min(9,e.accelerationIncludingGravity?.x||0))
if(!calm.matches&&abs(x*2-tilt)>1){tilt=x*2;if(now()-t0>10)draw()}
}
}catch{M.hidden=true}
}
let folks='nobody|dog|cat|fox|holding hands|waving|snowman|boat|tree|letterbox|piano',i=0,
lines="it's always sunday in here.|the tuesday we got lost.|i left a light on.|meet me by the water.|it was worth the climb.|before the first bus.|our half of the moon.|you can sleep in.|five minutes before the rain.|first night in our own place.|same time next summer.|the long way home.|we had the whole beach.|warm bread at six.|where we met the cat.|a small quiet for you.|just us and the stars.|remember that blue hour?|come in through the kitchen.|there you are.".split('|')
let fields=['house|lighthouse|bakery|tent|bus stop|mountain',folks,folks,folks,'night|dusk|noon|dawn','snow|petals|leaves|stars|letters'].map((v,i)=>{
let a=document.createElement('select')
a.setAttribute('aria-label',['place','left','right','front','time','falling'][i])
v.split('|').forEach(x=>a.add(new Option(x)))
let label=document.createElement('label')
label.append(a.getAttribute('aria-label'),a)
$('div').append(label);return a
})
function fresh(){
file=null;box.hidden=true;info.textContent='';F.textContent='as a video'
}
function show(v){
$('small').textContent=''
data=v;tune=null
setTimeout(()=>{if(window.AudioBuffer&&data===v&&!busy&&!tune)tune=sound()},40)
build();storm(719);reel=flakes;storm(0)
t0=key=-20
C.setAttribute('aria-label',[v[6],...fields.map((f,i)=>i>0&&i<4&&!v[i]?'':f.options[v[i]].text),'shake the globe'].filter(Boolean).join('. '))
draw()
}
function read(){
I.value=G.letters(I.value.trim()).slice(0,40).join('')
show([...fields.map(a=>a.selectedIndex),I.value])
}
G.fit(D)
D.oninput=e=>{
if(!e.isComposing&&e.target===I){
let a=G.letters(I.value)
if(a.length>40){I.value=a.slice(0,40).join('');fresh();info.textContent='40 letters at most';return}
}
fresh()
}
$('#line').onclick=()=>{I.value=lines[++i%20];fresh()}
$('#make').onclick=()=>{
stop();fields.forEach((a,i)=>a.selectedIndex=data[i]);I.value=data[6];D.showModal()
}
$('#back').onclick=()=>{read();D.close()}
document.addEventListener('close',size,true)
$('#send').onclick=()=>{
read()
let s=G.write(data)
if(s.length>4096)return info.textContent='a little shorter, please'
G.send(location.origin+'/snowglobe/you/#'+s,{info,box})
}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opt,sound:true})).ok?m:false).catch(()=>movie=false)
D.oncancel=e=>{if(busy)e.preventDefault();else fresh()}
F.onclick=async()=>{
if(file){
if(navigator.canShare?.({files:[file]}))try{return await navigator.share({files:[file]})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.download=file.name;a.href=URL.createObjectURL(file);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!movie)return info.textContent=movie===false?'try the link instead.':'one second, then try again'
read();busy=D.inert=true
try{
let r=await movie.film({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>SNOWGLOBE.draw(c,t,1080,1350),onProgress:p=>F.textContent=Math.round(p*100)+'%'})
file=new File([r.blob],'snowglobe.mp4',{type:'video/mp4'});F.textContent='send the video'
}catch{fresh();info.textContent='try the link instead.'}
finally{busy=D.inert=false}
}
G.nap(()=>{hand=null;stop();G.close(ac);ac=null;cancelAnimationFrame(frame)},g=>{t0+=g;key+=g;size()})
window.onresize=size;window.onhashchange=()=>location.reload()
let msg='',v=[0,1,8,0,0,0,lines[0]]
if(location.hash||location.pathname.includes('/you/'))try{
let a=G.read()
if(!Array.isArray(a)||a.length!=7||typeof a[6]!='string'||fields.some((f,i)=>!Number.isInteger(a[i])||!f.options[a[i]]))throw 0
a[6]=G.letters(a[6]).slice(0,40).join('');v=a
}catch{msg="part of this link is missing. here's one anyway."}
size();show(v);$('small').textContent=msg
document.fonts.load('500 16px Jost').then(draw,draw)
})()
