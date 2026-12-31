// Кат-сцени: картини, намальовані наперед (tools/art/cin, лежать у boss/c_*.js), живуть шарами.
// Кожна картина складається з місця, переднього плану й окремих світел (вогонь, вікна, очі), які мерехтять незалежно. Тряски немає.
const CIM={},cnAsk={},cnPic=(p,m)=>{const o={};let n=0;for(const k in m){if(k=='_'){o._=m._;continue}n++;const i=new Image();i.onload=i.onerror=()=>{if(!--n)CIM[p]=o};i.src=m[k];o[k]=i}};
const cnLoad=p=>{if(CIM[p]||cnAsk[p])return;cnAsk[p]=1;const s=document.createElement('script');s.src='boss/c_'+p+'.js?r='+CNR;s.onerror=()=>{s.remove();setTimeout(()=>cnAsk[p]=0,3000)};document.head.append(s)};
const CNR=5;// після перемальовування збільшити, щоб браузер не взяв старі картини
const CPK={intro:'intro'};// у якому файлі лежать картини показу
const CNP=['intro','a1','a2','a3','a4','fz'];// які файли вже намальовано
for(const[p,l]of Object.entries({a1:'a0 d0 a1 d1 a2 end',a2:'a3 a4 a5 a2end',a3:'a6 a6c a6t a6b a7 a8 a3f a3end',a4:'a9 a9b a10 a11 a4f a4end',fz:'fzk'}))if(CNP.includes(p))for(const i of l.split(' '))CPK[i]=p;
// картин у пам'яті лишається стільки, скільки треба зараз: чужий акт забуваємо
const cnKeep=p=>{for(const q in CIM)if(q!=p){delete CIM[q];cnAsk[q]=0}};
// мерехтіння вогню: нерівне, без різких спалахів
const cnFl=(t,s)=>.80+.11*Math.sin(t*7.3+s)+.07*Math.sin(t*12.7+s*2.3)+.05*Math.sin(t*3.1+s*5);
const CNN={};// запасні полотна
const cnMd=(W,H,c)=>W/H>1.9?c&&c[3]||.43:.5;// на широкому телефоні картина піднімається з-під тексту
// шар: m 'l' додає світло; p наскільки він ближчий за дальній план
function cnLay(x,W,H,i,c,p,a,l){if(!i||!i.width||a<=.004)return;const b=Math.max(W/640,H/360),z=b*(1+(c[2]-1)*p),X=320+(c[0]-320)*p,Y=180+(c[1]-180)*p;let ox=W/2-X*z,oy=H*cnMd(W,H,c)-Y*z;ox=clamp(ox,W-640*z,0);oy=clamp(oy,H-360*z,0);x.globalAlpha=Math.min(1,a);if(l)x.globalCompositeOperation='lighter';x.drawImage(i,ox,oy,640*z,360*z);x.globalCompositeOperation='source-over';x.globalAlpha=1;return[ox,oy,z]}
// рух: стовпчик із n кадрів прямокутника [x,y,ш,в] картини; дробовий номер кадру плавно перетікає в наступний
function cnAn(x,W,H,i,n,k,R,c,p,a,l,loop){if(!i||!i.width||a<=.004)return;const b=Math.max(W/640,H/360),z=b*(1+(c[2]-1)*p),ox=clamp(W/2-(320+(c[0]-320)*p)*z,W-640*z,0),oy=clamp(H*cnMd(W,H,c)-(180+(c[1]-180)*p)*z,H-360*z,0),h=i.height/n;k=loop?(k%n+n)%n:clamp(k,0,n-1);const f=GF.l>1?0:k-(k|0),q=(m,A)=>{if(A<=.004)return;x.globalAlpha=Math.min(1,A);x.drawImage(i,0,m*h,i.width,h,ox+R[0]*z,oy+R[1]*z,R[2]*z,R[3]*z)};if(GF.l>1)k=Math.round(k)%n;if(l)x.globalCompositeOperation='lighter';q(k|0,l?a*(1-f):a);if(f>0)q(((k|0)+1)%n,a*f);x.globalCompositeOperation='source-over';x.globalAlpha=1}
const cnSt=(u,T)=>{let i=0;while(i<T.length-1&&u>=T[i+1][0])i++;if(i==T.length-1)return T[i][1];const[a,b]=T[i],[c,d]=T[i+1];return u<a?b:mix(b,d,(u-a)/(c-a))};// ламана: час, кадр
const cnCam=(u,d,A,B)=>{const k=calm?1:uE(u,-.6,d+.6);return[mix(A[0],B[0],k),mix(A[1],B[1],k),mix(A[2],B[2],k),A[3]]};
// туман: безшовна смуга, що повільно пливе
function cnFog(x,W,H,I,t,y,h,v,a,c){if(GF.l>1||!I||!I.width||a<=0)return;const k='f'+c;let f=CNN[k];if(!f){f=CNN[k]=cnv(I.width,I.height);const q=f.getContext('2d');q.drawImage(I,0,0);q.globalCompositeOperation='source-in';q.fillStyle=c;q.fillRect(0,0,f.width,f.height)}const w=h*f.width/f.height,o=((t*v)%w+w)%w;x.globalAlpha=a;for(let X=-o;X<W;X+=w)x.drawImage(f,X,y,w+1,h);x.globalAlpha=1}
// порошинки, іскри, грудки: [скільки, колір, колір, вгору, вбік, розмір]
function cnDust(x,W,H,t,n,c1,c2,vy,vx,z,x0,x1,y0,y1){if(GF.l>1)n=n/3|0;else if(GF.l)n=n/2|0;for(let i=0;i<n;i++){const s=.5+hash(i,61),p=(t*s*.11+hash(i,62))%1,a=Math.sin(p*PI);x.globalAlpha=a*(.35+.6*hash(i,63));x.fillStyle=i%3?c1:c2;const q=hash(i,64)>.82?z+1:z;x.fillRect(mix(x0,x1,hash(i,65))*W+Math.sin(t*s+i)*5+vx*p|0,mix(y0,y1,hash(i,66))*H-vy*p|0,q,q)}x.globalAlpha=1}
// герой у картині: той самий, що в грі, лише пофарбований світлом сцени
function cnHero(x,k,an,i,d,X,Y,z,tint,rim){const f=frame(k,an,i,d);let c=CNN.h;if(!c||c.width<f.width||c.height<f.height)c=CNN.h=cnv(Math.max(f.width,120),Math.max(f.height,120));const q=c.getContext('2d');q.globalCompositeOperation='source-over';q.clearRect(0,0,c.width,c.height);q.drawImage(f,0,0);q.globalCompositeOperation='source-atop';q.fillStyle=tint;q.fillRect(0,0,f.width,f.height);x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.ellipse(X,Y,f.width*.2*z,f.width*.07*z,0,0,TAU);x.fill();x.imageSmoothingEnabled=false;x.drawImage(c,0,0,f.width,f.height,Math.round(X-f.width*z/2),Math.round(Y-f.oy*z),f.width*z,f.height*z);x.imageSmoothingEnabled=GF.l<2}
// пляма, що розростається з точки (гниль долиною, жар тріщинами): кроки готуються по одному за кадр, щоб нічого не завмирало
const CNR_N=18;function cnRot(I,key,ox,oy,sp){key=key||'rot';if(ox==null){ox=58;oy=78}let R=CNN[key];if(!R||R.I!=I){R=CNN[key]={l:[],n:null,I};const N=new Float32Array(320*180);for(let y=0;y<180;y++)for(let x=0;x<320;x++){const w=(a,s)=>{const X=x/a,Y=y/a,i=X|0,j=Y|0,u=X-i,v=Y-j,e=u*u*(3-2*u),f=v*v*(3-2*v);return mix(mix(hash(i+s,j),hash(i+1+s,j),e),mix(hash(i+s,j+1),hash(i+1+s,j+1),e),f)},dx=(x-ox)/320,dy=(y-oy)/180;N[y*320+x]=Math.sqrt(dx*dx*1.05+dy*dy*.8)*.92*(sp||1)+(w(34,3)-.5)*.34+(w(11,9)-.5)*.20+(w(4,5)-.5)*.10+.06}R.n=N}
 if(R.l.length<CNR_N){const k=R.l.length,e=(k+1)/CNR_N*1.22,m=cnv(320,180),q=m.getContext('2d'),d=q.createImageData(320,180);for(let i=0;i<57600;i++)d.data[i*4+3]=clamp((e-R.n[i])/.075,0,1)*255;q.putImageData(d,0,0);const c=cnv(640,360),y=c.getContext('2d');y.imageSmoothingEnabled=true;y.drawImage(m,0,0,640,360);y.globalCompositeOperation='source-in';y.drawImage(I,0,0,640,360);R.l.push(c)}return R.l}
