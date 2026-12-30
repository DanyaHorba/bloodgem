// Багата картинка. Земля: великі плями, тріщини, горбки, обриви й тіні запікаються в шматок підлоги один раз, тож кадр від цього не важчає.
// Шум лежить готовою таблицею 256×256, що повторюється без шва.
let RN=null;const rnT=()=>{if(RN)return RN;const a=new Float32Array(65536);let lo=9,hi=-9;for(let y=0;y<256;y++)for(let x=0;x<256;x++){let v=0,w=.5,p=8;for(let o=0;o<5;o++){v+=vn(x*p/256,y*p/256,p,300+o*7)*w;w*=.54;p*=2}a[y*256+x]=v;if(v<lo)lo=v;if(v>hi)hi=v}for(let i=0;i<65536;i++)a[i]=(a[i]-lo)/(hi-lo);return RN=a};
const rnB=(x,y)=>{const X=Math.floor(x),Y=Math.floor(y),f=x-X,g=y-Y,a=RN,j=(Y&255)<<8,k=(Y+1&255)<<8,i=X&255,l=X+1&255,p=a[j+i],q=a[j+l],r=a[k+i],s=a[k+l];return p+(q-p)*f+(r-p+(p-q-r+s)*f)*g},rnN=(x,y)=>RN[((y&255)<<8)+(x&255)];
/* матеріали: a й b темний і світлий відтінок великих плям, m сила, p друга порода [вид, кольори, поріг], f тріщини або корені [вид, ядро, світло, поріг ширини], c скеля обриву */
const RM={
 0:{a:[.74,.82,.84],b:[1.5,1.36,1.06],p:['leaf',[[150,70,28],[104,42,20],[176,116,44],[70,34,18],[58,70,30]],.60],f:['root',[70,50,32],[128,98,62],.020]},
 1:{a:[.74,.8,.94],b:[1.46,1.42,1.24],p:['moss',[[34,58,34],[66,102,52]],.62],f:['crack',[8,12,16],[150,170,176],.013]},
 2:{a:[.74,.64,.68],b:[1.46,1.3,1.16],p:['blood',[[52,8,10],[96,16,18]],.66],f:['crack',[10,4,6],[190,140,110],.012]},
 3:{a:[.6,.72,.9],b:[1.22,1.2,1.12],p:['snow',[[150,176,212],[228,240,252]],.62],f:['ice',[8,28,66],[206,244,255],.017]},
 4:{a:[.66,.74,.92],b:[1.16,1.14,1.08],p:['snow',[[142,164,204],[232,240,252]],.55],f:['step',[84,96,130],[240,246,255],.012]},
 5:{a:[.56,.66,.92],b:[1.3,1.26,1.12],p:['snow',[[120,160,214],[220,238,252]],.66],f:['ice',[6,16,52],[190,236,255],.013]},
 6:{a:[.6,.62,.7],b:[1.4,1.14,.92],p:['fung',[[74,24,34],[150,52,40],[255,150,60]],.59],f:['root',[60,26,16],[150,78,44],.022]},
 7:{a:[.62,.52,.6],b:[1.36,1.12,.94],p:['fung',[[92,18,34],[170,44,48],[255,196,110]],.60],f:['root',[64,18,16],[160,66,46],.018]},
 8:{a:[.56,.54,.62],b:[1.5,1.2,.92],p:['tar',[[14,8,12],[44,22,20],[255,140,60]],.63],f:['root',[70,40,26],[176,112,68],.024]},
 9:{a:[.68,.6,.7],b:[1.6,1.38,1.28],p:['crust',[[132,74,66],[196,138,116]],.60],f:['lava',[24,4,6],[255,96,40],.018]},
 10:{a:[.68,.64,.76],b:[1.64,1.42,1.24],p:['sand',[[118,66,56],[178,120,92]],.58],f:['crack',[10,2,6],[210,110,86],.013]},
 11:{a:[.64,.62,.88],b:[1.74,1.42,1.3],p:['sand',[[88,62,66],[148,112,94]],.60],f:['lava',[10,2,10],[255,120,60],.012]},
 30:{a:[.5,.6,.7],b:[1.26,1.3,1.26],p:['blood',[[62,2,8],[150,12,20]],.60],f:['lava',[18,0,6],[255,70,46],.018]},
 31:{a:[.64,.58,.66],b:[1.62,1.34,1.22],p:['blood',[[58,2,10],[136,12,22]],.62],f:['crack',[10,0,6],[236,120,86],.013]},
 32:{a:[.54,.6,.72],b:[1.42,1.4,1.32],p:['ash',[[42,30,38],[92,66,70]],.58],f:['lava',[16,0,8],[255,60,60],.015]},
 33:{a:[.72,.66,.76],b:[1.12,1.1,1.02],p:['rot',[[120,34,48],[186,70,78]],.65],f:['gold',[150,96,36],[255,236,150],.011]},
 g:{a:[.6,.72,.62],b:[1.36,1.24,.94],p:['moss',[[40,82,30],[104,150,60]],.58],f:['root',[74,58,32],[136,112,66],.014]},
 s:{a:[.66,.62,.66],b:[1.24,1.16,1.08],p:['sand',[[116,90,76],[168,136,112]],.56],f:['crack',[44,26,26],[190,160,140],.011]}};
