/* A plate of cut fruit, left outside somebody’s door. In a lot of houses that’s how people say sorry, or i know you’re up late. Somebody picks up to four fruits and cuts them with a thumb, as unevenly as they like: an apple turns into rabbits, a mango turns inside out. Whoever gets it hears two feet stop in the hall, a quiet knock, and a plate being put down. They eat it a piece at a time and put the plate back outside the door, and that’s the whole answer. Words are allowed but they aren’t needed. It’s all in the link and nowhere else: pointcast.xyz/fruit/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,C=$('canvas'),N=$('nav'),S=$('#say'),W=$('input'),box=$('#link'),info=$('#status'),M=$('#make'),
{sin,cos,min,max,abs,PI,exp,hypot,round}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
names='apple orange mango pear persimmon watermelon kiwi pomegranate'.split(' '),
abc='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',
red='#cf263f',ink='#402131',milk='#fff5cd',blue='#214691',gold='#ffc334',
skin=[red,'#f97414','#db6921','#a9b842','#f45719','#187259','#905237','#a51d3c'],
flesh=[milk,'#ffaf18',gold,'#fff5bb','#ff841b','#ff4850','#bccc34','#ffd5ad'],
limit=k=>k==7?9:5,
code=p=>p.map(x=>abc[min(63,max(0,round(x/4)+32))]).join(''),
sample=[[[0,'YGYo'+'oGoq'],[2,'ZGZo'+'mEmu'+'EZtZ'+'Imxm'],[1,'GGyy'+'GyyG'],[6,'Ag_g']],1,'',-1]
let v=sample,a,c,t=0,state=0,bad='',raf,ac,start,hand,cut,clip,file,movie,busy,hit=[],food=[],left
function pieces([k,s]){
let poly=[]
for(let i=0;i<48;i++){
let u=i*PI/24,x=cos(u),y=sin(u)
poly.push([x*(k==3?76+27*y:k==2||k==6?79:100),y*(k==5?77:100)])
}
let q=[poly]
for(let i=0;i<s.length;i+=4){
let [x,y,u,v]=[...s.slice(i,i+4)].map(j=>(abc.indexOf(j)-32)*4),
f=([a,b])=>(a-x)*(v-y)-(b-y)*(u-x)
q=q.flatMap(p=>{
let l=[],r=[],b=p.at(-1),m=f(b)
for(let a of p){
let n=f(a)
if(n*m<0){
let h=a.map((z,i)=>z+(b[i]-z)*n/(n-m))
l.push(h);r.push(h)
}
if(n>=0)l.push(a)
if(n<=0)r.push(a)
m=n;b=a
}
return l.length>2&&r.length>2&&l.length<p.length+2&&r.length<p.length+2&&(u!=x||v!=y)?[l,r]:[p]
})
}
return q.map(p=>{
let path=new Path2D(),x=0,y=0,h=0,b=p.at(-1)
for(let a of p){
path.lineTo(...a)
let d=b[0]*a[1]-b[1]*a[0]
h+=d;x+=(a[0]+b[0])*d;y+=(a[1]+b[1])*d;b=a
}
path.closePath()
return {path,x:x/(3*h),y:y/(3*h),h:h/2}
}).filter(b=>b.h>14)
}
function R(f,...p){c.fillStyle=f;c.fillRect(...p)}
function O(f,x,y,r,h=r,u=0){
c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,u,0,7);c.fill()
}
function P(f,s,w){
let p=new Path2D('M'+s)
if(w){c.lineWidth=w;c.strokeStyle=f;c.stroke(p)}
else{c.fillStyle=f;c.fill(p)}
}
function at(x,y,z=1,u=0){c.save();c.translate(x,y);c.rotate(u);c.scale(z,z)}
let pop=()=>c.restore()
function grad(y,h,...l){
let f=c.createLinearGradient(0,y,0,h)
l.forEach((x,i)=>f.addColorStop(i/(l.length-1),x));return f
}
function fruit(k){
R(grad(-100,95,flesh[k],flesh[k],skin[k]),-110,-110,220,220)
if(k==7)for(let i=0;i<113;i++){
let r=8.1*Math.sqrt(i),x=r*sin(i*2.4),y=r*cos(i*2.4)
O('#980f38',x,y,9,10);O(i%2?red:'#f53553',x,y-2,8)
O('#ffcead',x-2,y-4,3,2)
}
else if(k==1||k==4||k==6){
for(let j=0;j<(k==6?28:10);j++){
at(0,0,1,j*PI/(k==6?14:5))
P('#fff9ac88','0 0L-3 -101H3Z')
if(k!=1)O(k==6?ink:'#c34816',0,-36,k==6?2:6,k==6?5:17)
pop()
}
O(k==6?'#fff4a9':milk,0,0,k==6?21:8,k==6?30:9)
}else if(k!=2)for(let i=0;i<(k==5?11:2);i++)O(ink,55*sin(i*4+1),44*cos(i*3),4,9,i)
for(let i=0;i<115;i++)O('#fff8c64d',96*sin(i*41),96*cos(i*13),2,1)
}
let tiles=[]
function slice(k,p,h=7){
if(!tiles[k]){
let a=tiles[k]=document.createElement('canvas'),old=c
a.width=a.height=660
c=a.getContext('2d');c.translate(330,330);c.scale(3,3)
fruit(k)
let q=pieces([k,''])[0].path
for(let w of [22,16]){
c.strokeStyle=w==16?skin[k]:'#fff4ac';c.lineWidth=w;c.stroke(q)
}
c=old
}
c.fillStyle=skin[k]
for(let i=h;i>0;i-=2){at(i*.15,i);c.fill(p);pop()}
c.clip(p);c.drawImage(tiles[k],-110,-110,220,220)
c.lineWidth=3;c.strokeStyle='#ffffce88';c.stroke(p)
}
function serve(a){
return a[0].flatMap(([k,s],i)=>{
let q=pieces([k,s]),n=q.length
return q.map((p,j)=>({...p,j,n,k,i}))
})
}
function plate(a,q,live){
let n=a[0].length
O('#51213255',6,17,154)
O('#b68e79',0,6,153)
O(grad(-150,145,'#fffff6','#f9eee2','#e4cac1'),0,0,154)
for(let r of [148,144,125]){
c.beginPath();c.arc(0,0,r,0,7);c.lineWidth=r==148?4:1.5;c.strokeStyle=blue;c.stroke()
}
for(let j=0;j<36;j++){
at(0,0,1,j*PI/18)
O(blue,0,135,1.5,5,.7);O(blue,4,134,1.5,4,-.7);pop()
}
O(grad(-123,121,'#dfc9bd','#fffbed','#fff'),0,0,122)
if(live)hit=[]
q.forEach(({path,x,y,k,h,j,n:m,i},r)=>{
if(a[3]>=0?a[3]!=r+1:live&&left.has(r))return
let z=n==1?.94:n==2?.57:.48,X=n==1?0:n==3&&i==2?0:i%2?61:-61,Y=n<3?0:i<2?-60:58,
special=m>=3&&m<=5&&k<2,
f=.75+min(.43,h/27000),u=(j-(m-1)/2)
at(X,Y,z,(i%2?1:-1)*.12)
if(special){
at(8*sin(j*4),u*197/m,2.62*f/m,sin(j*37)*.13)
if(!k){
O('#c98a5c',0,6,76,27)
O(red,0,0,75,30);O(milk,0,4,76,25)
O(milk,-49,-3,32,26);O('#fff',68,-13,13)
P(red,'-60 -21Q-36 -66 17 -60Q-14 -22 -60 -13M-55 -16Q-20 -39 49 -25Q8 -3 -55 -10')
O(ink,-56,-5,4);O('#ff9880',-79,0,4)
}else{
for(let [w,f] of [[1,skin[k]],[.89,milk],[.78,flesh[k]]]){
at(0,-22,w);P(f,'-96 0Q0 142 96 0Z');pop()
}
for(let i=-2;i<=2;i++)P('#fff5bc','0 -21l'+i*23+' '+(52-i*i*6),2)
}
}else{
let dx=x*.12,dy=y*.12
let mango=k==2&&m>=6?30-hypot(x,y)/4:7
if(mango!=7){dx*=2.6;dy=dy*2.6-mango}
if(k==3){dx+=y*x/260;dy+=abs(x)*.23}
if(m>=4&&k>=4&&k<=6){
if(k==4){let f=2+cos(5*Math.atan2(y,x));dx*=f;dy*=f}
if(k==5){dx+=y*.12;dy-=x*.12}
if(k==6){let f=1+sin(j*2);dx*=f;dy*=f}
}
if(k==7){dx+=sin(j)*5;dy+=cos(j)*5}
c.translate(dx,dy)
slice(k,path,mango)
}
if(live){
let b=c.getTransform().transformPoint(new DOMPoint(special?0:x,special?0:y))
let p=new Path2D()
if(special){
let q=new Path2D()
q.ellipse(0,0,k?92:81,k?35:31,0,0,7)
p.addPath(q,c.getTransform())
}else p.addPath(path,c.getTransform())
hit.push([r,b.x/3,b.y/3,p])
}
pop()
if(special)pop()
})
if(!q.length||live&&left.size==q.length){
let s=G.letters(a[2]),l=[]
while(s.length){
let j=s.length>21?s.lastIndexOf(' ',21):0
l.push(s.splice(0,j>11?j+1:21).join('').trim())
}
let y=10*(1-l.length)
for(let x of l){
c.textAlign='center';c.fillStyle=blue;c.direction=G.way(x);c.font='italic 17px Georgia,serif';c.fillText(x,0,y+5,191);y+=21
}
}
if(q.length&&a[3]<0&&(!live||left.size<q.length)){
at(115,51,.92,-.29)
if(a[1]){
R('#91482c',-2,-105,4,132)
P(red,'0 -104H48L35 -89L48 -74H0')
O(milk,15,-89,6)
}else{
R('#9b8378',-4,-41,9,113);R('#fff',-3,-40,4,110)
for(let i=-1;i<2;i++)R('#897d83',i*6-2,-76,4,34)
R('#dedadb',-9,-47,18,10)
}
pop()
}
}
function room(ctx,w,h,a,t,o,live=false){
c=ctx
at(w/2,h/2,min(w/360,h/450));c.translate(-180,-225)
let back=a[3]>=0,d=o*(back?319:292),y=252+94*o
R('#151627',-300,-300,960,1050)
R(grad(0,261,'#311b36','#ca6542','#ffdf8b'),24,0,312,263)
R(grad(238,450,'#38263b','#191828'),0,251,360,201)
at(0,0)
P(grad(110,488,'#f19353','#ffd886','#b3553999'),'25 '+(251-214*o)+'H336L'+(348+d)+' 450H-90')
c.clip(new Path2D('M25 '+(251-214*o)+'H336L'+(348+d)+' 450H-90Z'))
for(let i=0;i<11;i++){
let x=i*45-42
P('#73373777',x+' 0L'+(2*x-180)+' 450',2)
}
for(let i=0;i<350;i++)R('#fff0a722',i*73%360,i*37%450,2,7+i%44)
for(let j of [75,144,228,337,439])R('#57203a44',0,j,360,3)
for(let j=0;j<13;j++)O('#fff3a412',111,210,31+j*16,54+j*16)
for(let j of [-1,1]){
let u=t-(j>0?.3:1),x=180+j*48-350*(1-E(u/1.1))-390*E((t-7.1-j*.32)/1.3)
at(x,249+8*j+8*E(t-2.44)-7*E(t-3),1,j*(-.13+.16*sin(u*3)*E(2-u))+.52*E((t-6.6-j*.23)*2.8))
c.scale(j,1)
let s='-20 -32H22Q15 17 31 57Q38 74 30 88Q30 101 21 97Q18 111 9 103Q4 118 -5 108Q-12 121 -20 110C-29 133 -49 119 -39 96C-54 61 -8 49 -20 -32'
P('#59213a42',s,9);P('#47233760',s,4)
P(grad(0,116,'#21162b','#402035','#572539dc'),s)
pop()
}
if(!back){
let u=E((t-4.8)*2)*(1-o)
O('#35142eae',180,251,81*u,36*u)
O('#ffecc644',180,249,72*u,22*u)
if(!o)R('#fff8bb88',24,252,312,4)
}
pop()
for(let x of [0,336]){
R('#302539',x,0,26,281);R('#533550',x+16,0,5,279);R('#151427',x,0,7,288)
}
at(23+d,0)
c.transform(1-o*.52,.001-o*.37,0,1,0,y-252)
R('#171224',0,-151,316,403)
R(grad(0,247,'#30334e','#403450','#6b4050'),5,-154,303,400)
for(let x of [24,164]){
R('#19192e',x,-72,122,279)
R('#825061',x+4,-71,117,277)
R('#29253d',x+8,-71,108,271)
R('#40334e',x+15,-72,97,265)
}
R('#ad6052',1,245,310,3)
for(let [r,f] of [[23,ink],[20,'#a16848'],[17,'#553044'],[14,'#bc7952'],[10,'#e39e63']])O(f,47,115,r)
O(milk,42,109,3)
pop()
let k=t<3.45?t-2.72:t<4?t-3.6:t-4.06
if(k>=0&&k<.38){
c.globalAlpha=1-k/.38
if(t<3.45)c.globalAlpha*=.36
for(let j of [0,9]){
c.beginPath();c.arc(91,76,11+j+k*(t<3.45?-16:54),-1,.6)
c.strokeStyle=milk;c.lineWidth=2;c.stroke()
}
c.globalAlpha=1
}
if(o){
at(0,0);c.beginPath();c.rect(23,0,d,450);c.clip()
at(170,266,.53+.37*o)
c.scale(1,.48+.47*o)
let q=live?food:serve(a)
if(!live&&!back&&a[2])q=q.slice(Math.floor(q.length*K((t-10.5)/1.55)))
plate(a,q,live);pop();pop()
}
pop()
}
function sound(rate,j=-1){
let b=new AudioBuffer({sampleRate:rate,length:rate*(j<0?14:1),numberOfChannels:1}),x=b.getChannelData(0),s=43
function add(a,f,h,l,n=0){
let z=0
for(let i=0;i<rate*l;i++){
let t=i/rate,p=t*f*6.283
z+=.28*((s=s*16807%2147483647)/1073741824-1-z)
x[i+round(a*rate)]+=h*(sin(p+.51*sin(p*1.8))*(1-n)+z*n)*exp(-5*t/l)*K(t*1400)
}
}
if(j<0){
for(let a of [1.24,1.95,7.46,8.14])add(a,89,.21,.45,.49)
for(let a of [3.6,4.06]){add(a,173,.26,.31,.24);add(a,473,.08,.12)}
for(let a of [5.3,5.39]){
add(a,98,.26,.28,.45);add(a,1458,.068,.55)
}
add(9,287,.11,.74,.43)
}else for(let i=0;i<8;i++)add(i*(.019+j*.003),310+j*74,.31,.06+.011*j,.83+.13*sin(j))
return b
}
window.FRUIT={seconds:14,sound,draw:(c,t,w,h)=>room(c,w,h,clip||v,t,E((t-8.9)/1.6))}
function play(j){
try{
ac??=new AudioContext();ac.resume().catch(()=>{})
let s=ac.createBufferSource()
s.buffer=sound(24000,j==-2?-1:j);s.connect(ac.destination)
if(j==-2)s.start(0,9,.8)
else if(j==null)s.start(0,0,8.65)
else s.start()
}catch{}
}
let ctx=C.getContext('2d'),open=0,from=0
function paint(){
if(state<5||state==8)return room(ctx,1080,1350,a,t,open,state==3)
c=ctx
at(540,675,3)
R(grad(-220,225,'#db9957','#9f513c'),-180,-225,360,450)
for(let i=0;i<180;i++)R('#4f1e301c',i*137%407-204,-225,1,60+i*29%389)
if(state==6){
O('#63353455',2,15,153)
O('#ffe498',0,0,153)
for(let j=0;j<170;j++)R('#9c4c2c22',117*sin(j*57),119*cos(j*33),17,1)
for(let {path,x,y} of pieces(cut)){
at(x*.052,y*.052,1.3)
slice(cut[0],path);pop()
}
if(hand)P('#ffffffcb',hand.x+' '+hand.y+'L'+hand.u+' '+hand.v,3)
}else plate(a,serve(a),false)
pop()
}
function fresh(){
box.hidden=true;info.textContent='';file=null
if($('#film'))$('#film').textContent='as a video'
}
function ui(n){
let active=N.contains(document.activeElement)&&document.activeElement.textContent
state=n;hand=null;N.replaceChildren();N.style.paddingTop='';fresh()
S.className=n==3||n==4?'quiet':''
W.hidden=n!=7;M.hidden=n>=5;S.textContent=''
function btn(s,fn){
let b=document.createElement('button')
b.textContent=s;b.onclick=fn;N.append(b);return b
}
if(!n){
S.textContent=bad||"there’s fruit outside your door."
btn('listen',listen)
}
if(n==2)btn('open a little',reveal)
if(n==3){
let l=food.length-left.size
if(l)btn('eat a piece',()=>eat(hit[0][0]))
S.textContent=l?names[food.find((b,i)=>!left.has(i)).k]+' · '+l+' left':a[2]||'empty plate'
if(l==1&&a[2]){
S.className=''
S.textContent=a[2]
}
if(l<=1){
if(!l&&a[2]){btn('read it',()=>G.bigger(a[2]));N.append(document.createElement('br'))}
else if(!l)N.style.paddingTop='48px'
else N.append(document.createElement('br'))
btn(l?'leave the last piece':'put the plate back',()=>{
play(8);send([a[0],a[1],'',l?hit[0][0]+1:0])
})
}
}
if(n==4)S.textContent=a[3]?'one piece of '+names[food[a[3]-1].k]+' left for you.':'a clean plate outside the door.'
if(n==5){
S.textContent='choose up to four'
names.forEach((s,k)=>btn(s,()=>{cut=[k,''];ui(6)}))
btn('back',()=>a[0].length?ui(7):reset())
}
if(n==6){
let [k,s]=cut
S.textContent=names[k]+' · '+(s.length==limit(k)*4?'ready':'swipe to cut')
if(k==7&&s.length<24)S.textContent+=' · '+(6-s.length/4)+' more'
else if(s)btn('on the plate',()=>{a[0].push(cut);ui(7)})
if(s.length<limit(k)*4)btn('slice',()=>chop('',s.length/4))
btn(s?'undo':'back',()=>{cut[1]=s.slice(0,-4);ui(s?6:a[0].length?7:5)})
}
if(n==7){
btn('send it',()=>{if(note())send(a)})
btn('as a video',film).id='film'
if(a[0].length<4)btn('more fruit',()=>ui(5))
btn(a[1]?'use a fork':'little flag',()=>{a[1]^=1;ui(7)})
btn('edit '+names[a[0].at(-1)[0]],()=>{cut=a[0].pop();ui(6)})
btn('start over',reset)
}
paint()
if(active)[...N.children].find(b=>b.textContent==active)?.focus({preventScroll:true})
}
function reset(){
cancelAnimationFrame(raf);G.close(ac);ac=null;left=new Set
a=v;food=serve(a);t=a[3]<0?0:11;open=+!!t;ui(t?4:0)
}
M.onclick=()=>{reset();a=[[],0,'',-1];W.value='';ui(5)}
function listen(){
start=now();play();ui(1);tick()
}
function tick(){
t=now()-start
if(state==1){
let s=t<1?'':t<3.6?'footsteps':t<5.3?'knock, knock':t<7?'a plate set down':'footsteps going away'
if(S.textContent!=s)S.textContent=s
if(t>=8.65)return ui(2)
if(calm.matches)t=t<1?0:t<8?2:9
}else{
open=calm.matches?1:from+(1-from)*E((t-8.65)*.9)
if(open==1)return ui(3)
}
paint();raf=requestAnimationFrame(tick)
}
function reveal(){
play(-2);from=open;start=now()-8.65;ui(8);tick()
}
function eat(i){
left.add(i);play(food[i].k);ui(3)
}
function chop(s,j){
if(j!=null){
let f=j*1.21+.4,x=sin(f),y=cos(f),d=sin(j*4)*54
s=code([-105*x+y*d,-105*y-x*d,105*x+y*d,105*y-x*d])
}
if(cut[1].length>=4*limit(cut[0])){paint();info.textContent='ready · tap on the plate';return}
let p=[cut[0],cut[1]+s]
if(pieces(p).length<=pieces(cut).length){if(j<18)return chop('',j+1);paint();info.textContent='try a little further across';return}
cut=p;play(8);ui(6)
}
function point(e){
let r=C.getBoundingClientRect()
return [(e.clientX-r.left)*360/r.width-180,(e.clientY-r.top)*450/r.height-225]
}
C.onpointerdown=e=>{
if(busy||hand||!e.isPrimary||e.button)return
let [x,y]=point(e)
C.setPointerCapture(e.pointerId)
hand={id:e.pointerId,x,y,u:x,v:y}
}
C.onpointermove=e=>{
if(hand?.id!=e.pointerId)return
let [x,y]=point(e)
hand.u=x;hand.v=y
if(state==6)paint()
if(state==2){open=E(abs(hand.x-x)/155);paint()}
}
C.onpointerup=e=>{
if(hand?.id!=e.pointerId)return
let {x,y}=hand,[u,w]=point(e)
hand=null
if(!state)listen()
else if(state==2)reveal()
else if(state==6){
let i=u-x,j=w-y,d=hypot(i,j),h=K(-(x*i+y*j)/(d*d))
if(d>10&&hypot(x+h*i,y+h*j)<131){
let f=(x*j-y*i)/d**2
chop(code([-1,1].flatMap(k=>[(j*f+k*110*i/d)/1.3,(-i*f+k*110*j/d)/1.3])))
}
else paint()
}else if(state==3&&hit.length){
let d=([,i,j])=>hypot(i-x-180,j-y-225)
let b=hit.slice().reverse().find(h=>ctx.isPointInPath(h[3],3*x+540,3*y+675))
if(b)return eat(b[0])
b=hit.reduce((a,b)=>d(a)<d(b)?a:b)
if(d(b)<23)eat(b[0])
}
}
C.onpointercancel=C.onlostpointercapture=e=>{
if(e.pointerId==hand?.id){hand=null;if(state==2)open=0;paint()}
}
W.oninput=fresh
function note(){
a[2]=W.value.trim()
if(a[2].length<1200&&G.letters(a[2]).length<=80)return true
info.textContent='up to 80 letters'
}
function send(a){
let s=G.write(a)
if(s.length>900)return info.textContent='a little shorter, please'
G.send(location.origin+'/fruit/you/#'+s,{info,box})
}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
async function film(){
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let b=document.createElement('a')
b.href=URL.createObjectURL(file);b.download=file.name;b.click();setTimeout(()=>URL.revokeObjectURL(b.href),60000);return
}
if(!movie)return info.textContent='try the link instead'
if(!note())return
busy=document.body.inert=true;clip=a
try{
let r=await movie({...opt,seconds:14,sound:sound(48000),draw:(c,t)=>FRUIT.draw(c,t,1080,1350),onProgress:p=>this.textContent=round(100*p)+'%'})
file=new File([r.blob],'fruit.mp4',{type:'video/mp4'});this.textContent='send or save'
}catch{this.textContent='try again'}
finally{busy=document.body.inert=false;clip=null}
}
if(location.hash||location.pathname.includes('/you'))try{
let d=G.read(),[q,f,s,r]=d
if(location.hash.length>901||!Array.isArray(d)||d.length!=4||!Array.isArray(q)||!q.length||q.length>4||q.some(b=>!Array.isArray(b)||b.length!=2||!Number.isInteger(b[0])||!names[b[0]]||typeof b[1]!='string'||!/^([\w-]{4})+$/.test(b[1])||b[1].length>4*limit(b[0])||pieces(b).length<2)||![0,1].includes(f)||typeof s!='string'||G.letters(s).length>80||!Number.isInteger(r)||r< -1||r>serve(d).length)throw 0
v=d
}catch{bad="part of this link is missing. here's one anyway."}
G.nap(()=>{hand=null;cancelAnimationFrame(raf);ac?.suspend().catch(()=>{})},g=>{ac?.resume().catch(()=>{});start+=g;if(state==1||state==8)tick();else paint()})
window.onhashchange=()=>location.reload()
reset()
})()
