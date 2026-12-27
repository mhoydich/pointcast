"""take the flat gray out of a painting: alpha from the distance to #808080 near the edge, whole inside. python3 cut.py IN OUT x y w h"""
import cv2,numpy as np
def cut(im,feather=1.2,thr=9):
    a=im.astype(np.int16); d=np.abs(a-128).max(2)
    m=(d>thr).astype(np.uint8)
    # gray that touches the border is background; gray inside a thing stays
    n,lab,st,_=cv2.connectedComponentsWithStats(1-m,connectivity=4)
    bg=np.zeros_like(m); edge=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))
    for i in range(1,n):
        if i in edge or st[i,4]>900: 
            if i in edge or np.abs(a[lab==i]-128).mean()<2.2: bg[lab==i]=1
    fg=1-bg
    # drop specks
    n,lab,st,_=cv2.connectedComponentsWithStats(fg,connectivity=8)
    for i in range(1,n):
        if st[i,4]<40: fg[lab==i]=0
    f=fg*255
    er=cv2.erode(f,np.ones((3,3),np.uint8)); al=cv2.GaussianBlur(er,(0,0),feather); al=np.minimum(al,f)
    # colors under the soft edge come from just inside, so no gray rim
    inside=cv2.erode(f,np.ones((5,5),np.uint8)); w=(inside>0).astype(np.float32); c=im.astype(np.float32)
    num=cv2.GaussianBlur(c*w[...,None],(0,0),2.2); den=cv2.GaussianBlur(w,(0,0),2.2)[...,None]
    fill=np.where(den>1e-3,num/np.maximum(den,1e-3),c); mix=np.where(inside[...,None]>0,c,fill)
    return np.dstack([np.clip(mix,0,255).astype(np.uint8),al])
