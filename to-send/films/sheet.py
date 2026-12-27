import sys,io,subprocess; sys.path.insert(0,'/home/claude/work/films')
import words
from playwright.sync_api import sync_playwright
from PIL import Image
D=words.D; N=[a for a in sys.argv[1:] if a in words.W] or 'kings lunar-new-year ramadan eid nowruz holi'.split(); w=480; k=6
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=b.new_page(); g.goto('http://127.0.0.1:8821/letters.html'); I=[]
    for n in N:
        f=subprocess.run(['ffmpeg','-v','error','-ss','7.3','-i',D+f'src/{n}.mp4','-frames:v','1','-f','image2pipe','-c:v','png','-'],capture_output=True).stdout; base=Image.open(io.BytesIO(f)).convert('RGBA')
        for l in words.W[n]['words']:
            if len(sys.argv)>1 and any(a in words.W[n]['words'] for a in sys.argv[1:]) and l not in sys.argv: continue
            o,r=words.put(g,n,l); g.evaluate('at(1)'); i=base.copy(); i.alpha_composite(words.shot(g)); i=i.convert('RGB').crop((0,0,1080,620)) if base.height<1400 else i.convert('RGB'); I.append(i.resize((w,round(i.height*w/i.width)),Image.LANCZOS)); print(n,l,o['size'],r)
    b.close()
h=max(i.height for i in I); S=Image.new('RGB',(k*(w+6),((len(I)+k-1)//k)*(h+6)),'white')
for j,i in enumerate(I): S.paste(i,((j%k)*(w+6),(j//k)*(h+6)))
S.save('/tmp/dayw.jpg',quality=88); print(S.size,len(I))
