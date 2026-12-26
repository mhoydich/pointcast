#!/bin/bash
# bash run.sh ROUND room room ...   Astra builds (round 1) or revises (round 2 and on) rooms side by side; each is pushed as it finishes.
R=$1; shift; B=/tmp/pray-astra; C="$HOME/.npm-global/bin/codex"; G="$HOME/.local/bin/gh"; MODEL=${MODEL:-gpt-6.3-astra}; EFFORT=${EFFORT:-high}; BR=seven-shrines-work
cd $B/work && git fetch -q origin $BR && git reset -q --hard origin/$BR || exit 1
one(){
  n=$1; j=$B/jobs/$n; mkdir -p $j; rsync -a $B/work/seven/ $j/seven/; cd $j/seven || return
  F="--skip-git-repo-check --ignore-user-config -s danger-full-access -m $MODEL -c model_reasoning_effort=$EFFORT"
  if [ "$R" = 1 ]; then
    P="Read BRIEF.md, then $n/BRIEF.md, seven.js, $n/words.js and tools/try.mjs, in that order. Then build the room '$n': write $n/scene.js. Take your time and make it extraordinary. You can't see it, so be exact: work out the camera, the light and the numbers before you write them, and check your matrices and your units on paper. When you think you are done, read every shader once more as a GLSL ES 3.00 compiler, then once more as a photographer. Run: node tools/try.mjs $n 200  until it is clean. Write $n/NOTES.md. Work only inside this folder, use no web and no network, and change nothing outside $n/."
    perl -e 'alarm 5400; exec @ARGV' $C exec $F -o $j/last-$R.txt "$P" > $j/log-$R.txt 2>&1
  else
    I=""; for f in $n/notes/r$R-*.jpg; do [ -f "$f" ] && I="$I -i $PWD/$f"; done
    P="Claude looked at your room '$n' on a real screen. Its notes are in $n/notes/r$R.md and the pictures are attached, in the order the notes name them. Read the notes, look hard at every picture, then read the current $n/scene.js again (Claude may have changed small things; keep those). Fix what the notes say at the root, not on the surface, and fix anything else you can now see is wrong. Then run node tools/try.mjs $n 200 until it is clean and update $n/NOTES.md. Work only inside this folder, no web, no network, change nothing outside $n/."
    S=$(grep -h -m1 -i -o -E 'session id: *[0-9a-f-]{36}' $j/log-1.txt 2>/dev/null | grep -o -E '[0-9a-f-]{36}')
    if [ -n "$S" ]; then perl -e 'alarm 5400; exec @ARGV' $C exec resume $S --skip-git-repo-check --ignore-user-config --dangerously-bypass-approvals-and-sandbox -m $MODEL -c model_reasoning_effort=$EFFORT -o $j/last-$R.txt $I "$P" > $j/log-$R.txt 2>&1; fi
    if [ ! -s $j/last-$R.txt ]; then perl -e 'alarm 5400; exec @ARGV' $C exec $F -o $j/last-$R.txt $I "$P Start with BRIEF.md and $n/BRIEF.md." > $j/log-$R-fresh.txt 2>&1; fi
  fi
  while ! mkdir $B/lock 2>/dev/null; do sleep 1; done
  cd $B/work && git fetch -q origin $BR && git reset -q --hard origin/$BR && rsync -a --exclude notes $j/seven/$n/ seven/$n/ && git add -A seven/$n && git -c user.name=Astra -c user.email=astra@localhost commit -qm "$n: round $R, by Astra"
  git -c credential.helper= -c "credential.helper=!$G auth git-credential" push -q origin HEAD:$BR; echo "$n round $R pushed: $? $(date +%H:%M)"; rmdir $B/lock
}
for n in "$@"; do one $n & sleep 2; done; wait; echo "all done $(date +%H:%M)"
