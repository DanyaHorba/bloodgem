// Дорога до нього: гребінь, цитадель удалині, а в хмарах над нею тінь із рогами
#include "cin.h"
#include "godhead.h"
static float path(float z){return 1.2f*sinf(z*.13f+.4f)+.02f*z;}
static float ter(float x,float z){float w=fabsf(x-path(z));float b=1.2f-mx(w-2.1f,0)*.95f-w*w*.02f;float n=fbm(v(x*.22f,5,z*.22f),5)*1.5f*ss(.8f,3,w)+fbm(v(x*1.1f,5,z*1.1f),3)*.14f;b+=n;b-=mx(z-15,0)*.30f;return mx(b,-26+fbm(v(x*.02f,8,z*.02f),5)*26+rid(v(x*.012f,3,z*.012f),4)*16*ss(60,130,z)+mx(0,z-130)*.10f*(.4f+fbm(v(x*.02f,1,0),2)));}
static const V CT={-9,0,128};static float cth;
static float cita(V p){V q=v(p.x-CT.x,p.y-cth,p.z-CT.z);float b=len(sub(q,v(0,14,0)))-32;if(b>4)return b;float R=rid(mul(q,.16f),4);float d=ell(sub(q,v(0,-7,0)),v(26,14,20))-R*4+2;
 for(int i=0;i<11;i++){float x=(h1(i*3+1)-.5f)*30,z=(h1(i*5+2)-.5f)*16,Hh=13+22*expf(-x*x*.008f)*(.55f+h1(i+3)*.6f),r=1.3f+h1(i+9)*1.4f;V c=sub(q,v(x,0,z));float y=cl(c.y/Hh,0,1);float rr=sqrtf(c.x*c.x+c.z*c.z);float t=rr-r*(1-.25f*y)-ss(.80f,.84f,y)*.5f+ss(.86f,1.0f,y)*(r+.6f)*1.02f;t=mx(t,c.y-Hh*1.02f)*.75f;d=mn(d,t);}
 d=mn(d,box(sub(q,v(0,5,-4)),v(14,5.5f,2.2f)));return d*.75f;}
static float cwin(V p){V q=v(p.x-CT.x,p.y-cth,p.z-CT.z);return 1e9;}
static float gib(V p){ // шибениця при дорозі, на ній клітка й ворони
 float b=len(sub(p,v(0,2.4f,0)))-3.4f;if(b>.5f)return b;float d=cap(p,v(0,-.6f,0),v(.10f,4.3f,0),.12f,.09f);d=mn(d,cap(p,v(-.25f,4.12f,0),v(1.55f,4.22f,.1f),.085f,.07f));d=mn(d,cap(p,v(.09f,3.2f,0),v(.80f,4.15f,.05f),.055f,.055f));d-=ns(v(p.x*9,p.y*2,p.z*9))*.015f;V q=sub(p,v(1.40f,2.75f,.08f));q.x+=(q.y-1.45f)*.10f*sinf(A*TAU);q.z+=(q.y-1.45f)*.05f*cosf(A*TAU);d=mn(d,cap(q,v(0,1.45f,0),v(0,.65f,0),.018f,.018f));float a=atan2f(q.x,q.z)/TAU*7;float rr=sqrtf(q.x*q.x+q.z*q.z);float pr=.27f*(1-ss(.25f,.65f,q.y)*.85f)*(1-ss(-.35f,-.7f,q.y)*.4f);d=mn(d,mx(len(v((a-floorf(a)-.5f)*TAU/7*mx(rr,.04f),0,rr-pr))-.017f,mx(-.68f-q.y,q.y-.66f)));d=mn(d,tor(sub(q,v(0,-.05f,0)),.275f,.018f));d=mn(d,tor(sub(q,v(0,-.62f,0)),.19f,.02f));d=mn(d,smin(ell(sub(q,v(.02f,-.12f,0)),v(.10f,.30f,.09f)),ell(sub(q,v(.05f,.27f,-.02f)),v(.075f,.095f,.085f)),.03f));
 V c=sub(p,v(.35f,4.42f,.03f));c=rz(c,.16f*sinf(A*TAU)*ss(-.2f,.6f,sinf(A*TAU)));d=mn(d,smin(ell(rz(c,-.5f),v(.17f,.085f,.075f)),ell(sub(c,v(.13f,.12f,0)),v(.065f,.055f,.05f)),.04f));d=mn(d,cap(c,v(.17f,.12f,0),v(.26f,.10f,0),.02f,.004f));d=mn(d,cap(c,v(-.10f,-.05f,0),v(-.30f,-.13f,0),.035f,.02f));return d*.8f;}
