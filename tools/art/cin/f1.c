// Фінал, перша картина: Весперіт, той самий, що в інших сценах, лежить горілиць на плитах тронної зали, з-під тіла йдуть тріщини. Прохід 1: світло тріщин
#include "cin.h"
#include "godhead.h"
#define GN 768
#define GS_ 13.f
#define BS_ .84f
static float CD[GN][GN];static V BO={-.55f,-.05f,7.25f};
static float seg2d(float x,float z,const float*s){float dx=s[2]-s[0],dz=s[3]-s[1],t=cl(((x-s[0])*dx+(z-s[1])*dz)/(dx*dx+dz*dz+1e-6f),0,1);x-=s[0]+dx*t;z-=s[1]+dz*t;return sqrtf(x*x+z*z)-mix(s[4],s[5],t);}
static float SG[700][6];static int nG;
static void ray_(float x,float z,float a,float w,int n,int lv,int sd){for(int i=0;i<n&&nG<690;i++){float l=.34f+.34f*h1(sd+i*3),b=a+(h1(sd+i*3+1)-.5f)*1.5f,x2=x+sinf(b)*l,z2=z+cosf(b)*l,w2=w*(1-1.f/(n-i+1));float*s=SG[nG++];s[0]=x;s[1]=z;s[2]=x2;s[3]=z2;s[4]=w;s[5]=w2;x=x2;z=z2;w=w2;if(lv<2&&h1(sd+i*3+2)>.42f)ray_(x,z,a+(h1(sd+i*7+5)>.5f?1:-1)*(.5f+.5f*h1(sd+i)),w*.55f,2+(int)(4*h1(sd+i*5)),lv+1,sd*3+i*11+7);}}
static float ck(float x,float z){float u=(x-BO.x)/(2*GS_)+.5f,w=(z-BO.z)/(2*GS_)+.5f;if(u<0||w<0||u>=.998f||w>=.998f)return 1;u*=GN-1;w*=GN-1;int i=u,j=w;u-=i;w-=j;return mix(mix(CD[j][i],CD[j][i+1],u),mix(CD[j+1][i],CD[j+1][i+1],u),w);}
// тіло: голова до глядача праворуч, порожнє лице догори; q у системі godhead.h
static V KX,KY,KZ,KO;
static V bq(V p){V q=mul(sub(p,KO),1/BS_);return v(dot(q,KX),dot(q,KY),dot(q,KZ));}
static void kinit(void){KY=norm(v(.90f,.07f,-.40f));V f=norm(v(-.10f,1,-.48f));f=norm(sub(f,mul(KY,dot(f,KY))));KZ=mul(f,-1);KX=cross(KY,KZ);KO=add(v(BO.x,.88f,BO.z),mul(KY,2.35f*BS_));ginit(2);}
static void king(V q,H*h){ghead(q,0,h,1);gbust(q,h);V a=v(fabsf(q.x),q.y,q.z);int s=q.x>0;float b=len(sub(q,v(0,-6.0f,0)))-4.6f;if(b>.8f){U(h,b*.9f,HSKIN);return;}
 // передпліччя, кігті, ноги
 float d=smin(cap(a,v(2.25f,-4.1f,-.1f),v(2.75f+.35f*s,-5.5f,.15f),.48f,.36f),ell(sub(a,v(2.85f+.35f*s,-5.95f,.2f)),v(.36f,.48f,.24f)),.12f);
 d=smin(d,smin(cap(a,v(.62f,-3.5f,.15f),v(1.0f+.25f*s,-5.9f,-.45f+.5f*s),.66f,.52f),cap(a,v(1.0f+.25f*s,-5.9f,-.45f+.5f*s),v(.95f+.45f*s,-8.1f,.25f),.50f,.38f),.10f),.15f);
 d=smin(d,ell(sub(a,v(1.0f+.45f*s,-8.4f,-.05f)),v(.36f,.36f,.60f)),.12f);d-=(rid(mul(q,1.6f),4)-.55f)*.12f;U(h,d*.7f,HSKIN);
 for(int i=0;i<4;i++){float x=2.62f+.35f*s+i*.17f;U(h,mn(cap(a,v(x,-6.25f,.18f),v(x+.05f*(i-1),-6.75f,-.02f),.095f,.075f),cap(a,v(x+.05f*(i-1),-6.75f,-.02f),v(x+.08f*(i-1),-7.2f,.28f),.075f,.008f))*.85f,HTOOTH);}}
