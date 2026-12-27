// Палац, що виріс за одну ніч. T=0 хуртовина й двоє вартових, T=1 сніг спинився
#include "cin.h"
#include "fig.h"
#define ST (T>.5f)
static float ter(float x,float z){return fbm(v(x*.05f,3,z*.05f),4)*1.6f*ss(3,14,z)+fbm(v(x*.6f,1,z*.6f),3)*.14f;}
static float shard(V p,V a,V e,float r,float sd){V ab=sub(e,a);float L=len(ab);V d=mul(ab,1/L);V q=sub(p,a);float t=dot(q,d);V o=sub(q,mul(d,t));V u=norm(cross(d,v(.3f,.1f,1))),w=cross(d,u);float x=dot(o,u),y=dot(o,w);float an=atan2f(y,x)+sd;float s=TAU/6;an=an-floorf(an/s+.5f)*s;float k=cl(t/L,0,1);float R=r*(1-.45f*k)*(k>.72f?(1-(k-.72f)/.28f):1);float rr=sqrtf(x*x+y*y)*cosf(an);return mx(rr-R,mx(-t-r,t-L))*.75f;}
static V PC={1.6f,0,34};
static float pal(V p){V q=sub(p,PC);float b=len(sub(q,v(0,9,0)))-22;if(b>2)return b;float d=1e9;for(int i=0;i<19;i++){float a=h1(i*3)*TAU,R=i<3?1.2f*i:3.f+h1(i+7)*8.5f;float Hh=i==0?23:(17.f-R*1.05f)*(.6f+h1(i+11)*.65f);if(Hh<3)Hh=3;V s=v(cosf(a)*R*1.15f,-1,sinf(a)*R*.55f-1);V e=add(s,v((h1(i+2)-.5f)*1.9f+s.x*.10f,Hh+1,(h1(i+5)-.5f)*1.2f));float r=i==0?2.2f:.65f+h1(i+4)*1.0f;V m=mul(add(s,e),.5f);float bb=len(sub(q,m))-Hh*.5f-2.6f;if(bb>d)continue;d=mn(d,shard(q,s,e,r,h1(i)*2));}
 for(int i=0;i<16;i++){float x=-11+i*1.45f;V s=v(x,-1,-4.2f-fabsf(sinf(i*2.3f))*.8f),e=add(s,v((h1(i+31)-.5f)*2.2f,2.2f+h1(i+33)*3.4f,-.4f-h1(i+35)));if(fabsf(x)<1.7f)continue;d=mn(d,shard(q,s,e,.55f+h1(i+37)*.35f,h1(i)));}
 // брама
 float g=mx(fabsf(q.x)+mx(q.y-1.8f,0)*.55f-1.15f,-(q.z+1.2f)*0-9);d=mx(d,-mx(g,q.z+.2f));return d;}
static float grd(V p,float sd,int*o){float b=len(sub(p,v(0,1.7f,0)))-2.5f;*o=5;if(b>.6f)return b;H h={1e9,0};V q=mul(p,1/1.75f);knig(q,sd,&h);float d=h.d*1.75f;for(int k=0;k<8;k++){float s=k&1?1:-1;V a=v(s*(.45f+(k>>1)*.12f),2.62f-(k>>1)*.10f,.05f),e=add(a,v(s*(.20f+(k>>1)*.14f),.62f-(k>>1)*.07f+h2((int)sd,k)*.2f,.15f));float c=shard(p,a,e,.10f,k);if(c<d){d=c;*o=6;}}if(h.id==F_CLOTH&&d>=h.d*1.75f)*o=F_CLOTH;return d;}
static H map(V p){H h={1e9,0};U(&h,(p.y-ter(p.x,p.z))*.7f,1);U(&h,pal(p),2);int o;
 if(!ST){for(int i=0;i<2;i++){V c=v(i?4.3f:-2.35f,0,i?11.5f:10.4f);c.y=ter(c.x,c.z)-.1f;V q=ry(sub(p,c),i?-.45f:.35f);q.x+=.012f*sinf(A*TAU+i*2)*q.y;float d=grd(q,i*3.3f+1,&o);U(&h,d,o);}}
 // крижані гребені на рівнині
 for(int i=0;i<13;i++){float x=-13+i*2.2f+h1(i)*1.2f,z=11+h1(i+3)*15;if(fabsf(x-.9f)<1.8f)x+=3.2f;V s=v(x,ter(x,z)-.4f,z),e=add(s,v((h1(i+5)-.5f)*1.5f,1.1f+h1(i+7)*1.7f,-.3f));U(&h,shard(p,s,e,.22f+h1(i+9)*.22f,h1(i)),2);}
 return h;}
