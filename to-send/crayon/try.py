import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
say=lambda g:g.locator('#say').inner_text(); info=lambda g:g.locator('#status').inner_text(); nav=lambda g:[b.inner_text() for b in g.locator('nav button').all()]; tap=lambda g,t:(g.locator('nav button',has_text=t).first.tap(),g.wait_for_timeout(650))
def pt(g,x,y): b=g.locator('canvas').bounding_box(); return (b['x']+(12+x)*b['width']/152,b['y']+(10+y)*b['height']/190)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/crayon/',film=True); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),repr(say(g)),nav(g)); g.locator('canvas').tap()
    for t in (1500,3000,4000): g.wait_for_timeout(t); k.shot(g)
    g.wait_for_timeout(3600); print('drawn:',nav(g)); tap(g,'turn over'); k.shot(g); print('back:',say(g)); tap(g,'front'); tap(g,'put it up'); k.shot(g); print(say(g),nav(g)); g.locator('nav select').nth(0).select_option(label='tape'); g.wait_for_timeout(100); g.locator('nav select').nth(1).select_option(label='right'); tap(g,'gold star'); g.locator('textarea').fill('best dog i have ever seen'); g.wait_for_timeout(200); k.shot(g); print(say(g)); g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); q=k.new(l); k.shot(q); print('the kid sees:',say(q),nav(q)); q.close()
    g.locator('#new').tap(); g.wait_for_timeout(300); k.shot(g); print('new sheet:',nav(g),say(g)); g.locator('#send').tap(); g.wait_for_timeout(100); print('empty:',info(g))
    import math
    k.drag(g,[pt(g,20+t*1.4,60+18*math.sin(t/4)) for t in range(0,64,2)],step=14); g.locator('nav select').nth(1).select_option(label='red'); k.drag(g,[pt(g,64+26*math.cos(t/6),40+22*math.sin(t/6)) for t in range(0,40)],step=12); g.wait_for_timeout(300); k.shot(g); a=g.evaluate("scrollY"); tap(g,'undo'); k.shot(g); g.locator('nav select').nth(2).select_option(label='dog'); g.locator('nav button',has_text='stamp').tap(); g.wait_for_timeout(300); g.locator('nav select').nth(0).select_option(label='sky'); g.wait_for_timeout(200); k.shot(g); print('page moved:',a)
    tap(g,'note on back'); g.locator('textarea').fill('she says this is the sea. the red bit was a mistake.'); g.locator('input:not(#link)').fill('mo, 4'); g.wait_for_timeout(200); k.shot(g)
    if film: k.film(g,'#film',f'/home/claude/work/crayon/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.locator('#pic').tap(); g.wait_for_function("document.querySelector('#pic').textContent.includes('save')",timeout=9000)
    with g.expect_download() as d: g.locator('#pic').tap()
    d.value.save_as(f'/home/claude/work/crayon/keep-{eng}.png'); print('kept',Image.open(f'/home/claude/work/crayon/keep-{eng}.png').size); g.close(); q=k.new(l); print('there:',say(q)); q.locator('nav button').first.tap(); q.wait_for_timeout(1500); k.shot(q); q.close()
    q=k.new('/crayon/',wait=500); q.locator('#new').tap(); q.wait_for_timeout(200)
    for i in range(16):
        q.locator('nav select').nth(1).select_option(index=i%8); k.drag(q,[pt(q,6+((t*7+i*3)%116),6+((t*3+i*7)%116)) for t in range(26)],step=5)
    q.wait_for_timeout(200); k.shot(q); q.locator('#send').tap(); q.wait_for_timeout(300); print('a full sheet:',info(q),len(k.copied(q) or '')); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/crayon/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/crayon/try-{eng}-{w}.jpg',600,8); k.b.close()
