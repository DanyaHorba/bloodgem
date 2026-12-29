# python3 run.py smith heal …  начерк і готова фарба поруч у /tmp/faces.png; без імен усі готові
import os,sys
os.environ['OMP_NUM_THREADS']='1';os.environ['OPENBLAS_NUM_THREADS']='1'
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from kit import *;import folk;from PIL import Image;from multiprocessing import Pool
def one(a):
    k,z=a;s=folk.C[k]();folk.S_[0]=s;f=np.array(Image.fromarray(finish(s)).resize((z,z),0))
    if z>180:f=np.vstack([(np.clip(comp(s,z)[...,:3],0,1)*255).astype(np.uint8),f])
    return f
if __name__=='__main__':
    build();ks=sys.argv[1:] or list(folk.C);z=360 if len(ks)<=8 else 180
    if ks[0]=='1x':ks=ks[1:] or list(folk.C);z=180
    with Pool(4) as p:Z=p.map(one,[(k,z) for k in ks],1)
    n=min(len(Z),5 if len(Z) in(5,9,10) and z>180 else 4 if z>180 else 9)
    while len(Z)%n:Z.append(Z[0]*0)
    out=os.environ.get('OUT','/tmp/faces.png');Image.fromarray(np.vstack([np.hstack(Z[i:i+n]) for i in range(0,len(Z),n)])).save(out)
