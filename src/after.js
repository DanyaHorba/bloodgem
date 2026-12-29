// Після кінця: асасін на горі без слів, холодний напис «Vesperith II», а в того, хто пройшов гру, інший краєвид у головному меню.
// Малюнки в boss/end.js (мальовано cold.py й asn.py): e0..e6 меню, c0 небо, cm гора, as вісім кадрів постаті. Вантажаться лише тоді, коли потрібні.
let AFI=null;function afPic(m){const p={};let n=0;for(const k in m){n++;const i=new Image();i.onload=()=>{if(!--n)AFI=p};i.src=m[k];p[k]=i}}
let TLI=null;function ttlPic(m){const p={};let n=3;for(const k in m){const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);p[k]=x.getImageData(0,0,i.width,i.height).data;p.W=i.width;p.H=i.height;if(!--n)TLI=p};i.src=m[k]}}
let afAsk=0;const afLoad=()=>{if(AFI||afAsk)return;afAsk=1;const s=document.createElement('script');s.src='boss/end.js';s.onerror=()=>{s.remove();setTimeout(()=>afAsk=0,4000)};document.head.append(s);if(!TLI){const z=document.createElement('script');z.src='boss/ttl.js';document.head.append(z)}};
// хоч один герой цього акаунта дійшов до кінця, старі збереження теж
const afDone=()=>Object.values(HR.h).some(h=>h&&h.p&&((h.p.acts||0)>4||h.a&&h.a.ft&&h.a.fin&&h.a.n==15));
const arFn=fzArt;fzArt=function(){arFn();afLoad()};
/* --- меню: уламки острова в порожнечі, біля згаслого вогню нікого --- */
const AFE=[['e6',262,152,.34,1.6],['e5',560,60,.27,2.2],['e4',30,140,.31,2.6],['e3',120,226,.23,3.4],['e2',500,106,.37,3.6],['e1',318,150,.21,3]];
function afMenu(t){const W=LW,H=LH,s=Math.max(W/640,H/360),l=GF.l,u=calm?0:t;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=false;g.save();g.translate(Math.round((W-640*s)/2),Math.round((H-360*s)/2));g.scale(s,s);g.drawImage(AFI.e0,0,0);
 for(const[k,x,y,w,d]of AFE){const i=AFI[k];g.drawImage(i,Math.round((x+Math.sin(u*w*.6+x)*d*.5)*s)/s,Math.round((y+Math.sin(u*w+y)*d)*s)/s)}
 // остання жарина ще дихає
 {const b=Math.sin(u*.21+150)*3,z=.35+.3*Math.sin(u*1.7)+.12*Math.sin(u*5.3);g.globalCompositeOperation='lighter';g.globalAlpha=clamp(z,.1,.8);g.drawImage(glow(24,'#ff7a30'),477-22,238+b-22,44,44);g.globalCompositeOperation='source-over';g.globalAlpha=clamp(z*1.3,.2,1);g.fillStyle='#ffb060';g.fillRect(476,238+b,2,1);g.fillRect(480,239+b,1,1)}
 // попіл світу повільно йде вгору
 for(let i=0;i<(l>1?14:l?28:54);i++){const a=hash(i,71),z=.4+a,x=((hash(i,72)*660+u*z*3.2+Math.sin(u*.5+i)*7)%660+660)%660-10,y=370-(hash(i,73)*380+u*z*5)%380;g.globalAlpha=.16+.42*a*(.6+.4*Math.sin(u*1.3+i));g.fillStyle=i%4?'#8fa6d0':'#d8e6ff';g.fillRect(x|0,y|0,a>.8?2:1,1)}
 g.restore();g.globalAlpha=1;cam=[0,0];crush();q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,tx.width,tx.height);cv.style.cursor='default'}
