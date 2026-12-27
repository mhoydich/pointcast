import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/shoe/'
say=lambda g:(g.locator('#say').inner_text()+' ~ '+g.locator('#heard').inner_text()).replace('\n',' / '); nav=lambda g:[b.inner_text() for b in g.locator('nav button:visible').all()]; info=lambda g:g.locator('#status').inner_text(); btn=lambda g,t:g.locator('nav button',has_text=t).first
def until(g,word,n=500):
    for _ in range(n):
        if any(word in x for x in nav(g)): return True
        g.wait_for_timeout(100)
    print('never saw',word,'|',say(g),nav(g))
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/shoe/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',say(g),nav(g))
    b=g.locator('#hall').bounding_box(); at=lambda x,y:(b['x']+x/360*b['width'],b['y']+y/450*b['height'])
    g.mouse.move(*at(69,380)); g.mouse.down()
    for i in range(16): g.mouse.move(*at(69+i*7.2,380-i*5)); g.wait_for_timeout(25)
    g.mouse.up(); g.wait_for_timeout(900); k.shot(g); print('shoe dragged:',nav(g))
    for t in ('move shoe','spread hay','pour water'):
        if any(t in x for x in nav(g)): btn(g,t).tap(); g.wait_for_timeout(1500)
    k.shot(g); print('ready:',say(g),nav(g)); btn(g,'lamp').tap(); g.wait_for_timeout(2500); k.shot(g); print('dark:',say(g),nav(g)); heard=[]
    for i in range(5):
        g.wait_for_timeout(1500); heard.append(g.locator('#heard').inner_text()); btn(g,'peek').tap(); g.wait_for_timeout(700); k.shot(g); print('peek',i+1,g.locator('#hall').get_attribute('aria-label')); btn(g,'eyes').tap()
    until(g,'tip'); g.wait_for_timeout(500); k.shot(g); print('heard',heard); print('morning:',say(g)); btn(g,'tip').tap(); until(g,'again'); g.wait_for_timeout(600); k.shot(g); print('done:',say(g),nav(g)); btn(g,'read it').tap(); g.wait_for_timeout(700); print('big:',repr(g.locator('#bigger p').inner_text())); g.locator('#bigger button').tap(); g.wait_for_timeout(200)
    btn(g,'make one').tap(); g.wait_for_timeout(400); k.shot(g); print('back:',g.locator('dialog h1').inner_text(),repr(g.locator('#line').input_value()),repr(g.locator('#to').input_value()),repr(g.locator('#from').input_value())); g.close()
    g=k.new('/shoe/',film=True); g.locator('#make').tap(); g.wait_for_timeout(400); g.locator('#send').tap(); g.wait_for_timeout(200); print('empty:',info(g)); g.locator('#borrow').tap(); g.wait_for_timeout(100); print('borrowed:',g.locator('#line').input_value()); g.locator('#shoe').select_option(index=5); g.locator('#thing').select_option(index=2); g.locator('#line').fill('for the pocket of the blue coat. it already knows the way.'); g.locator('#to').fill('Mariam'); g.locator('#from').fill('أمل'); g.wait_for_timeout(200); k.shot(g)
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close(); q=k.new(l); k.shot(q); print('theirs:',say(q),nav(q))
    for t in ('move shoe','spread hay','pour water'): btn(q,t).tap(); q.wait_for_timeout(1500)
    btn(q,'lamp').tap(); print('never peeks'); until(q,'tip'); btn(q,'tip').tap(); until(q,'again'); q.wait_for_timeout(500); k.shot(q); print(say(q),nav(q)); q.close()
    for a in ([1,1,'김치 냉장고 열쇠야. 언제든 와.','지우','민'],[4,5,'W'*60,'W'*20,'W'*20]):
        q=k.new('/shoe/',wait=200); u=q.evaluate("v=>location.origin+'/shoe/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u); print(len(u),q.locator('#bad').inner_text(),say(q)[:60]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/shoe/you/')): q=k.new(x,wait=600); print(name,q.locator('#bad').inner_text(),'|',nav(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
