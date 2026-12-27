// Люди здолали бога: велет на колінах проти низького сонця, у спині списи, від рогів ланцюги
#include "cin.h"
#include "godhead.h"
static const float GS=5.1f;static V HD={6.5f,21.0f,46};
static V toB(V p){V q=mul(sub(p,HD),1/GS);return ry(q,.30f);}
static V toA(V p){V q=toB(p);q.y+=.55f;q=rx(q,-.30f-.42f*T);q=rz(q,.10f+.10f*T);q.y-=.55f;q.z+=.10f+.10f*T;return q;}
// велет стоїть на колінах, руки розтягнуто ланцюгами, голова хилиться
static void god(V p,H*h){float b=len(sub(p,v(HD.x,11,46)))-27;if(b>6){U(h,b,1);return;}V q=toB(p);H g={1e9,0};gbust(q,&g);ghead(toA(p),.0f,&g,0);V e=v(fabsf(q.x),q.y,q.z);
 float d=ell(sub(q,v(0,-3.5f,.35f)),v(1.15f,1.0f,.85f));
 for(int s=-1;s<2;s+=2){V a=v(s*1.95f,-1.75f,.1f),el=v(s*3.25f,-2.35f+.12f*s,-.15f),w=v(s*4.55f,-1.45f+.25f*s,-.35f);d=smin(d,smin(cap(q,a,el,.56f,.40f),cap(q,el,w,.42f,.30f),.12f),.2f);d=smin(d,ell(sub(q,add(w,v(s*.15f,.18f,0))),v(.30f,.34f,.26f)),.1f);d=mn(d,tor(rz(sub(q,mixv(el,w,.82f)),PI*.5f-s*.6f),.36f,.09f));}
 d=smin(d,cap(e,v(.62f,-3.9f,.1f),v(1.15f,-4.6f,-1.2f),.62f,.50f),.2f);d=smin(d,cap(e,v(1.15f,-4.6f,-1.2f),v(1.05f,-4.9f,1.0f),.46f,.40f),.15f);
 d-=(rid(mul(q,1.3f),4)-.55f)*.12f;float k=cl((-1.2f-q.y)/3.8f,0,1);float z=q.z-.95f-k*.5f-(sinf(q.x*2.6f)*.12f+ns(v(q.x*2,q.y*.7f,1))*.14f)*k;float c=mx(mx(fabsf(z)-.05f,e.x-1.5f-k*1.4f),mx(q.y+1.1f,-4.9f-q.y+ns(v(q.x*3,2,0))*.6f));
 U(h,mn(g.d,mn(d*.7f,c*.6f))*GS*.92f,1);}
static float spears(V p){float b=len(sub(p,v(HD.x,16,48)))-24;if(b>6)return b;float d=1e9;for(int i=0;i<11;i++){float s=i&1?1:-1;V a=v(HD.x+s*(2.5f+h1(i*3)*6.5f),HD.y-5.5f-h1(i*5)*8,HD.z+1.5f),t=norm(v(s*(.35f+h1(i+60)*.9f),.55f+h1(i+31)*.7f,.35f));float L=9+h1(i+12)*8;d=mn(d,cap(p,a,add(a,mul(t,L)),.17f,.14f));}return d;}
static float chn(V p,V a,V b,float sag){V m=sub(b,a);float t=cl(dot(sub(p,a),m)/dot(m,m),0,1);V c=add(a,mul(m,t));c.y-=sag*4*t*(1-t);V q=sub(p,c);float dd=len(q);if(dd>1.5f)return dd-.6f;float s=t*len(m)/.85f;float f=s-floorf(s)-.5f;int o=(int)floorf(s)&1;V ax=norm(m),sd=norm(cross(ax,v(0,1,0))),up=cross(sd,ax);float al=f*.85f,x=dot(q,sd),y=dot(q,up);if(o){float z=x;x=y;y=z;}float qx=sqrtf(x*x+al*al*.45f)-.27f;return(sqrtf(qx*qx+y*y)-.10f)*.8f;}
static float gnd(float x,float z){return fbm(v(x*.06f,3,z*.06f),3)*2.2f-1.2f;}
// воїн зі спини
static float man(V p,float sd,int w){float d=ell(sub(p,v(0,1.18f,0)),v(.25f,.34f,.17f));d=smin(d,cap(p,v(-.11f,.85f,0),v(-.16f,0,.02f),.12f,.08f),.06f);d=smin(d,cap(p,v(.11f,.85f,0),v(.17f,0,-.05f),.12f,.08f),.06f);d=smin(d,ell(sub(p,v(0,1.42f,0)),v(.30f,.12f,.15f)),.05f);
 {float k=cl((1.05f-p.y)/.62f,0,1),a=atan2f(p.x,p.z);float r=sqrtf(p.x*p.x*.8f+p.z*p.z*1.5f)-.19f-k*.10f-sinf(a*8+sd)*.018f*k;float q=mx(r,mx(p.y-1.1f,.45f+ns(v(p.x*8,sd,p.z*8))*.08f-p.y));d=smin(d,q*.7f,.04f);}
 float hl=ell(sub(p,v(0,1.70f,0)),v(.125f,.155f,.14f));hl=smin(hl,cap(p,v(0,1.8f,0),v(0,1.98f,0),.05f,.012f),.03f);if(h1((int)sd+3)>.55f)hl=mn(hl,tor(sub(p,v(0,1.66f,0)),.15f,.02f));d=smin(d,hl,.02f);
 if(h1((int)sd+7)>.12f){V c=p;float k=cl((1.45f-c.y)/1.2f,0,1);float x=c.x/(.24f+k*.2f);float z=c.z+.16f+k*.12f+sinf(c.x*16+sd)*.03f*k;float q=mx(mx(fabsf(z)-.03f,fabsf(x)-1),mx(c.y-1.47f,.28f+ns(v(c.x*9,sd,0))*.16f-c.y));d=smin(d,q*.6f,.05f);}
 V hnd=v(.36f,1.18f,.14f);d=smin(d,cap(p,v(.27f,1.40f,0),hnd,.075f,.055f),.03f);d=smin(d,cap(p,v(-.27f,1.40f,0),v(-.38f,1.02f,.1f),.075f,.055f),.03f);
 V t=norm(v((h1((int)sd+5)-.5f)*.35f,1,(h1((int)sd+6)-.5f)*.3f));if(w==1){V a=sub(hnd,mul(t,1.1f)),e=add(hnd,mul(t,1.7f));d=mn(d,cap(p,a,e,.02f,.018f));d=mn(d,cap(p,e,add(e,mul(t,.34f)),.045f,.004f));}
 if(w==2){V e=add(hnd,mul(t,-1.15f));e.y=.05f;d=mn(d,cap(p,hnd,e,.03f,.02f));}
 if(h1((int)sd+8)>.5f){V s=rx(sub(p,v(-.42f,1.0f,.12f)),PI/2);d=mn(d,smax(cyl(s,.33f,.03f),len(sub(s,v(0,-.6f,0)))-.7f,.02f));}
 return d;}