const dtAf=drawTitle;drawTitle=function(t){if(afDone()){afLoad();if(AFI){afMenu(t);return}}return dtAf(t)};
const AFP=[49,121,-35,-39,-12,52];// стопа в кадрі; руків'я й довжина леза від стопи
/* --- асасін: краєвид, камера відходить, на горі стоїть постать --- */
const AFT=[11.4,9.9];// скільки тривають сцена й напис
const AFL=[['e6',300,58,.34,1],['e3',262,196,.24,1.2],['e5',226,118,.42,1.2],['e5',18,44,.5,1.4],['e2',112,40,.50,1.6],['e4',168,148,.52,1.8],['e3',40,196,.62,2],['e1',-46,112,.60,2.2]];
SCN.k5={draw(x,W,H,u,t){x.fillStyle='#03050a';x.fillRect(0,0,W,H);const I=AFI;if(!I)return;const l=GF.l,e=clamp(u/7.2,0,1),k=e*e*(3-2*e),b=Math.max(W/640,H/360),s=b*mix(1.95,1.02,k)*(1+Math.max(0,u-8.4)*.012),X=mix(150,322,k)+Math.max(0,u-8.4)*4,Y=mix(140,182,k)-Math.max(0,u-8.4)*3,w=calm?0:u;
 const ox=clamp(W/2-X*s,W-640*s,0),oy=clamp(H/2-Y*s,H-360*s,0);x.save();x.translate(Math.round(ox),Math.round(oy));x.scale(s,s);x.imageSmoothingEnabled=false;x.drawImage(I.c0,0,0);const pp=v=>Math.round(v*s)/s;
 // що лишилося від світу; один шматок зривається просто на очах
 for(const[n,a,c,z,d]of AFL){const i=I[n],q=z,f=n=='e4'?Math.max(0,u-6.1):0,y=c+Math.sin(w*.5+a)*d+f*f*13;x.globalAlpha=(n=='e1'?.92:n=='e2'?.84:.74)*(1-clamp(f/4.2,0,1));x.drawImage(i,pp(a+(1-k)*z*16),pp(y),i.width*q,i.height*q)}x.globalAlpha=1;
 for(let j=0;j<(l>1?6:16);j++){const f=u-6.1-hash(j,81)*1.2;if(f<0||f>4)continue;x.globalAlpha=1-f/4;x.fillStyle='#2c3a52';x.fillRect(180+hash(j,82)*46+(hash(j,83)-.5)*f*16|0,186+f*f*(9+hash(j,84)*9)|0,1+hash(j,85)*3|0,2)}x.globalAlpha=1;
 x.drawImage(I.cm,0,110);
 // постать: плащ і стрічки на вітрі
 {const n=8,fw=I.as.width/n,fh=I.as.height,i=(calm?0:t*8.5|0)%n,fx_=428,fy=174;x.fillStyle='rgba(2,4,10,.5)';x.beginPath();x.ellipse(fx_+4,fy+1,26,5,0,0,TAU);x.fill();x.drawImage(I.as,i*fw,0,fw,fh,fx_-AFP[0],fy-AFP[1],fw,fh);
  // блиск біжить лезом
  const v=(u-8.7)/.55;if(v>0&&v<1){const a=fx_+AFP[2]+AFP[4]*v,c=fy+AFP[3]+AFP[5]*v;x.globalCompositeOperation='lighter';x.globalAlpha=Math.sin(v*PI);x.drawImage(glow(24,'#bfe4ff'),a-13,c-13,26,26);x.fillStyle='#fff';x.fillRect(a-5|0,c|0,11,1);x.fillRect(a|0,c-5|0,1,11);x.globalCompositeOperation='source-over';x.globalAlpha=1}}
 // сніг летить за вітром, ліворуч
 for(let j=0;j<(l>1?22:l?46:90);j++){const z=.4+hash(j,91)*1.1,a=660-(hash(j,92)*680+w*z*120)%680,c=((hash(j,93)*380+w*z*26+Math.sin(w*2+j)*4)%380+380)%380-10;x.globalAlpha=.22+.4*hash(j,94);x.fillStyle='#dcecff';x.fillRect(a|0,c|0,z>1.1?3:2,1)}
 x.globalAlpha=1;x.restore();const a=Math.max(1-u/1.5,(u-(AFT[0]-.12))*12);if(a>0){x.fillStyle=`rgba(0,0,0,${Math.min(1,a)})`;x.fillRect(0,0,W,H)}}};
SCN.k6={draw(x,W,H,u){x.fillStyle='#000';x.fillRect(0,0,W,H);iceLogo(u);if(calm)return;
 // завірюха: спершу рве зліва направо, тоді вщухає, і сніг тихо падає
 const n=GF.l>1?26:GF.l?60:110,s=W/640,g=clamp((u-1.5)/.5,0,1),e=clamp((u-3)/1.4,0,1),far=1500*(Math.min(u,3)-1.5)+Math.max(0,u-3)*60+700*(1-Math.pow(1-e,2)),end=clamp((9.5-u)/1.1,0,1);if(g<=0)return;
 for(let i=0;i<n;i++){const a=hash(i,101),z=.45+a*.8,X=((hash(i,102)*760+far*z)%760+760)%760-60,Y=((hash(i,103)*400+far*z*.13*(1-e)+u*z*(18+16*e)+Math.sin(u*1.4+i)*5)%400+400)%400-20,L=(1-e)*(10+16*a*a)*z*g,k=L>3?3:1;x.fillStyle=a>.6?'#dfeaf4':'#7f9bb8';for(let q=0;q<k;q++){x.globalAlpha=(.10+.42*a)*g*end*(1-q*.30);x.fillRect((X-q*L/3)*s|0,(Y-q*L*.10)*s|0,Math.max(1,L/3*s)|0,(a>.8||e>.9&&a>.6)&&s>1?2:1)}}x.globalAlpha=1}};
