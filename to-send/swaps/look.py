import sys
from playwright.sync_api import sync_playwright
q=sys.argv[1]; out=sys.argv[2]; H=int(sys.argv[3]) if len(sys.argv)>3 else 1500
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':1900,'height':H}); g.on('console',lambda m:print(m.text[:200])); g.on('pageerror',lambda e:print('ERR',str(e)[:300])); g.goto('http://127.0.0.1:8799/swaps/test.html?'+q); g.wait_for_function("document.title==='done'",timeout=20000); g.wait_for_timeout(200); g.screenshot(path=out,type='jpeg',quality=90); b.close()
