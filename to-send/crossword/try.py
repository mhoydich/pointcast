import sys,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
say=lambda g:g.locator('#say').inner_text().replace('\n',' / '); clue=lambda g:g.locator('#clue').inner_text(); lab=lambda g:g.locator('#key').get_attribute('aria-label') or ''
def solve(g,A,stop=None,pen=0):
    "answers by clue: types whatever letter the page says it's on"
    for n in range(200):
        if g.locator('section').first.is_hidden(): return n
        if n==stop: return n
        c=clue(g); a=next(a for q,a in A.items() if q in c); i=int(re.search(r'letter (\d+) of',lab(g)).group(1))-1
        if n<pen: g.locator('#hint').tap(); g.wait_for_timeout(60); continue
        g.keyboard.type([x for x in a if x.isalpha()][i]); g.wait_for_timeout(35)
    return 'never finished: '+clue(g)+' '+lab(g)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); S={'what we called the car':'marmalade','never again on the white sofa':'curry','every thursday, even the bad ones':'movies','the gear we had to get out and do':'reverse','what the mechanic said she was':'toast'}
    g=k.new('/crossword/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),say(g),'|',clue(g),'|',g.locator('#make').inner_text()); b=g.locator('main>canvas').bounding_box(); g.locator('#clue').tap(); g.wait_for_timeout(150); print(clue(g),'|',lab(g)); g.locator('#next').tap(); g.locator('#prev').tap(); g.wait_for_timeout(100); solve(g,S,9); g.wait_for_timeout(500); k.shot(g); print(say(g)); g.keyboard.press('Backspace'); g.wait_for_timeout(120); k.shot(g); print('rubbed out:',lab(g)); g.keyboard.type('x'); g.wait_for_timeout(300)
    g.keyboard.press('ArrowLeft'); g.keyboard.press('Backspace'); print('steps',solve(g,S,None)); g.wait_for_timeout(1600); k.shot(g); print('done:',say(g)); g.wait_for_timeout(2500); k.shot(g); g.reload(); g.wait_for_timeout(700); print('later:',say(g)); g.close()
    g=k.new('/crossword/',film=True); g.locator('#make').tap(); g.wait_for_timeout(400); k.shot(g); f=g.locator('#desk input'); print(f.count(),g.locator('#desk div span').inner_text(),'|',f.nth(0).input_value(),f.nth(1).input_value()); f.nth(0).fill('jo'); f.nth(1).fill('sam'); f.nth(2).fill('our place')
    M=[('pancakes','the only thing you can cook, at midnight'),('umbrella','you’ve lost six of mine'),('otter','what you’d be'),('kitchen','where every party ends up'),('harmonica','please stop')]
    for i,(a,c) in enumerate(M): f.nth(3+2*i).fill(a); f.nth(4+2*i).fill(c)
    g.wait_for_timeout(700); print('fits:',g.locator('#desk div span').inner_text()); k.shot(g)
    f.nth(2).fill('zebra'); g.wait_for_timeout(500); print('no z:',g.locator('#desk div span').inner_text()); f.nth(2).fill('our place'); f.nth(3).fill('zzz'); g.wait_for_timeout(500); print('alone:',g.locator('#desk div span').inner_text()); f.nth(3).fill('pancakes'); g.wait_for_timeout(500)
    if film: k.film(g,'#film',f'/home/claude/work/crossword/v-new-{eng}.mp4','#info')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#info').inner_text(),len(l)); g.close()
    q=k.new(l,film=True); k.shot(q); print('there:',say(q),'|',clue(q)); x,y=b['x']+b['width']*.5,b['y']+b['height']*.45; q.locator('main>canvas').tap(position={'x':b['width']*.5,'y':b['height']*.45}); q.wait_for_timeout(150); q.locator('#clue').tap(); print('steps',solve(q,{c:a for a,c in M},None,3)); q.wait_for_timeout(3600); k.shot(q); print('done:',say(q))
    if film: k.film(q,'#film',f'/home/claude/work/crossword/v-{eng}.mp4','#info')
    q.locator('#return').tap(); q.wait_for_timeout(300); l2=k.copied(q); print(q.locator('#info').inner_text(),len(l2)); q.close(); q=k.new(l2); k.shot(q); print('back:',say(q),'|',q.locator('#make').inner_text(),[x.inner_text() for x in q.locator('button').all() if x.is_visible()])
    if eng=='chrome': q.emulate_media(media='print'); q.wait_for_timeout(300); q.pdf(path='/home/claude/work/crossword/print.pdf',format='Letter',print_background=True)
    q.close()
    if eng=='chrome': q=k.new(l); q.wait_for_timeout(300); q.pdf(path='/home/claude/work/crossword/print-blank.pdf',format='Letter',print_background=True); q.close()
    ar=['أمل','سام','بحر',[['مطبخ','حيث تنتهي كل حفلة'],['خبز','يحترق كل أحد'],['بحر','صيف واحد طويل'],['تمر','لا يكفي أبدا']]]; ko=['지우','민준','',[['고구마','겨울마다'],['마당','우리 개가 사는 곳'],['당근','싫다더니'],['근처','항상 여기']]]
    wide=['W'*20,'M'*20,'',[['MWMWMWMWMWMW'[:12],'W'*75],['WMWMWMWMWMWM','M'*75],['WWWWWWWWWWWW','W'*75],['MMMMMMMMMMMM','M'*75]]]
    for a in (ar,ko,wide):
        q=k.new('/crossword/',wait=150); u=q.evaluate("v=>location.origin+'/crossword/you/#'+GIFT.write(v)",a); q.close(); q=k.new(u,wait=700); s=say(q); A={c:x for x,c in a[3]}
        if a is not wide: print('steps',solve(q,A,None)); q.wait_for_timeout(300)
        k.shot(q); print(len(u),s[:70],'|',say(q)[:80],'|',clue(q)[:50]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/crossword/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/crossword/try-{eng}-{w}.jpg',600,8); k.b.close()
