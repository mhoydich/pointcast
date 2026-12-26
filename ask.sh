#!/bin/bash
# ask.sh ROOM STEP [SESSION-STEP]   One question to Astra, one file back. Read-only: it answers in text and runs nothing. Three or four minutes.
n=$1; k=$2; from=$3; B=/tmp/pray-astra; O=$B/out; C="$HOME/.npm-global/bin/codex"; G="$HOME/.local/bin/gh"; mkdir -p $O; cd $B/work
F="--skip-git-repo-check --ignore-user-config -m gpt-6.3-astra -c model_reasoning_effort=${EFFORT:-medium} -c service_tier=fast"
I=""; for f in prompts/pics/$n-$k*.jpg; do [ -f "$f" ] && I="$I -i $PWD/$f"; done
if [ -n "$from" ]; then ID=$(grep -m1 -o -E 'session id: [0-9a-f-]{36}' $O/$n-$from.log | cut -c13-); $C exec resume $ID $F -c sandbox_mode=read-only $I -o $O/$n-$k.txt - < prompts/$n-$k.txt > $O/$n-$k.log 2>&1
else cat prompts/_head.txt prompts/$n-$k.txt | $C exec $F -s read-only $I -o $O/$n-$k.txt - > $O/$n-$k.log 2>&1; fi
echo "$n-$k: $(wc -c < $O/$n-$k.txt) bytes, $(date +%H:%M:%S), $(tail -c 160 $O/$n-$k.log | tr '\n' ' ')"
[ -s $O/$n-$k.txt ] || exit 1
for i in 1 2 3 4 5 6; do D=$(mktemp -d $B/push.XXXX); git clone -q --depth 1 --branch seven-shrines-work https://github.com/mhoydich/pointcast $D && mkdir -p $D/out && cp $O/$n-$k.txt $D/out/ && cd $D && git add out && git -c user.name=Astra -c user.email=astra@localhost commit -qm "$n $k, by Astra" && git -c credential.helper= -c "credential.helper=!$G auth git-credential" push -q origin HEAD:seven-shrines-work && echo "pushed $n-$k" && exit 0; cd $B; sleep $((i*2)); done; echo "not pushed $n-$k"
