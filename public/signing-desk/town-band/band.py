# Noun Town: the town band, bars 23 to 30. Eight whole Nouns from the official parts, each standing at the bar it played.
import sys; sys.path.insert(0,'/home/claude/busker')
from draw import noun
from PIL import Image,ImageDraw,ImageFont
BG='e1d7d5'; INK=(31,29,41); rgb=lambda h:tuple(int(h[i:i+2],16) for i in(0,2,4))
S=[ # number, two lines of name, body, accessory, head, glasses, pad color, kick snare hat tom
('033','the','drummer','teal','lp','boombox','square-black','34ac80','1000001010001001 0000100000001000 0010001000100010 0000000000001111'),
('034','the','roadie','grayscale-9','shirt-black','cassettetape','square-honey','d19a54','1010000010100010 0000100000001010 1010101010101011 0000000000001111'),
('035','the','sound tech','grayscale-7','wave','mixer','square-black-rgb','2b83f6','1010000010100010 0000100010001000 1010101010101010 0000000000100010'),
('036','the','piano tuner','foggrey','tie-black-on-white','piano','square-black','1f1d29','1000000000100000 0000100010001000 0010000000000010 0000000000001010'),
('037','the record','store clerk','magenta','lp','cd','square-watermelon','9f21a0','1000001000100000 0000100000001010 0010000000000010 0000001000000010'),
('038','the refinery','operator','grayscale-9','body-gradient-dusk','pipe','square-orange','ff3a0e','1000000000000000 0000000010000000 0000000000000010 0000001000000010'),
('039','the choir','director','foggrey','tie-black-on-white','bell','square-black','ffc110','1000000000000000 0000000010001010 0010001000100010 1000100000000101'),
('040','the','busker','redpinkish','snowflake','tuba','square-honey','e8275c','1001001000101000 0000000010001010 1010101110101010 0000100000001111')]
F={'T':['11111','00100','00100','00100','00100','00100','00100'],'H':['10001','10001','10001','11111','10001','10001','10001'],'E':['11111','10000','10000','11110','10000','10000','11111'],
'O':['01110','10001','10001','10001','10001','10001','01110'],'W':['10001','10001','10001','10101','10101','11011','10001'],'N':['10001','11001','11001','10101','10011','10011','10001'],
'B':['11110','10001','10001','11110','10001','10001','11110'],'A':['01110','10001','10001','11111','10001','10001','10001'],'D':['11110','10001','10001','10001','10001','10001','11110']}
Z=2400; M=150; CW,CH=30,45; IN=3; COL=480; GAP=60
im=Image.new('RGB',(Z,Z),rgb(BG)); d=ImageDraw.Draw(im)
def pad(x,y,c): d.rectangle([x+IN,y+IN,x+CW-IN-1,y+CH-IN-1],fill=c)
OFF=(210,199,197); BEAT=(199,187,185)
# the sign: the band's name in the same pads the bars are made of
cols=[]
for w,word in enumerate('THE TOWN BAND'.split()):
    if w: cols+=['0'*7]*3
    for i,ch in enumerate(word):
        if i: cols+=['0'*7]
        cols+=[''.join(F[ch][r][c] for r in range(7)) for c in range(5)]
cols+=['0'*7]*(70-len(cols)); assert len(cols)==70,len(cols)
y0=M
for x,c in enumerate(cols):
    for r in range(7): pad(M+x*CW,y0+r*CH,INK if c[r]=='1' else OFF)
f=ImageFont.truetype('/home/claude/fonts/jost-600.ttf',54); fs=ImageFont.truetype('/home/claude/fonts/jost-500.ttf',30)
U=y0+7*CH+70; UH=480+4*CH+20+116; VG=(Z-M-U-2*UH)
for i,(n,a,b,bo,ac,he,gl,col,bars) in enumerate(S):
    x=M+(i%4)*(COL+GAP); y=U+(i//4)*(UH+VG)
    p=noun('body-'+bo,'accessory-'+ac,'head-'+he,'glasses-'+gl).resize((480,480),Image.NEAREST); im.paste(p,(x,y)); g=y+480
    for r,row in enumerate(bars.split()):
        assert len(row)==16
        for s,v in enumerate(row): pad(x+s*CW,g+r*CH,rgb(col) if v=='1' else (BEAT if s%4==0 else OFF))
        if i%4==0: d.text((x-16,g+r*CH+CH//2),('kick','snare','hat','tom')[r],font=fs,fill=(120,108,108),anchor='rm')
    t=g+4*CH+20
    for k,(l,rr) in enumerate(((a,'bar'),(b,str(23+i)))):
        d.text((x+IN,t+k*58+29),l,font=f,fill=INK,anchor='lm'); d.text((x+COL-IN,t+k*58+29),rr,font=f,fill=INK,anchor='rm')
if __name__=='__main__': im.save('town-band.png'); print(im.size)
