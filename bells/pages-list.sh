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
except Exception as e: print("could not read:", "\n".join(l for l in t.splitlines() if "token" not in l.lower() and "account" not in l.lower())[-600:])'
echo "list finished"