const RCL={0:[[46,40,34],[24,22,20]],3:[[70,110,160],[20,40,84]],4:[[104,116,146],[36,42,66]],6:[[78,42,28],[28,14,12]],7:[[96,36,28],[36,12,12]],8:[[104,60,40],[30,14,12]],9:[[104,40,38],[34,10,14]],10:[[92,50,48],[30,14,20]],11:[[66,48,60],[18,12,22]],30:[[110,28,34],[34,6,12]],31:[[84,38,44],[26,8,14]],32:[[78,42,48],[24,8,14]],33:[[198,170,164],[112,66,80]]};
// уламки загиблого світу й інший вимір (finale.js)
Object.assign(RM,{35:{a:[.5,.5,.52],b:[1.2,1.14,1.12],p:['ash',[[34,30,32],[92,86,86]],.56],f:['lava',[10,4,4],[200,84,40],.010]},38:{a:[.56,.66,.8],b:[1.24,1.24,1.2],p:['moss',[[44,44,92],[104,110,164]],.62],f:['crack',[4,14,26],[130,220,214],.010]}});Object.assign(RCL,{35:[[58,52,52],[20,17,18]],36:[[70,82,104],[20,26,40]],37:[[76,56,52],[24,16,16]],38:[[40,76,92],[8,20,34]]});
const rWal=n=>n==1||n==2||n==5,rZone=(n,z)=>n>5&&z==1?n>8&&n<12?'s':'g':n==6&&z==3?4:n;
/* шматок підлоги 256×130: кожна точка знає своє місце у світі */
function richPix(d,cx,cy,n,r0,r1){rnT();const W=256,H=130,g_=M.g,wl=M.wl,lz=M.lz,wal=rWal(n),occ=(X,Y)=>X<0||Y<0||X>=N||Y>=N?0:!g_[Y*N+X]&&wl[Y*N+X]?1:0,fl=(X,Y)=>X<0||Y<0||X>=N||Y>=N?0:g_[Y*N+X]||wl[Y*N+X]&&OPN(n)?1:0;
 // чи темно тут від стін: 11×11 кутів сітки
 const ao=new Float32Array(121);for(let v=0;v<11;v++)for(let u=0;u<11;u++){const X=cx*8+u-1,Y=cy*8+v-1;ao[v*11+u]=(occ(X,Y)+occ(X-1,Y)+occ(X,Y-1)+occ(X-1,Y-1))/4}
 const bare=RCL[n]&&!wal&&n!=20&&!M.vd,vk=M.vd?new Float32Array(100):null;if(vk)for(let v=0;v<10;v++)for(let u=0;u<10;u++){let q=0;for(const[a,b]of[[0,0],[-1,0],[0,-1],[-1,-1]]){const X=cx*8+u+a,Y=cy*8+v+b,k=X<0||Y<0||X>=N||Y>=N?9:M.vd[Y*N+X];q+=k?vdk(k):1}vk[v*10+u]=q/4}let Z=-1,R=null;const night=n<3?1:0;
 for(let py=r0|0,pe=r1||H;py<pe;py++)for(let px=0;px<W;px++){const i=(py*W+px)*4,a=(px-127.5)/16,b=(py+.5)/8,lu=(a+b)/2,lv=(b-a)/2;if(lu<0||lv<0||lu>=8||lv>=8)continue;const u=cx*8+lu,v=cy*8+lv;
  if(d[i+3]<8){if(!bare)continue;/* обрив */let k=0,s=0;const X0=u|0,Y0=v|0;if(!(fl(X0-1,Y0)||fl(X0,Y0-1)||fl(X0-1,Y0-1)||fl(X0-2,Y0-1)||fl(X0-1,Y0-2)||fl(X0-2,Y0-2)))continue;
   let pX=X0;for(k=1;k<34;k++){const X=u-k/16|0,Y=v-k/16|0;if(fl(X,Y)){s=pX!=X?2:1;break}pX=X}if(!s)continue;const C=RCL[n],al=s>1?v:u,n1=rnN(al*30|0,(k*5+al*4)|0),n2=rnN((al*9|0)+90,k*2|0),h=15+rnN((al*14|0)+40,7)*24;if(k>h)continue;const st=((k+n2*7|0)%6)<1?.6:1,t=k/h,l=(s>1?.62:1)*(.5+n1*.95)*st*(1-t*.62)*(k<3?1.5:1);for(let q=0;q<3;q++)d[i+q]=mix(C[0][q],C[1][q],t)*l;d[i+3]=t<.55?255:(t-.55)/.45>((px*7+py*5+(px*py%3))%8+.5)/8?0:255;continue}
  const fine=rnN(u*32|0,v*32|0),z=lz?lz[(v+(fine-.5)*.5|0)*N+(u+(fine-.5)*.5|0)]:0;if(z!=Z){Z=z;R=RM[rZone(n,z)]}if(!R||z==2&&n==6)continue;
  let r=d[i],G=d[i+1],B=d[i+2];
  // великі плями й горбки
  const m=rnB(u*4.1+7,v*4.1+31),mm=clamp((m-.5)*2.5+.5,0,1),h1=rnB(u*10+50,v*10),h0=rnB((u-.42)*10+50,v*10),lt=1+(h1-h0)*1.5;let kr=(R.a[0]+(R.b[0]-R.a[0])*mm)*lt,kg=(R.a[1]+(R.b[1]-R.a[1])*mm)*lt,kb=(R.a[2]+(R.b[2]-R.a[2])*mm)*lt;r*=kr;G*=kg;B*=kb;
  // друга порода
  const P_=R.p,pv=rnB(u*7+130,v*7+60)*.82+fine*.18,th=P_[2],e=(pv-th)/.05;
  if(e>-1){const C=P_[1],k=P_[0],c0=C[0],c1=C[1],pl=rnB((u-.12)*7+130,v*7+60)*.82+fine*.18,ed=pv-pl;
   if(k=='leaf'){const id=hash((u*9+v*3)|0,(v*11-u*2)|0),f2=(u*9+v*3)%1+(v*11-u*2)%1;if(e>0?id<.62:id<.62*(e+1)*.6){const q=C[id*7.9*C.length%C.length|0],l=(.55+fine*.7)*(f2<.6?.6:1.12);r=q[0]*l;G=q[1]*l;B=q[2]*l}else if(e>0){r*=.8;G*=.74;B*=.7}}
   else if(e<=0){const s=1-(e+1)*(k=='blood'||k=='tar'?.42:.30);r*=s;G*=s;B*=s}
   else{const w=Math.min(1,e*.8),up=clamp(1+ed*9,.6,1.5);let q0,q1,q2,l=.7+fine*.62;
    if(k=='blood'||k=='tar'){l=.5+fine*.3+Math.min(.34,e*.035);const sh=rnB((u-v)*9+200,(u+v)*34);if(sh>.7&&e>1.2)l+=(sh-.7)*(k=='tar'?9:7);if(e<.8)l+=ed<0?.5:-.2;q0=mix(c0[0],c1[0],fine)*l;q1=mix(c0[1],c1[1],fine)*l;q2=mix(c0[2],c1[2],fine)*l;const o=k=='blood'?.88:.94;r=r*(1-o)+q0*o;G=G*(1-o)+q1*o;B=B*(1-o)+q2*o;if(k=='tar'){const y=Math.abs(rnB(u*20+9,v*20)-.5);if(y<.018){r=C[2][0]*.8;G=C[2][1]*.6;B=C[2][2]*.5}}}
    else{const t2=clamp(fine*.7+h1*.5-.1,0,1);q0=mix(c0[0],c1[0],t2)*up;q1=mix(c0[1],c1[1],t2)*up;q2=mix(c0[2],c1[2],t2)*up;let o=w*(k=='sand'||k=='ash'?.72:k=='moss'?.7:.86);
     if(k=='crust'){const y=rnB(u*22+70,v*22+20);if(Math.abs(y-.5)<.022){q0*=.38;q1*=.3;q2*=.32}}
     if(k=='sand'||k=='ash'||k=='snow'){const y=Math.sin((u*.9-v*.5)*9+h1*13);q0*=1+y*.075;q1*=1+y*.075;q2*=1+y*.06}
     if(k=='fung'||k=='rot'){const y=Math.abs(rnB(u*19+70,v*19+20)-.5);if(y<.03){q0*=1.5;q1*=1.35;q2*=1.2}if(k=='fung'){const s=hash(u*7|0,v*7|0),fx=u*7%1-.5,fy=v*7%1-.5;if(s>.86&&fx*fx+fy*fy<.10){q0=C[2][0];q1=C[2][1];q2=C[2][2];o=1}}}
     r=r*(1-o)+q0*o;G=G*(1-o)+q1*o;B=B*(1-o)+q2*o}}}
  // тріщини, корені, жили
  const F=R.f,fm=rnB(u*3+200,v*3+100);if(fm>.44){const wd=F[3]*Math.min(1,(fm-.44)*7)*(F[0]=='root'?1.25:1),wu=u*5.2+fine*.45,wv=v*5.2+fine*.45,q=rnB(wu,wv)-.5,aq=Math.abs(q);
   if(aq<wd*2.6){const q2=rnB(wu-.42,wv)-.5,s=aq<wd,c0=F[1],c1=F[2];
    if(F[0]=='root'){if(s){const l=clamp(.72+(1-aq/wd)*.4+(Math.abs(q2)-aq)*24,.35,1.55)*(.75+fine*.5);r=mix(c0[0],c1[0],fine)*l;G=mix(c0[1],c1[1],fine)*l;B=mix(c0[2],c1[2],fine)*l}else{const l=Math.abs(q2)<wd*1.3?.48:.82;r*=l;G*=l;B*=l}}
    else if(F[0]=='step'){if(s){r=mix(r,c0[0],.5);G=mix(G,c0[1],.5);B=mix(B,c0[2],.5)}else if(Math.abs(q2)<wd){r*=1.12;G*=1.12;B*=1.12}}
    else if(F[0]=='gold'){if(s){const l=.7+fine*.6;r=mix(c0[0],c1[0],1-aq/wd)*l;G=mix(c0[1],c1[1],1-aq/wd)*l;B=mix(c0[2],c1[2],1-aq/wd)*l}else{r*=.78;G*=.74;B*=.74}}
    else if(s){r=c0[0];G=c0[1];B=c0[2];if(F[0]=='lava'&&aq<wd*.42){const l=.45+fine*.7;r=c1[0]*l;G=c1[1]*l*l;B=c1[2]*l*l}}
    else if(Math.abs(q2)<wd){r=r*1.3+c1[0]*.10;G=G*1.3+c1[1]*.08;B=B*1.3+c1[2]*.08}
    else if(F[0]=='lava'&&aq<wd*2){r+=26;G+=5}else{r*=.84;G*=.84;B*=.84}}}
  // затінок біля стін, стовбурів і каміння
  {const x=lu+1,y=lv+1,X=x|0,Y=y|0,f=x-X,w=y-Y,j=Y*11+X,o=(ao[j]*(1-f)+ao[j+1]*f)*(1-w)+(ao[j+11]*(1-f)+ao[j+12]*f)*w;if(o>.02){const s=1-Math.min(.5,o*.62);r*=s;G*=s;B*=s}}
  if(vk){const X=lu|0,Y=lv|0,f=lu-X,w=lv-Y,j=Y*10+X,o=(vk[j]*(1-f)+vk[j+1]*f)*(1-w)+(vk[j+10]*(1-f)+vk[j+11]*f)*w;if(o<1){r*=o;G*=o;B*=o}}
  d[i]=r;d[i+1]=G;d[i+2]=B}}
/* Шматок землі робиться в три кроки: основа (flBase, пів мілісекунди), дрібна картинка (richPix, найдовше) і тіні та предмети (flDone).
   Під час гри довгий крок рахує окремий потік, тож кадр його не чекає; поки він не готовий, видно основу. */
// M.flt: готові плоскі малюнки, що лежать на землі (ставок, місток, грядки, стежки); з o:1 видно одразу, ще до дрібної картинки. Запікаються в шматок, кадр від них не важчає
const rFlat=(o,cx,cy,q)=>{if(!M.flt||!o)return;const x=o.getContext('2d');x.save();x.globalCompositeOperation='source-atop';for(const f of M.flt){if(q&&!f.o)continue;const a=(f.x-f.y-(cx-cy)*8)*16+128,b=(f.x+f.y-(cx+cy)*8)*8,w=f.im.width/2,u=f.im.oy;if(a+w<0||a-w>256||b-u>130||b-u+f.im.height<0)continue;x.globalAlpha=f.a||1;x.drawImage(f.im,a-w|0,b-u|0)}x.restore()};
const fcR=floorChunk,flBase=(cx,cy,n,t)=>{const r=fcR(cx,cy,n,t);if(GF.l>1&&!DEMO||n==20||S.tw==8||!t.f){rFlat(r.o,cx,cy);return r}if(!M.rch)richMap(M,n);let near=0;if(M.vd){let x=null;for(let v=0;v<8;v++)for(let u=0;u<8;u++){const X=cx*8+u,Y=cy*8+v;if(X>=N||Y>=N)continue;const i=Y*N+X;if(!M.vd[i])continue;if(!x){if(!r.o)r.o=cnr(256,130);x=r.o.getContext('2d');x.save();x.globalCompositeOperation='destination-over'}x.drawImage(((M.lz&&t['f'+M.lz[i]])||t.f)[(Y&15)*16+(X&15)],(u-v+7)*16,(u+v)*8)}if(x)x.restore()}if(!r.o){if(!RCL[n]||rWal(n))return r;for(let y=cy*8-3;y<cy*8+8&&!near;y++)for(let x=cx*8-3;x<cx*8+8;x++)if(x>=0&&y>=0&&x<N&&y<N&&(M.g[y*N+x]||M.wl[y*N+x])){near=1;break}if(!near)return r;r.o=cnr(256,130)}
 rFlat(r.o,cx,cy,1);r.raw=1;return r},flDone=(r,I,cx,cy,n,t)=>{const o=cnv(256,130),x=o.getContext('2d');x.putImageData(I,0,0);rFlat(o,cx,cy);richDeco(x,cx,cy,n,t);r.o=o;r.raw=0;return r};
floorChunk=function(cx,cy,n,t){const r=flBase(cx,cy,n,t);if(!r.raw)return r;const I=r.o.getContext('2d').getImageData(0,0,256,130);richPix(I.data,cx,cy,n);return flDone(r,I,cx,cy,n,t)};

