# python3 pack.py [імена]  домальовує названі (без імен усіх) у tools/art/faces/out і складає boss/faces.js. Після цього збільшити ?r= у src/face.js.
import os,sys
os.environ['OMP_NUM_THREADS']='1';os.environ['OPENBLAS_NUM_THREADS']='1'
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from kit import *;import folk,over,io,base64,re;from PIL import Image;from multiprocessing import Pool
O=D_+'/out'
def one(k):
    if k in folk.C:s=folk.C[k]();folk.S_[0]=s;f=finish(s)
    else:f=over.over(k)
    Image.fromarray(f).save(f'{O}/{k}.webp',lossless=True,method=6);return k
if __name__=='__main__':
    build();os.makedirs(O,exist_ok=True);A=list(folk.C)+over.KS;ks=[k for k in sys.argv[1:] if k!='-'] or (A if '-' not in sys.argv else [])
    with Pool(4) as p:
        for k in p.imap_unordered(one,ks,1):print(k,end=' ',flush=True)
    B=D_+'/../../../boss/faces.js';old=dict(re.findall(r"(\w+):'([^']+)'",open(B).read())) if os.path.exists(B) else {}
    L=[]
    for k in A:
        n='lord' if k=='vesper' else k
        if not os.path.exists(f'{O}/{k}.webp') or (k not in ks and n in old):# не малювали зараз: лишається те, що вже в грі
            if n in old:L.append("%s:'%s'"%(n,old[n]))
            continue
        b=io.BytesIO();Image.open(f'{O}/{k}.webp').convert('RGB').save(b,'WEBP',quality=90,method=6);L.append("%s:'%s'"%(n,base64.b64encode(b.getvalue()).decode()))
    o='fcPut({'+',\n'.join(L)+'});\n';open(D_+'/../../../boss/faces.js','w').write(o);print(len(L),len(o))