// початок і кінець кожної картини гаснуть у чорне
const cnEnd=(x,W,H,u)=>{const w=CN&&CN.l[CN.i]&&CN.l[CN.i].w;if(!w||CN.id!='intro')return;const k=uE(u,w-.7,w-.05);if(k>0){x.globalAlpha=k;x.fillStyle='#000';x.fillRect(0,0,W,H);x.globalAlpha=1}};
const cnS=(p,f,P='intro')=>{const o=SCN[p];return{draw(x,W,H,u,t){const I=CIM[P];if(!I)return o&&o.draw?o.draw(x,W,H,u,t):(x.fillStyle='#000',x.fillRect(0,0,W,H),undefined);x.fillStyle='#000';x.fillRect(0,0,W,H);x.imageSmoothingEnabled=GF.l<2;const T=calm?0:t,k=S?S.p.cls:sel;f(x,W,H,u+(CN&&CN.u0||0),T,I,k,CN&&CN.rn||0,u);x.imageSmoothingEnabled=false;x.globalAlpha=1;cnEnd(x,W,H,u);return{z:0}}}};
for(const[k,f]of Object.entries({
 // бог на колінах: голова повільно хилиться, прапори тріпоче вітер, військо стоїть
 g1(x,W,H,u,t,I){const c=cnCam(u,8,[338,168,1.10],[322,176,1.03]);c[3]=.54;cnLay(x,W,H,I[1],c,1,1);cnAn(x,W,H,I['1h'],5,uE(u,1.4,6.4)*4,[205,0,265,205],c,1,1);cnFog(x,W,H,I.fg,t,H*.30,H*.42,14,.20,'#2a1c16');const n=[c[0]+(c[0]-322)*.5,c[1]+4,c[2]*1.02,c[3]],R=[0,84,640,276];cnAn(x,W,H,I['1n'],8,t*9,R,n,1.25,1,0,1);cnAn(x,W,H,I['1f'],8,t*9,R,n,1.25,cnFl(t,1),1,1);cnDust(x,W,H,t,40,'#ff9a40','#ffd890',H*.5,W*.14,1,.02,.55,.75,1.0)},
 // дух читає сувій, бог засинає: повіки опускаються, світло в очах гасне
 gs(x,W,H,u,t,I){const c=cnCam(u,8,[320,186,1.04],[276,172,1.17]),B=[140,30,200,280],C=[380,135,185,210],e=uE(u,2.4,6.4)*4,f=uE(u,.2,1.8)*cnFl(t*.6,2),g=.92+.08*Math.sin(t*1.3);c[3]=.5;cnLay(x,W,H,I[2],c,1,1);cnAn(x,W,H,I['2a'],5,e,B,c,1,1);cnAn(x,W,H,I['2b'],6,t*4.5,C,c,1,1,0,1);cnLay(x,W,H,I['2s'],c,1,f,1);cnLay(x,W,H,I['2e'],c,1,(1-uE(u,3.2,6.6))*g,1);cnAn(x,W,H,I['2as'],5,e,B,c,1,f,1);cnAn(x,W,H,I['2ae'],5,e,B,c,1,(1-uE(u,4.4,6.8))*g,1);cnAn(x,W,H,I['2bs'],6,t*4.5,C,c,1,f,1,1);cnDust(x,W,H,t,34,'#8a93a8','#ffe0a0',-H*.10,8,1,.1,.9,.1,.8);if(GF.l<2&&!calm)for(let i=0;i<18;i++){const p=(u*.42+hash(i,91))%1,o=c[2]*Math.max(W/640,H/360),X=W/2+(460-c[0])*o,Y=H*cnMd(W,H,c)+(240-c[1])*o,Z=W/2+(248-c[0])*o,q=H*cnMd(W,H,c)+(165-c[1])*o;if(u<1.6)break;x.globalAlpha=Math.sin(p*PI)*.9;x.fillStyle=i%3?'#ffc060':'#fff0c0';x.fillRect(mix(X,Z,p)+Math.sin(p*9+i)*5|0,mix(Y,q,p)-Math.sin(p*PI)*(14+hash(i,92)*30)+hash(i,93)*26|0,2,1)}},
 // хутір під рогами: трава хилиться, з димаря дим, хтось іде додому з ліхтарем
 g2(x,W,H,u,t,I){const c=cnCam(u,6.4,[296,184,1.08],[340,176,1.05]),o=cnLay(x,W,H,I[3],c,1,1),b=o[2];cnLay(x,W,H,I['3w'],c,1,.90+.10*Math.sin(t*2.1),1);if(GF.l<2)for(let i=0;i<26;i++){const s=i&1,p=(t*(.10+.03*hash(i,71))+hash(i,72))%1;x.globalAlpha=Math.sin(p*PI)*.20;x.fillStyle='#8d97ab';const r=(2+p*9)*b;x.beginPath();x.arc(o[0]+((s?209:113)+p*26+Math.sin(p*7+i)*3)*b,o[1]+((s?216:222)-p*46)*b,r,0,TAU);x.fill()}x.globalAlpha=1;
  {const p=u/6.4,X=o[0]+mix(372,292,p)*b,Y=o[1]+mix(287,262,p)*b,z=mix(.42,.32,p)*b,m=frame('merch','walk',(t*7|0)%8,1);x.globalAlpha=1;const w=m.width*z,h=m.height*z;cnHero(x,'merch','walk',(t*7|0)%8,1,X,Y,z,'rgba(6,8,16,.80)');x.globalCompositeOperation='lighter';x.globalAlpha=.55*cnFl(t,6);x.drawImage(glow(24,'#ffb050'),X-20*b*.8,Y-h*.45-14*b*.8,36*b*.8,28*b*.8);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.fillStyle='#ffe0a0';x.fillRect(X-3*b|0,Y-h*.42|0,Math.max(1,b|0),Math.max(1,b|0))}
  cnFog(x,W,H,I.fg,t,H*.44,H*.34,14,.24,'#8e9ab4');cnAn(x,W,H,I['3n'],8,t*4.5,[0,170,640,190],c,1.7,1,0,1)},
 // під землею: очі блимають у темряві шолома, спалахують, і гниль біжить корінням угору
 g3(x,W,H,u,t,I){const c=cnCam(u,6.6,[322,176,1.02],[322,158,1.20]),f=cnSt(u,[[0,0],[1.2,0],[1.4,1.6],[1.55,.3],[1.9,1.2],[2.5,5]]),R=[205,20,235,270];c[3]=.5;cnLay(x,W,H,I['4a'],c,1,1);cnLay(x,W,H,I['4f'],c,1,uP(f,2.5,5));cnAn(x,W,H,I['4m'],6,f,R,c,1,1);
  if(f==5&&u>2.9){const g=cnSt(u,[[2.9,2],[3.9,.4],[4.9,3.4],[6.6,2.6]]);cnAn(x,W,H,I['4g'],5,g,R,c,1,Math.min(1,(u-2.9)*4))}
  cnLay(x,W,H,I['4r'],c,1,uE(u,2.7,4.6)*(.82+.18*Math.sin(t*2.3)),1);cnFog(x,W,H,I.fg,t,H*.40,H*.56,12,.16,'#1c2a18');
  if(!calm&&GF.l<2)for(let i=0;i<34;i++){const s=1.2+hash(i,31)*2.2,p=u-s;if(p<0||p>1.5)continue;x.globalAlpha=1;x.fillStyle=i%3?'#1d150f':'#4a3826';const z=2+hash(i,32)*3|0;x.fillRect((.12+hash(i,33)*.76)*W+p*(hash(i,34)-.5)*20|0,H*hash(i,35)*.4+p*p*H*.7|0,z,z)}},
 // гниль повзе долиною
 g4(x,W,H,u,t,I){const c=cnCam(u,8.6,[330,186,1.12],[316,178,1.03]),o=cnLay(x,W,H,I[5],c,1,1);const L=cnRot(I['5d']),k=uP(u,1.1,7.2)*CNR_N,i=Math.min(L.length,k|0);if(i>0)cnLay(x,W,H,L[i-1],c,1,1);if(i<L.length&&k<CNR_N)cnLay(x,W,H,L[i],c,1,k-i);if(GF.l<2){const e=1-uE(u,4.8,6.4),b=o[2];for(let i=0;i<30&&e>0;i++){const p=(t*(.10+.03*hash(i,71))+hash(i,72))%1,s=i%3;x.globalAlpha=Math.sin(p*PI)*.16*e;x.fillStyle='#cfc0b0';x.beginPath();x.arc(o[0]+([484,520,560][s]-p*30+Math.sin(p*7+i)*3)*b,o[1]+([222,232,218][s]-p*44)*b,(1.5+p*7)*b,0,TAU);x.fill()}
   // птахи здіймаються з лісу, коли до нього доходить гниль
   x.fillStyle='#0c0a08';for(let i=0;i<16;i++){const p=(u-2.2-hash(i,41)*1.6)/4.2;if(p<0||p>1)continue;x.globalAlpha=Math.min(1,(1-p)*3);const X=o[0]+(150+hash(i,42)*130+p*(160+hash(i,43)*180))*b,Y=o[1]+(170-p*(120+hash(i,44)*70)+Math.sin(p*9+i)*6)*b,w=Math.sin(t*13+i*2)>0?1:-1;x.fillRect(X-2|0,Y+w|0,2,1);x.fillRect(X|0,Y|0,1,1);x.fillRect(X+1|0,Y+w|0,2,1)}x.globalAlpha=1}cnFog(x,W,H,I.fg,t,H*.02,H*.42,12,.18*uE(u,2,7),'#17160f')},
 // ритуал: слуги хитаються довкола ями, а від неї по живій луці розходиться гниль; дерева лишаються голі
 g5(x,W,H,u,t,I){const c=cnCam(u,8,[330,204,1.20],[320,180,1.02]),B=[150,95,365,205],o=cnLay(x,W,H,I[6],c,1,1),k=t*2.5,b=o[2],m=uE(u,1.5,3.2);cnAn(x,W,H,I['6a'],5,k,B,c,1,1,0,1);
  const L=cnRot(I['6d'],'g5',176,106,1.05),q=uP(u,1.2,6.2)*CNR_N,i=Math.min(L.length,q|0);if(i>0)cnLay(x,W,H,L[i-1],c,1,1);if(i<L.length&&q<CNR_N)cnLay(x,W,H,L[i],c,1,q-i);cnAn(x,W,H,I['6b'],5,k,B,c,1,m,0,1);
  cnLay(x,W,H,I['6l'],c,1,.10+.22*Math.max(0,Math.sin(t*2.5)),1);cnLay(x,W,H,I['6v'],c,1,uE(u,3,6)*(.75+.25*Math.sin(t*1.9)),1);cnFog(x,W,H,I.fg,t,H*.20,H*.44,14,.26*uE(u,2.4,6),'#20281a');
  // листя осипається, щойно гниль доходить до дерев
  if(!calm&&GF.l<2)for(let j=0;j<70;j++){const s=2.4+hash(j,81)*3,p=(u-s)/(1.6+hash(j,82));if(p<0||p>1)continue;const T=[[70,60],[195,75],[285,50],[375,70],[515,60],[600,80]][j%6];x.globalAlpha=1-p*p;x.fillStyle=['#3a4a1a','#5a4a1c','#2a2212'][j%3];x.fillRect(o[0]+(T[0]+(hash(j,83)-.5)*110+Math.sin(p*7+j)*8+p*14)*b|0,o[1]+(T[1]+(hash(j,84)-.5)*60+p*p*150)*b|0,2,1+j%2)}x.globalAlpha=1;
  cnDust(x,W,H,t,34,'#8ab43a','#e4ffa0',H*.5,6,1,.40,.66,.50,.72)},
 // ніж над тобою: замах і удар, перед самим вістрям темрява
 g6(x,W,H,u,t,I){const c=cnCam(u,7,[320,196,1.03],[320,170,1.12]),k=uE(u,3.2,5.6),B=[170,30,310,330],f=cnSt(u,[[0,0],[2.6,0],[3.8,1],[5.3,2],[5.42,3],[5.52,4],[5.61,5],[5.69,6],[5.78,7]]),b=cnFl(t,3),a=.25+.75*k;cnLay(x,W,H,I[7],c,1,1);cnAn(x,W,H,I['7a'],8,f,B,c,1,1);cnLay(x,W,H,I['7c'],c,1,b,1);cnLay(x,W,H,I['7p'],c,1,a,1);cnAn(x,W,H,I['7ac'],8,f,B,c,1,b,1);cnAn(x,W,H,I['7ap'],8,f,B,c,1,a,1);cnFog(x,W,H,I.fg,t,H*.02,H*.6,10,.13,'#9fb2cc');cnDust(x,W,H,t,26,'#a8b6cc','#eef4ff',-H*.14,6,1,.3,.7,.05,.6);const d=uE(u,5.72,5.95);if(d>0){x.globalAlpha=d;x.fillStyle='#000';x.fillRect(0,0,W,H);x.globalAlpha=1}},
 // ліс: герой підводиться серед тих, хто не встане; листя падає
 g7(x,W,H,u,t,I,k){const c=cnCam(u,9,[330,204,1.16],[322,184,1.04]),o=cnLay(x,W,H,I[8],c,1,1),b=o[2],f=(u-1.7)/3.5*32|0,up=f>31,w=u>6.6,z=Math.max(1,Math.round(b*1.02*4)/4);cnFog(x,W,H,I.fg,t,H*.36,H*.40,16,.22,'#93a6b8');cnHero(x,k,!up?'wake':w?'walk':'idle',!up?Math.max(0,f):w?(t*6|0)%8:(t*2.4|0)%4,w?6:up?[1,1,2,3,4,5][clamp((u-5.2)*4.3|0,0,5)]:1,o[0]+(338+(w?(u-6.6)*3:0))*b,o[1]+(252-(w?(u-6.6)*5:0))*b,z,'rgba(8,16,30,.52)');cnLay(x,W,H,I['8n'],c,1.5,1);cnDust(x,W,H,t,20,'#9fb4c4','#e4f0f4',-H*.12,10,1,.2,.85,.1,.7);if(!calm&&GF.l<2)for(let i=0;i<16;i++){const s=.05+.05*hash(i,81),p=(t*s+hash(i,82))%1,X=hash(i,83)*W+Math.sin(t*1.3+i*2)*16+p*30,q=Math.sin(t*3+i*1.7);x.globalAlpha=.9;x.fillStyle=i%3?'#2a1c10':'#5a3a1c';x.fillRect(X|0,p*H*1.05|0,1+Math.abs(q)*3|0,q>0?1:2)}},
 // дорога до нього: хмари пливуть, у них проступає тінь і розплющує очі
 v9(x,W,H,u,t,I,k){const c=cnCam(u,8.4,[322,196,1.12],[320,174,1.02]),_=c[3]=.60,o=cnLay(x,W,H,I[9],c,1,1),b=o[2],g=uE(u,2,5.4);cnFog(x,W,H,I.fg,t+40,H*-.08,H*.5,18,.30,'#1c0f12');cnLay(x,W,H,I['9g'],c,.94,g*(.86+.05*Math.sin(t*.9)));cnLay(x,W,H,I['9e'],c,.94,uE(u,4.8,5.6)*(.85+.15*Math.sin(t*2.2)),1);cnFog(x,W,H,I.fg,t,H*.10,H*.46,26,.26,'#3a1c18');const w=u<2.4,z=Math.max(1,Math.round(b*1.02*4)/4);cnHero(x,k,w?'walk':u>6.6?'cast':'idle',w?(t*7|0)%8:u>6.6?Math.min(4,(u-6.6)*6|0):(t*2.4|0)%4,6,o[0]+330*b,o[1]+(276-8*Math.min(1,u/2.4))*b,z,'rgba(26,10,8,.60)');cnAn(x,W,H,I['9n'],8,t*4,[120,190,160,170],c,1.35,1,0,1);cnDust(x,W,H,t,34,'#5a3a30','#ff9050',H*.2,W*.22,1,0,1,.2,.95)},
 // назва: світло повзе по літерах
 v8(x,W,H,u,t,I){const c=cnCam(u,3.6,[320,180,1.10],[320,180,1.02]);cnLay(x,W,H,I[0],c,1,uE(u,0,.6));cnLay(x,W,H,I['0r'],c,1,uE(u,.1,.9)*(.9+.1*Math.sin(t*2)),1);cnAn(x,W,H,I['0l'],6,uE(u,.2,3.0)*4.4,[0,40,640,320],c,1,uE(u,.2,.9),1);cnFog(x,W,H,I.fg,t,H*.5,H*.5,16,.16,'#5a1410')}
}))SCN[k]=cnS(k,f);
// --- сцени актів: b місце, l світла [картинка, 1 вогонь | 2 повільний подих | 3 серце | число], a рух [картинка, світло, кадрів, швидкість або хід(u,t), прямокутник, як мерехтить], n передній план [картинка, наскільки ближче],
// A і B звідки й куди їде камера за d секунд, f туман [верх, висота, швидкість, сила, колір], p порошинки, h герой, z домальовка
const cnHb=t=>{const p=(t*.92)%1;return Math.max(Math.exp(-p*9),.8*Math.exp(-Math.abs(p-.26)*11)*(p>.2?1:0))};// удар серця: два поштовхи
const cnK=(k,t)=>typeof k=='function'?k(t):k==1?cnFl(t,2):k==2?.78+.22*Math.sin(t*1.4):k==3?.45+.55*cnHb(t):k==null?1:k;
const cnG=o=>(x,W,H,u,t,I,k,n,w)=>{const c=cnCam(u,o.d||13,o.A,o.B),L=(q,a)=>typeof q[1]=='function'&&q[1].length>1?q[1](u,t,n,w):cnK(q[1],t),b=cnLay(x,W,H,I[o.b],c,1,1);if(!b)return;const E=[b[0],b[1],b[2]];
 if(o.m)cnLay(x,W,H,I[o.m[0]],c,1,o.m[1](u,t,n,w));// друге світло на тому самому місці
 for(const a of o.a||[]){const s=typeof a[3]=='function';let i=s?a[3](u,t,n,w):t*a[3];if(a[6])i=Math.floor(i);cnAn(x,W,H,I[a[0]],a[2],i,a[4],c,1,1,0,!s)}
 for(const q of o.l||[])cnLay(x,W,H,I[q[0]],c,1,L(q),1);
 for(const a of o.a||[])if(a[1]){const s=typeof a[3]=='function';let i=s?a[3](u,t,n,w):t*a[3];if(a[6])i=Math.floor(i);cnAn(x,W,H,I[a[1]],a[2],i,a[4],c,1,typeof a[5]=='function'&&a[5].length>1?a[5](u,t,n,w):cnK(a[5],t),1,!s)}
 if(o.f)for(const f of[].concat(o.f[0].length?o.f:[o.f]))cnFog(x,W,H,I.fg,t,H*f[0],H*f[1],f[2],f[3],f[4]);
 if(o.h&&k){const h=o.h,z=Math.max(1,Math.round(E[2]*h[2]*4)/4);cnHero(x,k,'idle',(t*2.4|0)%4,h[3],E[0]+h[0]*E[2],E[1]+h[1]*E[2],z,h[4])}
 if(o.z)o.z(x,W,H,u,t,I,E,n,w,c);
 for(const q of o.n||[])cnLay(x,W,H,I[q[0]],[c[0]+(c[0]-320)*.3,c[1],c[2]],q[1],1);
 if(o.p)for(const p of o.p)cnDust(x,W,H,t,p[0],p[1],p[2],H*p[3],W*p[4],p[5],p[6],p[7],p[8],p[9])};
