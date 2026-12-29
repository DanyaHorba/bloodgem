// полегшення кадру: картинка та сама, а малюється менше.
// 1) стіни й дерева, які повністю чи частково закриті ближчими стінами, малюються лише видимим шматком
const TRM=new WeakMap(),TRI=new WeakMap();let trN=0,trT=0;
// бітова маска малюнка: o суцільні точки, a будь-які видимі
function trMask(im){let m=TRI.get(im);if(m)return m;const w=im.width,h=im.height,K=(w>>5)+2;m={w,h,K,o:new Uint32Array(K*h),a:new Uint32Array(K*h)};try{const d=im.getContext('2d').getImageData(0,0,w,h).data;for(let y=0,i=3;y<h;y++)for(let x=0;x<w;x++,i+=4){const v=d[i];if(v){m.a[y*K+(x>>5)]|=1<<(x&31);if(v>254)m.o[y*K+(x>>5)]|=1<<(x&31)}}}catch(e){m.a.fill(-1)}TRI.set(im,m);return m}
// малюнок стіни і його місце відносно клітинки
function trWall(e,n,t){const w=M.wl[e],v=M.vf[e];let im;if(!OPN(n)){im=w==3?t.t:w==2?t.w[v&3]:t.s[v&3];return[im,0,16-im.height,w]}
 const h=hash(e,5),z=M.lz?M.lz[e]:0,tr=t['tr'+z]||t.tr,lo=t['lo'+z]||t.lo;im=w==2&&h<.62?tr[h/.62*tr.length|0]:lo[h*4|0];return[im,16-im.width/2|0,9-im.oy|0,w]}
// видимий прямокутник стіни: 0 нічого не видно, 1 усе як є
function trSee(e,W,n,t){const x0=e%N,y0=e/N|0,m=trMask(W[0]),K=m.K,a=m.a.slice(),h=m.h,w=m.w;let left=1;
 for(let s=1;s<44&&left;s++){
  for(let d=-13;d<=13;d++){if((d+s)&1)continue;const u=x0+(s+d)/2,v=y0+(s-d)/2;if(u<0||v<0||u>=N||v>=N)continue;const i=v*N+u,q=M.wl[i];if(!q||q>3)continue;const O=trWall(i,n,t),X=d*16+O[1]-W[1],Y=s*8+O[2]-W[2],p=trMask(O[0]);if(X>=w||Y>=h||X+p.w<=0||Y+p.h<=0)continue;
   const r0=Math.max(0,Y),r1=Math.min(h,Y+p.h),wd=X>>5,b=X&31,P=p.K;for(let r=r0;r<r1;r++){const A=r*K,B=(r-Y)*P;for(let c=0;c<P;c++){const z=p.o[B+c];if(!z)continue;const j=c+wd;if(j>=0&&j<K)a[A+j]&=~(z<<b);if(b&&j+1>=0&&j+1<K)a[A+j+1]&=~(z>>>32-b)}}}
  if(s%4==0){left=0;for(let i=0;i<a.length;i++)if(a[i]){left=1;break}}}
 let l=1e4,r=-1,tp=1e4,bt=-1;for(let y=0;y<h;y++)for(let c=0;c<K;c++){const z=a[y*K+c];if(!z)continue;if(y<tp)tp=y;bt=y;const lo=c*32+31-Math.clz32(z&-z),hi=c*32+31-Math.clz32(z);if(lo<l)l=lo;if(hi>r)r=hi}
 return r<0?0:[l,tp,r-l+1,bt-tp+1]}

