import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('header span').inner_text(),g.locator('section canvas').count(),'windows',[c.get_attribute('aria-label') for c in g.locator('section canvas').all() if c.get_attribute('aria-label')],[b.inner_text() for b in g.locator('section button').all()])
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/windows/',film=True,wait=900); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); S=g.locator('form select'); print([s.locator('option').count() for s in S.all()])
    for i,v in enumerate(('kitchen sash','towers','crane','rain','books','late afternoon')): S.nth(i).select_option(label=v)
    g.locator('form textarea').fill("the crane's been stuck since tuesday."); g.wait_for_timeout(400); g.locator('section canvas').first.tap(); g.wait_for_timeout(700); k.shot(g); print('open:',st(g)[3])
    if film: g.locator('#film').scroll_into_view_if_needed(); k.film(g,'#film',f'/home/claude/work/windows/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); k.shot(g); g.close()
    q=k.new(l,wait=1000,film=True); k.shot(q); print('there:',st(q)); r=q.locator('section canvas').nth(1).bounding_box(); k.drag(q,[(r['x']+r['width']/2,r['y']+r['height']*(.6-i*.025)) for i in range(9)]); q.wait_for_timeout(160); k.shot(q); print('a small pull:',st(q)[1]); r=q.locator('section canvas').nth(1).bounding_box() if q.locator('section canvas').count()>1 else None
    if r: k.drag(q,[(r['x']+r['width']/2,r['y']+r['height']*(.75-i*.05)) for i in range(14)]); 
    q.wait_for_timeout(1500); k.shot(q); print('mine:',st(q)); S=q.locator('form select')
    for i,v in enumerate(('porthole','sea','washing line','snow','mug','night')): S.nth(i).select_option(label=v)
    q.locator('form textarea').fill('snow on the washing. it’s singing.'); q.wait_for_timeout(300); k.shot(q); q.locator('#send').scroll_into_view_if_needed(); q.locator('#send').tap(); q.wait_for_timeout(300); m=k.copied(q); print(q.locator('#status').inner_text(),len(m)); q.evaluate('scrollTo(0,0)'); q.locator('#pair').tap(); q.wait_for_timeout(600); k.shot(q); print('both:',st(q)); q.close()
    q=k.new(m,wait=1000); q.locator('section canvas').nth(0).tap(); q.wait_for_timeout(500); q.locator('section canvas').nth(1).tap(); q.wait_for_timeout(600); k.shot(q); print('home again:',st(q)); q.locator('section button').filter(has_text='change this view').first.tap(); q.wait_for_timeout(900); k.shot(q); print('changing:',st(q)); q.close()
    q=k.new('/windows/',wait=300); u=[q.evaluate("v=>location.origin+'/windows/you/#'+GIFT.write(v)",v) for v in ([[1,0,3,3,4,0,'صباح الخير من الطائرة'],[2,3,5,1,1,3,'고양이가 또 나를 보고 있어. 비가 온다.']],[[5,4,2,4,2,1,'W'*80],[4,2,4,0,3,2,'']])]; q.close()
    for x in u: q=k.new(x,wait=900); k.shot(q); print(st(q)[4]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/windows/you/')): q=k.new(x,wait=700); print(name,q.locator('#bad').inner_text()); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/windows/try-{eng}-{w}.jpg',600,8); k.b.close()
