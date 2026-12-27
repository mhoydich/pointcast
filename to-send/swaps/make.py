import sys,shutil,os; sys.path.insert(0,'/home/claude/work/house'); from house import build3,small
P='/home/claude/pointcast/public/swaps/'; s=small('swaps')
build3('swaps',s[0][0],'A post office kept by a chameleon. One envelope a day, a stamp soaked off with a thumb, and an album with room for the whole street. Two of the same? Send one to somebody. It never says rare, or worth anything, and there is no score and no streak. The album is kept on that phone and nowhere else. The stamps are at /swaps/stamp.js',s[4][0],{'':(s[0][0],s[1][0]),'you/':(s[2][0],s[3][0])},
 mine=[("location.origin+root+'/swaps/you/#'","location.origin+'/swaps/you/#'"),('L=S.list,','L=S.list.slice(0,30),'),('if(!muted)try{score=track();','try{score=louder(track(),1);'),('window.SWAPS={','const louder=(b,k)=>{if(!b)return b;for(let c=0;c<b.numberOfChannels;c++){let x=b.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=Math.max(-.95,Math.min(.95,x[i]*k))}return b}\nwindow.SWAPS={')],extra=['/swaps/stamp.js'])
os.makedirs(P+'s',exist_ok=True); shutil.copy('/home/claude/work/swaps/stamp.js',P+'stamp.js')
for f in os.listdir('/home/claude/work/swaps/s'): shutil.copy('/home/claude/work/swaps/s/'+f,P+'s/'+f)
