// Після кінця: асасін на горі без слів, холодний напис «Vesperith II», а в того, хто пройшов гру, інший краєвид у головному меню.
// Малюнки в boss/end.js (мальовано cold.py й asn.py): e0..e6 меню, c0 небо, cm гора, as вісім кадрів постаті. Вантажаться лише тоді, коли потрібні.
let AFI=null;function afPic(m){const p={};let n=0;for(const k in m){n++;const i=new Image();i.onload=()=>{if(!--n)AFI=p};i.src=m[k];p[k]=i}}
let afAsk=0;const afLoad=()=>{if(AFI||afAsk)return;afAsk=1;const s=document.createElement('script');s.src='boss/end.js';s.onerror=()=>{s.remove();setTimeout(()=>afAsk=0,4000)};document.head.append(s)};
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
const AFT=[11.4,8.6];// скільки тривають сцена й напис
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
SCN.k6={draw(x,W,H,u){x.fillStyle='#000';x.fillRect(0,0,W,H);iceLogo(u)}};
/* --- напис: та сама назва, але замість вогню лід --- */
const ICC=document.createElement('canvas');ICC.id='ice';ICC.hidden=true;ICC.setAttribute('role','img');ICC.setAttribute('aria-label','Vesperith II');document.body.append(ICC);
let ICE=null;const ICI=[2,2.62];// коли падає перша й друга І
function iceMake(){const T_='Vesperith',Q=1.62,g=ICC.getContext('2d'),k=Math.min(2,devicePixelRatio||1),mk=(a,b)=>{const c=document.createElement('canvas');c.width=a;c.height=b;return c};let F=Math.min(innerHeight*.30,210);g.font='100px Mire';const wW=g.measureText(T_).width/100||5,wI=(g.measureText('I').width/100||.3)*Q,w1=wW+.20+wI*1.98;F=Math.min(F,innerWidth*.86/w1);
 const cw=Math.ceil(w1*F+F*.6),ch=Math.ceil(F*2.72);ICC.style.width=cw+'px';ICC.style.height=ch+'px';const W=ICC.width=Math.round(cw*k),H=ICC.height=Math.round(ch*k),f=F*k,bx=W/2,by=f*1.24,xW=(W-w1*f)/2+wW*f/2,xI=[0,1].map(i=>(W-w1*f)/2+(wW+.20+wI*(.5+i*.98))*f),yI=by+f*.27,L=mk(W,H),x=L.getContext('2d');x.font=`${f}px Mire`;x.textAlign='center';x.lineJoin='round';
 const r=rng(77),paint=(x,T_,X,Y,f,n)=>{x.font=`${f}px Mire`;x.textAlign='center';x.lineJoin='round';const G=x.createLinearGradient(0,Y-f*.82,0,Y+f*.12);[[0,'#f6fcff'],[.18,'#b4dcf6'],[.44,'#4c8cc4'],[.72,'#1a4478'],[1,'#0a1c3a']].forEach(c=>G.addColorStop(...c));x.fillStyle=G;x.fillText(T_,X,Y);
  x.save();x.globalCompositeOperation='source-atop';x.strokeStyle='rgba(240,250,255,.62)';x.lineWidth=f*.014;x.strokeText(T_,X,Y+f*.012);const w=x.measureText(T_).width;
  // тріщини й іній усередині літер
  x.lineWidth=Math.max(1,f*.006);for(let i=0;i<n;i++){let a=X-w/2+r()*w,b=Y-f*.8+r()*f*.9;x.strokeStyle=r()<.6?'rgba(225,244,255,.35)':'rgba(6,20,44,.45)';x.beginPath();x.moveTo(a,b);for(let j=0;j<4;j++){a+=(r()-.5)*f*.14;b+=(r()-.3)*f*.10;x.lineTo(a,b)}x.stroke()}x.restore()};
 paint(x,T_,xW,by,f,62);const LI=xI.map(X=>{const c=mk(Math.ceil(wI*f*1.5),Math.ceil(f*Q*1.1));paint(c.getContext('2d'),'I',c.width/2,f*Q*.92,f*Q,12);c.x=X-c.width/2;c.y=yI-f*Q*.92;return c});
 const Z=Math.max(3,Math.round(f/58)),n=Math.ceil(W/Z),m=Math.ceil(H/Z),M=mk(n,m),y=M.getContext('2d',{willReadFrequently:true});y.scale(1/Z,1/Z);y.textAlign='center';y.font=`${f}px Mire`;y.fillText(T_,xW,by);y.font=`${f*Q}px Mire`;for(const X of xI)y.fillText('I',X,yI);const wh=i=>i*Z<xI[0]-wI*f*.56?0:i*Z<(xI[0]+xI[1])/2?1:2;const d=y.getImageData(0,0,n,m).data,on=(i,j)=>i>=0&&j>=0&&i<n&&j<m&&d[(j*n+i)*4+3]>110,bot=[],src=[];
 for(let i=0;i<n;i++)for(let j=1;j<m-1;j++)if(on(i,j)&&!on(i,j+1)){const k=wh(i),low=j*Z>(k?yI:by)-f*.16;bot.push([i,j,low?1:0]);if(low)src.push([i,j,k])}
 // бурульки: густо внизу літер, рідше під перекладинами
 const S_=[],used=[];bot.sort(()=>r()-.5);for(const[i,j,low]of bot){const X=i*Z,big=r();if(S_.length>70||!low&&r()<.55||used.some(q=>Math.abs(q[0]-X)<f*(low?.034:.05)&&Math.abs(q[1]-j)<9))continue;used.push([X,j]);S_.push({x:X+Z/2,y:(j+1)*Z-f*.045,l:f*(low?.13+.56*Math.pow(big,2.2):.05+.11*big),w:f*(low?.018+.020*r()+.020*big:.010+.010*big),k:r(),s:.9+r()*2.2+[0,ICI[0]-.6,ICI[1]-.6][wh(i)],d:1+r()*1.6,b:(r()-.5)*f*.02})}
 const ht=new Float32Array(n*m),fc=mk(n,m),fg=fc.getContext('2d');ICE={g,W,H,f,bx,by,L,LI,xI,yI,Q,wI,sh:xI.map(X=>Array.from({length:GF.l>1?10:GF.l?18:30},()=>{const a=r();return{x:X+(r()-.5)*wI*f*.8,y:yI-f*Q*.76*a,v:(r()-.5)*f*2.6,z:-r()*f*1.5,s:f*(.018+.05*r()*r()),w:(r()-.5)*12,a:r()*7}})),S:S_,n,m,Z,ht,fc,fg,im:fg.createImageData(n,m),src,t:0,u:-1,sp:Array.from({length:26},()=>[r()*W,by-f*.75+r()*f*.8,r()*7])};document.fonts.load('80px Mire',T_).then(()=>{if(ICE&&!ICE.ok){iceMake();ICE.ok=1}})}
