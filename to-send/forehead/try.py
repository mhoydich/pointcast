import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/forehead/'
vis=lambda g:[b.inner_text().replace('\n',' ') for b in g.locator('main button:visible, #board button:visible').all()]; info=lambda g:g.locator('#status').inner_text(); rest=lambda g:' · '.join(g.locator(x).inner_text().replace('\n',' / ') for x in ('#who','#recap','#score','#rule') if g.locator(x).is_visible()); T=lambda g,s:g.locator(s).tap()
def ctx(k): c=k.b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,has_touch=True,is_mobile=True); c.add_init_script("if(navigator.clipboard)navigator.clipboard.writeText=t=>{window.__copied=t;return Promise.resolve()}"); return c
def turn(k,g,plan,shots=False):
    T(g,'#start'); g.wait_for_timeout(700); shots and k.shot(g); g.wait_for_timeout(2600); seen=[]
    for i,got in enumerate(plan):
        if g.locator('#board').is_hidden(): break
        seen.append(g.locator('#card').inner_text()); shots and i<3 and k.shot(g); T(g,'#right' if got else '#left'); g.wait_for_timeout(560)
    return seen
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/forehead/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',g.locator('#deck').inner_text(),vis(g)); T(g,'#play'); g.wait_for_timeout(300); k.shot(g); print(rest(g),vis(g))
    print('saw:',turn(k,g,[1,0,1,1,1],True)); T(g,'#pause'); g.wait_for_timeout(300); k.shot(g); print('paused:',rest(g),vis(g)); T(g,'#start'); g.wait_for_timeout(3400); print('carries on:',g.locator('#card').inner_text(),g.locator('#seconds').inner_text()); g.close()
    g=k.new('/forehead/',film=True); T(g,'#make'); g.wait_for_timeout(250); k.shot(g); g.locator('#notes').fill("aunt jo’s parking\nthe goat\nthe year the oven broke"); T(g,'#add'); g.wait_for_timeout(150); print('too few:',info(g)); g.locator('#notes').fill("aunt jo’s parking\nthe goat\nthe year the oven broke\ngrandpa’s only joke\n할머니의 김치 냉장고\nرحلة البحر الطويلة"); T(g,'#add'); g.wait_for_timeout(250); k.shot(g); print('deck:',g.locator('#count').inner_text(),'|',info(g))
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#status')
    T(g,'#send'); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close(); old=k.c
    k.c=ctx(k); a=k.new(l); print('second phone:',a.locator('#deck').inner_text(),vis(a)); k.shot(a); T(a,'#make'); a.locator('#notes').fill('the blue casserole dish\nmo’s victory dance'); T(a,'#send'); a.wait_for_timeout(300); la=k.copied(a); a.close(); k.c=ctx(k); b=k.new(l); T(b,'#make'); b.locator('#notes').fill('the snoring in the tent'); T(b,'#send'); b.wait_for_timeout(300); lb=k.copied(b); b.close()
    k.c=ctx(k); q=k.new(la); print('one:',q.locator('#deck').inner_text()); q.goto('about:blank'); q.goto(lb); q.wait_for_timeout(800); print('both:',q.locator('#deck').inner_text(),'|',q.locator('#bad').inner_text()); q.locator('#teams').check(); T(q,'#play'); q.wait_for_timeout(200)
    for r in range(6): print('  ',rest(q)); s=turn(k,q,[1,1,0,1,1,1,1,1,1]); print('     ',s)
    q.wait_for_timeout(300); k.shot(q); print(rest(q),vis(q)); T(q,'#results'); q.wait_for_timeout(300); k.shot(q); print(q.locator('#bigger').inner_text().replace('\n',' / ')[:300]); q.close(); k.c=old
    for name,x in (('cut short',l[:-9]),('nothing','/forehead/you/')): q=k.new(x,wait=600); print(name,q.locator('#bad').inner_text(),'|',q.locator('#deck').inner_text()); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
