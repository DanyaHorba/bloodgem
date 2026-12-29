# Вороги в дусі Diablo 2: python3 foe.py pv ключі (перегляд у /tmp/foe.png) або python3 foe.py sheet ключі (аркуші в /tmp/foe_*.js), далі foe_pack.py
import os,sys;os.environ['D2']='1';_H=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[_H,os.path.dirname(_H)]
import json,io,base64,importlib
from multiprocessing import Pool
from PIL import Image
GAIN=dict(mourn=1.28,anb=1.28,mirr=1.32,beetle=1.40,bellk=1.2,orb4=1.12)# щоб темні постаті не губились на темній землі
AN=[('idle',8),('walk',8),('atk',8),('cast',8),('die',7)];DR=[0,1,2,6,7]
def table():
    import c2,m3,m4,m5
    T={}
    for n,sc,b in(('igol',45,'golemi'),('iwolf',40,'wolf'),('bear',62,'bear'),('mrz',34,'frozen'),('sghl',37,'ghoul')):T[n]=(getattr(c2,b),sc)
    T.update(m3.MOD);T.update(m4.MOD);T.update(m5.MOD5)
    try:
        import foes;T.update(foes.MODF)
    except ImportError:pass
    return T
import types;sys.modules.setdefault('cv2',types.ModuleType('cv2'))# лише для старих переглядів
MD=None;RR=None
def job(a):
    global MD,RR
    import numpy as np;from math import pi;import rig
    if MD is None:MD=table();RR=rig.R(3)
    k,an,i,m,d,z=a;f,sc=MD[k];sc=sc*z;w_=dict(anb=10.,keeper=8.).get(k,6.4);W,H=int(sc*w_),int(sc*w_);oy=int(H*.78);u=i/m if an in('idle','walk') else i/(m-1)
    im=rig.finish(RR.go(f(an,u).text(W,H,W/2,oy,sc,d*pi/4),W,H));q=GAIN.get(k)
    if q:im[...,:3]=np.clip(255*(im[...,:3]/255.)**(1/q),0,255).astype(np.uint8)
    y,x=np.where(im[...,3]>0);x0,x1,y0,y1=x.min(),x.max()+1,y.min(),y.max()+1
    return k,an,i,d,im[y0:y1,x0:x1],int(x0-W//2),int(y0-oy),(x0<1 or y0<1 or x1>W-1 or y1>H-1)
if __name__=='__main__':
    import rig;rig.RMD('rm')# зібрати малювальник раніше за робітників
    import numpy as np
    if sys.argv[1]=='pv':
        ks=sys.argv[2:];z=1.
        if ks[0][0]=='x':z=float(ks.pop(0)[1:])
        V=(('idle',0,8,1),('walk',2,8,1),('atk',3,8,1),('atk',5,8,1),('cast',4,8,1),('die',3,7,1),('die',6,7,1),('idle',0,8,7))
        with Pool(4) as p:o=p.map(job,[(k,an,i,m,d,z) for k in ks for an,i,m,d in V],chunksize=1)
        R_=[]
        for r in range(0,len(o),8):
            hh=max(f[4].shape[0] for f in o[r:r+8]);C=np.zeros((hh+4,1840,3),np.uint8)+np.uint8([62,56,46]);x=0
            for f in o[r:r+8]:
                q=f[4];a,b=q.shape[:2]
                if x+b<1840:t=C[hh-a:hh,x:x+b];t[q[...,3]>0]=q[...,:3][q[...,3]>0]
                x+=b+6
            R_.append(C)
        Image.fromarray(np.vstack(R_)).save('/tmp/foe.png');print([f[:4] for f in o if f[7]]);sys.exit()
    if sys.argv[1]=='face':# портрети босів четвертого акту, той самий кадр, що в face4.py
        from math import sin,cos;T=table();r=rig.R(3);o={};L=[]
        for k,sc,x,z,dr in(('scarab',150,1.15,.50,1.0),('blind',190,0,2.0,1.3),('keeper',150,.5,1.45,1.15)):
            W=180;im=rig.finish(r.go(T[k][0]('idle',.1).text(W,W,90-x*sc*.4,90+z*sc*.80,sc,dr),W,W));Y,X=np.mgrid[0:W,0:W];d=np.clip(1-np.hypot(X-80,Y-70)/130,0,1)[...,None];bg=(np.array([26,8,12])+np.array([110,28,24])*d**1.5).astype(np.uint8)
            u=np.where(im[...,3:]>0,np.clip(255*(im[...,:3]/255.)**.82,0,255).astype(np.uint8),bg);L.append(u);b=io.BytesIO();Image.fromarray(u).save(b,'WEBP',quality=88);o[k]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
        json.dump(o,open('/tmp/foe_face.json','w'));Image.fromarray(np.hstack(L)).save('/tmp/foe_face.png');sys.exit()
    for k in sys.argv[2:]:
        jobs=[(k,a,i,m,d,1.) for a,m in AN for i in range(m) for d in DR]
        with Pool(4) as p:o=p.map(job,jobs,chunksize=4)
        o.sort(key=lambda f:-f[4].shape[0]);AW=2400 if k in('scarab','keeper','blind') else 1500;x=y=h=0;pl=[]
        for f in o:
            H,W=f[4].shape[:2]
            if x+W+1>AW:x=0;y+=h+1;h=0
            pl.append((f,x,y));x+=W+1;h=max(h,H)
        A_=np.zeros((y+h+1,AW,4),np.uint8);M={}
        for f,x,y in pl:H,W=f[4].shape[:2];A_[y:y+H,x:x+W]=f[4];M[f'{f[1]}{f[2]}_{f[3]}']=[x,y,W,H,f[5],f[6]]
        im=Image.fromarray(A_);b=io.BytesIO();im.save(b,'WEBP',quality=84,alpha_quality=100,method=6)
        open(f'/tmp/foe_{k}.js','w').write("bossSet('%s',%s,'data:image/webp;base64,%s');\n"%(k,json.dumps(M,separators=(',',':')),base64.b64encode(b.getvalue()).decode()));print(k,A_.shape,len(b.getvalue())//1024,'КБ',sum(f[7] for f in o),flush=True)
