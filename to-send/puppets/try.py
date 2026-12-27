import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#cue').text_content(),[b.inner_text() for b in g.locator('nav button').all() if b.is_visible()],g.locator('#status').inner_text()[:60])
def tap(g,name,ms=300): g.locator('nav button').filter(has_text=name).first.tap(); g.wait_for_timeout(ms)
def at(g,x,y):
    b=g.locator('main canvas').bounding_box(); s=min(b['width']/400,b['height']/360); return (b['x']+b['width']/2+(x-200)*s,b['y']+b['height']/2+(y-180)*s)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/puppets/',film=True,wait=1000); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); tap(g,'admit one',2600); k.shot(g); print('playing:',st(g)); g.wait_for_timeout(3000); k.shot(g); print('   ',st(g)[0]); g.wait_for_timeout(8600); k.shot(g); print('after:',st(g))
    if any('make' in b for b in st(g)[1]): tap(g,'make one')
    else: tap(g,'your turn')
    k.shot(g); print('stage:',st(g)); tap(g,'cast & lines',400); k.shot(g); s=g.locator('dialog select'); s.nth(0).select_option('invitation'); g.wait_for_timeout(200); s=g.locator('dialog select'); s.nth(1).select_option('outer space'); g.wait_for_timeout(100); i=g.locator('section input').first; print('first line:',i.input_value()); i.fill('come over on thursday?'); g.locator('dialog button').last.tap(); g.wait_for_timeout(300); tap(g,'record',500)
    n=[b.inner_text() for b in g.locator('nav button').all()]; print('recording:',n); k.drag(g,[at(g,110+3*i,230-60*abs(math.sin(i*.3))) for i in range(30)],step=60); g.locator('nav button').first.tap(); g.wait_for_timeout(300); k.shot(g); tap(g,'keep take',400); print('kept:',st(g))
    if film: 
        import types; k.film(g,'nav button:last-child',f'/home/claude/work/puppets/v-{eng}.mp4','#status')
    tap(g,'send it'); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l+'.',wait=900); k.shot(q); print('they open it:',st(q)); tap(q,'admit one',4200); k.shot(q); print('   ',st(q)[0]); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/puppets/you/')): q=k.new(u,wait=700); print(name,st(q)[0]); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/puppets/try-{eng}-{w}.jpg',620,8); k.b.close()
