/* One line with [name] in it, up to fifty names, and an envelope for each of them. Nothing is sent from here: every envelope opens the phone’s own share sheet: pointcast.xyz/everybody/
 * By Astra (GPT-6.3), December 26, 2026. The names and the lines stay in this browser, and "forget the list" clears them. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const SAY={copied:'copiado',shared:'compartido',skipped:'saltado'},$=s=>document.querySelector(s),G=GIFT,key='everybody.1',
share=()=>navigator.share&&matchMedia('(any-pointer:coarse)').matches,gift=$('#gift'),line=$('#line'),names=$('#names'),from=$('#from'),who=$('#who'),peek=$('#peek'),stack=$('#stack'),jump=$('#jump'),env=$('#env'),info=$('#status'),box=$('#link'),copy=$('#copy'),D=$('dialog'),one=$('#one'),privacy=$('#privacy'),
paths='notyet clink goodmorning dial flowers noodles snowglobe ovation fortune'.split(' '),
titles='carta de medianoche|un brindis|buenos días|una canción en la radio|flores|sopa de letras|bola de nieve|una ovación|galleta de la fortuna'.split('|'),
ideas=`feliz año nuevo, [name].
[name], fuiste lo mejor de mi año.
¿la misma mesa el año que viene, [name]?
cuando allá sea medianoche, seguiré en pie.
[name] y otro año bailando en la cocina.
el primer café del año lo pago yo.
[name], qué suerte que nos tocó vivir al lado.
un poco de nieve para ti, [name].
te guardé la primera canción del año.
esta noche te cuento dos veces.
ya nació el bebé. nadie ha dormido.
[name], tienes que conocer a una personita.
al bebé le gusta la misma música que a ti, [name].
nos mudamos. sigues teniendo llave.
[name], ven a ver qué hicimos con el cuarto de visitas.
encontramos la tetera. ven a casa.
gracias por estar en nuestra boda, [name].
todavía hablamos de cómo bailaste.
[name], llegaron las fotos. sales en mi favorita.
sin ti no lo habríamos logrado.`.split('\n')
titles.forEach(s=>gift.add(new Option(s)))
let d={g:0,t:ideas[0],s:'',n:'',r:[],i:0,open:false},at=0,k=0,busy=false,manual=false,ac,thud
try{
let v=JSON.parse(localStorage.getItem(key))
if(v&&Number.isInteger(v.i)&&v.i>=0&&v.i<=v.r.length&&v.r.every(r=>typeof r.n=='string')&&paths[v.g]&&Array.isArray(v.r)&&v.r.length<=50&&[v.t,v.s,v.n].every(s=>typeof s=='string'))d=v
}catch{}
function save(){
try{
if(d.n||d.t!=ideas[0]||d.s||d.g||d.r.length)localStorage.setItem(key,JSON.stringify(d));else localStorage.removeItem(key)
if(!privacy.textContent.includes('se queda'))privacy.textContent='tu lista se queda en este dispositivo.'
}catch{privacy.textContent='aquí no se puede guardar. deja abierta esta pestaña.'}
}
const split=()=>names.value.split(/[,\n،，]+/).map(s=>s.trim()).filter(Boolean),
row=()=>d.r[d.i],letters=G.letters,cut=(s,n)=>letters(s).slice(0,n).join(''),
replace=n=>d.t.replaceAll('[name]',()=>n)
function make(n,custom){
let g=d.g,s=[0,2,3,7].includes(g)?d.s.trim():'',v=custom??replace(n),v0=v.trim(),
m=[240,77,40,60,80,60,40,60,90][g],T=cut(v0,m),
N=cut(n,[24,,0,20,24,18,0,20,40][g]),S=cut(s,[24,,20,20,,,,20][g]),
h=23
for(let c of n.normalize())h=(h*31+c.codePointAt(0))%2147483647
let y=d.year||new Date().getFullYear()+1,z=h>>5,
value=[
[N,T,S,y+'-01-01T00:00',h%6,z%6],
['to '+T,N,h%6],
[T,S,h%5,[35,24,0],btoa('')],
[N,S,T,h%8,880+z%201],
[Date.now(),h%9999999,'6832450',h%3,z%3,T,N,0],
[T,N,h%6],
[0,1,8,0,0,0,T],
[T,N,S,h%4],
[T,N]
][g],bits=JSON.stringify(value).length>4096?'':G.write(value),txt=(g==1?'to ':'')+T,
err=custom!=null&&T!=v0?'acorta su frase a '+m+' letras':!T?'escribe una frase':!bits||bits.length>4096?'demasiado para un solo enlace':g==1&&(N.length>28||txt.length>80)?N.length>28?'nombre demasiado largo para un brindis':'acorta el brindis':'',
warn=err||[T!=v0?'frase recortada a '+m:'',N&&N!=n?'nombre abreviado':'',S!=s?'firma abreviada':''].filter(Boolean).join(' · ')
return {txt,warn,err,url:location.origin+'/es/'+paths[g]+'/you/#'+bits}
}
function plan(){
let a=split(),n=a[at%=a.length||1]||'jo'
who.textContent=n+(a.length>1?'  ›':'');who.disabled=a.length<2
$('#when').textContent=d.g?'':'se abre a medianoche en su horario · 1 de enero de '+(d.year||new Date().getFullYear()+1)
let v=make(n)
if($('#sample').textContent!=v.txt)$('#sample').textContent=v.txt
if(v.err)peek.removeAttribute('href')
else peek.href=v.url
let img=$('img'),src='/hi/pic/'+paths[d.g]+'.jpg'
if(img.getAttribute('src')!=src){img.hidden=false;img.onerror=()=>img.hidden=true;img.src=src}
from.hidden=![0,2,3,7].includes(d.g)
let first=v.warn&&a.length?n+' · '+v.warn:'',count=0
for(let x of a.slice(0,50)){
let w=make(x).warn
if(w){first||=x+' · '+w;count++}
}
$('#warn').textContent=a.length>50?'50 nombres como máximo':first+(count>1?' · revisa '+(count-1)+' más':'')
stack.textContent=a.length?'preparar '+a.length+(a.length==1?' sobre':' sobres'):'preparar los sobres'
stack.disabled=a.length>50
}
function input(){
if(d.n!=names.value)at=0
if(gift.selectedIndex==1&&line.value==ideas[0])line.value=ideas[4]
Object.assign(d,{g:gift.selectedIndex,t:line.value,n:names.value,s:from.value})
save();plan()
}
$('section').oninput=input
gift.onchange=input
who.onclick=()=>{at++;plan()}
$('#idea').onclick=()=>{line.value=ideas[++k%20];input()}
$('#chip').onclick=()=>{
line.focus();line.setRangeText('[name]',line.selectionStart,line.selectionEnd,'end');input()
}
function screen(){
$('section').hidden=d.open;$('article').hidden=!d.open
if(d.open)show()
else{
gift.selectedIndex=d.g;line.value=d.t;names.value=d.n;from.value=d.s
plan()
}
}
stack.onclick=()=>{
input()
let a=split(),seen=new Set(),twice=[]
if(!a.length)return names.focus()
if(!line.value.trim())return line.focus()
if(a.length>50)return
for(let n of a){
let s=n.normalize().toLowerCase()
if(seen.has(s))twice.push(n)
seen.add(s)
}
let changed=a.join('\n')!=d.r.map(r=>r.n).join('\n')
if(changed&&twice.length&&!confirm(twice.join(', ')+' · hay nombres repetidos. ¿conservamos todos los sobres?'))return
if(changed){
let old=d.r.slice()
for(let n of new Set(d.r.map(r=>r.n))){
let b=old.filter(r=>r.n==n),m=a.filter(x=>x==n).length
if(b.length==m||!b.some(r=>r.own!=null||r.done||r.draft!=null))continue
if(b.length==2&&m==1){
let keep=prompt('¿qué sobre de '+n+' conservamos? escribe el número del sobre.\n'+b.map(r=>tag(r)+' · '+(r.own??SAY[r.done]??'sin personalizar')).join('\n'))
let r=b.find(x=>d.r.indexOf(x)+1==Number(keep))
if(!r)return
old=old.filter(x=>x.n!=n||x==r)
}else if(!confirm('¿borrar las frases anteriores y el progreso de '+n+'?'))return
}
d.history=[]
d.r=a.map((n,i)=>{
let prev=old.filter(x=>x.n==n)
return prev.length==a.filter(x=>x==n).length?prev[a.slice(0,i).filter(x=>x==n).length]:{n}
})
d.i=d.r.findIndex(r=>!r.done)
if(d.i<0)d.i=0
}
let batch=JSON.stringify([d.g,d.t,d.s])
if(d.batch&&batch!=d.batch&&d.r.some(r=>r.done)&&confirm('¿empezar de nuevo con toda la lista? si cancelas, conservas lo que llevas.')){
for(let r of d.r)delete r.done
d.i=0;d.history=[];delete d.year
}
d.batch=batch
if(!d.g)d.year??=new Date().getFullYear()+1
d.open=true;save();screen();topOfPage()
}
function topOfPage(){
window.scrollTo(0,0)
if(d.open&&!$('#pile').hidden)env.focus({preventScroll:true})
}
function tag(r){
return (d.r.indexOf(r)+1)+' · '+r.n
}
function show(){
let r=row(),a=d.r,f=!r
$('#end').hidden=!f;$('#pile').hidden=f
box.hidden=copy.hidden=true;copied=manual=false;box.value=''
info.textContent='';env.className=''
jump.replaceChildren(new Option('toda la lista',''))
jump.options[0].disabled=true
a.forEach((x,i)=>jump.add(new Option(tag(x)+(x.own!=null?' · personal':'')+(x.done?' — '+SAY[x.done]:''),i)))
jump.selectedIndex=f?0:d.i+1
$('#prev').disabled=!d.i&&!d.history?.length
if(f){
let count=s=>a.filter(x=>x.done==s).length,n=count('shared'),c=count('copied'),k=count('skipped')
$('p').textContent=(k?'se acabó la pila. ':'ya están todos. ')+[n&&n+' compartidos',c&&c+' copiados',k&&k+' saltados'].filter(Boolean).join(' · ')
$('#again').hidden=!k
return
}
$('#tray').className=a.filter(x=>!x.done).length>1?'many':''
let v=make(r.n,r.own)
$('#stamp').textContent=titles[d.g]
$('#name').textContent=a.some(x=>x!=r&&x.n.normalize().toLowerCase()==r.n.normalize().toLowerCase())?tag(r):r.n
$('#note').textContent=v.txt
info.textContent=[SAY[r.done],v.warn].filter(Boolean).join(' · ')
env.disabled=!!v.err
$('#action').textContent=(share()?'compartir':'copiar enlace')+(r.done&&r.done!='skipped'?' otra vez':'')
$('#skip').hidden=false;$('#skip').textContent=r.done?'siguiente':'saltar'
$('#personal').textContent=r.own==null?'solo para este sobre':'editar su frase'
}
function remember(){
d.history=[...(d.history||[]),d.i].slice(-50)
}
function go(i,back=false){
if(!back&&i!=d.i)remember()
d.i=i;save();show();topOfPage()
if(!row())jump.focus({preventScroll:true})
}
function next(){
let a=d.r,n=a.length,i=d.i
for(let j=1;j<=n;j++)if(!a[(i+j)%n].done)return (i+j)%n
return n
}
jump.onchange=()=>{if(jump.value)go(+jump.value);else show()}
$('#prev').onclick=()=>go(d.history?.pop()??d.i-1,true)
$('#skip').onclick=()=>{row().done||='skipped';go(next())}
$('#again').onclick=()=>{
for(let r of d.r)if(r.done=='skipped')delete r.done
go(d.r.findIndex(r=>!r.done))
}
$('#edit').onclick=()=>{d.open=false;save();screen();window.scrollTo(0,0)}
$('#personal').onclick=()=>{
let r=row()
D.querySelector('label').textContent='solo para '+tag(r)
one.value=r.draft??r.own??replace(r.n)
D.showModal();one.focus();one.setSelectionRange(one.value.length,one.value.length);check()
}
function check(){
let v=make(row().n,one.value)
$('#check').textContent=v.warn
$('#keep').disabled=!!v.err
}
one.oninput=()=>{row().draft=one.value;check();save()}
function finish(){
delete row().draft;save();D.close();show()
}
$('#cancel').onclick=finish
D.oncancel=()=>{delete row().draft;save()}
$('#keep').onclick=()=>{if(row().own!==one.value)delete row().done
row().own=one.value;finish()}
$('#reset').onclick=()=>{if(row().own!=null)delete row().done
delete row().own;finish()}
G.fit(D)
let layout=new ResizeObserver(()=>{
let h=$('header'),p=$('#stamp')
h.style.position=h.offsetHeight>innerHeight/4?'static':'sticky'
env.style.paddingTop=p.offsetHeight>42?p.offsetHeight+40+'px':''
})
layout.observe($('header'));layout.observe($('#stamp'))
try{
thud=new AudioBuffer({length:9600,sampleRate:24000,numberOfChannels:1})
let y=thud.getChannelData(0),f=0
for(let i=0;i<y.length;i++){
let t=i/24000,h=Math.random()-.5,u=t-.075
f+=.26*(h-f)
y[i]=f*.25*Math.sin(7.85*t)**2
if(u>0)y[i]+=Math.min(1,u*600)*(.31*Math.sin(680*u+4*Math.sin(72*u))*Math.exp(-32*u)+f*Math.exp(-24*u)+h*.28*Math.exp(-110*Math.abs(u-.031)))
}
}catch{}
function ready(){
try{
ac??=new AudioContext()
ac.resume().catch(()=>{})
}catch{}
}
function lock(v){busy=$('article').inert=v}
function post(done){
row().done=done
remember();d.i=next();save()
lock(true)
$('strong').textContent=done
env.className='mark'
try{
let s=ac.createBufferSource()
s.buffer=thud;s.connect(ac.destination);s.start()
}catch{}
setTimeout(()=>{lock(false);go(d.i)},matchMedia('(prefers-reduced-motion:reduce)').matches?90:425)
}
let copied=false
async function send(force){
if(busy)return
if(!copied&&!manual&&!force&&row().own!=null&&!confirm(tag(row())+'\n'+make(row().n,row().own).txt+'\n\n¿solo para este sobre?'))return
ready()
if(copied||manual){
copied=false;return post('copied')
}
let url=make(row().n,row().own).url,native=!force&&share()
lock(true);box.hidden=copy.hidden=true;info.textContent=''
let stop=document.createElement('button')
stop.textContent='¿sigues aquí? volver'
let timer
try{
let op=native?navigator.share({url}):navigator.clipboard.writeText(url)
timer=setTimeout(()=>{$('article').after(stop);stop.scrollIntoView({block:'nearest'})},1500)
await Promise.race([op,
new Promise((_,fail)=>stop.onclick=fail)]).finally(()=>{clearTimeout(timer);stop.remove()})
if(native)return post('shared')
}catch{if(!native){box.value=url;box.hidden=false}}
lock(false)
if(native){
info.textContent='aquí sigue. '
copy.hidden=false;copy.focus()
}else if(!box.hidden){
manual=true;info.textContent='mantén pulsado para copiar'
$('#action').textContent='ya lo copié · siguiente'
box.focus();box.select();box.setSelectionRange(0,url.length)
}else{
row().done='copied';save();copied=true
info.textContent='enlace copiado'
$('#action').textContent='siguiente'
$('#skip').hidden=true
env.focus({preventScroll:true})
}
}
env.onclick=()=>send(false)
copy.onclick=()=>send(true)
document.onkeydown=e=>{if(e.repeat&&['Enter',' '].includes(e.key)&&e.target==env)e.preventDefault()}
$('#forget').onclick=()=>{
if(busy||!confirm('¿borrar los nombres, las frases y los sobres de este dispositivo?'))return
try{localStorage.removeItem(key)}catch{
alert('el almacenamiento está bloqueado. borra los datos del sitio para eliminar cualquier copia anterior.')
}
location.reload()
}
G.nap(()=>{G.close(ac);ac=null},()=>{})
window.addEventListener('storage',e=>{if((e.key==key||!e.key)&&!e.newValue)location.reload()})
save();screen()
if(d.open&&row()?.draft!=null)$('#personal').click()
})()
