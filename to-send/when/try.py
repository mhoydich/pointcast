import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
import datetime as dt
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/when/'
T=lambda g,s:g.locator(s).inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).is_visible() else ''
say=lambda g:' | '.join(x for x in (T(g,'#voice'),T(g,'#title'),T(g,'#time'),T(g,'#slip'),T(g,'#invite'),T(g,'#key'),T(g,'#hint'),T(g,'#help'),T(g,'#bad')) if x); nav=lambda g:[b.inner_text() for b in g.locator('#look:visible, #bottom button:visible, #bottom a:visible, #share button:visible, #new:visible, #slip a:visible, #slip button:visible').all()]; info=lambda g:g.locator('#status').inner_text()
days=lambda g:[b.inner_text().replace('\n',' ') for b in g.locator('#dates button').all()]
def ctx(k,loc='en-US',tz='America/Los_Angeles',when=None):
    c=k.b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,has_touch=True,is_mobile=True,locale=loc,timezone_id=tz); c.add_init_script("if(navigator.clipboard)navigator.clipboard.writeText=t=>{window.__copied=t;return Promise.resolve()}")
    if when: c.clock.install(time=dt.datetime.fromisoformat(when))
    return c
def reply(k,g,name,no=(),love=(),shot=False,host=False):
    if host: g.locator('#pencil').tap(); g.wait_for_timeout(200)
    for i in no: g.locator('#dates button').nth(i).tap(); g.wait_for_timeout(60)
    if not no and not host: g.locator('#pencil').tap(); g.wait_for_timeout(200)
    if love:
        g.locator('#circle').tap()
        for i in love: g.locator('#dates button').nth(i).tap()
    g.wait_for_timeout(150); shot and k.shot(g); g.locator('#name').fill(name); g.locator('#pencil').tap(); g.wait_for_timeout(300); r=say(g); g.locator('#send').tap(); g.wait_for_timeout(250); return k.copied(g),r
with sync_playwright() as p:
    k=Kit(p,eng,w,h); old=k.c; k.c=ctx(k); host=k.c; g=k.new('/when/',film=film); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',say(g),nav(g)); print(days(g)); g.locator('#dates button').nth(5).tap(); g.wait_for_timeout(250); k.shot(g); print('a day:',T(g,'#detail')); g.locator('#close').tap(); g.locator('#new').tap(); g.wait_for_timeout(300); k.shot(g); print('maker:',T(g,'#maker')[:400]); g.locator('#open').tap(); g.wait_for_timeout(150); print('empty:',T(g,'#chosen')); g.locator('#what').fill('pickleball'); g.locator('#range').select_option(index=3); g.wait_for_timeout(200); k.shot(g); [b.tap() for b in g.locator('#grid button:not([disabled])').all()[1:6]]; g.wait_for_timeout(100); print('picked:',T(g,'#chosen')); g.locator('#open').tap(); g.wait_for_timeout(1200); k.shot(g); print('opened:',say(g),nav(g)); print(days(g))
    l0,r=reply(k,g,'juniper',(1,),(3,),host=True); print('host in:',info(g),len(l0),'|',r,nav(g))
    k.c=ctx(k); a=k.new(l0); k.shot(a); print('sam sees:',say(a),nav(a)); a.locator('#look').count() and a.locator('#look').is_visible() and (a.locator('#look').tap(),a.wait_for_timeout(150),print('looking:',say(a),nav(a))); a.reload(); a.wait_for_timeout(500); la,r=reply(k,a,'sam',(0,1,4),(3,),True); k.shot(a); print('sam:',r); a.close(); k.c=ctx(k,'ko-KR','Asia/Seoul'); b=k.new(l0); k.shot(b); print('지우 in seoul:',say(b),days(b)); lb,r=reply(k,b,'지우',(2,)); print('    ',r); b.close(); k.c=ctx(k); b=k.new(l0); b.locator('#dates button').nth(0).tap(); b.locator('#name').fill('Juniper '); b.locator('#pencil').tap(); b.wait_for_timeout(200); print('a second juniper:',say(b)); b.close(); k.c=host
    g.goto('about:blank'); g.goto(la); g.wait_for_timeout(700); g.goto('about:blank'); g.goto(lb); g.wait_for_timeout(900); k.shot(g); print('both:',say(g),nav(g)); print(days(g))
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#status')
    lm=g.url; g.locator('#dates button').nth(3).tap(); g.wait_for_timeout(250); k.shot(g); print('the day:',T(g,'#detail')); g.locator('#pin').tap(); g.wait_for_timeout(1500); k.shot(g); print('pinned:',say(g),nav(g)); print('ics:',g.evaluate("fetch(document.querySelector('#ics').href).then(r=>r.text())").replace('\r\n',' / ')[:700])
    if film: k.film(g,'#film',O+f'v-{eng}-day.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(250); lp=k.copied(g); g.close()
    k.c=ctx(k); q=k.new(lm); q.locator('#look').is_visible() and q.locator('#look').tap(); q.wait_for_timeout(100); q.locator('#dates button').nth(3).tap(); q.wait_for_timeout(200); q.locator('#detail details summary').count() and q.locator('#detail details summary').tap(); q.wait_for_timeout(200); k.shot(q); print('somebody else on a day:',T(q,'#detail')); q.close()
    k.c=ctx(k,'es-MX','Europe/London'); q=k.new(lp); k.shot(q); print('the link in the chat, from london:',say(q),nav(q)); q.close()
    if eng=='chrome': k.c=ctx(k,when='2027-01-20T10:00:00-08:00'); q=k.new(l0); print('three weeks later:',say(q),nav(q)); k.shot(q); q.close(); q=k.new(lp); print('the page, three weeks later:',say(q),nav(q)); q.close()
    k.c=ctx(k)
    for name,x in (('cut short',l0[:-9]),('nothing','/when/you/')): q=k.new(x,wait=600); print(name,q.locator('#bad').inner_text(),'|',say(q)[:120],nav(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