/* --- напис: залізна назва горить, як у меню, а холод зліва її вбиває. Полум'я замерзає на ходу, тоді обсипається --- */
// Літери мальовано ttl.py (boss/ttl.js): h гарячі, c замерзлі, t коли замерзає кожен піксель (255 = 2,4 с).
const ICC=document.createElement('canvas');ICC.id='ice';ICC.hidden=true;ICC.setAttribute('role','img');ICC.setAttribute('aria-label','Vesperith II');document.body.append(ICC);
let ICE=null;const ICT=1.9,ICB=4.7,ICZ=2,ICP=110;// холод рушає, крижане полум'я ламається, клітинка вогню, місце внизу для уламків
const ICF=[[34,6,4],[84,12,5],[146,28,6],[204,62,10],[240,116,22],[252,176,58],[255,226,140]],ICI=[[10,20,38],[26,46,74],[52,84,118],[94,132,164],[152,184,206],[214,230,240]];
function iceMake(){const I=TLI;if(!I)return;const W=I.W,H=I.H,k=devicePixelRatio||1,z0=Math.min(innerWidth*.93*k/W,innerHeight*.86*k/H),z=Math.max(1,z0<2.9?Math.floor(z0*2)/2:Math.floor(z0))/k;ICC.width=W;ICC.height=H+ICP;ICC.style.width=W*z+'px';ICC.style.height=(H+ICP)*z+'px';ICC.style.marginTop=ICP*z*.5+'px';
 const n=W/ICZ|0,m=H/ICZ|0,T=new Float32Array(W*H),CT=new Float32Array(n*m),src=[],g=ICC.getContext('2d');for(let p=0;p<W*H;p++)T[p]=ICT+I.t[p*4]/255*2.4;
 const A=(i,j)=>j<m&&I.h[(j*ICZ*W+i*ICZ)*4+3]>0;for(let j=0;j<m;j++)for(let i=0;i<n;i++){CT[j*n+i]=ICT+I.t[((j*ICZ+1)*W+i*ICZ)*4+2]/255*2.4;if(A(i,j)&&!A(i,j+1)&&(j>62||hash(i,j)<.6))src.push([i,j,j>62?1:.72])}
 const fc=document.createElement('canvas');fc.width=W;fc.height=H;ICE={g,W,H,n,m,T,CT,src,ht:new Float32Array(n*m),sm:new Float32Array(n*m),im:g.createImageData(W,H),mk:Uint8Array.from({length:W*H},(_,p)=>I.h[p*4+3]||I.c[p*4+3]||I.t[p*4+1]?1:0),ms:0,fc,fg:fc.getContext('2d'),t:0,u:0,ch:null,em:[],dr:[]}}
// вогонь: язики тягне вітром, а де вже холод, там клітинка лишається, як була
function iceSim(o,v){const{n,m,ht,CT}=o;o.t+=.045;const ig=clamp(v/.55,0,1),wd=.35*Math.sin(o.t*.7)+1.5*Math.pow(clamp((v-1.25)/.7,0,1),2);
 for(const[i,j,s]of o.src){const p=j*n+i;if(CT[p]<v)continue;const z=(.70+.34*Math.sin(i*.19+o.t*2.3)*Math.sin(i*.067-o.t*1.5)+Math.random()*.30)*ig*s;if(z>ht[p])ht[p]=Math.min(1.1,z)}
 for(let j=0;j<m-1;j++)for(let i=0;i<n;i++){const p=j*n+i;if(CT[p]<v)continue;const q=i+Math.round((Math.random()-.5)*2.2-wd*(.6+Math.random()*.8)),a=q<0||q>=n?0:ht[p-i+n+q],b=ht[p+n];ht[p]=Math.max(0,a*.62+b*.38-.007-Math.random()*.024)}}
