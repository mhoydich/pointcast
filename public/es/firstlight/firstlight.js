/* The first morning of the year on our street, or any morning. Whoever gets it brings the sun up with a thumb: it reaches the chimneys, a bakery, somebody on a bicycle, and last of all a window with their name on the misted glass. They wipe a circle, a mug goes up, and what was written is there in the steam. It never asks where the phone is; if it’s still dark by the phone’s own clock, it says so in a small line: pointcast.xyz/firstlight/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,C=$('canvas'),D=$('dialog'),A=$('#go'),Y=$('#say'),F=$('#film'),N=$('input'),W=$('textarea'),S=$('select'),I=$('dialog div'),calm=matchMedia('(prefers-reduced-motion:reduce)'),
{sin,cos,min,max,PI,abs,exp}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
things='mandarina|corona de papel|llave|una planta que aguantó el invierno|nada'.split('|'),
ok=(s,n)=>typeof s=='string'&&G.letters(s).length<=n,
valid=a=>Array.isArray(a)&&[3,4].includes(a.length)&&ok(a[0],18)&&a[0].trim()&&ok(a[1],60)&&Number.isInteger(a[2])&&things[a[2]]&&(a.length==3||ok(a[3],40))&&G.write(a).length<1500
let data=['sam','buenos días, sam.',0],bad='',clip,file,movie
if(location.hash||location.pathname.includes('/you/'))try{
if(location.hash.length>1500)throw 0
let a=G.read()
if(!valid(a))throw 0
data=a
}catch{bad="a este enlace le falta un pedazo. aquí va uno de todos modos."}
function draw(c,t,w,h,live=false){
let [name,msg,k,reply]=live?data:clip||data,
J='#1a253f',W='#fff6ce',Y='#ffbc59',R='#d65438',T='#247175',F='#cce9ed',
e=(x,l=1)=>E((t-x)/l),d=e(1,6),z=e(7.45,1.25),
at=(x,y,q=0,s=1)=>{c.save();c.translate(x,y);c.rotate(q);c.scale(s,s)},end=()=>c.restore(),
b=(f,...p)=>{c.fillStyle=f;c.fillRect(...p)},
o=(f,x,y,r,h=r,q=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,q,0,7);c.fill()},
p=(f,s,n)=>{let a=new Path2D('M'+s)
if(n){c.lineWidth=n;c.strokeStyle=f;c.stroke(a)}else{c.fillStyle=f;c.fill(a)}},
g=(y,h,...a)=>{let l=c.createLinearGradient(0,y,0,h);a.forEach((f,i)=>l.addColorStop(i/(a.length-1),f));return l},
glow=(x,y,r,f='#ffaf4e')=>{let l=c.createRadialGradient(x,y,1,x,y,r);l.addColorStop(0,f+'cf');l.addColorStop(1,f+'00');o(l,x,y,r)},
txt=(s,x,y,n,m,f=W)=>{c.direction=G.way(s);c.textAlign='center';c.fillStyle=f;c.font=n+'px Jost,system-ui';c.fillText(s,x,y,m)},
crown=()=>{p(Y,'-25 10L-29 -14L-14 -2L-6 -19L5 -4L22 -17L15 10');b(R,-24,4,40,3)}
at(w/2,h/2,0,min(w/360,h/450)*(1+2.4*z))
c.translate(-180-93*z,-225+8*z);c.lineJoin=c.lineCap='round'
if(z<1){
b(g(0,175,'#182549','#554f78','#ee937d',W),-20,0,400,400)
c.globalAlpha=d;b(g(0,162,'#659ec3','#c9ebe6','#ffdc94',W),0,0,360,380)
c.globalAlpha=1-d
for(let i=1;i<62;i++)o(W,i*91%360,i*67%117,i%5*.25)
p(W,'277 47A12 12 0 1 1 263 28Q258 45 277 47')
c.globalAlpha=1
for(let i=0;i<35;i++)o('#ffdec544',i*103%360,62+43*sin(i),15+i,1+i%3)
let y=171-126*e(0,7)
glow(93,y,121);o(W,93,y,22)
for(let i=0;i<36;i++){
let x=i*11,y=131+18*sin(i*4)
b('#605779',x,y,13,100);b(Y,x+3,y+6,3,4)
}
b(g(340,450,'#bcd4e0','#788ab0','#45537c'),0,342,360,110)
for(let i=0;i<320;i++)b('#e9fbff55',71*i%360,349+i*31%101,i%19,1)
for(let i of [0,1]){
at(63+210*i,0)
let f=i?'#24606c':'#984441',y=i?121:137
b(f,-105,163,211,190)
for(let j=0;j<74;j++)b('#ffdb9d22',j*43%198-104,174+j*37%175,14,3)
for(let j=0;j<17;j++)o('#fff1d533',67+sin(j+2*t)*6+j,102-j*3,3+j*.44,3)
b(f,55,99,22,56);b(J,52,95,28,9);b(F,52,95,28,3)
p(J,'-106 172L-75 '+y+'H77L106 172')
for(let j=y+6;j<172;j+=8)b('#99bbcb44',-77,j,153,2)
b(F,-78,y,156,4);b(J,-105,170,210,6)
for(let j=0;j<50;j++)b(F,j*31%207-104,169,2,1+j%6)
if(i){
p(J,'-31 121q8 -14 17 -7l6 3h-13l-16 1')
o(J,-18,113,4);o(W,-17,112,1)
}
for(let x of i?[-61,65]:[-68,38]){
b(J,x-29,184,58,58);b('#97b8c9',x-24,188,48,50)
b(J,x-2,186,4,54);b(J,x-24,209,50,3)
b(F,x-32,238,64,5)
}
b(J,26,248,62,105);b(T,31,253,52,94);b(Y,42,302,32,5);o(Y,41,326,3)
b(F,16,348,80,7)
b(J,-93,246,109,99)
if(i)for(let x of [-85,-36]){
b('#385b76',x,255,44,80)
b(F,x,329,44,6);b(J,x,277,44,4)
o(T,x+24,316,10,18);b(R,x+15,318,19,11)
}
if(!i){
b(J,-66,118,132,48);b(Y,-63,120,125,1);txt('06:01',0,140,22,100);txt('P A N A D E R Í A',0,158,13,106,Y)
for(let j=0;j<10;j++)b(j%2?W:R,j*11-94,244,11,18)
}
end()
}
b(g(83,164,'#17264e00','#17264e77'),0,0,360,450)
b(J,179,210,5,145);b(J,171,205,21,4)
p(J,'171 205L167 180H196L192 205M161 180L182 163L202 180')
b(Y,172,183,18,19);glow(181,192,40)
if(t>2){
c.globalAlpha=e(2,.48)
b(g(267,342,Y,W,R),-20,264,95,75)
for(let i=0;i<5;i++){
o('#9d4c31',i*18,320,8,25,.23)
for(let j=0;j<3;j++)o(Y,i*18+3-j*2,306+j*10,5,2,-.25)
}
b(J,49,264,4,77);b(J,0,282,79,4);glow(35,312,91);p(g(344,422,'#ffd77891','#ffae3400'),'0 345H77L156 427H0')
c.globalAlpha=1
}
let edge=83+318*e(5.95,1.92)
if(t>5.93){c.globalAlpha=e(5.93,.24);at(0,edge,-.095)
b(g(-102,4,'#ffc96500','#ffb75954','#fff198aa','#ffdb6400'),-50,-102,470,108);end();c.globalAlpha=1}
if(t>6){
c.globalAlpha=e(6,.4)
for(let x of [115,325]){b(W,x,95,28,3);b(Y,x,98,4,27)}
if(t>6.55){c.globalAlpha=e(6.55,.25);glow(104,194,49);b(W,81,188,17,20)}
c.globalAlpha=e(7,.5)
p('#fbe3a5','0 357H360V450H0')
p('#627ca1','0 365L55 450H123L44 365M108 355L203 450H246L155 355M290 355L360 417V450H339L252 355')
for(let j=0;j<60;j++)o(W,290+j*21%76,349+j%6,j%3*.7)
for(let j=0;j<180;j++)b('#fffce877',j*47%360,358+j*37%93,j%13,1)
c.globalAlpha=1
}
if(t<3){
let x=21+160*t
o('#20223e88',x,406,22,4)
at(x,390+4*sin(t*17),t*7,.7);crown();end()}
if(t>4&&t<7.5){
at(-86+136*(t-4),369)
o('#17264888',0,26,84,5)
for(let i of [-36,36]){
at(i,0,t*9)
for(let j=0;j<9;j++){c.rotate(.7);b(F,-.5,0,1,23)}
end()
p(J,(i-24)+' 0a24 24 0 1 0 48 0a24 24 0 1 0 -48 0',4)
}
p(R,'-36 0L-14 -30H27L0 0H-36M0 0L-17 -41M36 0L22 -48H36',5)
p(J,'-17 -40L-3 -21L'+9*sin(t*11)+' '+9*cos(t*11),10)
p(T,'-16 -43L-8 -73L7 -81',21)
o('#e9a174',6,-85,10);o(J,10,-84,1.5);o(J,5,-91,12,7);b(J,-5,-92,28,4);p(R,'-4 -77L-47 -69L-8 -71L-1 -71',4)
p(J,'-6 -70L9 -53L28 -48',9)
for(let i of [-1,1]){
at(32+i*13,-45,i*.23+.24*sin(t*7),.78)
p(J,'-8 15Q0 -13 8 15',2)
for(let x of [-6,5]){o('#bc5426',x,14,6,23,x*.04);o(W,x,2,4,2,-.3)}
b(i<0?Y:'#ef9650',-13,14,26,30);b(W,-13,15,26,3);end()
}
o(Y,25,-53,4);if(t>6.64)glow(25,-53,23,'#fffadc')
end()
}
}
at(273,212+5*z,0,(.55+.45*z)/3.4);c.translate(-180,-225)
b(J,-7,-7,374,464)
b('#8b5144',5,6,350,432)
at(0,0);c.beginPath();c.rect(16,15,328,390);c.clip()
b(g(0,410,'#17273b','#395569','#ca8363'),0,0,360,420)
glow(54,248,145)
for(let i=0;i<25;i++)o('#ffe19944',180+145*sin(i*8),242+99*cos(i*3),i%12+2)
for(let i of [0,306]){
b('#462d43',i,0,54,405)
for(let j=0;j<3;j++)b('#ac6350',i+17*j,0,9,400)
}
b(g(372,404,'#f9be77','#804349'),0,371,360,51)
o('#542d42aa',189,379,144,10)
at(108,358)
if(!k){
o('#eb6821',0,-11,26,23)
o('#ffb435',-6,-19,18,13)
o(W,-12,-22,5,2)
o('#326549',11,-37,17,6,-.48)
}else if(k==1)crown()
else if(k==2){
o(Y,-16,5,14);o(J,-16,5,7);b(Y,-5,1,38,7);b(Y,20,5,8,10)
}else if(k==3){
for(let i=-3;i<=3;i++){
at(0,-22,i*.39);b(J,-1,-40,2,44);o(i%2?T:'#a0ae58',0,-39,9,22);end()
}
p(R,'-20 -29H20L15 10H-15');b('#f1934b',-23,-32,46,9)
}
end()
let up=e(10,.95)-e(11.13,.68),two=reply!=null?e(11.5,.92):live?e(15,.87):0
function cup(x,y,f,q){
at(x,y,q)
p(f,'38 -70Q95 -92 68 -39Q63 -30 38 -23',13)
p(f,'-50 -87L-42 -7Q0 11 42 -7L50 -87')
o(W,0,-86,51,12);o('#573041',0,-84,43,8)
o('#bd6c39',-4,-82,31,4)
p('#fff6ce88','-42 -73L-36 -16',5)
p(W,'-47 -58Q0 -46 47 -58',3)
for(let i=-2;i<=2;i++)o(Y,17*i,-38-i*i,3)
p('#331d3955','5 -75Q18 -36 3 0L41 -6L50 -86')
end()
}
let y=378-up*73,x=207+17*two
cup(x,y,T,-.09*up)
at(x+71+96*(1-e(9.9,.48)+e(11.63,.5)),y-50,-.18)
p('#b94b36','6 -13L180 7V102L-4 23')
b('#ef8a51',6,-17,25,52)
for(let i=0;i<4;i++)o('#edaa75',-5+i,11*i-15,19-i,8)
o('#ffc088',-12,-21,26,9,.45);end()
function steam(x,y){
for(let i of [-1,1]){
at(x+i*13,y,.13*sin(t*3+i))
p('#fff9df40','0 0C-39 -45 36 -67 0 -112',3)
end()
}
for(let i=0;i<42;i++){
let u=(i/42+t*.42)%1
o('#fff8db09',x+(10+19*u)*sin(u*8+t+i%3),y-178*u,7+21*u,11+26*u)
}
}
steam(x,y-95)
let u=e(8.72,1.25),X=180+sin(7*u)*81,Y0=210+cos(7*u)*74
at(0,0)
c.beginPath();c.rect(0,0,360,410)
let hnd=live&&hand,v=(1-u)**2
if(u)c.ellipse(180+v*(hnd?.dx||0),228+v*(hnd?.dy||0),167*u,182*u,0,0,7)
c.clip('evenodd')
b(g(20,410,'#abcfdf','#82a7bc','#556d85'),0,0,360,420)
c.globalAlpha=e(6.9,.48)
b(g(0,365,'#fff7dd','#f9c589','#f5bc8700'),0,0,360,420)
glow(44,80,157)
c.globalAlpha=1
for(let i=0;i<580;i++){
let x=i*i*43%337+16,y=i*51%389+16
o('#30466929',x,y,1+i%3*.5,1+i%5)
o('#fffee883',x,y+1,i%3*.7)
}
for(let i=0;i<30;i++){
at(17+325*i/29,405,.4*sin(i*37),.28+.62*abs(cos(i*47)))
p('#e5fcff99','0 0V-31M0 -8L-9 -17M0 -14L9 -23M0 -21L-5 -26',1.3)
end()
}
if(t>7.7){c.globalAlpha=e(7.7,.68);at(180,208,-.09)
txt(name,0,2,54,284,'#fffbea')
txt(name,0,0,54,284,'#384758')
end()}end()
if(u&&u<1&&(!live||!hand)){
at(X,Y0+294*(1-E(u*5)+E(5*u-4)),-.46+.23*sin(7*u))
p('#ab4934','-18 56H27L50 292H-33')
o('#efad79',0,13,31,54)
for(let i=-2;i<2;i++)o('#ffbc86',i*12+7,-26,8,42-6*abs(i))
o('#ee9b68',-25,0,10,30,-.8)
end()
}
if(t>12&&reply!==''){
c.globalAlpha=e(12,1)
let l=G.fold(reply??(msg||'buenos días, '+name+'.'),17,4),n=min(33,99/l.length)
b(g(68,254,'#19263e00','#19263e99','#19263e00'),0,68,360,186)
c.shadowColor=J;c.shadowBlur=w/90
l.forEach((s,i)=>txt(s,180,163+n*1.16*(i+.78-l.length/2),n,258))
}
end()
b('#f2a65d',11,405,338,9);b(F,0,429,360,12)
if(two){
at(108,566-139*two,.09)
c.scale(-1.15,1.15);cup(0,0,R,0);steam(0,-96);end()
}
end();end()
}
function sound(rate){
let a=new AudioBuffer({length:15*rate,sampleRate:rate}),x=a.getChannelData(0),r=9
function note(t,l,f){
for(let i=0;i<rate*l;i++){
let u=i/rate
x[Math.round(t*rate)+i]+=K(u*900)*K((l-u)*60)*2.4*f(u,(r=r*16807%2147483647)/1073741824-1)
}
}
for(let i=0;i<42;i++)note(4.2+i*.053+i*i*.00031,.038,(u,n)=>.08*exp(-140*u)*sin(i*.074)*(n+sin(u*10500)))
for(let i of [0,1,2])note(2.65+i*.18,.15,u=>.029*sin(u*21)*sin(u*(10700+1300*i-9200*u)+3*sin(91*u)))
note(11.8,.94,(u,n)=>.12*exp(-63*u)*(n+sin(1160*u))+.056*exp(-9*u)*(sin(5630*u)+.45*sin(8940*u)))
return a
}
window.FIRSTLIGHT={seconds:15,draw,sound}
let t=0,hand,raf,start,goal,ac,buf,src,back=false
function wake(){
try{ac??=new AudioContext();ac.resume().catch(()=>{})}catch{}
}
function play(o,l){
try{
src?.stop();src=ac.createBufferSource();src.buffer=buf??=sound(24000)
src.connect(ac.destination);src.start(0,o,l)
}catch{}
}
function paint(){draw(C.getContext('2d'),t,1080,1350,true)}
function show(){
let [n,s,k,r]=data
A.disabled=!!goal
A.textContent=goal?'· · ·':t<8.7?'subir el sol':t<10?'limpiar el vidrio':t<15?'levantar la taza':t==15&&r==null?'tocar el vidrio':r==null?'contestar':r?'leer las dos':'tu mensaje'
Y.textContent=bad||(t<8.7?'súbelo despacio. el sol te espera.':t<10?n+' · haz un círculo en el vidrio':t<15?'':(r??(s||'buenos días, '+n+'.')))
C.setAttribute('aria-label',t<8.7?'una corona de papel pasa rodando frente a la panadería a las seis y un minuto':t<10?n+' en un vidrio empañado':(t>15||r!=null?'dos tazas':'una taza')+' · '+things[k]+' en la repisa')
$('#again').hidden=!t&&!goal
paint()
}
function tick(){
t=calm.matches?goal:min(goal,now()-start)
if(t>=goal){goal=0;show()}
else{paint();raf=requestAnimationFrame(tick)}
}
function run(g){
goal=g
if(t<15)calm.matches?g==15&&play(11.8,1):play(t,g-t)
start=now()-t
show();tick()
}
function go(){
if(goal||hand)return
bad=''
if(t>=15&&data.length==4)return G.bigger([data[1]||'buenos días, '+data[0]+'.',data[3]].filter(Boolean).join(' · '))
if(t>15)return edit(true)
wake();run(t<8.7?8.7:t<15?15:16)
}
A.onclick=go
C.onpointerdown=e=>{
if(hand||goal||!e.isPrimary||e.button)return
wake();C.setPointerCapture(e.pointerId)
hand={x:e.clientX,y:e.clientY,t,u:0}
}
C.onpointermove=e=>{
if(!hand||!e.isPrimary||hand.t>=10||calm.matches)return
let {x,y,t:a}=hand,j=t,r=C.getBoundingClientRect()
let dist=Math.hypot(e.clientX-x,e.clientY-y)
hand.u=a<8.7?max(hand.u,dist):hand.u+dist
if(a<8.7&&hand.u<8)return
if(a>=8.7){
hand.x=e.clientX;hand.y=e.clientY
hand.dx=360*(e.clientX-r.left)/r.width-180
hand.dy=450*(e.clientY-r.top)/r.height-228
}
t=max(t,a<8.7?min(8.7,a+12*(y-e.clientY)/C.clientHeight):min(10,a+hand.u*2/C.clientWidth))
if(j<2.65&&t>=2.65)play(2.65,.56)
if(j<4.2&&t>=4.2)play(4.2,2.8)
if(j!=t){bad='';cancelAnimationFrame(raf);raf=requestAnimationFrame(paint)}
}
C.onpointerup=C.onlostpointercapture=C.onpointercancel=e=>{
if(!hand||!e.isPrimary)return
let {t:a,u}=hand
hand=null;cancelAnimationFrame(raf)
show()
if(e.type!='pointerup')return
wake()
if(a>=8.7&&a<10)run(15)
else if(t==a&&u<8)go()
}
$('#again').onclick=()=>{
cancelAnimationFrame(raf);src?.stop();hand=null;t=goal=0;show()
}
function date(){
let d=new Date,s=''
$('header small').textContent=d.getDate()==1&&!d.getMonth()?d.getFullYear():''
try{
let {name,lat,lon}=SKY.here()
if(name&&SKY.dark(d,lat,lon))s='allá afuera también está oscuro'
}catch{}
$('#sky').textContent=s
}
let box=$('input[readonly]'),lines=['','']
for(let s of things)S.add(new Option(s))
N.setAttribute('aria-label',N.placeholder)
function fresh(){file=null;F.textContent='como video';I.textContent='';box.hidden=true}
function edit(r){
if(goal){cancelAnimationFrame(raf);src?.stop();t=goal;goal=0;show()}
lines[+back]=W.value;back=r
$('section').hidden=r;W.value=lines[+r]
W.placeholder=r?'solo la taza, o hasta 40 letras':'60 letras, o déjalo en blanco y dirá «buenos días, …»'
W.setAttribute('aria-label',W.placeholder)
fresh();D.showModal();D.scrollTop=0
}
G.fit(D)
D.oninput=fresh
$('#make').onclick=()=>edit(false)
$('#back').onclick=()=>D.close()
D.oncancel=e=>{if(clip)e.preventDefault()}
function draft(){
let s=W.value.trim().replace(/\s+/g,' '),a=back?[...data,s]:[N.value.trim(),s,S.selectedIndex]
if(valid(a))return a
I.textContent=back?'hasta 40 letras':'un nombre de hasta 18 letras y una línea de hasta 60'
}
$('#send').onclick=()=>{
let a=draft()
if(a)G.send(location.origin+'/es/firstlight/you/#'+G.write(a),{info:I,box})
}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
F.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.download=file.name;a.href=URL.createObjectURL(file);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!movie)return I.textContent='mejor manda el enlace'
clip=draft()
if(!clip)return
D.inert=true;F.textContent='0%'
try{
let r=await movie({...opt,seconds:15,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=Math.round(p*100)+'%'})
file=new File([r.blob],'firstlight.mp4',{type:'video/mp4'});F.textContent='enviar o guardar'
}catch{F.textContent='otra vez'}
finally{clip=null;D.inert=false}
}
G.nap(()=>{hand=null;cancelAnimationFrame(raf);G.close(ac);ac=src=null},()=>{
date()
if(goal){wake();run(goal)}else show()
})
onhashchange=()=>location.reload()
date();setInterval(date,60000);show()
document.fonts.ready.then(paint)
})()
