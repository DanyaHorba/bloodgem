// Назва, що горить: літери з каменю й крові, а знизу по них лізе живий вогонь.
function fireLogo(h,txt){const C=document.createElement('canvas'),g=C.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;C.setAttribute('aria-hidden','true');C.style.cssText='display:block;margin:0 auto;max-width:none;pointer-events:none';h.setAttribute('aria-label',txt);h.textContent='';h.append(C);h.style.cssText='background:none!important;filter:none!important;-webkit-text-fill-color:initial;padding:0;margin:0 auto;line-height:0;animation:none';
 let W=0,H=0,L=null,E=null,A=null,B=null,n=0,m=0,Z=4,ht,src,fc,fg,im,S0=0,emb=[];
 const build=()=>{const F=Math.min(innerWidth*(innerWidth<700?.178:.15),innerHeight*.34,250,/* щоб під назвою вмістилися всі кнопки меню */typeof TCH!='undefined'&&!TCH?Math.max(84,(innerHeight*.93-(innerHeight<701?352:416))/1.62):250),k=Math.min(2,devicePixelRatio||1),q=g;q.font=`${F}px Mire`;const w=q.measureText(txt).width;if(!w)return false;const cw=Math.ceil(w+F*.5),ch=Math.ceil(F*1.62);C.style.width=cw+'px';C.style.height=ch+'px';W=C.width=Math.round(cw*k);H=C.height=Math.round(ch*k);const f=F*k,bx=W/2,by=H-f*.34;S0=f;
  const mk=(a,b)=>{const c=document.createElement('canvas');c.width=a;c.height=b;return c};L=mk(W,H);let x=L.getContext('2d');x.font=`${f}px Mire`;x.textAlign='center';x.lineJoin='round';
  x.strokeStyle='#050103';x.lineWidth=f*.10;x.strokeText(txt,bx,by+f*.03);x.fillStyle='#050103';x.fillText(txt,bx,by+f*.045);const G=x.createLinearGradient(0,by-f*.82,0,by+f*.12);[[0,'#ffd9c4'],[.16,'#f06a4c'],[.42,'#b3121a'],[.70,'#5c060c'],[1,'#1c0204']].forEach(c=>G.addColorStop(...c));x.fillStyle=G;x.fillText(txt,bx,by);
  E=mk(W,H);{const y=E.getContext('2d');y.font=x.font;y.textAlign='center';const G=y.createLinearGradient(0,by-f*.5,0,by+f*.12);G.addColorStop(0,'rgba(255,90,20,0)');G.addColorStop(1,'rgba(255,140,44,1)');y.fillStyle=G;y.fillText(txt,bx,by)}
  // світла грань зверху
  x.save();x.globalCompositeOperation='source-atop';x.strokeStyle='rgba(255,236,214,.5)';x.lineWidth=f*.012;x.strokeText(txt,bx,by+f*.012);x.restore();
  // маска для вогню в крупних пікселях
  Z=Math.max(3,Math.round(f/58));n=Math.ceil(W/Z);m=Math.ceil(H/Z);const M=mk(n,m),y=M.getContext('2d',{willReadFrequently:true});y.scale(1/Z,1/Z);y.font=x.font;y.textAlign='center';y.fillText(txt,bx,by);const d=y.getImageData(0,0,n,m).data;src=[];for(let i=0;i<n;i++){let c=0;for(let j=m-1;j>=0&&c<1;j--)if(d[(j*n+i)*4+3]>110){src.push([i,j]);c++}}
  // ще трохи жару на горизонтальних краях літер
  for(let j=2;j<m-1;j++)for(let i=0;i<n;i++)if(d[(j*n+i)*4+3]>110&&d[((j+1)*n+i)*4+3]<=110&&j>m*.5&&Math.random()<.5)src.push([i,j]);
  ht=new Float32Array(n*m);fc=mk(n,m);fg=fc.getContext('2d');im=fg.createImageData(n,m);A=mk(n,m);B=A.getContext('2d');emb=[];return true};
 const PAL=[[40,4,4],[110,10,6],[190,30,8],[240,84,14],[255,150,36],[255,214,96],[255,246,200]];
 let t=0;const sim=()=>{t+=.045;for(const[i,j]of src){const v=.66+.34*Math.sin(i*.23+t*2.1)*Math.sin(i*.071-t*1.3)+Math.random()*.32;const p=j*n+i;if(v>ht[p])ht[p]=Math.min(1.12,v)}
  const wd=Math.sin(t*.7)*.6;for(let j=0;j<m-1;j++)for(let i=0;i<n;i++){const o=i+Math.round((Math.random()-.5)*2.2-wd*.3),a=ht[(j+1)*n+Math.max(0,Math.min(n-1,o))],b=ht[(j+1)*n+i];ht[j*n+i]=Math.max(0,(a*.62+b*.38)-.012-Math.random()*.036)}
  for(let i=0;i<n;i++)ht[(m-1)*n+i]*=.5};
 const tex=()=>{const d=im.data;for(let p=0;p<n*m;p++){const v=ht[p],q=p*4;if(v<.10){d[q+3]=0;continue}const k=Math.min(PAL.length-1,v*6.6|0),c=PAL[k];d[q]=c[0];d[q+1]=c[1];d[q+2]=c[2];d[q+3]=Math.min(255,v*520)}fg.putImageData(im,0,0)};
 const draw=()=>{g.clearRect(0,0,W,H);const by=H-S0*.34;
  // заграва під літерами
  g.save();g.globalCompositeOperation='lighter';g.translate(W/2,by);g.scale(1,.11);let G=g.createRadialGradient(0,0,0,0,0,W*.5);G.addColorStop(0,`rgba(255,80,16,${.30+Math.sin(t*3)*.05})`);G.addColorStop(1,'rgba(160,10,0,0)');g.fillStyle=G;g.fillRect(-W/2,-W,W,W*2);g.restore();
  g.imageSmoothingEnabled=false;g.globalAlpha=.9;g.drawImage(fc,0,0,n*Z,m*Z);g.globalAlpha=1;g.drawImage(L,0,0);
  // відсвіт жару на самих літерах
  g.globalAlpha=.46+Math.sin(t*4)*.08;g.drawImage(E,0,0);g.globalAlpha=1;
  // язики поверх нижньої половини
  B.globalCompositeOperation='copy';B.drawImage(fc,0,0);B.globalCompositeOperation='destination-in';G=B.createLinearGradient(0,(by-S0*.52)/Z,0,by/Z);G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(.55,'rgba(0,0,0,.45)');G.addColorStop(1,'rgba(0,0,0,.95)');B.fillStyle=G;B.fillRect(0,0,n,m);g.drawImage(A,0,0,n*Z,m*Z);
  // іскри
  if(emb.length<34&&Math.random()<.5&&src.length){const[i,j]=src[Math.random()*src.length|0];emb.push([i*Z,j*Z,Math.random()*1.2+.7,Math.random()*7,1])}g.globalCompositeOperation='lighter';emb=emb.filter(e=>{e[1]-=e[2]*S0*.009;e[0]+=Math.sin(t*3+e[3])*S0*.004;e[4]-=.011;if(e[4]<=0||e[1]<0)return false;g.globalAlpha=e[4];g.fillStyle=e[4]>.6?'#ffd070':'#ff5a1c';const s=Math.max(2,Z*.6|0);g.fillRect(e[0]|0,e[1]|0,s,s);return true});g.globalAlpha=1;g.globalCompositeOperation='source-over'};
 const go=()=>{if(!build())return;for(let i=0;i<70;i++)sim();tex();draw()};let last=0;const loop=q=>{requestAnimationFrame(loop);if(still||q-last<(typeof GF!='undefined'&&GF.l>1?160:42)||!L||document.hidden||!C.offsetParent)return;last=q;sim();tex();draw()};
 document.fonts.load('80px Mire',txt).then(()=>{go();requestAnimationFrame(loop)});let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(go,120)})}
for(const h of document.querySelectorAll('#menu h1'))fireLogo(h,'Vesperith');
