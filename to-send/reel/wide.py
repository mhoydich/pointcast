import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); c=b.new_context(viewport={'width':390,'height':844},device_scale_factor=3,is_mobile=True,has_touch=True)
    for path in ['/clips/for/','/clips/for/juniper?say=birthday','/clips/happy-birthday','/clips/']:
        g=c.new_page(); g.goto('http://127.0.0.1:8799'+path); g.wait_for_timeout(900)
        print(path,g.evaluate("""()=>{ const w=innerWidth, out=[]; for(const e of document.querySelectorAll('body *')){ const r=e.getBoundingClientRect(); if(r.right>391) out.push(e.tagName+'#'+e.id+'.'+(typeof e.className==='string'?e.className:'')+' '+Math.round(r.left)+'-'+Math.round(r.right)); } return [w,document.documentElement.scrollWidth,out.slice(0,8)]; }""")); g.close()
    g=c.new_page(); g.goto('http://127.0.0.1:8799/clips/for/'); print('encoder says',g.evaluate("""async()=>{ const c=document.createElement('canvas'); c.width=1080; c.height=1350; const x=c.getContext('2d',{alpha:false}); x.fillStyle='#c03050'; x.fillRect(0,0,1080,1350); let cs=null; const e=new VideoEncoder({output(k,m){ if(m&&m.decoderConfig) cs=m.decoderConfig.colorSpace; },error(){}}); e.configure({codec:'avc1.640028',width:1080,height:1350,bitrate:4e6,framerate:30,avc:{format:'avc'}}); const f=new VideoFrame(c,{timestamp:0}); const s=f.colorSpace; e.encode(f,{keyFrame:true}); f.close(); await e.flush(); return [JSON.stringify(cs),cs&&cs.matrix,cs&&cs.fullRange,cs&&cs.transfer,cs&&cs.primaries,'frame',s.matrix,s.fullRange,s.transfer]; }"""))
    b.close()
