#!/bin/bash
# pow.sh src [рівень:локація:складність] : усі герої на чотирьох ядрах
cd "$(dirname "$0")";echo "герой       бос %/с: R L S F    F/L | зграя: R L S F   F/L";for c in bar ama sor nec pal dru asa spe alc mnk;do echo $c;done|xargs -P 4 -I{} node pow.js $1 ${2:-40:9:1} {} 2>&1|grep -E '^[a-z]{3} |Error'
