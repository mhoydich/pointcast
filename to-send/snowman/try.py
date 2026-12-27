import sys,time; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
say=lambda g:g.locator('#say').inner_text().replace('\n',' / '); nav=lambda g:[b.inner_text() for b in g.locator('nav button').all()]; tap=lambda g,t:g.locator('nav button',has_text=t).first.tap()
def pt(g,x,y): b=g.locator('canvas').bounding_box(); return (b['x']+x*b['width']/360,b['y']+y*b['height']/450)
def later(p_,u,days,choose=None):
    q=k.new('/snowman/',wait=150); a=q.evaluate("h=>{location.hash='';return 1}",0); q.close(); return u
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/snowman/',film=True); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),say(g),nav(g),g.locator('small').inner_text())
    for i in range(3):
        if i==2: k.shot(g); print(say(g)); g.locator('nav textarea').fill('the ladder’s at mine. so is your scarf. come and get both.'); tap(g,'tuck it in'); g.wait_for_timeout(200); print(say(g))
        k.drag(g,[pt(g,40+((j*23)%290),250+(j*7)%190) for j in range(46)],step=14); g.wait_for_timeout(300)
        if len(nav(g)) and 'roll for me' in nav(g)[0] and i<2 and say(g).find(['bottom','middle','head'][i])>=0: tap(g,'roll for me'); g.wait_for_timeout(1600)
        k.shot(g); print('ball',i+1,say(g))
    if 'head' in say(g): tap(g,'roll for me'); g.wait_for_timeout(1700)
    print(say(g),nav(g)); k.drag(g,[pt(g,120-j*4,230-j*3) for j in range(8)]); g.wait_for_timeout(200); tap(g,'dress it'); g.wait_for_timeout(300); g.locator('nav select').select_option(label='parsnip'); g.wait_for_timeout(200); k.shot(g); print(say(g),nav(g))
    if film: k.film(g,'nav button:nth-of-type(2)',f'/home/claude/work/snowman/v-{eng}.mp4','#info')
    tap(g,'send it'); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#info').inner_text(),len(l)); g.close()
    q=k.new(l); k.shot(q); print('there:',say(q),nav(q),q.locator('small').inner_text()); x,y=pt(q,180,240)
    if eng=='chrome':
        k.touch(q,'Start',x,y); q.wait_for_timeout(1800); k.shot(q); k.touch(q,'End'); q.wait_for_timeout(300); print('let go early:',say(q)); k.touch(q,'Start',x,y); q.wait_for_timeout(4600); k.touch(q,'End')
    else: q.mouse.move(x,y); q.mouse.down(); q.wait_for_timeout(4600); q.mouse.up()
    q.wait_for_timeout(400); k.shot(q); print('melted:',say(q),nav(q)); q.reload(); q.wait_for_timeout(600); print('later:',say(q)); tap(q,'build with this scarf'); q.wait_for_timeout(300); print('next one:',say(q),q.locator('small').inner_text()); q.close()
    for days,name in ((1.2,'second day'),(2.3,'third day'),(3.2,'after')):
        q=k.new('/snowman/',wait=150); u=q.evaluate("""([u,d])=>{location.hash=u.split('#')[1];const a=GIFT.read();a[0]-=d*864e5;return location.origin+'/snowman/you/#'+GIFT.write(a)}""",[l,days]); q.close(); q=k.new(u,wait=700); k.shot(q); print(name,say(q),nav(q),q.locator('small').inner_text())
        if days==2.3: q.on('dialog',lambda d:(print('  asks:',d.message),d.accept())); tap(q,'freeze'); q.wait_for_timeout(500); k.shot(q); print('  frozen:',say(q),nav(q)); q.reload(); q.wait_for_timeout(500); print('  still:',say(q))
        q.close()
    for note in ('إذا وصلتِ قبلي، الشاي في الفرن.','네가 보고 싶어.','W'*100,''):
        q=k.new('/snowman/',wait=150); u=q.evaluate("""([u,n])=>{location.hash=u.split('#')[1];const a=GIFT.read();a[0]-=4*864e5;a[6]=n;return location.origin+'/snowman/you/#'+GIFT.write(a)}""",[l,note]); q.close(); q=k.new(u,wait=600); k.shot(q); print(len(u),say(q)[:80]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/snowman/you/')): q=k.new(x,wait=600); print(name,say(q)); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/snowman/try-{eng}-{w}.jpg',600,8); k.b.close()
