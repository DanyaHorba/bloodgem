# caps.json (знято з гри) -> двійковий опис для caps
import json,struct,sys
def enc(D,keys):
    o=b''
    for k in keys:
        m=D[k];P=m['pr'];o+=struct.pack('i8f',len(P),m['W'],m['H'],m['ox'],m['oy'],m['k'],m['yaw'],m['fl'],0)
        for q in P:
            c=q[8];c=c if len(c)==7 else '#'+''.join(x*2 for x in c[1:]);o+=struct.pack('13f',*q[:8],*[int(c[i:i+2],16)/255 for i in(1,3,5)],float(q[9]),1. if q[10] else 0.)
    return o
if __name__=='__main__':D=json.load(open(sys.argv[1]));sys.stdout.buffer.write(enc(D,sys.argv[2:]))
