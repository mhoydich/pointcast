import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
lab=lambda g:g.locator('#label').inner_text().replace('\n',' / '); info=lambda g:g.locator('form div[role=status]').inner_text(); btns=lambda g:[b.inner_text() for b in g.locator('body>button').all() if b.is_visible()][:6]
def hang(g,i,obj,sty,*t):
    d=g.locator('section>div').nth(i); d.locator('select').nth(0).select_option(label=obj); d.locator('select').nth(1).select_option(label=sty)
    for j,x in enumerate(t): d.locator('input').nth(j).fill(x)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/museum/',film=True); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),lab(g),btns(g)); g.locator('#go').tap(); g.wait_for_timeout(380); k.shot(g); g.wait_for_timeout(700); k.shot(g); print(lab(g),btns(g)); g.locator('#label').tap(); g.wait_for_timeout(250); k.shot(g); print('big:',g.locator('#bigger p').inner_text().replace('\n',' / ')); g.wait_for_timeout(450); g.locator('#bigger button').tap(); g.wait_for_timeout(200)
    b=g.locator('body>canvas').bounding_box(); g.touchscreen.tap(b['x']+b['width']*.5,b['y']+b['height']*.3); g.wait_for_timeout(600); print('tap the picture:',g.locator('#bigger').is_visible()); g.locator('#bigger button').tap(); g.wait_for_timeout(200); g.touchscreen.tap(b['x']+b['width']*.12,b['y']+b['height']*.68); g.wait_for_timeout(700); k.shot(g); g.wait_for_timeout(2500)
    for i in range(3): k.drag(g,[(b['x']+b['width']*(.85-.09*j),b['y']+b['height']*.5) for j in range(9)]); g.wait_for_timeout(1000); k.shot(g); print('walked:',lab(g),btns(g))
    g.locator('#prev').tap(); g.wait_for_timeout(1000)
    with g.expect_download() as d: g.locator('#pic').tap()
    d.value.save_as(f'/home/claude/work/museum/keep-{eng}.png'); print('postcard',Image.open(f'/home/claude/work/museum/keep-{eng}.png').size)
    g.locator('#make').tap(); g.wait_for_timeout(300); g.locator('#send').tap(); g.wait_for_timeout(150); print('empty:',info(g)); hang(g,0,'car','modern','the door that never matched','2014','steel, tape, one good summer.','sam'); g.locator('#add').tap(); hang(g,1,'noodles','oil','every single thursday','2019','flour, water, gossip.','jo'); g.wait_for_timeout(200); k.shot(g); g.locator('#add').tap(); hang(g,2,'ladder','miniature','borrowed','2021','wood. still not returned.','sam')
    if film: k.film(g,'#film',f'/home/claude/work/museum/v-{eng}.mp4','form div[role=status]')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close()
    q=k.new(l); print('there:',lab(q)); 
    for _ in range(4): q.locator('#go').tap(); q.wait_for_timeout(950)
    k.shot(q); print('the empty one:',lab(q),btns(q)); q.locator('#go').tap(); q.wait_for_timeout(300); hang(q,0,'dog','marble','he knew','2020','dog.','juniper'); q.wait_for_timeout(150); k.shot(q); q.locator('#send').tap(); q.wait_for_timeout(300); l2=k.copied(q); print(len(l2)); q.close(); q=k.new(l2)
    for _ in range(4): q.locator('#go').tap(); q.wait_for_timeout(950)
    k.shot(q); print('back, with one more:',lab(q)); q.close()
    full=[[i,i%4,('W'*32),'W'*4,'W'*42,'W'*18] for i in range(8)]
    for a in ([[10,2,'العشاء','٢٠٢٠','ماء، ملح، وكلام كثير.','أمل']],[[6,1,'우리 강아지','2022','털, 사랑.','지우']],full):
        q=k.new('/museum/',wait=150); u=q.evaluate("v=>location.origin+'/museum/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u,wait=500); q.locator('#go').tap(); q.wait_for_timeout(1000); k.shot(q); print(len(u),lab(q)[:120])
        if len(a)==8:
            for _ in range(8): q.locator('#go').tap(); q.wait_for_timeout(900)
            k.shot(q); print('full:',lab(q),btns(q))
        q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/museum/you/')): q=k.new(x,wait=600); print(name,q.locator('#bad').inner_text()); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/museum/try-{eng}-{w}.jpg',600,8); k.b.close()
