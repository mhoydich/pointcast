import sys,math; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/overhere/'
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),'H1 '+T(g,'h1'),'MEET '+T(g,'#meet'),'ANSWER '+T(g,'#answer'),'SAID '+T(g,'#said'),'TIP '+T(g,'#tip'),'ST '+T(g,'#status'),'OFF '+T(g,'#offline')) if x)
btn=lambda g:[x.inner_text().replace('\n',' ') or x.get_attribute('aria-label') for x in g.locator('button:visible').all()]
with sync_playwright() as p:
    k=Kit(p,eng,w,h)
    a=k.new('/overhere/',film=film); a.wait_for_timeout(900); k.shot(a); print('wide',a.evaluate('document.documentElement.scrollWidth'),'|',page(a),btn(a))
    a.locator('#hold').tap(); a.wait_for_timeout(700); k.shot(a); a.wait_for_timeout(5500); k.shot(a); a.wait_for_timeout(6000); k.shot(a); a.locator('#screen').tap(); a.wait_for_timeout(500); print('after hold:',page(a))
    a.locator('#make').tap(); a.wait_for_timeout(400); a.locator('#words').fill('TEAM NOODLE'); a.locator('#icons button').nth(3).tap(); a.locator('#where').fill('under the big clock'); a.locator('#when').fill('23:40'); k.shot(a); a.locator('#send').tap(); a.wait_for_timeout(500); l=k.copied(a); print('sent',len(l),l[:52],'|',T(a,'#status'))
    a.locator('#use').tap(); a.wait_for_timeout(700); k.shot(a); print('mine:',page(a),btn(a))
    a.locator('#hold').tap(); a.wait_for_timeout(500)
    # measure: does anything flash?  mean brightness of the held screen every 100 ms for 21 s
    lum=a.evaluate("""async()=>{const c=document.querySelector('#screen canvas'),o=document.createElement('canvas');o.width=o.height=8;const g=o.getContext('2d',{willReadFrequently:true}),r=[];const t0=performance.now();while(performance.now()-t0<21000){g.drawImage(c,0,0,8,8);const d=g.getImageData(0,0,8,8).data;let s=0;for(let i=0;i<d.length;i+=4)s+=.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];r.push(Math.round(s/64));await new Promise(z=>setTimeout(z,100))}return r}""")
    d=[abs(x-y) for x,y in zip(lum,lum[1:])]; print('held brightness',min(lum),max(lum),'biggest step in 0.1 s',max(d)); a.locator('#screen').tap(); a.wait_for_timeout(300)
    if film: k.film(a,'#film',O+f'v-{eng}.mp4','#status')
    a.locator('#picture').tap(); a.wait_for_timeout(1500); print('picture button:',T(a,'#picture'))
    o=k.other(); b=o.new(l); b.wait_for_timeout(700); print('friend sees:',page(b),btn(b)); k.shot(b); b.locator('#hold').tap(); b.wait_for_timeout(600); k.shot(b)
    b.context.set_offline(True); b.wait_for_timeout(1500); b.locator('#screen').tap(); b.wait_for_timeout(300); b.locator('#hold').tap(); b.wait_for_timeout(500); print('  offline and still up:',b.locator('#screen').is_visible()); b.locator('#screen').tap(); b.context.set_offline(False)
    b.locator('#found').tap(); b.wait_for_timeout(1600); print('  found:',page(b)); k.shot(b)
    b.locator('#reply').tap(); b.wait_for_timeout(400); print('  answers:',[x.inner_text() for x in b.locator('#choices button').all()]); k.shot(b); b.locator('#choices button').nth(2).tap(); b.wait_for_timeout(400); l2=k.copied(b); print('  reply link',len(l2))
    c=k.other().new(l2); c.wait_for_timeout(700); print('back home:',page(c)); k.shot(c); c.close()
    e=k.other().new('/es/overhere/'); e.wait_for_timeout(700); print('es:',page(e),btn(e)); k.shot(e); e.locator('#hold').tap(); e.wait_for_timeout(600); k.shot(e); e.close()
    ar=k.other().new('/overhere/'); ar.locator('#make').tap(); ar.wait_for_timeout(200); ar.locator('#words').fill('هنا نحن يا أمل'); ar.locator('#use').tap(); ar.wait_for_timeout(300); ar.locator('#hold').tap(); ar.wait_for_timeout(500); k.shot(ar); ar.close()
    for name,x in (('cut short',l[:-9]),('nothing','/overhere/you/')): z=k.other().new(x,wait=700); print(name,page(z)[:200]); z.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
