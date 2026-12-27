import subprocess,numpy as np,cv2,sys
import os; B=os.environ.get('FROM','origin/art/next-eight'); N=sys.argv[1:]; T=[.1,.8,1.5,2.1,2.7,3.3,3.9,4.5,5.1,5.8,6.6,7.4]; R=[]
for n in N:
    d=subprocess.run(['git','-C','/home/claude/pointcast','show',f'{B}:public/films/{n}.mp4'],capture_output=True).stdout
    if d: open(f'src/{n}.mp4','wb').write(d)
    o=subprocess.run(['ffmpeg','-v','error','-i',f'src/{n}.mp4','-vf',"fps=10,scale=214:-2",'-f','rawvideo','-pix_fmt','bgr24','-'],capture_output=True).stdout
    h=len(o)//80//214//3; a=np.frombuffer(o,np.uint8).reshape(-1,h,214,3); R.append(np.hstack([a[min(len(a)-1,round(t*10))] for t in T]))
cv2.imwrite('/tmp/strip5.jpg',np.vstack(R),[1,87]); print(np.vstack(R).shape)