static const float MP[13][5]={{-6.1f,6.2f,.2f,1,0},{-5.0f,7.4f,.1f,1,0},{-4.2f,5.6f,-.2f,2,0},{-3.1f,7.9f,.1f,1,0},{-2.4f,6.6f,0,1,0},{-1.2f,8.6f,.2f,1,0},{3.5f,7.0f,-.3f,1,0},{4.4f,8.4f,-.1f,2,0},{5.5f,6.4f,-.25f,1,0},{6.6f,7.7f,-.4f,1,0},{7.7f,6.8f,-.2f,2,0},{-7.4f,7.3f,.3f,1,0},{2.5f,9.6f,-.1f,1,0}};
static float rdg(float x,float z){return -.55f+.09f*fabsf(x)*.9f+fbm(v(x*.35f,1,z*.35f),4)*.55f-mx(z-8,0)*.35f;}
// прапор: тканина на косому древку, подерта знизу
static float flag(V p,V b,float h,float lean,float w,float sd,float*cloth){V t=norm(v(lean,1,.05f));float d=cap(p,b,add(b,mul(t,h)),.045f,.035f);V q=sub(p,add(b,mul(t,h*.96f)));float X=q.x*(w>0?1:-1),aw=fabsf(w);float dy=-q.y;float z=q.z+sinf(X*3.2f+sd-A*TAU)*.15f*X+sinf(X*7+dy*2-A*TAU*2)*.035f*X;dy+=sinf(X*4.1f+sd*2-A*TAU)*.07f*X;float hh=1.25f+ns(v(X*5,sd,2))*.45f-X*.22f+ns(v(X*17,sd,5))*.12f;float c=mx(fabsf(z)-.012f,mx(mx(-X-.02f,X-aw*(1+.12f*ns(v(dy*6,sd,9)))),mx(-dy-X*.10f,dy-hh)));V hq=v(X*2.4f,dy*2.4f,sd);float ho=ns(hq);c=mx(c,(ho-.70f)*.25f);*cloth=c*.5f;return d;}
static H map(V p){H h={1e9,0};if(G&1){god(p,&h);U(&h,spears(p),2);U(&h,gantl(toA(p))*GS*.85f,3);
  {V R=v(0,0,0);for(int s=-1;s<2;s+=2){V w=ry(v(s*4.6f,-1.35f+.25f*s,-.35f),-.30f);w=add(HD,mul(w,GS));U(&h,chn(p,w,v(HD.x+s*34,1,30),3.5f),4);U(&h,chn(p,w,v(HD.x+s*27,0,52),3),4);}}
  U(&h,chn(p,add(HD,v(0,-4.6f,-3.2f)),v(HD.x-13,0,27),2.5f),4);
  float g=(p.y-gnd(p.x,p.z)-mx(0,(p.z-90)*.1f))*.7f;U(&h,g,5);
  // військо в долині
  if(p.y<5&&p.z>13&&p.z<40){float cs=1.5f;int ci=(int)floorf(p.x/cs),cj=(int)floorf(p.z/cs);float dm=.8f;for(int i=0;i<4;i++){int a=ci+(i&1?(p.x/cs-ci>.5f?1:-1):0),b=cj+(i&2?(p.z/cs-cj>.5f?1:-1):0);if(h2(a,b)<.38f)continue;V c=v((a+.5f+(h2(a+9,b)-.5f)*.5f)*cs,0,(b+.5f+(h2(a,b+9)-.5f)*.5f)*cs);c.y=gnd(c.x,c.z);V q=sub(p,c);float bb=len(sub(q,v(0,1.3f,0)))-2.6f;if(bb>1){dm=mn(dm,bb+.8f);continue;}float e=ell(sub(q,v(0,.95f,0)),v(.33f,.95f,.25f));e=smin(e,len(sub(q,v(0,1.75f,0)))-.17f,.08f);if(h2(a+3,b+4)>.4f)e=mn(e,cap(q,v(.35f,.3f,0),v(.35f+(h2(a,b+2)-.5f)*.9f,3.5f,0),.028f,.024f));dm=mn(dm,e);}U(&h,dm*.8f,6);}else if(p.z<13&&p.z>10)U(&h,mx(13-p.z,.3f),6);}
 if(G&2){float r=(p.y-rdg(p.x,p.z))*.75f;if(p.z<14)U(&h,r,10);if(p.z<13&&p.y<6)for(int i=0;i<13;i++){V c=v(MP[i][0],0,MP[i][1]);c.y=rdg(c.x,c.z)-.03f;V q=sub(p,c);q.x+=.022f*sinf(A*TAU+i*1.9f)*q.y;q.z+=.015f*sinf(A*TAU+i*2.7f)*q.y;float b=len(sub(q,v(0,1.4f,0)))-2.1f;if(b>.8f){U(&h,b,11);continue;}U(&h,man(ry(q,MP[i][2]+PI),i*13+2,(int)MP[i][3])*.85f,11);}
  float c;U(&h,flag(p,v(-3.7f,-.4f,6.9f),4.9f,-.09f,1.7f,1.3f,&c),12);U(&h,c,13);U(&h,flag(p,v(6.1f,-.3f,7.2f),4.4f,.13f,1.5f,4.1f,&c),12);U(&h,c,13);U(&h,flag(p,v(-8.2f,0,8.8f),5.6f,.05f,1.6f,7.7f,&c),12);U(&h,c,13);}
 return h;}
