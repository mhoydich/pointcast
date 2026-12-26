from playwright.sync_api import sync_playwright
from PIL import Image
import io
with sync_playwright() as p:
    for eng in ('chrome','webkit'):
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']) if eng=='chrome' else p.webkit.launch(); er=[]
        for w,h in ((390,844),(320,568),(1280,800),(844,390)):
            g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=2 if w<900 else 1); g.on('pageerror',lambda x:er.append(str(x)[:200])); g.on('requestfailed',lambda r:er.append(r.url)); g.goto('http://127.0.0.1:8799/hi/'); g.evaluate("()=>document.querySelectorAll('img').forEach(i=>i.loading='eager')"); g.wait_for_timeout(500); [ (g.mouse.wheel(0,700),g.wait_for_timeout(60)) for _ in range(9) ]; g.evaluate('scrollTo(0,0)'); g.wait_for_timeout(300)
            print(eng,w,'wide',g.evaluate('document.documentElement.scrollWidth'),'tall',g.evaluate('document.documentElement.scrollHeight'),g.evaluate("[...document.querySelectorAll('h2')].map(x=>x.textContent)"),g.evaluate("[...document.images].filter(i=>!i.naturalWidth).length"),'missing')
            if w in (390,1280): g.screenshot(path=f'/home/claude/work/hi/page-{eng}-{w}.png',full_page=True)
            g.close()
        print(er); b.close()
i=Image.open('/home/claude/work/hi/page-chrome-390.png').convert('RGB'); H=i.height; k=(H+3)//4; cols=[i.crop((0,j*k,i.width,min(H,(j+1)*k))) for j in range(4)]; S=Image.new('RGB',(i.width*4+60,k),'white'); [S.paste(c,(j*(i.width+20),0)) for j,c in enumerate(cols)]; S.resize((S.width//2,S.height//2),Image.LANCZOS).save('/home/claude/work/hi/p390.jpg',quality=86); print(S.size)
