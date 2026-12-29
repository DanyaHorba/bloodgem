# Складає аркуші /tmp/foe_*.js у файли гри: python3 foe_pack.py [ключі]
import os,re,sys
B=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../boss/')
F=dict(a1m=['zomb','drown','hrt','garg'],a2=['igol','iwolf','bear'],a3m=['spitter','shroom','knot'],a4m=['beetle','jackal','clay','worm','vult','eyef','orb4'],a5m=['mourn','hound','bellk','mirr','anb'],scarab=['scarab'],keeper=['keeper'],blind=['blind'])
only=sys.argv[1:]
import json;FA=json.load(open('/tmp/foe_face.json')) if os.path.exists('/tmp/foe_face.json') else {}# нові портрети (foe.py face)
for f,ks in F.items():
    p=B+f+'.js';o=open(p).read() if os.path.exists(p) else '';n0=len(o)
    for k in ks:
        q=f'/tmp/foe_{k}.js'
        if only and k not in only:continue
        if not os.path.exists(q):print('нема',k);continue
        new=open(q).read().rstrip('\n');L=o.split('\n');i=next((i for i,l in enumerate(L) if l.startswith(f"bossSet('{k}',")),None)
        if i is None:o+=new+'\n';continue
        m=re.search(r"',('data:[^']*'\);)$",L[i]);L[i]=new[:-2]+",'"+FA[k]+"');" if k in FA else new[:-2]+','+m.group(1) if m else new;o='\n'.join(L)# портрет, якщо був, лишається
    open(p,'w').write(o);print(f,n0//1024,'->',len(o)//1024,'КБ')
