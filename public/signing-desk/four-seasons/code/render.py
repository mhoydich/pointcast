import sys,subprocess,numpy as np,cv2,importlib
name=sys.argv[1];Z=float(sys.argv[2]);out=sys.argv[3];W,H=round(4800*Z),round(6000*Z)
for f in('ink.u8','seal.u8','gou.u8'): open(f,'wb').close()
try: importlib.import_module('letters').make(name,W,H,Z)
except ModuleNotFoundError as e: print('no letters yet')
subprocess.run(['./'+name,str(W),str(H),str(Z)],check=True);im=np.fromfile('o.rgb',np.uint8).reshape(H,W,3);cv2.imwrite(out,im[...,::-1]);print(out,im.shape)
