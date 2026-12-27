// Далеко на півночі: у кризі горить чуже серце
#include "cin.h"
static V HP={.45f,1.75f,7.2f};
static float BT;static float hrt(V p){V q=mul(rz(p,-.22f),1/(1+.13f*BT));float d=ell(q,v(.46f,.56f,.40f));d=smin(d,ell(sub(q,v(-.24f,.22f,.02f)),v(.30f,.32f,.28f)),.16f);d=smin(d,ell(sub(q,v(.25f,.20f,0)),v(.28f,.33f,.27f)),.16f);d=smin(d,cap(q,v(0,-.2f,0),v(.05f,-.62f,0),.26f,.06f),.2f);d=smin(d,cap(q,v(-.05f,.35f,0),v(-.16f,.92f,.05f),.13f,.10f),.08f);d=smin(d,cap(q,v(.16f,.4f,.0f),v(.42f,.88f,.0f),.09f,.06f),.07f);d=smin(d,cap(q,v(-.3f,.35f,0),v(-.62f,.62f,.0f),.07f,.04f),.06f);return d;}
static float pill(V p,V c,float r,float sd){V q=sub(p,c);float a=atan2f(q.x,q.z);float n=6;float s=TAU/n;float aa=a+sd;aa=aa-floorf(aa/s+.5f)*s;float rr=sqrtf(q.x*q.x+q.z*q.z);return rr*cosf(aa)-r*(1+.10f*ns(v(q.y*.8f,sd,a)))-ns(v(p.x*3,p.y*1.2f,p.z*3))*.05f;}
static H map(V p){H h={1e9,0};float f=p.y-fbm(v(p.x*.5f,3,p.z*.5f),4)*.35f+.1f;U(&h,f*.75f,1);
 float c=mx(5.6f-len(v((p.x)*.62f,p.y*1.02f-.4f,(p.z-6)*.45f)),-9.f)+rid(mul(p,.55f),4)*1.1f-.5f;U(&h,c*.6f,2);
 // бурульки
 {float cs=.95f;int a=(int)floorf(p.x/cs),b=(int)floorf(p.z/cs);if(p.y>1.5f){float L=1.f+h2(a,b)*2.6f;V q=v(p.x-(a+.3f+h2(a+1,b)*.4f)*cs,p.y,p.z-(b+.3f+h2(a,b+1)*.4f)*cs);float top=6.2f-fabsf(p.x)*.25f;float k=cl((top-q.y)/L,0,1.2f);float r=(.17f*(1-k)+.0f)*(1+.2f*sinf(q.y*13));float d=mx(sqrtf(q.x*q.x+q.z*q.z)-r,top-L-q.y);if(h2(a+4,b)>.35f)U(&h,mn(d*.6f,.35f),3);else U(&h,.35f,3);}}
 // брила з серцем і гострі грані довкола
 float d=pill(p,HP,1.12f,-.15f);d=mx(d,p.y-3.6f+(p.x-HP.x)*.55f+(p.z-HP.z)*.3f);const float Q[6][5]={{-.95f,6.6f,.55f,2.2f,.9f},{1.95f,6.7f,.60f,2.6f,1.7f},{1.55f,8.3f,.7f,4.2f,.2f},{-.7f,8.1f,.65f,3.7f,2.4f},{-1.9f,7.4f,.42f,1.3f,.3f},{2.8f,7.6f,.45f,1.6f,1.1f}};
 for(int i=0;i<6;i++){V q=sub(p,v(Q[i][0],0,Q[i][1]));V z=rz(q,(Q[i][0]>.4f?1:-1)*.16f);float e=pill(z,v(0,0,0),Q[i][2],Q[i][4]);e=mx(e,z.y-Q[i][3]+(z.x*.8f+z.z*.5f)*(i&1?1:-1));d=mn(d,e);}
 U(&h,d*.72f,4);return h;}
static M mat(V p,V n,int id){M m={v(.1f,.1f,.1f),0,10,{0,0,0},0,0};float k=fbm(mul(p,1.6f),4);if(id==1){m.a=v(.36f,.42f,.50f);m.sp=.2f;m.gl=20;}if(id==2)m.a=mixv(v(.045f,.060f,.085f),v(.20f,.26f,.33f),ss(-.2f,.4f,k+n.y*.5f));if(id==3){m.a=v(.20f,.29f,.38f);m.sp=1.2f;m.gl=80;m.tr=.6f;}if(id==4){float cr=rid(mul(p,1.4f),4);m.a=mixv(v(.030f,.055f,.085f),v(.22f,.31f,.40f),ss(.62f,.86f,cr)*.8f+.10f);m.sp=len(v(p.x-HP.x,0,p.z-HP.z))<1.35f?.55f:1.4f;m.gl=160;m.tr=.35f;
  // серце видно крізь лід: ідемо вглиб уздовж погляду
  V rd=norm(sub(p,C.ro));rd=norm(add(rd,mul(n,-.18f)));float g=0,core=0;V q=add(p,mul(rd,.05f));for(int i=0;i<14;i++){float d=hrt(sub(q,HP));float at=expf(-i*.075f);if(d<0){V nn=norm(sub(q,HP));float vv=rid(mul(sub(q,HP),4.2f),3);core=at*(.30f+1.5f*ss(.60f,.9f,vv)+.35f*mx(0,-dot(nn,rd)));break;}g+=.030f*expf(-d*3.4f)*at;q=add(q,mul(rd,.11f));}
  float fr=.55f+.8f*ss(.55f,.8f,cr);m.e=add(mul(v(1.5f,.050f,.045f),core*(1.9f+1.5f*BT)),mul(v(1.f,.045f,.055f),g*(1.6f+2.f*BT)*fr));m.ep=1;}return m;}
static V sky(V d){return v(.02f,.03f,.05f);}static float fog(V p){return .020f*(1+fbm(v(p.x*.5f,p.y*.6f,p.z*.5f),3)*1.4f);}
static void setup(void){BT=A;C.ro=v(-.55f,1.25f,.6f);C.ta=v(.35f,1.95f,7);C.fov=.80f;C.tmax=22;C.fogmax=16;C.giD=6;C.np=2;C.nl=3;C.l[0]=(L){0,v(-1.6f,7.0f,10.5f),.8f,mul(v(.44f,.66f,1.0f),60),0,1.1f};C.l[1]=(L){0,v(.35f,1.6f,5.75f),.3f,mul(v(1,.06f,.06f),1.3f+1.5f*BT),1,1.0f};C.l[2]=(L){0,v(-3.2f,3.2f,2.2f),.5f,mul(v(.4f,.6f,.95f),6),0,.2f};}
