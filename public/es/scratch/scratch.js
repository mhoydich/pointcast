/* A card you scratch with a coin to find out somebody’s news: pointcast.xyz/scratch/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),main=$('main'),edit=$('aside'),card=$('#card'),act=$('#action'),make=$('#make'),say=$('#say'),view=$('#view'),pick=$('select'),inputs=[...document.querySelectorAll('input[dir]')],
ideas=`haz la maleta. nos vamos al lago.
nos mudamos
es niña
es niño
me dieron el trabajo
ya nos dieron las llaves
dicen que podemos llevar al perro
el viernes vuelvo a casa
vamos a tener un gatito
el libro ya tiene portada
entraste al equipo
me aceptaron en mi primera opción
ya vaciamos la última caja
encontramos tus llaves
el barco va a llevar tu nombre
terminé el primer borrador
al final sí habrá obra en la escuela
me dieron el papel
nos vamos a acampar
vas a ser tío
vas a ser tía
eligieron tu dibujo
aprobé el examen de manejo
están pasando nuestra canción en la radio
por fin tenemos patio
el viejo piano vuelve a casa
me mudo a la casa de al lado
nos vamos en el tren de noche
viene toda la clase
vas a ver nieve
te guardaron un lugar
tu paquete llegó antes de tiempo
la banda se vuelve a juntar
alcancé el último tren
ya está lista la casa del árbol
puedes quedarte con el cachorro
estoy en la puerta de tu casa
ya salió el primer tomate del huerto
nos dieron el departamento
voy a estar ahí para tu cumpleaños`.split('\n'),
titles=['puerta de entrada','ventana de noche','paquete','maleta','vela de cumpleaños','sobre sencillo'],
B='#193952',R='#c54533',P='#fff0ce',G='#f3c780',
pi=Math.PI,min=Math.min,max=Math.max,abs=Math.abs,cl=x=>max(0,min(1,x)),rand=s=>()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296),
X=150,Y=312,W=500,H=244,D=860,reduce=matchMedia('(prefers-reduced-motion: reduce)')
function surface(w=1600,h=D*2){
 let a=document.createElement('canvas')
 a.width=w;a.height=h
 return a.getContext('2d')
}
function rect(c,x,y,w,h,f,r=0,s,l=3){
 c.beginPath();c.roundRect(x,y,w,h,r);fill(c,f,s,l)
}
function fill(c,f,s,l){
 if(f){c.fillStyle=f;c.fill()}
 if(s){c.strokeStyle=s;c.lineWidth=l;c.stroke()}
}
function line(c,d,s=B,l=4,f){
 let p=new Path2D(d)
 if(f){c.fillStyle=f;c.fill(p)}
 if(s){c.lineWidth=l;c.strokeStyle=s;c.stroke(p)}
}
function dot(c,x,y,r,f){c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,pi*2);c.fill()}
function grad(c,x,y,u,v,...a){
 let g=c.createLinearGradient(x,y,u,v)
 a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f))
 return g
}
function txt(c,t,x,y,n,f=B,w=600,k=''){
 c.font=k+' '+n+'px Georgia,serif';c.textAlign='center';c.fillStyle=f
 c.direction=GIFT.way(t)
 c.fillText(t,x,y,w)
}
function grain(c,n,s=45){
 let a=c.getImageData(0,0,c.canvas.width,c.canvas.height),d=a.data,r=rand(s)
 for(let i=0;i<d.length;i+=4){
 let v=n*(r()-.5)
 for(let j=i;j<i+3;j++)d[j]+=v
 }
 c.putImageData(a,0,0)
}
function star(c,x,y,n,f){
 c.save();c.translate(x,y);c.scale(n/16,n/16)
 line(c,'M0 -22Q2 -2 16 0Q2 2 0 22Q-2 2 -16 0Q-2 -2 0 -22',0,0,f);c.restore()
}
function mirror(c,fn){
 for(let i of [1,-1]){c.save();if(i<0){c.translate(800,0);c.scale(-1,1)}fn(i);c.restore()}
}
function sprig(c,x,y,a,k=1,f=B,g=R){
 c.save();c.translate(x,y);c.rotate(a);c.scale(k,k)
 line(c,'M0 0Q-20 -43 2 -98',f,4)
 line(c,'M-7 -17Q-45 -22 -42 -54Q-11 -46 -7 -17M-7 -35Q30 -40 26 -73Q-6 -63 -7 -35M-7 -63Q-37 -72 -32 -95Q-9 -90 -7 -63',0,0,f)
 line(c,'M3 -88Q-20 -94 -11 -123L0 -114L10 -131L16 -110L31 -118Q29 -89 3 -88',0,0,g)
 dot(c,-37,-70,5,g);dot(c,22,-80,4,g)
 c.restore()
}
function words(c,t){
 let rows,n
 for(n=84;n>=28;n-=2){
 c.font=n+'px Georgia,serif'
 rows=['']
 for(let word of t.split(/\s+/)){
 let j=rows.length-1,v=(rows[j]+' '+word).trim()
 if(c.measureText(v).width<=454)rows[j]=v
 else{
 if(rows[j])rows.push('')
 for(let u of GIFT.letters(word)){
 let h=rows.length-1
 if(c.measureText(rows[h]+u).width>454)rows.push(u)
 else rows[h]+=u
 }
 }
 }
 if(rows.length*n<=195)break
 }
 if(rows.length>1&&n>=28)for(let w=440;w>150;w-=12){ // lines of about the same length, never one word alone
 let fit=['']
 for(let v of t.trim().split(/\s+/)){let j=fit.length-1,s=(fit[j]+' '+v).trim();if(fit[j]&&c.measureText(s).width>w)fit.push(v);else fit[j]=s}
 if(fit.length>rows.length||fit.some(s=>c.measureText(s).width>w))break
 rows=fit
 }
 n=min(n,194/rows.length)
 rows.forEach((s,i)=>txt(c,s,400,434+n*(i-(rows.length-1)/2+.3),n,B,456))
}
function art(c,[t,k,f,a],p){
 c.lineJoin=c.lineCap='round'
 rect(c,0,0,800,D,P,9)
 rect(c,23,23,754,814,0,6,B,3)
 rect(c,32,32,736,796,0,3,R,1.5)
 mirror(c,()=>{
 for(let y of [56,804]){
 star(c,56,y,15,R)
 for(let j=1;j<6;j++)dot(c,60+j*16,y,3,B)
 }
 for(let y of [153,707])star(c,71,y,11,B)
 for(let y of [260,603])star(c,60,y,7,R)
 for(let y of [337,522])dot(c,59,y,4,B)
 })
 function box(x,y,w,h,f,r=0,s,l){rect(c,x,y,w,h,f,r,s,l)}
 function path(d,f,s,l){line(c,d,s||0,l,f)}
 if(k==0||k==1){
 let door=k==0
 path('M96 677V246A304 176 0 0 1 704 246V677Z',B)
 path('M112 654V246A288 160 0 0 1 688 246V654Z',door?R:B,P,4)
 if(door){
 path('M142 256A258 140 0 0 1 658 256Z',P,B,6)
 for(let i=-3;i<=3;i++){
 let h=i*.4
 line(c,'M400 257L'+(400+258*Math.sin(h))+' '+(257-140*Math.cos(h)),B,6)
 }
 path('M318 256A82 48 0 0 1 482 256Z',R,B,5)
 box(114,279,572,382,B)
 c.save();c.translate(114,0);c.scale(1-.9*p,1);c.transform(1,p*.069,0,1,0,0)
 box(0,279,572,380,R,1,P,4)
 box(172,592,225,38,B,7,P,3)
 line(c,'M200 607H370',P,4)
 dot(c,544,577,19,B);dot(c,540,572,12,P)
 c.restore()
 if(p>.3)for(let i=0;i<5;i++)star(c,240+i*83,607+(i%2)*19,10*p,P)
 }else{
 path('M116 643V246A284 155 0 0 1 684 246V643Z',B,P,4)
 dot(c,427,177,57,P);dot(c,448,158,55,B)
 for(let [x,y] of [[305,199],[535,162],[365,136],[488,250],[230,238],[580,228]])star(c,x,y,10,P)
 mirror(c,()=>{
 c.translate(125,47*p);c.scale(1-.49*p,1-.073*p);c.translate(-125,0)
 path('M134 651V235Q141 155 265 116Q265 357 155 421Q230 514 223 651Z',R,P,4)
 line(c,'M183 198Q210 302 153 393M170 490L188 641M128 422H168',P,6)
 })
 box(218,579,362,14,P)
 path('M479 667Q478 618 511 623L510 594L529 609L552 608L570 590L568 632Q585 649 585 667Z',B,P,3)
 line(c,'M499 652Q435 670 423 631Q420 607 387 617',P,6)
 dot(c,531,630,3,P);dot(c,548,630,3,P)
 }
 box(76,667,648,24,door?B:R,4,B,4)
 box(98,694,604,10,B)
 if(door)mirror(c,()=>{sprig(c,103,611,-.18,.78,B,R);box(74,609,58,58,P,7,B,4)})
 }else if(k==2){
 box(87,211,626,460,R,12,B,6)
 box(100,224,600,435,P,6,B,3)
 for(let i=0;i<13;i++)line(c,'M107 '+(244+i*32)+'h586',R,1)
 box(351,216,99,451,R)
 box(100,386,602,94,R)
 mirror(c,()=>{
 c.save();c.translate(400,224);c.rotate(-.46*p);c.scale(1+.26*p,1-.56*p);c.translate(-400,-224)
 line(c,'M399 224C177 219 184 27 328 117Q370 147 399 224M399 224Q326 221 241 279',B,22)
 line(c,'M399 224C177 219 184 27 328 117Q370 147 399 224M399 224Q326 221 241 279',R,13)
 c.restore();line(c,'M122 250V289M122 635V604',B,4)
 })
 dot(c,400,218,31,B);dot(c,401,216,21,R)
 }else if(k==3){
 let y=209+28*p+7*Math.sin(pi*p*2)
 line(c,'M289 231V155Q289 125 325 125H475Q511 125 511 155V231',B,42)
 line(c,'M289 231V155Q289 125 325 125H475Q511 125 511 155V231',R,23)
 box(85,218,630,456,B,42)
 box(87,y-52,626,158,R,38,B,6)
 box(85,261,630,371,B,22)
 box(99,y+3,602,247-y,P,5)
 box(92,588,616,92,B,30)
 mirror(c,()=>{
 box(164,y-50,69,729-y,R,6,B,3)
 line(c,'M174 '+(y-41)+'V667M222 '+(y-41)+'V667',P,2)
 box(161,y-19,75,66,P,9,B,4)
 box(174,y-10+10*p,49,24,B,4)
 dot(c,198,y+31,6,R);dot(c,198,624,6,P)
 box(179,675,60,14,B,4)
 path('M94 582Q170 582 170 670H121Q94 666 94 639Z',R,P,3)
 for(let j=0;j<3;j++)dot(c,119+j*14,610+j*14,4,P)
 })
 }else if(k==4){
 box(366,144,68,160,P,9,B,5)
 for(let j=0;j<4;j++)line(c,'M372 '+(181+j*31)+'l56 -26',R,13)
 line(c,'M400 142V111',B,5)
 if(p){
 c.save();c.translate(400,122);c.scale(p,p)
 path('M0 0Q-45 -9 3 -72Q39 -16 0 0',R)
 star(c,0,-23,10,P)
 line(c,'M-31 -36L-46 -46M31 -36L46 -46M-30 -12L-49 -7M30 -12L49 -7',R,4);c.restore()
 }
 mirror(c,()=>{
 sprig(c,275,284,-.7,.95)
 star(c,294,154,13,R);star(c,182,229,7,B)
 })
 box(99,287,602,357,R,32,B,5)
 box(97,267,606,93,P,34,B,6)
 for(let j=0;j<10;j++)dot(c,130+j*60,345,29,P)
 for(let j=0;j<14;j++)dot(c,140+j*40,606,9,P)
 box(66,645,668,26,B,13)
 box(225,677,350,21,B,10)
 }else{
 path('M84 270L400 '+(270-195*p)+'L716 270V658H84Z',R,B,6)
 if(p)mirror(c,()=>sprig(c,355,302,-.69,1.22*p,P,B))
 box(85,265,630,398,P,8,B,5)
 path('M87 648L400 395L713 648Z',R,B,4)
 line(c,'M86 270L400 486L714 270',B,3)
 if(p<1)path('M86 270L400 '+(486-215*p)+'L714 270Z',R,B,5)
 line(c,'M114 643H686',P,3)
 mirror(c,()=>{
 for(let j=0;j<9;j++)line(c,'M97 '+(311+j*35)+'l23 -18',j%2?R:B,10)
 })
 if(!p){dot(c,400,593,39,B);dot(c,400,591,31,R);star(c,400,596,14,P)}
 }
 box(134,296,532,276,P,16,B,5)
 box(143,305,514,258,0,10,R,2)
 if(t)words(c,t)
 mirror(c,()=>sprig(c,184,796,-1.04,.79))
 let names=[f&&'de '+f,a&&'para '+a].filter(Boolean)
 if(names.length)names.forEach((v,i)=>txt(c,v,400,777+36*(i-(names.length-1)/2),34,B,405,'italic'))
 else{star(c,400,765,18,R);mirror(c,()=>line(c,'M257 767H355',B,3))}
}
function sleeve(a,f){
 let c=surface()
 c.scale(2,2)
 line(c,'M0 187H316C330 270 470 270 484 187H800V860H0Z',0,0,'#204962')
 line(c,'M17 207H300C322 291 478 291 500 207H783V842H17Z',G,3)
 mirror(c,()=>{
 sprig(c,222,768,-1,.97,G,P)
 star(c,178,369,15,G);star(c,239,296,8,P);star(c,107,544,9,G)
 star(c,281,690,9,P)
 })
 line(c,'M232 355L576 282L444 466L395 411L319 454L330 394Z',G,4,P)
 line(c,'M330 394L576 282L395 411L319 454Z',B,3,G)
 line(c,'M319 454L362 390L576 282',B,3)
 c.setLineDash([4,8])
 line(c,'M293 456Q219 517 165 450Q135 410 189 420Q211 436 163 469',G,3)
 txt(c,a?'para '+a:'para ti',400,591,79,P,525,'italic')
 if(f)txt(c,'de '+f,400,661,37,G,422)
 star(c,400,748,21,G)
 grain(c,21)
 return c.canvas
}
function foil(){
 let c=surface(1000,488),r=rand(55)
 rect(c,0,0,1000,488,grad(c,42,0,865,581,'#8d96a9','#e9eaee','#aeb5c4','#f6f2eb','#afb5c5','#e8ecf0','#8693a5'),16)
 c.globalCompositeOperation='source-atop'
 for(let j=0;j<1900;j++){
 c.fillStyle=r()<.5?'#ffffff39':'#242e4c24'
 c.fillRect(r()*1050-80,r()*488,100*r(),r()*2)
 }
 grain(c,48)
 return c.canvas
}
const silver=foil(),brush=surface(160,160),chip=surface(1000,488)
let g=brush.createRadialGradient(80,80,6,80,80,80)
for(let [n,a] of [[0,.78],[.52,.56],[.87,.26],[1,0]])g.addColorStop(n,'rgba(0,0,0,'+a+')')
rect(brush,0,0,160,160,g)
function image(data,p){
 let c=surface();c.scale(2,2);art(c,data,p)
 if(p==0||p==1)grain(c,20)
 return c.canvas
}
function state(data,seed){
 let m=surface(1000,488)
 m.drawImage(silver,0,0)
 m.globalCompositeOperation='destination-out'
 return {data,m,scuffs:surface(1000,488),r:rand(seed),bits:[],cells:new Float32Array(7625),total:0,base:image(data,0),out:surface(),step:0}
}
function crumb(q,x,y,t,force=1){
 let r=q.r
 q.bits.push({x,y,t,dx:(r()-.5)*109,dy:561+r()*r()*20,a:r()*6,b:r()*7-4,n:(.8+r()**2*2.5)*force,d:.28+.36*r(),f:['#fffdf5','#9da7b7','#d7dbe6','#697488'][r()*4|0]})
 if(q.bits.length>320)q.bits.shift()
}
function dab(q,x,y,t,p){
 let u=x-X,v=y-Y,r=q.r,h=29+p*24
 if(u< -h||v< -h||u>W+h||v>H+h)return
 let old=q.total
 for(let j=max(0,(v-h)/4|0);j<min(61,(v+h)/4);j++)
 for(let i=max(0,(u-h)/4|0);i<min(125,(u+h)/4);i++){
 let d=((4*i+2-u)**2+(4*j+2-v)**2)/h**2
 if(d>=1)continue
 let k=i+j*125,z=(1-q.cells[k])*(1-d)*(.53+.32*p)
 q.cells[k]+=z;q.total+=z
 }
 let m=q.m
 m.globalAlpha=.7+.3*p
 m.drawImage(brush.canvas,(u-h)*2,(v-h)*2,h*4,h*4)
 for(let j=0;j<13;j++){
 let a=r()*pi*2,l=r()*h
 m.fillStyle='black';m.fillRect(2*(u+Math.cos(a)*l),2*(v+Math.sin(a)*l),3+r()*15,r()*5+1)
 }
 if(q.total-old>2){
 for(let j=0;j<2;j++)crumb(q,x+(r()-.5)*h,y,t)
 let c=q.scuffs,a=q.pen||[x-4,y]
 c.beginPath();c.moveTo((u-5)*2,(v+3)*2);c.lineTo(2*(u+Math.sign(x-a[0])*13),2*v)
 c.strokeStyle='#68492319';c.lineWidth=1.5;c.stroke()
 c.strokeStyle='#ffffff68';c.lineWidth=.8;c.stroke()
 }
 if(q.total>=7625*.656){
 q.end=t
 for(let j=0;j<125;j++)crumb(q,X+r()*W,Y+r()*H,t+r()*.24,1.12)
 }
}
function stroke(q,x,y,t,p=.46){
 let a=q.pen||[x,y,t],n=max(1,Math.ceil(Math.hypot(x-a[0],y-a[1])/9))
 for(let j=1;j<=n&&q.end==null;j++){
 let v=j/n
 dab(q,a[0]+(x-a[0])*v,a[1]+(y-a[1])*v,a[2]+(t-a[2])*v,p)
 }
 q.pen=[x,y,t]
}
function coin(c,x,y){
 c.save();c.translate(x,y);c.rotate(-.67);c.scale(1,.44)
 c.shadowColor='#17171ca8';c.shadowBlur=18;c.shadowOffsetY=12
 dot(c,0,-26,54,'#845531');c.shadowColor='transparent'
 for(let j=-50;j<51;j+=4)rect(c,j,-37+Math.sqrt(2800-j*j),2,10,'#f3c681')
 dot(c,0,-39,54,grad(c,-45,-60,37,-7,'#a6713d','#fff0b5','#c58a47','#ffe0a1'))
 dot(c,0,-39,48,'#996535');dot(c,0,-39,45,'#e9b873')
 c.restore()
}
function render(q,t){
 let e=q.end==null?-1:t-q.end,p=cl((e-.08)/.49),c=q.out
 c.setTransform(2,0,0,2,0,0)
 c.clearRect(0,0,800,D)
 if(p==1&&!q.final){free(q.base);q.base=null;q.final=image(q.data,1)}
 if(p==0||p==1)c.drawImage(p?q.final:q.base,0,0,800,D)
 else{c.save();art(c,q.data,1-(1-p)**3);c.restore()}
 c.drawImage(q.scuffs.canvas,X,Y,W,H)
 if(e<.63){
 let x=q.pen?.[0]??390
 chip.clearRect(0,0,1000,488)
 chip.drawImage(q.m.canvas,0,0)
 chip.globalCompositeOperation='source-atop'
 let l=(x-X)*2+Math.sin(t*3)*65
 rect(chip,0,0,1000,488,grad(chip,l-330,0,l+220,230,'#ffffff00','#ffffff00','#fffefaa6','#ffffff00','#ffffff00'))
 chip.globalCompositeOperation='source-over'
 if(e<0)c.drawImage(chip.canvas,X,Y,W,H)
 else{
 let r=rand(9)
 for(let j=0;j<1000;j+=25){
 let z=cl((e-r()*.2)/.37)
 c.globalAlpha=1-z*z
 c.drawImage(chip.canvas,j,0,25,488,X+j/2+(r()-.5)*z*92,Y+z*z*292,12.6,H*(1-z))
 }
 c.globalAlpha=1
 }
 }
 let active=e>=0&&e<.66
 for(let b of q.bits){
 if(t<b.t){active=true;continue}
 let u=cl((t-b.t)/b.d),x=b.x+b.dx*u,y=b.y+(b.dy-b.y)*u*u-32*Math.sin(pi*u)
 if(b.off){
 let k=cl((t-b.off)/.38)
 if(k==1)continue
 x+=b.dir*k*(240+b.n*85);y+=370*k*k-73*Math.sin(pi*k)
 }
 if(u<1||b.off)active=true
 c.save();c.translate(x,y);c.rotate(b.a+b.b*u);c.scale(b.n,b.n)
 if(b.n>2.84){
 line(c,'M-2 1Q-3 -2 -1 -1T2 -1','#475069',.9)
 line(c,'M-2 1Q-3 -2 -1 -1T2 -1',b.f,.61)
 }else{
 c.fillStyle='#424961';c.fillRect(-1,0,2,1);c.fillStyle=b.f;c.fillRect(-1,-.4,2,1)
 }
 c.restore()
 }
 if(q.pen&&e<0)coin(c,...q.pen)
 return active
}
function scene(c,w,h){
 let r=rand(29),g=c.createRadialGradient(.44*w,.41*h,0,.44*w,.41*h,max(w,h)*.69)
 g.addColorStop(0,'#68505b');g.addColorStop(.64,'#2a2036');g.addColorStop(1,'#141b2c')
 rect(c,0,0,w,h,g)
 for(let i=0;i<75;i++)dot(c,r()*w,r()*h,r()*1.6,'#ffe6b64d')
 for(let i=0;i<10;i++)star(c,r()*w,r()*h,r()*6+2,'#e9c38460')
 grain(c,8)
}
function place(c,q,x,y,s,slide=1){
 c.save();c.imageSmoothingQuality='high';c.translate(x,y);c.scale(s,s);c.rotate(-.045);c.translate(-400,-430)
 c.shadowColor='#090619ae';c.shadowBlur=s*45;c.shadowOffsetY=s*29
 rect(c,0,6,800,D,'#caa171',10)
 c.shadowColor='transparent'
 c.drawImage(q.out.canvas,0,0,800,D)
 if(slide<1){
 c.translate(30*slide,slide*1140);c.rotate(slide*.12);c.globalAlpha=cl(2-2*slide)
 c.shadowColor='#0d0b1c88';c.shadowBlur=19*s;c.shadowOffsetY=-6*s
 c.drawImage(q.sleeve,0,0,800,D)
 }
 c.restore()
}
const tracks=[[400,420],[525,360],[250,481],[580,352],[214,511],[588,403],[218,550],[600,464],[280,560],[605,512],[197,395],[536,318],[195,351],[635,347],[161,552],[632,541],[168,320],[638,460]]
function point(t){
 let j=min(tracks.length-2,Math.floor(t/.285)),u=.5-.5*Math.cos(pi*cl(t/.285-j))
 return tracks[j].map((v,i)=>v+(tracks[j+1][i]-v)*u+Math.sin(t*28+i*4)*5)
}
function trace(q,t){
 while(q.step<=t*90&&q.end==null){
 let v=q.step++/90
 stroke(q,...point(v),v,.62)
 if(q.step>420)q.end=v
 }
}
function noise(rate){
 let a=new AudioBuffer({sampleRate:rate,numberOfChannels:2,length:rate}),r=rand(82)
 for(let j=0;j<2;j++){
 let d=a.getChannelData(j),v=0,b=0
 for(let i=0;i<rate;i++){
 let n=r()-.5
 v+=.47*(n-v);b+=.12*(v-b)
 d[i]=(v-b+.18*n)*(.52+.3*Math.sin(i*1700/rate)+r()*.34)
 }
 }
 return a
}
let film,ac,src,gain,quiet=false
const scrape=noise(44100)
window.SCRATCH={seconds:9,draw(c,t,w,h){
 if(!film||film.w!=w||film.h!=h){
 release(film?.q);free(film?.bg);let bg=surface(w,h)
 scene(bg,w,h);film={w,h,bg}
 }
 let v=t-.75
 if(!film.q||v<film.last){release(film.q);film.q=state(data,77)}
 let q=film.q
 if(!q.still){trace(q,v);render(q,v);q.still=v-q.end>1&&q.end!=null}
 film.last=v
 c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(film.bg.canvas,0,0)
 place(c,q,w/2,h/2,min(w/932,h/1010));c.restore()
},sound(rate){
 let a=new AudioBuffer({sampleRate:rate,length:9*rate,numberOfChannels:2}),b=noise(rate)
 let q={m:surface(1,1),scuffs:surface(1,1),step:0,cells:new Float32Array(7625),bits:[],total:0,r:rand(77)};trace(q,5)
 for(let j=0;j<2;j++){
 let d=a.getChannelData(j),n=b.getChannelData(j)
 for(let i=0;i<(q.end+.35)*rate;i++){
 let t=i/rate,u=t-q.end
 d[i+Math.round(rate*.75)]=n[i%rate]*(u<0?.18+abs(Math.sin(t*pi/.285)):.85*Math.exp(-u*13))
 }
 }
 return a
}}
function level(n){
 if(!gain)return
 let t=ac.currentTime
 gain.gain.cancelScheduledValues(t)
 gain.gain.setTargetAtTime(quiet?0:n,t,.016)
 if(n)gain.gain.setTargetAtTime(0,t+.047,.045)
}
function unlock(){
 if(quiet)return
 try{
 if(!ac){
 ac=new AudioContext();gain=ac.createGain();gain.gain.value=0;gain.connect(ac.destination)
 src=ac.createBufferSource();src.buffer=scrape;src.loop=true;src.connect(gain);src.start()
 }
 ac.resume().catch(()=>{})
 }catch{}
}
function speaker(){
 $('#sound').setAttribute('aria-pressed',!quiet)
 $('#sound').innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9H7L12 5V19L7 15H3Z '+(quiet?'M16 10l5 5m0-5-5 5':'M16 9Q19 12 16 15M19 6Q25 12 19 18')+'"/></svg>'
}
$('#sound').onclick=()=>{quiet=!quiet;GIFT.loud(!quiet);speaker();unlock();level(0)}
speaker()
let q,data,dpr,size,closed,slide,pointer,opening,done,job,auto,home,front
const now=()=>performance.now()/1000
function draw(){
 let c=view.getContext('2d'),r=card.getBoundingClientRect()
 c.clearRect(0,0,view.width,view.height)
 place(c,q,(r.left+r.width/2)*dpr,(r.top+r.height/2)*dpr,size*dpr,slide)
}
function layout(){
 if(document.hidden||!edit.hidden)return
 let w=innerWidth,h=innerHeight,a=$('#sky')
 dpr=min(devicePixelRatio,2,Math.sqrt(2400000/(w*h)))
 a.width=view.width=w*dpr;a.height=view.height=h*dpr
 scene(a.getContext('2d'),a.width,a.height)
 size=min(main.clientWidth/918,(main.clientHeight-(h<=520?95:220))/902,.78)
 card.style.width=800*size+'px';card.style.height=D*size+'px'
 draw()
}
function paint(){
 job=0
 if(take||document.hidden||!edit.hidden)return
 let t=now(),more=false
 if(opening){
 slide=reduce.matches?1:cl((t-opening)/.52)**2
 if(slide<1)more=true
 else{free(q.sleeve);q.sleeve=null;opening=0;closed=false;card.setAttribute('aria-label','descúbrela');act.textContent='rasca lo plateado';card.focus({preventScroll:true})}
 }
 if(auto&&q.end==null){
 let u=t-auto
 trace(q,u)
 if(q.end!=null){
 q.end+=auto
 for(let b of q.bits){b.t+=auto;if(b.off)b.off+=auto}
 auto=0
 }else{
 level(.15+abs(Math.sin(u*pi/.285)))
 more=true
 }
 }
 if(q.end!=null&&!done){
 if(!q.falling){level(.9);q.falling=true;pointer=null}
 if(t-q.end>.9||reduce.matches){
 done=true;if(reduce.matches)q.end=t-2
 card.setAttribute('aria-label','leer en letra grande')
 act.textContent='guardar';make.hidden=false;make.textContent='responde con otro'
 say.textContent=data[0]
 }else more=true
 }
 if(!closed){
 q.bits=q.bits.filter(b=>!b.off||(auto?t-auto:t)-b.off<.38)
 let at=auto?t-auto:t
 more=render(q,reduce.matches?at+2:at)||more
 }
 draw()
 if(more)queue()
}
function queue(){if(!job)job=requestAnimationFrame(paint)}
function openIt(){
 if(opening)return
 unlock();level(.47);opening=now();queue()
}
function uncover(){
 if(closed)return openIt()
 if(done)return GIFT.bigger(data[0])
 if(auto||pointer||q.end!=null)return
 unlock()
 if(reduce.matches)q.end=now()
 else{
 auto=now()
 for(let b of q.bits){b.t-=auto;if(b.off)b.off-=auto}
 q.pen=null
 }
 queue()
}
act.onclick=()=>done?keep():uncover()
card.onclick=e=>{if(closed||!e.detail||done&&!swipe)uncover()}
function coords(e){
 let b=card.getBoundingClientRect(),x=(e.clientX-b.left-b.width/2)/size,y=(e.clientY-b.top-b.height/2)/size
 return [400+x*Math.cos(.045)-y*Math.sin(.045),430+x*Math.sin(.045)+y*Math.cos(.045)]
}
function clearBits(dir=1){
 if(reduce.matches)q.bits=[]
 else for(let b of q.bits)if(!b.off){b.off=now();b.dir=dir}
 queue()
}
card.onpointerdown=e=>{
 if(!e.isPrimary||pointer||closed||auto||e.button||q.end!=null&&!done)return
 let [x,y]=coords(e)
 swipe=false;pointer={id:e.pointerId,x,y,t:now(),sweep:done||y>H+Y+5}
 card.setPointerCapture(e.pointerId)
 if(!pointer.sweep)rub(e)
}
function rub(e){
 let a=pointer
 if(a?.id!=e.pointerId)return
 let [x,y]=coords(e),t=now(),d=Math.hypot(x-a.x,y-a.y)
 if(a.sweep){
 if(d>12)swipe=true
 if(d>34)clearBits(Math.sign(x-a.x)||1)
 return
 }
 if(q.end!=null)return
 let force=e.pressure||.33
 if(q.pen&&d<2)return
 if(d>2)swipe=true // letting go of a mouse after a scratch isn't a tap
 stroke(q,x,y,t,force)
 if(d&&x>X-22&&x<X+W+22&&y>Y-23&&y<Y+H+23)level(min(1.28,d/max(.006,t-a.t)/1300)*(.6+force))
 Object.assign(a,{x,y,t});queue()
}
let swipe
card.onpointermove=e=>{for(let v of e.getCoalescedEvents?.()||[])rub(v);rub(e)}
card.onlostpointercapture=card.onpointercancel=card.onpointerup=e=>{
 if(pointer?.id==e.pointerId){
 if(e.type=='pointerup'){rub(e);unlock()}
 pointer=null;q.pen=null;level(0);queue()
 }
}
let angle
addEventListener('deviceorientation',e=>{
 if(!edit.hidden||document.hidden||!q.bits.length||e.gamma==null||closed||auto||reduce.matches)return
 if(angle==null)angle=e.gamma
 if(abs(e.gamma-angle)>23){clearBits(Math.sign(e.gamma-angle));angle=e.gamma}
})
function free(...xs){for(let x of xs)if(x)(x.canvas||x).width=0}
function release(x){if(x)free(x.m,x.scuffs,x.base,x.final,x.out,x.sleeve)}
let was
function drop(){
 if(was){data=was;was=null}
 release(film?.q);free(film?.bg);film=null
}
function limit(s,n){return GIFT.letters(s).slice(0,n).join('')}
function load(){
 cancelAnimationFrame(job)
 fresh();release(q);stop()
 angle=job=auto=opening=pointer=film=null
 level(0);edit.hidden=true;main.hidden=false;home=closed=true;done=false;slide=0
 data=[ideas[0],3,'alex','sam']
 try{
 let v=GIFT.read()
 if(!Array.isArray(v)||v.length!=4)throw 0
 let [t,k,f,a]=v
 if(typeof t=='string'&&limit(t,60).trim()&&Number.isInteger(k)&&titles[k]&&typeof f=='string'&&typeof a=='string'){
 data=[limit(t,60),k,limit(f,20),limit(a,20)];home=false
 }
 }catch{}
 q=state(data,Math.random()*1e9|0)
 q.sleeve=sleeve(data[3],data[2]);render(q,0)
 card.setAttribute('aria-label','abre la funda')
 act.textContent=home&&(location.hash||location.pathname.endsWith('/you/'))?"falta parte del enlace. igual hay regalo.":'toca para abrir';make.hidden=!home;make.textContent='haz uno'
 say.textContent='';inputs.forEach(a=>a.value='');pick.replaceChildren();front=null
 layout()
}
async function share(obj,el){
 try{if(navigator.share&&(!obj.files||navigator.canShare?.(obj)))return await navigator.share(obj)}
 catch(e){if(e.name=='AbortError')return}
 {
 let a=document.createElement('a')
 a.href=URL.createObjectURL(obj.files[0]);a.download=obj.files[0].name;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
}
function keep(){
 q.out.canvas.toBlob(b=>share({files:[new File([b],'scratch.png',{type:b.type})]}))
}
function choose(k){
 fresh();front=k
 Array.from($('#fronts').children).forEach((a,i)=>a.setAttribute('aria-pressed',i==k))
}
make.onclick=()=>{
 if(pointer||opening||auto||q.end!=null&&!done)return
 free(q.out,q.base,q.final,q.sleeve);q.base=q.final=q.sleeve=null;main.hidden=true;edit.hidden=false;edit.style.height='';level(0)
 fresh()
 if(!pick.length){
 pick.add(new Option('elige una frase',''))
 ideas.forEach(s=>pick.add(new Option(s,s)))
 inputs[0].value=ideas[0]
 inputs[1].value=home?'':data[3];inputs[2].value=home?'':data[2]
 }
 if(!$('#fronts').children.length)titles.forEach((s,k)=>{
 let b=document.createElement('button'),c=surface(240,258)
 b.className='front';b.setAttribute('aria-label',s);b.title=s
 c.scale(.3,.3);art(c,['',k,'',''],0);c.drawImage(silver,X,Y,W,H)
 b.append(c.canvas);b.onclick=()=>choose(k);$('#fronts').append(b)
 })
 choose(front??data[1]);$('#back').focus()
}
pick.onchange=()=>{fresh();if(pick.value)inputs[0].value=pick.value}
inputs.forEach((a,i)=>a.oninput=()=>{a.value=limit(a.value,i?20:60)})
$('#back').onclick=()=>{fresh();edit.hidden=true;main.hidden=false;q.out=surface()
 if(!done)q.base=image(data,0)
 if(closed)q.sleeve=sleeve(data[3],data[2])
 render(q,now());layout();queue();make.focus()}
function value(){
 let [t,f,a]=inputs.map(a=>a.value.trim()),el=info
 el.textContent=''
 if(!t){inputs[0].focus();el.textContent='escribe tu noticia';return}
 return [t,front,f,a]
}
$('#send').onclick=()=>{
 let v=value()
 if(v){
 let s=GIFT.write(v)
 if(s.length>4096)return info.textContent='prueba con un mensaje más corto'
 GIFT.send(location.origin+'/es/scratch/you/#'+s,{info,box})
 }
}
const info=$('#status'),box=$('#link'),btn=$('#film'),opt={width:1080,height:1350,fps:30,bitrate:4e6}
Object.defineProperty(edit,'open',{get:()=>!edit.hidden})
GIFT.fit(edit)
let record,file,take
import('/weightless/movie.js').then(async m=>{
 record=(await m.canFilm({...opt,sound:true})).ok?m.film:false
}).catch(()=>record=false)
function fresh(){
 take?.abort();take=file=null;drop()
 btn.disabled=false;btn.textContent='en video'
 info.textContent='';box.hidden=true
}
edit.oninput=fresh
btn.onclick=async()=>{
 if(file)return share({files:[file]})
 let v=value()
 if(!v)return
 if(!record){info.textContent=record===false?'aquí no hay video. prueba con el enlace.':'un segundo y prueba otra vez';return}
 fresh()
 let a=take=new AbortController(),m=window.SCRATCH
 btn.disabled=true;btn.textContent='0%'
 try{
 was=data;data=v;
 let r=await record({...opt,signal:a.signal,seconds:m.seconds,sound:m.sound(48000),draw:(c,t)=>m.draw(c,t,1080,1350),onProgress:p=>btn.textContent=Math.round(p*100)+'%'})
 if(a===take){file=new File([r.blob],'scratch.mp4',{type:'video/mp4'});btn.textContent='enviar el video'}
 }catch{if(a===take){fresh();info.textContent='prueba con el enlace'}}
 finally{if(a===take){take=null;drop();btn.disabled=false}}
}
function stop(){GIFT.close(ac);ac=gain=src=null}
GIFT.nap(()=>{
 cancelAnimationFrame(job);job=0;pointer=q.pen=null;stop()
},gap=>{
 if(opening)opening+=gap
 if(auto)auto+=gap
 else{
 if(q.end!=null)q.end+=gap
 for(let b of q.bits){b.t+=gap;if(b.off)b.off+=gap}
 }
 layout();queue()
})
document.fonts?.load('300 22px Jost').then(layout,()=>{})
window.onhashchange=load;window.onresize=layout;load()
})()