// замерзле полум'я розбите на брили: кожна падає сама
function iceBreak(o){const{n,m,ht,W,H}=o,c=[],L=[];for(let k=0;k<4000&&c.length<(GF.l>1?34:74);k++){const i=Math.random()*n|0,j=Math.random()*m|0;if(ht[j*n+i]>.2)c.push([i,j])}
 const d=o.fg.getImageData(0,0,W,H).data;for(const[i,j]of c)L.push({x0:W,y0:H,x1:0,y1:0,p:[],X:i*ICZ,Y:j*ICZ});if(!L.length)return[];
 for(let y=0;y<H;y+=1)for(let x=0;x<W;x+=1){const p=(y*W+x)*4;if(!d[p+3])continue;let b=1e9,k=0;for(let q=0;q<c.length;q++){const a=L[q].X-x,e=(L[q].Y-y)*.62,D=a*a+e*e;if(D<b){b=D;k=q}}const l=L[k];l.p.push(x,y,p);if(x<l.x0)l.x0=x;if(x>l.x1)l.x1=x;if(y<l.y0)l.y0=y;if(y>l.y1)l.y1=y}
 return L.filter(l=>l.p.length>18).map((l,k)=>{const w=l.x1-l.x0+1,h=l.y1-l.y0+1,e=document.createElement('canvas');e.width=w;e.height=h;const x=e.getContext('2d'),i=x.createImageData(w,h);for(let a=0;a<l.p.length;a+=3){const q=((l.p[a+1]-l.y0)*w+l.p[a]-l.x0)*4,p=l.p[a+2];i.data[q]=d[p];i.data[q+1]=d[p+1];i.data[q+2]=d[p+2];i.data[q+3]=255}x.putImageData(i,0,0);
  return{e,x:l.x0+w/2,y:l.y0+h/2,s:hash(k,111)*.34+Math.abs(l.x0-150)/W*.5,v:(hash(k,112)-.5)*46,w:(hash(k,113)-.5)*5,z:-8-hash(k,114)*34}})}
