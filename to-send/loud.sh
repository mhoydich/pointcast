#!/bin/bash
# loud.sh FILE...: how loud, and the peak. nothing else
for f in "$@"; do ffmpeg -hide_banner -nostats -i "$f" -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | tail -12 | grep "I:\|Peak:" | tr -s ' \n' ' '; echo " $f"; done
