// Він повертає голову до тебе. T: 0 дивиться вбік, 1 просто на тебе
#include "cin.h"
#include "godhead.h"
static float YW;
static V toG(V p){return rx(ry(p,YW),-.10f+.10f*T);}
static H map(V p){H h={1e9,0};H g={1e9,0};ghead(toG(p),mix(.55f,1.f,T),&g,1);h=g;V a=v(fabsf(p.x),p.y,p.z);float s=ell(sub(a,v(1.6f,-1.9f,.8f)),v(1.4f,.8f,.9f));s=smin(s,ell(sub(p,v(0,-2.3f,.7f)),v(1.7f,1.4f,1.0f)),.5f);s=smin(s,cap(p,v(0,-.3f,.35f),v(0,-1.7f,.8f),.5f,.75f),.4f);for(int i=0;i<4;i++)s=mn(s,cap(a,v(1.2f+i*.42f,-1.3f,.8f),v(1.6f+i*.72f,-.25f-i*.22f+h1(i+(p.x>0?7:0))*.4f,.9f),.17f,.015f));s-=rid(mul(p,1.6f),4)*.16f-.08f;U(&h,s*.7f,1);return h;}
static M mat(V p,V n,int id){if(id>=HSKIN)return gmat(toG(p),n,id,v(2.3f,1.9f,.24f),1);M m={v(.1f,.1f,.1f),0,10,{0,0,0},0,0};float k=fbm(mul(p,3),4);m.a=mixv(v(.035f,.030f,.024f),v(.12f,.105f,.070f),ss(-.3f,.4f,k));m.a=mixv(m.a,v(.040f,.060f,.022f),ss(.0f,.35f,k+n.y*.2f)*.7f);return m;}
static V sky(V d){float s=expf(-powf((d.x)*1.9f,2)-powf((d.y-.08f)*2.4f,2));return mul(v(.075f,.060f,.045f),s*(.5f+1.2f*(.3f+fbm(v(d.x*4,d.y*6,2),4))));}static float fog(V p){return .030f*(1+fbm(v(p.x*.6f,p.y*.8f,p.z*.6f),3)*1.6f);}
static void setup(void){ginit(4);YW=-1.15f*(1-T);C.ro=v(.15f,-.05f,-6.2f);C.ta=v(0,.45f,0);C.fov=.74f;C.tmax=18;C.fogmax=11;C.giD=3;C.np=2;C.nl=4;C.l[0]=(L){0,v(-2.8f,3.6f,2.6f),.4f,mul(v(1,.42f,.20f),17),0,.22f};C.l[1]=(L){0,v(3.4f,2.4f,2.0f),.4f,mul(v(.42f,.50f,.70f),12),0,.12f};C.l[2]=(L){0,ry(v(.0f,.12f,-1.35f),-YW),.25f,mul(v(.78f,.80f,.12f),.65f),1,.9f};C.l[3]=(L){0,v(-.8f,1.8f,-4.5f),.4f,mul(v(.5f,.45f,.4f),1.6f),0,0};}
