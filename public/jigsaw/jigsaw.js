/* A jigsaw of twelve, twenty-four or forty pieces with somebody’s words in the picture. One piece is missing until they look under the coffee cup, and there are more words on the back of it. How far they got is kept on their phone: pointcast.xyz/jigsaw/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),F=$('#film'),H=$('footer'),info=$('#status'),box=$('#link'),[A,B]=D.querySelectorAll('select'),[U,V]=D.querySelectorAll('input'),{min,max,sin,cos,abs,round,hypot}=Math,K=(v,n=1)=>min(n,max(0,v)),E=t=>K(t)**2*(3-2*K(t)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)')
let pairs=`wish you were here|i saved you a chair
you did it|i knew you would
happy birthday|the corner with the most icing
come home|the kettle is on
sunday at ours|bring the dog
i miss you|especially at six
good luck|call me after
we made it|with bits left over
thank you|even for the washing up
see you soon|third bench from the end
you were right|keep this as proof
for my sister|put the radio on
one more chapter|then lights out
guess what|i got the job
a day off|leave the dishes
meet me here|same time next year
remember this|we missed two trains
i kept your place|right by the window
nice work|now for some cake
hello dad|found your glasses`.split('\n')
function fill(e,s){s.split('|').forEach(x=>e.add(new Option(x)))}
fill(A,'harbor market|sunday kitchen|bookshelf|garden after rain|night train|beach|snowed-in street|workshop')
fill(B,'quick · 12|proper · 24|a rainy day · 40')
let idea=0
function cut(s){return G.letters(s).slice(0,40).join('')}
let data=[0,0,...pairs[0].split('|')],bad=''
if(location.hash||location.pathname.includes('/you/'))try{
let a=G.read()
if(!Array.isArray(a)||a.length!=4||a.some((v,i)=>i<2?!Number.isInteger(v)||v<0||v>(i?2:7):typeof v!='string'))throw 0
data=a.map((v,i)=>i<2?v:cut(v))
}catch{bad="part of this link is missing. here's one anyway."}
let c,J='#202e41',W='#fff0cb',R='#db4932',Y='#ffb834',T='#187574',P=[R,Y,T,W,'#f29075',J]
function b(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function d(x,y,r,f,h=r){c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,0,0,7);c.fill()}
function p(s,f){c.fillStyle=f;c.fill(new Path2D('M'+s))}
function text(s,x,y,n,w,f=J){
c.fillStyle=f;c.textAlign='center';c.font='600 '+n+'px Jost,system-ui';c.direction=G.way(s);c.fillText(s,x,y,w)
}
function sign(s,x,y){
let a=G.letters(s),i=a.length>21?a.length/2|0:0
if(i)for(let j=0;j<6;j++){
if(a[i+j]==' '){i+=j;break}
if(a[i-j]==' '){i-=j;break}
}
b(x-111,y-24,222,48,J);b(x-109,y-22,218,44,W)
for(let j of [-106,106])d(x+j,y,1.6,R)
if(i)text(a.splice(0,i).join(''),x,y-3,17,208)
text(a.join('').trim(),x,y+(i?16:7),i?17:21,208)
}
function art([i,,s],t){
let z=sin(t*5),f=i==4,g=i==6,k=i==1||i==7
b(0,0,320,216,f?J:k?'#95beba':i==2?'#5a3331':g?'#818eaa':'#66bcd1')
function at(x,y,r=0){c.save();c.translate(x,y);c.rotate(r)}
function end(){c.restore()}
if(k||i==2){
for(let j=0;j<4;j++){
for(let x=0;x<320;x+=11){
let h=21+x*(j+3)%26
b(x,j*54+51-h,10,h,P[(j+x)%6])
b(x+2,j*54+56-h,6,2,W)
}
b(0,j*54+50,320,5,'#b46a3a')
}
if(k){
b(0,60,320,119,'#e59c65')
for(let x=0;x<320;x+=18)for(let y=67;y<172;y+=18)d(x,y,2,'#965137')
for(let x=12;x<320;x+=49){
at(x,70,z*.18+x%3*.2)
b(-3,0,6,46,J);d(0,2,2,W)
if(i==1){
if(x%2){d(0,48,11,W,17);d(0,46,7,'#dab88a',12)}
else{d(0,52,19,T);d(-2,50,15,J);d(-6,46,6,Y)}
}else if(x%2){p('-10 30h20v32l-3 -5 -3 5 -3 -5 -3 5 -3 -5 -3 5',W)}
else{b(-15,32,30,14,P[x%6]);b(-15,32,8,14,J)}
end()
}
b(0,162,320,54,'#95503c')
for(let x=0;x<340;x+=31){
d(x,192+x%17,17,P[x%5],12)
if(i==7){d(x,192+x%17,10,J,7);d(x,192+x%17,6,W,3)}
else d(x-6,188+x%17,4,W,2)
}
if(i==1){b(268,143,33,39,W);d(284,144,16,J,4)}
else b(0,170,320,5,Y)
}else{
at(248,170,.08*z)
p('-34 0v-48l18 14h28l19 -14v50',Y);d(0,0,34,Y,26)
for(let x of [-14,14]){d(x,-10,9,W);d(x+z*3,-10,4,J)}
d(0,1,5,R,3)
for(let j of [-1,1])for(let y of [3,9])b(j*18-15,y,30,1,J)
end()
}
sign(s,k?150:122,k?151:77)
return
}
d(268,32,22,f?W:Y)
for(let j=0;j<45;j++)d((j*57+t*6)%320,j*j%92,1+j%2,W)
for(let x=-6;x<330;x+=35){
let h=x*x%47
b(x,59+h,34,105,P[abs(x)%6])
p((x-4)+' '+(59+h)+'l21 -24 21 24',g?W:J)
for(let j=0;j<6;j++)b(x+4+j%3*10,67+h+18*(j/3|0),6,10,f||g?Y:J)
}
b(0,130,320,86,g?W:i==5?'#ffd287':f?J:T)
for(let j=0;j<90;j++)b((j*37+t*9)%320,136+j*j%79,11,2,'#ffffff66')
if(i==3){p('0 111Q96 151 320 89V216H0','#80a440')
d(74,171,60,'#7bcad0',25);d(79,174,31,W,2)}
if(!i||i==5){
for(let j=0;j<11;j++){
at(j*31,132+j*23%66,z*.06)
b(-2,0,4,40,J)
if(!i){p('-35 16h70l-10 12h-50',P[j%5]);p('-5 -28v40h-21',W)}
else{d(0,0,29,P[j%6],16);d(0,0,12,P[(j+3)%6],16);d(0,0,4,J)}
end()
}
if(!i){
for(let x=0;x<122;x+=12)b(x,92,12,31,x%24?W:R)
for(let j=0;j<26;j++)d(j*17%116,144-j%4*5,7,j%3?Y:R)
b(0,146,122,19,'#96503c')
}
}else if(f){
at(-t*36,139)
for(let x=-35;x<460;x+=110){
b(x,0,105,52,R);b(x,35,105,4,Y)
for(let u=5;u<100;u+=20){b(x+u,7,16,19,W);d(x+u+8,21,5,J);b(x+u+5,7,6,u%13,R)}
for(let j of [18,82])d(x+j,54,10,T)
}
end()
}else for(let j=0;j<32;j++){
at(j*53%320,211-j*j%54,.11*z)
b(-1,-30,3,38,J)
if(g){p('-17 0l17 -57 17 57',T);p('-12 -22l12 -37 12 37',W)}
else{d(8,-9,9,T,4);for(let k=0;k<5;k++)d(9*sin(k*1.26),9*cos(k*1.26)-31,6,P[j%5]);d(0,-31,4,Y)}
end()
}
for(let x of [35,232])b(x,62,4,69,J)
if(g)for(let j=0;j<76;j++)d(j*71%320,(j*j+t*29)%216,2,W)
sign(s,133,40)
}
let a,n,m,w,h,N,X=i=>i%n*w,Y0=i=>(i/n|0)*h,paths,order,last,pic=document.createElement('canvas')
pic.width=960;pic.height=648
function build(v){
a=v;m=3+a[1];n=m*2-2;N=n*m;w=320/n;h=216/m;last=n+2
c=pic.getContext('2d');c.setTransform(3,0,0,3,0,0);art(a,0)
paths=Array.from({length:N},(_,i)=>{
let x=X(i),y=Y0(i),p=new Path2D()
p.moveTo(x,y)
function edge(x,y,r,k,rev,flat){
let u=r?h:w,l=sin(k*43+1),s=(l<0?-1:1)*(9+2*cos(k*17))
function pt(q,t=0){return [x+(r?t*s:q*u),y+(r?q*u:t*s)]}
let o=.5+.09*l
if(!flat){
let j=rev?-1:1
p.lineTo(...pt(o-j*.24))
p.bezierCurveTo(...pt(o-j*.14),...pt(o-j*.03,-.18),...pt(o-j*.09,.37))
p.bezierCurveTo(...pt(o-j*.2,1.35),...pt(o+j*.2,1.35),...pt(o+j*.09,.37))
p.bezierCurveTo(...pt(o+j*.03,-.18),...pt(o+j*.14),...pt(o+j*.24))
}
p.lineTo(...pt(+!rev))
}
edge(x,y,0,i,0,!y);edge(x+w,y,1,51+i,0,i%n==n-1)
edge(x,y+h,0,i+n,1,i>=N-n);edge(x,y,1,50+i,1,!x)
p.closePath();return p
})
let rank=i=>sin(i*54)+(!X(i)||!Y0(i)||i%n==n-1||i>=N-n?0:3)
order=paths.map((_,i)=>i).filter(i=>i!=last).sort((i,j)=>rank(i)-rank(j))
}
let groups=[],sel,hand,scroll=0,phase=0,start=-9,raf,scale,ac,busy,file,movie,focus=-1
function tray(){return order.filter(i=>!groups.some(g=>g.l.includes(i)))}
function piece(i,x,y,lift=0,s=1,r=0){
c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);c.translate(-X(i)-w/2,-Y0(i)-h/2)
let p=paths[i]
c.translate(1,3+lift);c.fillStyle='#180e2277';c.fill(p)
c.translate(-1,-1-lift);c.fillStyle='#985d38';c.fill(p)
c.translate(0,-2);c.clip(p);c.drawImage(pic,0,0,320,216)
c.strokeStyle=lift?'#fffdaa':'#fff9';c.lineWidth=lift?5:1.3;c.stroke(p)
pShine()
c.restore()
}
function pShine(){p('-20 100L320 -22V0L0 149','#fff2')}
function lid(){art([a[0],0,A.options[a[0]].text],0)}
function scene(ctx,t,Wd,Ht,live=false){
let s=min(Wd/360,Ht/442),q=live?phase:t<7?1:t<10?3:4
c=ctx;c.save()
if(live){scale=s;c.clearRect(0,0,Wd,Ht)}else{
b(0,0,Wd,Ht,'#894832')
for(let i=0;i<Ht;i+=7)b(0,i,Wd,2,'#4112')
}
c.translate(Wd/2,Ht/2);c.scale(s,s);c.translate(-160,-124)
b(-3,-3,326,222,'#391c25aa')
let u=live?t-.42:t-10
if(q==4&&u<0)q=3
if(q==4||!q){
if(!q){b(-9,-10,338,254,J);b(-6,-7,332,245,W)}
c.save();c.beginPath();c.rect(0,0,320,216);c.clip()
if(q)art(a,min(u,3));else lid();c.restore()
if(!q)text(N+' pieces    ·    lift the lid',160,234,15,300)
}else if(live){
let l=tray(),r=q==1?K(t*1.24):1
b(-20,236,360,99,'#29182bab')
c.save();c.beginPath();c.rect(-20,-97,360,432);c.clip()
l.forEach((i,j)=>{
let x=38+j*86-scroll
if((x<415&&x>-90||r<1)&&i!=sel?.i)piece(i,160+(x-160)*r,112+174*r-95*sin(r*3.14)*(1+.3*sin(i)),focus==i?6:0,61/w,sin(i*8)*(1-r)*5)
})
c.restore()
for(let g of groups)if(g!==sel?.g)for(let i of g.l)piece(i,X(i)+g.x+w/2,Y0(i)+g.y+h/2,focus==i?5:0)
if(q==1&&t<.55){
c.save();c.translate(-390*E(t/.55),-100*E(t/.55));c.rotate(-.28*t)
b(-6,-7,332,245,W);c.beginPath();c.rect(0,0,320,216);c.clip();lid();c.restore()
}
if(sel)for(let i of sel.g.l)piece(i,sel.x+X(i)-X(sel.i),sel.y+Y0(i)-Y0(sel.i),8)
if(phase==1&&!l.length)text('tap here to lift the lowest piece',160,289,16,320,W)
}else order.forEach((i,j)=>{
let r=1-E((t-.2-6*j/(N-1))/.7)
piece(i,X(i)+w/2+r*180*sin(i*7),Y0(i)+h/2+r*(245-Y0(i)+41*sin(i*12)),0,1,r*sin(i))
})
let v=q==3?(live&&phase==4?1:E((live?t:t-7)*3)):0,x=278+90*v
if(v){
let k=live&&phase==4?1:E((live?t:t-7)*2),j=live?(phase==4?E(t/.42):0):E((t-9.32)/.68)
if(j>.3){
let f=E((j-.3)/.7)
c.save();c.translate(160+(X(last)+w/2-160)*f,110+(Y0(last)+h/2-110)*f)
c.scale((1+(210/w-1)*(1-f))*E((j-.3)/.27),1+(123/h-1)*(1-f))
piece(last,0,0,4);c.restore()
}else{
c.save();c.translate(160,110);c.scale(1-E(j/.3),1);c.translate(-160,-110)
c.save();c.translate(278-118*k,-52+162*k)
c.scale((w+(210-w)*k)/w,(h+(123-h)*k)/h)
c.translate(-X(last)-w/2,-Y0(last)-h/2)
c.fillStyle='#d5af79';c.fill(paths[last]);c.restore()
if(k==1)sign(a[3],160,110)
c.restore()
}
}
d(x,-47,40,'#30172366');d(x-34,-50,17,W,9);d(x,-52,36,W);d(x,-52,29,'#ab703f');d(x,-51,26,'#482121');d(x-13,-65,7,'#fff7',3)
c.restore()
}
function sound(rate=24000,live=false){
let b=new AudioBuffer({sampleRate:rate,numberOfChannels:2,length:round(rate*(live?.13:12))})
for(let j=0;j<(live?1:N);j++)for(let i=0;i<rate*.12;i++){
let t=i/rate,k=i+round(rate*(live?0:j==N-1?10:.9+6*j/(N-1)))
for(let z of [0,1])b.getChannelData(z)[k]+=.23*(sin(i*i)+sin(t*(4200+57*j)))*Math.exp(-77*t)
}
return b
}
window.JIGSAW={seconds:12,draw:scene,sound}
let tick=sound(24000,true)
function click(){
try{
ac??=new AudioContext();ac.resume()
let s=ac.createBufferSource();s.buffer=tick;s.connect(ac.destination);s.start()
}catch{}
}
build(data)
let key='jig'+G.write(a)
try{
let [q,l,z]=JSON.parse(localStorage[key])
if([1,2,3,4].includes(q)&&l.every(g=>Number.isFinite(g.x+g.y)&&g.l.every(i=>order.includes(i)))){
phase=q;groups=l;scroll=+z||0
}
}catch{}
function draw(){
cancelAnimationFrame(raf)
if(busy||D.open||document.hidden)return
let t=calm.matches?4:min(4,now()-start)
scene(C.getContext('2d'),t,C.width,C.height,true)
if(t<(phase==4?3.42:.83))raf=requestAnimationFrame(draw)
}
function ui(){
let s=['tap to open','slide the tray · tap a piece, then its place','one missing. where was your coffee?','tap to fit the last piece',data.slice(2).join(' · ')]
H.textContent=bad||(sel?'tap its place':s[phase])
draw()
}
function save(){
try{localStorage[key]=JSON.stringify([phase,groups,scroll])}catch{}
ui()
}
function bound(x,y){
let {i,g}=sel
sel.x=x;sel.y=y
for(let j of g.l){
let a=X(i)-X(j)+w/2,b=Y0(i)-Y0(j)+h/2
sel.x=max(a,min(sel.x,a+320-w))
sel.y=max(b,min(sel.y,b+216-h))
}
}
function pick(i,x,y){
let g=groups.find(g=>g.l.includes(i))||{l:[i]}
sel={i,g,x,y};bound(x,y);focus=-1;ui()
}
function boundGroup(g){
for(let i of g.l){
g.x=max(-X(i),min(g.x,320-w-X(i)))
g.y=max(-Y0(i),min(g.y,216-h-Y0(i)))
}
}
function drop(x,y){
bound(x,y)
let {i,g}=sel
let u=sel.x-X(i)-w/2,t=sel.y-Y0(i)-h/2
if(hypot(u/w,t/h)>=.55&&groups.some(v=>v!=g&&!v.x&&!v.y&&v.l.some(j=>g.l.some(i=>hypot((X(i)+u-X(j))/w,(Y0(i)+t-Y0(j))/h)<.72))))return cancel()
groups=groups.filter(v=>v!=g)
g.x=sel.x-X(i)-w/2;g.y=sel.y-Y0(i)-h/2
let near=v=>hypot((g.x-v.x)/w,(g.y-v.y)/h)<.55
if(near({x:0,y:0}))g.x=g.y=0
let hit=false
for(;;){
let v=groups.find(v=>near(v)&&g.l.some(i=>v.l.some(j=>abs(i-j)==n||abs(i-j)==1&&Y0(i)==Y0(j))))
if(!v)break
g.l.push(...v.l);groups.splice(groups.indexOf(v),1)
if(!hit&&(g.x||g.y)){g.x=v.x;g.y=v.y}
hit=true
}
for(let v of groups.slice())if(v.l.length==1&&g.l.some(i=>hypot((X(i)+g.x-X(v.l[0])-v.x)/w,(Y0(i)+g.y-Y0(v.l[0])-v.y)/h)<.72))groups.splice(groups.indexOf(v),1)
groups.push(g)
boundGroup(g)
if(hit)click()
if(g.l.length==N-1){g.x=g.y=0;phase=2}
scroll=K(scroll,max(0,tray().length*86-340))
sel=null;save()
}
function advance(){
if(phase==3&&!calm.matches&&now()-start<1.2)return
bad='';phase++;focus=-1;start=now();click();save()
}
function point(e){
let r=C.getBoundingClientRect(),s=C.width/r.width/scale
return [(e.clientX-r.left-r.width/2)*s+160,(e.clientY-r.top-r.height/2)*s+124]
}
C.onpointerdown=e=>{
if(!e.isPrimary||e.button||hand||busy||phase==1&&!calm.matches&&now()-start<.81)return
let [x,y]=point(e),i=tray()[round((x+scroll-38)/86)]
C.setPointerCapture(e.pointerId)
if(y<234||y>335||x< -20||x>340){
i=null
let c=C.getContext('2d')
for(let g of groups)for(let j of g.l)if(c.isPointInPath(paths[j],x-g.x,y-g.y))i=j
}
hand={id:e.pointerId,x,y,i,s:scroll}
}
C.onpointermove=e=>{
let a=hand
if(a?.id!=e.pointerId||phase!=1)return
let [x,y]=point(e),dx=x-a.x,dy=y-a.y
if(!a.mode&&hypot(dx,dy)>7){
a.mode=a.y>233&&abs(dx)>abs(dy)?1:2
if(a.mode==2&&a.i!=null)pick(a.i,x,y)
}
if(a.mode==1)scroll=K(a.s-dx,max(0,tray().length*86-340))
else if(a.mode&&sel)bound(x,y-39)
if(a.mode)draw()
}
C.onpointerup=e=>{
if(hand?.id!=e.pointerId)return
C.onpointermove(e)
let [x,y]=point(e),{i,mode}=hand;hand=null
if(!phase||phase==3||phase==2&&hypot(x-278,y+52)<56)return advance()
if(mode==1)return save()
if(phase!=1)return
if(sel&&y<(mode?267:234))drop(x,mode?y-39:y)
else if(!mode&&y>234&&!tray().length){
let g=groups[0],j=g.l[0]
pick(j,X(j)+w/2+g.x,Y0(j)+h/2+g.y)
}
else if(!mode&&i!=null)pick(i,x,y>234?148:y)
else{sel=null;ui()}
}
function cancel(){hand=sel=null;ui()}
C.onpointercancel=C.onlostpointercapture=e=>{if(hand?.id==e.pointerId)cancel()}
C.onkeydown=e=>{
let j=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Enter',' ','Escape'].indexOf(e.key)
if(j<0||hand||busy)return
e.preventDefault()
if(j==6)return cancel()
if(phase!=1){if(phase<4&&j>=4&&!e.repeat)advance();return}
if(!sel){
let l=tray(),v=l.concat(groups.map(g=>g.l[0]))
focus=v[(max(0,v.indexOf(focus))+(j<4?(j%2?1:-1):0)+v.length)%v.length]
if(j>=4){
let g=groups.find(g=>g.l.includes(focus))
pick(focus,g?X(focus)+w/2+g.x:w/2,g?Y0(focus)+h/2+g.y:h/2)
}else scroll=K(l.indexOf(focus)*86-94,max(0,l.length*86-340))
}else if(j>=4){if(!e.repeat)drop(sel.x,sel.y)}
else bound(sel.x+[-w,w,0,0][j],sel.y+[0,0,-h,h][j])
draw()
}
function size(){
if(busy)return
let d=min(devicePixelRatio,2,1600/max(innerWidth,innerHeight))
C.width=C.clientWidth*d;C.height=C.clientHeight*d;draw()
}
G.nap(()=>{cancel();G.close(ac);ac=null},size)
window.onresize=size;window.onhashchange=()=>location.reload()
$('#read').onclick=()=>G.bigger(data.slice(2).join(' · '))
$('#make').onclick=()=>{cancel();c=$('dialog canvas').getContext('2d');art(draft(),0);D.showModal()}
$('#close').onclick=()=>D.close()
D.onclose=size;G.fit(D)
D.oninput=()=>{file=null;info.textContent='';box.hidden=true;F.textContent='as a video'
c=$('dialog canvas').getContext('2d');art(draft(),0)}
$('#idea').onclick=()=>{[U.value,V.value]=pairs[++idea%20].split('|');D.oninput()}
;[U.value,V.value]=pairs[0].split('|');A.selectedIndex=data[0];B.selectedIndex=data[1]
for(let e of [U,V])e.oncompositionend=e.oninput=v=>{if(!v.isComposing)e.value=cut(e.value)}
let draft=()=>[A.selectedIndex,B.selectedIndex,cut(U.value),cut(V.value)]
$('#send').onclick=()=>{
let s=G.write(draft())
if(s.length>4096)return info.textContent='a little shorter, please'
G.send(location.origin+'/jigsaw/you/#'+s,{info,box})
}
let opt={width:1080,height:1350,fps:30,sound:true}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm(opt)).ok)movie=m.film}).catch(()=>{})
D.oncancel=e=>{if(busy)e.preventDefault()}
F.onclick=async()=>{
if(file){
let v={files:[file]}
try{if(navigator.canShare?.(v))return await navigator.share(v)}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!movie)return info.textContent='try the link instead'
busy=D.inert=true;F.textContent='0%'
try{
build(draft())
let r=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>scene(c,t,1080,1350),onProgress:p=>F.textContent=round(p*100)+'%'})
file=new File([r.blob],'jigsaw.mp4',{type:'video/mp4'})
F.textContent='send or save'
}catch{F.textContent='try again'}
finally{busy=D.inert=false;build(data);size()}
}
size();ui()
document.fonts.load('600 18px Jost').then(()=>{if(!busy){build(data);draw()}})
})()
