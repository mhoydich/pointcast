"""python3 es/peek.py: the new Spanish pages at 390 and at 320, first screens and makers, side by side"""
import sys; sys.path.insert(0,'/home/claude/work/house'); from playwright.sync_api import sync_playwright; from PIL import Image; import io
PLAN={'early':['#turn','#who','.x'],'photo':[],'resolved':[]}
def go(b,w,h,n,steps):
    c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,has_touch=True,is_mobile=True,locale='es-MX'); g=c.new_page(); g.set_default_timeout(4000); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:120])); g.goto(f'http://127.0.0.1:8799/es/{n}/'); g.wait_for_timeout(1100); out=[]
    def shot(): out.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((int(w*600/h),600)))
    shot(); 
    for s in steps:
        try: s(g); g.wait_for_timeout(500); shot()
        except Exception as e: print(n,w,steps.index(s),str(e).split('\n')[0][:120])
    print(n,w,'wide',g.evaluate('document.documentElement.scrollWidth'),er); c.close(); return out
T=lambda t:(lambda g:g.locator('button:visible',has_text=t).first.tap())
SETS={'a':{'forehead':[T('jugar'),lambda g:g.locator('#quit').tap(),T('crear un mazo')],'early':[T('poner la hora')],'photo':[T('armar la foto'),lambda g:g.evaluate("()=>{const d=document.querySelector('dialog[open]');d.scrollTop=500}")],'resolved':[T('toca la campana'),lambda g:g.wait_for_timeout(8200),T('ni de broma'),T('escribe uno para')]},
'b':{'nengajo':[T('ver cómo llega'),lambda g:g.wait_for_timeout(5600),T('ver el dorso'),T('darle la vuelta'),lambda g:g.wait_for_timeout(700),T('el sorteo'),lambda g:g.wait_for_timeout(2300)],
 'textme':[T('haz uno'),lambda g:g.locator('form summary').tap()],
 'late':[T('el diario'),lambda g:g.locator('#shut').tap(),T('abrir la carta'),lambda g:g.wait_for_timeout(3800),T('responder')],
 'when':[lambda g:g.locator('#dates button').nth(5).tap(),lambda g:g.locator('#close').tap(),lambda g:g.locator('#new').tap()]}}
SETS['c']={n:[] for n in 'sitter decorations milk potluck onmyway bracket rabbit'.split()}
MK=lambda s:(lambda g:g.locator(s).first.tap())
SETS['c'].update({'newhome':[MK('#make'),lambda g:g.locator('#key').tap()] and [MK('#make')],'outofoffice':[],'offduty/heron':[MK('#write')]})
SETS['d']={'friday':[MK('#make')],'samemoon':[lambda g:g.locator('nav button:visible').first.tap()],'thankyou':[MK('#turn'),MK('#make')],'hearts':[lambda g:g.locator('nav button:visible').first.tap()]}
S=SETS[sys.argv[1] if len(sys.argv)>1 else 'a']

with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); I=[]
    for w,h in ((390,844),(320,568)):
        for n in S: I+=go(b,w,h,n,S[n])
    b.close()
W=[]; x=0; rows=[[]]
for im in I:
    if x+im.width>2300: rows.append([]); x=0
    rows[-1].append((x,im)); x+=im.width+6
Z=Image.new('RGB',(2300,606*len(rows)),'white')
for j,r in enumerate(rows):
    for x,im in r: Z.paste(im,(x,j*606))
Z.save('/home/claude/work/es/peek.jpg',quality=80); print(Z.size)
