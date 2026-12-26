import re,html
s=open('/home/claude/work/clink/astra.html',encoding='utf-8').read(); P='/home/claude/pointcast/public/clink/'
css=re.search(r'<style>\n(.*?)\n</style>',s,re.S).group(1); js=re.search(r'<script>\n(.*?)\n</script>',s,re.S).group(1)
def sub(t,pairs,where):
    for a,b in pairs:
        assert t.count(a)==1,(where,t.count(a),a[:80]); t=t.replace(a,b)
    return t
F='Futura,"Century Gothic",system-ui,sans-serif'
css=css.replace(F,'Jost,'+F)
css=sub(css,[('.row{justify-content:space-between}','.row{justify-content:space-between}\n.send button{flex:1;padding:0 12px;white-space:nowrap}\n.line{background:none;color:inherit;border:1.5px solid #fff8e8a0}\nh1{font:inherit;font-size:22px;margin:0}\n#status{text-align:center;font-size:15px;min-height:1.3em}\n#home{position:fixed;left:calc(20px + env(safe-area-inset-left));top:calc(12px + env(safe-area-inset-top));line-height:48px;font-size:14px;letter-spacing:.035em;color:inherit;opacity:.66;text-decoration:none}')],'css')
open(P+'clink.css','w',encoding='utf-8').write('/* a toast you send somebody, pointcast.xyz/clink/ */\n'+css+'\n')
js=sub(js,[
 ("font='px "+F+"'","font='px Jost,"+F+"'"),
 ("status=$('[role=status]')","status=$('#status')"),
 (" if(!film&&!hit){\n  if(person)c.fillText('for '+person,0,top-33,limit)\n  c.fillText('bring yours over',0,top)\n }",
  " if(!hit){\n  if(person)c.fillText('for '+person,0,film?top:top-33,limit)\n  if(!film)c.fillText('bring yours over',0,top)\n }"),
 ("size=cl(22*d/S,19,26),limit","size=film?25:cl(22*d/S,19,26),limit"),
 (""" let rows=[],s=''
 for(let word of toast.split(/\\s+/)){
  if(s&&c.measureText(s+' '+word).width>limit){rows.push(s);s=''}
  for(let ch of (s?' ':'')+word){
   if(c.measureText(s+ch).width>limit){rows.push(s);s=''}
   s+=ch
  }
 }
 rows.push(s)
""",""" let rows=wrap(limit)
 if(rows.length>1)for(let i=1;i<9;i++){ // lines of about the same length, never one word alone
  let fit=wrap(limit*(1-i*.05))
  if(fit.length>rows.length)break
  rows=fit
 }
"""),
 ("const toasts=`","""function wrap(limit){
 let rows=[],s=''
 for(let word of toast.split(/\\s+/)){
  if(s&&c.measureText(s+' '+word).width>limit){rows.push(s);s=''}
  for(let ch of (s?' ':'')+word){
   if(c.measureText(s+ch).width>limit){rows.push(s);s=''}
   s+=ch
  }
 }
 rows.push(s)
 return rows
}
const toasts=`"""),
 ("function draw(){\n cancelAnimationFrame(frame)\n","function draw(){\n cancelAnimationFrame(frame)\n if(filming)return\n"),
 ("let down,start,age=-1","let filming=false,down,start,age=-1"),
 ("$('form').oninput=()=>{link.hidden=true;status.textContent=''}","$('form').oninput=()=>{link.hidden=true;status.textContent='';fresh()}"),
 (" word.value=s;word.oninput();word.focus()\n link.hidden=true;status.textContent=''\n"," word.value=s;word.oninput();word.focus()\n link.hidden=true;status.textContent='';fresh()\n"),
 ("function load(){\n","""// The two glasses, the clink and the toast, as a real video made on this phone by movie.js. Nothing is uploaded.
const reel=$('#film');let movie,file,busy=0
import('/weightless/movie.js').then(m=>movie=m,()=>{})
function fresh(){busy++;file=null;reel.disabled=false;reel.textContent='as a video'}
reel.onclick=async()=>{
 if(file){
  if(navigator.canShare?.({files:[file]})&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({files:[file]})}catch{}return}
  let a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();status.textContent='saved';return
 }
 let s=word.value.trim()
 if(s.length<=3){word.setCustomValidity('to what, exactly?');word.reportValidity();return}
 if(!movie){status.textContent='one sec, then try that again';return}
 let mine=++busy,size={width:1080,height:1350,fps:30},was=[left,right,toast,person]
 reel.disabled=true;reel.textContent='0%';status.textContent=''
 try{
  if(!(await movie.canFilm({...size,sound:true})).ok)throw 0
  filming=true;[left,right,toast,person]=[send.selectedIndex,left,s,name.value.trim()]
  let made=await movie.film({...size,seconds:CLINK.seconds,sound:await CLINK.sound(48000),bitrate:4e6,draw:(c,t)=>CLINK.draw(c,t,1080,1350),onProgress:p=>{if(mine===busy)reel.textContent=Math.round(p*100)+'%'}})
  if(mine===busy){file=new File([made.blob],'clink.mp4',{type:'video/mp4'});reel.textContent='send the video'}
 }catch(e){if(mine===busy){reel.textContent='as a video';status.textContent='no video from this browser. the link works everywhere.'}}
 finally{if(filming){filming=false;[left,right,toast,person]=was;draw()}if(mine===busy)reel.disabled=false}
}
function load(){
"""),
 ("window.onresize=resize;window.onhashchange=load\nload()\n","window.onresize=resize;window.onhashchange=load\nload()\ndocument.fonts?.load('300 22px Jost').then(()=>draw(),()=>{})\n"),
],'js')
open(P+'clink.js','w',encoding='utf-8').write("/* Two glasses and a toast, to send somebody: pointcast.xyz/clink/\n * By Astra (GPT-6.3), December 26, 2026. The toast travels in the link, after the #, so it never reaches a server. */\n"+js+'\n')
body=re.search(r'<canvas.*?</form></dialog>',s,re.S).group(0)
body=sub(body,[('<footer>','<a id=home href=/hi/>pointcast</a>\n<footer>'),('<div class=row>write a toast<button','<div class=row><h1>write a toast</h1><button'),
 ('<button>send it</button>\n<div role=status></div>','<div class="row send"><button>send it</button><button type=button id=film class=line>as a video</button></div>\n<div id=status role=status></div>')],'html')
