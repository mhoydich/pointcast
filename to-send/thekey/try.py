import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
import re
eng,w,h=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/thekey/'
T=lambda g,s: re.sub(r'\s*\n\s*',' / ',g.locator(s).inner_text()).strip()
def page(g): return ' | '.join(x+': '+T(g,'#'+x) for x in ('title','words','tip','say','bad') if g.locator('#'+x).inner_text().strip())
def btn(g): return [b.inner_text() for b in g.locator('main button').all() if b.is_visible()]
tap=lambda g,n:g.locator('#buttons button').nth(n).tap()
with sync_playwright() as p:
    k=Kit(p,eng,w,h)
    a=k.new('/thekey/',film=film); a.wait_for_timeout(1200); k.shot(a); print('wide',a.evaluate('document.documentElement.scrollWidth'),page(a),btn(a))
    tap(a,0); a.wait_for_timeout(300); a.locator('#save').tap(); print('no name:',T(a,'#error')); a.locator('#to').fill('mo'); a.locator('#lines button').nth(1).tap(); a.locator('#from').fill('sam'); k.shot(a); a.locator('#save').tap(); a.wait_for_timeout(700); print('made:',page(a),btn(a)); k.shot(a)
    a.locator('#send').tap(); a.wait_for_timeout(300); l=k.copied(a); print('link',len(l),l[:60])
    if film: k.film(a,'#film',O+f'v-{eng}.mp4','#status')
    b=k.other().new(l); b.wait_for_timeout(1500); print('they see:',page(b),btn(b)); k.shot(b)
    tap(b,0); b.wait_for_timeout(3600); print('walking:',page(b),btn(b)); k.shot(b); b.wait_for_timeout(3000); k.shot(b); tap(b,0); b.wait_for_timeout(200); print('stopped',btn(b),b.evaluate('THEKEY.state.tour')); tap(b,0); b.wait_for_timeout(200); print('again',btn(b),b.evaluate('THEKEY.state.tour'))
    for i in range(40):
        b.wait_for_timeout(500)
        if b.evaluate('THEKEY.state.stage')=='gate': break
    b.wait_for_timeout(2300); print('gate:',page(b),btn(b)); k.shot(b); b.wait_for_timeout(4200); print('pot:',page(b)); k.shot(b)
    tap(b,0); b.wait_for_timeout(1900); print('step:',page(b),btn(b)); k.shot(b); tap(b,0); b.wait_for_timeout(420); k.shot(b); b.wait_for_timeout(900); print('moved:',page(b),btn(b)); k.shot(b); tap(b,0); b.wait_for_timeout(650); k.shot(b); b.wait_for_timeout(1400); k.shot(b); b.wait_for_timeout(1500); print('open:',page(b),btn(b)); k.shot(b)
    tap(b,0); b.wait_for_timeout(1900); print('room:',page(b),btn(b)); k.shot(b); tap(b,0); b.wait_for_timeout(2300); print('card:',page(b),btn(b)); k.shot(b); tap(b,0); b.wait_for_timeout(4200); k.shot(b); b.wait_for_timeout(3600); print('later:',page(b),btn(b),b.locator('#awake').is_visible()); k.shot(b)
    b.locator('#buttons button',has_text='leave word').tap(); b.wait_for_timeout(400); b.locator('#leave').tap(); b.wait_for_timeout(200); print('no answer picked:',T(b,'#status2')); b.locator('#answers button').nth(0).tap(); print('answers',[x.inner_text() for x in b.locator('#answers button').all()]); k.shot(b); b.locator('#leave').tap(); b.wait_for_timeout(300); l2=k.copied(b); print('word link',len(l2)); b.locator('#backcoat').tap(); b.wait_for_timeout(200)
    b.locator('#buttons button',has_text='go back outside').tap(); b.wait_for_timeout(1500); print('out:',page(b),btn(b)); k.shot(b)
    d=k.new(l2); d.wait_for_timeout(3200); print('sam gets:',page(d),btn(d)); k.shot(d); d.close()
    if 'es' in sys.argv:
        z=k.other().new(l.replace('/thekey/','/es/thekey/'),wait=1400); print('es:',page(z),btn(z)); k.shot(z); z.locator('#buttons button',has_text='directo').tap(); z.wait_for_timeout(2300); print('es:',page(z),btn(z)); k.shot(z); z.close()
    for name,x in (('cut short',l[:-9]),('nothing','/thekey/you/')): z=k.other().new(x,wait=900); print(name,'|',page(z)[:260],btn(z)); z.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',620,8); k.b.close()
