/* An auction with one lot and one bidder. Somebody puts up a saturday, the window seat, or the last word about the lamp, and whoever gets it raises a paddle, in dumplings or in hugs. The heron in the third row bids against them twice, gives them a very long look, and then it’s going once, going twice, sold. There’s a receipt to print or send back. Nothing here costs anything, and the lot and the names are in the link and nowhere else: pointcast.xyz/auction/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),F=$('form'),[,P,L,T,U,N]=F.elements,Y=$('#say'),A=$('#bid'),J=$('#jump'),H=$('section'),I=$('#name'),R=$('#reply'),V=$('#film'),calm=matchMedia('(prefers-reduced-motion:reduce)'),
{sin,cos,min,max,round,exp,PI}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
split=s=>s.split('|'),
units=split('empanaditas|abrazos|horas de escucharte hablar de la bici|idas y vueltas a la escuela|masajes en las patas del perro'),
lots=split(`un sábado, casi sin usar/hay que recogerlo en persona. junto al lago.|el asiento de la ventana/nubes incluidas. ida y vuelta.|la última palabra sobre la lámpara/la lámpara se queda.|la custodia de la manta buena/fines de semana y todas las series de misterio.|una prórroga de cumpleaños/válida hasta que se acabe el pastel.|una mañana libre/sé dónde están las loncheras.|un paseo bajo la lluvia/yo llevo los calcetines secos.|la esquina crujiente de la lasaña/con sus dos bordes incluidos.|una hora de mucha calma/yo me encargo del timbre.|el primer hot cake/el primero que salga bien. se permiten tres intentos.|una cara de un casete/tú eliges todas las canciones. hasta esa.|un viaje al aeropuerto/sí, hasta a las cuatro.|la taza grande/con la parte rota hacia atrás.|una tarde de tenis malísimo/dos saques. después, los que necesites.|un lugar en la mesa de la cocina/la silla de siempre. la hora de siempre.|elegir la película/no me duermo ni en los créditos.|un cuento más/el largo, el de los ocho barcos.|la última frambuesa/la reviso a diario. sigue en la rama.|un picnic para dos/dentro si hace falta. al aire libre si se puede.|otro turno en los columpios/yo vigilo por si vienen los grandes.`).map(s=>s.split('/'))
let v=[...lots[0],0,'jo'],clip,file,movie,busy,bad='',c
function ok(s,n){return typeof s=='string'&&s.trim()&&G.letters(s).length<=n}
function valid(a){
return Array.isArray(a)&&[4,6].includes(a.length)&&ok(a[0],50)&&ok(a[1],80)&&Number.isInteger(a[2])&&units[a[2]]&&ok(a[3],18)&&(a.length==4||ok(a[4],18)&&Number.isInteger(a[5])&&a[5]>0&&a[5]<=99)&&G.write(a).length<=500
}
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read()
if(location.hash.length>501||!valid(a))throw 0
v=a
}catch{bad="falta parte del enlace. igual hay regalo."}
const ink='#211e30',milk='#fff0c9',gold='#ffbe4c',red='#d8392c',blue='#5c989f',wood='#823933',
b=(f,x,y,w,h,r=0)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()},
o=(f,x,y,r,h=r,a=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,a,0,7);c.fill()},
p=(f,s,n)=>{let q=new Path2D('M'+s);if(n){c.lineWidth=n;c.strokeStyle=f;c.stroke(q)}else{c.fillStyle=f;c.fill(q)}},
at=(x,y,a=0,z=1)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(z,z)},pop=()=>c.restore(),
txt=(s,x,y,n,w,f=ink,font='Jost,system-ui')=>{
c.direction=G.way(''+s);c.fillStyle=f;c.font='bold '+n+'px '+font;c.textAlign='center';c.fillText(s,x,y,w)
}
function lines(s,x,y,n,w,l,f,font){
let r=G.fold(s,l,Math.ceil(G.letters(s).length/l))
r.forEach((s,i)=>txt(s,x,y+n*(i-(r.length-1)/2),n,w,f,font))
}
function chair(x,y){
at(x,y)
p('#57333a','-39 64L-29 -2H29L39 64M-38 27L38 60M38 27L-38 60',3)
b(wood,-36,22,72,9,4);b(ink,-37,-13,74,29,7);b('#b26640',-34,-11,68,23,6);b(gold,-29,-9,58,2)
pop()
}
function hall(a,t,strike,sold,talk){
b('#68243b',-500,-500,1400,1500)
for(let i=0;i<18;i++){
b(i%2?'#84263c':'#a03b41',i*21,0,16,210,8)
o('#561f32',i*21,0,30,19)
}
b('#e0a365',0,191,360,259)
for(let i=-9;i<=9;i++)p('#a85637',180+i*23+' 191l'+i*39+' 250',2)
b(ink,0,191,360,21);b('#b75a39',0,193,360,12);b(gold,0,192,360,3)
for(let x of [29,110,194,295])chair(x,228)
p('#ffdb6324','56 0L-12 197H251L142 0')
for(let i=0;i<75;i++)o('#ffecbb66',i*59%360,(i*73+5*t)%191,i%3*.5)
at(109,112,-.024)
b(ink,-101,-84,208,171,6);b(gold,-102,-88,205,170,5);b(milk,-97,-83,195,160)
txt('LOTE   14    ·    '+a[3],0,-63,14,179,wood)
b(wood,-87,-55,175,1)
lines(a[0],0,-18,19,181,17,ink,'Georgia,serif')
lines(a[1],sold?-28:0,44,14,sold?124:179,24,wood)
if(sold){
at(71,51,-.26,.83+.28*(1-sold))
o(red,0,0,34);o(milk,0,0,30);o(red,0,0,29)
txt('VENDIDO',0,6,18,53,milk);pop()
}
pop()
at(285,97)
o(ink,0,44,53,53);p(milk,'-17 11H17L0 51')
o(ink,1,-34,38,30);o('#ef9960',0,-12,32,39)
p(ink,'-31 -28Q-4 -26 8 -49Q19 -30 36 -24L23 -58H-22')
for(let j of [-1,1]){
o(ink,14*j,-15,13);o(milk,14*j,-15,10);o(ink,14*j-3,-14,4)
o(red,10*j,27,11,7,.43*j)
}
b(ink,-3,-17,6,3);o('#bf552e',-1,-4,7,4)
o(ink,0,10,7,2+6*talk)
for(let j of [-1,1])o(ink,j*10,3,12,4,.2*j)
pop()
b(ink,223,168,129,52);b(wood,229,172,117,45)
b('#4a2332',215,160,143,17);b(gold,215,161,143,3)
p(gold,'245 193H330',1);o(gold,287,193,8)
b(ink,306,153,48,8,4)
at(278,136,-.56+.56*strike+.07*talk)
b('#562132',0,-4,58,8,3);b(ink,43,-18,26,36,4)
b(wood,45,-14,22,27);b(gold,45,-3,22,6);o('#ef9960',0,0,13)
pop()
for(let x of [8,90,187,278,367])chair(x,308)
b('#ffb35838',0,213,360,201)
}
function heron(up,look,blink){
o(ink,63,369,75,55);o(blue,62,362,70,51)
p(ink,'48 344C150 323 -4 287 81 253',30)
p('#acd1bd','48 344C150 323 -4 287 81 253',25)
p(milk,'55 345C156 322 4 290 84 258',12)
at(81,252,.1*look)
p(ink,'14 -14Q-21 -31 -66 4L-18 -4L-54 11L-8 2')
o(milk,0,0,32,23)
p(ink,'-30 -6Q-22 -29 11 -22L-5 -12')
let x=12-3*look
for(let j of [-1,1]){
if(j<0&&!look)continue
let d=j>0?1:look,y=j>0?x:x-18
o(ink,y,-4,d*10,10);o(gold,y,-4,d*8.5,8.5)
o(ink,y+j*(3-3*look)+3*look*blink,-4+2*look*blink,3*d,3)
if(blink&&j<0){o(milk,y,-4,11*d,11*blink);b(ink,y-8,-5,16,2)}
}
let a=23-31*look,z=100-100*look
p('#ed882f',a+' 4L'+z+' '+(20+18*look)+'L'+(a-6)+' 14')
p(gold,a+' 3L'+z+' '+(17+17*look)+'L'+(a+17*look)+' 11')
pop()
at(148,350-54*up+16*look,-.23-.15*up)
b(ink,-35,-43,70,86,3);b('#b5d8be',-32,-40,64,79)
txt('LOTES',0,-23,12,44)
b(ink,-23,-17,46,1);o(wood,0,3,15)
txt('14',0,8,14,26,milk)
for(let j=0;j<3;j++)b(ink,-22,23+j*4,41,1)
pop()
p(blue,'-4 324Q64 388 167 '+(339-45*up+17*look)+'Q122 419 -4 397')
p(ink,'0 334Q66 382 123 '+(360-30*up),2)
}
const cost=(n,a)=>n+' '+(n==1?split('empanadita|abrazo|hora de escucharte hablar de la bici|ida y vuelta a la escuela|masaje en las patas del perro')[a[2]]:units[a[2]]),
film=[[0,-1,0],[1,0,1],[2.04,1,2],[3.18,0,3],[4.09,1,4],[5.3,0,14],[6.28,2,14],[8.24,3,14],[9.2,4,14],[10,5,14],[10.86,6,14]],
caption=(a,j,n)=>j<0?'ofertas en '+units[a[2]]:j==0?cost(n,a)+', tercera fila.':j==1?cost(n,a)+' de la garza. ¿quién da '+(n+1)+'?':['','', '…','a la una.','a las dos.','','¡vendido! '+cost(n,a)+'.'][j],
cue=(q,t)=>q.filter(e=>e[0]<=t).at(-1)
function draw(ctx,t,w,h,q=film,a=clip||v,still=false){
let [s,j,n]=cue(q,t),u=still?9:t-s,
look=j==2||j==3?still?1:j==2?E((u-.1)*2):1-E(u*1.6):0,
blink=still?0:j==2?E((u-1.47)*14)*E((1.71-u)*11):0,
rise=j==0||j==1?still?1:E(u*7)*(1-.82*E((u-.54)*3)):0,
hit=j==6?1-.26*sin(PI*K(u*4)):j==5?E((u-.69)/.17):0,
sticker=j==6?E((u-.08)*6):0,talk=j<2||j==3||j==4?K(1-u)*Math.abs(sin(u*(15+n%9))):0
c=ctx
at(w/2,h/2);let z=min(w/360,h/450)
c.scale(z,z);c.translate(-180,-225);c.lineCap=c.lineJoin='round'
at(0,0)
c.translate(180,209);c.scale(1+1.44*look,1+1.44*look);c.translate(-180+94*look,-209-51*look)
hall(a,still?0:t,hit,sticker,talk)
c.globalAlpha=look*.52;b(ink,-30,-50,500,600);c.globalAlpha=1
heron(j==1?rise:0,look,blink)
chair(218,358);chair(320,358)
at(281,359-87*(j==0?rise:0),.19-.36*(j==0?rise:0))
b(ink,-8,13,16,148,5);o(ink,0,0,45);o(gold,0,0,41);o(ink,0,0,35);o(milk,0,0,33)
txt('03',0,13,38,60)
b('#bd6240',-21,61,44,84,18)
for(let i=0;i<4;i++)b('#efa16a',-14,60+12*i,35,11,6)
pop();pop()
b(ink,0,407,360,43)
lines(caption(a,j,n),180,434,17,334,34,milk)
pop()
}
function sound(rate,q=film,len=13){
let b=new AudioBuffer({sampleRate:rate,length:round(rate*len)}),x=b.getChannelData(0),s=32
function tone(t,d,f,z){
let p=0,l=0,a=[]
if(z==1)for(let m=1;m<15;m++)a[m]=.32/m+.11*exp(-(((f*m-610-90*sin(t*9))/274)**2))+.06*exp(-(((f*m-1500-280*cos(t*12))/273)**2))
for(let i=0;i<d*rate;i++){
let u=i/rate,h=u/d,r=(s=s*16807%2147483647)/1073741824-1
l+=.37*(r-l)
p+=6.283*f/rate*(1+.14*sin(4*h)-.17*h)
let v=0
if(z==1){
for(let m=1;m<15;m++)v+=sin(m*p)*a[m]
v=(v+.069*r)*sin(PI*h)**.65*.38
}else if(z==2)v=(.48*sin(1493*u)+.28*sin(3744*u)+.41*l)*exp(-25*u)+.35*r*exp(-138*u)
else v=.14*(r-l)*sin(PI*h)**3
let j=i+round(t*rate)
if(j<x.length)x[j]+=.79*v*K(u*1000)
}
}
for(let [t,j,n] of q){
if(j==2){tone(t,.36,0,0);continue}
if(j==5)continue
if(j==6){tone(t,.45,0,2);tone(t+.085,.09,0,0)}
let step=j==3||j==4?.19:max(.088,.156-.005*n)
for(let i=0;i<(j==6?1:j>=3?3:j==1?8:6);i++){
let f=132+[16,54,28,6,32,20,4,60][i]+(j==3?24:j==4?-12:0)
tone(t+i*step+(j==6?.16:.02),j==6?.44:step*.96,j==6?115:f,1)
}
}
for(let i=round(.076*rate);i<x.length;i++)x[i]+=.19*x[i-round(.076*rate)]
return b
}
window.AUCTION={seconds:13,draw,sound}
let turns=0,paid=v.length==6,n=v[5]||0,q=[[0,paid?6:-1,n]],start=now()-2,ac,src,raf,muted,pause,j=-2,count=0
function stop(){
cancelAnimationFrame(raf)
if(src)src.stop()
src=null
}
function play(t){
if(muted||!count||t>q.at(-1)[0]+1.6)return
try{
ac??=new AudioContext()
ac.resume().catch(()=>{})
ac.onstatechange=()=>{if(ac?.state=='interrupted')ac.resume().catch(()=>{})}
let s=src=ac.createBufferSource()
s.buffer=sound(22050,q,q.at(-1)[0]+2)
s.connect(ac.destination);s.start(0,t)
}catch{}
}
function receipt(){
let who=paid?v[4]:I.value.trim()
$('article').replaceChildren()
let tag=document.createElement('b')
tag.textContent='VENDIDO'
$('article').append(tag,'lote 14 · recibo\n'+v[0]+'\nto '+(who||'________')+'\npor '+cost(n,v)+'\na pagar a '+v[3]+'\n\n'+v[1])
}
function tick(){
if(pause!=null)return
let t=now()-start,[s,h,x]=cue(q,t)
if(j!=h){
j=h;n=x
let msg=caption(v,j,n)
Y.className=bad?'':'spoken'
Y.textContent=bad||(j==2?'la garza se queda mirándote un buen rato.':msg)
if(j==1)turns++
J.hidden=n>=98
J.textContent='+'+min(10,99-n)
A.textContent=n==99?'99':n?'ofrecer '+(n+1):'alza la paleta · 1'
if(j==6){
A.hidden=J.hidden=true;H.hidden=false
I.hidden=R.hidden=paid
receipt()
let top=scrollY
setTimeout(()=>{if(!document.hidden&&!D.open&&!G.reading()&&scrollY==top&&!H.contains(document.activeElement))H.scrollIntoView({block:'nearest',behavior:calm.matches?'instant':'smooth'})},paid?0:1650)
}
A.setAttribute('aria-disabled',j==0||j>=2)
J.setAttribute('aria-disabled',j>=2||j==0&&turns<2)
if(j==0||j>=2)A.textContent='mi oferta · '+n
}
draw(C.getContext('2d'),t,864,1080,q,v,calm.matches)
if(t<q.at(-1)[0]+1.5)raf=requestAnimationFrame(tick)
}
function bid(d){
if(pause!=null||j>=2||j==0&&(d==1||turns<2)||n==99||now()-start>=q.at(-1)[0]&&q.at(-1)[1]==6)return
stop();bad='';count++
n=min(n+d,99);j=-2
q=[[0,0,n]]
if(turns<2&&n<98)q.push([1.04-turns*.13,1,n+1])
else for(let [i,t] of [.94,2.9,3.86,4.66,5.52].entries())q.push([t,2+i,n])
play(0);start=now();tick()
}
A.onclick=()=>bid(1)
C.onclick=e=>{if(Math.hypot(e.offsetX*360/C.clientWidth-281,e.offsetY*450/C.clientHeight-359)<54)bid(1)}
J.onclick=()=>bid(10)
$('#mute').onclick=e=>{
muted=!muted;e.target.textContent=muted?'sin sonido':'con sonido'
G.loud(!muted)
if(muted)src?.stop()
else play(now()-start)
}
function freeze(){
pause??=now();stop()
}
function wake(){
if(D.open||document.hidden||G.reading()||pause==null)return
start+=now()-pause;pause=null;play(now()-start);tick()
}
G.nap(freeze,wake)
document.addEventListener('close',wake,true)
$('#read').onclick=()=>{freeze();G.bigger([v[0],v[1],'de '+v[3],'ofertas en '+units[v[2]]].join('\n'))}
function fresh(el){
el.querySelector('div').textContent=''
el.querySelector('[readonly]').hidden=true
}
I.oninput=()=>{I.setCustomValidity('');fresh(H);receipt()}
function answer(){
let a=paid?v:[...v,I.value.trim(),n]
if(valid(a))return a
I.setCustomValidity(ok(I.value.trim(),18)?'un nombre más corto para que quepa en el enlace, por favor.':'tu nombre · de 1 a 18 letras')
I.focus();I.reportValidity()
}
$('#print').onclick=()=>{if(answer()){receipt();window.print()}}
function send(a,e){
if(a)G.send(location.origin+'/es/auction/you/#'+G.write(a),{info:e.querySelector('div'),box:e.querySelector('[readonly]')})
}
R.onclick=()=>send(answer(),H)
P.add(new Option('elegir un lote…'))
lots.forEach(a=>P.add(new Option(a[0])))
units.forEach(s=>U.add(new Option(s)))
function edit(){for(let b of [L,T,N])b.setCustomValidity('');fresh(F);file=null;V.textContent='en video'}
P.onchange=()=>{if(P.selectedIndex)[L.value,T.value]=lots[P.selectedIndex-1];P.selectedIndex=0;edit()}
;[L.value,T.value]=lots[0]
F.oninput=edit
$('#make').onclick=()=>{freeze();D.showModal();D.scrollTop=0}
$('#back').onclick=()=>D.close()
D.oncancel=e=>{if(busy)e.preventDefault()}
G.fit(D)
let info=$('form div')
function draft(){
let a=[L.value.trim(),T.value.trim().replace(/\s+/g,' '),U.selectedIndex,N.value.trim()]
for(let [i,b,n] of [[0,L,50],[1,T,80],[3,N,18]])if(!ok(a[i],n)){
b.setCustomValidity('1–'+n+' letras');b.focus();b.reportValidity();return
}
if(valid(a)&&G.write([...a,'a'.repeat(72),99]).length<=500)return a
info.textContent='completa todas las líneas · 50, 80 y 18 letras. que sea breve para que quepa en el enlace.'
}
F.onsubmit=e=>{e.preventDefault();send(draft(),F)}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opt,sound:true})).ok&&m.film).catch(()=>movie=false)
V.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!movie)return info.textContent=movie===false?'prueba con el enlace.':'espera un momento y prueba otra vez.'
clip=draft()
if(!clip)return
busy=F.inert=true
try{
let r=await movie({...opt,seconds:13,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>V.textContent=round(p*100)+'%'})
file=new File([r.blob],'auction.mp4',{type:'video/mp4'});V.textContent='enviar el video'
}catch{info.textContent='prueba con el enlace.';V.textContent='en video'}
finally{clip=null;busy=F.inert=false}
}
window.onhashchange=()=>location.reload()
tick()
document.fonts.ready.then(()=>{cancelAnimationFrame(raf);tick()})
})()