const CNF=[0,0,640,360];
const CNA1={
 A0:{b:'a',l:[['ag',2]],a:[['aa',0,8,4.2,[150,45,355,230]]],n:[['an',1.5]],A:[306,190,1.10],B:[332,176,1.03],f:[.34,.40,13,.22,'#8c98a0'],p:[[22,'#8f9a98','#d8e0d8',-.10,.02,1,.1,.9,.1,.8]]},
 A1:{b:'b',a:[['ba',0,10,5,[272,132,90,84]]],n:[['bn',1.5]],A:[336,186,1.04],B:[314,176,1.14],f:[.40,.34,9,.20,'#d8c8a8'],p:[[26,'#e8d8a8','#fff4d0',.06,.03,1,.2,.9,.3,.8]]},
 A2:{b:'c',l:[['cl',1]],a:[['ca','cal',8,3.4,[100,85,460,275],1]],A:[320,196,1.12],B:[322,180,1.03],f:[.52,.36,11,.20,'#7f9a92'],p:[[24,'#8ab0a0','#d0f0dc',.12,.01,1,.2,.8,.4,.9]]},
 A3:{b:'d',l:[['dl',1]],a:[['da','dal',6,2.2,[60,195,520,165],1]],A:[322,176,1.03],B:[318,192,1.13],f:[.50,.34,7,.14,'#8fa09a'],p:[[14,'#9ab0a8','#d8ece0',.05,.01,1,.2,.8,.3,.8]]},
 A4:{b:'e',l:[['el',1]],a:[['ea','eal',6,3,[0,0,640,300],1]],A:[320,200,1.02],B:[320,150,1.17],f:[.56,.34,9,.16,'#6a7088'],p:[[24,'#9aa0b8','#e8e4d8',.05,.01,1,.3,.7,.2,.8]]},
 A5:{b:'f',a:[['fa',0,6,u=>uE(u,2.6,7.2)*5,[190,150,260,200]]],A:[320,214,1.16],B:[320,188,1.05],f:[.60,.30,8,.14,'#d8b890'],p:[[30,'#e8c890','#fff0d0',.08,.02,1,.3,.8,.2,.8]],
  // порох здіймається у світанкове проміння
  z(x,W,H,u,t,I,E){if(calm||GF.l>1)return;const n=GF.l?60:130;for(let i=0;i<n;i++){const s=2.7+hash(i,11)*4.4,p=(u-s)/(2.6+hash(i,12)*2.4);if(p<0||p>1)continue;const X=E[0]+(292+hash(i,13)*56+p*(18+hash(i,14)*84)+Math.sin(p*7+i)*6)*E[2],Y=E[1]+(300-hash(i,15)*96-p*(26+hash(i,16)*88))*E[2];x.globalAlpha=Math.sin(p*PI)*.9;x.fillStyle=i%4?'#d8b890':'#fff0c8';const q=hash(i,17)>.7?2:1;x.fillRect(X|0,Y|0,q,q)}x.globalAlpha=1}},
 A6:{b:'i',l:[['il',(u,t,n,w)=>uE(u,3.4,5.2)*(.85+.15*Math.sin(t*2))]],a:[['h',0,5,u=>uE(u,.5,3.4)*4,CNF]],A:[320,180,1.04],B:[320,176,1.16],p:[[26,'#d8a040','#fff0b0',.10,.01,1,.3,.7,.3,.8]]},
 A7:{b:'g',l:[['gl',3]],A:[320,186,1.02],B:[320,196,1.22],f:[.58,.32,8,.14,'#4a1420'],p:[[20,'#a02030','#ff8070',.10,.01,1,.35,.65,.4,.8]]},
 A8:{b:'j',l:[['jl',3]],a:[['ja','jal',4,(u,t)=>cnHb(t)*3,[170,60,390,300],3]],A:[320,196,1.02],B:[322,186,1.16],f:[.55,.38,12,.20,'#a8c8e8'],p:[[34,'#a8c8e8','#ffffff',-.16,.08,1,.0,1,.0,.8]]},
 A9:{b:'k',l:[['kl',2]],a:[['ka','kal',12,u=>{const p=u%6.4;return p<1.2?0:uP(p,1.2,3.6)*11},[60,20,500,340],2]],A:[318,190,1.12],B:[322,176,1.02],f:[.50,.44,10,.18,'#2a1c14'],p:[[20,'#c08040','#ffd890',-.12,.02,1,.2,.8,.1,.8]]}};
