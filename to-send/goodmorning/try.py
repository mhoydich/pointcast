import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#tip').inner_text(),g.locator('canvas').get_attribute('aria-label'),[b.inner_text() for b in g.locator('footer button').all() if b.is_visible()])
def pull(k,g,a=.44,b=.08): k.drag(g,[(w*(a+(b-a)*t/14),h*.5) for t in range(15)],step=16)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/goodmorning/',film=True,wait=1200); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); pull(k,g); g.wait_for_timeout(250); k.shot(g); g.wait_for_timeout(3600); k.shot(g); print('open:',st(g))
    g.locator('#reply').tap(); g.wait_for_timeout(300); k.shot(g); i=g.locator('form input'); g.locator('#next').tap(); print('another line:',i.nth(0).input_value()); i.nth(0).fill('the crossword needs both of us and more toast'); i.nth(1).fill('juniper'); s=g.locator('form select'); s.nth(0).select_option('snow'); s.nth(1).select_option('teapot' if 'teapot' in s.nth(1).inner_text() else 'cake'); s.nth(2).select_option('cat'); s.nth(3).select_option('flower'); print('kept:',i.nth(0).input_value()); g.wait_for_timeout(200)
    if film: k.film(g,'#film',f'/home/claude/work/goodmorning/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.locator('#close').tap(); g.wait_for_timeout(500); k.shot(g)
    g.locator('#make').tap(); g.locator('#pen').tap(); g.wait_for_timeout(300); print('by hand:',st(g)); sx=min(w*2/390,h*2/525)/2; sy=h/640; X=lambda x:w/2+(x-130)*sx; Y=lambda y:(y+129)*sy
    for pts in ([(40,30),(40,110)],[(40,70),(90,70)],[(90,30),(90,110)],[(130,60),(130,110)],[(130,35),(131,36)],[(180,50),(195,70),(210,50),(225,72),(200,105),(178,72),(180,50)]): k.drag(g,[(X(a+(c-a)*t/6),Y(b+(d-b)*t/6)) for (a,b),(c,d) in zip(pts,pts[1:]) for t in range(7)],step=8)
    g.wait_for_timeout(200); k.shot(g); g.locator('#make').tap(); g.wait_for_timeout(200); g.locator('#send').tap(); g.wait_for_timeout(300); m=k.copied(g); print('drawn link',len(m),g.locator('#status').inner_text()); g.close()
    q=k.new(l+'.',wait=900); k.shot(q); print('they open it:',st(q)); pull(k,q,.56,.92); q.wait_for_timeout(3800); k.shot(q); print('read:',st(q)); q.close()
    q=k.new(m,wait=900); pull(k,q); q.wait_for_timeout(3500); k.shot(q); print('drawn:',st(q)); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/goodmorning/you/')): q=k.new(u,wait=700); print(name,st(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/goodmorning/try-{eng}-{w}.jpg',560,10); k.b.close()
