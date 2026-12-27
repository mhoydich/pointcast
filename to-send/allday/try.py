import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/allday/'
word=lambda g:g.locator('#words').inner_text().replace('\n',' / '); nav=lambda g:[b.inner_text() for b in g.locator('nav button:visible').all()]; info=lambda g:g.locator('#status').inner_text()
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/allday/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',word(g),nav(g))
    b=g.locator('canvas').bounding_box(); at=lambda x,y:(b['x']+x*b['width'],b['y']+y*b['height'])
    g.mouse.move(*at(.095,.23)); g.mouse.down()
    for i in range(12): g.mouse.move(*at(.095+i*.035,.2)); g.wait_for_timeout(40)
    k.shot(g); print('dragged:',word(g)); g.mouse.up(); g.wait_for_timeout(400); print('let go:',word(g),nav(g))
    g.locator('#play').tap(); g.wait_for_timeout(200); print('paused:',nav(g)); g.locator('#play').tap()
    for _ in range(400):
        if 'again' in nav(g): break
        g.wait_for_timeout(100)
    g.wait_for_timeout(500); k.shot(g); print('evening:',word(g),nav(g)); g.locator('#words').tap(); g.wait_for_timeout(300); print('big:',repr(g.locator('#bigger p').inner_text()[:160])); k.shot(g); g.locator('#bigger button').tap(); g.wait_for_timeout(200)
    g.locator('#play').tap(); g.wait_for_timeout(500); print('again:',word(g)); g.close()
    g=k.new('/allday/',film=True); g.locator('#make').tap(); g.wait_for_timeout(300); k.shot(g); print(g.locator('#gift option').all_inner_texts())
    g.locator('#gift').select_option(index=4); g.wait_for_timeout(100); print(g.locator('#note').input_value()); g.locator('#note').fill(''); g.locator('#send').tap(); g.wait_for_timeout(200); print('empty:',info(g))
    g.locator('#note').fill('there’s a dog hair in it already. so it’s home. thank you, thank you, thank'); g.locator('#to').fill('Mariam'); g.locator('#from').fill('أمل'); g.locator('summary').tap(); g.wait_for_timeout(150); f=g.locator('details input').first; print(f.input_value()); f.fill('read three pages standing up.'); k.shot(g)
    g.locator('#preview').tap(); g.wait_for_timeout(1500); print('first look:',word(g),nav(g)); g.locator('#make').tap(); g.wait_for_timeout(200)
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close(); q=k.new(l); k.shot(q); print('theirs:',word(q),nav(q)); q.locator('#play').tap(); q.wait_for_timeout(2600); print(word(q))
    for _ in range(400):
        if 'again' in nav(q): break
        q.wait_for_timeout(100)
    q.wait_for_timeout(500); k.shot(q); print('their evening:',word(q),nav(q)); q.locator('#words').tap(); q.wait_for_timeout(200); print(q.locator('#bigger p').inner_text()[-90:]); q.close()
    for a in ([9,'지우','민','부엌에서 들었어.','a.','b.','c.','d.','e.','고마워. 매일 쓰고 있어.'],[11,'W'*20,'W'*20]+['W'*44]*6+['W'*80]):
        q=k.new('/allday/',wait=200); u=q.evaluate("v=>location.origin+'/allday/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u); q.keyboard.press('Tab'); q.locator('canvas').focus(); q.keyboard.press('End'); q.wait_for_timeout(400); k.shot(q); print(len(u),q.locator('#bad').inner_text(),word(q)[:60],nav(q)); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/allday/you/')): q=k.new(x,wait=600); print(name,q.locator('#bad').inner_text(),'|',word(q),nav(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
