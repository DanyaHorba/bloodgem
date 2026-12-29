// Весперіт у бою: той самий бог, що в кат-сценах (../cin/godhead.h): шолом-каптур із темрявою замість лиця, двоє скошених очей,
// зубчаста корона, оленячі роги, наплічники з плит, віяла кам'яних кристалів, подертий плащ.
// Форма описана функціями відстані, тут же скелет і рухи. lord <кадр> <напрям 0..7> <масштаб> <файл>  -> RGBA + світіння
#define main cin_main
#include "../cin/cin.h"
#undef main
static H map(V p){H h={0,0};return h;}static M mat(V p,V n,int id){M m={{0}};return m;}static V sky(V d){return d;}static float fog(V p){return 0;}static void setup(void){}
typedef struct{V o,x,y,z;}F;          // система відліку кістки
I_ V tl(F*f,V p){V q=sub(p,f->o);return v(dot(q,f->x),dot(q,f->y),dot(q,f->z));}
I_ V tw(F*f,V q){return add(f->o,add(add(mul(f->x,q.x),mul(f->y,q.y)),mul(f->z,q.z)));}
I_ V td(F*f,V q){return add(add(mul(f->x,q.x),mul(f->y,q.y)),mul(f->z,q.z));}
enum{BARK=1,ROCK,HORN,SPIKE,IRON,TOOTH,EYE,MOSS,ROOT,MAW,CLAW,HELM,VOID_,CLOTH,CROWN};
typedef struct{float d;int id;V q;}K;
#define UU(D,I,Q) {float d_=D;if(d_<k->d){k->d=d_;k->id=I;k->q=Q;}}
/* --- поза --- */
enum{PY,PZ,LEAN,TWIST,ROLL,HP,HY,JAW,RX,RY,RZ,LX,LY,LZ,FRZ,FRY,FLZ,FLY,FLARE,CURL,EYEK,GLOW,SPR,DROOP,NPK};
static const float IDLE[NPK]={1.50f,.12f,.24f,0,0,-.06f,0,.10f, 1.56f,1.00f,-.62f, 1.50f,.92f,-.48f, -.20f,0,.24f,0, .80f,.45f,1,.75f,.60f,0};
static float P[NPK];
typedef struct{float t;float k[NPK];}KF;
static void lerpk(const float*a,const float*b,float u){u=u*u*(3-2*u);for(int i=0;i<NPK;i++)P[i]=mix(a[i],b[i],u);}
static void seq(const float(*k)[NPK],const float*t,int n,float u){if(u<=t[0]){memcpy(P,k[0],sizeof P);return;}for(int i=1;i<n;i++)if(u<=t[i]){lerpk(k[i-1],k[i],(u-t[i-1])/(t[i]-t[i-1]));return;}memcpy(P,k[n-1],sizeof P);}
#ifdef THR
static void sit(const char*an,float u);
#endif
static void pose(const char*an,float u){memcpy(P,IDLE,sizeof P);float a=u*TAU,s=sinf(a),c=cosf(a);
#ifdef THR
 sit(an,u);
#endif
 if(!strcmp(an,"idle")){P[PY]+=.025f*s;P[LEAN]+=.025f*s;P[HP]+=.05f*sinf(a-.8f);P[HY]=.06f*c;P[RY]+=.05f*sinf(a-.5f);P[LY]+=.05f*sinf(a-1.1f);P[RX]+=.04f*s;P[LX]+=.04f*s;P[FLARE]+=.16f*sinf(a-.4f);P[CURL]+=.12f*sinf(a-1.5f);P[JAW]+=.05f*sinf(a-1);P[GLOW]+=.25f*s;}
 if(!strcmp(an,"walk")){P[FRZ]=-.62f*c;P[FLZ]=.62f*c;P[FRY]=.34f*mx(0,s);P[FLY]=.34f*mx(0,-s);P[PY]+=.05f*cosf(2*a)-.04f;P[LEAN]+=.10f;P[ROLL]=-.09f*s;P[TWIST]=.16f*c;P[RZ]+=.55f*c-.1f;P[LZ]-=.55f*c+.1f;P[RY]+=.10f*fabsf(s)-.05f;P[LY]+=.10f*fabsf(s)-.05f;P[HY]=-.08f*c;P[HP]=-.16f;}
 if(!strcmp(an,"atk")){static const float k[5][NPK]={
  {1.50f,.12f,.24f,0,0,-.06f,0,.10f,1.56f,1.00f,-.62f,1.50f,.92f,-.48f,-.20f,0,.24f,0,.80f,.45f,1,.75f,.60f,0},
  {1.58f,.30f,-.20f,0,0,-.30f,0,.55f,1.25f,4.45f,.10f,1.18f,4.50f,.14f,-.24f,0,.26f,0,.95f,.95f,1,1,.62f,0},
  {1.10f,-.12f,.84f,0,0,-.36f,0,.80f,.56f,.28f,-1.78f,.52f,.26f,-1.76f,-.50f,0,.56f,0,.75f,1,1,1,.74f,0},
  {1.06f,-.12f,.90f,0,0,-.40f,0,.60f,.62f,.24f,-1.74f,.58f,.24f,-1.72f,-.50f,0,.56f,0,.45f,1,1,.9f,.74f,0},
  {1.32f,.04f,.52f,0,0,-.20f,0,.22f,1.24f,.70f,-1.10f,1.20f,.66f,-1.04f,-.28f,0,.30f,0,.35f,.6f,1,.8f,.64f,0}};static const float t[5]={0,.42f,.60f,.80f,1};seq(k,t,5,u);}
 if(!strcmp(an,"cast")){static const float k[4][NPK]={
  {1.50f,.12f,.24f,0,0,-.06f,0,.10f,1.56f,1.00f,-.62f,1.50f,.92f,-.48f,-.20f,0,.24f,0,.80f,.45f,1,.75f,.60f,0},
  {1.30f,.10f,.56f,0,0,.14f,0,.10f,.80f,1.30f,-1.05f,.78f,1.26f,-1.02f,-.24f,0,.26f,0,.05f,.95f,1,.9f,.62f,0},
  {1.60f,.22f,-.12f,0,0,-.36f,0,1.0f,2.06f,2.50f,-.46f,2.02f,2.56f,-.38f,-.28f,0,.28f,0,1,.08f,1,1.3f,.66f,0},
  {1.59f,.22f,-.09f,0,0,-.32f,0,.9f,2.10f,2.42f,-.50f,2.06f,2.48f,-.42f,-.28f,0,.28f,0,.94f,.12f,1,1.2f,.66f,0}};static const float t[4]={0,.18f,.46f,1};seq(k,t,4,u);if(u>.4f){float q=u*7;P[HY]=.05f*sinf(q*2.6f);P[RY]+=.05f*sinf(q*2.1f);P[LY]+=.05f*sinf(q*2.4f+1);P[FLARE]+=.05f*sinf(q*3);}}
 if(!strcmp(an,"die")){static const float k[6][NPK]={
  {1.48f,.30f,-.14f,.10f,.05f,-.36f,.1f,.9f,1.80f,1.95f,-.25f,1.66f,1.70f,-.10f,-.18f,0,.30f,0,.85f,.2f,1,1.2f,.60f,0},
  {1.15f,.20f,.28f,.18f,.10f,.15f,.1f,.6f,1.45f,1.10f,-.60f,.60f,1.50f,-.70f,-.30f,0,.46f,0,.55f,.5f,.8f,.9f,.62f,.2f},
  {.60f,.10f,.66f,.12f,.08f,.30f,.05f,.4f,1.30f,.22f,-1.05f,1.10f,.24f,-.95f,-.10f,0,.74f,0,.35f,.3f,.6f,.6f,.60f,.4f},
  {.50f,.05f,.92f,.08f,.10f,.46f,0,.3f,1.42f,.14f,-1.25f,1.40f,.14f,-1.05f,.20f,0,.80f,0,.15f,.2f,.35f,.35f,.60f,.7f},
  {.44f,.00f,1.14f,.06f,.12f,.50f,-.1f,.25f,1.62f,.12f,-1.30f,1.66f,.12f,-.95f,1.05f,-.02f,1.25f,-.02f,.0f,.15f,.15f,.15f,.62f,1.f},
  {.34f,-.02f,1.28f,.05f,.16f,.42f,-.2f,.2f,1.74f,.10f,-1.24f,1.78f,.10f,-.86f,1.40f,-.03f,1.56f,-.03f,-.05f,.12f,0,.05f,.64f,1.3f}};static const float t[6]={0,.17f,.36f,.55f,.80f,1};seq(k,t,6,u);}
 if(!strcmp(an,"rise")){static const float k[6][NPK]={ // спить згорблений, розплющує очі, підводиться
  {.52f,.10f,1.02f,0,0,.62f,0,0,1.18f,.16f,-1.00f,1.14f,.16f,-.94f,-.10f,0,.50f,0,-.25f,.75f,0,.05f,.56f,.15f},
  {.53f,.10f,1.00f,0,0,.50f,0,0,1.18f,.16f,-1.00f,1.14f,.16f,-.94f,-.10f,0,.50f,0,-.22f,.75f,.55f,.2f,.56f,.12f},
  {.56f,.10f,.96f,0,0,-.05f,0,.05f,1.18f,.16f,-1.00f,1.14f,.16f,-.94f,-.10f,0,.50f,0,-.10f,.7f,1,.5f,.56f,.08f},
  {1.02f,.14f,.66f,0,0,-.26f,0,.15f,1.24f,.22f,-1.02f,1.20f,.22f,-.96f,-.18f,0,.40f,0,.15f,.6f,1,.8f,.58f,0},
  {1.58f,.24f,-.04f,0,0,-.32f,0,.75f,1.86f,1.50f,-.40f,1.82f,1.46f,-.34f,-.18f,0,.26f,0,1,.15f,1,1.3f,.60f,0},
  {1.50f,.12f,.24f,0,0,-.06f,0,.10f,1.56f,1.00f,-.62f,1.50f,.92f,-.48f,-.20f,0,.24f,0,.80f,.45f,1,.75f,.60f,0}};static const float t[6]={0,.12f,.30f,.55f,.80f,1};seq(k,t,6,u);}
}
#ifdef THR
#include "sit.h"
#endif
static void post(void){float k=cl((P[PY]-.7f)/.7f,0,1);P[PY]+=.36f*k;P[LEAN]*=mix(1,.62f,k);P[HP]*=.8f;}
/* --- скелет --- */
static F Tr,Hd,Ha[2];static V Pv,Sh[2],El[2],Hn[2],Hp_[2],Kn[2],Ft[2],AF[2];
static V S0[24],S1[24],S2[24];static float SR[24];static int nS;static V FA[2][4],FB[2][4],FC_[2][4];static V R0[26][4];static int nR;
static V ik(V a,V b,float l0,float l1,V hint){V d=sub(b,a);float L=len(d);L=mn(L,(l0+l1)*.995f);d=norm(d);float x=(l0*l0-l1*l1+L*L)/(2*L),h=sqrtf(mx(0,l0*l0-x*x));V n=norm(sub(hint,mul(d,dot(hint,d))));return add(a,add(mul(d,x),mul(n,h)));}
static V rot(V p,float lean,float tws,float rol){p=rz(p,rol);p=ry(p,tws);return rx(p,-lean);}
static float PA[2];static V CT,CB,CU,CN_;static float CLN,CSG;static int GI;static void ainit(void);
static void rig(void){if(!GI){GI=1;ainit();}post();Pv=v(0,P[PY],P[PZ]);
 #define RT(q) rot(q,P[LEAN],P[TWIST],P[ROLL])
 Tr.x=RT(v(1,0,0));Tr.y=RT(v(0,1,0));Tr.z=RT(v(0,0,1));Tr.o=add(Pv,td(&Tr,v(0,.92f,-.02f)));
 V hx=rx(ry(v(1,0,0),P[HY]),-P[HP]),hy=rx(ry(v(0,1,0),P[HY]),-P[HP]),hz=rx(ry(v(0,0,1),P[HY]),-P[HP]);Hd.x=td(&Tr,hx);Hd.y=td(&Tr,hy);Hd.z=td(&Tr,hz);
 // голова дивиться вперед, навіть коли тулуб нахилений: частково випрямляємо
 {float un=P[LEAN]*(P[EYEK]>.3f?.62f:.15f);V X=Hd.x,Y=Hd.y,Z=Hd.z;Hd.x=rx(X,un);Hd.y=rx(Y,un);Hd.z=rx(Z,un);}
 Hd.o=add(tw(&Tr,v(0,1.16f,-.10f)),mul(Hd.z,-.14f));
 for(int i=0;i<2;i++){float s=i?-1:1;Sh[i]=tw(&Tr,v(s*1.16f,.26f,.0f));V h=i?v(-P[LX],P[LY],P[LZ]):v(P[RX],P[RY],P[RZ]);float L=len(sub(h,Sh[i]));h.y+=.20f*ss(.5f,1.f,h.y);L=len(sub(h,Sh[i]));if(L>2.20f)h=add(Sh[i],mul(sub(h,Sh[i]),2.20f/L));PA[i]=.55f*ss(1.6f,4.2f,h.y);Hn[i]=h;El[i]=ik(Sh[i],h,1.10f,1.16f,v(s*(.9f+.5f*ss(2.6f,3.6f,h.y)),-.10f,.75f-.55f*ss(2.6f,3.6f,h.y)));AF[i]=norm(sub(h,El[i]));
  Hp_[i]=add(Pv,add(mul(Tr.x,s*.38f),v(0,-.05f,0)));Ft[i]=v(s*P[SPR],.10f+(i?P[FLY]:P[FRY]),i?P[FLZ]:P[FRZ]);Kn[i]=ik(Hp_[i],add(Ft[i],v(0,.10f,.05f)),.93f,.92f,v(s*.45f,.2f,-1));
  // кисть
  F*f=&Ha[i];f->o=h;f->y=AF[i];f->x=norm(sub(v(s,0,0),mul(f->y,dot(v(s,0,0),f->y))));f->z=cross(f->x,f->y);if(i)f->z=mul(f->z,-1);float cu=P[CURL];
  for(int j=0;j<4;j++){V b,m,e;if(j<3){float o=(j-1)*.17f;b=v(o,.20f,-.02f);float a1=.25f+cu*.95f,a2=a1+.35f+cu*1.25f;V d1=norm(v(o*1.5f*(1-cu*.6f),cosf(a1),-sinf(a1))),d2=norm(v(o*.8f*(1-cu),cosf(a2),-sinf(a2)));m=add(b,mul(d1,.27f));e=add(m,mul(d2,.36f));}else{b=v(-.17f,.05f,-.08f);m=add(b,norm(v(-.10f,.10f,-.16f)));m=add(b,mul(norm(sub(m,b)),.22f));e=add(m,mul(norm(v(.10f*cu,.25f,-.12f)),.26f));}FA[i][j]=tw(f,b);FB[i][j]=tw(f,m);FC_[i][j]=tw(f,e);}
 }
 // віяла кристалів: від наплічників угору й убік, наче друга корона
 nS=0;float fl=P[FLARE],dr=P[DROOP];static const float CR_[8][6]={{.98f,.42f,.10f,1.24f,1.62f,.185f},{1.12f,.44f,.06f,.98f,2.05f,.20f},{1.26f,.36f,.08f,.68f,2.02f,.195f},{1.38f,.22f,.04f,.36f,1.72f,.17f},{1.44f,.02f,.0f,.0f,1.20f,.135f},{1.10f,.40f,.36f,.84f,1.46f,.16f},{1.30f,.24f,.36f,.42f,1.32f,.15f},{.86f,.36f,.36f,1.34f,1.20f,.15f}};
 for(int i=0;i<2;i++){float s=i?-1:1;for(int j=0;j<8;j++){const float*c=CR_[j];float w=h1(j*7+i*31)-.5f,a=c[3]+(fl-.8f)*.22f*(1-j*.08f)-dr*.42f+w*.12f+PA[i];V d=norm(v(s*cosf(a),sinf(a),.10f+c[2]*.9f+w*.30f));V b=v(s*c[0],c[1]-dr*.10f,c[2]);float L=c[4]*(1+w*.26f);S0[nS]=tw(&Tr,sub(b,mul(d,.10f)));S2[nS]=tw(&Tr,add(b,mul(d,L)));S1[nS]=mul(add(S0[nS],S2[nS]),.5f);SR[nS]=c[5];nS++;}}
 for(int j=0;j<5;j++){float y=.66f-.34f*j;V b=v((h1(j+90)-.5f)*.16f,y,.52f-.04f*fabsf(j-1.5f));V d=norm(v((h1(j+60)-.5f)*.5f,.75f-.12f*j-.3f*dr,1));float L=.72f-.07f*j;S0[nS]=tw(&Tr,b);S2[nS]=tw(&Tr,add(b,mul(d,L)));S1[nS]=mul(add(S0[nS],S2[nS]),.5f);SR[nS]=.12f;nS++;}
 // плащ: полотно від плечей до землі, важке, тягнеться слідом
 CT=tw(&Tr,v(0,.52f,.50f));{float dy=mx(CT.y-.10f,.02f),L=3.25f;float ex=sqrtf(mx(L*L-dy*dy,.09f));ex=mn(ex,.62f+1.5f*ss(2.2f,.9f,CT.y));CB=v(CT.x+(P[FRZ]-P[FLZ])*.10f,.08f,CT.z+ex);CU=sub(CB,CT);CLN=len(CU);CSG=.62f*ss(2.3f,1.3f,CT.y);CU=mul(CU,1/CLN);CN_=norm(cross(v(1,0,0),CU));if(CN_.z+CN_.y<0)CN_=mul(CN_,-1);}
 // коріння, що звисає з пояса й передпліч
 nR=0;for(int j=0;j<11;j++){float a=(j+.5f)/11*TAU;V b=add(Pv,td(&Tr,v(sinf(a)*.50f,-.02f+.1f*h1(j),cosf(a)*.40f)));float L=mn(.42f+.40f*h1(j+5),b.y-.03f),z=sinf(a*2+P[PY]*9+P[FRZ]*2)*.05f;V o=v(sinf(a),0,cosf(a));R0[nR][0]=b;for(int q=1;q<4;q++)R0[nR][q]=add(b,add(mul(o,.10f+.05f*q*(h1(j*3+q))),v(z*q+(h1(j*9+q)-.5f)*.12f,-L*q/3,(h1(j*11+q)-.5f)*.12f)));nR++;}
 for(int i=0;i<2;i++)for(int j=0;j<4;j++){float t=.25f+.19f*j;V b=add(El[i],mul(sub(Hn[i],El[i]),t));b=add(b,v((h1(j+i*8)-.5f)*.2f,-.20f,(h1(j+i*8+3)-.5f)*.2f));float L=mn(.22f+.30f*h1(j+i*5+40),mx(b.y-.02f,.02f));R0[nR][0]=b;for(int q=1;q<4;q++)R0[nR][q]=add(b,v((h1(j*7+q+i)-.5f)*.12f,-L*q/3,(h1(j*5+q+i)-.5f)*.12f));nR++;}
}
/* --- форма --- */
static float seg2(V p,V a,V b,V c,float r0,float r1,float r2){return mn(cap(p,a,b,r0,r1),cap(p,b,c,r1,r2));}
I_ float bs(V p,V a,V b,float r){V m=mul(add(a,b),.5f);return len(sub(p,m))-len(sub(a,b))*.5f-r;}
static float rock(V q){return (rid(v(q.x*2.1f,q.y*1.5f,q.z*2.1f),4)-.52f);}
#define HS .70f
/* голова та сама, що в кат-сценах; роги: головна гілка дугою, від неї зубці, як у старого оленя */
static V ab0[400],ab1[400];static float aq0[400],aq1[400];static int anb,acs[4],anc;static V abc_[4];static float abr[4];
static void aseg(V p,V e,float q0,float q1){ab0[anb]=p;ab1[anb]=e;aq0[anb]=q0;aq1[anb]=q1;anb++;}
static void atine(V p,V d,V up,float L,float q,int sd,int n){int k=3;for(int i=0;i<k;i++){d=norm(add(d,add(mul(up,.30f),v((h1(sd*3+i)-.5f)*.3f,(h1(sd*5+i)-.5f)*.3f,(h1(sd*7+i)-.5f)*.3f))));float l=L*(.42f-.05f*i);V e=add(p,mul(d,l));float q1=i==k-1?.014f:q*(.84f-.12f*i);aseg(p,e,q,q1);if(n&&i==1&&h1(sd*9)>.35f)atine(e,norm(add(d,v((h1(sd)-.5f)*1.6f,.5f,(h1(sd+2)-.5f)*1.2f))),up,L*.5f,q1*.75f,sd*3+1,0);p=e;q=q1;}}
static void abeam(V p,V d,float s,float L,float q,int n,int sd){V up=v(0,1,0);for(int i=0;i<n;i++){float k=i/(float)n;V bend=v(s*(k<.45f?.34f:-.30f),.20f+.22f*k,(h1(sd+i)-.55f)*.34f);d=norm(add(d,add(mul(bend,.62f),v(0,(h1(sd*5+i)-.5f)*.30f,0))));float l=L*(.92f-.35f*k)*(.8f+h1(sd*7+i)*.45f);V e=add(p,mul(d,l));float q1=q*.86f;aseg(p,e,q,q1);if(i<n-1&&i!=1){V t=norm(add(mul(d,.35f),v(s*((h1(sd*11+i)-.62f)*1.1f),.62f,-.55f+h1(sd*13+i)*.7f)));atine(e,t,up,L*(1.25f+h1(sd*17+i)*1.1f)*(1-.45f*k),q1*.72f,sd*19+i,1);}p=e;q=q1;}atine(p,d,up,L*1.1f,q,sd*23,1);atine(p,norm(add(d,v(s*.9f,-.1f,.3f))),up,L*.9f,q*.8f,sd*29,0);}
static void ainit(void){anb=anc=0;for(int s=-1;s<2;s+=2){int st=anb;abeam(v(s*.50f,.62f,.12f),norm(v(s*.86f,.62f,.22f)),s,.56f,.205f,7,s>0?31:79);acs[anc]=st;V m=v(0,0,0);for(int i=st;i<anb;i++)m=add(m,ab1[i]);m=mul(m,1.f/(anb-st));abc_[anc]=m;abr[anc]=0;for(int i=st;i<anb;i++)abr[anc]=mx(abr[anc],mx(len(sub(ab0[i],m)),len(sub(ab1[i],m)))+.2f);anc++;}acs[anc]=anb;}
static float antl(V p){float d=1e9;for(int c=0;c<anc;c++){float b=len(sub(p,abc_[c]))-abr[c];if(b>.5f){d=mn(d,b);continue;}for(int i=acs[c];i<acs[c+1];i++)d=mn(d,cap(p,ab0[i],ab1[i],aq0[i],aq1[i]));}return d<.1f?d+ns(v(p.x*9,p.y*3,p.z*9))*.022f:d;}
static void head_(V p,K*k);
static void head(V w,K*k){V p=mul(tl(&Hd,w),1/HS);K z={1e9f};head_(p,&z);z.d*=HS;if(z.d<k->d)*k=z;}
static void head_(V p,K*k){float ha=antl(p)*.88f;UU(ha,HORN,p);float B=len(sub(p,v(0,.15f,0)))-1.75f;if(B>.5f){UU(B,HELM,p);return;}V q=v(fabsf(p.x),p.y,p.z);float jo=P[JAW]*.16f;
 float y=cl((p.y+.95f)/1.75f,0,1);float rr=len(v(p.x*1.06f,0,p.z*.96f));float d=smax(rr-mix(.80f,.60f,y),mx(p.y-.74f,-.98f-jo-p.y),.14f);
 d=smin(d,cap(q,v(0,.40f,-.74f),v(.62f,.62f,-.34f),.120f,.080f),.08f);                       // насуплене надбрів'я
 d=smin(d,cap(p,v(0,.42f,-.76f),v(0,.86f,-.60f),.08f,.03f),.06f);
 d=smin(d,cap(q,v(.56f,.22f,-.46f),v(.36f,-.92f-jo,-.72f),.13f,.05f),.10f);                    // нащічники гострі донизу
 d=smin(d,cap(q,v(.70f,.0f,-.10f),v(.62f,-.95f-jo,-.10f),.10f,.12f),.12f);
 float op_=mx(mx(q.x-.45f+.22f*mx(0,-.1f-p.y),p.y-.34f-.20f*q.x),-.86f-jo-p.y);d=smax(d,-mx(op_,p.z+.10f),.05f);
 float gr=rid(v(p.x*2.6f,p.y*1.3f,p.z*2.6f),4);d-=(gr-.55f)*.085f+fbm(mul(p,10),2)*.012f;UU(d*.72f,HELM,p);
 UU(ell(sub(p,v(0,-.15f,.22f)),v(.60f,.80f,.42f))*.8f,VOID_,p);
 {V e=sub(q,v(.215f,.055f,-.40f));e=rz(e,-.30f);float oy=.066f*P[EYEK];if(P[EYEK]>.06f)UU(ell(e,v(.165f,mx(oy,.004f),.05f))*.6f,EYE,p);}
 if(p.y<-.2f&&p.y>-1.3f){float w=q.x/.115f;int i=(int)floorf(w);int sd=p.x>0?20:0;if(i<4){float x=(w-i-.5f)*.115f;float L=.24f+.18f*h1(i+sd+3)+(i==2?.12f:0);float z0=-.70f+.05f*i;UU(cap(v(x,p.y,p.z),v(0,-.90f-jo,z0+.06f),v((h1(i+sd)-.5f)*.03f,-.86f-jo+L,z0),.054f,.008f)*.7f,TOOTH,p);}}
 // корона: обруч і нерівні зубці
 {float a=atan2f(p.x,p.z)/TAU*11;int i=(int)floorf(a);float u=a-i-.5f;float R=.67f,r=len(v(p.x,0,p.z));float H0=.38f+.34f*h1((i+11)*3+2)+((i&1)?.14f:0);float c=cl((p.y-.70f)/H0,0,1);float s_=mx(fabsf(r-R-.14f*c)-.048f*(1-.6f*c),mx(fabsf(u)*TAU/11*r-.165f*(1-c)-.006f,mx(p.y-.70f-H0,.60f-p.y)));s_=mn(s_,mx(fabsf(r-R)-.060f,fabsf(p.y-.68f)-.095f));UU(s_*.6f,CROWN,p);}}
