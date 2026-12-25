from scn3 import *
if __name__=='__main__':
    d=json.load(open('/tmp/sp3.json'));g=girlN();gd=g
    for k in range(13):a=(k-6)*.30;petal(g,A(sin(a)*.50,.12+cos(a)*.34,2.02-.05*abs(a)),A(sin(a),.4,1.0),A(0,1,.2),.26,.09,'leaf' if k%2 else 'leaf2')
    J=[('girld',g,165,1.72),('fort',fort(),50,1.15),('fortb',fort(),60,1.15),('dr0',druid(0),62,1.15),('dr1',druid(1),62,1.15),('dr2',druid(2),62,1.15),('dr0b',druid(0),62,2.6),('dr1b',druid(1),62,2.8),('dr2b',druid(2),62,2.2),('ice0',icecl(0),44,1),('ice1',icecl(5),40,1),('th0',thorn(0),60,2.0),('th1',thorn(9),60,2.0),('bark2',red(bark2()),150,2.0),('face',red(face3()),150,1.72)]
    J+=[(k,red(ALL3[f]('idle',.12)),sc,dr) for k,f,sc,dr in(('toad','toad',88,1.15),('blekota','blekota',98,1.15),('poloz','poloz',92,1.15),('bloom','bloom',66,1.),('spitter','spitter',92,1.),('trap','trap',58,.9),('hornet','hornet',66,.8),('boar','boar',62,1.),('shroom','shroom',54,1.),('bloomf','bloom',34,.75),('bloomf2','bloom',40,1.3),('boarf','boar',50,2.9))]
    J+=[(k,red(PR3[k]()),PP.get(k,60 if k=='ts0' else 57),.0 if k in('arch','arch2') else .35 if k=='glass' else .8) for k in('ts0','ts1','arch','arch2','glass','fl0','fl1','fl2','mush','mush2','hut','hut2','bel')]
    o=[]
    with Pool(2) as p:o=p.map(job,J,chunksize=1)
    for n,v,_ in o:d['r_'+n if n in('hut','hut2','bel','fl0','fl1','fl2','mush','mush2') else n]=v
    json.dump(d,open('/tmp/sp3r.json','w'));C=np.zeros((1300,2000,3),np.uint8)+np.uint8([70,80,96]);x=y=h=0
    for n,_,im in o:
        a,b=im.shape[:2]
        if x+b>2000:x=0;y+=h+4;h=0
        if y+a>1300:continue
        q=C[y:y+a,x:x+b];q[im[...,3]>0]=im[...,2::-1][im[...,3]>0];x+=b+6;h=max(h,a)
    cv2.imwrite('/tmp/pr3.png',C)
