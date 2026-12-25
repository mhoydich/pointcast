import sys,json,os,io
from playwright.sync_api import sync_playwright
from PIL import Image
import look
D='/home/claude/pointcast/public/weightless/cards/'; os.makedirs(D,exist_ok=True); ALL=json.load(open('allcards.json')); ids=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1]!='all' else list(ALL)
# the front of each card: its own paper, him and whoever turns up, and a little of the weather. The words are lettered on by the server
def src():
    s=look.SRC; i=s.rindex('})();'); s=s[:i]+"""window.__still=(all,id)=>{ Object.assign(CARDS,all); let q=7; Math.random=()=>{ q=(q*16807)%2147483647; return q/2147483647; }; night={name:'a & b',from:'',say:id}; dress(); duo=true; pair=1; const P=[.129,.528,515,.3,.06,-.03,.2245]; PAIR=[[-9,...P],[99,...P]]; KEYS=PAIR; clearStage(); begin(); burst=0; if(card.weather==='fireworks'){ burst=99; for(const n of [5,7,9]){ rocket(); rocket(); for(let i=0;i<n;i++) weather(.05,0); } } else for(let i=0;i<150;i++) weather(.05,i*.05); since=-1; document.documentElement.style.setProperty('--paper',all[id].paper); };
"""+s[i:]
    a="const t = mode === 'card' ? -6 + Math.sin(ms / 9000) :"; assert a in s; c="any(['#ffd23f', '#ff6a6a', '#7ee0ff', '#fa6fe2', '#fff8e8', '#8df08a'])"; assert c in s; s=s.replace(c,"any(['#f3322c','#2b83f6','#ff9d1f','#d63fc0','#058b42'])"); return s.replace(a,"const t = mode === 'card' ? 60 :").replace("  float(0, t, s, dt, calm); float(1, t, s, dt, calm);","  float(0, t, 0, dt, true); float(1, t, 0, dt, true);")
CSS='main,#mute,#title,#spells,#glStage,#fxStage,.glow{display:none!important}html,body{background:linear-gradient(90deg,rgba(0,0,0,.16),rgba(255,255,255,.2) 9px,rgba(255,255,255,0) 26px),radial-gradient(60% 90% at 26% 40%,rgba(255,255,255,.34),rgba(255,255,255,0)),var(--paper)!important}#wx{-webkit-mask-image:linear-gradient(90deg,#000 38%,rgba(0,0,0,.4) 52%);mask-image:linear-gradient(90deg,#000 38%,rgba(0,0,0,.4) 52%)}.noun{filter:drop-shadow(0 16px 12px rgba(30,16,40,.2))}'
with sync_playwright() as p:
    b=look.browser(p); g=b.new_context(viewport={'width':1200,'height':630}).new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:200])); body=src(); g.route('**/weightless/film.js*',lambda r:r.fulfill(body=body,content_type='text/javascript')); g.goto('http://127.0.0.1:8799/for/a_%26_b'); g.add_style_tag(content=CSS); g.wait_for_timeout(500)
    for id in ids:
        g.evaluate('([a,i])=>__still(a,i)',[ALL,id]); g.wait_for_timeout(500); im=Image.open(io.BytesIO(g.screenshot())).convert('RGB'); im.save(D+id+'.jpg',quality=84,subsampling=0); print(id,ALL[id]['paper'],os.path.getsize(D+id+'.jpg'),er[:1],flush=True)
    b.close()
