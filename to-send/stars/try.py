import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/stars/'
say=lambda g:g.locator('#say').inner_text().replace('\n',' / '); info=lambda g:g.locator('#info').inner_text(); nav=lambda g:[b.inner_text() for b in g.locator('nav button').all()]; tap=lambda g,t:g.locator('nav button',has_text=t).first.tap()
def join(g,shots=False):
    if 'find it' in nav(g): tap(g,'find it'); g.wait_for_timeout(400); print('  found:',say(g))
    shots and k.shot(g)
    for n in range(12):
        if 'next star' not in nav(g): break
        tap(g,'next star'); g.wait_for_timeout(420); shots and n in (2,5) and k.shot(g)
    g.wait_for_timeout(1300)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/stars/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),say(g),nav(g),g.locator('header select').evaluate('e=>e.options[e.selectedIndex].text'),g.locator('header select option').count()); join(g,True); k.shot(g); print('joined:',say(g),nav(g))
    if 'yard view' in nav(g): tap(g,'yard view'); g.wait_for_timeout(300); k.shot(g); tap(g,'atlas'); g.wait_for_timeout(200)
    if eng=='chrome': g.evaluate('()=>{window.print=()=>{}}'); tap(g,'print'); g.wait_for_timeout(200); open(O+f'print-{w}.pdf','wb').write(g.pdf(format='Letter')); print('paper:',[x for x in subprocess.run(['pdfinfo',O+f'print-{w}.pdf'],capture_output=True,text=True).stdout.split('\n') if 'Pages' in x])
    for city in ('Sydney','Tokyo','Reykjavík','London','Los Angeles'):
        o=[x for x in g.locator('header select option').all_inner_texts() if x.startswith(city[:6])]
        if not o: print('no',city); continue
        g.locator('header select').select_option(label=o[0]); g.wait_for_timeout(500); print(' ',o[0],'|',say(g)[-190:])
    g.close(); g=k.new('/stars/',film=True); g.locator('#make').tap(); g.wait_for_timeout(300); k.shot(g); print('looking:',say(g)); g.wait_for_timeout(2600); k.shot(g); print(say(g),nav(g)); print(g.locator('section select option').all_inner_texts()); tap(g,'send it'); g.wait_for_timeout(150); print('empty:',info(g))
    for f in ('sandwich','whale','bicycle','dog'): g.locator('section select').select_option(label=f); g.wait_for_timeout(2600); k.shot(g)
    g.locator('section input').fill('the good dog'); g.locator('section textarea').fill('she’d have barked at every one of these.'); g.wait_for_timeout(200)
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#info')
    tap(g,'send it'); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.locator('section select').select_option(label='draw your own'); g.wait_for_timeout(500); b=g.locator('canvas').bounding_box(); print('own:',say(g),nav(g))
    for x,y in ((.3,.3),(.5,.22),(.68,.35),(.6,.55),(.4,.6),(.25,.45),(.5,.4)): g.touchscreen.tap(b['x']+b['width']*x,b['y']+b['height']*y); g.wait_for_timeout(420)
    k.shot(g); print('  ',say(g)); 
    if int(say(g).split('· ')[1].split(' ')[0])>1: tap(g,'finish'); g.wait_for_timeout(1300); k.shot(g); print('  ',say(g),nav(g))
    g.close(); q=k.new(l); print('there:',say(q)); join(q); k.shot(q); print('  ',say(q),nav(q)); tap(q,'put one next to it'); q.wait_for_timeout(2800); q.locator('section input').fill('the lost sock'); q.locator('section textarea').fill('it was up there the whole time.'); tap(q,'send it'); q.wait_for_timeout(300); s=k.copied(q); print(info(q),len(s)); q.close(); q=k.new(s); print('two:',nav(q)); join(q); print('  ',nav(q)); tap(q,'next figure'); q.wait_for_timeout(300); join(q); k.shot(q); print('  ',say(q)[:90]); q.close()
    ids=k.new('/stars/',wait=1200); u0=ids.evaluate("()=>{const T=SKY.stars;return T.map((s,i)=>[s.mag,i]).sort((a,b)=>a[0]-b[0]).slice(0,40).map(x=>x[1]).filter(i=>T[i].dec>0).slice(0,8)}")
    for a in ([[14,u0[:5],'نجمة أمل','لأنكِ أول من ينظر إلى الأعلى.']],[[14,u0[:4],'지우의 별','밤길 조심해.']],[[14,u0[:8],'W'*24,'W'*100]]):
        q=k.new('/stars/',wait=150); u=q.evaluate("v=>location.origin+'/stars/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u); join(q); k.shot(q); print(len(u),say(q)[:80]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/stars/you/')): q=k.new(x,wait=700); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
