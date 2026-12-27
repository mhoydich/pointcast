import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/grapes/'
say=lambda g:g.locator('#say').inner_text(); info=lambda g:g.locator('dialog #status').inner_text(); go=lambda g:g.locator('#go')
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/grapes/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',say(g),'|',go(g).inner_text())
    go(g).tap(); g.wait_for_timeout(500); print('bells:',say(g)); go(g).tap(); g.wait_for_timeout(300); k.shot(g); print('too early:',say(g)); g.wait_for_timeout(6000)
    b=g.locator('canvas').bounding_box(); at=lambda x,y:(b['x']+x/360*b['width'],b['y']+y/450*b['height'])
    k.drag(g,[at(102+i*7,197+i*17) for i in range(12)],step=30); g.wait_for_timeout(350); k.shot(g); print('dragged one:',say(g)); go(g).tap(); g.wait_for_timeout(200); print('too soon:',say(g))
    for i in range(14):
        g.wait_for_timeout(2900)
        if go(g).is_disabled(): break
        go(g).tap()
        if i in (4,8): g.wait_for_timeout(300); k.shot(g)
    g.wait_for_timeout(1900); k.shot(g); print('the end:',say(g).replace('\n',' / ')); g.wait_for_timeout(2600); k.shot(g); print('after:',say(g).replace('\n',' / '),'|',[x.inner_text() for x in g.locator('nav button:visible').all()])
    g.locator('#read').tap(); g.wait_for_timeout(300); print('big:',repr(g.locator('#bigger p').inner_text()[:90])); g.wait_for_timeout(300); g.locator('#bigger button').tap(); g.wait_for_timeout(400); print('closed:',not g.evaluate("!!document.querySelector('#bigger[open]')"))
    go(g).tap(); g.wait_for_timeout(300); k.shot(g); g.locator('#send').tap(); g.wait_for_timeout(200); print('empty wish:',info(g)); g.locator('#reply input').fill('a very long nap, on purpose'); g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print('reply:',info(g),len(l)); g.close()
    q=k.new(l); k.shot(q); print('their answer:',say(q).replace('\n',' / ')); go(q).tap(); q.wait_for_timeout(1200); k.shot(q); q.close()
    g=k.new('/grapes/',film=True); g.locator('#make').tap(); g.wait_for_timeout(300); k.shot(g); T=g.locator('#list textarea'); print(T.count(),[T.nth(i).input_value() for i in (0,11)]); g.locator('#name').fill('Juniper')
    for i,s in ((0,'a dog who comes when he’s called'),(3,'قطة تنام على الكتاب'),(7,'지우의 첫 자전거'),(11,'no more printers. 🖨️')): T.nth(i).fill(s)
    T.nth(5).fill('one too many'); T.nth(5).blur(); g.wait_for_timeout(150); print('five:',info(g)); T.nth(5).fill(''); T.nth(5).blur(); g.wait_for_timeout(150); print('back to:',T.nth(5).input_value(),'|',info(g)); k.shot(g)
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','dialog #status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close(); q=k.new(l); k.shot(q); print('theirs:',say(q).replace('\n',' / ')); go(q).tap(); q.wait_for_timeout(6300); go(q).tap(); q.wait_for_timeout(500); k.shot(q); print(say(q)); q.close()
    q=k.new('/grapes/',wait=200); u=q.evaluate("location.origin+'/grapes/you/#'+GIFT.write(['W'.repeat(24),0,'W'.repeat(32),1,'W'.repeat(32),2,'W'.repeat(32),3,'W'.repeat(32)])"); q.close(); q=k.new(u); k.shot(q); print('widest',len(u),say(q)[:70].replace('\n',' / ')); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/grapes/you/')): q=k.new(x,wait=600); print(name,say(q).replace('\n',' / ')); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
