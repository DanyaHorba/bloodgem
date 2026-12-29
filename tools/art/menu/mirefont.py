# Кирилиця для Metal Mania (OFL): літери зібрані з рідних штрихів шрифту. python3 mirefont.py старий.woff2 новий.woff2, далі base64 у src/font.css (Mire)
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen
import pathops as P
f=TTFont(sys.argv[1]);gs=f.getGlyphSet();cm=f.getBestCmap()
def G(ch):
    p=P.Path();gs[cm[ord(ch)]].draw(p.getPen(glyphSet=gs));p.simplify();return p
def T(p,a=1,b=0,c=0,d=1,e=0,g=0):
    q=P.Path();pen=q.getPen()
    from fontTools.pens.transformPen import TransformPen
    p.draw(TransformPen(pen,(a,b,c,d,e,g)));q.simplify();return q
def U(*a):
    r=P.Path();P.union([],r.getPen()) if 0 else None
    r=a[0]
    for x in a[1:]:r=P.op(r,x,P.PathOp.UNION)
    return r
def box(x0,y0,x1,y1,sk=0):
    r=P.Path();n=r.getPen();n.moveTo((x0,y0));n.lineTo((x0+sk,y1));n.lineTo((x1+sk,y1));n.lineTo((x1,y0));n.closePath();return r
I_=lambda a,b:P.op(a,b,P.PathOp.INTERSECTION)
D_=lambda a,b:P.op(a,b,P.PathOp.DIFFERENCE)
mv=lambda p,x,y=0:T(p,e=x,g=y)
B=lambda p:p.bounds
def make(low):
    g=(lambda c:G(c.lower())) if low else G
    k=.8 if low else 1;H=B(g('I'))[3];fh=lambda p:T(p,a=-1,e=B(p)[0]+B(p)[2]);fv=lambda p:T(p,d=-1,g=H)
    n=30*k
    at=lambda p,x:mv(p,x-B(p)[0])            # ліва межа в x
    st=at(g('I'),0);sw=B(st)[2]
    t=g('T');bar=I_(t,box(-999,H*.80,2000,H*1.3))   # верхня перекладина з Т
    def top(w):
        b=B(bar);return T(bar,a=w/(b[2]-b[0]),e=-b[0]*w/(b[2]-b[0]))
    hy=G('-');hb=B(hy)
    def dash(x0,x1,y,h=1):
        return T(hy,a=(x1-x0)/(hb[2]-hb[0]),d=k*h,e=x0-hb[0]*(x1-x0)/(hb[2]-hb[0]),g=y-(hb[1]+hb[3])/2*k*h)
    R={}
    L=g('L');ge=at(fv(L),0);R['Г']=ge
    b=g('B');bl=at(I_(b,box(-99,-99,999,H*.555)),0)
    soft=U(st,bl);R['Ь']=soft
    R['Б']=U(soft,I_(ge,box(-99,H*.7,999,H*1.5)))
    R['Ь']=soft;q=B(soft)
    R['Ы']=U(soft,mv(at(fh(g('I')),0),q[2]+34*k))
    tk=I_(ge,box(-99,H*.72,sw*.6,H*1.5));R['Ъ']=mv(U(soft,at(T(I_(fh(ge),box(-999,H*.76,2000,H*1.5)),a=.62),-170*k)),170*k)
    v=T(at(fv(g('V')),0),a=1.06);R['Л']=v;v=T(v,a=1.08);vb=B(v)
    lo=fv(top(vb[2]+110*k));R['Д']=mv(U(v,mv(lo,-55*k,0)),55*k)
    K=g('K');Kb=B(K);arm=I_(K,box(sw*.80+Kb[0],-400,2000,2000));aw=B(arm);arm=at(arm,0);aw=B(arm)[2]
    arm=T(arm,a=.86);aw*=.86
    R['Ж']=U(at(fh(arm),0),mv(st,aw-sw*.28),mv(arm,aw+sw*.44))
    R['З']=at(T(G('3'),a=k,d=k*H/(745*k)) if low else G('3'),0)
    N=at(fh(g('N')),0);R['И']=N
    br=T(I_(G('('),box(-99,150,999,600)),a=0,b=-.0,c=0,d=1) if 0 else G('(');pb=B(br)
    cx,cy=(pb[0]+pb[2])/2,(pb[1]+pb[3])/2;s=.30*k
    br=T(br,a=0,b=s*1.0,c=-s,d=0,e=cy*s,g=-cx*s)   # дужка, покладена набік
    R['Й']=U(N,mv(br,(B(N)[2])/2-(B(br)[0]+B(br)[2])/2,H*1.12-(B(br)[1]+B(br)[3])/2))
    sT=I_(st,box(-99,-99,999,H*.9));sT=U(D_(st,box(sw*.80,H*.55,999,999)),box(sw*.2,H*.5,sw*.80,H*.9));sB=fv(sT)
    w=(540 if low else 520)*k;R['П']=U(sT,mv(at(fh(sT),0),w-B(sT)[2]),mv(top(w+30*k),-15*k))
    fl=U(sB,mv(at(fh(sB),0),w-B(sB)[2]),fv(mv(top(w+30*k),-15*k)))
    R['Ц']=U(fl,at(T(I_(g('I'),box(-99,-99,999,H*.36)),a=.62,g=-H*.23),w-sw*.42))
    w3=(790 if low else 760)*k;sM=U(I_(st,box(-99,H*.5,999,999)),box(sw*.2,H*.05,sw*.82,H*.55));sh=U(sB,mv(sM,(w3-sw)/2),mv(at(fh(sB),0),w3-B(sB)[2]),fv(mv(top(w3+30*k),-15*k)));R['Ш']=sh
    R['Щ']=U(sh,at(T(I_(g('I'),box(-99,-99,999,H*.36)),a=.62,g=-H*.23),w3-sw*.42))
    o=g('O');ob=B(o);o0=at(o,0);ow=ob[2]-ob[0]
    fo=T(o0,a=1.12,d=.66,g=H*.17);R['Ф']=U(fo,mv(T(g('I'),d=1.12,g=-H*.06),ow*.56-sw/2))
    u=at(g('U'),0);ub=B(u);ch=T(u,d=.56,g=H*.44);rs=at(fh(g('I')),0);R['Ч']=U(ch,mv(rs,B(ch)[2]-sw))
    R['Ю']=U(st,dash(sw*.7,sw+110*k,H*.47,1.15),mv(o0,sw+66*k))
    R['Я']=at(fh(g('R')),0)
    c=at(g('C'),0);cb=B(c);e_=U(c,dash(sw*.6,cb[2]*.72,H*.48,1.1));R['Є']=e_;R['Э']=at(fh(e_),0)
    gb=B(ge);R['Ґ']=U(ge,at(T(I_(g('I'),box(-99,H*.55,999,2000)),a=.62,g=H*.17),gb[2]-sw*.75))
    R['У']=at(g('Y'),0)
    same=dict(zip('АВЕІКМНОРСТХ','ABEIKMHOPCTX'))
    pos={x:gs[cm[ord(y.lower() if low else y)]].width for x,y in same.items()}
    return R,same,pos,n,sw
