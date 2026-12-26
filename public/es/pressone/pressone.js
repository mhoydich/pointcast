/* A phone menu for one person: hello, you’ve reached sam. For a compliment, press 1. A big old office telephone, a voice that mumbles, real key tones, and hold music with nobody else in the queue. Press zero and wait, and they get the thing that was meant all along. They can leave a rating, and that goes back. It never dials anybody. The phone’s own voice reads it out if they ask for it, and only a voice that lives on the phone: pointcast.xyz/pressone/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),V=$('#voice'),P=$('#ear'),Y=$('#line'),N=$('#note'),B=$('#post'),F=$('#film'),S=$('select'),L=G.letters,
{sin,min,max,round,exp,PI}=Math,K=x=>max(0,min(x,1)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
keys='123456789*0#',sets=[
"recepción|me gusta cómo soy cuando estoy contigo.|para escuchar un cumplido|tienes una letra preciosa y nadie te lo había dicho.|para saber la verdad sobre la lasaña|era congelada. lo sentimos.|para presentar una queja|todo el personal está durmiendo la siesta. tu queja es muy buena.|para que te demos la razón|tienes razón.",
"objetos perdidos|me gustaría verte esta semana.|para preguntar por tu bufanda|sigue aquí. la pusimos en la silla. la silla parece francesa.|para preguntar por tus lentes de sol|se oye que los traes puestos.",
"familia|sé cuánto haces por nosotros. me doy cuenta.|para hablar con mamá|mamá está en la otra línea contándonos que tú estás en esta.|para saber dónde está papá|hemos reducido la búsqueda al cobertizo.",
"reservaciones|te guardé el lugar junto a mí.|para reservar mesa|puede ser a las seis o a las seis y media. es la misma mesa. la nuestra.|para saber qué ponerte|la pijama buena.",
"cuentas|me hiciste más fácil un año difícil.|para consultar tu saldo|nos debes una visita. ya se están acumulando intereses en forma de galletas.|para reclamar un cobro|revisamos la grabación. sí dijiste que la próxima la pagabas tú.",
"soporte técnico|me encanta que me cuentes cómo te fue.|para la contraseña del wifi|está atrás. no, del otro lado de atrás.|para hablar con alguien que sabe|sale de la escuela a las tres.",
"envíos|extraño vivir a cinco minutos de ti.|para localizar tu paquete|está en la mesa de la entrada, debajo de mis llaves. no encuentro mis llaves.|para cambiar de domicilio|te sugerimos la casa de al lado.",
"citas|me alegra que me lo hayas contado. aquí estoy.|para la próxima cita disponible|tengo un hueco dentro de cuatro minutos. cancelé lo del gimnasio.|para cancelar|excelente. ya somos dos."
].map(s=>s.split('|')),sample=['sam',sets[0][1],...sets[0].slice(2)]
let data=sample,clip,reply,file,movie,busy
const valid=a=>Array.isArray(a)&&[4,6,8,10].includes(a.length)&&a.every((s,i)=>typeof s=='string'&&s.trim()&&L(s).length<=(i?i==1?100:i%2?80:36:20))
if(location.hash||location.pathname.includes('/you/'))try{
let a=G.read()
if(valid(a))data=a
else if(Array.isArray(a)&&a.length==2&&typeof a[0]=='string'&&L(a[0]).length<=20&&[1,2,3,4,5].includes(a[1]))reply=a[0]+" te dio "+a[1]+". la línea era «muy importante para nosotros»."
else throw 0
}catch{$('#bad').textContent="falta parte del enlace. igual hay regalo."}
const hi=n=>"hola. has llamado a "+n+'.',option=(a,i)=>a[2*i]+', marca el '+i+'.',survey='por favor, sigue en la línea. del 1 al 5, ¿qué tal la llamada?',invalid="esa opción no existe, pero nos gusta cómo piensas.",
menu=[hi(data[0]),'esta llamada podría quedar en el recuerdo.','escucha con atención. nuestras opciones han cambiado.',...data.slice(2).filter((_,i)=>!(i%2)).map((_,i)=>option(data,i+1)),'para hablar con '+data[0]+', marca el 0.']
function syll(s){
return s.toLowerCase().replace(/[’']/g,'').replace(/\b([a-z]{2,})e\b/g,'$1').match(/[aeiouy]+|\d|[^\x00-\x7f\s]/g)||['a']
}
function audio(r,len,events){
let b=new AudioBuffer({sampleRate:r,length:round(r*len),numberOfChannels:1}),d=b.getChannelData(0),seed=73
function add(t,l,f){
let j=round(t*r)
for(let i=0;i<l*r&&j+i<d.length;i++){
let u=i/r
d[j+i]+=f(u,6.283185*u,(seed=seed*16807%2147483647)/1073741824-1)*K(u*500)*K((l-u)*240)
}
}
for(let [t,s,l,fx] of events){
let k=keys.indexOf(s)
if(fx&&k>=0&&s.length==1)add(t,.16,(u,x)=>.16*(sin(x*[697,770,852,941][k/3|0])+sin(x*[1209,1336,1477][k%3])))
else if(fx&&s=='ring!'){
for(let j of [0,.29])add(t+j,.25,(u,x,n)=>.12*(sin(x*1091)+sin(x*1417)+n*.36)*(.55+.45*sin(127*u)))
add(t+.62,.23,(u,x,n)=>(.45*n+.3*sin(x*148))*exp(-31*u))
}else if(fx&&s=='hold!'){
for(let i=0;i<64;i++){
let a=t+i*.28,z=i%16,j=i>>3,f=196*2**([0,5,2,7,4,9,2,7][j]/12)
add(a,.27,(u,x,n)=>n*(.032+.038*(i%4==2))*exp(-12*u))
if(i%4==0)add(a,.89,(u,x)=>.14*(sin(f*x/2)+.74*sin(f*x)+.5*sin(f*x*1.5))*exp(-3*u))
if(i%4==2)add(a,.45,(u,x)=>.054*(sin(x*f)+sin(x*f*(j%4==2?1.19:1.26))+sin(x*f*1.5))*exp(-6*u))
let m=parseInt(['47-9-7c-9-74-2--','27-9b9-7e-cb-7--','bc-e-7c-g-e9-7-4','579c-e9-7-42-7--'][i>>4][z],18)
if(m>=0)add(a,.49,(u,x,n)=>{
let p=392*2**(m/12)*x+.25*sin(33*u)-.8*exp(-50*u)
return (.12*sin(p)+.025*sin(2*p)+.012*n)*K(27*u)*exp(-3*u)
})
}
}else{
let q=syll(s),h=(l-.08)/q.length
q.forEach((v,i)=>{
let j=v.charCodeAt(0)+i,p=151+18*sin(i*1.6)+j%13+(i==q.length-1?s.endsWith('?')?29:-23:0)
add(t+i*h,h*1.03,(u,x,n)=>{
let y=u/h,z=p*x+.35*sin(y*4)
return sin(y*3.04)**2*(.16*sin(z)+.11*sin(2*z)+.09*sin((3+j%3)*z)+.04*sin((7+j%4)*z)+.03*n)
})
})
}
}
return b
}
let pick,on=false,pressed='',since=0,raf,start=now(),text='',lit=0
function film(){
let a=clip||data
return [[0,'ring!',.86,1],[.89,hi(a[0]),1.5],[2.45,option(a,1),2.15],[4.65,'1',.16,1],[4.95,a[3],3.58],[8.7,a[1],3.25]]
}
function rows(s,n,h){
return G.fold(s,n,h)
}
function draw(c,t,w,h,live=false){
let e=film().filter(a=>a[0]<=t).pop(),still=live&&calm.matches,z=min(w/360,h/(live?400:450)),
up=live?on?still?1:K((now()-pick-.53)*3):0:K((t-.56)*2.7),key=live?pressed:t>=4.65&&t<4.87?'1':'',a=live?now()-since:t-e[0],s=live?text:e[0]?e[1]:'llamada entrante',
dark='#27232a',milk='#fff3d3',red='#bd432e',glow='#bcfd97',putty='#d6c9a8'
function box(f,x,y,w,h,r=0){
c.fillStyle=f;c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);c.fill()
}
function g(y,d,...v){
let r=c.createLinearGradient(0,y,0,y+d)
v.forEach((f,i)=>r.addColorStop(i/(v.length-1),f));return r
}
function txt(f,s,x,y,n,w,font='monospace'){
c.direction=G.way(s);c.font='bold '+n+'px '+font;c.fillStyle=f;c.textAlign='center';c.fillText(s,x,y,w)
}
function shade(n){
c.shadowColor='#170e1aba';c.shadowOffsetY=n*z*.6;c.shadowBlur=n*z
}
c.save();c.translate(w/2,h/2);c.scale(z,z);c.translate(-180,live?-200:-225)
box(g(0,440,'#ac613d','#542f2a'),-500,-500,1400,1400)
for(let i=0;i<280;i++)box('#42142644',180+215*sin(i),i*47%467,130,.8)
shade(9);box('#152529',-14,7,379,377,12);shade(0)
box(g(8,389,'#417065','#234645'),-15,7,376,370,12)
for(let i=0;i<360;i+=6)box('#fcd78a77',i,16,3,1)
c.save();c.translate(304,23);c.rotate(.21)
shade(6);box('#ffdf83',-55,-14,150,109);shade(0)
for(let i=1;i<9;i++)box('#ad67384f',-55,i*11-9,146,1)
c.restore()
c.save();c.translate(336,315);c.rotate(.12)
shade(5);box('#dd8542',-5,-153,10,160);shade(0)
box('#ffd752',-5,-153,4,160);box('#b2bcc0',-5,-157,10,10);box('#ee847a',-5,-165,10,9,2)
c.fillStyle=milk;c.fill(new Path2D('M-5 6H5L0 26'));box(dark,-1,21,2,6)
c.restore()
shade(15);box('#524639',42,39,275,319,22);shade(0)
box('#8b806c',42,33,275,317,18)
box(g(30,313,milk,'#dacfaf','#c3b896'),42,29,275,311,19)
box('#fff6de',56,31,245,2)
for(let i=0;i<3;i++)box('#8e836c',51,62+i*104,74,67,18)
box('#4d483e',57,72,62,225,26)
for(let i=0;i<9;i++)box(dark,137+i*14,43,9,5,3)
box('#908470',128,58,174,53,8);box(dark,130,60,170,48,6)
box(g(64,40,'#11352a','#315737'),134,64,162,40,2)
let l=L(s),u=still?0:max(0,a-.4)*(live?8:max(9,(l.length-38)/max(.4,e[2]-.7)))
if(l.length<=38||still){
let q=rows(s,still?max(19,Math.ceil(l.length/3)):19,still?3:2)
q.forEach((x,j)=>txt(glow,x,215,89+(j-(q.length-1)/2)*(still?12:16),still?11:14,154))
}else{
txt(glow,l.slice(0,19).join(''),215,81,14,154)
let p=19+min(l.length-38,Math.floor(u)%(l.length-19))
txt(glow,l.slice(p,p+19).join(''),215,98,14,154)
}
box('#fff1',134,64,162,11)
let r=!up&&(still||on||t%1.8<.76)
box(dark,272,38,28,13,6)
c.shadowColor='#ff3116';c.shadowBlur=r?14*z:0
box(r?'#ff5329':'#611c1e',275,40,22,8,4);c.shadowBlur=0
box('#756953',128,119,174,191,9)
for(let j=0;j<12;j++){
let x=133+j%3*56,y=123+47*(j/3|0),k=keys[j],d=k==key?6:0
box(dark,x-2,y-1,56,46,6)
box('#968771',x,y+d,52,43-d,6)
box(g(y,40,milk,putty),x,y+d,52,36,6)
box('#fff9',x+5,y+d+1,42,1)
txt(dark,k,x+26,y+d+24,22,36)
txt(red,['','ABC','DEF','GHI','JKL','MNO','PRS','TUV','WXY','','OPER',''][j],x+26,y+d+33,9,44)
}
box(milk,128,315,174,18,2)
txt('#753d31',"este teléfono no marca.",215,328,11,163)
for(let j=0;j<63;j++){
let f=j/62
c.beginPath();c.ellipse(76+f*64-83*sin(PI*f)-up*49*(1-f),317+55*sin(PI*f)+28*f-31*up*(1-f),10,5,PI*f,0,7)
c.strokeStyle='#413a37';c.lineWidth=4;c.stroke();c.strokeStyle=putty;c.lineWidth=2;c.stroke()
}
c.translate(86-53*up,183-33*up);c.rotate(-.09*up)
shade(10+15*up)
box('#736957',-26,-121,52,244,19)
for(let y of [-146,67])box('#766953',-42,y,84,89,24)
shade(0)
box(g(-74,151,'#a5997f',milk,putty,'#968871'),-24,-114,48,227,17)
box('#fff6',-23,-88,3,172)
for(let y of [-151,60]){
box(g(y,88,milk,'#e6dabb','#c7b89a','#9e9179'),-42,y,84,88,25)
box('#fff8',-23,y+4,46,2)
for(let j=0;j<5;j++)box('#89796288',-19,y+34+j*6,38,2,1)
}
c.restore()
if(!live){
c.save();c.translate(w/2,h/2);c.scale(z,z)
box('#14292a',-181,158,362,68)
rows(s,34,3).forEach((x,i)=>txt(milk,x,0,177+i*20,16,342,'Jost,system-ui'))
c.restore()
}
}
window.PRESSONE={seconds:12,draw,sound:r=>audio(r,12,film())}
let ac,music,talk,timer,due,job,mode=0,asked=false,rate,voice,use=false,ss=window.speechSynthesis
function voices(){
voice=ss?.getVoices().find(v=>v.localService&&/^en/i.test(v.lang))
V.hidden=!voice
}
ss?.addEventListener('voiceschanged',voices);voices()
V.onclick=()=>{if(use)ss.cancel();use=!use;V.setAttribute('aria-pressed',use);V.textContent=use?'voz del celular ✓':'voz del teléfono'}
function play(s,l,fx=true){
try{
ac??=new AudioContext()
ac.resume().catch(()=>{})
let b=ac.createBufferSource()
b.buffer=audio(24000,l,[[0,s,l,fx]])
b.connect(ac.destination);b.start();return b
}catch{}
}
function stop(){
job=null;clearTimeout(timer);talk?.stop();music?.stop();talk=music=null
if(use)ss.cancel()
}
function paint(){
clearTimeout(raf)
let t=now()
if(t>lit)pressed=''
draw(C.getContext('2d'),t-start,1080,1200,true)
if(!document.hidden&&!D.open&&(pressed||!calm.matches&&(!on||t-pick<1||L(text).length>38)))raf=setTimeout(paint,pressed||t-pick<1?24:on?90:190)
}
function show(s){
text=Y.textContent=s;since=now();paint()
}
function say(s){
talk?.stop();show(s)
let l=.33+.19*syll(s).length
if(use&&voice){
try{
let v=new SpeechSynthesisUtterance(s)
v.voice=voice
v.onerror=()=>{if(use&&text==s&&!document.hidden&&on)talk=play(s,l,false)}
ss.speak(v)
return l*1.25
}catch{}
}
talk=play(s,l,false)
return l
}
function later(f,n){job=f;due=now()+n;timer=setTimeout(()=>{job=null;f()},1000*n)}
function greet(j=0){
let l=say(menu[j])
if(j+1<menu.length)later(()=>greet(j+1),l+.28)
else if(!asked)later(()=>{asked=true;say('¿sigues ahí? sin prisa.')},l+16)
}
function options(){
P.classList.toggle('up',on)
let nav=$('nav')
nav.replaceChildren()
let labels=mode==2?['1','2','3','4','5']:mode==1?[...menu.slice(3,-1).map((_,j)=>j+1+' · '+data[2*j+2]),'0 · hablar con '+data[0],'✱ repetir']:[]
labels.forEach(s=>{
let b=document.createElement('button');b.textContent=s;b.onclick=()=>press(s[0]=='✱'?'*':s[0]);nav.append(b)
})
for(let [j,b] of [...$('main').querySelectorAll('button')].entries()){
if(!j)continue
let k=keys[j-1]
b.hidden=b.disabled=!on||mode==3&&k!="*"||mode==4
b.setAttribute('aria-label',k=='#'?'numeral':k=='*'?'asterisco, repetir':mode==2?k>0&&k<=5?k+' de cinco':k:k=='0'?'0, hablar con '+data[0]:k+', '+(data[+k*2]||''))
}
}
function hold(){
mode=3;options()
for(let s of ['✱ repetir','que '+data[0]+' conteste']){
let b=document.createElement('button')
b.textContent=s
b.onclick=()=>{if(s[0]=='✱')return press('*');stop();message()}
$('nav').append(b)
}
let l=say('por favor, espera en la línea.')
later(()=>{
music=play('hold!',17.92)
let cues=[[0,'ocupas el lugar 3 en la fila.'],[3,'tu llamada es importante para nosotros.'],[6,'ocupas el lugar 2 en la fila.'],[12,'ocupas el lugar 1 en la fila.'],[15,"no hay nadie más en la fila."],[18,'nunca hubo nadie más en la fila.'],[21.5,data[1]]]
function next(){
let [t,s]=cues.shift()
if(!cues.length)return message()
say(s)
later(next,cues[0][0]-t)
}
next()
},l+.2)
}
function message(){
$('nav').replaceChildren()
show(data[0]+' · en línea')
later(()=>{
let s=data[1],l=say(s)
later(()=>{
N.textContent=s;mode=2;options();say(survey)
},max(6,l+.9,L(s).length*.12))
},.85)
}
function press(k){
if(!on||mode>2&&!(mode==3&&k=='*'))return
stop()
pressed=k;lit=now()+.18;paint();play(k,.2)
later(()=>{
if(k=='*'){N.textContent='';mode=1;options();return greet()}
if(mode==2&&+k>=1&&+k<=5){
B.oninput();rate=+k;mode=4;options();say('gracias. '+rate+' de 5.');B.hidden=false
}else if(k=='0'&&mode==1)hold()
else say(k=='#'?'cocina del personal. '+data[0]+' acaba de entrar corriendo, preguntó sin voz «¿es quien yo creo?» y salió corriendo.':mode==2?survey:data[k*2+1]||invalid)
},.2)
}
for(let [i,k] of [...keys].entries()){
let b=document.createElement('button')
b.style.left=(130+i%3*56)/3.6+'%';b.style.top=(121+47*(i/3|0))/4+'%'
b.onclick=()=>press(k);$('main').append(b)
}
function idle(){
stop();G.close(ac);ac=null;on=false;mode=0;P.textContent='contesta';N.textContent='';B.hidden=true;start=now();options();show('llamada entrante · contesta')
}
P.onclick=()=>{
if(on)return idle()
pick=now();on=true;mode=reply?4:1;P.textContent='colgar';$('#bad').textContent=''
talk=play('ring!',.87);options();show('llamada entrante')
later(()=>reply?say(reply):greet(),.89)
}
window.onkeydown=e=>{
if(D.open||!B.hidden||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return
if(e.key.length==1&&keys.includes(e.key)){e.preventDefault();press(e.key)}
}
const url=a=>location.origin+'/es/pressone/you/#'+G.write(a)
function send(a,p){
let info=p.querySelector('[role=status]'),box=p.querySelector('[readonly]'),s=url(a)
if(s.length>=1200)return info.textContent='un poco más corto para que quepa en el enlace, por favor.'
G.send(s,{info,box})
}
B.oninput=()=>{$('#post div').textContent='';$('#post [readonly]').hidden=true}
$('#post button').onclick=()=>{
let n=$('#post input')
if(!n.value.trim()||L(n.value.trim()).length>20){n.focus();return $('#post div').textContent='tu nombre · hasta 20 letras'}
send([n.value.trim(),rate],B)
}
let inputs=[],I=$('#status'),opt={width:1080,height:1350,fps:30}
for(let a of sets)S.add(new Option(a[0]))
for(let i=0;i<10;i++){
let l=document.createElement('label'),b=document.createElement(i%2?'textarea':'input')
b.dir='auto'
l.textContent=(i?i==1?'lo que de verdad quieres decir':i%2?'respuesta':'opción '+i/2:'tu nombre')+' · '+(i?i==1?100:i%2?80:36:20)
l.append(b);$('section').append(l);inputs.push(b)
}
function fresh(){
file=null;I.textContent='';$('#link').hidden=true;F.textContent='en video'
}
D.oninput=fresh
S.onchange=()=>{
inputs.forEach((b,j)=>b.value=j?sets[S.selectedIndex][j]||'':b.value)
fresh()
}
S.onchange()
function draft(){
let a=inputs.map(x=>x.value.trim().replace(/\s+/g,' '))
for(let j=8;j>=2;j-=2)if(!a[j]&&!a[j+1])a.splice(j,2)
if(valid(a))return a
I.textContent='revisa el nombre, la nota y el largo de cada línea. escribe al menos una opción y su respuesta. para quitar una opción, borra las dos líneas.'
}
$('#send').onclick=()=>{let a=draft();if(a)send(a,D)}
G.fit(D)
$('#make').onclick=()=>{idle();D.showModal();D.scrollTop=0}
$('#back').onclick=()=>D.close()
D.onclose=paint
D.oncancel=e=>{if(busy)e.preventDefault()}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opt,sound:true})).ok?m.film:null).catch(()=>movie=null)
F.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.download=file.name;a.href=URL.createObjectURL(file);a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!movie)return I.textContent=movie===null?'prueba con el enlace':'espera un momento y prueba otra vez'
clip=draft()
if(!clip)return
busy=D.inert=true
try{
let r=await movie({...opt,seconds:12,sound:PRESSONE.sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=round(p*100)+'%'})
file=new File([r.blob],'pressone.mp4',{type:'video/mp4'});F.textContent='enviar o guardar'
}catch{fresh();I.textContent='prueba con el enlace'}
finally{clip=null;busy=D.inert=false}
}
G.nap(()=>{
clearTimeout(timer);clearTimeout(raf)
ac?.suspend().catch(()=>{});if(use)ss.pause()
},g=>{
ac?.resume().catch(()=>{});if(use)ss.resume()
since+=g
if(job)later(job,due+g-now())
paint()
})
window.onhashchange=()=>location.reload()
idle()
})()
