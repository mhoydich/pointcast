/* A word search made from a sentence somebody wrote. The words go back into their places as they are found, and the letters nobody used say one more thing. The same sentence always makes the same square: pointcast.xyz/wordsearch/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),A=$('section'),H=$('#hint'),S=$('#say'),M=$('#make'),W=$('textarea'),Y=$('#extra'),B=$('[type=checkbox]'),F=$('#film'),info=$('#status'),box=$('#link'),
{min,max,abs,ceil,round,cos,sin,PI}=Math,L=G.letters,rtl=s=>G.way(s)=='rtl',now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
lines="tenías razón con lo del sofá|ven que hice de más|te guardé la taza buena|mira la luna esta noche|me ayudaste a pasar el jueves|el perro aún mira tu silla|guárdame el lugar de la ventana|extraño volver a pie contigo|pasé al tercer intento|hay pay en el refri|nos vemos en la banca de antes|haces más leves los días duros|encontré tu otro guante|por fin se pusieron rojos tus tomates|llámame a la hora que sea|ya leí el libro que me prestaste|ojalá vivieras al lado|la llave de repuesto es tuya|nos dieron la casita azul|te volvería a elegir".split('|')
let seed,R=()=> (seed=seed*16807%2147483647)/2147483647,pick=a=>a[R()*a.length|0],
letters=s=>L(s).filter(x=>/[\p{L}\p{N}]/u.test(x)),cap=s=>s=='ß'?'ẞ':s.toUpperCase(),
// words that should never turn up by accident in the filling, written so that nobody has to read them here
bad=RegExp(atob('ZnVja3xzaGl0fHBpc3N8Y29ja3xkaWNrfGN1bnR8Yml0Y2h8YmFzdGFyZHxhc3N8cHVzc3l8dHdhdHx3YW5rfHByaWNrfHNsdXR8d2hvcmV8ZmFnfG5pZ2d8a2lrZXxzcGljfHRpdHM/fGN1bXxjcmFwfGRpbGRvfHBvcm58cGVuaXN8dmFnaW5hfHNleHxhcnNlfHBvb3B8YW5hbHxidXR0fHN1Y2t8Ym9vYnxwZW5kZWp8cHV0W2FvXXxwdXRpdHxmb2xsfGNvbmNoW2FvXXxtaWVyZHxjdWxvfGNvbm98cG9sbGF8cGVuZXxqb2R8Z2lsaXB8Y2Ficm9ufGhvc3RpYXxjaGluZ3xwaW5jaGV8bWFyaWN8dmVyZ2F8Y29qb1tubV18bWFtb258dGV0YXx6b3JyYXxjYWd8Y2FjYXxwZWRvfGJvbHVkfHBpamF8Z2FyY2h8Y3VsZXJ8cGljaFthb118cGVycmF8Y2hvdFthb118Z3VhcnJhfHBhalthb118bWFtYWRhfGNvamVyfGNvZ2VyfGh1ZXZvbnxjYXJhanxvamV0ZXxqZXJrfGRvdWNoZXxib2xsb2NrfGZhcnR8bmF6aXxyZXRhcmR8ZHlrZXxzaGFnfGJvbmVyfGppenp8ZGFtbnxoZWxsfHBpbXB8YnVzdHl8aG9lfHNrYW5rfGt1bnR8c2NyZXc='))
function build([text,extra,hard]){
text=text.trim().normalize().replace(/\s+/g,' ')
extra=extra.trim().normalize()
let words=text.split(' '),list=[],secret=letters(extra),all=letters(text)
if(words.some(w=>L(w).length>72)||words.length>10||!all.length||all.length>60||L(extra).length>24)throw 0
seed=43
for(let x of text+extra)seed=(seed*31+x.codePointAt(0))%2147483647||1
for(let word of words){
let a=letters(word)
for(let i=0;a.length||!i;i++){
let l=ceil(a.length/ceil(a.length/12))||0,b=a.splice(0,l)
list.push({word:i||a.length?b.join(''):word,b,l,join:i})
}
}
let todo=list.filter(o=>o.l>2)
if(!todo.length)todo=list.filter(o=>o.l)
let order=todo.slice().sort((a,b)=>b.l-a.l),n,grid,hidden,owner
let pool=all.slice()
if(/[a-z]/i.test(text))pool.push(...'etaoinshrdlucmfwypbgkv')
function clean(i){
for(let d of [1,n,n-1,n+1]){
let t='',m,r=[]
for(let k=-11;k<=11;k++){
let j=i+k*d
if(j<0||j>=n*n||j%n!=i%n+k*(d==1?1:d-n))continue
if(!k)m=t.length
t+=grid[j].normalize('NFD').toLowerCase().match(/[a-z]/)?.[0]||'.'
r.push(j)
}
for(let [v,x,a] of [[t,m,r],[[...t].reverse().join(''),t.length-m-1,r.slice().reverse()]]){
for(let y=max(0,x-8);y<=x;y++){
let b=v.slice(y).match(bad)
if(b&&!b.index&&y+b[0].length>x&&(!owner[i]||a.slice(y,y+b[0].length).some(j=>owner[j]!=owner[i])))return false
}
}
}
return true
}
for(let z=0;z<100;z++){
n=min(12,max(9,order[0].l,ceil(Math.sqrt((all.length+secret.length)*1.7)))+(z/8|0))
owner=[];grid=Array(n*n).fill('')
let free=grid.map((_,i)=>i)
for(let i=free.length-1;i;i--){
let j=R()*(i+1)|0;[free[i],free[j]]=[free[j],free[i]]
}
let ok=order.every(o=>{
let f=rtl(o.word)?-1:1
for(let q=0;q<500;q++){
let a=pick(free),dx=pick([f,0,f]),dy=dx?pick([0,1]):1
if(hard&&(o==order[0]||R()<.5)){dx=-dx;dy=-dy}
let p=o.b.map((_,i)=>a+(dx+n*dy)*i)
if(p.some((j,i)=>grid[j]!==''||j%n!=a%n+dx*i))continue
o.p=p;p.forEach((j,i)=>{grid[j]=cap(o.b[i]);owner[j]=o})
if(p.every(clean))return true
for(let j of p){grid[j]='';owner[j]=null}
}
return false
})
if(!ok)continue
free=free.filter(j=>!grid[j])
hidden=free.splice(0,secret.length).sort((a,b)=>a-b)
for(let [i,j] of hidden.entries())grid[j]=cap(secret[i])
if(!hidden.every(clean)||!free.every(j=>{
for(let k=0;k<36;k++){
grid[j]=cap(k<30?pick(pool):pick('qxz'))
if(clean(j))return true
}
return false
}))continue
let row=0,x=0
for(let o of list){
o.w=max(1,o.l)*min(15,730/max(1,all.length))
if(o.join&&x)x-=8
if(x+o.w>320){x=0;row++}
o.x=x;o.row=row;x+=o.w+10
}
for(let r=0;r<=row;r++){
let group=list.filter(a=>a.row==r),v=max(...group.map(a=>a.x+a.w))
for(let o of group)
o.x=180+(rtl(text)?-1:1)*(o.x+o.w/2-v/2)
}
return {text,extra,hard,list,todo,n,grid,hidden,h:454+row*29}
}
throw 0
}
let paper=document.createElement('canvas'),c=paper.getContext('2d'),ink='#221e1a',lead='#343441',rust='#9c2e1a'
function rect(f,x,y,w,h){c.fillStyle=f;c.fillRect(x,y,w,h)}
function print(s,x,y,n,f,w,face='Georgia,serif'){
c.direction=G.way(s);c.textAlign='center';c.textBaseline='middle';c.fillStyle=f;c.font=n+'px '+face;c.fillText(s,x,y,w)
}
paper.width=1080;paper.height=1680;c.scale(3,3)
seed=12
let g=c.createLinearGradient(0,0,360,120)
'e3d2ad f9efd4 eee2c6 e4d6b8 f5eacc'.split(' ').forEach((x,i)=>g.addColorStop(i/4,'#'+x))
rect(g,0,0,360,560)
for(let i=0;i<65000;i++)rect(i%2?'#70421013':'#fff9',R()*360,R()*560,R()*.9,.4)
for(let i=0;i<48;i++){
c.strokeStyle='#7532130c';c.lineWidth=.4+R()*2.3;c.beginPath()
c.arc(339+R()*4,29+R()*4,54+R()*6,1.2+R()*2,3+R()*2);c.stroke()
}
for(let i=0;i<150;i++)rect('#8034172e',268+R()*70,8+R()*90,R()*1.8,R()*2)
rect(ink,16,12,328,1);rect(ink,16,15,328,.5)
print('sopa de letras',97,36,'italic bold 28',ink,160)
rect(ink,16,55,328,1.6)
rect(ink,16,381,328,1)
function pencil(x,y){
c.save();c.translate(x,y);c.rotate(-.19)
c.shadowBlur=9;c.shadowColor='#361a1188';c.shadowOffsetY=5
rect('#ac5b19',23,-6,170,12)
c.shadowColor='transparent'
for(let [i,f] of ['#ffce56','#eca31a','#ae5711'].entries())rect(f,23,i*4-6,151,4)
rect('#b96660',182,-6,16,12);rect('#e58e80',182,-5,16,6)
rect('#8f8167',173,-6,14,12);rect('#fff3c9',173,-4,14,3)
for(let i of [174,177,183,185])rect('#36271b88',i,-6,1,12)
c.fillStyle='#dfae71';c.fill(new Path2D('M0 0L23 -6Q26 -3 23 0Q27 4 23 6Z'))
c.fillStyle=ink;c.fill(new Path2D('M0 0L7 -2V2Z'))
c.restore()
}
let game,start,end,hold,from,to,hint,frame,file,movie,busy,at=-2
const K=x=>min(1,max(0,x)),ease=x=>K(x)**2*(3-2*K(x))
function scene(ctx,w,h,p,t,live){
let {grid,n,list,todo,extra,hidden}=p,d=314/n,X=i=>23+d*(i%n+.5),Y=i=>62+d*((i/n|0)+.5),last=todo.length,
fade=ease(live?(end?calm.matches?1:t-end-.25:0):t-8.2),tip
c=ctx;c.save()
let z=min(w/360,h/p.h)
if(!live)rect('#503026',0,0,w,h)
c.translate((w-360*z)/2,(h-p.h*z)/2);c.scale(z,z)
c.drawImage(paper,0,0,1080,p.h*3,0,0,360,p.h)
function loop(a,b,u,f=lead,move=false){
let x=X(a),y=Y(a),dx=X(b)-x,dy=Y(b)-y,l=Math.hypot(dx,dy),r=d*.41
c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx))
for(let j=0;j<3;j++){
c.beginPath();c.lineWidth=j?.55:1.5;c.strokeStyle=f;c.globalAlpha=(j?.31:.69)*(1-.74*fade)
for(let i=0;i<=104*u;i++){
let q=i/25,m=q%1*PI,A=q<1?q*l:q<2?l+r*sin(m):q<3?(3-q)*l:-r*sin(m),
b=q<1?-r:q<2?-r*cos(m):q<3?r:r*cos(m)
if(q>=4){A=(q-4)*l;b=-r}
A+=sin(i*.53+j+a)*.68;b+=sin(i*.34+j+b)*.73
c.lineTo(A,b)
if(move&&!j){
let g=l||1
tip=[x+(l?dx*A-dy*b:A)/g,y+(l?dy*A+dx*b:b)/g]
}
}
c.stroke()
}
c.restore()
}
grid.forEach((s,i)=>{
let a=hidden.indexOf(i),k=a<0?0:ease(fade*2-a/hidden.length)
c.globalAlpha=a<0?1-fade*(extra?.88:.67):1
print(s,X(i),Y(i)+1,'bold '+d*(.59+.12*k),a>=0&&k>.35?rust:ink,d*.81)
})
c.globalAlpha=1
for(let o of list){
let j=todo.indexOf(o),a=live&&o.hit||o.p,u=j<0?2:live?o.at?(t-o.at)*2.8:0:(t-.65)*max(last/7.35,.42)-j
if(u>0&&j>=0)loop(a[0],a.at(-1),K(u/.66),lead,u<.66)
let x=o.x,y=401+o.row*29
rect('#33291d99',x-o.w/2,y+10,o.w,.8)
if(u<=0){
for(let i=0;i<o.l;i++)rect('#60493299',x-o.w/2+(i+.5)*o.w/o.l,y+8,1.3,4)
}else{
let k=ease((u-(live?.13:.53))*2.1)
c.save()
c.translate(x,y);c.rotate(sin(x)*.025)
c.beginPath();c.rect(rtl(o.word)?o.w*(.5-k):-o.w/2,-14,o.w*k,28);c.clip()
print(o.word,0,0,'italic 21',lead,o.w,'Jost,cursive')
c.restore()
if(k>0&&k<1)tip=[x+(rtl(o.word)?-1:1)*o.w*(k-.5),y+sin(28*k)*5]
}
}
if(live){
if(hint)loop(hint.p[0],hint.p[hint.count-1],1,rust)
if(from!=null){loop(from,to,1);tip=[X(to)+d*.38,Y(to)]}
}
if(fade&&extra){
let k=ease(fade*2.5-1.5),y=p.h-19
c.globalAlpha=k
print(extra,180,y+5*(1-k),'italic bold 22',rust,314)
let w=min(314,c.measureText(extra).width),x=180+(rtl(extra)?.5-k:k-.5)*w
rect(rust,rtl(extra)?x:180-w/2,y+12,k*w,.8)
if(k&&k<1)tip=[x,y+12]
c.globalAlpha=1
}
pencil(...(tip||[154,57]))
c.restore()
}
function draw(){
cancelAnimationFrame(frame)
if(busy||G.reading()||document.hidden)return
let t=now()
scene(C.getContext('2d'),C.width,C.height,game,t,true)
let b=$('#slip')
if(b.clientWidth)b.getContext('2d').drawImage(C,0,-1140)
if(!calm.matches&&(t-at<.4||end&&t-end<1.35))frame=requestAnimationFrame(draw)
else if(end&&H.textContent!="leer"){
let s=document.createElement('span')
s.textContent=game.text+' '+game.extra+' '
let sec=max(1,round(end-start))
S.replaceChildren(s,sec+(sec==1?' segundo':' segundos'))
A.inert=true
H.textContent='leer'
M.textContent='responder con otro'
}
}
function size(){
if(G.reading()||busy)return
let {n,h}=game,w=min(innerWidth-12,490,max(296,(innerHeight-128)*360/h))
$('main').style.width=w+'px'
C.width=$('#slip').width=1080;C.height=h*3;$('#slip').height=C.height-1140
w=C.clientWidth
A.style.cssText='left:6.389%;width:87.222%;top:'+62*w/360+'px;height:'+314*w/360+'px;grid-template-columns:repeat('+n+',1fr)'
draw()
}
let loc=i=>'fila '+(1+(i/game.n|0))+', columna '+(1+i%game.n)
function slots(){
A.setAttribute('aria-label','elige los dos extremos. flechas y enter. '+game.list.map(o=>o.at||!game.todo.includes(o)?o.word:o.l+(o.l==1?' letra':' letras')).join(', '))
}
function load(p,msg){
game=p;A.inert=false;hint=from=hold=end=start=null
M.textContent='haz uno';H.textContent='dame una letra'
S.textContent=msg||(p.todo[0].l<3?'toca los extremos · si es una sola letra, tócala dos veces':'arrastra o toca los dos extremos')+(p.hard?' · también al revés':'')
slots()
A.replaceChildren()
p.grid.forEach((s,i)=>{
let b=document.createElement('button')
b.tabIndex=i?-1:0;b.setAttribute('aria-label',s+', '+loc(i));b.onclick=e=>{if(!e.detail)choose(i)}
A.append(b)
})
size()
}
function choose(i){
if(end)return
start??=now()
if(from==null){
from=to=i;S.textContent=game.grid[i]+' · elige la otra punta'
}else{
let o=game.todo.find(o=>!o.at&&(o.p[0]==from&&o.p.at(-1)==i||o.p[0]==i&&o.p.at(-1)==from))
if(!o&&i==from&&!game.todo.some(a=>a.hit?.includes(i))){
o=game.todo.find(a=>!a.at&&a.l==1&&cap(a.b[0])==game.grid[i])
if(o)o.hit=[i]
}
if(!o){
let {n,grid,todo}=game,x=i%n-from%n,y=(i/n|0)-(from/n|0),d=max(abs(x),abs(y))
if(d&&(!x||!y||abs(x)==abs(y))&&!todo.some(o=>o.hit?.includes(i)&&o.hit.includes(from))){
let a=Array.from({length:d+1},(_,j)=>from+j*((i-from)/d))
o=todo.find(o=>!o.at&&o.l==d+1&&[a,a.slice().reverse()].some(p=>p.every((j,k)=>grid[j]==cap(o.b[k]))))
if(o)o.hit=a
}
}
if(o){
o.hit??=o.p
o.at=at=now()-(calm.matches?1:0)
if(hint==o)hint=null
slots();S.textContent=o.word
if(game.todo.every(o=>o.at)){
end=now();S.textContent=''
}
}else S.textContent=i==from?'volver a empezar':'prueba otra palabra'
from=null
}
draw()
}
H.onclick=()=>{
if(end)return G.bigger(game.text+'\n'+game.extra)
start??=now();hold=from=null
let a=game.todo.filter(o=>!o.at)
hint=hint||a[0]
hint.count=min(hint.l,(hint.count||0)+1)
let i=hint.p[0]
A.querySelector('[tabindex="0"]').tabIndex=-1;A.children[i].tabIndex=0
S.textContent=hint.p.slice(0,hint.count).map(j=>game.grid[j]).join(' ')+' · '+loc(i)+' · '+hint.l+(hint.l==1?' letra':' letras')
if(H.matches(':focus-visible'))A.children[i].focus()
draw()
}
function pos(e){
let r=A.getBoundingClientRect(),n=game.n,j=x=>max(0,min(n-1,x*n|0))
return j((e.clientX-r.left)/r.width)+n*j((e.clientY-r.top)/r.height)
}
A.onpointerdown=e=>{
if(!e.isPrimary||e.button||end)return
e.preventDefault();A.setPointerCapture(e.pointerId)
let i=pos(e)
hold=[e.pointerId,from];start??=now()
from??=i;to=i;draw()
}
A.onpointermove=e=>{
if(hold?.[0]==e.pointerId&&pos(e)!=to){to=pos(e);draw()}
}
A.onpointerup=e=>{
if(hold?.[0]!=e.pointerId)return
let i=pos(e),n=game.n,x=abs(i%n-from%n),y=abs((i/n|0)-(from/n|0))
if(hold[1]==null){
if(i==from)from=null
else if(x&&y&&x!=y){
for(let o of game.todo){
let a=o.p[0],b=o.p.at(-1)
if(b==from)[a,b]=[b,a]
if(!o.at&&o.l>=4&&a==from&&abs(i%n-b%n)+abs((i/n|0)-(b/n|0))==1){i=b;break}
}
}
}
hold=null;choose(i)
}
A.onlostpointercapture=A.onpointercancel=e=>{
if(hold?.[0]==e.pointerId){hold=from=null;draw()}
}
A.oncontextmenu=e=>e.preventDefault()
A.onkeydown=e=>{
let i=[...A.children].indexOf(e.target),n=game.n
if(end)return
if(e.key=='Escape'){from=null;S.textContent='volver a empezar';draw();return}
let d={ArrowRight:1,ArrowLeft:-1,ArrowUp:-n,ArrowDown:n}[e.key]
if(!d)return
e.preventDefault()
let b=A.children[i+d]
if(!b||abs(d)==1&&(i/n|0)!=((i+d)/n|0))return
e.target.tabIndex=-1;b.tabIndex=0;b.focus()
if(from!=null){to=i+d;draw()}
}
let clip
function audio(rate=24000,p=game){
let b=new AudioBuffer({sampleRate:rate,numberOfChannels:2,length:rate*12}),s=78,x=0
for(let j=0;j<2;j++){
let a=b.getChannelData(j)
for(let i=0;i<a.length;i++){
let t=i/rate,u=(t-.65)*max(p.todo.length/7.35,.42)
if(u<0||u>=p.todo.length)continue
let r=(s=s*16807%2147483647)/1073741824-1
x+=.45*(r-x)
a[i]=(r-x)*.3*(.6+.4*sin(57*t))*min(1,abs(sin(u*PI))*8)*(u%1<.64?1:.42)
}
}
return b
}
window.WORDSEARCH={seconds:12,draw:(c,t,w,h)=>scene(c,w,h,clip||game,t,false),sound:r=>audio(r,clip||game)}
let row=0
W.value=lines[0]
function count(){
let s=W.value.trim()
$('#left').textContent=(s?s.split(/\s+/).length:0)+'/10 palabras · '+letters(s.normalize()).length+'/60 letras · secreta '+L(Y.value.trim().normalize()).length+'/24'
}
function fresh(){
count()
file=null;box.hidden=true;info.textContent='';F.textContent='en video'
}
M.onclick=()=>{fresh();hold=from=null;D.showModal();W.focus();W.select()}
G.fit(D)
D.oninput=fresh
D.oncancel=e=>{if(busy)e.preventDefault()}
document.addEventListener('close',size,true)
$('#pick').onclick=()=>{W.value=lines[++row%lines.length];fresh()}
$('#back').onclick=()=>D.close()
function draft(){
let v=[W.value.trim().normalize().replace(/\s+/g,' '),Y.value.trim().normalize(),B.checked]
try{
if(G.write(v).length>4096||v[0].length>700)throw 0
return [build(v),v]
}catch{info.textContent='hasta 10 palabras, 60 letras y una línea secreta de 24.'}
}
$('#send').onclick=()=>{
let a=draft()
if(a)G.send(location.origin+'/es/wordsearch/you/#'+G.write(a[1]),{info,box})
}
const opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opt,sound:true})).ok?m:false).catch(()=>movie=false)
F.onclick=async()=>{
if(file){
if(navigator.canShare?.({files:[file]}))try{return await navigator.share({files:[file]})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.download=file.name;a.href=URL.createObjectURL(file);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
let a=draft()
if(!a)return
if(!movie)return info.textContent=movie===false?'prueba con el enlace.':'espera un momento y prueba otra vez'
clip=a[0];busy=D.inert=true;F.textContent='0%'
try{
let r=await movie.film({...opt,seconds:12,sound:audio(48000,clip),draw:(c,t)=>scene(c,1080,1350,clip,t,false),onProgress:p=>F.textContent=round(p*100)+'%'})
file=new File([r.blob],'wordsearch.mp4',{type:'video/mp4'});F.textContent='enviar el video'
}catch{fresh();info.textContent='prueba con el enlace.'}
finally{clip=null;busy=D.inert=false}
}
G.nap(()=>{hold=from=null;cancelAnimationFrame(frame)},g=>{
if(start)start+=g
if(end)end+=g
size()
})
window.onresize=size;window.onhashchange=()=>location.reload()
let p,msg
if(location.hash||location.pathname.includes('/you/'))try{
let a=G.read()
if(!Array.isArray(a)||a.length!=3||typeof a[0]!='string'||a[0].length>700||typeof a[1]!='string'||typeof a[2]!='boolean')throw 0
p=build(a)
}catch{msg="falta parte del enlace. igual hay regalo."}
load(p||build([lines[0],'con cariño, sam',false]),msg)
document.fonts.load('400 21px Jost').then(draw,draw)
})()
