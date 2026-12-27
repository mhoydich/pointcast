import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
say=lambda g:g.locator('#say').inner_text().replace('\n',' / '); nav=lambda g:[b.inner_text() for b in g.locator('nav button').all()]; tap=lambda g,t:g.locator('nav button',has_text=t).first.tap()
def pt(g,x,y): b=g.locator('canvas').bounding_box(); return (b['x']+x*b['width']/320,b['y']+y*b['height']/460)
def pull(g,power,deg,look=False): # drag back from the middle: how hard, and which way from straight up
    L=power/.84; a=math.radians(deg); u,v=math.sin(a)*L,-math.cos(a)*L; P=[pt(g,160-u*j/12,290-v*j/12) for j in range(13)]
    if eng!='chrome' or not look: k.drag(g,P,step=14); return
    k.touch(g,'Start',*P[0])
    for q in P[1:]: k.touch(g,'Move',*q); g.wait_for_timeout(14)
    g.wait_for_timeout(120); k.shot(g); print('  aiming:',say(g)); k.touch(g,'End')
def roll(g,shoot=False):
    if shoot: g.wait_for_timeout(500); k.shot(g)
    for _ in range(60):
        g.wait_for_timeout(200)
        s=nav(g)
        if s: break
        t=say(g)
        if 'pull back' in t or 'one extra' in t or 'try again' in t: break
    g.wait_for_timeout(120)
def keys(g,*a):
    for x in a: g.keyboard.press(x)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/putt/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),say(g),nav(g)); g.locator('canvas').focus(); keys(g,*['Shift+ArrowLeft']*4); g.wait_for_timeout(120); k.shot(g); print(say(g)); keys(g,'Space'); roll(g,True); print('after one:',say(g)); keys(g,*['ArrowRight']*3,'Shift+ArrowDown',*['ArrowDown']*4,'Space'); roll(g,True); k.shot(g); print('after two:',say(g),nav(g)); g.close()
    g=k.new('/putt/'); pull(g,60,30,True); roll(g); print('a miss:',say(g)); pull(g,3,0); g.wait_for_timeout(200); print('hardly a pull:',say(g))
    for i in range(9):
        if nav(g): break
        pull(g,90,-35+i*9); roll(g)
    k.shot(g); print('nine of them:',say(g),nav(g)); g.close()
    g=k.new('/putt/',film=True); g.locator('#new').tap(); g.wait_for_timeout(300); k.shot(g); print('building:',say(g),nav(g)); tap(g,'play for par'); g.wait_for_timeout(150); print('no names:',g.locator('#status').inner_text()); g.locator('section input').nth(0).fill('jo'); g.locator('section input').nth(1).fill('sam')
    for name,x,y in (('windmill',88,170),('sand',246,240),('cat',84,300),('rubber post',236,140)):
        g.locator('section select').select_option(label=name); a=pt(g,x,y); g.touchscreen.tap(*a); g.wait_for_timeout(200)
    k.drag(g,[pt(g,246,240+j*4) for j in range(9)]); g.wait_for_timeout(150); k.shot(g); print(say(g),nav(g))
    tap(g,'turn'); g.wait_for_timeout(100); tap(g,'add'); g.wait_for_timeout(150); tap(g,'remove'); g.wait_for_timeout(150); tap(g,'play for par'); g.wait_for_timeout(300); k.shot(g); print('par:',say(g),nav(g)); pull(g,40,14); roll(g); print(say(g)); tap(g,'start over'); g.wait_for_timeout(200); pull(g,76,0); roll(g,True); k.shot(g); print('made it:',say(g),nav(g))
    if film: k.film(g,'nav button:last-of-type',f'/home/claude/work/putt/v-par-{eng}.mp4','#status')
    tap(g,'send it'); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l),l[:60]); g.close()
    q=k.new(l,film=True); k.shot(q); print('there:',say(q),nav(q)); pull(q,50,-20); roll(q); print(say(q))
    for i in range(9):
        if nav(q): break
        q.locator('canvas').focus(); pull(q,70-6*i,8*(i%3)); roll(q)
    k.shot(q); print('played:',say(q),nav(q))
    if film: k.film(q,'nav button:last-of-type',f'/home/claude/work/putt/v-{eng}.mp4','#status')
    tap(q,'send score back'); q.wait_for_timeout(300); l2=k.copied(q); print(len(l2)); q.locator('#new').tap(); q.wait_for_timeout(250); print('next hole:',q.locator('section input').nth(0).input_value(),'to',q.locator('section input').nth(1).input_value()); q.close()
    q=k.new(l2); k.shot(q); print('back:',say(q),nav(q)); q.locator('nav button').first.tap(); q.wait_for_timeout(900); k.shot(q); roll(q)
    for _ in range(40):
        if nav(q): break
        q.wait_for_timeout(500)
    k.shot(q); print('watched:',say(q),nav(q)); q.close()
    for a,b in (('أمل','سام'),('지우','민준'),('W'*16,'M'*16)):
        q=k.new('/putt/',wait=150); u=q.evaluate("""([u,a,b])=>{location.hash=u.split('#')[1];const d=GIFT.read();d[0]=a;d[1]=b;return location.origin+'/putt/you/#'+GIFT.write(d)}""",[l,a,b]); q.close(); q=k.new(u,wait=600); k.shot(q); print(len(u),say(q)[:90]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/putt/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/putt/try-{eng}-{w}.jpg',600,8); k.b.close()
