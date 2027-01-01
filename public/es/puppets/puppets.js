/* A theatre made from a cardboard box, and a show put on by whoever sends it. Only where the puppets were is kept, twenty numbers a second, and what they said: pointcast.xyz/puppets/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),N=$('nav'),I=$('#status'),L=$('#link'),Q=$('#cue'),calm=matchMedia('(prefers-reduced-motion:reduce)'),
{sin,cos,abs,max,min,round,PI}=Math,K=(x,n=1)=>min(n,max(0,x)),now=()=>performance.now()/1000,
chars='zorro|caballero|luna cansada|sándwich|abuela rose|abuela dot|dentista|dragón resfriado|pingüino|pirata'.split('|'),
sets='cocina|mar|autobús|bosque de noche|espacio exterior|refri'.split('|'),
abc='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',
plays=[
[7,1,3,'te debo una disculpa','¿por el incendio?','y por el segundo incendio.','¿té?'],
[2,8,4,'¿tienes planes esta noche?','solo hasta las nueve.','ven a ver salir la tierra.','yo llevo sillas.'],
[4,5,2,'me esperaste.','claro.','pasaron tres autobuses.','me gustó la compañía.'],
[0,3,5,'¿quién te dejó aquí?','tu mamá.','¿qué dijo?','llévame al trabajo.','¿sabes manejar?','solo en pan de centeno.']]
let a,broken='',busy,file,film,ac,tape,mode=0,t=0,base,frame,hands={},next,focus=0
function play(i){
let [l,r,b,...s]=plays[i]
a=[l,r,b,12,'','']
for(let j=0;j<6;j++)a.push([j*20,s[j]||''])
for(let j=0;j<2;j++)for(let k=0;k<=120;k++){
let u=k/10,v=u*PI+j*PI+i,x=11+5*sin(u+i)+(i==2?14*K(u/7):10*max(0,sin(u*.68+i))),y=35-(i==1?25:13)*max(0,sin(v))**6+(!i&&j==0?17*max(0,sin(u*1.6))**4:0)
a[4+j]+=abc[round(j?63-x:x)]+abc[round(y)]
}
}
const cut=s=>G.letters(s).slice(0,30).join('')
play(3)
let guest=!!location.hash
if(guest||location.pathname.includes('/you/'))try{
let b=G.read()
if(!Array.isArray(b)||b.length!=12||b.some((v,i)=>i<4?!Number.isInteger(v)||v<(i==3?1:0)||v>[9,9,5,12][i]:i<6?typeof v!='string'||!/^[\w-]{242}$/.test(v):!Array.isArray(v)||v.length!=2||!Number.isInteger(v[0])||v[0]<0||v[0]>=10*b[3]||typeof v[1]!='string'))throw 0
for(let v of b.slice(6))v[1]=cut(v[1])
a=b
}catch{guest=false;broken="falta parte del enlace. igual hay regalo."}
const dur=()=>max(a[3],...lines().map(([t,,,l])=>t+l))+3,lines=()=>a.slice(6).map(([k,s],i)=>[k/10,s,i%2,min(2.6,.7+G.letters(s).length*.067)]).filter(v=>v[1]&&v[0]<a[3]).sort((x,y)=>x[0]-y[0]).map((v,i,l)=>{
let n=l.slice(i+1).find(w=>w[2]==v[2])
if(n)v[3]=min(v[3],n[0]-v[0])
return v
})
function pos(j,u){
let q=K(u,a[3])*10,i=q|0,h=q-i,r=a[4+j],
p=(k,d)=>abc.indexOf(r[2*K(k,120)+d]),
v=d=>{
let a=p(i,d),b=p(i+1,d)
return a+(b-a)*h+h*(1-h)*((b-p(i-1,d))*(1-h)-(p(i+2,d)-a)*h+(b-a)*(4*h-2))/2
}
return [65+v(0)*4.28,150+v(1)*2]
}
let c,A='#fff0c5',R='#b33337',B='#202036',Z='#ffc856',U='#529e91',W='#c28652'
function b(f,...v){c.fillStyle=f;c.fillRect(...v)}
function d(f,x,y,r,h=r){
c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,0,0,7);c.fill()
}
function p(f,s){c.fillStyle=f;c.fill(new Path2D('M'+s))}
function text(s,x,y,n,w,f=B){
c.font='400 '+n+'px Jost,sans-serif';c.textAlign='center';c.direction=G.way(s);c.fillStyle=f;c.fillText(s,x,y,w)
}
function set(i){
b(['#78a69a','#fac58a','#943f32','#253352','#261c44','#99ccc4'][i],0,0,400,360)
if(!i){
for(let x=0;x<400;x+=19)b('#fff3',x,0,6,360)
b(W,0,245,400,80);d(A,200,115,29);b(B,199,91,3,25);b(B,200,115,16,3);b(B,154,226,81,19)
d(R,200,210,27,21);b(B,178,190,44,6);d(B,200,186,6)
}
if(i==1){
d(A,283,139,43)
for(let j=0;j<6;j++)for(let x=0;x<420;x+=30)d(j%2?U:'#386181',x,205+j*22+6*sin(x+j),27,36)
p(A,'190 126v63h-45');p(R,'194 141v48h28');p(W,'134 192h101l-15 18h-71')
}
if(i==2)for(let x=32;x<390;x+=116){
b(B,x,69,110,146);b('#b1d2c4',x+6,75,98,134)
d(U,x+46,206,40);b(Z,x,222,106,10);b(B,x,246,100,90);b(Z,x+46,51,4,51);d(Z,x+48,103,12);d(B,x+48,103,8)
}
if(i==3||i==4){
for(let j=0;j<92;j++)d(A,j*91%380,j*j*37%320,j%3*.8)
d(Z,251,138,36)
if(i==3)for(let j=0;j<11;j++){
c.save();c.translate(j*41,115+j*27%94);p(j%2?B:'#154046','0 0l-67 217h134');c.restore()
}else{c.save();c.translate(251,138);c.rotate(-.3);d(R,0,0,70,6);c.restore()}
}
if(i==5)for(let x=38;x<360;x+=75){
b(A,x,140,57,71);b(x%2?U:R,x,137,57,13);d(Z,x+28,180,19)
b(B,x,211,77,8);d(A,x+30,275,24,31)
}
}
function actor(i,t,m,talk){
let f=['#e3632b','#92b4bf',Z,W,R,'#8591ba',A,U,B,R][i]
for(let j of [-1,1])for(let l of [0,1]){
c.save();c.translate(j*(l?10:19),l?25:4);c.rotate(j*(l?.12:.53)+m*(l?1:-1))
b(l?B:f,-5,0,10,25);d(l?B:A,2,24,8,5);d(Z,0,0,3);c.restore()
}
p(f,'-18 -12h36l6 44h-48')
d(Z,0,19,3)
c.translate(0,-20)
if(i==0||i==7){
p(f,'-27 0l-5 -45 24 21h14l20 -20v47')
p(A,'-24 -30l4 16 6 -5')
}
if(i==4)d(A,-19,-26,14)
if(i==5)for(let j=-2;j<=2;j++)d('#aab0c3',j*11,-19+2*j*j,12)
d(i==4||i==5||i==6||i==9?'#fab884':f,0,0,29,28)
if(i==8)d(A,5,4,23)
if(i==2){
d('#d6a043',-14,8,5);d('#d6a043',-18,-8,3)
p('#57659d','-27 -11q5 -46 54 -27l-27 10 25 16');d(A,27,-38,6)
}
if(i==7)for(let j=0;j<3;j++)d(A,45+4*j,7+6*j,2)
if(i==0||i==7){d(A,12,9,22,12);d(i==7?R:B,32,4,i==7?10:6)}
if(i==1){b(B,-26,-8,55,14);b(A,-30,-14,60,6);d(R,-8,-34,14,8)}
if(i==3){
for(let j=0;j<5;j++)b([W,U,R,Z,A][j],-32,21-j*9,64,10)
for(let j=0;j<7;j++)d(W,j*9-27,-19+sin(j)*3,6,3)
}
if(i==6){b(A,-27,-24,53,11);d(B,8,-22,11);d(A,8,-22,8);b(U,-20,6,44,19)}
if(i==9){p(B,'-36 -12l10 -29 25 10 26 -11 9 30');d(A,0,-24,6);d(B,-6,-3,9)}
for(let x of [-6,16]){
if(i==4||i==5)d(B,x,-3,11)
d(A,x,-3,9)
d(B,x+2,-3,4,i==2||cos(t*3)>.993?1:5)
}
if(i==9)d(B,-6,-3,11)
if(i==8)p(Z,'5 3h23l-18 8')
d(B,6,13,6,talk?4+3*sin(t*39):1)
}
function draw(ctx,T,w,h,live=false){
let still=live&&calm.matches,u=T-1,end=dur()-T,v=K(u,a[3]),s=min(w/400,h/360),
open=K(min(u+.66,end)*1.55),bow=sin(PI*K(T-dur()+1.72)),q=[0,1],points=q.map(j=>pos(j,still&&mode!=4?round(v*2)/2:v)),say=[]
if(still){open=round(open);bow=0;T=1}
for(let j of q)points[j][1]+=(216-points[j][1])*K((u-a[3])*4)
for(let [k,z,j,l] of lines())if(u>=k&&u<k+l)say[j]=z
c=ctx;c.save();c.setTransform(s,0,0,s,w/2-200*s,h/2-180*s)
b('#1b1528',-2000,-2000,4000,4000)
c.save();c.beginPath();c.rect(14,24,372,300);c.clip()
set(a[2])
b('#26142544',0,0,400,330)
let g=c.createRadialGradient(200,180,30,200,180,216)
g.addColorStop(0,'#ffda794a');g.addColorStop(1,'#130d3166')
b(g,0,0,400,330)
p('#ffdd8624','190 27h20l156 291h-332')
let [X,Y]=points[0],[xx,yy]=points[1],push=max(0,67-Math.hypot(X-xx,Y-yy))/2
for(let j of q){
let [x,y]=points[j],dx=x-pos(j,v-.22)[0],m=still?0:sin(v*6+j)*.11+sin(dx*.04)*.7,
f=x<200?1:-1
if(!still&&u<a[3])for(let k=v-.12;k>=max(0,v-1.5);k-=.1){
let h=x-pos(j,k)[0]
if(abs(h)>3){f=Math.sign(h);break}
}
x+=push*(j?1:-1)*(X>xx?-1:1)
x=max(66,min(334,x));points[j]=[x,y]
b('#89512d',x-4,y,8,200);b('#e8b67c',x-3,y,4,200)
c.save();c.translate(x,y+(still?0:2*sin(T*4+j)));c.scale(f,1)
c.rotate(max(bow*.98,1.54*K((y-228)/46))-.16*m)
c.shadowColor='#24122977';c.shadowOffsetY=3*s
actor(a[j],still?1:T+j,m,!still&&say[j])
c.restore()
}
for(let j of q)if(say[j]){
let [x,y]=points[j],both=say[1-j],w=both?158:242,[l,r]=G.fold(say[j],both?15:22,2)
c.save();c.translate(both?((x<points[1-j][0]||x==points[1-j][0]&&!j)?117:283):max(154,min(246,x)),max(79,min(y,points[1-j][1])-99))
b(B,-w/2+2,-22,w,50);b(A,-w/2,-25,w,50)
let h=both?(x<points[1-j][0]||x==points[1-j][0]&&!j?-1:1)*83:K(x-154,92)-46
p(A,(K(x-200-h+w/2-16,w-32)-w/2+8)+' 22h16l-8 12')
text(l,0,r?-3:6,17,w-9)
if(r)text(r,0,17,17,w-9)
c.restore()
}
for(let j of q){
c.save()
if(j){c.translate(400,0);c.scale(-1,1)}
for(let i=0;i<11;i++){
let x=i*(18-16*open)
b('#761e37',x,20,21,300);b(R,x,20,13,296);b('#de5045',x+2,20,3,296)
}
c.restore()
}
b('rgba(16,9,26,'+.72*(1-K(T*2))+')',0,0,400,330)
c.restore()
for(let x of [5,380]){
b(W,x,19,15,318)
for(let y=29;y<322;y+=7)b('#774330',x,y,5,3)
}
b(W,4,12,392,30);b('#814427',1,318,398,34);b('#e7ac68',1,318,398,7)
for(let i=0;i<12;i++)d(i%2?R:'#97283d',24+32*i,36,18,14)
b(Z,20,38,360,2);b(A,367,40,2,66+open*45);d(Z,368,106+open*45,6)
d(B,200,25,22,15);c.shadowColor=Z;c.shadowBlur=K(T*3)*s*27
d(T>.1?Z:W,200,31,15,7);c.shadowBlur=0
for(let i=0;i<15;i++)if(i<3||i>11)d(Z,18+i*26,338,2)
text('✦     el teatro de la caja     ✦',200,344,16,310,A)
c.restore()
}
function sound(rate,ls=lines(),length=dur()){
let b=new AudioBuffer({sampleRate:rate,numberOfChannels:2,length:round(length*rate)}),seed=59,ch=[0,1].map(i=>b.getChannelData(i))
for(let [t,s,j,l] of ls){
let p=0,f=s.charCodeAt(0)%13||0
for(let i=0;i<l*rate;i++){
let u=i/rate,k=i+round((1+t)*rate),z=u*(j?4.7:6.6)+.17*sin(17*u+f),h=(seed=seed*16807%2147483647)/1073741824-1
if(k>=b.length)break
p+=2*PI*(j?124:243)*(1+.16*sin(12*u+f)+.055*sin(39*u)+(s.endsWith('?')?.32:-.17)*(u/l)**3)/rate
let y=j==2?h*.67*(.16+.84*abs(cos(29*u))**6)*K(u*120)*K(1-u/l)**2:
.18*K(u*60)*K((l-u)*18)*(.21+.79*sin(PI*z)**2)*(j?sin(p)+.53*sin(2*p)+.26*sin(5*p):Math.tanh(2.4*sin(p)+sin(p*2))+.24*sin(4*p)+.09*sin(7*p))
for(let d=0;d<2;d++)ch[d][k]+=y*(d==j?1:.77)
}
}
return b
}
window.PUPPETS={get seconds(){return dur()},draw,sound}
let clap=sound(16000,[[-1,'',2,.61]],.62)
function hear(b,k=0){
try{
ac??=new AudioContext()
ac.resume().catch(()=>{})
let s=ac.createBufferSource()
s.buffer=b;s.connect(ac.destination);s.start(0,k)
}catch{}
}
function hush(){G.close(ac);ac=null}
function paint(){
if(!busy&&!document.hidden)draw(C.getContext('2d'),t,C.width,C.height,true)
}
function size(){
if(D.open||busy)return
C.width=C.clientWidth*2;C.height=C.clientHeight*2;paint()
}
function btn(s,f){
let b=document.createElement('button')
b.textContent=s;b.onclick=f;N.append(b);return b
}
function applaud(){
hear(clap)
Q.className='';Q.textContent='✦   ✦   ✦'
}
function step(){
cancelAnimationFrame(frame)
if(document.hidden||busy||mode!=1&&mode!=4)return
let r=mode==4,last=t
t=now()-base
if(t>=(r?a[3]+1:dur()))return menu(r||editing?3:2)
if(r){
let q='mueve uno · '+Math.ceil(a[3]+1-t)
if(Q.textContent!=q)Q.textContent=q
}else{
let z=lines().filter(([k])=>last<k+1&&t>=k+1).map(([,s,j])=>chars[a[j]]+' — '+s)
if(z.length){Q.className='spoken';Q.textContent=z.join('. ')}
}
if(!calm.matches||r||(t*10|0)!=(last*10|0))paint()
frame=requestAnimationFrame(step)
}
function transcript(){
if(lines().length)btn('diálogos',()=>G.bigger(lines().map(([,s,j])=>chars[a[j]]+' — '+s).join('\n')))
}
let editing=false,undo
function menu(m){
cancelAnimationFrame(frame)
C.setAttribute('aria-label',m==4?'grabando. pulsa 1 o 2 y luego las flechas.':'escenario de títeres')
mode=m;hands={};N.replaceChildren();I.textContent='';L.hidden=true
Q.className=Q.textContent='';t=0;hush()
if(!m){
Q.textContent=broken
btn('entrada · empezar',()=>menu(1)).className='ticket'
if(!guest)btn('haz uno',()=>menu(3))
}else if(m==2){
btn('te toca',()=>menu(3))
btn('otra vez',()=>menu(1))
transcript()
btn('aplausos',applaud)
}else if(m==3){
editing=true;t=1;file=null
Q.textContent='graba uno o los dos · arrastra hacia abajo para hacer una reverencia'
btn('elenco y diálogos',()=>{undo=null;edit()})
if(undo)btn('deshacer toma',()=>{a=undo;undo=null;menu(3)});btn('grabar',()=>menu(4));btn('ver',()=>menu(1));transcript()
N.append(document.createElement('br'))
btn('enviar',()=>{
let url=location.origin+'/es/puppets/you/#'+G.write(a)
if(url.length>=3500)return I.textContent='prueba con frases más cortas'
G.send(url,{info:I,box:L})
})
btn('en video',video)
}else{
if(m==4){
undo=JSON.parse(JSON.stringify(a));t=1;next=[0,0];focus=0
for(let j of [0,1]){
let b=btn(chars[a[j]]+' habla',()=>{
while(next[j]<3){
let v=a[6+j+2*next[j]++]
if(v[1]){
v[0]=K(round((t-1)*10),a[3]*10-1)
hear(sound(16000,[[-1,v[1],j,.7+G.letters(v[1]).length*.06]],2.6))
break
}
}
b.disabled=!a.slice(6+j+2*next[j]).some((v,i)=>!(i%2)&&v[1])
})
b.disabled=!lines().some(v=>v[2]==j)
}
btn('guardar toma',()=>menu(3))
I.textContent='también puedes usar 1 o 2 y las flechas'
C.focus({preventScroll:true})
}else{
btn('aplausos',applaud)
if(editing)btn('parar',()=>menu(3))
hear(tape=sound(16000))
}
base=now()-t;step()
}
paint()
}
function move(j,x,y){
let i=2*round((t-1)*10),s=a[4+j]
a[4+j]=s.slice(0,i)+(abc[round(K((x-65)/4.28,63))]+abc[round(K((y-150)/2,63))]).repeat(121-i/2)
}
function point(e){
let r=C.getBoundingClientRect(),s=min(r.width/400,r.height/360)
return [200+(e.clientX-r.left-r.width/2)/s,180+(e.clientY-r.top-r.height/2)/s]
}
let grip={}
C.onpointerdown=e=>{
if(mode!=4)return
let [x,y]=point(e),d=j=>{let [u,v]=pos(j,t-1);return Math.hypot(x-u,y-v)},j=[0,1].filter(j=>!Object.values(hands).includes(j)).sort((a,b)=>d(a)-d(b))[0]
if(j==null||e.button||d(j)>85)return
let [u,v]=pos(j,t-1)
grip[e.pointerId]=[u-x,v-y]
I.textContent=''
C.setPointerCapture(e.pointerId)
hands[e.pointerId]=focus=j;move(j,u,v)
}
C.onpointermove=e=>{
let j=hands[e.pointerId]
if(j!=null)move(j,...point(e).map((v,i)=>v+grip[e.pointerId][i]))
}
C.onpointerup=e=>{C.onpointermove(e);delete hands[e.pointerId]}
C.onpointercancel=C.onlostpointercapture=e=>delete hands[e.pointerId]
C.onclick=()=>{if(mode==1||mode==2)applaud()}
C.onkeydown=e=>{
if(mode!=4)return
if(['1','2'].includes(e.key)){focus=e.key-1;I.textContent=chars[a[focus]]}
let i=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].indexOf(e.key)
if(i<0)return
e.preventDefault()
let [x,y]=pos(focus,t-1)
move(focus,x+[-15,15,0,0][i],y+[0,0,-14,14][i])
}
const [scripts,scene]=D.querySelectorAll('select'),len=D.querySelector('input'),group=$('section')
function fill(el,list,i){
list.forEach(s=>el.add(new Option(s)))
el.selectedIndex=i
}
fill(scripts,['elige una obra','disculpa','invitación','agradecimiento','sándwich','escenario vacío'],0)
fill(scene,sets,0)
scripts.onchange=()=>{
let i=scripts.selectedIndex
if(!i)return
if(i==5){
a[3]=12
a[4]='Mb'.repeat(121);a[5]='zb'.repeat(121)
a.splice(6,6,...Array.from({length:6},(_,i)=>[20*i,'']))
}else play(i-1)
edit()
}
function edit(){
scripts.selectedIndex=0;scene.selectedIndex=a[2];len.value=a[3]
group.replaceChildren()
function add(n,s){
let h=document.createElement(n);h.setAttribute('aria-label',s);group.append(h);return h
}
for(let j of [0,1]){
let el=add('select','títere '+(j+1))
fill(el,chars,a[j]);el.onchange=()=>a[j]=el.selectedIndex
for(let k=0;k<3;k++){
let v=a[6+j+2*k],s='títere '+(j+1)+' frase '+(k+1),w=add('input',s),u=add('input',s+' segundos')
w.dir='auto';w.placeholder=s;w.value=v[1]
w.oninput=e=>{if(!e.isComposing){v[1]=cut(w.value);if(w.value!=v[1])w.value=v[1]}}
w.oncompositionend=()=>w.oninput({})
u.type='number';u.step=.1;u.min=0;u.max=11.9;u.value=v[0]/10
u.onchange=()=>{v[0]=round(K(u.value*10,a[3]*10-1));u.value=v[0]/10}
}
}
D.showModal()
}
scene.onchange=()=>a[2]=scene.selectedIndex
len.onchange=()=>{
let n=max(1,round(K(+len.value,12)))
for(let v of a.slice(6))v[0]=min(n*10-1,round(v[0]*n/a[3]))
for(let j of [4,5]){
let r=a[j]
a[j]=Array.from({length:121},(_,i)=>{
let k=2*round(min(i,10*n)*a[3]/n)
return r.slice(k,k+2)
}).join('')
}
len.value=a[3]=n
group.querySelectorAll('[type=number]').forEach((h,i)=>h.value=a[6+i%3*2+(i/3|0)][0]/10)
}
G.fit(D)
D.querySelector('button').onclick=()=>D.close()
D.onclose=()=>{menu(3);size()}
let opt={width:1080,height:1350,fps:30,bitrate:4e6}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)film=m.film}).catch(()=>{})
async function video(){
if(file){
if(navigator.canShare?.({files:[file]})){
try{await navigator.share({files:[file]});return}catch(e){if(e.name=='AbortError')return}
}
let e=document.createElement('a')
e.href=URL.createObjectURL(file);e.download=file.name;e.click()
setTimeout(()=>URL.revokeObjectURL(e.href),30000);return
}
if(!film)return I.textContent='prueba a enviar el enlace'
busy=N.inert=true;I.textContent=''
try{
let r=await film({...opt,seconds:dur(),sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>this.textContent=round(p*100)+'%'})
file=new File([r.blob],'puppets.mp4',{type:'video/mp4'})
this.textContent='enviar o guardar'
}catch{this.textContent='reintentar'}
finally{busy=N.inert=false;size()}
}
G.nap(()=>{hands={};cancelAnimationFrame(frame);hush()},gap=>{
size()
if((mode==1||mode==4)&&!$('.resume')){
N.inert=true
let b=document.createElement('button')
b.className='resume';b.textContent='seguir'
N.before(b);C.inert=true
b.onclick=()=>{
b.remove();C.inert=N.inert=false
base=now()-t
if(mode==1)hear(tape,t)
else C.focus()
step()
}
}
})
window.onresize=size;window.onhashchange=()=>location.reload()
size();menu(0)
document.fonts.load('400 17px Jost').then(paint,paint)
})()
