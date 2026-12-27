import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
import datetime
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/samemoon/'
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),T(g,'#story'),T(g,'#date'),T(g,'#share'),T(g,'#tip'),T(g,'#line'),T(g,'#status')) if x)
btn=lambda g:[x.inner_text().replace('\n',' ') for x in g.locator('button:visible').all()]
with sync_playwright() as p:
    k=Kit(p,eng,w,h)
    def other(l): a=k.new(l); a.evaluate('localStorage.clear();sessionStorage.clear()'); a.goto('about:blank'); a.goto(l); a.wait_for_timeout(1300); return a
    def at(path,when,tz=None): g=k.new('/hi/'); g.clock.install(time=when); g.goto(path if path.startswith('http') else B+path); g.wait_for_timeout(1300); return g
    g=k.new('/samemoon/',film=film); g.wait_for_timeout(1200); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',page(g),btn(g))
    s=g.locator('select:visible'); print('places',s.count() and s.first.locator('option').all_inner_texts())
    if s.count(): s.first.select_option(index=5); g.wait_for_timeout(700); print('  there:',page(g)); k.shot(g)
    g.locator('#turn').tap(); g.wait_for_timeout(600); g.locator('#keeper').tap(); g.wait_for_timeout(500); print('heron:',page(g)); g.locator('#more').tap(); g.wait_for_timeout(300); print('  ',T(g,'#line')); g.locator('#eclipse').tap(); g.wait_for_timeout(300); print('  ',T(g,'#line')); k.shot(g)
    b=[x for x in g.locator('nav button:visible').all()]; print('nav',[x.inner_text() for x in b]); b[0].tap(); g.wait_for_timeout(700); k.shot(g); print('maker:',g.locator('#choices button').all_inner_texts()); g.locator('#choices button').nth(1).tap(); g.locator('#own').fill('the laundry and one gull'); g.locator('#from').fill('jo'); g.wait_for_timeout(200); k.shot(g); print('maker has',btn(g)); g.locator('#join').is_visible() and g.locator('#join').tap(); g.wait_for_timeout(1000); print('joined:',T(g,'#error'),page(g),btn(g)); k.shot(g)
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(600); l=k.copied(g); print('sent:',T(g,'#status'),len(l),l[:56]); g.close()
    a=other(l); k.shot(a); print('sam sees:',page(a),btn(a)); print('  nav',[x.inner_text() for x in a.locator('nav button:visible').all()]); a.locator('nav button:visible').last.tap(); a.wait_for_timeout(600); a.locator('#choices button').nth(4).is_visible() or (a.locator('nav button:visible').first.tap(), a.wait_for_timeout(600)); k.shot(a); a.locator('#choices button').nth(4).tap(); a.locator('#from').fill('sam'); print('  their maker has',btn(a)); a.locator('#join').is_visible() and a.locator('#join').tap(); a.wait_for_timeout(1000); print('  joined:',page(a),btn(a)); k.shot(a); a.locator('#send').tap(); a.wait_for_timeout(500); r=k.copied(a); a.close()
    c=other(r); print('jo sees:',page(c),btn(c)); k.shot(c); c.close()
    old=at(l,datetime.datetime.now()+datetime.timedelta(days=3)); print('three days on:',page(old),btn(old)); k.shot(old); old.close()
    for name,when in (('new moon jan 7',datetime.datetime(2027,1,7,21)),('full jan 22',datetime.datetime(2027,1,22,21)),('nye 23:58',datetime.datetime(2026,12,31,23,58)),('noon',datetime.datetime(2026,12,28,12))): m=at('/samemoon/',when); print(name,':',page(m),btn(m)); k.shot(m); m.close()
    e=k.new('/es/samemoon/'); e.wait_for_timeout(900); print('es:',page(e),btn(e)); k.shot(e); e.close()
    for name,x in (('cut short',l[:-9]),('nothing','/samemoon/you/')): q=k.new(x,wait=800); print(name,page(q)[:200]); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
