import sys,math; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/bicycle/'
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),T(g,'#hello'),T(g,'#cloth'),T(g,'#time'),'NOTE '+T(g,'#note'),'TICKET '+T(g,'#slip'),T(g,'#count'),T(g,'#status')) if x)
btn=lambda g:[x.inner_text().replace('\n',' ') or x.get_attribute('aria-label') for x in g.locator('button:visible').all()]
def ring(x,y,r,n=18,a0=0,turn=2*math.pi*1.03): return [(x+r*math.cos(a0+turn*i/n),y+r*math.sin(a0+turn*i/n)) for i in range(n+1)]
def seg(*p,n=5): return [(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n) for a,b in zip(p,p[1:]) for i in range(n+1)]
BIKE=[ring(.29,.66,.17),ring(.72,.66,.17),seg((.29,.66),(.42,.38),(.64,.38),(.50,.66),(.29,.66)),seg((.42,.38),(.50,.66)),seg((.72,.66),(.63,.32),(.70,.28)),seg((.36,.33),(.47,.33)),seg((.50,.66),(.55,.74))]
SCRIB=[[(.3+.4*((i*37)%17)/17,.3+.4*((i*53)%19)/19) for i in range(40)]]
LINE=[seg((.2,.6),(.8,.55))]; WHEELS=[ring(.3,.6,.16),ring(.7,.6,.16)]; ONE=[ring(.5,.55,.25)]
CAT=[ring(.5,.5,.2),seg((.36,.36),(.38,.2),(.48,.3)),seg((.52,.3),(.62,.2),(.64,.36)),ring(.43,.47,.02,8),ring(.57,.47,.02,8),seg((.3,.55),(.42,.55)),seg((.58,.55),(.7,.55))]
FIG8=[ring(.3,.62,.15)+seg((.45,.62),(.5,.4),(.6,.4),(.55,.62))+ring(.7,.62,.15,a0=math.pi)]
with sync_playwright() as p:
    k=Kit(p,eng,w,h)
    def draw(g,D):
        b=g.locator('#street').bounding_box()
        for s in D: k.drag(g,[(b['x']+x*b['width'],b['y']+y*b['height']) for x,y in s],step=8); g.wait_for_timeout(60)
    def go(g,D,look=False):
        g.locator('#draw').tap(); g.wait_for_timeout(300); look and (print('drawing:',page(g),btn(g))); draw(g,D); g.wait_for_timeout(200); look and k.shot(g); t=T(g,'#time'); g.locator('#done').tap(); g.wait_for_timeout(1500); look and k.shot(g); w8=T(g,'#note'); g.locator('#skip').tap() if g.locator('#skip').is_visible() else None; g.wait_for_timeout(700); return t+' -> '+w8+' -> '+T(g,'#slip')+' '+T(g,'#note')
    a=k.new('/bicycle/',film=film); k.shot(a); print('wide',a.evaluate('document.documentElement.scrollWidth'),'|',page(a),btn(a)); print('a bicycle:',go(a,BIKE,True)); k.shot(a); print('  ',btn(a)); a.locator('#send').tap(); a.wait_for_timeout(400); l=k.copied(a); print('sent',len(l),l[:52])
    if film: k.film(a,'#film',O+f'v-{eng}.mp4','#status')
    for n,D in (('scribble',SCRIB),('one line',LINE),('two wheels',WHEELS),('one circle',ONE),('a cat',CAT),('all in one',FIG8)):
        o=k.other(); g=o.new('/bicycle/'); print(n,':',go(g,D)); n in ('a cat','nothing','scribble') and k.shot(g); g.close(); o.c.close()
    o=k.other(); b=o.new(l); print('sam sees:',page(b),btn(b)); k.shot(b); print('  draws:',go(b,WHEELS+[seg((.3,.6),(.7,.6))])); print('  ',page(b)[-400:],btn(b)); k.shot(b); b.locator('#all').tap() if b.locator('#all').is_visible() else None; b.wait_for_timeout(1500); k.shot(b); b.wait_for_timeout(300); b.locator('#skip').tap() if b.locator('#skip').is_visible() else None; b.wait_for_timeout(400); b.locator('#send').tap(); b.wait_for_timeout(300); l2=k.copied(b); print('  sent',len(l2)); b.close()
    a.goto('about:blank'); a.goto(l2); a.wait_for_timeout(700); print('back home:',page(a)[:300],btn(a)); k.shot(a); a.close()
    c=k.other().new('/bicycle/'); c.locator('#parts').tap(); c.wait_for_timeout(300); print('parts:',T(c,'#order')[:500]); k.shot(c); c.locator('#order button.red').tap(); c.wait_for_timeout(1500); c.locator('#skip').tap() if c.locator('#skip').is_visible() else None; c.wait_for_timeout(500); print('  ticket:',T(c,'#slip')); c.close()
    e=k.other().new('/es/bicycle/'); print('es:',page(e),btn(e)); k.shot(e); print('es draws:',go(e,BIKE)); k.shot(e); e.close()
    for name,x in (('cut short',l[:-9]),('nothing','/bicycle/you/')): z=k.other().new(x,wait=700); print(name,page(z)[:200]); z.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
