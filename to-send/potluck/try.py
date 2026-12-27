import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/potluck/'
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),T(g,'#title'),T(g,'#when'),T(g,'#voice'),T(g,'#ask'),T(g,'#needs'),T(g,'#hint'),T(g,'#double'),T(g,'#list')[:400]) if x)
info=lambda g:T(g,'#status')
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/potluck/',film=film); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',page(g)); g.locator('#new').tap(); g.wait_for_timeout(300); k.shot(g)
    g.locator('#what').fill('new year’s eve'); g.locator('#day').fill('2026-12-31'); g.locator('#hour').fill('19:30'); g.locator('#host').fill('sam'); g.locator('#have').fill('a ham\nchairs for nine'); g.locator('#want').fill('ice cubes\ncheese\na big spoon\nsomething green'); print('quick:',T(g,'#quick')); k.shot(g); g.locator('#open').tap(); g.wait_for_timeout(700); k.shot(g); print('laid:',page(g)); g.locator('#send').tap(); g.wait_for_timeout(400); l=k.copied(g); print('sent:',info(g),len(l))
    if film: k.film(g,'#reel',O+f'v-{eng}.mp4','#status')
    g.close()
    def guest(link,name,own=None,inside='',me=False,pick=None,shot=False):
        a=k.new(link); a.evaluate('localStorage.clear()'); a.goto('about:blank'); a.goto(link if link.startswith('http') else B+link); a.wait_for_timeout(1000)
        if shot: k.shot(a)
        print(name,'sees:',page(a)); (a.locator('#needs button',has_text=pick).first if pick else a.locator('#join')).tap(); a.wait_for_timeout(300); a.locator('#name').fill(name)
        if own: a.locator('#own').fill(own)
        if inside: a.locator('#inside').fill(inside)
        a.wait_for_timeout(150)
        if shot: k.shot(a)
        a.locator('#me' if me else '#save').tap(); a.wait_for_timeout(700)
        if shot: k.shot(a)
        if a.locator('dialog[open]').count(): print('  still open:',T(a,'dialog[open] [role=alert]')); k.shot(a)
        a.locator('#send').tap(); a.wait_for_timeout(400); r=k.copied(a); print('  sent:',info(a),len(r),'|',page(a)[:300]); return a,r
    a,l1=guest(l,'jo',pick='ice',shot=True); a.close()
    b,l2=guest(l,'mo',own='cake',inside='almonds, eggs',shot=True)      # crossed: from the first link too
    # put the two together on mo's phone
    b.locator('#cross summary').tap(); b.locator('#other').fill(l1); b.locator('#combine').tap(); b.wait_for_timeout(600); print('combined:',T(b,'#result'),'|',page(b)); k.shot(b); b.locator('#send').tap(); b.wait_for_timeout(400); l3=k.copied(b); print(len(l3)); b.close()
    c,l4=guest(l3,'أمل',me=True,shot=True); c.close()
    # the wrong other link
    d=k.new(l4); d.locator('#cross summary').tap(); d.locator('#other').fill('https://pointcast.xyz/potluck/'); d.locator('#combine').tap(); d.wait_for_timeout(300); print('wrong link:',T(d,'#result')); d.close()
    # the morning after
    m=k.new(l4); m.clock.set_fixed_time(__import__('datetime').datetime(2027,1,1,17,0,tzinfo=__import__('datetime').timezone.utc)); m.reload(); m.wait_for_timeout(1500); print('morning after:',page(m)); k.shot(m) 
    x=m.locator('#list button').first
    if x.count(): x.tap(); m.wait_for_timeout(400); print('  took home:',page(m)); k.shot(m)
    m.close()
    for name,x in (('cut short',l4[:-9]),('nothing','/potluck/you/')): q=k.new(x,wait=600); print(name,page(q)[:200]); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