CNA1.A6.z=function(x,W,H,u,t,I,E,n,w,c){const k=uE(u,3.2,3.7);if(k>0)cnLay(x,W,H,I.i,c,1,k)};
// хід туди й назад по кадрах
const cnPP=(t,n)=>{const p=t%(2*n-2);return p<n?p:2*n-2-p};
const cnSn=(n,c)=>[n,'#c8d8ec','#ffffff',-.30,c||.10,1,0,1,-.05,.95];// сніг
const CNA2={
 B0:{b:'b0',l:[['b0l',(u,t)=>cnFl(t*1.6,3)]],a:[['b0a','b0al',6,3.4,[30,95,232,257],(u,t)=>cnFl(t*1.6,3)]],A:[250,214,1.20],B:[324,182,1.03],f:[[.40,.40,34,.30,'#c4d0de'],[.62,.36,60,.24,'#dfe8f2']],p:[cnSn(90,.30)]},
 B1:{b:'b1',l:[['b1l',1]],a:[['b1a','b1al',6,8,[285,195,160,110],1,1]],A:[318,182,1.03],B:[352,214,1.24],f:[.44,.34,20,.20,'#7f92ae'],p:[cnSn(60,.16)]},
 // корабель справді пливе
 B2:{b:'b2',A:[300,190,1.08],B:[336,184,1.05],f:[.50,.26,14,.18,'#e0d8d8'],p:[cnSn(16,.06)],z(x,W,H,u,t,I,E,n,w,c){const X=-46+Math.min(u,30)*5.2,y=Math.sin(t*1.1)*1.6,r=.018*Math.sin(t*.8),q=I._.b2s;if(GF.l<2)cnBit(x,W,H,I,'b2s',c,1,X,q[3]*.70-y,-r,.20,1,null,null,-.42);cnBit(x,W,H,I,'b2s',c,1,X,y,r,1);x.globalCompositeOperation='lighter';cnBit(x,W,H,I,'b2sl',c,1,X,y,r,cnFl(t,3));x.globalCompositeOperation='source-over';cnFog(x,W,H,I.fg,t+20,H*.52,H*.24,20,.22,'#e8e0dc')}},
 B3:{b:'b3',a:[['b3a',0,8,4.6,[245,70,195,215]]],A:[322,196,1.03],B:[326,170,1.20],f:[.52,.36,12,.24,'#a8b8cc'],p:[cnSn(50,.05)]},
 B4:{b:'b4',A:[326,168,1.18],B:[320,186,1.04],f:[.54,.36,6,.18,'#a8b8cc'],p:[[26,'#c8d8ec','#ffffff',-.07,.01,1,.05,.95,.0,.8]]},
 B5:{b:'b5',l:[['b5l',2]],A:[320,206,1.06],B:[320,170,1.12],f:[[.30,.42,70,.30,'#c8d4e2'],[.56,.40,110,.26,'#e0e8f0']],p:[cnSn(130,.45)]},
 B6:{b:'b6',l:[['b6l',2]],A:[320,172,1.12],B:[320,186,1.03],f:[.60,.30,6,.14,'#c8d4e2'],p:[[18,'#c8d8ec','#ffffff',-.05,.01,1,.05,.95,.1,.8]]},
 // за кригою тиснеться гниль: на другій репліці вона світиться дужче
 B7:{b:'b7',l:[['b7l',2],['b7m',(u,t,n,w)=>(n?.45+.75*uE(w,.2,2.4):.35)*(.82+.18*Math.sin(t*1.9))]],a:[['b7a','b7al',4,1.5,[120,60,350,275],2]],A:[320,186,1.03],B:[306,206,1.17],f:[.58,.34,8,.16,'#88b0d0'],p:[[30,'#a8d0f0','#ffffff',-.08,.01,1,.1,.9,.1,.8]],
  z(x,W,H,u,t,I,E,n,w,c){cnAn(x,W,H,I.b7am,4,t*1.5,[120,60,350,275],c,1,(n?.45+.75*uE(w,.2,2.4):.35)*(.82+.18*Math.sin(t*1.9)),1,1)}},
 // дух стоїть спиною, а коли говорить, обертається
 B8:{b:'b8',l:[['b8l',2],['b8m',(u,t,n)=>n?0:1]],A:[338,176,1.03],B:[262,204,1.20],f:[.46,.30,10,.18,'#7a4850'],
  z(x,W,H,u,t,I,E,n,w,c){const R=[95,185,205,175],k=n?uE(w,.1,1.7)*4:0;if(k<=0){cnAn(x,W,H,I.b8a,6,t*3.2,R,c,1,1,0,1);cnAn(x,W,H,I.b8al,6,t*3.2,R,c,1,.78+.22*Math.sin(t*1.4),1,1)}else{cnAn(x,W,H,I.b8t,5,k,R,c,1,1);cnAn(x,W,H,I.b8tl,5,k,R,c,1,.78+.22*Math.sin(t*1.4),1);cnAn(x,W,H,I.b8tm,5,k,R,c,1,.9+.1*Math.sin(t*2.3),1)}},p:[[12,'#a08090','#e0c0c0',.05,.02,1,.3,.9,.4,.8]]}};
