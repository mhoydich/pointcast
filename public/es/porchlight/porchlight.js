/* A porch light left on for somebody, for when they are a long way from home, or somebody has died, or it has been a bad month. They walk up a path to a small house at the hour it really is where they are, read a card, and can sit on the step for as long as they like. It is on again tomorrow, and the night is a different one. Nothing counts and nothing asks for an answer: pointcast.xyz/porchlight/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),W=$('textarea'),N=$('input'),[H,P]=document.querySelectorAll('select'),M=$('#make'),B=$('#step'),I=$('#status'),R=$('#film'),box=$('#link'),
{sin,cos,min,max,round,PI,exp}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),L=G.letters,calm=matchMedia('(prefers-reduced-motion:reduce)'),
homes=['junto al mar','casa de campo','escalones de una casa en la ciudad','pasillo de un edificio','cabaña'],things=['botas','silla y manta','bicicleta','gato'],
lines=["cuando quieras. no cerré con llave.","la luz está encendida.","no tienes que devolverme la llamada.","hay sopa.","no hace falta que me cuentes nada.","yo también la extraño.","me siento contigo.","hay una llave debajo de la maceta azul."]
let data=[lines[0],'jo',1,3],clip,file,busy,film
function check(a){
if(!Array.isArray(a)||a.length!=4||![0,1].every(i=>typeof a[i]=='string'&&L(a[i]).length<=(i?28:120))||!a[0].trim()||![2,3].every(i=>Number.isInteger(a[i])&&a[i]>=0&&a[i]<7-i))throw 0
return a
}
try{data=check(G.read())}catch{
if(location.hash||location.pathname.includes('/you/'))$('#bad').textContent="falta parte del enlace. igual hay regalo."
}
let night,wet,fog,frost,day,hour
function clock(d){
day=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5
hour=d.getHours()+d.getMinutes()/60+d.getSeconds()/3600
let summer=cos((day-172)*.0172024)
night=E(Math.abs(hour-12.4)-5.9-1.42*summer)
wet=sin(day*42.67)>.56
fog=cos(day*77)>.6
frost=summer<-.45&&!wet
}
clock(new Date)
function scene(c,w,h,t,u,sit,[msg,name,a,j],film=false){
let z=min(w/400,h/510),X=w/2/z,Y=h/2/z,q=film?1:night,light='#ffdf94',gold='#ca8144',dark='#0d1627',deep='#17202d',city=a==2||a==3,sea=!a,
wind=sin(t*.83)+.52*sin(1.7*t),seed=77,r=()=>(seed=seed*16807%2147483647)/2147483647
function b(f,...v){c.fillStyle=f;c.fillRect(...v)}
function o(f,x,y,l,k=l){c.beginPath();c.ellipse(x,y,l,k,0,0,7);c.fillStyle=f;c.fill()}
function p(f,d,k){
let l=new Path2D('M'+d)
if(k){c.lineWidth=k;c.strokeStyle=f;c.stroke(l)}
else{c.fillStyle=f;c.fill(l)}
}
function at(x,y,k=1){c.save();c.translate(x,y);c.scale(k,k)}
function pop(){c.restore()}
function g(y,l,f,m,n){
let v=c.createLinearGradient(0,y,0,l)
v.addColorStop(0,f);v.addColorStop(.68,m);v.addColorStop(1,n);return v
}
function glow(x,y,l,f){
let v=c.createRadialGradient(x,y,0,x,y,l)
v.addColorStop(0,f);v.addColorStop(1,f.slice(0,7)+'00')
b(v,x-l,y-l,l*2,l*2)
}
function lamp(x,y,k){
at(x,y,k)
b(dark,-1,k<1?-18:-300,2,k<1?12:296)
c.globalAlpha=E(q*6)
if(q)glow(0,0,68,'#ffa03599')
c.globalAlpha=1
b(dark,-6,-7,12,16);p(dark,'-9 -7L0 -14L9 -7')
b('#a8aeaf',-4,-6,8,13)
if(q){
c.globalAlpha=E(q*6)
b('#fff8c8',-4,-6,8,13)
glow(0,0,22,'#ffce62')
glow(0,0,8,'#ffffed')
}
pop()
}
function tree(x,y,k,f){
at(x,y,k)
b(f,-2,-76,4,76)
c.transform(1,0,.02*wind,1,0,0)
c.beginPath()
for(let i=0;i<10;i++){
let l=4+i*2,h=-112+i*9
c.moveTo(0,h);c.lineTo(l,h+33);c.lineTo(-l,h+33)
}
c.fillStyle=f;c.fill()
pop()
}
function windowPane(x,y,k,on){
at(x,y,k)
b(dark,-13,-17,26,34)
b(on?g(-16,16,'#b97343',light,'#e5934a'):'#435466',-11,-15,22,30)
b(deep,-1,-16,2,32);b(deep,-12,-3,24,2)
b('#927261',-15,17,30,2)
if(on)glow(0,0,41,'#ffb45344')
pop()
}
c.save();c.translate(w/2,h/2);c.scale(z,z)
b(g(-Y,10,'#577fa6','#acd1d1','#ffe7b7'),-X,-Y,2*X,2*Y)
c.globalAlpha=q
b(g(-Y,15,'#070e24','#203756','#956978'),-X,-Y,2*X,2*Y)
at(0,0);c.rotate((film?t:calm.matches?0:hour*3600)*.000073+day*.0172)
for(let i=0;i<290;i++)o('#fff2c9aa',(r()*2-1)*(X+Y),(r()*2-1)*(X+Y),r()*.95)
pop()
let mx=(sit?57:-96)+32*sin(day),my=-Y*.53+sin(day*.212)*31
if(!wet){
glow(mx,my,71,'#ffe9c744');o('#fff2ce',mx,my,14)
at(mx,my);c.clip()
o('#27364c',22*cos(day*.106),-5,14);pop()
}
c.globalAlpha=1
for(let i=0;i<17;i++)o(wet?'#24334a77':'#fff6dd12',(r()*X*2+t*.7)%(2*X+140)-X-70,-Y*r(),r()*113,2+10*r())
for(let i=0;i<2;i++){
let f=i?'#192a3c':'#34465b'
for(let x=-X;x<X;x+=8){
let y=-31+i*22+11*sin(x*.022+i)+3*r()
b(f,x,y,9,100)
if(city){
let h=r()*93
b(f,x,y-h,12,h+2)
for(let k=8;k<h;k+=11)if(r()<.18)b('#f2af65',x+2,y-k,3,5)
}else if(!sea)tree(x,y+6,.06+r()*.26,f)
}
}
b(g(0,Y,sea?'#405b74':frost?'#9aaab5':'#32434a',deep,dark),-X,8,X*2,Y)
if(sea)for(let i=0;i<110;i++)b('#dbc8ad44',mx+(r()-.5)*61+5*sin(t+i),9+r()*92,3+r()*23,.9)
if(sit){
let rail=t%163-85
if(!sea&&rail>0&&rail<26)for(let i=0;i<16;i++){
let x=rail*28-300-i*9
b(deep,x,-16,9,6);b('#ffc57a',x,-15,4,2)
}
for(let i=0;i<5;i++){
at(63*i-122,sea?-20:3,sea?.32:.68)
b(deep,-38,-39,76,46);p(dark,'-44 -37L-5 -70L43 -37')
windowPane(-14,-19,.49,i==2?t<57:i%2)
windowPane(15,-19,.46,i==3)
pop()
}
}
for(let k of [-1,1])for(let i=0;i<15;i++)tree(k*(110+160*r()),22+r()*55,r()*(city?.52:1.6),dark)
if(wet&&a!=3)for(let i=0;i<250;i++){
let y=(r()*2*Y+t*370)%(2*Y)-Y,x=r()*X*2-X
if(y<(sit?68:Y))b('#e7f5ff49',x,y,.65,8)
}
if(fog)b(g(-160,130,'#bcdcec00','#a9c8d366','#bcdcec00'),-X,-160,X*2,290)
function prop(x,y,k){
at(x,y,k)
o('#070b1788',0,1,21,4)
if(!j){
for(let x of [-7,3]){
at(x,0)
p('#7d4227','-4 0V-21H5V-6Q15 -6 14 0')
b('#eead60',-4,-21,10,2);b(dark,-4,-1,19,2);pop()
}
}else if(j==1){
p(dark,'-12 1L-19 -42H8L12 -13H19V1H15V-10H-9V1')
p('#b58151','-19 -42H8L9 -39H-18M-16 -15H18V-13H-16')
p('#a64327','-17 -39H0L4 -14L-1 -6L-13 -9')
p(light,'-12 -37L-8 -12M-15 -17H2',1)
}else if(j==2){
for(let x of [-16,16]){
o(dark,x,-12,12);o('#92613d',x,-12,10);o(dark,x,-12,9)
}
p(gold,'-16 -12L-6 -26L0 -11H-16M0 -11L10 -26H-6L-8 -30M16 -12L8 -34H16',2)
b(dark,-13,-32,10,3)
}else{
o(deep,1,-9,12,10)
p(deep,'-13 -17L-15 -28L-8 -24H-3L2 -28L1 -15')
o(deep,-6,-18,8)
p(deep,'10 -9Q24 2 7 2H-6',4)
for(let x of [-10,-4])o(light,x,-18,1,1.1-.99*E((cos(t*.87+2)-.955)/.045))
p('#ffbb72','-14 -23L-15 -28L-9 -24M1 -19Q12 -18 13 -9',.7)
}
pop()
}
function moth(x,y,k){
if(!q)return
let s=t*.83,l=sin(s*.37)
at(x+k*(31*sin(s)+18*l),y+k*(10*cos(2*s)+32*l),k)
c.globalAlpha=E(q*6)
o('#ffe5a1',0,0,.92,1.6)
for(let m of [-1,1])o('#ffefc2cc',1.6*m,-.7,1.7,.99+.9*sin(t*27))
pop()
}
if(!sit){
let k=1+4.6*u*u
at(0,4,k)
p(g(22,210,'#937458','#6d5351','#242430'),'-31 28H31L203 700H-304Z')
for(let i=0;i<470;i++){
let y=34+r()*(Y-30)
o(i%2?'#ffcd8a39':'#10172955',(r()-.56)*(.68*y+39),y,r()*y*.016,.6)
}
if(a==3){
b('#4d3840',-X,38,2*X,Y)
b('#31252c',-X,-Y-8,X*2,Y+8)
b('#593e39',-102,-110,204,153)
for(let i of [-1,1]){
at(0,0);c.scale(i,1)
p('#302d36','95 -110L620 -650V430L95 43')
p('#ad815d','95 37L620 390',4)
b(deep,58,-42,27,84);pop()
}
}else{
let f=['#63868c','#85624d','#713f35','','#594032'][a]
b(f,-96,-72,192,110)
for(let i=-71;i<38;i+=a==4?7:5)b('#0d142b55',-96,i,192,a==4?2:1)
if(city){
b(f,-96,-Y-80,192,Y+11)
for(let y=-114;y>-Y-100;y-=79)for(let x of [-60,0,60])windowPane(x,y,1.2,x==60&&y==-114)
b(deep,-102,-79,204,8)
}else{
b(deep,47,-118,12,47)
p(deep,a==4?'-119 12L0 -157L118 12H94V-72H-95V12':'-112 -66L-63 -112H63L112 -66')
p(f,'-59 -62L0 -120L59 -62')
p(dark,'-67 -58L0 -128L67 -58L0 -118')
windowPane(0,-84,.63,false)
}
for(let x of [-61,61])windowPane(x,-10,1.14,x<0)
}
b(dark,-25,-34,50,74)
b('#d89856',-21,-31,42,69)
b(a==1?'#753629':'#214044',-19,-29,38,67)
for(let x of [-15,2])for(let y of [-24,5]){
b('#141a22',x,y,13,26);b('#394247',x+1,y+1,11,23)
}
o(gold,-15,3,1.7)
b('#0d1625',-54,-54,108,13)
p('#263443','-59 -52H59L43 -63H-43')
for(let x of [-49,43]){
b('#3c3030',x,-41,6,82)
b('#bd9168',x+(x<0?4:0),-41,2,82)
}
for(let i=0;i<3;i++){
b(deep,-57-4*i,38+5*i,114+8*i,5)
b('#97715c',-57-4*i,38+5*i,114+8*i,1)
}
if(q){
c.globalAlpha=E(q*6)
glow(0,-20,89,'#ffab4788')
o('#ffbb5422',0,45,56,12)
c.globalAlpha=1
}
lamp(0,-33,.54);moth(0,-28,.49)
prop(34-9*u*u,37,.73)
let v=E((u-.68)/.32)
at(17*(1-v),0,.032+(.95/k-.032)*v)
c.rotate(-.12+.09*v)
b('#16111b55',-155,-97,320,218);b('#ffedcb',-160,-103,320,216)
let y=[]
for(let line of msg.trim().split(/\r?\n/)){
y.push(...G.fold(line,24))
}
if(y.length>7)y=G.fold(msg,24,7)
c.fillStyle='#442920';c.font='italic 22px Georgia';c.textAlign='center'
y.forEach((s,i)=>{c.direction=G.way(s);c.fillText(s,0,(i-(y.length-1)/2)*min(26,146/y.length)-7,287)})
c.font='17px Jost,system-ui';c.direction=G.way(name);c.fillText(name,0,88,268)
pop();pop()
if(a!=3){
for(let i of [-1,1]){
at(i*(72+475*u*u),83+530*u*u)
c.scale(i,1)
for(let x=0;x<X;x+=25)b(dark,x,-48,11,108)
for(let y of [-31,10])b('#2b2730',0,y,X,10)
b(deep,0,-60,17,130);b(gold,1,-60,15,2)
if(i<0){
c.scale(1-E(u*3),1)
for(let x=-128;x<0;x+=20)b(dark,x,-35,8,74)
for(let y of [-29,17])b(deep,-135,y,140,8)
p(deep,'0 -24L-130 20',6)
}
pop()
}
}
}else{
b(g(74,Y,'#503832','#986039','#372327'),-X,74,2*X,Y)
for(let i=74;i<Y;i+=19)b('#231b25',-X,i,2*X,2)
for(let x=-X;x<X;x+=36)if(x< -85||x>90)b(dark,x,15,8,68)
for(let x of [-X,88])b(deep,x,10,X-84,12)
b('#151721',-X,-Y,2*X,Y*.19)
for(let x of [-171,139]){
b('#221c24',x,-Y,32,Y+99);b('#794931',x+3,-Y,4,Y+93)
}
for(let i=0;i<420;i++)b('#f9cb8022',r()*2*X-X,74+r()*Y,r()*41,.74)
let y=-Y*.58
c.globalAlpha=E(q*6)
glow(-98,127,253,'#ffb6468c')
for(let i=1;i<23;i++){
let v=t*.15+i*49
o('#ffe5aa44',-93+78*sin(v),y+64*cos(v*2)+37,.88)
}
c.globalAlpha=1
prop(-103,125,2.2)
lamp(-104,y,2.3);moth(-104,y,1.55)
}
b(g(Y*.28,Y,'#0b0c1800','#0b0c1844','#070e20cc'),-X,Y*.28,2*X,Y*.72)
c.restore()
}
function audio(rate,len,k=0,a=clip||data,ready){
let b=new AudioBuffer({sampleRate:rate,length:rate*len,numberOfChannels:2}),s=39
function* fill(){
for(let j of [0,1]){
let x=b.getChannelData(j),v=0,l=0
for(let i=0;i<x.length;i++){
let t=i/rate,r=(s=s*16807%2147483647)/1073741824-1,h=t-.8,d=h%.86
v+=.085*(r-v);l+=.015*(v-l)
let m=a[2]==3?.32:1,g=sin(2*PI*t/len)
if(k<2)x[i]+=m*(l*(.23+.09*g+.05*sin(3*t))+(wet?.057*v+.014*r:0)+(!a[2]?.13*v*(1+sin(t*.83)):0))
if(!k||k==2)x[i]+=m*.004*sin(t*24570+j+4*sin(27*t))*K(3*sin(t*2.9+sin(t*1.3)))*K(1.6*sin(t*104))*(!k&&(frost||wet||a[2]==3)?0:1)
if(k==3)x[i]=sin(t*PI/len)**2*(.023*sin(706*t+sin(t))+.013*sin(941*t)+.125*l)
if(k==4||!k&&h>=0&&t<7.2){
let u=k?t:d
x[i]+=(.23*v+.033*r)*exp(-8*u)*K(u*43)*(.48+.31*sin(91*u)+.2*sin(277*u))+l*.44*K(u*60)*exp(-13*u)
}
if(a[2]!=3&&(k==5||!k&&t>1.75&&t<2.55)){
let u=k?t:t-1.75
x[i]+=.013*sin(1640*u+30*sin(9*u))*sin(PI*u/.8)**2+.11*v*exp(-19*u)*K(u*90)
}
x[i]*=1.4*K((k==1?90:6)*(len-t))*K(50*t)
if(ready&&i%8192==8191)yield
}
}
}
let it=fill()
function part(){if(it.next().done)ready?.(b);else setTimeout(part,4)}
part()
return b
}
let bank,ac,started,mute=false,bugs
function play(i,loop=false){
if(!ac||mute||!bank?.[i]||ac.state!='running'&&!loop)return
let n=ac.createBufferSource()
n.buffer=bank[i];n.loop=loop;n.connect(ac.destination);n.start()
return n
}
function hush(){
G.close(ac);ac=bugs=null
if(started&&!mute){ear.textContent='reactivar sonido';ear.setAttribute('aria-pressed','false')}
}
function listen(){
if(mute||document.hidden)return
warm()
try{
if(!ac){
ac=new AudioContext()
ac.onstatechange=()=>{if(ac?.state=='interrupted')hush()}
if(bank[1])play(1,true)
}
ac.resume().catch(()=>{})
started=true;ear.textContent='con sonido';ear.setAttribute('aria-pressed','true')
}catch{}
}
function warm(){
if(bank)return
bank=[]
for(let i of [4,5])bank[i]=audio(22050,i==4?.42:.8,i,data)
for(let i of [1,2,3])setTimeout(()=>{
audio(22050,[0,13,17,14][i],i,data,b=>{
bank[i]=b
if(i==1)play(1,true)
})
},i*35)
}
let foot=0,train=0
function sounds(t){
if(ac?.state!='running')return
if(night&&!frost&&!wet&&data[2]!=3){
if(!bugs)bugs=play(2,true)
}else if(bugs){bugs.stop();bugs=null}
let n=Math.floor((t+72)/163)
if(sit&&data[2]&&n>train){train=n;play(3)}
let i=round(x*8)
if(i!=foot){play(4);if(i>=2&&foot<2&&data[2]!=3)play(5);foot=i}
}
window.PORCHLIGHT={seconds:12,draw:(c,t,w,h)=>scene(c,w,h,t,E((t-.4)/7),false,clip||data,true),sound:r=>audio(r,12)}
let x=0,aim=0,sit=false,hand,timer,born=performance.now(),last=born
const ear=$('#ear'),sky=$('#sky'),say=$('#say')
function paint(){
clearTimeout(timer)
if(G.reading()||busy||document.hidden)return
if(aim)$('#bad').hidden=true
let n=performance.now(),t=(n-born)/1000
clock(new Date)
let dt=min(80,n-last);last=n
x+=calm.matches?aim-x:(aim-x)*(1-exp(-dt/236))
if(Math.abs(x-aim)<.002)x=aim
sounds(t)
scene(C.getContext('2d'),C.width,C.height,calm.matches?0:t,x,sit,data)
let label=sit?'leer la tarjeta':x==1?'siéntate en el escalón':'acércate'
if(B.textContent!=label)B.textContent=label
let words=x==1?data[0]+' '+data[1]:(homes[data[2]]+'. '+things[data[3]]+'. '+(night?'la luz de la entrada está encendida.':'la luz se enciende al anochecer.'))
if(sit)words='en el escalón. '+(night?'la luz está encendida. ':'')+things[data[3]]+'.'
if(say.textContent!=words){say.textContent=words;C.setAttribute('aria-label',words+' '+(x==1?'leer la tarjeta en letra grande':label))}
if(sky.hidden!=!!(night||x))sky.hidden=!!(night||x)
if(M.hidden&&(x==1||t>14||!location.hash))M.hidden=false
timer=setTimeout(paint,x!=aim?25:calm.matches?3000:wet?67:110)
}
function size(){
let d=min(devicePixelRatio,2,Math.sqrt(23e5/innerWidth/innerHeight))
C.width=round(C.clientWidth*d);C.height=round(C.clientHeight*d);paint()
}
function walk(step=false){
listen()
if(sit||x==1&&!step)return G.bigger(data[0]+'\n'+data[1])
if(x==1){born=performance.now();train=0;sit=true;C.focus({preventScroll:true})
if(!calm.matches)C.animate({opacity:[.15,1]},950)}
else aim=min(1,aim+.5)
paint()
}
B.onclick=()=>walk(true)
C.onpointerdown=e=>{
if(!e.isPrimary||e.button||hand)return
C.setPointerCapture(e.pointerId)
hand={id:e.pointerId,y:e.clientY,x:aim}
}
C.onpointermove=e=>{
if(hand?.id!=e.pointerId||sit)return
let d=hand.y-e.clientY
if(Math.abs(d)<9&&!hand.m)return
hand.m=true
aim=K(hand.x+(hand.x?d:Math.abs(d))/min(360,innerHeight*.55))
if(calm.matches)aim=round(aim*2)/2
paint()
}
C.onpointerup=e=>{
if(hand?.id!=e.pointerId)return
C.onpointermove(e)
let m=hand.m;hand=null
if(!m)walk()
else{if(aim>.92)aim=1;listen();paint()}
}
C.onpointercancel=C.onlostpointercapture=e=>{if(hand?.id==e.pointerId)hand=null}
C.onclick=e=>{if(!e.detail)walk()}
C.onkeydown=e=>{
if(['Enter',' ','ArrowUp'].includes(e.key)){e.preventDefault();if(!e.repeat)walk()}
}
ear.onclick=()=>{
mute=started&&!ac?false:!mute;G.loud(!mute);ear.textContent=mute?'sin sonido':'con sonido'
if(mute)hush();else listen()
ear.setAttribute('aria-pressed',!mute)
}
for(let [b,list] of [[H,homes],[P,things]])for(let s of list)b.add(new Option(s))
W.value=lines[0]
let line=0
function fresh(){file=null;I.textContent='';box.hidden=true;R.textContent='en video'}
D.oninput=()=>{
fresh()
let a=L(W.value.trim()).length,b=L(N.value.trim()).length
I.textContent=a>120?'tus palabras · '+a+' / 120':b>28?'de · '+b+' / 28':''
}
$('#pick').onclick=()=>{W.value=lines[++line%8];fresh()}
G.fit(D)
M.onclick=()=>{hush();D.showModal()}
$('#back').onclick=()=>D.close()
D.oncancel=e=>{if(busy)e.preventDefault()}
document.addEventListener('close',()=>{if(started)listen();paint()},true)
function draft(){
try{return check([W.value.trim(),N.value.trim(),H.selectedIndex,P.selectedIndex])}
catch{I.textContent='una línea de hasta 120 letras. hasta 28 para tu nombre.'}
}
$('#send').onclick=()=>{
let a=draft()
if(!a)return
let url=location.origin+'/es/porchlight/you/#'+G.write(a)
if(url.length>=900)return I.textContent='un poco más corto para que quepa en el enlace, por favor.'
G.send(url,{info:I,box})
}
const opt={width:1080,height:1350,fps:30,bitrate:4e6}
import('/weightless/movie.js').then(async m=>film=(await m.canFilm({...opt,sound:true})).ok?m.film:false).catch(()=>film=false)
R.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!film)return I.textContent=film===false?'prueba con el enlace':'espera un momento y prueba otra vez'
clip=draft()
if(!clip)return
I.textContent='';box.hidden=true
busy=D.inert=true;R.textContent='0%'
try{
let r=await film({...opt,seconds:12,sound:audio(48000,12),draw:(c,t)=>PORCHLIGHT.draw(c,t,1080,1350),onProgress:p=>R.textContent=round(100*p)+'%'})
file=new File([r.blob],'porchlight.mp4',{type:'video/mp4'});R.textContent='enviar o guardar'
}catch{fresh();I.textContent='prueba con el enlace'}
finally{clip=null;busy=D.inert=false}
}
G.nap(()=>{hand=null;clearTimeout(timer);hush()},gap=>{born+=gap*1000;last=performance.now();size()})
window.onresize=size;window.onhashchange=()=>location.reload()
size()
setTimeout(warm,50)
document.fonts.load('400 17px Jost').then(paint,paint)
})()
