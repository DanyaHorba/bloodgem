// Частини комплектів героїв (src/sets.js). B: номер, комплект*4 + частина; розмір каже вид s23, s22, s21, s11. Кожна намальована окремо.
// Свої матеріали: id 1000 і далі (smat). CLO, CL2, GEMC для кожної речі лежать у SC.
enum{WFUR=1000,GFUR,BFUR,ORB3,LINEN,THREAD,BRONZE,FEATH,WAX,FLAME,BSTEEL,BLUES,COPPER,DBONE,HORN,IRON,PATCH,CLOUD,GILT,SKIN};
static M smat(int k,V p,V n){M m;memset(&m,0,sizeof m);m.bs=1;V q=mul(p,TS);float f=fbm(q,4),g=fbm(mul(q,.22f),3);
 switch(k+1000){
 case WFUR:case GFUR:case BFUR:{V w=v(q.x*2.2f,q.y*.5f,q.z*2.2f);float r=fbm(w,4);float l=cl(.5f+r*1.5f+g*.4f,0,1);m.c=k==0?mixv(rgb(112,98,78),rgb(206,194,168),l):k==1?mixv(rgb(48,46,46),rgb(134,128,120),l):mixv(rgb(26,22,20),rgb(82,68,56),l);m.bump=1.5f;m.sp=.05f;m.gl=8;}break;
 case ORB3:{V o=sub(p,v(28,23,0));float a=atan2f(o.y,o.x)+l2(o.x,o.y)*.16f+f*1.1f;float u=a/TAU*3;u-=floorf(u/3)*3;V A=rgb(146,66,34),I=rgb(74,104,128),S_=rgb(82,70,108);float t=u-floorf(u);int i=(int)u%3;V c[3]={A,I,S_};float e=ss(.72f,1,t);m.c=mixv(c[i],c[(i+1)%3],e);m.e=mul(m.c,.12f+.8f*ss(.08f,.36f,f));m.sp=1.5f;m.gl=80;}break;
 case LINEN:m.c=mixv(rgb(148,134,106),rgb(214,202,172),cl(.5f+f*1.1f+g*.5f,0,1));m.bump=.35f;break;
 case THREAD:m.c=mixv(rgb(96,12,14),rgb(178,32,28),cl(.5f+f*1.2f,0,1));m.bump=.3f;m.sp=.15f;m.gl=14;break;
 case BRONZE:m.c=mixv(rgb(104,68,34),rgb(176,124,66),cl(.5f+f+g*.5f,0,1));m.met=.85f;m.sp=1;m.gl=40;m.bump=.14f;{float r=ss(.08f,.32f,g+f*.35f);m.c=mixv(m.c,rgb(62,92,74),r*.5f);m.met*=1-r*.45f;}break;
 case FEATH:{m.c=mixv(rgb(120,118,114),rgb(222,218,208),cl(.6f+f*.9f,0,1));m.bump=.3f;}break;
 case WAX:m.c=mixv(rgb(166,146,104),rgb(224,208,164),cl(.6f+f,0,1));m.sp=.45f;m.gl=24;m.bump=.1f;break;
 case FLAME:{float k=cl((p.y+2)/9,0,1);m.c=rgb(255,150,50);m.e=mixv(v(1.5f,.34f,.04f),v(2.2f,1.5f,.55f),k);}break;
 case BSTEEL:m.c=mixv(rgb(28,28,32),rgb(66,64,70),.5f+f);m.met=.85f;m.sp=1.1f;m.gl=50;m.bump=.12f;break;
 case BLUES:m.c=mixv(rgb(62,84,118),rgb(116,146,186),.5f+f);m.met=.9f;m.sp=1.1f;m.gl=56;m.bump=.1f;break;
 case COPPER:m.c=mixv(rgb(124,58,34),rgb(196,108,66),.5f+f);m.met=.9f;m.sp=1;m.gl=46;m.bump=.1f;break;
 case DBONE:m.c=mixv(rgb(72,56,40),rgb(156,134,98),cl(.5f+f*1.1f+g*.6f,0,1));m.sp=.2f;m.gl=16;m.bump=.35f;break;
 case HORN:m.c=mixv(rgb(34,28,24),rgb(104,88,70),cl(.5f+fbm(v(q.x,q.y*.3f,q.z),3)*1.7f,0,1));m.sp=.5f;m.gl=26;m.bump=.2f;break;
 case IRON:m.c=mixv(rgb(62,58,56),rgb(118,110,104),cl(.5f+f*1.2f,0,1));m.met=.65f;m.sp=.6f;m.gl=22;m.bump=.4f;{float r=ss(.05f,.3f,g+f*.5f);m.c=mixv(m.c,rgb(104,60,34),r*.55f);m.met*=1-r*.5f;}break;
 case PATCH:m.c=mixv(rgb(104,72,44),rgb(168,126,82),cl(.5f+f*1.1f,0,1));m.bump=.6f;break;
 case CLOUD:m.c=mixv(rgb(58,62,80),rgb(138,146,170),cl(.5f+f*1.3f+g*.5f,0,1));m.bump=.8f;break;
 case GILT:m.c=mixv(rgb(180,130,48),rgb(240,198,106),.5f+f);m.met=.95f;m.sp=1.2f;m.gl=60;m.bump=.08f;break;
 case SKIN:m.c=mixv(rgb(142,92,64),rgb(204,150,112),cl(.5f+f+g*.4f,0,1));m.sp=.2f;m.gl=14;m.bump=.15f;break;}
 return m;}
// дрібні деталі
static void notch(V p,H*h,float x,float y,float z,float L,float a){V q=rZ(sub(p,v(x,y,z)),a);U(h,cap(q,v(-L,0,0),v(L,0,0),.62f,.35f),RED);}
static void feather(V p,H*h,V a,V b,float w,int id){V ab=sub(b,a);float L=len(ab);V u=mul(ab,1/L),s=norm(cross(u,v(0,0,1))),q=sub(p,a);float t=dot(q,u)/L,x=dot(q,s),z=dot(sub(q,mul(u,dot(q,u))),cross(s,u));float W_=w*powf(cl(t*3,0,1),.6f)*powf(cl(1.02f-t,0,1),.42f);float d=mx(fabsf(x)-W_,mx(fabsf(z)-.35f+.14f*fabsf(x)/w,mx(-t,t-1)*L));d+=.16f*fabsf(sinf((t*L+fabsf(x)*1.1f)*2.1f));U(h,d*.6f,id);U(h,cap(p,a,sub(b,mul(u,L*.12f)),.42f,.16f),BONE);}
static void fang(V p,H*h,V a,V c,V b,float r,int id){V m1=mixv(a,c,.5f);(void)m1;V o=a;for(int i=1;i<=5;i++){float t=i/5.f,t0=(i-1)/5.f;V z=add(add(mul(a,(1-t)*(1-t)),mul(c,2*t*(1-t))),mul(b,t*t));U(h,cap(p,o,z,r*(1-t0*.92f),r*(1-t*.92f))*.9f,id);o=z;}}
static void chain(V p,H*h,float x0,float y0,float x1,float y1,float sag,float z,int n,int id){for(int i=0;i<n;i++){float t=(i+.5f)/n,x=mix(x0,x1,t),y=mix(y0,y1,t)+sag*4*t*(1-t);float dy=(y1-y0)+sag*4*(1-2*t),dx=x1-x0;V q=rZ(sub(p,v(x,y,z)),-atan2f(dy,dx));if(i&1)q=rX(q,1.3f);q.x*=.7f;U(h,tor(q,1.35f,.48f)*.8f,id);}}
static void cord(V p,H*h,float cx,float top,float w,float y1,int id){V m=v(cx+fabsf(p.x-cx),p.y,p.z);float D=L2("M14 1.6Q23 2.4 22.4 10Q21 14 15.6 16.4",14+(m.x-cx)*8.4f/w,(p.y-top)*14.8f/(y1-top)+1.6f);U(h,(l2(D*w/8.4f,p.z+1)-.85f-.22f*sinf(p.y*2.2f+p.x))*.7f,id);}
/* ---- 0: Варвар, «Кривавий карб» ---- */
static void s_bar_ar(V p,H*h){V m=flip(p,56);float w=28-m.x;
  // кожух без рукавів: хутром назовні по краях, шкіра посередині
  float D=F2("M17 13Q22 10 28 18Q34 10 39 13L49 21Q50 28 45 32Q42 44 45 58L48 77Q38 82 30 79L28 74 26 79Q18 82 8 77L11 58Q14 44 11 32Q6 28 7 21z",p.x,p.y);float d=pil(D,p.z,13,11)+folds(p,28,46,6.4f,1.1f);d=mx(d,-(fabsf(p.x-28)-.55f-.03f*mx(0,p.y-46)+(p.y<20)*3));U(h,d*.8f,PATCH);
  float e=d-1.7f+.9f*ns(mul(p,.55f));U(h,mx(e,fabsf(D+1.2f)-2.3f)*.6f,WFUR);U(h,mx(e-.3f,fabsf(p.x-28)-2.5f-.03f*mx(0,p.y-46))*.6f,WFUR);U(h,mx(e-.5f,fabsf(p.y-73)-3.6f)*.6f,WFUR);
  // карби: чотири риски й п'ята навскіс
  float z=10.7f;for(int s=0;s<2;s++)for(int r=0;r<3;r++){float X=s?35.4f:13.4f,Y=29+r*10.6f;if(s&&r==2)continue;for(int i=0;i<4;i++)U(h,cap(p,v(X+i*2.4f,Y,z-(s?i:3-i)*.55f),v(X+i*2.4f-.5f,Y+6,z-(s?i:3-i)*.55f),.65f,.4f),RED);U(h,cap(p,v(X-1.4f,Y+5,z+.2f),v(X+8.6f,Y+1,z+.2f),.6f,.4f),RED);}
  for(int i=0;i<3;i++){float y=25+i*10;U(h,cap(p,v(24.4f,y,12.6f),v(31.6f,y+.8f,12.6f),1.35f,1.1f),BONE);U(h,cap(p,v(22,y+.4f,11.6f),v(34,y+.4f,11.6f),.5f,.5f),DLEA);}
  {V q=rZ(sub(m,v(10.4f,19.4f,3)),.5f);U(h,mx(ell(q,v(9.4f,6,7.4f)),-ell(sub(q,v(0,3.2f,0)),v(8.4f,5.2f,6.8f)))*.7f,IRON);for(int i=-1;i<2;i++)ball(q,h,i*4.8f,-1.6f+abs(i)*1.2f,6.4f-abs(i)*1.6f,1.1f,IRON);}(void)w;}