/* --- дрібниці з об'ємом: лежать під ногами, нікого не зупиняють --- */
const rP=(s,n,f)=>{const r=rng(s),P=[];for(let i=0;i<n;i++)P.push(...f(i,r));return P},rA=(r,d)=>{const a=r()*TAU,q=Math.sqrt(r())*d;return[Math.cos(a)*q,Math.sin(a)*q]};
// уламок кістки, ребра, що стирчать із землі
const rRib=(n,h,w,c)=>rP(5,n,i=>{const x=(i-(n-1)/2)*.17,k=1-Math.abs(i-(n-1)/2)/(n*.9);return[-1,1].flatMap(s=>[[[x,s*w*k,0],[x+.02,s*w*1.15*k,h*.55*k],.036,.032,c],[[x+.02,s*w*1.15*k,h*.55*k],[x+.05,s*w*.45*k,h*k],.032,.012,c]])});
const rCry=(sd,n,c,g_,h,sp)=>rP(sd,n,(i,r)=>{const[x,y]=rA(r,sp),z=h*(.45+r()*.6)*(1-Math.hypot(x,y)/sp*.5),q=.045+r()*.045,X=x*1.7+(r()-.5)*.1,Y=y*1.7;return[[[x,y,0],[mix(x,X,.7),mix(y,Y,.7),z*.7],q*.8,q,c[i%c.length],1],[[mix(x,X,.7),mix(y,Y,.7),z*.7],[X,Y,z],q,.008,g_,1,1]]});
const rRock=(sd,n,c,sp,q)=>rP(sd,n,(i,r)=>{const[x,y]=rA(r,sp),k=q*(.5+r()*.8);return[[[x,y,k*.35],[x+(r()-.5)*k,y+(r()-.5)*k,k*(.5+r()*.5)],k,k*.72,c[r()*c.length|0],.12]]});
const rBl=(x,y,a,l,c,h)=>{const e=[x+Math.cos(a)*l*.34,y+Math.sin(a)*l*.34,l];return[[[x,y,0],e,.03,.022,c,1],[[mix(x,e[0],.72)-Math.sin(a)*.09,mix(y,e[1],.72)+Math.cos(a)*.09,l*.72],[mix(x,e[0],.72)+Math.sin(a)*.09,mix(y,e[1],.72)-Math.cos(a)*.09,l*.72],.022,.022,h||'#8a6c34',1],[e,[e[0]+Math.cos(a)*.04,e[1]+Math.sin(a)*.04,l+.12],.022,.018,'#4a2e1c']]};
const rArc=(a,c,h,w)=>{const o=[];let p=null;for(let i=0;i<=8;i++){const t=i/8,x=(t-.5)*w,q=[Math.cos(a)*x,Math.sin(a)*x,Math.sin(t*PI)*h-.02];if(p)o.push([p,q,.075-.03*t,.07-.03*t,c]);p=q}return o};
const RO={
 log:()=>pr([[[-.6,0,.13],[.55,.05,.12],.15,.13,'#4a3826'],[[.55,.05,.12],[.6,.05,.12],.12,.1,'#8a6c48'],[[-.3,.05,.2],[-.42,.28,.42],.045,.02,'#4a3826'],...rRock(3,9,['#4a6a2c','#5e8036','#3c5424'],.4,.07).map(([a,b,...q])=>[[a[0]*1.1,a[1]*.18,a[2]+.2],[b[0]*1.1,b[1]*.18,b[2]+.2],...q])],56,34,24,32),
 stump:()=>pr([[[0,0,0],[0,0,.26],.2,.16,'#4c3a28'],[[0,0,.27],[0,0,.28],.145,.14,'#94744c'],[[0,0,.285],[0,0,.29],.07,.06,'#6a4e30'],...[0,1.4,2.7,4,5.2].map(a=>[[Math.cos(a)*.14,Math.sin(a)*.14,.08],[Math.cos(a)*.36,Math.sin(a)*.36,0],.07,.02,'#46341f']),[[.12,.14,.2],[.14,.16,.22],.06,.05,'#5e8036'],[[-.2,.16,.03],[-.2,.16,.05],.055,.05,'#6a8a3a']],40,34,24,32),
 mush:()=>pr(rP(8,6,(i,r)=>{const[x,y]=rA(r,.24),h=.07+r()*.13;return[[[x,y,0],[x,y,h],.024,.02,'#cbbd9c'],[[x,y,h],[x,y,h+.025],.065+r()*.03,.035,['#a8502c','#8a3a22','#c07a3a'][i%3],.2]]}),32,24,16,34),
 bush:()=>pr(rP(11,34,(i,r)=>{const a=r()*TAU,l=.18+r()*.2;return[[[0,0,.03],[Math.cos(a)*l*.6,Math.sin(a)*l*.6,.16+r()*.14],.018,.03,['#3e5426','#55702f','#6e8a3c'][i%3]],[[Math.cos(a)*l*.6,Math.sin(a)*l*.6,.18+r()*.12],[Math.cos(a)*l,Math.sin(a)*l,.08+r()*.1],.03,.008,['#4a622c','#64803a','#84a04a'][i%3]]]}),36,32,22,34),
 roc0:()=>pr([...rRock(21,7,['#66665e','#7c7a70','#54534c'],.24,.17),...rRock(22,5,['#4e6a30','#62803a'],.2,.07).map(([a,b,...q])=>[[a[0],a[1],a[2]+.17],[b[0],b[1],b[2]+.17],...q])],44,32,22,32),
 sword:()=>pr([...rBl(0,0,.7,.62,'#a8b0b8'),...rRock(4,4,['#5a4a38','#48392a'],.13,.06)],28,38,30,34),
 slab:()=>pr([[[-.3,-.1,.07],[.2,-.14,.12],.11,.11,'#747a7e'],[[-.28,.06,.06],[.24,.02,.11],.11,.11,'#666c70'],[[-.2,.2,.05],[.1,.2,.07],.09,.08,'#585e62'],...rRock(6,7,['#5a6064','#7a8084','#44494c'],.42,.055)],46,30,20,32),
 colb:()=>pr([[[-.34,0,.17],[.3,.06,.17],.18,.18,'#7e8286',.2],[[.3,.06,.17],[.33,.06,.17],.15,.14,'#5c6064'],[[-.42,0,.17],[-.38,0,.17],.22,.22,'#8c9094',.2],...[-.2,0,.2].map(x=>[[x,.13,.24],[x+.02,.13,.24],.03,.03,'#5a5e62']),...rRock(7,6,['#6a6e72','#505458'],.42,.05)],52,36,24,32),
 chain:()=>pr(Array.from({length:12},(_,i)=>{const a=i*.55,r=.08+i*.028,b=a+.4;return[[Math.cos(a)*r,Math.sin(a)*r,.03],[Math.cos(b)*(r+.02),Math.sin(b)*(r+.02),i%2?.05:.03],.03,.03,i%2?'#8a8e94':'#5c6066',1]}).concat([[[.3,-.05,.02],[.4,-.05,.1],.05,.05,'#6a6e74',1]]),36,26,14,32),
 helm:()=>pr([[[0,0,.1],[0,.02,.18],.14,.12,'#7c828c',1],[[0,.1,.12],[0,.13,.06],.03,.02,'#5a606a',1],[[-.02,-.08,.26],[0,.08,.28],.03,.02,'#a02028'],[[.24,.1,.05],[.4,.18,.05],.05,.03,'#6a6e78',1],[[-.2,.18,.03],[-.36,.24,.03],.022,.02,'#5a3c22']],38,28,19,34),
 book:()=>pr([[[-.14,-.03,.05],[.02,.02,.05],.09,.09,'#5a1a24'],[[-.12,-.02,.1],[.02,.02,.1],.07,.07,'#d8c8a0'],[[.16,.14,.03],[.28,.1,.03],.07,.07,'#2a3a52'],[[.06,-.2,.02],[.14,-.2,.02],.06,.05,'#d0c09a'],[[-.24,.2,.02],[-.16,.22,.02],.05,.05,'#c8b890']],34,22,13,34),
 ics:()=>pr([...rCry(31,7,['#6aa8dc','#8cc4ee','#5490cc'],'#e4f6ff',.62,.2),...rRock(9,5,['#c4d8ee','#a8c4e4'],.28,.07)],40,40,31,34),
 snst:()=>pr([[[0,0,0],[0,0,.24],.17,.14,'#4c4440'],...rRock(12,7,['#eef4fc','#d4e0f2'],.15,.08).map(([a,b,...q])=>[[a[0],a[1],a[2]+.24],[b[0],b[1],b[2]+.24],...q]),...rRock(13,8,['#dce8f6','#b8cce6'],.34,.09)],42,36,25,32),
 snsw:()=>pr([...rBl(0,0,.9,.6,'#a8c0d4','#7a8494'),...rBl(.16,.1,2.4,.42,'#90a8bc','#7a8494'),...rRock(14,8,['#e8f0fa','#c4d4ea'],.24,.08)],36,40,31,34),
 icst:()=>pr([[[-.2,0,.12],[.12,.04,.13],.15,.12,'#a8cce8',.6],[[.12,.04,.13],[.3,.1,.13],.09,.07,'#c4e0f4',.6],[[-.36,.02,.12],[-.34,.02,.14],.12,.11,'#8cb8dc',.6],[[.0,.16,.1],[.18,.32,.04],.05,.035,'#b4d4ee',.6],...rCry(33,4,['#7ab4e0'],'#eaf8ff',.34,.26)],48,34,23,32),
 fung:()=>pr([...rP(15,5,(i,r)=>{const[x,y]=rA(r,.24),h=.1+r()*.24,w=.09+r()*.07;return[[[x,y,0],[x*1.2,y*1.2,h],.035,.028,'#d8b088'],[[x*1.2,y*1.2,h],[x*1.2,y*1.2,h+.04],w,w*.5,['#e0602a','#c43c22','#f08a3a'][i%3],.4],[[x*1.2+.03,y*1.2+.05,h+.06],[x*1.2+.03,y*1.2+.05,h+.06],.022,.022,'#ffe0a8',0,1]]})],38,36,26,34),
 pod:()=>pr([...[0,1.3,2.5,3.8,5].map(a=>[[Math.cos(a)*.34,Math.sin(a)*.34,0],[Math.cos(a)*.1,Math.sin(a)*.1,.16],.03,.05,'#5a2a1c']),[[0,0,.14],[0,0,.3],.17,.1,'#8a3a22',.5],[[.03,.09,.2],[.04,.11,.26],.07,.05,'#ff9a3a',0,1],[[-.1,.05,.2],[-.1,.06,.22],.035,.03,'#ffc060',0,1],[[0,0,.38],[.05,0,.46],.03,.008,'#5a2a1c']],36,34,25,34),
 root:()=>pr([...rArc(.5,'#6a3c26',.3,.95),...rArc(1.6,'#54301f',.16,.8),...rArc(2.6,'#7a4a2e',.22,.7)],52,36,24,32),
 spk:()=>pr(rP(17,9,(i,r)=>{const[x,y]=rA(r,.2),a=Math.atan2(y,x),h=.24+r()*.3;return[[[x,y,0],[x+Math.cos(a)*.08,y+Math.sin(a)*.08,h*.6],.034,.024,'#7a2620'],[[x+Math.cos(a)*.08,y+Math.sin(a)*.08,h*.6],[x+Math.cos(a)*.18,y+Math.sin(a)*.18,h],.024,.006,i%3?'#d85a34':'#ffb060']]}),38,36,26,34),
 rib:()=>pr([...rRib(5,.42,.2,'#d8c8a8'),[[-.42,0,.03],[.42,0,.04],.035,.035,'#b8a888']],48,40,28,34,PI*.3),
 skul:()=>pr([[[0,0,.12],[0,.03,.15],.15,.135,'#dccdae'],[[0,.13,.07],[0,.16,.05],.085,.07,'#c8b898'],[[-.055,.13,.14],[-.055,.14,.14],.035,.034,'#160a0c'],[[.055,.13,.14],[.055,.14,.14],.035,.034,'#160a0c'],[[.24,-.05,.03],[.42,.05,.03],.03,.028,'#cbbb9a'],[[-.2,.18,.02],[-.36,.1,.03],.026,.024,'#bbab8a']],40,28,19,34),
 inf:()=>pr(rP(19,11,(i,r)=>{const[x,y]=rA(r,.24),q=.05+r()*.075,e=i%4==0;return[[[x,y,q*.6],[x,y,q],q,q*.92,e?'#e8d8c4':['#8a2428','#a83434','#6a161e'][i%3],.7],...(e?[[[x+.01,y+q*.7,q*1.35],[x+.01,y+q*.7,q*1.35],q*.5,q*.5,'#c02018',.8],[[x+.01,y+q*.95,q*1.5],[x+.01,y+q*.95,q*1.5],q*.24,q*.24,'#100408']]:[])]}),38,30,20,34),
 obl:()=>pr([[[-.36,-.02,.12],[.16,.04,.14],.13,.11,'#6a4c4e'],[[.16,.04,.14],[.38,.07,.12],.1,.02,'#7e5c5a'],[[-.2,.1,.16],[-.18,.1,.17],.03,.03,'#ff6a44',0,1],[[-.04,.12,.17],[0,.12,.17],.022,.022,'#ff6a44',0,1],...rRock(24,7,['#5a3e42','#7a5856'],.4,.05)],48,30,20,32),
 jar:()=>pr([[[0,0,.05],[0,0,.24],.1,.125,'#b08a68',.2],[[0,0,.27],[0,0,.34],.12,.08,'#c49c74',.2],[[0,0,.4],[0,.02,.46],.08,.06,'#3e5a66',.5],[[-.09,.1,.2],[.09,.1,.2],.02,.02,'#d8a840',.8],[[.24,.12,.05],[.36,.16,.05],.07,.05,'#9a7454'],...rRock(25,4,['#8a6448'],.3,.035)],38,32,24,34),
 cry:()=>pr([...rCry(35,7,['#a81826','#c82434','#8a1020'],'#ff8a88',.56,.18),...rRock(26,5,['#4a1a22','#5e222a'],.28,.06)],40,40,31,34),
 iron:()=>pr([...[0,1,2,3,4].flatMap(i=>{const x=-.32+i*.16,h=.4+(i%2)*.12;return[[[x,0,0],[x+.02,0,h],.026,.022,'#5c5660',1],[[x+.02,0,h],[x+.02,0,h+.13],.035,.005,'#9a92a0',1]]}),[[-.38,0,.16],[.38,0,.16],.022,.022,'#4a444e',1],[[-.38,0,.32],[.38,0,.32],.022,.022,'#4a444e',1],[[.16,.04,.3],[.18,.05,.14],.03,.02,'#8a1420']],44,42,31,34,PI*.3),
 cnd:()=>pr([[[0,0,0],[0,0,.05],.15,.07,'#6a4a2c',1],[[0,0,.05],[0,0,.52],.03,.026,'#a07838',1],...[-1,0,1].flatMap(s=>[[[0,0,.4],[s*.17,0,.5],.022,.02,'#a07838',1],[[s*.17,0,.52],[s*.17,0,.68+(s?0:.08)],.032,.03,'#e4d4b4']])],30,44,34,34,PI*.4),
 thn:()=>pr([...rArc(.4,'#4e1a22',.36,.9),...rArc(2.1,'#64222c',.26,.8),...rP(27,12,(i,r)=>{const t=r()-.5,z=Math.cos(t*PI)*.32;return[[[Math.cos(.4)*t*.8,Math.sin(.4)*t*.8,z],[Math.cos(.4)*t*.8+(r()-.5)*.16,Math.sin(.4)*t*.8+(r()-.5)*.16,z+.12],.018,.004,'#c87a6a']]}),[[.02,.02,.36],[.03,.03,.38],.06,.05,'#d0283a',.3]],48,38,27,33),
 fea:()=>pr(rP(28,16,(i,r)=>{const a=r()*TAU,d=r()*.22,x=Math.cos(a)*d,y=Math.sin(a)*d,b=r()*TAU;return[[[x,y,.02+r()*.09],[x+Math.cos(b)*.22,y+Math.sin(b)*.22,.03+r()*.1],.034,.008,i%4?'#f4eeea':'#d8b8b8']]}),38,24,15,34),
 marb:()=>pr([[[-.24,-.04,.1],[.14,0,.12],.13,.12,'#e8dcd4',.4],[[-.02,0,.12],[0,0,.12],.135,.135,'#c89a48',.8],[[.1,0,.12],[.2,0,.12],.125,.11,'#dcd0c8',.3],[[.3,.16,.06],[.38,.16,.08],.08,.06,'#dccec6',.4],...rRock(29,6,['#e0d4cc','#c4b4b0'],.4,.05)],46,30,20,32),
 lily:()=>pr(rP(30,7,(i,r)=>{const[x,y]=rA(r,.24),h=.16+r()*.2;return[[[x,y,0],[x*1.15,y*1.15,h],.014,.012,'#5a7a3c'],...[0,2.1,4.2].map(a=>[[x*1.15,y*1.15,h],[x*1.15+Math.cos(a)*.07,y*1.15+Math.sin(a)*.07,h+.05],.03,.012,i%3?'#fff4ec':'#f0b8b8'])]}),36,32,23,34)};
