import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
say=lambda g:g.locator('#say').inner_text(); go=lambda g:g.locator('#go'); out=lambda g:g.locator('#out').inner_text(); info=lambda g:g.locator('form div[role=status]').inner_text()
def until(g,t,n=150):
    for _ in range(n):
        if t in go(g).inner_text() and go(g).is_enabled(): return True
        g.wait_for_timeout(120)
    print('  waited for',t,'got',go(g).inner_text()); return False
def door(g,shots=(),pull=False):
    go(g).tap(); g.wait_for_timeout(2700)
    if shots: k.shot(g); print('  ',say(g))
    until(g,'pull the door open')
    b=g.locator('canvas').bounding_box()
    if pull:
        P=[(b['x']+b['width']*(.68-.028*j),b['y']+b['height']*.55) for j in range(10)]
        if eng=='chrome':
            k.touch(g,'Start',*P[0])
            for q in P[1:]: k.touch(g,'Move',*q); g.wait_for_timeout(30)
            g.wait_for_timeout(150); k.shot(g); print('  pulling:',say(g)); k.touch(g,'End')
        else: k.drag(g,P)
    else: go(g).tap()
    for ms in shots: g.wait_for_timeout(ms); k.shot(g); print('  ',say(g))
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/firstfoot/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),say(g),go(g).inner_text(),'|',g.locator('#make').inner_text()); door(g,(700,1100,1300,2600,3200,3300,3200),True); until(g,'send a welcome back'); k.shot(g); print('end:',say(g)); g.locator('#read').tap(); g.wait_for_timeout(500); print('big:',g.locator('#bigger p').inner_text().replace('\n',' / ')[:260]); g.locator('#bigger button').tap(); g.wait_for_timeout(200); go(g).tap(); g.wait_for_timeout(300); print(out(g),len(k.copied(g))); g.close()
    g=k.new('/firstfoot/',film=True); g.locator('#make').tap(); g.wait_for_timeout(300); d=g.locator('dialog:not(#bigger)'); f=d.locator('form'); f.locator('input').nth(0).fill('jo'); f.locator('input').nth(1).fill('sam'); d.locator('select').first.select_option(label='a dog carrying coal'); R=d.locator('section>div'); print('gifts',R.count(),R.nth(0).locator('option').count())
    R.nth(1).locator('select').select_option(label='my own'); R.nth(1).locator('input').nth(0).fill('the good scissors'); R.nth(1).locator('input').nth(1).fill('mine. i’ll want them back.'); R.nth(2).locator('select').select_option(label='coal'); g.locator('form button:not([type])').tap(); g.wait_for_timeout(200); print('two coals:',info(g)); R.nth(2).locator('select').select_option(label='a lemon'); g.wait_for_timeout(120); k.shot(g)
    if film: k.film(g,'#film',f'/home/claude/work/firstfoot/v-{eng}.mp4','form div[role=status]')
    g.locator('form button:not([type])').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close()
    q=k.new(l); print('there:',say(q)); door(q,(1500,2600)); until(q,'skip to the end'); go(q).tap(); until(q,'send a welcome back'); k.shot(q); print('skipped to:',say(q)); go(q).tap(); q.wait_for_timeout(300); l2=k.copied(q); q.close(); q=k.new(l2); k.shot(q); print('back:',say(q),go(q).inner_text()); door(q,(900,1600)); until(q,'again'); k.shot(q); print('welcome:',say(q)); q.close()
    for a in (['أمل','سام',2,[[0,'كي يبقى البيت دافئا',''],[1,'من الفرن الآن',''],[10,'لأنك تعرفين','مفتاح جدتي'],[8,'لليالي الطويلة','']],0],['지우','민준',0,[[0,'따뜻하게',''],[3,'주머니에 넣어',''],[4,'한 잔 하자',''],[6,'기차에서 읽어','']],0],['W'*18,'M'*18,1,[[10,'W'*48,'W'*18],[1,'M'*48,''],[2,'W'*48,''],[9,'M'*48,'']],0]):
        q=k.new('/firstfoot/',wait=150); u=q.evaluate("v=>location.origin+'/firstfoot/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u,wait=500); door(q,(4300,)); until(q,'skip to the end'); go(q).tap(); q.wait_for_timeout(300); k.shot(q); print(len(u),say(q)); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/firstfoot/you/')): q=k.new(x,wait=600); print(name,out(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/firstfoot/try-{eng}-{w}.jpg',600,8); k.b.close()
