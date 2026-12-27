#!/bin/bash
# bash go.sh NAME... : make the page, its Spanish twin, and put both on the test site
cd /home/claude/work
P=/home/claude/pointcast/public
for n in "$@"; do
 echo "== $n"
 python3 $n/make.py 2>&1 | tail -3
 node --check $P/$n/$n.js || exit 1
 python3 es/heads.py $n 2>&1 | tail -1 | cut -c1-160
 python3 es/inline.py $n 2>&1 | tail -1 | cut -c1-160
 (cd es && python3 take.py $n 2>&1 | tail -1 | cut -c1-160; rm -rf /tmp/es-chk/$n; node build.cjs /tmp/es-chk/ $n 2>&1 | tail -1; echo "without spanish:"; grep "^$n|" left.txt | head -${LEFT:-12} | cut -c1-170)
 bash es/remake.sh $n 2>&1 | tail -1
 rm -rf /tmp/wr/site/public/$n; cp -r $P/$n /tmp/wr/site/public/
done
