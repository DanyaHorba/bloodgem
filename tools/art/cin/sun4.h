// Червона пустеля: чорне сонце-око, небо, піски
#pragma once
static V SDR;static float SOP=0;// куди дивиться чорне сонце, наскільки розплющене
// колір неба; ob окреме світло ока
static V rsky(V d,float R,float pale){float h=mx(d.y,0);V c=mixv(v(.30f,.060f,.030f),v(.030f,.008f,.011f),ss(-.02f,.42f,h));if(pale>0)c=mixv(c,mixv(v(.72f,.52f,.40f),v(.24f,.25f,.30f),ss(0,.45f,h)),pale);
 float cl_=fbm(v(d.x*2.2f+.3f*d.y,d.y*11,3.3f),5);c=mul(c,.72f+1.5f*mx(0,.18f+cl_));
 V u=norm(cross(v(0,1,0),SDR)),w=cross(SDR,u);float z=dot(d,SDR);if(z>0&&R>0){float X=dot(d,u)/z,Y=dot(d,w)/z,r=sqrtf(X*X+Y*Y),a=atan2f(Y,X);
  float co=expf(-mx(r-R,0)*9/R*.28f);float ray=.55f+.75f*ns(v(cosf(a)*5,sinf(a)*5,A*2))+.35f*ns(v(cosf(a)*14,sinf(a)*14,3+A*2));
  if(r>R){c=add(c,mul(v(1.55f,.36f,.10f),co*co*mx(ray,.1f)));c=add(c,mul(v(2.6f,1.2f,.5f),expf(-(r-R)*70)));}
  else{float k=fbm(v(X*9/R*.3f,Y*9/R*.3f,2),4);c=mul(v(.030f,.012f,.012f),.5f+k+.6f*r/R);float cr=ss(.80f,.95f,rid(v(X/R*1.6f,Y/R*1.6f,5),4));c=add(c,mul(v(1.2f,.20f,.05f),cr*.35f*r/R));
   // щілина між повіками
   float ex=X/R/.86f;float lid=SOP*.46f*(1-ex*ex)*(1+.10f*ns(v(X/R*5,1,1)));float e=fabsf(Y/R)-lid;if(SOP>.01f&&fabsf(ex)<1){if(e<0){float ir=sqrtf(X*X+Y*Y)/R;float an=atan2f(Y,X);float fi=.55f+.9f*fabsf(ns(v(cosf(an)*9,sinf(an)*9,ir*3)));float vn=ss(.80f,.96f,rid(v(X/R*3.2f,Y/R*3.2f,7),4));V q=mixv(v(.42f,.19f,.12f),v(.40f,.025f,.02f),mx(vn,ss(.25f,.80f,fabsf(ex))));q=mul(q,.55f);if(ir<.335f){q=mixv(v(2.1f,.22f,.06f),v(.20f,.016f,.012f),ss(.20f,.33f,ir));q=mul(q,.35f+fi*.9f);}q=mul(q,ss(.150f,.172f,ir));if(len(v(X/R+.10f,Y/R-.13f,0))<.035f)q=v(2.4f,1.9f,1.6f);q=mul(q,ss(0,.10f,-e)*.85f+.15f);c=q;}else c=add(c,mul(v(1.5f,.30f,.06f),expf(-e*22)*SOP*.5f));}
  }}
 return c;}
static float dune(float x,float z,float a){float s=x*.10f+.45f*sinf(z*.055f+a)+fbm(v(x*.03f,a,z*.03f),2)*1.2f;float f=s-floorf(s);float r=f<.7f?f/.7f:(1-f)/.3f;r=r*r*(3-2*r);return r*1.5f*(.55f+fbm(v(x*.02f,a+3,z*.02f),2))+fbm(v(x*.3f,a,z*.3f),3)*.16f;}
static V sand(V p,V n){float k=fbm(mul(p,1.1f),3);float rp=sinf(p.x*17+4*fbm(v(p.x*.6f,1,p.z*.6f),3)+p.z*5);return mul(mixv(v(.17f,.060f,.036f),v(.27f,.105f,.058f),ss(-.3f,.3f,k)),.88f+.14f*rp);}
