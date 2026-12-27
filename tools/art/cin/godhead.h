// Бог, такий самий, як у грі й у перших сценах: роги, зубчаста корона, чорна порожнеча замість лиця, двоє очей, шипи на плечах.
// Лице до -z, голова близько 2 заввишки. op: 0 очі заплющені, 1 розплющені
static V gb0[400],gb1[400];static float gq0[400],gq1[400];static int gnb,gcs[12],gnc;static V gbc[12];static float gbr[12];
// ріг: головна гілка тягнеться дугою, від неї в один бік ідуть зубці, як у старого оленя, а не віялом
static void gseg(V p,V e,float q0,float q1){gb0[gnb]=p;gb1[gnb]=e;gq0[gnb]=q0;gq1[gnb]=q1;gnb++;}
static void gtine(V p,V d,V up,float L,float q,int sd,int n){int k=3;for(int i=0;i<k;i++){d=norm(add(d,add(mul(up,.30f),v((h1(sd*3+i)-.5f)*.3f,(h1(sd*5+i)-.5f)*.3f,(h1(sd*7+i)-.5f)*.3f))));float l=L*(.42f-.05f*i);V e=add(p,mul(d,l));float q1=i==k-1?.012f:q*(.80f-.12f*i);gseg(p,e,q,q1);if(n&&i==1&&h1(sd*9)>.35f)gtine(e,norm(add(d,v((h1(sd)-.5f)*1.6f,.5f,(h1(sd+2)-.5f)*1.2f))),up,L*.5f,q1*.75f,sd*3+1,0);p=e;q=q1;}}
static void gbeam(V p,V d,float s,float L,float q,int n,int sd){V up=v(0,1,0);for(int i=0;i<n;i++){float k=i/(float)n;V bend=v(s*(k<.45f?.34f:-.30f),.20f+.22f*k,(h1(sd+i)-.55f)*.34f);d=norm(add(d,add(mul(bend,.62f),v(0,(h1(sd*5+i)-.5f)*.30f,0))));float l=L*(.92f-.35f*k)*(.8f+h1(sd*7+i)*.45f);V e=add(p,mul(d,l));float q1=q*.86f;gseg(p,e,q,q1);if(i<n-1&&i!=1){V t=norm(add(mul(d,.35f),v(s*((h1(sd*11+i)-.62f)*1.1f),.62f,-.55f+h1(sd*13+i)*.7f)));gtine(e,t,up,L*(1.25f+h1(sd*17+i)*1.1f)*(1-.45f*k),q1*.70f,sd*19+i,1);}p=e;q=q1;}gtine(p,d,up,L*1.1f,q,sd*23,1);gtine(p,norm(add(d,v(s*.9f,-.1f,.3f))),up,L*.9f,q*.8f,sd*29,0);}
static void ginit(int dep){gnb=gnc=0;for(int s=-1;s<2;s+=2){V b0=v(s*.50f,.62f,.12f),d0=norm(v(s*.86f,.62f,.22f));int st=gnb;gbeam(b0,d0,s,.62f,.165f,dep+3,s>0?31:79);
  // купи гілок для швидкого відсіву
  gcs[gnc]=st;V m=v(0,0,0);for(int i=st;i<gnb;i++)m=add(m,gb1[i]);m=mul(m,1.f/(gnb-st));gbc[gnc]=m;gbr[gnc]=0;for(int i=st;i<gnb;i++)gbr[gnc]=mx(gbr[gnc],mx(len(sub(gb0[i],m)),len(sub(gb1[i],m)))+.2f);gnc++;}gcs[gnc]=gnb;}
