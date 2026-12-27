import sys,time; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/early/'
say=lambda g:g.locator('#say').inner_text(); nav=lambda g:[b.inner_text() for b in g.locator('nav button:visible').all()]; info=lambda g:g.locator('#status').inner_text()
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/early/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',say(g),nav(g),'| top:',[b.inner_text() for b in g.locator('header button:visible').all()])
    g.locator('#go').tap(); g.wait_for_timeout(500); k.shot(g); print('here:',say(g),nav(g),g.locator('#warn').inner_text())
    g.locator('#try').tap(); g.wait_for_timeout(1200); k.shot(g); print('practice:',say(g),nav(g)); g.wait_for_timeout(10600); print('after practice:',say(g),nav(g))
    b=g.locator('canvas').bounding_box(); g.mouse.move(b['x']+b['width']/2,b['y']+b['height']/2); g.mouse.down(); g.wait_for_timeout(2300); k.shot(g); print('held:',g.locator('#sooner').inner_text().replace('\n',' / ')); g.mouse.up(); g.locator('#ten').tap()
    for ms in (1200,4500,4000,1800,4000,8000): g.wait_for_timeout(ms); k.shot(g); print('  ',say(g),'|',g.locator('#voice').inner_text()[:80],nav(g))
    g.wait_for_timeout(17000); k.shot(g); print('end:',say(g),nav(g)); g.locator('#keep').tap(); g.wait_for_timeout(900); k.shot(g); print('certificate:',g.locator('#paper img').get_attribute('alt')); g.close()
    g=k.new('/early/',film=True); g.locator('#make').tap(); g.wait_for_timeout(300); k.shot(g); g.locator('textarea').fill('juniper\nMariam O’Neill-Nakamura\nأمل\n지우\nmo\njo'); g.locator('#real').tap(); g.wait_for_timeout(200); print('real ones:',g.locator('#place option').all_inner_texts()); k.shot(g)
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close(); q=k.new(l); k.shot(q); print('theirs:',say(q),nav(q)); q.close()
    # one whole minute of the real thing
    q=k.new('/early/',wait=200); t=(int(time.time())//60+1)*60; t+=60*(t-time.time()<14); u=q.evaluate("([t,n])=>{const d=new Date(t*1000),p=x=>String(x).padStart(2,'0');return location.origin+'/early/you/#'+GIFT.write([t,'',[d.getFullYear(),p(d.getMonth()+1),p(d.getDate())].join('-'),n])}",[t,['juniper','Mariam O’Neill-Nakamura','أمل','지우','mo','jo']]); q.close(); q=k.new(u); q.locator('#go').tap(); print('waiting',round(t-time.time()),'s:',say(q))
    while time.time()<t-3.4: q.wait_for_timeout(200)
    k.shot(q); print('at',round(time.time()-t,1),say(q),'|',q.locator('#voice').inner_text())
    for s in (2,6,10,20,26,31):
        while time.time()<t+s: q.wait_for_timeout(100)
        k.shot(q); print('at',s,say(q),'|',q.locator('#voice').inner_text()[:90],nav(q))
    q.close(); q=k.new(u); k.shot(q); print('opened late:',say(q),nav(q)); q.locator('#go').tap(); q.wait_for_timeout(1500); print('again:',say(q)); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/early/you/')): q=k.new(x,wait=600); print(name,q.locator('#bad').inner_text(),'|',say(q),nav(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
