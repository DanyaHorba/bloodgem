// Постаті для сцен актів. Усі стоять на y=0, дивляться в -z, людина 1.8 заввишки.
#define F_IRON 20
#define F_GOLD 21
#define F_CLOTH 22
#define F_SKIN 23
#define F_CRYS 24
#define F_BONE 25
#define F_RAG 26
#define F_BARK 27
#define F_LEAF 28
I_ V av(V p){return v(fabsf(p.x),p.y,p.z);}
I_ float limb(V p,V a,V b,V c,float r0,float r1,float r2,float k){return smin(cap(p,a,b,r0,r1),cap(p,b,c,r1,r2),k);}
// мрець, що шкутильгає
static float dead(V p,float sd){float s=sinf(A*TAU+sd*2.3f);p.y-=.02f*fabsf(s);V t=p;t.z+=.12f*p.y*p.y*.35f;t.x+=.07f*p.y*s;float d=ell(sub(t,v(0,1.18f,0)),v(.21f,.32f,.15f));d=smin(d,ell(sub(t,v(0,.92f,0)),v(.17f,.16f,.13f)),.08f);d=smin(d,ell(rz(sub(t,v(.07f*s,1.60f,-.10f)),.5f*s),v(.10f,.135f,.115f)),.05f);
 d=smin(d,limb(p,v(-.10f,.88f,0),v(-.13f,.46f,-.14f*s-.04f),v(-.12f,.03f,.12f*s),.095f,.07f,.05f,.04f),.05f);d=smin(d,limb(p,v(.10f,.88f,0),v(.13f,.46f,.10f*s-.06f),v(.14f,.03f,-.14f*s),.095f,.07f,.05f,.04f),.05f);
 d=smin(d,limb(t,v(-.22f,1.40f,0),v(-.31f,1.06f,-.08f),v(-.26f,.78f,-.30f),.065f,.05f,.035f,.03f),.04f);d=smin(d,limb(t,v(.22f,1.40f,0),v(.32f,1.08f,-.02f-.1f*s),v(.30f,.72f,-.16f-.1f*s),.065f,.05f,.035f,.03f),.04f);
 {float a=atan2f(p.x,p.z),k=cl((1.05f-p.y)/.55f,0,1);float r=sqrtf(p.x*p.x*.8f+p.z*p.z*1.4f)-.17f-k*.07f-sinf(a*7+sd)*.02f;float q=mx(r,mx(p.y-1.1f,.50f+ns(v(p.x*9,sd,p.z*9))*.17f-p.y));d=smin(d,q*.6f,.04f);}
 return(d-ns(mul(p,11))*.014f)*.85f;}
// кістяк
static float skel(V p,float sd){float b=len(sub(p,v(0,.95f,0)))-1.15f;if(b>.4f)return b;V q=av(p);float d=ell(sub(p,v(0,1.64f,-.01f)),v(.085f,.105f,.105f));d=smin(d,box(sub(p,v(0,1.545f,-.045f)),v(.042f,.035f,.045f))-.012f,.02f);d=smax(d,-(len(sub(q,v(.036f,1.635f,-.10f)))-.028f),.01f);
 d=mn(d,cap(p,v(0,1.52f,.02f),v(0,.92f,.02f),.026f,.030f)-.006f*sinf(p.y*70));
 {V c=sub(p,v(0,1.24f,-.0f));float y=c.y/.062f;int i=(int)floorf(y);if(i>=-3&&i<3){float w=.155f-.012f*fabsf(i+.5f)*fabsf(i+.5f)*.6f;V r=v(c.x/1.15f,(y-i-.5f)*.062f+c.z*.25f,c.z);d=mn(d,tor(r,w*.92f,.011f));}else d=mn(d,mx(fabsf(c.y)-.19f,.05f));}
 d=mn(d,cap(q,v(.02f,1.42f,-.02f),v(.17f,1.43f,.02f),.016f,.018f));d=mn(d,smin(ell(sub(q,v(.06f,.90f,.02f)),v(.075f,.075f,.045f)),ell(sub(p,v(0,.88f,.03f)),v(.05f,.05f,.04f)),.03f));
 float s=h1((int)sd+3)>.5f?1:-1;d=mn(d,limb(q,v(.17f,1.42f,.02f),v(.22f,1.13f,.05f),v(.20f,.86f,-.10f),.022f,.017f,.013f,.01f));d=mn(d,cap(q,v(.20f,.85f,-.10f),v(.19f,.74f,-.15f),.022f,.008f));d=mn(d,limb(q,v(.085f,.87f,.02f),v(.095f,.47f,-.05f),v(.09f,.05f,.02f),.027f,.022f,.017f,.01f));d=mn(d,cap(q,v(.09f,.03f,.03f),v(.10f,.02f,-.12f),.02f,.014f));return d*.8f;}
