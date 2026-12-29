// Стіни: клітинка 32 на 16 і висота h, той самий розклад, що wallSet() у src/art.js.   wall <вид> <h> <варіант> <факел>
// вид: 1 катакомби, 2 цитадель, 5 крижаний палац.  варіант: 0 рівна, 1 мох чи руни, 2 стяг, 3 ніша або вікно
#include "d2.h"
static int T_,VR,TO,LOW;static float HH;
enum{BLK=1000,CAPS,MOS,MET,INL,CLT,HOL,SKU,ICE,IRO,WD,SNO,IVY};
static float ID;
I_ int md(int a,int p){return((a%p)+p)%p;}
// камені на грані: a вздовж, z угору; віддає глибину відносно площини
static float face(float a,float z,int L,float*id){float R=T_==1?.425f:.51f;int r=floorf(z/R);float zz=z/R-r;float sh=(r&1)*.5f,x=a+sh;int c=floorf(x);float fx=x-c;float sp=.36f+.28f*h2(r+L*9,VR*7+3);int cut=h2(r*3+L,VR*11+5)>(T_==1?.35f:.72f);float m0=mn(fx,1-fx);float q=0;if(cut){m0=mn(m0,fabsf(fx-sp));q=fx>sp;}
 float mz=mn(zz,1-zz)*R;float wb=.030f*ns(v(a*9+L*7,z*9,VR*3.1f))*(T_==1?1.4f:.5f);float m=mn(m0,mz)-(T_==1?.026f:.014f)+wb*.6f;*id=h2(r*13+L*31+(int)q*7,md(c,2)+VR*17*(fx>.12f&&fx<.88f));
 float e=ss(0,T_==1?.10f:.05f,m);float n=fbm(v(a*5+L*11+VR*2.3f*0,z*5,L*3.f),4);float d=-.075f*(1-e)+(*id-.5f)*(T_==1?.06f:.022f)+n*(T_==1?.055f:.022f);float cr=fabsf(ns(v(a*3.1f+VR*5,z*3.3f,9.5f)));if(*id>.6f&&cr<.035f)d-=.03f*(1-cr/.035f);return d;}
static float sk(V p,int*id){// череп у ніші
 float a=ell(sub(p,v(0,0,.03f)),v(.105f,.10f,.115f)),j=ell(sub(p,v(0,.035f,-.075f)),v(.06f,.06f,.055f));float d=smin(a,j,.05f);for(int s=-1;s<2;s+=2)d=smax(d,-(len(sub(p,v(s*.042f,.098f,.012f)))-.030f),.012f);d=smax(d,-(len(sub(p,v(0,.10f,-.035f)))-.014f),.01f);*id=SKU;return d;}
static H map(V p){H h={1e9,0};float i1,i2;
 // поверхня: x=1 права грань, y=1 ліва
 float dr=p.x-1,dl=p.y-1,top=p.z-HH;
 float z=p.z;float r1=0,r2=0;int cor=0;
 if(dr>-.35f&&dr<.35f)r1=face(p.y+7,z,0,&i1);else i1=.5f;if(dl>-.35f&&dl<.35f)r2=face(p.x+3,z,1,&i2);else i2=.5f;
 float cw=0;if(T_==2&&!LOW){float t=HH-z;cw=t<.42f?.05f+.045f*ss(.42f,.30f,t)-.03f*(t>.12f&&t<.17f):0;if(z<.42f)cw=.075f*ss(.46f,.40f,z);}
 if(cw>0){r1=r1*.25f+cw;r2=r2*.25f+cw;cor=1;}
 float a=dr-r1,b=dl-r2;
 // верх: плита з фаскою
 float ts=top+.012f*fbm(v(p.x*6,p.y*6,1),3)-.02f;float d=smax(smax(a,b,.05f),ts,.05f);
 // ніша або вікно на обох гранях
 float holeD=1e9;V lp;int fc=0;
 if(VR==3&&!LOW&&!TO){for(int f=0;f<2;f++){float u=(f?p.x:p.y)-.5f,w=(f?dl:dr),zc=z-1.12f;float arch=zc>.0f?l2(u,zc*.95f)-.245f:mx(fabsf(u)-.245f,-zc-.52f);float hl=mx(arch,-(w+.42f));if(hl<holeD){holeD=hl;fc=f;}
   // обвід із тесаного каменю
   float ring=mx(mx(fabsf(arch-.045f)-.05f,fabsf(w)-.07f),-zc-.56f);if(ring<.3f)d=smin(d,ring,.01f);}
  d=smax(d,-holeD,.02f);}
 U(&h,d*.72f,top>-.03f?CAPS:cor?INL+(0):BLK);
 if(h.id==INL){float t=HH-z;h.id=(T_==2&&t>.12f&&t<.30f)?MET:CAPS;}ID=a>b?i1:i2;
 if(VR==3&&!LOW&&!TO)for(int f=0;f<2;f++){float u=(f?p.x:p.y)-.5f,w=(f?dl:dr);V q=v(u,w+.17f,z-.78f);if(T_==1){int id;q.z=z-.79f;float s=sk(q,&id);U(&h,s*.8f,id);}
  else{for(int k=-1;k<2;k++)U(&h,mx(l2(u-k*.13f,w+.10f)-.022f,fabsf(z-1.1f)-.5f),IRO);for(int k=0;k<3;k++){float zz=z-.75f-k*.28f;U(&h,mx(l2(zz,w+.10f)-.020f,fabsf(u)-.25f),IRO);}U(&h,mx(mx(fabsf(u)-.25f,fabsf(w+.36f)-.03f),fabsf(z-1.0f)-.5f),HOL);}}
 if(T_==2&&VR==2&&!LOW&&!TO)for(int f=0;f<2;f++){float u=(f?p.x:p.y)-.5f,w=(f?dl:dr);float fo=.028f*sinf(u*26+f)+.012f*ns(v(u*8,z*3,f*5));float tip=.55f+.16f*(1-fabsf(u)/.25f)*-1+.12f;float D=mx(fabsf(u)-.25f,mx(z-2.02f,tip-z));U(&h,mx(D,fabsf(w-.10f-fo)-.018f)*.6f,CLT);U(&h,mx(l2(z-2.05f,w-.11f)-.03f,fabsf(u)-.31f),MET);for(int s=-1;s<2;s+=2)U(&h,len(v(u-s*.32f,w-.11f,z-2.05f))-.048f,MET);}
 if(TO){// скоба факела на лівій грані
  V q=v(p.x-.28f*0-.56f,dl,z);U(&h,cap(q,v(0,.02f,1.0f),v(0,.20f,1.12f),.03f,.03f),IRO);U(&h,cap(q,v(0,.20f,.88f),v(0,.22f,1.40f),.045f,.060f),WD);U(&h,mx(fabsf(l2(q.x,q.y-.22f)-.115f)-.02f,fabsf(q.z-1.40f)-.055f),IRO);}
 return h;}
