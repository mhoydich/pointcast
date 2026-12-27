#!/bin/bash
# why.sh   Read only: the shape of Wrangler's own log for my last call, with anything long hidden. No sign-in file is opened.
L=/tmp/pray-astra/wrangler.log; ls -la $L* 2>/dev/null | head -3; F=$L; [ -d "$L" ] && F=$(ls -t $L/*.log | head -1)
sed -E 's/[A-Za-z0-9_\-]{20,}/[hidden]/g' "$F" | grep -v "^$" | tail -40 | cut -c1-240
curl -s -o /dev/null -m 15 -w 'dash.cloudflare.com %{http_code}\n' https://dash.cloudflare.com/oauth2/token
curl -s -o /dev/null -m 15 -w 'api.cloudflare.com %{http_code}\n' https://api.cloudflare.com/client/v4/user/tokens/verify
echo "why finished"
