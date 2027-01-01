/* A calendar for 2027 made for one person: twelve paintings, their name on the front, up to twenty-four days written in, and a note behind December. It turns like a paper one, a tap on a marked day reads it out in big letters, and it prints at home, either a page a month or the whole year on one sheet. A month can be kept as a picture for a lock screen, and the days can go in a phone’s own calendar as a file that’s made on the phone. The name, the days and the note are in the link and nowhere else: pointcast.xyz/calendar/
 * By Astra (GPT-6.3), December 26, 2026. The twelve paintings are by Antigravity. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,C=$('canvas'),D=$('dialog'),Q=$('nav select'),H=$('aside'),B=$('#keep'),U=$('#week'),R=$('#print'),O=$('footer'),J=$('#days'),Y=$('#say'),I=$('#status'),F=$('#film'),L=G.letters,
{sin,cos,min,max,floor,PI}=Math,K=x=>min(1,max(0,x)),pad=x=>('0'+x).slice(-2),
add=(p,t,s='')=>{let b=document.createElement(t);b.textContent=s;p.append(b);return b},
opts=(p,a)=>a.forEach(x=>p.add(new Option(x))),
months='portada enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre nota'.split(' '),
icons='pastel flor corazón estrella sol'.split(' '),len=m=>new Date(2027,m,0).getDate(),pale=m=>[3,5,6].includes(m),
iv='#fff0cc',ink='#152d39',red='#b64028',wall=m=>pale(m)?'#ceded2':ink,
path=(m,big)=>'/calendar/'+(big?'':'s/')+pad(m)+'.jpg',
today=new Date,calm=matchMedia('(prefers-reduced-motion:reduce)')
let mon=!/-(US|CA|PH|JP|IN|BR|MX|TW|IL|KR)\b/i.test(navigator.language)
try{let l=new Intl.Locale(navigator.language);mon=(l.weekInfo||l.getWeekInfo()).firstDay==1}catch{}
const pick=add(D,'select'),phone=/^es/.test(navigator.language)?navigator.language:'es',cache=new Map
pick.setAttribute('aria-label','idioma');D.children[0].after(pick)
for(let pair of 'en English|es español|fr français|pt português|de Deutsch|it italiano|pl polski|ru русский|fil tagalog|ar-SY العربية|he עברית|hi हिन्दी|th ไทย|bn বাংলা|ko 한국어|zh 中文|ja 日本語'.split('|')){
let [k,s]=pair.split(' '),yes=k.split('-')[0]==phone.split('-')[0].replace(/^tl$/,'fil')
let opt=new Option(s,yes&&k!='en'&&phone.includes('-')?phone:k,false,yes)
opt.lang=k;opt.dir='auto';pick.add(opt)
}
function cal(k='en'){
if(cache.has(k))return cache.get(k)
let en=k=='en',rtl=/^(ar|he)\b/.test(k),fmt=o=>new Intl.DateTimeFormat(k,{calendar:'gregory',...o}).format,
num=new Intl.NumberFormat(k,{useGrouping:false}).format,
day=(i,w='narrow')=>fmt({weekday:w})(new Date(2027,0,3+i)),
names=months.map((s,i)=>en||!i||i==13?s:fmt({month:'long'})(new Date(2027,i-1,1))),
r=k.match(/-([A-Z]{2})\b/)?.[1]||k,start=/^(ar|SY|EG|IQ|JO|BH|DZ|KW|LY|OM|QA|SD)$/.test(r)?6:/^(he|hi|th|bn|ko|ja|pt|fil|tl|SA|US|IL|IN|TH|BD|KR|JP|BR|PH|MX|CA|TW|HK|CO|PE|AR|CL|VE|PR|DO)$/.test(r)?0:1
try{let l=new Intl.Locale(k);start=(l.getWeekInfo?.()||l.weekInfo).firstDay%7}catch{}
let days=Array.from({length:7},(_,i)=>day(i)),a={k,rtl,day,num,names,start:en?+mon:start,year:num(2027),sp:s=>en?'2027'.split('').join(s):num(2027),full:fmt({month:'long',day:'numeric'}),date:fmt({month:'numeric',day:'numeric'}),
col:i=>rtl?6-i%7:i%7,week:i=>days[(i+a.start)%7],offset:m=>(new Date(2027,m-1,1).getDay()+7-a.start)%7}
cache.set(k,a);return a
}
let M
let v=['jo',[[1,7,'cuando nos conocimos',2],[3,20,'abrir las ventanas',1],[6,1,"volvemos a nadar",4],[10,9,'sam. trae cerillos',0],[12,31,'mi cocina. a las ocho.',3]],"anoté unas cuantas cosas. dejé casi todo en blanco. esos son los días que me gustaría pasar contigo."],
bad='',clip,file,movie,ac,hand,anim,pic,pg=0
function check(a){
let ok=(s,n)=>typeof s=='string'&&L(s).length<=n
if(!Array.isArray(a)||!(a.length==3||a.length==4&&typeof a[3]=='string'&&/^(es|fr|pt|de|it|pl|ru|fil|tl|ar|he|hi|th|bn|ko|zh|ja)\b/.test(a[3])&&Intl.getCanonicalLocales(a[3]).length)||!ok(a[0],24)||!a[0].trim()||!ok(a[2],160))throw 'un nombre de hasta 24 letras y una nota de hasta 160.'
let r=a[1],seen=new Set
if(!Array.isArray(r)||r.length>24)throw 0
for(let p of r){
let [m,d,s,i]=p
if(!Array.isArray(p)||p.length!=4||![m,d,i].every(Number.isInteger)||m<1||m>12||d<1||d>len(m)||!icons[i]||!ok(s,22)||!s.trim())throw 'una línea de hasta 22 letras por día.'
if(seen.has(m*100+d))throw cal(a[3]).date(new Date(2027,m-1,d))+' aparece dos veces.'
seen.add(m*100+d)
}
if(G.write(a).length>1900)throw 'un poco más corto para que quepa en el enlace, por favor.'
return a
}
if(location.hash||location.pathname.includes('/you'))try{if(location.hash.length>1901)throw 0;v=check(G.read())}catch{bad="falta parte del enlace. igual hay regalo."}
if(!bad&&!location.hash&&pick.value!='en')v.push(pick.value)
let imgs=[],loads=[],fonts=document.fonts.load('300 48px Jost').catch(()=>{})
function load(m,big=false){
if(!big&&loads[m])return loads[m]
let a=new Image
a.src=path(m,big)
let p=a.decode().then(()=>a,()=>null)
return big?p:loads[m]=p.then(a=>{if(!a)loads[m]=null;return imgs[m]=a})
}
let all=()=>Promise.all([fonts,...months.slice(1,13).map((_,i)=>load(i+1))])
function sheet(c,n,a,lock=false){
let {names:months,week,col,offset,num,sp}=cal(a[3]),m=n||1,tall=/^(ar|hi|th|bn)/.test(a[3]),h=lock?783:640,f=pale(m)?ink:iv,
box=(s,...p)=>{c.fillStyle=s;c.fillRect(...p)},
txt=(s,x,y,z,w,k=ink,b=400)=>{
s=String(s);c.textAlign='center';c.direction=G.way(s);c.fillStyle=k;c.font=b+' '+z+'px Jost,system-ui';c.fillText(s,x,y,w)
}
box('#fff8e7',0,0,360,h)
if(n==13){
txt('✧',180,121,34,100,red)
let l=G.fold(a[2]||a[0],26)
l.forEach((s,i)=>txt(s,180,310+(a[3]?33:28)*(i-l.length/2),21,304))
txt(sp(' '),180,535,14,200,red);return
}
let y=lock?h:n?380:640,img=imgs[m],w=max(360,y*.8)
c.save();box(wall(m),0,0,360,y);c.beginPath();c.rect(0,0,360,y);c.clip()
if(img)c.drawImage(img,(360-w)/2,y-w*1.25,w,w*1.25)
if(lock){
let l=c.createLinearGradient(0,330,0,490)
l.addColorStop(0,'#09152700');l.addColorStop(1,'#091527e5')
box(l,0,330,360,460)
}
if(f==iv){c.shadowColor='#ffb457b0';c.shadowBlur=11}
txt(n?months[n]:a[0],180,lock?248:n?87:143,tall&&n?47:58,320,f,300)
txt(sp('   '),180,lock?tall?286:271:n?tall?124:112:183,n?14:21,245,f)
c.restore()
if(!n)return
let k=lock?iv:ink,t=lock?24:0
for(let i=0;i<7;i++)txt(week(i),30+col(i)*50,404+t,13,35,k)
for(let d=1;d<=len(m);d++){
let j=d-1+offset(m),x=30+col(j)*50,y=432+floor(j/7)*36+t,p=a[1].find(r=>r[0]==m&&r[1]==d)
if(!(j%7)||d==1)box(lock?'#fff4':'#15334025',12,y-20,336,.6)
txt(num(d),x-(p?6:0),y+5,18,25,p?lock?'#ffda83':red:k,p?700:400)
if(p){
c.save();c.translate(x+12,y-6);c.lineJoin='round'
c.strokeStyle=lock?'#ffda83':red;c.lineWidth=1.6
c.stroke(new Path2D('M'+['-7 6H7V-2H-7ZM-7 1H7M0 -2V-6M0 -8V-10','0 0Q-12 -1 -4 -5Q-4 -13 1 -8Q10 -10 6 -4Q10 3 0 0V8L-5 4','0 7C-16 -5 -4 -11 0 -5C5 -11 14 -4 0 7Z','0 -8L2 -2H8L3 2L5 8L0 4L-5 8L-3 2L-8 -2H-2Z','4 0A4 4 0 1 1 4 -.1M6 0H9M-6 0H-9M0 6V9M0 -6V-9M4 4L6 6M-4 -4L-6 -6M4 -4L6 -6M-4 4L-6 6'][p[3]]))
c.restore()
}
}
}
let paper=C.cloneNode()
function view(c,w,h,n,p=0,a=v){
let z=min(w/360,h/640)
c.save();c.fillStyle=ink;c.fillRect(0,0,w,h);c.translate(w/2-180*z,h/2-320*z);c.scale(z,z)
sheet(c,p?n+1:n,a)
if(p){
let g=paper.getContext('2d')
g.setTransform(3,0,0,3,0,0);sheet(g,n,a)
let y=0
for(let i=0;i<640;i+=8){
let r=p*(1.52+.75*i/640),u=y+8*cos(r),x=4*sin(r)*p
if(u>y)c.drawImage(paper,0,i*3,1080,24,x,y,360-2*x,u-y+.6)
else{c.fillStyle='#fff2d1';c.fillRect(x,u,360-2*x,y-u+1)}
c.fillStyle='rgba(23,15,28,'+.32*sin(r)**6+')';c.fillRect(x,min(y,u),360-2*x,Math.abs(y-u)+.5)
y=u
}
}
for(let i=12;i<360;i+=16){
c.fillStyle='#101621';c.fillRect(i-3,8,7,5)
c.fillStyle='#a59c89';c.fillRect(i-2,0,4,11)
c.fillStyle='white';c.fillRect(i-1,0,1,10)
}
c.restore()
}
function sound(rate,one=false){
let b=new AudioBuffer({length:rate*(one?.5:13),sampleRate:rate}),x=b.getChannelData(0),s=89,u=0
for(let j=0;j<(one?1:12);j++)for(let i=0;i<rate*.5;i++){
let t=i/rate,r=(s=s*16807%2147483647)/1073741824-1
u+=.17*(r-u)
x[i+Math.round((one?0:j+.5)*rate)]=(.75*u+.085*r)*sin(2*PI*t)**2*(.7+.3*sin(45*t+j))+.14*sin(710*t)*max(0,1-22*Math.abs(t-.41))
}
return b
}
window.CALENDAR={seconds:13,sound,draw(c,t,w,h){
let i=min(12,floor(t))
view(c,w,h,i,i==12?0:K(2*(t-i)-1),clip||v)
}}
const main=$('main'),marks=$('section'),paint=(p=pg)=>view(C.getContext('2d'),1080,1920,floor(p),p%1)
opts(Q,months)
let skip,[prev,next]=document.querySelectorAll('nav button')
function refresh(n=pg){
M=cal(v[3])
let {names:months,offset,year,col,k,rtl}=M
O.lang=C.lang=marks.lang=Q.lang=k
O.dir=Q.dir=rtl?'rtl':'ltr'
$('header').childNodes[1].data=year
Q.length=0;opts(Q,months)
pg=n;Q.selectedIndex=n;pic=null;B.textContent='guardar este mes'
B.hidden=!n||n==13;J.hidden=!v[1].length;prev.disabled=!n;next.disabled=n==13
U.textContent=(M.k=='en'?M.start?'lunes al inicio':'domingo al inicio':M.day(M.start,'long'))+' ⇄'
marks.replaceChildren()
let s=n==13?(v[2]||v[0]):n?months[n]+' '+year:year+' · '+v[0]
C.setAttribute('aria-label',s)
for(let [m,d,l] of v[1])if(m==n){
let j=d-1+offset(m),b=add(marks,'button'),t=(k=='en'?months[n]+' '+d:M.full(new Date(2027,m-1,d)))+' · '+l
b.setAttribute('aria-label',t)
b.style.left=(30+col(j)*50)/3.6+'%'
b.style.top=(432+36*floor(j/7))/6.4+'%'
b.onclick=e=>{if(!anim&&(!e.detail||!skip))G.bigger(t)}
}
Y.textContent=bad||(!n?'levanta la hoja':'')
if(marks.childElementCount)add(Y,'button','leer días marcados').onclick=()=>G.bigger([...marks.children].map(b=>b.getAttribute('aria-label')).join('\n'))
paint()
}
function turn(n,p=pg){
if(anim||n<0||n>13){Q.selectedIndex=pg;paint();return}
if(n!=pg)try{
ac??=new AudioContext();ac.resume().catch(()=>{})
let s=ac.createBufferSource()
s.buffer=sound(24000,true);s.connect(ac.destination);s.start()
}catch{}
let t=performance.now()
function go(){
let u=calm.matches||Math.abs(n-p)>1?1:K((performance.now()-t)/470)
if(u==1){anim=0;refresh(n)}
else{paint(p+(n-p)*u*u*(3-2*u));anim=requestAnimationFrame(go)}
}
go()
}
prev.onclick=()=>turn(pg-1)
next.onclick=()=>turn(pg+1)
Q.onchange=()=>turn(Q.selectedIndex)
onkeydown=e=>{
if(!document.body.inert&&!G.reading()&&e.target!=Q){
if(/^Arrow(Right|Left)$/.test(e.key))(e.key=='ArrowRight'?next:prev).click()
}
}
main.onpointerdown=e=>{
if(!e.isPrimary||anim||e.button)return
skip=false;hand=e;e.target.setPointerCapture(e.pointerId)
}
main.onpointermove=e=>{
if(hand?.pointerId==e.pointerId&&!calm.matches)paint(max(0,min(13,pg+(hand.clientY-e.clientY)/main.clientHeight)))
}
main.onpointerup=main.onpointercancel=main.onlostpointercapture=e=>{
if(hand?.pointerId!=e.pointerId)return
let y=hand.clientY-e.clientY
hand=null
if(e.type!='pointerup')return paint()
skip=Math.abs(y)>20
if(skip)return turn(pg+Math.sign(y),calm.matches?pg:max(0,min(13,pg+y/main.clientHeight)))
paint()
if(e.target==C)pg==13?G.bigger(v[2]||v[0]):next.click()
}
function reset(){
O.replaceChildren();R.hidden=true;H.textContent=''
refresh()
}
U.onclick=()=>{M.start=M.start==1?0:M.start?1:/^ar/.test(M.k)?6:1;fresh();reset()}
refresh()
Promise.all([fonts,load(pg||1)]).then(()=>paint())
all().then(()=>paint())
async function save(f){
try{if(navigator.canShare?.({files:[f]}))return await navigator.share({files:[f]})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(f);a.download=f.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
B.onclick=async()=>{
if(pic)return save(pic)
let m=pg,k=M.start,u=v
await Promise.all([fonts,load(m)])
if(!imgs[m])return B.textContent='falta un cuadro · reintentar'
let a=document.createElement('canvas')
a.width=1206;a.height=2622
let c=a.getContext('2d')
c.scale(3.35,2622/783);sheet(c,m,v,true)
a.toBlob(b=>{if(b&&pg==m&&M.start==k&&u==v){
pic=new File([b],M.names[m]+'.png',{type:b.type});B.textContent='guardar imagen'
}})
}
J.onclick=()=>{
let s=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//pointcast//2027//EN']
for(let [m,d,l] of v[1]){
let t='2027'+pad(m)+pad(d)
s.push('BEGIN:VEVENT','UID:'+t+'-'+G.write([v[0],l])+'@pointcast.xyz','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','DTSTART;VALUE=DATE:'+t,'SUMMARY;LANGUAGE='+M.k+':'+l.replace(/([\\,;])/g,'\\$1').replace(/[\r\n]+/g,'\\n'),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION;LANGUAGE='+M.k+':'+M.date(new Date(2027,m-1,d)),'TRIGGER:PT9H','END:VALARM','END:VEVENT')
}
s.push('END:VCALENDAR')
let r=''
for(let l of s){
let n=0
for(let x of l){
if(n>70){r+='\r\n ';n=1}
r+=x;n+=new TextEncoder().encode(x).length
}
r+='\r\n'
}
save(new File([r],'2027.ics',{type:'text/calendar'}))
}
window.onbeforeprint=()=>{if(!O.childElementCount)print(true,true)}
async function print(one,auto=false){
if(!auto){reset();document.body.inert=true}
try{
let {names:months,week,num,offset,year,date,sp}=M,page=()=>add(O,'article'),a=page(),p=one?add(a,'section'):a
function title(b,s){add(b,'h2',s)}
if(one){title(a,v[0]+' · '+year);a.prepend(a.lastChild)}
for(let i=one?1:0;i<=12;i++){
let m=i||1,s=months[i]
if(!one){
H.textContent='cargando '+s+' · '+(i+1)+' de 13';H.scrollIntoView({block:'nearest'})
if(i)a=page()
let f=add(a,'figure'),b=await load(m,true)||await load(m)
if(!b)throw 0
f.append(i?b:b.cloneNode())
let h=add(f,'div',(i?s:v[0])+(i?'':'\n'+sp(' ')))
h.dir='auto';h.style.color=b&&!pale(m)?iv:ink
if(!i&&L(v[0]).length>12)h.style.fontSize='23pt'
if(!i)continue
p=a
}
let g=one?add(p,'div'):p
title(g,s+(one?'':' · '+year))
let t=add(g,'address')
for(let i=0;i<7;i++)add(t,'b',week(i))
for(let d=1;d<=len(m);d++){
let b=add(t,'div'),r=v[1].find(x=>x[0]==m&&x[1]==d)
if(d==1)b.style.gridColumn=offset(m)+1
add(b,r?'strong':'span',num(d)+(one&&r?'•':''))
if(!one&&r)add(b,'small',r[2]).dir='auto'
}
}
if(one){
let g=add(a,'section')
for(let [m,d,s] of v[1]){let b=add(g,'small');add(b,'span',date(new Date(2027,m-1,d)));add(b,'span',s).dir='auto'}
}else if(v[2])a=page()
if(v[2])add(a,'p',v[2]).dir='auto'
if(auto)return
await Promise.all([fonts,...Array.from(O.querySelectorAll('img'),b=>b.decode())])
H.textContent=one?'una hoja · vertical':'imprime las páginas 1–13 por una sola cara.'+(v[2]?' para la página 14, dale la vuelta a diciembre.':'')
R.hidden=false;R.scrollIntoView({block:'nearest'})
}catch{O.replaceChildren();H.textContent='no se cargó un cuadro. vuelve a intentarlo o elige una sola hoja.'}
finally{document.body.inert=false}
}
$('#all').onclick=()=>print(false)
$('#one').onclick=()=>print(true)
R.onclick=()=>window.print()
let Z=$('#dates'),X=$('#add'),T=$('dialog input'),W=$('textarea'),box=$('input[readonly]')
function fresh(){
file=null;I.textContent='';box.hidden=true;F.textContent='en video'
X.hidden=Z.children.length>=24
}
D.oninput=fresh
X.onclick=()=>{
let g=add(Z,'div'),sel=s=>{
let b=add(g,'select');b.setAttribute('aria-label',s);return b
},m=sel('mes'),d=sel('día'),i=sel('dibujo'),b=add(g,'button','×'),l=add(g,'input')
opts(m,cal(pick.value).names.slice(1,13));opts(i,icons)
m.selectedIndex=pg%13?pg-1:0
m.onchange=()=>{
m.lang=d.lang=pick.value
m.dir=d.dir=cal(pick.value).rtl?'rtl':'ltr'
let old=d.value
d.replaceChildren()
for(let j=1;j<=len(m.selectedIndex+1);j++)d.add(new Option(cal(pick.value).num(j),j))
if(old)d.value=min(+old,d.length)
}
m.onchange()
b.setAttribute('aria-label','quitar día');b.onclick=()=>{g.remove();fresh()}
l.placeholder='qué pasa · 22 letras';l.setAttribute('aria-label',l.placeholder);l.dir='auto';fresh();m.focus()
}
pick.onchange=()=>{
for(let g of Z.children){
let m=g.firstChild,i=m.selectedIndex
m.length=0;opts(m,cal(pick.value).names.slice(1,13));m.selectedIndex=i;m.onchange()
}
fresh()
}
function draft(){
try{return check([T.value.trim(),Array.from(Z.children,g=>{
let [m,d,i,b,l]=g.children
return [m.selectedIndex+1,+d.value,l.value.trim(),i.selectedIndex]
}).sort((a,b)=>a[0]-b[0]||a[1]-b[1]),W.value.trim().replace(/\s+/g,' '),...pick.value=='en'?[]:[pick.value]])}catch(e){I.textContent=e}
}
G.fit(D)
$('#make').onclick=()=>D.showModal()
$('#back').onclick=()=>D.close()
$('#look').onclick=()=>{
let a=draft()
if(a){
let b=$('#return')
if(b.hidden){
let old=v,n=pg,s=bad
b.onclick=()=>{v=old;pg=n;bad=s;b.hidden=true;reset()}
}
b.hidden=false;v=a;bad='';pg=0;D.close();reset()
}
}
$('#send').onclick=()=>{
let a=draft()
if(a)G.send(location.origin+'/es/calendar/you/#'+G.write(a),{info:I,box})
}
let opt={width:1080,height:1920,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
D.oncancel=e=>{if(clip)e.preventDefault()}
F.onclick=async()=>{
if(file)return save(file)
if(!movie)return I.textContent='prueba con el enlace.'
clip=draft()
if(!clip)return
D.inert=true;F.textContent='cargando'
try{
await all()
if(months.slice(1,13).some((_,i)=>!imgs[i+1]))return fresh(),I.textContent='falta un cuadro. prueba otra vez.'
let r=await movie({...opt,seconds:13,sound:sound(48000),draw:(c,t)=>CALENDAR.draw(c,t,1080,1920),onProgress:p=>F.textContent=Math.round(100*p)+'%'})
file=new File([r.blob],'calendar.mp4',{type:'video/mp4'});F.textContent='enviar el video'
}catch{fresh();I.textContent='prueba con el enlace.'}
finally{D.inert=false;clip=null}
}
G.nap(()=>{G.close(ac);ac=hand=null},()=>paint())
onhashchange=()=>location.reload()
})()
