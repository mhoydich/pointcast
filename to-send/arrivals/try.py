import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:([b.inner_text() for b in g.locator('footer button,header button').all() if b.is_visible()],g.locator('#hint').inner_text())
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/arrivals/',film=True,wait=900); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); g.locator('#go').tap(); g.wait_for_timeout(2600); k.shot(g); g.wait_for_timeout(2700); k.shot(g); g.wait_for_timeout(4600); k.shot(g); print('in:',st(g),g.locator('body>span').text_content())
    r=g.locator('canvas').bounding_box(); z=min(r['width']/384,r['height']/480); g.touchscreen.tap(r['x']+r['width']/2,r['y']+r['height']/2-137*z+20*z); g.wait_for_timeout(900); k.shot(g); g.wait_for_timeout(1800)
    g.locator('#read').tap(); g.wait_for_timeout(300); k.shot(g); print('list:',g.locator('tbody').inner_text().replace('\n',' / ')[:260]); g.locator('#list>button').tap(); g.wait_for_timeout(200)
    g.locator('#make').tap(); g.wait_for_timeout(300); s=g.locator('#edit select').first; print(s.locator('option').count(),'ready'); s.select_option(index=6); F=g.locator('#edit section input'); F.nth(0).fill('juniper'); F.nth(1).fill('and the big suitcase'); g.locator('input[type=time]').fill('18:20'); g.locator('[aria-label="platform or gate"]').fill('gate 9'); g.locator('#states').select_option(label='EARLY'); k.shot(g)
    if film: k.film(g,'#film',f'/home/claude/work/arrivals/v-{eng}.mp4','#status')
    g.locator('#try').tap(); g.wait_for_timeout(9800); k.shot(g); print('look:',st(g)); g.locator('#make').tap(); g.wait_for_timeout(200); g.get_by_role('button',name='send it').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l,wait=900); q.locator('canvas').tap(); q.wait_for_timeout(9800); k.shot(q); print('there:',st(q),q.locator('body>span').text_content()); q.close()
    q=k.new('/arrivals/',wait=300); u=[q.evaluate("v=>location.origin+'/arrivals/you/#'+GIFT.write(v)",v) for v in (['أمل','مع القهوة','','','','الباب الخلفي','وصلت'],['할머니','기차 안에','🧳 + 🐕','지금','15:22','3번 승강장','도착'],['A','','','','','','OK'],['WWWWWWWWWWWWWWWWWWWW','WWWWWWWWWWWWWWWWWWWW','WWWWWWWWWWWWWWWWWWWW','WWWWWWWWWWWWWWWWWWWW','23:59','PLATFORM NINE AND SO','CONFIRMED AT'])]; q.close()
    for x in u: q=k.new(x,wait=700); q.locator('#go').tap(); q.wait_for_timeout(9700); k.shot(q); print(q.locator('body>span').text_content()[:120],'|',q.locator('#hint').inner_text()); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/arrivals/you/')): q=k.new(x,wait=700); print(name,q.locator('#hint').inner_text()); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/arrivals/try-{eng}-{w}.jpg',600,7); k.b.close()
