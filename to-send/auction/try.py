import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/auction/'
say=lambda g:g.locator('#say').inner_text(); info=lambda g,s:g.locator(s+' [role=status]').inner_text()
def sold(g,n=120):
    for _ in range(n):
        if g.locator('#reply').is_visible(): return True
        g.wait_for_timeout(100)
    print('never sold',say(g))
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/auction/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),say(g),g.locator('#bid').inner_text()); s=[]
    g.locator('#bid').tap(); g.wait_for_timeout(450); k.shot(g); g.wait_for_timeout(1300); s.append(say(g)); g.locator('#bid').tap(); g.wait_for_timeout(1700); s.append(say(g)); g.locator('#jump').tap(); print(s,g.locator('#bid').inner_text())
    for i in range(7): g.wait_for_timeout(800); s.append(say(g)); k.shot(g)
    sold(g); g.wait_for_timeout(1200); k.shot(g); print(list(dict.fromkeys(s))); print('receipt:',repr(g.locator('article').inner_text())); g.locator('#reply').tap(); g.wait_for_timeout(200); print('no name:',info(g,'section')); g.locator('#name').fill('juniper'); g.wait_for_timeout(200)
    if eng=='chrome': g.evaluate('()=>{window.print=()=>{}}'); g.locator('#print').tap(); g.wait_for_timeout(200); open(O+f'print-{w}.pdf','wb').write(g.pdf(format='Letter')); print('paper:',[x for x in subprocess.run(['pdfinfo',O+f'print-{w}.pdf'],capture_output=True,text=True).stdout.split('\n') if 'Pages' in x])
    g.locator('#reply').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g,'section'),len(l)); g.close(); q=k.new(l,wait=1500); k.shot(q); print('back:',say(q),repr(q.locator('article').inner_text())[:160]); q.close()
    g=k.new('/auction/',film=True); g.locator('#make').tap(); g.wait_for_timeout(300); d=g.locator('dialog:not(#bigger)'); k.shot(g); print(d.locator('select').first.locator('option').count(),'lots'); d.locator('select').first.select_option(index=3); g.wait_for_timeout(100); print(d.locator('label input').first.input_value()); d.locator('label input').first.fill('one extraordinarily large congratulations cake'); d.locator('textarea').fill('must be shared. grandmother has already seen it and she disapproves of nothing.'); d.locator('select').nth(1).select_option(index=1); d.locator('label input').nth(1).fill('sam'); g.wait_for_timeout(100); k.shot(g)
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','form [role=status]')
    d.locator('button:not([type])').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g,'form'),len(l)); g.close(); q=k.new(l); k.shot(q); q.locator('#jump').tap(); q.wait_for_timeout(200); q.locator('#read').tap(); q.wait_for_timeout(600); print('big:',repr(q.locator('#bigger p').inner_text())); q.locator('#bigger button').tap(); sold(q); q.wait_for_timeout(900); k.shot(q); q.close()
    for a in (['يوم سبت كامل','يوم كامل يا أمل. بدون هاتف.',2,'سام'],['토요일 하루','지우가 고르는 걸로. 다 좋아.',0,'민'],['W'*50,'W'*80,4,'W'*18]):
        q=k.new('/auction/',wait=200); u=q.evaluate("v=>location.origin+'/auction/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u,wait=600); q.locator('#bid').tap(); q.wait_for_timeout(500); k.shot(q); print(len(u),say(q)[:60]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/auction/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
