/* Twenty-four painted places for any day of the year, by Antigravity: a birthday cake in the dark, a robin at a bedroom window, a running track when the lights come on, a back porch with tomatoes, a train a long way off in the rain, a swimming pool at six in the morning, a theater with flowers on the stage, a bench with an umbrella over a paper bag, a house with its windows lit, two chairs on a jetty, a cat on the rooftops, a row of very small socks, a heart on a foggy window, a courtyard with one candle, a packed car before sunrise, a long table under paper lanterns, a wet lane with red lanterns, a rooftop just after sunset, bread and a kettle in the morning, a hill with a small red flag, a telephone in a dark hall, a balcony with dates and a street of lit windows, an empty room with four boxes and a cat in one, and a peony a bumblebee has found. Type a name and it comes to light in the painting, and the phone makes the video itself: pointcast.xyz/painted/
 * The page is by Astra (GPT-6.3) and the paintings and their sounds are by Antigravity, December 26, 2026. The name is never sent: the video is made on the phone or computer that is showing it. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),{letters,way}=GIFT
const v=$('video'),el=$('canvas'),c=el.getContext('2d'),box=$('input'),go=$('#make'),hear=$('#hear'),info=$('#status')
const {min,max,sin,exp,PI}=Math,cl=x=>min(1,max(0,x)),ease=x=>cl(x)**2*(3-2*cl(x))
const cut=s=>letters(s.normalize()).slice(0,24).join(''),who=()=>cut(box.value).trim()||'gente'
const wish=n=>['','feliz cumpleaños,','que te mejores,','bien hecho,','gracias,','pienso en ti,','buena suerte,','felicidades,','lo siento,','qué gusto tenerte en casa,','te extraño,','buenas noches,','hola,','te quiero,','feliz aniversario,','buen viaje,','ven a casa,','feliz año nuevo lunar,','eid mubarak,','buenos días,','tú puedes,','llámame,','ramadan mubarak,','que disfrutes tu casa nueva,','feliz día de las madres,'][n],pale=n=>[2,6,10,12,13,15,19,20,24].includes(n)
const layer=document.createElement('canvas'),m=layer.getContext('2d',{willReadFrequently:true})
layer.width=1080;layer.height=510
const mask=layer.cloneNode(),k=mask.getContext('2d')
let key,dots
function ink(n,s){
 key=n+s
 m.clearRect(0,0,1080,510)
 m.textAlign='center'
 m.fillStyle={2:'#3b3a45',6:'#2f3a45',10:'#3a4653',12:'#3c4742',13:'#45454f',15:'#34424e',19:'#4a4038',20:'#3a4653',24:'#4a4048'}[n]||'white'
 const font=z=>m.font='300 '+z+'px Jost,Futura,"Century Gothic",system-ui,sans-serif'
 function line(a,y){
  m.direction=way(a)
  const b=m.measureText(a)
  m.fillText(a,540,y+(b.actualBoundingBoxAscent-b.actualBoundingBoxDescent)/2,930)
 }
 font(100)
 const width=a=>m.measureText(a).width
 let rows=[s]
 if(width(s)>1110){
  let a=letters(s),i=0,best=1e5
  for(let j=1;j<a.length;j++){
   let cost=max(width(a.slice(0,j).join('')),width(a.slice(j).join('')))+(a[j]===' '?0:270)
   if(cost<best){i=j;best=cost}
  }
  if(i)rows=[a.slice(0,i).join(''),a.slice(i).join('')].map(x=>x.trim())
 }
 let two=rows.length>1,z=min(two?121:222,91500/max(...rows.map(width),1))
 font(z)
 rows.forEach((a,i)=>line(a,two?218+i*144:297))
 const gap=m.measureText(rows[0])
 font(57)
 m.letterSpacing='3px'
 line(wish(n),two?73:217-(gap.actualBoundingBoxAscent+gap.actualBoundingBoxDescent)/2)
 m.letterSpacing='0px'
 k.clearRect(0,0,1080,510);k.drawImage(layer,0,0)
 const data=m.getImageData(0,0,1080,510).data
 dots=[]
 for(let i=0;i<2100;i++){
  const x=i*413%1080,y=i*137%510
  if(data[4*(1080*y+x)+3]>160)dots.push([x,y,i])
 }
}
function draw(c,t,w,h,n,s){
 if(t<=7||t>=11.95)return
 s=cut(s||'').trim()||'gente'
 if(key!==n+s)ink(n,s)
 const day=pale(n),u=(t-7)/1.5,f=ease((11.95-t)/.33)*ease(u*4)
 const hue=['','#ffb84d','#fff3cf','#dff0ff','#ffc266','#ffc77a','#fff0c0','#ffbd70','#ffcb72','#ffc25e','#fff0dc','#dce7ff','#fff3dc','#fff1ee','#ffcf80','#fff1d6','#ffcf78','#ff9a72','#ffd08a','#fff3dc','#fff1e0','#ffd58a','#ffcf80','#ffc56b','#fff0e4'][n]
 const light=n===3||n===11?'#f4faff':'#fff6d8'
 const a=[0,-1,.6,.3,-.4,0,-.8,-1,-.5,-.8,0,-.3,0,0,-.5,.5,-.3,-.6,.6,.7,.4,1,-.5,.8,.4][n]
 const edge=cl(u)*1.58-.16,rtl=way(s)==='rtl'
 const [g,veil]=[0,1].map(()=>m.createLinearGradient(rtl?1080:0,255-a*350,rtl?0:1080,255+a*350))
 for(let i=0;i<=40;i++){
  let x=i/40,p=edge-x
  g.addColorStop(x,p<.12?(day?{2:'#a8672c',6:'#b06a24',10:'#a8633a',12:'#b5613c',13:'#a9565c',15:'#a06a3c',19:'#a8672c',20:'#a8573a',24:'#a9565c'}[n]:hue):day?'#000':light)
  veil.addColorStop(x,'#000000'+Math.round(255*ease((p+.13)/.28)).toString(16).padStart(2,'0'))
 }
 // Keep the shaped lettering intact while light moves through it.
 m.clearRect(0,0,1080,510);m.drawImage(mask,0,0)
 m.globalCompositeOperation=day?'lighten':'multiply'
 m.fillStyle=g;m.fillRect(0,0,1080,510)
 m.globalCompositeOperation='destination-in'
 m.drawImage(mask,0,0);m.fillStyle=veil;m.fillRect(0,0,1080,510)
 m.globalCompositeOperation='source-over'
 c.save()
 const k=n===2?.66:n===7?.86:n===13?.7:1
 c.translate(w*(n===2?.665:.5),h*(n===2?.23:n===7?.445:n===15||n===17||n===20||n===21?.215:n===22?.18:n===24?.185:.245))
 c.scale(k*w/1080,k*w/1080)
 c.translate(-540,-255)
 c.globalAlpha=f
 c.shadowColor=hue
 c.shadowBlur=w*(day?.006:.019)
 c.drawImage(layer,0,0)
 c.shadowBlur=0
 c.drawImage(layer,0,0)
 if(!day)for(let [x,y,i] of dots){
  let b=(t-7)*.68-(rtl?1080-x:x)/1500-i%11*.036
  if(b<0||b>1)continue
  let r=(n===3?5:3)+i%3
  c.globalAlpha=f*sin(PI*b)**2
  c.fillStyle=i%2?hue:'#fffce5'
  c.beginPath()
  c.ellipse(x+(n===1||n===4?13*sin(b*5):0),y+b*[0,-83,0,0,-40,70,0,-83,60,-40,0,0,0,55,-30,0,-35,-25,-20,0,0,0,-25,0,0][n],r,n===5?r*2.4:r,0,0,2*PI)
  c.fill()
 }
 c.restore()
}
window.PAINTED={draw}
const calm=matchMedia('(prefers-reduced-motion: reduce)')
let scene,busy=false,file,ac,raf,movie,reader,ok=false
const size={width:1080,height:1350,fps:30}
let stamp
function paint(){
 cancelAnimationFrame(raf)
 if(!scene||busy||document.hidden)return
 let moving=!calm.matches&&!v.paused&&v.src
 v.style.opacity=moving?1:0
 if(!v.paused&&!calm.matches)raf=requestAnimationFrame(paint)
 let t=moving&&(ac||(!file&&document.activeElement!==box))?v.currentTime:10,s=who(),id=scene.n+s+'|'+(t<7?0:Math.floor(t*30))
 if(stamp===id&&key)return
 stamp=id
 c.clearRect(0,0,864,1080)
 draw(c,t,864,1080,scene.n,s)
}
function play(){
 if(!scene||busy||document.hidden)return
 if(calm.matches)v.pause()
 else if(scene.blob){
  if(!v.src){
   v.src=scene.url??=URL.createObjectURL(scene.blob)
   v.onloadedmetadata=()=>{v.currentTime=ac?7:5.8}
  }
  v.play().catch(paint)
 }
 paint()
}
v.onplaying=v.onpause=paint
calm.onchange=play
function fit(){
 const u=window.visualViewport,d=innerHeight-u.height
 document.body.classList.toggle('typing',d>110&&u.scale===1)
 document.body.style.setProperty('--keys',max(0,d-u.offsetTop)+'px')
}
for(const e of ['resize','scroll'])window.visualViewport?.addEventListener(e,fit)
const fonts=document.fonts.load('300 80px Jost').catch(()=>{}).then(()=>{key=null;paint()})
function stop(){
 GIFT.close(ac);ac=null;GIFT.loud(false)
 hear.setAttribute('aria-pressed','false')
 $('#wave').setAttribute('d','M16 10L21 15M16 15L21 10')
}
GIFT.nap(()=>{stop();v.pause();cancelAnimationFrame(raf)},play)
function fresh(){
 file=null;stop()
 info.textContent=scene?.picture?'esta vez no hay video. ¿una imagen?':''
 if(scene)el.setAttribute('aria-label',wish(scene.n)+' '+who()+'. leer en letra grande')
 go.textContent=scene?.picture?'crear la imagen':'crear el video'
}
box.oncompositionend=box.oninput=e=>{
 if(e.isComposing)return
 const value=cut(box.value)
 if(value!==box.value)box.value=value
 fresh()
 paint()
}
box.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)box.blur()}
box.onblur=()=>{if(!busy&&!file&&!ac&&!v.paused&&v.readyState)v.currentTime=7}
el.onclick=()=>{if(scene)GIFT.bigger(wish(scene.n)+'\n'+who())}
el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}}
function fallback(){
 scene.picture=true;fresh()
 go.disabled=false
}
const buttons=[],path='/painted/'
async function pick(n){
 if(busy||scene?.n===n)return
 let b=buttons[n]
 if(!b?.isConnected)b=buttons.find(x=>x?.isConnected)
 scene?.abort.abort()
 v.pause();v.removeAttribute('src');v.load()
 if(scene?.url)URL.revokeObjectURL(scene.url)
 if(!b){
  box.disabled=true;scene=null;file=null
  c.clearRect(0,0,864,1080)
  $('main').style.backgroundImage='none'
  info.textContent='ya vienen las pinturas.'
  return
 }
 box.disabled=false
 n=buttons.indexOf(b)
 const a=scene={n,abort:new AbortController(),still:Object.assign(new Image(),{src:path+n+'.jpg'})}
 const src=path+n
 $('main').style.backgroundImage='url('+src+'.jpg)'
 buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))
 const row=$('nav');if(row.scrollWidth>row.clientWidth)row.scrollTo({left:b.offsetLeft-row.offsetLeft-(row.clientWidth-b.offsetWidth)/2,behavior:calm.matches?'auto':'smooth'})
 fresh();paint()
 go.disabled=hear.disabled=true
 const get=async ext=>{
  const r=await fetch(src+ext,{signal:a.abort.signal})
  if(!r.ok)throw r.status
  return r
 }
 try{
  const skip=document.createElement('button')
  skip.textContent='usar una imagen'
  skip.onclick=()=>a.abort.abort()
  const timer=setTimeout(()=>{if(a===scene)go.after(skip)},5000)
  const [blob,raw]=await Promise.all([get('.mp4').then(r=>r.blob()),get('.m4a').then(r=>r.arrayBuffer())])
   .finally(()=>{clearTimeout(timer);skip.remove()})
  if(a!==scene)return
  a.blob=blob
  play()
  a.room=await new OfflineAudioContext(2,1,48000).decodeAudioData(raw)
  if(a!==scene)return
  hear.disabled=false
  await Promise.all([support,fonts])
  if(a!==scene)return
  if(!ok)fallback()
  else go.disabled=false
 }catch(e){
  if(scene!==a)return
  a.abort.abort();fallback()
 }
}
const support=Promise.all([import('/weightless/movie.js'),import('/weightless/frames.js')])
.then(async a=>{
 ;[movie,reader]=a
 ok=(await movie.canFilm({...size,sound:true})).ok
}).catch(()=>{})
const asked=()=>/^#([1-9]|1\d|2[0-4])$/.test(location.hash)?+location.hash.slice(1):0,route=()=>pick(asked())
window.onhashchange=route
Promise.all(['feliz cumpleaños','que te mejores','bien hecho','gracias','pienso en ti','buena suerte','felicidades','lo siento','qué gusto tenerte en casa','te extraño','buenas noches','hola, para quien acaba de llegar','te quiero','feliz aniversario','buen viaje','ven a casa','feliz año nuevo lunar','eid mubarak','buenos días','tú puedes','llámame','ramadan mubarak','que disfrutes tu casa nueva','feliz día de las madres'].map((label,i)=>{
 const b=buttons[i+1]=document.createElement('button'),im=new Image()
 b.setAttribute('aria-label',label)
 b.onclick=()=>{history.replaceState(null,'','#'+(i+1));pick(i+1)}
 return new Promise(resolve=>{
  im.onerror=()=>resolve()
  im.onload=()=>{
   b.style.backgroundImage='url('+im.src+')'
   $('nav').insertBefore(b,buttons.slice(i+2).find(x=>x.isConnected)||null)
   const want=asked()||1
   if(!scene&&want===i+1)pick(want)
   else if(!scene)setTimeout(()=>{if(!scene)route()},2000)
   resolve()
  }
  im.src=path+'s/'+(i+1)+'.jpg'
 })
})).then(()=>{
 if(!scene)route()
})
const notes={},R=48000
function sound(s){
 const b=new AudioBuffer({numberOfChannels:2,sampleRate:R,length:12*R})
 const a=letters(s.toLowerCase()).filter(x=>x.trim())
 for(let j=0;j<2;j++){
  const d=b.getChannelData(j),r=scene.room
  d.set(r.getChannelData(j%r.numberOfChannels).subarray(0,d.length))
  for(let i=0;i<d.length;i++)
   d[i]*=.92-.36*cl((i/R-6.65)*3)*cl((11.95-i/R)*3)
  a.forEach((x,k)=>{
   let h=0
   for(let ch of x)h=(h*31+ch.codePointAt(0))%10
   if(!notes[h]){
    let f=2*PI*261.63*2**([0,2,4,7,9,12,14,16,19,21][h]/12)
    let p=notes[h]=new Float32Array(R)
    for(let i=0;i<R;i++){
     let t=i/R,u=f*t
     p[i]=.2*cl(t*90)*cl((1-t)*8)*exp(-5*t)*(sin(u)+.24*sin(2.01*u)+.09*sin(3*u))
    }
   }
   let at=Math.round(R*(7+k*min(.48,3.56/max(1,a.length-1))))
   for(let i=0;i<R;i++)d[at+i]+=notes[h][i]*(j===k%2?1:.78)
  })
 }
 return b
}
hear.onclick=()=>{
 if(ac)return stop()
 GIFT.loud(true)
 try{
  const a=ac=new AudioContext(),node=a.createBufferSource()
  a.resume().catch(()=>{if(a===ac)stop()})
  node.buffer=sound(who());node.connect(a.destination)
  a.onstatechange=()=>{
   if(a===ac&&a.state==='interrupted')stop()
  }
  node.onended=()=>{if(a===ac)stop()}
  if(v.readyState)v.currentTime=7
  play()
  const end=performance.now()+750
  function cue(){
   if(a!==ac)return
   if(!v.paused&&(v.seeking||v.readyState<2)&&performance.now()<end)return setTimeout(cue,16)
   node.start(0,7)
  }
  cue()
  hear.setAttribute('aria-pressed','true')
  $('#wave').setAttribute('d','M16 9Q19 12 16 15M19 6Q24 12 19 18')
 }catch{stop()}
}
async function still(a,s){
 const out=document.createElement('canvas')
 out.width=1080;out.height=1350
 const ctx=out.getContext('2d')
 await a.still.decode()
 ctx.drawImage(a.still,0,0,1080,1350)
 draw(ctx,10,1080,1350,a.n,s)
 const blob=await new Promise(r=>out.toBlob(r,'image/jpeg',.95))
 out.width=out.height=0
 if(!blob)throw 0
 return blob
}
go.onclick=async()=>{
 if(file){
  const data={files:[file]}
  const save='guardar '+file.name
  try{if(go.textContent!==save&&navigator.canShare?.(data))return await navigator.share(data)}
  catch(e){if(e.name!=='AbortError')go.textContent=save;return}
  let link=document.createElement('a')
  link.download=file.name;link.href=URL.createObjectURL(file)
  link.click();setTimeout(()=>URL.revokeObjectURL(link.href),60000)
  return
 }
 const a=scene,s=who(),pic=a.picture
 stop();v.pause();paint()
 busy=true;cancelAnimationFrame(raf)
 v.removeAttribute('src');v.load()
 box.disabled=go.disabled=hear.disabled=true
 $('nav').inert=true
 go.textContent='0%';info.textContent=''
 let r
 try{
  if(pic)await fonts
  const blob=pic?await still(a,s):(await movie.film({...size,seconds:12,sound:sound(s),
   async draw(ctx,t,i){
    if(!r){
     await fonts
     r=await reader.open(a.blob)
     if(r.count!==360||Math.abs(r.fps-30)>.01)throw 0
    }
    ctx.drawImage(await r.at(i),0,0,1080,1350)
    if(i===359){r.close();r=null}
    draw(ctx,t,1080,1350,a.n,s)
   },
   onProgress:p=>go.textContent=Math.round(100*p)+'%'
  })).blob
  file=new File([blob],pic?'painted.jpg':'painted.mp4',{type:blob.type})
  go.textContent=pic?'enviar la imagen':'enviar el video'
 }catch{
  if(!pic){
   a.picture=true
   try{
    r?.close();r=null
    file=new File([await still(a,s)],'painted.jpg',{type:'image/jpeg'})
    go.textContent='enviar la imagen'
    info.textContent='esta vez no hay video. la imagen ya está lista.'
    return
   }catch{}
  }
  fresh();info.textContent='no se pudo crear la imagen. ¿otra vez?'
 }finally{
  r?.close()
  $('nav').inert=busy=go.disabled=box.disabled=false
  hear.disabled=!a.room
  play()
 }
}
})()
