// Вигляд у дусі Diablo 2: речі, рами й камінь вікон, декорації першого табору. Усе своє, намальоване наперед у tools/art/d2 (pack.py складає аркуші boss/d2i.js, d2u.js, d2w.js).
// Поки аркуш не приїхав або не відкрився, гра показує старий малюнок.
root.style.setProperty('--stone0',root.style.getPropertyValue('--stone'));
const D2={i:null,u:null},D2C={};
const d2Img=s=>new Promise((ok,no)=>{const m=new Image();m.onload=()=>ok(m);m.onerror=no;m.src=s});
async function d2Load(k,o){try{
 if(k=='u'){for(const n of['stone','frame','boss'])root.style.setProperty('--d2-'+n,`url(${o[n]})`);root.style.setProperty('--stone','var(--d2-stone)');root.classList.add('d2');if(TCH)for(const[a,b]of[['--tcr','btn'],['--tcs','stick'],['--tck','knob']])root.style.setProperty(a,`url(${o[b]})`);
  const[r,g,l]=await Promise.all(['orb','glass','liq'].map(n=>d2Img(o[n])));d2Orbs(r,g,l);D2.u=1;return}
 const a=await d2Img(o.s);
 if(k=='i'){const m=await d2Img(o.m);D2.i={a,m,r:o.r};D2.f=[0,1,2].map(n=>{const[x,y,w,h]=o.r['flask'+n],c=cnv(w,h);c.getContext('2d').drawImage(a,x,y,w,h,0,0,w,h);return c});for(const q in ICG)delete ICG[q];if(S&&P&&(PL||PR))redraw()}
 if(k=='w'){const F=await Promise.all(Object.keys(o.f).map(async n=>[n=='g0'?0:n,await d2Img(o.f[n])]));for(const n in o.w)D2W[n]=await d2Img(o.w[n]);d2Prop(a,o.r);for(const[n,m]of F)d2Gr(n,m)}if(k=='c')d2Prop(a,o.r);if(k[0]=='a'){const F=await Promise.all(Object.keys(o.f).map(async n=>[n,await d2Img(o.f[n])]));for(const n in o.w||{})D2W[n]=await d2Img(o.w[n]);d2Act(k[1]-1,a,o.q);for(const[n,m]of F)d2Gr(n,m)}if(k=='w'||k[0]=='a'){if(S&&S.a&&M)d2Way(M);d2New()}}catch(e){console.warn('d2',k,e&&e.message)}}
