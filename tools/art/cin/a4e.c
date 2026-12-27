// Місто, що осліпло: сотні вікон у пов'язках. T: 0 зав'язані, 1 пов'язки розв'язалися, вітер носить їх вулицею
#include "cin.h"
#include "sun4.h"
static float gnd(V p){return p.y-.06f*fbm(v(p.x*1.2f,1,p.z*1.2f),3)-.05f*ss(1.6f,2.3f,fabsf(p.x-.25f*sinf(p.z*.25f)))-.35f*ss(1.2f,.0f,2.5f-fabsf(p.x))*fbm(v(p.x,4,p.z*.6f),3);}
static float cloth(V q,int s){// жмут смуг, що висять чи летять
 float d=1e9;for(int i=0;i<3;i++){float L=.55f+.45f*h2(s,i);float y=-q.y/L;if(y<-.1f||y>1.15f){d=mn(d,.12f+fabsf(q.y+L*.5f)-L*.5f);continue;}float ph=A*TAU+s*1.7f+i;float x=q.x-(i-1)*.13f-.30f*y*y*(1+.3f*sinf(ph))-.05f*sinf(y*6-ph);float z=q.z+.06f+.12f*y*(1+.6f*sinf(ph+1))+.05f*cosf(y*7-ph);d=mn(d,mx(mx(fabsf(x)-.055f,fabsf(z)-.008f),mx(-y*L,(y-1)*L)));}return d*.45f;}
