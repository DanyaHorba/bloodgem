// Той, хто розсилає камені: з темряви видно лише руку
#include "cin.h"
static V GM[4]={{-.62f,.42f,.05f},{.08f,.50f,-.22f},{.62f,.36f,.12f},{-1.65f,-1.05f,-.45f}};
static const float GCc[4][3]={{1,.055f,.09f},{.10f,.32f,1},{.62f,.12f,1},{1,.055f,.09f}};
static V GP(int i){V g=GM[i];if(i==3){g.y=mix(1.05f,-2.9f,T*T);g.x-=.12f*T;g.z=-.45f;}else g.y+=.03f*sinf(A*TAU+i*2);return g;}
static float gem(V p,int i){V q=ry(rz(sub(p,GP(i)),i*.7f+.2f+(i==3?T*3:0)),i*1.1f+.4f+A*0);V a=v(fabsf(q.x),fabsf(q.y),fabsf(q.z));float d=(a.y*.58f+a.x*.70f+a.z*.41f)-.21f;d=mx(d,(a.y*.58f+a.z*.81f)-.21f);d=mx(d,a.x*.94f+a.z*.34f-.185f);return mx(d,a.y-.24f);}
static float fing(V p,V a,V b,V c,V d,float r){float w=.10f*sinf(A*TAU+a.z*3.f);c.x+=w;d.x+=w*2.6f;d.y-=fabsf(w)*.8f;float e=cap(p,a,b,r,r*.86f);e=smin(e,cap(p,b,c,r*.82f,r*.62f),.05f);e=smin(e,cap(p,c,d,r*.60f,.012f),.03f);e=smin(e,len(sub(p,b))-r*1.12f,.05f);e=smin(e,len(sub(p,c))-r*.86f,.04f);return e;}
static H map(V p){H h={1e9,0};float b=len(sub(p,v(.4f,.2f,.1f)))-3.4f;if(b>1)U(&h,b,1);else{
  float d=ell(rz(sub(p,v(.05f,-.10f,.05f)),.06f),v(1.05f,.33f,.78f));d=smax(d,-ell(sub(p,v(-.02f,.42f,-.05f)),v(.80f,.42f,.56f)),.22f);
  d=smin(d,cap(p,v(.8f,-.12f,.2f),v(2.0f,-.45f,.75f),.34f,.30f),.25f);d=smin(d,cap(p,v(2.0f,-.45f,.75f),v(4.6f,-.9f,2.4f),.30f,.55f),.2f);
  d=smin(d,fing(p,v(-.75f,-.12f,-.42f),v(-1.40f,.02f,-.72f),v(-1.78f,.36f,-.76f),v(-1.86f,.86f,-.64f),.175f),.14f);d=smin(d,fing(p,v(-.90f,-.10f,-.02f),v(-1.66f,.08f,-.12f),v(-2.08f,.46f,-.10f),v(-2.12f,1.02f,-.02f),.185f),.14f);d=smin(d,fing(p,v(-.82f,-.08f,.36f),v(-1.52f,.12f,.48f),v(-1.92f,.52f,.50f),v(-1.94f,1.05f,.50f),.18f),.14f);d=smin(d,fing(p,v(-.55f,-.06f,.62f),v(-1.12f,.16f,.98f),v(-1.40f,.52f,1.02f),v(-1.38f,.96f,.98f),.15f),.14f);d=smin(d,fing(p,v(.30f,-.05f,-.55f),v(-.02f,.12f,-1.12f),v(-.34f,.46f,-1.22f),v(-.52f,.92f,-1.08f),.19f),.16f);
  float g=rid(v(p.x*1.6f,p.y*3.2f,p.z*3.2f),5);d-=(g-.5f)*.13f+fbm(mul(p,9),2)*.022f;U(&h,d*.62f,1);
  // мох і корінці звисають
  for(int i=0;i<9;i++){V a=v(-.7f+i*.42f,-.34f-.05f*i*.5f,-.1f+.10f*i+(h1(i)-.5f)*.5f),e=add(a,v((h1(i+2)-.5f)*.25f,-.45f-h1(i+4)*.75f,(h1(i+6)-.5f)*.2f));U(&h,(cap(p,a,e,.035f,.006f)-ns(mul(p,8))*.015f)*.6f,3);}}
 for(int i=0;i<4;i++)if(i<3||T>=0)U(&h,gem(p,i)*.85f,4+i);return h;}
static M mat(V p,V n,int id){M m={v(.1f,.1f,.1f),0,10,{0,0,0},0,0};float g=rid(v(p.x*1.6f,p.y*3.2f,p.z*3.2f),5),k=fbm(mul(p,4),4);if(id==1){m.a=mixv(v(.035f,.030f,.022f),v(.155f,.130f,.085f),ss(.35f,.85f,g));m.a=mixv(m.a,v(.045f,.070f,.024f),ss(.02f,.35f,k+n.y*.15f)*.7f);m.sp=.25f;m.gl=18;}if(id==3)m.a=v(.05f,.065f,.03f);if(id>3){int i=id-4;V q=sub(p,GP(i));float vv=rid(mul(q,8),3);m.a=mul(v(GCc[i][0],GCc[i][1],GCc[i][2]),.20f);m.sp=2.2f;m.gl=130;m.e=mul(v(GCc[i][0],GCc[i][1],GCc[i][2]),.55f+1.9f*vv*vv*ss(.26f,.05f,len(q))+.5f*mx(n.y,0));m.ep=1;}return m;}
static V sky(V d){float s=expf(-powf((d.x+.10f)*2.4f,2)-powf((d.y-.05f)*3.2f,2));return mul(v(.030f,.036f,.030f),s*(1+fbm(v(d.x*5,d.y*7,1),4)*1.3f));}static float fog(V p){return .035f*(1+fbm(v(p.x*.7f,p.y*.8f,p.z*.7f),3)*1.6f);}
static void setup(void){C.ro=v(-.9f,1.15f,-5.6f);C.ta=v(-.25f,.10f,0);C.fov=.70f;C.tmax=16;C.fogmax=10;C.giD=3;C.np=2;C.nl=6;C.l[0]=(L){0,v(1.8f,3.4f,3.6f),.4f,mul(v(.50f,.66f,.62f),17),0,.6f};for(int i=0;i<4;i++)C.l[1+i]=(L){0,add(GP(i),v(0,.12f,-.30f)),.14f,mul(v(GCc[i][0],GCc[i][1],GCc[i][2]),.85f),1,1.0f};C.l[5]=(L){0,v(-4,1.2f,-3.2f),.4f,mul(v(.5f,.42f,.3f),2.2f),0,0};}
