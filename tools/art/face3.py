import cv2,json,base64
from m3 import *
from scn3d import *
r=R3(3);o={};L=[]
g=girlN()
for k in range(13):a=(k-6)*.30;petal(g,A(sin(a)*.50,.12+cos(a)*.34,2.02-.05*abs(a)),A(sin(a),.4,1.0),A(0,1,.2),.26,.09,'leaf' if k%2 else 'leaf2')
for k,s,sc,x,z,dr in(('toad',m_toad('idle',.1),92,0,.95,1.2),('blekota',m_blekota('idle',.1),130,0,1.72,1.1),('poloz',m_poloz('idle',.1),118,.1,2.05,1.25),('dn0',druid(0),240,0,1.62,1.35),('dn1',g,88,0,1.52,1.6),('dn2',druid(2),240,0,1.62,1.35)):
    W=180
    # знайти голову: центр у моделі (0,.2,z)
    c,sn=cos(dr),sin(dr);im=finish(r.go(s.text(W,W,90,90+z*sc*.80,sc,dr),W,W));Y,X=np.mgrid[0:W,0:W];d=np.clip(1-np.hypot(X-80,Y-70)/130,0,1)[...,None];gr=k[0]=='d';bg=(np.array([20,34,20] if gr else [40,16,12])+np.array([70,120,60] if gr else [140,60,30])*d**1.5).astype(np.uint8)
    out=np.where(im[...,3:]>0,im[...,:3],bg);L.append(out);o[k]='data:image/webp;base64,'+base64.b64encode(cv2.imencode('.webp',out[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,88])[1]).decode()
json.dump(o,open('/tmp/f3.json','w'));cv2.imwrite('/tmp/f3.png',np.hstack(L)[...,::-1])
