import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#say').inner_text()[:110],g.locator('canvas').get_attribute('aria-label')[:80],[b.inner_text() for b in g.locator('footer button').all() if b.is_visible()])
DAY="(n)=>{let d=new Date(Date.now()-5*36e5);d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12);return d.toISOString().slice(0,10)}"
def link(g,what,n,left,paper=0,notes=(),end='grandma’s at the airport. put your shoes on.',who='sam'): return g.evaluate("([w,n,l,p,a,z,y])=>{const day="+DAY+";return location.origin+'/sleeps/you/#'+GIFT.write([w,day(l),y,p,a,z,n,31])}",[what,n,left,paper,list(notes),end,who])
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/sleeps/',film=True,wait=900); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); r=g.locator('canvas').bounding_box(); k.drag(g,[(r['x']+r['width']*.5,r['y']+r['height']*.4+i*9) for i in range(12)],step=25); g.wait_for_timeout(700); k.shot(g); g.wait_for_timeout(1700); k.shot(g); print('one torn:',st(g))
    g.locator('#make').tap(); g.wait_for_timeout(400); g.locator('[aria-label="what’s coming, 30 letters"]').fill('the big bike ride'); d=g.evaluate("()=>("+DAY+")(23)"); g.locator('input[type=date]').fill(d); g.locator('[aria-label="from"]').fill('juniper'); g.locator('[aria-label="paper"]').select_option('comics'); g.locator('[aria-label="the big day, 60 letters"]').fill('helmet. water. the good sandwiches. go.'); g.locator('summary').tap(); g.wait_for_timeout(150); g.locator('[aria-label="note 1"]').fill('pump the tires.'); g.locator('[aria-label="note 2"]').fill('your bell works. i checked. twice. sorry.'); k.shot(g)
    if film: k.film(g,'#film',f'/home/claude/work/sleeps/v-{eng}.mp4','#status')
    g.locator('form button').first.tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l+'.',wait=900); k.shot(q); print('they open it:',st(q)); q.close()
    q=k.new('/sleeps/',wait=300); u=[link(q,'grandma',10,6,0,['i saved you the window seat.']),link(q,'your birthday',5,0,2,['one'],'happy birthday. look under the table.'),link(q,'the bus trip',41,40,3),link(q,'الجدة',3,2,4,[],'هيا بنا','أمل'),link(q,'the picnic',4,-2,1)]; q.close()
    q=k.new(u[0],wait=700); k.shot(q); print('four waiting:',st(q)); 
    for _ in range(4): q.locator('#tear').tap(); q.wait_for_timeout(4300)
    k.shot(q); print('caught up:',st(q)); q.locator('#sill').tap(); q.wait_for_timeout(300); k.shot(q); print('sill:',q.locator('#bigger').inner_text().replace('\n',' / ')); q.reload(); q.wait_for_timeout(700); print('reloaded:',st(q)); q.close()
    q=k.new(u[1],wait=700); 
    for _ in range(5): q.locator('#tear').tap(); q.wait_for_timeout(4300)
    k.shot(q); print('the day:',st(q)); q.close()
    for x in u[2:]: q=k.new(x,wait=700); k.shot(q); print(st(q)); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/sleeps/you/')): q=k.new(x,wait=700); print(name,st(q)[0]); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/sleeps/try-{eng}-{w}.jpg',600,9); k.b.close()
