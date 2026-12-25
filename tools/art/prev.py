import sys,importlib,time
from rig import *
import cv2
n=sys.argv[1];m=importlib.import_module(n);sc=float(sys.argv[2]) if len(sys.argv)>2 else 92;Z=float(sys.argv[3]) if len(sys.argv)>3 else 2
W,H=int(sc*4.2),int(sc*3.5);r=R(2);L=eval(sys.argv[4]) if len(sys.argv)>4 else [('idle',0,1),('atk',.42,1),('atk',.62,1),('cast',.6,2),('walk',.25,0),('idle',0,6),('die',1,1),('idle',0,2)]
o=[];t=time.time()
for a,u,d in L:
    im=finish(r.go(m.build(a,u).text(W,H,W/2,H*.74,sc,d*pi/4),W,H));bg=np.full((H,W,3),(58,56,54),np.uint8);k=im[...,3:]>0;o.append(cv2.resize(np.where(k,im[...,:3],bg)[...,::-1],None,fx=Z,fy=Z,interpolation=0))
print('с/кадр',(time.time()-t)/len(L),W,H,len(m.build('idle',0).p));w=4 if len(o)>3 else len(o)
while len(o)%w:o.append(np.zeros_like(o[0]))
cv2.imwrite(f'/tmp/{n}.png',np.vstack([np.hstack(o[i:i+w]) for i in range(0,len(o),w)]))
