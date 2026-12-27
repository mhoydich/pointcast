import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
say=lambda g:g.locator('#say').inner_text(); go=lambda g:g.locator('#go'); info=lambda g:g.locator('form div[role=status]').inner_text()
def over(g):
    for _ in range(260):
        if go(g).inner_text()=='again': return
        g.wait_for_timeout(150)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/karaoke/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),say(g),go(g).inner_text(),'|',g.locator('canvas').get_attribute('aria-label')); g.locator('canvas').tap()
    for ms in (900,1700,2200,2500,2500,2500): g.wait_for_timeout(ms); k.shot(g)
    go(g).tap(); g.wait_for_timeout(60); k.shot(g); over(g); k.shot(g); print('score:',say(g)); g.locator('#read').tap(); g.wait_for_timeout(500); print('big:',g.locator('#bigger p').inner_text().replace('\n',' / ')); g.locator('#bigger button').tap(); g.wait_for_timeout(200); go(g).tap(); g.wait_for_timeout(600); print('again:',go(g).inner_text()); g.close()
    g=k.new('/karaoke/',film=True); g.locator('#make').tap(); g.wait_for_timeout(300); d=g.locator('dialog:not(#bigger)'); f=d.locator('form'); k.shot(g); S=f.locator('select'); print([o.inner_text() for o in S.nth(0).locator('option').all()],[o.inner_text() for o in S.nth(1).locator('option').all()],[o.inner_text() for o in S.nth(2).locator('option').all()]); I=f.locator('input')
    I.nth(0).fill('the wrong bus'); I.nth(1).fill('jo'); I.nth(2).fill('sam'); f.locator('textarea').fill('@, we got on the wrong bus\nwe saw a lot of gravel'); f.locator('button:not([type])').tap(); g.wait_for_timeout(150); print('two lines:',info(g)); f.locator('textarea').fill('@, it was the wrong bus\nwe saw a lot of gravel\nyou bought me a peach\nwe walked the long way\nit was the best one'); S.nth(1).select_option(label='clap machine'); S.nth(2).select_option(label='a horse'); g.locator('#try').tap(); g.wait_for_timeout(6500); k.shot(g); g.wait_for_timeout(5200); k.shot(g); print('trying it:',say(g)); g.locator('#make').tap(); g.wait_for_timeout(300)
    if film: k.film(g,'#film',f'/home/claude/work/karaoke/v-{eng}.mp4','form div[role=status]')
    f.locator('button:not([type])').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close()
    q=k.new(l); k.shot(q); print('there:',q.locator('canvas').get_attribute('aria-label')); q.close()
    for n,a in enumerate((['الباص الخطأ','سام','أمل',['@ كان الباص الخطأ','رأينا كثيرا من الحصى','ومشينا إلى البيت'],2,1],['버스를 잘못 탔어','민준','지우',['@ 버스를 잘못 탔어','돌만 많이 봤어','천천히 걸어왔지'],1,2],['W'*20,'M'*20,'W'*12,['W'*26,'M'*26,'W'*26,'M'*26,'W'*26,'M'*26],0,3],['lighthouse','jo','sam',['a light out there','it goes around','so do we'],0,5])):
        q=k.new('/karaoke/',wait=150); u=q.evaluate("v=>location.origin+'/karaoke/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u,wait=500); go(q).tap(); q.wait_for_timeout(7600 if n!=2 else 9500); k.shot(q); print(len(u),q.locator('canvas').get_attribute('aria-label')[:70]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/karaoke/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/karaoke/try-{eng}-{w}.jpg',600,8); k.b.close()
