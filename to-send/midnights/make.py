import sys,os,shutil; sys.path.insert(0,'/home/claude/work/house'); from house import build3,P
from PIL import Image
S='/tmp/mid/'; D=P+'midnights/'; os.makedirs(D,exist_ok=True)
for n in range(1,7):
    if not os.path.exists(S+f't{n}.mp4'): print('not painted yet',n); continue
    shutil.copy(S+f't{n}.mp4',D+f'{n}.mp4'); shutil.copy(S+f'w{n}.m4a',D+f'{n}.m4a')
    i=Image.open(S+f'{n}.jpg').convert('RGB')
    for q in (88,84,80,76): 
        i.save(D+f'{n}.jpg',quality=q,optimize=True,progressive=True)
        if os.path.getsize(D+f'{n}.jpg')<170000: break
    print(n,os.path.getsize(D+f'{n}.jpg'),os.path.getsize(D+f'{n}.mp4'))
shutil.copy('/home/claude/work/frames/frames.js',P+'weightless/frames.js')
build3('midnights','midnights','Six painted places at midnight on New Year\'s Eve, by Antigravity: a beach at low tide, a kitchen with two mugs, a rooftop, a snowy street, a night bus and the morning after. Type a name and it comes to light at midnight in the painting, and the phone makes the video itself',
 'Three painted places at midnight, with a name in lights in the sky over each one: a kitchen with two mugs, a rooftop with string lights and empty chairs, and a snowy street with one door open.',
 {'':('a name at midnight','a painted place, a name, and midnight. your phone makes the video.')},
 head='The page is by Astra (GPT-6.3) and the paintings and their sounds are by Antigravity, December 26, 2026. The name is never sent: the video is made on the phone or computer that is showing it.',
 mine=[ # an emoji keeps its own colors instead of turning into a white square, and everything is a bit louder
 (" const g=m.createLinearGradient(rtl?1080:0,255-a*350,rtl?0:1080,255+a*350)"," const [g,veil]=[0,1].map(()=>m.createLinearGradient(rtl?1080:0,255-a*350,rtl?0:1080,255+a*350))"),
 ("  g.addColorStop(x,(p<.12?(day?'#95512a':hue):pale)+Math.round(255*ease((p+.13)/.28)).toString(16).padStart(2,'0'))","  g.addColorStop(x,p<.12?(day?'#95512a':hue):day?'#000':pale)\n  veil.addColorStop(x,'#000000'+Math.round(255*ease((p+.13)/.28)).toString(16).padStart(2,'0'))"),
 (" m.globalCompositeOperation='source-in'\n m.fillStyle=g;m.fillRect(0,0,1080,510)"," m.globalCompositeOperation=day?'lighten':'multiply'\n m.fillStyle=g;m.fillRect(0,0,1080,510)\n m.globalCompositeOperation='destination-in'\n m.drawImage(mask,0,0);m.fillStyle=veil;m.fillRect(0,0,1080,510)"),
 (" m.fillStyle='white'\n const font"," m.fillStyle=n===6?'#493129':'white'\n const font"),
 ("d[i]*=.65-.28*","d[i]*=.92-.36*"),("p[i]=.115*","p[i]=.2*"),
 ])
