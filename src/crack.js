// Злам землі: справжні плити замість рівних ліній. Земля поділена на нерівні плити (сітка нескінченна, рахується на льоту). Тріщини біжать між ними й
// лягають у готові шматки землі, а коли плита падає, вона вирізається з тієї самої землі, має товщу каменю й летить у провалля. Камінь і пил: boss/rub.js.
const PG=2.3,PLH=20;let RUB=null,PLA=null;
function rubSet(m,u){const i=new Image();i.onload=()=>{RUB={m,i,t:{}}};i.src=u}
function rubLoad(){if(RUB||rubLoad.on)return;rubLoad.on=1;const s=document.createElement('script');s.src='boss/rub.js';s.onerror=()=>{s.remove();rubLoad.on=0};document.head.append(s)}
// камінь у кольорі місця: сірий малюнок множиться на колір один раз
function rubT(c){if(!RUB)return null;if(RUB.t[c])return RUB.t[c];const o=cnv(RUB.i.width,RUB.i.height),x=o.getContext('2d');x.drawImage(RUB.i,0,0);x.globalCompositeOperation='multiply';x.fillStyle=c;x.fillRect(0,0,o.width,o.height);x.globalCompositeOperation='destination-in';x.drawImage(RUB.i,0,0);return RUB.t[c]=o}
const rubD=(k,c,x,y,s)=>{const I=rubT(c),m=RUB&&RUB.m[k];if(!I||!m)return;s=s||1;g.drawImage(I,m[0],m[1],m[2],m[3],Math.round(x+m[4]*s),Math.round(y+m[5]*s),Math.round(m[2]*s),Math.round(m[3]*s))};
// кольори: камінь, жар у тріщині, пил
const PLC={red:['#f0b8a8','#ff7a3c','#a88078','#a81c10','#b88c80'],home:['#e8dccc','#ffa050','#a09488','#a83c10','#b0a498'],blue:['#d0d8f4','#a8c0ff','#8c94ac','#3448b0','#a0a8c0']},plCol=()=>{const f=typeof FZ=='function'?FZ():0;return PLC[f==3?'blue':f?'home':'red']};
const plN=()=>PLA&&PLA.m===M?PLA:(PLA={m:M,p:new Map(),e:new Map(),op:[],q:[],dn:[],fr:[],rk:[],du:[],gl:[],pt:0,v:new Set(),C:plCol()}),plOn=()=>!!(PLA&&PLA.m===M&&(PLA.op.length||PLA.dn.length));
const plS=(i,j)=>[(i+.5+(hash(i*3+1,j*7+2)-.5)*.9)*PG,(j+.5+(hash(i*5+3,j*3+9)-.5)*.9)*PG],plK=(i,j)=>(i+64)*512+j+64;
// плита (i, j): многокутник навколо своєї точки, краї нерівні й однакові для обох сусідів
function plG(i,j){const L=plN(),k=plK(i,j),h=L.p.get(k);if(h)return h;const[X,Y]=plS(i,j);let A=[[X-5,Y-5,-1],[X+5,Y-5,-1],[X+5,Y+5,-1],[X-5,Y+5,-1]];
 for(let v=-2;v<3;v++)for(let u=-2;u<3;u++){if(!u&&!v)continue;const[x,y]=plS(i+u,j+v),mx=(x+X)/2,my=(y+Y)/2,nx=x-X,ny=y-Y,d=p=>(p[0]-mx)*nx+(p[1]-my)*ny,O=[],K=plK(i+u,j+v);
  for(let q=0;q<A.length;q++){const a=A[q],b=A[(q+1)%A.length],da=d(a),db=d(b);if(da<=0)O.push(a);if(da<0!=db<0&&da!=db){const t=da/(da-db);O.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,da<=0?K:a[2]])}}A=O}
 const P_={k,i,j,x:X,y:Y,st:0,ed:[],ce:[]},px=[];
 for(let q=0;q<A.length;q++){const a=A[q],b=A[(q+1)%A.length],n=a[2];if(Math.hypot(a[0]-b[0],a[1]-b[1])<.02)continue;const fl=n<k,s=fl?b:a,t=fl?a:b,l=[];
  const R=(p,q_,z)=>{const dx=q_[0]-p[0],dy=q_[1]-p[1],len=Math.hypot(dx,dy);if(len<.3||z>4){l.push(p);return}const w=(hash((p[0]+q_[0])*61|0,(p[1]+q_[1])*67+z*13|0)-.5)*(z?.46:.34),m=[(p[0]+q_[0])/2-dy*w,(p[1]+q_[1])/2+dx*w];R(p,m,z+1);R(m,q_,z+1)};R([s[0],s[1]],[t[0],t[1]],0);l.push([t[0],t[1]]);
  const w=l.map(([x,y])=>[(x-y)*16,(x+y)*8]);if(fl)w.reverse();P_.ed.push({n,p:w,w:fl?l.reverse():l});for(let z=0;z<w.length-1;z++)px.push(w[z])}
 P_.po=px;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[a,b]of px){if(a<x0)x0=a;if(a>x1)x1=a;if(b<y0)y0=b;if(b>y1)y1=b}P_.bb=[Math.floor(x0)-1,Math.floor(y0)-1,Math.ceil(x1)+1,Math.ceil(y1)+1];P_.cx=(X-Y)*16;P_.cy=(X+Y)*8;
 // клітинки, чия середина лежить у плиті: ближчої точки нема
 for(let y=Y-3|0;y<=Y+3;y++)for(let x=X-3|0;x<=X+3;x++)if(x>0&&y>0&&x<N-1&&y<N-1&&plAt(x+.5,y+.5)==k)P_.ce.push(y*N+x);
 P_.f0=P_.ce.some(i=>M.g[i]||M.wl[i]);L.p.set(k,P_);return P_}
