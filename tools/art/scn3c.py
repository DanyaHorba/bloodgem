from scn3 import *
if __name__=='__main__':
    d=json.load(open('/tmp/sp3.json'));im=[]
    for a in(('girln',girlN(),165,1.72),('bark2',bark2(),150,2.0),('ts0',streeS(1),62,.8),('ts1',streeS(4,4.4),58,.8)):n,v,i=job(a);d[n]=v;im.append(i)
    json.dump(d,open('/tmp/sp3.json','w'));H=max(i.shape[0] for i in im);C=np.zeros((H,sum(i.shape[1] for i in im)+10,3),np.uint8)+np.uint8([120,130,110]);x=0
    for i in im:q=C[:i.shape[0],x:x+i.shape[1]];q[i[...,3]>0]=i[...,2::-1][i[...,3]>0];x+=i.shape[1]+10
    cv2.imwrite('/tmp/pr3.png',C)
