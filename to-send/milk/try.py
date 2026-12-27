import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/milk/'
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),T(g,'h1'),T(g,'#say'),T(g,'#list')[:600]) if x); tools=lambda g:[b.inner_text() for b in g.locator('#tools button:visible').all()]; b=lambda g,t:g.locator('dialog[open] button:visible' if g.locator('dialog[open]').count() else 'button:visible',has_text=t).first; info=lambda g:T(g,'#status')
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/milk/',film=film); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',page(g),tools(g)); g.locator('#make').tap(); g.wait_for_timeout(300); k.shot(g); f=g.locator('form'); f.locator('textarea').fill('milk\nbread\n2 lemons\nthe good olives, with stones'); f.locator('input').nth(0).fill('sam'); f.locator('input').nth(1).fill('jo'); g.wait_for_timeout(150); k.shot(g)
    if film: k.film(g,'form .film',O+f'v-{eng}.mp4','#status')
    b(g,'send it').tap(); g.wait_for_timeout(400); l=k.copied(g); print('sent:',info(g),len(l),'|',page(g))
    # oh, and
    b(g,'oh, and').tap(); g.wait_for_timeout(200); g.locator('form input').fill('eggs'); b(g,'add and send').tap(); g.wait_for_timeout(400); l2=k.copied(g); print('oh, and:',page(g)); g.close()
    # in the shop, on the first link, then the second
    q=k.new(l); k.shot(q); rows=q.locator('#list .tick'); print('shop:',page(q),tools(q)); rows.nth(0).tap(); q.wait_for_timeout(700); rows.nth(1).tap(); q.wait_for_timeout(700); k.shot(q); print('two in:',T(q,'#say')); q.locator('#list .ask').nth(2).tap(); q.wait_for_timeout(300); f=q.locator('form'); [f.locator('input').nth(i).fill(x) for i,x in enumerate(('limes','a very big orange'))]; k.shot(q); b(q,'ask at home').tap(); q.wait_for_timeout(400); l3=k.copied(q); print('asked:',page(q)); q.goto(l2); q.wait_for_timeout(900); print('the second link here:',page(q)); k.shot(q)
    # at home: answer, send back
    a=k.new(l3); print('home:',page(a)); a.locator('#list .ask, #list .row button').filter(has_text='change').first.tap(); a.wait_for_timeout(300); k.shot(a); b(a,'limes').tap(); a.wait_for_timeout(500); l4=k.copied(a); print('answered:',page(a),len(l4)); a.close()
    q.goto(l4); q.wait_for_timeout(900); print('together:',page(q)); rows=q.locator('#list .tick')
    for i in range(rows.count()):
        if rows.nth(i).get_attribute('aria-pressed')=='false': rows.nth(i).tap(); q.wait_for_timeout(350)
    k.shot(q); print('all in:',T(q,'#say'),tools(q)); b(q,'checkout').tap(); q.wait_for_timeout(300); k.shot(q); print('till:',T(q,'dialog')); b(q,'scan the basket').tap(); 
    for t in (1500,2300,2600,2600): q.wait_for_timeout(t); print('  she says:',page(q)[:160]); k.shot(q)
    for _ in range(30):
        if q.locator('#list input').count(): break
        q.wait_for_timeout(500)
    print('and:',page(q),tools(q)); q.locator('#list input').first.fill('a doughnut'); k.shot(q); b(q,'print receipt').tap(); q.wait_for_timeout(700); print('receipt:',page(q),tools(q)); k.shot(q); b(q,'send the receipt home').tap(); q.wait_for_timeout(300); r=k.copied(q); q.close()
    z=k.new(r); 
    for t in (900,2500,2600,2600): z.wait_for_timeout(t); k.shot(z)
    for _ in range(30):
        if 'see the receipt' not in ' '.join(tools(z)): break
        z.wait_for_timeout(500)
    print('unpacked:',page(z),tools(z)); k.shot(z); z.close()
    for name,x in (('cut short',l[:-9]),('nothing','/milk/you/')): q=k.new(x,wait=600); print(name,page(q)[:160]); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
