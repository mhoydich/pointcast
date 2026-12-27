import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#say').inner_text() or g.locator('#say').text_content(),[b.get_attribute('aria-label') for b in g.locator('#toy button').all() if b.is_visible()],[b.inner_text() for b in g.locator('footer button').all() if b.is_visible()])
def wait(g,t=9000): g.wait_for_function("!document.querySelector('#make').disabled",timeout=t); g.wait_for_timeout(150)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/cootie/',film=True,wait=1000); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); T=g.locator('#toy button')
    T.nth(1).tap(); g.wait_for_timeout(500); k.shot(g); wait(g); k.shot(g); print('red:',st(g)); T.nth(1).tap(); wait(g); k.shot(g); print('number:',st(g)); T.nth(2).tap(); g.wait_for_timeout(420); k.shot(g); wait(g); k.shot(g); print('flap:',st(g)); g.locator('#read').tap(); g.wait_for_timeout(300); k.shot(g); g.keyboard.press('Escape'); g.wait_for_timeout(200); g.locator('#again').tap(); g.wait_for_timeout(300)
    g.locator('#make').tap(); g.wait_for_timeout(400); k.shot(g); g.locator('dialog select').first.select_option("new year's"); print('one:',g.locator('textarea').first.input_value()); g.locator('textarea').nth(4).fill('the new mug will become the favorite, juniper.'); g.locator('section input').first.fill('pizza'); g.locator('form button').filter(has_text='fold it').tap(); g.wait_for_timeout(700); k.shot(g); wait(g); k.shot(g); print('folded:',st(g))
    if film: k.film(g,'#film',f'/home/claude/work/cootie/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l+'.',wait=900); k.shot(q); T=q.locator('#toy button'); print('they open it:',st(q)); T.nth(1).tap(); wait(q); T.nth(1).tap(); wait(q); T.nth(1).tap(); wait(q); k.shot(q); print('   ',st(q)); q.locator('#again').tap(); T.nth(1).tap(); wait(q); k.shot(q); print('ticks:',st(q)[1]); q.close()
    q=k.new('/cootie/',wait=300); m=q.evaluate("()=>location.origin+'/cootie/you/#'+GIFT.write([['ستجد عصا جيدة جدا','b','c','d','e','f','g','h'],['قمر','بحر','green','gold'],[3,4,2,5]])"); q.close(); q=k.new(m,wait=900); T=q.locator('#toy button'); T.nth(1).tap(); wait(q); 
    n=[b.get_attribute('aria-label') for b in T.all() if b.is_visible()]; print('arabic:',n); T.nth(1).tap(); wait(q); T.nth(1).tap(); wait(q); k.shot(q); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/cootie/you/')): q=k.new(u,wait=700); print(name,q.locator('#status').inner_text()); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/cootie/try-{eng}-{w}.jpg',600,8); k.b.close()
