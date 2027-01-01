/* A little book of promises, printed like good coupons, that somebody tears out one at a time: pointcast.xyz/coupon/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),main=$('main'),edit=$('aside'),pick=$('select'),fields=[...document.querySelectorAll('input[dir]')],
ideas=`un viaje al aeropuerto
abrir un frasco
sostener la linterna
encontrar la punta de la cinta adhesiva
sacar la basura bajo la lluvia
volver por lo que se nos olvidó
doblar la sábana con elástico
desenredar las luces de navidad
una araña en otro domicilio
poner en hora el reloj del horno
una siesta sin interrupciones
esperar a que venga el del cable
volver a ponerle la funda al edredón
hacer todas las voces durante un capítulo entero
lavar una montaña de platos
encontrarle a cada recipiente su tapa
limpiar el refri en serio
regar la planta que tiene sus propias reglas
enseñarle modales a la impresora
un ensayo de entrevista
sacar punta a todos los lápices de la casa
devolver los libros a la biblioteca
encontrar esa canción que casi puedes tararear
hacer hot cakes de formas dudosas
pasear al perro cuando llueve de lado
cambiar el foco de allá arriba
mirar otra vez debajo del sofá
preparar algo para comer en el camino
configurar el control remoto nuevo
una segunda opinión sobre las muestras de pintura
una subida al ático
poner orden en el cajón de los cables misteriosos
llevarme a casa el juguete que hace ruido
volver a poner los mosquiteros
abrir la pista de baile
quitar todas esas etiquetas diminutas
llamar a preguntar si abren
colgar el cuadro derecho esta vez
quitar el hielo del parabrisas
desarmar el árbol de navidad
un viaje a casa en completo silencio
ponerles nombre a los misterios del congelador
leer la letra pequeña en voz alta
un día de nieve construyendo fuertes
encontrar una caja donde quepa
ver la versión del director hasta el final
una ronda de perseguir a todo el mundo
meter los paquetes en casa
llenar el comedero de los pájaros
rescatar la silla buena del fondo de la bodega
ensayar esa llamada difícil
guardarte el lugar en la fila
averiguar qué hace bip en el pasillo
esperar a que llegues para irme a dormir
aprenderme las reglas antes de la noche de juegos
devolver el carrito del súper
lavar los platos que aparecen después de lavar los platos
un recorrido por mis mejores atajos
separar los tornillos antes de empezar
otro cuento después del último`.split('\n'),
lines=['hasta el de madrugada','hasta el del fondo','justo donde señales'],
sample=i=>[ideas[i],lines[i]||'no caduca'],
abs=Math.abs,min=Math.min,max=Math.max,pi=Math.PI,cl=x=>min(1,max(0,x)),
rng=s=>()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296),
red='#bc4027',ink='#17334a',papers=['#fff0cb','#f8d180','#a9d6ca','#ffc1b1','#bddcf0']
function surface(w,h){
 let a=document.createElement('canvas')
 a.width=w;a.height=h
 return a.getContext('2d')
}
function dot(c,x,y,r,f){
 c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,2*pi);c.fill()
}
function wash(c,g,...colors){
 colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
 c.fillStyle=g
}
function grain(c,r,n){
 let w=c.canvas.width,h=c.canvas.height,a=c.getImageData(0,0,w,h),d=a.data
 for(let i=0;i<d.length;i+=4){
 let t=(r()-.5)*n
 for(let j=i;j<i+3;j++)d[j]+=t
 }
 c.putImageData(a,0,0)
}
function table(w,h){
 let c=surface(w,h),r=rng(45),u=min(w,h)
 c.fillStyle='#372736';c.fillRect(0,0,w,h)
 c.save();c.rotate(-.14)
 for(let i=-h;i<2*h;i+=u*.33){
 c.fillStyle='#140e20';c.fillRect(-w,i,3*w,3)
 c.fillStyle='#ffc48036';c.fillRect(-w,i+3,3*w,1)
 for(let j=0;j<u*.36;j++){
 let y=i+r()*u*.33,x=r()*w*1.6-w*.4
 c.strokeStyle=r()<.5?'#16091d38':'#ffc88419'
 c.lineWidth=r()*1.7;c.beginPath();c.moveTo(x,y)
 c.bezierCurveTo(x+120,y-8*r(),x+230,y+r()*10,x+r()*w,y+5*r());c.stroke()
 }
 }
 c.restore()
 wash(c,c.createRadialGradient(w*.46,h*.42,0,w*.46,h*.42,max(u*.74,w*.61)),'#efab55ce','#d7853955','#141b2cea')
 c.fillRect(0,0,w,h)
 c.save();c.translate(w*.885,h*.075);c.scale(u/615,u/615)
 c.rotate(.55);c.shadowColor='#08081bd9';c.shadowBlur=u*.035;c.shadowOffsetY=u*.035
 c.strokeStyle='#ad8965';c.lineWidth=13;c.beginPath();c.ellipse(94,0,31,20,0,0,7);c.stroke()
 dot(c,0,0,94,'#755244');c.shadowColor='transparent'
 for(let [s,f] of [[91,'#e8c799'],[87,'#856045'],[78,'#331b21'],[75,'#1f121b']])dot(c,0,0,s,f)
 c.strokeStyle='#ffcf8177';c.lineWidth=2;c.beginPath();c.arc(0,0,74,2,3.8);c.stroke()
 for(let i=0;i<70;i++){
 let a=r()*2+1.7,l=74-r()**3*9
 dot(c,l*Math.cos(a),l*Math.sin(a),r()*2,'#ce865974')
 }
 c.restore()
 wash(c,c.createLinearGradient(0,0,0,h),'#141b2ccf','#141b2c00','#2a2036e0')
 c.fillRect(0,0,w,h);grain(c,r,9)
 return c.canvas
}
const N=22
function sheet([promise,small],from,to,index,seed,cover=false){
 let c=surface(1800,880),r=rng(seed),paper=cover?red:papers[index],blue=cover?'#fff0bf':ink,rust=cover?'#ffdb85':red
 c.scale(2,2)
 function path(d,f,s,l=2){
 let p=new Path2D(d)
 if(f){c.fillStyle=f;c.fill(p)}
 if(s){c.strokeStyle=s;c.lineWidth=l;c.stroke(p)}
 }
 function font(n,k=''){c.font=k+' '+n+'px '+(k=='bold'?'Jost,Futura,sans-serif':'Georgia,serif')}
 function text(s,x,y,n,f,k='',w=640){
 font(n,k);c.fillStyle=f;c.direction=GIFT.way(s)
 c.fillText(s,x,y,w)
 }
 c.textAlign='center'
 c.fillStyle=paper;c.fillRect(0,0,900,440)
 c.fillStyle=cover?ink:red;c.fillRect(0,0,76,440)
 c.fillStyle='#fff1be';c.fillRect(68,0,2,440)
 c.save();c.translate(37,220);c.rotate(-pi/2)
 text(cover?'v a l e s':'n º   0 '+(index+1),0,8,21,'#fff1be','bold')
 for(let i of [-1,1]){
 c.save();c.translate(134*i,0)
 path('M-36 0L-8 -3 0 -15 8 -3 36 0 8 3 0 15 -8 3Z','#ffe4a7')
 for(let a of [-1,1])dot(c,46*a,0,3,'#ffe4a7')
 c.restore()
 }
 c.restore()
 for(let y of [96,294]){
 c.fillStyle='#47181a';c.fillRect(12,y,6,53)
 wash(c,c.createLinearGradient(10,y,17,y),'#62453b','#ffe9bd','#885337')
 c.fillRect(11,y,7,51)
 }
 c.translate(500,220)
 for(let a of [-1,1])for(let b of [-1,1]){
 c.save();c.scale(a,b)
 path('M-1 199H341Q341 161 379 161V-1',0,blue,3)
 path('M24 190H330Q333 151 370 150V24',0,blue,1.5)
 path('M300 176Q355 164 356 99M322 167Q350 132 324 111M296 176Q286 155 254 164',0,blue,3)
 for(let [x,y,t] of [[348,144,.3],[356,125,-.3],[329,155,-.4],[306,174,-1],[282,164,-1.7],[263,164,-2]]){
 c.save();c.translate(x,y);c.rotate(t)
 path('M0 0Q-23 -4 -17 -26Q1 -21 0 0',blue)
 c.restore()
 }
 c.translate(1.8,-1)
 path('M321 130Q292 133 290 106L300 109L306 96L312 107L323 101Q335 117 321 130M351 186Q365 184 366 170Q368 184 382 186Q368 189 366 202Q364 189 351 186',rust)
 for(let [x,y] of [[350,96],[261,161],[288,137],[335,92]])dot(c,x,y,5,rust)
 for(let j=0;j<12;j++)dot(c,40+j*15,181,2.3,rust)
 c.restore()
 }
 for(let i of [-1,1]){
 c.save();c.scale(i,1)
 path('M340 0Q359 -2 360 -25Q362 -2 380 0Q362 2 360 25Q359 2 340 0M0 171L10 182 0 193Z',rust)
 for(let y of [-1,1])for(let j=1;j<5;j++)dot(c,360,y*(21+j*12),3,blue)
 c.restore()
 }
 if(cover){
 text('un talonario de',0,-90,32,blue,'italic')
 text('promesas',0,-7,96,blue)
 text('para',0,50,26,rust,'bold')
 text(to||'tú',0,116,61,blue,'italic',490)
 }else{
 if(/airport|aeropuerto/.test(promise)){
 c.save();c.translate(0,-138);c.rotate(-.18)
 path('M-150 -3C-88 -26 -107 32 -120 6S-69 1 -53 1',0,blue,2)
 path('M-48 2L-52 -17L-43 -17L-31 -5L-7 -6L-24 -34L-13 -34L17 -7Q48 -9 50 0Q48 8 16 6L-14 32L-25 32L-7 6L-39 6Z',rust)
 c.restore()
 for(let i=0;i<3;i++)path('M'+(84+i*26)+' -144l3 8 8 3-8 3-3 8-3-8-8-3 8-3',blue)
 }else{
 path('M-98 -124H98M-71 -113H71',0,blue,3)
 path('M-37 -127A37 37 0 0 1 37 -127',rust)
 }
 text('v a l e   p o r',1,-65,25,rust,'bold')
 let n=88,rows
 do{
 font(n)
 rows=['']
 for(let v of promise.split(' ')){
 if(n==32&&c.measureText(v).width>630){
 for(let u of GIFT.letters(v)){
 let j=rows.length-1
 if(c.measureText(rows[j]+u).width>630)rows.push(u)
 else rows[j]+=u
 }
 continue
 }
 let j=rows.length-1,s=(rows[j]+' '+v).trim()
 if(rows[j]&&c.measureText(s).width>628)rows.push(v)
 else rows[j]=s
 }
 if(rows.length*n<=114&&rows.every(s=>c.measureText(s).width<=630))break
 n-=2
 }while(n>31)
 if(rows.length>1&&n>31)for(let w=612;w>200;w-=16){ // lines of about the same length, never one word alone
 let fit=['']
 for(let v of promise.split(' ')){let j=fit.length-1,s=(fit[j]+' '+v).trim();if(fit[j]&&c.measureText(s).width>w)fit.push(v);else fit[j]=s}
 if(fit.length>rows.length||fit.some(s=>c.measureText(s).width>w))break
 rows=fit
 }
 n=min(n,111/rows.length)
 rows.forEach((s,j)=>text(s,0,3+n*(j-(rows.length-1)/2+.29),n,blue,'',630))
 text(small,0,96,38,blue,'italic',556)
 let names=[['de',from],['para',to]].filter(v=>v[1])
 names.forEach(([k,v],i)=>{
 let x=names.length==1?0:i?122:-122
 text(k,x-89,153,22,rust,'bold')
 text(v,x+28,153,36,blue,'italic',166)
 c.fillStyle=blue;c.fillRect(x-54,160,164,1)
 })
 if(!names.length)text('~',0,158,52,rust,'italic')
 }
 c.translate(-500,-220)
 wash(c,c.createLinearGradient(0,0,900,440),'#ffcf6a24','#fff8ce10','#6c230719')
 c.fillRect(0,0,900,440)
 grain(c,r,22)
 if(!cover){
 c.globalCompositeOperation='destination-out'
 for(let i=0;i<N;i++)dot(c,100,10+20*i,5.4,'black')
 let seam=surface(32,880)
 seam.drawImage(c.canvas,-184,0)
 c.canvas.seam=seam.canvas
 for(let i=0;i<N;i++){
 for(let j=0;j<16;j++)c.fillRect(97+r()*5,i*20+j*1.3,2+r()*3,2)
 }
 }
 return c.canvas
}
let mark
function stamp(ctx,date,z=1){
 if(mark?.date!=date){
 let c=surface(500,240)
 c.scale(2,2);c.translate(125,60)
 c.strokeStyle=c.fillStyle='#a72b23';c.globalAlpha=.87
 c.lineWidth=6;c.strokeRect(-115,-49,230,98);c.lineWidth=2;c.strokeRect(-107,-41,214,82)
 c.textAlign='center';c.font='bold 46px Jost,monospace';c.fillText('USADO',0,3)
 c.font='bold 23px Jost,monospace';c.fillText(new Date(date).toLocaleDateString('es-MX',{month:'short',day:'numeric',year:'numeric'}),0,31)
 c.globalCompositeOperation='destination-out'
 let r=rng(42)
 for(let i=0;i<2100;i++)c.fillRect(r()*240-120,r()*110-55,r()*2,1)
 mark=c.canvas;mark.date=date
 }
 ctx.save();ctx.translate(708,88);ctx.rotate(-.21);ctx.scale(z,z)
 ctx.drawImage(mark,-125,-60,250,120)
 ctx.restore()
}
function order(y){
 return Array.from({length:N},(_,i)=>i).sort((a,b)=>abs(a-y)-abs(b-y))
}
const bend=surface(1600,880)
function frame(c,w,h,S,img,torn,p=0,date,z,cover){
 let free=torn.length==N
 c.save();c.imageSmoothingQuality="high";c.translate(w/2,h/2);c.scale(S,S);c.rotate(-.055)
 c.translate(-450,-220)
 function shade(x,y,b){
 c.shadowBlur=b*S;c.shadowOffsetY=y*S;c.shadowOffsetX=x*S;c.shadowColor='#0f0618b0'
 }
 shade(3,12,19)
 if(cover)c.drawImage(img,0,0,900,440)
 else{
 let f=torn.length/N
 c.save()
 c.translate(-45*p,0)
 c.drawImage(img,0,0,200,880,0,0,100,440)
 c.restore()
 if(free){
 c.translate(450+46*p,220+18*Math.sin(pi*p))
 c.rotate(.087*p);c.translate(-450,-220)
 }
 if(!f||free){
 shade(4,11+15*p,17+17*p)
 c.fillStyle='#bf925b';c.fillRect(106,4,794,441)
 c.shadowColor='transparent'
 c.drawImage(img,200,0,1600,880,100,0,800,440)
 if(date)stamp(c,date,z)
 }else{
 let fixed=order(0).filter(i=>!torn.includes(i))
 function lift(y){return min(1,...fixed.map(i=>max(0,abs(i+.5-y/20)-.51)/11))}
 let a=lift(0),b=lift(440),angle=(a-b)*.04
 c.save()
 c.transform(1,angle,0,1,0,-100*angle)
 let l=y=>lift(y)**1.25*79
 c.beginPath();c.moveTo(900,0);c.lineTo(900,440)
 for(let y=440;y>=0;y-=5)c.lineTo(106+l(y),y)
 c.closePath();c.fillStyle='#af8150';c.fill()
 c.shadowColor='transparent'
 bend.clearRect(0,0,1600,880)
 bend.drawImage(img,600,0,1200,880,400,0,1200,880)
 let start=0,last=0
 for(let j=0;j<=880;j++){
 let d=j==880?-1:Math.round(l(j/2)*2)
 if(d!=last){
 if(j>start)bend.drawImage(img,200,start,400,j-start,last,start,400-last,j-start)
 last=d;start=j
 }
 }
 bend.globalCompositeOperation='source-atop'
 for(let j=0;j<880;j+=4){
 let d=l(j/2)*2
 if(!d)continue
 let g=bend.createLinearGradient(d,0,90+d*2,0)
 wash(bend,g,'#8e573455','#fff8dcbb','#8c4c2438','#64250000')
 bend.globalAlpha=min(1,d/56);bend.fillRect(d,j,90+2*d,4)
 }
 bend.globalAlpha=1;bend.globalCompositeOperation='source-over'
 c.drawImage(bend.canvas,100,0,800,440)
 c.restore()
 }
 if(!free){
 c.shadowColor='transparent'
 for(let j=0;j<N;j++)if(!torn.includes(j))c.drawImage(img.seam,0,j*40,32,40,92,j*20,16,20)
 }
 }
 c.restore()
}
function audio(rate,i){
 let k=i==N?1:i>N?2:0,r=rng(i+983),n=Math.floor(rate*[.042,.14,.28][k])
 let a=new AudioBuffer({length:n,numberOfChannels:2,sampleRate:rate})
 let x=a.getChannelData(0),y=a.getChannelData(1),s=0
 for(let j=0;j<n;j++){
 let t=j/rate,v=r()*2-1
 s+=.23*(v-s)
 let q=k==2?(.48*Math.sin(440*t+6*(1-Math.exp(-90*t)))+s)*Math.exp(-23*t)+v*.3*Math.exp(-260*t):
 ((v-s)*.48+Math.sin((8300+i*219)*t)*.16)*Math.exp(-(k?85:240)*t)+s*(k?1:.4)*Math.exp(-(k?35:105)*t)
 x[j]=q*.87;y[j]=q*.72
 }
 return a
}
const sounds=Array.from({length:N+2},(_,i)=>audio(44100,i)),demo=sample(0)
let film,subject
function free(a){if(a){a.width=0;if(a.seam)a.seam.width=0}}
function drop(){free(film?.a);free(film?.b);film=subject=null}
window.COUPON={seconds:9,draw(c,t,w,h){
 if(!film||film.w!=w||film.h!=h){free(film?.a);free(film?.b);film={w,h,b:table(w,h),a:sheet(...(subject||[cur().v,from,to,cur().index]),110)}}
 c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(film.b,0,0)
 frame(c,w,h,min(w/1050,h/610),film.a,order(1).slice(0,min(N,max(0,1+Math.floor((t-1.15)/.09)))),1-(1-cl((t-3.04)/.51))**3)
 c.restore()
},sound(rate){
 let a=new AudioBuffer({length:rate*9,numberOfChannels:2,sampleRate:rate})
 for(let i=0;i<=N;i++){
 let b=audio(rate,i)
 for(let j=0;j<2;j++)a.getChannelData(j).set(b.getChannelData(j),Math.round(rate*(1.15+.09*min(i,N-1)+(i==N?.018:0))))
 }
 return a
}}
let ac,muted=false,pending=[]
function unlock(){
 if(muted)return
 try{
 if(!ac){ac=new AudioContext();let s=ac.createBufferSource();s.buffer=ac.createBuffer(1,1,44100);s.connect(ac.destination);s.start()}
 ac.resume().catch(()=>{})
 pending.splice(0).forEach((i,j)=>play(i,.016*j))
 }catch{}
}
function play(i,d=0){
 if(muted)return
 if(!ac){if(drag)pending.push(i);return}
 let s=ac.createBufferSource()
 s.buffer=sounds[i];s.connect(ac.destination);s.start(ac.currentTime+d)
}
function speaker(){
 $('#mute').innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9H7L12 5V19L7 15H3Z '+(muted?'M16 10l5 5m0-5-5 5':'M16 9Q19 12 16 15M19 6Q25 12 19 18')+'"/></svg>'
 $('#mute').setAttribute('aria-pressed',!muted)
}
$('#mute').onclick=()=>{muted=!muted;GIFT.loud(!muted);speaker();pending=[];unlock()}
speaker()
const hit=$('#hit'),pages=$('#pages'),actions=$('#actions'),make=$('#make'),stage=$('#stage'),msg=$('#msg'),
reduced=matchMedia('(prefers-reduced-motion: reduce)')
let W,H,S,img,book,from,to,cover,used,home,i,drag,busy,job
const cur=()=>book[i],full=()=>cur().t.length==N
function resize(){
 let w=innerWidth,h=innerHeight,d=min(devicePixelRatio,2,Math.sqrt(2400000/(w*h)))
 W=stage.width=w*d;H=stage.height=h*d
 for(let el of [stage,$('#wood')]){
 el.style.width=w+'px';el.style.height=h+'px'
 }
 let bg=$('#wood')
 bg.width=W;bg.height=H
 let wood=table(W,H);bg.getContext('2d').drawImage(wood,0,0);free(wood)
 let size=min(.85,main.clientWidth/1050,(main.clientHeight-(h<=510?119:273))/520)
 size=max(.23,size)
 hit.style.width=size*900+'px';hit.style.height=size*440+'px'
 S=size*d
 paint()
}
function paint(p=+full(),z){
 let c=stage.getContext('2d'),r=hit.getBoundingClientRect()
 c.clearRect(0,0,W,H);c.save()
 c.translate((r.left+r.width/2)*W/innerWidth,(r.top+r.height/2)*H/innerHeight)
 frame(c,0,0,S,img,cur().t,p,cur().date,z,cover)
 c.restore()
}
function button(el,s,fn,k=''){
 let a=document.createElement('button')
 a.textContent=s;a.className=k;a.onclick=fn;el.append(a)
 return a
}
function show(focus){
 let q=cur(),done=full()
 if(img?.page!==q||img.cover!==cover){
 free(img);img=sheet(q.v,from,to,q.index,q.seed,cover)
 img.page=q;img.cover=cover
 }
 drop()
 msg.textContent=pages.textContent=actions.textContent=''
 make.hidden=!home&&!used
 hit.disabled=false
 hit.setAttribute('aria-label',cover?'abrir el talonario. ¿quién lo recibe? '+(to||'tú'):'vale por '+q.v.join('. ')+(from?'. de '+from:'')+(to?'. para '+to:'')+(done?q.date?'. usado el '+q.date:'':'. tira o pulsa para arrancar'))
 hit.style.cursor=cover?'pointer':done?'default':'grab'
 if(cover)button(actions,'toca para abrir',openBook,'gold')
 else{
 if(book.length>1){
 book.forEach((q,j)=>{
 let a=button(pages,(j+1)+(q.date?' •':''),()=>{if(!busy&&!drag){i=j;show(true)}},i==j?'gold':'')
 if(q.date)a.setAttribute('aria-label',(j+1)+' usado')
 if(i==j)a.setAttribute('aria-current','page')
 })
 }
 if(!done)button(actions,'tira para arrancar',auto,'gold').innerHTML+=' <svg style="display:inline;vertical-align:middle" width=35 height=22 aria-hidden=true><path d="M1 15Q22 19 29 3M18 7L29 3L31 14" stroke="currentColor" stroke-width=1.7 fill=none /></svg>'
 else{
 if(used)actions.textContent=(to||'alguien')+' está usando este vale.'
 else{
 button(actions,'guardar',keep)
 button(actions,q.date?'reenviar':'úsalo',use,home?'gold':'p')
 }
 }
 }
 paint()
 if(focus)(done?actions.firstChild:hit).focus?.({preventScroll:true})
}
function openBook(){
 unlock();cover=false;show(true)
}
function animate(ms,fn,end=()=>{}){
 start=performance.now()
 busy=true
 step=now=>{
 let t=reduced.matches?1:cl((now-start)/ms)
 fn(t)
 if(t<1)job=requestAnimationFrame(step)
 else{busy=false;end()}
 }
 step(start)
}
function rip(list,n){
 let a=cur().t
 for(let j=0;j<n;j++){play(list[j],j*.009);a.push(list[j])}
 if(full()){
 cancelAnimationFrame(job);drag=null;play(N,n*.009)
 animate(360,t=>paint(1-(1-t)**3),()=>show(true))
 }else if(busy)paint(0);else{cancelAnimationFrame(job);job=requestAnimationFrame(()=>edit.hidden&&paint())}
}
function next(y){return order(y).filter(j=>!cur().t.includes(j))}
function auto(e){
 if(busy||drag||full())return
 unlock()
 let a=next(e.currentTarget==hit&&e.detail?N*(e.clientY-hit.getBoundingClientRect().top)/hit.getBoundingClientRect().height:0),j=0
 if(reduced.matches)return rip(a,a.length)
 animate(37*a.length,t=>{
 let n=Math.floor((a.length-1)*t)
 if(n>j){rip(a.slice(j,n),n-j);j=n}
 },()=>rip(a.slice(j),1))
}
hit.onclick=e=>{
 if(!busy&&!drag){
 if(full()){if(!e.detail||!moved)GIFT.bigger(hit.getAttribute('aria-label'));return}
 if(cover)openBook()
 else if(!e.detail||!moved)auto(e)
 }
}
let moved
hit.onpointerdown=e=>{
 if(busy||drag||!e.isPrimary||e.button)return
 moved=false;if(cover||full())return
 let r=hit.getBoundingClientRect()
 drag={x:e.clientX,y:e.clientY,a:next(N*(e.clientY-r.top)/r.height),id:e.pointerId,d:r.width*.32,count:0}
 hit.setPointerCapture(e.pointerId)
}
function pull(e){
 if(drag?.id!=e.pointerId)return
 let {x,y,a,d}=drag,m=Math.hypot(e.clientX-x,e.clientY-y)
 if(m<5)return
 moved=true
 let n=min(a.length,reduced.matches?a.length:Math.ceil(m*N/d)-drag.count)
 if(n>0){drag.count+=n;rip(a.splice(0,n),n)}
}
hit.onpointermove=e=>{for(let v of e.getCoalescedEvents?.()||[])pull(v);pull(e)}
main.onpointerup=e=>{if(!e.isPrimary)return;if(drag||pending.length)unlock();pull(e);cancel(e)}
function cancel(e){if(drag?.id===e.pointerId)drag=null}
hit.onpointercancel=hit.onlostpointercapture=cancel
window.onresize=()=>{if(edit.hidden&&!document.hidden)resize()}
let start,step
GIFT.nap(()=>{
 drag=null;pending=[];GIFT.close(ac);ac=null;cancelAnimationFrame(job)
},gap=>{
 if(busy){start+=gap*1000;job=requestAnimationFrame(step)}
 onresize()
})
function limit(s,n){return GIFT.letters(s).slice(0,n).join('')}
function load(){
 cancelAnimationFrame(job);busy=drag=null
 edit.hidden=true;main.hidden=false
 fresh();pending=[]
 book=[];i=0;from='alex';to='sam';used=cover=false;home=true
 try{
 let a=GIFT.read()
 if(!Array.isArray(a)||!Array.isArray(a[0])||a.length<2||a.length>6)throw 0
 let h=a.shift(),[f,t,d,k,s]=h
 if(typeof f!='string'||typeof t!='string')throw 0
 if(h.length!=2&&(h.length!=5||a.length!=1||typeof d!='string'||!/^[a-z]{3} \d\d?, \d{4}$/.test(d)||new Date(d).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}).toLowerCase()!=d||!Number.isInteger(k)||!papers[k]||!Number.isInteger(s)||s<0||s>=1e9))throw 0
 for(let x of a){
 if(!Array.isArray(x)||x.length!=2)throw 0
 let [p,m]=x
 if(typeof p!='string'||!limit(p,60).trim()||typeof m!='string')throw 0
 book.push({v:[limit(p,60),limit(m,40)],index:d?k:book.length,seed:d?s:Math.random()*1e9|0,date:d,t:d?order(0):[]})
 }
 if(book.length){
 from=limit(f,20);to=limit(t,20);home=false;used=!!d;cover=!d
 }
 }catch{}
 if(home)cover=matchMedia('(any-pointer:coarse)').matches
 if(home)book=[{v:demo,index:0,t:[],seed:Math.random()*1e9|0}]
 show();resize()
 if(home&&(location.hash||/\/(you|used)\/$/.test(location.pathname)))msg.textContent="falta parte del enlace. igual hay regalo."
}
async function share(data,el){
 el.textContent=''
 try{
 if(navigator.share&&(!data.files||navigator.canShare?.(data)))return await navigator.share(data)
 }catch(e){if(e.name=='AbortError')return}
 {
 let a=document.createElement('a')
 a.href=URL.createObjectURL(data.files[0]);a.download=data.files[0].name;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
}
function link(head,rows){
 return location.origin+'/es/coupon/'+(head[2]?'used':'you')+'/#'+GIFT.write([head,...rows])
}
function use(){
 if(busy)return
 unlock()
 let q=cur(),sendBack=()=>{msg.replaceChildren(info,box);send([from,to,q.date,q.index,q.seed],[q.v])}
 if(q.date)return sendBack()
 q.date=new Date().toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}).toLowerCase()
 play(N+1,reduced.matches?0:.17)
 animate(210,t=>paint(1,1+1.6*(1-t)**2),()=>{show();sendBack()})
}
function keep(){
 let c=surface(1600,880)
 c.drawImage(img,-200,0)
 if(cur().date){c.scale(2,2);c.translate(-100,0);stamp(c,cur().date)}
 c.canvas.toBlob(b=>{free(c.canvas);if(b)share({files:[new File([b],'coupon.png',{type:b.type})]},msg)})
}
let draft,j
pick.add(new Option('elige una idea',''))
ideas.forEach((s,i)=>pick.add(new Option(s,i)))
function page(k){
 j=k;fresh();$('#tabs').textContent=''
 draft.forEach((v,i)=>button($('#tabs'),i+1,()=>page(i),i==k?'p':''))
 fields[0].value=draft[k][0];fields[1].value=draft[k][1]
 pick.value='';$('#add').disabled=draft.length==5;$('#remove').disabled=draft.length==1
}
pick.onchange=()=>{if(pick.value){draft[j]=sample(+pick.value);page(j)}}
fields.forEach((a,k)=>a.oninput=()=>{
 a.value=limit(a.value,[60,40,20,20][k])
 if(k<2)draft[j][k]=a.value
})
make.onclick=()=>{
 if(busy||drag)return
 $('section').append(info,box);draft=[sample(0)];fields[2].value=fields[3].value=''
 main.hidden=true;edit.hidden=false;edit.style.height='';page(0);$('#back').focus()
}
$('#back').onclick=()=>{fresh();edit.hidden=true;main.hidden=false;resize();make.focus()}
$('#add').onclick=()=>page(draft.push(sample(draft.length))-1)
$('#remove').onclick=()=>{draft.splice(j,1);page(max(0,j-1))}
function value(){
 let k=draft.findIndex(v=>!v[0].trim())
 if(k>=0){page(k);fields[0].reportValidity();fields[0].focus();info.textContent='añade una promesa';return}
 return [fields.slice(2).map(a=>a.value.trim()),...draft]
}
function send(h,rows){
 info.textContent='';box.hidden=true
 let url=link(h,rows)
 if(url.split('#')[1].length>4096)return info.textContent='prueba con un mensaje más corto'
 GIFT.send(url,{info,box})
}
$('#send').onclick=()=>{let v=value();if(v)send(v.shift(),v)}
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
 if(file)return share({files:[file]},info)
 let v=value()
 if(!v)return
 if(!record){info.textContent=record===false?'aquí no hay video. prueba con el enlace.':'un segundo y prueba otra vez';return}
 fresh()
 let a=take=new AbortController(),m=window.COUPON
 btn.disabled=true;btn.textContent='0%'
 try{
 subject=[v[1],...v[0],0];
 let r=await record({...opt,signal:a.signal,seconds:m.seconds,sound:m.sound(48000),draw:(c,t)=>m.draw(c,t,1080,1350),onProgress:p=>btn.textContent=Math.round(p*100)+'%'})
 if(a===take){file=new File([r.blob],'coupon.mp4',{type:'video/mp4'});btn.textContent='enviar el video'}
 }catch{if(a===take){fresh();info.textContent='prueba con el enlace'}}
 finally{if(a===take){take=null;drop();btn.disabled=false}}
}
document.fonts?.load('700 22px Jost').then(()=>{
 mark=null;let a=cur();free(img);img=sheet(a.v,from,to,a.index,a.seed,cover);onresize()
},()=>{})
window.onhashchange=load
load()
})()
