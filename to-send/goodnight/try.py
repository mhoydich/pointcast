import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#say').inner_text(),[b.inner_text() for b in g.locator('footer button').all() if b.is_visible() and b.is_enabled()])
def tap(k,g,x,y):
    if k.eng=='chrome': k.touch(g,'Start',x,y); g.wait_for_timeout(60); k.touch(g,'End')
    else: g.mouse.move(x,y); g.mouse.down(); g.wait_for_timeout(60); g.mouse.up()
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/goodnight/',film=True,wait=1200); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); s=min(w/360,h/500); H=h/s; step=max(63,min(99,H*.61/3-55)); X=lambda x:w/2+x*s; Y=lambda y:h*.39+y*s
    tap(k,g,X(-86),Y(80)); g.wait_for_timeout(500); k.shot(g); g.wait_for_timeout(700)
    for r in (0,1,2): k.drag(g,[(X(-150+25*t),Y(80+r*step)) for t in range(13)],step=14); g.wait_for_timeout(500); r==1 and k.shot(g)
    g.wait_for_timeout(2500); k.shot(g); g.wait_for_timeout(3500); k.shot(g); print('all out:',st(g))
    g.locator('#make').tap(); g.wait_for_timeout(300); k.shot(g); f=g.locator('form'); f.locator('input').nth(0).fill('juniper'); g.locator('#pick').tap(); print('another thought:',f.locator('input').nth(1).input_value()); f.locator('input').nth(1).fill('nothing else to do today'); f.locator('select').select_option('rain'); g.wait_for_timeout(200)
    if film: k.film(g,'#film',f'/home/claude/work/goodnight/v-{eng}.mp4','#status')
    g.locator('form div button').first.tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l+'.',wait=1000); k.shot(q); print('they open it:',st(q))
    for r in (2,1,0): k.drag(q,[(X(150-25*t),Y(80+r*step)) for t in range(13)],step=14); q.wait_for_timeout(300)
    q.wait_for_timeout(6500); k.shot(q); print('all out:',st(q)); q.locator('#go').tap(); q.wait_for_timeout(300); print('again:',st(q)); q.close()
    q=k.new('/goodnight/',wait=500); m=q.evaluate("()=>location.origin+'/goodnight/you/#'+GIFT.write(['أمل','تصبحين على خير',1])"); q.close(); q=k.new(m,wait=700)
    for r in (0,1,2): k.drag(q,[(X(-150+25*t),Y(80+r*step)) for t in range(13)],step=14); q.wait_for_timeout(200)
    q.wait_for_timeout(6000); k.shot(q); print('arabic:',st(q)); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/goodnight/you/')): q=k.new(u,wait=700); print(name,st(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/goodnight/try-{eng}-{w}.jpg',560,10); k.b.close()
