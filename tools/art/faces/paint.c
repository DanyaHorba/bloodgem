// Пензель: кладе портрет мазками від широких до тонких, як олією. Вхід (stdin): W, далі W*W по 8 float: r g b, напрямок x y, вага напрямку, дрібність, маска тла.
// Мазок має свій колір, ворсинки, нажим і кінець; усередині однієї плями він лягає вздовж форми, тож видно руку, а не рендер.
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
static int W;static float*T,*C,*G,*B[6];
static unsigned rs=1;static float rnd(){rs^=rs<<13;rs^=rs>>17;rs^=rs<<5;return(rs&0xffffff)/16777216.f;}
static inline float cl(float x,float a,float b){return x<a?a:x>b?b:x;}
static void blur(const float*s,float*d,int ch,float r){// тричі коробкою
 int w=W;float*t=malloc((size_t)w*w*ch*4);memcpy(d,s,(size_t)w*w*ch*4);int k=(int)(r*.95f+.5f);if(k<1){free(t);return;}
 for(int it=0;it<3;it++){
  #pragma omp parallel for
  for(int y=0;y<w;y++)for(int c=0;c<ch;c++){double a=0;for(int i=-k;i<=k;i++){int x=i<0?0:i>=w?w-1:i;a+=d[(y*w+x)*ch+c];}for(int x=0;x<w;x++){t[(y*w+x)*ch+c]=a/(2*k+1);int p=x+k+1>=w?w-1:x+k+1,q=x-k<0?0:x-k;a+=d[(y*w+p)*ch+c]-d[(y*w+q)*ch+c];}}
  #pragma omp parallel for
  for(int x=0;x<w;x++)for(int c=0;c<ch;c++){double a=0;for(int i=-k;i<=k;i++){int y=i<0?0:i>=w?w-1:i;a+=t[(y*w+x)*ch+c];}for(int y=0;y<w;y++){d[(y*w+x)*ch+c]=a/(2*k+1);int p=y+k+1>=w?w-1:y+k+1,q=y-k<0?0:y-k;a+=t[(p*w+x)*ch+c]-t[(q*w+x)*ch+c];}}
 }free(t);}
