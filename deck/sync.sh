S=/tmp/wr/site; R=/home/claude/pointcast
mkdir -p $S/functions/_lib/for-film $S/functions/_lib/office-day $S/functions/for $S/functions/og/for $S/functions/og/cards $S/functions/cards $S/public/weightless/cards
cp $R/functions/_lib/for-film/* $S/functions/_lib/for-film/; cp $R/functions/_lib/desks.mjs $R/functions/_lib/og-render* $S/functions/_lib/ 2>/dev/null; cp $R/functions/_lib/office-day/* $S/functions/_lib/office-day/
cp "$R/functions/for/[[path]].ts" $S/functions/for/; cp "$R/functions/og/for/[file].ts" $S/functions/og/for/; cp $R/functions/cards/* $S/functions/cards/ 2>/dev/null; cp $R/functions/og/cards/* $S/functions/og/cards/ 2>/dev/null
cp -r $R/public/weightless/* $S/public/weightless/; cp $R/public/favicon.svg $S/public/ 2>/dev/null; echo synced
