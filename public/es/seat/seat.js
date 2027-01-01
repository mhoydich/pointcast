/* A seat somebody saved. There’s a coat on it, and everybody in the world wants to sit there: a cellist, a man with two ice creams, a very hopeful bear. A hand comes down on the coat every time. Then the right person taps it, the coat goes, and they’re both looking at whatever it was. They can budge up and save one for somebody else, six in a row at the most. The names and the whisper are in the link and nowhere else: pointcast.xyz/seat/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,L=G.letters,C=$('canvas'),M=$('#make'),Y=$('#say'),D=$('section'),A=$('nav'),I=$('footer'),B=$('#link'),[P,H,U,V,W]=D.children,calm=matchMedia('(prefers-reduced-motion:reduce)'),
{sin,cos,min,max,exp,PI,round}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
ink='#1b182c',red='#cc393b',iv='#fff1c7',gold='#ffbc44',teal='#187b79',skin='#ef9364',
split=s=>s.split('|'),places=split('el cine|el autobús nocturno|la obra de la escuela|el almuerzo del primer día|el puerto|el avión|la boda|las gradas bajo la lluvia'),
things=split('alguien con un chelo|un hombre con dos helados|un oso con flores|un pez dorado|un pastel|una pila de libros|un aro salvavidas|un paraguas'),
coats=[gold,'#49b9ac','#f37179','#7693e7'],seat=[red,teal,'#885073','#a56038','#b35b35','#35558e','#97395b',teal]
let data=[0,0,['sam','jo'],'nos guardé lugar al final de la fila por si te quieres ir antes.'],bad='',c,clip,movie,file
function valid(v){
let ok=(s,n)=>typeof s=='string'&&s.trim()&&L(s).length<=n
return Array.isArray(v)&&v.length==4&&v.slice(0,2).every((n,i)=>Number.isInteger(n)&&n>=0&&n<(i?4:8))&&Array.isArray(v[2])&&v[2].length>=2&&v[2].length<=6&&v[2].every(s=>ok(s,16))&&ok(v[3],100)&&G.write(v).length<=700
}
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read()
if(location.hash.length>701||!valid(a))throw 0
data=a
}catch{bad="falta parte del enlace. igual hay regalo."}
function at(x,y,r=0,z=1){c.save();c.translate(x,y);c.rotate(r);c.scale(z,z)}
function pop(){c.restore()}
function b(f,x,y,w,h,r=0){c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function o(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,7);c.fill()}
function p(f,s,n){
let a=new Path2D('M'+s)
if(n){c.strokeStyle=f;c.lineWidth=n;c.stroke(a)}else{c.fillStyle=f;c.fill(a)}
}
function text(s,x,y,n,f=iv,w=325,font='bold '){
c.fillStyle=f;c.direction=G.way(s);c.font=font+n+'px '+(font=='italic '?'Georgia,serif':'Jost,system-ui');c.textAlign='center';c.fillText(s,x,y,w)
}
function grad(...a){
let g=c.createLinearGradient(0,0,0,360)
a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g
}
function face(i,t){
let bear=i==2,f=bear?'#b36536':[skin,'#985036','#efae79'][i%3]
if(bear)for(let j of [-1,1]){o(f,23*j,-24,14);o('#653142',23*j,-24,7)}
else{
if(!i)o(ink,24,-29,18)
o(ink,5,-4,32,35)
}
o(f,0,0,30,31)
if(bear){o(iv,-5,10,18,13);o(ink,-7,5,7,5)}
else{o(ink,7,-24,27,10,.38);o(f,26,3,8);o(f,-20,7,12,6)}
for(let j of [-19,4]){
o(ink,j,-1+3*t,3.3,4)
o(iv,j-1,-2+3*t,1)
o(ink,j,-11+4*t,6,1.6,j<0?-.35:.35)
}
p(ink,'-12 14q5 5 11 0',2)
}
function prop(i,t){
if(i==0){
for(let j of [-1,1])o('#a6492f',0,j*37,j>0?40:31,43)
b('#ab5027',-19,-48,38,95)
b(ink,-6,-128,12,157,5)
for(let j of [-3,0,3])b(gold,j,-120,1,177)
p(ink,'-14 11q-7 -15 -9 8M15 6q7 15 10 -6',3)
o('#ad5831',0,-128,11);o(gold,0,-128,5)
}else if(i==1)for(let j of [-1,1]){
at(j*19,0,j*.25)
p(gold,'0 36L-20 -28H20')
o(iv,0,-33,21);o(j>0?'#ff8480':teal,0,-53,18);o(red,2,-71,6);pop()
}else if(i==2){
p(iv,'0 48L-37 -35H39')
for(let j=0;j<12;j++){let x=30*sin(j*7),y=-37+21*cos(j*11);o(j%2?red:gold,x,y,12);o(iv,x,y,4)}
}else if(i==3){
o('#8ee4e6',0,-10,39);b(iv,-30,-48,60,6,3)
o('#fa5431',0,-8+4*sin(t*6),17,10);p(red,'10 -9L27 -22V1');o(ink,-9,-9,2)
}else if(i==4){
for(let j=0;j<3;j++){let w=44-10*j;b(iv,-w,-25*j,2*w,26,5);b('#fc7a69',-w,14-25*j,2*w,6)}
o(red,0,-56,8)
}else if(i==5)for(let j=0;j<7;j++){
b([red,ink,teal][j%3],-36+j%3*3,14-14*j,73,14,3);b(iv,-29,17-14*j,60,7)
}else if(i==6)for(let j=0;j<8;j++){
c.beginPath();c.arc(0,0,33,j*PI/4,(j+1)*PI/4);c.lineWidth=19;c.strokeStyle=j%2?red:iv;c.lineCap='butt';c.stroke()
}else{
p(ink,'0 -90V27q0 23 16 7',5)
p(gold,'-54 -50Q0 -115 54 -50Q30 -58 0 -47Q-22 -57 -54 -50')
}
}
function visitor(i,x,t,u){
at(x,386,.055*sin(15*t)*(1-u),.87)
let f=[teal,red,'#444270'][i%3]
for(let j of [-1,1]){
let x=j*(18+(1-u)*19*sin(t*17))
p(ink,j*16+' -103L'+x+' -9',25);b(iv,x-25,-15,40,16,8)
}
b(f,-40,-187,80,102,22)
p(iv,'-21 -186H23L0 -130')
p(i==2?red:ink,'-8 -181H7L3 -170L9 -149L0 -140L-8 -149L-3 -170')
at(-8,-213,-.21+.32*u);face(i,u);pop()
at(-30,-155,-.2-.62*u)
p(f,'0 0H-46',21)
o(skin,-53,0,12);p(skin,'-55 -5H-87',9)
pop()
p(f,'32 -157L59 -115L44 -85',20)
at(40,-113,.07*sin(6*t),.96)
prop(i,t);pop()
o(skin,44,-92,12)
pop()
}
function hand(x,y,r,h,g){
at(x,y,r)
b('#272c52',-279,-29,233,58,11)
for(let i=-242;i<-64;i+=13)b('#505580',i,-29,3,58)
b(iv,-78,-29,26,58,5);o(gold,-66,14,5)
b('#913d32',-49,-23,17,45,3)
o(gold,-41,0,18);o(ink,-41,0,14);p(iv,'-48 -3L-41 0V-10',2)
p(skin,'-33 -17Q-10 -27 17 -24L27 16Q12 31 -33 16Z')
for(let i=0;i<4;i++){
let l=[37,44,39,28][i]*(1-.56*g),d=1-E(5*h-i*.63)
at(13,i*13-19,(i-1.4)*(.09+.12*h)-.28*d)
for(let n of [16,13]){
p(n==16?'#a54a39':skin,'0 0H'+l*.55+'l'+l*.45+' '+(5*d+6*g),n)
}
p('#c05e46',l*.52+' -3l-1 5',1)
o('#ffd19a',l-2,5*d+6*g,5,3)
if(i==2)b(gold,6,-7,5,14,1)
pop()
}
at(-10,11,.44+.53*(1-g))
p('#ba5544','0 0L22 5L39 0',19);p(skin,'0 0L22 5L39 0',16)
o('#ffd8ad',37,-2,6,4);pop();pop()
}
function row(n,f,t,sit){
for(let j=0;j<(sit?n.length:6);j++){
let x=sit?180+58*(j-(n.length-1)/2):35+58*j,q=E((t-j*.52)*2),name=n[j],you=j==n.length-1
at(x,98)
b(f,-27,-24,54,56,12)
if(j<n.length?(!you||sit):q){
at(0,-19-79*(j<n.length?0:1-q),0,.6)
b([gold,teal,iv][j%3],-36,15,72,61,20)
if(sit){o(skin,0,2,32,19);o(ink,0,-3,30,32);if(j%2)o(ink,12,-26,15)}
else face(j+3,1)
pop()
}
b(ink,-28,14,56,23,5)
text(name||'·',0,29,12,you?gold:iv,51);pop()
}
}
function wait(v,t,j,u,a){
let [l,k,n]=v,f=seat[l],enter=E(u*3.6)*(1-E((u-.77)*4))*(1-E(a*3)),speed=min(j,7),h=E((u-.46+.025*speed)*(7+speed))*(1-E((u-.86)*8)),lift=E((a-.36)*1.55)
b(grad('#241a32',f,'#452336'),0,0,360,450);b(ink,0,401,360,50)
row(n,f,t,false)
b(ink,0,0,360,44)
text(places[l].toUpperCase(),180,29,17,gold)
for(let i=0;i<18;i++)o(iv,10+i*20,45,2)
if(l==7)for(let i=0;i<105;i++)b('#c6eeff77',i*71%360,50+(i*83+t*990)%325,1,12)
at(120,336)
o('#130f22aa',0,43,112,14)
for(let j of [-65,65])b(ink,j-6,0,13,47)
b(ink,-79,-166,158,174,28)
b(f,-73,-160,146,152,23)
b('#ffce8944',-66,-154,132,8,5)
b(ink,-85,-35,170,66,16)
b(f,-79,-30,158,52,14)
b('#ffd17f55',-75,4,150,3)
for(let j of [-1,1])b(ink,j*87-11,-63,22,74,8)
let g=E(a*4),m=max(g,h)
if(lift){
c.globalAlpha=lift*(1-E(a-1))
for(let i=0;i<16;i++)o('#ffdb8055',0,-16,i*5,i*2)
for(let i of [-32,0,32])p(iv,i+' -41q-12 -10 0 -20t0 -20',2)
c.globalAlpha=1
}
at(-306*lift,-151+6*m-74*sin(PI*lift),-.49*lift)
b('#1c152957',-55,3,120,198,23)
let w=coats[k]
p(w,'-43 4Q0 -18 46 6L79 138L54 145L38 75L56 190Q4 204 -56 188L-38 75L-53 144L-78 136Z')
p('#37243b55','-35 0L-46 38L-31 42L-39 55L0 87L38 51L29 43L43 36L34 0')
p(iv,'-28 0L0 55L31 0')
p(ink,'0 82V190M-44 137l28 5M43 137l-28 5',2)
for(let j=0;j<4;j++)o(ink,7,93+j*24,4)
at(14,36,.09);b(iv,-51,-12,102,24,2);text(n.at(-1),0,6,16,ink,94);pop()
pop();pop()
visitor((l+j)%8,470-198*enter,t,E((u-.2)*6)*(1-E((u-.68)*6)))
let approach=max(g,E((u-.29+.024*speed)*(5+speed)))
let reach=approach*(1-E((u-.86)*7)*(1-g))
hand(-124+231*reach-306*lift+83*sin(.49*lift),208+66*m-74*sin(PI*lift)-(j?9*(1-g)*sin(PI*K((u-.63)*11)):0)-24*sin(PI*reach),-.2+.29*m-.49*lift,m,g)
if(!a)text(u>.51-.025*speed?['perdón. es para alguien.','¿los dos para mí? ni así.','qué lindas flores. pero lo prometí.','perdón. la pecera cuenta.','ni por un pastel.','los siete van a tener que ir de pie.','tú salvas vidas. yo, lugares.','el paraguas se puede quedar.'][(l+j)%8]:'¿está ocupado este lugar?',180,430,20,iv,332,'italic ')
}
function view(v,t){
let [l,k,n,s]=v,w=E(t),x=sin(3*t)
b(grad(l==5||l==4?'#f79467':'#312a54',l==7?teal:'#e6a056',ink),0,0,360,450)
if(!l||l==2){
b(ink,0,0,360,450)
b(l?'#5ab6ae':'#273465',23,35,314,211,6)
if(!l){
for(let j=0;j<78;j++)o(iv,29+j*71%300,42+j*41%193,.5+j%3*.6)
o(iv,235,114,52);o('#dda979',246,109,10);o('#dda979',216,136,6)
at(43+t*40,191-t*25,-.45)
p(red,'-14 -9L-35 -21L-30 18L-12 9')
p(iv,'-19 -14Q16 -22 32 0Q17 18 -19 14')
o(teal,4,0,10);pop()
}else{
b('#563244',0,216,360,38)
at(180,207)
for(let j of [-15,15])b(iv,j-8,-22,21,27,7)
b('#865232',-22,-78,44,76)
for(let j=-2;j<=2;j++)o('#24634e',j*20,-89+11*j*j,33)
at(0,-84,0,.83);face(4,1);pop()
at(43,-42,1.1+.55*sin(10*t))
p('#774128','0 0V-57',15);o(skin,0,-62,12)
for(let j=-1;j<=1;j++)p(skin,j*6+' -62l'+j*6+' -17',5)
pop();pop()
}
for(let j of [-1,1])for(let i=0;i<9;i++)b(i%2?red:'#942439',166+j*(23*i+144*w),0,28,248,10)
}else if(l==1){
for(let j=0;j<14;j++){
let y=60+j*53%91
at(60*j-t*t*13%480,y);b(ink,0,0,56,202)
for(let i=0;i<8;i++)b(i%3?gold:teal,6+i%2*24,8+(i>>1)*31,15,21)
pop()
}
b(ink,0,0,360,37);b(gold,60,0,9,260)
for(let j of [110,180,250]){b(ink,j,27,7,42);o(iv,j,72,16);o(ink,j,72,10)}
}else if(l==4||l==5){
o(iv,253,88,51)
for(let j=0;j<44;j++)o('#fff7d568',j*73%350,151+j*73%97,45,11)
if(l==4){
b(teal,0,140,360,130)
for(let j=0;j<44;j++)b('#ffdf8b99',j*43%360+x*4,145+j*17%117,26,2)
at(134+7*t,183+3*x,.05*x)
p(ink,'-61 0H61L39 22H-37')
p(iv,'-48 -6H-1V-103M6 -80V-6H49');pop()
}else{
p(iv,'0 164L316 105L360 115L0 240')
p(red,'276 112L317 53L321 111')
c.strokeStyle=ink;c.lineWidth=47;c.beginPath();c.roundRect(14,0,332,302,75);c.stroke()
}
}else if(l==3){
b('#953b32',0,64,360,235)
b(gold,22,79,316,160,24)
o('#d59348',179,150,125,76);o(iv,179,144,125,76)
for(let j of [-1,1]){
at(180+j*(21+9*w),137);c.scale(j,1)
p('#a64a26','-13 -42V55H67')
p('#57834d','-13 -51V46H70')
p('#f1a644','-13 -58V33H69')
p('#ffe3a3','-7 -41V28H58')
o(red,83,-18,15);o(teal,84,-31,7,4)
pop()
}
}else if(l==6){
at(180,151);o(iv,0,-30,102);o('#af5149',0,-30,84)
for(let j of [-1,1]){
at(j*30,-14,-j*.17)
b(j>0?iv:ink,-25,13,51,103,20);face(j+5,1);pop()
}
pop()
for(let j=0;j<62;j++)b(j%2?gold:iv,j*97%359,(j*83+t*66)%279,4,7)
}else{
b('#34966c',0,145,360,145)
p(iv,'0 242L360 242M176 146V250M115 146V94H244V146',3)
o(iv,177-34*sin(t*3),155-51*sin(t*4)**2,7)
for(let j=0;j<150;j++)b('#b5dbed99',j*67%360,(j*73+t*430)%258,1,12)
}
b(ink,0,258,360,195)
at(0,157);row(n,'#4d3040',0,true);pop()
let lines=G.fold(s,24)
c.globalAlpha=E(t-.46)
lines.forEach((a,i)=>text(a,180,374+(i-(lines.length-1)/2)*min(23,126/max(1,lines.length-1)),21,iv,324,'italic '))
}
let lookBack,preview,start=now(),cut=-1,done,raf,draft,edit=false,add=false,ac,muted=false,busy,last=-1
function scene(ctx,w,h,v,t,a){
c=ctx;at(w/2,h/2,0,min(w/360,h/450));c.translate(-180,-225)
c.lineJoin=c.lineCap='round'
if(a<1.25){at(120,280,0,1+.58*E(a*2-1));c.translate(-120,-280);wait(v,t,t|0,t%1,a);pop();if(a){b(ink,0,401,360,49);text('ah, eres tú.',180,430,21,iv,320,'italic ')}}
else view(v,min(4,a-1.25))
c.globalAlpha=1-E(Math.abs(a-1.25)*2.4)
b(ink,0,0,360,450);pop()
}
function sound(rate,live=false){
let b=new AudioBuffer({sampleRate:rate,length:rate*(live?5:12),numberOfChannels:1}),x=b.getChannelData(0)
function hit(t,f,d,v){
for(let i=0;i<d*rate;i++){
let u=i/rate,p=6.28*f*u
x[round(t*rate)+i]+=v*K(u*600)*exp(-6*u/d)*(sin(p+2*exp(-70*u))+.3*sin(2.01*p))
}
}
if(!live)for(let j=0;j<3;j++){
let a=j*2.23
hit(a+.18,330, .3,.09);hit(a+.39,392,.26,.08)
hit(a+1.33-.06*j,116,.36,.33)
}
let a=live?0:6.7
hit(a+.29,92,.34,.2)
;[196,294,370,440,587].forEach((f,i)=>hit(a+1.14+i*.19,f,2.9,.082))
return b
}
window.SEAT={seconds:12,sound,draw(c,t,w,h){scene(c,w,h,clip||data,min(2.98,t/2.23),max(0,t-6.7))}}
function tick(){
cancelAnimationFrame(raf)
if(document.hidden||busy)return
let t=now()-start,a=cut<0?0:t-cut,z=(cut<0?t:cut)/3.5
if(calm.matches){z=.71;if(cut>=0)a=a<1.2?.32:4}
if(edit&&preview)a=4
scene(C.getContext('2d'),1080,1350,edit?draft:data,z,a)
if(!edit&&cut<0&&last!=(z|0)){
last=z|0
Y.textContent=bad||(places[data[0]]+' · '+data[2].at(-2)+' guardó este lugar para '+data[2].at(-1)+'. ahí viene '+things[(data[0]+last)%8]+'.')
}
if(!edit&&cut>=0&&a>=2.6&&M.hidden)finish()
if(calm.matches?cut>=0&&a<1:!(edit&&preview)&&(cut<0||a<5))raf=requestAnimationFrame(tick)
}
function btn(s,f){
let b=document.createElement('button')
b.textContent=s;b.onclick=f;A.append(b);return b
}
function clear(){
G.close(ac);ac=null
A.replaceChildren();I.textContent='';B.hidden=true;file=null
}
function reset(){
clear();Y.className='';edit=false;M.hidden=false;D.hidden=true;document.body.className=''
last=cut=-1;start=now()
btn('siéntate',sit);btn(muted?'sin sonido':'con sonido',function(){muted=!muted;this.textContent=muted?'sin sonido':'con sonido'})
tick()
}
function sit(){
if(edit||cut>=0)return
cut=now()-start;bad='';clear();M.hidden=true;Y.className='quiet';Y.textContent='ah, eres tú.'
if(!muted)try{
ac??=new AudioContext();ac.resume().catch(()=>{})
let s=ac.createBufferSource();s.buffer=sound(24000,true);s.connect(ac.destination);s.start()
}catch{}
tick()
}
C.onclick=e=>{if(e.offsetX<C.clientWidth*.58&&e.offsetY>C.clientHeight*.31)sit()}
function finish(){
M.hidden=false;Y.className='quiet';Y.textContent=data[3]
if(data[2].length<6)btn('haz lugar',()=>write(true))
btn('palabras',()=>G.bigger(data[2].join(' · ')+'\n\n'+data[3]))
btn('otra vez',reset)
}
for(let [b,l] of [[P,places],[H,split('miel|verde mar|rosa|azul')]])l.forEach(s=>b.add(new Option(s)))
function value(){
return [P.selectedIndex,H.selectedIndex,[...(add?data[2]:[U.value.trim()]),V.value.trim()],W.value.trim()]
}
let F,notes={}
function fresh(){
preview=false;lookBack.textContent='ver'
file=null;F.textContent='en video';I.textContent='';B.hidden=true;draft=value();tick()
}
function write(r){
done=cut>=0;clear();Y.className='';edit=true;add=r;cut=-1;start=now()
D.hidden=false;M.hidden=true;document.body.className='edit'
U.readOnly=P.disabled=r
U.value=r?data[2].at(-1):'';V.value=W.value=''
P.selectedIndex=r?data[0]:0;H.selectedIndex=r?(data[1]+1)%4:0
if(notes[r])[P.selectedIndex,H.selectedIndex,U.value,V.value,W.value]=notes[r]
Y.textContent=r?'mismo lugar, misma fila. otro susurro.':'guarda un lugar'
btn('enviar',()=>{if(check())G.send(location.origin+'/es/seat/you/#'+G.write(draft),{info:I,box:B})})
F=btn('en video',record)
lookBack=btn('ver',function(){if(!preview&&!check())return;preview=!preview;this.textContent=preview?'abrigo':'ver';tick()})
btn('volver',()=>{
notes[r]=[P.selectedIndex,H.selectedIndex,U.value,V.value,W.value]
reset()
if(done){start=now()-6;cut=0;M.hidden=true;A.replaceChildren();tick()}
})
fresh()
}
D.oninput=fresh
M.onclick=()=>write(false)
function check(){
draft=value()
if(valid(draft))return true
let e=[U,V,W].find(x=>!x.value.trim()||L(x.value.trim()).length>(x==W?100:16))
I.textContent=e?e.placeholder+(e.value.trim()?' como máximo':' · hace falta'):'un susurro más corto para que quepa en el enlace, por favor'
e?.focus()
}
const opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
async function record(){
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);return
}
if(!check())return
if(!movie)return I.textContent='prueba con el enlace.'
busy=document.body.inert=true;clip=draft
try{
let r=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>SEAT.draw(c,t,1080,1350),onProgress:p=>F.textContent=round(p*100)+'%'})
file=new File([r.blob],'seat.mp4',{type:'video/mp4'});F.textContent='enviar o guardar'
}catch{F.textContent='reintentar'}
finally{clip=null;busy=document.body.inert=false;tick()}
}
G.nap(()=>{cancelAnimationFrame(raf);ac?.suspend().catch(()=>{})},g=>{start+=g;ac?.resume().catch(()=>{});tick()})
onhashchange=()=>location.reload()
reset()
})()
