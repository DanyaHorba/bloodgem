#!/bin/bash
# швидкий перегляд: bash pv.sh ширина промені сцена:час[:експозиція] ...  -> /tmp/cin/pv.png
D=$(cd "$(dirname "$0")" && pwd);w=$1;s=$2;shift 2;L=
for a in "$@";do IFS=: read n t e <<<"$a";bash $D/r.sh $n $w $((w*9/16)) $s /tmp/cin/pv.bin 0xff ${t:-0} && python3 $D/dev.py /tmp/cin/pv.bin /tmp/cin/pv_$n$t.png ${e:-1};L="$L /tmp/cin/pv_$n$t.png";done
python3 - $L <<'P'
import sys
from PIL import Image
I=[Image.open(f).convert('RGB').resize((640,360),0) for f in sys.argv[1:]];c=2 if len(I)<5 else 3;S=Image.new('RGB',(c*640,-(-len(I)//c)*360))
for i,m in enumerate(I):S.paste(m,(i%c*640,i//c*360))
S.save('/tmp/cin/pv.png')
P
