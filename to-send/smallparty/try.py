import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:([b.inner_text() for b in g.locator('footer button,#mute').all() if b.is_visible()],g.locator('#say').inner_text(),[(b.get_attribute('aria-label'),b.get_attribute('aria-pressed')) for b in g.locator('main button').all() if b.is_visible()])
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/smallparty/',film=True,wait=900); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); r=g.locator('main canvas').bounding_box(); k.drag(g,[(r['x']+r['width']*.8,r['y']+r['height']*.25+i*4) for i in range(12)]); g.wait_for_timeout(700); k.shot(g); g.wait_for_timeout(900); k.shot(g); print('party:',st(g))
    g.locator('main button').nth(1).tap(); g.wait_for_timeout(200); print('kettle sits out:',st(g)[2]); g.locator('main button').nth(1).tap()
    b=g.locator('#horn').bounding_box(); g.mouse.move(b['x']+b['width']/2,b['y']+b['height']/2); g.mouse.down(); g.wait_for_timeout(420); k.shot(g); g.mouse.up(); g.wait_for_timeout(500)
    g.locator('#go').tap(); g.wait_for_timeout(1500); k.shot(g); print('countdown:',st(g)[:2]); g.wait_for_timeout(4500); k.shot(g); print('midnight:',st(g)[:2]); g.wait_for_timeout(6500); k.shot(g); print('after:',st(g)[:2])
    g.locator('#make').tap(); g.wait_for_timeout(300); I=g.locator('form input:not(#link)'); I.nth(0).fill('the whole party came to juniper'); I.nth(1).fill('sam'); S=g.locator('#cast select')
    for i,v in enumerate(('hospital','teddy','radio','goldfish','mint')): S.nth(i).select_option(label=v)
    k.shot(g)
    if film: k.film(g,'#film',f'/home/claude/work/smallparty/v-{eng}.mp4','#status')
    g.get_by_role('button',name='send it').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); S.nth(1).select_option(label='radio'); g.get_by_role('button',name='send it').tap(); g.wait_for_timeout(200); print('two radios:',g.locator('#status').inner_text()); g.close()
    q=k.new(l,wait=900); q.locator('#go').tap(); q.wait_for_timeout(1900); k.shot(q); print('there:',st(q)); q.close()
    q=k.new('/smallparty/',wait=300); u=[q.evaluate("v=>location.origin+'/smallparty/you/#'+GIFT.write(v)",v) for v in (['سنة سعيدة يا أمل','سام',2,0,7,5,3],['할머니의 아주 작은 파티','샘',3,1,3,4,4],['W'*50,'W'*24,4,2,6,7,1])]; q.close()
    for x in u: q=k.new(x,wait=700); q.locator('#go').tap(); q.wait_for_timeout(1500); k.shot(q); print(q.locator('#say').inner_text()[:80]); q.close()
    for when,name in (('2026-12-31T23:59:51','the real one'),('2026-12-31T20:10:00','early on the night')):
        q=k.c.new_page(); q.on('pageerror',lambda e:k.er.append(str(e)[:300])); q.clock.install(time=when); q.goto(l); q.wait_for_timeout(700); q.locator('#go').click(); q.clock.run_for(2500); q.wait_for_timeout(80); k.shot(q); print(name,st(q)[:2])
        if name=='the real one': q.clock.run_for(4000); q.wait_for_timeout(80); k.shot(q); print('  ',st(q)[:2]); q.clock.run_for(3500); q.wait_for_timeout(80); k.shot(q); print('  ',st(q)[:2]); q.clock.run_for(8000); q.wait_for_timeout(80); print('  ',st(q)[:2])
        q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/smallparty/you/')): q=k.new(x,wait=700); print(name,q.locator('#say').inner_text()); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/smallparty/try-{eng}-{w}.jpg',600,9); k.b.close()
