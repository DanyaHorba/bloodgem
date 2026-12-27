// Могила за містом: скеля, відчинені двері, і той, хто мав стерегти. T: 0 лежить і дивиться на схід, 1 поклав голову й спить
#include "cin.h"
#include "sun4.h"
static float ter(float x,float z){return fbm(v(x*.35f,1,z*.35f),3)*.16f+.35f*ss(4,9,fabsf(x))*fbm(v(x*.3f,3,z*.3f),3);}
static H map(V p){H h={1e9,0};U(&h,(p.y-ter(p.x,p.z))*.75f,1);
 // скеля з вирубаним входом
 {float z=p.z-15.5f+rid(v(p.x*.13f,p.y*.10f,1),4)*4.6f-2.6f+.10f*p.y*-1+rid(v(p.x*.6f,p.y*.5f,p.z*.6f),3)*.5f;float cut=mx(fabsf(p.x)-4.7f,p.y-9.2f);float rock=smax(-z*.6f,-mx(cut,13.6f-p.z)*-1,.01f);rock=-z*.6f;float niche=mx(mx(fabsf(p.x)-4.8f,p.y-9.0f),p.z-15.8f);float d=mx(rock,-niche);U(&h,d,2);}
 {V q=sub(p,v(0,0,15.6f));float d=mx(-q.z,mx(fabsf(q.x)-5.2f,q.y-9.6f));// фасад
  d=mn(d,box(sub(q,v(0,8.3f,-.25f)),v(5.0f,.55f,.7f)));d=mn(d,box(sub(q,v(0,7.55f,-.2f)),v(4.7f,.22f,.45f)));V a=v(fabsf(q.x),q.y,q.z);
  for(int i=0;i<2;i++){V c=sub(a,v(2.35f+i*1.75f,3.75f,-.45f));float an=atan2f(c.x,c.z);float e=cyl(c,.50f-.025f*c.y+.035f*fabsf(sinf(an*5)),3.7f);e=smin(e,cyl(sub(c,v(0,3.35f,0)),.72f,.18f),.25f);e=mn(e,box(sub(c,v(0,-3.6f,0)),v(.72f,.25f,.72f)));d=mn(d,e);}
  float door=mx(mx(fabsf(q.x)-1.35f+.05f*q.y,q.y-5.6f),fabsf(q.z-3)-3.6f);float fr=mx(mx(fabsf(q.x)-1.75f+.05f*q.y,q.y-6.15f),fabsf(q.z)-.35f);d=mn(d,fr);d=mx(d,-door);
  float u=fabsf(q.x)<fabsf(q.y-3)?q.x:q.y;int r=(int)floorf(q.y/.5f),c=(int)floorf(q.x/.42f);if(q.z>-.05f&&q.z<.4f&&fabsf(q.x)>1.8f&&q.y<7.3f){float g=ns(v(c*3.3f+q.x*7,r*5.1f+q.y*7,1));d+=.03f*ss(.15f,.3f,g);}
  U(&h,(d-ns(mul(p,2))*.04f-rid(mul(p,1.4f),4)*.07f+.035f)*.72f,3);
  // стулки
  {V z=v(a.x-1.32f,q.y-2.78f,q.z+.15f);z=ry(z,-1.05f*1);float e=box(sub(z,v(.62f,0,0)),v(.62f,2.72f,.10f));e=mn(e,box(v(z.x-.62f,fabsf(fabsf(z.y)-1.3f)-.45f,z.z+.1f),v(.42f,.05f,.04f)));U(&h,(e-ns(mul(p,4))*.02f)*.8f,4);}
  // сходи всередину
  U(&h,box(sub(q,v(0,-.35f,-1.6f)),v(3.2f,.5f,.9f))*.9f,3);U(&h,box(sub(q,v(0,-.15f,-1.0f)),v(2.7f,.5f,.9f))*.9f,3);}
 // лев із царським обличчям
 {V q=sub(p,v(-2.9f,ter(-2.9f,8.6f),8.6f));float b=len(sub(q,v(0,1.7f,.6f)))-5.6f;if(b>.8f)U(&h,b,5);else{q=ry(q,.42f);q=mul(q,1/1.5f);float br=.025f*sinf(A*TAU);V e=v(fabsf(q.x),q.y,q.z);
  float d=ell(sub(q,v(0,.95f,1.35f)),v(.80f+br,.82f+br,1.75f));d=smin(d,ell(sub(e,v(.52f,.72f,2.35f)),v(.50f,.72f,.80f)),.25f);d=smin(d,ell(sub(q,v(0,1.05f,-.05f)),v(.78f,.88f,.72f)),.3f);
  d=smin(d,cap(e,v(.52f,.42f,-.2f),v(.52f,.24f,-1.95f),.30f,.22f),.18f);d=smin(d,ell(sub(e,v(.52f,.20f,-2.05f)),v(.27f,.20f,.32f)),.1f);d=smin(d,cap(e,v(.86f,.25f,2.2f),v(.90f,.18f,1.2f),.24f,.17f),.12f);d=smin(d,cap(q,v(.55f,.35f,3.0f),v(1.35f,.15f,2.1f),.12f,.09f),.1f);
  V c=T>.5f?v(0,.98f,-1.32f):v(0,2.12f,-.62f);V z=sub(q,c);z=rx(z,T>.5f?-.16f:.02f);z=rz(z,T>.5f?.10f:0);V ze=v(fabsf(z.x),z.y,z.z);if(T<.5f)d=smin(d,cap(q,v(0,1.3f,-.1f),v(0,1.95f,-.45f),.52f,.40f),.2f);else d=smin(d,cap(q,v(0,1.2f,-.1f),v(0,1.05f,-1.0f),.60f,.48f),.2f);U(&h,(d-rid(mul(q,1.8f),4)*.06f+.03f)*1.12f,5);
  float f=ell(z,v(.40f,.52f,.44f));f=smin(f,ell(sub(ze,v(.17f,-.10f,-.30f)),v(.15f,.17f,.13f)),.08f);f=smin(f,cap(z,v(0,.10f,-.42f),v(0,-.10f,-.53f),.045f,.075f),.05f);f=smin(f,cap(ze,v(.05f,.15f,-.42f),v(.27f,.16f,-.33f),.045f,.035f),.04f);f=smax(f,-ell(sub(ze,v(.155f,.055f,-.44f)),v(.10f,.05f,.075f)),.03f);f=smin(f,ell(sub(ze,v(.155f,.045f,-.375f)),v(.082f,.040f,.06f)),.015f);f=smin(f,cap(ze,v(0,-.215f,-.455f),v(.10f,-.215f,-.42f),.035f,.02f),.025f);f=smax(f,-cap(ze,v(0,-.222f,-.50f),v(.12f,-.225f,-.44f),.008f,.006f),.01f);f=smin(f,cap(z,v(0,-.42f,-.33f),v(0,-.80f,-.40f),.07f,.09f),.04f);U(&h,(f-ns(mul(z,8))*.008f)*1.2f,6);
  // царська хустка
  {float r=len(v(z.x*.92f,(z.y-.08f)*.9f,z.z-.06f));float y=cl((.45f-z.y)/1.25f,0,1);float g=mx(ell(sub(z,v(0,.12f,.10f)),v(.54f+.0f,.56f,.50f)),-(z.z+.28f));float w=.52f+.30f*y;float lap=mx(mx(fabsf(ze.x-.42f-.12f*y)-.17f-.05f*y,fabsf(z.z+.02f-.12f*y)-.11f),mx(z.y-.25f,-.92f-z.y));g=smin(g,lap,.12f);float s=z.y/.085f;g-=.012f*cosf((s-floorf(s))*TAU);U(&h,(g)*1.12f,7);U(&h,cap(z,v(0,.52f,-.36f),v(0,.72f,-.50f),.05f,.03f)*1.4f,7);}}}
 // уламки колон обабіч
 for(int i=0;i<6;i++){float x=(float[]){3.1f,4.6f,-5.4f,5.8f,2.3f,-1.0f}[i],z=(float[]){6.6f,9.2f,11,12.4f,4.4f,3.6f}[i];V q=sub(p,v(x,ter(x,z),z));float b=len(sub(q,v(0,1,0)))-2.6f;if(b>.8f){U(&h,b,3);continue;}float H0=(float[]){1.3f,2.9f,3.2f,3.6f,.35f,.25f}[i];if(i>3){q=ry(q,i*1.4f);U(&h,(box(q,v(.42f,.24f,.30f))-.05f-ns(mul(p,4))*.05f)*.8f,3);continue;}float a=atan2f(q.x,q.z);float d=smax(cyl(sub(q,v(0,H0*.5f,0)),.46f+.03f*fabsf(sinf(a*6)),H0*.5f),q.y-H0+.8f*ns(v(q.x*2,i,q.z*2)),.05f);U(&h,(d-ns(mul(p,3))*.04f)*.8f,3);}
 return h;}
