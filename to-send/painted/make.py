"""/painted/: the midnights page with twenty-four paintings for any day. They came on art/six-for-any-day, art/six-more-for-any-day and art/six-for-the-calendar, taken out to /tmp/any"""
import sys,os,shutil,subprocess; sys.path.insert(0,'/home/claude/work/house'); from house import build3,P,parse,apply
from PIL import Image
S='/tmp/any/'; D=P+'painted/'; W='/home/claude/work/'; os.makedirs(D,exist_ok=True)
def sh(*a): subprocess.run(['ffmpeg','-y','-v','error',*map(str,a)],check=True)
os.makedirs(D+"s",exist_ok=True)
for n in range(1,25):
    if not os.path.exists(S+f'{n}.mp4'): print('not painted yet',n); continue
    sh('-i',S+f'{n}.mp4','-c','copy','-an','-bsf:v','h264_metadata=matrix_coefficients=1:colour_primaries=1:transfer_characteristics=1:video_full_range_flag=0','-movflags','+faststart',D+f'{n}.mp4')
    sh('-i',S+f'{n}.wav','-c:a','aac','-b:a','128k','-movflags','+faststart',D+f'{n}.m4a')
    i=Image.open(S+f'{n}.jpg').convert('RGB')
    for q in (88,84,80,76):
        i.save(D+f'{n}.jpg',quality=q,optimize=True,progressive=True)
        if os.path.getsize(D+f'{n}.jpg')<170000: break
    i.resize((168,210),Image.LANCZOS).save(D+f's/{n}.jpg',quality=80,optimize=True) # the little ones to pick from
    print(n,i.size,os.path.getsize(D+f'{n}.jpg'),os.path.getsize(D+f'{n}.mp4'))
