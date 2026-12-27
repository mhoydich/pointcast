# Builds staff.mjs: 60 whole Nouns, fixed looks, only the official parts they use. Suit = index % 4.
import json
from sheet import d,P,IM,paint
from PIL import Image,ImageDraw,ImageFont
G=lambda k,n: next((i,x) for i,x in enumerate(IM[k]) if x[0]==n)
# (head, label, body, accessory, glasses)
sun=[('shark','the shark','red','tie black on white','square yellow saturated'),('orca','the orca','teal','stripes big red','square red'),('cloud','the cloud','blue sky','rain','square blue'),('frog','the frog','hotbrown','bling gold ingot','square red'),('raven','the raven','purple','moon block','square pink purple multi'),('panda','the panda','green','leaf','square frog green'),('crt bsod','the old computer','bege crt','tie red','square black'),('mailbox','the mailbox','red','pocket pencil','square blue med saturated'),('piano','the piano','magenta','tie black on white','square red'),('stapler','the stapler','computerblue','small bling','square black'),('igloo','the igloo','cold','snowflake','square orange'),('robot','the robot','rust','bling arrow','square teal'),('whale alive','the whale','teal','wave','square red'),('cat','the cat','redpinkish','heart','square frog green'),('snowman','the snowman','red','scarf clown','square black')]
coral=[('bubble speech','the speech bubble','green','robot','square orange'),('ducky','the rubber duck','computerblue','bird side','square blue'),('earth','the earth','grayscale 9','eth','square black'),('lightning bolt','the lightning bolt','darkbrown','flash','square blue'),('macaroni','the macaroni','teal','fries','square black'),('calculator','the calculator','bege bsod','tie black on white','square teal'),('moon','the moon','computerblue','matrix white','square blue med saturated'),('mug','the mug','darkbrown','dinosaur','square green blue multi'),('toaster','the toaster','blue sky','stripes blue med','square black'),('wizardhat','the wizard','purple','bling sparkles','square yellow saturated'),('pineapple','the pineapple','teal','bling rings','square magenta'),('boombox','the boombox','magenta','tee yo','square yellow orange multi'),('banana','the banana','green','belly chameleon','square blue'),('fir','the pine tree','darkbrown','carrot','square red'),('dictionary','the dictionary','computerblue','think','square red')]
mint=[('fox','the fox','rust','leaf','square black'),('flamingo','the flamingo','computerblue','sunset','square black'),('cherry','the cherries','yellow','clover','square frog green'),('doughnut','the donut','hotbrown','tie purple on white','square blue med saturated'),('crab','the crab','computerblue','bling anchor','square blue'),('heart','the heart','darkpink','bling love','square pink purple multi'),('mushroom','the mushroom','grayscale 9','cow','square black'),('gnome','the gnome','blue sky','clover','square blue'),('cake','the cake','redpinkish','checkers magenta 80','square magenta'),('couch','the couch','computerblue','woolweave dirt','square teal'),('taxi','the taxi','grayscale 1','taxi checkers','square black'),('owl','the owl','darkbrown','bling mask','square orange'),('squid','the squid','purple','wave','square blue'),('vending machine','the vending machine','yellow','fries','square blue'),('pizza','the pizza','red','bling cheese','square frog green')]
blue=[('taco classic','the taco','green','fries','square red'),('capybara','the capybara','hotbrown','oldshirt','square orange'),('pencil tip','the pencil','red','pocket pencil','square black'),('hardhat','the hard hat','orange','safety vest','square black'),('cookie','the cookie','red','tie red','square red'),('box','the cardboard box','peachy a','id','square red'),('tiger','the tiger','gold','stripes big red','square black'),('otter','the otter','rust','shrimp','square yellow saturated'),('star sparkles','the star','magenta','bling sparkles','square red'),('noodles','the noodles','darkbrown','chicken','square black'),('fax machine','the fax machine','bege bsod','tie red','square red'),('calendar','the calendar','grayscale 7','txt cc','square honey'),('house','the house','green','stripes brown','square pink purple multi'),('tuba','the tuba','purple','bling rings','square magenta'),('moose','the moose','red','sweater','square red')]
assert all(len(x)==15 for x in (sun,coral,mint,blue))
order=[x for t in zip(sun,coral,mint,blue) for x in t]
used={}; pal=['']; parts=[]; pidx={}
def slim(h):
    out=h[2:4]+h[4:6]+h[6:8]+h[8:10]; body=h[10:]; r=''
    for i in range(0,len(body),4):
        c=int(body[i+2:i+4],16); 
        if c and c not in used: used[c]=len(pal); pal.append(P[c])
        r+=body[i:i+2]+format(used[c] if c else 0,'02x')
    return '00'+out+r
staff=[]
for head,label,body,acc,gl in order:
    ids=[]
    for k,n in (('bodies',body),('accessories',acc),('heads',head),('glasses',gl)):
        key=(k,n)
        if key not in pidx: pidx[key]=len(parts); parts.append(slim(G(k,n)[1][1]))
        ids.append(pidx[key])
    staff.append((label,ids))
assert len(pal)<256
src="/** Sixty whole Nouns for the day machine: official CC0 Nouns art, only the parts these staff use.\n * Order matters: index % 4 is the color each one stands on, and every link ever shared counts from it. Never reorder. */\n"
src+="export const PALETTE = "+json.dumps(pal,separators=(',',':'))+";\n/** run-length parts, official format: 00, top, right, bottom, left, then length and color pairs */\nexport const PARTS = "+json.dumps(parts,separators=(',',':'))+";\n/** [name, [body, accessory, head, glasses]] */\nexport const STAFF = "+json.dumps(staff,separators=(',',':'))+";\n"
open('lib/staff.js','w').write(src); print(len(src),'bytes',len(parts),'parts',len(pal),'colors')
S=5; C=12; f=ImageFont.truetype('jost-500.ttf',17); W=32*S+8; H=32*S+26
im=Image.new('RGB',(C*W,5*H)); dr=ImageDraw.Draw(im); col=['#ffb81f','#ff5f3f','#79d3bd','#8fb4ff']
for i,(head,label,body,acc,gl) in enumerate(order):
    x,y=(i%C)*W,(i//C)*H; dr.rectangle([x,y,x+W-3,y+H-3],fill=col[i%4])
    for k,n in (('bodies',body),('accessories',acc),('heads',head),('glasses',gl)): paint(im,G(k,n)[1][1],x+4,y+2,S)
    dr.text((x+5,y+32*S+2),label[4:],font=f,fill='#13204d')
im.save('cast.png'); print(im.size)
