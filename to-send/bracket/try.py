import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/bracket/'
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),T(g,'h1'),T(g,'#round'),T(g,'#say'),T(g,'#hint'),T(g,'#result'),T(g,'#prompt'),T(g,'#notice'),T(g,'#group')[:420]) if x); info=lambda g:T(g,'#status')
with sync_playwright() as p:
    k=Kit(p,eng,w,h)
    def other(link): a=k.new(link); a.evaluate('localStorage.clear();sessionStorage.clear()'); a.goto('about:blank'); a.goto(link if link.startswith('http') else B+link); a.wait_for_timeout(1300); return a
    def play(g,which,name,shot=False,sign=True):
        for i in range(7):
            if shot and i in (0,3,6): k.shot(g)
            print('  ',T(g,'#left'),'v',T(g,'#right'),'->',which[i]) if shot else None
            g.locator('#left' if which[i]=='l' else '#right').tap(); g.wait_for_timeout(1500)
        if shot: k.shot(g); print('  after seven:',page(g))
        if sign: g.locator('#name').fill(name); g.locator('#seal').tap(); g.wait_for_timeout(1200)
        if shot: k.shot(g); print('  signed:',page(g))
    g=k.new('/bracket/',film=film); g.wait_for_timeout(500); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',page(g)); play(g,'lrlrlrl','sam',True)
    g.locator('#send').tap(); g.wait_for_timeout(500); l=k.copied(g); print('sent:',info(g),len(l))
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#status')
    g.close()
    a=other(l); print('jo opens it:',page(a)); k.shot(a); play(a,'lllrrrl','jo'); print('jo signed:',page(a)); k.shot(a); a.locator('#send').tap(); a.wait_for_timeout(400); l1=k.copied(a); a.close()
    b=other(l); play(b,'rrrrllr','mo'); print('mo signed:',page(b)[:200]); b.locator('#send').tap(); b.wait_for_timeout(400); l2=k.copied(b)
    b.locator('#mix summary').tap(); b.locator('#reply').fill(l1); b.locator('#combine').tap(); b.wait_for_timeout(900); print('combined:',T(b,'#merged'),'|',page(b)); k.shot(b); b.locator('#board summary').tap(); b.wait_for_timeout(300); print('board:',T(b,'#games')[:200]); k.shot(b); b.close()
    m=k.new('/bracket/'); m.locator('#make').tap(); m.wait_for_timeout(400); k.shot(m); print('sets:',T(m,'#sets')[:300]); m.locator('#own').tap(); m.wait_for_timeout(300); m.locator('#topic').fill('what to watch tonight'); F=m.locator('#fields input')
    for i in range(F.count()): F.nth(i).fill(['the one with the boat','a documentary about eels','jo’s pick','the long one','something old','the sequel','أمل chooses','nothing. we talk.'][i])
    k.shot(m); m.locator('#draw').tap(); m.wait_for_timeout(900); print('own eight:',page(m),'|',T(m,'#left'),'v',T(m,'#right')); k.shot(m); m.close()
    for name,x in (('cut short',l[:-9]),('nothing','/bracket/you/')): q=k.new(x,wait=600); print(name,page(q)[:200]); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