const cnEm=(n,v)=>[n,'#ff8a30','#ffd890',v||.16,.04,1,.05,.95,.3,1];// жарини
const CNA3={
 C0:{b:'c0',l:[['c0l',2]],A:[404,190,1.18],B:[300,184,1.05],f:[.46,.30,12,.18,'#c8b8b8'],p:[cnEm(20),cnSn(12,.04)]},
 C1:{b:'c1',l:[['c1l',2]],A:[270,190,1.16],B:[378,180,1.12],f:[.46,.30,14,.18,'#d8a878'],p:[cnEm(26)]},
 C2:{b:'c2',l:[['c2l',2]],a:[['c2a','c2al',5,(u,t)=>cnPP(t*1.6,5),[180,60,420,202],2]],A:[320,190,1.04],B:[330,174,1.22],f:[.50,.34,12,.20,'#e09850'],p:[cnEm(46,.22)]},
 C3:{b:'c3',l:[['c3l',(u,t)=>(1-uE(u,3.4,6))*cnHb(t)*.4+.6*(1-uE(u,3.4,6))]],a:[['c3a','c3al',7,u=>cnSt(u,[[1.6,0],[6.6,6]]),[200,100,250,162],(u,t)=>1-uE(u,3.6,6.2)]],A:[320,190,1.04],B:[322,184,1.24],p:[[18,'#c87838','#ffd890',.08,.02,1,.2,.8,.3,.9]],
  z(x,W,H,u,t,I,E){if(calm)return;for(let i=0;i<34;i++){const s=5+hash(i,11)*3,p=(u-s)/1.6;if(p<0||p>1)continue;x.globalAlpha=1-p;x.fillStyle=i%3?'#241a14':'#4a3020';x.fillRect(E[0]+(270+hash(i,12)*120+p*14)*E[2]|0,E[1]+(175+hash(i,13)*24+p*p*90)*E[2]|0,2,i%2+1)}x.globalAlpha=1}},
 C4:{b:'c4',l:[['c4l',2],['c4m',1]],A:[250,214,1.22],B:[366,172,1.10],f:[.40,.30,12,.20,'#d8a060'],p:[cnEm(22)]},
 C5:{b:'c5',l:[['c5l',2]],a:[['c5a','c5al',6,u=>uE(u,1,5.2)*5,[60,0,520,300],2]],A:[320,180,1.03],B:[320,172,1.20],f:[.56,.34,10,.20,'#803818'],p:[cnEm(40,.20)]},
 // крижана дорога лягає крізь червоне
 C6:{b:'c4',l:[['c4l',(u,t)=>1-uE(u,2.2,4.6)],['c4m',1]],A:[330,196,1.08],B:[320,186,1.16],f:[.40,.30,12,.18,'#d8a060'],p:[cnEm(16),cnSn(16,.05)],
  z(x,W,H,u,t,I,E,n,w,c){const k=uE(u,1.4,4.6);if(k<=0)return;cnLay(x,W,H,I.c6,c,1,k);cnLay(x,W,H,I.c6l,c,1,k*(.78+.22*Math.sin(t*1.4)),1);cnLay(x,W,H,I.c6m,c,1,k*cnFl(t,2),1)}},
 C7:{b:'c7',l:[['c7l',1],['c7m',2]],a:[['c7a','c7al',6,3.2,[60,80,580,250],1]],A:[320,196,1.14],B:[326,186,1.03],f:[.46,.34,14,.18,'#b07048'],p:[cnEm(40,.22)],
  z(x,W,H,u,t,I,E,n,w,c){cnAn(x,W,H,I.c7am,6,t*3.2,[60,80,580,250],c,1,.78+.22*Math.sin(t*1.4),1,1)}},
 C8:{b:'c8',l:[['c8l',2],['c8m',2]],a:[['c8a',0,6,2.6,[255,150,195,210]]],A:[322,176,1.02],B:[336,204,1.20],f:[.52,.30,8,.14,'#b8c0a0'],p:[[20,'#c0d090','#f0ffc0',.06,.02,1,.2,.8,.3,.8]],
  z(x,W,H,u,t,I,E,n,w,c){cnAn(x,W,H,I.c8am,6,t*2.6,[255,150,195,210],c,1,.78+.22*Math.sin(t*1.4),1,1)}},
 // d: день над аванпостом темніє, птахи злітають
 C9:{b:'c9',l:[['c9l',1],['c9m',2]],a:[['c9a','c9al',6,8,[240,175,200,160],1,1]],A:[320,196,1.14],B:[320,184,1.03],f:[.52,.30,8,.12,'#c0c890'],p:[[26,'#d0d888','#fffcd0',.06,.02,1,.1,.9,.2,.8]]},
 CD:{b:'c9',l:[['c9l',1],['c9m',2]],a:[['c9a','c9al',6,8,[240,175,200,160],1,1]],A:[320,190,1.03],B:[320,176,1.12],
  z(x,W,H,u,t,I,E,n,w,c){const k=uE(u,1.2,5.4);x.globalAlpha=.80*k;x.fillStyle='#080a18';x.fillRect(0,0,W,H);x.globalAlpha=1;cnLay(x,W,H,I.c9l,c,1,k*cnFl(t,2)*.8,1);cnLay(x,W,H,I.c9m,c,1,k*.8,1);cnAn(x,W,H,I.c9al,6,t*5,[240,175,200,160],c,1,k*cnFl(t,2)*.8,1,1);if(calm)return;x.fillStyle='#06060a';for(let i=0;i<22;i++){const p=(u-1-hash(i,41)*2.4)/4;if(p<0||p>1)continue;const X=E[0]+(120+hash(i,42)*400+p*(hash(i,43)-.3)*320)*E[2],Y=E[1]+(130-p*(110+hash(i,44)*70)+Math.sin(p*9+i)*6)*E[2],q=Math.sin(t*13+i*2)>0?1:-1;x.fillRect(X-2|0,Y+q|0,2,1);x.fillRect(X|0,Y|0,1,1);x.fillRect(X+1|0,Y+q|0,2,1)}}},
 // корінь: жар біжить уздовж
 CA:{b:'ca',A:[230,190,1.20],B:[400,178,1.14],f:[.10,.40,8,.16,'#2a4038'],p:[cnEm(30,.10)],z(x,W,H,u,t,I,E,n,w,c){cnLay(x,W,H,I.cal,c,1,1,1);cnAn(x,W,H,I.caal,5,t*1.3,[0,60,580,275],c,1,1,1,1);cnLay(x,W,H,I.cam,c,1,.55+.45*Math.sin(t*.9),1);cnAn(x,W,H,I.caam,5,0,[0,60,580,275],c,1,.55+.45*Math.sin(t*.9),1)}},
 // той самий корінь, коли Полоза вбито: жар гасне
 CE:{b:'ca',A:[330,184,1.06],B:[318,180,1.14],f:[.10,.40,6,.16,'#2a4038'],p:[[16,'#706050','#b0a080',.04,.01,1,.1,.9,.3,.9]],z(x,W,H,u,t,I,E,n,w,c){const k=1-uE(u,1.2,6);cnLay(x,W,H,I.cal,c,1,k,1);cnAn(x,W,H,I.caal,5,t*(.4+1.0*k),[0,60,580,275],c,1,k,1,1);cnLay(x,W,H,I.cam,c,1,.35,1);cnAn(x,W,H,I.caam,5,0,[0,60,580,275],c,1,.35,1)}},
 // він повертає голову: спершу дивиться вбік, на другій репліці на тебе
 CB:{b:'cb',A:[320,190,1.02],B:[320,170,1.26],f:[.56,.44,10,.22,'#241c24'],p:[[14,'#806850','#d0c080',.05,.01,1,.2,.8,.3,.9]],z(x,W,H,u,t,I,E,n,w,c){const R=[100,0,460,310],k=n?uE(w,.5,3)*6:0;cnLay(x,W,H,I.cbl,c,1,1,1);cnAn(x,W,H,I.cba,7,k,R,c,1,1);cnAn(x,W,H,I.cbal,7,k,R,c,1,(n?.7+.5*uE(w,2,3.2):.5)*(.86+.14*Math.sin(t*2)),1)}},
 // вода сходить, хати виходять
 CC:{b:'cc',a:[['cca',0,6,u=>uE(u,.8,7)*5,[0,170,640,190]]],A:[318,196,1.10],B:[322,180,1.03],f:[.52,.30,10,.24,'#8a9078'],p:[[14,'#a0a080','#e0e0b0',.04,.02,1,.1,.9,.3,.8]]}};
