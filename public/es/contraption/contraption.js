/* The long way to say hi. One tap lets go of a marble, and it goes down through five floors of a tall thin house, waking a cat and setting off a toaster, all to raise one small flag with a few words on it. Somebody picks five pieces out of sixteen in any order. Just before the end it stops, balanced, and whoever got it has to help: a tap, a tilt of the shelf, or a puff at the phone. The microphone is only asked for if they pick “blow”, it’s only the loudness, and it’s switched off as soon as the marble goes, or after eight seconds. The words are in the link and nowhere else: pointcast.xyz/contraption/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),A=$('#go'),M=$('#make'),B=$('#blow'),Y=$('#say'),N=$('input'),F=$('#film'),I=$('form div'),box=$('input[readonly]'),
{min,max,sin,cos,PI,exp,abs,floor,round}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,still=matchMedia('(prefers-reduced-motion:reduce)'),
names='tetera de ópera|gato de descanso|pan tostado volador|bota de domingo|lanzador de hot cakes|resorte boxeador|paraguas al revés|último tren|imán de pesca|globo con fuga|molino de viento|rueda de patos|reloj de medianoche|piano de juguete|biblioteca|regadera'.split('|'),
P=2.32,H=4.75*P,R=H+.92,J='#202033',W='#fff1ce',T='#25898a',Yel='#ffbf39',O='#f15237',L='#8fcfbd',wood='#8e4538'
let data=[[15,1,2,3,7],'hola, sam.'],a,clip,bad='',c
function ok(d){
return Array.isArray(d)&&d.length==2&&Array.isArray(d[0])&&d[0].length==5&&d[0].every(i=>Number.isInteger(i)&&names[i])&&new Set(d[0]).size==5&&typeof d[1]=='string'&&d[1].trim()&&G.letters(d[1]).length<=40&&G.write(d).length<=300
}
if(location.hash||location.pathname.includes('/you'))try{
let d=G.read()
if(location.hash.length>301||!ok(d))throw 0
data=d
}catch{bad="falta parte del enlace. igual hay regalo."}
function b(f,x,y,w,h,r=2){
c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
}
function o(f,x,y,r,h=r){c.beginPath();c.ellipse(x,y,r,h,0,0,7);c.fillStyle=f;c.fill()}
function l(f,w,...a){
c.beginPath();while(a.length)c.lineTo(a.shift(),a.shift())
c.lineWidth=w;c.strokeStyle=f;c.stroke()
}
function p(f,s){c.fillStyle=f;c.fill(new Path2D('M'+s))}
function at(x,y,r=0,z=1){c.save();c.translate(x,y);c.rotate(r);c.scale(z,z)}
let end=()=>c.restore()
function txt(s,x,y,n,w,f=J){
c.font='bold '+n+'px Georgia,serif';c.direction=G.way(s);c.fillStyle=f;c.textAlign='center';c.fillText(s,x,y,w)
}
function wheel(x,y,r,t){
at(x,y,t);o(J,0,0,r);o(O,0,0,r-3)
for(let i=0;i<4;i++){c.rotate(PI/2);b(Yel,-1,0,2,r-3)}
o(W,0,0,3);end()
}
function tin(...a){
l(J,13,...a);l('#79a5aa',9,...a);l(W,2,...a)
}
function room(j,k,u){
let t=K((u-.18)/.47),q=E((t-.2)*5),h=K((t-.4)/.6),m=E((t-.12)/.8),r=sin(t*PI),
x=136+128*h,y=102+94*h*h-[81,38,92,49,76,19,70][k]*4*h*(1-h)
b(J,0,0,360,322)
b(['#296064','#853f46','#2e4560'][j%3],13,0,334,306)
for(let i=0;i<24;i++)b('#fff4c20c',16+i*14,0,7,298)
for(let i=0;i<130;i++)o('#fff8b622',22+i%13*26,17+floor(i/13)*29,1.3)
for(let i of [6,342]){
b(wood,i,0,13,321);b('#df8550',i,0,3,320)
}
b('#311e2e',9,249,342,39);b(wood,10,246,340,26);b('#e29351',10,246,340,6)
b(J,284,26,45,35,9);b(Yel,287,28,39,29,6);txt('0'+(j+1),306,50,22,37)
p('#ffdf7320','172 26L39 246H327L201 26')
o(W,185,29,13);p(J,'151 29L171 7H199L220 29');b(Yel,151,26,69,5)
if(!j){
b(wood,8,-55,344,54,10);b(Yel,15,-50,330,44,8);b(J,19,-46,322,36,7)
for(let i of [33,327])o(W,i,-28,4)
txt('✦   a r t i l u g i o   ✦',180,-22,17,255,W)
l(Yel,6,58,0,58,52-39*E(u*12))
}
if(k<7){
b(J,95,113,52,10)
if(!k){
o(J,131,171,50);o(Yel,131,171,43)
o(T,128,175,38);o(L,116,159,10,5);b(J,102,120,58,13)
l(Yel,17,158,171,187,134,185,120)
for(let i=0;i<6;i++)o('#fff9',162+sin(i)*22,120-i*q*13,9*r)
}else if(k==1){
for(let i of [-1,1]){
at(176,50);c.scale(i,1)
b('#bd4237',0+78*q,0,111-78*q,143)
for(let n=0;n<5;n++)b('#f5724b',80*q+n*(20-14*q),0,6,139)
end()
}
l(W,2,256,48,224,170,199-58*q,145-47*q)
o(J,160,191,76,33);o(Yel,117,210,17,9);o(Yel,161,210,17,9)
at(139,162-28*q)
p(Yel,'-38 0L-35 -50L-6 -25H11L38 -50L38 0');o(Yel,0,0,40,33)
for(let i of [-16,16]){o(J,i,0,5,1+5*q);l(J,2,i-7,-10,i+7,-10+3*q)}
o(O,0,10,5,3);for(let i of [-1,1])for(let y of [6,14])l(W,2,16*i,10,49*i,y);end()
l(Yel,17,205,190,224,170,199-58*q,145-47*q)
}else if(k==2){
b(J,73,146,127,69,12);b(O,73,140,121,65,12)
b(J,84,144,100,10);o(W,172,181,9)
at(134,148-42*q+42*h*h,.45*h)
b('#bf652c',-29,0,58,52);b(Yel,-34,0,68,24,12);b(W,-22,6,44,28,9)
end()
b(O,74,156,82,48);for(let j=0;j<4;j++)b(J,88+j*12,173,6,17)
}else if(k==3){
at(125,8,1.13-1.6*E((t-.1)*2))
l(J,5,0,-18,0,69)
p('#c57037','-26 51H11V79Q45 77 45 105H-26')
b(J,-28,101,76,9)
for(let i=0;i<3;i++)b(W,-8,57+10*i,20,4)
end()
}else if(k==4){
at(118,115,-.69*q+.69*h);l(J,11,-59,7,56,7);o(J,14,4,47,12);end()
at(129+70*h,109-56*sin(PI*h)+84*h,h*6)
o(Yel,0,0,30,8);o('#bd5a2d',0,-3,26,4);end()
}else if(k==5){
for(let i=0;i<6;i++)l(W,4,33+i*(7+9*q),82,35+i*(7+9*q),122,33+(i+1)*(7+9*q),82)
at(65+60*q-18*h,85);b(O,0,0,56,36,15);o(O,28,33,12);b(W,0,0,14,39);end()
}else{
l(J,7,138,106,138,211,113,211,113,194)
at(138,113,0,.3+.7*q)
p(O,'-82 53Q0 -56 82 53Q60 33 37 53Q0 33 -37 53Q-60 33 -82 53')
p(W,'-37 53Q0 -56 37 53Q0 33 -37 53');end()
}
}else if(k<10){
x=136+128*m;y=102+94*m
if(k==7){
tin(98,128,273,255)
let back=E((t-.87)/.13)
at(x-78*back,y-57*back,.63)
for(let i of [-31,31])wheel(i,39,13,t*14)
b(J,-54,13,106,23);b(O,-44,4,77,25);b(T,-49,-26,29,47);b(W,-45,-22,19,16)
b(Yel,-56,-31,43,7)
b(W,23,-26,10,34);o(Yel,28,-36,5,10+3*sin(t*53));o(W,28,-32,2,6)
for(let i=0;i<4;i++)o('#fff5',-46-i*14*r,-42-18*i*r,9*r)
end()
if(m<.48){l(W,2,240,30,240,206);o(Yel,240,206,7)}
else for(let i=0;i<10;i++)o(Yel,240+sin(i)*30,136+cos(i)*37,2*r)
}else if(k==8){
l(J,5,x,0,x,y-47);b(O,x-25,y-62,50,14)
for(let i of [-25,12]){b(O,x+i,y-59,13,45);b(W,x+i,y-29,13,15)}
}else{
at(x,y)
for(let i of [-1,1])l(W,2,20*i,11,9*i,-55)
b('#9d542e',-28,10,56,21);b(Yel,-29,9,58,7)
o(O,0,-60,34-24*m,42-32*m);o(W,-9,-67,5)
end()
}
}else if(k<13){
let w=PI*m
x=200-64*cos(w)+47*sin(w);y=149-47*cos(w)-64*sin(w)
at(200,149)
if(k==10)p(W,'-38 85L-13 0H13L42 85')
if(k==12){o(J,0,0,75);o(W,0,0,69);for(let i=0;i<12;i++)o(J,56*sin(i*.524),56*cos(i*.524),3)}
c.rotate(w+.63)
for(let i=0;i<4;i++){
l(J,5,0,0,-80,0)
if(k==10){b(O,-83,-20,54,20);for(let i=0;i<5;i++)b(Yel,-80+10*i,-19,2,18)}
if(k==11){
at(-80,0,-w-.63-i*PI/2)
o(Yel,0,13,19,11);o(Yel,14,1,10);o(J,16,0,2);b(O,21,4,12,4);end()
}
if(k==12)b(i?J:O,-69,-4,i?12:64,8)
c.rotate(PI/2)
}
o(Yel,0,0,12);o(J,0,0,5);end()
}else{
x=136+128*t;y=102+94*t-13*abs(sin(PI*4*t))
for(let i=0;i<4;i++){
let v=K(4*t-i),j=129+i*32,kick=sin(PI*v)
at(j,115+23.5*i+kick*8,k==14?.5*v:0)
if(k==13){
b(J,0,0,31,65);b(W,1,0,29,57);b(J,19,0,10,29)
}else if(k==14){
b([O,T,Yel,W][i],0,0,31,57);b(J,2,9,27,3);b(J,2,41,27,2)
}else{
l(L,4,0,0,0,46);o(T,7,30,9,4)
for(let j=0;j<6;j++){c.rotate(PI/3);o(Yel,0,12*v,7+4*v)}
o(O,0,0,7)
}
end()
}
if(k==15){
at(78,179,.7*q)
o(J,-31,0,28);o(T,-31,0,20);b(L,-30,-27,60,54);b(T,-30,5,60,16);o(Yel,0,0,11);o(W,0,0,7)
l(L,12,20,-5,55,-59)
for(let i=0;i<6;i++)o('#95e1ff',55+i*9,-59+i*i*3,4*r)
end()
}
}
tin(37,60,110,109,136,115)
tin(309,272,43,326)
let d=K((u-.65)*10),g=K((u-.75)/.07),v=K((u-.82)/.14)
let tip=j==4?lean+.19*sin(10*d)*sin(PI*d):0
at(264,209,tip+(j==4?E(g):0))
tin(-4,-2,48,25);o(Yel,0,0,5);end()
if(u<0||u>=1)return
if(u<.18){
let v=K(u/.18)**1.65
x=43+93*v;y=min(102,48+60*v)
}
if(u>=.65){x=264+45*d-266*v;y=196+25*d+45*d*tip+37*g*g+54*v+56*K((u-.96)*25)**2}
marble(x,y)
}
function marble(x,y){
at(x,y)
o('#33132766',2,5,14);o('#fff5ad42',0,0,20)
o(W,0,0,13);o('#b71339',0,0,11);o('#ff3850',-1,-2,9)
o(W,-4,-5,4);o(W,5,4,1.5)
end()
}
let lean=0
function draw(ctx,t,w,h,d=clip||data,live=false){
let u=(t-K((t-H)/.92)*.92)/P,m=0,f=E((t-12.5)*2.4)
if(live&&still.matches){
m=min(5,floor(u));u=m==5?5:t>=H?4.75:m+.49
f=+(m==5);t=f?15:0
}else for(let i=0;i<5;i++)m+=E((u-i-.51)/.63)
c=ctx;at(w/2,h/2,0,min(w/360,h/450));if(m>4&&m<5)m=4+E((m-4-.33)/.67);c.translate(-180,-160-m*320)
c.lineCap=c.lineJoin='round'
b(J,-400,-200,1300,2600)
for(let i=4;i>=0;i--)if(abs(m-i)<1.4){
at(0,320*i);room(i,d[0][i],u-i);end()
}
at(0,1600)
b('#15394b',13,42,334,279)
for(let i=0;i<68;i++){
let s=i*2.4
b('#ffc55c13',i*5,56,2,240)
o(W,24+i*37%308,56+i*i%236,i%3*.6)
if(f){
let h=K((t-12.5)/(.96+i%11*.12))
at(180+sin(s)*164*E(h*3),172-510*h*(1-h)+(76+i%23)*h*h,i+9*h,f)
b(i%2?O:Yel,-2,-6,4,12);end()
}
}
l(Yel,9,43,62+22*f,76,62-22*f,76,275)
if(u>=5)marble(43,48+22*f-10*sin(PI*f))
b(wood,14,273,330,38)
b(Yel,14,273,330,7)
at(182,256,.25*sin(18*t)*f*(1-f))
p(Yel,'-54 0Q-40 -5 -37 -26Q0 -78 37 -26Q40 -5 54 0')
o(W,0,-46,7);b(J,-55,0,110,8);o(Yel,18*sin(max(0,t-12.5)*28)*exp(-3*max(0,t-12.5)),8,11)
end()
if(f){
at(77,205-163*f,-.09*sin(PI*f))
p(O,'0 5H262L244 76L262 145H0')
b(W,8,13,231,123);for(let i=12;i<230;i+=10)for(let y of [18,129])b(O,i,y,6,1)
let r=G.fold(d[1],15)
let n=min(49,108/r.length)
r.forEach((s,i)=>txt(s,122,75+n*(i+.81-r.length/2),n,217))
end()
}
end();end()
}
function sound(rate,d=clip||data){
let b=new AudioBuffer({sampleRate:rate,length:15*rate,numberOfChannels:1}),x=b.getChannelData(0),s=51
function note(t,n,l,v=0,w=0,g=.23){
let a=0,p=0
for(let i=0;i<rate*l;i++){
let u=i/rate,h=u/l
a+=.41*((s=s*16807%2147483647)/1073741824-1-a)
p+=6.283*n*(1+w*exp(-7*h)+.014*sin(29*u))/rate
x[i+round(t*rate)]+=g*((sin(p)+.36*sin(2.01*p))*(1-v)+a*v*2)*K(u*500)*exp(-4*h)*K(15*(1-h))
}
}
d[0].forEach((k,i)=>{
let t=i*P,n=220*2**([0,4,7,9,12][i]/12),a=t+.48
for(let j=0;j<7;j++)note(t+.028*j+.035,828+j*42,.11,.81,0,.12)
note(t+.4,n,.39,.3)
if(!k)note(a,950,1,.09,-.4)
else if(k==7)for(let j=0;j<6;j++){
note(a+j*.18,163,.16,.84)
if(j<2)note(a+j*.21,590,.48,.13,-.1)
}
else if(k==1){note(a+.24,625,.34,.09,-.44);note(a+.46,439,.51,.14,.62)}
else if(k==2){note(a+.23,146,.29,.71);note(a+.39,832,.71,.02,1.3)}
else if(k==5)note(a+.3,268,.85,.01,3)
else if(k>=13)for(let j=0;j<4;j++)note(a+j*.25,n*2**(([0,4,7,12][j]+k-13)/12),.39,(k-13)*.3,k==15?-.7:0)
else{
note(a+.29,n*[0,2,3,.4,1,1.4,2,1,3,1,1.5,2,3][k],.84,[0,.1,.4,.6,.5,0,.7,0,0,.65,.4,.1,0][k],sin(k*4)*.85)
note(a+.53,n*1.5,.44,.23)
}
note(t+1.54,418,.19,.43)
if(i==4)note(t+1.68,174,.06,.5)
for(let j=0;j<8;j++)note(t+1.91+(i==4?.92:0)+j*.04,640+j*40,.1,.75,0,.1)
})
for(let n of [784,1568,2116,3164])note(12.58,n,2.4,0,0,173/n)
return b
}
window.CONTRAPTION={seconds:15,draw,sound}
let ac,buf,raf,start,t=0,state=0,hand,mic,job=0,movie,file,stage,part
function hush(){
job++
mic?.getTracks().forEach(t=>t.stop());mic=null
}
function stop(){
hush();cancelAnimationFrame(raf);G.close(ac);ac=buf=hand=null;lean=0
}
function paint(){draw(C.getContext('2d'),t,1080,1350,a,true)}
function reset(d=data){
stop();state=t=0;a=d;stage=-1
Y.textContent=bad||'el camino largo para decir hola.'
M.textContent=a==data?'haz uno':'editar'
B.hidden=true;A.disabled=false;A.textContent='suelta';paint()
}
function tick(){
if(document.hidden)return
if(state==2){
if(mic){
let x=new Uint8Array(256)
part.getByteTimeDomainData(x)
let loud=max(...x)-min(...x)>58
if(!loud)part.since=0
else if(now()-(part.since||=now())>.09)return run()
raf=requestAnimationFrame(tick)
}
return
}
let u=(now()-start)*.86
t=state==1?min(H,u):min(15,R+u)
paint()
if(state==1){
let i=floor(t/P)
if(i!=stage){stage=i;Y.textContent=names[a[0][i]]}
if(u>H+.62){
state=2;A.disabled=false;A.textContent='empujar';A.focus({preventScroll:true})
B.hidden=!navigator.mediaDevices?.getUserMedia
B.textContent='soplar · micro'
Y.textContent='¿me ayudas? toca o arrastra hacia abajo.'
return
}
}else if(t==15){
stop();state=4;A.disabled=false;A.textContent='otra vez'
M.textContent=a==data?'ahora tú':'editar';Y.textContent=a[1]
return
}
raf=requestAnimationFrame(tick)
}
function run(){
if(state==1||state==3)return
if(state!=2)reset(a)
bad='';state=state==2?3:1
hush();cancelAnimationFrame(raf);hand=null;lean=0
A.disabled=B.hidden=true;A.textContent='· · ·';Y.textContent=''
try{
ac??=new AudioContext();ac.resume().catch(()=>{})
let s=ac.createBufferSource()
s.buffer=buf??=sound(24000,a);s.playbackRate.value=.86;s.connect(ac.destination)
s.start(0,state==1?0:R,state==1?H:15-R)
}catch{}
start=now();tick()
}
A.onclick=run
C.onpointerdown=e=>{
if(!e.isPrimary||e.button)return
if(state!=2)return run()
C.setPointerCapture(e.pointerId);hand=e
}
C.onpointermove=e=>{
if(hand?.pointerId!=e.pointerId)return
lean=min(.33,max(-.15,(e.clientY-hand.clientY+e.clientX-hand.clientX)/145))
if(lean>.23)run();else paint()
}
C.onpointerup=e=>{
if(hand?.pointerId!=e.pointerId)return
if(Math.hypot(e.clientX-hand.clientX,e.clientY-hand.clientY)<9)return run()
hand=null;lean=0;paint()
}
C.onpointercancel=C.onlostpointercapture=e=>{
if(hand?.pointerId==e.pointerId){hand=null;lean=0;paint()}
}
B.onclick=async()=>{
let j=++job
B.hidden=true;Y.textContent='sopla hacia el micrófono · no se guarda nada'
try{
if(!ac)ac=new AudioContext()
await ac.resume()
if(j!=job)return
let s=await navigator.mediaDevices.getUserMedia({audio:true})
if(j!=job)return s.getTracks().forEach(t=>t.stop())
mic=s;part=ac.createAnalyser();part.fftSize=256
ac.createMediaStreamSource(mic).connect(part)
setTimeout(()=>{if(j==job){hush();Y.textContent='con un toque basta.'}},8000)
tick()
}catch{if(j==job){hush();Y.textContent='con un toque basta.'}}
}
let slots=Array.from({length:5},(_,i)=>{
let s=document.createElement('select')
names.forEach(n=>s.add(new Option((i+1)+' · '+n)))
s.setAttribute('aria-label','piso '+(i+1))
$('section').append(s)
s.onchange=()=>{
let j=slots.findIndex(x=>x!=s&&x.selectedIndex==s.selectedIndex)
if(j>=0)slots[j].selectedIndex=order[i]
fresh()
}
return s
}),order
function fresh(){
order=slots.map(s=>s.selectedIndex);I.textContent='';box.hidden=true
F.textContent='en video';file=null
}
function set(d){slots.forEach((s,i)=>s.selectedIndex=d[i]);fresh()}
function mix(){
let d=order.slice()
for(let i=4;i;i--){
let j=floor(Math.random()*i)
;[d[i],d[j]]=[d[j],d[i]]
}
set(d)
}
set(data[0])
let reply=false
M.onclick=()=>{
if(!reply&&state==4&&a==data)mix()
reply=true
if(state!=4)reset()
D.showModal()
}
G.fit(D)
$('#back').onclick=()=>D.close()
$('#mix').onclick=mix
N.oninput=fresh
function draft(){
let d=[order,N.value.trim().replace(/\s+/g,' ')]
if(ok(d))return d
I.textContent='unas palabras · hasta 40 letras o menos si el enlace queda muy largo'
}
$('form').onsubmit=e=>{
e.preventDefault()
let d=draft()
if(d)G.send(location.origin+'/es/contraption/you/#'+G.write(d),{info:I,box})
}
$('#try').onclick=()=>{let d=draft();if(d){D.close();a=d;run()}}
let opt={width:1080,height:1350,fps:30}
let ready=import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
D.oncancel=e=>{if(clip)e.preventDefault()}
F.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let b=document.createElement('a')
b.href=URL.createObjectURL(file);b.download=file.name;b.click()
setTimeout(()=>URL.revokeObjectURL(b.href),30000);return
}
if(!movie){
I.textContent='un momento…'
await ready
if(!D.open||clip||I.textContent!='un momento…')return
if(!movie)return I.textContent='prueba con el enlace'
I.textContent=''
}
clip=draft()
if(!clip)return
D.inert=true
try{
let m=await movie({...opt,seconds:15,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=round(100*p)+'%'})
file=new File([m.blob],'contraption.mp4',{type:'video/mp4'});F.textContent='enviar o guardar'
}catch{F.textContent='reintentar'}
finally{D.inert=false;clip=null}
}
G.nap(()=>{hand=null;hush();cancelAnimationFrame(raf);ac?.suspend().catch(()=>{})},g=>{
if(state==2){lean=0;Y.textContent='con un toque basta.';paint()}
if(state==1||state==3){start+=g;ac?.resume().catch(()=>{});tick()}
})
window.onhashchange=()=>location.reload()
reset()
})()