function plAt(x,y){const I=Math.floor(x/PG),J=Math.floor(y/PG);let b=1e9,k=0;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){const[a,c]=plS(I+u,J+v),d=(a-x)**2+(c-y)**2;if(d<b){b=d;k=plK(I+u,J+v)}}return k}
const plOf=k=>plG((k/512|0)-64,k%512-64),plHas=p=>p.st<2&&p.ce.some(i=>M.g[i]||M.wl[i]),plNear=(X,Y,R)=>{const O=[];for(let j=Math.floor((Y-R)/PG)-1;j<=(Y+R)/PG+1;j++)for(let i=Math.floor((X-R)/PG)-1;i<=(X+R)/PG+1;i++){if(i<-1||j<-1||i*PG>N+2||j*PG>N+2)continue;const p=plG(i,j);if(Math.hypot(p.x-X,p.y-Y)<=R)O.push(p)}return O};
/* --- тріщини --- */
// одна ділянка тріщини: точки-прямокутники, готові до малювання; h: з жаром усередині
function plSeg(P_,wd,h){const D=[],K=[],Lp=[],H=[],Q=[];let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=1;i<P_.length;i++){const[a,b]=P_[i-1],[c,d]=P_[i],n=Math.max(1,Math.ceil(Math.max(Math.abs(c-a),Math.abs(d-b))));for(let q=0;q<n;q++){const x=Math.round(a+(c-a)*q/n),y=Math.round(b+(d-b)*q/n),w=Math.max(1,Math.round(wd*(.55+.9*hash(x>>1,y)))),st=Math.abs(c-a)<Math.abs(d-b);
  D.push(x-(w>>1)-1,y-(st?0:1),w+3,st?1:(w>>1)+4);K.push(x-(w>>1),y,w+(st?1:0),st?1:Math.max(1,w>>1)+1);Lp.push(x-(w>>1),y+(st?1:Math.max(1,w>>1)+1),w,1);if(h&&w>1){const z=Math.sin(x*.13+y*.21)+Math.sin(x*.041-y*.33+2);if(z>-.5){H.push(x-(w>3?1:0),y,w>3?2:1,1);if(z>.75)Q.push(x,y,1,1)}}if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}return{D,K,Lp,H,Q,bb:[x0-8,y0-4,x1+8,y1+8]}}
// зсув полотна шматка: додається до точок вручну
let plX=0,plY=0;
const plF=(x,A,c,al)=>{if(!A.length)return;x.globalAlpha=al;x.fillStyle=c;x.beginPath();for(let i=0;i<A.length;i+=4)x.rect(A[i]-plX,A[i+1]-plY,A[i+2],A[i+3]);x.fill()};
// край між двома плитами тріскає від ближчого кінця; t: коли, h: жар
function plEdge(p,e,X,Y,t,v,wd,h){const L=plN(),id=p.k<e.n?p.k+'_'+e.n:e.n+'_'+p.k;if(L.e.has(id))return;L.e.set(id,1);const w=e.w,n=w.length,dA=Math.hypot(w[0][0]-X,w[0][1]-Y),dB=Math.hypot(w[n-1][0]-X,w[n-1][1]-Y),r=dB<dA,st=4;
 for(let i=0;i<n-1;i+=st){const P_=e.p.slice(i,i+st+1),m=w[Math.min(n-1,i+(st>>1))];if(!M.g[(m[1]|0)*N+(m[0]|0)]&&!M.wl[(m[1]|0)*N+(m[0]|0)])continue;const f=r?(n-1-i)/(n-1):i/(n-1);L.q.push({t:t+f*(Math.abs(dA-dB)+.6)/v,o:{k:'c',...plSeg(P_,wd*(1.15-.4*f),h),h}})}
 // тоненькі відгалуження
 if(GF.l<2&&hash(p.k,e.n)<.6){const z=w[n>>1],a=hash(e.n,p.k)*TAU,l=[];let x=z[0],y=z[1],an=a;for(let i=0;i<5;i++){l.push([(x-y)*16,(x+y)*8]);an+=(hash(i,p.k+e.n)-.5)*1.4;x+=Math.cos(an)*.24;y+=Math.sin(an)*.24}if(M.g[(y|0)*N+(x|0)])L.q.push({t:t+.25,o:{k:'c',...plSeg(l,1,0)}})}}
