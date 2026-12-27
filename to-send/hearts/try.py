import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/hearts/'
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),T(g,'#by'),T(g,'#say'),T(g,'#change'),'WORDS '+T(g,'#words'),T(g,'#stored'),T(g,'#status')) if x and x!='WORDS ')
btn=lambda g:[x.inner_text().replace('\n',' ') for x in g.locator('button:visible').all()]
with sync_playwright() as p:
    k=Kit(p,eng,w,h)
    def other(l): a=k.new(l); a.evaluate('localStorage.clear();sessionStorage.clear()'); a.goto('about:blank'); a.goto(l if l.startswith('http') else B+l); a.wait_for_timeout(1100); return a
    g=k.new('/hearts/',film=film); g.wait_for_timeout(900); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',page(g),btn(g))
    g.locator('button:visible',has_text='make your box').first.tap(); g.wait_for_timeout(500); k.shot(g); g.locator('#shelf summary').tap(); g.wait_for_timeout(200); print('ideas:',[x.replace('\n','/') for x in g.locator('#ideas button').all_inner_texts()]); 
    def stamp(s): g.locator('#type').fill(s); g.wait_for_timeout(250); a=T(g,'#advice'); g.locator('#tools button').first.tap(); g.wait_for_timeout(900); return a
    print('tools',g.locator('#tools button').all_inner_texts())
    for s in ('STILL U','SAVED U\nA FRY','NICE\nHAT','أمل'): print('  stamp',repr(s),stamp(s),'|',T(g,'#count'))
    print('  too long:',stamp('see you tomorrow'),g.locator('#fix').is_visible() and btn(g)); 
    if g.locator('#fix').is_visible(): g.locator('#yes').tap(); g.wait_for_timeout(300); print('   fixed to',repr(g.locator('#type').input_value()),T(g,'#advice')); g.locator('#tools button').first.tap(); g.wait_for_timeout(700)
    k.shot(g); b=[x for x in g.locator('#tools button').all() if 'blank' in x.inner_text()]; b and b[0].tap(); g.wait_for_timeout(600); print('  packed:',T(g,'#count'),T(g,'#batch')); g.locator('#to').fill('mabel'); g.locator('#from').fill('jo'); k.shot(g); print('maker',btn(g)[-8:]); film and k.film(g,'#film',O+f'v-{eng}.mp4','#status'); g.locator('#send').tap(); g.wait_for_timeout(500); l=k.copied(g); print('sent:',T(g,'#status'),len(l),l[:56]); g.locator('#try').tap(); g.wait_for_timeout(1200); print('trying:',T(g,'#error'),page(g),btn(g)); k.shot(g)
    n=g.locator('nav button:visible'); 
    if n.count(): print('nav',n.all_inner_texts()); n.last.tap(); g.wait_for_timeout(4200); print('tipped:',page(g),btn(g)); k.shot(g)
    g.close()
    a=other(l); print('mabel sees:',page(a),btn(a)); k.shot(a); a.locator('nav button:visible').last.tap(); a.wait_for_timeout(4200); print('  tipped:',page(a),btn(a)); k.shot(a)
    for i in range(14):
        B2=[x for x in a.locator('#actions button:visible').all()]; names=[x.inner_text() for x in B2]; W=a.locator('#words button'); todo=[j for j in range(W.count())]
        hit=next((x for x in B2 if x.inner_text() in ('turn it over','join it','push it together','join the halves','put it together')),None)
        if hit: hit.tap(); a.wait_for_timeout(500); continue
        if i<W.count(): W.nth(i).tap(); a.wait_for_timeout(300)
        if i==6: print('   actions on one:',names)
    print('  opened:',page(a),btn(a)); k.shot(a)
    r=None
    if a.locator('#post').is_visible(): a.locator('#send').tap(); a.wait_for_timeout(500); r=k.copied(a); print('  answered:',T(a,'#status'),len(r))
    a.close()
    if r: c=other(r); print('jo sees:',page(c),btn(c)); c.locator('nav button:visible').last.tap() if c.locator('nav button:visible').count() else None; c.wait_for_timeout(4200); print('  ',page(c)); k.shot(c); c.close()
    e=k.new('/es/hearts/'); e.wait_for_timeout(800); print('es:',page(e),btn(e)); k.shot(e); e.locator('nav button:visible, #make:visible').first.tap(); e.wait_for_timeout(300); e.locator('#shelf summary').tap(); e.wait_for_timeout(200); print('  ideas:',[x.replace('\n','/') for x in e.locator('#ideas button').all_inner_texts()]); k.shot(e); e.close()
    for name,x in (('cut short',l[:-9]),('nothing','/hearts/you/')): q=k.new(x,wait=700); print(name,page(q)[:160]); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
