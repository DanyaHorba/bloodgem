// Дев'ятий і десятий герой: праща й реторта Алхіміка, обмотки й вервиця Монаха, їхня зброя четвертого акту й по чотири частини комплекту.
// скло реторти: куля й довга шийка донизу
static float retf(V p,float cx,float cy,float R){V q=sub(p,v(cx,cy,0));float d=ell(q,v(R,R*.96f,R));float D=L2("M22 14Q26 5 34 8Q43 13 49 27Q51 32 51.4 37",p.x,p.y);float r=mix(4.6f,1.7f,cl((p.x-20)/28,0,1));return smin(d,l2(D,p.z)-r,4);}
static void cordw(V p,H*h,const char*s,float r,int id){float D=L2(s,p.x,p.y);U(h,(l2(D,p.z)-r-.18f*sinf((p.x+p.y)*2.2f))*.75f,id);}
static void stonef(V p,H*h,V c,float r,int id){V q=sub(p,c);U(h,(ell(rZ(q,.4f),v(r,r*.84f,r*.9f))+.5f*ns(mul(p,.32f)))*.8f,id);}
// --- праща: петля на палець, два ремені, кошик із каменем ---
static void sling(V p,H*h){int m=B==0?LEA:B==1?DLEA:DARK;
 U(h,tor(sub(p,v(9,6.4f,0)),3.5f,B==2?1.3f:1.1f),B==2?GOLD:DLEA);ball(p,h,20,4.6f,0,2.1f,B==2?GOLD:DWOOD);
 cordw(p,h,"M9.4 10Q6 28 9 42Q9.6 52 7.4 60",B==1?1.35f:1.05f,m);cordw(p,h,"M20 6Q23.4 24 19 40Q18.6 51 20.8 60",B==1?1.35f:1.05f,m);
 if(B)for(int i=0;i<(B==2?5:3);i++){float y=17+i*(B==2?8:12);float a=L2("M9.4 10Q6 28 9 42Q9.6 52 7.4 60",p.x,p.y),b=L2("M20 6Q23.4 24 19 40Q18.6 51 20.8 60",p.x,p.y);U(h,mx(l2(a,p.z)-2.1f,fabsf(p.y-y)-1.1f)*.75f,B==2?GOLD:STEEL);U(h,mx(l2(b,p.z)-2.1f,fabsf(p.y-y+2)-1.1f)*.75f,B==2?GOLD:STEEL);}
 {V q=sub(p,v(14,65.6f,-.6f));float d=ell(q,v(10.8f,10.4f,7.4f));d=mx(d,-ell(sub(q,v(0,-5.6f,3)),v(9.4f,10,7.6f)));U(h,d*.75f,B==0?LEA:B==1?DLEA:LEA);U(h,mx(fabsf(ell(q,v(10.8f,10.4f,7.4f)))-.8f,fabsf(ell(sub(q,v(0,-5.6f,3)),v(9.4f,10,7.6f)))-1.1f)*.7f,B==2?GOLD:DWOOD);
  if(B)for(int i=0;i<5;i++){float a=PI*(.18f+.16f*i);ball(p,h,14-cosf(a)*9.4f,66+sinf(a)*8.4f,3.8f,.95f,B==2?GOLD:STEEL);}}
 if(B==2){V q=sub(p,v(14,61.4f,2));U(h,gemf(q,6.4f,6,8),GEM);}else stonef(p,h,v(14,61.4f,1.6f),B?6.8f:6.4f,B?DSTONE:STONE);
 {V q=sub(p,v(14,78,0));if(B)for(int i=-1;i<2;i++)U(h,cap(q,v(i*2.4f,-3,1),v(i*4.2f,4.4f-abs(i),1.4f),.9f,.4f),B==2?CLOTH:FUR);}}