const cnSd=n=>[n,'#c86848','#ffb090',.02,.55,1,-.2,.9,.25,1];// пісок за вітром
const CNA4={
 D0:{b:'d0',a:[['d0a',0,5,(u,t)=>cnPP(t*1.3,5),[365,15,197,180]]],n:[['d0f',1.55]],A:[296,196,1.05],B:[348,176,1.16],f:[[.46,.26,40,.22,'#a03828'],[.60,.30,70,.18,'#c05038']],p:[cnSd(60)]},
 // око розплющується, на другій репліці світло вже повне: стій у тіні каменя
 D1:{b:'d1',A:[306,176,1.03,.62],B:[300,190,1.16],p:[cnSd(46)],h:[362,304,1.0,6,'rgba(20,4,6,.62)'],f:[.56,.30,50,.16,'#c05038'],
  m:['de',(u,t,n)=>n?1:uE(u,2.2,3.8)],a:[['d1a',0,6,(u,t,n)=>n?5:cnSt(u,[[1.4,0],[1.9,1],[2.3,.5],[3.6,5]]),[90,0,260,212]]]},
 D2:{b:'d2',l:[['d2l',1]],a:[['d2a','d2al',6,8,[200,190,245,95],1,1]],A:[320,182,1.02],B:[322,212,1.30],f:[.56,.28,16,.16,'#702018'],p:[cnEm(24,.14)]},
 D3:{b:'d3',l:[['d3l',(u,t)=>(1-.72*uE(u,1,7))*cnFl(t*.5,2)]],a:[['d3a','d3al',6,3,[95,80,165,125],1]],A:[398,196,1.16],B:[300,182,1.04],f:[.50,.32,18,.20,'#703028'],p:[cnSd(26)]},
 D4:{b:'d4',a:[['d4a',0,5,(u,t)=>cnPP(t*2,5),[0,0,235,300]]],A:[300,196,1.12],B:[326,172,1.05],f:[.40,.40,20,.18,'#a05038'],p:[cnSd(20)]},
 D5:{b:'d5',a:[['d5a',0,7,5,[0,0,640,335]]],A:[322,172,1.04],B:[330,190,1.16],f:[.44,.40,60,.20,'#a05038'],p:[cnSd(50)]},
 D6:{b:'d6',l:[['d6l',2]],a:[['d6a','d6al',5,(u,t)=>cnPP(t*1.6,5),[125,140,185,175],2]],A:[320,176,1.03],B:[338,170,1.16],f:[.58,.28,22,.16,'#a04830'],p:[cnSd(26)]},
 // сторож кладе голову на лапи
 D7:{b:'d7',l:[['d7l',2]],a:[['d7a','d7al',5,(u,t)=>cnPP(t*1.1,5),[125,140,185,175],2]],A:[330,176,1.10],B:[264,214,1.24],f:[.58,.28,12,.14,'#a87860'],p:[cnSd(14)],
  z(x,W,H,u,t,I,E,n,w,c){const k=1-uE(u,.4,2.6);if(k>0){cnLay(x,W,H,I.d6,c,1,k);cnAn(x,W,H,I.d6a,5,0,[125,140,185,175],c,1,k)}}},
 D8:{b:'d8',l:[['d8l',1]],a:[['d8a','d8al',6,8,[200,190,245,95],1,1]],A:[320,206,1.18],B:[322,182,1.02],f:[.56,.26,10,.12,'#d8c0a8'],p:[[20,'#d8b898','#fff0d8',.05,.03,1,.1,.9,.3,.8]]},
 D9:{b:'d9',A:[330,186,1.06],B:[290,196,1.16],p:[cnEm(20,.10)],z(x,W,H,u,t,I,E,n,w,c){const q=n?1:uE(u,.8,3.2),k=n?5:cnSt(u,[[1,0],[1.6,1],[2,.6],[3.2,5]]),R=[140,80,280,260];if(q>0)cnLay(x,W,H,I.df,c,1,q);cnAn(x,W,H,I.d9a,6,k,R,c,1,1);cnLay(x,W,H,I.d9l,c,1,cnFl(t,2)*.8,1)}}};
