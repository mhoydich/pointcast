import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#say').inner_text(),[b.inner_text() for b in g.locator('footer button').all() if b.is_visible()])
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/glass/',film=True,wait=700); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); C=g.locator('body>canvas'); r=C.bounding_box(); s=min(r['width']/360,r['height']/450); at=lambda x,y:(r['x']+r['width']/2+(x-180)*s,r['y']+r['height']/2+(y-225)*s)
    g.touchscreen.tap(*at(150,250)); g.wait_for_timeout(220); k.shot(g); print('tapped the glass:',st(g)); g.wait_for_timeout(600); g.locator('#go').tap(); g.wait_for_timeout(200); k.shot(g); print('hammer:',st(g)); g.touchscreen.tap(*at(210,180)); g.wait_for_timeout(300); k.shot(g); g.wait_for_timeout(900); k.shot(g); g.wait_for_timeout(5400); k.shot(g); print('broken:',st(g)); g.locator('#alt').tap(); g.wait_for_timeout(350); k.shot(g); g.wait_for_timeout(700); k.shot(g); print('swept:',st(g))
    g.reload(); g.wait_for_timeout(700); print('next week, still broken:',st(g)); g.locator('#go').tap(); g.wait_for_timeout(300); print('a new pane:',st(g)); g.locator('#pic').tap(); g.wait_for_timeout(600)
    with g.expect_download() as d: g.locator('#pic').tap()
    d.value.save_as(f'/home/claude/work/glass/keep-{eng}.png'); print('kept',Image.open(f'/home/claude/work/glass/keep-{eng}.png').size); g.locator('#make').tap(); g.wait_for_timeout(300); k.shot(g); D=g.locator('body>dialog').first; I=D.locator('input:not(#link)')
    for t in ("i want to die","the printer dies again","it rains on the wedding"):
        I.nth(0).fill(t); g.wait_for_timeout(150); print(f'  {t!r}',g.locator('#status').inner_text(),'| send button there:',g.locator('#film').is_visible()); (t.startswith('i want') and k.shot(g))
    D.locator('select').select_option(label='disco ball'); D.locator('textarea').fill('dance anyway. the photographer is ready. so is grandpa.'); I.nth(1).fill('sam')
    if film: k.film(g,'#film',f'/home/claude/work/glass/v-{eng}.mp4','#status')
    D.locator('form button').filter(has_text='send it').first.tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l,wait=700); k.shot(q); print('there:',st(q)); r=q.locator('body>canvas').bounding_box(); s=min(r['width']/360,r['height']/450); at=lambda x,y:(r['x']+r['width']/2+(x-180)*s,r['y']+r['height']/2+(y-225)*s); k.drag(q,[at(318-i*20,240-i*4) for i in range(10)],hold=60); q.wait_for_timeout(500); k.shot(q); q.wait_for_timeout(6200); k.shot(q); print('by hand:',st(q)); q.close()
    for i,x in enumerate(((['إن أمطرت','كل شيء سيكون بخير. تعالي إلينا.','أمل',10]),(['월요일이 오면','내가 커피 살게.','지우',9]),(['W'*30,'W'*100,'W'*24,0]),(['you forget','you’re doing fine.','',2]))):
        q=k.new('/glass/',wait=200); u=q.evaluate("v=>location.origin+'/glass/you/#'+GIFT.write([...v,Date.now()])",x); q.close(); q=k.new(u,wait=600); q.locator('#go').tap(); q.locator('#go').tap(); q.wait_for_timeout(7000); k.shot(q); print(st(q)[0][:80]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/glass/you/')): q=k.new(x,wait=600); print(name,q.locator('#say').inner_text()); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/glass/try-{eng}-{w}.jpg',600,8); k.b.close()
