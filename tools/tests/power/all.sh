#!/bin/bash
# all.sh src мітка : найсильніші збірки всіх героїв на трьох етапах
cd "$(dirname "$0")";mkdir -p /tmp/p;for c in ${CL:-bar ama sor nec pal dru asa spe alc mnk}; do for s in ${ST:-9:2 20:6 34:12}; do echo $c $s; done; done | OUT=/tmp/p/$2 xargs -P 4 -L1 sh -c "timeout 900 node best.js $1 \$0 \$1 ${SEC:-6}" 2>/dev/null | grep -E '^[a-z]{3} [0-9]' | sort > /tmp/p/$2.txt
python3 - $2 <<'P'
import sys
seen={}
for l in open('/tmp/p/'+sys.argv[1]+'.txt'):
    p=l.split();seen.setdefault((int(p[1]),p[0]),[]).append((float(p[2]),l.strip()))
for k in sorted(seen):
    for v,l in sorted(seen[k],reverse=True)[:3]: print(l)
P