static void s_bar_gl(V p,H*h){for(int k=0;k<2;k++){V q=rZ(sub(p,k?v(38.2f,29.4f,5):v(16.8f,26.6f,-3)),k?-.2f:.2f);if(!k)q.x=-q.x;
   float t=cl((q.y-1)/22,0,1),r=mix(6.6f,10,t);V c=v(q.x,q.y-12.4f,q.z);float d=mx(l2(c.x,c.z*1.25f)-r,fabsf(c.y)-11)*.72f-.3f;U(h,d,LEA);
   U(h,mx(d-1.6f+.8f*ns(mul(p,.6f)),fabsf(q.y-20.6f)-3)*.6f,WFUR);for(int i=0;i<2;i++)U(h,mx(d-.8f,fabsf(q.y-5.4f-i*6.4f)-1.7f)*.7f,IRON);
   for(int i=0;i<5;i++){float X=-4+i*2;if(i<4)U(h,cap(q,v(X,8.4f,r/1.25f),v(X-.4f,11.8f,r/1.25f+.4f),.6f,.4f),RED);else U(h,cap(q,v(-5.6f,11.4f,r/1.25f),v(4,8.6f,r/1.25f+.4f),.5f,.4f),RED);}
   // стиснутий кулак: пальці загнуті, на кісточках залізо
   U(h,ell(sub(q,v(0,-5.4f,-.4f)),v(8.2f,7.2f,6)),LEA);for(int i=0;i<4;i++){float X=-6+i*3.9f;U(h,cap(q,v(X,-11,2.4f),v(X*.98f,-6.4f,6.6f),2.35f,2.2f),DLEA);U(h,cap(q,v(X*.98f,-6.4f,6.4f),v(X*.94f,-1.8f,4.4f),2.1f,1.9f),LEA);U(h,mx(len(sub(q,v(X,-11,3)))-2.9f,q.y+10)*.9f,IRON);U(h,cap(q,v(X,-12.4f,4.4f),v(X,-14.8f,6),1.1f,.15f),IRON);}
   U(h,cap(q,v(8,-1.6f,2),v(5.6f,-3.6f,7.6f),2.5f,2),DLEA);}}
static void s_bar_be(V p,H*h){V q=rX(sub(p,v(28,9.8f,0)),-.30f);float r=l2(q.x,q.z*2.1f);float d=mx(fabsf(r-23.6f)-1.2f,fabsf(q.y)-3.9f);U(h,(d-.3f)*.55f,DLEA);U(h,(mx(fabsf(r-23.7f)-1.7f,fabsf(fabsf(q.y)-3.5f)-.6f)-.1f)*.55f,IRON);
  // дощечки з карбами на мотузках
  for(int i=0;i<6;i++){float X=(i-2.5f)*7.6f,z=sqrtf(mx(0,24.6f*24.6f-X*X))/2.1f+1.4f;V o=rZ(sub(q,v(X,4.6f,z)),.12f*sinf(i*2.4f));float L=7.4f+1.6f*sinf(i*1.9f+1);U(h,cap(o,v(0,-6,.6f),v(0,1,.6f),.7f,.7f),ROPE);V b=sub(o,v(0,L*.5f+1.4f,.4f));float e=rbox(b,v(2.3f,L*.5f+1.4f,1),.5f);float n=1e9;for(int j=0;j<4;j++)n=mn(n,l2((b.y+L*.32f-j*L*.24f),mx(0,fabsf(b.x-.4f)-1.5f)));e+=.8f*(1-ss(0,.9f,n));U(h,e*.8f,n<.95f?RED:i&1?WOOD:BONE);}
  V o=sub(q,v(0,-.4f,13));U(h,ext(F2("M22 23L34 23 36 28 34 33 22 33 20 28z",o.x+28,o.y*1.12f+28),o.z,1.5f,.7f),IRON);for(int i=0;i<5;i++)notch(o,h,i<4?-3.6f+i*2.2f:-.4f,0,1.9f,i<4?2.6f:5,i<4?PI/2+.08f:-.35f);}
static void s_bar_bo(V p,H*h){for(int k=0;k<2;k++){V q=rY(sub(p,k?v(33,51.4f,7):v(14,40,-8)),-.30f);float y=q.y,cx=-2.4f;float t=cl((-y-5)/27,0,1),r=mix(5.8f,7.6f,t);float sh=mx(l2(q.x-cx,q.z*1.12f)-r,mx(y+3,-y-31));float d=mx(smin(sh,footf(q,1.06f,1.12f),5),y+.1f);U(h,(d+.4f*sinf(y*.9f+q.x*.4f)*ss(-7,-10,y))*.72f,DLEA);sole(q,h,1.06f,3,IRON);
   U(h,mx(sh-2+1.1f*ns(mul(q,.6f)),fabsf(y+27)-4.6f)*.6f,WFUR);U(h,mx(d-.9f,fabsf(y+6.4f-(q.x-cx)*.2f)-1.6f)*.7f,IRON);U(h,mx(d-1,q.x-99)+99*(q.x<10.4f),IRON);U(h,mx(footf(q,1.12f,1.16f)-.3f,9.6f-q.x)*.8f,IRON);
   for(int i=0;i<2;i++)U(h,mx(sh-.8f,fabsf(y+13+i*6)-1.2f)*.7f,LEA);chain(q,h,cx-6,-18,cx+7.4f,-16,5.4f,7.6f,8,IRON);U(h,mx(l2(q.x-cx,q.z*1.12f)-r+1.2f,fabsf(y+31)-.7f),BLACK);}}
/* ---- 1: Лучниця, «Журавлиний ключ» ---- */
static void s_ama_of(V p,H*h){V q=rZ(sub(p,v(25,33,0)),.30f);
  for(int i=0;i<6;i++){float x=-4.6f+i*1.9f,z=(i&1)*2.4f-1.2f,y=-27+fabsf(i-2.4f)*1.5f;U(h,cap(q,v(x*1.1f,y+2,z),v(x*.6f,0,z),.5f,.5f),WOOD);feather(q,h,v(x*1.08f,y+9,z),v(x*1.2f,y-1,z+.4f),1.9f,FEATH);}
  float k=cl((q.y+13)/33,0,1),r=mix(7.8f,4.4f,k);float d=mx(l2(q.x,q.z*1.15f)-r,fabsf(q.y-3.5f)-17.5f);U(h,(d+.25f*sinf((q.y+q.x*.4f)*1.5f))*.75f,BARK);U(h,mx(l2(q.x,q.z*1.15f)-r+1.1f,fabsf(q.y+14.2f)-.7f),BLACK);
  for(int i=0;i<3;i++){float Y=i==0?-12.6f:i==1?2:17;U(h,mx(l2(q.x,q.z*1.15f)-r-.8f,fabsf(q.y-Y)-1.5f)*.8f,i==1?DLEA:SILV);}
  U(h,cap(q,v(0,20,0),v(.6f,25,0),3.4f,.6f),SILV);
  // крило журавля вздовж сагайдака
  for(int i=0;i<7;i++){float a=i*.17f;feather(q,h,v(4.6f-i*.2f,-9+i*2.6f,4.6f-i*.3f),v(20-i*1.7f+2*sinf(a),-15+i*5.8f,3.2f-i*.3f),2.5f,i>4?BLACK:FEATH);}
  for(int i=0;i<4;i++)feather(q,h,v(3,-8+i*3,5.6f),v(11-i,-9.6f+i*4.4f,6.2f),2,FEATH);ball(q,h,3.4f,-8.6f,6.6f,1.7f,SILV);
  {float D=L2("M12 16Q3 30 12 46Q16 52 22 51",p.x,p.y);U(h,l2(D,(p.z+2)*.8f)-1.2f,DLEA);}}
