// Він спав під землею, і всі забули: пагорб, що схожий на лежачого велета, роги наче сухі дерева, а поруч хутір
#include "cin.h"
#include "godhead.h"
static float ter(float x,float z){float b=fbm(v(x*.045f,4,z*.045f),4)*3.2f+fbm(v(x*.4f,1,z*.4f),3)*.18f;
 float g=0;{float X=(x-7)/13.f,Z=(z-42)/8.f;g+=5.6f*expf(-(X*X+Z*Z)*1.3f);}{float X=(x-23)/7.5f,Z=(z-42)/7;g+=5.4f*expf(-(X*X+Z*Z)*1.6f);}{float X=(x+6)/3.6f,Z=(z-41)/4.2f;g+=5.6f*expf(-powf(X*X+Z*Z,1.5f)*1.3f);}{float X=(x-37)/8,Z=(z-43)/4;g+=3.0f*expf(-(X*X+Z*Z)*1.4f);}
 float pth=x+1.5f-sinf(z*.16f)*2.6f+z*.05f;float pd=expf(-pth*pth*1.6f);return b+g+mx(0,(z-70)*.16f)-pd*.16f-mx(0,4-z)*.0f;}
static float house(V p,float w,float l,float h,int*o){float d=box(sub(p,v(0,h*.5f,0)),v(w,h*.5f,l));V q=v(fabsf(p.x),p.y-h,p.z);float r=(q.x*.72f+q.y*.69f)-(w+.28f)*.72f+.0f;r=mx(r,mx(fabsf(p.z)-l-.22f,-(q.x*.72f+q.y*.69f)+(w+.28f)*.72f-.26f));r-=ns(mul(p,5))*.05f;float ch=box(sub(p,v(w*.4f,h+w*.95f,l*.3f)),v(.20f,.55f,.20f));*o=r<d?2:1;d=mn(d,r);if(ch<d){*o=1;d=ch;}return d*.8f;}
static float win(V p,float w,float l,float h){return mn(box(sub(p,v(-w*.35f,h*.52f,-l)),v(.17f,.22f,.03f)),box(sub(p,v(-w,h*.52f,l*.25f)),v(.03f,.22f,.17f)));}
static const float HS[4][6]={{-6.2f,19.5f,.5f,1.5f,2.1f,1.6f},{-10.8f,24.5f,-.4f,1.3f,1.9f,1.5f},{-8.2f,31,1.1f,1.5f,2.4f,1.6f},{-2.6f,27.5f,.15f,1.2f,1.7f,1.4f}};static float HY[4];
static const float GRV[9][3]={{2.3f,8.2f,.12f},{3.7f,9.6f,-.15f},{5.3f,8.7f,.08f},{3.1f,11.7f,.2f},{5.1f,12.2f,-.1f},{7.0f,10.9f,.16f},{6.6f,13.9f,-.05f},{8.7f,13.1f,-.2f},{4.2f,14.9f,.1f}};
static V toG(V p){V q=mul(sub(p,v(-6.6f,1.5f,41)),1/4.6f);q=ry(q,-.3f);q=rz(q,-.10f);return q;}
static H map(V p){H h={1e9,0};if(G&1){U(&h,(p.y-ter(p.x,p.z))*.62f,1);
  {float b=len(sub(p,v(-6,13,41)))-17;if(b>2)U(&h,b,3);else U(&h,gantl(toG(p))*4.6f*.8f,3);}
  {float b=len(sub(p,v(8,8,41)))-11;if(b>2)U(&h,b,3);else{float e=1e9;for(int i=0;i<7;i++){float x=3.0f+i*1.75f;V a=v(x,ter(x,40.5f)-1.f,40.5f);e=mn(e,gshard(p,a,add(a,v((i-3)*.75f,5.2f+2.6f*h1(i+2)-fabsf(i-3)*.75f,h1(i)-.5f)),.62f,i));}U(&h,e,3);}}
  for(int i=0;i<4;i++){V q=sub(p,v(HS[i][0],HY[i],HS[i][1]));float b=len(sub(q,v(0,1.3f,0)))-3.6f;if(b>1){U(&h,b,4);continue;}q=ry(q,HS[i][2]);int o;float d=house(q,HS[i][3],HS[i][4],HS[i][5],&o);U(&h,d,3+o);U(&h,win(q,HS[i][3],HS[i][4],HS[i][5]),6);}
  // тин
  if(p.z>14&&p.z<24&&p.x>-12&&p.x<-2.2f){float x=p.x/.42f;int i=(int)floorf(x);float X=(x-i-.5f)*.42f,z=16.2f+sinf(i*.35f)*.7f+i*-.04f;float y=ter(p.x,z);float d=cap(v(X,p.y-y,p.z-z),v(0,-.1f,0),v((h2(i,3)-.5f)*.12f,.72f+h2(i,1)*.22f,0),.045f,.03f);d=mn(d,cap(v(0,p.y-y,p.z-z),v(0,.48f,0),v(0,.481f,0),.035f,.035f));U(&h,d*.6f,3);}else if(p.y<3&&p.z>10&&p.z<28)U(&h,mx(mx(mx(14-p.z,p.z-24),mx(-12-p.x,p.x+2.2f)),.25f),3);
  for(int i=0;i<9;i++){V c=v(GRV[i][0],0,GRV[i][1]);c.y=ter(c.x,c.z);V q=sub(p,c);float b=len(q)-1.4f;if(b>.6f){U(&h,b,7);continue;}q=rz(ry(q,GRV[i][2]*2),GRV[i][2]);float d;if(i%3==0){d=box(sub(q,v(0,.55f,0)),v(.055f,.65f,.05f));d=mn(d,box(sub(q,v(0,.82f,0)),v(.28f,.055f,.05f)));}else{d=box(sub(q,v(0,.3f,0)),v(.24f,.42f,.06f));d=smax(d,len(sub(q,v(0,.42f,0)))-.36f,.04f);}U(&h,(d-ns(mul(q,7))*.02f)*.8f,7);}}
 if(G&2){ // передній план: сухі трави й межовий камінь
  V c=v(-3.05f,1.05f,3.1f);float d=box(rz(sub(p,c),.13f),v(.34f,.95f,.2f));d=smax(d,len(sub(p,add(c,v(0,.1f,0))))-.86f,.1f)-rid(mul(p,2.6f),3)*.10f+.03f;U(&h,d*.7f,8);
  if(p.z<6){float x=p.x/.16f,z=p.z/.3f;for(int a=0;a<2;a++){int i=(int)floorf(x+a*.5f),j=(int)floorf(z);if(j<6||j>14)continue;float X=(x+a*.5f-i-.5f)*.16f,Z=(z-j-.5f)*.3f;float H0=.25f+h2(i,j+a*40)*.75f*(.4f+.6f*ss(.0f,1.2f,fabsf(p.x+.2f)));V q=v(X,p.y-.12f,Z);float b=(h2(i+5,j)-.5f)*.5f+.17f*sinf(A*TAU+p.x*1.3f+z*.4f)+.10f;float dd=mn(cap(q,v(0,-.3f,0),v(b*.25f,H0*.55f,0),.007f,.006f),cap(q,v(b*.25f,H0*.55f,0),v(b*.8f,H0,0),.006f,.002f));U(&h,dd*.45f,9);}}else U(&h,mx(p.z-5.5f,.2f),9);}
 return h;}
