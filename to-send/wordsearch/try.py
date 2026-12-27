import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#say').inner_text(),g.locator('section').get_attribute('aria-label')[41:],[b.inner_text() for b in g.locator('header button,footer button').all() if b.is_visible()])
SOLVE="""()=>{const A=document.querySelector('section'),b=[...A.children],n=Math.sqrt(b.length),t=b.map(x=>x.getAttribute('aria-label').split(',')[0]);window.__n=n;return [n,t]}"""
def find(n,t,word):
    W=[c.upper() for c in word if c.isalnum()]
    for i in range(n*n):
        for dx,dy in ((1,0),(1,1),(0,1),(-1,0),(-1,1),(1,-1),(-1,-1),(0,-1)):
            p=[(i%n+dx*j,i//n+dy*j) for j in range(len(W))]
            if all(0<=x<n and 0<=y<n for x,y in p) and all(t[y*n+x]==W[j] for j,(x,y) in enumerate(p)): return p
def swipe(k,g,p,n):
    r=g.locator('section').bounding_box(); X=lambda q:(r['x']+(q[0]+.5)*r['width']/n,r['y']+(q[1]+.5)*r['height']/n); a,b=X(p[0]),X(p[-1]); k.drag(g,[(a[0]+(b[0]-a[0])*i/8,a[1]+(b[1]-a[1])*i/8) for i in range(9)],step=16); g.wait_for_timeout(450)
def solve(k,g,text,shots=()):
    n,t=g.evaluate(SOLVE); miss=[]
    ws=[x for x in text.split() if len([c for c in x if c.isalnum()])>2]
    for i,x in enumerate(ws):
        p=find(n,t,x)
        if not p: miss.append(x); continue
        swipe(k,g,p,n)
        if i in shots: k.shot(g)
    g.wait_for_timeout(1700); k.shot(g); return n,miss
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/wordsearch/',film=True,wait=1300); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); g.locator('#hint').tap(); g.wait_for_timeout(200); print('hint:',st(g)[0]); k.shot(g); print('solve:',solve(k,g,'you were right about the couch',(1,)),st(g)); g.locator('#hint').tap(); g.wait_for_timeout(300); k.shot(g); g.keyboard.press('Escape'); g.wait_for_timeout(200)
    g.locator('#make').tap(); g.wait_for_timeout(400); k.shot(g); print('line:',g.locator('textarea').input_value()); g.locator('#pick').tap(); print('next:',g.locator('textarea').input_value()); g.locator('textarea').fill('i would take the long way home with you'); g.locator('#extra').fill('happy new year, juniper')
    if film: k.film(g,'#film',f'/home/claude/work/wordsearch/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l+'.',wait=1100); k.shot(q); print('they open it:',st(q)); print(solve(k,q,'i would take the long way home with you',(3,)),st(q)); q.close()
    q=k.new('/wordsearch/',wait=300); T=[['mañana comemos tarta con la abuela','te quiero',True],['كل عام وأنت بخير يا صديقي','أمل',False],['생일 축하해 우리 언니 사랑해','from jo',False],['supercalifragilistic day','',False]]; m=[q.evaluate("v=>location.origin+'/wordsearch/you/#'+GIFT.write(v)",v) for v in T]; q.close()
    for u,v in zip(m,T): q=k.new(u,wait=900); print(v[0][:26],solve(k,q,v[0]),st(q)[0][:60]); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/wordsearch/you/')): q=k.new(u,wait=700); print(name,st(q)[0]); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/wordsearch/try-{eng}-{w}.jpg',620,8); k.b.close()