static void s_ama_bo(V p,H*h){for(int k=0;k<2;k++){V q=rY(sub(p,k?v(35,52,6):v(14.6f,42,-8)),-.30f);float y=q.y,cx=-2.2f;float t=cl((-y-5)/33,0,1),r=mix(4.7f,6.6f,t);float sh=mx(l2(q.x-cx,q.z*1.12f)-r,mx(y+3,-y-38));float d=mx(smin(sh,footf(q,.98f,.94f),4),y+.1f);
   U(h,(d+.18f*sinf((y+q.x*.5f)*1.7f))*.72f,CANV);sole(q,h,.98f,1.8f,DLEA);
   for(int i=0;i<6;i++){float a=fabsf(wrap(y+12+(q.x-cx)*(i&1?.42f:-.42f)-0,7.2f));U(h,mx(mx(sh-.75f,a-.85f),mx(y+8,-y-31))*.7f,i&1?DLEA:LEA);}
   // очерет, пов'язаний довкола холяви
   for(int i=0;i<7;i++){float a=-1.2f+i*.42f;float X=cx+sinf(a)*(r+.4f),Z=cosf(a)*(r+.4f)/1.12f;U(h,cap(q,v(X,-29,Z),v(X*1.05f+sinf(i*2.f)*.8f,-40-1.6f*sinf(i*1.7f),Z),.85f,.5f),i%3?THATCH:MOSS);}
   U(h,mx(sh-1.4f,fabsf(y+31.4f)-1.5f)*.7f,DLEA);U(h,mx(d-.6f,fabsf(y+6-(q.x-cx)*.2f)-1.1f)*.7f,DLEA);feather(q,h,v(cx+2,-31,7.4f),v(cx+7.6f,-20,8),2,FEATH);feather(q,h,v(cx+1.6f,-31,7.8f),v(cx+3.4f,-19,8.4f),1.9f,FEATH);ball(q,h,cx+1.8f,-31.4f,7.8f,1.4f,SILV);}}
static void s_ama_gl(V p,H*h){for(int k=0;k<2;k++){V q=rZ(sub(p,k?v(38.2f,30.4f,5):v(17,27.4f,-3)),k?-.18f:.18f);if(!k)q.x=-q.x;float t=cl((q.y-1)/20,0,1),r=mix(5.4f,7.6f,t*t);V c=v(q.x,q.y-11,q.z);float d=mx(l2(c.x,c.z*1.25f)-r,fabsf(c.y)-10)*.72f-.3f;U(h,d,HIDE);
   for(int i=0;i<7;i++){float a=-1.1f+i*.37f;feather(q,h,v(sinf(a)*r*.9f,14,cosf(a)*r*.75f),v(sinf(a)*(r+4),25.4f-fabsf(i-3)*.9f,cosf(a)*r*.95f),2.1f,i%3==1?BLACK:FEATH);}
   U(h,mx(d-1,fabsf(q.y-14)-1.6f)*.7f,DLEA);U(h,mx(d-1.5f,fabsf(q.y-14)-.5f)*.7f,SILV);for(int i=0;i<3;i++)U(h,mx(d-.6f,fabsf(q.y-3-i*3.4f-q.x*.2f)-.7f)*.8f,DLEA);
   U(h,smin(ell(sub(q,v(0,-5,0)),v(6.6f,7,4)),ell(sub(q,v(0,-9,.6f)),v(6.5f,3.4f,3.6f)),2),HIDE);U(h,mx(ell(sub(q,v(0,-5,.6f)),v(6.4f,6.6f,4.2f)),fabsf(q.x-q.y*.2f-1)-1.1f),DLEA);
   static const float fx[4]={-5.1f,-1.7f,1.7f,5},fl[4]={6.6f,9.2f,9.8f,7.6f};for(int i=0;i<4;i++){V a=v(fx[i],-10,1),b=v(fx[i]*1.1f,-10-fl[i]*.52f,2.4f),e=v(fx[i]*1.14f,-10-fl[i],1.4f);int m=i==1||i==2;U(h,cap(q,a,b,1.85f,1.75f),m?DLEA:HIDE);U(h,cap(q,b,e,1.75f,1.4f),m?DLEA:HIDE);if(m)U(h,mx(cap(q,b,e,2.1f,1.75f),fabsf(q.y-e.y-1.4f)-1)*.8f,SILV);}
   U(h,cap(q,v(5.8f,-3,.6f),v(9.6f,-6.4f,2.4f),2.5f,2),HIDE);U(h,cap(q,v(9.6f,-6.4f,2.4f),v(10.4f,-11,2.4f),2,1.5f),HIDE);}}
static void s_ama_am(V p,H*h){cord(p,h,14,.8f,8.4f,13,DLEA);
  // свисток із кістки: зігнута шия, дзьоб униз
  float D=L2("M14.6 11Q20 13 18.6 18Q16 22 11 21.6",p.x,p.y);U(h,(l2(D,p.z-1)-mix(1.6f,2.5f,cl((p.y-11)/7,0,1)))*.8f,BONE);U(h,cap(p,v(11.6f,21.6f,1),v(4.6f,24.6f,1),1.8f,.25f),HORN);for(int i=0;i<3;i++)U(h,len(sub(p,v(18.9f-i*.5f,14.6f+i*2,3.1f)))-.62f,BLACK);U(h,tor(rX(sub(p,v(14.8f,11.6f,1)),1.2f),2,.6f),SILV);U(h,len(sub(p,v(12.4f,20.8f,3.1f)))-.6f,RED);feather(p,h,v(19,13,-.6f),v(24.4f,25.4f,-.4f),1.9f,FEATH);feather(p,h,v(18.6f,14,-1),v(20.6f,27,-.9f),1.8f,BLACK);}
/* ---- 2: Чаклунка, «Три негоди» ---- */
static void s_sor_of(V p,H*h){V q=sub(p,v(28,23,0));U(h,len(q)-15,ORB3);int m[3]={COPPER,BLUES,SILV};for(int i=0;i<3;i++){V o=rY(sub(p,v(28,0,0)),i*TAU/3+.52f);float tw=.22f*(p.y-30);o=rY(o,tw*.12f);float D=L2("M29 46Q44 42 45.4 27Q45 15 38 7",o.x+28,p.y);U(h,(l2(D,o.z)-mix(.5f,2.3f,cl((p.y-8)/28,0,1)))*.75f,m[i]);V t=v(38,7,0);V z=sub(v(o.x+28,p.y,o.z),t);U(h,cap(z,v(0,0,0),v(-4.6f,-3.4f,0),1.2f,.2f),m[i]);}
  U(h,cyl(sub(p,v(28,45.4f,0)),5.4f,2)-.8f,SILV);for(int i=0;i<3;i++){float a=i*TAU/3+.5f;V o=sub(p,v(28+cosf(a)*8.6f,51,sinf(a)*8.6f));U(h,cap(p,v(28+cosf(a)*4,47,sinf(a)*4),v(28+cosf(a)*9,51,sinf(a)*9),1.9f,1.6f),m[i]);U(h,ell(o,v(3,2,3)),m[i]);}U(h,tor(rX(sub(p,v(28,48.6f,0)),PI/2),6,1),SILV);}
static void s_sor_ar(V p,H*h){V m=flip(p,56);float w=28-m.x;
  float a=F2("M18 13Q9 16 7 27L.8 53Q6 60 13.6 55.6Q17 42 20 32z",m.x,m.y);float A=pil(a,p.z,8,7.6f)+.8f*sinf(m.x*1.1f+m.y*.3f)*ss(28,46,m.y);U(h,mx(A,m.y-56)*.8f,CANV);U(h,ell(sub(m,v(7.4f,53.6f,0)),v(4.6f,2.8f,5)),BLACK);U(h,mx(A-.7f,fabsf(m.y-51+(m.x-7)*(m.x-7)*.05f)-1.2f)*.7f,SILV);
  float D=F2("M19 12Q28 18 37 12L41 24 38.6 43Q43 60 49 79Q45 82 41 79Q36 83 32 80Q28 84 24 80Q20 83 15 79Q11 82 7 79Q13 60 17.4 43L15 24z",p.x,p.y);float d=pil(D,p.z,13,10)+folds(p,28,40,7,1.7f);U(h,d*.8f,CANV);
  // три смуги негоди спадають від пояса: жар, крига, гроза
  float y=p.y-48;for(int i=0;i<3;i++){float X=28+(i-1)*(5+mx(0,y)*.22f)+1.2f*sinf(p.y*.22f+i*2);float W_=1.7f+mx(0,y)*.045f;U(h,mx(d-.7f,mx(fabsf(p.x-X)-W_,48-p.y))*.65f,i==0?COPPER:i==1?BLUES:SILV);}
  U(h,ext(F2("M16.8 41.4Q28 46.4 39.2 41.4V47.6Q28 53 16.8 47.6z",p.x,p.y),p.z-10+w*w*.03f,1.5f,.7f),DLEA);U(h,tor(sub(p,v(28,47,12)),3.6f,1),SILV);U(h,gemf(sub(p,v(28,47,12)),2.9f,2.6f,3),GEM);
  // комір як грозова хмара
  for(int i=0;i<9;i++){float t=(i-4)/4.f;float X=28+t*17.6f,Y=17.6f+t*t*4.4f+1.2f*sinf(i*2.6f);U(h,(ell(sub(p,v(X,Y,3.4f+3.4f*(1-t*t))),v(5.4f,4.6f+.9f*sinf(i*1.7f),5))+.7f*ns(mul(p,.35f)))*.8f,CLOUD);}
  for(int i=0;i<4;i++)U(h,(ell(sub(m,v(12+i*4.6f,12.6f-i*.7f+(i==0)*3,-1)),v(5,4.8f,4.6f))+.7f*ns(mul(p,.35f)))*.8f,CLOUD);U(h,ell(sub(p,v(28,13.6f,4)),v(6.4f,4,3.4f)),BLACK);
  {float z=11.4f;U(h,cap(p,v(23,20,z),v(26,25,z+.6f),.55f,.5f),GILT);U(h,cap(p,v(26,25,z+.6f),v(23.6f,26,z+.6f),.5f,.5f),GILT);U(h,cap(p,v(23.6f,26,z+.6f),v(27,33,z),.5f,.2f),GILT);}}
