// Земля без шва на 16 на 16 клітинок: трава стеблинами, утоптаний ґрунт, камінці.   ground 0|1 (0 трава з проталинами, 1 стежка)
#include "d2.h"
#define P 16
#define CW 1100
#define CH_ 560
static float R_[CH_][CW],G_[CH_][CW],B_[CH_][CW];
static float tn(float x,float y,int p,int s){int X=floorf(x),Y=floorf(y);float u=x-X,w=y-Y;u=u*u*(3-2*u);w=w*w*(3-2*w);
 #define Z(a,b) h2((((X+a)%p+p)%p)+s*131,(((Y+b)%p+p)%p)+s*57)
 return mix(mix(Z(0,0),Z(1,0),u),mix(Z(0,1),Z(1,1),u),w);}
static float tf(float u,float w,int p,int o,int s){float a=.5f,q=0;for(;o--;){q+=a*tn(u*p/P,w*p/P,p,s+o);p*=2;a*=.5f;}return q;}
static int KD;
static float dirtM(float u,float w){float d=tf(u,w,6,4,3)+.10f*(tf(u,w,48,2,9)-.35f);return KD?1-.75f*ss(.60f,.70f,tf(u,w,9,4,13)):ss(.505f,.575f,d);}
static float hgt(float u,float w){return tf(u,w,12,4,21)*1.6f+tf(u,w,64,3,31)*.55f;}
static void px(int x,int y,V c,float a){if(x<0||y<0||x>=CW||y>=CH_)return;R_[y][x]=mix(R_[y][x],c.x,a);G_[y][x]=mix(G_[y][x],c.y,a);B_[y][x]=mix(B_[y][x],c.z,a);}
I_ void iso(float u,float w,float*x,float*y){*x=(u-w)*16+CW/2;*y=(u+w)*8+8;}
int main(int c,char**a){ninit();KD=atoi(a[1]);
 for(int y=0;y<CH_;y++)for(int x=0;x<CW;x++){V s=v(0,0,0);for(int q=0;q<4;q++){float X=(x+.25f+(q&1)*.5f-CW/2)/16,Y=(y+.25f+(q>>1)*.5f-8)/8,u=(X+Y)/2+64,w=(Y-X)/2+64,e=.05f;float h=hgt(u,w),l=1+(hgt(u+e,w)-h)*1.5f/e*.16f+(hgt(u,w+e)-h)*1.5f/e*.05f;l=cl(l,.62f,1.45f);
   float f=tf(u,w,20,4,41),m=dirtM(u,w),big=tf(u,w,4,2,71);V d=mixv(rgb(66,50,36),rgb(124,100,72),cl((f-.2f)*1.5f,0,1));d=mul(d,.72f+.5f*big);V g=mixv(rgb(38,38,22),rgb(66,62,34),cl((f-.2f)*1.5f,0,1));s=add(s,mul(mixv(g,d,m),l*.25f));}R_[y][x]=s.x;G_[y][x]=s.y;B_[y][x]=s.z;}
 // камінці з тінню
 for(int pass=0;pass<1;pass++)for(int i=0;i<(KD?620:700);i++){float u0=h2(i,201)*P,w0=h2(i,202)*P,m=dirtM(u0+64,w0+64);float cl_=tf(u0+64,w0+64,10,2,55);if(h2(i,203)>m*.9f+.03f||cl_<.36f&&h2(i,209)>.25f)continue;float r=.5f+powf(h2(i,204),3)*3.4f,t=h2(i,205);V k=mixv(rgb(84,78,68),rgb(134,126,110),t);for(int A=-1;A<4;A++)for(int B=-1;B<4;B++){float x,y;iso(u0+A*P,w0+B*P,&x,&y);for(int j=-5;j<6;j++)for(int q=-6;q<7;q++){int X=(int)x+q,Y=(int)y+j;float dx=(X+.5f-x)/r,dy=(Y+.5f-y)/(r*.62f),d=dx*dx+dy*dy,sx=(X-.4f-x)/r,sy=(Y-.6f-y)/(r*.62f);if(d<1){float n=sqrtf(1-d),l=.35f+.9f*mx(0,-dx*.5f-dy*.55f+n*.6f);px(X,Y,mul(k,l),.95f);}else if(sx*sx+sy*sy<1.25f&&dy>-.3f)px(X,Y,v(.01f,.008f,.006f),.42f);}}}
 // стеблини: дальні спершу
 typedef struct{float d,u,w;int i;}BL;int n=KD?26000:62000;BL*L=malloc(n*sizeof(BL));int k=0;for(int i=0;i<n;i++){float u=h2(i,11)*P,w=h2(i,12)*P,m=dirtM(u+64,w+64);float pt=tf(u+64,w+64,22,2,61);if(h2(i,13)<m*1.04f-.02f)continue;if(h2(i,14)<.85f*ss(.36f,.22f,pt))continue;BL b={u+w,u,w,i};L[k++]=b;}
 for(int band=0;band<P*2*4;band++)for(int A=-1;A<4;A++)for(int B=-1;B<4;B++){(void)A;}
 // впорядкувати за глибиною разом з усіма повторами
 {int tot=k*9;BL*Q=malloc(tot*sizeof(BL));int z=0;for(int A=0;A<3;A++)for(int B=0;B<3;B++)for(int i=0;i<k;i++){BL b=L[i];b.u+=A*P-2;b.w+=B*P-2;b.d=b.u+b.w;Q[z++]=b;}int cmp(const void*a,const void*b){float x=((BL*)a)->d-((BL*)b)->d;return x<0?-1:x>0;}qsort(Q,z,sizeof(BL),cmp);
  for(int q=0;q<z;q++){BL b=Q[q];int i=b.i;float x,y;iso(b.u,b.w,&x,&y);if(x<-20||x>CW+20||y<-20||y>CH_+20)continue;float u=b.u+64,w=b.w+64,dry=tf(u,w,5,3,81),pt=tf(u,w,22,2,61),m=dirtM(u,w);float hh=(2.2f+4.6f*h2(i,15)*(.35f+1.0f*pt))*(1-.55f*m),lean=(h2(i,16)-.5f)*3.4f+(tn(u*.5f,w*.5f,8,95)-.5f)*2;
   V c0=mixv(rgb(44,46,24),rgb(82,82,42),h2(i,17));V c1=mixv(rgb(72,64,38),rgb(116,102,62),h2(i,18));V cc=mixv(c0,c1,ss(.40f,.78f,dry+.34f*(h2(i,19)-.5f)));cc=mul(cc,.72f+.55f*tf(u,w,9,3,87));int st=(int)hh+1;px((int)x+1,(int)y,v(.004f,.004f,.002f),.30f);for(int s=0;s<=st;s++){float t=s/(float)st;px((int)(x+lean*t*t),(int)(y-hh*t),mul(cc,.42f+.85f*t+(t>.8f)*.22f*h2(i,20)),.80f);}}}
 int hd[2]={512,256};fwrite(hd,4,2,stdout);for(int Y=0;Y<256;Y++)for(int X=0;X<512;X++){int tx=X/32,ty=Y/16,x0=(tx-ty)*16+CW/2-16,y0=(tx+ty+16)*8+8,x=x0+X%32,y=y0+Y%16;unsigned char o[8]={tone(R_[y][x]*1.05f),tone(G_[y][x]*1.05f),tone(B_[y][x]*1.05f),255,0,0,0,0};fwrite(o,8,1,stdout);}}
