"""the main way through each of this week's pages, with pictures. python3 tour.py NAME chrome|webkit [film] [W H]"""
import sys,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
name,eng=sys.argv[1:3]; film='film' in sys.argv; n=[int(x) for x in sys.argv if x.isdigit()]; w,h=(n+[390,844])[:2] if len(n)>1 else (390,844); O=f'/home/claude/work/{name}/'
T=lambda g,s='main': re.sub(r'\s*\n\s*',' / ',g.locator(s).first.inner_text()).strip()
OLD='v2_'+__import__('base64').urlsafe_b64encode('["mo","sam",[0,1],0,"hi"]'.encode()).decode().rstrip('=')+'_end'
def vis(g): return [ (b.get_attribute('id') or '')+':'+b.inner_text().replace('\n',' ')[:26] for b in g.locator('button').all() if b.is_visible()][:22]
def look(g,tag,ms=700,s='main',cut=330): g.wait_for_timeout(ms); k.shot(g); print(f'{tag}: {T(g,s)[:cut]}')
def maybe(g,s,ms=350):
    if g.locator(s).count() and g.locator(s).first.is_visible(): tap(g,s,ms)
def tap(g,s,ms=350,i=0):
    e=g.locator(s).nth(i); e.scroll_into_view_if_needed(timeout=3000); e.tap(timeout=5000); g.wait_for_timeout(ms)
def fill(g,s,v,i=0): e=g.locator(s).nth(i); e.fill(v); g.wait_for_timeout(80)
def link(g,s='#send'): tap(g,s,500); l=k.copied(g); print('  link',len(l or ''),(l or '')[:56]); return l
def reel(g,s='#film',st='#status'):
    if film: k.film(g,s,O+f'v-{eng}.mp4',st)
def elephant():
    a=k.new('/elephant/',film=film); look(a,'home',900); tap(a,'#make'); fill(a,'#fields input','the cake'); 
    if a.locator('#fields input').count()>1: fill(a,'#fields input','mo’s blue coat',1)
    fill(a,'#due','thursday'); look(a,'maker',300,'#maker'); l=link(a); reel(a); tap(a,'.back') if a.locator('#maker .back').is_visible() else None; look(a,'after making',400)
    b=k.other().new(l); look(b,'they open it',2500); tap(b,'#walk',3500) if b.locator('#walk').is_visible() else None; look(b,'she comes',500); print(vis(b)); tap(b,'#single',1200); look(b,'one untied'); 
    if b.locator('#single').is_visible(): tap(b,'#single',1200); look(b,'two untied')
    if b.locator('#return').is_visible(): l2=link(b,'#return'); c=k.new(l2); look(c,'comes back',2500)
def leftbehind():
    a=k.new('/leftbehind/',film=film); look(a,'home',900); fill(a,'#what','umbrella'); fill(a,'#owner','mo'); a.keyboard.press('Tab'); look(a,'made',500); l=link(a); reel(a,'#reel')
    b=k.other().new(l); look(b,'they open it',1800); print(vis(b)); tap(b,'#coming'); fill(b,'#date','thursday after lunch'); k.shot(b); l2=link(b,'#plan button.primary'); c=k.new(l2); look(c,'comes back',1500)
    d=k.new('/leftbehind/'); fill(d,'#what','my pills'); d.keyboard.press('Tab'); look(d,'medicine',500)
def callme():
    a=k.new('/callme/',film=film); look(a,'home',900); fill(a,'#name','sam'); tap(a,'#quick button',i=2); look(a,'after dinner',400,cut=200); l=link(a); reel(a)
    b=k.other().new(l); look(b,'they open it',1500,cut=420); print(vis(b)); fill(b,'#name','mo'); tap(b,'#quick button',i=2); look(b,'theirs',600,cut=420)
    if b.locator('#agree').is_visible(): tap(b,'#agree',600); look(b,'agreed',500,cut=420); l2=link(b); c=k.new(l2); look(c,'comes back',1500,cut=420)
