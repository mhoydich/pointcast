"""Astra's iPhone fixes for the toast, on top of split.py's files, using the shared file"""
import subprocess
subprocess.run(['python3','/home/claude/work/clink/split.py'],check=True,stdout=subprocess.DEVNULL)
P='/home/claude/pointcast/public/clink/'
def sub(t,pairs,where):
    for a,b in pairs:
        assert t.count(a)==1,(where,t.count(a),a[:110]); t=t.replace(a,b)
    return t
for f in ('index.html','you/index.html'):
    t=open(P+f,encoding='utf-8').read()
    t=sub(t,[('<canvas','<button id="startHere" type="button" hidden><span>pick yours up</span></button>\n<button id="silentStart" type="button" hidden>carry on without sound</button>\n<canvas'),
     ('<link rel="stylesheet" href="/clink/clink.css">','<link rel="stylesheet" href="/hi/gift.css">\n<link rel="stylesheet" href="/clink/clink.css">'),('<script src="/clink/clink.js">','<script src="/hi/gift.js"></script>\n<script src="/clink/clink.js">'),
     ('<input maxlength="28"','<input dir="auto" maxlength="28"'),('<textarea rows="4"','<textarea dir="auto" rows="4"')],f)
    open(P+f,'w',encoding='utf-8').write(t)
