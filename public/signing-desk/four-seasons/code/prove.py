import json,numpy as np,collections
from scipy.spatial import cKDTree
OUR={'tz1UWibBbQXvuSkThsLUGAaL4R5j7X3PSCKj','tz1ZAf6Jth6P5QpvKLaj8cEstPrcrb8hLeeQ'}
# winter
P=json.load(open('bidou.json'));ids=np.fromfile('ids.bin',np.int32);n=np.bincount(ids[ids>=0],minlength=len(P)+1);C=json.load(open('boro_cells.json'))['cells'];a=np.array([(c[2]-c[0])*(c[3]-c[1]) for c in C])
print(f'WINTER {len(P)} people + 1 blank patch; every patch visible: {bool((n>0).all())}; smallest visible {n.min()} px = {(n/a).min():.0%} of its cloth; in order {all(P[i]["t"]<=P[i+1]["t"] for i in range(len(P)-1))}')
R={r[0]:r for r in json.load(open('bidou_rgb.json'))};print('   first piece belongs to the person:',all(R[p['id']][1]==p['a'] for p in P),'| wallets unique',len({p['a'] for p in P}))
# autumn
H=[p for p in json.load(open('hen.json')) if p['a'] not in OUR];D=np.fromfile('dew_drops.bin',np.float32).reshape(-1,5);t=cKDTree(D[:,:2]);r=D[:,2];d,i=t.query(D[:,:2],k=6);cov=(d[:,1:]<r[i[:,1:]]*.92).any(1);later=np.array([any(d[k,j]<r[i[k,j]]*.92 and i[k,j]>k for j in range(1,6)) for k in np.nonzero(cov)[0]]) if cov.any() else np.array([])
print(f'AUTUMN {len(H)} people, {len(D)} drops, unique {len({p["a"] for p in H})}; drops whose centre sits under a later drop: {int(later.sum())}; gold {int(D[:,4].sum())} = people first seen Nov 12 {sum(p["t"][:10]=="2021-11-12" for p in H)}; off sheet {int(((D[:,:2]<0)|(D[:,:2]>[4800,6000])).any(1).sum())}')
# spring
F=json.load(open('fx.json'));X=np.load('meadow_xy.npy');A=np.fromfile('meadow.bin',np.float32).reshape(-1,17);A=A[A[:,4]>=0];t=cKDTree(A[:,:2]);d,i=t.query(A[:,:2],k=2);print(f'SPRING {len(F)} artists, {len(A)} plants, unique {len({p["a"] for p in F})}; closest two flowers are {(d[:,1]/(A[:,3]+A[i[:,1],3])).min():.2f} of touching; shoots {len(np.fromfile("shoots.bin",np.float32))//2}; first 546 (Nov 2021) sit at depth',np.percentile(X[:546,1],[0,50,100]).round(),'the last 546 at',np.percentile(X[-546:,1],[0,50,100]).round())