// --- реторта: куля, шийка, краплина ---
static void retort(V p,H*h){float d=retf(p,20,25,13.4f);
 if(B==0){U(h,(d+.35f*ns(mul(p,.4f)))*.8f,BRICK);U(h,mx(d-.7f,fabsf(p.y-25)-2)*.8f,DLEA);U(h,mx(d-.9f,fabsf(p.x-41-(p.y-14)*.3f)-1.3f)*.7f,DLEA);}
 else{U(h,mx(d,18.6f+.7f*sinf(p.x*.6f)-p.y+(p.x>34?30:0))*.8f,ORB);U(h,mx(d+.3f,p.y-18.8f-.7f*sinf(p.x*.6f)-(p.x>34?30:0))*.8f,SILV);
  for(int i=0;i<(B==2?6:4);i++){V o=rY(sub(p,v(20,25,0)),i*TAU/(B==2?6:4)+.4f);float r=l2(o.x,o.y);U(h,mx(fabsf(r-13.7f)-.65f,mx(fabsf(o.z)-.9f,-o.x))*.8f,B==2?GOLD:DARK);}
  U(h,mx(d-.8f,fabsf(p.y-25)-1.3f)*.8f,B==2?GOLD:DARK);for(int i=0;i<2;i++)U(h,mx(d-.8f,fabsf(p.x-33-i*9+(p.y-8-i*7)*-.4f)-1)*.7f,B==2?GOLD:DARK);}
 // підставка на трьох ногах і жарівня
 int m=B==2?GOLD:DARK;U(h,tor(rX(sub(p,v(20,37,0)),PI/2-.25f),9,1.3f),m);for(int i=0;i<3;i++){float a=i*TAU/3+.5f;U(h,cap(p,v(20+sinf(a)*9,37,cosf(a)*7),v(20+sinf(a)*13,52,cosf(a)*9),1.4f,1),m);}
 {V q=sub(p,v(20,48.4f,0));U(h,mx(ell(q,v(6.4f,4.6f,5)),-ell(sub(q,v(0,-3.4f,0)),v(5.4f,4,4.4f))),COAL);for(int i=0;i<5;i++)ball(p,h,16.4f+i*1.8f,45.4f+sinf(i*2.f),1.6f*cosf(i*1.7f),1.4f,EMBER);}
 {V q=sub(p,v(51,46,0));U(h,smin(ell(q,v(4.2f,4.6f,4)),cyl(sub(p,v(51,40.4f,0)),2,2.2f),1.6f),B?SILV:BRICK);U(h,cyl(sub(p,v(51,38.6f,0)),2.7f,.5f)-.3f,DWOOD);}
 if(B==2){jewel(p,h,20,25,13.6f,3);U(h,cap(p,v(20,11.6f,0),v(20,8,0),2,1.2f),GOLD);}
}
// --- кулак у обмотках: зап'ястя в нулі, кулак угору ---
static void fist(V q,H*h,int B_,int cl_,int st){float k=cl((q.y-2)/20,0,1),r=mix(5.6f,7.8f,k);V c=v(q.x,q.y-12,q.z);float w=q.y+q.x*.28f,gr=.55f*(1-ss(0,.7f,fabsf(wrap(w,3.6f))));
 float d=mx(l2(c.x,c.z*1.15f)-r,fabsf(c.y)-10.4f);U(h,(d+gr)*.7f-.25f,cl_);
 float pa=rbox(sub(q,v(0,-6.6f,0)),v(7.6f,6.4f,5),3.2f);float g2=.5f*(1-ss(0,.7f,fabsf(wrap(q.y-q.x*.35f,3.8f))));U(h,(smin(pa,d,4)+g2)*.75f,cl_);
 for(int i=0;i<4;i++){float x=-5.4f+i*3.6f,y=-11.6f-(i==1||i==2?1:0);U(h,cap(q,v(x,y,.6f),v(x,y+.6f,5.2f),2.05f,1.95f),SKIN);U(h,cap(q,v(x,y+.6f,5.4f),v(x*.96f,y+5.6f,6),1.9f,1.75f),SKIN);}
 U(h,cap(q,v(7,-4.4f,2.4f),v(3.6f,-4.4f,7),2.1f,1.9f),SKIN);U(h,cap(q,v(3.6f,-4.4f,7),v(-2,-5,7.6f),1.9f,1.7f),SKIN);
 // смуга через кісточки
 U(h,(rbox(sub(q,v(0,-10,2.4f)),v(8.2f,1.9f,5.2f),1.2f)+.2f*sinf(q.x*2))*.8f,cl_);
 if(st==1)for(int i=0;i<4;i++)U(h,cap(q,v(-5.4f+i*3.6f,-10.4f,7),v(-5.4f+i*3.6f,-10.6f,8.6f),1.35f,.7f),STEEL);
 if(st==2){U(h,rbox(sub(q,v(0,-10.2f,6.4f)),v(8,2.5f,1.6f),.9f),GOLD);for(int i=0;i<4;i++)U(h,cap(q,v(-5.4f+i*3.6f,-10.4f,7.4f),v(-5.4f+i*3.6f,-11,10.4f),1.5f,.3f),STEEL);}
 if(st){U(h,mx(d-.7f,fabsf(q.y-5)-1.2f)*.7f,st==2?GOLD:DLEA);U(h,mx(d-.7f,fabsf(q.y-19)-1.4f)*.7f,st==2?GOLD:DLEA);}}