for(const k in RO)OBJ['r_'+k]=RO[k];
// що де лежить: [біля країв, посередині]
const RSP={0:['log stump mush bush roc0 bush','mush bush roc0 sword'],1:['slab colb chain roc0','slab chain skul'],2:['helm book chain slab','helm sword book'],3:['ics snst ics','ics snsw'],4:['snst stump snsw log','snst snsw'],5:['ics icst snst','icst ics'],6:['fung root pod stump','fung root'],7:['fung spk pod','fung spk'],8:['root pod fung','root'],9:['spk rib inf skul','rib skul obl'],10:['obl jar inf rib','jar skul inf'],11:['jar obl inf skul','jar skul'],30:['cry rib thn skul','cry skul rib'],31:['iron cnd thn helm','helm chain cnd'],32:['thn cry iron skul','skul thn'],33:['marb fea lily','fea marb'],g:['bush lily roc0 mush','lily bush'],s:['jar rib roc0 skul','skul jar']};for(const k in RSP)RSP[k]=RSP[k].map(s=>s.split(' '));
/* --- великі малюнки на землі: печаті, мозаїки, кістяки, вирви, калюжі --- */
const RBG={0:['web','seal'],1:['mos','seal'],2:['mos','spl'],3:['star','fos'],4:['fos','star'],5:['mos','star'],6:['web','fos'],7:['web','spl'],8:['web','fos'],9:['fos','hole','fos'],10:['mos','spl','fos'],11:['mos','seal'],30:['seal','spl','hole','spl','fos'],31:['mos','spl','seal'],32:['seal','hole','fos','spl'],33:['mos','seal','spl']},
RBC={0:[[86,88,78],[54,58,46],[126,128,112]],1:[[84,92,98],[44,60,58],[130,138,142]],2:[[96,66,58],[58,24,30],[168,126,64]],3:[[120,164,206],[24,52,96],[226,246,255]],4:[[150,168,196],[92,106,138],[236,244,255]],5:[[104,152,206],[34,66,124],[222,240,255]],6:[[110,58,36],[56,24,16],[190,104,56]],7:[[140,46,38],[70,18,22],[240,130,70]],8:[[104,60,40],[48,24,18],[186,112,68]],9:[[116,58,50],[48,16,20],[255,110,54]],10:[[134,84,72],[62,28,34],[196,128,92]],11:[[98,72,88],[42,26,46],[206,150,70]],30:[[108,24,30],[44,4,12],[255,74,50]],31:[[120,62,58],[52,14,24],[214,146,76]],32:[[92,48,56],[36,12,22],[255,70,66]],33:[[232,214,204],[178,132,136],[232,188,96]]};
const RBS={};function rBig(k,n,sd){const id=k+n+sd;if(RBS[id])return RBS[id];rnT();const C=RBC[n];
 if(k=='fos'){const ice=n==3||n==4,c1=ice?'#a8c0d8':n<9?'#a88a68':'#c4a88c',c2=ice?'#7c98b8':n<9?'#806448':'#9a7a66',P=[];for(let i=0;i<13;i++){const x=(i-6)*.2,w=.62*Math.sin((i+2)/15*PI),y0=Math.sin(i*.34+sd)*.12;P.push([[x,y0-.05,.03],[x,y0+.05,.05],.085,.08,i&1?c1:c2]);if(i>1&&i<11)for(const s of[-1,1]){if((i*7+sd*3+s)%9==0)continue;P.push([[x,y0+s*.06,.05],[x+.08,y0+s*w*.6,.13],.05,.045,c1],[[x+.08,y0+s*w*.6,.13],[x-.02,y0+s*w,.0],.045,.02,c2])}}const h=Math.sin(6.6*.34+sd)*.12;P.push([[1.44,h,.1],[1.68,h,.09],.2,.15,c1],[[1.7,h-.06,.06],[1.98,h-.03,.05],.09,.04,c2],[[1.66,h+.15,.16],[1.68,h+.16,.16],.06,.055,'#120a0c'],[[1.5,h+.2,.12],[1.36,h+.42,.02],.05,.015,c1]);const im=render(P,.4+sd*1.1,170,92,85,48,36);return RBS[id]=im}
 const W=150,H=76,c=cnv(W,H),im=new ImageData(W,H),d=im.data,gl=n==9||n==30||n==32;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=(x-W/2+.5)/24,Y=(y-H/2+.5)/12,r=Math.hypot(X,Y),a=Math.atan2(Y,X)+PI+sd*.7,nz=rnN(x*3+sd*40,y*6),bn=rnB(X*14+sd*50+99,Y*14+60),i=(y*W+x)*4;let q=null,al=1;
  if(k=='seal'){const an=(r0,w)=>{const e=Math.abs(r-r0);return e<w};let on=an(2.75,.055)||an(2.4,.045)||an(1.25,.045);if(!on&&r>2.45&&r<2.7){const s=a/TAU*18,f=s%1,ii=s|0,rr=(r-2.45)/.25;on=ii%3==0?Math.abs(f-.5)<.09:ii%3==1?Math.abs(f-.3-rr*.4)<.1||rr<.25&&f>.3&&f<.7:Math.abs(rr-.5)<.2&&f>.25&&f<.75}
   if(!on&&r<2.4)for(let t=0;t<7&&!on;t++){const w=t*TAU*3/7,w2=w+TAU*3/7,x1=Math.cos(w)*2.36,y1=Math.sin(w)*2.36,x2=Math.cos(w2)*2.36,y2=Math.sin(w2)*2.36,L=Math.hypot(x2-x1,y2-y1);on=Math.abs((x2-x1)*(Y-y1)-(y2-y1)*(X-x1))/L<.045&&(X-x1)*(x2-x1)+(Y-y1)*(y2-y1)>0&&(X-x2)*(x1-x2)+(Y-y2)*(y1-y2)>0}
   if(on&&bn>.30){if(gl){const l=.45+nz*.75;q=[C[2][0]*l,C[2][1]*l*l,C[2][2]*l*l]}else q=C[1].map(v=>v*(.5+nz*.4))}else if(r<2.85&&bn>.30){q=C[1];al=.30}}
  else if(k=='mos'){if(r<2.9&&bn>.24+Math.max(0,r-2)*.16){const ring=r<.5?0:r<1.25?1:r<1.9?2:r<2.55?3:4,ns=[1,8,16,16,40][ring],s=a/TAU*ns+(ring&1)*.5,f=s%1,ii=s|0,ed=Math.min(f,1-f)*TAU/ns*r,rs=[0,.5,1.25,1.9,2.55][ring],re=[.5,1.25,1.9,2.55,2.9][ring],er=Math.min(r-rs,re-r);let cc=ring==0?C[2]:ring==4?ii&1?C[2]:C[1]:(ii+ring)&1?C[0]:C[1].map((v,j)=>mix(v,C[0][j],.35));if(ring==2&&Math.abs(f-.5)<.2*(1-Math.abs((r-1.575)/.325)))cc=C[2];const l=(.62+nz*.5+hash(ii+ring*40,sd)*.24)*(ed<.05||er<.05?.36:ed<.1&&Y<0||er<.1&&Y<0?1.25:1);q=cc.map(v=>v*l);al=.92}}
  else if(k=='spl'){const ws=1.35+Math.abs(rnB(a*7.2+sd*30,4)-.5)*4.4,sat=rnB(X*22+sd*9,Y*22+9);if(r<ws||r<2.9&&sat>.8){const e=clamp((ws-r)*4,0,1),cc=n==7?[[150,48,16],[232,120,40]]:[[60,2,8],[146,12,22]],sh=rnB((X-Y)*8+30,(X+Y)*30);let l=.55+nz*.35+(e<.3?.35:0)+(sh>.7&&e>.7?(sh-.7)*6:0);q=[0,1,2].map(j=>mix(cc[0][j],cc[1][j],nz)*l);al=.88}}
  else if(k=='hole'){const cr=Math.abs(rnB(Math.cos(a)*20+40,Math.sin(a)*20+40)-.5),w=clamp(1-r/3,0,1);if(r<1.15+bn*.4){const e=(1.15+bn*.4-r),l=e<.16?1.5:.32;q=e<.16?C[0].map(v=>v*(Y>0?.6:1.4)):e<.5&&Y<0?C[0].map(v=>v*(.4+nz*.5)):(nz>.62&&gl?[C[2][0]*.9,C[2][1]*.6,C[2][2]*.5]:C[1].map(v=>v*l));al=.95}else if(cr<.045*w){q=gl&&cr<.02*w?C[2].map((v,j)=>v*(j?.7:1)):[14,4,8]}else if(r<2.9){q=[16,6,10];al=.5*w}}
  else if(k=='star'){const cr=Math.abs(rnB(Math.cos(a)*26+90+r*.7,Math.sin(a)*26+90)-.5),w=clamp(1-r/3.1,0,1),rg=Math.min(Math.abs(r-.9-bn*.3),Math.abs(r-1.8-bn*.5));if(cr<.05*w||rg<.05*w&&bn>.4){q=C[2];al=.85}else if(r<.35){q=C[1]}else if(r<2.6){q=C[1];al=.32*w}}
  else if(k=='web'){const sw=a*3.5+Math.sin(r*2.2+a*2)*.55+sd,f=Math.abs((sw/PI%1+1)%1-.5)*r*.9,w=.15*(1.25-r/2.9);if(r<2.8&&f<w){const l=(.55+(1-f/w)*.75)*(.7+nz*.5);q=[0,1,2].map(j=>mix(C[1][j],C[2][j],.25+nz*.4)*l)}else if(r<2.8&&f<w*1.7){q=[8,6,6];al=.42}}
  if(!q||r>2.95)continue;const ed=clamp((3-r)*3,0,1);d[i]=q[0];d[i+1]=q[1];d[i+2]=q[2];d[i+3]=255*al*ed}
 c.getContext('2d').putImageData(im,0,0);return RBS[id]=c}
