import sys,io,base64; sys.path.insert(0,'/home/claude/work/house'); from tools import *
import cv2,numpy as np
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/guestroom/'
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),T(g,'#sample'),'H1 '+T(g,'h1'),'LINE '+T(g,'#line'),'NOTE '+T(g,'#note'),'HEARD '+T(g,'#heard'),'ERR '+T(g,'#error'),'ST '+T(g,'#status')) if x)
btn=lambda g:[x.inner_text().replace('\n',' ') or x.get_attribute('aria-label') for x in g.locator('button:visible').all()]
def qr(g):
    u=g.evaluate("()=>{const q=document.querySelector('#qr'),a=document.createElement('canvas');a.width=a.height=900;const c=a.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,900,900);c.imageSmoothingEnabled=false;c.drawImage(q,60,60,780,780);return a.toDataURL('image/png')}")
    im=cv2.imdecode(np.frombuffer(base64.b64decode(u.split(',')[1]),np.uint8),1); return cv2.QRCodeDetector().detectAndDecode(im)[0]
with sync_playwright() as p:
    k=Kit(p,eng,w,h)
    a=k.new('/guestroom/',film=film); k.shot(a); print('wide',a.evaluate('document.documentElement.scrollWidth'),'|',page(a),btn(a))
    a.locator('#light').tap(); a.wait_for_timeout(700); k.shot(a); a.locator('#sounds button').first.tap(); a.wait_for_timeout(900); print('noise:',T(a,'#heard')); k.shot(a)
    a.locator('#make').tap(); a.wait_for_timeout(300); a.locator('#ssid').fill('Juniper; House, 5G'); a.locator('#pass').fill('l0O1I;p"\\x:Zz'); a.locator('#add').select_option(index=2); a.wait_for_timeout(150); a.locator('#add').select_option(index=1); a.wait_for_timeout(150); a.locator('#facts textarea').nth(1).fill('the good towels are the ones that look too good to use. use them.'); a.locator('#help').fill('the biscuits. all of them.'); a.locator('#next').fill('mabel, number 9')
    for i in (0,3): a.locator('#pick button').nth(i).tap()
    k.shot(a); print('count',T(a,'#count')); a.locator('#send').tap(); a.wait_for_timeout(400); l=k.copied(a); print('sent',len(l),l[:54],'|',T(a,'#error'),T(a,'#status'))
    if film: k.film(a,'#film',O+f'v-{eng}.mp4','#status')
    a.locator('#print').tap(); a.wait_for_timeout(1800); print('fridge:',T(a,'#print'),T(a,'#status')); a.locator('#try').tap(); a.wait_for_timeout(600); print('trying:',page(a),btn(a)); k.shot(a); a.close()
    o=k.other(); b=o.new(l); print('guest sees:',page(b),btn(b)); k.shot(b); b.locator('#card').tap(); b.wait_for_timeout(300); print('house:',T(b,'#house')); k.shot(b); b.locator('#back').tap(); b.wait_for_timeout(200)
    b.locator('#wifi').tap(); b.wait_for_timeout(400); print('net:',T(b,'#net')); k.shot(b); b.locator('#copy').tap(); b.wait_for_timeout(200); print('copied:',repr(b.evaluate('window.C||null')) if False else T(b,'#copied'))
    b.locator('#scan').tap(); b.wait_for_timeout(400); print('QR says:',qr(b)); k.shot(b); b.locator('#back').tap(); b.wait_for_timeout(200); b.locator('#back').tap() if b.locator('#back').is_visible() else None; b.wait_for_timeout(200)
    b.locator('#write').tap(); b.wait_for_timeout(200); b.locator('#message').fill('slept like a stone. what WAS that at four?'); b.locator('#send').tap(); b.wait_for_timeout(300); l2=k.copied(b); print('reply',len(l2)); b.close()
    c=k.other().new(l2); print('home again:',page(c),btn(c)); k.shot(c); c.close()
    d=k.other().new('/guestroom/'); d.locator('#make').tap(); d.wait_for_timeout(200)
    for net,pw,op in (('🐌 upstairs','',True),('casa de أمل','contraseña ñandú',False),('MY:NET\\','12345678',False)):
        d.locator('#ssid').fill(net); 
        if op: d.locator('#open').check()
        else: d.locator('#open').uncheck(); d.locator('#pass').fill(pw)
        d.locator('#send').tap(); d.wait_for_timeout(300); x=k.copied(d); e=k.other().new(x); e.locator('#wifi').tap(); e.wait_for_timeout(300); s=T(e,'#join'); e.locator('#scan').tap(); e.wait_for_timeout(300); print(net,'|',s,'| QR',qr(e)); e.close()
    d.close(); s=k.other().new('/es/guestroom/'); print('es:',page(s),btn(s)); k.shot(s); s.locator('#make').tap(); s.wait_for_timeout(300); k.shot(s); print('es:',T(s,'#desk')[:500]); s.close()
    for name,x in (('cut short',l[:-9]),('nothing','/guestroom/you/')): z=k.other().new(x,wait=700); print(name,page(z)[:200]); z.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
