// Самоцвіти: вирізані в камені руни, що світяться. Аркуш малює tools/art/runes.py, рядок на клас, комірка 112 на 112.
let GMA=null;const GMK=['bar','ama','sor','nec','pal','dru','asa','spe'],GMI={},GMN=112;
function gmLoad(src){const im=new Image();im.onload=()=>{GMA=im;for(const k in DSJ)delete DSJ[k];for(const k in DSR)delete DSR[k];if(S&&P){try{slots()}catch(e){}if(mode=='feat'&&$('feat').classList.contains('gsx'))gsUI(gOwn)}};im.src=src}
{const s=document.createElement('script');s.src='boss/gem.js?r=2';document.head.append(s)}
const gmPos=k=>{for(let c=0;c<8;c++){const i=(GPO[GMK[c]]||[]).indexOf(k);if(i>=0)return[c,i%7]}return[2,DSK.indexOf(k)%7]};
function gmImg(k){if(GMI[k])return GMI[k];const n=GMN,[c,i]=gmPos(k),o=cnr(n,n);o.getContext('2d').drawImage(GMA,i*n,c*n,n,n,0,0,n,n);return GMI[k]=o}
const dsIold=dsIcon;dsIcon=function(k,big){if(!GMA)return dsIold(k,big);const id=k+(big?'b':'');if(DSJ[id])return DSJ[id];const im=gmImg(k);if(big)return DSJ[id]=im.toDataURL();const c=cnr(72,72),x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,5,5,102,102,0,0,72,72);return DSJ[id]=c.toDataURL()};
