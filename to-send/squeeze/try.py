import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#hint').inner_text(),[b.inner_text() for b in g.locator('footer button').all() if b.is_visible()])
def press(k,g,ms):
    if k.eng=='chrome': k.touch(g,'Start',w*.5,h*.42); g.wait_for_timeout(ms); k.touch(g,'End')
    else: g.mouse.move(w*.5,h*.42); g.mouse.down(); g.wait_for_timeout(ms); g.mouse.up()
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/squeeze/',film=True,wait=1200); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g))
    for ms in (700,250,250): press(k,g,ms); g.wait_for_timeout(260); 
    k.shot(g); print('three:',st(g)); g.locator('#play').tap(); g.wait_for_timeout(900); k.shot(g); print('play:',st(g)); g.locator('#play').tap(); g.locator('#next').tap(); g.wait_for_timeout(400); k.shot(g); s=g.locator('form select'); s.select_option(index=2); print('words:',s.input_value()); g.locator('form input').first.fill('sam')
    if film: k.film(g,'#film',f'/home/claude/work/squeeze/v-{eng}.mp4','#status')
    g.locator('form button').filter(has_text='send it').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l+'.',wait=1000); k.shot(q); print('they open it:',st(q)); press(k,q,1500); k.shot(q); q.wait_for_timeout(1800); k.shot(q); print('   ',st(q)); q.locator('#note').tap(); q.wait_for_timeout(300); k.shot(q); q.keyboard.press('Escape'); q.wait_for_timeout(200); q.locator('#next').tap(); q.wait_for_timeout(500); k.shot(q); print('back:',st(q)); q.close()
    q=k.new('/squeeze/',wait=300); m=q.evaluate("()=>location.origin+'/squeeze/you/#'+GIFT.write([4711,[0,900,1500,1700,2100,2300],'أنا هنا','أمل'])"); q.close(); q=k.new(m,wait=700); press(k,q,900); q.wait_for_timeout(2500); k.shot(q); print('arabic:',st(q)); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/squeeze/you/')): q=k.new(u,wait=700); print(name,st(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/squeeze/try-{eng}-{w}.jpg',620,8); k.b.close()
