/* A bowl of alphabet soup. Stir it and the noodles spell what somebody wrote: pointcast.xyz/noodles/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),el=$('canvas'),ctx=el.getContext('2d'),D=$('dialog'),W=$('textarea'),N=$('input'),S=$('select'),F=$('#film'),I=$('#status'),B=$('#link'),A=$('#stir'),M=$('#mute'),Y=$('#say')
const {sin,cos,min,max,abs,hypot,exp}=Math,C=x=>max(0,min(1,x)),L=GIFT.letters,now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)')
for(let s of ['pollo con fideos','tomate','miso','chícharos','calabaza','estrellitas'])S.add(new Option(s))
let seed,R=()=>(seed=seed*16807%2147483647)/2147483647
function pad(w,h=w){
 let a=document.createElement('canvas')
 a.width=w;a.height=h;return a.getContext('2d')
}
function dot(c,x,y,r,f,h=r){
 c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,0,0,7);c.fill()
}
function grad(g,...a){
 a.forEach((s,i)=>g.addColorStop(i/(a.length-1),s));return g
}
function kitchen(w,h,z,n){
 seed=7
 let c=pad(w,h),q=w/z+h/z
 c.translate(w/2,h/2);c.scale(z,z)
 let box=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)},g=(a,b,...s)=>grad(c.createLinearGradient(a,a,b,b),...s)
 box(-q,-q,q*2,q*2,g(-180,200,'#ffdf9d','#da9956','#ab602a'))
 for(let i=0;i<2500;i++)dot(c,(R()-.5)*q,(R()-.5)*q,160*R(),i%2?'#ffe9ac22':'#7f330614',R())
 let y=h/z/2
 if(y>330){
 c.lineWidth=5
 for(let i of [8,12]){
 c.strokeStyle=i==8?'#84441691':'#fff0b886'
 c.beginPath();c.roundRect(i-w/z/2,i-y,w/z-2*i,2*y-2*i,23);c.stroke()
 }
 }
 c.save();c.rotate(-.28)
 box(-220,96,480,270,'#ffefd3')
 c.beginPath();c.rect(-220,96,480,270);c.clip()
 for(let i=0;i<50;i++){
 box(i*10-220,96,5,270,'#38666047')
 box(-220,i*10+96,480,5,'#38666047')
 }
 c.restore()
 c.save();c.translate(80,210);c.rotate(-.19)
 c.shadowColor='#481900aa';c.shadowBlur=z*6;c.shadowOffsetY=z*5
 let metal=r=>g(-r,r,'#fff','#667379','#fffdeb','#838381','#33271f','#efd8ba','#fff')
 c.fillStyle=grad(c.createLinearGradient(0,-12,0,12),'#443c33','#fbf7e6','#9a9586','#d9dbd3','#635447')
 c.fill(new Path2D('M-30 6 Q-80 1 -194 12 C-227 14 -227 -15 -194 -13 Q-85 -3 -30 -6Z'))
 dot(c,0,0,46,metal(32),31)
 c.shadowColor='transparent'
 dot(c,2,-1,41,grad(c.createRadialGradient(13,11,4,0,0,43),'#fffde9','#cead88','#504738','#989d96','#fefbde'),27)
 dot(c,17,9,14,'#ffffffaa',3)
 c.restore()
 c.shadowColor='#3d1505bb';c.shadowOffsetY=z*17;c.shadowOffsetX=z*10;c.shadowBlur=z*22
 dot(c,0,0,181,'#743921');c.shadowColor='transparent'
 let white=g(-114,130,'#fff','#fff8df','#c9b6a0'),blue='#26566d'
 for(let [r,f] of [[182,white],[177,blue],[174,white],[169,blue],[168,white],[161,g(-110,110,'#9a7354','#fff8db')]])dot(c,0,0,r,f)
 let [a,b]=['ffbc36 933708','f24c14 730c07','e6a955 752e11','aab43e 344112','ff9f12 a43404','ffcc42 9b400e'][n].split(' ')
 dot(c,0,0,151,grad(c.createRadialGradient(26,40,34,0,0,152),'#'+a,'#'+a,'#'+b))
 for(let i=0;i<3600;i++){
 let t=i*2.4,r=149*R()**.5,x=r*cos(t),y=r*sin(t)
 dot(c,x,y,R()**6*3+.3,['#fff99629','#59200022','#ff85161a'][i%3])
 }
 for(let i=0;i<110;i++){
 let t=i*2.4,r=143*R()**.4,x=r*cos(t),y=r*sin(t),u=R()**3*4+.7
 dot(c,x,y,u,'#80260366');dot(c,x,y,u*.85,'#ffcc423d');dot(c,x-u*.4,y-u*.47,u*.23,'#fffcd8de')
 }
 c.rotate(.42)
 for(let i=0;i<2;i++){
 for(let x of [-280,196])box(x,-q,55,q*2,grad(c.createLinearGradient(x,0,x+55,0),'#30203700','#30203730','#30203735','#30203700'))
 c.rotate(1.57)
 }
 return c.canvas
}
function pasta(s){
 let a=pad(120,126)
 if(/^[A-Z]$/.test(s)){
 let h='u2y.ln u039eifiotxu 9315apvxt u028etwu 40uy.fi 40u.fi 9315apvxtjh 0u.4y.fj 04.2w.uy 4etxvp 0u.4fy 0uy u0h4y u0y4 139etxvpa51 u039eif 139etxvpa51.my u039eif.hy 9315biotxvp 04.2w 0apvxt4 0w4 0vhx4 0y.4u 0h4.hw 04uy'.split(' ')[s.charCodeAt()-65]
 a.lineJoin=a.lineCap='round'
 for(let [y,d,f] of [[36,23,'#6b2b0499'],[32,21,'#ba6418'],[27,20,'#ffda77'],[24,12,'#fff2ab'],[21,4,'#fffed5']]){
 a.strokeStyle=f;a.lineWidth=d;a.beginPath()
 for(let line of h.split('.'))[...line].forEach((v,i)=>{
 let k=parseInt(v,36)
 a[i?'lineTo':'moveTo'](36+k%5*12,y+12*(k/5|0))
 })
 a.stroke()
 }
 return a.canvas
 }
 a.font='700 76px Jost,system-ui'
 let w=Math.ceil(a.measureText(s).width)+22
 a.canvas.width=min(w,3500)
 a.font='700 76px Jost,system-ui';a.textAlign='center';a.direction=GIFT.way(s);a.lineJoin='round'
 for(let [y,d,f] of [[94,13,'#6724069c'],[91,9,'#b46218'],[86,6,'#fff8bd']]){
 a.lineWidth=d;a.strokeStyle=f;a.strokeText(s,w/2,y)
 }
 a.fillStyle=grad(a.createLinearGradient(0,30,0,87),'#fffbd6','#ffe797','#ffd476')
 if(/\p{Extended_Pictographic}/u.test(s)){
 a.shadowColor='#994511';a.shadowOffsetY=7;a.fillText(s,w/2,86)
 a.shadowColor='#fff7a5';a.shadowOffsetY=-4
 }
 a.fillText(s,w/2,86)
 return a.canvas
}
function cook([w,n,k]){
 seed=41
 let text=w+(n?', '+n:''),a=L(text.replace(/\s+/g,' ').replace(/[a-z]/g,x=>x.toUpperCase())),lines=[],p=[],m=max(7,Math.ceil((a.length*1.53)**.5))
 while(a.length){
 let i=m
 if(a.length>m)while(i>0&&a[i]!=' ')i--
 if(i==1&&a[0]==',')i=m
 lines.push(a.splice(0,i||m).join('').trim())
 if(a[0]==' ')a.shift()
 }
 let z=min(39,...lines.map((s,i)=>213/hypot(L(s).length,2*i+1-lines.length)))
 lines.forEach((s,j)=>{
 let b=L(s),y=z*(j-(lines.length-1)/2)
 if(/\p{L}/u.test(s.replace(/[A-Z]/g,''))){
 let h=pasta(s),r=min(z/95,z*b.length/h.width),d=h.width/b.length
 b.forEach((_,i)=>p.push({h,l:i*d,d,x:r*((i+.5)*d-h.width/2),y,r}))
 }else b.forEach((u,i)=>{
 if(u!=' '){let h=pasta(u);p.push({h,x:z*(i-(b.length-1)/2),y,r:z/max(101,h.width*.86)})}
 })
 })
 let count=p.length,stock={}
 for(let i=count;i<90;i++){
 let t=(i-count)*6.283/(90-count),r=i%2?137:119
 let u=k==5&&i%3?'★':'SOUPABCDEFJKLMNRTXYZ'[i%20]
 p.push({h:stock[u]??=pasta(u),x:r*cos(t),y:r*sin(t),r:.155,extra:true})
 }
 p.forEach((o,i)=>Object.assign(o,{a:6.28*R(),b:(i+.5)**.5*14,t:R()*6,u:0,v:0}))
 return {p,k,text}
}
let bg,key,Z
function draw(c,w,h,g,t,spin,speed,f){
 let z=min(w/395,h/532),id=[w,h,g.k,z]+''
 if(key!==id){bg=kitchen(w,h,z,g.k);key=id}
 c.drawImage(bg,0,0)
 c.save();c.translate(w/2,h/2);c.scale(z,z)
 let v=min(1,abs(speed)/3)
 c.save();c.rotate(spin)
 for(let i=0;i<6;i++){
 c.strokeStyle=i%2?'#fff7c877':'#62250244'
 c.lineWidth=1+v*4;c.beginPath()
 c.arc(0,0,148-v*5*(1+sin(t*6+i)),i,i+.46);c.stroke()
 }
 c.restore()
 for(let i=0;i<43;i++){
 let a=i*2.4+spin*(1+i%9*.04)+t*.06,b=(35+i*47%106)*(1-f)+(116+i%4*7)*f
 c.save();c.rotate(a)
 if(i>=31){
 let d=2+i%4
 dot(c,b,0,d,'#ffcf574d');dot(c,b-d*.5,-1,1,'#fffad9cf')
 }else if(i<19){
 dot(c,b,0,7,i%3?'#67370588':'#833400bb',10)
 dot(c,b,-2,6,i%3?'#69812d':'#fb6812',9)
 dot(c,b-2,-4,2,i%3?'#b3ba57':'#ffaf30',5)
 }else{
 c.strokeStyle='rgba(255,249,186,'+(.15+.4*v)+')'
 c.lineWidth=1.6;c.beginPath();c.arc(0,0,b,0,.07+.59*v);c.stroke()
 }
 c.restore()
 }
 for(let [i,o] of g.p.entries()){
 if(o.gone)continue
 let {a,b,u,h,d=h.width,r,extra}=o,j=f,l=t*.6+a+spin,q=i*2.4+spin+.43*sin(b/44+t*.45+spin)+.08*sin(l)+u*.006
 let rad=b+5*cos(l)
 let x=o.x,y=o.y
 if(extra){
 let r=sin(l*.27)*.043
 x-=o.y*r;y+=o.x*r
 }
 o.X=(rad*cos(q)+u)*(1-j)+x*j
 o.Y=(rad*sin(q)+o.v)*(1-j)+y*j
 if(j<1)for(let k=0;k<i;k++){
 let p=g.p[k],x=o.X-p.X,y=o.Y-p.Y,r=x*x+y*y
 if(!p.gone&&r<324){
 let u=(18/(r**.5||1)-1)*(1-j)
 o.X+=u*x;o.Y+=u*y
 }
 }
 let m=139/max(139,hypot(o.X,o.Y))
 c.save();c.translate(o.X*=m,o.Y*=m)
 c.rotate((o.t+3*sin(spin*.53)+sin(l))*(1-j)+(extra?o.a:d==120?.09*sin(a*7):0)*j)
 let s=(.205+.027*sin(l))*(1-j)+r*j
 c.scale(s,s);c.globalAlpha=extra?.64-.43*j:1-.15*(1-j)*(1+.78*sin(l))
 c.drawImage(h,o.l||0,0,d,126,-d/2,-63,d,126)
 c.restore()
 }
 c.lineCap='round'
 for(let i=0;i<4;i++){
 let b=(t*.32+i/4)%1,x=sin(i*4)*94,y=-34-150*b
 for(let w of [8,16,24]){
 c.lineWidth=w;c.strokeStyle='rgba(255,255,240,'+sin(b*3.14)*.055+')'
 c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+49,y-47,x-41,y-51,x+7,y-107);c.stroke()}
 }
 c.restore()
 return z
}
function sound(rate,len=10){
 let a=new AudioBuffer({length:rate*len,sampleRate:rate,numberOfChannels:1}),d=a.getChannelData(0),h=0
 seed=31
 for(let i=0;i<d.length;i++){
 let t=i/rate,p=t%.87,u=t%.113
 h+=.062*(R()-.5-h)
 d[i]=2.4*min(1,t*300,(len-t)*8)*(.008*sin(754*t)+.005*sin(371*t)+.06*h+
 (t<2.61?.105*exp(-10*p)*(sin(p*9800)+.6*sin(p*16233))+.48*h*(1+sin(t*13)*.4)+.033*exp(-39*u)*sin(u*(1230+u*24500+280*sin(t*18))):0))
 }
 return a
}
let ac,mute=false,last=-1
function hush(){GIFT.close(ac);ac=null}
let ping,swish
function play(short=false){
 if(mute||document.hidden)return
 try{
 if(ac?.state==='interrupted')hush()
 if(!ac){
 ac=new AudioContext()
 ac.onstatechange=()=>{if(ac?.state==='interrupted')hush()}
 }
 ac.resume().catch(()=>{})
 let b=ac.createBufferSource()
 if(!short){play.last?.stop();play.last=b}
 b.buffer=short?(ping??=sound(24000,.31)):(swish??=sound(24000,4));b.connect(ac.destination);b.start()
 }catch{}
}
el.ontouchend=el.onclick=()=>{if(!mute)ac?.resume().catch(()=>{})}
M.onclick=()=>{
 mute=!mute;M.textContent=mute?'activar sonido':'silenciar'
 GIFT.loud(!mute);if(mute)hush();else play(true)
}
let original,soup,down,raf,when=0,spin=0,v=0,start=-99,f=0,busy,shown=false
function frame(){
 cancelAnimationFrame(raf)
 if(busy||D.open||document.hidden)return
 let t=now(),dt=min(.05,t-when),still=calm.matches
 when=t
 v*=exp(-dt*1.15);spin+=dt*v
 let aim=start>0&&!down?.drag?C((t-start-.75)/2.3):0
 if(still){f=start>0?1:0;spin=v=0}
 else f+=min(1,dt*8)*(aim*aim*(3-2*aim)-f)
 if(f>.999)f=1
 if(!shown&&f>.997&&(still?start>0:aim>0)){
 shown=true;Y.textContent=soup.text;Y.tabIndex=0;A.textContent='otra vuelta'
 }
 for(let o of soup.p){o.u*=exp(-dt*2);o.v*=exp(-dt*2)}
 Z=draw(ctx,el.width,el.height,soup,still?0:t,still?0:spin,v,f)
 if(!still)raf=requestAnimationFrame(frame)
}
function size(){
 if(busy||D.open)return
 let d=min(devicePixelRatio,2,1600/max(innerWidth,innerHeight))
 el.width=el.clientWidth*d;el.height=el.clientHeight*d;frame()
}
function scatter(){
 if(soup.p.some(o=>!o.gone))for(let o of soup.p)o.gone=false
 start=0;shown=false;Y.tabIndex=-1;Y.textContent=''
}
function stir(){
 scatter();start=now();play();v=5;frame()
}
function serve(data){
 preview=null;original=data;soup=cook(data);f=spin=v=0;down=null;scatter()
 A.textContent='dale una vuelta';size()
}
A.onclick=()=>{
 if(soup.p.every(o=>o.gone)){soup.p.forEach(o=>o.gone=false);scatter();f=0;A.textContent='dale una vuelta';play(true);frame()}
 else stir()
}
Y.onclick=()=>GIFT.bigger(Y.textContent)
Y.onkeydown=e=>{if(e.key=='Enter'||e.key==' ')Y.click()}
const pos=e=>[(e.clientX/el.clientWidth-.5)*el.width/Z,(e.clientY/el.clientHeight-.5)*el.height/Z]
el.onpointerdown=e=>{
 let [x,y]=pos(e)
 if(!e.isPrimary||e.button||soup.p.every(o=>o.gone)||hypot(x,y)>167)return
 el.setPointerCapture(e.pointerId)
 down={x,y,id:e.pointerId}
}
el.onpointermove=e=>{
 if(e.pointerId!==down?.id)return
 let [x,y]=pos(e),dx=x-down.x,dy=y-down.y
 if(!down.drag&&hypot(dx,dy)<5)return
 if(!down.drag){scatter();down.drag=true}
 if(ac?.state=='running'&&now()-last>.8){play(true);last=now()}
 v=max(-6,min(6,v+(x*dy-y*dx)/4700))
 for(let o of soup.p){
 let r=1/(1+((o.X-x)**2+(o.Y-y)**2)/2000)
 o.u+=dx*r;o.v+=dy*r
 }
 down.x=x;down.y=y
}
el.onpointerup=e=>{
 if(e.pointerId!==down?.id)return
 let {x,y,drag}=down;down=null
 if(drag){start=now();play();frame();return}
 let best,d=17
 for(let o of soup.p){
 let r=hypot(x-o.X,y-o.Y)
 if(!o.gone&&r<d){d=r;best=o}
 }
 eat(best)
}
el.onkeydown=e=>{
 if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)A.click()}
 if(e.key=='Backspace'){e.preventDefault();eat(soup.p.find(o=>!o.gone))}
}
function eat(best){
 if(!shown){if(!start)stir();return}
 if(!best)return
 for(let o of soup.p)if(o===best||best.d&&o.h===best.h)o.gone=true
 play(true)
 if(soup.p.every(o=>o.gone)){A.textContent='¿más?';scatter()}
 frame()
}
el.onpointercancel=el.onlostpointercapture=e=>{
 if(e.pointerId!==down?.id)return
 if(down.drag)start=now()
 down=null;frame()
}
GIFT.nap(()=>{if(down?.drag)start=now();down=null;hush();cancelAnimationFrame(raf)},gap=>{if(start>0)start+=gap;size()})
calm.onchange=onresize=size
const sample=['que te mejores','jo',0]
function load(){
 D.close()
 let a=sample,bad=false
 try{
 let x=GIFT.read()
 if(!Array.isArray(x)||x.length!=3||![0,1].every(i=>typeof x[i]=='string'&&x[i].length<901&&L(x[i]).length<=(i?18:60))||!x[0].trim()||!Number.isInteger(x[2])||x[2]<0||x[2]>5)throw 0
 a=x
 }catch{bad=!!location.hash||location.pathname.includes('/you/')}
 serve(a)
 if(bad)Y.textContent="falta parte del enlace. igual hay regalo."
}
onhashchange=load
const trim=a=>L(a.value.slice(0,900)).slice(0,a===N?18:60).join('')
function value(){
 return [trim(W).trim()||'que te mejores',trim(N).trim(),S.selectedIndex]
}
$('#make').onclick=()=>{
 D.elapsed=start>0?now()-start:0
 preview=null;hush();D.showModal();W.focus()
}
GIFT.fit(D)
$('#close').onclick=()=>D.close()
D.onclose=()=>{
 if(start>0)start=now()-D.elapsed
 preview=null;size()
}
D.oncancel=e=>{if(busy)e.preventDefault()}
const lines="te guardé la cuchara buena|nadie te quita tu lugar en el sofá|los platos pueden presentar una queja|vaya martes el de hoy|traje el tazón que no hace ruido|el gato cubre tu turno|hasta los chícharos están en pijama|apagué la luz grande|un lago pequeño con almuerzo dentro|te toca la esquina de la cobija|el timbre está de vacaciones|la ropa sucia no tiene planes|dejé lo crujiente aparte|la tetera preguntó por ti|el pan tostado lleva sombrero|escribí esto con el almuerzo|el chat del grupo puede pedir turno|un tazón lleno de casi nada que hacer|te guardé la última estrella|no hace falta contestar en fideos".split('|')
let file,clip,movie,preview
const sizeOf={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...sizeOf,sound:true})).ok?m:false).catch(()=>movie=false)
function fresh(){
 preview=file=null;I.textContent='';B.hidden=true;F.textContent='en video'
}
$('form').oninput=e=>{
 let a=e.target
 if(!e.isComposing&&(a===N||a===W))a.value=trim(a)
 fresh()
}
$('#pick').onclick=()=>{
 let prev=W.value;do W.value=lines[Math.floor(Math.random()*20)];while(W.value==prev);fresh()
}
$('form').onsubmit=e=>{
 e.preventDefault()
 let s=GIFT.write(value())
 if(s.length>4096){I.textContent='un poco más corto, por favor';return}
 GIFT.send(location.origin+'/es/noodles/you/#'+s,{info:I,box:B})
}
window.SOUP={
 seconds:10,
 draw(c,t,w,h){
 let u=max(0,t-1.8),r=C((t-2.8)/3)
 draw(c,w,h,clip||(preview??=cook(D.open?value():original)),t,4*(min(t,1.8)+1-exp(-u)),4*exp(-u),r*r*(3-2*r))
 },
 async sound(rate){return sound(rate)}
}
F.onclick=async()=>{
 if(file){
 try{if(navigator.canShare?.({files:[file]}))return await navigator.share({files:[file]})}catch(e){if(e.name=='AbortError')return}
 let a=document.createElement('a')
 a.download=file.name;a.href=URL.createObjectURL(file);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
 }
 if(!movie){I.textContent=movie===false?'aquí no hay video. el enlace sigue funcionando.':'espera un momento y prueba otra vez';return}
 I.textContent='';B.hidden=true
 busy=true;$('form').inert=true;F.textContent='0%'
 try{
 clip=cook(value())
 let made=await movie.film({...sizeOf,seconds:10,sound:sound(48000),draw:(c,t)=>SOUP.draw(c,t,1080,1350),onProgress:p=>F.textContent=Math.round(100*p)+'%'})
 file=new File([made.blob],'soup.mp4',{type:'video/mp4'});F.textContent='enviar el video'
 }catch{fresh();I.textContent='aquí no hay video. el enlace sigue funcionando.'}
 finally{clip=null;$('form').inert=busy=false;size()}
}
load()
document.fonts.load('700 76px Jost').then(()=>{let a=cook(original);a.p.forEach((o,i)=>o.gone=soup.p[i]?.gone);soup=a;preview=null;frame()},()=>{})
})()
