#!/bin/bash
# go.sh NAME MODEL EFFORT SPEED SECONDS   One prompt in (sport/prompts/NAME.txt), one answer out (sport/out/NAME.txt), pushed to the work branch.
# Read-only sandbox: it answers in text and runs nothing on this Mac.
n=$1; m=$2; e=$3; t=$4; s=$5; B=/tmp/pray-astra; W=$B/work; O=$B/sport; C="$HOME/.npm-global/bin/codex"; G="$HOME/.local/bin/gh"; mkdir -p $O; cd $W
T=""; [ "$t" != standard ] && T="-c service_tier=$t"
I=""; [ -n "$PICS" ] && for f in $PICS; do I="$I,$W/sport/pics/$f.jpg"; done; [ -n "$I" ] && IMAGES="--image=${I#,}"
a=$(date +%s)
perl -e 'alarm shift; exec @ARGV' $s $C exec --skip-git-repo-check --ignore-user-config -m $m -c model_reasoning_effort=$e $T -s read-only $IMAGES -C $O -o $O/$n.txt - < sport/prompts/$n.txt > $O/$n.log 2>&1
echo "$n $m $e $t: $(($(date +%s)-a)) seconds, $(wc -c < $O/$n.txt) bytes, tokens $(grep -A1 -i 'tokens used' $O/$n.log | tail -1)" | tee $O/$n.meta
[ -s $O/$n.txt ] || { tail -3 $O/$n.log | cut -c1-200; exit 1; }
for i in 1 2 3 4 5 6; do D=$(mktemp -d $B/push.XXXX); git clone -q --depth 1 --branch seven-shrines-work https://github.com/mhoydich/pointcast $D && mkdir -p $D/sport/out && cp $O/$n.txt $O/$n.meta $D/sport/out/ && cd $D && git add sport/out && git -c user.name="$m" -c user.email=codex@localhost commit -qm "$n, by $m on $e" && git -c credential.helper= -c "credential.helper=!$G auth git-credential" push -q origin HEAD:seven-shrines-work && echo "pushed $n" && exit 0; cd $B; sleep $((i*2)); done; echo "not pushed $n"