for(const[p,o]of[['a1',CNA1],['a2',CNA2],['a3',CNA3],['a4',CNA4]])for(const k in o)SCN[k]=cnS(k,cnG(o[k]),p);
// --- чотири картини фіналу: ті самі місця й слова, тільки тепер вони справді розпадаються (boss/c_fz.js; перша лишає картину з boss/fin.js) ---
// шматок: картинка k на своєму місці, зсунута на dx dy, повернута на r навколо себе, збільшена в z
function cnBit(x,W,H,I,k,c,p,dx,dy,r,a,z,px,py,fl){const i=I[k],q=I._&&I._[k.replace(/l$/,'')];if(!i||!i.width||!q||a<=0)return;const b=Math.max(W/640,H/360),s=b*(1+(c[2]-1)*p),X=(px==null?q[0]+q[2]/2:px)+dx,Y=(py==null?q[1]+q[3]/2:py)+dy;x.globalAlpha=Math.min(1,a);x.setTransform(1,0,0,1,W/2+(X-320-(c[0]-320)*p)*s,H*cnMd(W,H,c)+(Y-180-(c[1]-180)*p)*s);if(r)x.rotate(r);if(fl)x.scale(1,fl);z=(z||1)*s;x.drawImage(i,-q[2]*z/2,-q[3]*z/2,q[2]*z,q[3]*z);x.setTransform(1,0,0,1,0,0);x.globalAlpha=1}
// каміння летить у безодню
function cnRck(x,W,H,t,n,v){if(GF.l>1)n=n/3|0;else if(GF.l)n=n/2|0;for(let j=0;j<n;j++){const z=.5+hash(j,7),y=((hash(j,5)*1.2+t*z*v)%1.2-.1)*H,a=((hash(j,6)+t*z*.008)%1)*W,w=(1+z*2.6)*Math.max(1,H/360)|0;x.fillStyle=j%3?'#1e1216':'#3c2624';x.fillRect(a|0,y|0,w+1,w);if(w>2){x.fillStyle='#8a5040';x.fillRect(a|0,y|0,w+1,1)}}}
const cnF1=SCN.k1;
const CNZ={
 k1(x,W,H,u,t,I,k){const c=cnCam(u,9,[300,164,1.14],[322,184,1.03]),o=cnLay(x,W,H,I.v1,c,1,1),b=o[2];
  // тріщини виповзають з-під тіла
  const L=cnRot(I.v1g,'k1',140,84,1.15),q=uP(u,.5,5.2)*CNR_N,i=Math.min(L.length,q|0),A=(.62+.22*Math.sin(t*2.6)+.12*Math.sin(t*7.1));if(i>0)cnLay(x,W,H,L[i-1],c,1,A,1);if(i<L.length&&q<CNR_N)cnLay(x,W,H,L[i],c,1,A*(q-i),1);
  cnFog(x,W,H,I.fg,t,H*.02,H*.46,10,.22,'#200c10');
  if(S){const z=Math.max(1,Math.round(b*1.6*4)/4);cnHero(x,k,'idle',(t*2.4|0)%4,3,o[0]+540*b,o[1]+262*b,z,'rgba(40,6,6,.30)')}
  cnFog(x,W,H,I.fg,t+30,H*.50,H*.42,22,.16,'#5a1c18');
  if(!calm&&GF.l<2)for(let j=0;j<46;j++){const s=1+hash(j,11)*4,p=((t*(.35+.3*hash(j,12))+hash(j,13))%1);if(u<s)continue;const a=hash(j,14)*TAU,r=30+hash(j,15)*230;x.globalAlpha=Math.sin(p*PI);x.fillStyle=j%3?'#ff7a3c':'#ffe0a0';x.fillRect(o[0]+(330+Math.cos(a)*r+Math.sin(p*6+j)*5)*b|0,o[1]+(224+Math.sin(a)*r*.42-p*60)*b|0,j%4?1:2,j%4?1:2)}x.globalAlpha=1},
 // плити табору розходяться, далекі провалюються першими; вогонь лишається до останку
 k2(x,W,H,u,t,I){const c=cnCam(u,11,[322,176,1.16],[316,186,1.02]);cnLay(x,W,H,I.v2,c,.5,1);cnFog(x,W,H,I.fg,t,H*-.05,H*.6,16,.30,'#7a2018');
  // плита: [коли рушає, куди x y, поворот]
  const M=[[6.2,4,16,.012],[4.6,26,34,.05],[2.6,-46,54,-.09],[1.8,62,60,.10],[1.0,8,120,.03],[3.4,-52,46,-.07],[3.9,60,40,.08]];
  for(const i of[4,2,3,1,0,5,6]){const m=M[i],k=Math.max(0,u-m[0]),e=1-Math.exp(-k*.55),f=Math.max(0,k-3)*Math.max(0,k-3)*(i?3.2:0),j=calm||k<=0||k>1.2?0:Math.sin(t*38)*.7*(1.2-k),w=Math.sin(t*.7+i*2)*1.4*Math.min(1,k),X=m[1]*e+j,Y=m[2]*e+w+f,r=m[3]*e+f*m[3]*.004;cnBit(x,W,H,I,'p'+i,c,1,X,Y,r,1);if(I['p'+i+'l']){x.globalCompositeOperation='lighter';cnBit(x,W,H,I,'p'+i+'l',c,1,X,Y,r,(i?1-Math.min(1,e*1.2):1)*cnFl(t,3));x.globalCompositeOperation='source-over'}}
  cnRck(x,W,H,t,26,.24);cnFog(x,W,H,I.fg,t+20,H*.60,H*.44,26,.24,'#a03020');cnDust(x,W,H,t,50,'#ff6a3c','#ffc890',H*.30,W*.03,1,0,1,.3,1)},
 // північ, ліс, пустеля: кожен шматок падає своїм шляхом
 k3(x,W,H,u,t,I){const c=cnCam(u,11,[320,176,1.03],[320,188,1.12]),s=(a,b)=>Math.sin(t*a+b);cnLay(x,W,H,I.v3,c,.5,1);cnFog(x,W,H,I.fg,t,H*.04,H*.6,18,.30,'#8a261c');
  cnBit(x,W,H,I,'s',c,.7,u*1.4,u*3+u*u*.55,.004*u,1);cnFog(x,W,H,I.fg,t+50,H*.10,H*.6,26,.16,'#7a2018');
  cnBit(x,W,H,I,'d',c,1,6+u*2.6+s(.6,1)*2,-14+u*4.5+u*u*.75+s(.8,0)*2,.03+u*.011,1);
  cnBit(x,W,H,I,'n',c,1.1,-8-u*2.8+s(.5,4)*2,-10+u*6+u*u*.9+s(.7,2)*2,-.03-u*.012,1);
  cnRck(x,W,H,t,30,.36);cnBit(x,W,H,I,'f',c,1.35,s(.6,3)*3,-52+u*5+u*u*.6+s(.9,5)*2,.02+s(.4,0)*.02+u*.006,1);
  cnFog(x,W,H,I.fg,t+20,H*.62,H*.42,30,.24,'#a03020');cnDust(x,W,H,t,60,'#ff6a3c','#ffc890',H*.36,W*.02,1,0,1,.2,1)},
 // останній камінь, а довкола далекі шматки один за одним тонуть у безодні
 k4(x,W,H,u,t,I){const c=cnCam(u,12,[320,206,1.14],[320,176,1.02]),s=(a,b)=>Math.sin(t*a+b);cnLay(x,W,H,I.v3,[640-c[0],c[1],c[2]],.4,1);cnFog(x,W,H,I.fg,t,H*.02,H*.6,14,.30,'#7a2018');
  for(const[k,X,Y,z,d,v]of[['s',330,96,.42,0,2.2],['d',528,112,.40,1.6,3.0],['n',112,104,.42,.6,2.6],['f',214,190,.40,3,2.0],['d',420,206,.22,4.4,2.4]]){const q=Math.max(0,u-d),y=q*v+q*q*.42;cnBit(x,W,H,I,k,c,.6,s(.5,X)*2,y+s(.7,X)*1.6,(X>320?1:-1)*(.02+q*.008),1-uP(y,120,210),z,X,Y)}
  cnFog(x,W,H,I.fg,t+44,H*.24,H*.52,22,.26,'#8a241a');cnRck(x,W,H,t,34,.30);
  cnBit(x,W,H,I,'t',c,1.3,0,4+u*.5,0,1);cnDust(x,W,H,t,60,'#ff6a3c','#ffc890',H*.34,W*.02,1,0,1,.2,1)}};
