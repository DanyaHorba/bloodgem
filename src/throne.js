// Тронна зала: король сидить на троні, сувій розгортається, дев'ять знаків летять і стають довкола нього колом, а тоді гаснуть. Малюнки boss/thr.js робить tools/art/lord/make_thr.py.
let THN=null,TRC={},TRT={};
function thrSet(M_,M2,me,a,c,b,s){const im=[];let n=4;[a,c,b,s].forEach((u,i)=>{const z=new Image();z.onload=()=>{if(--n)return;THN={m:M_,m2:M2,me,A:im[0],C:im[1],B:im[2],s:im[3]};BS.pus={thr:1,m:{}};a5Ok()};z.src=u;im[i]=z})}
Object.defineProperty(FCE,'pus',{get:()=>FCE.lord,configurable:true});
const frTh=frame;frame=function(k,an,i,dir,tint,hit){return frTh(k=='pus'?'lord':k,an,i,dir,tint,hit)};
const tnOn=()=>!!(THN&&S&&S.a&&S.a.n==14&&S.tw==2&&A5()&&!DEMO&&!dzOn());
// частина аркуша стає маленьким полотном; tint: білий малюнок у кольорі
const tnI=k=>{if(TRC[k])return TRC[k];const m=THN.m[k],c=cnv(m[2],m[3]);c.getContext('2d').drawImage(THN.A,m[0],m[1],m[2],m[3],0,0,m[2],m[3]);return TRC[k]=c},
 thT=(k,col)=>{const id=k+col;if(TRC[id])return TRC[id];const s=tnI(k),z=k[0]=='r'?1.6:1,c=cnv(s.width*z|0,s.height*z|0),x=c.getContext('2d');x.imageSmoothingEnabled=true;x.drawImage(s,0,0,c.width,c.height);x.globalCompositeOperation='source-atop';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);return TRC[id]=c},
 thC=(k,col)=>{const id='c'+k+col;if(TRC[id])return TRC[id];const m=THN.m[k],w=m[2]>>1,h=m[3]>>1,c=cnv(w,h),x=c.getContext('2d');x.drawImage(THN.C,m[0]/2,m[1]/2,w,h,0,0,w,h);x.globalCompositeOperation='source-atop';x.fillStyle=col;x.fillRect(0,0,w,h);return TRC[id]=c},
 thD=(k,a,b,al)=>{const m=THN.m[k];if(al!=null)g.globalAlpha=al;g.drawImage(tnI(k),Math.round(a+m[4]),Math.round(b+m[5]));if(al!=null)g.globalAlpha=1};