for(const f of['u','i','w','c']){const s=document.createElement('script');s.src='boss/d2'+f+'.js?r='+(f=='u'?1:2);document.head.append(s)}
/* --- речі --- */
const D2G={ruby:0,saph:1,emer:2,topa:3,amet:4,diam:5},D2A=[['#1c1510','#6a5640','#c8b490'],['#0c1440','#3a62c8','#c8dcff'],['#3a2606','#c89a28','#fff0b0'],['#2c0504','#b0281c','#ffb8a0'],['#062008','#2f9040','#c0f8c0']];
// камінь у звичайній зброї й прикрасі: димчастий кришталь, а не бурштин
const D2N=['#12181c','#4e6672','#ccdce2'];
// яка комірка аркуша відповідає речі: одяг має свою форму для кожного роду (f: 0 броня, 1 ухилення, 2 щит), щоб картинка збігалась із назвою
const d2B=i=>{const b=i.b||0;return!['ar','gl','bo','be'].includes(i.sl)?b:i.f?i.sl=='ar'&&i.f==1&&b==1?0:i.f*3+b:i.sl=='ar'&&i.f===0&&!b?9:b};
const d2Key=i=>i.qr?'rew'+RWK.indexOf(i.qr):i.st&&i.sl=='ch'?'cre'+(i.st-1):i.w4?'w4'+CK.indexOf(i.c||S.p.cls):i.gem?GEM[i.k].ru!=null?'rune'+GEM[i.k].ru:i.k in D2G?'gem'+D2G[i.k]+(clamp(i.t||1,1,5)-1):null:i.sl=='ch'?'charm'+(i.h-1):i.sl=='ds'?null:(i.sl=='wp'||i.sl=='of'?KIT[i.c]&&KIT[i.c][i.sl]:i.sl)+d2B(i);
// метал, позолота й камінь лежать у масці окремо: чарівна річ міняє відтінок металу, а не світиться
function d2Icon(i){if(!D2.i||!i)return null;const k=d2Key(i),R=k&&D2.i.r[k];if(!R)return null;const id=k+(i.gem||i.w4?'':(i.th||'')+(i.f||'')+(i.r||0));if(D2C[id])return D2C[id];
 const[x,y,w,h]=R,c=cnr(w,h),g_=c.getContext('2d');g_.drawImage(D2.i.a,x,y,w,h,0,0,w,h);if(!i.gem&&i.sl!='ch'&&!i.w4){const o=cnr(w,h),q=o.getContext('2d');q.drawImage(D2.i.m,x,y,w,h,0,0,w,h);const M_=q.getImageData(0,0,w,h).data,I=g_.getImageData(0,0,w,h),d=I.data,Z=i.th&&THM[i.th]?THM[i.th].c:null,A=Z||(i.r||!['wp','of','ri','am'].includes(i.sl)?D2A[i.r||0]:D2N);
  for(let p=0;p<d.length;p+=4){if(!d[p+3])continue;const l=LUM(d[p],d[p+1],d[p+2]),m=M_[p]/224,au=M_[p+1]/224,ac=Math.min(1,M_[p+2]/224),mixTo=(C,L,k)=>{const t=RAMP(C,Math.min(1,L));for(let z=0;z<3;z++)d[p+z]+=(t[z]-d[p+z])*k};
   if(Z){if(m>.1)mixTo(Z,l*1.05,.34*m);if(au>.1)mixTo(Z,l*1.1,.12*au);}if(ac>.1){const L=l*(Z?1.55:1.7);mixTo(A,L,.92*ac)}}g_.putImageData(I,0,0)}
 return D2C[id]=c.toDataURL()}
{const a=icon,b=bigIc;icon=function(i){return d2Icon(i)||a.apply(this,arguments)};bigIc=function(i){return d2Icon(i)||b.apply(this,arguments)}}
// річ на землі: зменшена з усереднення, з темним обрисом, щоб її форму було видно й у траві
{const a=ITI;ITI=function(i){if(!D2.i||!d2Key(i))return a(i);const w=i.w*10+2,h=i.h*10+2,c=cnr(w,h),m=new Image();c.w=w;c.h=h;m.onload=()=>{const x=c.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';const b=cnr(w*2,h*2),y=b.getContext('2d');y.imageSmoothingEnabled=true;y.imageSmoothingQuality='high';y.drawImage(m,2,2,w*2-4,h*2-4);x.drawImage(b,0,0,w,h);const I=x.getImageData(0,0,w,h),d=I.data,A=new Uint8Array(w*h);for(let p=0;p<w*h;p++)A[p]=d[p*4+3]>96;
  for(let p=0;p<w*h;p++){const q=p*4,X=p%w;if(A[p]){for(let z=0;z<3;z++)d[q+z]=Math.min(255,d[q+z]*1.22+6);d[q+3]=255}else if(X&&A[p-1]||X<w-1&&A[p+1]||p>=w&&A[p-w]||p<w*h-w&&A[p+w]){d[q]=8;d[q+1]=6;d[q+2]=6;d[q+3]=235}else d[q+3]=0}x.putImageData(I,0,0)};m.src=icon(i);Object.defineProperty(i,'im',{value:c,enumerable:false,configurable:true});return c}}
