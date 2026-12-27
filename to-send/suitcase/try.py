import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/suitcase/'
say=lambda g:g.locator('#say').inner_text().replace('\n',' / '); info=lambda g:g.locator('#status').inner_text(); nav=lambda g:[b.inner_text() for b in g.locator('nav button:visible').all()]
def until(g,word,n=300):
    for _ in range(n):
        if any(word in x for x in nav(g)): return True
        g.wait_for_timeout(100)
    print('never saw',word,'|',say(g),nav(g))
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/suitcase/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',say(g),nav(g))
    b=g.locator('#night').bounding_box(); at=lambda x,y:(b['x']+x*b['width'],b['y']+y*b['height'])
    # pull it by hand for a bit, then let go, then let it walk
    g.mouse.move(*at(.44,.66)); g.mouse.down(); 
    for i in range(40): g.mouse.move(*at(min(.97,.44+i*.02),.66)); g.wait_for_timeout(40)
    g.wait_for_timeout(1200); k.shot(g); g.mouse.up(); print('pulled:',say(g),nav(g)); g.locator('nav button').first.tap(); g.wait_for_timeout(3500); k.shot(g); print('walking:',say(g),nav(g)); until(g,'tear it off'); g.wait_for_timeout(500); k.shot(g); print('home:',say(g),nav(g))
    g.locator('nav button',has_text='tear it off').tap(); until(g,'reply'); g.wait_for_timeout(500); k.shot(g); print('torn:',say(g),nav(g)); g.locator('nav button',has_text='turn it over').tap(); g.wait_for_timeout(600); k.shot(g); print('over:',say(g))
    g.locator('nav button',has_text='read it').tap(); g.wait_for_timeout(400); print('big:',repr(g.locator('#bigger p').inner_text()[:120])); g.wait_for_timeout(300); g.locator('#bigger button').tap(); g.wait_for_timeout(300)
    g.locator('nav button',has_text='reply').tap(); g.wait_for_timeout(400); k.shot(g); print('reply:',say(g),nav(g)); g.close()
    g=k.new('/suitcase/',film=True); g.locator('#make').tap(); g.wait_for_timeout(400); k.shot(g); C=g.locator('#cases button'); print(C.count()); C.nth(1).tap(); g.wait_for_timeout(150); print(g.locator('#kind').inner_text()); g.locator('#send').tap(); g.wait_for_timeout(200); print('empty:',info(g)); g.locator('#place').fill('the kitchen at two in the am'); g.locator('#borrow').tap(); g.wait_for_timeout(100); print('borrowed:',g.locator('#line').input_value()); g.locator('#line').fill('there’s cake. there will be more cake. bring nothing at all.'); g.locator('#to').fill('Mariam'); g.locator('#from').fill('أمل'); k.shot(g)
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close(); q=k.new(l); k.shot(q); print('theirs:',say(q),nav(q)); q.locator('nav button',has_text='walk for me').tap(); until(q,'tear it off'); q.wait_for_timeout(300); k.shot(q); q.locator('nav button',has_text='tear it off').tap(); until(q,'reply'); q.wait_for_timeout(300); q.locator('nav button',has_text='turn it over').tap(); q.wait_for_timeout(600); k.shot(q); print(say(q)); q.close()
    for a in ([2,'부엌, 새벽 두 시','케이크 있어. 빈손으로 와.','지우','민',0],[4,'W'*28,'W'*60,'W'*20,'W'*20,0],[5,'the lake','come and see me this year.','jo','sam',2]):
        q=k.new('/suitcase/',wait=200); u=q.evaluate("v=>location.origin+'/suitcase/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u); k.shot(q); print(len(u),say(q)[:80],nav(q)); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/suitcase/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,9); k.b.close()
