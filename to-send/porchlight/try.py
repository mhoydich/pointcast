import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
import datetime
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:([b.inner_text() for b in g.locator('footer button,#ear').all() if b.is_visible()],g.locator('#sky').inner_text() if g.locator('#sky').is_visible() else '-',g.locator('#say').text_content()[:90])
def at(k,path,when,wait=700,**o):
    """open a page with its clock at a certain hour"""
    q=k.c.new_page(); q.on('pageerror',lambda e:k.er.append(str(e)[:300])); q.clock.install(time=when); q.goto(path if path.startswith('http') else B+path); q.wait_for_timeout(wait); return q
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/porchlight/',film=True,wait=900); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); g.locator('#step').tap(); g.wait_for_timeout(1700); k.shot(g); g.locator('#step').tap(); g.wait_for_timeout(1900); k.shot(g); print('at the door:',st(g)); g.locator('#step').tap(); g.wait_for_timeout(1600); k.shot(g); print('sitting:',st(g)); g.locator('canvas').tap(); g.wait_for_timeout(300); print('card:',g.locator('#bigger').inner_text().replace('\n',' / ')[:80] if g.locator('#bigger').count() else 'no card'); g.keyboard.press('Escape'); g.wait_for_timeout(200)
    g.locator('#make').tap(); g.wait_for_timeout(300); g.locator('#pick').tap(); g.locator('#pick').tap(); g.locator('#pick').tap(); print('line:',g.locator('dialog textarea').input_value()); g.locator('dialog input:not(#link)').fill('sam'); g.locator('dialog select').nth(0).select_option(label='by the sea'); g.locator('dialog select').nth(1).select_option(label='boots'); k.shot(g)
    if film: k.film(g,'#film',f'/home/claude/work/porchlight/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l,wait=900); r=q.locator('canvas').bounding_box(); print('there:',st(q),'leave one shows',q.locator('#make').is_visible())
    q.mouse.move(r['width']/2,r['height']*.8); q.mouse.down(); [q.mouse.move(r['width']/2,r['height']*(.8-i*.03)) or q.wait_for_timeout(30) for i in range(22)]; q.mouse.up(); q.wait_for_timeout(1300); k.shot(q); print('dragged:',st(q)); q.close()
    q=k.new('/porchlight/',wait=300); L=lambda v:q.evaluate("v=>location.origin+'/porchlight/you/#'+GIFT.write(v)",v); u=[(L(['القمر فوق البيت. الباب مفتوح.','أمل',2,2]),'2026-12-26T22:00:00'),(L(["i'll sit with you.",'jo',3,1]),'2027-03-02T03:00:00'),(L(['w'*60+' '+'w'*59,'sam',4,0]),'2026-07-04T13:00:00'),(L(['there’s a key under the blue pot.','',1,3]),'2026-12-29T17:10:00'),(L(["the light's on.",'sam',0,3]),'2027-01-14T21:00:00')]; q.close()
    for x,t in u:
        q=at(k,x,t); k.shot(q); print(t,st(q)); 
        for _ in range(2): q.locator('#step').click(); q.clock.run_for(2200); q.wait_for_timeout(60)
        k.shot(q); q.locator('#step').click(); q.clock.run_for(1500); q.wait_for_timeout(60); k.shot(q); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/porchlight/you/')): q=k.new(x,wait=700); print(name,q.locator('#bad').inner_text()); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/porchlight/try-{eng}-{w}.jpg',600,8); k.b.close()