// усе, що знадобиться, готується по шматочку за кадр, поки герой іде до трону
let THQ=null;function thWarm(){if(!THQ){THQ=[];const K=Object.keys(THN.m);for(const k of['t1','t2','t3','t4','t5',...K.filter(k=>/^(sit|hit|slack|wake|roar|hold|s)\d/.test(k))])THQ.push(()=>tnI(k));for(const k of K){if(/^hit/.test(k))THQ.push(()=>thC(k,'#ffc860'));if(/^(roar|hold|wake)/.test(k))THQ.push(()=>thC(k,'#ff4028'));if(/^r\d/.test(k))THQ.push(()=>{thT(k,'#ffcc5a');thT(k,'#fff6d8');thT(k,'#6a7890')})}THQ.push(thMsk,()=>frame('lord','idle',0,3))}for(let i=0;i<2&&THQ.length;i++)THQ.shift()()}
/* --- сувій --- */
let TNM=null;function thMsk(){if(TNM)return TNM;const f=tnI('s9'),w=f.width,h=f.height,c=cnr(w,h),x=c.getContext('2d');x.drawImage(THN.s,0,0);const m=x.getImageData(0,0,w,h).data;x.clearRect(0,0,w,h);x.drawImage(f,0,0);const p=x.getImageData(0,0,w,h),rd=cnv(w,h),R=rd.getContext('2d'),q=R.createImageData(w,h);for(let i=0;i<w*h*4;i+=4)if(m[i+2]>230&&p.data[i+3])for(let z=0;z<4;z++)q.data[i+z]=p.data[i+z];R.putImageData(q,0,0);return TNM={w,h,m,p:p.data,c,x,rd,k:-1}}
// горить за картою часу: спершу темніє, край жевріє, далі нічого нема
function thBurn(k){const Z=thMsk(),b=k*300|0;if(Z.k==b)return Z.c;Z.k=b;const I=Z.x.createImageData(Z.w,Z.h),d=I.data,s=Z.p,m=Z.m;for(let i=0;i<d.length;i+=4){if(!s[i+3]||m[i+2]>230)continue;const v=m[i+1]-b;if(v<0)continue;let r=s[i],G=s[i+1],B=s[i+2];if(v<7){r=255;G=v<3?236:150;B=v<3?170:40}else if(v<15){r=210;G=70;B=16}else if(v<54){const z=(v-15)/39;r=r*z+18*(1-z);G=G*z+10*(1-z);B=B*z+8*(1-z)}d[i]=r;d[i+1]=G;d[i+2]=B;d[i+3]=s[i+3]}Z.x.putImageData(I,0,0);return Z.c}
/* --- хід сцени: час від початку читання, u; після крику 2.4+t --- */
const thU=()=>!A5Z||!A5Z.st?-1:A5Z.st==1?A5Z.t:A5Z.st==2?2.4+A5Z.t:5+A5Z.t,TSG=[.45,.07],tsOn=i=>TSG[0]+i*TSG[1],tsHit=i=>tsOn(i)+.62,TSD=[2.72,2.88,3.04],TSX=[2,5,7],TRO=3.7;
const thPt=()=>{const e=es.find(z=>z.k=='pus');if(!e)return null;const[a,b]=iso(e.x,e.y),[p,q]=iso(P.x,P.y),l=p<=a;return{e,a,b,p,q,sx:l?Math.min(p-6,a-196):Math.max(p+6,a+196),sy:q-176}};
// де знак i у мить u: на пергаменті, в польоті, на колі, а після крику геть
function thSg(i,u,G){const[ox,oy]=THN.me[2][i],o=tsOn(i),h=tsHit(i);if(u<o)return null;const X=G.sx+ox,Y=G.sy+oy,w=i*TAU/9+u*1.5+1,k=clamp((u-o-.14)/(h-o-.14),0,1),rx=134,ry=42,cx=G.a-12+Math.cos(w)*rx,cy=G.b-84+Math.sin(w)*ry,e=k*k*(3-2*k),j=TSX.indexOf(i);let x=mix(X,cx,e),y=mix(Y,cy,e)-Math.sin(e*PI)*58,al=1,c=u-o<.12?'#fff6d8':'#ffcc5a',z=Math.sin(w),r=0;
 if(j>=0&&u>TSD[j]){const v=u-TSD[j],w0=i*TAU/9+TSD[j]*1.5+1;c='#6a7890';x=G.a-12+Math.cos(w0)*rx+Math.sin(i)*9*v;y=G.b-84+Math.sin(w0)*ry+Math.max(0,v-.16)**2*430;r=v*(j-1||.6)*2;al=clamp(1.5-v*1.5,0,1);z=Math.sin(w0);if(al<=0)return null}
 else if(u>TRO){const v=u-TRO;if(v>.6)return null;x+=Math.cos(w)*v*620;y+=Math.sin(w)*v*300-v*60;al=1-v/.6;r=v*9;z=1}
 else if(u>2.7)al=mix(1,.42,clamp((u-2.7)/.7,0,1))*(hash(i,u*16|0)>.24?1:.55);return{x,y,al,c,z,r,k}}
