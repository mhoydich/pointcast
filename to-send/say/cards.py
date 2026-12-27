from PIL import Image
import sys
P='/home/claude/pointcast/public/'
f=[P+x+'card.jpg' for x in sys.argv[1].split(',')]
S=Image.new('RGB',(4*456,-(-len(f)//4)*243),'white')
for k,x in enumerate(f): S.paste(Image.open(x).resize((450,236),Image.LANCZOS),(k%4*456,k//4*243))
S.save('/home/claude/work/say/cards.jpg',quality=88)