static M mat(V p,V n,int id){M m={v(.1f,.1f,.1f),0,10,{0,0,0},0,0};if(id==F_CLOTH){m.a=v(.05f,.075f,.12f);return m;}float k=fbm(mul(p,1.3f),4);if(id==1){m.a=mixv(v(.32f,.38f,.46f),v(.52f,.56f,.62f),ss(-.3f,.3f,k));m.sp=.25f*ss(.1f,-.2f,k);m.gl=40;}if(id==2){float c=rid(mul(p,.55f),4);m.a=mixv(v(.060f,.105f,.165f),v(.32f,.42f,.53f),ss(.5f,.88f,c)*.7f+.2f*ss(.3f,.8f,n.y));m.sp=1.3f;m.gl=70;m.tr=.55f;V q=sub(p,PC);if(p.z>25){float in=ss(.62f,.85f,ns(v(p.x*1.3f,p.y*.9f,3))+.45f)*ss(17,3,q.y)*ss(11,2,fabsf(q.x));m.e=mul(v(.18f,.42f,.80f),in*.55f);m.ep=1;}}if(id==5){m.a=mixv(v(.10f,.13f,.17f),v(.40f,.46f,.54f),ss(.2f,.7f,n.y+k));m.sp=1.2f;m.gl=40;}if(id==6){m.a=v(.16f,.25f,.33f);m.sp=1.4f;m.gl=80;m.tr=.6f;}return m;}
static V SD;static V sky(V d){float h=mx(d.y,0),s=mx(dot(d,SD),0);V c=ST?mixv(v(.24f,.27f,.36f),v(.018f,.026f,.055f),ss(0,.55f,h)):mixv(v(.25f,.31f,.39f),v(.085f,.115f,.17f),ss(0,.6f,h));c=mul(c,.72f+1.1f*(.22f+fbm(v(d.x*2.6f,d.y*8,1.9f),5))*(ST?.6f:1));if(ST){float a=ns(v(d.x*60,d.y*60,d.z*60));c=add(c,mul(v(.7f,.8f,1.f),ss(.80f,.86f,a)*ss(.08f,.3f,h)));}return add(c,mul(v(.5f,.58f,.7f),powf(s,24)*(ST?.45f:.4f)));}
static float fog(V p){return(ST?.0016f:.0072f)*(1+fbm(v(p.x*.06f,p.y*.12f,p.z*.06f),3)*2.0f)+(ST?.004f:.016f)*expf(-mx(p.y,0)*.8f)*ss(8,30,p.z);}
static void setup(void){C.ro=v(.2f,1.75f,-.8f);C.ta=v(1.0f,4.9f,20);C.fov=.86f;C.tmax=150;C.fogmax=80;C.giD=9;C.steps=160;C.np=2;C.nl=3;SD=norm(v(.40f,.30f,1));C.l[0]=(L){1,SD,.03f,ST?v(.85f,1.05f,1.5f):v(.85f,1.05f,1.35f),0,.8f};C.l[1]=(L){1,norm(v(-.5f,.6f,-.6f)),.6f,ST?v(.09f,.12f,.18f):v(.15f,.19f,.25f),0,0};C.l[2]=(L){0,v(PC.x,2.2f,31.5f),1.2f,mul(v(.25f,.58f,1.f),26),1,.8f};FOGA=ST?v(.016f,.022f,.038f):v(.050f,.062f,.080f);}
