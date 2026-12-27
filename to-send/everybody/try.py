import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3])
st=lambda g:(g.locator('#name').inner_text() if g.locator('#pile').is_visible() else 'END '+g.locator('#end p').inner_text(),g.locator('#action').text_content(),g.locator('#status').inner_text()[:80],[b.inner_text() for b in g.locator('article button').all() if b.is_visible()][1:])
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/everybody/',wait=900); g.on('dialog',lambda d:(print('asks:',d.message),d.accept())); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),g.locator('#sample').inner_text(),'|',g.locator('#privacy').inner_text(),'|',g.evaluate('localStorage.length'))
    print('line',g.locator('#line').input_value(),'| gifts',[o.inner_text() for o in g.locator('#gift option').all()]); g.locator('#names').fill('juniper, alex\nأمل\nsam\njo and the twins from next door upstairs\nsam'); g.wait_for_timeout(200); k.shot(g); print('button:',g.locator('#stack').inner_text(),'| warn:',g.locator('#warn').inner_text()); g.locator('#who').tap(); g.wait_for_timeout(100); print('next name:',g.locator('#sample').inner_text())
    g.locator('#stack').tap(); g.wait_for_timeout(500); k.shot(g); print('pile:',st(g)); g.locator('#personal').tap(); g.wait_for_timeout(300); k.shot(g); g.locator('#one').fill('juniper, you were right about the canoe. happy new year.'); g.locator('#keep').tap(); g.wait_for_timeout(200); print(g.locator('#note').inner_text()); L=[]
    for i in range(3):
        g.locator('#env').tap(); g.wait_for_timeout(500); L.append(k.copied(g)); print('sent:',st(g),len(L[-1] or '')); 
        if i==0: k.shot(g)
        g.locator('#env').tap(); g.wait_for_timeout(900)
    k.shot(g); g.locator('#skip').tap(); g.wait_for_timeout(300); print('after a skip:',st(g)); g.reload(); g.wait_for_timeout(700); print('reloaded:',st(g)); k.shot(g)
    for _ in range(8):
        if not g.locator('#pile').is_visible(): break
        g.locator('#env').tap(); g.wait_for_timeout(500); g.locator('#env').tap(); g.wait_for_timeout(800)
    k.shot(g); print('end:',st(g)[0],'| again',g.locator('#again').is_visible()); g.locator('#edit').tap(); g.wait_for_timeout(200)
    out=[]
    for i,t in enumerate([o.inner_text() for o in g.locator('#gift option').all()]):
        g.locator('#gift').select_option(index=i); g.wait_for_timeout(150); out.append((t,g.locator('#peek').get_attribute('href'),g.locator('#warn').inner_text(),g.locator('#peek img').evaluate('e=>e.complete&&e.naturalWidth')))
    for t,u,x,im in out:
        if not u: print(t,'NO LINK',x); continue
        q=k.new(u.replace('https://pointcast.xyz',B),wait=1500); b=q.locator('body').inner_text().replace('\n',' ')[:110]; print(t,'| picture',im,'|',x,'|','MISSING' if 'missing' in b else 'opens','|',b); k.shot(q); q.close()
    q=k.new(L[2],wait=1200); print('third one opens:',q.locator('body').inner_text().replace('\n',' ')[:120]); q.close()
    g.locator('#forget').tap(); g.wait_for_timeout(900); print('forgotten:',g.evaluate('localStorage.length'),repr(g.locator('#names').input_value())); print('errors',k.er); k.sheet(f'/home/claude/work/everybody/try-{eng}-{w}.jpg',600,9); k.b.close()