function iceLogo(u){if(!ICE)iceMake();const o=ICE;if(ICC.hidden){ICC.hidden=false}const now=performance.now();if(o.q&&now-o.q<(GF.l>1?110:33))return;o.q=now;const{g,W,H,f,n,m,Z,ht}=o,v=calm?9:u;
 // холодна пара стікає вниз
 if(!calm){o.t+=.045;for(const[i,j,h]of o.src){if(h&&v<ICI[h-1]+.3)continue;const z=(.42+.30*Math.sin(i*.21+o.t*1.4)*Math.sin(i*.06-o.t)+Math.random()*.26)*clamp((v-.5)/1.6,0,1);const p=j*n+i;if(z>ht[p])ht[p]=z}for(let j=m-1;j>0;j--)for(let i=0;i<n;i++){const a=Math.max(0,Math.min(n-1,i+Math.round((Math.random()-.5)*4.2+Math.sin(o.t*.6+j*.12)*.8)));ht[j*n+i]=Math.max(0,ht[(j-1)*n+a]*.62+ht[(j-1)*n+i]*.38-.005-Math.random()*.016)}}
 const d=o.im.data;for(let p=0;p<n*m;p++){const z=ht[p],q=p*4;if(z<.05){d[q+3]=0;continue}d[q]=110+z*110;d[q+1]=160+z*80;d[q+2]=220+z*35;d[q+3]=Math.min(120,z*190)}o.fg.putImageData(o.im,0,0);
 g.clearRect(0,0,W,H);g.imageSmoothingEnabled=false;
 g.save();g.globalCompositeOperation='lighter';g.translate(W/2,o.by);g.scale(1,.16);const G=g.createRadialGradient(0,0,0,0,0,W*.5);G.addColorStop(0,`rgba(60,130,220,${.26*clamp(v/1.4,0,1)})`);G.addColorStop(1,'rgba(10,40,120,0)');g.fillStyle=G;g.fillRect(-W/2,-W,W,W*2);g.restore();
 g.imageSmoothingEnabled=true;g.drawImage(o.fc,0,0,n*Z,m*Z);g.imageSmoothingEnabled=false;
 for(const s of o.S){const k=clamp((v-s.s)/s.d,0,1);if(k<=0)continue;const e=1-Math.pow(1-k,2.4),l=s.l*e,w=s.w*Math.min(1,k*3),X=s.x,Y=s.y;const R=q=>w*(.55*Math.pow(1-q,4)+.80*(1-q)*(1+.20*Math.sin(q*(9+s.k*7)+s.k*9)))+.4,cx_=q=>X+s.b*q*q,tri=(a,b,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<=8;i++){const q=i/8;g.lineTo(cx_(q)-R(q)*a,Y+l*q)}for(let i=8;i>=0;i--){const q=i/8;g.lineTo(cx_(q)+R(q)*b,Y+l*q)}g.fill()};g.globalAlpha=.8;tri(1.3,1.35,'#030c1a');g.globalAlpha=.93;tri(1,1,'#2f6ba6');tri(1,.25,'#6fb0de');tri(.82,-.30,'#c4e8fb');g.globalAlpha=1;g.fillStyle='#ffffff';g.fillRect(cx_(.2)-R(.2)*.55,Y+l*.08,Math.max(1,w*.16),l*.42);
  if(k==1){const z=(v*.5+s.d*3+s.s)%3;if(z<.5){const h=z/.5;g.globalAlpha=1-h*.6;g.fillStyle='#e8f6ff';g.fillRect(X+s.b-1,Y+l+h*h*f*.5,Math.max(2,Z*.5),Math.max(2,Z*.8));g.globalAlpha=1}}}
 // літери проступають смугою інею знизу вгору
 {const a=clamp((v-.15)/1.5,0,1),y0=(o.by+f*.16)-(f*1.12)*a;g.globalAlpha=clamp(v*1.6,0,1);if(a<1){g.save();g.beginPath();for(let i=0,s=f*.09;i*s<W+s;i++){const h=y0+(hash(i,61)-.5)*f*.18;i?g.lineTo(i*s,h):g.moveTo(0,h)}g.lineTo(W,H);g.lineTo(0,H);g.closePath();g.clip();g.drawImage(o.L,0,0);g.restore()}else g.drawImage(o.L,0,0);g.globalAlpha=1}
 // дві великі І: згори вниз спалахує лезо, лід іде слідом і розлітається скалками
 o.LI.forEach((c,i)=>{const e=v-ICI[i];if(e<0)return;const X=o.xI[i],h=f*o.Q,top=o.yI-h*.80,bot=o.yI+h*.04,k=clamp((e-.05)/.13,0,1),z=1+.16*Math.pow(1-clamp(e/.24,0,1),2);
  if(e<.9){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=(1-e/.9)*.75;const q=glow(96,'#4f9ff0'),R=h*(.62+.5*e);g.drawImage(q,X-R*.8,(top+bot)/2-R,R*1.6,R*2);g.restore()}
  const y1=mix(c.y,c.y+c.height,k);g.save();g.beginPath();g.rect(X-c.width,0,c.width*2,y1);g.clip();g.imageSmoothingEnabled=true;g.drawImage(c,X-c.width*z/2,c.y,c.width*z,c.height);if(e<.45){g.globalCompositeOperation='lighter';g.globalAlpha=1-e/.45;g.drawImage(c,X-c.width*z/2,c.y,c.width*z,c.height)}g.restore();g.imageSmoothingEnabled=false;
  if(e<.34){const a=clamp(e/.10,0,1),b=clamp((e-.08)/.26,0,1),ya=mix(top-h*.35,bot+h*.30,a),yb=mix(top-h*.35,bot+h*.30,b),w=f*.030*(1-b);g.fillStyle='#fff';g.beginPath();g.moveTo(X,yb);g.lineTo(X+w,(ya+yb)/2);g.lineTo(X,ya);g.lineTo(X-w,(ya+yb)/2);g.fill();g.globalAlpha=.5;g.fillStyle='#8fd0ff';g.fillRect(X-1,yb,2,ya-yb);g.globalAlpha=1}
  if(e>.1&&e<1.5&&!calm){const t=e-.1;for(const p of o.sh[i]){const x=p.x+p.v*t*(1-t*.25),y=p.y+p.z*t+f*2.4*t*t,w=p.a+p.w*t,s=p.s;g.globalAlpha=clamp((1.4-t)*1.6,0,1);g.fillStyle=p.a>3.5?'#dff4ff':'#5a9ed4';g.beginPath();for(let j=0;j<3;j++)g.lineTo(x+Math.cos(w+j*2.1)*s*(j==1?1.7:1),y+Math.sin(w+j*2.1)*s*(j==1?1.7:1));g.fill()}g.globalAlpha=1}});
 // іскри на гранях
 for(const[a,b,c]of o.sp){const z=Math.sin(v*1.7+c*3);if(z<.86||v<2)continue;const p=(z-.86)/.14*f*.035;g.globalAlpha=(z-.86)/.14;g.fillStyle='#fff';g.fillRect(a-p,b-1,p*2,2);g.fillRect(a-1,b-p,2,p*2)}g.globalAlpha=1;
 ICC.style.opacity=clamp((AFT[1]-u)/1.1,0,1)}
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
function afHit(){const o=afBus(2.8);if(!o)return;const c=AC,t=c.currentTime+.03;mDrum(c,o,t,1);sO(c,o,t,2.6,.8,'sine',70,26);sN(c,o,t,1.3,.16,'lowpass',900,70);mPad(c,o,t+.1,[26,38,45],7,.09);mChoir(c,o,t+.3,50,6.4,.09);mChoir(c,o,t+.5,53,6,.06);for(const[u,m]of[[.05,86],[.35,81],[.9,74],[2.1,77],[3.6,69],[5.2,62]])mBell(c,o,t+u,m,.045);
 // два удари леза, за кожним лід
 for(const[i,u]of ICI.entries()){sN(c,o,t+u-.05,.16,.20,'highpass',1800,7000);mDrum(c,o,t+u+.06,.95);sO(c,o,t+u+.06,1.5,.5,'sine',i?92:78,30);sN(c,o,t+u+.08,.5,.12,'bandpass',3400,1500,2);mBell(c,o,t+u+.1,i?81:74,.06)}
 // тріщить лід
 for(let i=0;i<20;i++){const u=.9+hash(i,31)*3.4;sN(c,o,t+u,.03+.05*hash(i,32),.05+.07*hash(i,33),'highpass',2600+3000*hash(i,34),5200)}sN(c,o,t+.4,7,.035,'bandpass',420,900,1.5)}
