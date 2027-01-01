/* A letter with a wax seal that can’t be opened before its time. The lock is a paper one, and the page says so: pointcast.xyz/notyet/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,C=$('canvas'),go=$('#go'),W=$('#write'),V=$('#film'),T=$('#time'),info=$('#status'),box=$('#link'),M=$('#mute'),D=$('dialog'),F=$('form')
const [to,msg,by,when,date,event,wax,mark,cancel]=F.elements
const {min,max,sin,cos,PI,exp}=Math,cl=x=>max(0,min(1,x)),E=x=>cl(x)**2*(3-2*cl(x)),now=()=>performance.now()/1000
const colors=['#ae2c32','#235c84','#196345','#8b4272','#cc7126','#423a68']
const icons=['M0-15L4-5 15-5 6 2 9 13 0 7 -9 13 -6 2 -15-5 -4-5Z','M-16 3Q-5-14 16 2Q-7-4 0 6Q8 12 16 6Q6 20-16 3','M-10 11Q-17-9 12-14Q15 7-6 11L6-7Z','M-17-9Q-6-9 0 0Q6-11 18-9Q7-5 0 10Q-6-3-17-9','M6-14A15 15 0 1 0 14 7Q-7 11 6-14']
let opened,layout,data,mode,file,job,ac,hand,start,raf,angle,turn,lit=0,warm=0,scale,muted=false
const calm=matchMedia('(prefers-reduced-motion:reduce)'),tile=document.createElement('canvas')
tile.width=tile.height=160
let g=tile.getContext('2d')
for(let i=0;i<7000;i++){
 g.fillStyle=i%2?'#703f1711':'#ffffff21'
 g.fillRect(i*73%160,80+80*sin(i*53),1+i%3,.7)
}
function scene(c,w,h,a,t,hot,light=0,tilt=0,press=0){
 let [name,s,from,,j,k]=data,S=min(w/360,h/(260+180*E(t/1.6))),ink='#322740',red=colors[j]
 const save=()=>c.save(),pop=()=>c.restore(),at=(x,y)=>c.translate(x,y)
 function grad(y,z,...cols){
  let b=c.createLinearGradient(-50,y,35,z)
  cols.forEach((v,i)=>b.addColorStop(i/(cols.length-1),v))
  return b
 }
 function box(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
 function path(d,f){c.fillStyle=f;c.fill(new Path2D(d))}
 function text(v,y,z,m=274,f=ink,x=0){
  c.font='italic '+z+'px Georgia,serif';c.direction=G.way(v)
  c.fillStyle=f;c.fillText(v,x,y,m)
 }
 function shadow(d){c.shadowColor='#170e1c88';c.shadowBlur=S*d;c.shadowOffsetY=S*d*.6}
 const grain=c.createPattern(tile,'repeat'),paper=grad(-180,190,'#fff9df','#ead2aa')
 save()
 at(w/2,h/2);c.scale(S,S);c.textAlign='center'
 let bg=c.createRadialGradient(-45,-60,10,0,0,235)
 bg.addColorStop(0,'rgb('+[81+99*light,64+55*light,90-18*light].join(',')+')');bg.addColorStop(1,'#141b2c')
 box(-w/S,-h/S,2*w/S,2*h/S,bg)
 if(t<0&&t>=-4&&h/S>360)text(t<-1.4?'todavía no.':"ya es hora.",154,18,280,'#fff8e8')
 let flip=cos(a*PI),q=E(t/.25),rise=E((t-.2)/.72),out=E((t-.54)/1.16),un=E((t-1.25)/1.15)
 c.rotate((-.052+tilt)*(1-out))
 c.transform(max(.012,Math.abs(flip)),.15*sin(PI*a),0,1,0,0)
 function note(){
  let l=78+118*un
  shadow(14);box(-151,-l,302,2*l,paper);shadow(0)
  box(-151,-l,302,2*l,grain)
  if(!un)return
  save();c.beginPath();c.rect(-150,-l,300,2*l);c.clip()
  c.strokeStyle='#ae794c88';c.strokeRect(-141,-185,282,370)
  c.globalAlpha=E(un*3)
  text(name,-146,24)
  text(from,162,23)
  let z=24,lines
  if(layout)[z,lines]=layout
  else do{
   c.font=--z+'px Georgia,serif';lines=[]
   let r=''
   for(let x of (s.split('\n').length>7?s.replace(/\s+/g,' '):s).split(/(\s+)/)){
    if(c.measureText(r+x).width>256&&r){lines.push(r.trim());r=''}
    for(let b of G.letters(x)){
     if(b==='\n'||c.measureText(r+b).width>256){lines.push(r.trim());r=''}
     if(b!=='\n')r+=b
    }
   }
   lines.push(r.trim())
  }while(lines.length*z*1.32>246&&z>9)
  layout=[z,lines];c.font=z+'px Georgia,serif';c.fillStyle=ink
  lines.forEach((v,i)=>{c.direction=G.way(v);c.fillText(v,0,6+(i-(lines.length-1)/2)*z*1.32,256)})
  for(let y of [-78,78])box(-151,y,302,1,'#8b60352a')
  pop()
 }
 save()
 at(0,(235+h/S/2)*out)
 shadow(18)
 box(-158,-96,316,192,flip<0?'#ab815e':paper)
 shadow(0)
 const flap='M-158-96L-9 24Q0 31 9 24L158-96Z'
 function lid(){
  save();at(0,-96);c.scale(1,cos(PI*rise));at(0,96)
  shadow(6);path(flap,rise>.5?'#ceab7d':grad(-96,35,'#fff9df','#e2bf91'));shadow(0)
  if(rise<.5)text(from?'de '+from:'',-51,17,136)
  pop()
 }
 if(flip<0){
  if(rise>=.5)lid()
  if(t>.54){at(0,-(235+h/S/2)*out);note();at(0,(235+h/S/2)*out)}
  path('M-158-96L0 22L158-96V96H-158Z','#e2c394')
  shadow(4);path('M-158 96L0-18L158 96',paper);shadow(0)
  if(rise<.5)lid()
 }else{
  box(87,-82,58,63,'#b58b56')
  box(90,-79,52,57,'#325366')
  path('M94-28L113-56L124-41L131-48L139-28','#dab17c')
  path('M130-67a6 6 0 1 1 0 .1','#ffe7a3')
  for(let y of [-52,-47,-42])box(57,y,56,1,'#48313b99')
  text(name||'tú',20,42)
  box(-84,37,168,.7,'#ae794c')
 }
 box(-158,-96,316,192,grain)
 if(light){
  c.globalAlpha=light*.58;box(-158,-96,316,192,'#ffbd54')
  for(let i=0;i<460;i++)box(-113+i*41%221,-54+i%7*18+2*sin(i),3,3+3*cos(i*7),'#63280040')
  c.globalAlpha=1
 }
 if(flip<0&&q<1){
  at(0,13)
  let r=1-.13*max(0,press)
  c.scale(r,r)
  for(let side of [-1,1]){
   save()
   at(side*20*q,14*q);c.rotate(side*q)
   c.beginPath();c.moveTo(-2,-70);c.lineTo(4,-8);c.lineTo(-4,0);c.lineTo(3,5);c.lineTo(-4,70);c.lineTo(side*70,70);c.lineTo(side*70,-70);c.clip()
   c.globalAlpha=1-q
   shadow(7+hot*10)
   if(hot)c.shadowColor='rgba(255,143,35,'+hot+')'
   c.fillStyle=grad(-25,29,'#ffcb82',red,red,'#421626')
   c.beginPath()
   for(let i=0;i<81;i++){
    let b=i*PI/40,r=34+1.4*cos(7*b)+sin(11*b)
    c.lineTo(r*cos(b),r*sin(b))
   }
   c.fill();shadow(0)
   c.beginPath();c.arc(0,0,26,0,7);c.fillStyle=red;c.fill()
   c.strokeStyle=grad(-24,26,'#260f22aa','#ffe2a59c');c.lineWidth=3;c.stroke()
   if(press>=0)for(let f of ['#ffdb9999','#340d2099']){
    at(0,-1.4)
    if(k===5)text(G.letters(from||name||'n')[0],11,29,30,f)
    else path(icons[k],f)
   }
   pop()
  }
 }
 pop();pop()
}
function audio(R,events,d){
 let b=new AudioBuffer({length:R*d,sampleRate:R}),x=b.getChannelData(0),r=73
 for(let [at,k] of events){
  let low=0
  for(let i=0;i<R*.62;i++){
   let t=i/R,h=(r=r*16807%2147483647)/1073741824-1
   low+=.32*(h-low)
   let y=k==2?(.63*h+.28*sin(t*3200))*exp(-92*t)+.37*sin(t*940)*exp(-27*t)+.45*h*exp(-130*Math.abs(t-.046)):
    (k?(.2*h+.36*low)*exp(-10*t):low*.39*sin(t*31)*sin(t*5)**2)
   x[Math.round(at*R)+i]+=.72*y
  }
 }
 return b
}
const track=[[1.5,0],[2.65,1],[4,2],[4.3,0],[4.98,0],[5.69,0]]
const N=window.NOTYET={
 seconds:11,sound:r=>audio(r,track,11),
 draw(c,t,w,h){
  scene(c,w,h,E(t-1.35),t-4,E(t-2.6),0,.05*sin(t*2),E((t-3.74)*5))
 }
}
const sounds=[0,1,2].map(i=>audio(48000,[[0,i]],1))
function hush(){G.close(ac);ac=null;G.loud(false)}
function play(i,delay=0){
 if(muted)return
 try{
  ac??=new AudioContext()
  ac.onstatechange=()=>{if(ac?.state==='interrupted')hush()}
  ac.resume().catch(()=>{})
  let b=ac.createBufferSource()
  b.buffer=sounds[i];b.connect(ac.destination);b.start(ac.currentTime+delay)
 }catch{}
}
M.onclick=()=>{
 muted=!muted;M.textContent=muted?'sin sonido':'con sonido'
 if(muted)hush();else{G.loud(true);play(0)}
}
let sample,ready,promise,closing,pressed=0
function clock(){
 let v=data[3],ms=new Date(v)-Date.now()
 promise=v[0]==='!'
 let ok=!promise&&ms<=0
 if(!ready&&ok)warm=now()
 ready=ok
 if(mode)return
 let m=Math.ceil(ms/60000),h=Math.floor(m/60)
 const unit=(x,s)=>x+' '+s+(x===1?'':'s')
 let left=m<=1?unit(Math.ceil(ms/1000),'segundo'):h>=48?unit(Math.floor(h/24),'día')+(h%24?', '+unit(h%24,'hora'):'')+(m%60?', '+unit(m%60,'minuto'):''):h?unit(h,'hora')+' y '+unit(m%60,'minuto'):unit(m,'minuto')
 let line=promise?v.slice(1):ok?"ya es hora.":'todavía no. '+left+'.'
 if(T.textContent!==line){
  if(!ok&&info.textContent==='el sello está tibio.')info.textContent=''
  if(ok&&T.textContent.startsWith('todavía no.'))info.textContent='el sello está tibio.'
  T.textContent=line
 }
 if(!hand||ready)go.textContent=angle<.5?'dale la vuelta':promise?'mantén pulsado para prometer':ok?'rompe el sello':'dale la vuelta'
}
function ui(){
 shake.hidden=!!mode||!window.DeviceMotionEvent||!matchMedia('(pointer:coarse)').matches||!!window.ondevicemotion
 V.hidden=mode!==2
 W.textContent=mode===1||mode===2?'editar':sample?'escribe una carta':'escribe tu respuesta'
 T.textContent=['','presiona el lacre.','sellada. '+(data[3][0]=='!'?data[3].slice(1):data[3].replace('T',' · ')+' según su reloj')+". el video se abre enseguida.",''][mode]
 go.textContent=['','presiona el sello','enviar','guardar'][mode]
 C.setAttribute('aria-label',mode===3?data.slice(0,3).join('. '):'para '+(data[0]||'tú')+'. arrastra para girar. mantén pulsado para ver a contraluz.')
 clock();paint()
}
function paint(){
 cancelAnimationFrame(raf)
 if(job||document.hidden)return
 let t=now(),f=0,moving=false,h=hand,u=h?t-h.t:0
 if(turn){
  let z=E((t-turn.t)/.62)
  angle=turn.a+(turn.b-turn.a)*z
  if(z===1){turn=null;clock()}else moving=true
 }
 if(start){
  f=calm.matches?3:t-start
  if(f>=2.45){opened=now();mode=3;start=null;go.disabled=W.disabled=false;ui();return}
  moving=true
 }
 if(closing){
  f=2.46-(t-closing)*2
  if(f<=.18)closing=0
  else moving=true
 }
 let hot=ready&&!mode?E((t-warm)*1.6):0
 if(!mode&&ready&&hot<1)moving=true
 let lamp=h&&!h.drag&&!h.seal&&!mode
 let l=lamp?E((u-.32)*2):0
 if(lamp&&u<.85||h?.seal&&u<1.3)moving=true
 if(h?.seal&&promise&&u>=1.2)go.textContent='suelta'
 if(l&&!lit&&ac?.state==='running')play(1)
 lit=l
 scene(C.getContext('2d'),C.width,C.height,angle,mode===3?3:start||closing?f:-5,hot,l,h?.tilt||0,mode===1?-1:h?.seal?cl(u):E((pressed-t)*4))
 if(moving||t<pressed)raf=requestAnimationFrame(paint)
}
function flip(b,delay=0){
 turn={a:angle,b,t:now()+delay}
 if(calm.matches){turn=null;angle=b;clock()}
 paint()
}
function size(){
 let d=min(2,devicePixelRatio,1800/max(C.clientWidth,C.clientHeight))
 C.width=C.clientWidth*d;C.height=C.clientHeight*d
 scale=min(C.clientWidth/360,C.clientHeight/260)
 paint()
}
new ResizeObserver(size).observe(C)
function tick(){
 clearTimeout(tick.id)
 if(document.hidden)return
 if(!mode&&!start){
  let r=ready
  clock()
  if(r!==ready)paint()
 }
 tick.id=setTimeout(tick,1000-Date.now()%1000)
}
document.addEventListener('visibilitychange',tick)
tick.id=setTimeout(tick,1000-Date.now()%1000)
function crack(){
 clock()
 if(mode===1){closing=0;mode=2;pressed=now()+.27;play(1);ui();return}
 if(mode||start||!ready&&!promise)return
 info.textContent='';turn=null;angle=1;start=now();go.disabled=W.disabled=true
 track.slice(2).forEach(([t,i])=>play(i,t-4))
 paint()
}
function down(e){
 if(hand||!e.isPrimary||e.button||start||mode>1)return
 let r=C.getBoundingClientRect(),x=e.clientX,y=e.clientY
 if(!mode)clock()
 let seal=this===go||angle>.8&&Math.hypot(x-r.left-r.width/2,y-r.top-r.height/2-13*scale)<45*scale
 turn=null
 hand={id:e.pointerId,x,y,t:now(),a:angle,seal:seal&&(mode||promise||ready)}
 this.setPointerCapture(e.pointerId)
 paint()
}
C.onpointerdown=down
C.oncontextmenu=e=>e.preventDefault()
C.onpointermove=e=>{
 let h=hand
 if(h?.id!==e.pointerId||mode)return
 let x=e.clientX-h.x,y=e.clientY-h.y
 if(Math.hypot(x,y)>9)h.drag=true
 if(!h.drag)return
 h.seal=false
 h.tilt=calm.matches?0:cl(y/260+.5)*.35-.175
 angle=cl(h.a+(h.a<.5?1:-1)*Math.abs(x)/150)
 if(ac?.state==='running'&&Math.abs(e.movementX)>13&&now()>(h.r||0)){play(0);h.r=now()+.35}
 paint()
}
function up(e){
 let h=hand
 if(h?.id!==e.pointerId)return
 hand=null
 if(e.type==='pointerup'){
  if(h.seal){
   if(mode||!promise||now()-h.t>=1.2)return crack()
   info.textContent='mantén pulsado un poco más.'
   setTimeout(()=>{if(info.textContent==='mantén pulsado un poco más.')info.textContent=''},1600)
  }else if(!mode){
   play(lit?1:0)
   if(!lit)return flip(h.drag?+(angle>.5):+(angle<.5))
  }
 }
 if(!mode)flip(+(angle>.5));else paint()
}
for(let b of [go,C])b.onpointerup=b.onpointercancel=b.onlostpointercapture=up
go.onpointerdown=function(e){if(!mode&&promise&&angle>=.5)down.call(this,e)}
C.onclick=e=>{
 if(mode===3&&now()-opened>.35)G.bigger(data.slice(0,3).join('\n'))
 else if(!e.detail&&!start&&!mode)flip(+(angle<.5))
}
C.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();C.click()}}
for(let [b,s] of [[when,"al dar las doce en fin de año|en una fecha|cuando pase algo"],[wax,'rojo|azul|pino|rosa|miel|violeta'],[mark,'estrella|ola|hoja|pájaro|luna|inicial']])
 for(let v of s.split('|'))b.add(new Option(v))
when.onchange=()=>{
 for(let [b,i] of [[date,1],[event,2]]){
  b.hidden=b.disabled=when.selectedIndex!==i;b.required=!b.hidden
 }
}
when.onchange();G.fit(D)
cancel.onclick=()=>D.close()
let year
W.onclick=()=>{
 hand=null
 if(!year||!msg.value)year=new Date(Date.now()-13*3600000).getUTCFullYear()+1
 when.options[0].text='medianoche allá · 1 de enero de '+year
 when.options[1].text='fecha y hora de donde esté'
 D.showModal();to.focus()
}
F.onsubmit=e=>{
 e.preventDefault()
 let i=when.selectedIndex,v=i===2?'!'+event.value.trim():i?date.value:year+'-01-01T00:00'
 if(!msg.value.trim())return msg.focus()
 if(v==='!')return event.focus()
 if(i===1&&v.length!==16)return date.focus()
 D.close()
 data=[to.value.trim(),msg.value.trim(),by.value.trim(),v,wax.selectedIndex,mark.selectedIndex]
 reset(1);play(0)
}
function reset(m){
 job?.abort();layout=job=file=start=turn=hand=null;mode=m
 closing=m&&!calm.matches?now():0;ready=false;angle=m?1:0
 go.disabled=W.disabled=V.disabled=false
 info.textContent='';V.textContent='en video';box.hidden=true
 ui()
 if(!m&&!calm.matches)flip(1,1.65)
}
function load(){
 sample=true;D.close();F.reset();when.onchange()
 data=['tú','te guardé el primer minuto de calma del año.','sam','2000-01-01T00:00',0,0]
 reset(0)
 if(!location.hash&&!location.pathname.includes('/you'))return
 try{
  let a=G.read(),v=a[3]
  if(!Array.isArray(a)||a.length!==6||![24,240,24,49].every((l,i)=>typeof a[i]==='string'&&a[i].length<=l)||!a[1].trim()||!a.slice(4).every(x=>Number.isInteger(x)&&x>=0&&x<6))throw 0
  if(v[0]==='!'?!v.slice(1).trim():v.length!==16||new Date(v+'Z').toISOString().slice(0,16)!==v)throw 0
  sample=false;data=a;reset(0)
 }catch{info.textContent="falta parte del enlace. igual hay regalo."}
}
async function send(f){
 try{if(navigator.canShare?.({files:[f]}))return await navigator.share({files:[f]})}
 catch(e){if(e.name==='AbortError')return}
 let a=document.createElement('a')
 a.href=URL.createObjectURL(f);a.download=f.name;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
go.onclick=e=>{
 if(mode===3){
  let b=document.createElement('canvas')
  b.width=1080;b.height=1350
  N.draw(b.getContext('2d'),10,1080,1350)
  const bytes=Uint8Array.from(atob(b.toDataURL().split(',')[1]),x=>x.charCodeAt(0))
  b.width=0
  return send(new File([bytes],'letter.png',{type:'image/png'}))
 }
 if(mode===2)return G.send(location.origin+'/es/notyet/you/#'+G.write(data),{info,box})
 if(!mode&&turn&&go.textContent==='dale la vuelta'){play(0);return flip(turn.b)}
 if(!mode)clock()
 if(!mode&&(angle<.5||!ready&&!promise)){play(0);return flip(+(angle<.5))}
 if(mode||!promise||!e.detail&&confirm('¿lo prometes?'))crack()
}
let shake=$('#shake'),last=0
shake.onclick=async()=>{
 play(0)
 try{
  if(DeviceMotionEvent.requestPermission&&await DeviceMotionEvent.requestPermission()!=='granted')return
  window.ondevicemotion=e=>{
   let a=e.acceleration
   if(a&&!mode&&!document.hidden&&now()>last&&Math.hypot(a.x,a.y,a.z)>13){
    last=now()+.5
    if(ac?.state==='running')play(0)
    if(!hand&&!start)flip(+(angle<.5))
   }
  }
 }catch{}finally{shake.hidden=true}
}
let movie
const opts={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{
 if((await m.canFilm({...opts,sound:true})).ok)movie=m
}).catch(()=>{})
V.onclick=async()=>{
 if(file)return send(file)
 if(!movie){info.textContent='aquí todavía no hay video. el enlace funciona.';return}
 let id=job=new AbortController()
 V.disabled=W.disabled=go.disabled=true
 V.textContent='0%';info.textContent=''
 try{
  let r=await movie.film({...opts,seconds:11,sound:N.sound(48000),signal:id.signal,
   draw:(c,t)=>N.draw(c,t,1080,1350),
   onProgress:q=>{if(job===id)V.textContent=Math.round(q*100)+'%'}})
  if(job===id)file=new File([r.blob],'letter.mp4',{type:'video/mp4'})
 }catch{if(job===id)info.textContent='prueba con el enlace.'}
 finally{
  if(job===id){
   job=null;V.textContent=file?'enviar el video':'en video'
   V.disabled=W.disabled=go.disabled=false;size()
  }
 }
}
G.nap(()=>{hush();hand=null;cancelAnimationFrame(raf)},gap=>{
 if(start)start+=gap
 if(turn)turn.t+=gap
 if(closing)closing+=gap
 clock();size()
})
window.onhashchange=load
load()
document.fonts.load('400 17px Jost').then(size,size)
})()
