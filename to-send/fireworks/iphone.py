P='/home/claude/pointcast/public/'
def sub(f,pairs):
    s=open(P+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(P+f,'w',encoding='utf-8').write(s); print(f,len(s))
sub('fireworks/fireworks.js',[
("""function resize(){
 let d=min(devicePixelRatio||1,1.5,1250/max(innerWidth,innerHeight))
 sky.width=round(innerWidth*d);sky.height=round(innerHeight*d)
}
function ui(){
""","""let pending=0
function redraw(){ // a picture that isn't moving isn't painted again
 if(!pending&&!document.hidden)pending=requestAnimationFrame(()=>{pending=0;frame()})
}
function resize(){
 const d=min(devicePixelRatio||1,1.5,1250/max(innerWidth,innerHeight),sqrt(540000/(innerWidth*innerHeight)))
 const w=max(1,floor(innerWidth*d)),h=max(1,floor(innerHeight*d))
 if(sky.width!==w||sky.height!==h){
  if(bg){bg.width=bg.height=0;bg=null}
  sky.width=w;sky.height=h
 }
 redraw()
}
function ui(){
 redraw()
"""),
("""function add(x,y,p){
 if(shells.length===40)return
 const now=clock()
 if(!shells.length)first=now
 let o={x:round(127*clamp((x/innerWidth-.025)/.95)),y:round(63*clamp((y/innerHeight-.035)/.63)),t:now-first,p}
 shells.push(o);build();ui()
 if(ac){
  if(!source)source=playBuffer(audio(24000,8,[]),true)
  playBuffer(audio(24000,3.7,[{...o,t:0}],false))
 }
}
""","""// Three rockets and the sea, made ahead a few milliseconds at a time, so a quick string of taps never waits for its own sound
const clips=[],voices=new Set()
let cold,warmed=false
function warm(i=0){
 if(!i){if(warmed||!window.AudioBuffer)return;warmed=true}
 if(i===4)return
 const g=mix(24000,i===3?8:3.7,i===3?[]:[{x:[64,8,119][i],y:32,p:3,t:0}],i===3)
 const slice=()=>{
  const until=performance.now()+4;let r
  do{
   r=g.next()
   if(r.done){clips[i]=r.value;if(!i){cold?.();cold=null}warm(i+1);return}
  }while(performance.now()<until)
  setTimeout(slice,8)
 }
 setTimeout(slice,8)
}
function hush(){
 cold=null
 for(const v of voices){v.stop();v.disconnect()}
 voices.clear();silence()
}
function add(x,y,p,stamp=clock(),batch=false){
 if(shells.length===40)return
 if(!shells.length)first=stamp
 const o={x:round(127*clamp((x/innerWidth-.025)/.95)),y:round(63*clamp((y/innerHeight-.035)/.63)),t:max(shells.at(-1)?.t||0,stamp-first),p}
 shells.push(o)
 if(!batch){build();ui()}
 if(!ac||ac.state==='interrupted'||batch&&ac.state!=='running')return
 if(!source&&clips[3])source=playBuffer(clips[3],true)
 const target=bus,play=()=>{
  if(state!=='make'||target!==bus||!shells.includes(o)||voices.size>=6)return
  const rate=delay({y:32})/delay(o),late=clock()-first-o.t
  if(late>delay(o))return
  const v=playBuffer(clips[kind(o)===3?(o.x<64?1:2):0]||clips[0],false,max(0,late)*rate)
  v.playbackRate.value=rate;voices.add(v)
  v.onended=()=>{voices.delete(v);v.disconnect()}
 }
 if(clips[0])play();else cold=play
}
"""),
("""sky.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 if(state!=='make'||e.clientY>innerHeight*.73)return
 e.preventDefault();unlock()
""","""sky.onpointerdown=e=>{
 if(hold||!e.isPrimary||e.button!==0)return
 if(state!=='make'||e.clientY>innerHeight*.73)return
 e.preventDefault();redraw()
 if(e.pointerType==='mouse')unlock() // a finger can't start sound until it lifts
"""),
("""sky.onpointermove=e=>{
 if(hold?.id!==e.pointerId)return
 let dx=e.clientX-hold.x,dy=e.clientY-hold.y
 let n=floor(Math.hypot(dx,dy)/max(24,min(innerWidth,innerHeight)*.095))
 if(!n)return
 for(let i=0;i<n&&shells.length<40;i++)add(hold.x+i*dx/n,hold.y+i*dy/n,0)
 hold.x=e.clientX;hold.y=e.clientY;hold.drag=true
}
""","""sky.onpointermove=e=>{
 if(hold?.id!==e.pointerId)return
 const before=shells.length,now=clock()
 for(const q of [...(e.getCoalescedEvents?.()||[]),e]){ // the points a slow phone would skip
  const dx=q.clientX-hold.x,dy=q.clientY-hold.y
  const n=floor(Math.hypot(dx,dy)/max(24,min(innerWidth,innerHeight)*.095))
  if(!n)continue
  const t=max(hold.t,now-(e.timeStamp-q.timeStamp)/1000),from=max(t-.06,hold.last??hold.t)
  for(let i=0;i<n&&shells.length<40;i++)add(hold.x+i*dx/n,hold.y+i*dy/n,0,from+(t-from)*i/n,true)
  hold.x=q.clientX;hold.y=q.clientY;hold.last=t;hold.drag=true
 }
 if(shells.length!==before){build();ui()}
}
"""),
("sky.onlostpointercapture=sky.onpointercancel=e=>{if(e.pointerId===hold?.id)hold=null}","sky.onlostpointercapture=sky.onpointercancel=e=>{if(e.pointerId===hold?.id)hold=null;redraw()}"),
(""" for(let [i,o] of events.entries()){
  let a=age(o)
  if(a<=0||a>5)continue
""",""" let smoke=0
 for(let j=0;j<events.length;j++){
  const i=film?j:events.length-1-j,o=events[i]
  let a=age(o)
  if(a<=0||a>5)continue
  if(!film&&++smoke>6)break // on a phone the six newest have smoke. a video has all of it.
"""),
("""   ac=new AudioContext()
""","""   ac=new AudioContext()
   ac.onstatechange=()=>{ // a call can take the sound away while the page is still in front of them
    if(ac.state!=='interrupted'&&(ac.state!=='suspended'||document.hidden))return
    if(state==='make'&&(cold||source||voices.size))hush()
    if(state==='playing'&&!frozen&&music){sleep();state='resume';ui()}
   }
"""),
(""" if(!shells.length)silence()
 sky.focus()""",""" if(!shells.length)hush()
 sky.focus()"""),
(""" finally{filming=false;if(mine===busy)reel.disabled=false}""",""" finally{filming=false;redraw();if(mine===busy)reel.disabled=false}"""),
(""" build();ui();sky.focus()
}""",""" build();ui();warm();sky.focus()
}"""),
("""function sleep(){
 hold=null
 if(state==='playing'&&!frozen){
  offset=position();frozen=true;source?.stop();source=null
 }
 ac?.suspend().catch(()=>{})
}
function wake(){
 if(document.hidden)return
 if(frozen&&state==='playing'){
  if(!music)run()
  else{
   state='resume';ui()
   ac.resume().then(()=>{if(state==='resume'&&!document.hidden)run()}).catch(()=>{})
  }
 }else if(state==='make')ac?.resume().catch(()=>{})
}
""","""let away
function sleep(){
 hold=null;cancelAnimationFrame(pending);pending=0
 if(state==='make'){away??=clock();hush()}
 if(state==='playing'&&!frozen){
  offset=position();frozen=true;source?.stop();source=null
 }
 if(document.hidden&&ac?.state==='running')ac.suspend().catch(()=>{})
}
function wake(){
 if(document.hidden)return
 if(away!=null){if(state==='make')first+=clock()-away;away=null}
 redraw()
 if(frozen&&(state==='playing'||state==='resume')){
  if(!music)return run()
  state='resume';ui()
  ac.resume().then(()=>{if(state==='resume'&&!document.hidden&&ac.state==='running')run()}).catch(()=>{})
 }
}
"""),
(" if(filming){requestAnimationFrame(frame);return}\n"," if(filming)return\n"),
(""" requestAnimationFrame(frame)
}
window.onresize=resize
resize();build();ui();if(viewer)prepare();frame()
document.fonts?.load('500 48px Jost').then(()=>{txt=null},()=>{})""",""" const last=shells.at(-1)
 if(state==='playing'&&!frozen||state==='make'&&(last&&clock()-first<last.t+6||hold&&!hold.drag&&!motion.matches&&clock()-hold.t<1))redraw()
}
window.onresize=resize
motion.addEventListener?.('change',redraw)
resize();build();ui();if(viewer)prepare();else warm()
document.fonts?.load('500 48px Jost').then(()=>{txt=null;redraw()},()=>{})"""),
])
sub('weightless/movie.js',[
("...chunks.map(x => x.b)]","...chunks.map(x => x.b.blob ?? x.b)]"),
("        data.push({data:out,key:chunk.type === 'key',time:chunk.timestamp})","""        // An encoded picture leaves the page's own memory as it arrives. The tables only need its length.
        const payload = Type === G.VideoEncoder ? {length:out.length,blob:new Blob([out])} : out
        data.push({data:payload,key:chunk.type === 'key',time:chunk.timestamp})"""),
("    await enc.ready(3)","    await enc.ready(1)"),
])
s=open('/home/claude/work/frames/astra.js',encoding='utf-8').read()
for a,b in [("source.slice(0)","source"),("""          previous=rank
          return canvas
        } catch(e) {""","""          if(i===count-1)reset() // the last picture is on the canvas, so the decoder can go
          previous=rank
          return canvas
        } catch(e) {""")]:
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
s="""// Hands you the pictures of an MP4 one at a time, in order, on the phone that has it. Written by Astra (GPT-6.3) for pointcast.xyz/midnights/ , December 26, 2026.
// const film = await open(blob); film.at(i) gives picture i on one borrowed canvas, so draw it before asking for the next, and close() when you're done.
// An ArrayBuffer is read where it is, so leave it alone until then. Files it doesn't fully understand are refused, never guessed at.
"""+s.replace("// One borrowed canvas. Draw it before the next at() or close().\n","",1)
open(P+'weightless/frames.js','w',encoding='utf-8').write(s); print('frames.js',len(s))
