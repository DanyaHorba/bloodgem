// Камінь і різьблене срібло для вікон: карта висот, світло зліва згори, темрява в заглибинах.   ui stone|frame|boss|plate
#include "d2.h"
static int W,Hh;static float*HM;static unsigned char*O;
#define HX(x,y) HM[(((y)%Hh+Hh)%Hh)*W+((x)%W+W)%W]
#define HC(x,y) HM[(int)cl(y,0,Hh-1)*W+(int)cl(x,0,W-1)]
// безшовний шум
static float tn(float x,float y,int p,int s){int X=floorf(x),Y=floorf(y);float u=x-X,w=y-Y;u=u*u*(3-2*u);w=w*w*(3-2*w);
 #define Z(a,b) (h2((((X+a)%p+p)%p)+s*131,(((Y+b)%p+p)%p)+s*57)*2-1)
 return mix(mix(Z(0,0),Z(1,0),u),mix(Z(0,1),Z(1,1),u),w);}
static float tf(float u,float w,int p,int o,int s,int r){float a=.5f,q=0;for(;o--;){float n=tn(u*p,w*p,p,s+o);q+=a*(r?1-2*fabsf(n):n);p*=2;a*=.5f;}return q;}
static float bl(int x,int y,int r,int wrapq){float s=0;int n=0;for(int j=-r;j<=r;j+=mx(1,r/3))for(int i=-r;i<=r;i+=mx(1,r/3)){s+=wrapq?HX(x+i,y+j):HC(x+i,y+j);n++;}return s/n;}
static void shadeH(int wr,void(*col)(int,int,float,V*,float*,float*),float amb){for(int y=0;y<Hh;y++)for(int x=0;x<W;x++){
 #define G(a,b) (wr?HX(a,b):HC(a,b))
 float h=G(x,y),gx=(G(x+1,y)-G(x-1,y))*.5f,gy=(G(x,y+1)-G(x,y-1))*.5f;V n=norm(v(-gx,-gy,1)),L=norm(v(-.52f,-.62f,.58f));float ao=cl(1+(h-bl(x,y,3,wr))*.16f+(h-bl(x,y,9,wr))*.09f,.10f,1.5f);
 // тінь від вищого зліва згори
 float sh=1;for(int k=1;k<9;k++){float q=G(x-(int)(k*.84f),y-k)-h-k*.75f;if(q>0)sh=mn(sh,1-cl(q*.5f,0,.75f));}
 V c;float met,al=1;col(x,y,h,&c,&met,&al);float df=mx(dot(n,L),0);V r=v(2*n.z*n.x,2*n.z*n.y,2*n.z*n.z-1);float e=env(r),sp=powf(mx(dot(r,L),0),met>0?26:9);
 V o=mul(c,(df*1.35f*sh*(1-met*.55f)+amb)*ao);o=add(o,mul(c,met*(e*1.15f*sh+sp*1.6f*sh)*ao));if(met<=0)o=add(o,mul(c,sp*.25f*sh));unsigned char*q=O+(y*W+x)*4;q[0]=tone(o.x);q[1]=tone(o.y);q[2]=tone(o.z);q[3]=al*255;}}
