"""grid.py OUT  NAME,x,y,w,h[,zoom] ... : pieces of the paintings with rulers on them, side by side"""
import sys
from PIL import Image,ImageDraw
ims=[]
for a in sys.argv[2:]:
    f=a.split(','); n=f[0]; x,y,w,h=map(int,f[1:5]); z=float(f[5]) if len(f)>5 else 2
    im=Image.open(n+'.png').convert('RGB').crop((x,y,x+w,y+h)).resize((int(w*z),int(h*z)),Image.LANCZOS); d=ImageDraw.Draw(im); st=10 if w<=200 else 20 if w<=400 else 50 if w<=800 else 100
    for k in range((x//st+1)*st,x+w,st): X=(k-x)*z; big=k%(st*5)==0; d.line([(X,0),(X,im.height if big else 7)],fill=(255,60,60) if big else (255,255,0),width=1); big and d.text((X+2,2),str(k),fill=(255,255,255))
    for k in range((y//st+1)*st,y+h,st): Y=(k-y)*z; big=k%(st*5)==0; d.line([(0,Y),(im.width if big else 7,Y)],fill=(255,60,60) if big else (255,255,0),width=1); big and d.text((2,Y+2),str(k),fill=(255,255,255))
    ims.append(im)
W=sum(i.width for i in ims)+6*len(ims); H=max(i.height for i in ims); S=Image.new('RGB',(W,H),(20,20,20)); X=0
for i in ims: S.paste(i,(X,0)); X+=i.width+6
S.save(sys.argv[1],quality=90); print(S.size)
