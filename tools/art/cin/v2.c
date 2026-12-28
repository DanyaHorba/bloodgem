// Сторінка Vesperith II на сайті: замерзле море вночі, тороси по краях. Прохід 0 холодне світло, прохід 1 заграва від напису, що горить.
#include "cin.h"
#define NB 30
static struct{V p,b;float a,c,e;float r;}B[NB];static int nb;
static void slab(float x,float z,float h,float w,float th,float a,float c,float e){B[nb].p=v(x,0,z);B[nb].b=v(w,h,th);B[nb].a=a;B[nb].c=c;B[nb].e=e;B[nb].r=sqrtf(w*w+h*h+th*th)*1.15f+.2f;nb++;}
static float vor(float x,float z,int*id){int i=(int)floorf(x),j=(int)floorf(z);float a=9,b=9;for(int q=-1;q<2;q++)for(int p=-1;p<2;p++){float X=i+p+h2(i+p,j+q)-x,Z=j+q+h2(i+p+91,j+q+17)-z,d=sqrtf(X*X+Z*Z);if(d<a){b=a;a=d;*id=(i+p)*31+(j+q)*57;}else if(d<b)b=d;}return b-a;}
static float ter(float x,float z,float*sn){int id;float wx=x*.17f+fbm(v(x*.3f,3,z*.3f),2)*.22f,wz=z*.13f+fbm(v(x*.3f,9,z*.3f),2)*.22f,e=vor(wx,wz,&id);float up=.05f*(h1(id)-.5f);float far=ss(16,40,z);
 float s=fbm(v(x*.22f,5,z*.13f),4)+.30f*ss(3,9,fabsf(x)-z*.12f);s=mx(s-.03f-.42f*ss(5.5f,1.5f,fabsf(x+.5f*sinf(z*.45f))-z*.10f),0);*sn=s*3+mx(0,.10f-e)*3*(ns(v(x*.6f,1,z*.6f))*.5f+.4f);
 float r=mx(0,1-e/.055f);return up+s*.34f+r*r*(.05f+.20f*mx(0,ns(v(x*.9f,4,z*.9f))+.1f)*(1+far*3.5f))+fbm(v(x*2.1f,2,z*1.4f),3)*.022f+far*mx(0,ns(v(x*.35f,7,z*.5f)))*.5f;}
static H map(V p){H h={1e9,0};float s;if(p.y<2.2f)U(&h,(p.y-ter(p.x,p.z,&s))*.62f,1);else U(&h,p.y-1.6f,1);
 for(int i=0;i<nb;i++){V q=sub(p,B[i].p);float b=len(q)-B[i].r;if(b>.5f){U(&h,b,2);continue;}q=ry(q,B[i].a);q=rz(q,B[i].c);q=rx(q,B[i].e);V w=q;float n=ns(v(q.x*.9f+i*7,q.y*.9f,i))*.16f,m=ns(v(q.x*3.1f,q.y*3.1f,q.z*3.1f+i*3));q.z+=n*.5f;
  float d=box(q,B[i].b);{float sg=i&1?1:-1,hy=B[i].b.y,k=(q.x*sg*.90f+q.y*.44f)-hy*(.36f+.10f*h1(i*3))-ns(v(q.y*1.3f,i,2))*.13f;d=mx(d,k);k=(-q.x*sg*.55f+q.y*.835f)-hy*(.80f+.12f*h1(i*5))-ns(v(q.x*2.6f,i,5))*.12f;d=mx(d,k);k=(-q.x*sg*.97f+q.y*.24f)-hy*(.30f+.08f*h1(i*7))-ns(v(q.y*1.7f,i,8))*.10f;d=mx(d,k);d=mx(d,(q.z*(h1(i)>.5f?1:-1)*.93f+q.y*.36f)-hy*.33f-B[i].b.z*.25f);}
  d+=mx(0,m)*.035f+fabsf(ns(v(w.x*.5f,w.y*7,w.z*.5f+i)))*.022f;U(&h,d*.72f,2);}
 return h;}
static M mat(V p,V n,int id){M m={v(.1f,.1f,.1f),0,10,{0,0,0},0,0};float k=fbm(mul(p,1.6f),4),g=ns(mul(p,9));
 V snow=v(.62f,.68f,.76f),ice=v(.055f,.105f,.150f),pale=v(.20f,.31f,.39f);
 if(id==1){float s;int q;ter(p.x,p.z,&s);float t=ss(.02f,.20f,s+g*.05f+k*.10f);int q2;float e=vor(p.x*.9f+k*.5f,p.z*.7f+k*.5f,&q);float cr=ss(.045f,.0f,e)*.8f;float e2=vor(p.x*2.7f+k,p.z*2.0f,&q2);cr=mx(cr,ss(.04f,0,e2)*.35f);m.a=mixv(ice,pale,cl(cr+.18f*ss(0,.4f,k),0,1));m.a=mixv(m.a,snow,t);m.sp=mix(1.1f,.05f,t);m.gl=t>.5f?10:170;}
 else{float t=ss(.42f,.80f,n.y+g*.12f+k*.25f);float y=cl(p.y*.30f,0,1);m.a=mixv(v(.085f,.165f,.225f),v(.30f,.42f,.50f),cl(.30f+k*1.1f+y*.35f,0,1));float ly=ns(v(p.x*.7f,p.y*8,p.z*.7f));m.a=mul(m.a,.86f+.28f*ly);m.a=mixv(m.a,snow,t);m.a=mixv(m.a,snow,ss(.32f,.02f,p.y)*.6f);m.sp=mix(1.0f,.05f,t);m.gl=46;m.tr=.35f*(1-t);}
 return m;}
