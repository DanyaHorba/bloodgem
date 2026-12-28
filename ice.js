// Напис Vesperith II для сайту. Складено з src/after.js: python3 tools/site/ice.py, руками не правити. Літери в boss/ttl.js.
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,GF={l:0},clamp=(v,a,b)=>v<a?a:v>b?b:v,hash=(x,y)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296},ICC=document.getElementById('ice');
let TLI=null;function ttlPic(m){const p={};let n=3;for(const k in m){const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);p[k]=x.getImageData(0,0,i.width,i.height).data;p.W=i.width;p.H=i.height;if(!--n)TLI=p};i.src=m[k]}}
let ICE=null;const ICT=1.9,ICB=4.7,ICZ=2,ICP=110;// холод рушає, крижане полум'я ламається, клітинка вогню, місце внизу для уламків
const ICF=[[34,6,4],[84,12,5],[146,28,6],[204,62,10],[240,116,22],[252,176,58],[255,226,140]],ICI=[[10,20,38],[26,46,74],[52,84,118],[94,132,164],[152,184,206],[214,230,240]];
function iceMake(){const I=TLI;if(!I)return;const W=I.W,H=I.H,k=devicePixelRatio||1,z0=Math.min(innerWidth*(innerWidth<700?.98:.86)*k/W,Math.max(innerHeight,560)*.66*k/H),z=Math.max(1,z0<2.9?Math.floor(z0*2)/2:Math.floor(z0))/k;ICC.width=W;ICC.height=H+ICP;ICC.style.width=W*z+'px';ICC.style.height=(H+ICP)*z+'px';ICC.style.marginBottom=-ICP*z+'px';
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
