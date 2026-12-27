import sys,datetime; sys.path.insert(0,'/home/claude/work/house'); from tools import *
with sync_playwright() as p:
    b=p.chromium.launch()
    for name,when,step in (('on the street at midnight','2026-12-31T23:59:50','street'),('looking up','2026-12-31T23:59:40','up'),('asleep since ten','2026-12-31T22:00:00','street'),('new year morning','2027-01-01T08:10:00','x'),('december 27','2026-12-27T20:00:00','up'),('seven in the evening','2026-12-31T19:30:00','up')):
        c=b.new_context(viewport={'width':390,'height':844},has_touch=True,timezone_id='America/Los_Angeles',locale='en-US'); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:200]))
        t=datetime.datetime.fromisoformat(when+'-08:00'); g.clock.install(time=t); g.goto('http://127.0.0.1:8799/yourchair/'); g.clock.run_for(800)
        l=g.evaluate("location.origin+'/yourchair/you/#'+GIFT.write(['c','mo','sam','it isn’t the same without you.'])"); g.goto('about:blank'); g.goto(l); g.clock.run_for(900)
        T=lambda:' | '.join(x.strip().replace('\n',' ') for x in (g.locator('#title').inner_text(),g.locator('#words').inner_text(),g.locator('main').get_attribute('class') or '') if x.strip())
        print('==',name,'|',T())
        if step in('street','up'): g.locator('#buttons button').first.click(); g.clock.run_for(2500)
        if step=='up': g.locator('#buttons button').first.click(); g.clock.run_for(3500); print('   up:',T())
        if name=='asleep since ten': g.clock.fast_forward(7205*1000); g.clock.run_for(1500); print('   woke after midnight:',T())
        elif step=='x': print([b.inner_text() for b in g.locator('#buttons button').all()])
        elif when.startswith('2026-12-31T23'): g.clock.run_for(9000 if step=='street' else 6000); print('   a bit later:',T()); g.clock.run_for(12000); print('   after:',T()); g.clock.run_for(8000); print('   then:',T())
        print('   errors',er); c.close()
    b.close()