function iceLogo(u){if(!ICE)iceMake();const o=ICE;if(!o)return;if(ICC.hidden)ICC.hidden=false;const v=calm?7:u,now=performance.now(),fall=v>ICB&&v<ICB+1.7;if(o.q&&now-o.q<Math.max(GF.l>1?80:fall?14:32,Math.min(110,o.ms*2.6)))return;o.q=now;
 const{g,W,H,n,m,T,CT,ht,sm}=o,I=TLI,d=o.im.data,hot=I.h,cold=I.c,lit=v<ICB;
 if(!calm&&v<4.2){let k=Math.min(4,Math.max(1,Math.round((v-o.u)/.04)));o.u=v;while(k--)iceSim(o,v);for(let j=1;j<m-1;j++)for(let i=1,p=j*n+1;i<n-1;i++,p++)sm[p]=(ht[p]*2+ht[p-1]+ht[p+1]+ht[p-n]+ht[p+n])/6}
 if(v<ICB+.2||v>7.9||!o.st){const ig=clamp(v/.6,0,1),fl=.88+.12*Math.sin(v*17)*Math.sin(v*7.3),D=new Uint32Array(d.buffer),mk=o.mk;o.st=v>=ICB+.2;
  for(let y=0,p=0;y<H;y++){const j=Math.min(m-1,y/ICZ|0);for(let x=0;x<W;x++,p++){if(!mk[p]&&sm[j*n+(x/ICZ|0)]<=.1){D[p]=0;continue}const q=p*4,e=v-T[p],c=j*n+(x/ICZ|0),h=sm[c],by=(x+y&1)*.35,fz=v>CT[c];let R=0,G=0,B=0,A=0;
    if(e>0){if(cold[q+3]){A=255;R=cold[q];G=cold[q+1];B=cold[q+2];if(e<.12){const k=1-e/.12;R+=(236-R)*k;G+=(246-G)*k;B+=(252-B)*k}}
     else if(e<.2&&I.t[q+1]){const k=(1-e/.2)*I.t[q+1]/255*(x>436?1:.6);R=160;G=204;B=230;A=255*k|0}}
    if(fz&&lit&&!(e>0&&cold[q+3])&&h>.15&&A<200&&!hot[q+3]){const a=sm[c+1]-sm[c-1],b=(sm[c+n]||0)-(sm[c-n]||0),z=ICI[clamp(1+h*1.7+(a*.9+b*.7)*9+by,0,5)|0];R=z[0];G=z[1];B=z[2];A=255}
    if(e<=0){if(hot[q+3]){A=255;const k=ig*fl*(.92+.55*Math.min(1,h));R=hot[q]*k;G=hot[q+1]*k;B=hot[q+2]*k;if(h>.5&&y>104){const z=ICF[Math.min(6,h*6.4+by|0)],w=Math.min(.8,(h-.5)*1.7)*clamp((y-104)/46,0,1);R+=(z[0]-R)*w;G+=(z[1]-G)*w;B+=(z[2]-B)*w}}
     else if(h>.10&&!fz){const z=ICF[Math.min(6,h*6.4+by|0)];R=z[0];G=z[1];B=z[2];A=255}}
    if(v>8.1&&A){const k=Math.ceil(clamp((8.35+x/W*.95-v)/.42,0,1)*5)/5;R*=k;G*=k;B*=k}
    d[q]=R;d[q+1]=G;d[q+2]=B;d[q+3]=A}}
  o.fg.putImageData(o.im,0,0);
  // мить перед зламом: лишаємо окремо полум'я, без літер
  if(v>4.3&&!o.ch&&!calm){const f=o.fg.getImageData(0,0,W,H),a=f.data;for(let p=3;p<a.length;p+=4)if(cold[p])a[p]=0;const k=o.fc;o.fc=document.createElement('canvas');o.fc.width=W;o.fc.height=H;o.fg=o.fc.getContext('2d');o.fg.putImageData(f,0,0);o.ch=iceBreak(o);o.fc=k;o.fg=k.getContext('2d')}}
 g.clearRect(0,0,W,H+ICP);g.imageSmoothingEnabled=false;
 if(fall&&o.ch)for(const c of o.ch){const e=v-ICB-c.s;g.save();if(e<=0)g.drawImage(c.e,Math.round(c.x-c.e.width/2),Math.round(c.y-c.e.height/2));else{const y=c.y+c.z*e+330*e*e;g.translate(Math.round(c.x+c.v*e),Math.round(y));g.rotate(c.w*e);g.globalAlpha=clamp((H+ICP-14-y)/70,0,1);g.drawImage(c.e,-c.e.width/2|0,-c.e.height/2|0)}g.restore()}
 g.drawImage(o.fc,0,0);o.ms+=(performance.now()-now-o.ms)*.2;if(calm)return;
 // друзки й сніговий пил від зламу
 if(fall&&o.ch){g.fillStyle='#c8dcea';for(let i=0;i<(GF.l>1?30:120);i++){const c=o.ch[i%Math.max(1,o.ch.length)];if(!c)break;const e=v-ICB-c.s;if(e<0||e>1.1)continue;g.globalAlpha=(1-e/1.1)*(.4+.6*hash(i,121));const s=hash(i,122)>.8?2:1;g.fillRect(c.x+(hash(i,123)-.5)*(20+e*110)|0,c.y+(hash(i,124)-.6)*(16+e*60)+190*e*e*hash(i,125)|0,s,s)}g.globalAlpha=1}
 // іскри, поки горить; їх теж зносить вітром
 if(v<3.2){if(v>.3&&o.em.length<40){const s=o.src[Math.random()*o.src.length|0];if(CT[s[1]*n+s[0]]>v)o.em.push([s[0]*ICZ,s[1]*ICZ,.5+Math.random(),1,Math.random()*7])}const w=2.6*Math.pow(clamp((v-1.25)/.7,0,1),2);o.em=o.em.filter(e=>{e[0]+=Math.sin(v*4+e[4])*.5+w*(1+e[2]);e[1]-=e[2]*1.5;e[3]-=.022;if(e[3]<=0)return false;g.fillStyle=e[3]>.55?'#ffc860':'#d8481a';g.fillRect(e[0]|0,e[1]|0,1,e[2]>1.1?2:1);return true})}
 // тиша: з шапок здуває сніжинки, з бурульки зривається крапля
 if(v>5.2&&v<8.4){if(o.dr.length<(GF.l>1?8:26)&&Math.random()<.5){const x=24+Math.random()*510|0;for(let y=20;y<130;y++)if(cold[(y*W+x)*4+3]){o.dr.push([x,y,.4+Math.random()*.8,1,Math.random()*7]);break}}o.dr=o.dr.filter(e=>{e[0]+=e[2]*1.1;e[1]+=.12+Math.sin(v*3+e[4])*.35;e[3]-=.016;if(e[3]<=0)return false;g.globalAlpha=e[3]*.8;g.fillStyle='#dce8f2';g.fillRect(e[0]|0,e[1]|0,1,1);return true});g.globalAlpha=1}}
