"""the long painting with more sky, cut into six for a phone; the two rooms. python3 cut.py"""
import cv2,numpy as np,os
O='/home/claude/pointcast/public/thekey/'; os.makedirs(O,exist_ok=True)
a=cv2.imread('/home/claude/work/january/street.png').astype(np.float32); H,W=a.shape[:2]; SKY=360
clear=a[2:222,7330:8850]; grain=clear-cv2.GaussianBlur(clear,(0,0),11,borderType=cv2.BORDER_REFLECT)   # a patch with nothing in it but weather
row=np.concatenate([grain,grain[:,::-1]],1); row=np.concatenate([row]*3,1)[:,:W]; g=np.concatenate([row[::-1],row],0)[:SKY]
# the color along the top edge, past whatever chimneys reach it
x=np.arange(0,W,20); edge=np.array([np.median(a[1:9,max(0,i-160):i+160].reshape(-1,3),axis=0) for i in x]); line=np.stack([np.interp(np.arange(W),x,edge[:,c]) for c in range(3)],1).astype(np.float32)
line=cv2.GaussianBlur(line[None],(0,0),120,borderType=cv2.BORDER_REPLICATE)[0]
want=np.array([62,33,20],np.float32); d=np.arange(SKY,0,-1,dtype=np.float32)[:,None,None]; u=np.exp(-d/210); u=(u-u.min())/(u.max()-u.min())   # keeps darkening the way the painting was already going
top=want+(line[None]-want)*u
out=np.concatenate([top+g,a]); n=14; k=np.linspace(0,1,n)[:,None,None]
sky=np.abs(cv2.GaussianBlur(a[:n],(0,0),2)-line[None]).max(2,keepdims=True)<16          # only where it's sky
mix=out[SKY:SKY+n]*k+(line[None]+g[:n])*(1-k); out[SKY:SKY+n]=np.where(sky,mix,out[SKY:SKY+n])
out=np.clip(out,0,255).astype(np.uint8); cv2.imwrite('/home/claude/work/thekey/tall.png',out)
N=6; w=W//N+1; tot=0
for i in range(N):
    x=i*w; t=out[:,x:min(W,x+w+1)]; f=f'{O}street-{i+1}.jpg'; cv2.imwrite(f,t,[cv2.IMWRITE_JPEG_QUALITY,79,cv2.IMWRITE_JPEG_PROGRESSIVE,1,cv2.IMWRITE_JPEG_OPTIMIZE,1]); tot+=os.path.getsize(f); print(t.shape,os.path.getsize(f))
for n,s in (('room','room1'),('later','room2'),('open','opengate')):
    p=f'/home/claude/work/january/{s}.png'
    if os.path.exists(p): cv2.imwrite(f'{O}{n}.jpg',cv2.imread(p),[cv2.IMWRITE_JPEG_QUALITY,82,cv2.IMWRITE_JPEG_PROGRESSIVE,1,cv2.IMWRITE_JPEG_OPTIMIZE,1]); print(n,os.path.getsize(f'{O}{n}.jpg')); tot+=os.path.getsize(f'{O}{n}.jpg')
print('w',w,'W',W,'H',H+SKY,'bytes',tot)
r=cv2.resize(out,None,fx=.21,fy=.21,interpolation=cv2.INTER_AREA); cv2.imwrite('/tmp/tall.jpg',r); cv2.imwrite('/tmp/tall2.jpg',cv2.resize(out[:900,5700:8000],None,fx=.7,fy=.7,interpolation=cv2.INTER_AREA))