# the midnights page as it's published, with its own words
pub=lambda f:open(P+'midnights/'+f,encoding='utf-8').read()
js=pub('midnights.js'); js=js[js.index('*/\n')+3:].rstrip('\n'); css=pub('midnights.css'); css=css[css.index('*/\n')+3:].rstrip('\n'); body=open(W+'midnights/body.html',encoding='utf-8').read().rstrip('\n').replace('/midnights/midnights.js','/painted/painted.js')
js=apply(js,[
 ("const wish=n=>n===6?'good morning,':'happy new year,'","const wish=n=>['','happy birthday,','get well soon,','well done,','thank you,','thinking of you,','good luck,','congratulations,','i’m sorry,','welcome home,','i miss you,','good night,','hello,','i love you,','happy anniversary,','safe travels,','come over,','happy lunar new year,','eid mubarak,','good morning,','you’ve got this,','call me,','ramadan mubarak,','happy new home,','happy mother’s day,'][n],pale=n=>[2,6,10,12,13,15,19,20,24].includes(n)"),
 ("const day=n===6,u=(t-7)/1.5","const day=pale(n),u=(t-7)/1.5"),
 ("['','#ffae62','#ffcc87','#ffb547','#ffdc99','#9be1ff','#fff9d4'][n]\n const pale=day?'#493129':n===5?'#e5faff':'#fff6d8'","['','#ffb84d','#fff3cf','#dff0ff','#ffc266','#ffc77a','#fff0c0','#ffbd70','#ffcb72','#ffc25e','#fff0dc','#dce7ff','#fff3dc','#fff1ee','#ffcf80','#fff1d6','#ffcf78','#ff9a72','#ffd08a','#fff3dc','#fff1e0','#ffd58a','#ffcf80','#ffc56b','#fff0e4'][n]\n const light=n===3||n===11?'#f4faff':'#fff6d8'"),
 ("(day?'#95512a':hue):day?'#000':pale)","(day?{2:'#a8672c',6:'#b06a24',10:'#a8633a',12:'#b5613c',13:'#a9565c',15:'#a06a3c',19:'#a8672c',20:'#a8573a',24:'#a9565c'}[n]:hue):day?'#000':light)"),
 ("m.fillStyle=n===6?'#493129':'white'","m.fillStyle={2:'#3b3a45',6:'#2f3a45',10:'#3a4653',12:'#3c4742',13:'#45454f',15:'#34424e',19:'#4a4038',20:'#3a4653',24:'#4a4048'}[n]||'white'"),
 (" c.translate(w/2,h*.245)\n c.scale(w/1080,w/1080)"," const k=n===2?.66:n===7?.86:n===13?.7:1\n c.translate(w*(n===2?.665:.5),h*(n===2?.23:n===7?.445:n===15||n===17||n===20||n===21?.215:n===22?.18:n===24?.185:.245))\n c.scale(k*w/1080,k*w/1080)"),
 ("const a=[0,-.35,-1,0,.8,.25,-.6][n]","const a=[0,-1,.6,.3,-.4,0,-.8,-1,-.5,-.8,0,-.3,0,0,-.5,.5,-.3,-.6,.6,.7,.4,1,-.5,.8,.4][n]"),
 ("let r=(n===3?7:3)+i%3","let r=(n===3?5:3)+i%3"),
 ("x+(n===2?13*sin(b*5):0),y+b*[0,-56,-83,0,50,83][n],r,n===5?r*3:r","x+(n===1||n===4?13*sin(b*5):0),y+b*[0,-83,0,0,-40,70,0,-83,60,-40,0,0,0,55,-30,0,-35,-25,-20,0,0,0,-25,0,0][n],r,n===5?r*2.4:r"),
 ("window.MIDNIGHTS={draw}","window.PAINTED={draw}"),
 ("path='/midnights/'","path='/painted/'"),
 ("['low tide','kitchen','rooftop','snow','night bus','morning']","['happy birthday','get well soon','well done','thank you','thinking of you','good luck','congratulations','i’m sorry','welcome home','i miss you','good night','hello, for somebody new','i love you','happy anniversary','safe travels','come over','happy lunar new year','eid mubarak','good morning','you’ve got this','call me','ramadan mubarak','happy new home','happy mother’s day']"),
 # twenty-four to pick from: small pictures in the row, and the big one only for the place that's picked
 ("const route=()=>pick(/^#[1-6]$/.test(location.hash)?+location.hash[1]:0)","const asked=()=>/^#([1-9]|1\\d|2[0-4])$/.test(location.hash)?+location.hash.slice(1):0,route=()=>pick(asked())"),
 ("const want=/^#[1-6]$/.test(location.hash)?+location.hash[1]:1","const want=asked()||1"),
 ("im.src=path+(i+1)+'.jpg'","im.src=path+'s/'+(i+1)+'.jpg'"),
 ("im=b.still=new Image()","im=new Image()"),
 ("still:b.still}","still:Object.assign(new Image(),{src:path+n+'.jpg'})}"),
 ("ctx.drawImage(a.still,0,0,1080,1350)","await a.still.decode()\n ctx.drawImage(a.still,0,0,1080,1350)"),
 ("buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))","buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))\n const row=$('nav');if(row.scrollWidth>row.clientWidth)row.scrollTo({left:b.offsetLeft-row.offsetLeft-(row.clientWidth-b.offsetWidth)/2,behavior:calm.matches?'auto':'smooth'})"),
 ("file=new File([blob],pic?'midnight.jpg':'midnight.mp4'","file=new File([blob],pic?'painted.jpg':'painted.mp4'"),
 ("file=new File([await still(a,s)],'midnight.jpg'","file=new File([await still(a,s)],'painted.jpg'"),
])
css=apply(css,[('nav{flex-wrap:wrap;row-gap:8px}\nnav button{min-width:44px}\n',''),('nav{display:flex;justify-content:center;gap:2%;margin-bottom:7px}','nav{display:flex;flex-wrap:wrap;justify-content:center;gap:7px 2%;margin-bottom:7px}\n@media(max-height:760px) and (max-aspect-ratio:1/1){nav{flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;margin:0 0 3px;padding:4px;scrollbar-width:none}nav button{flex:0 0 15%}}\n@media(min-height:761px) and (max-aspect-ratio:1/1),(max-height:480px) and (min-aspect-ratio:1/1){nav{display:grid;grid:repeat(2,auto)/auto-flow 12.6%;justify-content:start;overflow-x:auto;margin:0 0 3px;padding:4px;scrollbar-width:none}nav button:nth-child(n){width:100%}}')])
for f,x in (('body.html',body),('painted.css',css),('painted.js',js)): open(W+'painted/'+f,'w',encoding='utf-8').write(x+'\n')
build3('painted','painted','Twenty-four painted places for any day of the year, by Antigravity: a birthday cake in the dark, a robin at a bedroom window, a running track when the lights come on, a back porch with tomatoes, a train a long way off in the rain, a swimming pool at six in the morning, a theater with flowers on the stage, a bench with an umbrella over a paper bag, a house with its windows lit, two chairs on a jetty, a cat on the rooftops, a row of very small socks, a heart on a foggy window, a courtyard with one candle, a packed car before sunrise, a long table under paper lanterns, a wet lane with red lanterns, a rooftop just after sunset, bread and a kettle in the morning, a hill with a small red flag, a telephone in a dark hall, a balcony with dates and a street of lit windows, an empty room with four boxes and a cat in one, and a peony a bumblebee has found. Type a name and it comes to light in the painting, and the phone makes the video itself',
 'Three paintings with a name on each one: happy birthday over a cake with its candles lit, get well soon on a bedroom wall, and good luck over a swimming pool at sunrise.',
 {'':('a name, painted','happy birthday, i love you, safe travels, come over. your phone makes the video.')},
 head='The page is by Astra (GPT-6.3) and the paintings and their sounds are by Antigravity, December 26, 2026. The name is never sent: the video is made on the phone or computer that is showing it.')
