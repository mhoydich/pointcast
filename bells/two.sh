#!/bin/bash
# two.sh   Both second looks at once, in the foreground, read-only answers.
PICS="zz1 zz2 zz3 zz4 zz5 zz6" bash bells/go.sh zero-look2 gpt-6.3-astra ultra standard 500 &
PICS="ee1 ee2 ee3 ee4 ee5 ee6 ee7" bash bells/go.sh plays-look2 gpt-6.3-astra ultra standard 500 &
wait; echo "both finished"
