# python3 apply.py src/skills.js < вивід fit.js : ставить нові числа m
import re,sys
p=sys.argv[1];s=open(p).read()
for l in sys.stdin:
    q=re.match(r'(\w{3})(\d)(\d) (.+?)\s{1,}(\w+)\s+міра .*? => ([\d.]+)',l)
    if not q: continue
    c,_,_,nm,k,m=q.groups();a=s.index('\n '+c+':{');q2=re.compile(r'\n (?:bar|ama|sor|nec|pal|dru|asa|spe):\{').search(s,a+3);b=q2.start() if q2 else -1
    b=len(s) if b<0 else b
    i=s.index("['"+nm+"','"+k+"',{",a);assert i<b,(c,nm)
    j=re.compile(r'(?<=[{,])m:[\d.]+').search(s,i);v=float(m);s=s[:j.start()]+'m:'+re.sub(r'^0\.','.','%g'%round(v,2))+s[j.end():]
open(p,'w').write(s)