// хвиля тріщин від місця: r росте зі швидкістю v до R; k: яка частка країв тріскає
function plWave(x,y,o){plN().fr.push({x,y,r:o.r||0,v:o.v||12,R:o.R||20,k:o.k==null?.7:o.k,w:o.w||2.2,h:o.h?1:0,tr:o.tr,t:T+(o.d||0),s:0})}
const plV=p=>Math.round(p[0]*4)*4096+Math.round(p[1]*4);
function plRun(F){for(const p of plNear(F.x,F.y,F.r+1.6)){const d=Math.hypot(p.x-F.x,p.y-F.y);if(d<F.r-2.8||!plHas(p))continue;for(const e of p.ed){if(e.n<0)continue;const a=e.w[0],b=e.w[e.w.length-1],mx=(a[0]+b[0])/2-F.x,my=(a[1]+b[1])/2-F.y,m=Math.hypot(mx,my)||1;if(m>F.r)continue;
  // тріщини, що йдуть від місця, частіші за поперечні
  const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,ra=Math.abs((b[0]-a[0])*mx+(b[1]-a[1])*my)/(l*m),V=PLA.v,ka=plV(a),kb=plV(b);/* гілка росте лише з уже тріснутого місця */if(F.tr&&m>2.6&&!V.has(ka)&&!V.has(kb))continue;if(hash(Math.min(p.k,e.n),Math.max(p.k,e.n)+7)>F.k*(.45+.75*ra))continue;V.add(ka);V.add(kb);plEdge(p,e,F.x,F.y,T,F.v,F.w*clamp(1.25-m/F.R*.6,.55,1.3),F.h)}}}
/* --- запис у шматки землі --- */
const plB=(k)=>{const cx=k&31,cy=k>>5;return[(cx-cy)*128-128,(cx+cy)*64]};
// стінка сусідньої плити, яку видно в отворі
let PLW=null;function plSide(){if(PLW&&PLW.r===RUB&&PLW.C===PLA.C)return PLW;const c=cnv(256,64),x=c.getContext('2d');x.fillStyle='#2c2222';x.fillRect(0,0,256,64);const I=rubT(PLA.C[0]);if(I){const m=RUB.m.side;x.drawImage(I,m[0],m[1],256,64,0,0,256,64)}return PLW={c,r:RUB,C:PLA.C}}
const plPo=(x,p,dy)=>{x.beginPath();p.po.forEach(([a,b],i)=>i?x.lineTo(a-plX,b-plY+(dy||0)):x.moveTo(a-plX,b-plY+(dy||0)));x.closePath()};
function plHole(x,p){x.save();x.globalAlpha=1;x.globalCompositeOperation='destination-out';x.fillStyle='#000';plPo(x,p);x.fill();x.strokeStyle='#000';x.lineWidth=2.4;
 for(const e of p.ed){if(e.n<0)continue;const n=plOf(e.n);if(!n.f0){plPo(x,n);x.fill()}if(!n.f0||n.st>1){x.beginPath();e.p.forEach(([a,b],i)=>i?x.lineTo(a-plX,b-plY):x.moveTo(a-plX,b-plY));x.stroke()}}
 // під крайньою плитою висів обрив: він іде разом із нею
 for(const e of p.ed)if(e.n<0||!plOf(e.n).f0&&plOf(e.n).cy>p.cy-2){x.beginPath();e.p.forEach(([a,b],i)=>i?x.lineTo(a-plX,b-plY-1):x.moveTo(a-plX,b-plY-1));for(let i=e.p.length-1;i>=0;i--)x.lineTo(e.p[i][0]-plX,e.p[i][1]-plY+40);x.fill()}
 x.globalCompositeOperation='source-over';plPo(x,p);x.clip();const S_=plSide().c;for(const e of p.ed){if(e.n<0)continue;const n=plOf(e.n);if(n.st>1||n.cy>p.cy+4||!plHas(n))continue;
  for(let i=1;i<e.p.length;i++){const[a,b]=e.p[i-1],[c,d]=e.p[i],x0=Math.round(Math.min(a,c)),x1=Math.round(Math.max(a,c));for(let X=x0;X<x1;X++){const y=Math.round(b+(d-b)*(X+.5-a)/((c-a)||1))-plY,h=PLH-3+hash(X>>2,p.k)*8|0,Q=X-plX;if(Q<0||Q>255||y>130||y<-60)continue;x.drawImage(S_,X&255,4,1,h,Q,y,1,h);x.fillStyle='#fff0e0';x.globalAlpha=.3;x.fillRect(Q,y,1,1);x.fillStyle='#050206';x.globalAlpha=.4;x.fillRect(Q,y+(h*.4|0),1,h);x.globalAlpha=.6;x.fillRect(Q,y+(h*.7|0),1,h*.7|0);x.globalAlpha=.5;x.fillRect(Q,y+h,1,h);x.globalAlpha=1}}}x.restore()}
