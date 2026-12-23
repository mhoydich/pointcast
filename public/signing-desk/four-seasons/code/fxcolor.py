import json,numpy as np,cv2,os
from PIL import Image
from multiprocessing import Pool
Image.MAX_IMAGE_PIXELS=None
def lin(c): c=c/255.;return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
M1=np.array([[.4122214708,.5363325363,.0514459929],[.2119034982,.6806995451,.1073969566],[.0883024619,.2817188376,.6299787005]]);M2=np.array([[.2104542553,.7936177850,-.0040720468],[1.9779984951,-2.4285922050,.4505937099],[.0259040371,.7827717662,-.8086757660]]);I1=np.linalg.inv(M1);I2=np.linalg.inv(M2)
ok=lambda c:np.cbrt(lin(c)@M1.T)@M2.T
def rgb(l): c=((l@I2.T)**3)@I1.T;c=np.clip(c,0,1);return [int(round(v)) for v in 255*np.where(c<=.0031308,12.92*c,1.055*c**(1/2.4)-.055)]
def one(j):
    a,k,ref=j
    if not ref: return a,None
    f=f'fth/{ref[0][:6]}_{ref[1]}'
    try:
        im=Image.open(f);im.seek(0);im=im.convert('RGBA');bg=Image.new('RGBA',im.size,(255,255,255,255));im=Image.alpha_composite(bg,im).convert('RGB').resize((56,56),Image.BOX);L=ok(np.asarray(im,float).reshape(-1,3)).astype(np.float32)
        cv2.setRNGSeed(7);_,lab,cen=cv2.kmeans(L,6,None,(3,30,1e-4),2,cv2.KMEANS_PP_CENTERS);n=np.bincount(lab.ravel(),minlength=6)/len(L);C=np.hypot(cen[:,1],cen[:,2]);sc=(n**.55)*(C+.006)*np.where(n<.02,.2,1);o=np.argsort(-sc);c=cen[o[0]].astype(float)
        if C[o[0]]<.030: return a,[None,None]
        def fix(c): ch=np.hypot(c[1],c[2]);t=np.clip(ch*1.20,.075,.21)/max(ch,1e-6);return rgb(np.array([np.clip(c[0],.46,.84),c[1]*t,c[2]*t]))
        s=next((i for i in o[1:] if C[i]>.04 and n[i]>.03 and np.linalg.norm(cen[i]-cen[o[0]])>.07),o[0]);return a,[fix(c),fix(cen[s].astype(float))]
    except Exception as e: return a,None
if __name__=='__main__':
    J=json.load(open('fx_thumb.json'))
    with Pool(2) as p: R=dict(p.imap_unordered(one,J,chunksize=40))
    json.dump(R,open('fx_colors.json','w'));print(len(R),'color',sum(bool(v) and v[0] is not None for v in R.values()),'ink',sum(bool(v) and v[0] is None for v in R.values()),'none',sum(v is None for v in R.values()))
