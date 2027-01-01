/* A few words and a small picture, knitted stitch by stitch while somebody watches. Pull the yarn and it comes undone: pointcast.xyz/knit/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),el=$('canvas'),D=$('dialog'),F=$('form'),I=[...F.querySelectorAll('[dir]')],P=[...PICTURES,['tetera',/\bt[eé]\b|teter/i,new Path2D('M7 9H17Q22 15 16 20H8Q5 19 5 15L1 9H4L6 11Z'),new Path2D('M7 9H17Q22 15 16 20H8Q5 19 5 15L1 9H4L6 11ZM18 11C25 5 24 17 19 16M7 6H17M12 6V3')]],H=$('#pic'),Y=$('#wool'),B=$('#film'),M=$('#make'),A=$('#go'),U=$('#mute'),R=$('#read'),info=$('#status'),box=$('#link'),
{sin,cos,min,max,PI}=Math,cl=x=>max(0,min(1,x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
colors=[
['galleta de avena','ffe6b9','bb382c','153849','e3912d'],
['hora azul','193751','ff8167','fff0ce','ecba57'],
['tomillo silvestre','284f46','ff9279','fff2cd','c3cf82'],
['mermelada de ciruela','592542','ffa274','fff0d0','d99ecb'],
['agua de rosas','ffc3bd','ac2644','3c2340','fff2cb'],
['panal de miel','ffc258','a52a20','302644','fff4ca']]
function ctx(w,h=w){
 let a=document.createElement('canvas')
 a.width=w;a.height=h
 return a.getContext('2d')
}
let seed
function r(){return (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296}
function line(c,d,f,w){
 c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.stroke(new Path2D(d))
}
function dot(c,x,y,n,f){
 c.fillStyle=f;c.beginPath();c.arc(x,y,n,0,7);c.fill()
}
function shade(g,...a){a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g}
function wood(){
 let c=ctx(900,1100),a=c.createImageData(900,1100),d=a.data,v=Array.from({length:1600},()=>r()*23)
 for(let i=0;i<990000;i++){
 let x=i%900,y=i/900|0,t=y+x*.17+sin(x*.008+y*.006)*8+sin(x*.012)*2,
 k=v[t+30|0]+16*r()+6*sin(t*1.3)+8*sin(t*.11)+6*sin(t*.033)-(t%210<3?36:0)
 d[i*4]=118+k;d[i*4+1]=62+k*.83;d[i*4+2]=37+k*.55;d[i*4+3]=255
 }
 c.putImageData(a,0,0)
 c.fillStyle=shade(c.createRadialGradient(360,440,0,450,550,556),'#ffb45775','#581e1826','#251828cc','#141b2c')
 c.fillRect(0,0,900,1100)
 return c.canvas
}
function ball(f){
 let c=ctx(340);c.translate(170,170)
 dot(c,0,0,158,f);c.save();c.clip()
 for(let j=0;j<8;j++){
 c.rotate(1.89)
 for(let y=j?15+r()*40:-202;y<220;y+=12){
 let d='M-170 '+y+'Q0 '+(y-130+r()*20)+' 170 '+y
 line(c,d,'#1608189a',19);line(c,d,f,14)
 line(c,d,r()<.5?'#fff4d432':'#2204141a',8)
 c.translate(0,-4);line(c,d,'#fff5df4a',3);c.translate(0,4)
 c.setLineDash([2,7]);line(c,d,'#50142447',10);c.setLineDash([])
 }
 }
 c.restore()
 for(let j=0;j<1300;j++){
 c.rotate(2.4);let y=r()*166
 line(c,'M0 '+y+'q12 -7 19 2',j%2?'#fff7d75c':f+'70',.95)
 }
 return c.canvas
}
function stitch(){
 let c=ctx(64)
 for(let s of [-1,1]){
 let d='M32 55 Q'+(32+s*14)+' 39 '+(32+s*18)+' 9'
 line(c,d,'#1d091457',23);line(c,d,'#17061d2a',15)
 for(let j of [-4,4]){
 c.save();c.translate(j,-2)
 line(c,d,'#ffe9b632',8)
 c.translate(-2,-2);line(c,d,'#fffde848',3);c.restore()
 }
 for(let j=0;j<5;j++){
 let y=13+j*9,x=32+s*(18-j*2)
 line(c,'M'+(x-8)+' '+(y-5)+'l16 10','#44203560',2)
 }
 }
 return c.canvas
}
seed=32
const desk=wood(),loop=stitch()
function build([lines,i,k],W=1344){
 seed=75
 let [,base,red,ink,gold]=colors[k].map(x=>'#'+x),a=ctx(1)
 function font(c,n){c.font='700 '+n+'px Jost,Futura,sans-serif'}
 font(a,100)
 if(lines.length<3){
 let i=lines.findIndex(x=>a.measureText(x).width>940)
 if(i>=0){
 let s=GIFT.letters(lines[i]),m=s.length/2|0,k=s.map((x,j)=>x==' '?j:0).filter(Boolean).sort((a,b)=>Math.abs(a-m)-Math.abs(b-m))[0]
 lines=lines.slice();if(k||s.length>20&&GIFT.way(lines[i])!='rtl')lines.splice(i,1,s.slice(0,k||m).join('').trim(),s.slice(k||m).join('').trim())
 }
 }
 let w=max(...lines.map(s=>a.measureText(s).width/100)),l=lines.length,
 n=2*Math.ceil(min(86,max(32,w*6+5))),c=ctx(n),j=n/2,
 z=min((n-10)/w,n*.4/l,n*.235),h=n*.43/l,b=n*.46
 c.fillStyle=base;c.fillRect(0,0,n,n)
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
 let e=min(y,n-1-y),u=Math.abs(x-j+.5),v=Math.abs(u%8-4)
 if(e<2||x<2||x>=n-2||e==4&&v<1||e==3&&v<2||e==2&&v>3){
 c.fillStyle=e==4?gold:e==3?red:e==2?ink:e<2?red:base
 c.fillRect(x,y,1,1)
 }
 if(u>n*.26&&u<n*.43&&(Math.abs(y-n*.27)+Math.abs(u-n*.35)<n*.044||Math.abs(y-n*.27)<n*.011||Math.abs(u-n*.35)<n*.009&&Math.abs(y-n*.27)<n*.078)&&Math.abs(y-n*.27)<n*.09){
 c.fillStyle=gold;c.fillRect(x,y,1,1)
 }
 }
 c.save()
 let m=n*.355
 c.translate(j-m/2,n*.27-m/2);c.scale(m/24,m/24)
 c.fillStyle=red;c.fill(P[i][2]);c.strokeStyle=ink;c.lineWidth=1.65;c.lineCap=c.lineJoin="round";c.stroke(P[i][3]);c.restore()
 font(c,z);c.textAlign='center';c.fillStyle=ink
 lines.forEach((s,i)=>{
 c.direction=GIFT.way(s)
 let d=c.measureText(s)
 c.fillText(s,j,b+h*(i+.5)+(d.actualBoundingBoxAscent-d.actualBoundingBoxDescent)/2,n-9)
 })
 let data=c.getImageData(0,0,n,n).data,g=ctx(W),u=1280/n
 g.scale(W/1344,W/1344);g.translate(32,32);g.scale(u,u)
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
 let t=(x+y*n)*4,X=x+.12*r()+.14*sin(y*.6),T=y+.08*r()+.17*cos(x*.32)
 g.fillStyle='rgb('+data.slice(t,t+3)+')'
 if(x==3&&y==8||x==n-5&&y==n-6)g.fillStyle=gold
 g.fillRect(X-.12,T-.12,1.28,1.32)
 g.drawImage(loop,X-.09,T-.08,1.14,.99+.19*r())
 g.fillStyle=r()<.5?'#fff8dc0d':'#130d260f';g.fillRect(X,T,1,1)
 line(g,'M'+X+' '+T+'q'+r()+' '+(r()-.5)+' '+(r()*2-1)+' '+(r()*2-1),'#fff8da55',.034)
 }
 g.globalCompositeOperation='source-atop'
 g.fillStyle=shade(g.createLinearGradient(0,0,4,0),'#2a102d67','#fff2ca42','#fed0')
 g.fillRect(-1,0,6,n)
 g.fillStyle=shade(g.createLinearGradient(0,n-5,0,n),'#17021d00','#ffdd9748','#24112484')
 g.fillRect(0,n-5,n,6)
 g.fillStyle=shade(g.createLinearGradient(0,0,0,4),'#1c071577','#fff3c433','#fff0')
 g.fillRect(0,0,n,4)
 g.fillStyle=shade(g.createLinearGradient(n-5,0,n,0),'#21001400','#ffefcd32','#15051c99')
 g.fillRect(n-5,0,6,n)
 return {n,g:g.canvas,ball:ball(red),red,b,h}
}
function scene(c,w,h,q,p,undo=false,hand,S=min(w/400,h/500)){
 let {n,g,red,ball}=q,u=320/n,a=Math.floor((undo?p*n:6+(n-6)*p)*n)/n,
 j=Math.floor(a),right=(j%2)^undo,x=(right?1-a+j:a-j)*320-160,
 bot=undo?-192+u*j:128*p,top=undo?-192:bot-j*u,
 bx=-94+16*sin(6*p),by=99+79*p,L=77-43*p,
 wave=sin(47*p*PI),X=26*sin(p*24),Y=top-13+wave*3+9*p**8
 c.save();c.imageSmoothingQuality='high';c.drawImage(desk,0,0,w,h)
 c.translate(w/2,h/2);c.scale(S,S);c.rotate(-.047)
 function yarn(d){
 line(c,d,'#2b1219b5',6);line(c,d,red,4.6);line(c,d,'#ffefcc58',1.5)
 }
 c.shadowColor='#120614bf';c.shadowBlur=S*12;c.shadowOffsetY=S*8
 c.fillStyle='#28151e'
 if(j)c.fillRect(-159,top,318,bot-top)
 c.shadowColor='transparent'
 if(undo&&p<1){
 let [l,m]=hand||[137,193]
 yarn('M'+x+' '+bot+'Q177 '+(bot+30)+' '+l+' '+m+'Q0 223 '+bx+' '+by)
 }else{
 yarn('M'+bx+' '+by+'C-183 '+(by+48)+' -188 '+top+' -145 '+top+'L'+X+' '+Y)
 if(hand)yarn('M147 '+bot+'Q185 116 '+hand.join(' '))
 else{dot(c,32,bot+81,7,red);yarn('M147 '+bot+'c51 70 -85 108 -73 58s82 40 -42 23')}
 }
 for(let s of [-1,1]){
 c.save();c.translate(X,Y);c.scale(s,1)
 c.rotate(-.71+.59*(undo?1:p)+s*.044*wave)
 let l=173-s*X*.92
 c.fillStyle=shade(c.createLinearGradient(0,-5,0,5),'#783729','#ffe09a','#ad5a2c','#64261e')
 c.fill(new Path2D('M-32 0L0 -5H'+l+'v10H0Z'))
 for(let z of [6,12,18])line(c,'M'+(l-z)+' -4v8','#452039',3)
 dot(c,l,0,11,'#532334');dot(c,l,-2,9,red);dot(c,l-3,-5,3,'#ffe0a1')
 c.restore()
 }
 if(!undo&&p<1)yarn('M'+X+' '+Y+'Q'+x+' '+(top-11)+' '+x+' '+top)
 if(!undo&&p<1)for(let i=-157;i<159;i+=u){
 let y=top-(j%2?i>x:i<x?1:0)*u
 line(c,'M'+i+' '+(y+2)+'q-1 -7 3 -3',red,2)
 }
 c.save();c.beginPath()
 if(j)c.rect(-168,top-1,336,bot-top+2)
 if(a>j)c.rect(right?x:-168,undo?bot:top-u-1,right?168-x:x+168,u+1)
 c.clip()
 c.drawImage(g,-168,undo?-200:bot-328,336,336)
 c.restore()
 c.translate(bx,by)
 c.shadowColor='#1e0912';dot(c,0,0,L*.89,red);c.shadowColor='transparent'
 c.save();c.rotate(-p*17);c.drawImage(ball,-L,-L,L*2,L*2);c.restore()
 dot(c,0,0,L*.93,shade(c.createRadialGradient(-.36*L,-.48*L,0,0,0,L),'#ffe9ab67','#ffe6ab00','#240c1dc9'))
 c.restore()
}
let q
function rows(t){
 let u=cl(t/8),l=q.h/q.n,z=(.54-.5*l-6/q.n)/(1-6/q.n)
 for(;z>0;z-=l/(1-6/q.n)){
 let d=u-z
 if(Math.abs(d)<.048)u-=.013*sin(d*PI/.048)
 }
 return cl(u)
}
function sound(rate,rip=false){
 seed=184
 let a=new AudioBuffer({sampleRate:rate,numberOfChannels:2,length:rate*(rip?1:12)})
 for(let j=0;j<2;j++){
 let y=a.getChannelData(j),v=0,b=0
 for(let i=0;i<rate*(rip?1:8);i++){
 let t=i/rate
 v+=.32*(r()-.5-v);b+=.1*(v-b)
 y[i]=(v-b)*(rip?.63+.39*sin(t*119):.13+.09*sin(32*t))
 }
 for(let t=.09;t<8&&!rip;t+=.09+r()*.15){
 let z=740+r()*500,h=.06+r()*.09
 for(let i=0;i<rate*.06;i++){
 let u=i/rate
 y[i+(t*rate|0)]+=h*Math.exp(-96*u)*(sin(6.28*z*u)+.54*sin(13.3*z*u)+r()-.5)
 }
 }
 for(let i=0;i<y.length;i++)y[i]=.8*Math.tanh(2.6*y[i])
 }
 return a
}
window.KNIT={seconds:12,draw(c,t,w,h){scene(c,w,h,q,rows(t))},sound}
let ac,src,muted=false
const tick=sound(44100),rip=sound(44100,true)
function hush(){src?.stop();src=null}
function wake(){
 if(muted)return
 try{ac??=new AudioContext();ac.resume().catch(()=>{})}catch{}
}
function play(a,offset=0){
 hush()
 if(muted||!ac||calm.matches)return
 src=ac.createBufferSource();src.buffer=a;src.loop=a==rip
 src.connect(ac.destination);src.start(0,offset)
}
let end,at,paused,rest,v,S,t=0,mode=0,drag,last,id,skip,file,take,old
function paint(){
 if(!take&&!D.open&&!document.hidden)
 scene(el.getContext('2d'),el.width,el.height,q,rows(t),(mode||paused)>=2,drag?.hand||(mode==2&&end?.map((x,i)=>x+([137,193][i]-x)*cl((now()-at)*5))),S)
}
function size(){
 if(take)return
 let w=el.clientWidth,h=el.clientHeight,d=min(2,devicePixelRatio,Math.sqrt(2400000/w/h))
 el.width=w*d;el.height=h*d;S=max(.1,min(w/400,(h-(h<=470&&w>=540?32:136))/500))*d
 paint()
}
function frame(){
 cancelAnimationFrame(id)
 if(take||D.open||document.hidden)return
 let a=now(),dt=a-last;last=a
 if(mode==3){
 t-=dt*4
 if(t<=0){mode=2;t=0;play(tick)}
 }else t+=dt*(mode==2?2:1)
 if(t>=8&&mode!=3||calm.matches){
 t=8;mode=0;hush()
 A.textContent='tira del estambre';A.hidden=M.hidden=false
 R.style.clipPath='inset(50%)';R.textContent=v[0].join(' ')
 el.setAttribute('aria-label','leer en letra grande')
 }else id=requestAnimationFrame(frame)
 paint()
}
function start(m){
 mode=m;last=now();R.textContent='';A.hidden=true
 play(m==3?rip:tick,m==3?0:t);el.setAttribute('aria-label','tejiendo');frame()
}
function tap(){
 if(mode||drag)return
 wake()
 if(paused){let m=paused;paused=0;return start(m)}
 if(t)GIFT.bigger(v[0].join('\n'))
 else start(1)
}
el.onclick=e=>{if(!e.detail||!skip)tap()}
el.onkeydown=e=>{
 if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)tap()}
}
A.onclick=()=>{
 if(paused)return tap()
 wake()
 if(!mode&&!drag){if(t&&calm.matches){t=0;el.setAttribute('aria-label','empezar a tejer');A.textContent='toca o tira para tejer';R.textContent='';paint()}else start(t?3:1)}
}
el.onpointerdown=e=>{
 if(paused||!e.isPrimary||mode||e.button||drag)return
 skip=false
 drag={id:e.pointerId,x:e.clientX,y:e.clientY}
 el.setPointerCapture(e.pointerId)
}
function move(e){
 if(e.pointerId!=drag?.id)return
 let d=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)*el.width/el.clientWidth/S
 if(d*S*el.clientWidth/el.width<10&&!skip)return
 skip=true
 if(t||mode){
 if(!mode){A.hidden=M.hidden=true;el.setAttribute('aria-label','tirando del estambre')}
 mode=2
 if(src?.buffer!=rip)play(rip)
 clearTimeout(rest);rest=setTimeout(()=>{if(drag&&mode==2)hush()},125)
 let x=e.clientX,y=e.clientY
 t=8*cl(1-max(d/280,(y-drag.y)/max(1,el.clientHeight-drag.y-24),(x-drag.x)/max(1,el.clientWidth-drag.x-24)))
 }
 let x=(e.clientX/el.clientWidth-.5)*el.width/S,y=(e.clientY/el.clientHeight-.5)*el.height/S
 drag.hand=[x*cos(.047)-y*sin(.047),y*cos(.047)+x*sin(.047)]
 cancelAnimationFrame(id);id=requestAnimationFrame(paint)
}
el.onpointermove=e=>{for(let p of e.getCoalescedEvents?.()||[])move(p);move(e)}
el.onlostpointercapture=el.onpointercancel=el.onpointerup=e=>{
 if(e.pointerId!=drag?.id)return
 if(e.type=='pointerup'){wake();move(e)}
 end=drag.hand;at=now();drag=null
 if(mode)start(2)
 else if(skip&&e.type=='pointerup')start(1)
 else if(skip)paint()
}
U.onclick=()=>{
 muted=!muted;GIFT.loud(!muted);U.textContent=muted?'sin sonido':'con sonido'
 if(muted)hush()
 else{wake();if(mode)play(drag||mode==3?rip:tick,t)}
}
const ideas=$('#idea'),cut=s=>GIFT.letters(s).slice(0,24).join('').trim()
for(let s of `gracias por/los calcetines
gracias/por llevarme
por la sopa/y por sentarte/conmigo
gracias por/las tijeras buenas
por darle de comer/a la gata otra vez/a petición suya
gracias por/guardar mi llave
gracias por/estar en pie/a las seis
por el pan/y la punta
gracias por/leer el borrador
por llevarme/a casa bajo la lluvia
feliz cumple/guárdame la esquina
que te mejores/ya puse el agua
mucha suerte/el lunes
te extraño/en la parada
ya estás en casa/ya tendí la cama
lo lograste/le conté al perro
feliz año nuevo/tú y yo, como siempre
suerte en/el nuevo trabajo
te guardé lugar/junto a la ventana
duerme bien/yo cuido al bebé`.split('\n'))ideas.add(new Option(s.replaceAll('/',' '),s))
P.forEach(([s])=>H.add(new Option(s)))
colors.forEach(([s])=>Y.add(new Option(s)))
function value(){
 let l=I.map(a=>cut(a.value)).filter(Boolean)
 if(!l.length){info.textContent='primero unas palabras';I[0].focus();return}
 return [l,H.selectedIndex,Y.selectedIndex]
}
function set(l){I.forEach((a,i)=>a.value=l[i]||'')}
function match(){
 if(H.dataset.manual)return
 let s=I.map(a=>a.value).join(' '),i=/\bteter/i.test(s)?60:P.findIndex(p=>p[1].test(s))
 H.selectedIndex=i<0?60:i
}
H.onchange=()=>H.dataset.manual=1
ideas.onchange=()=>{if(ideas.value){delete H.dataset.manual;set(ideas.value.split('/'));match();fresh();preview()}}
I.forEach(a=>a.oninput=()=>{
 let s=GIFT.letters(a.value);if(s.length>24)a.value=s.slice(0,24).join('')
 ideas.value='';match()
})
M.onclick=()=>{
 if(drag)return
 cancelAnimationFrame(id);hush();fresh()
 D.showModal();I[0].focus();preview()
}
$('#back').onclick=()=>D.close()
GIFT.fit(D)
function resume(){
 last=now();size()
 if(mode&&!D.open)frame()
}
D.onclose=()=>{fresh();if(mode)play(mode==3?rip:tick,t);resume()}
let wait
function preview(){
 clearTimeout(wait)
 wait=setTimeout(()=>{
 if(!D.open||take||document.hidden)return
 let l=I.map(a=>cut(a.value)).filter(Boolean)
 let a=build([l.length?l:[' '],H.selectedIndex,Y.selectedIndex],360),c=$('#mini').getContext('2d')
 c.clearRect(0,0,360,360);c.imageSmoothingQuality='high';c.drawImage(a.g,0,0,360,360);free(a)
 },200)
}
F.oninput=()=>{fresh();preview()}
F.onsubmit=e=>{
 e.preventDefault()
 let a=value()
 if(a){
 let s=GIFT.write(a)
 if(s.length>4096)return info.textContent='prueba con una nota más corta'
 GIFT.send(location.origin+'/es/knit/you/#'+s,{info,box})
 }
}
function free(a){if(a)a.g.width=a.ball.width=0}
function restore(){
 if(old){free(q);q=build(v);old=null}
 take=null;B.disabled=false
}
function fresh(){
 take?.abort();restore();file=null;B.textContent='en video'
 info.textContent='';box.hidden=true
}
const opt={width:1080,height:1350,fps:30,bitrate:4e6}
let film
import('/weightless/movie.js').then(async m=>{
 film=(await m.canFilm({...opt,sound:true})).ok?m.film:false
}).catch(()=>film=false)
B.onclick=async()=>{
 if(file){
 if(navigator.canShare?.({files:[file]})&&matchMedia('(pointer:coarse)').matches){
 try{await navigator.share({files:[file]})}catch{}
 return
 }
 let a=document.createElement('a')
 a.href=URL.createObjectURL(file);a.download=file.name;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000);return
 }
 let x=value()
 if(!x)return
 if(!film){info.textContent=film===false?'aquí no hay video. prueba con el enlace.':'un segundo y prueba otra vez';return}
 fresh()
 let a=take=new AbortController()
 B.disabled=true;B.textContent='0%'
 try{
 free(q);old=true;q=build(x)
 let r=await film({...opt,seconds:12,signal:a.signal,sound:sound(48000),draw:(c,t)=>window.KNIT.draw(c,t,1080,1350),onProgress:p=>B.textContent=Math.round(100*p)+'%'})
 if(a===take){file=new File([r.blob],'knit.mp4',{type:'video/mp4'});B.textContent='enviar el video'}
 }catch{if(a===take){fresh();info.textContent='prueba con el enlace'}}
 finally{if(a===take)restore()}
}
function load(){
 D.close();fresh();cancelAnimationFrame(id);hush()
 paused=t=mode=0;drag=null;free(q)
 R.textContent=R.style.clipPath='';A.textContent='toca o tira para tejer';A.hidden=false
 el.setAttribute('aria-label','empezar a tejer')
 try{
 let a=GIFT.read()
 if(!Array.isArray(a)||a.length!=3)throw 0
 let [l,i,k]=a
 if(!Array.isArray(l)||!l.length||l.length>3||l.some(x=>typeof x!='string'||!cut(x))||!Number.isInteger(i)||!P[i]||!Number.isInteger(k)||!colors[k])throw 0
 v=[l.map(cut),i,k];M.hidden=true;M.textContent='responde con otro'
 }catch{
 if(location.hash||location.pathname.endsWith('/you/'))R.textContent="falta parte del enlace. igual hay regalo."
 v=[['gracias,','jo'],60,0];M.hidden=false;M.textContent='haz uno'
 }
 q=build(v);size()
 delete H.dataset.manual;set(v[0]);H.selectedIndex=v[1];Y.selectedIndex=v[2];ideas.value=''
}
GIFT.nap(()=>{
 cancelAnimationFrame(id);drag=null;GIFT.close(ac);ac=src=null
 if(mode&&!muted){
 paused=mode;mode=0;skip=A.hidden=false
 A.textContent='toca para seguir';el.setAttribute('aria-label',A.textContent)
 }
},resume)
window.onresize=size;window.onhashchange=load
load()
document.fonts.load('700 22px Jost').then(()=>{if(!take){free(q);q=build(v);paint()}},()=>{})
})()
