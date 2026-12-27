"""first light, all the way through: made, sent, opened, brought up by thumb, wiped, answered, read. python3 firstlight/try.py chrome|webkit [es]"""
import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; es='es' in sys.argv[2:]; root='/es' if es else ''; W=lambda a,b:b if es else a
with sync_playwright() as p:
    k=Kit(p,eng,390,844,1); g=k.new(root+'/firstlight/',film=eng=='chrome',wait=900)
    g.locator('#make').tap(); g.wait_for_timeout(400); g.locator('dialog input[dir]').fill('juniper'); g.locator('dialog select').select_option(index=3); g.locator('dialog textarea').fill(W('the kettle’s on. come over when you’re up.','ya está el agua. ven cuando te levantes.')); k.shot(g)
    g.locator('#send').tap(); g.wait_for_timeout(700); u=g.evaluate("window.__copied||document.querySelector('input[readonly]').value||''"); print('link',u.split('#')[0][-24:],len(u))
    o=k.other(); q=o.c.new_page(); q.on('pageerror',lambda e:k.er.append(str(e)[:200])); q.goto(u); q.wait_for_timeout(1000); k.shot(q); print(q.title(),'|',q.locator('#say').inner_text(),'|',q.locator('#go').inner_text())
    b=q.locator('body>canvas').bounding_box(); x=b['x']+b['width']/2; y=b['y']+b['height']*.9
    if eng=='chrome':
        s=o.c.new_cdp_session(q); T=lambda t,x=0,y=0:s.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[] if t=='touchEnd' else [{'x':x,'y':y,'id':1}]})
        T('touchStart',x,y)
        for j in range(30):
            T('touchMove',x,y-j*b["height"]*.0275); q.wait_for_timeout(50)
            if j in (8,17): k.shot(q)
        T('touchEnd'); q.wait_for_timeout(500); k.shot(q); print(q.locator('#say').inner_text(),'|',q.locator('#go').inner_text())
        y=b['y']+b['height']*.45; T('touchStart',x-80,y)
        for j in range(22): T('touchMove',x-80+j*8,y+(20 if j%2 else -20)); q.wait_for_timeout(40)
        T('touchEnd')
    else:
        q.locator('#go').tap(); q.wait_for_timeout(4000); k.shot(q); q.wait_for_timeout(5400); k.shot(q); print(q.locator('#say').inner_text(),'|',q.locator('#go').inner_text()); q.locator('#go').tap()
    q.wait_for_timeout(6900); k.shot(q); print(q.locator('#say').inner_text(),'|',q.locator('#go').inner_text())
    for _ in range(2): q.locator('#go').tap(); q.wait_for_timeout(1500)
    k.shot(q); print('dialog',q.evaluate("document.querySelector('dialog').open")); q.locator('dialog textarea').fill(W('on my way','ya voy')); q.locator('#send').tap(); q.wait_for_timeout(700); v=q.evaluate("window.__copied||document.querySelector('input[readonly]').value||''"); print('back',v!=u,len(v))
    r=k.c.new_page(); r.goto(v); r.wait_for_timeout(700); 
    for _ in range(2): r.locator('#go').tap(); r.wait_for_timeout(9400 if _==0 else 7000)
    k.shot(r); print(r.locator('#say').inner_text(),'|',r.locator('#go').inner_text())
    if eng=='chrome':
        g.locator('#film').tap(); 
        for _ in range(60):
            g.wait_for_timeout(1000)
            if g.locator('#film').inner_text() in ('send or save','enviar o guardar','try again','otra vez'): break
        print('film:',g.locator('#film').inner_text())
        with g.expect_download() as d: g.locator('#film').tap()
        d.value.save_as('/home/claude/work/firstlight/v'+('-es' if es else '')+'.mp4')
    print('errors',k.er); k.sheet(f'/tmp/fl-{eng}{"-es" if es else ""}.jpg',620,12); k.b.close()