static void tail(V p,H*h,const char*s,float z,int id){float D=L2(s,p.x,p.y);U(h,ext(D-1.7f,p.z-z-.8f*sinf(p.y*.5f),.6f,.3f)*.8f,id);}
static void wraps(V p,H*h){int c=B==0?LINEN:B==1?LEA:CLOTH;tail(p,h,"M13 40Q4 44 5 50Q6 53 10 54",-1,c);tail(p,h,"M41 46Q51 46 52 51Q52 54 48 55",7,c);V q=rZ(sub(p,v(17,26.4f,-4)),.2f);q.x=-q.x;fist(q,h,B,c,B);q=rZ(sub(p,v(38,29.6f,5)),-.18f);fist(q,h,B,c,B);}
// --- вервиця: коло намистин, вузол і китиця ---
static void beadr(V p,H*h,int n,float R,float r,int a,int b,int gap){for(int i=0;i<n;i++){if(i==gap)continue;float t=PI/2+(i+.5f)*TAU/n;V c=v(28+cosf(t)*R,23+sinf(t)*R*.86f,1.4f*sinf(t*3));float k=i%5==2?1.32f:1;U(h,(len(sub(p,c))-r*k),i%5==2?b:a);}
 float a_=atan2f((p.y-23)/.86f,p.x-28),e=l2(p.x-28-cosf(a_)*R,p.y-23-sinf(a_)*R*.86f);U(h,(l2(e,p.z-1.4f*sinf(a_*3))-.6f)*.8f,DLEA);}
static void tass(V p,H*h,float x,float y,int id){for(int i=0;i<7;i++){float a=i*TAU/7;U(h,cap(p,v(x+cosf(a),y,sinf(a)),v(x+cosf(a)*2.8f+sinf(i*2.f)*.6f,y+9.6f+sinf(i*3.f),sinf(a)*2.4f),.85f,.5f)*.85f,id);}U(h,ell(sub(p,v(x,y-.6f,0)),v(2.4f,2,2.4f)),GOLD);}
static void beads(V p,H*h){int a=B==0?WOOD:B==1?BONE:DARK,b=B==0?DWOOD:B==1?RED:GEM;beadr(p,h,20,17.6f,2.55f,a,b,-1);
 if(B==0)U(h,(len(sub(p,v(28,40.4f,1)))-3.2f+.4f*sinf(p.y*3+p.x)),DLEA);else if(B==1)skullf(mul(sub(p,v(28,40.6f,1.6f)),1/4.6f),h,4.6f);else jewel(p,h,28,40.4f,1.6f,3.7f);tass(p,h,28,45,B==0?CLOTH:B==1?FUR:CLOTH);}