function plOp(x,o,C){if(o.k=='c'){plF(x,o.D,'#0a0408',.42);plF(x,o.Lp,'#f0d8c8',.26);plF(x,o.K,'#050206',.96);if(o.h){plF(x,o.H,C[3],.9);plF(x,o.Q,C[1],.95)}}else for(const p of[...o.p.ed.filter(e=>e.n>=0&&plOf(e.n).st>1&&plOf(e.n).h).map(e=>plOf(e.n)),o.p])plHole(x,p);x.globalAlpha=1}
function plPaint(){const L=PLA;if(!L||L.m!==M||FLC.m!==M||!L.op.length)return;if(T-L.pt<.045&&T>=L.pt)return;L.pt=T;const n=L.op.length;let q=GF.l>1?5:9;const W=[];for(const[k,f]of FLC.c)if(f.o&&!f.raw&&(f.o.sn|0)<n)W.push([f.o.sn|0,k,f.o]);W.sort((a,b)=>a[0]-b[0]);// хто найдовше чекав, той перший
 for(const[s0,k,o]of W){let i=s0;const[a,b]=plB(k);let x=null;for(;i<n;i++){const z=L.op[i],B=z.bb;if(B[2]<a||B[0]>a+256||B[3]<b||B[1]>b+130)continue;if(!x){if(q--<=0)break;x=o.getContext('2d');x.save();plX=a;plY=b}plOp(x,z,L.C)}if(x){x.restore();plX=plY=0;fgSwap(FLC,k)}o.sn=i;if(q<0)break}}
const plRdy=(p,n)=>{for(const k of p.ch){const f=FLC.c.get(k);if(f&&f.o&&!f.raw&&(f.o.sn|0)<n)return 0}return 1};
/* --- плита стає окремим каменем --- */
function plBake(p){const[X0,Y0,X1,Y1]=p.bb,w=X1-X0,h=Y1-Y0,H=PLH+8,c=cnv(w,h),x=c.getContext('2d');p.ch=[];for(const[k,f]of FLC.c){if(!f.o)continue;const[a,b]=plB(k);if(a>X1||a+256<X0||b>Y1||b+130<Y0)continue;p.ch.push(k);x.drawImage(f.o,a-X0,b-Y0)}x.globalCompositeOperation='destination-in';x.fillStyle='#000';plX=X0;plY=Y0;plPo(x,p);x.fill();plX=plY=0;
 const o=cnv(w,h+H),z=o.getContext('2d');z.imageSmoothingEnabled=false;for(let d=H;d>0;d-=2){const s=1-(d/H)**2.2*.42;z.drawImage(c,w/2*(1-s)|0,(d+h*(1-s)*.35)|0,w*s|0,h*s|0)}z.globalCompositeOperation='source-atop';const S_=plSide().c;for(let i=0;i<w;i+=256)z.drawImage(S_,0,0,256,64,i-(p.k*37&127),h*.42|0,256,Math.max(64,h*.6+H));z.fillStyle='#0a0408';z.globalAlpha=.4;z.fillRect(0,0,w,h*.42|0);for(let i=0;i<5;i++){z.globalAlpha=.2;z.fillRect(0,h*.5+H*(.2+i*.2)|0,w,h+H)}z.globalAlpha=1;z.globalCompositeOperation='source-over';z.drawImage(c,0,0);p.im=o;return o}
