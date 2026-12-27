import json,time
from playwright.sync_api import sync_playwright
names=['jo','juniper','zoë',"maximilian o'connor",'st. john-smith','sandy','anders','Юлия','美咲','x','grand-ma','a&b&c&d&e']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); out={}
    for f in ('test.old.html','test.html'):
        g=b.new_page(viewport={'width':300,'height':200}); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:200])); g.goto('file:///home/claude/work/live/'+f); time.sleep(.6)
        out[f]=[g.evaluate("n=>JSON.stringify(__film.compose(__film.cleanName(n)).map(({p,...e})=>Object.fromEntries(Object.entries(e).filter(([,v])=>v!==undefined).sort().map(([k,v])=>[k,typeof v==='number'?+v.toFixed(6):v]))))",n) for n in names]; print(f,'errors',er)
        if f=='test.html':
            print(json.dumps(g.evaluate("['mom & dad','jo + sam','mom and dad','a & b & c','sandy','& jo','jo &','a&b&c&d&e','rosencrantz & guildenst'].map(n=>[n,__film.castOf(n)])"),ensure_ascii=False))
            print('mom & dad, by room:',g.evaluate("(()=>{const S=__film.compose('mom & dad').filter(e=>e.k==='n'&&e.p!=null),r={};for(const e of S)(r[__film.ACTS[e.a].id]??=[]).push([e.p,+((e.t-__film.ACTS[e.a].from)*1.1).toFixed(2),e.m,e.i]);return JSON.stringify(r)})()"))
            fr=json.load(open('friends.json')); g.set_viewport_size({'width':1320,'height':560})
            g.evaluate("""(F)=>{document.body.innerHTML='<canvas id=q width=2640 height=1120 style="position:fixed;left:0;top:0;width:1320px;height:560px;background:linear-gradient(#24394c,#c9a98a)"></canvas>';const c=document.getElementById('q').getContext('2d');const one=(n,x,y,yaw,h,t)=>{const k=document.createElement('canvas');k.width=k.height=h*1.25;const z=k.getContext('2d');__film.drawNoun({n,c:z,yTop:-.56,yaw,pitch:.05,fov:2.286*k.width,hw:k.width/2,hh:k.width/2});c.drawImage(k,x-k.width/2,y-k.width/2);c.fillStyle='#fff';c.font='30px sans-serif';c.textAlign='center';c.fillText(t,x,y+h*.6)};F.forEach((f,i)=>{const X=270+(i%5)*520,Y=250+(i>4?560:0);one(__film.FLOAT[0].n,X-100,Y,.3,380,'');one(__film.nounFrom(f.palette,f.parts),X+130,Y,-.3,380,f.name)})}""",fr); time.sleep(.5); g.screenshot(path='friends.png')
        g.close()
    print('single names identical:',[n for n,x,y in zip(names,out['test.old.html'],out['test.html']) if x!=y] or 'all of them'); b.close()
