/* A constellation for somebody, made of the real stars over their town. It takes the sky at nine tonight, or the next dark evening it’s up, and looks for a teapot, a bicycle, a dog, a whale or a very good sandwich in it, or somebody joins up their own. Whoever gets it joins the stars one at a time, and then it says which way to face, how high to look and which bright star to start from, for the city they choose. It never asks where the phone is. It prints as a page of an old atlas. Registered with nobody. What’s written is in the link and nowhere else: pointcast.xyz/stars/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,S=SKY,T=S.stars,$=s=>document.querySelector(s),C=$('canvas'),H=$('select'),D=$('section'),F=$('section select'),N=$('input'),W=$('textarea'),Y=$('#say'),M=$('#make'),B=$('#link'),I=$('#info'),A=$('nav'),L=G.letters,still=matchMedia('(prefers-reduced-motion:reduce)'),
{min,max,sin,cos,PI,hypot,abs,atan2}=Math,R=PI/180,K=x=>max(0,min(1,x)),now=()=>performance.now()/1000,
types='tetera|bicicleta|perro|ballena|silla|paraguas|barco|sándwich|cometa|corona|bota|pez|casa|taza|dibuja la tuya'.split('|'),
fig=[
'023432517293765828 M0 2L3 4Q2 1 5 2Q8 1 7 4C11 0 10 8 7 6Q6 9 3 8L0 2M3 3H7M5 2V1',
'1633224373866856 M3 6a2 2 0 1 1 0-.1M10 6a2 2 0 1 1 0-.1M1 6L3 3L5 6H1M5 6L7 3H3L2 2H4M8 6L7 2H8',
'023143839178653518 M0 2L3 1L4 3H8L9 1L8 4V8H7L6 5H3L2 8H1L2 4L0 3ZM2 2L3 4L4 2',
'0422648293865827 M0 4Q1 0 6 4Q8 5 8 2L9 3L10 2Q9 7 4 8Q0 8 0 4M0 6Q2 7 3 5M3 2Q2 0 1 1M3 2Q4 0 5 1',
'1131358589662619 M1 1H3V5H8V9H7V6H2V9H1ZM1 5H3M2 2V4',
'052251829565455938 M0 5Q4 -3 9 5Q7 4 6 5Q4 4 3 5Q1 4 0 5M5 5V8Q5 10 3 8M5 1Q3 2 3 5M5 1Q6 2 6 5',
'062540465285967828 M0 6H9L7 8H2ZM4 6V0L1 5H4M5 2L8 5H5Z',
'0341939658060555 M0 3L4 1L9 3V6L5 8L0 6ZM0 3L5 5L9 3M0 5L5 7L9 5M5 5V8',
'1162653723345839 M1 1L6 2L6 5L3 7ZM1 1L6 5M3 7L6 2M3 7Q5 8 3 9L5 9',
'0235517592885718 M0 2L3 5L5 1L7 5L9 2L8 8H1ZM1 7H8M4 5L5 4L6 5L5 6Z',
'1151558698581814 M1 1H5V5Q10 6 9 8H1ZM1 2H5M1 7H9',
'032252749298754716 M0 3Q3 -1 7 4L9 2V8L7 5Q2 10 0 3M2 2Q4 4 2 6M5 3L6 1L4 2',
'0541958858553518 M0 5L4 1L9 5H8V8H1V5ZM3 8V5H5V8M6 5H7V6H6Z',
'1242729366471608 M1 2H7Q7 7 4 7Q1 7 1 2M7 3C11 1 10 6 6 6M0 8Q4 9 9 8M4 2Q3 1 4 0'
].map(s=>{let [a,...b]=s.split(' ');return [a.match(/../g).map(p=>[+p[0],+p[1]]),new Path2D(b.join(' '))]})
let places=[S.here(),...S.places],p,nine,sky,when,map=[],a,pan=0,tilt=36,z=174,mode=0,k=0,t0=0,raf,trial=0,film,file,turn=0,busy,drag,bad='',base=[],clock
places.forEach(b=>H.add(new Option(b.name||'elige una ciudad')))
types.forEach(s=>F.add(new Option(s)))
function site(){
p=places[H.selectedIndex]
if(!p.name)p=places[H.selectedIndex=1]
clock=new Intl.DateTimeFormat('sv-SE',{timeZone:p.zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'})
let wall=d=>{let [y,m,j,h,i,s]=clock.format(d).match(/\d+/g).map(Number)
return Date.UTC(y,m-1,j,h,i,s)}
nine=n=>{
let day=wall(new Date)
day-=day%864e5
let u=day+864e5*n+21*36e5,d=u
for(let i=0;i<2;i++)d+=u-wall(d)
return new Date(d)}
}
function pos(i,d){
let b=T[i]
return S.altaz(b.ra,b.dec,d,p.lat,p.lon)
}
function evening(ids){
for(let j=0;j<366;j++){
let n=nine(j)
for(let h of [0,1,2,-1,-2,-3]){
let d=new Date(+n+h*36e5)
if(+d<Date.now())continue
if(S.dark(d,p.lat,p.lon)&&ids.every(i=>pos(i,d).alt>8))return d
}
}
}
function project({az,alt}){
let b=alt*R,h=(az-pan)*R,f=cos(b),v=cos(h)*f,u=sin(b),m=cos(tilt*R),n=sin(tilt*R),s=2*z/max(.001,1+m*v+n*u)
return [s*f*sin(h),s*(n*v-m*u)]
}
function aim(ids){
let x=0,y=0,w=0
for(let i of ids){
let {az,alt}=sky[i],r=cos(alt*R)
x+=cos(az*R)*r;y+=sin(az*R)*r;w+=sin(alt*R)
}
pan=atan2(y,x)/R;tilt=atan2(w,hypot(x,y))/R
z=1;turn=0
let q=fig[a[0]]?.[0],m=0,n=0
if(q)ids.forEach((i,j)=>{
let [l,h]=q[j],[X,Y]=project(sky[i])
m+=(l-4)*X+(h-5)*Y;n+=(l-4)*Y-(h-5)*X
})
turn=-atan2(n,m)
z=min(1900,(q?115:135)/max(.001,...ids.map(i=>hypot(...project(sky[i])))))
}
function load(d){when=d;sky=T.map((_,i)=>pos(i,d||nine(0)))}
function find(f){
let pool=sky.map((b,i)=>i).filter(i=>sky[i].alt>8)
let points=fig[f][0],best=1e9,out,used=base.flatMap(b=>b[1])
tilt=90;pan=0;z=1
let q=pool.map(i=>[...project(sky[i]),i]),sorted=q.slice().sort((a,b)=>a[0]-b[0])
for(let [x,y] of q)for(let j=0;j<15;j++){
let s=(T.length<200?.23:.084)+.014*(j%6),u=cos(j*2.4)*s,v=sin(j*2.4)*s,r=.89+j%4*.075,b=[],cost=0
for(let [l,h] of points){
l-=4;h=(h-5)*r
let X=x+l*u-h*v,Y=y+h*u+l*v,m=1e6,o
let lo=0,hi=q.length
while(lo<hi){
let mid=(lo+hi)>>1
if(sorted[mid][0]<X)lo=mid+1;else hi=mid
}
for(let step=-1;step<=1;step+=2)for(let n=step<0?lo-1:lo;n>=0&&n<q.length;n+=step){
let e=sorted[n],d=(e[0]-X)**2
if(d>m)break
d+=(e[1]-Y)**2
if((d<m||d==m&&e[2]<o)&&!b.includes(e[2])){m=d;o=e[2]}
}
b.push(o);cost+=m/s**2+.04*T[o].mag+(used.includes(o)?5:0)
}
if(cost<best){best=cost;out=b;tries.push(b)}
}
return out
}
const gold='#ffd58a',milk='#fff4d7',ink='#080f21',xy=i=>project(sky[i])
function paint(c,w,h,plate,u,r,t,video=false){
let [f,b,name]=a,roll=plate&&(mode||video)?turn*(trial||video||mode==2?1:r):0,g
let pt=i=>{let [x,y]=xy(i);return [x*cos(roll)-y*sin(roll),x*sin(roll)+y*cos(roll)]},v=b.map(pt)
c.save();c.translate(w/2,h/2);c.scale(min(w/360,h/450),min(w/360,h/450))
g=c.createLinearGradient(0,-225,0,225)
g.addColorStop(0,'#050920');g.addColorStop(.7,'#172955');g.addColorStop(1,'#715764')
c.fillStyle=g;c.fillRect(-500,-500,1000,1000)
const dot=(x,y,s,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,s,0,7);c.fill()},
text=(s,y,n,f=gold)=>{c.textAlign='center';c.direction=G.way(s);c.font=n+'px Georgia,serif';c.fillStyle=f;c.fillText(s,0,y,309)},
path=(pts,k,color=gold)=>{
c.beginPath();c.strokeStyle=color;c.lineWidth=1.25
pts.forEach(([x,y],j)=>{
if(!j)c.moveTo(x,y)
else if(j<=k)c.lineTo(x,y)
else if(j<k+1){let [l,m]=pts[j-1];c.lineTo(l+(x-l)*(k-j+1),m+(y-m)*(k-j+1))}
})
c.stroke()
}
if(!plate){
for(let j=-180;j<180;j+=2){
let x=j/z,y=sin(tilt*R),d=cos(tilt*R),m=2*y*(1-x*x/4)/(d+Math.sqrt(max(0,1-y*y*x*x/4))||1)*z
c.fillStyle=ink;c.fillRect(j,m,3,400)
let l=j+2*Math.round(pan*1.5),s=35+24*sin(l*12)
if(l%17==0){
c.beginPath();c.moveTo(j,m-s)
for(let i=1;i<=7;i++){let y=m-s+i*s/7;c.moveTo(j,y-s*.39);c.lineTo(j-i*1.7,y);c.lineTo(j+i*1.7,y)}
c.fill()
}
}
}
if(!plate)text(S.way((pan%360+360)%360),201,15)
sky.forEach(({alt},i)=>{
if(!plate&&alt<0)return
let [x,y]=pt(i)
if(abs(x)>178||abs(y)>(plate?151:227))return
let s=1.99-.31*T[i].mag
dot(x,y,s*2.4,'#e7eeff21');dot(x,y,s,milk)
})
c.save();c.beginPath();c.rect(-165,-155,330,300);c.clip()
for(let l of base)if(l!=a&&l[1].every(i=>sky[i].alt>0))path(l[1].map(pt),10,'#eaca9455')
c.restore()
if(plate){
for(let i of [9,13]){
c.strokeStyle='#ddb77d99';c.strokeRect(i-180,i-225,360-2*i,450-2*i)
}
for(let j=0;j<120;j++){
let x=j*PI/60
path([146,j%5?148:152].map(s=>[s*sin(x),s*cos(x)]),2,'#e9bf7070')
}
text('✦     A T L A S    C Œ L E S T I S     ✦',-184,12)
}
if(r&&v.length){
c.save();c.globalAlpha=r
let path
if(fig[f]){
let [q,d]=fig[f],x=0,y=0,X=0,Y=0,m=0,n=0,h=0
q.forEach(([l,j],i)=>{x+=l;y+=j;X+=v[i][0];Y+=v[i][1]})
x/=q.length;y/=q.length;X/=q.length;Y/=q.length
q.forEach(([l,j],i)=>{
let [a,b]=v[i];l-=x;j-=y
m+=a*l+b*j;n+=b*l-a*j;h+=l*l+j*j
})
path=new Path2D();path.addPath(d,new DOMMatrix([m/h,n/h,-n/h,m/h,X-(m*x-n*y)/h,Y-(n*x+m*y)/h]))
}else{
path=new Path2D()
v.forEach(p=>path.lineTo(...p));path.closePath()
}
c.fillStyle='#deb96829';c.fill(path)
c.lineWidth=1.5;c.strokeStyle='#ffe3a2';c.stroke(path)
c.translate(2,2);c.strokeStyle='#c99e6899';c.lineWidth=.7;c.stroke(path)
c.clip(path)
c.beginPath()
for(let i=-370;i<370;i+=3){c.moveTo(i,-200);c.lineTo(i+134,205)}
c.stroke();c.restore()
}
path(v,u,trial&&!video?'#ffe4af70':gold)
v.forEach(([x,y],j)=>{
let next=j==Math.ceil(u),s=next&&!video&&!mode?10+sin(t*3)*2:4
if(j>Math.ceil(u)||!plate&&sky[b[j]].alt<0)return
dot(x,y,s*1.8,'#ffcf7033')
c.strokeStyle=gold;c.beginPath();c.arc(x,y,s,0,7);c.stroke()
dot(x,y,3,milk)
if(r&&b[j]==min(...b))for(let h of [0,PI/2])path([-10,10].map(d=>[x+d*cos(h),y+d*sin(h)]),2,milk)
})
if(plate){
c.globalAlpha=K((r-.59)/.41)
text(name.toUpperCase(),171,24)
text(b.length+' estrellas   ·   sin registro oficial',197,13,milk)
}
c.restore()
}
let yard=false,wait,tries=[],index=0,last=0
const label=d=>d?clock.format(d).slice(0,-3):'vista de atlas',
ids=()=>a[1],say=s=>Y.textContent=s
function tick(){
cancelAnimationFrame(raf)
if(document.hidden||busy)return
let t=now(),d=t-t0,u=ids().length,r=1,plate=mode==1||mode==2||!when
if(mode==0){
if(!drag&&!k&&!still.matches&&when)pan+=min(.06,t-last)*.35
u=wait?-1:k?k-1+(still.matches?1:K(3*d)):0;r=0
}else if(mode==3)r=0
else if(trial){
let b=tries[d*6|0]
if(b&&!still.matches){
a[1]=b;aim(b);r=0
}else{
a[1]=trial;trial=null;aim(ids());t0=t
say('encontramos tu '+types[a[0]]+'. ahí estaba desde siempre.\nelige su ciudad arriba.')
r=+still.matches
}
}else r=still.matches?1:K(d*.94)
last=t
if(mode==1&&yard){plate=false;r=0}
paint(C.getContext('2d'),1080,1350,plate,u,r,still.matches?0:t)
if(mode==1&&yard)return
if(trial||!still.matches&&(mode==0||r<1&&mode!=3))raf=requestAnimationFrame(tick)
}
function guide(){
let i=min(...ids()),s=T[i],n=s.name||'la más brillante',l=ids().length+' estrellas · '+n+(' · por el rumbo de '+s.con).replace(' de el ',' del ')
let m='no encontré una noche en que aquí ya estuviera oscuro y todas las estrellas estuvieran bien altas.'
if(ids().some(i=>abs(T[i].dec-p.lat)>=90))m='desde aquí una parte nunca se ve. el atlas te la guarda.'
if(when){
let {az,alt}=sky[i]
m=(+when==+nine(0)?'esta noche a las nueve':when.toLocaleString('es-MX',{timeZone:p.zone,dateStyle:'medium',timeStyle:'short'}))+' · mira hacia el '+S.way(az)+', '+S.height(alt)+'. empieza por '+n+'.'
for(let j=0;j<T.length;j++){
let b=sky[j],d=(az-b.az+540)%360-180
if(T[j].name&&b.alt>8&&alt<75&&abs(b.alt-alt)<6&&abs(d)>3&&abs(d)<17){m+=' está a la '+(d<0?'izquierda':'derecha')+' de '+T[j].name+'.';break}
}
}
return l+'\n'+a[3]+'\n'+m+'\nsi está nublado, sigue ahí.'
}
function btn(s,f){
let b=document.createElement('button')
b.textContent=s;b.onclick=f;A.append(b);return b
}
function fresh(){
I.textContent='';B.hidden=true;file=null
if($('#film'))$('#film').textContent='en video'
}
function ui(){
yard=false;A.replaceChildren();fresh()
D.hidden=mode<2;M.hidden=!D.hidden
if(!mode){
say(bad||("les pusimos tu nombre a unas estrellas.\n"+label(when)+(wait?' · busquemos un cielo más oscuro con las estrellas en alto.':' · toca la estrella brillante')))
btn(wait?'buscar':'otra estrella',advance)
if(!wait)btn('centrar',()=>{aim(ids());tick()})
}else if(mode==1){
say(a[2].toUpperCase()+'\n'+guide())
btn('imprimir',()=>{paint(C.getContext('2d'),1080,1350,true,10,1,0);window.print();tick()})
if(when)btn('desde el patio',function(){
cancelAnimationFrame(raf)
let y=yard=!yard
this.textContent=y?'atlas':'desde el patio'
paint(C.getContext('2d'),1080,1350,!y,10,+!y,0)
})
if(map.length<4)btn('pon otra al lado',()=>make(true))
}else{
if(mode==3){
say('toca de estrella en estrella · '+ids().length+' de 10')
btn('deshacer',()=>{ids().pop();ui()})
btn('terminar',()=>{if(ids().length<2)say('al menos dos estrellas');else{mode=2;aim(ids());t0=now();say('ahí está.');ui()}})
}else{
btn('enviar',()=>{let s=draft();if(s)G.send(location.origin+'/es/stars/you/#'+s,{info:I,box:B})})
btn('en video',record).id='film'
}
btn('volver',()=>open(index))
}
if(mode<2&&map.length>1)btn('otra figura',()=>open((index+1)%map.length))
tick()
}
function open(i){
index=i;mode=k=0;a=map[i];base=map;trial=null
load(new Date(max(+nine(0),Date.now())));pan=sky[ids()[0]].az;tilt=35;z=162
wait=!S.dark(when,p.lat,p.lon)||ids().some(i=>sky[i].alt<=8)
if(!wait)aim(ids())
t0=now();ui()
}
function advance(){
bad=''
if(wait){load(evening(ids()));wait=false;aim(ids());ui();return}
t0=now()
if(++k>=ids().length){drag=null;mode=1;aim(ids());ui()}
else{say(label(when)+' · sigue la luz');tick()}
}
function make(add){
base=add?map:[]
F.selectedIndex=0;N.value=W.value='';choose()
}
function choose(){
let f=F.selectedIndex
load(evening([])||nine(0));trial=null;tries=[]
a=[f,[],N.value,W.value];mode=f==14?3:2
if(mode==3){pan=0;tilt=42;z=199}
else{
trial=find(f);tries=tries.slice(-8);a[1]=trial;aim(trial)
say('buscando tu '+types[f]+'…')
}
t0=now();ui()
}
M.onclick=()=>make(false)
F.onchange=choose
H.onchange=()=>{
if(mode==3&&ids().length){
H.selectedIndex=places.indexOf(p)
return say('termina tu dibujo primero y luego elige su ciudad.')
}
site()
if(!mode)open(index)
else if(mode==1||mode==2&&a[0]==14){
load(evening(ids()));aim(ids());ui()
if(mode==2)say(label(when))
}else choose()
}
N.oninput=W.oninput=()=>{fresh();a[2]=N.value;tick()}
const reach=n=>max(n,22*360/C.getBoundingClientRect().width)
const point=e=>{
let r=C.getBoundingClientRect()
return [(e.clientX-r.left)*360/r.width-180,(e.clientY-r.top)*450/r.height-225]}
C.onpointerdown=e=>{
if(drag||![0,3].includes(mode)||!e.isPrimary||e.button)return
C.setPointerCapture(e.pointerId);drag=[...point(e),pan,tilt,false,e.pointerId]
}
C.onpointermove=e=>{
if(drag?.[5]!=e.pointerId)return
let [x,y]=point(e),[l,h,u,v]=drag
if(!mode&&!wait){
let near=(i,x,y)=>{let [a,b]=xy(ids()[i]);return hypot(a-x,b-y)<reach(21)}
if(!drag[4]&&(near(k,l,h)||k&&near(k-1,l,h))){
drag[4]=true
if(near(k,l,h))advance()
return
}
if(drag[4]){if(near(k,x,y))advance();return}
}
if(!when)return
pan=u+(l-x)/z/R;tilt=max(0,min(90,v+(y-h)/z/R));tick()
}
C.onpointerup=e=>{
if(drag?.[5]!=e.pointerId)return
let [x,y]=point(e),[l,h,,,trace]=drag
drag=null
if(trace)return
if(hypot(l-x,h-y)>12)return
let dist=i=>{let [u,v]=xy(i);return hypot(x-u,y-v)}
if(!mode){
if(wait)return advance()
let i=ids()[k]
if((!when||sky[i].alt>=0)&&dist(i)<reach(32))advance()
}else if(ids().length<10){
let i=T.map((_,i)=>i).filter(i=>sky[i].alt>8&&!ids().includes(i)).sort((a,b)=>dist(a)-dist(b))[0]
if(i!=null&&dist(i)<reach(21)){ids().push(i);ui()}
}
}
C.onlostpointercapture=C.onpointercancel=e=>{if(drag?.[5]==e.pointerId)drag=null}
const short=(s,n)=>typeof s=='string'&&L(s).length<=n
function valid(d){
return Array.isArray(d)&&d.length>0&&d.length<=4&&d.every(([f,b,n,s,...x])=>!x.length&&Number.isInteger(f)&&f>=0&&f<=14&&Array.isArray(b)&&b.length>=2&&b.length<=10&&(f==14||fig[f][0].length==b.length)&&new Set(b).size==b.length&&b.every(i=>Number.isInteger(i)&&T[i])&&short(n,24)&&n.trim()&&short(s,100))&&G.write(d).length<=900
}
function draft(){
if(trial){t0=now()-5;tick()}
a[2]=N.value.trim();a[3]=W.value.trim()
let q=[...base,a]
if(valid(q))return G.write(q)
I.textContent=!a[2]?'ponle un nombre':!short(a[2],24)?'24 letras para el nombre':!short(a[3],100)?'hasta 100 letras':'un poco más corto para que quepa en este cielo, por favor'
}
function sound(rate){
let b=new AudioBuffer({sampleRate:rate,length:13*rate,numberOfChannels:1}),x=b.getChannelData(0)
ids().forEach((i,j)=>{
let f=277*2**([0,7,12,4,14,9,16,19,7,12][j]/12)
for(let n=0;n<rate*3;n++){
let u=n/rate,m=6.283*f*u
x[n+Math.round(rate*(1+j*6/(ids().length-1)))]+=.073*K(u*84)*Math.exp(-2*u)*(sin(m)+.27*sin(2.01*m))
}
})
return b
}
window.STARS={seconds:13,sound,draw(c,t,w,h){
let old=[pan,tilt,z,turn];aim(ids())
paint(c,w,h,true,K((t-1)/6)*(ids().length-1),K((t-7)*.6),t,true)
;[pan,tilt,z,turn]=old
}}
const opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>film=(await m.canFilm({...opt,sound:true})).ok&&m.film).catch(()=>{})
async function record(){
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let b=document.createElement('a');b.download=file.name;b.href=URL.createObjectURL(file);b.click()
setTimeout(()=>URL.revokeObjectURL(b.href),30000);return
}
if(!draft())return
if(!film)return I.textContent='prueba con el enlace.'
busy=document.body.inert=true
try{
let r=await film({...opt,seconds:13,sound:sound(48000),draw:(c,t)=>STARS.draw(c,t,1080,1350),onProgress:p=>this.textContent=Math.round(p*100)+'%'})
file=new File([r.blob],'stars.mp4',{type:'video/mp4'});this.textContent='enviar el video'
}catch{this.textContent='reintentar'}
finally{busy=document.body.inert=false;tick()}
}
site()
if(location.hash||location.pathname.includes('/you'))try{
let q=G.read()
if(!valid(q))throw 0
map=q
}catch{bad="falta parte del enlace. igual hay regalo."}
if(!map.length){
load(evening([])||nine(0))
map=[[0,find(0),'la tetera de medianoche','por todas las veces que pusiste el agua a calentar antes de que me sentara.']]
}
window.onhashchange=()=>location.reload()
function revisit(){
clearTimeout(revisit.timer)
if(document.hidden)return
revisit.timer=setTimeout(revisit,60000-Date.now()%60000)
if(busy||drag||mode>1||!when||+when>=Math.floor(Date.now()/60000)*60000)return
if(!mode&&wait)return open(index)
let d=new Date(max(+nine(0),Date.now()))
if(!S.dark(d,p.lat,p.lon)||ids().some(i=>pos(i,d).alt<=8))d=evening(ids())
load(d);aim(ids())
if(mode==1){
if(!when)return ui()
say(a[2].toUpperCase()+'\n'+guide())
}else if(k)say(label(when)+' · sigue la luz')
else return ui()
tick()
}
G.nap(()=>{drag=null;cancelAnimationFrame(raf)},()=>{revisit();tick()})
open(0)
revisit()
})()
