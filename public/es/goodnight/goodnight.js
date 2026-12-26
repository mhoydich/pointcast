/* Sixty windows in a harbor town. They put them out one by one, each light goes up into the sky, and together they make a picture. The town is grown from the name, so everybody has their own: pointcast.xyz/goodnight/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),el=$('canvas'),D=$('dialog'),[N,W,B]=document.querySelectorAll('input'),S=$('select'),I=$('#status'),F=$('#film'),M=$('#mute'),Y=$('#say'),A=$('#go'),G=GIFT,
{sin,cos,min,max,abs,PI}=Math,C=x=>min(1,max(0,x)),calm=matchMedia('(prefers-reduced-motion:reduce)')
let data,g,film,file,movie,busy,t,raf,last,hand,ac,mute=false
function town([name,msg,k],video){
let seed=8
for(let a of name.normalize())seed=(seed*131+a.codePointAt(0))%2147483647
let R=()=>(seed=(seed||1)*16807%2147483647)/2147483647
let path=`M16 44Q42 15 77 44T131 43Q117 32 118 17L136 31L153 18Q149 81 68 81Q14 81 16 44M36 51h2M51 30Q41 4 28 15M51 30Q59 3 73 16
M45 29H109Q132 60 100 80H53L21 35H8L8 26L29 28L40 39ZM111 35C157 10 151 79 110 64M45 24Q78 0 109 24ZM77 12v-8
M10 60a23 23 0 1 0 46 0a23 23 0 1 0 -46 0M102 60a23 23 0 1 0 46 0a23 23 0 1 0 -46 0M33 60L55 28H113L76 60H33M76 60L50 16H40H61M125 60L108 9H122
M64 86L26 46Q24 32 53 51L47 13Q52 1 61 40L66 6Q74 -6 75 40L86 8Q97 3 89 45L105 21Q117 20 100 63L86 86Z
M11 62H148L123 82H36ZM76 52H23L76 4ZM85 52V10L133 52Z
M33 49L29 8L60 28Q80 22 98 28L131 8L126 56Q78 108 33 49M49 49h12M96 49h12M74 60h10
M16 45Q55 -9 119 46L145 16V75L119 46Q65 97 16 45M40 40h4M59 22Q76 51 59 69
M4 77L55 16L79 49L108 6L156 77ZM34 42L57 37L67 47L82 44L103 36L111 44L126 34
M80 46C13 -15 15 99 80 46C18 108 142 108 80 46C145 101 146 -13 80 46C135 -10 26 -10 80 46
M80 83C-49 18 53 -16 80 27C107 -16 209 18 80 83Z
M99 6A40 40 0 1 0 114 70Q57 70 99 6Z
M9 44Q37 8 79 41Q120 6 152 44Q116 26 79 75Q49 28 9 44`.split('\n')[night()]
let p=document.createElementNS('http://www.w3.org/2000/svg','path')
p.setAttribute('d',path)
let a=[],off=R()*60|0
for(let i=0;i<60;i++){
let b=i%20,r=i/20|0
if(!(b%4))var y=R()*9,h=3+R()*11,l=R()*5|0
a.push({x:22+72*(b>>2)+28*(b%2),y:y+24*(i>>1&1),r,h,l,id:(i*17+off)%60,
star:p.getPointAtLength(p.getTotalLength()*(i*23%60)/60),at:Infinity})
}
let q=a.find(o=>o.id==4)
q.id=a[51].id;a[51].id=4
;[a[51],a[59]]=[a[59],a[51]]
if(video)a.forEach((o,i)=>{
o.at=1+i*.1
if(i%17==6)o.peek=o.at+.1
})
return {a,k,path:new Path2D(path),msg:msg+(name?', '+name:'')}
}
function scene(c,w,h,g,t,still){
let {a,k,path,msg}=g,s=min(w/360,h/500),H=h/s,U=H*.39,X=w/s/2,
end=max(...a.slice(0,59).map(o=>o.at))+.35,e=t-end,
d=a.slice(0,59).reduce((q,o)=>q+C((t-o.at)*3),0)/59,u=still?0:t,
ink='#101629',gold='#ffdc87',cream='#fff7dc'
c.save();c.translate(w/2,h*.39);c.scale(s,s)
function box(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function dot(x,y,r,f,b=r){c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,b,0,0,7);c.fill()}
function grad(g,...v){v.forEach((f,i)=>g.addColorStop(i/(v.length-1),f));return g}
function glow(x,y,r,f){dot(x,y,r,grad(c.createRadialGradient(x,y,0,x,y,r),f,f.slice(0,7)+'00'))}
function shape(f,...v){c.fillStyle=f;c.beginPath();while(v.length)c.lineTo(v.shift(),v.shift());c.fill()}
box(-X,-U,2*X,H,grad(c.createLinearGradient(0,-U,0,0),'#131936','#454375','#b76883','#ffba7e'))
let m=-.61*U
if(!k){glow(-116,m,77,'#ffcf8255');dot(-116,m,16,'#ffefbe')}
for(let i=0;i<52;i++)dot(sin(i*48)*X,-U*(.2+.8*abs(cos(i*77))),.65,'#fff5dd99')
for(let i=0;i<14;i++)dot(sin(i*13)*X,-8-i*4,20+i*4,i%2?'#ffc09035':'#7d497438',2+i%4)
for(let i=0;i<7;i++)dot((i%2?1:-1)*(150+i*9),5,68+i*3,i<4?'#754662':'#42355a',12+i*6)
box(-X,0,X*2,H,grad(c.createLinearGradient(0,0,0,92),'#da857d','#67638a','#253258',ink))
for(let i=0;i<222;i++){
let y=i%80,x=sin(i*18)*X+sin(u+i)*2
box(x,y,2+i%19,1,abs(x+120)<y*.48&&!k?'#ffe8ab9a':i%3?'#ffccc444':'#37265155')
}
for(let i=0;i<11;i++)box(41+i*14,29,2,11+i%3,ink)
box(39,28,154,3,ink)
for(let x of [-94,-65]){
shape(ink,x,17,x+17,17,x+14,20,x+4,20)
box(x+8,3,1,14,ink);box(x+6,21,7,1,'#ffc8a0aa')
}
box(54,13,2,16,ink);dot(55,13,2,gold)
dot(98,25,5,cream,2.6);dot(95,23,2,cream);dot(94,23,1,ink,.4);dot(100,25,3,'#bf9687',1.4)
box(-X,55,X*2,7,ink)
for(let i=-X;i<X;i+=28)box(i,58,4,26,ink)
c.globalAlpha=1-C(e+1)
for(let i=0;i<4;i++){
let x=(u*26+240)%620-310+i*38
box(x,44,36,11,'#952f49');box(x,44,36,2,cream)
for(let j=0;j<6;j++)box(x+2+j*5.6,47,4,4,gold)
}
c.globalAlpha=1
let step=max(63,min(99,H*.61/3-55))
for(let o of a){
let {r,x,y,h,l,id}=o
x=o.X=x-180;o.Y=y=74+y+r*step
if(!(a.indexOf(o)%4)){
let b=y-12,L=l%2?11:32
box(x-21,b,70,H,['#9b5a65','#514874','#a95056','#395679','#70456a'][l])
box(x+33,b,16,H,'#100f294d')
box(x-10,b-14,6,15,ink);box(x-11,b-15,8,2,'#c08279')
box(x-20,b,3,H,'#ffb57740')
box(x-18,b+3,60,2,'#160d2b66')
if(step>76){
if(l%2){
box(x-13,b+55,57,2,ink)
for(let j=0;j<7;j++)box(x-10+j*8,b+49,1,14,ink)
box(x-13,b+62,57,3,ink)
}else{
box(x+4,b+51,19,31,ink);box(x+6,b+54,15,25,'#372440')
for(let j=0;j<7;j++)box(x+j*4,b+49,4,6,j%2?'#ca7064':'#deab86')
for(let j=0;j<8;j++)dot(x+33+j*2,b+56+sin(j)*3,5,'#19314a')}
}
shape('#292341',x-23,b,x-23+L,b-h,x+52-L,b-h,x+52,b)
shape('#bc6665',x-23,b,x-23+L,b-h,x+52-L,b-h,x-23+L,b-h+2)
box(x-23,b-1,75,3,ink)
}
box(x-9,y-9,18,20,ink);box(x-10,y+10,20,2,'#a364604d')
}
for(let x of [-164,146,166]){
let y=x==146?17:-5
shape(ink,x,y,x-8,76,x-3,76)
for(let i=-3;i<=3;i++){
let b=i*9
c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+b*.8,y-33+abs(b),x+b,y+abs(b)-15);c.quadraticCurveTo(x+b*.7,y-22+abs(b),x,y);c.fill()
}
}
if(k==1)for(let i=0;i<9;i++)dot(sin(i+u*.08)*X,i*12-48,202,'#fff2de35',21)
c.globalAlpha=d*.72;box(-X,-U,2*X,H,'#08102b');c.globalAlpha=1
if(k==2)for(let i=0;i<150;i++)box(sin(i)*X,(i*319+u*132)%H-U,.7,8,'#ffecea40')
box(-X,74+step*2,2*X,H,grad(c.createLinearGradient(0,98+step*2,0,H*.61),'#10152800',ink,ink))
if(!k){c.globalAlpha=.47*d;dot(-116,m,16,cream);c.globalAlpha=1}
let fade=min(e,t-(g.min||0)),peek
for(let [i,o] of a.entries()){
let {X:x,Y:y,at,id,star}=o,last=i==59,v=last?C((fade-1)/3.3):C((t-at)*3)
let f=id==8?'#8fd8ff':id%3?gold:'#ffac64'
if(v<1){
c.globalAlpha=(1-v)*(id==8?.78+.21*sin(15*u):1)
glow(x,y,last?39:21,f+'66')
box(x-6,y-7,12,15,f);box(x-6,y-7,12,3,cream+'a0')
box(x-6,y-3,12,1,'#442339aa')
if(id%4)box(x,y-7,1,15,'#442339aa')
if(id%3==1&&!last){
for(let i=-9;i<11;i+=4)box(x+i,y+3,1,7,ink)
box(x-10,y+3,21,1,ink)
}
if(last){
box(x-4,y+4,7,4,ink);box(x-2,y+2,3,2,ink)
for(let j=0;j<5;j++)dot(x+sin(j+u*4),y+1-j*2,1,'#fff9')
}
if(o.peek>t&&t>=o.peek-.941)peek=o
}
if(v){
let b=star.x-80,j=star.y-46+m
if(last&&!still&&v<1){
let z=v*v*(3-2*v),lift=sin(PI*z)
b=x+(b-x)*z+84*lift
j=y+(j-y)*z
c.globalAlpha=lift
glow(b,j,14,gold+'88');dot(b,j,2,cream)
}
c.globalAlpha=v
glow(b,j,6,gold+'77');dot(b,j,1.2+.3*sin(i+u*2),cream)
}
}
c.globalAlpha=C((d-.8)*5)*.46
c.save();c.translate(-80,m-46);c.strokeStyle=cream;c.stroke(path);c.restore()
c.globalAlpha=1
if(peek){
let {id,X,Y,peek:q}=peek
c.save();c.translate(max(-131,min(131,X)),Y-62)
c.globalAlpha=C((q-t)*6)
glow(0,0,78,gold+'88');box(-43,-36,86,72,ink)
box(-39,-32,78,61,grad(c.createLinearGradient(0,-32,0,29),cream,gold,'#ed8347'))
box(-46,32,92,3,'#af6455')
function icon(s,x,y,z){
for(let i=0;i<64;i++)if(parseInt(s[i>>2],16)&8>>(i%4))box(x+i%8*z,y+(i>>3)*z,z,z,ink)
}
icon(`42427e5a3c3e3f7f 0066998181996600 1838815a3c182444 0262361c587c183c 2412007e83fe7e3c 00183c7e1818183c 2424247e5a7e3c7e 0e0a0a0a0e6e6000 24187e425a427e24 1818067818244482
1018383c7c10ff7e 081408003c3c3c7e 0c1876fe7e7e3c24 185a3c185a3c3c18 020404081c2c7270 2424007e427eff00 c0f0607d7e662400 00046efde67c1000 3c42929a82423c42 3c7e7e7e3c180810
183c183c7e18183c 00787c447eff8155 0066ffff7e3c1800 06090102befc7800 18195b5b7e18183c 000e1f3cfc681400 081c087e183c3c7e 424242241818183c 24423c183c7eff24 3c4281003c5a7eff
006699665a996600 183c7eff183c3c18 0030fe8abaaa8afe 301c10f27c287eff 387c26227e42423c 000066ff66182442 183c18ff18995a3c 3070303c241c1404 003038117ffe3c00 04103c5afb7e3c00
0244281c2a49183c 42427e42427e4242 425a7e3c185a3c18 8080bfffff818100 242424363f333300 183c7e5a7e241842 3c4242423c187e42 663c5a3c7e3c6666 187e424e7e182442 18183c7eff181800
183c7eff08082810 183c7e24183c187e 3844487a9e7e3c00 4040407e42424242 3c5a7e5a3c04183c 007eff7e3c180000 2418007eff7e7e3c 003e7c7c3e7e3eff 0044245aada55a00 1818ff7e3c666600`.split(/\s/)[id],-27,-13-(id==2?abs(sin(9*u))*6:0),5)
icon('00003c427e7e3c3c 1818187e181818ff 00043e221c18183c 0000183c7e18183c 00247e7e3c3c7e42 003c4224183c7e7e'.split(' ')[id/10|0],16,12,2)
c.restore()
}
if(e>=0){
c.globalAlpha=C(e*2)
c.font='400 '+(G.letters(msg).length>34?15:19)+'px Jost,Futura,system-ui';c.textAlign='center';c.direction=G.way(msg)
let lines=['']
for(let a of msg.split(/(\s+)/).flatMap(a=>c.measureText(a).width>285?G.letters(a):a)){
let i=lines.length-1
if(c.measureText(lines[i]+a).width>302)lines.push('')
lines[lines.length-1]+=a
}
lines.forEach((l,i)=>{c.fillStyle=cream;c.fillText(l.trim(),0,-31+(i-(lines.length-1)/2)*min(21,68/lines.length),315)})
}
c.restore()
return [e,fade]
}
function buf(rate,n,fn){
let b=new AudioBuffer({sampleRate:rate,length:Math.round(rate*n),numberOfChannels:1}),a=b.getChannelData(0)
for(let i=0;i<a.length;i++)a[i]=fn(i/rate)
return b
}
function click(r,i){
return buf(r,.09,t=>.17*sin(t*(5100+67*i)+sin(18100*t)*.67)*Math.exp(-83*t))
}
function sea(r,video){
let v=0,z=74
let b=buf(r,12,t=>{
v+=.06*((z=z*16807%2147483647)/2147483647-.5-v)
let x=.38*v*(1+.4*sin(2.61*t))+(video?.013:0)*(sin(1960*t)+sin(2460*t))*C(1-abs(2-t))
return x*min(1,t*6,(12-t)*3)
})
if(video){
let a=b.getChannelData(0)
for(let i=0;i<60;i++){
let x=i==59?10.4:1+i*.1
click(r,i).getChannelData(0).forEach((v,j)=>a[Math.round(r*x)+j]+=v)
}
for(let i=0;i<a.length;i++){
let t=i/r
notes.forEach((f,j)=>a[i]+=.025*sin(t*PI*2*f)*min(C(t),C(10-j*2-t)))
a[i]*=1.7
}
}
return b
}
const notes=[147,220,330,370]
let bed,voices
function hush(){G.close(ac);ac=null}
function play(b,loop=false){
let s=ac.createBufferSource()
s.buffer=b;s.loop=loop;s.connect(ac.destination);s.start()
}
function listen(){
if(mute||document.hidden)return
try{
if(!ac){
ac=new AudioContext()
ac.onstatechange=()=>{if(ac?.state=='interrupted')hush()}
play(bed??=sea(24000),true)
if(!g.train&&!g.said){
play(buf(24000,4,t=>.013*(sin(1960*t)+sin(2460*t))*C(1-abs(2-t))))
g.train=true
}
g.left=null;voices=notes.map(f=>{
let o=ac.createOscillator(),b=ac.createGain()
o.frequency.value=f;b.gain.value=0;o.connect(b);b.connect(ac.destination);o.start()
return b.gain
})
}
ac.resume().catch(()=>{})
}catch{hush()}
}
M.onclick=()=>{mute=!mute;M.textContent=mute?'sonido':'silenciar';G.loud(!mute);if(mute)hush();else{listen();frame()}}
function frame(){
cancelAnimationFrame(raf)
if(document.hidden||D.open||busy)return
let n=performance.now()/1000
t+=last?n-last:0;last=n
let [e,fade]=scene(el.getContext('2d'),el.width,el.height,g,t,calm.matches),left=60
for(let [i,o] of g.a.entries()){
if(t<(i==59?t-fade+3.25:o.at))continue
left--
if(!o.done){
o.done=true
if(ac?.state=='running'&&t-(i==59?t-fade+3.25:o.at)<.12&&n!==g.tick){
g.tick=n;play(click(ac.sampleRate,i))
}
}
}
if(ac&&g.left!=left){g.left=left;voices.forEach((v,i)=>v.setTargetAtTime(left>i*15&&e<2?.024:0,ac.currentTime,.32))}
if(e>=0&&!g.said){
g.said=true;Y.className='read';Y.textContent=g.msg;A.disabled=true
}
if(fade>4.3&&A.disabled){
A.disabled=false;A.textContent='otra vez'
}
if(!calm.matches||g.started&&fade<5)raf=requestAnimationFrame(frame)
}
function size(){
if(D.open||busy)return
let d=min(devicePixelRatio,2,1800/max(innerWidth,innerHeight))
el.width=el.clientWidth*d;el.height=el.clientHeight*d;last=0;frame()
}
function start(o,sweep,dir=1){
if(g.said)return
if(!g.started){
if(g.night!=night()){
let next=town(data)
g.path=next.path
g.a.forEach((p,i)=>p.star=next.a[i].star)
g.night=night()
}
if(calm.matches)last=0
g.started=true;g.min=t+4;Y.textContent=''
g.a.forEach((p,i)=>p.at=t+2+i*.34)
}
if(!o)o=g.a.find(p=>p.at>t+1.3)
if(!o)return
if(sweep){
for(let p of g.a)if(p.r==o.r)p.at=min(p.at,t+.08+(180+dir*p.X)/310)
}else if(!o.done&&!o.peek){
o.peek=t+.94;o.at=t+.84
}
frame()
}
A.onclick=()=>{
if(g.said){hush();return reset()}
listen()
start(null,true)
}
function hit(e){
let s=min(el.clientWidth/360,el.clientHeight/500),x=(e.clientX-el.clientWidth/2)/s,y=(e.clientY-el.getBoundingClientRect().top-el.clientHeight*.39)/s
let best,d=max(22/s,23)
for(let p of g.a){
let r=Math.hypot(p.X-x,p.Y-y)
if(!p.done&&r<d){best=p;d=r}
}
return best
}
el.onpointerdown=e=>{
if(hand||!e.isPrimary||e.button)return
el.setPointerCapture(e.pointerId)
hand={id:e.pointerId,x:e.clientX,o:hit(e)}
}
el.onpointermove=e=>{
if(e.pointerId!=hand?.id)return
let dx=e.clientX-hand.x
if(abs(dx)>24){
hand.drag=true
let o=hit(e)||hand.o
if(o&&!hand[o.r]){
hand[o.r]=o;hand.dir=Math.sign(dx)
start(o,true,hand.dir)
}
}
}
el.onpointerup=e=>{
if(e.pointerId!=hand?.id)return
let h=hand;hand=null
if(g.said||(h.drag?!h.dir:!h.o))return
listen()
if(h.drag)frame()
else start(h.o)
hand=null
}
el.onpointercancel=el.onlostpointercapture=e=>{if(e.pointerId==hand?.id)hand=null}
el.onclick=()=>{if(g.said)G.bigger(g.msg)}
el.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)(g.said?el:A).click()}}
function night(){
let d=new Date()
return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5%12
}
function reset(){
hand=null;g=town(data);g.night=night();t=0;Y.className='';A.disabled=false;A.textContent='a dormir'
Y.textContent='toca una ventana o recorre una calle con el dedo'
size()
}
function load(){
if(busy)return
fresh();hush();D.close()
data=['jo','buenas noches',0]
try{
let a=G.read()
if(!Array.isArray(a)||a.length!=3||![0,1].every(i=>typeof a[i]=='string'&&a[i].length<801&&G.letters(a[i]).length<=(i?40:18))||!a[1].trim()||![0,1,2].includes(a[2]))throw 0
data=a;reset()
}catch{
reset()
if(location.hash||location.pathname.includes('/you'))Y.textContent="falta parte del enlace. igual hay regalo."
}
}
window.onhashchange=load
window.onresize=calm.onchange=size
G.nap(()=>{hand=null;hush();cancelAnimationFrame(raf)},size)
$('#make').onclick=()=>{film=null;hush();D.showModal();N.focus()}
G.fit(D)
$('#close').onclick=()=>D.close()
D.oncancel=e=>{if(busy)e.preventDefault()}
D.onclose=()=>{if(!busy)film=null;size()}
let pick=0
$('#pick').onclick=()=>{
W.value='duerme bien, hoy hiciste mucho|nos vemos en el desayuno|de aquí en adelante se encarga la marea|buenas noches|te guardé una estrella|nos vemos por la mañana|descansa esos ojos|mañana puede esperar|sueña con el mar|te dejé la luz encendida|el tren llegó bien a casa|nos vemos en mis sueños|dulces sueños|por hoy ya está todo hecho|una última luz para ti'.split('|')[pick++%15]
fresh()
}
function fresh(){
file=film=null;F.textContent='en video';I.textContent='';B.hidden=true
}
function trim(a){return G.letters(a.value.slice(0,800)).slice(0,a==N?18:40).join('')}
$('form').oninput=e=>{
let a=e.target
fresh()
if(!e.isComposing&&(a==W||a==N)&&a.value!==trim(a)){
a.value=trim(a)
I.textContent=a==N?'se guardaron las primeras 18 letras del nombre.':'se guardaron las primeras 40 letras.'
}
}
const value=()=>[trim(N).trim(),trim(W).trim()||'buenas noches',S.selectedIndex]
$('form').onsubmit=e=>{
e.preventDefault()
let s=G.write(value())
if(s.length>4095){I.textContent='un poco más corto, por favor';return}
G.send(location.origin+'/es/goodnight/you/#'+s,{info:I,box:B})
}
const opts={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opts,sound:true})).ok?m:false).catch(()=>movie=false)
window.GOODNIGHT={
seconds:12,
draw(c,t,w,h){scene(c,w,h,film??=town(D.open?value():data,true),t)},
sound:r=>sea(r,true)
}
F.onclick=async()=>{
if(file){
try{if(navigator.canShare?.({files:[file]}))return await navigator.share({files:[file]})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.download=file.name;a.href=URL.createObjectURL(file);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!movie){I.textContent=movie===false?'aquí no hay video. el enlace sigue funcionando.':'espera un momento y prueba otra vez';return}
I.textContent='';B.hidden=true
let hash=location.hash
busy=true;$('form').inert=true;F.textContent='0%'
try{
film=town(value(),true)
let made=await movie.film({...opts,seconds:12,sound:sea(48000,true),draw:(c,t)=>GOODNIGHT.draw(c,t,1080,1350),onProgress:p=>F.textContent=Math.round(100*p)+'%'})
file=new File([made.blob],'goodnight.mp4',{type:'video/mp4'});F.textContent='enviar el video'
}catch{fresh();I.textContent='aquí no hay video. el enlace sigue funcionando.'}
finally{film=null;$('form').inert=busy=false;if(hash!=location.hash)load();else size()}
}
setTimeout(()=>bed??=sea(24000),150)
load()
document.fonts.load('400 18px Jost').then(size,size)
})()
