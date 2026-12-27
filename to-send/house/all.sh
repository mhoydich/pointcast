#!/bin/bash
# play every page through once: bash all.sh OUT ENGINE W H name name ...
out=$1; eng=$2; w=$3; h=$4; shift 4; : > $out
printf '%s\n' "$@" | xargs -P 2 -I{} bash -c "t=\$(date +%s); r=\$(timeout 170 python3 /home/claude/work/{}/try.py $eng $w $h 2>&1); c=\$?; echo \"{} exit \$c \$((\$(date +%s)-t))s | \$(echo \"\$r\" | grep -E '^errors|Error|Timeout|assert' | tail -2 | cut -c1-300 | tr '\n' ' ')\" >> $out"
echo DONE >> $out
