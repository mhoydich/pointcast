import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#for').inner_text(),g.locator('#say').inner_text())
pages='knit noodles fortune notyet scratch clink clover'.split()
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/drawers/',film=True,wait=1200); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g))
    d=g.locator('main button'); print('drawers',d.count(),[d.nth(i).get_attribute('aria-label') for i in (0,2,4)])
    d.nth(0).tap(); g.wait_for_timeout(800); k.shot(g); print('one:',st(g)); d.nth(5).tap(); g.wait_for_timeout(250); k.shot(g); print('too early:',st(g))
    g.locator('#make').tap(); g.wait_for_timeout(400); k.shot(g); f=g.locator('form input'); f.nth(0).fill('juniper'); f.nth(1).fill('sam'); g.locator('form select').first.select_option('a hard week'); g.wait_for_timeout(200); print([x.inner_text() for x in g.locator('summary').all()][:3]); g.locator('summary').nth(1).tap(); g.wait_for_timeout(200); k.shot(g)
    if film: k.film(g,'#film',f'/home/claude/work/drawers/v-{eng}.mp4','#status')
    g.locator('form button').filter(has_text='send it').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); v=g.evaluate("l=>{const o=location.hash;history.replaceState(null,'',l.slice(l.indexOf('#')));const v=GIFT.read();history.replaceState(null,'',location.pathname+o);return v}",l); print(v[:4]); g.close()
    q=k.new(l+'.',wait=900); k.shot(q); print('they open it today:',st(q)); q.close()
    q=k.new('/drawers/',wait=300); weeks=q.evaluate("()=>{const d=new Date();d.setDate(d.getDate()-9);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}"); q.close()
    q=k.new('/drawers/',wait=300); done=q.evaluate("([v,d])=>location.origin+'/drawers/you/#'+GIFT.write([v[0],v[1],d,...v.slice(3)])",[v,weeks]); q.close()
    q=k.new(done,wait=900); k.shot(q); print('nine days later:',st(q)); out=[]
    for i in range(7):
        q.locator('main button').nth(i).tap(); q.wait_for_timeout(700)
        if i in (0,3,6): k.shot(q)
        q.locator('main button').nth(i).tap(); q.wait_for_url(f'**/{pages[int(v[4+i][0])]}/you/**',timeout=9000); q.wait_for_timeout(900); t=q.evaluate('document.body.innerText'); out.append((pages[int(v[4+i][0])],'missing' in t)); 
        if i in (0,1,5): k.shot(q)
        q.go_back(); q.wait_for_timeout(800)
    print('each opens (a True is bad):',out); print('and back:',st(q)); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/drawers/you/')): q=k.new(u,wait=700); print(name,st(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/drawers/try-{eng}-{w}.jpg',620,8); k.b.close()
