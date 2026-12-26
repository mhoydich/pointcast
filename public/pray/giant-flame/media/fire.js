(()=>{
'use strict'
const $=q=>document.querySelector(q),c=$('canvas'),a=$('audio'),sound=$('#sound'),pause=$('#pause'),hint=$('#hint'),dlg=$('dialog')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let movie
let stopped=reduced.matches,resumeAudio=false,paint=()=>{},lost=false
const instruction='Drag to turn · Slide up to stoke'
function audioLabel(){
 sound.textContent=a.paused?'Listen to the fire':'Mute fire'
 sound.setAttribute('aria-pressed',String(!a.paused))
}
async function play(){
 try{await a.play();if(!lost)hint.textContent=instruction}
 catch(e){if(e.name!=='NotAllowedError'&&e.name!=='AbortError')sound.textContent='Retry fire audio'}
}
a.volume=.8
a.onplaying=a.onpause=audioLabel
sound.onclick=()=>{if(a.paused)play();else a.pause()}
if(window.PrayQuiet.active)play()
function playFilm(){
 if(!movie)return
 if(stopped||!window.PrayQuiet.active){movie.pause();return}
 movie.play().catch(e=>{
  if(e.name==='NotAllowedError'){stopped=true;pause.textContent='Resume'}
 })
}
function sync(){
 playFilm()
 pause.textContent=stopped?'Resume':'Pause'
 paint()
}
pause.onclick=()=>{stopped=!stopped;sync()}
reduced.addEventListener?.('change',()=>{stopped=reduced.matches;sync()})
$('#info').onclick=()=>dlg.showModal()
$('#close').onclick=()=>dlg.close()
document.addEventListener('pray:visibility',()=>{
 playFilm();if(!window.PrayQuiet.active){resumeAudio=!a.paused;a.pause()}
 else{if(resumeAudio)play();paint()}
})
let angle=.7,turn=.7,heat=0,target=0,start=null,t=3
c.onpointerdown=e=>{
 if(!e.isPrimary)return
 start={x:e.clientX,y:e.clientY,a:turn,id:e.pointerId}
 c.setPointerCapture(e.pointerId)
 if(!sound.hasAttribute('aria-pressed')&&a.paused)play()
}
c.onpointermove=e=>{
 if(start?.id!==e.pointerId)return
 turn=start.a+(e.clientX-start.x)*6/innerWidth
 target=Math.min(1,Math.max(-1,(start.y-e.clientY)*3/innerHeight))
 paint()
}
c.onpointercancel=c.onpointerup=c.onlostpointercapture=e=>{if(start?.id===e.pointerId){start=null;target=0;paint()}}
c.onkeydown=e=>{
 if(!e.key.startsWith('Arrow'))return
 e.preventDefault()
 if(e.key==='ArrowRight')turn+=.32
 if(e.key==='ArrowLeft')turn-=.32
 if(e.key==='ArrowUp'||e.key==='ArrowDown')target=Math.max(-1,Math.min(1,target+(e.key==='ArrowUp'?.25:-.25)))
 paint()
}
function fallback(){
 if(lost)return
 lost=true;c.hidden=true
 hint.textContent='A quiet minute by the fire'
 movie=document.createElement('video')
 movie.muted=true;movie.defaultMuted=true;movie.loop=true;movie.playsInline=true
 movie.onloadeddata=()=>{movie.className='ready'}
 movie.onerror=()=>{movie.hidden=true;pause.hidden=true;hint.textContent='Still fire · Original campfire audio'}
 movie.src='./media/coals.mp4'
 c.after(movie);sync()
}
c.addEventListener('webglcontextlost',fallback)
async function boot(){
 const gl=c.getContext('webgl2',{alpha:false,antialias:false,depth:false})
 if(!gl)return fallback()
 const src=await (await fetch('./media/fire.frag')).text()
 const program=gl.createProgram()
 function compile(type,source){
  const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
  gl.attachShader(program,shader)
 }
 compile(gl.VERTEX_SHADER,'#version 300 es\nvoid main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}')
 compile(gl.FRAGMENT_SHADER,src)
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 const u=k=>gl.getUniformLocation(program,k)
 let seed=83427
 function noise(n){
  const b=new Uint8Array(n)
  for(let i=0;i<n;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;b[i]=seed>>>24}
  return b
 }
 for(const [slot,type] of [gl.TEXTURE_2D,gl.TEXTURE_3D].entries()){
  gl.activeTexture(gl.TEXTURE0+slot);gl.bindTexture(type,gl.createTexture())
  gl.texParameteri(type,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
  gl.texParameteri(type,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
  if(slot)gl.texImage3D(type,0,gl.R8,64,64,64,0,gl.RED,gl.UNSIGNED_BYTE,noise(64**3))
  else gl.texImage2D(type,0,gl.R8,256,256,0,gl.RED,gl.UNSIGNED_BYTE,noise(65536))
  gl.uniform1i(u(slot?'volume':'grain'),slot)
 }
 const size=u('size'),time=u('time'),view=u('angle'),lift=u('lift')
 let pixels=395000,last=0,request=0,slow=0
 function resize(){
  const ratio=Math.min(devicePixelRatio,Math.sqrt(pixels/(c.clientWidth*c.clientHeight)))
  c.width=Math.max(1,Math.round(c.clientWidth*ratio));c.height=Math.max(1,Math.round(c.clientHeight*ratio))
  gl.viewport(0,0,c.width,c.height);gl.uniform2f(size,c.width,c.height);paint()
 }
 function frame(ms){
  request=0
  if(lost||!window.PrayQuiet.active){last=0;return}
  if(!stopped&&last&&ms-last<31){paint();return}
  let dt=last?Math.min(.09,(ms-last)/1000):0;last=ms
  if(!stopped){
   t+=dt;slow=Math.max(0,slow+(dt>.061?1:-1))
   if(slow>9&&pixels>100000){pixels*=.6;slow=0;resize()}
  }
  const k=stopped||reduced.matches?1:1-Math.exp(-dt*8)
  angle+=(turn-angle)*k;heat+=(target-heat)*k
  gl.uniform1f(time,t);gl.uniform1f(view,angle);gl.uniform1f(lift,heat)
  gl.drawArrays(gl.TRIANGLES,0,3)
  if(!stopped)paint()
 }
 paint=()=>{if(!request)request=requestAnimationFrame(frame)}
 new ResizeObserver(resize).observe(c)
 resize();sync()
}
boot().catch(e=>{console.error(e);fallback()})
})()
