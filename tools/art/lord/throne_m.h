// Матеріали трону й додаткове світло: GLD золоте від сувою, RED червоне знизу, з розломів
static float shw(V p,V d);
static MT tmtl(V p,V n,K k){MT m={{.1f,.05f,.05f},.2f,18,{0,0,0},0};V q=k.q;float g=fbm(mul(p,3.4f),3),h=ns(mul(p,13));
 if(k.id==TST||k.id==TDAIS){V a=v(.034f,.021f,.022f),b=v(.138f,.080f,.072f);m.a=mixv(a,b,cl(.45f+g*1.1f+h*.16f,0,1));// мармур із жилами
  float ve=ss(.05f,.0f,fabsf(ns(add(mul(p,1.5f),mul(v(g,g,g),.8f)))));m.a=mixv(m.a,v(.27f,.18f,.15f),ve*.5f);if(k.id==TDAIS){m.a=mul(m.a,.92f);float bl=ss(.36f,.46f,ns(v(p.x*1.3f+7,2,p.z*1.3f))+h*.05f);if(n.y>.6f){m.a=mixv(m.a,v(.075f,.008f,.008f),bl*.9f);m.sp+=bl*.8f;}}m.sp=.42f;m.gl=30;}
 if(k.id==TIR){float w=ss(-.1f,.45f,fbm(mul(p,5),3));m.a=mixv(v(.200f,.165f,.120f),v(.115f,.060f,.036f),w);m.a=mul(m.a,.7f+.5f*cl(.5f+h,0,1));m.sp=.95f*(1-w*.6f);m.gl=30;}
 if(k.id==TBN||k.id==TSK){m.a=mixv(v(.140f,.105f,.080f),v(.390f,.345f,.270f),cl(.45f+g*1.0f+h*.25f,0,1));m.a=mixv(m.a,v(.09f,.04f,.03f),ss(.25f,.6f,ns(mul(p,4.3f))));m.sp=.22f;m.gl=20;}
 if(k.id==TSEAT){if(p.y>3.f){m.a=v(.42f,.02f,.02f);m.sp=1.4f;m.gl=60;m.e=mul(v(1.f,.10f,.05f),.30f+.5f*ss(.25f,.0f,len(q)));}else{m.a=mixv(v(.150f,.012f,.014f),v(.055f,.008f,.010f),cl(.5f+g+h*.3f,0,1));m.sp=.08f;}}
 return m;}
static V tlight(V p,V n,float ao,V L){
 if(GLD>0){V z=sub(v(.2f,2.6f,-5.2f),p);float d=len(z);z=mul(z,1/d);float a=mx(dot(n,z),0);if(a>0)a*=.35f+.65f*shw(add(p,mul(n,.02f)),z);L=add(L,mul(v(2.6f,1.62f,.62f),GLD*a*46/(d*d+8)*(.4f+.6f*ao)));}
 if(RED>0){V z=norm(v(-.2f,-.85f,-.62f));float a=mx(dot(n,z)*.7f+.3f,0);L=add(L,mul(v(1.9f,.34f,.14f),RED*a*(.3f+.7f*ao)*1.5f*ss(4.8f,.2f,p.y)));}
 return L;}
