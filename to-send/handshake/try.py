import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
say=lambda g:g.locator('#say').inner_text(); info=lambda g:g.locator('#status').inner_text(); nav=lambda g:[b.inner_text() for b in g.locator('nav button').all()]
def play(k,g,name=None,skin=None,miss=0):
    if name: g.locator('input:not(#link)').fill(name); g.locator('select').select_option(label=skin)
    g.wait_for_timeout(200); k.shot(g); g.locator('nav button').first.tap(); seen=''; missed=0
    for _ in range(900):
        s=say(g); b=g.locator('#hit')
        if s!=seen and s: seen=s; 'fixing' in s and k.shot(g); 'double' in s and (g.wait_for_timeout(500),k.shot(g),g.wait_for_timeout(1500),k.shot(g))
        if g.locator('nav button').count()>1: break
        if b.count() and b.inner_text()=='tap!':
            if missed<miss: missed+=1; g.wait_for_timeout(700); continue
            try: b.tap(timeout=400)
            except Exception: pass
            k.S and len(k.S)<30 and k.shot(g)
        g.wait_for_timeout(30)
    print('  learned it:',say(g),nav(g)); k.shot(g)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/handshake/',film=True); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),say(g),nav(g)); g.locator('nav button').first.tap(); g.wait_for_timeout(150); print('no name:',info(g))
    g.locator('input:not(#link)').fill('W'*19); g.locator('nav button').first.tap(); g.wait_for_timeout(100); print('too long:',info(g)); g.locator('input:not(#link)').fill('jo'); g.locator('select').select_option(label='copper'); g.wait_for_timeout(200); k.shot(g); g.locator('nav button').first.tap(); g.wait_for_timeout(300); k.shot(g); print(say(g),len(nav(g)))
    for m,d in (('high slap',700),('fist bump',900),('elbow',650)): g.locator('nav button',has_text=m).first.tap(); g.wait_for_timeout(d if m!='elbow' else 500)
    k.shot(g); print(say(g),nav(g)); g.locator('nav button',has_text='send it').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l),l[:60])
    q=k.new(l); print('theirs:',say(q),nav(q)); play(k,q,'sam','deep',miss=1); q.locator('nav button',has_text='add one').tap(); q.wait_for_timeout(250); q.locator('nav button',has_text='spin').tap(); q.wait_for_timeout(500); k.shot(q); print(say(q)); q.locator('nav button',has_text='send it').tap(); q.wait_for_timeout(300); l2=k.copied(q); print(len(l2)); q.close()
    q=k.new(l2,film=True); print('back:',say(q),nav(q),'name asked:',q.locator('section').is_visible()); play(k,q)
    if film: q.locator('nav button',has_text='add one').tap(); q.wait_for_timeout(200); q.locator('nav button',has_text='explode').tap(); q.wait_for_timeout(400); k.film(q,'nav button:nth-child(3)',f'/home/claude/work/handshake/v-{eng}.mp4','#status')
    else: q.locator('nav button',has_text='again').tap(); q.wait_for_timeout(300)
    q.close()
    for i,(a,b,m) in enumerate(((['أمل',4],['سام',7],'0g1g2g3g4g5g'),(['지우',0],['민준',8],'6g7g8g9g0g'),(['W'*18,5],['W'*18,6],'0b1c2d3e4f5g6h7i8j9k0l1m'),(['jo',1],None,'9v9v9v'))):
        q=k.new('/handshake/',wait=100); u=q.evaluate("v=>location.origin+'/handshake/you/#'+GIFT.write(v)",[a,b,20000,m]); q.close(); q=k.new(u,wait=700); k.shot(q); print(len(u),say(q)[:110],nav(q))
        if i==2:
            q.locator('nav button',has_text='no beat').tap()
            for _ in range(12): q.wait_for_timeout(420); q.locator('#hit').count() and q.locator('#hit').tap()
            q.wait_for_timeout(2600); k.shot(q); q.wait_for_timeout(9500); print('  twelve, no beat:',say(q)[:90],nav(q)); k.shot(q); q.locator('nav button',has_text='dance card').is_enabled() and None
            with q.expect_download() as d: q.locator('nav button',has_text='dance card').tap()
            d.value.save_as(f'/home/claude/work/handshake/card-{eng}.png'); print('  card',Image.open(f'/home/claude/work/handshake/card-{eng}.png').size)
        q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/handshake/you/')): q=k.new(x,wait=600); print(name,say(q),nav(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/handshake/try-{eng}-{w}.jpg',600,8); k.b.close()