static float stones(V p){float dm=1e9;for(int i=0;i<9;i++){float z=5.f+i*1.9f,s=i&1?1:-1;float x=path(z)+s*(1.75f+h1(i)*.5f);V q=sub(p,v(x,ter(x,z)-.1f,z));float b=len(q)-1.f;if(b>.5f){dm=mn(dm,b);continue;}q=ry(q,h1(i+4)*3);float d=box(q,v(.22f+h1(i+1)*.2f,.35f+h1(i+2)*.45f,.2f+h1(i+3)*.15f))-.05f+rid(mul(q,2.2f),3)*-.10f+.05f;dm=mn(dm,d*.7f);}return dm;}
static V toG(V p){V q=mul(sub(p,v(9,72,240)),1/21.f);return ry(q,-.16f);}
static H map(V p){H h={1e9,0};if(G&1){U(&h,(p.y-ter(p.x,p.z))*.55f,1);U(&h,cita(p),2);U(&h,stones(p),3);}
 if(G&2){V b=v(-2.9f,0,6.2f);b.y=ter(b.x,b.z);U(&h,gib(sub(p,b)),4);}
 if(G&4){V q=toG(p);H g={1e9,0};ghead(q,1,&g,1);gbust(q,&g);U(&h,g.d*21.f,g.id==HEYE?HEYE:5);}
 return h;}
static M mat(V p,V n,int id){M m={v(.1f,.1f,.1f),0,10,{0,0,0},0,0};float k=fbm(mul(p,1.3f),4);if(id==1){m.a=mixv(v(.045f,.040f,.036f),v(.125f,.105f,.085f),cl(k*1.4f+.45f,0,1));float w=fabsf(p.x-path(p.z));if(p.z<20)m.a=mixv(m.a,v(.17f,.14f,.115f),ss(1.25f,.4f,w+k*.8f)*.7f);}if(id==2){m.a=v(.055f,.048f,.047f);}if(id==3)m.a=mul(v(.10f,.095f,.09f),.8f+k*.6f);if(id==4)m.a=v(.060f,.048f,.038f);if(id==5)m.a=v(.05f,.045f,.045f);if(id==HEYE){m=gmat(toG(p),n,id,v(1.5f,1.35f,.16f),1);}return m;}
static V SD;static V sky(V d){float s=mx(dot(d,SD),0),h=mx(d.y+.03f,0);V c=mixv(v(.36f,.115f,.060f),v(.034f,.034f,.050f),ss(0,.40f,h));V w=v(d.x*2.4f+fbm(v(d.x*2,d.y*3,5),3)*.7f,d.y*6.5f,3.1f);float cd=fbm(w,6);c=mul(c,.50f+1.7f*(cd+.22f));c=add(c,mul(v(1.f,.42f,.17f),powf(s,26)*.6f*(.6f+cd)));return v(mx(c.x,.004f),mx(c.y,.004f),mx(c.z,.006f));}
static float fog(V p){return G==4?.0016f:.0016f*(1+fbm(v(p.x*.04f,p.y*.06f,p.z*.04f),3)*1.6f)+.006f*expf(-mx(p.y+20,0)*.16f)*ss(20,60,p.z);}
static void setup(void){ginit(4);cth=ter(CT.x,CT.z)-1;C.ro=v(.9f,4.0f,-3.2f);C.ta=v(.1f,5.6f,20);C.fov=.80f;C.tmax=420;C.fogmax=G==4?420:240;C.giD=14;C.steps=190;SD=norm(v(-.09f,.045f,1));C.np=2;C.nl=2;C.l[0]=(L){1,norm(v(-.12f,.10f,1)),.05f,mul(v(1.15f,.46f,.20f),1.2f),0,.45f};C.l[1]=(L){1,norm(v(.7f,.8f,-.4f)),.4f,v(.10f,.115f,.17f),0,.0f};FOGA=v(.030f,.020f,.024f);FFC=2.5f;}
