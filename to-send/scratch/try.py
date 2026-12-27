import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
def scratch(k,g,rows=6):
    r=g.locator('#card').bounding_box(); x0,x1=r['x']+r['width']*.17,r['x']+r['width']*.84; y0=r['y']+r['height']*.36; dy=r['height']*.3/rows; pts=[]
    for i in range(rows+1):
        a,b=(x0,x1) if i%2==0 else (x1,x0); pts+=[(a+(b-a)*j/8,y0+i*dy+dy*j/8) for j in range(9)]
    k.drag(g,pts,step=11)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/scratch/',film=True,wait=1300); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',g.locator('#action').inner_text())
    g.locator('#card').tap(); g.wait_for_timeout(1000); print('opened:',g.locator('#action').inner_text()); k.shot(g)
    scratch(k,g,3); g.wait_for_timeout(200); k.shot(g); scratch(k,g,6); g.wait_for_timeout(1500); k.shot(g); print('after:',g.locator('#action').inner_text(),'|',g.locator('#say').text_content(),'|',g.locator('#make').inner_text())
    g.locator('#card').tap(); g.wait_for_timeout(300); print('bigger',g.evaluate("()=>!!document.querySelector('#bigger[open]')")); 
    if g.evaluate("()=>!!document.querySelector('#bigger[open]')"): (g.wait_for_timeout(450),g.locator('#bigger button').tap())
    g.locator('#make').tap(); g.wait_for_timeout(500); g.locator('#fronts button').nth(4).tap(); g.locator('#news').fill('the tree house is ready 🌳'); n=g.locator('section .row label input'); n.nth(0).fill('juniper'); n.nth(1).fill('אורי'); g.wait_for_timeout(200); k.shot(g); print('maker wide',g.evaluate('document.documentElement.scrollWidth'))
    if film: k.film(g,'#film',f'/home/claude/work/scratch/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(500); l=k.copied(g); print('status',g.locator('#status').inner_text(),'|',len(l or ''),(l or '')[:60],(l or '')[-8:]); g.locator('#back').tap(); g.wait_for_timeout(500); k.shot(g); g.close()
    for name,u in (('as sent',l),('with a period',l+'.'),('cut short',l[:-14]),('nothing','/scratch/you/')):
        q=k.new(u); print(name,'|',q.locator('#action').inner_text())
        if name=='as sent':
            k.shot(q); q.locator('#action').tap(); q.wait_for_timeout(900); scratch(k,q,6); q.wait_for_timeout(1600); k.shot(q); print('   there:',q.locator('#say').text_content(),'|',q.locator('#make').inner_text())
        q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/scratch/try-{eng}-{w}.jpg',560,9); k.b.close()
