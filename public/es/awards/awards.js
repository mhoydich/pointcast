/* An award for one friend. Somebody writes the category, the name and why, and there are two other nominees, like a swan, or you, last year. Whoever gets it lifts the flap of a cream envelope and it’s them: the hall gets up, and a small gold pigeon under an umbrella goes into their hands, with the reason engraved underneath. Then they can make a speech and send it back, and the orchestra plays them off. The words are in the link and nowhere else: pointcast.xyz/awards/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),S=$('section'),Y=$('#say'),B=$('#go'),F=$('#film'),I=$('#info'),L=$('#link'),G=GIFT,
{sin,cos,abs,max,min,PI,exp}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
split=s=>s.split('|'),
cats=split("mejor amistad de reparto|mérito excepcional al estacionarse|sobrevivir a febrero|nota de voz más larga|mayor progreso con los hot cakes|toda una vida diciendo «llego en cinco minutos»|mejor uso de la vajilla buena|servicios prestados al chat del grupo|mejor excusa original|mantener todo en marcha sin hacer ruido|mejor interpretación de «cualquiera me parece bien»|mejor entrada con algo de comer|hacer la parte difícil de todos modos|mejor rescate de un martes larguísimo"),
list=split("🦢un cisne|🇧🇪bélgica entera|📆tú, el año pasado|🥔una papa muy firme|🚌el último autobús|🧦el otro calcetín|🐕un perro de contabilidad|🧊el último cubo de hielo|🐌un caracol que llegó temprano|📎el comité de clips|🌙la luna, por su puntual asistencia|🐈el gato de arriba|🪑una silla plegable|📦una caja que dice «varios»|🧀lo último que queda del queso|🐝la abeja del turno de noche|🪴el helecho de la oficina|🎂el pedazo de la esquina|🍐una pera en su punto|🦆el pato suplente|☕la segunda taza|🧵un cabo suelto|🍞una rebanada de confianza|🪜el tercer peldaño|🧤un guante izquierdo|🐟un pez llamado lunes|🐦el turno del amanecer|🥄la cuchara favorita|🚲una bici en el pasillo|🐄la vaca junto a la reja|🎈el globo que sigue en el aire|🪟un asiento junto a la ventana|🍋medio limón|📻la radio local|🪨una piedra que guardaste|📚la biblioteca, en silencio|🧁un panqué suplente|🐜una hormiga en su descanso|🧅la última cebolla|🎹el do central|🐢una tortuga de paso|📮el correo del viernes|🍅el primer tomate|🪁una cometa de vacaciones|🕯la vela de emergencia|🍳el desayuno de las cuatro|🦉un búho fuera de servicio|🍊una mandarina fácil de pelar|🫖otra ronda de té|🐇el conejo de la fila g"),
date=new Date,year=date.getFullYear()-(date.getMonth()==0),sample=[year,cats[0],'Juniper','esperaste el autobús conmigo. ni siquiera era el tuyo.',0,1,''],
title=i=>typeof i=='string'?i:G.letters(list[i]).slice(1).join('')
let data=sample,bad='',clip,file,movie,busy
function ok(a){
return Array.isArray(a)&&a.length==7&&Number.isInteger(a[0])&&a[0]>=2000&&a[0]<3000&&a.slice(1).every((s,i)=>typeof s=='string'?(i==5||s.trim())&&G.letters(s).length<=[60,28,120,40,40,120][i]:[3,4].includes(i)&&Number.isInteger(s)&&list[s])&&G.write(a).length<1200
}
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read()
if(!ok(a))throw 0
data=a
}catch{bad="falta parte del enlace. igual hay regalo."}
let c,gold='#ffc461',iv='#fff1cb',ink='#280f23',red='#a71c35',
at=(x,y,r=0,k=1)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(k,k)},pop=()=>c.restore(),
b=(f,x,y,w,h,r=0)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()},
o=(f,x,y,w,h=w,r=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,7);c.fill()},
p=(f,d,l)=>{let q=new Path2D('M'+d)
if(l){c.strokeStyle=f;c.lineWidth=l;c.stroke(q)}else{c.fillStyle=f;c.fill(q)}},
g=(x,y,h,...a)=>{let v=c.createLinearGradient(x,y,x+h,y+(x?0:h));a.forEach((f,i)=>v.addColorStop(i/(a.length-1),f));return v},
metal=r=>g(-r,0,r*2,'#87421b',gold,'#fffac5','#dc8022','#974219','#ffdb6e'),
text=(s,y,n,f=iv,w=312,k=30,reveal=1)=>{
let l=G.fold(s,k)
c.font='bold '+n+'px Georgia,serif';c.textAlign='center';c.fillStyle=f
let z=Math.ceil(reveal*G.letters(s).length)
l.forEach((s,i)=>{let a=G.letters(s);c.direction=G.way(s);c.fillText(a.slice(0,max(0,z)).join(''),0,y+(i-(l.length-1)/2)*n*1.08,w);z-=a.length})
}
function prize(){
let m=metal(51)
b(metal(72),-72,-22,144,25,5);b(ink,-67,-17,134,13,3)
b(metal(54),-54,-31,108,10,3)
for(let j of [-1,1])b(m,j*10-20,-57,7,27)
p(m,'-39 -56L-94 -99L-48 -82Q13 -83 -26 -121L-11 -122Q6 -110 14 -76Q24 -28 -39 -56')
o(m,-24,-120,24);p(gold,'-4 -121L23 -113L-5 -110')
o(ink,-14,-124,5);o(iv,-13,-126,2)
o('#ac541c',-33,-71,35,17,-.31);o(m,-35,-74,33,15,-.31)
for(let i=0;i<3;i++)p(iv,'-57 '+(-70+i*4)+'l25 -9',1)
p(gold,'22 -200V-70q0 18 -14 6',5)
p(metal(96),'-84 -139Q20 -251 126 -139Q89 -154 57 -137Q19 -156 -15 -137Q-53 -155 -84 -139')
p('#864119','-15 -137Q-11 -171 22 -195Q56 -171 57 -137',2)
o(iv,22,-195,5)
at(45,-47)
o(metal(18),0,0,18,15);o(metal(16),-6,-14,14);o(ink,-12,-16,3)
p(gold,'-17 -17L-29 -8H-14');pop()
}
function glove(j,y,x=134){
at(j*x,y);c.scale(-j,1)
p('#51243a','-70 130L-50 7L32 26L70 140')
b(iv,-36,33,69,35,8);o(gold,16,54,5)
let f=g(-42,0,102,'#ae8393','#fffaea','#e2c8bc','#fffdf7')
o(f,0,5,43,45,-.4)
for(let i=0;i<4;i++)b(g(-15,0,83,'#ead6d4','#fffaee','#fffcf3','#d6b9b9'),-10,-39+i*16,79-i*3,20,10)
o('#ab726649',4,-24,42,18,.83);o(f,7,-29,40,16,.83)
for(let i=0;i<3;i++)p('#b4959a99','26 '+(-21+i*16)+'l35 0',1)
pop()
}
function reaction(a,d){return a===0||d===0?'el cisne pide que vuelvan a contar los votos.':'quienes quedaron en segundo y tercer lugar aplauden.'}
function nom(a,t){return a[((t/1.54|0)+G.letters(title(a[2])).length)%3]}
function draw(ctx,t,w,h,live=false){
if(!live&&!(clip||data)[6]){
if(t<4.6)t=max(0,(t-1)*4.6/3.6)
if(t>11.7)t=14+min(1,(t-11.7)*2)
}
let [yr,cat,name,why,a,d,s]=live?data:clip||data,
still=live&&calm.matches,m=still?1:t,
flap=E((t-7)*1.8),up=E((t-7.56)/.93),rise=E((t-8.14)*2),
leave=E((t-10.16)*1.7),land=E((t-10.6)*1.6),turn=E(t-14)
c=ctx;at(0,0);c.scale(w/360,h/450);c.translate(180,0);c.lineCap='round'
b(g(0,0,374,'#170e24','#612334','#210e23'),-180,0,360,450)
if(s){
for(let j=-180;j<180;j+=23)b('#ffdb780e',j,0,3,450)
b('#52222d',-180,244,360,39);b('#c87a49',-180,244,360,9)
o(ink,14,241,146,9)
at(105,241,.03)
o(iv,23,-24,20);o(ink,24,-24,13)
b(iv,-25,-54,53,54,6);o('#985242',1,-53,26,6)
text('té',-16,18,red);pop()
at(-26,241,-.04,.97);prize();text(name+' · '+yr,-6,12,gold,126,40);pop()
if(t>6.2){
let v=still?1:t-6.2
for(let i=0;i<min(15,v*2);i++){
let q=(v-i*.5)%3
at(98+sin(i*77)*46,202-64*q,.4*sin(q+i))
text(i%2?'♫':'♪',0,15+i*1.7,gold);pop()
}
}
text('discurso de agradecimiento',306,16,gold)
text(s,379,18,iv,314,29,still&&t?1:K((t-.4)/min(11.6,.12*G.letters(s).length)))
pop();return
}
for(let j of [-1,1]){
at(0,0);c.scale(j,1)
for(let i=0;i<8;i++){
let x=35+22*i
p(g(x-13,0,32,'#471530','#a32e3d','#48102a'),x+' 0Q'+(x+10)+' 85 211 '+(164+i*28)+'V0')
}
if(rise){
at(165,-8,.38+cos(m*3.4)*.27)
c.globalAlpha=.17*rise;p(iv,'0 0L-100 510H135Z');pop()
}
pop()
}
for(let i=0;i<28;i++){
let x=13*i-175,y=19+27*cos(x*.014)
o('#ffba4321',x,y,9);o(iv,x,y,2+i%2)
}
for(let i=0;i<62;i++){
let k=i%20,x=k*19-181,y=338+(i/20|0)*47+6*sin(i)-rise*(38+9*sin(i*55+m*5)),f=['#431530',ink,'#140e23','#150a20'][i/20|0]
o(f,x,y,11);o(f,x,y+41,21,33)
if(rise)for(let j of [-1,1])p(f,x+' '+(y+25)+'l'+(20*j+9*sin(i+m*8))+' '+(-55*rise),7)
}
if(rise&&!still)for(let j=0;j<99;j++){
let v=t-8.2
at(167*sin(j*87)+14*cos(j+v*5),-120-j%13*17+v*(132+j%65),v*4+j)
b(j%3?gold:iv,0,0,4*sin(v*7+j),10);pop()
}
text('✦   '+yr+(rise?'   ganó':'')+'   ✦',68,17,gold)
if(t<4.6){
let k=nom([a,d,name],t),u=t%1.54/1.54
if(t){
at(0,143,0,still?1:min(1,u*8,(1-u)*9))
for(let i of [60,55,51])o(i==55?ink:metal(58),0,0,i)
for(let i=0;i<22;i++)o(i%2?iv:gold,57*cos(i*.286),57*sin(i*.286),1.6)
let z=still?0:u*6,h=typeof k=='number'?k:2
if(!h)for(let i=0;i<4;i++)o('#407298',0,23+i*4,34-3*i+6*sin(z+i),1)
else o('#732f2355',0,31,24+6*sin(z),4)
at(sin(z)*11,20-abs(sin(z*(1+h%3)))*11,.22*sin(2*z+h))
if(h==1)c.transform(1,0,.22*cos(z),1,0,0)
text(typeof k=='number'?G.letters(list[k])[0]:G.letters(k)[0],0,54,ink,74);pop()
pop()
text(title(k),225,18,iv,311,23)
}else{
text('y el premio a',103,20,gold)
text(cat,169,25,iv,308,23)
}
}else if(t<7.1)text('y el premio es para…',154,25)
if(t<10.76){
at(0,250+leave*310)
b('#b88248',-152,0,304,169,4)
p('#7d4732','-152 0H152L0 114')
function fold(){
at(0,0);c.scale(1,1-2*flap)
p(g(0,0,120,iv,'#d5a161'),'-152 0H152L0 110')
p('#af784b','-132 5L0 99L132 5',1)
at(0,92)
for(let j=0;j<21;j++)o(gold,22*sin(j*.3),22*cos(j*.3),5)
o(metal(22),0,0,23);o('#b16a26',0,0,19);text('✦',10,29);pop();pop()
}
if(flap>.5)fold()
at(0,8-170*up)
b(iv,-145,0,290,164,4)
if(up){
text(cat,32,17,red,262,31)
text(name,114,57,ink,265)
for(let j of [-1,1])b(gold,-132,82+j*76,264,1)
text('✦   ✦   ✦',149,16,red)
}
pop()
p('#f2d59d','-152 0L0 113L152 0V167H-152')
p('#b58053','-152 167L-25 83H25L152 167')
p(iv,'-152 167L-22 85H22L152 167')
if(flap<=.5)fold()
for(let j of [-1,1])glove(j,131)
pop()
}
if(leave){
let y=352-390*(1-land)+19*sin(PI*K((t-11.2)*2))
at(0,0);c.globalAlpha=E((leave-.51)*2.1)
text(name,115,46,iv,326)
text(cat,141,16,gold,320,60)
if(t>11.6&&t<=14)text(reaction(a,d),418,14,iv,120,16)
pop()
at(-8,y-91,-.09*(1-land));c.scale(1,cos(turn*PI));c.translate(0,91)
if(turn<.5){
prize()
text(yr+'',-6,12,gold)
if(t>11.45&&!still){
at(22,-194,m*2,sin(PI*K((t-11.45)*.86)))
p(iv,'-23 0L-3 -3L0 -23L3 -3L23 0L3 3L0 23L-3 3');pop()
}
}
else{
c.scale(1,-1);c.translate(8,180)
b(metal(153),-152,-200,304,210,32);b('#43212a',-143,-192,286,194,27)
text('✦',-164,21,gold)
text(why,-89,17,iv,256,25)
}
pop()
for(let j of [-1,1])glove(j,379+max(0,y-352),113+turn*72)
}
pop()
}
function sound(rate,s=(clip||data)[6],live=false){
let b=new AudioBuffer({sampleRate:rate,length:14*rate,numberOfChannels:1}),x=b.getChannelData(0),r=95,v=0,
noise=()=>(r=r*16807%2147483647)/1073741824-1
function hit(t,d,f,k,m=0){
let p=0
for(let j=0;j<d*rate;j++){
let i=Math.round(t*rate)+j,u=j/rate,a=u/d,n=noise()
v+=.32*(n-v)
p+=6.283*f/rate*(1+.006*sin(32*u))
x[i]+=k*K(u*800)*K((1-a)*12)*(m?K(u*25)*(sin(p)+m*(.49*sin(p*2)+.31*sin(3*p)+.27*sin(5*p))):Math.exp(-6*a)*(.92*n+.68*v+.62*sin(p)+.4*sin(1.5*p)))
}
}
if(s){
for(let i=0;i<24;i++){
let t=6.2+i*.32,n=[0,4,7,9,7,4,2,5,9,12,11,7,5,9,12,14,16,14,11,7,12,7,12,12][i],f=261.63*2**(n/12),a=E(i/18)
hit(t,.32,f,.039+.129*a,.15+a)
hit(t,.3,f/2,.028+.07*a,.2+a)
if(i>5)hit(t+.02,.29,1.006*f,.045*a,.65)
if(i%2==0)hit(t,.34,127,.24*a)
if(i>10)hit(t,.28,392,.046,1)
}
}else{
for(let t of (live?[.1,1.64,3.18,8.26]:[1.08,2.28,3.49,8.26])){
for(let j=0;j<3;j++)hit(t+j*.09,.47,[330,494,659][j],t>8?.115:.041,.5)
}
for(let t=4.35;t<7;t+=.085-(t-4.35)*.017+noise()*.005)hit(t,.19,165+noise()*22,.09+.054*(t-4.35))
hit(7.19,.32,1240,.12);hit(8.21,.92,98,.28)
hit(11.18,.54,102,.36);hit(11.23,.29,724,.16)
for(let j=0;j<340;j++)hit(8.26+noise()**2*5,.098,650+noise()*251,.044)
for(let i=0;i<x.length;i++){
let u=i/rate-8.22
v+=.1*(noise()-v)
if(u>0)x[i]+=(.36*v+.025*sin(1600*u+67*sin(8*u)))*K(u*3)*K(1.4-u*.25)
}
}
return b
}
window.AWARDS={seconds:14,draw,sound}
let ac,t=0,end=0,start,raf,hand,drag=0,speech=data[6],talk,fields
function hush(){G.close(ac);ac=null}
function ui(){
let [y,k,n,w,a,d]=data
let s=bad||(speech?t?n+(t==14?'\n'+speech:' · discurso de agradecimiento'):n+' · '+k:
!t?k:t<4.6?'nominación · '+title(nom([a,d,n],t)):t<7?'y el premio es para…':t<8.18?'levanta la solapa y tira hacia arriba':n+' · '+k+(t==15?'\n'+w:t==14?'\n'+reaction(a,d):''))
if(Y.textContent!=s)Y.textContent=s
B.style.visibility=t<end&&end!=7?'hidden':''
let label=speech?end?'otra vez':'el discurso':!end?'nominaciones':t<7?'saltar':t<14?'abrir':t==14?'dale la vuelta':'dar un discurso'
if(B.textContent!=label)B.textContent=label
$('#again').hidden=!!speech||t<14
$('#big').hidden=t<(speech?14:15)||!!hand
}
function paint(){
cancelAnimationFrame(raf)
if(document.hidden||D.open)return
if(t<end&&!hand){
t=min(end,now()-start)
if(calm.matches&&!speech&&end>7)t=end
}
ui()
draw(C.getContext('2d'),t,864,1080,true)
if(t<end&&!hand)raf=requestAnimationFrame(paint)
}
function run(a,z){
if(z)bad=''
hand=null;hush();end=z;t=a;start=now()-a
if(t<min(z,14))try{
ac=new AudioContext();ac.resume().catch(()=>{})
let v=ac.createBufferSource()
v.buffer=sound(24000,speech,true);v.connect(ac.destination);v.start(0,t,z-t)
start=now()-t
}catch{}
paint()
}
let pending
B.onpointerup=e=>{
if(t==15&&e.pointerType=='touch'&&e.isPrimary&&document.elementFromPoint(e.clientX,e.clientY)==B)
pending=setTimeout(()=>{if(!D.open&&t==15)edit(true)},180)
}
B.onclick=()=>{
clearTimeout(pending)
if(speech)run(0,14)
else if(t<7)end?run(7,7):run(0,7)
else if(t<14)run(t,14)
else if(t==14)run(14,15)
else edit(true)
}
$('#again').onclick=()=>run(0,7)
$('#big').onclick=()=>G.bigger(Y.textContent)
C.onpointerdown=e=>{
if(hand||e.button||!e.isPrimary||t<end)return
hand=e;drag=t;C.setPointerCapture(e.pointerId)
}
C.onpointermove=e=>{
if(hand?.pointerId!=e.pointerId||speech||calm.matches)return
let y=(hand.clientY-e.clientY)*450/C.clientHeight
if(drag==7)t=7+1.1*K(y/172)
if(drag==14)t=14+K(Math.hypot(y,(hand.clientX-e.clientX)*450/C.clientHeight)/161)
paint()
}
C.onpointerup=e=>{
if(hand?.pointerId!=e.pointerId)return
C.onpointermove(e);hand=null
if(drag==14&&!speech)run(t,15)
else if(drag==15||speech&&t)G.bigger(Y.textContent)
else B.click()
}
C.onlostpointercapture=C.onpointercancel=e=>{
if(hand?.pointerId==e.pointerId){hand=null;t=drag;paint()}
}
function fresh(){file=null;F.textContent='en video';I.textContent='';L.hidden=true}
D.oninput=fresh
function edit(reply){
hush();hand=null
if(talk===reply)return D.showModal()
let drafts=edit.drafts??=[]
if(fields)drafts[+talk]=[fields,[...S.childNodes]]
talk=reply;fresh()
let saved=drafts[+reply]
if(saved){fields=saved[0];S.replaceChildren(...saved[1]);return D.showModal()}
S.replaceChildren()
function field(n,s='input'){
let a=document.createElement(s)
a.setAttribute('aria-label',n);a.placeholder=n;a.dir='auto';S.append(a);return a
}
if(reply){
let a=field('tu discurso · 120','textarea'),b=field('discurso breve','button')
b.textContent="quisiera darte las gracias a ti, obviamente."
b.onclick=()=>{a.value=b.textContent;fresh()}
fields=[a]
}else{
let y=field('año','select')
for(let j=year;j<=date.getFullYear();j++)y.add(new Option(j))
let p=field('elige una categoría','select')
for(let x of ['elige una categoría',...cats])p.add(new Option(x))
let k=field('premio a · 60')
p.onchange=()=>{if(p.selectedIndex)k.value=p.value;fresh()}
fields=[y,k,field('quién gana · 28'),field('por qué · 120','textarea')]
let i=Math.floor(Math.random()*50),j=(i+1+Math.floor(Math.random()*49))%50
S.append('otras dos nominaciones · cambia la que quieras')
for(let n of [i,j]){
let a=field('otra nominación · 40 · sugerencia: '+title(n))
a.placeholder=title(n);a.dataset.i=n;fields.push(a)
}
}
D.showModal()
}
function draft(){
let v=fields.map(a=>a.value.trim().replace(/\s+/g,' ')),a
if(talk){
if(!v[0])return void(I.textContent='¿unas palabras?')
a=[...data.slice(0,3),'✦',0,1,v[0]]
}else{
v[0]=+v[0]
for(let i of [4,5])if(!v[i])v[i]=+fields[i].dataset.i
a=[...v,'']
}
if(!talk&&new Set([a[2],a[4],a[5]].map(x=>title(x).normalize().toLowerCase())).size<3)return void(I.textContent='tres nominaciones distintas, por favor.')
if(ok(a))return a
if(G.write(a).length>=1200)return void(I.textContent='un poco más corto para que quepa en el enlace, por favor.')
let i=v.findIndex((s,j)=>typeof s=='string'&&(!s||G.letters(s).length>(talk?120:[0,60,28,120,40,40][j])))
if(i>=0)fields[i].focus()
I.textContent=i<0?'revisa el año':fields[i].placeholder+(i>=4?' · hasta 40 letras':'')
}
G.fit(D)
$('#make').onclick=()=>edit(false)
$('#back').onclick=()=>D.close()
D.oncancel=e=>{if(busy)e.preventDefault()}
D.onclose=()=>run(t,end)
$('#send').onclick=()=>{
let a=draft()
if(a)G.send(location.origin+'/es/awards/you/#'+G.write(a),{info:I,box:L})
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
if(!movie)return I.textContent='no hay video. prueba con el enlace.'
clip=draft()
if(!clip)return
busy=D.inert=true;F.textContent='0%'
try{
let m=await movie({...opt,seconds:14,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=Math.round(100*p)+'%'})
file=new File([m.blob],'awards.mp4',{type:'video/mp4'});F.textContent='enviar o guardar'
}catch{I.textContent='prueba con el enlace.';F.textContent='reintentar'}
finally{busy=D.inert=false;clip=null}
}
G.nap(()=>{if(hand)t=drag;hand=null;hush();cancelAnimationFrame(raf)},()=>{if(!D.open)run(t,end)})
window.onhashchange=()=>location.reload()
paint()
})()