// без відеокарти шматок великого малюнка коштує як цілий, тож він лежить окремою маленькою картинкою (межі з кроком 10 точок, щоб шматки повторювались)
const TCR=new Map();let trCn=0;function trCut(im,z){const w=im.width,h=im.height,x=z[0]/10|0,y=z[1]/10|0,X=Math.min(w,Math.ceil((z[0]+z[2])/10)*10),Y=Math.min(h,Math.ceil((z[1]+z[3])/10)*10);z=[x*10,y*10,X-x*10,Y-y*10];if(GPU_)return z;let m=TCR.get(im);if(!m)TCR.set(im,m=new Map());const id=z.join();let c=m.get(id);if(!c){if(++trCn>900){TCR.clear();trCn=0;TCR.set(im,m=new Map())}c=cnv(z[2],z[3]);c.getContext('2d').drawImage(im,-z[0],-z[1]);m.set(id,c)}z.push(c);return z}
// перед малюванням кадру: кожній стіні її малюнок, місце, прозорість перед героєм і видимий шматок
function trPrep(L,n,t,ps,px,py){let R=TRM.get(M);if(!R||R.n!==n||R.t!==t||R.v!==(M.rv|0)){R={n,t,v:M.rv|0,s:new Map(),k:0,c:[]};TRM.set(M,R)}
 // стіни могли змінитися: щокадру звіряється чверть карти
 {const w=M.wl,q=R.k=R.k+1&3,E=w.length>>2;let c=q;for(let i=q*E,e=i+E;i<e;i++)c=c*31+w[i]|0;if(R.c[q]!=null&&R.c[q]!==c){R.s.clear();R.c=[]}R.c[q]=c}
 const off=S.tw==7&&typeof FZ=='function'&&FZ()||DEMO,F=[],T0=performance.now();
 for(const o of L)if(o[1]===0){const W=trWall(o[2],n,t),im=W[0],a=o[3]+W[1],b=o[4]+W[2];o[7]=im;o[8]=a;o[9]=b;o[10]=o[0]>ps&&W[3]>1&&a<px+14&&a+im.width>px-14&&b<py-4&&b+im.height>py-44;if(o[10])F.push(o)}
 let bud=1;for(const o of L)if(o[1]===0){const im=o[7],a=o[8],b=o[9],w=im.width,h=im.height;let z=1;o[11]=1;if(a>=LW||b>=LH||a+w<=0||b+h<=0){o[11]=0;continue}if(off)continue;
  z=R.s.get(o[2]);if(z===undefined){if(!bud)continue;z=trSee(o[2],[im,o[8]-o[3],o[9]-o[4]],n,t);if(z&&(z=trCut(im,z))[2]*z[3]>w*h*.86)z=1;R.s.set(o[2],z);if(performance.now()-T0>(RW.fd?6:1.4))bud=0}
  if(z===1)continue;for(const f of F)if(f[0]>o[0]&&f[8]<a+w&&f[8]+f[7].width>a&&f[9]<b+h&&f[9]+f[7].height>b){z=1;break}o[11]=z}}
// 2) кружальця з рядків і овали під ногами готуються один раз
const TC2=new Map(),trC2=(r,c)=>{const id=r+c;let o=TC2.get(id);if(!o){if(TC2.size>500)TC2.clear();o=cnv(r*2+1,r*2+1);const x=o.getContext('2d');x.fillStyle=c;for(let j=-r;j<=r;j++){const w=Math.floor(Math.sqrt((r+.4)**2-j*j));x.fillRect(r-w,j+r,w*2+1,1)}TC2.set(id,o)}return o};
const TOV=new Map(),trOv=(k,r)=>{const id=k+r;let c=TOV.get(id);if(c)return c;if(TOV.size>200)TOV.clear();const s=k=='s',rx=s?r*19:r*22.6,ry=s?r*8:r*11.3;c=cnv(Math.ceil(rx+3)*2,Math.ceil(ry+4)*2);const x=c.getContext('2d');x.beginPath();x.ellipse(c.width/2,c.height/2,rx,ry,s?-.12:0,0,TAU);x.fillStyle=s?'rgba(0,0,0,.42)':'rgba(255,255,255,.13)';x.fill();if(!s){x.strokeStyle='rgba(255,255,255,.72)';x.lineWidth=1.4;x.stroke()}TOV.set(id,c);return c};
// коло майбутнього удару на землі: основа й обідок готові, росте лише середина
const TTL=new Map();function trTel(e){const[a,b]=iso(e.x,e.y),r=e.r,rx=r*22.6,ry=r*11.3;if(a+rx<-4||a-rx>LW+4||b+ry<-4||b-ry>LH+4)return;const id=r+'|'+e.c;let c=TTL.get(id);
 if(!c){if(TTL.size>60)TTL.clear();c=cnv(Math.ceil(rx+3)*2,Math.ceil(ry+3)*2);const x=c.getContext('2d'),X=c.width/2,Y=c.height/2,p=(f,w)=>{x.beginPath();x.ellipse(X,Y,rx,ry,0,0,TAU);if(w){x.strokeStyle=f;x.lineWidth=w;x.stroke()}else{x.fillStyle=f;x.fill()}};p('rgba(6,2,6,.34)');p('rgba(0,0,0,.75)',3.4);p(`rgba(${e.c},.2)`);p(`rgba(${e.c},.95)`,1.4);TTL.set(id,c)}
 g.drawImage(c,Math.round(a-c.width/2),Math.round(b-c.height/2));const q=r*(1-e.t/e.m);if(q>0)ell(e.x,e.y,q,`rgba(${e.c},.34)`)}
// порожній шар написів на весь екран не чистимо щокадру: досить одного разу після того, як на ньому писали
let TXD=1,TXS='';for(const k of['fillText','strokeText','fillRect','drawImage','fill','stroke']){const f=q[k];q[k]=function(){TXD=1;return f.apply(q,arguments)}}
function txClr(){const s=tx.width+'_'+tx.height;if(!TXD&&TXS===s)return;TXD=0;TXS=s;q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,tx.width,tx.height)}
