#!/bin/bash
# run.sh хв режим акт:клас... : кілька походів одразу, підсумок одним рядком на місце
mx=$1;m=$2;shift 2;for c in "$@"; do V=1 timeout 280 node camp.js ${SRC:-../../../src} out/${TAG:-r}.${c/:/.}.json $c $m $mx >out/${TAG:-r}.${c/:/.}.txt 2>&1 & done;wait