static void s_sor_ri(V p,H*h){V q0=sub(p,v(14,15.6f,0));int m[3]={COPPER,BLUES,SILV};for(int i=0;i<3;i++){V q=rX(q0,.55f);q=rY(q,.3f);q=rZ(q,i*TAU/3);float a=atan2f(q.y,q.x);float R=8.4f+.9f*sinf(a*3),z=1.5f*cosf(a*3);U(h,(l2(l2(q.x,q.y)-R,q.z-z)-1.15f)*.7f,m[i]);}
  V o=rX(q0,.55f);o=rY(o,.3f);static const float c[3][3]={{236,104,30},{96,176,236},{160,100,230}};(void)c;for(int i=0;i<3;i++){float a=-PI/2+(i-1)*.62f;V g=sub(o,v(cosf(a)*9.4f,sinf(a)*9.4f,1.2f));U(h,len(g)-1.9f,i==1?ORB:i==0?COPPER:CLOUD);U(h,tor(g,1.9f,.6f),SILV);}}
static void s_sor_am(V p,H*h){for(int i=0;i<17;i++){float a=PI*1.1f*(i/16.f)-PI*.05f;V o=v(14-cosf(a)*8.8f,9.4f-sinf(a)*7.8f,0);V q=rZ(sub(p,o),-atan2f(cosf(a)*7.8f,sinf(a)*8.8f));if(i&1)q=rX(q,1.35f);q.x*=.72f;U(h,tor(q,1.05f,.38f)*.8f,SILV);}
  float D=F2("M14 7.4Q15 13 19 17Q21.6 20.6 19.6 24Q17.6 27 14 27Q10.4 27 8.4 24Q6.4 20.6 9 17Q13 13 14 7.4z",p.x,p.y);U(h,pil(D+.6f,p.z-.6f,6,5),ORB);V o=sub(p,v(14,0,.6f));for(int i=0;i<3;i++){V k=rY(o,i*TAU/3+.4f);float L=L2("M14 7Q15.4 13 19.6 17Q22.4 21 20.2 24.8Q18 27.8 14 27.8",k.x+14,p.y);U(h,(l2(L,k.z)-.62f)*.75f,i==0?COPPER:i==1?BLUES:SILV);}ball(p,h,14,27.4f,.6f,1.2f,SILV);U(h,tor(sub(p,v(14,6.8f,.4f)),1.2f,.5f),SILV);}
/* ---- 3: Некромант, «Поминальний стіл» ---- */
static void s_nec_of(V p,H*h){T=0;skullf(mul(rZ(sub(p,v(28,35.6f,0)),.08f),1/15.6f),h,15.6f);
  // свічка на тім'ї, віск стікає
  U(h,cyl(sub(p,v(27,16.4f,0)),3.7f,5.6f)-.7f+.35f*ns(mul(p,.5f)),WAX);U(h,(ell(sub(p,v(27.4f,22.6f,2)),v(11.4f,4.6f,12.4f))+.7f*ns(mul(p,.4f)))*.8f,WAX);for(int i=0;i<7;i++){float a=-1.5f+i*.5f,X=27.4f+sinf(a)*13.4f,Z=cosf(a)*14.6f,L=(i==2||i==4?2.f:5+5*fabsf(sinf(i*2.3f+.6f)));U(h,cap(p,v(27.4f+sinf(a)*8,22,cosf(a)*8),v(X,26,Z),2.4f,1.8f),WAX);U(h,cap(p,v(X,26,Z),v(X*1.03f-.8f,26+L,Z+1.4f),1.7f,1.4f),WAX);ball(p,h,X*1.03f-.8f,26.4f+L,Z+1.5f,1.7f,WAX);}
  for(int i=0;i<3;i++)U(h,cap(p,v(24.4f+i*2.6f,12.4f,3.2f-fabsf(i-1)),v(24.2f+i*2.7f,16+i%2*2,4.2f-fabsf(i-1)),.9f,.8f),WAX);
  U(h,cap(p,v(27,10.6f,0),v(27.2f,7.4f,0),.45f,.35f),BLACK);U(h,pil(F2("M27.8 .6Q28.6 3.4 30 5.6Q30.2 8.8 27.2 8.8Q24.4 8.6 25 5.6Q26 3 27.8 .6z",p.x,p.y),p.z-1,2.4f,2),FLAME);
  U(h,mx(ell(sub(p,v(28,51.6f,1)),v(13,3.6f,12)),-ell(sub(p,v(28,49.6f,1)),v(11,2.6f,10.4f))),IRON);}
static void s_nec_ar(V p,H*h){V m=flip(p,56);float w=28-m.x;float a=F2("M18 12Q10 15 7.6 26L1 57Q7 62 14.6 58Q17 42 20 32z",m.x,m.y);float A=pil(a,p.z,8,8)+.8f*sinf(m.x*1.0f+m.y*.25f)*ss(28,46,m.y);U(h,mx(A,m.y-58.6f)*.8f,CANV);U(h,ell(sub(m,v(7.6f,56.6f,0)),v(4.8f,3,5)),BLACK);U(h,mx(A-.6f,fabsf(m.y-54+(m.x-7)*(m.x-7)*.05f)-1.4f)*.7f,THREAD);
  float D=F2("M19 11Q28 17 37 11L41 24 39 44Q43 62 47 77Q44 83 40 78Q37 84 33 79Q30 85 26 80Q22 84 19 78Q15 83 9 77Q13 62 17 44L15 24z",p.x,p.y);float d=pil(D,p.z,13,10)+folds(p,28,42,7,1.7f);U(h,d*.8f,CANV);
  // ребра замість застібок
  for(int i=0;i<5;i++){float y=23+i*5.4f,s=11.6f-fabsf(i-1.4f)*1.1f;V o=v(fabsf(p.x-28),p.y-y,p.z);float D2=L2("M14 14Q20 11 24 15Q26 18 25 21",o.x*11/s+14,o.y+14);float zc=11.6f-o.x*o.x*.035f;U(h,(l2(D2*s/11,o.z-zc)-mix(1.35f,.7f,cl(o.x/s,0,1)))*.7f,BONE);}
  for(int i=0;i<7;i++)U(h,ell(sub(p,v(28,21+i*4,11.8f)),v(1.8f,1.7f,1.6f)),DBONE);
  // каптур на плечах і низка рушника
  {V q=sub(p,v(28,16,2));float r=l2(q.x/13,q.y/7.4f);U(h,(l2((r-1)*7.4f,(p.z-4)*.8f)-4+.5f*sinf(atan2f(q.y,q.x)*7))*.7f,CANV2);U(h,ell(sub(p,v(28,14.4f,3)),v(9.6f,5,3.4f)),BLACK);}
  U(h,ext(F2("M16 47Q28 52 40 47V52Q28 57.4 16 52z",p.x,p.y),p.z-10+w*w*.03f,1.4f,.6f),LINEN);U(h,mx(ext(F2("M16 47Q28 52 40 47V52Q28 57.4 16 52z",p.x,p.y),p.z-10.4f+w*w*.03f,1.5f,.6f),fabsf(wrap(p.x,4))+fabsf(p.y-51.6f+w*w*.018f)-1.3f)*.7f,THREAD);}
static void s_nec_be(V p,H*h){V q=rX(sub(p,v(28,9.6f,0)),-.32f);float a=atan2f(q.x,q.z),r=l2(q.x,q.z*2.1f);float d=mx(fabsf(r-23.4f)-1.2f,fabsf(q.y)-4.6f)+.45f*sinf(q.y*1.6f+sinf(a*4));float u=a*11;
  float pt=mn(fabsf(fabsf(wrap(u,4.4f))+fabsf(q.y)-1.6f)-.5f,fabsf(fabsf(q.y)-3.6f)-.4f);U(h,(d-.3f)*.5f,pt<0&&r>23?THREAD:LINEN);
  V o=sub(q,v(0,0,12.6f));U(h,(ell(o,v(4.6f,4.8f,3.4f))+.4f*sinf(o.y*1.7f+o.x*.6f))*.8f,LINEN);
  for(int s=-1;s<2;s+=2){V e=rZ(sub(o,v(s*2.4f,3,1)),s*.34f);float H_=13.4f;float f=rbox(sub(e,v(0,H_*.5f,0)),v(3.9f,H_*.5f,.8f),.4f)+.35f*sinf(e.x*1.5f+s);float P=1e9;for(int j=0;j<2;j++){float Y=e.y-6.2f-j*4.2f;P=mn(P,fabsf(fabsf(wrap(e.x+2,4))+fabsf(Y)-1.5f)-.45f);}P=mn(P,fabsf(e.y-3.4f)-.4f);U(h,f*.7f,P<0&&e.z>0?THREAD:LINEN);for(int j=0;j<6;j++)U(h,cap(e,v(-3.2f+j*1.3f,H_-.4f,0),v(-3.3f+j*1.34f,H_+2.4f,0),.45f,.3f),j&1?THREAD:LINEN);}
  U(h,cap(o,v(-3.6f,-1,3.6f),v(3.8f,1.4f,3.6f),1.1f,1),BONE);ball(o,h,-4,-1.6f,3.6f,1.4f,BONE);ball(o,h,-4.2f,.2f,3.6f,1.3f,BONE);ball(o,h,4.2f,.8f,3.6f,1.4f,BONE);ball(o,h,4,2.4f,3.6f,1.3f,BONE);}
