rm -rf /home/claude/bal4; cp -r /home/claude/gc2 /home/claude/bal4; cd /home/claude/t; python3 dbg1.py
timeout 595 python3 bot4d.py "$@" 2>&1 | cut -c1-900 | uniq
