import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/caption/'
info=lambda g:g.locator('[role=status]').inner_text(); hint=lambda g:g.locator('#hint').inner_text(); lines=lambda g:[a.inner_text().replace('\n',' / ') for a in g.locator('section article').all()]
def write(g,line,name): 
    if line: g.locator('textarea').fill(line)
    g.locator('form input').fill(name); g.locator('#seal').tap(); g.wait_for_timeout(700)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/caption/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),hint(g),'|',g.locator('canvas').get_attribute('aria-label')); g.locator('#send').tap(); g.wait_for_timeout(300); print('blank:',k.copied(g)); g.locator('#next').tap(); g.wait_for_timeout(800); k.shot(g); print('another:',g.url.split('/')[-1],g.locator('canvas').get_attribute('aria-label')); g.close()
    g=k.new('/caption/#7',film=True); g.locator('#seal').tap(); g.wait_for_timeout(150); print('empty:',info(g)); g.locator('textarea').fill('W'*95); g.wait_for_timeout(100); print('long:',info(g)); write(g,'it rained, and it turns out i’m not waterproof either.','jo'); k.shot(g); print('sealed:',lines(g),hint(g))
    with g.expect_download() as d: g.locator('#keep').tap()
    d.value.save_as(O+f'keep-{eng}.png'); print('picture',Image.open(O+f'keep-{eng}.png').size)
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','[role=status]')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l),'reads ahead' if 'waterproof' in l else 'nothing to read ahead'); g.locator('#open').tap(); g.wait_for_timeout(300); un=k.copied(g); g.close()
    q=k.new(un); k.shot(q); print('unsealed:',lines(q)); q.close()
    names=['sam','alex','juniper','mo','kit']; T=['do you have the receipt?','one careful owner.','the poles are in the lake.','it was a different bear.','i only slept in it once.']
    for n,(x,t) in enumerate(zip(names,T)):
        q=k.new(l); before=lines(q); (n==0 and k.shot(q)); write(q,t,x); n in (0,4) and k.shot(q)
        if n==0: print('there:',before,hint(q)[:60]) or print('turned over:',lines(q))
        b=q.locator('section button',has_text='vote').first; b.tap(); q.wait_for_timeout(300); v=info(q); q.locator('#send').tap(); q.wait_for_timeout(300); l=k.copied(q); n==4 and print('six:',lines(q),v,len(l)); q.close()
    q=k.new(l); print('a seventh:',hint(q),'textarea',q.locator('textarea').is_visible()); q.locator('form input').fill('jo'); q.locator('#seal').tap(); q.wait_for_timeout(600); k.shot(q); print('jo comes back:',lines(q)[0]); q.close()
    q=k.new(l); q.locator('form input').fill('eve'); q.locator('#seal').tap(); q.wait_for_timeout(200); print('a stranger:',info(q)); q.close()
    X=[[4,'أمل','قل آه.'],[2,'지우','장점은 부드럽다는 겁니다.'],[12,'M'*16,'W'*90]]
    for n,x,t in X:
        q=k.new(f'/caption/#{n}',wait=400); write(q,t,x); k.shot(q); q.locator('#open').tap(); q.wait_for_timeout(300); u=k.copied(q); print(len(u),lines(q)[0][:70]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/caption/you/')): q=k.new(x,wait=600); print(name,hint(q)[:60]); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
