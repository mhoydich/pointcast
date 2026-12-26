/* Two truths and a lie, on an old lie detector with three pens and a roll of paper. The machine reads out three things somebody wrote about themselves, all three look a bit guilty, they press the one they think is the lie, and it goes over them again. Then it is their turn, and the link keeps score between the two of them. The lines are drawn from the words and give nothing away. The answer is only lightly scrambled in the link, so it runs on trust: pointcast.xyz/truths/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),A=$('nav'),Y=$('#say'),M=$('#make'),F=$('#film'),I=$('#info'),B=$('#link'),N=$('input'),V=$('#voice'),L=G.letters,
{min,max,sin,cos,exp,PI,floor}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),ids=[0,1,2],
sets=[
"fui parte del jurado en un concurso de mermeladas.|sé hacer malabares con papas.|una vez me ganó un pato en una carrera.",
"salí en una caja de cereal.|les pongo nombre a mis bicicletas.|sé decir el abecedario al revés.",
"he viajado en sidecar.|una cabra se comió mi mapa.|una vez me equivoqué de tren y me gustó.",
"me gané una tarta.|tengo una cuchara favorita.|he mandado un plátano por correo.",
"he dormido en un faro.|colecciono lápices de hotel.|sé doblar una sábana con elástico.",
"hice de árbol en una obra de teatro.|sé afinar un piano.|me han dedicado una canción por la radio.",
"tuve un caracol de mascota.|fui a una boda en un zoológico.|un loro se sabe mi nombre.",
"he hecho mi propio queso.|he salido en un desfile.|una vez me atoré en una puerta giratoria."
]
let v=['jo',["dos veces me ha picado una medusa.","a los nueve años salí en un concurso de televisión.","no sé silbar."],['las dos veces en mi cumpleaños.','hasta el perro dejó de intentar enseñarme.'],14,'',0,0,'',0],guess=-1,clip,movie,busy,ac,src,voice,raf,base,t=-1,end=-1,phase=0,again=2
const lie=a=>(a[3]%3+3-floor(a[3]/3)%3)%3,
short=(s,n)=>typeof s=='string'&&L(s).length<=n,
url=a=>location.origin+'/es/truths/you/#'+G.write(a)
try{
let a=G.read(),[n,x,h,k,b,p,q,g,r]=a
if(!Array.isArray(a)||a.length!=9||!short(n,20)||!n.trim()||!Array.isArray(x)||x.length!=3||x.some(s=>!short(s,70)||!s.trim())||!Array.isArray(h)||h.length!=2||h.some(s=>!short(s,90))||![k,p,q,r].every(i=>Number.isSafeInteger(i)&&i>=0)||r>1||!short(b,20)||!short(g,70)||url(a).length>=1200)throw 0
v=a
}catch{if(location.hash||location.pathname.includes('/you'))Y.textContent="falta parte del enlace. igual hay regalo."}
const ink='#211c27',milk='#ffefc4',gold='#f8b85b',red='#b52924',inks=['#166080',red,'#49366c'],stamp=(a,g)=>g==lie(a)?'ME CONOCE':'CAÍSTE',
hash=s=>[...s].reduce((n,x)=>(n*31+x.codePointAt(0))%65521,1)
function text(c,s,x,y,w,n,b=1,f=ink){
let l=G.fold(s,b,3)
c.fillStyle=f;c.font='bold '+n+'px Georgia,serif';c.textAlign='center'
l.forEach((s,i)=>{c.direction=G.way(s);c.fillText(s,x,y+(i-(l.length-1)/2)*n*1.13+n*.32,w)})
}
function row(a,t){
return t<1?-1:t<7?floor((t-1)/2):t<8?-1:t<9.8?ids.filter(i=>i!=lie(a))[floor((t-8)/.9)]:lie(a)
}
function draw(c,t,w,h,live=false){
let a=clip||v,g=clip?-1:guess,still=live&&calm.matches
if(g<0||live&&phase<3)t=min(t,live?7:7.2)
let i=row(a,t),u=still?0:t<0?now():t>=7&&t<8?7:t,z=min(w/360,h/450),mad=t>=9.8,run=mad&&!still?K((t-9.8)/1.1):+mad,
lit=t>=0?E(t*2):0,brass='#bf7d43',green='#194648',
box=(f,x,y,w,h,r=0)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()},
dot=(f,x,y,r,h=r)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,0,0,7);c.fill()},
line=(f,n,s)=>{c.lineWidth=n;c.strokeStyle=f;c.stroke(new Path2D('M'+s))},
grad=(y,h,...l)=>{let b=c.createLinearGradient(0,y,0,y+h);l.forEach((f,i)=>b.addColorStop(i/(l.length-1),f));return b},
say=(s,x,y,w,n,f,b=100)=>text(c,s,x,y,w,n,b,f)
c.save();c.translate(w/2,h/2);c.scale(z,z);c.translate(-180,-225);c.lineCap='round'
box(grad(0,429,'#20182a','#673331','#bb6340','#713425','#41202a'),-500,-500,1400,1500)
for(let j=0;j<510;j++)box(j%49?'#ffbf790e':'#29132588',-180+170*sin(j*4),j%450,j%49?390:820,j%49?.9:3)
dot(ink,65,86,47,11);dot(brass,64,82,40,9);box(gold,60,28,8,54)
let l=c.createRadialGradient(64,56,3,64,56,218)
l.addColorStop(0,'#ffdc74');l.addColorStop(1,'#ff921000')
c.globalAlpha=!still&&t>9.82&&t<9.94?.15:.85
box(l,-120,-50,460,330);c.globalAlpha=1
box(grad(6,48,'#063938','#138774','#65ba89','#075750','#102736'),6,9,123,48,[30,30,6,6])
dot(gold,67,56,62,7);dot(milk,67,56,55,5)
line(gold,1,'110 54V87');dot(brass,110,87,4)
say('DOS VERDADES',240,36,205,27,milk)
say('✦   Y UNA MENTIRA   ✦',240,66,188,20,gold)
box('#130f1ba8',12,107,345,276,24)
box(ink,6,90,346,277,24)
box(grad(95,262,'#71a69a',green,'#0a292f'),9,93,340,260,20)
box(green,13,99,332,250,18)
for(let x of [22,338])for(let y of [110,336]){dot(brass,x,y,5);line(ink,1.5,x-3+' '+(y+2)+'l6 -4')}
box(ink,29,106,234,231,11)
box(grad(110,218,brass,milk,'#ac6037',gold,'#714128'),33,110,224,218,4)
box(grad(108,222,'#9b7049','#fffad9',milk,milk,'#e6cca0','#846044'),40,110,210,219)
for(let y of [113,324]){
box(ink,35,y-5,220,11,5)
box(grad(y-5,10,'#81533a',milk,brass),39,y-5,212,10,5)
}
for(let x of [45,245])for(let y=126;y<321;y+=12)dot('#946349',x,y,1.7)
for(let j=0;j<3;j++){
let y=137+j*38
dot(ink,300,y,14);dot(brass,300,y,10)
for(let x=41+(still||t<1?0:6-u*30%6);x<249;x+=6)box('#93442435',x,y-19,.6,38)
for(let k=-18;k<19;k+=6)box('#93442435',40,y+k,210,.6)
}
box(ink,271,243,58,83,9)
dot(brass,300,270,21);dot('#69172a',300,270,18);dot(lit>.4?'#ff6632':red,300,267,16);dot('#ffdfa8',296,260,6,2)
for(let j of ids)dot(lit>(j+.1)/3?gold:'#634239',282+18*j,305,5)
line(ink,8,'55 353Q-9 431 69 430C155 430 80 363 181 402')
c.save();c.translate(166,402+(live&&D.open?100:0));c.rotate(-.12)
box('#170f1bb3',0,-12,161,40,5);box(milk,36,-20,127,40,5)
box(grad(-13,28,'#83584b','#f3dbac','#76665e','#d99854'),-9,-13,62,27,5)
line(ink,3,'12 0H53');line(milk,2,'10 -8H48')
dot(ink,32,0,8);dot(brass,31,0,5)
say(a[0],106,0,100,19);c.restore()
let hold=t>=7&&t<8,s=hold?a[1][live?again:2]:i<0?'':a[1][i],j=hash(s),f=t<7?(t-1)%2/2:t<9.8?(t-8)%.9/.9:run
function slip(){
say((i+1)+'   /   '+(t<7?'LEYENDO':mad?'MENTIRA':'VERDAD'),145,245,184,12,mad?red:green)
say(s,145,280,198,14,ink,24)
}
if(i>=0)slip()
else if(!live&&g<0&&hold){
box(milk,42,120,206,198)
ids.forEach(j=>say((j+1)+'. '+a[1][j],145,148+53*j,188,12,ink,25))
say('¿CUÁL ES?',145,298,180,16,red)
c.restore();return
}else say(t<0?'APAGADO':t<1?'CALENTANDO':live&&phase==2?'¿CUÁL ES?':'·   ·   ·',145,279,184,19,green)
for(let k of ids){
let y=137+k*38,r=j+71*k,trace=x=>sin(x*(.14+k*.07)+r)*4+sin(x*.44+r)*2+sin(x*(1.8-k*.5)+r)*(2+9*sin(x*(.085-k*.017)+r)**8),
X=216,Y=y+(still?0:sin(12*u+k)*2)
if(i>=0||hold){
let m=still||hold?164:164*K(f)
c.beginPath()
for(let x=0;x<=m;x++)c.lineTo(216-m+x,y+trace(x))
if(mad)for(let x=0;x<=230*run;x++){
X=148+sin(x*.24+k)*(76*sin(x*.067)+20)
Y=174+sin(x*.39+k)*53*sin(x*.12)
c.lineTo(X,Y)
}
else Y=y+trace(floor(m))
c.strokeStyle=inks[k];c.lineWidth=1.4;c.stroke()
}
let lift=hold&&(!live||phase==3)?still?1:E((t-7)*8):0
Y-=10*lift
for(let [d,n,b] of [[5,9,'#130f2344'],[0,8,ink],[0,5,brass],[-1,1,milk]])line(b,n,'300 '+(y+d)+'L'+X+' '+(Y+d))
dot(inks[k],X,Y,6);dot(milk,X-2,Y-2,2);dot(gold,300,y,4)
}
if(mad){
box(milk,41,234,208,78)
slip()
}
if(t>=10.95){
c.translate(166,181);c.rotate(-.14)
let m=still?1:1+2*(1-E((t-10.95)*6))
c.scale(m,m);box(milk,-104,-36,208,72);c.lineWidth=4;c.strokeStyle=red;c.strokeRect(-99,-31,198,62)
say(stamp(a,g),0,0,184,33,red)
}
c.restore()
}
function sound(rate,full=!clip&&guess>=0){
let b=new AudioBuffer({sampleRate:rate,length:rate*12,numberOfChannels:1}),x=b.getChannelData(0),n=7,l=0
for(let i=0;i<x.length;i++){
let t=i/rate,m=t-9.8,s=t-11.1
if(t>=7&&(!full||t<8))continue
l+=.32*((n=n*16807%2147483647)/1073741824-1-l)
x[i]=t<1?(.5*l+.12*sin(606*t))*exp(-14*t)+.042*sin(t*235*t)*sin(PI*t):
m<0?(.07*l+.038*sin(297*t)+.11*l*sin(t*67)**8)*K(10*(t<7?7-t:1)):
s<0?.32*l+.17*(sin(m*4360)+.4*sin(m*6812))*exp(-3*m)+.07*sin(2203*m+24*sin(m*58)):
(.8*l+.43*sin(531*s+4*exp(-62*s)))*exp(-17*s)
}
return b
}
window.TRUTHS={seconds:12,draw,sound}
let tape
setTimeout(()=>tape??=sound(24000,true),40)
const speech=window.speechSynthesis
function hush(){
speech?.cancel();G.close(ac);ac=null
}
V.hidden=!speech
speech?.getVoices()
V.onclick=()=>{
if(!voice&&!speech.getVoices().some(v=>v.localService&&v.lang.startsWith('en')))return V.textContent='voz no disponible'
voice=!voice;V.textContent=voice?'con voz':'sin voz';V.setAttribute('aria-pressed',voice)
if(!voice)speech.cancel()
}
function label(s){
if(Y.textContent==s)return
Y.textContent=s
if(voice&&s&&phase==1&&t>=1){
let u=new SpeechSynthesisUtterance(s)
let local=speech.getVoices().find(v=>v.localService&&v.lang.startsWith('en'))
if(local){u.voice=local;speech.cancel();speech.speak(u)}
}
}
function paint(){
cancelAnimationFrame(raf)
if(document.hidden||D.open||busy)return
if(phase%2){
t=min(end,base+(now()-start)*speed)
if(t>=end)return finish()
let i=row(v,t)
label(i<0?t<1?'calentando':'':(t<7?i+1+'. ':t<9.8?'verdad · ':'mentira · ')+v[1][i])
}
draw(C.getContext('2d'),t,1080,1350,true)
if(phase%2)raf=requestAnimationFrame(paint)
}
function btn(s,f,p=A){
let b=document.createElement('button')
b.textContent=s;b.onclick=f;p.append(b);return b
}
let speed,start
function run(i=-1){
hush();M.disabled=true;A.replaceChildren()
let test=guess<0
if(test)again=i<0?2:i
phase=test?1:3
scrollTo(0,0)
base=test?i<0?0:1+i*2:7
end=test?i<0?7:base+2:12
speed=test?voice?.29:.42:1
try{
ac=new AudioContext();ac.resume().catch(()=>{})
ac.onstatechange=()=>{if(ac?.state=='interrupted')hush()}
src=ac.createBufferSource();src.buffer=tape??=sound(24000,true);src.playbackRate.value=speed
src.connect(ac.destination);src.start(0,base,end-base)
}catch{}
if(test)btn('elegir ahora',()=>{if(phase==1)finish()})
start=now();paint()
}
function finish(){
A.replaceChildren()
phase++;document.body.className=phase==2?'picking':'';hush();t=end=phase==2?7:12;M.disabled=false
let k=lie(v),[name,x,h,,other,p,q]=v
if(phase==2){
label('toca una frase para repetir la prueba')
ids.forEach(i=>{
let d=document.createElement('div');A.append(d)
btn((i+1)+' · '+x[i],()=>run(i),d)
btn('elijo esta',()=>{guess=i;run()},d).setAttribute('aria-label','marcar como mentira · '+x[i])
})
}else{
M.textContent='me toca'
label(stamp(v,guess)+' · mentira '+(k+1)+' · '+name+' '+p+' / '+(other||'tú')+' '+(q+(guess==k)))
ids.forEach(i=>{
let d=document.createElement('p')
d.textContent=(k==i?'mentira':'true')+' · '+x[i]
if(i!=k&&h[i-(i>k)])d.append(document.createElement('br'),h[i-(i>k)])
A.append(d)
})
let note=document.createElement('p')
note.textContent='elegiste “'+x[guess]+'”'
A.prepend(note)
btn('responder con mis tres',edit)
btn('arrancar',tear)
btn('en video',film)
}
paint()
}
async function keep(f){
let files=[f]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(f);a.download=f.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function tear(){
let b=document.createElement('canvas'),c=b.getContext('2d'),k=lie(v)
b.setAttribute('aria-hidden',true);b.width=1080;b.height=1440;c.scale(3,3);c.fillStyle=milk;c.fillRect(0,0,360,480)
text(c,v[0],180,28,310,23,20)
ids.forEach(i=>{
let y=53+i*120
c.fillStyle=inks[i]
let r=hash(v[1][i])
for(let x=17;x<343;x++)c.fillRect(x,y+sin(x*.7)*4*sin(x*.07+r)**6,1,1.5)
text(c,(i==k?'MENTIRA':'VERDAD')+' · '+v[1][i],180,y+37,318,17,29)
if(i!=k)text(c,v[2][i-(i>k)],180,y+89,320,14,37,inks[i])
})
text(c,stamp(v,guess),180,445,319,35,20,red)
for(let x=0;x<360;x+=8)c.clearRect(x,0,4,3)
this.replaceWith(b);b.style.height='auto'
b.scrollIntoView({block:'center'})
if(!calm.matches)b.animate({transform:['translateY(-60px) rotate(-5deg)','none']},420)
b.toBlob(x=>{if(x)btn('guardar tira',()=>keep(new File([x],'truths.png',{type:x.type})))})
}
let draft,j=0,fields=ids.map(i=>{
let p=document.createElement('div')
$('section').append(p)
p.innerHTML='<textarea dir="auto" required="" aria-label="frase '+(i+1)+'" placeholder="frase '+(i+1)+' · hasta 70 letras"></textarea><label><input type="radio" name="lie" aria-label="frase '+(i+1)+' es la mentira" required=""> esta es la mentira</label><textarea dir="auto" aria-label="historia '+(i+1)+'" placeholder="la historia · opcional · 90 letras"></textarea>'
return p.querySelectorAll('textarea,input')
})
function fresh(){
draft=F.file=null;I.textContent='';B.hidden=true;F.textContent='en video'
fields.forEach(([,b,h])=>h.hidden=b.checked)
}
$('form').oninput=fresh
$('#pick').onclick=()=>{
if((fields.some(([s,b,h])=>h.value)||!sets.includes(fields.map(([s])=>s.value).join('|'))&&fields.some(([s])=>s.value))&&!confirm('¿reemplazar tus frases e historias?'))return
let x=sets[j++%8].split('|')
fields.forEach(([s,b,h],i)=>{s.value=x[i];b.checked=false;h.value=''})
fresh()
}
function read(){
if(!$('form').reportValidity())return
if(draft)return draft
let n=N.value.trim(),x=[],h=[],k,r=floor(Math.random()*1e6)
if(!n||!short(n,20))return I.textContent='un nombre de hasta 20 letras',null
let a=ids.slice()
while(a.length){
let [s,b,m]=fields[a.splice(floor(Math.random()*a.length),1)[0]],l=s.value.trim(),y=m.value.trim()
if(!l||!short(l,70)||!b.checked&&!short(y,90)){
let e=!l||!short(l,70)?s:m
e.focus();e.setCustomValidity(e==s?'de 1 a 70 letras':'hasta 90 letras');e.reportValidity();e.setCustomValidity('');return
}
if(b.checked)k=x.length
else h.push(y)
x.push(l)
}
let ok=guess==lie(v),d=[n,x,h,r*3+(r+k)%3,...(phase==4?[v[0],v[6]+ok,v[5],v[1][guess],+ok]:['',0,0,'',0])]
if(new Set(x).size<3)return I.textContent='tres frases distintas, por favor',null
if(JSON.stringify(d).length>1800||url(d).length>=1200)return I.textContent='un poco más corto para que quepa en el enlace, por favor',null
return draft=d
}
function edit(){
hush();fresh();D.showModal();D.scrollTop=0
if(!calm.matches)N.animate({transform:['translateY(40px) rotate(-6deg)','none']},390)
draw(C.getContext('2d'),t,1080,1350,true)
N.focus()
}
N.value=v[4]
G.fit(D)
M.onclick=edit
$('#back').onclick=()=>D.close()
D.onclose=paint
D.oncancel=e=>{if(busy)e.preventDefault()}
$('form').onsubmit=e=>{
e.preventDefault()
let d=read()
if(d)G.send(url(d),{info:I,box:B})
}
const opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m}).catch(()=>{})
F.onclick=film
async function film(){
if(this.file)return keep(this.file)
if(!movie){this.textContent='aquí no hay video';return}
if(this==F&&!(clip=read()))return
busy=$('form').inert=A.inert=M.disabled=true
this.textContent='0%'
try{
let r=await movie.film({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>this.textContent=Math.round(100*p)+'%'})
this.file=new File([r.blob],'truths.mp4',{type:'video/mp4'})
this.textContent='enviar el video'
}catch{this.textContent='reintentar'}
finally{clip=null;busy=$('form').inert=A.inert=M.disabled=false;paint()}
}
if(!Y.textContent)label(v[7]?v[0]+' eligió “'+v[7]+'” · '+(v[8]?'acertó':'falló')+'\n'+v[0]+' '+v[5]+' / '+v[4]+' '+v[6]:'tres frases de '+v[0])
btn('encender',()=>run())
C.onclick=()=>{if(!phase)run();else if(phase==4&&!busy)edit()}
G.nap(()=>{cancelAnimationFrame(raf);hush()},g=>{start+=g;paint()})
onhashchange=()=>location.reload()
paint()
})()
