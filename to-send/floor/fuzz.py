import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
JS=r"""()=>{
let seed=7,r=n=>(seed=seed*16807%2147483647)%n,bits=['sam','jo','juniper','happy birthday','أمل','지우','congratulations','100% yes','a&b','what?!','(hm)','[ok]','“quote”','5]','👩‍👩‍👧','é','ñandú','#7','x=1','%25','\n','…','到了','v2_no_end','_end'],
word=()=>Array.from({length:1+r(7)},()=>bits[r(bits.length)]).join(' '),val=()=>[word(),r(99),[r(5),word()],r(2)?word():''],
go=h=>{history.replaceState(null,'',location.pathname+'#'+h)},out={n:0,bad:[]},eq=(h,v,kind,must=true)=>{out.n++;go(h);let g;try{g=JSON.stringify(GIFT.read())}catch(e){g='threw'}if(must?g!=JSON.stringify(v):g!='threw'&&g!=JSON.stringify(v))out.bad.push([kind,JSON.stringify(v).slice(0,90),String(g).slice(0,90)])}
for(let i=0;i<400;i++){
 const v=val(),l=GIFT.write(v),old=encodeURIComponent(JSON.stringify(v))
 eq(l,v,'new');eq(l+['.',')','!',' ','”','…',').'][r(7)],v,'new+stuck');eq(encodeURIComponent(l),v,'new twice');eq(l+'?utm_source=ig&utm_medium=x',v,'new+utm');eq(l+'&fbclid=IwAR0abc_-9',v,'new+fbclid')
 eq(old,v,'old');eq(old+['.',')','!','”'][r(4)],v,'old+stuck');eq(encodeURIComponent(old),v,'old twice');eq(old+'&utm_source=ig',v,'old+utm')
 eq(l.slice(0,-3-r(20)),v,'cut',false);eq(l.slice(0,8)+(l[8]=='A'?'B':'A')+l.slice(9),v,'changed',false)
}
return out}"""
with sync_playwright() as p:
    k=Kit(p,'chrome',390,844); g=k.new('/seat/',wait=700); o=g.evaluate(JS); print(o['n'],'links,',len(o['bad']),'wrong'); K={}
    for b in o['bad']: K.setdefault(b[0],[]).append(b)
    for a,b in K.items(): print(a,len(b),b[0])
    # lines: no word cut unless it can't fit, never more lines than asked for, every letter still there
    print(g.evaluate(r"""()=>{let s=5,r=n=>(s=s*16807%2147483647)%n,W='a the enormous grandmother extraordinarily jo i you tremendously congratulations on it hm juniper strawberries'.split(' '),bad=[],slow=0
for(let i=0;i<6000;i++){const t=Array.from({length:1+r(16)},()=>W[r(W.length)]).join(' '),w=8+r(30),m=r(3)?99:1+r(5),a=performance.now(),l=GIFT.fold(t,w,m);slow=Math.max(slow,performance.now()-a);const long=Math.max(...t.split(' ').map(x=>x.length));if(l.join(' ')!==t&&(long<=w*1.5))bad.push([t,w,m,l]);if(l.length>m)bad.push(['many',t,w,m,l])}
return JSON.stringify([bad.length,bad.slice(0,3),'slowest ms',slow.toFixed(1)])}""")); print('errors',k.er); k.b.close()
