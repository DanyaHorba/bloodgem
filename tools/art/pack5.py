import json,os
G='/home/claude/gc2/boss/';F=json.load(open('/tmp/f5.json'))
def sh(k,n=None):
    n=n or k;p=f'/tmp/s5_{k}.js'
    if os.path.exists(p):return open(p).read().replace("bossSet('%s'"%k,"bossSet('%s'"%n)
    print('ще нема',k);return open('/tmp/s5_mirr.js').read().replace("'mirr'","'%s'"%n)
m,src=json.load(open('/tmp/p5.json'));fc=lambda k:"','%s');\n"%F[k]
open(G+'a5.js','w').write("a5Props(%s,'%s');\n"%(json.dumps(m,separators=(',',':')),src)+sh('seraf').replace("');\n",fc('seraf')))
open(G+'a5m.js','w').write(''.join(sh(k) for k in('knight','hound','star','mourn','mirr','bellk','anb','ang')))
for a,b in(('warden','klu'),('mirk','mirk'),('lord','lord')):open(G+b+'.js','w').write(sh(a,b).replace("');\n",fc(b)))
