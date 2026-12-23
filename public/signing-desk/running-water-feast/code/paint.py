import json,sys,subprocess,numpy as np,cv2
Z=float(sys.argv[1]) if len(sys.argv)>1 else 1/3;out=sys.argv[2] if len(sys.argv)>2 else 'p.png'
L=json.load(open('layout.json'));m=np.load('bank2.npy').astype(np.uint8);h,w=m.shape
d=cv2.distanceTransform(m,cv2.DIST_L2,5)-cv2.distanceTransform(1-m,cv2.DIST_L2,5);cv2.GaussianBlur(d,(0,0),1.2).astype(np.float32).tofile('bank.f32')
with open('scene.txt','w') as f:
    for x,y,r,hr,a,mo,an,sp in L['drops']: f.write(f'D {x:.1f} {y:.1f} {r:.1f} {(hr+8)%24} {an:.3f} {sp}\n')
    for t in L['tables']:
        f.write(f"T {t['no']} {t['x']:.1f} {t['y']:.1f} {L['R']} {t['rot']:.3f} {len(t['guests'])}"+''.join(' %d %d %d %d'%(*(g['rgb'] if g['kind']=='color' else [int(v*.55+100) for v in g['rgb']]),g['kind']=='color') for g in t['guests'])+'\n')
W,H=round(4800*Z),round(6000*Z)
try: import inscription;inscription.make(W,H,Z)
except ImportError: open('ink.u8','wb').close();open('seal.u8','wb').close()
subprocess.run(['./wc','scene.txt','bank.f32',str(w),str(h),str(W),str(H),str(Z),'ink.u8','seal.u8','o.rgb'],check=True)
im=np.fromfile('o.rgb',np.uint8).reshape(H,W,3);cv2.imwrite(out,im[...,::-1]);print(out,im.shape)
