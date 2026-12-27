// Голова бога: лице до -z, висота від підборіддя до тім'я близько 2. op: 0 очі заплющені, 1 розплющені
static V gb0[400],gb1[400];static float gq0[400],gq1[400];static int gnb,gcs[12],gnc;static V gbc[12];static float gbr[12];
// ріг: головна гілка тягнеться дугою, від неї в один бік ідуть зубці, як у старого оленя, а не віялом
static void gseg(V p,V e,float q0,float q1){gb0[gnb]=p;gb1[gnb]=e;gq0[gnb]=q0;gq1[gnb]=q1;gnb++;}
static void gtine(V p,V d,V up,float L,float q,int sd,int n){int k=3;for(int i=0;i<k;i++){d=norm(add(d,add(mul(up,.30f),v((h1(sd*3+i)-.5f)*.3f,(h1(sd*5+i)-.5f)*.3f,(h1(sd*7+i)-.5f)*.3f))));float l=L*(.42f-.05f*i);V e=add(p,mul(d,l));float q1=i==k-1?.012f:q*(.80f-.12f*i);gseg(p,e,q,q1);if(n&&i==1&&h1(sd*9)>.35f)gtine(e,norm(add(d,v((h1(sd)-.5f)*1.6f,.5f,(h1(sd+2)-.5f)*1.2f))),up,L*.5f,q1*.75f,sd*3+1,0);p=e;q=q1;}}
static void gbeam(V p,V d,float s,float L,float q,int n,int sd){V up=v(0,1,0);for(int i=0;i<n;i++){float k=i/(float)n;V bend=v(s*(k<.45f?.34f:-.30f),.20f+.22f*k,(h1(sd+i)-.55f)*.34f);d=norm(add(d,add(mul(bend,.62f),v(0,(h1(sd*5+i)-.5f)*.30f,0))));float l=L*(.92f-.35f*k)*(.8f+h1(sd*7+i)*.45f);V e=add(p,mul(d,l));float q1=q*.86f;gseg(p,e,q,q1);if(i<n-1&&i!=1){V t=norm(add(mul(d,.35f),v(s*((h1(sd*11+i)-.62f)*1.1f),.62f,-.55f+h1(sd*13+i)*.7f)));gtine(e,t,up,L*(1.25f+h1(sd*17+i)*1.1f)*(1-.45f*k),q1*.70f,sd*19+i,1);}p=e;q=q1;}gtine(p,d,up,L*1.1f,q,sd*23,1);gtine(p,norm(add(d,v(s*.9f,-.1f,.3f))),up,L*.9f,q*.8f,sd*29,0);}
static void ginit(int dep){gnb=gnc=0;for(int s=-1;s<2;s+=2){V b0=v(s*.52f,.86f,.05f),d0=norm(v(s*.86f,.62f,.22f));int st=gnb;gbeam(b0,d0,s,.62f,.165f,dep+3,s>0?31:79);
  // купи гілок для швидкого відсіву
  gcs[gnc]=st;V m=v(0,0,0);for(int i=st;i<gnb;i++)m=add(m,gb1[i]);m=mul(m,1.f/(gnb-st));gbc[gnc]=m;gbr[gnc]=0;for(int i=st;i<gnb;i++)gbr[gnc]=mx(gbr[gnc],mx(len(sub(gb0[i],m)),len(sub(gb1[i],m)))+.2f);gnc++;}gcs[gnc]=gnb;}
