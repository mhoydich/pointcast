"""a matinee, all the way through. python3 matinee/walk.py chrome|webkit [es]"""
import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; es='es' in sys.argv[2:]; root='/es' if es else ''; W=lambda a,b:b if es else a
with sync_playwright() as p:
    k=Kit(p,eng,390,844,1); g=k.new(root+'/matinee/',wait=1600); k.shot(g)
    print(g.title(),'|',g.locator('#lead').inner_text()[:60],'|',[b.inner_text() for b in g.locator('#programs button').all()][:4], 'wide',g.evaluate('document.documentElement.scrollWidth'))
    g.locator('#who').fill('juniper'); g.locator('#programs button').nth(4).tap(); g.locator('#all summary').tap(); g.wait_for_timeout(500); g.locator('#wall button').nth(1).tap(); g.locator('#strip button').nth(0).tap(); g.wait_for_timeout(200)
    print('picked',g.locator('#strip button').count(),g.locator('#room5').inner_text()); g.locator('#strip').scroll_into_view_if_needed(); g.wait_for_timeout(300); k.shot(g)
    g.locator('#line').fill(W('that’s all. now go to bed, i’ll do the dishes.','eso es todo. ahora a dormir, yo lavo los platos.')); g.locator('#from').fill('mo'); g.locator('#from').blur(); g.locator('#send').tap(); g.wait_for_timeout(700)
    k.shot(g); u=g.evaluate("window.__copied||document.querySelector('input[readonly]').value||''"); print('link',u.split('#')[0],len(u))
    o=k.other(); q=o.c.new_page(); q.on('pageerror',lambda e:k.er.append(str(e)[:200])); q.goto(u); q.wait_for_timeout(1500); k.shot(q); print(q.title(),'|',q.locator('h1').inner_text(),'|',q.locator('#big').inner_text().replace('\n',' / '),'|',q.locator('#heard').inner_text())
    q.locator('#tear').tap(); q.wait_for_timeout(500); k.shot(q); q.wait_for_timeout(1300); k.shot(q); print('usher:',q.locator('#now').inner_text()); q.wait_for_timeout(1900); k.shot(q)
    import time; t0=time.time(); seen=[]; n=0
    while time.time()-t0<70:
        s=q.evaluate("({m:document.body.className,now:document.querySelector('#now').textContent,told:document.querySelector('#told').textContent,on:document.querySelector('#screen').className,t:document.querySelector('video').currentTime,g:document.querySelector('#house').style.getPropertyValue('--glow')})")
        if s['told'] and (not seen or seen[-1]!=s['told']): seen.append(s['told']); print(round(time.time()-t0),s)
        if s['t']>1.6 and n==0: n=1; k.shot(q); print('ears:',s['now']); q.evaluate("document.querySelector('[data-who=rabbit]').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))"); q.wait_for_timeout(500); print('after the tap:',q.locator('#now').inner_text()=='' ); 
        if len(seen)==2 and n==1 and s['t']>3.6: n=2; k.shot(q); print('owl',q.evaluate("document.querySelector('[data-who=owl]').src").split('/')[-1])
        if len(seen)>=2 and n==2 and s['t']>4.5: n=3; q.locator('#next').tap()
        if len(seen)==3 and n==3 and s['t']>1.5: n=4; q.locator('#screen').tap(position={'x':100,'y':200}); q.wait_for_timeout(400); print('paused',q.evaluate("document.querySelector('video').paused"),q.locator('#now').inner_text()); k.shot(q); q.locator('#screen').tap(position={'x':100,'y':200}); q.wait_for_timeout(300); print('on again',not q.evaluate("document.querySelector('video').paused")); q.locator('#next').tap()
        if len(seen)>=4 and s['t']>.8 and n>=4: q.locator('#next').tap(); q.wait_for_timeout(700)
        if s['m'].startswith('end'): break
        q.wait_for_timeout(150)
    q.wait_for_timeout(1300); k.shot(q); print('end',q.locator('#card').inner_text().replace('\n',' / '),[b.inner_text() for b in q.locator('#after button').all()])
    q.locator('#back').tap(); q.wait_for_timeout(500); print('back: for',q.locator('#who').input_value(),'from',q.locator('#from').input_value(),q.url.split('8799')[-1][:40]); k.shot(q)
    print('errors',k.er); k.sheet(f'/tmp/mat-{eng}{"-es" if es else ""}.jpg',760,12); k.b.close()
