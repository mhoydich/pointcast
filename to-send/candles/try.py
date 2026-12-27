import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#say').inner_text(),[b.inner_text() for b in g.locator('footer button').all() if b.is_visible()])
def sweep(k,g,wait=700): k.drag(g,[(w*.2+t*w*.05,h*.42) for t in range(12)],step=12); g.wait_for_timeout(wait)
def party(k,g,shots=True):
    g.locator('#go').tap(); g.wait_for_timeout(1300); shots and k.shot(g); g.wait_for_timeout(7000); shots and k.shot(g); print('   candles:',st(g)); n=0
    while 'wish' not in st(g)[0] and n<9: sweep(k,g,1000); n+=1; n==1 and shots and k.shot(g)
    g.wait_for_timeout(1800); shots and k.shot(g); print('   sweeps:',n,st(g))
def knife(k,g):
    for x in (-.24,.24): k.drag(g,[(w*.5+t*w*x/10,h*.38+t*h*.012) for t in range(11)],step=14); g.wait_for_timeout(350)
    g.wait_for_timeout(1700)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/candles/',film=True,wait=1200); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); party(k,g); g.locator('#go').tap(); g.wait_for_timeout(300); print('yes:',st(g)); knife(k,g); k.shot(g); print('cut:',st(g))
    g.locator('#go').tap(); g.wait_for_function("document.querySelector('#go').textContent=='save picture'",timeout=9000); print('   ',st(g)[1])
    with g.expect_download() as d: g.locator('#go').tap()
    d.value.save_as(f'/home/claude/work/candles/slice-{eng}.png'); print('slice',Image.open(f'/home/claude/work/candles/slice-{eng}.png').size)
    g.locator('#make').tap(); g.wait_for_timeout(400); k.shot(g); f=g.locator('dialog input'); f.nth(0).fill('juniper'); g.locator('#next').tap(); print('another line:',f.nth(1).input_value()); f.nth(1).fill('i would take the long way home with you'); f.nth(2).fill('sam'); s=g.locator('dialog select'); s.nth(0).select_option('mint'); s.nth(1).select_option('chocolate'); s.nth(2).select_option('70'); g.wait_for_timeout(200)
    if film: k.film(g,'#film',f'/home/claude/work/candles/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.locator('#look').tap(); g.wait_for_timeout(600); k.shot(g); print('look:',st(g)); g.close()
    q=k.new(l+'.',wait=1000); k.shot(q); print('they open it:',st(q)); party(k,q); q.locator('#go').tap(); q.wait_for_timeout(200); knife(k,q); k.shot(q); q.close()
    q=k.new('/candles/',wait=500); m=q.evaluate("()=>location.origin+'/candles/you/#'+GIFT.write(['أمل','كل عام وأنتِ بخير','jo',2,4,12])"); q.close(); q=k.new(m,wait=700); party(k,q); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/candles/you/')): q=k.new(u,wait=700); print(name,st(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/candles/try-{eng}-{w}.jpg',560,10); k.b.close()
