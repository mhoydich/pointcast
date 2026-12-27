import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
import datetime
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/friday/'
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),T(g,'#route'),T(g,'#bit'),T(g,'#hint'),T(g,'#time'),T(g,'#memory'),T(g,'#status')) if x)
btn=lambda g:[x.inner_text().replace('\n',' ') or x.get_attribute('aria-label') for x in g.locator('button:visible').all()]
with sync_playwright() as p:
    k=Kit(p,eng,w,h)
    def at(path,when,clear=True):
        g=k.new('/hi/'); clear and g.evaluate('localStorage.clear();sessionStorage.clear()'); g.goto('about:blank'); g.clock.install(time=when); g.goto(path if path.startswith('http') else B+path); g.wait_for_timeout(1500); return g
    D=lambda d,hh=10,mm=0:datetime.datetime(2026,12,28,hh,mm)+datetime.timedelta(days=d)
    for d,n in enumerate(('monday','tuesday','wednesday','thursday','friday','saturday','sunday')):
        g=at('/friday/',D(d)); print(n,':',g.locator('canvas').get_attribute('aria-label').replace('\n',' / ')[:200],'|',page(g)); k.shot(g); g.close()
    g=at('/friday/',D(3)); print('wide',g.evaluate('document.documentElement.scrollWidth'),btn(g)); 
    for i in range(3): g.locator('#keys button').nth(i).tap(); g.clock.run_for(1600); g.wait_for_timeout(300); print('  helped',i,T(g,'#bit'))
    g.locator('#how').tap(); g.wait_for_timeout(200); print('how long:',T(g,'#time')); g.locator('#make').tap(); g.wait_for_timeout(300); g.locator('#to').fill('mabel'); g.locator('#from').fill('jo'); g.locator('#line').fill('tacos at six'); g.wait_for_timeout(300); k.shot(g)
    g.locator('#send').tap(); g.wait_for_timeout(400); l=k.copied(g); print('sent:',T(g,'#status'),len(l),l[:56]); g.close()
    if film: g=k.new(l,film=True); g.wait_for_timeout(1200); g.locator('#make').tap(); g.wait_for_timeout(300); g.locator('#line').fill('tacos at six'); k.film(g,'#film',O+f'v-{eng}.mp4','#status'); g.close()
    a=at(l,D(4,8)); print('mabel, friday 8 am:',page(a),btn(a)); k.shot(a); a.locator('#read').tap(); a.wait_for_timeout(300); print('read:',T(a,'#bigger')); k.shot(a); a.close()
    m=at('/friday/',D(3,23,59)); print('23:59:',m.locator('canvas').get_attribute('aria-label')[:60].replace('\n',' / ')); m.clock.run_for(75000); m.wait_for_timeout(400); print('00:00:',m.locator('canvas').get_attribute('aria-label')[:60].replace('\n',' / ')); m.close()
    o=at('/friday/',D(1)); o.locator('#day').select_option(index=2); o.wait_for_timeout(500); print('friday is on',o.locator('#day').input_value(),':',o.locator('canvas').get_attribute('aria-label').replace('\n',' / ')[:200],'|',page(o)); k.shot(o); o.close()
    for d in (3,4): e=at('/es/friday/',D(d)); print('es:',e.locator('canvas').get_attribute('aria-label').replace('\n',' / ')[:200],'|',page(e),btn(e)); k.shot(e); e.close()
    for name,x in (('cut short',l[:-9]),('nothing','/friday/you/')): q=k.new(x,wait=800); print(name,page(q)[:200]); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