/* гранчастий кристал */
static float shard(V p,V a,V e,float r,float sd){V ab=sub(e,a);float L=len(ab);V d=mul(ab,1/L),q=sub(p,a);float t=dot(q,d);V o=sub(q,mul(d,t)),u=norm(cross(d,v(.3f,.1f,1))),w=cross(d,u);float an=atan2f(dot(o,w),dot(o,u))+sd,s=TAU/5;an-=floorf(an/s+.5f)*s;float k=cl(t/L,0,1),R=r*(1-.30f*k)*(k>.5f?1-(k-.5f)/.5f:1);return mx(len(o)*cosf(an)-R,mx(-t-r,t-L))*.72f;}
static void torso(V w,K*k){V p=tl(&Tr,w);float B=len(sub(p,v(0,-.10f,0)))-2.05f;if(B>.3f){UU(B,ROCK,p);return;}V q=v(fabsf(p.x),p.y,p.z);int R=p.x<0;
 float d=ell(sub(p,v(0,-.02f,.02f)),v(.98f,.80f,.60f));d=smin(d,cap(p,v(0,.62f,.20f),v(0,.20f,.10f),.34f,.56f),.24f);d=smin(d,ell(sub(q,v(.42f,.20f,-.30f)),v(.46f,.36f,.26f)),.10f);d=smin(d,ell(sub(p,v(0,-.66f,.02f)),v(.62f,.50f,.44f)),.18f);d=smin(d,ell(sub(p,v(0,-1.02f,.02f)),v(.56f,.30f,.42f)),.16f);
 float base=d;
 if(d<.25f){d-=rock(p)*.10f+(rid(v(p.x*1.3f,p.y*3.2f,p.z*1.3f),3)-.5f)*.07f+ns(mul(p,9))*.014f;
  {float y=(p.y+.52f)/.150f;float f=y-floorf(y)-.5f;if(p.z<0&&p.y<-.30f&&p.y>-.92f)d-=(.25f-f*f)*.10f*ss(.54f,.28f,q.x);}
  // порожнеча в грудях
  float jg=ns(v(p.y*6,2.5f,0))*.10f;float cr=ell(sub(p,v(jg,.02f,-.64f)),v(.120f+.06f*ss(.6f,1.3f,P[GLOW]),.40f,.30f));float cut_=smax(d,-cr,.05f);UU(cut_*.72f,ROCK,p);if(cr<.1f)UU(mx(cr+.10f,d+.10f),MAW,p);
  // пояс із кованих плит
  float n1=ns(mul(p,3.1f))*.08f;float m3=mx(p.y+.74f,-(p.y+.98f+n1*.5f));UU(smax(fabsf(base-.08f)-.045f,m3,.02f)*.7f,IRON,p);{V c=sub(p,v(0,-.86f,-.54f));UU(ell(c,v(.20f,.17f,.10f)),CROWN,p);}
 }else UU(d-.1f,ROCK,p);
 // дрібні кристали довкола розлому
 if(p.z<-.2f&&len(sub(p,v(0,.02f,-.6f)))<1.1f)for(int i=0;i<9;i++){float a=h1(i+60)*TAU,r=.24f+.20f*h1(i+70);V c=v(cosf(a)*r*.9f,.04f+sinf(a)*r*1.25f,-.50f);float z=shard(p,c,add(c,v(cosf(a)*.24f,.05f+sinf(a)*.18f,-.24f-.12f*h1(i+9))),.045f+.035f*h1(i+80),i);if(z<k->d){k->d=z;k->id=SPIKE;k->q=v(.10f,(float)i,.30f);}}
 // комір і наплічники з трьох плит, піднімаються разом із руками
 {float a=atan2f(p.x,p.z-.05f);UU((tor(sub(p,v(0,.50f,.04f)),.50f,.12f)-.03f*fabsf(sinf(a*7)))*.8f,IRON,p);}
 {V b=sub(q,v(.70f,.30f,.0f));b=rz(b,-PA[R]);b=add(b,v(.70f,.30f,.0f));float e=1e9;for(int i=0;i<3;i++)e=mn(e,smax(ell(sub(b,v(1.13f+i*.12f,.30f-i*.24f,.0f)),v(.66f-i*.04f,.50f,.62f-i*.04f)),-ell(sub(b,v(1.07f+i*.12f,.02f-i*.24f,.0f)),v(.62f,.50f,.58f)),.04f));
  if(e<.2f)e-=(rid(mul(b,2.3f),4)-.55f)*.075f+ns(mul(b,9))*.012f;UU(e*.7f,ROCK,add(p,v(3,0,0)));}
 {float dm=ell(sub(q,v(.92f,.74f,.12f)),v(.44f,.13f,.36f));if(dm<.2f)dm-=ns(mul(p,8))*.09f+ns(mul(p,19))*.03f;UU(dm*.6f,MOSS,p);}}
