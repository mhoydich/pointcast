import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/myname/'
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),T(g,'#name'),'BITS '+T(g,'#bits'),T(g,'#cue'),T(g,'#voice'),T(g,'#key'),T(g,'#notes'),T(g,'#line'),T(g,'#notice'),T(g,'#status')) if x)
btn=lambda g:[x.inner_text().replace('\n',' ') for x in g.locator('button:visible').all()]
with sync_playwright() as p:
    k=Kit(p,eng,w,h)
    def other(l): a=k.new(l); a.evaluate('localStorage.clear();sessionStorage.clear()'); a.goto('about:blank'); a.goto(l if l.startswith('http') else B+l); a.wait_for_timeout(1100); return a
    def write(g,name,sounds,loud=(),lng=(),notes=(),shot=False):
        g.locator('#make').tap(); g.wait_for_timeout(300); g.locator('#input').fill(name); g.wait_for_timeout(300); print('  ',name,'cut as',T(g,'#parts')); I=g.locator('#sounds input'); 
        if I.count()!=len(sounds): print('   boxes',I.count(),'for',sounds); 
        for i in range(I.count()): I.nth(i).fill(sounds[min(i,len(sounds)-1)])
        if shot: print('   on each part:',g.locator('#sounds button').all_inner_texts()); k.shot(g)
        for i in loud: g.locator('#sounds button',has_text='stress').nth(i).tap()
        for i in lng: g.locator('#sounds button',has_text='long').nth(i).tap()
        for s,v in notes: g.locator(s).fill(v)
        g.wait_for_timeout(150); shot and k.shot(g); g.locator('#done').tap(); g.wait_for_timeout(700); print('   error',T(g,'#error'),'->',T(g,'#line'))
    g=k.new('/myname/',film=film); g.wait_for_timeout(900); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),'|',page(g),btn(g))
    write(g,'Niamh',['neev'],(0,),(0,),(('#like','rhymes with leave'),('#truth','it was my grandfather’s boat')),True); k.shot(g); print('  page:',page(g),btn(g))
    g.locator('#copy').tap(); g.wait_for_timeout(300); print('copied:',repr(k.copied(g))); g.locator('#save').tap(); g.wait_for_timeout(1500); print('picture:',T(g,'#notice'),g.evaluate("[...document.querySelectorAll('#image')].map(i=>[i.naturalWidth,i.naturalHeight,i.hidden])")); k.shot(g)
    if film: k.film(g,'#film',O+f'v-{eng}.mp4','#status')
    g.locator('#send').tap(); g.wait_for_timeout(500); l=k.copied(g); print('sent:',T(g,'#status'),len(l),l[:56])
    for name,s,loud in (('Oluwaseun',['oh','loo','wah','sheh','oon'],(3,)),('Nguyễn',['win'],(0,)),('Xochitl',['SO','cheel'],()),('지우',['jee','oo'],(0,)),('أمل',['AH','mal'],()),('Siobhán',['shi','vawn'],(1,)),('Anne-Marie',['an','muh','REE'],())):
        g.goto('about:blank'); g.goto(B+'/myname/'); g.wait_for_timeout(500); write(g,name,s,loud); g.locator('#copy').tap(); g.wait_for_timeout(250); print('   copied:',repr(k.copied(g)))
    g.close()
    a=other(l); print('they see:',page(a),btn(a)); k.shot(a); a.locator('#bits button').first.tap(); a.wait_for_timeout(1500); print('  after one:',T(a,'#cue'),btn(a)); a.locator('#play').tap() if a.locator('#play').is_visible() else None; a.wait_for_timeout(2600); print('  heard:',T(a,'#cue'),btn(a)); k.shot(a)
    for r in range(3):
        if a.locator('#tap').is_visible(): a.locator('#tap').tap(); a.wait_for_timeout(1300)
        print('  round',r+1,T(a,'#cue'),btn(a)[:6])
    k.shot(a)
    if a.locator('#reply').is_visible(): a.locator('#reply').tap(); a.wait_for_timeout(500); r=k.copied(a); print('  sent back:',len(r)); c=other(r); print('niamh sees:',page(c),btn(c)); k.shot(c); c.close()
    a.close(); e=k.new('/es/myname/'); e.wait_for_timeout(800); print('es:',page(e),btn(e)); k.shot(e); e.locator('#make').tap(); e.wait_for_timeout(300); e.locator('#input').fill('Xóchitl'); e.wait_for_timeout(200); k.shot(e); print('  ',e.locator('#sounds button').all_inner_texts()); e.close()
    for name,x in (('cut short',l[:-9]),('nothing','/myname/you/')): q=k.new(x,wait=700); print(name,page(q)[:160]); q.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
