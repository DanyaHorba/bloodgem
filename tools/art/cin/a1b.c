// Затоплені катакомби. T=0: Костоправ над своєю роботою, T=1: вода спала, тиша
#include "cin.h"
#include "fig.h"
#define CALM (T>.5f)
static float WL;
static float arch(V p,float w,float hh){float x=fabsf(p.x),y=p.y;float s=y<hh?w-x:w-len(v(x*1.0f,(y-hh)*.92f,0));return s;}
static float vault(V p){float z=p.z/3.6f;float u=fabsf(z-floorf(z)-.5f)*3.6f;float in=arch(p,4.3f,2.0f);float rb=arch(p,3.75f,1.9f);float n=rid(mul(p,.9f),4)*.20f-.08f;float br=p.y*1.9f,bz=p.z*.9f+floorf(br)*.5f;float jt=mx(ss(.44f,.5f,fabsf(br-floorf(br)-.5f)),ss(.45f,.5f,fabsf(bz-floorf(bz)-.5f)))*.05f;float d=in+n+jt;
 // ніші з саркофагами між ребрами
 float x=fabsf(p.x);V q=v(x-4.6f,p.y-1.15f,(z-floorf(z)-.5f)*3.6f);float ni=box(q,v(1.0f,.62f,1.15f));V q2=v(q.x,q.y-1.75f,q.z);ni=mn(ni,box(q2,v(.9f,.55f,1.15f)));d=smax(d,-ni,.06f);
 float r=mx(rb+n*.6f,-(1.8f-u-.42f)*-1);r=smax(rb+n*.5f+jt*.6f,(1.8f-u)-.36f,.08f);return mn(d,r)*.7f;}
static float sarc(V p){float x=fabsf(p.x);float z=p.z/3.6f;float zz=(z-floorf(z)-.5f)*3.6f;float d=1e9;for(int k=0;k<2;k++){V q=v(x-4.62f,p.y-.86f-k*1.72f,zz);float b=box(q,v(.34f,.26f,.92f))-.03f;b=mn(b,box(sub(q,v(0,.31f,CALM?0:.12f*k)),v(.40f,.055f,.98f))-.02f);d=mn(d,b);}return(d-ns(mul(p,5))*.018f)*.8f;}
static V BP={.35f,-.35f,13.2f};
// Костоправ: хребет дугою, шість рук, череп із гачкуватою тінню
static float bset(V p){float b=len(sub(p,v(0,2.6f,0)))-4.f;if(b>1)return b;float d=1e9;V pr=v(0,.6f,.5f);for(int i=1;i<=11;i++){float t=i/11.f;V c=v(.10f*sinf(t*5),.6f+3.6f*t-.5f*t*t*t,.5f-.2f*t-1.35f*t*t*t);d=smin(d,cap(p,pr,c,.10f,.10f),.03f);d=mn(d,ell(sub(p,c),v(.17f,.075f,.15f)));if(i>4&&i<11){float w=.62f+.30f*sinf((t-.3f)*4.2f);V r=sub(p,add(c,v(0,-.12f,-.42f)));r=rx(r,.45f);d=mn(d,smax(tor(v(r.x/1.25f,r.y,r.z),w*.72f,.048f),-(len(v(r.x,r.y,r.z+w))-.17f),.02f));}pr=c;}
 V hd=ry(sub(p,add(pr,v(.0f,-.05f,-.42f))),.45f*sinf(A*TAU));hd=rx(hd,-.30f);float s=ell(hd,v(.30f,.34f,.40f));s=smin(s,box(sub(hd,v(0,-.30f,-.18f)),v(.15f,.13f,.15f))-.04f,.09f);s=smax(s,-(len(sub(av(hd),v(.125f,-.03f,-.34f)))-.10f),.03f);s=smax(s,-ell(sub(hd,v(0,-.17f,-.40f)),v(.04f,.07f,.08f)),.02f);d=mn(d,s);
 V q=av(p);const float AR[3][9]={{.75f,3.55f,-.2f,1.75f,3.0f,-.9f,1.05f,1.55f,-1.75f},{.80f,3.15f,-.1f,2.25f,3.9f,-.4f,2.55f,2.2f,-1.35f},{.60f,2.75f,.0f,1.45f,1.9f,-.5f,.55f,1.25f,-1.55f}};
 for(int i=0;i<3;i++){float sg=p.x>0?1:-1;float f1=sinf(A*TAU+i*1.9f+sg*1.2f),f2=sinf(A*TAU+i*1.9f+sg*1.2f-.9f);V a=v(AR[i][0],AR[i][1],AR[i][2]),e=v(AR[i][3]+.12f*f1,AR[i][4]+(i==1?sg*.45f:0)+.22f*f1,AR[i][5]),w=v(AR[i][6]+.22f*f2,AR[i][7]+(i==1?sg*.9f:0)+.30f*f2,AR[i][8]+.15f*f1);d=mn(d,limb(q,a,e,w,.075f,.055f,.045f,.02f));d=mn(d,len(sub(q,e))-.085f);for(int f=0;f<4;f++){V k=add(w,v((f-1.5f)*.075f,-.22f,-.05f)),l=add(k,v((f-1.5f)*.03f,-.20f,.06f));d=mn(d,limb(q,w,k,l,.026f,.022f,.010f,.01f));}}
 return(d-ns(mul(p,7))*.014f)*.8f;}
