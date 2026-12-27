import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#go').inner_text() if g.locator('footer').is_visible() else 'PINNED',g.locator('#say').text_content()[:60],[x.inner_text() for x in g.locator('ol li').all()][:4] if g.locator('main').is_visible() else '')
def out(k,g,shots=True):
    c=(w/2,h*.45); g.wait_for_timeout(200); k.drag(g,[(c[0],c[1]-i*6) for i in range(26)],step=30); g.wait_for_timeout(250)
    if shots: k.shot(g)
    print('   pulled:',st(g)); g.locator('#go').tap() if 'tear' not in st(g)[0] else None; g.wait_for_timeout(500)
    if shots: k.shot(g)
    print('   out:',st(g)); k.drag(g,[(w*.4+i*7,h*.45-i*3) for i in range(16)],step=25); g.wait_for_timeout(2400); print('   torn:',st(g))
    if shots: k.shot(g)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/itemized/',film=True,wait=900); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); out(k,g); print('all:',[x.inner_text() for x in g.locator('ol li').all()]); g.locator('#read').tap(); g.wait_for_timeout(200); k.shot(g); g.locator('#read').tap()
    g.locator('#make').tap(); g.wait_for_timeout(400); k.shot(g); Y=g.locator('[aria-label="start from"]'); print([o.inner_text() for o in Y.locator('option').all()]); Y.select_option('father'); g.locator('[aria-label="shop name"]').fill("al's"); g.locator('[aria-label="open all hours since"]').fill('1961')
    for i,(q,s,c) in enumerate((('31','rides to swimming at 6 am','free'),('1','couch, carried up four floors','one pie'),('2','not saying i told you so','priceless'))): g.locator(f'[aria-label="quantity {i+1}"]').fill(q); g.locator(f'[aria-label="line {i+1}"]').fill(s); g.locator(f'[aria-label="cost {i+1}"]').fill(c)
    for i in range(4,10): g.locator('#add').tap(); g.locator(f'[aria-label="line {i}"]').fill(['answering on the first ring','keeping my drawings','the good umbrella, twice lost','learning my friends’ names','waiting up','pretending to be asleep'][i-4])
    g.locator('[aria-label="total · up to 40"]').fill('i owe you one. probably two.'); g.locator('#peek').tap(); g.wait_for_timeout(300); k.shot(g)
    if film: k.film(g,'#film',f'/home/claude/work/itemized/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.locator('[aria-label="cost 1"]').fill('$5'); g.locator('#send').tap(); g.wait_for_timeout(200); print('with a $:',g.locator('#status').inner_text()); g.close()
    q=k.new(l+'.',wait=900); q.locator('#go').tap(); q.wait_for_timeout(2600); k.shot(q); print('they open it:',st(q)); q.locator('#go').tap(); q.wait_for_timeout(400); print(st(q)); q.locator('#go').tap(); q.wait_for_timeout(2500); k.shot(q); print(st(q)); q.close()
    q=k.new('/itemized/',wait=300); u=q.evaluate("()=>location.origin+'/itemized/you/#'+GIFT.write(['أمل','','أنا مدين لك بواحدة','عناق','العائلة','2026-12-26T09:30',[14,'توصيلة إلى المطار','مجانا']])"); q.close(); q=k.new(u,wait=800); q.locator('#go').tap(); q.wait_for_timeout(200); q.locator('#go').tap(); q.wait_for_timeout(300); q.locator('#go').tap(); q.wait_for_timeout(2500); k.shot(q); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/itemized/you/')): q=k.new(u,wait=700); print(name,st(q)[1]); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/itemized/try-{eng}-{w}.jpg',600,9); k.b.close()
