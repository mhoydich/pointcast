import sys,datetime; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/ourstreet/'; Z=datetime.timezone(datetime.timedelta(hours=-8)); D=datetime.datetime
say=lambda g:g.locator('#say').inner_text().replace('\n',' / '); door=lambda g:(g.locator('nav a').inner_text(),g.locator('nav a').get_attribute('href')); info=lambda g:g.locator('dialog:not(#bigger) div[role=status]').inner_text()
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/ourstreet/',film=True); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),say(g),door(g)); b=g.locator('body>canvas').bounding_box(); cx,cy=b['x']+b['width']/2,b['y']+b['height']*.6
    k.drag(g,[(cx+b['width']*.35-j*b['width']*.05,cy) for j in range(13)],step=24); g.wait_for_timeout(500); print('dragged',door(g)); k.shot(g)
    g.locator('nav button').last.tap(); g.wait_for_timeout(300); print('next',door(g)); g.locator('nav button').first.tap(); g.locator('nav button').first.tap(); g.locator('nav button').first.tap(); g.locator('nav button').first.tap(); g.wait_for_timeout(300); print('back past the start',door(g))
    z=min(b['width']/310,b['height']/450)
    for name,dx,y in (('shop',-45,300),('left window',-51,210),('right window',47,210),('door',57,300)): g.touchscreen.tap(cx+dx*z,b['y']+b['height']/2+(y-225)*z) if eng=='chrome' else g.mouse.click(cx+dx*z,b['y']+b['height']/2+(y-225)*z); g.wait_for_timeout(250); print('  tap',name,door(g))
    g.locator('summary').tap(); g.wait_for_timeout(300); n=g.locator('details a').count(); print('doors in the list',n,len(set(a.get_attribute('href') for a in g.locator('details a').all()))); k.shot(g); g.locator('summary').tap()
    g.locator('#make').tap(); g.wait_for_timeout(300); k.shot(g); g.locator('#send').tap(); g.wait_for_timeout(200); print('no name:',info(g)); d=g.locator('dialog:not(#bigger)'); d.locator('select').select_option(index=27); d.locator('input').nth(0).fill('juniper'); d.locator('input').nth(1).fill('the blanket’s up. come and find the good side of it, please.'); print('house',d.locator('select').evaluate('s=>s.selectedOptions[0].text')); d.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); k.shot(g)
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','dialog:not(#bigger) div[role=status]')
    g.close(); q=k.new(l); k.shot(q); print('sent:',say(q),door(q))
    for _ in range(40):
        if 'find no.' not in say(q): break
        q.locator('nav button').nth(1 if '→' in say(q) else 0).tap(); q.wait_for_timeout(120)
    q.wait_for_timeout(500); k.shot(q); print('found:',say(q),door(q)); q.locator('#sound').tap(); q.wait_for_timeout(400); print(q.locator('#sound').inner_text()); q.locator('nav button').last.tap(); q.wait_for_timeout(700); q.locator('#sound').tap(); print(q.locator('#sound').inner_text()); q.close()
    for a in ([3,'أمل','تركت الضوء مشتعلاً لك.'],[70,'지우','불 켜 뒀어. 얼른 와.'],[99,'W'*18,'W'*60],[0,'👨‍👩‍👧','🎉']):
        q=k.new('/ourstreet/',wait=200); u=q.evaluate("v=>location.origin+'/ourstreet/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u,wait=500)
        for _ in range(40):
            if 'find no.' not in say(q): break
            q.locator('nav button').nth(1 if '→' in say(q) else 0).tap(); q.wait_for_timeout(60)
        q.wait_for_timeout(300); k.shot(q); print(a[0],say(q)[:70],door(q)); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/ourstreet/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    if eng=='chrome':
        g=k.c.new_page(); g.on('pageerror',lambda e:k.er.append(str(e)[:200])); g.clock.install(time=D(2026,12,31,23,59,48,tzinfo=Z).timestamp() if False else D(2026,12,31,23,59,48,tzinfo=Z)); k2=None; g.goto(B+'/ourstreet/'); g.wait_for_timeout(1000); k.shot(g); g.wait_for_timeout(13500); k.shot(g); g.wait_for_timeout(8000); k.shot(g); g.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,9); k.b.close()
