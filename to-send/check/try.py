import sys,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv; O='/home/claude/work/check/'
T=lambda g,s:g.locator(s).first.inner_text().replace('\n',' / ') if g.locator(s).count() and g.locator(s).first.is_visible() else ''
page=lambda g:' | '.join(x for x in (T(g,'#bad'),'H1 '+T(g,'h1'),T(g,'#remark'),'WORK '+re.sub(r'( / )+',' / ',T(g,'#work')),'NOTICE '+T(g,'#notice'),'ST '+T(g,'#status')) if x)
btn=lambda g:[x.inner_text().replace('\n',' ') or x.get_attribute('aria-label') for x in g.locator('button:visible').all()]
def tap(g,s): b=g.locator('button:visible',has_text=re.compile('^'+re.escape(s))).first; b.scroll_into_view_if_needed(); b.tap(); g.wait_for_timeout(220)
with sync_playwright() as p:
    k=Kit(p,eng,w,h)
    a=k.new('/check/',film=film); k.shot(a); print('wide',a.evaluate('document.documentElement.scrollWidth'),'|',page(a)[:420],btn(a))
    tap(a,'split a check'); a.locator('#names').fill('Mo, Juniper\nأمل, 지우'); a.locator('#currency').fill('USD'); k.shot(a); tap(a,'next')
    for s,q,u in (('fries','1','7.95'),('noodles','2','14.50'),('one plate for the table','1','22.01'),('tea','3','3.25')):
        a.locator('#item').fill(s); a.locator('#qty').fill(q); a.locator('#unit').fill(u); tap(a,'add line')
    tap(a,'same again'); print('lines:',page(a)[:500]); k.shot(a); tap(a,'who had what?'); print('assign:',page(a)[:300]); k.shot(a)
    tap(a,'tax and tip') if a.locator('button:visible',has_text='tax and tip').count() else None; print('  too soon:',T(a,'#notice'))
    name=lambda n:(a.locator('#work .choices button').nth(n).tap(),a.wait_for_timeout(80))
    name(3); tap(a,'next line'); name(0); name(1); tap(a,'next line'); tap(a,'everybody'); tap(a,'next line'); name(2); tap(a,'next line'); tap(a,'share the rest') if a.locator('button:visible',has_text='share the rest').count() else tap(a,'everybody')
    k.shot(a); tap(a,'tax and tip'); a.locator('#tax').fill('6.11'); a.locator('#off').fill('5'); a.locator('#tip').select_option('pct'); a.wait_for_timeout(150); a.locator('#work .pills button').nth(2).tap(); a.wait_for_timeout(150); a.locator('#guest').select_option(index=3); a.wait_for_timeout(100); print('extras:',page(a)[:700]); k.shot(a); tap(a,'see the split'); a.wait_for_timeout(400); print('split:',page(a)[:900]); k.shot(a)
    m=[float(x) for x in re.findall(r'\$(\d+\.\d\d)|(?<![\d.])(\d+\.\d\d)(?![\d.])',T(a,'#work .slip')) for x in x if x]; print('  adds up:',m[:4],round(sum(m[:4]),2),'total',m[4] if len(m)>4 else None)
    a.locator('#send').tap(); a.wait_for_timeout(300); l=k.copied(a); print('sent',len(l),l[:50])
    if film: k.film(a,'#film',O+f'v-{eng}.mp4','#status')
    a.locator('#picture').tap(); a.wait_for_timeout(1500); print('picture:',a.locator('dialog[open] img').count(),T(a,'#panel')[:100]); k.shot(a); a.locator('#close').tap() if a.locator('#close').is_visible() else None
    r=[]
    for who,line in ((0,3),(3,1)):
        o=k.other(); b=o.new(l); (print('friend sees:',page(b)[:400]),k.shot(b)) if who==0 else None; b.locator('#work .choices button').nth(who).tap(); b.wait_for_timeout(500); print('  their slip:',T(b,'#work .slip')[:300]); who==0 and k.shot(b)
        tap(b,'change my lines'); b.locator('#work .entry').nth(line).tap(); b.wait_for_timeout(150); tap(b,'send changes'); b.wait_for_timeout(300); r.append(k.copied(b)); print('  reply',len(r[-1]),T(b,'#status')); b.close()
    tap(a,'open a reply'); a.locator('#replies').fill('\n'.join(r)); tap(a,'see replies'); a.wait_for_timeout(300); print('replies:',page(a)[:600]); k.shot(a)
    for _ in range(2): tap(a,'accept') if a.locator('button:visible',has_text='accept').count() else None
    print('after:',page(a)[:500]); a.locator('#send').tap(); a.wait_for_timeout(300); l3=k.copied(a); print('new link',len(l3)); a.close()
    e=k.other().new('/es/check/'); print('es:',page(e)[:300],btn(e)); k.shot(e); e.close()
    for name_,x in (('cut short',l[:-9]),('nothing','/check/you/')): z=k.other().new(x,wait=700); print(name_,page(z)[:160]); z.close()
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
