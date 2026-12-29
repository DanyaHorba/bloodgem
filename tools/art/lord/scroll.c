// Старий сувій: пергамент на двох залізних валках. scroll <розгорнутість 0..1> <масштаб> <файл> <ink.raw 256x512> -> RGBA, u, v (частка аркуша), 255 де аркуш
#define main cin_main
#include "../cin/cin.h"
#undef main
static H map(V p){H h={0,0};return h;}static M mat(V p,V n,int id){M m={{0}};return m;}static V sky(V d){return d;}static float fog(V p){return 0;}static void setup(void){}
enum{PAPER=1,ROLL,IRON,KNOB,WAX,RIB};typedef struct{float d;int id;V q;}K;
#define UU(D,I,Q) {float d_=D;if(d_<k.d){k.d=d_;k.id=I;k.q=Q;}}
static float UQ,LN,R1;static unsigned char INK[512][256];
#define FL 3.55f
static float sz(float t){return .13f*sinf(t*1.55f+.35f)*(.35f+t*.35f)+.05f*sinf(t*4.1f+1.2f)*UQ;}// прогин аркуша
static float wd(float t,float s){return 1.0f-.035f*(1+ns(v(t*3.1f+s*9,3,1)))-.05f*ss(.25f,.6f,ns(v(t*7.3f+s*5,7,2)))-.16f*ss(.36f,.62f,ns(v(t*2.2f+s*13,1,8)));}
static K kmap(V p){K k={1e9f,0,{0,0,0}};float ax=fabsf(p.x),s=p.x<0?0:1;
 // верхній валок
 {V q=v(p.x,p.y,p.z);float r=len(v(0,q.y,q.z)),a=atan2f(q.y,q.z);float R=.155f+.018f*(a/TAU);UU(mx(fabsf(r-R)-.014f,ax-.985f+.03f*ns(v(a*2,s*7,1)))*.7f,ROLL,q);UU(mx(r-R+.03f,ax-.93f)*.8f,ROLL,q);
  UU(mx(r-.062f,ax-1.26f),IRON,q);V e=v(ax-1.24f,p.y,p.z);UU(len(e)-.115f+.012f*sinf(atan2f(e.y,e.z)*6),KNOB,e);UU(cap(e,v(.06f,0,0),v(.36f,0,0),.062f,.008f),IRON,e);UU(mx(fabsf(len(v(0,e.y,e.z))-.10f)-.03f,fabsf(e.x+.13f)-.035f)*.8f,IRON,e);}
 // нижній валок: що менше розгорнуто, то він товщий
 {float y=-LN,z=sz(LN)+.0f;V q=v(p.x,p.y-y,p.z-z+R1*.0f);float r=len(v(0,q.y,q.z)),a=atan2f(q.y,q.z);UU(mx(r-R1+.014f*(a/TAU),ax-.985f+.03f*ns(v(a*2,s*7,5))-.02f*sinf(r*70))*.7f,ROLL,q);
  UU(mx(r-.062f,ax-1.26f),IRON,q);V e=v(ax-1.24f,q.y,q.z);UU(len(e)-.115f+.012f*sinf(atan2f(e.y,e.z)*6),KNOB,e);UU(cap(e,v(.06f,0,0),v(.36f,0,0),.062f,.008f),IRON,e);UU(mx(fabsf(len(v(0,e.y,e.z))-.10f)-.03f,fabsf(e.x+.13f)-.035f)*.8f,IRON,e);}
 // аркуш
 if(LN>.05f){float t=cl(-p.y,0,LN);float z=sz(t)-.155f*(1-ss(0,.25f,t))*0-.02f+.035f*sinf(ax*2.6f+t)*ax;float d=mx(fabsf(p.z-z-.10f*(1-ss(0,.3f,t)))-.012f-.004f*ns(mul(p,30)),mx(ax-wd(t,s),mx(-p.y-LN,p.y)));if(t>.6f)d=mx(d,(ns(v(p.x*2.7f+9,t*2.9f,31))-.70f)*.30f);UU(d*.6f,PAPER,v(p.x,t,p.z-z));}
 // печатка на стрічці
 {V c=sub(p,v(.86f,-.34f,-.20f));float rr=len(v(c.x,c.y,0));UU(mx(rr-.135f-.02f*ns(v(atan2f(c.y,c.x)*1.6f,1,1)),fabsf(c.z)-.035f)*.8f,WAX,c);V b=sub(p,v(.86f+.03f*sinf(p.y*9),-.60f,-.16f));UU(box(b,v(.05f,.34f,.008f))*.8f,RIB,b);}
 return k;}
