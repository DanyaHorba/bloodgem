#!/bin/bash
# Готує хмарну сесію: перевірки й малювання чекають файли в /home/claude та /tmp
set -e
R=$(cd "$(dirname "$0")/.." && pwd); mkdir -p /home/claude
ln -sfn "$R/boss" "$R/src/boss"
l(){ [ "$1" = "$2" ] || { [ -e "$2" ] && [ ! -L "$2" ] && { echo "$2 уже є, не чіпаю"; return; }; ln -sfn "$1" "$2"; }; }
l "$R" /home/claude/bloodgem; l "$R/src" /home/claude/gc2; l "$R/tools/tests" /home/claude/t; l "$R/tools/art" /home/claude/boss
cp "$R"/tools/tests/*.py "$R"/tools/tests/*.sh /tmp/
echo "Готово. Потрібні playwright і Chrome у /usr/bin/google-chrome"
