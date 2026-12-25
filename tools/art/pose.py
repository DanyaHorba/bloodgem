import cv2
from c2 import *
r=R(2);o=[]
for k,sc in dict(captain=70,bellman=70,blizz=70,frozen=64,wolf=70,iknight=60,golemi=60,ghoul=64,wyrm=60,bear=60).items():
    L=[]
    for an,u in(('walk',.1),('walk',.6),('atk',.4),('atk',.62),('cast',.5),('die',.5),('die',1)):
        im=finish(r.go(ALL[k](an,u).text(230,190,115,135,sc,1.2),230,190));L.append(np.where(im[...,3:]>0,im[...,:3],np.uint8([52,56,66]))[...,::-1])
    o.append(np.hstack(L))
cv2.imwrite('/tmp/ps.png',np.vstack(o))
