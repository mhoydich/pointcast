import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#say').inner_text()[:60],g.locator('#status').inner_text()[:60],[b.inner_text() for b in g.locator('body > button, #out button, #tools button').all() if b.is_visible()])
def at(g,x,y):
    b=g.locator('body > canvas').bounding_box(); s=b['width']/400; return (b['x']+(x+20)*s,b['y']+(y+17)*s)
def go(g,ms=800): g.locator('#go').tap(); g.wait_for_timeout(ms)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/napkin/',film=True,wait=800); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); print('list:',[x.inner_text() for x in g.locator('ol li').all()] or g.locator('ol').text_content()[:200])
    go(g); k.shot(g); print('ride:',st(g)); R=[(40,302),(94,267),(90,189),(175,181),(219,123),(297,122),(307,49)]
    P=[at(g,*R[0])]
    for a,b in zip(R,R[1:]): P+=[at(g,a[0]+(b[0]-a[0])*i/6,a[1]+(b[1]-a[1])*i/6) for i in range(1,7)]
    k.drag(g,P[:20],step=18); g.wait_for_timeout(200); k.shot(g); print('halfway:',st(g)); k.drag(g,P[18:]+[P[-1]],step=18); g.wait_for_timeout(500); k.shot(g); print('there:',st(g),repr(g.locator('#say').text_content()))
    g.locator('#edit').tap(); g.wait_for_timeout(400); k.shot(g); print('edit:',st(g)); g.locator('[aria-label="start with"]').select_option('blank napkin'); g.wait_for_timeout(200); T=g.locator('[aria-label="pen or landmark"]'); print([o.inner_text() for o in T.locator('option').all()])
    def pen(name,pts): T.select_option(name); k.drag(g,[at(g,*q) for q in pts],step=10); g.wait_for_timeout(120)
    def put(name,x,y,label=''):
        T.select_option(name); g.wait_for_timeout(60)
        if label: g.locator('[aria-label="label"]').fill(label)
        g.touchscreen.tap(*at(g,x,y)); g.wait_for_timeout(120)
    pen('road',[(20+i*11,250+20*math.sin(i*.4)) for i in range(30)]); pen('road',[(180+3*math.sin(i),60+i*12) for i in range(26)]); pen('water',[(10+i*12,330) for i in range(28)]); pen('railroad',[(10+i*12,120+i*2) for i in range(28)]); k.shot(g)
    put('taco truck',90,205,'the good one'); put('goat',235,200,'left at the goat'); put('lighthouse',310,290); put('too far',310,190); pen('red route',[(25+i*8,262+14*math.sin(i*.3)) for i in range(20)]+[(182,250-i*12) for i in range(1,15)]); put('house',215,70,'lights on'); g.locator('[aria-label="travel by"]').select_option('bicycle'); g.locator('[aria-label="at the star"]').fill('come round the back. the gate sticks.'); k.shot(g); print('drawn:',st(g)); g.locator('#undo').tap(); g.wait_for_timeout(100); print('undo:',st(g)); go(g); k.shot(g); print('look:',st(g))
    if film: k.film(g,'#film',f'/home/claude/work/napkin/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l+'.',wait=800); k.shot(q); print('they open it:',st(q)); go(q); k.shot(q); go(q); k.shot(q); print('open:',st(q)); go(q,500)
    for _ in range(8):
        if 'again' in st(q)[2]: break
        go(q,250); print('  ',st(q)[0])
    k.shot(q); print('end:',st(q),repr(q.locator('#say').text_content())); q.close()
    q=k.new('/napkin/',wait=500); q.locator('#edit').tap(); 
    for s in ('the good tacos','my house'): q.locator('[aria-label="start with"]').select_option(s); q.wait_for_timeout(200); q.locator('#go').tap(); q.wait_for_timeout(300); k.shot(q); print(s,st(q)[2]); q.locator('#edit').tap(); q.wait_for_timeout(150)
    q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/napkin/you/')): q=k.new(u,wait=700); print(name,st(q)[1]); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/napkin/try-{eng}-{w}.jpg',600,9); k.b.close()
