// Краєвиди головного меню, малює сам себе в браузері: node tools/art/menu/bake.mjs (потрібні puppeteer-core і Chromium).
// 800x360 клітинок по 2 пікселі. Координати x від -320 до 1280: правий край завжди видно, лівий лише на широких екранах.
window.SCN=(()=>{const h2=(x,y,s=0)=>{let n=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s,982451653);n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
const ns=(x,y,s=0)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return(h2(i,j,s)*(1-a)+h2(i+1,j,s)*a)*(1-b)+(h2(i,j+1,s)*(1-a)+h2(i+1,j+1,s)*a)*b};
const fb=(x,y,s=0,o=4)=>{let v=0,a=.5,t=0;for(let k=0;k<o;k++){v+=ns(x,y,s+k)*a;t+=a;a*=.5;x*=2.03;y*=2.03}return v/t};
const B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],dth=(x,y)=>(B4[(y&3)*4+(x&3)]+.5)/16-.5,sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const X0=-320,Wd=1600,H=720,W=1280,Z=2,N=Wd/Z,M=H/Z;
const layer=()=>{const c=document.createElement('canvas');c.width=N;c.height=M;return c};
const qz=(c,i,j,q=13)=>{const d=dth(i,j)*q*.9;return[0,1,2].map(e=>Math.max(0,Math.min(255,Math.round((c[e]+d)/q)*q))).concat(c[3]??255)};
const cells=(c,x0,y0,w,h,fn)=>{const g=c.getContext('2d'),i0=Math.max(0,Math.round((x0-X0)/Z)),j0=Math.max(0,Math.round(y0/Z)),n=Math.min(N,Math.round((x0-X0+w)/Z))-i0,m=Math.min(M,Math.round((y0+h)/Z))-j0;const t=document.createElement('canvas');t.width=n;t.height=m;const q=t.getContext('2d'),d=q.createImageData(n,m);
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){const r=fn(X0+(i0+i)*Z+1,(j0+j)*Z+1,i0+i,j0+j);if(r){const p=(j*n+i)*4;d.data[p]=r[0];d.data[p+1]=r[1];d.data[p+2]=r[2];d.data[p+3]=r[3]??255}}q.putImageData(d,0,0);g.drawImage(t,i0,j0)};
const relief=(c,x0,y0,w,h,Hf,alb,L,amb,q)=>{const A=new Map(),at=(x,y)=>{const k=x*4096+y;let v=A.get(k);if(v===undefined){v=Hf(x,y);if(v==null)v=NaN;A.set(k,v)}return v};
 cells(c,x0,y0,w,h,(x,y,i,j)=>{const z=at(x,y);if(z!==z)return null;const f=v=>v!==v?z-6:v;let nx=(f(at(x-2,y))-f(at(x+2,y)))/4,ny=(f(at(x,y-2))-f(at(x,y+2)))/4;const l=Math.hypot(nx,ny,1);nx/=l;ny/=l;const nz=1/l,a=alb(x,y,z),r=[...amb];
  for(const p of L){let dx,dy,dz,t=1;if(p.d)[dx,dy,dz]=p.d;else{dx=p.x-x;dy=p.y-y;dz=p.z-z;const d=Math.hypot(dx,dy,dz);dx/=d;dy/=d;dz/=d;t=1/(1+(d/p.r)*(d/p.r))}const k=Math.max(0,nx*dx+ny*dy+nz*dz)*t;r[0]+=p.c[0]*k;r[1]+=p.c[1]*k;r[2]+=p.c[2]*k}
  return qz([a[0]*r[0],a[1]*r[1],a[2]*r[2],255],i,j,q)})};
const hz=H*.60;
/* замок: [x, ширина, висота, вид] 0 мур із зубцями, 1 шпиль, 2 вежа */
const cas=[];{let x=690;for(const[w,h,k]of[[20,58,1],[34,18,0],[26,74,2],[38,30,0],[24,120,1],[16,86,0],[36,176,2],[14,92,0],[24,132,1],[46,34,0],[26,96,2],[40,16,0],[20,66,1]]){cas.push([x,w,h,k]);x+=w}}
const mt=x=>hz-26-(fb(x/150,1,21,5)-.32)*120-sm(520,760,x)*sm(1120,900,x)*34,topOf=(a,w,h)=>mt(a+w/2)+24-h;
const inCas=(x,y)=>{for(let q=0;q<cas.length;q++){const[a,w,h,k]=cas[q];if(x<a-3||x>=a+w+3)continue;const t=topOf(a,w,h);let s=x>=a&&x<a+w&&y>t;if(k==0&&y>t-6&&y<=t&&x>=a&&x<a+w)s=((x-a)/7|0)%2==0;if(k==1)s=s||y>t-40&&y<=t&&Math.abs(x-a-w/2)<(y-t+40)*(w/2+4)/40;if(k==2)s=s||(y>t-7&&y<=t&&(((x-a+3)/7|0)%2==0))||(y>t&&y<t+9);
 if(s)return{q,wi:h2((x-a)/9|0,(y-t)/15|0,a)>.93&&((x-a)%9)>3&&((x-a)%9)<7&&((y-t)%15)>4&&((y-t)%15)<12,a,w,t}}return null};
