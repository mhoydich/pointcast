import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
say=lambda g:g.locator('#say').inner_text().replace('\n',' / '); foot=lambda g:[b.inner_text() for b in g.locator('footer button').all() if b.is_visible()]; card=lambda g:[b.get_attribute('aria-label').split(', ',2)[-1] for b in g.locator('section button').all()]
def dab(g,*a):
    for i in a: g.locator('section button').nth(i).tap(); g.wait_for_timeout(260)
def keep(g,name):
    g.wait_for_timeout(500)
    with g.expect_download() as d: g.locator('#win').tap()
    d.value.save_as(f'/home/claude/work/bingo/{name}-{eng}.png'); print('picture',Image.open(f'/home/claude/work/bingo/{name}-{eng}.png').size)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/bingo/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),say(g),[b.inner_text() for b in g.locator('form button').all()]); g.locator('form button',has_text='near the dip').tap(); g.wait_for_timeout(300); k.shot(g); a=card(g); print(say(g),foot(g),a[:3],a[5]); dab(g,0,9,0); print('undone:',[b.get_attribute('aria-pressed') for b in g.locator('section button').all()].count('true')); dab(g,4,6); g.wait_for_timeout(200); k.shot(g); dab(g,7); g.wait_for_timeout(700); k.shot(g); print('line:',say(g),foot(g)); keep(g,'line'); g.locator('#more').tap(); g.wait_for_timeout(200); k.shot(g); print('going on:',say(g),foot(g)); g.reload(); g.wait_for_timeout(700); print('later:',say(g),foot(g),card(g)==a); dab(g,*[i for i in range(16) if i not in (4,5,6,7,9)]); g.wait_for_timeout(900); k.shot(g); print('all of it:',say(g),foot(g)); keep(g,'house')
    g.locator('#name').tap(); g.wait_for_timeout(200); g.locator('form>button').tap(); g.wait_for_timeout(100); g.locator('form input').fill('juniper'); g.locator('form>button').tap(); g.wait_for_timeout(300); k.shot(g); b_=card(g); print('another card:',b_!=a,sorted(set(b_)-set(a))[:2]); g.close()
    g=k.new('/bingo/',film=True); g.locator('#make').tap(); g.wait_for_timeout(300); d=g.locator('dialog:not(#bigger)'); k.shot(g); L=[o.inner_text() for o in d.locator('select option').all()]; print(L)
    for x in L[1:]:
        d.locator('select').select_option(label=x); n=[y for y in d.locator('textarea').input_value().split('\n') if y]; 
        if len(n)!=24 or max(map(len,n))>42: print('  odd:',x,len(n))
    d.locator('select').select_option(label='long car ride'); d.locator('input').first.fill('are we there'); d.locator('textarea').fill('one\ntwo'); d.locator('#send').tap(); g.wait_for_timeout(100); print('short list:',d.locator('div[role=status]').inner_text()); d.locator('select').select_option(label='airport'); g.wait_for_timeout(100); k.shot(g)
    if film: k.film(g,'#film',f'/home/claude/work/bingo/v-{eng}.mp4','dialog div[role=status]')
    d.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(d.locator('div[role=status]').inner_text(),len(l)); g.close()
    q=k.new(l); print('there:',say(q)); q.locator('form input').fill('sam'); q.keyboard.press('Enter'); q.wait_for_timeout(400); one=card(q); k.shot(q); q.close(); q=k.new(l); print('the same phone remembers:',card(q)==one); q.close()
    ar=[2,'وصلنا',['شاي في كأس','قطة على الكرسي','خالي يغني','ضوء أزرق','باب يصرخ','صورة للسقف','جدتي تفوز','ساعة متأخرة','أغنية مرتين','كعك بلا ملعقة','جار يطرق','أحد ينام','هاتف يرن','مفتاح ضائع','ضحك في المطبخ','عد تنازلي مبكر']]; ko=[3,'도착했다',['고양이가 먼저','엄마가 이겼다','시계가 틀렸다','사진은 천장','노래 두 번','과자 그릇','이모의 전화','아빠 춤','창문 열기','컵이 모자라','누가 잔다','옆집 환호','불꽃인가','양말 한 짝','한 숟갈 더','새해 인사']]; wide=[4,'W'*42,['W'*41+chr(97+i) for i in range(16)]]
    for n,a in (('أمل',ar),('지우',ko),('W'*20,wide)):
        q=k.new('/bingo/',wait=150); u=q.evaluate("v=>location.origin+'/bingo/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u,wait=500); q.locator('form input').fill(n); q.keyboard.press('Enter'); q.wait_for_timeout(300); dab(q,4,6,7); q.wait_for_timeout(700); k.shot(q); print(len(u),say(q)[:80]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/bingo/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/bingo/try-{eng}-{w}.jpg',600,8); k.b.close()