def q(m): # attributes in quotes, like every other page here
    return re.sub(r'=([^\s"\'>]+)(?=[\s>/])',lambda k:'="'+k.group(1)+'"',m.group(0))
body=re.sub(r'<[a-zA-Z][^>]*>',lambda m:q(m) if '="' not in m.group(0) else re.sub(r'(\s[\w-]+)=([^\s"\'>]+)(?=[\s>])',r'\1="\2"',m.group(0)),body)
def page(path,title,desc,alt,here):
    e=lambda t:html.escape(t,quote=True)
    return f'''<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<meta name="theme-color" content="#141b2c">
<meta name="referrer" content="no-referrer">
{'<link rel="canonical" href="https://pointcast.xyz/clink/">' if here else '<meta name="robots" content="noindex">'}
<meta property="og:type" content="website">
<meta property="og:site_name" content="PointCast">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="https://pointcast.xyz/{path}">
<meta property="og:image" content="https://pointcast.xyz/clink/card.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{e(alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://pointcast.xyz/clink/card.jpg">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/weightless/jost.css">
<link rel="stylesheet" href="/clink/clink.css">
{body}
<script src="/clink/clink.js"></script>
</html>
'''
alt='A glass of something bubbly and a mug of tea touching, in a dark room with warm lights.'
open(P+'index.html','w',encoding='utf-8').write(page('clink/','a toast to send somebody','pick a drink and write a toast. they bring their glass over, and it clinks.',alt,True))
open(P+'you/index.html','w',encoding='utf-8').write(page('clink/you/','somebody raised a glass to you','bring yours over.',alt,False))
print(open(P+'index.html').read()[1500:])
