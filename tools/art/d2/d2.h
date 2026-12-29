// Маленький рендер для речей і декорацій: форми описані функціями відстані, світло зліва згори.
// Кожен малюнок рахується наперед і лягає в спільний аркуш, гра лише показує готове.
#pragma once
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <omp.h>
#define PI 3.14159265f
#define TAU 6.2831853f
#define I_ static inline
typedef struct{float x,y,z;}V;
I_ V v(float x,float y,float z){V r={x,y,z};return r;}
I_ V add(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);}
I_ V sub(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}
I_ V mul(V a,float s){return v(a.x*s,a.y*s,a.z*s);}
I_ V had(V a,V b){return v(a.x*b.x,a.y*b.y,a.z*b.z);}
I_ float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
I_ V cross(V a,V b){return v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
I_ float len(V a){return sqrtf(dot(a,a));}
I_ float l2(float a,float b){return sqrtf(a*a+b*b);}
I_ V norm(V a){return mul(a,1/(len(a)+1e-9f));}
I_ float cl(float x,float a,float b){return x<a?a:x>b?b:x;}
I_ float mix(float a,float b,float k){return a+(b-a)*k;}
I_ V mixv(V a,V b,float k){return add(mul(a,1-k),mul(b,k));}
I_ float ss(float a,float b,float x){float k=cl((x-a)/(b-a),0,1);return k*k*(3-2*k);}
I_ float mn(float a,float b){return a<b?a:b;}
I_ float mx(float a,float b){return a>b?a:b;}
I_ float smin(float a,float b,float k){float h=mx(k-fabsf(a-b),0)/k;return mn(a,b)-h*h*k*.25f;}
I_ float smax(float a,float b,float k){return -smin(-a,-b,k);}
I_ V rX(V p,float a){float c=cosf(a),s=sinf(a);return v(p.x,c*p.y-s*p.z,s*p.y+c*p.z);}
I_ V rY(V p,float a){float c=cosf(a),s=sinf(a);return v(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}
I_ V rZ(V p,float a){float c=cosf(a),s=sinf(a);return v(c*p.x-s*p.y,s*p.x+c*p.y,p.z);}
I_ unsigned hu(unsigned x){x^=x>>16;x*=0x7feb352dU;x^=x>>15;x*=0x846ca68bU;x^=x>>16;return x;}
I_ float h1(int a){return hu((unsigned)a*747796405u+2891336453u)/4294967296.f;}
I_ float h2(int a,int b){return h1(a*7919+b*104729);}
#define NN 64
static float NT[NN][NN][NN];
static void ninit(void){for(int i=0;i<NN;i++)for(int j=0;j<NN;j++)for(int k=0;k<NN;k++)NT[i][j][k]=h1(i*4096+j*64+k+77)*2-1;}
I_ float ns(V p){float fx=floorf(p.x),fy=floorf(p.y),fz=floorf(p.z);int i=(int)fx&63,j=(int)fy&63,k=(int)fz&63,a=(i+1)&63,b=(j+1)&63,c=(k+1)&63;float x=p.x-fx,y=p.y-fy,z=p.z-fz;x=x*x*(3-2*x);y=y*y*(3-2*y);z=z*z*(3-2*z);
 return mix(mix(mix(NT[i][j][k],NT[a][j][k],x),mix(NT[i][b][k],NT[a][b][k],x),y),mix(mix(NT[i][j][c],NT[a][j][c],x),mix(NT[i][b][c],NT[a][b][c],x),y),z);}
I_ float fbm(V p,int o){float a=.5f,s=0;for(;o--;){s+=a*ns(p);p=v(p.x*2.03f+17.1f,p.y*2.01f+5.3f,p.z*2.02f+9.7f);a*=.5f;}return s;}
I_ float rid(V p,int o){float a=.5f,s=0;for(;o--;){float n=1-fabsf(ns(p));s+=a*n*n;p=v(p.x*2.03f+17.1f,p.y*2.01f+5.3f,p.z*2.02f+9.7f);a*=.5f;}return s;}
// фігури
I_ float cap(V p,V a,V b,float r0,float r1){V ab=sub(b,a),ap=sub(p,a);float t=cl(dot(ap,ab)/dot(ab,ab),0,1);return len(sub(ap,mul(ab,t)))-mix(r0,r1,t);}
I_ float box(V p,V b){V q=v(fabsf(p.x)-b.x,fabsf(p.y)-b.y,fabsf(p.z)-b.z);return len(v(mx(q.x,0),mx(q.y,0),mx(q.z,0)))+mn(mx(q.x,mx(q.y,q.z)),0);}
I_ float rbox(V p,V b,float r){return box(p,v(b.x-r,b.y-r,b.z-r))-r;}
I_ float ell(V p,V r){float k0=len(v(p.x/r.x,p.y/r.y,p.z/r.z)),k1=len(v(p.x/(r.x*r.x),p.y/(r.y*r.y),p.z/(r.z*r.z)));return k0<1e-4f?-mn(r.x,mn(r.y,r.z)):k0*(k0-1)/k1;}
I_ float cyl(V p,float r,float h){float a=l2(p.x,p.z)-r,b=fabsf(p.y)-h;return mn(mx(a,b),0)+l2(mx(a,0),mx(b,0));} // вісь y
I_ float cylz(V p,float r,float h){float a=l2(p.x,p.y)-r,b=fabsf(p.z)-h;return mn(mx(a,b),0)+l2(mx(a,0),mx(b,0));}
I_ float tor(V p,float R,float r){float q=l2(p.x,p.y)-R;return l2(q,p.z)-r;} // лежить у площині екрана
typedef struct{float d;int id;}H;
I_ void U(H*h,float d,int id){if(d<h->d){h->d=d;h->id=id;}}
/* --- силуети: рядок шляху M L Q H V z стає сіткою відстаней --- */
typedef struct{float x0,y0,w,h,k;int W,Hh;float*d;}G2;
static G2 mkpath(const char*s,int open,float bw,float bh){static float px[4000],py[4000];static int st[4000];int n=0;float cx=0,cy=0,sx=0,sy=0;char c='M';const char*p=s;
 #define NUM ({char*e;while(*p==' '||*p==',')p++;float r=strtof(p,&e);p=e;r;})
 while(*p){while(*p==' '||*p==',')p++;if(!*p)break;if((*p>='A'&&*p<='Z')||*p=='z')c=*p++;
  if(c=='z'){px[n]=sx;py[n]=sy;st[n++]=0;cx=sx;cy=sy;continue;}
  if(c=='M'){cx=NUM;cy=NUM;sx=cx;sy=cy;px[n]=cx;py[n]=cy;st[n++]=1;c='L';continue;}
  if(c=='L'){cx=NUM;cy=NUM;}else if(c=='H')cx=NUM;else if(c=='V')cy=NUM;
  else if(c=='Q'){float a=NUM,b=NUM,x=NUM,y=NUM;for(int i=1;i<=10;i++){float t=i/10.f,u=1-t;px[n]=u*u*cx+2*u*t*a+t*t*x;py[n]=u*u*cy+2*u*t*b+t*t*y;st[n++]=0;}cx=x;cy=y;continue;}
  px[n]=cx;py[n]=cy;st[n++]=0;}
 G2 g;g.k=6;g.x0=-6;g.y0=-6;g.W=(bw+12)*g.k;g.Hh=(bh+12)*g.k;g.d=malloc(sizeof(float)*g.W*g.Hh);
 #pragma omp parallel for
 for(int j=0;j<g.Hh;j++)for(int i=0;i<g.W;i++){float x=g.x0+i/g.k,y=g.y0+j/g.k,d=1e9;int in=0;for(int k=1;k<n;k++){if(st[k])continue;float ax=px[k-1],ay=py[k-1],bx=px[k],by=py[k],ex=bx-ax,ey=by-ay,wx=x-ax,wy=y-ay,q=ex*ex+ey*ey;float t=q>0?cl((wx*ex+wy*ey)/q,0,1):0;d=mn(d,l2(wx-ex*t,wy-ey*t));if((ay>y)!=(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)in^=1;}g.d[j*g.W+i]=!open&&in?-d:d;}
 return g;}
I_ float gd(const G2*g,float x,float y){float a=(x-g->x0)*g->k,b=(y-g->y0)*g->k,o=0;float A=cl(a,0,g->W-1.001f),B=cl(b,0,g->Hh-1.001f);if(A!=a||B!=b)o=l2(a-A,b-B)/g->k;int i=A,j=B;float u=A-i,w=B-j;const float*d=g->d+j*g->W+i;return mix(mix(d[0],d[1],u),mix(d[g->W],d[g->W+1],u),w)+o;}
// кешовані шляхи: PTH("...") закрита фігура, LIN("...") лінія
static float BW=56,BH=84;
typedef struct{const char*s;int o;float w,h;G2 g;}PC;static PC PCS[400];static int PCN=0;
static const G2*gp(const char*s,int o){for(int i=0;i<PCN;i++)if(PCS[i].s==s&&PCS[i].o==o)return&PCS[i].g;const G2*r;
 #pragma omp critical
 {r=0;for(int i=0;i<PCN;i++)if(PCS[i].s==s&&PCS[i].o==o)r=&PCS[i].g;if(!r){PC q={s,o,BW,BH,mkpath(s,o,BW,BH)};PCS[PCN]=q;__sync_synchronize();r=&PCS[PCN].g;PCN++;}}return r;}
#define F2(s,X,Y) gd(gp(s,0),X,Y)
#define L2(s,X,Y) gd(gp(s,1),X,Y)
// подушка: силует D здувається до висоти h на глибині R від краю
I_ float pil(float D,float z,float R,float h){float in=cl(-D/R,0,1),zs=h*sqrtf(in*(2-in));if(D>0)return l2(D,z)-.12f;return(fabsf(z)-zs)*.55f-.12f;}
// пластина з фаскою
I_ float ext(float D,float z,float h,float r){float a=D+r,b=fabsf(z)-h+r;return mn(mx(a,b),0)+l2(mx(a,0),mx(b,0))-r;}
// клинок: гострий край, грань посередині
I_ float bld(float D,float z,float h,float R){return mx(D,(fabsf(z)-h*cl(-D/R,0,1)))*.6f;}
/* --- матеріали --- */
enum{NONE,ORB,STEEL,DARK,GOLD,LEA,DLEA,WOOD,DWOOD,CLOTH,BONE,GEM,MAIL,SILV,STR,BLACK,RED,HIDE,STONE,DSTONE,CANV,CANV2,THATCH,BARK,MOSS,ROPE,EMBER,BRICK,FELT,WATER,LEAF,GRASS,PAPER,FUR,PINE,GLOW,COAL,FLESH,EYE,NMAT};
typedef struct M_{V c;float met,sp,gl;V e;float bump,bs;int mk;}M; // колір, метал 0..1, сила й гострота відблиску, власне світло, рельєф, його дрібність, маска
static H map(V p);
static V GEMC={.8f,.1f,.12f};

static float TS=1; // дрібність фактури: у речей одиниця мала, у світі велика
I_ V rgb(float r,float g,float b){return v(powf(r/255,2.2f),powf(g/255,2.2f),powf(b/255,2.2f));}
static int CAPN=0;static struct M_ (*CAPM)(int,V,V)=0;
static V CLO,CL2; // колір тканини чи оздоби для цього малюнка
static M mat(int id,V p,V n){if(id>=1000)return CAPM(id-1000,p,n);M m;memset(&m,0,sizeof m);V q=mul(p,TS);m.bs=1;float f=fbm(q,4),g=fbm(mul(q,.22f),3);
 switch(id){
 case STEEL:m.c=mixv(rgb(128,132,140),rgb(182,186,194),.5f+f);m.met=.9f;m.sp=1.1f;m.gl=60;m.bump=.10f;m.mk=1;{float r=ss(.12f,.34f,g+f*.35f);m.c=mixv(m.c,rgb(96,80,64),r*.45f);m.met*=1-r*.35f;}break;
 case DARK:m.c=mixv(rgb(70,74,82),rgb(112,116,126),.5f+f);m.met=.8f;m.sp=.8f;m.gl=34;m.bump=.16f;m.mk=1;break;
 case SILV:m.c=mixv(rgb(176,178,180),rgb(214,214,210),.5f+f);m.met=.95f;m.sp=1.2f;m.gl=70;m.bump=.08f;m.mk=1;break;
 case GOLD:m.c=mixv(rgb(150,104,40),rgb(214,166,78),.5f+f*.9f);m.met=.9f;m.sp=1.f;m.gl=46;m.bump=.12f;m.mk=2;break;
 case LEA:{float c=rid(mul(q,.9f),3);m.c=mixv(rgb(58,38,24),rgb(120,82,52),cl(.45f+f*.9f+g*.5f,0,1));m.c=mul(m.c,.7f+.5f*c);m.sp=.18f;m.gl=12;m.bump=.55f;}break;
 case DLEA:m.c=mixv(rgb(38,26,18),rgb(82,56,36),cl(.45f+f+g*.4f,0,1));m.sp=.2f;m.gl=14;m.bump=.5f;break;
 case HIDE:m.c=mixv(rgb(88,64,44),rgb(150,118,84),cl(.5f+f*1.2f,0,1));m.sp=.05f;m.gl=8;m.bump=.8f;break;
 case FUR:m.c=mixv(rgb(70,54,42),rgb(158,134,104),cl(.5f+f*1.6f,0,1));m.bump=1.6f;break;
 case WOOD:case DWOOD:case BARK:{V w=v(q.x*1.1f,q.y*1.1f,q.z*1.1f);float r=fbm(v(w.x*1.4f,w.y*.16f,w.z*1.4f),4);if(id==WOOD)m.c=mixv(rgb(66,44,28),rgb(134,96,60),cl(.5f+r*1.7f,0,1));else if(id==DWOOD)m.c=mixv(rgb(40,28,20),rgb(92,66,44),cl(.5f+r*1.7f,0,1));else m.c=mixv(rgb(44,38,32),rgb(98,86,72),cl(.5f+r*1.5f+f*.4f,0,1));m.sp=.07f;m.gl=10;m.bump=.7f;}break;
 case CLOTH:m.c=mul(CLO,.75f+.5f*(.5f+f));m.bump=.35f;m.mk=3;break;
 case FELT:m.c=mul(CL2,.75f+.5f*(.5f+f));m.bump=.35f;break;
 case BONE:m.c=mixv(rgb(112,90,62),rgb(206,190,156),cl(.6f+f*.8f+g*.6f,0,1));m.sp=.25f;m.gl=20;m.bump=.2f;break;
 case ORB:case GEM:m.c=GEMC;m.sp=1.6f;m.gl=90;m.mk=3;break;
 case MAIL:m.c=mixv(rgb(92,96,104),rgb(150,154,162),.5f+f);m.met=.75f;m.sp=1.f;m.gl=22;m.mk=1;break;
 case STR:m.c=rgb(196,182,150);m.sp=.1f;m.gl=10;break;
 case ROPE:m.c=mixv(rgb(96,78,50),rgb(170,146,102),cl(.5f+f*1.4f,0,1));m.bump=.8f;break;
 case BLACK:m.c=rgb(12,10,9);break;
 case RED:m.c=mixv(rgb(84,14,12),rgb(136,32,22),.5f+f);m.bump=.3f;break;
 case STONE:m.c=mixv(rgb(72,70,64),rgb(132,126,114),cl(.5f+f*1.2f+g*.4f,0,1));m.sp=.05f;m.gl=8;m.bump=.9f;break;
 case DSTONE:m.c=mixv(rgb(46,45,42),rgb(94,90,82),cl(.5f+f*1.2f+g*.4f,0,1));m.sp=.05f;m.gl=8;m.bump=.9f;break;
 case BRICK:m.c=mixv(rgb(84,72,60),rgb(142,124,102),cl(.5f+f*1.2f+g*.4f,0,1));m.bump=.9f;break;
 case CANV:m.c=mixv(mul(CLO,.62f),mul(CLO,1.12f),cl(.5f+f*1.1f+g*.8f,0,1));m.bump=.3f;break;
 case CANV2:m.c=mixv(mul(CL2,.7f),mul(CL2,1.2f),cl(.5f+f*1.1f+g*.8f,0,1));m.bump=.3f;break;
 case THATCH:m.c=mixv(rgb(80,64,34),rgb(162,134,80),cl(.5f+f*1.5f,0,1));m.bump=1.2f;break;
 case MOSS:m.c=mixv(rgb(38,46,22),rgb(92,100,46),cl(.5f+f*1.4f,0,1));m.bump=1.4f;break;
 case GRASS:m.c=mixv(rgb(46,48,24),rgb(104,100,52),cl(.5f+f*1.2f+g*.5f,0,1));m.bump=.2f;break;
 case LEAF:m.c=mixv(CLO,CL2,cl(.5f+f*1.6f,0,1));m.bump=.3f;break;
 case PINE:m.c=mixv(rgb(26,34,24),rgb(70,76,48),cl(.45f+f*1.5f,0,1));m.bump=.5f;break;
 case PAPER:m.c=mixv(rgb(150,128,90),rgb(214,196,154),cl(.6f+f,0,1));m.bump=.2f;break;
 case WATER:m.c=rgb(24,34,38);m.sp=1.2f;m.gl=60;m.bump=.06f;break;
 case GLOW:m.c=GEMC;m.e=mul(GEMC,1.5f);break;
 case COAL:{float c=rid(mul(q,.42f),2);m.c=mixv(rgb(26,22,20),rgb(66,56,50),cl(.5f+f*1.3f,0,1));m.e=mul(v(2.2f,.42f,.05f),ss(.52f,.70f,c));m.sp=.2f;m.gl=14;m.bump=.7f;}break;
 case FLESH:m.c=mixv(rgb(70,16,16),rgb(140,44,34),cl(.5f+f*1.5f,0,1));m.sp=.5f;m.gl=26;m.bump=.6f;break;
 case EYE:m.c=mixv(rgb(190,178,150),rgb(226,216,192),.5f+f);if(rid(mul(q,1.1f),2)>.66f)m.c=rgb(150,40,30);m.sp=.9f;m.gl=60;break;
 case EMBER:m.c=rgb(60,20,10);m.e=mul(v(1.6f,.42f,.06f),cl(.4f+f*2,0,1.4f));m.bump=1;break;}
 return m;}
/* --- камера й світло --- */
static struct{V o,r,d,f,l;float ppu,eps,tmax;int spp,W,H,ground;}C={.eps=.02f,.tmax=140,.spp=36};
typedef struct{unsigned s;}R;
I_ float rn(R*r){r->s=r->s*1664525u+1013904223u;unsigned x=r->s;x^=x>>16;x*=0x7feb352dU;x^=x>>15;return x/4294967296.f;}
static float march(V o,V d,float t,float tm,int n,int*id){for(int i=0;i<n&&t<tm;i++){H h=map(add(o,mul(d,t)));if(h.d<C.eps){*id=h.id;return t;}t+=h.d*.8f;}*id=0;return tm;}
static V nrm(V p){float e=C.eps*1.6f;V k1=v(1,-1,-1),k2=v(-1,-1,1),k3=v(-1,1,-1),k4=v(1,1,1);
 return norm(add(add(mul(k1,map(add(p,mul(k1,e))).d),mul(k2,map(add(p,mul(k2,e))).d)),add(mul(k3,map(add(p,mul(k3,e))).d),mul(k4,map(add(p,mul(k4,e))).d))));}
I_ V bas(V a){return add(add(mul(C.r,a.x),mul(C.d,a.y)),mul(C.f,-a.z));} // з осей екрана (праворуч, вниз, до нас) у світ
// довкола металу темна кімната з великим вікном зліва згори й тьмяним праворуч
I_ float env(V w){float k=mx(dot(w,norm(v(-.5f,-.62f,.6f))),0),s=.05f+.42f*ss(.55f,.9f,k)+1.9f*ss(.88f,.985f,k);float e=mx(dot(w,norm(v(.8f,.1f,.45f))),0);s+=.40f*ss(.82f,.97f,e);s+=.13f*ss(-.1f,.7f,-w.y);return s;}
static float LK=1.f,LA=.42f,SHK=1; // сила прямого й розсіяного світла
static V shade(V p,V n,int id,V view,R*r){M m=mat(id,p,n);V q=mul(p,TS*2.4f);
 if(m.bump>0){float e=.35f,b=m.bump*.55f;float a0=ns(q)+.6f*ns(mul(q,2.1f));V g=v(ns(add(q,v(e,0,0)))+.6f*ns(mul(add(q,v(e,0,0)),2.1f))-a0,ns(add(q,v(0,e,0)))+.6f*ns(mul(add(q,v(0,e,0)),2.1f))-a0,ns(add(q,v(0,0,e)))+.6f*ns(mul(add(q,v(0,0,e)),2.1f))-a0);g=sub(g,mul(n,dot(g,n)));n=norm(sub(n,mul(g,b/e*.5f)));}
 V L=norm(add(C.l,mul(v(rn(r)-.5f,rn(r)-.5f,rn(r)-.5f),.22f)));float df=mx(dot(n,L),0),sh=1;int hid;
 V s=add(p,mul(n,C.eps*4));if(df>0){float t=C.eps*3;for(int i=0;i<60&&t<C.tmax*.35f;i++){float h=map(add(s,mul(L,t))).d;if(h<C.eps*.6f){sh=0;break;}t+=mx(h*.9f,C.eps*1.5f);}}
 // небо: два випадкові промені на промінчик
 float a=rn(r)*TAU,u=rn(r)*2-1,w=sqrtf(1-u*u);V hd=norm(add(n,v(w*cosf(a),w*sinf(a),u)));float ao=1,t=C.eps*3,tm=C.tmax*.09f;for(int i=0;i<24&&t<tm;i++){V z=add(s,mul(hd,t));float h=map(z).d;if(C.ground&&z.z<0){ao=.55f;break;}if(h<C.eps*.6f){ao=t/tm*.35f;break;}t+=mx(h*.9f,C.eps*1.5f);}
 float up=.62f-.38f*dot(n,C.d); // згори світліше
 V lk=mul(v(1.06f,1.f,.90f),df*sh*LK*2.1f),am=mul(v(.86f,.94f,1.1f),ao*up*LA*1.5f);V c=had(m.c,add(mul(lk,1-m.met*.80f),mul(am,1-m.met*.62f)));
 V rf=sub(view,mul(n,2*dot(view,n)));V e=v(dot(rf,C.r),dot(rf,C.d),-dot(rf,C.f));e=norm(add(e,mul(v(rn(r)-.5f,rn(r)-.5f,rn(r)-.5f),m.met>0?.35f:.5f)));
 if(m.met>0)c=add(c,mul(m.c,env(e)*m.met*1.35f*(.35f+.65f*ao)*(.55f+.45f*sh)));
 if(m.sp>0){float k=mx(dot(e,v(dot(C.l,C.r),dot(C.l,C.d),-dot(C.l,C.f))),0);c=add(c,mul(m.met>0?mixv(m.c,v(1,1,1),.5f):v(1,.96f,.9f),m.sp*sh*powf(k,m.gl)*1.1f));}
 if(id==ORB){// світло входить у камінь і виходить з іншого боку
  float in=mx(-dot(n,C.l)*.5f+.5f,0),fr=powf(1-mx(-dot(view,n),0),3);V k=add(mul(m.c,.30f+1.7f*in*in),mul(v(1,1,1),fr*.12f));c=add(mul(k,.55f+.45f*ao),mul(v(1,1,1),1.3f*ss(.90f,.98f,mx(dot(e,norm(v(-.5f,-.62f,.6f))),0))));c=add(c,mul(m.c,1.2f*ss(.7f,.95f,mx(dot(n,norm(add(mul(C.r,.6f),mul(C.d,.7f)))),0))));}
 if(id==GEM){// кожна грань світиться по-своєму, як у справжнього каменя
  V g=nrm(p);int k=(int)roundf((g.x+1)*9)*400+(int)roundf((g.y+1)*9)*20+(int)roundf((g.z+1)*9);float q=h1(k+11),lx=dot(g,C.r),ly=dot(g,C.d);V rr=sub(view,mul(g,2*dot(view,g)));float h=mx(dot(v(dot(rr,C.r),dot(rr,C.d),-dot(rr,C.f)),norm(v(-.66f,-.62f,.25f))),0);
  float l=.10f+1.15f*q*q*q+.85f*ss(.05f,.75f,(lx+ly)*.7f)+.30f*ss(0,.8f,-(lx+ly)*.6f);c=add(mul(m.c,l),mul(mixv(m.c,v(1,1,1),.75f),1.1f*ss(.90f,.98f,h)));}
 return add(c,m.e);}
static float EXPO=1.0f;
static float CON=1.16f;
I_ float tone(float x){x*=EXPO;x=powf(mx(x,0),CON)*1.12f;x=x*(1+x*.12f)/(1+x*.62f);return cl(powf(mx(x,0),1/2.2f),0,1)*255;}
static void renderTo(FILE*f){int W=C.W,H=C.H;unsigned char*o=calloc(W*H,8);BW=mx(BW,1);map(C.o);
 #pragma omp parallel for schedule(dynamic,2)
 for(int j=0;j<H;j++)for(int i=0;i<W;i++){R r={hu(j*7919+i*31+5)};V s=v(0,0,0);int hit=0,mk[4]={0,0,0,0};int k=(int)sqrtf(C.spp+.5f);
  for(int n=0;n<k*k;n++){float x=(i+(n%k+rn(&r))/k)/C.ppu,y=(j+(n/k+rn(&r))/k)/C.ppu;V ro=add(C.o,add(mul(C.r,x),mul(C.d,y)));int id;float t=march(ro,C.f,0,C.tmax,220,&id);if(!id){if(n==k*k/3&&!hit){/* порожньо */}continue;}V p=add(ro,mul(C.f,t));if(C.ground&&p.z<-.02f)continue;V c=shade(p,nrm(p),id,C.f,&r);c=v(mn(c.x,6),mn(c.y,6),mn(c.z,6));s=add(s,c);hit++;mk[mat(id,p,v(0,0,1)).mk]++;}
  unsigned char*q=o+(j*W+i)*8;if(!hit)continue;s=mul(s,1.f/hit);q[0]=tone(s.x);q[1]=tone(s.y);q[2]=tone(s.z);q[3]=255*hit/(k*k);q[4]=255*mk[1]/hit;q[5]=255*mk[2]/hit;q[6]=255*mk[3]/hit;q[7]=255;}
 int hd[2]={W,H};fwrite(hd,4,2,f);fwrite(o,8,W*H,f);free(o);}
