"""python3 house/bake.py NAME ... : make the page as it stands now (corrections in, my changes in) the page's own three files, so the next reader's corrections fit it.
The first copies and the corrections so far go in NAME/r0, r1, ..."""
import sys,os,re,shutil; sys.path.insert(0,'/home/claude/work/house'); import house
W=house.W
for name in sys.argv[1:]:
    got={'mine':[]}; own=False
    def std(n,note,mine=[]): got.update(n=n,note=note,mine=list(mine))
    real=house.std; house.std=std; src=open(W+name+'/make.py',encoding='utf-8').read(); own='build3(' in src
    if not own: exec(compile(src,name,'exec'),{'__name__':'bake'})
    house.std=real
    d=W+name+'/'; T={k:open(d+f,encoding='utf-8').read().rstrip('\n') for k,f in (('body','body.html'),('css',f'{name}.css'),('js',f'{name}.js'))}
    def go(pairs,where):
        for i,(a,b) in enumerate(pairs):
            hit=[k for k in T if T[k].count(a)==1]; assert len(hit)==1,(where,i,{k:T[k].count(a) for k in T},a[:140]); T[hit[0]]=T[hit[0]].replace(a,b)
    if os.path.exists(d+'edits.txt'):
        t=open(d+'edits.txt',encoding='utf-8').read(); go(house.parse('\n'.join(re.findall(r'^<<<<\n.*?^>>>>$',t,flags=re.S|re.M))),'astra')
    go(got['mine']+house.folds(name),'mine')
    k=0
    while os.path.exists(d+f'r{k}'): k+=1
    os.makedirs(d+f'r{k}')
    for f in ('body.html',f'{name}.css',f'{name}.js','es.txt','small.txt','make.py'): shutil.copy(d+f,d+f'r{k}/'+f)
    for f in ('edits.txt','edits-all.txt','es0.txt','small0.txt','fold.txt'):
        if os.path.exists(d+f): shutil.move(d+f,d+f'r{k}/'+f)
    for x,f in (('body','body.html'),('css',f'{name}.css'),('js',f'{name}.js')): open(d+f,'w',encoding='utf-8').write(T[x]+'\n')
    if not own: open(d+'make.py','w',encoding='utf-8').write("import sys; sys.path.insert(0,'/home/claude/work/house'); from house import std\nstd("+repr(name)+','+repr(got['note'])+")\n")
    print(name,'baked into its own files; before is in',f'r{k}',{x:len(T[x]) for x in T})
