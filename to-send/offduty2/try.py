import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/offduty2/'
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
IDS='pelican spider hamster plant ants otter moles parrot guineapig newt dormouse socks bat sheep pigeon ferry'.split()
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/offduty/'); g.wait_for_timeout(900); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),T(g,'h1'),'|',T(g,'.lead'),'|',g.locator('ol li, ul li').count(),'pictures',g.locator('li img').count())
    g.locator('a[href="#second"]').first.tap(); g.wait_for_timeout(900); k.shot(g); print('second:',T(g,'#second'),'top',g.evaluate("Math.round(document.querySelector('#second').getBoundingClientRect().top)"))
    g.evaluate("scrollTo(0,document.documentElement.scrollHeight)"); g.wait_for_timeout(900); k.shot(g); g.close()
    for n in IDS:
        g=k.new(f'/offduty/{n}/'); g.wait_for_timeout(1500); k.shot(g); print(n,'|',T(g,'h1'),'|',T(g,'#place'),'|',T(g,'#line'),'|',T(g,'#job'),'| wide',g.evaluate('document.documentElement.scrollWidth')); g.close()
    if film:
        for n in ('pelican','ferry'): g=k.new(f'/offduty/{n}/',film=True); g.wait_for_timeout(700); g.locator('#write').tap(); g.wait_for_timeout(200); k.film(g,'#film',O+f'v-{n}.mp4','#sent'); g.close()
    s=k.new('/es/offduty/ants/'); s.wait_for_timeout(900); k.shot(s); print('es:',T(s,'h1'),T(s,'#place'),T(s,'#line'),T(s,'#job')); s.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',520,10); k.b.close()