def swaps():
    a=k.new('/swaps/',film=film); look(a,'home',1200); tap(a,'#mine',1500); look(a,'mine',600)
    for i in range(7):
        if not a.locator('#step').is_visible(): break
        print('  step:',a.locator('#step').inner_text()); tap(a,'#step',2600); 
    look(a,'album',900); print(vis(a)); tap(a,'#desk',700); tap(a,'#other',700); look(a,'write',300); fill(a,'#to','mo'); fill(a,'#from','sam'); fill(a,'#line','this one looks like you at breakfast.'); k.shot(a); l=link(a); reel(a)
    b=k.other().new(l); look(b,'they open it',1800); print(vis(b))
    for i in range(7):
        if not b.locator('#step').is_visible(): break
        print('  step:',b.locator('#step').inner_text()); tap(b,'#step',2600)
        if i in (0,2): k.shot(b)
    look(b,'theirs',900)
def vase():
    a=k.new('/vase/',film=film); look(a,'home',1200); tap(a,'#new'); fill(a,'#name','gladys'); fill(a,'#first','sam'); look(a,'maker',300,'#maker'); tap(a,'#make button.primary',900); look(a,'home with it',900); print(vis(a))
    for i in range(9):
        if a.locator('#to').is_visible(): break
        q=[x for x in a.locator('#controls button').all() if x.is_visible() and 'thank' not in x.inner_text()]
        if not q: a.wait_for_timeout(1200); continue
        z=[x for x in q if x.inner_text() in ('put it there','that’s the one','pass it on')] or [q[min(1,len(q)-1)]]
        print('  ',z[0].inner_text(),'of',len(q)); z[0].scroll_into_view_if_needed(); z[0].tap(); a.wait_for_timeout(2600); k.shot(a)
    fill(a,'#to','mo'); fill(a,'#reason','you’ve got the shelf for it.'); k.shot(a); tap(a,'#forward button.primary',1500); look(a,'packed',500); l=link(a); reel(a)
    b=k.other().new(l); look(b,'they open it',1500); print(vis(b))
    for i in range(3):
        q=[x for x in b.locator('#controls button').all() if x.is_visible() and 'thank' not in x.inner_text()]
        if not q: break
        print('  ',[x.inner_text() for x in q]); q[0].scroll_into_view_if_needed(); q[0].tap(); b.wait_for_timeout(2600); k.shot(b)
    look(b,'theirs',400,cut=600); print(vis(b))
def guesswhat():
    a=k.new('/guesswhat/',film=film); look(a,'home',1200); maybe(a,'#make'); fill(a,'#news','we got the house!'); look(a,'news',500); l=link(a); reel(a)
    b=k.other().new(l); look(b,'they open it',1500); fill(b,'#guess','are you having a baby'); tap(b,'#play button',1400); look(b,'wrong',300); fill(b,'#guess','you got the house???'); tap(b,'#play button',3800); look(b,'right',900,cut=420); print(vis(b)); maybe(b,'#open',5200); look(b,'curtain',300,cut=420); print(vis(b)); tap(b,'#buttons button',700); l2=k.copied(b); print('  reply',len(l2)); c=k.new(l2); look(c,'comes back',1500,cut=420)
    d=k.new('/guesswhat/'); d.wait_for_timeout(600); maybe(d,'#make'); fill(d,'#news','the biopsy came back and it’s cancer'); look(d,'bad news',700)
def fieldguide():
    a=k.new('/fieldguide/',film=film); look(a,'home',1500,cut=500); tap(a,'#make',600); fill(a,'#who','Dad'); k.shot(a); b0=a.locator('#form button.primary').last; print('  button',b0.inner_text()); b0.scroll_into_view_if_needed(); k.shot(a); b0.tap(); look(a,'made',1500,cut=600); l=link(a); reel(a)
    b=k.other().new(l); b.wait_for_timeout(2500); k.shot(b); b.locator('#skip').is_visible() and tap(b,'#skip',700); look(b,'they read it',500,cut=500); print(vis(b)); tap(b,'#red',700); k.shot(b); print(vis(b))