const iceOff=()=>{ICC.hidden=true;ICE=null};addEventListener('resize',()=>{if(ICE)ICE=null});
/* --- музика: гул і струни наростають, серце б'є частіше, тоді тиша й удар --- */
trkA('cold',{b:60,n:8,ch:[[38,50,57,65]],mel:'. . . . . . . .',ar:'',pad:0,cho:0,mv:0,av:0});const msAf=mStep;mStep=function(c,o,k,i,t,hot){if(k!='cold')return msAf(c,o,k,i,t,hot)};
let AFM=null;const afHush=()=>{if(!AFM)return;const a=AFM;AFM=null;try{a.gain.cancelScheduledValues(0);a.gain.setTargetAtTime(0,AC.currentTime,.04);setTimeout(()=>a.disconnect(),400)}catch(e){}};
function afBus(v){afHush();if(!AC||AC.state!='running'||!MUS.vol||!MUS.bus)return null;const o=AC.createGain();o.gain.value=v;o.connect(MUS.bus.I);AFM=o;return o}
function afRise(){const o=afBus(2.6);if(!o)return;const c=AC,t=c.currentTime+.05,D=AFT[0]-.25,os=(ty,f0,f1,v0,v1,lp0,lp1,tr0,tr1)=>{const s=c.createOscillator(),a=c.createGain(),f=c.createBiquadFilter();s.type=ty;s.frequency.setValueAtTime(f0,t);s.frequency.exponentialRampToValueAtTime(f1,t+D);f.type='lowpass';f.frequency.setValueAtTime(lp0,t);f.frequency.exponentialRampToValueAtTime(lp1,t+D);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(v0,t+1.6);a.gain.exponentialRampToValueAtTime(v1,t+D);a.gain.setValueAtTime(0,t+D+.02);s.connect(f).connect(a);
   if(tr0){const L=c.createOscillator(),g=c.createGain(),z=c.createGain();L.frequency.setValueAtTime(tr0,t);L.frequency.linearRampToValueAtTime(tr1,t+D);g.gain.value=.42;z.gain.value=.58;L.connect(g).connect(z.gain);a.connect(z).connect(o);L.start(t);L.stop(t+D+.1)}else a.connect(o);s.start(t);s.stop(t+D+.1)};
 os('sawtooth',36.7,36.7,.10,.30,90,520);os('sawtooth',36.9,38.9,.06,.22,80,700);os('sawtooth',293.7,440,.004,.050,500,2600,5,13);os('sawtooth',311.1,466,.003,.046,500,2600,5.7,13.7);os('sawtooth',587,932,.0008,.028,900,4200,7,15);
 for(let u=.4,g=1.5;u<D-.1;u+=g,g=Math.max(.17,g*.86)){mDrum(c,o,t+u,.16+.40*u/D);mDrum(c,o,t+u+Math.min(.22,g*.36),.09+.22*u/D)}
 mChoir(c,o,t+3.4,50,4,.05);mChoir(c,o,t+6.4,57,D-6.4,.09);mChoir(c,o,t+7.6,63,D-7.6,.10)}
function afHit(){const o=afBus(2.8);if(!o)return;const c=AC,t=c.currentTime+.03,B=t+ICB;
 // горить: гуде й потріскує
 sN(c,o,t,2.6,.16,'lowpass',420,300);sN(c,o,t+.1,2.4,.05,'bandpass',900,700,1.2);sO(c,o,t,2.8,.16,'sine',48,42);for(let i=0;i<22;i++)sN(c,o,t+.2+hash(i,131)*2.2,.02+.03*hash(i,132),.05+.08*hash(i,133),'bandpass',1200+1800*hash(i,134),900,2);
 // вітер, і лід біжить літерами
 sN(c,o,t+1.3,1.0,.20,'bandpass',260,1500,1.4);sN(c,o,t+2.1,1.5,.18,'bandpass',1500,300,1.4);
 for(let i=0;i<46;i++){const u=ICT+Math.pow(i/46,.9)*1.25+hash(i,31)*.06;sN(c,o,t+u,.02+.05*hash(i,32),.06+.09*hash(i,33),'highpass',2400+3600*hash(i,34),5600)}
 // дві І виростають: стогін криги й глухий удар
 sO(c,o,t+3.0,.9,.22,'sawtooth',58,96);mDrum(c,o,t+3.05,.55);for(let i=0;i<18;i++)sN(c,o,t+3.05+hash(i,141)*.8,.05,.10,'highpass',1800+2600*hash(i,142),4200);mBell(c,o,t+3.75,86,.05);mBell(c,o,t+3.8,74,.05);
 // тиша, тріск, і все обсипається
 sN(c,o,B-.10,.05,.30,'highpass',2600,5200);mDrum(c,o,B,1);sO(c,o,B,2.6,.8,'sine',70,26);sN(c,o,B,1.2,.20,'bandpass',2400,500,.8);for(let i=0;i<30;i++)sN(c,o,B+.05+hash(i,151)*1.2,.03+.05*hash(i,152),.05+.09*hash(i,153),'highpass',3000+3800*hash(i,154),5200);
 mPad(c,o,B+.1,[26,38,45],4.9,.09);mChoir(c,o,B+.4,50,4.2,.09);mChoir(c,o,B+.6,53,4,.06);for(const[u,m]of[[1.2,81],[2,74],[3.1,69]])mBell(c,o,B+u,m,.04)}
