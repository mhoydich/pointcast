import time,io
from playwright.sync_api import sync_playwright
from PIL import Image
ARGS=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']
OVER="[...document.querySelectorAll('main button, main input:not([type=radio]), main p, main h1')].filter(e=>getComputedStyle(e.closest('section')).visibility==='visible'&&e.offsetHeight).map(e=>[e.id||e.className||e.tagName,e.getBoundingClientRect()]).filter(([,r])=>r.bottom>innerHeight+1||r.top<0||r.right>innerWidth+1||r.left<-1).map(([n,r])=>n+' '+Math.round(r.top)+'-'+Math.round(r.bottom))"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=ARGS); er=[]; ims=[]
    for w,h,m in ((375,667,True),(844,390,True)):
        for f in ('test-make.html','test.html'):
            c=b.new_context(viewport={'width':w,'height':h},is_mobile=m,has_touch=m); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)[:200])); g.goto('file:///home/claude/work/live/'+f); time.sleep(1.4); ims.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB')); o=g.evaluate(OVER)
            if f=='test.html': g.evaluate("__film.set({name:'grandma & grandpa'})"); g.click('#play'); time.sleep(.2); g.evaluate('__film.seek(__film.CARD-2)'); time.sleep(5); ims.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB')); o+=g.evaluate(OVER)
            print(w,h,f,'off screen:',o); c.close()
    H=420; r=[i.resize((round(i.width*H/i.height),H),Image.LANCZOS) for i in ims]; rows=[r[:3],r[3:6],[]]; W=max(sum(i.width+6 for i in q) for q in rows); s=Image.new('RGB',(W,3*(H+6))); 
    for y,q in enumerate(rows):
        x=0
        for i in q: s.paste(i,(x,y*(H+6))); x+=i.width+6
    s.save('screens.png'); print(s.size,'errors',er); b.close()
