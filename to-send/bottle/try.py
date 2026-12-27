import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#status').inner_text()[:60],g.locator('canvas').get_attribute('aria-label')[:140],[b.inner_text() for b in g.locator('footer button').all() if b.is_visible()])
def go(g,ms): g.locator('#go').tap(); g.wait_for_timeout(ms)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/bottle/',film=True,wait=900); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); k.drag(g,[(w*.5,h*.3+t*h*.03) for t in range(10)],step=30); g.wait_for_timeout(2600); k.shot(g); print('in:',st(g))
    if 'twist the cork' not in st(g)[2]: go(g,1500)
    go(g,1300); k.shot(g); print('cork:',st(g)); go(g,1500); k.shot(g); print('tipped:',st(g)); go(g,1500); k.shot(g); print('letter:',st(g)); go(g,500); k.shot(g); print('back:',st(g))
    g.locator('#make').tap(); g.wait_for_timeout(400); k.shot(g); print('line:',g.locator('textarea').input_value()); g.locator('#pick').tap(); print('next:',g.locator('textarea').input_value()); g.locator('textarea').fill('i got as far as your door. the light was on and i heard you laughing, so i went home happy.'); g.locator('dialog input').first.fill('juniper'); s=g.locator('dialog select'); s.nth(0).select_option('bus ticket'); s.nth(1).select_option('glowing night'); g.locator('form button').filter(has_text='roll it up').tap(); g.wait_for_timeout(1500); k.shot(g); print('rolled:',st(g)); go(g,1000); k.shot(g); print('corked:',st(g)); go(g,700); k.shot(g); g.wait_for_timeout(2300); k.shot(g); print('thrown:',st(g))
    if film: k.film(g,'#film',f'/home/claude/work/bottle/v-{eng}.mp4','#status')
    g.locator('#go').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l+'.',wait=5200); k.shot(q); print('they open it:',st(q))
    if 'twist the cork' not in st(q)[2]: go(q,1200)
    for ms in (1200,1300,1700): go(q,ms)
    k.shot(q); print('letter:',st(q)); go(q,500); print('log:',st(q)[1]); q.close()
    q=k.new('/bottle/',wait=300); m=[q.evaluate("([v,ago])=>location.origin+'/bottle/you/#'+GIFT.write([...v,Date.now()-ago])",x) for x in ([['كنت أفكر فيك اليوم','أمل',3,1],4*864e5],[['i think you knew.','',4,0],11*36e5],[['thursday','jo',5,1],9*6e4])]; q.close()
    for u in m:
        q=k.new(u,wait=5000)
        for ms in ((1200,1200,1300,1700) if 'twist the cork' not in st(q)[2] else (1200,1300,1700)): go(q,ms)
        k.shot(q); print(st(q)[1]); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/bottle/you/')): q=k.new(u,wait=700); print(name,st(q)[0]); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/bottle/try-{eng}-{w}.jpg',600,9); k.b.close()
