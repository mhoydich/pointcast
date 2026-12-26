/* One creature drawn by three people who can’t see each other’s part, on a sheet folded in three: pointcast.xyz/folded/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),el=$('canvas'),go=$('#go'),idea=$('#idea'),
who=$('#who'),use=$('#use'),undo=$('#undo'),well=$('#well'),mute=$('#mute'),
info=$('#status'),box=$('#link'),film=$('#film'),intro=$('#intro'),again=$('#again'),
G=GIFT,{min,max,round,floor,hypot,sin,cos,PI}=Math,cl=x=>min(1,max(0,x)),
now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion: reduce)'),
part=['cabeza','cuerpo','piernas'],color=['#172f50','#a43929','#155b49'],
ready=['un pájaro con sombrero de copa','un acordeón con manos','unos zapatos de baile'],
ideas=`quien cuida el faro|una pera con prisa|un gato en la ópera|una paloma muy redonda|la luna el día de lavar ropa|una trompeta decepcionada|un zorro con corona de papel|una tetera a punto de cantar|una polilla que sabe leer mapas|el último muñeco de nieve de la calle|un perro en un auto descapotable|una tetera entre la niebla|un hongo con un secreto|un pelícano en la charcutería|un reloj que se adelanta|un conejo con capucha para la lluvia|un volcán tímido|quien hace el pan de noche|una gallina en un túnel de viento|una sardina en la radio
un acordeón muy orgulloso|un abrigo lleno de ratones|una canasta de picnic|un marinero en patines|una casa con las luces encendidas|un paquete de perú|un sándwich cortado en diagonal|una banda de desfile en miniatura|un suéter a medio tejer|un árbol con un columpio de llanta|un cangrejo cargando platos|un frasco de canicas|una biblioteca sobre ruedas|un autobús de dos pisos|un piano el día de la mudanza|un traje de latas|un par de guantes de horno con mucho trabajo|un barco en una botella|una colmena con cortinas|alguien ordenando su colección de estampillas
la tía de alguien en una boda|una garza con aletas de buceo|una mesa de puntillas|un pirata que llega tarde al ferry|un escarabajo que baila tap|un flamenco con botas de trabajo|dos amigos en una carrera de sacos|un saltamontes sobre hielo|un violonchelo esperando un taxi|una silla que baja las escaleras|un perro con cuatro calcetines|un compás trazando un círculo|un chef esquivando un charco|un par de bastones de paseo|una araña de vacaciones|un caballo en primera fila|un pato con botas de esquí|alguien repartiendo cartas con la nieve hasta las rodillas|un cactus bailando el twist|un robot en un palo saltarín`.split('\n')
const A='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
function pack(x,y,w){
 let i=x+361*(y+181*w)
 return A[i>>12]+A[i>>6&63]+A[i&63]
}
const sample=`2 152 180 154 157 132 148 118 122 117 91 143 71 204 65 230 86 234 113 213 147 207 156 208 180
2 119 100 90 109 58 128 54 134 57 137 95 137 126 124
1 59 133 92 126 119 113
1 108 111 105 112
2 222 86 254 67 278 68 259 80 236 93 265 86 277 90 251 100 234 101 260 108 244 113 234 111
2 157 83 177 84 188 103 178 119 159 123 143 111 144 93 157 83
1 153 83 175 79 193 94 192 112 175 126 152 125 139 107 142 89 155 83
3 155 97 153 104 158 108 163 100 158 96 154 99
1 189 109 195 128 214 150 224 127 230 108
1 137 131 146 141
1 145 133 153 141
1 154 135 162 141
2 106 89 121 75 162 61 225 51 249 54 240 61 183 65 123 87 106 89
2 136 69 110 31 113 24 152 12 190 8 199 10 207 55
1 127 55 161 43 204 36
1 130 60 163 47 205 40
1 119 33 126 46
1 124 30 132 44
1 130 29 138 42
1 160 160 181 166 202 158

2 152 0 151 13 174 26 209 14 208 0
2 178 26 143 10 141 25 144 41 178 26 212 40 215 9 178 26
2 179 19 189 24 181 34 173 31 174 20 180 19
2 137 18 100 37 92 71 104 139 137 157 129 180
2 219 16 254 39 261 90 252 139 224 155 231 180
2 100 51 256 38 259 134 104 144 100 51
1 130 49 135 141
1 228 41 233 135
1 137 50 153 140 151 47 170 139 168 46 188 138 185 45 205 137 202 43 223 136 220 41
1 140 133 143 57 158 136 161 58 178 130 178 53 195 132 195 51 213 129 212 50
1 104 65 128 63
1 115 64 117 76 129 75 116 77 117 89 106 90 131 88
1 131 101 120 101 121 113 107 113 132 112
1 121 113 122 125 133 124
3 239 59 240 60
3 246 75 247 76
3 241 91 242 92
3 248 107 249 108
2 91 70 69 94 52 94 38 67 27 73 47 122 68 123 98 102
2 37 69 50 46 44 44 35 55 27 30 19 34 24 55 12 43 9 50 28 75
2 260 61 287 79 305 59 318 68 290 108 260 91
2 306 60 303 43 310 40 314 49 328 22 335 28 323 51 343 41 346 48 316 68

2 129 0 138 62 150 71 142 113 113 114 110 77 100 45 111 10 129 0
1 108 17 134 21
1 105 26 134 29
1 104 34 135 38
2 231 0 260 15 285 55 284 64 236 111 211 98 241 60 207 43 216 5 231 0
1 215 10 249 24 271 55
1 244 61 254 64
1 235 71 261 89
1 230 78 253 96
1 224 85 247 102
2 110 112 145 109 146 158 142 165 47 163 40 151 44 136 58 133 80 142 110 124 110 112
1 42 153 97 158 144 155
1 72 137 62 143 65 154
1 93 137 115 145
1 100 132 120 139
2 213 94 239 110 215 132 246 145 268 140 278 148 275 161 256 166 176 143 177 129 213 94
1 180 135 253 159 274 154
1 255 144 244 145 241 155
1 224 130 211 143
1 231 137 222 146
1 65 170 142 170
1 191 169 269 170
1 304 92 322 72
1 307 104 330 95
1 72 99 55 86`.split('\n\n').map(a=>a.split('\n').map(l=>{
 let [w,...q]=l.split(' ').map(Number),s=''
 while(q.length)s+=pack(q.shift(),q.shift(),w)
 return s
}).join('.'))

const base=location.origin+'/es/folded/you/#',cap=min(612,floor((2791-base.length)/4)-73)
function paths(s){
 if(!s||/[^.\w-]/.test(s))throw 0
 return s.split('.').map(l=>{
  if(!l||l.length%3)throw 0
  let p=[]
  for(let i=0;i<l.length;i+=3){
   let v=A.indexOf(l[i])*4096+A.indexOf(l[i+1])*64+A.indexOf(l[i+2])
   if(v>=261364)throw 0
   p.push([v%361,floor(v/361)%181,1.6+floor(v/65341)*1.15])
  }
  return p
 })
}
function name(s){
 if(typeof s!='string')throw 0
 return G.letters(s.replace(/[\p{Cc}\u202a-\u202e\u2066-\u2069\p{Cs}]/gu,'')).slice(0,16).join('').slice(0,16).replace(/\p{Cs}/gu,'').trim()
}
let list,n,mode,ink,last,hand,map,anim,frame,file,job,muted=false,ac
const paper=document.createElement('canvas'),page=document.createElement('canvas')
paper.width=page.width=720;paper.height=page.height=1080
let g=paper.getContext('2d'),p=page.getContext('2d'),seed=77
const rand=()=> (seed=seed*16807%2147483647)/2147483647
g.scale(2,2);p.scale(2,2)
let wash=g.createLinearGradient(0,0,360,540)
;['#fffae9','#f6e8cc','#fff8e4'].forEach((s,i)=>wash.addColorStop(i/2,s))
g.fillStyle=wash;g.fillRect(0,0,360,540)
g.fillStyle='#72472214'
for(let i=0;i<46000;i++)g.fillRect(rand()*360,rand()*540,rand()*1.6,.55)
for(let y of [180,360]){
 let a=g.createLinearGradient(0,y-20,0,y+10)
 ;['#46290000','#53250322','#fffc','#59320c27','#62300000'].forEach((s,i)=>a.addColorStop([0,.46,.65,.68,1][i],s))
 g.fillStyle=a;g.fillRect(0,y-20,360,30)
}
function pen(s,k,f){
 let lines=paths(s),left=f*lines.reduce((a,l)=>a+l.length,0)
 p.strokeStyle=p.fillStyle=color[k];p.lineCap='round'
 for(let l of lines){
  if(left<=0)break
  let [x,y,r]=l[0]
  if(l.length==1){
   p.beginPath();p.arc(x,y,r*.72,0,7);p.fill()
  }
  for(let i=0;i<l.length;i++){
   let [a,b,d]=l[i],[u,v]=l[i+1]||l[i],q=cl(left-i)
   if(!q)break
   let X=(a+u)/2,Y=(b+v)/2
   p.beginPath();p.moveTo(x,y)
   p.quadraticCurveTo(x+(a-x)*q,y+(b-y)*q,x*(1-q)**2+2*a*q*(1-q)+X*q*q,y*(1-q)**2+2*b*q*(1-q)+Y*q*q)
   p.lineWidth=(d+r)/2;p.stroke()
   x=X;y=Y;r=d
  }
  left-=l.length
 }
}
function sheet(data,progress,names,ticks){
 p.drawImage(paper,0,0,360,540)
 for(let k=0;k<3;k++){
  p.save();p.translate(0,k*180)
  p.beginPath();p.rect(0,0,360,180);p.clip()
  let [by,s]=data[k]||[]
  if(s)pen(s,k,cl(progress-k))
  if(by&&names){
   p.direction=G.way(by);p.textAlign='right';p.font='400 14px Jost,system-ui'
   p.fillStyle='#fff6e0ed';p.fillRect(347-min(p.measureText(by).width,86)-5,148,103,21)
   p.fillStyle=color[k];p.fillText(by,347,163,86)
  }
  if(ticks&&k<2&&(k===n||k<n&&!paths(s).flat().some(q=>q[1]>168)))for(let x of k?[129,231]:[152,208]){
   p.fillStyle='#ac7443';p.fillRect(x-1,171,2,9)
  }
  if(ticks&&!s&&k>n){
   p.fillStyle='#20294538';p.fillRect(0,0,360,180)
   p.fillStyle='#655543';p.textAlign='center';p.font='italic 17px Georgia';p.fillText(part[k],180,94)
  }
  p.restore()
 }
}

// The upper leaf turns away from you and passes behind the next.
function show(c,w,h,z,edit=false){
 let k=floor(z),a=PI*(z-k),fold=k*180+168,top=k?180*k-12:0,
 len=fold-top,b=(1+cos(a))/2,lift=sin(a),start=top+len*(1-b),
 scale=min((w-30)/360,(h-38)/(edit?225:540-start)),x=(w-scale*360)/2,
 y=max(14-scale*start,(h-scale*(540+start))/2)
 c.save();c.translate(x,y);c.scale(scale,scale)
 c.shadowColor='#0e071588';c.shadowBlur=15*scale;c.shadowOffsetY=8*scale
 let r=1/(1+len*lift/520),edge=fold-len*max(0,b)*r,l=180*(1-r)
 c.fillStyle='#ad8657';c.beginPath()
 c.moveTo(0,541);c.lineTo(0,fold);c.lineTo(l,edge);c.lineTo(360-l,edge)
 c.lineTo(360,fold);c.lineTo(360,541);c.fill()
 c.shadowColor='transparent'
 function slice(s,t,Y,H,r=1){
  c.drawImage(page,0,2*s,720,2*t,180*(1-r),Y,360*r,H)
 }
 if(!a)slice(top,540-top,top,540-top)
 else{
  let d=0
  for(let i=1;i<=60;i++){
   let u=len*i/60,r=1/(1+u*lift/520),v=u*b*r
   if(b>0)slice(fold-u,len/60,fold-v,v-d+1/scale,r)
   d=v
  }
  if(b>0){
   let tint=c.createLinearGradient(0,edge,0,fold)
   tint.addColorStop(0,'rgba(53,27,3,'+.36*lift+')')
   tint.addColorStop(1,'#63400f00');c.fillStyle=tint;c.fill()
  }
  slice(fold,540-fold,fold,540-fold)
  c.fillStyle='rgba(48,19,2,'+lift*.24+')';c.fillRect(0,fold,360,1+lift*5)
 }
 if(k){
  c.fillStyle='#86502622';c.fillRect(l,edge,360*r,2*b)
 }
 c.restore()
 return [x,y+180*k*scale,scale]
}
function noise(rate,sec,events){
 let buf=new AudioBuffer({sampleRate:rate,length:round(rate*sec),numberOfChannels:1}),
 a=buf.getChannelData(0),r=32
 for(let [at,d,paper] of events){
  let prev=0,low=0
  for(let j=0;j<rate*d;j++){
   let t=j/rate,b=(r=r*16807%2147483647)/1073741824-1
   low+=.25*(b-low)
   let f=paper?low*(.45+.24*sin(47*t)+.13*sin(119*t)+1.7*Math.exp(-100*Math.abs(t-d*.71))):
    (b-prev)*(.03+.016*sin(103*t)+.009*sin(344*t))
   a[round(at*rate)+j]+=max(-.94,min(.94,f))*min(1,t*200,(d-t)*80)
   prev=b
  }
 }
 return buf
}
let sound=[]
function hush(){G.close(ac);ac=null;G.loud(false)}
function listen(){
 if(muted)return
 try{
  if(!ac){
   ac=new AudioContext()
   ac.onstatechange=()=>{if(ac?.state==='interrupted')hush()}
  }
  ac.resume().catch(()=>{})
 }catch{}
}
function play(i,delay=0){
 if(!ac||muted||(!i&&ac.state!=='running'))return
 let s=ac.createBufferSource(),d=i ? .52 : .065
 s.buffer=sound[i]??=noise(48000,d,[[0,d,i]])
 s.connect(ac.destination);s.start(ac.currentTime+delay)
}
mute.onclick=()=>{
 muted=!muted;mute.textContent=muted?'sin sonido':'con sonido'
 mute.setAttribute('aria-pressed',muted)
 if(muted)hush();else{G.loud(true);listen()}
}
function draw(){
 cancelAnimationFrame(frame)
 if(job||document.hidden)return
 let c=el.getContext('2d'),w=el.width,h=el.height,z=mode==3?n+1:min(n,2),edit=mode==2
 if(mode==0||mode==4)z=0
 if(anim){
  let t=(now()-anim.start)/.74
  if(t>=anim.length){
   anim=null;ui();go.focus({preventScroll:true});return
  }
  z=mode==4?2-t:n+t
  frame=requestAnimationFrame(draw)
 }
 c.clearRect(0,0,w,h)
 sheet(edit?[...list,['',ink]]:list,3,mode==4&&!anim,edit||mode==1)
 map=show(c,w,h,z,edit||mode==1)
}
function resize(){
 if(job)return
 let d=min(2,devicePixelRatio||1)
 el.width=round(el.clientWidth*d);el.height=round(el.clientHeight*d);draw()
}
function pick(){
 let a=ideas[n].split('|'),s
 do{s='una idea · '+part[n]+' de '+a[floor(Math.random()*20)]}while(idea.textContent==s)
 idea.textContent=s
}
idea.onclick=pick
who.onkeydown=e=>{if(e.key=='Enter'&&!e.isComposing)who.blur()}
function amount(){
 let left=cap-ink.length
 well.value=left<(hand?3:4)?0:left/cap
 let jar=$('#jar').style
 jar.setProperty('--ink',color[n])
 jar.setProperty('--level',well.value*100+'%')
 use.disabled=!!hand
 undo.disabled=!!hand||last==null;go.disabled=!ink||!!hand
}
function describe(k,s){
 if(s==sample[k])return ready[k]
 return part[k]+' en '+['azul casi negro','rojo ladrillo','verde botella'][k]+', '+s.split('.').length+' trazos de tinta'
}
function ui(){
 let edit=mode==2,open=mode==4
 for(let b of [$('#row'),again])b.style.visibility=''
 $('#tools').hidden=idea.hidden=!edit
 film.hidden=!open;again.hidden=mode<3||mode==5
 go.textContent=['dibuja la cabeza','toma la pluma',n==2?'desdóblalo':'dobla','envíaselo a alguien','envíalo a las otras dos personas','desdóblalo'][mode]
 go.disabled=false
 let by=list[n-1]?.[0]||'alguien'
 intro.textContent=['tres personas. una hoja de papel.',by+' ya hizo su parte · '+part[n-1]+'. te toca · '+part[n]+'.',
 n==0?'dibuja la cabeza. llega hasta las dos marcas.':n==1?'une el cuello con las dos marcas.':'ponle piernas. los zapatos son opcionales.',
 'solo se verá el borde.','pero mira quién anda por aquí.','aquí están las tres partes.'][mode]
 let text=mode==0||open?list.map(([a,s],k)=>(a||'alguien')+' dibujó '+describe(k,s)+'.').join(' '):intro.textContent
 if(n&&n<3&&(mode==1||edit)){
  let xs=paths(list[n-1][1]).flat().filter(q=>q[1]>168).map(q=>q[0])
  text+=xs.length?' la tinta llega al doblez entre el '+round(min(...xs)/3.6)+' y '+round(max(...xs)/3.6)+' % del ancho.':' no hay tinta en el doblez.'
 }
 el.setAttribute('aria-label',text)
 if(open)$('#spoken').textContent=text
 else $('#spoken').textContent=''
 if(edit){
  use.textContent='usar '+ready[n]
  pick();amount()
 }
 resize()
}
function load(fresh=false){
 anim=hand=file=null;job?.abort();job=null
 again.disabled=film.disabled=false;film.textContent='en video'
 info.textContent=who.value=ink='';box.hidden=true;last=null
 n=0;mode=0;list=sample.map(s=>['',s])
 try{
  if(fresh)return
  if(location.hash||location.pathname.includes('/you')){
   let data=G.read()
   if(!Array.isArray(data)||!data.length||data.length>3)throw 0
   let a=data.map(r=>{
    if(!Array.isArray(r)||r.length!=2)throw 0
    let [by,s]=r
    if(typeof s!='string'||s.length>cap)throw 0
    paths(s)
    return [name(by),s]
   })
   list=a;n=a.length;mode=n==3?5:1
  }
 }catch{info.textContent="falta parte del enlace. igual hay regalo."}
 finally{ui()}
}
function begin(){
 listen();mode=2;info.textContent=''
 if(!n)list=[]
 ui();idea.focus({preventScroll:true})
}
function next(){
 listen()
 if(mode<2)return begin()
 if(mode==3||mode==4)return G.send(base+G.write(list),{info,box})
 if(mode==2)list.push([name(who.value),ink])
 mode=n<2?3:4
 info.textContent='';who.blur()
 if(!calm.matches)anim={start:now(),length:mode==4?2:1}
 play(1);if(mode==4)play(1,.74)
 go.disabled=true;$('#tools').hidden=idea.hidden=true
 if(!anim)ui()
 else{
  again.hidden=false;film.hidden=mode!==4
  if(mode===4)go.textContent='envíalo a las otras dos personas'
  const controls=[$('#row'),again]
  for(let b of controls)b.style.visibility='hidden'
  resize()
 }
}
let tap
go.ontouchstart=e=>{tap=e.touches.length===1?e.touches[0]:null}
go.ontouchcancel=()=>{tap=null}
go.addEventListener('touchend',e=>{
 let a=tap,b=e.changedTouches[0];tap=null
 if(!a||e.touches.length||!e.cancelable||a.identifier!==b.identifier)return
 if(Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)>12||document.elementFromPoint(b.clientX,b.clientY)!==go)return
 e.preventDefault()
 if(!go.disabled)next()
},{passive:false})
go.onclick=next
again.onclick=()=>{history.pushState(null,'','/folded/');load(true);begin()}
use.onclick=()=>{
 if(ink==sample[n])return
 last=[ink,last];ink=sample[n];info.textContent=ready[n];amount();draw()
}
undo.onclick=()=>{[ink,last]=last;info.textContent='';amount();draw()}

// Keep corners. A nearly straight run can spend one point on its way.
let tick=0
function point(e,first){
 let r=el.getBoundingClientRect(),[l,t,d]=map,
 x=round(((e.clientX-r.left)*el.width/r.width-l)/d),
 y=round(((e.clientY-r.top)*el.height/r.height-t)/d)
 let outside=!first&&(x<0||x>360||y<(n?-12:0)||y>180)
 if(first||outside||e.type==='pointerup'){
  function snap(Y,pair){
   for(let X of pair)if(hypot(x-X,y-Y)<=12){x=X;y=Y;break}
  }
  if(n<2)snap(180,n?[129,231]:[152,208])
  if(n){
   let xs=paths(list[n-1][1]).flat().filter(q=>q[1]>168).map(q=>q[0])
   xs.sort((a,b)=>Math.abs(x-a)-Math.abs(x-b))
   snap(0,xs.length?xs:n===1?[152,208]:[129,231])
  }
 }
 if(first&&(x<0||x>360||y<(n?-12:0)||y>180))return
 if(first)who.blur()
 x=round(360*cl(x/360));y=round(180*cl(y/180))
 let h=hand,v=0,cut=0
 if(!first){
  let u=x-h.x,w=y-h.y,len=hypot(u,w)
  if(len<2){if(outside)up();return}
  v=len/max(1,e.timeStamp-h.t)
  if(h.u!=null&&u*h.u+w*h.w>0&&Math.abs(u*h.w-w*h.u)<1.2*len&&hypot(h.u,h.w)<18){
   cut=3;u+=h.u;w+=h.w
  }
  h.u=u;h.w=w
 }
 let word=(first&&ink?'.':'')+pack(x,y,round(3/(1+v*3)))
 if(ink.length+word.length-cut>cap){info.textContent='se acabó la tinta. deshaz o dobla.';up();return}
 if(first){last=[ink,last];info.textContent='';hand=h={id:e.pointerId};el.setPointerCapture(h.id)}
 h.x=x;h.y=y;h.t=e.timeStamp
 ink=ink.slice(0,ink.length-cut)+word
 if(now()>tick){play(0);tick=now()+.045}
 if(outside)return up()
 amount();cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)
}
el.onpointerdown=e=>{
 if(mode==2&&!hand&&e.isPrimary&&!e.button){
  e.preventDefault();point(e,true)
 }
}
el.onpointermove=e=>{
 if(hand?.id!==e.pointerId)return
 let a=e.getCoalescedEvents?.()
 for(let q of a?.length?a:[e]){
  if(!hand)break
  point(q,false)
 }
}
function up(e){
 if(!hand||e&&hand.id!=e.pointerId)return
 if(e?.type=='pointerup')point(e,false)
 hand=null;amount();if(!well.value)info.textContent='se acabó la tinta. deshaz o dobla.';draw()
}
el.onpointerup=e=>{if(e.isPrimary&&mode===2)listen();up(e)}
el.onpointercancel=el.onlostpointercapture=up
el.onclick=()=>{if(mode==4||!mode)G.bigger(el.getAttribute('aria-label'))}

const F=window.FOLDED={
 seconds:10,
 draw(c,t,w,h){
  let b=c.createRadialGradient(.6*w,h,0,.6*w,h,h*1.1)
  b.addColorStop(0,'#594b78');b.addColorStop(1,'#141b2c')
  c.save();c.resetTransform();c.fillStyle=b;c.fillRect(0,0,w,h)
  let z=0,f=0
  for(let i of [0,1,2]){
   let u=t-i*2.35
   f+=cl((u-.25)/1.55)
   if(i<2)z+=cl((u-1.85)/.5)
  }
  z-=2*cl((t-6.8)/1.6)
  sheet(list,f,t>=8.4,false)
  c.translate(w*.06,h*.05);show(c,w*.88,h*.9,z);c.restore()
 },
 async sound(rate){
  let events=[]
  list.forEach(([,s],i)=>{
   let x=.25+2.35*i
   for(let l of s.split('.')){
    let d=1.55*(l.length+1)/(s.length+1)
    events.push([x,d*.92,false]);x+=d
   }
  })
  for(let t of [1.85,4.2,6.8,7.6])events.push([t,.5,true])
  return noise(rate,10,events)
 }
}
const opts={width:1080,height:1350,fps:30,bitrate:4e6}
let movie
import('/weightless/movie.js').then(async m=>{
 if((await m.canFilm({...opts,sound:{sampleRate:48000,numberOfChannels:1}})).ok)movie=m
}).catch(()=>{})
film.onclick=async()=>{
 if(file){
  if(navigator.canShare?.({files:[file]})&&matchMedia('(pointer:coarse)').matches){
   try{await navigator.share({files:[file]})}catch{}
  }else{
   let a=document.createElement('a')
   a.href=URL.createObjectURL(file);a.download=file.name;a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),60000)
  }
  return
 }
 if(!movie){info.textContent='aquí todavía no hay video. el enlace sigue funcionando.';return}
 const id=job=new AbortController()
 again.disabled=film.disabled=true;film.textContent='0%';info.textContent=''
 try{
  let m=await movie.film({...opts,seconds:10,signal:id.signal,sound:await F.sound(48000),
   draw:(c,t)=>F.draw(c,t,1080,1350),onProgress:q=>{if(job===id)film.textContent=round(q*100)+'%'}})
  if(job===id)file=new File([m.blob],'folded.mp4',{type:'video/mp4'})
 }catch{if(job===id)info.textContent='aquí no hay video. prueba con el enlace.'}
 finally{
  if(job===id){
   job=null;film.textContent=file?'enviar el video':'en video'
   again.disabled=film.disabled=false;resize()
  }
 }
}
G.nap(()=>{up();hush();cancelAnimationFrame(frame)},gap=>{if(anim)anim.start+=gap;resize()})
window.onhashchange=()=>load()
new ResizeObserver(resize).observe(el)
load()
document.fonts?.load('400 14px Jost').then(resize,resize)
})()