// --- четвертий акт ---
static void w4a(V p,H*h){ // «Петля Спраги»: чорний ланцюг замість ременів і череп-кошик
 for(int s=0;s<2;s++)for(int i=0;i<13;i++){float y=6+i*3.9f,x=s?20.5f+1.6f*sinf(y*.09f):7.5f-1.4f*sinf(y*.09f);V q=sub(p,v(x,y,0));if(i&1)q=rY(q,PI/2-.25f);q.y*=.72f;U(h,tor(q,1.7f,.62f)*.8f,i%4==1?GOLD:DARK);}
 U(h,tor(sub(p,v(8,4.6f,0)),3.5f,1.3f),GOLD);U(h,cap(p,v(20.4f,2,0),v(20.4f,7,0),1.6f,2.2f),GOLD);
 {V q=sub(p,v(14,65.6f,-.6f));float d=ell(q,v(12,12,8.4f)),c=ell(sub(q,v(0,-6.4f,3)),v(10.4f,11,8.6f));U(h,mx(d,-c)*.75f,DARK);U(h,mx(fabsf(d)-.9f,fabsf(c)-1.2f)*.7f,GOLD);for(int i=0;i<5;i++){float a=PI*(.1f+.2f*i);V o=v(14-cosf(a)*10.6f,65.6f+sinf(a)*10.4f,2);U(h,cap(p,o,v(14-cosf(a)*14,66+sinf(a)*15,3.4f),1.5f,.2f),STEEL);}}
 {V q=sub(p,v(14,60,2.4f));U(h,len(q)-7.4f+.5f*ns(mul(p,.4f)),COAL);float c=mn(L2("M9 55L13 59 11 64 16 67",p.x,p.y),L2("M13 59L19 57 20 62",p.x,p.y));U(h,mx(len(q)-7.7f,c-.75f),GLOW);}}
static void w4b_(V p,H*h){ // «Дві тиші»: чорні обмотки, жар у щілинах
 tail(p,h,"M13 40Q4 44 5 50Q6 53 10 54",-1,HORN);tail(p,h,"M41 46Q51 46 52 51Q52 54 48 55",7,HORN);for(int k=0;k<2;k++){V q=k?rZ(sub(p,v(38,29.6f,5)),-.18f):rZ(sub(p,v(17,26.4f,-4)),.2f);if(!k)q.x=-q.x;H a={1e9f,0};fist(q,&a,2,HORN,2);if(a.id==SKIN)a.id=COAL;U(h,a.d,a.id);float r=mix(5.6f,7.8f,cl((q.y-2)/20,0,1))/1.15f;for(int i=0;i<2;i++)U(h,cap(q,v(-3.4f,9+i*5,r-.2f),v(3.4f,8+i*5,r-.2f),.7f,.7f),GLOW);U(h,len(sub(q,v(0,-3.4f,6)))-2.4f,GLOW);}}
/* ---- 8: Алхімік, «Останній рецепт» ---- */
static void s_alc_of(V p,H*h){float d=retf(p,20,25,14);// закіптюжена реторта, на дні осад, що світиться
 U(h,mx(d,31-p.y+.8f*sinf(p.x*.7f)+(p.x>34?30:0))*.8f,GLOW);U(h,mx(d+.4f,p.y-31.4f-.8f*sinf(p.x*.7f)-(p.x>34?30:0))*.8f,BSTEEL);{float c=mn(L2("M12 16L17 20 15 25 21 27",p.x,p.y),L2("M17 20L24 18 27 22",p.x,p.y));U(h,mx(d-.12f,mx(c-.45f,-p.z)),SILV);}
 U(h,mx(d-.9f,fabsf(p.y-31.4f)-.9f)*.8f,COPPER);U(h,mx(d-1,fabsf(p.x-36+(p.y-10)*-.4f)-1.5f)*.7f,COPPER);U(h,mx(d-.9f,fabsf(p.x-46+(p.y-22)*-.2f)-1)*.7f,COPPER);
 for(int s=0;s<3;s++){float a=s*TAU/3+.5f;U(h,cap(p,v(20+sinf(a)*8,36,cosf(a)*8),v(20+sinf(a)*14,51,cosf(a)*9),1.7f,.9f),COPPER);ball(p,h,20+sinf(a)*14,51.4f,cosf(a)*9,1.8f,COPPER);}U(h,tor(rX(sub(p,v(20,38,0)),PI/2-.25f),9.4f,1.4f),COPPER);
 {V k=rZ(sub(p,v(10,44,9)),.2f);U(h,rbox(k,v(4.4f,3.4f,.5f),.3f),PAPER);for(int i=0;i<3;i++)U(h,rbox(sub(k,v(0,-1.7f+i*1.7f,.6f)),v(3-i*.6f,.3f,.3f),.1f),BLACK);U(h,cap(p,v(11,38,9),v(11,41.4f,9.2f),.4f,.4f),STR);}
 U(h,ell(sub(p,v(51.4f,42.4f,0)),v(1.5f,2.6f,1.5f)),GLOW);}
