#!/bin/sh
# Run in the trial folder on stdout from the two successful forge test -vv commands.
# Prefix is either run or native. The rows alone go to the independent reader.
set -eu
case "$1" in
   run|native) ;;
   *) exit 2 ;;
esac
awk '/^\[PASS\]/{go=$2~/^test_(note|native)_export\(\)/} go && /^  [DLR] /{sub(/^  /,"");print}' "$2" > "$1.rows"
awk '/^\[PASS\]/{go=$2~/^test_(note|native)_export\(\)/} go && /^  [IT] /{sub(/^  /,"");print}' "$2" > "$1.keys"
test -s "$1.rows" && test -s "$1.keys"
