import json,os
G='/home/claude/gc2/boss/';F=json.load(open('/tmp/f4.json'))
def sh(k):
    p=f'/tmp/s4_{k}.js'
    if os.path.exists(p):return open(p).read()
    print('ще нема',k);return open('/tmp/s4_orb4.js').read().replace("'orb4'","'%s'"%k)
m,src=json.load(open('/tmp/p4.json'));sc,w=json.load(open('/tmp/sc4.json'))
o="a4Props(%s,'%s');\n"%(json.dumps(m,separators=(',',':')),src)+"a4Scn(%s,%s);\n"%(json.dumps(sc),json.dumps(w))
for k in('km0','km1','km2'):o+=sh(k).replace("');\n","','%s');\n"%F[k])
open(G+'a4.js','w').write(o)
open(G+'a4m.js','w').write(''.join(sh(k) for k in('beetle','jackal','clay','worm','vult','eyef','orb4'))+'a4Mobs();\n')
for k in('scarab','blind','keeper'):open(G+k+'.js','w').write(sh(k).replace("');\n","','%s');\n"%F[k]))
