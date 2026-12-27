import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/fort/'
say=lambda g:g.locator('body>p').inner_text(); info=lambda g:g.locator('dialog:not(#bigger) div[role=status]').inner_text()
def inside(g,n=80):
    for _ in range(n):
        if g.locator('#read').is_visible(): return True
        g.wait_for_timeout(100)
    print('never got in',say(g))
def guess(g,t): g.locator('form input').fill(t); g.locator('form button').tap(); g.wait_for_timeout(350); return say(g)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/fort/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth')); g.locator('#go').tap(); g.wait_for_timeout(700); k.shot(g); print(say(g)); print(' wrong:',guess(g,'biscuit')); print(' wrong:',guess(g,'the van')); k.shot(g); print(' right:',guess(g,'Teapot')); g.wait_for_timeout(700); k.shot(g); inside(g); k.shot(g); print('in:',say(g))
    for i in range(4): g.locator('#go').tap(); g.wait_for_timeout(250); print('  ',say(g)); 
    k.shot(g); b=g.locator('body>canvas').bounding_box(); k.drag(g,[(b['x']+b['width']*(.2+.05*j),b['y']+b['height']*(.3+.02*j)) for j in range(13)],step=30); g.wait_for_timeout(200); k.shot(g); print('light:',say(g)); g.locator('#read').tap(); g.wait_for_timeout(600); print('big:',repr(g.locator('#bigger p').inner_text())[:200]); g.locator('#bigger button').tap(); g.wait_for_timeout(200)
    g.locator('#pin').tap(); g.wait_for_timeout(300); d=g.locator('dialog:not(#bigger)'); d.locator('section>label input').last.fill('tremendously good fort. ten out of ten.'); k.shot(g); d.locator('button',has_text='look inside').tap(); g.wait_for_timeout(300); k.shot(g); d.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print('back:',info(g),len(l)); g.close()
    q=k.new(l); q.locator('#go').tap(); q.wait_for_timeout(400); [guess(q,x) for x in ('a','b','c')]; inside(q); k.shot(q); print('three misses:',say(q)); q.close()
    g=k.new('/fort/',film=True); g.locator('#make').tap(); g.wait_for_timeout(300); d=g.locator('dialog:not(#bigger)'); k.shot(g); I=d.locator('section>div label input'); print([x.input_value() for x in I.all()],[x.get_attribute('placeholder') for x in I.all()]); d.locator('#send').tap(); g.wait_for_timeout(200); print('no notes:',info(g))
    I.nth(0).fill('who stole the enormous strawberry?'); I.nth(1).fill('Juniper'); S=d.locator('select'); S.nth(0).select_option(index=5); S.nth(1).select_option(index=2); S.nth(2).select_option(index=1); S.nth(3).select_option(index=1); I.nth(2).fill('congratulations grandmother, truly.'); I.nth(3).fill('i kept you the big pillow.'); I.nth(4).fill(''); I.nth(5).fill(''); d.locator('button',has_text='look inside').tap(); g.wait_for_timeout(300); k.shot(g)
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','dialog:not(#bigger) div[role=status]')
    d.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close(); q=k.new(l); q.locator('#go').tap(); q.wait_for_timeout(400); k.shot(q); guess(q,'juniper'); inside(q); k.shot(q); q.close()
    for a in (['ما اسم القطة؟','لوز'[::-1],3,4,2,0,'المكان دافئ هنا.','تعالي بسرعة يا أمل.'],['우리 비밀 간식은?','떡볶이'[::-1],6,7,3,2,'지우야, 들어와.'],['W'*60,'W'*24,1,1,1,1]+['W'*50]*6):
        q=k.new('/fort/',wait=200); u=q.evaluate("v=>location.origin+'/fort/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u,wait=500); q.locator('#go').tap(); q.wait_for_timeout(300); guess(q,a[1][::-1]); inside(q); q.locator('#go').tap(); q.wait_for_timeout(250); k.shot(q); print(len(u),say(q)[:60]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/fort/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
