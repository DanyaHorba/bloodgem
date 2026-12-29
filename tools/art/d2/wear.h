// Одяг за родом: ухилення (плащі, тонка шкіра) і щит (мантії, шовк). Перші три форми кожної речі, важкі, лежать в items.c.
// CANV тканина кольору CLO, CANV2 кольору CL2 (рідкість їх не міняє), CLOTH оздоба, що бере колір рідкості.
#define E3(s,z,hh,r) ext(F2(s,p.x,p.y),(z),hh,r)
// складки сукна: розходяться від грудей до подолу
I_ float folds(V p,float cx,float y0,float n,float a){float u=(p.x-cx)/(9+mx(0,p.y-y0)*.30f);return a*1.35f*sinf(u*n+1.2f*sinf(p.y*.05f+cx))*ss(y0,y0+26,p.y);}
static void star5(V p,H*h,float x,float y,float z,float R,int n,int id){V q=v(p.x-x,p.y-y,p.z-z);float a=atan2f(q.x,-q.y),s=TAU/n;a=wrap(a,s);float r=l2(q.x,q.y),X=r*sinf(fabsf(a)),Y=r*cosf(a);float D=X*.93f+Y*.36f-R*.36f;U(h,mx(D,fabsf(q.z)-.9f+r*.10f)*.7f,id);}
static void moon(V p,H*h,float x,float y,float z,float R,float a,int id){V q=rZ(v(p.x-x,p.y-y,p.z-z),a);float D=mx(l2(q.x,q.y)-R,-(l2(q.x-R*.46f,q.y)-R*.84f));U(h,ext(D,q.z,1.f,.45f),id);}
static void cuirass(V p,H*h){float w=fabsf(p.x-28);V m=flip(p,56);
  // шкіряна основа під пахвами й ремені
  U(h,pil(F2("M14 20L7 30 9 41 15 42 17 30z",m.x,m.y),p.z+1,5,5),DLEA);
  float D=F2("M16 17L21 13Q28 20 35 13L40 17 45 30 43 43Q42 51 41 55Q28 60 15 55Q14 51 13 43L11 30z",p.x,p.y);float d=pil(D,p.z,16,12.5f);d=mx(d,-ell(sub(p,v(28,10,7)),v(9,8,13)));d-=.8f*(1-ss(0,2.2f,w));
  float g=L2("M14.6 36Q21 46 28 41Q35 46 41.4 36",p.x,p.y);d+=.9f*(1-ss(0,1.1f,g))-.4f*(1-ss(1,2.8f,g));U(h,d,STEEL);
  {float e=F2("M16 17L21 13Q28 20 35 13L40 17 45 30 43 43Q42 51 41 55Q28 60 15 55Q14 51 13 43L11 30z",p.x,p.y);U(h,mx(d-.7f,fabsf(e+1.5f)-1.1f)*.8f,DARK);}
  // розхилений край і дві смуги нижче
  for(int i=0;i<2;i++){float y=60+i*6.6f,s=14.4f+i*1.9f,z=9.6f;V q=v(p.x-28,p.y-y,p.z);float a=l2(q.x/s,q.z/z)-1,r=mx(a*z*.8f,fabsf(q.y-.012f*q.x*q.x)-3.8f);U(h,mx(r,-(a*z*.8f+1.4f))*.7f-.3f,STEEL);U(h,mx(a*z*.8f-.5f,fabsf(q.y-.012f*q.x*q.x-3.4f)-.9f)*.7f,DARK);}
  U(h,ext(F2("M14.6 52.6Q28 58 41.4 52.6V56.6Q28 62 14.6 56.6z",p.x,p.y),p.z-10+w*w*.03f,1.4f,.6f),DLEA);U(h,mx(rbox(sub(p,v(28,57.3f,11.6f)),v(3.6f,3.3f,.9f),.5f),-rbox(sub(p,v(28,57.3f,12)),v(2,1.7f,2),.3f)),STEEL);
  // наплічні ремені з пряжками
  U(h,cap(m,v(17,17,8),v(20.6f,11.4f,-1),2.6f,2.4f)*.9f,DLEA);ball(m,h,17.4f,19.4f,10.2f,1.4f,GOLD);
  static const float rv[]={14.8f,30,41.2f,30,16,48.6f,40,48.6f,21,53,35,53,18.4f,24,37.6f,24};rivets(p,h,rv,8,10.4f,1.05f,GOLD);}
