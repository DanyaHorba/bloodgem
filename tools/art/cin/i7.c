// Ритуал над тобою: лежиш на плиті й бачиш знизу тих, хто стоїть навколо; середній заніс ніж
#include "cin.h"
static const float CP[7][4]={{.10f,2.45f,0,1},{-1.28f,2.15f,.42f,2},{1.42f,2.25f,-.45f,2},{-2.05f,1.05f,1.05f,3},{2.15f,1.15f,-1.0f,3},{-.72f,3.5f,.15f,4},{.95f,3.65f,-.2f,4}};
// хід удару: замах, тоді ніж іде просто на того, хто дивиться
#define UP (ss(0,.18f,T)*(1-ss(.22f,1,T)))
#define DN ss(.25f,1,T)
#define KN v(.0f,2.62f+.16f*UP-1.30f*DN,-.42f+.14f*UP-.62f*DN)
static float body(V q,int i,int w){float hd=.55f;V z=q;if(z.y>1.40f){V k=sub(z,v(0,1.40f,0));k=rx(k,.42f);z=add(k,v(0,1.40f,0));}float d=robe(z,i*2.3f+1.7f,w==4?.1f:.7f,0);
 if(w==1){for(int s=-1;s<2;s+=2){V a=v(s*.23f,1.40f,-.04f),e=v(s*(.50f-.04f*DN),1.92f+.06f*UP-.52f*DN,-.20f-.28f*DN),g=add(KN,v(s*.045f,s*.03f,.04f));d=smin(d,smin(cap(q,a,e,.115f,.12f),cap(q,e,g,.115f,.10f),.06f),.06f);V m=mixv(e,g,.45f);d=smin(d,ell(sub(q,add(m,v(s*.02f,-.13f,.02f))),v(.15f,.17f,.07f)),.10f);}}
 else for(int s=-1;s<2;s+=2){V a=v(s*.21f,1.34f,-.02f),e=v(s*.33f,1.02f,-.20f),g=w==2?v(s*.10f,1.22f,-.44f):v(s*.05f,1.05f,-.38f);d=smin(d,smin(cap(q,a,e,.10f,.105f),cap(q,e,g,.105f,.115f),.06f),.05f);}
 return d;}
static H map(V p){H h={1e9,0};
 for(int i=0;i<7;i++){V q=sub(p,v(CP[i][0],-.95f,CP[i][1]));float b=len(sub(q,v(0,1.3f,0)))-1.95f;if(b>.5f){U(&h,b,1);continue;}q=ry(q,CP[i][2]);int w=(int)CP[i][3];float s=w==1?1.0f:1;q=mul(q,1/s);U(&h,(body(q,i,w)+ns(mul(q,5))*.010f+(rid(v(q.x*4.5f+q.y*1.5f,q.y*1.3f,q.z*4.5f),3)-.5f)*.045f)*.78f*s,1);
  U(&h,ell(sub(q,v(0,1.60f,-.115f)),v(.085f,.125f,.10f))*.9f,9);
  if(w==1){V H0=KN;float hn=smin(ell(sub(q,add(H0,v(-.03f,-.035f,0))),v(.05f,.045f,.065f)),ell(sub(q,add(H0,v(.03f,.035f,0))),v(.05f,.045f,.065f)),.02f);for(int f=0;f<4;f++)hn=smin(hn,cap(q,add(H0,v(-.045f,-.07f+f*.036f,-.05f)),add(H0,v(.045f,-.07f+f*.036f,-.055f)),.017f,.016f),.012f);U(&h,hn*.8f*s,3);
   V k=norm(v(.06f,-1,-.22f-.45f*DN)),kb=add(H0,mul(k,.12f));V z=sub(q,kb);float t=dot(z,k);V a=norm(cross(k,v(0,0,1)));float x=dot(z,a),y=dot(z,cross(k,a));float wd=.055f*(1-powf(cl(t/.62f,0,1),2.2f)),wv=sinf(t*16)*.014f*ss(0,.2f,t);U(&h,mx(mx(fabsf(x-wv)+fabsf(y)*2.4f-wd,-t),t-.63f)*.4f*s,4);U(&h,cap(q,add(kb,mul(a,-.12f)),add(kb,mul(a,.12f)),.020f,.020f)*s,5);U(&h,cap(q,sub(H0,mul(k,.17f)),kb,.023f,.021f)*s,5);U(&h,(len(sub(q,sub(H0,mul(k,.19f))))-.040f)*s,5);}
  if(w==2){V c=sub(q,v(0,1.24f,-.50f));U(&h,(cyl(c,.032f,.17f)-.008f)*.9f,7);U(&h,ell(sub(c,v(0,.235f,0)),v(.018f,.055f,.018f))*.8f,8);U(&h,(ell(sub(q,v(0,1.17f,-.47f)),v(.075f,.05f,.065f)))*.8f,3);}}
 // склепіння: шахта вгорі, ребра сходяться до неї
 {V c=sub(p,v(.2f,3.2f,4.2f));float r=sqrtf(c.x*c.x+c.z*c.z),a=atan2f(c.x,c.z)/TAU*14;float dm=6.8f-len(v(c.x*.92f,mx(c.y,0)*1.25f,c.z*.92f));float rb=fabsf(a-floorf(a)-.5f)*TAU/14*r;dm=mn(dm,smax(dm-.42f,rb-.20f,.08f));float br=c.y*1.7f+floorf(a*2)*.5f;dm+=rid(mul(p,1.0f),4)*.20f-.1f+ss(.44f,.5f,fabsf(br-floorf(br)-.5f))*.05f;dm=smax(dm,1.25f-r,.1f);dm=mn(dm,tor(v(c.x,c.y-5.1f,c.z),1.42f,.24f));U(&h,dm*.7f,6);}
 return h;}
