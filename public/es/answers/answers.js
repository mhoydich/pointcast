/* Little answers. People answer each other all day with small moving pictures, and these are painted ones: on my way, good night, thank you, what. Tap one and the phone’s own share sheet opens with the file already in it, a gif, or a video for the apps that like those better, which that phone remembers. Up to twenty-four letters can go on one, and then the phone makes a new video itself. Nothing anybody writes is in a link or leaves the phone. /answers/#07 opens on the seventh: pointcast.xyz/answers/
 * By Astra (GPT-6.3), with paintings by Antigravity, December 26, 2026. Nothing anybody writes here leaves the phone. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),M=$('main'),V=$('label input'),Y=$('#say'),D=$('dialog'),C=$('canvas'),W=$('form input'),B=$('#make'),I=$('#info'),calm=matchMedia('(prefers-reduced-motion:reduce)'),
titles='ya voy|buenas noches|yo también|gracias|qué orgullo|¿¿qué??|¿un café?|voy tarde|sí|no|un abrazo|sigo riéndome|buenos días|te extraño|perdón|suerte|ya llegué|a dormir|feliz cumpleaños|te quiero|espérame|¿cenamos?|no puedo hablar|lo logramos|felicidades|nos vemos pronto|con calma|un segundo|yo igual|no me digas|feliz viernes|llámame|¿dónde andas?|salud|tengo hambre|qué bien|feliz año nuevo|cuéntamelo todo|ay, no|estoy afuera|me apunto|hoy no|que te mejores|guárdame un poco|se me olvidó|por fin|está bien.|adiós'.split('|'),
scenes='la luz de una bici en un camino mojado|una mano baja la luz de una lámpara|dos ventanas se encienden, una y luego la otra|una flor más en el frasco|una coronita para un cactus muy pequeño|un gato se asoma por la puerta|se acerca otra taza|salta el pan tostado y pasa un zapato brincando|se enciende la feria|una tortuga se mete en su caparazón|una manga abraza al otro abrigo|a la tetera le tiembla la tapa|el sol llega a una taza azul en la ventana|un perro con la barbilla en una pantufla levanta una oreja|una patita de gato empuja por la mesa una taza con una margarita|una catarina se posa en el trébol de cuatro hojas|dos botitas amarillas caen junto a las grandes|un búho en la ventana parpadea y ladea la cabeza|se apaga la velita de un pastelito y se vuelve a prender sola|una cucharita se da la vuelta en el cajón y se acomoda junto a la otra|cinco patitos cruzan el camino, y luego el sexto, corriendo|un perro mira su plato vacío, te mira y mira el plato|un erizo hecho bolita abre un ojo y lo cierra|un lanzaconfeti truena entre dos libros muy serios|un escarabajo bajo el reflector toca dos platillos diminutos|una patita limpia el vaho de la ventanilla de un tren y saluda|un caracol con un cojín a cuestas se detiene a medio camino, se sienta y vuelve a arrancar|una gallina perdida detrás de una torre de papeles levanta un ala|dos palomas en un cable se giran y se miran|la tacita de un pez dorado se va flotando del platito y se hunde entre las piedras|bajo una mesa se salen dos zapatos, y los calcetines no combinan|un teléfono antiguo da un brinco y se sonroja|dos suricatas con binoculares se asoman entre el pasto, cada una hacia un lado|dos tazas de café se inclinan y brindan|se abre el refri en la cocina a oscuras, y adentro hay un mapache con medio sándwich para ti|una morsa cierra los ojos y asiente, una sola vez|un cohetito se abre dentro de una bola de nieve, sobre una casa con una ventana encendida|un ratón arrastra una caja de cerillos, se sienta y apoya la barbilla en las patas|una paloma se quita el sombrero ante un helado caído|la cara de una jirafa baja por la ventana del segundo piso, y espera|cuatro pingüinos en un bote se hacen a un lado, y un quinto cae en el hueco|un cangrejo ermitaño corre una cortina de flores en su concha, y se apaga la lámpara|una patita sale de una colcha de retazos, encuentra la galleta y se vuelve a meter|una patita se asoma por la ventana y clava una banderita roja en la tarta|un elefante entra a la cocina, se detiene, mira el techo y sale de espaldas|un perro salchicha larguísimo pasa, y sigue pasando, y por fin la cola|una gata de espaldas, y la punta de la cola cae una vez|una manopla roja saluda desde un poste en la nieve'.split('|'),
video='mp4',root='/answers/',pool=new Map,queue=[],busy={gif:0,mp4:0},
format=()=>V.checked?video:'gif',free=u=>URL.revokeObjectURL(u),
make=(p,s)=>p.appendChild(document.createElement(s)),
label=(b,s)=>b.setAttribute('aria-label',b.title=s)
let choice,manual,timer,serial=0,result,job,source,words=''
try{V.checked=localStorage.answers=='mp4'}catch{}
function say(s){
clearTimeout(timer);Y.textContent=s
timer=setTimeout(()=>Y.textContent='',4000)
}
function pump(){
for(let f of ['gif',video])while(busy[f]<2){
let i=queue.findIndex(x=>x.f==f)
if(i<0)break
let x=queue.splice(i,1)[0]
busy[f]++;fetchFile(x)
}
}
async function fetchFile(x){
let {key,f,ctrl}=x,limit=setTimeout(()=>ctrl.abort(),30000),t=f==video?'video/mp4':'image/gif'
try{
let r=await fetch(root+key,{signal:ctrl.signal})
if(!r.ok)throw 0
let b=await r.blob()
let head=await (f==video?b.slice(4,8):b.slice(0,6)).text()
if(ctrl.signal.aborted||b.size<13||!(f==video?head=='ftyp':/^GIF8[79]a$/.test(head)))throw 0
x.file=new File([b],key,{type:t})
x.done(x.file)
}catch{
if(pool.get(key)==x)pool.delete(key)
x.done(null)
}finally{clearTimeout(limit);busy[f]--;pump()}
}
function get(a,f,first=false){
let key=a.id+'.'+f,x=pool.get(key)
if(!x){
x={key,f,a,ctrl:new AbortController}
x.ready=new Promise(r=>x.done=r)
pool.set(key,x);queue.push(x)
}
let i=queue.indexOf(x)
if(first&&i>0)queue.unshift(...queue.splice(i,1))
pump();return x.ready
}
function prune(){
for(let [k,x] of pool)if(!x.a.inView&&x.a!=choice&&x.a!=waiting){
pool.delete(k);x.ctrl.abort()
let i=queue.indexOf(x)
if(i>=0){queue.splice(i,1);x.done(null)}
}
}
function download(file,out){
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click()
setTimeout(()=>free(a.href),60000)
out('guardando en este dispositivo')
}
async function send(file,out){
let data={files:[file]}
try{
if(navigator.share&&navigator.canShare?.(data)){
await navigator.share(data)
return
}
}catch(e){
if(e.name=='AbortError')return
if(e.name=='InvalidStateError')return out('termina de compartir y vuelve a intentar')
if(e.name=='NotAllowedError'){
out('no se puede compartir. ')
let b=make(out==say?Y:I,'button')
b.textContent='guardar archivo'
b.onclick=()=>download(file,out)
if(out==say){clearTimeout(timer);let x=make(Y,'button');x.textContent='cerrar';x.onclick=()=>say('')}
return
}
}
download(file,out)
}
let waiting
function reset(){
serial++;waiting=null;say('')
for(let a of cards)a.el.className=''
}
function share(a){
reset();choice=a
let f=format(),x=pool.get(a.id+'.'+f),n=serial
if(x?.file)return send(x.file,say)
waiting=a;a.el.className='wait';say(a.name+' · preparando…')
get(a,f,true).then(file=>{
if(n!=serial)return
waiting=null;a.el.className=file?'wait ready':''
say(file?a.name+' · ya está. toca otra vez.':'no se pudo cargar. toca para reintentar.')
})
}
const cards=titles.map((name,i)=>{
let el=make(M,'article'),id=el.id=String(i+1).padStart(2,'0'),
b=make(el,'button'),pic=make(b,'em'),img=make(pic,'img'),v=make(pic,'video'),edit=make(el,'button'),play=make(el,'button'),
a={el,id,name,img,v,play}
img.alt='';img.loading='lazy';img.src=root+id+'.jpg'
v.muted=v.loop=v.playsInline=v.defaultMuted=v.hidden=true
v.setAttribute('aria-hidden','true')
make(b,'span').textContent=name
label(b,'enviar '+name+' · '+scenes[i])
label(edit,'añadir texto a '+name)
edit.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21l1-5L17 3q2-2 4 0t0 4L8 20ZM15 5l4 4M3 5h6M6 2v6"/></svg>'
b.onclick=()=>share(a)
edit.onclick=()=>open(a)
play.hidden=true
play.onclick=()=>{
a.blocked=!!a.live||a.blocked
manual=a.live?null:a;sync()
}
el.a=a;return a
})
{
let now=new Date,first=now.getMonth()==11?now.getDate()>25:now.getMonth()==0&&now.getDate()<12,
heads='sí, no, ¿¿qué??|en camino|hola, buenas noches|comida, y viernes|las de cariño'.split('|')
if(first)M.append(cards[36].el,cards[23].el)
'09 10 29 03 41 42 47 36 06 30 38 12|01 08 28 21 27 33 40 46 23 32|13 02 18 17 26 48|07 22 35 44 34 31|04 05 24 25 16 19 20 14 11 15 45 43 39 37'.split('|').forEach((s,i)=>{
make(M,'h2').textContent=heads[i]
for(let n of s.split(' '))if(!first||n!='37'&&n!='24')M.append(cards[n-1].el)
})
}
function stop(a){
a.live=false;a.load=null
let v=a.v
if(!a.url)return
v.hidden=true;v.pause();v.removeAttribute('src');v.load()
free(a.url);a.url=null
}
async function start(a){
if(a.live)return
a.live=true
let task=a.load=get(a,video)
let file=pool.get(a.id+'.mp4')?.file||await task
if(a.load!=task)return
let v=a.v
if(!file){a.live=false;if(manual==a)say('no se pudo cargar la animación. toca «empezar» para reintentar.');return control(a,true)}
if(!a.url){
v.poster=a.img.src
v.src=a.url=URL.createObjectURL(file)
}
v.hidden=false
let url=a.url
try{await v.play();if(a.url==url)a.seconds=v.duration*3}catch{
if(a.url!=url||!a.live)return
a.blocked=true;stop(a);control(a,true)
}
}
function control(a,show){
a.play.hidden=!show
a.play.classList.toggle('pause',a.live)
label(a.play,(a.live?'pausar ':'empezar ')+a.name)
}
function sync(){
let pause=D.open||document.hidden,quiet=calm.matches||navigator.connection?.saveData,
limit=(navigator.hardwareConcurrency||4)<=4?4:matchMedia('(pointer:coarse)').matches?8:12
if(pause||!manual?.inView)manual=null
let list=cards.filter(a=>a.inView&&!pause).sort((a,b)=>b.ratio-a.ratio)
if(manual)list.unshift(...list.splice(list.indexOf(manual),1))
let gift=list.find(a=>'#'+a.id==location.hash&&a.ratio>.25)
let live=manual?[manual]:quiet?[]:(gift?[gift]:list).filter(a=>!a.blocked&&a.ratio>.25).slice(0,limit)
for(let a of cards)if(!live.includes(a)){
if(!pause&&a.inView&&a.url&&a.blocked){a.live=false;a.v.pause()}
else stop(a)
}
prune()
for(let a of list){
if(!navigator.connection?.saveData||a==choice)get(a,format())
if(live.includes(a))start(a)
control(a,true)
}
}
const io=new IntersectionObserver(entries=>{
for(let e of entries){
let a=e.target.closest('article').a
a.ratio=e.intersectionRatio;a.inView=a.ratio>0
}
sync()
},{rootMargin:'-44px 0px 0px',threshold:[0,.01,.26,.5,1]})
function jump(){
if(D.open)D.close()
reset()
let h=location.hash.slice(1),a=cards.find(a=>a.id==h)
$('#bad').textContent=h&&!a?"falta parte del enlace. igual hay regalo.":''
choice=a||cards[0]
if(a)choice.el.scrollIntoView({block:'center'})
else if(h)scrollTo(0,0)
manual=null
if(!document.hidden)get(choice,format(),true)
sync()
}
jump()
for(let a of cards)io.observe(a.img.parentNode)
window.onhashchange=jump
V.onchange=()=>{
try{localStorage.answers=format()}catch{}
reset();sync()
}
calm.onchange=()=>{manual=null;sync()}
G.nap(()=>{manual=null;cards.forEach(stop)},sync)
function paint(c,w,h,image,text){
c.save()
c.fillStyle='#203834';c.fillRect(0,0,w,h)
let s=Math.min(w,h)
c.translate(w/2,h/2);c.scale(s/720,s/720)
if(image?.videoWidth||image?.naturalWidth)c.drawImage(image,-360,-360,720,720)
if(text){
let g=c.createLinearGradient(0,130,0,360)
g.addColorStop(0,'#140d1800');g.addColorStop(1,'#140d18ad')
c.fillStyle=g;c.fillRect(-360,130,720,230)
c.textAlign='center';c.direction=G.way(text)
c.fillStyle='#fff8e2';c.shadowColor='#100819';c.shadowBlur=9;c.shadowOffsetY=3
let l=G.letters(text),lines=[text]
c.font='600 52px Jost,system-ui'
if(l.length>1&&c.measureText(text).width>638){
let j=1,best=Infinity
for(let i=1;i<l.length;i++){
let score=Math.abs(i-l.length/2)+(l[i]==' '?0:5)
if(score<best){best=score;j=i}
}
lines=[l.slice(0,j).join(''),l.slice(j).join('')]
}
lines.forEach((s,i)=>c.fillText(s.trim(),0,303-(lines.length-1-i)*62,636))
}
c.restore()
}
function until(v,event,act){
return new Promise((resolve,reject)=>{
let end=e=>{
clearTimeout(t);v.onerror=v['on'+event]=null
if(e?.type==event)resolve()
else reject(Error('video no disponible'))
},t=setTimeout(end,10000)
v.onerror=v['on'+event]=end
act()
})
}
function duration(){
return choice.seconds||choice.v.duration*3||9
}
async function draw(c,t,w,h){
let a=choice,v=source
if(!v){
if(!a.img.naturalWidth)await a.img.decode().catch(()=>{})
paint(c,w,h,a.img,'')
if(t==null)return
let file=await get(a,video,true)
if(!file)return
v=document.createElement('video')
try{
await load(v,file)
a.seconds=3*v.duration
await frame(c,t,w,h,v,'')
}finally{free(v.src)}
}else await frame(c,t,w,h,v,words)
}
async function load(v,file){
v.muted=v.playsInline=true;v.preload='auto'
await until(v,'loadeddata',()=>v.src=URL.createObjectURL(file))
if(!Number.isFinite(v.duration)||!v.duration)throw 0
}
async function frame(c,t,w,h,v,line){
let d=t%v.duration
if(v.readyState<2||Math.abs(v.currentTime-d)>.0001)
await until(v,'seeked',()=>v.currentTime=d)
paint(c,w,h,v,line)
}
window.ANSWERS={get seconds(){return duration()},draw,sound:rate=>new AudioBuffer({sampleRate:rate,length:Math.round(rate*duration()),numberOfChannels:1})}
const info=s=>I.textContent=s
function preview(){
let n=G.letters(W.value.trim()).length
result=null;words=W.value.trim()
$('small').textContent=n+' / 24'
B.textContent='crear video';B.disabled=!words||n>24
info(n>24?'hasta 24 letras':'')
paint(C.getContext('2d'),720,720,choice.img,G.letters(words).slice(0,24).join(''))
}
$('#link').onclick=()=>G.send(location.origin+'/es/answers/'+'#'+choice.id,{info:I,box:$('#copy')})
function open(a){
reset();choice=a;$('#copy').hidden=true
$('#title').textContent=a.name
W.value=a.draft||'';if(job){job.abort();job=source=null}
W.disabled=$('#link').disabled=false
D.showModal();sync();preview();W.focus()
get(a,video,true)
a.img.decode().then(()=>{if(D.open&&!job&&a==choice&&!result)paint(C.getContext('2d'),720,720,a.img,G.letters(words).slice(0,24).join(''))}).catch(()=>{})
}
W.oninput=()=>{$('#copy').hidden=true;choice.draft=W.value;preview()}
G.fit(D)
$('#back').onclick=()=>D.close()
D.onclose=()=>{
if(!D.open){job?.abort();result=null;words='';sync()}
}
$('form').onsubmit=async e=>{
e.preventDefault()
if(job||B.disabled)return
if(result)return send(result,info)
let a=choice,v=document.createElement('video')
job=new AbortController
let signal=job.signal,line=words
B.disabled=W.disabled=$('#link').disabled=true
B.textContent='preparando…';info('');$('#copy').hidden=true
try{
let opt={width:720,height:720,fps:24,bitrate:3500000},
[m,file]=await Promise.all([import('/weightless/movie.js'),get(a,video,true)])
if(signal.aborted)return
if(!file)throw 0
let support=await m.canFilm(opt)
if(signal.aborted)return
if(!support.ok)return info('este navegador solo permite enviar la animación sin texto.')
await load(v,file)
if(signal.aborted)return
source=v;a.seconds=v.duration*3
let r=await m.film({...opt,signal,seconds:duration(),draw:(c,t)=>{if(signal.aborted)throw 0;return frame(c,t,720,720,v,line)},onProgress:p=>{if(!signal.aborted)B.textContent=Math.round(p*100)+'%'}})
if(signal.aborted)return
result=new File([r.blob],a.id+'.mp4',{type:'video/mp4'})
info('tu video ya está listo')
}catch{if(!signal.aborted)info('no se pudo crear. prueba otra vez.')}
finally{
if(v.src)free(v.src)
if(job?.signal==signal){
source=job=null;W.disabled=$('#link').disabled=false;B.disabled=false
B.textContent=result?'enviar':'crear video'
}
}
}
})()
