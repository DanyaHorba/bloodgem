from scn3 import *
if __name__=='__main__':
    J=[('turtle',turtle(),84,1.15),('turtler',turtle(),84,2.0),('face',face3(),165,1.72),('hand',hand3(),190,1.9),('bloomf',bloom('idle',.5),34,.75),('bloomf2',bloom('idle',.1),40,1.3)]
    d=json.load(open('/tmp/sp3.json'));im=[]
    for a in J:n,v,i=job(a);d[n]=v;im.append((n,i));cv2.imwrite(f'/tmp/n_{n}.png',cv2.cvtColor(i,cv2.COLOR_RGBA2BGRA))
    json.dump(d,open('/tmp/sp3.json','w'))
    C=np.zeros((640,2100,3),np.uint8)+np.uint8([44,50,46]);x=0
    for n,i in im:
        a,b=i.shape[:2];b2=min(b,2100-x)
        if b2<=0:break
        i=i[:640,:b2];q=C[:i.shape[0],x:x+b2];q[i[...,3]>0]=i[...,2::-1][i[...,3]>0];x+=b+6
    cv2.imwrite('/tmp/pr3.png',C)
