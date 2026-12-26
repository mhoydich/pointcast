/* Directions drawn on a paper napkin with a ballpoint pen. Whoever gets it unfolds it and pulls a small car, or feet, a bicycle or a boat, along the red line. It is only a drawing: nothing looks up a place and nothing asks where anybody is: pointcast.xyz/napkin/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),C=$('canvas'),G=GIFT,L=G.letters,A=$('#go'),M=$('#edit'),F=$('#film'),I=$('#status'),B=$('#link'),Y=$('#say'),D=$('#pic'),
[set,tool,by]=document.querySelectorAll('select'),[tag,note]=document.querySelectorAll('input'),
{sin,cos,min,max,hypot,round,PI}=Math,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),cut=s=>s.split('|'),
names=cut("camino|agua|vías del tren|ruta roja|árbol grande|iglesia|gasolinera|puente|perro que ladra|semáforo|portón azul|buzón|cerro|escuela|camión de tacos|te pasaste|casa|palmera|faro|café|molino|barco|cabra|cafetería"),
vehicles=cut('el auto|los pies|la bici|el barco'),calm=matchMedia('(prefers-reduced-motion:reduce)'),
blue='#193f79',red='#c63027',cream='#fff6dd',abc='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',
pack=([x,y])=>{let n=round(x)*360+round(y);return abc[n>>12]+abc[n>>6&63]+abc[n&63]},
enc=a=>a.map(pack).join(''),dec=s=>s.match(/.../g).map(x=>{let n=[...x].reduce((p,c)=>64*p+abc.indexOf(c),0);return [n/360|0,n%360]})
for(let s of names)tool.add(new Option(s))
for(let s of vehicles)by.add(new Option(s))
let v,mode,trip,route,total,marks,hand,raw,first,raf,file,movie,busy,mine,undo=[],key,time,png
const url=()=>location.origin+'/es/napkin/you/#'+G.write(v)
function sample(i){
let a=[],p=(k,x,y,l='')=>a.push([k,pack([x,y]),l]),r=(k,...q)=>a.push([k,enc(q)]),
w=[[40,302],[94,267],[90,189],[175,181],[219,123],[297,122],[307,49]]
if(i==1)w.splice(2,3,[175,230],[175,181],[257,224],[317,173])
if(i==2)w.splice(1,3,[42,208],[90,189],[92,89],[167,111])
if(i!=3){
r(0,...w);r(0,[8,208],[90,189],[92,89],[55,37])
r(0,[154,340],[175,181],[257,224],[353,237])
r(0,[8,105],[92,89],[219,123],[230,23])
r(2,[11,247],[158,244],[285,284],[339,339])
r(1,[18,50],[94,38],[145,59],[213,54],[267,78],[351,77])
p(23,i==2?76:46,271);p(8,53,155,'guau');p(4,139,157)
p(22,i==2?128:223,i==2?129:191,'izq. al ver la cabra');p(7,303,79);p(9,199,96)
p(11,268,154);p(12,144,98)
p([17,14,16][i],265,35,['la playa','tacos','con luces'][i])
p([18,19,10][i],302,194)
}
return [a,i==3?'':enc(w),[0,2,1,0][i],["te guardé la toalla seca.","dos por persona. tres si es martes.","la puerta está abierta.",''][i]]
}
function study(){
total=0
route=v[1]?dec(v[1]).map(([x,y],i,a)=>{
if(i)total+=hypot(x-a[i-1][0],y-a[i-1][1])
return [x,y,total]
}):[]
marks=v[0].filter(a=>a[0]>3).map(([k,p,l])=>{
let [x,y]=dec(p)[0],d=Infinity,t=0
for(let i=1;i<route.length;i++){
let [a,b,u]=route[i-1],[c,h,w]=route[i],r=c-a,s=h-b,
f=K(((x-a)*r+(y-b)*s)/((w-u)**2||1)),m=hypot(x-a-f*r,y-b-f*s)
if(m<d){d=m;t=(u+f*(w-u))/total}
}
return [t,k,x,y,l,d]
}).sort((a,b)=>a[0]-b[0])
$('ol').replaceChildren(...marks.filter(m=>m[5]<65).map(([,k,,,l])=>{
let b=document.createElement('li');b.dir='auto';b.textContent=names[k]+(l?' · '+l:'');return b
}))
}
let shapes=cut('M0 17V-2L-8 -9M0 4L8 -5M-12 4Q-24 -3 -13 -9Q-13 -21 0 -15Q12 -20 13 -8Q22 6 5 6Z|M-14 14V-2L0 -13L13 -2V14ZM-3 14V5H3V14M0 -19V-9M-4 -16H4|M-13 14V-13H4V14ZM-9 -9H0V-2H-9ZM4 1C18 23 16 -9 9 -10L13 -3|M-19 9Q0 -18 19 9M-19 15Q0 -12 19 15M-10 -1V5M9 -1V5|M-12 15V-3H4L8 -14L11 -8H17L14 -2H8V15M-12 -2L-19 -10M-6 4V13M21 -11L26 -16M22 -6H29|M-7 8V-17H7V8ZM0 -13V-12M0 -5V-4M0 3V4M0 8V17|M-16 16V-12M16 16V-12M-15 11H15V-7H-15L14 11M0 -7V11|M0 16V1M-13 1V-10Q-10 -17 8 -13Q14 -12 13 1ZM-5 1V-8L-9 -13M5 -5V-19H12V-14H5|M-20 9L-4 -14L11 9M4 -2L12 -10L23 9ZM-11 -3L-5 -1L-2 -6L3 -4|M-17 12V-3L0 -12L17 -3V12ZM0 -12V-20L9 -17L0 -14M-4 12V2H3V12M10 2V5M-11 2V5|M-19 8V-10H6V-4H13L19 2V8ZM-13 9a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M8 9a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M-15 0Q-8 -13 1 0Z|M0 16V-1M-19 -14H12L20 -6L12 1H-19ZM-8 -7H10|M-16 -2L0 -16L17 -2M-13 -4V14H13V-4M-4 14V3H3V14M8 -7V-17H12V-4|M-4 17Q6 1 1 -9Q-15 -16 -17 0Q-9 -9 1 -9Q10 -22 18 -5Q8 -11 1 -9Q14 -6 9 3M0 -10L-7 -18|M-9 16L-5 -8H5L10 16ZM-8 -9V-14L0 -20L8 -14V-9ZM-6 3L5 -3M-16 -16H-10M10 -16H17|M-14 -5H9V7Q-3 19 -14 6ZM9 -3Q25 -4 10 6M-16 14H15M-6 -10Q-12 -14 -5 -19M2 -9Q8 -15 2 -18|M-10 16L0 -10L10 16ZM-13 -18L14 1M-11 4L11 -20|M-16 5H17L10 13H-9ZM0 4V-16L-14 1H0M4 -12L13 1H4|M-13 13V-2H4L8 -11L17 -5L9 1V14M-13 -1L-18 -7M9 -10Q1 -24 3 -9M11 -9Q13 -20 6 -17M13 -3L11 4|M-17 12V-8H17V12ZM-21 -9L-15 -15H14L21 -9M-16 -1H4V6H-16M8 12V0H14V12')
let tile=document.createElement('canvas')
tile.width=tile.height=1080
let h=tile.getContext('2d')
h.scale(3,3);h.fillStyle=cream;h.fillRect(0,0,360,360)
for(let i=0;i<26000;i++){
h.fillStyle=i%2?'#88441812':'#fff9'
h.fillRect(180+180*sin(i*13),i*31%359,1.3,.65)
}
for(let i=0;i<2;i++){
h.translate(360,0);h.rotate(PI/2)
let g=h.createLinearGradient(167,0,192,0)
;['#73251100','#74281122','#fff','#72321100'].forEach((a,i)=>g.addColorStop([0,.48,.53,1][i],a))
h.fillStyle=g;h.fillRect(167,0,25,360)
h.strokeStyle='#926c453d';h.setLineDash([2,3]);h.strokeRect(7,7,346,346)
}
function art(c,w,h,f,p,z,u=1,pen=false,live=false){
let s=min(w,h)/400,at=(x,y,a=0,b=1)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(b,b)},end=()=>c.restore(),
box=(k,...r)=>{c.fillStyle=k;c.fillRect(...r)},
line=(q,k=blue,d=2)=>{c.lineWidth=d;c.strokeStyle=k;c.stroke(typeof q=='string'?new Path2D('M'+q):q)},
dot=(x,y,r,k)=>{c.fillStyle=k;c.beginPath();c.arc(x,y,r,0,7);c.fill()},
say=(m,x,y,n,l,k=blue)=>{
c.font='italic '+n+'px "Bradley Hand","Segoe Print",serif'
c.direction=G.way(m);c.strokeStyle=cream;c.lineWidth=3;c.strokeText(m,x,y,l)
c.fillStyle=k;c.fillText(m,x,y,l)
},
road=a=>{
let q=new Path2D(),[x,y]=a[0]
q.moveTo(x,y)
for(let [i,j] of a){
let n=hypot(i-x,j-y)/9
for(let b=1;b<n;b++)q.lineTo(x+(i-x)*b/n+.7*sin(b*3),y+(j-y)*b/n+cos(b*4))
q.lineTo(i,j);x=i;y=j
}
return q
}
function way(t){
let a=[],x=0,y=0
for(let [i,j,d] of route){
if(d>t*total){
let r=(t*total-a.at(-1)[2])/(d-a.at(-1)[2])
x+=(i-x)*r;y+=(j-y)*r;a.push([x,y]);break
}
x=i;y=j;a.push([i,j,d])
}
return [x,y,a]
}
function biro(x,y,a){
at(x,y,a)
line('0 0L17 0','#29242b',3);line('12 0H148','#132550',10);line('17 0H146','#5174a4',4)
line('101 -6H138V5','#f5cb91',2);end()
}
let [x,y]=way(max(0,p)),zoom=1+z,dx=20-z*x,dy=17-z*y
at(w/2,h/2,0,s);c.translate(-200,-200)
c.lineJoin=c.lineCap='round';c.textAlign='center'
box('#955132',-600,-400,1600,1200)
for(let i=0;i<700;i++)box(i%2?'#ffb86235':'#36132333',i*73%540-160,i*59%401,180,1)
for(let i=0;i<7;i++){
let q=new Path2D();q.arc(56,55,60+i*.7,i,i+5);line(q,'#4a181d25',2)
}
if(p==1)at(16,-10,0,.92)
let a=180*(1+E(f)),b=180*(1+E(f-1))
if(f<2){dx+=(360-a)/2;dy+=(360-b)/2}
at(dx,dy,0,zoom)
c.shadowColor='#210815aa';c.shadowBlur=12*s;c.shadowOffsetY=7*s
box(cream,0,0,a,b);c.shadowColor='transparent'
c.beginPath();c.rect(0,0,a,b);c.clip()
c.drawImage(tile,0,0,360,360)
let items=v[0].filter(o=>o[0]<3).map(([k,m])=>[k,dec(m)])
if(live&&edit()&&raw&&k()<3)items.push([k(),raw])
for(let [k,l] of items)if(k){
let q=road(l)
if(k==2){c.lineCap='butt';c.setLineDash([2,6]);line(q,blue,16);c.setLineDash([]);c.lineCap='round'}
line(q,k==1?'#4f98c6':blue,k==1?19:10);line(q,k==1?'#b1dde5':cream,k==1?16:7)
if(k==1){c.setLineDash([6,13]);line(q,'#4f98c6',1);c.setLineDash([])}
}
for(let d of [17,13])for(let [k,l] of items)if(!k)line(road(l),d==17?blue:cream,d)
let [X,Y,q]=way(u)
if(live&&edit()&&raw&&k()==3)q=join(raw)
if(q.length){
line(road(q),red,3.7);dot(...q[0].slice(0,2),6,red)
if(u==1){
at(...q.at(-1).slice(0,2));let star=new Path2D('M0 -14L4 -4H14L6 3L9 13L0 7L-10 13L-6 3L-14 -4H-4Z')
line(star,cream,4);c.fillStyle=red;c.fill(star);end()
}
}
for(let [t,k,i,j,l,d] of marks){
let m=p>=0&&d<65?E(1-Math.abs(p-t)*8):0
at(i,j-8*m,.1*sin(i),.81+.39*m)
let r=new Path2D(shapes[k-4])
line(r,cream,5);line(r);c.translate(.65,.45);line(r,'#2037778a',1)
end()
if(k==15&&!l)l="ya te pasaste"
if(l)say(l,max(56,min(304,i)),j>322?j-23:j+29,16,103)
}
if(live&&first)dot(...first,5,red)
if(live&&key){at(...key);line('-8 0H8M0 -8V8',red);end()}
if(f<2){
let n=f<1?0:1
if(!n)c.drawImage(tile,0,0,a,b)
at(n?0:a,0)
if(n)c.translate(0,b)
c.scale(n?1:-(360-a)/180,n?-(360-b)/180:1)
c.drawImage(tile,0,0,n?360:180,180)
c.scale(n?1:-1,n?-1:1)
at(n?180:-90,n?-90:80,-.12)
say(n?'ya casi llegas':'por aquí',0,-6,28,159)
line('-54 19Q5 2 54 16L39 4M54 16L35 22',red,3)
end()
end()
}
end()
if(p==1)end()
else if(pen)biro(X+20,Y+17,-.8)
else if(!z)biro(222,386,-.024)
if(p>=0&&p<1){
at(dx+zoom*x,dy+zoom*y-7,-.1,1.1)
let r=new Path2D(['M-17 6V-4L-9 -6L-5 -14H6L10 -6L17 -4V6ZM-10 -6H11M1 -13V-6','M-5 -11Q-17 -5 -5 7Q1 8 -5 -11M5 -5Q17 1 5 13Q-1 14 5 -5','M-11 4L-2 -7L4 4H-11M4 4L9 -9H14M11 4L8 -7H-5',shapes[17]][v[2]])
line(r,cream,6);c.fillStyle=cream;c.fill(r);line(r,blue,2.6)
if(v[2]%2==0)for(let i of [-11,11]){dot(i,5,6,blue);dot(i,5,3.5,cream)}
end()
}
if(p==1&&v[3]){
box(cream,13,343,374,55)
let [l,m]=G.fold(v[3],30,2)
if(m)say(l,200,364,21,342,red)
say(m||l,200,386,21,342,red)
}
end()
}
const edit=()=>mode==5,k=()=>tool.selectedIndex,now=()=>performance.now()/1000
function draw(){
cancelAnimationFrame(raf)
if(busy||document.hidden)return
let f=min(mode,2),p=mode==3?trip:mode==4?1:-1
if(time){
let q=K((now()-time)/.56)
f-=1-q
if(q==1)time=0
else raf=requestAnimationFrame(draw)
}
art(C.getContext('2d'),720,720,f,p,mode==3&&!calm.matches ? .28*sin(PI*trip):0,1,false,true)
}
function ui(m){
mode=m;raw=first=hand=key=null;time=0
let e=edit()
$('#tools').hidden=!e;$('#out').hidden=!mine||e||m<2
$('details').hidden=D.hidden=m<2||e
tag.hidden=k()<4
$('#undo').disabled=!undo.length
A.textContent=['abrir','una vez más','llévame','siguiente parada','otra vez','ver'][m]
M.textContent=e?'cancelar':mine?'editar':'responde con otro'
Y.className=m==4?'end':''
Y.textContent=e?k()>3?'toca donde va':'dibuja o toca dos puntos':m==3?'arrastra '+by.value+' por la línea':m==4?v[3]:''
draw()
}
function step(p){
trip=p
if(p>=1)return ui(4)
let a=marks.filter(m=>m[5]<65&&m[0]<=p).at(-1)
let s=a?names[a[1]]+' '+a[4]:'sigue la línea roja'
if(Y.textContent!=s)Y.textContent=s
draw()
}
function change(x){
if(!x)return
v=x;study();note.value=v[3];by.selectedIndex=v[2]
png=file=null;D.textContent='guardar imagen';F.textContent='en video';B.hidden=true;I.textContent=''
ui(5)
}
function full(){I.textContent='se llenó la servilleta. deshaz algo o usa menos tinta.'}
function draft(){
v=[v[0],v[1],by.selectedIndex,L(note.value).slice(0,60).join('')]
}
function put(a){
draft()
let x=v.slice()
if(a[0]==3)x[1]=enc(join(dec(a[1])))
else x[0]=[...x[0],a]
if((location.origin+'/es/napkin/you/#'+G.write(x)).length>=3500){ui(5);return full()}
undo.push(v);change(x);tag.value=''
}
let was,returnTo
M.onclick=()=>{
if(edit()){v=was;study();by.selectedIndex=v[2];I.textContent='';ui(returnTo);return}
returnTo=mode;was=v;undo=[];tag.value=''
tool.selectedIndex=mine?0:3
change(mine?v.slice():sample(3))
if(set.length==4)set.add(new Option('empezar de nuevo…'))
set.lastChild.disabled=true;set.selectedIndex=mine?4:3
}
function join(a){return total&&dist(a[0],route.at(-1))<18?[...route,...a]:a}
set.onchange=()=>{
draft();undo.push([...v,true]);tag.value=''
tool.selectedIndex=set.selectedIndex==3?3:0
change(sample(set.selectedIndex))
}
for(let b of [note,tag])b.oninput=e=>{
let n=b==note?60:18,l=L(b.value)
if(!e.isComposing&&l.length>n){b.value=l.slice(0,n).join('');I.textContent=n+' letras como máximo'}
}
tool.onchange=()=>ui(5)
$('#undo').onclick=()=>{
if(first)return ui(5)
let a=undo.pop()
if(!a)return
if(a[4])return change(a.slice(0,4))
draft();change([a[0],a[1],v[2],v[3]])
}
A.ontouchend=e=>{let b=e.changedTouches[0];if(e.cancelable&&!e.touches.length&&document.elementFromPoint(b.clientX,b.clientY)==A){e.preventDefault();A.click()}}
A.onclick=()=>{
if(mode<2){ui(mode+1);if(!calm.matches){time=now();draw()}}
else if(mode==3)step(marks.find(m=>m[5]<65&&m[0]>trip)?.[0]||1)
else if(edit()){
if(!total)return I.textContent='primero dibuja la ruta roja.'
draft()
if(url().length>=3500)return full()
I.textContent='';mine=true;ui(2)
}else{trip=0;ui(3)}
}
function point(e){
let b=C.getBoundingClientRect()
return [round(359*K(((e.clientX-b.left)*400/b.width-20)/359)),round(359*K(((e.clientY-b.top)*400/b.height-17)/359))]
}
function dist(a,b){return hypot(a[0]-b[0],a[1]-b[1])}
function finish(p){
if(k()>3)return put([k(),pack(p.map(x=>max(23,min(336,x)))),L(tag.value.trim()).slice(0,18).join('')])
if(!raw||raw.length==1&&dist(p,raw[0])<4){
if(!first){first=p;raw=null;$('#undo').disabled=false;draw();return}
raw=[first]
}
if(dist(p,raw.at(-1))>1)raw.push(p)
if(raw.length>1)put([k(),enc(raw)])
}
C.width=C.height=720
C.onpointerdown=e=>{
if(!e.isPrimary||e.button||busy||hand)return
e.preventDefault()
C.setPointerCapture(e.pointerId);hand=e.pointerId
raw=[point(e)]
}
C.onpointermove=e=>{
if(e.pointerId!=hand)return
if(mode==3){
let [x,y]=point(e),best=Infinity,p=trip
for(let i=1;i<route.length;i++){
let [a,b,t]=route[i-1],[c,d,h]=route[i],r=c-a,s=d-b,
f=K(((x-a)*r+(y-b)*s)/((h-t)**2||1)),u=(t+f*(h-t))/total,
m=hypot(x-a-f*r,y-b-f*s)+Math.abs(u-trip)*max(26,total*.26)
if(m<best){best=m;p=u}
}
if(best<65)step(p>.5&&(1-p)*total<16?1:p)
return
}
if(!edit()||k()>3)return
for(let a of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){
let p=point(a),l=raw.at(-1),b=raw.at(-2)
if(dist(l,p)<4)continue
if(b&&dist(b,l)<28&&dist(b,l)+dist(l,p)-dist(b,p)<.5)raw.pop()
raw.push(p)
if(raw.length>850){ui(5);return full()}
}
cancelAnimationFrame(raf);raf=requestAnimationFrame(draw)
}
C.onpointerup=e=>{
if(hand!=e.pointerId)return
hand=null
if(mode==4&&v[3]&&point(e)[1]>325)return G.bigger(v[3])
if(edit())finish(point(e))
else if(mode!=3||dist(raw[0],point(e))<4)A.click()
}
C.onpointercancel=C.onlostpointercapture=e=>{if(hand==e.pointerId){hand=raw=null;draw()}}
C.onkeydown=e=>{
let i=['ArrowLeft','ArrowUp','ArrowRight','ArrowDown'].indexOf(e.key)
if(i<0&&!['Enter',' '].includes(e.key))return
e.preventDefault()
if(!edit()){if(mode==3&&i>=0)step(K(trip+(i<2?-.04:.04)));else if(!e.repeat)A.click();return}
key??=[180,180]
if(i<0){if(!e.repeat)finish([...key]);return}
key[i%2]=round(359*K((key[i%2]+(i<2?-8:8))/359));draw()
}
$('#send').onclick=()=>G.send(url(),{info:I,box:B})
function load(){
let a=sample(0),m=2
mine=true;I.textContent=''
if(location.hash||location.pathname.includes('/you'))try{
let x=G.read(),[q,r,b,t]=x,
str=(s,n)=>typeof s=='string'&&L(s).length<=n,
pts=s=>typeof s=='string'&&/^(?:[\w-]{3})+$/.test(s)&&dec(s).every(p=>p[0]<360)
if(!Array.isArray(x)||x.length!=4||!Number.isInteger(b)||!vehicles[b]||!str(t,60)||!pts(r)||!Array.isArray(q))throw 0
for(let a of q){
let [i,p,l]=a
if(!Array.isArray(a)||!Number.isInteger(i)||!names[i]||!pts(p)||(i<3?a.length!=2:a.length!=3||p.length!=3||!str(l,18)))throw 0
}
v=x;study();if(!total||url().length>=3500)throw 0
a=x;mine=false;m=0
}catch{I.textContent="falta parte del enlace. igual hay regalo."}
v=a;by.selectedIndex=v[2];study();ui(m)
}
window.NAPKIN={seconds:12,draw(c,t,w,h){
let p=t<5?-1:E((t-5)/5)
art(c,w,h,min(2,t),p,0,E((t-2)/3),t>=2&&t<5)
},sound(r){
let b=new AudioBuffer({length:r*12,sampleRate:r,numberOfChannels:1}),x=b.getChannelData(0),s=73
for(let i=0;i<x.length;i++){
let t=i/r,u=t-10
x[i]=t<5?((s=s*16807%2147483647)/2147483647-.5)*(t<2?.24*sin(PI*t)**4:.06*sin(22*t)**2):u>0?.14*sin(PI*u/2)*Math.exp(-2*u)*(sin(3310*u)+sin(4940*u)):0
}
for(let i=0;i<x.length;i++)x[i]=Math.tanh(x[i]*3.2)
return b
}}
let opts={width:1080,height:1080,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opts,sound:true})).ok)movie=m}).catch(()=>{})
async function keep(f){
try{if(navigator.canShare?.({files:[f]}))return await navigator.share({files:[f]})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.download=f.name;a.href=URL.createObjectURL(f);a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
D.onclick=()=>{
if(png)return keep(png)
let x=v,a=document.createElement('canvas')
a.width=a.height=1080;NAPKIN.draw(a.getContext('2d'),12,1080,1080)
a.toBlob(b=>{if(b&&v===x){png=new File([b],'napkin.png',{type:'image/png'});D.textContent='guardar imagen'}})
}
F.onclick=async()=>{
if(file)return keep(file)
if(!movie)return I.textContent='prueba con el enlace.'
busy=F.disabled=M.disabled=A.disabled=true
try{
let r=await movie.film({...opts,seconds:12,sound:NAPKIN.sound(48000),draw:(c,t)=>NAPKIN.draw(c,t,1080,1080),onProgress:p=>F.textContent=round(100*p)+'%'})
file=new File([r.blob],'napkin.mp4',{type:'video/mp4'});F.textContent='enviar el video'
}catch{I.textContent='prueba con el enlace.';F.textContent='en video'}
busy=F.disabled=M.disabled=A.disabled=false;draw()
}
G.nap(()=>{hand=raw=null;cancelAnimationFrame(raf)},g=>{if(time)time+=g;draw()})
onhashchange=()=>location.reload()
load()
})()
