// Небо шепоче: погляд угору крізь ребра, над ними око. T наскільки розплющене
#include "cin.h"
#define map map0
#define setup setup0
#define sky sky0
#define T 0.f
#include "a4c.c"
#undef map
#undef setup
#undef sky
#undef T
static H map(V p){return map0(p);}
static V sky(V d){return rsky(d,.33f,.10f*(1-T));}
static void setup(void){SOP=T;C.ro=v(2.3f,.9f,6.1f);C.ta=v(-.9f,6.0f,10.6f);C.fov=1.0f;C.tmax=90;C.fogmax=40;C.giD=8;C.steps=180;C.np=2;C.nl=3;SDR=norm(v(-1.62f,1.80f,1.72f));float k=.3f+.7f*T;C.l[0]=(L){1,SDR,.10f,mul(v(3.0f,.75f,.26f),k),0,.10f};C.l[1]=(L){1,norm(v(-.4f,-.2f,-.6f)),.5f,v(.13f,.075f,.09f),0,0};C.l[2]=(L){0,v(FI.x,ter(FI.x,FI.z)+.8f,FI.z),.28f,mul(v(1,.44f,.13f),3.5f),1,.6f};FOGA=mul(v(.018f,.006f,.005f),.5f+.5f*T);}
