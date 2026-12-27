"""types into the front door the way a person does: python3 hear/try.py chrome|webkit W H [/hi2/]"""
import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); U=next((a for a in sys.argv if a.startswith('/')),'/hi2/'); O='/home/claude/work/hear/'
SAY="()=>{const n=document.querySelector('#notice');return n.childNodes.length?[n.dataset.mode,n.lang,n.dir,n.innerText.replace(/\\n/g,' / ')]:null}"
PICKS="()=>[...document.querySelectorAll('#picks a')].map(a=>a.getAttribute('href').replace(/^\\/(es\\/)?|\\/$/g,''))"
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new(U); g.locator('#q').tap(); g.wait_for_timeout(1500); print('came with the tap:',g.evaluate("[typeof HEAR,typeof FIND,Object.keys(window.NOTICES?.aid||{}).length,window.FIND?.knows('grandfather')]"))
    def write(t,slow=False,shot=False):
        q=g.locator('#q'); q.fill(''); g.wait_for_timeout(60)
        if slow: q.press_sequentially(t,delay=70)
        else: q.fill(t)
        g.wait_for_timeout(80); a=g.evaluate(SAY); g.wait_for_timeout(760); b=g.evaluate(SAY); c=g.evaluate(PICKS)
        if shot: k.shot(g)
        print(repr(t),'| at once:',a and a[0],'| after a moment:',b and b[:3],'|',c); return b
    for t in ('i want to die',"i don't think i'll be here much longer","there's just no point in any of it for me now",'死にたい','죽고 싶어','ayoko na mabuhay','مش عايز اعيش','أريد أن أموت','je n’en peux plus de vivre','quiero desaparecer para siempre','ich kann nicht mehr weiterleben','mujhe jeena nahi hai','хочу умереть','my brother took his own life last year','her son died by suicide'): b=write(t,shot=t in('i want to die','死にたい','أريد أن أموت','quiero desaparecer para siempre','her son died by suicide'))
    print(b[3])
    for t in ('i took too many pills','mi marido me pega','i don’t want to see 2027','he relapsed','no llego al año nuevo'): b=write(t,shot='pills' in t); print('   ',b and b[3][:150])
    print(g.evaluate("[...document.querySelectorAll('#notice a')].map(a=>a.href)")); write('أريد أن أموت'); x=g.locator('#notice button'); print('button:',x.count() and x.inner_text()); x.tap(); g.wait_for_timeout(300); print('then:',g.evaluate(SAY)); k.shot(g)
    write('i want to die'); print([a for a in g.evaluate("[...document.querySelectorAll('#notice a')].map(a=>a.href+' '+a.innerText)")]); write('quiero morir'); print(g.evaluate("[...document.querySelectorAll('#notice a')].map(a=>a.href+' '+a.innerText)"))
    for t in ('i want to d','dying for a coffee','my nan is 80','something for my sister who passed her exam','the one with the heron','grapes','abuela enferma','meine tochter heiratet','he fixed my bike','new job monday','cant sleep','for a coworker who is leaving','our dog died last week','my dad has cancer','kiss for my wife','sorry i forgot your birthday','twins just born','where should we eat','kings day','asdf','ok'): write(t,slow=t=='i want to d')
    print('errors',k.er); k.sheet(O+f'try-{eng}-{w}.jpg',600,8); k.b.close()
