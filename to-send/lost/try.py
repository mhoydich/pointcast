import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
say=lambda g:g.locator('#say').inner_text(); info=lambda g:g.locator('#info').inner_text(); btns=lambda g:[b.inner_text() for b in g.locator('body>button').all() if b.is_visible()]
def big(g,sel='#read'): g.locator(sel).tap(); g.wait_for_timeout(500); t=g.locator('#bigger p').inner_text().replace('\n',' / '); g.locator('#bigger button').tap(); g.wait_for_timeout(250); return t
def tear(g): g.locator('#go').tap(); g.wait_for_timeout(2500)
def scribble(g,s=0):
    c=g.locator('dialog section canvas'); c.scroll_into_view_if_needed(); g.wait_for_timeout(100); b=c.bounding_box()
    for a in range(3): k.drag(g,[(b['x']+b['width']*(.5+.2*math.cos(j*.7+a+s)),b['y']+b['height']*(.5+.32*math.sin(j*.7+a))) for j in range(12)],step=12); g.wait_for_timeout(500)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/lost/',film=True,wait=300); k.shot(g); g.wait_for_timeout(1300); k.shot(g); g.wait_for_timeout(1500); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),say(g),btns(g)); print('read:',big(g))
    b=g.locator('body>canvas').bounding_box(); pt=lambda x,y:(b['x']+x*b['width']/360,b['y']+y*b['height']/450); k.drag(g,[pt(208,350+j*8) for j in range(9)],step=30); g.wait_for_timeout(700); k.shot(g); g.wait_for_timeout(2000); k.shot(g); print('pulled one:',say(g),btns(g)); g.locator('#go').tap(); g.wait_for_timeout(2600); k.shot(g); print('another:',say(g),btns(g)); print('read:',big(g))
    if eng=='chrome':
        g.evaluate("()=>{window.print=()=>{window.__p=1;document.querySelector('article').childElementCount}}"); g.locator('#print').tap(); g.wait_for_timeout(300); open(f'/home/claude/work/lost/print-{w}.pdf','wb').write(g.pdf(format='Letter')); n=subprocess.run(['pdfinfo',f'/home/claude/work/lost/print-{w}.pdf'],capture_output=True,text=True).stdout; print('paper:',[l for l in n.split('\n') if 'Pages' in l or 'Page size' in l])
    g.locator('#found').tap(); g.wait_for_timeout(300); d=g.locator('dialog:not(#bigger)'); print('found:',d.locator('section').inner_text().replace('\n',' / ')[:120]); d.locator('section input').first.fill('at my place. i’ve made too much soup.'); scribble(g); d.locator('#send').scroll_into_view_if_needed(); k.shot(g); d.locator('#send').tap(); g.wait_for_timeout(300); s=k.copied(g); print(info(g),len(s)); g.close()
    q=k.new(s,wait=3800); k.shot(q); print('back:',say(q),btns(q)); print('  ',big(q)); q.close()
    g=k.new('/lost/',film=True); g.locator('#make').tap(); g.wait_for_timeout(300); d=g.locator('dialog:not(#bigger)'); k.shot(g); print(d.locator('small').inner_text()); I=d.locator('section input'); g.locator('#send').tap(); g.wait_for_timeout(150); print('empty:',info(g)); d.locator('section select').select_option(label='a running partner'); print(I.nth(0).input_value())
    I.nth(1).fill('turning left at the lake, claiming it was a shortcut'); I.nth(2).fill('coach'); I.nth(3).fill('half a banana'); d.get_by_role('button',name='a different line on each').tap(); g.wait_for_timeout(150); print('inputs',I.count())
    T=['sunday. ten. slowly.','i kept your hat.','the hill misses you.','nobody else laughs at mile two.','i’ll bring the banana.','we can walk it.','text me one word.','the dog asks, too.']
    for j,t in enumerate(T): I.nth(4+j).fill(t)
    scribble(g,1); k.shot(g); g.locator('#peek').scroll_into_view_if_needed(); g.locator('#peek').tap(); g.wait_for_timeout(500); k.shot(g)
    if film: k.film(g,'#film',f'/home/claude/work/lost/v-{eng}.mp4','#info')
    g.locator('#send').scroll_into_view_if_needed(); g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close()
    q=k.new(l,wait=3500); k.shot(q); seen=[]
    for _ in range(8): tear(q); seen.append(say(q))
    print('there:',len(set(seen)),'of 8 lines',seen[:3]); k.shot(q); q.close()
    X=[['صديق واحد','يضحك في الجزء الخطأ من الفيلم','يا','الكرسي الجيد',15,['احتفظت بمكانك.']],['친구 한 명','영화의 엉뚱한 장면에서 웃음','야','좋은 의자',7,['네 자리 맡아 뒀어.']],['W'*25,'W'*60,'W'*24,'W'*32,30,['W'*36]*8]]
    for a in X:
        q=k.new('/lost/',wait=150); u=q.evaluate("v=>location.origin+'/lost/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u,wait=3300); tear(q); k.shot(q); print(len(u),say(q)[:60]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/lost/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/lost/try-{eng}-{w}.jpg',600,8); k.b.close()
