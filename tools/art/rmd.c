// Той самий опис фігур, що в rm.c і rm3.c, але світло й матеріали в дусі Diablo 2 (як у d2/d2.h): приглушені кольори, важкі тіні, метал відбиває темну кімнату.
// Вмикає його змінна середовища D2=1 (див. rig.py).
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
typedef struct{float x,y,z;}V;
#define NM 96
typedef struct{int ty,g,m,op;V a,b,ax,u,v,n;float ra,rb,k,q,len,br;V bc;}P;
typedef struct{V c,c2;float ro,me,em,bt,ba,bs;}M;
static inline V v3(float x,float y,float z){V r={x,y,z};return r;}
static inline V add(V a,V b){return v3(a.x+b.x,a.y+b.y,a.z+b.z);}
static inline V sub(V a,V b){return v3(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline V mul(V a,float s){return v3(a.x*s,a.y*s,a.z*s);}
static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline V cross(V a,V b){return v3(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
static inline float len(V a){return sqrtf(dot(a,a));}
static inline V nrm(V a){float l=len(a);return l>1e-9f?mul(a,1/l):v3(0,0,1);}
static inline float cl(float x,float a,float b){return x<a?a:x>b?b:x;}
static inline float mixf(float a,float b,float t){return a+(b-a)*t;}
static inline float hs(int x,int y,int z){unsigned h=x*374761393u+y*668265263u+z*2147483647u;h=(h^(h>>13))*1274126177u;return((h^(h>>16))&0xffffff)/16777215.f;}
static float vn(V p){int x=floorf(p.x),y=floorf(p.y),z=floorf(p.z);float f=p.x-x,g=p.y-y,h=p.z-z;f=f*f*(3-2*f);g=g*g*(3-2*g);h=h*h*(3-2*h);
 #define H(a,b,c) hs(x+a,y+b,z+c)
 float r=mixf(mixf(mixf(H(0,0,0),H(1,0,0),f),mixf(H(0,1,0),H(1,1,0),f),g),mixf(mixf(H(0,0,1),H(1,0,1),f),mixf(H(0,1,1),H(1,1,1),f),g),h);return r;}
static float fb(V p){return vn(p)*.55f+vn(mul(p,2.1f))*.3f+vn(mul(p,4.3f))*.15f;}
static P pr[2048];static int np;static M mt[NM];static int nm;
typedef struct{int n;int id[2048];}L;
static inline V loc(const P*p,V q){V d=sub(q,p->a);return v3(dot(d,p->ax),dot(d,p->u),dot(d,p->v));}
static float bump(const M*m,V l){float s=m->bs;switch((int)m->bt){
 case 1:{V q=v3(l.x*s*.35f,l.y*s,l.z*s);float w=fb(v3(q.x*.7f,q.y*.7f,q.z*.7f));float r=fabsf(vn(v3(q.x,q.y+w*2,q.z+w*2))-.5f)*2;return(r-.4f);}      // кора
 case 2:{float a=fb(mul(l,s)),c=fabsf(vn(v3(l.x*s*.5f,l.y*s*.9f,l.z*s*.9f))-.5f);return(a-.5f)*.6f-(c<.035f?.9f:0);}                                        // кістка
 case 3:{float a=fb(mul(l,s*.6f));float c=vn(v3(l.x*s*3,l.y*s*.4f,l.z*s*.4f));return(a-.5f)*.7f-(c>.86f?.35f:0);}                                            // метал
 case 4:{return(vn(v3(l.x*s*.16f,l.y*s,l.z*s))-.5f)*1.1f+(fb(mul(l,s*1.6f))-.5f)*.5f;}                                                                      // тканина
 case 5:{float a=vn(mul(l,s));return(a-.5f)*1.2f+(vn(mul(l,s*2.6f))-.5f)*.5f;}                                                                              // плоть
 case 6:{return(fb(mul(l,s*1.8f))-.45f)*2.2f;}                                                                                                              // мох
 case 7:{V q=mul(l,s);float a=floorf(vn(mul(q,.6f))*5)/5;return(a-.5f)*1.2f;}                                                                              // кристал
 case 8:{return(vn(v3(l.x*s*.12f,l.y*s*1.6f,l.z*s*1.6f))-.5f)*1.6f;}                                                                                        // волосся
 }return 0;}
static inline float pd(const P*p,V q){ // відстань до зрізаного конуса, сплюснутого вздовж n
 V d=sub(q,p->a);
 if(p->ty==2){float h=dot(d,p->ax);V e=sub(d,mul(p->ax,h));float r=len(e)-p->ra;return sqrtf(r*r+h*h)-p->rb;}
 if(p->ty==3){ // брила: граний брус від a до b, півширини ra (вздовж n) і rb, q звужує кінець b, краї зрізані
  float h=dot(d,p->ax),t=p->len>1e-6f?cl(h/p->len,0,1):0,s=mixf(1,p->q,t);V w=cross(p->ax,p->n);float x=fabsf(dot(d,p->n)),y=fabsf(dot(d,w)),A=p->ra*s,B=p->rb*s,z=fabsf(h-p->len*.5f)-p->len*.5f;
  float g=fmaxf(fmaxf(x-A,y-B),fmaxf(z,(x+y-(A+B)*.80f)*.7071f));return g*(p->q<.6f?.80f:.95f);}
 if(p->q<.999f){float e=dot(d,p->n);d=add(d,mul(p->n,e*(1/p->q-1)));}
 float t=p->len>1e-6f?cl(dot(d,p->ax)/p->len,0,1):0;V e=sub(d,mul(p->ax,t*p->len));float r=len(e)-mixf(p->ra,p->rb,t);if(p->q<.999f){float L=len(e)+1e-6f,en=dot(e,p->n),g2=1+(en*en)/(L*L)*(1/(p->q*p->q)-1);return r/sqrtf(g2);}return r;}
static float map(const L*l,V q,int*mi,int full){float best=1e9;int bm=-1,cg=-999;float gd=1e9;int gm=-1;
 #define END if(gd<best){best=gd;bm=gm;}
 for(int i=0;i<l->n;i++){const P*p=&pr[l->id[i]];if(p->g!=cg){END;cg=p->g;gd=1e9;gm=-1;}
  V dc=sub(q,p->bc);float bd=len(dc)-p->br;if(p->op==0&&bd>gd+p->k&&bd>.02f)continue;if(p->op==0&&bd>best+.12f&&bd>.12f){continue;}
  float d=pd(p,q);
  if(p->op==0){if(full&&d<.07f&&mt[p->m].ba>0)d-=bump(&mt[p->m],loc(p,q))*mt[p->m].ba;float k=p->k;if(k>1e-5f&&gd<1e8){float h=fmaxf(k-fabsf(gd-d),0)/k;float mn=gd<d?gd:d;if(d<gd)gm=l->id[i];gd=mn-h*h*k*.25f;}else if(d<gd){gd=d;gm=l->id[i];}}
  else{float k=p->k;float dd=-d;float h=k>1e-5f?fmaxf(k-fabsf(gd-dd),0)/k:0;float mx=gd>dd?gd:dd;if(dd>gd&&p->m>=0)gm=l->id[i];gd=mx+h*h*k*.25f;}
 }END;if(mi)*mi=bm;return best;}
static V V_dir,V_r,V_u;static float SC,OX,OY;static int W,Hh;
static V LG[64];static V LC[64];static float LR[64];static int nl;
static inline float sstep(float a,float b,float x){float k=cl((x-a)/(b-a),0,1);return k*k*(3-2*k);}
static inline float tone(float x){x=powf(fmaxf(x,0),1.16f)*1.12f;x=x*(1+x*.12f)/(1+x*.62f);return cl(powf(fmaxf(x,0),1/2.2f),0,1)*255;}
int main(int c,char**v){ // stdin: багато кадрів; stdout: RGBA float->u8 кожного
 int SS=atoi(v[1]);if(SS<3)SS=3;char tag[8];
 while(scanf("%7s",tag)==1){if(tag[0]=='Q')break;float yaw,z;int el;
  if(scanf("%d %d %f %f %f %f %f %d %d",&W,&Hh,&OX,&OY,&SC,&yaw,&z,&nm,&np)!=9)return 1;
  for(int i=0;i<nm;i++){M*m=&mt[i];if(scanf("%f %f %f %f %f %f %f %f %f %f %f %f",&m->c.x,&m->c.y,&m->c.z,&m->c2.x,&m->c2.y,&m->c2.z,&m->ro,&m->me,&m->em,&m->bt,&m->ba,&m->bs)!=12)return 2;}
  nl=0;for(int i=0;i<np;i++){P*p=&pr[i];if(scanf("%d %d %d %d %f %f %f %f %f %f %f %f %f %f %f %f %f",&p->ty,&p->g,&p->m,&p->op,&p->a.x,&p->a.y,&p->a.z,&p->b.x,&p->b.y,&p->b.z,&p->ra,&p->rb,&p->k,&p->q,&p->n.x,&p->n.y,&p->n.z)!=17)return 3;
   V d=sub(p->b,p->a);p->len=len(d);p->ax=p->len>1e-6f?mul(d,1/p->len):v3(0,0,1);if(p->ty==2)p->ax=nrm(p->n);p->n=nrm(p->n);V h=fabsf(p->ax.z)<.9f?v3(0,0,1):v3(1,0,0);p->u=nrm(cross(h,p->ax));p->v=cross(p->ax,p->u);
   if(p->ty==3){p->n=nrm(sub(p->n,mul(p->ax,dot(p->n,p->ax))));p->bc=mul(add(p->a,p->b),.5f);p->br=sqrtf(p->len*p->len*.25f+p->ra*p->ra+p->rb*p->rb);}else if(p->ty==2){p->bc=p->a;p->br=p->ra+p->rb;}else{p->bc=mul(add(p->a,p->b),.5f);p->br=p->len*.5f+fmaxf(p->ra,p->rb);}p->br+=mt[p->m<0?0:p->m].ba*1.2f;
   if(p->op==0&&mt[p->m].em>.01f&&nl<64){LG[nl]=p->bc;{float w=fmaxf(p->ra,p->rb)/.075f;w=fminf(w*w,1.2f);LC[nl]=mul(mt[p->m].c,mt[p->m].em*w);}LR[nl]=p->br;nl++;}}
  {float tot=0;for(int i=0;i<nl;i++)tot+=fmaxf(LC[i].x,fmaxf(LC[i].y,LC[i].z));float q=tot>1.1f?1.1f*powf(tot/1.1f,.35f)/tot:1;for(int i=0;i<nl;i++)LC[i]=mul(LC[i],q);}
  float cy=cosf(yaw),sy=sinf(yaw);
  // екран: X=ox+(-x*sy+y*cy)*k ; Y=oy+((x*cy+y*sy)*.5-z*.87)*k ; глибина=(x*cy+y*sy)*.87+z*.5
  V_r=v3(-sy,cy,0);V_dir=v3(cy*.867f,sy*.867f,.4985f);V_u=v3(-cy*.4985f,-sy*.4985f,.867f);
  V key=nrm(add(add(mul(V_r,-.52f),mul(V_u,.60f)),mul(V_dir,.60f))),rim=nrm(add(add(mul(V_r,.8f),mul(V_u,.35f)),mul(V_dir,-.42f)));
  int TS=8,tw=(W+TS-1)/TS,th=(Hh+TS-1)/TS;unsigned char*o=calloc(W*Hh,4);static L tl,sl;
  static float px[2048],py[2048],pz[2048],prd[2048];for(int i=0;i<np;i++){px[i]=OX+dot(pr[i].bc,V_r)*SC;py[i]=OY-dot(pr[i].bc,V_u)*SC;pz[i]=dot(pr[i].bc,V_dir);prd[i]=pr[i].br*SC;}
  float*acc=calloc(W*Hh*4,sizeof(float));
  for(int ty=0;ty<th;ty++)for(int tx=0;tx<tw;tx++){float cx=(tx+.5f)*TS,cyy=(ty+.5f)*TS,rr=TS*.72f+3+SC*.17f;tl.n=0;float zt=-1e9;int any=0;for(int i=0;i<np;i++){float dx=px[i]-cx,dy=py[i]-cyy,R=prd[i]+rr;if(dx*dx+dy*dy<R*R){if(pr[i].ty<2&&pr[i].q>.999f){ // точніше: відрізок проти клітинки
       float ax=OX+dot(pr[i].a,V_r)*SC,ay=OY-dot(pr[i].a,V_u)*SC,bx=OX+dot(pr[i].b,V_r)*SC,by=OY-dot(pr[i].b,V_u)*SC,ex=bx-ax,ey=by-ay,t=cl(((cx-ax)*ex+(cyy-ay)*ey)/(ex*ex+ey*ey+1e-6f),0,1),qx=cx-ax-ex*t,qy=cyy-ay-ey*t,RR=(fmaxf(pr[i].ra,pr[i].rb)+pr[i].k*.3f+.03f)*SC+rr;if(qx*qx+qy*qy>RR*RR)continue;}
      tl.id[tl.n++]=i;if(pr[i].op==0){any=1;float zz=pz[i]+pr[i].br;if(zz>zt)zt=zz;}}}
   if(!any)continue;
   for(int y=ty*TS;y<(ty+1)*TS&&y<Hh;y++)for(int x=tx*TS;x<(tx+1)*TS&&x<W;x++)for(int s=0;s<SS*SS;s++){float fx=x+(s%SS+.5f)/SS,fy=y+(s/SS+.5f)/SS;V o0=add(add(mul(V_r,(fx-OX)/SC),mul(V_u,(OY-fy)/SC)),mul(V_dir,zt+.05f));float t=0;int mi=-1,hit=0;
     for(int i=0;i<130;i++){V q=sub(o0,mul(V_dir,t));float d=map(&tl,q,&mi,1);if(d<.0022f){hit=1;break;}t+=d*.72f;if(t>5.6f)break;}
     if(!hit||mi<0)continue;V q=sub(o0,mul(V_dir,t));const P*p=&pr[mi];const M*m=&mt[p->m];float e=.006f;
     V n=nrm(v3(map(&tl,v3(q.x+e,q.y,q.z),0,1)-map(&tl,v3(q.x-e,q.y,q.z),0,1),map(&tl,v3(q.x,q.y+e,q.z),0,1)-map(&tl,v3(q.x,q.y-e,q.z),0,1),map(&tl,v3(q.x,q.y,q.z+e),0,1)-map(&tl,v3(q.x,q.y,q.z-e),0,1)));
     // фактура ламає нормаль: дерево, камінь, шкіра, іржа
     V l=loc(p,q);int bt=(int)m->bt,em=m->em>0;float me=m->me;float gb=em?0:bt==7?.05f:me>.5f?.10f:bt==8||bt==4?.30f:.42f;
     if(gb>0){float s1=bt==1||bt==8?9.f:13.f;V k=mul(l,s1);if(bt==1||bt==8||bt==4)k.x*=.22f;float a0=fb(k),h=.35f;V g=v3(fb(v3(k.x+h,k.y,k.z))-a0,fb(v3(k.x,k.y+h,k.z))-a0,fb(v3(k.x,k.y,k.z+h))-a0);V G=add(add(mul(p->ax,g.x),mul(p->u,g.y)),mul(p->v,g.z));G=sub(G,mul(n,dot(G,n)));n=nrm(sub(n,mul(G,gb/h*2.2f)));}
     float ao=0,w=1;for(int i=1;i<=5;i++){float h=.030f*i*i*.55f+.012f;ao+=(h-map(&tl,add(q,mul(n,h)),0,0))*w;w*=.74f;}ao=cl(1-ao*2.3f,0.10f,1);
     float sh=1;{V b=add(q,mul(n,.02f)),K=nrm(add(key,mul(v3(hs(x*3+s,y,1)-.5f,hs(x,y*3+s,2)-.5f,hs(x+s,y,3)-.5f),.26f)));float tt=.03f;for(int i=0;i<18;i++){float d=1e9;V qq=add(b,mul(K,tt));for(int j=0;j<np;j++){if(pr[j].op)continue;V dc=sub(qq,pr[j].bc);float bd=len(dc)-pr[j].br;if(bd>d)continue;float dd=bd>.25f?bd:pd(&pr[j],qq);if(dd<d)d=dd;}if(d<.004f){sh=0;break;}tt+=cl(d,.03f,.25f);if(tt>2.2f)break;}}
     float f0=fb(mul(l,6))-.5f,f1=fb(mul(l,17))-.5f,g0=fb(add(mul(q,1.7f),v3(9,3,5)))-.5f,st=fb(v3(l.x*2.2f+p->bc.x*7,l.y*21,l.z*21))-.5f;V al=v3(mixf(m->c.x,m->c2.x,cl(.5f+f0*1.6f,0,1)),mixf(m->c.y,m->c2.y,cl(.5f+f0*1.6f,0,1)),mixf(m->c.z,m->c2.z,cl(.5f+f0*1.6f,0,1)));
     if(!em&&al.y>al.x&&al.y>al.z){float k=cl((al.y-fmaxf(al.x,al.z))*5,0,1);al=v3(al.x*(1-.18f*k)+al.y*.10f*k,al.y*(1-.36f*k),al.z*(1-.35f*k));}
     float lu=al.x*.3f+al.y*.59f+al.z*.11f,sat=em?.80f:me>.5f?.66f:.50f;al=v3(lu*1.02f+(al.x-lu*1.02f)*sat,lu+(al.y-lu)*sat,lu*.95f+(al.z-lu*.95f)*sat);al=v3(powf(al.x,2.2f),powf(al.y,2.2f),powf(al.z,2.2f));
     {float M_=fmaxf(al.x,fmaxf(al.y,al.z));if(!em&&M_>.20f)al=mul(al,(.20f+.20f*(M_-.20f))/M_);if(!em)al=mul(al,1+1.1f*expf(-M_*16));}
     if(!em){float v=1+f1*.75f+g0*.65f;if(bt==1||bt==8)v+=st*1.5f;else if(bt==4)v+=st*.5f;else if(bt==2)v+=f0*.5f;al=mul(al,cl(v,.25f,1.8f)*1.12f);
      if(me>.5f){float r=cl((g0+f0*.6f-.05f)*5,0,1);al=v3(al.x*(1-.30f*r),al.y*(1-.45f*r),al.z*(1-.58f*r));me*=1-.4f*r;}
      if(np<400&&q.z<.30f){float d=.55f*(1-cl(q.z/.30f,0,1));al=v3(al.x*(1-d*.5f),al.y*(1-d*.55f),al.z*(1-d*.62f));}}
     float nk=fmaxf(dot(n,key),0),up=.62f+.38f*dot(n,V_u),k=nk*sh*2.1f,am=ao*up*.80f;
     V C=v3(al.x*(1.06f*k*(1-me*.8f)+.86f*am*(1-me*.62f)),al.y*(k*(1-me*.8f)+.94f*am*(1-me*.62f)),al.z*(.90f*k*(1-me*.8f)+1.10f*am*(1-me*.62f)));
     V rf=sub(mul(n,2*dot(n,V_dir)),V_dir);V e_=v3(dot(rf,V_r)+(hs(x,y,s+7)-.5f)*.3f,-dot(rf,V_u)+(hs(x,y,s+9)-.5f)*.3f,dot(rf,V_dir));e_=nrm(e_);
     if(me>.05f){float kk=fmaxf(dot(e_,nrm(v3(-.5f,-.62f,.6f))),0),S1=.05f+.42f*sstep(.55f,.9f,kk)+1.9f*sstep(.88f,.985f,kk)+.40f*sstep(.82f,.97f,fmaxf(dot(e_,nrm(v3(.8f,.1f,.45f))),0))+.13f*sstep(-.1f,.7f,-e_.y);C=add(C,mul(al,S1*me*1.35f*(.35f+.65f*ao)*(.55f+.45f*sh)));}
     {float kk=fmaxf(dot(e_,v3(dot(key,V_r),-dot(key,V_u),dot(key,V_dir))),0),gl=mixf(60,8,m->ro),sp=(me>.5f?1.f:bt==7?.85f:bt==5?.30f:.10f)*(1.1f-m->ro)*powf(kk,gl)*sh;C=add(C,mul(me>.5f?add(mul(al,.5f),v3(.5f,.5f,.5f)):v3(1,.96f,.9f),sp));}
     if(bt==7){float fr=1-fmaxf(dot(n,V_dir),0);C=add(C,mul(al,.35f+.5f*fr));}
     for(int i=0;i<nl;i++){V d=sub(LG[i],q);float ds=len(d);float at=.014f/(.012f+ds*ds)*(.25f+.75f*fmaxf(dot(n,mul(d,1/(ds+1e-5f))),0));V c=v3(LC[i].x*LC[i].x,LC[i].y*LC[i].y,LC[i].z*LC[i].z);C=add(C,v3(c.x*at*(al.x*.9f+.05f),c.y*at*(al.y*.9f+.05f),c.z*at*(al.z*.9f+.05f)));}
     if(em){float f=cl(dot(n,V_dir),0,1),q_=cl(m->em,0,1);V ec=mul(al,(.45f+.85f*f)*(1+f0*1.1f));ec=add(ec,mul(v3(1,1,1),powf(f,4)*.22f*q_));C=v3(mixf(C.x,ec.x,q_),mixf(C.y,ec.y,q_),mixf(C.z,ec.z,q_));}
     float*A=acc+(y*W+x)*4;A[0]+=fminf(C.x,4);A[1]+=fminf(C.y,4);A[2]+=fminf(C.z,4);A[3]+=1;}}
  int S2=SS*SS;for(int i=0;i<W*Hh;i++){float a=acc[i*4+3];if(a*2<S2)continue;for(int k=0;k<3;k++)o[i*4+k]=tone(acc[i*4+k]/a);o[i*4+3]=255;}
  fwrite(o,4,W*Hh,stdout);fflush(stdout);free(o);free(acc);}
 return 0;}