/* --- кулі здоров'я й мани: оправа, важка рідина, скло --- */
function d2Orbs(ring,glass,liq){const n=132,Li=cnr(n,n*2),lx=Li.getContext('2d');lx.drawImage(liq,0,0);const L=lx.getImageData(0,0,n,n*2).data,Q_={},mk=c=>{const o=cnv(n,n*2),im=new ImageData(n,n*2),q=hx(c);for(let i=0;i<L.length;i+=4){const l=L[i]/255,h=Math.max(0,l-.7)*200;for(let z=0;z<3;z++)im.data[i+z]=q[z]*(.22+l*1.25)+h;im.data[i+3]=255}o.getContext('2d').putImageData(im,0,0);return o},t=cnv(n,n),l=t.getContext('2d'),m=cnv(n,n),u=m.getContext('2d');u.arc(66,66,54,0,TAU);u.fill();
 globe=function(el,f,c,tm){if(el.width!=n)el.width=el.height=n;const x=el.getContext('2d'),G=Q_[c]||(Q_[c]=mk(c)),top=Math.round(12+(1-clamp(f,0,1))*108),s=tm*9%n|0;x.clearRect(0,0,n,n);x.fillStyle='#070505';x.beginPath();x.arc(66,66,55,0,TAU);x.fill();
  if(f>0){l.globalCompositeOperation='source-over';l.clearRect(0,0,n,n);l.drawImage(G,0,-s);if(s>n)l.drawImage(G,0,n*2-s);if(f<1)for(let X=10;X<122;X+=4){const y=top+Math.round(Math.sin(X*.09+tm*2)*1.6);l.clearRect(X,0,4,y);l.fillStyle='rgba(255,214,190,.5)';l.fillRect(X,y,4,1)}l.globalCompositeOperation='destination-in';l.drawImage(m,0,0);x.drawImage(t,0,0)}
  x.drawImage(glass,0,0);x.drawImage(ring,0,0)}}
/* --- фляги: повна видна знизу до рівня, над нею порожнє скло --- */
{const a=pots;pots=function(p){if(!D2.f)return a(p);for(const[i,v,m,on]of[['p1',p.fl,p.flm,P.heal>0],['p2',p.ml,p.mlm,P.hm>0]]){const e=$(i),c=e.firstChild,k=on?0:v+'/'+m;if(!k||e.d2k!==k){e.d2k=k;if(c.width!=56){c.width=56;c.height=80}const x=c.getContext('2d'),f=clamp(v/m,0,1),y=Math.round(20+(1-f)*56+(on?Math.sin(T*14)*2:0));x.clearRect(0,0,56,80);x.drawImage(D2.f[0],0,0);if(f>0){x.save();x.beginPath();x.rect(0,y,56,80-y);x.clip();x.drawImage(D2.f[i=='p1'?1:2],0,0);x.restore()}}
  setT(i+'n',Math.floor(v+.001));e.classList.toggle('off',v<1);e.classList.toggle('on',!!on)}}}
/* --- вміння й доля: знак вирізьблено з каменю чи металу, світло те саме, що в речей ---
   Форму дає GL (ті самі капсули), тож нове вміння одразу матиме такий вигляд. */