// лицар: латник із великим мечем перед собою
static void knig(V p,float sd,H*h){float b=len(sub(p,v(0,1.05f,0)))-1.5f;if(b>.5f){U(h,b,F_IRON);return;}V q=av(p);float d=ell(sub(p,v(0,1.24f,0)),v(.27f,.29f,.20f));d=smin(d,cyl(sub(p,v(0,.98f,0)),.18f,.12f),.06f);{float a=atan2f(p.x,p.z),k=cl((1.0f-p.y)/.5f,0,1);float r=sqrtf(p.x*p.x+p.z*p.z*1.4f)-.20f-k*.10f;float lam=(p.y*9-floorf(p.y*9))*.018f;d=smin(d,mx(r-lam,mx(p.y-1.0f,.52f-p.y))*.7f,.03f);}
 d=smin(d,ell(sub(q,v(.31f,1.45f,0)),v(.165f,.13f,.17f)),.02f);d=mn(d,ell(sub(q,v(.34f,1.36f,0)),v(.15f,.10f,.155f)));
 float hl=ell(sub(p,v(0,1.70f,0)),v(.120f,.165f,.140f));hl=smin(hl,cap(p,v(0,1.80f,.06f),v(0,1.66f,-.15f),.035f,.02f),.04f);hl=smax(hl,-box(sub(p,v(0,1.715f,-.15f)),v(.09f,.012f,.06f)),.006f);d=mn(d,hl);
 d=mn(d,limb(q,v(.11f,.75f,0),v(.13f,.48f,-.04f),v(.13f,.08f,.02f),.105f,.085f,.075f,.03f));d=mn(d,ell(sub(q,v(.14f,.05f,-.05f)),v(.075f,.07f,.15f)));d=mn(d,limb(q,v(.33f,1.38f,0),v(.38f,1.13f,-.08f),v(.05f,1.10f,-.33f),.08f,.07f,.06f,.03f));U(h,d*.8f,F_IRON);
 U(h,mn(box(sub(p,v(0,.55f,-.36f)),v(.040f,.55f,.010f)),mn(box(sub(p,v(0,1.12f,-.36f)),v(.17f,.022f,.022f)),cyl(sub(p,v(0,1.26f,-.36f)),.018f,.14f)))*.85f,F_IRON);
 {float k=cl((1.45f-p.y)/1.3f,0,1);float z=p.z-.19f-k*.14f-sinf(p.x*15+sd)*.03f*k;float c=mx(mx(fabsf(z)-.02f,fabsf(p.x)-.27f-k*.16f),mx(p.y-1.46f,.12f+ns(v(p.x*8,sd,0))*.08f-p.y));U(h,c*.6f,F_CLOTH);}}
