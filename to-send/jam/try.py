import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#cue').inner_text(),g.locator('#play').inner_text(),[b.inner_text() for b in g.locator('main>button').all() if b.is_visible()])
def grid(g,cells):
    for (k,q) in cells: g.locator(f'#grid button').nth(k*8+q).tap(); g.wait_for_timeout(60)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/jam/',film=True,wait=900); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); g.locator('#play').tap(); g.wait_for_timeout(700); k.shot(g); print('on:',st(g)); grid(g,[(0,0),(1,4),(2,0),(2,2),(2,4),(2,6)]); g.wait_for_timeout(1200); k.shot(g); print('drums in:',st(g)); g.locator('#send').scroll_into_view_if_needed(); g.locator('#send').tap(); g.wait_for_timeout(200); print('no name:',g.locator('#status').inner_text()); g.locator('main input').first.fill('juniper'); g.locator('header select').select_option(label='sunday'); g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    who=['sam','jo','alex','mo']
    for i,n in enumerate(who):
        q=k.new(l,film=(i==3),wait=900); (i==0 and k.shot(q)); q.locator('#play').tap(); q.wait_for_timeout(500); c=st(q)[0]; grid(q,[(0,0),(2,3),(1,6)] if i<3 else [(0,2),(0,6)]); q.wait_for_timeout(1500); k.shot(q); 
        if i==0: q.locator('#rec').scroll_into_view_if_needed(); q.locator('#rec').tap(); q.wait_for_timeout(5200); [ (q.locator('#pads button').nth(z).tap(),q.wait_for_timeout(330)) for z in (0,2,4,2,1) ]; k.shot(q); q.wait_for_timeout(4500); print('live take:',st(q),q.locator('#grid [aria-pressed=true]').count())
        q.locator('main input').first.fill(n); q.locator('#send').scroll_into_view_if_needed()
        if i==3 and film: k.film(q,'#film',f'/home/claude/work/jam/v-{eng}.mp4','#status')
        q.locator('#send').tap(); q.wait_for_timeout(300); l=k.copied(q); print(c,'|',n,q.locator('#status').inner_text(),len(l)); q.close()
    q=k.new(l,wait=900); q.locator('#play').tap(); q.wait_for_timeout(1500); k.shot(q); print('full:',st(q)); q.wait_for_timeout(9000); k.shot(q); print('later:',st(q)); 
    if q.locator('#again').is_visible(): q.locator('#again').tap(); q.wait_for_timeout(700); k.shot(q); print('another round:',st(q))
    q.close(); q=k.new('/jam/',wait=300); u=[q.evaluate("v=>location.origin+'/jam/you/#'+GIFT.write(v)",v) for v in ([3,4,['أمل','지우'],['1040204010402040','1000200040002000']],[5,1,['W'*12]*5,['7777777777777777','vvvvvvvvvvvvvvvv','vvvvvvvvvvvvvvvv','vvvvvvvvvvvvvvvv','1111111111111111']])]; q.close()
    for x in u: q=k.new(x,wait=700); q.locator('#play').tap(); q.wait_for_timeout(1800); k.shot(q); print(len(x),st(q)); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/jam/you/')): q=k.new(x,wait=600); print(name,q.locator('#cue').inner_text()); q.locator('#play').tap(); q.wait_for_timeout(900); k.shot(q); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/jam/try-{eng}-{w}.jpg',600,8); k.b.close()