static M mat(V p,V n,int id){M m={v(.05f,.045f,.04f),0,10,{0,0,0},0,0};float k=fbm(mul(p,1.7f),3);if(id==1){m.a=mixv(v(.055f,.05f,.038f),v(.09f,.085f,.05f),cl(k+.5f,0,1));m.sp=.05f;m.gl=12;}if(id==2||id==12)m.a=v(.08f,.055f,.035f);if(id==3)m.a=v(.10f,.08f,.055f);if(id==4){m.a=v(.05f,.05f,.05f);m.sp=.4f;m.gl=20;}if(id==5||id==10){m.a=mixv(v(.045f,.036f,.028f),v(.085f,.065f,.045f),cl(k*1.6f+.5f,0,1));}if(id==6||id==11){m.a=v(.05f,.045f,.045f);m.sp=.35f;m.gl=22;}if(id==13){m.a=v(.085f,.016f,.013f);m.tr=.42f;}return m;}
static V SD;static V sky(V d){float h=mx(d.y,-.05f);float s=mx(dot(d,SD),0);V c=mixv(v(.58f,.33f,.16f),v(.050f,.062f,.085f),ss(0,.62f,h+.05f));float cd=fbm(v(d.x*3.2f+d.y*2,d.y*8.5f,2.3f),5);c=mul(c,.72f+cd*1.15f);c=add(c,mul(v(1.f,.55f,.22f),powf(s,14)*.75f));c=add(c,mul(v(1.4f,1.0f,.55f),powf(s,220)*2.2f*ss(-.35f,.3f,cd+.15f)));return c;}
static float fog(V p){float h=mx(p.y+1,0);return (.0044f*expf(-h*.045f)+.016f*expf(-h*.42f)*ss(6,20,p.z))*(1+fbm(v(p.x*.05f,p.y*.09f,p.z*.05f),3)*1.5f);}
static void setup(void){C.ro=v(0,1.35f,-1.5f);C.ta=v(1.6f,5.2f,20);C.fov=1.03f;C.tmax=170;C.fogmax=120;C.steps=170;SD=norm(v(-.36f,.205f,1));
 C.nl=2;C.np=2;C.l[0]=(L){1,SD,.02f,mul(v(2.3f,1.25f,.55f),1.1f),0,1.0f};C.l[1]=(L){0,v(-2.6f,-.2f,4.4f),.35f,mul(v(1,.36f,.09f),2.2f),1,.4f};FOGA=v(.085f,.085f,.10f);C.giD=25;
 ginit(4);}
