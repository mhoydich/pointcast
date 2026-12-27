import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
import datetime
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#go').inner_text() if g.locator('#go').is_visible() else '-',g.locator('#say').inner_text()[:60],[b.inner_text() for b in g.locator('nav button').all() if b.is_visible()])
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/overdue/',film=True,wait=900); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); g.locator('#go').tap(); g.wait_for_timeout(1300); k.shot(g); g.wait_for_timeout(5200); k.shot(g); print('out:',st(g)); print('card:',g.locator('article').text_content()[:300]); D=(datetime.date.today()-datetime.date(2024,10,3)).days; print('days',D,str(D) in g.locator('article').text_content())
    g.locator('#read').tap(); g.wait_for_timeout(300); k.shot(g); g.locator('#make').tap(); g.wait_for_timeout(300); s=g.locator('dialog select'); print(s.locator('option').count(),'ready'); s.select_option(index=3); F=lambda n:g.locator('dialog section label').filter(has_text=n).locator('input').first; F('who has it').fill('juniper'); g.locator('dialog input[type=checkbox]').check(); F('library').fill('the porch at sam’s'); k.shot(g)
    if film: k.film(g,'#film',f'/home/claude/work/overdue/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    def answer(u,stamp,text,shot=True):
        q=k.new(u,wait=800); q.locator('#go').tap(); q.wait_for_timeout(400); q.locator('#go').tap(); q.wait_for_timeout(300); print('  opens:',st(q)); q.locator('nav button').filter(has_text=stamp).tap(); q.wait_for_timeout(200); r=q.locator('canvas').bounding_box(); q.touchscreen.tap(r['x']+r['width']*.42,r['y']+r['height']*.7); q.wait_for_timeout(500)
        if shot: k.shot(q)
        print('  stamped:',st(q)); q.locator('#go').tap(); q.wait_for_timeout(300); q.locator('#reply input').fill(text); 
        if shot: k.shot(q)
        q.locator('#send').tap(); q.wait_for_timeout(300); x=k.copied(q); q.close(); return x
    a=answer(l+'.','on its way','sunday, with pie'); print('back',len(a)); b=answer(a,'very funny','you said that in october',False); c=answer(b,'renewed','the pie fell',False); d=answer(c,'forgiven','come anyway'); print('round four',len(d))
    q=k.new(d,wait=800); q.locator('#go').tap(); q.wait_for_timeout(300); q.locator('#go').tap(); q.wait_for_timeout(400); k.shot(q); print('end:',q.locator('article').inner_text().replace('\n',' / ')[:400]); q.close()
    q=k.new('/overdue/',wait=300); u=[q.evaluate("v=>location.origin+'/overdue/you/#'+GIFT.write(v)",v) for v in (['السلم القصير','أمل','2025-12-25','مقعد عند النافذة','مكتبة المطبخ','الستائر تنتظر.'],['the short ladder','sam',(datetime.date.today()-datetime.timedelta(days=1)).isoformat(),'a window seat','jo','x'])]; q.close()
    for x in u: q=k.new(x,wait=700); q.locator('#go').tap(); q.wait_for_timeout(300); q.locator('#go').tap(); q.wait_for_timeout(400); k.shot(q); print(q.locator('article').text_content()[:120]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/overdue/you/')): q=k.new(x,wait=700); print(name,q.locator('#bad').inner_text()); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/overdue/try-{eng}-{w}.jpg',600,9); k.b.close()