static float cloak(V p,V q){float w=2.5f+.5f*fbm(v(q.y*.8f,3,1),3)+.10f*(-q.y),e=mx(fabsf(q.x+.2f)-w,mx(q.y+1.0f,-q.y-6.9f-.7f*ns(v(q.x*1.6f,2,0))));float f=.10f+.09f*sinf(q.x*3.4f+1.2f*ns(v(q.x,q.y*.5f,2)))+.07f*ns(v(q.x*2.2f,q.y*.7f,5));f=mx(f,.02f)*ss(.0f,-.55f,e)+.015f;return mx(p.y-f,e*BS_*.6f)*.5f;}
static float slab(V p,float*f,int*a,int*b){float c=cosf(.62f),s=sinf(.62f),x=(p.x*c+p.z*s)*.78f,z=(p.z*c-p.x*s)*.78f+.5f*((int)floorf(x)&1);*a=floorf(x);*b=floorf(z);*f=mn(.5f-fabsf(x-*a-.5f),.5f-fabsf(z-*b-.5f));return (h2(*a,*b)-.5f);}
static float flo(V p,float*cr){float f;int a,b;float e=slab(p,&f,&a,&b);float d=ck(p.x,p.z);*cr=d;float near=ss(3.4f,.5f,len(v(p.x-BO.x,0,p.z-BO.z)));
 return p.y-e*(.05f+.16f*near)+.07f*ss(.060f,.0f,f)+ss(.040f,-.005f,d)*.12f-.03f*fbm(v(p.x*2.2f,1,p.z*2.2f),3)-.05f*ss(.26f,.05f,d)*near;}
static H map(V p){H h={1e9,0};float cr;U(&h,(p.y>.6f?p.y-.45f:flo(p,&cr)*.55f),1);
 {V q=bq(p);float b=len(sub(q,v(0,-2.8f,0)))-7.4f;if(b>.8f)U(&h,b*BS_*.9f,2);else{H g={1e9,0};king(q,&g);U(&h,g.d*BS_*.95f,g.id);if(p.y<.6f)U(&h,cloak(p,q),HCLOTH);}}
 // побиті колони й камінь
 for(int i=0;i<6;i++){static const float K_[6][3]={{-5.6f,8.2f,3.6f},{5.4f,11.5f,4.6f},{-2.6f,14.2f,5.2f},{3.1f,16.5f,2.1f},{-8.6f,13.f,5.6f},{8.8f,15.f,5.4f}};V w=rz(sub(p,v(K_[i][0],0,K_[i][1])),(h1(i)-.5f)*.14f);float H0=K_[i][2];float bb=len(v(w.x,0,w.z))-1.0f;if(bb>.3f){U(&h,bb,3);continue;}float a=atan2f(w.x,w.z);float d=smax(len(v(w.x,0,w.z))-.52f+.035f*fabsf(sinf(a*7)),w.y-H0+.7f*ns(v(w.x*2,i,w.z*2)),.05f);d=mn(d,box(sub(w,v(0,.12f,0)),v(.72f,.17f,.72f))-.03f);U(&h,(d-.03f*fbm(mul(p,3),3))*.75f,3);}
 for(int i=0;i<16;i++){float a=h1(i+3)*TAU,r=2.9f+h1(i+30)*3.6f;V c=v(BO.x+sinf(a)*r*1.25f,.05f,BO.z+cosf(a)*r);if(c.z<6.6f)continue;V w=sub(p,c);float bb=len(w)-.6f;if(bb>.2f){U(&h,bb,3);continue;}w=ry(rz(w,h1(i+7)*2),h1(i+9)*5);float s=.09f+.20f*h1(i+50)*h1(i+51)*1.6f;U(&h,(box(w,v(s,s*.7f,s*.85f))-.02f-.05f*ns(mul(w,5)))*.75f,3);}
 return h;}
