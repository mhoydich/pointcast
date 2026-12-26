import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/twelve/',film=True,wait=1300); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',g.locator('#play').inner_text(),'|',g.locator('#make').inner_text())
    g.locator('#play').tap(); g.wait_for_timeout(2600); print('after a tap:',g.locator('#play').inner_text()); k.shot(g)
    k.drag(g,[(w*.8-i*w*.03,h*.42) for i in range(20)]); g.wait_for_timeout(900); k.shot(g); print('after a pull:',g.locator('#play').inner_text())
    g.locator('#make').tap(); g.wait_for_timeout(400); k.shot(g)
    g.locator('#name').fill('juniper & jo'); g.locator('#i0').fill('the long rain'); g.locator('#i3').fill('🌷 on the sill'); g.locator('#i7').fill('أحمد learned to swim'); g.locator('#i11').fill('snow, finally, at the lake!!'); g.locator('#last').fill('more of the lake'); g.wait_for_timeout(300)
    g.locator('#b7').tap(); g.wait_for_timeout(300); k.shot(g); g.locator('dialog button').nth(12).tap(); g.wait_for_timeout(200); k.shot(g)
    if film: k.film(g,'#film',f'/home/claude/work/twelve/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(500); l=k.copied(g); print('status',g.locator('#status').inner_text(),'|',len(l or ''),(l or '')[:60],(l or '')[-8:])
    g.locator('#preview').tap(); g.wait_for_timeout(900); k.shot(g); print('mine:',g.locator('aside').evaluate("e=>[...e.children].map(p=>p.textContent).join(' / ')")[:300]); g.close()
    for name,u in (('as sent',l),('with a period',l+'.'),('with )”',l+')”'),('cut short',l[:-14]),('nothing','/twelve/you/')):
        q=k.new(u); print(name,'|',q.locator('aside').evaluate("e=>[...e.children].map(p=>p.textContent).join(' / ')")[:150],'|',q.locator('#play').inner_text(),'| film button',q.locator('#film').is_visible())
        if name=='as sent':
            q.locator('#play').tap(); q.wait_for_timeout(2500); k.shot(q); q.keyboard.press('End') if False else None
            q.locator('#screen').focus(); q.keyboard.press('End'); q.wait_for_timeout(500); k.shot(q); print('   at the end:',q.locator('#play').inner_text(),'| film button',q.locator('#film').is_visible())
        q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/twelve/try-{eng}-{w}.jpg',560,9); k.b.close()
