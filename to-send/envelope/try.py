import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/envelope/'
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),T(g,'h1'),T(g,'#names'),'SAY '+T(g,'#say'),'LETTER '+T(g,'#letter'),T(g,'#status'),'SEASON '+T(g,'#season')) if x)
btn=lambda g:[x.inner_text().replace('\n',' ') or x.get_attribute('aria-label') for x in g.locator('button:visible').all()]
with sync_playwright() as p:
    k=Kit(p,eng,w,h)
    a=k.new('/envelope/',film=film); k.shot(a); print('wide',a.evaluate('document.documentElement.scrollWidth'),'|',page(a)[:600],btn(a)); a.locator('summary').tap(); a.wait_for_timeout(200); print('why:',T(a,'details')); a.locator('summary').tap()
    a.locator('#make').tap(); a.wait_for_timeout(400); a.locator('#to').fill('mabel'); a.locator('#from').fill('jo'); n=a.locator('#greeting option').count(); print('greetings:',[x for x in a.locator('#greeting option').all_inner_texts()])
    for i in range(n): a.locator('#greeting').select_option(index=i); a.wait_for_timeout(60); print('   ',T(a,'#example')); i in (6,8) and k.shot(a)
    a.locator('#greeting').select_option(index=5); print('wishes:',a.locator('#wish option').count(),a.locator('#wish option').all_inner_texts()[:40]); a.locator('#wish').select_option(index=4); a.locator('#truth').fill('i still have the red scarf'); a.locator('#covers button, #covers input, #covers label').nth(3).tap(); a.wait_for_timeout(200); k.shot(a); a.locator('#send').tap(); a.wait_for_timeout(500); l=k.copied(a); print('sent',T(a,'#status'),len(l),l[:54])
    if film: k.film(a,'#film',O+f'v-{eng}.mp4','#status')
    a.close(); o=k.other(); b=o.new(l); print('she sees:',page(b)[:500],btn(b)); k.shot(b); b.locator('#left').tap(); b.wait_for_timeout(500); print('  one hand:',T(b,'#say'),btn(b)[:6]); b.locator('#right').tap(); b.wait_for_timeout(1200); k.shot(b)
    for _ in range(9):
        t=T(b,'#say'); x=[y for y in b.locator('#next button:visible').all()]
        if T(b,'#letter'): break
        print('  then:',t,btn(b)[:7]); (x[0].tap() if x else None); b.wait_for_timeout(1700)
    b.wait_for_timeout(1500); print('open:',page(b)[:700],btn(b)); k.shot(b); b.locator('#large').tap(); b.wait_for_timeout(300); print('  large:',T(b,'#bigger')[:300]); k.shot(b); b.locator('#bigger button').tap(); b.wait_for_timeout(200); b.locator('#thanks').tap(); b.wait_for_timeout(500); r=k.copied(b); print('  thanks sent',len(r),T(b,'#status')); c=k.other().new(r); print('jo sees:',page(c)[:400],btn(c)); k.shot(c); c.close(); b.close()
    e=k.other().new('/es/envelope/'); print('es:',page(e)[:500],btn(e)); k.shot(e); e.locator('#make').tap(); e.wait_for_timeout(300); print('es:',T(e,'#desk')[:420]); k.shot(e); e.close()
    for name,x in (('cut short',l[:-9]),('nothing','/envelope/you/')): z=k.other().new(x,wait=700); print(name,page(z)[:160]); z.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