static void s_nec_ri(V p,H*h){for(int s=0;s<2;s++){V q=sub(p,s?v(18,17.4f,1.4f):v(10,16.4f,-1));q=rX(q,.4f);q=rY(q,s?-.35f:.45f);float a=atan2f(q.y,q.x);float d=tor(q,6.2f,1.3f+.35f*cosf(a*5+s));U(h,d*.8f,s?BONE:DBONE);for(int i=0;i<5;i++){float b=i*TAU/5+s*.6f;U(h,len(sub(q,v(cosf(b)*6.2f,sinf(b)*6.2f,0)))-1.75f,s?BONE:DBONE);}}
  U(h,ell(sub(p,v(14,8.6f,2.4f)),v(4,3.6f,3)),BONE);U(h,ell(v(fabsf(p.x-14)-1.5f,p.y-8.4f,p.z-5),v(1.05f,1,1.3f)),BLACK);U(h,ell(sub(p,v(14,10.8f,4.8f)),v(.5f,.7f,.8f)),BLACK);U(h,cap(p,v(12.6f,12,4),v(15.4f,12,4),.35f,.35f),BLACK);}
/* ---- 4: Храмовник, «Дві присяги» ---- */
static void s_pal_ar(V p,H*h){V m=flip(p,56);float w=fabsf(p.x-28);int L=p.x<28;int A=L?GILT:BSTEEL,Z=L?SILV:IRON;
  U(h,pil(F2("M12 26L4 42 7 50 13 48 17 34z",m.x,m.y),p.z+1.5f,5,4)-rings(p.x,p.y),MAIL);
  float D=F2("M16 16L21 12Q28 18 35 12L40 16 44 27 42 40Q38 50 28 53Q18 50 14 40L12 27z",p.x,p.y);float d=pil(D,p.z,16,11.5f);d=mx(d,-(ell(sub(p,v(28,9,6)),v(8.6f,7,12))));d-=.7f*(1-ss(0,2.2f,w));U(h,d,L?SILV:BSTEEL);
  // шов між половинами: заклепана скоба
  U(h,mx(d-.7f,fabsf(p.x-28)-1.3f)*.7f,GOLD);for(int i=0;i<6;i++)ball(p,h,28,22+i*5.4f,12.6f-(i>4)*1.4f,.95f,IRON);
  // ліворуч сонце, праворуч місяць
  {V q=sub(p,v(20.4f,32,10.4f));float a=atan2f(q.y,q.x),b=wrap(a,TAU/12),r=l2(q.x,q.y);U(h,mx(r-3,fabsf(q.z)-1.3f)*.8f,GILT);U(h,mx(mx(fabsf(b)*r-.75f*cl((6.2f-r)/3,0,1),r-6.2f),fabsf(q.z)-1.0f)*.6f,GILT);}moon(p,h,35.6f,32,10.8f,4.6f,2.7f,SILV);
  float g2=L2("M18 17Q28 27 38 17",p.x,p.y);U(h,mx(d-.5f,g2-1.2f)*.8f,A);
  for(int i=0;i<4;i++){float y=51+i*5.6f,s=13.6f+i*1.6f,z=9.4f-i*.35f;V q=v(p.x-28,p.y-y,p.z);float a=l2(q.x/s,q.z/z)-1;float r=mx(a*mn(s,z)*.8f,fabsf(q.y-.01f*q.x*q.x)-3.1f);float in=mx(r,-(a*z*.8f+1.3f));U(h,in*.7f-.25f,i&1?Z:L?SILV:BSTEEL);if(i==3)U(h,mx(in*.7f-.7f,fabsf(q.y-.01f*q.x*q.x-2.4f)-.6f)*.8f,A);}
  U(h,ext(F2("M14 48.5Q28 54 42 48.5V52.5Q28 58.5 14 52.5z",p.x,p.y),p.z-9.2f+w*w*.026f,1.4f,.6f),DLEA);U(h,tor(sub(p,v(26.4f,53.4f,11)),2.6f,.8f),GILT);U(h,tor(sub(p,v(29.8f,53.4f,11.4f)),2.6f,.8f),IRON);
  for(int i=0;i<3;i++){V q=rZ(sub(m,v(9.8f-i*1.9f,18.4f+i*5.4f,4.5f-i*1.2f)),.62f+i*.16f);float e=mx(ell(q,v(10.4f-i*1.2f,7-i*.5f,8)),-ell(sub(q,v(0,3.2f,-.4f)),v(9.4f-i*1.2f,6,7.4f)));U(h,e*.7f,L?SILV:BSTEEL);U(h,mx(e*.7f-.35f,fabsf(q.y-2.6f+q.x*q.x*.035f)-.7f),A);}
  {V q=sub(m,v(8,13,3));if(!L)U(h,cap(q,v(0,0,0),v(-3,-9,0),2.2f,.2f),BSTEEL);else for(int i=0;i<3;i++)U(h,cap(q,v(-1+i*3,0,0),v(-3+i*3.2f,-6-(i==1)*2,0),1.1f,.2f),GILT);}}
static void s_pal_of(V p,H*h){float x=p.x-28;const char*s="M6 5Q17 6 28 1Q39 6 50 5Q52 30 44 42Q37 51 28 55Q19 51 12 42Q4 30 6 5z";float D=F2(s,p.x,p.y),cz=8.4f-x*x*.012f;int L=p.x<28;
  U(h,ext(D,p.z-cz+2,2.2f,.9f)*.85f,L?SILV:BSTEEL);U(h,ext(fabsf(D+1.9f)-1.7f,p.z-cz+.8f,1.9f,.9f)*.9f,L?GILT:IRON);
  float in=D+4.4f;U(h,mx(ext(in,p.z-cz+.2f,1,.3f),fabsf(x)<1.4f?1.f:-9.f)*.85f,L?CANV:CANV2);
  // ліворуч сонце з променями, праворуч місяць: дві половини одного кола
  {float y=p.y-26,r=l2(x,y),a=atan2f(y,x),b=wrap(a,TAU/16);if(L){U(h,mx(ext(r-7.4f,p.z-cz-.6f,1.3f,.5f),x+1),GILT);U(h,mx(mx(mx(fabsf(b)*r-1.5f*cl((14.4f-r)/7,0,1),r-14.4f),fabsf(p.z-cz-.6f)-1.f),mx(x+1,in+.8f))*.6f,GILT);}else{U(h,mx(ext(mx(r-11,-(l2(x+4,y)-8.6f)),p.z-cz-.6f,1.2f,.5f),1-x),SILV);for(int i=0;i<3;i++)star5(p,h,28+(i==0?6:i==1?13.6f:7.4f),26+(i==0?-15.6f:i==1?-11.6f:15),cz-(i==1?1.7f:0)+.4f,1.9f,4,SILV);}}
  U(h,ext(mx(fabsf(x)-1.6f,D+1),p.z-cz-.4f,1.7f,.7f),GOLD);for(int i=0;i<5;i++)ball(p,h,28,8+i*9.6f,cz+1.8f,1.15f,IRON);}
static void s_pal_gl(V p,H*h){for(int k=0;k<2;k++){H a={1e9f,0};V q=rZ(sub(p,k?v(35.6f,29.4f,4.4f):v(20,26.4f,-3)),k?-.09f:.09f);if(!k)q.x=-q.x;handk(q,&a,2);int id=a.id;if(k)id=id==STEEL?BSTEEL:id==DARK?IRON:SILV;else id=id==STEEL?SILV:id==DARK?GILT:GOLD;U(h,a.d,id);
   if(k){moon(q,h,0,13.6f,8.4f,3.6f,2.6f,SILV);}else{V o=sub(q,v(0,13.6f,7.6f));float A=atan2f(o.y,o.x),b=wrap(A,TAU/8),r=l2(o.x,o.y);U(h,mx(r-2.2f,fabsf(o.z)-1.4f)*.8f,GILT);U(h,mx(mx(fabsf(b)*r-.7f*cl((4.6f-r)/2,0,1),r-4.6f),fabsf(o.z)-1.1f)*.6f,GILT);}}
  // чотки, що з'єднують обидві руки
  for(int i=0;i<13;i++){float t=i/12.f,X=mix(15,41,t),Y=33+10.4f*4*t*(1-t)*.55f;ball(p,h,X,Y,12.6f-fabsf(t-.5f)*4,i==6?1.9f:1.25f,i==6?GILT:DWOOD);}}
static void s_pal_am(V p,H*h){for(int i=0;i<17;i++){float a=PI*1.1f*(i/16.f)-PI*.05f;V o=v(14-cosf(a)*9.4f,9.6f-sinf(a)*8,0);V q=rZ(sub(p,o),-atan2f(cosf(a)*8,sinf(a)*9.4f));if(i&1)q=rX(q,1.35f);q.x*=.72f;U(h,tor(q,1.1f,.42f)*.8f,i<8?GILT:IRON);}
  V q=sub(p,v(14,0,1));float y=p.y;float pr=y<12?3.4f+(y-9)*.5f:4.6f+powf(cl((y-12)/11.6f,0,1),2.2f)*3.6f;float R=l2(q.x,q.z);float d=mx(R-pr,mx(9-y,y-23.6f));d=mx(d,-mx(R-pr+1.1f,14-y));U(h,d*.7f,q.x<0?GILT:BSTEEL);U(h,mx(fabsf(R-pr)-.5f,fabsf(y-21.8f)-.7f)*.7f,GOLD);U(h,mx(fabsf(R-pr)-.4f,fabsf(y-13)-.5f)*.7f,GOLD);U(h,tor(sub(p,v(14,8,1)),1.6f,.7f),GOLD);U(h,cap(p,v(14,18,1),v(14.6f,25,1.6f),.8f,1),IRON);ball(p,h,14.7f,25.6f,1.6f,1.8f,IRON);}
