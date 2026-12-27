import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/awake/'
say=lambda g:g.locator('#say').inner_text(); info=lambda g:g.locator('#info').inner_text(); side=lambda g:[b.inner_text() for b in g.locator('aside button').all()]; tap=lambda g,t:g.locator('aside button',has_text=t).first.tap()
lit=lambda g:[b.get_attribute('aria-label') for b in g.locator('nav button').all()]
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/awake/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'clock',g.locator('#clock').inner_text(),say(g),side(g)); print('help:',[(a.inner_text(),a.get_attribute('href'),a.bounding_box()) for a in g.locator('footer a').all()])
    if 'visit 3 am' in side(g): tap(g,'visit 3 am'); g.wait_for_timeout(300)
    k.shot(g); print('3 am:',lit(g),say(g)); B=g.locator('nav button')
    for i in range(min(4,B.count()-1)): B.nth(i).tap(); g.wait_for_timeout(900); print('  ',say(g)); k.shot(g); tap(g,'town'); g.wait_for_timeout(300)
    tap(g,'window'); g.wait_for_timeout(900); k.shot(g); print('dark:',say(g),side(g))
    if eng=='chrome': b=g.locator('canvas').bounding_box(); x=b['x']+b['width']*.85; y=b['y']+b['height']*.4; k.drag(g,[(x,y+j*6) for j in range(12)],step=30)
    else: tap(g,'pull the cord')
    g.wait_for_timeout(500); k.shot(g); g.wait_for_timeout(1300); k.shot(g); print('lit:',say(g),side(g)); g.close()
    g=k.new('/awake/',film=True); g.locator('#make').tap(); g.wait_for_timeout(300); k.shot(g); print(say(g),side(g)); g.locator('#send').tap(); g.wait_for_timeout(200); print('empty:',info(g)); I=g.locator('section input[dir]'); I.fill('sam'); g.locator('section textarea').fill('awake too. extraordinarily awake. call if you want, i mean it.'); g.wait_for_timeout(100); k.shot(g)
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#info')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close()
    q=k.new(l); k.shot(q); tap(q,'window'); q.wait_for_timeout(700); k.shot(q); tap(q,'pull the cord'); q.wait_for_timeout(1700); k.shot(q); print('there:',say(q)); q.locator('#make').tap(); q.wait_for_timeout(300); print('add:',say(q),q.locator('#make').is_hidden()); q.locator('section input[dir]').fill('jo'); q.locator('section textarea').fill('up with the baby. same chair.'); q.locator('input[type=checkbox]').check() if not q.locator('input[type=checkbox]').is_checked() else 0; q.locator('#send').tap(); q.wait_for_timeout(300); m=k.copied(q); print(info(q),len(m)); q.close(); q=k.new(m); k.shot(q); print('two:',lit(q)[-3:],side(q)); q.close()
    for a in ([['أمل','أنا مستيقظة أيضا. لست وحدك.',0]],[['지우','나도 안 자. 전화해도 돼.',1]],[['W'*16,'W'*100,0]],[[n,'still up. come and sit.',i%2] for i,n in enumerate(['jo','mo','sam','lu','kit','bea','ali','max'])]):
        q=k.new('/awake/',wait=200); u=q.evaluate("v=>location.origin+'/awake/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u,wait=700); tap(q,'window'); q.wait_for_timeout(800); 'pull the cord' in side(q) and tap(q,'pull the cord'); q.wait_for_timeout(1700); k.shot(q); print(len(u),say(q)[:60]); tap(q,'town'); q.wait_for_timeout(300); k.shot(q); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/awake/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
