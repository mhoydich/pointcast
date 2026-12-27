import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#note').inner_text(),g.locator('#say').text_content()[:150],[b.inner_text() for b in g.locator('footer button').all() if b.is_visible()])
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/story/',film=True,wait=1000); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g))
    for i in range(8): g.locator('#next').tap(); g.wait_for_timeout(900); k.shot(g); i in (0,7) and print(i+1,st(g))
    k.drag(g,[(w*.2+t*w*.06,h*.4) for t in range(10)],step=14); g.wait_for_timeout(700); print('back a page:',st(g)[1][:60]); g.locator('#big').tap(); g.wait_for_timeout(300); k.shot(g); g.keyboard.press('Escape'); g.wait_for_timeout(200)
    g.locator('#make').tap(); g.wait_for_timeout(400); k.shot(g); g.locator('dialog input').first.fill('juniper'); s=g.locator('form select'); s.nth(0).select_option('the whale at the pier'); s.nth(1).select_option('with Owl'); s.nth(2).select_option('a feather in the pocket'); s.nth(3).select_option('mint coat'); g.locator('textarea').fill('from sam, who also can’t sleep')
    if film: k.film(g,'#film',f'/home/claude/work/story/v-{eng}.mp4','#status')
    g.locator('form button:not([type])').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l+'.',wait=900); k.shot(q); print('they open it:',st(q))
    for i in range(8): k.drag(q,[(w*.85-t*w*.07,h*.4) for t in range(9)],step=12); q.wait_for_timeout(700); k.shot(q)
    print('   last:',st(q)); q.close()
    q=k.new('/story/',wait=400); m=[q.evaluate("v=>location.origin+'/story/you/#'+GIFT.write(v)",v) for v in (['أمل',2,1,3,5,'تصبحين على خير'],['Bartholomew-Alexander III',2,4,0,2,''],['Zoë',0,2,5,4,'x'*60])]; q.close()
    for u in m:
        q=k.new(u,wait=600); k.shot(q)
        for i in range(3): q.locator('#next').tap(); q.wait_for_timeout(700)
        k.shot(q); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/story/you/')): q=k.new(u,wait=700); print(name,st(q)[0]); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/story/try-{eng}-{w}.jpg',600,9); k.b.close()
