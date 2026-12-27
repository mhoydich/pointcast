import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#side').inner_text(),g.locator('#state').inner_text(),[b.inner_text() for b in g.locator('footer button').all() if b.is_visible()])
def beat(k,g,seq,gap=235):
    P=[b.bounding_box() for b in g.locator('#pads button').all()]
    for i in seq:
        if i is None: g.wait_for_timeout(gap); continue
        x,y=P[i]['x']+P[i]['width']/2,P[i]['y']+P[i]['height']/2
        if k.eng=='chrome': k.touch(g,'Start',x,y); g.wait_for_timeout(50); k.touch(g,'End')
        else: g.mouse.move(x,y); g.mouse.down(); g.wait_for_timeout(50); g.mouse.up()
        g.wait_for_timeout(gap-50)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/tape/',film=True,wait=1200); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); beat(k,g,[0,2,4],120); g.locator('#edit input').fill('for juniper'); g.locator('#edit select').select_option(index=1); g.wait_for_timeout(200); g.locator('#rec').tap(); g.wait_for_timeout(120); print('recording:',st(g)); beat(k,g,[0,2,4,3,1,2,5,2]*2); k.shot(g); beat(k,g,[0,2,4,3,1,2,5,2]); g.wait_for_timeout(3300); print('after eight:',st(g)); k.shot(g)
    g.locator('#play').tap(); g.wait_for_timeout(200); print('paused:',st(g)); r=g.locator('#rew').bounding_box(); x,y=r['x']+r['width']/2,r['y']+r['height']/2
    g.locator('#rew').tap(); g.wait_for_timeout(250); print('rewound:',st(g))
    if film: k.film(g,'#film',f'/home/claude/work/tape/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l+'.',wait=1200); k.shot(q); print('they open it:',st(q)); q.locator('#insert').tap(); q.wait_for_timeout(400); k.shot(q); q.wait_for_timeout(1500); k.shot(q); print('in:',st(q)); q.wait_for_timeout(7600); print('the end of it:',st(q)); q.locator('#flip').tap(); q.wait_for_timeout(700); k.shot(q); print('side b:',st(q)); q.locator('#edit input').fill('for sam. أمل'); q.locator('#rec').tap(); q.wait_for_timeout(100); beat(k,q,[4,None,5,None,4,None,5,2,4,None,3,3]); q.wait_for_timeout(6000); print('recorded:',st(q)); k.shot(q); q.locator('#send').tap(); q.wait_for_timeout(300); m=k.copied(q); print('both sides',len(m)); q.close()
    q=k.new(m,wait=1000); print('it comes back:',st(q)); q.locator('#insert').tap(); q.wait_for_timeout(1500); k.shot(q); print('   ',st(q)); q.locator('#flip').tap(); q.wait_for_timeout(600); print('   flipped',st(q)); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/tape/you/')): q=k.new(u,wait=700); print(name,st(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/tape/try-{eng}-{w}.jpg',560,10); k.b.close()
