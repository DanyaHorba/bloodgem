// Начерк обличчя: форми з опису (faces.py) переводяться в плями світла й тіні, напрямок мазка й міру дрібності.
// Це лише підмальовок: видимий малюнок кладе пензлем paint.c. Читає опис зі stdin, пише сирі float у stdout.
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
typedef struct{float x,y,z;}V;
#define v3(a,b,c) ((V){a,b,c})
static inline V add(V a,V b){return v3(a.x+b.x,a.y+b.y,a.z+b.z);}static inline V sub(V a,V b){return v3(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline V mul(V a,float k){return v3(a.x*k,a.y*k,a.z*k);}static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline float len(V a){return sqrtf(dot(a,a));}static inline V nrm(V a){float l=len(a);return l>1e-9f?mul(a,1/l):v3(0,1,0);}
static inline V crs(V a,V b){return v3(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
static inline float cl(float x,float a,float b){return x<a?a:x>b?b:x;}static inline float ss(float a,float b,float x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);}
static inline float mx(float a,float b){return a>b?a:b;}static inline float mn(float a,float b){return a<b?a:b;}
typedef struct{float m[9];}M3;
static M3 eul(float x,float y,float z){float a=cosf(x),b=sinf(x),c=cosf(y),d=sinf(y),e=cosf(z),f=sinf(z);// Rz*Ry*Rx
 M3 r={{e*c,e*d*b-f*a,e*d*a+f*b,f*c,f*d*b+e*a,f*d*a-e*b,-d,c*b,c*a}};return r;}
static inline V tm(const M3*r,V p){const float*m=r->m;return v3(m[0]*p.x+m[3]*p.y+m[6]*p.z,m[1]*p.x+m[4]*p.y+m[7]*p.z,m[2]*p.x+m[5]*p.y+m[8]*p.z);}// обернене
static inline V fm(const M3*r,V p){const float*m=r->m;return v3(m[0]*p.x+m[1]*p.y+m[2]*p.z,m[3]*p.x+m[4]*p.y+m[5]*p.z,m[6]*p.x+m[7]*p.y+m[8]*p.z);}
static inline float hs(int x,int y,int z){unsigned n=x*374761393u+y*668265263u+z*2147483647u*7u+z*1274126177u;n=(n^(n>>13))*1274126177u;return((n^(n>>16))&0xffffff)/16777215.f;}
static float ns(float x,float y,float z){int i=floorf(x),j=floorf(y),k=floorf(z);x-=i;y-=j;z-=k;x=x*x*(3-2*x);y=y*y*(3-2*y);z=z*z*(3-2*z);float r=0;
 for(int c=0;c<2;c++)for(int b=0;b<2;b++)for(int a=0;a<2;a++)r+=hs(i+a,j+b,k+c)*(a?x:1-x)*(b?y:1-y)*(c?z:1-z);return r*2-1;}
typedef struct{int t,op,sp,mat,dt,has;float k,c[3],da,df,g[20],ax[6];M3 R;V bc;float br;}Pr;
#define MP 1400
static Pr P[MP];static int n;
static M3 HR,BR;static V HP;// поворот голови, поворот тіла, шия
static int W;static float zoom,cx,cy;static V L1,C1,L2,C2,C0,CF,LF;static float gz[2][3],ew[2][3],ir[3],irr;static float aged,flush;
enum{SKIN,HAIR,CLOTH,METAL,LEATH,EYE,GLOW,BONE,FUR,WOOD};
static inline float sdE(V p,V r){V a=v3(p.x/r.x,p.y/r.y,p.z/r.z),b=v3(a.x/r.x,a.y/r.y,a.z/r.z);float k0=len(a),k1=len(b);return k1>1e-6f?k0*(k0-1)/k1:-mn(r.x,mn(r.y,r.z));}
static inline float sdC(V p,V a,V b,float ra,float rb,float*h,V*q){V pa=sub(p,a),ba=sub(b,a);float t=cl(dot(pa,ba)/mx(dot(ba,ba),1e-9f),0,1);*h=t;*q=sub(pa,mul(ba,t));return len(*q)-(ra+(rb-ra)*t);}
static float strand(float u,float v,float f,float s){float a=ns(u*f,v*1.3f,s),b=ns(u*f*2.7f,v*2.f,s+9);return .62f*a+.38f*b;}
static float prim(const Pr*q,V p,int full){const float*g=q->g;V c=v3(g[0],g[1],g[2]);float d=1e9f,h=0;V l,w;
 switch(q->t){
 case 0:l=tm(&q->R,sub(p,c));d=sdE(l,v3(g[3],g[4],g[5]));break;
 case 1:d=sdC(p,c,v3(g[3],g[4],g[5]),g[6],g[7],&h,&w);if(g[8]>0){// сплющений: g[8] сила, g[9..11] напрямок товщини
   V m=v3(g[9],g[10],g[11]);float e=dot(w,m);V s=add(w,mul(m,e*g[8]));d=len(s)-(g[6]+(g[7]-g[6])*h);d*=.7f;}break;
 case 2:l=tm(&q->R,sub(p,c));{V a=v3(fabsf(l.x)-g[3]+g[9],fabsf(l.y)-g[4]+g[9],fabsf(l.z)-g[5]+g[9]);V m=v3(mx(a.x,0),mx(a.y,0),mx(a.z,0));d=len(m)+mn(mx(a.x,mx(a.y,a.z)),0)-g[9];}break;
 case 3:l=tm(&q->R,sub(p,c));{l.z/=g[9]>0?g[9]:1;float a=sqrtf(l.x*l.x+l.z*l.z)-g[3];float yy=l.y/(g[10]>0?g[10]:1);d=sqrtf(a*a+yy*yy)-g[4];d*=mn(1,mn(g[9]>0?g[9]:1,g[10]>0?mn(g[10],1):1));}break;
 case 4:l=tm(&q->R,sub(p,c));d=fabsf(sdE(l,v3(g[3],g[4],g[5])))-g[9];d=mx(d,dot(l,v3(g[10],g[11],g[12]))-g[13]);if(g[14]||g[15]||g[16])d=mx(d,dot(l,v3(g[14],g[15],g[16]))-g[17]);break;
 case 5:l=tm(&q->R,sub(p,c));{float r=sqrtf(l.x*l.x+l.z*l.z),a=atan2f(l.z,l.x);l.y-=g[9]*cosf(2*a+g[10])*r*r/(g[3]*g[3])+g[12]*r*r/(g[3]*g[3])+.03f*ns(a*2,r*3,g[10]);float e=r-g[3]*(1+.035f*ns(a*3,1,g[10]+3)),f=fabsf(l.y)-g[4];d=mn(mx(e,f),0)+sqrtf(mx(e,0)*mx(e,0)+mx(f,0)*mx(f,0))-.012f;if(g[11]>0)d=mx(d,g[11]-r);d*=.75f;}break;
 case 6:d=dot(sub(p,c),v3(g[3],g[4],g[5]))-g[6];break;
 }
 if(q->dt&&!full)d+=q->da*.9f;
 float d0_=d;
 if(q->dt&&full&&d<.35f){float u,v,s=q->ax[0]*3.1f+q->g[1]*5;float a=q->da;
  if(q->dt==1||q->dt==4){// пасма: кут довкола осі й відстань уздовж
   if(q->t==1){V ax=nrm(sub(v3(g[3],g[4],g[5]),c)),e=nrm(crs(ax,fabsf(ax.y)<.9f?v3(0,1,0):v3(1,0,0))),f=crs(ax,e);u=atan2f(dot(w,f),dot(w,e))*(g[6]+.02f)*3;v=dot(sub(p,c),ax);s=g[0]*7+g[2]*3;}
   else{V o=v3(q->ax[0],q->ax[1],q->ax[2]),ax=nrm(v3(q->ax[3],q->ax[4],q->ax[5])),e=nrm(crs(ax,fabsf(ax.y)<.9f?v3(0,1,0):v3(1,0,0))),f=crs(ax,e);V z=sub(p,o);u=atan2f(dot(z,f),dot(z,e));v=len(z);u+=.18f*sinf(v*3+s);}
   d-=a*strand(u,v,q->df,s);if(q->dt==4)d-=a*.8f*fabsf(sinf(v*q->df*2));}
  else if(q->dt==2){float z=ns(p.x*q->df,p.y*q->df*.45f+s,p.z*q->df);d-=a*(z+.5f*(1-2*fabsf(ns(p.x*q->df*.8f+p.y*.7f,p.y*q->df*.3f,p.z*q->df*.8f+3))));}
  else if(q->dt==3)d-=a*(ns(p.x*q->df,p.y*q->df*.6f,p.z*q->df)*.6f+ns(p.x*q->df*2.3f,p.y*q->df*1.2f,p.z*q->df*2.3f)*.6f);
  else if(q->dt==5){d-=a*sinf(p.y*q->df*6.28f+.6f*ns(p.x*3,p.y*3,p.z*3));}
 }if(q->t==4&&d>d0_+.4f*g[9])d=d0_+.4f*g[9];return d;}
static float map(V p,Pr**o,float*cc,int full){int ns_=full==2;if(ns_)full=0;float d=1e9f;Pr*b=0;V ph=tm(&HR,sub(p,HP)),pb=tm(&BR,p);float c[3]={0,0,0};
 for(int i=0;i<n;i++){Pr*q=P+i;if(ns_&&q->sp==2)continue;V x=q->sp==0?ph:q->sp==1?pb:p;float bd=len(sub(x,q->bc))-q->br;
  if(q->op==0){if(bd>d+q->k){continue;}if(!cc&&bd>.6f){d=mn(d,bd+.05f);continue;}float e=prim(q,x,full);float k=q->k;if(k<1e-4f){if(e<d){d=e;b=q;if(cc){c[0]=q->c[0];c[1]=q->c[1];c[2]=q->c[2];}}}
   else{float h=cl(.5f+.5f*(d-e)/k,0,1);d=h>=1?e:d*(1-h)+e*h-k*h*(1-h);if(cc)for(int j=0;j<3;j++)c[j]=c[j]*(1-h)+q->c[j]*h;if(h>.5f||!b)b=q;}}
  else{if(bd>-d+q->k||bd>.6f)continue;float e=-prim(q,x,full),k=q->k;float h=k>1e-4f?cl(.5f-.5f*(d-e)/k,0,1):(e>d);d=k>1e-4f?d*(1-h)+e*h+k*h*(1-h):mx(d,e);if(cc&&q->mat>=0&&q->c[0]>=0)for(int j=0;j<3;j++)c[j]=c[j]*(1-h)+q->c[j]*h;}}
 if(o)*o=b;if(cc)memcpy(cc,c,12);return d;}
static float shadow(V p,V l){float r=1,t=.03f;for(int i=0;i<34&&t<3.2f;i++){float h=map(add(p,mul(l,t)),0,0,2);if(h<.0015f)return 0;r=mn(r,9*h/t);t+=cl(h*.85f,.018f,.25f);}return ss(0,1,r);}
int main(int ac,char**av){
 float f[16];if(scanf("%d %f %f %f",&W,&zoom,&cx,&cy)!=4)return 1;
 #define RD(k) for(int i=0;i<k;i++)if(scanf("%f",f+i)!=1)return 2
 RD(3);HR=eul(f[0],f[1],f[2]);RD(3);HP=v3(f[0],f[1],f[2]);RD(3);BR=eul(f[0],f[1],f[2]);
 RD(6);L1=nrm(v3(f[0],f[1],f[2]));C1=v3(f[3],f[4],f[5]);RD(6);L2=nrm(v3(f[0],f[1],f[2]));C2=v3(f[3],f[4],f[5]);RD(3);C0=v3(f[0],f[1],f[2]);RD(6);LF=nrm(v3(f[0],f[1],f[2]));CF=v3(f[3],f[4],f[5]);
 for(int e=0;e<2;e++){RD(6);for(int i=0;i<3;i++){ew[e][i]=f[i];gz[e][i]=f[3+i];}}RD(6);for(int i=0;i<3;i++)ir[i]=f[i];irr=f[3];aged=f[4];flush=f[5];
 int m;if(scanf("%d",&m)!=1||m>MP)return 3;n=m;
 for(int i=0;i<n;i++){Pr*q=P+i;if(scanf("%d %d %d %f %d %f %f %f %d %f %f",&q->t,&q->op,&q->sp,&q->k,&q->mat,q->c,q->c+1,q->c+2,&q->dt,&q->da,&q->df)!=11)return 4;
  for(int j=0;j<20;j++)if(scanf("%f",q->g+j)!=1)return 5;for(int j=0;j<6;j++)if(scanf("%f",q->ax+j)!=1)return 6;
  float*g=q->g;q->R=eul(g[6],g[7],g[8]);if(q->t==3)q->R=eul(g[5],g[6],g[7]);if(q->t==5)q->R=eul(g[5],g[6],g[7]);q->bc=v3(g[0],g[1],g[2]);
  switch(q->t){case 0:q->br=mx(g[3],mx(g[4],g[5]));break;case 1:{V a=q->bc,b=v3(g[3],g[4],g[5]);q->bc=mul(add(a,b),.5f);q->br=len(sub(a,b))*.5f+mx(g[6],g[7]);}break;case 2:q->br=len(v3(g[3],g[4],g[5]));break;case 3:q->br=(g[3]+g[4])*mx(1,g[9])+(g[10]>0?g[4]*g[10]:0);break;case 4:q->br=mx(g[3],mx(g[4],g[5]))+g[9];break;case 5:q->br=g[3]*1.05f+fabsf(g[9])+fabsf(g[12])+g[4];break;case 6:q->br=1e6f;}
  q->br+=q->da*1.6f+.01f;}
 float*O=calloc((size_t)W*W*10,4);
 #pragma omp parallel for schedule(dynamic,4)
 for(int y=0;y<W;y++)for(int x=0;x<W;x++){float*o=O+(y*W+x)*10;float u=((x+.5f)/W-.5f)*2/zoom+cx,v=-((y+.5f)/W-.5f)*2/zoom+cy;
  V ro=v3(0+cx*.0f,cy*.0f,9.5f),rd=nrm(sub(v3(u,v,0),ro));float t=5.8f;Pr*q=0;float d=1;int hit=0;
  for(int i=0;i<150&&t<13.5f;i++){d=map(add(ro,mul(rd,t)),0,0,1);if(d<.0012f){hit=1;break;}t+=d*.72f;}
  if(!hit&&d>.006f){o[3]=99;continue;}
  V p=add(ro,mul(rd,t));float c[3];map(p,&q,c,1);if(!q)continue;const float e=.0035f;V nn=nrm(add(add(mul(v3(1,-1,-1),map(add(p,v3(e,-e,-e)),0,0,1)),mul(v3(-1,-1,1),map(add(p,v3(-e,-e,e)),0,0,1))),add(mul(v3(-1,1,-1),map(add(p,v3(-e,e,-e)),0,0,1)),mul(v3(1,1,1),map(add(p,v3(e,e,e)),0,0,1)))));
  float ao=0,s=1;for(int i=1;i<6;i++){float h=.05f*i*i*.55f;ao+=(h-map(add(p,mul(nn,h)),0,0,0))*s;s*=.72f;}ao=cl(1-1.55f*ao,0,1);
  float sh=shadow(add(p,mul(nn,.02f)),L1);V H=nrm(sub(L1,rd));float nl=dot(nn,L1),nh=mx(dot(nn,H),0),nv=mx(-dot(nn,rd),0),fr=powf(1-nv,3);
  V ph=tm(&HR,sub(p,HP));float sp=0,gl=0;V al=v3(c[0],c[1],c[2]);float wt=0,fine=0;V fl=v3(0,0,0);
  float dif;V D;int mt=q->mat;
  if(mt==EYE){int k=len(sub(ph,v3(ew[0][0],ew[0][1],ew[0][2])))<len(sub(ph,v3(ew[1][0],ew[1][1],ew[1][2])))?0:1;V a=nrm(sub(ph,v3(ew[k][0],ew[k][1],ew[k][2])));V g=nrm(v3(gz[k][0],gz[k][1],gz[k][2]));float an=acosf(cl(dot(a,g),-1,1));
   float r=an/irr;if(r<1){float z=.55f+.6f*r+.25f*ns(atan2f(dot(a,v3(0,1,0))-g.y,a.x-g.x)*5,r*3,2);al=v3(ir[0]*z,ir[1]*z,ir[2]*z);if(r>.82f)al=mul(al,1-.75f*ss(.82f,1,r));if(r<.46f)al=mul(al,.06f+.9f*ss(.38f,.46f,r));}
   else{al=mul(al,1-.35f*ss(1.1f,1.0f,r));}sp=.0f;fine=1;
   // полиск на оці
   V b=nrm(add(g,mul(tm(&HR,L1),.42f)));float hh=acosf(cl(dot(a,b),-1,1));gl=ss(.17f,.07f,hh)*.95f;}
  if(mt==SKIN){// румʼянець, запалі повіки, сиза щока
   float re=.0f;re+=.55f*expf(-(powf((ph.x)/.17f,2)+powf((ph.y+.40f)/.16f,2)+powf((ph.z-1.05f)/.25f,2)));for(int k=-1;k<2;k+=2){re+=.42f*expf(-(powf((ph.x-k*.47f)/.19f,2)+powf((ph.y+.36f)/.16f,2)));re+=.6f*expf(-(powf((ph.x-k*.80f)/.12f,2)+powf((ph.z+.05f)/.25f,2)));
     float dk=expf(-(powf((ph.x-k*.30f)/.17f,2)+powf((ph.y+.13f)/.065f,2)));if(ph.z>.4f){dk*=aged;al.x*=1-.17f*dk;al.y*=1-.25f*dk;al.z*=1-.14f*dk;}}
   re*=flush;if(ph.z>.2f){al.x*=1+.06f*re;al.y*=1-.22f*re;al.z*=1-.20f*re;}
   float bl=1+.13f*ns(ph.x*3.5f,ph.y*3.5f,ph.z*3.5f)+.07f*ns(ph.x*13,ph.y*13,ph.z*13);al=mul(al,bl);fine=.35f;
   float fe=0;for(int k=-1;k<2;k+=2)fe=mx(fe,expf(-(powf((ph.x-k*.31f)/.26f,2)+powf((ph.y-.02f)/.17f,2))));fe=mx(fe,expf(-(powf(ph.x/.33f,2)+powf((ph.y+.72f)/.15f,2))));fe=mx(fe,.75f*expf(-(powf(ph.x/.22f,2)+powf((ph.y+.42f)/.17f,2))));if(ph.z>.45f)fine=mx(fine,fe);
   float wr=.30f;dif=cl((nl+wr)/(1+wr),0,1)*(.12f+.88f*sh);float te=expf(-powf((dif-.20f)/.17f,2));D=v3(dif+.16f*te,dif+.02f*te,dif-.01f*te);sp=.11f*powf(nh,20)+.08f*powf(nh,6);}
  else{float wr=mt==HAIR||mt==FUR?.35f:mt==CLOTH?.18f:.1f;dif=cl((nl+wr)/(1+wr),0,1)*(.10f+.90f*sh);D=v3(dif,dif,dif);
   if(mt==METAL){V r=sub(rd,mul(nn,2*dot(nn,rd)));float sk=.5f+.5f*r.y;float bn=.5f+.5f*sinf(r.x*5+r.y*7);sp=1.1f*powf(nh,38)+.45f*powf(nh,9);float z=.30f+.55f*sk*sk+.25f*bn*sk;D=mul(D,.62f);D=add(D,mul(v3(1,1,1.02f),z*.26f*ao));al=mul(al,1+.16f*ns(p.x*6,p.y*6,p.z*6)+.10f*ns(p.x*21,p.y*21,p.z*21));}
   if(mt==LEATH||mt==WOOD){sp=.18f*powf(nh,14);al=mul(al,1+.14f*ns(p.x*5,p.y*5,p.z*5)+.08f*ns(p.x*17,p.y*17,p.z*17));}if(mt==BONE){sp=.16f*powf(nh,16);al=mul(al,1+.15f*ns(p.x*4,p.y*9,p.z*4));}
   if(mt==CLOTH)al=mul(al,1+.15f*ns(p.x*3,p.y*3,p.z*3)+.07f*ns(p.x*12,p.y*12,p.z*12));
   if(mt==EYE){D=mul(v3(1,1,1),.30f+.70f*dif);fine=1;}}
  if(q->dt==1||q->dt==4||mt==HAIR||mt==FUR){// напрямок пасма
   V x_=q->sp==0?ph:q->sp==1?tm(&BR,p):p,ax;if(q->t==1)ax=sub(v3(q->g[3],q->g[4],q->g[5]),v3(q->g[0],q->g[1],q->g[2]));else ax=sub(x_,v3(q->ax[0],q->ax[1],q->ax[2]));V nl_=q->sp==0?tm(&HR,nn):q->sp==1?tm(&BR,nn):nn;ax=sub(ax,mul(nl_,dot(ax,nl_)));ax=nrm(ax);fl=q->sp==0?fm(&HR,ax):q->sp==1?fm(&BR,ax):ax;wt=1;fine=.45f;
   if(mt==HAIR){float th=dot(fl,H);float a=sqrtf(mx(0,1-th*th));sp=(.03f+.55f*(al.x*.4f+al.y*.4f+al.z*.2f))*powf(a,34)*(nl>0?1:.3f)*(.4f+.6f*sh);float sd=strand(atan2f(p.x,p.z)*1.2f+p.y*.4f,p.y*.6f,24,3);al=mul(al,1+.24f*sd);}}
  if(mt==GLOW){for(int j=0;j<3;j++)o[j]=c[j];o[3]=t;o[4]=mt;o[7]=1;o[8]=0;continue;}
  float bk=cl(dot(nn,L2),0,1);bk=bk*bk*.6f+fr*cl(dot(nn,L2)+.35f,0,1)*1.1f;bk*=.25f+.75f*ao;float ff=cl(dot(nn,LF)*.6f+.4f,0,1)*ao;
  float am=ao*(.72f+.28f*nn.y);
  V col=v3(al.x*(C1.x*D.x+C0.x*am+C2.x*bk+CF.x*ff),al.y*(C1.y*D.y+C0.y*am+C2.y*bk+CF.y*ff),al.z*(C1.z*D.z+C0.z*am+C2.z*bk+CF.z*ff));
  sp*=(.1f+.9f*sh)*(nl>-.1f?1:0);V sc=mt==METAL?v3(al.x*1.4f+.25f,al.y*1.4f+.25f,al.z*1.4f+.25f):v3(1,1,1);col=add(col,v3(C1.x*sp*sc.x,C1.y*sp*sc.y,C1.z*sp*sc.z));if(gl>0)col=add(mul(col,1-gl),mul(v3(1,.97f,.9f),gl*(.5f+.5f*sh)));
  o[0]=col.x;o[1]=col.y;o[2]=col.z;o[3]=t;o[4]=mt;o[5]=fl.x;o[6]=-fl.y;o[7]=fine;o[8]=wt;o[9]=ao;}
 fwrite(O,4,(size_t)W*W*10,stdout);return 0;}
