"""happy new year in thirteen languages: the moon's horn, and then the whole sky gets written on, one greeting to a note.
python3 sky/sky.py still | film      (the lettering page has to be up on 8821)"""
import sys,os,io,subprocess,math,json,wave
import numpy as np, cv2
from PIL import Image
D='/home/claude/work/films/'; S=D+'sky/'; FPS=30; W,H=1080,1920
# in the order midnight gets to them: text, style, size, x, y (middle of the words), tilt, which way it's written
T=[('ja','あけましておめでとう。','chalk ja',57,336,446,-2,1),
('ko','새해 복 많이 받으세요','chalk kr',84,782,98,2,1),
('sc','新年快乐','chalk sc',122,272,112,-3,1),
('tc','新年快樂','chalk tc',92,852,424,3,1),
('tl','manigong bagong taon.','chalk',69,322,650,2,1),
('vi','chúc mừng năm mới.','chalk viet',71,772,536,-2,1),
('ar','كل عام وأنتم بخير','chalk arab',82,824,206,-2,-1),
('de','frohes neues Jahr.','chalk',79,782,320,2,1),
('it','buon anno.','chalk',98,232,550,3,1),
('fr','bonne année.','chalk',93,258,342,-3,1),
('es','feliz año nuevo.','chalk',74,836,664,-2,1),
('pt','feliz ano novo.','chalk',84,812,770,2,1),
('en','happy new year.','chalk',100,322,232,2,1)]
def sprites():
    from playwright.sync_api import sync_playwright
    out={}
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=b.new_page(viewport={'width':1600,'height':700}); g.goto('http://127.0.0.1:8821/letters.html')
        for k,t,st,z,x,y,tilt,way in T:
            o=dict(text=t,style=st,size=z,top=240,ink='#ffe9bf',tilt=0,dir='rtl' if way<0 else 'ltr',how='fade',d=1); g.evaluate('o=>set(o)',o); g.evaluate('at(1)'); g.wait_for_timeout(60)
            i=Image.open(io.BytesIO(g.screenshot(omit_background=True))).convert('RGBA'); bb=i.getbbox(); i=i.crop((bb[0]-4,bb[1]-4,bb[2]+4,bb[3]+4)); i.save(S+f'{k}.png'); out[k]=i.size
        b.close()
    return out
def load():
    P=[]
    for k,t,st,z,x,y,tilt,way in T:
        a=np.array(Image.open(S+k+'.png')); h,w=a.shape[:2]; m=30; a=cv2.copyMakeBorder(a,m,m,m,m,cv2.BORDER_CONSTANT); h+=2*m; w+=2*m
        M=cv2.getRotationMatrix2D((w/2,h/2),-tilt,1); c,s=abs(M[0,0]),abs(M[0,1]); nw,nh=int(h*s+w*c),int(h*c+w*s); M[0,2]+=nw/2-w/2; M[1,2]+=nh/2-h/2
        a=cv2.warpAffine(a,M,(nw,nh),flags=cv2.INTER_CUBIC); al=a[:,:,3]; X,Y=int(x-nw/2),int(y-nh/2)
        xs=np.where(al.max(0)>20)[0]; P.append(dict(k=k,a=al,x=X,y=Y,w=nw,h=nh,l=int(xs[0]),r=int(xs[-1]),way=way)); 
    return P