/* ---- 5: Друїд, «Скинута шкура» ---- */
static void s_dru_ar(V p,H*h){float w=28-flip(p,56).x;
  float D=F2("M14 27Q20 20 28 23Q36 20 42 27L52 40Q53 47 49 51L45.6 47Q45 60 49 73L45 78 43.6 83 39 78 36 82 33.6 74 28 74 22.4 74 20 82 17 78 12.4 83 11 78 7 73Q11 60 10.4 47L7 51Q3 47 4 40z",p.x,p.y);float slit=F2("M24 34H32L35.6 86H20.4z",p.x,p.y);float d=pil(D,p.z,12,10)+.9f*ns(mul(p,.42f))+folds(p,28,44,6,1.3f);d=smax(d,-slit*.8f,1.4f);U(h,d*.62f,GFUR);
  U(h,mx(d-.9f+.8f*ns(mul(p,.6f)),fabsf(slit-1.4f)-1.7f)*.6f,WFUR);
  // під шкурою шкіряна сорочка з поясом
  U(h,(pil(F2("M20 28H36L38 76Q28 80 18 76z",p.x,p.y),p.z+.6f,8,7)+.3f*sinf(p.y*.9f)*ss(58,62,p.y)),LEA);U(h,ext(F2("M19 54Q28 57 37 54V58.6Q28 61.6 19 58.6z",p.x,p.y),p.z-5.4f,1.4f,.6f),DLEA);U(h,tor(sub(p,v(28,58,7.4f)),2.6f,.8f),BONE);for(int i=0;i<4;i++)U(h,cap(p,v(25.4f,38+i*4,7.2f),v(30.6f,40+i*4,7.2f),.5f,.5f),STR);
  // передні лапи зв'язані на грудях
  for(int s=-1;s<2;s+=2){V q=v(28+(p.x-28)*s,p.y,p.z);float e=cap(q,v(41,33,8),v(31,44,11.4f),4,2.6f)+.6f*ns(mul(p,.5f));U(h,e*.7f,GFUR);U(h,(ell(sub(q,v(30.4f,46.4f,12)),v(3.2f,3.2f,2.7f))+.4f*ns(mul(p,.5f)))*.8f,GFUR);for(int i=-1;i<2;i++)U(h,cap(q,v(30.4f+i*1.9f,48.4f,12.8f),v(30.2f+i*2.2f,51.6f,13),.8f,.12f),HORN);}
  U(h,tor(rX(sub(p,v(28,43.4f,12)),PI/2),3.4f,1),LEA);
  // порожня голова лежить каптуром: морда, вуха назад, замість очей діри
  V q=mul(sub(p,v(28,17.6f,5)),1/.86f);V k=v(fabsf(q.x),q.y,q.z);float e=ell(q,v(10.6f,8.4f,8));e=smin(e,cap(q,v(0,1,6),v(0,10.4f,11.4f),5.6f,3),3);e=smin(e,ell(sub(k,v(9,6,0)),v(6,6.4f,5)),3);e+=.7f*ns(mul(p,.45f));e=smax(e,-ell(sub(k,v(4.6f,.6f,9.4f)),v(2.3f,1.5f,3.4f)),.6f);U(h,e*.55f,GFUR);U(h,ell(sub(k,v(4.6f,.6f,6)),v(2.6f,1.8f,2.4f)),BLACK);
  {float E=F2("M33.4 11Q34 3 41 -2.6Q43 5 39.4 13z",28+k.x,q.y+15.4f);U(h,(pil(E,q.z-.6f,4,2.4f)+.3f*ns(mul(p,.6f)))*.7f,GFUR);U(h,pil(E+1.7f,q.z-2,3,1.4f)*.7f,BFUR);}
  U(h,ell(sub(q,v(0,10.2f,14)),v(2.1f,1.5f,1.5f)),BLACK);for(int i=0;i<3;i++)U(h,cap(k,v(1.4f+i*1.5f,13-i*1.3f,12.4f-i*1.8f),v(1.3f+i*1.6f,15.8f-(i==1)*1.2f-i*1.3f,12.2f-i*1.8f),.75f,.12f),BONE);(void)w;}
static void s_dru_gl(V p,H*h){for(int k=0;k<2;k++){V q=rZ(sub(p,k?v(38,27.6f,5):v(17,24.8f,-3)),k?-.2f:.2f);if(!k)q.x=-q.x;float t=cl((q.y-1)/22,0,1),r=mix(6.6f,9.2f,t);V c=v(q.x,q.y-12.4f,q.z);float d=mx(l2(c.x,c.z*1.2f)-r,fabsf(c.y)-11.4f)*.75f+1.f*ns(mul(p,.45f));U(h,d*.7f,BFUR);U(h,mx(d-1.2f,fabsf(q.y-20.6f)-1.6f)*.6f,LEA);for(int i=0;i<2;i++)U(h,mx(d-1,fabsf(q.y-6-i*6.4f-q.x*.2f)-.9f)*.6f,DLEA);
   U(h,(ell(sub(q,v(0,-5.4f,.4f)),v(9,8,5.6f))+.8f*ns(mul(p,.45f)))*.7f,BFUR);for(int i=0;i<4;i++){float X=-6.6f+i*4.4f,Y=-12.4f-(i==1||i==2)*1.8f;U(h,(ell(sub(q,v(X,Y,2)),v(2.8f,3.6f,3.2f))+.4f*ns(mul(p,.6f)))*.75f,BFUR);fang(q,h,v(X,Y-2,4),v(X*1.1f,Y-8,7.4f),v(X*1.14f,Y-12.4f,2.4f),1.75f,HORN);}
   U(h,(ell(sub(q,v(9.4f,-3.6f,1.4f)),v(3.4f,3.2f,3))+.4f*ns(mul(p,.6f)))*.75f,BFUR);fang(q,h,v(11,-5,2.6f),v(15,-8,5),v(14.4f,-13,2),1.5f,HORN);}}
static void s_dru_bo(V p,H*h){for(int k=0;k<2;k++){V q=rY(sub(p,k?v(34,51.6f,6):v(13.6f,40.6f,-8)),-.30f);float y=q.y,cx=-2.6f;float t=cl((-y-5)/28,0,1),r=mix(5,7.6f,t);float sh=mx(l2(q.x-cx,q.z*1.12f)-r,mx(y+3,-y-32));float ft=ell(sub(q,v(3.6f,-4.2f,0)),v(11.6f,5.4f,6.6f));float d=mx(smin(sh,ft,5),y+.1f)+.9f*ns(mul(q,.45f));U(h,d*.65f,GFUR);U(h,mx(sh-1.6f+1.1f*ns(mul(q,.5f)),fabsf(y+28.4f)-3.6f)*.6f,WFUR);
   for(int i=0;i<3;i++){float Z=(i-1)*4.2f;U(h,(ell(sub(q,v(13,-3,Z)),v(4,3,2.6f))+.3f*ns(mul(q,.6f)))*.75f,GFUR);fang(q,h,v(15.6f,-3.4f,Z),v(19.6f,-4.4f,Z*1.1f),v(21,-.2f,Z*1.15f),1.35f,HORN);}
   // лапа дивиться й назад: шпора з кігтів на п'яті
   for(int i=0;i<2;i++)fang(q,h,v(-7,-4,(i-.5f)*4),v(-12,-6,(i-.5f)*5),v(-13.6f,-1.4f,(i-.5f)*5.4f),1.4f,HORN);
   for(int i=0;i<4;i++){float Y=-9-i*5;U(h,mx(sh-.9f,fabsf(y-Y-(q.x-cx)*(i&1?.4f:-.4f))-.75f)*.65f,LEA);}U(h,mx(l2(q.x-cx,q.z*1.12f)-r+1.2f,fabsf(y+32)-.7f),BLACK);}}
