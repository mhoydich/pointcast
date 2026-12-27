import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/seat/'
say=lambda g:g.locator('#say').inner_text(); info=lambda g:g.locator('footer').inner_text(); nav=lambda g:[b.inner_text() for b in g.locator('nav button').all()]; tap=lambda g,t:g.locator('nav button',has_text=t).first.tap()
def until(g,t,n=120):
    for _ in range(n):
        if t in nav(g): return True
        g.wait_for_timeout(100)
    print('never saw',t,nav(g)); return False
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/seat/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),nav(g)); s=[]
    for i in range(6): g.wait_for_timeout(1300); s.append(say(g)); (i in (0,1,3)) and k.shot(g)
    print(list(dict.fromkeys(s))); b=g.locator('canvas').bounding_box(); g.touchscreen.tap(b['x']+b['width']*.33,b['y']+b['height']*.62); g.wait_for_timeout(700); k.shot(g); until(g,'again'); k.shot(g); print('sat:',say(g),nav(g)); tap(g,'words'); g.wait_for_timeout(600); print('big:',repr(g.locator('#bigger p').inner_text())); g.locator('#bigger button').tap(); g.wait_for_timeout(200)
    tap(g,'budge up'); g.wait_for_timeout(300); k.shot(g); print(say(g),nav(g)); g.locator('section input').nth(1).fill('mo'); g.locator('section textarea').fill('there’s a very good view of the exit.'); g.wait_for_timeout(200); tap(g,'send it'); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close()
    q=k.new(l); print(say(q)); tap(q,'sit down'); until(q,'again'); k.shot(q); q.close()
    g=k.new('/seat/',film=True); g.locator('#make').tap(); g.wait_for_timeout(300); print('places',g.locator('section select').first.locator('option').count()); tap(g,'send it'); g.wait_for_timeout(200); print('empty:',info(g)); I=g.locator('section input'); I.nth(0).fill('sam'); I.nth(1).fill('juniper'); g.locator('section select').nth(0).select_option(index=2); g.locator('section select').nth(1).select_option(index=2); g.locator('section textarea').fill('congratulations, extraordinarily. third row, on the left.'); tap(g,'look'); g.wait_for_timeout(400); k.shot(g)
    if film: k.film(g,'nav button:nth-of-type(2)',O+f'v-{eng}.mp4','footer')
    tap(g,'send it'); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close(); q=k.new(l); tap(q,'sit down'); until(q,'again'); k.shot(q); print('there:',say(q)); q.close()
    for i,a in enumerate(([1,1,['أمل','سام'],'احتفظت لك بالمكان بجانبي.'],[3,2,['지우','민'],'여기 앉아. 기다렸어.'],[4,3,['jo','sam','mo','kit','lu','bea'],'six of us. nobody can see. perfect.'],[5,0,['a','b'],'window or aisle, you choose.'],[6,1,['a','b'],'we don’t have to dance.'],[7,2,['W'*16,'W'*16],'W'*100])):
        q=k.new('/seat/',wait=200); u=q.evaluate("v=>location.origin+'/seat/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u,wait=1900); k.shot(q); tap(q,'sit down'); until(q,'again'); k.shot(q); print(len(u),say(q)[:60],nav(q)); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/seat/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