INK=(255,233,191)
def put(f,p,u,glow=0.0,lift=0.0): # u: how much of it is written; glow: 0..1
    x0,y0=max(0,p['x']),max(0,p['y']); x1,y1=min(W,p['x']+p['w']),min(H,p['y']+p['h']); al=p['a'][y0-p['y']:y1-p['y'],x0-p['x']:x1-p['x']]
    if u<1:
        n=np.arange(p['w'],dtype=np.float32)[x0-p['x']:x1-p['x']]; a,b=p['l']-24,p['r']+24; e=a+(b-a)*u if p['way']>0 else b-(b-a)*u
        k=np.clip(((e-n) if p['way']>0 else (n-e))/18+.5,0,1); al=(al*k[None,:]).astype(np.uint8)
    if not al.any(): return
    if glow>0.01:
        G=60; gx0,gy0,gx1,gy1=max(0,x0-G),max(0,y0-G),min(W,x1+G),min(H,y1+G); q=np.zeros((gy1-gy0,gx1-gx0),np.uint8); q[y0-gy0:y1-gy0,x0-gx0:x1-gx0]=al
        s=cv2.resize(q,(q.shape[1]//4,q.shape[0]//4),interpolation=cv2.INTER_AREA); s=cv2.GaussianBlur(s,(0,0),7); s=cv2.resize(s,(q.shape[1],q.shape[0]))
        R=f[gy0:gy1,gx0:gx1]; add=cv2.merge([cv2.convertScaleAbs(s,alpha=glow*1.1),cv2.convertScaleAbs(s,alpha=glow*.8),cv2.convertScaleAbs(s,alpha=glow*.38)]); cv2.add(R,add,dst=R)
    R=f[y0:y1,x0:x1]; col=np.array(INK,np.float32); a3=(al.astype(np.float32)*((.80+.2*min(1,glow*1.4))/255))[:,:,None]; R[:]=np.clip(R*(1-a3)+col*a3,0,255).astype(np.uint8)
# ---- when: the first line of the old song writes them, the second line lights them up
Q=.56; T0=4.62; RH=[1,1.5,.5,1,1,1.5,.5,1,1,1.5,.5,1,1,3]
L1=[60,65,65,65,69,67,65,67,69,65,65,69,72,74]; L2=[74,72,69,69,65,67,65,67,69,65,62,62,60,65]
ON=[T0+Q*sum(RH[:i]) for i in range(14)]; T1=T0+Q*16; ON2=[T1+Q*sum(RH[:i]) for i in range(14)]; END=T1+Q*16+.35; TOTAL=END+.75
def at(t,P,f):
    for i,p in enumerate(P):
        d=.62 if p['k'] in('tl','vi','ja','ko','ar','de') else .5; u=min(1,max(0,(t-ON[i]+.06)/d)); 
        if u<=0: continue
        g=0
        for on,amp,fall in ((ON[i]+d*.6,.55,.9),(ON2[i],1.0,1.25),(ON2[13],.95,1.9)):
            if t>=on: g=max(g,amp*min(1,(t-on)/.07)*math.exp(-(t-on)/fall))
        if t<END: put(f,p,u*u*(3-2*u),g)
        else:
            v=(t-END)/.4
            if v<1: q=dict(p); q['a']=cv2.convertScaleAbs(p['a'],alpha=1-v); put(f,q,1,0)
def base(): # every frame of the film underneath: the first part as it is, the falling stars slowed, the end as it is
    r=subprocess.run(['ffmpeg','-v','error','-i',D+'src/happy-new-year.mp4','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout; F=np.frombuffer(r,np.uint8).reshape(-1,H,W,3); print(len(F),'frames'); return F
A,B=4.40,7.24
def under(F,t):
    s=t if t<A else (A+(t-A)*(B-A)/(END-A) if t<END else B+(t-END)); k=min(len(F)-1,s*30); i=int(k); q=k-i
    if q<.02 or i+1>=len(F): return F[i].copy()
    return cv2.addWeighted(F[i],1-q,F[i+1],q,0)
if __name__=='__main__':
    if 'sprites' in sys.argv or not os.path.exists(S+'en.png'): print(sprites())
    P=load(); print('total',round(TOTAL,2),'line two from',round(T1,2),'end',round(END,2))
    if 'still' in sys.argv:
        f=np.array(Image.open(io.BytesIO(subprocess.run(['ffmpeg','-v','error','-ss','6.6','-i',D+'src/happy-new-year.mp4','-frames:v','1','-f','image2pipe','-c:v','png','-'],capture_output=True).stdout)).convert('RGB'))
        for i,p in enumerate(P): put(f,p,1,.5 if i in(2,6) else 0)
        Image.fromarray(f).save(S+'still.png')
    if 'film' in sys.argv:
        F=base(); out=S+'v.part.mp4'; N=round(TOTAL*FPS)
        e=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i',S+'song.wav','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','medium','-crf','19','-profile:v','high','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',out],stdin=subprocess.PIPE)
        for n in range(N): f=under(F,n/FPS); at(n/FPS,P,f); e.stdin.write(f.tobytes())
        e.stdin.close(); assert e.wait()==0; os.replace(out,S+'v.mp4'); print('done',N)
