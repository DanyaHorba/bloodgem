#!/bin/bash
# all.sh src tag mode act classes... ; REP
s=$1;t=$2;m=$3;a=$4;shift 4;for r in $(seq ${REP:-1}); do for c in "$@"; do echo "$a:$c $r"; done; done | xargs -P 4 -L1 sh -c "timeout 900 node camp.js $s out/$t.\$0.\$1 \$0 $m >/dev/null 2>&1"