def snowday():
    a=k.new('/snowday/',film=film); look(a,'home',1500); tap(a,'#make',500); fill(a,'#name','juniper'); a.locator('#film').scroll_into_view_if_needed(); k.shot(a); l=link(a,'#send'); reel(a,'#film','#progress')
    b=k.other().new(l); look(b,'they open it',1500,cut=600); b.locator('#keys button',has_text='read at my pace').tap(); b.wait_for_timeout(700); k.shot(b); print(vis(b))
    for i in range(20):
        if b.locator('#after').is_visible(): break
        q=[x for x in b.locator('#keys button').all() if x.is_visible()]; z=[x for x in q if re.search('next|sip|name|curtain|open|on',x.inner_text())] or q[:1]
        if not z: b.wait_for_timeout(900); continue
        print('  ',z[0].inner_text(),'·',b.locator('#caption').inner_text()[:110].replace('\n',' ')); z[0].scroll_into_view_if_needed(); z[0].tap(); b.wait_for_timeout(1300); i in (3,7,9) and k.shot(b)
    look(b,'after',2500,cut=900); r=b.locator('#answers button'); print('  answers',[x.inner_text() for x in r.all()]); r.first.scroll_into_view_if_needed(); k.shot(b); r.first.tap(); b.wait_for_timeout(700); l2=k.copied(b); print('  reply',len(l2 or ''),(l2 or '')[:60]); l2 and look(k.new(l2),'comes back',1500,cut=420)
def waitingroom():
    a=k.new('/waitingroom/',film=film); look(a,'home',1500,cut=420); tap(a,'#make',600); [fill(a,'#'+q,v) for q,v in (('who','mo'),('fish','gerald'),('food','cold pizza'),('skill','whistle with two fingers'),('love','the blue teapot'))]; tap(a,'#build button.solid',1200); look(a,'made',400,cut=400); l=link(a); reel(a)
    b=k.other().new(l); look(b,'they open it',1800,cut=600); m=b.locator('#rack button')
    for j in range(1,m.count()):
        m.nth(j).scroll_into_view_if_needed(); m.nth(j).tap(); b.wait_for_timeout(700); print('  ',j,T(b,'dialog[open]')[:200])
        for i in range(3):
            n=b.locator('dialog[open] button:visible').filter(has_text=re.compile('next page'))
            if not n.count(): break
            n.first.tap(); b.wait_for_timeout(350); print('      ',T(b,'dialog[open]')[20:330])
        j in (2,5) and k.shot(b); b.locator('dialog[open] button.close').first.tap(); b.wait_for_timeout(350)
    tap(b,'#pairs',900); k.shot(b); print('  pairs',T(b,'dialog[open]')[:160]); b.locator('dialog[open] button.close').first.tap(); b.wait_for_timeout(300); tap(b,'#reply',600); k.shot(b); print('  reply box',T(b,'dialog[open]')[:300]); b.locator('dialog[open] button.close').first.tap(); b.wait_for_timeout(300); tap(b,'header .door',1500); look(b,'the door',300,'body'); print(vis(b))
def helpmemove():
    a=k.new('/helpmemove/',film=film); look(a,'home',1500,cut=300); a.locator('button',has_text='plan my move').first.tap(); a.wait_for_timeout(700); k.shot(a); [fill(a,'#'+q,v) for q,v in (('when','saturday at ten'),('from','the third floor'),('to','the one with the garden'),('food','pizza'))]; [a.locator('#work button',has_text=t).first.tap() for t in ('gladys, the sofa','the plant','the kettle')]; a.wait_for_timeout(300); a.locator('#send').scroll_into_view_if_needed(); k.shot(a); l=link(a); reel(a)
    reps=[]
    for who,pick in (('mo',0),('mo',1),('ana',2)):
        b=k.other().new(l); b.wait_for_timeout(1200); who=='ana' or reps or look(b,'they open it',300,cut=700); print('  ',vis(b)[:12]); i=b.locator('input:visible'); print('   boxes',[(x.get_attribute('id'),x.get_attribute('type')) for x in i.all()]); i.count() and i.first.fill(who); q=[x for x in b.locator('#work button').all() if x.is_visible()]; q[min(pick,len(q)-1)].scroll_into_view_if_needed(); q[min(pick,len(q)-1)].tap(); b.wait_for_timeout(500); k.shot(b)
        g=b.locator('#send'); s2='#send' if g.is_visible() else None; r=link(b,s2) if s2 else None; r and reps.append(r); print('   status',b.locator('#error').inner_text(),b.locator('#status').inner_text())
    for r in reps: a.goto(r); a.wait_for_timeout(1500); look(a,'comes back',300,cut=420); print('  ',vis(a)[:12])
    k.shot(a)
