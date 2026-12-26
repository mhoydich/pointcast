"""Astra's iPhone fixes for the sparkler and the cookie, on top of what's live, using the shared file"""
import subprocess,re
R='/home/claude/pointcast/'
live=lambda p:subprocess.run(['git','-C',R,'show','HEAD:'+p],capture_output=True,text=True,check=True).stdout
def sub(t,pairs,where):
    for a,b in pairs:
        assert t.count(a)==1,(where,t.count(a),a[:110]); t=t.replace(a,b)
    return t
def save(p,t): open(R+p,'w',encoding='utf-8').write(t)
GATE=lambda says:f'<button id="startHere" type="button" hidden><span>{says}</span></button>\n<button id="silentStart" type="button" hidden>carry on without sound</button>\n<canvas'
def pages(name,says,extra=()):
    for p in (f'public/{name}/index.html',f'public/{name}/you/index.html'):
        t=sub(live(p),[('href="/clips/">pointcast','href="/hi/">pointcast'),('<canvas',GATE(says)),(f'<link rel="stylesheet" href="/{name}/{name}.css">',f'<link rel="stylesheet" href="/hi/gift.css">\n<link rel="stylesheet" href="/{name}/{name}.css">'),(f'<script src="/{name}/{name}.js">',f'<script src="/hi/gift.js"></script>\n<script src="/{name}/{name}.js">'),*extra],p); save(p,t)