static void cloak(V p,H*h){
  const char*s="M18 20Q28 28 38 20Q47 24 48.6 38L54 78Q48 82 40 79.4Q33 82.6 28 80Q23 82.6 16 79.4Q8 82 2 78L7.4 38Q9 24 18 20z";float D=F2(s,p.x,p.y);
  float slit=F2("M27.2 30L28.8 30Q31 54 37 84L19 84Q25 54 27.2 30z",p.x,p.y);
  float d=pil(D,p.z,12,9)+folds(p,28,26,7.6f,1.5f);d=smax(d,-slit*.8f,1.6f);U(h,d*.8f,CANV);
  U(h,mx(d-.55f,mx(fabsf(slit-1.3f)-.8f,D+.5f))*.7f,GOLD);U(h,mx(d-.5f,fabsf(D+2.4f)-.55f+(p.y<74)*9)*.7f,GOLD);
  U(h,pil(F2("M21 28H35L38 78Q28 81 18 78z",p.x,p.y),p.z+2.4f,8,5)+.3f*sinf(p.y*.9f)*ss(48,52,p.y),DLEA);U(h,ext(F2("M20 50Q28 53 36 50V54.6Q28 57.6 20 54.6z",p.x,p.y),p.z-2.6f,1.4f,.6f),LEA);U(h,rbox(sub(p,v(28,53.6f,4.4f)),v(2.4f,2.4f,.9f),.5f),GOLD);
  // пелерина й каптур
  float c=F2("M15 21Q28 31 41 21Q48 27 49 38Q39 45 28 42.6Q17 45 7 38Q8 27 15 21z",p.x,p.y);float e=pil(c,p.z-1.2f,9,10.6f)+folds(p,28,18,6,1.1f);e=smax(e,-(slit-.2f)*.8f,1.2f);U(h,e*.8f,CANV);
  float k=F2("M28 2.4Q17 3.4 14.4 15Q14 23 18.4 28Q28 34 37.6 28Q42 23 41.6 15Q39 3.4 28 2.4z",p.x,p.y);float hd=pil(k,p.z-3,12,11.6f)+.5f*sinf(l2(p.x-28,(p.y-17)*.8f)*1.1f)*ss(8,11,l2(p.x-28,p.y-17));float op=ell(sub(p,v(28,17.6f,13)),v(8.6f,10,11));
  U(h,smax(hd,-op,1.4f)*.75f,CANV);U(h,mx(fabsf(op)-1.f,hd-.7f)*.7f,CANV2);U(h,ell(sub(p,v(28,18,4)),v(8.4f,9.8f,5)),BLACK);
  // застібка-листок
  U(h,ext(F2("M28 27.4Q34 30 33 36Q30 40 28 41.4Q26 40 23 36Q22 30 28 27.4z",p.x,p.y),p.z-13.4f,1.4f,.8f),GOLD);jewel(p,h,28,34,14.4f,2.7f);}
static void nightsh(V p,H*h){V m=flip(p,56);float w=28-m.x;
  float a=F2("M17 14L8 21Q3 34 2.4 51L11 54Q13 40 18 32z",m.x,m.y);U(h,(pil(a,p.z,7,6.6f)+.5f*sinf(p.y*.95f+m.x*.5f)*ss(26,30,p.y))*.85f,CANV);
  U(h,mx(pil(a,p.z,7,6.6f)-.6f,fabsf(m.y-50.6f+(m.x-7)*-.32f)-1.5f)*.8f,SILV);for(int i=0;i<3;i++)U(h,mx(pil(a,p.z,7,6.6f)-.6f,fabsf(m.y-38-i*3.6f+(m.x-7)*(i&1?.5f:-.5f))-.7f)*.8f,DLEA);
  float D=F2("M18 13L23 9Q28 15 33 9L38 13 42.6 30 40 49Q45 66 45 78Q36 82.6 28 80Q20 82.6 11 78Q11 66 16 49L13.4 30z",p.x,p.y);float d=pil(D,p.z,13,10)+folds(p,28,50,8,1.5f);d=mx(d,-ell(sub(p,v(28,8,8)),v(6.6f,7,10)));U(h,d*.8f,CANV);U(h,mx(d-.5f,fabsf(D+1.8f)-.8f+(p.y<70)*9)*.7f,SILV);
  // запах навхрест
  U(h,mx(d-.7f,L2("M23.4 10Q26 20 37 47",p.x,p.y)-1.5f)*.7f,CANV2);U(h,mx(d-1.2f,L2("M33 10Q30 20 18 47",p.x,p.y)-1.5f)*.7f,CANV2);
  // широкий чорний пояс із вузлом
  U(h,(ext(F2("M14.6 45Q28 50 41.4 45V54.6Q28 60 14.6 54.6z",p.x,p.y),p.z-8.8f+w*w*.03f,1.8f,.8f)+.35f*sinf(p.y*1.7f+w*.15f)),CLOTH);U(h,ell(sub(p,v(22,53,11.4f)),v(3.4f,3,2)),CLOTH);U(h,ext(F2("M21 54L18 72 22.6 73 24 55z",p.x,p.y),p.z-10.6f,.9f,.5f),CLOTH);U(h,ext(F2("M22.6 54L25.4 68 29 66.6 25 54z",p.x,p.y),p.z-10.2f,.9f,.5f),CLOTH);
  moon(p,h,28,33,11.8f,5.2f,-.5f,SILV);}
