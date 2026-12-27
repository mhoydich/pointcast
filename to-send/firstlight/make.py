import sys; sys.path.insert(0,'/home/claude/work/house'); from house import std
std('firstlight','The first morning of the year on our street, or any morning. Whoever gets it brings the sun up with a thumb: it reaches the chimneys, a bakery, somebody on a bicycle, and last of all a window with their name on the misted glass. They wipe a circle, a mug goes up, and what was written is there in the steam. It never asks where the phone is; if it’s still dark by the phone’s own clock, it says so in a small line',
 mine=[('*f(u,(r=r*16807','*2.4*f(u,(r=r*16807'),('<button id="send">send it</button>','<small id="who">anyone with the link can read it.</small>\n<button id="send">send it</button>'),
 ('#say{margin','#who{display:block;margin:6px 0 8px;font-size:14px}\ndialog select{-webkit-appearance:none;appearance:none;background:#17263e url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 12 8\'%3E%3Cpath d=\'m1 1 5 5 5-5\' fill=\'none\' stroke=\'%23fbe8c6\' stroke-width=\'1.6\'/%3E%3C/svg%3E") no-repeat right 14px center/12px}\n@media(orientation:portrait){canvas{--w:min(100vw - 10px,max(220px,80dvh - 150px),510px);width:var(--w);margin-top:max(4px,(100dvh - 210px - var(--w)*1.25)/2.6)}body:has(#other) canvas{margin-top:max(20px,(100dvh - 210px - var(--w)*1.25)/2.6)}}\n#say{margin')])
# the page needs to know how dark it is out there
import re
P='/home/claude/pointcast/public/firstlight/'
for f in ('index.html','you/index.html'):
    s=open(P+f,encoding='utf-8').read()
    if '/hi/sky.js' not in s: s=s.replace('<script src="/hi/gift.js"></script>\n','<script src="/hi/gift.js"></script>\n<script src="/hi/sky.js"></script>\n'); open(P+f,'w',encoding='utf-8').write(s)
from twocards import twocards
twocards('firstlight',('A street before sunrise, with frost on the roofs, a crow on one of them, and a bakery that isn’t open yet.','Una calle antes de que salga el sol, con escarcha en los techos, un cuervo en uno de ellos y una panadería que todavía no abre.'),('The sun coming up over a bakery at a minute past six. There’s frost on the roofs, and a crow looking at it.','El sol sale detrás de una panadería a las seis y un minuto. Hay escarcha en los techos, y un cuervo lo mira.'))
