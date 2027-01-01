/* An old brass elevator in a building somebody has filled. Every floor is a memory they picked, a kitchen, a bus stop, a lake, with a line of its own, and at the top there are two chairs on a roof. Whoever gets it presses the buttons and the doors open, and they can add a floor and send it back up, eight at the most. The floors are in the link and nowhere else: pointcast.xyz/elevator/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),S=$('section'),P=$('select'),T=$('textarea'),V=$('#film'),I=$('dialog div'),B=$('dialog>input'),Y=$('p'),H=$('#hold'),A=$('#add'),
{round,sin,cos,min,max,PI,floor}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
list=s=>s.split('|'),places=list('objetos perdidos|playa bajo techo|1974|salón de baile|el clima|contabilidad|calcetines sin par|perro pequeño|copias en la selva|lavado de planetas|parada de ballenas|una vela más|clase de flamencos|campamento submarino|jardín exprés|piano a la luz de la luna'),guests=list('un hombre con un pastel|una tuba y quien la toca|un ganso')
let v=[2,'ahí abajo hay todo un pueblo. y yo igual elegiría la silla junto a la tuya.',[5,'el día que nos dejaron a cargo de las llaves.'],[8,'el día que imprimimos todo internet.'],[7,'el día que llevaste a alguien al trabajo.']],clip
let c,k='#20192c',w='#fff1c7',g='#ffbf58',r='#eb5841',m='#389894',
b=(f,...a)=>{c.fillStyle=f;c.fillRect(...a)},
o=(f,x,y,d,h=d,a=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,d,h,a,0,7);c.fill()},
p=(f,s,n)=>{let a=new Path2D('M'+s);if(n){c.strokeStyle=f;c.lineWidth=n;c.stroke(a)}else{c.fillStyle=f;c.fill(a)}},
at=(x,y,a=0)=>{c.save();c.translate(x,y);c.rotate(a)},pop=()=>c.restore(),
grad=(...a)=>{let l=c.createLinearGradient(0,0,0,240);a.forEach((f,i)=>l.addColorStop(i/(a.length-1),f));return l},
txt=(s,y,n,f=w,d=300,x=180)=>{c.fillStyle=f;c.font='500 '+n+'px Jost,system-ui';c.textAlign='center';c.direction=G.way(s+'');c.fillText(s,x,y,d)}
function room(i,t){
let a=sin(t*3),u=cos(t*3),h=[g,r,m,w],j=0
b(grad('#244066','#ed9490',g),0,0,200,240)
b('#853848',0,175,200,65)
for(let x=0;x<210;x+=20)b('#ffdd9933',x,0,3,240)
function cake(x,y){
b(w,x-30,y,60,20);b(r,x-30,y+10,60,4)
for(let l of [-18,0,18]){b(m,x+l,y-11,3,11);o(g,x+l+1+a,y-14,2,4)}
}
function bird(x,y,f){
at(x,y)
p(f,'0 0Q-6 -29 30 -37Q44 -44 24 -64',9)
o(f,0,0,31,16);o(f,24,-64,14,9);o(k,28,-66,2)
p(g,'35 -67L64 -61L35 -60');pop()
}
function leaves(){
for(let j=0;j<90;j++)o(j%2?'#126352':m,100+98*sin(j),110+112*cos(j*7),12,40,j+.1*a)
}
if(!i){
for(;j<20;j++){
at(j%4*50+24,47+46*floor(j/4))
b(k,-25,0,51,6)
if(j%3){
b(k,-8,-30,16,12);b(h[j%4],-17,-25,35,25);b(k,-11,-25,3,25)
}else{o(k,0,-8,21,5);o(k,0,-14,13,13)}
pop()
}
at(100,10,.17*a);p(w,'0 0V119q0 18 12 3',4);p(r,'-49 76Q0 -20 49 76Q23 61 0 76Q-21 61 -49 76');pop()
}
if(i==1){
b('#2ba8b8',0,123,200,86);o(g,112,106,16)
for(;j<12;j++)b(w,j*53%180+5*a,128+j*4,19,1)
b('#f4c384',0,164,200,80)
b(k,0,0,200,28);b(k,139,0,6,164)
p(k,'61 208V94',4);p(r,'6 109Q59 25 119 109');p(w,'40 109Q62 52 80 109')
o(r,136+a*24,200,14,8)
for(let x of [126,146])o(k,x+a*24,191,3)
}
if(i==2){
for(;j<72;j++){let x=j%9*24,y=floor(j/9)*21;o(g,x,y,10);o(r,x,y,6)}
b('#718044',0,130,200,85);b(k,0,126,200,7)
b(w,14,48,69,168);b(k,14,108,69,3);b(r,69,79,6,25)
o(k,145,53,26);o(w,145,53,23)
at(145,53,t);b(k,0,-19,2,21);pop()
o(r,137,113,22,15);p(r,'113 113L94 95H111L125 108');b(k,127,91,21,8)
}
if(i==3){
for(;j<38;j++)o('#ffec9955',100+95*sin(j+t),100+75*sin(j*8),6)
b(k,99,0,2,32);o(w,100,45,23)
for(;j<100;j++)o(g,100+21*sin(j)*cos(j*7+t),45+20*cos(j),2)
at(100+14*a,187,.1*u)
p(k,'-28 0L-20 -81H0L8 3L-11 -29');o(k,-11,-88,12)
p(r,'-16 0L9 -78H23Q14 -37 63 0');o(w,14,-87,11)
p(w,'-22 -66L19 -57L40 -86',5);pop()
}
if(i==4){
b(grad(k,'#7498a3'),0,0,200,240)
for(;j<120;j++){b(w,j*47%200,(j*23+194*t)%254-15,1,11);o(k,j*83%200,j%43,27)}
if(sin(t*4)>.6)p(g,'98 42L61 131H99L79 195L142 104H99L128 42')
}
if(i==5){
b(m,0,0,200,178)
for(;j<42;j++)b(k,j%6*36,17+floor(j/6)*23,27,21)
bird(87,126+4*a,w)
b('#612f37',5,145,190,69);b(g,4,142,192,7)
b(w,115,120,47,22);b(k,142,102,7,20)
txt('CONTABILIDAD',181,16,g,150,100)
}
if(i==6){
b('#266168',0,0,200,240)
for(;j<16;j++){
at(25+j%4*48,8+floor(j/4)*58,.14*a+.12*sin(j))
b(k,-42,0,90,2);p(h[j%4],'-7 0H10V43H-21Q-26 30 -7 28');b(k,-7,6,17,4);pop()
}
}
if(i==7){
for(;j<12;j++){
let l=100*.81**j
b(j%2?k:'#bc6250',100-l,114-l,2*l,2.2*l);b(w,100-l/4,116-l,l/2,l/14)
}
o(g,98,142,10,6);o(g,106,137,6);o(k,109,136,1)
p(g,'89 142l-6 '+(-7+a*6)+'M94 145v6M104 145v6',3)
}
if(i==8){
leaves()
b(k,51,124,98,77);b(w,55,144,90,46);b(w,39,111,113,24)
b(m,55,116,46,10);o(r,129,121,5)
b(w,132,137,31+20*a,4)
at(44,110,-.46);b(k,0,-8,115,9);pop()
}
if(i==9){
b(k,0,0,200,240)
for(;j<4;j++){
at(51+98*(j%2),58+113*floor(j/2))
b(m,-46,-54,92,110);b(w,-36,-43,37,7);o(r,30,-40,5)
o(w,0,7,40);o(k,0,7,35)
at(0,7,t+j);o(h[j],0,0,20);o('#ffde8588',0,0,33,6);pop();pop()
}
}
if(i==10){
b(k,0,184,200,56);b(g,0,209,200,2)
b(k,155,68,5,116);o(r,157,61,23);txt('BUS',66,15,w,40,157)
at(56,134+5*a)
o('#275475',0,0,73,41);o(k,39,-6,4);p(w,'27 18Q54 20 69 8M0 -40Q2 -83 17 -75M0 -40Q-5 -72 -23 -62',3)
pop()
}
if(i==11){
for(;j<9;j++)cake(100+9*sin(j*.46+t),212-j*21)
}
if(i==12){
b('#93405c',0,125,200,6)
for(let x of [38,126]){
p(k,x+' 120v88h14',3)
at(x,120,-.26*a)
bird(0,0,'#ffa594')
p(k,'4 5L43 20L66 -16',3);pop()
}
}
if(i==13){
b(grad(m,'#174462',k),0,0,200,240)
for(;j<26;j++)o('#bcffff66',j*31%200,240-(j*77+t*32)%245,3)
p(r,'14 196L71 92L161 108L199 196')
p(g,'14 196L71 92L113 196');p(k,'51 196L71 123L90 196')
o(g,143,72,23,11);p(g,'165 72L186 59V84');o(k,130,70,3)
}
if(i==14){
leaves()
b(k,0,186,200,11)
for(;j<4;j++){
at(205-(t*80+110*j)%440,173)
b(r,0,-49,106,48);b(g,6,-43,93,21)
for(let x of [15,41,70]){b(k,x,-43,6,21);o(k,x,3,10)}
pop()
}
}
if(i==15){
o(w,129,69+4*a,44);o('#684367',148,57+4*a,43)
p(k,'33 133L162 67L125 139H164V163H34Z')
for(let x of [43,146])b(k,x,156,7,48)
for(;j<26;j++)b(w,37+j*4,144,3,10+2*sin(t*8+j))
}
if(i==16){
b(grad('#101734','#433965','#ff9766',k),0,0,200,240)
for(;j<99;j++)o(w,j*73%203,j*j%101,.6+.3*sin(t+j))
o(w,144,44,14)
for(;j<161;j++){
let x=j*73%224-20,y=88+(j-99)*1.2+18*sin(j*9)
b(j<122?'#65506e':k,x,y,22,85)
for(let l=0;l<12;l++)if(sin(j*l)>0)b(l%3?g:w,x+3+l%3*6,y+5+8*floor(l/3),3,4)
}
b('#714455',0,176,200,64);b(k,0,162,200,6)
for(let x of [64,135]){
at(x,192,x>90?.1:-.1)
p(w,'-24 -42L20 25M24 -42L-20 25M-22 -42H23',3)
b(x>90?m:r,-22,-40,44,22);b(g,-24,-6,48,6);pop()
}
}
}
let from=0,to=0,start=0,ride=0
function draw(ctx,t,W,H,live=false){
c=ctx
let [who,last,...fs]=live?v:clip||v
let spare=((live?to:floor(t/3.3)+1)*5)%16
while(fs.some(q=>q[0]==spare))spare=(spare+1)%16
if(!live&&fs.length>3)fs=[fs[0],fs[1],fs.at(-1)]
let roof=fs.length+1,span=9.9/fs.length,j=min(fs.length,floor(t/span)),n=live?to:j+1,l=live?from:j,
a=live?t-start:t-j*span,end=n==roof,u=a,
stop=live?end?3.9:1.65:end?1.87:l?1:.22,
move=E((u-(l?.39:0))/(stop-(l?.39:0))),open=n?E((u-stop-.5)/.58):0,close=l?1-E(u/.45):0,
d=open+close+((l||live&&n)?.14*sin(move*PI):0),z=min(W/360,H/450),
h=i=>i==roof?16:fs[i-1]?.[0],f=h(n),gold='#d69852',jolt=u-stop,
x=K(jolt*18)*sin(jolt*18)*6*Math.exp(-6*max(0,jolt))
at(W/2,H/2);c.scale(z,z);c.translate(-180,-225)
b('#321823',-600,-500,1500,1500)
for(let i=0;i<360;i+=8)b(i%24?'#713326':'#9e5832',i,0,6,450)
b(k,0,350,360,100)
for(let i=0;i<14;i++)p('#713835',i*23+' 350l'+(i-7)*16+' 110',2)
for(let i of [39,46,309,316]){b(grad(gold,w,gold,'#8b4935',gold),i,0,6,353);b(w,i,0,1,350)}
b(gold,46,58,267,300);b(k,53,62,254,290)
at(60,64);c.scale(1.2,1.2)
c.beginPath();c.rect(0,0,200,240);c.clip()
b(k,0,0,200,240)
if(n){
if(!l&&!live||move==1||!move){
at(0,x);room(!l||move?f:h(l),t);pop()
}else{
let y=(n>l?1:-1)*move*480
for(let i of [0,1,2]){at(0,y-(n>l?1:-1)*240*i);c.beginPath();c.rect(0,0,200,240);c.clip();room(i==1||!i&&!l?spare:h(i?n:l),t);pop()}
}
}
c.translate(0,x)
for(let j of [-1,1]){
at(100+j*100,0);c.scale(-j,1)
let e=99*(1-d)
b(grad('#87412f','#341c26','#753320'),0,0,e,240)
for(let i=0;i<5;i++){
let x=e*i/5
for(let y=-60;y<240;y+=60)for(let a of [-1,1]){
let s=x+' '+(y+30-30*a)+'l'+e/5+' '+60*a
p(k,s,5);p(gold,s,2)
if(a>0&&e>8){o(k,x+e/10,y+30,2.6);o(g,x+e/10,y+30,1.6)}
}
}
b(k,e-3,0,6,240);b(g,e,0,2,240)
pop()
}
pop()
let light=close+(n?E((u-stop-.29)/.59):0)
at(180,352);c.scale(light+.001,1)
p(end?'#ffdda366':'#ffc35555','-116 0H116L228 100H-220');pop()
b(gold,52,351,256,4)
at(0,0);c.beginPath();c.rect(0,0,360,58);c.clip()
o(k,180,57,72,54);o(gold,180,56,66,50);o(k,180,56,63,47)
pop();b(gold,102,56,156,4)
for(let i=0;i<=roof;i++){
at(180,57,(i/roof-.5)*2.76)
txt(i==roof?'✦':i||'G',-33,12,g,22,0);pop()
}
at(180,57,((l+(n-l)*move)/roof-.5)*2.76+x*.015)
p(r,'-4 6L0 -32L4 6');o(w,0,0,4);pop()
let pass=live?ride:j==0?1:j==1?2:0
if(pass==1||pass==2){
let q=pass==1?E((u-stop-.95)/.75):1-E((u-stop-.94)/.76)
at(132-q*103,307+35*q+4*sin(q*17))
c.globalAlpha=K(q*4)
c.scale(.66+.34*q,.66+.34*q)
o('#24112877',0,0,44,7)
if(who==2){
p(g,'-9 0V-29M8 0V-28',4)
o(w,0,-41,33,20);p(w,'11 -38Q-3 -55 17 -95',14)
o(w,17,-94,15,12);p(g,'27 -99L52 -107L30 -90');o(k,20,-100,3)
}else{
b(k,-17,-121,39,121);o(g,0,-131,18);b(k,-18,-151,27,15);o(k,10,-138,3)
p(w,'-6 -113H10L5 -81');p(g,'2 -75L12 -51H46',8)
if(who){
p(g,'-19 -85C-46 -4 51 -14 26 -90L20 -130',14)
p(g,'8 -70L7 -138L51 -145L34 -76');o(k,29,-142,23,6,-.17)
}else{
b(w,12,-92,55,35);b(r,12,-83,55,6);b(g,38,-109,4,18);o(r,40,-112,4,6)
}
}
pop()
}
let s=n?end?last:fs[n-1][1]:'¿subes?'
if(!n||open>.7&&(!end||!live||u>5.75)){
let q=G.fold(s,28,4)
b('#211625bc',18,401-10*q.length,324,20*q.length+1)
q.forEach((s,i)=>txt(s,408+20*(i-(q.length-1)/2),19))
}
pop()
}
function sound(rate,full=false){
let b=new AudioBuffer({sampleRate:rate,length:rate*(full?32:15)}),x=b.getChannelData(0),s=77
function hit(t,n,d,v,k){
let f=1382*2**(n/12)
for(let i=0;i<rate*d;i++){
let u=i/rate,p=u*f,y=sin(p+.24*sin(p*2)+.08*sin(31*u))
x[round(rate*t)+i]+=v*K(u*180)*K((d-u)*12)*Math.exp(-(k?4:2)*u)*(k==2?(s=s*16807%2147483647)/1073741824-1:k?y+.23*sin(p*3):y+.4*sin(p*2.006)+.21*sin(p*4.02))
}
}
for(let i=0;i<(full?16:6);i++){
let t=2*i,n=[3,0,5,10,5,3,8,10,7,0,5,10,3,0,5,10][i],l=[1,2,4,6,8,9,13,14].includes(i),a=[l?3:4,7,l?10:i%4==3?10:11,14]
for(let j=0;j<8;j++){
let u=t+j*.25+j%2*.025
hit(u,0,.09,j%2?.035:.016,2)
if(j==0||j==4)hit(u,n-(j?17:24),.82,.21,1)
if([0,3,6].includes(j))for(let m of a)hit(u,n+m-12,.44,.052,1)
let z=parseInt(['b-eg-b7-','--a7-3-5','7-a-f-ca','-7-5-4--','3-7a-c-a','7--4-0--','-be-g-b7','a--7-4-2','7-a-e-f-','g--fa--7','-c-a7-35','4---7-a-','b--e-b-7','-a-7-5-3','57-ac--a','7--4--2-'][i][j],20)
if(z>=0)hit(u+.018,n+z,.9,.146)
}
}
for(let j=0;j<x.length;j++){
x[j]+=.15*(x[j-round(rate*.27)]||0)
x[j]*=full?K((32-j/rate)*30):K((11.74-j/rate)*1.7)
}
return b
}
window.ELEVATOR={seconds:15,draw,sound}
let gain,pending,raf,ac,tape,muted,file,movie,busy,adding
function hush(){G.close(ac);ac=null}
function play(){
if(muted||!to||to==v.length-1&&now()-start>4||ac||D.open||document.hidden)return
try{
ac=new AudioContext();ac.resume().catch(()=>{})
let s=ac.createBufferSource()
s.buffer=tape??=sound(22050,true);s.loop=true;let g=gain=ac.createGain();s.connect(g);g.connect(ac.destination);s.start()
if(to==roof)g.gain.linearRampToValueAtTime(0,ac.currentTime+4-now()+start)
}catch{hush()}
}
$('#mute').onclick=e=>{
muted=!muted;e.target.textContent=muted?'sin sonido':'con sonido'
muted?hush():play()
}
function ok(s,n){return typeof s=='string'&&s.trim()&&G.letters(s).length<=n}
function valid(a){
return Array.isArray(a)&&a.length>=3&&a.length<=10&&Number.isInteger(a[0])&&guests[a[0]]&&ok(a[1],100)&&a.slice(2).every(b=>Array.isArray(b)&&b.length==2&&Number.isInteger(b[0])&&places[b[0]]&&ok(b[1],60))&&G.write(a).length<=1000
}
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read()
if(!valid(a))throw 0
v=a
}catch{Y.textContent="falta parte del enlace. igual hay regalo."}
let roof=v.length-1,nav=$('nav')
function paint(){
cancelAnimationFrame(raf)
if(D.open||document.hidden)return
let t=now()
if(calm.matches&&to)start=t-10
let u=t-start,end=to==roof
if(end&&u>4&&ac)hush()
if(to&&!Y.textContent&&u>(end?5.75:2.65)){
let room=end?'dos sillas en la azotea, con el pueblo abajo':places[v[to+1][0]]
C.setAttribute('aria-label',room);Y.className='arrived';$('#read').hidden=false
Y.textContent=room+'. '+(end?v[1]:v[to+1][1])
}
draw(C.getContext('2d'),calm.matches?start+10:t,936,1170,true)
if(pending&&u>(end?8:4.4)){
let b=pending;pending=null;b.style.outline='';b.click()
}else if(to&&!calm.matches)raf=requestAnimationFrame(paint)
}
for(let i=1;i<=roof;i++){
let b=document.createElement('button'),end=i==roof
b.textContent=end?'✦':i
b.setAttribute('aria-label',end?'azotea':'piso '+i)
nav.append(b)
b.onclick=()=>{
if(to&&!calm.matches&&now()-start<(to==roof?8:4.4)){if(pending)pending.style.outline=''
pending=i==to||pending==b?null:b
if(pending)pending.style.outline='2px dotted #fff1c7'
return}
if(to==i)return paint()
if(to==roof)hush()
if(end&&ac)gain.gain.setTargetAtTime(0,ac.currentTime+3,.2)
from=to;to=i;start=now()
ride=ride?min(3,ride+1):+!end
C.setAttribute('aria-label','subir o bajar')
for(let e of nav.children)e.setAttribute('aria-pressed',e==b)
$('#read').hidden=true;Y.textContent=''
if(calm.matches)start-=10
play();paint()
}
}
C.setAttribute('aria-label','¿subes?')
$('#read').onclick=()=>G.bigger(to==roof?v[1]:v[to+1][1])
calm.onchange=()=>{if(calm.matches&&pending){pending.style.outline='';pending=null}paint()}
H.hidden=v.length==10
paint()
G.nap(()=>{hush();cancelAnimationFrame(raf)},g=>{start+=g;play();paint()})
onhashchange=()=>location.reload()
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
guests.forEach(x=>P.add(new Option(x)))
function fresh(){
file=null;B.hidden=true;I.textContent='';V.textContent='en video'
A.hidden=adding||S.children.length>=6
}
function row([i,s]){
let d=document.createElement('div'),l=document.createElement('select'),x=document.createElement('input'),b=document.createElement('button')
places.forEach(y=>l.add(new Option(y)))
l.selectedIndex=i;l.setAttribute('aria-label','lugar')
x.setAttribute('aria-label','línea para este piso · 60 letras');x.value=s;x.dir='auto';x.placeholder='línea · 60 letras';b.textContent='×'
b.setAttribute('aria-label','quitar piso');b.hidden=adding;b.onclick=()=>{d.remove();fresh()}
l.onchange=()=>{
let q=document.createElement('canvas')
q.width=200;q.height=240;q.style.width='100px'
c=q.getContext('2d');room(l.selectedIndex,1)
d.replaceChildren(l,b,q,x);fresh()
}
d.append(l,b,x);S.append(d);fresh()
}
let drafts={}
function edit(a){
hush()
if(adding!==a){
drafts[adding]=[...S.children]
adding=a;S.replaceChildren(...(drafts[a]||[]))
P.parentNode.hidden=T.parentNode.hidden=a
if(!drafts[a]){
if(a)row([0,''])
else{P.selectedIndex=v[0];T.value=v[1];v.slice(2).forEach(row)}
}
fresh()
}
D.showModal();D.scrollTop=0
}
A.onclick=()=>row([0,''])
H.onclick=()=>edit(true)
$('#make').onclick=()=>edit(false)
$('#back').onclick=()=>D.close()
D.oninput=fresh
D.onclose=()=>{play();paint()}
D.oncancel=e=>{if(busy)e.preventDefault()}
G.fit(D)
function draft(){
let a=adding?v.slice():[P.selectedIndex,T.value.trim()]
for(let e of S.children)a.push([e.firstChild.selectedIndex,e.lastChild.value.trim()])
if(valid(a))return a
let x=[...S.querySelectorAll('input')].find(e=>!ok(e.value.trim(),60))
if(!adding&&!ok(T.value.trim(),100))x??=T
I.textContent=x?x==T?'una línea para la azotea, hasta 100 letras':'aquí va una línea de hasta 60 letras':a.length<3?'primero añade un piso':'un poco más corto para que quepa en el enlace, por favor.'
x?.focus()
}
$('#send').onclick=()=>{
let a=draft()
if(a)G.send(location.origin+'/es/elevator/you/#'+G.write(a),{info:I,box:B})
}
V.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!movie)return I.textContent='prueba con el enlace.'
clip=draft()
if(!clip)return
busy=D.inert=true
try{
let r=await movie({...opt,seconds:15,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>V.textContent=round(p*100)+'%'})
file=new File([r.blob],'elevator.mp4',{type:'video/mp4'});V.textContent='enviar el video'
}catch{fresh();I.textContent='el enlace sigue funcionando.'}
finally{busy=D.inert=false;clip=null}
}
})()
