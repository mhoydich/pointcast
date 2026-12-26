import sys; sys.path.insert(0,'/home/claude/work/house'); from house import build3
build3('folded','a drawing in three folds','One creature drawn by three people who can’t see each other’s part, on a sheet folded in three',
 'A tall sheet of paper with a creature drawn by three people: a bird in a top hat in blue ink, a concertina for a middle in red, and dancing shoes in green.',
 {'':('you draw the head','fold it and send it. somebody does the middle, somebody does the legs, and then it’s unfolded.'),'you/':('it’s your turn to draw','you can only see the edge of what they drew. add your part, fold it, pass it on.')})