static void s_alc_gl(V p,H*h){for(int k=0;k<2;k++){V q=rZ(sub(p,k?v(38.4f,30,5):v(17,27,-3)),k?-.17f:.18f);if(!k)q.x=-q.x;float t=cl((q.y-1)/22,0,1),r=mix(5.8f,9.4f,t*t);V c=v(q.x,q.y-12,q.z);float d=mx(l2(c.x,c.z*1.25f)-r,fabsf(c.y)-11.4f)*.72f-.3f;U(h,d,PATCH);U(h,mx(d-.7f,fabsf(q.y-22.4f)-1.3f)*.7f,COPPER);U(h,mx(d-.6f,fabsf(q.y-3)-1.1f)*.7f,DLEA);U(h,mx(rbox(sub(q,v(0,3,6)),v(2.2f,2,1.6f),.5f),-rbox(sub(q,v(0,3,6)),v(1.2f,1.1f,3),.2f)),COPPER);
   U(h,smin(ell(sub(q,v(0,-5,0)),v(7,7.2f,4.2f)),ell(sub(q,v(0,-9,.6f)),v(6.8f,3.5f,3.8f)),2),PATCH);
   {float b=L2("M22 22Q28 19 33 24Q31 30 25 30Q20 27 22 22",q.x+28,q.y+30);(void)b;U(h,ell(sub(q,v(1,-4,3.2f)),v(3.6f,3,1.4f)),COAL);U(h,ell(sub(q,v(-3,13,6)),v(2.4f,3.4f,1.4f)),COAL);}
   static const float fx[4]={-5.2f,-1.8f,1.8f,5.1f},fl[4]={7.4f,10,10.6f,8.4f};for(int i=0;i<4;i++){V a=v(fx[i],-10,1),b=v(fx[i]*1.1f,-10-fl[i]*.52f,2.4f),e=v(fx[i]*1.16f,-10-fl[i],1.4f);U(h,cap(q,a,b,1.95f,1.85f),PATCH);U(h,cap(q,b,mixv(b,e,.6f),1.85f,1.75f),COAL);U(h,cap(q,mixv(b,e,.55f),e,1.5f,1.1f),i==1||i==2?EMBER:COAL);}
   U(h,cap(q,v(6,-3,.6f),v(10,-6.4f,2.4f),2.6f,2.1f),PATCH);U(h,cap(q,v(10,-6.4f,2.4f),v(10.8f,-11.4f,2.4f),2,1.4f),COAL);}}
