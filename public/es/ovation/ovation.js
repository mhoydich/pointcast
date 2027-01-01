/* A theatre with a thousand people in it, on their feet for one person and one thing they did. They can bow as often as they like: pointcast.xyz/ovation/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),A=$('#go'),B=$('#read'),T=$('#tilt'),M=$('#make'),F=$('#film'),E=$('#ear'),N=$('textarea'),K=$('select'),Y=$('#hint'),info=$('#status'),box=$('#link'),G=GIFT,
{sin,cos,PI,min,max,abs,exp,floor}=Math,k=x=>max(0,min(1,x)),e=x=>k(x)**2*(3-2*k(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
notes=`lo lograste.
llamaste al dentista.
el primer hot cake que salió entero.
lo dijiste en voz alta.
aprobaste.
te dieron el trabajo.
diez kilómetros enteros.
volviste al día siguiente.
llegaste al final de la semana.
ya tienes la llave de tu propia casa.
qué difícil fue decir que no.
te estacionaste en paralelo a la primera.
terminaste la última página.
fuiste por tu cuenta.
llevaste a toda la clase de vuelta a casa.
ya pasó tu primer día.
arreglaste eso que está debajo del fregadero.
te levantaste y lo volviste a intentar.
mantuviste viva la albahaca.
pediste ayuda.`.split('\n')
let seed=71,c,v,rows=[],gold='#efae49',milk='#ffe9a3',dark='#210f23',red='#861733'
function r(){return (seed=seed*16807%2147483647)/2147483647}
function tile(w,h,z=1){
let a=document.createElement('canvas')
a.width=w*z;a.height=h*z;c=a.getContext('2d');c.scale(z,z)
return a
}
function boxy(f,...p){c.fillStyle=f;c.fillRect(...p)}
function dot(f,x,y,a,b=a){
c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill()
}
function line(f,w,...p){
c.strokeStyle=f;c.lineWidth=w;c.beginPath()
for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
c.stroke()
}
function grad(x,y,a,b,...p){
let g=c.createLinearGradient(x,y,a,b)
p.forEach((f,i)=>g.addColorStop(i/(p.length-1),f))
return g
}
function lamp(x,y,a){
dot('#ffab2822',x,y,a*4);dot('#ffb32755',x,y,a*2);dot('#fffac5',x,y,a)
}
const arc=x=>-26*sin(x*PI/480)**2
let hall=tile(480,800,2)
c.translate(240,400)
boxy(grad(0,-400,0,200,dark,'#79302d',dark,'#501327','#160f20'),-240,-400,480,800)
for(let x=-480;x<=480;x+=32)line('#d7864444',2,0,-240,x,-410)
for(let j=0;j<3;j++){
let y=j*80-169
for(let x=-240;x<240;x++){
let b=y+arc(x)
boxy(j%2?'#2c1225':'#431025',x,b-45,1,51)
if(x%80==0)boxy(gold,x,b-51,3,58)
}
}
for(let i=-4;i<=4;i++){
let x=i*17,y=-254-abs(i)*6
line(gold,1,x,-410,x,y)
for(let j=0;j<4;j++)lamp(x,y-7*j,2-j*.3)
}
for(let j of [42,64,86])dot('#ffc54c13',0,-280,j)
for(let i=0;i<90;i++)lamp(r()*480-240,-248-r()*135,r())
function person(x,y,d,i,m){
let f=['#ffd396','#bd704a','#fda778','#884336','#ffdea2'][floor(r()*5)],b=['#24416a','#398687','#b52b39','#ee9631','#643458',dark][floor(r()*6)],h=r()<.3?'#c86534':'#2a1523',a=r()*7,l=r()
c.save();c.translate(x,y);c.scale(d,d)
dot(b,0,.54,.46,.62)
dot(h,0,-.19,.45,.53)
dot(f,0,0,.39,.42)
if(i==1511){
dot('#bf652b',-.4,-.2,.17,.44);dot('#bf652b',.4,-.2,.15,.4);dot(milk,0,.18,.28,.21);dot(dark,0,.1,.12)
}else{
dot(h,-.09,-.34,.36,.16)
if(l<.22){
boxy(b,-.34,-.84,.68,.44);boxy(gold,-.48,-.5,.96,.09)
}
if(r()<.5)dot(dark,0,.21,.1,.095);else line(dark,.055,-.14,.14,0,.23,.14,.14)
}
for(let s of [-1,1])dot(dark,s*.16,-.01,.044,.066)
if(l>.72)line(gold,.13,-.4,.34,.27,.5,.3,.93)
if(i==1511){c.restore();return}
for(let s of [-1,1]){
let t=m?abs(sin((m>=4?0:a)+m*PI/4)):0,X=s*(.08+.5*t),Y=m?.48-(l>.64?1.44:0)-.23*t:.78
line(b,.18,s*.34,.6,s*.49,Y+.38,X,Y)
dot(f,X,Y,.135,.18)
}
c.restore()
}
let count=0
for(let j=0;j<26;j++){
let d=j<15?5+j*.18:8*1.145**(j-15),y=j<15?-197+floor(j/5)*80+j%5*d*.9:27+7.95*(1.2**(j-15)-1)/.2,
h=2*Math.ceil(15+d*1.5),a=tile(480,h*6,d<12?1:1.5),s=seed,n=count
for(let m=0;m<6;m++){
seed=s;count=n
for(let x=-240+d/2;x<240;x+=d)person(x+240,m*h+28+d+arc(x)*(j<15?1:.35)+r()*d*.25,d,++count,m)
}
rows.push([a,h,d,y,j%5,r()])
}
let rail=tile(480,64,2)
for(let x=0;x<480;x++){
let y=28+arc(x-240)
boxy('#470e20',x,y,1,28)
for(let [j,f] of [[0,milk],[2,gold],[5,'#bb602f'],[22,gold],[25,milk]])boxy(f,x,y+j,1,2)
}
for(let x=0;x<480;x+=12){
let y=28+arc(x-240)
if(x%24==0){dot(gold,x,y+14,9,6);dot(red,x,y+13,8,5);lamp(x,y+14,1.6)}
if(x%24==12)lamp(x,y+14,2)
}
let stage=tile(480,220,2)
boxy(grad(0,0,0,200,'#f5ac56','#993e29','#411422','#210f23'),0,0,480,220)
for(let x=-340;x<360;x+=28)line('#41142652',1,x,0,x*2-240,220)
for(let i=0;i<4000;i++)boxy('#30112620',480*r(),220*r(),r()*42,.7)
for(let i=0;i<480;i+=32)lamp(i,4,3)
let velvet
function cloth(){
paper=null;seed=51
velvet=tile(300,800,2)
let h=[351,223,305,169][v[3]],f=n=>'hsl('+h+',78%,'+n+'%)'
for(let x=0;x<300;){
let w=22+r()*37
boxy(grad(x,0,x+w,0,...[5,17,34,29,12,5].map(f)),x,0,w+1,800)
x+=w
}
for(let i=0;i<47000;i++)boxy('#ffcfad0e',300*r(),r()*800,.7,r()*4)
boxy(grad(0,0,0,800,'#10091cce','#19061422','#14041288'),0,0,300,800)
for(let y of [778,782,795])boxy(gold,0,y,300,1.5)
for(let x=0;x<300;x+=6)dot(gold,x,789,1.6,3)
boxy('#ffcf8161',0,0,1,800)
}
let paper
function sign(z,t,W){
let [msg,n,b]=v
c.save()
c.translate(0,-147*(1-z));c.rotate(.045*sin(3*t)*(1-z))
let s=.33+z*(min(1.45,W/345)-.33)
c.scale(s,s)
let g=c
if(!paper){
paper=tile(344,224,3);c.translate(172,108)
boxy('#22091baa',-153,-86,316,196)
boxy('#ffefbf',-158,-92,316,192)
c.textAlign='center';c.fillStyle=dark
function say(a,y,size,w=285){
c.direction=G.way(a);c.font='italic 600 '+size+'px Jost,cursive';if(!/^[a-z .']+$/i.test(a))return c.fillText(a,0,y,w)
c.save()
let x=c.measureText(a).width
c.scale(min(1,w/x),1);c.translate(-x/2,y)
for(let u of a){
let d=c.measureText(u).width/2
c.translate(d,0);c.rotate(.04*sin(x));c.fillText(u,0,1.2*sin(x++));c.rotate(-.04*sin(x-1));c.translate(d,0)
}
c.restore()
}
say(n,-58,24)
let fold=m=>{
let a=G.letters(msg),l=[]
while(a.length){
let i=min(a.length,m)
if(i<a.length)for(let j=i;j>=max(m<20?1:7,a.length-20*(3-l.length)-1);j--)if(a[j]==' '){i=j+1;break}
l.push(a.splice(0,i).join('').trim())
}
return l
},l=fold(20)
for(let m=19;m>4&&l.length>1;m--){let q=fold(m);if(q.length>l.length||q.join(' ')!=l.join(' '))break;l=q}
l.forEach((m,i)=>say(m,11+(i-(l.length-1)/2)*28,l.length==1?38:26))
line(red,3,-93,62,14,59,87,61)
say(b,88,20)
for(let x of [-94,94])dot('#f9b582',x,98,12,14)
}
c=g;c.drawImage(paper,-172,-108,344,224)
c.restore()
}
function draw(g,t,w,h,live=false){
c=g;c.save()
let s=min(w/360,h/580),W=w/s,H=h/s,
q=live?when:t<4.4?1.5:t<6.6?4.4:6.6,
n=live?bows:t<4.4?0:t<6.6?1:3,
a=t-q,b=live?bow:sin(PI*k(a/.77))*(n?1:0),
z=live?zoom:e((t-8)/.8),u=e((t-1.24)/1.56),
still=live&&calm.matches,loud=1-e((a-3)/4)
c.translate(w/2,h/2);c.scale(s,s)
boxy(dark,-W/2,-H/2,W,H)
if(u||live&&peek){
c.save();c.translate(0,-54*b)
for(let X=-480*floor((W+480)/960);X<W/2+240;X+=480){
let x=X-240
c.drawImage(hall,x,-400,480,800)
let j=0
for(let [p,h,d,y,i,r] of rows){
let rise=e((t-2-(25-j)*.047-r*.23)/.52),
m=rise<.2?0:still?2:loud<.2?(((live?a+(n?.45:.3):t)-.06*r)%.6<.15?4:5):1+floor(t*14+r*4)%4
c.drawImage(p,0,p.height*m/6,p.width,p.height/6,x,y-28-d+1.45*d*(1-rise)+(still?0:sin(t*9+r*7)*d*.08*loud),480,h)
if(j<15&&i==4)c.drawImage(rail,x,-197+80*floor(j/5),480,64)
j++
}
c.drawImage(stage,x,215,480,220)
}
let glow=c.createRadialGradient(0,-36,66,0,-60,346)
glow.addColorStop(0,'#ffa1300a');glow.addColorStop(1,'#10052188')
boxy(glow,-W/2,-H/2,W,H)
boxy(red,-64,-106,128,36)
boxy(gold,-67,-74,134,4)
for(let x=-48;x<=48;x+=24)lamp(x,-90,2)
line(gold,3,-10,-97,-6,-84,6,-84,10,-97,4,-91,0,-98,-4,-91,-10,-97)
for(let x of [-63,63]){
boxy(gold,x-3,-203,6,124);lamp(x,-207,4)
}
boxy(gold,-68,-108,136,4)
dot(dark,0,-122,13);dot('#ffbb80',0,-117,10)
line(red,1,-4,-114,0,-112,4,-114)
dot(dark,-3,-118,1);dot(dark,3,-118,1)
for(let x of [-32,32])line(milk,5,x,-116,x*.27,-106)
seed=19
for(let i=0;i<(n>2?34:n>1?22:n?6:0);i++){
let x=r()*306-153,delay=r()*.65,spin=r()*6,l=n>1&&i<6||n>2&&i<22?1:k((a-delay)/1.24),
y=235+r()*35,j=i%6==2
if(!l||j&&l==1)continue
c.save()
c.translate(x*(2-l),145+(y-145)*l-(j?360:145)*4*l*(1-l))
c.rotate(7*l+spin)
if(i==33){
dot('#b3561e',0,0,32,13);dot('#ec9c40',0,-3,31,11)
for(let x of [-14,0,14])line(milk,3,x,-12,x-6,-1)
}else if(j){
boxy(dark,-13,-13,26,19);boxy(gold,-19,3,38,4)
}else{
line('#4a773c',3,0,0,24,0);dot('#71902f',16,3,6,3)
for(let j=0;j<6;j++){c.rotate(PI/3);dot([red,milk,'#ff6881'][i%3],5,0,5)}
dot(gold,0,0,4)
}
c.restore()
}
c.restore()
if(t>2.65){
boxy('rgba(17,4,24,'+.78*z+')',-W/2,-H/2,W,H)
c.save();c.translate(0,(-54*b+43*(1-e((t-2.65)/.6)))*(1-z))
c.globalAlpha=e((t-2.65)/.6)
sign(z,still?0:t,W);c.restore()
}
}
let gap=W*.485*u+(live?peek*(1-u):0)
if(!u&&!(live&&peek)){
c.save();c.translate(0,H/2-57);c.scale(1,.23)
let f=c.createRadialGradient(0,0,0,0,0,W*.52)
f.addColorStop(0,milk);f.addColorStop(.15,'#ec812c');f.addColorStop(1,dark)
boxy(f,-W/2,-H,W,2*H);c.restore()
}
for(let i of [-1,1]){
c.save();c.scale(i,1)
c.transform(1,0,-.12*sin(u*PI),1,gap,0)
c.drawImage(velvet,0,-H/2,W*.52,H-58+u*75)
c.restore()
}
c.restore()
}
function sound(rate,film=true){
seed=437
let b=new AudioBuffer({sampleRate:rate,length:rate*12,numberOfChannels:2})
for(let j=0;j<2;j++){
let y=b.getChannelData(j),R=rate/24000,hands=[]
function note(t,d,f,h,p){
let a=0,b=0,l=0,w=2*PI*f/rate,m=.22+.65*r(),o=floor(t*rate)
if(!p&&hands.length==32){
let q=hands[floor(32*r())]
for(let i=0;i<q.length;i++)y[o+i]+=h*q[i]
return
}
let q=p?y:new Float32Array(d*rate)
for(let i=0;i<d*rate;i++){
let u=i/rate/d,x=t+u*d
if(w)l+=w*(1+.036*sin(35*x)+.09*sin(x*7))
a+=m/R*(r()-.5-a);b+=.09/R*(a-b)
let z=p==2?sin(l)+.31*sin(3*l):p==1?b*2+sin(l)*.42+sin(2*l)*.17:a-b
if(p)y[o+i]+=h*z*sin(PI*u)
else q[i]=z*exp(-6*u)*k(i/R/6)
}
if(!p)hands.push(q)
}
for(let i=0;i<32;i++)note(0,.03+.065*r(),0,1,0)
for(let i=0;i<100;i++)note(r()*1.48,.18+r()*.4,112+205*r(),.026,1)
for(let t of [.36,.55])note(t,.15,174,.21,1)
for(let i=0;i<46;i++)note(.79+.32*r(),.025,0,.12*r(),0)
for(let i=0;i<70;i++)note(1.6+r()*4,.4+r(),290+r()*460,.009,2)
for(let t of [2.96,4.65,6.9])note(t,.72,1510+210*r(),.048,2)
for(let t=1.54;t<12;t+=1/690){
let g=e((t-1.54)/1.5)*(1-e((t-(film?7:4))/3))
if(r()<.042+.69*g)note(t,.032+.067*r(),0,(.13+.73*r()**4)*(.46+.48*g),0)
}
for(let t=film?9:6;t<12;t+=.6)
for(let i=0;i<48;i++)note(t+.09*(r()+r()),.08,0,.11+r()*.33,0)
for(let i=0;i<y.length;i++){
y[i]+=.34*(y[i-floor(rate*.069)]||0)+.24*(y[i-floor(rate*.147)]||0)+.23*(y[i-floor(rate*.31)]||0)
}
for(let i=0;i<y.length;i++)y[i]=Math.tanh(y[i]*1.35)*k((y.length-i)/rate*60)
}
return b
}
window.OVATION={seconds:12,draw,sound}
const audio=sound(24000,false)
let ac,src,gain,mute=false,job,file,movie,raf,start,when,bows,bow,zoom,peek,near,drag,tilting,base,last,dip
function play(t){
if(mute||document.hidden)return
try{
ac??=new AudioContext()
ac.resume().catch(()=>{})
let a=ac.currentTime
if(src){gain.gain.setTargetAtTime(0,a,.08);src.stop(a+.4)}
gain=ac.createGain();gain.gain.value=.8+min(5,bows)*.06;gain.connect(ac.destination)
src=ac.createBufferSource();src.buffer=audio
src.connect(gain);src.loop=true;src.loopStart=9;src.loopEnd=12;src.start(0,t)
}catch{}
}
function hush(){G.close(ac);ac=src=null}
E.onclick=()=>{
mute=!mute;E.textContent=mute?'sin sonido':'con sonido';G.loud(!mute)
if(mute)hush();else if(start)resume()
}
function resume(){
let t=now()-start-(bows?when-2.85:0)
play(t<12?t:9+t%3)
}
let seen
function show(){
cancelAnimationFrame(raf)
if(job||D.open||document.hidden)return
let t=start?now()-start:0,still=calm.matches
if(start&&still)t=max(t,when+5)
if(t>3&&B.hidden){
A.hidden=false;A.textContent='saluda';A.className='small';$('footer').prepend(A)
B.hidden=false;T.hidden=!window.DeviceOrientationEvent
Y.textContent='tira hacia abajo para saludar'
$('#words').textContent=[v[1],v[0],v[2]].filter(Boolean).join('. ')
}
if(start&&!seen&&!drag&&(still||t>max(8,when+2.5)))return read()
if((t>6||near)&&Y.textContent)Y.textContent=''
if(!drag)bow=still?0:(dip?dip*(1-e((t-when)/.4)):sin(PI*k((t-when)/.78)))*(bows?1:0)
zoom=still?+near:k(zoom+(near?1:-1)*min(.18,(now()-last)*3))
last=now()
draw(C.getContext('2d'),t,C.width,C.height,true)
if(start&&!still&&(zoom<1||!near))raf=requestAnimationFrame(show)
}
function size(){
if(job)return
let d=min(1.6,devicePixelRatio,Math.sqrt(11e5/innerWidth/innerHeight))
C.width=C.clientWidth*d;C.height=C.clientHeight*d;show()
}
function act(){
if(job||D.open)return
if(!start){
Y.textContent='';A.hidden=true;start=now();play(0)
}else if(!B.hidden){
if(bows&&now()-start-when<.35)return show()
if(near)read()
dip=bow>.05?bow:0;bows++;when=now()-start;play(2.85)
}
show()
}
function read(){
seen=true;near=!near;B.textContent=near?'volver':'el cartel'
B.setAttribute('aria-label',near?v.slice(0,3).join('. ')+'. volver':'el cartel')
last=now();show()
}
A.onclick=act;B.onclick=read
C.onpointerdown=e=>{
if(!e.isPrimary||drag||job||e.button)return
C.setPointerCapture(e.pointerId);drag=e
}
A.onpointerdown=e=>{if(!start)C.onpointerdown(e)}
C.onpointermove=e=>{
if(e.pointerId!==drag?.pointerId||calm.matches)return
if(!start)peek=min(38,Math.hypot(e.clientX-drag.clientX,e.clientY-drag.clientY)*.2)
else if(!near)bow=k((e.clientY-drag.clientY)/110)
if(!start)show()
}
C.onpointercancel=C.onpointerup=C.onlostpointercapture=e=>{
if(e.pointerId!==drag?.pointerId)return
let y=e.clientY-drag.clientY,x=e.clientX-drag.clientX
drag=null
if(e.type!='pointerup'){peek=0;return show()}
if(!start)return act()
if(B.hidden)return show()
if(Math.hypot(y,x)<22)read()
else if(y>21&&y>abs(x))act()
else show()
}
T.onclick=async()=>{
if(tilting){tilting=false;T.textContent='inclina';return}
try{
if(DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!='granted')throw 0
base=null;tilting=true;T.on=false;T.textContent='sin inclinación'
}catch{T.textContent='tira hacia abajo'}
}
addEventListener('deviceorientation',e=>{
if(!tilting||drag||near||e.beta==null||document.hidden||job||D.open)return
base??=e.beta
let d=abs(e.beta-base)
if(d>23&&!T.on){T.on=true;act()}
if(d<10)T.on=false
})
const [L,P]=$('form').querySelectorAll('input'),cut=(s,n)=>G.letters(s.trim()).slice(0,n).join('')
function fresh(){
file=null;box.hidden=true;info.textContent='';F.textContent='en video'
}
function load(){
job?.abort();job=null;D.inert=false;D.close();hush()
seen=near=tilting=false;drag=null;start=bows=bow=zoom=peek=dip=0;last=now();when=1.5
document.body.append(A);A.hidden=false;A.className='';A.textContent='adelante.'
B.removeAttribute('aria-label');B.hidden=T.hidden=true;B.textContent='el cartel';T.textContent='inclina'
$('#words').textContent=Y.textContent=''
try{
v=G.read()
if(!Array.isArray(v)||v.length!=4||!Number.isInteger(v[3])||!K.options[v[3]])throw 0
for(let i=0;i<3;i++)v[i]=cut(v[i],i?20:60)
if(!v[0])throw 0
}catch{
v=[notes[3],'jo','sam',0]
if(location.hash||location.pathname.includes('/you/'))Y.textContent="falta parte del enlace. igual hay regalo."
}
cloth();size()
}
G.nap(()=>{
drag=null;peek=0;cancelAnimationFrame(raf);hush()
},gap=>{if(start)start+=gap;size()})
calm.onchange=show;onresize=size;onhashchange=load;load()
document.fonts.load('italic 600 26px Jost').then(()=>{paper=null;show()})
let j=0
N.value=notes[0]
G.fit(D)
let paused
M.onclick=()=>{paused=start?now()-start:0;hush();fresh();D.showModal();N.focus();N.select()}
$('#back').onclick=()=>{D.close();back()}
D.onclose=back
function back(){
if(start&&paused!=null){start=now()-paused;paused=null;resume()}
last=now();show()
}
$('#pick').onclick=()=>{N.value=notes[++j%20];fresh()}
for(let a of [N,L,P])a.oninput=e=>{if(!e.isComposing)a.value=G.letters(a.value).slice(0,a==N?60:20).join('')}
$('form').oninput=fresh
const value=()=>[cut(N.value,60),cut(L.value,20),cut(P.value,20),K.selectedIndex]
$('form').onsubmit=e=>{
e.preventDefault()
if(!N.value.trim())return N.focus()
let a=value()
if(a.join('').length>3060)return info.textContent='un poco más corto, por favor'
let s=G.write(a)
if(s.length>4095)return info.textContent='un poco más corto, por favor'
G.send(location.origin+'/es/ovation/you/#'+s,{info,box})
}
const opt={width:1080,height:1350,fps:30,bitrate:5e6}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opt,sound:true})).ok?m.film:false).catch(()=>movie=false)
F.onclick=async()=>{
if(file){
if(navigator.canShare?.({files:[file]})&&matchMedia('(pointer:coarse)').matches){
try{return await navigator.share({files:[file]})}
catch(e){if(e.name=='AbortError')return}
}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),30000);return
}
if(!N.value.trim())return N.focus()
if(!movie){info.textContent=movie===false?'prueba a enviar el enlace':'un segundo y prueba otra vez';return}
let id=job=new AbortController(),old=v,p=velvet
D.inert=true;F.textContent='0%';info.textContent=''
try{
v=value();cloth()
let r=await movie({...opt,seconds:12,sound:sound(48000),signal:id.signal,draw:(g,t)=>draw(g,t,1080,1350),onProgress:x=>F.textContent=Math.round(x*100)+'%'})
if(job==id){file=new File([r.blob],'ovation.mp4',{type:'video/mp4'});F.textContent='enviar el video'}
}catch{if(job==id){fresh();info.textContent='prueba a enviar el enlace'}}
finally{if(job==id){v=old;paper=null;velvet=p;job=null;D.inert=false;size()}}
}
D.oncancel=()=>job?.abort()
})()
