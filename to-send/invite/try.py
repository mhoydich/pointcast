import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
import datetime
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#hint').inner_text()[:90],g.locator('canvas').get_attribute('aria-label')[:150],[b.inner_text() for b in g.locator('body > button, #ask button, #guests button, header button').all() if b.is_visible()])
def seat(k,g,dy,at=440):
    r=g.locator('canvas').bounding_box(); s=min(r['width']/360,r['height']/500); x=r['x']+r['width']/2; y=r['y']+r['height']/2+(at-250)*s; k.drag(g,[(x,y+dy*s*i/10) for i in range(11)],step=25); g.wait_for_timeout(1300)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/invite/',film=True,wait=700); k.shot(g); g.wait_for_timeout(2200); k.shot(g); g.wait_for_timeout(3500); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g))
    g.locator('#make').tap(); g.wait_for_timeout(500); k.shot(g); d=(datetime.datetime.now()+datetime.timedelta(days=5)).replace(hour=19,minute=30).strftime('%Y-%m-%dT%H:%M')
    s=g.locator('dialog select'); print([o.inner_text() for o in s.nth(0).locator('option').all()]); s.nth(0).select_option("new year's eve"); s.nth(1).select_option('a fire on the beach'); g.locator('[aria-label="when"]').fill(d); g.locator('[aria-label="where"]').fill('the beach, by tower 60'); print('line',g.locator('[aria-label="a line"]').input_value()); g.locator('#pick').tap(); print('next',g.locator('[aria-label="a line"]').input_value()); g.locator('[aria-label="name"]').fill('juniper'); k.shot(g)
    if film: k.film(g,'#film',f'/home/claude/work/invite/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(400); l=k.copied(g); k.shot(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l+'.',wait=700); k.shot(q); q.wait_for_timeout(6000); k.shot(q); print('they open it:',st(q))
    with q.expect_download() as dl: q.locator('#cal').tap()
    dl.value.save_as('/tmp/invite.ics'); print(repr(open('/tmp/invite.ics','rb').read().decode())[:700]); q.locator('#copy').tap(); q.wait_for_timeout(200); print(st(q)[0],k.copied(q)); q.locator('#home').evaluate('e=>e.blur()')
    seat(k,q,60); k.shot(q); print('chair:',q.locator('dialog').evaluate('e=>e.open'),q.locator('#send').inner_text()); q.locator('[aria-label="reply"]').fill('i’m bringing the good marshmallows'); q.locator('#send').tap(); q.wait_for_timeout(400); y=k.copied(q); print('yes',len(y)); q.close()
    q=k.new(l,wait=6500); seat(k,q,70,367); k.shot(q); print('plate:',q.locator('dialog').evaluate('e=>e.open'),q.locator('#send').inner_text()); q.locator('[aria-label="name"]').fill('alex'); q.locator('[aria-label="reply"]').fill('stuck at work. save me a stick'); q.locator('#send').tap(); q.wait_for_timeout(400); n=k.copied(q); print('no',len(n)); q.close()
    q=k.new(l,wait=6500); q.locator('#yes').tap(); q.wait_for_timeout(1200); q.locator('[aria-label="name"]').fill('أمل'); q.locator('#send').tap(); q.wait_for_timeout(400); a=k.copied(q); q.close()
    for u in (y,n,a): q=k.new(u,wait=2600); k.shot(q); print('host:',q.locator('#guests').inner_text().replace('\n',' / ')); q.close()
    q=k.new('/invite/',wait=300); u=q.evaluate("()=>{let t=Date.now(),z='America/New_York',w=(o,t)=>location.origin+'/invite/you/#'+GIFT.write(['1',o,t,z,'12 maple street, the blue door','come help me finish the cake.',3,'jo']);return [w('come help me move and there\\'s pizza',t+36e5*30),w('a birthday',t-36e5*9)]}"); q.close()
    for x in u: q=k.new(x,wait=6500); k.shot(q); print(st(q)); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/invite/you/')): q=k.new(u,wait=700); print(name,st(q)[0]); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/invite/try-{eng}-{w}.jpg',600,9); k.b.close()
