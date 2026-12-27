import sys,datetime; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#time').inner_text(),g.locator('#go').inner_text(),g.locator('#write').inner_text())
def seal(k,g,hold=60):
    r=g.locator('canvas').bounding_box(); x,y=r['x']+r['width']/2,r['y']+r['height']/2+13*min(r['width']/360,r['height']/260)
    if k.eng=='chrome': k.touch(g,'Start',x,y); g.wait_for_timeout(hold); k.touch(g,'End')
    else: g.mouse.move(x,y); g.mouse.down(); g.wait_for_timeout(hold); g.mouse.up()
def write(k,g,when,extra=None,film=False):
    g.locator('#write').tap(); f=g.locator('form'); f.locator('input').nth(0).fill('juniper'); f.locator('textarea').fill('happy new year. thank you for the lake, and the soup, and the long way home.'); f.locator('input').nth(1).fill('sam'); f.locator('select').nth(0).select_option(index=when)
    if extra: (f.locator('input[type=datetime-local]') if when==1 else f.locator('input[aria-label=when]')).fill(extra)
    f.locator('select').nth(1).select_option(index=1); f.locator('select').nth(2).select_option(index=4); g.wait_for_timeout(150)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/notyet/',film=True,wait=700); k.shot(g); g.wait_for_timeout(2300); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); seal(k,g); g.wait_for_timeout(900); k.shot(g); g.wait_for_timeout(2300); k.shot(g); print('open:',st(g))
    write(k,g,0); k.shot(g); g.locator('form button:last-child').last.tap(); g.wait_for_timeout(1600); print('sealing:',st(g)); seal(k,g); g.wait_for_timeout(500); k.shot(g); print('sealed:',st(g),'film',g.locator('#film').is_visible())
    if film: k.film(g,'#film',f'/home/claude/work/notyet/v-{eng}.mp4','#status')
    g.locator('#go').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l+'.',wait=3200); k.shot(q); print('before:',st(q)); seal(k,q); q.wait_for_timeout(900); print('   pressed the seal:',st(q),'| words in the page',[x for x in ('soup','long way') if x in q.content()],'| label',q.locator('canvas').get_attribute('aria-label'))
    r=q.locator('canvas').bounding_box()
    if eng=='chrome': k.touch(q,'Start',r['x']+r['width']*.25,r['y']+r['height']*.4); q.wait_for_timeout(1000); k.shot(q); k.touch(q,'End')
    q.close()
    q=k.c.new_page(); q.on('pageerror',lambda e:k.er.append('later '+str(e)[:200])); q.clock.install(time=datetime.datetime(2026,12,31,23,59,50)); q.goto(l); q.wait_for_timeout(3300)
    if eng=='chrome': q.cdp=k.c.new_cdp_session(q)
    print('ten seconds to go:',st(q)); q.wait_for_timeout(9000); k.shot(q); print('midnight:',st(q)); seal(k,q); q.wait_for_timeout(3400); k.shot(q); print('opened:',st(q),q.locator('canvas').get_attribute('aria-label')); q.close()
    g=k.new('/notyet/',wait=600); write(k,g,2,'when you land'); g.locator('form button:last-child').last.tap(); g.wait_for_timeout(1500); seal(k,g); g.wait_for_timeout(400); g.locator('#go').tap(); g.wait_for_timeout(300); m=k.copied(g); g.close()
    q=k.new(m,wait=3200); print('a promise:',st(q)); seal(k,q,300); q.wait_for_timeout(300); print('   short hold:',st(q)); seal(k,q,1500); q.wait_for_timeout(3000); print('   long hold:',st(q)); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/notyet/you/')): q=k.new(u,wait=2600); print(name,st(q),q.locator('#status').inner_text()); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/notyet/try-{eng}-{w}.jpg',560,10); k.b.close()
