/* A telegram. Fifteen words, a hundred and ten letters, and STOP instead of a period; the price runs up as they type, in a currency nobody’s got, and the clerk has opinions. Whoever gets it hears a bicycle bell and a knock, opens the door, signs for it with a finger, tears the end off, and the strips go down one word at a time. The messenger waits for an answer. The envelope says NOT BAD NEWS on it before anybody opens it, because a telegram at the door used to mean that. The office is made up. The words are in the link and nowhere else; the signature isn’t kept at all: pointcast.xyz/telegram/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,L=G.letters,C=$('canvas'),Y=$('#say'),D=$('section'),W=$('textarea'),P=$('input'),H=$('select'),M=$('#make'),A=$('nav'),I=$('footer'),B=$('#link'),Q=$('article'),calm=matchMedia('(prefers-reduced-motion:reduce)'),
{min,max,sin,cos,PI,exp,round}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
ink='#242032',red='#bd3428',gold='#ffb83f',iv='#fff1c9',blue='#146069',skin='#e88c53',office='LA ALONDRA   •   TELEGRAMAS',
lines=["Ya tengo las llaves. El primer eco fue tu nombre","Salió bien. Ya se lo conté a todos incluido el elevador","Lo lograste. Solicito permiso para ponerme insoportable","Felicidades. Puerta del refri despejada para las pruebas","Gracias por quedarte hasta que pusieron las sillas sobre las mesas","Llegó el paquete. Llevo ambos calcetines según instrucciones","Año nuevo. Te guardé el lugar de siempre","Aquí ya es medianoche. Te mando enero por adelantado","Vi nuestro autobús. Sigue llegando tarde","Sin novedad. Te lo informo antes que a nadie","El perro reconoció tu calle. Yo también tiré de la correa","Ven el domingo. No traigas nada. Mucho menos planes"]
let data=[['LLEGUÉ','ALTO','GATO','INDIFERENTE','ALTO','MANDA','CALCETINES','ALTO','EXTRAÑARTE','YA','REBASÓ','EL','PRESUPUESTO']],bad='',c,clip,movie,file,ac,src,t=0,end=0,start,raf,hand,edit=false,reply,tear=0
function valid(a){
return Array.isArray(a)&&a.length&&a.length<=2&&a.every(b=>Array.isArray(b)&&b.length&&b.length<=15&&b.every(x=>typeof x=='string'&&x.trim())&&L(b.join(' ')).length<=110)&&G.write(a).length<=700
}
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read()
if(location.hash.length>701||!valid(a))throw 0
data=a
}catch{bad="falta parte del enlace. igual hay regalo."}
function at(x,y,r=0,s=1){c.save();c.translate(x,y);c.rotate(r);c.scale(s,s)}
function pop(){c.restore()}
function b(f,x,y,w,h,r=0){c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function o(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,7);c.fill()}
function p(f,s,n){
let d=new Path2D('M'+s)
if(n){c.strokeStyle=f;c.lineWidth=n;c.stroke(d)}else{c.fillStyle=f;c.fill(d)}
}
function text(s,x,y,n,f=ink,w=286,font='monospace'){
c.fillStyle=f;c.font='bold '+n+'px '+font;c.textAlign='center';c.direction=G.way(s);c.fillText(s,x,y,w)
}
function head(x,y,u,clerk){
at(x,y,.06-.18*u)
o(ink,0,-5,28,31);o(skin,3,0,25,29);o(skin,-21,3,7)
o(red,20,10,5,3)
o(skin,27,4,6,5)
for(let i of [-4,16]){
o(ink,i+2*u,1-6*u,2.4,3.5)
if(clerk){c.beginPath();c.arc(i,1,10,0,7);c.strokeStyle=ink;c.lineWidth=2;c.stroke()}
}
if(clerk)for(let j of [-1,1])o(ink,6+j*8,15,11,5,j*.28)
else p(ink,'6 15q8 4 12 -2',2)
o(blue,-3,-25,34,15,-.1);b(ink,-25,-24,55,10)
o(ink,19,-15,24,5);o(gold,10,-26,5)
pop()
}
function street(t){
let g=c.createLinearGradient(0,0,0,298)
g.addColorStop(0,'#ea7560');g.addColorStop(.58,'#ffd589');g.addColorStop(1,iv)
b(g,0,0,360,450);o(iv,86,126,52)
for(let j=0;j<14;j++)b('#fff6cc66',j*79%323-33,40+j*73%143,66,3,2)
b('#da8957',0,300,360,150)
for(let j=0;j<76;j++)b(j%3?'#833e3955':'#ffdda277',j*73%380-28,302+j*59%145,37,3,2)
for(let j=0;j<6;j++){
let h=162+j*29%67
at(j*46,h)
b(j%2?'#925060':'#b86149',0,0,46,305-h)
b(ink,31,-36,8,30)
p('#4b3946','-3 3L23 -29L49 3')
for(let i=0;i<6;i++)b(i%3?ink:gold,7+i%2*20,13+30*(i>>1),10,17)
pop()
}
p(ink,'0 19Q136 150 266 11',2)
for(let j=0;j<3;j++){
at(85+18*j,75+j*3);o(ink,0,0,6,9);p(ink,'1 -7l10 4h-10M-4 1l-9 10h11');pop()
}
b('#914339',249,0,120,340)
b(ink,264,50,100,290)
let d=E((t-3.35)*1.1)
at(360,50);c.scale(1-.96*d,1)
b(red,-89,4,92,284)
for(let y of [16,146]){
b('#712e37',-80,y,71,119)
b('#df5438',-76,y+4,67,115)
}
o(gold,-70,141,8);pop()
let out=t>=20,m=out?E((t-20)/2.4):E(t/1.9),x=145+(out?400*m:268*(m-1)),y=325,lean=E(t-1.4)*(1-+out)
if(out){at(290,0);c.scale(-1,1)}
o('#6b293a88',x,y+14,113,10)
at(x,y+8,.14*lean)
for(let i of [-67,67]){
at(i,-39,m*10)
o(ink,0,0,42);o('#b77957',0,0,37)
for(let j=0;j<12;j++){c.rotate(PI/6);b(iv,0,0,1,36)}
o(ink,0,0,5);pop()
}
p(blue,'-67 -39L-32 -92L43 -92L-8 -39H-67M-8 -39L-38 -105M67 -39L38 -115',7)
p(ink,'-55 -106H-25M29 -117H54Q69 -112 55 -99',7);o(gold,45,-123,6)
pop()
let q=m*15,k=E((t-1.55)*1.1)*(1-+out),r=out?0:E((t-3.35)*1.2),u=sin(max(0,t-12)*.84)**6
at(x-29+91*k-26*r,228+59*k-128*r+3*sin(q),-.12*k+.19*(1-k),1+.21*r)
for(let i of [-1,1]){
at(0,0,i*(.32+.34*sin(q))*(1-k)+i*.24*k)
p(ink,'0 0L16 24L3 '+(54-13*i*cos(q)*(1-k)),16)
b(ink,-5,49-13*i*cos(q)*(1-k),33,13,6);pop()
}
b(blue,-27,-73,55,84,17)
head(0,-89,u)
p(red,'-20 -67L-78 -53L-72 -43L-14 -58');b(red,-21,-69,43,11,5)
p('#57313a','19 -57L-26 6',7)
b('#742d29',-54,-7,55,43,6);b('#b45531',-56,-10,58,24,5);b(gold,-33,7,10,10)
p(blue,'-18 -47L-41 -29L-31 -9',16);o(skin,-30,-9,9)
let h=k*(1-r),w=t>2.4&&t<3.24?sin((t-2.4)*11.22)**8:0
p(blue,'18 -46L48 -27L'+(68+6*w)+' '+(-16-51*h),17)
o(skin,68+6*w,-16-51*h,10)
if(w>.15)p(iv,'76 -84l7 -10M85 -74l10 -4M83 -59l11 5',3)
pop()
if(out)pop()
}
function plan(a){
let v=[],h=0
for(let [i,s] of a.entries()){
let l=L(s)
h+=i==a.length-1&&i?.96:.19
v.push(l.map((x,j)=>[x,h+=.073+.035*sin(j*4+i)]))
}
let f=min(2,5/h)
for(let l of v)for(let x of l)x[1]=5.36+x[1]*f
return v
}
function draw(ctx,t,w,h,live=false){
let v=plan((clip||data).at(-1)),r=max(live?tear:0,E((t-4.53)*2)),d=E((t-3.34)*1.7),u=E((t-4.89)*2.5)
c=ctx;at(w/2,h/2,0,min(w/360,h/450));c.translate(-180,-225);c.lineCap=c.lineJoin='round'
street(t)
if(live&&edit){
b('#502d34',0,0,360,450)
o('#a65b39',180,227,130,125)
b(blue,132,247,96,92,25)
head(180,216,0,true)
for(let j=0;j<12;j++)b(gold,14+j*30,0,4,450)
b(ink,0,276,360,15)
}else if(t<20&&d){
if(u<1){
at(180,579-330*d+330*u,-.045)
b('#552b34aa',-152,-95,312,207,5);b('#edbc70',-156,-100,312,200,4)
p('#c98752','-154 98L0 -26L154 98M-156 -98L0 24L156 -98')
b('#ffdc8c',-155,-96,269,153)
at(-6,-45,.07)
c.strokeStyle=red;c.lineWidth=3;c.strokeRect(-114,-23,228,46)
text('NO ES NADA MALO',0,11,29,red,212);pop()
text(office,0,23,13)
for(let j=-94;j<100;j+=6)b(ink,114,j,2,3)
at(116+126*r,-99+193*r,.65*r)
b(red,0,0,40,198)
text('›',20,109,35,iv);pop()
if(live&&t<=4.5){
b(iv,-133,52,266,93,3)
text('firma de recibido',0,72,12)
b(blue,-111,125,222,1)
if(t==4.5&&!pen)p(blue,'-81 120Q-34 58 -54 113T-18 99Q-51 143 14 104Q-4 125 31 112L86 108',2)
}
pop()
}
if(u){
at(180,565-304*u,-.019)
b('#39182899',-155,-151,320,326,4)
b('#efc780',-160,-156,320,326,4)
for(let j=0;j<900;j++)b('#7a34171a',j*97%318-159,5+159*sin(j*29),2,.9)
c.strokeStyle=ink;c.lineWidth=1;c.strokeRect(-151,-147,302,307)
b(ink,-151,-100,302,2);b(ink,-151,122,302,1)
text(office,0,-118,18)
text('✦    POR CABLE    ✦',0,147,13,red)
let rows=[],row=[],n=0
for(let l of v){
for(let j=0;j<l.length;j+=20){
let a=l.slice(j,j+20)
if(n+a.length>20){rows.push(row);row=[];n=0}
if(row.length)row.push([' ',a[0][1]])
row.push(...a)
n+=a.length+1
}
}
rows.push(row)
let dy=min(38,209/rows.length)
rows.forEach((s,i)=>{
let q=1-E((t-s[0][1]+.11)*8)
if(q==1)return
at(-34*q,-90+dy*(i+.5)-5*q,.019*sin(i*34+1)+.06*q)
c.globalAlpha=1-q
b('#99512e88',-136,-dy*.4,276,dy*.86)
b(iv,-138,-dy*.46,276,dy*.86)
let str=a=>a.map(x=>x[0]).join('')
c.font='bold '+min(21,dy*.64)+'px monospace'
let full=str(s),w=c.measureText(full).width||1
c.scale(min(1,266/w),1);c.direction=G.way(full)
c.textAlign='start';c.fillStyle=ink
c.fillText(str(s.filter(x=>x[1]<=t)),(c.direction=='rtl'?1:-1)*w/2,dy*.18);pop()
})
pop()
}
}
pop()
}
function sound(rate){
let b=new AudioBuffer({sampleRate:rate,length:rate*12,numberOfChannels:1}),x=b.getChannelData(0),r=33
function hit(t,f,l,v,n=.1){
for(let i=0;i<rate*l;i++){
let u=i/rate,p=6.283*f*u
x[round(t*rate)+i]+=v*K(1800*u)*exp(-6*u/l)*(sin(p)+.34*sin(2.47*p)+n*((r=r*16807%2147483647)/1e9-1))
}
}
for(let t of [.21,.38])hit(t,1403,1.2,.16)
for(let t of [2.54,2.82,3.1])hit(t,126,.42,.31,.48)
for(let j=0;j<24;j++)hit(4.53+j*.018,372+j*11,.06,.04,3)
for(let l of plan((clip||data).at(-1)))for(let [,t] of l){
hit(t,783,.055,.12,1.5);hit(t+.02,195,.066,.1)
}
return b
}
window.TELEGRAM={seconds:12,draw,sound}
const ctx=C.getContext('2d'),bill=()=>data.map(b=>b.join(' ')).join('\n\n— respuesta —\n\n')
let pen=''
function show(){
draw(ctx,t,1080,1350,true)
if(t==4.5&&pen&&!edit){
at(0,0,0,3);c.beginPath();c.rect(50,326,260,55);c.clip()
p('#284891',pen,2);pop()
}
}
function btn(s,f){
let b=document.createElement('button')
b.textContent=s;b.onclick=f;A.append(b);return b
}
function play(a,b){
try{
ac??=new AudioContext()
ac.resume().catch(()=>{})
src?.stop();src=ac.createBufferSource()
src.buffer=sound(24000);src.connect(ac.destination);src.start(0,a,b-a)
}catch{}
}
function tick(){
clearTimeout(timer);cancelAnimationFrame(raf)
if(document.hidden||edit)return
if(t==12&&end==12){
if(!calm.matches){draw(ctx,12+(now()-start-12)%7.48,1080,1350,true);timer=setTimeout(tick,92)}
return
}
t=min(end,now()-start)
if(calm.matches)t=end
show()
if(t<end)raf=requestAnimationFrame(tick)
else ui()
}
function go(n){
clearTimeout(timer);hand=null;bad=''
if(!n){src?.stop();t=end=tear=0;show();ui();return}
if(n==12){pen='';if(tear<.12)tear=0}
if(n==23){t=20;play(0,1.7)}
else play(t,n)
end=n;start=now()-t
M.hidden=true;A.replaceChildren()
Y.textContent=n==12?'en camino…':n==3.35?'un timbre de bicicleta. tres golpes en la puerta.':''
tick()
}
function step(){
if(t==12||t==23){I.textContent='';B.hidden=true;return go(0)}
go(!t?3.35:t==3.35?4.23:t==4.23?4.5:12)
}
function ui(){
clearTimeout(timer);cancelAnimationFrame(raf);A.replaceChildren()
M.hidden=false
Y.textContent=bad||(!t?'un telegrama para ti':t==3.35?'toc, toc, toc':t==4.23?'firma con el dedo · no se guarda nada':t==4.5?'tira del extremo rojo':t==23?'ahí va.':data.length==1?bill()+'\n¿alguna respuesta?':bill())
if(t==23)btn('reenviar',()=>G.send(location.origin+'/es/telegram/you/#'+outgoing,{info:I,box:B}))
if(t==12){
Q.textContent=office
data.forEach((w,i)=>{
if(i)Q.append('— respuesta —')
let b=document.createElement('p')
b.dir='auto';b.textContent=w.join(' ');Q.append(b)
})
Q.append('✦   POR CABLE   ✦')
btn('respuesta',()=>write(true));btn('imprimir',()=>window.print())
btn('palabras',()=>G.bigger(bill()))
raf=requestAnimationFrame(tick)
}
btn(!t?'escuchar':t==3.35?'abrir la puerta':t==4.23?'firmar recibo':t==4.5?'abrir de un tirón':'otra vez',step)
}
function point(e){
let r=C.getBoundingClientRect()
return [(e.clientX-r.left)*360/r.width,(e.clientY-r.top)*450/r.height]
}
C.onpointerdown=e=>{
if(edit||hand||!e.isPrimary||e.button||t!=end||t>=12)return
C.setPointerCapture(e.pointerId)
hand=[e.pointerId,...point(e)]
let [,x,y]=hand
if(t==4.5&&x>=50&&x<294&&y>=326&&y<=381)t=end=4.23
if(t==4.23&&(x<50||x>310||y<318||y>390)||t==4.5&&(x<282||y<132||y>363))hand=null
}
C.onpointermove=e=>{
if(hand?.[0]!=e.pointerId)return
let [x,y]=point(e),[,l,h]=hand
if(t==4.23){
if(y<318||y>390)return
c=ctx;at(0,0,0,3);c.beginPath();c.rect(50,326,260,55);c.clip()
p('#284891',l+' '+h+'L'+x+' '+y,2);pop()
pen+=(pen?'M':'')+l+' '+h+'L'+x+' '+y
hand=[e.pointerId,x,y,true]
}
if(t==4.5&&!calm.matches){tear=K(Math.hypot(x-l,y-h)/160);show()}
}
C.onpointerup=e=>{
if(hand?.[0]!=e.pointerId)return
let drawn=hand[3]
hand=null
if(t==4.23){
if(!drawn&&pen)pen+='M'+point(e).join(' ')+'l1 0'
t=end=4.5;show();ui()
}else step()
}
C.onpointercancel=C.onlostpointercapture=e=>{
if(hand?.[0]==e.pointerId){hand=null;if(t==4.23)pen='';tear=0;show()}
}
let lang=navigator.language.split('-')[0],sep=({es:'ALTO',fr:'ALTO',de:'ALTO',pt:'PONTO',zh:'句号',ja:'マル',ar:'قف',ru:'ТЧК',ko:'끝',hi:'विराम'})[lang]||'ALTO'
let custom=false
P.value=sep
P.oninput=()=>custom=true
for(let s of ['elige una frase',...lines])H.add(new Option(s))
H.onchange=()=>{if(H.selectedIndex){W.value=H.value;refresh()}}
let fileBtn,send,draft,timer,outgoing
function refresh(){
file=null;fileBtn.textContent='en video';B.hidden=true;I.textContent=''
let words=[],stop=P.value.trim()||sep
let s=W.value.trim().normalize().toLocaleUpperCase()
if(!custom){
stop=/\p{sc=Arabic}/u.test(s)?'قف':/[ぁ-ヿ]/.test(s)?'マル':/[一-龥]/.test(s)?'句号':/[가-힣]/.test(s)?'끝':/।/.test(s)?'विराम':sep
P.value=stop
}
for(let w of s.split(/([.。।۔]+)|\s+/u).filter(Boolean)){
if(/^[.。।۔]/u.test(w))words.push(stop.toLocaleUpperCase())
else if(Intl.Segmenter&&/[\p{sc=Han}\p{sc=Hiragana}\p{sc=Thai}]/u.test(w)){
for(let x of new Intl.Segmenter(lang,{granularity:'word'}).segment(w)){
if(!x.isWordLike&&words.length)words[words.length-1]+=x.segment
else words.push(x.segment)
}
}else words.push(w)
}
let n=words.length,l=L(words.join(' ')).length
draft=reply?[data.at(-1),words]:[words]
let ok=valid(draft)&&!/\s/.test(stop)
send.disabled=fileBtn.disabled=!ok
let m=!n?'':n>15?'máximo quince palabras':l>110?'110 letras en total':/\s/.test(stop)?'una sola palabra para el punto':!ok?'un poco más corto para el telégrafo':/^VERY (FUNNY|GOOD|HAPPY|WELL)[!. ]*$/.test(s)?'te puedes ahorrar el «muy».':"excelente acústica.|¿y cómo se lo tomó el elevador?|permiso casi siempre concedido.|un lugar de honor.|las sillas me salieron gratis.|¿los dos? magnífico.|te guardé el de siempre.|ojo con el cambio de fecha.|a mí también se me fue.|le daré prioridad.|saludos de mi parte.|tengo el domingo libre.".split('|')[lines.indexOf(W.value)]||''
Y.textContent=n+'/15 palabras · '+l+'/110 · '+n*3+' píos\n'+m
}
function close(){
edit=false;D.hidden=true;document.body.className='';B.hidden=true;I.textContent=''
show();ui()
}
function write(r){
if(reply!==r){W.value='';H.selectedIndex=0;custom=false}
cancelAnimationFrame(raf);clearTimeout(timer);hand=null;edit=true;reply=r
M.hidden=true;D.hidden=false;document.body.className='edit'
A.replaceChildren()
send=btn(r?'responder':'enviar',()=>{
let s=G.write(draft)
if(reply){outgoing=s;close();go(23)}
G.send(location.origin+'/es/telegram/you/#'+s,{info:I,box:B})
})
fileBtn=btn('en video',record)
btn('volver',close);refresh();show()
}
D.oninput=refresh
M.onclick=()=>write(false)
const opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
async function record(){
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);return
}
if(!movie)return I.textContent='prueba con el enlace.'
I.textContent='';B.hidden=true;document.body.inert=true;clip=draft
try{
let r=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>this.textContent=round(p*100)+'%'})
file=new File([r.blob],'telegram.mp4',{type:'video/mp4'});this.textContent='enviar o guardar'
}catch{this.textContent='reintentar'}
finally{clip=null;document.body.inert=false}
}
G.nap(()=>{clearTimeout(timer);hand=null;cancelAnimationFrame(raf);ac?.suspend().catch(()=>{})},()=>{ac?.resume().catch(()=>{});if(t<end||t==12){start=now()-t;tick()}})
onhashchange=()=>location.reload()
show();ui()
})()
