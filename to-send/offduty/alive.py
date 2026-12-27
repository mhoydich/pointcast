"""every painting with what moves in it, at one moment: python3 alive.py T [name]"""
import sys,base64,io; from PIL import Image; from playwright.sync_api import sync_playwright
t=float(sys.argv[1]); only=sys.argv[2:]
ROOM2='pelican spider hamster plant ants otter moles parrot guineapig newt dormouse socks bat sheep pigeon ferry'.split()
if only==['two']: only=[]; N=ROOM2
else: N=only or 'walrus snail stork bear heron badger tortoise swan raccoon crane cat mouse magician dog goat everybody'.split()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=b.new_page(viewport={'width':900,'height':900}); g.on('pageerror',lambda e:print('ERR',e)); g.goto('http://127.0.0.1:8799/offduty/snail/'); g.wait_for_timeout(1200); ims=[]
    for n in N:
        r=g.evaluate("""async([n,t])=>{const i=new Image;i.src='/offduty/pic/'+n+'.jpg';await i.decode();const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const x=c.getContext('2d');x.drawImage(i,0,0);const a=performance.now();OFFDUTY.draw(x,i,n,t);x.getImageData(0,0,1,1);return [c.toDataURL('image/jpeg',.92).split(',')[1],performance.now()-a]}""",[n,t]); im=Image.open(io.BytesIO(base64.b64decode(r[0]))); ims.append(im); print(n,round(r[1],1),'ms',end='  ')
    b.close()
if only: ims[0].save('/tmp/alive1.jpg',quality=92)
else:
    S=Image.new('RGB',(8*280,2*350),'#111')
    for i,im in enumerate(ims): im.thumbnail((280,350)); S.paste(im,(i%8*280,i//8*350))
    S.save('/tmp/alive.jpg',quality=88)
print()
