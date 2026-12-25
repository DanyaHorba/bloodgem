import cv2,json,base64
from m5 import *
r=R3(3);o={};L=[]
for k,n,sc,x,z,dr in(('seraf','seraf',190,0,1.98,1.25),('klu','warden',140,0,2.1,1.15),('mirk','mirk',180,0,1.78,1.2),('lord','lord',110,0,2.32,1.25)):
    f=MOD5[n][0];s=f('idle',.1);W=180;c,sn=cos(dr),sin(dr);im=finish(r.go(s.text(W,W,90-x*sc*.4,90+z*sc*.80,sc,dr),W,W));Y,X=np.mgrid[0:W,0:W];d=np.clip(1-np.hypot(X-80,Y-70)/130,0,1)[...,None];bg=(np.array([30,6,12])+np.array([170,40,36])*d**1.5).astype(np.uint8)
    out=np.where(im[...,3:]>0,im[...,:3],bg);L.append(out);o[k]='data:image/webp;base64,'+base64.b64encode(cv2.imencode('.webp',out[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,88])[1]).decode()
json.dump(o,open('/tmp/f5.json','w'));cv2.imwrite('/tmp/f5.png',np.hstack(L)[...,::-1])
