// Весперіт у бою: той самий велетень, що в перших кат-сценах (камінь, кора, мох, роги, віяла шипів на плечах, іржаві лати, очі світяться).
// Форма описана функціями відстані, тут же скелет і рухи. lord <кадр> <напрям 0..7> <масштаб> <файл>  -> RGBA + світіння
#define main cin_main
#include "../cin/cin.h"
#undef main
static H map(V p){H h={0,0};return h;}static M mat(V p,V n,int id){M m={{0}};return m;}static V sky(V d){return d;}static float fog(V p){return 0;}static void setup(void){}
typedef struct{V o,x,y,z;}F;          // система відліку кістки
I_ V tl(F*f,V p){V q=sub(p,f->o);return v(dot(q,f->x),dot(q,f->y),dot(q,f->z));}
I_ V tw(F*f,V q){return add(f->o,add(add(mul(f->x,q.x),mul(f->y,q.y)),mul(f->z,q.z)));}
I_ V td(F*f,V q){return add(add(mul(f->x,q.x),mul(f->y,q.y)),mul(f->z,q.z));}
enum{BARK=1,ROCK,HORN,SPIKE,IRON,TOOTH,EYE,MOSS,ROOT,MAW,CLAW};
typedef struct{float d;int id;V q;}K;
#define UU(D,I,Q) {float d_=D;if(d_<k->d){k->d=d_;k->id=I;k->q=Q;}}
/* --- поза --- */
enum{PY,PZ,LEAN,TWIST,ROLL,HP,HY,JAW,RX,RY,RZ,LX,LY,LZ,FRZ,FRY,FLZ,FLY,FLARE,CURL,EYEK,GLOW,SPR,DROOP,NPK};
static const float IDLE[NPK]={1.50f,.12f,.24f,0,0,-.06f,0,.10f, 1.56f,1.00f,-.62f, 1.50f,.92f,-.48f, -.20f,0,.24f,0, .80f,.45f,1,.75f,.60f,0};
static float P[NPK];
typedef struct{float t;float k[NPK];}KF;
static void lerpk(const float*a,const float*b,float u){u=u*u*(3-2*u);for(int i=0;i<NPK;i++)P[i]=mix(a[i],b[i],u);}
static void seq(const float(*k)[NPK],const float*t,int n,float u){if(u<=t[0]){memcpy(P,k[0],sizeof P);return;}for(int i=1;i<n;i++)if(u<=t[i]){lerpk(k[i-1],k[i],(u-t[i-1])/(t[i]-t[i-1]));return;}memcpy(P,k[n-1],sizeof P);}
static void pose(const char*an,float u){memcpy(P,IDLE,sizeof P);float a=u*TAU,s=sinf(a),c=cosf(a);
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
/* --- скелет --- */
static F Tr,Hd,Ha[2];static V Pv,Sh[2],El[2],Hn[2],Hp_[2],Kn[2],Ft[2],AF[2];
static V S0[24],S1[24],S2[24];static float SR[24];static int nS;static V FA[2][4],FB[2][4],FC_[2][4];static V R0[26][4];static int nR;static V HR_[2][5];
static V ik(V a,V b,float l0,float l1,V hint){V d=sub(b,a);float L=len(d);L=mn(L,(l0+l1)*.995f);d=norm(d);float x=(l0*l0-l1*l1+L*L)/(2*L),h=sqrtf(mx(0,l0*l0-x*x));V n=norm(sub(hint,mul(d,dot(hint,d))));return add(a,add(mul(d,x),mul(n,h)));}
static V rot(V p,float lean,float tws,float rol){p=rz(p,rol);p=ry(p,tws);return rx(p,-lean);}
static const float HW[5]={.205f,.185f,.145f,.095f,.012f};
static void rig(void){Pv=v(0,P[PY],P[PZ]);
 #define RT(q) rot(q,P[LEAN],P[TWIST],P[ROLL])
 Tr.x=RT(v(1,0,0));Tr.y=RT(v(0,1,0));Tr.z=RT(v(0,0,1));Tr.o=add(Pv,td(&Tr,v(0,.92f,-.02f)));
 V hx=rx(ry(v(1,0,0),P[HY]),-P[HP]),hy=rx(ry(v(0,1,0),P[HY]),-P[HP]),hz=rx(ry(v(0,0,1),P[HY]),-P[HP]);Hd.x=td(&Tr,hx);Hd.y=td(&Tr,hy);Hd.z=td(&Tr,hz);
 // голова дивиться вперед, навіть коли тулуб нахилений: частково випрямляємо
 {float un=P[LEAN]*(P[EYEK]>.3f?.62f:.15f);V X=Hd.x,Y=Hd.y,Z=Hd.z;Hd.x=rx(X,un);Hd.y=rx(Y,un);Hd.z=rx(Z,un);}
 Hd.o=add(tw(&Tr,v(0,.70f,-.50f)),mul(Hd.z,-.16f));
 for(int i=0;i<2;i++){float s=i?-1:1;Sh[i]=tw(&Tr,v(s*.98f,.30f,-.02f));V h=i?v(-P[LX],P[LY],P[LZ]):v(P[RX],P[RY],P[RZ]);float L=len(sub(h,Sh[i]));if(L>1.98f)h=add(Sh[i],mul(sub(h,Sh[i]),1.98f/L));Hn[i]=h;El[i]=ik(Sh[i],h,1.0f,1.06f,v(s*(.9f+.5f*ss(2.6f,3.6f,h.y)),-.10f,.75f-.55f*ss(2.6f,3.6f,h.y)));AF[i]=norm(sub(h,El[i]));
  Hp_[i]=add(Pv,add(mul(Tr.x,s*.38f),v(0,-.05f,0)));Ft[i]=v(s*P[SPR],.10f+(i?P[FLY]:P[FRY]),i?P[FLZ]:P[FRZ]);Kn[i]=ik(Hp_[i],add(Ft[i],v(0,.10f,.05f)),.80f,.80f,v(s*.45f,.2f,-1));
  // кисть
  F*f=&Ha[i];f->o=h;f->y=AF[i];f->x=norm(sub(v(s,0,0),mul(f->y,dot(v(s,0,0),f->y))));f->z=cross(f->x,f->y);if(i)f->z=mul(f->z,-1);float cu=P[CURL];
  for(int j=0;j<4;j++){V b,m,e;if(j<3){float o=(j-1)*.17f;b=v(o,.20f,-.02f);float a1=.25f+cu*.95f,a2=a1+.35f+cu*1.25f;V d1=norm(v(o*1.5f*(1-cu*.6f),cosf(a1),-sinf(a1))),d2=norm(v(o*.8f*(1-cu),cosf(a2),-sinf(a2)));m=add(b,mul(d1,.27f));e=add(m,mul(d2,.36f));}else{b=v(-.17f,.05f,-.08f);m=add(b,norm(v(-.10f,.10f,-.16f)));m=add(b,mul(norm(sub(m,b)),.22f));e=add(m,mul(norm(v(.10f*cu,.25f,-.12f)),.26f));}FA[i][j]=tw(f,b);FB[i][j]=tw(f,m);FC_[i][j]=tw(f,e);}
 }
 // віяла шипів
 nS=0;float fl=P[FLARE],dr=P[DROOP];static const float SL[7]={.95f,1.38f,1.70f,1.88f,1.76f,1.36f,.92f};
 for(int i=0;i<2;i++){float s=i?-1:1;for(int j=0;j<7;j++){float a=mix(-.16f,1.72f,j/6.f);a=mix(1.05f,a,.70f+.32f*fl)-dr*(.25f+.05f*j);float w=(h1(j*7+i*31)-.5f);V d=norm(v(s*cosf(a),sinf(a)+w*.08f,.30f+w*.5f-.12f*fl+.25f*(1-fl)));V b=add(v(s*.98f,.34f,.06f),mul(d,.24f));float L=SL[j]*(1+w*.28f)*(1+.06f*fl);V m=add(b,mul(d,L*.55f));V up=norm(v(s*cosf(a+.5f),sinf(a+.5f),d.z-.12f));S0[nS]=tw(&Tr,b);S1[nS]=tw(&Tr,m);S2[nS]=tw(&Tr,add(m,mul(norm(add(d,mul(up,.28f))),L*.5f)));SR[nS]=.165f*(.8f+.3f*sinf(PI*(j+.5f)/7));nS++;}}
 for(int j=0;j<5;j++){float y=.62f-.36f*j;V b=v((h1(j+90)-.5f)*.12f,y,.50f-.05f*fabsf(j-1.5f));V d=norm(v((h1(j+60)-.5f)*.4f,.55f-.12f*j-.3f*dr,1));float L=.62f-.07f*j;V m=add(b,mul(d,L*.5f));S0[nS]=tw(&Tr,b);S1[nS]=tw(&Tr,m);S2[nS]=tw(&Tr,add(m,mul(norm(add(d,v(0,.25f,0))),L*.5f)));SR[nS]=.10f;nS++;}
 // роги, на голові
 static const float HX[5][3]={{.22f,.26f,.02f},{.62f,.46f,.08f},{1.02f,.82f,.08f},{1.22f,1.30f,-.02f},{1.12f,1.86f,-.20f}};for(int i=0;i<2;i++)for(int j=0;j<5;j++)HR_[i][j]=v((i?-1:1)*HX[j][0],HX[j][1],HX[j][2]);
 // коріння, що звисає з пояса й передпліч
 nR=0;for(int j=0;j<11;j++){float a=(j+.5f)/11*TAU;V b=add(Pv,td(&Tr,v(sinf(a)*.50f,-.02f+.1f*h1(j),cosf(a)*.40f)));float L=mn(.42f+.40f*h1(j+5),b.y-.03f),z=sinf(a*2+P[PY]*9+P[FRZ]*2)*.05f;V o=v(sinf(a),0,cosf(a));R0[nR][0]=b;for(int q=1;q<4;q++)R0[nR][q]=add(b,add(mul(o,.10f+.05f*q*(h1(j*3+q))),v(z*q+(h1(j*9+q)-.5f)*.12f,-L*q/3,(h1(j*11+q)-.5f)*.12f)));nR++;}
 for(int i=0;i<2;i++)for(int j=0;j<4;j++){float t=.25f+.19f*j;V b=add(El[i],mul(sub(Hn[i],El[i]),t));b=add(b,v((h1(j+i*8)-.5f)*.2f,-.20f,(h1(j+i*8+3)-.5f)*.2f));float L=mn(.22f+.30f*h1(j+i*5+40),mx(b.y-.02f,.02f));R0[nR][0]=b;for(int q=1;q<4;q++)R0[nR][q]=add(b,v((h1(j*7+q+i)-.5f)*.12f,-L*q/3,(h1(j*5+q+i)-.5f)*.12f));nR++;}
}
/* --- форма --- */
static float seg2(V p,V a,V b,V c,float r0,float r1,float r2){return mn(cap(p,a,b,r0,r1),cap(p,b,c,r1,r2));}
I_ float bs(V p,V a,V b,float r){V m=mul(add(a,b),.5f);return len(sub(p,m))-len(sub(a,b))*.5f-r;}
static float rock(V q){return (rid(v(q.x*2.1f,q.y*1.5f,q.z*2.1f),4)-.52f);}
#define HS 1.12f
static void head_(V p,K*k);
static void head(V w,K*k){V p=mul(tl(&Hd,w),1/HS);K z={1e9f};head_(p,&z);z.d*=HS;if(z.d<k->d)*k=z;}
static void head_(V p,K*k){float B=len(sub(p,v(0,.45f,0)))-2.15f;if(B>.3f){UU(B,HORN,p);return;}V q=v(fabsf(p.x),p.y,p.z);int R=p.x<0;
 float hb=len(p)-.85f;if(hb<.25f){
 float d=ell(sub(p,v(0,.14f,.04f)),v(.41f,.56f,.47f));d=smin(d,ell(sub(p,v(0,-.16f,-.16f)),v(.31f,.27f,.36f)),.10f);
 float a=atan2f(p.x,-p.z);d-=(rid(v(a*3.2f,p.y*1.1f,2),3)-.5f)*.085f*ss(-.02f,.30f,p.y);                                    // борозни на черепі
 d=smin(d,cap(q,v(.0f,.020f,-.53f),v(.40f,.17f,-.27f),.095f,.080f),.04f);                                                  // насуплена брова
 d=smin(d,cap(q,v(.17f,-.20f,-.47f),v(.38f,-.08f,-.14f),.062f,.075f),.04f);                                               // вилиці
 d=smin(d,cap(p,v(0,-.02f,-.52f),v(0,-.21f,-.56f),.040f,.060f),.04f);
 d=smax(d,-ell(sub(q,v(.170f,-.055f,-.46f)),v(.125f,.080f,.20f)),.03f);                                                    // западини очей
 d=smax(d,-ell(sub(q,v(.035f,-.18f,-.60f)),v(.028f,.055f,.08f)),.02f);d=smax(d,-ell(sub(q,v(.36f,-.27f,-.24f)),v(.12f,.13f,.16f)),.06f);
 float jo=P[JAW]*.20f;V p0=p;p.y+=q.x*q.x*1.1f;q.y=p.y;d=smax(d,-box(sub(p,v(0,-.33f-jo*.4f,-.34f)),v(.25f,.040f+jo*.55f,.26f))+.02f,.03f);
 V j=sub(p,v(0,-.40f-jo,-.12f));float dj=ell(j,v(.31f,.150f,.38f));dj=smax(dj,j.y-.06f,.05f);d=smin(d,dj,.05f);
 d-=rock(mul(p,1.7f))*.05f+ns(mul(p,17))*.008f;UU(d*.8f,ROCK,p);
 {V e=sub(q,v(.165f,-.02f,-.350f));UU(ell(e,v(.076f,.040f*mx(P[EYEK],.12f)+.002f,.06f)),P[EYEK]>.06f?EYE:ROCK,p);}
 {float mw=box(sub(p,v(0,-.33f-jo*.4f,-.22f)),v(.22f,.035f+jo*.5f,.16f));UU(mw,MAW,p);}
 for(int i=0;i<4;i++){float x=.040f+.070f*i,z=-.445f+.10f*(i*i)/5.f;UU(cap(q,v(x,-.255f,z),v(x+.004f,-.255f-.115f-.05f*h1(i+(R?9:0)),z-.02f),.034f,.004f)*.85f,TOOTH,p);UU(cap(q,v(x+.04f,-.40f-jo,z+.03f),v(x+.045f,-.40f-jo+.15f+.05f*h1(i+(R?19:4)),z-.005f),.034f,.004f)*.85f,TOOTH,p);}
 p=p0;q.y=p.y; // уламок вінця
 {V c=sub(p,v(0,.27f,.02f));float r=sqrtf(c.x*c.x+c.z*c.z)-.455f;c.y+=c.z*.20f;float bd=mx(fabsf(r)-.022f,fabsf(c.y)-.05f);float br=ns(v(a*2.2f+3,1.5f,0));bd=mx(bd,(br-.42f)*.5f);UU(bd*.8f,IRON,p);float wd=TAU/11;int n=(int)floorf(a/wd+.5f);float da=(a-n*wd);if(h1(n+40)>.30f){float hh=.13f+.17f*h1(n+70);V t=v(da*.46f,c.y,r);UU(mx(cap(t,v(0,.02f,0),v(0,.05f+hh,.02f),.046f,.006f),fabsf(r)-.03f)*.75f,IRON,p);}}
 }else UU(hb,ROCK,p);
 // роги з мохом
 V*H_=HR_[R];float dh=1e9;for(int i=0;i<4;i++)dh=smin(dh,cap(p,H_[i],H_[i+1],HW[i],HW[i+1]),.03f);float s=R?-1:1;
 dh=smin(dh,seg2(p,H_[2],v(s*1.44f,.92f,.0f),v(s*1.66f,1.20f,-.10f),.10f,.060f,.01f),.05f);dh=smin(dh,seg2(p,H_[1],v(s*.62f,.92f,.14f),v(s*.50f,1.22f,.08f),.09f,.055f,.008f),.05f);
 if(dh<.12f){float t=p.x*s*.8f+p.y;dh-=sinf(t*21+ns(mul(p,4))*5)*.0045f+(rid(v(p.x*5,p.y*5,p.z*5),3)-.5f)*.045f;}UU(dh*.85f,HORN,p);
 float dm=1e9;static const float MC[5][4]={{.46f,.20f,.06f,.15f},{.80f,.46f,.06f,.17f},{1.04f,.70f,.08f,.12f},{.38f,.44f,.10f,.12f},{1.22f,1.04f,.02f,.09f}};for(int i=0;i<5;i++)dm=smin(dm,len(sub(p,v(s*MC[i][0],MC[i][1],MC[i][2])))-MC[i][3]*(.75f+.5f*h1(i+(R?7:0))),.05f);if(dm<.15f)dm-=ns(mul(p,13))*.045f+ns(mul(p,26))*.018f;UU(dm*.7f,MOSS,p);}
static void torso(V w,K*k){V p=tl(&Tr,w);float B=len(sub(p,v(0,-.15f,0)))-1.62f;if(B>.3f){UU(B,ROCK,p);return;}V q=v(fabsf(p.x),p.y,p.z);
 float d=ell(p,v(.88f,.66f,.60f));d=smin(d,ell(sub(p,v(0,.34f,.20f)),v(.80f,.50f,.50f)),.18f);d=smin(d,ell(sub(p,v(0,-.62f,.02f)),v(.60f,.50f,.46f)),.20f);d=smin(d,ell(sub(p,v(0,-.98f,.02f)),v(.52f,.30f,.42f)),.16f);
 float sm_=smin(d,ell(sub(q,v(.98f,.30f,.0f)),v(.47f,.45f,.46f)),.20f);
 if(sm_<.2f){float base=sm_;
  float rk=rock(p);sm_-=rk*.115f+(rid(v(p.x*1.3f,p.y*3.2f,p.z*1.3f),3)-.5f)*.085f+ns(mul(p,9))*.014f;
  // ребра на череві
  {float y=(p.y+.52f)/.155f;float f=y-floorf(y)-.5f;if(p.z<0&&p.y<-.28f&&p.y>-.92f)sm_-=(.25f-f*f)*.10f*ss(.50f,.25f,q.x);}
  // розлом у грудях
  float jg=ns(v(p.y*6,2.5f,0))*.10f;float cr=ell(sub(p,v(jg,.02f,-.62f)),v(.125f+.05f*ss(.6f,1.3f,P[GLOW]),.40f,.30f));float cut=smax(sm_,-cr,.05f);
  UU(cut*.72f,ROCK,p);if(cr<.1f)UU(mx(cr+.10f,sm_+.10f),MAW,p);
  for(int i=0;i<4;i++){float y=.28f-.17f*i;float s=1;V z=v(p.x-jg,p.y,p.z);UU(cap(v(fabsf(z.x),z.y,z.z),v(.20f,y,-.58f),v(.02f,y-.05f,-.70f),.040f,.008f)*.8f,TOOTH,p);(void)s;}
  // уламки лат: наплічники й пластини на череві, рвані краї
  float n1=ns(mul(p,3.1f))*.10f+ns(mul(p,8))*.03f;
  float sh=fabsf(base-.10f)-.028f;
  float m1=mx(-(q.x-.86f-n1),mx(p.y-.62f+n1,-(p.y-.02f+n1)));      // плече
  float lay=fabsf(fmodf(p.y*4.2f+4,1.f)-.5f);UU(smax(sh-lay*.03f,m1,.02f)*.7f,IRON,p);
  float m2=mx(mx(p.y+.20f+n1,-(p.y+.66f+n1)),mx(-(p.x*.9f-.18f-n1),p.z-.12f));UU(smax(sh,m2,.02f)*.7f,IRON,p);
  float m3=mx(mx(p.y+.70f,-(p.y+.92f+n1*.4f)),0.f);UU(smax(fabsf(base-.07f)-.045f,m3,.02f)*.7f,IRON,p);
  {V c=sub(p,v(0,-.80f,-.50f));UU(ell(c,v(.17f,.15f,.09f)),IRON,p);}
 }else UU(sm_-.1f,ROCK,p);
 // мох на спині й плечах
 {float dm=ell(sub(q,v(.74f,.60f,.14f)),v(.42f,.16f,.34f));if(dm<.2f)dm-=ns(mul(p,8))*.09f+ns(mul(p,19))*.03f;UU(dm*.6f,MOSS,p);float d2=ell(sub(p,v(-.25f,.74f,.40f)),v(.40f,.14f,.26f));if(d2<.2f)d2-=ns(mul(p,8))*.09f+ns(mul(p,19))*.03f;UU(d2*.6f,MOSS,p);}}
static void limbs(V p,K*k){for(int i=0;i<2;i++){float s=i?-1:1;
 {float B=mn(bs(p,Sh[i],El[i],.42f),bs(p,El[i],Hn[i],.45f));if(B<.25f){V ax=norm(sub(El[i],Sh[i]));float d=cap(p,Sh[i],El[i],.36f,.255f);V m=add(El[i],mul(AF[i],.62f));float f=smin(cap(p,El[i],m,.25f,.345f),cap(p,m,Hn[i],.345f,.235f),.08f);d=smin(d,f,.10f);V q=sub(p,El[i]);V l=v(dot(q,Tr.x),dot(q,AF[i]),dot(q,cross(Tr.x,AF[i])));(void)ax;d-=(rid(v(l.x*2.6f+i*5,l.y*1.3f,l.z*2.6f),4)-.5f)*.15f;UU(d*.72f,BARK,l);
   // залізний наруч, шипи на лікті
   {float t=dot(q,AF[i]);V o=sub(q,mul(AF[i],t));float r=len(o);float bd=mx(fabsf(r-.335f-.02f*sinf(t*18))-.03f,fabsf(t-.66f)-.17f);bd=mx(bd,(ns(v(l.x*3+i*3,l.y*3,l.z*3))-.30f)*.4f);UU(bd*.7f,IRON,l);}
   {V o=norm(sub(sub(El[i],Sh[i]),mul(AF[i],dot(sub(El[i],Sh[i]),AF[i]))));for(int j=0;j<3;j++){V b=add(El[i],mul(AF[i],-.05f+.20f*j));UU(cap(p,add(b,mul(o,.12f)),add(b,add(mul(o,.58f-.08f*j),mul(AF[i],-.18f))),.080f,.008f)*.9f,SPIKE,sub(p,b));}}
  }else UU(B,BARK,p);}
 {float B=len(sub(p,Hn[i]))-.95f;if(B<.2f){V l=tl(&Ha[i],p);float d=ell(sub(l,v(0,.08f,0)),v(.27f,.24f,.17f));for(int j=0;j<4;j++)d=smin(d,cap(p,FA[i][j],FB[i][j],.095f,.082f),.05f);d-=(rid(mul(l,3.4f),3)-.5f)*.06f;UU(d*.8f,BARK,l);for(int j=0;j<4;j++)UU(cap(p,FB[i][j],FC_[i][j],.080f,.008f)*.9f,CLAW,sub(p,FB[i][j]));}else UU(B,BARK,p);}
 {V an=add(Ft[i],v(0,.10f,.05f));float B=mn(bs(p,Hp_[i],Kn[i],.45f),bs(p,Kn[i],an,.62f));if(B<.25f){float d=cap(p,Hp_[i],Kn[i],.37f,.28f);d=smin(d,cap(p,Kn[i],an,.25f,.29f),.10f);V f=sub(p,Ft[i]);d=smin(d,mx(ell(sub(f,v(0,.02f,-.12f)),v(.29f,.20f,.42f)),-(p.y)),.10f);V l=sub(p,Kn[i]);d-=(rid(v(l.x*2.6f+i*7+20,l.y*1.4f,l.z*2.6f),4)-.5f)*.14f;UU(d*.72f,BARK,l);for(int j=0;j<3;j++){float x=(j-1)*.17f;UU(cap(p,add(Ft[i],v(x,.03f,-.42f)),add(Ft[i],v(x*1.5f,-.07f,-.72f)),.085f,.010f)*.9f,CLAW,f);}
   {V c=sub(p,Kn[i]);float n_=ns(mul(l,5))*.10f+ns(mul(l,11))*.03f;for(int j=0;j<2;j++){float y=.10f-.22f*j;float a=box(v(c.x-s*.03f,c.y-y,c.z+.30f-.35f*c.x*c.x+.10f*j+(c.y-y)*.35f),v(.17f-.02f*j,.10f,.012f))-.018f;a=smax(a,fabsf(c.x)+fabsf(c.y-y)*.6f-.21f+n_,.02f);UU(a*.7f,IRON,l);}}
  }else UU(B,BARK,p);}}
 {float B=len(sub(p,Pv))-1.35f;float B2=mn(len(sub(p,Hn[0])),len(sub(p,Hn[1])))-1.1f;if(mn(B,B2)<.2f)for(int j=0;j<nR;j++){if(bs(p,R0[j][0],R0[j][3],.12f)>k->d)continue;float d=mn(cap(p,R0[j][0],R0[j][1],.050f,.038f),mn(cap(p,R0[j][1],R0[j][2],.038f,.028f),cap(p,R0[j][2],R0[j][3],.028f,.008f)));UU(d*.9f,ROOT,sub(p,R0[j][0]));}else UU(mn(B,B2),ROOT,p);}}
static void spikes(V p,K*k){float B=len(sub(p,tw(&Tr,v(0,.5f,.1f))))-3.4f;if(B>.3f){UU(B,SPIKE,p);return;}for(int i=0;i<nS;i++){if(bs(p,S0[i],S2[i],SR[i])>k->d)continue;V a=S0[i],l=sub(p,a);V ax=norm(sub(S2[i],a));float t=dot(l,ax);float d=mn(cap(p,a,S1[i],SR[i],SR[i]*.62f),cap(p,S1[i],S2[i],SR[i]*.62f,.006f));if(d<.08f)d-=(rid(v(l.x*6+i,l.y*6,l.z*6),2)-.5f)*.030f;UU(d*.85f,SPIKE,v(t,(float)i,len(sub(S2[i],a))));}}
static float YAW;
static K kmap(V p){K k={1e9f,0,{0,0,0}};torso(p,&k);head(p,&k);limbs(p,&k);spikes(p,&k);return k;}
static float dm(V p){return kmap(p).d;}
/* --- матеріали --- */
typedef struct{V a;float sp,gl;V e;float cr;}MT;
static const V GR={.78f,1.0f,.22f};
static float cracks(V q){V a=mul(q,2.3f);float n=fabsf(ns(add(a,mul(v(ns(mul(q,5)),ns(add(mul(q,5),v(9,3,1))),ns(add(mul(q,5),v(2,8,5)))),.35f))));float m=fabsf(ns(add(mul(q,4.1f),v(7,1,3))));return mx(ss(.050f,.008f,n),ss(.035f,.006f,m)*.6f);}
static MT mtl(V p,V n,K k){MT m={{.2f,.2f,.18f},.10f,14,{0,0,0},0};V q=k.q;float g=fbm(mul(q,6),3),r=rid(v(q.x*2.1f,q.y*1.5f,q.z*2.1f),4);
 if(k.id==ROCK||k.id==BARK){V a=k.id==ROCK?v(.050f,.047f,.038f):v(.046f,.038f,.028f),b=k.id==ROCK?v(.300f,.275f,.215f):v(.250f,.205f,.145f);m.a=mixv(a,b,cl((r-.34f)*2.3f+g*1.1f,0,1));float ms=ss(.10f,.55f,n.y*.75f+fbm(mul(q,2.2f),2)*.9f);m.a=mixv(m.a,v(.070f,.088f,.030f),ms*.70f);float st=ss(.18f,.45f,ns(mul(q,1.7f)));m.a=mixv(m.a,v(.17f,.075f,.040f),st*.45f*(1-ms));m.sp=.16f*(1-ms);m.gl=16;m.cr=cracks(q)*(1-ms*.5f);}
 if(k.id==HORN){float t=len(v(q.x,q.y,0));m.a=mixv(v(.045f,.030f,.022f),v(.235f,.170f,.110f),cl(ss(.4f,1.9f,t)*.7f+g*.8f+.12f,0,1));m.sp=.22f;m.gl=22;}
 if(k.id==SPIKE){float t=cl(q.x/(q.z+.01f),0,1);m.a=mixv(v(.065f,.058f,.048f),v(.50f,.45f,.36f),cl(t*t*1.05f+fbm(v(q.x*7,q.y*3.1f,1),2)*.35f,0,1));m.sp=.25f;m.gl=26;m.cr=ss(.45f,.0f,t)*ss(.12f,.0f,fabsf(ns(v(q.x*9,q.y*5,p.y*5))));}
 if(k.id==IRON){float w=ss(-.05f,.45f,g+fbm(mul(q,14),2)*.6f);m.a=mixv(v(.085f,.075f,.074f),v(.205f,.085f,.042f),w);m.a=mul(m.a,.65f+.6f*cl(.5f+ns(mul(q,23)),0,1));m.sp=.40f*(1-w*.8f)*(.4f+1.2f*cl(.5f+ns(mul(q,17)),0,1));m.gl=22;}
 if(k.id==TOOTH){m.a=v(.60f,.52f,.34f);m.sp=.35f;m.gl=30;}if(k.id==CLAW){m.a=mixv(v(.26f,.22f,.16f),v(.07f,.06f,.05f),ss(.05f,.30f,len(q)));m.sp=.5f;m.gl=40;}
 if(k.id==MOSS){float f=ns(mul(q,11));m.a=mixv(v(.030f,.042f,.014f),v(.125f,.150f,.045f),cl(.5f+f*.8f,0,1));m.sp=0;}
 if(k.id==ROOT){m.a=mixv(v(.12f,.080f,.045f),v(.22f,.23f,.08f),cl(.4f+g,0,1));m.sp=.05f;}
 if(k.id==MAW){m.a=v(.02f,.02f,.012f);int mo=fabsf(q.x)<.24f&&q.y<-.2f&&q.z>-.40f;m.e=mul(GR,(mo?.22f:.75f)*P[GLOW]*(k.q.z<-.9f?1:.8f)*(.7f+.6f*ns(mul(q,9))));}
 if(k.id==EYE){m.a=v(.1f,.1f,.05f);m.e=mul(v(1.15f,1.30f,.55f),2.0f*P[EYEK]);}return m;}
/* --- світло й камера --- */
static V nm(V p){float e=.006f;V k1=v(1,-1,-1),k2=v(-1,-1,1),k3=v(-1,1,-1),k4=v(1,1,1);return norm(add(add(mul(k1,dm(add(p,mul(k1,e)))),mul(k2,dm(add(p,mul(k2,e))))),add(mul(k3,dm(add(p,mul(k3,e)))),mul(k4,dm(add(p,mul(k4,e)))))));}
static float shw(V p,V d){float t=.05f,r=1;for(int i=0;i<44&&t<4.5f;i++){float h=dm(add(p,mul(d,t)));if(h<.004f)return 0;r=mn(r,9*h/t);t+=cl(h,.03f,.45f);}return cl(r,0,1);}
static float occ(V p,V n){float s=0,w=1;for(int i=1;i<6;i++){float h=.05f*i*i*.55f+.02f;s+=(h-mn(dm(add(p,mul(n,h))),h))*w;w*=.62f;}return cl(1-1.55f*s,0,1);}
int main(int c,char**av){const char*an=av[1];float u=atof(av[2]);int d=atoi(av[3]);float sc=atof(av[4]);const char*out=av[5];int SS=c>6?atoi(av[6]):2;int W=(int)(sc*8.8f)&~1,Hh=(int)(sc*8.4f)&~1;float OX=W/2.f,OY=Hh*.745f;ninit();pose(an,u);rig();
 float th=(getenv("YW")?atof(getenv("YW")):d)*PI/4,el=getenv("EL")?atof(getenv("EL"))*PI/180:PI/6,ce=cosf(el),se=sinf(el);// напрям -z моделі дивиться в (cos th, sin th), z до глядача
 float yw=atan2f(cosf(th),sinf(th));/* екранний -> модель */ float cy=cosf(yw),sy=sinf(yw);
 // модельна -z = світ (sin yw,0,cos yw); модельна x = світ (-cos yw,0,sin yw)
 V Zm=v(-sy,0,-cy),Xm=v(-cy,0,sy);
 #define M2(q) v((q).x*Xm.x+(q).z*Xm.z,(q).y,(q).x*Zm.x+(q).z*Zm.z)
 V rd=v(0,-se,-ce);V up=v(0,ce,-se);V RD=M2(rd);V L1=norm(v(-.62f,.80f,.42f)),L2=norm(v(.80f,.30f,-.62f)),L3=norm(v(.45f,.25f,.85f));V l1=M2(L1),l2=M2(L2),l3=M2(L3);V chest=tw(&Tr,v(0,0,-.86f)),eye=tw(&Hd,v(0,-.06f,-.74f));
 unsigned char*O=calloc(W*Hh,8);int w2=W*SS,h2=Hh*SS;float*B=calloc((size_t)w2*h2*6,4);
#pragma omp parallel for schedule(dynamic,4)
 for(int y=0;y<h2;y++)for(int x=0;x<w2;x++){float sx=((x+.5f)/SS-OX)/sc,sy_=(OY-(y+.5f)/SS)/sc;V o=add(add(mul(v(1,0,0),sx),mul(up,sy_)),mul(rd,-6.f));V ro=M2(o);float t=1.0f;K k;int hit=0;for(int i=0;i<150&&t<12;i++){k=kmap(add(ro,mul(RD,t)));if(k.d<.0022f){hit=1;break;}t+=k.d*.92f;}if(!hit)continue;V p=add(ro,mul(RD,t));if(p.y<-.12f)continue;V n=nm(p);MT m=mtl(p,n,k);
  float ao=occ(p,n);V q=add(p,mul(n,.02f));float a=mx(dot(n,l1),0),b=mx(dot(n,l2),0),f=mx(dot(n,l3)*.6f+.4f,0);if(a>0)a*=shw(q,l1);if(b>0)b*=shw(q,l2);
  V L=add(mul(v(1.60f,1.34f,1.02f),a*1.45f),add(mul(v(1.30f,.40f,.32f),b*2.3f),mul(v(.40f,.44f,.54f),f*ao*.26f)));L=add(L,mul(mixv(v(.30f,.17f,.14f),v(.42f,.46f,.56f),n.y*.5f+.5f),ao*.42f));
  {V z=sub(chest,p);float dd=dot(z,z);L=add(L,mul(GR,P[GLOW]*mx(dot(n,norm(z))+.15f,0)*ao*.75f/(dd*3+.25f)));z=sub(eye,p);dd=dot(z,z);L=add(L,mul(GR,P[EYEK]*mx(dot(n,norm(z))+.15f,0)*ao*.40f/(dd*5+.12f)));}
  V C_=had(m.a,L);if(m.sp>0){V hv=norm(sub(l1,RD));float s=m.sp*powf(mx(dot(n,hv),0),m.gl)*(m.gl+8)*.05f*a;C_=add(C_,mul(v(1.2f,1.1f,.95f),s));hv=norm(sub(l2,RD));s=m.sp*powf(mx(dot(n,hv),0),m.gl)*(m.gl+8)*.05f*b;C_=add(C_,mul(v(1.1f,.5f,.4f),s));}
  C_=mul(C_,.35f+.65f*ao);C_=add(C_,m.e);float*w=B+((size_t)y*w2+x)*6;w[0]=C_.x;w[1]=C_.y;w[2]=C_.z;w[3]=1;w[4]=m.cr*ss(.15f,.5f,ao+.2f);w[5]=k.id==MAW?1:k.id==EYE?2:0;}
 for(int y=0;y<Hh;y++)for(int x=0;x<W;x++){float s[6]={0};for(int j=0;j<SS;j++)for(int i=0;i<SS;i++){float*w=B+((size_t)(y*SS+j)*w2+x*SS+i)*6;for(int z=0;z<6;z++)s[z]+=z<3?w[z]/(1+mx(w[0],mx(w[1],w[2])))*w[3]:w[z];}float n=s[3];unsigned char*o=O+(y*W+x)*8;if(n<SS*SS*.5f)continue;for(int z=0;z<3;z++){float q=s[z]/n;q=q/mx(1-mn(q,.97f),.03f);q=q*1.50f;q=q*(1+q*.10f)/(1+q*.62f);o[z]=(int)(255*powf(cl(q,0,1),1/1.72f));}o[3]=255;o[4]=(int)(255*cl(s[4]/n,0,1));o[5]=(int)(120*s[5]/n);}
 // де на кадрі очі, груди й кисті: туди гра кладе світіння
 V A_[6]={tw(&Hd,v(.18f,-.03f,-.47f)),tw(&Hd,v(-.18f,-.03f,-.47f)),tw(&Tr,v(0,.02f,-.60f)),Hn[0],Hn[1],Hd.o};
 for(int i=0;i<6;i++){V p=A_[i];V w=v(p.x*Xm.x+p.z*Zm.x,p.y,p.x*Xm.z+p.z*Zm.z);float X=w.x*sc,Y=-(w.y*ce-w.z*se)*sc;V td_=norm(sub(v(0,0,0),RD));float vis=1;if(i<3){V fr=i<2?mul(Hd.z,-1):mul(Tr.z,-1);vis=dot(fr,td_);if(vis>-.15f){float t=.16f;vis=1;for(int z=0;z<60&&t<4;z++){float h=dm(add(p,mul(td_,t)));if(h<.004f){vis=0;break;}t+=mx(h,.02f);}}else vis=0;}printf("%d %d %d ",(int)roundf(X),(int)roundf(Y),(int)vis);}
 printf("%d %d %d %d\n",W,Hh,(int)OX,(int)OY);FILE*fo=fopen(out,"wb");fwrite(O,8,W*Hh,fo);fclose(fo);return 0;}
