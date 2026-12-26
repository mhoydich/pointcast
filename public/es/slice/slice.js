/* A slice each: a cake with a coin baked into it, for a family that can’t all be in the same room on January 1 or January 6. In Greece it’s a coin, in Mexico and Spain a small figure in a ring of sweet bread, in France a bean in an almond cake, with a paper crown for whoever finds it. One person sets the table with two to ten names and a wish for the finder, and the phone hides the coin so that even they don’t know where it is. Everybody taps their own name, eats their slice in four bites, and some of them hear a small hard sound that is usually an almond. There’s always one more slice than there are people: the house’s. The names, the prize and the hiding place are in the link and nowhere else: pointcast.xyz/slice/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('#maker'),R=$('#report'),I=$('#status'),box=$('#link'),F=$('#film'),A=$('#actions'),Y=$('#say'),P=$('#prize'),N=$('#maker textarea'),T=$('#cake'),O=$('#own'),ear=$('#ear'),
cakes=['vasilopita · 1 de enero','rosca de reyes · 6 de enero','galette des rois · 6 de enero'],
prizes=['tendrá suerte todo el año','pone los tamales','lleva la corona hasta la hora de dormir'],
house='la casa',calm=matchMedia('(prefers-reduced-motion:reduce)'),{PI,sin,cos,min,max,abs,exp}=Math,turn=2*PI,
K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),time=()=>performance.now()/1000
function pick(n){
let b=new Uint32Array(1),m=2**32
do crypto.getRandomValues(b);while(b[0]>=m-m%n)
return b[0]%n
}
function bake([k,n,p]){
let w=pick(n.length+1),a=pick(n.length)
return [k,n,p,pick(2**32),w,a+(a>=w),0]
}
const fits=(s,n)=>typeof s=='string'&&s.trim()===s&&/[^\s\p{C}\p{M}]/u.test(s)&&!/[\x00-\x1f\x7f-\x9f\u2028-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s)&&G.letters(s).length<=n
const distinct=n=>new Set([house,...n].map(s=>s.normalize('NFKC').toLowerCase().replace(/\p{Cf}/gu,'').replace(/\s+/gu,' ').trim())).size==n.length+1
function check(v){
if(!Array.isArray(v)||v.length!=7)throw 0
let [k,n,p,id,w,a,r]=v
if(![0,1,2].includes(k)||!Array.isArray(n)||n.length<2||n.length>10||!n.every(s=>fits(s,16))||
!distinct(n)||!(fits(p,40)||[0,1,2].includes(p))||!Number.isInteger(id)||id<0||id>=2**32||
![w,a].every(i=>Number.isInteger(i)&&i>=0&&i<=n.length)||w==a||![0,1].includes(r))throw 0
return v
}
let data,guest=false,mask=0,key,who=-1,mode,phase=0,start=0,frame,drag=0,bites=0,hand,busy=false
try{data=check(G.read());if(G.write(data).length>420)throw 0;guest=true}catch{
if(location.hash||location.pathname.includes('/you/'))$('#bad').textContent="falta parte del enlace. igual hay regalo."
data=[0,['jo','juniper','sam','mo','rosa'],0,0,2,4,0]
}
const all=v=>[house,...v[1]],won=()=>who==data[4],eaten=i=>mask&(1<<i)
function remember(){
try{let n=+localStorage.getItem(key)
if(Number.isInteger(n)&&n>=0&&n<1<<all(data).length)mask|=n
if(mask&&mask!=n)localStorage.setItem(key,mask)}catch{
if(!$('#bad').textContent)$('#bad').textContent='esta página solo recuerda tus rebanadas hasta que la recargues o salgas.'
}
}
function load(){
key='slice.'+(guest?data[3]:'sample')+'.'+data[0];mask=0;remember()
show(data[6]?'ask':'table')
}
/* The cloth and the crust have no access to the draw. */
let c,seed
const rnd=()=>(seed=seed*16807%2147483647)/2147483647
function at(x,y,r=0,s=1,h=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,h)}
function pop(){c.restore()}
function boxy(f,x,y,w,h){c.fillStyle=f;c.fillRect(x,y,w,h)}
function ink(f,p,w){if(w){c.lineWidth=w;c.strokeStyle=f;c.stroke(p)}else{c.fillStyle=f;c.fill(p)}}
function path(f,d,w){ink(f,new Path2D('M'+d),w)}
function oval(f,x,y,r,h=r,a=0,w=0){let p=new Path2D();p.ellipse(x,y,r,h,a,0,turn);ink(f,p,w)}
function grad(x,y,l,h,...fs){let g=c.createLinearGradient(x,y,l,h);fs.forEach((f,i)=>g.addColorStop(i/(fs.length-1),f));return g}
function txt(s,y,n,w,f='#382418',font='700'){
c.textAlign='center';c.direction=G.way(s);c.font=font+' '+n+'px Jost,system-ui';c.fillStyle=f;c.fillText(s,0,y,w)
}
const navy='#244659',red='#af392a',cream='#fff6d9',gold='#d79a3d'
function almond(x,y,r,s=1){
at(x,y,r,s)
oval('#77331399',1,1,3.8,7.7)
path(grad(-3,0,4,0,'#d88736','#fff1b4','#eda65b'),'0 -8Q7 -1 2 7Q0 9 -2 7Q-7 -1 0 -8')
path('#ab5b2880','0 -6L0 6',.65);pop()
}
function crumbs(k,x,y,n,r){
for(let i=0;i<n;i++){
let a=turn*rnd(),d=r*rnd(),u=x+cos(a)*d,v=y+sin(a)*d,s=.4+rnd()**3*2.5,l=k==2?2:1,r0=rnd()*3
oval('#51271465',u+1,v+1,s*l,s*.75,r0)
oval([gold,'#f1b55b','#ca7028'][k],u,v,s*l,s*.75,r0)
oval('#ffe5a3',u-.4,v-.5,s*.54)
}
}
function cloth(){
boxy('#478988',-200,-250,400,500)
for(let i=-255;i<260;i+=22){
boxy('#faf0bd2b',i,-250,10,500);boxy('#14405330',-200,i,400,10)
boxy('#fff7bb54',i+12,-250,1,500);boxy('#fff7bb54',-200,i+12,400,1)
}
for(let i=-250;i<250;i+=2){boxy('#15373324',i,-250,.6,500);boxy('#fffdee29',-200,i,400,.7)}
for(let [x,y] of [[-187,-190],[184,184]]){
at(x,y,x>0?PI:0)
for(let i=0;i<7;i++){
at(4,1,i*.51-1.4)
path('#102f3c66','2 4Q43 -25 85 4Q43 24 2 4')
path(grad(0,-14,0,15,'#92aa42','#486632','#133e32'),'0 0Q43 -23 80 0Q45 21 0 0')
path('#ffe29177','0 0L72 0',.8);pop()
}
oval('#31172055',4,6,35);oval('#cc591f',0,0,35);oval('#ffe3a0',0,0,32)
for(let i=0;i<10;i++){at(0,0,i*turn/10);path('#e98428','3 0L28 -8Q33 0 28 8Z')
for(let j=0;j<22;j++)oval('#fff89973',6+rnd()*21,(rnd()-.5)*6,rnd()*2,.6)
pop()}
pop()
}
boxy(grad(-190,-190,180,175,'#ffde8480','#ffecae31','#12243544'),-200,-250,400,500)
for(let i of [-183,153,202]){at(0,i,-.47);boxy('#092c4050',-400,0,800,i==153?12:39);pop()}
for(let i=0;i<22;i++)oval('#1421310b',13,15,172+i*.9)
oval('#b09c77',3,6,174)
oval(grad(-120,-114,111,126,'#fffbdf','#e0d7bc','#fffcef'),0,0,174)
for(let r of [170,165,143,140])oval(r==170?gold:navy,0,0,r,r,0,r==165?3:1)
for(let i=0;i<72;i++){
at(0,0,i*turn/72)
oval(navy,0,154,2.3,7,.66);oval(navy,-4,159,1.3);oval(gold,4,148,1.5)
pop()
}
oval(grad(-70,-118,87,120,'#c2b9a3','#faf0db','#fffae4'),0,0,137)
}
function pastry(k){
let ring=k==1
for(let i=0;i<110;i++){
at(0,0,i*turn/110)
oval('#8b401b',0,117+rnd()*2,10,k==2?11:9)
pop()
}
oval(grad(-76,-110,92,116,'#ab4915','#ffcb6a','#db7924','#8b3610'),0,0,126)
for(let i=0;i<3200;i++){
let a=turn*rnd(),r=124*Math.sqrt(rnd())
oval(i%2?'#84301122':'#fff4b932',cos(a)*r,sin(a)*r,.4+3*rnd()**3,.4+rnd(),a)
}
if(!k){
for(let i=0;i<5100;i++){
let a=rnd()*turn,r=121*Math.sqrt(rnd())
if(abs(r*cos(a))<96&&abs(r*sin(a))<44&&rnd()<.88)continue
oval('#fff8ddcf',r*cos(a),r*sin(a),.2+rnd()**2*1.7)
}
for(let i=0;i<40;i++){at(0,0,turn*i/40);almond(0,107,.57,1.08);pop()}
for(let [x,rows] of [[-69,'abdeg'],[-23,'abcdef'],[23,'abdeg'],[69,'abc']]){
at(x,0)
for(let [id,u,v] of [['a',0,-33],['g',0,0],['d',0,33],['b',16,-16],['c',16,16],['e',-16,16],['f',-16,-16]]){
if(rows.includes(id))for(let t of [-8,8]){
let x=u?u:t,y=u?v+t:v,r=u?.07:1.53
oval('#8a3d17',x,y,5.6,9.3,r);almond(x,y,r,1.21)
}
}
pop()
}
}else if(ring){
for(let i=0;i<18;i++){
at(0,0,i*turn/18)
oval(grad(-18,0,20,0,'#9c4314','#f8b544','#a8430f'),0,86,22,41,.09)
if(i%3==0){
oval('#ffebc6',0,86,17,36,.16)
for(let j=0;j<140;j++)oval(j%2?'#fffdf4':'#d7955666',rnd()*23-11,58+rnd()*56,rnd()*1.6)
}else{
at(0,86,.26)
let f=['#be1c16','#268341','#fd7312'][i%3==1?i%2:2]
oval('#592510',1,2,10,36);oval(f,0,0,10,36)
oval('#ffefad77',-4,-7,2,24)
for(let j=0;j<50;j++)oval('#fffbc363',rnd()*12-6,rnd()*54-27,rnd()*1.9)
pop()
}
if(i%3==2){oval('#97162a',-15,92,10);oval('#df2636',-16,90,9);oval(cream,-19,86,3,1.7)}
pop()
}
c.globalCompositeOperation='destination-out';oval('black',0,0,47);c.globalCompositeOperation='source-over'
}else{
for(let i=0;i<14;i++){
at(0,0,i*turn/14)
for(let [f,w] of [['#ffcf68',5],['#873612',2.6]]){
path(f,'0 0Q50 34 34 120',w)
for(let j=1;j<7;j++){
at(0,0,0,j/7)
path(f,'34 120Q6 97 -16 83',w*.82)
pop()
}
}
pop()
}
oval('#e7a744',0,0,9);oval('#9c4515',0,0,5)
}
}
let plate,bread,style
function layer(fn){
let e=document.createElement('canvas'),old=c
e.width=1200;e.height=1500;c=e.getContext('2d');c.scale(3,3);c.translate(200,250);seed=47
fn();c=old;return e
}
function prepare(k){
plate??=layer(cloth)
if(style!==k){bread=layer(()=>pastry(k));style=k}
c.drawImage(plate,-200,-250,400,500);seed=17
for(let i=0;i<15;i++){at(0,0,rnd()*turn);crumbs(k,0,135+rnd()*63,7,24);pop()}
}
function flag(s,x,y,w,i,r=0,z=1){
at(x,y,r,z)
let b=w/2,f=i?[navy,'#9e3625','#326954'][i%3]:red
for(let d of [6,0]){
at(d,d)
path(d?'#38251944':cream,(-b)+' -15h'+w+'l-4 15 4 15h-'+w+'Z')
pop()
}
boxy(f,-b,-15,3,30)
if(!i){at(-b+12,0);path(red,'-6 0L0 -6L6 0V6H-6Z');boxy(cream,-1,2,3,4);pop();c.translate(8,0)}
let rows=G.letters(s).length>10&&s.includes(' ')?G.fold(s,9,2):[s]
rows.forEach((l,j)=>txt(l,rows.length==1?5:j*13-2,rows.length==1?15:13,w-(i?12:27),f))
pop()
}
function positions(v){
let names=all(v),n=names.length
return names.map((s,i)=>{
let a=i*turn/n,u=sin(a),x=133*u,y=-178*cos(a),w=n>=8&&abs(u)<.75?133*sin(turn/n)-5:100
if(n==11&&(i==4||i==7))y-=19
return {s,i,a,x,y,w}
})
}
function knife(a,t,k){
if(t<0||t>=1)return
let h=sin(t*PI),d=1-E(t*2)+E((t-.55)*2.25)
at(0,-150*d,a,k==2?1.3:.94,1)
c.globalAlpha=min(1,h*4)
c.translate(k==1?sin(t*23)*3:0,(k==1?-47:0)-abs(sin(t*PI*3))*(k==2?1:7))
path('#37241540','4 4L22 9V-225H4Z')
path(grad(-6,0,8,0,'#8c98a7','#fcffff','#8e9ba1','#e4eef0'),'0 0Q-6 -7 -6 -32V-143H7V-38Q7 -7 0 0')
boxy('#fffce6',-5,-137,2,115)
boxy('#66301d',-9,-249,18,108);boxy('#a05c34',-7,-248,6,105)
for(let y of [-152,-177,-201])oval('#f3cf81',0,y,3)
pop()
}
function wedge(a,b){
let p=new Path2D();p.moveTo(0,0);p.arc(0,0,158,a-b-PI/2,a+b-PI/2);p.closePath()
return p
}
function piece(){
c.drawImage(bread,-200,-250,400,500)
}
function board(v,i=-1,t=0,d=0,used=0,film=false){
let k=v[0],ps=positions(v),b=PI/ps.length
prepare(k)
if(!used&&!d){at(4,6);c.globalAlpha=.53;piece();pop();piece()}
else for(let p of ps){
let {a,i:j}=p
if(used>>j&1){at(0,0,a);crumbs(k,0,-98,19,45);pop();continue}
let l=j==i?d*38:0
at(l*sin(a),-l*cos(a))
c.clip(wedge(a,b+.001))
c.globalAlpha=.53;at(4,6);piece();pop();c.globalAlpha=1;piece();pop()
}
if(i>=0){
let a=ps[i].a
at(0,0,a);crumbs(k,0,-91,Math.floor(d*24),36);pop()
for(let j=0;j<2;j++){
let r=a+(2*j-1)*b,u=t-j
if(u>.41){
at(0,0,r)
let tip=k==1?-48:0
for(let x of [-1,1])path(x<0?'#542812':'#ffd093','0 '+tip+'L'+x+' -125',1.4)
crumbs(k,0,-128,7,10);pop()
}
knife(r,u,k)
}
}
for(let {s,i:j,x,y,w,a} of ps){
if(used>>j&1)continue
let z=film?E((t-.5-7*j/ps.length)*2):1
if(!z)continue
if(i==j){x+=d*23*sin(a);y-=d*23*cos(a)}
let h=y-68*(1-z)
at(x,h)
let u=sin(a)*112-x,l=-112*cos(a)-y
path('#52271270','4 6l'+u+' '+l,4)
path('#83502b','0 0l'+u+' '+l,3.6);path('#ffe0a6','-1 0l'+u+' '+l,1.5)
pop()
flag(s,x,h,w,j,.056*cos(4*a)+.25*(1-z),.85+.15*z)
}
}
function crown(y){
at(-3,y,-.17)
path('#6d3110a6','-40 6L-47 -29L-20 -15L0 -38L24 -12L46 -25L42 11Z')
path(grad(-44,-20,38,0,'#b96c18','#fff794','#ffb21f','#fff39a','#dc8a16'),'-43 3L-48 -33L-22 -16L0 -42L21 -16L46 -32L40 5Z')
boxy('#b16c18',-42,-3,82,2)
for(let j of [-1,0,1])oval(j?navy:red,25*j,-10,3.6,5)
pop()
}
function token(k,t){
let h=E(t/1.7),u=t<.6?t/.6:1,y=16-80*sin(u*PI),r=1-u
oval('#6c3c1540',3,21,40-12*r,12)
let spin=t*9+19*t**3,tilt=k?1-r:t<.6?abs(sin(1.5*PI*u)):1-.46*(1-h)*sin(spin)**2
at(30*r,y,(1-h)*cos(spin)*.45,1,max(.09,tilt))
if(!k){
oval('#9f5713',0,4,36)
oval(grad(-31,-26,25,32,'#b8650a','#ffde5b','#fff4b6','#e7a01b','#fdca44'),0,0,36)
oval('#a76b1c',0,0,31,31,0,1.4)
for(let i=0;i<36;i++){at(0,0,i*turn/36);oval('#86421a',0,28,1);pop()}
txt('2027',7,20,48,'#985112')
if(t<1.7)oval('#ffffec99',22*cos(spin),0,3,19,.3)
}else if(k==1){
oval('#b6a896',0,1,23,40)
oval('#fffefa',0,-2,22,40);oval('#dfaa80',0,-21,12)
for(let i of [-5,5])oval('#753e2c',i,-21,1.3)
path('#c8c1b0','-20 -10L18 14M18 -9L-10 24',2)
}else{
path('#204965','-22 31C-66 4 3 -59 27 -30Q44 -7 12 0Q14 50 -22 31')
for(let j=0;j<6;j++){at(-10,4,j*turn/6);oval(cream,0,11,4,8);pop()}
oval(gold,-10,4,6);oval('#9fced2',14,-22,10,3,-.45)
}
pop()
}
function solo(t){
let k=data[0],s=all(data)[who],end=mode=='win'||mode=='miss',f=end?E(t/.65):0
prepare(k)
if(mode=='win'){
let r=38+174*E(t/1.2)
at(0,0)
c.globalAlpha=1-E(t/1.45)
for(let i=0;i<14;i++)oval('#ffbc0733',0,0,r-i*2,r-i*2,0,5)
pop()
}
let b=PI/all(data).length,a=2*b*who
if(bites<4&&!end){
let scale=min(1.65,1.03/sin(b)),dy=126*scale-90
at(0,dy,0,scale)
let p=new Path2D(),h=-(k==1?47+20*bites:32*bites)
p.moveTo(-145,-145);p.lineTo(-145,h)
for(let x=-145;x<144;x+=17)p.quadraticCurveTo(x+8,h-(bites?13:0),x+17,h)
p.lineTo(145,-145);p.closePath();c.clip(p)
c.clip(wedge(0,b))
at(0,4,a*-1);piece();pop()
at(0,0,-a);piece();pop();pop()
}
for(let j=0;j<(end?4:bites);j++)crumbs(k,-29+j*18,100-j*44,17,49)
if(mode=='win')token(k,t)
if(mode=='miss'&&who==data[5])almond(18,57,.41,1.9)
let fall=mode=='miss'?f:0
flag(s,0,-114+118*fall,140,who,.39*fall-.04)
if(mode=='win')crown(-277+144*E((t-.75)/.8)+4*sin(t*22)*(1-E((t-1.55)*5)))
}
function begin(ctx,w,h){
c=ctx;c.save();c.scale(w/400,w/400);c.translate(200,200*h/w)
}
function paint(){
if(busy)return
begin(C.getContext('2d'),C.width,C.height)
if(['bite','win','miss'].includes(mode))solo(phase)
else board(data,['cut','pull','move'].includes(mode)?who:-1,mode=='cut'?phase:2,drag,mask)
pop()
}
/* All the impacts in one take, with the intervals shrinking as the coin settles. */
let ac,out,mute=false,retry=false,loud=false
function audioLabel(){
ear.textContent=mute?'sin sonido':retry?'probar el sonido':'con sonido'
ear.setAttribute('aria-pressed',String(!mute&&!retry))
}
function hush(failed=false){
G.close(ac);ac=out=null;G.loud(false)
retry=failed;audioLabel()
}
function listen(){
if(mute||document.hidden||ac?.state=='running')return
try{
if(!ac){
if(loud)G.loud(true)
const a=ac=new (window.AudioContext||window.webkitAudioContext)()
out=a.createWaveShaper()
out.curve=Float32Array.from({length:2049},(_,i)=>.46*Math.tanh((i-1024)/480))
out.connect(a.destination)
a.onstatechange=()=>{
if(a!==ac)return
if(a.state=='running'){retry=false;audioLabel()}
else if(a.state=='interrupted'||a.state=='closed')hush(true)
}
}
const a=ac
if(a.state=='running'){retry=false;audioLabel();return}
const s=a.createBufferSource()
s.buffer=a.createBuffer(1,1,a.sampleRate);s.connect(out);s.start()
const check=()=>{if(a===ac&&a.state!='running')hush(true)}
a.resume().catch(check);setTimeout(check,900)
}catch{hush(true)}
}
ear.onclick=()=>{
mute=!mute&&!retry;loud=!mute;hush()
if(!mute)listen()
}
function audio(rate,events,len){
let b=new AudioBuffer({sampleRate:rate,length:rate*len,numberOfChannels:2}),q=97
for(let ch=0;ch<2;ch++){
let a=b.getChannelData(ch)
function note(t,f,g,e,n=0){
let i=max(0,Math.round(t*rate)),v=0
for(let j=0;j<rate*e*6&&i+j<a.length;j++){
let u=j/rate
if(n)v+=n*((q=q*16807%2147483647)/1073741824-1-v)
a[i+j]+=g*(n?v:sin(turn*f*u))*min(1,u*4000)*exp(-u/e)
}
}
for(let [t,id] of events){
if(id=='gold'){
for(let d=.18,l=.249;d<1.73;d+=l,l=max(.017,l*.84)){
let g=.135*(1-d/1.76)
note(t+d,1604,g,.11);note(t+d,3320,g*.59,.064);note(t+d,4800,g*.35,.03)
note(t+d,0,g,.009,.9)
}
}else if(id=='knife'){
note(t,0,.13,.095,.33);note(t+.1,1051,.12,.16);note(t+.1,2737,.064,.084)
}else if(id=='tk'){
note(t,2630,.19,.023);note(t,870,.13,.019);note(t,0,.2,.014,.94)
}else{
note(t,id=='bite'?131:255,.072,.045)
for(let j=0;j<12;j++)note(t+j*.012,0,.12,.016,id=='bite'?.12:.45)
}
}
for(let j=0;j<a.length;j++)a[j]=.4*Math.tanh(a[j]*2.5)
}
return b
}
function sound(events,len=.45){
if(!out||mute)return
try{
let s=ac.createBufferSource();s.buffer=audio(ac.sampleRate,events,len)
s.connect(out);s.start()
}catch{hush(true)}
}
const invite=['en una de estas está la moneda.','en una de estas está el muñequito.','en una de estas está el haba.']
function draw(ctx,t,w,h,v=[data[0],data[1]]){
begin(ctx,w,h)
board(v,-1,t,0,0,true)
knife(-PI/(v[1].length+1),(t-8.05)/2,v[0])
if(t>9.55){
c.globalAlpha=E((t-9.55)*2)
boxy('#113238ee',-200,197,400,53);txt(invite[v[0]],229,20,376,cream)
}
pop()
}
function track(rate,n=data[1].length+1){
return audio(rate,[...Array.from({length:n},(_,i)=>[.92+i*7/n,'paper']),[8.95,'knife']],12)
}
window.SLICE={seconds:12,draw,sound:track}
let movie,file,draft
const opt={width:1080,height:1350,fps:30,bitrate:4e6}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opt,sound:true})).ok?m.film:false).catch(()=>movie=false)
function fresh(){
N.setCustomValidity('');O.setCustomValidity('')
file=null;I.textContent='';box.hidden=true;box.value='';F.textContent='en video'
O.hidden=P.selectedIndex!=3
$('#fair').textContent=['una moneda.','un muñequito.','un haba.'][T.selectedIndex]+' la casa también tiene su rebanada. manda a todos el mismo enlace: ahí va escondido, así que sin trampas. cada teléfono solo ve las rebanadas que se comieron en él.'
}
cakes.forEach(s=>T.add(new Option(s)))
for(let p of [...prizes,'con mis palabras'])P.add(new Option(p))
T.onchange=()=>{P.selectedIndex=T.selectedIndex;fresh()}
D.oninput=fresh
$('#make').onclick=()=>{
if(!N.value){T.selectedIndex=P.selectedIndex=data[0];fresh()}
D.showModal()
}
let recording
function stopFilm(){
if(!recording)return
recording.abort();recording=null;busy=false
for(let el of [T,N,P,O,$('#send')])el.disabled=false
F.textContent=file?'enviar o guardar':'en video'
paint()
}
$('#back').onclick=()=>{stopFilm();D.close()}
D.oncancel=stopFilm
function read(){
let n=N.value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean),p=P.selectedIndex==3?O.value.trim():P.selectedIndex
function fail(x,s){
I.textContent=s;x.focus();x.setCustomValidity(s);x.reportValidity()
}
if(n.length<2||n.length>10||!n.every(s=>fits(s,16)))return fail(N,'de 2 a 10 nombres, uno por línea. hasta 16 letras cada uno.')
if(!distinct(n))return fail(N,'hay dos banderitas con el mismo nombre. agrega una inicial. la casa ya tiene su rebanada.')
if(typeof p=='string'&&!fits(p,40))return fail(O,'unas palabras, hasta 40 letras.')
else return [T.selectedIndex,n,p]
}
const link=v=>location.origin+'/es/slice/you/#'+G.write(v)
$('#send').onclick=()=>{
let v=read()
if(!v)return
try{if(!draft||JSON.stringify(draft.slice(0,3))!==JSON.stringify(v))draft=bake(v)}catch{I.textContent='no se pudo hacer el sorteo. prueba otra vez.';return}
if(G.write(draft).length>420){I.textContent='un poco más corto para que quepa en el enlace, por favor.';return}
G.send(link(draft),{info:I,box})
}
F.onclick=async()=>{
if(recording)return stopFilm()
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a');a.download=file.name;a.href=URL.createObjectURL(file);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
let v=read()
if(!v)return
if(!movie){I.textContent=movie===false?'prueba con el enlace':'espera un momento y prueba otra vez';return}
const job=recording=new AbortController(),signal=job.signal
I.textContent='';box.hidden=true;busy=true
for(let el of [T,N,P,O,$('#send')])el.disabled=true
const progress=x=>{if(!signal.aborted)F.textContent='cancelar · '+Math.round(x*100)+'%'}
progress(0)
try{
let pub=v.slice(0,2)
let r=await movie({...opt,signal,seconds:12,sound:track(48000,pub[1].length+1),draw:(ctx,t)=>draw(ctx,t,1080,1350,pub),onProgress:progress})
if(!signal.aborted){
file=new File([r.blob],'slice.mp4',{type:'video/mp4'})
I.textContent='manda también el enlace, para que haya rebanada para todos.'
}
}catch{if(!signal.aborted)I.textContent='prueba con el enlace'}
finally{if(recording===job)stopFilm()}
}
G.fit(D);G.fit(R)
const prize=()=>typeof data[2]=='string'?data[2]:prizes[data[2]]
const person=s=>G.way(s)=='rtl'?'\u2068'+s+'\u2069':s
const found=()=>data[4]?"estaba en la rebanada de {name}.".replace('{name}',()=>person(all(data)[data[4]])):"estaba en la rebanada de la casa. así que les toca un poco a todos."
async function tell(){
let text=['apareció la moneda.','apareció el muñequito.','apareció el haba.'][data[0]]+' cómete tu rebanada antes de mirar.',url=link([...data.slice(0,6),1])
$('#report p').textContent=text
$('#report textarea').value=text+'\n'+url
$('#report div').textContent='';R.showModal()
try{await navigator.share({text,url})}catch{}
}
$('#close').onclick=()=>R.close()
$('#copy').onclick=async()=>{
let a=$('#report textarea')
try{await navigator.clipboard.writeText(a.value);$('#report div').textContent='mensaje copiado'}
catch{a.focus();a.select();$('#report div').textContent='mantén pulsado para copiar'}
}
function btn(parent,s,f){
let b=document.createElement('button');b.textContent=s
b.onclick=()=>{listen();f()};parent.append(b);return b
}
let resume
function anim(t,done){
let m=mode,from=drag;start=time();resume=tick
function tick(){
if(m!=mode)return
phase=calm.matches?t:min(t,time()-start)
if(m=='move')drag=from+(1-from)*E(phase/t)
paint()
if(phase<t)frame=requestAnimationFrame(tick)
else{resume=null;done?.()}
}
tick()
}
function cut(){
bites=drag=0;show('cut')
if(calm.matches)sound([[0,'knife']])
else sound([[.38,'knife'],[1.38,'knife']],2)
anim(2,()=>show('pull'))
}
function pull(){sound([[0,'crumbs']]);show('move');anim(.29,()=>show('bite'))}
function bite(){
bites++
let tick=bites==2&&(won()||who==data[5])
sound(tick?[[0,'bite'],[.15,'tk']]:[[0,'bite']])
if(bites==4){
mask|=1<<who;remember()
if(won())reveal();else{show('miss');anim(.7)}
}else show('bite')
}
function reveal(){
who=data[4];show('win');sound([[0,data[0]?'tk':'gold'],[1.55,'paper']],2.3);anim(2.1)
}
function choose(i){
who=i
remember();if(eaten(i))return show('table')
if(mask)show('confirm');else cut()
}
function show(m){
cancelAnimationFrame(frame);resume=null;hand=null;mode=m;phase=0
let area=$('#flags'),h=$('#cakes'),names=all(data),k=data[0],s=names[who],back=()=>show('table'),left=mask!=(1<<names.length)-1
let focus=document.activeElement?.closest('#actions,#flags,#cakes,#list')||document.activeElement===Y
let list=$('#list')
list.hidden=m!='table'||!left;list.open=false
$('#list div').replaceChildren()
C.style.touchAction=m=='pull'||m=='bite'?'pinch-zoom':'auto'
const sameBite=m=='bite'&&bites>0&&A.firstChild
if(!sameBite)A.replaceChildren()
area.replaceChildren();h.textContent=cakes[k]
C.setAttribute('aria-label',m=='win'?["una moneda y una corona de papel","un muñequito envuelto en tela blanca y una corona de papel","un haba pintada y una corona de papel"][k]:cakes[k])
let say='',action=(l,f)=>btn(A,l,f)
$('#make').hidden=m!='table'
if(m=='table'){
if(!guest){
let sel=document.createElement('select');sel.setAttribute('aria-label','prueba un pastel')
cakes.forEach(l=>sel.add(new Option(l)));sel.selectedIndex=k
sel.onchange=()=>{data[0]=data[2]=sel.selectedIndex;load()}
h.replaceChildren(sel)
}
for(let {i,x,y,w,s} of positions(data))if(!eaten(i)){
let b=btn(area,'',()=>choose(i))
b.setAttribute('aria-label',s)
btn($('#list div'),s,()=>choose(i)).dir='auto'
Object.assign(b.style,{left:(50+x/4)+'%',top:(50+y/4.4)+'%',width:w/4+'%'})
}
say=left?(mask?'¿otra rebanada? toca un nombre.':'toca tu nombre.'): 'ya solo quedan migas.'
if(guest&&left&&!mask)say=invite[k]+' '+say
if(guest)say+='\neste teléfono solo ve sus propias migas.'+(!eaten(0)?' y que alguien se coma la rebanada de la casa.':'')
if(mask&&(data[6]||eaten(data[4])))action('ver a quién le tocó',reveal)
if(!guest&&mask)action('empezar de nuevo',()=>{mask=0;try{localStorage.removeItem(key)}catch{};back()})
}else if(m=='ask'){
say=mask?'alguien ya la encontró. ¿quieres ver quién?':'alguien ya la encontró. tu rebanada te espera.'
if(left)action(mask?'volver a la mesa':'comer la mía',back)
if(mask)action('ver ahora',reveal)
}else if(m=='confirm'){
say='¿cortamos esta para {name}?'.replace('{name}',()=>person(s));action('sí',cut);action('volver',back)
}else if(m=='cut')say='dos cortes para '+s
else if(m=='pull'||m=='move'){
say='saca tu rebanada'
C.setAttribute('aria-label','una rebanada para '+person(s))
if(m=='pull'){action('sacar',pull);action('volver',()=>{drag=0;back()})}
}else if(m=='bite'){
say=(bites==2&&(won()||who==data[5])?'¡tic! ':'')+'toca o frota · '+bites+' de 4'
C.setAttribute('aria-label','una rebanada para '+person(s))
if(!sameBite)action('dar un bocado',bite)
}else{
if(m=='win'){
say=found()+(who?'\n'+prize():'')
action('cuéntales',tell)
}else{
say=(who==data[5]?'una almendra. ':'')+['no salió la moneda.','no salió el muñequito.','no salió el haba.'][k]+" pero la rebanada estaba buenísima."
if(data[6]||eaten(data[4]))action('ver a quién le tocó',reveal)
}
action('volver a la mesa',back)
}
Y.textContent=say
if(focus&&!sameBite){
let next=focus===h&&h.querySelector('select')
if(!next)next=m=='win'||m=='miss'?Y:A.querySelector('button')||area.querySelector('button')||Y
next.focus()
}
paint()
}
Y.onclick=()=>G.bigger(Y.textContent)
C.onpointerdown=e=>{
if(!e.isPrimary||e.button||!['pull','bite'].includes(mode))return
C.setPointerCapture(e.pointerId);hand={x:e.clientX,y:e.clientY,id:e.pointerId}
}
C.onpointermove=e=>{
if(hand?.id!=e.pointerId)return
let d=Math.hypot(e.clientX-hand.x,e.clientY-hand.y)
if(mode=='pull'&&!calm.matches){drag=K(d/65);paint()}
}
C.onpointerup=e=>{
if(hand?.id!=e.pointerId)return
hand=null;listen()
if(mode=='pull')pull();else bite()
}
C.onpointercancel=C.onlostpointercapture=e=>{if(hand?.id===e.pointerId){drag=0;hand=null;paint()}}
G.nap(()=>{
hush();hand=null;if(mode=='pull')drag=0;cancelAnimationFrame(frame)
if(recording){stopFilm();I.textContent='el video se interrumpió. prueba otra vez.'}
},gap=>{
start+=gap
if(mode=='table'||mode=='ask'){remember();show(mode)}
else if(resume)resume();else paint()
})
window.onhashchange=()=>location.reload()
load()
Promise.all([400,700].map(n=>document.fonts.load(n+' 16px Jost'))).then(paint,paint)
})()
