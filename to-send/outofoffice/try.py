import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/outofoffice/'
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),T(g,'h1'),T(g,'#facts'),T(g,'#speech'),T(g,'#status')) if x)
btn=lambda g:[x.inner_text().replace('\n',' ') for x in g.locator('button:visible').all()]
import datetime
with sync_playwright() as p:
    k=Kit(p,eng,w,h)
    g=k.new('/outofoffice/',film=film); g.wait_for_timeout(900); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',page(g),btn(g))
    print('staff',g.locator('#staff option').all_inner_texts(),'sizes',g.locator('#sizes button, #sizes label').all_inner_texts()); print('dates',g.locator('#away').input_value(),g.locator('#back').input_value())
    g.locator('#name').fill('juniper'); g.locator('#ask').fill('alex in the front office'); g.locator('#staff').select_option(index=0); d=datetime.date.today(); g.locator('#away').fill(str(d+datetime.timedelta(4))); g.locator('#back').fill(str(d+datetime.timedelta(9)))
    z=g.locator('#sizes button, #sizes label')
    for i in range(z.count()): z.nth(i).tap(); g.wait_for_timeout(250); print('--',z.nth(i).inner_text()); print(g.locator('#paper').input_value())
    k.shot(g)
    for s in (1,2,3): g.locator('#staff').select_option(index=s); z.nth(2).tap(); g.wait_for_timeout(250); print('--staff',s); print(g.locator('#paper').input_value())
    k.shot(g); g.locator('#copy').tap(); g.wait_for_timeout(400); print('copy:',T(g,'#copy')); print(k.copied(g)[:80])
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#status')
    g.locator('#switch').tap(); g.wait_for_timeout(700); print('ask the desk:',page(g),btn(g)); k.shot(g); g.locator('#switch').tap(); g.wait_for_timeout(300)
    g.locator('#send').tap(); g.wait_for_timeout(700); l=k.copied(g); print('sent:',T(g,'#error'),T(g,'#status'),len(l),l[:56]); g.close()
    a=k.new(l); a.wait_for_timeout(900); k.shot(a); print('before leaving:',page(a),btn(a))
    q=a.locator('#questions button')
    for i in range(q.count()): 
        for r in range(2): q.nth(i).tap(); a.wait_for_timeout(500); print('  ',q.nth(i).inner_text(),'->',T(a,'#speech'))
    k.shot(a); a.locator('#read').tap(); a.wait_for_timeout(500); k.shot(a); a.close()
    for name,days in (('while away',6),('the day back',9),('later',20)):
        b=k.new('/hi/'); b.clock.install(time=datetime.datetime.combine(d+datetime.timedelta(days),datetime.time(10,0))); b.goto(l); b.wait_for_timeout(900); print(name,':',page(b),btn(b)); k.shot(b); b.close()
    m=k.new('/outofoffice/'); m.locator('#name').fill('أمل'); m.locator('#ask').fill('\u3164'); m.locator('#send').tap(); m.wait_for_timeout(300); print('blank contact:',T(m,'#error')); m.locator('#ask').fill('지우'); m.locator('#back').fill('2026-01-02'); m.locator('#copy').tap(); m.wait_for_timeout(300); print('past:',T(m,'#error')); k.shot(m); m.close()
    e=k.new('/es/outofoffice/'); e.wait_for_timeout(800); e.locator('#name').fill('mariam'); e.locator('#ask').fill('jo'); z=e.locator('#sizes button, #sizes label'); print('es:',page(e),btn(e))
    for s in range(4):
        e.locator('#staff').select_option(index=s)
        for i in range(z.count()) if s==0 else (2,3): z.nth(i).tap(); e.wait_for_timeout(150); print('--es',s,i); print(e.locator('#paper').input_value())
    k.shot(e); e.close()
    for name,x in (('cut short',l[:-9]),('nothing','/outofoffice/you/')): q=k.new(x,wait=700); print(name,page(q)[:200]); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
