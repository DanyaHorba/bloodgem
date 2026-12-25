from scn3 import *
if __name__=='__main__':
    J=[('bigfort',scl(bigfort(),.5),100,1.15),('stump',red(stump()),58,1.0),('stumpf',red(stump('idle',.6)),52,2.7),('dr0c',druid(0),92,1.15),('dr1c',druid(1),92,2.4)]
    d=json.load(open('/tmp/sp3r.json'))
    with Pool(2) as p:o=p.map(job,J,chunksize=1)
    C=np.zeros((620,1500,3),np.uint8)+np.uint8([70,80,96]);x=0
    for n,v,im in o:
        d[n]=v;a,b=im.shape[:2];print(n,a,b)
        if x+b<1500:q=C[:a,x:x+b];q[im[...,3]>0]=im[...,2::-1][im[...,3]>0];x+=b+8
    json.dump(d,open('/tmp/sp3r.json','w'));cv2.imwrite('/tmp/pr3.png',C)