/* плащ і нагрудне полотнище */
static void cloth(V p,K*k){V q=sub(p,CT);float t=dot(q,CU)/CLN;float B=mx(mx(fabsf(q.x)-2.1f,mx(-t*CLN-.3f,(t-1)*CLN-.3f)),fabsf(dot(q,CN_))-1.1f);if(B>.35f){UU(B,CLOTH,p);}else{float T_=cl(t,0,1);float x=q.x;float fo=(sinf(x*5.2f+P[PY]*6)*.075f+ns(v(x*2.6f,t*1.6f,4))*.13f)*(.25f+T_);float z=dot(q,CN_)-(.16f+CSG)*sinf(T_*PI)-fo;float ed=ns(v(x*2.6f,7,0))*.22f+ns(v(x*8.5f,3,0))*.07f;float wd=1.10f+.62f*T_+ns(v(t*3,x>0?3:9,1))*.12f;float ho=ns(v(x*2.3f,t*5.2f,11));
   float d=mx(fabsf(z)-.030f,mx(fabsf(x)-wd,mx(-t*CLN,(t-.93f-ed*.55f)*CLN)));if(t>.3f&&t<.72f)d=mx(d,(ho-.52f)*.30f);UU(d*.55f,CLOTH,v(x,t*2.9f,z));}
 // спереду між ногами
 V a=add(Pv,td(&Tr,v(0,-.02f,-.46f)));q=sub(p,a);if(fabsf(q.x)<.9f&&q.z>-.9f&&q.z<.9f){float L=mx(a.y-.42f,.2f),u=-q.y/L,U_=cl(u,0,1);float zz=q.z+.05f*sinf(U_*3)+P[FRZ]*.0f+(sinf(q.x*8)*.05f+ns(v(q.x*4,u*2,P[FRZ]))*.09f)*U_;float d=mx(fabsf(zz)-.026f,mx(fabsf(q.x)-.40f+.05f*U_,mx(-u*L,(u-.90f-ns(v(q.x*7,1,2))*.30f)*L)));UU(d*.55f,CLOTH,v(q.x,u*2,zz));}else UU(mx(fabsf(q.x)-.5f,.3f),CLOTH,p);}
