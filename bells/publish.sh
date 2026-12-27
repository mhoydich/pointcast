#!/bin/bash
# publish.sh BRANCH_ON_GITHUB PAGES_BRANCH
# Sends one branch of mhoydich/nouns5.4 to the Cloudflare Pages project behind www.industrynext.xyz,
# the way that repo documents it (wrangler pages deploy public --project-name industrynext-nouns), without its build step.
# PAGES_BRANCH "main" is the live site. Anything else is a preview at its own address.
# It uses the Wrangler sign-in that's already on this Mac and never opens or prints it.
set -u
src=$1; dst=$2; B=/tmp/pray-astra; D=$B/nouns-live
export npm_config_cache=$B/npm-cache WRANGLER_SEND_METRICS=false WRANGLER_LOG_PATH=$B/wrangler.log CI=1
rm -rf "$D" && git clone -q --depth 1 --branch "$src" https://github.com/mhoydich/nouns5.4 "$D" && cd "$D" || { echo "clone failed"; exit 1; }
git log --oneline -1
npm install --no-save --ignore-scripts --silent --prefix $B/wr wrangler@4.113.0 2>&1 | tail -2
W=$B/wr/node_modules/.bin/wrangler; "$W" --version 2>&1 | tail -1
"$W" pages deploy public --project-name industrynext-nouns --branch "$dst" --commit-dirty=true 2>&1 | grep -v -i "token\|account id" | tail -12
echo "publish finished"
