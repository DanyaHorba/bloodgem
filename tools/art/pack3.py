import json,re
G='/home/claude/gc2/boss/';F=json.load(open('/tmp/f3.json'))
def sh(k):return open(f'/tmp/s3_{k}.js').read()
m,src=json.load(open('/tmp/p3.json'));sc,her=json.load(open('/tmp/sc3.json'))
o="a3Props(%s,'%s');\n"%(json.dumps(m,separators=(',',':')),src)+"a3Her(%s);\n"%json.dumps(her)+"a3Scn(%s);\n"%json.dumps(sc)
for k in('dn0','dn1','dn2'):o+=sh(k).replace("');\n","','%s');\n"%F[k])
open(G+'a3.js','w').write(o)
open(G+'a3m.js','w').write(''.join(sh(k) for k in('stump','trap','hornet','spitter','boar3','shroom','warden','knot','bud'))+'a3Mobs();\n')
for k in('toad','blekota','poloz'):open(G+k+'.js','w').write(sh(k).replace("');\n","','%s');\n"%F[k]))
