// Земля всіх актів: поле висот без шва на 16 на 16 клітинок, світло зліва згори, тіні й бруд у шпарах.   floor <вид>
// Види ті самі номери, що в surf() гри: 1 катакомби, 2 цитадель, 3-5 акт II, 6-8 і 16, 17 акт III, 9-11 і 18 акт IV, 30-34 акт V.
#include "d2.h"
#define P 16
#define Q 64
#define S (P*Q)
static float Hh[S][S];static V Al[S][S];static float Wt[S][S];
I_ int md(int a,int p){return((a%p)+p)%p;}
static float tn(float x,float y,int p,int s){int X=floorf(x),Y=floorf(y);float u=x-X,w=y-Y;u=u*u*u*(u*(u*6-15)+10);w=w*w*w*(w*(w*6-15)+10);
 #define Z(a,b) h2(md(X+a,p)+s*131,md(Y+b,p)+s*57)
 return mix(mix(Z(0,0),Z(1,0),u),mix(Z(0,1),Z(1,1),u),w);}
static float tf(float u,float w,int p,int o,int s){float a=.5f,q=0,t=0;for(;o--;){q+=a*tn(u*p/P,w*p/P,p,s+o);t+=a;p*=2;a*=.55f;}return q/t;}
// клітини Вороного: відстань до центру, до межі, номер
typedef struct{float d,e,id;}VO;
static VO vo(float u,float w,int p,int s){float x=u*p/P,y=w*p/P;int X=floorf(x),Y=floorf(y);float d1=9,d2=9,id=0;for(int b=-1;b<2;b++)for(int a=-1;a<2;a++){int A=md(X+a,p),B=md(Y+b,p);float cx=X+a+.12f+.76f*h2(A+s*31,B+7),cy=Y+b+.12f+.76f*h2(B+s*17,A+99),d=l2(cx-x,cy-y);if(d<d1){d2=d1;d1=d;id=h2(A+s*3,B*5+1);}else if(d<d2)d2=d;}VO r={d1,d2-d1,id};return r;}
typedef struct{V c;float h,w;}F;
I_ V RG(int r,int g,int b){return rgb(r,g,b);}
I_ V tint(V a,V b,float k){return mixv(a,b,cl(k,0,1));}
// плити: розмір sx на sy, bond зсув рядів; віддає відстань до краю (клітинки) й номер
typedef struct{float m,id,x,y;}SL;
static SL slab(float u,float w,float sx,float sy,float bond,int s,float wob){float uu=u+wob*(tf(u,w,16,2,s+60)-.5f),ww=w+wob*(tf(u,w,16,2,s+70)-.5f);int r=floorf(ww/sy);int nr=P/sy+.5f,nc=P/sx+.5f;float sh=bond*(h2(md(r,nr),s)*.6f+(r&1)*.4f)*sx,x=(uu+sh)/sx;int c=floorf(x);SL q;q.x=x-c;q.y=ww/sy-r;q.m=mn(mn(q.x,1-q.x)*sx,mn(q.y,1-q.y)*sy);q.id=h2(md(c,nc)+s*7,md(r,nr)*13+s);return q;}
static F stone(float u,float w,SL s,V a,V b,float gap,float rough,int sd){F o;float f=tf(u,w,64,3,sd),n=tf(u,w,24,3,sd+5),ch=tf(u,w,40,2,sd+9);float m=s.m-gap*(.5f+.9f*ch)-ss(.70f,.80f,tf(u,w,20,2,sd+31))*.10f*(s.m<.22f);
 float e=ss(0,.10f,m);o.h=e*.085f+ss(0,.03f,m)*.05f+(s.x-.5f)*(s.id-.5f)*.07f+(s.y-.5f)*(fmodf(s.id*97,1)-.5f)*.06f+(f-.5f)*.045f*rough+(n-.5f)*.03f*rough+(s.id-.5f)*.035f;
 V c=mixv(a,b,cl(s.id*.55f+(n-.5f)*1.5f+.18f,0,1));c=mul(c,.80f+.42f*f);float cr=fabsf(tf(u,w,30,2,sd+77)-.5f);if(s.id>.45f&&cr<.012f&&m>0){o.h-=.05f*(1-cr/.012f);c=mul(c,.45f);}
 c=mixv(mul(a,.20f),c,ss(-.01f,.035f,m));o.c=c;o.w=0;return o;}