def violin():
    a=k.new('/violin/',film=film); look(a,'home',900); print(vis(a)); tap(a,'#start',2500); look(a,'his seat',300); maybe(a,'#auto',1500); look(a,'he plays',2500); print(vis(a)); a.close(); a=k.new('/violin/',film=film); a.wait_for_timeout(900)
    tap(a,'#make'); fill(a,'#who','mo'); a.locator('#event').select_option(index=2); a.locator('input[name=sad]').nth(2).check(); a.locator('#last').select_option(index=2); look(a,'maker',300,'#maker',500); l=link(a); reel(a); maybe(a,'#close')
    b=k.other().new(l); look(b,'they open it',1500); print(vis(b)); tap(b,'#start',2600); look(b,'playing for them',200); maybe(b,'#auto',4000); look(b,'he plays',500); maybe(b,'#skip',1200); maybe(b,'#end',1500); look(b,'the end',4500); print(vis(b)); maybe(b,'#skip',800); look(b,'glasses off',2500)
    if b.locator('#reply').is_visible(): tap(b,'#reply'); b.locator('#response').select_option(index=3); look(b,'reply',200,'#maker'); l2=link(b); c=k.new(l2); look(c,'comes back',1500); maybe(c,'#start',3000); look(c,'the reply',800)
def portrait():
    a=k.new('/portrait/',film=film); look(a,'home',900); print(vis(a)); maybe(a,'#lift',2500); look(a,'unveiled',500); tap(a,'#make',500); look(a,'sitting',300)
    for i in range(9):
        if a.locator('#inscription').is_visible(): break
        bs=a.locator('#options button, #options label'); 
        if bs.count(): bs.nth(min(1,bs.count()-1)).tap()
        a.wait_for_timeout(160); 
        if i==2: look(a,'choosing',100)
        if a.locator('#next').is_visible(): tap(a,'#next',260)
    fill(a,'#inscription','lord mo of the sofa'); look(a,'the plaque',200); tap(a,'#next',900); look(a,'done',1500); print(vis(a)); l=link(a); reel(a); maybe(a,'#near',700); look(a,'closer',300); maybe(a,'#find',900); look(a,'the painter',300)
    b=k.other().new(l); look(b,'they open it',1500); tap(b,'#lift',3500); look(b,'the sheet comes off',500); print(vis(b)); tap(b,'#visit',400); fill(b,'#note','i look very rich'); look(b,'the book',200,'#book'); l2=link(b,'#reply'); 
    if l2: c=k.new(l2); look(c,'comes back',1500); maybe(c,'#lift',3500); look(c,'their words',500)
