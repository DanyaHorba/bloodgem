# Картини фіналу для boss/fin.js. Потрібні чисті знімки земель гри (w1..w5, wa .png, 640x360 або кратні) у /home/claude/h і мертвий король /tmp/k1.png (MOD5['lord'], 'die',1).
# python3 fin.py 1 2 3 4 pack
import numpy as np,sys
from PIL import Image,ImageFilter,ImageDraw
W,H=640,360;R=np.random.RandomState
BY=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])
def nat(f):
    im=Image.open('/home/claude/h/'+f).convert('RGB');k=im.width//640;return np.array(im)[k//2::k,k//2::k][:H,:W].astype(float)
def vn(sd,w,h,s,oc=5):# плавний шум
    o=np.zeros((h,w));a=1;t=0
    for i in range(oc):
        n=max(2,int(w/s)+2);m=max(2,int(h/s)+2);g=(R(sd*31+i).rand(m,n)*255).astype(np.uint8)
        b=np.array(Image.fromarray(g).resize((int(n*s)+1,int(m*s)+1),3))[:h,:w]/255.;o+=b*a;t+=a;a*=.55;s=max(2,s/2)
    return o/t
def dith(c,st=7):b=np.tile(BY,(c.shape[0]//4+1,c.shape[1]//4+1))[:c.shape[0],:c.shape[1],None];return np.clip(np.round((c+(b-7.5)*.55)/st)*st,0,255).astype(np.uint8)
def blur(m,r):return np.array(Image.fromarray(np.clip(m*255,0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r)))/255.
def lay(c,rgb,a):a=a[...,None] if a.ndim==2 else a;return c*(1-a)+np.array(rgb,float)*a
def over(c,im,x,y):# RGBA поверх
    h,w=im.shape[:2];x0,y0=max(0,x),max(0,y);x1,y1=min(c.shape[1],x+w),min(c.shape[0],y+h)
    if x1<=x0 or y1<=y0:return c
    s=im[y0-y:y1-y,x0-x:x1-x].astype(float);a=s[...,3:]/255;c[y0:y1,x0:x1,:3]=c[y0:y1,x0:x1,:3]*(1-a)+s[...,:3]*a
    if c.shape[2]==4:c[y0:y1,x0:x1,3:]=np.maximum(c[y0:y1,x0:x1,3:],s[...,3:])
    return c
def crack(cx,cy,n,L,sd,sq=.5,w=3.,a0=0,a1=6.283):# гілки тріщин: маска серцевини
    r=R(sd);im=Image.new('L',(W*2,H*2));d=ImageDraw.Draw(im)
    def go(x,y,a,l,wd,dp):
        a0_=a
        while l>0:
            s=r.uniform(8,22);a=a0_+r.uniform(-.75,.75);a0_+=r.uniform(-.10,.10);nx,ny=x+np.cos(a)*s,y+np.sin(a)*s*sq;d.line([x*2,y*2,nx*2,ny*2],fill=255,width=max(1,int(round(wd*2))));x,y=nx,ny;l-=s;wd=max(.5,wd*.955)
            if dp<3 and r.rand()<.20:go(x,y,a+r.choice([-1,1])*r.uniform(.5,1.1),l*r.uniform(.3,.6),wd*.6,dp+1)
    for i in range(n):go(cx,cy,a0+(a1-a0)*(i+r.uniform(.2,.8))/n,L*r.uniform(.7,1.2),w,0)
    return np.array(im.resize((W,H),1))/255.
def rock(sd,h=H,w=W):n=vn(sd,w,h,26);m=vn(sd+9,w,h,7,3);return (np.array([[[74,54,52]]])*(.35+.95*(n*.6+m*.4))[...,None])
def shatter(img,seeds,fall,gap,dep,sd,void,tint=(1,1,1)):
    yy,xx=np.mgrid[0:H,0:W].astype(float);jx=(vn(sd,W,H,34)-.5)*46;jy=(vn(sd+3,W,H,34)-.5)*30
    D=np.stack([np.hypot(xx+jx-sx,(yy+jy-sy)*1.9) for sx,sy in seeds]);o=np.sort(D,0);idx=D.argmin(0);edge=(o[1]-o[0])>gap;nb=np.argsort(D,0)[1];gone=np.array([f>=900 for f in fall]);op=gone[nb];nib=(vn(sd+11,W,H,13,3)-.36)*62+(vn(sd+12,W,H,5,2)-.4)*16;edge&=~op|((o[1]-o[0])>gap+np.clip(nib,0,40))# край над порожнечею рваний
    out=void.copy();rk=rock(sd+5);A=np.zeros((H,W))
    for i in sorted(range(len(seeds)),key=lambda i:seeds[i][1]):
        m=(idx==i)&edge
        if not m.any() or fall[i]>=900:continue
        dy=int(fall[i]);dd=dep;cs=np.nonzero(m.any(0))[0];x=np.arange(W);tp=np.ones(W);rg=vn(sd+70+i,W,1,5,2)[0]
        for c,sg in((cs[0],1),(cs[-1],-1)):# бічний край без сусіда: корінь сходить нанівець
            w=slice(max(0,c-3),c+22) if sg>0 else slice(max(0,c-21),c+4)
            if 4<c<W-5 and op[:,w][m[:,w]].mean()>.3:tp=np.minimum(tp,np.clip(((x-c)*sg+rg*16-6)/26,0,1))
        def sh(a,k):
            b=np.zeros_like(a)
            if k<H:b[k:]=a[:H-k] if k else a
            return b
        for k in range(dd,0,-1):
            q=sh(m,dy+k);sl=vn(sd+40+i,W,1,12,3)[0];q&=(k<dd*(.45+.75*sl)*tp)[None,:];out[q]=(rk*(1.25-.95*k/dd))[q];A[q]=1
        q=sh(m,dy);lum=1-min(.62,dy/150);src=np.zeros_like(img);src[dy:]=img[:H-dy] if dy else img;out[q]=src[q]*lum;A[q]=1
        # світлий край зламу
        e=m&~np.roll(m,-1,0);e=sh(e,dy);out[e]=out[e]*.5+np.array([120,84,70])*.5
    return out,A
def void(sd,c0,c1,c2,lx,ly,lr):# безодня: темні клуби й далеке світло
    n=vn(sd,W,H,150,6);m=vn(sd+1,W,H,60,5);yy,xx=np.mgrid[0:H,0:W];t=np.clip((n*.6+m*.4-.3)*2.2,0,1)
    c=np.array(c0)*(1-t[...,None])+np.array(c1)*t[...,None];r=np.exp(-(((xx-lx)/lr)**2+((yy-ly)/(lr*.55))**2));return c+np.array(c2,float)*(r*(.35+.9*t))[...,None]
def island(img,cx,cy,rx,ry,sd,root,ang=0,lum=1.,sc=1.):# шмат землі з кам'яним коренем, RGBA
    yy,xx=np.mgrid[0:H,0:W].astype(float);n=vn(sd,W,H,40)-.5;d=np.abs((xx-cx)/rx)**1.5+np.abs((yy-cy)/ry)**1.5;m=d+n*1.3<1;P=root+10;w=int(rx*2+90)
    out=np.zeros((H+P,W,4));rk=rock(sd+2,H+P);sl=vn(sd+8,W,1,30,4)[0];cd=np.clip(1-(np.abs(np.arange(W)-cx)/rx)**1.6,0,1);L=root*cd*(.35+1.1*sl)
    for k in range(root,0,-1):
        q=np.zeros((H+P,W),bool);q[k:k+H]=m;q&=(k<L)[None,:];out[q,:3]=(rk*(1.3-1.1*k/root)*np.array([1.05,.95,1.0]))[q];out[q,3]=255
    q=np.zeros((H+P,W),bool);q[:H]=m;out[:H][m,:3]=img[m];out[q,3]=255
    e=q&~np.roll(q,-1,0);out[e,:3]=out[e,:3]*.45+np.array([150,110,90])*.55
    ys,xs=np.nonzero(out[...,3]);out=out[ys.min():ys.max()+1,xs.min():xs.max()+1];out[...,:3]*=lum;im=Image.fromarray(np.clip(out,0,255).astype(np.uint8),'RGBA')
    if sc!=1:im=im.resize((max(1,int(im.width*sc)),max(1,int(im.height*sc))),3)
    if ang:im=im.rotate(ang,2,True)
    a=np.array(im);a[...,3]=np.where(a[...,3]>127,255,0);return a
def chunks(c,n,sd,y0,y1,smin,smax,lum=1.,av=None):# дрібні уламки
    r=R(sd)
    for i in range(n):
        s=r.uniform(smin,smax);x=int(r.uniform(-5,W));y=int(r.uniform(y0,y1));k=int(s*2.4)+4;yy,xx=np.mgrid[0:k,0:k].astype(float);a=np.sort(r.uniform(0,6.28,7));q=Image.new('L',(k,k));ImageDraw.Draw(q).polygon([(k/2+np.cos(t)*s*r.uniform(.7,1.1),k/2+np.sin(t)*s*.75*r.uniform(.7,1.1)) for t in a],fill=255);m=np.array(q)>0
        sh=np.clip(1.5-(yy+xx*.35)/k*1.25,.25,1.5);o=np.zeros((k,k,4));o[...,:3]=np.array([96,72,68])*sh[...,None]*lum*r.uniform(.7,1.1);o[...,3]=m*255;c=over(c,o,x,y)
    return c
def glow(c,m,col,core,r=(9,3)):g=blur(m,r[0])*1.5+blur(m,r[1])*.8;c=c+np.array(col,float)*np.clip(g,0,1)[...,None];return lay(c,core,np.clip(m,0,1))
def vig(c,x=.5,y=.5,k=.75):yy,xx=np.mgrid[0:H,0:W];d=np.hypot(xx/W-x,(yy/H-y)*.8);return c*np.clip(1.25-d*d*2.6*k-d*.35,.12,1.2)[...,None]
def sav(n,c):Image.fromarray(dith(c)).save(f'/tmp/f{n}.png')
def rgba(n,c):o=c.copy();o[...,:3]=dith(c[...,:3]);Image.fromarray(o.astype(np.uint8),'RGBA').save(f'/tmp/f{n}.png')
def add(n,m,col,core):# шар сяйва для 'lighter'
    g=np.clip(blur(m,8)*1.4+blur(m,3)*.7,0,1);Image.fromarray(dith(np.array(col,float)*g[...,None]+np.array(core,float)*np.clip(m,0,1)[...,None])).save(f'/tmp/f{n}.png')
HOT=(255,92,48);CORE=(255,214,160)
def f1():
    g=nat('wa.png');b=np.array(Image.fromarray(g.astype(np.uint8)).crop((200,40,640,288)).resize((W,H),1)).astype(float)
    l=b.mean(2,keepdims=True);b=(l*.45+b*.55)*np.array([.60,.40,.42]);yy,xx=np.mgrid[0:H,0:W]
    p=np.clip(1.25-np.hypot((xx-330)/330,(yy-215)/165),0,1);b*=(.28+1.05*p)[...,None]
    u=(xx-325)*.94-(yy-205)*.34;w_=(xx-325)*.34+(yy-205)*.94;pool=np.clip((1.05-np.hypot(u/255,w_/74)+(vn(3,W,H,40)-.5)*.9)*4,0,1);b=lay(b,(44,4,10),pool*.86);sp=(vn(8,W,H,18)>.60)&(pool>.6);b[sp]=b[sp]*.6+np.array([120,22,26])*.4
    m=np.maximum(crack(325,206,10,330,15,w=4.6),crack(330,214,8,130,6,w=2.2)*.8);b=lay(b,(10,2,6),np.clip(blur(m,1.6)*2.2,0,1));b2=glow(b,m,HOT,CORE)
    k=Image.open('/tmp/k1.png').convert('RGBA');bb=k.getbbox();k=k.crop(bb);s=560/k.width;k=k.resize((560,int(k.height*s)),1);k=np.array(k);k[...,3]=np.where(k[...,3]>110,255,0)
    sh=np.zeros((H,W));kx,ky=48,292-k.shape[0]+6;al=k[...,3]/255.;h=al.shape[0];
    for q,o in((14,1.),(8,1.)):sh[ky+q:ky+q+h,kx+2:kx+562]=np.maximum(sh[ky+q:ky+q+h,kx+2:kx+562],al*o)# лежить: тінь одразу під тілом
    b2=lay(b2,(8,2,6),np.clip(blur(sh,5)*1.15,0,.88))
    c=k.astype(float);c[...,:3]*=np.array([1.12,1.0,1.02])*(.80+.5*np.linspace(0,1,560))[None,:,None];r=(k[...,3]>0);rim=r&~np.roll(r,1,0);c[rim,:3]=c[rim,:3]*.5+np.array([255,150,110])*.5
    dark=r&(~np.roll(r,-1,0)|~np.roll(r,-1,1)|~np.roll(r,1,1));c[dark&~rim,:3]*=.35
    b2=over(b2,c,kx,ky);sav('1',vig(b2,.52,.6,.8));q=m.copy();a=np.zeros((H,W));a[ky:ky+h,kx:kx+560]=al;add('1g',q*(1-a),HOT,CORE)
def f2():
    g=nat('w1.png');g=g*np.array([.95,.82,.80]);r=R(12);S=[];F=[]
    for j in range(6):
        for i in range(8):x=i*92+r.uniform(-34,34)+(j%2)*50-20;y=j*72+r.uniform(-24,24);S.append((x,y));d=np.hypot(x-640,(y-0)*1.6);F.append(r.choice([0,0,5,10]) if d>520 else r.choice([4,10,18,30]) if d>400 else r.uniform(24,90) if d>290 and r.rand()<.8 else 999)
    v=void(4,(14,5,14),(74,20,30),(255,90,40),560,40,230);c,A=shatter(g,S,F,11,34,6,v)
    # великий пролом праворуч: гриземо прямі зрізи, вузькі щілини не чіпаємо
    F_=lambda m,k,f:np.array(Image.fromarray(np.pad((m*255).astype(np.uint8),20,mode='edge')).filter(f(k)))[20:-20,20:-20]>0
    big=F_(F_(A<.5,13,ImageFilter.MinFilter),13,ImageFilter.MaxFilter);big[:, :230]=False;N_=np.clip((vn(91,W,H,11,3)-.33)*34+(vn(92,W,H,4,2)-.45)*12,0,17)
    for k in range(1,18):
        q=F_(big,2*k+1,ImageFilter.MaxFilter)&(N_>=k)&(A>.5);c[q]=v[q];A[q]=0
    c=chunks(c,46,5,-10,260,2,8,.9);m=crack(640,-6,7,560,9,w=3.2,a0=1.75,a1=3.0)*A;c=lay(c,(8,2,6),np.clip(blur(m,1.2)*1.6,0,1));c=glow(c,m,HOT,CORE,(7,2));gl=blur(1-A,16);c+=np.array([120,34,20])*(gl*A*.8)[...,None]
    sav('2',vig(c,.55,.45,.8));add('2g',m,HOT,CORE)
def f3():
    v=void(21,(10,5,16),(66,20,40),(255,110,60),330,96,250);c=v
    for k,(f,cx,cy,x,y,sc,an,l) in enumerate((('w5.png',300,150,300,64,.30,7,.62),('wa.png',420,130,470,40,.26,-9,.6),('w1.png',320,150,90,66,.34,-6,.62))):
        c=over(c,island(nat(f),cx,cy,205,105,30+k,170,an,l,sc),x,y)
    c=chunks(c,40,8,-10,330,1.5,5,.7);c=lay(c,(120,44,44),np.clip(vn(5,W,H,120)-.42,0,1)*.7);sav('3',vig(c,.5,.42,.7))
    rgba('3a',island(nat('w2.png'),330,150,250,112,41,230,10,.82,.60));rgba('3b',island(nat('w4.png'),290,170,240,120,44,230,-12,.88,.62));rgba('3c',island(nat('w3.png'),330,190,230,112,47,210,5,.78,.50))
def f4():
    c=void(33,(9,5,16),(58,18,40),(255,120,70),330,150,240);yy,xx=np.mgrid[0:H,0:W]
    for k,(f,cx,cy,x,y,sc,an,l) in enumerate((('w1.png',320,150,264,62,.30,5,.72),('w2.png',330,150,74,70,.24,-14,.6),('w4.png',300,160,474,64,.25,16,.6),('w3.png',330,190,150,164,.20,24,.5),('w5.png',300,150,446,166,.18,-22,.5))):
        c=over(c,island(nat(f),cx,cy,200,105,60+k,190,an,l,sc),x,y)
    c=chunks(c,90,4,-10,300,1,4.5,.7);r=R(3)
    for i in range(16):# сліди падіння
        x=int(r.uniform(60,580));y=int(r.uniform(-20,160));L=int(r.uniform(40,120));a=np.linspace(.0,.34,L);z=slice(max(0,y),min(H,y+L));c[z,x]=c[z,x]*(1-a[:z.stop-z.start,None])+np.array([255,170,120])*a[:z.stop-z.start,None]
    sav('4',vig(c,.5,.45,.7))
    g=nat('wa.png')*np.array([.62,.46,.50]);q=island(g,360,150,225,98,71,170,0,1.,1.45);print(q.shape);rgba('4a',q)
def fpack():
    import io,base64,json
    o={};
    for k,q in(('1',86),('1g',60),('2',80),('2g',60),('3',74),('3a',80),('3b',80),('3c',80),('4',74),('4a',80)):
        im=Image.open(f'/tmp/f{k}.png')
        if k=='4a':im=im.crop((0,0,im.width,min(im.height,200)))
        b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6,alpha_quality=80);o[k]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode();print(k,im.size,len(b.getvalue()))
    s='fzPic('+json.dumps(o,separators=(',',':'))+');';open('/home/claude/bloodgem/boss/fin.js','w').write(s);print(len(s))
if __name__=='__main__':
    for a in sys.argv[1:]:globals()['f'+a]()
