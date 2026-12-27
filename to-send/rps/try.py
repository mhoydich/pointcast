import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:(g.locator('h2').inner_text(),g.locator('#say').inner_text()[:90],[b.inner_text() for b in g.locator('nav button').all() if b.is_visible()])
def b(g,name,ms=250): g.locator('nav button').filter(has_text=name).first.tap(); g.wait_for_timeout(ms)
def me(g,name,stakes=None,sleeve=None):
    if stakes: g.locator('dialog input').nth(0).fill(stakes)
    g.locator('[aria-label="your name"]').fill(name)
    if sleeve: g.locator('[aria-label="sleeve"]').select_option(sleeve)
def wait(g,t=9000):
    g.wait_for_function("()=>{const n=[...document.querySelectorAll('nav button')].map(b=>b.textContent).join();return n&&!n.includes('carry on')}",timeout=t); g.wait_for_timeout(150)
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/rps/',wait=800); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g)); b(g,'set the stakes'); me(g,'juniper','who calls the landlord','midnight stars'); k.shot(g); g.locator('form button').first.tap(); g.wait_for_timeout(300); print('one:',st(g)); r=g.locator('canvas:not(#swatch)').bounding_box(); c=(r['x']+r['width']*.5,r['y']+r['height']*.62); k.drag(g,[(c[0]-i*8,c[1]) for i in range(10)],step=20); g.wait_for_timeout(200); k.shot(g); g.wait_for_timeout(500); print('two:',st(g)); b(g,'paper',700); b(g,'scissors',700); k.shot(g); print('sealed:',st(g)); b(g,'send it',300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l+'.',film=True,wait=800); k.shot(q); print('they open it:',st(q)); b(q,'step up'); me(q,'sam'); q.locator('form button').first.tap(); q.wait_for_timeout(300); print(st(q))
    for i,m in enumerate(('scissors','paper','rock')):
        b(q,m,1900); 
        if i<2: k.shot(q)
        wait(q); print('  round',i+1,st(q))
        if 'send it' in st(q)[2]: break
    k.shot(q); print('result:',st(q))
    if film: k.film(q,'nav button:nth-child(2)',f'/home/claude/work/rps/v-{eng}.mp4','#status')
    b(q,'send it',300); x=k.copied(q); print('back',len(x)); q.close()
    q=k.new(x,wait=800); k.shot(q); print('home:',st(q)); b(q,'watch',300)
    q.wait_for_function("()=>[...document.querySelectorAll('nav button')].some(b=>b.textContent=='again')",timeout=25000); k.shot(q); print('watched:',st(q)); b(q,'best of five',300); f=k.copied(q); print('five:',len(f or '')); q.close(); q=k.new(f,wait=700); print(st(q)); q.close()
    q=k.new('/rps/',wait=300); u=q.evaluate("()=>location.origin+'/rps/you/#'+GIFT.write(['who does the dishes',3,['أمل',2,'#3377ff',1,13],['jo',5,'#f7ad68',0,13]])"); q.close(); q=k.new(u,wait=700); b(q,'watch',300); q.wait_for_function("()=>[...document.querySelectorAll('nav button')].some(b=>b.textContent=='again')",timeout=30000); k.shot(q); print('three ties:',st(q)); q.close()
    for name,x in (('cut short',l[:-9]),('nothing','/rps/you/')): q=k.new(x,wait=700); print(name,st(q)[1]); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/rps/try-{eng}-{w}.jpg',600,9); k.b.close()
