from playwright.sync_api import sync_playwright
JS="""async(list)=>{ const out={}; const go=async(k,src)=>{ const v=document.createElement('video'); v.muted=true; v.playsInline=true; v.src=src; document.body.append(v); const t0=Date.now(); await new Promise(r=>{ v.onloadeddata=r; v.onerror=r; setTimeout(r,6000); }); let played=''; try{ await v.play(); await new Promise(r=>setTimeout(r,900)); played=v.currentTime.toFixed(2); }catch(e){ played=e.name; } out[k]=[v.duration,v.videoWidth,v.readyState,'played '+played,v.error&&[v.error.code,v.error.message]]; v.remove(); };
 for(const u of list){ await go('http '+u,u); const b=await (await fetch(u)).blob(); await go('blob '+u,URL.createObjectURL(new Blob([b],{type:'video/mp4'}))); } return out; }"""
with sync_playwright() as p:
    for eng in ('webkit','chrome'):
        b=p.webkit.launch() if eng=='webkit' else p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=b.new_page(); g.goto('http://127.0.0.1:8799/clips/'); r=g.evaluate(JS,['/weightless/clips/thank-you-brother.mp4','/t/w.mp4','/t/w-remux.mp4','/t/c.mp4','/t/h.mp4']); print(eng); [print('  ',k,v) for k,v in r.items()]; b.close()
