import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/platform/'
say=lambda g:g.locator('#say').inner_text().replace('\n',' / '); info=lambda g:g.locator('footer').inner_text(); btns=lambda g:[b.inner_text() for b in g.locator('body>button').all() if b.is_visible()]
def rub(g,n=3):
    b=g.locator('body>canvas').bounding_box(); X=lambda f:b['x']+b['width']*f; y=b['y']+b['height']*.55
    if eng=='chrome':
        k.touch(g,'Start',X(.3),y)
        for a in range(n):
            for f in (.4,.5,.6,.7,.6,.5,.4,.3): k.touch(g,'Move',X(f),y); g.wait_for_timeout(34)
        k.touch(g,'End')
    else:
        for a in range(n): g.locator('#go').tap(); g.wait_for_timeout(160)
def end(g):
    for _ in range(280):
        if g.locator('#go').inner_text()=='again': return
        g.wait_for_timeout(120)
    print('never ended')
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/platform/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),say(g),btns(g)); g.locator('#go').tap(); t=0
    for at in (1700,3300,5400,6750,8900):
        g.wait_for_timeout(max(0,at-t)); t=at; k.shot(g)
    rub(g); k.shot(g); g.wait_for_timeout(700); print('waving:',say(g),btns(g)); end(g); k.shot(g); print('end:',say(g),btns(g)); g.locator('#read').tap(); g.wait_for_timeout(500); print('words:',g.locator('#bigger p').inner_text().replace('\n',' / ')); g.locator('#bigger button').tap(); g.wait_for_timeout(200)
    g.locator('#reply').tap(); g.wait_for_timeout(300); s=k.copied(g); print(info(g),len(s)); g.close(); q=k.new(s); k.shot(q); print('back:',say(q),btns(q)); q.locator('#go').tap(); q.wait_for_timeout(2600); k.shot(q); q.wait_for_timeout(1800); k.shot(q); end(q); print('   ',say(q),btns(q)); q.close()
    g=k.new('/platform/',film=True); g.locator('#make').tap(); g.wait_for_timeout(300); d=g.locator('dialog:not(#bigger)'); k.shot(g); I=d.locator('form input'); print([o.inner_text() for o in d.locator('select').nth(0).locator('option').all()],[o.inner_text() for o in d.locator('select').nth(1).locator('option').all()])
    I.nth(0).fill('juniper'); I.nth(1).fill('alex'); d.locator('select').nth(0).select_option(label='teal'); d.locator('select').nth(1).select_option(label='felt'); d.locator('textarea').fill('THIS SIGN IS MUCH TOO LONG TO HOLD UP'); I.nth(2).fill('the kettle’s been told. it’s devastated.'); g.locator('form button:not([type])').tap(); g.wait_for_timeout(150); print('long sign:',info(g)); d.locator('textarea').fill('YOUR HAT\nIS ON\nTHE DOG\nCOME BACK\nFOR IT'); k.shot(g); g.locator('#try').tap(); g.wait_for_timeout(6900); k.shot(g); print('trying:',say(g)); g.locator('#make').tap(); g.wait_for_timeout(300)
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','footer')
    g.locator('form button:not([type])').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close(); q=k.new(l); k.shot(q); print('there:',say(q)); q.close()
    for n,a in enumerate((['أمل','سام',2,1,'نسيت\nالشاحن\nوأنا','البيت هادئ جدا بدونك.',0],['지우','민준',4,2,'충전기\n두고\n갔어','신발 두 켤레가 없으니 허전해.',0],['W'*16,'W'*16,3,0,'W'*15+'\n'+'W'*15+'\n'+'W'*14+'\n'+'W'*13,'W'*80,0],['jo','sam',0,0,'','',0])):
        q=k.new('/platform/',wait=150); u=q.evaluate("v=>location.origin+'/platform/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u,wait=500); q.locator('#go').tap(); q.wait_for_timeout(4200); k.shot(q); end(q); k.shot(q); print(len(u),say(q)[:70],btns(q)); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/platform/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