/* --- тіні: силует малюнка лягає на землю --- */
const RSI=new WeakMap(),rSil=im=>{let c=RSI.get(im);if(c)return c;const oy=Math.max(4,Math.min(im.height,(im.oy||im.height)+1)),w=Math.max(1,im.width>>1),h=Math.max(1,oy>>1);c=cnv(w,h);const x=c.getContext('2d');if(im.al){const I=x.createImageData(w,h),d=I.data,m=im.al;for(let i=0,k=Math.min(w*h,m.length);i<k;i++)if(m[i]){d[i*4]=5;d[i*4+1]=2;d[i*4+2]=8;d[i*4+3]=m[i]}x.putImageData(I,0,0);c.fw=im.width;c.fh=oy;RSI.set(im,c);return c}x.drawImage(im,0,0,im.width,oy,0,0,w,h);x.globalCompositeOperation='source-in';x.fillStyle='#050208';x.fillRect(0,0,w,h);c.fw=im.width;c.fh=oy;RSI.set(im,c);return c};
// a, b де стоять ноги; dx, dy куди й наскільки падає тінь від кожної точки висоти
const rShd=(x,im,a,b,dx,dy,al)=>{const c=rSil(im),kx=c.fw/c.width,ky=c.fh/c.height;x.globalAlpha=al;x.setTransform(kx,0,-dx*ky,-dy*ky,a-c.fw/2+c.fh*dx,b+c.fh*dy);x.drawImage(c,0,0);x.setTransform(1,0,0,1,0,0);x.globalAlpha=1};
const RSD=[.92,-.34];
/* карта готується один раз: розсипати дрібниці, розкласти великі малюнки, виміряти глухі закутки */
const RWF=new Set([0,3,4,6,7,9,10]);
function richMap(m,n){m.rch=1;const{g:G,wl,lz}=m,r=rng((S.a.seed|0)*31+n*977+S.tw*13+5),bz=new Uint8Array(N*N),mk=(x,y,q)=>{for(let b=-q;b<=q;b++)for(let a=-q;a<=q;a++){const X=(x|0)+a,Y=(y|0)+b;if(X>=0&&Y>=0&&X<N&&Y<N)bz[Y*N+X]=1}};
 for(const o of m.obj)mk(o.x,o.y,o.k=='prop'||o.k=='bar'?1:2);if(m.start)mk(m.start.x,m.start.y,2);m.big=[];const cmp=S.tw==1||S.tw==3||S.tw==6,cell=[];for(let y=3;y<N-3;y++)for(let x=3;x<N-3;x++)if(G[y*N+x])cell.push(y*N+x);
 // великі: не ближче одинадцяти плиток один до одного
 const wn=Math.min(70,cell.length/95|0);for(let t=0;t<wn*7&&m.big.length<wn;t++){const i=cell[r()*cell.length|0],x=i%N,y=i/N|0;if(bz[i]||m.big.some(b=>Math.hypot(b.x-x,b.y-y)<(m.arena?7:11)))continue;let ok=1;for(let b=-2;b<3&&ok;b++)for(let a=-2;a<3;a++)if(!G[(y+b)*N+x+a]||lz&&lz[(y+b)*N+x+a]!=lz[i]){ok=0;break}if(!ok)continue;const z=lz?lz[i]:0,k=rZone(n,z);if(k=='g'||k=='s')continue;const L=RBG[k];if(L)m.big.push({x:x+.5,y:y+.5,n:k,k:L[(m.big.length+(r()<.3?1:0))%L.length],s:r()*4|0})}
 let c=0;m.rdc=[];for(const i of cell){if(bz[i]||c>900)continue;const x=i%N,y=i/N|0;let ed=0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)if(!G[i+b*N+a])ed=1;const p=r(),lim=(ed?.15:.021)*(cmp?.35:1);if(p>lim)continue;const z=lz?lz[i]:0;if(z==2&&n==6)continue;const L=RSP[rZone(n,z)];if(!L)continue;const K=L[ed?0:1],k='r_'+K[r()*K.length|0],e=[x+.2+r()*.6,y+.2+r()*.6,k,0];m.dec.push(e);m.rdc.push(e);mk(x,y,1);c++}
 // відстань углиб хащі й місця, де дерево нікого не закриє
 if(RWF.has(n)&&S.tw!=3){const D=new Uint8Array(N*N).fill(99),q=[];for(let i=0;i<N*N;i++)if(G[i]||wl[i]){D[i]=0;q.push(i)}for(let h=0;h<q.length;h++){const i=q[h],x=i%N,y=i/N|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X<0||Y<0||X>=N||Y>=N||D[Y*N+X]<=D[i]+1)continue;D[Y*N+X]=D[i]+1;q.push(Y*N+X)}}m.vd=D;m.vt=new Uint8Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;if(!D[i])continue;const h=r();let ok=1;for(let k=0;k<8&&ok;k++)for(let s=-2;s<4;s++){const X=x-k+s,Y=y-k-s+1;if(X>=0&&Y>=0&&X<N&&Y<N&&G[Y*N+X]){ok=0;break}}m.vt[i]=ok&&h<.2?1:h>.72?2:0}}}
const vdk=d=>d>7?.12:.52-d*.055;
function richDeco(x,cx,cy,n,t){const X0=cx*8,Y0=cy*8,at=(X,Y)=>[(X-X0-Y+Y0)*16+128,(X-X0+Y-Y0)*8],hit=(a,b,l,u,r_,d)=>a+r_>0&&a-l<256&&b+d>0&&b-u<130;x.save();x.imageSmoothingEnabled=false;x.globalCompositeOperation='source-atop';
 for(const o of M.big){const[a,b]=at(o.x,o.y);if(!hit(a,b,86,48,86,48))continue;const im=rBig(o.k,o.n,o.s);x.globalAlpha=o.k=='fos'?.92:.86;if(o.k=='fos'&&(o.n==3||o.n==4))x.globalAlpha=.5;x.drawImage(im,a-im.width/2|0,b-im.height/2|0);x.globalAlpha=1}
 x.imageSmoothingEnabled=true;const D=n==33?.42:n==3||n==4?.5:.6,sh=(im,a,b,k)=>{if(im&&im.width>3&&hit(a,b,im.width*.5,im.height*.3+4,im.width*.5+im.height*.95,6))rShd(x,im,a,b,RSD[0],RSD[1],D*(k||1))};
 // дерева й каміння по краях
 if(OPN(n))for(let Y=Math.max(0,Y0-4);Y<Math.min(N,Y0+16);Y++)for(let X=Math.max(0,X0-13);X<Math.min(N,X0+10);X++){const i=Y*N+X,w=M.wl[i];if(!w||w>2)continue;const h=hash(i,5),lz=M.lz?M.lz[i]:0,tr=t['tr'+lz]||t.tr,lo=t['lo'+lz]||t.lo;if(!tr||!lo)continue;const im=w==2&&h<.62?tr[h/.62*tr.length|0]:lo[h*4|0],[a,b]=at(X,Y);sh(im,a,b+9)}
 for(const o of M.obj){if(Math.abs(o.x-X0-4)>16||Math.abs(o.y-Y0-4)>16)continue;const im=o.k=='prop'?ob(o.im):/^(torch|braz|stash|chest|shrine|bar)$/.test(o.k)&&OBJ[o.k]?ob(o.k):null;if(im){const[a,b]=at(o.x,o.y);sh(im,a,b)}}
 for(const o of M.dec){if(Math.abs(o[0]-X0-4)>9||Math.abs(o[1]-Y0-4)>9||o[2]=='stain')continue;const k=o[2]=='tuft'?'tuft'+o[3]:o[2];if(!OBJ[k]||/^(snw|crk4|bld5|lf3)$/.test(k))continue;const[a,b]=at(o[0],o[1]);sh(ob(k),a,b,.9)}
 // хаща за межею: темні дерева й кущі, куди не дійти
 if(M.vt){x.imageSmoothingEnabled=false;const L=[];for(let Y=Math.max(0,Y0-3);Y<Math.min(N,Y0+17);Y++)for(let X=Math.max(0,X0-3);X<Math.min(N,X0+17);X++){const i=Y*N+X,v=M.vt[i];if(v&&M.vd[i]<9)L.push([X+Y,X,Y,v,i])}L.sort((a,b)=>a[0]-b[0]);for(const[,X,Y,v,i]of L){const lz=M.lz?M.lz[i]:0,tr=t['tr'+lz]||t.tr,lo=t['lo'+lz]||t.lo,im=v==1?tr[hash(i,5)*tr.length|0]:lo[hash(i,6)*4|0];if(!im||im.width<3)continue;const[a,b]=at(X,Y);if(!hit(a,b,im.width/2,im.height,im.width/2,20))continue;x.drawImage(rDim(im,Math.min(7,M.vd[i])),a-im.width/2|0,b+9-(im.oy||im.height)|0)}}
 x.restore()}
