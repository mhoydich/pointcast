/* A band by text message: a garage at night, five places on the rug, and everybody in the chat adds one part. Drums, bass, piano, glockenspiel and one other thing, two bars each, by tapping along or in a small grid. Nobody can play a wrong note. The first time a part comes in, the whole band looks round and nods. Five parts and five names are a few hundred characters in the link: pointcast.xyz/jam/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),[S,O]=document.querySelectorAll('select'),N=$('input'),P=$('#play'),R=$('#rec'),Y=$('#cue'),F=$('#film'),info=$('#status'),box=$('#link'),calm=matchMedia('(prefers-reduced-motion:reduce)'),
{sin,cos,exp,PI,min,max,round}=Math,K=x=>min(1,max(0,x)),list=s=>s.split('|'),parts=list('batería|bajo|piano|metalófono|la otra cosa'),where=[[72,95],[270,95],[54,204],[180,204],[306,204]]
for(let [e,s] of [[S,'baile lento|lavando platos|domingo|autobús nocturno|jornada deportiva|el final de la película'],[O,'cencerro|tetera|puerta|perro|engrapadora']])for(let l of list(s))e.add(new Option(l))
let names=[],a=[],m=1,o=3,i,row,bar=0,ac,z,h,next,rec,join,end,run,awake=false,raf,busy,file,movie,bank={},vol=[],pads=[],flash=[],finish
try{
let data=G.read(),[j,k,n,b]=data
if(data.length!=4||![j,k].every((x,l)=>Number.isInteger(x)&&x>=0&&x<6-l)||!Array.isArray(n)||!Array.isArray(b)||n.length>5||n.length<b.length||!n.every(s=>typeof s=='string'&&s.trim()&&G.letters(s).length<=12)||!b.every((s,l)=>typeof s=='string'&&(l==0?/^[0-7]{16}$/:l==4?/^[01]{16}$/:/^[0-9a-v]{16}$/).test(s)&&s.replaceAll('0','')))throw 0
m=j;o=k;names=n;a=b
}catch{
if(location.hash||location.pathname.includes('/you/')){
Y.textContent="falta parte del enlace. igual hay regalo."
names=['juniper','kit'];a=['5040604050406040','1000200040002000']
}}
const title=()=>(names[0]||'Jo')+' & '+(names[1]||'Kit')+' y su escalera',beat=()=>30/[76,108,92,120,134,84][m],step=q=>q+(q&1)*[.14,.09,.19,.04,.06,.12][m],
buf=(r,t)=>new AudioBuffer({sampleRate:r,length:round(r*t),numberOfChannels:1})
function tone(j,k){
let id=[m,o,j,k]
if(bank[id])return bank[id]
let b=buf(24000,j==3?1.1:.68),d=b.getChannelData(0),s=97,v=0,f=[147,131,165,139,175,156][m]*2**([0,2,4,7,9][k]/12),w=.2+m*.09
for(let l=0;l<d.length;l++){
let t=l/24000,r=(s=s*16807%2147483647)/1073741824-1,x=6.283*t,p=x*f,y,g=u=>exp(-u*t)
v+=w*(r-v)
if(j<0)y=sin(x*980)*g(48)
if(!j)y=k==0?(sin(76*x+8*(1-g(70)))+.3*sin(152*x)+.2*v*g(60))*g(12):k==1?(1.2*v+.52*sin(188*x)*g(9)+.28*r)*g(17):(r-v)*.54*g(28+m)
if(j==1)y=(.69*sin(p)+.55*sin(p*2.002)+w*sin(3*p)*g(8)+v*g(90))*g(5+w*3)
if(j==2)y=(sin(2*p+w*sin(p*4)*g(9))+.24*sin(2.011*p))*g(4+3*w)*.56
if(j==3)y=(sin(4*p)+.38*sin(10.8*p)*g(10)+w*sin(4.016*p))*g(5)*.48
if(j==4){
p=x*174+13*sin(19*t)
y=[(sin(x*553)+sin(x*839))*.5*g(16),(sin(x*1060+7*sin(t*32))+.36*v)*sin(8*t)*g(7),sin(p+2*sin(p*1.01))*g(7),Math.tanh(3*sin(p)+sin(p*3)+v)*sin(min(PI,16*t))*g(5),r*(g(78)+.65*exp(-90*Math.abs(t-.067)))][o]
}
d[l]=y*.34*K(t*850)*K((d.length-l)/900)
}
return bank[id]=b
}
function notes(q,b,n,fn){
if(q<0){if(!(q%2))fn(-1,0);return}
b.forEach((s,j)=>{
let x=n&&q==n?1:n&&(q<j*gap(n)||q>=n-2)||!n&&j==i&&q<join?0:parseInt(s[q%16],32)
for(let k=0;k<5;k++)if(x>>k&1)fn(j,k)
})
}
const score=()=>i<5&&row.some(Boolean)?[...a,row.map(x=>x.toString(32)).join('')]:a,
bars=()=>max(26,round(9.6/beat())),gap=n=>n<34?2:4
const take=()=>score().length?score():['5060506050605060','1000200040002000','1040080204008020','0010008000400020','0000000100001100']
function sound(r){
let b=buf(r,12),d=b.getChannelData(0),n=bars()
for(let q=0;q<=n;q++)notes(q,take(),n,(j,k)=>{
let x=tone(j,k).getChannelData(0),l=round(r*(.8+step(q)*min(.37,beat())))
for(let t=0;t<x.length*r/24000;t++)d[l+t]+=x[t*24000/r|0]
})
for(let l=0;l<d.length;l++)d[l]=Math.tanh(d[l])
return b
}
function draw(c,t,w,h,live=false){
let n=live?end:bars(),b=live?score():take(),u=live?t:(t-.8)/min(.37,beat()),q=Math.floor(u),still=live&&calm.matches,l=live?+awake:K(t*3),s=min(w/360,h/270),
D='#231e34',A='#ffedbb',R='#e65339',Y='#ffb536',T='#56b9ab'
if(step(q)>u)q--
function box(f,...p){c.fillStyle=f;c.fillRect(...p)}
function d(f,x,y,r,v=r){c.beginPath();c.ellipse(x,y,r,v,0,0,7);c.fillStyle=f;c.fill()}
function line(f,k,...p){
c.strokeStyle=f;c.lineWidth=k;c.beginPath()
while(p.length)c.lineTo(p.shift(),p.shift())
c.stroke()
}
function txt(a,x,y,r,w){
c.direction=G.way(a);c.font='bold '+r+'px Jost,system-ui';c.fillStyle=A;c.textAlign='center';c.fillText(a,x,y,w)
}
c.save();box('#14162b',0,0,w,h)
c.translate(w/2,h/2);c.scale(s,s);c.translate(-180,-135)
c.lineCap='round'
box('#4d3744',0,0,360,270)
for(let j=0;j<270;j+=12)box('#281f3155',0,j,360,2)
box('#1c2446',94,0,172,121)
for(let j=0;j<44;j++)d(A,98+j*37%165,j*j%98,.65)
d(A,202,39,14);d('#1c2446',196,35,13)
for(let x=94;x<265;x+=16){
let y=68+13*sin(x)
box(D,x,y,17,61);box(Y,x+4,y+6,4,6)
}
box('#281e34',88,0,6,121);box('#281e34',266,0,6,121)
for(let j=0;j<3;j++)box('#60546a',88,j*5,184,4)
box('#744236',0,120,360,150)
for(let j=0;j<11;j++)line('#3a2537',1,42+j*27,120,j*49-64,270)
for(let x of [15,41])line('#bc7653',5,x+13,18,x,119)
for(let j=0;j<6;j++)line('#b5724b',4,27-j*2,24+j*17,51-j*2,24+j*17)
for(let x of [9,300,316]){
let y=x%7*5+74
box('#bd7648',x,y,41,38);box('#efad69',x,y,41,6);box(A,x+11,y+11,21,9)
}
line(D,5,318,60,318,115)
let glow=c.createRadialGradient(318,65,4,318,65,93)
glow.addColorStop(0,'#ffb644ab');glow.addColorStop(1,'#f7771600')
d(glow,318,65,93);d(A,318,68,7)
c.fillStyle=Y;c.fill(new Path2D('M296 65L305 39H332L342 65'))
line(R,2,298,64,340,64)
d('#412538',180,188,180,78);d('#a83e40',180,185,179,77)
for(let j=0;j<76;j++)d('#ec9557',180+171*sin(j*.083),185+70*cos(j*.083),2)
d('#723045',180,185,157,60)
for(let j=0;j<6;j++)line('#d2645166',2,43+j*47,185,62+j*47,163,81+j*47,185,62+j*47,207,43+j*47,185)
box(D,145,87,70,47);box('#594354',149,97,62,33)
for(let x=151;x<211;x+=4)box('#392537',x,97,1,33)
for(let x=151;x<211;x+=9)d(Y,x,92,2)
for(let j=0;j<=14;j++){
let x=5+j*25,y=6+18*sin(j*PI/14)
if(j)line(D,2,x-25,6+18*sin((j-1)*PI/14),x,y)
c.shadowColor=Y;c.shadowBlur=16*s*l
d(l?A:D,x,y+3,3,5);c.shadowBlur=0
}
where.forEach(([x,y],j)=>{
let g=j*gap(n),show=n?j<b.length&&u>=g:j<i||j==i&&(rec||row.some(Boolean)||flash.length&&ac&&ac.currentTime-flash[0]<.55),f=[Y,T,'#fa8d65','#bba5f2','#df9864'][j]
c.save();c.translate(x,y)
d('#240e285e',0,31,52,10)
if(!show){
if(!n?j==i:j<b.length&&j==b.filter((_,r)=>u>=r*gap(n)).length){
let v=c.createLinearGradient(0,-y,0,37)
v.addColorStop(0,'#ffda7000');v.addColorStop(1,'#ffe26455')
c.fillStyle=v;c.fill(new Path2D('M-9 '+-y+'H9L51 31H-51'))
d('#ffdf9455',0,31,51,10);txt(parts[j],0,33,13,88)
}
c.restore();return
}
let guest=n?b.length-1:min(i,4),v=u-(n?gap(n)*guest:join),look=still||j==guest||!n&&b.length<=i?0:K(v*1.3)*K(6-v),
nod=sin(PI*K((v-2)/2))*look,dir=x<(where[guest][0])?1:-1,
bow=still||!n?0:sin(PI*K((u-n-.5)/3)),hit=0,k=0,mask=0
for(let r=q-16;r<=q;r++)notes(r,b,n,(a,p)=>{
if(a==j){if(r==q)mask|=1<<p;k=p;hit=K(1-(u-step(r))*1.5)}
})
if(live&&!run)hit=0
if(live&&j==i&&flash.length&&ac){
let r=K(1-(ac.currentTime-flash[0])*6)
if(r>hit){hit=r;k=flash[1];mask=1<<k}
}
let dog=j==4&&o==3,lift=0
if(!still&&(!live||run))notes(q+1,b,n,a=>{if(a==j)lift=sin(PI*K(2.4*(step(q+1)-u)))})
d(f,0,0,25,30)
line(j%2?R:T,8,-17,-10,17,-10)
line(j%2?R:T,7,-12,-9,-21,5)
c.save();c.translate(0,-32+nod*8+bow*19+(still?0:2*cos(PI*u)));c.rotate(.25*dir*look+.45*bow)
for(let r of [-1,1]){
if(j==2||j==3)line(f,13,r*15,-9,r*22,j==2?-23:-33)
else d(j==1||dog?D:f,r*21,dog?0:-13,10,dog?21:10)
}
d(f,0,0,25,22)
if(!j){d(R,-3,-18,17,7);line(R,4,1,-16,23,-16)}
if(j==1)for(let x of [-10,10])d(D,x,-4,11,14)
if(j==2)for(let x of [-1,1])line(D,1,x*16,6,x*30,4)
c.translate(dir*12*look,4*nod+bow*9);c.scale(1-.18*look,1)
for(let x of [-10,10]){
d(A,x,-3,8,9);d(D,x+4*dir*look,-3,3,nod>.8?1:5)
if(nod<.8)d('white',x+1+4*dir*look,-5,1)
}
d(A,0,7,11,7);d(j==1?Y:D,0,6,5,3+dog*hit*9)
if(dog&&hit)d(R,0,9,4,hit*6)

c.restore()
function paw(x,y,r=1){
line(f,10,19*r,-6,x,y);d(A,x,y,6)
}
if(!j){
for(let r of [-1,1]){
let h=mask&(r<0?2:5)?hit:0
box('#a43835',r*32-15,10,30,19);d(A,r*32,10,16,5)
line(Y,4,18*r,-9,34*r,-13+h*23-15*lift)
paw(r*22,-9+7*h-6*lift,r)
}
d(D,0,21,24);d(mask&1?Y:A,0,21,20);d(D,0,21,14)
}else if(j==1){
d('#ca522b',25,19,24);d('#de6234',25,-4,18)
line(D,10,25,15,37,-68);d(Y,37,-68,7)
for(let x of [22,26,30])line(A,.8,x,28,x+9,-63)
paw(28+k*2,-12-k*11);paw(17+hit*11,12,-1)
}else if(j<4){
box(D,-48,5,96,33)
for(let k=0;k<10;k++){
box(j==2?A:[Y,T,R][k%3],-44+k*9,8,8,19)
if(j==2&&k%3)box(D,-46+k*9,8,5,10)
}
for(let r of [-1,1]){
let x=r==(k<2?-1:1)?k*17-34:r*35,y=hit*19-3-lift*10
if(j==3){line(A,2,18*r,-9,x,y);d(Y,x,y,5)}
paw(j==3?18*r:x,j==3?-7:y,r)
}
}else{
if(!o){c.fillStyle=Y;c.fill(new Path2D('M-10 2H10L18 25H-18'));line(D,5,-16,24,16,24);line(A,3,-24,-8,-12+hit*6,-9+21*hit)}
if(o==1){d(R,0,15,20,14);line(R,7,10,17,26,1);d(A,27,-9*hit,hit*6)}
if(o==2){box(D,-22,-13,44,45);box('#ad6540',-20,-9,39-hit*18,42);d(Y,10-15*hit,15,4)}
if(o==4){box(D,-23,22,46,6);line(R,9,-19,18,18,4+hit*14)}
paw(-18,-2+16*hit,-1);paw(22,12)
}
box(D,-44,28,88,17)
txt((j==i?N.value:'')||names[j]||parts[j],0,41,12,83)
c.restore()
})
box('rgba(10,11,34,'+.82*(1-l)+')',0,0,360,270)
if(!live&&t>9.4){
txt(b.length==5?title():'ensayo en el garaje',180,318,21,335)
txt(names.slice(0,b.length).join('  ·  '),180,342,15,341)
}
c.restore()
}
window.JAM={seconds:12,draw,sound}
let timer,resume,grid=$('#grid'),barKey=$('#bar'),send=$('#send'),again=$('#again')
const clock=()=>run?(ac.currentTime-z)/h:0
function note(j,k,t){
let s=ac.createBufferSource()
s.buffer=tone(j,k);s.connect(vol[j]||ac.destination);s.start(t)
}
function schedule(){
let b=score()
while(step(next)<clock()+.16/h){
let q=next++,t=z+step(q)*h
if(t>=ac.currentTime-.03)notes(q,b,end,(j,k)=>note(j,k,t))
}
}
function paint(){
cancelAnimationFrame(raf)
let u=clock(),q=Math.floor(u)
if(step(q)>u)q--
if(run&&rec){
if(u>=16){rec=false;if(bar)barKey.onclick();if(!row.some(Boolean))join=Infinity;ui()}
else{
let l=u<0?'en '+min(4,Math.ceil(-u/2)):'grabando · '+(16-q)
if(Y.textContent!=l)Y.textContent=l
}
}
draw(C.getContext('2d'),u,1080,810,true)
if(run&&end&&u>end+4){
stop();Y.textContent=title()+' · '+names.join(' · ');return
}
if(run&&rec&&q>=8&&!bar)barKey.onclick()
for(let b of grid.children)b.classList.toggle('hot',b.q==q%16&&run)
if(run)raf=requestAnimationFrame(paint)
}
function stop(){
clearInterval(timer);run=rec=false;end=0;join=Infinity;flash=[]
G.close(ac);ac=null;ui();paint()
}
function start(record=false,final=i==5){
stop()
ac=new AudioContext({latencyHint:'interactive'})
ac.resume().catch(()=>{})
ac.onstatechange=()=>{if(ac?.state=='interrupted')stop()}
let out=ac.createDynamicsCompressor()
out.threshold.value=-11;out.connect(ac.destination)
vol=where.map(()=>{let g=ac.createGain();g.connect(out);return g})
for(let j=0;j<=min(4,i);j++)for(let k=0;k<(j?j==4?1:5:3);k++)tone(j,k)
h=beat()
run=awake=true;rec=record;end=final?52:0
join=final?16:record?16:row.some(Boolean)?0:Infinity
next=record?-8:0
z=ac.currentTime+.12-next*h
ui();schedule();timer=setInterval(schedule,35);paint()
}
P.onclick=()=>run?stop():start()
function fresh(){
file=null;box.hidden=true;info.textContent='';F.textContent='en video'
}
function button(parent,label,fn){
let b=document.createElement('button')
b.setAttribute('aria-label',label);b.onclick=fn;parent.append(b)
return b
}
where.forEach(([x,y],j)=>{
let b=button($('#room'),parts[j],()=>{
if(!run)start()
let g=vol[j].gain,t=ac.currentTime
g.cancelScheduledValues(t);g.setTargetAtTime(.14,t,.02);g.setTargetAtTime(1,t+2,.18)
})
b.style.left=x/3.6-14+'%';b.style.top=y/2.7-27+'%'
})
function fill(){
for(let b of grid.children)b.setAttribute('aria-pressed',!!(row[b.q]&1<<b.k))
}
function change(){
fresh();fill()
if(end)return start()
if(!row.some(Boolean))join=Infinity
else if(!rec&&(!run||join==Infinity)){
if(!run||!i)start()
else join=next
}
ui()
}
function tap(k){
if(!run)start()
let u=clock(),q=Math.floor(u)
if(u-step(q)>step(q+1)-u)q++
if(rec&&u>=-.48&&u<16){
row[min(15,max(0,q))]|=1<<k;fill()
}
flash=[ac.currentTime,k];note(i,k,0)
}
function cells(){
grid.replaceChildren();barKey.textContent='compás '+(bar+1)+' de 2 ›'
pads.forEach((s,k)=>{
for(let q=8*bar;q<8*bar+8;q++){
let b=button(grid,s+' paso '+(q+1),()=>{
row[q]^=1<<k;change()
if(row[q]&1<<k&&!(q==0&&clock()<0))tap(k)
})
b.q=q;b.k=k;b.textContent=q%8?k?'·':q%8+1:s.slice(0,4)
}
})
fill()
}
barKey.onclick=()=>{bar^=1;cells()}
function setup(){
i=a.length;bar=0;row=Array(16).fill(0)
N.value=names[i]||''
S.selectedIndex=m;O.selectedIndex=o
pads=i==5?[]:!i?list('bombo|chasquido|hi-hat'):i<4?list('do|re|mi|sol|la'):[O.value]
let p=$('#pads')
p.replaceChildren()
pads.forEach((s,k)=>{
let b=button(p,s,e=>{if(!e.detail)tap(k)})
b.onpointerdown=e=>{if(!e.button)tap(k)}
b.textContent=s
})
cells();fresh();stop()
}
function ui(){
let b=score().length
$('main').hidden=!awake
P.textContent=!awake?'con luces':run?'parar':'empezar'
$('section').hidden=i==5
S.hidden=i>0;S.disabled=rec
O.hidden=i!=4;O.disabled=rec
grid.inert=rec
R.disabled=barKey.disabled=rec
send.disabled=F.disabled=rec||b<=i&&i<5
again.hidden=b!=5||rec
again.textContent=i==5?'otra ronda':'oír a la banda'
where.forEach((_,j)=>{
let e=$('#room').children[j+1]
e.hidden=!awake||j>=b
e.setAttribute('aria-label',(names[j]||'tú')+' · '+(j==4?O.value:parts[j])+'. bajar el volumen un momento')
})
R.textContent=rec?'grabando':b>i?'otra toma':'en vivo'
if(awake||!Y.textContent)Y.textContent=i==5||end?title():(names[i]&&names.length>i+1?names[i]+', ':'')+"tú con "+parts[i]+(awake&&b>i?' · '+(i==4?'banda completa':'sigue, '+parts[i+1]):'')
}
again.onclick=()=>{
if(i<5)return signed()&&start(false,true)
a=[];setup();start();R.focus()
}
function clear(){
row.fill(0);fresh();fill();start()
}
R.onclick=()=>{bar=0;cells()
let old=row,take=row=Array(16).fill(0)
fresh();fill();start(true)
function check(){
if(take!=row)return
if(rec)return requestAnimationFrame(check)
if(!take.some(Boolean)&&old.some(Boolean)){row=old;join=run?next:0;fill();ui();paint()}
}
check()
}
$('#clear').onclick=()=>{row=Array(16).fill(0);clear()}
O.onchange=()=>{o=O.selectedIndex;fresh();pads[0]=O.value;$('#pads button').textContent=O.value;cells();start()}
S.onchange=()=>{m=S.selectedIndex;fresh();if(awake)start()}
N.oninput=e=>{
if(e.isComposing)return
N.value=G.letters(N.value).slice(0,12).join('')
names[i]=N.value.trim();fresh();ui();if(!run)paint()
}
N.oncompositionend=N.oninput
window.onkeydown=e=>{
if(busy||e.target.matches('input,select')||e.altKey||e.metaKey||e.ctrlKey)return
if(e.key==' '&&e.target.tagName!='BUTTON'){e.preventDefault();if(!e.repeat)P.click()}
if(awake&&!e.repeat&&/^[1-5]$/.test(e.key)&&pads[e.key-1])tap(e.key-1)
}
function signed(){
if(i==5||names[i]&&G.letters(names[i]).length<=12)return true
info.textContent='firma aquí · hasta 12 letras';N.focus()
}
send.onclick=()=>{
if(!signed())return
let url=location.origin+'/es/jam/you/#'+G.write([m,o,names,score()])
if(url.length>=900)return info.textContent='una firma más corta, por favor'
G.send(url,{info,box})
}
const opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opt,sound:true})).ok?m.film:null).catch(()=>movie=null)
F.onclick=async()=>{
if(!signed())return
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.download=file.name;a.href=URL.createObjectURL(file);a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!movie)return info.textContent=movie===null?'prueba con el enlace':'espera un momento y prueba otra vez'
stop();busy=document.body.inert=true
try{
let r=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=round(p*100)+'%'})
file=new File([r.blob],'jam.mp4',{type:'video/mp4'});F.textContent='enviar o guardar'
}catch{fresh();info.textContent='prueba con el enlace'}
finally{busy=document.body.inert=false}
}
G.nap(()=>{resume=run;finish=end;stop()},()=>{if(resume)start(false,!!finish)})
window.onhashchange=()=>location.reload()
setup()
document.fonts.load('bold 12px Jost').then(paint,paint)
})()
