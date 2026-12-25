import cv2,json,base64
from m4 import *
r=R3(3);o={};L=[]
for k,s,sc,x,z,dr in(('scarab',m_scarab('idle',.1),150,1.15,.50,1.0),('blind',m_blind('idle',.1),190,0,2.0,1.3),('keeper',m_keeper('idle',.1),150,.5,1.45,1.15),('km0',nom(0),235,0,1.66,1.35),('km1',nom(1),235,0,1.62,1.35),('km2',nom(2),235,0,1.60,1.35)):
    W=180;c,sn=cos(dr),sin(dr);im=finish(r.go(s.text(W,W,90-x*sc*.4,90+z*sc*.80,sc,dr),W,W));Y,X=np.mgrid[0:W,0:W];d=np.clip(1-np.hypot(X-80,Y-70)/130,0,1)[...,None];bg=(np.array([34,8,14])+np.array([150,34,30])*d**1.5).astype(np.uint8)
    out=np.where(im[...,3:]>0,im[...,:3],bg);L.append(out);o[k]='data:image/webp;base64,'+base64.b64encode(cv2.imencode('.webp',out[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,88])[1]).decode()
json.dump(o,open('/tmp/f4.json','w'));cv2.imwrite('/tmp/f4.png',np.hstack(L)[...,::-1])
