// Дух читає сувій над поваленим богом
#include "cin.h"
#include "godhead.h"
static const V GP={-3.0f,2.35f,9.0f};static const float GS=2.75f;
static V toG(V p){V q=mul(sub(p,GP),1/GS);q=ry(q,.62f);q=rz(q,.16f);q=rx(q,-.12f);return q;}
static float cave(V p){float d=1e9;float f=p.y+.25f-fbm(v(p.x*.5f,2,p.z*.5f),4)*.5f+ss(4.5f,1,p.z)*.0f;float w=14.5f-len(v(p.x*.85f,p.y*1.25f-2,p.z-8));w+=rid(mul(p,.28f),4)*2.6f-1.6f;d=smin(f,w,1.2f);return d*.7f;}
static V SP={2.55f,.1f,5.7f};
static float scr(V p){V q=sub(p,add(SP,v(-.80f,1.42f,.30f)));q=ry(q,-.92f);float y=q.y;q.z+=.06f*sinf(y*3.4f+A*TAU)*(.4f+.6f*(.8f-y))+.10f*y*y*.3f;float s=box(q,v(.30f,.78f,.006f));s=mn(s,cap(q,v(-.36f,.80f,0),v(.36f,.80f,0),.035f,.035f));V r=sub(q,v(0,-.80f,-.03f));s=mn(s,cap(r,v(-.30f,0,0),v(.30f,0,0),.06f,.06f));return s*.75f;}
static float spir(V p){V q=ry(sub(p,SP),-1.92f);q.z+=.030f*sinf(A*TAU)*q.y*q.y*.4f;q.x+=.05f*sinf(q.y*4+A*TAU)*ss(1.f,.1f,q.y);float B=len(sub(q,v(0,.9f,0)))-1.5f;if(B>.6f)return B;float d=robe(q,3.3f,.5f,0);
 for(int s=-1;s<2;s+=2){V a=v(s*.22f,1.36f,-.02f),e=v(s*.40f,1.52f,-.40f),w=v(s*.34f,2.02f,-.72f);float t=cap(q,a,e,.10f,.115f);float L=len(sub(w,e));V x=norm(sub(w,e));float al=dot(sub(q,e),x);float sl=cap(q,e,w,.085f,.10f);V dr=q;dr.y+=cl(al/L,0,1)*.0f;float hang=box(sub(dr,v(mix(e.x,w.x,.6f),mix(e.y,w.y,.6f)-.11f,mix(e.z,w.z,.6f))),v(.015f,.11f,.15f))-.02f;t=smin(t,smin(sl,hang,.09f),.06f);t=mn(t,cap(q,w,add(w,mul(x,.13f)),.045f,.03f));d=smin(d,t,.05f);}
 return d*.85f;}
static H map(V p){H h={1e9,0};V q=toG(p);H g={1e9,0};ghead(q,T,&g,1);U(&h,g.d*GS,g.id);U(&h,cave(p),1);
 {float b=len(sub(p,v(-7,0,12)))-8.5f;float d=b>1.5f?b:ell(sub(p,v(-8.2f,-.4f,12.5f)),v(5.6f,4.6f,5))-rid(mul(p,.6f),4)*.6f+.2f;U(&h,d*.7f,2);} // плече
 U(&h,spir(p),3);U(&h,scr(p),4);
 // уламки списів у землі
 for(int i=0;i<7;i++){V a=v(-1.2f+i*1.15f+h1(i)*.6f,-.2f,4.6f+h1(i+5)*5+ (i&1)*1.2f),t=norm(v((h1(i+7)-.5f)*1.1f,1,(h1(i+8)-.5f)*.9f));if(i==3||i==2||i==4||i==5)a.z+=2.5f;U(&h,cap(p,a,add(a,mul(t,1.3f+h1(i+3)*1.9f)),.032f,.028f),5);}
 return h;}
static M mat(V p,V n,int id){M m={v(.1f,.1f,.1f),0,10,{0,0,0},0,0};if(id>=HSKIN)return gmat(toG(p),n,id,v(2.6f,2.3f,.35f),2);float k=fbm(mul(p,2.3f),4);if(id==1){m.a=mixv(v(.045f,.042f,.045f),v(.15f,.13f,.115f),cl(k*1.4f+.45f,0,1));m.sp=.18f;m.gl=20;}if(id==2)m.a=mixv(v(.05f,.045f,.03f),v(.13f,.12f,.07f),cl(k+.5f,0,1));
 if(id==3){m.a=v(.032f,.028f,.045f);m.sp=.05f;m.gl=8;}if(id==4){V q=sub(p,add(SP,v(-.80f,1.42f,.30f)));q=ry(q,-.92f);float a=fabsf(q.x),ln=0;float yy=q.y*11;float row=yy-floorf(yy);if(a<.235f&&fabsf(q.y)<.72f&&row<.55f)ln=ss(-.05f,.12f,ns(v(q.x*34,floorf(yy)*3.1f,1)));m.a=v(.5f,.38f,.2f);m.tr=.5f;m.e=mul(v(1.35f,.72f,.25f),.22f+ln*1.5f);m.ep=1;}
 if(id==5)m.a=v(.10f,.07f,.045f);return m;}
static V sky(V d){return v(.0f,.0f,.0f);}
static float fog(V p){return .020f*(1+fbm(v(p.x*.35f,p.y*.5f,p.z*.35f),3)*1.4f);}
static void setup(void){ginit(4);C.ro=v(1.9f,1.15f,.2f);C.ta=v(-.35f,2.35f,7);C.fov=.95f;C.tmax=40;C.fogmax=22;C.steps=140;C.np=3;C.nl=3;C.giD=9;
 C.l[0]=(L){0,v(2.5f,10.5f,15),1.f,mul(v(.42f,.58f,.86f),105),0,1.1f};C.l[1]=(L){0,add(SP,v(-1.0f,1.42f,.2f)),.32f,mul(v(1,.56f,.21f),7.5f),1,.55f};C.l[2]=(L){0,v(-1.6f,2.3f,4.9f),.5f,mul(v(.75f,.85f,.16f),1.9f),2,.6f};FOGA=v(.006f,.008f,.012f);}
