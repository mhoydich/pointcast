/* A home-made LOST poster for a friend, taped to a lamppost in the rain: one friend, last seen laughing at the wrong part of the film, answers to “oi”, reward: the good chair. There’s a face in marker and eight tabs along the bottom to tear off, each with something on it. They tear one, and they can put up a FOUND poster next to it. It prints on one sheet. It’s for a friend somebody misses: if a person is really missing it says to call the police and not to wait. The poster is in the link and nowhere else: pointcast.xyz/lost/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),S=$('section'),Y=$('#say'),A=$('#go'),I=$('#info'),B=$('#film'),L=G.letters,
{sin,cos,PI,min,max,round,abs,exp}=Math,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
abc='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',
sample=['una vieja amistad','en el cine, riéndose cuando no tocaba','¡oye!','el sillón bueno',15,['te guardé tu lugar.']],
labels=['se busca','se le vio por última vez','responde a','recompensa'],limits=[25,60,24,32],
valid=(s,n)=>typeof s=='string'&&s.trim()&&L(s).length<=n,
pic=x=>Number.isInteger(x)&&x>=0&&x<48||typeof x=='string'&&/^([a-zA-Z0-9_-]{2}){1,250}$/.test(x),
ok=a=>Array.isArray(a)&&[6,8].includes(a.length)&&limits.every((l,i)=>valid(a[i],l))&&pic(a[4])&&Array.isArray(a[5])&&[1,8].includes(a[5].length)&&a[5].every(s=>valid(s,36))&&(a.length==6||valid(a[6],100)&&pic(a[7]))
let data=sample,bad='',clip,file,movie,busy
if(location.hash||location.pathname.includes('/you/'))try{
let a=G.read()
if(location.hash.length>1901||!ok(a))throw 0
data=a
}catch{bad="falta parte del enlace. igual hay regalo."}
let c,ink='#202238',red='#ba3026',iv='#fff3d1',sun='#ffbd67',
at=(x,y,a=0,k=1)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(k,k)},pop=()=>c.restore(),
b=(f,...v)=>{c.fillStyle=f;c.fillRect(...v)},
o=(f,x,y,r,h=r)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,0,0,7);c.fill()},
p=(f,s,n)=>{let q=new Path2D('M'+s)
if(n){c.lineCap=c.lineJoin='round';c.lineWidth=n;c.strokeStyle=f;c.stroke(q)}else{c.fillStyle=f;c.fill(q)}},
g=(x,y,u,v,...a)=>{let l=c.createLinearGradient(x,y,u,v);a.forEach((f,i)=>l.addColorStop(i/(a.length-1),f));return l}
function text(s,y,n,w,f=ink,k=90){
let a=L(s),q=[],m=Math.ceil(a.length/k)
while(a.length){ // whole words, unless one is longer than the line
let j=a.lastIndexOf(' ',k)
q.push(a.splice(0,a.length>k?j>0?j+1:k:a.length).join('').trim())
}
if(q.length>m)n*=(m+.5)/q.length
c.font='900 '+n+'px Arial,sans-serif';c.textAlign='center';c.fillStyle=f
q.forEach((s,i)=>{c.direction=G.way(s);c.fillText(s,0,y+n*1.08*(i-(q.length-1)/2),w)})
}
function face(a){
if(typeof a=='string'){
let u,v
for(let i=0;i<a.length;i+=2){
let x=abc.indexOf(a[i])-32,h=abc.indexOf(a[i+1]),y=h%32-16
if(h<32&&i)p(ink,u+' '+v+'L'+x+' '+y,1.6)
else o(ink,x,y,.81)
u=x;v=y
}
return
}
p(ink,'-9 -5Q-7 -12 2 -11C17 -10 12 10 1 10Q-11 9 -9 -5',1.6)
p(ink,['-11 -3Q-10 -16 -2 -12L-4 -15L10 -9','-12 3Q-16 -6 -11 -7Q-14 -15 -6 -12Q-2 -17 2 -12Q10 -16 8 -10Q16 -12 11 -3','-14 5L-10 -11L7 -14L14 5M-9 -6L6 -10','-6 -8L-8 -14L0 -10L4 -15L6 -10L12 -12'][a%4],2)
for(let i of [-4,6]){
if(a&4)p(ink,(i-4)+' -3q4 -3 8 -1q2 7 -6 6q-4 -2 -2 -5',1)
o(ink,i,-1,.9,1.4)
}
if(a&4)p(ink,'0 -2h2',1)
p(ink,['-3 4q4 5 8 0','-2 6l6 -2','1 4q-3 4 2 3q2 -3 -2 -3'][a>>4],1.3)
if(a&8)p(red,'-9 8Q-3 14 10 8L-7 12L-15 10L-18 13',3)
}
function sheet(a,r,t,print){
b(iv,-128,0,256,252)
for(let i=1;i<900;i++)b('#98512410',sin(i*23)*126,1+i*71%250,i%4,.8)
text(r?'APARECIÓ':'SE BUSCA',52,58,232,red)
b(ink,-115,59,230,2)
text(a[0],83,23,229)
at(0,r?143:124,-.05,r?3.15:2.25);face(a[r?7:4]);pop()
if(r)text(a[6],246,16,225,ink,23)
else{
text('SE LE VIO POR ÚLTIMA VEZ',171,10,170,red)
text(a[1],193,14,231,ink,32)
text('responde a “'+a[2]+'”',221,15,227)
text('recompensa · '+a[3],242,14,227,red)
}
if(!print){
for(let j of [-1,1]){
at(j*109,11,.23*j);b('#f5cf89af',-39,-7,78,15);b('#fff9',-38,-6,75,2);pop()
}
let k=19+9*sin(4*t)+4*cos(8*t)
at(128,r?304:252)
p('#27162377',-k+' 1L0 '+-k+'L-7 -6')
p(g(-k,0,0,-k,'#cf9e78','#ffefce','#dfb07e'),-k+' 0L0 '+-k+'L-23 -23');pop()
}
}
function tear(x,z,t){
let u=E((z-.36)/.64),h=11*sin(z*PI),k=11*E(z/.41)
c.globalAlpha=u*.72;b('#13142d',-410,-500,820,1e3);c.globalAlpha=1
at(x*(1-u),252+k-76*u,-.38*sin(PI*z)+1.65*u,1+2.9*u)
c.translate(0,-32*u)
c.scale(max(.012,abs(cos(PI*min(1,u/.8)))),1)
c.shadowColor='#19193699';c.shadowBlur=11;c.shadowOffsetY=8
p(g(-15,0,16,47,'#e4c397',iv,'#fffef3',iv),'-16 1l6 -2l6 3l7 -2l5 2l8 -3V64Q0 '+(64+h)+' -16 64Z')
c.shadowBlur=c.shadowOffsetY=0
if(h>.1)p(g(0,64-h,0,69,'#a6734f',iv),'-16 64Q0 '+(64+h)+' 16 64l-14 '+-h)
for(let i=1;i<174;i++)b('#99482317',15*sin(62*i),3+i*17%60,.5,.23)
at(0,36,-PI/2)
text(u<.4?'toma una  ←':t,2.4,7,46,ink,14)
pop();pop()
}
function poster(a,r,t,z,j,gone,print=false){
c.shadowColor=print?'transparent':'#10132388';c.shadowBlur=19;c.shadowOffsetY=12
b(iv,-128,0,256,r?304:252)
c.shadowBlur=c.shadowOffsetY=0
sheet(a,r,t,print)
if(r)return
for(let i=0;i<8;i++){
let x=i*32-112
if(!print&&(a[5].length==1&&(i==1||i==6)||gone?.has(i)||z&&i==j)){
at(x,251);p(iv,'-16 0h32v4l-8 3l-5 -2l-7 1l-6 -3l-6 3');pop()
continue
}
at(x,252,print?0:.035*sin(t*3+i))
b(iv,-16,0,32,64)
at(0,32,-PI/2)
text(print?a[5][i]||a[5][0]:'toma una  ←',2.2,7,56,ink,15)
pop()
if(i)for(let y=0;y<63;y+=4)b(ink,-16,y,.75,2)
pop()
}
for(let x=-128;x<128;x+=5)b('#493a3477',x,251,2,1)
if(z)tear(j*32-112,z,a[5][j]||a[5][0])
}
let gone=new Set,j=3
function draw(ctx,t,w,h,u){
let live=u!=null,a=live?data:clip||data,r=a.length>6,z=r?0:live?u:K((t-7)/2.1),v=1-E(t/2.4),l=E((t-.55)*1.8)*(.97+.03*cos(11*t)),s=min(w/360,h/450)
c=ctx;at(w/2,h/2,0,s);c.translate(0,-225)
b(g(0,0,0,310,'#212651',r?'#845079':'#d57574',sun),-800,-300,1600,860)
at(-38*v,0)
for(let i=-6;i<7;i++){
let x=i*49,y=153+45*cos(i*31)+i%3*17
b(i%2?'#313051':'#34263e',x,y,50,176)
b(ink,x+9,y-19,8,27)
p(ink,x+' '+y+'l23 -18l30 23h-55')
for(let k=0;k<18;k++)b(sin(i*17+k*21)>.4?sun:'#191d36',x+7+k%3*13,y+13+(k/3|0)*21,7,13)
}
b(g(0,279,0,450,'#14152e','#48527a','#162039'),-400,279,800,290)
for(let i=1;i<510;i++)b(i%3?'#19193166':'#ff987c66',56*(i%9-4)+12*sin(i),280+i*53%179,5+17*cos(i),i%3+1)
for(let x of [-131,146]){
b(ink,x,184,4,96);o('#ff9c5244',x,183,24);o(iv,x,183,5,9)
}
pop()
at(296*v,0)
b(g(-33,0,33,0,'#0d1832','#326068','#122639','#316265','#0e172d'),-33,0,66,500)
for(let i=0;i<111;i++)b(i%2?'#95cddd44':'#0d1830',31*cos(i*17),i*37%450,1,i%23)
for(let i=0;i<19;i++){
at(19*sin(i*19),51+i*73%390,i)
b('#20182c',-4,0,11,4);b('#c5a998',-4,0,10,1.4);pop()
}
p('#538180','-26 100L-158 169L-47 367L13 284')
p('#ce633f','0 136L156 114L68 342H6')
p('#ead4ab','13 161L149 165L141 292L16 317')
if(r){
let h=E((t-2.4)*3)
at(0,367,0,h+.19*sin(PI*h));o(iv,0,0,23);o(red,0,0,20)
p(iv,'0 11C-32 -12 -5 -17 0 -6C6 -20 30 -11 0 11');pop()
}
if(!r)for(let i=0;i<162;i++)b('#d5f3ff54',i*73%380-190,(i*89+312*t)%455,.75,i%9+3)
let glow=c.createRadialGradient(0,30,0,0,30,251)
glow.addColorStop(0,'#fff4b9');glow.addColorStop(.25,'#ffae6099');glow.addColorStop(1,'#ff994500')
c.globalAlpha=l;b(glow,-260,-180,520,470);c.globalAlpha=1
o(l>.3?'#fffdd4':'#cb9870',0,33,58,29)
p(ink,'-89 33Q0 -55 89 33Z');o('#142738',0,33,91,9);o(l>.3?iv:'#9e8479',0,36,78,5)
b(ink,-39,68,78,13);b('#9f7b60',-39,68,78,3)
if(r){
for(let i of [0,1]){
at(i?84:-84,i?131:122,i?.072:-.06,.625);poster(a,i,t);pop()
}
}else{
at(0,97,-.047)
poster(a,0,t,z,live?j:3,live?gone:null)
pop()
}
pop()
if(v){
at(v*215-182,0)
b('#191628',-255,-2,255,460)
for(let i=0;i<18;i++)for(let j=0;j<5;j++)b('#532d3e66',-52*j-51-i%2*18,26*i,50,24)
b('#965057',-6,0,6,450);pop()
}
if(z>.4){
let y=500-169*E((z-.42)/.58)
at(134,y,-.16)
p('#cd7453','-39 93Q-75 2 -38 5L2 9Q50 -48 51 45L44 105')
for(let i=0;i<3;i++){
at(-43+i*8,16+17*i,-.3)
o('#aa5442',0,2,23,11);o('#ed986b',1,0,22,10);pop()
}
at(-17,-5,-.28)
p('#f3a875','-9 43L-17 0Q-18 -35 3 -33Q21 -33 18 13L32 49')
o('#ffcf9e',1,-15,12,13);p('#c56b52','-7 6l14 -2',1);pop()
p('#a82d29','-41 57L37 47L81 185H-44')
for(let i=0;i<9;i++)b('#ffc55d88',-37+i*9,58-i,3,34)
pop()
}
pop()
}
function sound(rate){
let b=new AudioBuffer({length:rate*12,sampleRate:rate,numberOfChannels:1}),x=b.getChannelData(0),s=11,v=0
for(let i=0;i<x.length;i++){
let t=i/rate,u=t-7,n=(s=s*16807%2147483647)/1073741824-1
v+=.23*(n-v)
x[i]=(.067*v+.011*n+.009*sin(387*t)+.007*sin(t*680+4*sin(t*3)))*K(t*3)*K(12-t)
if(!(clip||data)[6]&&u>0&&u<2.1){
let k=u-.61
x[i]+=(n-v)*(.046*sin(u*12)**2*K(3*u)+(k>0&&k<.58?.47*exp(-5*((k*29+3*k*k)%1)):0))+.43*v*exp(-9*abs(k-.54))
}
}
return b
}
window.LOST={seconds:12,draw,sound}
let tape,start=now(),hand,z=0,pull,raf,ac,src,reply=data.length>6
function line(){return data[5][j]||data[5][0]}
function paint(){
cancelAnimationFrame(raf)
if(document.hidden||G.reading())return
if(pull!=null)z=calm.matches?1:K((now()-pull)/2.1)
if(z==1&&pull!=null){
pull=null;gone.add(j);Y.textContent=line()
A.textContent='otra tira';$('#found').hidden=false
}
draw(C.getContext('2d'),calm.matches?4:now()-start,864,1080,z)
if(!calm.matches&&(z<1||now()-start<3))raf=requestAnimationFrame(paint)
}
function play(crack=false){
try{
ac??=new AudioContext();ac.resume()
src?.stop();tape??=sound(16000);src=ac.createBufferSource();src.buffer=tape
src.connect(ac.destination);src.start(0,crack?7.2+z:7+z*2.1,crack?.06:2.1)
}catch{src=null}
}
function rip(){
start=min(start,now()-3)
pull=now()-2.1*z
play();paint()
}
function next(k){
for(let i=0;i<8;i++){
let n=(k+i)%8
if((data[5].length==8||n!=1&&n!=6)&&!gone.has(n))return n
}
gone.clear();return next(k)
}
let desc=data.slice(0,4).map((s,i)=>labels[i]+' · '+s).join('\n')
function read(){G.bigger(desc+'\n\n'+(reply?'apareció · '+data[6]:[...new Set([...gone].map(i=>data[5][i]||data[5][0]))].join('\n')))}
$('#read').onclick=read
A.onclick=()=>{
if(reply)return read()
if(hand||pull!=null)return
if(z==1){
z=0;j=next(j+1);Y.textContent='';rip()
}else rip()
}
C.onpointerdown=e=>{
if(!e.isPrimary||e.button||hand||pull!=null)return
if(z==1){
if(gone.size==(data[5].length==8?8:6))gone.clear()
z=0;j=next(j+1);Y.textContent='tira de una hacia abajo';A.textContent='arranca una';paint();return
}
let a=C.getBoundingClientRect(),x=360*((e.clientX-a.left)/a.width-.5),y=450*(e.clientY-a.top)/a.height
let X=x*cos(.047)-(y-97)*sin(.047),h=x*sin(.047)+(y-97)*cos(.047),i=Math.floor((X+128)/32)
if(reply||z==1||h<248||h>322||i<0||i>7||gone.has(i)||next(i)!=i)return
start=min(start,now()-3)
j=i
C.setPointerCapture(e.pointerId);hand=e
}
C.onpointermove=e=>{
if(e.pointerId==hand?.pointerId&&!calm.matches){
let q=.34*K((e.clientY-hand.clientY)/54)
if((q*18|0)>(z*18|0))play(true)
z=q;paint()
}
}
C.onpointerup=e=>{if(hand?.pointerId==e.pointerId){hand=null;rip()}}
C.onpointercancel=C.onlostpointercapture=e=>{if(hand?.pointerId==e.pointerId){hand=null;z=0;paint()}}
Y.textContent=bad||(reply?'apareció · '+data[6]:'se busca · '+data[0])
if(reply){A.hidden=true;$('#read').textContent='leer ambos'}
let back,fields=[],tabs,art,sketch,pen,pad
function fresh(){
$('aside').replaceChildren();file=null;B.textContent='en video';I.textContent='';$('dialog input[readonly]').hidden=true
}
D.oninput=fresh
function edit(r){
hand=null;if(z<1)z=0;pull=null;src?.stop()
if(back===r)return D.showModal()
back=r;fresh();S.replaceChildren()
function add(n,s){
let a=document.createElement(n)
a.setAttribute('aria-label',s);S.append(a);return a
}
function field(s){
let a=add('input',s);a.placeholder=s;a.dir='auto';return a
}
function button(s,f){
let a=add('button',s);a.textContent=s;a.onclick=()=>{fresh();f()};return a
}
if(r){S.append('APARECIÓ · '+data[0]);fields=[field('¿dónde? · 100')]}
else{
let m=add('select','qué se busca')
for(let s of ['¿qué se busca?','una vieja amistad','una hermana','quien corre conmigo','el otro calcetín'])m.add(new Option(s))
fields=labels.map((s,i)=>field(s+' · '+limits[i]))
m.onchange=()=>{if(m.selectedIndex)fields[0].value=m.value}
tabs=[field('las ocho tiras · 36')]
let all=button('una frase distinta en cada tira',()=>{
if(tabs.length==1)for(let i=2;i<=8;i++){
let a=field('tira '+i+' · 36')
all.before(a);tabs.push(a)
}
let h=all.textContent=='igual en todas'
for(let a of tabs.slice(1))a.hidden=h
tabs[0].ariaLabel=tabs[0].placeholder=h?'las ocho tiras · 36':'tira 1 · 36'
all.textContent=h?'una frase distinta en cada tira':'igual en todas'
})
}
S.append(document.createElement('br'),'dibuja aquí o deja que lo intente yo · 250 puntos')
pad=add('canvas','dibuja aquí');pad.width=640;pad.height=320
art=r?9:15;sketch=''
function show(){
c=pad.getContext('2d')
b(iv,0,0,640,320)
at(320,160,0,10);face(sketch||art);pop()
}
for(let [i,s] of ['pelo','lentes','bufanda','boca'].entries())button(s,()=>{
if(sketch)return I.textContent='borra tu dibujo para ver mi versión'
let k=[1,4,8,16][i],n=[4,2,2,3][i]
art+=(Math.floor(art/k)%n==n-1?1-n:1)*k
show()
})
button('borrar dibujo',()=>{sketch='';show()})
function mark(e,start){
let r=pad.getBoundingClientRect(),a=round(K((e.clientX-r.left)/r.width)*63),h=round(K((e.clientY-r.top)/r.height)*31)
if(!start&&sketch.slice(-2)[0]==abc[a]&&abc.indexOf(sketch.at(-1))%32==h)return
if(sketch.length>=500)return I.textContent='se secó el marcador · borra para empezar de nuevo'
sketch+=abc[a]+abc[h+32*start]
fresh();show()
}
pad.onpointerdown=e=>{
if(!e.isPrimary||e.button)return
pad.setPointerCapture(pen=e.pointerId);mark(e,1)
}
pad.onpointermove=e=>{if(e.pointerId==pen)mark(e,0)}
pad.onlostpointercapture=pad.onpointercancel=pad.onpointerup=()=>pen=null
show();D.showModal();D.scrollTop=0
}
function draft(){
let v=fields.map(x=>x.value.trim()),p=sketch||art
let a=back?[...data,v[0],p]:[...v,p,(tabs.length>1&&!tabs[1].hidden?tabs:[tabs[0]]).map(x=>x.value.trim())]
if(ok(a))return a
let inputs=back?fields:fields.concat(tabs.filter(b=>!b.hidden))
let b=inputs.find((x,i)=>!valid(x.value.trim(),back?100:limits[i]||36))
if(b)b.focus()
I.textContent=b?'revisa '+b.placeholder:'revisa el dibujo'
}
$('#send').onclick=()=>{
let a=draft()
if(!a)return
let s=G.write(a)
if(back&&s.length>1900)return I.textContent='prueba con una respuesta más corta o una cara de las que ya están hechas. tu dibujo sigue aquí.'
if(s.length>1900||!back&&s.length>1740)return I.textContent='un poco más corto para que quepa en el enlace, por favor'
G.send(location.origin+'/es/lost/you/#'+s,{info:I,box:$('dialog input[readonly]')})
}
G.fit(D)
$('#make').onclick=()=>edit(false)
$('#found').onclick=()=>edit(true)
$('#back').onclick=()=>D.close()
D.oncancel=e=>{if(busy)e.preventDefault()}
document.addEventListener('close',paint,true)
function printPage(){
let a=D.open?draft():data
if(!a)return false
let q=document.createElement('canvas')
q.width=1536;q.height=1896;c=q.getContext('2d');c.setTransform(6,0,0,6,768,0)
poster(a,!!a[6],0,0,0,null,true)
$('article').replaceChildren(q);return true
}
$('#peek').onclick=()=>{
if(printPage()){
let a=$('aside');a.replaceChildren($('article canvas'));a.scrollIntoView()
}
}
window.onbeforeprint=printPage
$('#print').onclick=$('#paper').onclick=()=>{if(printPage())window.print()}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opt,sound:true})).ok&&m.film).catch(()=>{})
B.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!movie)return I.textContent='prueba con el enlace'
clip=draft()
if(!clip)return
busy=D.inert=true
try{
let r=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>B.textContent=round(100*p)+'%'})
file=new File([r.blob],'lost.mp4',{type:'video/mp4'})
B.textContent='enviar o guardar'
}catch{B.textContent='reintentar'}
finally{busy=D.inert=false;clip=null}
}
G.nap(()=>{hand=null;G.close(ac);ac=src=null;cancelAnimationFrame(raf)},()=>{if(pull==null&&z<1)z=0;paint()})
window.onhashchange=()=>location.reload()
paint()
})()
