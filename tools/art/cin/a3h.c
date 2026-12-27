// Корінь: під містечком тягнеться один велетенський корінь, аж до того, хто спить
#include "cin.h"
#include "godhead.h"
static float surf(float x){return 5.35f+.35f*fbm(v(x*.25f,1,2),3);}
static V RC(float t){return v(-9.5f+19.5f*t,.55f+1.25f*sinf(t*4.4f+.5f)-1.6f*t+.4f*ns(v(t*7,1,1)),9.2f+1.6f*sinf(t*3+1)+3.2f*t*t);}
static float roots(V p,float*tt,float*hot){float dm=1e9;*hot=0;int n=26;V pr=RC(0);for(int i=1;i<=n;i++){V c=RC(i/(float)n);V ab=sub(c,pr);float t=cl(dot(sub(p,pr),ab)/dot(ab,ab),0,1);float u=(i-1+t)/n;float r=1.12f*(1-.42f*u)*(1+.10f*sinf(u*34));float d=len(sub(p,add(pr,mul(ab,t))))-r;if(d<dm){dm=d;*tt=u;}pr=c;}
 float d=dm;for(int i=0;i<13;i++){if(i==8||i==9||i==10)continue;float u=.03f+i*.076f;V s=RC(u);V e=v(s.x+(h1(i)-.5f)*2.6f,surf(s.x)+.1f,s.z-.9f+(h1(i+4)-.5f)*1.5f);V m=add(mixv(s,e,.5f),v((h1(i+8)-.5f)*1.6f,0,(h1(i+9)-.5f)*.8f));float a=cap(p,s,m,.34f,.17f),b=cap(p,m,e,.17f,.09f);float k=smin(a,b,.12f);d=smin(d,k,.3f);
  V z=add(s,v((h1(i+20)-.5f)*2.4f,-1.9f-h1(i+21)*1.6f,(h1(i+22)-.6f)*1.8f));d=smin(d,cap(p,s,z,.30f,.03f),.25f);V w=add(mixv(s,z,.55f),v((h1(i+23)-.5f)*1.7f,-.9f,-.5f));d=smin(d,cap(p,mixv(s,z,.55f),w,.12f,.012f),.1f);}
 return(d-rid(v(p.x*.9f,p.y*1.6f,p.z*1.6f),4)*.26f+.13f)*.6f;}
static V toG(V p){V q=mul(sub(p,v(5.9f,1.9f,14.2f)),1/2.9f);q=ry(q,-.12f);return rz(q,-.16f);}
static H map(V p){H h={1e9,0};float t,ho;
 // порожнина під землею
 float c=4.9f-len(v(p.x*.30f,(p.y-1.3f)*1.12f,(p.z-8)*.36f))+rid(mul(p,.42f),4)*1.7f-.9f+fbm(mul(p,1.6f),3)*.25f;c=mn(c,surf(p.x)-p.y+rid(v(p.x*.6f,1,p.z*.6f),3)*.5f);U(&h,c*.6f,1);U(&h,(p.y+3.1f-fbm(v(p.x*.5f,1,p.z*.5f),4)*.9f)*.7f,1);
 U(&h,roots(p,&t,&ho),2);V q=toG(p);H g={1e9,0};ghead(q,.0f,&g,1);gbust(q,&g);U(&h,g.d*2.9f,g.id);
 // тонке коріння звисає зі стелі
 {float cs=.75f;int a=(int)floorf(p.x/cs),b=(int)floorf(p.z/cs);if(p.y>1.5f&&p.x>1.6f)U(&h,mx(p.x-1.6f,.3f),3);else if(p.y>1.5f){V z=v(p.x-(a+.5f)*cs+.12f*sinf(p.y*3+a),p.y,p.z-(b+.5f)*cs+.1f*sinf(p.y*2.3f+b));float L=.6f+h2(a,b)*2.f;float d=mx(len(v(z.x,0,z.z))-.035f*cl((p.y-surf(p.x)+L+.3f),.1f,1),surf(p.x)-.2f-L-p.y);U(&h,mn(d*.6f,.35f),3);}}
 return h;}
static M mat(V p,V n,int id){M m={v(.1f,.1f,.1f),0,10,{0,0,0},0,0};if(id>=HSKIN)return gmat(toG(p),n,id,v(1.5f,2.6f,.35f),2);float k=fbm(mul(p,1.7f),4);if(id==1){m.a=mixv(v(.032f,.024f,.020f),v(.110f,.078f,.054f),cl(k*1.4f+.45f,0,1));if(h2((int)floorf(p.x*2),(int)floorf(p.y*2))>.93f)m.a=mul(m.a,1.6f);}if(id==2){float t=0,dm=1e9;for(int i=0;i<=40;i++){float d=len(sub(p,RC(i/40.f)));if(d<dm)dm=d,t=i/40.f;}float cr=ss(.80f,.94f,rid(v(p.x*1.0f,p.y*1.7f,p.z*1.7f),4));float f=t*2.4f-A;f-=floorf(f);float pu=expf(-powf((f-.5f)*5.5f,2));m.a=mixv(v(.040f,.022f,.016f),v(.150f,.075f,.040f),ss(-.3f,.4f,k));m.sp=.25f;m.gl=16;m.e=mul(v(2.6f,.74f,.10f),cr*(.22f+1.25f*pu)+.004f+.022f*pu);m.ep=1;}if(id==3)m.a=v(.070f,.046f,.032f);return m;}
static V sky(V d){return v(0,0,0);}static float fog(V p){return .016f*(1+fbm(v(p.x*.4f,p.y*.5f,p.z*.4f),3)*1.4f);}
static void setup(void){ginit(4);C.ro=v(-1.4f,2.1f,-.6f);C.ta=v(.45f,1.35f,9.5f);C.fov=.94f;C.tmax=34;C.fogmax=22;C.giD=6;C.steps=160;C.np=3;C.nl=7;C.l[0]=(L){0,v(-4.8f,4.6f,5.5f),.5f,mul(v(.38f,.60f,.50f),12),0,.9f};for(int i=0;i<4;i++){float u=.12f+i*.23f;V c=RC(u);float f=u*2.4f-A;f-=floorf(f);float pu=expf(-powf((f-.5f)*5.5f,2));C.l[1+i]=(L){0,add(c,v(0,.2f,-1.65f)),.4f,mul(v(1,.34f,.06f),.45f+1.9f*pu),1,.8f};}C.l[5]=(L){0,v(4.4f,3.0f,9.4f),.4f,mul(v(.70f,.80f,.30f),17.f),2,.16f};C.l[6]=(L){0,v(4.5f,4.4f,2.0f),.5f,mul(v(.5f,.45f,.6f),4.f),0,.1f};}
