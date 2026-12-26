/* One hole of crazy golf, by text message. Somebody builds a hole for one person with a windmill, planks, a hump, sand, a pond, a pipe, a rubber post and a cat, and has to get it in themselves before they can send it, which is what par is. Then the other one plays it, and the round goes back stroke by stroke with a hole built in return. Every stroke is an angle and a strength in the link, and the ball rolls in whole numbers so it does the same on every phone: pointcast.xyz/putt/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),N=$('nav'),Y=$('#say'),M=$('#new'),S=$('select'),[L,R]=document.querySelectorAll('input'),info=$('#status'),box=$('#link'),calm=matchMedia('(prefers-reduced-motion:reduce)'),
{round:r,min,max,sin,cos,sqrt,atan2,PI,abs}=Math,K=(x,a=0,b=1)=>min(b,max(a,x)),len=(x,y)=>sqrt(x*x+y*y),rad=PI/360,
sn=a=>r(sin(a*rad)*65536)/65536,cs=a=>sn(a+180),angle=(x,y)=>(r(atan2(x,-y)/rad)+720)%720,
names='molino de viento|tablón|loma|arena|estanque|tubo|poste de goma|gato'.split('|')
names.forEach(v=>S.add(new Option(v)))
let D,A,T,H,W,E,B,P,Q,Z,mode,shots,path,run,drag,sel=-1,aim=0,pow=74,ac,raf,file,movie,busy,bad=''
function set(d){
D=d;[A,T,H,W,E,B,P,Q,Z]=d
}
const first=[160,396,0,0,-1,1,0]
function sim(list){
let a=[first],done=false,cat=false,n=0
for(let shot of list){
if(done||n>=9)throw 0
let [X,Y]=a.at(-1),x=X*256,y=Y*256,s=(shot/720|0)*12,u=r(sn(shot%720)*s),v=-r(cs(shot%720)*s),pipe=-1,paw=-1
a.push([X,Y,0,++n,-1,1,1])
for(let i=1;i<=420;i++){
x+=u;y+=v
let hit=0,loss=5,z=1
if(x<33*256||x>287*256){x=K(x,33*256,287*256);u=r(-u*.78);hit=2}
if(y<65*256||y>427*256){y=K(y,65*256,427*256);v=r(-v*.78);hit=2}
function bounce(dx,dy,w,k=2,spin=0){
let d=len(dx,dy)||.001
if(d>=w)return
let h=dx/d,j=dy/d,f=u*h+v*j-spin
x+=r(h*(w-d)*256);y+=r(j*(w-d)*256)
if(f<0){
u-=r(h*f*(k==3?1.96:1.78));v-=r(j*f*(k==3?1.96:1.78));hit=k
}
}
for(let [j,[k,b,c,o]] of B.entries()){
let dx=x/256-b,dy=y/256-c,d=len(dx,dy)
if(j==paw&&d>48)paw=-1
if(d>55)continue
if(k<2){
for(let l=0;l<(k?1:2);l++){
let t=o+(k?0:i*2+180*l),h=cs(t),g=sn(t),q=K(dx*h+dy*g,-38,38)
bounce(dx-h*q,dy-g*q,10,2,k?0:Math.sign(dy*h-dx*g)*q*4.47)
}
}
if(k==2&&d<32){
let f=(32-d)*.82/max(d,4)
u+=r(dx*f);v+=r(dy*f);z+=.38*(1-d/32)
}
if(k==3&&d<31)loss=27
if(k==4&&d<28){hit=5;break}
if(k==5){
let h=30*cs(o),g=30*sn(o)
if(pipe==j){if(min(len(dx-h,dy-g),len(dx+h,dy+g))>14)pipe=-1}
else for(let m of [-1,1])if(len(dx-m*h,dy-m*g)<11){
x=r((b-m*h)*256);y=r((c-m*g)*256);pipe=j;hit=4;break
}
}
if(k==6)bounce(dx,dy,18,3)
if(k==7){
if(d<38)paw=j
if(paw==j){
let h=cs(o),g=sn(o)
if(len(dx-25*h,dy-25*g)<13){cat=true;bounce(dx-25*h,dy-25*g,13,7,145)}
}
bounce(dx,dy,21,7)
}
}
let dx=x/256-160,dy=y/256-95,d=len(dx,dy)
s=len(u,v)
if(d<10&&hit!=5){
if(s<525){done=true;hit=6;x=40960;y=24320}
else if(dx*u+dy*v<0){
u=r(.69*u-.33*v);v=r(.68*v+.39*u);hit=3
}
}
x=K(x,8448,73472);y=K(y,16640,109312)
if(hit==7)cat=true
a.push([x/256,y/256,i,n,paw,z,hit])
if(hit==5||done||s<=loss||i==420){
if(hit==5)n=min(9,n+1)
for(let t=1;t<=44;t++)a.push([hit==5?X:x/256,hit==5?Y:y/256,i+t,n,paw,hit==5?0:done?K(1-t/16):1,0])
if(hit==5)a.push([X,Y,0,n,-1,1,0])
break
}
let f=K((s-loss)/max(1,len(u,v)))
u=r(u*f);v=r(v*f)
}
}
return {a,n,done,cat}
}
let c,sea=document.createElement('canvas'),ink='#222330',iv='#fff3cc',red='#eb4537',gold='#ffb545',dark='#1723346b'
function b(f,x,y,w,h,r=0){
c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
}
function d(f,x,y,r,h=r){
c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,0,0,7);c.fill()
}
function at(x,y,a=0){c.save();c.translate(x,y);c.rotate(a)}
function pop(){c.restore()}
function p(f,s,n){
let q=new Path2D('M'+s)
if(n){c.strokeStyle=f;c.lineWidth=n;c.stroke(q)}
else{c.fillStyle=f;c.fill(q)}
}
function txt(s,x,y,w,n=14,f=ink){
c.textAlign='center';c.fillStyle=f;c.direction=G.way(s)
c.font='italic bold '+n+'px Georgia,serif';c.fillText(s,x,y,w)
}
sea.width=960;sea.height=1380;c=sea.getContext('2d');c.scale(3,3)
let g=c.createLinearGradient(0,0,0,65)
;['#aa6179','#ffc06f','#ffe197','#43848d','#225464'].forEach((f,i)=>g.addColorStop(i/4,f))
b(g,0,0,320,460)
d('#ffe8a9',67,30,14)
b('#41808a',0,35,320,34)
for(let i=0;i<120;i++)b(i%2?'#ffd284':'#fff3c644',i<24?60+12*sin(i*13):i*43%320,36+i%26,2+i%15,1)
p(iv,'244 33V12L228 33M246 32V19L254 32')
p(ink,'225 35H256L251 40H233')
b('#416245',0,61,320,405)
for(let i=0;i<360;i++){
let x=i%2?15:304,y=63+i*47%403
at(x+12*sin(i),y,i)
d(['#234942','#8b9d46','#e6b149','#456937'][i%7%4],0,0,5,17)
if(i%9==0)d(iv,0,0,3)
pop()
}
b(dark,5,68,298,390,20)
b('#6c322a',15,48,290,401,16)
b(iv,15,47,290,397,16)
for(let j=0;j<2;j++){
for(let i=0;i<8;i++)b(red,16+278*j,75+i*45,10,21)
for(let i=0;i<6;i++)b(red,37+i*45,48+384*j,21,10)
for(let i=0;i<4;i++)d(ink,21+j*278,63+i*121,1.6)
}
b('#173c37',25,57,270,379,9)
b('#499b65',28,60,264,372)
for(let i=0;i<8;i++)b('#12594633',28,60+i*48,264,24)
p('#ffe66c24','28 60H292V432L28 130')
for(let i=0;i<6400;i++)b(i%2?'#fff39838':'#17263230',29+i*211%261,62+(i*i*157+i*29)%368,1+sin(i)*.7,.7)
b('#174a40',134,387,52,20,4);b('#aaca81',134,384,52,20,4)
b(iv,139,392,42,2)
d(iv,160,95,12);d(ink,160,95,10);d('#563937',160,101,7,3)
for(let x=0;x<320;x++){
let y=4+14*sin(x*PI/320)
b(ink,x,y,1.2,1.6)
if(x%23==10){
b(ink,x-2,y,4,6)
d('#ffbd4144',x,y+7,10);d('#ffea92',x,y+7,3,4);d('white',x,y+6,1.6)
}
}
function piece([k,x,y,o],i,paw,select){
let a=rad*(o+(k?0:i*2))
if(select){
d('#ffffffaa',x,y,49);d('#318962',x,y,47)
d(iv,x+46,y,5)
}
if(k<2){
for(let j=0;j<(k?1:2);j++){
at(x+(k?5:16),y+(k?6:13),a+j*PI/2);b('#1425365c',-43,-4,86,9,4);pop()
}
for(let j=0;j<(k?1:2);j++){
at(x,y,a+j*PI/2)
b(dark,-43,2,86,8,5)
b('#742e2b',-43,-5,86,12,4)
b(k?'#f1a557':iv,-43,-6,86,9,3)
for(let h=-36;h<=36;h+=12)b(k?'#bc5a31':red,h-3,-5,k?1:6,8)
for(let h of [-39,39])d(ink,h,-1,1.4)
pop()
}
if(!k){d(ink,x,y,11);d(red,x,y-2,10);d(gold,x,y-3,5);d(iv,x-1,y-5,2)}
return
}
at(x,y,a)
if(k==2){
for(let i=32;i>0;i-=5)d('#f9ed6640',0,0,i)
p(iv,'-8 1L0 -7L8 1M-8 8L0 0L8 8',2)
}
if(k==3||k==4){
d('#23533e',0,0,33)
d(k==3?'#f4ce82':'#14738a',0,1,31)
for(let i=0;i<49;i++){
let l=sqrt(i)*4
b(k==3?'#ae582d66':'#88e3d999',l*cos(i*13)-2,l*sin(i*13),k==3?2:6,1)
}
if(k==4){d('#97b745',-12,9,9);d(iv,-9,7,4);d(gold,-9,6,2)}
}
if(k==5){
b('#253e4055',-33,-6,66,12,5)
for(let j of [-30,30]){
d(ink,j,2,16);d('#74d3db',j,-1,15);d('#418395',j,-2,12);d(ink,j,-1,10)
p(iv,j+' -15l5 6h-10Z')
}
}
if(k==6){
d(dark,2,8,15);d(ink,0,0,14);d(red,0,-3,13)
d(iv,0,-4,9);d(red,0,-5,6);d('#fff9',-4,-10,2)
}
if(k==7){
d(dark,5,8,23,16)
b(gold,0,-2,paw?33:17,9,4)
if(paw)d(iv,31,2,5)
d('#d97837',-4,0,17,19)
p(gold,'-18 -4Q-24 20 0 14',6)
d(gold,4,-4,13,12)
p(gold,'-9 -6L-9 -21L1 -15L15 -21L17 -4')
p(ink,'-5 -5q3 3 6 0M7 -5q3 3 6 0',1.4)
d(iv,4,1,6,4);d(ink,4,-1,2,1)
for(let i=-1;i<2;i++)b('#a64921',3+i*4,-15,2,6)
}
pop()
}
function scene(ctx,w,h,a,t,live=false){
let [x,y,i,n,l,z]=a[t],s=min(w/320,h/460)
c=ctx;at(w/2,h/2);c.scale(s,s);c.translate(-160,-230)
b('#173932',-300,-200,920,860)
c.drawImage(sea,0,0,320,460)
p(dark,'160 95l65 37',2)
b(iv,159,40,2,55)
p(red,'160 39H57L65 50L57 61H160')
txt(T||'para ti',112,55,88,15,iv)
B.forEach((q,j)=>piece(q,live&&(!run||dots)?0:i,j==l,live&&mode==0&&sel==j))
if(live&&dots)for(let [x,y] of dots)d(iv,x,y,2)
if(z){
d(dark,x+3+15*(z-1),y+4,6,4)
d('#c4bcc1',x,y,5*z);d('white',x-1,y-1,4*z)
}
for(let j=max(0,t-40);j<=t;j++){
let [x,y,,,,,e]=a[j]
if((!live||!calm.matches)&&(e==5||e==6||e==4)){
let u=(t-j)/40
c.globalAlpha=1-u
for(let m=0;m<18;m++)d(e==4?'#9ff':e==5?iv:gold,x+sin(m*41)*33*u,y+cos(m*41)*20*u-42*u*(1-u),2)
c.globalAlpha=1
}
}
if(!live&&(Q.length||mode==3)){
b(iv,27,433,266,25,4)
txt((Q.length?T:A)+'  '+n+'   ·   par '+par,160,451,255)
}
pop()
}
let par,dots,frame,offset,clock,film,guest,began
const now=()=>performance.now()/1000
function sound(rate,a=Q.length||mode==3?path.a:[],dur=12,h=10/max(1,a.length-1),lead=.8){
let b=new AudioBuffer({sampleRate:rate,length:r(rate*dur),numberOfChannels:1}),x=b.getChannelData(0),v=0
for(let i=0;i<x.length;i++){
let t=i/rate
x[i]=.022*sin(26900*t)*K(sin(7*t))*K(sin(t*94))*K((dur-t)*4)
}
let last=-1
a.forEach(([x1,y,t,n,p,z,k],i)=>{
let s=lead+h*i
if(!k&&(!z||t%5||!i||a[i-1][0]==x1&&a[i-1][1]==y))return
if(k&&k<4&&s-last<.04&&k!=1)return
if(k)last=s
let f=[94,830,405,245,577,350,967,501][k]
for(let j=0;j<rate*.47;j++){
let u=j/rate,w=sin(j*j+73*i)
v+=.24*(w-v)
let m=6.28*u*f
x[r(s*rate)+j]+=(k==5?v*.7:k==6?.22*sin(m)+.27*sin(m*.66)*sin(u*43)+v*.32:k?.27*sin(m+(k==3?9:k==4?14:k==7?54:1)*sin(21*u))+.19*v:.04*v)*Math.exp(-[44,44,28,17,10,7,9,11][k]*u)
}
})
return b
}
window.PUTT={seconds:12,sound,draw(c,t,w,h){
let a=Q.length||mode==3?path.a:[[160,396,t*100,0,-1,1]]
scene(c,w,h,a,r(K((t-.8)/10)*(a.length-1)))
}}
function paint(){
cancelAnimationFrame(raf)
if(document.hidden||busy)return
if(run){
frame=min(path.a.length-1,offset+max(0,Math.floor((now()-clock)*100)))
let s=(mode==1?A:T)+' · '+path.a[frame][3]
if(Y.textContent!=s)Y.textContent=s
if(frame==path.a.length-1){
run=false
if(mode==5)mode=4
else if(mode<3&&(path.done||path.n>=9)){
if(mode==2){mode=4;D[7]=Q=shots}
else if(path.done){mode=3;D[6]=P=shots;par=path.n;D[9]=min(99999,Math.floor((now()-began)/60))}
}
return ui()
}
raf=requestAnimationFrame(paint)
}
scene(C.getContext('2d'),960,1380,path.a,frame,true)
}
function animate(i){
offset=frame=i;run=true;dots=null
try{
G.close(ac);ac=new AudioContext()
let s=ac.createBufferSource(),a=path.a.slice(i)
s.buffer=sound(24000,a,a.length/100+.5,.01,0)
s.connect(ac.destination);ac.resume();s.start()
}catch{}
clock=now();ui()
}
function reset(m){
mode=m;shots=[];dots=file=drag=null;frame=0;path=sim([]);aim=0;pow=74;ui()
}
function hit(){
if(run||mode<1||mode>2||path.n>=9||!pow)return
shots.push(pow*720+aim)
if(mode==1){began??=now();D[8]=++Z}
let i=path.a.length
path=sim(shots);animate(i)
}
function guide(){
let a=sim([...shots,pow*720+aim]).a.slice(path.a.length+1),l=0
dots=[]
for(let i=1;i<a.length&&dots.length<9;i++){
if(a[i][6]||!a[i][5])break
l+=len(a[i][0]-a[i-1][0],a[i][1]-a[i-1][1])
if(l>8){dots.push(a[i]);l=0}
}
Y.textContent=(aim>360?aim-720:aim)/2+'° · fuerza '+pow+'%'
paint()
}
function build(){
set(mode==4?[...guest?[A,T,H+1,W+par,E+path.n]:[T,A,H+1,E+path.n,W+par],[],[],[],0]:['','',1,0,0,[],[],[],0])
began=null;L.value=A;R.value=T;sel=-1;reset(0)
}
M.onclick=build
function button(s,f){
let e=document.createElement('button')
e.textContent=s;e.onclick=f;/^send (it|sc)/.test(s)?N.prepend(e):N.append(e);return e
}
function ui(){
N.replaceChildren();info.textContent='';box.hidden=true
let edit=!mode,b=mode==1,over=mode==4
$('section').hidden=!edit
M.hidden=edit||run||b||mode==5
M.textContent=over?'haz uno para '+(guest?T:A):'haz uno'
let line='hoyo '+H+' · par '+par+'\n'+A+' lo logró en '+Z+(Z==1?' golpe':' golpes')+(D[9]?' en '+D[9]+' min':'')
if(H>1||over)line+='\n'+A+' '+(W+(over?par:0))+' · '+T+' '+(E+(over?path.n:0))+' en total'
if(run)line='rodando…'
else if(edit){
line='toca para colocar · arrastra para mover · arrastra el borde para girar'
button('fijar el par',()=>{
let a=[L,R].map(e=>e.value.trim())
if(a.some(s=>!s||G.letters(s).length>16))return info.textContent='los dos nombres · hasta 16 letras cada uno'
if(G.write([...a,H,W,E,B,...Array(2).fill(Array(9).fill(72719)),1e9,99999]).length>=900)return info.textContent='nombres más cortos, por favor'
D[0]=A=a[0];D[1]=T=a[1];reset(1);C.focus()
})
button('añadir',()=>{
if(B.length==9)return info.textContent='caben nueve piezas'
for(let y of [238,160,316,196,274])for(let x of [160,80,240])
if(B.every(([,a,b])=>len(x-a,y-b)>50)){
sel=B.push([S.selectedIndex,x,y,0])-1;ui();C.focus();return
}
info.textContent='toca un espacio libre'
})
if(sel>=0){
button('girar',()=>{let q=B[sel];q[3]=(q[3]+45)%720;paint()})
button('quitar',()=>{B.splice(sel,1);sel=-1;ui()})
}
}else if(mode==5)button('ver a '+T,()=>animate(0))
else if(b||mode==2){
line=(b?'fija el par · '+Z+(Z==1?' golpe':' golpes')+' hasta ahora':line)+'\n'+(b?A:T)+' '+path.n+' · '+(path.n>=9?'otro intento para fijar el par':path.a.at(-2)?.[5]==0?'al agua · un golpe más':'arrastra hacia atrás desde el centro y suelta')
if(b){
button('desde cero',()=>reset(1))
button('editar',()=>reset(0))
}
}else{
if(over){
line=T+' '+path.n+' · par '+par+' · '+(path.done?path.cat?'el gato tuvo algo que ver.':path.n==1?'¡hoyo en uno!':'¡entró!':'yo la recojo. lindo paseo.')+'\n'+line
button('volver a ver',()=>animate(0))
}else button('editar',()=>reset(0))
button(over?(guest?'compartir repetición':'enviar resultado'):'enviar',()=>{
let s=G.write(D)
if(s.length>=900)return info.textContent='nombres más cortos, por favor'
G.send(location.origin+'/es/putt/you/#'+s,{info,box})
})
film=button(file?'enviar o guardar':'en video',record)
}
Y.textContent=bad||line;bad='';paint()
}
L.oninput=R.oninput=()=>{T=R.value;paint()}
const point=e=>{
let a=C.getBoundingClientRect()
return [r((e.clientX-a.left)*320/a.width),r((e.clientY-a.top)*460/a.height)]
}
C.onpointerdown=e=>{
if(!e.isPrimary||e.button||drag||run||busy||mode>2||path.n>=9)return
let [x,y]=point(e)
C.setPointerCapture(e.pointerId)
drag={x,y,id:e.pointerId,aim,pow}
if(mode)return
let l=50,j=-1
B.forEach(([,u,v],i)=>{let d=len(x-u,y-v);if(d<l){j=i;l=d}})
if(j<0){
if(B.length==9){info.textContent='caben nueve piezas';drag=null;return}
j=B.push([S.selectedIndex,x,y,0])-1;l=0
}
sel=j;drag.spin=l>27
drag.q=B[j].slice()
drag.a=angle(x-B[j][1],y-B[j][2])
C.onpointermove(e);ui()
}
C.onpointermove=e=>{
if(e.pointerId!=drag?.id)return
let [x,y]=point(e),u=drag.x-x,v=drag.y-y
if(mode){
pow=K(r(len(u,v)*.84),0,100);aim=angle(u,v)
if(pow>=4)guide()
else{dots=null;paint()}
}else{
let q=B[sel],[j,a,b,o]=drag.q
if(drag.spin)q[3]=(o+angle(x-a,y-b)-drag.a+720)%720
else{
move(a-u,b-v)
}
paint()
}
}
function cancel(){
if(drag){
aim=drag.aim;pow=drag.pow;drag=dots=null;ui()
}
}
C.onpointercancel=C.onlostpointercapture=e=>{if(e.pointerId==drag?.id)cancel()}
C.onpointerup=e=>{
if(e.pointerId!=drag?.id)return
C.onpointermove(e)
if(mode&&pow<4)return cancel()
drag=null
if(mode)hit()
}
function move(x,y){
let q=B[sel],w=[44,44,33,33,33,46,16,21][q[0]]
q[1]=K(x,28+w,292-w);q[2]=K(y,60+w,432-w)
if(abs(q[1]-160)<w+13)q[2]=K(q[2],108+w,383-w)
}
C.onkeydown=e=>{
if(run||busy||drag||mode>2||path.n>=9)return
let i=['ArrowLeft','ArrowRight','ArrowDown','ArrowUp',' ','Enter'].indexOf(e.key)
if(i<0)return
e.preventDefault()
if(!mode){
if(sel<0)return
if(i>3)sel=(sel+1)%B.length
else move(B[sel][1]+[-5,5,0,0][i],B[sel][2]+[0,0,5,-5][i])
ui();Y.textContent=names[B[sel][0]]+' · '+B[sel].slice(1,3).join(', ');return
}
if(i>3){if(!e.repeat)hit();return}
let h=(i%2?1:-1)*(e.shiftKey?10:1)
if(i<2)aim=(aim+h+720)%720
else pow=K(pow+h,1,100)
guide()
}
const opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
async function record(){
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.download=file.name;a.href=URL.createObjectURL(file);a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),30000);return
}
if(!movie)return info.textContent='prueba con el enlace'
busy=document.body.inert=true
try{
let m=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>PUTT.draw(c,t,1080,1350),onProgress:p=>film.textContent=r(p*100)+'%'})
file=new File([m.blob],'putt.mp4',{type:'video/mp4'})
film.textContent='enviar o guardar'
}catch{film.textContent='reintentar'}
finally{busy=document.body.inert=false}
}
function open(d){
if(!Array.isArray(d)||d.length!=9&&d.length!=10||G.write(d).length>=900)throw 0
set(d)
const ok=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b
if(!ok(d[9]??0,0,99999)||[A,T].some(s=>typeof s!='string'||!s.trim()||G.letters(s).length>16)||![W,E,Z].every(n=>ok(n,0,1e9))||!ok(H,1,1e8)||!Array.isArray(B)||B.length>9||B.some(q=>!Array.isArray(q)||q.length!=4||q.some((x,i)=>!ok(x,0,[7,292,432,719][i])))||[P,Q].some(a=>!Array.isArray(a)||a.length>9||a.some(n=>!ok(n,720,72719))))throw 0
let p=sim(P)
if(!p.done||Z<P.length)throw 0
par=p.n;path=sim(Q)
if(Q.length&&!path.done&&path.n<9)throw 0
guest=Q.length;mode=guest?5:2;shots=[];frame=0
}
let sample=['jo','sam',1,0,0,[[0,157,238,0],[4,242,190,0],[7,93,306,670],[1,82,159,670],[6,217,325,0],[3,68,233,0]],[53960,43883],[],7]
try{open(location.hash||location.pathname.includes('/you/')?G.read():sample)}
catch{bad="falta parte del enlace. igual hay regalo.";open(sample)}
G.nap(()=>{cancel();dots=null;G.close(ac);cancelAnimationFrame(raf)},g=>{clock+=g;paint()})
window.onhashchange=()=>location.reload()
ui()
})()
