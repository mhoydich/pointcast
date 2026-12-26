/* A recipe card that works in a kitchen: the amounts change with how many it’s for, what’s in the bowl gets crossed off, the steps are big enough to read from the stove and the timer rings. What has been crossed off is kept on that phone: pointcast.xyz/recipe/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,L=G.letters,F=$('form'),I=$('#status'),
[E,P,,N,A,D,B,H,M,S,C]=F.elements,O=$('output'),card=$('article'),list=$('section'),ol=$('ol'),can=$('canvas'),
split=s=>s.split('|'),rows=s=>s.split(/\n+/).map(x=>x.trim()).filter(Boolean),
food=[
['hot cakes del sábado','1½ tazas de harina|3 cucharaditas de polvo para hornear|¼ de cucharadita de sal|1 huevo|1¼ tazas de leche|2 cucharadas de aceite','mezcla los ingredientes secos.|bate el huevo con la leche y el aceite. vierte la mezcla sobre la harina y revuelve solo hasta que se integre todo.|calienta una sartén con un poco de aceite a fuego medio. echa la mezcla a cucharadas para formar hot cakes pequeños.|cuando revienten las burbujas y los bordes estén firmes, dales la vuelta. deja que se doren y se cuezan bien por dentro, sin que quede masa cruda.','rosa',4,'el primero es para quien cocina.',0,0],
['sopa de tomate','1 cucharada de aceite de oliva|1 cebolla pequeña en cubos|800 g de tomate triturado en lata|2 tazas de caldo de verduras|una pizca de sal','cocina la cebolla en el aceite a fuego medio durante 5 minutos, hasta que se ablande.|añade el tomate y el caldo. cuando hierva, baja el fuego y cocina 15 minutos más. revuelve de vez en cuando.|prueba y añade sal si hace falta.','sol',4,'pon la mitad de la sal. miente.',2,1],
['arroz blanco','1 taza de arroz blanco de grano largo|1½ tazas de agua|¼ de cucharadita de sal','enjuaga el arroz y escúrrelo bien.|pon todo a hervir en una olla pequeña de fondo grueso. tapa bien y baja el fuego al mínimo.|cocina 15 minutos sin levantar la tapa.|apaga el fuego. deja reposar 10 minutos sin destapar. separa los granos con un tenedor y sirve.','sam',3,'ya sé que quieres mirar.',1,2]
].map(([n,a,d,...r])=>[n,split(a).join('\n'),split(d).join('\n'),...r]),
cards=split('#fff0ce|#fce1d2|#e1eee0'),colors=split('#d9a22344|#7f361145|#ce4d2644|#0000'),
cl=x=>Math.max(0,Math.min(1,x))
for(let [b,a] of [[E,['empieza con…',...food.map(x=>x[0])]],[S,split('mantequilla|café|tomate|ninguna')],[C,split('crema|rosa|verde salvia')]])a.forEach(x=>b.add(new Option(x)))
for(let b of [A,D,N,B,M]){
b.dir='auto';b.setAttribute('aria-label',b.placeholder)
}
let v,count,key,ticks,side,step,ac,end,lock,movie,file,busy,draft
const fractions='¼½¾⅓⅔⅛⅜⅝⅞',parts=[.25,.5,.75,1/3,2/3,.125,.375,.625,.875],
num=/^(?:(\d+)[ -])?(\d+)\s*[\/⁄]\s*(\d+)|^(\d*)\s*([¼½¾⅓⅔⅛⅜⅝⅞])|^\d+(?:[.,]\d+)?/
const amount=a=>(a[3]?(+a[1]||0)+a[2]/a[3]:a[5]?+a[4]+parts[fractions.indexOf(a[5])]:+a[0].replace(',','.'))
function scale(s){
let a=s.match(num)
if(!a||count==v[4])return s
if(/^-(?:ounce|oz|pound|lb|gram|kg|g)s?\s+(?:can|tin|jar|bag|pack|box|bottle)/i.test(s.slice(a[0].length)))return scale('1 × '+s)
let x=amount(a)*count/v[4]
if(!isFinite(x))return s
let i=parts.findIndex(n=>Math.abs(x%1-n)<.0001),q=i<0?+x.toFixed(3):(Math.floor(x)||'')+fractions[i],r=s.slice(a[0].length)
if(/^\s*[-–]\s*\d/.test(r))return q+r.replace(/^(\s*[-–]\s*)(.*)/,(_,p,t)=>p+scale(t))
r=r.replace(/^(\s*)(cups?|eggs?|tablespoons?|teaspoons?|huevos?|tazas?|cucharaditas?|cucharadas?)\b/i,(_,p,u)=>p+u.replace(/s$/i,'')+(x>1?'s':''))
return q+r+(!Number.isInteger(x)&&/^\s*(eggs?|huevos?)\b/i.test(r)?' (más o menos)':'')
}
function sortOut(s){
let a=[],d=[],n='',state=0,h,
action=/^(mash|peel|grate|knead|spread|sprinkle|steam|scoop|dice|mince|crush|whip|dissolve|marinate|brush|spoon|turn|flip|reduce|return|taste|garnish|chill|refrigerate|freeze|rest|transfer|warm|sauté|saute|sear|grill|broil|poach|toss|layer|press|coat|divide|shape|arrange|pela|pelar|ralla|rallar|amasa|amasar|tritura|triturar|machaca|cuaja|cuajar|reserva|reservar|incorpora|incorporar|sofríe|dora|dorar|tapa|tapar|retira|retirar|espolvorea|sazona|sazonar|add|beat|bake|boil|blend|bring|combine|cook|cut|drain|fold|fry|heat|let|mix|melt|pour|place|preheat|put|rinse|roast|season|serve|slice|stir|whisk|wash|chop|toast|grease|cover|simmer|leave|remove|set|agrega|añad[aeir]+|agregar|bate|calienta|calentar|corta|cocina|cuece|deja|escurrir|fríe|hierve|hornea|lava|mezcl[ae]|mezclar|poner|pon|precalienta|remueve|servir|cocer|batir|hervir|sirve|vierte)\b/i
let text=s.replace(/\r/g,'').replace(/^(?!serv|para|raci|porc|yield|step|paso)([^:\n]+):\s*(?=\d)/i,'$1\n').replace(/([.!?])\s+(?=[A-ZÁÉÍÓÚ])/g,'$1\n').replace(/\b(ingredients?|ingredientes?|directions|method|instructions?|steps|preparation|preparaci[oó]n|elaboraci[oó]n|pasos|instrucciones|procedimiento|modo de preparaci[oó]n)[ \t]*(?::|$)/gim,(_,x)=>/^ing/i.test(x)?'\n%%1\n':'\n%%2\n')
.replace(/[•●▪·]|^[ \t]*[-–*][ \t]+/gm,'\n').replace(/(^|[.!?][ \t]+)(?:(?:step|paso)[ \t]*)?\d{1,2}[.):]\s+/gim,'$1\n@')
for(let line of rows(text)){
let x=line.replace(/^[-–—*#]+\s*/,'').trim()
if(!x)continue
if(/^%%[12]$/.test(x)){state=+x[2];continue}
let m=x.match(/^(?:serves|servings|yield|para|porciones|raciones)\s*:?\s*(\d+)/i)
if(m){h=+m[1];continue}
if(/^(prep time|cook time|total time|tiempo|https?:)/i.test(x))continue
let numbered=x[0]=='@'
x=x.replace(/^@/,'')
if(!n&&!state&&!a.length&&!numbered&&!num.test(x)){n=x;continue}
if(state==2||!state&&numbered&&!num.test(x)||a.length&&action.test(x)){
state=2;d.push(...x.replace(/([.!?;])\s+/g,'$1\n').split('\n'))
}else a.push(...x.split(/;\s*|,\s+(?=[\d¼½¾⅓⅔]|a pinch|una pizca|salt\b|sal\b)/i))
}
N.value=n;A.value=a.join('\n');D.value=d.join('\n')
B.value=M.value='';H.value=h||2
fresh();I.textContent='revisa las dos listas antes de enviar'
}
function show(){
let [n,a,d,b,h,m,s,c]=v
tin.hidden=true;$('main').hidden=false
card.style.setProperty('--card',cards[c])
card.style.setProperty('--spot','radial-gradient(ellipse 68px 58px at 88% 15%,'+colors[s]+' 57%,transparent 67%)')
$('h1').textContent=n;$('small').textContent=(b?'de la cocina de '+b+' · ':'')+'para '+count
$('aside').textContent=m
O.textContent='para '+count
try{localStorage.setItem(key+'.n',count)}catch{}
list.hidden=side;ol.hidden=!side
turn.textContent=side?'ingredientes':'dar la vuelta'
function el(tag,p,t=''){let x=document.createElement(tag);p.append(x);x.textContent=t;return x}
list.replaceChildren();ol.replaceChildren()
rows(a).forEach((s,i)=>{
let l=el('label',list),b=el('input',l)
b.type='checkbox';b.checked=!!ticks[i]
b.onchange=()=>{ticks[i]=+b.checked;try{localStorage.setItem(key,ticks.join(''))}catch{}}
el('span',l,scale(s))
})
rows(d).forEach(s=>el('li',ol,s))
}
function openCard(){
count=v[4];side=false;let k=37
for(let x of JSON.stringify(v))k=Math.imul(k,31)+x.charCodeAt()
key='recipe.'+k;ticks=rows(v[1]).map(()=>0)
try{let n=+localStorage.getItem(key+'.n');if(Number.isInteger(n)&&n>0&&n<100)count=n
let a=localStorage.getItem(key);if(a)ticks=ticks.map((_,i)=>+(a[i]=='1'))}catch{}
show()
}
turn.onclick=()=>{side=!side;show();if(!calm)card.animate({transform:['rotateY(87deg)','none']},300)}
less.onclick=()=>{if(count>1)count--;show()}
more.onclick=()=>{if(count<99)count++;show()}
paper.onclick=()=>window.print()
onbeforeprint=()=>{
document.body.className='hard';
for(let i=17;i>=12;i-=.5){
card.style.fontSize=i+'px';card.style.lineHeight=1.25
if(card.offsetHeight<=572)break
}
}
onafterprint=()=>{document.body.className='';card.style.fontSize=card.style.lineHeight=''}
async function wake(){
if(!room.open||document.hidden||lock)return
try{
let q=await navigator.wakeLock.request('screen')
if(room.open&&!lock){lock=q;q.onrelease=()=>{if(lock==q)lock=null}}
else q.release()
}catch{}
}
function read(){
let a=rows(v[2]),x=a[step]
if(!x)return room.close()
prev.disabled=!step
next.textContent=(step+1)+' / '+a.length+'\n\n'+x
room.scrollTop=0
if(!end){
let m=x.match(new RegExp('('+num.source.replaceAll('^','')+')\\s*(min(?:ute|uto)?s?|seconds?|segundos?|hours?|horas?|hrs?)\\b','i'))
timer.hidden=true
if(m){
timer.sec=amount(m[1].match(num))*({m:60,h:3600}[m[7][0].toLowerCase()]||1)
let tail=x.slice(m.index+m[0].length).match(/^\s*(?:(?:and|y)\s+)?(\d+)\s*(min(?:ute|uto)?s?|seconds?|segundos?)\b/i)
if(tail&&/^h/i.test(m[7])){
timer.sec+=+tail[1]*(/^m/i.test(tail[2])?60:1)
m[0]+=tail[0]
}
timer.hidden=!isFinite(timer.sec)||timer.sec<=0
timer.ariaLive='off';timer.textContent='temporizador · '+m[0]+' · deja la pantalla encendida'
}
}
}
cook.onclick=()=>{step=0;room.append(timer);read();room.showModal();wake()}
room.onclick=e=>{
if(e.target==prev)step--
else if(e.target==done)return room.close()
else if(e.target==next)step++
else return
read()
}
room.onclose=()=>{
lock?.release();lock=null;document.body.append(timer)
timer.hidden=!end
}
function ring(){
if(!ac)return
ac.resume().catch(()=>{})
for(let i=0;i<8;i++){
let o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.34
o.frequency.value=i%2?990:740
g.gain.setValueAtTime(.19,t);g.gain.exponentialRampToValueAtTime(.001,t+.32)
o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.34)
}
}
timer.onclick=()=>{
if(end){
G.close(ac);ac=end=null;timer.hidden=true;if(room.open)read()
return
}
try{ac=new AudioContext();ac.resume().catch(()=>{})}catch{}
end=Date.now()+1000*timer.sec;tick()
}
function tick(){
if(!end||end<0||document.hidden)return
let n=Math.ceil((end-Date.now())/1000)
if(n<=0){end=-1;timer.ariaLive='assertive';timer.textContent='¡tiempo! · parar';ring()}
else timer.textContent=Math.floor(n/60)+':'+String(n%60).padStart(2,'0')+' · parar'
}
setInterval(tick,300)
G.nap(()=>{},()=>{wake();tick();})
function valid(a){
return Array.isArray(a)&&a.length==8&&[0,1,2,3,5].every(i=>typeof a[i]=='string'&&(i>2||a[i].trim()))&&L(a[5]).length<=60&&a.join('').length<=1806&&[4,6,7].every((j,i)=>Number.isInteger(a[j])&&a[j]>=(i?0:1)&&a[j]<[100,4,3][i])
}
function fill(a){
;[N.value,A.value,D.value,B.value,H.value,M.value,S.selectedIndex,C.selectedIndex]=a
fresh()
}
function fresh(){file=null;I.textContent='';film.textContent='en video';$('#link').hidden=true}
F.oninput=fresh
P.onpaste=()=>setTimeout(()=>$('#sort').click())
E.onchange=()=>{P.value='';if(E.selectedIndex)fill(food[E.selectedIndex-1])}
$('#sort').onclick=()=>P.value.trim()&&sortOut(P.value)
make.onclick=()=>{desk.showModal();desk.scrollTop=0}
G.fit(desk)
back.onclick=()=>desk.close()
function get(){
if(!F.reportValidity())return
let a=[N.value,A.value,D.value,B.value,+H.value,M.value,S.selectedIndex,C.selectedIndex].map(x=>typeof x=='string'?x.trim():x)
if(valid(a)&&G.write(a).length<=4095)return a
I.textContent='revisa si falta algo. 60 letras para la nota, unas 1800 en total. prueba con un poco menos.'
}
look.onclick=()=>{let a=get();if(a){v=a;desk.close();bad.textContent='';openCard();make.textContent='editar o enviar';make.focus()}}
F.onsubmit=e=>{
e.preventDefault()
let a=get()
if(a)G.send(location.origin+'/es/recipe/you/#'+G.write(a),{info:I,box:$('#link')})
}
function draw(c,t,w,h){
let [n,a,d,b,r,m,s,k]=draft||v,z=Math.min(w/400,h/500),red='#b24530',ink='#26394c',p='#ffebbd',
box=(f,x,y,w,h,r=0)=>{
c.fillStyle=f;c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);c.fill()
},
text=(x,y,l,f=ink,font='Courier,monospace',w=280)=>{
c.font=l+'px '+font;c.direction=G.way(x);c.fillStyle=f;c.fillText(x,0,y,w)
},
at=(x,y,u=0)=>{c.save();c.translate(x,y);c.rotate(u)},
pop=()=>c.restore(),pi=Math.PI,e=x=>cl(x)**2*(3-2*cl(x)),up=e((t-2)/1.45),turn=e(t-6)
c.fillStyle='#233e41';c.fillRect(0,0,w,h)
at(w/2,h/2);c.scale(z,z);c.textAlign='center'
if(up<1){
at(0,up*410,-.035)
box('#142e31',-173,29,355,176,26)
box('#89aea0',-173,-156,346,352,18)
box(ink,-165,-146,330,264,14)
for(let i=4;i>=0;i--){
let f=e(t*2-i)
at(0,-99+(4-i)*19+f*124,.018*Math.sin(i))
c.scale(1,1-.75*f)
box('#98775c',-151,1,302,193,8)
box(i%2?p:'#f5dfbf',-151,-2,302,193,8)
let x=(i%3-1)*89
box([red,'#bd852e','#528777'][i%3],x-40,-23,80,34,5)
at(x,0);text(i==4?n:['cenas','tartas','domingos','salsas'][i],-2,14,p,'Georgia',74);pop()
pop()
}
box('#537974',-177,17,354,175,16)
box('#a8cabb',-177,6,354,175,16)
box(p,-177,19,354,4);box('#ecbf6a',-177,26,354,3)
box('#476f68',-100,59,200,82,9);box(p,-96,62,192,74,7)
text('R E C E T A S',105,21,red,'Georgia,serif')
for(let x of [-83,83])box('#ba913a',x-3,96,6,6,3)
pop()
}
if(t>2){
at(0,72*(1-up),-.056+.027*up)
c.scale((.8+.2*up)*Math.max(.004,Math.abs(Math.cos(pi*turn))),up)
box('#11232376',-167,-188,352,414,13)
box(cards[k],-175,-206,350,412,[6,5,25,6])
for(let y=-124;y<200;y+=21)box('#6591b351',-175,y,350,.9)
box('#c0625b99',-148,-206,1,412)
for(let i=0;i<44;i++)box(colors[s],91+37*Math.cos(i*3),-110+36*Math.sin(i*3),9+i%7,10,5)
text(n,-163,28,red,'Georgia,serif')
text((b?'de la cocina de '+b+' · ':'')+'para '+r,-139,14)
let y=turn<.5?a:d,l,size=21
do{
l=[]
c.font=--size+'px Courier,monospace'
for(let x of rows(y)){
let line=''
for(let u of x.split(/(\s+)/).flatMap(u=>c.measureText(u).width>289?L(u):u)){
if(c.measureText(line+u).width>290){l.push(line);line=''}
line+=u
}
l.push(line)
}
}while(l.length*size>214&&size>5)
l.forEach((x,i)=>text(x,-96+i*Math.min(21,231/l.length),Math.min(size,216/l.length)))
if(turn>.5){
c.globalAlpha=e(t-9)
at(0,157,-.056)
G.fold(m,32,2).forEach((x,j)=>text(x,j*21,'italic 18',red,'Georgia,serif'))
pop()
}
pop()
}
pop()
}
function sound(rate){
let b=new AudioBuffer({sampleRate:rate,length:rate*12,numberOfChannels:1}),x=b.getChannelData(0),r=7,l=0
for(let t of [.1,.6,1.1,1.6,2.15,3.31,6.26])
for(let i=0;i<rate*.45;i++){
let u=i/rate
l+=.27*((r=r*16807%2147483647)/1073741824-1-l)
x[Math.round(t*rate)+i]=Math.sin(7*u)*Math.exp(-7*u)*(.74*l+.09*Math.sin(1620*u))
}
for(let i=0;i<x.length;i++)x[i]=Math.tanh(x[i]*3)
return b
}
window.RECIPE={seconds:12,draw,sound}
let f=0,y
function paint(){
draw(can.getContext('2d'),f*.5,864,1080)
$('#tin span').textContent='toca hasta llegar a '+v[0]+' · '+(f+1)+' de 4'
}
tin.onclick=()=>{
if(++f==4){
openCard()
turn.focus()
if(!calm)card.animate({transform:['translateY(32%) rotateX(68deg)','none']},470)
}else{paint();if(!calm)can.animate({transform:['rotateX(18deg)','none']},250)}
}
let calm=matchMedia('(prefers-reduced-motion:reduce)').matches
can.onpointerdown=e=>{if(e.isPrimary&&!e.button){y=e.pointerId;can.setPointerCapture(y)}}
can.onpointerup=e=>{if(e.pointerId==y)tin.click()}
can.onclick=e=>e.stopPropagation()
function load(){
v=food[0]
if(location.hash||location.pathname.includes('/you'))try{
let a=G.read()
if(!valid(a))throw 0
v=a
}catch{bad.textContent="falta parte del enlace. igual hay regalo."}
fill(v);paint()
}
onhashchange=()=>location.reload()
load()
let opts={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opts,sound:true})).ok)movie=m}).catch(()=>{})
desk.oncancel=e=>{if(busy)e.preventDefault()}
film.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
if(!movie)return I.textContent='en este teléfono, prueba con el enlace.'
draft=get()
if(!draft)return
busy=F.inert=true;film.textContent='0%'
try{
let r=await movie.film({...opts,seconds:12,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>film.textContent=Math.round(p*100)+'%'})
file=new File([r.blob],'recipe.mp4',{type:'video/mp4'});film.textContent='enviar el video'
}catch{fresh();I.textContent='el enlace sigue funcionando.'}
finally{draft=null;busy=F.inert=false}
}
})()