static M mat(V p,V n,int id){M m={v(.1f,.1f,.1f),0,10,{0,0,0},0,0};if(id>=HSKIN){m=gmat(bq(p),v(dot(n,KX),dot(n,KY),dot(n,KZ)),id,v(0,0,0),0);m.a=mul(m.a,id==HCLOTH?1.5f:id==HCROWN?1.2f:.85f);m.sp*=.45f;return m;}
 float k=fbm(mul(p,2.3f),4);if(id==3){m.a=mixv(v(.085f,.060f,.056f),v(.21f,.150f,.135f),ss(-.3f,.35f,k));m.sp=.12f;m.gl=18;return m;}
 float f,cr;int a,b;float e=slab(p,&f,&a,&b);flo(p,&cr);m.a=mul(mixv(v(.040f,.024f,.026f),v(.118f,.070f,.066f),ss(-.32f,.36f,k+.35f*e)),.8f+.45f*h2(a+5,b));m.a=mul(m.a,.35f+.65f*ss(.0f,.07f,f));m.sp=.22f;m.gl=26;
 // темна кров під тілом
 {V q=bq(p);float r=len(v(q.x*.55f,(q.y+2.4f)*.42f,0))+.55f*fbm(v(p.x*1.1f,4,p.z*1.1f),4);float w=ss(2.05f,1.85f,r);m.a=mixv(m.a,v(.020f,.012f,.008f),w*.88f);m.sp=mix(m.sp,.55f,w)*ss(.02f,.09f,f);m.gl=mix(m.gl,38,w);}
 if(cr<.05f){float u=ss(.034f,-.006f,cr);m.e=mul(mixv(v(2.4f,.36f,.05f),v(5.f,1.9f,.5f),ss(.006f,-.022f,cr)),u*1.1f);m.ep=1;}return m;}
static V sky(V d){return mul(v(.050f,.016f,.018f),.5f+.8f*cl(.5f+fbm(v(d.x*2,d.y*3,4),4),0,1));}
static float fog(V p){return .010f+.020f*expf(-mx(p.y,0)*1.3f)*(1+fbm(v(p.x*.5f,p.y,p.z*.5f),3));}
static void setup(void){kinit();nG=0;for(int i=0;i<11;i++){float a=i*TAU/11+(h1(i+70)-.5f)*.4f;ray_(BO.x+sinf(a)*.5f,BO.z+cosf(a)*.5f,a,.026f+.022f*h1(i+80),11+(int)(9*h1(i+90)),0,i*37+5);}
#pragma omp parallel for
 for(int j=0;j<GN;j++)for(int i=0;i<GN;i++){float x=BO.x+((float)i/(GN-1)-.5f)*2*GS_,z=BO.z+((float)j/(GN-1)-.5f)*2*GS_,d=1;for(int k=0;k<nG;k++)d=mn(d,seg2d(x,z,SG[k]));CD[j][i]=d+.012f*ns(v(x*9,1,z*9));}
 C.ro=v(.3f,6.6f,-.6f);C.ta=v(.40f,-.30f,6.75f);C.fov=.66f;C.tmax=45;C.fogmax=26;C.giD=5;C.steps=190;C.np=2;C.nl=5;C.l[4]=(L){1,norm(v(.25f,.75f,-.75f)),.35f,v(.62f,.56f,.62f),0,0};C.l[0]=(L){1,norm(v(-.62f,.80f,.30f)),.07f,v(1.15f,.86f,.72f),0,.5f};C.l[1]=(L){1,norm(v(.75f,.30f,.62f)),.10f,v(1.15f,.20f,.15f),0,0};C.l[2]=(L){0,v(BO.x-1.7f,.75f,BO.z-2.6f),.5f,v(2.6f,.70f,.18f),1,.3f};C.l[3]=(L){0,v(BO.x+2.6f,.75f,BO.z-1.9f),.5f,v(2.6f,.70f,.18f),1,.3f};FOGA=v(.020f,.009f,.010f);}
