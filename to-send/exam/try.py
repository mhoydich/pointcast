import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
say=lambda g:g.locator('#say').inner_text().replace('\n',' / '); nav=lambda g:[b.inner_text() for b in g.locator('nav>button').all()]; tap=lambda g,t:g.locator('nav>button',has_text=t).first.tap(); info=lambda g:g.locator('footer div[role=status]').inner_text()
def sit(g,picks,name=None,look=()):
    for i,j in enumerate(picks):
        g.locator('main button').nth(j).tap(); g.wait_for_timeout(330)
        if i in look: k.shot(g)
        g.wait_for_timeout(700)
    if name is not None: g.locator('#name').fill(name)
def marked(g,look=()):
    seen=0
    for n in range(200):
        g.wait_for_timeout(120); s=say(g)
        if 'now you sit mine' in ' '.join(nav(g)): return
        if n in look: k.shot(g)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/exam/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),say(g),nav(g)); sit(g,[2,0],None,(0,)); tap(g,'back'); g.wait_for_timeout(200); print('back:',say(g),nav(g)); g.locator('main button').nth(1).tap(); g.wait_for_timeout(1000); sit(g,[0,2,0]); print('all answered:',say(g)[:60],nav(g)); tap(g,'hand in'); g.wait_for_timeout(200); print('no name:',say(g)); g.locator('#name').fill('jo'); g.wait_for_timeout(150); k.shot(g); tap(g,'hand in'); marked(g,(6,12,20,30,42)); k.shot(g); print('graded:',say(g),nav(g)); tap(g,'see marks'); g.wait_for_timeout(250); k.shot(g); print(say(g)); tap(g,'next'); g.wait_for_timeout(200); print(say(g)); g.close()
    g=k.new('/exam/',film=True); g.locator('#make').tap(); g.wait_for_timeout(300); d=g.locator('dialog:not(#bigger)'); k.shot(g); f=d.locator('fieldset'); print('sheets',f.count(),'starters',f.nth(0).locator('select').nth(0).locator('option').count())
    Q=[('what do i order when i’m not hungry?','nothing','your fries','soup',2,0,'they’re better.',''),('the song i turn up','abba','the shipping forecast','whatever’s on',3,2,'','close. so close.'),('what will i never lend?','my car','the good scissors','a book',2,0,'they’re FABRIC scissors.','you still have two of mine.')]
    d.locator('input').first.fill('jo')
    for i,q in enumerate(Q):
        for j in range(4): f.nth(i).locator('input').nth(j).fill(q[j])
        f.nth(i).locator('input').nth(4).fill(q[6]); f.nth(i).locator('input').nth(5).fill(q[7]); f.nth(i).locator('select').nth(1).select_option(index=q[4]); f.nth(i).locator('select').nth(2).select_option(index=q[5])
    k.shot(g); g.locator('#add').tap(); print('four:',f.count()); f.nth(3).locator('button').tap(); print('three:',f.count())
    if film: k.film(g,'#film',f'/home/claude/work/exam/v-blank-{eng}.mp4','footer div[role=status]')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close()
    q=k.new(l,film=True); print('there:',say(q),nav(q)); sit(q,[1,1,0],'sam'); tap(q,'hand in'); marked(q); k.shot(q); print('graded:',say(q),nav(q))
    if film: k.film(q,'#film',f'/home/claude/work/exam/v-{eng}.mp4','footer div[role=status]')
    q.locator('#send').tap(); q.wait_for_timeout(300); l2=k.copied(q); print(info(q),len(l2)); tap(q,'now you sit mine'); q.wait_for_timeout(300); d=q.locator('dialog:not(#bigger)'); print('turned round:',d.locator('input').first.input_value()); f=d.locator('fieldset')
    for i,x in enumerate(Q):
        for j in range(4): f.nth(i).locator('input').nth(j).fill(x[j])
        f.nth(i).locator('select').nth(1).select_option(index=1)
    q.locator('#send').tap(); q.wait_for_timeout(300); l3=k.copied(q); print('mine:',len(l3)); q.close()
    q=k.new(l2); k.shot(q); print('marked paper comes back:',say(q),nav(q)); 
    if eng=='chrome': q.pdf(path='/home/claude/work/exam/print.pdf',format='Letter')
    q.close(); q=k.new(l3); print('their turn:',say(q)); sit(q,[0,0,1],None); print('name there already:',q.locator('#name').input_value()); tap(q,'hand in'); marked(q); k.shot(q); print('both grades:',say(q)); q.close()
    ar=['أمل','',[['ماذا أطلب؟','شاي','قهوة','ماء',0,'صح.'],['أغنيتي؟','قديمة','جديدة','لا أحد يعرف',4],['ماذا أخبئ؟','الهدايا','المفاتيح','نفسي',2]],'',[]]; ko=['지우','',[['뭘 시킬까?','감자튀김','국','아무거나',0,'역시.'],['내 노래는?','옛날 노래','새 노래','조용한 거',1],['절대 안 빌려주는 건?','가위','책','양말',2]],'',[]]; wide=['W'*16,'',[['W'*48,'W'*26,'M'*26,'W'*26,3,'W'*38,'M'*38] for _ in range(5)],'',[]]
    for a,n in ((ar,'سام'),(ko,'민준'),(wide,'M'*16)):
        q=k.new('/exam/',wait=150); u=q.evaluate("v=>{const b=structuredClone(v);b[2].forEach((r,i)=>r[4]^=37+i*13+r[0].length%31);return location.origin+'/exam/you/#'+GIFT.write(b)}",a); q.close(); q=k.new(u,wait=600); k.shot(q); sit(q,[0]*len(a[2]),n); tap(q,'hand in'); marked(q,(10,)); k.shot(q); print(len(u),say(q)[:110]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/exam/you/')): q=k.new(x,wait=600); print(name,say(q)[:70]); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/exam/try-{eng}-{w}.jpg',600,8); k.b.close()
