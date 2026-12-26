/* A drawing in crayon that draws itself again: somebody, usually small, draws with a finger, and whoever gets it watches every line go down in the order and at the pace it was made, pauses and all. There’s a note on the back in ballpoint. They put it up on their own fridge with a magnet and a gold star, and send that back. The crayons wear down as they’re used, which is how the whole drawing fits in the link. Nothing is uploaded or kept: pointcast.xyz/crayon/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),A=$('nav'),Y=$('#say'),N=$('input'),W=$('textarea'),F=$('#film'),I=$('#status'),B=$('#link'),P=$('#pic'),M=$('#new'),calm=matchMedia('(prefers-reduced-motion:reduce)'),
{min,max,round,sin,cos,hypot,PI}=Math,K=x=>min(1,max(0,x)),now=()=>performance.now()/20,
abc='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',
inks='db3029 f9891c ffc913 16844a 185ebe 813e98 894120 28202a'.split(' '),
colors='red orange yellow green blue purple brown black'.split(' '),
papers=['#fff1c8','#a9dfed','#ffc5ba','#bbdfa4'],
places=['red button','blue button','lemon','tape'],
shapes=[
'12 6 19 6 24 12 23 20 16 24 8 21 5 15 9 8 14 6|14 3 13 -3|23 5 27 0|27 14 33 13|25 23 30 28|15 27 16 33|5 23 1 28|2 14 -4 14|5 4 0 0',
'0 17 17 -1 35 17 22 16 10 17 0 17|3 18 5 45 30 44 30 18|12 44 11 31 18 30 18 44|21 24 26 23 26 28 21 28 21 24',
'33 12 40 4 38 11 34 13 33 20 14 19 11 13 5 13 0 9 3 6 9 7 14 3 19 12 33 12|16 10 12 1 19 5|10 8 10 9|14 17 10 32 7 32|19 19 16 33|23 19 21 31|26 19 26 33 23 33|29 18 32 31|33 17 38 30 36 31',
'1 9 6 4 9 1 15 3 17 9 15 15 7 17 1 12 1 7|5 8 5 9|12 7 12 8|6 12 10 13 13 11|9 17 11 36 3 47|11 36 21 46|10 21 -4 27|10 21 24 15',
'15 9 8 2 2 3 0 10 3 18 16 30 29 15 31 6 26 2 20 3 15 9']
let D,pts,used,total,c,mode,k=4,hand,base,raw,epoch,raf,ac,back,turn,roll,was,stamp,xx,yy,file,png,busy,movie,bad='',undo=[],wear
const dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
function encode(j,l){
let s='.'+j,t=total
for(let [x,y,u] of l){
let r=max(0,round(u-t)),v=x*2048+y*16+min(15,r)
s+=abc[v>>12]+abc[v>>6&63]+abc[v&63]+(r<15?'':r.toString(36)+'~')
t+=r
}
return s
}
function scan(){
pts=[];used=inks.map(()=>0);total=0
for(let s of D[1].split('.').slice(1)){
let j=+s[0]
if(!inks[j]||s.length<4)throw 0
used[j]+=s.length+1
for(let i=1;i<s.length;){
let v=0,f=i==1
for(let h=0;h<3;h++){
let a=abc.indexOf(s[i++])
if(a<0)throw 0
v=v*64+a
}
let dt=v&15
if(dt==15){
let n=s.indexOf('~',i)
if(n<=i||!/^[a-z0-9]+$/.test(s.slice(i,n)))throw 0
dt=parseInt(s.slice(i,n),36);i=n+1
}
total+=Math.min(dt,f?14:24)
if(total>1e9)throw 0
pts.push([v>>11,v>>4&127,total,j,f])
}
}
}
function add(j,l){
let s=encode(j,l)
if(D[1].length+s.length>2000||used[j]+s.length>960)return false
D[1]+=s;scan();return true
}
function shape(n,x,y,z,j,s=shapes[n]){
let old=D[1]
for(let path of s.split('|')){
let a=path.split(' ').map(Number),l=[],t=pts.length?max(total+8,mode==3&&D[1]==old?now()-epoch:0):0
for(let i=0;i<a.length;i+=2){
let p=[round(127*K((x+a[i]*z)/127)),round(127*K((y+a[i+1]*z)/127))]
if(i)t+=1+dist(l.at(-1),p)*.53
l.push([...p,t])
}
if(!add(j,l)){D[1]=old;scan();return false}
}
return true
}
function sample(){
D=[0,'','the dog has been given extra legs so he can get here sooner.','jo, 6',-1,''];scan()
shape(0,89,4,.98,2)
shape(1,4,28,1.34,4)
shape(3,62,41,1.04,5,shapes[3].split('|').slice(0,6).join('|')+'|10 21 -1 25 -13 21 -20 9 -18 -2|10 21 27 28 46 25 48 9 45 -3')
shape(0,42,27,1,0,'1 11 2 0 65 1 67 13 1 11|33 0 34 12|33 1 24 -4 24 -9 30 -8 33 0 38 -11 42 -8 42 -4 33 1')
shape(2,80,84,1.08,6)
shape(0,0,0,1,3,'2 96 22 94 40 95 48 92 57 96 72 95 87 97|4 100 11 93 15 99 24 96 27 99|42 97 39 104 42 101 51 100')
}
function tile(n){let a=document.createElement('canvas');a.width=a.height=n;return a}
let paper=tile(1536),g=paper.getContext('2d'),seed=1,R=()=> (seed=seed*16807%2147483647)/2147483647,
wax=[...inks,'683521'].map((f,i)=>{
let b=tile(192),a=b.getContext('2d'),d=a.createImageData(192,192)
seed=49
for(let j=0;j<d.data.length;j+=4){
let v=R()
d.data.set([parseInt(f.slice(0,2),16),parseInt(f.slice(2,4),16),parseInt(f.slice(4),16),i==8?v*36:v<.19?6:60+185*R()],j)
}
a.putImageData(d,0,0)
let p=g.createPattern(b,'repeat');p.setTransform(new DOMMatrix().scale(.17));return p
})
g.scale(12,12);g.lineCap='round'
let cached
function sheet(t){
let id=t===Infinity?D[0]+D[1]:null
if(id&&id==cached)return
cached=id
g.fillStyle=papers[D[0]];g.fillRect(0,0,128,128);g.fillStyle=wax[8];g.fillRect(0,0,128,128)
let last
seed=123
for(let p of pts){
let [x,y,u,j,f]=p,a=f?p:last
if(t<a[2]){
if(last&&last[3]==j&&a[2]-last[2]<24){
let v=K((t-last[2])/(a[2]-last[2]))
return [last[0]+v*(x-last[0]),last[1]+v*(y-last[1])-4*sin(PI*v),j]
}
break
}
let dt=u-a[2],r=dt?K((t-a[2])/dt):1,h=dist(a,p),w=1.45+2*K((dt+1)/(h+2))
x=a[0]+.5+(x-a[0])*r;y=a[1]+.5+(y-a[1])*r
if(h||f){
g.strokeStyle=g.fillStyle=wax[j];g.lineWidth=w
g.beginPath();g.moveTo(a[0]+.5,a[1]+.5);g.lineTo(x+.01,y);g.stroke()
for(let i=0;i<h*r;i++){
let b=i/h
g.fillRect(a[0]+(p[0]-a[0])*b+(R()-.41)*w*1.6,a[1]+(p[1]-a[1])*b+(R()-.41)*w*1.6,.14+R()*.54,.37)
}
}
last=p
if(t<u)return [x,y,j]
}
}
const brown='#421f2a',milk='#ffefd2'
function at(x,y,r=0,z=1){c.save();c.translate(x,y);c.rotate(r);c.scale(z,z)}
function pop(){c.restore()}
function b(f,x,y,w,h,r=0){c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function dot(f,x,y,r){b(f,x-r,y-r,r*2,r*2,r)}
function say(s,y,n=8,w=115,f='#193773'){
c.direction=G.way(s);c.textAlign='center';c.fillStyle=f;c.font='italic '+n+'px "Bradley Hand",Noteworthy,Georgia,serif'
c.fillText(s,0,y,w)
}
function lines(s,y,n,w){
let a=G.letters(s.trim().replace(/\s+/g,' ')),l=[]
while(a.length){
let i=a.lastIndexOf(' ',21)
l.push(a.splice(0,a.length<=21||i<14?21:i+1).join('').trim())
}
l.forEach((s,i)=>say(s,y+n*1.22*(i-(l.length-1)/2),n,w))
}
const left=j=>K(min(1-used[j]/960,(2000-D[1].length)/510))
function stick(j,x,y,r){
let f='#'+inks[j],l=1-(1-left(j))*wear,h=11+(j?25:14)*l
at(x,y,r)
b('#32182d66',-4,5,11,h-1,3)
b(f,-5,4,10,h-4,1)
c.fill(new Path2D('M-5 5L-2 0L1 0L5 5'))
b('#ffeab945',-5,7,10,h-9)
for(let y of [8,h-4])b('#3d1430a8',-5,y,10,1)
b('#fff6',-3,4,1.4,h-5)
b('#35183246',3,5,2,h-5)
if(h>18){
at(0,(h+5)/2,PI/2)
b('#311f36ab',-5,-2.5,10,5,2)
say('wax',1,3.5,8,milk);pop()
}
if(!j){
b('#9e171d',-5,h-2,10,3,1)
b(f,-3,h,5,2)
}
pop()
}
const spot=()=>['left','middle','right'][(D[4]>>2)%3]
function scene(ctx,w,h,t,flip=0,mount=false,entry=1){
c=ctx
let [p,,note,name,m,reply]=D,f=max(0,m)%4,desk=f==3,
z=min(w/152,h/190),tip=sheet(t),v=K((t-total)/max(1,total)*19)
wear=K(t/max(1,total))
if(!tip&&t>=total&&v<1){let [x,y,,j]=pts.at(-1);tip=[x+(2+17.7*j-x)*v,y+(139-y)*v,j]}
at(w/2,h/2,0,z);c.translate(-76,-95)
b('#ad5740',-300,-300,800,800)
for(let y=-10;y<210;y+=45){
b('#683145',-50,y,255,1)
for(let j=0;j<60;j++)b(j%2?'#ffbc602d':'#74233033',sin(j*6+y)*155,y+j*.74,77,.37)
}
if(mount){
b(desk?'#efba80':'#275467',0,0,152,190)
if(desk){
b(brown,0,153,152,37)
b('#a63832',17,119,28,36,5)
for(let i=0;i<3;i++)stick(i+2,21+i*9,99+i*4,.1*i)
b('#164553',16,123,30,33,4)
b(brown,107,98,4,55);b(brown,94,151,29,4)
b('#df4933',89,94,40,15,6)
}else{
b('#95cabe',5,3,142,212,12)
b('#cbebcd',11,6,129,2,1)
b('#38525a',5,33,142,3)
for(let y of [13,44]){b('#53767a',9,y,6,y==13?17:51,3);b(milk,10,y,2,y==13?15:48)}
b('#207673',105,16,31,10,5)
at(45,124,.15);b(milk,-19,-14,38,35)
for(let i=0;i<4;i++)b('#6b7a9b',-14,i*5-4,26-i*3,.7)
dot('#f0523b',0,-11,5);pop()
}
at(78+(m<0?0:(m>>2)%3-1)*18,desk?60:85,-.064,.71)
}else at(76,74)
let a=cos(flip*PI)
c.scale(Math.abs(a),1)
b('#32162b55',-62,-61,129,129)
if(a>=0)c.drawImage(paper,-64,-64,128,128)
else{
b(papers[p],-64,-64,128,128)
c.globalAlpha=.08;c.scale(-1,1);c.drawImage(paper,-64,-64,128,128);c.scale(-1,1);c.globalAlpha=1
c.rotate(-.064)
lines(note,-6,8,114);say(name,46,10)
}
if(!entry&&t==-1){c.rotate(-.09);say('a drawing for you',-5,11);say(name,13)}
if(mount){
if(desk)for(let j of [-1,1]){
at(49*j,-60,.48*j);b('#fff7d4aa',-24,-7,48,14);pop()
}else{
dot('#53243a66',2,-57,10)
dot(['#d93830','#224b94','#ffab00'][f],0,-60,10)
dot('#fff9',-3,-64,3)
}
if(m>=12){
at(51,-47,.25)
c.fillStyle='#d78908'
for(let i=0;i<2;i++){c.fill(new Path2D('M0 -17L4 -5L17 -5L7 3L10 16L0 9L-11 16L-7 3L-17 -5L-4 -5Z'));c.translate(-1,-2);c.fillStyle='#ffdc32'}
pop()
}
}
pop()
if(mount){
b(milk,4,158,144,29,3)
at(76,173);lines(reply||name||'look what came.',2,6,137);pop()
}else{
for(let j=0;j<8;j++){
if(j==tip?.[2])continue
let x=14+17.7*j,v=mode==3&&!busy&&was==j&&!calm.matches?K(1-(now()-roll)/28):0
let y=mode==3&&!busy&&j==k?142:149,e=K(1-entry+j*.05)
if(y==142)b('#fff5',x-8,140,16,48,5)
stick(j,x+3*sin(14*v)*v,y+70*e,.09*sin(j*13)+v*.21+e*sin(8*e))
if(!j){at(13,181+70*e,.3);b('#bd2426',-5,-4,10,8,1);b('#f54',-4,-5,4,7);pop()}
}
if(tip)stick(tip[2],12+tip[0],10+tip[1],(-.78+.08*sin(t))*(1-v))
}
pop()
}
function sound(rate,video=true){
let dur=video?6.8:min(10.3,total/50),b=new AudioBuffer({sampleRate:rate,numberOfChannels:1,length:round((video?12:dur+1.3)*rate)}),x=b.getChannelData(0),r=7,v=0,
time=t=>round(rate*(.68+t*dur/max(1,total)))
for(let i=0;i<pts.length;i++){
let p=pts[i],a=p[4]?p:pts[i-1],n=time(a[2]),l=time(p[2])-n
if(p[4])l=rate*.024|0
else if(!dist(a,p))continue
for(let j=0;j<l;j++){
let s=(r=r*16807%2147483647)/1073741824-1
v+=.24*(s-v)
x[n+j]+=(v-.08*s)*.46*(.68+.28*sin((n+j)*420/rate))*K(min(j,l-j)*1800/rate)
}
}
for(let j=0;j<rate*.14;j++){
let t=j/rate
x[time(total)+round(.34*rate)+j]+=.11*sin(1850*t)*Math.exp(-46*t)
}
return b
}
window.CRAYON={seconds:12,sound,draw:(c,t,w,h)=>scene(c,w,h,(t-.68)/6.8*max(1,total),K((t-7.6)*1.6)-K((t-9.8)*1.6),t>10.11,K(t*2.4)*1.4)}
let start,dur,side,preview
function paint(){
cancelAnimationFrame(raf)
if(document.hidden||busy)return
let u=now(),a=mode==1?(u-start)/50:20,r=calm.matches?1:K((u-turn)/21)
if(mode==1&&a>dur+1.1){epoch=u-total;return ui(preview?3:2)}
scene(C.getContext('2d'),912,1140,mode==0?-1:mode==1?a<.68?-1:calm.matches?Infinity:(a-.68)*max(1,total)/dur:Infinity,back?r:1-r,mode>=4,mode==0?0:calm.matches?1.4:K(a*2.4)*1.4)
if(mode==1||r<1||u-roll<29)raf=requestAnimationFrame(paint)
}
function watch(){
preview=mode==3
if(calm.matches)return ui(preview?3:2)
start=now();dur=max(.1,min(10.3,total/50))
ui(1)
try{
G.close(ac);ac=new AudioContext();ac.resume().catch(()=>{})
let b=ac.createBufferSource()
b.buffer=sound(24000,false);b.connect(ac.destination);b.start()
}catch{}
}
function button(s,f){
let b=document.createElement('button')
b.textContent=s;b.onclick=f;A.append(b);return b
}
function menu(label,l,i,f){
let a=document.createElement('select')
a.setAttribute('aria-label',label)
l.forEach(s=>a.add(new Option(s)))
a.selectedIndex=i;a.onchange=()=>{f(a.selectedIndex);if(mode==4)Y.textContent=describe();fresh();paint()}
A.append(a);return a
}
function fresh(){
file=png=null;F.textContent='as a video';P.textContent='keep picture'
I.textContent='';B.hidden=true
}
function describe(){
let m=D[4],j=m%4
return (j==3?'taped above the desk':places[j]+' magnet on the fridge')+' · '+spot()+(m>=12?' · gold star':'')+(mode==5&&D[5]?' · '+D[5]:'')
}
function flip(){
back=!back;turn=now();ui(mode,true)
}
function ui(n,same=false){
if((mode>=4)!=(n>=4)){png=null;P.textContent='keep picture'}
mode=n;hand=null;A.replaceChildren()
if(!same){back=false;turn=-50}
let make=n==3,put=n==4,m=D[4],j=m%4
M.hidden=n==1;M.textContent=make?'watch it':'draw one'
P.hidden=n<2
$('#out').hidden=!make&&!put
$('section').hidden=!put&&!(make&&back)
N.hidden=put;N.value=D[3]
W.value=D[put?5:2];W.placeholder=put?'send a line back':'a note on the back'
W.setAttribute('aria-label',W.placeholder)
Y.textContent=bad||(n==0?'a drawing for you '+D[3]:n==1?'drawing…':n>=4?describe():back?make?'ballpoint':D[2]+' '+D[3]:make?'draw with '+colors[k]:D[2]?'there’s a note on the back.':'')
bad=''
if(n==0)button('watch it',watch)
if(n==2||make)button(back?'front':make?'note on back':'turn over',flip)
if(make&&!back){
button('undo',()=>{let u=undo.pop();if(u==null)return;if(Array.isArray(u))[D[1],xx,yy]=u;else D[1]=u;scan();fresh();epoch=now()-total;paint()})
menu('paper',['cream','sky','peach','leaf'],D[0],i=>D[0]=i)
menu('crayon',colors,k,pick)
let a=menu('shape',['sun','house','dog','person','heart'],stamp,i=>stamp=i)
button('stamp',()=>{
let i=a.selectedIndex,s=D[1]
if(!shape(i,xx,yy,.86,k))return full()
undo.push([s,xx,yy]);xx=xx>55?9:xx+41;if(xx==9)yy=yy>45?9:yy+38;epoch=now()-total;fresh();paint()
})
}
if(n==2||n==5){
button('watch again',watch)
if(n==2)button(m<0?'put it up':'see it up',()=>{if(m<0){D[4]=4;fresh();ui(4)}else ui(5)})
}
if(put){
menu('put it up',places,j,v=>D[4]+=v-D[4]%4)
menu('where',['left','middle','right'],m%12>>2,v=>{D[4]+=4*(v-(D[4]%12>>2))})
button(m>=12?'take off star':'gold star',()=>{D[4]+=D[4]>=12?-12:12;fresh();ui(4)})
button('back',()=>{D[4]=-1;fresh();ui(2)})
}
paint()
}
function pick(j){
was=k;roll=now();k=j;Y.textContent='draw with '+colors[k]
}
M.onclick=()=>{
if(mode==3)return D[1]?watch():check()
D=[0,'','','',-1,''];scan();fresh();undo=[];xx=yy=9;stamp=0;ui(3)
}
function full(){I.textContent='down to a stub. try another colour or undo.'}
function point(e){
let r=C.getBoundingClientRect()
return [(e.clientX-r.left)*152/r.width-12,(e.clientY-r.top)*190/r.height-10]
}
function ink(e){
let p=point(e).map(x=>round(127*K(x/127))),t=e.timeStamp/20-epoch,
a=raw.at(-1),b=raw.at(-2)
if(a&&!dist(a,p))return
if(t>total+14){epoch+=t-total-14;t=total+14}
if(a&&t-a[2]>9)raw.push([a[0],a[1],t-1])
else if(b&&dist(b,a)<15&&dist(b,a)+dist(a,p)-dist(b,p)<.36&&t-b[2]<11)raw.pop()
raw.push([...p,t])
let old=D[1]
D[1]=base;scan()
if(!add(k,raw)){D[1]=old;scan();hand=null;full()}
}
document.addEventListener('click',e=>{if(hand!=null)e.stopPropagation()},true)
C.onpointerdown=e=>{
if(busy||mode==1||mode>=4||hand!=null||e.button||max(e.width,e.height)>38)return
let [x,y]=point(e)
side=null
if(mode==3&&!back){
if(y>129){let j=round((x-2)/17.7)
if(inks[j]){pick(j);A.querySelectorAll('select')[1].selectedIndex=j;paint()}
return}
if(min(x,y)<0||max(x,y)>=128)return
fresh();base=D[1];raw=[]
if(!base)epoch=e.timeStamp/20
}else side=x
C.setPointerCapture(e.pointerId);hand=e.pointerId
if(side==null){ink(e);if(base!=D[1])undo.push(base);paint()}
}
C.onpointermove=e=>{
if(hand!=e.pointerId||side!=null)return
if(max(e.width,e.height)>38){hand=null;D[1]=undo.pop();scan();paint();return}
let a=e.getCoalescedEvents?.()
for(let v of a?.length?a:[e]){if(hand==null)break;ink(v)}
cancelAnimationFrame(raf);raf=requestAnimationFrame(paint)
}
C.onpointerup=C.onpointercancel=C.onlostpointercapture=e=>{
if(hand!=e.pointerId)return
hand=null
if(e.type=='pointerup'){
if(mode==0)return watch()
if(side!=null)return flip()
ink(e)
}
paint()
}
function edit(){
D[mode==4?5:2]=W.value;D[3]=N.value
fresh();paint()
}
W.oninput=N.oninput=edit
function valid(){
let [p,s,n,a,m,r]=D
return Number.isInteger(p)&&papers[p]&&Number.isInteger(m)&&m>=-1&&m<24&&typeof s=='string'&&s.startsWith('.')&&s.length<=2000&&[n,a,r].every((x,i)=>typeof x=='string'&&G.letters(x).length<=[90,22,55][i])
}
function check(){
if(!D[1])return I.textContent='a little drawing first'
if(!valid())return I.textContent=mode==4?'up to 55 letters':'note up to 90 letters · name 22'
return ''
}
$('#send').onclick=()=>{
if(check())return
let s=G.write(D)
if(s.length>(mode==4?3400:3100))return I.textContent='a little shorter, please'
G.send(location.origin+'/crayon/you/#'+s,{info:I,box:B})
}
async function save(f){
let files=[f]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(f);a.download=f.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
P.onclick=()=>{
if(png)return save(png)
if(!D[1])return check()
let up=mode>=4,a=paper,s=JSON.stringify(D)
if(up){
a=tile(1216);a.height=1520
scene(a.getContext('2d'),1216,1520,Infinity,0,true)
}else sheet(Infinity)
a.toBlob(b=>{
if(up)a.width=0
if(s!=JSON.stringify(D)||up!=(mode>=4))return
if(!b)return I.textContent='try again'
png=new File([b],'crayon.png',{type:b.type})
P.textContent='send or save'
})
}
const opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
F.onclick=async()=>{
if(file)return save(file)
if(check())return
if(!movie)return I.textContent='try the link instead'
busy=document.body.inert=true
try{
let r=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>CRAYON.draw(c,t,1080,1350),onProgress:p=>F.textContent=round(p*100)+'%'})
file=new File([r.blob],'crayon.mp4',{type:'video/mp4'})
F.textContent='send or save'
}catch{F.textContent='try again'}
finally{busy=document.body.inert=false;paint()}
}
if(location.hash||location.pathname.includes('/you/'))try{
D=G.read()
if(!Array.isArray(D)||D.length!=6||!valid())throw 0
scan()
}catch{sample();bad="part of this link is missing. here's one anyway."}
else sample()
G.nap(()=>{hand=null;cancelAnimationFrame(raf);G.close(ac);ac=null},()=>ui(mode==1?preview?3:0:mode,true))
onhashchange=()=>location.reload()
ui(D[4]<0?0:5)
})()
