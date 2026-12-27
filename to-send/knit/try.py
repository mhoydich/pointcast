import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#go').inner_text() if g.locator('#go').is_visible() else '-',g.locator('#read').text_content())
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/knit/',film=True,wait=1500); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); g.locator('#go').tap(); g.wait_for_timeout(3600); k.shot(g); g.wait_for_timeout(5400); k.shot(g); print('knitted:',st(g))
    x,y=w*.82,h*.66
    if eng=='chrome':
        k.touch(g,'Start',x,y); [ (k.touch(g,'Move',x-i*2,y+i*6),g.wait_for_timeout(16)) for i in range(1,22) ]; g.wait_for_timeout(200); k.shot(g); k.touch(g,'End')
    else: k.drag(g,[(x-i*2,y+i*6) for i in range(20)])
    g.wait_for_timeout(5200); print('let go:',st(g)); g.locator('canvas').first.tap(position={'x':w/2,'y':h*.4}); g.wait_for_timeout(300); print('bigger',g.evaluate("()=>!!document.querySelector('#bigger[open]')")); (g.wait_for_timeout(450),g.locator('#bigger button').tap()) if g.evaluate("()=>!!document.querySelector('#bigger[open]')") else None
    g.locator('#make').tap(); g.wait_for_timeout(300); f=g.locator('form input[dir]'); f.nth(0).fill('good luck'); f.nth(1).fill('on the big test'); f.nth(2).fill('أمل'); g.wait_for_timeout(600); print('picture',g.evaluate("()=>document.getElementById('pic').value")); g.locator('#wool').select_option(index=2); g.wait_for_timeout(600); k.shot(g)
    if film: k.film(g,'#film',f'/home/claude/work/knit/v-{eng}.mp4','#status')
    g.locator('form button:not([id])').tap(); g.wait_for_timeout(400); l=k.copied(g); print('status',g.locator('#status').inner_text(),len(l)); g.close()
    for name,u in (('as sent',l+'.'),('cut short',l[:-9])):
        q=k.new(u,wait=1300); print(name,st(q))
        if name=='as sent': q.locator('#go').tap(); q.wait_for_timeout(9000); k.shot(q); print('   ',st(q))
        q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/knit/try-{eng}-{w}.jpg',560,9); k.b.close()
