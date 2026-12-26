/* A bunch of flowers wrapped in paper and tied with string. It opens over three days, fades over ten, and on the fifteenth it is pressed in a book. The day is worked out from when it was sent. How far it has been unwrapped is remembered on the phone that opened it and nowhere else: pointcast.xyz/flowers/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,C=$('canvas'),D=$('dialog'),Y=$('#say'),P=$('#pick'),M=$('#make'),A=$('#go'),F=$('#film'),I=$('#status'),B=$('#link'),[paper,tie,lines,msg,to]=$('form').elements,{min,max,sin,cos,PI}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x))
let seed=135,kinds='6832450',turn=0,hits=[],nod=-1
const tile=document.createElement('canvas')
tile.width=tile.height=150
let g=tile.getContext('2d'),r=17
for(let i=0;i<11300;i++){
g.fillStyle=i%2?'#ffefda14':'#29112913'
g.fillRect(i*43%150,(r=r*16807%2147483647)%150,i%4,.8)
}
function art(c,w,h,d,o,v,water=0,bob=0,live=false){
let s=min(w/380,h/500),X=w/s/2,Y=h/s/2,dry=d>=15,R=i=>{let n=sin(seed*31+i*5.32)*23456;return n-Math.floor(n)}
const cream='#fff1c7',ink='#232130',wood='#965536',leaf='#659351',
at=(x,y,a=0,z=1)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(z,z)},pop=()=>c.restore(),
rect=(f,...a)=>{c.fillStyle=f;c.fillRect(...a)},
dot=(f,x,y,a,b=a,t=0)=>{c.beginPath();c.ellipse(x,y,a,b,t,0,7);c.fillStyle=f;c.fill()},
grad=(x,y,...f)=>{let g=c.createLinearGradient(-x,-y,x,y);f.forEach((v,i)=>g.addColorStop(i/(f.length-1),v));return g},
path=(p,f,l)=>{let a=new Path2D('M'+p);if(l){c.strokeStyle=f;c.lineWidth=l;c.stroke(a)}else{c.fillStyle=f;c.fill(a)}return a}
at(w/2,h/2,0,s)
c.lineCap='round'
rect(grad(164,67,'#74928b','#415c5b','#1c3339'),-X,-Y,2*X,2*Y)
rect(grad(0,205,'#805055','#c18458'),-X,122,2*X,Y)
at(-12,0,-.43)
for(let x of [-172,-39])rect('#ffedbf24',x,-420,117,840)
rect('#1e2d3940',-500,-175,1000,12);pop()
if(v<1){
c.globalAlpha=1-v
rect(grad(70,167,'#665548','#473432'),-X,-Y,X*2,Y*2)
for(let i=-Y;i<Y;i+=69){rect('#221e22',-X,i,X*2,2);rect('#e6b57651',-X,i+2,X*2,2)}
rect('#181725',-X,-Y,X*2,Y-206)
c.globalAlpha=1
}
if(!dry)dot('#42203465',37,190,130,17,.05)
let pal=['#fb5e49','#ffaf65','#fffbed','#ff4937','#c697db','#fff185','#e95279','#73aa94','#ffc8bf','#fffada']
function bloom(k,z,f,q){
let rose=k==1||k==6,n=[5,38,9,6,5,6,24,0,5,13][k],cup=k==0
let base=dry?'#8e5630':['#98213c','#be4135','#b684a4','#870f2a','#572c72','#e38b1b','#862044','','#c75963','#e0a449'][k]
let col=dry?'#cf9353':pal[k],light=dry?'#e9c78b':cream
c.scale(1,dry?.83:k==3?.82:1)
for(let i=0;i<n;i++){
let a=R(q+7*i),b=R(i+42+q)
if(f&&f>.1+.94*b)continue
let angle=cup?(i%2?1:-1)*(.4-i*.07)*z:rose?i*2.4:i*6.28/n+.17*a
let size=(.8+a*.32)*(rose?1-.78*i/n:1)
at(0,cup?23:0,angle,size)
c.scale((k==9?.24:cup?.74:k==5||k==8?.68:1)*(.42+.58*z),cup?1.46:.46+.54*z)
let p=rose?'0 7Q-27 -4 -21 -24Q-18 -39 4 -38Q29 -36 21 -20Q9 -15 0 7':
k==5?'0 3Q-19 -21 2 -42Q20 -17 0 3':
'0 4C-8 -10 -32 -28 -17 -37Q-11 -42 -5 -38Q-2 -43 6 -39Q31 -42 17 -20Q12 -9 0 4'
c.clip(path(p,grad(-6,-37,base,base,col,col,light)))
for(let j=-4;j<=4;j++)path('0 0Q'+j*5+' -22 '+(j*6+b*4)+' -42',j%2?'#fff6c839':'#851d4624',.5+a*1.3)
path('-23 -28Q-8 -46 21 -34','#ffefd483',2)
pop()
}
if(!cup&&!rose){
dot(dry?'#79522a':k==5?'#ee9820':k>=8?'#e5a12d':ink,0,0,k==5?15:9)
for(let j=0;j<36;j++){
let a=j*2.4,r=(k==5?14:12)*(.5+.5*R(q+j))
dot(dry?light:j%4?k==2?'#554066':'#ffc05a':light,r*cos(a),r*sin(a),1.35)
}
}
if(!dry&&f==0&&R(q)>.34){
dot('#4b172653',-8,-16,3.3)
dot('#ffffffa8',-9,-17,2.2);dot('white',-10,-18,1)
}
}
function blade(x,y,a,z){
at(x,y,a,z)
path('0 0Q-35 -19 -13 -66Q7 -38 0 0',grad(14,4,'#173e34',leaf,'#b0bc64'))
path('0 0Q-13 -25 -13 -59','#c4d68194',1);pop()
}
if(dry){
at(0,0,-.11)
rect('#453035',-167,-151,334,312)
for(let i of [-1,1]){
at(0,0);c.scale(i,1)
path('0 -124Q56 -151 157 -138V138Q51 127 0 152Z',grad(121,0,'#653926','#cfa874','#fff0c7','#eed5a2'))
for(let j=0;j<32;j++)rect('#85633f27',19,-101+j*7,99+20*R(j),1)
pop()
}
at(21,-47,.28,.89)
path('0 0Q-30 80 13 182','#78542a',3)
path('-9 103Q-54 85 -51 40Q-16 53 -9 103','#956b32')
let i=kinds.search(/[^7]/)
if(i<0)for(let j=0;j<7;j++)dot('#ac763c',j%2?5:-17,j*17-12,16,22,j%2?.6:-.6)
else bloom(+kinds[i],1,0,seed+i*97)
pop();pop()
}else{
at(0,Y*(1-v))
let glass='-41 44Q-34 75 -54 99Q-72 126 -52 187Q-48 205 48 187Q72 126 54 99Q34 75 41 44Z'
path(glass,'#88ded439');dot('#235253',0,44,41,8);pop()
if(v<1){
at(0,(Y+245)*v)
let a=['#bd8051','#d2cab1','#547696'][paper.selectedIndex]
path('-169 -148L-76 -229L114 -209L167 -120L41 207L-42 209Z',a)
pop()
}
at(0,0,0,.79+.21*o)
if(live)hits=[]
let poses=[0,-180,-69,-133,67,-134,1,-70,-119,-65,117,-58,-53,-11,60,-8,-116,-179]
let stems=[...kinds].map((k,i)=>{
let n=+k,q=seed+i*97,b=R(q),a=turn
let x=(poses[i*2]+25*b-12)*cos(a)+(R(q+4)-.5)*192*sin(a)
let y=poses[i*2+1]+21*R(q+6)-10+(kinds.length<4?28:0)
let f=K((d-3.9-b*.9)/10)*(i==kinds.search(/[^7]/)?.32:1),z=K(.26+b*.27+(d-1)*.37)
let l=f*.63+(d-3)*.022*b-water*.13+(live&&i==nod?bob*.23:0)
x+=Math.sign(x)*l*27;y+=l*(i<3?66:31)
return {x,y,n,q,i,f,z,l}
})
for(let {x,y,n,q,i,f,z,l} of stems){
let a=x/235+(x>0?l:-l)*.86,b=x*.15
let stem=-b+' 182L'+b+' 44Q'+(b+8)+' '+(y/2)+' '+x+' '+y
path(stem,n==8?'#614333':'#214536',4)
path(stem,n==8?'#aa7859':'#8aa447',1.7)
if(y<0){
blade(.75*b+4+x*.25,y*.5+11,a+(i%2?1:-1)*.89,.73+R(q)*.55)
blade(b,45,a+(i%2?-1:1)*.72,1.36)
}
}
for(let {x,y,n,q,i,f,z,l} of stems){
let a=x/235+(x>0?l:-l)*.86
at(x,y,a,.9+R(q+1)*.27)
if(live)hits.push([x,y])
if(n==7||n==8||n==4){
let twig=n==8?'#704231':leaf;path('0 0V-24',twig,2)
for(let j=0;j<(n==4?3:9);j++){
if(n==7&&j&&f>R(q+j))continue
let m=j%2?1:-1,h=j*(n==4?24:11)-22,x=m*(10+R(q+j)*13)
path('0 0L'+x+' '+h,twig,1.6)
at(x,h,m*.67)
if(n==7)dot(j%2?'#487564':'#86aa87',0,0,13,22)
else{c.scale(n==8?.32:.59,n==8?.32:.59);bloom(n,z,f,q+j)}
pop()
}
}else bloom(n,z,f,q)
pop()
for(let j=0,m=n==1||n==8?14:8;j<f*m;j++){
let r=R(q+j*15),u=live?1:E((f-j/m)*6)
at(x*(1-u)+(r-.5)*280*u,y*(1-u)+(151+R(q+j*31)*77)*u,j+q+3*u,.5+R(q+j*19)*.6)
dot('#54233866',2,3,14,6)
path('-14 0Q-2 -13 15 -2Q5 13 -14 0',grad(5,6,pal[n],'#a55142'))
pop()
}
}
pop()
if(v<1){
at(0,(Y+245)*v)
let a=['#cb9060','#e4debf','#6687ab'][paper.selectedIndex]
for(let j of [-1,1]){
let peel=E((o-.19)/.81)
at(-j*268*peel,0,j*peel*.32);c.scale(j,1)
let p=path('-169 -148L-76 -229L114 -209L-1 56L41 207L-42 209Z',grad(-124,30,'#453339',a,a,'#ffdfa6'))
c.clip(p)
if(paper.selectedIndex==1)for(let i=-220;i<222;i+=4)rect('#64534c55',-158,i,125,1)
path('-42 209L-93 -193L-9 28','#54261925')
path('114 -209L0 56L41 207','#ffeec178',2)
pop()
}
if(o<1){
let t=['#fff0c0','#962125','#243c66'][tie.selectedIndex]
c.globalAlpha=1-E(4*o)
for(let j of [-1,1]){
at(0,54);c.scale(j,1)
path('0 0L79 3M0 0C-70 -46 -79 14 0 0Q-30 25 -18 '+(66+o*100),'#45263451',5)
path('0 0L80 2M0 0C-70 -46 -79 14 0 0Q-30 25 -18 '+(66+o*100),t,2)
pop()
}
at(-8,53,.24)
rect(cream,-69,-41,81,38)
dot(wood,4,-23,3)
c.fillStyle=ink;c.textAlign='center';c.font='italic 14px Georgia,serif'
c.fillText(to.value||'para ti',-32,-18,60)
pop()
}
pop()
}
if(v){
at(0,Y*(1-v))
path(glass,grad(62,0,'#10434aaa','#b4e6c875','#18404b83','#28727894','#fdf9ccbc','#14484dbe'))
dot('#b5f4df80',0,108,56,9)
for(let j=-3;j<4;j++)path(j*15+' 113q'+j*4+' 20 0 68','#c9f8d640',3)
path('-40 45Q-37 77 -54 100M-57 120Q-61 147 -54 168M-48 184Q-20 195 32 187','#fff9dbbf',3)
path('-41 44Q0 58 41 44Q0 30 -41 44',cream,1.8)
pop()
}
if(live&&v==1){
at(128-water*21,165-water*168,-water*.89)
path('12 -24C51 -38 45 15 17 8',cream,6)
path('-21 19L-20 -20L-34 -35L-12 -30H17L23 19Q4 29 -21 19',grad(20,0,cream,'#e5cf9c','#a76c52'))
rect('#304f76',-20,-13,38,4)
pop()
if(water>.98)path('59 7Q38 4 24 48','#d4f9ffd1',3)
}
}
c.fillStyle=c.createPattern(tile,'repeat');c.fillRect(-X,-Y,2*X,2*Y)
pop()
}
const names='tulipán|ranúnculo|anémona|amapola|guisante de olor|narciso|rosa|eucalipto|rama en flor|hierba del camino'.split('|'),stem=$('#pick select'),calm=matchMedia('(prefers-reduced-motion:reduce)'),now=()=>performance.now()/1000
names.forEach(x=>stem.add(new Option(x)))
for(let x of "tarjeta en blanco|todavía te busco en cada habitación.|me gusta la vida que llevamos entre semana.|te quiero. eso es todo.|me equivoqué. lo siento.|debí escucharte.|ojalá lo hubiera dicho mejor.|gracias por venir.|me di cuenta de lo que hiciste.|gracias por llevarme a casa.|mamá, lo sigo haciendo como tú.|son para ti, mamá.|estaba pensando en tu jardín.|hola, bebé.|para quien tiene al bebé en brazos.|qué gusto tenerte en la mesa de la cocina.|lo siento mucho.|a mí también me hace falta.|hoy pienso en ti.|es martes.|vi estas flores al pasar y pensé en ti.".split('|'))lines.add(new Option(x))
let sent,day,stage,start,hand,pull=0,pour=-9,nodded=-9,ac,muted,raf,busy,movie,file
function sound(rate,length=12,at=.8,water=false){
let b=new AudioBuffer({sampleRate:rate,length:rate*length,numberOfChannels:1}),x=b.getChannelData(0),r=6,l=0
for(let i=0;i<rate*1.5;i++){
let t=i/rate,u=t%.13,h=(r=r*16807%2147483647)/1073741824-1
l+=.19*(h-l)
let a=water?.19*l+.05*sin(u*(1900+350*sin(37*t)))*E(1-u*9):.21*(h-l)*(.35+.65*sin(t*23)**2)
x[i+Math.round(at*rate)]=1.8*a*E(t*7)*E(1.5-t)
if(length==12)x[i+4*rate]=.135*sin(2180*t)*Math.exp(-9*t)+.126*l*E(1-t)
}
return b
}
function hush(){G.close(ac);ac=null}
function play(w){
if(muted)return
try{
ac??=new AudioContext();ac.resume().catch(()=>{})
ac.onstatechange=()=>{if(ac?.state=='interrupted')hush()}
let b=ac.createBufferSource();b.buffer=sound(24000,2,0,w);b.connect(ac.destination);b.start()
}catch{}
}
$('#mute').onclick=e=>{
muted=!muted;G.loud(!muted);e.target.textContent=muted?'sonido':'silenciar'
if(muted)hush();else play(true)
}
function paint(){
cancelAnimationFrame(raf)
if(document.hidden||busy||D.open)return
let t=now(),a=calm.matches?2:t-start,b=t-nodded,u=t-pour
let o=stage?stage>1?1:pull+(1-pull)*E(a):pull,v=stage>1?E(a):0
art(C.getContext('2d'),C.width,C.height,day,o,v,calm.matches?+(u<1):E(3*u)*E(3*(1.5-u)),calm.matches?+(b<1):sin(10*b)*Math.exp(-3*b),true)
clearTimeout(paint.timer)
if(calm.matches&&min(b,u)<1)paint.timer=setTimeout(paint,1010-1000*min(b,u))
if(!calm.matches&&min(a,b,u)<1.6)raf=requestAnimationFrame(paint)
}
function size(){
if(D.open||busy)return
let d=min(2,devicePixelRatio)
C.width=C.clientWidth*d;C.height=C.clientHeight*d;paint()
}
const note=()=>[to.value,msg.value].filter(Boolean).join('\n')
let undo=[]
function remember(){undo.push([seed,kinds,turn])}
function ui(){
let n=kinds.length,edit=!P.hidden
Y.textContent=edit?!n?'elige una flor.':n+' de 9. toca una flor para quitarla.':day>=15?'prensada entre las páginas.':stage==2?'día '+day:''
if(!edit&&stage&&note())Y.textContent+='\n'+note()
M.textContent=edit?'envuélvelas':'enviar flores'
M.disabled=edit&&!n
$('#add').disabled=n==9;$('#less').disabled=!undo.length
A.hidden=edit||day>=15
let first=!edit&&stage<2
A.classList.toggle('main',first);M.classList.toggle('main',!first)
A.textContent=['tira del hilo','ponlas en agua','riégalas'][stage]
C.setAttribute('role',day>=15?'img':'button')
C.tabIndex=day>=15?-1:0
C.setAttribute('aria-label',day>=15?'prensada entre las páginas. '+names[+([...kinds].find(k=>k!='7')||7)]:(stage<2?A.textContent:'toca una flor o gira el florero')+'. '+[...kinds].map(k=>names[k]).join(', '))
size()
}
new ResizeObserver(size).observe($('main'))
A.onclick=()=>{
if(A.hidden)return
if(stage==2){pour=now();play(true);paint();return}
stage++;start=now();play(false);ui()
try{if(sent)localStorage.setItem(key(),stage)}catch{}
}
function pos(e){
let r=C.getBoundingClientRect(),s=min(r.width/380,r.height/500)
return [(e.clientX-r.left-r.width/2)/s,(e.clientY-r.top-r.height/2)/s]
}
C.onpointerdown=e=>{
if(!e.isPrimary||e.button||day>=15)return
C.setPointerCapture(e.pointerId);hand=[...pos(e),turn,e.pointerId]
}
C.onpointermove=e=>{
if(hand?.[3]!=e.pointerId)return
let [x,y]=pos(e)
if(!stage)pull=min(.85,Math.hypot(x-hand[0],y-hand[1])/165)
if(stage==2)turn=hand[2]+(x-hand[0])/109
paint()
}
C.onpointerup=e=>{
if(hand?.[3]!=e.pointerId)return
let [x,y,a]=hand;hand=null
if(stage<2)return A.click()
if(Math.abs(a-turn)>.09)return
if(x>79&&y>112)return A.click()
let i=-1,r=65
hits.forEach(([u,v],j)=>{let d=Math.hypot(x-u,y-v);if(d<r){i=j;r=d}})
if(i<0)return
if(!P.hidden){remember();kinds=kinds.slice(0,i)+kinds.slice(i+1);ui()}
else{nod=i;nodded=now();paint()}
}
function cancel(){hand=null;if(!stage)pull=0;paint()}
C.onpointercancel=C.onlostpointercapture=e=>{if(hand?.[3]===e.pointerId)cancel()}
C.onkeydown=e=>{
if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)A.click()}
if(e.key.startsWith('Arrow')){turn+=e.key=='ArrowLeft'?-.3:.3;paint()}
}
C.onclick=e=>{if(!e.detail&&!A.hidden)A.click()}
$('#add').onclick=()=>{if(kinds.length<9){remember();kinds+=stem.selectedIndex}ui()}
$('#less').onclick=()=>{if(undo.length)[seed,kinds,turn]=undo.pop();ui()}
const random=()=>Math.floor(Math.random()*1e7)
$('#mix').onclick=()=>{
remember();seed=random();turn=0
kinds=['6823051','71529','8346219','71546','8059312','6374028'][seed%6];ui()
}
function fresh(){
file=null;B.hidden=true;I.textContent='';F.textContent='en video'
}
let tap
M.ontouchstart=e=>{tap=e.touches.length==1?e.touches[0]:null}
M.ontouchcancel=()=>tap=null
M.addEventListener('touchend',e=>{
let a=tap,b=e.changedTouches[0];tap=null
if(!a||e.touches.length||!e.cancelable||a.identifier!=b.identifier||Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)>10||document.elementFromPoint(b.clientX,b.clientY)!=M)return
e.preventDefault();M.click()
},{passive:false})
M.onclick=()=>{
if(!P.hidden){fresh();D.showModal();return}
undo=[];sent=0;day=3;stage=2;start=pour=nodded=-9;P.hidden=false;$('form').reset()
msg.value=to.value='';kinds='';turn=0;seed=random();ui()
}
G.fit(D)
$('#back').onclick=()=>D.close()
D.oncancel=e=>{if(busy)e.preventDefault()}
D.onclose=size
lines.onchange=()=>{msg.value=lines.selectedIndex?lines.value:'';fresh()}
$('form').oninput=e=>{
fresh()
let a=e.target
if(a==msg)lines.selectedIndex=a.value?-1:0
if(!e.isComposing&&(a==msg||a==to))a.value=G.letters(a.value.slice(0,640)).slice(0,a==msg?80:24).join('')
}
$('form').onsubmit=e=>{
e.preventDefault()
let s=G.write([Date.now(),seed,kinds,paper.selectedIndex,tie.selectedIndex,msg.value,to.value,turn%(2*PI)])
if(s.length>4096){I.textContent='un poco más corto, por favor';return}
G.send(location.origin+'/es/flowers/you/#'+s,{info:I,box:B})
}
const span=86400000
const key=()=>'flowers:'+sent+':'+seed
function clock(){
clearTimeout(clock.id)
let n=sent?min(15,max(1,1+Math.floor((Date.now()-sent)/span))):3
if(sent&&n<15&&!document.hidden)
 clock.id=setTimeout(clock,min(60000,sent+n*span-Date.now()))
let old=stage
if(!day){stage=sent?0:2;start=-9}
try{if(sent)stage=max(stage,[0,1,2][+localStorage.getItem(key())]||0)}catch{}
if(day&&stage!==old){hand=null;pull=0;start=-9}
if(n==day&&stage===old)return
day=n
if(day==15){stage=2;hand=null}
ui()
}
function load(){
if(busy)return
D.close();fresh();P.hidden=true;hand=null;nodded=pour=-9;turn=pull=sent=0;day=0;seed=135;kinds='6832450'
$('form').reset();msg.value=to.value=''
let bad=false
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read(),[t,n,k,p,s,m,y]=a
if(!Array.isArray(a)||![7,8].includes(a.length)||a.length==8&&(!Number.isFinite(a[7])||Math.abs(a[7])>2*PI)||![t,n,p,s].every(Number.isSafeInteger)||t<1||t>1e14||n<0||n>=1e7||min(p,s)<0||max(p,s)>2||typeof k!='string'||!/^\d{1,9}$/.test(k)||[m,y].some((x,i)=>typeof x!='string'||x.length>640||G.letters(x).length>(i?24:80)))throw 0
turn=a[7]||0;sent=t;seed=n;kinds=k;paper.selectedIndex=p;tie.selectedIndex=s;msg.value=m;to.value=y
}catch{bad=true}
clock()
if(bad)Y.textContent="falta parte del enlace. igual hay regalo."
}
addEventListener('storage',e=>{if(sent&&e.key===key())clock()})
window.onhashchange=load
G.nap(()=>{clearTimeout(clock.id);hand=null;hush();cancelAnimationFrame(raf)},()=>{clock();cancel()})
load()
document.fonts.load('400 17px Jost').then(size,size)
const V=window.FLOWERS={seconds:12,sound:r=>sound(r),draw(c,t,w,h){
art(c,w,h,1+2*E((t-3)/2)+11*E((t-5)/5),E(t-1),E(t-3))
if(t>10){
c.save();c.globalAlpha=E(t-10);art(c,w,h,15,1,1);c.restore()
}
if(t<4||!note())return
c.save();c.translate(w/2,h*.92)
c.scale(w/400,w/400);c.globalAlpha=E(t-4)
c.fillStyle='#182f35e8';c.fillRect(-200,-35,400,85)
c.font='400 14px Jost,Futura,system-ui';c.fillStyle='#fff3d9';c.textAlign='center'
G.fold(note(),36,3).forEach((s,i)=>{c.direction=G.way(s);c.fillText(s,0,18*i-12,365)})
c.restore()
}}
const opts={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opts,sound:true})).ok&&m).catch(()=>{})
F.onclick=async()=>{
if(file){
try{if(navigator.canShare?.({files:[file]}))return await navigator.share({files:[file]})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.download=file.name;a.href=URL.createObjectURL(file);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!movie){I.textContent='aquí todavía no hay video. el enlace funciona.';return}
let hash=location.hash
busy=$('form').inert=true;F.textContent='0%'
try{
let r=await movie.film({...opts,seconds:12,sound:V.sound(48000),draw:(c,t)=>V.draw(c,t,1080,1350),onProgress:p=>F.textContent=Math.round(100*p)+'%'})
file=new File([r.blob],'flowers.mp4',{type:'video/mp4'});F.textContent='enviar el video'
}catch{fresh();I.textContent='prueba con el enlace.'}
finally{$('form').inert=busy=false;if(hash!=location.hash)load()}
}
})()
