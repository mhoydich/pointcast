import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
say=lambda g:g.locator('#say').inner_text().replace('\n',' / '); btn=lambda g:g.locator('nav button').nth(1); nav=lambda g:[b.inner_text() for b in g.locator('nav button').all() if b.is_visible()]
def pt(g,x,y=200): b=g.locator('canvas').bounding_box(); return (b['x']+x*b['width']/360,b['y']+y*b['height']/450)
def drop(g,x,look=False): # slide to x, wait for the sway to bring it over the toy, let go
    P=[pt(g,180+(x-180)*j/10) for j in range(11)]
    if eng!='chrome': g.mouse.move(*P[0]); g.mouse.down(); [ (g.mouse.move(*q),g.wait_for_timeout(20)) for q in P[1:] ]
    else:
        k.touch(g,'Start',*P[0])
        for q in P[1:]: k.touch(g,'Move',*q); g.wait_for_timeout(20)
    for _ in range(60):
        g.wait_for_timeout(90); s=say(g)
        if x==180 and 'with the ribbon' in s or x!=180 and 'ribbon' not in s.split('/')[-1]: break
    if look: k.shot(g); print('  over:',say(g))
    if eng!='chrome': g.mouse.up()
    else: k.touch(g,'End')
def wait(g,*w,n=80):
    for _ in range(n):
        g.wait_for_timeout(100)
        if btn(g).inner_text() in w: return
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/claw/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),say(g),nav(g)); drop(g,88,True); g.wait_for_timeout(1300); k.shot(g); print(say(g)); wait(g,'drop','push flap'); print('first go:',say(g),nav(g))
    if btn(g).inner_text()=='push flap': k.shot(g); btn(g).tap(); g.wait_for_timeout(700); k.shot(g); print('a wrong one:',say(g),nav(g)); btn(g).tap(); g.wait_for_timeout(300); print(say(g))
    g.close(); g=k.new('/claw/')
    for i in range(6):
        drop(g,180,i==0); g.wait_for_timeout(2000)
        if i==0: k.shot(g)
        wait(g,'drop','push flap')
        if btn(g).inner_text()=='push flap': break
    g.wait_for_timeout(300); k.shot(g); print('go',i+1,say(g),nav(g)); btn(g).tap(); g.wait_for_timeout(900); k.shot(g); print(say(g),nav(g)); k.drag(g,[pt(g,180+j*14,300-j*6) for j in range(11)]); g.wait_for_timeout(500); k.shot(g); g.wait_for_timeout(900); k.shot(g); print('note:',say(g),nav(g)); btn(g).tap(); g.wait_for_timeout(400); k.shot(g); print('shelf:',say(g),nav(g)); g.locator('nav button').nth(2).tap(); g.wait_for_timeout(500); print('big:',g.locator('#bigger p').inner_text().replace('\n',' / ')); g.locator('#bigger button').tap(); g.wait_for_timeout(200)
    btn(g).tap(); g.wait_for_timeout(400); k.shot(g); print('sending back:',[x.input_value() for x in g.locator('dialog:not(#bigger) input').all()][:2]); g.close()
    g=k.new('/claw/',film=True); g.locator('#make').tap(); g.wait_for_timeout(300); d=g.locator('dialog:not(#bigger)'); d.locator('#send').tap(); g.wait_for_timeout(150); print('empty:',g.locator('#info').inner_text()); d.locator('input').nth(0).fill('jo'); d.locator('input').nth(1).fill('sam'); 
    for i,t in enumerate(['potato','small moon','sweater fish','potato','long rabbit']): d.locator('#pile select').nth(i).select_option(label=t)
    d.locator('select[aria-label*="ribbon"]').select_option(index=2); d.locator('#send').tap(); g.wait_for_timeout(150); print('no note:',g.locator('#info').inner_text()); d.locator('textarea').fill('i know it’s only a fish. he picked the sweater himself.'); g.wait_for_timeout(150); k.shot(g)
    if film: k.film(g,'#film',f'/home/claude/work/claw/v-{eng}.mp4','#info')
    d.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#info').inner_text(),len(l)); g.close()
    def win(u):
        q=k.new(u); print('there:',say(q)); 
        for i in range(7):
            drop(q,180); wait(q,'drop','push flap')
            if btn(q).inner_text()=='push flap': break
        btn(q).tap(); q.wait_for_timeout(900); btn(q).tap(); q.wait_for_timeout(1500); k.shot(q); print('go',i+1,'note:',say(q)); btn(q).tap(); q.wait_for_timeout(300); return q
    q=win(l); btn(q).tap(); q.wait_for_timeout(300); d=q.locator('dialog:not(#bigger)'); print('back to:',[x.input_value() for x in d.locator('input').all()][:2]); d.locator('textarea').fill('he’s on my desk. here’s a moon.'); d.locator('#pile select').nth(1).select_option(label='small moon'); d.locator('select[aria-label*="ribbon"]').select_option(index=1); d.locator('#send').tap(); q.wait_for_timeout(300); l2=k.copied(q); print(len(l2)); q.close()
    q=k.new(l2); print('comes back:',say(q),[b.inner_text() for b in q.locator('header button').all() if b.is_visible()]); q.locator('#shelf').tap(); q.wait_for_timeout(300); k.shot(q); print('shelf:',nav(q)); q.close()
    rev=lambda s:''.join(reversed(list(s))); full=[[i%5,'W'*10,rev('W'*60)] for i in range(8)]
    for a in (['أمل','سام',rev('تعالي إلينا بعد العشاء.'),'12340',3,[]],['지우','민준',rev('이거 뽑느라 힘들었지.'),'31402',1,[[3,'민준',rev('고마워')]]],['W'*14,'M'*14,rev('W'*78),'00000',0,full]):
        q=k.new('/claw/',wait=150); u=q.evaluate("v=>location.origin+'/claw/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u,wait=600); k.shot(q); print(len(u),say(q)[:90])
        if len(a[5]): q.locator('#shelf').tap(); q.wait_for_timeout(300); k.shot(q)
        q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/claw/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/claw/try-{eng}-{w}.jpg',600,8); k.b.close()