css=open(P+'clink.css',encoding='utf-8').read()
css=sub(css,[('footer>*{font-size:15px;padding-left:12px}','footer>*{font-size:16px;padding-left:12px}'),('footer{position:fixed;','footer{flex-wrap:wrap;padding-inline:max(8px,env(safe-area-inset-left)) max(8px,env(safe-area-inset-right));position:fixed;'),('height:100dvh;touch-action:none','--safe-top:env(safe-area-inset-top,0px);height:100dvh;touch-action:none')],'css')+"""
/* the coaster their glass is on, to tap before anything else on a phone */
#startHere{left:calc(50% + min(21.5vw,16dvh,142px));top:53%;width:min(40vw,35dvh,240px);aspect-ratio:1;border-radius:50%;background:repeating-radial-gradient(#ffdb9855 0 1px,transparent 1px 3px),#ae7342;box-shadow:0 4px #70432c,0 12px 20px #150e1dbb;rotate:-6deg}
#startHere span{display:grid;place-items:center;position:absolute;inset:6%;padding:10px;border-radius:50%;border:3px double #ffd690;box-shadow:inset 0 0 0 5px #263553,inset 0 0 0 6px #ffdb9866;background:#263553}
#startHere:before,#startHere:after{content:"";position:absolute;top:22%;left:48%;width:5%;aspect-ratio:1;rotate:45deg;background:#f4cf90;z-index:1}
#startHere:after{top:73%}
"""
open(P+'clink.css','w',encoding='utf-8').write(css)
js=open(P+'clink.js',encoding='utf-8').read()
js=sub(js,[
 # two mugs standing still are painted once, and only their steam is drawn again
 ("function cup(i,side,x,y,angle,wave,t){\n","""let lounge,stamp
function steam(x,y,angle,t){
 c.save();c.translate(x,y);c.rotate(angle)
 for(let j=0;j<3;j++){
  let u=j*21-24,b=sin(t*2+j)*11
  path('M'+u+' -10q'+(b-16)+' -21 0 -37t-3 -32',0,grad(0,-10,0,-80,'#fff6d709','#fff6d729','#fff6d700'),3)
 }
 c.restore()
}
function cup(i,side,x,y,angle,wave,t,dry=false){
"""),
 ("""  for(let j=0;j<3;j++){
   let u=j*21-24,b=sin(t*2+j)*11
   path('M'+u+' -10q'+(b-16)+' -21 0 -37t-3 -32',0,grad(0,-10,0,-80,'#fff6d709','#fff6d729','#fff6d700'),3)
  }
""","  if(!dry)steam(0,0,0,t)\n"),
 (" let hit=age>=0,q="," const staged=!film&&gate.up // their glass is still on its coaster\n let hit=age>=0,q="),
 (" cup(left,-1,X,Y,a,-v*.61,t)\n cup(right,1,x,y,b,v*.78+slosh,t)\n",""" const idle=!film&&mug(left)&&(staged||mug(right))&&!hit&&!p&&!dy&&!slosh,id=[w,h,S,left,right,staged].join()
 if(idle&&stamp===id){c.save();c.resetTransform();c.drawImage(lounge,0,0);c.restore()}
 else{
  cup(left,-1,X,Y,a,-v*.61,t,idle)
  if(!staged)cup(right,1,x,y,b,v*.78+slosh,t,idle)
  if(idle){
   lounge??=document.createElement('canvas');lounge.width=w;lounge.height=h
   lounge.getContext('2d').drawImage(out.canvas,0,0);stamp=id
  }
 }
 if(idle){steam(X,Y,a,t);if(!staged)steam(x,y,b,t)}
"""),
 # the lines of a toast are measured once
 (" let rows=wrap(limit)\n if(rows.length>1)for(let i=1;i<9;i++){ // lines of about the same length, never one word alone\n  let fit=wrap(limit*(1-i*.05))\n  if(fit.length>rows.length)break\n  rows=fit\n }\n",""" const key=JSON.stringify([toast,limit,c.font])
 if(laid?.key!==key){
  let rows=wrap(limit)
  if(rows.length>1)for(let i=1;i<9;i++){ // lines of about the same length, never one word alone
   let fit=wrap(limit*(1-i*.05))
   if(fit.length>rows.length)break
   rows=fit
  }
  laid={key,rows}
 }
 const rows=laid.rows
"""),
 ("function wrap(limit){\n","let laid\ndocument.fonts?.addEventListener('loadingdone',()=>{laid=null;draw()})\nfunction wrap(limit){\n"),
 ("for(let ch of (s?' ':'')+word)","for(let ch of GIFT.letters((s?' ':'')+word))"),
 (" if(!hit){\n  if(person)c.fillText('for '+person,0,film?top:top-33,limit)\n  if(!film)c.fillText('bring yours over',0,top)\n }",""" if(!film){ // clear of the notch
  const roof=-V*.48+(topInset+10)*d/S
  size=min(size,max(10,(top-roof)/(1+(rows.length-1)*1.34)));c.font='300 '+size+font
  if(!hit&&person)top=max(top,roof+33+size)
 }
 if(!hit){
  if(person)c.fillText('for \\u2068'+person+'\\u2069',0,film?top:top-33,limit)
  if(!film)c.fillText(broken?'part of this link is missing':staged?'yours is on the coaster':'bring yours over',0,top,limit)
 }"""),
 (" c.globalAlpha=show\n"," c.direction=GIFT.way(toast);c.globalAlpha=show\n"),
 # the sounds are made somewhere else, so the clink isn't late
 ("let audio,muted=false,next,timer\n","""let audio,muted=false,next,timer,worker,air,bell,voices,pair='',active=false
const sr=48000
function warm(){
 const key=left+','+right
 if(key===pair)return
 pair=key;bell=null
 if(!worker){
  try{
   const code=`const {min,max,floor,exp,sin,PI}=Math,seed=${seed};
   let left,right;const H=[${H}],L=[${L}],mug=${mug};${ambience};${ring};${count};
   onmessage=({data:[kind,key]})=>{
    [left,right]=key.split(',').map(Number)
    let duration=kind==='voices'?10:4,sampleRate=${sr},length=duration*sampleRate,a=[new Float32Array(length),new Float32Array(length)]
    let b={duration,sampleRate,getChannelData:i=>a[i]}
    if(kind==='voices')count(b,10);else if(kind==='air')ambience(b);else ring(b,0,1)
    postMessage([kind,key,a],a.map(x=>x.buffer))
   }`
   const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}))
   worker=new Worker(url);URL.revokeObjectURL(url)
   worker.onerror=()=>{worker.terminate();worker=null;backup()}
   worker.onmessage=({data:[kind,id,a]})=>{
    if(kind==='bell'&&id!==pair)return
    const b=buffer(sr,a[0].length/sr)
    a.forEach((x,i)=>b.copyToChannel(x,i))
    if(kind==='bell')bell=b
    if(kind==='air'){air=b;startRoom()}
    if(kind==='voices'){voices=b;tick()}
   }
   worker.postMessage(['air',key])
  }catch{backup();return}
 }
 worker.postMessage(['bell',key])
 tick()
}
function backup(){
 (window.requestIdleCallback||setTimeout)(()=>{
  if(!air){air=buffer(sr,4);ambience(air);startRoom()}
  if(!bell){bell=buffer(sr,4);ring(bell,0,1)}
 })
}
function startRoom(){
 if(!audio||muted||document.hidden)return
 if(audio.state==='interrupted'){quiet();return}
 if(audio.state!=='running')return
 if(!active&&air){active=true;play(air,true)}
 tick()
}
"""),
 ("""  if(!audio){
   audio=new AudioContext()
   let a=buffer(audio.sampleRate,4)
   ambience(a);play(a,true)
   timer=setInterval(tick,300);tick()
  }
  audio.resume()
 }catch{}
}""","""  if(!audio||audio.state==='closed'){
   audio=new AudioContext()
   audio.onstatechange=startRoom
   timer=setInterval(tick,250)
  }
  audio.resume().then(startRoom).catch(()=>{})
 }catch{}
 return audio
}"""),
 ("""function play(a,loop=false){
 let s=audio.createBufferSource()
 s.buffer=a;s.loop=loop;s.connect(audio.destination);s.start()
}
function tick(){
 let m=midnight()
 if(!muted&&m<=10&&!next){
  next=true
  let a=buffer(audio.sampleRate,10);count(a,m);play(a)
 }
 if(m>10)next=false
""","""function play(a,loop=false,gain=1,offset=0){
 let s=audio.createBufferSource(),g=audio.createGain()
 s.buffer=a;s.loop=loop;g.gain.value=gain
 s.connect(g).connect(audio.destination);s.start(0,offset)
}
function tick(){
 let m=midnight()
 if(m>10)next=false
 if(worker&&!voices&&m<60&&!tick.sent){worker.postMessage(['voices',pair]);tick.sent=true}
 if(!muted&&m<=10&&!next&&voices&&audio?.state==='running'&&!document.hidden){next=true;play(voices,false,1,10-m)}
"""),
 ("mute.onclick=()=>{\n","""function quiet(){
 const ac=audio;audio=null
 clearInterval(timer);active=false;next=false
 GIFT.close(ac);GIFT.loud(false)
}
addEventListener('pagehide',quiet)
document.addEventListener('visibilitychange',()=>{if(document.hidden)quiet()})
mute.onclick=()=>{
"""),
 (" if(muted){audio?.close();audio=null;clearInterval(timer);next=false}else listen()"," if(muted)quiet();else{GIFT.loud(true);listen()}"),
 (""" if(audio&&!muted){
  let a=buffer(audio.sampleRate,4);ring(a,0,power);play(a)
 }
""",""" const at=start,ac=audio
 const strike=()=>{
  if(age<0||at!==start||ac!==audio||muted||document.hidden||now()-at>.18)return // better not at all than late
  if(bell&&ac?.state==='running')play(bell,false,(.045+.225*power)/.27);else setTimeout(strike,16)
 }
 if(ac)strike()
"""),
 (" cancelAnimationFrame(frame)\n if(filming)return\n"," cancelAnimationFrame(frame)\n if(filming||GIFT.reading()||document.hidden)return\n"),
 (" if(!still||auto||down)frame=requestAnimationFrame(draw)\n",""" if(abs(wave)+abs(vel)<.0001)wave=vel=0
 if(!down&&!auto&&age<0&&p<.0001&&abs(dy)<.001)p=dy=0
 const moving=auto||down||age>=0&&age<4||age<0&&(p||dy||vel||wave)
 if(!still&&(moving||(gate.up?[left]:[left,right]).some(i=>i===0||mug(i))))frame=requestAnimationFrame(draw) // water in a still glass needs no pictures
"""),
 ("function resize(){\n","let topInset=0\nfunction resize(){\n topInset=parseFloat(getComputedStyle(el).getPropertyValue('--safe-top'))||0\n"),
 ("function cheers(){\n","function cheers(){\n if(age>=1.15)return GIFT.bigger(toast)\n"),
 ("el.onpointerdown=e=>{\n","let tapped=false\nel.onpointerdown=e=>{\n if(!e.isPrimary)return\n tapped=age>=1.15\n"),
 ("y:e.clientY,t:now(),v:0","y:e.clientY,t:e.timeStamp/1000,v:0"),
 (" let t=now(),dx=(a.x-e.clientX)*d/S"," let t=e.timeStamp/1000,dx=(a.x-e.clientX)*d/S"),
 (" if(p>=.995)hit(speed/570)\n draw()\n"," if(p>=.995)hit(speed/570)\n cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)\n"),
 ("el.onpointercancel=el.onlostpointercapture=()=>{down=null}","el.onpointercancel=el.onlostpointercapture=e=>{\n if(down?.id!==e.pointerId)return\n down=null;p=dy=vel=wave=0;draw()\n}"),
 ("el.onclick=e=>{if(!e.detail)cheers()}","el.onclick=e=>{if(!e.detail||tapped)cheers()}"),
 (" if(dialog.open||e.target.closest("," if(gate.up||GIFT.reading()||e.target.closest("),
 ("mine.onchange=()=>{right=mine.selectedIndex;listen();draw()}\n","dialog.addEventListener('close',()=>draw())\nmine.onchange=()=>{right=mine.selectedIndex;warm();listen();draw()}\n"),
 ("write.onclick=()=>{\n","""// after a drag a phone sometimes keeps the click to itself, so one clean tap is enough
let pressed
write.addEventListener('touchstart',e=>{pressed=e.touches.length===1?e.touches[0]:null},{passive:true})
write.addEventListener('touchcancel',()=>{pressed=null})
write.addEventListener('touchend',e=>{
 const a=pressed,b=e.changedTouches[0];pressed=null
 if(!a||!b||e.touches.length||a.identifier!==b.identifier||Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)>12||!write.contains(document.elementFromPoint(b.clientX,b.clientY)))return
 if(e.cancelable)e.preventDefault()
 compose()
},{passive:false})
write.onclick=compose
function compose(){
 if(dialog.open)return
"""),
 ("$('#close').onclick=()=>dialog.close()\n","$('#close').onclick=()=>dialog.close()\nGIFT.fit(dialog)\n"),
 ("""word.oninput=()=>{
 if(!word.value.startsWith('to '))word.value=('to '+word.value.replace(/^to(\\s+|$)/i,'')).slice(0,80)
 $('small').textContent=word.value.length+' / 80'
""","""const wording=()=>'to '+word.value.trim().replace(/^to(?:\\s+|$)/i,'')
word.oninput=()=>{
 $('small').textContent=wording().length+' / 80'
"""),
 ("$('form').onsubmit=async e=>{\n e.preventDefault()\n let s=word.value.trim()\n","$('form').onsubmit=e=>{\n e.preventDefault()\n let s=wording()\n if(s.length>80){word.setCustomValidity('eighty letters at most, with the “to”');word.reportValidity();return}\n"),
 (" let s=word.value.trim()\n if(s.length<=3)"," let s=wording().slice(0,80)\n if(s.length<=3)"),
 (""" let url=location.origin+'/clink/you/#'+encodeURIComponent(JSON.stringify([s,name.value.trim(),send.selectedIndex]))
 if(navigator.share)try{await navigator.share({url});return}catch(e){if(e.name=='AbortError')return}
 try{await navigator.clipboard.writeText(url);status.textContent='link copied'}
 catch{link.hidden=false;link.value=url;link.focus();link.select();status.textContent='copy this link'}
"""," GIFT.send(location.origin+'/clink/you/#'+GIFT.write([s,name.value.trim(),send.selectedIndex]),{info:status,box:link})\n"),
 ("function load(){\n dialog.close()","let broken=false\nfunction load(){\n broken=false\n dialog.close()"),
 ("JSON.parse(decodeURIComponent(location.hash.slice(1)))","GIFT.read()"),
 ("   left=i;toast=s;person=n;write.hidden=true\n  }\n }catch{}\n","   left=i;toast=s;person=n;write.hidden=true\n  }else throw 0\n }catch{\n  if(location.hash){broken=true;toast='part of this link is missing. ask them for it again.'}\n }\n"),
 ("mine.selectedIndex=right;resize()\n","mine.selectedIndex=right;resize();warm()\n"),
 ("window.onresize=resize;window.onhashchange=load\nload()\n","""GIFT.nap(()=>{down=null;cancelAnimationFrame(frame)},gap=>{if(auto)auto+=gap;if(age>=0)start+=gap;else if(!auto)p=dy=wave=vel=0;resize()})
const gate=GIFT.gate({art:[el],listen,muted:()=>muted,hush:()=>mute.click(),enter:()=>{el.focus({preventScroll:true});draw()}})
function begin(){gate.open();load();gate.open((broken?'part of this link is missing. ':person?'for '+person+'. ':'')+'pick yours up')}
window.onresize=resize;window.onhashchange=begin
begin()
"""),
],'clink')
open(P+'clink.js','w',encoding='utf-8').write(js); print('ok')
