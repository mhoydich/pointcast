/* A maze that turns out to be a name. The way through it is handwriting, and nobody sees that until they come out on the other side: pointcast.xyz/maze/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),P=$('#pad'),N=$('input'),W=$('textarea'),S=$('#say'),H=$('#help'),A=$('#ride'),M=$('#make'),F=$('#film'),I=$('#status'),L=$('#link'),
{min,max,round,abs,sin,hypot}=Math,K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)'),
blue='#114aa0',ink='#322932',red='#a04228',
lines="found you.|there you are.|i took the long way.|worth every turn.|i saved you a seat.|meet me outside.|home before dark.|you got me through.|i knew you'd find it.|see you on sunday.|i owe you a walk.|you can put the map away.|we got there.|the kettle's on.|right where i left you.|come round the back.|i'd do it all again.|you were right at the fork.|i miss getting lost with you.|i was thinking of you.".split('|'),
abc='abcdefghijklmnopqrstuvwxyz0123456789',
font='1523434423131517273643475766 3040101727374433244556 2444231315173746 1523432313151727365060475766 153543331315172746 30401019294513235366 15234323131517273643492919283756 2030172433435457475766 2324172736 33391918273646 20301725435335254766 304112172736 231724334337445363677786 2317243343475766 3423131517374744334455 23192433435537172756 15234323131727364349593956 2317243343344356 23344727173756 3020172323431323273746 1317273643475766 132737534456 131727434757736476 1325475624331756 1317273643492919283756 134317473919283756 213040515537271612214156 22302717472730374756 1220405153174756 1220404233455347271656 301454404756 401013435547271756 40201117274745231556 1050274756 34231120405134152747543456 44341412204051542756'.split(' '),
codes='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
function script(name){
let v=[],x=0;v.marks=[]
for(let ch of G.letters(name.toLowerCase())){
let [a,b]=ch.normalize('NFD'),s=font[abc.indexOf(a)]
if(a==' '){x+=4;continue}
if(!s)throw 0
let p=s.match(/../g).map(([i,j])=>[+i,+j])
if(!b&&(a=='i'||a=='j'))v.marks.push([x+p[0][0]+.3,p[0][1]-1.8])
if(b){
let j=p.findIndex(q=>q[1]<=3),q=p[j],h=q[0],k=q[1]-2
if(b=='̧'){p.push([3,8],[2,9],[4,8],[5,6])}else p.splice(j+1,0,[h,k],...({'̃':[[h-2,k],[h-1,k-1],[h+1,k],[h+2,k-1]],'̈':[[h-1,k],[h+1,k]],'̀':[[h-1,k-1]],'̂':[[h-1,k],[h,k-1],[h+1,k]]}[b]||[[h+1,k-1]]),[h,k],q)
}
for(let [i,j] of p)v.push([x+i,j])
x+=p.at(-1)[0]
}
return v
}
function build([name,msg,raw]){
let v=name?script(name):raw.match(/../g).map(s=>[...s].map(a=>codes.indexOf(a)))
if(!name&&v[0][0]>v.at(-1)[0])v.reverse()
let x=v.map(p=>p[0]),y=v.map(p=>p[1]),w=max(...x)-min(...x)+11,h=max(...y)-min(...y)+11
let l=min(...x),m=min(...y),marks=(v.marks||[]).map(([a,b])=>[a-l+5.5+.1*(h/2-b+m-5.5),b-m+5.5])
v=v.map(([a,b])=>[a-l+5,b-m+5])
let a=v[0],b=v.at(-1)
v.unshift([0,a[1]+2],[2,a[1]+2],[2,a[1]+1],[4,a[1]+1])
v.push([w-4,b[1]-1],[w-2,b[1]-1],[w-2,b[1]],[w-1,b[1]])
let seed=37,R=()=>(seed=seed*16807%2147483647)/2147483647
for(let q of name+raw)seed=(seed*31+q.charCodeAt(0))%2147483647||1
let path=[],fine=[],edges=Array.from({length:w*h},()=>[]),d=[1,w,-1,-w],X=i=>i%w+.5,Y=i=>(i/w|0)+.5
function join(i,j){
if(!edges[i].includes(j)){edges[i].push(j);edges[j].push(i)}
}
let [u,z]=v[0]
for(let [x,y] of v){
let l=abs(x-u)+abs(y-z),i=u,j=z
for(let k=1;k<=l;k++){
let f=k/l,m=i+(x-i)*f,n=j+(y-j)*f
path.push(z*w+u);fine.push([m-(x-i)/l+.5,n-(y-j)/l+.5])
if(abs(m-u)>abs(n-z)||abs(m-u)==abs(n-z)&&R()<.5)u+=Math.sign(x-u)
else z+=Math.sign(y-z)
}
}
path.push(z*w+u);fine.push([u+.5,z+.5])
if(path.length>4500)throw 0
if(name)fine=fine.map(([x,y],i)=>{
let a=fine[i-1]||[x,y],b=fine[i+1]||[x,y]
return [(a[0]+2*x+b[0])/4+.1*(h/2-y),(a[1]+2*y+b[1])/4]
})
let root=new Set(path),bag=[...root],seen=new Set(bag),walls=new Path2D(),dots=[]
for(let i=1;i<path.length;i++)join(path[i-1],path[i])
let pool=[],depth=[]
function grow(i){
for(let n of d){
let j=i+n
if(edges[j]&&abs(X(j)-X(i))<=1&&!seen.has(j))pool.push([i,j])
}
}
for(let wave of [path.filter((_,i)=>i%5==2),bag]){
wave.forEach(grow)
while(pool.length){
let m=R()*pool.length|0,[i,j]=pool[m]
pool[m]=pool.at(-1);pool.pop()
if(seen.has(j))continue
depth[j]=(depth[i]||0)+1;join(i,j);seen.add(j);grow(j)
}
}
for(let i=0;i<edges.length;i++){
if(depth[i]==7&&edges[i].length>1){
let j=edges[i].shift()
edges[j].splice(edges[j].indexOf(i),1)
}
}
for(let i=0;i<edges.length;i++){
let x=i%w,y=i/w|0
if(edges[i].length==1&&!root.has(i)&&R()<.18)dots.push(i)
if(!edges[i].includes(i-w)){walls.moveTo(x,y);walls.lineTo(x+1,y)}
if(!edges[i].includes(i-1)&&i!=path[0]){walls.moveTo(x,y);walls.lineTo(x,y+1)}
}
walls.moveTo(0,h);walls.lineTo(w,h);walls.lineTo(w,z+1);walls.moveTo(w,z);walls.lineTo(w,0)
return {name,msg,w,h,path,fine,edges,root,d,X,Y,walls,dots,marks,end:path.length-1}
}
let c,game,movie,file,busy,film,hand,frame,timer,finish,k,trail,guide,help,pan,panY,zoom
function stroke(p,f=ink,l=.07){c.strokeStyle=f;c.lineWidth=l;c.stroke(typeof p=='string'?new Path2D('M'+p):p)}
function dot(x,y,r,f){c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function snail(x,y){
c.save();c.translate(x,y)
stroke('-.32 .19H.21L.24 -.08M.23 -.07L.15 -.24M.23 -.07L.36 -.19',ink,.06)
dot(-.07,-.04,.24,red)
stroke('0 .1Q-.3 .08 -.16 -.16Q.08 -.25 .07 -.02L-.04 0','#fee1a1',.045)
c.restore()
}
let paper=document.createElement('canvas')
paper.width=paper.height=400;c=paper.getContext('2d')
c.fillStyle='#fff2d5';c.fillRect(0,0,400,400)
for(let i=0;i<22000;i++){
c.fillStyle=i%2?'#81482113':'#fff9'
c.fillRect((i*721.73)%401,(sin(i)*1e6%400+400)%400,i%4,1)
}
function line(a,f,l){
let p=new Path2D(),x=a[0]
p.moveTo(...x)
for(let y of a){p.quadraticCurveTo(...x,(x[0]+y[0])/2,(x[1]+y[1])/2);x=y}
p.lineTo(...x);stroke(p,f,l)
}
function draw(ctx,t,W,H,live=false){
let g=live?game:film||game,{X,Y,path,fine,end,w,h}=g,
r=live?finish?calm.matches?1:E((t-finish)/1.8):0:E((t-7.6)/1.9),
v=live?k:end*K((t-.5)/7),i=v|0,
a=path.slice(0,i+1)
if(live)a.push(...trail)
let b=a.at(-1),x=X(b),y=Y(b)
if(live&&!r&&!calm.matches&&t-stepAt<.21){
let f=E((t-stepAt)/.21)*(move.length-1),j=f|0
a=old.concat(move.slice(1,j+1))
let q=move[j],l=move[j+1]??q
x=X(q)+(X(l)-X(q))*(f-j);y=Y(q)+(Y(l)-Y(q))*(f-j)
}
if(!live&&i<end){
x+=(X(path[i+1])-x)*(v-i);y+=(Y(path[i+1])-y)*(v-i)
}
let s=min(W/min(10,w*.37),H/7),m=min(W/(w+1),H*.55/h),z=s*(m/s)**r,
pad=min(w/2-1,W/s/2-1.5),cx=max(pad,min(w-pad,x))*(1-r)+w/2*r,cy=max(0,min(h,y))*(1-r)+h/2*r
if(live){zoom=z;pan=cx;panY=cy}
c=ctx;c.save();c.fillStyle=c.createPattern(paper,'repeat');c.fillRect(0,0,W,H)
c.translate(W/2,H*(.5-.15*r));c.scale(z,z);c.translate(-cx,-cy)
c.lineJoin=c.lineCap='round'
c.globalAlpha=1-r
stroke(g.walls,ink,.073)
stroke('-.99 '+Y(path[0])+'h.8l-.25 -.2m.25 .2l-.25 .2',red,.09)
stroke(w+' '+Y(path[end])+'h.85l-.26 -.2m.26 .2l-.26 .2',red,.09)
for(let i of g.dots){
if(abs(X(i)-cx)*z>W/2+z||abs(Y(i)-cy)*z>H/2+z)continue
c.save();c.translate(X(i),Y(i))
if(i%4==0)snail(0,0)
else if(i%4==2)stroke('-.18 .28L-.33 -.08Q-.32 -.22 -.17 -.05L-.19 -.27Q-.15 -.39 -.08 -.22Q0 -.46 .06 -.22Q.21 -.4 .19 -.13Q.34 -.25 .26 0L.17 .28Z',red,.05)
else if(i%4==1)stroke('-.2 .31V-.31M-.2 .07H.2V.31M-.2 -.23H.14',red)
else{stroke('-.22 .31V-.31H.22V.31Z',red);dot(.1,.04,.05,ink)}
c.restore()
}
c.globalAlpha=1
let p=a.map((q,j)=>[X(q)*(1-r)+(fine[j]?.[0]||0)*r,Y(q)*(1-r)+(fine[j]?.[1]||0)*r])
if(!r)p.push([x,y])
if(p.length>9&&!r)p=p.slice(-9)
if(r&&p.length>9){c.globalAlpha=r;line(p,blue,.17+r*.22);c.globalAlpha=1-r;p=p.slice(-9)}
line(p,blue,.17+r*.22)
if(r){c.globalAlpha=E(3*r-2);for(let [x,y] of g.marks)dot(x,y,.3,blue)}
c.globalAlpha=1
if(!r){
if(live&&!finish&&(calm.matches||!(t-stepAt<.21)))for(let j of dirs())dot(X(j),Y(j),.085,blue)
dot(x,y,.24,blue);dot(x-.07,y-.09,.065,'white')
if(live&&help){
let v=[b,next()]
if(!trail.length)v=path.slice(k,k+4)
let u=(v.length-1)*(calm.matches?1:E((t-help)/1.5)),i=u|0,q=v[i],j=v[i+1]??q
snail(X(q)+(X(j)-X(q))*(u-i),Y(q)+(Y(j)-Y(q))*(u-i))
}
}
c.restore()
if(r){
c.save();c.globalAlpha=E(2*r-1);c.fillStyle=ink;c.textAlign='center';c.direction=G.way(g.msg)
let z=min(W/340,H/240),b=G.letters(g.msg),l=[]
c.font='italic '+22*z+'px Georgia,serif'
while(b.length){
let n=min(26,b.length)
if(n<b.length)for(let i=n;i>15;i--)if(b[i]==' '){n=i+1;break}
l.push(b.splice(0,n).join(''))
}
l.forEach((s,i)=>c.fillText(s.trim(),W/2,H*.8+(i-(l.length-1)/2)*z*25,W*.88))
c.restore()
}
}
function dirs(){
let {path,edges,root}=game,b=trail.at(-1)??path[k]
return trail.length?edges[b]:[path[k+1],...edges[b].filter(i=>!root.has(i))]
}
let stepAt,move=[],old
function paint(){
cancelAnimationFrame(frame)
if(document.hidden||G.reading()||busy)return
let t=now()
draw(C.getContext('2d'),t,C.width,C.height,true)
if(finish&&(calm.matches||t-finish>=1.8)){
if(!A.hidden){
S.textContent=game.name||'all the way through'
M.textContent='make one back'
A.hidden=true;H.disabled=false;H.textContent='read it'
H.onclick=()=>G.bigger([game.name,game.msg].filter(Boolean).join('\n'))
size()
C.setAttribute('aria-label',S.textContent+'. '+game.msg+'. read it')
C.focus({preventScroll:true})
}
}else if(!calm.matches&&(finish||t-stepAt<.24||help&&t-help<1.6))frame=requestAnimationFrame(paint)
}
function size(){
let d=min(2,devicePixelRatio)
C.width=C.clientWidth*d;C.height=C.clientHeight*d;paint()
}
function snailTime(){
if(finish||guide||G.reading())return
help=now()
S.textContent='follow the snail · '+way(next())
paint()
}
function next(){return trail.length?trail.at(-2)??game.path[k]:game.path[k+1]}
function here(){return trail.at(-1)??game.path[k]}
function way(i){return ['right','down','left','up'][game.d.indexOf(i-here())]}
function go(i,auto=false){
if(finish||!dirs().includes(i))return
let {path,end}=game
clearTimeout(timer);help=0
old=path.slice(0,k+1).concat(trail).slice(-8);move=[here(),i];stepAt=now()
if(trail.length&&i==next()){
trail.pop()
while(trail.length&&move.length<6&&dirs().length==2){move.push(next());trail.pop()}
}
else if(!trail.length&&i==next()){
k++
while(k<end&&(auto&&move.length<=Math.ceil(end/36)||move.length<8&&dirs().length==1))move.push(path[++k])
}else trail.push(i)
if(k==end){
finish=now()+.22;hand=null;guide=false;S.textContent=''
}else{
let a=dirs().map(way).sort()
S.textContent=auto?'following the ink':(trail.length&&a.length==1?'dead end · ':'')+a.join(' · ')
timer=setTimeout(auto?()=>go(next(),true):snailTime,auto?calm.matches?400:300:20000)
}
paint()
}
function tap(x,y){
let {X,Y,path,edges}=game,m=1.05,v
function check(j,i){
let l=hypot(X(j)-x,Y(j)-y)
if(l<m){m=l;v=i}
}
for(let i of dirs()){
check(i,i)
if(i==next()&&!trail.length){
for(let j of path.slice(k+2,k+6))check(j,i)
}else for(let j of edges[i])if(j!=here())check(j,i)
}
if(v!=null)go(v)
}
C.onpointerdown=e=>{
if(!e.isPrimary||e.button||hand||finish||guide)return
C.setPointerCapture(e.pointerId)
hand={id:e.pointerId,x:e.clientX,y:e.clientY}
}
function drag(e){
let a=hand
if(a?.id!=e.pointerId)return
let dx=e.clientX-a.x,dy=e.clientY-a.y
if(hypot(dx,dy)<max(13,.55*zoom*C.clientWidth/C.width))return
a.x=e.clientX;a.y=e.clientY;a.moved=true
go(here()+(abs(dx)>abs(dy)?Math.sign(dx):game.w*Math.sign(dy)))
}
C.onpointermove=e=>{
for(let u of e.getCoalescedEvents?.()||[])drag(u)
drag(e)
}
C.onpointerup=e=>{
drag(e)
if(hand?.id!=e.pointerId)return
let r=C.getBoundingClientRect()
if(!hand.moved)tap(pan+((e.clientX-r.left)/r.width-.5)*C.width/zoom,panY+((e.clientY-r.top)/r.height-.5)*C.height/zoom)
hand=null
}
C.onlostpointercapture=C.onpointercancel=e=>{if(e.pointerId==hand?.id)hand=null}
C.onclick=e=>{if(A.hidden&&(!e.detail||now()-finish>.2))G.bigger(game.name+'\n'+game.msg)}
window.onkeydown=e=>{
if(G.reading()||guide)return
let i=['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].indexOf(e.key)
if(i>=0){e.preventDefault();go(here()+game.d[i])}
if(e.key=='Enter'&&e.target==C)C.click()
}
H.onclick=snailTime
A.onclick=()=>{
if(finish)return
guide=!guide;hand=null;clearTimeout(timer)
H.disabled=guide
A.textContent=guide?'pause':'guide me through'
if(guide)go(next(),true)
else{S.textContent=dirs().map(way).join(' · ');timer=setTimeout(snailTime,20000)}
}
let raw='',pen,row=0,prior
for(let b of document.querySelectorAll('button')){
let a
b.ontouchstart=e=>a=e.touches.length==1?e.touches[0]:null
b.ontouchend=e=>{
let t=e.changedTouches[0]
if(a&&!e.touches.length&&e.cancelable&&a.identifier==t.identifier&&hypot(t.clientX-a.clientX,t.clientY-a.clientY)<10&&document.elementFromPoint(t.clientX,t.clientY)==b){
e.preventDefault();b.click()
}
a=null
}
}
P.width=960;P.height=320
function fresh(){
file=null;F.textContent='as a video';L.hidden=true;I.textContent=''
c=P.getContext('2d');c.clearRect(0,0,960,320)
c.lineJoin=c.lineCap='round'
try{
let v=raw?raw.match(/../g).map(s=>[...s].map(a=>codes.indexOf(a)*15+7)):script(N.value.trim())
if(!v.length)return
if(!raw){
let z=min(22,890/(v.at(-1)[0]+1))
for(let [a,b] of v.marks)dot(30+a*z,46+b*z,z*.22,blue)
v=v.map(([a,b])=>[30+a*z,46+b*z])
}
line(v,blue,6)
}catch{I.textContent='draw this one with your finger'}
}
N.oninput=()=>{raw='';fresh()}
W.oninput=fresh
function add(e){
let r=P.getBoundingClientRect(),s=codes[round(K((e.clientX-r.left)/r.width)*63)]+codes[round(K((e.clientY-r.top)/r.height)*20)]
if(s!=raw.slice(-2)&&raw.length<1200)raw+=s
}
P.onpointerdown=e=>{
if(!e.isPrimary||pen!=null||e.button)return
P.setPointerCapture(pen=e.pointerId)
prior=[N.value,raw]
raw=N.value='';add(e);fresh()
}
P.onpointermove=e=>{
if(pen==e.pointerId){for(let u of e.getCoalescedEvents?.()||[])add(u);add(e);fresh()}
}
P.onpointerup=P.onlostpointercapture=P.onpointercancel=e=>{
if(pen!=e.pointerId)return
if(e.type=='pointerup')add(e)
if(raw.length<4||e.type!='pointerup')[N.value,raw]=prior
pen=null;fresh()
}
function check(v){
if(!Array.isArray(v)||v.length!=3||v.some(s=>typeof s!='string'))throw 0
let [n,m,r]=v
if(n&&!n.trim()||G.letters(n).length>12||G.letters(m).length>60||(n?r:!/^([\w-][A-U]){2,600}$/.test(r)))throw 0
return build(v)
}
function draft(){
let a=[N.value.trim().normalize(),W.value.trim(),raw]
try{
if(G.write(a).length>4096)throw 0
return [check(a),a]
}catch{I.textContent='draw a line or type up to 12 letters · message up to 60'}
}
G.fit(D)
W.value=lines[0]
M.onclick=()=>{
if(guide)A.click()
hand=null;clearTimeout(timer);fresh();D.showModal()
}
D.oncancel=e=>{if(busy)e.preventDefault()}
$('#back').onclick=()=>D.close()
document.addEventListener('close',()=>{size();if(!finish)timer=setTimeout(snailTime,20000)},true)
$('#pick').onclick=()=>{W.value=lines[++row%20];fresh()}
$('#send').onclick=()=>{
let a=draft()
if(a)G.send(location.origin+'/maze/you/#'+G.write(a[1]),{info:I,box:L})
}
function sound(rate=48000){
let a=new AudioBuffer({sampleRate:rate,length:rate*12,numberOfChannels:2}),s=12
for(let x of [0,1]){
let b=a.getChannelData(x),z=0
for(let i=0;i<b.length;i++){
let t=i/rate,r=(s=s*16807%2147483647)/1073741824-1,u=t-7.6
z+=.3*(r-z)
b[i]=.08*(r-z)*E((t-.5)*8)*E(-u*8)*(.5+.3*sin(t*32)+.17*sin(t*93))
if(u>0)b[i]+=.1*E(u*30)*Math.exp(-u*2)*(sin(2073*u)+sin(3109*u))
b[i]=Math.tanh(b[i]*3)
}
}
return a
}
window.MAZE={seconds:12,draw:(c,t,w,h)=>draw(c,t,w,h),sound}
const opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
F.onclick=async()=>{
if(file){
if(navigator.canShare?.({files:[file]}))try{return await navigator.share({files:[file]})}catch(e){if(e.name=='AbortError')return}
let a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
}
let a=draft()
if(!a)return
if(!movie)return I.textContent='try the link instead'
busy=D.inert=true;film=a[0];F.textContent='0%'
try{
let r=await movie({...opt,seconds:12,sound:sound(),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>F.textContent=round(100*p)+'%'})
file=new File([r.blob],'maze.mp4',{type:'video/mp4'});F.textContent='send or save'
}catch{F.textContent='try again'}
finally{busy=D.inert=false;film=null}
}
let msg='follow the blue dot · tap or drag'
if(location.hash||location.pathname.includes('/you/'))try{game=check(G.read())}catch{msg="part of this link is missing. here's one anyway."}
game??=build(['milo',lines[0],''])
k=0;trail=[];S.textContent=msg
window.onresize=size;window.onhashchange=()=>location.reload()
G.nap(()=>{if(pen!=null)P.onpointercancel({pointerId:pen});hand=null;cancelAnimationFrame(frame);clearTimeout(timer)},g=>{
if(finish)finish+=g
size()
if(!finish)timer=setTimeout(guide?()=>go(next(),true):snailTime,guide?300:20000)
})
size();timer=setTimeout(snailTime,20000)
document.fonts.load('400 18px Jost').then(paint,paint)
})()
