/* A picture book in eight pages with somebody’s own name in it, a friend who comes along, and one thing in a pocket that turns out to matter: pointcast.xyz/story/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),N=$('input'),L=$('textarea'),F=$('#film'),I=$('#status'),B=$('#link'),G=GIFT,
{sin,cos,PI,min,max,exp}=Math,K=x=>min(1,max(0,x)),calm=matchMedia('(prefers-reduced-motion:reduce)'),now=()=>performance.now()/1000,
split=s=>s.split('|'),opts=[split('el autobús que llegó tardísimo|la ballena del muelle|la manopla de la luna'),split('el zorro|la liebre|el oso|el gato|el pato|el búho'),split('un botón|una hoja|una estampilla|una cinta|una pluma|una estrella'),split('caléndula|amapola|campanilla|menta|lila|rosa')],
S=[...document.querySelectorAll('form select')],sample=['Juniper',0,0,0,0,'te lo lee el abuelo desde muy, muy lejos']
let v,page,c,seed
const title=()=>opts[0][v[1]]
function words(i){
let [n,s,a,j]=v,f=opts[1][a],o=opts[2][j]
if(!i)return n+' y '+title()
let trick=split(['el zorro le hizo cosquillas a una llanta|la liebre dio dos golpes con la pata|el oso dio un empujón|el gato le ronroneó al motor|el pato agitó las dos alas|el búho le enseñó a volar','el zorro barrió el muelle con la cola|la liebre saltó por encima del farol|el oso bailó de puntillas|el gato se estiró todo lo que pudo|el pato caminó hacia atrás|el búho miró hacia atrás sin darse la vuelta','el zorro olfateó la lana|la liebre metió una oreja|el oso se la probó|el gato sacudió la manopla|el pato le preguntó a un charco|el búho leyó la etiqueta'][s])[a]
let dream=split('un abrigo con cien bolsillos|un bosque bajo el agua|una carta de un caracol|un regalo larguísimo|un pájaro del tamaño de un barco|un cielo lleno de peces')[j]
return [
[n+' y '+f+' esperaban el autobús. hasta la banca se estaba cansando.',
'dos luces parpadearon en la colina. por fin bajó el autobús, tardísimo.',
trick+'. el autobús '+split('estornudó|rebotó|rodó|ronroneó|aleteó|voló')[a]+' y pasó por encima de los tejados.',
'dejaron la luna a la izquierda. estaba tejiendo un calcetín.',
'en la siguiente parada subió una estrellita. no traía dinero.',
'«¿te sirve '+o+'?», preguntó '+n+', buscando en un bolsillo. «justo lo que cuesta», dijo el autobús.',
'el autobús llevó a la estrellita a casa. luego volvió a bajar la colina de puntillas.',
n+' dormía a pierna suelta. la banca también.'],
[n+' y '+f+' estaban en el muelle. algo grande hacía burbujas.',
'asomó una ballena con mucha prisa. «se me olvidó cómo se sueña».',
trick+'. la ballena '+split('soltó una risita|probó a dar un salto|dio unos pasos de baile|se estiró de muelle a muelle|nadó hacia atrás|dio una vuelta en círculo')[a]+'.',
'de su lomo brotó una fuente de estrellas. de sueños, nada.',
'«¿y tú con qué sueñas?», preguntó la ballena. '+n+' metió la mano en un bolsillo.',
'del bolsillo salió '+o+'. la ballena cerró los dos ojos y soñó con '+dream+'.',
'la marea mecía a la ballena. la ballena mecía el muelle.',
'cuando el muelle dejó de mecerse, '+n+' ya dormía. el mar siguió meciéndose.'],
[n+' y '+f+' recogieron la ropa tendida. sobraba una manopla.',
'era demasiado grande para una mano. demasiado pequeña para una casa.',
trick+'. '+split('«huele a luz de luna».|«oigo a la luna tararear».|«me queda grande por una luna».|se le cayó un poco de luz de luna.|la luna del charco señaló hacia arriba.|«talla luna. lavar a mano».')[a],
'la luna bajó la mano para recogerla. por un agujero asomó un pulgar brillante.',
'«conque de ahí sale tanta luz», dijo '+f+'. '+n+' tuvo una idea.',
'del bolsillo de un abrigo salió '+o+'. tapó el agujero a la perfección.',
'la luna dio las buenas noches con la mano. por los bordes se escapaba un poco de luz.',
'una raya fina de luz cruzó la cama. '+n+' siguió durmiendo sin enterarse.']
][s][i-1]
}
let ink='#19203c',gold='#ffcf72',iv='#fff2d3',red='#d84c41',R=()=> (seed=seed*16807%2147483647)/2147483647
function d(f,x,y,r,h=r,a=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,a,0,7);c.fill()}
function b(f,x,y,w,h,r=0){c.fillStyle=f;if(!r||!c.roundRect)return c.fillRect(x,y,w,h);c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function p(f,s,w){
let a=new Path2D('M'+s)
if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(a)}
else{c.fillStyle=f;c.fill(a)}
}
function at(x,y,z,fn,a=0){c.save();c.translate(x,y);c.scale(z,z);c.rotate(a);fn();c.restore()}
function g(y,h,...a){
let q=c.createLinearGradient(0,y,0,h)
a.forEach((f,i)=>q.addColorStop(i/(a.length-1),f));return q
}
function glow(x,y,r){
let a=c.createRadialGradient(x,y,1,x,y,r)
a.addColorStop(0,'#fff298ef');a.addColorStop(.35,'#ffaf4260');a.addColorStop(1,'#ff792000');d(a,x,y,r)
}
function star(x,y,z){at(x,y,z,()=>p(iv,'0 -11Q1 0 9 0Q0 1 0 11Q-1 0 -9 0Q0 -1 0 -11'))}
function art(i,u){
let [,s,a,j,k]=v,h=s==1,m=s==2,end=i==8,ride=!h&&!m&&(i==4||i==5),w=ride?253:h?160:202,t=sin(PI*u),q=sin(2*PI*u),coat=split('#ffae32|#ec5040|#73aff7|#64d7b8|#bd95ef|#fa8d94')[k]
seed=82+i*53+s
b(g(0,215,'#101535',h?'#246583':'#504777',m?'#cb7382':'#fd9872'),0,0,360,290)
for(let x=0;x<108;x++)star(R()*360,R()*163,.06+R()**5*.49)
let moon=end?174:m&&i>2&&i!=6?279:94
glow(moon,63,66);d(iv,moon,63,28)
d('#ffd99c',moon+12,66,6,3)
d(ink,moon+7,59,2,(end||i==4)&&t>.5?.4:3)
p(ink,moon+11+' 71q5 4 10 -1',1.6)
for(let x=-22;x<400;x+=46)d('#39365d',x,w,65,20+R()*53)
for(let x=-15;x<375;){
let l=14+R()*25,y=w-12-R()*44
at(x,y,1,()=>{
let f=R()<.5?'#252849':'#323356'
b(f,0,0,l,80);b(f,4,-14,4,14);p(f,'-2 1L'+l/2+' -14 '+(l+2)+' 1')
for(let y=6;y<60;y+=10)for(let x=4;x<l-5;x+=8)if(R()<.47)b(gold,x,y,3,5)
})
x+=l
}
b(g(w,284,h?'#277080':'#51304a',ink),0,w,360,140)
for(let z=0;z<130;z++)b(z%3?'#ffebbb38':'#fe99804a',360*R(),w+R()*82,R()*23,1.5)
if(end){
for(let x of [0,276])b(g(0,270,'#853e56','#47253e'),x,0,84,274)
for(let x of [7,39,300,348])b('#421f4255',x,0,18,190)
b(ink,0,188,360,100);b(gold,80,186,200,3)
d('#e2b49b',218,210,52,16,-.1)
at(213,194-1.5*t,1,()=>{
d(coat,0,0,27,27)
p('#ffefae88','-24 -3Q-22 -26 1 -26',3)
p('#49264c44','0 -25V17M-20 13Q0 30 20 13',2)
},.32)
p('#45688a','164 212Q197 194 246 208L281 234H172Z')
p('#83a0ad','166 212Q197 194 246 208',2)
p('#45688a','0 290V229Q65 176 202 223T360 212V290')
at(198,74,1,()=>p('#fff8b54d','0 0L-135 216H-66Z'),-.28*t)
d('#ffdf9a33',172+35*t,236,65,14)
for(let x=8;x<360;x+=24)star(x,243+12*sin(x),.45)
}else{
if(h){
for(let x of [17,149])b(ink,x,237,15,52)
for(let x=0;x<349;x+=18)b('#a8ebeb66',x,178+44*sin(x)+12*q,22,2)
}
b(ink,0,247,h?188:360,h?14:43)
b('#b26b57',0,245,h?190:360,4)
if(!h&&!m){
if(i==1){
for(let y of [191,207])b('#974c41',148,y,146,14,3)
for(let x of [157,279])d(gold,x,198,1.8)
for(let x of [182,226,265])at(x,190-24*t,.8,()=>{d(ink,0,0,6,4);d(ink,3,-5,4);d(gold,5,-6,1)},q)
for(let x of [157,279])b(ink,x,221,7,25)
b('#de8958',141,221,161,7)
}
if(i!=1&&!ride&&i!=6){
at(229+12*q,i==3?121-35*t:187,i==7?.72:.96,()=>{
for(let x of [-65,57]){d(ink,x,43,17);d(gold,x,43,8)}
b('#912c41',-94,-46,188,91,19)
b(red,-94,-38,188,73,14)
b(gold,-94,12,188,5)
for(let x=-87;x<70;x+=35)b(g(-30,5,iv,gold,'#e77c46'),x,-31,29,37,6)
b(ink,-85,24,44,5);b(gold,-52,-51,54,9,4)
for(let x of [-39,-5,30]){
d('#7e3843',x,-12,6);d('#7e3843',x,-4,10,7)
}
glow(-90,19,43);d(iv,-90,19,7,7-6*t)
},i==3?.28:i==7?-.25:0)
}
if(i==5){
glow(213,121,85);star(213,121-25*t,3.6)
for(let x of [-1,1])d(ink,213+x*5,120-25*t,2,3)
}
if(i==4)at(175,114+8*q,1.45,()=>{
p(gold,'-48 -18Q-26 7 0 0M-11 -20L8 14M15 -20L-7 14',3)
p(red,'-12 0H13V54Q-39 57 -20 36H-12Z');b(iv,-16,-3,33,10);star(0,23,.7)
})
}
if(h){
if(i==1||i==4)for(let j=0;j<17;j++){
let x=237+42*sin(46*j),y=170-(j*8+59*t)%141
if(i==1){d('#a8f5ee70',x,y,4+j%6);d(iv,x-2,y-2,1.8)}
else star(x,y,1)
}
if(i>1&&i!=6)at(i==5?318:237,i==7?204+11*q:172+6*q,i==5?1.83:i==7?.73:.93,()=>{
p('#539abb','45 2Q74 14 76 -24Q111 -12 94 10Q113 4 128 17Q83 56 45 31')
d(g(-67,42,'#73c7d0','#3365a2'),-9,-7,94,63)
p('#ffe2ac','-103 -8Q-50 44 66 17Q36 72 -54 48Q-99 34 -103 -8')
d('#315687',8,18,31,10,.45+q*.4)
for(let x=0;x<13;x++)d('#baf9e282',x*6-38,-36+7*cos(x),1+x%3)
d(ink,-61,-23,5,i==7||t>.6?1:6);d('#ffad94',-46,-14,10,4)
},i==3?(a==5?2*PI*u:.19*q):i==7?.1*q:0)
if(i==7)for(let x=0;x<7;x++)star(190+14*x,87-22*sin(x/2),.7)
}
if(m&&i!=6){
if(i<4){
p(iv,'0 98Q190 151 360 94',2)
for(let x of [114,298])at(x,115,1,()=>{
b('#a4c6d9',-12,0,24,46)
b(gold,-3,-5,5,12)
},.1*q)
}
at(206,i<4?163-6*t:151+18*t,i==1?.74:i==2?1.33:1,()=>{
if(i>3)p(iv,'87 -61Q43 -61 0 0',12)
p(red,'-32 -35H29V-6Q64 13 45 22L29 16C28 79 -37 71 -32 20Z')
b(iv,-36,-44,70,18,6);star(0,13,1.15)
if(i==3&&a==3)for(let x of [-12,7,21])star(x,57+t*34+x*.3,.4)
if(i==4||i==5){glow(40,17,54);d(iv,40,17,10)}
if(i==7)at(39,15,.28,token)
},-.24+q*.24)
}
function token(){
glow(0,0,64)
if(!j){d('#822a38',0,3,22);d(red,0,0,22);d('#ff9567',0,-1,17);for(let x of [-7,7])d(ink,x,0,4)}
if(j==1||j==4){d(j==1?'#84d887':iv,0,0,11,29,.61);p(ink,'-19 26L12 -18',2);if(j==4)p(ink,'-7 8l-3 -12M-3 3l11 -3M3 -5l-2 -11',1)}
if(j==2){b(iv,-19,-24,38,48);b(red,-15,-20,30,40);star(0,0,1)}
if(j==3){d(red,-15,0,18,11,.5);d(red,15,0,18,11,-.5);d(gold,0,0,7)}
if(j==5)star(0,0,2)
}
if(ride){
for(let x of [0,340])b('#8a2739',x,0,20,260)
b(red,0,221,360,64)
b(gold,0,220,360,5)
b('#ffeecc55',9,8,342,8,4)
b('#fffbe628',312,0,11,220)
}
if(i==6){
b(g(99,292,coat,ink),0,157,360,140)
p(coat,'115 197H326L309 262L212 282L124 257Z')
c.setLineDash([4,5]);p(iv,'121 204H318L303 256L211 275L132 252Z',2);c.setLineDash([])
at(213,124-24*t,1.58,token,q*.3)
}
if(i!=6)at(ride?56:77,ride?308:245,ride?1.59:1,()=>{
b(ink,-15,-20,12,22);b(ink,3,-20,12,22);p(coat,'-12 -62Q-25 -56 -26 -14Q0 -6 26 -14Q24 -58 12 -62')
d('#24163b40',0,-54,24,19);d(coat,0,-68,26,27)
b('#22132b25',-1,-45,2,31);p('#ffefae88','-24 -71Q-22 -94 1 -94',3)
p('#49264c44','0 -93V-51M-20 -55Q0 -38 20 -55',2)
})
}
let trick=i==3
at(end?161:i==6?64:trick?139:120,end?215:i==6?257:trick?246-[9,44,12,28,19,28][a]*t:246,i==6?1.63:trick?1.36:1,()=>{
let f=split('#ed783e|#d8b693|#92503b|#494359|#ffc446|#936458')[a]
if(a==0||a==3)at(7,-6,1,()=>{
d(f,12,-7,18,7,-.56)
d(iv,25,-15,6,5,-.56)
},trick?-t:0)
d(f,0,-12,14,14)
d('#ffeabb86',0,-11,8,8)
if(a==4)for(let x of [-1,1])d('#ffe9a7',x*14,-11,6,10,x*(.35+t))
at(0,-29,1,()=>{
for(let x of [-1,1]){
if(a==1||a==2)d(f,x*10,-13,6,a==1?16:6,x*.23)
else if(a!=4)p(f,'0 0L'+x*15+' -21V1')
}
d(f,0,0,16,15)
for(let x of [-6,6]){
d(iv,x,1,6,7)
d(ink,x,1,2.4,end?.5:3)
}
d(a==4?'#ef732e':a==5?gold:ink,0,6,a==4?10:3,3)
},trick&&a==5?u*PI*2:.1*sin(i*9)+q*(trick?.55:.2))
})
let x=end?304:i==6||ride?323:i==2?54:34,y=end?159:i==6||ride?69:127
b(ink,x-3,ride?0:y,6,end?59:ride?62:i==6?88:120)
glow(x,y,75+12*t);b(gold,x-10,y-17,20,32,5);b(iv,x-6,y-14,12,25)
at(x,y,1,()=>p(ink,'-16 -14L0 -31L16 -14'))
d('#ffbd6333',x,end?214:254,72,8)
for(let z=0;z<1200;z++)b(z%2?'#fffbce14':'#10012316',R()*360,R()*284,1+R()*3,.9)
}
function label(s,y,size,f=ink,w=304,font='Georgia,serif'){
c.textAlign='center';c.direction=font=='Georgia,serif'&&size<=24?'ltr':G.way(s);c.fillStyle=f;c.font=size+'px '+font;c.fillText(s,182,y,w)
}
function lines(s,y,h,size,hand=false){
let font=hand?'"Bradley Hand","Segoe Print",cursive':'Georgia,serif',l
do{
c.font=size+'px '+font;l=['']
for(let x of s.split(' ')){
let a=l.at(-1)
if(c.measureText(x).width>302){
if(a)l.push('')
for(let ch of G.letters(x)){
if(l.at(-1)&&c.measureText(l.at(-1)+ch).width>302)l.push('')
l[l.length-1]+=ch
}
}else if(a&&c.measureText(a+' '+x).width>302)l.push(x)
else l[l.length-1]=(a+' '+x).trim()
}
if(l.length*size*1.18<=h)break
}while(--size>14)
if(l.length>1){
let a=l.at(-2).split(' '),x=l.at(-1)
while(a.length>1&&c.measureText(x).width<125){
let y=a.at(-1)+' '+x
if(c.measureText(y).width>298)break
x=y;a.pop()
}
l.splice(-2,2,a.join(' '),x)
}
c.save()
if(hand)c.transform(1,-.022,-.12,1,y*.12,4)
l.forEach((x,j)=>label(x,y+size*(.33+(j-(l.length-1)/2)*1.18),size,hand?'#394b83':ink,304,font))
c.restore()
}
function leaf(i,u=0,plain=false){
c.save()
b(i?iv:g(0,480,'#246068','#122b40'),0,0,360,480)
if(!i){
for(let x=0;x<480;x+=2){b('#fffbcc0a',x,0,1,480);b('#0002',0,x,360,.5)}
for(let x of [14,19]){
c.strokeStyle=gold;c.lineWidth=.7;c.strokeRect(x+4,x,356-2*x,480-2*x)
}
for(let x of [42,320])for(let y of [41,438])star(x,y,.77)
let y=plain?104:88
if(!plain)label(v[0],y,38,gold,268)
label((plain?'':'y ')+title(),plain?y:y+39,28,gold,290)
d(gold,182,282,129);d(ink,182,282,127)
c.save();c.beginPath();c.arc(182,282,123,0,7);c.clip()
at(35,160,.83,()=>art(2,u))
c.restore()
star(182,433,1)
}else{
c.save();c.beginPath();c.rect(0,0,360,286);c.clip();art(i,u);c.restore()
let end=i==8
lines(words(i),end?329:368,end?76:145,end?20:24)
if(end){
label('fin',392,19,red)
lines(v[5],429,65,19,true)
}else label('·  '+i+'  ·',459,16,'#965335')
p('#dfba88','360 441Q352 455 320 480H360Z')
p('#fffdf3','360 440L320 480L324 443Z')
}
b('#17042130',0,0,7,480);b('#ffc77940',8,0,2,480)
c.restore()
}
function turn(i,j,f,u,plain){
if(!f||f==1)return leaf(f?j:i,u,plain)
if(j==i-1){[i,j]=[j,i];f=1-f}
leaf(j)
let x=360-450*f,r=sin(f*PI)*.27,y=x+r*480
c.save();c.beginPath();c.moveTo(0,0);c.lineTo(y,0);c.lineTo(x,480);c.lineTo(0,480);c.clip()
leaf(i)
c.transform(1,0,-r,1,y,0)
let a=c.createLinearGradient(-95,0,0,0)
a.addColorStop(0,'#100a2100');a.addColorStop(1,'#100a2144');b(a,-95,0,95,480)
c.restore()
c.save();c.translate(y,0);c.rotate(Math.atan(r))
let w=(360-y)/Math.hypot(1,r)
let fold=c.createLinearGradient(-90,0,0,0)
;['#dca376','#ffefc8','#fff9ea','#e0bb9e'].forEach((x,i)=>fold.addColorStop(i/3,x))
c.shadowColor='#26132788';c.shadowBlur=13
p(fold,'0 0L'+(-w)+' '+(-r*w)+'L'+(-w-480*sin(Math.atan(r)))+' '+(480*cos(Math.atan(r))-r*w)+'L0 520Z')
c.restore()
}
function render(ctx,w,h,...a){
c=ctx;c.save();b('#21192c',0,0,w,h)
let z=min(w/360,h/480)
c.translate(w/2-180*z,h/2-240*z);c.scale(z,z)
c.beginPath();c.rect(0,0,360,480);c.clip()
turn(...a);c.restore()
}
function sound(rate,i){
let movie=i==null,z=new AudioBuffer({sampleRate:rate,length:rate*(movie?36:2),numberOfChannels:1}),a=z.getChannelData(0)
function fx(t,n){
let r=73,x=0
for(let j=0;j<rate*(n<0?.47:1.3);j++){
let u=j/rate
x+=.25*((r=r*16807%2147483647)/1073741824-1-x)
let f=n<0?x*(.28+.16*sin(u*36)+.09*cos(u*137))*sin(PI*u/.47):.11*sin((n?1200+v[1]*410+n*94:1880)*u+2*sin(u*24))*exp(-5*u)*K(u*95)
a[Math.round(rate*t)+j]+=f
}
}
if(movie)for(let j=1;j<=8;j++){fx(4*j-.45,-1);fx(4*j+1,j)}
else if(i)fx(0,i)
if(movie||!i)for(let j=0;j<3;j++)fx((movie?34:0)+j*.26,[4,7,0][j])
return z
}
window.STORY={seconds:36,sound,draw(ctx,t,w,h){
let i=min(8,Math.floor(t/4)),a=t-4*i
render(ctx,w,h,i,i+1,i<8?K((a-3.55)/.45):0,i?K(a-1):0,!busy&&!t)
}}
let ac,mute=false,drag,raf,anim,file,busy,rec
function hush(){G.close(ac);ac=null}
function play(i){
if(mute||document.hidden)return
try{
if(!ac){ac=new AudioContext();ac.onstatechange=()=>{if(ac?.state=='interrupted')hush()}}
ac.resume().catch(()=>{})
let s=ac.createBufferSource()
s.buffer=sound(24000,i);s.connect(ac.destination);s.start()
}catch{}
}
$('#ear').onclick=e=>{
mute=!mute;e.target.textContent=mute?'sonido':'silenciar';G.loud(!mute)
if(mute)hush();else play(page)
}
const text=()=>words(page)+(page==8?' fin. '+v[5]:'')
function paint(){
cancelAnimationFrame(raf)
if(document.hidden||busy)return
let f=0,u=0,j=page
if(drag){f=drag.f;j=drag.j}
else if(anim){
let a=anim,x=calm.matches?1:K((now()-a.t)/(a.j==page?1:max(.001,.46*Math.abs(a.to-a.f))))
if(a.j==page)u=calm.matches?.33:x
else{j=a.j;f=a.f+(a.to-a.f)*x*x*(3-2*x)}
if(x==1){
anim=null
if(f==1){
page=j
if(j&&!calm.matches)anim={j,t:now()}
return show()
}
if(a.j==page&&calm.matches)setTimeout(paint,700)
}else raf=requestAnimationFrame(paint)
}
render(C.getContext('2d'),900,1200,page,j,f,u)
}
function show(){
$('#prev').disabled=!page
$('#next').textContent=page==8?'cerrar':page?'siguiente':'abrir'
$('#big').textContent=page?'Aa  '+page+' / 8':'letra grande'
$('#big').setAttribute('aria-label',page?'letra grande, página '+page+' de 8':'letra grande')
C.setAttribute('aria-label',page?'toca el dibujo':words(0)+'. abre el libro')
$('#say').textContent=text()
paint()
}
function go(j,f=0,to=1){
if(busy||drag||anim&&anim.j!=page||j<0)return
if(j>8)j=0
if(to)play(j==page?page:j?-1:0)
anim={j,f,to,t:now()};paint()
}
$('#prev').onclick=()=>go(page-1)
$('#next').onclick=()=>go(page+1)
$('#big').onclick=()=>G.bigger(text())
window.onkeydown=e=>{
if(G.reading()||e.repeat||e.altKey||e.metaKey)return
if(e.key=='ArrowLeft')go(page-1)
if(e.key=='ArrowRight')go(page+1)
if(e.target==C&&['Enter',' '].includes(e.key)){e.preventDefault();go(page||1)}
}
C.onpointerdown=e=>{
if(busy||!e.isPrimary||e.button||drag||anim&&anim.j!=page)return
let r=C.getBoundingClientRect()
anim=null;C.setPointerCapture(e.pointerId)
drag={id:e.pointerId,x:e.clientX,y:e.clientY,w:r.width,j:page,f:0}
}
C.onpointermove=e=>{
let a=drag
if(a?.id!=e.pointerId)return
let x=(a.x-e.clientX)/a.w
if(Math.abs(x)<.025&&!a.f)return
a.j=x<0?max(0,page-1):(page+1)%9
a.f=calm.matches||page==a.j?0:K(Math.abs(x)*1.6);paint()
}
C.onpointerup=C.onpointercancel=C.onlostpointercapture=e=>{
let a=drag
if(a?.id!=e.pointerId)return
drag=null
let r=C.getBoundingClientRect(),x=(a.x-r.left)/r.width,y=(a.y-r.top)/r.height
if(e.type!='pointerup')return paint()
let dx=a.x-e.clientX
if(Math.abs(dx)>9){
if(dx<0&&!page)return paint()
return go(dx>0?page+1:page-1,a.f,+(Math.abs(dx)>.14*a.w))
}
if(!page||y>.92&&x>.87&&(page!=8||x+y>1.91))return go(page+1)
if(page!=8&&y>.92&&x<.13)return go(page-1)
if(y>.6){enlarge=true;return paint()}
go(page)
}
let enlarge
C.addEventListener('pointerdown',()=>enlarge=false)
C.onclick=e=>{
if(!e.detail)go(page||1)
else if(enlarge){enlarge=false;$('#big').click()}
}
G.nap(()=>{hush();drag=null;cancelAnimationFrame(raf)},gap=>{if(anim)anim.t+=gap;paint()})
S.forEach((s,i)=>opts[i].forEach(x=>s.add(new Option([x,'con '+x,x+' en el bolsillo',x+' · abrigo'][i]))))
const cut=(s,n)=>G.letters(s.trim().replace(/\s+/g,' ')).slice(0,n).join(''),
value=()=>[cut(N.value,24),...S.map(s=>s.selectedIndex),cut(L.value,60)]
function fresh(){file=null;B.hidden=true;I.textContent='';F.textContent='en video'}
function load(){
v=sample;let bad=false
if(location.hash||location.pathname.includes('/you'))try{
let x=G.read()
if(!Array.isArray(x)||x.length!=6||!x[0]||x[0]!==cut(x[0],24)||x[5]!==cut(x[5],60)||opts.some((a,i)=>!Number.isInteger(x[i+1])||!a[x[i+1]]))throw 0
v=x
}catch{bad=true}
page=0;show()
if(bad)$('#note').textContent="falta parte del enlace. igual hay regalo."
}
$('#close').onclick=()=>D.close()
let made=false
$('#make').onclick=()=>{
hush();anim=drag=null;paint()
if(!made){S.forEach((s,i)=>s.selectedIndex=v[i+1]);made=true}
D.showModal()
}
G.fit(D)
N.onkeydown=e=>{
if(e.key=='Enter'&&!e.isComposing&&e.keyCode!=229){e.preventDefault();N.blur()}
}
$('form').oninput=e=>{
fresh()
let a=e.target
if(!e.isComposing&&(a==N||a==L)){
let n=a==N?24:60,l=G.letters(a.value)
if(l.length>n){a.value=l.slice(0,n).join('');I.textContent=n+' letras como máximo'}
}
}
$('#pick').onclick=()=>{
for(let s of S)s.selectedIndex=(s.selectedIndex+1+Math.floor(Math.random()*(s.length-1)))%s.length
fresh()
}
function ok(){
if(!N.value.trim()){I.textContent='primero un nombre';N.focus();return false}
if(G.letters(N.value).length>24||G.letters(L.value).length>60||N.value.length+L.value.length>3000||G.write(value()).length>4095){I.textContent='un poco más corto, por favor';return false}
return true
}
$('#look').onclick=()=>{
if(!ok())return
v=value();page=0;D.close();$('#note').textContent='';$('#make').textContent='editar';show()
}
$('form').onsubmit=e=>{
e.preventDefault()
if(ok())G.send(location.origin+'/es/story/you/#'+G.write(value()),{info:I,box:B})
}
const size={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...size,sound:true})).ok)rec=m.film}).catch(()=>{})
D.oncancel=e=>{if(busy)e.preventDefault()}
F.onclick=async()=>{
if(file){
let data={files:[file]}
try{if(navigator.canShare?.(data))return await navigator.share(data)}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!ok())return
if(!rec){I.textContent='prueba a enviar el enlace';return}
let old=v
busy=$('form').inert=true;F.textContent='0%';I.textContent=''
try{
v=value()
let m=await rec({...size,seconds:36,sound:sound(48000),draw:(c,t)=>STORY.draw(c,t,1080,1350),onProgress:p=>F.textContent=Math.round(100*p)+'%'})
file=new File([m.blob],'story.mp4',{type:'video/mp4'});F.textContent='enviar el video'
}catch{fresh();I.textContent='prueba a enviar el enlace'}
finally{v=old;busy=$('form').inert=false;paint()}
}
onhashchange=()=>location.reload()
load()
})()