static void stroke(float*R,float*A,int x0,int y0,float r,float maxl,float op,float jit){
 float X[40],Y[40];int n=0;float x=x0,y=y0,dx=0,dy=0;const float*c0=R+(y0*W+x0)*3;float col[3]={c0[0],c0[1],c0[2]};
 // довжина мазка обмежена там, де колір уже інший
 for(int i=0;i<maxl&&n<39;i++){X[n]=x;Y[n]=y;n++;int ix=x,iy=y;if(ix<0||iy<0||ix>=W||iy>=W)break;const float*a=A+(iy*W+ix)*2;float ax=a[0],ay=a[1],l=sqrtf(ax*ax+ay*ay);if(l<1e-6f){float an=rnd()*6.28f;ax=cosf(an);ay=sinf(an);l=1;}ax/=l;ay/=l;if(ax*dx+ay*dy<0){ax=-ax;ay=-ay;}if(i==0&&rnd()<.5f){ax=-ax;ay=-ay;}
  dx=.45f*dx+.55f*ax;dy=.45f*dy+.55f*ay;l=sqrtf(dx*dx+dy*dy)+1e-6f;dx/=l;dy/=l;x+=dx*r*.8f;y+=dy*r*.8f;ix=x;iy=y;if(ix<0||iy<0||ix>=W||iy>=W)break;const float*q=R+(iy*W+ix)*3;float e=fabsf(q[0]-col[0])+fabsf(q[1]-col[1])+fabsf(q[2]-col[2]);if(i>1&&e>.13f)break;}
 if(n<2){X[1]=x0+dx*r;Y[1]=y0+dy*r;n=2;}
 float lu=(rnd()-.5f)*jit,hu=(rnd()-.5f)*jit*.55f;col[0]=cl(col[0]*(1+lu+hu),0,1.2f);col[1]=cl(col[1]*(1+lu),0,1.2f);col[2]=cl(col[2]*(1+lu-hu),0,1.2f);
 float x1=1e9,y1=1e9,x2=-1e9,y2=-1e9;for(int i=0;i<n;i++){x1=fminf(x1,X[i]);y1=fminf(y1,Y[i]);x2=fmaxf(x2,X[i]);y2=fmaxf(y2,Y[i]);}
 int a=cl(x1-r-1,0,W-1),b=cl(y1-r-1,0,W-1),c=cl(x2+r+1,0,W-1),d=cl(y2+r+1,0,W-1);float sd=rnd()*100;
 for(int j=b;j<=d;j++)for(int i=a;i<=c;i++){float bd=1e9,bt=0,bs=0;for(int k=0;k<n-1;k++){float ux=X[k+1]-X[k],uy=Y[k+1]-Y[k],px=i-X[k],py=j-Y[k],q=ux*ux+uy*uy+1e-6f,t=cl((px*ux+py*uy)/q,0,1),ex=px-ux*t,ey=py-uy*t,D=ex*ex+ey*ey;if(D<bd){bd=D;bt=(k+t)/(n-1);bs=(ux*ey-uy*ex)>0?1:-1;}}
  float D=sqrtf(bd),w=r*(.62f+.38f*sinf(3.1416f*cl(bt*.86f+.12f,0,1)));if(D>w)continue;float u=bs*D/r;
  float br=.5f+.5f*sinf(u*9+sd)*cosf(u*23+sd*3);float al=op*cl((w-D)*.9f/(1+r*.05f),0,1)*(1-.38f*br*cl(r/7,0,1)*(.4f+bt));if(bt>.75f)al*=1-.5f*br*(bt-.75f)*4;
  float th=1+.05f*(br-.5f)*cl(r/5,0,1);float*o=C+(j*W+i)*3;for(int k=0;k<3;k++)o[k]+=(col[k]*th-o[k])*al;}
}
int main(int ac,char**av){rs=ac>1?atoi(av[1])*7919u+13:77;float lv=ac>2?atof(av[2]):1;if(fread(&W,4,1,stdin)!=1)return 1;size_t N=(size_t)W*W;float*I=malloc(N*32);if(fread(I,32,N,stdin)!=N)return 2;
 T=malloc(N*12);C=malloc(N*12);float*F=malloc(N*4),*L=malloc(N*4),*A=malloc(N*8),*S=malloc(N*12),*S2=malloc(N*12),*R=malloc(N*12);
 for(size_t i=0;i<N;i++){for(int k=0;k<3;k++)T[i*3+k]=I[i*8+k];F[i]=I[i*8+6];}
 // напрямок форми: поперек світла, з тензора структури
 blur(T,R,3,W/150.f);for(size_t i=0;i<N;i++)L[i]=.35f*R[i*3]+.5f*R[i*3+1]+.15f*R[i*3+2];
 for(int y=0;y<W;y++)for(int x=0;x<W;x++){int a=x>0?x-1:0,b=x<W-1?x+1:x,c=y>0?y-1:0,d=y<W-1?y+1:y;float gx=L[y*W+b]-L[y*W+a],gy=L[d*W+x]-L[c*W+x];float*s=S+(y*W+x)*3;s[0]=gx*gx;s[1]=gx*gy;s[2]=gy*gy;}
 blur(S,S2,3,W/60.f);for(size_t i=0;i<N;i++){float a=S2[i*3],b=S2[i*3+1],c=S2[i*3+2],th=.5f*atan2f(2*b,a-c)+1.5708f;float x=cosf(th),y=sinf(th),w=I[i*8+5],u=I[i*8+3],v=I[i*8+4],l=sqrtf(u*u+v*v);if(w>.01f&&l>.05f){u/=l;v/=l;if(x*u+y*v<0){x=-x;y=-y;}x=x*(1-w)+u*w;y=y*(1-w)+v*w;}A[i*2]=x;A[i*2+1]=y;}
 blur(T,C,3,W/22.f);
 float rad[5]={W/20.f,W/40.f,W/78.f,W/150.f,W/290.f},opq[5]={.9f,.86f,.80f,.74f,.70f},thr[5]={.0f,.035f,.030f,.034f,.036f},jt[5]={.16f,.13f,.10f,.07f,.05f};
 for(int l=0;l<5;l++){float r=rad[l];blur(T,R,3,r*.42f);int g=r*.72f<1.5f?1:(int)(r*.72f);int m=((W+g-1)/g);m*=m;int*o=malloc(m*4);int k=0;for(int y=0;y<W;y+=g)for(int x=0;x<W;x+=g)o[k++]=y*W+x;for(int i=k-1;i>0;i--){int j=rnd()*(i+1);int t=o[i];o[i]=o[j];o[j]=t;}
  for(int i=0;i<k;i++){int x=o[i]%W+(int)(rnd()*g),y=o[i]/W+(int)(rnd()*g);if(x>=W||y>=W)continue;size_t p=(size_t)y*W+x;float*a=R+p*3,*b=C+p*3,fi=F[p],bg=I[p*8+7];
   float e=(fabsf(a[0]-b[0])+fabsf(a[1]-b[1])+fabsf(a[2]-b[2]))/3;float th=thr[l]*lv;if(l==3)th*=1.55f-1.1f*fi;if(l==4)th*=2.6f-2.2f*fi;if(l>2&&bg>.5f)continue;if(l>1&&bg>.5f)th*=2;if(l&&e<th)continue;
   stroke(R,A,x,y,r*(.8f+.4f*rnd()),l<2?9:l<4?11:9,opq[l],jt[l]*(1-.5f*fi));}
  free(o);}
 fwrite(C,12,N,stdout);return 0;}