// король: важкі лати, хутро, борода, зубчаста корона; sit 1 на троні, 0 на колінах
static void king(V p,int sit,H*h){float b=len(sub(p,v(0,1.1f,-.1f)))-1.75f;if(b>.5f){U(h,b,F_IRON);return;}V q=av(p);float hy=sit?1.86f:1.42f,cy=sit?1.32f:.98f;V t=p;t.z+=sit?.0f:.0f;
 V hp=sub(p,v(0,hy,-.10f));if(!sit)hp=rx(hp,-.55f);
 float d=ell(sub(p,v(0,cy,0)),v(.36f,.40f,.27f));d=smin(d,ell(sub(p,v(0,cy-.38f,0)),v(.28f,.20f,.24f)),.08f);d-=.010f*sinf(p.y*46)*ss(cy-.1f,cy-.3f,p.y);
 for(int i=0;i<3;i++)d=mn(d,smax(ell(sub(q,v(.43f+i*.045f,cy+.33f-i*.10f,.02f)),v(.23f-i*.02f,.15f,.23f-i*.015f)),-ell(sub(q,v(.43f+i*.045f,cy+.25f-i*.10f,.02f)),v(.21f-i*.02f,.12f,.21f)),.02f));
 V kn=sit?v(.24f,.92f,-.62f):v(.22f,.34f,-.36f),ft=sit?v(.26f,.10f,-.66f):v(.24f,.10f,.42f),hi=v(.17f,cy-.42f,-.05f);d=mn(d,limb(q,hi,kn,ft,.17f,.135f,.10f,.04f));d=mn(d,ell(sub(q,add(kn,v(0,.02f,-.04f))),v(.13f,.14f,.12f)));d=mn(d,ell(sub(q,add(ft,v(0,-.03f,sit?-.10f:.05f))),v(.10f,.08f,.20f)));
 if(!sit)cy-=0;V sh=v(.44f,cy+.24f,.02f),el=sit?v(.60f,cy-.12f,-.10f):v(.52f,cy-.22f,-.10f),wr=sit?v(.56f,cy-.18f,-.52f):v(.40f,.40f,-.42f);d=mn(d,limb(q,sh,el,wr,.13f,.11f,.085f,.04f));d=mn(d,ell(sub(q,wr),v(.085f,.075f,.11f)));U(h,d*.75f,F_IRON);
 // хутряний комір і плащ
 {float a=atan2f(p.x,p.z);float f=tor(v(p.x*.78f,p.y-cy-.38f-.05f*cosf(a),p.z-.03f),.27f,.105f)-rid(mul(p,11),3)*.07f+.02f;U(h,f*.6f,F_RAG);}
 {float k=cl((cy+.4f-p.y)/(cy+.3f),0,1);float z=p.z-.27f-k*(sit?.10f:.42f)-(sinf(p.x*11+A*TAU)*.05f+ns(v(p.x*6,p.y*2,1))*.03f)*k;float c=mx(mx(fabsf(z)-.035f,fabsf(p.x)-.40f-k*.45f),mx(p.y-cy-.42f,.04f-p.y));U(h,c*.55f,F_CLOTH);}
 // голова, борода
 float f=ell(hp,v(.125f,.17f,.15f));f=smin(f,cap(hp,v(0,.0f,-.13f),v(0,-.055f,-.165f),.022f,.03f),.03f);f=smax(f,-(len(sub(av(hp),v(.05f,.022f,-.145f)))-.034f),.025f);U(h,f*.85f,F_SKIN);
 {V z=hp;float k=cl((-.04f-z.y)/.42f,0,1);float r=sqrtf(z.x*z.x+(z.z+.10f+k*.03f)*(z.z+.10f+k*.03f))-(.115f*(1-k*k)+.01f)-sinf(atan2f(z.x,z.z)*13+z.y*9)*.012f;float bd=mx(r,mx(z.y+.035f,-.50f-z.y));U(h,bd*.6f,F_BONE);}
 // корона: обруч і зубці, один зламаний
 {V c=sub(hp,v(0,.115f,.0f));float a=atan2f(c.x,c.z)/TAU*9;int i=(int)floorf(a);float r=sqrtf(c.x*c.x*1.15f+c.z*c.z),u=a-i-.5f;float H0=i==2?.07f:.20f+.05f*((i&1)?1:0);float g=mx(fabsf(r-.150f-.10f*mx(c.y,0))-.011f,mx(-.035f-c.y,c.y-.03f-H0*mx(0,1-fabsf(u)*2.3f)));U(h,g*.55f,F_GOLD);}}
// кристали гниття на плечах короля
static void kcrys(V p,float cy,H*h){V q=av(p);for(int i=0;i<4;i++){V a=v(.40f+i*.06f,cy+.38f-i*.04f,.02f+(i&1)*.09f),t=norm(v(.45f+i*.22f+(p.x>0?.1f:0),1.f-i*.12f,(h1(i+(p.x>0?9:0))-.4f)*.6f));float L=.24f+h1(i+(p.x>0?4:0))*.22f;V z=sub(q,a);float s=cl(dot(z,t),0,L);V o=sub(z,mul(t,s));float w=.055f*(1-s/L*.95f);U(h,(mx(fabsf(o.x)+fabsf(o.z)*.6f,fabsf(o.z)+fabsf(o.y)*.5f)-w)*.6f,F_CRYS);}}
static int figmat(V p,V n,int id,M*m){float k=fbm(mul(p,5),4);if(id==F_IRON){m->a=mixv(v(.085f,.085f,.09f),v(.10f,.05f,.028f),ss(.08f,.42f,k));m->sp=1.0f;m->gl=26;}else if(id==F_GOLD){m->a=v(.30f,.17f,.045f);m->sp=1.6f;m->gl=34;}else if(id==F_CLOTH){m->a=mul(v(.135f,.014f,.014f),.7f+k*.7f);m->sp=.04f;m->gl=8;m->tr=.12f;}else if(id==F_SKIN){m->a=v(.20f,.155f,.125f);m->sp=.2f;m->gl=14;}else if(id==F_BONE){m->a=mul(v(.33f,.30f,.24f),.8f+k*.5f);m->sp=.15f;m->gl=14;}else if(id==F_RAG){m->a=mul(v(.11f,.088f,.066f),.7f+k*.7f);}else if(id==F_BARK){float g=rid(v(p.x*3,p.y*.9f,p.z*3),4);m->a=mixv(v(.030f,.025f,.022f),v(.120f,.095f,.070f),ss(.35f,.85f,g));if(n.y>.1f)m->a=mixv(m->a,v(.045f,.068f,.026f),ss(.0f,.35f,k)*.8f);}else return 0;return 1;}