static void limbs(V p,K*k){for(int i=0;i<2;i++){float s=i?-1:1;
 {float B=mn(bs(p,Sh[i],El[i],.42f),bs(p,El[i],Hn[i],.45f));if(B<.25f){V ax=norm(sub(El[i],Sh[i]));float d=cap(p,Sh[i],El[i],.36f,.255f);V m=add(El[i],mul(AF[i],.62f));float f=smin(cap(p,El[i],m,.25f,.345f),cap(p,m,Hn[i],.345f,.235f),.08f);d=smin(d,f,.10f);V q=sub(p,El[i]);V l=v(dot(q,Tr.x),dot(q,AF[i]),dot(q,cross(Tr.x,AF[i])));(void)ax;d-=(rid(v(l.x*2.6f+i*5,l.y*1.3f,l.z*2.6f),4)-.5f)*.15f;UU(d*.72f,BARK,l);
   // залізний наруч, шипи на лікті
   {float t=dot(q,AF[i]);V o=sub(q,mul(AF[i],t));float r=len(o);float bd=mx(fabsf(r-.335f-.02f*sinf(t*18))-.03f,fabsf(t-.66f)-.17f);bd=mx(bd,(ns(v(l.x*3+i*3,l.y*3,l.z*3))-.30f)*.4f);UU(bd*.7f,IRON,l);}
   {V o=norm(sub(sub(El[i],Sh[i]),mul(AF[i],dot(sub(El[i],Sh[i]),AF[i]))));for(int j=0;j<3;j++){V b=add(El[i],mul(AF[i],-.05f+.20f*j));V e_=add(b,add(mul(o,.62f-.08f*j),mul(AF[i],-.20f)));float z=shard(p,add(b,mul(o,.10f)),e_,.085f,j);if(z<k->d){k->d=z;k->id=SPIKE;k->q=v(dot(sub(p,b),o),(float)j,.62f);}}}
  }else UU(B,BARK,p);}
 {float B=len(sub(p,Hn[i]))-.95f;if(B<.2f){V l=tl(&Ha[i],p);float d=ell(sub(l,v(0,.08f,0)),v(.27f,.24f,.17f));for(int j=0;j<4;j++)d=smin(d,cap(p,FA[i][j],FB[i][j],.095f,.082f),.05f);d-=(rid(mul(l,3.4f),3)-.5f)*.06f;UU(d*.8f,BARK,l);for(int j=0;j<4;j++)UU(cap(p,FB[i][j],FC_[i][j],.080f,.008f)*.9f,CLAW,sub(p,FB[i][j]));}else UU(B,BARK,p);}
 {V an=add(Ft[i],v(0,.10f,.05f));float B=mn(bs(p,Hp_[i],Kn[i],.45f),bs(p,Kn[i],an,.62f));if(B<.25f){float d=cap(p,Hp_[i],Kn[i],.37f,.28f);d=smin(d,cap(p,Kn[i],an,.25f,.29f),.10f);V f=sub(p,Ft[i]);d=smin(d,mx(ell(sub(f,v(0,.02f,-.12f)),v(.29f,.20f,.42f)),-(p.y)),.10f);V l=sub(p,Kn[i]);d-=(rid(v(l.x*2.6f+i*7+20,l.y*1.4f,l.z*2.6f),4)-.5f)*.14f;UU(d*.72f,BARK,l);for(int j=0;j<3;j++){float x=(j-1)*.17f;UU(cap(p,add(Ft[i],v(x,.03f,-.42f)),add(Ft[i],v(x*1.5f,-.07f,-.72f)),.085f,.010f)*.9f,CLAW,f);}
   {V c=sub(p,Kn[i]);float n_=ns(mul(l,5))*.10f+ns(mul(l,11))*.03f;for(int j=0;j<2;j++){float y=.10f-.22f*j;float a=box(v(c.x-s*.03f,c.y-y,c.z+.30f-.35f*c.x*c.x+.10f*j+(c.y-y)*.35f),v(.17f-.02f*j,.10f,.012f))-.018f;a=smax(a,fabsf(c.x)+fabsf(c.y-y)*.6f-.21f+n_,.02f);UU(a*.7f,IRON,l);}}
  }else UU(B,BARK,p);}}
 {float B=len(sub(p,Pv))-1.35f;float B2=mn(len(sub(p,Hn[0])),len(sub(p,Hn[1])))-1.1f;if(mn(B,B2)<.2f)for(int j=0;j<nR;j++){if(bs(p,R0[j][0],R0[j][3],.12f)>k->d)continue;float d=mn(cap(p,R0[j][0],R0[j][1],.050f,.038f),mn(cap(p,R0[j][1],R0[j][2],.038f,.028f),cap(p,R0[j][2],R0[j][3],.028f,.008f)));UU(d*.9f,ROOT,sub(p,R0[j][0]));}else UU(mn(B,B2),ROOT,p);}}