/* тесаний сланець: пласти, сколи, дрібні тріщини */
static void cStone(int x,int y,float h,V*c,float*m,float*al){float u=x/(float)W,w=y/(float)Hh,f=tf(u,w,5,4,91,0);*c=mixv(rgb(62,60,58),rgb(104,101,96),cl(.5f+f*1.1f,0,1));*m=0;}
static void stone(void){W=Hh=256;HM=calloc(W*Hh,4);O=calloc(W*Hh,4);for(int y=0;y<Hh;y++)for(int x=0;x<W;x++){float u=x/256.f,w=y/256.f,a=tf(u,w,3,3,7,0)*.05f;float d=tf(u,w,5,3,77,0);float h=tf(u*1.f+a,w+a*1.6f,3,3,11,1)*9+tf(u+d*.03f,w+d*.03f,9,4,29,1)*5+tf(u,w,32,3,23,0)*2.6f;HM[y*W+x]=h;}shadeH(1,cStone,.34f);}
/* рама: два стебла переплітаються, у вічках завитки й листя; поверх темного тла */
#define TT 30
#define PP 180
static float strip(float u,float w){ // u уздовж 0..PP, w поперек 0..TT
 float h=-5.5f+.5f*tn(u*.5f,w*.5f,90,3);float r;
 for(int k=0;k<2;k++){float W0=k?TT-3.f:3.f;r=fabsf(w-W0);h=mx(h,r<2.4f?1.6f+sqrtf(mx(0,5.8f-r*r))*1.3f:-9);} // бортики
 {float X=u-6*roundf(u/6);(void)X;}
 float la=60,m=TT/2.f,A=6.6f;
 for(int k=0;k<2;k++){float s=k?-1:1,ph=u*TAU/la,c=m+s*A*sinf(ph),sl=A*TAU/la*cosf(ph),d=fabsf(w-c)/sqrtf(1+sl*sl);float ov=s*cosf(ph*1.f)*1.7f;if(d<2.5f)h=mx(h,1.2f+ov+sqrtf(6.25f-d*d)*1.55f-.9f*(d<.5f));}
 // вічка: центр кожні пів хвилі
 {float q=roundf((u-la/4)/(la/2)),cx=la/4+q*la/2,X=u-cx,Y=w-m;float s=((int)q&1)?-1:1;X*=s;float rr=l2(X,Y);
  // двобічний завиток S
  for(int k=0;k<2;k++){float a0=k?-1:1,x0=X-a0*4.6f,y0=Y*a0;float r2=l2(x0,y0),an=atan2f(y0,x0*a0);float pitch=2.7f,z=r2-(an/TAU+.5f)*pitch;float dd=fabsf(z-pitch*roundf(z/pitch));if(r2<3.7f&&dd<.95f)h=mx(h,.4f+sqrtf(.9f-dd*dd)*2.2f);if(r2<1.1f)h=mx(h,2.6f-r2);}
  float lf=l2(X*.42f,Y)-1.3f;(void)lf;(void)rr;}
 // листя в кутах біля бортиків, де стебла сходяться
 {float q=roundf(u/(la/2)),X=u-q*la/2;for(int k=0;k<2;k++){float Y=k?TT-w:w;for(int i=-1;i<2;i++){float a=i*.75f,x=X-sinf(a)*5.4f,y=Y-11.8f+cosf(a)*3.6f;float cx=cosf(a)*x+sinf(a)*y,cy=-sinf(a)*x+cosf(a)*y;float e=l2(cx/1.75f,cy/3.6f);if(e<1)h=mx(h,(.2f+3.f*sqrtf(1-e*e))-.9f*(fabsf(cx)<.45f));}}}
 return h;}
static float corner(float x,float y){float cx=x-TT/2.f,cy=y-TT/2.f,r=l2(cx,cy),a=atan2f(cy,cx),h=-5.f;float e=mx(fabsf(cx),fabsf(cy));if(e>10.2f)h=mx(h,1.8f+sqrtf(mx(0,7-powf(fabsf(e-12.4f),2)))*1.3f);if(fabsf(r-9.2f)<1.7f)h=mx(h,2+sqrtf(2.9f-powf(r-9.2f,2))*1.5f);
 for(int i=0;i<8;i++){float b=i*PI/4+PI/8,u=cosf(b)*cx+sinf(b)*cy,w=-sinf(b)*cx+cosf(b)*cy;float d=l2((u-4.7f)/3.1f,w/1.75f);if(d<1)h=mx(h,3.4f*sqrtf(1-d*d)+.6f-(fabsf(w)<.4f));}if(r<2.4f)h=mx(h,3+sqrtf(5.8f-r*r)*1.2f);
 for(int i=0;i<4;i++){float X=fabsf(cx)-10.4f,Y=fabsf(cy)-10.4f,d=l2(X,Y);if(d<1.9f)h=mx(h,3.6f+sqrtf(3.7f-d*d));}(void)a;return h;}
