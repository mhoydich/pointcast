/* The view from two windows, for two people who live far apart. One picks what is outside: the window, what is far off, what is near, the weather, the light and what is on the sill. The other pulls the blind up on theirs and sends both back. A window can be opened to hear the place. Nothing asks where anybody is; it is only what they picked: pointcast.xyz/windows/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),F=$('form'),W=$('textarea'),M=$('main'),B=$('#pair'),I=$('#status'),R=$('#film'),box=$('#link'),
{sin,cos,min,max,PI,abs}=Math,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),calm=matchMedia('(prefers-reduced-motion:reduce)'),
opts=['cocina|avión|autobús|ojo de buey|oficina|tragaluz','colinas|mar|torres|pared de ladrillo|campos','grúa|tendedero|palmera|árbol sin hojas|torre de agua|gato de enfrente','despejado|lluvia|nieve|neblina|viento','taza|planta|radio|libros|nada','amanecer|mediodía|atardecer|noche'].map(s=>s.split('|')),
picks=opts.map((a,i)=>{
let b=document.createElement('select')
b.setAttribute('aria-label',['ventana','a lo lejos','cerca','el tiempo','repisa','luz'][i])
for(let s of a)b.add(new Option(s))
F.insertBefore(b,W);return b
})
function light(){
let d=new Date,h=d.getHours()+d.getMinutes()/60,k=1.45*cos(d.getMonth()*.524)
return h<5.5+k||h>19-k?3:h<8+k?0:h<16.4-k?1:2
}
let data=[],edit=-1,blind=0,target=0,file,busy,movie,frame,hand,zero=performance.now(),last=zero,views=[]
const fresh=()=>[0,0,1,0,0,light(),'']
try{
let a=G.read()
if(location.hash.length>=900||!Array.isArray(a)||a.length<1||a.length>2||!a.every(v=>Array.isArray(v)&&v.length==7&&typeof v[6]=='string'&&G.letters(v[6]).length<=80&&opts.every((o,i)=>Number.isInteger(v[i])&&o[v[i]])))throw 0
data=a
}catch{
if(location.hash||location.pathname.includes('/you/')){
$('#bad').textContent="falta parte del enlace. igual hay regalo."
data=[[0,2,0,0,3,2,"la grúa lleva atascada desde el martes."]]
}else{data=[fresh()];edit=0}
}
let solo=data.length==1&&edit==0
let changed=[],ask=fresh()
ask[6]='¿y la tuya?'
if(!solo&&data.length==1){data.push(fresh());target=blind=1}
function art(c,t,w,h,[a,f,n,r,j,l],shade=0,u=0){
let seed=34,R=()=>(seed=seed*16807%2147483647)/2147483647,
night=l==3,D='#182437',C='#ffedc4',Y='#ffb643',red='#cd5138',A=['#605379','#3889af','#853f61','#111831'][l],H=['#ffc4a0','#ffe6ac','#ff985b','#656897'][l],T=['#58577a','#366c73','#6e415b','#293453'][l],
wind=(sin(t*1.9)+sin(t*3)*.4)*(r==4?2:1)
function b(f,...v){c.fillStyle=f;c.fillRect(...v)}
function o(f,x,y,w,h=w,k=0){c.beginPath();c.ellipse(x,y,w,h,k,0,7);c.fillStyle=f;c.fill()}
function p(f,s,k){
let d=new Path2D('M'+s)
if(k){c.strokeStyle=f;c.lineWidth=k;c.stroke(d)}
else{c.fillStyle=f;c.fill(d)}
}
function at(x,y,k=0){c.save();c.translate(x,y);c.rotate(k)}
function pop(){c.restore()}
function g(y,z,f,m){
let v=c.createLinearGradient(0,y,0,z);v.addColorStop(0,f);v.addColorStop(1,m);return v
}
c.save();c.scale(w/360,h/240)
c.lineJoin=c.lineCap='round'
let frame=new Path2D(),x=[22,81,13,77,16,43][a],q=360-2*x
if(a==3)frame.arc(180,115,98,0,7)
else if(a==5)frame=new Path2D('M70 17H290L325 211H35Z')
else if(frame.roundRect)frame.roundRect(x,17,q,194,[3,85,27,0,2,7][a])
else frame.rect(x,17,q,194)
function edge(f,k){c.lineWidth=k;c.strokeStyle=f;c.stroke(frame)}
edge('#100f22',25);edge(a==2||a==4?'#73777a':'#c58960',18);edge(C,11);edge(D,6)
c.save();c.clip(frame)
b(g(14,155,A,H),0,0,360,224)
if(night)for(let i=0;i<75;i++)o(C,360*R(),130*R(),R())
seed=34
if(!r||r==4){
let y=[97,51,113,62][l],x=n==4||n==2?124:229
o('#ffdb9644',x,y,31);o(C,x,y,17)
if(night)o(A,x+7,y-5,15)
}
for(let i=0;i<23;i++){
let v=(R()*500+t*(r==4?12:2))%500-70
o(r==1?'#38435855':'#ffe9cf37',v,23+R()*95,11+R()*52,1+R()*5)
}
if(f==2||f==3){
for(let x=0;x<360;x+=30){
let y=f==3?22:70+R()*61
b(f==3?night?'#593f46':'#bb644c':R()<.5?D:T,x,y,31,220)
if(f==3)for(let i=0;i<24;i++)b('#431e3944',x+i%2*15,y+i*8,29,7)
else for(let i=5;i<149;i+=12)for(let k of [5,17])b(R()<.33&&night?Y:'#bcc8bc44',x+k,y+i,6,7)
}
}else if(f==1){
b(g(126,218,T,D),0,126,360,108)
for(let i=0;i<160;i++)b(i%4?'#fff2c04c':H,340*R()+sin(t+i)*5,127+R()*83,22*R(),1)
at(121,142+sin(t))
p(D,'-15 0H14L9 6H-9');p(C,'-12 -2L2 -27V-2');pop()
}else{
for(let i=0;i<4;i++){
let y=102+24*i
p([T,'#365461',night?T:f?'#bb8035':'#3e7970',D][i],'0 '+y+'q86 '+(i%2?51:-42)+' 180 7T360 '+y+'V224H0')
}
if(f)for(let i=0;i<16;i++)p('#ffe99366','205 152L'+i*31+' 205',2)
}
if(n!=5){
at(272,165)
b(D,-32,-35,94,122);p(T,'-40 -35L5 -67L66 -35')
b(night||t%73>29?Y:'#476079',-13,-24,19,26);b(D,-5,-24,2,26)
pop()
}
if(r==3)b('#e4ddce77',0,0,360,228)
let z=t%96
if(z>32&&z<57){
at(135+z*1.3+sin(t)*8,212-(z-32)*9)
p(C,'0 9q-6 11 0 23',1);o(red,0,0,7,10);o(C,-3,-3,1,3);pop()
}
at((t*62+(arguments[4]===data[1]?480:0))%(solo?480:960)-60,75+11*sin(t*.8))
p(D,'-9 '+(sin(7*t)*4)+'Q-4 -3 0 2Q4 -4 9 '+sin(7*t)*4,1.6);pop()
if(!n){
for(let x of [135,149])b(D,x,38,4,190)
for(let i=0;i<12;i++)p(D,'136 '+(48+i*15)+'l15 15',2)
p(D,'93 60H279L142 33L90 52M93 49H276',2)
b(red,89,49,51,13);b(Y,146,57,24,15)
let x=205+42*E((t%64-23)/7)-42*E((t%64-46)/9)
p(D,x+' 54v47q6 6 10 0',2)
b(D,x-6,51,13,10)
}else if(n==1){
p(D,'0 56Q180 110 360 46',2)
for(let i=0;i<7;i++){
let x=i*47+35
at(x,56+54*x/360-64*(x/360)**2,.06*wind+.1*sin(t+i))
p(i%2?C:i==2?red:T,'-14 0H14L22 12L13 18L10 14V39L-12 36V14L-17 17L-22 11Z')
b('#24172a44',-11,31,22,2)
for(let j of [-9,8])b(Y,j,-5,3,11)
pop()
}
}else if(n==2){
p(D,'100 234Q111 119 146 72Q116 130 119 232')
at(146,78,.05*wind)
for(let i=-3;i<=3;i++){
at(0,0,i*.46-1.1)
p(i%2?T:D,'0 0Q45 -41 76 17Q48 0 39 2L33 -7V1Q17 -4 0 0');pop()
}
pop()
}else if(n==3){
function twig(l,i){
p(D,'0 0L0 '+-l,i*1.3)
if(i>1)for(let k of [-1,1]){
at(0,-l,.45*k+.14*sin(l)+wind*.009)
twig(l*(k<0?.73:.6),i-1);pop()
}
}
at(148,226,.08);twig(71,6);pop()
}else if(n==4){
p(D,'203 108L187 223L240 114L254 217L204 116',5)
b('#8c4740',188,62,68,61)
for(let i=0;i<9;i++)b('#ffc56077',191+i*7,64,3,56)
for(let y of [70,106,120])b(D,185,y,74,4)
p(D,'177 63L220 35L267 63')
}else{
b(T,105,65,147,165)
b(D,119,76,118,93)
b(g(78,170,red,Y),125,82,106,82)
p(C,'125 82H166L145 157H125M231 82H209L218 164H231')
o(D,181,150,23,26)
p(D,'161 126L161 103L177 114H189L202 103V128')
o(D,181,129,21,17)
for(let x of [172,189])o(Y,x,126,2,t%6<.17?.25:2)
p(D,'199 159q24 0 19 -18',5)
b(C,112,164,132,6)
}
if(r==1||r==2)for(let i=0;i<144;i++){
let x=R()*360,y=(R()*240+t*(r==2?20:166))%240
if(r==2)o('#fffaefcc',x+7*sin(t+i),y,R()*2)
else b('#fffaef80',x,y,.8,11)
}
if(a==4||a==1){
b('#ffdc8438',0,0,360,u*216)
u=0
}
at(0,-u*149)
p('#fff6d718','0 0H139L38 210H0M156 0H176L76 210H56')
if(r==1)for(let i=0;i<66;i++)o('#fff9',R()*360,(R()*232+t*R()*9)%232,1,2)
let wood=a==2||a==4?D:'#eee0bc'
if(!a||a==4||a==5)b(wood,n==5?141:176,14,8,199)
if(a==2)b(D,92,15,13,204)
if(!a)b(wood,0,n==1?132:93,360,7)
if(u)b(wood,0,201,360,10)
pop()
if(shade){
let y=217*(shade-1)
b(g(199+y,242+y,'#391b28aa','#391b2800'),0,200+y,360,42)
at(0,y)
b(g(0,215,'#914331','#db8448'),0,0,360,215)
for(let y=0;y<204;y+=9){
b('#69292477',0,y,360,2);b('#ffe6b055',0,y+2,360,1)
}
b('#4f3028',0,199,360,9)
c.fillStyle=C;c.textAlign='center';c.font='italic 34px Georgia';c.fillText('¿y la tuya?',180,114)
at(180,136,.18*sin(shade*9)*(1-shade))
p(C,'0 0V40',2);o('#612f26',2,44,8);o(C,0,42,7);pop()
pop()
}
pop()
edge('#251e2988',5)
b('#110e1b',11,219,338,13);b('#b4744a',8,213,344,11);b(C,8,212,344,4)
if(j<4){
at(91,215)
o('#26213980',-6,0,39,4)
if(!j){
o(C,16,-16,12);o(D,17,-16,7)
b(red,-20,-33,39,32);o(red,0,-2,19,4);o(C,0,-33,20,5);o(D,0,-33,16,3)
p(C,'-6 -40q-7 -8 '+sin(t)*6+' -19',1)
}else if(j==1){
for(let k=-2;k<=2;k++){
let x=16*k,y=-59+5*k
p(D,'0 -23Q'+x+' -83 '+x+' '+y,2)
o(k%2?'#9d8834':'#386146',x,y,7,14,k*.25)
}
p(red,'-21 -27H21L15 0H-15');b(Y,-24,-29,48,6)
}else if(j==2){
p(D,'-30 -22L15 -74',2);b(D,-35,-39,70,39);b(Y,-32,-36,64,31)
o(D,-14,-21,13);o(red,17,-15,6);b(D,5,-31,22,6)
}else for(let k=0;k<4;k++){
b([D,red,T,Y][k],-38+k%2*8,-12*k-12,73,12);b(C,-24,-k*12-9,25,3)
}
pop()
}
c.restore()
}
function sound(rate,d,film=false,offset=0){
let b=new AudioBuffer({sampleRate:rate,length:rate*12,numberOfChannels:2})
d.forEach(([a,f,n,r,j,l],k)=>{
k+=offset
for(let h=0;h<2;h++){
let x=b.getChannelData(h),s=794+h*17+236*k+f,v=0,m=0
for(let i=0;i<x.length;i++){
let t=i/rate,z=(s=s*16807%2147483647)/1073741824-1
v+=.16*(z-v);m+=.023*(v-m)
let y=m*(.16+.08*sin(2*t+k)),u=t-3.6
if(f==1)y+=v*(.105+.08*cos(1.58*t))
if(f==2||f==3)y+=m*.46*E(sin(t*1.4))+.008*sin(t*1120+sin(t)*41)*E(-cos(t*1.4))
if(r==1)y+=.045*z+.105*v+.035*sin(6351*t)*K(20*(sin(43*t)-.95))
if(r==4)y+=m*.26+.009*sin(t*1486+12*sin(t*3))*E(sin(t))
if(a==2||a==1)y+=.021*sin(t*452+sin(4*t)*3)+.014*sin(t*904+sin(t*4)*6)
if(l!=3&&r!=1&&f!=3){
let p=(t+2*k+f*.6)%5
if(p<.9)y+=.021*sin(14400*t+72*sin(p*17))*sin(p*28)**4*sin(3.49*p)**2
}
if(film&&k&&u>0&&u<1.7)y+=v*.28*sin(61*u)**4*sin(u*1.85)
x[i]+=y*(k==h?1:.74)*K(8*t)*K(7*(12-t))*(film&&k?E(u*2):1)
}
}
})
return b
}
let ac
function quiet(){
G.close(ac);ac=null
for(let v of views){v.vol=v.gain=null;v.u=v.open=0;say(v)}
}
function wake(){
try{
if(ac&&ac.state!='closed'){ac.resume().catch(()=>{});return}
ac=new AudioContext()
ac.onstatechange=()=>{if(ac?.state=='interrupted')quiet()}
ac.resume().catch(()=>{})
}catch{}
}
function mix(){
if(!ac)return
for(let v of views){
if(v.u&&!v.gain&&v.bank){
let s=ac.createBufferSource(),g=v.gain=ac.createGain()
s.buffer=v.bank;s.loop=true;g.gain.value=0
s.connect(g);g.connect(ac.destination);s.start()
}
if(v.gain&&v.vol!=v.u){
v.gain.gain.setTargetAtTime(v.u,ac.currentTime,.09);v.vol=v.u
}
}
}
function warm(v){
clearTimeout(v.job)
v.job=setTimeout(()=>{v.bank=sound(22050,[data[v.i]],false,v.i);mix()},80)
}
function say(v){
if(!v.i||!blind)v.c.setAttribute('aria-pressed',!!v.open)
let d=data[v.i],l=opts.map((a,i)=>a[d[i]])
v.c.setAttribute('aria-label',v.i&&blind?'¿y la tuya? sube la persiana':l[0]+'. '+[l[3],l[1],l[2],l[4]+' en la repisa'].join(', ')+'. '+l[5]+'. '+([1,4].includes(d[0])?v.open?'en silencio':'escuchar':v.open?'cerrar':'abrir'))
}
let moving=false
function paint(){
clearTimeout(frame)
if(document.hidden||busy||G.reading())return
let n=performance.now(),t=(n-zero)/1000,s=calm.matches?1:min(.35,(n-last)/192)
last=n
function move(x,y){
let b=x+(y-x)*s
return abs(b-y)<.004?y:b
}
if(!hand)blind=move(blind,target)
if(moving&&!blind){
moving=false;edit=1;changed[1]=true;data[1][5]=light()
let y=views[1].c.getBoundingClientRect().top
page()
let c=views[0].c
c.focus({preventScroll:true})
if(!calm.matches)c.animate({translate:['0 '+(y-c.getBoundingClientRect().top)+'px','0 0']},{duration:600,easing:'ease-in-out'})
return
}
let again=false
for(let v of views){
if(v!==hand?.v)v.u=move(v.u,v.open)
if(v.u!=v.open)again=true
let c=v.c
art(c.getContext('2d'),calm.matches?1:t,c.width,c.height,data[v.i],v.i?blind:0,v.u)
}
mix()
if(again||blind!=target||!calm.matches)frame=setTimeout(paint,again||blind!=target?20:72)
}
function press(v,y){
if(moving)return
wake()
if(v.i&&blind){
target=0;moving=true
}else{
v.open=y??1-v.open;say(v)
}
last=performance.now()
paint()
}
function page(){
quiet();hand=null
for(let v of views)clearTimeout(v.job)
views=[];M.replaceChildren()
document.body.classList.toggle('edit',edit>=0)
F.hidden=!!blind;B.hidden=solo||edit<0
for(let p of [...picks,W])p.hidden=edit<0
reset()
$('header span').textContent=blind?'toca para escuchar · sube la persiana para responder':edit<0?'toca una ventana para escuchar':solo?"¿qué se ve desde tu ventana?":'enviar las dos juntas'
if(edit>=0){
let a=data[edit]
picks.forEach((p,i)=>p.selectedIndex=a[i])
W.value=a[6];reset()
}
for(let [i,d] of data.entries()){
if(edit>=0&&i!=edit)continue
let e=document.createElement('section'),c=document.createElement('canvas'),v={i,c,u:0,open:0}
views.push(v)
M.append(e);e.append(c)
c.width=1080;c.height=720;c.tabIndex=0;c.setAttribute('role','button')
say(v);warm(v)
c.onpointerdown=p=>{
if(hand||moving||p.button||!p.isPrimary)return
c.setPointerCapture(p.pointerId)
hand={v,id:p.pointerId,y:p.clientY,down:i&&blind}
}
c.onpointermove=p=>{
if(hand?.id!=p.pointerId||hand.v!=v)return
let a=(hand.y-p.clientY)/c.clientHeight
if(abs(a)<.035&&!hand.drag)return
hand.drag=true
if(hand.down)blind=max(.01,K(1-a*1.55))
else v.u=K(v.open+a*2)
paint()
}
c.onpointerup=p=>{
if(hand?.id!=p.pointerId||hand.v!=v)return
c.onpointermove(p)
let h=hand;hand=null
if(h.drag&&h.down&&blind>.85)return paint()
press(v,h.drag?+(v.u>.5):null)
}
c.onpointercancel=c.onlostpointercapture=p=>{
if(hand?.id==p.pointerId&&hand.v==v){hand=null;paint()}
}
c.onclick=p=>{if(!p.detail)press(v)}
c.onkeydown=p=>{
if(['Enter',' ','ArrowUp','ArrowDown'].includes(p.key)){
p.preventDefault()
if(!p.repeat)press(v,p.key.startsWith('Arrow')?+(p.key=='ArrowUp'):null)
}
}
if(edit<0&&!(i&&blind)){
function button(s,f){
let b=document.createElement('button')
b.textContent=s;b.dir='auto';b.onclick=f;e.append(b)
}
if(d[6])button(d[6],()=>G.bigger(d[6]))
if(!blind)button('cambiar esta vista',()=>{edit=i
page();views[0].c.focus()})
}
}
paint()
}
B.onclick=()=>{if(link()){edit=-1;page();views[0].c.focus()}}
function reset(){
file=null;I.textContent='';box.hidden=true;R.textContent='en video'
}
F.oninput=e=>{
reset()
let v=views[0],a=data[edit]
a[6]=W.value
let n=G.letters(W.value).length-80
if(n>0)I.textContent='letras de más · '+n
if(e.target!=W){
if(e.target==picks[5]&&!calm.matches){
let c=v.c.cloneNode()
c.removeAttribute('tabindex');c.setAttribute('aria-hidden','true')
c.getContext('2d').drawImage(v.c,0,0)
v.c.after(c)
c.animate({opacity:[1,0]},950).onfinish=()=>c.remove()
}
quiet()
picks.forEach((p,i)=>a[i]=p.selectedIndex)
v.bank=null;warm(v);say(v)
}
paint()
}
let clip
function pair(){
return solo?[data[0],ask]:data
}
function draw(c,t,w,h){
let a=clip||pair(),side=w>=h,s=min(w/(side?760:380),h/(side?340:680)),k=E((t-2)/1.6)
c.fillStyle='#202737';c.fillRect(0,0,w,h)
a.forEach((d,i)=>{
c.save()
let y=i?3-2*k:k,v=i?1:-1
c.translate(w/2+v*y*(side?190:0)*s,h/2+v*y*(side?0:170)*s)
let z=i?s:s+(min(w/380,h/340)-s)*(1-k)
c.scale(z,z);c.translate(-180,-151)
art(c,t,360,240,d,i?solo?1:1-E((t-3.6)/1.8):0)
c.fillStyle='#fff3d8';c.font='400 18px Jost,system-ui';c.textAlign='center'
if(!i||!solo&&t>5){
G.fold(d[6],28,3).forEach((x,j)=>{c.direction=G.way(x);c.fillText(x,180,257+21*j,340)})
}
c.restore()
})
}
window.WINDOWS={seconds:12,draw,sound:r=>sound(r,solo?data:clip||pair(),true)}
function link(){
for(let a of data)if(G.letters(a[6]).length>80){I.textContent='hasta 80 letras';return}
let s=location.origin+'/es/windows/you/#'+G.write(data)
if(s.length>=900){I.textContent='un poco más corto para que quepa en el enlace, por favor';return}
return s
}
F.onsubmit=e=>{
e.preventDefault()
let url=link()
if(url)G.send(url,{info:I,box})
}
const opt={width:1080,height:1350,fps:30,bitrate:4e6}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opt,sound:true})).ok?m.film:false).catch(()=>movie=false)
R.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!link())return
if(!movie)return I.textContent=movie===false?'prueba con el enlace':'espera un momento y prueba otra vez'
quiet();clip=pair();I.textContent="";box.hidden=true
busy=F.inert=M.inert=B.disabled=true;R.textContent='0%'
try{
let r=await movie({...opt,seconds:12,sound:WINDOWS.sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>R.textContent=Math.round(100*p)+'%'})
file=new File([r.blob],'windows.mp4',{type:'video/mp4'});R.textContent='enviar o guardar'
}catch{reset();I.textContent='prueba con el enlace'}
finally{clip=null;busy=F.inert=M.inert=B.disabled=false;paint()}
}
G.nap(()=>{quiet();hand=null;clearTimeout(frame)},g=>{zero+=g*1000;paint()})
document.addEventListener('close',paint,true)
window.onresize=calm.onchange=paint
window.onhashchange=()=>location.reload()
page()
document.fonts.load('400 18px Jost').then(paint,paint)
})()