static float peb(float u,float w,int p,int s,float th,float*id){VO k=vo(u,w,p,s);*id=k.id;if(k.id<th)return 0;float r=.16f+.30f*(k.id-th)/(1-th+.001f);float t=k.d/r;return t<1?sqrtf(1-t*t)*r*P/p:0;}
static F soil(float u,float w,V a,V b,float amp,int sd){F o;float n=tf(u,w,14,4,sd),f=tf(u,w,72,3,sd+11),g=tf(u,w,5,3,sd+21);o.h=(n-.5f)*.36f*amp+(f-.5f)*.075f*amp;o.c=mixv(a,b,cl((n-.3f)*1.2f+(g-.5f)*1.1f+(f-.5f)*.5f+.1f,0,1));o.c=mul(o.c,.80f+.40f*f);o.w=0;return o;}
static void pebs(F*o,float u,float w,int p,int s,float th,V a,V b){float id,h=peb(u,w,p,s,th,&id);if(h>0){float f=tf(u,w,90,2,s+3);o->h+=h*.75f;o->c=mul(mixv(a,b,fmodf(id*53,1)),.75f+.5f*f);o->w=0;}}
// тріщина або жила: 0 нема, 1 середина
static float vein(float u,float w,int p,int s,float t){float g=tf(u,w,6,2,s+8);if(g<.42f)return 0;float q=fabsf(tf(u+.35f*(tf(u,w,30,2,s+4)-.5f),w,p,3,s)-.5f);return 1-ss(t*.25f,t*cl((g-.42f)*8,.25f,1),q);}
static F gnd(int k,float u,float w){F o;SL s;float f=tf(u,w,64,3,500),g=tf(u,w,4,3,510),n=tf(u,w,16,3,520),d;
 switch(k){
 case 1:{SL A=slab(u,w,1.6f,1,1,3,.10f);if(A.id>.60f){A.y=fmodf(A.y*2,1);A.m=mn(mn(A.x,1-A.x)*1.6f,mn(A.y,1-A.y)*.5f);A.id=fmodf(A.id*31+(A.y>.5f)*.3f,1);}
  o=stone(u,w,A,RG(60,64,66),RG(118,118,112),.03f,1.1f,40);float ms=ss(.52f,.66f,tf(u,w,12,3,50)+(A.m<.12f)*.10f);o.c=tint(o.c,mul(RG(50,64,34),.6f+.8f*f),ms*.72f);o.h+=ms*.02f*f;float pd=ss(.53f,.58f,tf(u,w,7,3,55)+(f-.5f)*.04f);if(pd>0){o.c=tint(o.c,RG(16,50,58),pd*.90f);o.h=mix(o.h,mx(o.h,.055f),pd);o.w=pd*(o.h<.10f);}return o;}
 case 2:{s=slab(u,w,2,2,0,5,.02f);int dk=((int)floorf(u/2)+(int)floorf(w/2))&1;V a=dk?RG(38,22,24):RG(66,56,54),b=dk?RG(74,42,42):RG(116,102,96);o=stone(u,w,s,a,b,.012f,.35f,41);float ve=1-ss(0,.035f,fabsf(tf(u+.6f*(tf(u,w,20,3,8)-.5f),w,10,3,61)-.5f));o.c=tint(o.c,dk?RG(112,66,60):RG(158,146,134),ve*.40f);
  float co=fabsf(s.x-.5f)+fabsf(s.y-.5f);if(!dk&&s.id>.35f){float q=fabsf(co-.29f);if(q<.022f){o.c=mul(RG(150,112,58),.6f+.6f*f);o.h+=.02f;}else if(co<.29f){o.c=tint(o.c,mul(RG(84,24,26),.7f+.6f*f),.75f);}}
  d=ss(.52f,.72f,tf(u,w,9,3,66));o.c=mul(o.c,1-.45f*d);o.w=.22f*(1-d)*(s.m>.05f);return o;}
 case 3:{F i=soil(u,w,RG(44,62,80),RG(96,124,142),.12f,300);float v1=vein(u,w,12,301,.020f);i.c=tint(i.c,RG(196,214,224),v1*.75f);i.c=mul(i.c,1-.35f*ss(.5f,.7f,tf(u,w,10,3,305)));i.w=.6f;F q=soil(u,w,RG(138,150,166),RG(206,212,220),.9f,310);d=ss(.44f,.56f,tf(u,w,6,4,320)+(f-.5f)*.12f);o.h=mix(i.h,q.h*.7f+.10f,d);o.c=mixv(i.c,q.c,d);o.w=i.w*(1-d);return o;}
 case 4:{o=soil(u,w,RG(134,144,160),RG(212,216,222),1.f,400);d=ss(.60f,.68f,tf(u,w,7,4,410)+(f-.5f)*.1f);F q=soil(u,w,RG(66,64,66),RG(116,110,106),.9f,420);pebs(&q,u,w,40,421,.62f,RG(74,72,74),RG(128,124,122));o.h=mix(o.h,q.h-.07f,d);o.c=mixv(o.c,q.c,d);return o;}
 case 5:{s=slab(u,w,2,2,0,6,.02f);int dk=((int)floorf(u/2)+(int)floorf(w/2))&1;o=stone(u,w,s,dk?RG(34,48,74):RG(82,104,130),dk?RG(62,84,114):RG(136,158,180),.014f,.35f,43);float ve=1-ss(0,.03f,fabsf(tf(u+.6f*(tf(u,w,20,3,8)-.5f),w,10,3,63)-.5f));o.c=tint(o.c,RG(186,206,222),ve*.45f);float co=fabsf(s.x-.5f)+fabsf(s.y-.5f);if(!dk&&s.id>.35f&&fabsf(co-.29f)<.022f){o.c=mul(RG(176,190,204),.7f+.5f*f);o.h+=.02f;}
  d=ss(.56f,.68f,tf(u,w,8,4,560));F q=soil(u,w,RG(140,154,172),RG(206,214,224),.6f,561);o.h=mix(o.h,q.h*.6f+.17f,d);o.c=mixv(o.c,q.c,d);o.w=.45f*(1-d)*(s.m>.05f);return o;}
 case 6:{o=soil(u,w,RG(46,28,20),RG(104,66,42),1.1f,600);d=ss(.55f,.68f,tf(u,w,6,3,610));F q=soil(u,w,RG(48,40,26),RG(92,74,44),1,611);o.c=mixv(o.c,q.c,d);pebs(&o,u,w,46,612,.80f,RG(70,54,46),RG(116,92,74));return o;}
 case 7:{o=soil(u,w,RG(62,26,24),RG(122,58,46),1.f,700);VO k=vo(u,w,20,701);d=ss(.50f,.62f,tf(u,w,6,3,702)+(f-.5f)*.1f);float e=ss(.02f,.14f,k.e);V c=mul(mixv(RG(84,64,56),RG(142,112,92),k.id),(.35f+.65f*e)*(.75f+.5f*f));o.h=mix(o.h,e*.09f+k.id*.05f,d);o.c=mixv(o.c,c,d);return o;}
 case 8:{o=soil(u,w,RG(42,28,24),RG(98,66,48),.7f,800);float y=sinf((u*4+w*2+5*(tf(u,w,6,3,801)-.5f))*TAU/16*4);o.h+=y*.035f;o.c=mul(o.c,1+.16f*y);d=ss(.62f,.72f,tf(u,w,6,3,802));o.c=tint(o.c,mul(RG(118,50,28),.7f+.5f*f),d*.5f);pebs(&o,u,w,44,812,.86f,RG(66,52,46),RG(110,88,74));return o;}
 case 9:{o=soil(u,w,RG(66,28,24),RG(138,66,50),.75f,900);VO k=vo(u,w,18,901);float cr=1-ss(.0f,.07f,k.e);d=ss(.42f,.56f,tf(u,w,6,3,902));o.h-=cr*.07f*d;o.c=tint(o.c,RG(24,10,10),cr*.8f*d);o.h+=(k.id-.5f)*.04f*d;pebs(&o,u,w,40,912,.84f,RG(82,44,38),RG(134,82,66));return o;}
 case 10:{s=slab(u,w,1.6f,1,1,8,.08f);o=stone(u,w,s,RG(62,42,40),RG(122,88,72),.028f,1,44);d=ss(.50f,.62f,tf(u,w,6,4,1002)+(s.m<.1f)*.05f);F q=soil(u,w,RG(92,44,34),RG(150,84,60),.5f,1003);o.h=mix(o.h,q.h*.5f+.13f,d);o.c=mixv(o.c,q.c,d);return o;}
 case 11:{s=slab(u,w,2,2,0,9,.03f);o=stone(u,w,s,RG(34,28,36),RG(80,66,72),.02f,.7f,45);float a=fabsf(s.m-.30f);if(a<.035f&&s.id>.25f){o.c=mul(RG(136,96,50),.5f+.6f*f);o.h+=.02f;}o.c=mul(o.c,1-.4f*ss(.55f,.72f,tf(u,w,9,3,1102)));return o;}
 case 16:case 34:{F q=soil(u,w,k==34?RG(40,46,24):RG(34,48,22),k==34?RG(82,88,44):RG(70,92,42),.8f,1600+k);o=q;return o;}
 case 17:{o=soil(u,w,RG(16,20,20),RG(38,44,38),.12f,1700);o.w=.75f;VO k=vo(u,w,24,1701);if(k.id>.84f&&k.d<.36f){float t=k.d/.36f;o.c=mul(mixv(RG(62,72,30),RG(104,104,46),f),.7f+.5f*(1-t));o.h+=.04f*sqrtf(1-t*t);o.w=.1f;}d=ss(.62f,.70f,tf(u,w,7,4,1702));o.c=tint(o.c,mul(RG(64,54,34),.6f+.7f*f),d*.8f);o.w*=1-d*.8f;return o;}
 case 18:{o=soil(u,w,RG(78,56,50),RG(140,112,94),1,1800);float y=sinf((u*3+w*5+6*(tf(u,w,6,3,1801)-.5f))*TAU/16*4);o.h+=y*.022f;pebs(&o,u,w,44,1802,.84f,RG(96,74,66),RG(156,132,112));return o;}
 case 30:{o=soil(u,w,RG(48,22,22),RG(108,52,46),1.05f,3000);pebs(&o,u,w,36,3001,.66f,RG(66,42,42),RG(120,80,74));d=ss(.60f,.67f,tf(u,w,6,3,3002));o.c=tint(o.c,RG(76,12,16),d*.85f);o.h=mix(o.h,-.12f,d);o.w=d*.8f;return o;}
 case 31:{s=slab(u,w,1.6f,1.6f,0,11,.03f);o=stone(u,w,s,RG(52,28,30),RG(110,66,62),.022f,.8f,46);float a=fabsf(s.m-.22f);if(a<.03f&&s.id>.3f){o.c=mul(RG(150,108,54),.5f+.6f*f);o.h+=.018f;}if(s.id>.8f&&s.m>.26f)o.c=tint(o.c,RG(112,22,28),.55f);o.c=mul(o.c,1-.4f*ss(.55f,.72f,tf(u,w,9,3,3102)));return o;}
 case 32:{s=slab(u,w,1.6f,1,1,12,.12f);o=stone(u,w,s,RG(64,40,42),RG(128,88,84),.035f,1.2f,47);d=ss(.54f,.66f,tf(u,w,6,4,3202));F q=soil(u,w,RG(58,30,30),RG(104,62,56),.8f,3203);pebs(&q,u,w,40,3204,.7f,RG(70,48,48),RG(128,94,88));o.h=mix(o.h,q.h*.6f+.12f,d);o.c=mixv(o.c,q.c,d);return o;}
 case 33:{s=slab(u,w,2,2,0,13,.02f);o=stone(u,w,s,RG(148,130,122),RG(212,198,184),.012f,.35f,48);float ve=1-ss(0,.03f,fabsf(tf(u+.6f*(tf(u,w,20,3,8)-.5f),w,10,3,64)-.5f));o.c=tint(o.c,RG(150,112,100),ve*.45f);float a=fabsf(s.m-.30f);if(a<.028f){o.c=mul(RG(176,132,66),.65f+.5f*f);o.h+=.02f;}d=ss(.60f,.72f,tf(u,w,8,3,3302));o.c=tint(o.c,RG(112,40,40),d*.45f);o.w=.3f*(s.m>.05f);return o;}
 }
 return soil(u,w,RG(50,40,30),RG(110,90,70),1,1);}