const RDM={},rDim=(im,d)=>{const q=d>4?1:0,id=im.rid||(im.rid='d'+Math.random()),k=id+q;if(RDM[k])return RDM[k];const c=cnv(im.width,im.height),x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=q?'rgba(3,3,7,.74)':'rgba(3,3,7,.5)';x.fillRect(0,0,c.width,c.height);return RDM[k]=c};

/* --- тіні живих: лягають від найближчого вогню, а без нього від місяця --- */
let RLG=[];const rDir=(a,b)=>{let x=RSD[0]*.9,y=RSD[1]*.9,w=.9;for(const l of RLG){const X=a-l[0],Y=(b-12-l[1])*1.7,d=Math.hypot(X,Y);if(d<14||d>l[2]*1.15)continue;const k=(1-d/(l[2]*1.15))*2.6;x+=X/d*.95*k;y+=Y/d*.5*k;w+=k}return[x/w,y/w]};
function richShadows(){if(S.tw==8||GF.l>1)return;richMarks();g.imageSmoothingEnabled=true;const al_=S.a.n>14?.36:.5,put=(im,x,y,z,k)=>{if(!im||im.width<3)return;const[a,b]=iso(x,y);if(a<-90||a>LW+90||b<-20||b>LH+90)return;const[dx,dy]=rDir(a,b);rShd(g,im,a+(z||0)*.5,b-1,dx,dy,al_*(k||1))};
 for(const e of es)if(e.hp>0&&(FQ.l<2&&!GF.l||e.d&&e.d.boss)&&!(e.al&&e.al<.3)&&!(e.rz_>0)&&!(e.ri>0)&&e.k!='ghos'&&!(e.k=='pus'&&tnOn())){const[a,b]=iso(e.x,e.y);if(a<-90||a>LW+90||b<-20||b>LH+120)continue;const[an,i]=fix(...anim(e));put(frame(e.k,an,i,e.dir||0),e.x,e.y,e.jz||(e.d&&e.d.fly?9:0),e.d&&e.d.fly?.6:1)}
 for(const e of al)if(!e.gh){const[an,i]=fix(...anim(e));put(frame(e.k,an,i,e.dir||0),e.x,e.y,0,.8)}
 for(const o of M.obj){if(o.k!='npc'&&o.k!='guard'&&o.k!='merch'||o.n=='tin'||Math.abs(o.x-P.x)+Math.abs(o.y-P.y)>40)continue;put(o.k=='npc'?frame(o.n,...npcAn(o),2):o.k=='merch'?frame('merch','idle',(T*3|0)%4,2):frame(o.sk||'mek','idle',(T*2.4+o.x|0)%4,o.dir==null?2:o.dir),o.x,o.y)}
 if(!P.hid&&P.hp>0&&!(P.fall!=null&&P.fall>0)){const f=richP();put(frame(P.form||S.p.cls,f[0],f[1],f[2]),P.x,P.y,P.jz||0)}
 g.imageSmoothingEnabled=false}
