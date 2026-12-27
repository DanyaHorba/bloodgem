#!/bin/bash
# bash r.sh сцена ширина висота промені вихід [групи] [час] [туман]
D=$(cd "$(dirname "$0")" && pwd);O=/tmp/cin;mkdir -p $O;s=$1;shift
if grep -q lordfig.h $D/$s.c && [ $D/../lord/lord.c -nt $O/lord_.h ];then sed -n '/^typedef struct{V o,x,y,z;}F;/,/^int main/p' $D/../lord/lord.c | sed '$d' > $O/lord_.h;fi
[ -x $O/$s ] && [ -z "$(find $D/$s.c $(grep -oh '"[a-z0-9]*\.[hc]"' $D/$s.c | tr -d '"' | sed "s|^|$D/|") $(grep -q lordfig.h $D/$s.c && echo $O/lord_.h) -newer $O/$s)" ] || gcc -O3 -march=native -ffast-math -fopenmp -w -o $O/$s $D/$s.c -lm || exit 1
$O/$s "$@"
