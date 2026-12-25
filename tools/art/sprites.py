import json,base64,cv2,sys
from c2 import *
import importlib
r=R(2);o={};W,H=560,460
def add(n,k,sc,dr=1.15*pi/4,an='idle',u=.12,fn=None):
    s=(fn or ALL[k])(an,u);im=finish(r.go(s.text(W,H,W/2,H*.78,sc,dr),W,H));ys,xs=np.nonzero(im[...,3]);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
    ok,b=cv2.imencode('.png',cv2.cvtColor(im[y0:y1,x0:x1],cv2.COLOR_RGBA2BGRA));o[n]=['data:image/png;base64,'+base64.b64encode(b).decode(),int(x0-W/2),int(y0-H*.78)]
B=dict(captain=104,bear=100,bellman=100,blizz=100,queen=100,spiderq=86)
for k,s in B.items():add(k,k,s,1.15);add(k+'L',k,s,2.25)
for k,s in dict(frozen=66,wolf=100,iknight=61,golemi=58,ghoul=76,wyrm=78).items():add(k,k,s,1.0 if k!='wyrm' else .8);add(k+'s',k,56,1.3)
for k in B:add(k+'s',k,66,2.2)
add('queenB','queen',62,pi)

j=json.load(open('god.json'));A=cv2.imread('god.png',-1);x,y,w,h,ox,oy=j['idle0_1'];c=A[y:y+h,x:x+w].copy();c[...,:3]=(12,5,3);c[...,3]=(c[...,3]>0)*215;c=cv2.resize(c,None,fx=1.35,fy=1.35,interpolation=0);o['shade']=['data:image/png;base64,'+base64.b64encode(cv2.imencode('.png',c)[1]).decode(),int(ox*1.35),int(oy*1.35)]
json.dump(o,open('/tmp/sp.json','w'));print(len(o))
