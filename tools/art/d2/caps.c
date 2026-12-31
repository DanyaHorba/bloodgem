// Декорації, описані в грі капсулами (OBJ у src): той самий опис, але справжній камінь, дерево, солома й тканина.
//   caps < опис.bin > малюнки     (опис робить pack.py із caps.json, який знімає з гри dump.mjs)
#include "d2.h"
typedef struct{V a,b;float r0,r1;V c;float me;int em,ty;V ax;float l,seed;}CP;
static CP*K;static int N;static float Yaw,Kp;static int GN[3];static V G0;static float GS;static int*GI,*GC;static float*GD;static int GCAP;static int NAT=0; // NAT: рослина чи хутро
// 0 тканина/шкіра, 1 метал, 2 дерево, 3 камінь, 4 зелень, 5 світло, 6 солома, 7 кістка, 8 сніг
static int kind(V c,float me,int em,float r,float l){float R=c.x*255,G=c.y*255,B=c.z*255,mxv=mx(R,mx(G,B)),mnv=mn(R,mn(G,B)),s=mxv>0?(mxv-mnv)/mxv:0,lu=R*.3f+G*.59f+B*.11f;if(em)return 5;if(me>.04f&&me<.06f)return 8;if(me>=.7f)return 1;if(s<.20f)return 3;if(R>=G&&G>=B&&s<.36f&&lu>140)return 7;if(R>G&&G>B&&s>.42f&&lu>112&&r<.13f&&R-G<58)return 6;if(R>G&&G>=B&&s>.3f&&lu<150&&R-G<R*.45f)return 2;if(G>R&&G>B)return 4;return 0;}
static float cd(const CP*k,V p,float*tt){V ap=sub(p,k->a),ab=sub(k->b,k->a);float t=cl(dot(ap,ab)/(dot(ab,ab)+1e-9f),0,1);*tt=t;return len(sub(ap,mul(ab,t)))-mx(mix(k->r0,k->r1,t),.55f/Kp);}
static H map(V p){H h={1e9,0};int i=(p.x-G0.x)/GS,j=(p.y-G0.y)/GS,k=(p.z-G0.z)/GS;
 if(p.x<G0.x||p.y<G0.y||p.z<G0.z||i>=GN[0]||j>=GN[1]||k>=GN[2]){V c=v(cl(p.x,G0.x,G0.x+GN[0]*GS),cl(p.y,G0.y,G0.y+GN[1]*GS),cl(p.z,G0.z,G0.z+GN[2]*GS));h.d=len(sub(p,c))+GS*.6f;return h;}
 int g=(k*GN[1]+j)*GN[0]+i,n=GC[g];if(!n){h.d=GD[g];return h;}const int*L=GI+(long)g*GCAP;float d1=1e9;int id=0;float t;
 float ds[64];int m=n>64?64:n;for(int q=0;q<m;q++){ds[q]=cd(K+L[q],p,&t);if(ds[q]<d1){d1=ds[q];id=L[q];}}
 // сусідні частини одного матеріалу сходяться м'яко, метал лишається чітким
 const CP*c=K+id;float d=d1,s=c->ty==1||c->ty==5?.004f:c->ty==8?.05f:c->ty==0?.11f:c->ty==3?.035f:c->ty==4?.05f:c->ty==6?.03f:.022f;for(int q=0;q<m;q++)if(L[q]!=id&&K[L[q]].ty==c->ty)d=smin(d,ds[q],s);
 if(d<.10f){V q=mul(p,9);switch(c->ty){case 3:d+=.030f*fbm(mul(p,5.5f),3)+.010f*ns(mul(p,24));break;case 2:{V o=sub(p,c->a);float u=dot(o,c->ax);V w=sub(o,mul(c->ax,u));d+=.007f*ns(v(w.x*30+c->seed,w.y*30+u*2.2f,w.z*30))+.006f*ns(v(w.x*13,w.y*13+c->seed,w.z*13+u*1.4f));}break;case 6:{V o=sub(p,c->a);float u=dot(o,c->ax);V w=sub(o,mul(c->ax,u));d+=.026f*ns(v(w.x*26+c->seed,w.y*26+u*2,w.z*26));}break;case 4:d+=.050f*fbm(mul(p,8.5f),2)+.02f*ns(mul(p,27));break;case 0:d+=.008f*fbm(q,2);break;case 7:d+=.006f*ns(q);break;case 8:d+=.018f*fbm(mul(p,7),2);break;}}
 h.d=d*.86f;h.id=1000+id;return h;}
