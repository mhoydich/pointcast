import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/newhome/'
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),T(g,'h1'),T(g,'#say'),T(g,'#hint'),T(g,'#note'),g.locator('#echo').inner_text(),T(g,'#status')) if x)
btn=lambda g:[x.inner_text().replace('\n',' ') for x in g.locator('main button:visible').all()]
with sync_playwright() as p:
    k=Kit(p,eng,w,h)
    g=k.new('/newhome/',film=film); g.wait_for_timeout(900); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',page(g),btn(g))
    g.locator('#key').tap(); g.wait_for_timeout(5200); k.shot(g); print('in:',page(g),btn(g))
    for i in range(3):
        if g.locator('#knock').is_visible(): g.locator('#knock').tap(); g.wait_for_timeout(1500); print('  knock',i+1,page(g))
    k.shot(g)
    g.locator('#make').tap(); g.wait_for_timeout(500); k.shot(g); print('doors',g.locator('#doors button, #doors label').count(),'things',g.locator('#things button, #things label').count(),T(g,'#count')); g.locator('#to').fill('sam'); g.locator('#from').fill('alex'); g.locator('#doors button, #doors label').nth(2).tap()
    ts=g.locator('#things button, #things label'); print('things:',[x.inner_text().replace('\n',' ') for x in ts.all()])
    for i in range(ts.count()):
        x=ts.nth(i)
        if x.get_attribute('aria-pressed')=='true' or (x.locator('input').count() and x.locator('input').first.is_checked()): x.tap(); g.wait_for_timeout(60)
    for i in (0,3,6,ts.count()-2): ts.nth(i).tap(); g.wait_for_timeout(80)
    g.locator('#own').fill('the spare key to ours') if g.locator('#own').is_visible() else None; g.locator('#line').fill('the hot tap is on the right. call us when the kettle’s on.'); k.shot(g); print('picked:',T(g,'#count'))
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(700); l=k.copied(g); print('sent:',T(g,'#error'),T(g,'#status'),len(l),l[:52]); g.close()
    a=k.new(l); a.wait_for_timeout(900); k.shot(a); print('sam sees:',page(a),btn(a)); a.locator('#key').tap(); a.wait_for_timeout(5200); print('  ',page(a),btn(a)); a.locator('#knock').tap(); a.wait_for_timeout(1500); print('   knock:',page(a)); k.shot(a)
    for i in range(6):
        if not a.locator('#unpack').is_visible(): break
        print('   box:',T(a,'#unpack')); a.locator('#unpack').tap(); a.wait_for_timeout(600)
        if a.locator('#places').is_visible(): a.locator('#options button').nth([4,0,2,6,8,3][i]).tap(); a.wait_for_timeout(900)
        a.locator('#knock').tap() if a.locator('#knock').is_visible() else None; a.wait_for_timeout(1500); print('   then:',page(a))
    k.shot(a); print('done:',btn(a)); 
    if a.locator('#note').is_visible(): a.locator('#note').tap(); a.wait_for_timeout(500); k.shot(a); a.keyboard.press('Escape'); a.wait_for_timeout(300)
    a.locator('#visit').tap(); a.wait_for_timeout(700); r=k.copied(a); print('the room back:',T(a,'#status'),len(r)); a.close()
    b=k.new(r); b.wait_for_timeout(900); print('alex sees:',page(b),btn(b)); k.shot(b); 
    if b.locator('#key').is_visible(): b.locator('#key').tap(); b.wait_for_timeout(5200); k.shot(b); print('  ',page(b),btn(b))
    b.close()
    e=k.new('/es/newhome/'); e.wait_for_timeout(800); print('es:',page(e),btn(e)); k.shot(e); e.close()
    for name,x in (('cut short',l[:-9]),('nothing','/newhome/you/')): q=k.new(x,wait=700); print(name,page(q)[:200]); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
