// Уламки каменю: rock <зерно> <кут> <px радіус> <файл> -> сірий камінь RGBA (тон дає гра)
#define main cin_main
#include "../cin/cin.h"
#undef main
static H map(V p){H h={0,0};return h;}static M mat(V p,V n,int id){M m={{0}};return m;}static V sky(V d){return d;}static float fog(V p){return 0;}static void setup(void){}
static int SD;static V PN[11];static float PD[11];
static float dm(V p){float d=-9;for(int i=0;i<11;i++)d=mx(d,dot(p,PN[i])-PD[i]);return d+ns(mul(p,5))*.045f+ns(mul(p,12))*.018f;}
static V nm(V p){float e=.006f;return norm(v(dm(v(p.x+e,p.y,p.z))-dm(v(p.x-e,p.y,p.z)),dm(v(p.x,p.y+e,p.z))-dm(v(p.x,p.y-e,p.z)),dm(v(p.x,p.y,p.z+e))-dm(v(p.x,p.y,p.z-e))));}
int main(int c,char**av){SD=atoi(av[1]);float a=atof(av[2])*TAU,r=atof(av[3]);ninit();for(int i=0;i<11;i++){float z=1-2*(i+.5f)/11,w=i*2.4f+h1(SD*31+i),q=sqrtf(1-z*z);PN[i]=norm(v(q*cosf(w)+(h1(SD*7+i)-.5f)*.7f,z+(h1(SD*9+i)-.5f)*.7f,q*sinf(w)));PD[i]=.50f+.34f*h1(SD*13+i*3);}
 int W=(int)(r*2.3f)&~1;unsigned char*O=calloc(W*W,4);V ax=norm(v(.5f,.4f+.3f*h1(SD),.7f)),l1=norm(v(-.62f,.80f,-.42f)),l2=norm(v(.4f,-.85f,-.3f));
 for(int y=0;y<W;y++)for(int x=0;x<W;x++){float s=0,s2=0;int n=0;for(int j=0;j<16;j++){float X=(x+(j%4+.5f)/4-W/2.f)/r,Y=(W/2.f-y-(j/4+.5f)/4)/r;V o=v(X,Y,-2.5f),d=v(0,0,1);
  #define RO(q) add(add(mul(q,cosf(a)),mul(cross(ax,q),sinf(a))),mul(ax,dot(ax,q)*(1-cosf(a))))
  V ro=RO(o),rd=RO(d),L=RO(l1),M=RO(l2);float t=.8f;int h=0;for(int i=0;i<70&&t<4.4f;i++){float q=dm(add(ro,mul(rd,t)));if(q<.004f){h=1;break;}t+=q*.8f;}if(!h)continue;V p=add(ro,mul(rd,t)),N=nm(p);float g=fbm(mul(p,4),3);float b=(.40f+.35f*g+.12f*ns(mul(p,15)));s+=b*(1.55f*mx(dot(N,L),0)+.24f);s2+=b*mx(dot(N,M),0);n++;}
  if(n<8)continue;unsigned char*q=O+(y*W+x)*4;q[0]=q[1]=q[2]=(int)(255*powf(cl(s/n,0,1),1/1.7f));q[1]=(int)(255*cl(s2/n*1.6f,0,1));q[3]=255;}
 printf("%d",W);FILE*f=fopen(av[4],"wb");fwrite(O,4,W*W,f);fclose(f);return 0;}