static M cmat(int id,V p,V n){const CP*c=K+id;M m;memset(&m,0,sizeof m);m.bs=1;float f=fbm(mul(p,7),4),g=fbm(mul(p,1.9f),3);float l=.3f*c->c.x+.59f*c->c.y+.11f*c->c.z;
 V b=mixv(v(l,l,l),c->c,c->ty==5?1.f:.66f);b=v(powf(b.x,2.2f),powf(b.y,2.2f),powf(b.z,2.2f));b=mul(b,c->ty==5?1.3f:c->ty==7?.72f:c->ty==6?.82f:.98f);if(c->ty==0||c->ty==7){float q=mx(b.x,mx(b.y,b.z));if(q>.42f)b=mul(b,.42f/q+.25f*(1-.42f/q));}
 switch(c->ty){
 case 1:{m.c=mul(b,.95f+.5f*f);float r=ss(.05f,.4f,g+f*.5f);m.c=mixv(m.c,had(m.c,v(.62f,.5f,.40f)),r*.8f);m.met=.80f;m.sp=.8f;m.gl=34;m.bump=.10f;}break;
 case 2:{V o=sub(p,c->a);float u=dot(o,c->ax);V w=sub(o,mul(c->ax,u));float r=fbm(v(w.x*17+c->seed,w.y*17+u*1.2f,w.z*17),4),q=ns(v(w.x*5+c->seed,w.y*5,u*.9f));m.c=mul(b,cl(.92f+r*1.05f+q*.28f,.25f,1.9f));m.c=mixv(m.c,had(m.c,v(.72f,.80f,.86f)),cl(g*1.2f+.2f,0,.6f));m.sp=.06f;m.gl=9;m.bump=.35f;}break;
 case 3:m.c=mul(b,cl(.96f+f*1.0f+g*.55f+(h1((int)c->seed)-.5f)*.25f,.3f,1.8f));{float ms=ss(.10f,.36f,g+f*.5f-.25f*n.z*-1.f-.12f);m.c=mixv(m.c,had(m.c,v(.82f,.98f,.62f)),ms*.55f);}m.sp=.05f;m.gl=8;m.bump=.7f;break;
 case 4:m.c=mul(b,cl(.95f+f*1.7f+(h1((int)c->seed)-.5f)*.3f,.2f,2.1f));m.bump=1.1f;break;
 case 5:m.c=mul(b,.4f);m.e=mul(b,1.15f+.5f*f);break;
 case 6:{V o=sub(p,c->a);float u=dot(o,c->ax);V w=sub(o,mul(c->ax,u));float r=ns(v(w.x*30+c->seed,w.y*30+u*1.6f,w.z*30));m.c=mul(b,cl(.92f+r*.85f+g*.6f,.25f,1.9f));m.bump=.7f;}break;
 case 8:m.c=mul(v(.60f,.68f,.80f),cl(.96f+f*.35f+g*.2f,.6f,1.25f));m.bump=.35f;return m;
 case 7:m.c=mul(b,.95f+.6f*f+.3f*g);m.sp=.16f;m.gl=16;m.bump=.2f;break;
 default:m.c=mul(b,cl(.95f+f*.8f+g*.5f,.3f,1.7f));m.sp=c->me>.2f?.4f:.05f;m.gl=18;m.bump=.3f;}
 // низ брудніший: земля й мокрість
 if(c->ty!=5&&p.z<.30f)m.c=mixv(m.c,had(m.c,v(.62f,.56f,.48f)),.7f*(1-ss(0,.30f,p.z)));return m;}
