/* A paper chain across a bedroom window, one link for every sleep until something happens. They tear one off every morning after five, and there are a few words on the inside of each. What has been torn is remembered on that phone and nowhere else: pointcast.xyz/sleeps/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,C=$('canvas'),D=$('dialog'),F=$('form'),I=$('#status'),B=$('#link'),V=$('#film'),A=$('#tear'),S=$('#sill'),Y=$('#say'),[what,date,who,paper,end]=F.elements,
{min,max,sin,cos,PI,floor}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
odd="cambia de calcetines.|la nube llamó dos veces.|saluda a una cuchara.|guiña un ojo a la luna.|la tetera lo sabe.|se escapó un chícharo.|busca jirafas.|bautiza un charco.|te saluda una polilla.|un hipo gratis.|cuenta los azules.|un calcetín va al norte.|tararéale a una ciruela.|hay un escalón de más.|saluda con un dedo.|ya maduró una pera.|un baño para un frijol.|bostezó un autobús.|el sol se adelantó.|reverencia al refri.|un zapato es más viejo.|caracol a medio camino.|inventa un sándwich.|el perro sabe contar.|pasó volando un gorro.|di hola en pato.|se soltó una cometa.|hay carta para la leche.|dibuja un huevo dormido.|por ahí, hot cakes.|un chiste para la silla.|gusano a la izquierda.|el zorro pidió mi pluma.|un barco llamado pat.|la tostada es tímida.|una estrella se desveló.|rodó al este una nuez.|da un paso de gigante.|se mudó aquí un ratón.|el timbre perdió su din.|prueba un toque secreto.|el fregadero canta.|un panecillo con prisa.|el árbol saludó primero.|una abeja descansa.|camina como un reloj.|alguien estornudó.|un botón volvió a casa.|una hoja dio una vuelta.|una papa, dormida.|el viento dijo «quién».|la hormiga lleva lonche.|la oveja perdió el hilo.|al tapete le salió pelo.|di burbuja despacio.|una zanahoria muy alta.|un búho dijo «cuándo».|a un pez le dio la risa.|el piso da las gracias.|cielo en el bolsillo.".split('|'),
day=()=>{let d=new Date;return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()-(d.getHours()<5))/864e5},
iso=n=>new Date(n*864e5).toISOString().slice(0,10),
fmt=n=>new Date(n*864e5).toLocaleDateString('es-MX',{timeZone:'UTC',month:'short',day:'numeric',year:'numeric'}),
count=n=>n>0?n+' noche'+(n==1?'':'s'):n?'ya llegó':'hoy',
base=location.origin+'/es/sleeps/you/#'
let v,done=0,left,key,drag,pull=0,start,raf,ac,file,movie,busy,bad='',clip
function note(i){
let [,,,,a,z,n,r]=v
if(i==n-1)return z||'hoy es el día.'
let slot=j=>floor((j+.5)*(n-1)/a.length),j=a.findIndex((_,j)=>slot(j)==i)
let pool=odd.filter(s=>![...a,z].includes(s))
return j<0?pool[(r+i-a.filter((_,j)=>slot(j)<i).length)%pool.length]:a[j]
}
function draw(c,t,w,h,live=false){
let [what,date,who,p,,,n,r]=live?v:clip||v,
day0=Date.parse(date)/864e5,m=min(n,3),i=live?done:min(m,floor(t/3)),u=live?start?now()-start:-1:i<m?t%3-1:-1,
age=live?left:n-i,hr=live?new Date().getHours():8+i,night=hr<6||hr>=19,dusk=hr<8||hr>=17,
z=min(w/360,h/480),a=day0-age+r,iv='#fff2cf',ink='#18223e',gold='#ffbd43',
rect=(f,...q)=>{c.fillStyle=f;c.fillRect(...q)},
dot=(f,x,y,d,b=d)=>{c.beginPath();c.ellipse(x,y,d,b,0,0,7);c.fillStyle=f;c.fill()},
grad=(y,h,...s)=>{let g=c.createLinearGradient(0,y,0,y+h);s.forEach((f,i)=>g.addColorStop(i/(s.length-1),f));return g},
text=(s,y,b,f=iv,x=180,d=292)=>{c.fillStyle=f;c.font='500 '+b+'px Jost,system-ui';c.textAlign='center';c.direction=G.way(s);c.fillText(s,x,y,d)},
at=(x,y,b=0)=>{c.save();c.translate(x,y);c.rotate(b)},pop=()=>c.restore()
c.save()
if(!live)rect(ink,0,0,w,h);else c.clearRect(0,0,w,h)
c.translate(w/2-180*z,h/2-240*z);c.scale(z,z)
rect('#784137',8,6,344,441)
rect(grad(6,420,'#ffdb94','#bd774c','#ffda96'),13,9,334,439)
for(let x of [15,341]){
rect('#583235',x,11,2,425);rect(iv,x+3,11,1,425)
}
rect('#8f4632',20,14,320,418)
c.save();c.beginPath();c.rect(22,19,316,416);c.clip()
rect(grad(15,355,...(night?['#141932','#32406b','#9e779d']:dusk?['#332856','#c56973','#ffc076']:['#194677','#55a9bc','#ffdf9b'])),0,0,360,430)
if(night)for(let j=0;j<84;j++)dot(iv,j*91%319+21,j*j*7%181+126,j%3*.55)
let x=night?264:62+(hr-6)*18,y=night?244:283+38*cos(hr*.51)
for(let j=5;j;j--)dot('#ffef9b17',x,y,19+j*8)
dot(iv,x,y,22)
if(night)dot('#39446a',x-8,y-6,19)
for(let j=0;j<16;j++)dot('#ffddcc53',(j*97+a*13)%365,210+j*8,17+j*2,2)
for(let j=0;j<3;j++)for(let x=20;x<340;x+=2)rect(['#787b94','#446877','#254953'][j],x,312+j*35+16*sin(x/58+j*8),2,140)
for(let j=0;j<6;j++){
let x=38+j*58,y=353+13*sin(j*4)
rect(j%2?'#ad5746':'#e1a968',x,y,45,70)
rect(ink,x+6,y-20,7,24)
for(let k=0;k<21;k++)rect(ink,x+22-k*1.36,y-20+k,2.72*k,2)
for(let k=0;k<3;k++){
let u=x+4+13*k
rect((a+j+k)%3?gold:ink,u,y+7,9,14)
rect('#46193099',u+4,y+7,1,14);rect(iv,u-1,y+21,11,1)
}
for(let k=0;k<4;k++)dot('#fff4dc40',x+10+k*k,y-26-k*6,k+2)
}
for(let j=0;j<12;j++)dot('#183749',j*32,421,31,30+10*sin(j))
rect(grad(400,36,'#834536','#381c2b'),17,400,330,40)
rect('#ac6644',17,403,330,6)
let q=age<=3?(/pastel|tarta|cumple|fiesta/i.test(what)?3:/autob|escuela|cole|viaje/i.test(what)?4:5):a%3
at(181+83*sin(a*3),399)
if(!q){
dot('#dd582d',0,-10,23,11);dot('#ef7d37',15,-16,11)
rect('#ef7d37',8,-30,4,11);rect('#ef7d37',19,-30,4,11);dot(ink,20,-16,2);dot(iv,-19,-6,9,4)
}else if(q==1){
rect(ink,-6,-70,12,70)
for(let j=0;j<13;j++)dot('#285451',23*sin(j*7),-55+19*cos(j*9),15)
for(let j=0;j<39;j++)dot(iv,26+4*sin(j/5),-88+j,1)
at(26,-93,.64);rect('#f0583e',-14,-14,28,28);rect(iv,1,-14,13,28);pop()
}else if(q==2){
for(let j of [-43,42])rect(ink,j,-46,3,46)
rect(iv,-42,-38,84,2)
for(let j=-1;j<=1;j++)rect([iv,gold,'#bc4353'][j+1],j*23-9,-36,18,23+j*4)
}else if(q==3){
rect('#ec7466',-25,-25,50,26);rect(iv,-25,-26,50,8)
rect(iv,-2,-40,4,14);dot(gold,0,-44,4,6)
}else{
rect(gold,-25,-34,50,31);rect('#a6402c',-26,-5,52,4)
if(q==4)for(let j=-2;j<=2;j++)rect(ink,j*9-3,-30,7,12)
else rect(ink,-9,-40,18,7)
for(let j of [-15,15])q==4?dot(ink,j,-4,6):rect('#913d32',j,-34,4,31)
}
pop()
if(night)rect('#22185349',0,285,360,150)
let title=G.fold(age<=0?what:'hasta '+what,21,2)
if(title[1]){
text(count(age),76,56)
text(title[0],102,19)
text(title[1],123,19)
}else{
text(count(age),86,60)
text(title[0],119,23)
}
for(let j=0;j<2700;j++)rect(j%2?'#fff6bf12':'#1b163412',180+160*sin(j*13),j*23%428,2,1)
pop()
rect('#602e29',0,432,360,43);rect('#dfa76d',0,432,360,28);rect(iv,1,432,358,3)
for(let j=0;j<i;j++){
at(47+j*73%265,446+5*sin(j),sin(j*9)*.14)
rect('#45203944',-38,-4,80,14);rect(j==n-1?gold:iv,-39,-6,80,12)
rect('#87463455',-30,0,59,1);pop()
}
let rem=n-i,rows=Math.ceil(n/12),cols=Math.ceil(n/rows),gap=min(43,292/(cols+.75)),b=gap/28,
rip=E((u-.22)/.63),fall=rem==1&&live?0:E((u-(live?3.45:1.45))/.48),stretch=((live?pull:0)*(1-E(u/.21))+E(u/.21))*(1-rip),xx,yy
for(let front of [0,1])for(let j=0;j<rem;j++){
let row=floor(j/cols),k=j%cols,f=cols==1?.5:k/(cols-1),
x=180+(k-(cols-1)/2)*gap*(row%2?-1:1),y=159+row*37+(rows>2?22:52)*4*f*(1-f),
last=j==rem-1,d=last?stretch:0,
color=!j&&age<=0?gold:p==1?'#fff5ce':p==3?'#c4e3cb':p==4?'#d99a56':['#ff6856','#63d4ba','#ffbd43','#ab8adc','#ec4873','#78c8f8'][(j+r)%6]
if(rem==1){x=180;y=205;b=2.25}
if(last){
xx=x;yy=y
if(live)C.tip=[x,y,b]
if(!front&&live&&available()>0&&!rip){
let h=y+27*b+d*30
dot('#142039bb',x,h,11)
text('↓',h+6,17,iv,x)
}
}
at(x,y,.45*(1-2*f)*(row%2?-1:1)+.18*sin(j))
c.scale(b,b);c.translate(0,d*13);c.scale(1,1+d*.9)
function band(f,l,y=0){
c.strokeStyle=f;c.lineWidth=l;c.beginPath()
c.ellipse(0,y,19,j%2?7:13,0,front?0:PI,front?PI:2*PI)
c.stroke()
}
c.globalAlpha=last?1-E(rip*3):1
band('#33162977',12,2);band(color,10);band(front?'#ffffff62':'#43154b55',front?2:10,front?-3:0)
if(front&&(p||!j&&age<=0))for(let k=-1;k<=1;k++){
let y=(j%2?7:13)*(1-.23*k*k)
if(!j&&age<=0||p==2)text('✦',y+3,10,iv,k*12)
else{
at(k*12,y,-.42*k)
if(p==1){rect(ink,-5,-4,10,8);rect(k?iv:'#fe6552',-4,-3,8,6);dot(ink,-2,1,2)}
else{rect(k?'#387aad':'#ba472f',-6,-1,12,2);rect(p==3?iv:'#ec5',-1,-5,1,10)}
pop()
}
}
pop()
}
if(rem){
let x=rem==1?180:180-(cols-1)*gap/2,y=rem==1?176:159
dot('#371f35aa',x,y+2,7);dot(gold,x,y,6);dot(iv,x-2,y-2,2)
}
if(rip||!rem&&live){
if(!rem)at(180,221,-.04)
else{
at(xx+(180-xx)*rip+(i*73%265-133)*fall,yy+28+((live&&rem==1?193:334)-yy)*rip+84*fall,sin(12*rip)*(1-rip)-.04*rip)
c.scale(1-fall*.74,1-fall*.88)
c.scale(.16+.84*rip,rip*(1-.64*sin(PI*2*rip)**2))
}
rect('#220b2444',-147,-44,305,99)
rect(rem<=1?gold:iv,-152,-50,304,100)
for(let j=-48;j<50;j+=6)rect(rem<=1?gold:iv,-155,-j,308+2*sin(j),3)
if(!live)text(fmt(day0-age+1),8,24,ink,0)
else{
let a=G.fold(note(min(i,n-1)),20,4)
a.forEach((s,i)=>text(s,7+(i-(a.length-1)/2)*22,20,ink,0,282))
}
pop()
}
if(!live){
rect(ink,25,400,310,29)
text(age?fmt(day0-age)+'  →  '+fmt(day0):fmt(day0),421,17)
if(!rem){
at(180,221,-.04)
rect(gold,-152,-42,304,84)
text('hoy es el día.',who?0:8,24,ink,0)
if(who)text('de '+who,24,16,ink,0,276)
pop()
}
}
c.restore()
}
function sound(rate,one=false){
let b=new AudioBuffer({sampleRate:rate,length:rate*(one?1:12),numberOfChannels:1}),a=b.getChannelData(0),r=99
for(let j=0;j<(one?1:min(3,(clip||v)[6]));j++)for(let i=0;i<rate*.9;i++){
let t=i/rate
a[i+(one?0:1+3*j)*rate]=.36*((r=r*16807%2147483647)/1073741824-1)*E(t*6)*E(2-t*5)*(.55+.45*sin(t*219))+.09*sin(t*(2100+j*530))*E(40*t-10)*E(1-t*1.1)
}
return b
}
window.SLEEPS={seconds:12,draw,sound}
const available=()=>v[6]-done-max(0,left)
function paint(){
cancelAnimationFrame(raf)
if(document.hidden||busy||D.open)return
if(start&&(calm.matches||now()-start>=(done+1==v[6]?1.93:3.93))){
start=null;pull=0;done++
return update()
}
draw(C.getContext('2d'),0,C.width,C.height,true)
if(start)raf=requestAnimationFrame(paint)
}
function update(){
let n=v[6]
if(date.min!=iso(day()+1)){
date.min=iso(day()+1);date.max=iso(day()+60)
if(!busy)fresh()
}
left=Date.parse(v[1])/864e5-day()
if(!start)try{
let x=+localStorage[key]
if(Number.isInteger(x)&&x<=n)done=max(done,x)
}catch{}
let s=left<0?v[0]+' ya pasó. las notas siguen aquí.':count(left)+(left?' hasta ':' · ')+v[0]
C.setAttribute('aria-label',s)
A.disabled=!!start||available()<1
A.hidden=done==n
A.textContent=available()>0?'rompe uno'+(available()>1?' · '+available():''):'el siguiente '+(available()<0?fmt(day()+1-available())+' ':'')+'at 5 am'
S.hidden=!done
S.textContent='en la repisa · '+done
let m=bad||[left<0?s:'',fmt(Date.parse(v[1])/864e5),v[2]&&'de '+v[2],done&&note(done-1)||''].filter(Boolean).join(' · ')
if(Y.textContent!=m)Y.textContent=m
paint()
}
function tear(){
if(A.disabled||start||available()<1)return
bad='';start=now();A.disabled=true
try{localStorage[key]=max(done+1,+localStorage[key]||0)}catch{bad='esta pestaña no puede guardar las tiras. '+note(done)}
try{
ac??=new AudioContext();ac.resume().catch(()=>{})
let s=ac.createBufferSource()
s.buffer=tick;s.connect(ac.destination);s.start()
}catch{}
paint()
}
const tick=sound(24000,true)
A.onclick=tear
S.onclick=()=>G.bigger(Array.from({length:done},(_,i)=>note(i)).join('\n\n'))
C.onpointerdown=e=>{
if(!e.isPrimary||e.button||drag||start)return
C.setPointerCapture(e.pointerId);drag=e
}
C.onpointermove=e=>{
if(e.pointerId==drag?.pointerId&&!calm.matches&&available()>0){
pull=K((e.clientY-drag.clientY)/80);paint()
}
}
C.onpointerup=e=>{
if(e.pointerId!=drag?.pointerId)return
let y=(drag.clientY-C.getBoundingClientRect().top)/C.clientHeight
drag=null
if(y<.26&&!pull){cancel();G.bigger(C.getAttribute('aria-label'))}
else if(y>.88&&done){cancel();S.click()}
else{
let [x,h,b]=C.tip||[],dx=(e.clientX-C.getBoundingClientRect().left)*360/C.clientWidth-x
if(done==v[6]){cancel();G.bigger(note(done-1))}
else if(pull>.25||Math.abs(dx)<max(28,25*b)&&Math.abs(y*480-h-6*b)<34*b)tear()
else cancel()
}
}
function cancel(){drag=null;pull=0;paint()}
C.onpointercancel=C.onlostpointercapture=e=>{if(e.pointerId==drag?.pointerId)cancel()}
function size(){
C.width=1080;C.height=1440;update()
}
window.onhashchange=()=>location.reload()
window.onstorage=update
G.nap(()=>{cancelAnimationFrame(raf);drag=null;pull=0;G.close(ac);ac=null},g=>{if(start)start+=g;update()})
let fields=Array.from({length:6},(_,i)=>{
let b=document.createElement('input')
b.dir='auto';b.placeholder='nota '+(i+1);b.setAttribute('aria-label',b.placeholder)
$('details').append(b);return b
})
function valid(a){
let [x,d,y,p,l,z,n,r]=a,ok=(s,k=60)=>typeof s=='string'&&G.letters(s).length<=k
return Array.isArray(a)&&a.length==8&&ok(x,30)&&x.trim()&&ok(y,24)&&ok(z)&&ok(d,10)&&iso(Date.parse(d)/864e5)==d&&Array.isArray(l)&&l.length<=min(6,n-1)&&l.every(s=>ok(s)&&s.trim())&&[p,n,r].every(Number.isInteger)&&p>=0&&p<5&&n>0&&n<=60&&r>=0&&r<1e8
}
v=['la abuela',iso(day()+9),'el abuelo',0,['te guardé el asiento de la ventana.'],'la abuela ya está en el aeropuerto. ponte los zapatos.',10,31]
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read()
if(!valid(a)||(base+G.write(a)).length>=1500)throw 0
v=a
}catch{bad="falta parte del enlace. igual hay regalo."}
key='sleeps'+G.write(v).split('').reduce((a,b)=>Math.imul(a^b.charCodeAt(0),16777619),1)
size()
setInterval(()=>{if(day()+left!=Date.parse(v[1])/864e5)update()},1000)
setInterval(update,60000)
document.fonts.load('500 24px Jost').then(paint,paint)
let seed=floor(Math.random()*1e8)
function fresh(){
file=null;I.textContent='';B.hidden=true;V.textContent='en video'
}
$('#make').onclick=()=>{
if(!date.value){date.value=iso(day()+9);fresh()}
function room(){
let n=max(0,min(6,date.valueAsNumber/864e5-day()-1))||0
$('summary').textContent=n?'esconde hasta '+n+' · 60 letras cada una':'solo el eslabón dorado'
fields.forEach((b,i)=>b.hidden=i>=n&&!b.value)
}
date.oninput=room;room()
D.showModal()
}
G.fit(D)
$('#back').onclick=()=>D.close()
D.onclose=update
D.oncancel=e=>{if(busy)e.preventDefault()}
F.oninput=e=>{
fresh()
let b=e.target
if(!e.isComposing&&b!=date&&b!=paper&&b!=B){
let n=b==what?30:b==who?24:60,l=G.letters(b.value)
if(l.length>n){b.value=l.slice(0,n).join('');I.textContent='guardé los primeros '+n+' letras'}
}
}
function draft(){
if(!F.reportValidity())return
I.textContent=''
let n=date.valueAsNumber/864e5-day(),a=fields.map(b=>b.value.trim()).filter(Boolean)
let d=[what.value.trim(),date.value,who.value.trim(),paper.selectedIndex,a,end.value.trim(),n,seed]
if(a.length>=n)I.textContent=n==1?'esta vez solo hay un eslabón, el dorado. pasa tu nota al campo de arriba.':'caben '+(n-1)+' antes del eslabón dorado.'
else if(!valid(d))I.textContent='un nombre para el gran día y de 1 a 60 noches, por favor.'
else if((base+G.write(d)).length>=1500)I.textContent='un poco más corto para que quepa en el enlace, por favor.'
else return d
}
F.onsubmit=e=>{
e.preventDefault()
let d=draft()
if(d)G.send(base+G.write(d),{info:I,box:B})
}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
V.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
clip=draft()
if(!clip)return
if(!movie){clip=null;I.textContent='prueba con el enlace.';return}
B.hidden=true;busy=F.inert=true;V.textContent='0%'
try{
let m=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>V.textContent=Math.round(p*100)+'%'})
file=new File([m.blob],'sleeps.mp4',{type:'video/mp4'});V.textContent='enviar el video'
}catch{V.textContent='reintentar';I.textContent='el enlace sigue funcionando.'}
finally{busy=F.inert=false;clip=null}
}
})()
