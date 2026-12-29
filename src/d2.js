// Вигляд у дусі Diablo 2: речі, рами й камінь вікон, декорації першого табору. Усе своє, намальоване наперед у tools/art/d2 (pack.py складає аркуші boss/d2i.js, d2u.js, d2w.js).
// Поки аркуш не приїхав або не відкрився, гра показує старий малюнок.
root.style.setProperty('--stone0',root.style.getPropertyValue('--stone'));
const D2={i:null,u:null,w:null},D2C={};
const d2Img=s=>new Promise((ok,no)=>{const m=new Image();m.onload=()=>ok(m);m.onerror=no;m.src=s});
async function d2Load(k,o){try{
 if(k=='u'){for(const n of['stone','frame','boss'])root.style.setProperty('--d2-'+n,`url(${o[n]})`);root.style.setProperty('--stone','var(--d2-stone)');root.classList.add('d2');if(TCH)for(const[a,b]of[['--tcr','btn'],['--tcs','stick'],['--tck','knob']])root.style.setProperty(a,`url(${o[b]})`);
  const[r,g,l]=await Promise.all(['orb','glass','liq'].map(n=>d2Img(o[n])));d2Orbs(r,g,l);D2.u=1;return}
 const a=await d2Img(o.s);
 if(k=='i'){const m=await d2Img(o.m);D2.i={a,m,r:o.r};D2.f=[0,1,2].map(n=>{const[x,y,w,h]=o.r['flask'+n],c=cnv(w,h);c.getContext('2d').drawImage(a,x,y,w,h,0,0,w,h);return c});for(const q in ICG)delete ICG[q];if(S&&P&&(PL||PR))redraw()}
 if(k=='w'){D2.w={a,r:o.r,g:await d2Img(o.g)};d2World()}}catch(e){console.warn('d2',k,e&&e.message)}}
for(const f of['u','i']){const s=document.createElement('script');s.src='boss/d2'+f+'.js?r=1';document.head.append(s)}
/* --- речі --- */
const D2G={ruby:0,saph:1,emer:2,topa:3,amet:4,diam:5},D2A=[['#1c1510','#6a5640','#c8b490'],['#0c1440','#3a62c8','#c8dcff'],['#3a2606','#c89a28','#fff0b0'],['#2c0504','#b0281c','#ffb8a0'],['#062008','#2f9040','#c0f8c0']];
// яка комірка аркуша відповідає речі
const d2Key=i=>i.qr?'rew'+RWK.indexOf(i.qr):i.st&&i.sl=='ch'?'cre'+(i.st-1):i.w4?'w4'+CK.indexOf(i.c||S.p.cls):i.gem?GEM[i.k].ru!=null?'rune'+GEM[i.k].ru:i.k in D2G?'gem'+D2G[i.k]+(clamp(i.t||1,1,5)-1):null:i.sl=='ch'?'charm'+(i.h-1):i.sl=='ds'?null:(i.sl=='wp'||i.sl=='of'?KIT[i.c]&&KIT[i.c][i.sl]:i.sl)+(i.b||0);
// метал, позолота й камінь лежать у масці окремо: чарівна річ міняє відтінок металу, а не світиться
function d2Icon(i){if(!D2.i||!i)return null;const k=d2Key(i),R=k&&D2.i.r[k];if(!R)return null;const id=k+(i.gem||i.w4?'':(i.th||'')+(i.f||'')+(i.r||0));if(D2C[id])return D2C[id];
 const[x,y,w,h]=R,c=cnr(w,h),g_=c.getContext('2d');g_.drawImage(D2.i.a,x,y,w,h,0,0,w,h);if(!i.gem&&i.sl!='ch'&&!i.w4){const o=cnr(w,h),q=o.getContext('2d');q.drawImage(D2.i.m,x,y,w,h,0,0,w,h);const M_=q.getImageData(0,0,w,h).data,I=g_.getImageData(0,0,w,h),d=I.data,Z=i.th&&THM[i.th]?THM[i.th].c:null,F_=i.f?FAM[i.f].c:null,A=Z||D2A[i.r||0];
  for(let p=0;p<d.length;p+=4){if(!d[p+3])continue;const l=LUM(d[p],d[p+1],d[p+2]),m=M_[p]/224,au=M_[p+1]/224,ac=Math.min(1,M_[p+2]/224),mixTo=(C,L,k)=>{const t=RAMP(C,Math.min(1,L));for(let z=0;z<3;z++)d[p+z]+=(t[z]-d[p+z])*k};
   if(F_&&ac<.5)mixTo(F_,l*1.1,.34*(1-m*.3));if(Z){if(m>.1)mixTo(Z,l*1.05,.34*m);if(au>.1)mixTo(Z,l*1.1,.12*au);}if(ac>.1){const L=l*(Z?1.55:1.7);mixTo(A,L,.92*ac)}}g_.putImageData(I,0,0)}
 return D2C[id]=c.toDataURL()}
{const a=icon,b=bigIc;icon=function(i){return d2Icon(i)||a.apply(this,arguments)};bigIc=function(i){return d2Icon(i)||b.apply(this,arguments)}}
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
/* --- декорації й земля першого акту --- */
function d2World(){const W_=D2.w;for(const k in W_.r){const[x,y,w,h,oy]=W_.r[k],c=cnr(w,h);c.getContext('2d').drawImage(W_.a,x,y,w,h,0,0,w,h);c.oy=oy;c.top=0;OB[k]=c}
 // земля: два набори плиток, трава (0) і утоптана стежка (1)
 const gr=k=>{const o=[];o.wet=[];for(let ty=0;ty<GP;ty++)for(let tx=0;tx<GP;tx++){const c=cnr(32,16),x=c.getContext('2d');x.beginPath();for(let y=0;y<16;y++){const h=y<8?y*2+2:(15-y)*2+2;x.rect(16-h,y,h*2,1)}x.clip();x.drawImage(W_.g,tx*32,ty*16+k*256,32,16,0,0,32,16);o.push(c);o.wet.push(false)}return o};
 W_.f=[gr(0),gr(1)];for(const k in DTM)if(k[0]=='0')delete DTM[k];delete SETS[0];
 // плями, листя й корені поверх плиток: ледь помітні, щоб земля не рябіла
 Object.assign(RM[0],{a:[.80,.80,.80],b:[1.20,1.16,1.10],p:['leaf',[[92,62,36],[70,46,28],[108,82,48],[58,42,26]],.72],f:['root',[58,44,30],[92,74,50],0]});RCL[0]=[[54,44,34],[24,20,17]];
 DTT[0][1]=.10;delete RBG[0];d2Pal();W_.a=W_.g=null;rwOff2();if(typeof FLC=='object')FLC={m:null,c:new Map()}}
