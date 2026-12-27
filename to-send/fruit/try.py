import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
say=lambda g:g.locator('#say').inner_text(); nav=lambda g:[b.inner_text() for b in g.locator('nav button').all()]; tap=lambda g,t:g.locator('nav button',has_text=t).first.tap(); info=lambda g:g.locator('#status').inner_text()
def pt(g,x,y): b=g.locator('canvas').bounding_box(); return (b['x']+x*b['width']/360,b['y']+y*b['height']/450)
def cut(g,x,y,u,v): k.drag(g,[pt(g,x+(u-x)*j/9,y+(v-y)*j/9) for j in range(10)],step=16); g.wait_for_timeout(950)
def door(g,shots=(),pull=False):
    tap(g,'listen')
    for ms in shots: g.wait_for_timeout(ms); k.shot(g); print('  ',say(g))
    for _ in range(90):
        if 'open a little' in nav(g): break
        g.wait_for_timeout(120)
    if pull and eng=='chrome':
        P=[pt(g,90+j*9,200) for j in range(12)]; k.touch(g,'Start',*P[0])
        for q in P[1:]: k.touch(g,'Move',*q); g.wait_for_timeout(30)
        g.wait_for_timeout(150); k.shot(g); k.touch(g,'End')
    else: tap(g,'open a little')
    for _ in range(60):
        if 'eat a piece' in nav(g): break
        g.wait_for_timeout(120)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/fruit/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),say(g),nav(g)); door(g,(1500,1600,1000,1000,1300),True); k.shot(g); print('open:',say(g),nav(g)); q=pt(g,180,210); g.touchscreen.tap(*pt(g,140,215)); g.wait_for_timeout(200); print('a bite:',say(g)); n=0
    while 'leave the last piece' not in nav(g) and n<40: tap(g,'eat a piece'); g.wait_for_timeout(70); n+=1
    k.shot(g); print('last one:',say(g),nav(g)); tap(g,'eat a piece'); g.wait_for_timeout(250); k.shot(g); print('empty:',say(g),nav(g)); tap(g,'put the plate back'); g.wait_for_timeout(300); s=k.copied(g); print(info(g),len(s)); g.close()
    q=k.new(s); k.shot(q); print('what goes back:',say(q),nav(q)); q.close()
    g=k.new('/fruit/',film=True); g.locator('#make').tap(); g.wait_for_timeout(250); k.shot(g); print(say(g),nav(g)); tap(g,'mango'); g.wait_for_timeout(200)
    for c in ((60,190,300,200),(60,270,300,260),(130,90,140,360),(215,90,225,360)): cut(g,*c)
    k.shot(g); print('mango:',say(g),nav(g)); cut(g,60,190,300,200); print('same again:',info(g)); tap(g,'undo'); g.wait_for_timeout(120); print(say(g)); cut(g,215,90,225,360); tap(g,'on the plate'); g.wait_for_timeout(200); tap(g,'more fruit'); g.wait_for_timeout(150); tap(g,'pomegranate'); g.wait_for_timeout(150)
    for i in range(6): tap(g,'slice'); g.wait_for_timeout(120)
    k.shot(g); print('pomegranate:',say(g),nav(g)); tap(g,'on the plate'); g.wait_for_timeout(200); tap(g,'more fruit'); g.wait_for_timeout(150); tap(g,'apple'); g.wait_for_timeout(150); cut(g,60,225,300,225); cut(g,180,90,180,360); tap(g,'on the plate'); g.wait_for_timeout(150); tap(g,'little flag'); g.wait_for_timeout(200); k.shot(g); print('the plate:',nav(g)); g.locator('body>input').first.fill('i heard you come in.'); g.wait_for_timeout(100)
    if film: k.film(g,'#film',f'/home/claude/work/fruit/v-{eng}.mp4','#status')
    tap(g,'send it'); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close()
    q=k.new(l); print('there:',say(q)); door(q); k.shot(q); n=0
    while 'leave the last piece' not in nav(q) and n<60: tap(q,'eat a piece'); q.wait_for_timeout(60); n+=1
    print('pieces',n+1,'|',say(q),nav(q)); tap(q,'leave the last piece'); q.wait_for_timeout(300); s=k.copied(q); q.close(); q=k.new(s); k.shot(q); print('one left:',say(q)); q.close()
    P='YGYooGoq'; O='GGyyGyyG'
    for note in ('الشاي جاهز إذا أردت.','문 앞에 뒀어. 먹고 자.','W'*80,''):
        q=k.new('/fruit/',wait=150); u=q.evaluate("v=>location.origin+'/fruit/you/#'+GIFT.write(v)",[[[0,P],[1,O]],0,note,-1]); q.close(); q=k.new(u,wait=500); door(q); n=0
        while 'put the plate back' not in nav(q) and n<40: tap(q,'eat a piece'); q.wait_for_timeout(60); n+=1
        q.wait_for_timeout(150); k.shot(q); print(len(u),say(q)[:60]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/fruit/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/fruit/try-{eng}-{w}.jpg',600,8); k.b.close()
