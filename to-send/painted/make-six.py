"""/painted/: the midnights page with six paintings for any day"""
import sys,os,shutil,subprocess; sys.path.insert(0,'/home/claude/work/house'); from house import build3,P,parse,apply
from PIL import Image
S='/tmp/any/'; D=P+'painted/'; W='/home/claude/work/'; os.makedirs(D,exist_ok=True)
def sh(*a): subprocess.run(['ffmpeg','-y','-v','error',*map(str,a)],check=True)
for n in range(1,7):
    if not os.path.exists(S+f'{n}.mp4'): print('not painted yet',n); continue
    sh('-i',S+f'{n}.mp4','-c','copy','-an','-bsf:v','h264_metadata=matrix_coefficients=1:colour_primaries=1:transfer_characteristics=1:video_full_range_flag=0','-movflags','+faststart',D+f'{n}.mp4')
    sh('-i',S+f'{n}.wav','-c:a','aac','-b:a','128k','-movflags','+faststart',D+f'{n}.m4a')
    i=Image.open(S+f'{n}.jpg').convert('RGB')
    for q in (88,84,80,76):
        i.save(D+f'{n}.jpg',quality=q,optimize=True,progressive=True)
        if os.path.getsize(D+f'{n}.jpg')<170000: break
    print(n,i.size,os.path.getsize(D+f'{n}.jpg'),os.path.getsize(D+f'{n}.mp4'))
# the midnights page as it's published, with its own words
pub=lambda f:open(P+'midnights/'+f,encoding='utf-8').read()
js=pub('midnights.js'); js=js[js.index('*/\n')+3:].rstrip('\n'); css=pub('midnights.css'); css=css[css.index('*/\n')+3:].rstrip('\n'); body=open(W+'midnights/body.html',encoding='utf-8').read().rstrip('\n').replace('/midnights/midnights.js','/painted/painted.js')
js=apply(js,[
 ("const wish=n=>n===6?'good morning,':'happy new year,'","const wish=n=>['','happy birthday,','get well soon,','well done,','thank you,','thinking of you,','good luck,'][n],pale=n=>n===2||n===6"),
 ("const day=n===6,u=(t-7)/1.5","const day=pale(n),u=(t-7)/1.5"),
 ("['','#ffae62','#ffcc87','#ffb547','#ffdc99','#9be1ff','#fff9d4'][n]\n const pale=day?'#493129':n===5?'#e5faff':'#fff6d8'","['','#ffb84d','#fff3cf','#dff0ff','#ffc266','#ffc77a','#fff0c0'][n]\n const light=n===3?'#f4faff':'#fff6d8'"),
 ("(day?'#95512a':hue):day?'#000':pale)","(day?(n===2?'#a8672c':'#b06a24'):hue):day?'#000':light)"),
 ("m.fillStyle=n===6?'#493129':'white'","m.fillStyle=n===2?'#3b3a45':n===6?'#2f3a45':'white'"),
 (" c.translate(w/2,h*.245)\n c.scale(w/1080,w/1080)"," const k=n===2?.66:1\n c.translate(w*(n===2?.665:.5),h*(n===2?.23:.245))\n c.scale(k*w/1080,k*w/1080)"),
 ("const a=[0,-.35,-1,0,.8,.25,-.6][n]","const a=[0,-1,.6,.3,-.4,0,-.8][n]"),
 ("let r=(n===3?7:3)+i%3","let r=(n===3?5:3)+i%3"),
 ("x+(n===2?13*sin(b*5):0),y+b*[0,-56,-83,0,50,83][n],r,n===5?r*3:r","x+(n===1||n===4?13*sin(b*5):0),y+b*[0,-83,0,0,-40,70][n],r,n===5?r*2.4:r"),
 ("window.MIDNIGHTS={draw}","window.PAINTED={draw}"),
 ("path='/midnights/'","path='/painted/'"),
 ("['low tide','kitchen','rooftop','snow','night bus','morning']","['happy birthday','get well soon','well done','thank you','thinking of you','good luck']"),
 ("file=new File([blob],pic?'midnight.jpg':'midnight.mp4'","file=new File([blob],pic?'painted.jpg':'painted.mp4'"),
 ("file=new File([await still(a,s)],'midnight.jpg'","file=new File([await still(a,s)],'painted.jpg'"),
])
for f,x in (('body.html',body),('painted.css',css),('painted.js',js)): open(W+'painted/'+f,'w',encoding='utf-8').write(x+'\n')
build3('painted','painted','Six painted places for any day of the year, by Antigravity: a birthday cake in the dark, a bedroom with a robin at the window, a running track when the lights come on, a back porch with tomatoes, a train a long way off in the rain, and a swimming pool at six in the morning. Type a name and it comes to light in the painting, and the phone makes the video itself',
 'Three paintings with a name on each one: happy birthday over a cake with its candles lit, get well soon on a bedroom wall, and good luck over a swimming pool at sunrise.',
 {'':('a name, painted','happy birthday, get well soon, well done. your phone makes the video.')},
 head='The page is by Astra (GPT-6.3) and the paintings and their sounds are by Antigravity, December 26, 2026. The name is never sent: the video is made on the phone or computer that is showing it.')
