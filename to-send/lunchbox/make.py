import sys,subprocess,os,re; sys.path.insert(0,'/home/claude/work/house'); from house import std
L="const louder=(b,k)=>{if(!b)return b;for(let c=0;c<b.numberOfChannels;c++){let x=b.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=Math.max(-.95,Math.min(.95,x[i]*k))}return b}\n"
std('lunchbox','A tin lunchbox with a dent, packed at ten to seven in the morning with the help of a wombat in a hairnet who ran a school cafeteria for twenty-six years. A sandwich to cut, an orange with a face on it, a note on the napkin, one under the sandwich, and one for three o’clock. A leaf, a good stone, a toy car and a paper boat are offered as plainly as the food is. It is never about how much anybody eats or what’s good for them. The box comes home with something in it. The names and the notes are in the link and nowhere else. Links made before December 27 open the lunchbox they were packed in, at /lunchbox/first/',
 mine=[("(()=>{\n'use strict'","(()=>{\n/*as is*/'use strict'"),
  ("const music=v=>score([[0,6]","const soft=(b,k)=>{if(!b)return b;for(let c=0;c<b.numberOfChannels;c++){let x=b.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=Math.tanh(x[i]*k)*.95}return b}\nconst music=v=>soft(score([[0,6]"),("[17.03,4]],seconds)","[17.03,4]],seconds),2.6)"),
  ("let x=G.read()\n  if(!valid(x))throw 0","let x=G.read()\n  if(Array.isArray(x)&&x.length===5&&typeof x[0]==='string'&&Array.isArray(x[2])){location.replace((es?'/es':'')+'/lunchbox/first/you/'+location.hash);return}\n  if(!valid(x))throw 0")])
# the lunchbox that was here first, for the links people already have
R='/home/claude/pointcast/'; old=lambda f:subprocess.run(['git','-C',R,'show','bb5faad9e:public/'+f],capture_output=True,text=True,check=True).stdout
for p in ('','es/'):
    d=f'{R}public/{p}lunchbox/first/'; os.makedirs(d+'you',exist_ok=True)
    for f in ('index.html','you/index.html'):
        s=old(f'{p}lunchbox/{f}').replace('/lunchbox/lunchbox.css','/lunchbox/first/lunchbox.css').replace('/lunchbox/lunchbox.js','/lunchbox/first/lunchbox.js')
        if 'noindex' not in s: s=s.replace('<meta name="theme-color"','<meta name="robots" content="noindex">\n<meta name="theme-color"',1)
        assert 'noindex' in s and s.count('/first/')==2,(p,f,s.count('/first/')); open(d+f,'w',encoding='utf-8').write(s)
    open(d+'lunchbox.js','w',encoding='utf-8').write(old(f'{p}lunchbox/lunchbox.js'))
open(R+'public/lunchbox/first/lunchbox.css','w',encoding='utf-8').write(old('lunchbox/lunchbox.css'))