/* меч у купі черепів */
const cx=1078,sl=y=>cx+(y-H*.55)*-.10,top=74,gy=H*.285,tip=H-60;
const sword=(x0,y)=>{const x=x0-sl(y),a=Math.abs(x);if(y>gy+12&&y<tip+30){const w=25-(y-gy)/(tip-gy)*8,nick=fb(y/9,x>0?1:2,61,2)>.66?3:0;if(a<w-nick)return 14*(1-a/w)*1.5+(a<5?-3+a*.6:0)+fb(x/3,y/40,62,2)*1.6;return null}
 if(y>gy-17&&y<=gy+14){const b=8+(a/112)*7+Math.sin(a/9)*1.2,yy=y-gy+a*a*.0014-2;if(a<112&&Math.abs(yy)<b)return 24*Math.sqrt(1-(yy/b)**2)+Math.max(0,1-a/22)*8;if(a<20&&Math.abs(y-gy)<18)return 30}
 if(y>top+34&&y<=gy-8)return a<11?16*Math.sqrt(1-(a/11)**2)+Math.abs(((y+x*.7)%12)-6)*.7:null;const d=Math.hypot(x,(y-top-18)*1.05);return d<25?22*Math.sqrt(1-(d/25)**2)-(d<11?6-d*.2:0)+4:null};
const swA=(x0,y)=>{const x=x0-sl(y),a=Math.abs(x);if(y>gy+14){const r=fb(x/8,y/22,63,4),bl=sm(H*.52,H*.74,y+fb(x/6,y/30,64)*120);const c=r>.6?[96,64,46]:[112,110,118];return[c[0]*(1-bl*.35),c[1]*(1-bl*.75),c[2]*(1-bl*.75)]}if(y>top+36&&y<gy-12)return[74,40,28];return Math.hypot(x,(y-top-18)*1.05)<10?[190,24,28]:[122,92,48]};
const SK=[[1010,H-46,44],[1112,H-60,48],[1190,H-30,46],[946,H-14,42],[1062,H-10,50],[1154,H+6,48],[1250,H-6,46],[1236,H-66,34],[912,H+20,34]];
const skulls=(c,L,amb)=>{for(const[sx,sy,r]of SK){const an=(h2(sx,1,71)-.5)*.7,co=Math.cos(an),n=Math.sin(an),f=(x,y)=>[((x-sx)*co+(y-sy)*n)/r,(-(x-sx)*n+(y-sy)*co)/r];
 const Hs=(x,y)=>{const[u,v]=f(x,y);const dm=1-(u*u+(v+.18)*(v+.18)*1.15),jaw=v>.1&&v<1.02&&Math.abs(u)<.60-(v-.1)*.10;let h=dm>0?Math.sqrt(dm)*r*.9:null;if(jaw)h=Math.max(h||0,r*.62*Math.sqrt(Math.max(0,1-(u/.64)**2))+r*.12);if(h==null)return null;
  for(const s of[-1,1]){const e=Math.hypot((u-s*.36)/.27,(v-.16)/.25);if(e<1)h-=r*.55*Math.sqrt(1-e*e);else if(e<1.35)h+=r*.05}if(Math.abs(u)<.11*(v-.34)/.22&&v>.34&&v<.58)h-=r*.3;if(v>.70){if(Math.abs((((u+2)*7.2)%1)-.5)>.36)h-=r*.09;if(Math.abs(v-.86)<.025)h-=r*.16}return h+fb(x/5,y/5,72,3)*2.4};
 relief(c,Math.round((sx-r-6)/2)*2,Math.round((sy-r*1.3)/2)*2,Math.round(r+6)*2,Math.round(r*1.25)*2,Hs,(x,y)=>{const[u,v]=f(x,y),t=fb(x/12,y/12,73);let k=1;for(const s of[-1,1])if(Math.hypot((u-s*.36)/.27,(v-.16)/.25)<.95)k=.25;if(Math.abs(u)<.1*(v-.34)/.22&&v>.34&&v<.58)k=.25;return[(128+t*50)*k,(108+t*40)*k,(80+t*30)*k]},L,amb)}};
