/* Drawing straws in a group chat: a fist, up to ten straws with names on, and one short one. It is settled by one number in the link, the same for everybody, and nobody sees theirs until they pull it. The other half is names in a hat for a gift exchange, where nobody ever gets their own. It runs on trust and says so: pointcast.xyz/straws/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),A=$('nav'),S=$('#say'),I=$('#status'),B=$('#link'),F=$('#film'),[H,J,K]=D.querySelectorAll('select'),Q=$('input'),N=$('textarea'),
{min,max,sin,cos,abs,PI,exp,round}=Math,L=G.letters,now=()=>performance.now()/1000,cl=x=>max(0,min(1,x)),E=x=>cl(x)**2*(3-2*cl(x)),calm=matchMedia('(prefers-reduced-motion:reduce)'),
list=s=>s.split('|'),ideas=list('quién hace el viaje al aeropuerto|quién llama al dueño de la casa|quién empieza|quién le dice a mamá|quién se sienta junto a la ventana|quién trae el pastel|quién maneja|quién pide la cuenta'),
hands=list('lee · mezclilla|ruth · lana|mo · rayas|kit · cuadros'),types=list('papel a rayas|espaguetis crudos|cerillos|pasto largo|lápices|velas de cumpleaños'),
sample=[ideas[0],['jo','bea','marco','sam','min'],0,0,0,373],
ink='#281e29',ivory='#fff0c4',red='#df482f',gold='#ffbb47'
function drawLots(a){
let [q,n,h,j,k,s]=a
if(!Array.isArray(a)||a.length!=6||![h,j,k,s].every(Number.isInteger)||h<0||h>1||!hands[j]||!types[k]||s<1||s>4294967295||!Array.isArray(n)||n.length<2||n.length>10||![q,...n].every((v,i)=>typeof v=='string'&&v.trim()&&L(v).length<=(i?16:40))||new Set(n.map(x=>x.trim().normalize().toLowerCase())).size<n.length)throw 0
function pick(m){
s^=s<<13;s^=s>>>17;s^=s<<5
return (s>>>0)%m
}
let ids=n.map((_,i)=>i),p
do{
p=ids.slice()
for(let i=p.length-1;i;i--){
let j=pick(i+1)
;[p[i],p[j]]=[p[j],p[i]]
}
}while(h&&p.some((x,i)=>x==i))
return {a,q,n,h,j,k,p,ids,short:p[0]}
}
let game,clip,c,ac,raf,busy,file,movie
try{game=drawLots(G.read())}catch{
game=drawLots(sample)
if(location.hash||location.pathname.includes('/you/'))$('#bad').textContent="falta parte del enlace. igual hay regalo."
}
function at(x,y,a=0,s=1){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s)}
function end(){c.restore()}
function b(f,x,y,w,h,r=0){
c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill()
}
function p(f,s,w=0,g=ink){
let a=new Path2D('M'+s)
if(f){c.fillStyle=f;c.fill(a)}
if(w){c.lineWidth=w;c.strokeStyle=g;c.stroke(a)}
}
function text(s,y,z,w=330,f=ink){
c.save();c.shadowColor='transparent'
c.direction=G.way(s);c.textAlign='center';c.fillStyle=f;c.font='600 '+z+'px Jost,system-ui';c.fillText(s,0,y,w);end()
}
function hand(i,u){
let [f,g,n,r]=['e59a66 a54836 f8ba90 4466a1','80402e 45232a b7634a dd4e38','ae6241 71312b dc8a61 29665d','f5bd91 ce7256 fdd1b6 9b3c4c'][i].split(' ').map(x=>'#'+x)
p(g,'-127 50Q-150 124 -49 184L-40 282H126L99 141Q164 105 126 19Z',4)
at(27,169,-.14)
b(ink,-90,-6,186,157,13);b(r,-86,-2,178,149,10)
for(let x=-79;x<88;x+=i==1?6:16){
b('#12092f45',x,1,3,137)
if(i==3)b('#fff6',x,0,5,134)
}
for(let y=10;y<138;y+=19)b(i<2?'#fedfa467':ivory,-85,y,176,i==2?7:2)
end()
for(let j=0;j<4;j++){
at(j*62-94,[22,5,0,12][j],(j-1)*.024)
let h=[92,116,121,98][j]
b(ink,-34,-4,69,h+9,32);b(g,-30,0,61,h,30);b(f,-30,0,56,h-9,27)
b(n,-20,h-47,37,34,13)
p(null,'-17 31q17 -8 33 -2m-22 7l16 -2',2,g)
b('#fff6',-13,h-42,20,4,2)
if(i==1||i==2)for(let k=0;k<6;k++)b(g,9*sin(k*6+j),12+8*cos(k*2),2,2,1)
end()
}
at(116,105,1.13*u)
p(f,'-43 49Q-62 35 -91 35L-151 30C-204 23 -196 -33 -154 -38L-56 -45Q-5 -70 21 -50Q50 -12 4 39',4)
p(g,'-181 4Q-156 24 -92 14L-35 12L-60 36L-151 29Q-175 27 -181 4')
b(n,-176,-30,51,36,14);b('#fff6',-167,-26,27,5,3)
p(null,'-99 -36q-8 19 1 37m6 -29l-1 19M-40 -44q21 19 14 45',3,g)
end()
}
function stick(k,h,name,w,cut=300){
c.beginPath();c.rect(-56,-110,112,110+cut);c.clip()
let f=[ivory,'#ecad3d','#f4cc86','#98c54a',gold,'#ff9ed1'][k],d=[7,4,6,4,8,8][k]
b(ink,-d-2,-2,2*d+4,h+4,3);b(f,-d,0,2*d,h,2)
for(let y=7;y<h-12;y+=21){
if(!k||k==5){at(0,y);p(k?'#ab3068':red,'-7 0l14 7v9l-14 -7');end()}
}
if(k==2){b(ink,-11,7,22,25,10);b(red,-9,8,18,21,9)}
if(k==3)p('#759344','0 121Q-39 87 -18 66')
if(k==4){b(red,-8,4,16,19);b(ink,-8,23,16,5);p(ivory,'-8 '+(h-18)+'h16l-8 18Z');b(ink,-3,h-5,6,6)}
if(k==5){b(ink,-2,h-12,4,12);b(ivory,-7,h-13,14,7)}
b('#fffc',-d+1,4,2,h-9)
at(0,14,-PI/2)
c.scale(1,w/32)
p(ivory,'0 -16H88L80 0L88 16H0Z',2)
b(red,5,-12,4,24)
at(43,0);text(name,6,18,62);end();end()
}
function slip(n,v){
at(0,0,-.04)
let h=52+72*v
b('#180e2399',-119,6-h/2,250,h)
b(ivory,-125,-h/2,250,h)
b('#ba94684a',-125,-h/2,250,h/2)
if(v<.73){
at(0,-26)
c.scale(1,cos(PI*v/.73))
b('#fce2a6',-125,0,250,51)
p('#deb175','-125 0L0 42L125 0')
end()
}else{text(n?'un regalo para':'un nombre en el sombrero',-24,17);text(n||'¿y la tuya?',29,37,232)}
end()
}
function hat(n,x,v){
b(ink,-149,-8,298,171,61);b('#423851',-141,4,282,152,59)
b(red,-145,21,290,40);b(gold,-143,29,286,4)
b(ink,-181,-31,362,70,35);b('#554462',-177,-28,354,57,30);b('#201525',-151,-22,302,39,25)
for(let i=0;i<n;i++){
if(i==x&&v)continue
at((i-(n-1)/2)*min(67,221/n),-29,.29*sin(i*47),.31)
slip('',0);end()
}
p(gold,'0 73L8 96L33 96L12 110L21 135L0 119L-22 135L-13 110L-34 96H-8')
}
function tape(s,y){
at(200,y,-.026)
p('#150f2355','-181 -18H188L182 24H-184')
p('#ffe9ac','-184 -23H185L179 -14L185 0L179 14L184 20H-184L-179 8L-186 -4L-179 -16Z')
text(s,6,21)
end()
}
const gap=n=>min(54,224/(n-1)),X=(i,n)=>(i-(n-1)/2)*gap(n)
function scene(ctx,w,h,d,id,t,all=false,pic=false,out=[],away=0){
let {q,n,h:hatMode,j,k,short,p}=d,m=n.length,z=min(w/400,h/440),hit=id==short,
a=E(t/.56),r=E((t-.65)/.31),v=111-19*a-3*E((t-.55)*10)-(hit?2:8)*r,
lean=E((t-.73)*5)*(1-away),y=pic?326:172+(23*a+114*r)*(1-away)
c=ctx;at(w/2-200*z,h/2-220*z,0,z);c.lineJoin=c.lineCap='round'
b('#27605a',-1200,-800,2800,2200)
for(let i=0;i<900;i++)b(i%2?'#ffc86716':'#051f331e',sin(i*5)*414-150,i*73%780-165,i%96+42,1)
for(let i=-92;i<650;i+=138){b('#16243799',-600,i,1600,4);b('#efc27433',-600,i+4,1600,2)}
c.shadowBlur=9*z;c.shadowOffsetY=9*z;c.shadowColor='#120c1c66'
if(hatMode){
at(200,193+12*a);hat(m,id,t);end()
if(t){at(200+(id<0?0:(id-(m-1)/2)*min(67,221/m))*(1-a),164-74*a,.31*(1-a),.3+.9*a);slip(id<0?'':n[p[id]],E((t-.48)*2.6));end()}
}else{
for(let i of d.ids){
if(out.includes(i)||i==id&&!all)continue
let x=X(i,m),side=Math.sign(i-id)
if(!all&&id>=0)x+=(Math.sign(x)*21-x*.08)*lean
at(200+(all?x*1.32:x),all?113:y,all?0:side*lean*(hit?-.22:.07))
if(!all)c.translate(0,-61)
stick(k,all&&i==short?137:212,n[i],min(37,gap(m)-3),all?300:128)
end()
}
if(id>=0&&!all){
let x=X(id,m),h=hit?137:212
at(200+x*(1-lean)*(1-away),pic?110:v-340*away+sin(t*87)*sin(PI*t)*1.3)
stick(k,h,n[id],min(37,gap(m)-3)+10*lean,pic||away?300:y+57-v)
end()
}
if(!all){
at(200,y)
hand(j,hit||pic?0:lean)
end()
}
}
c.shadowColor='transparent'
if(pic){at(200,24);text(q,0,16,335,ivory);end()}
if(!hatMode&&t==1&&!all&&!pic){
at(91,42-340*away,-.07,.62)
b(ink,-131,-22,262,37,18)
text(n[id]+(hit?" · te toca.":" · a ti no."),5,22,244,ivory);end()
}
tape(pic?n[id]+(hit?' · saqué el corto.':' · el mío es largo.'):q,392)
end()
}
function audio(rate,events){
let b=new AudioBuffer({length:rate*(events[0]?.[0]===0?3:12),sampleRate:rate,numberOfChannels:2})
for(let j of [0,1]){
let a=b.getChannelData(j),s=221+j,l=0
for(let [start,hit,hat] of events){
let p=0
for(let i=0;i<rate*2.9;i++){
let t=i/rate,u=t-1.8,n=(s=s*16807%2147483647)/1073741824-1
l+=.26*(n-l)
p+=2*PI*(732+81*sin(9*t)+17*sin(107*t)+110*t)/rate
let z=sin(PI*cl(t/1.5))**2+.8*sin(PI*cl(u/(hit?.28:.74)))**2
a[round(start*rate)+i]=z*(hat?.29*n*(.6+.4*cos(110*t)):.18*l+.047*sin(p)*sin(22*t)**2)+.23*exp(-28*abs(u-(hit?.31:.71)))*(l+sin(1561*t))
}
}
}
return b
}
function reel(){
let d=clip||game,b=d.h?[]:d.p.slice(1,3).concat(d.short)
return b
}
window.STRAWS={seconds:12,draw(c,t,w,h){
let d=clip||game
if(d.h)return scene(c,w,h,d,-1,cl((t-3)/4))
let b=reel(),i=min(b.length-1,max(0,Math.floor((t-.6)/3.2)))
let u=t-.6-i*3.2
scene(c,w,h,d,b[i],cl(u/2.8),false,false,b.slice(0,i),b[i]==d.short?0:E((u-2.8)/.4))
},sound:r=>audio(r,(clip||game).h?[[3.8,false,true]]:reel().map((x,i)=>[.6+i*3.2,x==(clip||game).short,false]))}
let id=-1,t=0,base,handDown,running=false,all=false
function paint(){
scene(C.getContext('2d'),C.width,C.height,game,id,t,all)
}
function size(){
C.width=C.clientWidth*2;C.height=C.clientHeight*2;paint()
}
function btn(label,fn){
let a=document.createElement('button')
a.dir='auto';a.textContent=label;a.onclick=fn;A.append(a)
return a
}
function ui(focus=true){
let {q,n,h,short,p}=game
A.replaceChildren()
let s=q+' · '
if(all)s+=n[short]+' · el corto'
else if(id<0){
s+=h?'confiamos en ti. toca solo tu nombre. no se mostrarán todos los resultados.':'saca tu palito o toca tu nombre'
n.forEach((x,i)=>btn(x,()=>choose(i)).setAttribute('aria-label',x+' · '+(h?'mi nombre':'mi palito')+' · '+q))
}else if(t==1){
s=n[id]+' · '+(h?'un regalo para '+n[p[id]]:id==short?"te toca. ":"a ti no. ")+(h?'':q)
if(!h){
picture(btn('mi imagen',()=>{}))
btn('abrir la mano',()=>{all=true;paint();ui()})
}else btn('doblar y ocultar',reset)
}else if(h&&!running){
s+=n[id]+'?'
btn("sí, soy yo",pull);btn('volver',reset)
}else s+=n[id]
S.textContent=s
if(id>=0&&!h&&t==1)btn('volver al puño',reset)
$('#make').disabled=running||!!handDown
if(focus)A.firstChild?.focus({preventScroll:true})
}
function reset(){
id=-1;t=0;all=false;ui();paint()
}
function choose(i){
if(running||handDown)return
id=i
if(game.h)ui()
else pull()
}
function step(){
if(document.hidden)return
t=calm.matches?1:cl((now()-base)/2.8)
paint()
if(t<1)raf=requestAnimationFrame(step)
else{running=false;ui()}
}
function pull(){
running=true;base=now()-t*2.8;ui()
if(!calm.matches)try{
ac??=new AudioContext()
ac.resume().catch(()=>{})
let a=ac.createBufferSource()
a.buffer=audio(16000,[[0,!game.h&&id==game.short,game.h]])
a.connect(ac.destination);a.start(0,t*2.8)
}catch{}
step()
}
C.onpointerdown=e=>{
if(id>=0||game.h||!e.isPrimary||e.button)return
let n=game.n.length,r=C.getBoundingClientRect(),z=min(r.width/400,r.height/440)
let i=round((e.clientX-r.left-r.width/2)/z/gap(n)+(n-1)/2)
if(i<0||i>=n||abs(e.clientY-r.top-r.height/2+118*z)>99*z)return
C.setPointerCapture(e.pointerId)
handDown={i:e.pointerId,y:e.clientY,z};id=i;ui(false)
if(!calm.matches)try{
ac??=new AudioContext()
ac.resume().catch(()=>{})
let a=handDown.osc=ac.createOscillator(),g=handDown.g=ac.createGain()
g.gain.value=0;a.connect(g);g.connect(ac.destination);a.start()
}catch{}
}
C.onpointermove=e=>{
if(handDown?.i!=e.pointerId||calm.matches)return
let h=handDown
t=.55*cl((h.y-e.clientY)/h.z/110)**.72
if(h.g){
let v=ac.currentTime
h.osc.frequency.value=550+619*t+21*sin(t*101)
h.g.gain.value=.026;h.g.gain.setTargetAtTime(0,v,.035)
}
paint()
}
C.onpointerup=e=>{
if(e.pointerId!=handDown?.i)return
handDown.osc?.stop();handDown=null;pull()
}
C.onpointercancel=C.onlostpointercapture=e=>{
if(e.pointerId==handDown?.i){handDown.osc?.stop();handDown=null;reset()}
}
async function save(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function picture(button){
let waiting=false
button.onclick=()=>{waiting=true;button.textContent='preparando…'}
let a=document.createElement('canvas'),i=id
a.width=a.height=1000
scene(a.getContext('2d'),1000,1000,game,i,1,false,true,game.ids)
a.toBlob(b=>{
if(!b)return button.textContent='imagen no disponible'
let f=new File([b],'mine.png',{type:'image/png'})
button.onclick=()=>save(f)
if(waiting)button.textContent='enviar o guardar'
})
}
let seed,idea=0,topic
hands.forEach(x=>J.add(new Option(x)))
types.forEach(x=>K.add(new Option(x)))
Q.value=ideas[0]
const names=()=>N.value.split(/[,،，\n]+/).map(s=>s.trim()).filter(Boolean)
function fresh(){
file=null;F.textContent='en video';I.textContent='';B.hidden=true
let h=H.selectedIndex
F.textContent=h?'en video':'en video · se ve el resultado'
let n=names()
let d=drawLots([Q.value.trim()&&L(Q.value.trim()).length<=40?Q.value.trim():'¿para qué?',sample[1],h,J.selectedIndex,K.selectedIndex,seed])
if(n.length>1&&n.length<=10){d.n=n;d.ids=n.map((x,i)=>i)}
scene($('#preview').getContext('2d'),400,440,d,-1,0)
J.hidden=K.hidden=$('#next').hidden=!!h
$('#rule').textContent=h?'confiamos en ti. abre solo tu papelito. no se mostrarán todos los resultados.':'un solo enlace. aquí hay confianza.'
}
H.onchange=()=>{
let s=Q.value
Q.value=topic??'un nombre en el sombrero'
topic=s
fresh()
}
D.oninput=fresh
function read(){
let n=names()
try{
if(new Set(n.map(s=>s.normalize().toLowerCase())).size<n.length)return void(I.textContent='dos nombres iguales · añade una inicial para distinguirlos')
let a=[Q.value.trim(),n,H.selectedIndex,J.selectedIndex,K.selectedIndex,seed]
let d=drawLots(a)
d.url=location.origin+'/es/straws/you/#'+G.write(a)
if(d.url.length<900)return d
I.textContent='un poco más corto para que quepa en el enlace'
}catch{I.textContent='para qué · hasta 40 letras. de 2 a 10 nombres distintos, hasta 16 letras cada uno.'}
}
const roll=()=>Math.floor(Math.random()*4294967295)+1
$('#shuffle').onclick=()=>{
let d=read()
if(!d)return
if(d.h&&d.n.length==2)return I.textContent='solo hay dos nombres · te tocó la otra persona y tú a ella'
for(let i=0;i<32;i++){
let s=roll(),a=drawLots([...d.a.slice(0,5),s])
if(d.h?a.p.join()==d.p.join():a.short==d.short)continue
seed=s;fresh();I.textContent='nuevo sorteo · manda este enlace a todo el grupo';return
}
I.textContent='salió igual · prueba otra vez'
}
G.fit(D)
$('#make').onclick=()=>{
if(running||handDown)return
if(game.h&&id>=0)reset()
seed||=roll()
fresh();D.showModal();D.scrollTop=0
}
$('#next').onclick=()=>{Q.value=ideas[++idea%8];fresh()}
$('#back').onclick=()=>D.close()
D.oncancel=e=>{if(busy)e.preventDefault()}
$('#join').onclick=()=>{
let d=read()
if(d){game=d;D.close();$('#bad').textContent='';reset()}
}
$('#send').onclick=()=>{
let d=read()
if(d)G.send(d.url,{info:I,box:B})
}
const opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
F.onclick=async()=>{
if(file)return save(file)
if(!movie)return I.textContent='prueba con el enlace'
clip=read()
if(!clip)return
busy=D.inert=true;F.textContent='0%'
try{
let r=await movie({...opt,seconds:12,sound:STRAWS.sound(48000),draw:(c,t)=>STRAWS.draw(c,t,1080,1350),onProgress:p=>F.textContent=round(p*100)+'%'})
file=new File([r.blob],'straws.mp4',{type:'video/mp4'});F.textContent='enviar o guardar'
}catch{F.textContent='reintentar'}
finally{clip=null;busy=D.inert=false}
}
G.nap(()=>{
cancelAnimationFrame(raf);G.close(ac);ac=null
if(handDown||game.h&&id>=0){handDown=null;running=false;reset()}
},g=>{if(running){base+=g;step()}else paint()})
window.onresize=size;window.onhashchange=()=>location.reload()
size();ui(false)
document.fonts.load('600 20px Jost').then(paint,paint)
})()
