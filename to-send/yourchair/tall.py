"""a painting of the street, with seven hundred more of sky on top. python3 tall.py street.png night"""
import sys,numpy as np,cv2
src,name=sys.argv[1:3]; a=cv2.imread('/home/claude/work/offduty/'+src).astype(np.float32); H,W=a.shape[:2]; assert (W,H)==(1536,1024)
SKY=700; n=300                                      # rows of nothing but sky
strip=a[:n]; soft=cv2.GaussianBlur(strip,(0,0),40,borderType=cv2.BORDER_REPLICATE); grain=strip-soft
col=soft.mean(axis=1); first=col[2:14].mean(axis=0)  # the color where the painting stops
want={'night':np.array([30,17,12],np.float32),'morning':None}[name]
if want is None:                                    # carry on the way the sky was going
    slope=(col[4:24].mean(axis=0)-col[120:140].mean(axis=0)); want=np.clip(first+np.clip(slope*1.2,-26,10),70,238)
u=np.linspace(0,1,SKY)[:,None]; u=u*u*(3-2*u); grad=want+(first-want)*u
edge=soft[3:4]-first; top=np.repeat(grad[:,None,:],W,axis=1)+edge*np.linspace(0,1,SKY)[:,None,None]**2
g=np.concatenate([grain[::-1],grain,grain[::-1]])[-SKY:]; out=np.concatenate([top+g,a]); out=np.clip(out,0,255).astype(np.uint8)
cv2.imwrite(f'/home/claude/work/yourchair/{name}.png',out)
q=82
cv2.imwrite(f'/home/claude/pointcast/public/yourchair/{name}.jpg',out,[cv2.IMWRITE_JPEG_QUALITY,q,cv2.IMWRITE_JPEG_PROGRESSIVE,1,cv2.IMWRITE_JPEG_OPTIMIZE,1])
import os; print(out.shape,os.path.getsize(f'/home/claude/pointcast/public/yourchair/{name}.jpg'))
