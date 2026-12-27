import sys
from playwright.sync_api import sync_playwright
base=sys.argv[1]
with sync_playwright() as p:
    for eng in ('chrome','safari'):
        import look; b=look.browser(p,eng); c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True); g=c.new_page(); g.goto(base+'/pass/alex'); g.wait_for_timeout(1500); g.tap('#play'); g.wait_for_function("document.body.dataset.mode==='after'",timeout=60000); g.wait_for_timeout(900)
        r=g.evaluate("(()=>{const e=document.getElementById('mine'),r=e.getBoundingClientRect(),t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return [t&&(t.id||t.tagName),getComputedStyle(e).pointerEvents,r.left+r.width/2,r.top+r.height/2]})()"); g.touchscreen.tap(r[2],r[3]); g.wait_for_timeout(400); g.keyboard.type('sam',delay=60); g.wait_for_timeout(500)
        print(eng,'under the finger:',r[0],'|',r[1],'| focused:',g.evaluate("document.activeElement.id"),'| typed:',g.evaluate("document.getElementById('mine').value"),'|',g.evaluate("document.getElementById('which').textContent")); b.close()
