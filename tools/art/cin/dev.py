# Проявка: числа трасувальника стають картиною. python3 dev.py вхід.bin вихід.png [експозиція]
import sys,numpy as np
from PIL import Image
def load(f):
    d=np.fromfile(f,dtype=np.float32);w,h,n,_=np.frombuffer(d[:4].tobytes(),dtype=np.int32);a=d[4:].reshape(h,w,n*3+2)
    return [a[...,i*3:i*3+3] for i in range(n)],a[...,-2],a[...,-1]
def tone(x,ex=1.,sat=1.,gam=2.2):
    x=np.maximum(x*ex,0);y=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);y=np.clip(y,0,1)**(1/gam)
    l=y@np.array([.3,.59,.11],dtype=y.dtype);return np.clip(l[...,None]+(y-l[...,None])*sat,0,1)
if __name__=='__main__':
    P,al,de=load(sys.argv[1]);ex=float(sys.argv[3])if len(sys.argv)>3 else 1.;Image.fromarray((tone(sum(P),ex)*255).astype(np.uint8)).save(sys.argv[2])
