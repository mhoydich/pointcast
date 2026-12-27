"""the words on the painted films. python3 words.py look [name…]  -> out/look.jpg, the letters on the last picture of each
   python3 words.py film NAME [lang…] -> out/NAME-LANG.mp4"""
import sys,os,subprocess,io,json
from playwright.sync_api import sync_playwright
from PIL import Image
D='/home/claude/work/films/'
THREAD=['#c4563f','#3f6f8f','#d39a35','#5b8a5a','#8a5a86']
# film: style, how it arrives, when (seconds), for how long, size, top, the words by language, and whatever the style wants
W={
'good-morning':dict(style='paper',how='pop',t=3.75,d=1.1,size=176,top=350,wide=800,words={'en':'good morning.','es':'buenos días.'}),
'good-night':dict(style='lino',how='fade',t=5.45,d=.9,size=170,top=150,words={'en':'good night.','es':'buenas noches.'}),
'good-luck':dict(style='pencil',how='write',t=5.1,d=1.2,size=214,top=310,tilt=-3,shift=-84,words={'en':'good luck.','es':'suerte.'}),
'proud-of-you':dict(style='wall',how='fade',t=4.9,d=1.0,size=150,top=270,words={'en':'so proud of you.','es':'qué orgullo.'}),
'miss-you':dict(style='gouache',how='halves',t=4.9,d=1.4,size=168,top=1700,cells=[212,880],halves=['#2f4b78','#fdf3df'],words={'en':'i miss|you.','es':{'text':'te|extraño.','size':126,'top':1724}}),
'sorry':dict(style='chalk',how='write',t=5.45,d=1.0,size=230,top=300,words={'en':'i’m sorry.','es':'perdón.'}),
'new-baby':dict(style='satin',how='sew',t=4.0,d=2.2,size=134,top=470,inks=THREAD,words={'en':'hello, little one.','es':'hola, bebé.'}),
'retirement':dict(style='tin',how='fade',t=4.7,d=.8,size=138,top=150,wide=900,words={'en':'happy retirement.','es':'feliz jubilación.'}),
'first-day':dict(style='dry',how='write',t=5.0,d=1.2,size=176,top=150,wide=900,words={'en':'have a good\nfirst day.','es':'suerte en tu\nprimer día.'}),
'no-need-to-answer':dict(style='ink',how='write',t=5.0,d=1.4,size=172,top=380,wide=900,words={'en':'no need to answer.','es':'no hace falta\nque contestes.'}),
'i-love-you':dict(style='glaze',how='write',t=5.4,d=1.0,size=220,top=250,words={'en':'i love you.','es':'te quiero.'}),
'anniversary':dict(style='brass',how='fade',t=5.2,d=1.1,size=140,top=260,words={'en':'happy anniversary.','es':'feliz aniversario.'}),
'safe-travels':dict(style='paper',how='pop',t=5.4,d=1.0,size=176,top=230,wide=860,words={'en':'safe travels.','es':'buen viaje.'}),
'welcome-home':dict(style='clay',how='fade',t=5.6,d=.9,size=150,top=200,wide=880,words={'en':'welcome home.','es':'ya estás en casa.'}),
'good-day':dict(style='dry',how='write',t=5.5,d=1.1,size=196,top=200,wide=920,ink='#2d5b4b',words={'en':'have a\ngood day.','es':'que tengas\nun buen día.'}),
'new-home':dict(style='label',how='hang',t=5.2,d=.9,size=108,top=250,tilt=-2,wide=900,words={'en':'happy new home.','es':'feliz casa nueva.'}),
'happy-new-year':dict(style='chalk',how='write',t=4.5,d=1.3,size=190,top=190,wide=900,ink='#ffe9bf',words={'en':'happy new year.','es':'feliz año nuevo.','pt':'feliz ano novo.','fr':'bonne année.','de':'frohes neues Jahr.','it':'buon anno.','tl':'manigong\nbagong taon.',
 'vi':{'text':'chúc mừng\nnăm mới.','style':'chalk viet','size':176,'top':130},'zh-hans':{'text':'新年快乐','style':'chalk sc','size':250,'top':150},'zh-hant':{'text':'新年快樂','style':'chalk tc','size':210,'top':170},'ja':{'text':'あけまして\nおめでとう。','style':'chalk ja','size':150,'top':130},'ko':{'text':'새해 복\n많이 받으세요','style':'chalk kr','size':190,'top':110},'ar':{'text':'كل عام وأنتم بخير','style':'chalk arab','dir':'rtl','size':150,'top':170}}),
'on-my-way':dict(style='lino',how='fade',t=5.0,d=.9,size=230,top=300,wide=900,ink='#1f3c54',words={'en':'on my way.','es':'voy en camino.'}),
'valentine':dict(style='satin',how='sew',t=5.0,d=2.2,size=168,top=250,wide=900,inks=['#e0a02c','#33436b','#d8798f','#e2703a','#2f8c93'],words={'en':'happy\nvalentine’s day.','es':'feliz día\nde san valentín.'}),
'we-will-miss-you':dict(style='clay',how='fade',t=5.4,d=.9,size=168,top=360,wide=900,words={'en':'we’ll miss you.','es':{'text':'te vamos\na extrañar.','top':260}}),
'late-birthday':dict(style='dry',how='write',t=5.6,d=1.1,size=180,top=230,wide=900,ink='#a4505c',gain=-2.8,words={'en':'happy late\nbirthday.','es':'feliz cumple\natrasado.'}),
'dinner':dict(style='dry',how='write',t=5.2,d=1.0,size=190,top=130,wide=900,ink='#fbe6bd',words={'en':'dinner’s ready.','es':'ya está la cena.'}),
'friday':dict(style='paper',how='pop',t=5.0,d=1.0,size=190,top=300,wide=900,ink='#1f6270',words={'en':'happy friday.','es':'feliz viernes.'}),
'we-are-okay':dict(style='pencil',how='write',t=5.6,d=1.1,size=214,top=470,tilt=-2,words={'en':'we’re okay.','es':'estamos bien.'}),
'coffee':dict(style='riso',how='write',t=4.9,d=.9,size=190,top=330,wide=860,words={'en':'coffee?','es':'¿un café?'}),
'walk':dict(style='pencil',how='write',t=5.4,d=.9,size=300,top=380,tilt=-3,shift=-70,wide=820,ink='#5b4230',words={'en':'walk?','es':{'text':'¿salimos\na caminar?','size':200,'top':330}}),
'are-you-up':dict(style='lino',how='fade',t=5.2,d=.9,size=190,top=170,wide=880,ink='#f3dfa6',words={'en':'are you up?','es':'¿ya te dormiste?'}),
'you-pick':dict(style='sign',how='write',t=4.8,d=.9,size=190,top=260,wide=880,words={'en':'you pick.','es':'tú escoges.'}),
'remember-this':dict(style='fell',how='write',t=5.0,d=1.3,size=190,top=210,wide=900,words={'en':'remember this?','es':'¿te acuerdas?'}),
'tell-me-everything':dict(style='dry',how='write',t=5.0,d=1.3,size=190,top=250,wide=900,ink='#7c3f22',words={'en':'tell me\neverything.','es':'cuéntamelo\ntodo.'}),
'how-was-it':dict(style='pencil',how='write',t=5.4,d=1.1,size=230,top=300,shift=40,wide=860,ink='#4a3b30',words={'en':'how was it?','es':'¿cómo te fue?'}),
'passover':dict(style='fell',how='fade',t=5.0,d=1.2,size=170,top=300,wide=860,ink='#f3deb2',words={'en':'happy passover.','es':'feliz pésaj.','he':{'text':'חג פסח שמח','style':'fell heb','dir':'rtl','size':190,'top':290}}),
'wedding':dict(style='lino',how='fade',t=5.0,d=.9,size=230,top=250,wide=880,ink='#2c4a5e',words={'en':'happy\nwedding day.','es':{'text':'feliz boda.','top':360}}),
'take-a-break':dict(style='satin',how='sew',t=4.9,d=2.0,size=180,top=330,wide=900,inks=['#263c66','#c0593f','#d79a2f','#5b8a5a'],words={'en':'take\na break.','es':'tómate\nun descanso.'}),
'kings':dict(style='jost',how='fade',t=5.4,d=.9,size=86,top=150,shift=-44,wide=690,ink='#353b4c',words={'en':{'text':'happy three\nkings day.','top':120},'es':{'text':'feliz día\nde reyes.','top':120}}),
'lunar-new-year':dict(style='jost',how='fade',t=4.7,d=1.0,size=92,top=104,shift=96,wide=700,ink='#f6e7cb',words={'en':'happy new year.','es':{'text':'feliz año nuevo\nlunar.','size':82,'top':62},
 'zh-hans':{'text':'新年快乐','style':'jost sc','size':118,'top':92},'zh-hant':{'text':'新年快樂','style':'jost tc','size':118,'top':96},'ko':{'text':'새해 복\n많이 받으세요','style':'jost kr','size':82,'top':62},'vi':{'text':'chúc mừng\nnăm mới.','style':'jost viet','size':88,'top':62}}),
'ramadan':dict(style='jost',how='fade',t=4.7,d=1.0,size=100,top=316,ink='#f7e9d2',words={'en':'ramadan mubarak.','es':'ramadán mubarak.','ar':{'text':'رمضان مبارك','style':'jost arab','dir':'rtl','size':132,'top':312},
 'ur':{'text':'رمضان مبارک','style':'jost urdu','dir':'rtl','size':110,'top':276,'shift':70},'id':'selamat berpuasa.','tr':'hayırlı ramazanlar.','fr':'bon ramadan.'}),
'eid':dict(style='jost',how='fade',t=4.7,d=1.0,size=104,top=124,ink='#3a4756',words={'en':'eid mubarak.','ar':{'text':'عيد مبارك','style':'jost arab','dir':'rtl','size':142,'top':96},
 'ur':{'text':'عید مبارک','style':'jost urdu','dir':'rtl','size':120,'top':74},'ms':'selamat hari raya.','tr':'iyi bayramlar.','fr':'bonne fête de l’aïd.','es':'feliz eid.'}),
'nowruz':dict(style='jost',how='fade',t=4.7,d=1.0,size=84,top=92,wide=400,ink='#43564a',words={'en':'happy\nnowruz.','es':'feliz\nnowruz.','fa':{'text':'نوروز\nمبارک','style':'jost arab','dir':'rtl','size':112,'top':60},'ku':{'text':'newroz\npîroz be.'}}),
'holi':dict(style='jost',how='fade',t=4.7,d=1.0,size=110,top=170,ink='#573f63',words={'en':'happy holi.','es':'feliz holi.','hi':{'text':'शुभ होली','style':'jost deva','size':128,'top':150}}),
'so-sorry':dict(style='quiet',how='fade',t=4.9,d=1.5,size=150,top=330,words={'en':'so very sorry.','es':'lo siento mucho.'}),
}
def size(n): o=subprocess.run(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=width,height','-of','csv=p=0',D+f'src/{n}.mp4'],capture_output=True,text=True).stdout.strip().split(','); return int(o[0]),int(o[1])
def spec(n,l):
    w=dict(W[n]); t=w.pop('words')[l]; o=dict(w,text=t if isinstance(t,str) else t['text']); 
    if not isinstance(t,str): o.update(t)
    return o
def put(g,n,l):
    o=spec(n,l); w,h=size(n); g.set_viewport_size({'width':w,'height':h}); r=g.evaluate('o=>set(o)',o); wide=r[2]-r[0]
    most=o.get('wide',w-150)
    if o['style']!='gouache' and wide>most: o['size']=int(o['size']*most/wide); r=g.evaluate('o=>set(o)',o)  # longer words, smaller letters
    if o['how']=='write': o['from'],o['to']=r[0]-10-o.get('shift',0),r[2]+(44 if o.get('tilt') or 'pencil' in o['style'] else 10)-o.get('shift',0); g.evaluate('o=>{O=o}',o)
    return o,r
OUT=7.3   # the words are gone before a film turns back to its first picture
def film(g,n,l,crf=21): # under two megabytes each: quicker to arrive, and one of the browsers it's tried in won't play a bigger one from memory
    import glob
    o,r=put(g,n,l); w,h=size(n); g.evaluate('at(1)'); b=shot(g).getbbox(); m=70 if o['how']=='pop' else 14
    x,y=max(0,b[0]-m)//2*2,max(0,b[1]-m)//2*2; c={'x':x,'y':y,'width':(min(w,b[2]+m)-x)//2*2,'height':(min(h,b[3]+m)-y)//2*2}
    d=f'/tmp/fw/{n}-{l}/'; os.makedirs(d,exist_ok=True); [os.remove(f) for f in glob.glob(d+'*')]
    N=max(2,round(o['d']*30))
    for k in range(1,N+1): g.evaluate('u=>at(u)',k/N); g.screenshot(path=d+f'{k:03d}.png',clip=c,omit_background=True)
    f=D+f'out/{n}-{l}.mp4'; t=o['t']
    fc=f"[1:v]format=rgba,tpad=stop_mode=clone:stop_duration=8,setpts=PTS+{t}/TB,fade=t=out:st={OUT}:d=0.34:alpha=1,scale=out_color_matrix=bt709:out_range=tv,format=yuva420p[w];[0:v][w]overlay={x}:{y}:eof_action=pass:shortest=0,trim=duration=8,format=yuv420p[v]"
    while True:
        e=subprocess.run(['ffmpeg','-v','error','-y','-i',D+f'src/{n}.mp4','-framerate','30','-i',d+'%03d.png','-filter_complex',fc,'-map','[v]','-map','0:a','-c:v','libx264','-preset','slow','-crf',str(crf),'-profile:v','high','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv',*(['-af',f'volume={o["gain"]}dB','-c:a','aac','-b:a','160k'] if o.get('gain') else ['-c:a','copy']),'-movflags','+faststart',f+'.part.mp4'],capture_output=True,text=True)
        if e.returncode: raise SystemExit(e.stderr[-900:])
        if os.path.getsize(f+'.part.mp4')<1990000: break
        crf+=1.5
    os.replace(f+'.part.mp4',f); subprocess.run(['ffmpeg','-v','error','-y','-ss','6.9','-i',f,'-frames:v','1','-vf','scale=540:-2','-q:v','4',f[:-4]+'.jpg']); print(n,l,os.path.getsize(f)//1024,'KB crf',crf,flush=True)
def shot(g): return Image.open(io.BytesIO(g.screenshot(omit_background=True))).convert('RGBA')
if __name__=='__main__':
    a=sys.argv[1:]; names=[x for x in a[1:] if x in W] or list(W)
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=b.new_page(); g.goto('http://127.0.0.1:8821/letters.html')
        if a[0]=='look':
            I=[]
            for n in names:
                for l in [x for x in a[1:] if x not in W] or ['en']:
                    if l not in W[n]['words']: continue
                    o,r=put(g,n,l); g.evaluate('at(1)'); T=shot(g); f=subprocess.run(['ffmpeg','-v','error','-ss','7.3','-i',D+f'src/{n}.mp4','-frames:v','1','-f','image2pipe','-c:v','png','-'],capture_output=True).stdout
                    i=Image.open(io.BytesIO(f)).convert('RGBA'); i.alpha_composite(T); I.append(i.convert('RGB')); print(n,l,o['size'],r)
            H=760; I=[i.resize((round(i.width*H/i.height),H),Image.LANCZOS) for i in I]; R=[I[k:k+8] for k in range(0,len(I),8)]; S=Image.new('RGB',(max(sum(i.width+6 for i in r) for r in R),len(R)*(H+6)),'white')
            for y,r in enumerate(R):
                x=0
                for i in r: S.paste(i,(x,y*(H+6))); x+=i.width+6
            S.save(D+'out/look.jpg',quality=88); print(S.size)
        if a[0]=='film':
            for n in names:
                for l in [x for x in a[1:] if x not in W] or list(W[n]['words']):
                    if l in W[n]['words']: film(g,n,l)
        b.close()
