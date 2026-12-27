import sys,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/truce/'
T=lambda g,s:re.sub(r'( / )+',' / ',g.locator(s).first.inner_text().replace('\n',' / ')) if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),T(g,'#start .story'),T(g,'#how'),'LETTER '+T(g,'#letter'),'HEARD '+T(g,'#heard'),'SAY '+T(g,'#say'),'HINT '+T(g,'#hint'),'ST '+T(g,'#status')) if x)
btn=lambda g:[x.inner_text().replace('\n',' ') or x.get_attribute('aria-label') for x in g.locator('button:visible').all()]
def knot(g):
    for _ in range(4):
        if not g.locator('#loop').is_visible(): break
        g.locator('#loop').tap(); g.wait_for_timeout(700)
def rest(g,ms=2500):
    g.wait_for_timeout(ms); 
    if g.locator('#skip').is_visible(): g.locator('#skip').tap(); g.wait_for_timeout(400)
with sync_playwright() as p:
    k=Kit(p,eng,w,h)
    a=k.new('/truce/',film=film); k.shot(a); print('wide',a.evaluate('document.documentElement.scrollWidth'),'|',page(a),btn(a))
    a.locator('#begin').tap(); a.wait_for_timeout(400); print('maker:',T(a,'#maker')[:700],btn(a)); k.shot(a)
    a.locator('#topic button, #topic input, #topic select').first.evaluate("e=>e.tagName")
    s=a.locator('#topic select'); s.count() and s.select_option(index=2); a.wait_for_timeout(100)
    if a.locator('#topic button').count(): a.locator('#topic button').nth(1).tap()
    for i in range(a.locator('#words input, #words textarea').count()): a.locator('#words input, #words textarea').nth(i).fill(['i was tired and i made it your problem','mo','jo'][min(i,2)])
    for i in range(a.locator('#part input:visible, #part textarea:visible').count()): 
        e=a.locator('#part input:visible, #part textarea:visible').nth(i); 
        if e.input_value()=='' and e.get_attribute('type') not in ('radio','checkbox'): e.fill(['i was tired and i made it your problem','jo','mo'][min(i,2)])
    a.locator('#add').tap(); a.wait_for_timeout(150); a.locator('#lines input, #lines textarea').first.fill('nobody mentions the gate'); k.shot(a); a.locator('#next').tap(); a.wait_for_timeout(500); print('after next:',T(a,'#error'),page(a),btn(a)); k.shot(a); knot(a); rest(a); print('tied:',page(a),btn(a)); k.shot(a)
    a.locator('#send').tap(); a.wait_for_timeout(400); l=k.copied(a); print('sent',len(l),l[:50])
    if film: k.film(a,'#reel',O+f'v-{eng}.mp4','#status')
    o=k.other(); b=o.new(l); b.wait_for_timeout(600); k.shot(b); rest(b,3500); print('they see:',page(b),btn(b)); k.shot(b)
    b.locator('#later').tap(); b.wait_for_timeout(700); print('  not yet:',page(b),btn(b)); k.shot(b); b.locator('#send').tap(); b.wait_for_timeout(300); l2=k.copied(b); print('  link',len(l2)); c=k.new(l2); rest(c); print('  first one gets:',page(c),btn(c)); k.shot(c); c.close()
    b.goto('about:blank'); b.goto(l); rest(b,3500); print('  thursday, same link:',btn(b)); b.locator('#yes').tap(); b.wait_for_timeout(500); knot(b); rest(b,3500); print('  yes:',page(b),btn(b)); k.shot(b); b.locator('#send').tap(); b.wait_for_timeout(300); l3=k.copied(b); print('  link',len(l3)); b.locator('#print').tap() if b.locator('#print').is_visible() else None; b.wait_for_timeout(1200); print('  treaty picture',b.locator('#picture').is_visible(),page(b)[-120:]); k.shot(b); b.close()
    d=k.new(l3); rest(d,4500); print('signed:',page(d),btn(d)); k.shot(d); d.close()
    e=k.other().new('/es/truce/'); print('es:',page(e),btn(e)); k.shot(e); e.locator('#begin').tap(); e.wait_for_timeout(300); print('es:',T(e,'#maker')[:500]); k.shot(e); e.close()
    for name,x in (('cut short',l[:-9]),('nothing','/truce/you/')): z=k.other().new(x,wait=700); print(name,page(z)[:200]); z.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