/* --- місце в кінцівці: після картин --- */
const tkAf=TALE.fzk;TALE.fzk=()=>[...tkAf(),{s:'k5',x:''},{s:'k6',x:''}];// k0 додає results.js: він останній, після підсумків
const afS=()=>CN&&CN.id=='fzk'&&CN.l[CN.i]?CN.l[CN.i].s:'',afN=()=>({k5:1,k6:2})[afS()]||0,afQ=()=>afS()=='k0';
// k0: остання сцена гри, у повній тиші. Темрява, питання про Сєву однією ниткою, темрява, і в рамці Сєва без лиця. AQ: коли що з'являється й гасне
const AQ=[1.4,11,12.8,17.4,18.6];SCN.k0={draw(x,W,H){x.fillStyle='#000';x.fillRect(0,0,W,H)}};
// Письмо, яким ніхто не пише: одна нитка звивається змійкою, літери висять на ній, тож кожен другий рядок догори ногами. Літера: ламані «x,y», 0 це нитка
const AQG={'х':'0,0 5,10|5,0 0,11','т':'0,3 0,0 5,0 5,3|2.5,0 2.5,12','о':'2.5,0 5,5 2.5,10 0,5 2.5,0','с':'5,1.6 2.5,0 0,5 2.5,10 5,8.4','п':'0,10 0,0 5,0 5,11','р':'0,13 0,0 4,1 5,3.4 4,6 0,6.6','а':'0,10 2.5,0 5,10|1.1,6 3.9,6','в':'3.4,4.8 4.3,2.6 3.4,.4 0,0 0,10 4,9 5,7 3.4,4.8 0,4.5','д':'0,12.5 0,9.5 5.6,9.5 5.6,12.5|1,9.5 2.8,0 4.6,9.5','і':'1,0 1,1|1,3.4 1,10.4','к':'0,0 0,10|5,0 0,5 5,11.4','и':'0,0 0,10 5,0 5,10','й':'0,0 0,10 5,0 5,10|1,-3 2.5,-1.8 4,-3','є':'5,1.6 2.5,0 0,5 2.5,10 5,8.4|0,5 3.6,5','?':'0,2.4 1,0 4,.4 5,3 2.5,5.6 2.5,8|2.5,10 2.5,10.8','.':'1,9 1,9.4',
 w:'0,0 1.5,10 3,3 4.5,10 6,0',h:'0,0 0,11|0,5 5,5|5,0 5,10',o:'2.5,0 5,5 2.5,10 0,5 2.5,0',i:'1,0 1,1|1,3.4 1,10.4',s:'5,1.6 3,0 .4,2.6 4.7,7 2.6,10 0,8.4',e:'5,0 0,0 0,10 5,10|0,5 3.6,5',v:'0,0 2.5,11 5,0',a:'0,10 2.5,0 5,10|1.1,6 3.9,6',r:'0,10 0,0 4,1 5,3 4,5 0,5.4 5,11.4',l:'0,0 0,10 4.6,10',y:'0,0 2.5,5 5,0|2.5,5 2.5,12.5'};
const AQT=()=>vL('хто справді такий сєва?|справді сєва такий хто?|сєва хто? такий. справді.','who is sieva really?|is sieva really who?|sieva who? really is.');
const AQW=392,AQH=166,AQY=[14,92,112];
// усі пікселі нитки й літер у тому порядку, як їх пишуть
function aqMake(){const P=[],K=2.15,X0=26,X1=AQW-26;let hh=0;const dot=(x,y,r,c)=>P.push([Math.round(x),Math.round(y),r,c]),
 ln=(x0,y0,x1,y1,r)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));hh++;for(let i=0;i<=n;i++){const k=i/n,b=Math.sin(k*PI)*(hash(hh,7)-.5)*2.2;dot(mix(x0,x1,k)+b,mix(y0,y1,k)+b*.4,r&&k<.62+.3*hash(hh,9)?2:1,hash(hh,i>>2)<.16?1:0)}},
 wy=(l,x)=>AQY[l]+Math.sin(x*.021+l*2)*1.6;
 AQT().split('|').forEach((t,l)=>{const d=l==1?-1:1,w=[...t].map(c=>c==' '?4.4:c=='і'||c=='i'||c=='.'?3.6:c=='w'?8.2:7.2),W=w.reduce((a,b)=>a+b,0)*K,g=(X1-X0-W)/t.length;let x=d>0?X0:X1;
  [...t].forEach((c,i)=>{const s=w[i]*K+g,z=x;for(let q=0;q<s;q++)dot(z+d*q,wy(l,z+d*q),1,hash(z+q|0,l)<.3?1:0);if(AQG[c]){const h=1+(hash(i,l*9+3)-.4)*.16,a=(hash(i,l+40)-.5)*.10;for(const st of AQG[c].split('|')){const p=st.split(' ').map(v=>{const[u,o]=v.split(',').map(Number),X=(u+.8)*K+o*K*a,Y=o*K*h;return[z+d*X,wy(l,z+d*X)+d*Y]});for(let q=1;q<p.length;q++)ln(...p[q-1],...p[q],1)}}x+=d*s});
  // нитка повертає на наступний рядок
  if(l<2){const y0=wy(l,x),y1=wy(l+1,x),r=(y1-y0)/2,k=Math.min(18,r);for(let q=0,n=Math.ceil(r*3);q<=n;q++){const a=q/n*PI;dot(x+d*Math.sin(a)*k,y0+r-Math.cos(a)*r,1,q%7<2?1:0)}}
  else for(let q=0;q<34;q++)dot(x+Math.sin(q*.12)*3+q*.1,wy(l,x)+q*1.1,1,q>22||q%6<2?1:0)});return P}
