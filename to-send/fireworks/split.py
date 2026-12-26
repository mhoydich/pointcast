import re,html
s=open('/home/claude/work/fireworks/astra.html',encoding='utf-8').read(); P='/home/claude/pointcast/public/fireworks/'
css=re.search(r'<style>\n(.*?)\n</style>',s,re.S).group(1); js=re.search(r'<script>\n(.*?)\n</script>',s,re.S).group(1)+'\n'
def sub(t,pairs,where):
    for a,b in pairs:
        assert t.count(a)==1,(where,t.count(a),a[:90]); t=t.replace(a,b)
    return t
css=sub(css,[
 ('Futura,Jost,"Century Gothic"','Jost,Futura,"Century Gothic"'),
 ('dialog button{margin:4px;padding:0 14px}\n','''.row{display:flex;align-items:center;justify-content:space-between;gap:10px}
h1{font:inherit;font-size:22px;margin:0}
.plain{background:none;border:none;min-width:48px;padding:0}
.send{margin-top:4px}.send button{flex:1;padding:0 12px;white-space:nowrap}
.line{background:none;border:1.5px solid #fff8e8a0}
#preview{padding:0 6px;margin:-4px 0 4px -6px;text-align:left}
#home{position:absolute;left:calc(20px + env(safe-area-inset-left));top:calc(14px + env(safe-area-inset-top));line-height:49px;font-size:14px;letter-spacing:.035em;color:inherit;opacity:.66;pointer-events:auto;text-decoration:none}
'''),
 ('#note{font-size:15px;color:#ffda9c}','#note{font-size:15px;color:#ffda9c;margin:10px 0 0;min-height:1.35em}'),
 ('.gold{background:#fff8e8;color:#2a2036;font-weight:500}','.gold{background:#fff8e8;color:#2a2036;border-color:#fff8e8}'),
],'css')
open(P+'fireworks.css','w',encoding='utf-8').write('/* a fireworks show you make and send somebody, pointcast.xyz/fireworks/ */\n'+css+'\n')
js=js.replace('.36*Math.tanh(a[i]*2.2)','.8*Math.tanh(a[i]*3.4)').replace('.36*Math.tanh((i/2048-1)*2.2)','.8*Math.tanh((i/2048-1)*3.4)') # loud enough to hear on a phone
js=sub(js,[
 # letters in the same hand as every other page
 ("do{c.font='600 '+size--+'px Futura,system-ui,sans-serif'}","do{c.font='500 '+size--+'px Jost,Futura,system-ui,sans-serif'}"),
 # sparks keep their color: a pale middle in the same hue, not a white one
 ("  disc(c,20,20,3,'#fffbe4')\n","  disc(c,20,20,3,i>5?'#fffbe4':pale(v))\n"),
 ("const tips=colors.concat(","const pale=v=>'#'+[1,3,5].map(i=>round(parseInt(v.slice(i,i+2),16)*.62+97).toString(16).padStart(2,'0')).join('')\nconst tips=colors.concat("),
 (" halo(c,20,20,20,v,i===8?1:.45)\n"," halo(c,20,20,20,v,i===8?1:i>5?.45:.72)\n"),
 # a phone has a sixtieth of a second for each picture. a video can take as long as it likes, so it gets every spark
 ("function draw(c,t,w,h,events=show,final=true){\n","function draw(c,t,w,h,events=show,final=true,film=false){\n"),
 (" const density=min(1,sqrt(2/max(1,weight)),5.8/max(1,weight)),scale=m/390\n const busy=weight>4\n"," const density=film?min(1,sqrt(5/max(1,weight))):min(1,sqrt(2/max(1,weight)),5.8/max(1,weight)),scale=m/390\n if(film)weight=min(weight,1.9)\n const busy=weight>4\n"),
 ("draw:(c,t,w,h)=>draw(c,t,w,h),sound}","draw:(c,t,w,h)=>draw(c,t,w,h,show,true,true),sound}"),
 # building the whole sound takes a while on a phone, so it's done a shell at a time while they're reading the title
 ("function audio(rate,seconds,list,sea=true,limit=false){\n","function audio(...a){\n const g=mix(...a);let r\n do{r=g.next()}while(!r.done)\n return r.value\n}\nfunction* mix(rate,seconds,list,sea=true,limit=false){\n"),
 (" for(let o of list){\n  let d=delay(o),p=.24+.52*o.x/127"," for(let o of list){\n  yield\n  let d=delay(o),p=.24+.52*o.x/127"),
 ("function sound(rate=48000){\n return audio(rate,duration(),[...show,{t:end-.85,x:64,y:19,p:4}],true,true)\n}","""const score=rate=>[rate,duration(),[...show,{t:end-.85,x:64,y:19,p:4}],true,true]
function sound(rate=48000){return audio(...score(rate))}
let made
function prepare(){ // the sound of what they're about to watch, ready before they tap
 const g=mix(...score(32000)),mine=made={}
 const step=()=>{
  if(made!==mine)return
  const until=clock()+.008;let r
  do{r=g.next()}while(!r.done&&clock()<until)
  if(r.done)mine.buffer=r.value;else setTimeout(step,16)
 }
 setTimeout(step,250)
}"""),
 ("  offset=0;music=ac?sound(32000):null\n","  offset=0;music=ac?made?.buffer||sound(32000):null\n"),
 ("resize();build();ui();frame()\n","resize();build();ui();if(viewer)prepare();frame()\ndocument.fonts?.load('500 48px Jost').then(()=>{txt=null},()=>{})\n"),
 (" readShow();state=viewer?'ready':'make';build();ui()\n"," readShow();state=viewer?'ready':'make';build();ui();if(viewer)prepare()\n"),
 # an iphone lets sound start when a finger lifts, not when it lands
 (" if(state==='ready'||state==='resume'){start();return}\n if(state!=='make'"," if(state!=='make'"),
 ("sky.onpointerup=e=>{\n if(hold?.id!==e.pointerId)return\n","sky.onpointerup=e=>{\n if(hold?.id!==e.pointerId)return\n unlock()\n"),
 ("sky.onclick=e=>{if(!e.detail&&state==='make')launch()}","sky.onclick=e=>{if(state==='ready'||state==='resume')start();else if(!e.detail&&state==='make')launch()}"),
 # what's in the box changed, so a video made before this is out of date
 (" $('note').textContent='';$('link').hidden=true\n return build()"," $('note').textContent='';$('link').hidden=true;fresh()\n return build()"),
 ("$('share').hidden=!navigator.share\n",""),
 ("function fallback(url){\n $('link').value=url;$('link').hidden=false;$('link').select()\n}\n",""),
 # a period stuck on the end is taken off, and a link that lost its end says so
 (" let hash=location.hash.slice(1),s=hash.slice(0,-4)\n"," let hash=location.hash.slice(1).replace(/(%[0-9A-F]{2}|[^\\w-])+$/i,''),s=hash.slice(0,-4)\n"),
 (" if(viewer&&!load()){\n"," broken=viewer&&!load()&&!!location.hash.slice(1)\n if(viewer&&!shells.length){\n"),
 ("let viewer\n","let viewer,broken=false\n"),
 ("(name?name+', ':'')+'look up'","broken?'part of this link is missing. here’s a show anyway.':(name?name+', ':'')+'look up'"),
 ("$('copy').onclick=async()=>{\n let url=fields()\n try{await navigator.clipboard.writeText(url);$('note').textContent='link copied'}\n catch{fallback(url)}\n}\n$('share').onclick=async()=>{\n let url=fields()\n try{await navigator.share({url})}\n catch(e){if(e.name!=='AbortError')fallback(url)}\n}","""$('share').onclick=()=>GIFT.send(fields(),{info:$('note'),box:$('link')})
GIFT.fit(box)
// The whole show, as a real video made on this phone by movie.js. Nothing is uploaded.
const reel=$('film');let movie,file,busy=0
import('/weightless/movie.js').then(m=>movie=m,()=>{})
function fresh(){busy++;file=null;reel.disabled=false;reel.textContent='as a video'}
reel.onclick=async()=>{
 if(file){
  if(navigator.canShare?.({files:[file]})&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({files:[file]})}catch{}return}
  let a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();$('note').textContent='saved';return
 }
 fields()
 if(!movie){$('note').textContent='one sec, then try that again';return}
 let mine=++busy,size={width:1080,height:1350,fps:30}
 reel.disabled=true;reel.textContent='0%'
 try{
  if(!(await movie.canFilm({...size,sound:true})).ok)throw 0
  filming=true
  let out=await movie.film({...size,seconds:duration(),sound:sound(48000),bitrate:5e6,draw:(c,t)=>FIREWORKS.draw(c,t,1080,1350),onProgress:p=>{if(mine===busy)reel.textContent=round(p*100)+'%'}})
  if(mine===busy){file=new File([out.blob],'fireworks.mp4',{type:'video/mp4'});reel.textContent='send the video'}
 }catch(e){if(mine===busy){reel.textContent='as a video';$('note').textContent='no video from this browser. the link works everywhere.'}}
 finally{filming=false;if(mine===busy)reel.disabled=false}
}"""),
 # two sizes of sky would be painted again for every picture, so the page holds still while it's filming
 ("function frame(){\n","let filming=false\nfunction frame(){\n if(filming){requestAnimationFrame(frame);return}\n"),
],'js')
open(P+'fireworks.js','w',encoding='utf-8').write("/* A fireworks show you make with a finger and send somebody: pointcast.xyz/fireworks/\n * By Astra (GPT-6.3), December 26, 2026. The show travels in the link, after the #, so it never reaches a server. */\n"+js)
body=re.search(r'<canvas.*?</dialog>',s,re.S).group(0)
body=sub(body,[('<main>\n','<main>\n<a id="home" href="/hi/">pointcast</a>\n'),
 ('''<label>for <small>(optional)</small><input id="who" maxlength="40" autocomplete="off"></label>
<label>last line<input id="line" maxlength="48" value="happy new year"></label>
<button id="edit">back</button><button id="preview">watch</button><br>
<button id="copy" class="gold">copy link</button><button id="share" class="gold">share</button>
<div id="note" role="status"></div>''','''<div class="row"><h1>send it</h1><button id="edit" class="plain" aria-label="close">×</button></div>
<label>who it’s for <small>(optional)</small><input id="who" maxlength="40" autocomplete="off"></label>
<label>what the sky says at the end<input id="line" maxlength="48" value="happy new year"></label>
<button id="preview" class="plain">watch it first</button>
<div class="row send"><button id="share" class="gold">send it</button><button id="film" class="line">as a video</button></div>
<p id="note" role="status"></p>''')],'html')
def page(path,title,desc,here):
    e=lambda t:html.escape(t,quote=True); alt='Fireworks opening over a bay at dusk, with their light on the water and the lamps of a pier.'
    return f'''<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<meta name="theme-color" content="#141b2c">
<meta name="referrer" content="no-referrer">
{'<link rel="canonical" href="https://pointcast.xyz/fireworks/">' if here else '<meta name="robots" content="noindex">'}
<meta property="og:type" content="website">
<meta property="og:site_name" content="PointCast">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="https://pointcast.xyz/{path}">
<meta property="og:image" content="https://pointcast.xyz/fireworks/card.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{e(alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://pointcast.xyz/fireworks/card.jpg">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/weightless/jost.css">
<link rel="stylesheet" href="/hi/gift.css">
<link rel="stylesheet" href="/fireworks/fireworks.css">
{body}
<script src="/hi/gift.js"></script>
<script src="/fireworks/fireworks.js"></script>
</html>
'''
open(P+'index.html','w',encoding='utf-8').write(page('fireworks/','a fireworks show to send somebody','tap the sky, and make it say something at the end. they open it and look up.',True))
open(P+'you/index.html','w',encoding='utf-8').write(page('fireworks/you/','look up','somebody made you a fireworks show.',False))
