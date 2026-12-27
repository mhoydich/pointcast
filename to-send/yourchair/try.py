import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng,w,h=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); film=len(sys.argv)>4 and sys.argv[4]=='film'; O='/home/claude/work/yourchair/'
T=lambda g,s: re.sub(r'\s*\n\s*',' / ',g.locator(s).inner_text()).strip()
def page(g): return ' | '.join(x+': '+T(g,'#'+x) for x in ('title','words','tip','say') if g.locator('#'+x).inner_text().strip())
def btn(g): return [b.inner_text() for b in g.locator('main button').all() if b.is_visible()]
import re
with sync_playwright() as p:
    k=Kit(p,eng,w,h)
    a=k.new('/yourchair/',film=film); a.wait_for_timeout(900); k.shot(a); print('wide',a.evaluate('document.documentElement.scrollWidth'),page(a),btn(a))
    a.locator('#buttons button').nth(1).tap(); a.wait_for_timeout(300); a.locator('#save').tap(); print('no name:',T(a,'#error')); a.locator('#to').fill('mo'); a.locator('#lines button').nth(2).tap(); a.locator('#from').fill('sam'); k.shot(a); a.locator('#save').tap(); a.wait_for_timeout(500); print('made:',page(a),btn(a)); k.shot(a)
    a.locator('#send').tap(); a.wait_for_timeout(300); l=k.copied(a); print('link',len(l),l[:60])
    if film: k.film(a,'#film',O+f'v-{eng}.mp4','#status')
    b=k.other().new(l); b.wait_for_timeout(900); print('they see:',page(b),btn(b)); k.shot(b)
    b.locator('#buttons button').first.tap(); b.wait_for_timeout(2400); print('street:',page(b),btn(b)); k.shot(b); b.locator('#buttons button').nth(1).tap(); b.wait_for_timeout(1200); print('hello:',page(b)); k.shot(b)
    for i in range(12): b.locator('#buttons button').nth(1).tap(); b.wait_for_timeout(40)
    b.wait_for_timeout(1100); k.shot(b)
    b.locator('#buttons button').first.tap(); b.wait_for_timeout(3000); print('sky:',page(b),btn(b)); k.shot(b)
    b.locator('#buttons button').first.tap(); b.wait_for_timeout(5200); k.shot(b); b.touchscreen.tap(w/2,h*.3); b.wait_for_timeout(3000); print('show:',page(b),btn(b)); k.shot(b)
    b.locator('#buttons button').first.tap(); b.wait_for_timeout(7600); print('morning:',page(b),btn(b)); k.shot(b)
    b.locator('#buttons button').first.tap(); b.wait_for_timeout(300); b.locator('#colors button').nth(3).tap(); b.locator('#note').fill('best seat on the street.'); k.shot(b); b.locator('#leave').tap(); b.wait_for_timeout(300); l2=k.copied(b); print('coat link',len(l2))
    d=k.new(l2); d.wait_for_timeout(700); print('sam gets:',page(d),btn(d)); k.shot(d); d.locator('#buttons button').first.tap(); d.wait_for_timeout(1700); k.shot(d); d.close()
    z=k.other().new('/es/yourchair/',wait=900); print('es:',page(z),btn(z)); z.locator('#buttons button').first.tap(); z.wait_for_timeout(2300); z.locator('#buttons button').nth(1).tap(); z.wait_for_timeout(1100); print('es:',page(z)); k.shot(z); z.close()
    for name,x in (('cut short',l[:-9]),('nothing','/yourchair/you/')): z=k.other().new(x,wait=700); print(name,T(z,'#bad'),'|',page(z)[:90],btn(z)); z.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,7); k.b.close()