static void robe(V p,H*h,int t){V m=flip(p,56);float w=28-m.x;int c=CANV;
  // широкі рукави з темним нутром
  float a=F2("M18 12Q10 15 7.6 26L1 55Q7 60.6 14 56.4Q17 42 20 32z",m.x,m.y);float A=pil(a,p.z,8,8)+.8f*sinf(m.x*1.0f+m.y*.25f)*ss(28,46,m.y);V k=rZ(sub(m,v(7.6f,56,0)),.12f);U(h,mx(smax(A,-ell(k,v(5,2.6f,9)),1),m.y-57.4f)*.8f,c);U(h,ell(sub(m,v(7.6f,54.4f,0)),v(4.6f,3,5)),BLACK);float hb=fabsf(m.y-52.4f-(m.x-7)*-.12f+(m.x-7)*(m.x-7)*.05f)-1.7f;U(h,mx(A-.6f,hb)*.7f,t==0?CANV2:GOLD);
  float D=F2("M19 11Q28 17 37 11L41 24 39 44Q44 62 48 79Q38 83.4 28 81Q18 83.4 8 79Q12 62 17 44L15 24z",p.x,p.y);float d=pil(D,p.z,13,10)+folds(p,28,40,t==2?6.4f:7.6f,1.6f);U(h,d*.8f,c);
  if(t==0){// проста мантія: мотузка й відкинутий каптур
   U(h,mx(d-.4f,fabsf(D+2)-1.1f+(p.y<72)*9)*.7f,CANV2);
   for(int i=0;i<2;i++){float y=43.6f+i*3+w*w*-.012f,z=9.6f-w*w*.030f;V q=v(p.x-28,p.y-y,p.z-z);U(h,(l2(q.y,q.z)-1.6f-.35f*sinf(p.x*1.9f+i*2+atan2f(q.y,q.z)))*.75f+(w>13.4f)*2,ROPE);}
   U(h,ell(sub(p,v(25,46.6f,11.4f)),v(2.9f,2.7f,2.2f)),ROPE);for(int i=0;i<2;i++){float X=23.4f+i*4;float L=62+i*6;U(h,(cap(p,v(25,48,11.4f),v(X,L,11.4f),1.1f,1.1f)-.25f*sinf(p.y*2))*.8f,ROPE);U(h,ell(sub(p,v(X,L+2.6f,11.4f)),v(1.7f,3.4f,1.5f)),ROPE);}
   V q=sub(p,v(28,16,2));float r=l2(q.x/12.6f,q.y/7.4f);U(h,(l2((r-1)*7.4f,(p.z-5)*.8f)-4.2f+.5f*sinf(atan2f(q.y,q.x)*7))*.7f,c);U(h,ell(sub(p,v(28,14.4f,4)),v(9.4f,5,3.4f)),BLACK);
  }else if(t==1){// роба мудреця: світла смуга зі знаками, стоячий комір
   float P=F2("M23.6 14H32.4L34 44 36.4 81H19.6L22 44z",p.x,p.y);float e=mx(d-.8f,P);U(h,e*.7f,CANV2);U(h,mx(d-1.3f,fabsf(P)-.9f)*.7f,GOLD);float g=1e9;for(int i=0;i<4;i++)g=mn(g,gd(gp(GLY[i*3+1],1),p.x,(p.y-(i<2?17+i*13:58+(i-2)*11.6f))*1.45f)*.8f);U(h,mx(d-1.15f,mx(g-.75f,fabsf(p.x-28)-4.4f))*.7f,CLOTH);
   U(h,mx(d-.7f,fabsf(D+2.2f)-1.3f+(p.y<72)*9)*.7f,GOLD);U(h,ext(F2("M16.4 43Q28 48 39.6 43V49.4Q28 54.6 16.4 49.4z",p.x,p.y),p.z-10+w*w*.03f,1.6f,.7f),CLOTH);jewel(p,h,28,48.4f,12.6f,2.6f);
   U(h,mx(ext(F2("M17 14L14.6 4.4Q21 7.6 24.4 6L27.4 16z",m.x,m.y),p.z-3-m.x*.16f,1.3f,.6f),-99),c);U(h,ext(fabsf(F2("M17 14L14.6 4.4Q21 7.6 24.4 6L27.4 16z",m.x,m.y)+.5f)-.6f,p.z-4.2f-m.x*.16f,1.1f,.5f),GOLD);
  }else{// шати провидця: золоте оплічя, зорі, верхня сукня розходиться над темною
   float P=F2("M26 40H30L41 84H15z",p.x,p.y);U(h,mx(d-.5f,P)*.7f,CANV2);U(h,mx(d-1.2f,fabsf(P)-1.1f+(p.y<46)*9)*.7f,GOLD);U(h,mx(d-.8f,fabsf(D+2.2f)-1.3f+(p.y<72)*9)*.7f,GOLD);
   float C=F2("M19 11Q28 17 37 11L46.6 17.4Q46 24 41 25L34.6 27 28 38 21.4 27 15 25Q10 24 9.4 17.4z",p.x,p.y);float e=pil(C,p.z-3.4f,8,8.8f);U(h,e*.85f,GOLD);U(h,mx(e-.5f,C+2.6f)*.8f,CANV2);U(h,mx(e-1.1f,fabsf(C+4.4f)-.5f)*.7f,SILV);
   U(h,ext(F2("M17.6 41Q28 46 38.4 41V46.4Q28 51.6 17.6 46.4z",p.x,p.y),p.z-10+w*w*.03f,1.5f,.7f),GOLD);jewel(p,h,28,25.6f,14.4f,3.9f);ball(p,h,28,46.6f,12.4f,1.9f,SILV);
   for(int i=0;i<3;i++)star5(m,h,i==0?14.4f:i==1?17:12.4f,i==0?66:i==1?56.6f:73.6f,i==0?7.4f:i==1?8.8f:6,i==2?2.4f:3,4,SILV);star5(p,h,28,64,11.8f,3.4f,4,GOLD);star5(p,h,28,75,11.8f,2.6f,4,GOLD);
  }}
