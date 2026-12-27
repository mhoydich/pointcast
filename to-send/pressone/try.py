import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
line=lambda g:g.locator('#line').inner_text(); key=lambda g,k:g.locator('main button').nth('123456789*0#'.index(k)+1)
def until(g,t,s=30000): g.wait_for_function("t=>document.querySelector('#line').textContent.includes(t)",arg=t,timeout=s)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/pressone/',film=True); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),repr(line(g)),'keys off:',key(g,'1').is_disabled(),'| voice offered',g.locator('#voice').is_visible())
    g.locator('#ear').tap(); g.wait_for_timeout(500); k.shot(g); until(g,'reached'); k.shot(g); until(g,'press 1'); print(repr(line(g))); g.wait_for_timeout(900); k.shot(g); key(g,'1').tap(); g.wait_for_timeout(90); k.shot(g); g.wait_for_timeout(900); print('1:',repr(line(g))); k.shot(g)
    for c in '9#*': key(g,c).tap(); g.wait_for_timeout(700); print(c+':',repr(line(g))); c=='#' and k.shot(g)
    key(g,'0').tap(); seen=[]
    for _ in range(700):
        t=line(g)
        if t and (not seen or seen[-1]!=t): seen.append(t); ('nobody' in t or 'number 3' in t) and k.shot(g)
        if 'how was your call' in t: break
        g.wait_for_timeout(100)
    print(' > '.join(seen)); k.shot(g); print('kept on the page:',g.locator('#note').inner_text()); key(g,'4').tap(); g.wait_for_timeout(600); print(repr(line(g))); g.locator('#post button').tap(); g.wait_for_timeout(100); print('no name:',g.locator('#post div').inner_text()); g.locator('#post input').first.fill('jo'); g.locator('#post button').tap(); g.wait_for_timeout(250); r=k.copied(g); print(len(r)); k.shot(g)
    g.locator('#make').tap(); g.wait_for_timeout(300); k.shot(g); D=g.locator('dialog[aria-label="your switchboard"]'); D.locator('select').select_option(label='family'); g.wait_for_timeout(100); I=D.locator('section input,section textarea'); I.nth(0).fill('juniper'); g.wait_for_timeout(60); print([x.input_value()[:30] for x in I.all()])
    if film: k.film(g,'#film',f'/home/claude/work/pressone/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(250); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l,wait=600); q.locator('#ear').tap(); until(q,'juniper'); print('there:',repr(line(q))); [q.wait_for_timeout(50)]; until(q,'press 2'); key(q,'2').tap(); q.wait_for_timeout(800); print(repr(line(q)),[b.inner_text() for b in q.locator('nav button').all()]); k.shot(q); q.locator('#ear').tap(); q.wait_for_timeout(200); print('hung up:',repr(line(q))); q.close()
    q=k.new(r,wait=600); q.locator('#ear').tap(); q.wait_for_timeout(1800); print('the rating:',repr(line(q))); k.shot(q); q.close()
    for a in (['أمل','وحشتيني. تعالي بكرة.','لتسمعي نكتة','النكتة نايمة. جربي تاني.'],['지우','네가 있어서 다행이야.','칭찬을 들으려면','오늘 양말이 완벽해요.'],['W'*20,'W'*100]+['W'*36,'W'*80]*4):
        q=k.new('/pressone/',wait=100); u=q.evaluate("v=>location.origin+'/pressone/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u,wait=500); q.locator('#ear').tap(); until(q,'press 1' if a[0]!='أمل' else 'press'); q.wait_for_timeout(300); key(q,'1').tap(); q.wait_for_timeout(900); k.shot(q); print(len(u),repr(line(q))[:80]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/pressone/you/')): q=k.new(x,wait=500); print(name,repr(q.locator('#bad').inner_text()),repr(line(q))); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/pressone/try-{eng}-{w}.jpg',600,8); k.b.close()
