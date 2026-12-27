"""the dream's pictures, into the page's folder: places at 4:5 and a little over, the friend's doings as they are, and everybody else twice, side by side in one file"""
import json,os
from PIL import Image
A='/home/claude/work/dream/art/'; P='/home/claude/pointcast/public/dream/'; os.makedirs(P,exist_ok=True)
def save(im,n,q): im.save(P+n+'.webp',quality=q,method=6); return os.path.getsize(P+n+'.webp')
tot=0
crops=dict(station=(0,150,864,1080),ballroom=(0,120,864,1080),laundry=(0,70,864,1080),greenhouse=(0,0,960,1200),ferry=(60,0,819,1024),beach=(40,0,898,1122))
for n,(x,y,w,h) in crops.items():
    im=Image.open(A+('moon' if n=='laundry' else n)+'.png').convert('RGB').crop((x,y,x+w,y+h)).resize((864,1080),Image.LANCZOS); k=save(im,n,80); tot+=k; print(n,im.size,k)
for n,f in (('dawn','dawn45'),('morning','morning45')):
    im=Image.open(A+f+'.png').convert('RGB').resize((864,1080),Image.LANCZOS); k=save(im,n,80); tot+=k; print(n,k)
g=Image.open(A+'garden.png').convert('RGB'); print('garden',g.size); k=save(g.crop((84,0,1084,768)),'garden',80); tot+=k; print('garden',k)
size={}
for n in 'wheel umbrellas stairs clock lamp fold phone trolley'.split(): im=Image.open(A+n+'.png'); k=save(im,n,82); tot+=k; size[n]=im.size; print(n,im.size,k)
for n in 'tortoise rabbit heron seal pear owl sheep blackbird'.split():
    a,b=Image.open(A+n+'.png'),Image.open(A+n+'2.png'); f=.86; a,b=[i.resize((round(i.width*f),round(i.height*f)),Image.LANCZOS) for i in (a,b)]
    w=a.width+b.width+6; h=max(a.height,b.height); s=Image.new('RGBA',(w,h)); s.paste(a,(0,h-a.height)); s.paste(b,(a.width+6,h-b.height)); k=save(s,n,80); tot+=k; size[n]=[a.size,b.size,h]; print(n,size[n],k)
json.dump(size,open(A+'size.json','w')); print('all',tot)
# the little ones to choose from: six places, eight doings, eight visitors, and a morning
S=Image.new('RGBA',(1200,800))
def cell(i,im): S.alpha_composite(im,(i%6*200,i//6*200))
boxes=dict(station=(150,470,1),ballroom=(90,330,1),greenhouse=(90,120,1),ferry=(60,300,1),beach=(0,330,1),laundry=(120,250,1))
for i,n in enumerate(('station','ballroom','greenhouse','ferry','beach','laundry')):
    im=Image.open(P+n+'.webp').convert('RGBA'); w=dict(station=700,ballroom=780,greenhouse=720,ferry=760,beach=780,laundry=720)[n]; x=dict(station=60,ballroom=0,greenhouse=72,ferry=0,beach=0,laundry=80)[n]; y=dict(station=40,ballroom=60,greenhouse=60,ferry=120,beach=160,laundry=40)[n]; cell(i,im.crop((x,y,x+w,y+w)).resize((200,200),Image.LANCZOS))
def fit(im,m=186):
    k=min(m/im.width,m/im.height); im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS); c=Image.new('RGBA',(200,200)); c.alpha_composite(im,((200-im.width)//2,200-7-im.height)); return c
for i,n in enumerate('wheel umbrellas stairs clock lamp fold phone trolley'.split()): cell(6+i,fit(Image.open(A+n+'.png')))
for i,n in enumerate('tortoise rabbit heron seal pear owl sheep blackbird'.split()): cell(14+i,fit(Image.open(A+n+'.png')))
m=Image.open(P+'morning.webp').convert('RGBA'); cell(22,m.crop((0,150,864,1014)).resize((200,200),Image.LANCZOS))
S.save(P+'picks.webp',quality=80,method=6); print('picks',os.path.getsize(P+'picks.webp'))