static void grid(void){V lo=v(1e9,1e9,1e9),hi=v(-1e9,-1e9,-1e9);for(int i=0;i<N;i++){float r=mx(K[i].r0,K[i].r1)+.14f;for(int q=0;q<2;q++){V p=q?K[i].b:K[i].a;lo=v(mn(lo.x,p.x-r),mn(lo.y,p.y-r),mn(lo.z,p.z-r));hi=v(mx(hi.x,p.x+r),mx(hi.y,p.y+r),mx(hi.z,p.z+r));}}
 V s=sub(hi,lo);float m=mx(s.x,mx(s.y,s.z));GS=mx(m/44,.045f);G0=lo;GN[0]=s.x/GS+1;GN[1]=s.y/GS+1;GN[2]=s.z/GS+1;GCAP=48;long T=(long)GN[0]*GN[1]*GN[2];GI=malloc(sizeof(int)*T*GCAP);GC=calloc(T,sizeof(int));GD=calloc(T,sizeof(float));float hd=GS*.87f;
 #pragma omp parallel for schedule(dynamic,2)
 for(int k=0;k<GN[2];k++)for(int j=0;j<GN[1];j++)for(int i=0;i<GN[0];i++){long g=((long)k*GN[1]+j)*GN[0]+i;V p=add(G0,v((i+.5f)*GS,(j+.5f)*GS,(k+.5f)*GS));float D[2048],d=1e9,t;for(int q=0;q<N;q++){D[q]=cd(K+q,p,&t);d=mn(d,D[q]);}if(d>hd+.17f){GD[g]=d-hd-.10f;continue;}float lim=d+2*hd+.07f;int n=0;for(int q=0;q<N&&n<GCAP;q++)if(D[q]<lim)GI[g*GCAP+n++]=q;GC[g]=n;}}
int main(int c,char**a){ninit();CAPM=cmat;int n;float spp=c>1?atof(a[1]):36;while(fread(&n,4,1,stdin)==1){float h[8];fread(h,4,8,stdin);N=n;K=calloc(N,sizeof(CP));int W=h[0],Hh=h[1];float ox=h[2],oy=h[3],k=h[4],yaw=h[5];int fl=h[6];Kp=k;
  for(int i=0;i<N;i++){float q[13];fread(q,4,13,stdin);CP*p=K+i;p->a=v(q[0],q[1],q[2]);p->b=v(q[3],q[4],q[5]);p->r0=q[6];p->r1=q[7];p->c=v(q[8],q[9],q[10]);p->me=q[11];p->em=q[12]>0;V d=sub(p->b,p->a);p->l=len(d);p->ax=p->l>1e-4f?mul(d,1/p->l):v(0,0,1);p->ty=kind(p->c,p->me,p->em,mx(p->r0,p->r1),p->l);p->seed=h1(i+3)*900;}
  grid();float s=sinf(yaw),co=cosf(yaw);C.W=W;C.H=Hh;C.ppu=k;C.spp=spp;C.eps=.006f;C.tmax=24;C.ground=0;TS=5.5f;
  // ті самі осі, що в грі: екранні праворуч, униз і вглиб
  C.r=v(-s,co,0);C.d=v(co*.5f,s*.5f,-.87f);C.f=v(-co*.87f,-s*.87f,-.5f);C.d=norm(C.d);C.f=norm(C.f);if(fl){C.r=v(1,0,0);C.d=v(0,0,-1);C.f=v(0,-1,0);}
  C.o=add(add(mul(C.r,-ox/k),mul(C.d,-oy/k)),mul(C.f,-12));C.l=norm(add(add(mul(C.r,-.52f),mul(C.d,-.60f)),mul(C.f,-.60f)));
  renderTo(stdout);free(K);free(GI);free(GC);free(GD);}}
