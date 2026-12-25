// Самоцвіти: справжні гранені кристали з променевого рендера. Форма від класу, колір і світло всередині від сили.
let GMA=null;const GMK=['bar','ama','sor','nec','pal','dru','asa','spe'],GMI={};
function gmLoad(src){const im=new Image();im.onload=()=>{GMA=im;for(const k in DSJ)delete DSJ[k];for(const k in DSR)delete DSR[k];if(S&&P){try{slots()}catch(e){}if(mode=='feat'&&$('feat').classList.contains('gsx'))gsUI(gOwn)}};im.src=src}
{const s=document.createElement('script');s.src='boss/gem.js';document.head.append(s)}
const gmPos=k=>{for(let c=0;c<8;c++){const i=(GPO[GMK[c]]||[]).indexOf(k);if(i>=0)return[c,i%7]}return[2,DSK.indexOf(k)%7]};
function gmImg(k){if(GMI[k])return GMI[k];const n=160,D=DSP[k],[c,i]=gmPos(k),o=cnv(n,n),x=o.getContext('2d'),q=hx(D.c);x.drawImage(GMA,i*n,c*n,n,n,0,0,n,n);const im=x.getImageData(0,0,n,n),d=im.data,mx=Math.max(...q),s=q.map(v=>Math.min(255,v*235/mx));
 for(let j=0;j<d.length;j+=4){const l=d[j]/255;for(let h=0;h<3;h++){const a=s[h]*.10+(h==2?10:0),b=s[h]*.9,w=mix(s[h],255,.82);d[j+h]=l<.55?mix(a,b,Math.pow(l/.55,1.15)):mix(b,w,Math.pow((l-.55)/.45,1.25))}}x.putImageData(im,0,0);
 // світло й знак сили в глибині каменя
 x.globalCompositeOperation='source-atop';const y0=c==3?82:c==0||c==7?86:80,G=x.createRadialGradient(n/2,y0,2,n/2,y0,52);G.addColorStop(0,`rgba(${s.map(v=>mix(v,255,.45)|0)},.55)`);G.addColorStop(.5,`rgba(${s.map(v=>v|0)},.25)`);G.addColorStop(1,`rgba(${s.map(v=>v|0)},0)`);x.fillStyle=G;x.fillRect(0,0,n,n);
 const z=c==7?46:c==6?50:58,gl=F(GL[D.g]('#ffffff'),z*2,z*2,z*2/48);x.globalCompositeOperation='lighter';x.save();x.shadowColor=`rgb(${s.map(v=>v|0)})`;x.shadowBlur=12;x.globalAlpha=.75;x.drawImage(gl,n/2-z/2,y0-z/2,z,z);x.restore();x.globalCompositeOperation='source-over';return GMI[k]=o}
const dsIold=dsIcon;dsIcon=function(k,big){if(!GMA)return dsIold(k,big);const id=k+(big?'b':'');if(DSJ[id])return DSJ[id];const im=gmImg(k);if(big)return DSJ[id]=im.toDataURL();const c=cnv(72,72),x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,4,4,152,152,0,0,72,72);return DSJ[id]=c.toDataURL()};
