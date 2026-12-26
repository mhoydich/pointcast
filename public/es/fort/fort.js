/* A blanket fort on a wet night, with a flashlight moving about behind it and a voice that wants the password. The password is whatever the two of them would both know, and three wrong ones get you in anyway, because it’s cold out there. Inside there are notes pinned up in the dark and you move the light to read them, and pin one of your own. The answer is only written backwards in the link, so it’s for fun and the page says so: pointcast.xyz/fort/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),Y=$('p'),A=$('#go'),F=$('form'),X=$('input'),D=$('dialog'),S=$('section'),B=$('#film'),I=$('dialog div'),P=$('#pin'),R=$('#read'),calm=matchMedia('(prefers-reduced-motion:reduce)'),
{min,max,sin,cos,PI,exp,round}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,L=G.letters,
list=s=>s.split('|'),cloth=list('cuadros frambuesa|estrellas de medianoche|pavo real|caléndula|ciruela|rayas rojas|musgo|mezclilla'),
sign=list('NO PASAR|LLENO|NO CABE NADIE|CERRADO'),pets=list('el gato|el oso|el búho'),
rev=s=>[...s].reverse().join(''),norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').trim().replace(/^(?:el|la|los|las)\s+/,'').replace(/\s/g,''),
valid=a=>Array.isArray(a)&&a.length>=7&&a.length<=12&&a.every((x,i)=>i>1&&i<6?Number.isInteger(x)&&x>=0&&x<[8,8,4,3][i-2]:typeof x=='string'&&x.trim()&&L(i==1?rev(x):x).length<=([60,24][i]||50))&&norm(rev(a[1])),
sample=['¿cómo le decíamos al coche?',rev('la tetera'),0,1,0,0,'te guardé el lado de la lámpara.','aquí se oye mejor la lluvia.','encontré nuestro mapa en un libro de cocina.','nos sigue faltando lo del lago.']
let data=sample,clip,bad='',movie,file,busy
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read()
if(!valid(a)||location.hash.length>901)throw 0
data=a
}catch{bad="falta parte del enlace. igual hay regalo."}
const pos=i=>[94+171*(i%2),123+83*(i>>1)+26*(i%2)]
let aim=[180,388]
function draw(c,t,w,h,a=clip||data,live=false){
let [,,u,v,s,k,...notes]=a,z=min(w/360,h/450),lift=live===true&&state<2?0:E(t-2.6),
ink='#17132a',gold='#ffbc58',iv='#ffedbf',red='#df4e36',seed=71,r=()=>(seed=seed*16807%2147483647)/2147483647,
at=(x,y,l=0)=>{c.save();c.translate(x,y);c.rotate(l)},pop=()=>c.restore(),
b=(f,...l)=>{c.fillStyle=f;c.beginPath();c.roundRect(...l);c.fill()},
o=(f,x,y,w,h=w,l=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,l,0,7);c.fill()},
p=(f,d,w)=>{let q=new Path2D('M'+d)
if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(q)}
else{c.fillStyle=f;c.fill(q)}},
txt=(q,x,y,n,w,f=ink)=>{c.fillStyle=f;c.font='bold '+n+'px Georgia,serif';c.direction=G.way(q);c.textAlign='center';c.fillText(q,x,y,w)},
glow=(x,y,l,...a)=>{let g=c.createRadialGradient(x,y,0,x,y,l)
a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g}
function weave(i,d){
at(0,0)
p('#'+'b33440 273864 127177 e49d38 753865 d3432c 688351 406294'.split(' ')[i],d)
c.clip(new Path2D('M'+d))
c.transform(1,.09*cos(i),.1*sin(i+1),1,0,0)
for(let j=-80;j<520;j+=28){
if(i%3!=1)b('#ffdf9744',-80,j,520,i%3?4:10)
if(i%3==0)b('#170b283d',j,-80,10,610)
if(i%3==1)for(let x=0;x<410;x+=39){
at(x+j%3*8,j)
p('#ffe1a5a1','0 -7L2 -1L6 0L1 2L0 7L-1 1L-5 0L-1 -1');pop()
}
}
pop()
}
function texture(){
for(let i=0;i<450;i+=3){
c.fillStyle='#ffdd9d18';c.fillRect(0,i,360,.8)
c.fillStyle='#0d07282e';c.fillRect(i,0,.8,450)
}
for(let j=0;j<1250;j++){c.fillStyle=j%2?'#ffdd9222':'#14052833';c.fillRect(r()*360,r()*450,1+r()*4,1)}
}
at(w/2,h/2);c.scale(z,z);c.translate(-180,-225)
b(ink,-500,-500,1400,1500)
c.beginPath();c.rect(0,0,360,450);c.clip()
c.lineCap=c.lineJoin='round'
if(lift<1){
c.translate(-243*lift,-424*lift);c.scale(1+1.35*lift,1+1.35*lift)
b('#43344b',0,0,360,450)
for(let x=5;x<360;x+=16)b('#a4757744',x,0,3,310)
b(ink,14,10,172,203,3);b('#344f87',21,17,158,186)
for(let j=0;j<9;j++){
let x=21+j*18,y=74+r()*74
b('#1e2343',x,y,18,203-y)
for(let i=y+5;i<190;i+=14)if(r()<.48)b(gold,x+6,i,6,8)
}
for(let i=0;i<109;i++)b('#dfefff66',22+r()*156,17+(r()*178+t*(12+48*r()))%178,1,2+7*r())
b(ink,91,14,8,191);b(ink,16,76,166,7);b('#967165',6,203,189,9)
b('#382031',0,297,360,153)
for(let i=300;i<450;i+=27)b('#93524466',0,i,360,24)
o('#8d3241',181,372,211,62);o('#dc7952',181,367,198,54);o('#793148',181,367,191,51)
for(let j of [-1,1]){
at(180,0);c.scale(j,1)
for(let x of [84,143])p('#562432',x+' 261l'+(x-107)*.41+' 126',14)
for(let x=95;x<158;x+=16)b('#aa6343',x,154,7,123)
b('#683134',69,259,97,19,6);b('#d68a50',71,259,94,5)
b('#723838',83,131,85,32,8);b('#bd7444',86,131,81,19,6)
pop()
}
p('#db9650','234 53L165 363',9);p(gold,'232 53L163 363',2)
p('#bc773a','205 62L216 13L273 25L250 72Z')
p(ink,'210 53L254 63',6)
for(let i=0;i<12;i++)p('#ffd57b66',214+3*i+' '+(49+i)+'l9 -31',2)
weave(v,'15 163Q106 151 219 108L330 142L317 339Q232 406 66 359Z')
p('#ffb3418c','65 351Q136 342 177 358T306 367L322 386Q215 391 164 372T52 378Z')
if(lift){c.globalAlpha=K(lift*6);b(glow(177,342,179,'#ffb848bb','#21122aee'),3,111,355,280);c.globalAlpha=1}
at(0,-350*lift)
weave(u,'25 148Q127 146 215 86Q241 111 329 139L342 202L282 160Q253 244 310 369Q233 389 150 363T30 355Q93 241 74 171L12 194Z')
p('#190b2955','75 156Q114 234 50 336Q141 259 75 156M276 148Q236 276 285 350Q222 314 276 148M155 166Q156 301 113 359L174 368Z')
let x=172+81*sin(2*t),y=255+65*cos(3*t)
b(glow(x,y,145,'#fff4a8','#ffa3298c','#ff602600'),0,0,360,450)
p('#ffdf86','84 303l12 -8 12 7 -6 12 -19 -3Z')
p('#973238','83 309l19 3M88 302l14 4m-4 7q-9 17 -16 7',2)
for(let [x,y] of [[48,148],[211,99],[306,141]]){
at(x,y,.26);b('#edb26c',-6,-17,12,37,3);o(ink,0,3,3);pop()
}
at(189,207,.084)
b('#200c2966',-79,-32,173,92);b('#e9ac64',-86,-38,172,86)
p('#71342b','-73 -35L8 -87L72 -34',2)
txt(sign[s],0,1,30,157);txt('menos tú',0,31,20,120,'#912e29');pop()
pop()
texture()
b(glow(172,241,303,'#11092300','#11092322','#0d0927af'),0,0,360,450)
if(!live&&t>.58&&!lift)txt('¿cuál es la contraseña?',180,416,20,284,iv)
b('rgba(20,10,31,'+lift+')',0,0,360,450)
}else{
weave(v,'0 0H360V450H0Z')
weave(u,'0 0H360V98Q251 18 178 63T0 55Z')
p('#150a2766','0 59Q70 103 186 58Q93 114 0 77M338 103Q276 48 219 51Q317 78 360 139Z')
b(glow(108,41,208,'#fff5b8','#ffad47bd','#f9742600'),0,0,360,450)
at(202,55,.09*sin(3*t))
o('#27132dcb',0,0,30,17)
for(let j of [-1,1])o('#27132d',5+11*j,-24,6,28,j*(.31+.1*sin(t*3))+.25)
p('#27132d','-21 2L19 5L61 80L20 79')
o(gold,-15,-4,2);pop()
texture()
for(let i=0;i<notes.length;i++){
let [x,y]=pos(i)
at(x,y,.06*sin(i*7+1))
b('#12052177',-74,-31,155,74);b(i%3?iv:'#ffda86',-78,-35,156,70)
o('#802833',0,-32,5);o(iv,-1,-34,1.6)
let q=G.fold(notes[i],19,3)
q.forEach((s,i)=>txt(s,0,7+17*(i-(q.length-1)/2),16,146))
pop()
}
o('#447e83',59,393,54,28);o(iv,59,389,53,26)
at(60,381,.26)
b('#ab4f23',-34,-24,68,51,10);b('#e39537',-31,-23,62,44,9);b('#ffe16d',0,-16,17,15,3)
for(let i=0;i<43;i++)o('#a3402666',r()*52-26,r()*38-19,1.6)
pop()
at(298,399,-.15)
for(let i=2;i>=0;i--){
b([red,gold,iv][i],-43+i*3,-36+i*9,88,57);b(iv,-39,-34+i*9,3,53)
}
txt('¡POLILLA!',3,-13,18,72,iv)
p(gold,'0 2Q-34 -22 -21 10L-4 14H15Q39 -21 0 2');pop()
at(179,notes.length==6?409:391)
let f=k?'#9b4f32':'#292039'
o(f,0,19,66,28)
if(k==1)for(let j of [-1,1])o(f,32*j,-41,16)
else p(f,'-40 0L-43 -60L0 -32L38 -62L43 0')
o(f,0,-9,44,40)
for(let j of [-1,1]){
o(k?iv:gold,j*19,-16,k==2?17:9,9)
o(ink,j*19+(live===true?8*K(aim[0]/360)-4:3*sin(t*1.2)),-16,4,8)
if(!k)p(iv,j*22+' 6l'+j*32+' -5',1)
}
o('#f18867',0,0,6,4)
pop()
let [x,y]=aim
if(live==2)return pop()
if(!live){
let q=min(notes.length-.001,(t-3.6)*notes.length/8.4),i=q|0,[a,b]=pos(i),[m,n]=i?pos(i-1):[185,386],f=E((q-i)*3.5)
x=m+(a-m)*f+3*sin(t*4);y=n+(b-n)*f+2*cos(t*4)
}
at(0,y);c.scale(1,live?1:.54)
b(glow(x,0,live?211:181,'#ffdf7710','#ffb12b12','#2712278c','#130a22e5','#0d0719f5'),0,-900,360,1800);pop()
b(glow(98,28,145,'#ffdb8899','#ff9c4322','#ff772200'),0,0,360,450)
p('#ffdc7b0e','157 472L'+(x-74)+' '+y+'h148L188 470')
for(let j=0;j<94;j++){
let a=(r()*360+8*sin(t+j)+360)%360,b=(r()*450+t*7)%450
if(Math.hypot(x-a,y-b)<128||b>y&&Math.abs(a-x-(170-x)*(b-y)/(480-y))<27)o('#fff7ad99',a,b,r()*1.45)
}
if(t<4){c.globalAlpha=1-E((t-3.6)/.4);b('#140a1f',0,0,360,450)}
}
pop()
}
function sound(rate){
let a=new AudioBuffer({length:rate*12,sampleRate:rate,numberOfChannels:1}),x=a.getChannelData(0),s=3,v=0,r=()=>(s=s*16807%2147483647)/1073741824-1
if(rate!=24000){
let m=sound(24000).getChannelData(0)
for(let i=0;i<x.length;i++){
let u=i*24000/rate,j=u|0
x[i]=m[j]+((m[j+1]||0)-m[j])*(u-j)
}
return a
}
for(let i=0;i<x.length;i++){
let t=i/rate,n=r()
v+=.32*(n-v)
x[i]=K(t*7)*K((12-t)*3)*((.021*n+.04*v)*(1-.6*E(t-2.6))+.012*sin(1090*t+16*sin(11*t))*K(sin(4*t))*K(sin(17*t))+.23*v*K(1-2*Math.abs(t-3.17)))
}
s=709089901
for(let j=0;j<97;j++)for(let i=0,k=round((j<2?.1+j*.19:11.7*r()**2)*rate);i<rate*.19;i++){
let t=i/rate
x[k+i]+=(j<2?.38:.022)*exp(-34*t)*(sin((j<2?952:3100+j*71)*t)+r()*.45)
}
let i=round(rate*.714),h=0,old=0,q=[0,167,300,790,2360,0],y=[0,0,0],z=y.slice()
for(let b of [[64,183,300,790,2360,4],[78,199,747,1310,2710,8],[67,188,651,1510,2700,6],[27,175,370,1710,2780,0],[107,176,370,1800,2700,0,2],[32,151,400,1820,2680,3,1],[82,147,525,1510,2650,5],[39,148,360,1120,2530,0],[86,161,320,1100,2530,0],[53,205,505,1310,2520,0,0.85],[21,215,754,1821,2650,7],[100,200,922,2030,2700,9],[69,178,916,2134,2770,8],[34,155,510,2000,3100,0],[150,144,400,1910,2870,0,2.5],[67,139,310,780,2370,5],[79,151,470,1130,1690,7],[135,201,515,1400,1750,6],[66,216,355,1670,2130,1],[34,159,330,1910,2800,0],[26,173,460,1820,2980,0,1]]){
let n=round(rate*b[0]*.9/1000)
for(let j=0;j<n;j++){
let f=k=>q[k]+(b[k]-q[k])*j/n
h+=f(1)*.91/rate
let g=h>=1?1:0
h-=g
let u=r()*(b[6]||0)*sin(PI*j/n)
x[i]+=.069*(u-old);old=u
for(let k=0;k<3;k++){
let w=exp(-(270+k*137)/rate),a=6.283*f(k+2)/rate
let m=2*w*cos(a)*y[k]-w*w*z[k]+sin(a)*(.033*g*f(5)+u*.006)
z[k]=y[k];y[k]=m;x[i]+=m*[1,.48,.27][k]
}
i++
}
q=b
}
return a
}
window.FORT={seconds:12,draw,sound}
let mute=false,state=0,tries=0,timer,born=now(),start,ac,tape,hand,index=-1
let voice
function stop(){G.close(ac);ac=null;if(voice)speechSynthesis.cancel()}
function ask(){
if(mute)return
try{
let v=speechSynthesis.getVoices().find(x=>x.localService&&/^en/.test(x.lang))
if(v){
voice=new SpeechSynthesisUtterance("¿cuál es la contraseña?")
voice.voice=v;voice.lang=v.lang;voice.onend=()=>voice=null
play(0,.5)
let room=ac,line=voice
setTimeout(()=>{
if(room==ac&&voice==line&&!mute&&state==1&&!D.open){
line.onerror=()=>{if(voice==line&&state==1&&!mute&&room==ac)play(.6,1.8)}
try{speechSynthesis.speak(line)}catch{line.onerror()}
}
},500)
return
}
}catch{}
play(0,2.4)
}
function play(t=0,d=12,loop=false){
if(mute)return
try{
ac??=new AudioContext();ac.resume().catch(()=>{})
let a=ac.createBufferSource()
a.buffer=tape??=sound(24000);a.connect(ac.destination)
if(loop=='m'){
a.playbackRate.value=.49+.07*tries;a.start(0,.68,.3)
let m=ac.createBufferSource();m.buffer=tape;m.playbackRate.value=.64;m.connect(ac.destination);m.start(ac.currentTime+.51,1.62,.33)
}else if(loop){a.loop=true;a.loopStart=4;a.start(0,t)}
else a.start(0,t,d)
}catch{}
}
$('#sound').onclick=function(){
mute=!mute;this.textContent=mute?'sin sonido':'con sonido'
if(mute)stop()
else{play(4,12,true);if(state==1)ask()}
}
function paint(){
clearTimeout(timer)
if(document.hidden||G.reading())return
let t=now()-born
if(state==2){
t=2.6+now()-start
if(t>=4||calm.matches){
state=3;t=4;A.hidden=R.hidden=false;A.textContent=data.length==7?'busca la nota':'otra nota'
P.hidden=data.length>=12||G.write([...data,'x']).length>900
if(document.activeElement==document.body)A.focus()
C.setAttribute('aria-label',pets[data[5]]+', pan tostado, historietas y la sombra de un conejo. '+(data.length-6)+' notas.')
Y.textContent=(tries==3?'hace frío afuera. pasa. ':'')+'mueve la linterna. '+pets[data[5]]+' llegó primero.'
}
}else t=(state==3?4:0)+(calm.matches?0:t)
draw(C.getContext('2d'),t,900,1125,data,true)
if(!calm.matches||state==2)timer=setTimeout(paint,state==2?24:84)
}
function light(x,y){
aim=[x,y]
let j=data.slice(6).findIndex((s,i)=>{let [a,b]=pos(i);return Math.abs(a-x)<80&&Math.abs(b-y)<38})
if(j>=0){index=j;let s=data[j+6];if(Y.textContent!=s)Y.textContent=s}
paint()
}
A.onclick=()=>{
if(state==3)return light(...pos((index+1)%(data.length-6)))
if(state)return
state=1;stop();play(4,12,true);ask()
A.hidden=true;F.hidden=false;Y.textContent="¿cuál es la contraseña? "+data[0];X.focus()
}
F.onsubmit=e=>{
e.preventDefault()
let s=norm(X.value),a=norm(rev(data[1])),l=L(a)
if(state!=1)return
if(!s)return X.focus()
if(s=='the'+a)s=a
if(s!=a&&++tries<3){
play(0,.64,'m')
Y.textContent=(tries==1?'psst. empieza con '+l[0]:l.length+' letras. termina en '+l.at(-1))+'. '+data[0]
X.focus();X.select();return
}
stop();voice=null;play(4,12,true)
X.value='';F.hidden=true;state=2;Y.textContent=s==a?'pasa.':'hace frío afuera. pasa.'
play(2.6,1);start=now();paint()
}
R.onclick=()=>G.bigger(data.slice(6).join('\n\n'))
C.onpointerdown=e=>{
if(state!=3||!e.isPrimary||e.button)return
C.setPointerCapture(hand=e.pointerId);C.onpointermove(e)
}
C.onclick=()=>{if(!state)A.click()}
C.onpointermove=e=>{
if(e.pointerId!=hand)return
let b=C.getBoundingClientRect()
light((e.clientX-b.left)*360/b.width,(e.clientY-b.top)*450/b.height)
}
C.onlostpointercapture=C.onpointercancel=C.onpointerup=()=>hand=null
function add(p,t,s=''){
let b=document.createElement(t);b.textContent=s;p.append(b);return b
}
let M=add(S,'div'),reply
add(S,'small','al tercer intento entras, aunque no aciertes. el enlace lleva las notas y la respuesta al revés. nada de contraseñas de verdad ni secretos.')
S.append(M)
function field(p,s,v=''){
let x=add(add(p,'label',s),'input')
x.dir='auto';x.value=v;x.autocomplete='off';return x
}
let Q=field(M,'pregunta · 60',sample[0]),H=field(M,'respuesta · 24',rev(sample[1])),
picks=[cloth,cloth,sign,pets].map((l,i)=>{
let x=add(add(M,'label',['la manta buena','la del agujero','firmar','quién está dentro'][i]),'select')
l.forEach(s=>x.add(new Option(s)))
x.selectedIndex=sample[i+2];return x
}),notes=sample.slice(6).map((s,i)=>Object.assign(field(M,'nota '+(i+1)+' · 50'),{placeholder:s})),J=field(S,'pon una nota · 50')
H.setAttribute('autocorrect','off');H.autocapitalize='none';H.spellcheck=false
function fresh(){
S.querySelectorAll('canvas').forEach(x=>x.remove());file=null;I.textContent='';B.textContent='en video';$('input[readonly]').hidden=true
}
function edit(r){
reply=r;fresh();stop();M.hidden=r;J.parentNode.hidden=!r
D.showModal();D.scrollTop=0
if(r)J.focus()
}
G.fit(D)
$('#make').onclick=()=>edit(false)
P.onclick=()=>{if(!D.open)edit(true)}
P.onpointerup=e=>{if(e.pointerType=='touch'&&document.elementFromPoint(e.clientX,e.clientY)==P)P.click()}
let preview=add(S,'button','ver por dentro')
preview.onclick=()=>{
let a=draft()
if(!a)return
S.querySelectorAll('canvas').forEach(x=>x.remove())
for(let t of [0,12]){
let q=C.cloneNode()
q.setAttribute('aria-label',t?[pets[a[5]],...a.slice(6)].join('. '):sign[a[4]]+'. menos tú.')
q.style.touchAction='auto';S.prepend(q);draw(q.getContext('2d'),t,900,1125,a,2)
}
D.scrollTop=0
S.firstChild.tabIndex=-1;S.firstChild.focus({preventScroll:true})
}
D.oninput=fresh
$('#back').onclick=()=>D.close()
D.oncancel=e=>{if(busy)e.preventDefault()}
D.onclose=()=>{if(state)play(4,12,true)}
document.addEventListener('close',paint,true)
function draft(){
let a=reply?[...data,J.value.trim()]:[Q.value.trim(),rev(H.value.trim()),...picks.map(x=>x.selectedIndex),...notes.map(x=>x.value.trim()).filter(Boolean)]
if(valid(a))return a
I.textContent=reply?'una nota de hasta 50 letras':'pregunta 60 · respuesta 24 · deja al menos una nota, 50 letras cada una'
}
$('#send').onclick=()=>{
let a=draft()
if(!a)return
let s=G.write(a)
if(s.length>(reply?900:900-71*min(2,12-a.length)))return I.textContent='un poco más corto para que quepa en el enlace, por favor.'
G.send(location.origin+'/es/fort/you/#'+s,{info:I,box:$('input[readonly]')})
}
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
file=new File([r.blob],'fort.mp4',{type:'video/mp4'});B.textContent='enviar o guardar'
}catch{fresh();I.textContent='prueba con el enlace'}
finally{clip=null;busy=D.inert=false}
}
G.nap(()=>{clearTimeout(timer);hand=null;stop()},g=>{born+=g;start+=g;if(state&&!G.reading())play(4,12,true);paint()})
window.onhashchange=()=>location.reload()
C.setAttribute('aria-label','un refugio de mantas. '+sign[data[4]]+'. menos tú.')
Y.textContent=bad;paint()
})()