const shade=(c,k=.62,col=[5,2,3])=>cells(c,X0,0,Wd,H,(x,y,i,j)=>{const u=(x-470)/560,v=(y-H*.72)/(H*.36);let a=Math.max(0,1-u*u-v*v)*k;a=Math.max(a,sm(330,-60,x)*.55*k/.62);a=Math.max(a,sm(H-70,H,y)*.4*k/.62);const q=Math.round((a+dth(i,j)*.1)*10)/10;return q>0?[...col,q*255]:null});
/* 1. палаюче поле */
const lava=(x,y)=>{const v=Math.max(0,(y-hz+16)/(H-hz+16)),p=1/(v*.8+.2),X=(x-W/2)*p/150,Y=p*3.4,wa=fb(X*1.1,Y*1.1,11,3)*2.2;let F1=9,F2=9,id=0;const px=X+wa*.55,py=Y+wa*.7,ci=Math.floor(px),cj=Math.floor(py);
 for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const d=Math.hypot(ci+a+h2(ci+a,cj+b,31)-px,cj+b+h2(ci+a,cj+b,32)-py);if(d<F1){F2=F1;F1=d;id=h2(ci+a,cj+b,33)}else if(d<F2)F2=d}
 return{v,px,py,id,e:F2-F1,wd:-.02+.17*sm(.40,.72,fb(X*.35,Y*.35,41,3)),gd:Math.exp(-(((x-820)/480)**2))*(1-v*.75)}};
const rock=x=>hz+4+(fb(x/46,2,81,4)-.5)*46*(1-Math.exp(-(((x-860)/210)**2))*.7);
const field=()=>{const c=layer(),l=layer();cells(c,X0,0,Wd,H,(x,y,i,j)=>{if(y<rock(x)){const u=(x-790)/520,v=(y-hz)/300,wx=fb(x/170,y/90,3,4)*90,s=fb((x+wx)/210,(y+wx*.6)/70,5,5),gl=Math.exp(-(u*u*2.2+v*v*2.6)),t=Math.max(0,gl*1.25+(s-.5)*1.15*(.32+gl));let r=[18+t*225+Math.max(0,t-.55)*130,7+t*56+Math.max(0,t-.5)*200,9+t*14+Math.max(0,t-.8)*70];
   const m=mt(x);if(y>m){const e=sm(m+34,m,y);r=[12+gl*36*e+8,4+gl*9*e+3,6+gl*4*e+3]}const k=y<hz-4&&inCas(x,y);if(k)r=k.wi?[255,168,60]:[17+gl*14,6+gl*4,8];return qz(r,i,j,12)}
  const o=lava(x,y),n=fb(o.px*5,o.py*5,51,4);let r;if(o.e<o.wd){const t=1-o.e/o.wd,f=(.35+o.gd*.75+o.v*.1)*(.55+.45*sm(0,.25,o.v));r=[170+t*85,34+t*150,8+t*50].map(z=>z*Math.min(1.05,f))}else{const b=.28+n*.62+o.id*.18,q=Math.exp(-(o.e-o.wd)*9);r=[(22+o.gd*46)*b+q*96*(.4+o.gd*.5),(14+o.gd*17)*b+q*22*(.35+o.gd*.5),(15+o.gd*10)*b+q*3]}
  const d=1-sm(.55,1,o.v)*.35;return qz(r.map(z=>z*d),i,j,12)});
 // окремо жар у тріщинах, щоб дихав
 cells(l,X0,hz-30,Wd,H-hz+30,(x,y,i,j)=>{if(y<rock(x)||x>860&&y>H-104)return null;const o=lava(x,y),q=Math.exp(-Math.max(0,o.e-o.wd)*8)*(o.wd>0?1:.25)*(.3+o.gd*.9)*(1-sm(.5,1,o.v)*.6);const a=Math.round((q+dth(i,j)*.14)*7)/7;return a>0?[255,104+a*60,24,Math.min(255,a*190)]:null});
 const L=[{x:820,y:hz+40,z:190,r:330,c:[3.0,1.15,.35]},{x:960,y:H+30,z:90,r:170,c:[2.4,.75,.2]},{d:[.45,-.7,.55],c:[.38,.40,.62]}];
 relief(c,cx-150,60,332,H-60,sword,swA,L,[.13,.09,.12]);skulls(c,L,[.10,.06,.07]);shade(c);return{c,l}};
