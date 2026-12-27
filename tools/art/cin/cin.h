// Маленький трасувальник для кат-сцен: форми описано функціями відстані, світло рахується по-справжньому
// (м'які тіні, відбите світло, туман із променями). Кожна сцена: map, mat, sky, fog, setup.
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
I_ V norm(V a){return mul(a,1/(len(a)+1e-9f));}
I_ float cl(float x,float a,float b){return x<a?a:x>b?b:x;}
I_ float mix(float a,float b,float k){return a+(b-a)*k;}
I_ V mixv(V a,V b,float k){return add(mul(a,1-k),mul(b,k));}
I_ float ss(float a,float b,float x){float k=cl((x-a)/(b-a),0,1);return k*k*(3-2*k);}
I_ float mn(float a,float b){return a<b?a:b;}
I_ float mx(float a,float b){return a>b?a:b;}
I_ float smin(float a,float b,float k){float h=mx(k-fabsf(a-b),0)/k;return mn(a,b)-h*h*k*.25f;}
I_ float smax(float a,float b,float k){return -smin(-a,-b,k);}
// повороти
I_ V ry(V p,float a){float c=cosf(a),s=sinf(a);return v(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}
I_ V rx(V p,float a){float c=cosf(a),s=sinf(a);return v(p.x,c*p.y-s*p.z,s*p.y+c*p.z);}
I_ V rz(V p,float a){float c=cosf(a),s=sinf(a);return v(c*p.x-s*p.y,s*p.x+c*p.y,p.z);}
// шум
#define NN 64
static float NT[NN][NN][NN];
I_ unsigned hu(unsigned x){x^=x>>16;x*=0x7feb352dU;x^=x>>15;x*=0x846ca68bU;x^=x>>16;return x;}
I_ float h1(int a){return hu((unsigned)a*747796405u+2891336453u)/4294967296.f;}
I_ float h2(int a,int b){return h1(a*7919+b*104729);}
static void ninit(void){for(int i=0;i<NN;i++)for(int j=0;j<NN;j++)for(int k=0;k<NN;k++)NT[i][j][k]=h1(i*4096+j*64+k+77)*2-1;}
I_ float ns(V p){float fx=floorf(p.x),fy=floorf(p.y),fz=floorf(p.z);int i=(int)fx&63,j=(int)fy&63,k=(int)fz&63,a=(i+1)&63,b=(j+1)&63,c=(k+1)&63;float x=p.x-fx,y=p.y-fy,z=p.z-fz;x=x*x*(3-2*x);y=y*y*(3-2*y);z=z*z*(3-2*z);
 float q=mix(mix(mix(NT[i][j][k],NT[a][j][k],x),mix(NT[i][b][k],NT[a][b][k],x),y),mix(mix(NT[i][j][c],NT[a][j][c],x),mix(NT[i][b][c],NT[a][b][c],x),y),z);return q;}
I_ float fbm(V p,int o){float a=.5f,s=0;for(;o--;){s+=a*ns(p);p=v(p.x*2.03f+17.1f,p.y*2.01f+5.3f,p.z*2.02f+9.7f);a*=.5f;}return s;}
I_ float rid(V p,int o){float a=.5f,s=0;for(;o--;){float n=1-fabsf(ns(p));s+=a*n*n;p=v(p.x*2.03f+17.1f,p.y*2.01f+5.3f,p.z*2.02f+9.7f);a*=.5f;}return s;}
// фігури
I_ float cap(V p,V a,V b,float r0,float r1){V ab=sub(b,a),ap=sub(p,a);float t=cl(dot(ap,ab)/dot(ab,ab),0,1);return len(sub(ap,mul(ab,t)))-mix(r0,r1,t);}
I_ float box(V p,V b){V q=v(fabsf(p.x)-b.x,fabsf(p.y)-b.y,fabsf(p.z)-b.z);return len(v(mx(q.x,0),mx(q.y,0),mx(q.z,0)))+mn(mx(q.x,mx(q.y,q.z)),0);}
I_ float ell(V p,V r){float k0=len(v(p.x/r.x,p.y/r.y,p.z/r.z)),k1=len(v(p.x/(r.x*r.x),p.y/(r.y*r.y),p.z/(r.z*r.z)));return k0<1e-4f?-mn(r.x,mn(r.y,r.z)):k0*(k0-1)/k1;}
I_ float cyl(V p,float r,float h){float a=sqrtf(p.x*p.x+p.z*p.z)-r,b=fabsf(p.y)-h;return mn(mx(a,b),0)+len(v(mx(a,0),mx(b,0),0));}
I_ float tor(V p,float R,float r){float q=sqrtf(p.x*p.x+p.z*p.z)-R;return sqrtf(q*q+p.y*p.y)-r;}
typedef struct{float d;int id;}H;
I_ void U(H*h,float d,int id){if(d<h->d){h->d=d;h->id=id;}}
typedef struct{V a;float sp,gl;V e;int ep;float tr;}M; // колір, блиск, гострота, власне світло, його прохід, просвічування
typedef struct{int dir;V p;float r;V c;int ps;float vol;}L; // напрям або місце, розмір, колір, прохід, сила в тумані
#define NP 4
static struct{V ro,ta;float fov,roll;float tmax,eps,k;int np,nl;L l[12];float giD,gi,ap,fd;int steps;float fogmax;float sx,sy;}C={.fov=.8f,.tmax=200,.eps=.0008f,.k=.85f,.np=1,.giD=12,.gi=1,.steps=150,.fogmax=200};
static int G=0xffff;       // які групи предметів малювати (шари)
static float T=0,A=0;      // T хід дії або стан сцени, A фаза руху 0..1 (змінна CIN_A)
static int X0,Y0,X1,Y1;     // малювати лише цей прямокутник (змінна CIN_CROP)
static H map(V p);static M mat(V p,V n,int id);static V sky(V d);static float fog(V p);static void setup(void);
static int FOGON=1;static float FFC=6;static V FOGA={0,0,0}; // небесне світло в тумані
typedef struct{unsigned s;}R;
I_ float rn(R*r){r->s=r->s*1664525u+1013904223u;unsigned x=r->s;x^=x>>16;x*=0x7feb352dU;x^=x>>15;return x/4294967296.f;}
I_ V sph(R*r){float z=rn(r)*2-1,a=rn(r)*TAU,q=sqrtf(1-z*z);return v(q*cosf(a),q*sinf(a),z);}
static float march(V o,V d,float t,float tm,int n,int*id){for(int i=0;i<n&&t<tm;i++){H h=map(add(o,mul(d,t)));if(h.d<C.eps*(t+.4f)){*id=h.id;return t;}t+=h.d*C.k;}*id=-1;return tm;}
static float shad(V o,V d,float tm){float t=.012f;for(int i=0;i<90&&t<tm;i++){float h=map(add(o,mul(d,t))).d;if(h<C.eps*.7f*(t+.2f))return 0;t+=mx(h*C.k*1.1f,.004f);}return 1;}
static V nrm(V p,float t){float e=C.eps*(t+.3f)*1.2f;V k1=v(1,-1,-1),k2=v(-1,-1,1),k3=v(-1,1,-1),k4=v(1,1,1);
 return norm(add(add(mul(k1,map(add(p,mul(k1,e))).d),mul(k2,map(add(p,mul(k2,e))).d)),add(mul(k3,map(add(p,mul(k3,e))).d),mul(k4,map(add(p,mul(k4,e))).d))));}
// світло від джерела l у точці; повертає напрям і силу
I_ V lit(L*l,V p,R*r,V*wi,float*dst){if(l->dir){*wi=norm(add(l->p,mul(sph(r),l->r)));*dst=C.tmax;return l->c;}V q=sub(add(l->p,mul(sph(r),l->r)),p);float d2=dot(q,q);*dst=sqrtf(d2);*wi=mul(q,1/(*dst+1e-6f));*dst=mx(*dst-l->r*1.02f,0.f);return mul(l->c,1/(d2+l->r*l->r*.5f));}
static void direct(V p,V n,V rd,M*m,R*r,V w,V*o){for(int i=0;i<C.nl;i++){V wi;float ds;V c=lit(&C.l[i],p,r,&wi,&ds);float nl=dot(n,wi);float tr=m->tr>0&&nl<0?-nl*m->tr:0;if(nl<=0&&tr<=0)continue;if((c.x+c.y+c.z)*mx(nl,tr)<2e-4f)continue;V q=add(p,mul(n,(nl>0?1:-1)*.012f));if(tr>0)q=add(q,mul(wi,.05f));if(!shad(q,wi,ds))continue;
  float s=0;if(nl>0&&m->sp>0){V hv=norm(sub(wi,rd));s=m->sp*powf(mx(dot(n,hv),0),m->gl)*(m->gl+8)*.04f;}V k=add(mul(m->a,(mx(nl,0)+tr)/PI*2.2f),v(s*mx(nl,0),s*mx(nl,0),s*mx(nl,0)));int z=C.l[i].ps;o[z]=add(o[z],had(w,had(c,k)));}}
static void trace(V ro,V rd,R*r,V*o,V*fo,float*al,float*dep){int id;float t=march(ro,rd,.02f,C.tmax,C.steps,&id);*al=id>=0;*dep=t;V p=add(ro,mul(rd,t));float Tr=1;
 if(FOGON){float tf=mn(t,C.fogmax);int k=6;float od=0,j=rn(r),st=tf/k;for(int i=0;i<k;i++)od+=fog(add(ro,mul(rd,(i+j)*st)))*st;Tr=expf(-od);
  float u=rn(r);float tt=tf*u*u,pdf=2*u*tf; // густіше біля камери
  V q=add(ro,mul(rd,tt));float f=fog(q);if(f>0){float T2=expf(-od*tt/(tf+1e-6f));float w=f*T2*pdf;fo[0]=add(fo[0],mul(FOGA,w));for(int i=0;i<C.nl;i++){if(C.l[i].vol<=0)continue;V wi;float ds;V c=lit(&C.l[i],q,r,&wi,&ds);if((c.x+c.y+c.z)*w<1e-4f)continue;if(!shad(q,wi,ds))continue;float mu=dot(wi,rd),g=.45f,ph=(1-g*g)/powf(1+g*g-2*g*mu,1.5f)*.25f;int z=C.l[i].ps;fo[z]=add(fo[z],mul(c,w*ph*C.l[i].vol));}}}
 if(id<0){o[0]=add(o[0],mul(sky(rd),Tr));return;}
 V n=nrm(p,t);if(dot(n,rd)>0)n=sub(n,mul(rd,1.02f*dot(n,rd))),n=norm(n);M m=mat(p,n,id);if(m.e.x+m.e.y+m.e.z>0)o[m.ep]=add(o[m.ep],mul(m.e,Tr));V w=v(Tr,Tr,Tr);direct(p,n,rd,&m,r,w,o);
 if(C.gi>0){V d=norm(add(n,mul(sph(r),.999f)));V q=add(p,mul(n,.015f));int i2;float t2=march(q,d,.01f,C.giD,60,&i2);V wa=mul(had(w,m.a),C.gi);if(i2<0)o[0]=add(o[0],had(wa,sky(d)));else{V p2=add(q,mul(d,t2)),n2=nrm(p2,t2+t*.3f);M m2=mat(p2,n2,i2);if(m2.e.x+m2.e.y+m2.e.z>0)o[m2.ep]=add(o[m2.ep],had(wa,m2.e));m2.sp=0;direct(p2,n2,d,&m2,r,wa,o);}
  if(m.sp>0&&m.gl>40){V d2=sub(rd,mul(n,2*dot(rd,n)));d2=norm(add(d2,mul(sph(r),2.f/sqrtf(m.gl))));if(dot(d2,n)>0){int i3;float fr=m.sp*(.04f+.96f*powf(1-mx(-dot(rd,n),0),5));float t3=march(q,d2,.01f,C.tmax*.5f,60,&i3);V wb=mul(w,fr*2);if(i3<0)o[0]=add(o[0],had(wb,sky(d2)));else{V p3=add(q,mul(d2,t3)),n3=nrm(p3,t3+t);M m3=mat(p3,n3,i3);if(m3.e.x+m3.e.y+m3.e.z>0)o[m3.ep]=add(o[m3.ep],had(wb,m3.e));m3.sp=0;direct(p3,n3,d2,&m3,r,wb,o);}}}}}
int main(int c,char**a){int W=atoi(a[1]),Hh=atoi(a[2]),S=atoi(a[3]);const char*out=a[4];if(c>5)G=strtol(a[5],0,0);if(c>6)T=atof(a[6]);if(c>7)FOGON=atoi(a[7]);X1=W;Y1=Hh;if(getenv("CIN_A"))A=atof(getenv("CIN_A"));if(getenv("CIN_CROP"))sscanf(getenv("CIN_CROP"),"%d %d %d %d",&X0,&Y0,&X1,&Y1);int CW=X1-X0,CH=Y1-Y0;ninit();setup();int np=C.np;int ST=np*6+2;float*B=calloc((size_t)CW*CH*ST,4);V f=norm(sub(C.ta,C.ro)),up=v(sinf(C.roll),cosf(C.roll),0),rt=norm(cross(up,f)),u=cross(f,rt);float fl=1/tanf(C.fov*.5f);
#pragma omp parallel for schedule(dynamic,2)
 for(int y=Y0;y<Y1;y++)for(int x=X0;x<X1;x++){R r={hu(y*W+x+1)};float*o=B+(size_t)((y-Y0)*CW+x-X0)*ST;float al=0,de=0;V s[NP*2];memset(s,0,sizeof s);for(int i=0;i<S;i++){V q[NP*2];memset(q,0,sizeof q);float X=((x+rn(&r))/W*2-1)*W/Hh+C.sx,Y=1-(y+rn(&r))/Hh*2+C.sy;V d=norm(add(mul(f,fl),add(mul(rt,X),mul(u,Y))));V ro=C.ro;if(C.ap>0){V fp=add(ro,mul(d,C.fd/dot(d,f)));float an=rn(&r)*TAU,ra=sqrtf(rn(&r))*C.ap;ro=add(ro,add(mul(rt,cosf(an)*ra),mul(u,sinf(an)*ra)));d=norm(sub(fp,ro));}float A,D;trace(ro,d,&r,q,q+NP,&A,&D);al+=A;de+=D;for(int z=0;z<NP*2;z++){float m=mx(q[z].x,mx(q[z].y,q[z].z)),k=m>FFC?FFC/m:1;if(!(m<1e9f))k=0,q[z]=v(0,0,0);s[z]=add(s[z],mul(q[z],k));}}
  for(int z=0;z<np;z++){V*k=s+z;for(int j=0;j<2;j++,k+=NP){float*w=o+(z+j*np)*3;w[0]=k->x/S;w[1]=k->y/S;w[2]=k->z/S;}}o[np*6]=al/S;o[np*6+1]=de/S;}
 // туман плавний, тож його шум прибираємо сильно, але не через край предмета
 float*Lg=malloc(4*CW*CH);for(int i=0;i<CW*CH;i++)Lg[i]=logf(mx(B[(size_t)i*ST+ST-1],.05f));
 for(int z=0;z<np;z++){float*a=malloc(12*CW*CH),*b=malloc(12*CW*CH);for(int i=0;i<CW*CH;i++)memcpy(a+i*3,B+(size_t)i*ST+(z+np)*3,12);for(int it=0;it<2;it++){int Rr=it?4:7;float sg=it?2:3.2f;
#pragma omp parallel for
  for(int y=0;y<CH;y++)for(int x=0;x<CW;x++){float w=0,o[3]={0,0,0},l=Lg[y*CW+x];for(int dy=-Rr;dy<=Rr;dy++)for(int dx=-Rr;dx<=Rr;dx++){int X=x+dx,Y=y+dy;if(X<0||Y<0||X>=CW||Y>=CH)continue;float e=(Lg[Y*CW+X]-l)/.16f,g=expf(-(dx*dx+dy*dy)/(2*sg*sg)-e*e);if(g<.004f)continue;w+=g;float*q=a+(Y*CW+X)*3;o[0]+=q[0]*g;o[1]+=q[1]*g;o[2]+=q[2]*g;}for(int j=0;j<3;j++)b[(y*CW+x)*3+j]=o[j]/w;}
  float*t=a;a=b;b=t;}for(int i=0;i<CW*CH;i++)for(int j=0;j<3;j++)B[(size_t)i*ST+z*3+j]+=a[i*3+j];free(a);free(b);}
 for(int i=0;i<CW*CH;i++)memmove(B+(size_t)i*(np*3+2)+0,B+(size_t)i*ST,np*12),B[(size_t)i*(np*3+2)+np*3]=B[(size_t)i*ST+ST-2],B[(size_t)i*(np*3+2)+np*3+1]=B[(size_t)i*ST+ST-1];
 FILE*F=fopen(out,"wb");int hd[4]={CW,CH,np,0};fwrite(hd,4,4,F);fwrite(B,4,(size_t)CW*CH*(np*3+2),F);fclose(F);return 0;}
// --- спільні постаті ---
// людина в рясі з каптуром: 1.8 заввишки, стоїть на y=0, дивиться в -z
I_ float robe(V p,float sd,float lean,V*q_){float y=p.y;p.z+=lean*y*y*.12f;p.x+=sinf(sd*5)*.03f*y;float a=atan2f(p.x,p.z),rr=sqrtf(p.x*p.x+p.z*p.z),k=cl(y/1.42f,0,1);
 float R0=mix(.40f,.205f,powf(k,.75f))+(1-k)*(1-k)*.05f;float fo=(sinf(a*9+sd*7+ns(v(p.x*2,y*1.5f,sd))*2)*.55f+sinf(a*17+sd*3+y)*.3f)*(.034f*(1-k)+.006f);
 V b=v(p.x/1.18f,p.y,p.z);float rb=sqrtf(b.x*b.x+b.z*b.z)-R0-fo;float d=smax(rb*.8f,y-1.40f,.12f);d=mx(d,-y);
 d=smin(d,ell(sub(p,v(0,1.36f,0)),v(.27f,.12f,.17f)),.10f);V hp=sub(p,v(0,1.62f,-.03f));float hd=ell(hp,v(.155f,.20f,.185f));hd=smin(hd,ell(sub(p,v(0,1.68f,.08f)),v(.09f,.13f,.15f)),.08f);hd=smax(hd,-ell(sub(hp,v(0,-.02f,-.17f)),v(.095f,.135f,.12f)),.03f);d=smin(d,hd,.05f);if(q_)*q_=hp;return d+ns(mul(p,14))*.004f;}