// плита p падає через d секунд; o: {hv: скільки хитається, gr}
function plDrop(p,d,o){if(p.st)return 0;p.st=1;o=o||{};const s=p.k,r=q=>hash(s,q)*2-1;plN().dn.push({p,t:T+(d||0),hv:o.hv==null?.14+hash(s,3)*.34:o.hv,gr:(o.gr||520)*(.8+hash(s,4)*.45),r:r(5)*.05,w:r(6)*(o.w||.5),q:o.q,vx:r(7)*16,z:3+hash(s,8)*4,pr:[],n:-1});return 1}
// чи провалилася вже земля в цьому місці
const plGone=(x,y)=>{if(!PLA||PLA.m!==M||!PLA.h0)return 0;const k=plAt(x,y),p=k!=null&&plOf(k);return p&&p.st>1?1:0};
const PLKP=new Set(['jgt','fzt','jsky','fzo','frs','fzf','plf','fzd','fzr','a5s']);
// усе, що стояло на плиті, падає разом із нею
function plTake(D){const p=D.p,L=PLA,at=(x,y)=>plAt(x,y)==p.k,put=(im,x,y,a)=>{if(im)M.obj.push({k:'plf',im,x,y,D,t:T,a:a||rnd(-1,1)})};
 for(const f of FLC.c.values())if(f.wall&&f.wall.length){const W=f.wall;for(let i=0;i<W.length;i+=3)if(at(W[i]+.5,W[i+1]+.5)){const z=L.wi&&L.wi.get(W[i+1]*N+W[i]);if(z)put(z[0],W[i]+.5,W[i+1]+.5);W.splice(i,3);i-=3}}
 for(const i of p.ce){M.g[i]=0;M.wl[i]=0}M.rv=(M.rv|0)+1;
 // хто лишився на краю, того відкидає до середини
 if(M.ar&&!P.hid)for(const z of[P,...es])if((z==P||z.hp>0)&&sol(z.x,z.y)){const A=M.ar,l=Math.hypot(A.x-z.x,A.y-z.y)||1,u=(A.x-z.x)/l*.2,v=(A.y-z.y)/l*.2;for(let q=0;q<90&&sol(z.x,z.y);q++){z.x+=u;z.y+=v}if(z==P)P.goal=null}
 const end=typeof fzOn=='function'&&(FZ()||M.bd0);
 for(const e of[...M.obj]){if(!at(e.x,e.y))continue;if(!['prop','torch','braz'].includes(e.k)){if(end&&!PLKP.has(e.k)&&e.n!='tin'){if(/^(npc|guard|merch)$/.test(e.k))fzGo(e);else{M.obj.splice(M.obj.indexOf(e),1);if(OBJ[e.k])put(ob(e.k),e.x,e.y)}}continue}const im=e.k=='prop'?ob(e.im):ob(e.k);M.obj.splice(M.obj.indexOf(e),1);put(im,e.x,e.y)}
 M.dec=M.dec.filter(d=>{if(!at(d[0],d[1]))return 1;if(GF.l<2&&d[2]!='stain'&&OBJ[d[2]])put(ob(d[2]),d[0],d[1]);return 0})}
