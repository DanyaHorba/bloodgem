// Трон короля: темно-червоний камінь, ребра велетня замість спинки, черепи на підлокітниках, три сходинки.
// Живе в тій самій системі, що й король (він дивиться в -z), y=0 це верх помосту, де стоять його лапи.
enum{TST=40,TBN,TIR,TSK,TSEAT,TDAIS};static int KING=1,PART=0;static float GLD=0,RED=0;
static V RB[14][5];static float RQ[14];static int nRB;
static void tinit(void){KING=getenv("KING")?atoi(getenv("KING")):1;PART=getenv("PART")?atoi(getenv("PART")):0;GLD=getenv("GLD")?atof(getenv("GLD")):0;RED=getenv("RED")?atof(getenv("RED")):0;
 nRB=0;for(int i=0;i<2;i++){float s=i?-1:1;for(int j=0;j<5;j++){float y=1.65f+.70f*j,o=.80f-.07f*j;V a=v(s*1.80f,y,1.15f);V*r=RB[nRB];r[0]=a;r[1]=add(a,v(s*(.62f+.05f*j),.22f,.10f));r[2]=add(a,v(s*(1.06f+.04f*j),.62f+.05f*j,-.20f));r[3]=add(a,v(s*(1.10f-.02f*j),1.10f+.08f*j,-.66f*o-.1f));r[4]=add(a,v(s*(.86f-.05f*j),1.52f+.10f*j,-1.06f*o));RQ[nRB]=.200f-.014f*j;nRB++;}}}
static float skul(V q){q.x=fabsf(q.x);float d=ell(q,v(.30f,.30f,.34f));d=smin(d,box(sub(q,v(0,-.24f,-.16f)),v(.13f,.12f,.13f))-.05f,.10f);d=smax(d,-(len(sub(q,v(.125f,-.02f,-.32f)))-.105f),.03f);d=smax(d,-(mx(fabsf(q.x)*1.6f+fabsf(q.y+.17f),fabsf(q.z+.36f)-.1f)-.07f),.02f);return d;}
// 4 уламки спинки (PART 2..5) і решта (PART 1), 0 усе разом. Лінія зламу нерівна
static int prt(V p){float n=ns(v(p.x*1.7f,p.y*1.7f,3))*.42f+ns(v(p.x*5,p.y*5,9))*.10f;if(p.y<1.35f+n*.6f||(p.z<.62f&&p.y<1.75f))return 1;float y=p.y-(p.x*.55f+n);return y>3.70f?(p.x+n>.05f?3:2):(p.x+n*1.3f>-.25f?5:4);}
static void throne(V p,K*k){
 float B=len(sub(p,v(0,1.9f,.5f)))-5.8f;if(B>.6f){UU(B,TST,p);return;}K z={1e9f,0,{0,0,0}};K*k0=k;k=&z;
 V q=v(fabsf(p.x),p.y,p.z);float g=ns(mul(p,2.1f))*.045f+ns(mul(p,6.5f))*.014f;
 // спинка: плита, що звужується донизу, з вирізаною аркою
 {float w=1.22f+.19f*p.y-.018f*p.y*p.y,tp=5.15f-.50f*q.x-.55f*fabsf(sinf(q.x*2.6f))*.5f;V b=sub(p,v(0,0,1.18f+.05f*(p.y-1)));float d=mx(mx(q.x-w,fabsf(b.z)-.20f),mx(p.y-tp,-.4f-p.y));d=smax(d,-mx(mx(fabsf(q.x-.0f)-(.80f+.06f*p.y),p.y-4.30f+q.x*q.x*.9f),-(b.z+.10f)),.03f);
  for(int j=0;j<3;j++){float X=.26f+.30f*j;float rr=len(v(q.x-X,0,b.z+.08f))-.055f;d=mn(d,mx(rr,mx(p.y-4.05f+X*X*.9f,.9f-p.y)));}
  UU((d+g)*.75f,TST,p);
  // залізна оправа по краю
  float e=mx(fabsf(q.x-w+.02f)-.075f,mx(fabsf(b.z)-.27f,mx(p.y-tp-.02f,-p.y)));UU(e*.75f,TIR,p);
  // ікла-шпилі вгорі
  for(int j=0;j<4;j++){float X=.0f+.50f*j;float hh=1.55f-.26f*j;V a=v(X,4.95f-.42f*X,1.40f),c=v(X*1.18f,4.95f-.42f*X+hh,1.52f);UU(cap(q,a,c,.175f-.012f*j,.014f)*.9f,TIR,sub(q,a));}
 }
 // камінь у спинці: око замка
 {V c=sub(p,v(0,4.72f,1.02f));float r=len(v(c.x,c.y,0));UU(mx(fabsf(r-.30f)-.075f,fabsf(c.z)-.11f)*.9f,TIR,c);UU(ell(c,v(.25f,.25f,.12f)),TSEAT+0,c);}
 // ребра
 for(int i=0;i<nRB;i++){V*r=RB[i];if(len(sub(p,r[2]))-1.7f>k->d)continue;float d=1e9f,Q=RQ[i];for(int j=0;j<4;j++)d=mn(d,cap(p,r[j],r[j+1],Q*(1-.21f*j),Q*(1-.21f*(j+1))+.004f));d+=ns(mul(p,7))*.012f;UU(d*.85f,TBN,sub(p,r[0]));}
 // хребет угорі по боках: кістяні вузли
 for(int j=0;j<6;j++){V c=sub(q,v(1.66f+.045f*j,1.30f+.70f*j,1.20f));if(j<5)UU((ell(c,v(.24f,.20f,.28f))+ns(mul(p,8))*.02f)*.8f,TBN,c);}
 // сидіння й підлокітники
 {V c=sub(p,v(0,.42f,.30f));UU((box(c,v(1.22f,.42f,.86f))-.05f+g)*.85f,TST,p);V c2=sub(p,v(0,.90f,.28f));UU((box(c2,v(1.02f,.05f,.74f))-.05f+ns(mul(p,9))*.012f)*.85f,TSEAT,p);
  V a=sub(q,v(1.50f,.62f,.16f));float d=box(a,v(.20f,.62f,.98f))-.04f;d=smax(d,-(box(sub(q,v(1.74f,.56f,.16f)),v(.08f,.34f,.66f))-.02f),.02f);UU((d+g)*.85f,TST,p);
  V t=sub(q,v(1.50f,1.28f,.10f));UU((box(t,v(.26f,.055f,1.06f))-.03f)*.9f,TIR,p);
  V s=sub(q,v(1.50f,1.06f,-1.02f));float sd=len(s)<1.f?skul(mul(s,1/1.05f))*.9f:len(s)-.6f;UU(sd,TSK,s);}
 // поміст: три сходинки, край побитий
 if(PART<2)for(int j=0;j<3;j++){float hx=2.46f+.34f*j,hz=1.98f+.34f*j,y0=-.10f-.20f*j;V c=sub(p,v(0,y0,-.12f));float ch=ns(v(p.x*2.3f,j*4.f,p.z*2.3f));float d=box(v(c.x,c.y,c.z),v(hx-mx(0,ch)*.10f,.10f,hz-mx(0,ch)*.10f))-.02f;d=mx(d,(fabsf(c.x)+fabsf(c.z)-(hx+hz)*.86f)*.707f);UU((d+ns(mul(p,5.5f))*.018f)*.8f,TDAIS,p);}
 k=k0;if(PART){int a=prt(p);if(a!=PART){float d=mx(z.d,.02f);if(d<k->d){k->d=d*.6f;k->id=z.id;k->q=z.q;}return;}}
 if(z.d<k->d)*k=z;}