/* --- рукавиці ухилення й щита --- */
static void hand2(V q,H*h){int t=B-3;int a=t==0?LEA:t==1?DLEA:t==2?DARK:t==3||t==4?CANV:CANV2;int cl0=t==0||t==1;
  float L=t==0?16:t==1?25:t==3?26:23;V c=v(q.x,q.y-L/2-1,q.z);float k=cl((q.y-1)/L,0,1),r=mix(5.9f,t==0?7.4f:t==1?8:t==3?8.6f:10.4f,k*k);if(t==3)r+=.8f*sinf(atan2f(q.x,q.z)*9)*ss(.72f,1,k)+1.8f*ss(.78f,1,k);
  float d=l2(c.x,c.z*1.25f)-r;float g=mx(d,fabsf(c.y)-L/2)*.72f-.3f;
  if(t==4){float u=wrap(q.x+q.y,3.f),w=wrap(q.x-q.y,3.f);g+=.4f*(1-ss(0,.7f,mn(fabsf(u),fabsf(w))));}if(t>2)g+=.25f*sinf(q.y*1.1f+q.x*.4f)*(t==3);
  U(h,g,a);
  float palm=smin(ell(sub(q,v(0,-5,0)),v(7,7.2f,4.2f)),ell(sub(q,v(0,-9,.6f)),v(6.9f,3.6f,3.8f)),2);if(t==4){float u=wrap(q.x+q.y,3.f),w=wrap(q.x-q.y,3.f);palm+=.35f*(1-ss(0,.7f,mn(fabsf(u),fabsf(w))));}U(h,palm,a);
  float e=d*.72f;
  if(t==0){for(int i=0;i<3;i++)U(h,mx(e-.8f,fabsf(q.y-4-i*4.4f-q.x*.12f)-1.5f)*.8f,DLEA);U(h,mx(e-1.f,fabsf(q.y-15.6f)-1.3f)*.8f,HIDE);U(h,mx(palm-.45f,fabsf(ell(sub(q,v(0,-6,4)),v(5,4.6f,9)))-.35f)*.7f,STR);{V o=sub(q,v(-1.4f,8.4f,6.9f));U(h,mx(rbox(o,v(2.1f,2.1f,.7f),.4f),-rbox(o,v(1.1f,1.1f,2),.2f)),STEEL);}}
  if(t==1){for(int i=0;i<3;i++){U(h,mx(e-.9f,fabsf(q.y-5-i*7-q.x*.14f)-1.4f)*.8f,LEA);V o=sub(q,v(-1.6f,5+i*7,r/1.25f+1.1f));U(h,mx(rbox(o,v(2.1f,2,.7f),.4f),-rbox(o,v(1.1f,1,2),.2f)),STEEL);}U(h,mx(palm-.6f,fabsf(q.y+3+q.x*.5f)-1.1f)*.8f,LEA);}
  if(t==2){for(int i=0;i<4;i++)U(h,mx(e-.8f,fabsf(q.y-4-i*5.4f+q.x*q.x*.05f)-2.2f)*.7f,i&1?DARK:STEEL);U(h,ell(sub(q,v(0,-5.5f,1.4f)),v(6.6f,6.4f,4)),STEEL);U(h,mx(ell(sub(q,v(0,-5.5f,1.8f)),v(6.6f,6.4f,4)),l2(q.x,(q.y+5.5f)*.6f)-1.6f),CLOTH);}
  if(t==3){U(h,mx(e-.8f,fabsf(q.y-3.4f)-1.3f)*.8f,CLOTH);V o=sub(q,v(0,3.4f,6));U(h,ell(sub(o,v(3,0,0)),v(3,1.9f,1.3f)),CLOTH);U(h,ell(sub(o,v(-3,0,0)),v(3,1.9f,1.3f)),CLOTH);ball(q,h,0,3.4f,7,1.2f,GOLD);}
  if(t==4){U(h,mx(e-.9f,fabsf(q.y-L)-1.5f)*.8f,GOLD);U(h,mx(e-.9f,fabsf(q.y-3)-1.1f)*.8f,GOLD);U(h,mx(palm-.55f,mx(gd(gp(GLY[4],1),q.x*1.5f+14,(q.y+5.6f)*1.3f+14)*.7f-.42f,-q.z))*.7f,GLOW);for(int i=-1;i<2;i++)U(h,mx(e-.75f,mx(fabsf(fabsf(q.x-i*5)*.9f+fabsf(q.y-13.4f)-2.6f)-.35f,-q.z))*.7f,GLOW);}
  if(t==5){U(h,mx(e-.9f,fabsf(q.y-L)-1.7f)*.8f,GOLD);U(h,mx(e-.9f,fabsf(q.y-3)-1.2f)*.8f,GOLD);star5(q,h,0,-5.6f,4.6f,6.6f,8,GOLD);U(h,gemf(sub(q,v(0,-5.6f,5.4f)),2.6f,2.4f,8),GEM);star5(q,h,0,13.4f,6.6f,4,4,SILV);star5(q,h,-4.6f,19.6f,6.2f,2.4f,4,SILV);star5(q,h,4.6f,19.6f,6.2f,2.4f,4,SILV);}
  static const float fx[4]={-5.4f,-1.8f,1.8f,5.3f},fl[4]={7,9.4f,10,8};
  for(int i=0;i<4;i++){float s=t==0?.42f:t==2?.72f:1;V k0=v(fx[i],-10,1),k1=v(fx[i]*1.10f,-10-fl[i]*.52f*s,2.4f),k2=v(fx[i]*1.14f,-10-fl[i]*s,1.4f);U(h,cap(q,k0,k1,1.95f,1.85f),a);U(h,cap(q,k1,k2,1.85f,t==0?1.8f:1.45f),a);
   if(t==0){V o=sub(q,v(k2.x*1.01f,k2.y-1,k2.z));o=rX(o,-.45f);U(h,cyl(o,2.1f,1.1f)-.2f,HIDE);U(h,cyl(sub(o,v(0,-1.2f,0)),1.45f,.4f),BLACK);}
   if(t==2){V b=v(k2.x*1.02f,k2.y-4.4f,k2.z+2.6f),e2=v(k2.x*1.04f,k2.y-9.4f,k2.z+1.2f);U(h,cap(q,k2,b,1.7f,1.2f),STEEL);U(h,cap(q,b,e2,1.2f,.12f)*.8f,STEEL);ball(q,h,k0.x,k0.y,k0.z+1.4f,1.7f,DARK);}
   if(t==5)ball(q,h,k1.x,k1.y,k1.z+.8f,1.2f,GOLD);}
  {float s=t==0?.4f:1;V k0=v(6,-3,.6f),k1=v(10,-6.6f,2.4f),k2=v(10.8f,-6.6f-4.8f*s,2.4f);U(h,cap(q,k0,k1,2.6f,2.1f),a);U(h,cap(q,k1,k2,2.1f,1.6f),a);if(t==0){V o=rX(sub(q,v(k2.x,k2.y-1,k2.z)),-.45f);U(h,cyl(o,2.2f,1.1f)-.2f,HIDE);U(h,cyl(sub(o,v(0,-1.2f,0)),1.5f,.4f),BLACK);}if(t==2)U(h,cap(q,k2,v(k2.x+1.4f,k2.y-6,k2.z),1.5f,.12f)*.8f,STEEL);}
  (void)cl0;}
