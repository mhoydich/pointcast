/* A lunchbox somebody packed for them, for a first day, an exam, a long shift or a night at the hospital. Two clasps, up to five things out of sixteen, a note on the napkin and a second one underneath it all. They send the box back with one small thing in it. It is lunch: nothing in it is about how much or how healthy: pointcast.xyz/lunchbox/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),V=$('dialog canvas'),H=$('select'),[N,U,L]=D.querySelectorAll('input'),W=$('textarea'),S=$('#say'),A=$('nav'),I=$('#status'),F=$('#film'),
{min,max,abs,round,sin,cos,PI,exp}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),list=s=>s.split('|'),
foods=list('sándwich|naranja|papel aluminio|termo|bola de arroz|samosa|empanadillas al vapor|tamal|fruta cortada|huevo|pizza|sopa|galleta|cerezas|croissant|rollo de mermelada|dibujo de una estrella|concha de mar|cadena de clips|media galleta'),
lids=list('cohete|caballo|cisne de noche|faro|ballena|tulipán|velero|cometa'),
notes=list("todo esto ya te lo sabes. come primero.|ve y lúcete.|cuéntame dónde guardan las plumas buenas.|yo también estoy en la sala de espera. en espíritu.|ojalá te toque el asiento de la ventana.|para ese rato tan largo de en medio.|qué gusto que te hayan elegido.|cuando llegues a casa todavía estaré en pie."),
secrets=list("mira en tu bolsillo izquierdo.|se me nota tanto el orgullo que da pena.|eres mi noticia favorita.|ya puse el agua a calentar.|el perro ayudó.|te guardé el pedazo de la esquina.|después ven a buscarme.|ya hiciste lo más difícil."),
sample=['jo',0,[0,1,2,3],notes[0],secrets[0]],
cream='#fff1c9',red='#da4935',blue='#164664',dark='#452633',gold='#ffb337',green='#46804a',ice='#8adad4',
art=list('M-33 35L-74 43L-37 1Q-12 -68 71 -71Q70 7 4 36L-38 74Z|M-61 68Q-29 27 -50 -38L-31 -70L-18 -45L13 -62L12 -36L79 16L56 46L7 23L34 68Z|M-78 8Q-18 28 13 9C42 -4 -11 -70 42 -69Q66 -67 66 -41Q24 -56 53 3Q78 74 -38 49Z|M-31 63L-18 -35H18L31 63ZM-30 -34L0 -70L30 -34Z|M-29 -8Q39 -76 78 -5Q75 61 -21 35L-65 4L-92 11L-78 -11L-80 -40L-58 -18Z|M-53 -66L-22 -43L0 -78L22 -43L53 -66Q52 8 5 9V73H-4V9Q-51 5 -53 -66|M-86 24H88L49 60H-53ZM-7 -78V14H-70Z|M-64 -21L4 -78L64 -21L0 63Z')
let data=sample,clip,file,movie,busy,c,ac
function check(a){
if(!Array.isArray(a)||a.length!=5)return false
let [n,i,f,w,u]=a
return [n,w,u].every((s,j)=>typeof s=='string'&&s.length<800&&G.letters(s).length<=[20,100,40][j])&&n.trim()&&w.trim()&&Number.isInteger(i)&&lids[i]&&Array.isArray(f)&&f.length&&f.length<=5&&new Set(f).size==f.length&&f.every(k=>Number.isInteger(k)&&foods[k]&&(k<16?u.trim():!u&&f.length==1))
}
function b(f,x,y,w,h,r=0){c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function o(f,x,y,r,h=r){c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,0,0,7);c.fill()}
function p(f,s,w){
let z=new Path2D('M'+s)
if(w){c.lineWidth=w;c.strokeStyle=f;c.stroke(z)}
else{c.fillStyle=f;c.fill(z)}
}
function at(x,y,k=1,a=0){c.save();c.translate(x,y);c.rotate(a);c.scale(k,k)}
function end(){c.restore()}
function metal(x,w){
let g=c.createLinearGradient(x,0,x+w,6)
;['#3b4250','#d5dad1','#fffbed','#848991','#44434b','#dee6dd','#666975'].forEach((v,i)=>g.addColorStop(i/6,v))
return g
}
function write(s,n,w){
c.textAlign='center';c.direction=G.way(s);c.fillStyle='#172b55'
c.font='italic '+n+'px "Bradley Hand",Noteworthy,Georgia,serif'
c.fillText(s,0,n*.3,w)
}
function paper(s,v){
at(0,0,1,-.06)
let h=66+v*36
b('#39221944',-57,-h/2+3,118,h)
b(cream,-59,-h/2,118,h)
for(let i=-55;i<56;i+=4)o('#c6a878',i,-h/2+3,.6)
let l=G.fold(s,18)
let g=min(11,94/l.length)
if(v)l.forEach((s,i)=>{at(0,(i-(l.length-1)/2)*g);write(s,g*.91,108);end()})
if(v<1){
at(-59,0);c.scale(1-v,1)
b('#fff8de',0,-h/2,118,h)
p('#e1c59d','0 -33L118 33H0')
b(red,8,-33,2,66);b(red,13,-33,1,66)
end()
}
end()
}
function food(i,v,t){
o('#25152544',2,9,53,41)
if(!i){
for(let k of [0,1]){
at(0,0,1,PI*k)
let tri='-50 -45H42L-50 40Z'
p(green,tri);o(gold,-26,-22,21)
o(green,-26,-22,18);o('#98b94d',-26,-22,16)
for(let x of [-34,-18])o(dark,x,-28,3)
p(dark,'-35 -19Q-26 -7 -17 -19',3)
at(0,-4-v*40,1,v*.38)
p('#b96226',tri,6);p(cream,tri)
for(let j=0;j<13;j++)o('#eac285',-41+j*5,-38+j*7%16,1.5)
end();end()
}
}else if(i==1){
o(cream,0,0,42)
for(let j=0;j<9;j++){
at(0,0,1,j*.698)
p(gold,'0 -4L-12 -36Q0 -41 12 -36Z');end()
}
c.beginPath();c.arc(0,0,46,v*6.27,6.28);c.strokeStyle='#f99514';c.lineWidth=10;c.stroke()
if(v){at(46,0,v);p('#ff8712','0 0q27 22 0 33t-20 16q13 22 -42 10',10);end()}
}else if([2,12,19].includes(i)){
if(i==19){c.beginPath();c.rect(-50,-44,100,51);c.clip()}
o('#9e4c25',0,4,40);o('#df9143',0,0,40)
for(let j=0;j<16;j++)o(dark,32*sin(j*79),24*cos(j*8),3+j%2)
if(i!=19&&v<1)for(let j=0;j<10;j++){
at(0,0,1,j*.628)
p(i==2?metal(-26,51):cream,'-24 -48L6 -55L26 -43L'+(j%3*8-8)+' '+(14-78*v)+'Z')
end()
}
}else if(i==3||i==11){
b(metal(-34,68),-34,-56,68,112,13)
b(i==3?red:green,-34,-24,68,68,6)
b(cream,-34,-8,68,6);b(cream,-34,2,68,2)
o(dark,0,-47,27,9)
at(36*v,-42-23*v,1,v*1.3)
b(metal(-38,76),-38,-18,76,35,6)
for(let j=-32;j<34;j+=5)b('#2225',j,-14,2,26)
end()
}else if(i==4||i==5||i==10){
at(0,0,1,i==10?PI:0)
let tri='-50 36Q-60 28 -9 -48Q0 -59 10 -46Q59 29 50 36Q41 49 -50 36'
p('#a95328',tri,5);p(i==4?cream:gold,tri)
for(let j=0;j<37;j++)o(i==4?'#ccb77e':'#a0431866',sin(j*33)*(5+j),j*2-35,2,1)
if(i==4)b('#173932',-17,3,34,44,2)
if(i==10)for(let j=-1;j<=1;j++)o(red,j*19,j?19:-12,10)
if(i==5)p('#b4672e','-7 -42L5 18L42 33',3)
end()
}else if(i==6||i==14){
for(let j=-1;j<=1;j++){
at(j*19,j*.9*27,1,-.53)
o('#945232',0,3,33,15)
for(let k=-4;k<5;k++)o(i==6?cream:k%2?'#ce6627':gold,k*7,0,7,16-abs(k)*2)
end()
}
}else if(i==7){
at(0,0,1,.65)
b(gold,-25,-45,50,90,8)
for(let k of [-1,1])for(let j=0;j<13;j++)b(j%2?'#bf8234':'#ecc569',k*(2*j+17*v),-57,4,114-j)
b(cream,-35,-11,70,4)
end()
}else if(i==8||i==13){
for(let j=0;j<7;j++){
let x=34*sin(j*4),y=29*cos(j*4)
if(i==13)p(green,x+' '+y+'L15 -52',2)
o(i==13?red:[gold,red,green][j%3],x,y,16);o('#fff9',x-5,y-7,4,2)
}
}else if(i==9){
for(let j of [-1,1]){o(cream,j*23,j*14,25,33);o(gold,j*23,j*14,17)}
}else if(i==15){
o(cream,0,0,47)
for(let j=0;j<120;j++)o(red,j*.34*sin(j/7),j*.34*cos(j/7),4)
}else if(i==16){
b(cream,-43,-48,86,96);p(red,'0 -38L22 30L-34 -13H34L-22 30Z',3)
}else if(i==17){
for(let j=-5;j<=5;j++){at(0,36,1,j*.18);o(j%2?cream:'#ffae89',0,-37,9,40);end()}
}else for(let j=-1;j<=1;j++){b(metal(-10,20),-10,j*31-22,20,44,9);b('#73767c',-6,j*31-18,12,36,6)}
if(v&&[2,3,11,12].includes(i))for(let j=0;j<3;j++){
c.globalAlpha=v*.63*(c.canvas==C?calm.matches?0:1-E(t-atime-1.9):1)
p(cream,(j*12-14)+' '+(i==2||i==12?-21:-50)+'q'+(21*sin(t*4+j))+' -12 0 -32t3 -24',3)
}
}
let flips=[],gone=new Set,focus=null,atime,raf,scale,places,ready=false
function scene(ctx,t,w,h,a,l,r,id,u,live=false){
let [name,i,foodlist,note,secret]=a,z=min(w/400,h/480),v=E((t-max(l,r)-.32)/1.17),q=E(u/.54),items=[...foodlist,-1]
c=ctx;c.save();c.lineJoin=c.lineCap='round'
c.translate(w/2,h/2);c.scale(z,z)
b('#944a32',-2e3,-2e3,4e3,4e3)
for(let i=0;i<540;i++)b(i%61?'#ffd98d19':'#46182b99',sin(i*7)*480-380,i*93%800-400,730,i%61?1:3)
if(live){scale=z;places=[];ready=v==1}
function shell(){
b(metal(-180,360),-183,-189,366,388,45)
b(dark,-177,-184,354,368,40)
}
c.shadowColor='#200c22ab';c.shadowBlur=14*z;c.shadowOffsetY=13*z
shell();c.shadowColor='transparent'
b('#93a4a2',-174,-181,348,360,38)
b('#d9dbbf',-165,-173,330,342,33)
for(let j=0;j<59;j++)o('#aa582c',139*sin(j*37),146*cos(j*11),1+j%3)
if(live&&gone.has(1))p('#fb951e','-118 123q-56 45 4 23t74 10',12)
let col=items.length>3?2:1,px,py,k
items.forEach((g,j)=>{
if(live&&gone.has(g))return
let m=col==2?Math.ceil(items.length/2):items.length,d=j<m?0:1,n=d?items.length-m:m
let x=d?81:col==2?-81:0,y=((j-d*m+.5)/n-.5)*333,s=min(1.25,2.55/n)
if(live)places.push([g,x,y])
if(g==id){px=x;py=y;k=s;return}
if(ctx.canvas==V&&drop?.[0]==g)y-=86*(1-E((now()-drop[1])*4))
at(x,y,s,.08*sin(g+1))
if(g<0)paper(note,0);else food(g,0,t)
end()
})
if(live&&gone.size==items.length){
let f=E((u-.1)/.66)
at(0,-13,1.5+.7*f);paper(secret||note,f);end()
}
if(v<1){
at(0,-189)
c.transform(.99+.01*cos(v*3),0,-.09*sin(v*3.14),cos(v*PI/2),0,0)
c.translate(0,189);shell()
let f=[blue,'#994537','#252950','#488aa0',blue,green,red,'#484170'][i]
b(f,-173,-181,346,362,37)
b(metal(-154,308),-155,-164,310,327,27)
b(f,-152,-161,304,321,25)
for(let j=0;j<77;j++)o(cream,137*sin(8*j),140*sin(27*j),j%3*.85)
at(0,-24,1.24)
o(i==2?blue:gold,0,0,102);o(i==2?cream:red,36,-35,36)
p(dark,art[i].slice(1),6);p(i==4?ice:cream,art[i].slice(1))
p([red,dark,gold,red,dark,green,blue,red][i],['-53 22L-89 82L-24 50M-1 3L-10 51L-31 10','-15 -16l15 3 -12 5','62 -48l19 9 -20 1','-23 4l44 -15 4 22 -51 15','47 -5l8 1 -5 6','0 55Q-58 51 -50 18Q-10 16 0 55','3 -45V14H61','-64 -21H64L0 63Z'][i])
if(!i){o(blue,27,-27,17);o(ice,27,-27,10)}
end()
for(let j=0;j<95;j++)b('#fffbdb55',sin(32*j)*164,sin(j*7)*160,2+j%11,.8)
at(0,132,1,-.04);b(cream,-99,-22,198,44);write(secret?name:'de '+name,26,180);end()
b('rgba(255,250,216,'+.65*sin(PI*v)+')',-170,-179,340,358,38)
end()
b(metal(-150,300),-147,-190+384*cos(v*PI/2),294,8*sin(v*PI),4)
}
for(let j of [0,1]){
at(j?109:-109,183)
let f=metal(-25,50),y=E((t-(j?r:l))/.26)
b(dark,-24,-17,48,38,5);b(f,-24,-15,48,32,5)
b(dark,-17,-11,34,20,3)
c.scale(1,1-2*y)
b(f,-19,-38,38,48,6);b('#fff8',-18,-35,36,3);b(dark,-14,-29,28,8,3);b(f,-24,3,48,9,4)
end()
}
if(px!=null){
b('rgba(26,15,29,'+.67*q+')',-2e3,-2e3,4e3,4e3)
at(px*(1-q),py*(1-q),k+((id<0?2.86:id==3||id==11||!id?2.13:2.68)-k)*q)
if(id<0)paper(note,E((u-.3)*2))
else food(id,E((u-.38)*1.6),t)
end()
}
c.restore()
}
function sound(rate=24000,k=-1){
let b=new AudioBuffer({sampleRate:rate,length:rate*(k<0?12:1),numberOfChannels:2}),s=67
for(let j=0;j<2;j++){
let a=b.getChannelData(j)
for(let [o,n] of k<0?[[.55,0],[1.5,1],[1.91,2],[4,6],[7,9]]:[[0,k]]){
let v=0
for(let i=0;i<rate;i++){
let t=i/rate,x=(s=s*16807%2147483647)/1073741824-1
v+=.17*(x-v)
let r=n<2?t-.12:t,d=n==2?8:n<2?18:28,f=1550+n*95
a[round(o*rate)+i]=.2*(n<2?x*exp(-40*t):0)+(r<0?0:exp(-d*r)*(.21*sin(f*r)+.09*sin(2.43*f*r)+.46*v))+(n<3?.19*x*exp(-80*abs(r-.047)):.08*v*sin(PI*t)**2)
}
}
}
return b
}
function play(k){
try{
ac??=new AudioContext()
ac.resume().catch(()=>{})
let n=ac.createBufferSource();n.buffer=sound(16000,k);n.connect(ac.destination);n.start()
}catch{}
}
window.LUNCHBOX={seconds:12,sound,draw(c,t,w,h){
let a=clip||data,k=[3,11,2,12].find(i=>a[2].includes(i))??a[2][0]
scene(c,t,w,h,a,.55,1.5,t<3.9?null:t<6.8?k:-1,t<6.8?min(t-3.9,6.8-t):t-6.8)
}}
function btn(parent,text,fn){
let b=document.createElement('button')
b.textContent=text;b.onclick=fn;parent.append(b);return b
}
function ui(move=true){
let [n,h,f,w,u]=data
A.replaceChildren()
let s=lids[h]+' · '+(u?'para ':'de ')+n
if(!ready){
for(let i of [0,1])if(flips[i]==null)btn(A,i?'broche derecho':'broche izquierdo',()=>snap(i))
}else if(focus!=null){
s=focus<0?w:focus==0?'una sonrisa de pepinillo':focus==2?'una galleta aún caliente':foods[focus]
btn(A,'sacar',take)
if(focus<0)btn(A,'letra grande',()=>G.bigger(w))
}else if(gone.size==f.length+1){
s=u||w
btn(A,u?'leer ambos':'letra grande',()=>G.bigger(w+'\n'+u))
if(u)btn(A,'devolver la lonchera',()=>edit(true))
}else{
s=(u?'almuerzo para ':'de ')+n
for(let i of [...f,-1])if(!gone.has(i))btn(A,i<0?'servilleta':foods[i],()=>take(i))
}
S.textContent=s
A.setAttribute('aria-label',ready&&!gone.size&&focus==null?f.map(i=>foods[i]).join(', ')+', servilleta':s)
if(move)A.firstChild?.focus({preventScroll:true})
}
let until=0
function paint(){
cancelAnimationFrame(raf)
if(document.hidden||D.open)return
let t=now(),was=ready
scene(C.getContext('2d'),t,C.width,C.height,data,flips[0]??Infinity,flips[1]??Infinity,focus,calm.matches?2:t-atime,true)
if(ready!=was)ui()
if(t<until)raf=requestAnimationFrame(paint)
}
function snap(i){
if(flips[i]!=null)return
play(i);flips[i]=calm.matches?-2:now()
if(flips[0]!=null&&flips[1]!=null)setTimeout(()=>{if(!document.hidden&&!D.open)play(2)},320)
until=now()+(calm.matches?0:1.6);ui();paint()
}
function take(i){
if(focus!=null){gone.add(focus);focus=null;atime=now()}
else{focus=i;atime=now();play(i+4)}
until=now()+(calm.matches?0:3)
ui();paint()
}
C.onclick=e=>{
let r=C.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)*C.width/r.width/scale,y=(e.clientY-r.top-r.height/2)*C.height/r.height/scale
if(!ready)return snap(+(x>0))
if(focus!=null)return take()
if(!places.length)return A.firstChild?.click()
let d=([,a,b])=>Math.hypot(x-a,y-b),p=places.sort((a,b)=>d(a)-d(b))[0]
if(p&&d(p)<105)take(p[0])
}
function size(){
C.width=round(2*C.clientWidth);C.height=round(2*C.clientHeight);paint()
}
let items=[0,1,2,3],gift=[16],reply=false,chosen,line=0,extra=0
lids.forEach(s=>H.add(new Option(s)))
N.value='jo';W.value=notes[0];U.value=secrets[0]
V.width=400;V.height=480
function draft(){
return reply?[data[0],data[1],gift,W.value.trim(),'']:[N.value.trim(),H.selectedIndex,items,W.value.trim(),U.value.trim()]
}
let message='lo encontré.',memo,drop
function refresh(e){
file=null;I.textContent='';L.hidden=true;F.textContent='en video'
let a=draft(),l=[N,H].includes(e?.target)?9:0
$('#count').textContent=reply?'algo para mandar de vuelta':items.length+' de 5 · toca para añadir o quitar'
scene(V.getContext('2d'),4,400,480,a,l,l,null,0)
let d=drop
if(d&&now()-d[1]<.26)requestAnimationFrame(()=>{if(D.open&&!busy&&drop==d)refresh()})
;[...$('section').children].forEach((b,i)=>b.setAttribute('aria-pressed',chosen.includes(i+(reply?16:0))))
}
function choose(i){
if(reply)gift=chosen=[i]
else if(items.includes(i))items.splice(items.indexOf(i),1)
else if(items.length<5)items.push(i)
else{drop=null;$('#count').textContent='ya se llenó · toca algo para sacarlo primero';return}
play(4+i)
drop=calm.matches?null:[i,now()]
refresh()
}
function edit(r){
reply=r;chosen=r?gift:items
if(r){memo=W.value;W.value=message}
for(let e of [H,N,U,$('#pick'),$('#more')])e.hidden=r
$('section').replaceChildren()
foods.forEach((s,i)=>{
if((i>=16)!=r)return
let b=btn($('section'),s,()=>choose(i))
let dragged=false
b.onclick=e=>{if(!e.detail||!dragged)choose(i)}
b.onpointerdown=e=>{
if(!e.isPrimary)return
dragged=false
b.setPointerCapture(e.pointerId)
b.onpointermove=a=>{if(b.hasPointerCapture(a.pointerId))b.style.translate=(a.clientX-e.clientX)+'px '+(a.clientY-e.clientY)+'px'}
b.onlostpointercapture=()=>b.style.translate=''
b.onpointerup=a=>{
dragged=Math.hypot(a.clientX-e.clientX,a.clientY-e.clientY)>9
if(!dragged)return
let v=V.getBoundingClientRect()
if(a.clientY<v.bottom&&a.clientY>v.top&&a.clientX>v.left&&a.clientX<v.right){
if(!chosen.includes(i))choose(i)
}
}
}
})
refresh();D.showModal();D.scrollTop=0
}
G.fit(D)
$('#make').onclick=()=>edit(false)
$('#back').onclick=()=>D.close()
D.oncancel=e=>{if(busy)e.preventDefault()}
D.onclose=()=>{if(reply){message=W.value;W.value=memo}size()}
D.oninput=e=>{drop=null;refresh(e)}
$('#pick').onclick=()=>{W.value=notes[++line%8];refresh()}
$('#more').onclick=()=>{U.value=secrets[++extra%8];refresh()}
function read(){
drop=null
let a=draft()
if(check(a))return a
if(!a[2].length){$('section button').focus();$('#count').textContent='elige algo para el almuerzo';return}
for(let [b,n] of reply?[[W,100]]:[[N,20],[U,40],[W,100]]){
let s=b.value.trim()
if(!s||s.length>=800||G.letters(s).length>n){
b.setCustomValidity((s?'un poco más corto · ':'falta completar ')+b.ariaLabel+' · hasta '+n)
b.focus();b.reportValidity();b.oninput=()=>b.setCustomValidity('');return
}
}
}
$('#send').onclick=()=>{
let a=read()
if(!a)return
let url=location.origin+'/es/lunchbox/you/#'+G.write(a)
if(url.length>=900)return I.textContent='un poco más corto para que quepa en el enlace'
G.send(url,{info:I,box:L})
}
const opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
F.onclick=async()=>{
if(file){
try{if(navigator.canShare?.({files:[file]}))return await navigator.share({files:[file]})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.download=file.name;a.href=URL.createObjectURL(file);a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),30000);return
}
if(!movie)return I.textContent='prueba con el enlace'
clip=read()
if(!clip)return
busy=D.inert=true;F.textContent='0%'
try{
let r=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>LUNCHBOX.draw(c,t,1080,1350),onProgress:p=>F.textContent=round(p*100)+'%'})
file=new File([r.blob],'lunchbox.mp4',{type:'video/mp4'});F.textContent='enviar o guardar'
}catch{F.textContent='reintentar'}
finally{busy=D.inert=false;clip=null}
}
let bad=false
if(location.hash||location.pathname.includes('/you/'))try{
let a=G.read()
if(!check(a))throw 0
data=a
}catch{bad=true}
G.nap(()=>{G.close(ac);ac=null;cancelAnimationFrame(raf)},size)
window.onresize=size;window.onhashchange=()=>location.reload()
size();ui(false)
if(bad)S.textContent="falta parte del enlace. igual hay regalo."
document.fonts.load('400 16px Jost').then(paint,paint)
})()
