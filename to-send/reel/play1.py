import sys
from playwright.sync_api import sync_playwright
eng,mode,u=sys.argv[1:4]
with sync_playwright() as p:
    b=p.webkit.launch() if eng=='webkit' else p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=b.new_page(); g.goto('http://127.0.0.1:8799/clips/')
    print(eng,mode,u,g.evaluate("""async([mode,u])=>{ const v=document.createElement('video'); v.muted=true; v.playsInline=true; v.src=mode==='http'?u:URL.createObjectURL(new Blob([await (await fetch(u)).blob()],{type:'video/mp4'})); document.body.append(v); await new Promise(r=>{ v.onloadeddata=r; v.onerror=r; setTimeout(r,5000); }); return [v.duration,v.videoWidth,v.readyState,v.error&&[v.error.code,v.error.message]]; }""",[mode,u]),flush=True); b.close()