/* --- взуття: стопа праворуч, підошва на y=0; шість видів --- */
#define SH(rr,y1,y2) mx(l2(p.x-cx,p.z*1.12f)-(rr),mx(y+(y1),-y-(y2)))
static float footf(V p,float s,float hh){float f=ell(sub(p,v(4*s,-3.6f*hh,0)),v(11.4f*s,4.8f*hh,5.2f));return smin(f,ell(sub(p,v(-2.8f,-4.6f*hh,0)),v(5.8f,5.4f*hh,5.2f)),3);}
static void sole(V p,H*h,float s,float t,int id){float f=smin(ell(v(p.x-4*s,p.y*.2f,p.z),v(12.4f*s,50,5.9f)),ell(v(p.x+2.8f,p.y*.2f,p.z),v(6.6f,50,5.9f)),3);U(h,mx(f,fabsf(p.y+t*.5f-1.6f)-t*.5f)*.8f,id);}
static void buckle(V p,H*h,float x,float y,float z,int id){V q=sub(p,v(x,y,z));U(h,mx(rbox(q,v(2.3f,2.3f,.8f),.5f),-rbox(q,v(1.2f,1.2f,2),.2f)),id);}
static void boot2(V p,H*h){float y=p.y;int t=B;float top=t==1?39:t==0?30:t==2?34:t==3?12.5f:t==4?27:t==5?28:t==6?9.6f:t==7?18:36;
  float k=cl((-y-5)/(top-5),0,1),r=mix(5.1f,t==8?6.6f:7.f,k),cx=-2.4f-1.2f*k+1.1f*sinf(k*PI);float sh=SH(r,3,top),ft=footf(p,1,1);float d=mx(smin(sh,ft,t==2?4:5),y+.1f);
  if(t==0||t==1){int a=t?DLEA:LEA;float fo=.42f*sinf(y*1.0f+p.x*.45f)*ss(-7,-10,y)*ss(-19,-14,y);U(h,(d+fo)*.72f,a);sole(p,h,1,2.8f,BLACK);U(h,mx(rbox(sub(p,v(-4.4f,1.2f,0)),v(4,2.2f,4.8f),.5f),-99),DWOOD);
   U(h,mx(d-.7f,fabsf(y+6.6f-(p.x-cx)*.22f)-1.5f)*.7f,t?LEA:DLEA);buckle(p,h,cx+3.6f,-6,6.6f,t?SILV:GOLD);
   U(h,mx(d-.45f,L2("M14 20Q19 15 18 9",p.x+10,p.y+20)-.45f)*.7f,STR);
   if(t==0){float c=mx(l2(p.x-cx,p.z*1.12f)-r-1.2f,fabsf(y+27)-3.6f);U(h,(c+.3f*sinf(atan2f(p.x-cx,p.z)*6))*.7f,HIDE);for(int i=0;i<4;i++){float Y=-10.6f-i*3.2f,z=r/1.12f+.5f;U(h,cap(p,v(cx+.6f,Y,z),v(cx+4.4f,Y-2.2f,z-.8f),.5f,.5f),STR);U(h,cap(p,v(cx+4.4f,Y,z-.8f),v(cx+.6f,Y-2.2f,z),.5f,.5f),STR);}}
   else{float R=mix(8,10.6f,cl((-y-24)/14,0,1));float c=mx(l2(p.x-cx,p.z*1.12f)-R,mx(y+24.6f-1.4f*cosf(atan2f(p.x-cx,p.z)*2),-y-38.6f));U(h,c*.62f,LEA);U(h,mx(c-.5f,fabsf(y+25.8f-1.4f*cosf(atan2f(p.x-cx,p.z)*2))-.9f)*.6f,GOLD);U(h,mx(l2(p.x-cx,p.z*1.12f)-R+1.4f,fabsf(y+38.4f)-.7f),BLACK);U(h,mx(d-.7f,fabsf(y+17)-1.3f)*.7f,LEA);buckle(p,h,cx+2.6f,-17,7,SILV);U(h,cap(p,v(-9,-6,0),v(-13,-7.4f,0),1.1f,.8f),GOLD);}
   if(t==0)U(h,mx(l2(p.x-cx,p.z*1.12f)-r+1.2f,fabsf(y+30)-.7f),BLACK);
  }else if(t==2){U(h,d*.72f,STEEL);sole(p,h,1,2.6f,DARK);for(int i=0;i<4;i++){float X=4.4f+i*3;U(h,mx(d-.75f,fabsf(p.x-X-(y+3)*.35f)-1.3f)*.72f,i&1?STEEL:DARK);}
   float gr=mx(sh-1.1f,fabsf(p.x-cx-1.6f)-4);gr=mx(gr,fabsf(y+18)-10);U(h,gr*.7f-.2f,STEEL);U(h,mx(sh-2.1f,mx(fabsf(p.x-cx-1.8f)-.7f,fabsf(y+18)-9.6f))*.7f,GOLD);U(h,ell(sub(p,v(cx+1.6f,-29,r*.72f)),v(4.8f,4.2f,3.2f)),STEEL);ball(p,h,cx+2,-29,r*.72f+3.2f,1.1f,GOLD);U(h,mx(d-.9f,fabsf(y+7-(p.x-cx)*.2f)-1.3f)*.7f,GOLD);U(h,mx(sh-.9f,fabsf(y+32.4f)-1.8f)*.7f,GOLD);U(h,mx(l2(p.x-cx,p.z*1.12f)-r+1.2f,fabsf(y+34)-.7f),BLACK);
  }else if(t==3){U(h,(d+.2f*ns(mul(p,.4f)))*.75f,HIDE);sole(p,h,1,1.8f,DLEA);U(h,mx(d-.5f,fabsf(ell(sub(p,v(8,-8,0)),v(7,4.6f,4.4f)))-.5f)*.7f,STR);
   float a=atan2f(p.x-cx,p.z),R=l2(p.x-cx,p.z*1.12f);U(h,mx(R-r-1,fabsf(y+11)-1.5f)*.7f,LEA);float fr=mx(R-r-1.3f,fabsf(y+7.6f)-3.4f);fr=mx(fr,.55f-fabsf(wrap(a,.34f))*5);U(h,fr*.55f,LEA);U(h,mx(R-r+1.2f,fabsf(y+12.5f)-.7f),BLACK);
   for(int i=0;i<4;i++)ball(p,h,6+i*2.2f,-8.4f+i*.9f,4.6f-i*.25f,1.05f,i&1?CLOTH:GOLD);
  }else if(t==4){float w=sinf((y*1.0f+(p.x-cx)*.42f)*1.25f);U(h,(d-.45f*w*fabsf(w))*.7f,CANV);sole(p,h,1,1.6f,BLACK);U(h,mx(d-.3f,mx(fabsf(p.z-1.8f)-.4f,8-p.x)),BLACK);for(int i=0;i<3;i++)U(h,mx(sh-.9f,fabsf(y+11+i*5.6f+(p.x-cx)*(i&1?.35f:-.35f))-.9f)*.7f,DLEA);U(h,mx(sh-1,fabsf(y+25.4f)-1.6f)*.7f,DLEA);U(h,mx(l2(p.x-cx,p.z*1.12f)-r+1,fabsf(y+27)-.7f),BLACK);buckle(p,h,cx+2,-25.4f,7.4f,STEEL);
  }else if(t==5){U(h,(d+.35f*sinf(y*1.0f+p.x*.4f)*ss(-7,-10,y)*ss(-18,-13,y))*.72f,HIDE);sole(p,h,1,2.4f,DLEA);U(h,mx(d-.7f,fabsf(y+7-(p.x-cx)*.22f)-1.2f)*.7f,LEA);U(h,mx(sh-.9f,fabsf(y+25.6f)-2.1f)*.7f,LEA);U(h,mx(sh-1.5f,fabsf(y+25.6f)-.6f)*.7f,GOLD);U(h,mx(l2(p.x-cx,p.z*1.12f)-r+1.2f,fabsf(y+28)-.7f),BLACK);
   for(int i=0;i<4;i++){V q=rZ(sub(p,v(cx-1,-11,6.6f+i*.35f)),.35f+i*.30f);q.y+=7.6f-i*1.1f;U(h,mx(ell(q,v(2.1f,8.4f-i*1.2f,.9f)),-99)*.8f+.12f*fabsf(sinf(q.y*1.6f+fabsf(q.x)*1.4f)),PAPER);}ball(p,h,cx-1,-10.6f,7.8f,1.9f,GOLD);
  }else if(t==6){float f=footf(p,1.02f,.92f);f=smin(f,SH(5.4f,3,top),3);f=mx(f,y-.1f);U(h,f*.75f,CANV);{float D=L2("M18 21Q26 22 28.4 16Q29 11.6 25.6 11.4",p.x+8,p.y+24.6f);U(h,(l2(D,p.z)-mix(3.2f,.9f,cl((p.x-9)/10,0,1)))*.7f,CANV);}sole(p,h,.98f,1.6f,DLEA);U(h,mx(l2(p.x-cx,p.z*1.12f)-6.1f,fabsf(y+8.8f)-1.2f)*.7f,GOLD);U(h,mx(l2(p.x-cx,p.z*1.12f)-4.4f,fabsf(y+9.6f)-.8f),BLACK);U(h,ell(sub(p,v(8,-7.6f,3.4f)),v(3,2.4f,2)),CLOTH);ball(p,h,8,-8,5.2f,1.1f,GOLD);
  }else if(t==7){sole(p,h,1.02f,3.4f,DWOOD);{float f=smin(ell(v(p.x-4,p.y*.2f,p.z),v(11.6f,50,5.2f)),ell(v(p.x+2.8f,p.y*.2f,p.z),v(6,50,5.2f)),3);U(h,mx(f,fabsf(y+2)-.5f)*.8f,LEA);}float s=fabsf(ft-.2f)-.75f;
   U(h,mx(s,mx(fabsf(p.x-9.4f-(y+4)*.35f)-1.9f,y))*.7f,HIDE);U(h,mx(s,mx(fabsf(p.x-3.2f+(y+4)*.30f)-1.7f,y))*.7f,HIDE);{float R=l2(p.x-cx,p.z*1.12f),S=fabsf(R-5.3f)-.6f;U(h,mx(S,fabsf(y+16)-1.4f)*.7f,HIDE);U(h,mx(S,mx(-p.z,fabsf(y+9.4f-(p.x-cx)*.95f)-1.f))*.55f,HIDE);U(h,mx(S,mx(-p.z,fabsf(y+9.4f+(p.x-cx)*.95f)-1.f))*.55f,HIDE);U(h,mx(S,mx(p.x-cx+4.3f,fabsf(y+8)-8))*.6f,HIDE);U(h,mx(rbox(sub(p,v(cx-5,-15.4f,2)),v(1.6f,1.6f,1),.4f),-99),GOLD);}
   U(h,cylz(sub(p,v(cx+1.4f,-10,5.8f)),2.4f,.7f)-.3f,GOLD);U(h,gemf(sub(p,v(cx+1.4f,-10,6.8f)),1.6f,1.6f,6),GEM);ball(p,h,3.6f,-8.6f,4.4f,1.1f,GOLD);
  }else{U(h,(d+.25f*sinf(y*.9f+p.x*.5f)*ss(-7,-10,y)*ss(-20,-14,y))*.72f,CANV);{V q=sub(p,v(14.6f,-2.6f,0));U(h,ell(q,v(4.6f,2.6f,2.8f)),CANV);}sole(p,h,1.02f,2.2f,SILV);U(h,mx(rbox(sub(p,v(-4.4f,1.6f,0)),v(3.4f,2.4f,4.2f),.5f),-99),DARK);
   float R=l2(p.x-cx,p.z*1.12f);U(h,mx(R-r-.9f,fabsf(y+34-1.6f*cosf(atan2f(p.x-cx,p.z)*2))-2)*.65f,SILV);U(h,mx(R-r+1.2f,fabsf(y+36)-.7f),BLACK);moon(p,h,cx+1,-21,7,4.4f,2.6f,SILV);star5(p,h,cx+3,-21,7.4f,2,4,SILV);U(h,mx(d-.7f,fabsf(y+7-(p.x-cx)*.22f)-1.1f)*.7f,SILV);jewel(p,h,cx+3.4f,-7,6.4f,1.9f);star5(p,h,cx-1.6f,-28,6.6f,1.7f,4,SILV);star5(p,h,cx+3.4f,-13,6.6f,1.7f,4,SILV);}}
