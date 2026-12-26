/* A karaoke song about somebody. Three to six short lines go into the machine in the back room of a bar, and out comes the song: the words across the bottom filling with color, a little ball hopping from syllable to syllable, and behind them one swan, a horse, or a couple who’ve fallen out on a pier. Three tunes, six films, and four songs to borrow for whoever can’t write one. Nothing listens, so they can sing it out loud. There’s a score at the end and it’s always kind. The words are in the link and nowhere else: pointcast.xyz/karaoke/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,L=G.letters,C=$('canvas'),D=$('dialog'),F=$('#film'),Y=$('#say'),A=$('#go'),I=$('form div'),[,T,N,R,P,W,M,S,,,,B]=$('form').elements,
{sin,cos,PI,min,max,floor,exp}=Math,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),split=s=>s.split('|'),
songs=["ya no gotea|@, diste con la fuga|una gomita bastó|ahora oigo el reloj|¿me lo arreglas también?",
"velas de más|@, prendimos las velas|la sala se tiñó de oro|hasta la alarma de humo|dio un do y no lo soltó",
"tarde otra vez|@, salí a tiempo|volví por la llave|volví por el pay|el pay vino conmigo",
"buen perro|@, nos salvaste|de esa silla vacía|seis horas de guardia|la silla sigue ahí"].map(split),
tunes=split('balada de rock|máquina de aplausos|última ronda'),films=split('un cisne|el muelle|la fuente|a la deriva|un caballo|el faro'),
praise=split('dos notas se adelantaron. las dos sonaron mejor.|el hielo dejó de sonar.|la última nota sigue aquí.|en la cocina piden otra.|quien cuida la puerta ya se sabe la letra.|las sillas se dieron la vuelta.|hasta el letrero de salida se quedó.|el ventilador de techo llevó el ritmo.')
let v=[songs[0][0],'sam','jo',songs[0].slice(1),0,0],bad='',clip,ac,start,raf,movie,file,score=-1,clap=-1
let rated
function rate(){
if(clip)return rated==G.write(clip.a)?score:clip.id%8
rated=G.write(song.a)
fresh()
try{score=Number(localStorage.getItem('karaoke.plays'))||0;localStorage.setItem('karaoke.plays',score+1)}catch{score++}
return score
}
const reason=k=>praise[k]||'la mesa '+(floor(k/8)+1)+split(' quiere una copia.| pidió otra.| hizo la segunda voz.| te guardó el sitio.| agitó una servilleta.| se puso de pie.| sacó las cucharas.| te contrató para el viernes.')[k%8]
function lines(a){
let l=a[3].map(s=>s.replaceAll('@',()=>a[2]))
if(l.length&&l.length<6&&/^@, \S/.test(a[3][0])&&L(l[0]).length>26)
l.splice(0,1,a[2]+',',l[0].slice(a[2].length+2))
return l
}
function valid(a){
let ok=(s,n)=>typeof s=='string'&&s.trim()&&s.length<400&&L(s).length<=n
return Array.isArray(a)&&a.length==6&&a.slice(0,3).every(s=>ok(s,20))&&Array.isArray(a[3])&&a[3].length>=3&&a[3].length<=6&&a[3].every(s=>ok(s,26))&&lines(a).every(s=>ok(s,26))&&[4,5].every(i=>Number.isInteger(a[i])&&a[i]>=0&&a[i]<(i==4?3:6))&&G.write(a).length<900
}
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read()
if(!valid(a)||location.hash.length>900)throw 0
v=a
}catch{bad="falta parte del enlace. igual hay regalo."}
function units(s){
return s.match(/\S+\s*/gu).flatMap(w=>{
let a=L(w),b=[],j=0,p=-1
for(let [i,x] of a.entries())if(/[aeiouyαεηιουωаеёиоуыэюя]/i.test(x.normalize('NFD')[0])){
if(p>=0&&i>p+1&&!(/^e\W*$/i.test(a.slice(i).join(''))&&!/[^aeiou]le\W*$/i.test(w))){
b.push(a.slice(j,i-1).join(''));j=i-1
}
p=i
}
if(p<0&&/\p{L}/u.test(w)){
for(let x of a)if(b.length&&!/\p{L}/u.test(x))b[b.length-1]+=x;else b.push(x)
return b
}
return b.concat(a.slice(j).join(''))
})
}
function plan(a){
let m=a[4],beat=[.64,.53,.73][m],l=lines(a),end=6+l.length*4,id=23
for(let s of G.write(a))id=(id*31+s.charCodeAt())%9000
let bars=l.map(s=>{
let q=units(s),n=q.length,b=n<=8?8:n<=12?12:n<=16?16:n<=24?24:32
return q.map((x,i)=>[x,floor(i*b/n)*4/b])
})
return {a,m,beat,bars,l,end,id:id+1000,seconds:Math.ceil(end*beat+2.9)}
}
let song=plan(v)
function sound(rate,tap=false){
let {m,beat,end,bars,seconds}=clip||song,b=new AudioBuffer({sampleRate:rate,length:rate*(tap?.25:seconds)}),x=b.getChannelData(0),r=61
function add(t,d,f){
let k=Math.round(t*rate)
for(let i=0;i<rate*d&&k+i<x.length;i++){
let u=i/rate
x[k+i]+=f(u,(r=r*16807%2147483647)/1073741824-1)*K(500*u)*K(25*(d-u))
}
}
function clap(t){add(t,.23,(u,r)=>.39*r*exp(-19*u)*(.25+.75*sin(194*u)**6))}
if(tap){clap(0);return b}
function note(t,n,d,h){
let w=1382*2**(n/12)
add(t*beat+(h==2?.035:0),d,(u,r)=>{
let p=w*u,q=p+.11*sin(33*u)+.07*sin(29*u)
return h==2?.113*K(u*18)*(sin(q)+.48*sin(2*q)+.36*sin(3*q)+.19*sin(5*q)+.73*sin(q*1.006)+.045*r)*K((d-u)*8):h?.22*sin(p)*exp(-3*u):.081*(sin(p)+.34*sin(2.01*p)+.15*sin(4*p))*exp(-2.6*u)
})
}
for(let i=2;i<6;i++)add(i*beat,.13,u=>.23*sin(5400*u)*exp(-43*u))
for(let i=0;i<=bars.length;i++){
let t=i*4+6,last=i==bars.length,n=(last?0:[[0,-5,-3,-7],[0,3,5,-2],[0,-3,2,-5]][m][i%4])+(!m&&i>=bars.length-1?2:0),
ch=[0,m==1||i%4==2&&!last&&m!=2?3:4,7,12,14]
for(let j=0;j<4;j++){
note(t+j*.5,n+ch[j],1.25,0)
if(m==2&&!last)note(t+2+j*.4,n+ch[3-j]+12,.8,0)
if(!j||j==2&&!last)note(t+j,n-12,1,1)
if(last)continue
if(!j||j==2||m==1)add((t+j)*beat,.27,u=>.32*sin(331*u-12*exp(-36*u))*exp(-14*u))
if(m==0&&j%2)add((t+j)*beat,.38,(u,r)=>.17*(r+sin(1190*u))*exp(-13*u))
if(j%2&&m==1)clap((t+j)*beat)
add((t+j+.5)*beat,.11,(u,r)=>.09*r*exp(-32*u))
}
if(last){note(t,n+12,1.45,2);break}
let q=bars[i]
q.forEach(([,p],j)=>{
let d=(q[j+1]?.[1]??4)-p
note(t+p,n+ch[+['12324321','20231203','32101212'][m][(j+i*2)%8]],d*beat+.055,2)
})
}
for(let i=0;i<x.length;i++)x[i]=.81*Math.tanh(x[i]+.23*(x[i-Math.round(rate*.27)]||0))
return b
}
function draw(c,t,w,h,live=false){
let {a:[title,from,to,,m,j],bars,beat,l,end,id}=live?song:clip||song,
u=t/beat,p=u-6,i=min(l.length-1,max(0,floor(p/4))),v=p-i*4,
q=live&&matchMedia('(prefers-reduced-motion:reduce)').matches,
z=min(w/360,h/450),ink='#20152f',iv='#fff4d5',gold='#ffd161',pink='#fa5871',
at=(x,y,r=0)=>{c.save();c.translate(x,y);c.rotate(r)},pop=()=>c.restore(),
b=(f,...a)=>{c.fillStyle=f;c.fillRect(...a)},
o=(f,x,y,r,h=r,d=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,d,0,7);c.fill()},
g=(h,...a)=>{let v=c.createLinearGradient(0,0,0,h);a.forEach((f,i)=>v.addColorStop(i/(a.length-1),f));return v},
path=(s,f=ink,d)=>{let p=new Path2D('M'+s);if(d){c.lineWidth=d;c.strokeStyle=f;c.stroke(p)}else{c.fillStyle=f;c.fill(p)}},
txt=(s,y,n=25,f=iv,r=328)=>{
c.textAlign='center';c.direction=G.way(s);c.font='700 '+n+'px Jost,system-ui';c.fillStyle=f;c.fillText(s,180,y,r)
}
at(w/2,h/2);c.scale(z,z);c.translate(-180,-225)
b(ink,-400,-400,1200,1200)
c.beginPath();c.rect(0,0,360,450);c.clip()
if(t<0){
b(g(450,'#a84438','#56202a','#240f23'),0,0,360,450)
for(let k=0;k<400;k++)b('#ffb57220',k*97%530-190,k*31%447,185,1)
for(let i=0;i<7;i++)o('#ff744637',53*i,25+15*sin(i),25,61)
for(let i=0;i<9;i++){
c.beginPath();c.arc(290,346,57+sin(i)*3,i,i+5);c.strokeStyle='#f89b6644';c.lineWidth=2;c.stroke()
}
at(180,219,-.112);c.translate(-180,-219)
b('#160d27aa',47,101,285,260);b(iv,37,88,286,262)
b(ink,46,97,268,66)
txt('★  K A R A O K E  ★',125,21,gold)
txt('C A N C I Ó N   P E D I D A',148,12)
txt(title,216,39,'#bf3846',260)
txt('N.º '+id,248,17,ink,260)
txt('para '+to,283,19,ink,260)
for(let i=45;i<317;i+=8)b('#a34b43',i,297,4,1)
txt('T O C A   P A R A   O Í R',331,17,'#b53344')
pop()
path('390 412Q91 380 67 475',ink,6)
at(242,394,.22)
b(ink,-17,-11,88,24);b('#80505c',-5,-6,70,4);b(gold,1,-11,6,23)
o('#b49a93',-24,0,24)
for(let i=-17;i<20;i+=5)b('#382a45',-39,i,31,2)
pop()
}else{
if(q)t=1
let night=j%2,r=sin(t*.53),x=[237,84,250,180,88,269][j]+29*r,y=123+t*1.8,
a=E((t%6-1.5)*2)*E(5-t%6)
b(g(245,...(night?['#221742','#82477b','#e88381','#ffc279']:['#344783','#907aca','#ff9782','#ffdf89'])),0,0,360,450)
for(let i=0;i<95;i++){
o('#ffe9c242',i*31%470-60+r*20,121+51*sin(i*57),i%43,1+i%4)
o('#fff9',i*89%360,i*37%115,i%3*.6)
}
for(let i=6;i;i--)o('#ffe88315',x,y,21+i*12)
o(iv,x,y,30)
for(let k=0;k<3;k++)for(let i=0;i<360;i+=3){
let h=187+k*15+(20*sin(i*.02)+9*sin(i*.051+k*18)+5*sin(i*.13))*sin(k+2)
b(['#a44b65','#693b62','#37305a'][k],i,h,4,120)
}
b(g(340,ink,'#fa9675','#775389',ink),0,219,360,231)
for(let i=0;i<320;i++){
let h=i*71%125
b(i%2?'#fff6d533':'#2e1a593d',i*53%394-33+4*sin(i+t),219+h,30,1)
b('#ffe6ad99',x+sin(i*41)*(8+h*.35)+6*sin(i+t*3),219+h,i%14,1)
}
if(j==2)for(let i=0;i<22;i++){
let h=45+40*sin(i*13)
b('#57314e',17*i,219-h,17,h)
for(let k=7;k<h;k+=12)b('#ffc571',17*i+4,219-k,3,5)
}
at(180+8*sin(t*.39),265+2*r)
if(!j){
at(-29+26*r,0,0)
for(let i=0;i<5;i++)o('#ffe4c383',0,4+i*5,80-5*i,1)
o('#ffe0e4',0,-18,55,23)
path('-59 -55Q-26 -29 18 -39Q-2 -70 -59 -55',iv)
path('-62 -49Q-4 -54 27 -24Q-37 8 -62 -49',iv)
at(32,-23,1.37*a)
path('0 0C46 -12 -5 -95 39 -69',iv,13)
o(iv,40,-68,13,10);o(ink,43,-70,2)
path('50 -69L68 -58L48 -62','#e05a28')
pop()
for(let i=0;i<9;i++)o('#ffdcbc99',110+7*sin(i),i*2,32*a,1)
pop()
}else if(j==1||j==2){
if(j==2){
for(let k=-5;k<=5;k++){
let h=120+26*sin(t*2+k)
for(let i=0;i<45;i++){
let x=i/45
o('#c5edff99',41+k*x*(16+a*11),-h*(1-x*x)-15,2+sin(i+t*5))
}
}
path('-55 -18H139L103 8H-23','#483352')
o('#f9d1b9',42,-19,97,7)
}
for(let k of j==1?[-1,1]:[-1]){
at(k*55,9,j==2?-.18*a:0)
o(ink,0,-97,12,15)
path('-9 -86Q-22 -84 -17 -35H16L15 -74Q14 -89 -9 -86')
for(let i of [-1,1])path(i*8+' -46l'+i*4+' 49h'+k*7,ink,9)
o(ink,j==2?10:k*9,-96,6,3)
path('-12 -79L-19 -48M10 -77L17 -53',ink,6)
if(j==2)for(let i=0;i<13;i++)o('#c8eaff',i*13%31-16,-100+i*13%54,a*1.8,a*4)
if(j==1&&k<0)path('-11 -84L-25 -24H25L10 -84','#622344')
if(j==1&&k==1){
path('12 -53V-134',ink,3)
at(12,-135)
c.scale(1,1-2*a)
path('-55 0Q0 -70 55 0Q30 -10 0 0Q-30 -10 -55 0','#bf294a')
pop()
}
pop()
}
b(ink,-220,15,440,14)
for(let i=-2;i<=2;i++)b(ink,i*85,25,11,70)
}else if(j==3){
path('-210 -61L-80 6H80L210 -61V99H-210','#cf735c')
for(let k of [-1,1])path('0 7L'+k*193+' -76v-35M'+k*145+' -55v-26',iv,3)
b('#613344',-170,6,340,31)
for(let i of [-110,110]){o(gold,i,14,16);o(ink,i,14,13);path(i+' 13l3 -9',iv,2)}
at(0,-9,5*a+.18*r)
for(let i=0;i<8;i++){c.rotate(PI/4);b(ink,-4,-76,8,76)}
c.beginPath();c.arc(0,0,57,0,7);c.strokeStyle=ink;c.lineWidth=12;c.stroke()
o(gold,0,0,11);pop()
}else if(j==4){
o(ink,0,43,260,50)
at(-20,-3)
path('-94 -8Q-101 -76 -61 -79Q-39 -84 4 -79L46 -128L66 -143L69 -128L87 -117L99 -92L87 -85L58 -105L41 -55Q38 -41 20 -38L26 13H18L6 -36L-38 -39L-54 -12L-50 13H-60L-67 -12L-61 -39L-73 -66Z')
path('-46 -43L-36 12M32 -49L44 12',ink,7)
o(iv,72,-117,2)
at(128-33*a,-111+12*a+sin(t*6)*5,1.5*a)
for(let k of [-1,1])o(gold,7*k,-3,8,4,k*sin(t*22))
pop();pop()
}else{
o(ink,-60,28,233,58)
path('-78 -21L-59 -141H-33L-13 -21')
b(ink,-69,-163,46,32);b(gold,-63,-159,34,20)
path('-76 -163L-46 -185L-16 -163')
at(-46,-148,1.6*a)
path('0 0L330 -59V59','#fff4a74d');pop()
for(let i=0;i<5;i++)path(36+18*i+' -43q7 -6 14 0q6 -6 13 0',iv,1.3)
}
pop()
if(j==4)for(let i=0;i<54;i++)path(i*7+' 307l'+(r*6)+' '+(-8-i%23),ink,2)
for(let i=0;i<450;i+=3)b('#24123218',0,i,360,1)
b(g(360,'#21163200','#180e2300','#13091f'),0,0,360,450)
if(u<6){
b('#190d2a77',0,0,360,450)
txt(title,78,37);txt('al estilo de '+from,112,21,gold)
}
if(u>=end){
let k=live?score:clip?.k??id%8
at(180,311);c.scale(1,q?1:1+.12*sin(PI*K((u-end)*1.8)));c.translate(-180,-311)
txt(to,311,28,iv,306);pop()
txt('★   '+(94+k%7)+' / 100   ★',353,33,gold)
txt(reason(k),389,21)
}else{
if(u<6)for(let j=0;j<4;j++)o(u>=j+2?gold:'#fff6',132+j*32,273,floor(u)==j+2?10:6)
if(u>=2){
for(let a=i==l.length-1&&i%2?i-1:i;a<min(i+2,l.length);a++){
let s=l[a],y=345+65*(a%2),d=G.way(s)=='rtl'?-1:1
c.font='700 31px Jost,system-ui'
let width=s=>c.measureText(s).width,w=min(332,width(s)),x=180-d*w/2,h=0,b=bars[a],r=a<i?w:0
txt(s,y,31,iv,332)
if(a>i||p<0)continue
if(a==i){
let str=''
for(let j=0;j<b.length;j++){
let [word,start]=b[j],end=b[j+1]?.[1]??4
str+=word
let z=w*width(str)/(width(s)||1)
if(v>=start&&v<end){
let k=(v-start)/(end-start)
r=h+(z-h)*k
o(pink,x+r*d,y-31-(q?0:14*sin(k*PI)),7)
o(iv,x+r*d-2,y-33-(q?0:14*sin(k*PI)),2)
}
h=z
}
}
at(0,0);c.beginPath();c.rect(x-d,y-39,d*(r+2),54);c.clip();txt(s,y,31,'#4cf8e1',332);pop()
}
}
}
if(live&&u<end&&u-clap<.5&&clap>=0)txt('✦',246,44,iv)
}
pop()
}
window.KARAOKE={get seconds(){return (clip||song).seconds},draw,sound}
let playing=false,t=-1
function play(b){
let s=ac.createBufferSource()
s.buffer=b;s.connect(ac.destination);s.start()
}
function paint(){
cancelAnimationFrame(raf)
if(playing){
t=(ac?ac.currentTime:performance.now()/1000)-start
if(t>=song.seconds){playing=false;A.textContent='otra vez'
Y.textContent=(94+score%7)+' / 100 · '+reason(score)}
else raf=requestAnimationFrame(paint)
}
off.hidden=!playing
draw(C.getContext('2d'),t,1080,1350,true)
}
let off=document.createElement('button')
off.textContent='parar';off.onclick=stop;A.after(off)
function stop(){
playing=false;G.close(ac);ac=null;t=-1;clap=-1
Y.textContent=bad||"no te oye. canta de todos modos."
A.textContent='empezar';paint()
}
function run(){
if(playing){
clap=t/song.beat
if(ac){ac.resume().catch(()=>{});play(sound(24000,true))}
return
}
rate()
Y.textContent="no te oye. canta de todos modos."
try{
ac??=new AudioContext()
let ctx=ac
ctx.onstatechange=()=>{if(ac==ctx&&ctx.state=='interrupted')stop()}
ac.resume().catch(()=>{if(ac==ctx){ac=null;start=performance.now()/1000-t}})
let b=sound(24000)
start=ac.currentTime;play(b)
}catch{ac=null;start=performance.now()/1000}
playing=true;A.textContent='aplaude';clap=-1;paint()
}
A.onclick=C.onclick=run
C.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)run()}}
$('#read').onclick=()=>G.bigger(song.l.join('\n'))
function label([t,n,r]){C.setAttribute('aria-label',t+' para '+r+', al estilo de '+n+'. empieza o aplaude')}
label(v)
Y.textContent=bad||"no te oye. canta de todos modos."
for(let [p,l] of [[P,songs.map(a=>a[0])],[M,tunes],[S,films]])l.forEach(s=>p.add(new Option(s)))
function fresh(){
I.textContent='';B.hidden=true;F.textContent='en video';file=null
}
P.onchange=()=>{
let [s,...a]=songs[P.selectedIndex]
T.value=s;W.value=a.join('\n');fresh()
}
P.onchange()
N.value=v[2];R.value=v[1];M.selectedIndex=v[4];S.selectedIndex=v[5]
$('form').oninput=fresh
function draft(){
let a=[T.value.trim(),N.value.trim(),R.value.trim(),W.value.split('\n').map(s=>s.trim()).filter(Boolean),M.selectedIndex,S.selectedIndex]
if(valid(a))return a
let j=lines(a).findIndex(s=>L(s).length>26)
if(j>=0)I.textContent='línea '+(j+1)+' · hasta 26 letras con el nombre'
else I.textContent='nombres y título de hasta 20 letras. de 3 a 6 versos de hasta 26, con el nombre. ¿un poco más corto?'
I.scrollIntoView({block:'nearest'})
}
G.fit(D)
$('#make').onclick=()=>{stop();D.showModal()}
$('#back').onclick=()=>{song=plan(v);label(v);stop();D.close()}
$('#try').onclick=()=>{
let a=draft()
if(a){song=plan(a);label(a);D.close();run()}
}
$('form').onsubmit=e=>{
e.preventDefault()
let a=draft()
if(a)G.send(location.origin+'/es/karaoke/you/#'+G.write(a),{info:I,box:B})
}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
D.oncancel=e=>{if(clip)e.preventDefault()}
F.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.download=file.name;a.href=URL.createObjectURL(file);a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),30000);return
}
let a=draft()
if(!a)return
if(!movie)return I.textContent='prueba con el enlace'
fresh();clip=plan(a);clip.k=rate();D.inert=true;F.textContent='0%'
try{
let r=await movie({...opt,seconds:clip.seconds,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=Math.round(p*100)+'%'})
file=new File([r.blob],'karaoke.mp4',{type:'video/mp4'});F.textContent='enviar el video'
}catch{I.textContent='prueba con el enlace';F.textContent='reintentar'}
finally{clip=null;D.inert=false}
}
G.nap(()=>{ac?.suspend().catch(()=>{});cancelAnimationFrame(raf)},g=>{if(ac)ac.resume().catch(()=>{});else start+=g;paint()})
window.onhashchange=()=>location.reload()
paint();document.fonts.load('700 24px Jost').then(paint,paint)
})()
