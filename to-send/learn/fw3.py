exec(open('findwords.py').read().split("for n0 in (")[0])
print('strengths',np.bincount(sq),'N by strength',[round(float(N[sq==j].mean()),2) for j in range(4)],[round(float(N[sq==j].std()),2) for j in range(4)])
for nm,f in (('own',lambda i:N[i]),('by strength',lambda i:float(NB[sq[i]])),('all 1',lambda i:float(N.mean()))):
    NB=[N[sq==j].mean() for j in range(4)]; have={k:(L[i],sq[i],f(i)) for k,i in idx.items()}; ev(have,'N '+nm)
