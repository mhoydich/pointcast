import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
say=lambda g:g.locator('#say').inner_text(); nav=lambda g:[b.inner_text() for b in g.locator('nav button').all()]; tap=lambda g,t:g.locator('nav button',has_text=t).first.tap(); info=lambda g:g.locator('#info').inner_text()
def until(g,t):
    for _ in range(90):
        if t in nav(g): return
        g.wait_for_timeout(100)
    raise SystemExit(f'never saw {t}: {nav(g)}')
def play(g,n,shots=False,skip=False):
    tap(g,'deal'); g.wait_for_timeout(900)
    if shots: k.shot(g); print('  dealing:',say(g))
    mine=None
    for r in range(3):
        until(g,'left'); L=[b.get_attribute('aria-label') for b in g.locator('nav button').all()]; C=[x.split('. ',1)[1].split(', ') for x in L]
        if mine is None: mine=C[n%3][n//3]
        i=[mine in c for c in C].index(True)
        if shots: k.shot(g); print('  ',say(g),'| mine is',mine,'in column',i+1)
        if r==1 and not skip: b=g.locator('canvas').bounding_box(); g.touchscreen.tap(b['x']+b['width']*(70+110*i)/360,b['y']+b['height']*.5)
        else: g.locator('nav button').nth(i).tap()
        g.wait_for_timeout(500)
        if skip and 'skip' in nav(g): tap(g,'skip')
        elif shots and r==0: k.shot(g)
    if not skip:
        g.wait_for_timeout(1500); shots and (k.shot(g),print('  wrong guess:',say(g))); g.wait_for_timeout(1300); shots and (k.shot(g),print('  ',say(g)))
    until(g,'turn it over'); shots and k.shot(g); s=say(g); ok=s.startswith(mine); tap(g,'turn it over'); shots and (g.wait_for_timeout(350),k.shot(g)); until(g,'again'); shots and k.shot(g); return ok,mine,s
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/trick/',film=True); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),say(g),nav(g)); print(play(g,7,True)); print(say(g),nav(g)); tap(g,'read it'); g.wait_for_timeout(500); print('big:',g.locator('#bigger p').inner_text()); g.locator('#bigger button').tap(); g.wait_for_timeout(200); tap(g,'how?'); g.wait_for_timeout(500); k.shot(g); print('how:',g.locator('#bigger p').inner_text()[:70]); g.locator('#bigger button').tap(); g.wait_for_timeout(200)
    right=0
    for n in (0,4,11,14,17,20):
        tap(g,'again'); g.wait_for_timeout(250); tap(g,'skip'); g.evaluate("()=>0"); mine=None
        for r in range(3):
            until(g,'left'); C=[b.get_attribute('aria-label').split('. ',1)[1].split(', ') for b in g.locator('nav button').all()]; mine=mine or C[n%3][n//3]; g.locator('nav button').nth([mine in c for c in C].index(True)).tap(); g.wait_for_timeout(200); 'skip' in nav(g) and tap(g,'skip'); g.wait_for_timeout(120)
        until(g,'turn it over'); s=say(g); right+=s.startswith(mine); print('  ',mine,'->',s); tap(g,'turn it over'); until(g,'again')
    print('right',right,'of 6'); g.locator('#make').tap(); g.wait_for_timeout(300); g.locator('#send').tap(); g.wait_for_timeout(120); print('empty:',info(g)); g.locator('dialog textarea').first.fill('W'*90); g.wait_for_timeout(100); print('long:',info(g)); g.locator('dialog textarea').first.fill('you always pick the red ones. i always notice.'); k.shot(g)
    if film: k.film(g,'#film',f'/home/claude/work/trick/v-{eng}.mp4','#info')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close()
    for u in (l,None,None,None):
        note=(None,'علّمني جدّي هذا. الآن تعرفه قليلا.','할아버지가 가르쳐 주셨어. 이제 너도 알아.','W'*80)[(0 if u else 1)+(0 if u else k.__dict__.setdefault('n',0))]
        if not u: k.n+=1; q=k.new('/trick/',wait=150); u=q.evaluate("v=>location.origin+'/trick/you/#'+GIFT.write(v)",note); q.close()
        q=k.new(u); r=play(q,10,skip=True); q.wait_for_timeout(200); k.shot(q); print(len(u),r[0],q.locator('nav button').first.get_attribute('aria-label')[:90]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/trick/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/trick/try-{eng}-{w}.jpg',600,8); k.b.close()