static M mat(V p,V n,int id){M m={v(.1f,.1f,.1f),0,10,{0,0,0},0,0};float k=fbm(mul(p,.9f),4);if(id==1){m.a=mixv(v(.045f,.050f,.034f),v(.13f,.125f,.075f),cl(k*1.5f+.5f,0,1));float pth=p.x+1.5f-sinf(p.z*.16f)*2.6f+p.z*.05f;m.a=mixv(m.a,v(.15f,.125f,.10f),expf(-pth*pth*1.8f)*.7f);m.a=mul(m.a,.7f+.5f*ns(mul(p,9)));}
 if(id==3)m.a=v(.055f,.045f,.038f);if(id==4)m.a=mul(v(.17f,.15f,.13f),.8f+.6f*ns(mul(p,4)));if(id==5)m.a=mul(v(.085f,.068f,.05f),.8f+.8f*ns(v(p.x*2,p.y*9,p.z*2)));if(id==6){m.a=v(.2f,.1f,.03f);m.e=v(4.6f,2.1f,.55f);m.ep=1;}if(id==7||id==8)m.a=mixv(v(.09f,.095f,.10f),v(.05f,.065f,.035f),ss(0,.3f,k+n.y*.2f));if(id==9){m.a=v(.10f,.085f,.05f);m.tr=.8f;}return m;}
static V SD;static V sky(V d){float h=mx(d.y,0),s=mx(dot(d,SD),0);V c=mixv(v(.19f,.20f,.235f),v(.020f,.029f,.060f),ss(0,.55f,h));float cd=fbm(v(d.x*2.6f,d.y*7,4.4f),5);c=mul(c,.75f+.95f*cd);c=add(c,mul(v(.50f,.47f,.42f),powf(s,18)*.22f));return add(c,mul(v(.24f,.10f,.05f),ss(.16f,0,h)*ss(-.2f,-.8f,d.x)*.0f));}
static float fog(V p){float y=p.y-ter(p.x,p.z)*.55f;return(.0016f+.016f*expf(-mx(y,0)*.62f)*ss(5,28,p.z))*(1+fbm(v(p.x*.09f,p.y*.3f,p.z*.09f),3)*1.8f);}
static void setup(void){ginit(5);for(int i=0;i<4;i++)HY[i]=ter(HS[i][0],HS[i][1])-.12f;C.ro=v(0,2.7f,0);C.ro.y=ter(0,1)+1.9f;C.ta=v(1.2f,5.0f,22);C.fov=.86f;C.tmax=170;C.fogmax=110;C.steps=170;SD=norm(v(.42f,.26f,1));C.np=2;C.nl=6;C.l[0]=(L){1,SD,.03f,mul(v(.62f,.72f,.95f),.8f),0,.55f};
 for(int i=0;i<4;i++){V o=ry(v(-HS[i][3]*.35f,HS[i][5]*.5f,-HS[i][4]-.5f),-HS[i][2]);C.l[1+i]=(L){0,add(o,v(HS[i][0],HY[i],HS[i][1])),.25f,mul(v(1,.46f,.13f),3.4f),1,.5f};}C.l[5]=(L){1,norm(v(-.6f,.5f,-.6f)),.5f,v(.05f,.06f,.085f),0,0};FOGA=v(.030f,.036f,.052f);}
