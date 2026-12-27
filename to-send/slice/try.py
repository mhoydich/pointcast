import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/slice/'
say=lambda g:g.locator('#say').inner_text().replace('\n',' / '); act=lambda g:[b.inner_text() for b in g.locator('#actions button:visible').all()]; flags=lambda g:[b.get_attribute('aria-label') for b in g.locator('#flags button').all()]; info=lambda g:g.locator('#status').inner_text()
def eat(k,g,name,shots=False):
    g.locator(f'#flags button[aria-label="{name}"]').first.tap(); g.wait_for_timeout(500); heard=[]
    for _ in range(60):
        a=act(g); t=say(g)
        if t not in heard: heard.append(t)
        if shots: k.shot(g)
        if 'tell them' in a or any('back to the table' in x for x in a): break
        go=[x for x in a if x in ('yes','pull','take a bite')]
        if go: g.locator('#actions button:visible',has_text=go[0]).first.tap()
        g.wait_for_timeout(500)
    g.wait_for_timeout(1200); return heard,act(g)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/slice/'); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',g.locator('h1').inner_text(),say(g),act(g),flags(g))
    f=flags(g); print(eat(k,g,f[1],True)); k.shot(g); g.locator('#actions button',has_text='back to the table').tap(); g.wait_for_timeout(300); print(eat(k,g,f[2])); k.shot(g); g.locator('#say').tap(); g.wait_for_timeout(700); print('big:',repr(g.locator('#bigger p').inner_text()[:140]) if g.locator('#bigger[open]').count() else 'no'); 
    if g.locator('#bigger[open]').count(): g.locator('#bigger button').tap(); g.wait_for_timeout(200)
    g.close(); g=k.new('/slice/',film=True); g.locator('#make').tap(); g.wait_for_timeout(400); k.shot(g); print('kinds',g.locator('#cake option').all_inner_texts(),g.locator('#prize option').all_inner_texts()); g.locator('#send').tap(); g.wait_for_timeout(200); print('empty:',info(g)); g.locator('#maker textarea').fill('Mariam\nأمل\n지우\nmo\njuniper'); g.locator('#cake').select_option(index=1); g.locator('#prize').select_option(index=1); g.wait_for_timeout(150); print('fair:',g.locator('#fair').inner_text()); k.shot(g)
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(300); l=k.copied(g); print(info(g),len(l)); g.close(); won=None
    q=k.new(l); k.shot(q); print('theirs:',say(q),act(q),flags(q))
    for n in flags(q):
        r=eat(k,q,n); print(n.replace('\n',' '),'→',r)
        if any('tell' in x for x in r[1]): k.shot(q); q.locator('#actions button:visible',has_text='tell').first.tap(); q.wait_for_timeout(400); k.shot(q); print('report:',q.locator('#report p').inner_text(),'|',q.locator('#report textarea').input_value()[:160]); q.locator('#close').tap(); q.wait_for_timeout(200)
        if q.locator('#actions button',has_text='back to the table').count(): q.locator('#actions button',has_text='back to the table').tap(); q.wait_for_timeout(300)
    k.shot(q); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/slice/you/')): q=k.new(x,wait=600); print(name,q.locator('#bad').inner_text(),'|',flags(q)); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
