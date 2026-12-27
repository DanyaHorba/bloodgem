// Око, що розплющується під землею. T: 0 заплющене, 1 розплющене
#include "cin.h"
static float OU,OL; // наскільки підняті верхня й опущена нижня повіки
static float skin(V p,float*wr){float x=p.x,y=p.y-.05f*x*0;float a=sqrtf(x*x*.42f+y*y*1.5f);float brow=.62f*expf(-powf((y-.74f-.16f*x)/.30f,2))*ss(-1.5f,-.2f,x);float cheek=.30f*expf(-powf((y+.86f-.12f*x)/.34f,2));
 float sock=-.40f*expf(-a*a*2.6f);float w=sinf((a+ns(v(x*2.2f,y*2.2f,4))*.10f)*30)*.016f*ss(1.15f,.55f,a);*wr=w;float gr=rid(v(x*1.9f+y*.5f,y*3.6f,2),5);
 return -(.10f+brow+cheek+sock)+w-(gr-.55f)*.17f-fbm(v(x*13,y*13,3),2)*.02f;}
static H map(V p){H h={1e9,0};float w;float z=skin(p,&w);U(&h,(p.z-z)*-.5f>0?(z-p.z)*.5f:(z-p.z)*.5f,1);
 V e=sub(p,v(0,0,.13f));float r=len(e);U(&h,(r-.50f)*.95f,2);
 // повіки: дві товсті складки навколо кулі, між ними мигдалина
 float X=e.x/.62f,al=mx(0,1-X*X);float n1=ns(v(e.x*6,1,2))*.018f;float up=.035f+.34f*OU*powf(al,.72f)*(1+.18f*X)-.06f*X+n1,lo=-.035f-.17f*OL*powf(al,.9f)-.06f*X+n1*.6f;
 float sh=r-.565f-rid(v(e.x*4,e.y*9,e.z*4),3)*.022f;float c1=smax(sh,up-e.y,.035f),c2=smax(sh,e.y-lo+.005f,.035f);float fold=fabsf(e.y-up-.115f)-.014f;c1=smax(c1,-(fabsf(e.y-up-.12f-.05f*OU)-.004f)*.9f-.0f+0*fold,.03f);float d=mn(c1,c2);d=smin(d,h.id==1?h.d:1e9f,.10f);
 if(d<h.d||1){H k={1e9,0};U(&k,(r-.50f)*.95f,2);U(&k,d*.6f,1);h=k;}
 // коріння лежить на лиці, око обминає
 for(int i=0;i<6;i++){float s=i<3?-1:1;float o=.78f+(i%3)*.33f;V c=p;float t=c.y*.5f+.5f;float cx=s*(o+.10f*sinf(c.y*3.1f+i*2)+.12f*ns(v(c.y*2.3f,i*5.f,1)))+c.y*.16f*(i&1?1:-1);float ww;float zz=skin(v(cx,c.y,0),&ww);float rr=.060f*(.6f+h1(i+4)*.8f)*(1+.25f*ns(v(c.y*5,i,2)));U(&h,(len(v(c.x-cx,0,c.z-zz+.02f))-rr)*.5f,3);}
 // грудки землі
 {float cs=.17f;int a=(int)floorf(p.x/cs),b=(int)floorf(p.y/cs);if(h2(a,b)>.62f&&sqrtf(powf((a+.5f)*cs/.62f,2)+powf((b+.5f)*cs/.42f,2))>1.1f){float xx=(a+.3f+h2(a+3,b)*.4f)*cs,yy=(b+.3f+h2(a,b+3)*.4f)*cs,ww;float zz=skin(v(xx,yy,0),&ww);U(&h,(len(sub(p,v(xx,yy,zz)))-.018f-.035f*h2(a+7,b)-ns(mul(p,22))*.010f)*.5f,4);}}
 return h;}
static M mat(V p,V n,int id){M m={v(.1f,.1f,.1f),0,10,{0,0,0},0,0};float k=fbm(mul(p,6),4),g=rid(v(p.x*1.9f+p.y*.5f,p.y*3.6f,2),5);if(id==1){m.a=mixv(v(.030f,.027f,.020f),v(.135f,.120f,.080f),ss(.35f,.85f,g+k*.2f));m.a=mixv(m.a,v(.045f,.066f,.024f),ss(.10f,.42f,k+n.y*.35f)*.75f);V e=sub(p,v(0,0,.13f));m.a=mixv(m.a,v(.16f,.055f,.035f),ss(.58f,.50f,len(e))*.8f);m.sp=.35f;m.gl=22;}
 if(id==2){V u=ry(norm(sub(p,v(0,0,.13f))),-A*.34f);float yy=u.y-.05f,xx=u.x;float rr=sqrtf(xx*xx+yy*yy),a=atan2f(yy,xx);float ir=ss(.47f,.40f,rr);float pu=ss(.050f,.085f,fabsf(xx)+yy*yy*.32f);float f=rid(v(cosf(a)*5,sinf(a)*5,rr*2.2f),4),f2=ns(v(a*14,rr*3,1));float ring=ss(.13f,.24f,rr)*.55f+.45f;V c=mixv(v(.95f,.46f,.07f),v(.34f,.30f,.05f),ss(.16f,.42f,rr));float br=ir*pu*ring*(.25f+1.05f*f*f+.25f*f2);float vn=ss(.80f,.93f,rid(v(u.x*4.2f,u.y*4.2f,6),4));m.a=mixv(v(.24f,.20f,.12f),v(.20f,.03f,.02f),vn);m.a=mixv(m.a,mul(c,.35f*pu),ir);m.sp=.35f;m.gl=300;m.e=mul(c,br*1.5f);m.ep=1;}
 if(id==3)m.a=mul(v(.115f,.080f,.050f),.7f+.7f*ns(v(p.x*12,p.y*4,p.z*12)));if(id==4)m.a=v(.060f,.045f,.034f);return m;}
static V sky(V d){return v(.010f,.012f,.018f);}static float fog(V p){return .03f;}
static void setup(void){OU=ss(0,1,T);OL=ss(.25f,1,T);C.ro=v(.10f,.05f,-3.3f);C.ta=v(.05f,.04f,0);C.fov=.50f;C.roll=-.10f;C.tmax=9;C.fogmax=3.4f;C.giD=1.6f;C.steps=130;C.eps=.0005f;C.np=2;C.nl=3;C.l[0]=(L){0,v(-2.3f,2.1f,-1.2f),.05f,mul(v(.50f,.60f,.82f),4.6f),0,.12f};C.l[1]=(L){0,v(.02f,.0f,-1.05f),.05f,mul(v(1,.60f,.13f),.42f*OU),1,.06f};C.l[2]=(L){0,v(2.4f,-.9f,-1.3f),.15f,mul(v(.8f,.42f,.20f),1.0f),0,0};}