static void s_dru_am(V p,H*h){cord(p,h,14,.6f,8.6f,11.6f,LEA);fang(p,h,v(12,12,1),v(18.6f,19,2.4f),v(11,27.4f,1),3.5f,BONE);U(h,cap(p,v(9.8f,10.4f,1),v(16,12.6f,1),2.4f,2.4f),IRON);U(h,cap(p,v(9.4f,12.6f,1.6f),v(15.4f,14.8f,1.6f),.9f,.9f),SILV);for(int s=0;s<2;s++){fang(p,h,v(s?20:6.6f,11,-.4f),v(s?23:4,15,.4f),v(s?20.6f:6.4f,20,0),1.5f,HORN);ball(p,h,s?20:6.8f,10.4f,-.2f,1.5f,DWOOD);}ball(p,h,14,9.4f,.6f,1.6f,THREAD);}
/* ---- 6: Асасинка, «Сьомий стібок» ---- */
static void s_asa_of(V p,H*h){V q=sub(p,v(28,28,0));q=rY(rX(q,.16f),-.2f);float a=atan2f(q.y,q.x)+.3f,s=TAU/4,b=wrap(a,s),r=l2(q.x,q.y),x=r*cosf(b),y=r*sinf(b);float c=y+3.2f*sinf(cl((x-6)/20,0,1)*PI);float D=mx(fabsf(c)-5*cl((25.6f-x)/17,0,1),x-25.6f);U(h,mx(mx(D,7-r),fabsf(q.z)-.18f-1.5f*cl(-D/3,0,1))*.55f,BSTEEL);
  // котушка з червоною ниткою
  U(h,mx(r-10.6f-.45f*sinf(q.z*4.4f+a*.5f),fabsf(q.z)-3.4f)*.6f,THREAD);{float sp=wrap(r*1.0f-a/TAU*1.5f,1.5f);U(h,mx(mx(r-10.4f,5-r),fabsf(q.z)-3.7f-.35f*cosf(sp*TAU/1.5f))*.55f,THREAD);}U(h,ext(fabsf(r-11.2f)-.7f,q.z,2,.5f),DWOOD);U(h,mx(r-5,fabsf(q.z)-4.6f)*.8f,DWOOD);U(h,mx(r-1.7f,fabsf(q.z)-5)*.8f,BLACK);
  // голка з ниткою навскіс
  U(h,cap(p,v(12,45,7.6f),v(45,12.6f,7.6f),.35f,1.15f),SILV);{V o=rZ(sub(p,v(43.4f,14.2f,8)),PI/4);U(h,ell(o,v(2.4f,.55f,1.6f)),BLACK);}{float L=L2("M43.4 14.2Q52 14 50 24Q47 32 38 30",p.x,p.y);U(h,(l2(L,p.z-7+(p.y-14)*.16f)-.65f)*.8f,THREAD);}}
static void s_asa_gl(V p,H*h){for(int k=0;k<2;k++){V q=rZ(sub(p,k?v(38.4f,30.6f,5):v(17,28,-3)),k?-.16f:.17f);if(!k)q.x=-q.x;float t=cl((q.y-1)/22,0,1),r=mix(5.2f,7.8f,t*t);V c=v(q.x,q.y-12,q.z);float d=mx(l2(c.x,c.z*1.25f)-r,fabsf(c.y)-11)*.72f-.3f;U(h,d,CANV);U(h,mx(d-.7f,fabsf(q.y-22)-1.1f)*.7f,BSTEEL);
   U(h,smin(ell(sub(q,v(0,-5,0)),v(6.4f,7,4)),ell(sub(q,v(0,-9,.6f)),v(6.3f,3.4f,3.6f)),2),CANV);
   // сім стібків від зап'ястя до ліктя
   for(int i=0;i<7;i++){float y=-6+i*4.1f,z=(y<1?4:mix(5.2f,7.8f,powf(cl((y-1)/22,0,1),2))/1.25f)+.5f;U(h,cap(q,v(-2.2f,y-.9f,z),v(2.2f,y+.9f,z),.6f,.6f),THREAD);U(h,len(sub(q,v(-2.6f,y-1,z)))-.5f,BLACK);U(h,len(sub(q,v(2.6f,y+1,z)))-.5f,BLACK);}U(h,mx(d-.25f,fabsf(q.x)-.3f)*.7f,BLACK);
   static const float fx[4]={-5,-1.7f,1.7f,4.9f},fl[4]={7,9.6f,10.2f,8};for(int i=0;i<4;i++){V a=v(fx[i],-10,1),b=v(fx[i]*1.1f,-10-fl[i]*.52f,2.4f),e=v(fx[i]*1.14f,-10-fl[i],1.4f);U(h,cap(q,a,b,1.75f,1.65f),CANV);U(h,cap(q,b,e,1.65f,1.5f),CANV);V o=sub(q,v(e.x,e.y,e.z));float th=mx(l2(o.x,o.z)-1.95f+.06f*(-o.y),fabsf(o.y+.2f)-2.5f)-.25f;th+=.25f*mx(0,sinf(o.y*3.4f)*sinf(atan2f(o.x,o.z)*7));U(h,th*.75f,i==1?GILT:SILV);U(h,ell(sub(o,v(0,-2.6f,0)),v(1.9f,1.4f,1.9f)),i==1?GILT:SILV);}
   U(h,cap(q,v(5.6f,-3,.6f),v(9.4f,-6.4f,2.4f),2.4f,1.9f),CANV);U(h,cap(q,v(9.4f,-6.4f,2.4f),v(10.2f,-11.4f,2.4f),1.9f,1.5f),CANV);}
  {float L=L2("M44 10Q50 4 52 12Q53 20 47 25",p.x,p.y);U(h,(l2(L,p.z-6)-.55f)*.8f,THREAD);}}
static void s_asa_bo(V p,H*h){for(int k=0;k<2;k++){V q=mul(rY(sub(p,k?v(33.6f,51,7):v(14.4f,36,-9)),-.30f),1/1.16f);float y=q.y,cx=-2.4f;float t=cl((-y-5)/18,0,1),r=mix(4.7f,5.8f,t);float sh=mx(l2(q.x-cx,q.z*1.12f)-r,mx(y+3,-y-22));float d=mx(smin(sh,footf(q,1.02f,.9f),4),y+.1f);H a={1e9f,0};{V o=sub(q,v(15.4f,-3.4f,0));d=smin(d,cap(o,v(-2,0,0),v(3.2f,-3.4f,0),2.2f,.7f),2);}U(&a,(d+.2f*sinf(y*1.2f+q.x*.5f)*ss(-6,-9,y))*.72f,CANV);sole(q,&a,1,1.3f,FELT);
   for(int i=0;i<7;i++){float u=i/6.f;float X=mix(12.6f,cx+4.6f,cl(u*1.7f,0,1)),Y=u<.56f?mix(-5.8f,-9.4f,u/.56f):mix(-9.4f,-20,(u-.56f)/.44f);float Z=u<.56f?mix(3.4f,4.8f,u/.56f):4.4f;U(&a,cap(q,v(X-1.4f,Y-.6f,Z),v(X+1.4f,Y+.9f,Z),.55f,.55f),THREAD);}
   U(&a,mx(sh-.8f,fabsf(y+20.4f)-1.3f)*.7f,FELT);U(&a,mx(sh-1.1f,fabsf(y+16)-.8f)*.7f,BSTEEL);U(&a,ell(sub(q,v(cx+2,-16,6.2f)),v(1.9f,1.9f,.9f)),SILV);U(&a,mx(l2(q.x-cx,q.z*1.12f)-r+1,fabsf(y+22)-.7f),BLACK);U(h,a.d*1.1f,a.id);}}
static void s_asa_ri(V p,H*h){V q=rX(sub(p,v(14,16,0)),.45f);q=rY(q,.3f);float a=atan2f(q.x,-q.y);// голка, зігнута в коло: вушко й вістря не сходяться
  float w=mix(1.55f,.35f,cl((a+2.7f)/5.4f,0,1));float d=tor(q,7.8f,w);if(fabsf(a)>2.75f)d=mx(d,.3f);U(h,d*.75f,SILV);V e=v(sinf(-2.45f)*7.8f,-cosf(-2.45f)*7.8f,0);U(h,ell(rZ(sub(q,e),.7f),v(1.1f,2.6f,1.9f))*.8f,SILV);U(h,ell(rZ(sub(q,e),.7f),v(.5f,1.5f,2.6f)),BLACK);
  for(int i=0;i<7;i++){float b=-1.0f+i*.33f;V o=rZ(sub(q,v(sinf(b)*7.8f,-cosf(b)*7.8f,0)),-b);U(h,tor(rY(o,PI/2+.3f),1.75f,.55f)*.8f,THREAD);}{V o=sub(q,v(0,-8.6f,2));U(h,ell(o,v(2.3f,2.1f,1.7f)),ORB);}{float L=L2("M8.6 22Q4 25 5.6 27Q9 27 12 25.4",p.x,p.y);U(h,(l2(L,p.z-1)-.5f)*.8f,THREAD);}}
/* ---- 7: Копійниця, «Межа вістря» ---- */
static void s_spe_of(V p,H*h){float x=p.x-28,y=p.y-28,r=l2(x,y),a=atan2f(y,x),dm=6.6f*sqrtf(mx(0,1-r*r/780));
  for(int i=0;i<10;i++){float b=i*TAU/10+PI/10;V o=v(x*cosf(b)+y*sinf(b),-x*sinf(b)+y*cosf(b),p.z);float D=mx(fabsf(o.y)-2.3f*cl((26.6f-o.x)/5,0,1),mx(19-o.x,o.x-26.6f));U(h,mx(D,fabsf(o.z-1.4f)-.2f-1.2f*cl(-D/1.6f,0,1))*.6f,STEEL);}
  float d=mx(r-21,fabsf(p.z-dm+1)-1.5f);U(h,d*.75f,BRONZE);U(h,ext(fabsf(r-20.4f)-1.6f,p.z-2.4f,2,.9f),BRONZE);
  // межова смуга: ліс списів уздовж кола
  U(h,mx(fabsf(r-14.4f)-3.2f,fabsf(p.z-dm+.4f)-1.1f)*.7f,CANV);float b=wrap(a,TAU/18);U(h,mx(mx(fabsf(b)*r-.55f,fabsf(r-14.4f)-2.8f),fabsf(p.z-dm+.1f)-1.2f)*.6f,GILT);U(h,mx(mx(fabsf(b)*r-1.3f*cl((17.6f-r)/2.4f,0,1),fabsf(r-16.2f)-1.5f),fabsf(p.z-dm+.1f)-1.2f)*.6f,GILT);U(h,ext(fabsf(r-10.4f)-.8f,p.z-dm-.2f,1.3f,.5f),BRONZE);
  // посередині межовий стовп із оком
  U(h,ell(v(x,y,p.z-6),v(8.6f,8.6f,4)),STEEL);U(h,ext(F2("M28 19Q35 23 36.4 28Q35 33 28 37Q21 33 19.6 28Q21 23 28 19z",p.x,p.y),p.z-9.4f,1.1f,.6f),GILT);U(h,ell(v(x,y,p.z-10),v(3.4f,4.4f,2)),BLACK);U(h,cap(p,v(28,22.6f,12.2f),v(28,33.4f,12.2f),.9f,.5f),GLOW);}
