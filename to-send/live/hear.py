import sys,time,base64,subprocess,json
from playwright.sync_api import sync_playwright
HOOK="""(()=>{const C=AudioNode.prototype.connect;AudioNode.prototype.connect=function(d,...a){if(d instanceof AudioDestinationNode){if(!window.__sd){const s=window.__sd=this.context.createMediaStreamDestination();const r=new MediaRecorder(s.stream,{mimeType:'audio/webm;codecs=opus',audioBitsPerSecond:320000});window.__ch=[];r.ondataavailable=e=>__ch.push(e.data);r.start(1000);window.__rec=r}C.call(this,window.__sd)}return C.call(this,d,...a)}})()"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']); 
    for n in sys.argv[1:]:
        c=b.new_context(viewport={'width':480,'height':300}); c.add_init_script(HOOK); pg=c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:200])); pg.goto('file:///home/claude/work/live/test.html'); time.sleep(1); pg.evaluate('n=>__film.set({name:n})',n); pg.click('#play'); time.sleep(60)
        d=pg.evaluate("new Promise(r=>{__rec.onstop=()=>{const f=new FileReader;f.onload=()=>r(f.result.split(',')[1]);f.readAsDataURL(new Blob(__ch))};__rec.stop()})"); w='hear-'+n.replace(' ','_')+'.webm'; open(w,'wb').write(base64.b64decode(d)); print(n,len(d),er,pg.evaluate('__film.info()')); c.close()
    b.close()
