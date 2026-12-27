import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/beans/'
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),T(g,'#caption'),'VOICE '+T(g,'#voice'),T(g,'#prize'),T(g,'#deadline'),T(g,'#sample'),T(g,'#error'),'SEALED '+T(g,'#sealed'),'RESULT '+T(g,'#result'),T(g,'#notice'),T(g,'#status')) if x)
btn=lambda g:[x.inner_text().replace('\n',' ') or x.get_attribute('aria-label') for x in g.locator('button:visible').all()]
with sync_playwright() as p:
    k=Kit(p,eng,w,h)
    a=k.new('/beans/',film=film,wait=1800); k.shot(a); print('wide',a.evaluate('document.documentElement.scrollWidth'),'|',page(a)[:600],btn(a)); a.locator('#large').tap(); a.wait_for_timeout(900); print('described:',T(a,'#bigger')[:600]); a.locator('#bigger button').tap(); a.wait_for_timeout(200)
    for b in ('#right','#zoom','#light'): a.locator(b).tap(); a.wait_for_timeout(400)
    k.shot(a); print('closer:',T(a,'#voice')); x=a.locator('#tools button',has_text='shake'); x.first.tap() if x.count() else None; a.wait_for_timeout(1500); print('shaken:',T(a,'#voice'))
    a.locator('#new').tap(); a.wait_for_timeout(400); print('things:',a.locator('#things button, #things label').all_inner_texts(),'jars:',a.locator('#jars button, #jars label').all_inner_texts()); a.locator('#things button, #things label').nth(4).tap(); a.locator('#jars button, #jars label').nth(1).tap(); a.locator('#label').fill('grandpa’s socks'); a.locator('#gift').fill('picks the film'); k.shot(a); a.locator('#make button.red').tap(); a.wait_for_timeout(1500); print('mine:',page(a)[:500],btn(a)); k.shot(a)
    def guess(g,n,v): g.locator('#name').fill(n); g.locator('#number').fill(v); g.locator('#guess button.red').tap(); g.wait_for_timeout(500); return T(g,'#error')+' '+T(g,'#sealed')+' '+T(g,'#notice')
    print(' jo:',guess(a,'jo','420')); a.locator('#send').tap(); a.wait_for_timeout(400); l=k.copied(a); print('sent',len(l),l[:52]); back=[]; pic=None
    for n,v in (('mabel','300'),('sam','1,000,000'),('sam','512'),('지우','abc'),('지우','450'),('أمل','٤٣٠')):
        o=k.other(); g=o.new(l,wait=1500); r=guess(g,n,v); print(' ',n,v,':',r); 
        if n=='mabel': k.shot(g); print('   she sees',page(g)[:400],btn(g))
        if T(g,'#sealed'): g.locator('#send').tap(); g.wait_for_timeout(300); back.append(k.copied(g))
        px=g.evaluate("(()=>{const c=document.querySelector('#glass'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let s=0;for(let i=0;i<d.length;i+=404)s=(s*31+d[i])>>>0;return s})()"); pic is None and print('   jar',px); g.close(); o.c.close()
    for x in back: a.goto('about:blank'); a.goto(x); a.wait_for_timeout(700)
    print('all in:',page(a)[:500],btn(a)); k.shot(a); a.locator('#finish').tap(); a.wait_for_timeout(300); print('sure?',T(a,'#confirm')); a.locator('#yes').tap(); a.wait_for_timeout(5000); k.shot(a); print('count:',T(a,'#voice'),btn(a)); a.locator('#skip').tap() if a.locator('#skip').is_visible() else None; a.wait_for_timeout(2500); print('result:',page(a)[:1500],btn(a)); k.shot(a); a.locator('#send').tap(); a.wait_for_timeout(300); l2=k.copied(a); print('sent',len(l2))
    if film: k.film(a,'#film',O+f'v-{eng}.mp4','#status')
    a.locator('#picture').tap(); a.wait_for_timeout(1200); print('picture',a.evaluate("[document.querySelector('#photo').naturalWidth,document.querySelector('#photo').naturalHeight,document.querySelector('#photo').hidden]"),T(a,'#status')); a.close()
    z=k.other().new(l2,wait=1500); print('later:',page(z)[:700],btn(z)); k.shot(z); z.close()
    e=k.other().new('/es/beans/',wait=1500); print('es:',page(e)[:600],btn(e)); k.shot(e); e.locator('#new').tap(); e.wait_for_timeout(300); print('es:',T(e,'#maker')[:500]); e.close()
    for name,x in (('cut short',l[:-9]),('nothing','/beans/you/')): z=k.other().new(x,wait=700); print(name,page(z)[:160]); z.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
