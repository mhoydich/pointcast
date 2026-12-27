import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
say=lambda g:g.locator('#say').inner_text().replace('\n',' / '); go=lambda g:g.locator('#go'); info=lambda g:g.locator('#info').inner_text(); btns=lambda g:[b.inner_text() for b in g.locator('body>button').all() if b.is_visible()]
def until(g,t,n=140):
    for _ in range(n):
        if go(g).is_visible() and t in go(g).inner_text(): return True
        g.wait_for_timeout(120)
    print('  waited for',t,'got',btns(g),say(g)); return False
def flap(g,look=False): # lift the flap with a thumb
    b=g.locator('canvas').bounding_box(); P=[(b['x']+b['width']*.5,b['y']+b['height']*(.8-.045*j)) for j in range(11)]
    if eng=='chrome' and look:
        k.touch(g,'Start',*P[0])
        for q in P[1:8]: k.touch(g,'Move',*q); g.wait_for_timeout(30)
        g.wait_for_timeout(150); k.shot(g); print('  lifting:',say(g))
        for q in P[8:]: k.touch(g,'Move',*q); g.wait_for_timeout(30)
        k.touch(g,'End')
    else: k.drag(g,P,step=25)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/awards/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),say(g),btns(g)); go(g).tap()
    for ms in (700,1600,1600,1300): g.wait_for_timeout(ms); k.shot(g); print('  ',say(g))
    until(g,'open it'); k.shot(g); print(say(g),btns(g)); flap(g,True); g.wait_for_timeout(1500); k.shot(g); print('  ',say(g)); g.wait_for_timeout(2600); k.shot(g); until(g,'turn it over'); k.shot(g); print('won:',say(g),btns(g)); go(g).tap(); g.wait_for_timeout(1300); k.shot(g); print('underneath:',say(g),btns(g)); g.locator('#big').tap(); g.wait_for_timeout(500); print('big:',g.locator('#bigger p').inner_text().replace('\n',' / ')); g.locator('#bigger button').tap(); g.wait_for_timeout(200); go(g).tap(); g.wait_for_timeout(350); d=g.locator('dialog:not(#bigger)'); k.shot(g); g.locator('#send').tap(); g.wait_for_timeout(120); print('empty speech:',info(g)); d.locator('textarea').fill('i’d like to thank the bus driver, who waited, and also my neck, for the long drumroll.'); g.locator('#send').tap(); g.wait_for_timeout(300); s=k.copied(g); print(info(g),len(s)); g.close()
    q=k.new(s,film=True); k.shot(q); print('the speech:',say(q),btns(q)); go(q).tap(); q.wait_for_timeout(5200); k.shot(q); q.wait_for_timeout(5200); k.shot(q); until(q,'again'); print('played off:',say(q),btns(q)); q.close()
    g=k.new('/awards/',film=True); g.locator('#make').tap(); g.wait_for_timeout(300); d=g.locator('dialog:not(#bigger)'); f=d.locator('section'); print('years',[o.inner_text() for o in f.locator('select').nth(0).locator('option').all()],'categories',f.locator('select').nth(1).locator('option').count()); g.locator('#send').tap(); g.wait_for_timeout(120); print('blank:',info(g)); f.locator('select').nth(1).select_option(index=3); I=f.locator('input'); print('borrowed:',I.nth(0).input_value()); I.nth(0).fill('best use of a tote bag'); I.nth(1).fill('sam'); f.locator('textarea').fill('eleven oranges, a cactus and the cat. in one trip.'); I.nth(2).fill('sam'); g.locator('#send').tap(); g.wait_for_timeout(120); print('against themselves:',info(g)); I.nth(2).fill('a swan'); g.wait_for_timeout(120); k.shot(g)
    if film: k.film(g,'#film',f'/home/claude/work/awards/v-{eng}.mp4','#info')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close()
    q=k.new(l); print('there:',say(q),btns(q)); go(q).tap(); until(q,'skip',30) if False else q.wait_for_timeout(900); k.shot(q); until(q,'open it'); go(q).tap(); until(q,'turn it over'); k.shot(q); print('won:',say(q)); q.close()
    for a in ([2026,'أفضل صديقة','أمل','انتظرت الباص معي.','سام','بجعة',''],[2026,'주차상','지우','한 번에 성공.','민준',3,''],[2026,'W'*60,'W'*28,'W'*120,'M'*40,'W'*39+'M','']):
        q=k.new('/awards/',wait=150); u=q.evaluate("v=>location.origin+'/awards/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u,wait=500); k.shot(q); go(q).tap(); until(q,'open it'); go(q).tap(); until(q,'turn it over'); k.shot(q); go(q).tap(); q.wait_for_timeout(1300); k.shot(q); print(len(u),say(q)[:90]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/awards/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/awards/try-{eng}-{w}.jpg',600,8); k.b.close()