static void s_spe_be(V p,H*h){V q=rX(sub(p,v(28,9.6f,0)),-.28f);float r=l2(q.x,q.z*2.1f);float d=mx(fabsf(r-23.6f)-1.1f,fabsf(q.y)-3.9f);U(h,(d-.3f)*.55f,LEA);U(h,(mx(fabsf(r-23.7f)-1.6f,fabsf(fabsf(q.y)-3.6f)-.7f)-.1f)*.55f,BRONZE);
  for(int i=0;i<8;i++){float X=(i-3.5f)*5.9f,z=sqrtf(mx(0,24.6f*24.6f-X*X))/2.1f+.8f;V o=rY(sub(q,v(X,3.4f,z)),-X*.03f);float L=13-fabsf(i-3.5f)*1.1f;float e=ext(F2("M25.4 28H30.6V38L28 42.6 25.4 38z",o.x+28,28+o.y*14.6f/(L+1.6f)),o.z,.9f,.45f);U(h,e*.8f,i&1?BRONZE:STEEL);U(h,cap(o,v(0,2,1),v(0,L-4,1),.5f,.35f),i&1?STEEL:BRONZE);ball(o,h,0,.6f,1.1f,1,GILT);}
  V o=sub(q,v(0,0,12.8f));U(h,ext(l2(o.x,o.y*1.15f)-5.4f,o.z,1.6f,.8f),BRONZE);U(h,ext(fabsf(l2(o.x,o.y*1.15f)-4.6f)-.6f,o.z-.9f,1.3f,.5f),GILT);U(h,cap(o,v(0,-3.6f,2),v(0,3.4f,2),1,.3f),GLOW);}
static void s_spe_bo(V p,H*h){for(int k=0;k<2;k++){V q=rY(sub(p,k?v(35,52,6):v(14.4f,41.4f,-8)),-.30f);float y=q.y,cx=-2.4f;float t=cl((-y-5)/30,0,1),r=mix(5,6.8f,t);float sh=mx(l2(q.x-cx,q.z*1.12f)-r,mx(y+3,-y-33));float d=mx(smin(sh,footf(q,1,1),4.6f),y+.1f);U(h,(d+.3f*sinf(y*1.0f+q.x*.4f)*ss(-7,-10,y))*.72f,DLEA);sole(q,h,1,2.6f,DWOOD);
   // бронзова поножа з м'язами й вістрям на коліні
   V o=v(q.x-cx-1.2f,y+20,q.z);float g=mx(sh-1.2f,mx(fabsf(o.x)-5.4f,-o.z));g=mx(g,-y-37)-.45f*(1-ss(0,1.6f,fabsf(o.x)))-.3f*(1-ss(0,1.8f,fabsf(fabsf(o.x)-3.4f-.1f*o.y)));g=mx(g,y+8.4f);U(h,g*.65f,BRONZE);U(h,mx(g-.45f,mn(fabsf(y+9.6f),fabsf(y+31.6f))-1)*.65f,GILT);
   {V e=sub(q,v(cx+1.6f,-32,r*.72f));U(h,ell(e,v(5,5,3.6f)),BRONZE);U(h,cap(e,v(0,0,2.6f),v(1.4f,-1,8),1.6f,.15f)*.8f,STEEL);U(h,cap(e,v(0,-2,0),v(.6f,-10.4f,1),2.4f,.3f)*.8f,BRONZE);}
   for(int i=0;i<2;i++)U(h,mx(sh-.8f,mx(fabsf(y+14+i*11)-1,o.z-1))*.7f,LEA);for(int i=0;i<3;i++)U(h,mx(d-.7f,fabsf(q.x-6-i*3.4f-(y+3)*.35f)-1.35f)*.72f,i&1?STEEL:BRONZE);U(h,mx(l2(q.x-cx,q.z*1.12f)-r+1.2f,fabsf(y+33)-.7f),BLACK);}}
static void s_spe_ar(V p,H*h){V m=flip(p,56);float w=fabsf(p.x-28);U(h,pil(F2("M14 20L7 30 9 41 15 42 17 30z",m.x,m.y),p.z+1,5,5),CANV);
  float D=F2("M16 17L21 13Q28 20 35 13L40 17 45 30 43 42Q41 50 42 56Q28 61 14 56Q15 50 13 42L11 30z",p.x,p.y);float d=pil(D,p.z,16,12);d=mx(d,-ell(sub(p,v(28,10,7)),v(9,8,13)));
  // викуваний торс: груди, живіт
  float g=L2("M14.6 35Q21 42 28 37Q35 42 41.4 35",p.x,p.y),g2=L2("M28 38V56M22 43Q28 45 34 43M21.6 49Q28 51 34.4 49",p.x,p.y);d+=.9f*(1-ss(0,1.2f,g))+.6f*(1-ss(0,1,g2));U(h,d,BRONZE);U(h,mx(d-.7f,fabsf(D+1.5f)-1.1f)*.8f,GILT);
  // одна діра, латана залізом і дротом
  {V q=sub(p,v(36,29.4f,10));U(h,mx(d-.7f,l2(q.x,q.y)-4.4f+.8f*sinf(atan2f(q.y,q.x)*5))*.7f,IRON);U(h,mx(d-1.05f,l2(q.x*2.6f,q.y)-1.9f)*.7f,BLACK);for(int i=0;i<6;i++){float a=i*TAU/6;U(h,cap(q,v(cosf(a)*2.7f,sinf(a)*2.7f,2),v(cosf(a)*5.6f,sinf(a)*5.6f,1),.5f,.5f),STR);}}
  for(int r=0;r<2;r++){float y0=57+r*8,X=wrap(p.x-28+(r?0:2.8f),5.6f);if(p.y>y0-3&&p.y<y0+15&&w<18.6f){V q=v(X,p.y-(y0+5.5f),p.z-(5.6f-r*1.6f)*sqrtf(mx(0,1-powf((p.x-28)/19.6f,2))));U(h,ext(F2("M25.6 21H30.4V31L28 35.4 25.6 31z",q.x+28,q.y+28),q.z,.9f,.4f)*.8f,r?LEA:BRONZE);U(h,len(v(X,p.y-(y0+3),q.z-1))-.8f,GILT);}}
  U(h,ext(F2("M14.6 53Q28 58.4 41.4 53V57Q28 62.4 14.6 57z",p.x,p.y),p.z-10+w*w*.03f,1.4f,.6f),LEA);
  // короткий плащ через ліве плече
  {float C=F2("M10 16Q17 11 23 15Q21 26 17 34Q12 44 13 58L4 62Q2 44 6 28z",p.x,p.y);U(h,(pil(C,p.z-6.4f,6,6)+.8f*sinf(p.x*1.1f+p.y*.18f))*.75f,CANV);ball(p,h,19.4f,17.4f,12.4f,2.5f,GILT);U(h,cap(p,v(17,15,13.6f),v(22.4f,20.4f,13.6f),.6f,.3f),STEEL);}
  U(h,cap(m,v(17,17,8),v(20.6f,11.4f,-1),2.6f,2.4f)*.9f,LEA);}
/* ---- */

#include "two.h"
static void setp(V p,H*h){static void(*const F[40])(V,H*)={s_bar_ar,s_bar_gl,s_bar_be,s_bar_bo,s_ama_of,s_ama_gl,s_ama_bo,s_ama_am,s_sor_of,s_sor_ar,s_sor_ri,s_sor_am,s_nec_of,s_nec_ar,s_nec_be,s_nec_ri,s_pal_ar,s_pal_of,s_pal_gl,s_pal_am,s_dru_ar,s_dru_gl,s_dru_bo,s_dru_am,s_asa_of,s_asa_gl,s_asa_bo,s_asa_ri,s_spe_of,s_spe_ar,s_spe_be,s_spe_bo,s_alc_of,s_alc_gl,s_alc_be,s_alc_am,s_mnk_ar,s_mnk_be,s_mnk_of,s_mnk_bo};F[B](p,h);}
// тканина, друга тканина, камінь для кожної частини
static void scol(void){static const unsigned char c[10][9]={{120,60,40,80,50,34,200,30,24},{92,104,84,60,66,52,120,190,220},{66,74,112,44,48,76,120,190,255},{46,44,52,70,40,44,150,230,150},{214,196,150,44,42,56,255,210,120},{90,78,54,60,50,36,230,190,60},{52,46,58,34,30,40,210,30,36},{128,44,34,60,40,34,255,130,70},{70,104,52,120,92,44,120,214,70},{96,74,50,50,44,40,230,170,90}};const unsigned char*k=c[B/4];CLO=rgb(k[0],k[1],k[2]);CL2=rgb(k[3],k[4],k[5]);GEMC=rgb(k[6],k[7],k[8]);if(B==11)GEMC=rgb(110,170,220);if(B==10)GEMC=rgb(80,160,236);CAPM=smat;}
