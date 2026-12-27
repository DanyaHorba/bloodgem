// Зарості сходяться: T 0 прохід відкритий, 1 колюча стіна зімкнулася
#include "cin.h"
#include "flora.h"
static float ter(float x,float z){return fbm(v(x*.2f,5,z*.2f),4)*.6f+.03f*x*x;}
#define NV 22
static V VP[NV][5];static float VR[NV];
static void path(void){for(int i=0;i<NV;i++){float s=i&1?1:-1;float z=6.2f+h1(i)*4.2f,cl_=ss(h1(i+90)*.35f,.65f+h1(i+91)*.35f,T);float x0=s*(2.7f+h1(i+3)*1.6f),y0=(i%3==0)?4.6f+h1(i+5)*1.4f:-.4f;float y4=.5f+h1(i+7)*3.3f;float x4=s*mix(2.0f+h1(i+9)*.8f,-1.2f-h1(i+9)*1.5f,cl_);for(int k=0;k<5;k++){float u=k/4.f;VP[i][k]=v(mix(x0,x4,powf(u,1.25f))+.35f*sinf(u*5+i)*u,mix(y0,y4,u)+(.8f*sinf(u*PI))*(i%3==0?-.4f:1)*(.5f+h1(i+11)),z+.55f*sinf(u*4+i*2)*u-.8f*cl_*u*h1(i+13));}VR[i]=.085f+h1(i+15)*.13f;}}
static H map(V p){H h={1e9,0};int o;U(&h,(p.y-ter(p.x,p.z))*.7f,1);
 for(int i=0;i<NV;i++){float dm=1e9;V cc=v(0,0,0);float tt=0;for(int k=0;k<4;k++){V a=VP[i][k],b=VP[i][k+1],ab=sub(b,a);float t=cl(dot(sub(p,a),ab)/(dot(ab,ab)+1e-6f),0,1);V c=add(a,mul(ab,t));float r=VR[i]*(1-.8f*(k+t)/4);float d=len(sub(p,c))-r;if(d<dm){dm=d;cc=c;tt=(k+t)/4;}}
  if(dm>.7f){U(&h,dm-.35f,FL_VINE);continue;}dm-=ns(mul(p,9))*.018f+.012f*sinf(tt*90);float d=dm;
  // колючки
  {float s=tt*15;int k=(int)floorf(s);float f=s-k-.5f;float an=h2(i,k)*TAU;V dir=norm(v(cosf(an),sinf(an)*.8f,-.6f));V tip=add(cc,mul(dir,VR[i]*(1-.8f*tt)+.20f));float th=cap(p,cc,tip,.032f,.003f)+fabsf(f)*.12f;d=mn(d,th*.8f);}U(&h,d*.62f,FL_VINE);
  if(tt>.2f){V e=VP[i][4];float R=(.18f+h1(i+17)*.20f)*ss(.2f,1,T+.3f);if(R>.05f){V q=sub(p,e);if(len(q)<R*2.2f){V n=norm(v((h1(i)-.5f)*.8f,.25f,-1));V u=norm(cross(n,v(0,1.01f,0))),w=cross(u,n);U(&h,flow(v(dot(q,u),dot(q,n),dot(q,w)),R,.9f,5,i*1.3f,&o),o);}else U(&h,len(q)-R*1.6f,FL_PET);}}
  // листя
  {float s=tt*8;int k=(int)floorf(s);V q=sub(p,add(cc,v(0,-.10f,-.10f)));float an=h2(i+40,k)*TAU;q=rz(ry(q,an),.6f);U(&h,mx(ell(q,v(.17f,.02f,.085f))*.5f,fabsf(s-k-.5f)*.3f-.12f),FL_LEAF);}}
 // темні стовбури по боках
 for(int i=0;i<6;i++){V q=sub(p,v((i&1?1:-1)*(3.9f+(i>>1)*.9f),-.5f,6.5f+(i>>1)*4));float b=sqrtf(q.x*q.x+q.z*q.z)-2.3f;if(b>.4f)U(&h,b,FL_BARK);else U(&h,ftree(q,.55f,(i&1?-.05f:.05f),i*3+1),FL_BARK);}
 return h;}
static M mat(V p,V n,int id){M m={v(.1f,.1f,.1f),0,10,{0,0,0},0,0};if(flmat(p,n,id,&m)){if(id==FL_VINE){float cr=ss(.78f,.93f,rid(mul(p,1.9f),3));m.e=mul(v(1.6f,.45f,.06f),cr*.5f);m.ep=1;}return m;}float k=fbm(mul(p,1.8f),4);m.a=mixv(v(.050f,.026f,.018f),v(.16f,.060f,.024f),ss(-.4f,.7f,k+ns(mul(p,6))*.5f));return m;}
static V sky(V d){float s=expf(-powf((d.x-.02f)*3.2f,2)-powf((d.y-.02f)*3.6f,2));return add(mul(v(.40f,.15f,.06f),.35f+.7f*(.3f+fbm(v(d.x*4,d.y*6,2),4))),mul(v(.55f,.66f,.30f),s*(1-.85f*T)));}
static float fog(V p){return .020f*(1+fbm(v(p.x*.4f,p.y*.5f,p.z*.4f),3)*1.5f);}
static void setup(void){path();C.ro=v(0,1.75f,-.2f);C.ta=v(.05f,1.9f,8);C.fov=.80f;C.tmax=40;C.fogmax=26;C.giD=5;C.steps=170;C.np=2;C.nl=4;C.l[0]=(L){0,v(.4f,3.2f,17),1.f,mul(v(1.f,.72f,.32f),mix(120,22,T)),0,1.0f};C.l[1]=(L){0,v(-2.6f,4.8f,3.2f),.5f,mul(v(.8f,.42f,.26f),9),0,.2f};C.l[2]=(L){0,v(2.2f,.9f,5.6f),.2f,mul(v(1,.36f,.07f),2.6f),1,.7f};C.l[3]=(L){0,v(-1.8f,2.6f,8.4f),.2f,mul(v(1,.36f,.07f),2.6f),1,.7f};FOGA=v(.014f,.008f,.005f);}