static int WI;
static void house(V p,int sd,int k,H*h){// p: стіна в площині x=0, вулиця в бік -x
 float w=1.55f+.5f*h2(k,sd),H0=3.6f+3.6f*h2(k+5,sd),off=.55f*h2(k+9,sd);V q=v(p.x-off,p.y,p.z);float lean=.02f*(h2(k,sd+3)-.5f);q.x+=lean*q.y;float tp=.030f*q.y;
 float d=box(sub(q,v(2.1f,H0*.5f,0)),v(2.1f-tp,H0*.5f,w-tp))-.07f;d=mn(d,box(sub(q,v(2.1f,H0+.12f,0)),v(2.2f-tp,.10f,w+.08f-tp))-.04f);
 // зубці на даху
 {float z=q.z/.62f;float fz=(z-floorf(z)-.5f)*.62f;d=mn(d,mx(box(v(q.x-.18f-tp,q.y-H0-.34f,fz),v(.10f,.20f,.13f))-.05f,fabsf(q.z)-w));}
 // балки зі стін
 {float y=q.y/1.18f;int i=(int)floorf(y);float fy=(y-i-.5f)*1.18f+.42f,z=q.z/.55f;float fz=(z-floorf(z)-.5f)*.55f;if(i>0&&q.y<H0-.2f)d=mn(d,mx(len(v(0,fy,fz))-.045f,mx(-q.x-.26f+tp*0,mx(q.x-.3f,fabsf(q.z)-w+.2f))));}
 d+=(ns(v(q.x*2,q.y*2,q.z*2))*.03f+rid(v(q.x*3,q.y*3,q.z*3),3)*.035f-.018f);
 U(h,d*.75f,1);
 // вікна рядами
 float cy=1.18f,cz=.92f;int iy=(int)floorf(q.y/cy),n=(int)(2*w/cz);float zz=(q.z+n*cz*.5f)/cz;int iz=(int)floorf(zz);if(iy>=1&&iy*cy+cy<H0+.1f&&iz>=0&&iz<n){V z=v(q.x-tp,q.y-(iy+.52f)*cy,(zz-iz-.5f)*cz);int id=iy*31+iz*7+k*131+(sd>0?999:0);float ww=.21f,hh=.33f;
  float hol=mx(box(v(z.x,z.y,z.z),v(.34f,hh,ww)),z.y-hh+.0f);if(hol<h->d+.35f){float wall=h->d;float c=-hol*.8f;if(wall<c&&h->id==1){h->d=c;h->id=hol<-.0f?2:1;if(z.x>.05f)h->id=2;}}
  float fr=mx(fabsf(box(v(0,z.y,z.z),v(1,hh+.05f,ww+.05f)))-.035f,fabsf(z.x+.03f)-.05f);U(h,fr*.8f,3);
  int open=T>.5f&&h2(id,3)>.16f;if(!open){float a=.35f*(h2(id,1)-.5f);float y=z.y*cosf(a)+z.z*sinf(a);float b=y/.105f;float fb=(b-floorf(b)-.5f)*.105f;float d2=mx(fabsf(z.x+.045f+.012f*sinf(b*2)+.03f*cosf(z.z*6))-.018f+.010f*cosf(fb/.105f*TAU),mx(fabsf(z.z)-ww-.06f,fabsf(z.y)-hh-.05f));U(h,d2*.7f,4);float d3=mx(mx(fabsf(z.x+.075f)-.012f,fabsf((z.y-z.z*(h2(id,2)>.5f?1.3f:-1.3f))*.62f)-.05f),mx(fabsf(z.z)-ww-.05f,fabsf(z.y)-hh-.04f));U(h,d3*.7f,4);if(h2(id,4)>.55f){V c=sub(z,v(-.05f,-hh+.02f,.1f));c=v(c.z,c.y,c.x);U(h,mx(cloth(c,id&255),-c.y-.55f),4);}}
  else{V c=sub(z,v(-.05f,hh-.02f,-.05f));c=v(c.z,c.y,c.x);if(fabsf(c.x)<.75f&&fabsf(c.z)<.5f)U(h,cloth(c,id&255),4);else U(h,.10f,4);}}
}
static H map(V p){H h={1e9,0};U(&h,gnd(p)*.8f,5);float bw=2.45f;for(int s=-1;s<2;s+=2){float x=s*p.x-bw+.35f*sinf(p.z*.13f+s)*s;if(x<-1.2f){U(&h,-x-.75f,1);continue;}float cz=3.55f;int k=(int)floorf(p.z/cz);for(int i=-1;i<2;i++){float zc=(k+i+.5f)*cz;if(zc>34)continue;H z={1e9,0};house(v(x,p.y,p.z-zc),s,k+i,&z);U(&h,z.d,z.id);}}
 // арка-перехід і храм у кінці
 {V q=sub(p,v(0,4.3f,12.6f));float d=box(q,v(3.2f,.62f,.55f))-.05f;d=mn(d,box(sub(q,v(0,.82f,0)),v(3.2f,.10f,.65f)));d=smax(d,-(len(v(q.x*.52f,q.y+1.35f,0))-1.18f),.1f);U(&h,(d-ns(mul(p,2))*.04f)*.8f,1);}
 {V q=sub(p,v(.4f,0,41));for(int i=0;i<4;i++)U(&h,(box(sub(q,v(0,2.2f+i*3.4f,i*1.2f)),v(8.5f-i*1.7f,2.0f,5.f-i))-.1f)*.9f,6);}
 if(T>.5f){// смуги летять вулицею
  for(int i=0;i<9;i++){float z0=3.2f+i*1.35f,x0=-1.7f+3.4f*h1(i+3),y0=.8f+3.0f*h1(i+8);float ph=A*TAU+i*2.1f;V q=sub(p,v(x0+.10f*sinf(ph),y0+.10f*cosf(ph),z0));float b=len(q)-1.0f;if(b>.3f){U(&h,b,4);continue;}q=rz(ry(q,h1(i)*2-1),(h1(i+5)-.5f)*.9f);float t=q.x;float d=mx(mx(fabsf(q.y-.16f*sinf(t*4-ph)-.05f*sinf(t*9+ph))-.055f,fabsf(q.z-.14f*cosf(t*3.4f-ph))-.008f),fabsf(t)-.8f);U(&h,d*.42f,4);}
  {float cs=.9f;int a=(int)floorf(p.x/cs),b=(int)floorf(p.z/cs);if(p.y<.4f&&fabsf(p.x)<2.3f&&h2(a,b)>.62f){V q=ry(v(p.x-(a+.5f)*cs,p.y-.07f,p.z-(b+.5f)*cs),h2(b,a)*6);U(&h,mx(mx(fabsf(q.y-.03f*sinf(q.x*9))-.010f,fabsf(q.z-.05f*sinf(q.x*7))-.045f),fabsf(q.x)-.36f)*.5f,4);}else if(p.y<.6f)U(&h,mx(.14f,p.y-.12f),4);}}
 // глиняні вартові в нішах
 for(int i=0;i<4;i++){float s=i&1?1:-1;V q=sub(p,v(s*1.95f+(i==2?.1f:0),0,4.9f+i*2.9f));float b=len(sub(q,v(0,1,0)))-1.4f;if(b>.4f){U(&h,b,7);continue;}q=ry(q,s*1.2f);float d=ell(sub(q,v(0,1.18f,0)),v(.25f,.34f,.18f));d=smin(d,cap(q,v(0,.75f,0),v(0,.05f,0),.20f,.24f),.1f);d=smin(d,ell(sub(q,v(0,1.68f,0)),v(.125f,.17f,.14f)),.05f);for(int j=-1;j<2;j+=2)d=smin(d,smin(cap(q,v(j*.25f,1.38f,0),v(j*.30f,1.05f,-.05f),.08f,.07f),cap(q,v(j*.30f,1.05f,-.05f),v(j*.05f,1.2f,-.2f),.07f,.05f),.04f),.04f);float y=q.y+.3f*q.x;y=y/.12f;d-=.010f*cosf((y-floorf(y))*TAU);U(&h,(d-ns(mul(q,7))*.015f)*.8f,7);}
 return h;}
