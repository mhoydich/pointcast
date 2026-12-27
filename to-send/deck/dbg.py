from playwright.sync_api import sync_playwright
import look
with sync_playwright() as p:
    b=look.browser(p); c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:400])); g.on('console',lambda m:er.append('c:'+m.text[:300]) if m.type=='error' else None)
    body=look.hook(); g.route('**/weightless/film.js*',lambda r:r.fulfill(body=body,content_type='text/javascript'))
    g.goto('http://127.0.0.1:8799/sign/'); g.wait_for_timeout(1500); g.tap('#who'); g.keyboard.type('juniper'); g.tap('#from'); g.keyboard.type('alex'); g.wait_for_timeout(500); g.tap('#make button[type=submit]')
    for i in range(9): g.wait_for_timeout(4000); print(g.evaluate("[document.body.dataset.mode,__f.t().toFixed(1),__f.CARD,__f.ACTS.map(a=>[a.id,a.to.toFixed(1)]).join(' '),document.getElementById('spells').textContent]"),er[:3])
    b.close()
