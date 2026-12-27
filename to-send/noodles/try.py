import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#say').inner_text(),g.locator('#stir').inner_text())
def tap(k,g,x,y):
    if k.eng=='chrome': k.touch(g,'Start',x,y); g.wait_for_timeout(60); k.touch(g,'End')
    else: g.mouse.move(x,y); g.mouse.down(); g.wait_for_timeout(60); g.mouse.up()
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/noodles/',film=True,wait=1200); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); g.locator('#stir').tap(); g.wait_for_timeout(700); k.shot(g); g.wait_for_timeout(3600); k.shot(g); print('stirred:',st(g))
    z=min(w/395,h/532); cx,cy=w/2,h/2; tap(k,g,cx-39*z,cy-39*z); g.wait_for_timeout(300); k.shot(g); print('one letter eaten')
    k.drag(g,[(cx+90*z*math.cos(t/6),cy+90*z*math.sin(t/6)) for t in range(0,60)],step=14); g.wait_for_timeout(200); k.shot(g); g.wait_for_timeout(4000); print('stirred by hand:',st(g))
    g.locator('#make').tap(); g.wait_for_timeout(300); k.shot(g); f=g.locator('form'); g.locator('#pick').tap(); print('surprise:',f.locator('textarea').input_value()); f.locator('textarea').fill('the good blanket is yours all week'); f.locator('input').first.fill('sam'); f.locator('select').select_option(index=2); g.wait_for_timeout(200)
    if film: k.film(g,'#film',f'/home/claude/work/noodles/v-{eng}.mp4','#status')
    g.locator('form button:not([type])').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l),l[-60:]); g.close()
    q=k.new(l+'.',wait=900); k.shot(q); print('before:',st(q)); r=min(w/395,h/532)*60; k.drag(q,[(cx+r*math.cos(t/6),cy+r*math.sin(t/6)) for t in range(0,40)],step=14); q.wait_for_timeout(4200); k.shot(q); print('they stirred:',st(q)); q.locator('#say').tap(); q.wait_for_timeout(400); k.shot(q); q.close()
    n=g=k.new('/noodles/',wait=400); m=n.evaluate("()=>location.origin+'/noodles/you/#'+GIFT.write(['سلامتك يا أمل. البيت كله بانتظارك','jo',3])"); n.close(); q=k.new(m,wait=700); q.locator('#stir').tap(); q.wait_for_timeout(4200); k.shot(q); print('arabic:',st(q)); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/noodles/you/')): q=k.new(u,wait=700); print(name,st(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/noodles/try-{eng}-{w}.jpg',560,10); k.b.close()
