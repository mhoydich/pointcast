/* A small museum of the two of you: one to five ordinary moments, each with a frame, a light and a plaque. Twelve objects, from a mug to a car with a door that doesn’t match, shown as a dark old oil painting, in marble, as a very large modern work, or tiny in a glass case. Whoever gets it walks through, and there’s an empty frame at the end for one of theirs, so it goes back and forth until there are eight. A plaque makes anything important. The words are in the link and nowhere else: pointcast.xyz/museum/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),A=$('#go'),B=$('#prev'),L=$('#label'),P=$('#pic'),H=$('#guide'),F=$('#film'),S=$('section'),I=$('form div'),add=$('#add'),
{sin,cos,min,max,abs,floor,PI,round,exp}=Math,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
list=s=>s.split('|'),things=list('taza|sofá|auto|botas|pastel|banca|perro|escalera|tienda de campaña|teléfono|fideos|llave'),styles=list('óleo|mármol|arte moderno|miniatura'),
sample=[[0,0,'la buena','2012','barro. asa reparada dos veces.','jo'],[1,1,'alojamiento temporal','2015','terciopelo, tres noches y luego cuatro meses.','sam'],[11,3,'quédatela, por si acaso','2016','latón. en uso continuo.','jo']],
limits=[32,4,42,18],ok=a=>Array.isArray(a)&&a.length==6&&[0,1].every(i=>Number.isInteger(a[i])&&(i?styles:things)[a[i]])&&limits.every((n,i)=>typeof a[i+2]=='string'&&a[i+2].trim()&&G.letters(a[i+2]).length<=n)&&G.write(a).length<=241
let data=sample,clip,c,ac,file,movie,busy,hand,anim,frame,pos=-1,page=-1,wake=-5,ss=window.speechSynthesis
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read()
if(!Array.isArray(a)||!a.length||a.length>8||!a.every(ok))throw 0
data=a
}catch{$('#bad').textContent="falta parte del enlace. igual hay regalo."}
function plaque(a,n){
if(!a)return n==8?['la ampliación','en construcción.']:['la siguiente obra','se inaugura cuando tengas tiempo.']
return [a[2].toUpperCase(),a[3]+'. '+a[4],'préstamo de '+a[5]]
}
let ink='#171d26',iv='#fff2ce',gold='#e9b863',red='#bd4b34'
function b(f,...a){c.fillStyle=f;c.fillRect(...a)}
function o(f,x,y,r,h=r,d=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,d,0,7);c.fill()}
function p(f,s,w){
let a=new Path2D('M'+s)
if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(a)}
else{c.fillStyle=f;c.fill(a)}
}
function at(x,y,z=1,r=0){c.save();c.translate(x,y);c.rotate(r);c.scale(z,z)}
function end(){c.restore()}
function g(y,h,...a){
let q=c.createLinearGradient(0,y,0,h)
a.forEach((f,i)=>q.addColorStop(i/(a.length-1),f));return q
}
function txt(s,y,n,w,f=ink){
c.fillStyle=f;c.font=n+'px Georgia,serif';c.direction=G.way(s);c.textAlign='center';c.fillText(s,0,y,w)
}
function art(j,k,z=1){
at(0,0,z)
let m=k==1,a=k==2,f=a?iv:g(-49,52,iv,m?'#dbd3c4':'#d56732',m?'#797574':'#782623'),u=a?iv:m?'#aaa6a1':'#28616a',h=a?iv:m?'#555563':ink,y=m?'#e8e1d7':a?iv:gold
if(!j){
p(f,'31 -21C96 -42 69 30 28 26',12)
p(f,'-49 -35H40Q40 36 17 43H-25Q-49 37 -49 -35')
o(y,-4,-35,45,11);o(h,-4,-35,40,8)
p(iv,'-39 -19Q-38 13 -30 21',4)
if(!a)for(let i=-2;i<3;i++)o(y,0,4,4,14,i*1.25)
}
if(j==1){
for(let x of [-62,53])b(h,x,20,9,27)
b(m?f:u,-68,-35,136,69);b(f,-54,3,108,21)
for(let x of [-66,66]){o(f,x,7,16,27);o(y,x,0,10)}
for(let i=-2;i<=2;i++)o(y,22*i,-18,3)
at(30,-10,1,.32);b(y,-17,-17,34,31);end()
}
if(j==2){
p(f,'-81 28V-9L-48 -14L-25 -42H33L61 -10L82 -3V29Z')
p(u,'-40 -12L-19 -35H1V-12ZM8 -35H29L52 -12H8Z')
b(a?red:m?'#bbb2a4':u,-34,-9,39,36);b(y,-29,-6,11,3);o(iv,76,3,5)
for(let x of [-54,54]){o(h,x,28,20);o(y,x,28,9)}
}
if(j==3)for(let x of [-45,13]){
at(x,0,1,x<0?-.18:.09)
p(f,'-23 -44H15V10Q54 11 45 39H-23Z')
b(h,-25,36,72,7);o(y,-4,-44,23,5);b(u,-23,-36,38,9);end()
}
if(j==4){
o(iv,0,36,81,12);b(f,-59,3,118,32)
at(16,2,1,.33);b(f,-42,-32,84,31)
p(iv,'-43 -35H42V-10Q29 -38 19 -9T0 -18T-20 -15T-43 -12')
b(y,-2,-56,5,22);o(y,1,-61,5,9);end()
for(let i=1;i<17;i++)o(y,65*sin(i),36+4*cos(i),2)
}
if(j==5){
for(let x of [-59,50])b(h,x,-32,9,79)
for(let i of [-36,-16,9])b(f,-79,i,158,15)
o(y,-38,-5,7,14,.7)
}
if(j==6){
p(f,'41 13Q88 6 68 -28',10)
for(let x of [-31,31])b(f,x,9,12,36)
o(f,3,4,55,28);o(y,-45,-18,29)
o(f,-26,-23,13,24,-.3);o(iv,-61,-10,18,12);o(a?red:h,-76,-14,7);o(a?red:h,-54,-26,4)
p(u,'-52 8L-22 -4',6)
}
if(j==7){
c.rotate(.26)
for(let x of [-33,26])b(f,x,-54,8,110)
for(let i=-40;i<54;i+=21)b(y,-28,i,58,7)
}
if(j==8){
p(f,'-81 39L-24 -42H41L84 39Z');p(y,'-81 39L-24 -42L26 39Z')
p(a?red:u,'-56 39L-24 -34L4 39Z');p(h,'-30 -52L-19 -36M-17 -52L-31 -32',4)
}
if(j==9){
p(f,'-66 41L-39 -17H39L66 41Z')
p(u,'-59 -9Q-55 -45 0 -38Q55 -45 59 -9',19)
for(let x of [-56,56])o(u,x,-11,23,12)
o(y,0,12,28,25)
for(let i=0;i<10;i++)o(a?red:h,20*sin(i*.63),12+18*cos(i*.63),4)
}
if(j==10){
p(u,'-68 -7H68Q54 45 0 45Q-54 45 -68 -7')
o(y,0,-7,68,15)
p(h,'2 -10L78 -52M1 -6L82 -41',4)
for(let i=0;i<5;i++){at(i*13-38,-6);p(iv,'0 0q16 -34 22 3t18 0',3);end()}
}
if(j==11){
c.rotate(-.48);o(f,-41,0,32);o(a?red:h,-44,0,17)
b(y,-17,-8,91,15);b(f,39,4,12,19);b(f,58,4,16,27);b(iv,-17,-6,88,3)
}
end()
}
function room(a,n,d,t){
let [j,k]=a||[],light=1-E((abs(d)-.15)*2),m=k==1||k==3
at(d*360+180,0)
b(g(0,350,'#122832','#48746c','#243037'),-181,0,362,354)
for(let x=-176;x<180;x+=44)b('#fae6af0a',x,0,3,300)
b(ink,-181,317,362,38);b('#976542',-181,320,362,3)
b(g(353,450,'#98664d','#4e3433'),-181,353,362,98)
for(let r=0;r<7;r++)for(let x=-5;x<5;x++){
at(x*42,354+r*15,1,x%2?.14:-.14)
b('#e391561f',0,0,41,13);b('#34191a66',0,0,42,1);end()
}
let glow=c.createRadialGradient(0,147,0,0,166,190)
glow.addColorStop(0,'#ffe5a984');glow.addColorStop(1,'#ffce6400')
b(glow,-180,0,360,360)
o('#ffd88b32',0,381,145,18)
p(g(17,301,'#fffbd458','#ffe48a00'),'-14 16L-172 318H172L14 16')
b(ink,-21,0,42,18);o(gold,0,18,21,5);o(light>.5?iv:ink,0,18,16,3)
for(let i=1;i<47;i++)o('#ffefbb70',57*sin(i*33),36+i*31%163,.68)
at(0,153)
if(m){
o('#130c2499',13,204,116,10)
b(g(65,208,iv,'#c1a885','#766459'),-83,70,166,132)
b('#27162145',52,78,31,124);b(iv,-91,66,182,11)
b(ink,-89,198,178,7)
o('#38242188',0,66,76,5)
for(let i=-65;i<40;i+=31){
at(i,97,1,.3);p('#57433838','0 0L8 26L4 43L22 72M4 43L-8 52',.8);end()
}
if(k==1){
at(0,66-1.2*[43,47,48,47,48,47,45,62,39,41,45,44][j]);art(j,k,1.2);end()
p(red,'-124 146Q0 249 124 146',6)
for(let x of [-124,124]){
b(gold,x-3,144,6,79);o(ink,x,224,17,5);o(gold,x,221,15,4);o(gold,x,143,8);o(iv,x-2,141,3)
}
}else{
b('#aeefff25',-89,-67,178,133)
p('#cdeefe99','-89 66V-67H89V66M-76 -63L-76 61',2)
p('#fff2','-65 -67H5L-43 66H-79Z')
at(0,44);art(j,k,.33);end()
p(ink,'39 9L82 68',11);p(gold,'38 7L81 66',5)
at(4,-8);o(ink,0,0,58);o(gold,0,0,55);o('#264552',0,0,52);c.clip()
art(j,k,.67);p('#fffa','-44 -9Q-32 -45 4 -44',4);end()
}
}else if(k==2){
b(ink,-143,-102,300,224);b(red,-150,-110,300,220)
art(j,k,1.66)
}else{
b('#120e22aa',-121,-87,256,204)
for(let i=0;i<20;i++){
c.strokeStyle=['#532719',gold,'#fff0ad','#a96226','#9f6129'][i%5];c.lineWidth=2
c.strokeRect(i-128,i-99,256-2*i,198-2*i)
}
for(let x=-116;x<=116;x+=8)for(let y of [-89,89])o(iv,x,y,2,4,.55)
if(a){
b(g(-77,79,'#1b1721','#6b4626','#221825'),-108,-79,216,158)
b('#100e19',-108,43,216,36);o('#836243',0,49,95,6)
art(j,k)
for(let i=1;i<1200;i++)b(i%2?'#ffbf5422':'#1113222b',99*sin(i*43),i*37%154-77,7,1)
for(let i=1;i<28;i++){
at(80*sin(i*71),44*cos(i),1,i)
p('#291a2159','0 0l-8 12l5 11l-10 9M-8 12l-13 3',.6);end()
}
}else{
b('#294648',-108,-79,216,158)
txt('+',10,36,100,gold)
}
}
end()
at(0,274)
let w=m?99:119
b(ink,1-w,3,w*2,62);b(g(0,62,'#ffe3a2','#c79155'),-w,0,w*2,62)
plaque(a,n).forEach((s,i)=>txt(s,18+i*17,i?13:'bold 14',2*w-10))
end()
b('rgba(7,11,26,'+(.81*(1-light))+')',-180,0,360,450)
end()
}
function scene(ctx,w,h,a,x,t=0){
c=ctx;at(w/2,h/2,min(w/360,h/450));c.translate(-180,-225)
c.lineCap=c.lineJoin='round'
b(ink,-300,-300,960,1050)
let u=max(0,x)
for(let i=floor(u);i<=Math.ceil(u);i++)room(a[i],a.length,i-u,t)
if(x>=0){
let r=K(t)*K(3-t)
at(34,384)
o('#1c142a88',0,20,33,7)
b('#692d24',14,-12,6,31);b('#692d24',-23,-64,8,81);b('#913023',-24,-13,46,8)
p(ink,'-9 -22L16 -13L29 19H39',10)
at(-6,-37,1,-.4*r)
o('#1a2844',0,0,17,26);b(gold,4,-10,8,3)
at(5,-28,1,.52*(1-r));o('#d59066',0,0,15,18);o('#f0b377',14,4,6,4)
o(iv,7,-1,5,.6+r*5);o(ink,9,-1,2,.7+r*3)
o(ink,1,8,5,3)
o(ink,0,-14,19,9);b(gold,-14,-13,30,3);b(ink,-11,-10,34,4)
end();end()
txt(r?'ejem.':'z',-90,'italic 17',60,iv)
end()
}else{
let q=1+x
for(let s of [-1,1]){
at(180+s*q*181,0);c.scale(s,1)
b('#163034',0,0,182,450)
b(g(0,430,'#49716a','#163237'),4,0,170,450)
for(let y of [58,289]){
b(ink,18,y,140,128);b('#325553',22,y+4,132,120)
}
for(let y of [64,295]){c.strokeStyle='#a38554';c.strokeRect(24,y,128,116)}
b(gold,0,0,3,450);b(ink,12,212,32,61);o(gold,28,240,11);o(iv,25,237,4)
end()
}
if(q<1){
at(180,116);c.globalAlpha=(1-q)**3
b(ink,-125,-44,250,88);b(gold,-119,-38,238,76);b(ink,-117,-36,234,72)
txt('EL MUSEO',0,28,220,iv);txt('DE   LO   NUESTRO',24,17,200,gold)
let names=[...new Set(a.map(w=>w[5]))]
b(ink,-112,274,224,47)
txt('PASE PARA DOS',290,12,110,gold)
txt(names.length<=2?names.map(n=>'\u2068'+n+'\u2069').join('  ·  '):'visita privada',311,17,210,iv)
for(let i=-6;i<=6;i++){
at(0,239,1,i*.23);b(gold,-1,-87,2,25);end()
}
txt('✦',246,30,100,gold)
end()
}
}
end()
}
function sound(r,one=false){
let a=new AudioBuffer({sampleRate:r,length:r*(one?1.6:12),numberOfChannels:1}),l=a.getChannelData(0),s=5
for(let j=0;j<(one?1:(clip||data).length);j++){
let t=one?0:j?1.62+j*8/(clip||data).length:1
for(let i=0;i<r*1.14;i++){
let x=i/r,h=x-.33,f=i=>sin(x*i),v=(s=s*16807%2147483647)/1073741824-1,
z=v*.17*exp(-80*x)+.23*f(610)*exp(-30*x)+(h<0?0:(v*.31+sin(h*911)*.3)*exp(-34*h))
if(x>.42)z+=.47*(v+sin(6300*x))*exp(-130*(x-.42))
z+=.064*sin(735*x)*exp(-16*x)+.022*v*exp(-11*x)
for(let k=0;k<5;k++)l[round(r*(t+k*.082))+i]+=.72*z*.51**k
}
}
return a
}
window.MUSEUM={seconds:12,sound,draw(ctx,t,w,h){
let a=clip||data,q=8/a.length,d=max(0,t-2),i=floor(d/q)
scene(ctx,w,h,a,t<1?-1:t<2?E(t-1)-1:min(a.length-1,i+E((d%q-q+.38)/.38)),t-9.5)
}}
function play(){
try{
ac??=new AudioContext();ac.resume().catch(()=>{})
let a=ac.createBufferSource();a.buffer=sound(24000,true);a.connect(ac.destination);a.start()
}catch{}
}
function words(){
let a=data[page]
return [a&&things[a[0]]+' · '+styles[a[1]],...plaque(a,data.length)].filter(Boolean).join('\n')
}
function ui(){
let door=page<0,last=page==data.length
B.hidden=door;H.hidden=door||!ss
P.hidden=door||last
A.textContent=door?'pasa':!last?'siguiente':page<8?'colgar una':'volver a empezar'
L.textContent=door?'arrastra para caminar · toca una placa para leerla':words()
P.textContent='guardar imagen'
if(!P.hidden)prepare()
}
function paint(){
cancelAnimationFrame(frame)
if(document.hidden)return
let t=now()-wake
if(anim){
let u=calm.matches?1:K((now()-anim.t)/.77)
pos=anim.x+(page-anim.x)*E(u)
if(u==1){anim=null;ui()}
}
scene(C.getContext('2d'),1080,1350,data,pos,calm.matches&&t<3?1:t)
if(anim||t<3)frame=requestAnimationFrame(paint)
}
function walk(n){
if(anim||hand||G.reading()||n< -1||n>data.length)return
ss?.cancel()
page=min(data.length,max(-1,n))
anim={x:pos,t:now()};play();paint()
}
B.onclick=()=>walk(page-1)
A.onclick=()=>{
if(page<data.length)return walk(page+1)
if(page==8)return walk(-1)
edit(true)
}
L.onclick=()=>{if(!anim)page<0?A.click():G.bigger(words())}
H.onclick=()=>{
if(anim)return
try{ss.cancel()
let a=new SpeechSynthesisUtterance(words())
a.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))L.click()}
ss.speak(a)}catch{L.click()}
}
onkeydown=e=>{
if(D.open||e.repeat||G.reading()||e.metaKey||e.altKey||e.ctrlKey)return
if(e.key=='ArrowLeft'&&page>=0)B.click()
if(e.key=='ArrowRight')A.click()
}
C.onpointerdown=e=>{
if(e.button||!e.isPrimary||hand||anim)return
C.setPointerCapture(e.pointerId);hand=e
}
C.onpointermove=e=>{
if(hand?.pointerId!=e.pointerId||calm.matches)return
pos=min(data.length,max(-1,page+(hand.clientX-e.clientX)/C.clientWidth))
paint()
}
C.onlostpointercapture=C.onpointercancel=C.onpointerup=e=>{
if(hand?.pointerId!=e.pointerId)return
let x=e.clientX-hand.clientX,r=C.getBoundingClientRect(),y=(e.clientY-r.top)/r.height
hand=null
if(e.type!='pointerup'){pos=page;return paint()}
if(abs(x)>24)return walk(page+(x>0?-1:1))
pos=page
paint()
if(page<0||page==data.length&&y<.59)return A.click()
if(y>.64&&e.clientX-r.left<.23*r.width){
wake=now()-(calm.matches?1:0);return paint()
}
if(y>.08&&y<.76)return L.click()
}
G.nap(()=>{ss?.cancel();G.close(ac);ac=null;hand=null;if(!anim)pos=page;cancelAnimationFrame(frame)},d=>{if(anim)anim.t+=d;paint()})
async function save(f){
try{if(navigator.canShare?.({files:[f]}))return await navigator.share({files:[f]})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function prepare(){
let i=page
P.disabled=true
let a=document.createElement('canvas')
a.width=1200;a.height=1620
let g=a.getContext('2d')
g.fillStyle=iv;g.fillRect(0,0,1200,1620)
g.save();g.translate(60,60);g.beginPath();g.rect(0,0,1080,1350);g.clip()
scene(g,1080,1350,data,page);g.restore();at(600,1518)
txt('EL MUSEO DE LO NUESTRO   ·   '+data[page][2],0,47,1070);end()
a.toBlob(x=>{
if(page!=i||anim)return
P.disabled=false
P.textContent=x?'guardar imagen':'reintentar'
P.onclick=x?()=>{if(!anim)save(new File([x],'museum.png',{type:x.type}))}:prepare
})
}
let mode,rows=[],saved={}
function fresh(){
file=null;F.textContent='en video';I.textContent='';$('form input[readonly]').hidden=true
add.hidden=mode||rows.length==5
}
function row(){
let d=document.createElement('div'),v=document.createElement('canvas')
v.width=360;v.height=450;v.setAttribute('aria-hidden','true');d.append(v)
let r=[things,styles].map((l,i)=>{
let s=document.createElement('select')
s.setAttribute('aria-label',i?'técnica':'objeto')
l.forEach(x=>s.add(new Option(x)))
d.append(s);return s
})
list('título|año|materiales|préstamo de').forEach((s,i)=>{
let x=document.createElement('input')
x.dir='auto';x.placeholder=s+' · '+limits[i];x.setAttribute('aria-label',x.placeholder)
d.append(x);r.push(x)
})
if(rows.length){
let b=document.createElement('button')
b.type='button';b.textContent='quitar'
b.onclick=()=>{d.remove();rows.splice(rows.indexOf(r),1);fresh()}
d.append(b)
}
S.append(d);rows.push(r);fresh()
d.oninput=()=>scene(v.getContext('2d'),360,450,[r.map((b,i)=>i<2?b.selectedIndex:b.value||b.placeholder.split(' ·')[0])],0)
d.oninput()
}
function edit(m){
if(busy||anim||hand)return
ss?.cancel()
if(mode!==m){
saved[mode]=[rows,[...S.children]]
mode=m
let [r,d]=saved[m]||[[],[]]
rows=r;S.replaceChildren(...d)
if(!r.length)row()
fresh()
}
$('#send').textContent=m?'devolver':'enviar'
D.showModal();D.scrollTop=0
}
$('#make').onclick=()=>edit(false)
add.onclick=()=>{row();S.lastChild.scrollIntoView()}
$('#close').onclick=()=>D.close()
D.oninput=fresh
D.oncancel=e=>{if(busy)e.preventDefault()}
G.fit(D)
function draft(){
let a=mode?data.slice():[]
for(let r of rows){
let v=r.map((b,i)=>i<2?b.selectedIndex:b.value.trim())
if(!ok(v)){
let i=limits.findIndex((n,i)=>!v[i+2]||G.letters(v[i+2]).length>n)
I.textContent='obra '+(rows.indexOf(r)+1)+(i<0?' · un poco más corto para que quepa en el enlace':' · revisa '+r[i+2].placeholder)
if(i>=0){
let x=r[i+2]
x.focus();x.setCustomValidity(I.textContent);x.reportValidity();x.setCustomValidity('')
}
else I.scrollIntoView({block:'nearest'})
return
}
a.push(v)
}
return a
}
$('form').onsubmit=e=>{
e.preventDefault()
let a=draft()
if(a)G.send(location.origin+'/es/museum/you/#'+G.write(a),{info:I,box:$('form input[readonly]')})
}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
F.onclick=async()=>{
if(file)return save(file)
if(!movie)return I.textContent='prueba con el enlace.'
clip=draft()
if(!clip)return
fresh();busy=$('form').inert=true
try{
let m=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>MUSEUM.draw(c,t,1080,1350),onProgress:p=>F.textContent=round(100*p)+'%'})
file=new File([m.blob],'museum.mp4',{type:'video/mp4'});F.textContent='enviar el video'
}catch{I.textContent='prueba con el enlace.'}
finally{clip=null;busy=$('form').inert=false}
}
onhashchange=()=>location.reload()
ui();paint()
})()