static M mat(V p,V n,int id){M m={v(.1f,.1f,.1f),0,10,{0,0,0},0,0};float k=fbm(mul(p,3),4);if(id==1){m.a=mul(v(.062f,.0095f,.008f),.55f+k*1.2f+.5f*rid(v(p.x*3,p.y*.7f,p.z*3),3));m.sp=.05f;m.gl=9;}if(id==9)m.a=v(.002f,.002f,.002f);if(id==3)m.a=mul(v(.22f,.155f,.115f),.8f+k*.6f);if(id==4){m.a=v(.12f,.12f,.12f);m.sp=1.4f;m.gl=60;}if(id==5){m.a=v(.14f,.09f,.035f);m.sp=.9f;m.gl=40;}if(id==6)m.a=mixv(v(.048f,.046f,.046f),v(.095f,.090f,.085f),cl(k*1.2f+.45f,0,1));if(id==7){m.a=v(.36f,.28f,.17f);m.tr=.7f;}if(id==8){m.e=v(16,8,2.4f);m.ep=2;}return m;}
static V sky(V d){return mul(v(.62f,.76f,1.0f),1.0f);}static float fog(V p){return .019f*(1+fbm(v(p.x*.6f,p.y*.4f,p.z*.6f),3)*1.5f);}
static void setup(void){C.ro=v(-.12f,.02f,-.75f);C.ta=v(.06f,1.22f,2.0f);C.fov=1.02f;C.roll=-.05f;C.tmax=16;C.fogmax=11;C.giD=5;C.np=3;C.nl=4;C.steps=150;FFC=4;
 C.l[0]=(L){0,v(.7f,13.5f,5.2f),.5f,mul(v(.60f,.76f,1.0f),150),0,1.6f};C.l[1]=(L){0,v(.0f,-.5f,.55f),.30f,mul(v(.82f,.70f,.16f),3.4f),1,.35f};
 for(int i=0;i<2;i++){V c=ry(v(0,1.24f+.24f,-.52f),-CP[1+i][2]);C.l[2+i]=(L){0,v(CP[1+i][0]+c.x,c.y-.95f,CP[1+i][1]+c.z),.05f,mul(v(1,.48f,.15f),.85f),2,.5f};}}
