"""the four in Safari's engine: open, do the thing, send, open what was sent"""
import io,math
from playwright.sync_api import sync_playwright
from PIL import Image
B='http://127.0.0.1:8799'; W,H=390,844
with sync_playwright() as p:
    b=p.webkit.launch(); er=[]; S=[]
    for touch in (False,True):
        c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=2,has_touch=touch,is_mobile=touch); c.add_init_script("Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>{window.__clip=t}}})")
        def new(u):
            g=c.new_page(); g.on('pageerror',lambda e:er.append(u[22:50]+' '+str(e)[:300])); g.goto(u); g.wait_for_timeout(700); return g
        def drag(g,pts,hold=0):
            g.mouse.move(*pts[0]); g.mouse.down(); g.wait_for_timeout(hold)
            for q in pts[1:]: g.mouse.move(*q); g.wait_for_timeout(18)
            g.mouse.up()
        def gate(g):
            up=g.evaluate("()=>!!document.getElementById('startHere')&&!document.getElementById('startHere').hidden")
            if up: g.locator('#startHere').click(); g.wait_for_timeout(900); return 'gate, then '+('gone' if g.evaluate("()=>document.getElementById('startHere').hidden") else g.locator('#startHere').inner_text()+' / silent '+str(g.locator('#silentStart').is_visible()))
            return 'no gate'
        def past(g):
            if g.evaluate("()=>!!document.getElementById('silentStart')&&!document.getElementById('silentStart').hidden"): g.locator('#silentStart').click(); g.wait_for_timeout(200)
        print('touch',touch,'coarse',new(B+'/hi/').evaluate("matchMedia('(any-pointer:coarse)').matches"))
        g=new(B+'/sparkler/'); print(' sparkler',gate(g)); past(g); drag(g,[(W*.25+i*W*.02,H*.38+40*math.sin(i*.5)) for i in range(26)]); g.wait_for_timeout(500); g.locator('#send').click(); g.wait_for_timeout(300); l=g.evaluate('window.__clip'); print('  ',g.locator('#note').inner_text(),len(l)); h=new(l); print('   there',h.locator('#prompt').inner_text(),'|',gate(h)); past(h); h.wait_for_timeout(200)
        if h.locator('#prompt').is_visible(): h.locator('#prompt').click()
        h.wait_for_timeout(4200); print('   reply',h.locator('#reply').is_visible())
        g=new(B+'/fortune/'); print(' cookie',gate(g)); past(g); cx,cy=W*.45,H*.43; drag(g,[(cx,cy)]+[(cx+i*2,cy+i*9) for i in range(1,16)],hold=1500); g.wait_for_timeout(1300); print('   read',g.locator('#read').text_content()); g.locator('#write').click(); g.locator('textarea').fill('soon.'); g.locator('form .send button').first.click(); g.wait_for_timeout(300); l=g.evaluate('window.__clip'); h=new(l); print('   there',gate(h)); past(h); h.locator('canvas').focus(); [ (h.keyboard.press('Enter'),h.wait_for_timeout(1000)) for _ in range(3) ]; h.wait_for_timeout(500); print('   read',h.locator('#read').text_content())
        g=new(B+'/clink/'); print(' toast',gate(g)); past(g); x,y=W*.72,H*.5; drag(g,[(x-i*7,y-i*2) for i in range(20)]); g.wait_for_timeout(1600); print('   read',g.locator('#read').text_content()); g.locator('#write').click(); g.wait_for_timeout(200); g.locator('textarea').fill('to us.'); g.locator('form .send button').first.click(); g.wait_for_timeout(300); l=g.evaluate('window.__clip'); h=new(l); print('   there',gate(h)); past(h); h.wait_for_timeout(200); h.screenshot(path=f'/home/claude/work/gift/wk-{touch}.png'); h.locator('canvas').focus(); h.keyboard.press('Enter'); h.wait_for_timeout(2600); print('   read',h.locator('#read').text_content())
        c.close()
    print('errors',er); b.close()
