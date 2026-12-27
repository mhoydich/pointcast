#!/bin/bash
# q.sh: a test with its output kept short. bash q.sh NAME ENG W H [film] [from line]
cd /home/claude/work && timeout 172 python3 $1/try.py $2 $3 $4 $5 2>&1 | grep -v "iVBOR\|intercepts pointer\|retrying tap\|waiting [0-9]*ms\|scrolling into\|done scrolling\|element is visible\|waiting for element\|playwright/_impl\|sync_api/\|\~\~\~\|\^\^\^" | tail -n +${6:-1} | cut -c1-${7:-520}
