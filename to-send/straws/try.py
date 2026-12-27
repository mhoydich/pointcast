import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#say').inner_text(),[b.inner_text() for b in g.locator('nav button').all()])
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/straws/',film=True,wait=900); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); g.locator('nav button').nth(1).tap(); g.wait_for_timeout(1500); k.shot(g); g.wait_for_timeout(1900); k.shot(g); print(st(g))
    if g.locator('nav button').filter(has_text='my picture').count():
        g.wait_for_timeout(500)
        with g.expect_download() as d: g.locator('nav button').filter(has_text='my picture').tap(); g.wait_for_timeout(500); (g.locator('nav button').filter(has_text='send or save').count() and g.locator('nav button').filter(has_text='send or save').tap())
        d.value.save_as(f'/home/claude/work/straws/mine-{eng}.png'); g.locator('nav button').filter(has_text='open the hand').tap(); g.wait_for_timeout(300); k.shot(g); print('all:',st(g))
    g.locator('#make').tap(); g.wait_for_timeout(300); k.shot(g); D=g.locator('dialog'); D.locator('input:not(#link)').fill('who tells grandma'); D.locator('textarea').fill('juniper, alex\nsam, jo'); D.locator('select').nth(1).select_option(index=1); D.locator('select').nth(2).select_option(index=5)
    if film: g.locator('#film').scroll_into_view_if_needed(); k.film(g,'#film',f'/home/claude/work/straws/v-{eng}.mp4','#status')
    g.locator('#send').scroll_into_view_if_needed(); g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); D.locator('textarea').fill('sam, Sam, jo'); g.locator('#send').tap(); print('two alike:',g.locator('#status').inner_text()); D.locator('select').nth(0).select_option(label='gift exchange'); D.locator('textarea').fill('sam, jo, alex, juniper, mo'); g.wait_for_timeout(200); k.shot(g); g.locator('#send').tap(); g.wait_for_timeout(300); m=k.copied(g); print('hat',g.locator('#status').inner_text(),len(m)); g.close()
    out=[]
    for i in range(4):
        q=k.new(l,wait=600); (i==0 and k.shot(q)); q.locator('nav button').nth(i).tap(); q.wait_for_timeout(3300); out.append(q.locator('#say').inner_text().split(' · ')[:2]); (i<2 and k.shot(q)); q.close()
    print('everybody pulls:',out); r=k.new(l,wait=500); b=r.locator('body>canvas').bounding_box(); z=min(b['width']/400,b['height']/440); x=b['x']+b['width']/2+(0-1.5)*54*z; y=b['y']+b['height']/2-118*z; k.drag(r,[(x,y-i*5) for i in range(16)]); r.wait_for_timeout(200); k.shot(r); r.wait_for_timeout(2600); print('by hand:',st(r)[0]); r.close()
    got=[]
    for i in range(5):
        q=k.new(m,wait=600); (i==0 and k.shot(q)); q.locator('nav button').nth(i).tap(); q.wait_for_timeout(200); q.locator('nav button').first.tap(); q.wait_for_timeout(3300); got.append(q.locator('#say').inner_text()); (i==0 and k.shot(q)); q.close()
    print('hat:',got)
    q=k.new('/straws/',wait=300); u=[q.evaluate("v=>location.origin+'/straws/you/#'+GIFT.write(v)",v) for v in (['من يتصل بالمالك',['أمل','سام','جو'],0,2,3,99],['누가 설거지해',['지우','민준'],0,3,2,5],['W'*40,['W'*16+'' if i==0 else 'M'*15+str(i) for i in range(10)],0,0,4,12345])]; print('cheat, three of a hundred',q.evaluate("()=>{let s=0;return 1}")); q.close()
    for x in u: q=k.new(x,wait=700); k.shot(q); q.locator('nav button').first.tap(); q.wait_for_timeout(3300); k.shot(q); print(st(q)[0][:80]); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/straws/you/')): q=k.new(x,wait=600); print(name,q.locator('#bad').inner_text()); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/straws/try-{eng}-{w}.jpg',600,8); k.b.close()
