#!/bin/bash
# send.sh NAME ... : put a page's five files, as one text each, where a chat's browser can read them (branch tmp/weightless-upload, folder reading/)
# or: send.sh -f PATH=FILE ... for any file
cd /home/claude/pointcast || exit 1; B=tmp/weightless-upload; git fetch -q origin $B; export GIT_INDEX_FILE=/tmp/send.idx; rm -f $GIT_INDEX_FILE; git read-tree FETCH_HEAD; P=$(git rev-parse FETCH_HEAD)
if [ "$1" = -f ]; then shift; for a in "$@"; do h=$(git hash-object -w "${a#*=}"); git update-index --add --cacheinfo 100644,$h,"${a%%=*}"; done
else for n in "$@"; do W=/home/claude/work/$n; python3 - "$W" "$n" > /tmp/send.txt <<'PY'
import sys
W,n=sys.argv[1:]; R=lambda f:open(W+'/'+f,encoding='utf-8').read().rstrip('\n')
sys.stdout.write('\n@@@@FILE@@@@\n'.join(R(f) for f in ('body.html',n+'.css',n+'.js','es.txt','small.txt')))
PY
h=$(git hash-object -w /tmp/send.txt); git update-index --add --cacheinfo 100644,$h,reading/$n.txt; echo "$n $(python3 -c "print(len(open('/tmp/send.txt',encoding='utf-8').read().encode('utf-16-le'))//2)") letters"; done; fi
t=$(git write-tree); c=$(git commit-tree $t -p $P -m "Pages on their way to a reader

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01X6PVCP47P5iSUKFwX17Hm1"); timeout 280 git push -q origin $c:refs/heads/$B && echo "https://raw.githubusercontent.com/mhoydich/pointcast/$c/"