// на новій землі світло не біліє серпанком: темнота лишається темною
const d2On=()=>D2.w&&S&&S.a&&!S.a.n&&(!S.tw||S.tw==1);{const a=hzA,b=glA;hzA=()=>d2On()?.05:a();glA=()=>d2On()?.55:b()}
// палітра з дрібнішим кроком: сітка крапок поверх картинки майже зникає, ціна кадру та сама
function d2Pal(){const n=44,V_=Array.from({length:n+1},(_,i)=>Math.round(Math.pow(i/n,1.45)*255)),[R,G,B]=CRL;for(let r=0;r<16;r++)for(let v=0;v<256;v++){let i=0;while(i<n-1&&V_[i+1]<=v)i++;const c=V_[i+1]>V_[i]&&(v-V_[i])/(V_[i+1]-V_[i])>(BY[r]+.5)/16?V_[i+1]:V_[i],k=r<<8|v;CR[r][v]=c;R[k]=c;G[k]=c<<8;B[k]=c<<16|0xff000000}
 if(GX){const l=new Uint8Array(4096);for(let r=0;r<16;r++)l.set(CR[r],r*256);const q=GX.G;q.activeTexture(q.TEXTURE1);q.texImage2D(q.TEXTURE_2D,0,q.LUMINANCE,256,16,0,q.LUMINANCE,q.UNSIGNED_BYTE,l)}}
// потоки землі вже мають старі матеріали: зупинити їх, гра сама створить нові
function rwOff2(){if(RW.k!=1||!RW.w)return;for(const w of RW.w)w.terminate();RW.w=null;RW.j.clear();RW.dn.length=0}
{const s0=scene;scene=function(t){if(t||SETS[0]||!D2.w)return s0(t);const g_=(p,n)=>Array.from({length:n},(_,i)=>ob(p+i));return SETS[0]={f:D2.w.f[0],f9:D2.w.f[1],c:null,cd:null,tr:g_('d2tr',9),lo:g_('d2lo',4)}}}
// утоптані стежки табору: від багаття до людей, наметів і воріт. Лише вигляд, на гру не впливає
{const g0=genTown;genTown=function(){const m=g0.apply(this,arguments);if(S.tw!=1||S.a.n||!m||m.lz||m.n)return m;const z=new Uint8Array(N*N),C=56.5,mk=(x,y,r)=>{for(let b=-Math.ceil(r);b<=r+1;b++)for(let a=-Math.ceil(r);a<=r+1;a++){const X=(x|0)+a,Y=(y|0)+b;if(Math.hypot(X+.5-x,Y+.5-y)<r&&m.g[Y*N+X])z[Y*N+X]=9}},ln=(x,y,r)=>{const n=Math.ceil(Math.hypot(x-C,y-C)*2),w=hash(x*7|0,y*7|0)*TAU;for(let i=0;i<=n;i++){const t=i/n,o=Math.sin(t*PI)*1.3*Math.sin(w);mk(C+(x-C)*t+o,C+(y-C)*t-o,r+.3*Math.sin(t*9+w))}};
 mk(C,C,3.7);for(const o of m.obj)if(o.k=='npc'||o.k=='merch'||o.k=='stash'){ln(o.x,o.y+.6,1);mk(o.x,o.y+.4,1.5)}else if(o.k=='gate')ln(o.x,o.y+1,1.6);else if(o.k=='prop'&&/^(tent|forge|well)/.test(o.im))mk(o.x+(o.im=='tent2'?0:2),o.y+(o.im=='tent2'?2:0),1.3);m.lz=z;return m}}