/* --- каміння й пил --- */
const plLim=()=>GF.l>1?.35:GF.l||calm?.65:1;
function plDust(x,y,n,s,z){const L=plN(),q=L.du;for(let i=0;i<n*plLim();i++){if(q.length>70*plLim())return;q.push({x:x+rnd(-.7,.7),y:y+rnd(-.7,.7),z:(z||0)+rnd(0,8),vx:rnd(-.8,.8),vy:rnd(-.8,.8),vz:rnd(6,34),s:(s||1)*rnd(.5,1.1),i:Math.random()*6|0,t:0,m:rnd(.7,1.7)})}}
function plRock(x,y,z,o){const L=plN();if(L.rk.length>90*plLim())return;o=o||{};L.rk.push({x,y,z,vx:o.vx==null?rnd(-1.6,1.6):o.vx,vy:o.vy==null?rnd(-1.6,1.6):o.vy,vz:o.vz==null?rnd(50,170):o.vz,b:o.b?1:0,q:Math.random()*3|0,f:rnd(0,8),w:rnd(-14,14),n:0,t:0,s:o.s||rnd(.6,1.1),cb:o.cb})}
const plBits=(x,y,n)=>{for(let i=0;i<n*plLim();i++)plRock(x+rnd(-.5,.5),y+rnd(-.5,.5),2)};
function plTick(dt){const L=PLA;if(!L||L.m!==M)return;
 for(let i=L.fr.length-1;i>=0;i--){const F=L.fr[i];if(T<F.t)continue;if(!F.s){F.s=1;stSnd('crack',.5)}F.r+=F.v*dt;plRun(F);if(Math.random()<dt*7)stSnd('crack',.34*clamp(1.2-F.r/30,.3,1));if(F.r>F.R)L.fr.splice(i,1)}
 for(let i=0;i<L.q.length;i++)if(L.q[i].t<=T){const o=L.q[i].o;L.q.splice(i--,1);L.op.push(o);if(Math.random()<.16*plLim()){const x=(o.bb[0]+o.bb[2])/2,y=(o.bb[1]+o.bb[3])/2,X=(x/16+y/8)/2,Y=(y/8-x/16)/2;if(Math.random()<.4)plBits(X,Y,1);else plDust(X,Y,1,.55);if(o.h&&L.gl.length<26)L.gl.push([X,Y,Math.random()*9])}}
 let bk=GF.l>1?1:2;for(let i=0;i<L.dn.length;i++){const D=L.dn[i],p=D.p;if(T<D.t-.12)continue;
  if(!p.im){if(bk--<=0)continue;p.st=2;p.h=1;L.h0=L.h0||T;plBake(p);const B=p.bb;for(const e of p.ed)if(e.n>=0)L.e.set(p.k<e.n?p.k+'_'+e.n:e.n+'_'+p.k,1);let x0=B[0],y0=B[1],x1=B[2],y1=B[3]+42;for(const e of p.ed)if(e.n>=0){const q=plOf(e.n);if(q.st<2)continue;x0=Math.min(x0,q.bb[0]);y0=Math.min(y0,q.bb[1]);x1=Math.max(x1,q.bb[2]);y1=Math.max(y1,q.bb[3]+42)}L.op.push({k:'h',p,bb:[x0-1,y0-1,x1+1,y1+1]});D.n=L.op.length;D.t=Math.max(D.t,T+.06);continue}
  if(!D.on){if(T<D.t)continue;if(!plRdy(p,D.n)&&T-D.t<.3)continue;D.on=1;D.t=T;stSnd('crack',.3);if(!D.q)plDust(p.x,p.y,2,.7)}
  const u=T-D.t-D.hv;if(u>0&&!D.f){D.f=1;plTake(D);stSnd('fall',.4);if(!D.q){plBits(p.x,p.y,3);plDust(p.x,p.y,3,1)}else if(p.ed.some(e=>e.n<0||!plHas(plOf(e.n))))plBits(p.x,p.y,1)}if(u>2.2||u>0&&.5*D.gr*u*u>520){p.im.width=0;p.im=null;p.gone=1;D.x=1;L.dn.splice(i--,1)}}
 for(let i=L.rk.length-1;i>=0;i--){const r=L.rk[i];r.t+=dt;r.vz-=560*dt;r.z+=r.vz*dt;r.x+=r.vx*dt;r.y+=r.vy*dt;r.f+=r.w*dt;if(r.z<=0&&!r.v){const f=M.g[(r.y|0)*N+(r.x|0)];if(!f)r.v=1;else if(r.cb){r.cb(r);L.rk.splice(i,1);continue}else if(r.b||r.n>1||r.vz>-60){if(r.b){plBits(r.x,r.y,5);plDust(r.x,r.y,4,1);stSnd('hit',.4)}L.rk.splice(i,1);continue}else{r.n++;r.z=0;r.vz*=-.34;r.vx*=.6;r.vy*=.6}}if(r.z<-420)L.rk.splice(i,1)}
 for(let i=L.du.length-1;i>=0;i--){const d=L.du[i];d.t+=dt;if(d.t>d.m){L.du.splice(i,1);continue}d.x+=d.vx*dt;d.y+=d.vy*dt;d.z+=d.vz*dt;d.vz*=1-dt*1.2}}
