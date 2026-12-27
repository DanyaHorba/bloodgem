// Під землею: він серед коріння, просто перед тобою. T: 0 очі заплющені, 1 розплющені. Прохід 1 світло очей, прохід 2 гниль, що побігла корінням угору
#include "cin.h"
#include "godhead.h"
static V HR(V p){V q=ry(p,.10f*A);return rx(q,.20f-.20f*T-.0f);}
static H map(V p){H h={1e9,0};ghead(HR(p),T,&h,1);gbust(p,&h);
 // земля довкола: він сидить у ній, наче в гнізді
 float c=3.9f-len(v(p.x*.62f,(p.y+.35f)*1.05f,(p.z-.2f)*.62f))+rid(mul(p,.8f),4)*1.5f-.85f+fbm(mul(p,3.2f),3)*.16f;if(p.z<-2.6f)c=mx(c,-p.z-2.6f)*.0f+c+(-2.6f-p.z)*.8f;U(&h,c*.55f,1);
 U(&h,(p.y+2.75f-fbm(v(p.x*.7f,1,p.z*.7f),4)*.7f)*.7f,1);
 // коріння спускається згори, лягає на плечі й роги
 for(int i=0;i<11;i++){float x0=-4.6f+i*.92f+(h1(i)-.5f)*.5f;if(fabsf(x0)<.55f)x0+=.9f;float z0=-1.55f+h1(i+3)*1.3f;{float b=len(v(p.x-x0,0,p.z-z0))-1.15f;if(b>.35f){U(&h,b*.9f,2);continue;}}float L=-1.2f-h1(i+9)*1.6f;if(p.y<L-.4f){U(&h,len(v(p.x-x0,p.y-L,p.z-z0))-.4f,2);continue;}float y=p.y;float x=x0+.32f*sinf(y*1.15f+i*2.1f)+.10f*sinf(y*3.3f+i),z=z0+.22f*cosf(y*1.4f+i*1.3f);float r=(.055f+.10f*h1(i+20))*(.55f+.45f*cl((y-L)/3.f,0,1.4f))*(1+.25f*ns(v(y*4,i,1)));float d=len(v(p.x-x,0,p.z-z))-r;d=mx(d,L-y);for(int k=0;k<2;k++){float yb=1.9f-k*1.5f-h2(i,k)*.8f;float xb=x0+.32f*sinf(yb*1.15f+i*2.1f)+.10f*sinf(yb*3.3f+i),zb=z0+.22f*cosf(yb*1.4f+i*1.3f);float s=h2(k,i)>.5f?1:-1;d=smin(d,cap(p,v(xb,yb,zb),v(xb+s*.55f,yb-.75f,zb-.15f),r*.55f,.012f),.05f);}U(&h,(d-ns(mul(p,9))*.012f)*.6f,2);}
 return h;}
static M mat(V p,V n,int id){if(id>=HSKIN){int b=id==HCRYS||id==HCLOTH||(id==HSKIN&&p.y<-1.05f);return gmat(b?p:HR(p),n,id,mul(v(1.6f,3.2f,.38f),id==HEYE?1:T),1);}M m={v(.1f,.1f,.1f),0,10,{0,0,0},0,0};float k=fbm(mul(p,2.3f),4);if(id==1){m.a=mixv(v(.028f,.021f,.017f),v(.105f,.076f,.054f),cl(k*1.4f+.45f,0,1));if(h2((int)floorf(p.x*3),(int)floorf(p.y*3))>.94f)m.a=mul(m.a,1.7f);}if(id==2){m.a=mul(v(.105f,.074f,.048f),.6f+.9f*(ns(v(p.x*12,p.y*3,p.z*12))*.5f+.4f));float v0=ss(.62f,.85f,rid(v(p.x*5,p.y*1.1f,p.z*5),3));m.e=mul(v(.34f,.85f,.08f),v0*.7f);m.ep=2;}return m;}
static V sky(V d){return v(0,0,0);}static float fog(V p){return .035f*(1+fbm(v(p.x*.7f,p.y*.9f,p.z*.7f),3)*1.5f);}
static void setup(void){ginit(4);C.ro=v(.20f,.10f,-6.6f);C.ta=v(.02f,.10f,0);C.fov=.74f;C.tmax=16;C.fogmax=10;C.giD=3;C.steps=170;C.np=3;C.nl=5;C.l[0]=(L){0,v(-2.6f,3.3f,-2.6f),.4f,mul(v(.45f,.58f,.85f),52),0,.10f};C.l[1]=(L){0,v(2.9f,2.6f,1.2f),.4f,mul(v(.62f,.42f,.26f),44),0,.10f};C.l[4]=(L){0,v(-.8f,1.2f,-5.2f),.5f,v(4.2f,4.6f,5.2f),0,0};C.l[2]=(L){0,v(0,.0f,-1.30f),.25f,mul(v(.42f,.85f,.14f),.55f*T),1,.6f};C.l[3]=(L){0,v(0,3.4f,-1.6f),.6f,mul(v(.35f,.80f,.10f),2.6f),2,.15f};}
