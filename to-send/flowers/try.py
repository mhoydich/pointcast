import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#say').inner_text(),[b.inner_text() for b in g.locator('footer button').all() if b.is_visible()])
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/flowers/',film=True,wait=1200); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g))
    if st(g)[1][0]=='pull the string': g.locator('#go').tap(); g.wait_for_timeout(1400); k.shot(g); g.locator('#go').tap(); g.wait_for_timeout(1400); k.shot(g); print('open:',st(g))
    g.locator('#go').tap(); g.wait_for_timeout(700); k.shot(g)
    g.locator('#make').tap(); g.wait_for_timeout(400); k.shot(g); print('make:',st(g)); g.locator('#mix').tap(); g.wait_for_timeout(200); print('mix:',st(g)); g.locator('#pick select').select_option('sweet pea'); g.locator('#add').tap(); g.wait_for_timeout(200); k.shot(g); print('add:',st(g)); g.locator('#less').tap(); g.locator('#make').tap(); g.wait_for_timeout(400); k.shot(g)
    s=g.locator('dialog select'); s.nth(0).select_option('blue paper'); s.nth(1).select_option('red thread'); s.nth(2).select_option('thank you for the lift home.'); print('card:',g.locator('dialog textarea').input_value()); g.locator('dialog input').first.fill('juniper')
    if film: k.film(g,'#film',f'/home/claude/work/flowers/v-{eng}.mp4','#status')
    g.locator('dialog form button').first.tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l+'.',wait=1000); k.shot(q); print('they open it:',st(q)); k.drag(q,[(w*.5+t*w*.03,h*.45) for t in range(9)],step=14); q.wait_for_timeout(1300); k.shot(q); print('   ',st(q)); q.locator('#go').tap(); q.wait_for_timeout(1500); k.shot(q); print('   ',st(q)); v=q.evaluate('GIFT.read()'); q.close()
    q=k.new('/flowers/',wait=400)
    for d in (2,4,8,12,16): u=q.evaluate("([v,d])=>location.origin+'/flowers/you/#'+GIFT.write([Date.now()-(d-1)*864e5,...v.slice(1)])",[v,d]); z=k.new(u,wait=800); k.shot(z); print('day',d,st(z)); z.close()
    q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/flowers/you/')): q=k.new(u,wait=700); print(name,st(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/flowers/try-{eng}-{w}.jpg',620,8); k.b.close()