static float gantl(V p){float d=1e9;for(int c=0;c<gnc;c++){float b=len(sub(p,gbc[c]))-gbr[c];if(b>.6f){d=mn(d,b);continue;}for(int i=gcs[c];i<gcs[c+1];i++)d=mn(d,cap(p,gb0[i],gb1[i],gq0[i],gq1[i]));}return d+ns(v(p.x*9,p.y*3,p.z*9))*.018f;}
#define HSKIN 40
#define HEYE 41
#define HTOOTH 42
#define HHORN 43
#define HMAW 44
#define HVOID 45
#define HCROWN 46
#define HCRYS 47
#define HCLOTH 48
static float gshard(V p,V a,V e,float r,float sd){V ab=sub(e,a);float L=len(ab);V d=mul(ab,1/L),q=sub(p,a);float t=dot(q,d);V o=sub(q,mul(d,t)),u=norm(cross(d,v(.3f,.1f,1))),w=cross(d,u);float an=atan2f(dot(o,w),dot(o,u))+sd,s=TAU/5;an-=floorf(an/s+.5f)*s;float k=cl(t/L,0,1),R=r*(1-.35f*k)*(k>.55f?1-(k-.55f)/.45f:1);return mx(len(o)*cosf(an)-R,mx(-t-r,t-L))*.72f;}
static void ghead(V p,float op,H*h,int horn){float B=len(sub(p,v(0,.15f,0)))-1.75f;if(B>.8f){U(h,B*.9f,HSKIN);}else{V q=v(fabsf(p.x),p.y,p.z);
  // шолом-каптур: високий, звужений догори, спереду виріз
  float y=cl((p.y+.95f)/1.75f,0,1);float rr=len(v(p.x*1.06f,0,p.z*.96f));float d=smax(rr-mix(.80f,.60f,y),mx(p.y-.74f,-.98f-p.y),.14f);
  d=smin(d,cap(q,v(0,.40f,-.72f),v(.60f,.60f,-.34f),.105f,.075f),.08f);                         // насуплене надбрів'я
  d=smin(d,cap(p,v(0,.42f,-.74f),v(0,.86f,-.60f),.07f,.03f),.06f);                                 // гребінь
  d=smin(d,cap(q,v(.56f,.22f,-.46f),v(.36f,-.92f,-.72f),.12f,.05f),.10f);                         // нащічники гострі донизу
  d=smin(d,cap(q,v(.70f,.0f,-.10f),v(.62f,-.95f,-.10f),.10f,.12f),.12f);
  float op_=mx(mx(q.x-.44f+.22f*mx(0,-.1f-p.y),p.y-.34f-.20f*q.x),-.86f-p.y);d=smax(d,-mx(op_,p.z+.10f),.05f);
  float gr=rid(v(p.x*2.6f,p.y*1.3f,p.z*2.6f),4);d-=(gr-.55f)*.075f+fbm(mul(p,10),2)*.012f;U(h,d*.72f,HSKIN);
  U(h,(ell(sub(p,v(0,-.15f,.22f)),v(.60f,.80f,.42f)))*.8f,HVOID);                                 // порожнеча
  // очі: дві скошені щілини
  {V e=sub(q,v(.215f,.055f,-.375f));e=rz(e,-.30f);float oy=mx(.004f,.052f*op);float ey=ell(e,v(.150f,oy,.05f));if(op>.02f)U(h,ey*.6f,HEYE);}
  // ікла нижньої щелепи ростуть угору з темряви
  if(p.y<-.2f&&p.y>-1.1f){float w=q.x/.105f;int i=(int)floorf(w);int sd=p.x>0?20:0;if(i<4){float x=(w-i-.5f)*.105f;float L=.20f+.17f*h1(i+sd+3)+(i==2?.12f:0);float z0=-.70f+.05f*i;U(h,cap(v(x,p.y,p.z),v(0,-.90f,z0+.06f),v((h1(i+sd)-.5f)*.03f,-.86f+L,z0),.046f,.006f)*.7f,HTOOTH);}}
  // корона: обруч і нерівні зубці
  {float a=atan2f(p.x,p.z)/TAU*11;int i=(int)floorf(a);float u=a-i-.5f;float R=.66f,r=len(v(p.x,0,p.z));float H0=.34f+.30f*h1((i+11)*3+2)+((i&1)?.12f:0);float k=cl((p.y-.70f)/H0,0,1);float s=mx(fabsf(r-R-.12f*k)-.040f*(1-.6f*k),mx(fabsf(u)*TAU/11*r-.155f*(1-k)-.004f,mx(p.y-.70f-H0,.60f-p.y)));s=mn(s,mx(fabsf(r-R)-.055f,fabsf(p.y-.68f)-.085f));U(h,s*.6f,HCROWN);}}
 if(horn)U(h,gantl(p)*.85f,HHORN);}
