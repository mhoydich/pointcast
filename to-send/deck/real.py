import io,sys,time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.webkit.launch(); kw=dict(p.devices['iPhone 15']); kw.pop('default_browser_type',None); pages=[]
    for path in sys.argv[1:]:
        c=b.new_context(**kw); g=c.new_page(); er=[]; g.on('pageerror',lambda e,er=er:er.append(str(e)[:200])); g.on('crash',lambda *_,er=er:er.append('CRASH')); g.on('console',lambda m,er=er:er.append(m.text[:160]) if m.type=='error' else None); g.goto('http://127.0.0.1:8799'+path); g.wait_for_timeout(600); g.locator('#play').tap(); t=time.time(); seen=[]
        while time.time()-t<90:
            g.wait_for_timeout(1500); s=g.evaluate("[document.body.dataset.mode,document.querySelector('.spell:not(.gone):not(.words)')?.className.split(' ')[1]||'',document.querySelectorAll('.spell .on').length]")
            if not seen or seen[-1]!=s[1]: seen.append(s[1])
            if s[0]=='after': break
        print(path,round(time.time()-t,1),'s',s,seen,'errors',er[:3],flush=True); c.close()
    b.close()
