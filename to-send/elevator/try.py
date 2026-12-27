import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/elevator/'
say=lambda g:g.locator('body>p').inner_text(); info=lambda g:g.locator('dialog:not(#bigger) [role=status]').inner_text()
def ride(g,i,n=120):
    g.locator('nav button').nth(i).tap()
    for _ in range(n):
        g.wait_for_timeout(100)
        if say(g): return say(g)
    print('never arrived',i); return ''
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/elevator/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),[b.inner_text() for b in g.locator('nav button').all()]); print('1:',ride(g,0)); k.shot(g); g.locator('nav button').nth(1).tap(); g.wait_for_timeout(700); g.locator('nav button').last.tap(); g.wait_for_timeout(300); k.shot(g)
    for _ in range(170):
        g.wait_for_timeout(100)
        if 'two chairs' in say(g): break
    k.shot(g); print('roof:',say(g)); g.locator('#read').tap(); g.wait_for_timeout(600); print('big:',g.locator('#bigger p').inner_text()); k.shot(g); g.locator('#bigger button').tap(); g.wait_for_timeout(200)
    g.locator('#hold').tap(); g.wait_for_timeout(300); d=g.locator('dialog:not(#bigger)'); d.locator('section select').select_option(index=7); d.locator('section input').fill('the day the dog ran the meeting.'); g.wait_for_timeout(200); k.shot(g); d.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print('back:',info(g),len(l)); g.close()
    q=k.new(l); print('there:',len(q.locator('nav button').all()),'buttons',ride(q,3)); k.shot(q); q.close()
    g=k.new('/elevator/',film=True); g.locator('#make').tap(); g.wait_for_timeout(300); d=g.locator('dialog:not(#bigger)'); k.shot(g); R=d.locator('section>div')
    while R.count()>1: R.last.locator('button').tap(); g.wait_for_timeout(80)
    for i in range(5): d.locator('#add').tap(); g.wait_for_timeout(60)
    print('rows',R.count(),'add hidden',d.locator('#add').is_hidden())
    L=['extraordinarily complicated congratulations, grandmother.','the summer of the enormous umbrella.','you taught me how to parallel park.','we never did find the other sock.','the strawberries incident.','a birthday, technically.']
    for i in range(6): R.nth(i).locator('select').select_option(index=(i*3+1)%16); R.nth(i).locator('input').fill(L[i])
    d.locator('textarea').fill(''); d.locator('#send').tap(); g.wait_for_timeout(200); print('no roof:',info(g)); d.locator('textarea').fill('ten years, juniper. the view’s better with you on it, unquestionably.'); g.wait_for_timeout(100); k.shot(g)
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','dialog:not(#bigger) [role=status]')
    d.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close(); q=k.new(l); print(ride(q,0)); k.shot(q); print(ride(q,6)); k.shot(q); q.close()
    for a in ([0,'مبروك يا أمل، المقعد لك.',[3,'يوم رقصنا في المصعد.']],[1,'지우야, 정말 잘했어.',[9,'행성을 닦던 날.']],[2,'W'*100,[15,'W'*60]]):
        q=k.new('/elevator/',wait=200); u=q.evaluate("v=>location.origin+'/elevator/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u,wait=500); ride(q,0); k.shot(q); ride(q,1); k.shot(q); print(len(u),say(q)[:60]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/elevator/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