static void s_alc_be(V p,H*h){V q=rX(sub(p,v(28,9.6f,0)),-.30f);float r=l2(q.x,q.z*2.1f);float d=mx(fabsf(r-23.6f)-1.2f,fabsf(q.y)-4);U(h,(d-.3f)*.55f,DLEA);U(h,(mx(fabsf(r-23.7f)-1.6f,fabsf(fabsf(q.y)-3.4f)-.55f))*.55f,COPPER);
 for(int i=0;i<9;i++){float X=(i-4)*5.2f,z=sqrtf(mx(0,24.6f*24.6f-X*X))/2.1f;V o=sub(q,v(X,0,z+1.6f));o=rZ(o,X*.006f);int c=i%3;U(h,smin(ell(sub(o,v(0,2.6f,0)),v(2.2f,4.4f,2.1f)),cyl(sub(o,v(0,-3.4f,0)),.95f,2),1.2f),i==5?BSTEEL:c==0?ORB:c==1?LEAF:SILV);U(h,cyl(sub(o,v(0,-5.6f,0)),1.2f,.9f)-.2f,WOOD);U(h,mx(fabsf(o.y+.8f)-.75f,l2(o.x,o.z)-2.3f)*.8f,DLEA);}}
static void s_alc_am(V p,H*h){cord(p,h,14,.6f,8.6f,11.4f,DLEA);V q=sub(p,v(14,18.6f,1));float k=cl((q.y+6)/13,0,1);U(h,mx(l2(q.x,q.z)-mix(5.6f,4.2f,k)+.3f*ns(mul(p,1.1f)),fabsf(q.y-.4f)-6.6f)*.8f-.3f,PATCH);U(h,mx(l2(q.x,q.z)-mix(5.8f,4.3f,k),fabsf(q.y-6.2f)-1.6f)*.8f-.1f,COAL);
 for(int i=0;i<4;i++){V o=rY(q,i*PI/2+PI/4);U(h,mx(fabsf(o.x)-.55f,mx(o.z-6.3f+k*1.4f,mx(-o.z,fabsf(o.y+1)-6)))*.7f,COPPER);}U(h,ell(sub(q,v(0,-6.6f,0)),v(5.8f,1.6f,5.8f)),COPPER);U(h,tor(rY(sub(p,v(14,10.6f,1)),.5f),1.7f,.6f),COPPER);{float g=L2("M12 16.4L16 16.4 14 20.4zM14 20.4V23",p.x,p.y);U(h,mx(g-.5f,fabsf(p.z-6.2f)-1.1f),GLOW);}}
/* ---- 9: Монах, «Мовчазна обітниця» ---- */
static void s_mnk_ar(V p,H*h){V m=flip(p,56);float w=28-m.x; // ряса з каптуром, рукави складені хрестом
 {float a=F2("M17 17Q9 21 6 36L4 51Q10 56 17 52L22 38z",m.x,m.y);U(h,(pil(a,p.z-1,8,7)-.4f*sinf(m.x*.9f+m.y*.25f)*ss(24,46,m.y))*.75f,CLOTH);U(h,mx(pil(a,p.z-1,8,7)-.5f,49-m.y)*.7f,CANV);}
 float D=F2("M14 17L24 11H32L42 17 42 30 40 46 46 78Q28 84 10 78L16 46 15 30z",p.x,p.y);U(h,(pil(D,p.z,14,8.6f)-.55f*sinf(p.x*.85f)*ss(48,70,p.y))*.75f,CLOTH);U(h,mx(pil(D,p.z,14,8.6f)-.5f,75.6f-p.y)*.7f,CANV);
 {float b=F2("M23 30H33L34 72 28 75 22 72z",p.x,p.y);U(h,ext(b,p.z-8.8f,.9f,.4f),CANV);float e=L2("M25.6 34.5H30.4M25.6 37H30.4",p.x,p.y);U(h,ext(e-.55f,p.z-9.6f,.6f,.3f),THREAD);}
 // каптур, порожній усередині, і зашита смуга на місці рота
 {V q=sub(p,v(28,13.6f,1));float d=ell(q,v(13.4f,12.8f,10));d=mx(d,-ell(sub(q,v(0,2.4f,6.4f)),v(8,9,8.4f)));U(h,d*.75f,CLOTH);U(h,ell(sub(q,v(0,2,-.6f)),v(9,9.6f,7.4f)),BLACK);U(h,mx(fabsf(ell(q,v(13.4f,12.8f,10)))-.9f,fabsf(ell(sub(q,v(0,2.4f,6.4f)),v(8,9,8.4f)))-1.2f)*.7f,CANV);U(h,mx(ell(sub(q,v(0,6.6f,.6f)),v(8,2.6f,7)),-99.f),LINEN);for(int i=0;i<5;i++){float X=(i-2)*2.6f;U(h,cap(q,v(X-.5f,4.8f,8.3f-abs(i-2)*.7f),v(X+.5f,8.6f,8.1f-abs(i-2)*.7f),.5f,.5f),THREAD);}}
 {float g=L2("M13.6 46Q28 51 42.4 46",p.x,p.y);U(h,(l2(g,p.z-8.6f+w*w*.03f)-1.7f-.3f*sinf(p.x*2.4f))*.8f,ROPE);U(h,cap(p,v(35,48.6f,9),v(36.6f,64,8.6f),1.2f,1.1f),ROPE);ball(p,h,36.6f,64.6f,8.6f,2,ROPE);}}
