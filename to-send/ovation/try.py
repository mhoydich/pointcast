import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#hint').inner_text(),[b.inner_text() for b in g.locator('button').all() if b.is_visible()])
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/ovation/',film=True,wait=1500); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g))
    g.locator('#go').tap()
    for ms in (700,900,1500,1500): g.wait_for_timeout(ms); k.shot(g)
    print('up:',st(g)); g.locator('#go').tap(); g.wait_for_timeout(420); k.shot(g); g.wait_for_timeout(1600); k.shot(g)
    if eng=='chrome': k.drag(g,[(w*.5,h*.35+t*h*.02) for t in range(9)],step=16); g.wait_for_timeout(300); k.shot(g)
    g.locator('#read').tap(); g.wait_for_timeout(900); k.shot(g); print('sign:',st(g)); g.locator('#read').tap(); g.wait_for_timeout(500)
    g.locator('#make').tap(); g.wait_for_timeout(500); k.shot(g); print('line:',g.locator('textarea').input_value()); g.locator('#pick').tap(); print('another:',g.locator('textarea').input_value()); g.locator('textarea').fill('you parallel parked on the first try.'); i=g.locator('form input'); i.nth(0).fill('juniper'); i.nth(1).fill('sam'); g.locator('select').select_option('peacock')
    if film: k.film(g,'#film',f'/home/claude/work/ovation/v-{eng}.mp4','#status')
    g.locator('form button:not([type])').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l+'.',wait=1200); k.shot(q); print('they open it:',st(q)); q.locator('#go').tap(); q.wait_for_timeout(5200); k.shot(q); print('   ',st(q)); q.close()
    q=k.new('/ovation/',wait=400); m=[q.evaluate("v=>location.origin+'/ovation/you/#'+GIFT.write(v)",v) for v in (['نجحتِ!','أمل','jo',1],['you asked for help. it took all day and it was worth it, ok?','Bartholomew','the whole kitchen',2],['yes','','',3])]; q.close()
    for u in m: q=k.new(u,wait=600); q.locator('#go').tap(); q.wait_for_timeout(4200); q.locator('#read').tap(); q.wait_for_timeout(900); k.shot(q); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/ovation/you/')): q=k.new(u,wait=700); print(name,st(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/ovation/try-{eng}-{w}.jpg',620,9); k.b.close()
