// Корона з осколків на камені; T: 0 осколки нарізно, 1 вона ціла і на ній проступило ім'я
#include "cin.h"
#define NS 5
static float K;
static float crn(V p,int part,float*lt){ // part: який осколок (сектор)
 float a=atan2f(p.x,p.z)/TAU;a-=floorf(a);float R=1.f+.16f*mx(p.y,0);float r=sqrtf(p.x*p.x+p.z*p.z)-R;float S=a*NS;float e=part+.5f;float da=fabsf(S-e);da=mn(da,NS-da);float edge=(da-.5f)*TAU/NS*R-ns(v(p.y*4,part*3.f,1))*.05f+.006f;
 float t=a*11;int i=(int)floorf(t);float u=t-i-.5f;float H0=.62f+.30f*((i&1)?1:0)+.08f*h1(i);float top=.30f+H0*powf(mx(0,1-fabsf(u)*2.05f),1.25f);float d=mx(fabsf(r)-.045f,mx(-.26f-p.y,p.y-top));
 d=smin(d,mx(len(v(r,p.y+.24f,0))-.075f,-9.f),.02f);d=smin(d,len(v(r,p.y-.27f,0))-.060f,.02f);if(p.y>.2f&&(i&1))d=smin(d,len(v(r,p.y-.30f-H0-.02f,u*TAU/11*R))-.075f,.03f);d=mx(d,edge);*lt=0;return d-ns(mul(p,13))*.005f;}
static V off(int i){float a=(i+.5f)/NS*TAU,q=1-K;return v(sinf(a)*.55f*q,(.06f+.16f*h1(i+2))*q,cosf(a)*.55f*q);}
static float run(V p){ // літери вигадані, наче викарбувані
 float a=atan2f(p.x,p.z)*2.9f;int i=(int)floorf(a);float x=(a-i-.5f)/2.9f*1.f,y=p.y-.01f;float d=fabsf(x+.03f)-.017f;d=mx(d,fabsf(y)-.155f);for(int k=0;k<3;k++){float s=h2(i,k)*2-1,yy=(h2(i,k+5)-.5f)*.24f,sl=(h2(i,k+9)-.5f)*1.6f;float X=x+.03f;if(s<0)X=-X;float e=mx(fabsf(y-yy-sl*X)-.017f,mx(-X,X-.10f));d=mn(d,e);}return d;}
static H map(V p){H h={1e9,0};float f=p.y+.33f-fbm(v(p.x*1.1f,2,p.z*1.1f),5)*.20f;{float b=mx(fabsf(p.x)-2.6f,fabsf(p.z-.2f)-1.9f);f=mx(f,b);}U(&h,f*.7f,1);U(&h,p.y+1.6f-fbm(v(p.x*.7f,2,p.z*.7f),3)*.4f,3);
 float b=len(p)-2.2f;if(b>.3f)U(&h,b,2);else for(int i=0;i<NS;i++){float l;V q=sub(p,off(i));float q1=1-K;if(q1>0)q=rx(q,(h1(i)-.5f)*.35f*q1),q=rz(q,(h1(i+7)-.5f)*.35f*q1);U(&h,crn(q,i,&l)*.6f,2);}
 return h;}
static M mat(V p,V n,int id){M m={v(.1f,.1f,.1f),0,10,{0,0,0},0,0};float k=fbm(mul(p,4),4);if(id==1){m.a=mixv(v(.050f,.047f,.045f),v(.14f,.130f,.115f),cl(k*1.4f+.45f,0,1));m.a=mixv(m.a,v(.045f,.070f,.028f),ss(.02f,.3f,k)*.7f);}if(id==3)m.a=v(.03f,.03f,.03f);if(id==2){float w=ss(.0f,.35f,fbm(mul(p,7),4)+.05f);m.a=mixv(v(.40f,.235f,.065f),v(.10f,.055f,.030f),w*.85f);m.sp=mix(2.0f,.35f,w);m.gl=mix(60,16,w);float r=len(v(p.x,0,p.z));if(K>.9f&&r>1.0f&&n.y<.6f){float d=run(p);float g=ss(.012f,-.004f,d);m.a=mul(m.a,1-g*.8f);m.e=mul(v(2.6f,1.05f,.20f),g);m.ep=1;}
  float a=atan2f(p.x,p.z)/TAU;a-=floorf(a);float S=a*NS;float e=fabsf(S-floorf(S+.5f))*TAU/NS;if(K>.9f){m.e=add(m.e,mul(v(1.6f,.55f,.10f),ss(.030f,.004f,e+ns(v(p.y*9,1,1))*.012f)*.8f));m.ep=1;}}return m;}
static V sky(V d){return mul(v(.06f,.075f,.10f),1+d.y);}static float fog(V p){return .02f;}
static void setup(void){K=ss(0,1,T);C.ro=v(.55f,1.55f,-3.7f);C.ta=v(.05f,.22f,0);C.fov=.66f;C.tmax=14;C.fogmax=9;C.giD=3;C.np=2;C.nl=3;C.eps=.0006f;C.l[0]=(L){0,v(-3.2f,3.6f,-1.2f),.30f,mul(v(1,.80f,.56f),17),0,.5f};C.l[1]=(L){0,v(2.6f,1.6f,2.6f),.4f,mul(v(.45f,.62f,1.f),10),0,.5f};C.l[2]=(L){0,v(.1f,.1f,-1.55f),.2f,mul(v(1,.45f,.10f),K>.9f?.35f:0),1,.5f};}
