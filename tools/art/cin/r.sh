#!/bin/bash
# bash r.sh сцена ширина висота промені вихід [групи] [час] [туман]
D=$(cd "$(dirname "$0")" && pwd);O=/tmp/cin;mkdir -p $O;s=$1;shift
[ -x $O/$s ] && [ -z "$(find $D/$s.c $(grep -oh '"[a-z0-9]*\.[hc]"' $D/$s.c | tr -d '"' | sed "s|^|$D/|") -newer $O/$s)" ] || gcc -O3 -march=native -ffast-math -fopenmp -w -o $O/$s $D/$s.c -lm || exit 1
$O/$s "$@"
