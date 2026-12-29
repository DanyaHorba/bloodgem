# python3 sum.py ../threat/out:мітка : скільки речей кожного рівня падає за акт і яка сила героя перед босами
import json,sys,glob
from collections import defaultdict
R='01234'
def run(d,tag):
    fs=glob.glob(f'{d}/{tag}.*');A=[defaultdict(float) for _ in range(5)];S=[defaultdict(lambda:defaultdict(float)) for _ in range(5)];n=0;G=[defaultdict(float) for _ in range(5)];ends=[]
    PW=defaultdict(list);dt=defaultdict(list);tf=defaultdict(list);mn=defaultdict(list);un=[]
    for f in fs:
        j=json.load(open(f))
        if 'L' not in j: print('BAD',f,j['end'][:200]);continue
        D=j['DBL'];n+=1;ends.append(j['end'][:30])
        if D.get('err'):print(D['err'])
        for a in range(5):
            for s,c in D['it'].get(str(a),{}).items():
                for r,v in c.items():A[a][r]+=v;S[a][s][r]+=v
            for r,v in D['g'].get(str(a),{}).items():G[a][r]+=v
        for k,p in D['pw'].items():
            if k.endswith('/2'):PW[int(k.split('/')[0])].append((sum(p['q'].values()),p['dmg'],p['life'],p['arm'],p['lv'],p['q'].get('wp',0),p['rr']))
        for k,c in j['L'].items():
            q,t=k.split('/');a=min(4,int(q)//3);dt[a].append(c['d']);
            if t in'02':tf[(int(q),t)].append(c['tf']);mn[(int(q),t)].append(c['min'])
    print('==',d,tag,n);print('акт: звич незв рідк лег(3+4) | тал | камені | гніздо-каміння')
    T=defaultdict(float)
    for a in range(5):
        x=A[a];l=x['3']+x['4'];v=[x['0']/n,x['1']/n,x['2']/n,l/n];
        for i,q in enumerate(v):T[i]+=q
        print(a+1,' '.join(f'{q:6.2f}' for q in v),'|',f"{x['т']/n:.1f}",'|',' '.join(f"{x[k]/n:.2f}" for k in('к1','к2','к3')),'|',{k:round(v/n,1) for k,v in G[a].items()},'|',{s:' '.join(f"{(c[r]+(c['4'] if r=='3' else 0))/n:.1f}" for r in'0123') for s,c in S[a].items()})
    print('разом',[round(T[i],1) for i in range(4)])
    print('смертей на акт',[round(sum(dt[a])/n,1) for a in range(5)])
    for q in sorted(PW):
        p=PW[q];m=lambda i:sum(x[i] for x in p)/len(p)
        print(q,'рів %.1f речі %.0f без зброї %.0f зброя %.0f шкода %.0f життя %.0f броня %.0f'%(m(4),m(0),m(0)-m(5),m(5),m(1),m(2),m(3)),'| бій поле %.0f бос %.1f мінХП %.2f'%(sum(tf[(q,'0')])/max(1,len(tf[(q,'0')])),sum(tf[(q,'2')])/max(1,len(tf[(q,'2')])),sum(mn[(q,'2')])/max(1,len(mn[(q,'2')]))), sorted(p[0][6].values()))
for a in sys.argv[1:]:run(*a.split(':'))
