import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/telegram/'
say=lambda g:g.locator('#say').inner_text().replace('\n',' / '); info=lambda g:g.locator('footer').inner_text(); nav=lambda g:[b.inner_text() for b in g.locator('nav button').all()]; tap=lambda g,t:g.locator('nav button',has_text=t).first.tap()
def until(g,t,n=150):
    for _ in range(n):
        if t in nav(g): return True
        g.wait_for_timeout(100)
    print('never saw',t,nav(g)); return False
def pt(g,x,y): b=g.locator('canvas').bounding_box(); return (b['x']+x*b['width']/360,b['y']+y*b['height']/450)
def open_(g,shots=False):
    s=lambda:shots and k.shot(g)
    tap(g,'listen'); g.wait_for_timeout(1500); s(); until(g,'open the door'); s(); shots and print('  ',say(g)); tap(g,'open the door'); until(g,'sign for it'); s(); shots and print('  ',say(g))
    if shots: k.drag(g,[pt(g,90+j*14,352+13*math.sin(j*1.2)) for j in range(13)]); g.wait_for_timeout(400); s(); print('  signed:',say(g),nav(g))
    if 'sign for it' in nav(g): tap(g,'sign for it')
    until(g,'tear it open'); 
    if shots: g.wait_for_timeout(500); k.drag(g,[pt(g,300,240+j*14) for j in range(13)]); g.wait_for_timeout(1300); s()
    else: tap(g,'tear it open')
    if 'tear it open' in nav(g): tap(g,'tear it open')
    g.wait_for_timeout(2600); s(); until(g,'reply'); s()
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/telegram/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),say(g),nav(g)); open_(g,True); print('read:',say(g),nav(g)); tap(g,'words'); g.wait_for_timeout(500); print('big:',g.locator('#bigger p').inner_text()); g.locator('#bigger button').tap(); g.wait_for_timeout(300)
    if eng=='chrome': g.evaluate('()=>{window.print=()=>{}}'); tap(g,'print'); g.wait_for_timeout(200); open(O+f'print-{w}.pdf','wb').write(g.pdf(format='Letter')); print('paper:',[x for x in subprocess.run(['pdfinfo',O+f'print-{w}.pdf'],capture_output=True,text=True).stdout.split('\n') if 'Pages' in x])
    tap(g,'reply'); g.wait_for_timeout(300); g.locator('textarea').fill('Socks sent. Cat briefed. Miss you slightly over budget'); g.wait_for_timeout(200); k.shot(g); print('reply:',say(g),nav(g)); tap(g,'send back'); g.wait_for_timeout(1500); k.shot(g); s=k.copied(g); print(info(g),len(s)); until(g,'send again'); print('  ',say(g),nav(g)); g.close()
    q=k.new(s); open_(q); k.shot(q); print('both:',say(q)[:150]); q.close()
    g=k.new('/telegram/',film=True); g.locator('#make').tap(); g.wait_for_timeout(300); k.shot(g); print(say(g),nav(g),g.locator('section select option').count()-1,'to borrow'); 
    for t in ('very good','one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen','new year. same seat saved for you'): g.locator('textarea').fill(t); g.wait_for_timeout(150); print('  ',say(g),g.locator('nav button').first.is_disabled())
    if film: k.film(g,'nav button:nth-of-type(2)',O+f'v-{eng}.mp4','footer')
    tap(g,'send it'); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close(); q=k.new(l); open_(q); k.shot(q); print('there:',say(q)); q.close()
    for t in ('وصلت. القطة لم تهتم. أحبك','도착했어. 고양이는 무관심. 보고 싶다','到了。猫不在乎。想你','W'*110):
        g=k.new('/telegram/',wait=300); g.locator('#make').tap(); g.wait_for_timeout(200); g.locator('textarea').fill(t); g.wait_for_timeout(150); a=say(g); tap(g,'send it'); g.wait_for_timeout(250); u=k.copied(g); g.close(); q=k.new(u); open_(q); k.shot(q); print(len(u or ''),a[:60]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/telegram/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
