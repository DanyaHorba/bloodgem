// перевірка голови
#include "cin.h"
#include "godhead.h"
static H map(V p){H h={1e9,0};V q=sub(p,v(-1.9f,0,0));ghead(q,1,&h,1);H g={1e9,0};q=ry(sub(p,v(2.4f,0,0)),-.8f);ghead(q,.3f,&g,1);if(g.d<h.d)h=g;return h;}
static M mat(V p,V n,int id){V q=p.x<.3f?sub(p,v(-1.9f,0,0)):ry(sub(p,v(2.4f,0,0)),-.8f);return gmat(q,n,id,v(2,1.6f,.3f),0);}
static V sky(V d){return v(.05f,.06f,.08f);}static float fog(V p){return 0;}
static void setup(void){ginit(4);C.ro=v(0,.8f,-9);C.ta=v(0,.95f,0);C.fov=.62f;C.tmax=30;C.nl=2;C.l[0]=(L){1,norm(v(-.7f,.8f,-.6f)),.05f,v(2.6f,2.2f,1.7f),0,0};C.l[1]=(L){1,norm(v(.9f,.3f,.5f)),.05f,v(.7f,.9f,1.4f),0,0};}
