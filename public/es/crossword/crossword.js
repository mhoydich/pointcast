/* A crossword only one person can finish. Somebody writes four to nine answers and a clue for each, the way they’d say it to that person, and the page fits them into a grid. The circled letters make a last line. Whoever gets it fills it in with a pencil, asks for a letter in pen when they’re stuck, and sends it back with how long it took. It works in any alphabet, how far they’ve got stays on their phone, and it prints on one sheet. The words are in the link and nowhere else: pointcast.xyz/crossword/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),K=$('#key'),Y=$('#say'),Q=$('#clue'),M=$('#make'),F=$('#film'),I=$('#info'),B=$('#link'),S=$('#send'),H=$('#hint'),R=$('#return'),O=$('footer'),A=$('#desk'),calm=matchMedia('(prefers-reduced-motion:reduce)'),
{min,max,sin,abs,floor}=Math,k=x=>max(0,min(1,x)),L=G.letters,
letters=s=>L(s.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f]/g,'').normalize()).filter(x=>/\p{L}/u.test(x)),
sample=['sam','jo','ven a casa',[['mermelada','así le decíamos al coche'],['curry','nunca más en el sofá blanco'],['cine','todos los jueves, aunque la película fuera malísima'],['reversa','para ponerla teníamos que bajarnos a empujar'],['chatarra','según el mecánico, el coche ya era pura…']]],
good=(s,n)=>typeof s=='string'&&L(s).length<=n
function build(v,live){
let [a,b,h,r,p]=v
if(!Array.isArray(v)||!good(a,20)||!good(b,20)||!good(h,20)||!Array.isArray(r)||r.length>9||r.some(x=>!Array.isArray(x)||x.length!=2)||!live&&r.length<4||![4,5].includes(v.length))throw '4–9 pares · nombres y última línea de hasta 20 letras'
let W=r.map(([s,c])=>{
if(!good(s,25)||!good(c,75)||!live&&!c.trim())throw 'una pista por respuesta, hasta 75 letras'
let l=letters(s)
if(l.length<2||l.length>12)throw 'de 2 a 12 letras para “'+s+'”'
return {s,l,c:c+' ('+s.split(/\s+/).map(x=>letters(x).length).filter(Boolean)+')'}
}),rtl=G.way(W.map(w=>w.s).join(''))=='rtl',m=new Map,best,score=1e6,budget=650,
X=i=>i%256,Y=i=>i>>8,seen=new Set
for(let w of W)if(W.length>1&&!W.some(u=>u!=w&&w.l.some(x=>u.l.includes(x))))throw '“'+w.s+'” necesita otra palabra con una letra en común.'
function fit(left,path,x,y,u,z){
if(!left.length){best=path;score=path.at(-1)[0];return}
let q=[]
for(let w of left){
function tryAt(i,d){
if(m.has(i-d)||m.has(i+d*w.l.length))return
let e=257-d,t=w.l.map((_,j)=>i+d*j),j=t.at(-1)
for(let [r,n] of t.entries()){
let c=m.get(n)
if(c?c.d!=e||c.s!=w.l[r]:m.has(n-e)||m.has(n+e))return
}
let a=min(x,X(i)),b=min(y,Y(i)),c=max(u,X(j)),f=max(z,Y(j)),g=c-a+1,h=f-b+1,l=g*h+max(g,h)*2
if(l<score)q.push([l,w,t,d,a,b,c,f])
}
if(!path.length){tryAt(32896,1);break}
for(let [i,c] of m)if(c.d)w.l.forEach((s,j)=>{if(s==c.s)tryAt(i-(257-c.d)*j,257-c.d)})
}
for(let a of q.sort((a,b)=>a[0]-b[0])){
let [l,w,t,d,...bounds]=a
if(l>=score||budget<=0)break
let next=[...path,a],key=next.map(([,w,t,d])=>[W.indexOf(w),t[0],d].join('.')).sort().join()
if(seen.has(key))continue
seen.add(key);budget--
let old=t.map(n=>m.get(n))
t.forEach((n,i)=>m.set(n,{s:w.l[i],d:old[i]?0:d}))
fit(left.filter(b=>b!=w),next,...bounds)
t.forEach((n,i)=>old[i]?m.set(n,old[i]):m.delete(n))
}
}
fit(W.slice().sort((a,b)=>b.l.length-a.l.length),[],128,128,128,128)
if(!best)throw 'no caben todos los cruces. prueba a cambiar una palabra.'
let [,,,,x,y,u,z]=best.at(-1),j=0
for(let [,w,t,d] of best.sort((a,b)=>a[2][0]-b[2][0])){
w.t=t.map((n,i)=>{
if(!m.has(n))m.set(n,{s:w.l[i],x:rtl?u-X(n):X(n)-x,y:Y(n)-y,w:[],v:''})
let c=m.get(n);c.w.push(w);return c
})
let c=w.t[0]
c.n||=++j
w.d=d;w.q=c.n+(d==1?' horizontal · ':' vertical · ')+w.c
}
if(h&&!letters(h).length)throw 'unas letras para la última línea, por favor'
let cells=[...m.values()],words=W.sort((a,b)=>a.d-b.d||a.t[0].n-b.t[0].n),row=[],gap=0
for(let l of h.split(/\s+/)){
for(let s of letters(l)){
let c=cells.find(c=>!c.r&&c.s==s)
if(!c)throw 'a la última línea le falta '+(cells.some(c=>c.s==s)?'otra ':'')+s
c.r=row.push(c);c.g=gap
}
gap+=.45
}
if(v.length==5){
if(typeof p!='string')throw 0
if(!/^[01]+$/.test(p)||p.length!=cells.length)throw 0
cells.forEach((c,i)=>{c.v=c.s;c.pen=+p[i]})
}
return {v,cells,words,row,rtl,w:u-x+1,h:z-y+1,done:!!p}
}
let game,word,cell,clip,file,movie,raf,flash,mark,rub,tap,now=()=>performance.now()/1000
function scene(c,w,h,g,t=12,live=false){
let {v,cells,words,row,done,rtl}=g,z=min(w/400,h/450),d=min(52,358/g.w,308/g.h),l=200-d*g.w/2,u=204-d*g.h/2,
ink='#253745',red='#b13f28',paper='#fff3ce',a=!g.row.length?0:live?flash?k(min(t-flash,3+flash-t)*1.6):0:done?k(t-9):0,
b=a*a*(3-2*a),f=live?cells.length:done?k((t-1)/7)*cells.length:0,
box=(s,...p)=>{c.fillStyle=s;c.fillRect(...p)},
text=(s,x,y,n,m,r=ink,font='bold ')=>{
c.direction=G.way(s+'');c.font=font+n+'px Georgia,serif';c.fillStyle=r;c.fillText(s,x,y,m)
},
ring=(x,y,r,s,n)=>{c.beginPath();c.arc(x,y,r,0,7);c.lineWidth=n;c.strokeStyle=s;c.stroke()},
letter=(o,x,y,d,j)=>{
c.save();c.translate(x,y);c.rotate(.069*sin(j*71))
text(o.v,0,d*.24,d*.64,d*.74,o.pen?red:'#374351','italic ')
c.restore()
}
c.save();c.translate(w/2,h/2);c.scale(z,z);c.translate(-200,-225);c.textAlign='center'
box('#164545',-300,-300,1000,1000)
for(let i=0;i<80;i++)box(i%2?'#467971':'#336964',i%8*52,floor(i/8)*52,50,50)
if(!live)c.translate(0,450*(1-k(t*1.4))**3)
box('#10222288',13,11,383,438)
box(paper,8,5,383,438)
for(let j=0;j<19;j++)ring(335,40,48+sin(j)*3,'#a8572210',1)
text(live||done||t<2?'café   ·   '+v[0]+'   /   '+v[1]:words[floor((t-2)*words.length/10)%words.length].q,200,32,20,340,red)
box(ink,21,40,358,1)
c.save()
c.globalAlpha=1-b*.93
box(ink,l-1,u-1,g.w*d+2,g.h*d+2)
let pen
cells.forEach((o,i)=>{
let x=l+d*o.x,y=u+d*o.y,m=x+d/2,n=y+d/2,r=live&&o==mark?k((t-tap)*5):live?1:k(f-i)
box(live&&!done&&word.t.includes(o)?o==cell?'#ffbd57':'#ffe49a':'#fffae8',x+.54,y+.54,d-1.08,d-1.08)
if(o.n)text(o.n,x+.16*d,y+.25*d,d*.26,d*.29)
if(o.r){
ring(m,n,d*.43,red,1)
box(paper,x+d*.71,y+d*.7,d*.26,d*.27)
text(o.r,x+.84*d,y+.92*d,.23*d,d*.3,red)
}
if(r<1&&(r||live))pen=[x+d*r,n+4*sin(12*r),live&&rub]
if(live&&o==cell&&composing){letter({v:K.value.trim()},m,n,d,i);return}
if(rub&&o==mark&&live&&r<1){
c.save();c.beginPath();c.rect(x+d*r,y,d,d);c.clip()
letter({v:rub},m,n,d,i);c.restore()
}
if(g.mini)letter({v:o.s},m,n,d,i)
if(r>0&&o.v&&(live||done)){
c.save();c.beginPath();c.rect(x,y,d*r,d);c.clip()
letter(o,m,n,d,i);c.restore()
}
})
if(pen){
let [x,y,r]=pen
c.save();c.translate(x,y);c.rotate(-.95)
box('#f1a227',16,-5,126,10);box('#fff7',16,-4,126,2)
if(r){box('#d76c55',0,-5,15,10);box('#7e847e',12,-5,10,10)}
else{
c.fillStyle='#d69152';c.fill(new Path2D('M0 0L16 -5V5Z'))
c.fillStyle=ink;c.fill(new Path2D('M0 0L7 -2V2Z'))
}
c.restore()
}
c.restore()
let n=row.length+(row.at(-1)?.g||0),e=min(39,352/n),s=e+(min(65,368/n)-e)*b
row.forEach((o,i)=>{
let x=200+(rtl?-1:1)*(i+o.g+.5-n/2)*s,y=400-b*170,r=live?o==mark?k((t-tap)*4):1:done?k((t-8-i/n)*3):0
box(b?'#ffdf94':'#f1dfb4',x-s*.47,y-s/2,s*.94,s)
box(red,x-s*.47,y+s/2,s*.94,1)
if(b&&i==0){box(red,167,y-s/2-19,66,1);box(red,167,y+s/2+19,66,1)}
if(!b)text(i+1,x,y-e*.55,10,18,red)
if(r&&o.v&&(live||done))letter(o,x*r+(l+d*(o.x+.5))*(1-r),y*r+(u+d*(o.y+.5))*(1-r),s,i)
})
c.restore()
}
let first,key,started,elapsed,composing,wait,was
const {body}=document,miss=c=>!c.v,
url=v=>location.origin+'/es/crossword/you/#'+G.write(v)
function paint(){
cancelAnimationFrame(raf)
let t=now()
scene(C.getContext('2d'),1080,1215,game,t,true)
if(t-tap<.27||t-flash<3)raf=requestAnimationFrame(paint)
}
function focus(){
if(!game.done)K.focus({preventScroll:true})
}
function pick(c,w){
cell=c;word=w||c.w[0]
if(Q.textContent!=word.q)Q.textContent=word.q
let s=word.q+'. letra '+(word.t.indexOf(c)+1)+' de '+word.t.length+', '+(c.v||'en blanco')+(c.r?', círculo '+c.r:'')
K.setAttribute('aria-label',s)
Y.textContent=s.slice(word.q.length+2)
paint()
}
function swap(i=1){
let a=game.words,w=a[(a.indexOf(word)+i+a.length)%a.length]
pick(w.t.find(miss)||w.t[0],w)
}
function step(i){
let c=word.t[word.t.indexOf(cell)+i]
if(c)pick(c,word)
else{swap(i);if(i<0)pick(word.t.at(-1),word)}
}
function say(){
let n=game.cells.filter(c=>c.pen).length,m=floor(elapsed/6e4),h=floor(m/60)
let num=i=>'cero uno dos tres cuatro cinco seis siete ocho nueve diez'.split(' ')[i]||i
return (game.row.length?game.v[2].toUpperCase()+' · ':'')+(elapsed?(h?(h==1?'una hora':h+' horas')+(m%60?' y ':''):'')+(m%60==1?'un minuto':m%60?num(m%60)+' minutos':h?'':'menos de un minuto')+(m>=45?', comida incluida':'')+'. ':'')+(n==1?'una con tinta.':n?num(n)+' con tinta.':'todo a lápiz.')
}
function finish(){
if(game.row.length&&!calm.matches)flash=now()
game.done=true;K.blur();$('section').hidden=H.hidden=true;R.hidden=!!game.v[4];Y.textContent=say()
$('article').textContent=words.map(w=>w.q+' · '+w.s).join('\n\n')
fresh();paint()
}
function put(s,pen=false){
if(game.done)return
let {words,cells,row}=game
started||=Date.now()
if(!s){
if(cell.pen)return step(-1)
let i=word.t.indexOf(cell)
if(!cell.v)i--
while(i>=0&&word.t[i].pen)i--
if(i<0)return
cell=word.t[i]
}
if(cell.pen&&!pen){
if(s==cell.s)return step(1)
let c=word.t.slice(word.t.indexOf(cell)+1).find(miss)
if(!c)return step(1)
cell=c
}
rub=!s&&cell.v;cell.v=s;cell.pen=+pen
mark=calm.matches?null:cell;tap=now()
flash=null
let done=cells.every(c=>c.v==c.s)
if(done)elapsed=Date.now()-started
try{localStorage.setItem(key,JSON.stringify([started,elapsed,cells.map(c=>[c.v,c.pen])]))}catch{}
if(done)return finish()
let a=word.t,i=a.indexOf(cell),n=a.slice(i+1).find(miss)||a.find(miss)
if(s&&n)pick(n,word)
else if(s&&cells.some(miss)){do swap();while(!word.t.some(miss))}
else if(s)step(1)
else pick(cell,word)
if(s&&!cells.some(miss))Y.textContent='casi. prueba con '+words.find(w=>w.t.some(c=>c.v!=c.s)).q
}
for(let b of [C,Q,H,$('#prev'),$('#next')])b.onmousedown=e=>e.preventDefault()
H.onclick=()=>{if(cell.v==cell.s)step(1);else put(cell.s,true);focus()}
$('#prev').onclick=()=>{step(-1);focus()}
$('#next').onclick=()=>{step(1);focus()}
Q.onclick=()=>{if(document.activeElement==K)swap();focus()}
Q.ontouchstart=e=>first=e.touches[0].clientX
Q.ontouchend=e=>{
let d=e.changedTouches[0].clientX-first
if(abs(d)>32){e.preventDefault();swap(d>0?-1:1);focus()}
}
C.onclick=e=>{
if(game.done)return
let z=min(C.clientWidth/400,C.clientHeight/450),d=min(52,358/game.w,308/game.h),
x=floor((e.offsetX-C.clientWidth/2)/z/d+game.w/2),y=floor(((e.offsetY-C.clientHeight/2)/z+21)/d+game.h/2),
c=game.cells.find(o=>o.x==x&&o.y==y)
if(!c)return
pick(c,c==cell&&document.activeElement==K?c.w.find(w=>w!=word):c.w.includes(word)?word:null)
focus()
}
K.value=' '
K.onfocus=()=>K.setSelectionRange(1,1)
function input(){
if(composing)return
let a=letters(K.value)
if(!K.value)put('')
K.value=' '
for(let s of a)put(s)
}
K.oncompositionstart=()=>composing=true
K.oncompositionend=()=>{composing=false;setTimeout(()=>{input();paint()})}
K.oninput=e=>e.isComposing?paint():input()
K.onkeydown=e=>{
if(composing||e.isComposing)return
let i=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].indexOf(e.key)
if(i>=0){
let w=cell.w.find(w=>w.d==(i<2?1:256))
if(w)word=w
step((i%2?1:-1)*(game.rtl&&i<2?-1:1))
}else if(e.key=='Backspace')put('')
else if(e.key=='Enter')swap()
else return
e.preventDefault()
}
function size(){
let v=visualViewport,a=$('main').style
body.classList.toggle('short',v.height<440)
a.height=v.height+'px';a.top=v.offsetTop+'px'
}
visualViewport.onresize=visualViewport.onscroll=size
size()
function fresh(){
file=null;F.textContent='en video';I.textContent='';B.hidden=true
}
let sampleOnly=false
try{
if(!location.hash)throw 0
if(location.hash.length>1900)throw 0
game=build(G.read())
}catch{
sampleOnly=location.hash||location.pathname.includes('/you/')
game=build(sample)
}
let {cells,v,words}=game
key='cross.'+[...G.write(v)].reduce((n,s)=>Math.imul(n,31)+s.charCodeAt(),1)
if(!v[4]&&!sampleOnly)try{
let [t,e,a]=JSON.parse(localStorage.getItem(key))
started=t;elapsed=e
cells.forEach((c,i)=>[c.v,c.pen]=a[i])
}catch{}
let names=v[4]?v:[v[1],v[0]]
if(sampleOnly||v==sample)names=['','']
M.textContent=names[1]?'haz uno para '+names[1]:'haz uno'
$('article').textContent=words.map(w=>w.q).join('\n\n')
word=words.find(w=>w.t.some(miss))||words[0]
pick(word.t.find(miss)||word.t[0],word)
if(cells.every(c=>c.v==c.s))finish()
else Y.textContent=sampleOnly?"falta parte del enlace. igual hay regalo.":'toca una casilla · otro toque cambia la dirección'
window.onbeforeprint=()=>{flash=mark=null;paint()}
$('#print').onclick=()=>window.print()
function send(a){
let u=url(a)
if(u.split('#')[1].length>=1900)return I.textContent='un poco más corto para que quepa en el enlace, por favor'
G.send(u,{info:I,box:B})
}
R.onclick=()=>send([...v,cells.map(c=>+!!c.pen).join('')])
let msg=document.createElement('div'),mini=C.cloneNode(),fields=[]
for(let i=0;i<21;i++){
if(i==3){msg.setAttribute('role','status');msg.append(mini,document.createElement('span'));A.append(msg)}
let a=document.createElement('input')
a.placeholder=['de','para','última línea, si quieres'][i]||(i%2?'respuesta ':'pista ')+floor((i-1)/2)
a.setAttribute('aria-label',a.placeholder);a.dir='auto'
a.value=i<2?names[i]:''
A.append(a);fields.push(a)
}
function draft(pre){
clearTimeout(wait)
let [a,b,h,...l]=fields.map(a=>a.value.trim()),r=[]
while(l.length){
let p=l.splice(0,2)
if(p[0]||p[1])r.push(p)
}
let v=[a,b,h,r],y=msg.lastChild
mini.hidden=true
try{
if(!pre&&(!a||!b))throw 'dos nombres, por favor'
if(!r.length)throw 'de cuatro a nueve respuestas con sus pistas'
let g=build(pre?[a,b,'',r]:v,pre)
if(G.write([...v,'0'.repeat(g.cells.length)]).length>=1900)throw 'un poco más corto para que quepa en el enlace, por favor'
y.textContent=r.length<4?'al menos cuatro pares':''
g.mini=pre
mini.hidden=false
scene(mini.getContext('2d'),1080,1215,g,1)
return g
}catch(e){y.textContent=String(e);if(!pre)I.textContent=y.textContent}
}
A.oninput=()=>{fresh();clearTimeout(wait);wait=setTimeout(()=>draft(true),160)}
M.onclick=()=>{
fresh();D.append(O);S.hidden=false;D.showModal();D.scrollTop=0;draft(true)
}
G.fit(D)
$('#close').onclick=()=>D.close()
D.onclose=()=>{fresh();S.hidden=true;$('nav').append(O)}
$('nav').append(O)
S.onclick=()=>{let g=draft(false);if(g)send(g.v)}
function sound(rate){
let g=clip||game,b=new AudioBuffer({sampleRate:rate,length:12*rate}),x=b.getChannelData(0),r=8,y=0
for(let i=0;i<9*rate;i++){
let t=i/rate
y+=.4*((r=r*16807%2147483647)/1073741824-1-y)
x[i]=y*(t<1?.2*sin(t*3.14)**4:g.done&&t<8?.27*abs(sin((t-1)*g.cells.length*.449))*sin(t*49)**4:0)
}
return b
}
window.CROSSWORD={seconds:12,sound,draw:(c,t,w,h)=>scene(c,w,h,clip||game,t)}
const opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
D.oncancel=e=>{if(clip)e.preventDefault()}
F.onclick=async()=>{
if(file){
let files=[file]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.download=file.name;a.href=URL.createObjectURL(file);a.click()
setTimeout(()=>URL.revokeObjectURL(a.href),30000);return
}
if(!movie)return I.textContent='prueba con el enlace'
clip=D.open?draft(false):game
if(!clip)return
body.inert=D.inert=true
try{
let r=await movie({...opt,seconds:12,sound:sound(48000),draw:(c,t)=>scene(c,1080,1350,clip,t),onProgress:p=>F.textContent=Math.round(p*100)+'%'})
file=new File([r.blob],'crossword.mp4',{type:'video/mp4'});F.textContent='enviar el video'
}catch{I.textContent='prueba con el enlace';F.textContent='en video'}
finally{clip=null;body.inert=D.inert=false}
}
window.onhashchange=()=>location.reload()
})()
