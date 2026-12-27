"""through the dream like a person. python3 dream/walk.py chrome|webkit [es] -> /tmp/dream-….jpg"""
import sys,math; sys.path.insert(0,'/home/claude/work/house'); from tools import *
a=sys.argv[1:]; eng='webkit' if 'webkit' in a else 'chrome'; ES='/es' if 'es' in a else ''
with sync_playwright() as p:
    k=Kit(p,eng); g=k.new(ES+'/dream/',wait=700); k.shot(g); q=lambda s:g.evaluate(s)
    g.wait_for_timeout(1100); k.shot(g); g.wait_for_timeout(1700); k.shot(g); g.wait_for_timeout(2600); k.shot(g)
    r=q("(()=>{const r=document.querySelector('#glass').getBoundingClientRect();return [r.left,r.top,r.width,r.height]})()"); X=lambda x,y:(r[0]+r[2]*x/400,r[1]+r[3]*y/500)
    k.drag(g,[X(60+t*13,190+30*math.sin(t/4)) for t in range(23)],step=16); g.wait_for_timeout(250); k.shot(g)
    k.drag(g,[X(350-t*12,300+26*math.sin(t/3)) for t in range(24)],step=16); k.drag(g,[X(60+t*13,400) for t in range(22)],step=14); g.wait_for_timeout(1900); k.shot(g)
    print('told:',q("document.querySelector('#telling').textContent"),'|',q("document.querySelector('#words').textContent"),'|',q("document.querySelector('#glass').getAttribute('aria-label')"))
    g.wait_for_timeout(11800); k.shot(g); g.wait_for_timeout(4200); k.shot(g); print('cue:',q("document.querySelector('#cue').textContent"))
    g.locator('#wipe').click(); g.wait_for_timeout(3300); k.shot(g); print('again:',q("document.querySelector('#telling').textContent"))
    # and then what
    g.locator('#next').click(); g.wait_for_timeout(700); k.shot(g); g.locator('#picks button').nth(0).click(); g.wait_for_timeout(1100); k.shot(g)
    g.locator('#message').fill('everybody was very polite about it' if not ES else 'todo el mundo fue muy amable'); g.locator('#that').click(); g.wait_for_timeout(1300); k.shot(g); g.locator('#wipe').click(); g.wait_for_timeout(6200); k.shot(g); print('then:',q("document.querySelector('#telling').textContent"))
    g.locator('#send').click(); g.wait_for_timeout(500); b=g.locator('#status button').first
    if b.count(): b.click(); g.wait_for_timeout(400)
    u=k.copied(g); print(len(u or ''),(u or '')[:90]); k.shot(g)
    if u:
        o=k.new(u,wait=5600); k.shot(o); o.locator('#wipe').click(); o.wait_for_timeout(3200); k.shot(o); o.locator('#before button').first.click(); o.wait_for_timeout(1500); k.shot(o)
        o.locator('#wake').click(); o.wait_for_timeout(900); k.shot(o); o.locator('#that').click(); o.wait_for_timeout(9000); k.shot(o); print('morning:',o.evaluate("[document.querySelector('h1').textContent,document.querySelector('#telling').textContent,document.querySelector('#glass').getAttribute('aria-label')]"))
    print('errors',k.er); k.sheet(f'/tmp/dream-{eng}{ES.replace("/","-")}.jpg',640,10); k.b.close()
