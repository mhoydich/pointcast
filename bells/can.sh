#!/bin/bash
# can.sh   Read only: could Wrangler have saved a refreshed sign-in from inside this sandbox? Looks at permissions, not contents.
for f in "$HOME/.wrangler/config/default.toml" "$HOME/.wrangler/config"; do [ -w "$f" ] && echo "can write: $f" || echo "can't write: $f"; done
stat -f "%N %Sm" "$HOME/.wrangler/config/default.toml"
cd /tmp/pray-astra/wr && CI=1 WRANGLER_SEND_METRICS=false WRANGLER_LOG=debug WRANGLER_LOG_PATH=/tmp/pray-astra/w2.log ./node_modules/.bin/wrangler whoami 2>&1 | sed -E 's/[A-Za-z0-9_\-]{20,}/[hidden]/g; s/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+/[email]/g' | grep -v "^$\|\.env\|Metrics\|Writing logs" | cut -c1-260 | tail -14
stat -f "%N %Sm" "$HOME/.wrangler/config/default.toml"
echo "can finished"
