import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
import datetime as D
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/rabbit/'
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),T(g,'h1'),T(g,'#say'),T(g,'#letter'),T(g,'#times'),T(g,'#audioNote')) if x); tools=lambda g:[b.inner_text() for b in g.locator('#actions button:visible, #actions a:visible').all()]; info=lambda g:T(g,'#status')
b=lambda g,t:g.locator('button:visible, a:visible',has_text=t).first
def at(g,y,m,d,H,M): g.clock.install(time=D.datetime(y,m,d,H,M))
with sync_playwright() as p:
    k=Kit(p,eng,w,h)
    def day(u,y,m,d,H,M,wait=1500):
        g=k.new('/favicon.svg'); g.clock.install(time=D.datetime(y,m,d,H,M)); g.goto(u if u.startswith('http') else B+u); g.wait_for_timeout(wait); return g
    g=day('/rabbit/',2026,12,27,17,30); k.shot(g); print('dec 27, wide',g.evaluate('document.documentElement.scrollWidth'),'|',page(g),tools(g))
    g.locator('#make').tap(); g.wait_for_timeout(500); k.shot(g); f=g.locator('#desk'); print('maker:',T(g,'#desk')[:260]); f.locator('input').nth(0).fill('mo'); f.locator('input').nth(1).fill('jo'); f.locator('textarea').fill('this is the year of the good umbrella.'); g.wait_for_timeout(200)
    g.locator('#send').tap(); g.wait_for_timeout(700); l=k.copied(g); print('sent:',info(g),len(l)); g.close()
    for name,(y,m,d,H,M) in {'early':(2026,12,31,21,0),'on the day':(2027,1,1,7,5),'late':(2027,1,2,22,0),'next month':(2027,2,1,6,50)}.items():
        a=day(l,y,m,d,H,M); print(name,':',page(a),tools(a)); k.shot(a)
        L,R=a.locator('#left'),a.locator('#right')
        if name in ('on the day','late') and R.is_visible():
            R.tap(); a.wait_for_timeout(1500); k.shot(a); print('   one:',page(a)); L.tap(); a.wait_for_timeout(4200); k.shot(a); print('   two:',page(a),tools(a))
            s=b(a,'say it back')
            if s.count(): s.tap(); a.wait_for_timeout(700); r=k.copied(a); print('   back:',info(a),len(r)); a2=day(r,y,m,d,H,M+3); print('   jo sees:',page(a2),tools(a2)); k.shot(a2); a2.close()
        if name=='early' and b(a,'remind').count(): 
            with a.expect_download(timeout=6000) as dl: b(a,'remind').tap()
            x=open(dl.value.path()).read(); print('   calendar:',[z for z in x.split() if z.startswith(('DTSTART','RRULE'))])
        a.close()
    if film: g=k.new('/rabbit/',film=True); g.locator('#make').tap(); g.wait_for_timeout(400); g.locator('#desk input').nth(0).fill('mo'); k.film(g,'#film',O+f'v-{eng}.mp4','#status'); g.close()
    for name,x in (('cut short',l[:-9]),('nothing','/rabbit/you/')): q=k.new(x,wait=600); print(name,page(q)[:200]); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
