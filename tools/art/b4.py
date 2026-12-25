import b3
from hum import *
# НАЙГОЛОВНІШИЙ: чорно-синій лицар без обличчя, рогатий вінець, розбите сяйво за спиною
O=dict(b3.O,H=1.16,sp=.30,b=1.36,hr=A(.40,.20,.84),hl=A(-.46,.30,.98),ax=nr(A(.10,.28,.95)),two=0,le=.02)
C=dict(pl='#22304e',pl2='#0c1222',gold='#8aa4c8',gold2='#3c5478',cr='#3a9cff',cr2='#1050d0',cape='#0e1a3a',cape2='#050a18',fur='#2c4270',fur2='#101a34',beard='#1a2a50',beard2='#0a1024',skin='#101828',eye='#b0ecff',blade='#6a8ab8',edge='#7ad0ff',gem=1.1,face=0,br=())
def ex(s,d,j,ph):
    hd,cu=j.hd,j.cu;s.mat('hl','#5ab8ff','#2a7ae8',.2,0,1.0,7,.008,20);s.mat('horn','#1a2440','#080c18',.5,0,0,1,.010,36)
    for g in(-1,1):
        s.grp();p=[hd(g*.075,-.01,.10),hd(g*.19,-.05,.17),hd(g*.27,-.03,.31),hd(g*.23,.03,.47),hd(g*.14,.05,.58)];s.chain(p,.046,.006,'horn',.02)
        for i,(a,b) in enumerate(((.5,(.10,.02,.05)),(1.2,(.12,.03,.09)),(2.1,(.10,.02,.12)))):q=p[int(a)]+(p[int(a)+1]-p[int(a)])*(a%1);s.c(q,q+hd.d(g*b[0],b[1],b[2]),.026,.003,'horn',.015)
        s.grp()
        for i in range(5):q=p[1]+(p[3]-p[1])*(i/5);s.e(q+hd.d(0,.028,0),.010,'hl')
    c=cu(0,-.22,.42);n=nr(cu.d(0,1,-.10));u_=nr(np.cross(n,A(1,0,.0)));v=np.cross(n,u_);op=1-min(1,d['die']*1.5)
    if op>0:
        for i in range(16):
            a=i/16*TAU+(ph*.0625 if ph else 0);r=.46+(.02 if i%2 else -.02);L=.17 if i%4==0 else .095;p=c+u_*cos(a)*r+v*sin(a)*r;o=u_*cos(a)+v*sin(a);t=-u_*sin(a)+v*cos(a);s.grp();s.c(p-t*.062,p+t*.062,.030,.030,'horn' if i%2 else 'pl',.01,.5,n);s.c(p,p+o*L,.026,.003,'hl',.0,.6,n)
        s.grp()
        for i in range(24):a=i/24*TAU-(ph*.0417 if ph else 0);b=a+TAU/24*.8;f=lambda x:c+(u_*cos(x)+v*sin(x))*.375;s.c(f(a),f(b),.009,.009,'hl')
    s.grp()# тріщини світла на обладунку
    for g in(-1,1):
        for k in range(3):
            p=cu(g*(.05+k*.05),.215-.02*k,-.06-k*.03);
            for i in range(4):q=p+cu.d(g*(.02+.02*noise(i,k)),.004,.045*(1 if (i+k)%3 else -.4));s.c(p,q,.0075,.006,'hl');p=q
    s.grp()# обличчя з темряви: вертикальна щілина світла
    s.c(hd(0,.118,-.02),hd(0,.105,-.085),.0065,.003,'hl')
def build(an,u):return b3.build(an,u,C,O,ex)
