import json,base64,cv2,sys
from c3 import *
from multiprocessing import Pool
B={'toad':(88,1.15,1),'blekota':(98,1.15,1),'poloz':(92,1.15,1),'toads':(44,2.2,1),'polozs':(40,2.2,1)}
M={'bloom':(66,1.0),'spitter':(92,1.0),'trap':(58,.9),'hornet':(66,.8),'boar':(62,1.0),'shroom':(54,1.0)}
PP=dict(tree0=62,tree1=58,hut=44,hut2=40,bel=40,arch=46,arch2=40,glass=54,fl0=40,fl1=44,fl2=36,mush=40,mush2=34)
def job(a):
    n,f,sc,dr=a;W,H=720,620;r=R3(3);s=f if not isinstance(f,str) else (ALL3[f]('idle',.12) if f in ALL3 else PR3[f]());im=finish(r.go(s.text(W,H,W/2,H*(.62 if n=='bigfort' else .80),sc,dr),W,H));ys,xs=np.nonzero(im[...,3]);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
    return n,['data:image/png;base64,'+base64.b64encode(cv2.imencode('.png',cv2.cvtColor(im[y0:y1,x0:x1],cv2.COLOR_RGBA2BGRA))[1]).decode(),int(x0-W/2),int(y0-H*(.62 if n=='bigfort' else .80))],im[y0:y1,x0:x1]
if __name__=='__main__':
    J=[(k,k.rstrip('s') if k in('toads','polozs') else k,v[0],v[1]) for k,v in B.items()]+[(k,k,v[0],v[1]) for k,v in M.items()]+[(k,k,v,.0 if k in('arch','arch2') else .35 if k=='glass' else .8) for k,v in PP.items()]
    with Pool(2) as p:o=p.map(job,J,chunksize=1)
    json.dump({n:v for n,v,_ in o},open('/tmp/sp3.json','w'))
    C=np.zeros((760,1900,3),np.uint8)+np.uint8([44,50,46]);x=y=h=0
    for n,_,im in o:
        a,b=im.shape[:2]
        if x+b>1900:x=0;y+=h+4;h=0
        if y+a>760:break
        q=C[y:y+a,x:x+b];q[im[...,3]>0]=im[...,2::-1][im[...,3]>0];x+=b+6;h=max(h,a)
    cv2.imwrite('/tmp/pr3.png',C)
