import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
import datetime as dt
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/decorations/'
T=lambda g,s:g.locator(s).inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).is_visible() else ''
say=lambda g:T(g,'h1')+' / '+T(g,'#say'); nav=lambda g:[b.inner_text() for b in g.locator('nav button:visible, #make:visible, #keep button:visible, #kept:visible').all()]; info=lambda g:T(g,'#bad')+T(g,'#status'); act=lambda g,t:g.locator('nav button',has_text=t).first
at=lambda s:dt.datetime.fromisoformat(s)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/decorations/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',say(g),nav(g)); act(g,'open a sample').tap()
    for t in (1200,1900,2400,1500,1500): g.wait_for_timeout(t); k.shot(g)
    print(say(g),nav(g)); g.wait_for_timeout(2200); k.shot(g); print('note:',T(g,'article')[:400]); g.locator('fieldset input').nth(1).tap(); g.wait_for_timeout(200); print('ticks:',T(g,'#ticks')); g.close()
    g=k.new('/decorations/',film=film); act(g,'pack a box').tap(); g.wait_for_timeout(300); k.shot(g); print('to:',g.locator('#to').input_value(),'| opens',g.locator('#date').input_value()); g.locator('form .gold').tap(); print('empty:',T(g,'#error')); g.locator('#by').fill('sam'); g.locator('#note').fill('the star is in the hall cupboard, behind the good towels. you put it there so you’d remember. hello from last year. the tree was a good one.')
    for i,x in enumerate(('measure the tree BEFORE.','NO new lights. there are eleven strings.','the little bird goes near the top')):
        i and g.locator('#add').tap(); g.locator('#list input').nth(i).fill(x)
    for x in ('halloween','three kings','christmas'): g.locator('#label').select_option(label=x); print(x,'→',g.locator('#date').input_value())
    g.locator('#label').scroll_into_view_if_needed(); k.shot(g); g.locator('form .gold').tap(); g.wait_for_timeout(1100); k.shot(g); print(say(g),nav(g)); g.wait_for_timeout(1500); print(say(g),nav(g)); k.shot(g)
    b=g.locator('canvas').bounding_box(); X=lambda u:b['x']+b['width']*(53+294*u)/400; Y=b['y']+b['height']*139/450; g.mouse.move(X(.02),Y); g.mouse.down()
    for i in range(12): g.mouse.move(X(.02+i*.04),Y+(i%3)); g.wait_for_timeout(45)
    k.shot(g); g.mouse.up(); g.wait_for_timeout(250); print('half way:',say(g),nav(g)); g.mouse.move(X(.46),Y); g.mouse.down()
    for i in range(16): g.mouse.move(X(.46+i*.04),Y-(i%2)); g.wait_for_timeout(40)
    g.mouse.up(); g.wait_for_timeout(900); print(say(g),nav(g)); k.shot(g); g.wait_for_timeout(1700); k.shot(g); g.wait_for_timeout(2700); print(say(g),nav(g),'|',T(g,'#self')); k.shot(g)
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print('sent:',info(g),len(l),nav(g)); 
    if eng=='chrome':
        with g.expect_download() as d: g.locator('#calendar').tap()
        x=open(d.value.path(),encoding='utf-8').read(); print('calendar:',x[:900].replace('\r\n','\n'))
    k.shot(g); g.locator('#kept').tap(); g.wait_for_timeout(300); print('kept:',nav(g)); k.shot(g)
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#status')
    g.close()
    y=dt.date.today().year+(1 if dt.date.today().month==12 else 0)
    for day in (f'{y}-02-14',f'{y}-07-04',f'{y}-08-20',f'{y}-10-31',f'{y}-11-29'):
        q=k.new('/decorations/',wait=100); q.clock.set_fixed_time(at(day+'T15:00:00-08:00')); q.goto(l); q.wait_for_timeout(900); print(day,say(q),nav(q)); k.shot(q); q.close()
    q=k.new('/decorations/',wait=100); q.clock.install(time=at(f'{y}-12-01T09:01:00-08:00')); q.goto(l); q.wait_for_timeout(900); print('the day:',say(q),nav(q)); k.shot(q); act(q,'open the box').tap(); q.wait_for_timeout(700); act(q,'skip').count() and act(q,'skip').tap(); q.wait_for_timeout(500); print('note:',T(q,'article')[:500]); k.shot(q); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/decorations/you/')): q=k.new(x,wait=600); print(name,q.locator('#bad').inner_text(),'|',say(q),nav(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