// плечі, груди, плащ; початок там само, де в голови. arm 1: руки опущені, 0 без рук
static const float GSP[7][5]={{1.35f,-.95f,.10f,2.30f,1.35f},{1.62f,-.90f,.05f,3.05f,.95f},{1.90f,-1.02f,.10f,3.70f,.35f},{2.15f,-1.25f,.05f,3.95f,-.40f},{1.75f,-1.05f,.50f,2.85f,.95f},{2.05f,-1.20f,-.40f,3.20f,-.10f},{1.20f,-1.0f,.45f,1.95f,.75f}};
static void gbust(V p,H*h){float B=len(sub(p,v(0,-1.9f,.2f)))-4.1f;if(B>1){U(h,B*.9f,HSKIN);return;}V q=v(fabsf(p.x),p.y,p.z);int s=p.x>0?1:0;
 float d=ell(sub(p,v(0,-2.5f,.25f)),v(1.55f,1.45f,.95f));d=smin(d,cap(p,v(0,-1.15f,.50f),v(0,-1.7f,.3f),.40f,.80f),.3f);d=smin(d,ell(sub(q,v(.62f,-2.15f,-.45f)),v(.66f,.55f,.35f)),.12f);
 // наплічники з трьох пластин
 for(int i=0;i<3;i++)d=mn(d,smax(ell(sub(q,v(1.70f+i*.16f,-1.45f-i*.34f,.10f)),v(.98f-i*.06f,.72f,.92f-i*.06f)),-ell(sub(q,v(1.62f+i*.16f,-1.85f-i*.34f,.10f)),v(.92f,.72f,.86f)),.05f));
 d=smin(d,cap(q,v(1.95f,-1.9f,.1f),v(2.25f,-4.2f,-.1f),.62f,.46f),.15f);
 d-=(rid(mul(p,1.5f),4)-.55f)*.10f;U(h,d*.7f,HSKIN);
 {float a=atan2f(p.x,p.z-.15f);float r=tor(sub(p,v(0,-.98f,.15f)),.80f,.16f)-.04f*fabsf(sinf(a*7));U(h,r*.8f,HCROWN);}
 float e=1e9;for(int i=0;i<7;i++){float j=h1(i*3+s)-.5f;e=mn(e,gshard(q,v(GSP[i][0],GSP[i][1],GSP[i][2]),v(GSP[i][3]*(1+.10f*j),GSP[i][4]+.35f*j,GSP[i][2]+j*.6f),.165f-.012f*i,i));}
 for(int i=0;i<9;i++){float a=h1(i+60)*TAU,r=.15f+.45f*h1(i+70);V c=v(cosf(a)*r*1.3f,-2.0f+sinf(a)*r*.8f,-.62f);e=mn(e,gshard(p,c,add(c,v(cosf(a)*.30f+(h1(i+5)-.5f)*.3f,.10f+sinf(a)*.25f,-.34f-.2f*h1(i+9))),.05f+.05f*h1(i+80),i));}U(h,e,HCRYS);
 {float k=cl((-1.1f-p.y)/3.5f,0,1);float z=p.z-.95f-k*.35f-(sinf(p.x*3.1f)*.10f+ns(v(p.x*2,p.y*.6f,1))*.10f)*k;float c=mx(mx(fabsf(z)-.05f,q.x-1.7f-k*1.2f),p.y+1.1f);U(h,c*.6f,HCLOTH);}}
static M gmat(V p,V n,int id,V ec,int ep){M m={v(.1f,.1f,.08f),0,10,{0,0,0},0,0};if(id==HSKIN){float k=rid(v(p.x*2.6f,p.y*1.3f,p.z*2.6f),4),w=fbm(mul(p,4),3);m.a=mixv(v(.035f,.037f,.040f),v(.125f,.125f,.120f),ss(.35f,.85f,k));float ms=ss(.05f,.4f,w+n.y*.35f-.05f);m.a=mixv(m.a,v(.050f,.070f,.030f),ms*.65f);m.sp=.8f*(1-ms*.8f);m.gl=26;}
 if(id==HVOID)m.a=v(.004f,.004f,.004f);
 if(id==HEYE){V e=sub(v(fabsf(p.x),p.y,p.z),v(.215f,.055f,-.375f));e=rz(e,-.30f);float r=len(v(e.x/.150f,e.y/.052f,0));m.a=v(.05f,.05f,.02f);m.e=mul(mixv(add(ec,v(ec.y*.55f,ec.y*.45f,ec.y*.6f)),ec,ss(.15f,.75f,r)),1.f);m.ep=ep;}
 if(id==HTOOTH){m.a=mul(v(.26f,.22f,.15f),.55f+.5f*ss(-.85f,-.55f,p.y)+.2f*ns(mul(p,9)));m.sp=.3f;m.gl=25;}
 if(id==HCROWN){float k=fbm(mul(p,6),3);m.a=mixv(v(.17f,.165f,.155f),v(.055f,.040f,.026f),ss(-.05f,.35f,k));m.sp=1.4f;m.gl=34;}
 if(id==HCRYS){float k=fbm(mul(p,3.f),4);m.a=mixv(v(.075f,.078f,.072f),v(.235f,.225f,.190f),ss(-.3f,.35f,k));m.sp=1.1f;m.gl=40;float r=len(v(fabsf(p.x)-1.75f,p.y+1.0f,0));float cr=ss(.80f,.94f,rid(mul(p,1.8f),4));m.e=mul(ec,cr*.16f*ss(1.5f,.3f,p.y<-1.45f&&fabsf(p.x)<1.2f?.2f:r));m.ep=ep;}
 if(id==HCLOTH){m.a=mul(v(.035f,.032f,.030f),.7f+.9f*(ns(v(p.x*6,p.y*2,p.z*6))*.5f+.4f));m.tr=.2f;}
 if(id==HHORN){float k=fbm(v(p.x*8,p.y*2.5f,p.z*8),3);m.a=mixv(v(.045f,.036f,.028f),v(.17f,.14f,.10f),cl(k*1.3f+.5f,0,1));m.sp=.25f;m.gl=16;if(n.y>.2f&&fbm(mul(p,3.1f),2)>.02f)m.a=v(.05f,.075f,.025f);}return m;}
