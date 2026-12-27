#!/bin/bash
# pages-list.sh   Read only: what's been published to www.industrynext.xyz lately, so there's something to go back to.
B=/tmp/pray-astra; export npm_config_cache=$B/npm-cache WRANGLER_SEND_METRICS=false WRANGLER_LOG_PATH=$B/wrangler.log CI=1
mkdir -p $B/wr && cd $B/wr && npm install --no-save --ignore-scripts --silent --prefix $B/wr wrangler@4.113.0 2>&1 | tail -2
W=$B/wr/node_modules/.bin/wrangler; "$W" --version 2>&1 | tail -1
"$W" pages deployment list --project-name industrynext-nouns --json 2>&1 | python3 -c '
import json,sys
t=sys.stdin.read()
try:
    d=json.loads(t[t.index("["):])
    for x in d[:6]: print({k:v for k,v in x.items() if k not in ("Build",)})
except Exception as e:
    import re
    print("could not read:", re.sub(r"[A-Za-z0-9_\-]{20,}","[hidden]",t)[-900:])'
for d in "$HOME/.wrangler/config" "$HOME/Library/Preferences/.wrangler/config" "$HOME/.config/.wrangler/config"; do [ -d "$d" ] && for f in "$d"/*; do stat -f "%N %Sm" "$f"; done; done
echo "list finished"