static float gantl(V p){float d=1e9;for(int c=0;c<gnc;c++){float b=len(sub(p,gbc[c]))-gbr[c];if(b>.6f){d=mn(d,b);continue;}for(int i=gcs[c];i<gcs[c+1];i++)d=mn(d,cap(p,gb0[i],gb1[i],gq0[i],gq1[i]));}return d+ns(v(p.x*9,p.y*3,p.z*9))*.018f;}
#define HSKIN 40
#define HEYE 41
#define HTOOTH 42
#define HHORN 43
#define HMAW 44
static const float GEY[3][4]={{.30f,.13f,-.70f,.145f},{.20f,.47f,-.80f,.062f},{.50f,.40f,-.62f,.056f}};
static void ghead(V p,float op,H*h,int horn){float B=len(p)-1.9f;if(B>.8f){U(h,B*.9f,HSKIN);}else{V q=v(fabsf(p.x),p.y,p.z);
  float d=ell(sub(p,v(0,.30f,.12f)),v(.74f,.86f,.92f));d=smin(d,ell(sub(p,v(0,-.42f,-.22f)),v(.50f,.50f,.60f)),.30f); // череп і щелепа
  d=smin(d,cap(q,v(.05f,.24f,-.92f),v(.58f,.42f,-.58f),.125f,.10f),.12f);           // брова
  d=smin(d,cap(q,v(.52f,-.10f,-.62f),v(.70f,.06f,-.05f),.12f,.13f),.14f);           // вилиця
  d=smin(d,cap(p,v(0,.24f,-.93f),v(0,-.14f,-1.02f),.075f,.11f),.10f);                // ніс
  d=smax(d,-ell(sub(q,v(.055f,-.20f,-1.08f)),v(.034f,.075f,.10f)),.05f);
  d=smax(d,-ell(sub(q,v(.34f,-.32f,-.70f)),v(.14f,.24f,.16f)),.16f);                  // запалі щоки
  for(int i=0;i<3;i++){V e=v(GEY[i][0],GEY[i][1],GEY[i][2]);d=smax(d,-(len(sub(q,e))-GEY[i][3]*1.55f),.08f);}
  float ma=ell(sub(p,v(0,-.47f,-.80f)),v(.36f,.10f+.015f*op,.30f));d=smax(d,-ma,.05f);
  float gr=rid(v(p.x*3.4f,p.y*1.5f,p.z*3.4f),4);d-=(gr-.52f)*.10f+fbm(mul(p,11),2)*.016f; // шкіра, наче кора
  // повіки
  for(int i=0;i<3;i++){V e=v(GEY[i][0],GEY[i][1],GEY[i][2]);float r=GEY[i][3];V z=sub(q,e);float s=len(z)-r*1.16f;float o=op*(i?.42f:.36f)*r;float tl=z.y+z.x*(i?0:.32f);float cut=o-fabsf(tl-r*.05f);if(op>0)s=smax(s,cut,.012f);s-=fabsf(sinf(tl/r*9))*.010f*r*6*.3f;d=smin(d,s,.03f);U(h,(len(z)-r)*.9f,HEYE);}
  U(h,d*.72f,HSKIN);
  if(ma<.12f){float w=q.x/.105f;int i=(int)floorf(w);int sd=p.x>0?20:0;float x=(w-i-.5f)*.105f+(h1(i+sd+50)-.5f)*.03f;float L=.09f+h1(i+3+sd)*.15f,z0=-.80f-.26f*sqrtf(mx(0,1-powf((i+.5f)*.105f/.37f,2)));if(i<4){if(h1(i+sd+80)>.18f)U(h,cap(v(x,p.y,p.z),v(0,-.375f,z0+.02f),v((h1(i+sd)-.5f)*.03f,-.385f-L,z0-.03f),.034f,.004f)*.7f,HTOOTH);if(h1(i+sd+90)>.3f)U(h,cap(v(x+.04f,p.y,p.z),v(0,-.60f,z0+.05f),v(0,-.58f+L*.7f,z0+.02f),.030f,.004f)*.7f,HTOOTH);}}}
 if(horn)U(h,gantl(p)*.85f,HHORN);}
static M gmat(V p,V n,int id,V ec,int ep){M m={v(.1f,.1f,.08f),0,10,{0,0,0},0,0};if(id==HSKIN){float k=rid(v(p.x*3.4f,p.y*1.5f,p.z*3.4f),4),w=fbm(mul(p,5),3);m.a=mixv(v(.045f,.040f,.028f),v(.155f,.142f,.095f),ss(.35f,.85f,k));float ms=ss(.05f,.4f,w+n.y*.35f-.05f);m.a=mixv(m.a,v(.060f,.082f,.030f),ms*.7f);m.sp=.22f*(1-ms);m.gl=18;}
 if(id==HEYE){V q=v(fabsf(p.x),p.y,p.z);for(int i=0;i<3;i++){V e=v(GEY[i][0],GEY[i][1],GEY[i][2]);V z=sub(q,e);float r=GEY[i][3];if(len(z)<r*1.3f){V u=norm(z);float a=atan2f(u.y,u.x*2.6f),rr=sqrtf(u.x*u.x*5.2f+u.y*u.y*.62f);float ir=sqrtf(u.x*u.x+u.y*u.y);float vein=rid(v(a*3,rr*5,i*3.f),3);float pu=ss(.28f,.36f,rr);float k=pu*mix(1.f,.16f,ss(.30f,.80f,ir))*(.55f+vein*.8f);m.a=v(.10f,.09f,.03f);m.sp=.8f;m.gl=90;m.e=mul(ec,k);m.ep=ep;break;}}}
 if(id==HTOOTH){m.a=mul(v(.24f,.19f,.11f),.6f+.4f*ss(-.62f,-.48f,p.y)+.2f*ns(mul(p,9)));m.sp=.3f;m.gl=25;}if(id==HHORN){float k=fbm(v(p.x*8,p.y*2.5f,p.z*8),3);m.a=mixv(v(.06f,.046f,.032f),v(.21f,.17f,.115f),cl(k*1.3f+.5f,0,1));m.sp=.12f;m.gl=14;if(n.y>.2f&&fbm(mul(p,3.1f),2)>.02f)m.a=v(.05f,.075f,.025f);}return m;}