static void spikes(V p,K*k){float B=len(sub(p,tw(&Tr,v(0,.6f,.1f))))-3.3f;if(B>.3f){UU(B,SPIKE,p);return;}for(int i=0;i<nS;i++){if(bs(p,S0[i],S2[i],SR[i])>k->d)continue;float d=shard(p,S0[i],S2[i],SR[i],i*1.3f);V l=sub(p,S0[i]),a=sub(S2[i],S0[i]);float L=len(a);UU(d,SPIKE,v(dot(l,a)/L,(float)i,L));}}
static float YAW;
#ifdef THR
#include "throne.h"
#endif
static K kmap(V p){K k={1e9f,0,{0,0,0}};
#ifdef THR
 throne(p,&k);if(!KING)return k;
#endif
 torso(p,&k);head(p,&k);limbs(p,&k);spikes(p,&k);cloth(p,&k);return k;}
static float dm(V p){return kmap(p).d;}
/* --- матеріали --- */
typedef struct{V a;float sp,gl;V e;float cr;}MT;
static const V GR={.78f,1.0f,.22f};
#ifdef THR
#include "throne_m.h"
#endif
static float cracks(V q){V a=mul(q,2.3f);float n=fabsf(ns(add(a,mul(v(ns(mul(q,5)),ns(add(mul(q,5),v(9,3,1))),ns(add(mul(q,5),v(2,8,5)))),.35f))));float m=fabsf(ns(add(mul(q,4.1f),v(7,1,3))));return mx(ss(.050f,.008f,n),ss(.035f,.006f,m)*.6f);}
static MT mtl(V p,V n,K k){MT m={{.2f,.2f,.18f},.10f,14,{0,0,0},0};V q=k.q;
#ifdef THR
 if(k.id>=TST)return tmtl(p,n,k);
#endif
float g=fbm(mul(q,6),3),r=rid(v(q.x*2.1f,q.y*1.5f,q.z*2.1f),4);
 if(k.id==ROCK||k.id==BARK){m.a=mixv(v(.030f,.031f,.033f),v(.235f,.228f,.212f),cl((r-.36f)*2.5f+g*.8f,0,1));float ms=ss(.12f,.55f,n.y*.75f+fbm(mul(q,2.2f),2)*.9f);m.a=mixv(m.a,v(.060f,.082f,.028f),ms*.65f);float st=ss(.20f,.45f,ns(mul(q,1.7f)));m.a=mixv(m.a,v(.090f,.055f,.038f),st*.35f*(1-ms));m.sp=.34f*(1-ms);m.gl=22;m.cr=cracks(q)*(1-ms*.5f);}
 if(k.id==HELM){float r2=rid(v(q.x*2.6f,q.y*1.3f,q.z*2.6f),4),w=fbm(mul(q,4),3);m.a=mixv(v(.040f,.042f,.045f),v(.270f,.268f,.255f),ss(.35f,.85f,r2));float ms=ss(.05f,.4f,w+n.y*.35f-.05f);m.a=mixv(m.a,v(.060f,.085f,.030f),ms*.55f);m.sp=.60f*(1-ms*.8f);m.gl=26;m.cr=cracks(mul(q,.7f))*.6f;}
 if(k.id==VOID_){m.a=v(.004f,.005f,.004f);}
 if(k.id==CROWN){float w=ss(-.05f,.40f,fbm(mul(q,5),3));m.a=mixv(v(.330f,.320f,.300f),v(.110f,.070f,.042f),w);m.sp=.95f*(1-w*.6f);m.gl=34;}
 if(k.id==CLOTH){m.a=mul(v(.052f,.036f,.034f),.55f+1.1f*cl(ns(v(q.x*6,q.y*2,3))*.5f+.5f,0,1));m.a=mixv(m.a,v(.050f,.056f,.026f),ss(.55f,1.0f,q.y*.36f)*.7f);m.sp=.03f;}
 if(k.id==HORN){float f=fbm(v(q.x*8,q.y*2.5f,q.z*8),3);m.a=mixv(v(.060f,.046f,.034f),v(.330f,.265f,.180f),cl(f*1.3f+.35f+.12f*len(v(q.x,q.y,0))-.12f,0,1));m.sp=.25f;m.gl=18;if(n.y>.2f&&fbm(mul(q,3.1f),2)>.10f)m.a=v(.060f,.085f,.028f);}
 if(k.id==SPIKE){float t=cl(q.x/(q.z+.01f),0,1);m.a=mixv(v(.090f,.094f,.096f),v(.430f,.425f,.390f),cl(t*.75f+fbm(v(q.x*5+q.y,q.y*3.1f,1),3)*.7f+.10f,0,1));m.sp=.85f;m.gl=36;m.cr=ss(.55f,.0f,t)*ss(.12f,.0f,fabsf(ns(v(q.x*9,q.y*5,p.y*5))));}
 if(k.id==IRON){float w=ss(-.05f,.45f,g+fbm(mul(q,14),2)*.6f);m.a=mixv(v(.120f,.115f,.112f),v(.130f,.075f,.045f),w);m.a=mul(m.a,.65f+.6f*cl(.5f+ns(mul(q,23)),0,1));m.sp=.55f*(1-w*.7f)*(.4f+1.2f*cl(.5f+ns(mul(q,17)),0,1));m.gl=24;}
 if(k.id==TOOTH){m.a=v(.60f,.52f,.34f);m.sp=.35f;m.gl=30;}if(k.id==CLAW){m.a=mixv(v(.33f,.31f,.26f),v(.075f,.072f,.065f),ss(.05f,.30f,len(q)));m.sp=.5f;m.gl=40;}
 if(k.id==MOSS){float f=ns(mul(q,11));m.a=mixv(v(.030f,.042f,.014f),v(.125f,.150f,.045f),cl(.5f+f*.8f,0,1));m.sp=0;}
 if(k.id==ROOT){m.a=mixv(v(.12f,.080f,.045f),v(.22f,.23f,.08f),cl(.4f+g,0,1));m.sp=.05f;}
 if(k.id==MAW){m.a=v(.02f,.02f,.012f);int mo=fabsf(q.x)<.24f&&q.y<-.2f&&q.z>-.40f;m.e=mul(GR,(mo?.22f:.75f)*P[GLOW]*(k.q.z<-.9f?1:.8f)*(.7f+.6f*ns(mul(q,9))));}
 if(k.id==EYE){m.a=v(.1f,.1f,.05f);m.e=mul(v(1.10f,1.35f,.50f),2.2f*P[EYEK]);}return m;}