static const float SK[4][3]={{-1.9f,9.4f,.4f},{2.5f,10.6f,-.6f},{-2.7f,13.8f,.9f},{1.8f,16.5f,-.2f}};
static H map(V p){H h={1e9,0};U(&h,vault(p),1);U(&h,sarc(p),2);{float g=p.y+.55f-fbm(v(p.x*.8f,1,p.z*.8f),3)*.22f;float gx=p.x*.8f+floorf(p.z*.8f)*.5f,gz=p.z*.8f;g+=ss(.45f,.5f,mx(fabsf(gx-floorf(gx)-.5f),fabsf(gz-floorf(gz)-.5f)))*.05f;U(&h,g*.75f,1);}
 if(p.y<WL+.4f){float w=p.y-WL-.012f*(ns(v(p.x*1.6f,1+cosf(A*TAU)*.7f,p.z*3.2f+1+sinf(A*TAU)*.7f)))-.006f*ns(v(p.x*5,2+cosf(A*TAU),p.z*9+sinf(A*TAU)));U(&h,w*.9f,3);}U(&h,36-p.z,1);
 // стіл із кістками й купа черепів
 if(!CALM){U(&h,bset(sub(p,BP)),F_BONE);{V q=sub(p,v(.35f,.35f,11.2f));float b=box(q,v(1.35f,.55f,.55f))-.05f;U(&h,(b-ns(mul(p,4))*.03f)*.8f,2);for(int i=0;i<9;i++){V a=v(-1.2f+i*.29f,.63f,(h1(i)-.5f)*.7f),e=add(a,v((h1(i+3)-.5f)*.8f,.02f+h1(i+5)*.06f,(h1(i+7)-.5f)*.6f));U(&h,mn(cap(q,a,e,.030f,.030f),mn(len(sub(q,a)),len(sub(q,e)))-.048f)*.9f,F_BONE);}}
  for(int i=0;i<4;i++)U(&h,skel(ry(sub(p,v(SK[i][0],-.52f,SK[i][1])),SK[i][2]),i*3+1),F_BONE);}
 else{for(int i=0;i<11;i++){V a=v(-2.6f+h1(i)*5.2f,-.40f,6.5f+h1(i+20)*9),e=add(a,v((h1(i+3)-.5f)*1.2f,.02f,(h1(i+7)-.5f)*.8f));U(&h,mn(cap(p,a,e,.032f,.030f),mn(len(sub(p,a)),len(sub(p,e)))-.05f)*.9f,F_BONE);if(i%3==0)U(&h,(ell(sub(p,add(a,v(.3f,.06f,-.2f))),v(.10f,.12f,.12f)))*.9f,F_BONE);}}
 // свічки в нішах і ліхтар
 for(int i=0;i<4;i++){float s=i&1?1:-1;V c=v(s*(3.95f),.56f,5.5f+i*3.6f*.5f+(i>>1)*1.8f);c.z=floorf(c.z/3.6f)*3.6f+1.8f-1.0f;V q=sub(p,c);float b=len(q)-.4f;if(b>.3f){U(&h,b,4);continue;}U(&h,(cyl(sub(q,v(0,.09f,0)),.038f,.09f)-.01f)*.9f,4);U(&h,ell(sub(q,v(0,.245f,0)),v(.018f,.05f,.018f))*.8f,5);}
 return h;}
static M mat(V p,V n,int id){M m={v(.1f,.1f,.1f),0,10,{0,0,0},0,0};if(figmat(p,n,id,&m)){if(id==F_BONE)m.a=mul(m.a,.7f+.3f*ss(-.4f,1.f,p.y));return m;}float k=fbm(mul(p,1.9f),4);if(id==1||id==2){m.a=mixv(v(.045f,.048f,.046f),v(.135f,.135f,.120f),cl(k*1.3f+.45f,0,1));float ws=ss(1.3f,.2f,p.y+k);m.a=mixv(m.a,v(.030f,.048f,.034f),ws*.8f);m.sp=.10f+ws*.5f;m.gl=24;if(id==2)m.a=mul(m.a,1.35f);}if(id==3){m.a=v(.006f,.014f,.014f);m.sp=1.5f;m.gl=400;}if(id==4){m.a=v(.36f,.30f,.20f);m.tr=.6f;}if(id==5){m.e=v(13,6.5f,2);m.ep=1;}return m;}
static V sky(V d){return v(0,0,0);}static float fog(V p){return .021f*(1+fbm(v(p.x*.4f,p.y*.7f,p.z*.4f),3)*1.5f)+.05f*expf(-mx(p.y-WL,0)*2.2f)*ss(6,16,p.z);}
static void setup(void){WL=CALM?-.44f:.02f;C.ro=v(-1.5f,1.35f,1.2f);C.ta=v(.45f,1.95f,13);C.fov=.86f;C.tmax=38;C.fogmax=30;C.giD=8;C.steps=150;C.np=2;C.nl=5;C.l[0]=(L){0,v(.6f,3.6f,18.5f),.7f,CALM?mul(v(.62f,.74f,.80f),30):mul(v(.26f,.80f,.60f),62),0,1.1f};C.l[1]=(L){0,v(-2.4f,3.6f,5.5f),.5f,mul(v(.35f,.55f,.62f),CALM?5.f:3.4f),0,.3f};
 for(int i=0;i<2;i++){float s=i&1?1:-1;float z=floorf((5.5f+i*1.8f)/3.6f)*3.6f+.8f;C.l[2+i]=(L){0,v(s*3.75f,.86f,z-.1f),.06f,mul(v(1,.50f,.17f),1.7f),1,.7f};}C.l[4]=(L){0,v(-.6f,1.5f,10.4f),.12f,mul(v(1,.52f,.2f),CALM?0:.7f),1,.5f};FOGA=v(.006f,.010f,.010f);}