static M mat(V p,V n,int id){M m={v(.1f,.1f,.1f),0,10,{0,0,0},0,0};float k=fbm(mul(p,1.5f),4);if(id==1)m.a=sand(p,n);V s=mixv(v(.13f,.070f,.050f),v(.29f,.170f,.112f),ss(-.3f,.3f,k));if(id==2)m.a=mul(s,.75f+.3f*sinf(p.y*3.1f+k*4));if(id==3)m.a=s;if(id==4)m.a=mixv(v(.05f,.045f,.042f),v(.14f,.085f,.05f),ss(-.1f,.3f,k)),m.sp=.14f,m.gl=14;if(id==5)m.a=mixv(v(.12f,.080f,.062f),v(.27f,.185f,.135f),ss(-.3f,.3f,k));if(id==6)m.a=mixv(v(.17f,.115f,.085f),v(.31f,.22f,.16f),ss(-.3f,.3f,k));if(id==7){m.a=mixv(v(.12f,.070f,.040f),v(.30f,.185f,.075f),ss(-.2f,.3f,k));m.sp=.3f;m.gl=20;}if(id>=5&&id<=7&&n.y>.6f)m.a=mixv(m.a,sand(p,n),.5f*ss(-.1f,.2f,k));return m;}
static V sky(V d){return rsky(d,0,0);}
static float fog(V p){return .0075f*(1+fbm(v(p.x*.2f,p.y*.3f,p.z*.2f),3)*1.6f);}
static void setup(void){SDR=v(0,1,0);C.ro=v(.85f,1.65f,-1.2f);C.ta=v(-.05f,2.85f,10);C.fov=.92f;C.tmax=60;C.fogmax=30;C.giD=8;C.steps=180;C.np=2;C.nl=3;C.l[0]=(L){1,norm(v(.62f,.62f,-.34f)),.04f,T>.5f?v(1.9f,1.0f,.62f):v(2.6f,.82f,.40f),0,.9f};C.l[1]=(L){1,norm(v(-.6f,.6f,-.3f)),.5f,v(.17f,.11f,.13f),0,0};C.l[2]=(L){0,v(0,1.6f,18.4f),.5f,mul(v(1,.16f,.06f),16),1,1.2f};FOGA=v(.038f,.016f,.014f);}