function thSgD(s,i){const m=THN.m['r'+i],z=1+.6*s.k,I=thT('r'+i,s.c),D=(x,y)=>g.drawImage(I,Math.round(x+m[4]*z),Math.round(y+m[5]*z),m[2]*z|0,m[3]*z|0);g.globalAlpha=s.al;if(s.c!='#6a7890'){g.globalCompositeOperation='lighter';const q=glow(26,'#ff9a30');g.globalAlpha=s.al*.75;g.drawImage(q,s.x-26|0,s.y-18|0);g.globalCompositeOperation='source-over';g.globalAlpha=s.al}if(s.r){g.save();g.translate(s.x|0,s.y|0);g.rotate(s.r);D(0,0);g.restore()}else D(s.x,s.y);g.globalAlpha=1}
// коло з ланок між знаками
function thRing(G,u,fr){const on=u>1&&u<TRO;if(!on)return;const n=GF.l>1?48:96,al=clamp((u-1)*2.4,0,1)*(u>2.7?mix(1,.25,clamp((u-2.7)/.8,0,1)):1);for(let i=0;i<n;i++){const w=i*TAU/n+u*1.5+1,z=Math.sin(w);if(z>0!=fr||hash(i,3)>al)continue;const j=((w-u*1.5-1)/TAU*9+9)%9,d=TSX.some((q,k)=>u>TSD[k]&&Math.min(Math.abs(j-q),9-Math.abs(j-q))<1);if(d)continue;const x=G.a-12+Math.cos(w)*134,y=G.b-84+z*42;g.globalAlpha=al;g.fillStyle='#3a1a06';g.fillRect(x-2|0,y-1|0,6,4);g.fillStyle=i&1?'#ffe08a':'#e08a28';g.fillRect(x-1|0,y|0,i&1?4:3,i&1?1:2)}g.globalAlpha=1}
const thKf=(u,t)=>{if(u<0)return'sit'+[0,1,2,3,2,1][(t*3.2|0)%6];if(u<.62)return'sit0';if(u<1.05)return'hit0';if(u<2.4)return'hit'+[1,2,3,4,5,6,5,4,3,2][(u*12|0)%10];if(u<3.35){const v=u-2.4;return'slack'+Math.min(3,v/.13|0)}if(u<3.47)return'wake0';if(u<3.6)return'wake1';if(u<TRO)return'wake2';const r=(u-TRO)/.085|0;return r<6?'roar'+r:'hold'+[0,1,2,3,2,1][(u*9|0)%6]};
function thKing(e){const G=thPt();if(!G)return;const{a,b}=G,u=thU(),L=THN.m,k=thKf(u,T),red=clamp((u-TRO)*3,0,1),gd=u>.95&&u<2.9?clamp((u-.95)*3,0,1)*clamp((2.9-u)*2.4,0,1)*(.8+.2*Math.sin(u*31)):0,ly=(q,al)=>{const m=THN.m2[q];g.globalCompositeOperation='lighter';g.globalAlpha=al;g.drawImage(THN.B,m[0],m[1],m[2],m[3],Math.round(a+m[4]),Math.round(b+m[5]),m[2],m[3]);g.globalAlpha=1;g.globalCompositeOperation='source-over'};
 // спинка трону розколюється, шматки сповзають і падають
 const v=Math.max(0,u-5.5),pc=[[0,0,0],[.9,.5,.10],[-.4,.3,-.05],[.5,.9,.16],[.7,.7,.12]];if(v>0)for(const i of[3,2,5,4]){const d=v-[0,0,.5,0,1.1,.75][i];if(d<=0){thD('t'+i,a,b);continue}const[vx,vy,w]=pc[i-1],m=L['t'+i],s=Math.min(d,.5)*9,f=Math.max(0,d-.5),al=clamp(1-(f*f*330-190)/150,0,1);if(al<=0)continue;const I=tnI('t'+i);g.globalAlpha=al;g.save();g.translate(Math.round(a+m[4]+m[2]/2+vx*s+vx*f*26),Math.round(b+m[5]+m[3]+vy*s+f*f*330));g.rotate(w*(d*.5+f*2));g.drawImage(I,-m[2]>>1,-m[3]);g.restore();g.globalAlpha=1}
 thD('t1',a,b);if(!v)for(const i of[2,3,4,5])thD('t'+i,a,b);
 if(gd)ly('tg',gd*.9);if(red&&v<=0)ly('tr',red*(.8+.2*Math.sin(T*9)));else if(red)ly('tr',Math.max(0,.8-v)*.8);
 thRing(G,u,false);const N9=[];if(u>0)for(let i=0;i<9;i++){const s=thSg(i,u,G);if(s)N9.push([s,i])}for(const[s,i]of N9)if(s.k>=1&&s.z<0)thSgD(s,i);
 if(red){const q=glow(64,'#000000');g.globalAlpha=red*.8;g.drawImage(q,a-70,b-128,128,112);g.globalAlpha=1}thD(k,a,b);const m=L[k],cr=(c,al)=>{const I=thC(k,c);g.globalCompositeOperation='lighter';g.globalAlpha=al;g.drawImage(I,Math.round(a+m[4]),Math.round(b+m[5]),I.width*2,I.height*2);g.globalAlpha=1;g.globalCompositeOperation='source-over'};
 if(gd&&/^hit/.test(k))cr('#ffc860',gd);if(red&&/^(roar|hold)/.test(k))cr('#ff4028',red*(.42+.2*Math.sin(T*11)));
 // очі й груди світяться, поки він притомний
 const E=m[6];if(E&&!(u>2.5&&u<3.4)){g.globalCompositeOperation='lighter';const R=red?1.7:u>1?1.25:1,c=red?'#ff5a30':'#a8e030',o=(x,y,w,al,cc)=>{const q=glow(w|0,cc||c);g.globalAlpha=al;g.drawImage(q,a+x-w|0,b+y-w*.7|0)};if(E[2])o(E[0],E[1],9*R,.9);if(E[5])o(E[3],E[4],9*R,.9);if(E[8]&&(red||gd))o(E[6],E[7],38,.5*Math.max(red,gd),gd>red?'#ffc040':c);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
 thRing(G,u,true);for(const[s,i]of N9)if(s.k<1||s.z>=0)thSgD(s,i)}
const spTh=sprite;sprite=function(k,an,i,dir,x,y,o){if(k!='pus'||!tnOn())return spTh(k,an,i,dir,x,y,o);const e=es.find(z=>z.k=='pus');if(e)thKing(e);return{top:0,oy:304,width:200,height:304}};
// світло сцени
const arTh=arena;arena=function(LG){arTh(LG);if(!tnOn()||S.a.esc&&!A5Z)return;const G=thPt();if(!G)return;const u=thU(),{a,b}=G;LG.push([a-10,b-120,190,'#a08c80'],[a-6,b-60,170,'#8a7468'],[a,b-230,130,'#6a5a56']);if(u>.9&&u<3.2)LG.push([a-10,b-80,230*clamp((3.2-u)*2,.1,1),'#ffb040']);if(u>TRO)LG.push([LW/2,LH*.55,Math.min(420,LW*.7)*clamp(u-TRO,0,1),'#a06a5c'],[a,b-40,280,'#ff3a28'],[a,b-150,170,'#d02818']);if(u>=0&&u<4.8)LG.push([G.sx,G.sy+64,150,u>3.1?'#ff7a30':'#ffd890'],[G.sx,G.sy+64,90,'#c8a878'])};
/* --- сувій на землі: згорток із печаткою висить над підлогою --- */
const qdTh=qDraw;qDraw=function(e,a,b,put,lit){if(e.k!='a5s'||!THN)return qdTh(e,a,b,put,lit);const v=T-e.t,s=M.obj.find(o=>o.fw),k=clamp(v/.55,0,1);let x=a,y=b-46+Math.round(Math.sin(T*2.4)*3),r=0;if(k<1&&s){const[p,q]=iso(s.x,s.y);x=mix(p,a,k);y=mix(q-40,b-46,k)-Math.sin(k*PI)*60;r=(1-k)*7}
 shd(e.x,e.y,.42);if(k>=1){g.globalCompositeOperation='lighter';g.globalAlpha=.30+.1*Math.sin(T*3);g.drawImage(glow(54,'#ffb840'),x-54|0,y-30|0);g.globalAlpha=1;g.globalCompositeOperation='source-over';if(!calm&&Math.random()<.2)fx.push({k:'p',x:e.x+rnd(-1,1),y:e.y+rnd(-1,1),z:rnd(20,44),vx:0,vy:0,vz:rnd(20,50),c:'#ffcf70',t:.8,b:1})}
 const m=THN.m.s0,I=tnI('s0');g.save();g.translate(Math.round(x),Math.round(y));if(r)g.rotate(r);g.drawImage(I,m[4],-20);g.restore();lit(x,y,130,'#ffd890');lit(x,y,60,'#c8a878');labels.push({x:a,y:b-84,s:'Прочитай сувій (G)',c:'#ffe8a0',o:e});return 1};
/* --- над усім: розгорнутий сувій, іскри від нього до короля, ланцюг --- */
const smTh=richSmoke;richSmoke=function(){smTh();if(!tnOn())return;const u=thU(),G=thPt();if(!G||u<0||u>4.9)return;const m=THN.m,x=G.sx,y=G.sy+Math.round(Math.sin(u*3)*2),op=clamp(u/.46,0,1),bk=(u-3.05)/1.35;
 // струмінь іскор дугою
 if(u>.5&&u<3){const n=GF.l>1?12:30,al=u>2.6?(3-u)/.4:1;for(let i=0;i<n;i++){const k=(u*(1.1+hash(i,2)*.5)+hash(i,1))%1;if(u<.5+k*.5)continue;const X=mix(x+(hash(i,4)-.5)*70,G.a-12,k),Y=mix(y+20+hash(i,5)*80,G.b-90+(hash(i,6)-.5)*60,k)-Math.sin(k*PI)*(40+hash(i,7)*40);g.globalAlpha=al*Math.sin(k*PI);g.fillStyle=i%3?'#ffc040':'#fff0c0';g.fillRect(X|0,Y|0,i%4?2:3,i%4?1:2)}g.globalAlpha=1}
 const s9=m.s9;if(op<1){const k='s'+Math.min(9,op*(2-op)*9.99|0),q=m[k];g.drawImage(tnI(k),Math.round(x+q[4]),Math.round(y+q[5]))}else if(bk<=0)thD('s9',x,y);else if(bk<1){const Z=thMsk();g.drawImage(thBurn(bk),Math.round(x+s9[4]),Math.round(y+s9[5]))}
 if(bk>0){const Z=thMsk(),d=Math.max(0,bk-.72)*1.35;g.globalAlpha=clamp(2-d*3.6,0,1);g.drawImage(Z.rd,0,0,Z.w,22,Math.round(x+s9[4]),Math.round(y+s9[5]+d*d*620),Z.w,22);const f=Math.max(0,bk-.42)*1.35;g.globalAlpha=clamp(2-f*3,0,1);g.drawImage(Z.rd,0,22,Z.w,Z.h-22,Math.round(x+s9[4]),Math.round(y+s9[5]+22+f*f*620),Z.w,Z.h-22);g.globalAlpha=1;
  // попіл здіймається
  for(let i=0;i<(GF.l>1?10:26);i++){const t0=.1+hash(i,8)*.8,v=(bk-t0)*1.35;if(v<0||v>1.1)continue;const X=x+(hash(i,9)-.5)*96+Math.sin(v*5+i)*9,Y=y+s9[5]+hash(i,10)*120-v*(40+hash(i,11)*60);g.globalAlpha=1-v/1.1;g.fillStyle=v<.35?'#ff9a3a':i%2?'#2a2020':'#5a4a44';g.fillRect(X|0,Y|0,i%3?2:3,2)}g.globalAlpha=1}
 // знак, що спалахнув на пергаменті
 if(bk<0)for(let i=0;i<9;i++){const v=u-tsOn(i);if(v<0||u>2.8)continue;const[ox,oy]=THN.me[2][i];g.globalCompositeOperation='lighter';g.globalAlpha=(v<.12?.9:.36)*(u>2.4?(2.8-u)/.4:1);const r=v<.12?26:15;g.drawImage(glow(r,'#ffa030'),x+ox-r|0,y+oy-r*.7|0);g.globalAlpha=1;g.globalCompositeOperation='source-over'}};
/* --- камера: герой, сувій і трон в одному кадрі --- */
function thCam(dt){const u=thU(),on=tnOn()&&A5Z&&(A5Z.st==1||A5Z.st==2)?1:0;TRZ+=(on-TRZ)*(1-Math.exp(-dt*(on?5:3.4)));if(TRZ<.004)TRZ=0;document.body.classList.toggle('th',!!on)}
function thLook(){if(!TRZ||!tnOn())return;const G=thPt();if(!G)return;const l=G.p<=G.a,x0=l?G.sx-60:G.a-170,x1=l?G.a+170:G.sx+60,cx=(x0+x1)/2-LW/2,cy=G.q-(LH-(LH<320?16:34));cam[0]+=Math.round(cx*TRZ);cam[1]+=Math.round(cy*TRZ)}
const rvTh=richVoid;richVoid=function(n){rvTh(n)};
/* --- час: звуки, тріщини, плити --- */
function thTick(dt){thCam(dt);if(!tnOn())return;if(!THQ||THQ.length)thWarm();const e=es.find(z=>z.k=='pus');if(!e)return;
 // на сходи трону не вилізти
 {const x=P.x-e.x,y=P.y-e.y,X=3.35,Y1=3.3,Y0=-2.6;if(Math.abs(x)<X&&y<Y1&&y>Y0){const a=X-Math.abs(x),b=Y1-y;if(b<a||y>1)P.y=e.y+Y1;else P.x=e.x+(x<0?-X:X)}}
 const Z=A5Z;if(!Z||!Z.st)return;const u=thU(),on=(k,t,f)=>{if(u>=t&&!Z['_'+k]){Z['_'+k]=1;f()}};if(Z.st<3){P.x=Z.x;P.y=Z.y}
 on('o',.02,()=>{for(let i=0;i<5;i++)later(i*.07,()=>kdSnd(2600+i*240,1500,.09,.09,'highpass'));kdDrone(65,2.5,.2)});
 for(let i=0;i<9;i++){on('g'+i,tsOn(i),()=>{beep('sg'+i,392*2**([0,2,3,7,8,12,14,15,19][i]/12),392*2**([0,2,3,7,8,12,14,15,19][i]/12),.5,'triangle',.07)});on('h'+i,tsHit(i),()=>{if(i%2==0){stSnd('hit',.3);plDust(e.x+rnd(-1,1),e.y+2.6,1,.8)}})}
 on('q',2.44,()=>stSnd('hit',.55));for(let j=0;j<3;j++)on('d'+j,TSD[j],()=>{beep('sd'+j,330-60*j,90,.35,'triangle',.09);noise('sx',900,.16,.08,200)});
 on('b',3.05,()=>{for(let i=0;i<9;i++)later(i*.13,()=>noise('br'+i,1800+Math.random()*1500,.1,.05,900))});
 on('r',TRO,()=>{plWave(e.x,e.y+1,{v:17,R:15,k:.76,h:1,w:4.6,tr:1});stSnd('roar',.55);for(let i=0;i<22;i++){const w=i*TAU/22;plDust(e.x+Math.cos(w)*3.4,e.y+Math.sin(w)*3.4,1,1);const d=PLA&&PLA.du[PLA.du.length-1];if(d){d.vx=Math.cos(w)*7;d.vy=Math.sin(w)*7;d.vz=8}}for(let i=0;i<14*plLim();i++)plRock(e.x+rnd(-7,7),e.y+rnd(-3,9),rnd(330,560),{vz:-rnd(0,120),vx:0,vy:0})});
 on('w',4.55,()=>{plWave(e.x,e.y+1,{r:9,v:30,R:44,k:.98,h:1,w:3.2});stSnd('roar',.7)});
 if(Z.st==3){if((Z.pl=(Z.pl==null?.3:Z.pl)-dt)<=0){Z.pl=GF.l>1?.13:.07;thFall(e,u-5)}if(Math.random()<dt*7*plLim())plRock(P.x+rnd(-11,11),P.y+rnd(-9,7),rnd(320,480),{vz:-rnd(0,90),vx:0,vy:0,b:Math.random()<.3})}}
// плити падають від країв до середини; стежка від героя до порталу й місце під троном тримаються
function thFall(e,t){const o=JG&&JG.o||M.obj.find(z=>z.fw)||P,A=M.ar,sg=(x,y)=>{const dx=o.x-P.x,dy=o.y-P.y,l=dx*dx+dy*dy||1,k=clamp(((x-P.x)*dx+(y-P.y)*dy)/l,0,1);return Math.hypot(x-P.x-dx*k,y-P.y-dy*k)};let b=null,bs=-99;const vs=Math.random()<.85?40:0;for(const p of plNear(A.x,A.y,A.R+3)){if(p.st||!plHas(p))continue;const k=Math.min(sg(p.x,p.y),Math.hypot(p.x-o.x,p.y-o.y)-1.4);if(k<Math.max(2.6,5-t*.9)||Math.hypot(p.x-e.x,p.y-e.y)<4.6)continue;const X=p.cx-cam[0],Y=p.cy-cam[1],s=Math.min(k,16)*(.45+.9*hash(p.k,9))+Math.random()*4+(X>-30&&X<LW+30&&Y>-20&&Y<LH+30?vs:0);if(s>bs){bs=s;b=p}}if(!b)return;plDrop(b,0);
 // часом іде цілий ряд сусідів
 for(const q of b.ed)if(q.n>=0&&Math.random()<.34){const n=plOf(q.n);if(!n.st&&plHas(n)&&Math.min(sg(n.x,n.y),Math.hypot(n.x-o.x,n.y-o.y)-1.4)>4&&Math.hypot(n.x-e.x,n.y-e.y)>4.6)plDrop(n,rnd(.08,.3))}}
const stTh=step;step=function(dt){stTh(dt);if(!DEMO&&P&&M&&S.a)thTick(dt)};const ttTh=talkTick;talkTick=function(dt){ttTh(dt);if(!DEMO&&P&&M&&tnOn())thTick(0)};
const enTh=enter;enter=function(){document.body.classList.remove('th');TRZ=0;TNM=null;TRC={};THQ=null;return enTh.apply(this,arguments)};
