/* Off duty: thirty-two paintings of the animals who look after these pages, on their own time. pointcast.xyz/offduty/
 * Painted by ChatGPT's picture engine from descriptions by Claude, December 26, 2026, and CC0. What moves in them is drawn here, on top, and hardly any of it does. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),es=/^es/.test(document.documentElement.lang),still=matchMedia('(prefers-reduced-motion:reduce)'),{sin,cos,PI,min,max,floor}=Math
const T=es?{turn:'darle la vuelta',front:'ver el cuadro',send:'enviar',write:'escribir atrás',film:'en video',stop:'cancelar',give:'enviar o guardar',none:'esta vez no salió el video. prueba con el enlace.',silent:'video sin sonido',broken:'falta parte del enlace. aquí está el cuadro de todos modos.',there:'hay algo escrito atrás.',one:'mandar uno',for:'para ',from:'de ',on:'con sonido',off:'sin sonido',phone:'para tu teléfono',saved:'elige guardar imagen o mantén el dedo sobre la imagen de arriba.',rang:'¡sonó!',short:'un poco más corto para que quepa, por favor.',wait:'un momento…'}
:{turn:'turn it over',front:'turn it back',send:'send it',write:'write on the back',film:'as a video',stop:'cancel',give:'send or save',none:'no video this time. try the link.',silent:'silent video',broken:'part of this link is missing. here’s the painting anyway.',there:'there’s something on the back.',one:'send one',for:'for ',from:'from ',on:'sound on',off:'sound off',phone:'for your phone',saved:'choose save image, or press and hold the picture above.',rang:'it rang.',short:'a little shorter, so it fits, please.',wait:'one moment…'}

/* ---- what moves. everything is measured in the painting's own pixels: 1122 by 1402, and 1536 by 1024 for the beach */
const near=(a,b,t)=>a+(b-a)*t,rnd=n=>{let x=sin(n*127.1+31.7)*43758.5453;return x-floor(x)}
const inside=(g,p,f)=>{g.save();g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip();f();g.restore()}
const glow=(g,x,y,r,c,a)=>{if(a<=0)return;let q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
// an eyelid, in the color of the fur beside it
function blink(g,t,x,y,a,b,c,every,from=0){
 let u=(t+from)%every
 if(!(u<.14||every>7&&u>.36&&u<.46))return
 g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill();g.strokeStyle='#0007';g.lineWidth=1.2;g.beginPath();g.ellipse(x,y+b*.05,a*.95,b*.6,0,.12*PI,.88*PI);g.stroke()
}
// water, and light on wet things: thin strips of the painting that slide a little
function ripple(g,im,s,x,y,w,h,amp,speed,k,step=3){
 for(let j=0;j<h;j+=step){let e=sin(PI*(j+step/2)/h),d=amp*e*(sin((y+j)*k+t0*speed)+.6*sin((y+j)*k*1.83-t0*speed*1.37));g.drawImage(im,x*s,(y+j)*s,w*s,step*s,x+d,y+j,w,step+.6)}
}
// somebody asleep: a soft-edged piece of the painting, a hair taller and then not
const cut=new Map()
function breathe(g,im,s,name,x,y,w,h,amount,every){
 let c=cut.get(name+s)
 if(!c){c=document.createElement('canvas');c.width=max(1,w*s);c.height=max(1,h*s);let q=c.getContext('2d');q.drawImage(im,x*s,y*s,w*s,h*s,0,0,c.width,c.height);q.globalCompositeOperation='destination-in';q.scale(c.width,c.height)
  let f=(a,b,d,e)=>{let l=q.createLinearGradient(a,b,d,e);l.addColorStop(0,'#0000');l.addColorStop(.16,'#000');l.addColorStop(.84,'#000');l.addColorStop(1,'#0000');q.fillStyle=l;q.fillRect(0,0,1,1)};f(0,0,1,0);f(0,0,0,1.1);cut.set(name+s,c)}
 let a=amount*(.5-.5*cos(t0*2*PI/every));g.drawImage(c,x,y-h*a,w,h*(1+a))
}
// a soft-edged piece of the painting that can be moved about. what it's hanging from stays put
function piece(im,s,name,x,y,w,h,hung){
 let c=cut.get(name+s)
 if(!c){c=document.createElement('canvas');c.width=max(1,w*s);c.height=max(1,h*s);let q=c.getContext('2d');q.drawImage(im,x*s,y*s,w*s,h*s,0,0,c.width,c.height);q.globalCompositeOperation='destination-in';q.scale(c.width,c.height)
  let f=(d,e,from)=>{let l=q.createLinearGradient(0,0,d,e);l.addColorStop(0,from);l.addColorStop(.16,'#000');l.addColorStop(.84,'#000');l.addColorStop(1,'#0000');q.fillStyle=l;q.fillRect(0,0,1,1)};f(1,0,'#0000');f(0,1,hung?'#000':'#0000');cut.set(name+s,c)}
 return c
}
function sway(g,im,s,name,x,y,w,h,amount,every,wave=0){ // still at the top, and further the lower you go
 let c=piece(im,s,name,x,y,w,h,true),n=max(12,floor(h/5)),a=h/n,k=t0*2*PI/every
 for(let i=0;i<n;i++){let u=(i+.5)/n,d=amount*u**1.6*(sin(k-u*wave)+.35*sin(k*2.3-u*wave*1.6));g.drawImage(c,0,i*a*s,c.width,a*s,x+d,y+i*a,w,a+.6)}
}
const star=(g,x,y,i)=>glow(g,x,y,7,'236,240,255',.7*max(0,sin(t0*(.5+.4*rnd(i))+i*2.1)))
const dust=(g,n,at,c,big=1.6)=>{for(let i=0;i<n;i++){let [x,y,a]=at(i,(rnd(i)+t0*(.008+.008*rnd(i+4)))%1);if(a>0){g.fillStyle=`rgba(${c},${a*(.55+.45*sin(t0+i*2))})`;g.beginPath();g.arc(x,y,big*(.6+.7*rnd(i+8)),0,7);g.fill()}}}
let t0=0,parts
const trail=x=>{let p=[[700,1089],[760,1098],[795,1111],[820,1129],[860,1133],[900,1141],[930,1148]];for(let i=1;i<p.length;i++)if(x<=p[i][0])return near(p[i-1][1],p[i][1],max(0,(x-p[i-1][0])/(p[i][0]-p[i-1][0])));return 1148}
const LIVE={
walrus(g,im,s,t){ // one dryer, still going
 g.save();g.beginPath();g.ellipse(853.6,871.4,62,73,0,0,7);g.clip();g.translate(853.6,871.4);g.scale(.85,1);g.rotate(t*1.9+.3*sin(t*1.9));g.scale(1/.85,1);g.drawImage(im,768*s,786*s,172*s,172*s,-85.6,-85.4,172,172);g.restore()
 glow(g,857,1160,190,'255,186,84',.05+.035*sin(t*1.9));glow(g,853,871,120,'255,190,96',.05+.04*sin(t*1.9+.6));blink(g,t,310.8,889.8,7,5.2,'#62544c',6.7,2)},
snail(g,im,s,t){ // he crosses one parking space a day, by your clock, and today isn't over
 let d=film&&job?.clock||new Date
 let day=(d.getHours()*60+d.getMinutes()+d.getSeconds()/60)/1440
 let x=min(0,-232*(1-day)+(film?t*1.4:0))
 if(film||!still.matches)ripple(g,im,s,0,123,1122,24,1.6,1.1,.5,2)
 if(!parts?.complete||!parts.naturalWidth||x>-1)return
 let y=trail(930+x)-1148;g.save();g.beginPath();g.rect(930+x,1050,1122,160);g.clip();g.drawImage(parts,0,95,394,148,725,1056,394,148);g.restore();g.drawImage(parts,0,0,185,95,905+x,1080+y,185,95)},
stork(g,im,s,t){ // the pool light on the wall, and the pool
 inside(g,[[0,1300],[60,1262],[140,1234],[230,1219],[1122,1180],[1122,1402],[0,1402]],()=>ripple(g,im,s,-6,1176,1134,226,3.4,1.5,.052))
 inside(g,[[560,770],[720,770],[896,960],[896,1118],[560,1118]],()=>ripple(g,im,s,552,768,352,352,3.2,.9,.034))
 blink(g,t,347.6,1015.8,5.5,4,'#c9c2b4',7.9,3)},
bear(g,im,s,t){ // it's been raining since he said it wouldn't
 inside(g,[[420,1130],[760,1130],[1010,1300],[1010,1402],[420,1402]],()=>ripple(g,im,s,414,1126,602,276,2.6,3.1,.11))
 g.lineCap='round'
 for(let i=0;i<90;i++){let v=900+600*rnd(i),l=24+40*rnd(i+50),u=(rnd(i+9)+t*v/1500)%1,y=-60+u*1500,x=rnd(i+99)*1500-60-y*.25,near=max(0,1-Math.hypot(x-830,(y-480)*.5)/260);g.strokeStyle=`rgba(${near>.05?'255,206,140':'206,212,222'},${.1+.12*rnd(i+3)+near*.25})`;g.lineWidth=1+rnd(i+7);g.beginPath();g.moveTo(x,y);g.lineTo(x-l*.25,y+l);g.stroke()}
 let u=t%1.1;if(u<.55){g.fillStyle='#d6d9deb0';g.beginPath();g.ellipse(822,842+u*u*920,1.6,4,0,0,7);g.fill()}
 for(let a of [714,744.3])blink(g,t,a,835.7,5.5,5,'#5d4330',5.9,1)},
heron(g,im,s,t){ // everything in el segundo is under the flight path
 let u=(t+6)%24-3
 if(u>0&&u<2.6)inside(g,[[0,178],[1122,178],[1122,1040],[790,1040],[760,760],[600,760],[560,900],[0,900]],()=>{g.save();g.translate(near(-420,1560,u/2.6),near(470,300,u/2.6));g.rotate(-.09);g.scale(1.55,1.55);g.fillStyle='#4a340a26';g.filter='blur(3px)';g.beginPath();g.moveTo(170,0);g.quadraticCurveTo(150,-13,110,-13);g.lineTo(38,-13);g.lineTo(-40,-128);g.lineTo(-68,-128);g.lineTo(-24,-13);g.lineTo(-112,-10);g.lineTo(-142,-46);g.lineTo(-160,-46);g.lineTo(-146,0);g.lineTo(-160,46);g.lineTo(-142,46);g.lineTo(-112,10);g.lineTo(-24,13);g.lineTo(-68,128);g.lineTo(-40,128);g.lineTo(38,13);g.lineTo(110,13);g.quadraticCurveTo(150,13,170,0);g.fill();g.restore()})
 blink(g,t,434.6,873.5,5.4,5.2,'#d9d3c4',8.3,4)},
badger(g,im,s,t){ // dust, and a decision
 for(let i=0;i<16;i++){let u=(rnd(i)+t*(.006+.006*rnd(i+4)))%1,x=60+690*rnd(i+20)+14*sin(t*.5+i),y=1000-300*u,a=.34*sin(PI*u)*(.6+.4*sin(t+i*2));if(y>655+.19*x){g.fillStyle=`rgba(255,214,170,${max(0,a)})`;g.beginPath();g.arc(x,y,1.5+rnd(i+8),0,7);g.fill()}}
 blink(g,t,790.2,938.4,5.2,4.4,'#322a24',6.1,2)},
tortoise(g,im,s,t){
 g.globalAlpha=.1+.08*sin(t*.5);g.fillStyle='#ff9a4a';g.fillRect(200,829,206,8);g.fillRect(430,828,456,8);g.globalAlpha=1
 if(t%1.6<.12)glow(g,784,816,20,'255,60,40',.95)
 blink(g,t,393,1124.5,5,4,'#6f665a',11,5)},
swan(g,im,s,t){ // the last of the rinse
 inside(g,[[380,1110],[1122,1100],[1122,1402],[380,1402]],()=>ripple(g,im,s,374,1100,754,302,2.6,2.3,.09))
 g.lineCap='round';for(let i=0;i<34;i++){let u=(rnd(i)+t*(1.1+.5*rnd(i+5)))%1,a=(rnd(i+11)-.5)*2,y=near(724,1165,u),x=786+a*near(6,98,u)*(1-.15*u),l=16+22*u;g.strokeStyle=`rgba(226,232,246,${.12+.22*rnd(i+2)})`;g.lineWidth=1.1;g.beginPath();g.moveTo(x,y);g.lineTo(x+a*3,y+l);g.stroke()}
 let u=(t+3)%11;if(u<.05||u>.12&&u<.2||u>.42&&u<.46){g.fillStyle='#1b1722a0';g.save();g.translate(506,751);g.rotate(.233);g.fillRect(-86,-11,172,22);g.restore();g.globalCompositeOperation='multiply';glow(g,506,800,230,'120,96,116',.5);g.globalCompositeOperation='source-over'}},
raccoon(g,im,s,t){ // the tap
 g.lineCap='round';for(let i=0;i<9;i++){let u=(rnd(i)+t*(1.7+rnd(i+3)))%1;g.strokeStyle=`rgba(232,240,250,${.35+.4*rnd(i+6)})`;g.lineWidth=1.2;g.beginPath();let x=923.5+(rnd(i+9)-.5)*4;g.moveTo(x,near(794,908,u));g.lineTo(x,near(794,908,u)+14);g.stroke()}
 g.strokeStyle='#e8f0fa66';for(let i=0;i<2;i++){let u=(t*1.1+i/2)%1;g.globalAlpha=1-u;g.beginPath();g.ellipse(925,927,8+24*u,2+5*u,0,0,7);g.stroke()}g.globalAlpha=1
 glow(g,864,608,170,'255,214,140',.05+.03*sin(t*9)*sin(t*1.3))
 let u=t%7;if(u<.5)glow(g,543,812,16,'255,255,255',.8*sin(u*2*PI))},
crane(g,im,s,t){ // nobody has the heart
 breathe(g,im,s,'crane',85,712,345,430,.0045,4.6)
 for(let [p,x0,x1,y0,y1] of [[[[240,640],[716,640],[716,834],[250,858],[232,820]],240,716,822,799],[[[767,640],[1000,680],[1000,806],[767,828]],767,1000,797,785],[[[1036,700],[1118,720],[1118,790],[1036,806]],1036,1118,787,781]])
  inside(g,p,()=>{let h=30,w=x1-x0;for(let k=0;k<2;k++)g.drawImage(im,x0*s,(y1-78)*s,w*s,h*s*1.9,x0,y1-17,w,h*1.9)
   for(let i=0;i<9;i++){let x=x0-60+((rnd(i+x0)*900-t*(150+60*rnd(i))+9e6)%900);if(x>x0&&x<x1){let y=near(y0,y1,(x-x0)/w)+3*(rnd(i+2)-.5);g.fillStyle=`rgba(255,${floor(150+60*rnd(i))},70,${.5+.4*rnd(i+4)})`;g.fillRect(x,y,3+9*rnd(i+6),2.6)}}})
 if(t%8.3<.09)inside(g,[[588,24],[650,14],[880,166],[828,173]],()=>{g.fillStyle='#1c231fa0';g.fillRect(580,0,310,190)})},
cat(g,im,s,t){ // it's still warm
 breathe(g,im,s,'cat',676,1040,222,118,.022,3.8)
 let a=t*1.7;g.fillStyle='#fff2c8b0';g.beginPath();g.ellipse(856+44*sin(a)+13*sin(a*2.7),446+17*cos(a*1.4)+8*sin(a*3.1),2.4,1.6+sin(t*40),0,0,7);g.fill()},
mouse(g,im,s,t){ // a cloud goes over
 let x=near(-700,1700,(t*.045)%1),q=g.createLinearGradient(x-420,0,x+420,0);q.addColorStop(0,'#1c3a0000');q.addColorStop(.5,'#1c3a002c');q.addColorStop(1,'#1c3a0000');g.fillStyle=q;g.fillRect(0,771,1122,206);blink(g,t,178.3,1108.3,3.4,3.4,'#a98a68',4.7,1)},
magician(g,im,s,t){glow(g,800,900,330,'255,206,120',.035+.025*sin(t*2.3)*sin(t*.7));blink(g,t,881.5,1054.7,3.5,3.4,'#b9ab92',6.3,2)},
dog(g,im,s,t){inside(g,[[190,1100],[1122,1080],[1122,1402],[420,1402],[390,1255],[190,1235]],()=>ripple(g,im,s,384,1090,744,312,1.5,.8,.06));blink(g,t,230.5,1068,4.6,4.2,'#5a4132',9.1,4)},
goat(g,im,s,t){ // left. or is it right
 if(t%.86<.43)glow(g,176,780,62,'255,168,40',.42);else{g.fillStyle='#4a2305a8';g.fillRect(166,767,20,26)}},
/* the other shift */
pelican(g,im,s,t){ // the sea. the menu hasn't changed
 for(let [a,b] of [[0,29],[49,113]])inside(g,[[a,879],[b,879],[b,938],[a,938]],()=>ripple(g,im,s,a-8,879,b-a+16,59,2.1,1.3,.13,2));blink(g,t,271,1035,6.4,6.2,'#b89c78',5.7,2)},
spider(g,im,s,t){ // july
 dust(g,46,(i,u)=>{let v=(rnd(i+20)+u*.3)%1,m=near(86,1010,v),x=near(118,900,v)+(rnd(i+60)-.5)*near(40,430,v)+9*sin(t*.4+i);return [x,near(170,1000,v)+(rnd(i+90)-.5)*near(30,120,v)-20*u,.55*sin(PI*u)]},'255,226,150')
 sway(g,im,s,'spider',770,540,198,560,5,6.3)},
hamster(g,im,s,t){ // it's nearly closing time. you can hear it
 if(t%6<2.5)breathe(g,im,s,'hamster',904,1144,66,60,.03,.36);blink(g,t,929.5,1160,5.2,5.2,'#a07b51',4.9,1)
 let u=(t+4)%9;if(u<.05||u>.13&&u<.18){g.fillStyle='#0d18102e';g.fillRect(0,0,1122,1402)}},
plant(g,im,s,t){ // the sun comes out for a second, and one drop runs down the glass
 let x=near(-600,1750,(t*.035)%1),q=g.createLinearGradient(x-380,0,x+380,0);q.addColorStop(0,'#fff3c400');q.addColorStop(.5,'#fff3c42c');q.addColorStop(1,'#fff3c400');g.fillStyle=q;g.fillRect(0,700,1122,702)
 for(let [k,X,Y] of [[0,372,240],[1,655,130],[2,905,300]]){let u=(t*.09+rnd(k+3))%1,y=Y+430*(u+.06*sin(u*20));g.strokeStyle=`rgba(238,250,246,${.34*sin(PI*u)})`;g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(X,y-34);g.lineTo(X,y);g.stroke();g.fillStyle=`rgba(244,253,250,${.6*sin(PI*u)})`;g.beginPath();g.ellipse(X,y+2,2.4,3.6,0,0,7);g.fill()}
 for(let X of [223,287])glow(g,X,1186,17,'255,252,232',.5*max(0,1-Math.abs(x-X)/260))},
ants(g,im,s,t){ // whatever it is, it's a good bit
 let f=.5+.5*sin(t*5.1)*sin(t*1.7+1),q=g.createLinearGradient(100,0,1122,0);q.addColorStop(0,`rgba(255,248,226,${.05+.13*f})`);q.addColorStop(1,`rgba(255,248,226,${.02+.05*f})`);g.fillStyle=q;g.beginPath();g.moveTo(104,302);g.lineTo(1122,112);g.lineTo(1122,592);g.lineTo(104,330);g.closePath();g.fill()
 dust(g,30,(i,u)=>{let v=rnd(i+20),x=near(240,1110,v);return [x+12*sin(t*.3+i),near(316,352,v)+(rnd(i+60)-.5)*near(60,400,v)-26*u,.5*sin(PI*u)]},'255,246,220')
 for(let [x,y] of [[63,1251],[115,1245],[180,1240],[232,1241],[290,1234],[355,1232],[402,1236],[457,1230],[513,1230]])glow(g,x+6,y,11,'255,240,206',.09+.24*f)},
otter(g,im,s,t){ // green, and then nothing, and then green
 let u=t%5,on=u<1.6?sin(PI*u/1.6):0
 inside(g,[[0,958],[1122,958],[1122,1108],[470,1108],[470,1402],[0,1402]],()=>ripple(g,im,s,-6,958,1134,444,1.7,.9,.09))
 inside(g,[[470,1262],[1122,1250],[1122,1402],[470,1402]],()=>ripple(g,im,s,464,1250,664,152,2,.9,.09))
 // while it's out, the water and the sky from right beside it
 g.globalAlpha=1-on;g.drawImage(piece(im,s,'dark water',596,959,76,150,true),513,959,76,150);g.drawImage(piece(im,s,'dark sky',590,908,34,34),534,910,34,34);g.globalAlpha=1
 glow(g,551,926,26,'70,240,130',.6*on);breathe(g,im,s,'otter',440,1080,690,184,.013,4.2);blink(g,t,961,1143.5,5.4,4.6,'#56473c',7.3,4)
 ;[[440,56],[550,86],[746,103],[459,158],[286,220],[931,140],[941,331],[648,393],[100,444],[540,279],[1050,448],[651,501]].forEach(([x,y],i)=>star(g,x,y,i))},
moles(g,im,s,t){ // a cloud, and then not
 g.fillStyle=`rgba(58,48,26,${.13*(.5-.5*cos(t*2*PI/13))})`;g.fillRect(0,0,1122,1402);blink(g,t,343.2,1030.6,4.6,4.4,'#4b3c2e',5.3,1);blink(g,t,185.6,1040,4.4,4.2,'#5a472f',8.9,5);glow(g,190,1036,12,'255,246,208',.5*max(0,sin(t*2*PI/13))**6)},
parrot(g,im,s,t){ // he's at the good part
 glow(g,690,1090,300,'255,214,140',.05+.02*sin(t*1.7));dust(g,14,(i,u)=>[640+190*rnd(i+20)+8*sin(t*.4+i),1170-110*u,.5*sin(PI*u)],'255,230,170',1.2);blink(g,t,867,1064.5,5,4.6,'#746f36',6.1,3)
 let u=(t+2)%8.7;if(u<.9)breathe(g,im,s,'parrot',838,1030,86,80,.02,.9)},
guineapig(g,im,s,t){ // the lights come on one at a time. nobody's told them either
 let n=floor(t%46/2.9);[[955,568],[973.5,568],[992.5,568],[1011.5,568],[1031,568],[932.5,596],[951.5,596],[970.5,596],[994,596],[1012.5,596],[1031,596]].forEach(([x,y],i)=>{if(i<n){glow(g,x,y,32,'255,196,120',.42);let q=g.createRadialGradient(x-1,y-1,1,x,y,8);q.addColorStop(0,'#fffdf2');q.addColorStop(.6,'#ffefc4');q.addColorStop(1,'#f5cf94');g.fillStyle=q;g.beginPath();g.arc(x,y,7.8,0,7);g.fill()}});if(n>1)glow(g,980,960,420,'255,206,150',.012*min(n,11))
 if((t+2)%7<3)breathe(g,im,s,'guineapig',268,884,48,44,.035,.34);blink(g,t,281,895.4,4.8,4.8,'#a06d4e',5.2,2)},
newt(g,im,s,t){ // wing tip, belly, tower
 inside(g,[[0,1236],[470,1188],[492,1236],[596,1330],[596,1402],[0,1402]],()=>ripple(g,im,s,-6,1186,620,216,1.8,1.6,.07));let u=t%1.5;if(u<.3)glow(g,905,226,34,'255,70,52',.95*sin(PI*u/.3));if((t+.7)%1.5<.12)glow(g,28,192,26,'255,255,255',.95)
 let v=t%6;if(v<.5)glow(g,326,1042,15,'255,255,240',.9*sin(PI*v/.5));else if(v>3&&v<3.5)glow(g,326,1042,15,'120,255,170',.9*sin(PI*(v-3)/.5));breathe(g,im,s,'newt',756,900,190,140,.006,3.4)},
dormouse(g,im,s,t){ // not a sound
 inside(g,[[103,520],[114,520],[119,840],[106,840]],()=>ripple(g,im,s,96,516,30,330,1.6,1.1,.05));dust(g,24,(i,u)=>{let v=rnd(i+20),x=near(270,1110,v);return [x,near(1056,near(690,775,rnd(i+60)),(x-250)/872)-8*u,.75*sin(PI*u)]},'255,255,240',1.5);breathe(g,im,s,'dormouse',112,996,164,60,.05,4.4)},
socks(g,im,s,t){sway(g,im,s,'socks',224,986,384,196,9,2.9,1.1);ripple(g,im,s,-4,1231,1130,19,1.8,1.2,.4,2)},
bat(g,im,s,t){ // and the shadow does it too
 sway(g,im,s,'bat',536,354,246,344,6,4.7,.3);sway(g,im,s,'shadow',716,498,170,300,6,4.7,.3)},
sheep(g,im,s,t){ // two hundred and eleven. two hundred and twelve
 blink(g,t,164,1058.5,8.6,8.6,'#5b5a54',11.3,6);blink(g,t,270.5,1058.5,8.6,8.6,'#646966',11.3,6)
 if(t%2>1){let q=g.createRadialGradient(893.6,1015.4,5,893.6,1015.4,17);q.addColorStop(0,'#2b2a2a');q.addColorStop(1,'#2b2a2a00');g.fillStyle=q;g.fillRect(876,998,35,35)}else glow(g,893.6,1015.4,22,'255,60,44',.4)
 let u=(t+5)%10;if(u<.06||u>.15&&u<.21){g.fillStyle='#08121a55';g.fillRect(0,0,1122,1402)}},
pigeon(g,im,s,t){ // he gets it, in the end
 inside(g,[[480,890],[776,860],[776,900],[892,900],[892,862],[1122,890],[1122,930],[1000,944],[880,946],[640,940]],()=>ripple(g,im,s,470,860,660,90,1.6,2.1,.13,2));g.lineCap='round';for(let i=0;i<10;i++){let v=(rnd(i)+t*(1.6+rnd(i+3)))%1,x=near(826,814,v)+(rnd(i+9)-.5)*7;g.strokeStyle=`rgba(244,247,250,${.3+.4*rnd(i+6)})`;g.lineWidth=1.3;g.beginPath();g.moveTo(x,near(828,896,v));g.lineTo(x-1.4,near(828,896,v)+13);g.stroke()}
 g.strokeStyle='#eef2f470';for(let i=0;i<2;i++){let v=(t*.8+i/2)%1;g.globalAlpha=1-v;g.beginPath();g.ellipse(816,905,14+34*v,3+7*v,0,0,7);g.stroke()}g.globalAlpha=1
 if(t%3.9<.16||t%3.9>.3&&t%3.9<.44)g.drawImage(piece(im,s,'peck',288,1128,96,64),289,1131.5,96,64);let v=t%7;if(v<.8)glow(g,near(262,320,v/.8),1122,20,'255,246,190',.8*sin(PI*v/.8))},
ferry(g,im,s,t){ // and back
 inside(g,[[0,800],[1536,800],[1536,848],[1240,848],[980,916],[980,1024],[0,1024]],()=>ripple(g,im,s,-6,786,1548,238,2.4,1.1,.12));inside(g,[[980,938],[1420,938],[1420,850],[1536,850],[1536,1024],[980,1024]],()=>ripple(g,im,s,974,850,570,174,2.2,1.1,.12));inside(g,[[1300,752],[1536,752],[1536,792],[1300,792]],()=>ripple(g,im,s,1290,752,252,40,2.4,3.1,.2,2))
 breathe(g,im,s,'keeping up',990,830,440,112,.02,3.8);blink(g,t,1323.5,869.6,3.6,3.2,'#8a705a',6.9,2);sway(g,im,s,'ferry socks',1180,474,190,66,3.4,2.3,1);sway(g,im,s,'ferry spider',1330,612,100,88,2.6,3.9);sway(g,im,s,'ferry bat',818,533,86,46,1.3,4.3)
 for(let i=0;i<13;i++){let x=[340,415,489,562,658,737,810,879,936,1016,1090,1140,1196][i];glow(g,x,713,38,'255,208,110',.05+.05*sin(t*(1+rnd(i))+i))}star(g,286,113,1);star(g,1260,144,4)},
everybody(g,im,s,t){ripple(g,im,s,-4,597,1544,62,2.2,.9,.24,2);inside(g,[[0,655],[1536,655],[1536,700],[0,700]],()=>ripple(g,im,s,-6,655,1548,45,3.2,1.2,.17,2))}
}
let film=false,job=null
const WIDE=new Set(['everybody','ferry'])
const alive=(g,im,k,t)=>{t0=t;let s=im.naturalWidth/(WIDE.has(k)?1536:1122);g.lineJoin='round';LIVE[k]?.(g,im,s,t);g.globalAlpha=1}

/* ---- the one or two paintings on the screen, and only while they are */
const shown=new Map(),pics=new Map(),began=performance.now()/1e3
let raf=0,away=false
function tick(){
 raf=0
 if(away||!shown.size||G.reading()||$('#frame.over'))return
 let moving=false
 let t=performance.now()/1e3-began
 for(let c of shown.keys()){
  let pic=pics.get(c)
  if(!pic?.naturalWidth||!pic.complete||still.matches&&c.dataset.live!=='snail')continue
  if(!window.IntersectionObserver){
   let r=c.getBoundingClientRect()
   if(r.bottom<=0||r.top>=innerHeight)continue
  }
  moving=!still.matches
  let k=c.dataset.live,w=WIDE.has(k)?1536:1122,h=WIDE.has(k)?1024:1402,r=c.clientWidth;if(!r)continue
  let d=min(devicePixelRatio||1,2),n=Math.round(r*d);if(c.width!==n){c.width=n;c.height=Math.round(n*h/w)}
  let g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(c.width/w,c.height/h);alive(g,pic,k,t)
 }
 if(moving)raf=requestAnimationFrame(tick)
}
const wake=()=>{if(!raf)raf=requestAnimationFrame(tick)}
if(!window.IntersectionObserver)addEventListener('scroll',wake,{passive:true})
addEventListener('resize',wake)
if($('canvas[data-live="snail"]'))setInterval(()=>{
 if(still.matches&&!away)wake()
},60000)
document.querySelectorAll('canvas[data-live]').forEach(c=>{let im=c.parentNode.querySelector('img');if(c.dataset.live==='snail'){parts=new Image;parts.onload=wake;parts.src='/offduty/pic/snail-parts.png'}
 if(window.IntersectionObserver)new IntersectionObserver(e=>{let on=e[e.length-1].isIntersecting;if(on)shown.set(c,im)
else{shown.delete(c);c.width=c.height=1}
wake()}).observe(c);else shown.set(c,im);
 // an img with a srcset reports a size that isn't its own, so what moves is cut from a plain copy of the same file
 let copy=new Image,again=()=>{let u=im.currentSrc||im.src;if(copy.src!==u){copy.src=u}};copy.onload=()=>{pics.set(c,copy);cut.clear();wake()};if(im.complete&&im.naturalWidth)again();im.addEventListener('load',again)})
still.onchange=()=>{document.querySelectorAll('canvas[data-live]').forEach(c=>{c.width=c.width});wake()}
wake()
window.OFFDUTY={draw:(g,im,k,t)=>{
 let was=film
 film=true
 try{alive(g,im,k,t)}finally{film=was}
}}

const me=document.body.dataset.name;if(!me){G.nap(()=>{away=true},()=>{away=false;wake()});return}

/* ---- the back of the painting: the board, the wire, the label, and whatever somebody wrote there in pencil */
const words=JSON.parse($('#words').textContent),wide=WIDE.has(me),W=wide?1536:1122,H=wide?1024:1402
function back(g,v){
 g.fillStyle='#bd9668';g.fillRect(0,0,W,H)
 for(let i=0;i<150;i++){let y=rnd(i)*H,a=3+9*rnd(i+3);g.strokeStyle=`rgba(${rnd(i+5)>.5?'82,48,20':'238,206,160'},${.05+.09*rnd(i+1)})`;g.lineWidth=.8+2.4*rnd(i+2);g.beginPath();g.moveTo(-5,y);g.bezierCurveTo(W*.3,y+a,W*.6,y-a,W+5,y+a*.6);g.stroke()}
 for(let i=0;i<9;i++){let side=i%4,p=rnd(i+40),x=side<2?p*W:side===2?8:W-8,y=side<2?(side?H-8:8):p*H;g.fillStyle=words.paint[i%words.paint.length]+'c0';g.beginPath();g.ellipse(x,y,side<2?30+60*rnd(i+7):9+8*rnd(i),side<2?9+8*rnd(i):30+60*rnd(i+7),0,0,7);g.fill()}
 g.strokeStyle='#4a3520';g.lineWidth=12;g.globalAlpha=.4;g.strokeRect(0,0,W,H);g.globalAlpha=1
 let hy=wide?120:190;for(let x of [W*.14,W*.86]){g.fillStyle='#8d8f92';g.strokeStyle='#5d5f63';g.lineWidth=2;g.beginPath();g.rect(x-17,hy-26,34,52);g.fill();g.stroke();g.fillStyle='#3d3f42';for(let d of [-15,15]){g.beginPath();g.arc(x,hy+d,4,0,7);g.fill()}g.strokeStyle='#a4a7ab';g.lineWidth=7;g.beginPath();g.arc(x+(x<W/2?25:-25),hy,17,0,7);g.stroke()}
 g.strokeStyle='#6e7074';g.lineWidth=3.4;g.beginPath();g.moveTo(W*.14+40,hy);g.quadraticCurveTo(W/2,hy-(wide?90:130),W*.86-40,hy);g.stroke()
 // the label
 let lw=wide?560:600,lh=196;g.save();g.translate(wide?66:62,H-lh-(wide?52:66));g.rotate(-.017);g.fillStyle='#0002';g.fillRect(5,7,lw,lh);g.fillStyle='#f4ecd9';g.fillRect(0,0,lw,lh);g.strokeStyle='#a5402f';g.lineWidth=2.5;g.strokeRect(11,11,lw-22,lh-22)
 g.fillStyle='#8c3324';g.textBaseline='alphabetic';g.textAlign='left';g.font='500 22px Jost,Futura,system-ui,sans-serif';g.fillText(words.label,32,49);g.textAlign='right';g.fillText(words.no,lw-32,49);g.textAlign='left';g.fillStyle='#2a2420';g.font='italic 50px Georgia,serif';g.fillText(words.name,31,106,lw-62);g.font='400 25px Jost,Futura,system-ui,sans-serif';g.fillText(words.place,32,145,lw-64);g.fillStyle='#6b5c4c';g.font='400 21px Jost,Futura,system-ui,sans-serif';g.fillText('pointcast.xyz/offduty',32,174);g.restore()
 // the pencil
 let [to,by,note]=v||['','',''];g.fillStyle='#2f2a29';g.globalAlpha=.9
 let top=wide?210:315,x=wide?145:115,mw=W-2*x,room=H-(wide?285:305)-top
 let rows=[],f=60,labels=(to?70:0)+(by?70:0)
 let rtl=G.way(note)==='rtl',a=G.letters(note)
 g.direction=rtl?'rtl':'ltr'
 g.textAlign=rtl?'right':'left'
 g.textBaseline='alphabetic'
 // as many letters on a line as really fit, broken at a space when there is one
 let fill=wide=>{
  let rows=[]
  for(let i=0;i<a.length;){
   let j=i,space=-1
   while(j<a.length&&g.measureText(a.slice(i,j+1).join('')).width<=wide){
    if(a[j]===' ')space=j
    j++
   }
   if(j<a.length&&a[j]!==' '&&space>i)j=space
   j=max(i+1,j)
   rows.push(a.slice(i,j).join(''))
   i=j
   while(a[i]===' ')i++
  }
  return rows
 }
 for(;f>=12;f-=2){
  g.font='italic '+f+'px Georgia,serif'
  rows=fill(mw)
  if(rows.length*f*1.36+labels<=room)break
 }
 // nobody leaves one word on a line by itself on purpose
 for(let w=mw;rows.length>1&&w>mw*.5;w-=mw*.03){let r=fill(w);if(r.length>rows.length)break;rows=r}
 let X=rtl?W-x:x,y=top+(room-rows.length*f*1.36-labels)/2
 function name(prefix,s){
  g.save()
  g.direction='ltr'
  g.font='italic 48px Georgia,serif'
  g.fillText(prefix+'\u2068'+s+'\u2069',X,y+49,mw)
  g.restore()
  y+=70
 }
 if(to)name(T.for,to)
 for(let r of rows){
  g.fillText(r,X,y+f,mw)
  y+=f*1.36
 }
 if(by)name(T.from,by)
 g.globalAlpha=1;g.direction='ltr';g.textAlign='left'
}

/* ---- the page of one painting */
const img=$('#front img'),B=$('#back canvas'),frame=$('#frame'),turn=$('#turn'),say=$('#say'),info=$('#status'),box=$('#link'),desk=$('#desk'),bad=$('#bad'),clip=$('#film')
let v=null,over=false,file=null,draft=null
const reverse=$('#back')
reverse.setAttribute('role','img')
reverse.setAttribute('aria-label',[words.label,words.no,words.name,words.place].join('. '))
turn.removeAttribute('aria-pressed')
let phone
if(me==='dog'){
 phone=document.createElement('button')
 phone.id='payphone'
 phone.setAttribute('aria-label',es?'hacer sonar el teléfono':'ring the phone')
 phone.onclick=e=>{
  e.stopPropagation()
  ring()
  $('#line').textContent=T.rang
 }
 frame.append(phone)
}
const ok=(s,n)=>typeof s==='string'&&s.length<=n*20&&s===s.trim()&&G.letters(s).length<=n&&!/[\ud800-\udfff\p{Cc}\u2028-\u202e\u2066-\u2069]/u.test(s)&&(!s||/[^\s\p{Cf}\p{M}]/u.test(s))
const valid=x=>Array.isArray(x)&&x.length===3&&ok(x[0],14)&&ok(x[1],14)&&ok(x[2],120)&&!!x.join('')
function face(){
 let note=v||draft
 frame.classList.toggle('over',over)
 turn.textContent=over?T.front:T.turn
 $('#front').setAttribute('aria-hidden',over)
 reverse.setAttribute('aria-hidden',!over)
 if(phone)phone.hidden=over
 say.textContent=over&&note?[
  note[0]&&T.for+'\u2068'+note[0]+'\u2069',
  note[2],
  note[1]&&T.from+'\u2068'+note[1]+'\u2069'
 ].filter(Boolean).join('\n'):v?T.there:''
 if(over)paintBack()
 else wake()
}
function paintBack(){let d=min(devicePixelRatio||1,2),n=Math.round(B.clientWidth*d);if(!n)return;B.width=n;B.height=Math.round(n*H/W);let g=B.getContext('2d');g.scale(n/W,n/W);back(g,v||draft)}
turn.onclick=()=>{
 over=!over
 face()
 if(document.activeElement!==turn&&frame.getBoundingClientRect().top<0)
  frame.scrollIntoView({block:'start'})
}
frame.onclick=()=>turn.click()
function load(){
 if(desk.open)desk.close()
 job?.abort()
 forget()
 clearLink()
 v=null;over=false;bad.textContent=''
 if(location.hash.length>1){try{let x=G.read();if(!valid(x))throw 0;v=x}catch{bad.textContent=T.broken}}
 document.body.classList.toggle('sent',!!v);$('#write').textContent=v?T.one:T.write;turn.classList.toggle('go',!!v);$('#write').classList.toggle('go',!v);face()
}
addEventListener('hashchange',load)
const forget=()=>{file=null;clip.textContent=T.film}
$('#write').onclick=()=>{if(v){location.href=(es?'/es':'')+'/offduty/';return}$('#oops').textContent='';desk.showModal()}
G.fit(desk)
$('#close').onclick=()=>desk.close()
desk.addEventListener('close',()=>{
 job?.abort()
 if(!v){
  let x=take()
  draft=valid(x)?x:null
  if(over)face()
 }
 wake()
})
const F=['#to','#by','#note'].map($),take=()=>F.map(e=>e.value.trim().replace(/\s+/g,' '))
function clearLink(){
 $('#sent').replaceChildren()
 box.hidden=true
 box.value=''
 $('#oops').textContent=''
}
F.forEach(e=>e.oninput=()=>{
 job?.abort()
 forget()
 clearLink()
})
$('#send').onclick=()=>{
 let x=take();if(x.join('')&&!valid(x)){$('#oops').textContent=T.short;return}
 let hash=x.join('')?G.write(x):''
 if(hash.length>4096){$('#oops').textContent=T.short;return}
 let u=location.origin+(es?'/es':'')+'/offduty/'+me+'/'+(hash?'#'+hash:'')
 G.send(u,{info:$('#sent'),box})
}
/* ---- twelve seconds of it, and then it's turned over */
const whole=async()=>{let i=new Image;i.src='/offduty/pic/'+me+'.jpg';await i.decode();return i}
const seconds=12,ease=x=>{x=max(0,min(1,x));return x*x*(3-2*x)}
function frameAt(g,t,x,photo,backing){
 let c=g.canvas,w=c.width,h=c.height;g.setTransform(1,0,0,1,0,0);g.fillStyle=words.wall;g.fillRect(0,0,w,h)
 let note=x.join(''),a=note?ease((t-6.6)/1.1):0,flip=cos(a*PI),z=w/W*(wide?.94:.9)*(1+.05*ease(t/7)*(1-a)),lift=1-.12*sin(a*PI)
 g.save();g.translate(w/2,h*(wide?.46:.5));g.shadowColor='#0009';g.shadowBlur=w*.045;g.shadowOffsetY=w*.02;g.scale(z*max(.004,Math.abs(flip))*lift,z*lift);g.fillStyle='#2b241c';g.fillRect(-W/2-9,-H/2-9,W+18,H+18);g.shadowColor='transparent';g.beginPath();g.rect(-W/2,-H/2,W,H);g.clip();g.translate(-W/2,-H/2)
 if(flip>0){
  g.drawImage(photo,0,0,W,H)
  window.OFFDUTY.draw(g,photo,me,t+1.2)
 }else g.drawImage(backing,0,0,W,H)
 g.restore()
}
function sound(rate=48000){ // a room, or the weather. it's all made here
 let n=rate*seconds,A=new Float32Array(n),S=words.sound,l=0,h=0,b=0,r=7
 for(let i=0;i<n;i++){r=(r*16807)%2147483647;let q=r/1073741823.5-1,t=i/rate;l+=(q-l)*S.dark;h+=(l-h)*S.light;b+=(q-b)*.003
  let s=(l-h)*S.noise*(1+S.swell*sin(t*S.slow*2*PI))+b*S.low*6+S.hum*(sin(t*2*PI*S.pitch)+.4*sin(t*4*PI*S.pitch));A[i]=s}
 for(let [every,at,hz,loud,len] of S.ticks)for(let t=at;t<seconds;t+=every){let a=floor(t*rate),m=floor(len*rate*5);for(let j=0;j<m&&a+j<n;j++){let u=j/rate;A[a+j]+=loud*min(1,u*900)*Math.exp(-u/len)*(sin(2*PI*hz*u)+.5*sin(2*PI*hz*1.51*u))}}
 for(let i=0;i<n;i++)A[i]=max(-.9,min(.9,A[i]*min(1,i/rate*2,(n-i)/rate*1.4)));return A
}
async function share(f){ // the phone's own sheet if it takes files, a download if it doesn't
 try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e.name==='AbortError')return}
 let a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)
}
clip.onclick=async()=>{
 if(job){job.abort();return}if(file){share(file);return}
 let x=desk.open?take():v||['','',''];if(x.join('')&&!valid(x)){$('#oops').textContent=T.short;return}
 clearLink()
 let w=job=new AbortController,out=$('#sent')
 w.clock=new Date
 $('#send').disabled=true
 F.forEach(e=>e.readOnly=true)
 clip.textContent=T.stop+' · 0%'
 try{
  let M=await import('/weightless/movie.js'),size=wide?{width:1080,height:720,fps:30}:{width:864,height:1080,fps:30},s=null;let photo=await whole();await document.fonts?.ready
  if(me==='snail')await parts.decode()
  if(w.signal.aborted)return
  let bk=document.createElement('canvas')
  bk.width=wide?1152:864
  bk.height=Math.round(bk.width*H/W)
  let g=bk.getContext('2d')
  g.scale(bk.width/W,bk.width/W)
  back(g,x)
  try{s=audio(sound())}catch{s=null}
  if(!(await M.canFilm({...size,sound:s})).ok)s=null
  if(!s&&!(await M.canFilm({...size,sound:false})).ok)throw 0
  let r=await M.film({...size,seconds,sound:s,signal:w.signal,bitrate:5200000,draw:(c,t)=>frameAt(c,t,x,photo,bk),onProgress:p=>clip.textContent=T.stop+' · '+Math.round(p*100)+'%'})
  if(!w.signal.aborted){file=new File([r.blob],'off-duty-'+me+'.mp4',{type:'video/mp4'});if(!s)out.textContent=T.silent}
 }catch{if(!w.signal.aborted)out.textContent=T.none}
 finally{
  job=null
  $('#send').disabled=false
  F.forEach(e=>e.readOnly=false)
  clip.textContent=file?T.give:T.film
  wake()
 }
}
function audio(a){let C=window.OfflineAudioContext||window.webkitOfflineAudioContext,c=new C(2,a.length,48000),b=c.createBuffer(2,a.length,48000),d=b.getChannelData(1);b.getChannelData(0).set(a);for(let i=0;i<a.length;i++)d[i]=a[max(0,i-310)]*.96;return b}
/* ---- on the wall of a phone */
$('#keep').onclick=async()=>{
 let b=$('#keep'),was=b.textContent
 b.textContent=T.wait
 b.disabled=true
 info.replaceChildren()
 try{
  let photo=await whole(),c=document.createElement('canvas'),w=c.width=1290,h=c.height=2796,g=c.getContext('2d'),q=g.createRadialGradient(w*.5,h*.6,100,w*.5,h*.6,1700);q.addColorStop(0,words.wall);q.addColorStop(1,words.dim);g.fillStyle=q;g.fillRect(0,0,w,h)
  let pw=wide?1170:1010,ph=pw*H/W,x=(w-pw)/2,y=h*.585-ph/2;g.shadowColor='#000b';g.shadowBlur=70;g.shadowOffsetY=34;g.fillStyle='#2b241c';g.fillRect(x-11,y-11,pw+22,ph+22);g.shadowColor='transparent';g.drawImage(photo,x,y,pw,ph)
  let f=await new Promise(r=>c.toBlob(r,'image/jpeg',.9))
  if(!f)throw 0
  let jpg=new File([f],'off-duty-'+me+'.jpg',{type:'image/jpeg'})
  let pic=new Image,save=document.createElement('button'),done=document.createElement('button')
  pic.alt=img.alt
  let reader=new FileReader()
  reader.onload=()=>pic.src=reader.result
  reader.onerror=()=>pic.src=c.toDataURL('image/jpeg',.9)
  reader.readAsDataURL(jpg)
  pic.style.cssText='display:block;width:min(100%,220px);margin:10px auto;-webkit-touch-callout:default'
  save.textContent=T.give
  save.onclick=()=>share(jpg)
  done.textContent=es?'cerrar':'close'
  done.onclick=()=>{info.replaceChildren();b.focus()}
  info.append(save,' ',done,pic,T.saved)
  requestAnimationFrame(()=>{
   save.focus()
   save.scrollIntoView({block:'center'})
  })
 }catch{
  info.textContent=es?'no se pudo preparar el fondo. inténtalo otra vez.':'couldn’t make the wallpaper. please try again.'
 }finally{
  b.disabled=false
  b.textContent=was
 }
}
/* ---- it can be heard, if somebody asks */
let ac,src,bell
const hear=$('#hear')
hear.removeAttribute('aria-pressed')
function endRing(){
 G.close(bell)
 bell=null
 if(!ac)G.loud(false)
}
function hush(){
 try{src?.stop()}catch{}
 src=null
 G.close(ac)
 ac=null
 endRing()
 hear.textContent=T.on
}
function retry(){
 hush()
 hear.textContent=es?'reintentar':'retry sound'
}
hear.onclick=()=>{
 if(ac||bell){hush();return}
 try{
  G.loud(true)
  let ctx=ac=new(window.AudioContext||window.webkitAudioContext)
  let a=sound(ctx.sampleRate),n=a.length,x=floor(ctx.sampleRate*.8)
  let b=ctx.createBuffer(1,n-x,ctx.sampleRate),d=b.getChannelData(0)
  for(let i=0;i<n-x;i++)d[i]=a[i+floor(x/2)]
  src=ctx.createBufferSource()
  src.buffer=b
  src.loop=true
  let g=ctx.createGain()
  g.gain.value=1.6
  src.connect(g).connect(ctx.destination)
  src.start()
  let check=()=>{
   if(ac!==ctx)return
   if(ctx.state==='running')hear.textContent=T.off
   else retry()
  }
  ctx.resume().then(check,check)
  setTimeout(check,1000)
 }catch{retry()}
}
function ring(){
 if(bell||away)return
 try{
  G.loud(true)
  let c=bell=new(window.AudioContext||window.webkitAudioContext),n=c.currentTime
  let finish=()=>{
   if(c!==bell)return
   endRing()
   if(!ac)hear.textContent=T.on
  }
  c.resume().catch(finish)
  hear.textContent=T.off
  for(let k=0;k<2;k++)for(let i=0;i<22;i++){
   let o=c.createOscillator(),g=c.createGain()
   o.frequency.value=i%2?1240:1480
   o.type='triangle'
   g.gain.value=.05
   o.connect(g).connect(c.destination)
   o.start(n+k*1.9+i*.045)
   o.stop(n+k*1.9+i*.045+.04)
  }
  setTimeout(finish,4500)
 }catch{
  endRing()
  if(!ac)hear.textContent=T.on
 }
}
G.nap(()=>{away=true;job?.abort();hush()},()=>{away=false;wake();if(over)paintBack()})
addEventListener('resize',()=>{if(over)paintBack()})
load();document.fonts?.load('500 22px Jost').then(()=>{if(over)paintBack()})
window.OFFDUTY.film=(g,t,x,photo,b)=>frameAt(g,t,x||['','',''],photo,b);window.OFFDUTY.back=back;window.OFFDUTY.seconds=seconds
})()
