#!/bin/bash
# play each page and make its video: bash films.sh OUT name name ... (Chrome, 390x844)
out=$1; shift; : > $out
printf '%s\n' "$@" | xargs -P 2 -I{} bash -c "t=\$(date +%s); r=\$(timeout 400 python3 /home/claude/work/{}/try.py chrome 390 844 film 2>&1); c=\$?; echo \"{} exit \$c \$((\$(date +%s)-t))s | \$(echo \"\$r\" | grep -E '^errors|Error|Timeout|assert|film:|codec|loud' | cut -c1-260 | tr '\n' ' ')\" >> $out"
echo DONE >> $out