function d2Glyph(gl,c,n,rd){const o=cnr(n,n),x=o.getContext('2d'),im=new ImageData(n,n),d=im.data,k=48/n,C_=GL[gl](c).map(a=>[...a.slice(0,6),hx(a[6]),a[7]||0,a[8]?1:0]),H=new Float32Array(n*n).fill(-1),K=[],tint=hx(c),N=n*n;
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const X=(i+.5)*k,Y=48-(j+.5)*k,p=j*n+i;let h=-1,w=null;for(const a of C_){const ex=a[2]-a[0],ey=a[3]-a[1],t=clamp(((X-a[0])*ex+(Y-a[1])*ey)/(ex*ex+ey*ey+1e-6),0,1),r=(a[4]+(a[5]-a[4])*t)*1.06+.5,q=Math.hypot(X-a[0]-ex*t,Y-a[1]-ey*t);if(q<r){const z=Math.sqrt(r*r-q*q)*.86;if(z>h){h=z;w=a}}}H[p]=h;K[p]=w}
 const B=(i,j)=>{const u=hash(i*3+gl.length,j)*.5+vn(i*.16,j*.16,99,5)*1.6+vn(i*.42,j*.42,99,8)*.9;return u*.55},Z=(i,j)=>{i=clamp(i,0,n-1);j=clamp(j,0,n-1);const h=H[j*n+i];return h<0?B(i,j)*.5-1.2:h+B(i,j)*.42};
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const p=j*n+i,q=p*4,rx=(i+.5)/n*2-1,ry=(j+.5)/n*2-1,R=Math.hypot(rx,ry);if(rd&&R>1)continue;const w=K[p],gx=(Z(i+1,j)-Z(i-1,j))/(2*k),gy=(Z(i,j+1)-Z(i,j-1))/(2*k),L=1/Math.hypot(gx,gy,1),nx=-gx*L,ny=-gy*L,nz=L;let l=Math.max(0,-.52*nx-.62*ny+.58*nz),s=1;const h0=Z(i,j);for(let t=1;t<7;t++)if(Z(Math.round(i-t*.84),j-t)-h0-t*.9*k>0){s=.45;break}
  let c3,v;if(w){const M_=w[7],e=w[8],g=w[6],m=LUM(...g)*255;c3=g.map(z=>e?z*.92:(m+(z-m)*.62)*.8);const sp=Math.pow(Math.max(0,-.30*nx-.36*ny+.88*nz),M_?22:12);v=e?.72+l*.55:.16+l*1.12*s;const y=sp*(M_?150:58)*s;for(let z=0;z<3;z++)d[q+z]=c3[z]*v+y*(.6+.4*c3[z]/255)}
  else{v=(.20+l*.75*s)*(1.12-.55*R);for(let z=0;z<3;z++)d[q+z]=([66,60,56][z]*.86+tint[z]*.14)*v;let g=0;for(const a of C_)if(a[8])g+=Math.max(0,1-Math.hypot((i+.5)*k-(a[0]+a[2])/2,48-(j+.5)*k-(a[1]+a[3])/2)/15);if(g)for(let z=0;z<3;z++)d[q+z]+=tint[z]*Math.min(.30,g*.14)}
  // край плитки: тонка фаска
  if(!rd){const e=Math.min(i,j,n-1-i,n-1-j),a=(i<j)==(i<n-j)?i:0;if(e<1)for(let z=0;z<3;z++)d[q+z]=8;else if(e<3){const t=(i<3||j<3)&&i<n-3&&j<n-3?[150,140,122]:[58,52,46];for(let z=0;z<3;z++)d[q+z]=t[z]*(.8+hash(i,j)*.3)*(e<2?1:.62)}}
  d[q+3]=rd?255*clamp((1-R)*n/2,0,1):255}
 x.putImageData(im,0,0);return o}
{const S_={};sIcon=function(gl,c){const k=gl+c;return S_[k]||(S_[k]=d2Glyph(gl,c,56).toDataURL())}}
fIcon=function(id,sz){const N_=fTree(fcl())[id],k='d'+N_.c+id+'_'+sz;if(fImg[k])return fImg[k];const s=Object.keys(N_.s)[0],[gl,c]=N_.k==3?CEM[N_.c]:[FG_[s]||'fist',FCL[s]||'#c9a856'];return fImg[k]=d2Glyph(gl,c,sz,1)};
/* --- декорації, земля й стіни --- 
   D2O: малюнки замість OBJ; D2F: плитки землі за номером місцевості (g1 стежка); D2W: стіни. Головне меню малюється старими (d2M), його вигляд не чіпати. */
