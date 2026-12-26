/* Rock, paper, scissors by text, best of three. One makes three secret throws and sends the link, the other throws against them, and the match goes back for the first one to watch. It runs on trust: the throws are only scrambled in the link: pointcast.xyz/rps/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,C=$('canvas'),D=$('dialog'),N=$('nav'),H=$('h2'),S=$('#say'),J=$('#edit'),info=$('#status'),box=$('#link'),form=$('form'),[Q,Y,U,L,M,ok,cancel]=form.elements,
{min,max,sin,cos,PI,exp,abs,round}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),calm=matchMedia('(prefers-reduced-motion:reduce)'),
cut=(s,n)=>G.letters(s.trim()).slice(0,n).join(''),moves=['piedra','papel','tijera'],
blank=()=>['',0,'#f7ad68',0,0],other=['?',1,'#995436',0,0],
read=(p,i)=>Math.floor(p[4]/3**i)%3,win=(x,y)=>(x-y+4)%3-1
let q='quién lava los platos',n=3,a=blank(),b=other,host=true,replay=false,bad='',i=0,score=0,turn,t=0,drag,choice,raf,ac,clock,paused,busy,movie,file
function player(p){
let [s,k,h,l,v]=p
if(!Array.isArray(p)||p.length!=5||typeof s!='string'||!cut(s,16)||typeof h!='string'||!/^#[\da-f]{6}$/i.test(h)||![0,1].includes(l)||![k,v].every(Number.isInteger)||k<0||k>7||v<0||v>=243e6)throw 0
return [cut(s,16),k,h,l,v]
}
if(location.hash||location.pathname.includes('/you/'))try{
let v=G.read(),[s,m,x,y]=v
if(!Array.isArray(v)||v.length!=4||typeof s!='string'||!cut(s,40)||![3,5].includes(m))throw 0
let l=x===null?null:player(x),r=y===null?null:player(y)
if(!l&&!r)throw 0
q=cut(s,40);n=m;host=!!r;replay=!!(l&&r)
a=replay?l:r||a;b=replay?r:l||other
if(!host)a[1]=(b[1]+1)%8
}catch{bad="falta parte del enlace. igual hay regalo."}
function seal(){
a[4]=Math.floor(Math.random()*1e6)*243
}
if(!replay)seal()
function pair(j){
if(j<n)return [read(a,j),read(b,j)]
let h=a[4]+b[4]+11
let z=[h%3,(h+1+h%2)%3];return replay?z.reverse():z
}
function result(){
let s=((ended||replay)?loser[0]:b[0]=='?'?'sam':b[0])+' '+q.replace(/^¿?qui[eé]n(?:es)?\s+/i,'').replace(/[?.]+$/,'')+'.'
return s
}
const ink='#341c22',milk='#fff0bb',sun='#ffca52',red='#b33c27',colors=[red,'#126266','#46538b','#673556','#b96523','#386043','#263342','#b74458']
let c
function rect(f,x,y,w,h,r=0,line=0){
c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
if(line){c.strokeStyle=ink;c.lineWidth=line;c.stroke()}
}
function path(f,d,l=0){
let p=new Path2D('M'+d)
if(l){c.strokeStyle=f;c.lineWidth=l;c.stroke(p)}
else{c.fillStyle=f;c.fill(p)}
}
function text(s,y,size,col=ink,w=148){
c.fillStyle=col;c.direction=G.way(s);c.textAlign='center';c.font='bold '+size+'px Georgia,serif';c.fillText(s,0,y,w)
}
function hand(p,j,m,y,u){
let [,k,f,r]=p
c.save()
if(j)c.rotate(PI)
c.translate(0,y)
c.save()
if(r)c.scale(-1,1)
c.shadowColor='#4d1c1ba6';c.shadowOffsetX=8*abs(c.getTransform().a);c.shadowOffsetY=11*abs(c.getTransform().d)
rect(f,-40,-30,80,115,24,3)
c.shadowColor='transparent'
rect('#55192944',-37,18,74,47,18)
for(let i=3;i>=0;i--){
let a=m==1||m==2&&i<2?u:0
c.save();c.translate(i*22-33,-19+abs(i-1)*4)
c.rotate(a*(m==2?.65*i-.4:.18*i-.26))
let z=-23-a*[54,65,58,39][i]
rect(f,-11,z,22,27-z,11,2.5)
rect('#ffedd255',-8,z+4,5,14,3)
rect('#62232945',-9,14,19,10,5)
if(a>.55)rect('#fff4cf99',-7,z+5,14,14,5)
path('#53232899','-6 -2q6 -3 12 0m-10 4h7',1.5)
c.restore()
}
c.save();c.translate(-31,16);c.rotate(.73-1.53*u*(m==1)-.37*u*(m==2))
rect(f,-15,-50,29,69,14,2.5)
rect('#ffebca99',-10,-44,17,16,6)
path('#53232899','-9 -21h14',2);c.restore()
c.restore()
rect(colors[k],-71,46,142,790,14,4)
c.save();c.clip();c.globalAlpha=.44
for(let x=-68;x<72;x+=23){
if(k%2)rect(ink,x,45,10,750)
for(let y=58;y<505;y+=28){
c.save();c.translate(x,y)
if(k<2)c.rotate(.7)
if(k<4)rect(milk,-11,-4,24,8)
else if(k<6)rect(milk,-5,-5,10,10,6)
else path(sun,'0 -11L3 -3L9 0L3 3L0 11L-3 3L-9 0L-3 -3')
c.restore()
}
}
c.restore()
rect('#240c2244',-70,88,140,13)
rect(colors[k],-74,42,148,51,9,3)
rect(milk,-60,49,120,35,3)
c.setLineDash([3,3]);rect('#0000',-57,52,114,29,1,1);c.setLineDash([])
c.translate(0,67);if(j)c.rotate(PI)
text(p[0]||'tú',6,18,ink,106)
c.restore()
}
function art(ctx,v,w,h,row,live){
let still=live&&calm.matches,z=min(w/355,h/(live?492:582)),W=w/z,V=h/z,[x,y]=row||[choice,-1],d=win(x,y),u=row?E((v-5.7)*3):1,e=row?E(v-7):0,
bounce=0
c=ctx;c.save();c.setTransform(z,0,0,z,w/2,h/2)
let g=c.createLinearGradient(-175,-225,155,225)
;['#ac5129','#f4ac55','#dc8439','#924225'].forEach((f,i)=>g.addColorStop(i/3,f))
rect(g,-W/2,-V/2,W,V)
for(let y=-531;y<V/2;y+=118){
rect('#512022',-W/2,y,W,4);rect('#ffe49888',-W/2,y+4,W,2)
for(let x of [-148,148])rect(ink,x,y+15,6,6,4)
}
for(let i=1;i<410;i++)rect(i%3?'#74252926':'#ffdd9129',sin(i*125)*W*.6,cos(i*17)*V*.5,13+i%143,.4+i%2)
path('#46162f40','-1200 -900V900H-580L170 -900M1200 900V-900H590L-160 900')
path('#ffde7d44','-455 600L48 -600H112L-390 600')
for(let j of [-1,1]){
c.save();c.scale(j,1)
path('#77211999','95 0l7 -5 8 5 -8 5M113 0l75 -2v4')
c.restore()
}
for(let at of [1.45,3.35,6]){
let r=v-at
if(still||!row)break
bounce+=35*exp(-38*r*r)-28*exp(-15*(r+.47)**2)
if(r>0&&r<1)for(let i=0;i<58;i++){
let s=i%2?1:-1
c.globalAlpha=1-r
rect(milk,(i%4<2?-1:1)*(33+r*(60+i*2)),s*(68+sin(i*47)*97*r),2+i%5,3,2)
}
c.globalAlpha=1
}
if(still&&row){u=+(v>=6);e=+(v>=7.6)}
for(let j of [1,0])hand(j?b:a,j,j?y:x,107+33*u*(!!row||!j&&choice!=null)-bounce,u)
if(!row||!u){
if(row&&!still)c.globalAlpha=1-E((v-5.15)*2)
rect('#7d381a',-34,-34,68,68,34,2)
rect('#ffeeaa',-31,-31,62,62,31)
rect('#f7b850',-27,-27,54,54,27,2)
text(choice!=null?moves[choice]:b==other?'✦':'VS',8,choice!=null?16:23,ink,48)
}else{
c.save()
if(!still){
let v1=E((v-6)/.67)
c.scale(v1,v1)
}
if(!d)text('ja  ja  ja',6+(still?0:sin(30*v)*4),21)
else{
let k=d>0?x:y
for(let m of k?[(k+2)%3,k]:[0,2]){
c.save();c.translate((m==k?-1:1)*(48-(k==1?48:k?39:22)*e),0)
if(!m){
path('#443740','-30 21L-34 -5L-14 -25L15 -26L32 -3L26 19Z')
path('#a29586','-31 -5L-14 -22H12L2 -6Z')
path('#78636a','-29 -3H2L-7 16H-26')
}
if(m==1)for(let j of [-1,1]){
c.save()
if(k==2){c.translate(0,j*14*e);c.rotate(j*e*.27)}
rect(milk,-35,j<0?-28:0,70,28,2)
rect('#bc7947',-22,j*12,37,2)
if(k==1)path('#dfa558','-31 '+24*j+'h'+e*30+'l'+(-30*e)+' '+(-23*j*e))
c.restore()
}
if(m==2)for(let j of [-1,1]){
c.save()
if(k==0){c.scale(-1,1);c.translate(-7*e,0)}
c.rotate(j*(.48-(k?.4:.13)*e))
path(ink,'-17 1V-6H15L39 '+(k?0:27*e*j)+'L14 4Z')
rect(red,-32,-10,22,19,10,3);rect(sun,-5,-4,9,9,5)
c.restore()
}
c.restore()
}
}
c.restore()
}
if(!live){
rect(ink,-W/2,-V/2,W,46);text(q,30-V/2,20,milk,335)
if(v>9){
c.globalAlpha=E(v-9)
rect(ink,-W/2,-38,W,76)
if(G.letters(result()).length<26)text(result(),8,25,milk,334)
else{
text(loser[0]||'sam',-5,23,sun)
text(q.replace(/^¿?qui[eé]n(?:es)?\s+/i,''),21,21,milk,334)
}
}
}
c.restore()
}
let last=[0,2],loser=b,ended=false,wins=[0,0]
function selectRound(){
let j=0,total=0
do{total+=win(...pair(j++))}while(j<n||!total)
do{last=pair(--j)}while(win(...last)*total<=0)
loser=total>0?b:a
}
if(replay)selectRound()
function audio(rate,row=last,s=1){
let o=new AudioBuffer({sampleRate:rate,length:round(rate*12*s),numberOfChannels:2}),[x,y]=row,d=win(x,y),k=d>0?x:y
for(let j of [0,1]){
let a=o.getChannelData(j),seed=41+j
function add(at,f){
let p=round(rate*at*s),l=0
for(let i=0;i<rate*.68&&i+p<a.length;i++){
let t=i/rate,r=(seed=seed*16807%2147483647)/1073741824-1
l+=.27*(r-l)
a[i+p]+=f(t,r,l)*K(t*700)*K((.68-t)*10)
}
}
for(let r of [1.45,3.35,6])add(r,(t,x,l)=>.57*(l+sin(432*t-3*exp(-66*t)))*exp(-13*t)+.26*x*exp(-90*t))
add(7,(t,x,l)=>!d?.24*sin(1290*t+14*sin(34*t))*K(sin(t*33))**2*exp(-4*t):k==1?.55*l*(.65+.35*sin(117*t))*exp(-4*t):k?.4*x*exp(-32*(t%.14)-5*t):.24*sin(2990*t+8*sin(96*t))*exp(-6*t))
}
for(let j of [0,1]){let a=o.getChannelData(j);for(let i=0;i<a.length;i++)a[i]=.84*Math.tanh(1.15*a[i])}
return o
}
window.RPS={seconds:12,draw:(c,t,w,h)=>art(c,t,w,h,last),sound:r=>audio(r)}
function paint(){
if(!busy&&!document.hidden)art(C.getContext('2d'),t,C.width,C.height,turn,true)
}
function size(){
if(busy)return
let z=min(2,devicePixelRatio,Math.sqrt(26e5/(C.clientWidth*C.clientHeight)))
C.width=C.clientWidth*z;C.height=C.clientHeight*z;paint()
}
function menu(s){
N.replaceChildren();S.textContent=s;info.textContent='';box.hidden=true
}
function btn(s,f){
let e=document.createElement('button')
e.textContent=s;e.onclick=f;N.append(e);return e
}
function send(l,r,m=n){
let url=location.origin+'/es/rps/you/#'+G.write([q,m,l,r])
if(url.length>=900)return info.textContent='acorta los nombres o la frase'
G.send(url,{info,box})
}
function again(m){
if(replay)return send(null,[...b.slice(0,4),0],m)
n=m;seal();host=true;b=other;loser=b;wins=[0,0];score=i=t=0;turn=file=null;ended=false;last=[0,2];start()
}
let taking=false
function start(){
H.textContent=q
J.disabled=!!i||replay
menu(bad||(replay?a[0]+' vs. '+b[0]:host?'al mejor de '+n+' · jugadas secretas · de buena fe':b[0]+' te espera · al mejor de '+n+' · de buena fe'))
paint()
if(replay)btn('ver',roundNow)
else if(!a[0])btn(host?'¿qué nos jugamos?':'a jugar',edit)
else{
taking=true
S.textContent=(host?'en secreto · ':'')+'jugada '+(i+1)+' de '+n+(i&&!host?' · tú '+wins.join('–'):' · arrastra o toca')
moves.forEach((s,j)=>btn(['← ','↑ ','→ '][j]+s,()=>choose(j)))
}
}
function edit(){
clear();$('p').textContent='';Q.value=q;Q.disabled=!host;Y.value=a[0];U.value=a[2];L.selectedIndex=a[1];M.checked=!!a[3]
form.addEventListener('input',fit)
D.showModal();fit();(host?Q:Y).focus()
}
function fit(){
c=$('#swatch').getContext('2d')
c.setTransform(1.5,0,0,1.5,280,73)
c.clearRect(-187,-49,374,147)
hand([cut(Y.value,16),L.selectedIndex,U.value,+M.checked],0,0,0,1)
}
J.onclick=edit
;['diagonales rojas','cuadros verde azulado','rayas azules','cuadros ciruela','puntos color óxido','puntos verde pino','estrellas azul noche','estrellas rosas'].forEach(x=>L.add(new Option(x)))
cancel.onclick=()=>D.close()
G.fit(D)
form.oninput=e=>{
let a=e.target
if(!e.isComposing&&(a==Q||a==Y)){
let n=a==Q?40:16
if(G.letters(a.value).length>n)a.value=cut(a.value,n)
}
}
form.onsubmit=e=>{
e.preventDefault()
if(!Q.value.trim())return Q.focus()
if(!Y.value.trim())return Y.focus()
let s=cut(Q.value,40),p=[cut(Y.value,16),L.selectedIndex,U.value,+M.checked,242999999]
if(location.origin.length+G.write([s,n,p,host?['W'.repeat(64),0,p[2],0,p[4]]:b]).length>884)return $('p').textContent='un poco más corto, por favor'
q=s;a=p;seal()
bad='';D.close();start()
}
function choose(j){
if(!taking)return
clear()
taking=false;J.disabled=true
a[4]+=j*3**i
if(!host)return roundNow()
choice=j;paint();menu(moves[j]+' · bajo sello')
setTimeout(()=>{
choice=null;paint()
if(++i<n)return start()
menu('todo sellado · aquí hay confianza')
btn('enviar',()=>send(a,null))
btn('deshacer jugada',()=>{i--;a[4]-=read(a,i)*3**i;start()})
btn('rehacer',()=>{seal();i=0;start()})
},480)
}
C.onpointerdown=e=>{
if(!taking||drag||!e.isPrimary||e.button)return
C.setPointerCapture(e.pointerId);drag=e
}
C.onpointermove=e=>{
if(e.pointerId!=drag?.pointerId)return
let x=e.clientX-drag.clientX,y=e.clientY-drag.clientY
choice=Math.hypot(x,y)<24?null:abs(y)>abs(x)?1:x<0?0:2
paint()
}
function clear(){choice=drag=null;paint()}
C.onpointerup=e=>{
if(e.pointerId!=drag?.pointerId)return
C.onpointermove(e);let j=choice;clear();if(j!=null)choose(j)
}
C.onpointercancel=C.onlostpointercapture=e=>{if(e.pointerId==drag?.pointerId)clear()}
window.onkeydown=e=>{
if(!taking||drag||D.open||e.repeat||e.metaKey||e.ctrlKey||e.altKey)return
let j=['ArrowLeft','ArrowUp','ArrowRight'].indexOf(e.key)
if(j<0)j=['r','p','s'].indexOf(e.key.toLowerCase())
if(j>=0){e.preventDefault();choose(j)}
}
let announced,spoken
function pause(){
cancelAnimationFrame(raf);G.close(ac);ac=null;clear()
if(turn&&!ended){paused=true;menu('en pausa');btn('seguir',resume)}
}
function roundNow(){
turn=pair(i);t=0;announced=false
resume()
}
function resume(){
paused=false
menu(announced?spoken:i==n?'empate · la casa desempata al azar':'round '+(i+1))
try{
ac??=new AudioContext()
ac.onstatechange=()=>{if(ac?.state=='interrupted')pause()}
ac.resume().catch(()=>{})
let s=ac.createBufferSource()
s.buffer=audio(24000,turn,.29);s.connect(ac.destination);s.start(0,t*.29)
}catch{}
clock=performance.now()-290*t;paint();tick()
}
function tick(){
if(paused||document.hidden)return
let before=t;t=(performance.now()-clock)/290
let [x,y]=turn,d=win(x,y)
if(!announced&&t>=6){
announced=true
S.textContent=spoken=a[0]+' · '+moves[x]+', '+b[0]+' · '+moves[y]+'. '+(d?(d>0?a:b)[0]+' gana':'empate')
}
if(!calm.matches||t>=12||[6,7.6].some(x=>before<x&&t>=x))paint()
if(t<12){raf=requestAnimationFrame(tick);return}
score+=d;i++;if(d)wins[+(d<0)]++
if(i<n||!score){
if(replay||i==n)return roundNow()
turn=null;start();return
}
ended=true;G.close(ac);ac=null
selectRound()
turn=last;t=12;paint()
H.textContent=result()
menu((score>0?a:b)[0]+' gana '+max(...wins)+'–'+min(...wins)+' · se ve la jugada ganadora · '+(replay?b[0]+' empieza la próxima':'enviar el resultado'))
let note=document.createElement('span')
note.style.cssText='position:absolute;clip-path:inset(50%);width:1px'
note.textContent=' '+result()
S.append(note)
if(!replay)btn('enviar',()=>send(b,a))
btn('en video',film)
btn('otra vez',()=>again(n))
if(n==3)btn('al mejor de cinco',()=>again(5))
}
G.nap(pause,size)
let opt={width:1080,height:1350,fps:30,bitrate:4e6}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
async function film(){
if(file){
if(navigator.canShare?.({files:[file]})){
try{await navigator.share({files:[file]})}catch(e){if(e.name!='AbortError')info.textContent='intenta compartir otra vez'}
return
}
let e=document.createElement('a')
e.href=URL.createObjectURL(file);e.download=file.name;e.click()
setTimeout(()=>URL.revokeObjectURL(e.href),30000);return
}
if(!movie)return info.textContent='prueba con el enlace'
busy=N.inert=true
try{
let r=await movie({...opt,seconds:12,sound:audio(48000),draw:(c,t)=>RPS.draw(c,t,1080,1350),onProgress:p=>this.textContent=round(p*100)+'%'})
file=new File([r.blob],'high-noon.mp4',{type:'video/mp4'})
this.textContent='enviar o guardar'
}catch{this.textContent='reintentar'}
finally{busy=N.inert=false;size()}
}
new ResizeObserver(size).observe(C)
window.onresize=size;window.onhashchange=()=>location.reload()
size();start()
document.fonts.load('400 16px Jost').then(size,size)
})()
