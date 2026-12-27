import sys; sys.path.insert(0,'/home/claude/work/house'); from house import build3
build3('plane','a paper plane','A note folded into a paper plane, five folds, and thrown. It can go back and forth six times, and the paper remembers',
 'A paper plane that has just landed on a wooden table, beside a red lamp, a cup of coffee and a pencil.',
 {'':('fold them a note','write it, fold it with your thumb, throw it out of the window.'),'you/':('something just flew in','it landed on the table. unfold it.')},
 mine=[('#status{background:#192d40df}','#status:not(:empty){background:#192d40df;width:fit-content;max-width:92%;margin:0 auto 8px;padding:2px 14px;border-radius:15px}'),
  # the sample isn't a letter from anybody: after reading it you write your own first flight, you don't answer it
  ('let ac,src,mute=false,flip=1','let sample,ac,src,mute=false,flip=1'),('try{\nbook=GIFT.read()','sample=false\ntry{\nbook=GIFT.read()'),("}catch{\nbook=[0,[ideas[1],'jo',86]]","}catch{\nsample=true;book=[0,[ideas[1],'jo',86]]"),
  ('let reply=!write&&!f&&book.length<7','let reply=!write&&!f&&!sample&&book.length<7'),("read&&book.length<7?'write back':'write one'","read&&!sample&&book.length<7?'write back':'write one'"),
  # no word left on a line of its own
  ('l.forEach((s,i)=>text(s,153+23*',"let z=l.length-1,q=l[z-1]?.lastIndexOf(' '),n=l[z-1]?.slice(q+1)+' '+l[z]\nif(q>3&&GIFT.letters(l[z]).length<6&&GIFT.letters(n).length<=16){l[z]=n;l[z-1]=l[z-1].slice(0,q)}\nl.forEach((s,i)=>text(s,153+23*"),
  ('y[i]=(x-v)*(','y[i]=1.6*(x-v)*('),('v*(.65*sin(PI','1.6*v*(.65*sin(PI'),('(h>0?.22*','(h>0?.35*'),('+.18*v*sin(PI*k(h)):0)','+.29*v*sin(PI*k(h)):0)')])