static void s_mnk_be(V p,H*h){V q=rX(sub(p,v(28,9.4f,0)),-.28f);float a=atan2f(q.x,q.z),r=l2(q.x,q.z*2.1f);for(int i=0;i<2;i++){float y=i?2:-2;U(h,(l2(r-23.4f,q.y-y)-1.9f-.35f*sinf(a*46+i*2+q.y))*.5f,ROPE);}
 V o=sub(q,v(0,0,12.6f));U(h,(l2(L2("M22 25Q28 21 34 25Q37 29 31 31Q25 32 22 28",o.x+28,o.y+28),o.z)-1.9f)*.8f,ROPE);U(h,(ell(o,v(3.4f,3.2f,3))+.3f*sinf(o.y*3))*.8f,ROPE);U(h,cap(o,v(-2,2,0),v(-5,12,1),1.4f,1.2f),ROPE);U(h,cap(o,v(2,2,0),v(4.6f,10.6f,1),1.4f,1.2f),ROPE);for(int i=0;i<3;i++)U(h,tor(rX(sub(o,v(-2.8f-i*.8f,4.6f+i*2.6f,.4f)),PI/2),1.5f,.7f),THREAD);}
static void s_mnk_of(V p,H*h){beadr(p,h,18,18,2.8f,DBONE,BRONZE,4);{V o=sub(p,v(28,40.6f,1.4f));U(h,ext(fabsf(l2(o.x,o.y)-3.6f)-1,o.z,1.2f,.5f),BRONZE);U(h,len(o)-1.4f,GLOW);}tass(p,h,28,46,THREAD);}
static void s_mnk_bo(V p,H*h){for(int k=0;k<2;k++){V q=rY(sub(p,k?v(33.6f,51,7):v(14.4f,38,-8)),-.30f);float y=q.y,cx=-2.4f;float t=cl((-y-5)/22,0,1),r=mix(4.4f,6,t);float sh=mx(l2(q.x-cx,q.z*1.12f)-r,mx(y+3,-y-25));float d=mx(smin(sh,footf(q,1,.86f),4),y+.1f);float g=.5f*(1-ss(0,.7f,fabsf(wrap(y+q.x*.42f,3.4f))));H a={1e9f,0};U(&a,(d+g)*.72f,LINEN);
   for(int i=0;i<5;i++)U(&a,ell(sub(q,v(13.6f-fabsf(i-1)*.8f,-1.9f,(i-2)*1.9f)),v(2.4f,1.7f,1.15f)),SKIN);U(&a,mx(l2(q.x-cx,q.z*1.12f)-r+1,fabsf(y+25)-.7f),BLACK);U(&a,mx(sh-.7f,fabsf(y+22)-1)*.7f,ROPE);U(&a,(l2(L2("M20 14Q15 17 17 25",q.x+22,y+36),q.z-5.4f)-.8f)*.8f,THREAD);U(h,a.d*1.1f,a.id);}}