const D2O={},D2Ac=[],D2F={},D2T={},D2W={},D2S={};let d2M=0;/* D2Ac: декорації актів II-V, у кожного акту свої, бо імена повторюються */
const d2Ak=()=>S&&S.a?Math.min(4,S.a.n/3|0):0;
{const a=ob;ob=k=>{const q=d2M?0:D2Ac[d2Ak()],r=d2M?0:q&&q[k]||D2O[k];return r?r.c||(r.c=d2Cut(r)):a(k)}}
const d2Cut=({a,r:[x,y,w,h,dx,dy,W,H,oy]})=>{const c=cnv(W,H);c.getContext('2d').drawImage(a,x,y,w,h,dx,dy,w,h);c.oy=oy;return c};
function d2Prop(a,R){for(const k in R)k.startsWith('tsail')?GYF[k]=d2Cut({a,r:R[k]}):D2O[k]={a,r:R[k]}}
function d2Act(n,a,m){const o=D2Ac[n]={};for(const k in m){const[x,y,w,h,ox,oy]=m[k],R=Math.ceil(Math.max(-ox,ox+w))+1,up=1-oy;o[k]={a,r:[x,y,w,h,R+ox,1,R*2,up+Math.max(oy+h,2)+1,up]};if(!D2O[k])D2O[k]=o[k]}if(n==1)for(const i of[0,1,2,3])o['mir'+i+'x']=o['mir'+i]}
// аркуш 512 на 256: 16 на 16 клітинок без шва
const d2Tls=(m,wt)=>{const o=[];o.wet=[];for(let ty=0;ty<GP;ty++)for(let tx=0;tx<GP;tx++){const c=cnr(32,16),x=c.getContext('2d');x.beginPath();for(let y=0;y<16;y++){const h=y<8?y*2+2:(15-y)*2+2;x.rect(16-h,y,h*2,1)}x.clip();x.drawImage(m,tx*32,ty*16,32,16,0,0,32,16);o.push(c);const d=x.getImageData(10,5,12,6).data;let r=0,b=0;for(let i=0;i<d.length;i+=4){r+=d[i];b+=d[i+2]}o.wet.push(wt&&b>r*1.3)}return o};
const d2Wls=m=>{const c=(i,h)=>{const o=cnv(32,16+h);o.getContext('2d').drawImage(m,i*32,0,32,16+h,0,0,32,16+h);return o};return{w:[0,1,2,3].map(i=>c(i,WHT)),t:c(4,WHT),s:[5,6,7,8].map(i=>c(i,WLO))}};
// матеріали великих плям: на нових плитках вони ледь помітні, бо фактура вже намальована
const D2R={0:{a:[.80,.80,.80],b:[1.20,1.16,1.10],p:['leaf',[[92,62,36],[70,46,28],[108,82,48],[58,42,26]],.72],f:['root',[58,44,30],[92,74,50],0]},
 1:{a:[.80,.80,.82],b:[1.16,1.14,1.08],p:['moss',[[34,40,26],[62,68,42]],.74],f:['crack',[14,14,14],[96,96,90],0]},
 2:{a:[.80,.76,.76],b:[1.18,1.12,1.08],p:['blood',[[40,10,10],[70,16,16]],.76],f:['crack',[12,8,8],[110,92,80],0]}},
 D2D={0:{RCL:[[54,44,34],[24,20,17]],DTT:.10,RBG:null},1:{DTT:.10},2:{DTT:.08}},D2X={};
