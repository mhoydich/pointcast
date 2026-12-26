import fs from 'node:fs'; import {DECK,SETS} from '/home/claude/pointcast/functions/_lib/for-film/deck.mjs'; import {COLORS,PARTS,CAST} from '/home/claude/pointcast/functions/_lib/for-film/cast.mjs';
fs.writeFileSync('/home/claude/work/deck/deck.json',JSON.stringify({DECK,COLORS,PARTS,CAST,SETS}));