static M wmat(int k,V p,V n){k+=1000;M m;memset(&m,0,sizeof m);m.bs=1;float f=fbm(mul(p,6),4),g=fbm(mul(p,1.7f),3);H hh=map(p);(void)hh;float id=ID;V a,b;
 if(T_==1){a=rgb(62,62,58);b=rgb(128,122,108);}else if(T_==2){a=rgb(66,48,46);b=rgb(126,98,90);}else{a=rgb(52,70,98);b=rgb(104,130,158);}
 switch(k){
 case BLK:case CAPS:{m.c=mixv(a,b,cl(.20f+id*.45f+f*.9f+g*.35f,0,1));if(k==CAPS)m.c=mul(m.c,1.05f);m.bump=T_==1?.8f:.45f;m.sp=T_==5?.35f:.05f;m.gl=T_==5?26:9;
  float dr=p.x-1,dl=p.y-1;float gp=face(dr>dl?p.y+7:p.x+3,p.z,dr>dl?0:1,&id);if(k==BLK&&gp<-.045f)m.c=mul(m.c,.45f);
  float wt=ss(.12f,.4f,fbm(v(p.x*2.6f,p.y*2.6f,p.z*.5f+3),3))*.35f;m.c=mul(m.c,1-wt); // патьоки
  float low=ss(1.1f,0,p.z);if(!LOW)m.c=mul(m.c,1-.42f*low);
  if(T_==1){float ms=ss(.02f,.22f,g*.8f+f*.35f+(VR==1?.02f:-.18f)+.16f*low+(k==CAPS?.05f:0));m.c=mixv(m.c,mixv(rgb(34,40,24),rgb(74,80,46),cl(.5f+f,0,1)),ms*.8f);m.bump+=ms*.5f;}
  if(T_==5){float s=ss(.02f,.20f,f*.4f+g*.7f+(k==CAPS?.10f:-.20f));m.c=mixv(m.c,rgb(176,190,208),s*.8f);}
 }break;
 case MET:m=mat(GOLD,p,n);m.c=mul(m.c,T_==2?.60f:.8f);if(T_==5)m.c=rgb(150,166,186);m.met=.6f;break;
 case IRO:m=mat(DARK,p,n);m.c=mul(m.c,.6f);break;
 case WD:m=mat(DWOOD,p,n);break;
 case CLT:{float dr=p.x-1,dl=p.y-1,u=(dr>dl?p.y:p.x)-.5f;V c=T_==5?rgb(44,70,124):rgb(118,20,24);float e=fabsf(u);if(e>.19f&&e<.225f)c=rgb(168,128,64);float q=e*1.1f+fabsf(p.z-1.42f)*.62f;if(q<.17f)c=rgb(176,136,68);if(q<.09f)c=T_==5?rgb(196,214,236):rgb(70,10,12);m.c=mul(c,.72f+.6f*(f+.4f));m.bump=.3f;}break;
 case HOL:m.c=rgb(10,8,10);if(T_==5)m.c=rgb(12,20,38);break;
 case SKU:m=mat(BONE,p,n);m.c=mul(m.c,.85f);break;
 default:m.c=a;}
 return m;}
int main(int c,char**a){ninit();CAPM=wmat;T_=atoi(a[1]);int h=atoi(a[2]);VR=atoi(a[3]);TO=c>4&&atoi(a[4]);LOW=h<30;float q=sqrtf(.5f),k=sqrtf(.75f);C.ppu=22.627f;HH=h/(k*C.ppu);C.W=32;C.H=16+h;C.r=v(q,-q,0);C.f=v(-k*q,-k*q,-.5f);C.d=v(.5f*q,.5f*q,-k);C.eps=.005f;C.tmax=16;C.spp=49;TS=4;
 V o=v(0,0,HH);C.o=add(add(o,mul(C.f,-7)),mul(C.r,-16/C.ppu));C.l=norm(add(add(mul(C.r,-.52f),mul(C.d,-.56f)),mul(C.f,-.62f)));LA=.46f;
 if(T_==2||T_==1)LK=.92f;renderTo(stdout);}
