import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
say=lambda g:g.locator('#say').inner_text().replace('\n',' / '); info=lambda g:g.locator('#status').inner_text()
def fill(g,i,n,s,d): r=g.locator('form div').nth(i).locator('input'); r.nth(0).fill(n); r.nth(1).fill(s); r.nth(2).fill(d)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/doorframe/',film=True); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),repr(say(g)),[b.inner_text() for b in g.locator('button').all() if b.is_visible()]); g.locator('#go').tap()
    for t in (1500,2600,3400,3600): g.wait_for_timeout(t); k.shot(g)
    print('after:',say(g)); C=g.locator('canvas'); b=C.bounding_box(); k.drag(g,[(b['x']+b['width']*.7,b['y']+b['height']*(.2+.08*i)) for i in range(8)]); g.wait_for_timeout(200); k.shot(g); print('dragged:',say(g)); g.touchscreen.tap(b['x']+b['width']*.3,b['y']+b['height']*.5); g.wait_for_timeout(250); k.shot(g); print('tapped:',say(g)); g.locator('#unit').tap(); g.wait_for_timeout(150); print('other units:',say(g)); g.locator('#all').tap(); g.wait_for_timeout(250); k.shot(g); print(g.locator('#bigger p').inner_text().replace('\n',' | ')[:300]); g.wait_for_timeout(450); g.locator('#bigger button').tap()
    g.locator('#keep').tap(); g.wait_for_timeout(1500)
    with g.expect_download() as d: g.locator('#keep').tap()
    d.value.save_as(f'/home/claude/work/doorframe/keep-{eng}.png'); print('kept',Image.open(f'/home/claude/work/doorframe/keep-{eng}.png').size)
    g.locator('#make').tap(); g.wait_for_timeout(300); fill(g,0,'juniper',"3'2",'2024-01-01'); g.locator('#add').tap(); fill(g,1,'juniper','9 ft 9','2025-01-01'); g.locator('#send').tap(); g.wait_for_timeout(200); print('too tall:',info(g)); k.shot(g); fill(g,1,'juniper','3 ft 5 in','2025-01-01'); g.locator('#add').tap(); fill(g,2,'juniper','112','2026-01-01'); g.locator('#add').tap(); fill(g,3,'mo · dog','48.5 cm','2025-06-14')
    if film: k.film(g,'#film',f'/home/claude/work/doorframe/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.locator('#look').tap(); g.wait_for_timeout(600); print('look:',g.locator('#make').inner_text()); g.close()
    q=k.new(l); k.shot(q); print('there:',say(q),q.locator('#make').inner_text()); q.locator('#go').tap(); q.wait_for_timeout(11600); k.shot(q); print(say(q)); q.locator('#make').tap(); q.wait_for_timeout(300); print('rows',q.locator('form div').count()); fill(q,4,'grandma',"5' 1\"",'2026-12-26'); k.shot(q); q.locator('#send').tap(); q.wait_for_timeout(300); l2=k.copied(q); print(len(l2)); q.close(); q=k.new(l2); q.locator('#go').tap(); q.wait_for_timeout(300); q.locator('#go').tap(); q.wait_for_timeout(400); k.shot(q); print('back:',say(q)); q.close()
    for a in ([['أمل',1210,20240101],['أمل',1275,20250101],['سام',980,20250101]],[['지우',1102,20230101],['민준',1103,20230102],['지우',1180,20240101]],[['W'*18,1000+i%3,20200101+i] for i in range(14)]):
        q=k.new('/doorframe/',wait=150); u=q.evaluate("v=>location.origin+'/doorframe/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u,wait=500); q.locator('#go').tap(); q.wait_for_timeout(200); q.locator('#go').tap(); q.wait_for_timeout(500); k.shot(q); print(len(u),say(q)[:110]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/doorframe/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/doorframe/try-{eng}-{w}.jpg',600,8); k.b.close()
