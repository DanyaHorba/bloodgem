// Він повертає голову до тебе. T: 0 дивиться вбік, 1 просто на тебе
#include "cin.h"
#include "godhead.h"
static float YW;
static V toG(V p){return rx(ry(p,YW),-.10f+.10f*T);}
static H map(V p){H h={1e9,0};ghead(toG(p),mix(.55f,1.f,T),&h,1);gbust(ry(p,YW*.25f),&h);return h;}
static M mat(V p,V n,int id){int b=id==HCRYS||id==HCLOTH||(id==HSKIN&&p.y<-1.05f);return gmat(b?ry(p,YW*.25f):toG(p),n,id,v(1.5f,3.0f,.35f),1);}
static V sky(V d){float s=expf(-powf((d.x)*1.9f,2)-powf((d.y-.08f)*2.4f,2));return mul(v(.075f,.060f,.045f),s*(.5f+1.2f*(.3f+fbm(v(d.x*4,d.y*6,2),4))));}static float fog(V p){return .030f*(1+fbm(v(p.x*.6f,p.y*.8f,p.z*.6f),3)*1.6f);}
static void setup(void){ginit(4);YW=-1.15f*(1-T);C.ro=v(.15f,-.35f,-7.4f);C.ta=v(0,.15f,0);C.fov=.74f;C.tmax=18;C.fogmax=11;C.giD=3;C.np=2;C.nl=4;C.l[0]=(L){0,v(-2.8f,3.6f,2.6f),.4f,mul(v(1,.42f,.20f),30),0,.22f};C.l[1]=(L){0,v(3.4f,2.4f,2.0f),.4f,mul(v(.42f,.50f,.70f),26),0,.12f};C.l[2]=(L){0,ry(v(.0f,.0f,-1.35f),-YW),.25f,mul(v(.42f,.85f,.12f),.38f),1,.9f};C.l[3]=(L){0,v(-3.2f,3.4f,-5.5f),.4f,mul(v(.55f,.52f,.50f),9.f),0,0};}