for(const k in CNZ)SCN[k]=cnS(k,CNZ[k],'fz');
// які картини стоять у якому показі; слова лишаються, як були
const CNU={a0:['A0'],d0:['A1'],a1:['A2'],d1:['A3'],a2:['A4'],end:['A5','A6','A7','A8','A9'],a3:['B0','B1'],a4:['B2','B3'],a5:['B4','B5'],a2end:['B6','B7','B7','B8','B8'],
 a6:['C0'],a6c:['C1','C2','C3','C4'],a6t:['C5','C6'],a6b:['C7','C8','C9','CA'],a7:['CC','C2'],a8:['C9','CA'],a3f:['CE','C9'],a3end:['CD','CB','CB'],
 a9:['D0','D1','D1'],a9b:['D2','D2','D2'],a10:['D3','D4'],a11:['D5','D6'],a4f:['D7','D8'],a4end:['D8','D9','D9']};
for(const k in CNU){const o=TALE[k];TALE[k]=()=>o().map((l,i)=>CIM[CPK[k]]?{...l,s:CNU[k][i]||l.s}:l)}
// назва намальована, тож напис поверх неї не потрібен
const slCn=slide;slide=function(){const m=CN.l[CN.i-1],e=CN.i&&m&&m.s==CN.l[CN.i].s;CN.u0=e?(CN.u0||0)+Math.min(CN.s,20):0;CN.rn=e?(CN.rn||0)+1:0;const r=slCn.apply(this,arguments);$('cine').classList.toggle('cp',!!(CN&&CN.id=='intro'&&CN.l[CN.i].c&&CIM.intro));return r};
// показ починається, коли картини вже тут; повільна мережа бачить чорне щонайбільше 9 секунд, далі старий малюнок
TALE.wait=()=>[{s:'wait',x:' '}];SCN.wait={draw(x,W,H){x.fillStyle='#000';x.fillRect(0,0,W,H)}};
const ciCn=cine;cine=function(id,cb){const p=CPK[id];if(!p||CIM[p])return ciCn(id,cb);cnLoad(p);ciCn('wait',cb);const me=CN,t0=performance.now(),h=setInterval(()=>{if(CN!==me){clearInterval(h);return}if(CIM[p]||performance.now()-t0>9e3){clearInterval(h);ciCn(id,cb)}else cnLoad(p)},80)};
const caCn=camp;camp=function(){cnLoad('intro');return caCn.apply(this,arguments)};
// картини свого акту тягнуться тихо під час гри
if(!self.BOT)setInterval(()=>{if(mode!='play'||!S||!S.a)return;if(A5()){if(S.tw==7&&CNP.includes('fz')){cnKeep('fz');cnLoad('fz')}return}const p=A4()?'a4':A3()?'a3':A2()?'a2':'a1';if(!CN)cnKeep(p);if(CNP.includes(p))cnLoad(p)},4000);
