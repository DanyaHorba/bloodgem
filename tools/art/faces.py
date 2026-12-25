import cv2,importlib,base64,json
from rig import *
r=R(3);o={};L=[]
for k,n,sc,x,y,f in(('mb1','b1',105.8,16,-114,2.1),('mb2','b2',105.8,5,-156,2.0),('king','b3',112.7,1,-162,2.5),('grimar','m_captain',172.5,7,-265,1.75),('mord','m_bellman',135.7,8,-199,1.6),('stuj','m_blizz',149.5,3,-277,2.2)):
    mod=importlib.import_module(n);im=finish(r.go(mod.build('idle',.25).text(180,180,90-x*f,96-y*f,sc*f,1.35),180,180));Y,X=np.mgrid[0:180,0:180];d=np.clip(1-np.hypot(X-80,Y-70)/130,0,1)[...,None];bg=(np.array([22,28,46])+np.array([60,80,120])*d**1.5).astype(np.uint8);out=np.where(im[...,3:]>0,im[...,:3],bg);L.append(out);ok,b=cv2.imencode('.webp',out[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,88]);o[k]='data:image/webp;base64,'+base64.b64encode(b).decode()
json.dump(o,open('faces.json','w'));cv2.imwrite('/tmp/faces.png',np.hstack(L)[...,::-1])
