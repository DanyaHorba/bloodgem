// Чорна порожнеча розплющується. Обеліск кидає тінь просто на глядача: у ній і стій. T наскільки відкрите око
#include "cin.h"
#include "sun4.h"
static float ter(float x,float z){return dune(x,z,4.f)*ss(5,22,z+fabsf(x)*.6f)*1.2f+fbm(v(x*.5f,1,z*.5f),3)*.12f;}
static H map(V p){H h={1e9,0};float g=ter(p.x,p.z);U(&h,(p.y-g)*.62f,1);
 // обеліск із тріщинами
 {V q=sub(p,v(.55f,-.4f,8.2f));float b=len(v(q.x,0,q.z))-1.8f;if(b>.5f)U(&h,b,2);else{q=rz(ry(q,.35f),.045f);float w=.78f-.040f*q.y;float d=box(sub(q,v(0,3.4f,0)),v(w,3.4f,w));float t=mx(fabsf(q.x),fabsf(q.z))*.8f+(q.y-7.6f)*.55f;d=smax(d,t,.02f);d=mn(d,box(sub(q,v(0,.2f,0)),v(1.15f,.45f,1.15f)));int r=(int)floorf(q.y/.42f);float u=q.y/.42f-r-.5f;float c=fabsf(q.x)<fabsf(q.z)?q.x:q.z;float s=c/(w*.62f);if(fabsf(s)<1&&q.y>1&&q.y<6.3f){int k=(int)floorf((s+1)*2.2f);float gl=ns(v(k*3.1f+c*14,r*5.3f+q.y*11,2));d+=.028f*ss(.12f,.3f,gl)*(fabsf(u)<.36f);}U(&h,(d-rid(mul(q,1.2f),4)*.07f+.03f)*.7f,2);}}
 // уламки й далекі колони
 for(int i=0;i<9;i++){float x=(i&1?1:-1)*(3.2f+h1(i)*13),z=11+h1(i+3)*32;V q=sub(p,v(x,ter(x,z)-.2f,z));float b=len(sub(q,v(0,2,0)))-4.4f;if(b>1){U(&h,b,3);continue;}q=rz(q,(h1(i+5)-.5f)*.35f);float H0=1.5f+h1(i+8)*3.4f;float a=atan2f(q.x,q.z);float d=smax(cyl(sub(q,v(0,H0*.5f,0)),.55f+.03f*fabsf(sinf(a*6)),H0*.5f),q.y-H0+.9f*ns(v(q.x*2,i,q.z*2)),.05f);U(&h,(d-ns(mul(p,3))*.05f)*.8f,3);}
 for(int i=0;i<14;i++){float x=-5+h1(i+20)*10,z=2.5f+h1(i+31)*9;if(fabsf(x-.4f)<1.4f)x+=2.4f;V q=ry(sub(p,v(x,ter(x,z),z)),i*1.3f);float s=.08f+h1(i+40)*.22f;U(&h,(box(q,v(s*1.4f,s,s))-ns(mul(p,6))*.03f)*.8f,3);}
 return h;}
static M mat(V p,V n,int id){M m={v(.1f,.1f,.1f),0,10,{0,0,0},0,0};if(id==1)m.a=sand(p,n);if(id>1)m.a=mixv(v(.070f,.046f,.040f),v(.150f,.090f,.064f),ss(-.3f,.3f,fbm(mul(p,2),4)));return m;}
static V sky(V d){return rsky(d,.265f,0);}
static float fog(V p){return .0045f*(1+fbm(v(p.x*.1f,p.y*.3f,p.z*.1f),3)*1.8f)+.014f*expf(-mx(p.y,0)*1.2f)*(1+1.4f*fbm(v(p.x*.2f,p.y,p.z*.2f),3));}
static void setup(void){SOP=T;C.ro=v(-.75f,1.25f,-1.6f);C.ta=v(-.10f,3.15f,9);C.fov=.92f;C.tmax=200;C.fogmax=45;C.giD=8;C.steps=180;SDR=norm(v(-.185f,.42f,1));float k=.35f+.65f*T;C.nl=2;C.l[0]=(L){1,SDR,.045f,mul(v(3.6f,.80f,.26f),k),0,.16f};C.l[1]=(L){1,norm(v(.5f,.7f,-.6f)),.4f,v(.17f,.09f,.11f),0,0};FOGA=mul(v(.026f,.007f,.005f),.6f+.4f*T);}
