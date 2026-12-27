import sys; sys.path.insert(0,'/home/claude/work/house'); from house import build3
build3('maze','a maze','A maze that turns out to be a name. The way through it is handwriting, and nobody sees that until they come out on the other side',
 'A maze drawn in ink on cream paper, with a wet blue line finding its way through it and a small red snail in a corner.',
 {'':('make somebody a maze','the way out spells their name. they find out at the end.'),'you/':('there’s a way through','somebody drew it for you. follow the blue dot.')},
 mine=[
 # the dots on i and j: not part of the way through, and not there until the end
 ("let v=[],x=0\nfor(let ch of","let v=[],x=0;v.marks=[]\nfor(let ch of"),
 ("if(b||a=='i'||a=='j'){","if(!b&&(a=='i'||a=='j'))v.marks.push([x+p[0][0]+.3,p[0][1]-1.8])\nif(b){"),
 ("[[h+(b?1:0),k-1]]","[[h+1,k-1]]"),
 ("let l=min(...x),m=min(...y)\n","let l=min(...x),m=min(...y),marks=(v.marks||[]).map(([a,b])=>[a-l+5.5+.1*(h/2-b+m-5.5),b-m+5.5])\n"),
 ("root,d,X,Y,walls,dots,end:","root,d,X,Y,walls,dots,marks,end:"),
 ("line(p,blue,.17+r*.22)\nc.globalAlpha=1\nif(!r){","line(p,blue,.17+r*.22)\nif(r){c.globalAlpha=E(3*r-2);for(let [x,y] of g.marks)dot(x,y,.3,blue)}\nc.globalAlpha=1\nif(!r){"),
 ("let z=min(22,890/(v.at(-1)[0]+1))\n","let z=min(22,890/(v.at(-1)[0]+1))\nfor(let [a,b] of v.marks)dot(30+a*z,46+b*z,z*.22,blue)\n"),
 ('+sin(3109*u))\n}\n','+sin(3109*u))\nb[i]=Math.tanh(b[i]*3)\n}\n'),
 ])