static void cSilv(int x,int y,float h,V*c,float*m,float*al){float f=.5f+.5f*ns(v(x*.35f,y*.35f,3));float k=ss(-3.5f,2.2f,h);V s=mixv(rgb(116,112,104),rgb(168,164,154),f),d=rgb(20,18,17);*c=mixv(d,s,k);*c=mixv(*c,rgb(84,70,50),(1-ss(1,4,h))*k*.6f);*m=.75f*k;}
static void frame(void){W=Hh=TT*2+PP;HM=calloc(W*Hh,4);O=calloc(W*Hh,4);for(int y=0;y<Hh;y++)for(int x=0;x<W;x++){int L=x<TT,R=x>=W-TT,U_=y<TT,D=y>=Hh-TT;float h=0;float X=x+.5f,Y=y+.5f;if((L||R)&&(U_||D))h=corner(L?X:W-X,U_?Y:Hh-Y);else if(U_)h=strip(X-TT,Y);else if(D)h=strip(X-TT,Hh-Y);else if(L)h=strip(Y-TT,X);else if(R)h=strip(Y-TT,W-X);HM[y*W+x]=h+.25f*ns(v(x*.8f,y*.8f,9));}shadeH(0,cSilv,.16f);}
/* золотава накладка посеред боку: коло, чотири петлі й промені, власний вузол */
static float BA=0;
static float bossH(float x,float y){float h=-20,r=l2(x,y),a=atan2f(y,x);
 #define TUB(d,R,z) do{float _d=(d);if(_d<R)h=mx(h,(z)+sqrtf(R*R-_d*_d)*1.35f);}while(0)
 float ax=fabsf(x),ay=fabsf(y);float out=l2(mx(ax-9,0),mx(ay-20,0))-7;if(out<0)h=mx(h,-2.4f+.3f*ns(v(x,y,1)));TUB(fabsf(out+1.6f),1.9f,.4f);
 float w=l2(x/8.6f,(ay-16.4f)/9.4f);TUB(fabsf(w-1)*8.4f,1.75f,.8f+.9f*sinf(a*2));TUB(fabsf(l2(ax-6.2f,ay-7)-6.2f),1.7f,1-.9f*sinf(a*2));TUB(fabsf(r-8.4f),1.8f,1.8f);
 for(int i=0;i<8;i++){float b=i*PI/4,u=cosf(b)*x+sinf(b)*y,q=-sinf(b)*x+cosf(b)*y,d=l2((u-4.4f)/2.7f,q/1.4f);if(d<1)h=mx(h,2.6f+2*sqrtf(1-d*d));}if(r<2.6f)h=mx(h,3.4f+sqrtf(6.8f-r*r));
 float t=l2(x,ay-17);if(t<2.2f)h=mx(h,2.6f+sqrtf(4.9f-t*t));t=l2(ax-11.4f,ay-22);if(t<1.7f)h=mx(h,2.6f+sqrtf(2.9f-t*t));return h;}
static void cGold(int x,int y,float h,V*c,float*m,float*al){float f=.5f+.5f*ns(v(x*.3f,y*.3f,5)),k=ss(-2,2.4f,h);*c=mixv(rgb(24,18,12),mixv(rgb(116,92,54),rgb(172,142,88),f),k);*m=.75f*k;*al=h>-15;}
static void boss(void){W=36;Hh=58;HM=calloc(W*Hh,4);O=calloc(W*Hh,4);for(int y=0;y<Hh;y++)for(int x=0;x<W;x++)HM[y*W+x]=bossH(x+.5f-W/2.f,y+.5f-Hh/2.f);shadeH(0,cGold,.16f);}

/* кругла оправа: крученик по краю, заклепки, усередині порожньо. W розмір, r0 внутрішній край 0..1 */
static float RI=.8f;static int RK=0;
static float ringH(float x,float y){float R=W/2.f,r=l2(x,y),a=atan2f(y,x),i=R*RI,w=R-i,h=-20;if(r>R-.3f||r<i)return h;float t=(r-i)/w;h=-2+.5f*ns(v(x*.4f,y*.4f,2));float b=w*.16f;TUB(fabsf(t-.10f)*w,b,1.2f);TUB(fabsf(t-.90f)*w,b,1.2f);
 int n=RK?20:28;float q=a/TAU*n,d=(t-.5f)*w;float s1=fabsf(d-sinf(q*PI)*w*.17f),s2=fabsf(d+sinf(q*PI)*w*.17f),k=w*.115f;if(w>7){TUB(s1,k,1.f+.9f*cosf(q*PI));TUB(s2,k,1.f-.9f*cosf(q*PI));}
 for(int j=0;j<4;j++){float c=j*PI/2+PI/4,u=cosf(c)*x+sinf(c)*y-(i+w*.5f),z=-sinf(c)*x+cosf(c)*y,e=l2(u,z);if(!RK&&e<w*.46f)h=mx(h,1.8f+sqrtf(w*w*.2116f-e*e)*.55f);}return h;}
