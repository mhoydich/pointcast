cd /home/claude/work && LEFT=30 bash go.sh firstlight 2>&1 | tail -1
cd newdoor && python3 next17.py firstlight; python3 build.py 2>&1 | tail -1 && cp /home/claude/pointcast/public/hi/index.html /tmp/door1.html && cd .. && python3 door2/build.py live 2>&1 | tail -1
cd newdoor && python3 listed17.py firstlight 2>&1 | tail -4
cd .. && python3 ourstreet/make.py 2>&1 | tail -1; python3 es/street.py "firstlight=primera luz" | tail -1 | tail -c 60; bash es/remake.sh ourstreet | tail -1
cd /home/claude/pointcast && git checkout -q -- public/hi/s/string.jpg public/hi/sheet/2a.webp; git status --short
rm -rf /tmp/wr/site/public/hi && cp -r public/hi /tmp/wr/site/public/hi; rm -rf /tmp/wr/site/public/ourstreet && cp -r public/ourstreet /tmp/wr/site/public/; rm -rf /tmp/wr/site/public/es/ourstreet && cp -r public/es/ourstreet /tmp/wr/site/public/es/; bash /tmp/puts.sh
