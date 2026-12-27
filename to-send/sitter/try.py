import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
import datetime as dt
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/sitter/'
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),T(g,'#heading'),T(g,'#for'),T(g,'#date'),T(g,'#guide'),T(g,'#warning'),T(g,'#list')[:700],T(g,'#verdict'),T(g,'#said')) if x)
day=lambda n:(dt.date.today()+dt.timedelta(days=n)).isoformat(); at=lambda n,t='09:30':dt.datetime.fromisoformat(day(n)+f'T{t}:00-08:00')
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/sitter/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth')); print(page(g)); g.evaluate('scrollTo(0,420)'); g.wait_for_timeout(200); k.shot(g); g.locator('#list button').first.tap(); g.wait_for_timeout(400); print('tick:',T(g,'#said')); g.locator('#report').tap(); g.wait_for_timeout(500); k.shot(g); print('report:',page(g)); g.close()
    g=k.new('/sitter/',film=film); g.locator('#make').tap(); g.wait_for_timeout(300); k.shot(g); g.locator('#who').fill('jo'); g.locator('#pet').fill('mabel'); g.locator('#first').fill(day(0)); g.locator('#last').fill(day(6)); J=g.locator('#jobs > div'); print('rows',J.count(),[o.inner_text() for o in J.first.locator('select option').all()])
    want=[('07:00',0,'one scoop. not two.'),('08:00','tablets','half a tablet, in the chicken.'),('18:00',1,'half a tin.'),(None,'water','the blue bowl.')]
    while J.count()<len(want): g.locator('#add').tap()
    for i,(t,kind,line) in enumerate(want):
        r=J.nth(i); s=r.locator('select').first
        if isinstance(kind,int): s.select_option(index=kind)
        else:
            o=[x.inner_text() for x in s.locator('option').all()]; j=[x for x in range(len(o)) if kind[:5] in o[x] or (kind=='water' and 'agua' in o[x]) or (kind=='tablets' and ('pastill' in o[x] or 'medic' in o[x]))]; s.select_option(index=j[0] if j else 2)
        t and r.locator('input[type=time]').fill(t); r.locator('input:not([type=time])').first.fill(line)
    g.locator('#places').fill('food’s under the sink.\ntowels in the top drawer.'); g.evaluate("document.querySelector('dialog').scrollTop=520"); g.wait_for_timeout(200); k.shot(g); g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print('sent:',T(g,'#status'),len(l))
    if film: k.film(g,'#reel',O+f'v-{eng}.mp4','#status')
    g.close()
    q=k.new('/sitter/',wait=100); q.clock.install(time=at(0,'07:12')); q.goto(l); q.wait_for_timeout(900); k.shot(q); print('day 1:',page(q)); q.locator('#list button').nth(0).tap(); q.wait_for_timeout(300); q.locator('#list button').nth(1).tap(); q.wait_for_timeout(300); print('done:',T(q,'#said'),'|',T(q,'#list')[:300]); q.evaluate('scrollTo(0,380)'); k.shot(q); q.locator('#report').tap(); q.wait_for_timeout(400); r=k.copied(q); print('home:',T(q,'#answer'),len(r)); q.close()
    q=k.new(r); k.shot(q); print('at home:',page(q)[:900]); q.evaluate('scrollTo(0,500)'); q.wait_for_timeout(200); k.shot(q); q.close()
    for n in (3,6):
        q=k.new('/sitter/',wait=100); q.clock.install(time=at(n,'18:20')); q.goto(l); q.wait_for_timeout(900); k.shot(q); print('day',n+1,page(q)[:500]); q.locator('#list button').nth(2).tap(); q.wait_for_timeout(300); q.locator('#report').tap(); q.wait_for_timeout(400); r=k.copied(q); q.close(); z=k.new(r); k.shot(z); print('  home:',page(z)[-420:]); z.evaluate('scrollTo(0,600)'); z.wait_for_timeout(200); k.shot(z); z.close()
    for name,x in (('cut short',l[:-9]),('nothing','/sitter/you/')): q=k.new(x,wait=600); print(name,page(q)[:200]); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