// поза героя зараз, та сама, що й у малюванні
function richP(){let an='idle',i=(T*3|0)%4;const hu=LOOK[P.form||S.p.cls][0]=='human';if(P.roll>0){if(hu){an='roll';i=clamp((1-P.roll/RL)*9|0,0,8)}else{an='walk';i=(P.fr|0)%8}}else if(P.at>0){an=P.an||'atk';i=clamp((1-P.at/P.atm)*FR[an]|0,0,FR[an]-1)}else if(P.mv){an='walk';i=(P.fr|0)%8}else if(P.xa&&P.xa.t>0){an=P.xa.a;i=clamp((1-P.xa.t/P.xa.m)*FR[an]|0,0,FR[an]-1)}else if(P.hit>0){an='hurt';i=1}return[an,i,P.spin>0?(T*16|0)%8:P.dir]}
/* --- повітря: клубчастий туман, безодня під островами, промені крізь крони --- */
const RFG={};function rFog(c,th,k){const id=c+th+k;if(RFG[id])return RFG[id];rnT();const o=cnv(512,256),x=o.getContext('2d'),I=x.createImageData(512,256),d=I.data,q=hx(c);for(let y=0;y<256;y++)for(let X=0;X<512;X++){const v=rnB(X*.5,y)*.6+rnB(X+77,y*2+31)*.4,a=clamp((v-th)/(.92-th),0,1),i=(y*512+X)*4;d[i]=q[0];d[i+1]=q[1];d[i+2]=q[2];d[i+3]=255*Math.pow(a,k)}x.putImageData(I,0,0);return RFG[id]=o}
const rTile=(im,ox,oy,al)=>{const w=im.width,h=im.height;ox=((ox%w)+w)%w|0;oy=((oy%h)+h)%h|0;g.globalAlpha=al;for(let y=oy-h;y<LH;y+=h)for(let x=ox-w;x<LW;x+=w)if(x>-w&&y>-h)g.drawImage(im,x,y);g.globalAlpha=1};
const RAF={0:['#5c7a70',.15],1:['#3e6678',.17],2:['#6a3630',.15],3:['#a8c8ec',.16],4:['#b0c4e4',.17],5:['#6ea4e0',.15],6:['#8a4a30',.15],7:['#94323a',.15],8:['#a04a20',.17],9:['#96302c',.16],10:['#8a4a44',.15],11:['#5e4468',.17],30:['#8c1420',.17],31:['#7c2424',.14],32:['#84202c',.17],33:['#ffe8e0',.17],35:['#5a5254',.18],38:['#5ab0b0',.13]};
// безодня: два шари, що пливуть повільніше за землю
const RVD={8:['#8a2c10','#ff8a3a'],11:['#3a2450','#8a4a6a'],30:['#6e0814','#e03a30'],31:['#5a0a14','#c83428'],32:['#64081a','#e02a3c'],33:['#b06a72','#ffe6dc'],35:['#3a2a2c','#8a4430'],38:['#0c3a52','#4a3a8a']};
function richVoid(n){const v=RVD[n];if(!v||calm||GF.l)return;rTile(rFog(v[0],.30,1.1),-cam[0]*.35+T*5,-cam[1]*.35+T*1.5,n==33?.5:n>29?.36:.62);rTile(rFog(v[1],.66,1.6),-cam[0]*.55-T*7,-cam[1]*.55+T*3,n==33?.55:n>29?.22:.34)}
const RVGS={};function richVig(d,W,H){const id=W+'_'+H;let c=RVGS[id];if(!c){if(Object.keys(RVGS).length>6)for(const k in RVGS)delete RVGS[k];c=RVGS[id]=cnv(W,H);const x=c.getContext('2d'),G=x.createRadialGradient(W/2,H*.45,H*.5,W/2,H*.45,Math.hypot(W,H)*.60);G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(1,'rgba(0,0,6,.3)');x.fillStyle=G;x.fillRect(0,0,W,H)}d.drawImage(c,0,0)}
const RBM={};function rBeam(c){if(RBM[c])return RBM[c];const o=cnv(150,260),x=o.getContext('2d'),I=x.createImageData(150,260),q=hx(c);for(let y=0;y<260;y++)for(let X=0;X<150;X++){const u=X-(260-y)*.34,w=24+y*.12,k=1-Math.abs(u-w)/w;if(k<=0)continue;const i=(y*150+X)*4;I.data[i]=q[0];I.data[i+1]=q[1];I.data[i+2]=q[2];I.data[i+3]=255*k*k*(1-Math.abs(y/260-.55)*1.6>0?1-Math.abs(y/260-.55)*1.6:0)}x.putImageData(I,0,0);return RBM[c]=o}
const RBMC={0:'#9ab8c8',4:'#c0d4f0',6:'#e89a58',7:'#f0a070',33:'#fff0d0'};
const aiR=air;air=function(n,LG){aiR(n,LG);if(calm||GF.l||FQ.l||S.tw==8||S.tw==3&&n==20)return;const f=RAF[n];if(f){rTile(rFog(f[0],.44,1.35),-cam[0]*1.08+T*10,-cam[1]*1.08+T*2,f[1]*1.7)}
 const b=RBMC[n];if(b){g.globalCompositeOperation='lighter';const im=rBeam(b),wr=(v,m)=>((v%m)+m)%m;for(let i=0;i<5;i++){const x=wr(hash(i,71)*900-cam[0],LW+320)-170,y=wr(hash(i,72)*620-cam[1],LH+320)-190;g.globalAlpha=(.10+.05*Math.sin(T*.5+i*2))*(n==33?1.5:1);g.drawImage(im,x|0,y|0)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}};
/* --- світло: купа спалахів в одному місці більше не засліплює --- */
function richGlow(LG){const B=new Map(),gA=glA();g.globalCompositeOperation='lighter';for(const l of LG){if(l[2]>150)continue;const k=(l[0]/30|0)*999+(l[1]/22|0),c=B.get(k)||0;B.set(k,c+1);if(c>(GF.l?0:3))continue;const r=Math.round(l[2]*.45/8)*8||8,i=glow(r,l[3]);g.globalAlpha=[.3,.14,.08,.05][c]*gA;g.drawImage(i,l[0]-r|0,l[1]-i.height/2|0)}g.globalAlpha=1;g.globalCompositeOperation='source-over';RLG=LG.filter(l=>l[2]>=58&&l[2]<=170).slice(0,40)}
// героя й боса видно навіть крізь полум'я та вибухи: їхній малюнок проступає поверх ефектів
function richSee(){if(DEMO||P.hp<=0||P.hid)return;const see=(x,y,R)=>{let c=0;for(const f of fire)if(Math.hypot(f.x-x,f.y-y)<f.r+R)c++;for(const f of fx)if((f.k=='x'||f.k=='u'||f.k=='h'||f.k=='q'||f.k=='r')&&Math.hypot(f.x-x,f.y-y)<R+1)c++;for(const f of pr_)if(Math.hypot(f.x-x,f.y-y)<R)c+=.5;return Math.min(.62,c*.24)};
 const a=see(P.x,P.y,.8);if(a>.1){const f=richP(),im=frame(P.form||S.p.cls,f[0],f[1],f[2]),[x,y]=iso(P.x,P.y);g.globalAlpha=a;g.drawImage(im,Math.round(x-im.width/2),Math.round(y-im.oy-(P.jz||0)));g.globalAlpha=1}
 if(boss&&boss.hp>0&&boss.d&&!(boss.k=='pus'&&tnOn())&&(!boss.al||boss.al>.5)){const b=see(boss.x,boss.y,boss.r+.6)*.8;if(b>.1){const[an,i]=fix(...anim(boss)),im=frame(boss.k,an,i,boss.dir||0),[x,y]=iso(boss.x,boss.y);g.globalAlpha=b;g.drawImage(im,Math.round(x-im.width/2),Math.round(y-im.oy-(boss.jz||0)));g.globalAlpha=1}}}

/* --- готові спрайти ворогів і босів: чіткіша фактура, світло зліва згори, холодна тінь справа --- */
function rSpr(I){const w=I.width,h=I.height;if(w<4||h<4)return;const s=I.data,o=new Uint8ClampedArray(s),W4=w*4;for(let y=1;y<h-1;y++)for(let x=1,i=(y*w+1)*4;x<w-1;x++,i+=4){if(s[i+3]<40)continue;const L=i-4,Q=i+4,U=i-W4,D=i+W4,a=s[L+3],b=s[Q+3],c=s[U+3],d=s[D+3],eL=a<40||c<40,eR=b<40||d<40,A=eL&&!eR,B=eR&&!eL,k=A?1.24:B?.8:1,m=(a>40)+(b>40)+(c>40)+(d>40);
 for(let q=0;q<3;q++){const v=s[i+q],n=(a>40?s[L+q]:0)+(b>40?s[Q+q]:0)+(c>40?s[U+q]:0)+(d>40?s[D+q]:0);o[i+q]=(v+(v-(m?n/m:v))*(.95-v*.0026)+(v-112)*.10)*k+(A?q?q>1?6:9:12:B?q?q>1?9:0:-2:0)}}I.data.set(o)}

/* --- сліди бою: підпалини після вибухів, дим, кров під полеглими --- */
let RMK=[],RMM=null;const RMS={};function rMark(k){if(RMS[k])return RMS[k];rnT();const W=k=='smk'?48:84,H=k=='smk'?40:42,c=cnv(W,H),x=c.getContext('2d'),I=x.createImageData(W,H),d=I.data,sd=k.charCodeAt(1)*13;for(let y=0;y<H;y++)for(let X=0;X<W;X++){const a=(X-W/2+.5)/(W/2),b=(y-H/2+.5)/(H/2),r=Math.hypot(a,b),w=Math.atan2(b,a),n=rnN(X*5+sd,y*9),q=rnB(Math.cos(w)*18+sd,Math.sin(w)*18+40),i=(y*W+X)*4;
  if(k=='smk'){const v=clamp(1.05-r-rnB(X*3,y*3)*.6,0,1);d[i]=54;d[i+1]=48;d[i+2]=50;d[i+3]=v*190;continue}
  if(k[0]=='s'){const v=clamp((.55+q*.5-r)*2.6,0,1);if(v<=0)continue;d[i]=12+n*16;d[i+1]=8+n*10;d[i+2]=8+n*9;d[i+3]=v*(150+n*70);continue}
  const e=.42+Math.abs(q-.5)*1.5-r,sat=r<.96&&rnB(X*6+sd,y*12)>.83;if(e<=0&&!sat)continue;const l=.5+n*.45+(e<.12?.25:0);d[i]=112*l;d[i+1]=10*l;d[i+2]=14*l;d[i+3]=215}x.putImageData(I,0,0);return RMS[k]=c}
function richMarks(){if(DEMO)return;if(RMM!==M){RMM=M;RMK=[]}for(const f of fx)if(f.k=='x'&&!f.rm&&f.r>.5){f.rm=1;RMK.push({x:f.x,y:f.y,r:f.r,t:T,k:'s'+(RMK.length%3)});if(RMK.length>36)RMK.shift()}
 g.imageSmoothingEnabled=false;const put=(k,x,y,r,al)=>{const im=rMark(k),[a,b]=iso(x,y),w=r*46|0,h=w*im.height/im.width|0;if(a<-w||a>LW+w||b<-h||b>LH+h)return;g.globalAlpha=al;g.drawImage(im,a-w/2|0,b-h/2|0,w,h)};
 for(const m of RMK){const q=T-m.t;if(q>=0&&q<16)put(m.k,m.x,m.y,m.r*1.25,.8*Math.min(1,(16-q)/5))}
 for(const c of corp)if(!c.bx&&!/^(skel|bone|mb2|ghos|igol|sgol|iknt|orb4|mirr)$/.test(c.k)&&c.age>.25)put('b'+((c.x*7|0)%3),c.x,c.y,Math.min(1,(c.age-.25)*2.5)*(c.boss?2.6:1.05),.8);g.globalAlpha=1}
// дим здіймається над місцем вибуху вже поверх постатей
function richSmoke(){if(calm||DEMO||GF.l)return;const im=rMark('smk');for(const m of RMK){const q=T-m.t;if(q<.12||q>1.7)continue;const k=(q-.12)/1.58,[a,b]=iso(m.x,m.y);for(let i=0;i<3;i++){const w=(16+m.r*9)*(.6+k*1.1)*(1-i*.16)|0;g.globalAlpha=.5*(1-k)*(1-i*.2);g.drawImage(im,a-w/2+Math.sin(i*2.6+m.t)*m.r*9|0,b-10-k*(26+i*13)-w*.4|0,w,w*.8|0)}}g.globalAlpha=1}
/* --- гра сама стежить за плавністю: якщо комп'ютер кілька секунд поспіль не встигає, прибирає спершу серпанок і промені, потім тіні натовпу --- */
const FQ={l:0,p:0,s:0,n:0,b:0};function fqTick(){const t=performance.now(),d=t-FQ.p;FQ.p=t;if(mode!='play'||RW.fd||!(d<250)||document.hidden){FQ.s=FQ.n=0;return}FQ.s+=d;FQ.n++;if(FQ.s<2500)return;const a=FQ.s/FQ.n;FQ.s=FQ.n=0;if(a<23){FQ.b=0;return}if(++FQ.b>1&&FQ.l<2){FQ.l++;FQ.b=0}}
/* --- земля наперед і без затримок --- */
// RW.k: 1 рахують окремі потоки, 2 потоків нема, тож по кілька рядків за кадр тут само, 0 усе одразу (без браузера)
const RW={k:typeof Worker=='undefined'||self.BOT?0:1,w:null,j:new Map(),id:0,dn:[],sl:[],seen:new WeakSet(),fd:0,t0:0,t1:0,u:0};
// потокам іде сама функція, а не обгортка з veil.js: обгортка безіменна, і потік із нею не запускався
const RPX=richPix.toString();
function rwInit(){if(RW.w||RW.k!=1)return;RW.w=[];try{const f=a=>a.map(([k,v])=>`${k}=${typeof v=='function'?v:JSON.stringify(v)}`).join(',');
 const u=URL.createObjectURL(new Blob([`let M={},RN=null;const ${f([['N',N],['clamp',clamp],['mix',mix],['hash',hash],['RM',RM],['RCL',RCL],['rWal',rWal],['rZone',rZone],['OPN',OPN],['vdk',vdk],['rnB',rnB],['rnN',rnN]])},rnT=()=>RN;${RPX}
onmessage=e=>{const q=e.data;if(q.rn)RN=q.rn;else if(q.g)M=q;else{if(!M.vfd)richPix(new Uint8ClampedArray(q.b),q.cx,q.cy,q.n);postMessage({id:q.id,b:q.b},[q.b])}}`],{type:'text/javascript'}));
 const c=clamp((navigator.hardwareConcurrency||4)-2,1,3);for(let i=0;i<c;i++){const w=new Worker(u);w.onerror=rwOff;w.onmessage=e=>{w.q--;const j=RW.j.get(e.data.id);if(!j)return;RW.j.delete(j.id);j.I=new ImageData(new Uint8ClampedArray(e.data.b),256,130);RW.dn.push(j)};w.q=0;w.postMessage({rn:rnT()});RW.w.push(w)}}catch(e){rwOff()}}
function rwOff(){if(RW.k!=1)return;RW.k=2;for(const w of RW.w||[])w.terminate();RW.w=[];for(const j of RW.j.values()){j.I=j.r.o.getContext('2d').getImageData(0,0,256,130);j.y=0;RW.sl.push(j)}RW.j.clear()}
// попросити шматок: r основа, яку видно одразу; swap, коли стара земля лишається на екрані, поки нова не готова
function flAsk(cx,cy,n,t,swap){const r=flBase(cx,cy,n,t),k=cy*32+cx;if(!r.raw){if(swap){FLC.c.set(k,r);fgSwap(FLC,k)}return r}const j={id:++RW.id,F:FLC,M,k,cx,cy,n,t,r,swap};(FLC.j||(FLC.j=new Map())).set(k,j.id);const I=r.o.getContext('2d').getImageData(0,0,256,130);
 if(RW.k==1){let w=RW.w[0];for(const q of RW.w)if(q.q<w.q)w=q;if(w.m!==M||w.v!==(M.rv|0)){w.m=M;w.v=M.rv|0;w.postMessage({g:M.g,wl:M.wl,lz:M.lz,vd:M.vd,vfd:M.vfd})}w.q++;RW.j.set(j.id,j);w.postMessage({id:j.id,cx,cy,n,b:I.data.buffer},[I.data.buffer])}else{j.I=I;j.y=0;RW.sl.push(j)}return r}
function rwPut(j){const F=j.F,c=F.c.get(j.k);if(F.j.get(j.k)!==j.id)return 0;F.j.delete(j.k);if(!c||!j.swap&&c!==j.r)return 0;if(j.M!==M){if(!j.swap)F.c.delete(j.k);return 0}flDone(j.r,j.I,j.cx,j.cy,j.n,j.t);j.r.u=RW.u;if(j.swap){F.c.set(j.k,j.r);fgSwap(F,j.k)}else fgAdd(F,j.k,j.r);return 1}
// показ уміння в підказці й сама гра тримають кожен свою землю
const RFC=new WeakMap(),flcStale=(x,y,r)=>{M.rv=(M.rv|0)+1;if(FLC.m!==M)return;const st=FLC.st||(FLC.st=new Set());for(const k of FLC.c.keys()){const cx=(k&31)*8+4,cy=(k>>5)*8+4;if(x==null||Math.abs(cx-x)<r+8&&Math.abs(cy-y)<r+8)st.add(k)}};
// уся видима земля лежить одним великим полотном із запасом по краях: кадр кладе його один раз замість пів сотні шматків
const FGR={c:null,x:null,m:null,F:null,ox:0,oy:0,w:0,h:0,k:0,mx:112,my:72};
const fgPut=(k,f)=>{const cx=k&31,cy=k>>5,a=(cx-cy)*128-128-FGR.ox,b=(cx+cy)*64-FGR.oy;if(f.o&&b<FGR.h&&b>-130&&a<FGR.w&&a>-256)FGR.x.drawImage(f.o,a,b)},fgAdd=(F,k,f)=>{if(FGR.F===F&&FGR.k)fgPut(k,f)},
// змінився один шматок: на полотні оновлюється лише його прямокутник із сусідами, а не вся земля
fgSwap=(F,k)=>{if(FGR.F!==F||!FGR.k)return;const cx=k&31,cy=k>>5,a=(cx-cy)*128-128-FGR.ox,b=(cx+cy)*64-FGR.oy,x=FGR.x;if(b>=FGR.h||b<=-130||a>=FGR.w||a<=-256)return;x.save();x.beginPath();x.rect(a,b,256,130);x.clip();if(FGR.op){x.fillStyle=FGR.op;x.fillRect(a,b,256,130)}else x.clearRect(a,b,256,130);for(const[q,f]of F.c){const u=q&31,v=q>>5;if(Math.abs(u-v-cx+cy)<2&&Math.abs(u+v-cx-cy)<3)fgPut(q,f)}x.restore()};
function fgDraw(){const w=LW+FGR.mx*2,h=LH+FGR.my*2;const op=GF.l&&!DEMO&&!(typeof plOn=='function'&&plOn())?TH[M.tn!=null?M.tn:S.tw==8?20:S.tw==7?(S.a.n>11?M.n:S.a.n>2?S.a.n:0):S.tw>2&&S.tw!=5?1:S.a.n>11?M.n:S.a.n].bg:'';if(!FGR.k||FGR.op!==op||FGR.F!==FLC||FGR.w!=w||FGR.h!=h||cam[0]<FGR.ox||cam[1]<FGR.oy||cam[0]>FGR.ox+FGR.mx*2||cam[1]>FGR.oy+FGR.my*2){if(!FGR.c||FGR.w!=w||FGR.h!=h||!FGR.op!=!op){FGR.c=cnv(w,h);FGR.x=FGR.c.getContext('2d',{willReadFrequently:!GPU_,alpha:!op});FGR.w=w;FGR.h=h}else FGR.x.clearRect(0,0,w,h);FGR.op=op;if(op){FGR.x.fillStyle=op;FGR.x.fillRect(0,0,w,h)}FGR.F=FLC;FGR.ox=cam[0]-FGR.mx;FGR.oy=cam[1]-FGR.my;FGR.k=1;for(const[k,f]of FLC.c)fgPut(k,f)}g.drawImage(FGR.c,cam[0]-FGR.ox,cam[1]-FGR.oy,LW,LH,0,0,LW,LH)}
const FLW=[[],[],[],[],[],[],[],[]],flWet=W=>{if(W)for(let i=0;i<W.length;i+=2){const x=W[i],y=W[i+1],p=(x-y)*16-cam[0]-16,q_=(x+y)*8-cam[1];if(p<-32||p>LW||q_<-16||q_>LH)continue;const z=(T*.35+hash(x,y))%1,l=Math.sin(z*PI)*8|0;FLW[l>7?7:l].push(p+6+hash(x,y+3)*16+z*5|0,q_+5+hash(x+5,y)*6|0)}if(W)return;g.fillStyle='#a8dce8';for(let l=0;l<8;l++){const A=FLW[l];if(!A.length)continue;g.globalAlpha=(l+.5)/16;g.beginPath();for(let i=0;i<A.length;i+=2)g.rect(A[i],A[i+1],4,1);g.fill();A.length=0}g.globalAlpha=1};
// клітинка зникла: ромб вирізається одразу, а шматок із новим обривом доробляється трохи згодом
function fgHole(x,y){const f=FLC.c.get((y>>3)*32+(x>>3)),cut=(c,X,Y,bg)=>{c.save();if(bg)c.fillStyle=bg;else{c.globalCompositeOperation='destination-out';c.fillStyle='#000'}c.beginPath();c.moveTo(X+16,Y-1);c.lineTo(X+33,Y+8);c.lineTo(X+16,Y+17);c.lineTo(X-1,Y+8);c.fill();c.restore()};if(FLC.m!==M||!f||!f.o)return;cut(f.o.getContext('2d'),((x&7)-(y&7)+7)*16,((x&7)+(y&7))*8);if(FGR.F===FLC&&FGR.k)cut(FGR.x,(x-y)*16-16-FGR.ox,(x+y)*8-FGR.oy,FGR.op)}
// скільки шматків можна переробляти водночас: слабкий комп'ютер не набирає черги, яку не встигне зробити
const fcMx=()=>RW.k==1?(RW.w||[]).length*2:RW.k==2?2:99;
const flR=floorDraw;floorDraw=function(n,t,L){flR(n,t,L);if(!DEMO&&RW.k)fqTick();if(FLC.m!==M){const o=RFC.get(M);FLC=o&&o.m===M?o:{m:M,c:new Map()};RFC.set(M,FLC)}
 if(RW.k==1&&!RW.w&&!DEMO)rwInit();const now=DEMO||!RW.k,K=Math.ceil(N/8),u=++RW.u,C=FLC.c,nw=!now&&!RW.seen.has(M);let raw=0,ask=0;const WT=[],lt=performance.now();/* старі шматки оновлюються потроху; якщо кадри вже довгі, то по одному */let re=lt-(RW.lt||0)>24?2:0;RW.lt=lt;
 if(!now){if(nw)RW.seen.add(M);
  // готові шматки: один-два за кадр, а поки екран ще темний, більше
  const e=performance.now()+(RW.fd?7:1.2);let q=0;while(RW.dn.length&&(!q||performance.now()<e))q+=rwPut(RW.dn.shift());
  for(let z=RW.fd?5:1;z>0&&RW.sl.length;z--){const j=RW.sl[0];richPix(j.I.data,j.cx,j.cy,j.n,j.y,Math.min(130,j.y+26));if((j.y+=26)>=130){RW.sl.shift();rwPut(j)}}}
 for(let cy=0;cy<K;cy++)for(let cx=0;cx<K;cx++){const a=(cx-cy)*128-cam[0]-128,b=(cx+cy)*64-cam[1],k=cy*32+cx;if(a>LW+80||a<-350||b>LH+150||b<-146){if(FLC.st&&FLC.st.delete(k))C.delete(k);else if(!now&&!nw&&!ask&&a<LW+210&&a>-466&&b<LH+240&&b>-280&&!C.has(k)&&C.size<420){ask=1;const f=flAsk(cx,cy,n,t);f.u=u;C.set(k,f);fgAdd(FLC,k,f)}continue}
  let f=C.get(k);if(!f){f=now?floorChunk(cx,cy,n,t):flAsk(cx,cy,n,t);C.set(k,f);if(!DEMO)fgAdd(FLC,k,f)}else if(FLC.st&&FLC.st.has(k)){if(now){FLC.st.delete(k);f=floorChunk(cx,cy,n,t);C.set(k,f);fgSwap(FLC,k)}else if(re<3&&lt>(RW.sw||0)&&RW.j.size+RW.sl.length<fcMx()&&!(FLC.j&&FLC.j.has(k))){re++;if(FLC.gap)RW.sw=lt+FLC.gap;FLC.st.delete(k);flAsk(cx,cy,n,t,1)}}f.u=u;if(f.raw)raw++;
  if(DEMO){if(f.o&&b<LH&&a<LW&&a>-256)g.drawImage(f.o,a,b)}else if(!calm&&f.wet.length)WT.push(f.wet);if(DEMO&&!calm){flWet(f.wet);flWet()}
  for(let i=0;i<f.wall.length;i+=3){const x=f.wall[i],y=f.wall[i+1],p=(x-y)*16-cam[0]-16,q_=(x+y)*8-cam[1];if(p<-110||p>LW+80||q_<-16||q_>LH+150)continue;L.push([x+y+1,0,f.wall[i+2],p,q_,x,y])}}
 if(!DEMO){fgDraw();for(const w of WT)flWet(w);if(WT.length)flWet()}
 // нове місце виходить із темряви, щойно земля готова: не пізніше ніж за секунду
 if(nw){RW.fd=raw>6?1:0;RW.t0=RW.t1=performance.now()}else if(RW.fd&&!DEMO){const q=performance.now();if(raw&&q-RW.t0<900)RW.t1=q;RW.fd=clamp(1-(q-RW.t1)/260,0,1)}
 // далека земля забувається, найдавніше бачена першою
 if(C.size>330){const l=[...C].sort((a,b)=>(a[1].u|0)-(b[1].u|0));for(let i=0;i<60;i++)if(l[i][1].u!==u)C.delete(l[i][0])}};
// таблиця шуму й потоки готуються ще в меню
if(RW.k)setTimeout(()=>{rnT();rwInit()},1200);

/* --- та сама земля в головному меню й виборі героя --- */
function richBack(x,W,H,hz,cx,cy,t,s){const S_=S,M_=M;try{const g1=new Uint8Array(N*N).fill(1),r=rng(77+t);S={tw:0,a:{n:t>29?t-18:t,seed:7},p:S_&&S_.p};M={g:g1,wl:new Uint8Array(N*N),obj:[],dec:[],big:[],rch:1,mn:1};const L=RBG[t],at=(u,v)=>{const a=(u*W-cx)/16,b=(v*H-cy+8)/8;return[(a+b)/2+64,(b-a)/2+64]};if(L)for(const[u,v,k]of[[.36,.82,0],[.62,.9,1]]){const[X,Y]=at(u,v);M.big.push({x:X,y:Y,n:t,k:L[k%L.length],s:k})}
  const K=RSP[t];if(K)for(let i=0;i<13;i++){const u=.06+r()*.86,v=.72+r()*.26,[X,Y]=at(u,v);M.dec.push([X,Y,'r_'+K[i&1][r()*K[i&1].length|0],0,v])}
  for(let c=0;c<20;c++)for(let q=0;q<20;q++){const a=(c-q)*128+cx-128,b=(c+q)*64-1024+cy-8;if(a>W||a<-256||b>H||b<hz-130)continue;const f=floorChunk(c,q,t,s);if(f.o)x.drawImage(f.o,a,b)}
  M.dec.sort((a,b)=>a[4]-b[4]);for(const d of M.dec){const a=(d[0]-d[1])*16+cx,b=(d[0]+d[1]-128)*8+cy-8,im=ob(d[2]);x.drawImage(im,a-im.width/2|0,b-im.oy|0)}}catch(e){console.warn('меню',e.message)}S=S_;M=M_}

// снігові намети на дорозі з другого акту в третій
const rMnd=[[41,.3],[42,.26],[43,.34],[44,.22]],scRc=scene;scene=function(t){const k=!SETS[t],s=scRc(t);if(k&&s.lo3)s.lo3=rMnd.map(([d,q])=>pr(rRock(d,7,['#dce8f8','#c4d6ee','#eaf2fc'],q,.2),52,36,25,32));return s};