static float dm(V p){return kmap(p).d;}
static V nm(V p){float e=.005f;V a=v(1,-1,-1),b=v(-1,-1,1),c=v(-1,1,-1),d=v(1,1,1);return norm(add(add(mul(a,dm(add(p,mul(a,e)))),mul(b,dm(add(p,mul(b,e))))),add(mul(c,dm(add(p,mul(c,e)))),mul(d,dm(add(p,mul(d,e)))))));}
static float shw(V p,V d){float t=.03f,r=1;for(int i=0;i<40&&t<3;i++){float h=dm(add(p,mul(d,t)));if(h<.002f)return 0;r=mn(r,10*h/t);t+=cl(h,.02f,.3f);}return cl(r,0,1);}
static float occ(V p,V n){float s=0,w=1;for(int i=1;i<5;i++){float h=.045f*i;s+=(h-mn(dm(add(p,mul(n,h))),h))*w;w*=.65f;}return cl(1-3.2f*s,0,1);}
static V parch(float x,float t,float g){V a=mixv(v(.62f,.47f,.27f),v(.36f,.23f,.115f),cl(.36f+fbm(v(x*2.3f,t*2.1f,2),4)*1.35f,0,1));float e=ss(.62f,1.0f,fabsf(x)+.12f*ns(v(x*4,t*4,1)))+ss(.35f,.0f,t)*.5f+ss(FL-.45f,FL,t)*.8f;a=mixv(a,v(.105f,.055f,.028f),cl(e,0,1)*.80f);// краї темні, наче горіли
 a=mul(a,1+.16f*ns(v(x*3,t*46,5))+.10f*g);float st=ss(.02f,.0f,fabsf(len(v(x-.35f,t-2.5f,0))-.36f-.02f*ns(v(x*5,t*5,2))));a=mixv(a,v(.20f,.11f,.05f),st*.6f);float bl=ss(.16f,.60f,ns(v(x*1.7f+3,t*1.5f,11))+.22f*g);a=mixv(a,v(.20f,.075f,.040f),bl*.45f);// пляма крові
 float cr=ss(.03f,.0f,fabsf(ns(v(x*1.9f,t*1.2f,21))));return mul(a,1-.35f*cr);}
