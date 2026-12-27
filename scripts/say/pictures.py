"""The pictures on the links of pointcast.xyz/say/: the moment, and two messages nobody has sent yet.
   python3 scripts/say/pictures.py [slug,slug]   (needs playwright and Pillow; run scripts/say/build.mjs first)"""
import html,io,json,os,re,subprocess,sys
from PIL import Image
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
D=json.loads(subprocess.run(['node','--input-type=module','-e',"const b=await import(process.argv[1]+'scripts/say/build.mjs'),p=await import(process.argv[1]+'scripts/say/pages.mjs');const {text}=b.build();console.log(JSON.stringify({text,groups:p.GROUPS,words:p.WORDS}))",R],capture_output=True,text=True,check=True).stdout)
TINT=dict(new='#ffdc8f',gone='#cddde7',hard='#d7e4cd',ended='#ecd8cc',good='#ffd2b5',eve='#dad6f1',birthday='#ffcfd8',thanks='#cdeadf',sorry='#efe1c4',awkward='#f5d2e3',you='#d2e7ef',none='#e4eec7')
CSS=open(R+'public/weightless/jost.css',encoding='utf-8').read()+'''
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;font:400 34px/1.3 Jost;color:#17303a;background:var(--t);position:relative}
small{position:absolute;left:64px;top:40px;font-size:31px;color:#17303ab0}
h1{position:absolute;left:62px;top:90px;width:1040px;font:600 var(--s)/1.06 Jost;letter-spacing:-.02em;text-wrap:balance}
.b{position:absolute;right:56px;bottom:130px;display:grid;gap:14px;justify-items:end}
.b p{background:#fff;padding:17px 30px 20px;border-radius:36px 36px 10px 36px;max-width:850px;text-wrap:balance;box-shadow:0 2px 0 #17303a14}
.bar{position:absolute;left:56px;right:56px;bottom:40px;height:66px;border-radius:33px;background:#ffffff8c;border:2px solid #17303a26}
.bar i{position:absolute;left:30px;top:13px;width:3px;height:36px;background:#0a5f7d}
.bar b{position:absolute;right:7px;top:6px;width:50px;height:50px;border-radius:50%;background:#17303a}
.bar b:after{content:"";position:absolute;left:15px;top:13px;width:18px;height:18px;border:solid #fff;border-width:4px 0 0 4px;transform:translateY(5px) rotate(45deg)}
.i{background:#e9f0f2}.i .a{position:absolute;left:62px;top:60px;background:#cfdee3;padding:22px 36px 26px;border-radius:44px 44px 44px 11px;font-size:42px}
.i .d{position:absolute;right:62px;top:176px;background:#fff;padding:34px 40px;border-radius:44px 44px 11px 44px;display:flex;gap:16px}.i .d u{width:20px;height:20px;border-radius:50%;background:#5f7a84}.i .d u:nth-child(2){transform:translateY(-8px);background:#17303a}
.i h1{top:auto;bottom:56px;width:1080px;line-height:.98}'''
# a bubble is as wide as its words, and there's one instead of two where the title needs the room
FIT='''async()=>{await document.fonts.ready;for(const p of document.querySelectorAll('.b p')){const h=p.offsetHeight;let a=80,b=p.offsetWidth;while(b-a>2){const m=(a+b)/2;p.style.width=m+'px';p.offsetHeight>h||p.scrollWidth>p.clientWidth?a=m:b=m}p.style.width=Math.ceil(b)+3+'px'}
const h=document.querySelector('h1'),B=document.querySelector('.b');if(B){const low=()=>{const r=document.createRange();r.selectNodeContents(h);return r.getBoundingClientRect().bottom+18};while(B.children.length>1&&B.getBoundingClientRect().top<low())B.firstElementChild.remove()}}'''
def page(lang,slug,group,p):
    e=html.escape; L=[l for x in p['parts'] for l in x['lines'] if '[' not in l]; show=[]
    for l in sorted(L,key=lambda l:(len(l)>54,len(l)>84,L.index(l))):
        if len(show)<2: show.append(l)
    t=p['title']; size=78 if len(t)<34 else 70 if len(t)<52 else 60
    return f'<body style="--t:{TINT[group]};--s:{size}px"><small>{e(D["words"][lang]["say"])}</small><h1>{e(t)}</h1><div class="b">'+''.join(f'<p>{e(l)}</p>' for l in show)+'</div><div class="bar"><i></i><b></b></div>'
def save(im,f,limit):
    os.makedirs(os.path.dirname(f),exist_ok=True)
    for q in (84,78,72,66,60):
        im.save(f,quality=q,optimize=True,progressive=True)
        if os.path.getsize(f)<limit: break
    return os.path.getsize(f)
if __name__=='__main__':
    only=sys.argv[1].split(',') if len(sys.argv)>1 else None; n=0; big=0
    with sync_playwright() as p:
        b=p.chromium.launch(**({'executable_path':'/usr/bin/google-chrome','args':['--no-sandbox']} if os.path.exists('/usr/bin/google-chrome') else {})); g=b.new_page(viewport={'width':1200,'height':630})
        def shot(body):
            g.set_content(f'<!doctype html><meta charset="utf-8"><style>{CSS}</style>{body}'); g.evaluate(FIT); return Image.open(io.BytesIO(g.screenshot())).convert('RGB')
        for lang in ('en','es'):
            out=R+('public/es/say/' if lang=='es' else 'public/say/')
            if not only or 'index' in only:
                W=D['words'][lang]; hey='hola. esta mañana se murió bizcocho.' if lang=='es' else 'hey. biscuit died this morning.'
                im=shot(f'<body class="i" style="--s:{104 if lang=="es" else 132}px"><p class="a">{hey}</p><p class="d"><u></u><u></u><u></u></p><h1>{html.escape(W["title"])}</h1>'); big=max(big,save(im,out+'card.jpg',90000)); n+=1
                if lang=='en':
                    save(im.resize((800,420),Image.LANCZOS),R+'public/hi/pic/say.jpg',60000)
            for group,_,slugs in D['groups']:
                for s in slugs:
                    if only and s not in only: continue
                    big=max(big,save(shot(page(lang,s,group,D['text'][lang][s])),f'{out}{s}/card.jpg',62000)); n+=1
        b.close()
    print(n,'pictures, the biggest',big//1024,'KB')
