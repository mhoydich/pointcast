import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('#say').inner_text(),g.locator('main canvas').get_attribute('aria-label')[:90],[b.inner_text() for b in g.locator('header button,footer button').all() if b.is_visible()])
D={'right':'ArrowRight','left':'ArrowLeft','up':'ArrowUp','down':'ArrowDown'}
def wander(k,g,n=30):
    for _ in range(n):
        s=g.locator('#say').inner_text(); o=[x.strip() for x in s.replace('dead end','').split('·') if x.strip() in D]
        g.keyboard.press(D[o[0]] if o else 'ArrowRight'); g.wait_for_timeout(230)
def through(g,t=60000):
    g.locator('#ride').tap(); g.wait_for_function("document.querySelector('#ride').hidden",timeout=t); g.wait_for_timeout(400)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/maze/',film=True,wait=1000); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); wander(k,g,8); k.shot(g); print('wander:',st(g)); g.locator('#help').tap(); g.wait_for_timeout(700); k.shot(g); print('snail:',st(g)[0]); through(g); k.shot(g); print('out:',st(g)); g.locator('main canvas').tap(); g.wait_for_timeout(400); k.shot(g); g.keyboard.press('Escape'); g.wait_for_timeout(200)
    g.locator('#make').tap(); g.wait_for_timeout(400); g.locator('dialog input').first.fill('juniper'); g.wait_for_timeout(200); k.shot(g); print('line:',g.locator('textarea').input_value()); g.locator('textarea').fill('i would take the long way home with you.')
    if film: k.film(g,'#film',f'/home/claude/work/maze/v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l+'.',wait=900); k.shot(q); print('they open it:',st(q)); wander(k,q,5); q.locator('#ride').tap(); q.wait_for_timeout(9000); k.shot(q); q.close()
    # a name in another alphabet, by hand
    q=k.new('/maze/',wait=600); q.locator('#make').tap(); q.wait_for_timeout(400); q.locator('dialog input').first.fill('أمل'); q.wait_for_timeout(200); print('arabic:',q.locator('#status').inner_text()); b=q.locator('#pad').bounding_box(); k.drag(q,[(b['x']+b['width']*(.12+.76*i/30),b['y']+b['height']*(.5+.34*math.sin(i*.75))) for i in range(31)],step=14); q.wait_for_timeout(300); k.shot(q); q.locator('#send').tap(); q.wait_for_timeout(300); m=k.copied(q); print('by hand',len(m)); q.close(); q=k.new(m,wait=900); print(st(q)); through(q,100000); k.shot(q); print(st(q)); q.close()
    # every name can be finished
    q=k.new('/maze/',wait=500); print('names that build:',q.evaluate("""async()=>{let ok=0,bad=[];for(const n of ['zoë','josé','nuñez','ana 2','q','ww','mississippi','abcdefghijkl','0123456789','françois','åsa','jörg','i','jj'])try{location.hash='';const d=document.querySelector('dialog'),i=d.querySelector('input'),t=d.querySelector('textarea');i.value=n;i.oninput();const before=window.__copied;document.querySelector('#send').click();await new Promise(r=>setTimeout(r,60));window.__copied!==before?ok++:bad.push(n)}catch(e){bad.push(n+' '+e)}return [ok,bad]}""")); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/maze/you/')): q=k.new(u,wait=700); print(name,st(q)[0]); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/maze/try-{eng}-{w}.jpg',620,8); k.b.close()