/* --- світло й камера --- */
static V nm(V p){float e=.006f;V k1=v(1,-1,-1),k2=v(-1,-1,1),k3=v(-1,1,-1),k4=v(1,1,1);return norm(add(add(mul(k1,dm(add(p,mul(k1,e)))),mul(k2,dm(add(p,mul(k2,e))))),add(mul(k3,dm(add(p,mul(k3,e)))),mul(k4,dm(add(p,mul(k4,e)))))));}
static float shw(V p,V d){float t=.05f,r=1;for(int i=0;i<44&&t<4.5f;i++){float h=dm(add(p,mul(d,t)));if(h<.004f)return 0;r=mn(r,9*h/t);t+=cl(h,.03f,.45f);}return cl(r,0,1);}
static float occ(V p,V n){float s=0,w=1;for(int i=1;i<6;i++){float h=.05f*i*i*.55f+.02f;s+=(h-mn(dm(add(p,mul(n,h))),h))*w;w*=.62f;}return cl(1-1.55f*s,0,1);}
#define HYA (getenv("HYA")?atof(getenv("HYA")):-.34f)
int main(int c,char**av){const char*an=av[1];float u=atof(av[2]);int d=atoi(av[3]);float sc=atof(av[4]);const char*out=av[5];int SS=c>6?atoi(av[6]):2;int W=(int)(sc*11.f)&~1,Hh=(int)(sc*9.6f)&~1;float OX=W/2.f,OY=Hh*.777f;
#ifdef THR
 W=(int)(sc*11.6f)&~1;OX=W/2.f;Hh=(int)(sc*11.2f)&~1;OY=sc*8.4f;tinit();
#endif
 ninit();pose(an,u);if(P[EYEK]>.3f&&!getenv("YW"))P[HY]+=d==1?HYA:d==0?HYA*1.7f:0;/* шолом глибокий: голова трохи повернута до глядача */rig();
 float th=(getenv("YW")?atof(getenv("YW")):d)*PI/4,el=getenv("EL")?atof(getenv("EL"))*PI/180:PI/6,ce=cosf(el),se=sinf(el);// напрям -z моделі дивиться в (cos th, sin th), z до глядача
 float yw=atan2f(cosf(th),sinf(th));/* екранний -> модель */ float cy=cosf(yw),sy=sinf(yw);
 // модельна -z = світ (sin yw,0,cos yw); модельна x = світ (-cos yw,0,sin yw)
 V Zm=v(-sy,0,-cy),Xm=v(-cy,0,sy);
 #define M2(q) v((q).x*Xm.x+(q).z*Xm.z,(q).y,(q).x*Zm.x+(q).z*Zm.z)
 V rd=v(0,-se,-ce);V up=v(0,ce,-se);V RD=M2(rd);V L1=norm(v(-.62f,.80f,.42f)),L2=norm(v(.80f,.30f,-.62f)),L3=norm(v(.45f,.25f,.85f));V l1=M2(L1),l2=M2(L2),l3=M2(L3);V chest=tw(&Tr,v(0,0,-.86f)),eye=tw(&Hd,v(0,-.12f,-.60f));
 unsigned char*O=calloc(W*Hh,8);int w2=W*SS,h2=Hh*SS;float*B=calloc((size_t)w2*h2*6,4);
#pragma omp parallel for schedule(dynamic,4)
 for(int y=0;y<h2;y++)for(int x=0;x<w2;x++){float sx=((x+.5f)/SS-OX)/sc,sy_=(OY-(y+.5f)/SS)/sc;V o=add(add(mul(v(1,0,0),sx),mul(up,sy_)),mul(rd,-6.f));V ro=M2(o);float t=1.0f;K k;int hit=0;for(int i=0;i<150&&t<12;i++){k=kmap(add(ro,mul(RD,t)));if(k.d<.0022f){hit=1;break;}t+=k.d*.92f;}if(!hit)continue;V p=add(ro,mul(RD,t));
#ifndef THR
  if(p.y<-.12f)continue;
#endif
 V n=nm(p);MT m=mtl(p,n,k);
  float ao=occ(p,n);V q=add(p,mul(n,.02f));float a=mx(dot(n,l1),0),b=mx(dot(n,l2),0),f=mx(dot(n,l3)*.6f+.4f,0);if(a>0)a*=shw(q,l1);if(b>0)b*=shw(q,l2);
  V L=add(mul(v(1.60f,1.34f,1.02f),a*1.45f),add(mul(v(1.30f,.40f,.32f),b*2.3f),mul(v(.40f,.44f,.54f),f*ao*.26f)));L=add(L,mul(mixv(v(.30f,.17f,.14f),v(.42f,.46f,.56f),n.y*.5f+.5f),ao*.42f));
  {float in=k.id==HELM||k.id==TOOTH?1:.45f;V z=sub(chest,p);float dd=dot(z,z);L=add(L,mul(GR,P[GLOW]*mx(dot(n,norm(z))+.15f,0)*ao*.75f/(dd*3+.25f)));z=sub(eye,p);dd=dot(z,z);L=add(L,mul(GR,in*P[EYEK]*mx(dot(n,norm(z))+.15f,0)*ao*1.5f/(dd*7+.10f)));}
#ifdef THR
  L=tlight(p,n,ao,L);
#endif
  V C_=had(m.a,L);if(m.sp>0){V hv=norm(sub(l1,RD));float s=m.sp*powf(mx(dot(n,hv),0),m.gl)*(m.gl+8)*.05f*a;C_=add(C_,mul(v(1.2f,1.1f,.95f),s));hv=norm(sub(l2,RD));s=m.sp*powf(mx(dot(n,hv),0),m.gl)*(m.gl+8)*.05f*b;C_=add(C_,mul(v(1.1f,.5f,.4f),s));}
  C_=mul(C_,.35f+.65f*ao);C_=add(C_,m.e);float*w=B+((size_t)y*w2+x)*6;w[0]=C_.x;w[1]=C_.y;w[2]=C_.z;w[3]=1;w[4]=m.cr*ss(.15f,.5f,ao+.2f);w[5]=k.id==MAW?1:k.id==EYE?2:0;
#ifdef THR
  w[5]=k.id>=TST?1:0;
#endif
 }
 for(int y=0;y<Hh;y++)for(int x=0;x<W;x++){float s[6]={0};for(int j=0;j<SS;j++)for(int i=0;i<SS;i++){float*w=B+((size_t)(y*SS+j)*w2+x*SS+i)*6;for(int z=0;z<6;z++)s[z]+=z<3?w[z]/(1+mx(w[0],mx(w[1],w[2])))*w[3]:w[z];}float n=s[3];unsigned char*o=O+(y*W+x)*8;if(n<SS*SS*.5f)continue;for(int z=0;z<3;z++){float q=s[z]/n;q=q/mx(1-mn(q,.97f),.03f);q=q*1.50f;q=q*(1+q*.10f)/(1+q*.62f);o[z]=(int)(255*powf(cl(q,0,1),1/1.72f));}o[3]=255;o[4]=(int)(255*cl(s[4]/n,0,1));o[5]=(int)(120*s[5]/n);
#ifdef THR
  o[6]=(int)(255*n/(SS*SS));
#endif
 }
 // де на кадрі очі, груди й кисті: туди гра кладе світіння
 V A_[6]={tw(&Hd,v(.150f,.040f,-.32f)),tw(&Hd,v(-.150f,.040f,-.32f)),tw(&Tr,v(0,.02f,-.64f)),Hn[0],Hn[1],Hd.o};
 for(int i=0;i<6;i++){V p=A_[i];V w=v(p.x*Xm.x+p.z*Zm.x,p.y,p.x*Xm.z+p.z*Zm.z);float X=w.x*sc,Y=-(w.y*ce-w.z*se)*sc;V td_=norm(sub(v(0,0,0),RD));float vis=1;if(i<3){V fr=i<2?mul(Hd.z,-1):mul(Tr.z,-1);vis=dot(fr,td_);if(vis>-.15f){float t=.16f;vis=1;for(int z=0;z<60&&t<4;z++){float h=dm(add(p,mul(td_,t)));if(h<.004f){vis=0;break;}t+=mx(h,.02f);}}else vis=0;}printf("%d %d %d ",(int)roundf(X),(int)roundf(Y),(int)vis);}
 printf("%d %d %d %d\n",W,Hh,(int)OX,(int)OY);FILE*fo=fopen(out,"wb");fwrite(O,8,W*Hh,fo);fclose(fo);return 0;}
