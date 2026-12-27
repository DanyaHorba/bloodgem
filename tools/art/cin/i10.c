// Назва: ковані літери стоять у темряві на мокрому камені, світло повзе по них збоку
#include "cin.h"
static float*SD_;static int SW,SHh;static float SC;
static float gly(float x,float y){float u=x/SC+SW*.5f,w=SHh*.5f-y/SC;float ou=mx(0,mx(-u,u-(SW-2))),ow=mx(0,mx(-w,w-(SHh-2)));u=cl(u,0,SW-2.01f);w=cl(w,0,SHh-2.01f);int i=(int)u,j=(int)w;u-=i;w-=j;float*q=SD_+j*SW+i;return(mix(mix(q[0],q[1],u),mix(q[SW],q[SW+1],u),w)+ou+ow)*SC;}
static H map(V p){H h={1e9,0};float f=p.y+1.02f-fbm(v(p.x*1.1f,3,p.z*1.1f),4)*.10f;{float gx=p.x*.55f+floorf(p.z*.8f)*.5f,gz=p.z*.8f;float j=mx(fabsf(gx-floorf(gx)-.5f),fabsf(gz-floorf(gz)-.5f));f+=ss(.45f,.5f,j)*.05f;}U(&h,f*.8f,1);
 float g=gly(p.x,p.y);if(g>.5f||fabsf(p.z)>.8f){U(&h,mx(g*.8f,fabsf(p.z)-.5f),2);}else{float ch=fbm(v(p.x*5,p.y*5,p.z*5),4)*.018f+mx(0,rid(v(p.x*1.7f,p.y*1.7f,p.z*2),4)-.76f)*.30f;g+=ch;float bev=mn(.20f,-g*1.25f+.015f);float d=mx(g,fabsf(p.z)-.10f-bev);U(&h,d*.62f,2);}
 U(&h,(3.2f-p.z+rid(mul(p,.7f),4)*.5f)*.8f,3);return h;}
static M mat(V p,V n,int id){M m={v(.05f,.05f,.05f),0,10,{0,0,0},0,0};float k=fbm(mul(p,4),4);if(id==1){m.a=v(.040f,.036f,.036f);m.sp=.9f*ss(-.25f,.2f,k);m.gl=90;}if(id==2){float ru=ss(-.02f,.30f,k+.25f*ns(mul(p,17)));m.a=mixv(v(.085f,.082f,.085f),v(.115f,.042f,.018f),ru);m.sp=mix(1.5f,.25f,ru);m.gl=mix(38,12,ru);}if(id==3)m.a=v(.055f,.048f,.048f);return m;}
static V sky(V d){return v(0,0,0);}static float fog(V p){return .035f*(1+fbm(v(p.x*.7f,p.y*.9f,p.z*.7f),3)*1.1f);}
static void setup(void){FILE*F=fopen("/tmp/cin/title.sdf","rb");int hd[2];fread(hd,4,2,F);SW=hd[0];SHh=hd[1];SD_=malloc(4*SW*SHh);fread(SD_,4,SW*SHh,F);fclose(F);SC=7.6f/(SW-80);
 C.ro=v(0,-.25f,-7.2f);C.ta=v(0,.0f,0);C.fov=.74f;C.tmax=18;C.fogmax=12;C.giD=4;C.np=3;C.nl=4;C.eps=.0006f;C.l[0]=(L){0,v(0,4.6f,-1.5f),.8f,mul(v(.42f,.50f,.66f),6.5f),0,.2f};C.l[1]=(L){0,v(-5.2f+8.6f*A,1.6f-.5f*sinf(A*PI),-3.4f),.25f,mul(v(1,.66f,.38f),19),1,.4f};C.l[2]=(L){0,v(.4f,-.1f,2.1f),.35f,mul(v(1,.085f,.035f),12),2,.7f};C.l[3]=(L){0,v(4.4f,.3f,-2.2f),.18f,mul(v(1,.36f,.16f),6),2,.3f};}
