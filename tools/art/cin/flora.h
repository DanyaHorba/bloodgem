// Гарячковий ліс третього акту: квіти, лози, дерева, у яких замість соку тече жар
#define FL_BARK 30
#define FL_PET 31
#define FL_CORE 32
#define FL_VINE 33
#define FL_LEAF 34
// квітка: пелюстки чашею, вісь +y; op 0 бутон, 1 розкрита; повертає id
static float flow(V p,float R,float op,int np,float sd,int*o){float b=len(p)-R*1.25f;*o=FL_PET;if(b>R*.4f)return b;float a=atan2f(p.x,p.z)+sd,rr=sqrtf(p.x*p.x+p.z*p.z);float d=1e9;for(int L=0;L<2;L++){float s=TAU/np;float aa=a+L*s*.5f;float i=floorf(aa/s+.5f);aa-=i*s;float X=rr*sinf(aa),Z=rr*cosf(aa);float t=cl(Z/R,0,1);float lift=mix(1.25f,.30f+.28f*L,op);float yy=R*(lift*powf(t,1.4f)-(op>.5f?.42f*t*t*t:0))+.02f*R*sinf(i*3+sd);float w=R*(.42f*powf(mx(0,sinf(powf(t,.75f)*PI*.96f)),.8f)+.03f)*(.8f+.3f*h1((int)i+(int)(sd*9)+L*7));float th=.026f*R+.02f*R*ns(v(X*9/R,Z*9/R,i));float q=mx(mx(fabsf(p.y-yy-.55f*X*X/R)-th,fabsf(X)-w),Z-R);d=mn(d,q*.55f);}
 float c=len(v(p.x,(p.y-.06f*R)*1.3f,p.z))-.17f*R;c-=ns(mul(p,22/R))*.02f*R;if(c*.8f<d){*o=FL_CORE;return c*.8f;}return d;}
// дерево з розпеченими тріщинами
static float ftree(V p,float r,float ln,int sd){V q=p;q.x-=ln*q.y+.30f*sinf(q.y*.5f+sd);q.z-=.22f*sinf(q.y*.42f+sd*2);float rr=sqrtf(q.x*q.x+q.z*q.z),a=atan2f(q.x,q.z),fl=expf(-mx(q.y,0)*1.1f),R=r*(1-mn(q.y,14)*.030f)+fl*r*(.6f+.9f*powf(fabsf(sinf(a*2.5f+sd)),1.4f));float tw=a*3+q.y*1.6f;float d=rr-R-.09f*r*sinf(tw)-.13f*rid(v(cosf(a)*2.4f,q.y*.7f,sinf(a)*2.4f+sd),3)+.05f;
 for(int k=0;k<4;k++){float y=3.1f+k*1.3f+h2(sd,k),an=h2(sd+5,k)*TAU;V s=v(0,y,0),e=v(cosf(an)*1.5f,y+1.0f,sinf(an)*1.5f),f=add(e,v(cosf(an+.6f)*1.3f,.5f+h2(sd,k+8),sinf(an+.6f)*1.3f)),g=add(e,v(cosf(an-.9f)*1.2f,.3f,sinf(an-.9f)*1.2f));float b=len(sub(q,e))-2.3f;if(b>d)continue;float c=smin(cap(q,s,e,r*.34f,r*.20f),smin(cap(q,e,f,r*.20f,.03f),cap(q,e,g,r*.15f,.025f),.06f),.06f);d=smin(d,c,.14f);}return d*.6f;}
static int flmat(V p,V n,int id,M*m){float k=fbm(mul(p,3.f),4);if(id==FL_BARK){float g=rid(v(p.x*2.2f,p.y*.6f,p.z*2.2f),4);m->a=mixv(v(.026f,.016f,.013f),v(.115f,.062f,.040f),ss(.35f,.8f,g));float cr=ss(.80f,.93f,rid(v(p.x*1.5f+3,p.y*.55f,p.z*1.5f),4));m->e=mul(v(2.6f,.80f,.12f),cr*(.75f+.5f*ns(v(p.x*2,p.y*1.4f,p.z*2))));m->ep=1;}
 else if(id==FL_PET){int c=(int)(h2((int)floorf(p.x*.9f+.5f),(int)floorf(p.y*.9f+p.z*.6f+.5f))*3);V col=c==0?v(.42f,.055f,.030f):c==1?v(.44f,.17f,.035f):v(.42f,.33f,.24f);m->a=mul(col,.75f+k*.7f);m->tr=.8f;m->sp=.15f;m->gl=16;}else if(id==FL_CORE){m->a=v(.4f,.25f,.05f);m->e=v(2.4f,1.0f,.16f);m->ep=1;}else if(id==FL_VINE){m->a=mixv(v(.035f,.022f,.016f),v(.13f,.060f,.030f),ss(-.2f,.4f,k));m->sp=.35f;m->gl=20;}else if(id==FL_LEAF){m->a=mul(v(.23f,.065f,.020f),.7f+k*.9f);m->tr=.8f;}else return 0;return 1;}