go=f.getGlyphOrder()[:]
new={}
for low in(0,1):
    R,same,pos,n,sw=make(low)
    for ch,p in R.items():
        c=ch.lower() if low else ch;nm='uni%04X'%ord(c)
        b=B(p);p=mv(p,n*.5);wd=b[2]+n
        if ch in 'ГҐ':wd=b[2]*.80+n*.4
        if ch in 'ЦЩ':wd=b[2]+n*.2
        if ch in 'ЛДЖ':wd=b[2]+n*.3
        if ch=='У':p=mv(p,-60*(.8 if low else 1));wd=b[2]*.82
        if ch in 'И Й':wd=b[2]+n
        if ch=='Я':wd=b[2]*.93+n*.6
        pen=TTGlyphPen(None);p.draw(Cu2QuPen(pen,1.0) if 0 else pen);new[nm]=(pen.glyph(),int(wd),ord(c))
    for ch,l in same.items():
        c=ch.lower() if low else ch
        for t in f['cmap'].tables:
            if t.isUnicode():t.cmap[ord(c)]=cm[ord(l.lower() if low else l)]
for c,l in(('Ї','Ï'),('ї','ï'),('Ё','Ë'),('ё','ë'),('ʼ',"'"),('’',"'")):
    if ord(l) in cm:
        for t in f['cmap'].tables:
            if t.isUnicode():t.cmap[ord(c)]=cm[ord(l)]
    else:print('нема',l)
for nm,(gl,wd,cp) in new.items():
    go.append(nm);f['glyf'].glyphs[nm]=gl;f['hmtx'].metrics[nm]=(wd,0)
    for t in f['cmap'].tables:
        if t.isUnicode():t.cmap[cp]=nm
f.setGlyphOrder(go);f['glyf'].glyphOrder=go
for nm in new:f['glyf'][nm].recalcBounds(f['glyf']);f['hmtx'].metrics[nm]=(new[nm][1],f['glyf'][nm].xMin)
f['post'].formatType=3.0
for n in f['name'].names:
    if n.nameID in(1,3,4,6,16):n.string='Vesperith Mire'.replace(' ','' if n.nameID==6 else ' ')
f.flavor='woff2';f.save(sys.argv[2]);print('ok',len(go))
