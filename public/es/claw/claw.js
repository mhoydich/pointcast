/* A claw machine in a laundromat at eleven at night, by text message. Somebody fills it with five soft toys and ties a note to one of them with a ribbon. They slide the claw over it, let go, and try again if it slips, because every try’s free and a fair catch is never dropped. The toy goes on a shelf that travels with the link, up to eight, and they send the machine back filled for somebody else. The words are in the link and nowhere else: pointcast.xyz/claw/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),G=GIFT,S=$('#say'),I=$('#info'),F=$('#film'),M=$('#make'),[L,B,R]=document.querySelectorAll('nav button'),
{min,max,abs,sin,cos,exp,PI}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
names=['conejo largo','papa','osito tímido','pez con suéter','luna pequeña'],
flip=s=>[...s].reverse().join(''),short=s=>typeof s=='string'&&s.trim()&&G.letters(s).length<=14,
ok=([i,n,s])=>Number.isInteger(i)&&names[i]&&short(n)&&typeof s=='string'&&s.trim()&&new Blob([JSON.stringify([i,n,s])]).size<=107
let data=['jo','sam',flip('traje las monedas buenas. te veo junto a las secadoras.'),'01234',2,[]],bad=''
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read(),[n,b,s,t,i,h]=a
if(location.hash.length>1400||!Array.isArray(a)||a.length!=6||!short(n)||!ok([i,b,s])||typeof t!='string'||!/^[0-4]{5}$/.test(t)||!Array.isArray(h)||h.length>8||h.some(x=>!Array.isArray(x)||x.length!=3||!ok(x)))throw 0
data=a
}catch{bad="falta parte del enlace. igual hay regalo."}
let [from,to,note,toys,id,H]=data,P=0,start=0,tries=0,gone=[],rail=180,X=180,vel=0,grab=2,win=false,hand,thread=0,clip,busy,file,movie,ac,frame,c
const ink='#221933',cream='#fff1c5',gold='#ffbe54',red='#f43752',sea='#47d7cc',
mix=(x,y,u)=>x+(y-x)*u,
at=(x,y,r=0,k=1)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(k,k)},pop=()=>c.restore(),
b=(f,x,y,w,h,r=0)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()},
o=(f,x,y,w,h=w,r=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,7);c.fill()},
p=(f,s,n)=>{let a=new Path2D('M'+s);if(n){c.lineWidth=n;c.strokeStyle=f;c.stroke(a)}else{c.fillStyle=f;c.fill(a)}},
g=(y,h,...a)=>{let v=c.createLinearGradient(0,y,0,h);a.forEach((f,i)=>v.addColorStop(i/(a.length-1),f));return v},
text=(s,x,y,n,f=cream,w=300)=>{
c.font='bold '+n+'px Georgia,serif';c.textAlign='center';c.direction=G.way(s);c.fillStyle=f;c.fillText(s,x,y,w)
}
function toy(i,r=false,t=1,u=0){
let f=['#ffd6b2','#eb984c','#be7964','#71dfcf','#ffd459'][i],a=g(-26,36,f,f,'#853c55')
o('#23163055',1,27,31,10)
for(let j of [-1,1]){
o(f,j*13,27,10,9)
o(a,j*26,9,7,14,j*-.73)
if(!i){
o(f,j*12,-39,8,23,j*.19);o('#ff9a96',j*12,-40,4,16,j*.19)
}
if(i==2){o(f,j*18,-22,11);o('#773f42',j*18,-22,6)}
}
if(i==3){
p('#fa9048','21 2Q50 -28 42 1Q50 26 21 12')
o('#fa9048',-3,-25,16,8,-.3)
}
o(a,0,2,i==3?36:28,i==1?36:30)
if(i==3){
for(let y=5;y<27;y+=6)b(y%4==1?cream:red,-26,y,52,6,3)
}
if(i==4){
o('#e99743',-15,-17,6);o('#ee9d42',20,-10,4)
p(cream,'11 -19l2 -7 2 7 6 2-6 2-2 6-2-6-6-2')
}
for(let j=0;j<67;j++)o(j%2?'#fff6':'#59283732',24*sin(5*j)*cos(j),22*sin(j),.7)
if(i==2)o(cream,0,1,12,10)
for(let j of [-1,1]){
o('#f9717199',j*17,0,5,3)
o(ink,j*11,-7,3,t%4<.16||i==4?1:4)
if(i==1)p(ink,j*7+' -11l'+j*9+' -5',2)
if(i==2)o(f,j*17,8,7,10,.5*j)
}
if(i==3)o(ink,0,0,4,6)
else{
o(ink,0,-2,i==2?5:3,2)
p(ink,i==1?'-4 4h8':'-5 2q5 6 10 0',1.6)
}
if(r&&u<1){
at(0,17+21*u,.09+u*.64)
c.globalAlpha*=1-u
b('#99204b',-29,-4,58,10,4);b(red,-29,-5,58,7,4)
for(let j of [-1,1]){
at(0,0);c.scale(j,1)
p(red,'0 0Q21 -24 20 -6Q21 4 0 0L15 22L7 20Z')
p('#ffa978','0 0Q12 -11 17 -8',2);pop()
}
o(gold,0,0,5);pop()
}
}
function shelf(h){
b(g(0,450,'#1c1943','#c9705a'),0,0,360,450)
b(ink,51,17,258,190)
for(let i=0;i<90;i++)o(cream,61+i*41%238,27+i*i%130,.8)
o(gold,245,62,19)
for(let i=0;i<11;i++){
let y=146+23*sin(i*5)
b('#403257',56+23*i,y,24,82)
for(let j=0;j<4;j++)if((j+i)%3)b('#e29560',61+23*i+j%2*10,y+6+12*(j>>1),4,7)
}
b('#76414a',6,234,348,17);b(gold,6,232,348,5)
h.forEach(([i,n],j)=>{
let k=min(1.16,4.68/h.length)
at(180+73*k*(j-(h.length-1)/2),232-34*k,.1*sin(j*5),k)
toy(i);pop();text(n,180+73*k*(j-(h.length-1)/2),270,14,cream,65*k)
})
for(let j=0;j<14;j++)b(g(308,444,'#fff1c5','#b87568','#68364c'),28+j*22,313,21,124,10)
}
const x=i=>88+46*i,row=(i,k)=>i%2?(i==k?0:1):+(k==i+1),
height=(i,k)=>273-33*row(i,k)
function draw(ctx,t,w,h,live=false){
let [from,,s,T,k]=live?data:clip||data,l=live?P:1,z=live?grab:k,i=+T[z],u=live?t-start:t-(t<5.4?1.25:5.65),
q=l==1?u:l?4:-1,v=live?win:t>=5.4,
open=live?l==3?calm.matches?1:E(u*1.6):+(l>=4):E((t-9.6)*1.45),
pull=live?l==4?mix(thread,1,E(u*1.6)):l==3?thread:0:E((t-10.15)*2),
m=live?X:v?mix(180,x(k),E((t-5.4)*4)):q<0?mix(163,x(k)+22,E(t))+(1-E(t))*28*sin(5*t):x(k)+(v?0:22),
still=live&&calm.matches
if(still)t=1
c=ctx;at(0,0);c.scale(w/360,h/450);c.lineCap=c.lineJoin='round'
if(l==5){shelf(H);pop();return}
if(open<1){
b(g(0,450,'#162238','#236670','#662c57'),0,0,360,450)
for(let j=0;j<10;j++)b(ink,0,36*j,360,1)
for(let j of [0,360]){
b('#83a8a9',j-86,162,172,177,9)
b(ink,j-60,178,120,18)
o(ink,j,258,58);o('#527284',j,258,51);o(ink,j,258,44)
at(j,258,t*2);o('#ab595f',19,0,21,33);o('#608091',2,21,29,15);pop()
}
b(ink,0,354,360,96)
for(let j=0;j<6;j++)b('#234251',0,359+j*j*4,360,2)
b('#361731',32,12,296,425,21)
b(g(20,410,'#ff725a','#b82a48','#691e43','#f3474b'),36,9,288,416,20)
b(ink,48,24,264,306,9)
b(g(74,318,'#27526b','#62cec5','#28658a'),54,68,252,245)
for(let j=0;j<36;j++)o('#fff8',65+j*71%235,110+j*j%170,1.5)
b(cream,51,69,258,6)
b('#3f142d',48,16,264,48,11)
text('✦  giro nocturno  ✦',180,49,25,gold)
for(let j=0;j<17;j++){
c.shadowColor=gold;c.shadowBlur=9
o(j==4&&sin(t*13)>.45?'#884042':cream,52+j*16,21,3);c.shadowBlur=0
}
let A=E(q/.95),up=E((q-1.22)/.86),go=E((q-2.14)/.88),drop=E((q-3.03)/.53),slip=E((q-1.65)/.49),
reach=i?66:90,
a=mix(m,v?98:180,go),y=109+(height(z,k)+(row(z,k)&&live?min(18,(tries-1)*5):0)-reach-109)*A*(1-up),
r=live?rail:180,hug=E((q-.9)*4)*(1-(v?drop:slip)),sway=sin(10*q)*up*(1-go),
lift=!v&&abs(m-x(z))>31?0:up*(1-(v?drop:slip)),bump=A*sin((q-.8)*12)*K(2.3-q)
function plush(j){
let hit=z==j,dy=height(j,k),f=hit?lift:0,
X=x(j),Y=dy+3*sin(j*4),o=(j%2?1:-1)*.23*cos(j*7)
if(hit&&q>1){
X=mix(X,a+(i?8:-6)+6*sway,E(q-1)*(1-(v?drop:slip)))
Y=mix(Y,109+reach,f)
if(v&&drop){Y=mix(109+reach,353,drop);X=mix(98+(i?8:-6),98,drop)}
else X+=11*sin(PI*slip)
o+=f*(.37+.17*sway)
}
if(q>0&&abs(j-z)<2)Y+=bump*5
if(row(j,k)&&j!=k){
let slide=E(q-1),n=live?tries-+(l==1):+v
X+=(j<k?-1:1)*min(8,(n+slide)*4)*(1-f)
Y+=min(18,(n+slide)*5)*(1-f)
}
at(X,Y,o,1.08);toy(+T[j],j==k,t);pop()
}
c.save();c.beginPath();c.rect(51,74,258,247);c.clip()
for(let j=0;j<23;j++)o(j%2?'#e8b65d':'#e4897a',50+12*j,313+6*sin(j*7),14)
for(let l of [0,1])for(let j=0;j<5;j++)if(row(j,k)==l&&!(live&&gone.includes(j))&&(z!=j||q<1))plush(j)
if(q>=1&&(!v||drop<1))plush(z)
pop()
r=mix(r,a,A)
if(!l)p('#fff7',a+' 155V302',1)
p(ink,r+' 78L'+a+' '+y,5)
p(cream,r+' 78L'+a+' '+y,1)
b(ink,r-16,74,32,12,4);b(gold,r-12,76,24,4)
at(a,y,.23*sway)
for(let j of [-1,1]){
at(0,0);c.scale(j,1);c.rotate(.63*hug)
for(let [f,w] of [[ink,10],['#9db6bd',7],[cream,2]])p(f,'3 -5L31 13L24 35',w)
pop()
}
b(ink,-13,-15,26,25,7);b(g(-13,8,cream,gold,'#994355'),-11,-13,22,21,6);o(ink,0,0,4);pop()
p('#fff1','54 79H103L54 201M292 82H304V144L235 307H203Z')
b('#581831',43,310,274,115,11)
b(g(312,345,'#ffc374','#e95746'),42,310,276,34,8)
text('lo que agarra bien no lo suelta',180,331,13,ink)
b(ink,53,351,106,65,9)
let flap=v?E((q-3.3)*4):0
if(flap){
at(106,386,-.13,.79*flap);toy(i,z==k,t);pop()
}
b('#984054',55,354,102,59-51*flap,5)
if(!flap)text('empuja',106,390,16)
b(ink,245,361,52,39,6)
text('gratis',271,386,14,gold)
b('#bacbcb',183,392,46,6,3);b(ink,203,365,6,30)
for(let j=0;j<3;j++){
let f=j==2&&q>0?E(q*3):0
o('#b85b25',172+86*f,390-j*6-32*f,11,5)
o(gold,172+86*f,388-j*6-32*f,11,4)
}
at(206,367,(180-r)*.003)
o(red,0,0,15);o(cream,-5,-6,4);pop()
text('11:00',272,409,12,sea)
}
if(open){
c.globalAlpha=open
b(g(0,450,'#312146','#a94f5c','#ec9468'),0,0,360,450)
for(let j=0;j<44;j++)o('#ffe8a5aa',j*53%358,15+j*137%421,1.7+sin(t*3+j))
at(mix(106,180,open),mix(386,235+pull*82,open),-.08*(1-open),.8+open*3.1)
toy(i,z==k,t,pull);pop()
for(let j of [-1,1]){
at(180*j+180,415-56*open+52*pull);c.scale(-j,1)
p('#cd7954','-5 -49Q64 -23 81 15Q157 -32 151 4Q120 97 0 92')
o('#fda978',64,6,82,23,.61);o('#ffd5aa',110,32,15,9,.6)
p('#284963','0 -35L77 35L22 130H0')
pop()
}
if(pull&&pull<1)for(let j of [-1,1]){
at(180,298+pull*78);c.scale(j,1)
p(red,'0 0q60 '+(-210*pull)+' 208 '+(pull*57),13*(1-pull));pop()
}
if(pull>.55&&(!live||l==4)){
let e=E((pull-.55)*2.23)
at(180,337-211*e,.08-.1*e,e)
b('#43204188',-149,-91,304,198,6);b(cream,-152,-96,304,198,5)
let lines=G.fold(flip(s),24)
lines.forEach((s,j)=>text(s,0,(j-(lines.length-1)/2)*23,20,ink,275))
text('♥  '+from,0,84,17,red,268)
pop()
}
}
pop()
}
function sound(rate,mode=0){
let b=new AudioBuffer({sampleRate:rate,length:rate*[12,4,4,1,5][mode],numberOfChannels:1}),a=b.getChannelData(0),r=37,f=0
for(let j=0;j<a.length;j++){
let t=j/rate,u=mode?t:t-(t<5.4?1.25:5.65),v=mode?mode==2:t>=5.4,n=(r=r*16807%2147483647)/1073741824-1,y=0
f+=.22*(n-f)
if(!mode||mode==4)y=.026*sin(754*t)+.15*f*(.7+.3*sin(t*6.28))+.035*sin(434*t)*exp(-27*(t%.5))
if(!mode&&t>9.6&&t<10.6)y+=.16*f*sin(22*t)**4
if(mode==3)y=(.27*f+.12*n)*sin(21*t+sin(33*t))**4
if(mode<3&&u>=0){
y+=.09*sin(u*11372)*exp(-19*u)
if(u<3)y+=.03*sin(931*u+52*sin(6*u)+sin(62*u))+.24*f*exp(-58*(u%.083))
for(let k of [1,v?3.54:2.11]){
let d=u-k
if(d>=0)y+=(.35*sin(675*d)+.34*n)*exp(-32*d)
}
if(v&&u>2.2&&u<3.4){
let z=(u-2.2)*5,h=[392,494,587,740,659,988][z|0]
y+=.115*sin(6.283*h*u)*sin(PI*(z%1))**2
}
}
a[j]=y*K(t*40)*K((b.duration-t)*14)
}
return b
}
window.CLAW={seconds:12,draw,sound}
function hush(){G.close(ac);ac=null}
function play(m){
try{
function start(i){
let a=ac.createBufferSource()
a.buffer=sound(22050,i);a.loop=i==4;a.connect(ac.destination);a.start()
}
if(!ac){ac=new AudioContext();start(4)}
ac.resume().catch(()=>{})
if(m)start(m)
}catch{}
}
let J=$('#shelf')
function show(){
hush();ui(5,H.map(([i,n])=>n+' · '+names[i]).join('   '));tick()
}
J.onclick=show
let notes=()=>G.bigger(H.map(([i,n,s])=>n+' · '+names[i]+'\n'+flip(s)).join('\n\n'))
let then=now(),msg='',added=false,paused
function ui(p,s=''){
P=p;start=now();hand=null
L.hidden=!!p&&(p!=5||!added);R.hidden=!!p&&p!=5
B.textContent=['bajar','…','empuja la tapa',grab==id?'tira de la cinta':'otra vez','en la repisa',added?'responder':'empezar'][p]
B.disabled=p==1
S.className=p==5?'sr':''
M.hidden=p>0;J.hidden=!H.length||p>0
L.textContent=p==5?'otra vez':'←';R.textContent=p==5?'notas':'→'
L.setAttribute('aria-label',p==5?'otra vez':'izquierda');R.setAttribute('aria-label',p==5?'notas de la repisa':'derecha')
S.textContent=s
msg=s
}
function label(i){return names[+toys[i]]+(i==id?' con la cinta':'')}
const center=j=>x(j)+(row(j,id)?(j<id?-1:1)*min(8,tries*4):0)
function focus(){
let i=-1
for(let j=0;j<5;j++)if(!gone.includes(j)&&(i<0||abs(X-center(j))<abs(X-center(i))))i=j
return i
}
function tick(){
clearTimeout(frame)
if(document.hidden||G.reading()||busy)return
let t=now(),u=t-start,dt=min(.1,t-then)
then=t
if(!P){
vel*=exp(-dt*4)
X=calm.matches||hand?rail:max(64,min(296,rail+vel+18*sin(3*t)))
let i=focus(),z=(bad||msg||to+', arrastra la garra y suéltala sobre la cinta.')+'\n'+(abs(X-center(i))>min(23,16+tries*3.5)?'entre peluches':'sobre '+label(i))
if(S.textContent!=z)S.textContent=z
}else if(P==1&&(u>(win?3.73:2.5)||calm.matches)){
rail=X=180;vel=0
if(win)ui(2,label(grab)+' en la salida.')
else ui(0,'por poco. otra gratis.')
}else if(P==4&&(u>.8||calm.matches)&&!S.textContent)S.textContent=flip(note)+'\n— '+from
draw(C.getContext('2d'),t,900,1125,true)
frame=setTimeout(tick,calm.matches&&P!=4?180:33)
}
function again(){
gone=[];tries=0;thread=0;ui(0);tick()
}
function act(){
if(G.reading()||busy)return
bad=''
if(!P){
grab=focus()
let delta=abs(X-center(grab))
win=delta<=min(23,16+tries*3.5)
tries++
play(win?2:1)
ui(1,delta>31?'espacio vacío':'va por '+label(grab))
}else if(P==2){
play(3);ui(3,label(grab))
}else if(P==3){
if(grab!=id){gone.push(grab);ui(0,'sigue así.')}
else{play(3);ui(4);if(calm.matches)thread=1}
}else if(P==4){
if(now()-start<1&&!calm.matches)return
if(!added){H.push([+toys[id],to,note]);if(H.length>8)H.shift();added=true;fresh();J.hidden=false}
show()
}else if(P==5)added?M.click():again()
tick()
}
function steer(v){
if(!P){play();bad='';let r=min(272,max(88,v));vel=max(-19,min(19,vel+(rail-r)*.17));rail=r;tick()}
}
L.onclick=()=>P==5?again():steer(rail-23)
R.onclick=()=>P==5?notes():steer(rail+23)
B.onclick=act
window.onkeydown=e=>{
if(D.open||G.reading()||hand||e.key==' '&&e.target.closest('button,a'))return
let i=['ArrowLeft',' ','ArrowRight'].indexOf(e.key)
if(i<0)return
e.preventDefault()
if(!e.repeat||!P&&i!=1)[L,B,R][i].click()
}
C.onpointerdown=e=>{
if(hand||e.button||!e.isPrimary||P==1)return
hand=e;C.setPointerCapture(e.pointerId)
C.onpointermove(e)
}
C.onpointermove=e=>{
if(hand?.pointerId!=e.pointerId)return
let a=C.getBoundingClientRect()
if(!P)steer(360*(e.clientX-a.left)/a.width)
if(P==3&&grab==id&&!calm.matches){thread=min(.6,Math.hypot(e.clientX-hand.clientX,e.clientY-hand.clientY)/150);tick()}
}
C.onpointerup=e=>{
if(hand?.pointerId!=e.pointerId)return
C.onpointermove(e)
hand=null
if(P==5)return R.click()
act()
}
C.onlostpointercapture=C.onpointercancel=e=>{if(hand?.pointerId==e.pointerId){hand=null;thread=0}}
function resume(){
if(paused!=null)start+=now()-paused
paused=null;tick()
}
function stop(){
paused??=now();hand=null;hush();clearTimeout(frame)
}
G.nap(stop,resume)
document.addEventListener('close',resume,true)
window.onhashchange=()=>location.reload()
C.setAttribute('aria-label','arrastra y suelta. también puedes usar las flechas izquierda y derecha y la barra espaciadora. todos los intentos son gratis.')
ui(0);tick()
const [A,U,Y,W]=D.querySelectorAll('input,select,textarea'),box=$('#link'),picks=[...toys].map((x,i)=>{
let s=document.createElement('select')
s.setAttribute('aria-label','peluche '+(i+1))
for(let n of names)s.add(new Option(n))
s.selectedIndex=+x
$('#pile').append(s)
Y.add(new Option())
return s
})
Y.selectedIndex=id
function fresh(){
picks.forEach((p,i)=>Y.options[i].text='cinta · '+(i+1)+' · '+p.value)
file=null;F.textContent='en video';I.textContent='';box.hidden=true
}
D.oninput=fresh
M.onclick=()=>{
stop()
if(!D.dataset.used&&(location.hash||added)){A.value=to;U.value=from}
D.dataset.used=1
fresh();D.showModal()
}
G.fit(D)
$('#back').onclick=()=>D.close()
D.oncancel=e=>{if(busy)e.preventDefault()}
function draft(){
let a=[A.value.trim(),U.value.trim(),flip(W.value.trim()),picks.map(x=>x.selectedIndex).join(''),Y.selectedIndex,H]
if(![a[0],a[1]].every(short))I.textContent='los dos nombres, hasta 14 letras cada uno.'
else if(!a[2])I.textContent='ponle una nota.'
else if(!ok([a[4],a[1],a[2]])||G.write(a).length>=1400)I.textContent='una línea más corta para que quepa en la repisa, por favor.'
else return a
}
$('#send').onclick=()=>{
let a=draft()
if(a)G.send(location.origin+'/es/claw/you/#'+G.write(a),{info:I,box})
}
const opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opt,sound:true})).ok&&m.film).catch(()=>{})
F.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!movie)return I.textContent='prueba con el enlace.'
clip=draft()
if(!clip)return
busy=D.inert=true;F.textContent='0%'
try{
let m=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=Math.round(100*p)+'%'})
file=new File([m.blob],'claw.mp4',{type:'video/mp4'});F.textContent='enviar o guardar'
}catch{I.textContent='prueba con el enlace.';F.textContent='reintentar'}
finally{busy=D.inert=false;clip=null}
}
})()