# ---------------- the sparkler
pages('sparkler','strike a light')
js=sub(live('public/sparkler/sparkler.js'),[
 ("function scene(w,h){\n","function scene(w,h){\n packed=null\n"),
 ("function pack(){\n","let packed\nfunction pack(){\n if(packed)return packed\n"),
 (" return btoa(bytes.map"," return packed=btoa(bytes.map"),
 ("let live={},film={}\n","let live={},film={}\nconst movieQuiet=calm.matches\n"),
 (" const quiet=calm.matches, rate"," const quiet=cache===film?movieQuiet:calm.matches, rate"),
 (" if(cache.key!==key||cache.t>t){\n",""" if(cache.sky&&cache.sky.canvas.width===width&&cache.sky.canvas.height===height){ // the night stays up, only the writing is wiped
  if(cache.key!==key||cache.t>t){
   for(const g of [cache.ink,cache.core]){g.save();g.resetTransform();g.clearRect(0,0,width,height);g.restore()}
   Object.assign(cache,{key,i:0,j:0})
  }
 }else{
"""),
 ("  if(!audio){\n","  if(!audio||audio.state==='closed'){\n"),
 ("  audio.resume()\n }catch{}\n}","  audio.onstatechange=()=>{if(audio?.state==='interrupted')quiet()}\n  audio.resume().catch(()=>{})\n }catch{}\n return audio\n}\nfunction quiet(){\n const ac=audio;audio=null\n node?.disconnect();node=null\n GIFT.close(ac);GIFT.loud(false)\n}\naddEventListener('pagehide',quiet)\ndocument.addEventListener('visibilitychange',()=>{if(document.hidden)quiet()})"),
 (" if(muted)audio?.suspend();else listen()"," if(muted)quiet();else{GIFT.loud(true);listen()}"),
 (" canvas.width=round(innerWidth*d);canvas.height=round(innerHeight*d)\n"," const w=round(innerWidth*d),h=round(innerHeight*d)\n if(canvas.width!==w)canvas.width=w\n if(canvas.height!==h)canvas.height=h\n"),
 ("  playing=false\n  if(received)","  playing=false\n  if(!muted)audio?.suspend().catch(()=>{})\n  if(received)"),
 ("canvas.onpointerdown=e=>{\n if(received){if(!prompt.hidden)play();return}\n","canvas.onpointerdown=e=>{\n if(!e.isPrimary||received)return\n"),
 ("clock=now()-offset;lines.push([])","packed=null;clock=now()-offset;lines.push([])"),
 (" if(down&&down.id===e.pointerId)record(e,time())\n",""" if(!down||down.id!==e.pointerId)return
 const t=time(),a=last(lines)
 for(const q of e.getCoalescedEvents?.()||[]){ // every point the finger went through, not only the last one before each picture
  const u=t-(e.timeStamp-q.timeStamp)/1000
  if(u>last(a)[2]&&u<t)record(q,u)
 }
 record(e,t)
"""),
 (" down=null;stop=now();clock=stop-t\n actions.hidden=false;frame()\n",""" down=null;stop=now();clock=stop-t
 setTimeout(()=>{if(!down&&!playing)audio?.suspend().catch(()=>{})},90)
 actions.hidden=false;frame()
 const id=version
 ;(window.requestIdleCallback||setTimeout)(()=>{if(id===version&&!down&&lines.length)pack()}) // so the share sheet opens right away
"""),
 ("function reset(){\n","function reset(keep){\n"),
 (" if(location.hash)try{history.replaceState"," if(keep!==true&&location.hash)try{history.replaceState"),
 ("$('#again').onclick=reply.onclick=reset\nprompt.onclick=play\n","""$('#again').onclick=reset
reply.onclick=()=>{ // back still leads to what they were sent
 if(location.hash)try{history.pushState(null,'','/sparkler/')}catch{}
 reset()
}
prompt.onclick=play
canvas.addEventListener('click',()=>{if(received&&!prompt.hidden)play()})
"""),
 ("type.onclick=()=>{","type.onclick=()=>{gate.shut();listen();"),
 ("word.oninput=()=>{word.value=clean(word.value)}","word.oninput=()=>{note.textContent=''}"),
 (" let s=clean(word.value).trim()\n",""" const raw=word.value.trim().toLowerCase().replace(/[‘’]/g,"'").replace(/[–—]/g,'-'),s=clean(raw)
 if(s!==raw){note.textContent='some of those need your own handwriting. try drawing them.';word.focus();return}
"""),
 ("copy.onblur=()=>{copy.hidden=true;actions.hidden=false;note.textContent=''}","copy.onclick=()=>copy.select()"),
 ("  unpack(location.hash.slice(1))\n","  unpack(GIFT.payload(70000))\n"),
 (" }catch{reset()}\n"," }catch{\n  const broken=!!location.hash\n  reset(broken)\n  if(broken)note.textContent='part of this link is missing. ask them for it again.'\n }\n"),
 (" if(v)$('footer').style.transform="," if(v&&v.scale<=1.05)for(const n of [$('footer'),note])n.style.transform="),
 ("window.visualViewport?.addEventListener('resize',keyboard)\nwindow.onresize=resize;window.onhashchange=load\nload()\n","""for(const e of ['resize','scroll'])window.visualViewport?.addEventListener(e,keyboard)
GIFT.nap(()=>{lift();cancelAnimationFrame(raf)},gap=>{clock+=gap;stop+=gap;resize()})
const gate=GIFT.gate({art:[canvas,prompt],listen,muted:()=>muted,hush:()=>mute.click(),enter:()=>{if(received)play();else frame()}})
function begin(){load();gate.open(received?'somebody wrote you something. strike a light to see it.':'strike a light')}
window.onresize=resize;window.onhashchange=begin
begin()
"""),
],'sparkler')
a=js.index("$('#send').onclick=async()=>{"); b=js.index("// The same writing as a real video",a)
js=js[:a]+"""$('#send').onclick=()=>{
 const p=pack()
 if(p.length>64000){note.textContent='too long for a link. try the video.';return}
 // its own address, so the preview in a text says somebody wrote it
 GIFT.send(location.origin+'/sparkler/you/#'+GIFT.seal(p),{info:note,box:copy,shown:()=>{actions.hidden=true},done:()=>{actions.hidden=false}})
}
"""+js[b:]
js=sub(js,[(",raf=0,expires=0",",raf=0")],'sparkler tidy'); save('public/sparkler/sparkler.js',js)
save('public/sparkler/sparkler.css',sub(live('public/sparkler/sparkler.css'),[("footer,form,#actions{","#actions{flex-wrap:wrap;max-width:100%}\nfooter,form,#actions{")],'css')+"""
/* a match on its striker, to tap before anything else on a phone */
body:has(#startHere.retry) #prompt{visibility:hidden}
#startHere{top:58%;width:186px;border-radius:9px;background:linear-gradient(#fae1af,#bf874e);box-shadow:0 4px #633225,0 10px 26px #0008}
#startHere span{display:block;margin:5px;padding:11px 0;border-radius:5px;background:radial-gradient(#f2ba7440 .9px,transparent 1px) 0 0/4px 4px,#682d20;text-shadow:0 1px 3px #200}
#startHere:before{content:"";position:absolute;bottom:114%;left:18%;width:64%;height:4px;rotate:-6deg;border-radius:4px;background:linear-gradient(90deg,#e8a558,#ffe4ac)}
#startHere:after{content:"";position:absolute;bottom:calc(114% + 3px);left:78%;width:15px;height:9px;border-radius:70% 100% 100% 70%;background:#bb4829;box-shadow:inset 0 2px #ed8457}
@media(max-height:510px){#startHere{top:66%}}
""")
# ---------------- the cookie
pages('fortune','unwrap',[('<textarea rows="4"','<textarea dir="auto" rows="4"'),('<input id="name"','<input dir="auto" id="name"'),('<span id="who">','<span id="who" dir="auto">')])
js=sub(live('public/fortune/fortune.js'),[
 (" for(let ch of (line?' ':'')+a){"," for(let ch of GIFT.letters((line?' ':'')+a)){"),
 ("function paper(c,f,scale,w){\n","let laid\ndocument.fonts?.addEventListener('loadingdone',()=>{laid=null;draw()})\nfunction paper(c,f,scale,w){\n"),
 (" let size=clamp(19/scale,15,23),rows\n"," const key=JSON.stringify([message,scale,x])\n if(laid?.key!==key){ // the words are measured once, not in every picture\n let size=clamp(19/scale,15,23),rows\n"),
 (" let line=size*1.32,b="," laid={key,size,rows,font:c.font}\n }\n const {size,rows}=laid\n c.font=laid.font\n let line=size*1.32,b="),
 (" c.globalAlpha=smooth((f-.64)/.32)\n"," c.direction=GIFT.way(message);c.globalAlpha=smooth((f-.64)/.32)\n"),
 ("if(c.isPointInStroke(cut,","if(abs(x)<40&&c.isPointInStroke(cut,"),
 ("const daily=fortunes[","const today=()=>fortunes["),
 ("let message=daily,person=''","let message=today(),person=''"),
 ("$('#close').onclick=()=>dialog.close()\n","$('#close').onclick=()=>dialog.close()\nGIFT.fit(dialog)\n"),
 ("$('form').onsubmit=async e=>{","$('form').onsubmit=e=>{"),
 (""" let data=JSON.stringify([text,name.value.trim()])
 let url=location.origin+'/fortune/you/#'+encodeURIComponent(data)
 if(navigator.share)try{await navigator.share({url});return}catch(e){if(e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(url);status.textContent='link copied'}
 catch{link.hidden=false;link.value=url;link.focus();link.select();status.textContent='copy this link'}
"""," GIFT.send(location.origin+'/fortune/you/#'+GIFT.write([text,name.value.trim()]),{info:status,box:link})\n"),
 ("let audio,muted=false\n","""let audio,muted=false
const fx={},effect=k=>fx[k]??=synth(48000,k) // the three sounds are made ahead of time, so the crack isn't late
for(const k of ['bend','snap','paper'])(window.requestIdleCallback||setTimeout)(()=>effect(k))
function wake(){
 if(muted||document.hidden)return
 try{
  if(!audio||audio.state==='closed')audio=new (window.AudioContext||window.webkitAudioContext)()
  audio.onstatechange=()=>{if(audio?.state==='interrupted')quiet()}
  audio.resume().catch(()=>{})
 }catch{}
 return audio
}
function quiet(){const ac=audio;audio=null;GIFT.close(ac);GIFT.loud(false)}
addEventListener('pagehide',quiet)
document.addEventListener('visibilitychange',()=>{if(document.hidden)quiet()})
"""),
 ("""  if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)()
  audio.resume()
  let source=audio.createBufferSource()
  source.buffer=synth(audio.sampleRate,kind)
  source.connect(audio.destination);source.start()
""","""  const ac=wake(),at=now()
  if(!ac)return
  const fire=()=>{
   if(audio!==ac||muted||document.hidden||now()-at>.16)return // better not at all than late
   if(ac.state!=='running'){setTimeout(fire,16);return}
   const source=ac.createBufferSource()
   source.buffer=effect(kind);source.connect(ac.destination);source.start()
  }
  fire()
"""),
 (" if(muted)audio?.suspend();else audio?.resume()"," if(muted)quiet();else{GIFT.loud(true);wake()}"),
 (" cue.textContent='a little more';sound('bend');draw()\n"," cue.textContent='a little more';sound('bend');draw()\n const id=batch // the two halves are cut while it's still bending\n requestAnimationFrame(()=>setTimeout(()=>{if(!document.hidden&&stage===1&&id===batch&&!halves)fracture()}))\n"),
 ("canvas.onpointerdown=e=>{\n if(held||stage>=3||e.button)return\n","let tapped=false\ncanvas.onpointerdown=e=>{\n if(!e.isPrimary)return\n tapped=stage===4\n if(held||stage>=3||e.button)return\n"),
 ("drag=clamp(distance/109);draw()\n","drag=clamp(distance/109);cancelAnimationFrame(raf);raf=requestAnimationFrame(draw)\n"),
 ("canvas.onpointercancel=canvas.onlostpointercapture=()=>{held=null}","canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(held?.id===e.pointerId)held=null}"),
 (" else if(stage===2)pull()\n}\ncanvas.onclick=e=>{if(e.detail===0)step()}"," else if(stage===2)pull()\n else if(stage===4)GIFT.bigger(message)\n}\ncanvas.onclick=e=>{if(e.detail===0||tapped)step()}"),
 (" if(dialog.open||e.target.closest('button,input,textarea'))return"," if(gate.up||GIFT.reading()||e.target.closest('button,input,textarea'))return"),
 ("function load(){\n fresh()","let broken=false\nfunction load(){\n broken=false\n fresh()"),
 ("held=halves=null;message=daily;person=''","held=halves=null;message=today();person=''"),
 ("JSON.parse(decodeURIComponent(location.hash.slice(1)))","GIFT.read()"),
 ("   message=text;person=to\n  }\n }catch{}\n $('#who').textContent=person?'for '+person:''","   message=text;person=to\n  }else throw 0\n }catch{\n  if(location.hash){broken=true;message='part of this link is missing. ask them for it again.'}\n }\n $('#who').textContent=person?'for '+person:broken?message:''"),
 ("window.onresize=resize;window.onhashchange=load\nload()\n","""GIFT.nap(()=>{held=null;cancelAnimationFrame(raf)},gap=>{started+=gap;cracked+=gap;anim+=gap;resize()})
const gate=GIFT.gate({art:[canvas],listen:wake,muted:()=>muted,hush:()=>mute.click(),enter:()=>{canvas.focus({preventScroll:true});draw()}})
function begin(){load();gate.open((broken?'part of this link is missing. ':person?'for '+person+'. ':'')+'unwrap it')}
window.onresize=resize;window.onhashchange=begin
begin()
"""),
],'fortune'); save('public/fortune/fortune.js',js)
save('public/fortune/fortune.css',sub(live('public/fortune/fortune.css'),[("#who{display:block;font-size:16px;","#who{display:block;unicode-bidi:plaintext;font-size:16px;"),("@media(max-height:500px){","@media(min-height:501px) and (max-height:600px){\n #hint{bottom:auto;top:max(8px,env(safe-area-inset-top));padding:0 60px;font-size:16px}\n #who{margin:0;font-size:14px}\n}\n@media(max-height:500px){")],'css')+"""
/* the wrapper it comes in, to tap before anything else on a phone */
#startHere{top:45%;width:min(84vw,80dvh,550px);aspect-ratio:1.7;rotate:-4deg;border-radius:8%;background:linear-gradient(115deg,#fff1 18%,#fff6 20%,#fff1 23%,transparent 54%,#fff4 66%,transparent 70%),linear-gradient(18deg,#fff3,transparent 65%,#fffc),#ffeccc12;box-shadow:inset 0 0 0 1px #fff9,0 7px 15px #33112633}
#startHere:before,#startHere:after{content:"";position:absolute;inset:2% 98% 2% -4%;background:repeating-linear-gradient(#ffefdebb 0 1px,#ddceb477 1px 4px);border-inline:1px solid #fff7}
#startHere:after{inset:2% -4% 2% 98%}
#startHere span{display:block;background:linear-gradient(105deg,#671d22,#a03a2e,#761e23);padding:12px;border-block:1px solid #e5af65;box-shadow:0 3px 5px #43201760,0 0 0 3px #832722}
body:has(#startHere:not([hidden])) #cue{visibility:hidden}
""")
print('ok')
