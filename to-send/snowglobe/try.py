import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('footer small').inner_text(),[b.inner_text() for b in g.locator('button').all() if b.is_visible()])
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/snowglobe/',film=True,wait=1500); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g))
    k.drag(g,[(w*.45+t*w*.03,h*.4) for t in range(10)],step=12)
    for ms in (350,900,2500,6500): g.wait_for_timeout(ms); k.shot(g)
    g.locator('#wind').tap(); g.wait_for_timeout(500); k.shot(g)
    g.touchscreen.tap(w/2,h*.4); g.wait_for_timeout(500); k.shot(g)
    g.locator('#make').tap(); g.wait_for_timeout(400); k.shot(g); f=g.locator('dialog select'); print('selects',f.count(),g.locator('dialog input').first.input_value())
    for i,v in enumerate(('lighthouse','fox','holding hands','boat','dusk','letters')): f.nth(i).select_option(v)
    g.locator('#line').tap(); print('line:',g.locator('dialog input').first.input_value()); g.locator('dialog input').first.fill('meet me by the water, juniper.')
    if film: k.film(g,'#film',f'/home/claude/work/snowglobe/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.locator('#back').tap(); g.wait_for_timeout(700); k.shot(g); g.close()
    q=k.new(l+'.',wait=1200); k.shot(q); print('they open it:',st(q)); q.locator('#shake').tap(); q.wait_for_timeout(1300); k.shot(q); q.wait_for_timeout(9500); k.shot(q); q.close()
    q=k.new('/snowglobe/',wait=500); m=q.evaluate("()=>[['أمل',5,3,9,8,0,3],['the bakery opens at six and so do we ok',2,1,2,6,3,2],['quiet',3,7,10,5,1,1],['bus',4,5,4,1,2,4]].map(([s,...n])=>location.origin+'/snowglobe/you/#'+GIFT.write([...n,s]))"); q.close()
    for u in m: q=k.new(u,wait=900); q.locator('#shake').tap(); q.wait_for_timeout(3800); k.shot(q); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/snowglobe/you/')): q=k.new(u,wait=700); print(name,st(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/snowglobe/try-{eng}-{w}.jpg',620,8); k.b.close()