// решта актів: ті самі плями, жили й тріщини, але тихіші, бо земля вже має свою фактуру
const d2Mu=(c,k)=>{const l=c[0]*.3+c[1]*.59+c[2]*.11;return c.map(v=>Math.round((l+(v-l)*k)*.84))},d2Soft=R=>({a:R.a.map(v=>.84+(v-.7)*.22),b:R.b.map(v=>1+(v-1)*.36),p:[R.p[0],R.p[1].map(c=>d2Mu(c,.55)),R.p[2]+.07],f:[R.f[0],d2Mu(R.f[1],.6),d2Mu(R.f[2],.7),R.f[3]*.62]}),D2Z={16:'g',34:'g',18:'s'};
// меню й гра тримають кожне своє: матеріали, дрібниці, палітру
function d2Mn(on){if(on==d2M)return;d2M=on;for(const n in D2X){const q=D2X[n][on?0:1];RM[n]=q.RM;if(q.RCL)RCL[n]=q.RCL;if(q.RBG)RBG[n]=q.RBG;else delete RBG[n];if(DTT[n]&&q.DTT!=null&&!(n==0&&vFl))DTT[n][1]=q.DTT}if(on)d2Pal(0)}
function d2Gr(t,m){D2F[t]=m;delete D2T[t];for(const k in D2S)delete D2S[k];if(+t)delete SETS[t];t=D2Z[t]||t;if(!RM[t]||D2X[t])return;if(!D2R[t]){D2R[t]=d2Soft(RM[t]);if(DTT[t])D2D[t]={DTT:DTT[t][1]*.45}}const d=D2D[t]||{};D2X[t]=[{RM:RM[t],RCL:RCL[t],RBG:RBG[t],DTT:DTT[t]&&DTT[t][1]},{RM:D2R[t],RCL:d.RCL||RCL[t],RBG:d.RBG===null?null:RBG[t],DTT:d.DTT}];const w=d2M;d2M=1;d2Mn(0);if(w)d2Mn(1)}
const d2Fl=n=>D2T[n]||(D2T[n]=d2Tls(D2F[n],n==1||n==17)),d2Ic=k=>{const m=ob(k),c=cnr(m.width,m.height);c.getContext('2d').drawImage(m,0,0);icy(c);c.oy=m.oy;return c};
{const s0=scene;scene=function(t){if(d2M||!D2F[t]||t==0&&vFl)return s0(t);if(D2S[t])return D2S[t];const g_=(p,n)=>Array.from({length:n},(_,i)=>ob(p+i));let s;
 if(t<3){s={f:d2Fl(t),c:null,cd:null};if(t==2){s.c=carSet();s.cd=carDiag()}if(!t){s.f9=d2Fl('g1');s.tr=g_('d2tr',9);s.lo=g_('d2lo',4)}}
 else{// склад місцевості бере зі старої функції, а замість її землі й стін ставить нові
  const q=[t,'gr3','gr4','gr5'],o=q.map(k=>SETS[k]),F=floorSet,W=wallSet;for(const k of q)delete SETS[k];floorSet=n=>({stub:n});wallSet=()=>({w:[],s:[],t:cnr(2,2)});try{s={...s0(t)}}finally{floorSet=F;wallSet=W;q.forEach((k,i)=>{if(o[i])SETS[k]=o[i];else delete SETS[k]})}
  for(const k of['f','f1','f2','f3'])if(s[k])s[k]=D2F[s[k].stub]?d2Fl(s[k].stub):F(s[k].stub);if(s.tr3&&D2O.d2tr1){s.tr3=['d2tr1','d2tr3','d2tr0','d2tr5','d2tr4'].map(d2Ic);s.lo3=g_('d2lo',4).map((_,i)=>d2Ic('d2lo'+i))}}
 if(D2W[t])Object.assign(s,d2Wls(D2W[t]));return D2S[t]=s}}
{const a=dtMask;dtMask=function(im,k,...q){return a(im,D2F[+(''+k).split('_')[0]]&&!d2M&&!vFl?'d2'+k:k,...q)}}
{const a=drawTitle,b=drawMenu;drawTitle=function(t){d2Mn(1);try{return a(t)}finally{d2Mn(0)}};drawMenu=function(t){d2Mn(1);try{return b(t)}finally{d2Mn(0)}}}
// на новій землі світло не біліє серпанком: темнота лишається темною
const d2N=()=>S.tw==8?20:S.tw==7?(S.a.n>11?M.n:S.a.n>2?S.a.n:0):S.tw>2&&S.tw!=5?1:S.a.n>11?M.n:S.a.n,d2On=()=>!d2M&&!vFl&&S&&S.a&&M&&D2F[d2N()];{const a=hzA,b=glA;hzA=()=>d2On()?.10:a();glA=()=>d2On()?.75:b()}
// палітра гри має дрібніший крок: сітка крапок поверх картинки майже зникає, ціна кадру та сама. 0 стара (меню), 1 нова
let d2P=0;const d2P0=CR.map(r=>r.slice());
function d2Pal(z){if(z==d2P)return;d2P=z;const n=44,V_=Array.from({length:n+1},(_,i)=>Math.round(Math.pow(i/n,1.45)*255)),[R,G,B]=CRL;for(let r=0;r<16;r++)for(let v=0;v<256;v++){let c=d2P0[r][v];if(z){let i=0;while(i<n-1&&V_[i+1]<=v)i++;c=V_[i+1]>V_[i]&&(v-V_[i])/(V_[i+1]-V_[i])>(BY[r]+.5)/16?V_[i+1]:V_[i]}const k=r<<8|v;CR[r][v]=c;R[k]=c;G[k]=c<<8;B[k]=c<<16|0xff000000}
 if(GX){const l=new Uint8Array(4096);for(let r=0;r<16;r++)l.set(CR[r],r*256);const q=GX.G;q.activeTexture(q.TEXTURE1);q.texImage2D(q.TEXTURE_2D,0,q.LUMINANCE,256,16,0,q.LUMINANCE,q.UNSIGNED_BYTE,l)}}
{const a=crush;crush=function(){if(!d2M)d2Pal(D2F[0]&&!vFl?1:0);return a.apply(this,arguments)}}
// потоки землі вже мають старі матеріали: зупинити їх, гра сама створить нові
function rwOff2(){if(RW.k!=1||!RW.w)return;for(const w of RW.w)w.terminate();RW.w=null;RW.j.clear();RW.dn.length=0}
const d2New=()=>{rwOff2();if(typeof FLC=='object')FLC={m:null,c:new Map()}};
/* стежки таборів: там, де лежали латки ґрунту, тепер утоптана земля з м'яким краєм. Лише вигляд, на гру не впливає */
function d2Way(m){if(!m||m.lz||!m.flt||!D2F.g1||d2N())return m;const D=[0,1,2].map(i=>GYF['dirt'+i]).filter(Boolean),L=m.flt.filter(f=>D.includes(f.im));if(!L.length)return m;const z=new Uint8Array(N*N),mk=(x,y,r)=>{for(let b=-3;b<4;b++)for(let a=-3;a<4;a++){const X=(x|0)+a,Y=(y|0)+b;if(X>0&&Y>0&&X<N&&Y<N&&Math.hypot(X+.5-x,Y+.5-y)<r)z[Y*N+X]=9}};for(const f of L)mk(f.x,f.y,1.45);for(const o of m.obj)if(/^(npc|merch|stash|gate|cool|frnd)$/.test(o.k))mk(o.x,o.y+.4,o.k=='cool'?3.4:1.7);m.flt=m.flt.filter(f=>!D.includes(f.im));m.lz=z;return m}
{const a=enter;enter=function(){const r=a.apply(this,arguments);if(S&&S.a&&M)d2Way(M);return r}}
// аркуші інших актів ідуть разом із самим актом
const d2Get=(f,v)=>{const s=document.createElement('script');s.src='boss/d2'+f+'.js?r='+v;s.onerror=()=>D2G_.delete(f);document.head.append(s)},D2G_=new Set(),d2Aq=n=>{if(D2G_.has('a'+n))return;D2G_.add('a'+n);d2Get('a'+n,1)};
{const a=a2Load,b=a3Load,c=a4Load,d=a5Load;a2Load=function(f){d2Aq(2);return a(f)};a3Load=function(f){d2Aq(3);return b(f)};a4Load=function(f){d2Aq(4);return c(f)};a5Load=function(f){d2Aq(5);return d(f)}}