static void cRing(int x,int y,float h,V*c,float*m,float*al){cSilv(x,y,h,c,m,al);*al=ss(W/2.f+.2f,W/2.f-.9f,l2(x+.5f-W/2.f,y+.5f-W/2.f))*(h>-15);}
static void ring(int w,float r0){W=Hh=w;RI=r0;HM=calloc(W*Hh,4);O=calloc(W*Hh,4);for(int y=0;y<Hh;y++)for(int x=0;x<W;x++)HM[y*W+x]=ringH(x+.5f-W/2.f,y+.5f-W/2.f);shadeH(0,cRing,.18f);}
/* скло кулі: відблиск угорі, темніє до країв, знизу світло повертається */
static void glass(void){W=Hh=132;O=calloc(W*Hh,4);for(int y=0;y<Hh;y++)for(int x=0;x<W;x++){float a=(x+.5f-66)/53.5f,b=(y+.5f-66)/53.5f,r=l2(a,b);if(r>1)continue;unsigned char*q=O+(y*W+x)*4;float dark=.86f*powf(r,4.2f)+.10f,sh=0;{float u=a+.36f,w=b+.44f,X=.77f*u-.64f*w,Y=.64f*u+.77f*w;sh=.92f*ss(1,.1f,l2(X/.30f,Y/.15f));sh+=.22f*ss(1,.2f,l2(X/.52f,Y/.34f));}{float t=ss(.72f,.86f,r)*ss(.98f,.90f,r)*ss(.35f,.95f,(a*.6f+b*.8f)/r);sh+=.26f*t;}sh=cl(sh,0,1);float al=dark+sh*(1-dark),k=sh/mx(al,.01f);q[0]=255*k*.98f;q[1]=250*k*.95f;q[2]=240*k*.92f;q[3]=al*255;}}
/* рідина: важкі клуби, кольору немає, лише світло (гра фарбує сама) */
static void liq(void){W=132;Hh=264;O=calloc(W*Hh,4);for(int y=0;y<Hh;y++)for(int x=0;x<W;x++){float u=x/132.f,w=y/264.f;float dx=tf(u,w,3,3,5,0),dy=tf(u,w,3,3,9,0);float n=tf(u+dx*.16f,w*2+dy*.16f,4,4,21,0),r=tf(u+dx*.2f,w*2+dy*.2f,4,3,33,1);float l=cl(.40f+n*.62f+r*.20f,0,1);unsigned char*q=O+(y*W+x)*4;q[0]=q[1]=q[2]=255*l;q[3]=255;}}
static void knobH(void){W=Hh=80;HM=calloc(W*Hh,4);O=calloc(W*Hh,4);for(int y=0;y<Hh;y++)for(int x=0;x<W;x++){float a=x+.5f-40,b=y+.5f-40,r=l2(a,b),h=-20;if(r<39.4f){h=sqrtf(mx(0,1600-r*r))*.42f+.7f*ns(v(a*.22f,b*.22f,1));if(fabsf(r-27)<3)h-=3.f*sqrtf(1-powf((r-27)/3,2));if(r<13)h=mx(h,16+sqrtf(169-r*r)*.7f);if(fabsf(r-14)<1.6f)h-=3;}HM[y*W+x]=h;}shadeH(0,cRing,.2f);
 for(int y=0;y<Hh;y++)for(int x=0;x<W;x++){float a=x+.5f-40,b=y+.5f-40,r=l2(a,b);unsigned char*q=O+(y*W+x)*4;if(r<13){float z=sqrtf(169-r*r)/13,l=mx((-a*.5f-b*.62f)/13*.8f+z*.5f,0);float g=.18f+l*.95f;float s=ss(.32f,.05f,l2((a+4.4f)/13,(b+5.4f)/13));q[0]=cl(168*g+230*s,0,255);q[1]=cl(16*g+210*s,0,255);q[2]=cl(14*g+190*s,0,255);}}}
int main(int c,char**a){ninit();C.r=v(1,0,0);C.d=v(0,1,0);C.f=v(0,0,-1);if(!strcmp(a[1],"stone"))stone();else if(!strcmp(a[1],"frame"))frame();else if(!strcmp(a[1],"orb"))ring(132,.81f);else if(!strcmp(a[1],"glass"))glass();else if(!strcmp(a[1],"liq"))liq();else if(!strcmp(a[1],"btn"))RK=1,ring(88,.80f);else if(!strcmp(a[1],"stick"))RK=1,ring(152,.88f);else if(!strcmp(a[1],"knob"))knobH();else boss();int hd[2]={W,Hh};fwrite(hd,4,2,stdout);for(int i=0;i<W*Hh;i++){fwrite(O+i*4,4,1,stdout);fwrite("\0\0\0",1,4,stdout);}}
