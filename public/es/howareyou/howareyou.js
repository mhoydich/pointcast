/* How are you, answered on an instrument panel: six dials out of twenty-four, from patience and social battery to laundry, hope and room for pie. One person sets theirs and sends it. The other throws the switch, watches the needles come up, sets their own, and the two panels go side by side with a green lamp wherever they agree. Which six somebody picked stays on their phone. If a line says somebody may not be safe, it shows who to call: pointcast.xyz/howareyou/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,C=$('canvas'),D=$('dialog'),A=$('#go'),P=$('#power'),Y=$('#say'),U=$('section'),Q=$('#choose'),B=$('footer'),[N,W,link]=B.querySelectorAll('input'),V=$('#film'),info=$('#status'),calm=matchMedia('(prefers-reduced-motion:reduce)'),
{min,max,abs,sin,cos,round,floor,exp,PI}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
list=s=>s.split('|'),
names=list("paciencia|batería social|café|canciones que no me saco de la cabeza|sueño|ganas de compañía|esperanza|sopa|ropa por lavar|rodillas|el clima aquí dentro|qué tan cerca estoy de la siesta|cosas que dije que haría|pestañas abiertas|necesito que me lleven|calcetines limpios|espacio para un poco de tarta|plantas que aún me hablan|ganas de hablar|libros a medias|platos sin lavar|tiempo para un paseo|cuánto te extraño|dónde están mis llaves"),
choices={5:list('hoy no|tal vez|sí'),10:list('niebla|lluvia|despejado'),14:list('no|tal vez|sí'),18:list('luego|tal vez|ahora'),21:list('no|tal vez|sí'),23:list('perdidas|cerca|aquí')},
limit=k=>choices[k]?2:[3,12,13,15,17,19,20].includes(k)?99:10,
value=(k,n)=>choices[k]?.[n]??(n+(limit(k)==10?' / 10':'')),
ids=[0,1,2,3,4,5],six=(x,f)=>Array.isArray(x)&&x.length==6&&x.every((n,i)=>Number.isInteger(n)&&n>=0&&f(n,i)),
valid=x=>six(x,n=>n<24)&&new Set(x).size==6,
url=a=>location.origin+'/es/howareyou/you/#'+G.write(a),
ok=s=>typeof s=='string'&&G.letters(s).length<=60
let keys=ids.slice(),first,second,bad='',mode=2,begin=0,drag,touched=new Set,file,busy,movie,ac,frame,timer
try{let k=JSON.parse(localStorage.getItem('mySix'));if(valid(k))keys=k}catch{}
if(location.hash||location.pathname.includes('/you/'))try{
let a=G.read()
if(!Array.isArray(a)||![2,3].includes(a.length)||!valid(a[0])||!a.slice(1).every(p=>Array.isArray(p)&&p.length==3&&ok(p[0])&&G.letters(p[0]).length<=20&&ok(p[1])&&six(p[2],(n,i)=>n<=limit(a[0][i])))||url(a).length>=700)throw 0
;[keys,first,second]=a;mode=0
}catch{keys=ids.slice();bad="falta parte del enlace. igual hay regalo."}
let mine=['','',keys.map((k,i)=>first?0:min(limit(k),[4,6,7,2,5,1][i]))]
if(bad)mine=['jo','mejor que el martes.',mine[2]]
const data=()=>first?second||mode>1?[keys,first,second||mine]:[keys,first]:[keys,mine],
low=p=>p[2].every(x=>!x),say=(k,n)=>String(value(k,n)).replace(' / ',' de '),words=p=>[p[0],...keys.map((k,i)=>names[k]+': '+say(k,p[2][i])),p[1]].filter(Boolean).join('\n')
let c,iv='#fff0c7',ink='#091820',amber='#ffb844',gold='#db9c52',plate=document.createElement('canvas')
plate.width=960;plate.height=1200;c=plate.getContext('2d');c.scale(2.4,2.4)
function at(x,y,r=0,s=1){c.save();c.translate(x,y);c.rotate(r);c.scale(s,s)}
function pop(){c.restore()}
function box(f,x,y,w,h,r=0){c.fillStyle=f;c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);c.fill()}
function dot(f,x,y,r,h=r){c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,0,0,7);c.fill()}
function grad(y,h,...f){
let g=c.createLinearGradient(0,y,0,y+h)
f.forEach((x,i)=>g.addColorStop(i/(f.length-1),x));return g
}
function text(s,x,y,n=15,w=160,f=iv){
c.textAlign='center';c.direction=G.way(String(s));c.font='600 '+n+'px Jost,system-ui';c.fillStyle=f;c.fillText(s,x,y,w)
}
function screw(x,y){
at(x,y,cos(x*y)*2)
dot(ink,0,1,6);dot('#bab191',0,0,5);box(ink,-4,-1,8,2);pop()
}
let steel=grad(0,500,'#acc0a7','#315250','#101f25')
box(steel,1,1,398,498,24)
box(grad(0,500,'#386366','#1d4247','#1c343c'),6,6,388,486,20)
for(let i=0;i<14000;i++)box(i%3?'#fff3bc1c':'#10141e38',12+i*71.43%376,11+i*7.11%476,1+i%3,.84)
for(let i=0;i<220;i++)box('#dfbf8677',327+39*sin(i)*cos(i*16),44+29*cos(i*7),i%4,1)
for(let x of [17,383])for(let y of [18,480])screw(x,y)
box(ink,37,21,220,47,5)
box(grad(20,45,'#fff0af','#d19752','#f3c37b','#96703e'),37,19,220,46,5)
for(let x of [49,245])screw(x,42)
for(let i of ids){
let x=108+184*(i%2),y=134+136*floor(i/2)
box('#81aa933b',x-87,y-55,174,130,15)
box('#112c32',x-87,y-57,174,130,15)
}
function bulb(x,y,on,f=amber){
dot('#698279',x,y+1,8);dot(ink,x,y,8)
if(on){c.shadowColor=f;c.shadowBlur=16}
dot(on?f:'#27383a',x,y,6)
c.shadowBlur=0;dot(on?iv:'#556667',x-2,y-2,2)
}
function panel([name,,v],t){
c.drawImage(plate,0,0,400,500)
let on=E((t-.4)*4)
text(name||(first&&v==mine[2]?'¿y tú?':'¿cómo estás?'),147,49,23,174,ink)
bulb(282,42,on>.5)
at(332,42)
dot(ink,0,2,27);dot(grad(-25,50,iv,'#6d6657','#b3a988'),0,0,24)
dot(ink,0,0,19)
box('#928367',-6,-15*on,12,18,4)
dot(grad(-25,50,'#ffb272','#d7572d','#792218'),0,15-30*on,14,11)
dot('#ffd798',-3,11-30*on,7,2)
pop()
for(let i of ids){
let k=keys[i],n=v[i],m=limit(k),d=max(0,t-.72-i*.37),
u=1-exp(-4*d)*(cos(10*d)+.4*sin(10*d)),q=n*u/m,
j=round((i==1?K(d*1.5)*n:K(q)*m)),f=d?iv:'#888974',a=PI*(q-.5)*1.35
at(108+184*(i%2),134+136*floor(i/2))
if(i==0||i>=4){
dot(ink,0,2,54)
dot(grad(-51,102,iv,'#5e635d',gold,'#3c3838'),0,0,51)
dot(ink,0,0,47)
dot(i?grad(-44,88,'#31585e',ink):grad(-44,88,f,'#a8906a'),0,0,43)
}
if(!i){
for(let j=-10;j<=10;j++){
at(0,0,j*.211);box(ink,-.8,-41,1.7,j%2?4:8);pop()
}
text('0',-27,23,11,18,ink);text(m,27,23,11,18,ink)
at(0,0,a+(d&&!calm.matches?.016*sin(t*8):0))
box('#af3925',-1.7,-38,3.4,50,2);pop()
dot(ink,0,0,7);dot(gold,0,0,4)
}
if(i==1){
box(ink,-76,-36,152,72,10)
for(let j=0;j<10;j++)bulb(j%5*28-56,j<5?14:-14,j<round(10*K(d*1.5)*n/m))
}
if(i==2){
box(ink,-23,-49,46,98,12)
box(grad(-44,88,'#516462','#112329'),-17,-44,34,88,9)
let h=81*K(q)
box('#de7331',-16,41-h,32,h,4)
dot('#ffc961',0,41-h,16,4)
box('#fff9',-12,-39,4,76,2)
for(let i=-5;i<=5;i++)box(f,23,i*8,i%5?7:14,1)
for(let y of [-49,42])box(gold,-23,y,46,8,3)
}
if(i==3){
box(grad(-36,72,gold,ink,gold),-64,-36,128,72,6)
box(ink,-60,-32,120,64,5)
at(0,0);c.beginPath();c.rect(-59,-29,118,58);c.clip()
for(let i of [0,1]){
let x=i?27:-27,r=drag?.roll??min(m,n*E(d/1.05)),p=i?r:floor(r/10)+K(r%10-9)
box('#1f282b',x-25,-30,50,60)
for(let j of [0,1])text((floor(p)+j)%10,x,19+59*(j-p%1),54,43,f)
}
box(grad(-30,60,'#000b','#fff1','#0000','#000b'),-59,-30,118,60)
pop()
}
if(i==4){
at(0,0,(q-.5)*1.32)
dot('#56959c',0,0,43)
c.beginPath();c.arc(0,0,43,0,PI);c.fillStyle='#ae6340';c.fill()
box(iv,-43,-1,86,2)
for(let y of [-20,-10,10,20])box(iv,-10,y,20,1)
pop()
box(ink,-39,17,78,15,7)
dot(f,50*K(q)-25,24,6)
for(let x of [-34,10])box(amber,x,-2,24,4)
}
if(i==5){
let l=choices[k]||['0',String(round(m/2)),String(m)]
for(let j=-1;j<=1;j++){
let a=(j+1-2*q)*1.37
text(l[j+1],29*sin(a),4-29*cos(a),12,32,f)
}
dot(gold,0,0,7)
c.fillStyle=amber;c.fill(new Path2D('M-6 -50H6L0 -36Z'))
}
text(names[k],-22,65,15,121)
text(d?value(k,i==3?round(n*E(d/1.05)):j):'–',62,65,14,43,amber)
pop()
}
}
function scene(ctx,w,h,t,data,slide=0,p=-1,film=false){
let [,a,b]=data,z=min(w/400,h/(film?620:500)),k=E(p),s=1-.54*k
c=ctx;c.save();box('#131f29',0,0,w,h)
c.translate(w/2-200*z,h/2-(film?305:250)*z);c.scale(z,z)
at(-slide*419,0,0,s);panel(a,t);pop()
if(slide||p>=0){
at(slide?419*(1-slide):400-184*k,0,0,s);panel(b,film?p+1:20);pop()
}
if(k>.8){
c.globalAlpha=E((k-.8)*5)
box('#1a343b',3,245,394,250,18)
for(let i of ids){
let x=a[2][i],y=b[2][i],j=keys[i],h=280+i*37
bulb(200,28+i*35,x==y&&p>1+.14*i,'#73fbb3')
text(value(j,x),52,h,18,82)
if(x==y&&p>1+.14*i)for(let a of [91,309])dot('#73fbb3',a,h-5,3)
text(names[j],200,h,16,192)
text(value(j,y),348,h,18,82)
}
}
if(film){
let y=528
for(let [i,[,m]] of data.slice(1).entries()){
c.globalAlpha=E(t-(i?7:3))
for(let s of G.fold(m,30,2)){text(s,200,y,19,380);y+=24}
}
}
c.restore()
}
let tape
function sound(rate=24000,pair=data().length==3){
let b=new AudioBuffer({sampleRate:rate,length:rate*12}),x=b.getChannelData(0),seed=71
for(let i=0;i<x.length;i++){
let t=i/rate,h=t-.42,d=t-6.55
let r=(seed=seed*16807%2147483647)/1073741824-1
if(h>=0)x[i]=.28*r*exp(-59*h)+.047*(sin(692*h)+.44*sin(1382*h))*E(6*h)*E(4-h)
if(pair&&d>=0)x[i]+=.08*r*E(d*8)*E((.54-d)*5)
}
function strike(t,f,j){
for(let i=0;i<rate*1.4;i++){
let u=i/rate,p=2*PI*f*u
x[round(t*rate)+i]+=.16*K(400*u)*exp(-(j?4:13)*u)*(sin(p)+.43*sin(p*2.02)+.32*sin(p*.5))
}
}
ids.forEach(i=>{
strike(.72+.37*i,[420,770,530,255,638,886][i])
if(pair&&data()[1][2][i]==data()[2][2][i])strike(6.5+.14*i,980+55*i,1)
})
return b
}
function quiet(){G.close(ac);ac=null}
function play(compare=false){
try{
ac??=new AudioContext()
ac.onstatechange=()=>{if(ac?.state=='interrupted')quiet()}
ac.resume().catch(()=>{})
let s=ac.createBufferSource()
s.buffer=compare?sound(24000,true):tape??=sound(24000,false)
s.connect(ac.destination);s.start(0,compare?5.5:0,compare?4:5)
}catch{}
}
setTimeout(()=>tape??=sound(24000,false),40)
window.HOWAREYOU={seconds:12,sound,draw:(c,t,w,h)=>scene(c,w,h,t,data(),0,data().length==3?t-5.5:-1,true)}
function fresh(){
file=null;info.textContent='';link.hidden=true;V.textContent='en video'
}
function update(){
let edit=mode==2,off=!mode,pair=mode==3
U.hidden=!edit
Q.hidden=!!first
B.hidden=!!second||mode<2
$('#read').hidden=off
P.hidden=!off
A.hidden=!!second&&!off||!first||mode==1
A.textContent=off?'mueve la palanca':pair?'cambiar los míos':'lado a lado'
let s=off?(first[0]||'alguien')+' · ¿cómo estás?':mode==1?first[1]:pair?[first,second||mine].map(p=>p[1]&&p[0]+'  '+p[1]).filter(Boolean).join('\n'):first?[first[1],'¿y tú? toca cada uno.'].filter(Boolean).join('\n'):'toca los instrumentos para ajustarlos'
if(mode>=2){
if(!second&&low(mine)&&(!first||touched.size||pair))s+="\ntambién se vale dejar alguna abajo."
if(first&&low(second||first))s+='\npodrías llamar.'
}
if(Y.textContent!=(bad||s))Y.textContent=bad||s
let me=!!window.CARE?.(mine[1])?.lang&&mode>1,you=!!mode&&[first,second].some(p=>p&&window.CARE?.(p[1])?.lang),e=$('#care'),k=you?'tú':me?'me':''
e.hidden=!k;V.hidden=me||you
if(k&&e.dataset.k!=k){
let [a,b,l]=[['988','tel:988'],['988','sms:988'],['findahelpline.com','https://findahelpline.com']].map(([s,h])=>Object.assign(document.createElement('a'),{textContent:s,href:h}))
e.replaceChildren(you?'llámale ahora y pregúntale sin rodeos qué tan mal se siente. en ee. uu. tanto tú como esa persona pueden llamar al ':'qué bueno que se lo estás contando a alguien. envíalo. y en ee. uu. puedes llamar al ',a,' o escribe al ',b,' a cualquier hora. en otros países, ',l,' tiene un número cerca de ti.')
}
e.dataset.k=k
}
function both(){
info.textContent="";mode=3;begin=now();play(true);update();paint()
}
function paint(part){
cancelAnimationFrame(frame);clearTimeout(timer)
if(document.hidden||busy||G.reading())return
let u=now()-begin,b=calm.matches,t=mode?20+now():0,slide=0,p=-1
if(mode==1){
if(u>=(b?2.7:6.5)){
if(second)return both()
mode=2;update()
}else{
t=b?20:u
slide=b||second?0:E(u-5.5)
}
}
if(mode==3)p=b?20:u
let g=C.getContext('2d')
g.save()
if(part===true&&mode==2){g.beginPath();g.rect(128,188,264,268);g.clip()}
scene(g,C.width,C.height,t,mode==2?[keys,mine]:slide?[keys,first,mine]:data(),slide,p)
g.restore()
if(mode==1&&b)timer=setTimeout(paint,2750-u*1000)
else if(mode==1||mode==3&&p<2)frame=requestAnimationFrame(paint)
else if(mode==2&&!b&&!drag)timer=setTimeout(()=>paint(true),125)
}
P.onclick=A.onclick=()=>{
if(drag||busy)return
if(!mode){begin=now();mode=1;play()}
else if(mode==2)return both()
else mode=2
update();paint()
}
$('#read').onclick=()=>{
let [,a,b]=data(),l=b&&mode==3?keys.filter((_,i)=>a[2][i]==b[2][i]).map(k=>names[k]):[]
G.bigger([words(a),b&&(second||touched.size||mode==3)&&words(b),l.length&&'yo también · '+l.join(', ')].filter(Boolean).join('\n\n'))
}
let knobs=ids.map(i=>{
let b=document.createElement('input')
b.type='range';b.min=0
U.append(b)
function set(n){
let k=keys[i]
b.value=mine[2][i]=round(limit(k)*K(n/limit(k)))
b.setAttribute('aria-valuetext',say(k,mine[2][i]))
fresh();update();paint()
}
function done(){
if(mode!=2||drag)return
let last=!touched.has(i)&&touched.size==5
touched.add(i);update()
if(first&&last&&document.activeElement!=b)both()
}
b.oninput=()=>set(+b.value)
let down
b.onchange=()=>{if(!down)done()}
b.onkeydown=e=>{down=/^(Arrow|Home|End|Page|Enter)/.test(e.key)}
b.onkeyup=()=>{if(down)done();down=false}
b.onblur=()=>down=false
function move(e){
let r=b.getBoundingClientRect(),x=K((e.clientX-r.left)/r.width),y=K((e.clientY-r.top)/r.height),m=+b.max
let d=(drag.y-e.clientY)*136/r.height
if(!i){
if(Math.hypot((x-.5)*184,58-y*136)<12)return
let a=Math.atan2((x-.5)*184,58-y*136)
set(m*(.5+a/(1.35*PI)))
}
else if(i==3)set(drag.roll=min(m,max(0,drag.n+d/(m>10?3:9))))
else if(i==2)set(m*K(1.13-y*1.6))
else if(i==1&&m<=10)set(x<.12?0:m*((y<.42?5:0)+1+round(K((x-.196)/.608)*4))/10)
else if(i==5&&m==2){
let a=Math.atan2((x-.5)*184,58-y*136)
set(abs(x-.5)<.06&&abs(y-.43)<.09?(drag.n+1)%3:drag.n+round(a/1.37))
}
else set(m*K((x-.22)/.56))
}
b.onpointerdown=e=>{
if(drag||!e.isPrimary||e.button)return
e.preventDefault();b.setPointerCapture(e.pointerId)
drag={id:e.pointerId,n:+b.value,y:e.clientY}
move(e)
}
b.onpointermove=e=>{if(e.pointerId==drag?.id)move(e)}
b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{
if(e.pointerId!=drag?.id)return
if(e.type=='pointerup'){
move(e)
if(i==3&&abs(e.clientY-drag.y)<3)set(drag.n+((e.clientX-b.getBoundingClientRect().left)<b.clientWidth*.43?-1:1))
drag=null;done()
}else{let n=drag.n;drag=null;set(n)}
paint()
}
b.onclick=e=>{if(!e.detail&&!drag&&mode==2){set((+b.value+1)%(+b.max+1));done()}}
return b
})
function sync(){
keys.forEach((k,i)=>{
let b=knobs[i]
b.max=limit(k);b.value=mine[2][i]
b.setAttribute('aria-label',names[k])
b.setAttribute('aria-valuetext',say(k,+b.value))
})
fresh();update();paint()
}
let selects=ids.map(i=>{
let s=document.createElement('select')
s.setAttribute('aria-label',list('aguja|luces|tubo|contador|nivel|rueda')[i])
names.forEach(x=>s.add(new Option(x)))
s.onchange=()=>{
let k=s.selectedIndex,j=keys.indexOf(k)
let n=j<0?round(limit(k)*.5):mine[2][j]
if(j>=0){selects[j].selectedIndex=keys[j]=keys[i];mine[2][j]=mine[2][i]}
keys[i]=k;mine[2][i]=n
try{localStorage.setItem('mySix',JSON.stringify(keys))}catch{}
sync()
}
D.append(s);return s
})
let close=document.createElement('button')
close.textContent='listo';close.onclick=()=>D.close();D.append(close)
Q.onclick=()=>{keys.forEach((k,i)=>selects[i].selectedIndex=k);D.showModal()}
G.fit(D)
document.addEventListener('close',paint,true)
N.value=mine[0];W.value=mine[1]
N.oninput=W.oninput=()=>{
bad='';mine[0]=N.value.trim();mine[1]=W.value.trim();fresh();update();paint()
}
function check(){
if(drag||busy)return
if(first&&!touched.size&&mode==2){
info.textContent='toca un instrumento o elige «lado a lado» para dejar los seis en cero.'
return
}
let s=url(data())
if(!first&&url([keys,mine,['','',ids.map(()=>99)]]).length>=700){
info.textContent='un poco más corto para dejar espacio para la respuesta.'
return
}
if(G.letters(mine[0]).length>20||!ok(mine[1])||s.length>=700){
info.textContent='20 letras para tu nombre y 60 para la frase. prueba con un poco menos.'
return
}
return s
}
$('#send').onclick=()=>{
let s=check()
if(s)G.send(s,{info,box:link})
}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
V.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let b=document.createElement('a')
b.href=URL.createObjectURL(file);b.download=file.name;b.click()
setTimeout(()=>URL.revokeObjectURL(b.href),30000);return
}
if(!check())return
if(!movie)return info.textContent='prueba con el enlace'
fresh();busy=U.inert=B.inert=A.disabled=Q.disabled=true
quiet();V.textContent='0%'
try{
let r=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>HOWAREYOU.draw(c,t,1080,1350),onProgress:p=>V.textContent=round(p*100)+'%'})
file=new File([r.blob],'howareyou.mp4',{type:'video/mp4'});V.textContent='enviar el video'
}catch{fresh();info.textContent='el enlace sigue funcionando'}
finally{busy=U.inert=B.inert=A.disabled=Q.disabled=false;paint()}
}
G.nap(()=>{quiet();drag=null;clearTimeout(timer);cancelAnimationFrame(frame)},g=>{begin+=g;paint()})
window.onhashchange=()=>location.reload()
sync()
document.fonts.load('600 16px Jost').then(paint,paint)
})()
