import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:([b.inner_text() for b in g.locator('footer button,header button').all() if b.is_visible()],g.locator('#say').inner_text())
def open_all(k,g,shots=True):
    r=g.locator('body>canvas').bounding_box(); cx,cy=r['x']+r['width']/2,r['y']+r['height']/2; s=min(r['width'],r['height']*.75)
    k.drag(g,[(cx-s*.4+i*s*.8/14,cy-r['height']*.4) for i in range(15)]); g.wait_for_timeout(500); shots and k.shot(g); g.wait_for_timeout(700); print('  torn:',st(g))
    for i in range(4):
        g.locator('body>canvas').tap() if i%2 else g.locator('#go').tap(); g.wait_for_timeout(750 if i<3 else 900); shots and i in (0,3) and k.shot(g)
    print('  the last one:',st(g))
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/pack/',film=True,wait=900); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); open_all(k,g)
    r=g.locator('body>canvas').bounding_box(); k.drag(g,[(r['x']+r['width']*(.2+i*.04),r['y']+r['height']*.5) for i in range(14)]); g.wait_for_timeout(200); k.shot(g); g.locator('#go').tap(); g.wait_for_timeout(900); k.shot(g); print('back:',st(g)); g.locator('#big').tap(); g.wait_for_timeout(300); print('big:',g.locator('#bigger').inner_text().replace('\n',' / ')[:200]); g.keyboard.press('Escape'); g.wait_for_timeout(200)
    g.locator('#make').tap(); g.wait_for_timeout(300); s=g.locator('dialog select').first; print(s.locator('option').count(),'ready'); s.select_option(index=5); F=lambda n:g.locator('dialog section label').filter(has_text=n).locator('input,textarea,select').first; F('name').fill('ms juniper'); F('number').fill('7'); F('mascot').select_option(label='toaster'); k.shot(g); g.locator('#send').scroll_into_view_if_needed(); k.shot(g)
    if film: k.film(g,'#film',f'/home/claude/work/pack/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l,wait=900); open_all(k,q,False); k.shot(q); q.close()
    q=k.new('/pack/',wait=300); u=[q.evaluate("v=>location.origin+'/pack/you/#'+GIFT.write(v)",v) for v in (['أمل','8','نمور المطبخ','بجانب النافذة','أكواب شاي · 900','','','','تعرف دائماً متى تتصل. وتأتي بالخبز.','أين المفتاح؟','#ffbd44','#30b6b5','1'],['할머니','99','김치 팀','식탁 머리','','','','','항상 하나 더 싸 주셨다.','누가 다 먹었지?','#ed4750','#ffbd44','6'],['WWWWWWWWWWWWWWWW','10','WWWWWWWWWWWWWWWWWW','WWWWWWWWWWWWWWWWWWWW','W'*26,'W'*26,'W'*26,'W'*26,'W'*140,'W'*48,'#000000','#ffffff','4'],['jo','0','x','y','','','','','z','?','#88ccee','#ffbd44','7'])]; q.close()
    for x in u:
        q=k.new(x,wait=700)
        for _ in range(5): q.locator('#go').tap(); q.wait_for_timeout(1050 if _==0 else 620)
        k.shot(q); q.locator('#go').tap(); q.wait_for_timeout(700); k.shot(q); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/pack/you/')): q=k.new(x,wait=700); print(name,q.locator('#say').inner_text()); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/pack/try-{eng}-{w}.jpg',600,9); k.b.close()
