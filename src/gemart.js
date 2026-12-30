// Самоцвіти: ограновані камені в п'яти ступенях. Аркуш малює tools/art/gems.py: рядок на клас, по п'ять ступенів на камінь, комірка 56 на 56, показ удвічі більший.
let GMA=null;const GMK=['bar','ama','sor','nec','pal','dru','asa','spe','alc','mnk'],GMI={},GMN=56;
function gmLoad(src){const im=new Image();im.onload=()=>{GMA=im;for(const k in DSJ)delete DSJ[k];for(const k in DSR)delete DSR[k];if(S&&P){try{slots()}catch(e){}if(mode=='feat'&&$('feat').classList.contains('gsx'))gsUI(gOwn)}};im.src=src}
{const s=document.createElement('script');s.src='boss/gem.js?r=6';document.head.append(s)}
const gmPos=k=>{for(let c=0;c<GMK.length;c++){const i=(GPO[GMK[c]]||[]).indexOf(k);if(i>=0)return[c,i%7]}return[2,DSK.indexOf(k)%7]};
// ступінь каменя, якщо його не сказано: той, що в кільці чи в збірці героя
const gmT=k=>{if(k=='nul')return 5;const p=S&&S.p;if(!p)return 1;for(const s of GSL)if(p.eq&&p.eq[s]&&p.eq[s].ds==k)return p.eq[s].t||1;const o=(p.gs||[]).find(q=>q.k==k);return o?o.t||1:1};
function gmImg(k,t){const id=k+t;if(GMI[id])return GMI[id];const n=GMN,[c,i]=gmPos(k),o=cnr(n*2,n*2),x=o.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(GMA,(i*5+t-1)*n,c*n,n,n,0,0,n*2,n*2);return GMI[id]=o}
const dsIold=dsIcon;dsIcon=function(k,big,t){if(!GMA)return dsIold(k,big);t=clamp(t||gmT(k),1,5);const id=k+t+(big?'b':'');if(DSJ[id])return DSJ[id];const im=gmImg(k,t);if(big)return DSJ[id]=im.toDataURL();const c=cnr(72,72),x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,5,5,102,102,0,0,72,72);return DSJ[id]=c.toDataURL()};
