import sys,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/goldstar/'
T=lambda g,s:re.sub(r'( / )+',' / ',g.locator(s).first.inner_text().replace('\n',' / ')) if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),'H1 '+T(g,'h1'),T(g,'#welcome p'),'CUE '+T(g,'#cue'),'WORDS '+T(g,'#words'),'CHART '+T(g,'#chart'),'SAVED '+T(g,'#saved'),'ST '+T(g,'#status')) if x)
btn=lambda g:[x.inner_text().replace('\n',' ') or x.get_attribute('aria-label') for x in g.locator('button:visible').all()]
def steps(g,n=9):
    for _ in range(n):
        if g.locator('#result').is_visible(): return
        if g.locator('#next').is_visible() and g.locator('#next').is_enabled(): g.locator('#next').tap()
        g.wait_for_timeout(1000)
with sync_playwright() as p:
    k=Kit(p,eng,w,h)
    a=k.new('/goldstar/',film=film); k.shot(a); print('wide',a.evaluate('document.documentElement.scrollWidth'),'|',page(a),btn(a))
    a.locator('#give').tap(); a.wait_for_timeout(300); print('for:',[x.inner_text() for x in a.locator('#why option').all()]); a.locator('#to').fill('mo'); a.locator('#from').fill('juniper'); a.locator('#why').select_option('own'); a.wait_for_timeout(100); a.locator('#reason').fill('rang the dentist. finally.'); k.shot(a); a.locator('#maker button.red').tap(); a.wait_for_timeout(900); print('roll:',page(a),btn(a)); k.shot(a)
    b=a.locator('#desk').bounding_box(); k.drag(a,[(b['x']+b['width']*(.42+.02*i),b['y']+b['height']*(.62-.035*i)) for i in range(12)],step=16); a.wait_for_timeout(700); k.shot(a); print('peeled?',btn(a)); steps(a); print('written:',page(a),btn(a)); k.shot(a); a.locator('#smooth').tap() if a.locator('#smooth').is_visible() else None; a.wait_for_timeout(900); a.locator('#send').tap(); a.wait_for_timeout(300); l=k.copied(a); print('sent',len(l),l[:54])
    if film: k.film(a,'#film',O+f'v-{eng}.mp4','#status')
    o=k.other(); m=o.new(l); m.wait_for_timeout(600); print('mo sees:',page(m),btn(m)); k.shot(m); steps(m); m.wait_for_timeout(500); print('  open:',page(m),btn(m)); k.shot(m); m.locator('#large').tap(); m.wait_for_timeout(500); k.shot(m); m.keyboard.press('Escape'); m.wait_for_timeout(300); m.locator('#bigger button').tap() if m.locator('#bigger button').count() and m.locator('#bigger button').first.is_visible() else None; m.wait_for_timeout(500)
    m.locator('#keep').tap() if m.locator('#keep').is_visible() else None; m.wait_for_timeout(700); print('  kept:',page(m)[:500],btn(m)); k.shot(m); m.close()
    n=o.new('/goldstar/'); n.locator('#self').tap(); n.wait_for_timeout(300); print('one for me:',T(n,'#maker')[:260]); n.locator('#why').select_option(index=5); n.locator('#to').fill('mo'); k.shot(n); n.locator('#maker button.red').tap(); n.wait_for_timeout(900); print('  ',page(n)); k.shot(n); steps(n); n.locator('#keep').tap() if n.locator('#keep').is_visible() else None; n.wait_for_timeout(700); n.locator('#stars').tap() if n.locator('#stars').is_visible() else None; n.wait_for_timeout(500); print('  my stars:',page(n)[:600],btn(n)); k.shot(n)
    n.locator('#share').tap(); n.wait_for_timeout(400); l2=k.copied(n); print('  chart link',len(l2 or '')); n.close(); q=k.other().new(l2) if l2 else None
    if q: q.wait_for_timeout(500); print('somebody else sees the chart:',page(q)[:400],btn(q)); k.shot(q); q.close()
    e=k.other().new('/es/goldstar/'); print('es:',page(e),btn(e)); k.shot(e); e.close()
    for name,x in (('cut short',l[:-9]),('nothing','/goldstar/you/')): z=k.other().new(x,wait=700); print(name,page(z)[:200]); z.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
