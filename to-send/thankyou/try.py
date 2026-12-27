import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/thankyou/'
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),T(g,'#caption'),'SPOKEN '+g.locator('#spoken').inner_text().replace('\n',' / '),T(g,'#status')) if x)
btn=lambda g:[x.inner_text().replace('\n',' ') for x in g.locator('button:visible').all()]
with sync_playwright() as p:
    k=Kit(p,eng,w,h)
    def other(l): a=k.new(l); a.evaluate('localStorage.clear();sessionStorage.clear()'); a.goto('about:blank'); a.goto(l if l.startswith('http') else B+l); a.wait_for_timeout(1100); return a
    g=k.new('/thankyou/',film=film); g.wait_for_timeout(900); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',page(g),btn(g)); g.locator('#turn').tap(); g.wait_for_timeout(600); k.shot(g); print('back:',page(g))
    g.locator('#make').tap(); g.wait_for_timeout(400); print('presents:',g.locator('#gift option').all_inner_texts()); print('how:',g.locator('fieldset label').all_inner_texts()); g.locator('#giver').fill('aunt jo'); g.locator('#from').fill('mo'); g.locator('#gift').select_option(index=1); g.locator('fieldset label').nth(5).tap(); g.locator('#detail').fill('it was good to hear your voice on friday.'); g.wait_for_timeout(200); k.shot(g); print('maker',btn(g))
    g.locator('#maker button[type=submit], #maker form button:not([type=button])').last.tap(); g.wait_for_timeout(900); print('made:',T(g,'#error'),page(g),btn(g)); k.shot(g)
    g.locator('#edit').tap(); g.wait_for_timeout(400); f=g.locator('#maker textarea:visible'); print('lines to change:',[x.input_value() for x in f.all()]); k.shot(g); f.nth(2).fill('i’m a little big. so is the thank you.') if f.count()>2 else None; g.locator('#maker form button:not([type=button])').last.tap(); g.wait_for_timeout(800); print('changed:',page(g),btn(g)); k.shot(g)
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(500); l=k.copied(g); print('sent:',T(g,'#status'),len(l),l[:56]); g.close()
    a=other(l); print('aunt jo sees:',page(a),btn(a)); k.shot(a); a.locator('#turn').tap(); a.wait_for_timeout(700); print('  turned:',page(a),btn(a)); k.shot(a); a.locator('#read').tap(); a.wait_for_timeout(300); print('  large:',T(a,'#bigger')); a.keyboard.press('Escape'); a.wait_for_timeout(300); a.locator('#answer').fill('come and get the other half of the wool.'); a.locator('#respond').tap(); a.wait_for_timeout(600); r=k.copied(a); print('  answered:',T(a,'#status'),len(r)); a.close()
    b=other(r); print('mo sees:',page(b),btn(b)); k.shot(b); b.locator('#turn').tap(); b.wait_for_timeout(600); print('  turned:',page(b)); k.shot(b); b.close()
    all12=k.new('/thankyou/'); all12.locator('#make').tap(); all12.locator('#giver').fill('nana'); all12.locator('#from').fill('mo'); n=all12.locator('#gift option').count()
    for i in range(1,n):
        all12.locator('#gift').select_option(index=i); all12.locator('fieldset label').nth(i%5).tap(); all12.locator('#maker form button:not([type=button])').last.tap(); all12.wait_for_timeout(350); print('  ',i,all12.locator('#spoken').inner_text().replace('\n',' / ')); all12.locator('#edit').tap(); all12.wait_for_timeout(150)
    all12.close()
    e=k.new('/es/thankyou/'); e.wait_for_timeout(700); print('es:',page(e),btn(e)); e.locator('#turn').tap(); e.wait_for_timeout(500); print('  ',page(e)); k.shot(e); e.close()
    for name,x in (('cut short',l[:-9]),('nothing','/thankyou/you/')): q=k.new(x,wait=700); print(name,page(q)[:160]); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
