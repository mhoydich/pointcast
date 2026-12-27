"""python3 say/look.py WxH dark|light path[,path..]: pictures of the words-to-send pages, whole page"""
import sys,io; from playwright.sync_api import sync_playwright; from PIL import Image
w,h=map(int,sys.argv[1].split('x')); dark=sys.argv[2]=='dark'; out=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,has_touch=True,is_mobile=True,color_scheme='dark' if dark else 'light'); er=[]
    for u in sys.argv[3].split(','):
        g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)[:200])); g.on('console',lambda m:m.type=='error' and er.append(m.text[:200])); g.goto('http://127.0.0.1:8799'+u); g.wait_for_timeout(500); H=g.evaluate('document.documentElement.scrollHeight'); W=g.evaluate('document.documentElement.scrollWidth'); print(u,W,H)
        im=Image.open(io.BytesIO(g.screenshot(full_page=True))).convert('RGB'); k=im.height*w//im.width
        for y in range(0,min(H,h*3),h): out.append(im.crop((0,y*2,w*2,min(im.height,(y+h)*2))))
    print('errors',er); b.close()
K=760; r=[i.resize((round(i.width*K/(h*2)),round(i.height*K/(h*2))),Image.LANCZOS) for i in out]; X=max(i.width for i in r)+8; n=min(8,len(r)); S=Image.new('RGB',(X*n,-(-len(r)//n)*(K+8)),'#888')
for k,i in enumerate(r): S.paste(i,(k%n*X,k//n*(K+8)))
S.save('/home/claude/work/say/look.jpg',quality=86); print(S.size)