static M mat(V p,V n,int id){M m={v(.1f,.1f,.1f),0,10,{0,0,0},0,0};float k=fbm(mul(p,1.5f),4);V cl0=mul(mixv(v(.15f,.072f,.048f),v(.30f,.165f,.100f),ss(-.3f,.3f,k)),.8f+.35f*ns(v(p.x*4,p.y*1.2f,p.z*4)));if(id==1||id==6){m.a=cl0;float br=p.y/.16f;if(fbm(mul(p,.9f),3)>.13f){float r=floorf(br),u=(p.z+p.x)/.36f+.5f*((int)r&1);float e=mn(fabsf(br-r-.5f),1);float f=mx(fabsf(br-r-.5f)*1.0f,fabsf(u-floorf(u)-.5f));m.a=mul(m.a,f>.43f?.5f:.85f);}m.a=mul(m.a,.65f+.35f*ss(0,1.2f,p.y));}if(id==2)m.a=v(.012f,.007f,.008f);if(id==3)m.a=v(.10f,.060f,.042f);if(id==4){m.a=mul(v(.44f,.35f,.26f),.65f+.7f*(ns(v(p.x*9,p.y*22,p.z*9))*.3f+.45f)+k*.4f);m.tr=.45f;}if(id==5)m.a=mul(sand(p,n),.8f);if(id==7)m.a=mixv(v(.13f,.065f,.045f),v(.25f,.14f,.09f),ss(-.3f,.3f,k));return m;}
static V sky(V d){return rsky(d,0,0);}
static float fog(V p){return .0085f*(1+fbm(v(p.x*.2f,p.y*.3f,p.z*.2f),3)*1.6f)+.010f*expf(-mx(p.y,0)*1.f);}
static void setup(void){SDR=v(0,1,0);C.ro=v(-.35f,1.45f,.2f);C.ta=v(.05f,2.35f,8);C.fov=.92f;C.tmax=90;C.fogmax=45;C.giD=7;C.steps=340;C.nl=2;C.l[0]=(L){1,norm(v(.36f,.55f,.80f)),.04f,v(3.2f,1.05f,.50f),0,.6f};C.l[1]=(L){1,norm(v(-.4f,.7f,-.6f)),.5f,v(.34f,.20f,.24f),0,0};FOGA=v(.030f,.011f,.010f);}
