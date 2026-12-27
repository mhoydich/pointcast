import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:g.locator('footer').inner_text()[:90]
def order(m):
    n=m*2-2; N=n*m; last=n+2; rank=lambda i:math.sin(i*54)+(0 if i%n==0 or i<n or i%n==n-1 or i>=N-n else 3); return n,sorted([i for i in range(N) if i!=last],key=rank)
def solve(g,m,upto=None):
    n,o=order(m); g.locator('canvas').first.focus()
    for i in o[:upto]:
        g.keyboard.press('Enter'); [g.keyboard.press('ArrowRight') for _ in range(i%n)]; [g.keyboard.press('ArrowDown') for _ in range(i//n)]; g.keyboard.press('Enter'); g.wait_for_timeout(20)
def at(g,x,y):
    b=g.locator('body > canvas').bounding_box(); s=min(b['width']/360,b['height']/442); return (b['x']+b['width']/2+(x-160)*s,b['y']+b['height']/2+(y-124)*s)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/jigsaw/',film=True,wait=900); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); g.touchscreen.tap(*at(g,160,100)); g.wait_for_timeout(1100); k.shot(g); print('open:',st(g))
    n,o=order(3); i=o[0]; W,H=320/n,216/3; k.drag(g,[at(g,38,285-j*8) for j in range(4)]+[at(g,38+(i%n*W+W/2-38)*j/12,253+(i//n*H+H/2+39-253)*j/12) for j in range(1,13)],step=20); g.wait_for_timeout(300); k.shot(g); print('one by thumb:',st(g),g.evaluate("Object.values(localStorage).join().slice(0,120)")); n,o=order(3)
    g.locator('body > canvas').focus()
    for i in o[1:]: g.keyboard.press('Enter'); [g.keyboard.press('ArrowRight') for _ in range(i%n)]; [g.keyboard.press('ArrowDown') for _ in range(i//n)]; g.keyboard.press('Enter'); g.wait_for_timeout(20)
    g.wait_for_timeout(500); k.shot(g); print('eleven:',st(g)); g.touchscreen.tap(*at(g,278,-50)); g.wait_for_timeout(1500); k.shot(g); print('cup:',st(g)); g.touchscreen.tap(*at(g,160,110)); g.wait_for_timeout(2600); k.shot(g); print('done:',st(g))
    g.locator('#make').tap(); g.wait_for_timeout(400); s=g.locator('dialog select'); print([x.inner_text() for x in s.nth(0).locator('option').all()]); s.nth(0).select_option('night train'); s.nth(1).select_option('proper · 24'); f=g.locator('dialog input'); f.nth(0).fill('we missed two trains and i didn’t mind.'); f.nth(1).fill('same time next year'); g.wait_for_timeout(200); k.shot(g)
    if film: k.film(g,'#film',f'/home/claude/work/jigsaw/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l+'.',wait=900); k.shot(q); q.touchscreen.tap(*at(q,160,100)); q.wait_for_timeout(1000); solve(q,4,9); q.wait_for_timeout(200); k.shot(q); print('24, nine in:',st(q)); q.reload(); q.wait_for_timeout(900); k.shot(q); print('reloaded:',st(q)); n,o=order(4); q.locator('body > canvas').focus()
    for i in o[9:]: q.keyboard.press('Enter'); [q.keyboard.press('ArrowRight') for _ in range(i%n)]; [q.keyboard.press('ArrowDown') for _ in range(i//n)]; q.keyboard.press('Enter'); q.wait_for_timeout(15)
    print('all but one:',st(q)); q.keyboard.press('Enter'); q.wait_for_timeout(1500); q.keyboard.press('Enter'); q.wait_for_timeout(2600); k.shot(q); print('done:',st(q)); q.locator('#read').tap(); q.wait_for_timeout(300); k.shot(q); q.close()
    q=k.new('/jigsaw/',wait=300); u=q.evaluate("()=>location.origin+'/jigsaw/you/#'+GIFT.write([6,2,'اشتقت لك في كل الأيام الباردة','لا تنس القفازات'])"); q.close(); q=k.new(u,wait=800); q.touchscreen.tap(*at(q,160,100)); q.wait_for_timeout(1000); solve(q,5); q.wait_for_timeout(200); k.shot(q); print('forty:',st(q)); q.keyboard.press('Enter'); q.wait_for_timeout(1500); q.keyboard.press('Enter'); q.wait_for_timeout(2600); k.shot(q); print(st(q)); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/jigsaw/you/')): q=k.new(u,wait=700); print(name,st(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/jigsaw/try-{eng}-{w}.jpg',600,9); k.b.close()