const stCr=step;step=function(dt){stCr(dt);if(!DEMO&&P&&M&&mode=='play')plTick(dt)};const ttCr=talkTick;talkTick=function(dt){ttCr(dt);if(!DEMO&&P&&M)plTick(dt)};
/* --- малювання --- */
// зсув плити: до падіння її хитає, потім вона провалюється й перехиляється
function plM(D){const u=T-D.t,v=u-D.hv;if(!D.on)return[0,0,0,1];if(v<=0){const k=u/D.hv;return[0,-Math.sin(k*PI)*D.z+(k>.5?Math.round(Math.sin(u*70)):0),D.r*k,1]}return[D.vx*v,.5*D.gr*v*v,D.r+D.w*v*(1+v*1.4),clamp(1-(.5*D.gr*v*v-150)/330,0,1)]}
function plPut(D){const p=D.p,[x,y,r,al]=plM(D);if(!p.im||al<=0)return;const a=p.cx-cam[0]+x,b=p.cy-cam[1]+y;if(a<-160||a>LW+160||b<-120||b>LH+120)return;g.globalAlpha=al;if(Math.abs(r)<.012)g.drawImage(p.im,Math.round(p.bb[0]-cam[0]+x),Math.round(p.bb[1]-cam[1]+y));else{g.save();g.translate(Math.round(a),Math.round(b));g.rotate(r);g.drawImage(p.im,p.bb[0]-p.cx|0,p.bb[1]-p.cy|0);g.restore()}g.globalAlpha=1}
const plUnd=D=>D.on&&T-D.t>D.hv;
const rvCr=richVoid;richVoid=function(n){if(plOn()&&GF.l&&!DEMO){g.fillStyle=TH[n].bg;g.fillRect(0,0,LW,LH)}rvCr(n);if(!plOn())return;if(PLA.h0){g.globalAlpha=.74*clamp((T-PLA.h0)/1.6,0,1);g.fillStyle='#050207';g.fillRect(0,0,LW,LH);g.globalAlpha=1}const L=PLA.dn.filter(plUnd);if(L.length){L.sort((a,b)=>a.p.cy-b.p.cy);for(const D of L)plPut(D)}for(const r of PLA.rk)if(r.v)plRk(r)};
const fdCr=floorDraw;floorDraw=function(n,t,L){fdCr(n,t,L);if(!DEMO&&plOn()){plPaint();for(const D of PLA.dn)if(D.p.im&&D.n>0&&!plUnd(D)&&(D.on||plRdy(D.p,D.n)))plPut(D)}};
const tpCr=trPrep;trPrep=function(L,n,t,ps,px,py){tpCr(L,n,t,ps,px,py);if(!PLA||PLA.m!==M||DEMO)return;const W=PLA.wi||(PLA.wi=new Map());for(const o of L)if(o[1]===0&&o[7]&&!W.has(o[6]*N+o[5]))W.set(o[6]*N+o[5],[Object.assign(o[7],{oy:o[7].oy||o[7].height-12})])};
function plRk(r){const[a,b]=iso(r.x,r.y);if(a<-40||a>LW+40)return;const y=b-r.z,f=((r.f|0)%8+8)%8;if(r.v)g.globalAlpha=clamp(1+(r.z+180)/240,0,1);rubD(r.b?'kb'+r.q+(f>>1):'ka'+r.q+f,PLA.C[4],a,y,r.b?1:r.s);g.globalAlpha=1}
// предмет, що падає в отвір: видно лише те, що вище за ближній край
Object.assign(QNR,{plf:.01});const nrCr=qNear;qNear=function(o){return o.k=='plf'?0:nrCr(o)};
const qdCr=qDraw;qDraw=function(e,a,b,put,lit){if(e.k!='plf')return qdCr(e,a,b,put,lit);const D=e.D,u=T-D.t-D.hv,im=e.im;if(D.x||u<0){if(D.x)e.gone=1;return 1}const[x,y,,al]=plM(D),r=e.a*Math.min(1.5,u*u*1.7+u*.12),p=D.p;if(al<=0)return 1;g.save();
 const fr=p.ed.some(q=>q.n>=0&&plOf(q.n).cy>p.cy+5&&plHas(plOf(q.n)));if(fr){const B=p.bb,X0=B[0]-cam[0],X1=B[2]-cam[0];g.beginPath();g.moveTo(X0-90,-300);let l=0,q=0;const P_=p.po;for(let i=0;i<P_.length;i++){if(P_[i][0]<P_[l][0])l=i;if(P_[i][0]>P_[q][0])q=i}const c=[];for(let i=l;;i=(i+1)%P_.length){c.push(P_[i]);if(i==q)break}const d=[];for(let i=l;;i=(i+P_.length-1)%P_.length){d.push(P_[i]);if(i==q)break}const s=L=>L.reduce((z,w)=>z+w[1],0)/L.length,bt=s(c)>s(d)?c:d;g.lineTo(X0-90,bt[0][1]-cam[1]);for(const[w,z]of bt)g.lineTo(w-cam[0],z-cam[1]);g.lineTo(X1+90,bt[bt.length-1][1]-cam[1]);g.lineTo(X1+90,-300);g.closePath();g.clip()}
 g.globalAlpha=al;g.translate(Math.round(a+x),Math.round(b+y));g.rotate(r);g.drawImage(im,-im.width/2|0,-im.oy|0);g.restore();return 1};
