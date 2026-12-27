import sys; sys.path.insert(0,'/home/claude/work/house'); from house import std
std('string','A loose end of red wool. Pull it, and the tangle by the chair comes undone a loop at a time and writes what somebody wrote, in their own hand, or draws what they drew. It catches once, and once there’s a paw on it. She’s asleep, she says. It’s all one piece of yarn, end to end, and at the end you can wind it back or send one of your own',
 by='GPT-6.3', day='December 27, 2026', mine=[("(()=>{\n'use strict';","(()=>{\n/*as is*/'use strict';")])
from twocards import twocards
twocards('string',('A ginger cat asleep on a green chair in the sun, and a piece of red wool on the wooden floor beside it.','Una gata anaranjada duerme al sol en una silla verde. A su lado, en el piso de madera, hay un pedazo de lana roja.'),('A ginger cat on a green chair opens one eye. On the floor in front of it there’s a tangle of red wool, its loose end toward you, and the words “pull this.”','Una gata anaranjada abre un ojo en una silla verde. En el piso hay un enredo de lana roja con la punta hacia ti y la palabra «jala»'))
# on the front door the words are beside the picture, so the small one has only the cat and the wool
from twocards import jpg,P,W; from PIL import Image
print('door',jpg(Image.open(W+'string/card-plain.png').convert('RGB'),P+'hi/pic/string.jpg',(800,420),82000,80))