static V SD;static V sky(V d){float y=mx(d.y,0),s=mx(dot(d,SD),0);V c=mixv(v(.060f,.088f,.118f),v(.007f,.012f,.022f),ss(0,.40f,y));float cl_=fbm(v(d.x*2.2f/(y+.25f),4,1.5f/(y+.12f)),5);c=mul(c,.40f+1.5f*mx(0,cl_+.20f));c=add(c,mul(v(.05f,.065f,.08f),powf(s,6)));
 // далекі гори крижаного берега
 float a=atan2f(d.x,d.z),hh=.018f+.050f*rid(v(a*3.1f,2,5),4)*ss(.0f,.5f,fabsf(a)+.12f);if(d.y<hh)c=mixv(v(.020f,.030f,.044f),v(.060f,.082f,.105f),ss(.3f,1.f,d.y/hh)*(.4f+.6f*rid(v(a*16,d.y*40,3),3)));return c;}
static float fog(V p){float y=mx(p.y,0);return .0022f+.012f*expf(-y*1.6f)*ss(9,40,p.z);}
static void setup(void){
 slab(-5.9f,9.0f,3.9f,1.35f,.50f,.55f,.26f,-.20f);slab(-7.5f,10.8f,5.0f,1.7f,.62f,.25f,-.10f,.16f);slab(-5.2f,8.0f,1.5f,.9f,.28f,-.4f,.62f,-.15f);slab(-4.5f,10.4f,1.25f,.7f,.24f,.9f,-.5f,.3f);slab(-8.9f,8.2f,2.3f,1.1f,.36f,.8f,.5f,.1f);
 slab(6.0f,9.4f,3.4f,1.2f,.46f,-.5f,-.30f,-.18f);slab(7.9f,11.0f,5.2f,1.7f,.62f,-.2f,.10f,.14f);slab(5.3f,8.4f,1.25f,.85f,.26f,.5f,-.70f,-.1f);slab(7.4f,7.6f,1.9f,1.0f,.32f,-.9f,.42f,.2f);slab(4.7f,11.6f,1.0f,.6f,.22f,-.9f,.45f,.3f);
 slab(-3.9f,5.4f,.62f,.55f,.18f,.3f,.9f,.1f);slab(3.7f,5.2f,.55f,.60f,.17f,-.5f,-.95f,.2f);
 slab(-11.5f,19,2.6f,1.5f,.5f,.3f,.25f,0);slab(-9.2f,22,1.9f,1.2f,.4f,-.3f,-.4f,.1f);slab(11.8f,20,2.8f,1.6f,.5f,-.3f,-.22f,.1f);slab(9.0f,24,1.7f,1.2f,.4f,.5f,.45f,0);slab(-3.8f,27,1.0f,1.1f,.35f,.4f,-.7f,0);slab(3.2f,30,1.2f,1.2f,.35f,-.5f,.6f,0);slab(-14,30,3.0f,1.8f,.5f,.1f,-.2f,0);slab(15,32,3.3f,1.9f,.5f,-.2f,.2f,0);slab(-7,38,1.8f,1.6f,.5f,0,.5f,0);slab(7.6f,40,1.9f,1.7f,.5f,.3f,-.5f,0);
 if(T>.5f)for(int i=0;i<nb;i++){float k=ss(3,40,B[i].p.z);B[i].p.x*=mix(.46f,.55f,k);if(i<12)B[i].p.z+=2.6f;} // T=1: вузький кадр для телефону
 if(T<.5f)for(int i=0;i<12;i++)B[i].p.x*=1.13f; // щоб не лізли під літери
 for(int i=0;i<nb;i++){float s;B[i].p.y=ter(B[i].p.x,B[i].p.z,&s)-.1f;}
 float s;C.ro=v(0,1.75f,0);C.ta=v(0,1.70f,10);C.fov=.80f;C.tmax=90;C.fogmax=70;C.giD=8;C.steps=190;C.np=2;SD=norm(v(-.35f,.55f,.62f));C.nl=8;
 C.l[0]=(L){1,norm(v(-.62f,.62f,-.18f)),.05f,mul(v(.60f,.78f,.98f),.62f),0,.4f};C.l[1]=(L){1,norm(v(.55f,.55f,.55f)),.12f,mul(v(.45f,.66f,.95f),.34f),0,0};C.l[2]=(L){1,norm(v(.1f,1,-.4f)),.7f,v(.045f,.060f,.085f),0,0};
 for(int i=0;i<5;i++)C.l[3+i]=(L){0,v((-5.2f+i*1.9f)*(T>.5f?.45f:1),T>.5f?4.4f:3.5f,11.0f),.6f,mul(v(1.f,.36f,.075f),17.f),1,.5f};FOGA=v(.020f,.030f,.042f);}