const smCr=richSmoke;richSmoke=function(){smCr();const L=PLA;if(!L||L.m!==M||DEMO)return;for(const r of L.rk)if(!r.v)plRk(r);
 for(const d of L.du){const[a,b]=iso(d.x,d.y),k=d.t/d.m,s=d.s*(.7+k*1.3);if(a<-60||a>LW+60)continue;g.globalAlpha=.8*(k<.15?k/.15:1-(k-.15)/.85);rubD('d'+d.i,L.C[2],a,b-d.z,s)}g.globalAlpha=1;
 if(L.gl.length&&GF.l<2&&RUB){g.globalCompositeOperation='lighter';for(const q of L.gl){if(!M.g[(q[1]|0)*N+(q[0]|0)])continue;const[a,b]=iso(q[0],q[1]);if(a<-20||a>LW+20||b<0||b>LH+90)continue;g.globalAlpha=(.24+.16*Math.sin(T*3+q[2]))*(L.ga==null?1:L.ga);rubD('ray',L.C[1],a,b,1)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
 if(M.obj.some(o=>o.gone))M.obj=M.obj.filter(o=>!o.gone)};
const arCr=arena;arena=function(LG){arCr(LG);const L=PLA;if(L&&L.m===M&&L.gl.length&&!DEMO)for(let i=0;i<L.gl.length;i+=GF.l>1?4:2){const q=L.gl[i];if(!M.g[(q[1]|0)*N+(q[0]|0)])continue;const[a,b]=iso(q[0],q[1]);if(a>-60&&a<LW+60&&b>-40&&b<LH+60)LG.push([a,b,54+8*Math.sin(T*4+q[2]),L.C[1]])}};
/* --- звук каменю: готові короткі записи, пораховані один раз --- */
const STB={};let STT=0;function stBuf(k){if(STB[k])return STB[k];const R=22050,L={crack:.7,crack2:.9,fall:1.5,hit:.5,roar:4.2}[k],n=R*L|0,B=AC.createBuffer(1,n,R),d=B.getChannelData(0),rn=()=>Math.random()*2-1,
 clk=(t,a,ta,cf)=>{let y=0,z=0;const s=t*R|0,m=ta*R*7|0;for(let i=0;i<m&&s+i<n;i++){const e=Math.exp(-i/(ta*R));y+=cf*(rn()-y);z+=.12*(y-z);d[s+i]+=(y-z)*a*e*1.9}},tk=(t,a,f,ta)=>{const s=t*R|0;for(let i=0;i<ta*R*6&&s+i<n;i++)d[s+i]+=Math.sin(TAU*f*(i/R)*(1-.25*i/(ta*R*6)))*a*Math.exp(-i/(ta*R))},
 rum=(a,f)=>{let y=0,z=0;for(let i=0;i<n;i++){const u=i/n;y+=.035*(rn()-y);z+=.004*(y-z);d[i]+=(y-z)*a*f(u)}};
 if(k=='crack'||k=='crack2'){clk(0,1,.006,.9);clk(.004,.8,.02,.5);tk(0,.55,118,.05);let t=.02;const m=k=='crack'?11:20;for(let i=0;i<m;i++){t+=Math.random()**2*.07+.006;clk(t,.75*Math.exp(-t*4)+.08,.002+Math.random()*.008,.5+Math.random()*.5);if(i%4==1)tk(t,.3*Math.exp(-t*4),150+Math.random()*160,.02)}rum(2.4,u=>Math.exp(-u*5))}
 if(k=='hit'){clk(0,.8,.014,.5);tk(0,.9,82,.07);for(let i=0;i<9;i++)clk(.03+Math.random()*.3,.22,.003+Math.random()*.006,.7);rum(3,u=>Math.exp(-u*6))}
 if(k=='fall'){tk(.01,.6,58,.16);clk(0,.6,.02,.4);for(let i=0;i<34;i++){const t=Math.random()**1.4*1.2;clk(t,.42*(1-t/1.5),.002+Math.random()*.01,.3+Math.random()*.6)}rum(7,u=>Math.sin(Math.min(1,u*5)*PI/2)*(1-u)**1.6)}
 if(k=='roar'){for(let i=0;i<90;i++){const t=Math.random()*4;clk(t,.16+.2*Math.random(),.003+Math.random()*.014,.25+Math.random()*.5)}for(let i=0;i<9;i++)tk(Math.random()*3.6,.4,44+Math.random()*30,.18);rum(10,u=>Math.sin(PI*Math.min(1,u*1.08))**.7)}
 let p=0;for(const v of d)p=Math.max(p,Math.abs(v));for(let i=0;i<n;i++)d[i]=Math.tanh(d[i]/p*1.5)*.85;return STB[k]=B}
function stSnd(k,v){if(!sound||!AC||AC.state!='running'||k!='roar'&&T-STT<.07&&T>=STT)return;if(k!='roar')STT=T;if(k=='crack'&&Math.random()<.5)k='crack2';const c=AC,s=c.createBufferSource(),q=c.createGain();s.buffer=stBuf(k);s.playbackRate.value=rnd(.78,1.25);q.gain.value=v*(M.bd0||FZ()?.43:.62);s.connect(q).connect(c.destination);s.start()}
const enCr=enter;enter=function(){PLA=null;const r=enCr.apply(this,arguments);if(!DEMO&&A5()&&S.a&&S.a.n>13&&!dzOn()){rubLoad();plN()}return r};