static void bo2(V p,H*h){float dx=B==5?3:0;int low=B==3||B==6||B==7;if(low){float k=B==7?1.16f:1.34f;H a={1e9f,0};boot2(rY(mul(sub(p,v(B==7?15:B==6?15:17.4f,B==7?32:26,-9)),1/k),-.30f),&a);boot2(rY(mul(sub(p,v(B==7?34:B==6?24:32,B==7?51:B==6?50:48,7)),1/k),-.30f),&a);U(h,a.d*k,a.id);}else{boot2(rY(sub(p,v(14+dx,B==1||B==8?41.4f:39,-8)),-.30f),h);boot2(rY(sub(p,v(35+dx,52,6)),-.30f),h);}}
/* --- пояси --- */
static void be2(V p,H*h){int t=B-3;V q=rX(sub(p,v(28,t==0||t==3?11.6f:t==1?17.4f:14.4f,0)),-.34f);float a=atan2f(q.x,q.z),r=l2(q.x,q.z*2.1f);
  #define AT(X) v(q.x-(X),q.y,q.z-sqrtf(mx(0,24.6f*24.6f-(X)*(X)))/2.1f)
  if(t==0){for(int i=0;i<2;i++){float Y=(i-.5f)*4.6f;float c=l2((r-23.4f)*.7f,q.y-Y)-2.3f;U(h,(c-.55f*powf(fabsf(sinf(a*15+atan2f(q.y-Y,r-23.4f)*.5f)),.7f))*.5f,ROPE);}V o=AT(1);U(h,(ell(o,v(4.6f,4.6f,3.4f))-.35f*sinf(o.x*1.5f+o.y*1.2f))*.8f,ROPE);for(int i=0;i<2;i++){float s=i?1:-1;V e=v(s*4.6f,10+i*1.4f,2.4f);U(h,(cap(o,v(s,2,2),e,1.5f,1.4f)-.3f*sinf(o.y*2.2f+o.x))*.8f,ROPE);U(h,ell(sub(o,v(s*5.2f,13.2f+i*1.4f,2.4f)),v(2.2f,3,1.8f)),STR);U(h,rbox(sub(o,v(s*4.8f,10.4f+i*1.4f,2.4f)),v(2,1,1.8f),.5f),CLOTH);}return;}
  float hh=t==3?6:t==4||t==5?5:4.6f;float d=mx(fabsf(r-23.6f)-1.1f,fabsf(q.y)-hh);int m=t==1?DLEA:t==2?LEA:t==3?CANV:t==4?DLEA:CANV2;
  if(t==3)d+=.7f*sinf(q.y*1.5f+sinf(a*3)*1.2f);U(h,(d-.3f)*.5f,m);if(t!=3)U(h,(mx(fabsf(r-23.7f)-1.6f,fabsf(fabsf(q.y)-hh+.5f)-.7f)-.1f)*.5f,t==5?GOLD:t==1?LEA:DLEA);
  if(t==1){for(int s=-1;s<=1;s+=2)for(int i=0;i<2;i++){V o=AT(s*(9.4f+i*6.6f));o=rZ(o,s*-.10f);U(h,ext(F2("M25.6 24.6H30.4L30 33 28 38.6 26 33z",o.x+28,o.y+28),o.z-2,1.3f,.6f),LEA);U(h,rbox(sub(o,v(0,-4,2)),v(3.4f,1,1.4f),.5f),GOLD);U(h,cap(o,v(0,-5,2),v(0,-8.6f,2),1.4f,1.5f)-.15f*sinf(o.y*3),DWOOD);U(h,len(sub(o,v(0,-9.8f,2)))-1.8f,GOLD);U(h,rbox(sub(o,v(0,1,2.2f)),v(2.8f,1,1.6f),.4f),STEEL);}V o=AT(0);U(h,mx(rbox(sub(o,v(0,0,1)),v(4.6f,5,1),.6f),-rbox(sub(o,v(0,0,1)),v(2.8f,3.1f,3),.4f)),STEEL);U(h,cap(o,v(-4,0,1.6f),v(3.8f,0,2.2f),.7f,.6f),STEEL);}
  if(t==2){for(int s=-1;s<=1;s+=2)for(int i=0;i<2;i++){float X=s*(10+i*7.4f);V o=AT(X);float w=i?3:3.8f;V c=sub(o,v(0,3.4f,2.4f));U(h,rbox(c,v(w,5.6f,2.6f),1.6f),HIDE);U(h,mx(rbox(sub(c,v(0,-2.6f,.5f)),v(w+.4f,3.4f,2.6f),1.4f),-99),LEA);U(h,cap(c,v(0,-1,3),v(0,1.6f,3.2f),.9f,.8f),DLEA);U(h,len(sub(c,v(0,1.4f,3.6f)))-1.05f,GOLD);}V o=AT(0);U(h,ext(fabsf(l2(o.x,o.y)-4.6f)-1.3f,o.z-1.4f,1.5f,.8f),GOLD);jewel(o,h,0,0,2.4f,2.7f);}
  if(t==3){V o=AT(0);for(int s=-1;s<=1;s+=2){V e=rZ(sub(o,v(s*6,-1.6f,2)),s*.35f);U(h,(ell(e,v(6,3.9f,2.6f))+.4f*sinf(e.y*2+e.x*.3f))*.8f,CLOTH);U(h,mx(ell(sub(e,v(s*2,0,1.4f)),v(3,1.6f,2)),-99),BLACK);V k=v(o.x*s,o.y,o.z);U(h,(ext(F2("M28.4 29L36 40.4Q34 42 30.6 41.6L27 30z",k.x+28,k.y+28),o.z-2.6f+s*.4f,.9f,.5f)+.2f*sinf(o.x*2)),CLOTH);}U(h,ell(sub(o,v(0,0,3)),v(2.8f,3.2f,2.2f)),CLOTH);ball(o,h,0,0,5,1.2f,GOLD);}
  if(t==4){static const int G[]={0,4,7,9,2};for(int i=0;i<5;i++){float X=(i-2)*8.6f;V o=AT(X);o=rY(o,-X*.028f);float w=i==2?4.6f:3.4f,H_=i==2?6.6f:5.4f;float L=gd(gp(GLY[G[i]],1),o.x*(i==2?1.5f:2.1f)+14,o.y*(i==2?1.5f:1.9f)+14)*(i==2?.66f:.5f)+.12f;float e=rbox(sub(o,v(0,0,1.4f)),v(w,H_,1.5f),.8f)+.25f*ns(mul(p,.6f));U(h,(e+.5f*(1-ss(.3f,.8f,L)))*.8f,L<.6f&&o.z>1.8f?GLOW:STONE);}}
  if(t==5){for(int s=-1;s<=1;s+=2)for(int i=0;i<2;i++){V o=AT(s*(10.6f+i*6.4f));star5(o,h,0,0,1.4f,i?2.8f:3.8f,i?4:5,GOLD);}V o=AT(0);U(h,cylz(sub(o,v(0,0,1.2f)),6.4f,1)-.5f,GOLD);U(h,cylz(sub(o,v(0,0,2)),5,1),DARK);moon(o,h,-.6f,0,3.4f,4.4f,0,SILV);U(h,gemf(sub(o,v(1.6f,0,3.6f)),2.2f,2.2f,8),GEM);}}