def lunchbox():
    a=k.new('/lunchbox/',film=film); look(a,'home',900); print(vis(a)); (tap(a,'#make',500) if a.locator('#make').is_visible() else None)
    for i in range(14):
        if a.locator('#out').is_visible(): break
        i1=a.locator('#controls input:visible, #controls textarea:visible')
        for j in range(i1.count()):
            t=i1.nth(j).get_attribute('type') or 'text'
            if t in('text',''): i1.nth(j).fill('mo' if j==0 else 'you’ll be fine. i cut the crusts off.')
        c=[b for b in a.locator('#controls button').all() if b.is_visible() and b.is_enabled()]
        if not c: break
        if i<9: look(a,f'packing {i} '+' '.join(x.inner_text()[:16].replace(chr(10),' ') for x in c[:9]),120,cut=160)
        go=[b for b in c if 'go' in (b.get_attribute('class') or '').split()]; pick=[b for b in c if b not in go and b.get_attribute('aria-pressed')=='false']
        if pick and i<8: pick[min(i%3,len(pick)-1)].tap(); a.wait_for_timeout(260)
        go=[b for b in a.locator('#controls button.go').all() if b.is_visible() and b.is_enabled() and 'large' not in b.inner_text()]
        if go: go[0].tap()
        a.wait_for_timeout(520)
    look(a,'packed',600); print(vis(a)); 
    if a.locator('#send').is_visible(): l=link(a); reel(a)
    else: l=None
    if l:
        b=k.other().new(l); look(b,'they open it',1500); print(vis(b))
        for i in range(8):
            c=[x for x in b.locator('#controls button').all() if x.is_visible() and x.is_enabled()]
            if not c: break
            c=[x for x in c if 'large letters' not in x.inner_text()]; q=[x for x in c if 'back to' in x.inner_text() or x.inner_text().strip()=='go back']
            if q and i%2: q[0].tap(); b.wait_for_timeout(500); continue
            if i>3: c=[x for x in c if 'napkin' not in x.inner_text()]
            if not c: break
            g=[x for x in c if 'go' in (x.get_attribute('class') or '').split()] or c[min(i//3,len(c)-1):]; print('  press',g[0].inner_text()[:40]); g[0].tap(); look(b,f'opened {i}',1500,cut=260)
        print(vis(b))
    z=k.new('/lunchbox/you/#'+OLD); look(z,'an old one',1500); print(z.url[:80])
def bt(g,s,ms=450):
    e=g.locator('dialog[open] button, button, summary, a').filter(has_text=s,visible=True).first; e.scroll_into_view_if_needed(timeout=3000); e.tap(timeout=5000); g.wait_for_timeout(ms)
def tooth():
    a=k.new('/tooth/',film=film); look(a,'home',1200); bt(a,'watch the visit',4000); k.shot(a); look(a,'the visit',7000); bt(a,'grown-ups') if a.locator('#desk').is_visible() else None; look(a,'desk',500); tap(a,'#enter',700); fill(a,'#first','mo'); k.shot(a); tap(a,'#prepare',900); look(a,'prepared',400,cut=700); l=link(a); reel(a)
    b=k.other().new(l); look(b,'they open it',2500); print(vis(b)); bt(b,'watch the visit',5000); look(b,'watching',6000); k.shot(b)
    if b.locator('#open').is_visible(): tap(b,'#open',900)
    look(b,'the receipt',900,cut=900); print(vis(b))
    if b.locator('#note').count() and b.locator('#note').is_visible(): fill(b,'#note','she had it in her hand the whole time'); bt(b,'send'); print('  back',(k.copied(b) or '')[:60]); k.shot(b)
def comehere():
    a=k.new('/comehere/',film=film); look(a,'home',1200); bt(a,'tag one person'); fill(a,'#from','sam'); fill(a,'#to','mo'); k.shot(a); bt(a,'under the sheet',200); bt(a,'the library',200); bt(a,'on wheels',200); bt(a,'practice the tap',900); k.shot(a); bt(a,'tap the shoulder',3800); look(a,'ready',400,cut=500); l=link(a); reel(a)
    b=k.other().new(l); look(b,'they open it',2200,cut=500); print(vis(b))
    for i in range(5):
        c=[x for x in b.locator('main button').all() if x.is_visible() and x.is_enabled() and (x.get_attribute('id') or '') not in ('ref','continue')]
        if not c or b.locator('#from').is_visible(): break
        print('  press',c[0].inner_text()[:50]); c[0].tap(); look(b,f'then {i}',3600,cut=420)
    print(vis(b))
    if b.locator('#base').is_visible(): tap(b,'#base',700); look(b,'on base',300,cut=420)
def pressplay():
    a=k.new('/pressplay/',film=film); look(a,'home',1200); bt(a,'try the countdown',2500); look(a,'practice',6000,cut=400); k.shot(a); a=k.new('/pressplay/',film=film); a.wait_for_timeout(900); tap(a,'#make'); fill(a,'#title','the one with the boat'); a.locator('#names input').nth(0).fill('sam'); a.locator('#names input').nth(1).fill('mo'); k.shot(a); bt(a,'in five minutes',200); tap(a,'#print',900); look(a,'my seat',300,cut=600); l=link(a); reel(a)
    b=k.other().new(l); look(b,'they open it',2000,cut=600); print(vis(b)); bt(b,'on the armrest',700); look(b,'armrest',300,'dialog[open]' if b.locator('dialog[open]').count() else 'main',cut=500)
def groundhog():
    a=k.new('/groundhog/',film=film); look(a,'home',1200); tap(a,'#knock',1800); k.shot(a); look(a,'he comes up',3600); k.shot(a); bt(a,'unroll the scroll',2500); look(a,'the scroll',400,cut=500); bt(a,'second opinion',2600) if a.locator('#other').is_visible() else None; look(a,'second opinion',300,cut=500)
    tap(a,'#make'); fill(a,'#who','mo'); fill(a,'#line','six more weeks of soup, and me on the phone every sunday'); k.shot(a); l=link(a); reel(a)
    b=k.other().new(l); look(b,'they open it',1800,cut=500); tap(b,'#knock',5200); look(b,'he saw them',300,cut=500); bt(b,'unroll the scroll',2500); look(b,'read it',300,cut=600); print(vis(b))
    if b.locator('#answer').is_visible(): tap(b,'#answer',600); look(b,'reply',300,cut=600)
    c=k.new('/groundhog/'); bt(c,'ask about tamales',900); look(c,'tamales',500,cut=500); tap(c,'#knock',5200); look(c,'about the tamales',300,cut=500)
def blanks():
    a=k.new('/blanks/',film=film); look(a,'home',1200); tap(a,'#pick',600); fill(a,'#author','sam'); k.shot(a); bt(a,'a museum audio guide',300); tap(a,'#make',900); look(a,'made',400,cut=700); print(vis(a)); l=link(a)
    b=k.other().new(l); look(b,'they open it',2000,cut=600); print(vis(b)); W=['a gravy boat','velvet','loudly','a wet umbrella','eleven','whistling','the good scissors','tuesday','plop','a small trombone']
    for i in range(16):
        q=b.locator('#work input:visible, #work textarea:visible')
        c=[x for x in b.locator('#desk button, #out button, #issue button').all() if x.is_visible() and x.is_enabled()]
        if q.count(): 
            print('  asked:',T(b,'#work')[:150]); q.first.fill(W[i%10])
        if not c: break
        go=[x for x in c if 'gold' in (x.get_attribute('class') or '') or 'go' in (x.get_attribute('class') or '').split() or 'primary' in (x.get_attribute('class') or '')] or c; 
        print('  press',go[0].inner_text()[:40]); go[0].tap(); b.wait_for_timeout(900); 
        if i in (0,1,7,8,9,10): k.shot(b)
        if b.locator('#all').count() and b.locator('#all').is_visible() or b.locator('#send').count() and b.locator('#send').is_visible(): break
    (bt(b,'all at once',900) if b.locator('#all').count() and b.locator('#all').is_visible() else None); look(b,'the story',1500,cut=1600); print(vis(b)); k.shot(b)
    if b.locator('#send').count() and b.locator('#send').is_visible(): l2=link(b); reel(b); c=k.new(l2); look(c,'comes back',2500,cut=1200); print(vis(c))
def staffpick():
    a=k.new('/staffpick/',film=film); look(a,'home',1500); tap(a,'#make',600); k.shot(a); [fill(a,'#'+q,v) for q,v in (('title','the lighthouse keeper'),('from','sam'),('reason','nothing happens for an hour and then everything does.'),('time','after twenty minutes'),('secret','the dog did it. THE DOG.'))]
    k.shot(a); l=link(a,'#send'); reel(a); print(a.evaluate("()=>[...document.querySelectorAll('[role=status],[role=alert]')].map(x=>x.innerText).filter(Boolean).join(' | ')"))
    if l:
        b=k.other().new(l); look(b,'they open it',1200); b.locator('#enter').is_visible() and tap(b,'#enter',4500); look(b,'the counter',500); b.locator('#skip').is_visible() and tap(b,'#skip',900); look(b,'the pick',600); print(vis(b)); tap(b,'#turn',900); k.shot(b)
with sync_playwright() as p:
    k=Kit(p,eng,w,h)
    try: globals()[name]()
    except Exception as e: print('STOPPED',str(e)[:400])
    print('errors',k.er); k.sheet(O+f'tour-{eng}-{w}.jpg',600,8); k.b.close()