/* --- місце в кінцівці: після картин --- */
const tkAf=TALE.fzk;TALE.fzk=()=>[...tkAf(),{s:'k5',x:''},{s:'k6',x:''}];
const afN=()=>CN&&CN.id=='fzk'&&CN.i>3?CN.i-3:0;
const slAf=slide;slide=function(){const r=slAf.apply(this,arguments),n=afN();$('cine').classList.toggle('nt',!!n);if(n!=2)iceOff();else iceMake();if(n==1)afRise();else if(n==2)afHit();else afHush();return r};
const ceAf=cEnd;cEnd=function(){// «Пропустити» на картинах веде до асасіна, а не повз нього
 if(CN&&CN.id=='fzk'&&CN.i<4&&AFI){CN.i=4;slide();return}if(CN&&CN.id=='fzk'&&CN.i==4&&CN.s<AFT[0]){CN.i=5;slide();return}if(CN&&CN.id=='fzk'){iceOff();afHush();$('cine').classList.remove('nt')}return ceAf.apply(this,arguments)};
$('cine').onclick=()=>cNext();const cnAf=cNext;cNext=function(){const n=afN();if(n&&CN.s<1.1)return;return cnAf.apply(this,arguments)};
const dcAf=drawCine;drawCine=function(dt){if(afN()&&(CN.s>AFT[afN()-1]||afN()==1&&!AFI&&CN.s>.4)){CN.t=99;cnAf();if(!CN)return}return dcAf(dt)};
const mwAf=mWant;mWant=function(){return mode=='cine'&&afN()?'cold':mwAf()};
/* --- адмін --- */
const tsAf=testP;testP=function(){tsAf();const box=$('mb');if(adT!='Акт V'||!box.querySelector('.adt'))return;const b=document.createElement('button');b.textContent=tr('Фінал: асасін');b.style.color='#a8dcff';b.onclick=()=>{SN.ui();fzArt();fzCine(()=>show('play'));const h=setInterval(()=>{if(!CN||CN.id!='fzk')return;if(!AFI)return;clearInterval(h);CN.i=4;slide()},120);setTimeout(()=>clearInterval(h),15e3)};box.append(b)};
if(mode=='menu'&&afDone())afLoad();