const afqF=()=>{if(!vEyI){vEyI=new Image();vEyI.src=face('frsev')}return vEyF()||''};
function afqOff(){const e=$('afq');if(e)e.remove();$('cine').classList.remove('aq');document.body.classList.remove('caq')}
function afqTick(){let e=$('afq');if(!e){e=document.createElement('div');e.id='afq';e.innerHTML='<canvas role="img"></canvas><img alt="">';const c=e.firstChild;c.width=AQW;c.height=AQH;c.setAttribute('aria-label',AQT().replace(/\|/g,' '));e.P=aqMake();e.n=0;$('cine').append(e);$('cine').classList.add('aq');document.body.classList.add('caq')}
 const s=CN.s,f=(a,b)=>clamp(Math.min((s-a)/.8,(b-s)/.6),0,1),i=e.lastChild;if(!i.src||!i.naturalWidth){const u=afqF();if(u&&i.src!=u)i.src=u}{const n=calm?e.P.length:Math.min(e.P.length,Math.max(0,(s-AQ[0])/6.2*e.P.length|0));if(n>e.n){const x=e.firstChild.getContext('2d');for(let q=e.n;q<n;q++){const[a,b,r,c]=e.P[q];x.fillStyle=c?'#8f8468':'#ddd2b6';x.fillRect(a,b,r,r)}e.n=n}}e.firstChild.style.opacity=f(AQ[0]-.8,AQ[1]);i.style.opacity=f(AQ[2],AQ[3])}
const slAf=slide;slide=function(){const r=slAf.apply(this,arguments),n=afN();$('cine').classList.toggle('nt',!!n||afQ());if(afQ())afqTick();else afqOff();if(CN&&CN.id=='fzk'&&!CN.i)afqF();if(n!=2)iceOff();else iceMake();if(n==1)afRise();else if(n==2)afHit();else afHush();return r};
const ceAf=cEnd;cEnd=function(){// «Пропустити» веде до наступної частини: картини, асасін, напис, підсумки, Сєва
 if(CN&&CN.id=='fzk'&&CN.i<4){CN.i=4;slide();return}if(afN()==1){CN.i++;slide();return}if(afQ()&&CN.s<1.1)return;if(CN&&CN.id=='fzk'){afqOff();iceOff();afHush();$('cine').classList.remove('nt')}return ceAf.apply(this,arguments)};
$('cine').onclick=()=>cNext();const cnAf=cNext;cNext=function(){if(afQ()){const s=CN.s,k=AQ.findIndex(t=>s<t);if(s>1.1&&k>=0&&k<4&&!(k==1&&s<AQ[0]+2)&&!(k==3&&s<AQ[2]+1))CN.s=Math.max(s,AQ[k]-(k%2?.6:0));return}const n=afN();if(n&&CN.s<1.1)return;return cnAf.apply(this,arguments)};
const dcAf=drawCine;drawCine=function(dt){if(afQ()){if(CN.s>AQ[4]){cEnd();return}afqTick()}if(afN()&&(CN.s>AFT[afN()-1]||(afN()==1&&!AFI||afN()==2&&!TLI)&&CN.s>.4)){CN.t=99;cnAf();if(!CN)return}return dcAf(dt)};
const mwAf=mWant;mWant=function(){return mode=='cine'&&(afN()||afQ())?'cold':mwAf()};
/* --- адмін --- */
const tsAf=testP;testP=function(){tsAf();const box=$('mb');if(adT!='Акт V'||!box.querySelector('.adt'))return;const b=document.createElement('button');b.textContent=tr('Фінал: асасін');b.style.color='#a8dcff';b.onclick=()=>{SN.ui();fzArt();fzCine(()=>show('play'));const h=setInterval(()=>{if(!CN||CN.id!='fzk')return;if(!AFI)return;clearInterval(h);CN.i=4;slide()},120);setTimeout(()=>clearInterval(h),15e3)};box.append(b)};
if(mode=='menu'&&afDone())afLoad();