int main(int c,char**a){ninit();int k=atoi(a[1]);
 #pragma omp parallel for schedule(dynamic,8)
 for(int j=0;j<S;j++)for(int i=0;i<S;i++){F o=gnd(k,(i+.5f)/Q,(j+.5f)/Q);Hh[j][i]=o.h;Al[j][i]=o.c;Wt[j][i]=o.w;}
 static V Lo[S][S];
 #pragma omp parallel for schedule(dynamic,8)
 for(int j=0;j<S;j++)for(int i=0;i<S;i++){
  #define HH(x,y) Hh[md(y,S)][md(x,S)]
  float h=HH(i,j),dx=(HH(i+1,j)-HH(i-1,j))*Q*.5f,dy=(HH(i,j+1)-HH(i,j-1))*Q*.5f;V n=norm(v(-dx*1.15f,-dy*1.15f,1));V L=norm(v(-.66f,-.10f,.74f));float l=mx(0,dot(n,L)),sh=1;
  for(int t=1;t<16;t++){float z=t*1.6f;float q=HH(i+(int)(-.98f*z),j+(int)(-.16f*z))-h-z/Q*1.05f;if(q>0)sh=mn(sh,1-ss(0,.03f,q)*.75f);}
  float ao=0;for(int t=0;t<8;t++){float g=t*TAU/8;ao+=mx(0,HH(i+(int)(cosf(g)*6),j+(int)(sinf(g)*6))-h);ao+=mx(0,HH(i+(int)(cosf(g)*14),j+(int)(sinf(g)*14))-h)*.5f;}ao=1/(1+ao*3.2f);
  V col=Al[j][i];float b=(.34f+1.02f*l*sh)*ao;V r=v(col.x*b*1.02f,col.y*b,col.z*b*.96f);float w=Wt[j][i];if(w>0){V hv=norm(add(L,v(.45f,.45f,.77f)));float sp=powf(mx(0,dot(n,hv)),40)*w*sh;float gl=ss(.55f,.8f,tf((i+.5f)/Q,(j+.5f)/Q,10,3,990));r=add(r,mul(v(.40f,.46f,.50f),sp*.30f+gl*w*.075f));}Lo[j][i]=r;}
 int hd[2]={512,256};fwrite(hd,4,2,stdout);for(int Y=0;Y<256;Y++)for(int X=0;X<512;X++){int tx=X/32,ty=Y/16;V s=v(0,0,0);for(int q=0;q<16;q++){float x=(X%32+(q%4+.5f)/4-16)/16,y=(Y%16+(q/4+.5f)/4)/8,u=(x+y)/2+tx,w=(y-x)/2+ty;s=add(s,mul(Lo[md((int)floorf(w*Q),S)][md((int)floorf(u*Q),S)],1/16.f));}{float m=.3f*s.x+.59f*s.y+.11f*s.z;s=mixv(s,v(m*1.04f,m,m*.94f),k==3||k==4||k==5?.18f:.30f);}unsigned char o[8]={tone(s.x*1.05f),tone(s.y*1.05f),tone(s.z*1.05f),255,0,0,0,0};fwrite(o,8,1,stdout);}}
