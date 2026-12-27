import sys,math; sys.path.insert(0,'/home/claude/work/house'); from tools import *
a=sys.argv[1:]; eng='webkit' if 'webkit' in a else 'chrome'; ES='/es' if 'es' in a else ''
with sync_playwright() as p:
    k=Kit(p,eng); g=k.new(ES+'/string/',wait=1500); k.shot(g)
    q=lambda s:g.evaluate(s); r=q("(()=>{const r=document.querySelector('#floor').getBoundingClientRect();return [r.left,r.top,r.width,r.height]})()"); X=lambda x,y:(r[0]+r[2]*x/400,r[1]+r[3]*y/500)
    # pull it like a person: a handful of drags along the floor
    n=0
    for i in range(16):
        if q("!document.querySelector('#words').hidden"): break
        x0,y0=X(210,440 if i else 445); pts=[(x0+math.sin(j/3+i)*26,y0-20+math.cos(j/2)*18-j*1.5) for j in range(16)]
        k.drag(g,pts,step=22); g.wait_for_timeout(260); n+=1
        if i in (0,1,3,5,7,9): k.shot(g)
    g.wait_for_timeout(1400); k.shot(g); print('drags',n,'|',q("document.querySelector('#words').textContent"),'|',q("document.querySelector('#floor').getAttribute('aria-label')"))
    # wind it back round and round
    g.locator('#wind').click(); g.wait_for_timeout(400); k.shot(g); cx,cy=X(200,270)
    for i in range(12):
        if q("document.body.classList.contains('writing')"): break
        k.drag(g,[(cx+92*math.cos(j/16*6.283),cy+92*math.sin(j/16*6.283)) for j in range(33)],step=14)
        if i==2: k.shot(g)
    g.wait_for_timeout(900); print('writing',q("document.body.classList.contains('writing')")); k.shot(g)
    # draw a line
    d=q("(()=>{const r=document.querySelector('#pad').getBoundingClientRect();return [r.left,r.top,r.width,r.height]})()"); Y=lambda x,y:(d[0]+d[2]*x,d[1]+d[3]*y)
    pts=[Y(.1+.8*t/60,.5+.28*math.sin(t/60*18.8)) for t in range(61)]; k.drag(g,pts,step=8); g.wait_for_timeout(400); k.shot(g)
    g.locator('#message').fill('a wave from the ferry' if not ES else 'un saludo desde el barco'); g.locator('#maker button[type=submit]').click(); g.wait_for_timeout(900); k.shot(g)
    g.locator('#auto').click(); g.wait_for_timeout(9500); k.shot(g); print('end',q("document.querySelector('#words').textContent"))
    g.locator('#send').click(); g.wait_for_timeout(500); print(q("document.querySelector('#status').textContent")); b=g.locator('#status button').first
    if b.count(): b.click(); g.wait_for_timeout(400)
    u=k.copied(g); print(len(u or ''),(u or '')[:80]); k.shot(g)
    if u:
        h=k.other() if hasattr(k,'other') else k; o=h.new(u,wait=1500); h.shot(o); o.locator('#auto').click(); o.wait_for_timeout(9500); h.shot(o); print('them:',o.evaluate("document.querySelector('#words').textContent")); k.S=k.S if h.S is k.S else k.S+h.S
    print('errors',k.er); k.sheet(f'/tmp/pull.jpg',640,9); k.b.close()
