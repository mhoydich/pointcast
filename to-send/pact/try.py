import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#say').inner_text()[:80],g.locator('#status').inner_text()[:60],[b.inner_text() for b in g.locator('footer button').all() if b.is_visible()])
def sign(k,g,seed):
    r=g.locator('#pad').bounding_box(); pts=[(r['x']+r['width']*(.12+.7*i/40),r['y']+r['height']*(.5+.28*math.sin(i*(.5+seed*.23))*math.cos(i*.11))) for i in range(41)]
    k.drag(g,pts,step=12); g.wait_for_timeout(500)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/pact/',film=True,wait=900); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g))
    g.locator('#make').tap(); g.wait_for_timeout(500); k.shot(g); f=g.locator('dialog form input'); f.nth(0).fill('sam'); f.nth(1).fill('juniper'); print('line:',g.locator('textarea').input_value()); g.locator('#pick').tap(); print('next:',g.locator('textarea').input_value()); g.locator('textarea').fill('we will finish the puzzle, including the sky.')
    s=g.locator('dialog select'); print('selects',s.count()); s.nth(0).select_option('soup counts.'); s.nth(1).select_option('the dog is a witness.'); s.nth(2).select_option('a pinky outranks a thumb.'); s.nth(3).select_option('owl'); k.shot(g)
    g.locator('form button').filter(has_text='read it').tap(); g.wait_for_timeout(600); k.shot(g); print('read:',st(g)); g.locator('#go').tap(); g.wait_for_timeout(500); sign(k,g,1); k.shot(g); print('pad:',g.locator('#sign').inner_text(),g.locator('#sign').is_enabled()); g.locator('#sign').tap(); g.wait_for_timeout(600); k.shot(g); print('signed:',st(g))
    g.locator('#go').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); k.shot(g); g.close()
    q=k.new(l+'.',film=True,wait=900); k.shot(q); print('they open it:',st(q)); q.locator('#go').tap(); q.wait_for_timeout(700); k.shot(q); print('reads:',st(q)); q.locator('#sheet').tap(); q.wait_for_timeout(500); k.shot(q); q.keyboard.press('Escape'); q.wait_for_timeout(300); q.locator('#go').tap(); q.wait_for_timeout(500); sign(k,q,2); q.locator('#sign').tap(); q.wait_for_timeout(1400); k.shot(q); q.wait_for_timeout(1900); k.shot(q); print('sealed:',st(q))
    r=q.locator('#sheet').bounding_box(); k.drag(q,[(r['x']+r['width']*(.25+.045*i),r['y']+r['height']*.86) for i in range(12)],step=25); q.wait_for_timeout(1000); k.shot(q); print('hooked:',st(q))
    if film: k.film(q,'#film',f'/home/claude/work/pact/v-{eng}.mp4','#status')
    q.locator('#go').tap(); q.wait_for_timeout(300); m=k.copied(q); print('back',len(m)); q.close()
    q=k.new(m,wait=900); print('home again:',st(q)); q.locator('#go').tap(); q.wait_for_timeout(700); k.shot(q); print(st(q)); q.close()
    q=k.new('/pact/',wait=300); x=[q.evaluate("v=>location.origin+'/pact/you/#'+GIFT.write(v)",v) for v in (['سام','أمل','سنتصل ببعضنا كل ثلاثاء.','2027-06-01',[4,9,20],2,99,'*',''],['jo','alex','we will take turns picking the long way home, every single time, even in the rain, no excuse.'[:90],'2026-12-20',[1,2,3],4,5,'*','*'])]; q.close()
    for u in x: q=k.new(u,wait=700); q.locator('#go').tap(); q.wait_for_timeout(700); k.shot(q); print(st(q)); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/pact/you/')): q=k.new(u,wait=700); print(name,st(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/pact/try-{eng}-{w}.jpg',600,9); k.b.close()