/* 2. те саме поле після кінця: уламки висять у порожнечі */
const CH=[[690,808,-26,34,.7],[808,934,14,-34,1],[934,1056,38,30,.8]];   // шматки замку: від, до, зсув x, y, глибина скелі
const ruin=k=>{const c=layer(),[a,b,dx,dy,dp]=CH[k],m=(a+b)/2,hw=(b-a)/2+10,edge=(x,y)=>(fb(x/9,y/9,120+k,3)-.5)*26;
 cells(c,a-60+dx,60,b-a+130,560,(X,Y,i,j)=>{const x=X-dx,y=Y-dy,base=hz-30,s=x>a+edge(1,y)*.8&&x<b+edge(7,y)*.8&&y<base&&inCas(x,y);const rim=(x,y)=>inCas(x,y)&&y<base;
  if(s){if(s.wi)return qz([255,150,52],i,j,14);const l=!rim(x-3,y)||!rim(x,y-3),r=!rim(x+3,y);const n=fb(x/7,y/7,131,3);let q=[24+n*20,30+n*24,48+n*30];if(l)q=[92,128,190];else if(r)q=[96,48,30];if(((y-s.t)%11)<2)q=q.map(z=>z*.72);return qz(q,i,j,11)}
  const u=(x-m)/hw,d=(y-base+6)/(150*dp),lim=1-Math.pow(Math.max(0,d),.72)+(fb(x/15,y/22,140+k,3)-.5)*.62;if(d>-.06&&Math.abs(u)<lim*1.12){const n=fb(x/11,y/16,150,4),st=fb(x/5,y/26,151,3),e=(lim*1.12-Math.abs(u));let q=[34+n*44,34+n*42,46+n*50].map(z=>z*(.35+.8*st)*(1-d*.35));if(d<.05)q=[58+n*40,64+n*44,78+n*50];if(u<0&&e<.16)q=[70,100,156];const h=Math.abs(fb(x/20,y/13,152,3)-.5);if(h<.018&&d>.05&&d<.62)q=[232,96,26];else if(h<.05&&d>.05&&d<.62)q=[q[0]+46,q[1]+10,q[2]*.8];return qz(q,i,j,11)}return null});return c};
const after=()=>{const c=layer(),f=layer();const gx=560,gy2=360;
 cells(c,X0,0,Wd,H,(x,y,i,j)=>{const wx=fb(x/150,y/120,203,4)*140,s=fb((x+wx)/200,(y-wx*.5)/90,205,5),d=Math.hypot((x-gx-90)/520,(y-gy2)/230),gl=Math.exp(-d*d*1.5),t=Math.max(0,gl*.95+(s-.5)*1.25*(.25+gl));let r=[7+t*62+Math.max(0,t-.6)*300,10+t*88+Math.max(0,t-.55)*280,20+t*170+Math.max(0,t-.6)*170];const w=Math.exp(-(((x-940)/330)**2)-(((y-470)/190)**2))*(.5+s*.9);r=[r[0]+w*58,r[1]+w*12,r[2]-w*4];
  const st=h2(x>>1,y>>1,210);if(st>.9985&&t<.5)r=[150,175,215];
  // далекі скалки світу
  for(const[ax,ay,ar,sd]of[[250,250,26,1],[-120,330,44,2],[470,470,18,3],[620,150,15,4],[1190,330,30,5],[150,560,34,6],[700,600,30,7],[-230,150,24,8]]){const u=(x-ax)/ar,v=(y-ay)/ar,e=1-Math.hypot(u*.75,v>0?v*.8:v*2.1)+(fb(x/9,y/9,220+sd,3)-.5)*.9;if(e>0){const n=fb(x/6,y/9,221,3);r=e<.14&&v<.2?[86,118,176]:[16+n*30,20+n*32,34+n*42]}}
  return qz(r,i,j,11)});
 // уламок поля з мечем
 const ed=x=>H-92+(fb(x/30,4,230,4)-.5)*34+sm(960,850,x)*150;
 cells(f,800,H-160,480,160,(x,y,i,j)=>{const t=ed(x);if(y<t)return null;const n=fb(x/12,y/9,231,4);let q=[40+n*40,38+n*38,48+n*46].map(z=>z*(1-sm(t,H,y)*.4));if(y<t+5)q=[88,116,168];return qz(q,i,j,11)});
 const L=[{x:900,y:hz+10,z:170,r:240,c:[1.9,.72,.24]},{d:[-.62,-.5,.5],c:[.62,.84,1.3]},{d:[.5,-.7,.4],c:[.16,.2,.36]}];relief(f,cx-150,60,332,H-60,sword,swA,L,[.10,.11,.17]);skulls(f,L,[.07,.08,.13]);shade(c,.45,[3,4,9]);return{c,f,r:[0,1,2].map(ruin)}};
const fires=()=>[1,3,6,9].map(q=>{const[a,w,h]=cas[q];return[(a-X0)/2,(w)/2|0,(topOf(a,w,h)+4)/2,q]});
return{field,after,fires,CH}})();
