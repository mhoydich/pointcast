#!/bin/bash
# words and script into the repository, the pages made by it, and a copy on the test site
cd /home/claude/work/es && python3 pack.py && cp shared/*.js /home/claude/pointcast/public/es/ && cd /home/claude/pointcast && sed "s#from 'acorn'#from '/home/claude/work/es/node_modules/acorn/dist/acorn.mjs'#" scripts/es-presents/build.mjs > scripts/es-presents/build.tmp.mjs && node scripts/es-presents/build.tmp.mjs "$@"; rm -f scripts/es-presents/build.tmp.mjs; mkdir -p /tmp/wr/site/public/es && cp -r public/es/* /tmp/wr/site/public/es/
