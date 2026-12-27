import pickle,numpy as np
D=pickle.load(open('/tmp/see.pkl','rb'))
def say(D,T1,N1,T3):
    out={}
    for k,(ru,na,nb,y) in D.items():
        r=np.array([q[0] or q[2] for q in ru]); full=(r==1)|((na>T1)&(nb>N1)); quiet=~full&((r==2)|(na>T3)); out[k]={l:(round(float(full[y==l].mean()),3),round(float((full|quiet)[y==l].mean()),3)) for l in ('now','after','none') if (y==l).any()}
    return out
for T1 in (.6,1,1.5,2):
    for T3 in (.3,.6,.9,1.2): print(T1,T3,say(D,T1,0,T3))
