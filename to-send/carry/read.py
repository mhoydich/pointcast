"""read a page of code that came over as a picture. python3 read.py NAME S pic1 [pic2 ...] -> NAME/body.html, NAME/NAME.css, NAME/NAME.js"""
import sys,zlib,numpy as np
from PIL import Image
def page(f,s):
    a=np.asarray(Image.open(f).convert('L')).astype(np.float32); H,W=a.shape; w,h=W//s,H//s
    c=a[:h*s,:w*s].reshape(h,s,w,s)
    m=c[:,1:s-1,:,1:s-1].mean((1,3)) if s>=4 else c[:,1:2,:,1:2].mean((1,3))
    bits=(m<128).ravel(); near=np.abs(m-128).min(); n=len(bits)//8
    b=np.packbits(bits[:n*8]).tobytes(); assert b[0]==0xA5 and b[5:8]==b'\x5a\xc3\x3c',b[:8]
    return b[1],b[2],b[8:8+(b[3]<<8|b[4])],near
def text(s,files):
    P={}
    for f in files:
        k,t,d,near=page(f,s); P[k]=d; print('part',k+1,'of',t,len(d),'bytes, closest call',round(float(near)),'of 128')
    assert len(P)==t; return zlib.decompress(b''.join(P[i] for i in range(t)),-15).decode('utf-8')
def S(s):
    h=0; b=s.encode('utf-16-le')
    for i in range(0,len(b),2): h=(h*31+(b[i]|b[i+1]<<8))&0xffffffff
    return h
if __name__=='__main__':
    n,s=sys.argv[1],int(sys.argv[2]); t=text(s,sys.argv[3:]); import os
    parts=t.split('\x01'); u=lambda x:len(x.encode('utf-16-le'))//2
    print([f'{u(x)}:{S(x)}' for x in parts])
    os.makedirs(f'/home/claude/work/{n}',exist_ok=True)
    names=['body.html',f'{n}.css',f'{n}.js'] if len(parts)==3 else [f'{n}-{i}.txt' for i in range(len(parts))]
    for q,x in zip(names,parts): open(f'/home/claude/work/{n}/{q}','w',encoding='utf-8').write(x+'\n')