int main(int c,char**av){UQ=atof(av[1]);float sc=atof(av[2]);ninit();FILE*f=fopen(av[4],"rb");fread(INK,1,sizeof INK,f);fclose(f);LN=FL*UQ;if(LN<.30f)LN=.30f;R1=sqrtf(.105f*.105f+(FL-LN)*.030f);int SS=4,W=(int)(sc*3.7f)&~1,Hh=(int)(sc*4.6f)&~1;float OX=W/2.f,OY=sc*.42f;
 float el=.20f,yw=-.20f;V l1=norm(v(-.55f,.75f,-.62f)),l2=norm(v(.8f,-.1f,-.5f));unsigned char*O=calloc(W*Hh,8);
#pragma omp parallel for schedule(dynamic,2)
 for(int y=0;y<Hh;y++)for(int x=0;x<W;x++){float s[4]={0},uu=0,vv=0;int np=0;for(int j=0;j<SS*SS;j++){float sx=(x+(j%SS+.5f)/SS-OX)/sc,sy=(OY-y-(j/SS+.5f)/SS)/sc;V o=v(sx,sy,-4),d=v(0,0,1);o=rx(o,el);d=rx(d,el);o=ry(o,yw);d=ry(d,yw);
  // вісь: крутимо навколо центру верхнього валка
  float t=1.5f;K k;int hit=0;for(int i=0;i<140&&t<7;i++){k=kmap(add(o,mul(d,t)));if(k.d<.0016f){hit=1;break;}t+=k.d*.85f;}if(!hit)continue;V p=add(o,mul(d,t)),n=nm(p);float g=fbm(mul(p,9),3);V a=v(.2f,.2f,.2f);float sp=0,gl=20,tr=0;
  if(k.id==PAPER){a=parch(k.q.x,k.q.y,g);tr=1;int ix=(int)((k.q.x+1)*127.9f),iy=(int)(k.q.y/FL*511.9f);if(ix>=0&&ix<256&&iy>=0&&iy<512){float ik=INK[iy][ix]/255.f;a=mixv(a,v(.050f,.018f,.012f),ik*(.95f+.2f*g));uu+=k.q.x*.5f+.5f;vv+=k.q.y/FL;np++;}}
  if(k.id==ROLL){float r=len(v(0,k.q.y,k.q.z));int en=fabsf(n.x)>.7f;a=parch(k.q.x,atan2f(k.q.y,k.q.z)*.25f+1.5f,g);if(en)a=mul(a,.35f+.75f*cl(.5f+.5f*sinf(r*150),0,1));else a=mul(a,.80f+.2f*g);}
  if(k.id==IRON){a=mixv(v(.17f,.155f,.14f),v(.13f,.070f,.040f),cl(.4f+g,0,1));sp=.9f;gl=30;}if(k.id==KNOB){a=mixv(v(.42f,.36f,.27f),v(.20f,.13f,.08f),cl(.4f+g*1.3f,0,1));sp=.3f;}
  if(k.id==WAX){a=v(.34f,.022f,.020f);float em=ss(.020f,.0f,fabsf(len(v(k.q.x,k.q.y,0))-.075f))+ss(.018f,0,fabsf(k.q.x))*(fabsf(k.q.y)<.06f);a=mul(a,1-.45f*cl(em,0,1));sp=.8f;gl=26;}if(k.id==RIB)a=mul(v(.20f,.022f,.022f),.8f+.4f*g);
  float ao=occ(p,n),A=mx(dot(n,l1),0),B=mx(dot(n,l2),0);if(A>0)A*=shw(add(p,mul(n,.012f)),l1);V L=add(mul(v(1.55f,1.36f,1.10f),A*1.35f),add(mul(v(1.1f,.42f,.30f),B*.45f),mul(v(.42f,.42f,.50f),ao*.62f)));if(tr)L=add(L,mul(v(.9f,.55f,.28f),.16f));V C_=had(a,L);if(sp>0){V h=norm(sub(l1,d));C_=add(C_,mul(v(1.2f,1.1f,.9f),sp*powf(mx(dot(n,h),0),gl)*A));}C_=mul(C_,.45f+.55f*ao);
  s[0]+=C_.x/(1+C_.x*.35f);s[1]+=C_.y/(1+C_.y*.35f);s[2]+=C_.z/(1+C_.z*.35f);s[3]+=1;}
  unsigned char*q=O+(y*W+x)*8;if(s[3]<SS*SS*.5f)continue;for(int z=0;z<3;z++)q[z]=(int)(255*powf(cl(s[z]/s[3]*1.15f,0,1),1/2.1f));q[3]=255;if(np){q[4]=(int)(255*uu/np);q[5]=(int)(255*vv/np);q[6]=np*2>s[3]?255:0;}}
 printf("%d %d %d %d\n",W,Hh,(int)OX,(int)OY);f=fopen(av[3],"wb");fwrite(O,8,W*Hh,f);fclose(f);return 0;}
