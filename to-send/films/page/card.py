from playwright.sync_api import sync_playwright
from PIL import Image; import io
P='/home/claude/pointcast/public/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=b.new_page(viewport={'width':1200,'height':630})
    for l,o in (('en','films/card.jpg'),('es','es/films/card.jpg')):
        im=''.join(f'<img src="http://127.0.0.1:8799/films/{n}-{l}.webp" style="top:{t}px;left:{x}px;width:{w}px">' for n,x,t,w in (('good-morning',44,58,286),('proud-of-you',354,84,262),('sorry',640,52,270),('miss-you',934,70,226)))
        g.goto('http://127.0.0.1:8799/films/films.css'); g.set_content(f'<style>body{{margin:0;width:1200px;height:630px;overflow:hidden;background:radial-gradient(900px 520px at 50% -60px,#fdf8ec,#e7dfd0 75%,#dcd2c0)}}img{{position:absolute;box-shadow:0 2px 3px #3d2c1a66,0 22px 30px -14px #3d2c1a99}}</style>{im}'); g.wait_for_timeout(700)
        i=Image.open(io.BytesIO(g.screenshot())).convert('RGB'); i.save(P+o,quality=88); i.save(f'/tmp/card-{l}.jpg',quality=88)
    b.close()
